"use client"

type ComparisonSlide = {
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

type AiCoachCompareProps = {
  activeIndex: number
  setActiveIndex: (index: number) => void
  comparisons: ComparisonSlide[]
}

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
    {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
)

const AngleIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M7 25V9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M7 25h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M7 25l13-13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M11 21a9 9 0 0 1 5.4-3.4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5z" />
  </svg>
)

const AiCoachCompare = ({ activeIndex, setActiveIndex, comparisons }: AiCoachCompareProps) => {
  if (!comparisons.length) return null

  const safeIndex = Math.min(activeIndex, comparisons.length - 1)
  const slide = comparisons[safeIndex]
  const hasMetricAngles = slide.youDeg != null && slide.proDeg != null
  const youDeg = slide.youDeg ?? 66
  const proDeg = slide.proDeg ?? 79
  const diff = Math.abs(proDeg - youDeg)
  const metricLabel = slide.metricLabel ?? "ARM POSITION"
  const metricNote = slide.metricNote ?? `Open ${youDeg}° more at the top`

  const go = (next: number) => {
    setActiveIndex((next + comparisons.length) % comparisons.length)
  }

  const scrollToVideo = () => {
    document.getElementById("ai-coach-hero")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="ai-coach-compare" className="ac-compare" aria-label="You versus pro comparison">
      <div className="wrap">
        <header className="ac-compare__head">
          <h2 className="ac-compare__title">
            YOU <span>VS</span> PRO
          </h2>
          <p className="ac-compare__sub">Analyze key positions in your swing.</p>
        </header>

        <div className="ac-compare__stage">
          <div className="ac-compare__frame">
            <div className="ac-compare__split">
              <div className="ac-compare__pane ac-compare__pane--you">
                <img
                  src={slide.youImage}
                  alt={`${slide.title} — you`}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="ac-compare__pane ac-compare__pane--pro">
                <img
                  src={slide.proImage}
                  alt={`${slide.title} — pro`}
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
            <div className="ac-compare__badge ac-compare__badge--you">
              <span>YOU</span>
              {hasMetricAngles ? <strong>{youDeg}°</strong> : null}
            </div>
            <div className="ac-compare__badge ac-compare__badge--pro">
              <span>PRO</span>
              {hasMetricAngles ? <strong>{proDeg}°</strong> : null}
            </div>
          </div>

          {hasMetricAngles ? (
            <div className="ac-compare__metric" role="group" aria-label={`${metricLabel} comparison`}>
              <div className="ac-compare__metric-icon">
                <AngleIcon />
              </div>
              <div className="ac-compare__metric-main">
                <span className="ac-compare__metric-label">{metricLabel}</span>
                <div className="ac-compare__metric-values">
                  <span className="ac-compare__metric-you">{youDeg}°</span>
                  <span className="ac-compare__metric-arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="ac-compare__metric-pro">{proDeg}°</span>
                </div>
                <p className="ac-compare__metric-note">{metricNote}</p>
              </div>
              <div className="ac-compare__metric-divider" aria-hidden="true" />
              <div className="ac-compare__metric-diff">
                <span className="ac-compare__diff-pill">+ {diff}°</span>
                <span className="ac-compare__diff-label">DIFFERENCE</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="ac-compare__controls">
          <div className="ac-compare__controls-copy">
            <h3>{slide.title}</h3>
            <p>{slide.tip}</p>
          </div>

          <div className="ac-compare__controls-row">
            <button
              type="button"
              className="ac-compare__round ac-compare__round--prev"
              onClick={() => go(activeIndex - 1)}
              aria-label="Previous comparison"
              disabled={comparisons.length < 2}
            >
              <Chevron dir="left" />
            </button>

            <button type="button" className="ac-compare__video-btn" onClick={scrollToVideo}>
              <PlayIcon />
              View in video
            </button>

            <button
              type="button"
              className="ac-compare__round ac-compare__round--next"
              onClick={() => go(activeIndex + 1)}
              aria-label="Next comparison"
              disabled={comparisons.length < 2}
            >
              <Chevron dir="right" />
            </button>
          </div>

          {comparisons.length > 1 ? (
            <div className="ac-compare__dashes" role="tablist" aria-label="Comparison slides">
              {comparisons.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={i === activeIndex ? "on" : undefined}
                  aria-label={`Go to comparison ${i + 1}`}
                  aria-current={i === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(i)}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default AiCoachCompare
