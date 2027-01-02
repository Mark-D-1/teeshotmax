import { TpPlayShell } from "@/components/tp-play/tp-play-shell";
import type { Section } from "@/lib/section-paths";
import { basePath } from "@/lib/section-paths";

/** Mobile: shimmer rows shaped like the filter rail and the swing list. */
export function MySwingsListSkeleton() {
  return (
    <div id="swings-skel" role="status" aria-label="Loading your swings">
      <div style={{ display: "flex", gap: 8, padding: "0 16px", overflow: "hidden" }}>
        {[72, 84, 108].map((w) => (
          <span key={w} className="ts-shimmer" style={{ width: w, height: 40, borderRadius: 999 }} />
        ))}
      </div>
      <div className="ts-skel-rows" style={{ padding: "16px 16px 0" }}>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className="ts-shimmer" />
        ))}
      </div>
    </div>
  );
}

/** Rows shaped like the swings list, for the desktop page while it loads. */
export function SwingRowGhosts() {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <div key={i} className="item sw" style={{ pointerEvents: "none" }}>
          <div className="teeshot-skel th" style={{ width: 72, height: 72, flexShrink: 0 }} />
          <div className="grow" style={{ flex: 1 }}>
            <div className="teeshot-skel" style={{ height: 14, width: "55%", marginBottom: 8 }} />
            <div className="teeshot-skel" style={{ height: 12, width: "80%" }} />
          </div>
        </div>
      ))}
    </>
  );
}

export function MySwingsSkeleton({ variant }: { variant: Section }) {
  const b = basePath(variant);
  if (variant === "m") {
    return (
      <TpPlayShell variant="m" activeTab="swings">
        <div className="ph" style={{ paddingBottom: 16 }}>
          <h1>
            My <span className="ac">swings</span>
          </h1>
          <p>Tap a swing for your result and coaching.</p>
        </div>
        <MySwingsListSkeleton />
      </TpPlayShell>
    );
  }
  return (
    <TpPlayShell variant={variant} activeTab="swings">
      <div className="ph" style={{ paddingBottom: 16 }}>
        <h1>
          My <span className="ac">swings</span>
        </h1>
        <div className="teeshot-skel" style={{ height: 18, width: "72%", marginTop: 8 }} />
      </div>
      <div className="px">
        <div className="card wins won" style={{ minHeight: 88 }}>
          <div className="teeshot-skel" style={{ height: 40, width: "40%" }} />
        </div>
      </div>
      <div className="px mt4">
        <div className="group">
          <SwingRowGhosts />
        </div>
      </div>
      <p className="small muted" style={{ textAlign: "center", padding: 8 }}>
        <a href={`${b}/my-swings`} style={{ visibility: "hidden" }}>
          reload
        </a>
      </p>
    </TpPlayShell>
  );
}