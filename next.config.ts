import type { NextConfig } from "next";
import { PICTURE_HOSTS, THUMB_QUALITY, THUMB_WIDTHS } from "./lib/thumb";

const backendUrl = (
  process.env.NEXT_PUBLIC_BACKEND_URL || "https://api.sitro.in"
).replace(/\/$/, "");

/** Addresses of the previous teeshot.ai site (text messages and saved links still use them). */
const OLD_ADDRESSES: Record<string, string> = {
  "/my-swings": "/my-swings",
  "/my-wins": "/my-wins",
  "/play": "/play",
  "/leaderboard": "/leaderboard",
  "/how-to-play": "/how-to-play",
  "/for-courses": "/for-courses",
  "/support": "/support",
  "/account": "/login",
  "/login": "/login",
  "/shot-result": "/my-swings",
  "/shot-result/:shotId": "/shot-result/:shotId",
  "/ai-coaching": "/coaching",
  "/ai-coaching/:shotId": "/coaching/:shotId",
};
const PHONE = { type: "header" as const, key: "user-agent", value: ".*(?:Mobi|Android|iPhone|iPod).*" };

const nextConfig: NextConfig = {
  cacheComponents: false,
  // Light copies of the shots' stored pictures (lib/thumb.ts), made once and kept a week.
  images: {
    remotePatterns: PICTURE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
    formats: ["image/webp"],
    imageSizes: [THUMB_WIDTHS[0], THUMB_WIDTHS[1]],
    deviceSizes: [THUMB_WIDTHS[2], THUMB_WIDTHS[3]],
    qualities: [THUMB_QUALITY],
    minimumCacheTTL: 7 * 24 * 60 * 60,
  },
  async headers() {
    // Fonts never change under the same name; without this the browser asks again on every page.
    return [
      {
        source: "/shared/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // The front door sends people straight on; app/page.tsx only handles ?view=.
    const home = { source: "/", permanent: false };
    const view = { type: "query" as const, key: "view" };
    return [
      { ...home, has: [PHONE], missing: [view], destination: "/m" },
      { ...home, missing: [PHONE, view], destination: "/web" },
      ...Object.entries(OLD_ADDRESSES).flatMap(([source, path]) => [
        { source, has: [PHONE], destination: `/m${path}`, permanent: false },
        { source, missing: [PHONE], destination: `/web${path}`, permanent: false },
      ]),
    ];
  },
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
