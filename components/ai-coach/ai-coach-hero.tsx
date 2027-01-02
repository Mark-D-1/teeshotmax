"use client"

import { useCallback, useEffect, useRef, useState } from "react"

type ComparisonSlide = {
  id: number | string
  title: string
  time: number
  tip?: string
  subtitle?: string
  kind?: string
}

type AiCoachHeroProps = {
  activeIndex: number
  setActiveIndex: (index: number) => void
  comparisons: ComparisonSlide[]
  videoSrc?: string
  posterSrc?: string
}

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
)

const FixIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3v18" />
    <path d="M6 4c4 0 5 2 9 2 1.5 0 2.5-.3 3-.6V12c-.5.3-1.5.6-3 .6-4 0-5-2-9-2" />
  </svg>
)

const AiCoachHero = ({
  activeIndex,
  setActiveIndex,
  comparisons,
  videoSrc,
  posterSrc
}: AiCoachHeroProps) => {
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [seeking, setSeeking] = useState(false)
  const [immersive, setImmersive] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const seekingRef = useRef(false)
  const progressRafRef = useRef<number | null>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const knobRef = useRef<HTMLSpanElement>(null)
  const timeCurrentRef = useRef<HTMLSpanElement>(null)
  const barWrapRef = useRef<HTMLDivElement>(null)
  const hasTips = comparisons.length > 0
  const safeIndex = hasTips ? Math.min(activeIndex, comparisons.length - 1) : 0
  const activeSlide = hasTips
    ? comparisons[safeIndex]
    : { id: "coach", title: "AI Coach", time: 0, tip: "Your coaching video", subtitle: "" }

  useEffect(() => {
    const el = videoRef.current
    if (!el || !videoSrc) return
    el.pause()
    setPlaying(false)
    el.currentTime = activeSlide.time
    setCurrentTime(activeSlide.time)
  }, [activeIndex, activeSlide.time, videoSrc])

  const timelineEnd =
    duration > 0 && Number.isFinite(duration)
      ? duration
      : Math.max(activeSlide.time, hasTips ? comparisons[comparisons.length - 1]?.time || 0 : 0, 1)

  const formatTime = useCallback((timeInSeconds: number) => {
    const pad = (num: number) => String(num).padStart(2, "0")
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = Math.floor(timeInSeconds % 60)
    const ms = Math.round((timeInSeconds % 1) * 100)
    return `${pad(minutes)}:${pad(seconds)}.${pad(ms).padEnd(2, "0")}`
  }, [])

  const syncProgressUi = useCallback(
    (timeInSeconds: number) => {
      const end = timelineEnd > 0 ? timelineEnd : 1
      const pct = Math.min((timeInSeconds / end) * 100, 100)
      if (barRef.current) barRef.current.style.width = `${pct}%`
      if (knobRef.current) knobRef.current.style.left = `${pct}%`
      if (timeCurrentRef.current) {
        timeCurrentRef.current.textContent = formatTime(timeInSeconds)
      }
      if (barWrapRef.current) {
        barWrapRef.current.setAttribute("aria-valuenow", String(timeInSeconds))
      }
    },
    [timelineEnd, formatTime]
  )

  useEffect(() => {
    syncProgressUi(currentTime)
  }, [currentTime, syncProgressUi])

  useEffect(() => {
    seekingRef.current = seeking
  }, [seeking])

  useEffect(() => {
    return () => {
      if (progressRafRef.current != null) {
        cancelAnimationFrame(progressRafRef.current)
      }
    }
  }, [])

  const seekFromClientX = useCallback(
    (clientX: number, target: HTMLElement) => {
      const el = videoRef.current
      if (!el) return
      const rect = target.getBoundingClientRect()
      if (rect.width <= 0) return
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      const end =
        el.duration > 0 && Number.isFinite(el.duration) ? el.duration : timelineEnd
      const next = pct * end
      el.currentTime = next
      setCurrentTime(next)
      syncProgressUi(next)
    },
    [timelineEnd, syncProgressUi]
  )

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      void el.play()
      setPlaying(true)
    } else {
      el.pause()
      setPlaying(false)
    }
  }

  const onBarPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    setSeeking(true)
    event.currentTarget.setPointerCapture(event.pointerId)
    seekFromClientX(event.clientX, event.currentTarget)
  }

  const onBarPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!seeking || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    seekFromClientX(event.clientX, event.currentTarget)
  }

  const onBarPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setSeeking(false)
  }

  const goNext = () => {
    if (!hasTips) return
    if (activeIndex < comparisons.length - 1) setActiveIndex(activeIndex + 1)
  }

  const goPrev = () => {
    if (!hasTips) return
    if (activeIndex > 0) setActiveIndex(activeIndex - 1)
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const exitImmersive = useCallback(() => {
    setImmersive(false)
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (immersive) exitImmersive()
    else setImmersive(true)
  }, [immersive, exitImmersive])

  useEffect(() => {
    if (!immersive) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") exitImmersive()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [immersive, exitImmersive])

  if (!videoSrc) return null

  return (
    <section
      id="ai-coach-hero"
      className={`ac-hero${immersive ? " ac-hero--immersive" : ""}`}
      aria-label="AI Coach swing video"
    >
      <div className="ac-hero__media">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          playsInline
          muted
          preload="metadata"
          onEnded={() => setPlaying(false)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration
            if (Number.isFinite(d) && d > 0) setDuration(d)
          }}
          onDurationChange={(e) => {
            const d = e.currentTarget.duration
            if (Number.isFinite(d) && d > 0) setDuration(d)
          }}
          onTimeUpdate={(e) => {
            if (seekingRef.current) return
            const t = e.currentTarget.currentTime
            if (progressRafRef.current != null) return
            progressRafRef.current = requestAnimationFrame(() => {
              progressRafRef.current = null
              syncProgressUi(t)
            })
          }}
        />
      </div>
      <div className="ac-hero__shade" aria-hidden="true" />

      <div className="ac-hero__ui">
        <div className="ac-hero__spacer" />

        <div className="ac-hero__sheet ac-hero__sheet--controls-only">
          <div className="ac-hero__progress-row">
            <button
              type="button"
              className="ac-hero__play-mini"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <div className="ac-hero__progress">
              <div className="ac-hero__times">
                <span className="ac-hero__time" ref={timeCurrentRef}>
                  {formatTime(currentTime)}
                </span>
                <span className="ac-hero__time">{formatTime(timelineEnd)}</span>
              </div>
              <div
                ref={barWrapRef}
                className="ac-hero__bar-wrap"
                role="slider"
                aria-valuemin={0}
                aria-valuemax={timelineEnd}
                aria-valuenow={currentTime}
                tabIndex={0}
                onPointerDown={onBarPointerDown}
                onPointerMove={onBarPointerMove}
                onPointerUp={onBarPointerUp}
                onPointerCancel={onBarPointerUp}
                onKeyDown={(e) => {
                  const el = videoRef.current
                  if (!el) return
                  const step = timelineEnd * 0.05
                  if (e.key === "ArrowRight") {
                    e.preventDefault()
                    el.currentTime = Math.min(timelineEnd, el.currentTime + step)
                    setCurrentTime(el.currentTime)
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault()
                    el.currentTime = Math.max(0, el.currentTime - step)
                    setCurrentTime(el.currentTime)
                  }
                }}
              >
                <div className="ac-hero__bar-track">
                  <div ref={barRef} className="ac-hero__bar" />
                  <span ref={knobRef} className="ac-hero__knob" />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="ac-hero__fs"
              aria-label={immersive ? "Exit fullscreen" : "Fullscreen"}
              aria-pressed={immersive}
              onClick={() => void toggleFullscreen()}
            >
              {immersive ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
                </svg>
              )}
            </button>
          </div>

          {hasTips ? (
            <>
              <div className="ac-hero__nav">
                <button
                  type="button"
                  className="ac-nav-btn ac-nav-btn--accent"
                  onClick={goPrev}
                  aria-label="Previous"
                  disabled={safeIndex === 0}
                >
                  <Chevron dir="left" />
                </button>

                <button
                  type="button"
                  className="ac-hero__fix-btn"
                  onClick={() => scrollTo("ai-coach-compare")}
                >
                  <FixIcon />
                  See the Fix
                </button>

                <button
                  type="button"
                  className="ac-nav-btn ac-nav-btn--accent"
                  onClick={goNext}
                  aria-label="Next"
                  disabled={safeIndex === comparisons.length - 1}
                >
                  <Chevron dir="right" />
                </button>
              </div>

              <div className="ac-dots ac-dots--dashes" role="tablist" aria-label="Comparison steps">
                {comparisons.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    className={i === safeIndex ? "on" : undefined}
                    aria-label={`Step ${i + 1}`}
                    aria-selected={i === safeIndex}
                    onClick={() => setActiveIndex(i)}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default AiCoachHero
