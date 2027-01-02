/* Auto-generated */
export const title = "TeeShot.ai · Shot Result";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "shot-result";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=14"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=16"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#062314; --pine-2:#0C3320; --pine-3:#12351F; --pine-deep:#062314; --line:#1E4A30;
  --fairway:#0B6B2F; --turf:#F5D442; --flag:#F5D442;
  --white:#FFFFFF; --sage:#D3E3D6; --muted:#9DB8A5;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:1.02;word-spacing:.15em;margin:0}
.red-word{color:var(--turf)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 12px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}

main{position:relative;padding:0 var(--pad) calc(32px + env(safe-area-inset-bottom))}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;height:48px}
.back{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 8px 0 0;font-weight:800;font-size:.9375rem;color:var(--white);white-space:nowrap;flex:none}
.back svg{width:18px;height:18px}
.eyebrow-pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;background:var(--pine-2);border:1px solid var(--line);font:800 11.5px/1 var(--body);letter-spacing:.03em;text-transform:uppercase;color:var(--white);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:68%}
.eyebrow-pill .dot{width:6px;height:6px;border-radius:50%;background:var(--flag);flex:none}

.titlerow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:4px}
h1.display{margin:0;font-size:32px;line-height:1.04}
.sharebtn{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;min-width:94px;padding:0 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--pine-2);color:var(--white);font:700 14px/1 var(--body);cursor:pointer;white-space:nowrap}
.sharebtn svg{width:18px;height:18px;flex:none}
.sharebtn:disabled{opacity:.7;cursor:progress}
.meta{margin:4px 0 0;color:var(--sage);font-size:14px;font-weight:500}

/* full-bleed reel */
.reel{position:relative;margin:12px calc(var(--pad) * -1) 0;width:calc(100% + var(--pad) * 2);max-width:none;height:560px;max-height:68svh;border-radius:0;overflow:hidden;background:#000}
.reel video{width:100%;height:100%;object-fit:cover;object-position:center 42%}
.vbar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:rgba(4,18,10,.82);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(8px)}
.vbtn{flex:none;width:40px;height:40px;border-radius:50%;background:rgba(4,18,11,.82);border:1px solid rgba(255,255,255,.45);color:#fff;display:grid;place-items:center}
.vbtn svg{width:17px;height:17px}
.track{position:relative;flex:1;height:22px;display:flex;align-items:center;cursor:pointer}
.track span{position:relative;display:block;width:100%;height:5px;border-radius:3px;background:rgba(255,255,255,.35);overflow:hidden}
.track i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--turf)}

/* shot data compact */
.sec-h{margin-top:28px;font-size:24px;line-height:1.05}
.stats{margin-top:10px;padding:14px 16px 12px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.pin{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.pin small{display:block;font:800 12px/1.2 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.pin b{display:block;margin-top:4px;font-size:36px;line-height:1.02}
.pin b span{font-size:20px;color:var(--sage);font-weight:800}
.pin .flag{flex:none;width:44px;height:44px;border-radius:12px;background:rgba(245,212,66,.12);color:var(--flag);display:grid;place-items:center}
.pin .flag svg{width:22px;height:22px}
.trio{display:grid;grid-template-columns:0.9fr 1.2fr 1.05fr;padding-top:12px}
.trio > div{padding:0 10px;min-width:0}
.trio > div:first-child{padding-left:0}
.trio > div + div{border-left:1px solid var(--line)}
.trio small{display:block;font:800 11px/1.2 var(--body);letter-spacing:.02em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.trio b{display:block;margin-top:4px;font-size:20px;line-height:1.05;color:var(--sage)}
.trio b span{font-size:13px;color:var(--muted)}
.nm-note{margin:8px 0 0;font-size:12.5px;color:var(--muted);font-weight:600}

/* distinct AI coaching callout */
.coach{display:flex;align-items:center;gap:14px;margin-top:14px;padding:16px;border-radius:18px;background:#0F3D24;border:1.5px solid #F5D442;color:#FFFFFF;text-decoration:none}
.coach-top{display:flex;align-items:center;gap:14px;flex:1;min-width:0}
.ring{position:relative;flex:none;width:60px;height:60px}
.ring svg{width:60px;height:60px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:24px;line-height:1;color:#F5D442}
.coach-info{flex:1;min-width:0}
.coach-top small{display:block;font:800 11.5px/1.25 var(--body);letter-spacing:.06em;text-transform:uppercase;color:#F5D442}
.coach-top strong{display:block;margin-top:3px;font:800 17px/1.2 var(--body);color:#FFFFFF}
.coach-sub{margin:3px 0 0;color:#D3E3D6;font-size:13px;line-height:1.35}
.coach-go{flex:none;width:44px;height:44px;border-radius:12px;background:#F5D442;color:#062314;display:grid;place-items:center}
.coach-go svg{width:20px;height:20px}

.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:54px;padding:0 18px;border-radius:14px;font-weight:800;font-size:16px}
.btn svg{width:18px;height:18px}
.btn-red{margin-top:16px;background:var(--flag);color:#062314}

.shot-note{margin:16px 0;padding:16px;border-radius:14px;background:var(--pine-2);border:1px solid var(--line);color:var(--sage);font-size:15px}
.shot-note a{color:var(--flag);font-weight:800;text-decoration:underline}

/* toast */
.toast{position:fixed;z-index:80;left:50%;bottom:24px;transform:translate(-50%,20px);padding:12px 16px;border-radius:10px;background:var(--white);color:#062314;font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}

/* ===== Option B: Immersive Cinema First ===== */
.app.optb .head{display:none!important}
.app.optb main{padding:0 0 calc(28px + env(safe-area-inset-bottom))}
.app.optb .reel{
  position:relative;margin:0;width:100%;max-width:none;height:auto;max-height:none;
  aspect-ratio:9/16;border-radius:0;overflow:hidden;background:#000;
}
.app.optb .reel video,
.app.optb .reel.reel--camera video{
  position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;
}
.app.optb .reel.reel--camera{aspect-ratio:9/16;height:auto}
.vback,.vmenu{
  position:absolute;top:12px;width:44px;height:44px;border-radius:50%;
  display:grid;place-items:center;background:rgba(4,18,10,.72);
  border:1px solid rgba(255,255,255,.28);color:#fff;z-index:4;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:0;
}
.vback{left:12px}
.vmenu{right:12px}
.vback svg,.vmenu svg{width:22px;height:22px}
.app.optb .vbar{
  left:12px;right:12px;bottom:12px;display:flex;flex-direction:column;align-items:stretch;gap:0;
  padding:8px 8px 6px;border-radius:16px;background:rgba(4,18,10,.82);
  border:1px solid rgba(255,255,255,.22);color:#fff;
}
.app.optb .seek{display:flex;align-items:center;gap:10px;height:28px;padding:0 6px}
.app.optb .vtime{font-size:12px;font-weight:700;color:#fff;letter-spacing:.01em;white-space:nowrap;font-variant-numeric:tabular-nums}
.app.optb .track{position:relative;flex:1;height:22px;display:flex;align-items:center;cursor:pointer}
.app.optb .track span{position:relative;display:block;width:100%;height:6px;border-radius:3px;background:rgba(255,255,255,.38);overflow:visible}
.app.optb .track i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:3px;background:#FFE14D}
.app.optb .track b.thumb{position:absolute;top:50%;left:0;width:16px;height:16px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);box-shadow:0 0 0 2px rgba(4,18,10,.6);pointer-events:none}
.app.optb .crow{display:flex;align-items:center;justify-content:space-between;margin-top:4px}
.app.optb .cgrp{display:flex;gap:2px}
.app.optb .vbtn{width:44px;height:44px;border-radius:12px;border:0;background:transparent;color:#fff}
.app.optb .vbtn svg{width:20px;height:20px}
.app.optb #rv-play{background:#fff;color:#0E2418;border-radius:50%}
.app.optb .sheet{
  position:relative;z-index:2;margin-top:0;border-radius:20px 20px 0 0;
  background:#0C3320;box-shadow:0 -1px 0 #1E4A30;padding:16px 0 0;
}
.app.optb .sheet-top{padding:0 16px}
.app.optb .eyebrow-pill{
  display:inline-flex;align-items:center;gap:6px;height:26px;margin-top:0;padding:0 12px;
  border-radius:999px;background:#0C3320;border:1px solid #1E4A30;
  font:800 12px/1 var(--body);letter-spacing:.06em;text-transform:uppercase;color:#fff;max-width:100%;
}
.app.optb .eyebrow-pill .dot{width:7px;height:7px;background:#F5D442}
.app.optb .titlerow{margin-top:10px;padding:0 16px}
.app.optb h1.display{font-size:32px;line-height:1.04}
.app.optb .sharebtn{
  width:44px;height:44px;min-width:44px;padding:0;border-radius:12px;
  border:1.5px solid #33663F;background:#062314;color:#fff;
}
.app.optb .sharebtn svg{width:20px;height:20px}
.app.optb .meta{
  display:flex;flex-wrap:wrap;align-items:center;gap:6px;
  margin:6px 16px 0;font-size:14px;font-weight:600;letter-spacing:0;text-transform:none;color:#D3E3D6;
}
.app.optb .meta .course{color:#fff;font-weight:700}
.app.optb .meta .sep{color:#B3C9B8}
.app.optb .sec-h{margin:18px 16px 0;font-size:24px}
.app.optb .stats{margin:10px 16px 0;background:#0C3320}
.app.optb .coach{margin:14px 16px 0}
.app.optb .btn-red{margin:16px 16px 0;width:calc(100% - 32px)}
.app.optb .shot-note{margin:16px}
html[data-theme="light"] .app.optb .sheet{background:#fff;box-shadow:0 -1px 0 #DCE4DE}
html[data-theme="light"] .app.optb .eyebrow-pill{background:#fff!important;border-color:#DCE4DE!important;color:#0E2418!important}
html[data-theme="light"] .app.optb .eyebrow-pill .dot{background:#0B6B2F!important}
html[data-theme="light"] .app.optb .sharebtn{background:#F4F7F5!important;border-color:#B9C8BE!important;color:#0E2418!important}
html[data-theme="light"] .app.optb .stats{background:#F4F7F5!important;border-color:#DCE4DE}
html[data-theme="light"] .app.optb .meta{color:#3B5145}
html[data-theme="light"] .app.optb .meta .course{color:#0E2418}
html[data-theme="light"] .app.optb{background:#F4F7F5}

/* Option B loading: video stage from y=0, sheet below */
.optb-skel{display:flex;flex-direction:column;margin:0;gap:0}
.optb-skel[hidden]{display:none!important}
.optb-skel-video{
  position:relative;width:100%;aspect-ratio:9/16;overflow:hidden;background:#000;
}
.optb-skel-video .ts-skel-bleed{
  position:absolute;inset:0;margin:0;width:100%;height:100%;max-height:none;
}
.optb-skel-video .vback,.optb-skel-video .vmenu{pointer-events:none}
.optb-skel-sheet{padding:16px 16px 8px;display:flex;flex-direction:column;gap:10px}
.optb-skel-sheet .ts-skel-titlerow{margin-top:2px}


#shot-skel:not([hidden]) ~ #shot-hero{display:none!important}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v = $('rv'), play = $('rv-play'), sound = $('rv-sound'), full = $('rv-full'), bar = $('rv-bar'), track = $('rv-track');
  if (!v || !play) return;
  let userPaused = v.dataset.userPaused ? v.dataset.userPaused === '1' : calm;
  const sync = () => {
    const p = !v.paused && !v.ended;
    play.setAttribute('aria-label', p ? 'Pause video' : 'Play video');
    play.innerHTML = '<svg aria-hidden="true"><use href="#' + (p ? 'i-pause' : 'i-tri') + '"/></svg>';
  };
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  v.addEventListener('playing', sync); v.addEventListener('ended', sync); v.addEventListener('emptied', sync);
  v.addEventListener('timeupdate', () => {
    if (!v.duration) return;
    const p = (v.currentTime / v.duration) * 100;
    const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
    const cur = $('rv-cur'), dur = $('rv-dur'); if (cur) cur.textContent = fmt(v.currentTime); if (dur) dur.textContent = fmt(v.duration);
    bar.style.width = p + '%';
    const thumb = $('rv-thumb'); if (thumb) thumb.style.left = p + '%';
    track.setAttribute('aria-valuenow', Math.round(p));
  });
  play.dataset.legacyPlayReady = '1';
  play.addEventListener('click', e => { e.stopPropagation(); const paused = !v.paused && !v.ended; userPaused = paused; v.dataset.userPaused = paused ? '1' : '0'; if (paused) { v.pause(); } else { if (v.ended) v.currentTime = 0; if (v.getAttribute('src')) v.play().catch(() => {}); } sync(); });
  v.addEventListener('click', () => play.click());
  sound.addEventListener('click', () => {
    v.muted = !v.muted;
    sound.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Mute video');
    sound.innerHTML = '<svg aria-hidden="true"><use href="#' + (v.muted ? 'i-mute' : 'i-sound') + '"/></svg>';
  });
  full.addEventListener('click', () => { const f = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen; if (f) f.call(v); });
  const seekTo = x => { const r = track.getBoundingClientRect(); if (v.duration) v.currentTime = Math.min(Math.max((x - r.left) / r.width, 0), 1) * v.duration; };
  track.addEventListener('click', e => seekTo(e.clientX));
  track.addEventListener('keydown', e => { if (!v.duration) return; const d = e.key === 'ArrowRight' ? 2 : e.key === 'ArrowLeft' ? -2 : 0; if (d) { v.currentTime = Math.min(Math.max(v.currentTime + d, 0), v.duration); e.preventDefault(); } });
  new IntersectionObserver(es => es.forEach(e => { if (v.dataset.userPaused) userPaused = v.dataset.userPaused === '1'; if (e.isIntersecting && !userPaused) v.play().catch(() => {}); else if (!e.isIntersecting && !v.paused) v.pause(); }), {threshold: .4}).observe(v);
  sync();
})();
`,
  `
(() => {
  const btn = document.getElementById('shot-menu');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const menu = document.getElementById('ts-menu-btn');
    if (menu) menu.click();
  });
})();
`,
  `
(() => {
  document.querySelectorAll('[data-hyb-scroll]').forEach(b => b.addEventListener('click', () => {
    const d = document.getElementById('shot-data');
    if (d && !d.hidden) d.scrollIntoView({behavior: 'smooth', block: 'start'});
  }));
  const $ = id => document.getElementById(id);
  const v = $('r3v'); if (!v) return;
  const play = $('r3-play'), sound = $('r3-sound'), full = $('r3-full'), bar = $('r3-bar'), track = $('r3-track'), thumb = $('r3-thumb');
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
  const sync = () => {
    const p = !v.paused;
    play.setAttribute('aria-label', p ? 'Pause 3D replay' : 'Play 3D replay');
    play.innerHTML = '<svg aria-hidden="true"><use href="#' + (p ? 'i-pause' : 'i-tri') + '"/></svg>';
  };
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  v.addEventListener('timeupdate', () => {
    if (!v.duration || !v.isConnected) return;
    const p = (v.currentTime / v.duration) * 100;
    $('r3-cur').textContent = fmt(v.currentTime); $('r3-dur').textContent = fmt(v.duration);
    bar.style.width = p + '%'; thumb.style.left = p + '%';
    track.setAttribute('aria-valuenow', Math.round(p));
  });
  v.addEventListener('loadedmetadata', () => { $('r3-dur').textContent = fmt(v.duration); });
  const toggle = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
  play.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  sound.addEventListener('click', () => {
    v.muted = !v.muted;
    sound.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Mute 3D replay');
    sound.innerHTML = '<svg aria-hidden="true"><use href="#' + (v.muted ? 'i-mute' : 'i-sound') + '"/></svg>';
  });
  full.addEventListener('click', () => {
    const stage = v.parentElement;
    if (document.fullscreenElement) { document.exitFullscreen?.(); return; }
    const f = stage.requestFullscreen || v.webkitEnterFullscreen || v.webkitRequestFullscreen;
    if (f) { try { (f === v.webkitEnterFullscreen ? v : stage)[f === v.webkitEnterFullscreen ? 'webkitEnterFullscreen' : 'requestFullscreen'](); } catch (e) {} }
  });
  const seekTo = x => { const r = track.getBoundingClientRect(); if (v.duration) v.currentTime = Math.min(Math.max((x - r.left) / r.width, 0), 1) * v.duration; };
  track.addEventListener('click', e => seekTo(e.clientX));
  sync();
})();
`,
];
