"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { SwingTrace, SwingTraceTip } from "@/lib/api"

type AiCoachSwingAnalysisProps = {
  swingTrace: SwingTrace
  posterSrc?: string | null
  onRefetchShot?: () => Promise<void>
}

const SwingTraceTipCard = ({ tip }: { tip: SwingTraceTip }) => (
  <article className="ac-swing-analysis__card">
    <div className="ac-swing-analysis__head ac-swing-analysis__head--tip">
      {tip.title ? (
        <h3 className="ac-swing-analysis__title ac-swing-analysis__title--tip">{tip.title}</h3>
      ) : null}
      <span
        className={`ac-swing-analysis__badge ${
          tip.isStrength ? "ac-swing-analysis__badge--keep" : "ac-swing-analysis__badge--fix"
        }`}
      >
        {tip.isStrength ? "Keep it" : "Fix"}
      </span>
    </div>

    {tip.text ? <p className="ac-swing-analysis__lead">{tip.text}</p> : null}

    {tip.feelCue ? (
      <p className="ac-swing-analysis__feel">
        <strong>Feel:</strong> {tip.feelCue}
      </p>
    ) : null}

    {tip.drill?.name || tip.drill?.howTo ? (
      <p className="ac-swing-analysis__drill-line">
        {tip.drill.name ? (
          <>
            <strong>Drill · {tip.drill.name}</strong>
            {tip.drill.howTo ? ` — ${tip.drill.howTo}` : null}
            {tip.drill.frequency ? ` (${tip.drill.frequency})` : null}
          </>
        ) : (
          <>
            {tip.drill.howTo}
            {tip.drill.frequency ? ` (${tip.drill.frequency})` : null}
          </>
        )}
      </p>
    ) : null}
  </article>
)

const AiCoachSwingAnalysis = ({
  swingTrace,
  posterSrc,
  onRefetchShot
}: AiCoachSwingAnalysisProps) => {
  const videoUrl = swingTrace.videoUrl!
  const tips = swingTrace.tips ?? []

  const [tipIndex, setTipIndex] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [videoKey, setVideoKey] = useState(0)
  const fsVideoRef = useRef<HTMLVideoElement>(null)
  const inlineVideoRef = useRef<HTMLVideoElement>(null)
  const refetchTried = useRef(false)

  useEffect(() => {
    refetchTried.current = false
  }, [videoUrl])

  // Another video, or other tips, start at the first tip.
  const tipsKey = `${videoUrl}|${tips.length}`
  const [tipsOf, setTipsOf] = useState(tipsKey)
  if (tipsOf !== tipsKey) {
    setTipsOf(tipsKey)
    setTipIndex(0)
  }

  const safeTipIndex = tips.length ? Math.min(tipIndex, tips.length - 1) : 0
  const multiTips = tips.length > 1

  const goTip = useCallback(
    (next: number) => {
      if (!tips.length) return
      setTipIndex(Math.max(0, Math.min(next, tips.length - 1)))
    },
    [tips.length]
  )

  useEffect(() => {
    if (!fullscreen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const inline = inlineVideoRef.current
    const fs = fsVideoRef.current
    if (inline && fs) {
      fs.currentTime = inline.currentTime
      if (!inline.paused) void fs.play().catch(() => undefined)
    }
    return () => {
      document.body.style.overflow = prev
    }
  }, [fullscreen])

  const handleVideoError = useCallback(async () => {
    if (refetchTried.current || !onRefetchShot) return
    refetchTried.current = true
    try {
      await onRefetchShot()
      setVideoKey((k) => k + 1)
    } catch {
      /* keep broken state */
    }
  }, [onRefetchShot])

  const openFullscreen = useCallback(() => {
    setFullscreen(true)
  }, [])

  const closeFullscreen = useCallback(() => {
    const inline = inlineVideoRef.current
    const fs = fsVideoRef.current
    if (inline && fs) {
      inline.currentTime = fs.currentTime
      if (!fs.paused) void inline.play().catch(() => undefined)
    }
    setFullscreen(false)
  }, [])

  return (
    <section className="ac-swing-block" aria-label="Swing trace">
      <div className="wrap">
        <header className="ac-compare__head ac-swing-block__head">
          <h2 className="ac-compare__title">Swing trace</h2>
          <p className="ac-compare__sub">Your swing, traced and read by our AI coach.</p>
        </header>

        <div className="ac-swing-block__media-card">
          <div className="ac-swing-block__media-frame">
            <video
              ref={inlineVideoRef}
              key={`${videoUrl}-${videoKey}`}
              className="ac-swing-block__video-el"
              src={videoUrl}
              poster={posterSrc || undefined}
              controls
              controlsList="nofullscreen"
              playsInline
              muted
              autoPlay
              loop
              preload="metadata"
              onError={() => void handleVideoError()}
            />
            <button
              type="button"
              className="ac-swing-block__fs"
              aria-label="Fullscreen"
              onClick={openFullscreen}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg>
            </button>
          </div>
          <div className="ac-swing-legend" aria-label="Path legend">
            <span className="ac-swing-legend__item">
              <span className="ac-swing-legend__line ac-swing-legend__line--back" aria-hidden="true" />
              Backswing
            </span>
            <span className="ac-swing-legend__item">
              <span className="ac-swing-legend__line ac-swing-legend__line--down" aria-hidden="true" />
              Downswing
            </span>
          </div>
        </div>

        {tips.length === 0 ? (
          <p className="ac-swing-block__good">Your swing path looks good.</p>
        ) : (
          <div className="ac-swing-tips-slider" aria-label="Swing analysis summary">
            <div className="ac-swing-tips-slider__viewport">
              <div
                className="ac-swing-tips-slider__track"
                style={{ transform: `translate3d(-${safeTipIndex * 100}%, 0, 0)` }}
              >
                {tips.map((tip, index) => (
                  <div
                    key={`${tip.title ?? "tip"}-${index}`}
                    className="ac-swing-tips-slider__slide"
                    aria-hidden={index !== safeTipIndex}
                  >
                    <SwingTraceTipCard tip={tip} />
                  </div>
                ))}
              </div>
            </div>

            {multiTips ? (
              <>
                <div className="ac-compare__dashes" role="tablist" aria-label="Swing tip slides">
                  {tips.map((tip, index) => (
                    <button
                      key={`dot-${tip.title ?? index}-${index}`}
                      type="button"
                      className={index === safeTipIndex ? "on" : undefined}
                      aria-label={`Tip ${index + 1} of ${tips.length}`}
                      aria-current={index === safeTipIndex ? "true" : undefined}
                      onClick={() => goTip(index)}
                    />
                  ))}
                </div>
                <div className="ac-swing-tips-slider__controls">
                  <button
                    type="button"
                    className="ac-compare__round ac-compare__round--prev"
                    aria-label="Previous tip"
                    disabled={safeTipIndex <= 0}
                    onClick={() => goTip(safeTipIndex - 1)}
                  >
                    ‹
                  </button>
                  <span className="ac-swing-tips-slider__count" aria-live="polite">
                    {safeTipIndex + 1} / {tips.length}
                  </span>
                  <button
                    type="button"
                    className="ac-compare__round ac-compare__round--next"
                    aria-label="Next tip"
                    disabled={safeTipIndex >= tips.length - 1}
                    onClick={() => goTip(safeTipIndex + 1)}
                  >
                    ›
                  </button>
                </div>
              </>
            ) : null}
          </div>
        )}
      </div>

      {fullscreen ? (
        <div className="ac-swing-fs" role="dialog" aria-modal="true" aria-label="Swing trace video">
          <button
            type="button"
            className="ac-swing-fs__close"
            onClick={closeFullscreen}
            aria-label="Close fullscreen"
          >
            ‹
          </button>
          <div className="ac-swing-fs__stage">
            <video
              ref={fsVideoRef}
              key={`fs-${videoUrl}-${videoKey}`}
              className="ac-swing-fs__video"
              src={videoUrl}
              poster={posterSrc || undefined}
              controls
              controlsList="nofullscreen"
              playsInline
              autoPlay
              loop
              muted
              preload="auto"
              onError={() => void handleVideoError()}
            />
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default AiCoachSwingAnalysis
