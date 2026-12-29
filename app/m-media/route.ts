import type { NextRequest } from "next/server";

/**
 * Same-origin copy of a swing video, so "Share video" / "Download video" can read the file.
 * The video CDN sends no CORS header, so a direct browser fetch of the mp4 is blocked.
 * Only public CloudFront video files are passed through.
 */
const ALLOWED_HOST = /^d[a-z0-9]+\.cloudfront\.net$/;

export async function GET(req: NextRequest) {
  const src = req.nextUrl.searchParams.get("src") || "";
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return new Response("Bad video address", { status: 400 });
  }
  if (url.protocol !== "https:" || !ALLOWED_HOST.test(url.hostname) || !/\.mp4$/i.test(url.pathname)) {
    return new Response("Video not allowed", { status: 400 });
  }

  const headers = new Headers();
  const range = req.headers.get("range");
  if (range) headers.set("range", range);

  let upstream: Response;
  try {
    upstream = await fetch(url, { headers, cache: "no-store" });
  } catch {
    return new Response("Could not load the video", { status: 502 });
  }
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Could not load the video", { status: upstream.status });
  }

  const out = new Headers();
  for (const name of ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  if (!out.has("content-type")) out.set("content-type", "video/mp4");
  out.set("cache-control", "private, max-age=300");
  return new Response(upstream.body, { status: upstream.status, headers: out });
}
