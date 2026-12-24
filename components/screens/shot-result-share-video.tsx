"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ShareVideo } from "@/components/share/share-video";
import { api } from "@/lib/api";
import { getShotReel } from "@/lib/shot-reel";
import type { Section } from "@/lib/section-paths";
import { getUserId } from "@/lib/storage";

function ensureActionsHost(variant: Section): HTMLElement | null {
  if (variant === "web") {
    const bar = document.querySelector(".sr-bar");
    if (!bar) return null;
    let slot = document.getElementById("share-video-slot");
    if (!slot) {
      slot = document.createElement("div");
      slot.id = "share-video-slot";
      slot.className = "share-video-slot share-video-slot--bar";
      bar.appendChild(slot);
      const linkShare = document.getElementById("share");
      if (linkShare && linkShare.parentElement === bar) {
        slot.appendChild(linkShare);
      }
    }
    return slot;
  }

  const reel = document.querySelector(".reel");
  if (!reel) return null;
  let slot = document.getElementById("share-video-slot");
  if (!slot) {
    slot = document.createElement("div");
    slot.id = "share-video-slot";
    slot.className = "share-video-slot share-video-slot--below-reel";
    reel.insertAdjacentElement("afterend", slot);
  }
  return slot;
}

export function ShotResultShareVideo({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const [videoUrl, setVideoUrl] = useState<string | undefined>();
  const [host, setHost] = useState<HTMLElement | null>(null);

  const loadReelUrl = useCallback(async (): Promise<string> => {
    const uid = getUserId();
    if (!uid || !shotId) throw new Error("missing shot");
    const shot = await api.shots.get(uid, shotId);
    const reel = getShotReel(shot);
    if (!reel?.videoUrl) throw new Error("no reel");
    setVideoUrl(reel.videoUrl);
    return reel.videoUrl;
  }, [shotId]);

  useEffect(() => {
    setHost(ensureActionsHost(variant));
  }, [variant]);

  useEffect(() => {
    let cancelled = false;
    void loadReelUrl().catch(() => {
      if (!cancelled) setVideoUrl(undefined);
    });
    return () => {
      cancelled = true;
    };
  }, [loadReelUrl]);

  useEffect(() => {
    const linkBtn = document.getElementById("share");
    if (!linkBtn) return;
    linkBtn.setAttribute("aria-label", "Share link to this swing");
    const label = linkBtn.querySelector(".share-t");
    if (label) label.textContent = "Share link";
  }, [host]);

  if (!host || !videoUrl) return null;

  return createPortal(
    <ShareVideo videoUrl={videoUrl} onRefetchUrl={loadReelUrl} />,
    host,
  );
}