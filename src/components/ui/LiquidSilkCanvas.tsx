"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_tex;
  uniform vec2 u_texel;

  float sampleH(vec2 uv) {
    // 128/255 = flat neutral height (0.0)
    return texture2D(u_tex, uv).r - 0.50196;
  }

  void main() {
    // Smooth multi-tap gradient for silky 3D liquid folds
    vec2 dx = vec2(u_texel.x * 1.6, 0.0);
    vec2 dy = vec2(0.0, u_texel.y * 1.6);

    float hL = sampleH(v_uv - dx);
    float hR = sampleH(v_uv + dx);
    float hD = sampleH(v_uv - dy);
    float hU = sampleH(v_uv + dy);

    float gx = (hR - hL) * 14.0;
    float gy = (hU - hD) * 14.0;

    vec3 normal = normalize(vec3(-gx, -gy, 1.0));

    // Studio key light + warm rim light matching Foundré's pearl-cream waves
    vec3 lightDir1 = normalize(vec3(-0.55, 0.70, 0.65));
    vec3 lightDir2 = normalize(vec3(0.65, -0.45, 0.60));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);

    float diff1 = max(dot(normal, lightDir1), 0.0);
    float diff2 = max(dot(normal, lightDir2), 0.0);

    vec3 halfVec = normalize(lightDir1 + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 22.0);

    float slope = clamp(length(vec2(gx, gy)) * 0.95, 0.0, 1.0);

    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 pearlShadow = vec3(0.70, 0.67, 0.63);
    vec3 warmTaupe = vec3(0.84, 0.80, 0.75);

    // Light-to-shadow modulation across curved fluid slopes
    float shade = clamp(diff1 * 0.72 + diff2 * 0.34, 0.0, 1.0);
    vec3 waveCol = mix(pearlShadow, warmTaupe, smoothstep(0.28, 0.68, shade));
    waveCol = mix(waveCol, pureWhite, smoothstep(0.62, 0.94, shade));
    waveCol += vec3(1.0, 0.99, 0.97) * spec * 0.32;

    // Blend cleanly into pure white when surface is calm
    vec3 finalCol = mix(pureWhite, waveCol, smoothstep(0.03, 0.42, slope));

    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
  }
`;

const GW = 160;
const GH = 90;

export function LiquidSilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // 2D Heightfield texture (universally supported LUMINANCE + UNSIGNED_BYTE)
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const texPixels = new Uint8Array(GW * GH);
    texPixels.fill(128);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.LUMINANCE,
      GW,
      GH,
      0,
      gl.LUMINANCE,
      gl.UNSIGNED_BYTE,
      texPixels
    );

    const uTexLoc = gl.getUniformLocation(program, "u_tex");
    const uTexelLoc = gl.getUniformLocation(program, "u_texel");
    gl.uniform1i(uTexLoc, 0);
    gl.uniform2f(uTexelLoc, 1 / GW, 1 / GH);

    let bufA = new Float32Array(GW * GH);
    let bufB = new Float32Array(GW * GH);

    const disturb = (gx: number, gy: number, radius: number, strength: number) => {
      const r2 = radius * radius;
      const minX = Math.max(1, Math.floor(gx - radius));
      const maxX = Math.min(GW - 2, Math.ceil(gx + radius));
      const minY = Math.max(1, Math.floor(gy - radius));
      const maxY = Math.min(GH - 2, Math.ceil(gy + radius));

      for (let y = minY; y <= maxY; y++) {
        const dy = y - gy;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - gx;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const falloff = Math.exp(-d2 / (r2 * 0.35));
            const idx = y * GW + x;
            bufA[idx] = Math.max(-1.0, Math.min(1.0, bufA[idx] + strength * falloff));
          }
        }
      }
    };

    // Initial gentle welcoming wave
    disturb(GW * 0.25, GH * 0.55, 11, 0.55);
    disturb(GW * 0.42, GH * 0.38, 9, -0.45);

    let prevNormX = -1;
    let prevNormY = -1;

    const pushPointer = (clientX: number, clientY: number, gain = 1.0) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (clientX / w) * (GW - 2) + 1;
      // Flip Y for WebGL texture bottom-to-top coordinates
      const ny = (1.0 - clientY / h) * (GH - 2) + 1;

      if (prevNormX >= 0) {
        const dist = Math.hypot(nx - prevNormX, ny - prevNormY);
        const steps = Math.min(12, Math.max(1, Math.ceil(dist / 1.5)));
        const speedBoost = Math.min(1.2, 0.45 + dist * 0.12);
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const ix = prevNormX + (nx - prevNormX) * t;
          const iy = prevNormY + (ny - prevNormY) * t;
          disturb(ix, iy, 6.5, (0.36 * speedBoost * gain) / steps);
        }
      } else {
        disturb(nx, ny, 7.0, 0.45 * gain);
      }

      prevNormX = nx;
      prevNormY = ny;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${clientX - 3}px, ${clientY - 3}px, 0)`;
        cursorDotRef.current.style.opacity = "1";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pushPointer(e.clientX, e.clientY, 1.0);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) pushPointer(t.clientX, t.clientY, 1.25);
    };

    const onTouchEnd = () => {
      prevNormX = -1;
      prevNormY = -1;
    };

    const onScroll = () => {
      const sy = window.scrollY;
      const gx = GW * (0.18 + ((sy * 0.0009) % 0.64));
      const gy = GH * (0.35 + ((sy * 0.0005) % 0.35));
      disturb(gx, gy, 8.0, 0.28);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(2, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tick = 0;

    const stepSimulation = () => {
      tick += 1;

      // Subtle ambient breathing ripple when reduced-motion is not enabled
      if (!reducedMotion && tick % 110 === 0) {
        const ax = GW * (0.2 + 0.6 * Math.abs(Math.sin(tick * 0.013)));
        const ay = GH * (0.25 + 0.5 * Math.abs(Math.cos(tick * 0.017)));
        disturb(ax, ay, 8.5, 0.16);
      }

      // 2D Wave Equation with smooth viscosity damping
      const damping = 0.968;
      for (let y = 1; y < GH - 1; y++) {
        const row = y * GW;
        for (let x = 1; x < GW - 1; x++) {
          const i = row + x;
          const neighbors =
            (bufA[i - 1] + bufA[i + 1] + bufA[i - GW] + bufA[i + GW]) * 0.5;
          let nextVal = (neighbors - bufB[i]) * damping;
          if (nextVal > 1) nextVal = 1;
          else if (nextVal < -1) nextVal = -1;
          bufB[i] = nextVal;
        }
      }

      // Swap buffers
      const tmp = bufA;
      bufA = bufB;
      bufB = tmp;

      // Encode height [-1, 1] -> [0, 255]
      for (let i = 0; i < GW * GH; i++) {
        const v = 128 + bufA[i] * 127;
        texPixels[i] = v < 0 ? 0 : v > 255 ? 255 : v | 0;
      }

      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        GW,
        GH,
        gl.LUMINANCE,
        gl.UNSIGNED_BYTE,
        texPixels
      );
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!document.hidden) {
        rafId = window.requestAnimationFrame(stepSimulation);
      } else {
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && rafId === 0) {
        rafId = window.requestAnimationFrame(stepSimulation);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = window.requestAnimationFrame(stepSimulation);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      {/* Crisp Foundré-style micro square cursor indicator on desktop */}
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[80] hidden h-1.5 w-1.5 bg-black opacity-0 transition-opacity duration-300 lg:block"
      />
    </>
  );
}
