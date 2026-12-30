import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows local SVG archival placeholder plates and static assets to deploy cleanly on Vercel.
    unoptimized: true,
  },
};

export default nextConfig;
