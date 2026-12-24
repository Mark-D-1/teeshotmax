import { TpPlayShell } from "@/components/tp-play/tp-play-shell";
import type { Section } from "@/lib/section-paths";
import { basePath } from "@/lib/section-paths";

export function MySwingsSkeleton({ variant }: { variant: Section }) {
  const b = basePath(variant);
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
          {[1, 2, 3].map((i) => (
            <div key={i} className="item sw" style={{ pointerEvents: "none" }}>
              <div className="teeshot-skel th" style={{ width: 72, height: 72, flexShrink: 0 }} />
              <div className="grow" style={{ flex: 1 }}>
                <div className="teeshot-skel" style={{ height: 14, width: "55%", marginBottom: 8 }} />
                <div className="teeshot-skel" style={{ height: 12, width: "80%" }} />
              </div>
            </div>
          ))}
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