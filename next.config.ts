import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ptlkrish.vercel.app",
      },
    ],
  },
};

export default nextConfig;
