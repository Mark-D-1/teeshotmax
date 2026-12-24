import type { AiCoachSummary, Shot, ShotMedia } from "@/lib/api"
import { findShotMedia, findShotMediaUrl, normalizeValue, toVideoUrl } from "@/lib/shotsUi"

export const COACH_MEDIA_KINDS = new Set([
  "coach_overlay",
  "coach_video",
  "coach_thumbnail"
])

export type CoachMediaKind = "coach_overlay" | "coach_video" | "coach_thumbnail"

export type CoachMediaBundle = {
  overlay?: ShotMedia
  video?: ShotMedia
  thumbnail?: ShotMedia
  overlayUrl?: string
  videoUrl?: string
  thumbnailUrl?: string
}

export type CoachTipRecord = {
  index: number
  id: string
  label: string
  kind: string
  cue: string
  start_s: number
  end_s: number
}

export type YouVsProSlide = {
  index: number
  id: string
  label: string
  youImageUrl: string
  proImageUrl: string
}

export type FixItDrillRecord = {
  id: string
  title: string
  purpose: string
  equipment: string[]
  setup: string
  steps: string[]
  feel: string
  dose: string
  safety: string
  image_url: string
  reason: string
}

export type AiCoachScoreSummary = {
  score: number
  skill_band?: string
  reliable: boolean
  confidence?: number
  caption?: string
}

export type AiCoachHeroSlide = {
  id: number | string
  title: string
  time: number
  tip?: string
  subtitle?: string
  kind?: string
}

export type AiCoachCompareSlide = {
  id: number | string
  title: string
  time: number
  tip: string
  subtitle?: string
  youImage: string
  proImage: string
  metricLabel?: string
  youDeg?: number
  proDeg?: number
  metricNote?: string
}

export const isCoachMediaKind = (kind: string | null | undefined) =>
  COACH_MEDIA_KINDS.has(normalizeValue(kind))

export const pickCoachMedia = (shot: Shot): CoachMediaBundle => {
  const overlay = findShotMedia(shot, "coach_overlay")
  const video = findShotMedia(shot, "coach_video")
  const thumbnail = findShotMedia(shot, "coach_thumbnail")

  return {
    overlay,
    video,
    thumbnail,
    overlayUrl: overlay ? findShotMediaUrl(shot, "coach_overlay") : undefined,
    videoUrl: video ? findShotMediaUrl(shot, "coach_video") : undefined,
    thumbnailUrl: thumbnail ? findShotMediaUrl(shot, "coach_thumbnail") : undefined
  }
}

export const hasCoachVideoReady = (shot: Shot) => {
  const media = pickCoachMedia(shot)
  return Boolean(media.overlayUrl || media.videoUrl)
}

export const isSwingTraceReady = (shot: Shot) => {
  const trace = shot.aiCoach?.swingTrace
  return trace?.status === "ready" && Boolean(trace.videoUrl)
}

export const isShotPublished = (shot: Shot) => Boolean(shot.publishedAt)

export const shouldShowAiCoachSection = (shot: Shot) => Boolean(shot.aiCoachRequested)

export const isAiCoachCompleted = (shot: Shot) =>
  normalizeValue(shot.aiCoach?.status) === "completed"

export const isAiCoachPending = (shot: Shot) => {
  if (!shot.aiCoachRequested) return false
  if (isAiCoachCompleted(shot)) return false
  const status = normalizeValue(shot.aiCoach?.status)
  if (status === "failed" || status === "cancelled" || status === "skipped") return false
  if (!shot.aiCoach && shot.publishedAt && hasCoachVideoReady(shot)) return false
  return true
}

const readRecord = (value: unknown): Record<string, unknown> | null =>
  value && typeof value === "object" ? (value as Record<string, unknown>) : null

const readString = (record: Record<string, unknown>, key: string) => {
  const value = record[key]
  return typeof value === "string" ? value.trim() : ""
}

const readNumber = (record: Record<string, unknown>, key: string) => {
  const value = record[key]
  if (typeof value === "number" && Number.isFinite(value)) return value
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return 0
}

export const parseCoachTips = (tips: AiCoachSummary["tips"] | undefined): CoachTipRecord[] => {
  if (!Array.isArray(tips)) return []
  return tips
    .map((item, index) => {
      if (typeof item === "string") {
        const cue = item.trim()
        if (!cue) return null
        return {
          index,
          id: `tip-${index}`,
          label: `Tip ${index + 1}`,
          kind: "focus",
          cue,
          start_s: 0,
          end_s: 0
        }
      }
      const record = readRecord(item)
      if (!record) return null
      const cue =
        readString(record, "cue") ||
        readString(record, "text") ||
        readString(record, "message") ||
        readString(record, "title")
      if (!cue) return null
      return {
        index: readNumber(record, "index") || index,
        id: readString(record, "id") || `tip-${index}`,
        label: readString(record, "label") || `Tip ${index + 1}`,
        kind: readString(record, "kind") || "focus",
        cue,
        start_s: readNumber(record, "start_s"),
        end_s: readNumber(record, "end_s")
      }
    })
    .filter((tip): tip is CoachTipRecord => Boolean(tip))
    .sort((a, b) => a.index - b.index)
}

/** @deprecated Prefer parseCoachTips — returns cue strings only. */
export const normalizeCoachTips = (tips: AiCoachSummary["tips"] | undefined) =>
  parseCoachTips(tips).map((tip) => tip.cue)

export const parseYouVsPro = (raw: unknown): YouVsProSlide[] => {
  if (!Array.isArray(raw)) return []
  return raw
    .map((item, index) => {
      const record = readRecord(item)
      if (!record) return null
      const youImageUrl =
        readString(record, "youImageUrl") ||
        readString(record, "you_image_url") ||
        readString(record, "youUrl")
      const proImageUrl =
        readString(record, "proImageUrl") ||
        readString(record, "pro_image_url") ||
        readString(record, "proUrl")
      if (!youImageUrl && !proImageUrl) return null
      return {
        index: readNumber(record, "index") || index,
        id: readString(record, "id") || `yvp-${index}`,
        label: readString(record, "label") || `Position ${index + 1}`,
        youImageUrl: youImageUrl || proImageUrl,
        proImageUrl: proImageUrl || youImageUrl
      }
    })
    .filter((slide): slide is YouVsProSlide => Boolean(slide))
    .sort((a, b) => a.index - b.index)
}

export const parseFixItDrills = (aiCoach: AiCoachSummary | null | undefined): FixItDrillRecord[] => {
  const block = readRecord(aiCoach?.fixItDrills)
  const drills = block?.drills ?? aiCoach?.fixItDrills
  if (!Array.isArray(drills)) return []
  return drills
    .map((item, index) => {
      const record = readRecord(item)
      if (!record) return null
      const title = readString(record, "title")
      if (!title) return null
      const equipmentRaw = record.equipment
      const equipment = Array.isArray(equipmentRaw)
        ? equipmentRaw.filter((entry): entry is string => typeof entry === "string")
        : []
      const stepsRaw = record.steps
      const steps = Array.isArray(stepsRaw)
        ? stepsRaw.filter((entry): entry is string => typeof entry === "string")
        : []
      return {
        id: readString(record, "id") || `drill-${index}`,
        title,
        purpose: readString(record, "purpose"),
        equipment,
        setup: readString(record, "setup"),
        steps,
        feel: readString(record, "feel"),
        dose: readString(record, "dose"),
        safety: readString(record, "safety"),
        image_url: readString(record, "image_url"),
        reason: readString(record, "reason")
      }
    })
    .filter((drill): drill is FixItDrillRecord => Boolean(drill))
}

export const parseScoreSummary = (
  aiCoach: AiCoachSummary | null | undefined
): AiCoachScoreSummary | null => {
  const record = readRecord(aiCoach?.scoreSummary)
  if (!record) return null
  const scoreRaw = record.score
  if (typeof scoreRaw !== "number" || !Number.isFinite(scoreRaw)) return null
  const score = scoreRaw
  return {
    score,
    skill_band: readString(record, "skill_band") || undefined,
    reliable: record.reliable === true,
    confidence:
      typeof record.confidence === "number" && Number.isFinite(record.confidence)
        ? record.confidence
        : undefined,
    caption: readString(record, "caption") || undefined
  }
}

export const buildHeroSlides = (shot: Shot | null): AiCoachHeroSlide[] => {
  if (!shot) return []
  return parseCoachTips(shot.aiCoach?.tips).map((tip) => ({
    id: tip.id,
    title: tip.label,
    time: tip.start_s,
    tip: tip.cue,
    subtitle: tip.kind === "correction" ? "Measured focus" : tip.label,
    kind: tip.kind
  }))
}

export const buildCompareSlides = (shot: Shot | null): AiCoachCompareSlide[] => {
  if (!shot) return []
  return parseYouVsPro(shot.aiCoach?.youVsPro).map((row) => ({
    id: row.id,
    title: row.label,
    time: 0,
    tip: `Compare your ${row.label.toLowerCase()} to a tour pro reference.`,
    youImage: row.youImageUrl,
    proImage: row.proImageUrl,
    metricLabel: row.label.toUpperCase()
  }))
}

export const coachNarrative = (shot: Shot | null) => {
  const text = shot?.aiCoach?.narrative
  return typeof text === "string" && text.trim() ? text.trim() : ""
}
