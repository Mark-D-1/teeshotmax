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
import { shotDateIso } from "@/lib/shotsUi";
import { getUserId } from "@/lib/storage";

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

/** Mobile: swap the loading skeleton for the shot's own content (web has neither). */
function setLoaded(loaded: boolean) {
  show("#shot-skel", !loaded);
  show("#shot-data", loaded);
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
  const hide = instead ? [".reel", ".stats", ".sec-h", ".rank", "#share"] : [".reel"];
  hide.forEach((selector) => show(selector, false));
  return () => {
    note.remove();
    hide.forEach((selector) => show(selector, true));
  };
}

function showNumbers(shot: Shot, variant: Section) {
  const holeLine = holeChyLine(shot);
  setText(".chy span:last-child", holeLine);
  const pillText = find("#shot-pill-text");
  if (pillText) {
    pillText.textContent = holeLine ? `TEE SHOT · ${holeLine}` : "TEE SHOT";
  }
  if (variant === "m") {
    const meta = find(".meta");
    if (meta) {
      const course = shot.courseName || "";
      const when = shotDateIso(shot);
      const date = when
        ? new Date(when).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : "";
      meta.replaceChildren();
      if (course) {
        const c = document.createElement("span");
        c.className = "course";
        c.textContent = course;
        meta.append(c);
      }
      if (course && date) {
        const sep = document.createElement("span");
        sep.className = "sep";
        sep.textContent = "·";
        meta.append(sep);
      }
      if (date) {
        const d = document.createElement("span");
        d.textContent = date;
        meta.append(d);
      }
    }
  } else {
    setText(".meta", formatResultMeta(shot));
  }
  const pin = find(".stats .pin b.display");
  if (pin) pin.innerHTML = pinDisplayHtml(shot);

  const values = [ballSpeedHtml(shot), totalDistHtml(shot), launchHtml(shot)];
  let anyUnmeasured = false;
  document.querySelectorAll<HTMLElement>(".stats .trio > div").forEach((cell, i) => {
    const value = values[i];
    const b = cell.querySelector("b.display");
    if (variant === "m") {
      cell.hidden = false;
      if (b) b.innerHTML = value || "—";
      if (!value) anyUnmeasured = true;
    } else {
      cell.hidden = !value;
      if (value && b) b.innerHTML = value;
    }
  });
  const nmNote = find(".stats .nm-note");
  if (nmNote) nmNote.hidden = !anyUnmeasured;
}

function showCoach(shot: Shot, href: string, variant: Section) {
  const score = coachGateScore(shot);
  const visible = score != null || Boolean(shot.aiCoachRequested);
  show(".coach", visible);
  show(".coach .ring", score != null);

  const cardLink = find<HTMLAnchorElement>("a.coach");
  if (cardLink) cardLink.href = href;
  const button = find<HTMLAnchorElement>(".coach a.btn");
  if (button) button.href = href;

  const arc = document.querySelector<SVGCircleElement>(".coach .ring circle:last-of-type");
  const radius = Number(arc?.getAttribute("r") || 27);
  const ringLength = 2 * Math.PI * radius;

  if (score == null) {
    setText(".coach-top small", "AI COACHING");
    setText("#coach-title", "Your AI coaching");
    return;
  }
  if (variant === "m") {
    setText(".coach-top small", `AI COACHING READY · SCORE ${score}`);
    setText("#coach-title", "Your swing score");
  } else {
    setText(".coach-top small", "AI Coach · Ready");
    setText("#coach-title", `Your swing score: ${score}/100`);
  }
  setText(".coach .ring b", String(score));
  find(".coach .ring")?.setAttribute("aria-label", `Swing score ${score} out of 100`);
  arc?.setAttribute("stroke-dasharray", `${((ringLength * score) / 100).toFixed(2)} ${ringLength.toFixed(2)}`);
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
      setLoaded(true);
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
      if (variant === "m" && shareButton?.dataset.mobileShareWired) return;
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
        setLoaded(true);
        try {
          sessionStorage.setItem("teeshot_shot_id", shotId);
        } catch {
          /* ignore */
        }
        showNumbers(loaded, variant);
        showCoach(loaded, coachingPath(variant, shotId), variant);
        cleanUp = showVideo(loaded);
      })
      .catch(() => {
        if (cancelled) return;
        setLoaded(true);
        cleanUp = showNote("Could not load this shot. Please try again.", { instead: true });
      })
      .finally(() => {
        if (!cancelled) root.classList.remove("teeshot-shot-pending");
      });

    return () => {
      cancelled = true;
      cleanUp();
      shareButton?.removeEventListener("click", onShare);
      root.classList.remove("teeshot-shot-pending");
      setLoaded(false);
    };
  }, [variant, shotId]);

  return null;
}
