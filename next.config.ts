import type { NextConfig } from "next";

const backendUrl = (
  process.env.NEXT_PUBLIC_BACKEND_URL || "https://api.sitro.in"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  cacheComponents: false,
  async rewrites() {
    return [
      { source: "/web/:path*.html", destination: "/web/:path*" },
      { source: "/m/:path*.html", destination: "/m/:path*" },
      { source: "/portal/:path*.html", destination: "/portal/:path*" },
      { source: "/web/shot-result", destination: "/web/my-swings" },
      { source: "/m/shot-result", destination: "/m/my-swings" },
      {
        source: "/api/public/:path*",
        destination: `${backendUrl}/public/:path*`,
      },
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
