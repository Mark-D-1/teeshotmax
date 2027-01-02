"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { FixItDrillRecord } from "@/lib/aiCoachUi"

type AiCoachDrillsProps = {
  drills: FixItDrillRecord[]
  tips?: string[]
  narrative?: string
}

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" strokeLinecap="round" />
  </svg>
)

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
)

const AiCoachDrills = ({ drills }: AiCoachDrillsProps) => {
  const drillItems = useMemo(
    () =>
      drills.map((drill) => ({
        id: drill.id,
        title: drill.title,
        description: drill.purpose || drill.feel,
        image: drill.image_url,
        minutes: drill.dose || "Practice set",
        reason: drill.reason,
        api: drill
      })),
    [drills]
  )

  const railRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const updateNav = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector<HTMLElement>(".ac-drill-card")
    const cardW = (card?.offsetWidth || 280) + 14
    const index = Math.round(rail.scrollLeft / cardW)
    const max = rail.scrollWidth - rail.clientWidth
    setActive(Math.max(0, Math.min(drillItems.length - 1, index)))
    setCanPrev(rail.scrollLeft > 4)
    setCanNext(rail.scrollLeft < max - 4)
  }, [drillItems.length])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    updateNav()
    rail.addEventListener("scroll", updateNav, { passive: true })
    window.addEventListener("resize", updateNav)
    return () => {
      rail.removeEventListener("scroll", updateNav)
      window.removeEventListener("resize", updateNav)
    }
  }, [updateNav])

  const scrollByCard = (direction: -1 | 1) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector<HTMLElement>(".ac-drill-card")
    const amount = (card?.offsetWidth || 280) + 14
    rail.scrollBy({ left: direction * amount, behavior: "smooth" })
  }

  const goTo = (index: number) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector<HTMLElement>(".ac-drill-card")
    const amount = (card?.offsetWidth || 280) + 14
    rail.scrollTo({ left: index * amount, behavior: "smooth" })
  }

  return (
    <section id="ai-coach-drills" className="ac-drills" aria-label="Drills and AI coach summary">
      <div className="wrap">
        {drillItems.length > 0 ? (
          <>
            <div className="ac-drills__head">
              <div>
                <h2>Fix-It Drills</h2>
                <p>Targeted reps for your swing.</p>
              </div>
            </div>

            <div className="ac-drills__slider">
              <div className="ac-drills__rail" ref={railRef}>
                {drillItems.map((drill) => {
                  const expanded = expandedId === drill.id
                  const api = drill.api
                  return (
                    <article key={drill.id} className="ac-drill-card">
                      <div className="ac-drill-card__media">
                        {drill.image ? <img src={drill.image} alt="" /> : null}
                        {api.reason ? <p className="ac-drill-card__reason">{api.reason}</p> : null}
                      </div>

                      <div className="ac-drill-card__body">
                        <h3>{drill.title}</h3>
                        <p>{drill.description}</p>
                        {api.feel ? <p className="ac-drill-card__feel">{api.feel}</p> : null}

                        <div className="ac-drill-card__meta">
                          <span className="ac-meta">
                            <ClockIcon />
                            {drill.minutes}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="ac-drill-card__start"
                          aria-expanded={expanded}
                          onClick={() => setExpandedId(expanded ? null : drill.id)}
                        >
                          {expanded ? "Hide details" : "View drill steps"}
                        </button>
                        {expanded ? (
                          <div className="ac-drill-card__details">
                            {api.equipment.length ? (
                              <p>
                                <strong>Equipment:</strong> {api.equipment.join(", ")}
                              </p>
                            ) : null}
                            {api.setup ? (
                              <p>
                                <strong>Setup:</strong> {api.setup}
                              </p>
                            ) : null}
                            {api.steps.length ? (
                              <ol>
                                {api.steps.map((step) => (
                                  <li key={step}>{step}</li>
                                ))}
                              </ol>
                            ) : null}
                            {api.safety ? (
                              <p>
                                <strong>Safety:</strong> {api.safety}
                              </p>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  )
                })}
              </div>

              <div className="ac-drills__nav">
                <button
                  type="button"
                  className="ac-drills__round"
                  aria-label="Previous drills"
                  disabled={!canPrev}
                  onClick={() => scrollByCard(-1)}
                >
                  <Chevron dir="left" />
                </button>

                <div className="ac-drills__dashes" role="tablist" aria-label="Drill slides">
                  {drillItems.map((drill, i) => (
                    <button
                      key={drill.id}
                      type="button"
                      className={i === active ? "on" : undefined}
                      aria-label={`Go to drill ${i + 1}`}
                      aria-current={i === active ? "true" : undefined}
                      onClick={() => goTo(i)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="ac-drills__round"
                  aria-label="Next drills"
                  disabled={!canNext}
                  onClick={() => scrollByCard(1)}
                >
                  <Chevron dir="right" />
                </button>
              </div>
            </div>
          </>
        ) : null}

      </div>
    </section>
  )
}

export default AiCoachDrills
