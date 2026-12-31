/** Scroll-linked visual changes only: document height and scroll position stay unchanged. */
export function setupMobileShotScroll(): () => void {
  const hero = document.getElementById("shot-hero");
  const peek = document.getElementById("shot-peek");
  const details = document.getElementById("shot-data");
  const head = document.getElementById("shot-head");
  const nav = document.querySelector<HTMLElement>(".hyb-topnav");
  const back = nav?.querySelector<HTMLElement>(".vback");
  if (!hero || !peek || !details || !head || !nav) return () => {};

  const controls = Array.from(peek.querySelectorAll<HTMLElement>(".hyb-handle, .hyb-cue"));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let lastProgress = -1;
  let lastNav = -1;
  let heroTop = 0;
  let heroHeight = 0;
  let peekHeight = 0;
  let headOffset = 0;
  let clearance = 68;

  const clamp = (n: number) => Math.max(0, Math.min(1, n));

  const measure = () => {
    const y = window.scrollY;
    heroTop = hero.getBoundingClientRect().top + y;
    heroHeight = hero.offsetHeight;
    peekHeight = peek.offsetHeight;
    headOffset =
      (parseFloat(getComputedStyle(details).paddingTop) || 0) +
      (parseFloat(getComputedStyle(head).paddingTop) || 0);
    if (back) clearance = (parseFloat(getComputedStyle(back).top) || 12) + back.offsetHeight + 12;
  };

  const render = () => {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    let t = clamp(y / 120);
    if (calm) t = y > 0 ? 1 : 0;
    const progress = t * t * (3 - 2 * t);
    const headTop = heroTop + heroHeight - peekHeight * progress + headOffset - y;
    const navProgress = details.hidden || hero.hidden
      ? 0
      : clamp((clearance + 100 - headTop) / 100);

    const previousProgress = lastProgress;
    if (progress !== lastProgress) {
      lastProgress = progress;
      details.style.transform = progress ? "translate3d(0," + (-peekHeight * progress).toFixed(2) + "px,0)" : "";
      const fade = clamp(1 - y / 70);
      for (const control of controls) {
        control.style.opacity = fade < 1 ? fade.toFixed(3) : "";
        control.style.transform = fade < 1 ? "translate3d(0," + (-8 * (1 - fade)).toFixed(2) + "px,0)" : "";
      }
      peek.style.pointerEvents = fade === 0 ? "none" : "";
      if (fade === 0) peek.setAttribute("aria-hidden", "true");
      else peek.removeAttribute("aria-hidden");
      for (const control of controls) {
        if (fade === 0) control.tabIndex = -1;
        else control.removeAttribute("tabindex");
      }
    }
    if (progress !== previousProgress || navProgress !== lastNav) {
      // Flatten the sheet's corners near the top so the video above it cannot show through.
      const radius = progress > 0 ? 20 * (1 - navProgress) : 0;
      details.style.borderRadius = radius.toFixed(1) + "px " + radius.toFixed(1) + "px 0 0";
    }
    if (navProgress !== lastNav) {
      lastNav = navProgress;
      nav.style.setProperty("--hyb-nav-bg", navProgress.toFixed(3));
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const resize = () => {
    measure();
    lastProgress = -1;
    schedule();
  };

  const click = (e: MouseEvent) => {
    const target = e.target;
    if (!(target instanceof Element) || !target.closest("#shot-peek [data-hyb-scroll]")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (details.hidden) return;
    measure();
    const top = heroTop + heroHeight - peekHeight + headOffset - clearance;
    window.scrollTo({ top: Math.max(0, top), behavior: calm ? "auto" : "smooth" });
  };

  measure();
  render();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pageshow", resize);
  document.addEventListener("click", click, true);
  const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  observer?.observe(hero);
  observer?.observe(peek);

  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pageshow", resize);
    document.removeEventListener("click", click, true);
    details.style.removeProperty("transform");
    details.style.removeProperty("border-radius");
    nav.style.removeProperty("--hyb-nav-bg");
    peek.style.removeProperty("pointer-events");
    peek.removeAttribute("aria-hidden");
    for (const control of controls) {
      control.style.removeProperty("opacity");
      control.style.removeProperty("transform");
      control.removeAttribute("tabindex");
    }
  };
}
