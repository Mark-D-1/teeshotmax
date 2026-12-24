/* Auto-generated */
export const title = "My Wins — TeeShot.ai";
export const description = "";
export const bodyClass = "tp-play-body";
export const section = "mobile";
export const pageId = "my-wins";
export const stylesheetHrefs = ["/shared/tp-play.css?v=11","/shared/teeshot-theme.css?v=13","/shared/tp-myswings.css?v=11"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [

];
export const inlineScripts: string[] = [
  `
(() => {
  const drawer = document.getElementById('drawer');
  const btn = document.getElementById('open-menu');
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; if (s === drawer && btn) btn.setAttribute('aria-expanded','false'); };
  btn.addEventListener('click', () => { btn.setAttribute('aria-expanded','true'); open(drawer); });
  drawer.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(drawer)));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open, .tp-sheet.open').forEach(close); });
})();
`,
];
