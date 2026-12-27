import type { Shot } from "@/lib/api"

const finite = (value: number | null | undefined) =>
  value != null && Number.isFinite(value) ? value : null

export const readBallToPinFt = (shot: Pick<Shot, "ballToPinFt">) =>
  finite(shot.ballToPinFt)

export const readTeeToPinYd = (shot: Pick<Shot, "teeToPinYd">) =>
  finite(shot.teeToPinYd)

export const readTotalDistanceYd = (shot: Pick<Shot, "totalDistanceYd">) =>
  finite(shot.totalDistanceYd)

/** Whole feet only in UI; add inches only when non-zero (e.g. 11.31 → "11 ft 4 in"). */
export const formatBallToPinFeetInches = (ballToPinFt: number) => {
  let feet = Math.floor(ballToPinFt)
  let inches = Math.round((ballToPinFt - feet) * 12)
  if (inches === 12) {
    feet += 1
    inches = 0
  }
  if (inches === 0) return `${feet} ft`
  return `${feet} ft ${inches} in`
}

/**
 * One decimal, cut and never rounded (22.359 → "22.3"), the same as the numbers inside the shot videos.
 * The tiny addition keeps exact values like 0.3 from being cut to 0.2.
 */
export const cutFeet = (ft: number) => (Math.floor(ft * 10 + 1e-6) / 10).toFixed(1)

export const formatBallToPinListLabel = (shot: Pick<Shot, "ballToPinFt">) => {
  const ft = readBallToPinFt(shot)
  if (ft == null) return null
  return `${cutFeet(ft)} ft`
}

export const formatBallToPinGridLabel = (shot: Pick<Shot, "ballToPinFt">) =>
  formatBallToPinListLabel(shot)

export const formatShotDistanceHeadline = (
  shot: Pick<Shot, "ballInHole" | "ballToPinFt">
) => {
  if (shot.ballInHole) return "Hole in one!"
  const list = formatBallToPinListLabel(shot)
  if (list == null) return null
  return `${list} from the pin`
}

export const formatHoleLengthLabel = (shot: Pick<Shot, "teeToPinYd">) => {
  const yd = readTeeToPinYd(shot)
  if (yd == null) return null
  return `${Math.round(yd)} yd`
}

export const formatTotalDistanceLabel = (shot: Pick<Shot, "totalDistanceYd">) => {
  const yd = readTotalDistanceYd(shot)
  if (yd == null) return null
  return `${Math.round(yd)} yd`
}
