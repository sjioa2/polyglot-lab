import type { NextConfig } from "next";

const apiOrigin = (process.env.API_BASE_URL ?? "http://localhost:8080").replace(/\/$/, "");

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiOrigin}/api/:path*` }];
  },
};

export default nextConfig;
