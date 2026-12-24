/** Player-facing swing compare + pattern from GET /api/shots/{id} → shot.aiCoach */

export type CompareState = "fault" | "little" | "strength"
export type CompareKey = "club_path" | "posture" | "hips" | "best_swing"
export type PatternState = "pattern" | "progress"

export type AiCoachDrill = {
  id: string
  title: string
  purpose: string | null
  setup: string | null
  steps: string[]
  feel: string | null
  dose: string | null
  safety: string | null
  equipment: string[]
  imageUrl: string | null
}

export type SwingCompareItem = {
  key: CompareKey | string
  title: string
  state: CompareState | string
  caption: string
  imageUrl: string
  fix: string | null
  drill: AiCoachDrill | null
}

export type SwingCompare = {
  items: SwingCompareItem[]
}

export type SwingPattern = {
  state: PatternState | string
  headline: string
  sentence: string
  tryThis: string | null
  drill: AiCoachDrill | null
}

const COMPARE_STATES = new Set<CompareState>(["fault", "little", "strength"])
const COMPARE_KEYS = new Set<CompareKey>(["club_path", "posture", "hips", "best_swing"])
const PATTERN_STATES = new Set<PatternState>(["pattern", "progress"])

export const compareStateBadge: Record<
  CompareState,
  { label: string; className: string }
> = {
  fault: { label: "Fix this", className: "sc-badge--fault" },
  little: { label: "Small thing", className: "sc-badge--little" },
  strength: { label: "Keep it", className: "sc-badge--strength" },
}

export const patternStateBadge: Record<
  PatternState,
  { label: string; className: string }
> = {
  pattern: { label: "Habit", className: "sc-badge--pattern" },
  progress: { label: "Improving", className: "sc-badge--progress" },
}

/** Colour-key copy is fixed client-side (not in API). */
export const compareKeyLegend: Record<CompareKey, { title: string; lines: string }> =
  {
    club_path: {
      title: "Club back vs club down",
      lines:
        "Green area = good path, from your own backswing · Yellow = club going back · Red = club coming down · Dashed = club not seen there",
    },
    posture: {
      title: "Setup vs impact",
      lines:
        "White = your back at setup · Orange = your back at impact · Green = your setup angle",
    },
    hips: {
      title: "Hips toward the ball",
      lines:
        "White line = your hips at setup · Orange = your hips at impact",
    },
    best_swing: {
      title: "You vs your best swing",
      lines:
        "Both at impact · Orange = your back and hips at impact · White = where they were at setup",
    },
  }

export function filterSwingCompare(
  block: SwingCompare | null | undefined,
): SwingCompare | null {
  if (!block || !Array.isArray(block.items) || !block.items.length) return null
  const items = block.items.filter((item) => {
    if (!item || typeof item !== "object") return false
    if (!COMPARE_KEYS.has(item.key as CompareKey)) return false
    if (!COMPARE_STATES.has(item.state as CompareState)) return false
    if (!item.imageUrl || !item.caption) return false
    return true
  })
  return items.length ? { items } : null
}

export function filterSwingPattern(
  card: SwingPattern | null | undefined,
): SwingPattern | null {
  if (!card || typeof card !== "object") return null
  if (!PATTERN_STATES.has(card.state as PatternState)) return null
  if (!card.headline?.trim() || !card.sentence?.trim()) return null
  return card
}