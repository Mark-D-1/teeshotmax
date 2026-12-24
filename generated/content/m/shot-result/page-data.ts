/* Auto-generated */
export const title = "TeeShot.ai · Shot Result";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "shot-result";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --turf:#FFE14D; --flag:#FFE14D;
  --white:#FFFFFF; --sage:#B5CBBC; --muted:#8FA897;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px; --tabs-h:62px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.chy{display:inline-flex;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:8px var(--pad) calc(var(--tabs-h) + 30px + env(safe-area-inset-bottom))}
.topbar{display:flex;align-items:center;justify-content:space-between}
.back{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 10px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage)}
.back svg{width:20px;height:20px}
h1.display{margin-top:12px;font-size:clamp(3rem,15vw,4rem)}
.meta{margin:8px 0 0;color:var(--sage);font-size:.9375rem}

/* reel */
.reel{position:relative;margin:16px auto 0;aspect-ratio:9/16;max-height:74svh;border-radius:18px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line);box-shadow:0 24px 50px rgba(0,0,0,.45)}
.reel video{width:100%;height:100%;object-fit:cover}
.vbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:8px;padding:30px 10px 10px;background:linear-gradient(180deg,transparent,rgba(7,26,15,.85))}
.vbtn{flex:none;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center}
.vbtn svg{width:17px;height:17px}
.track{position:relative;flex:1;height:22px;display:flex;align-items:center;cursor:pointer}
.track span{position:relative;display:block;width:100%;height:5px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden}
.track i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--turf);color:var(--pine)}

/* stats */
.stats{margin-top:14px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line);overflow:hidden}
.pin{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:16px 16px 14px;border-bottom:1px solid var(--line)}
.pin small,.trio small{display:block;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.pin b{display:block;margin-top:8px;font-size:4rem}
.pin b span{font-size:1.75rem;color:var(--sage)}
.pin .flag{flex:none;width:52px;height:52px;border-radius:12px;background:var(--fairway);display:grid;place-items:center}
.pin .flag svg{width:26px;height:26px}
.trio{display:grid;grid-template-columns:repeat(3,1fr)}
.trio div{padding:12px 12px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.trio div + div{border-left:1px solid var(--line)}
.trio small{color:var(--muted);font-size:.625rem}
.trio b{font-size:1.75rem}
.trio b span{font-size:1rem;color:var(--sage)}

/* cards */
.rank{display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;margin-top:12px;padding:14px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.rank .ic{width:48px;height:48px;border-radius:12px;background:rgba(255,225,77,.14);display:grid;place-items:center;color:var(--flag)}
.rank .ic svg{width:24px;height:24px}
.rank b{display:block;font-weight:800;font-size:1.0625rem}
.rank small{display:block;color:var(--sage);font-size:.875rem;line-height:1.35}
.place{text-align:right}
.place strong{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:.9}
.place span{display:block;font-size:.75rem;font-weight:700;color:var(--muted)}
.coach{position:relative;margin-top:12px;padding:16px 16px 16px 26px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.coach::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.coach-top{display:flex;align-items:center;gap:14px}
.ring{position:relative;flex:none;width:64px;height:64px}
.ring svg{width:64px;height:64px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.875rem;line-height:1}
.coach-top small{display:block;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.coach-top strong{display:block;margin-top:4px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.75rem;line-height:.95;text-transform:uppercase}
.coach p{margin:12px 0 0;color:var(--sage);font-size:.9375rem}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;padding:0 18px;border-radius:12px;font-weight:800;font-size:1rem}
.btn svg{width:18px;height:18px}
.btn-white{margin-top:14px;background:var(--white);color:var(--pine)}
.btn-red{margin-top:16px;height:56px;font-size:1.0625rem;background:var(--flag);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}

/* toast */
.toast{position:fixed;z-index:80;left:50%;bottom:calc(var(--tabs-h) + 24px);transform:translate(-50%,20px);padding:12px 16px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translate(-50%,0)}

/* tabs */
.tabs{position:fixed;z-index:31;left:50%;transform:translateX(-50%);bottom:0;width:min(var(--app),100%);height:calc(var(--tabs-h) + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);display:grid;grid-template-columns:repeat(3,1fr);background:var(--pine-deep);border-top:1px solid rgba(255,255,255,.08)}
.tabs a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:700 .75rem/1 var(--body);color:var(--muted)}
.tabs svg{width:22px;height:22px}
.tabs a[aria-current="page"]{color:var(--white)}
.tabs a[aria-current="page"] svg{color:var(--turf)}

/* drawer */
.sheet{position:fixed;inset:0;z-index:60;display:none}
.sheet.open{display:block}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.7)}
.drawer .panel{position:absolute;right:max(0px,calc((100vw - var(--app)) / 2));top:0;bottom:0;width:min(320px,86vw);background:var(--pine-2);padding:16px 20px;box-shadow:-20px 0 50px rgba(0,0,0,.5);overflow-y:auto}
.drawer .top{display:flex;justify-content:flex-end;margin-bottom:4px}
.who{display:flex;align-items:center;gap:12px;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.av{width:44px;height:44px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-weight:800;font-size:1.125rem}
.who small{display:block;color:var(--sage);font-size:.8125rem}
.drawer nav a{display:block;padding:14px 0;font-weight:600;font-size:1.0625rem;border-bottom:1px solid rgba(255,255,255,.07)}
.drawer nav a[aria-current="page"]{color:var(--turf);font-weight:800}
.drawer nav a.out{color:var(--sage)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v = $('rv'), play = $('rv-play'), snd = $('rv-sound');
  let userPaused = calm;
  const ico = (b, id, label) => { b.innerHTML = \`<svg aria-hidden="true"><use href="#\${id}"/></svg>\`; b.setAttribute('aria-label', label); };
  const sync = () => ico(play, v.paused ? 'i-tri' : 'i-pause', v.paused ? 'Play video' : 'Pause video');
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  play.addEventListener('click', () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } });
  v.addEventListener('click', () => play.click());
  snd.addEventListener('click', () => { v.muted = !v.muted; ico(snd, v.muted ? 'i-mute' : 'i-sound', v.muted ? 'Turn sound on' : 'Turn sound off'); if (!v.muted && v.paused) { userPaused = false; v.play().catch(() => {}); } });
  $('rv-full').addEventListener('click', () => { const f = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen; if (f) f.call(v); });
  /* progress + seek */
  const track = $('rv-track');
  v.addEventListener('timeupdate', () => { if (!v.duration) return; const p = v.currentTime / v.duration * 100; $('rv-bar').style.width = p + '%'; track.setAttribute('aria-valuenow', Math.round(p)); });
  const seekTo = x => { const r = track.getBoundingClientRect(); if (v.duration) v.currentTime = Math.min(Math.max((x - r.left) / r.width, 0), 1) * v.duration; };
  track.addEventListener('click', e => seekTo(e.clientX));
  track.addEventListener('keydown', e => { if (!v.duration) return; const d = e.key === 'ArrowRight' ? 2 : e.key === 'ArrowLeft' ? -2 : 0; if (d) { v.currentTime = Math.min(Math.max(v.currentTime + d, 0), v.duration); e.preventDefault(); } });
  /* plays (muted) while on screen */
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !userPaused) v.play().catch(() => {}); else if (!e.isIntersecting && !v.paused) v.pause(); }), {threshold: .4}).observe(v);

  /* share */
  let tt;
  const toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };
  $('share').addEventListener('click', async () => {
    const data = {title: 'My TeeShot.ai shot', text: 'My tee shot on Hole 5 at Glen Eagle: 22.8 ft from the pin.', url: location.href};
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(data.url); toast('Link copied'); } catch (e) { toast('Could not share. Copy the link from your browser.'); }
  });

  /* menu */
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  $('drawer').querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close($('drawer'))));
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('drawer').classList.contains('open')) close($('drawer')); });
  $('open-menu').addEventListener('click', () => open($('drawer')));
})();
`,
];
