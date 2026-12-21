"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <div className="h-[260px] w-[260px] rounded-full border border-[#D2B48C]/15 opacity-70 sm:h-[320px] sm:w-[320px]" />
    </div>
  );
}

function ThreePortraitStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);

    const root = new THREE.Group();
    scene.add(root);

    const isMobile = window.innerWidth < 768;

    // 1. Subtle sculptural wireframe core
    const coreGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const wireGeo = new THREE.WireframeGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd2b48c,
      transparent: true,
      opacity: isMobile ? 0.34 : 0.24,
    });
    const coreWire = new THREE.LineSegments(wireGeo, wireMat);
    root.add(coreWire);

    const innerGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x07080a,
      transparent: true,
      opacity: 0.65,
    });
    const innerShell = new THREE.Mesh(innerGeo, innerMat);
    root.add(innerShell);

    // 2. Refined thin gyroscopic orbital rings + subtle satellite nodes
    const tubeBoost = isMobile ? 1.55 : 1;
    const ringSpecs = [
      { radius: 1.95, tube: 0.011 * tubeBoost, color: 0xd2b48c, opacity: isMobile ? 0.68 : 0.45, rx: 1.05, ry: 0.35, speed: 0.0046 },
      { radius: 2.32, tube: 0.008 * tubeBoost, color: 0xf7f6f2, opacity: isMobile ? 0.42 : 0.24, rx: -0.78, ry: 0.92, speed: -0.0035 },
      { radius: 2.68, tube: 0.007 * tubeBoost, color: 0x8c919b, opacity: isMobile ? 0.36 : 0.2, rx: 0.45, ry: -1.15, speed: 0.0028 },
    ];

    const rings: { group: THREE.Group; speed: number }[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [coreGeo, wireGeo, innerGeo];
    const disposableMats: THREE.Material[] = [wireMat, innerMat];

    const satGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const haloGeo = new THREE.SphereGeometry(0.09, 12, 12);
    disposableGeos.push(satGeo, haloGeo);

    const satMatGold = new THREE.MeshBasicMaterial({
      color: 0xf7e4c8,
      transparent: true,
      opacity: 0.85,
    });
    const satMatHalo = new THREE.MeshBasicMaterial({
      color: 0xd2b48c,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposableMats.push(satMatGold, satMatHalo);

    ringSpecs.forEach((spec, idx) => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.set(spec.rx, spec.ry, idx * 0.7);

      const tGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 10, 110);
      const tMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
      });
      disposableGeos.push(tGeo);
      disposableMats.push(tMat);

      ringGroup.add(new THREE.Mesh(tGeo, tMat));

      for (let s = 0; s < 2; s++) {
        const angle = idx * 1.4 + s * Math.PI;
        const node = new THREE.Mesh(satGeo, satMatGold);
        node.position.set(
          Math.cos(angle) * spec.radius,
          Math.sin(angle) * spec.radius,
          0
        );
        node.add(new THREE.Mesh(haloGeo, satMatHalo));
        ringGroup.add(node);
      }

      root.add(ringGroup);
      rings.push({ group: ringGroup, speed: spec.speed });
    });

    // 3. Fine compact 3D particle halo around the portrait
    const particleCount = isMobile ? 540 : 820;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cSand = new THREE.Color(0xd2b48c);
    const cBone = new THREE.Color(0xf7f6f2);
    const cSlate = new THREE.Color(0x525866);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 1.65 + Math.random() * 2.1;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = Math.random();
      const c = pick < 0.4 ? cSand : pick < 0.72 ? cBone : cSlate;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.036 : 0.024,
      vertexColors: true,
      transparent: true,
      opacity: isMobile ? 0.8 : 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposableGeos.push(pGeo);
    disposableMats.push(pMat);

    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    let targetPtrX = 0;
    let targetPtrY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let scrollFactor = 0;
    let baseScale = 0.8;

    const handlePointerMove = (e: PointerEvent) => {
      targetPtrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetPtrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      targetPtrX = (touch.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetPtrY = (touch.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(1.5, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const aspect = width / height;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);

      // Keep gyroscope vivid, spacious, and centered behind the portrait on both mobile & desktop
      if (width < 480) {
        baseScale = 0.88;
        camera.position.z = 7.4;
      } else {
        baseScale = 0.82;
        camera.position.z = 8.0;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);
    handleResize();
    handleScroll();

    let rafId = 0;
    let isVisible = true;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ptrX += (targetPtrX - ptrX) * 0.06;
      ptrY += (targetPtrY - ptrY) * 0.06;
      elapsed += dt;

      coreWire.rotation.y += 0.2 * dt;
      coreWire.rotation.x += 0.1 * dt;
      innerShell.rotation.copy(coreWire.rotation);
      particles.rotation.y -= 0.07 * dt;
      particles.rotation.x += 0.025 * dt;

      rings.forEach((r) => {
        r.group.rotation.z += r.speed * 58 * dt;
        r.group.rotation.x += r.speed * 16 * dt;
      });

      // Distinct autonomous 3D sway so the gyroscope feels alive even without a mouse on mobile
      const autoSwayY = Math.sin(elapsed * 0.68) * (isMobile ? 0.28 : 0.16);
      const autoSwayX = Math.cos(elapsed * 0.5) * (isMobile ? 0.16 : 0.1);

      root.position.x = ptrX * 0.22;
      root.position.y = -0.06 - ptrY * 0.16;
      root.rotation.y = autoSwayY + ptrX * 0.3 + scrollFactor * 0.75;
      root.rotation.x = autoSwayX + ptrY * 0.2 + scrollFactor * 0.35;
      root.scale.setScalar(baseScale + Math.sin(elapsed * 1.15) * 0.024);

      renderer.render(scene, camera);

      if (isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const interObs = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? true;
      if (isVisible && !rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    interObs.observe(container);

    const handleVisibility = () => {
      if (!document.hidden && isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      resizeObs.disconnect();
      interObs.disconnect();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-5 -inset-y-4 overflow-hidden opacity-100 [mask-image:radial-gradient(ellipse_at_center,black_54%,transparent_86%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_54%,transparent_86%)] md:-inset-x-6 md:-inset-y-8 md:opacity-85 md:[mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_76%)] md:[-webkit-mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_76%)]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export function Hero3D() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setCanRenderWebGL(false);
      return;
    }
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      setCanRenderWebGL(Boolean(gl));
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  if (!canRenderWebGL) {
    return <StaticFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticFallback />}>
      <ThreePortraitStage />
    </WebGLErrorBoundary>
  );
}
