import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  trailingSlash: true,
  ...(phase === PHASE_DEVELOPMENT_SERVER
    ? { distDir: ".next-dev" }
    : { output: "export" }),
  outputFileTracingRoot: __dirname,
  images: {
    unoptimized: true,
  },
});

export default nextConfig;
