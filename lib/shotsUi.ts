import type { Shot, ShotMedia } from "@/lib/api"
import type { Shot as UiShot } from "@/lib/data"
import {
  formatBallToPinGridLabel,
  formatBallToPinListLabel,
  formatShotDistanceHeadline,
  formatTotalDistanceLabel as formatTotalDistanceYdLabel
} from "@/lib/shotDistances"
import { formatMoney } from "@/lib/storage"

/** CloudFront distribution for shot playback. */
export const CF_DOMAIN = "d3swqc5tw3uwwq.cloudfront.net"

export const CF_KINDS = new Set([
  "launch_angle",
  "hole",
  "annotated",
  "hole_annotated",
  "launch_feed_proxy",
  "hole_feed_proxy",
  "launch_thumbnail",
  "hole_thumbnail",
  "wide_angle",
  "coach_overlay",
  "coach_video",
  "coach_thumbnail",
  "side_cam",
  "summary",
  "replay_3d",
  "replay_3d_thumbnail",
  "shot_reel",
  "shot_reel_thumbnail"
])

const REPLAY_MEDIA_KINDS = new Set(["replay_3d", "replay_3d_thumbnail"])

/** My Swings owner view: hide hole stream + annotated UHD; keep hole raw cam. */
const OWNER_MY_SWINGS_EXCLUDED = new Set(["hole_annotated", "hole_feed_proxy"])

const OWNER_LIST_VIDEO_KINDS = [
  "launch_feed_proxy",
  "launch_angle",
  "annotated",
  "wide_angle",
  "side_cam"
] as const

const HIDDEN_DETAIL_MEDIA_KINDS = new Set([
  "summary",
  "launch_thumbnail",
  "hole_thumbnail",
  "coach_overlay",
  "coach_video",
  "coach_thumbnail",
  "shot_reel",
  "shot_reel_thumbnail",
  ...REPLAY_MEDIA_KINDS
])

/** Stream proxy first — annotated UHD often stalls on mobile (Fairway/Jackpot owner). */
const LAUNCH_PLAYBACK_KINDS = ["launch_feed_proxy", "annotated"] as const
const HOLE_PLAYBACK_KINDS = ["hole_feed_proxy", "hole_annotated"] as const
const LIST_VIDEO_KINDS = ["launch_feed_proxy", "hole_feed_proxy"] as const
const LIST_STILL_KINDS = ["annotated", "hole_annotated"] as const
const LIST_RAW_FALLBACK_KINDS = ["launch_angle", "hole", "wide_angle", "side_cam"] as const

const cloudFrontPathFromMediaUrl = (mediaUrl: string) => {
  const trimmed = mediaUrl.trim()
  if (!trimmed) return ""
  if (trimmed.includes("://")) {
    const parsed = new URL(trimmed)
    return parsed.pathname
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`
}

export const normalizeValue = (value: string | null | undefined) =>
  String(value || "").trim().toLowerCase()

const isVideoMedia = (item: ShotMedia) =>
  typeof item.mediaContentType === "string"
    ? item.mediaContentType.startsWith("video/")
    : Boolean(item.mediaUrl)

export const findShotMedia = (shot: Shot, kind: string) => {
  const items = Array.isArray(shot.mediaItems) ? shot.mediaItems : []
  const target = normalizeValue(kind)
  return items.find((item) => normalizeValue(item.mediaKind) === target)
}

export const findShotMediaUrl = (shot: Shot, kind: string) => {
  const item = findShotMedia(shot, kind)
  if (!item?.mediaUrl) return undefined
  return toVideoUrl(item.mediaUrl, item.mediaKind) || item.mediaUrl
}

const pickFirstMediaUrl = (shot: Shot, kinds: readonly string[]) => {
  for (const kind of kinds) {
    const url = findShotMediaUrl(shot, kind)
    if (url) return url
  }
  return undefined
}

const pickFirstMedia = (shot: Shot, kinds: readonly string[]) => {
  for (const kind of kinds) {
    const item = findShotMedia(shot, kind)
    if (item?.mediaUrl) return item
  }
  return undefined
}

export const pickLaunchVideoUrl = (shot: Shot) =>
  pickFirstMediaUrl(shot, LAUNCH_PLAYBACK_KINDS)

export const pickLaunchPosterUrl = (shot: Shot) =>
  findShotMediaUrl(shot, "launch_thumbnail")

export const pickHoleVideoUrl = (shot: Shot) =>
  pickFirstMediaUrl(shot, HOLE_PLAYBACK_KINDS)

export const pickHolePosterUrl = (shot: Shot) =>
  findShotMediaUrl(shot, "hole_thumbnail")

export const pickListVideoUrl = (shot: Shot) =>
  pickFirstMediaUrl(shot, LIST_VIDEO_KINDS) ||
  pickFirstMediaUrl(shot, LIST_STILL_KINDS) ||
  pickFirstMediaUrl(shot, LIST_RAW_FALLBACK_KINDS)

/** My Swings list tiles — prefer raw launch/hole cams, not stream/annotated feeds. */
export const pickOwnerListVideoUrl = (shot: Shot) =>
  pickFirstMediaUrl(shot, OWNER_LIST_VIDEO_KINDS) ||
  pickFirstMediaUrl(shot, LIST_RAW_FALLBACK_KINDS)

export const pickListFallbackVideoUrl = (shot: Shot) =>
  pickFirstMediaUrl(shot, LIST_STILL_KINDS) ||
  pickFirstMediaUrl(shot, LIST_RAW_FALLBACK_KINDS)

export const pickListPosterUrl = (shot: Shot) =>
  pickLaunchPosterUrl(shot) || pickHolePosterUrl(shot)

const UHD_KIND_FOR_PLAYBACK: Record<string, string> = {
  launch_feed_proxy: "annotated",
  annotated: "annotated",
  launch_angle: "annotated",
  hole_feed_proxy: "hole_annotated",
  hole_annotated: "hole_annotated",
  hole: "hole_annotated"
}

export const uhdKindForPlayback = (mediaKind: string | null | undefined) =>
  UHD_KIND_FOR_PLAYBACK[normalizeValue(mediaKind)]

export const playbackSourcesForMedia = (shot: Shot, media: ShotMedia) => {
  const autoUrl = toVideoUrl(media.mediaUrl, media.mediaKind)
  const uhdKind = uhdKindForPlayback(media.mediaKind)
  const uhdUrl = uhdKind ? findShotMediaUrl(shot, uhdKind) : undefined
  const canUhd = Boolean(autoUrl && uhdUrl && uhdUrl !== autoUrl)
  return { autoUrl, uhdUrl, canUhd }
}

export const posterForMediaKind = (shot: Shot, mediaKind: string | null | undefined) => {
  const kind = normalizeValue(mediaKind)
  if (
    kind === "launch_feed_proxy" ||
    kind === "annotated" ||
    kind === "launch_angle"
  ) {
    return pickLaunchPosterUrl(shot)
  }
  if (
    kind === "hole_feed_proxy" ||
    kind === "hole_annotated" ||
    kind === "hole"
  ) {
    return pickHolePosterUrl(shot)
  }
  return undefined
}

export const mediaPriority = (mediaKind: string | null | undefined) => {
  switch (normalizeValue(mediaKind)) {
    case "launch_feed_proxy":
      return 1
    case "annotated":
      return 2
    case "hole_feed_proxy":
      return 3
    case "hole_annotated":
      return 4
    case "summary":
      return 5
    case "hole":
      return 6
    case "wide_angle":
      return 7
    case "launch_angle":
      return 8
    case "side_cam":
      return 9
    default:
      return 99
  }
}

export const formatMediaKindLabel = (
  mediaKind: string | null | undefined,
  index = 0,
  options?: { detailed?: boolean }
) => {
  const kind = normalizeValue(mediaKind)
  if (options?.detailed) {
    if (kind === "annotated") return "Launch annotated"
    if (kind === "launch_feed_proxy") return "Launch stream"
    if (kind === "launch_angle") return "Launch raw"
    if (kind === "hole_annotated") return "Hole annotated"
    if (kind === "hole_feed_proxy") return "Hole stream"
    if (kind === "hole") return "Hole raw"
  }
  if (kind === "launch_feed_proxy" || kind === "annotated" || kind === "launch_angle") {
    return "Launch angle"
  }
  if (kind === "hole_feed_proxy" || kind === "hole_annotated" || kind === "hole") {
    return "Hole cam"
  }
  if (kind === "wide_angle") return "Wide angle"
  if (kind === "summary") return "Summary"
  if (kind === "side_cam") return "Side cam"
  if (mediaKind) {
    return mediaKind.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
  }
  return `Angle ${index + 1}`
}

export const toVideoUrl = (
  mediaUrl: string | null | undefined,
  mediaKind: string | null | undefined
) => {
  if (!mediaUrl) return undefined
  const trimmed = mediaUrl.trim()
  if (!trimmed) return undefined

  // Backend returns signed S3 URLs — keep them intact (do not strip query signatures).
  if (trimmed.includes("://")) {
    try {
      const parsed = new URL(trimmed)
      const isSigned =
        parsed.search.includes("X-Amz-") ||
        parsed.search.includes("Signature=") ||
        parsed.search.includes("AWSAccessKeyId=")
      if (isSigned) return trimmed
      if (parsed.hostname.includes(CF_DOMAIN)) return trimmed
    } catch {
      return trimmed
    }
    // Absolute non-signed non-CF URL: still playable as-is
    return trimmed
  }

  const kind = normalizeValue(mediaKind)
  if (!CF_KINDS.has(kind)) {
    return trimmed.startsWith("/") ? trimmed : `/${trimmed}`
  }

  try {
    const path = cloudFrontPathFromMediaUrl(trimmed)
    if (!path) return trimmed
    return `https://${CF_DOMAIN}${path}`
  } catch {
    const fallbackPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`
    return `https://${CF_DOMAIN}${fallbackPath}`
  }
}

const isVisibleDetailMedia = (mediaKind: string | null | undefined) =>
  !HIDDEN_DETAIL_MEDIA_KINDS.has(normalizeValue(mediaKind))

const slotKinds = new Set([
  ...LAUNCH_PLAYBACK_KINDS,
  ...HOLE_PLAYBACK_KINDS
].map(normalizeValue))

const LAUNCH_SLOT_KINDS = new Set(["launch_feed_proxy", "annotated", "launch_angle"])
const HOLE_SLOT_KINDS = new Set(["hole_feed_proxy", "hole_annotated", "hole"])

const LAUNCH_SLOT_ORDER = ["launch_feed_proxy", "annotated", "launch_angle"] as const
const HOLE_SLOT_ORDER = ["hole_feed_proxy", "hole_annotated", "hole"] as const

/**
 * Playable URLs for the camera angle `mediaKind` belongs to, best first.
 * Feed-proxy files can be missing from the CDN (403) while the annotated / raw
 * cuts for the same angle still play, so players walk this list on error.
 */
export const listPlaybackCandidates = (
  shot: Shot,
  mediaKind: string | null | undefined
): string[] => {
  const kind = normalizeValue(mediaKind)
  const order = LAUNCH_SLOT_KINDS.has(kind)
    ? LAUNCH_SLOT_ORDER
    : HOLE_SLOT_KINDS.has(kind)
      ? HOLE_SLOT_ORDER
      : [kind]
  const urls: string[] = []
  for (const k of order) {
    const url = findShotMediaUrl(shot, k)
    if (url && !urls.includes(url)) urls.push(url)
  }
  return urls
}

/** Share links: one launch + one hole (+ extras), prefer stream proxies over annotated masters. */
const listShareShotVideos = (shot: Shot): ShotMedia[] => {
  const all = Array.isArray(shot.mediaItems) ? shot.mediaItems : []
  const result: ShotMedia[] = []

  const launch = pickFirstMedia(shot, ["launch_feed_proxy", "annotated", "launch_angle"])
  if (launch) result.push(launch)

  const hole = pickFirstMedia(shot, ["hole_feed_proxy", "hole_annotated", "hole"])
  if (hole) result.push(hole)

  const usedKinds = new Set(result.map((item) => normalizeValue(item.mediaKind)))
  const hasLaunch = Boolean(launch)
  const hasHole = Boolean(hole)

  for (const item of all) {
    const kind = normalizeValue(item.mediaKind)
    if (!isVisibleDetailMedia(item.mediaKind)) continue
    if (usedKinds.has(kind)) continue
    if (slotKinds.has(kind)) continue
    if (hasLaunch && LAUNCH_SLOT_KINDS.has(kind)) continue
    if (hasHole && HOLE_SLOT_KINDS.has(kind)) continue
    if (!isVideoMedia(item)) continue
    result.push(item)
    usedKinds.add(kind)
  }

  const sorted = [...result].sort((a, b) => mediaPriority(a.mediaKind) - mediaPriority(b.mediaKind))

  const fallbackKind = normalizeValue(shot.mediaKind)
  if (
    shot.mediaUrl &&
    isVisibleDetailMedia(shot.mediaKind) &&
    !sorted.some((item) => item.mediaUrl === shot.mediaUrl) &&
    !(hasLaunch && LAUNCH_SLOT_KINDS.has(fallbackKind)) &&
    !(hasHole && HOLE_SLOT_KINDS.has(fallbackKind))
  ) {
    sorted.push({
      mediaKind: shot.mediaKind ?? null,
      mediaUrl: shot.mediaUrl,
      mediaContentType: shot.mediaContentType ?? null
    })
  }

  return sorted
}

/** My Swings / owner detail: launch, hole raw, and extras (no hole stream/annotated). */
const listOwnerShotVideos = (shot: Shot): ShotMedia[] => {
  const all = Array.isArray(shot.mediaItems) ? shot.mediaItems : []
  const byKind = new Map<string, ShotMedia>()

  for (const item of all) {
    if (!item?.mediaUrl) continue
    if (!isVisibleDetailMedia(item.mediaKind)) continue
    if (!isVideoMedia(item)) continue
    const kind = normalizeValue(item.mediaKind)
    if (OWNER_MY_SWINGS_EXCLUDED.has(kind)) continue
    if (!byKind.has(kind)) byKind.set(kind, item)
  }

  const sorted = [...byKind.values()].sort(
    (a, b) => mediaPriority(a.mediaKind) - mediaPriority(b.mediaKind)
  )

  const fallbackKind = normalizeValue(shot.mediaKind)
  if (
    shot.mediaUrl &&
    isVisibleDetailMedia(shot.mediaKind) &&
    !OWNER_MY_SWINGS_EXCLUDED.has(fallbackKind) &&
    isVideoMedia({
      mediaUrl: shot.mediaUrl,
      mediaContentType: shot.mediaContentType ?? null,
      mediaKind: shot.mediaKind ?? null
    }) &&
    !sorted.some((item) => item.mediaUrl === shot.mediaUrl) &&
    !byKind.has(fallbackKind)
  ) {
    sorted.push({
      mediaKind: shot.mediaKind ?? null,
      mediaUrl: shot.mediaUrl,
      mediaContentType: shot.mediaContentType ?? null
    })
  }

  return sorted
}

export type ShotVideoListScope = "owner" | "share"

export const listShotVideos = (
  shot: Shot,
  options?: { scope?: ShotVideoListScope }
): ShotMedia[] => {
  const scope = options?.scope ?? "share"
  return scope === "owner" ? listOwnerShotVideos(shot) : listShareShotVideos(shot)
}

export const pickPreferredMedia = (shot: Shot) => {
  const videos = listShotVideos(shot)
  const launch =
    pickFirstMedia(shot, LAUNCH_PLAYBACK_KINDS) ||
    videos.find((item) => normalizeValue(item.mediaKind) === "annotated") ||
    videos.find((item) => normalizeValue(item.mediaKind) === "hole_feed_proxy")
  const topLevelFallback =
    shot.mediaUrl && isVisibleDetailMedia(shot.mediaKind)
      ? {
          mediaKind: shot.mediaKind ?? null,
          mediaUrl: shot.mediaUrl,
          mediaContentType: shot.mediaContentType ?? null
        }
      : null
  const activeMedia = launch || videos[0] || topLevelFallback || null
  const poster = activeMedia ? posterForMediaKind(shot, activeMedia.mediaKind) : pickLaunchPosterUrl(shot)
  return { videos, activeMedia, poster }
}

export const isShotProcessing = (shot: Pick<Shot, "status" | "state">) => {
  const status = normalizeValue(shot.status || shot.state)
  return ["submitted", "queued", "pending", "processing", "in_progress"].includes(status)
}

export const formatDistanceLabel = (shot: Shot) => {
  const headline = formatShotDistanceHeadline(shot)
  if (headline) return headline
  if (shot.carryDistanceYd != null) return `${Math.round(shot.carryDistanceYd)} yd carry`
  return "—"
}

export const formatLaunchLabel = (shot: Shot) => {
  if (shot.launchAngleDeg != null) return `${Number(shot.launchAngleDeg).toFixed(1)}° Launch`
  return "—"
}

export const formatCarryLabel = (shot: Shot) => {
  if (shot.carryDistanceYd == null) return "—"
  return `${Math.round(shot.carryDistanceYd)} ft`
}

export const formatBallSpeedLabel = (shot: Shot) => {
  if (shot.ballSpeedMph == null || shot.ballSpeedMph <= 0) return "—"
  return `${Number(shot.ballSpeedMph).toFixed(1)} mph`
}

export const formatTotalDistanceLabel = (shot: Shot) =>
  formatTotalDistanceYdLabel(shot) ?? "—"

export const formatPinDistanceLabel = (shot: Shot) =>
  formatBallToPinListLabel(shot) ?? "—"

/** List / CTP copy (e.g. "26.4 ft"). */
export const formatPinDistanceFeetOnly = (shot: Shot) =>
  formatBallToPinListLabel(shot) ?? "—"

/** Results grid (e.g. "26.4 ft"). */
export const formatPinDistanceGrid = (shot: Shot) =>
  formatBallToPinGridLabel(shot)

export const pctClamp = (value: number, max: number) => {
  if (!Number.isFinite(value) || max <= 0) return 8
  return Math.min(100, Math.max(8, Math.round((value / max) * 100)))
}

export const formatDuration = (seconds: number | null | undefined) => {
  if (seconds == null || !Number.isFinite(seconds) || seconds <= 0) return "0:00"
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, "0")}`
}

export const shotEntryAmount = (shot: Shot) => {
  if (shot.dailyContest) {
    const fee = shot.contestFee ?? shot.betAmount
    return fee != null ? fee : null
  }
  return shot.betAmount ?? null
}

export const formatShotEntryLabel = (shot: Shot | null | undefined) => {
  if (!shot) return "—"
  const amount = shotEntryAmount(shot)
  return amount != null ? formatMoney(amount) : "—"
}

export const shotShowsYouWon = (shot: Shot) =>
  Boolean(shot.ballInHole || shot.holeVerdict === "made")

export const formatShotPayoutLabel = (shot: Shot | null | undefined) =>
  shot && shotShowsYouWon(shot) ? "You won" : "Potential prize"

export const formatShotPayoutValue = (shot: Shot | null | undefined) => {
  if (!shot || shot.potentialPayout == null) return "—"
  return formatMoney(shot.potentialPayout)
}

/** The one date shown for a swing: when it was captured (processing can finish the next day). */
export const shotDateIso = (shot: Pick<Shot, "createdAt" | "processedAt">) =>
  shot.createdAt || shot.processedAt

export const formatShotProcessedLabel = (shot: Shot | null | undefined) => {
  if (!shot) return "—"
  const iso = shotDateIso(shot)
  if (!iso) return "—"
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  })
}

export const shotTagPropsFromApi = (
  shot: Shot,
  { showCoaching = true }: { showCoaching?: boolean } = {}
): Pick<UiShot, "games" | "coaching" | "won"> => ({
  games: {
    hio: Boolean(shot.betAmount && shot.betAmount > 0),
    ctp: Boolean(shot.dailyContest)
  },
  coaching: showCoaching && Boolean(shot.aiCoachRequested),
  won: {
    hio: shotShowsYouWon(shot),
    ctp: false
  }
})
