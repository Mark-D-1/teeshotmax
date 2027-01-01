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
import { normalizeValue, shotDateIso, toVideoUrl } from "@/lib/shotsUi";
import { cutFeet, readBallToPinFt, readTotalDistanceYd } from "@/lib/shotDistances";
import { getUserId } from "@/lib/storage";
import { connectToMedia, getMobileShot, releaseMobileShot, takeEarlyAd, type EarlyAd } from "@/lib/mobile-shot-loader";
import { setupMobileShotScroll } from "@/lib/mobile-shot-scroll";
import { deferMobileReplay } from "@/lib/mobile-replay-loader";
import { setupMobileShotControls } from "@/lib/mobile-shot-controls";
import { setupMobileMainPlay } from "@/lib/mobile-main-play";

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
  const hide = instead
    ? [".reel", ".stats", ".sec-h", ".rank", "#share", "#shot-hero", "#shot-peek"]
    : [".reel"];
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


/* ================= Mobile H4 Your Shot (hybrid) ================= */

const finiteNum = (v: unknown): number | null => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

/** On green when the backend says so, on a hole-in-one, or (when unknown) when a pin distance exists. */
export function shotIsOnGreen(shot: Shot): boolean {
  if (shot.ballInHole || shot.holeVerdict === "made") return true;
  if (typeof shot.ballOnGreen === "boolean") return shot.ballOnGreen;
  const verdict = String(shot.holeVerdict || "").toLowerCase();
  if (/off|miss/.test(verdict)) return false;
  if (/green|on/.test(verdict)) return true;
  const pin = readBallToPinFt(shot);
  return pin != null && pin > 0;
}

function getReplay3d(shot: Shot): { videoUrl: string; posterUrl: string | null } | null {
  const items = shot.mediaItems ?? [];
  const video = items.find((m) => normalizeValue(m.mediaKind) === "replay_3d" && m.mediaUrl);
  if (!video?.mediaUrl) return null;
  const poster =
    items.find((m) => normalizeValue(m.mediaKind) === "replay_3d_thumbnail" && m.mediaUrl)?.mediaUrl ?? null;
  return {
    videoUrl: toVideoUrl(video.mediaUrl, video.mediaKind) || video.mediaUrl,
    posterUrl: poster ? toVideoUrl(poster, "replay_3d_thumbnail") || poster : null,
  };
}

function shortClub(name: string): string {
  return name.replace(/\s+(golf\s+club|golf\s+course|country\s+club|golf\s+links|golf)\s*$/i, "").trim() || name;
}

function renderMobileHeader(shot: Shot) {
  const eyebrow = find("#shot-eyebrow");
  const verdict = find("#shot-verdict");
  const parts: string[] = [];
  if (shot.courseName) parts.push(shortClub(shot.courseName));
  if (shot.holeNumber != null) parts.push(`Hole ${shot.holeNumber}`);
  const iso = shotDateIso(shot);
  if (iso) {
    const d = new Date(iso);
    if (!Number.isNaN(d.getTime())) parts.push(d.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
  }
  if (eyebrow) eyebrow.textContent = parts.join(" · ");
  const on = shotIsOnGreen(shot);
  if (verdict) {
    verdict.classList.toggle("off", !on);
    verdict.classList.toggle("on", on);
    verdict.innerHTML = on ? `On <span class="ac">Green</span>` : `Off <span class="ac">Green</span>`;
  }
  const share3d = find("#share-3d");
  const replay = on ? getReplay3d(shot) : null;
  const video = find<HTMLVideoElement>("#r3v");
  if (replay && video) {
    if (share3d) share3d.dataset.shareUrl = replay.videoUrl;
  } else if (share3d) {
    delete share3d.dataset.shareUrl;
  }
  show("#replay3d", Boolean(replay && video));

  // Strictly adaptive metrics: hide anything missing, zero or invalid.
  const card = find("#shot-metrics-card");
  const section = find("#shot-metrics");
  if (!card || !section) return;
  card.replaceChildren();
  const pin = readBallToPinFt(shot);
  const showPin = on && pin != null && pin > 0;
  const total = readTotalDistanceYd(shot);
  const speed = finiteNum(shot.ballSpeedMph);
  const tiles: { label: string; value: string; unit: string }[] = [];
  if (total != null && total > 0) tiles.push({ label: "Total distance", value: String(Math.round(total)), unit: "yds" });
  if (speed != null && speed > 0) tiles.push({ label: "Ball speed", value: speed.toFixed(1).replace(/\.0$/, ""), unit: "mph" });
  const count = (showPin ? 1 : 0) + tiles.length;
  if (count === 0) {
    section.hidden = true;
    return;
  }
  section.hidden = false;
  card.className = `hyb-mcard ${count === 1 ? "one" : count === 2 && !showPin ? "two" : "three"}${showPin && tiles.length === 0 ? " solo-pin" : ""}`;
  if (showPin && pin != null) {
    const pinEl = document.createElement("div");
    pinEl.className = "pin";
    const left = document.createElement("div");
    const lbl = document.createElement("div");
    lbl.className = "lbl";
    lbl.textContent = "Distance to pin";
    const v = document.createElement("div");
    v.className = "v num";
    v.textContent = cutFeet(pin);
    const small = document.createElement("small");
    small.textContent = "ft";
    v.append(small);
    left.append(lbl, v);
    const flag = document.createElement("span");
    flag.className = "flag";
    flag.setAttribute("aria-hidden", "true");
    flag.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-flag"/></svg>';
    pinEl.append(left, flag);
    card.append(pinEl);
  }
  if (tiles.length) {
    const grid = document.createElement("div");
    grid.className = `mgrid${tiles.length === 1 ? " one" : ""}`;
    for (const t of tiles) {
      const tile = document.createElement("div");
      tile.className = "mtile";
      const lbl = document.createElement("div");
      lbl.className = "lbl";
      lbl.textContent = t.label;
      const v = document.createElement("div");
      v.className = "v num";
      v.textContent = t.value;
      const small = document.createElement("small");
      small.textContent = t.unit;
      v.append(small);
      tile.append(lbl, v);
      grid.append(tile);
    }
    card.append(grid);
  }
}

/** Temporary: Check Coaching goes nowhere on mobile. */
function disableCoachNavigation() {
  document.querySelectorAll<HTMLAnchorElement>("a.coach").forEach((a) => {
    a.setAttribute("href", "#");
    
    if (a.dataset.noopWired) return;
    a.dataset.noopWired = "1";
    a.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  });
}

function showCoach(shot: Shot, href: string, variant: Section) {
  const score = coachGateScore(shot);
  const visible = variant === "m" || score != null || Boolean(shot.aiCoachRequested);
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

function showVideo(shot: Shot, mobile = false, earlyAd?: Promise<EarlyAd | null>): () => void {
  const video = find<HTMLVideoElement>("#rv");
  const main = getMainVideo(shot);
  if (!video) return () => {};
  if (!main) return showNote("The video of this shot is not ready yet.");
  if (mobile) {
    connectToMedia(main.videoUrl);
    connectToMedia(main.posterUrl);
    if (main.posterUrl) video.poster = main.posterUrl;
    else video.removeAttribute("poster");
    video.preload = "auto";
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("fetchpriority", "high");
    video.src = !main.posterUrl && !main.videoUrl.includes("#")
      ? main.videoUrl + "#t=0.001"
      : main.videoUrl;
  } else {
    video.src = main.videoUrl;
    if (main.posterUrl) video.poster = main.posterUrl;
  }
  video.closest(".reel")?.classList.toggle("reel--camera", !main.isCinematic);
  const removeAd = main.isCinematic ? playAdBefore(video, ownShotAdUrl(shot.shotId), earlyAd) : () => {};
  delete video.dataset.userPaused;
  const removeMainPlay = mobile ? setupMobileMainPlay(video) : () => {};
  if (isOnScreen(video) && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void video.play().catch(() => {});
  }
  return () => {
    removeAd();
    if (mobile) video.pause();
    removeMainPlay();
  };
}

export function ShotResultHydrator({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  useEffect(() => {
    if (variant === "m") return setupMobileShotControls();
  }, [variant]);

  useEffect(() => {
    const base = basePath(variant);
    const root = document.documentElement;
    const uid = getUserId();
    if (variant === "m") disableCoachNavigation();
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

    (variant === "m" ? getMobileShot(uid, shotId) : api.shots.get(uid, shotId))
      .then((loaded) => {
        if (cancelled) return;
        shot = loaded;
        setLoaded(true);
        try {
          sessionStorage.setItem("teeshot_shot_id", shotId);
        } catch {
          /* ignore */
        }
        if (variant === "m") {
          // Give the cinematic a head start before rendering the details below it.
          const cleanupVideo = showVideo(loaded, true, takeEarlyAd(uid, shotId));
          const cleanupScroll = setupMobileShotScroll();
          cleanUp = () => {
            cleanupVideo();
            cleanupScroll();
          };
          renderMobileHeader(loaded);
          const replay = shotIsOnGreen(loaded) ? getReplay3d(loaded) : null;
          const cleanupReplay = deferMobileReplay(replay);
          cleanUp = () => {
            cleanupVideo();
            cleanupScroll();
            cleanupReplay();
          };
        } else {
          showNumbers(loaded, variant);
        }
        showCoach(loaded, coachingPath(variant, shotId), variant);
        if (variant === "m") disableCoachNavigation();
        if (variant !== "m") cleanUp = showVideo(loaded);
      })
      .catch(() => {
        if (cancelled) return;
        setLoaded(true);
        cleanUp();
        cleanUp = showNote("Could not load this shot. Please try again.", { instead: true });
      })
      .finally(() => {
        if (!cancelled) root.classList.remove("teeshot-shot-pending");
      });

    return () => {
      cancelled = true;
      cleanUp();
      if (variant === "m") releaseMobileShot();
      shareButton?.removeEventListener("click", onShare);
      root.classList.remove("teeshot-shot-pending");
      setLoaded(false);
    };
  }, [variant, shotId]);

  return null;
}
