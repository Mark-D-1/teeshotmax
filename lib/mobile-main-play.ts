/** Makes the main video's play/pause control work before the delayed page scripts load. */
export function setupMobileMainPlay(video: HTMLVideoElement): () => void {
  const button = document.getElementById("rv-play");
  if (!button) return () => {};

  let last: boolean | null = null;
  const sync = () => {
    const playing = !video.paused && !video.ended;
    if (last === playing && button.querySelector("use")?.getAttribute("href") === (playing ? "#i-pause" : "#i-tri")) return;
    last = playing;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", playing ? "#i-pause" : "#i-tri");
    svg.appendChild(use);
    button.replaceChildren(svg);
    button.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  };

  // Capture only until the legacy handler is attached, which preserves tap-to-toggle on the video.
  const ready = () => button.dataset.legacyPlayReady === "1";
  const earlyClick = (e: MouseEvent) => {
    if (ready()) return;
    e.stopPropagation();
    const pause = !video.paused && !video.ended;
    video.dataset.userPaused = pause ? "1" : "0";
    if (pause) video.pause();
    else {
      if (video.ended) video.currentTime = 0;
      if (video.getAttribute("src")) void video.play().catch(() => {});
    }
    sync();
  };

  const events = ["play", "playing", "pause", "ended", "emptied", "loadedmetadata"];
  events.forEach((event) => video.addEventListener(event, sync));
  button.addEventListener("click", earlyClick, true);
  sync();

  return () => {
    events.forEach((event) => video.removeEventListener(event, sync));
    button.removeEventListener("click", earlyClick, true);
  };
}
