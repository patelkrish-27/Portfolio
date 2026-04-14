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
  async rewrites() {
    return [
      {
        source: "/leetcode",
        destination: "https://leetcode.com/graphql",
      },
    ];
  },
};

export default nextConfig;
