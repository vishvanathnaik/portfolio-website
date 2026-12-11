import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/blog", destination: "/essays", permanent: true },
      { source: "/blog/:path*", destination: "/essays", permanent: true },
    ];
  },
};

export default nextConfig;
