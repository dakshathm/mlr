import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.mangaloretravelscorporation.com",
      },
      {
        protocol: "https",
        hostname: "www.figma.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
