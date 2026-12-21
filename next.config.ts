import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The original serves its pre-compressed webp files directly.
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default nextConfig;
