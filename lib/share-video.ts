export const SHARE_VIDEO_FILE_NAME = "golf-shot.mp4";

export async function downloadVideoFile(
  url: string,
  onProgress: (percent: number | null) => void,
  signal?: AbortSignal,
): Promise<File> {
  const res = await fetch(url, { signal, cache: "no-store" });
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