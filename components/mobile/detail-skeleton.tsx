/** Route-level loading state for the shot and coaching pages: real header shape, full-bleed video skeleton, no sample data. */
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
            <div className="ts-skel-status">
              <span className="ts-skel-spin" aria-hidden="true" />
              <div>
                <b>Loading your shot…</b>
                <small>Fetching the video and shot data</small>
              </div>
            </div>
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
    <main className="ts-detail-loading">
      <header>
        <img className="ts-logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" width={119} height={22} />
        <img className="ts-logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" width={119} height={22} />
      </header>
      <div className="ts-skel-page ts-skel-v3" id="route-skel" role="status" aria-label={label}>
        <div className="ts-skel-toprow">
          <span className="ts-shimmer" style={{ height: 18, width: 132 }} />
          <span className="ts-shimmer ts-shimmer-pill" style={{ height: 26, width: 116 }} />
        </div>
        <div className="ts-skel-titlerow">
          <span className="ts-shimmer" style={{ height: 34, width: 186 }} />
        </div>
        <div className="ts-skel-bleed ts-skel-bleed--coach">
          <div className="ts-skel-status">
            <span className="ts-skel-spin" aria-hidden="true" />
            <div>
              <b>Analyzing your swing…</b>
              <small>Scoring your 5 swing steps</small>
              <div className="ts-skel-prog5" aria-hidden="true">
                <i className="on" /><i className="on" /><i /><i /><i />
              </div>
            </div>
          </div>
        </div>
        <span className="ts-shimmer" style={{ height: 152, borderRadius: 16 }} />
      </div>
    </main>
  );
}
