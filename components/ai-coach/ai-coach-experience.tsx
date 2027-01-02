"use client"

import { useMemo, useState } from "react"
import AiCoachCompare from "@/components/ai-coach/ai-coach-compare"
import AiCoachDrills from "@/components/ai-coach/ai-coach-drills"
import AiCoachSwingAnalysis from "@/components/ai-coach/ai-coach-swing-analysis"
import AiCoachHero from "@/components/ai-coach/ai-coach-hero"
import type { Shot } from "@/lib/api"
import {
  buildCompareSlides,
  buildHeroSlides,
  coachNarrative,
  hasCoachVideoReady,
  isSwingTraceReady,
  parseFixItDrills,
  pickCoachMedia
} from "@/lib/aiCoachUi"
import { pickListPosterUrl } from "@/lib/shotsUi"

type AiCoachExperienceProps = {
  shot: Shot
  onRefetchShot?: () => Promise<void>
}

const AiCoachExperience = ({ shot, onRefetchShot }: AiCoachExperienceProps) => {
  const [heroIndex, setHeroIndex] = useState(0)
  const [compareIndex, setCompareIndex] = useState(0)

  const heroSlides = useMemo(() => buildHeroSlides(shot), [shot])
  const compareSlides = useMemo(() => buildCompareSlides(shot), [shot])
  const media = useMemo(() => pickCoachMedia(shot), [shot])
  const fixItDrills = useMemo(() => parseFixItDrills(shot.aiCoach), [shot.aiCoach])
  const narrative = useMemo(() => coachNarrative(shot), [shot])
  const tipCues = useMemo(() => heroSlides.map((slide) => slide.tip).filter(Boolean) as string[], [heroSlides])

  const videoSrc = media.videoUrl || media.overlayUrl
  const poster = media.thumbnailUrl || pickListPosterUrl(shot)
  const showHero = Boolean(videoSrc)
  const showCompare = compareSlides.length > 0
  const showDrills = fixItDrills.length > 0 || Boolean(narrative) || tipCues.length > 0
  const showSwingTrace = isSwingTraceReady(shot)
  const swingTrace = shot.aiCoach?.swingTrace

  // Another shot starts at its first slide.
  const [slidesOf, setSlidesOf] = useState(shot.shotId)
  if (slidesOf !== shot.shotId) {
    setSlidesOf(shot.shotId)
    setHeroIndex(0)
    setCompareIndex(0)
  }

  if (!hasCoachVideoReady(shot) && !heroSlides.length && !showCompare && !showDrills) {
    return (
      <>
        <div className="wrap" style={{ paddingBottom: 24 }}>
          <div className="card coaching coaching--pending">
            <div className="ch4">Your AI golf coaching</div>
            <p className="coach-pending">Coaching content is not available for this swing yet.</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {showHero ? (
        <AiCoachHero
          activeIndex={heroIndex}
          setActiveIndex={setHeroIndex}
          comparisons={heroSlides}
          videoSrc={videoSrc}
          posterSrc={poster}
        />
      ) : null}

      {showCompare ? (
        <AiCoachCompare
          activeIndex={compareIndex}
          setActiveIndex={setCompareIndex}
          comparisons={compareSlides}
        />
      ) : null}

      {showSwingTrace && swingTrace ? (
        <AiCoachSwingAnalysis
          swingTrace={swingTrace}
          posterSrc={poster}
          onRefetchShot={onRefetchShot}
        />
      ) : null}

      {showDrills ? (
        <AiCoachDrills drills={fixItDrills} narrative={narrative || undefined} tips={tipCues} />
      ) : null}
    </>
  )
}

export default AiCoachExperience
