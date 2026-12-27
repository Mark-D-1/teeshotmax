"use client";

import { useEffect } from "react";
import { api, type Shot } from "@/lib/api";
import { isOnScreen, ownShotAdUrl, playAdBefore } from "@/lib/cinematic-ad";
import { coachingPath, basePath, type Section } from "@/lib/section-paths";
import { shareShotLink } from "@/lib/share-link";
import { getMainVideo } from "@/lib/shot-reel";
import {
  ballSpeedHtml,
  coachGateScore,
  formatResultMeta,
  holeChyLine,
  launchHtml,
  pinDisplayHtml,
  totalDistHtml,
} from "@/lib/shot-result-view";
import { getUserId } from "@/lib/storage";

const RING_LENGTH = 169.65; // the score ring's circumference in the page's SVG

const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);

function setText(selector: string, text: string) {
  const el = find(selector);
  if (el) el.textContent = text;
}

function show(selector: string, visible: boolean) {
  const el = find(selector);
  if (el) el.hidden = !visible;
}

function toast(message: string) {
  (window as { teeshotToast?: (m: string) => void }).teeshotToast?.(message);
}

/** A note in place of the shot's video, or of the whole result when `instead` is set. */
function showNote(message: string, { link, instead }: { link?: { href: string; label: string }; instead?: boolean } = {}) {
  const reel = find(".reel");
  if (!reel) return () => {};
  const note = document.createElement("p");
  note.className = "shot-note";
  note.setAttribute("role", "status");
  note.textContent = message;
  if (link) {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    note.append(" ", a);
  }
  reel.insertAdjacentElement("beforebegin", note);
  const hide = instead ? [".reel", ".stats", ".rank", "#share"] : [".reel"];
  hide.forEach((selector) => show(selector, false));
  return () => {
    note.remove();
    hide.forEach((selector) => show(selector, true));
  };
}

function showNumbers(shot: Shot) {
  setText(".chy span:last-child", holeChyLine(shot));
  setText(".meta", formatResultMeta(shot));
  const pin = find(".stats .pin b.display");
  if (pin) pin.innerHTML = pinDisplayHtml(shot);
  const values = [ballSpeedHtml(shot), totalDistHtml(shot), launchHtml(shot)];
  document.querySelectorAll<HTMLElement>(".stats .trio > div").forEach((cell, i) => {
    const value = values[i];
    cell.hidden = !value;
    const b = cell.querySelector("b.display");
    if (value && b) b.innerHTML = value;
  });
}

function showCoach(shot: Shot, href: string) {
  const score = coachGateScore(shot);
  show(".coach", score != null || Boolean(shot.aiCoachRequested));
  show(".coach .ring", score != null);
  const button = find<HTMLAnchorElement>(".coach a.btn");
  if (button) button.href = href;
  if (score == null) {
    setText(".coach-top small", "AI Coach");
    setText("#coach-title", "Your AI coaching");
    return;
  }
  setText(".coach-top small", "AI Coach · Ready");
  setText("#coach-title", `Your swing score: ${score}/100`);
  setText(".coach .ring b", String(score));
  find(".coach .ring")?.setAttribute("aria-label", `Swing score ${score} out of 100`);
  document
    .querySelector(".coach .ring circle:last-of-type")
    ?.setAttribute("stroke-dasharray", `${(RING_LENGTH * score) / 100} ${RING_LENGTH}`);
}

function showVideo(shot: Shot): () => void {
  const video = find<HTMLVideoElement>("#rv");
  const main = getMainVideo(shot);
  if (!video) return () => {};
  if (!main) return showNote("The video of this shot is not ready yet.");
  video.src = main.videoUrl;
  if (main.posterUrl) video.poster = main.posterUrl;
  video.closest(".reel")?.classList.toggle("reel--camera", !main.isCinematic);
  const removeAd = main.isCinematic ? playAdBefore(video, ownShotAdUrl(shot.shotId)) : () => {};
  // the page starts the video when it comes into view, which may already have happened
  if (isOnScreen(video) && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void video.play().catch(() => {});
  }
  return removeAd;
}

export function ShotResultHydrator({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  useEffect(() => {
    const base = basePath(variant);
    const root = document.documentElement;
    const uid = getUserId();
    if (!uid) {
      return showNote("Log in to see this shot.", {
        link: { href: `${base}/login?next=${encodeURIComponent(location.pathname)}`, label: "Log in" },
        instead: true,
      });
    }

    let cancelled = false;
    let cleanUp = () => {};
    let shot: Shot | null = null;
    root.classList.add("teeshot-shot-pending");

    const shareButton = document.getElementById("share") as HTMLButtonElement | null;
    const onShare = async () => {
      if (!shot || !shareButton) return;
      shareButton.disabled = true;
      const message = await shareShotLink(uid, shot);
      shareButton.disabled = false;
      if (message) toast(message);
    };
    shareButton?.addEventListener("click", onShare);

    api.shots
      .get(uid, shotId)
      .then((loaded) => {
        if (cancelled) return;
        shot = loaded;
        try {
          sessionStorage.setItem("teeshot_shot_id", shotId);
        } catch {
          /* ignore */
        }
        showNumbers(loaded);
        showCoach(loaded, coachingPath(variant, shotId));
        cleanUp = showVideo(loaded);
      })
      .catch(() => {
        if (!cancelled) cleanUp = showNote("Could not load this shot. Please try again.", { instead: true });
      })
      .finally(() => {
        if (!cancelled) root.classList.remove("teeshot-shot-pending");
      });

    return () => {
      cancelled = true;
      cleanUp();
      shareButton?.removeEventListener("click", onShare);
      root.classList.remove("teeshot-shot-pending");
    };
  }, [variant, shotId]);

  return null;
}
