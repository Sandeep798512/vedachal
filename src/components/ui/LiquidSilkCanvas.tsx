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
  precision highp float;
  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec4 u_trails[28]; // xy = uv pos, z = radius/speed, w = strength (0..1)

  // Smooth 2D value noise for organic satin/silk wave warping
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Compute liquid silk heightfield at aspect-corrected coordinate p
  float silkHeight(vec2 p, float aspect) {
    float h = 0.0;
    vec2 warp = vec2(
      fbm(p * 2.1 + vec2(u_time * 0.12, -u_time * 0.09)),
      fbm(p * 2.1 + vec2(-u_time * 0.10, u_time * 0.13) + 5.2)
    ) - 0.5;

    // Gentle ambient silk breathing
    h += 0.035 * sin(p.x * 2.4 + warp.x * 2.8 + u_time * 0.45)
               * cos(p.y * 2.1 + warp.y * 2.8 - u_time * 0.35);

    // Interactive cursor-driven billowing silk ripples
    for (int i = 0; i < 28; i++) {
      vec4 tr = u_trails[i];
      if (tr.w > 0.002) {
        vec2 c = tr.xy;
        c.x *= aspect;
        vec2 d = (p + warp * 0.085) - c;
        float dist = length(d);
        float rad = tr.z;
        float g = exp(-(dist * dist) / (rad * rad));
        // Ringed liquid wave crest + soft trough (matches Foundré's glossy cream folds)
        float ripple = cos(dist * 14.0 - u_time * 2.8 + float(i) * 0.35) * 0.45 + 0.55;
        h += tr.w * g * ripple * 0.52;
      }
    }
    return h;
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2(v_uv.x * aspect, v_uv.y);

    float eps = 0.0065;
    float hC = silkHeight(p, aspect);
    float hX = silkHeight(p + vec2(eps, 0.0), aspect);
    float hY = silkHeight(p + vec2(0.0, eps), aspect);

    vec2 grad = vec2(hX - hC, hY - hC) / eps;
    vec3 normal = normalize(vec3(-grad.x * 0.58, -grad.y * 0.58, 1.0));

    // Soft studio key light + rim light for pearl-white satin folds
    vec3 lightDir1 = normalize(vec3(-0.45, 0.65, 0.85));
    vec3 lightDir2 = normalize(vec3(0.65, -0.35, 0.72));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);

    float diff1 = max(dot(normal, lightDir1), 0.0);
    float diff2 = max(dot(normal, lightDir2), 0.0);

    vec3 halfVec = normalize(lightDir1 + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 28.0);

    // Subtle warm pearl-taupe shading matching Foundré's liquid silk canvas
    vec3 baseWhite = vec3(1.0, 1.0, 1.0);
    vec3 warmShadow = vec3(0.84, 0.81, 0.77);
    vec3 espressoHint = vec3(0.75, 0.69, 0.63);

    float waveIntensity = clamp(length(grad) * 0.85, 0.0, 1.0);
    float shade = clamp(diff1 * 0.78 + diff2 * 0.25, 0.0, 1.0);

    vec3 col = mix(warmShadow, baseWhite, smoothstep(0.32, 0.96, shade));
    col = mix(col, espressoHint, waveIntensity * (1.0 - shade) * 0.35);
    col += vec3(0.99, 0.98, 0.96) * spec * 0.28 * waveIntensity;

    // Keep resting state crisp pure white
    col = mix(baseWhite, col, smoothstep(0.02, 0.35, waveIntensity + 0.14));

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  strength: number;
}

const MAX_TRAILS = 28;

export function LiquidSilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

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

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uTrails = gl.getUniformLocation(program, "u_trails");

    const trails: TrailPoint[] = Array.from({ length: MAX_TRAILS }, () => ({
      x: 0.5,
      y: 0.5,
      radius: 0.14,
      strength: 0,
    }));
    let trailIdx = 0;
    const flatTrails = new Float32Array(MAX_TRAILS * 4);

    // Seed gentle opening wave so initial impression feels alive
    trails[0] = { x: 0.28, y: 0.58, radius: 0.22, strength: 0.65 };
    trails[1] = { x: 0.36, y: 0.44, radius: 0.19, strength: 0.5 };
    trailIdx = 2;

    let lastClientX = -1;
    let lastClientY = -1;

    const pushTrail = (clientX: number, clientY: number, boost = 1) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const x = clientX / w;
      const y = 1.0 - clientY / h;

      const dx = lastClientX >= 0 ? clientX - lastClientX : 0;
      const dy = lastClientY >= 0 ? clientY - lastClientY : 0;
      const speed = Math.min(1.4, Math.hypot(dx, dy) / 34);

      lastClientX = clientX;
      lastClientY = clientY;

      trails[trailIdx] = {
        x,
        y,
        radius: 0.13 + speed * 0.085,
        strength: Math.min(1.0, (0.48 + speed * 0.48) * boost),
      };
      trailIdx = (trailIdx + 1) % MAX_TRAILS;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${clientX - 3}px, ${clientY - 3}px, 0)`;
        cursorDotRef.current.style.opacity = "1";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pushTrail(e.clientX, e.clientY, 1.0);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) pushTrail(t.clientX, t.clientY, 1.15);
    };

    const onScroll = () => {
      // Subtle organic scroll ripple
      pushTrail(
        window.innerWidth * (0.25 + ((window.scrollY * 0.0007) % 0.5)),
        window.innerHeight * 0.52,
        0.55
      );
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const resize = () => {
      // Half-resolution render buffer gives silky smooth blur-free fluid folds at 60fps
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const scale = 0.65 * dpr;
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const startTime = performance.now();
    let lastFrameTime = startTime;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      for (let i = 0; i < MAX_TRAILS; i++) {
        const t = trails[i];
        if (t.strength > 0) {
          t.strength = Math.max(0, t.strength - dt * 0.55);
          t.radius += dt * 0.055;
        }
        flatTrails[i * 4] = t.x;
        flatTrails[i * 4 + 1] = t.y;
        flatTrails[i * 4 + 2] = t.radius;
        flatTrails[i * 4 + 3] = t.strength;
      }

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform4fv(uTrails, flatTrails);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      // Keep running continuously for subtle silk breathing when visible
      if (!document.hidden) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && rafId === 0) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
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
