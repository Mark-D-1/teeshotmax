"use client"

import Link from "next/link"
import type { Shot } from "@/lib/api"
import { formatBallSpeedLabel, formatPinDistanceGrid } from "@/lib/shotsUi"
import {
  formatHoleLengthLabel,
  formatShotDistanceHeadline,
  formatTotalDistanceLabel
} from "@/lib/shotDistances"

export type ResultsCtpContext = {
  rank: number
  total: number
  prizeDisplay: string
  leaderboardHref: string
}

type ResultsShotSummaryProps = {
  shot: Shot
  ctpContext?: ResultsCtpContext | null
  showActionCards?: boolean
}

const ordinalSuffix = (n: number) => {
  const v = n % 100
  if (v >= 11 && v <= 13) return "TH"
  return ["TH", "ST", "ND", "RD"][n % 10] || "TH"
}

const formatShotDateLong = (shot: Shot) => {
  const iso = shot.processedAt || shot.createdAt
  if (!iso) return null
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  })
}

const formatCourseMeta = (shot: Shot) => {
  const parts = [
    shot.courseName || "Course",
    shot.holeNumber != null ? `Hole ${shot.holeNumber}` : null,
    shot.par != null ? `Par ${shot.par}` : null
  ].filter(Boolean)
  const date = formatShotDateLong(shot)
  return date ? `${parts.join(", ")}. ${date}` : parts.join(", ")
}

const ctpSummaryLine = (shot: Shot, rank: number, total: number) => {
  const headline = formatShotDistanceHeadline(shot)
  const dist = headline ?? "Measured for this contest"
  if (rank === 1 && total > 1) return `${dist}. You're in the lead today.`
  if (rank === 1) return `${dist}.`
  if (rank <= 3) return `${dist}. Close to the top.`
  return `${dist}. Not a win, but close.`
}

const ResultsShotSummary = ({
  shot,
  ctpContext,
  showActionCards = true
}: ResultsShotSummaryProps) => {
  const isCtpEntry = Boolean(shot.dailyContest && shot.courseName)
  const showCtpRank = Boolean(isCtpEntry && ctpContext && ctpContext.total > 0)
  const pinDisplay = formatPinDistanceGrid(shot)
  const holeDisplay = formatHoleLengthLabel(shot)
  const totalDisplay = formatTotalDistanceLabel(shot)
  const ballSpeedDisplay =
    shot.ballSpeedMph != null && shot.ballSpeedMph > 0
      ? formatBallSpeedLabel(shot)
      : null
  const launchDisplay =
    shot.launchAngleDeg != null ? `${Number(shot.launchAngleDeg).toFixed(1)} deg` : null
  const plainHeadline = !showCtpRank ? formatShotDistanceHeadline(shot) : null

  return (
    <section className="rsum" aria-label="Shot summary">
      {showCtpRank ? (
        <div className="rsum-rank">
          <span className="rsum-badge">Closest to the Pin</span>
          <p className="rsum-rank-title">
            {ctpContext!.rank}
            {ordinalSuffix(ctpContext!.rank)} OF {ctpContext!.total}
          </p>
          <p className="rsum-rank-lead">
            {ctpSummaryLine(shot, ctpContext!.rank, ctpContext!.total)}
          </p>
          <p className="rsum-rank-meta">{formatCourseMeta(shot)}</p>
        </div>
      ) : (
        <div className="rsum-rank rsum-rank--plain">
          {plainHeadline ? (
            <p className="rsum-rank-title">{plainHeadline}</p>
          ) : null}
          <p className="rsum-rank-meta">{formatCourseMeta(shot)}</p>
        </div>
      )}

      <h2 className="rsec rsum-swing-title">Swing Analysis</h2>
      <div className="rsum-grid">
        {pinDisplay ? (
          <div className="rsum-grid-card">
            <span className="rsum-grid-lbl">Distance</span>
            <span className="rsum-grid-val">{pinDisplay}</span>
          </div>
        ) : null}
        {holeDisplay ? (
          <div className="rsum-grid-card">
            <span className="rsum-grid-lbl">Hole</span>
            <span className="rsum-grid-val">{holeDisplay}</span>
          </div>
        ) : null}
        {ballSpeedDisplay ? (
          <div className="rsum-grid-card">
            <span className="rsum-grid-lbl">Ball speed</span>
            <span className="rsum-grid-val">{ballSpeedDisplay}</span>
          </div>
        ) : null}
        {launchDisplay ? (
          <div className="rsum-grid-card">
            <span className="rsum-grid-lbl">Launch angle</span>
            <span className="rsum-grid-val">{launchDisplay}</span>
          </div>
        ) : null}
        {totalDisplay ? (
          <div className="rsum-grid-card">
            <span className="rsum-grid-lbl">Total distance</span>
            <span className="rsum-grid-val">{totalDisplay}</span>
          </div>
        ) : null}
      </div>

      {showActionCards ? (
        <div className="rsum-actions">
          {shot.aiCoachRequested ? (
            <Link href={`/ai-coaching/${shot.shotId}`} className="rsum-action rsum-action--coach">
              <span className="rsum-action-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 10l4.6-2.7a1 1 0 0 1 1.4.9v7.6a1 1 0 0 1-1.4.9L15 14M5 8h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <span className="rsum-action-copy">
                <strong>View AI Coach result</strong>
                <span>Your tips, drills, and coaching video</span>
              </span>
              <span className="rsum-action-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ) : (
            <Link href="/play" className="rsum-action rsum-action--coach">
              <span className="rsum-action-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 10l4.6-2.7a1 1 0 0 1 1.4.9v7.6a1 1 0 0 1-1.4.9L15 14M5 8h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <span className="rsum-action-copy">
                <strong>Improve this shot</strong>
                <span>AI Coach, $2. Tempo, balance and drills.</span>
              </span>
              <span className="rsum-action-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}

        </div>
      ) : null}
    </section>
  )
}

export default ResultsShotSummary
