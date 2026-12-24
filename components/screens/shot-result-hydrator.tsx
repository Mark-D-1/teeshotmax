"use client";

import { useEffect } from "react";
import { api } from "@/lib/api";
import { coachingPath, basePath, type Section } from "@/lib/section-paths";
import {
  ballSpeedHtml,
  coachGateScore,
  formatResultMeta,
  holeChyLine,
  launchHtml,
  pinDisplayHtml,
  shotReelFromShot,
  totalDistHtml,
} from "@/lib/shot-result-view";
import { getUserId } from "@/lib/storage";

function setHtml(el: Element | null, html: string) {
  if (el) el.innerHTML = html;
}

function hide(el: Element | null) {
  if (el) (el as HTMLElement).hidden = true;
}

export function ShotResultHydrator({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const b = basePath(variant);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("teeshot-shot-pending");

    if (!shotId) {
      root.classList.remove("teeshot-shot-pending");
      return;
    }
    if (!shotId) {
      root.classList.remove("teeshot-shot-pending");
      return;
    }
    const uid = getUserId();
    if (!uid) {
      root.classList.remove("teeshot-shot-pending");
      return;
    }

    let cancelled = false;
    void api.shots
      .get(uid, shotId)
      .then((shot) => {
        if (cancelled) return;
        try {
          sessionStorage.setItem("teeshot_shot_id", shotId);
        } catch {
          /* ignore */
        }

        const chy = document.querySelector(".chy span:last-child");
        if (chy) chy.textContent = holeChyLine(shot);

        const meta = document.querySelector(".meta");
        if (meta) meta.textContent = formatResultMeta(shot);

        const pinB = document.querySelector(".stats .pin b.display");
        if (pinB) setHtml(pinB, pinDisplayHtml(shot));

        const trio = document.querySelectorAll(".stats .trio > div");
        const bs = ballSpeedHtml(shot);
        const td = totalDistHtml(shot);
        const la = launchHtml(shot);
        if (trio[0]) {
          if (bs) setHtml(trio[0].querySelector("b.display"), bs);
          else hide(trio[0]);
        }
        if (trio[1]) {
          if (td) setHtml(trio[1].querySelector("b.display"), td);
          else hide(trio[1]);
        }
        if (trio[2]) {
          if (la) setHtml(trio[2].querySelector("b.display"), la);
          else hide(trio[2]);
        }

        const reel = shotReelFromShot(shot);
        const rv = document.getElementById("rv") as HTMLVideoElement | null;
        if (rv && reel?.url) {
          rv.src = reel.url;
          if (reel.poster) rv.poster = reel.poster;
        }

        const score = coachGateScore(shot);
        const coachBtn = document.querySelector(".coach .btn-white, .coach a.btn");
        if (coachBtn instanceof HTMLAnchorElement) {
          coachBtn.href = coachingPath(variant, shotId);
        }
        if (score != null) {
          const title = document.getElementById("coach-title");
          if (title) title.textContent = `Your swing score: ${score}/100`;
          const ringB = document.querySelector(".coach .ring b");
          if (ringB) ringB.textContent = String(score);
        }

        const back = document.querySelector(".back");
        if (back instanceof HTMLAnchorElement) {
          back.href = `${b}/my-swings`;
        }

        const share = document.getElementById("share");
        if (share && !share.dataset.wired) {
          share.dataset.wired = "1";
          share.addEventListener("click", () => {
            void api.shots.share(uid, shotId).catch(() => {});
          });
        }
      })
      .catch(() => {
        const meta = document.querySelector(".meta");
        if (meta) meta.textContent = "Could not load this swing.";
      })
      .finally(() => {
        if (!cancelled) root.classList.remove("teeshot-shot-pending");
      });

    return () => {
      cancelled = true;
      root.classList.remove("teeshot-shot-pending");
    };
  }, [variant, shotId, b]);

  return null;
}