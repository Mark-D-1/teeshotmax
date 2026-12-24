/* Auto-generated */
export const title = "TeeShot.ai · Shot Result";
export const description = "";
export const bodyClass = "signed-in";
export const section = "web";
export const pageId = "shot-result";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-style:normal;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-normal.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}


:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --fairway-hover:#0E7A37; --turf:#FFE14D; --flag:#FFE14D;
  --white:#FFFFFF; --mist:#EEF5EF; --mist-2:#DCEAE0; --sage:#B5CBBC; --ink-muted:#4E6656;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --wrap:min(1240px, 100% - 48px);
  --head-h:72px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:var(--head-h)}
body{margin:0;background:var(--pine);color:var(--white);font:400 1.0625rem/1.6 var(--body);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img,video,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:focus-visible{outline:3px solid var(--flag);outline-offset:3px;border-radius:4px}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.wrap{width:var(--wrap);margin-inline:auto}

/* ---------- type ---------- */
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;letter-spacing:-.004em;margin:0}
.h2{font-size:clamp(2.75rem,5.4vw,5.25rem)}
.lead{font-size:clamp(1.0625rem,1.35vw,1.1875rem);line-height:1.6;margin:0}
.eyebrow{display:inline-flex;align-items:center;gap:10px;font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 22px;padding-left:12px;border-left:4px solid var(--turf)}
.on-light .eyebrow{border-left-color:var(--fairway);color:var(--pine)}
.red-word{color:var(--turf)}
.on-light .red-word{color:var(--fairway)}

/* ---------- buttons ---------- */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 28px;border-radius:6px;font:800 1.0625rem/1 var(--body);letter-spacing:.01em;transition:background-color .2s,border-color .2s,transform .2s}
.btn .i{width:20px;height:20px;transition:transform .2s}
.btn:hover .i{transform:translateX(3px)}
.btn-red{background:var(--flag);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18)}
.btn-red:hover{background:#FFE979}
.btn-ghost{border:1.5px solid rgba(255,255,255,.55);color:var(--white)}
.btn-ghost:hover{border-color:var(--white);background:rgba(255,255,255,.08)}
.btn-white{background:var(--white);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.14)}
.btn-white:hover{background:var(--mist)}
.btn-outline-navy{border:1.5px solid var(--pine);color:var(--pine)}
.btn-outline-navy:hover{background:var(--pine);color:var(--white)}
.btn-sm{min-height:44px;padding:0 18px;font-size:.9375rem}

/* ---------- header ---------- */
.site-head{position:sticky;top:0;z-index:40;height:var(--head-h);display:flex;align-items:center;background:rgba(11,36,22,.97);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.08);transition:background-color .3s,box-shadow .3s}
body.hero-page .site-head{position:fixed;inset:0 0 auto 0;background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
body.hero-page .site-head.is-solid{background:rgba(11,36,22,.97);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head-inner{width:var(--wrap);margin-inline:auto;display:flex;align-items:center;gap:44px}
.brand img{height:26px;width:auto}
.main-nav{display:flex;gap:30px;margin-right:auto}
.main-nav a{position:relative;font:600 .9375rem/1 var(--body);color:rgba(255,255,255,.82);padding:10px 0}
.main-nav a::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:2px;background:var(--turf);transform:scaleX(0);transform-origin:left;transition:transform .25s;color:var(--pine)}
.main-nav a:hover{color:var(--white)}
.main-nav a:hover::after{transform:scaleX(1)}
.head-actions{display:flex;align-items:center;gap:22px}
.login{font:600 .9375rem/1 var(--body);color:rgba(255,255,255,.82);padding:10px 0}
.login:hover{color:var(--white)}
.menu-btn{display:none;width:44px;height:44px;border-radius:8px;align-items:center;justify-content:center;background:rgba(255,255,255,.1)}
.menu-btn svg{width:22px;height:22px}

/* mobile drawer */
.drawer{position:fixed;inset:0;z-index:60;display:none}
.drawer.is-open{display:block}
.drawer-scrim{position:absolute;inset:0;background:rgba(7,26,15,.6)}
.drawer-panel{position:absolute;top:0;right:0;bottom:0;width:min(340px,86vw);background:var(--pine-2);padding:20px 24px 32px;display:flex;flex-direction:column;gap:6px;box-shadow:-20px 0 60px rgba(0,0,0,.4);overflow-y:auto}
.drawer-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.guest{display:flex;align-items:center;gap:12px;padding:14px 0 18px;border-bottom:1px solid var(--line);margin-bottom:8px}
.guest-badge{width:40px;height:40px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font:800 1rem/1 var(--body)}
.guest strong{display:block;font-weight:700}
.guest span{font-size:.875rem;color:var(--sage)}
.drawer-panel nav a{display:block;padding:13px 0;font:600 1.0625rem/1.2 var(--body);border-bottom:1px solid rgba(255,255,255,.06)}
.drawer-panel .btn{margin-top:18px}


/* ---------- sections ---------- */
.section{position:relative;padding:clamp(80px,10vw,136px) 0}
.on-light{background:var(--white);color:var(--pine)}
.on-mist{background:var(--mist);color:var(--pine)}
.on-navy{background:var(--pine);color:var(--white)}
.sec-head{display:grid;grid-template-columns:1.1fr .9fr;gap:24px 72px;align-items:end;margin-bottom:clamp(48px,6vw,80px)}
.sec-head .lead{color:var(--ink-muted);max-width:30em}
.on-navy .sec-head .lead{color:var(--sage)}


/* footer */
.site-foot{background:var(--pine-deep);color:var(--sage);padding:72px 0 40px}
.foot-grid{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:40px}
.foot-grid img{height:24px;width:auto}
.foot-col h4{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:6px 0 18px}
.foot-col ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.foot-col a{font-size:.9375rem}
.foot-col a:hover{color:var(--white)}
.foot-base{margin-top:56px;padding-top:24px;border-top:1px solid rgba(255,255,255,.1);font-size:.875rem}

/* install prompt (phones only) */
.install{display:none}


/* ---------- kit additions ---------- */
body{background:var(--pine)}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.035;pointer-events:none;z-index:0}
main,.site-foot{position:relative;z-index:1}
.main-nav a[aria-current="page"]{color:var(--white)}
.main-nav a[aria-current="page"]::after{transform:scaleX(1)}
.who{display:none;align-items:center;gap:10px;font:600 .9375rem/1 var(--body);color:rgba(255,255,255,.88)}
.who .av{width:34px;height:34px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font:800 .9375rem/1 var(--body);color:var(--white)}
body.signed-in .who{display:inline-flex}
body.signed-in .login{display:none}
.drawer-panel nav a[aria-current="page"]{color:var(--turf);font-weight:800}
.page-top{padding:clamp(56px,7vw,96px) 0 clamp(36px,4vw,56px)}
.page-top .lead{color:var(--sage);max-width:36em;margin-top:22px}
.chy{display:inline-flex;box-shadow:0 8px 20px rgba(0,0,0,.3)}
.chy > span{display:flex;align-items:center;gap:6px;font:800 .75rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:8px 11px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag);color:var(--white)}
.chy > span:last-child{background:var(--white);color:var(--pine)}
.btn-play-sm{display:none}
@media (max-width:1100px){
  .foot-grid{grid-template-columns:repeat(4,1fr)}
  .foot-brand{grid-column:1/-1}
}
@media (max-width:900px){
  :root{--head-h:64px;--wrap:calc(100% - 40px)}
  .main-nav,.login,.who,.head-actions .btn{display:none!important}
  .menu-btn{display:inline-flex}
  body.hero-page .site-head,body.hero-page .site-head.is-solid{position:sticky;inset:auto;top:0;background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
  .head-inner{justify-content:space-between}
  .head-actions{gap:10px}
  .head-actions .btn-play-sm{display:inline-flex!important}
  .foot-grid{grid-template-columns:1fr 1fr;gap:34px 24px}
  .install{display:flex;position:relative;z-index:41;align-items:center;gap:12px;background:var(--pine-2);border-bottom:1px solid var(--line);padding:9px 12px 9px 14px}
  .install[hidden]{display:none}
  .install-icon{width:40px;height:40px;border-radius:10px;background:var(--pine);display:grid;place-items:center;flex:none}
  .install-icon img{width:30px;height:auto}
  .install-text{flex:1;line-height:1.2}
  .install-text strong{display:block;font-size:.9375rem}
  .install-text span{font-size:.8125rem;color:var(--sage)}
  .install-x{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,.08)}
  .install-x svg{width:14px;height:14px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
}
.round{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(11,36,22,.55);border:1px solid rgba(255,255,255,.35)}
.round:hover{background:rgba(11,36,22,.85);border-color:var(--white)}
.round svg{width:18px;height:18px}

/* ---------- page ---------- */
:root{--muted:#8FA897;--reel-w:clamp(300px,calc((100vh - var(--head-h) - 140px) * .5625),440px)}
[hidden]{display:none!important}
.sr{position:relative;padding:clamp(20px,2.6vw,36px) 0 clamp(72px,8vw,112px);overflow-x:clip}
.sr::before{content:"";position:absolute;left:0;top:0;width:50%;height:620px;background-image:var(--mow);opacity:.06;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.sr-bar{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:clamp(16px,2.2vw,28px)}
.back{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 12px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage);transition:color .2s}
.back:hover{color:var(--white)}
.back svg{width:20px;height:20px}
.share{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:999px;border:1.5px solid rgba(255,255,255,.4);font-weight:800;font-size:.9375rem;transition:background-color .2s,border-color .2s}
.share:hover{border-color:var(--white);background:rgba(255,255,255,.08)}
.share svg{width:18px;height:18px}

.sr-grid{position:relative;display:grid;grid-template-columns:var(--reel-w) minmax(0,1fr);grid-template-areas:"media head" "media data";grid-template-rows:auto 1fr;gap:0 clamp(40px,6vw,96px)}
.sr-head{grid-area:head}
.sr-media{grid-area:media;position:sticky;top:calc(var(--head-h) + 24px);align-self:start}
.sr-data{grid-area:data;display:grid;gap:16px;align-content:start;margin-top:clamp(24px,2.6vw,36px)}
.sr-head .chy{margin:0}
.page-h1{margin-top:22px;font-size:clamp(3.5rem,7vw,6.75rem)}
.meta{margin:14px 0 0;color:var(--sage);font-size:1.0625rem}

/* reel */
.reel{position:relative;aspect-ratio:9/16;border-radius:22px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line);box-shadow:0 40px 90px rgba(0,0,0,.5)}
.reel video{width:100%;height:100%;object-fit:cover;cursor:pointer}
.vbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:40px 14px 14px;background:linear-gradient(180deg,transparent,rgba(7,26,15,.88))}
.vbtn{flex:none;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;transition:background-color .2s}
.vbtn:hover{background:rgba(255,255,255,.28)}
.vbtn svg{width:18px;height:18px}
.track{position:relative;flex:1;height:24px;display:flex;align-items:center;cursor:pointer;border-radius:4px}
.track span{position:relative;display:block;width:100%;height:5px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden}
.track i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--turf)}

/* shot data */
.stats{border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line);overflow:hidden}
.pin{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding:22px 24px 20px;border-bottom:1px solid var(--line)}
.lbl{display:block;font:800 .75rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.pin b{display:block;margin-top:10px;font-size:clamp(4rem,6vw,5.75rem)}
.pin b span{font-size:.42em;color:var(--sage)}
.pin .flag{flex:none;width:64px;height:64px;border-radius:14px;background:var(--fairway);display:grid;place-items:center}
.pin .flag svg{width:30px;height:30px}
.trio{display:grid;grid-template-columns:repeat(3,1fr)}
.trio div{padding:16px 24px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}
.trio div + div{border-left:1px solid var(--line)}
.trio .lbl{color:var(--muted);font-size:.6875rem}
.trio b{font-size:clamp(2rem,2.6vw,2.5rem)}
.trio b span{font-size:.55em;color:var(--sage)}
.rank{display:grid;grid-template-columns:56px 1fr auto;gap:16px;align-items:center;padding:16px 20px;border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line);transition:border-color .2s}
.rank:hover{border-color:var(--sage)}
.rank .ic{width:56px;height:56px;border-radius:14px;background:rgba(255,225,77,.14);display:grid;place-items:center;color:var(--flag)}
.rank .ic svg{width:26px;height:26px}
.rank b{display:block;font-weight:800;font-size:1.125rem}
.rank small{display:block;color:var(--sage);font-size:.9375rem;line-height:1.35}
.place{text-align:right}
.place strong{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.5rem;line-height:.9}
.place span{display:block;font-size:.8125rem;font-weight:700;color:var(--muted)}
.coach{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px 24px;align-items:center;padding:22px 24px 22px 38px;border-radius:18px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.coach::before{content:"";position:absolute;left:0;top:0;bottom:0;width:12px;background:none}
.coach-top{display:flex;align-items:center;gap:16px}
.ring{position:relative;flex:none;width:72px;height:72px}
.ring svg{width:72px;height:72px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.125rem;line-height:1}
.coach-top strong{display:block;margin-top:6px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:.95;text-transform:uppercase}
.coach p{grid-column:1;margin:0;color:var(--sage)}
.coach .btn{grid-column:2;grid-row:1/3;align-self:center}
.cta{width:100%;min-height:62px;font-size:1.125rem}

/* toast */
.toast{position:fixed;z-index:80;left:50%;bottom:32px;transform:translate(-50%,20px);margin:0;padding:12px 18px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;box-shadow:0 16px 40px rgba(0,0,0,.35)}
.toast.on{opacity:1;transform:translate(-50%,0)}

@media (max-width:1180px){
  .coach{grid-template-columns:1fr}
  .coach .btn{grid-column:1;grid-row:auto;justify-self:start}
}
@media (max-width:900px){
  .sr-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:"head" "media" "data";grid-template-rows:auto}
  .sr-media{position:static;margin-top:20px}
  .reel{width:min(100%,calc(74svh * .5625),480px);margin-inline:auto;border-radius:18px}
  .sr-data{margin-top:16px;gap:12px}
  .page-h1{margin-top:14px}
}
@media (max-width:600px){
  .sr-bar{margin-bottom:6px}
  .share{width:44px;padding:0;justify-content:center;border:0;border-radius:10px;background:rgba(255,255,255,.1)}
  .share-t{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .page-h1{font-size:clamp(3rem,15vw,4rem)}
  .meta{margin-top:8px;font-size:.9375rem}
  .vbar{gap:8px;padding:30px 10px 10px}
  .vbtn{width:40px;height:40px}
  .vbtn svg{width:17px;height:17px}
  .pin{padding:16px 16px 14px}
  .pin b{font-size:4rem}
  .pin .flag{width:52px;height:52px;border-radius:12px}
  .pin .flag svg{width:26px;height:26px}
  .trio div{padding:12px 12px 14px}
  .trio b{font-size:1.75rem}
  .rank{grid-template-columns:48px 1fr auto;gap:12px;padding:14px;border-radius:16px}
  .rank .ic{width:48px;height:48px;border-radius:12px}
  .rank b{font-size:1.0625rem}
  .rank small{font-size:.875rem}
  .place strong{font-size:2rem}
  .coach{padding:16px 16px 16px 26px;border-radius:16px}
  .coach::before{width:10px}
  .ring,.ring svg{width:64px;height:64px}
  .ring b{font-size:1.875rem}
  .coach-top{gap:14px}
  .coach-top strong{font-size:1.75rem}
  .coach p{font-size:.9375rem}
  .coach .btn{justify-self:stretch;padding:0 16px;font-size:1rem}
}
`,
];
export const inlineScripts: string[] = [
  `
/* shared: header goes solid on scroll (hero pages), phone menu, install prompt */
(() => {
  const head = document.querySelector('.site-head');
  const onScroll = () => head.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  const drawer = document.getElementById('drawer'), menuBtn = document.querySelector('.menu-btn');
  const setMenu = open => {
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? drawer.querySelector('[data-close].round') : menuBtn).focus();
  };
  menuBtn.addEventListener('click', () => setMenu(true));
  drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false); });
  const inst = document.querySelector('.install');
  if (inst) inst && inst.querySelector('.install-x') && inst.querySelector('.install-x').addEventListener('click', () => inst.hidden = true);
})();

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
})();
`,
];
