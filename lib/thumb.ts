/** Where the shots' stored pictures live. The same list is in public/js/teeshot-thumb.js for the plain pages. */
export const PICTURE_HOSTS = ["d3swqc5tw3uwwq.cloudfront.net", "d3u650ez352s8w.cloudfront.net"];
/** Widths the picture service makes; `thumb` takes only these. */
export const THUMB_WIDTHS = [96, 192, 384, 640] as const;
export const THUMB_QUALITY = 60;

/**
 * A light copy of a stored shot picture: about 5 KB for a list instead of 90 to 170 KB. Signed links change every few
 * hours, so they would be made again and again: those keep the original, as does any other address.
 */
export function thumb(url: string, width: (typeof THUMB_WIDTHS)[number]): string;
export function thumb(url: string | null | undefined, width: (typeof THUMB_WIDTHS)[number]): string | undefined;
export function thumb(url: string | null | undefined, width: (typeof THUMB_WIDTHS)[number]) {
  if (!url) return undefined;
  try {
    const at = new URL(url);
    if (!PICTURE_HOSTS.includes(at.hostname) || at.searchParams.has("X-Amz-Signature")) return url;
    return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${THUMB_QUALITY}`;
  } catch {
    return url;
  }
}
