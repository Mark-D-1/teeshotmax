import { CoachingLoadingBack } from "@/components/mobile/coaching-loading-back";
import { OpeningShotPicture } from "@/components/ui/shot-picture";

/** The shot and coaching pages while they open: the real header and the shot's own picture where its video will be. */
export function DetailSkeleton({
  label,
  kind = "shot",
}: {
  label: string;
  kind?: "shot" | "coaching";
}) {
  const isCoach = kind === "coaching";
  if (!isCoach) {
    return (
      <main className="ts-detail-loading ts-detail-loading--optb" aria-label={label}>
        <OpeningShotPicture />
        <div className="optb-skel" id="route-skel" role="status" aria-label={label}>
          <div className="optb-skel-video">
            <div className="ts-skel-bleed" aria-hidden="true" />
            <a className="vback" href="/m/my-swings" aria-label="Back to My Swings">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </a>
            <span className="vmenu" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </span>
            <span className="ts-skel-spin" aria-hidden="true" />
          </div>
          <div className="sheet optb-skel-sheet">
            <span className="ts-shimmer ts-shimmer-pill" style={{ height: 26, width: 220 }} />
            <div className="ts-skel-titlerow">
              <span className="ts-shimmer" style={{ height: 34, width: 168 }} />
              <span className="ts-shimmer" style={{ height: 44, width: 44, borderRadius: 12 }} />
            </div>
            <span className="ts-shimmer" style={{ height: 14, width: 180 }} />
          </div>
        </div>
      </main>
    );
  }
  return (
    <main className="ts-detail-loading ts-detail-loading--coach">
      <OpeningShotPicture />
      <CoachingLoadingBack />
      <h1 className="coach-loading-title">AI <span>coaching</span></h1>
      <div className="ts-skel-page ts-skel-v3" id="route-skel" role="status" aria-label={label}>
        <div className="ts-skel-bleed ts-skel-bleed--coach">
          <span className="ts-skel-spin" aria-hidden="true" />
        </div>
        <span className="ts-shimmer" style={{ height: 152, borderRadius: 16 }} />
      </div>
    </main>
  );
}
