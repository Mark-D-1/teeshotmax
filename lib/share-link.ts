import { api, type Shot } from "@/lib/api";
import { formatShotDistanceHeadline } from "@/lib/shotDistances";

export const SHARE_TITLE = "My TeeShot.ai shot";

/** "Hole 5 at Glen Eagle: 23.4 ft from the pin", from whatever the shot really has. */
export function shotSummary(shot: Pick<Shot, "holeNumber" | "courseName" | "ballInHole" | "ballToPinFt">) {
  const where = [
    shot.holeNumber != null ? `Hole ${shot.holeNumber}` : null,
    shot.courseName ? `at ${shot.courseName}` : null,
  ]
    .filter(Boolean)
    .join(" ");
  const result = formatShotDistanceHeadline(shot);
  return [where, result].filter(Boolean).join(": ");
}

/**
 * Makes the shot public (only ever on the player's own tap) and hands out its share page link.
 * Returns the message to show, or null when there is nothing to say.
 */
export async function shareShotLink(userId: string, shot: Shot): Promise<string | null> {
  try {
    await api.shots.share(userId, shot.shotId);
  } catch {
    return "Could not share. Please try again.";
  }
  const url = `${location.origin}/share/${encodeURIComponent(shot.shotId)}`;
  if (navigator.share) {
    try {
      const summary = shotSummary(shot);
      await navigator.share({ title: SHARE_TITLE, ...(summary ? { text: summary } : {}), url });
      return null;
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return null;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "Link copied";
  } catch {
    return `Copy this link: ${url}`;
  }
}
