import { getUserId } from "@/lib/storage";

type NativeVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitRequestFullscreen?: () => void;
};
type NativeElement = HTMLElement & {
  webkitRequestFullscreen?: () => void;
};
type NativeDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
};

/** These controls are available as soon as React mounts, without waiting for legacy scripts. */
export function setupMobileShotControls(): () => void {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
    document.getElementById(id) as T | null;
  const doc = document as NativeDocument;
  let expanded: HTMLElement | null = null;


  const notify = (message: string) => {
    const toast = (window as { teeshotToast?: (m: string) => void }).teeshotToast;
    if (toast) {
      toast(message);
      return;
    }
    const el = $("toast");
    if (el) {
      el.textContent = message;
      el.classList.add("on");
      setTimeout(() => el.classList.remove("on"), 3200);
    }
  };

  const closeExpanded = () => {
    if (!expanded) return;
    expanded.classList.remove("hyb-expanded");
    expanded.querySelector(".hyb-expanded-close")?.remove();
    expanded = null;
  };

  const openExpanded = (video: NativeVideo) => {
    closeExpanded();
    // Move a fixed overlay to the body so transformed details cannot constrain it.
    const box = document.createElement("div");
    box.className = "hyb-expanded";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Full screen video");
    const parent = video.parentElement;
    const marker = document.createComment("video");
    if (!parent) return;
    parent.insertBefore(marker, video);
    box.appendChild(video);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hyb-expanded-close";
    close.textContent = "Close full screen";
    box.appendChild(close);
    document.body.appendChild(box);
    expanded = box;
    // Restore the original video before closing completes.
    restoreVideo = () => {
      if (marker.parentNode) marker.parentNode.replaceChild(video, marker);
      box.remove();
      expanded = null;
    };
    const wasPaused = video.paused;
    if (!wasPaused && video.getAttribute("src")) void video.play().catch(() => {});
  };

  let restoreVideo: (() => void) | null = null;
  const exitExpanded = () => {
    if (restoreVideo) {
      const restore = restoreVideo;
      restoreVideo = null;
      restore();
    } else closeExpanded();
  };

  const fullscreen = (video: NativeVideo | null, replay: boolean) => {
    if (!video) return;

    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      if (doc.exitFullscreen && doc.fullscreenElement) void doc.exitFullscreen().catch(() => {});
      else doc.webkitExitFullscreen?.();
      return;
    }
    if (expanded) {
      exitExpanded();
      return;
    }
    if (!video.getAttribute("src")) {
      notify("The video is still loading. Please try again in a moment.");
      return;
    }

    const native = () => {
      if (typeof video.webkitEnterFullscreen !== "function") {
        openExpanded(video);
        return;
      }
      try {
        video.webkitEnterFullscreen();
      } catch {
        if (video.readyState < 1) {
          // Native iPhone fullscreen requires metadata. Offer an immediate in-page view
          // because a delayed native call would lose the user's tap activation.
          try { video.load(); } catch { /* retain fallback */ }
        }
        openExpanded(video);
      }
    };

    const iphone = /iPhone|iPod/.test(navigator.userAgent);
    if (iphone && typeof video.webkitEnterFullscreen === "function") {
      native();
      return;
    }

    const target: NativeElement = replay && video.parentElement ? video.parentElement : video;
    try {
      if (typeof target.requestFullscreen === "function" && document.fullscreenEnabled !== false) {
        const result = target.requestFullscreen();
        if (result && typeof result.catch === "function") void result.catch(native);
        return;
      }
    } catch {
      native();
      return;
    }
    // Prefer the native video API over legacy prefixed APIs whenever it exists.
    if (typeof video.webkitEnterFullscreen === "function") {
      native();
      return;
    }
    try {
      if (typeof target.webkitRequestFullscreen === "function") {
        target.webkitRequestFullscreen();
        return;
      }
    } catch {
      /* use the in-page view */
    }
    openExpanded(video);
  };

  const toggle = (video: HTMLVideoElement | null, main: boolean) => {
    if (!video) return;
    const pause = !video.paused && !video.ended;
    if (main) video.dataset.userPaused = pause ? "1" : "0";
    if (pause) video.pause();
    else {
      if (video.ended) video.currentTime = 0;
      if (video.getAttribute("src")) void video.play().catch(() => {});
      else notify("The video is still loading. Please try again in a moment.");
    }
  };

  const seek = (track: HTMLElement, x: number) => {
    const video = $<HTMLVideoElement>(track.id === "rv-track" ? "rv" : "r3v");
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const r = track.getBoundingClientRect();
    if (!r.width) return;
    const fraction = Math.min(Math.max((x - r.left) / r.width, 0), 1);
    try {
      video.currentTime = fraction * video.duration;
      track.setAttribute("aria-valuenow", String(Math.round(fraction * 100)));
      const prefix = video.id === "rv" ? "rv" : "r3";
      const bar = $(prefix + "-bar"), thumb = $(prefix + "-thumb");
      if (bar) bar.style.width = fraction * 100 + "%";
      if (thumb) thumb.style.left = fraction * 100 + "%";
    } catch {
      notify("The video is still loading. Please try again in a moment.");
    }
  };

  const consume = (e: Event) => {
    e.preventDefault();
    e.stopImmediatePropagation();
  };

  const onClick = (e: MouseEvent) => {
    const node = e.target;
    const target = node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
    if (!target) return;

    if (target.closest(".hyb-expanded-close")) {
      consume(e);
      exitExpanded();
      return;
    }

    const back = target.closest(".hyb-topnav .vback");
    if (back) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      consume(e);
      if (getUserId()) {
        document.cookie = "teeshot_authed=1; path=/; SameSite=Lax; max-age=31536000";
      }
      document.querySelectorAll("video").forEach((v) => v.pause());
      document.body.style.overflow = "";
      window.location.assign("/m/my-swings");
      return;
    }

    const control = target.closest<HTMLElement>("#shot-menu,#rv-full,#r3-full,#rv-play,#r3-play,#rv-track,#r3-track,#r3-sound,#rv,#r3v");
    if (!control) return;
    consume(e);
    switch (control.id) {
      case "shot-menu": {
        const ev = new Event("teeshot:open-shot-menu", { cancelable: true });
        window.dispatchEvent(ev);
        if (!ev.defaultPrevented) $("ts-menu-btn")?.click();
        break;
      }
      case "rv-full":
        fullscreen($<NativeVideo>("rv"), false);
        break;
      case "r3-full":
        fullscreen($<NativeVideo>("r3v"), true);
        break;
      case "rv-play":
      case "rv":
        toggle($<HTMLVideoElement>("rv"), true);
        break;
      case "r3-play":
      case "r3v":
        toggle($<HTMLVideoElement>("r3v"), false);
        break;
      case "rv-track":
      case "r3-track":
        seek(control, e.clientX);
        break;
      case "r3-sound": {
        const v = $<HTMLVideoElement>("r3v");
        if (!v) break;
        v.muted = !v.muted;
        control.setAttribute("aria-label", v.muted ? "Turn sound on" : "Mute video");
        control.innerHTML = '<svg aria-hidden="true"><use href="#' + (v.muted ? "i-mute" : "i-sound") + '"/></svg>';
        break;
      }
    }
  };

  // Replay media must be attached before the window-level control runs.
  // The replay loader listens on its section; clicking an unloaded replay starts loading here.
  const prepareReplay = (e: Event) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t?.closest("#replay3d")) return;
    window.dispatchEvent(new Event("teeshot:load-replay"));
  };

  let dragging: { track: HTMLElement; id: number } | null = null;
  const onPointerDown = (e: PointerEvent) => {
    const t = e.target instanceof Element ? e.target.closest<HTMLElement>("#rv-track,#r3-track") : null;
    if (!t || e.button !== 0) return;
    dragging = { track: t, id: e.pointerId };
    try { t.setPointerCapture(e.pointerId); } catch { /* click still seeks */ }
  };
  const onPointerMove = (e: PointerEvent) => {
    if (dragging && dragging.id === e.pointerId) seek(dragging.track, e.clientX);
  };
  const onPointerEnd = () => { dragging = null; };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && expanded) {
      exitExpanded();
      return;
    }
    const t = e.target instanceof HTMLElement ? e.target : null;
    if (!t || (t.id !== "rv-track" && t.id !== "r3-track")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    consume(e);
    const v = $<HTMLVideoElement>(t.id === "rv-track" ? "rv" : "r3v");
    if (!v || !Number.isFinite(v.duration) || !v.duration) return;
    v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + (e.key === "ArrowRight" ? 2 : -2)));
  };
  const prepareKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " " || e.key.startsWith("Arrow")) prepareReplay(e);
  };

  const onPageShow = () => {
    document.body.style.overflow = document.getElementById("ts-menu") ? "hidden" : "";
  };

  window.addEventListener("click", prepareReplay, true);
  // Capture-phase listeners on the same object run in registration order.
  window.addEventListener("click", onClick, true);
  window.addEventListener("keydown", prepareKey, true);
  window.addEventListener("keydown", onKey, true);
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("pointermove", onPointerMove);
  document.addEventListener("pointerup", onPointerEnd);
  document.addEventListener("pointercancel", onPointerEnd);
  window.addEventListener("pageshow", onPageShow);

  return () => {

    exitExpanded();
    window.removeEventListener("click", prepareReplay, true);
    window.removeEventListener("click", onClick, true);
    window.removeEventListener("keydown", prepareKey, true);
    window.removeEventListener("keydown", onKey, true);
    document.removeEventListener("pointerdown", onPointerDown);
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerEnd);
    document.removeEventListener("pointercancel", onPointerEnd);
    window.removeEventListener("pageshow", onPageShow);
  };
}
