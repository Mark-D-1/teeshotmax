/**
 * Plays an ad before the cinematic video.
 *
 * The first time the cinematic starts, the backend is asked for an ad. That request also counts the watch, and the
 * backend (admin: Ads) decides from which watch ads show. No ad, a slow network or a broken ad: the cinematic plays.
 */
export type CinematicAd = {
  impressionId: string;
  mediaUrl: string;
  posterUrl?: string | null;
  advertiserName?: string | null;
  clickUrl?: string | null;
  skipAfterSeconds?: number | null;
};

const ASK_TIMEOUT_MS = 2500;
const START_TIMEOUT_MS = 6000;
const VIEWER_KEY = "teeshot_share_viewer_key";

export const ownShotAdUrl = (shotId: string) =>
  `/api/ads/pre-roll?placement=personal_cinematic&shotId=${encodeURIComponent(shotId)}`;

/** Null when this browser cannot remember a viewer: its watches cannot be counted, so it gets no ads. */
export function sharedShotAdUrl(shotId: string): string | null {
  try {
    let key = localStorage.getItem(VIEWER_KEY);
    if (!key) {
      key = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(VIEWER_KEY, key);
    }
    return `/api/public/shots/${encodeURIComponent(shotId)}/pre-roll?viewerKey=${encodeURIComponent(key)}`;
  } catch {
    return null;
  }
}

async function askForAd(url: string): Promise<CinematicAd | null> {
  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(ASK_TIMEOUT_MS) });
    if (res.status !== 200) return null;
    const ad = (await res.json())?.ad;
    return ad?.mediaUrl && ad?.impressionId ? ad : null;
  } catch {
    return null;
  }
}

function report(ad: CinematicAd, event: "started" | "completed" | "skipped" | "clicked") {
  void fetch(`/api/ads/impressions/${encodeURIComponent(ad.impressionId)}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event }),
    keepalive: true,
  }).catch(() => {});
}

export function isOnScreen(el: Element) {
  const r = el.getBoundingClientRect();
  const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  return r.height > 0 && seen / r.height >= 0.4;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

/** Shows the ad over the cinematic; `done` runs once, when it ends, is skipped or fails. Returns a cancel function. */
function showAd(ad: CinematicAd, frame: HTMLElement, done: () => void): () => void {
  const box = make("div", "cine-ad");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Advertisement");

  const video = make("video", "cine-ad__video");
  video.muted = true;
  video.playsInline = true;
  if (ad.posterUrl) video.poster = ad.posterUrl;
  video.src = ad.mediaUrl;

  const head = make("div", "cine-ad__head");
  head.append(make("span", "", "Advertisement"));
  if (ad.advertiserName) head.append(make("span", "cine-ad__name", ad.advertiserName));

  const foot = make("div", "cine-ad__foot");
  if (ad.clickUrl && /^https?:\/\//i.test(ad.clickUrl)) {
    const link = make("a", "cine-ad__btn cine-ad__btn--link", "Learn more");
    link.href = ad.clickUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.addEventListener("click", () => report(ad, "clicked"));
    foot.append(link);
  }
  const skip = make("button", "cine-ad__btn cine-ad__btn--skip");
  skip.type = "button";
  foot.append(skip);

  const wait = Number(ad.skipAfterSeconds) || 0;
  const countdown = () => {
    const left = Math.ceil(wait - video.currentTime);
    skip.disabled = left > 0;
    skip.textContent = left > 0 ? `Skip in ${left}s` : "Skip ad";
  };
  countdown();

  let closed = false;
  let started = false;
  const close = () => {
    if (closed) return false;
    closed = true;
    clearTimeout(startTimer);
    screen.disconnect();
    video.pause();
    video.removeAttribute("src");
    box.remove();
    return true;
  };
  const end = () => {
    if (close()) done();
  };
  const startTimer = setTimeout(() => {
    if (!started) end();
  }, START_TIMEOUT_MS);
  // an ad scrolled out of view waits, like the cinematic does
  const screen = new IntersectionObserver(
    (entries) => {
      if (entries.at(-1)?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    },
    { threshold: 0.4 },
  );

  video.addEventListener("playing", () => {
    if (started) return;
    started = true;
    clearTimeout(startTimer);
    report(ad, "started");
  });
  video.addEventListener("timeupdate", countdown);
  video.addEventListener("ended", () => {
    report(ad, "completed");
    end();
  });
  video.addEventListener("error", end);
  skip.addEventListener("click", () => {
    report(ad, "skipped");
    end();
  });

  box.append(video, head, foot);
  frame.append(box);
  screen.observe(box);
  return close;
}

/** Holds `video` back on its first start until the ad (if any) is over. Returns a function that removes it all. */
export function playAdBefore(video: HTMLVideoElement, adUrl: string | null, earlyAd?: Promise<CinematicAd | null>): () => void {
  const frame = video.parentElement;
  if (!adUrl || !frame) return () => {};
  let phase: "waiting" | "asking" | "ad" | "done" = "waiting";
  let cancelAd = () => {};

  const finish = () => {
    phase = "done";
    video.removeEventListener("play", onPlay);
    // if the browser wants a tap first, the video's own play button is there
    if (video.isConnected && isOnScreen(video)) void video.play().catch(() => {});
  };
  const onPlay = () => {
    video.pause();
    if (phase !== "waiting") return;
    phase = "asking";
    void (earlyAd ?? askForAd(adUrl)).then((ad) => {
      if (phase !== "asking") return;
      if (!ad) return finish();
      phase = "ad";
      const close = showAd(ad, frame, finish);
      cancelAd = () => void close();
    });
  };
  video.addEventListener("play", onPlay);

  return () => {
    phase = "done";
    video.removeEventListener("play", onPlay);
    cancelAd();
  };
}
