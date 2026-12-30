"use client";

import { useEffect, useState } from "react";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import { api } from "@/lib/api";
import type { Section } from "@/lib/section-paths";
import { getUserId } from "@/lib/storage";

export function CoachingPageHydrator({
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("teeshot-coaching-pending");
    const uid = getUserId();
    if (!uid) {
      setPending(false);
      root.classList.remove("teeshot-coaching-pending");
      return;
    }
    let cancelled = false;
    api.shots
      .get(uid, shotId)
      .then(() => {
        if (!cancelled) setPending(false);
      })
      .catch(() => {
        if (!cancelled) setPending(false);
      })
      .finally(() => {
        if (!cancelled) root.classList.remove("teeshot-coaching-pending");
      });
    return () => {
      cancelled = true;
      root.classList.remove("teeshot-coaching-pending");
    };
  }, [shotId]);

  if (!pending) return null;

  return (
    <div className="teeshot-page-loading" role="status" aria-live="polite">
      <TeeshotLoader label="Loading AI coaching…" />
    </div>
  );
}