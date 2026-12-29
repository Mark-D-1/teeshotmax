"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShareVideo } from "@/components/share/share-video";
import { api } from "@/lib/api";
import type { Section } from "@/lib/section-paths";
import { shareShotLink } from "@/lib/share-link";
import {
  downloadVideoFile,
  SHARE_VIDEO_FILE_NAME,
  supportsVideoFileShare,
} from "@/lib/share-video";
import { getShotReel } from "@/lib/shot-reel";
import { getUserId } from "@/lib/storage";

function toast(message: string) {
  (window as { teeshotToast?: (m: string) => void }).teeshotToast?.(message);
}

/** Find or create the container for the ShareVideo controls (desktop/web only). */
function ensureWebActionsHost(): HTMLElement | null {
  const bar = document.querySelector<HTMLElement>(".sr-actions");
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

export function ShotResultShareVideo({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const [videoUrl, setVideoUrl] = useState<string | undefined>();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const preloadedFileRef = useRef<File | null>(null);
  const busyRef = useRef(false);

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
    if (variant === "web") {
      setHost(ensureWebActionsHost());
    }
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

  // Mobile v3: preload video silently when native file share is supported, and wire the single #share button in .titlerow.
  useEffect(() => {
    if (variant !== "m" || !videoUrl) return;
    if (!supportsVideoFileShare()) return;
    const controller = new AbortController();
    void downloadVideoFile(videoUrl, () => {}, controller.signal)
      .then((file) => {
        preloadedFileRef.current = file;
      })
      .catch(() => {
        preloadedFileRef.current = null;
      });
    return () => controller.abort();
  }, [variant, videoUrl]);

  useEffect(() => {
    if (variant !== "m") return;
    const btn = document.getElementById("share") as HTMLButtonElement | null;
    if (!btn) return;
    btn.dataset.mobileShareWired = "1";

    const labelSpan = btn.querySelector("span");
    const setBtnLabel = (txt: string) => {
      if (labelSpan) labelSpan.textContent = txt;
    };

    const onClick = async (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (busyRef.current) return;
      busyRef.current = true;
      btn.disabled = true;

      try {
        const url = videoUrl || (await loadReelUrl().catch(() => ""));
        if (url) {
          const canNativeFileShare = supportsVideoFileShare();
          let file = preloadedFileRef.current;
          if (!file) {
            setBtnLabel("Preparing…");
            try {
              file = await downloadVideoFile(url, () => {});
            } catch (err) {
              const msg = err instanceof Error ? err.message : "";
              if (msg.includes("403")) {
                const fresh = await loadReelUrl();
                file = await downloadVideoFile(fresh, () => {});
              } else {
                throw err;
              }
            }
            preloadedFileRef.current = file;
          }

          if (canNativeFileShare && file) {
            try {
              await navigator.share({ files: [file] });
              return;
            } catch (err) {
              if ((err as Error)?.name === "AbortError") return;
              // Fall through to direct download
            }
          }

          if (file) {
            const href = URL.createObjectURL(file);
            const link = document.createElement("a");
            link.href = href;
            link.download = SHARE_VIDEO_FILE_NAME;
            link.click();
            setTimeout(() => URL.revokeObjectURL(href), 60_000);
            toast("Video downloaded");
            return;
          }
        }

        // Fallback: share or copy link
        const uid = getUserId();
        if (uid && shotId) {
          const shot = await api.shots.get(uid, shotId);
          const message = await shareShotLink(uid, shot);
          if (message) toast(message);
        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(location.href);
          toast("Link copied");
        }
      } catch {
        // Silent graceful fallback to link copy — never show "Try again" error
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(location.href);
            toast("Link copied");
          }
        } catch {
          /* ignore */
        }
      } finally {
        setBtnLabel("Share");
        btn.disabled = false;
        busyRef.current = false;
      }
    };

    btn.addEventListener("click", onClick);
    return () => {
      btn.removeEventListener("click", onClick);
      delete btn.dataset.mobileShareWired;
    };
  }, [variant, videoUrl, shotId, loadReelUrl]);

  useEffect(() => {
    if (variant !== "web") return;
    const linkBtn = document.getElementById("share");
    if (!linkBtn) return;
    linkBtn.setAttribute("aria-label", "Share link to this swing");
    const label = linkBtn.querySelector(".share-t");
    if (label) label.textContent = "Share link";
  }, [variant, host]);

  if (variant === "m" || !host || !videoUrl) return null;

  return createPortal(
    <ShareVideo videoUrl={videoUrl} onRefetchUrl={loadReelUrl} />,
    host,
  );
}
