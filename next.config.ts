import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Resize per device: phones get ~1080px webp instead of the 2752px originals.
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  turbopack: { root: __dirname },
};

export default nextConfig;
