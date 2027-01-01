export function deferMobileReplay(
  replay: { videoUrl: string; posterUrl: string | null } | null,
): () => void {
  const section = document.getElementById("replay3d");
  const video = document.getElementById("r3v") as HTMLVideoElement | null;
  const main = document.getElementById("rv") as HTMLVideoElement | null;
  if (!section || !video) return () => {};

  video.preload = "none";
  video.removeAttribute("src");
  video.removeAttribute("poster");
  video.load();
  if (!replay) return () => {};

  let loaded = false;
  let observer: IntersectionObserver | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let near = false;

  const load = () => {
    if (loaded) return;
    loaded = true;
    cleanupListeners();
    video.preload = "metadata";
    video.setAttribute("fetchpriority", "low");
    if (replay.posterUrl) video.poster = replay.posterUrl;
    video.src = replay.posterUrl || replay.videoUrl.includes("#")
      ? replay.videoUrl
      : replay.videoUrl + "#t=0.001";
  };

  const consider = () => {
    if (!near) return;
    if (window.scrollY > 20) load();
  };
  let posterTimer: ReturnType<typeof setTimeout> | undefined;
  const preparePoster = () => {
    if (loaded || posterTimer || !replay.posterUrl) return;
    posterTimer = setTimeout(() => {
      posterTimer = undefined;
      if (!loaded && replay.posterUrl) video.poster = replay.posterUrl;
    }, 1200);
  };
  const onScroll = () => {
    if (loaded || window.scrollY <= 20) return;
    if (near || (main && main.readyState >= 3)) load();
  };

  const onPlay = (e: Event) => {
    if (!loaded && (e.target === video || !video.getAttribute("src"))) load();
  };
  const onIntent = () => load();
  window.addEventListener("teeshot:load-replay", onIntent);

  function cleanupListeners() {
    window.removeEventListener("teeshot:load-replay", onIntent);
    observer?.disconnect();
    clearTimeout(timer);
    clearTimeout(posterTimer);
    main?.removeEventListener("canplay", preparePoster);
    main?.removeEventListener("playing", preparePoster);
    window.removeEventListener("scroll", onScroll);
    section!.removeEventListener("pointerdown", onIntent, true);
    section!.removeEventListener("click", onIntent, true);
    section!.removeEventListener("keydown", onIntent, true);
    section!.removeEventListener("focusin", onIntent);
    video!.removeEventListener("play", onPlay);
    main?.removeEventListener("canplay", consider);
    main?.removeEventListener("error", consider);
    window.removeEventListener("scroll", consider);
  }

  section.addEventListener("pointerdown", onIntent, true);
  section.addEventListener("click", onIntent, true);
  section.addEventListener("keydown", onIntent, true);
  section.addEventListener("focusin", onIntent);
  video.addEventListener("play", onPlay);
  main?.addEventListener("canplay", consider);
  main?.addEventListener("error", consider);
  window.addEventListener("scroll", onScroll, { passive: true });
  main?.addEventListener("canplay", preparePoster);
  main?.addEventListener("playing", preparePoster);
  if (main && main.readyState >= 3) preparePoster();

  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver((entries) => {
      near = entries.some((entry) => entry.isIntersecting);
      consider();
      if (near && !loaded && !timer) {
        // Fallback for browsers that suspend autoplay or never fire media readiness events.
        timer = setTimeout(() => {
          timer = undefined;
          if (near) load();
        }, 6000);
      }
    }, { rootMargin: "0px 0px -20px 0px" });
    observer.observe(section);
  } else {
    near = true;
    consider();
    timer = setTimeout(load, 6000);
  }

  return () => {
    cleanupListeners();
    video.pause();
    video.removeAttribute("src");
    video.removeAttribute("poster");
    video.load();
  };
}
