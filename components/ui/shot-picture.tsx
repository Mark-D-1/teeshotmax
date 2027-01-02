"use client";

import { useParams } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { showShotPicture } from "@/lib/shot-picture";
import { thumb, type THUMB_WIDTHS } from "@/lib/thumb";

const useEarlyEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Puts the opening shot's own picture behind the page while it loads (lib/shot-picture.ts). Draws nothing itself. */
export function OpeningShotPicture() {
  const { shotId } = useParams<{ shotId?: string }>();
  useEarlyEffect(() => {
    if (shotId) showShotPicture(shotId);
  }, [shotId]);
  return null;
}

/** A stored shot picture in a light copy, or the original when the copy cannot be made. */
export function ShotPicture({ src, width }: { src: string; width: (typeof THUMB_WIDTHS)[number] }) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <img
      src={failed === src ? src : thumb(src, width)}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(src)}
    />
  );
}
