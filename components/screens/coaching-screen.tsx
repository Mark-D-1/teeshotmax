"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import AiCoachExperience from "@/components/ai-coach/ai-coach-experience";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import { api, type Shot } from "@/lib/api";
import { shotResultPath, type Section } from "@/lib/section-paths";
import { getUserId } from "@/lib/storage";

type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; shot: Shot };

export function CoachingScreen({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const [state, setState] = useState<State>({ status: "loading" });

  const load = useCallback(async () => {
    const uid = getUserId();
    if (!uid || !shotId) {
      setState({
        status: "error",
        message: shotId ? "Sign in to view coaching." : "Missing swing id.",
      });
      return;
    }
    setState({ status: "loading" });
    try {
      const shot = await api.shots.get(uid, shotId);
      setState({ status: "ready", shot });
    } catch (e) {
      setState({
        status: "error",
        message: e instanceof Error ? e.message : "Could not load coaching",
      });
    }
  }, [shotId]);

  useEffect(() => {
    queueMicrotask(() => void load());
  }, [load]);

  return (
    <div className="coaching-app" style={{ minHeight: "60vh" }}>
      <div className="wrap" style={{ padding: "16px 16px 32px" }}>
        <Link
          href={shotResultPath(variant, shotId)}
          className="ac-back"
          style={{ display: "inline-block", marginBottom: 12 }}
        >
          ← Back to shot result
        </Link>
        {state.status === "loading" ? (
          <TeeshotLoader label="Loading AI coaching…" />
        ) : null}
        {state.status === "error" ? (
          <p className="coach-pending">{state.message}</p>
        ) : null}
        {state.status === "ready" ? (
          <AiCoachExperience shot={state.shot} onRefetchShot={load} />
        ) : null}
      </div>
    </div>
  );
}