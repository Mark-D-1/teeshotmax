/** Fairway + page bridges — same API surface as teeshotai (teeshotApi). */

const CORE = [
  "/js/teeshot-next-ui-bridge.js",
  "/js/teeshot-ui-toast.js",
  "/js/fairway-api-client.js",
  "/js/fairway-storage.js",
  "/js/teeshot-auth-routes.js",
] as const;

const PAGE_SCRIPTS: Record<string, readonly string[]> = {
  login: ["/js/teeshot-static-auth.js", "/js/teeshot-static-profile.js"],
  "login-code": ["/js/teeshot-static-auth.js"],
  register: ["/js/teeshot-static-auth.js"],
  play: ["/js/teeshot-static-play.js", "/js/teeshot-static-profile.js"],
  checkout: [
    "/js/teeshot-static-checkout.js",
    "/js/fairway-stripe.js",
    "/js/teeshot-static-profile.js",
  ],
  "my-swings": [
    "/js/fairway-shot-media.js",
    "/js/teeshot-static-swings.js",
    "/js/teeshot-static-profile.js",
  ],
  "my-wins": [
    "/js/fairway-shot-media.js",
    "/js/teeshot-static-swings.js",
    "/js/teeshot-static-profile.js",
  ],
  "shot-result": ["/js/teeshot-static-profile.js"],
  coaching: [
    "/js/fairway-shot-media.js",
    "/js/teeshot-swing-sections.js",
    "/js/teeshot-static-coaching.js",
    "/js/teeshot-mobile-coaching.js",
    "/js/teeshot-static-shot-detail.js",
    "/js/teeshot-static-profile.js",
  ],
  leaderboard: ["/js/teeshot-thumb.js", "/js/teeshot-leaderboard.js", "/js/teeshot-static-profile.js"],
  "find-course": ["/js/teeshot-static-find-course.js"],
  support: ["/js/teeshot-static-support.js"],
  home: ["/js/teeshot-static-home.js"],
};

export function apiScriptUrls(pageId: string): string[] {
  const extra = PAGE_SCRIPTS[pageId] || ["/js/teeshot-static-profile.js"];
  return [...CORE, ...extra];
}

export function stripDemoOnlyScripts(inlineScripts: string[]): string[] {
  return inlineScripts
    .map((block) => {
      if (block.includes("this demo sends nothing")) {
        const idx = block.indexOf("\n(() => {\n  const $ = id");
        if (idx > -1) return block.slice(0, idx);
        return "";
      }
      if (block.includes("this design demo sends nothing")) {
        const idx = block.indexOf("\n(() => {\n  const $ = id");
        if (idx > -1) return block.slice(0, idx);
        return "";
      }
      if (block.includes("/* share */")) {
        const shareStart = block.indexOf("\n  /* share */");
        if (shareStart > -1) {
          const before = block.slice(0, shareStart);
          const menuStart = block.indexOf("\n  /* menu */", shareStart);
          if (menuStart > -1) return before + block.slice(menuStart);
          const afterClose = block.lastIndexOf("\n})();");
          if (afterClose > shareStart) {
            return before + block.slice(afterClose);
          }
          return before;
        }
      }
      if (block.includes("the 5 coaching steps and their cues")) {
        const idx = block.indexOf("\n(() => {\n  const $ = id");
        if (idx > -1) return block.slice(0, idx);
        const mobileIdx = block.indexOf("(() => {\n  const $ = id");
        if (mobileIdx > -1) {
          const menuIdx = block.indexOf("\n  /* menu */");
          if (menuIdx > -1) {
            return block.slice(0, mobileIdx) + block.slice(menuIdx);
          }
          return block.slice(0, mobileIdx);
        }
      }
      return block;
    })
    .filter((s) => s.trim().length > 0);
}