export const SHARE_VIDEO_FILE_NAME = "golf-shot.mp4";

/**
 * Videos on the CloudFront CDN have no CORS header, so fetch them through our own origin.
 * Same-origin and blob addresses are used as they are.
 */
export function sameOriginVideoUrl(url: string): string {
  if (typeof window === "undefined") return url
  try {
    const parsed = new URL(url, window.location.href)
    if (parsed.origin === window.location.origin) return url
    if (parsed.protocol === "https:" && /^d[a-z0-9]+\.cloudfront\.net$/.test(parsed.hostname)) {
      return `/m-media?src=${encodeURIComponent(parsed.href)}`
    }
  } catch {
    /* not a URL we can rewrite */
  }
  return url
}

export async function downloadVideoFile(
  url: string,
  onProgress: (percent: number | null) => void,
  signal?: AbortSignal,
): Promise<File> {
  const res = await fetch(sameOriginVideoUrl(url), { signal, cache: "no-store" });
  if (!res.ok || !res.body) {
    throw new Error(`video ${res.status}`);
  }
  const total = Number(res.headers.get("content-length"));
  const reader = res.body.getReader();
  const parts: BlobPart[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    received += value.length;
    onProgress(total ? Math.round((100 * received) / total) : null);
  }
  return new File(parts, SHARE_VIDEO_FILE_NAME, { type: "video/mp4" });
}

/** Phones/tablets that can share a video file via the system sheet. */
export function supportsVideoFileShare(): boolean {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(pointer: coarse)").matches) return false;
  const probe = new File([""], SHARE_VIDEO_FILE_NAME, { type: "video/mp4" });
  return Boolean(navigator.canShare?.({ files: [probe] }));
}