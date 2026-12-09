"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const OrbitalSphereBackground = dynamic(
  () =>
    import("@designcodeio/threeui/components/OrbitalSphereBackground").then(
      (mod) => mod.OrbitalSphereBackground
    ),
  { ssr: false }
);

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
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden md:block bg-[#0C0D0F]"
    >
      <div className="absolute right-[5%] top-[12%] h-[360px] w-[360px] rounded-full border border-[#23262D] opacity-60 lg:h-[480px] lg:w-[480px]" />
    </div>
  );
}

export function Hero3D() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !window.matchMedia("(min-width: 768px)").matches) {
      setCanRenderWebGL(false);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden md:block"
      >
        <div className="h-full w-full opacity-90 grayscale-[72%] brightness-[1.15] contrast-110">
          <OrbitalSphereBackground
            className="!h-full !w-full !bg-transparent"
            speed={0.45}
            particleSize={0.022}
            particleOpacity={0.95}
            orbitOpacity={0.48}
            haloOpacity={0.35}
            scale={1.12}
            hue={0}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0D0F]/85 via-[#0C0D0F]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D0F] via-transparent to-[#0C0D0F]/25" />
      </div>
    </WebGLErrorBoundary>
  );
}
