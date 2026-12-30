import type { Shot } from "@/lib/api";
import {
  isShotProcessing,
  pickListPosterUrl,
  shotShowsYouWon,
} from "@/lib/shotsUi";
import { formatMoney } from "@/lib/storage";

export type SwingsChipKey = "all" | "won" | "ai" | "ctp";

export type SwingsRowView = {
  shotId: string;
  href: string;
  when: string;
  tagsLine: string;
  status: string;
  statusClass: "s-ready" | "s-money" | "s-muted";
  poster?: string;
  processing: boolean;
  filter: { won: boolean; ai: boolean; ctp: boolean };
};

function formatWhen(shot: Shot): string {
  const hole =
    shot.holeNumber != null ? `Hole ${shot.holeNumber}` : "Swing";
  const iso = shot.processedAt || shot.createdAt;
  if (!iso) return hole;
  const dt = new Date(iso);
  const tail = dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return `${hole} · ${tail}`;
}

function monthKey(iso: string | null | undefined): string {
  if (!iso) return "Earlier";
  try {
    return new Date(iso).toLocaleString("en-US", { month: "long" });
  } catch {
    return "Earlier";
  }
}

function coachingReady(shot: Shot): boolean {
  if (!shot.aiCoachRequested) return false;
  const st = String(shot.aiCoach?.status || "").toLowerCase();
  if (st === "completed" || st === "ready") return true;
  const items = shot.mediaItems || [];
  for (const item of items) {
    const k = String(item.mediaKind || "").toLowerCase();
    if ((k === "coach_overlay" || k === "coach_video") && item.mediaUrl) {
      return true;
    }
  }
  return false;
}

export function buildSwingsRowView(
  shot: Shot,
  basePath: string
): SwingsRowView {
  const shotId = shot.shotId || "";
  const processing = isShotProcessing(shot);
  const isHio = shotShowsYouWon(shot);
  const tags = {
    ctp: !isHio,
    ai: Boolean(shot.aiCoachRequested),
    hio: isHio,
  };
  const parts: string[] = [];
  if (isHio) parts.push("Hole in One");
  else parts.push("Closest to Pin");
  if (tags.ai) parts.push("AI Coach");

  const ready = coachingReady(shot);
  const won = isHio;
  let status = ready ? "Coaching ready" : processing ? "Processing…" : "Measured";
  let statusClass: SwingsRowView["statusClass"] = ready
    ? "s-ready"
    : "s-muted";
  let wonText = "";
  if (won && shot.potentialPayout != null) {
    wonText = `Won · ${formatMoney(shot.potentialPayout)}`;
    status = wonText;
    statusClass = "s-money";
  }

  const poster = processing ? undefined : pickListPosterUrl(shot);

  return {
    shotId,
    href: shotId ? `${basePath}/shot-result/${encodeURIComponent(shotId)}` : "#",
    when: formatWhen(shot),
    tagsLine: parts.join(" · "),
    status: wonText || status,
    statusClass,
    poster,
    processing: processing && !poster,
    filter: {
      won: Boolean(won || wonText),
      ai: tags.ai,
      ctp: tags.ctp,
    },
  };
}

export function groupSwingsByMonth(shots: Shot[]) {
  const sorted = [...shots].sort((a, b) => {
    const ta = new Date(a.processedAt || a.createdAt || 0).getTime();
    const tb = new Date(b.processedAt || b.createdAt || 0).getTime();
    return tb - ta;
  });
  const groups: { month: string; shots: Shot[] }[] = [];
  let current = "";
  for (const shot of sorted) {
    const mk = monthKey(shot.processedAt || shot.createdAt);
    if (mk !== current) {
      groups.push({ month: mk, shots: [] });
      current = mk;
    }
    groups[groups.length - 1].shots.push(shot);
  }
  return groups;
}

export function swingsChipCounts(rows: SwingsRowView[]) {
  return {
    all: rows.length,
    won: rows.filter((r) => r.filter.won).length,
    ai: rows.filter((r) => r.filter.ai).length,
    ctp: rows.filter((r) => r.filter.ctp).length,
  };
}

export function winsCardFromRows(rows: SwingsRowView[]) {
  const won = rows.filter((r) => r.filter.won);
  let totalPayout = 0;
  won.forEach((r) => {
    const m = r.status.match(/\$([\d,]+)/);
    if (m) totalPayout += Number(m[1].replace(/,/g, "")) || 0;
  });
  return {
    totalPayout,
    amount: totalPayout > 0 ? formatMoney(totalPayout) : won.length ? "—" : "$0",
    meta:
      won.length === 0
        ? rows.length
          ? `0 wins from ${rows.length} swing${rows.length === 1 ? "" : "s"}`
          : "No swings yet"
        : `${won.length} win${won.length === 1 ? "" : "s"} from ${rows.length} swing${rows.length === 1 ? "" : "s"}`,
  };
}