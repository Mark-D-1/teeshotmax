"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import ResultsShotSummary from "@/components/app/results-shot-summary";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import { api, type Shot } from "@/lib/api";
import { coachingPath, basePath, type Section } from "@/lib/section-paths";
import { getShotReel } from "@/lib/shot-reel";
import { getUserId } from "@/lib/storage";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; shot: Shot };

function resolveShotId(propId?: string) {
  if (propId) return propId;
  if (typeof window === "undefined") return "";
  const m = location.pathname.match(/\/shot-result\/([^/?#]+)/);
  return m?.[1] ? decodeURIComponent(m[1]) : "";
}

export function ShotResultScreen({
  variant,
  shotId: shotIdProp,
}: {
  variant: Section;
  shotId?: string;
}) {
  const b = basePath(variant);
  const [shotId, setShotId] = useState(() => shotIdProp || "");
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    setShotId(shotIdProp || resolveShotId());
  }, [shotIdProp]);

  const load = useCallback(async () => {
    const uid = getUserId();
    const id = shotIdProp || shotId;
    if (!uid || !id) {
      setState({
        status: "error",
        message: id ? "Sign in to view this swing." : "Missing swing id.",
      });
      return;
    }
    setState({ status: "loading" });
    try {
      const shot = await api.shots.get(uid, id);
      try {
        sessionStorage.setItem("teeshot_shot_id", id);
      } catch {
        /* ignore */
      }
      setState({ status: "ready", shot });
    } catch (e) {
      setState({
        status: "error",
        message: e instanceof Error ? e.message : "Could not load swing",
      });
    }
  }, [shotId, shotIdProp]);

  useEffect(() => {
    void load();
  }, [load]);

  const reel = state.status === "ready" ? getShotReel(state.shot) : null;

  return (
    <section className="wrap" style={{ padding: 16, maxWidth: 720, margin: "0 auto" }}>
      <Link href={`${b}/my-swings`} className="back" style={{ display: "inline-block", marginBottom: 16 }}>
        ← Back to swings
      </Link>
      {state.status === "loading" ? <TeeshotLoader label="Loading shot…" /> : null}
      {state.status === "error" ? (
        <p className="small muted">{state.message}</p>
      ) : null}
      {state.status === "ready" ? (
        <>
          <ResultsShotSummary shot={state.shot} showActionCards={false} />
          {reel?.videoUrl ? (
            <ReelBlock>
              <video
                src={reel.videoUrl}
                poster={reel.posterUrl || undefined}
                muted
                playsInline
                controls
                preload="metadata"
                style={{ width: "100%", borderRadius: 12, marginTop: 16 }}
              />
            </ReelBlock>
          ) : null}
          <Link
            href={coachingPath(variant, state.shot.shotId)}
            style={{ display: "inline-block", marginTop: 20, fontWeight: 700 }}
          >
            See your AI coaching results →
          </Link>
        </>
      ) : null}
    </section>
  );
}

function ReelBlock({ children }: { children: ReactNode }) {
  return <div className="reel">{children}</div>;
}