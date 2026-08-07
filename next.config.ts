import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/prototype",
        destination: "/demo",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
