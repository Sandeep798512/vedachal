"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function VedachalMedallion3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting — warm gold highlights + deep maroon rim light
    const ambientLight = new THREE.AmbientLight(0xfff1d0, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf6d379, 2.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x7c1626, 4.5, 18);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const topSpot = new THREE.PointLight(0xffe7a8, 2.0, 16);
    topSpot.position.set(0, 5, 2);
    scene.add(topSpot);

    const medallionGroup = new THREE.Group();

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.88,
      roughness: 0.22,
    });

    const darkObsidianMaterial = new THREE.MeshStandardMaterial({
      color: 0x160a0d,
      metalness: 0.55,
      roughness: 0.35,
    });

    // Outer Hexagonal Royal Crest Ring
    const outerRingGeo = new THREE.TorusGeometry(1.75, 0.085, 20, 6);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMaterial);
    medallionGroup.add(outerRing);

    // Inner Circular Seal
    const innerRingGeo = new THREE.TorusGeometry(1.22, 0.04, 16, 48);
    const innerRing = new THREE.Mesh(innerRingGeo, goldMaterial);
    medallionGroup.add(innerRing);

    // Dark Obsidian Core Disc
    const coreGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.14, 48);
    coreGeo.rotateX(Math.PI / 2);
    const coreDisc = new THREE.Mesh(coreGeo, darkObsidianMaterial);
    medallionGroup.add(coreDisc);

    // 6-Petal Sacred Lotus Emblem matching Vedachal's logo
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, 0);
    petalShape.bezierCurveTo(0.22, 0.35, 0.18, 0.82, 0, 1.05);
    petalShape.bezierCurveTo(-0.18, 0.82, -0.22, 0.35, 0, 0);

    const petalGeo = new THREE.ExtrudeGeometry(petalShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    petalGeo.translate(0, 0, -0.04);

    for (let i = 0; i < 6; i++) {
      const petal = new THREE.Mesh(petalGeo, goldMaterial);
      petal.rotation.z = (i * Math.PI) / 3;
      petal.position.z = 0.08;
      medallionGroup.add(petal);

      const backPetal = petal.clone();
      backPetal.position.z = -0.08;
      medallionGroup.add(backPetal);
    }

    // Center Bindu Jewel
    const binduGeo = new THREE.OctahedronGeometry(0.18, 1);
    const bindu = new THREE.Mesh(binduGeo, goldMaterial);
    bindu.position.z = 0.14;
    medallionGroup.add(bindu);

    // Hanging Brass Chain Cord above the crest
    const chainGeo = new THREE.CylinderGeometry(0.018, 0.018, 2.5, 8);
    const chain = new THREE.Mesh(chainGeo, goldMaterial);
    chain.position.y = 3.0;
    medallionGroup.add(chain);

    scene.add(medallionGroup);

    let targetRotX = 0.08;
    let targetRotY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = x * 0.75;
      targetRotX = y * 0.45;
    };

    container.addEventListener("pointermove", handlePointerMove);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();
      medallionGroup.rotation.y +=
        (targetRotY + Math.sin(elapsed * 0.6) * 0.45 - medallionGroup.rotation.y) *
        0.04;
      medallionGroup.rotation.x +=
        (targetRotX - medallionGroup.rotation.x) * 0.04;
      medallionGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafId === 0) {
          animate();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      renderer.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      coreGeo.dispose();
      petalGeo.dispose();
      binduGeo.dispose();
      chainGeo.dispose();
      goldMaterial.dispose();
      darkObsidianMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
      aria-label="Interactive 3D Vedachal Gold Seal"
    />
  );
}
