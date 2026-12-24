import type { Shot } from "@/lib/api";
import { formatBallSpeedLabel, formatPinDistanceGrid } from "@/lib/shotsUi";
import { formatTotalDistanceLabel } from "@/lib/shotDistances";
import { getShotReel } from "@/lib/shot-reel";

export function formatResultMeta(shot: Shot | null): string {
  if (!shot) return "";
  const parts: string[] = [];
  if (shot.courseName) parts.push(shot.courseName);
  if (shot.holeNumber != null) parts.push(`Hole ${shot.holeNumber}`);
  if (shot.par != null) parts.push(`Par ${shot.par}`);
  const when = shot.processedAt || shot.createdAt;
  if (when) {
    parts.push(
      new Date(when).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }
  return parts.join(" · ");
}

export function holeChyLine(shot: Shot): string {
  const parts: string[] = [];
  if (shot.holeNumber != null) parts.push(`Hole ${shot.holeNumber}`);
  if (shot.par != null) parts.push(`Par ${shot.par}`);
  if (shot.teeToPinYd != null && Number.isFinite(shot.teeToPinYd)) {
    parts.push(`${Math.round(shot.teeToPinYd)} yds`);
  }
  return parts.join(" · ");
}

export function coachGateScore(shot: Shot): number | null {
  const rec = shot.aiCoach?.scoreSummary;
  if (rec && typeof rec.score === "number" && Number.isFinite(rec.score)) {
    return Math.round(rec.score);
  }
  return null;
}

export function shotReelFromShot(shot: Shot) {
  const reel = getShotReel(shot);
  if (!reel) return null;
  return { url: reel.videoUrl, poster: reel.posterUrl };
}

export function pinDisplayHtml(shot: Shot): string {
  const pin = formatPinDistanceGrid(shot);
  if (!pin) return "—";
  const m = pin.match(/^([\d.]+)\s*ft/);
  if (m) return `${m[1]} <span>ft</span>`;
  return pin;
}

export function ballSpeedHtml(shot: Shot): string | null {
  if (shot.ballSpeedMph == null || shot.ballSpeedMph <= 0) return null;
  const v = formatBallSpeedLabel(shot).replace(" mph", "");
  return `${v} <span>mph</span>`;
}

export function totalDistHtml(shot: Shot): string | null {
  const t = formatTotalDistanceLabel(shot);
  if (!t || t === "—") return null;
  const n = t.replace(/\s*yd.*/, "");
  return `${n} <span>yd</span>`;
}

export function launchHtml(shot: Shot): string | null {
  if (shot.launchAngleDeg == null) return null;
  return `${Number(shot.launchAngleDeg).toFixed(1)}<span>°</span>`;
}
