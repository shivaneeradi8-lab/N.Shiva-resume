import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static image optimization
  images: {
    unoptimized: false,
  },
  // Compress output
  compress: true,
};

export default nextConfig;
