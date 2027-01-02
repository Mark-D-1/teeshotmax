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
import { prefersMobileLinkShare, shareMobileShotLink, shareMobileShotVideo } from "@/lib/mobile-shot-share";
import { getMobileShot } from "@/lib/mobile-shot-loader";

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

  const loadReelUrl = useCallback(async (fresh = false): Promise<string> => {
    const uid = getUserId();
    if (!uid || !shotId) throw new Error("missing shot");
    const shot = variant === "m" && !fresh
      ? await getMobileShot(uid, shotId)
      : await api.shots.get(uid, shotId);
    const reel = getShotReel(shot);
    if (!reel?.videoUrl) throw new Error("no reel");
    setVideoUrl(reel.videoUrl);
    return reel.videoUrl;
  }, [shotId, variant]);

  useEffect(() => {
    if (variant === "web") queueMicrotask(() => setHost(ensureWebActionsHost()));
  }, [variant]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => loadReelUrl()).catch(() => {
      if (!cancelled) setVideoUrl(undefined);
    });
    return () => {
      cancelled = true;
    };
  }, [loadReelUrl]);

  // Keep a file ready for native sharing, but only after the cinematic has had time to start.
  useEffect(() => {
    preloadedFileRef.current = null;
    if (variant !== "m" || !videoUrl) return;
    if (!supportsVideoFileShare()) return;
    const controller = new AbortController();
    const main = document.getElementById("rv") as HTMLVideoElement | null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let fallback: ReturnType<typeof setTimeout> | undefined;
    let started = false;

    const download = () => {
      if (started || controller.signal.aborted) return;
      started = true;
      void downloadVideoFile(videoUrl, () => {}, controller.signal)
        .then((file) => {
          if (!controller.signal.aborted) preloadedFileRef.current = file;
        })
        .catch(() => {
          if (!controller.signal.aborted) preloadedFileRef.current = null;
        });
    };
    const ready = () => {
      if (timer || started) return;
      clearTimeout(fallback);
      timer = setTimeout(download, 3000);
    };
    if (main && (!main.paused && main.readyState >= 3)) ready();
    else {
      main?.addEventListener("playing", ready);
      main?.addEventListener("canplay", ready);
      main?.addEventListener("error", ready);
      fallback = setTimeout(download, 12000);
    }
    return () => {
      controller.abort();
      clearTimeout(timer);
      clearTimeout(fallback);
      main?.removeEventListener("playing", ready);
      main?.removeEventListener("canplay", ready);
      main?.removeEventListener("error", ready);
    };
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
        if (prefersMobileLinkShare()) {
          const file = supportsVideoFileShare() ? preloadedFileRef.current : null;
          await shareMobileShotVideo(file, shotId);
          return;
        }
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
                const fresh = await loadReelUrl(true);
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

    // 3D Replay share: shares the shot's replay_3d video (falls back to the shot link).
    const btn3d = document.getElementById("share-3d") as HTMLButtonElement | null;
    let busy3d = false;
    const on3d = async (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!btn3d || busy3d) return;
      busy3d = true;
      btn3d.disabled = true;
      try {
        if (prefersMobileLinkShare()) {
          await shareMobileShotLink(shotId);
          return;
        }
        const url = btn3d.dataset.shareUrl || "";
        let shared = false;
        if (url) {
          try {
            const file = await downloadVideoFile(url, () => {});
            if (supportsVideoFileShare()) {
              try {
                await navigator.share({ files: [file] });
                shared = true;
              } catch (err) {
                if ((err as Error)?.name === "AbortError") shared = true;
              }
            }
            if (!shared) {
              const href = URL.createObjectURL(file);
              const link = document.createElement("a");
              link.href = href;
              link.download = "golf-shot-3d-replay.mp4";
              link.click();
              setTimeout(() => URL.revokeObjectURL(href), 60_000);
              toast("Video downloaded");
              shared = true;
            }
          } catch {
            /* fall back to link */
          }
        }
        if (!shared) {
          const uid = getUserId();
          if (uid && shotId) {
            const shot = await api.shots.get(uid, shotId);
            const message = await shareShotLink(uid, shot);
            if (message) toast(message);
          } else if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(location.href);
            toast("Link copied");
          }
        }
      } catch {
        /* ignore */
      } finally {
        if (btn3d) btn3d.disabled = false;
        busy3d = false;
      }
    };
    btn3d?.addEventListener("click", on3d);
    return () => {
      btn.removeEventListener("click", onClick);
      delete btn.dataset.mobileShareWired;
      btn3d?.removeEventListener("click", on3d);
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
