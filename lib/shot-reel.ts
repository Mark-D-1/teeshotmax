import type { Shot } from "@/lib/api";
import { normalizeValue, toVideoUrl } from "@/lib/shotsUi";

export const getShotReel = (
  shot: Pick<Shot, "mediaItems">
): { videoUrl: string; posterUrl: string | null } | null => {
  const items = shot.mediaItems ?? [];
  const video = items.find(
    (m) => normalizeValue(m.mediaKind) === "shot_reel" && m.mediaUrl
  );
  if (!video?.mediaUrl) return null;
  const rawPoster =
    items.find(
      (m) =>
        normalizeValue(m.mediaKind) === "shot_reel_thumbnail" && m.mediaUrl
    )?.mediaUrl ?? null;
  const videoUrl =
    toVideoUrl(video.mediaUrl, video.mediaKind) || video.mediaUrl;
  const posterUrl = rawPoster
    ? toVideoUrl(rawPoster, "shot_reel_thumbnail") || rawPoster
    : null;
  return { videoUrl, posterUrl };
};