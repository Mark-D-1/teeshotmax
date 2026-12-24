/* Auto-generated */
export const title = "TeeShot.ai · Every swing pays";
export const description = "Play. Win. Improve.";
export const bodyClass = "anim hero-page";
export const section = "web";
export const pageId = "home";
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

/* ---------- hero ---------- */
.hero{position:relative;min-height:max(680px,100svh);max-height:1060px;overflow:hidden;background:var(--pine);display:flex;align-items:center;--pin-x:80%;--pin-y:74%}
.hero-media{position:absolute;inset:0}
.stage{position:absolute;top:var(--pin-y);left:var(--pin-x);aspect-ratio:1672/941;height:max(109%, calc(100vw * 1.05 * .5628));transform:translate(-76.56%,-76.09%)}
.stage img{position:absolute;inset:0;width:100%;height:100%}
.stage svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.hero-shade{position:absolute;inset:0;pointer-events:none;background:
  linear-gradient(180deg,rgba(11,36,22,.72) 0,rgba(11,36,22,0) 22%),
  linear-gradient(0deg,var(--pine) 0,rgba(11,36,22,0) 14%),
  linear-gradient(90deg,rgba(11,36,22,.97) 0,rgba(11,36,22,.9) 28%,rgba(11,36,22,.45) 47%,rgba(11,36,22,0) 60%)}
.hero-stars{position:absolute;left:0;top:0;width:52%;height:62%;background-image:var(--mow);opacity:.09;-webkit-mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%);mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%);pointer-events:none}
.hero-copy{position:relative;z-index:2;width:var(--wrap);margin-inline:auto;padding:calc(var(--head-h) + 40px) 0 72px}
.hero-title{font-size:clamp(4.5rem,11.2vw,11rem);line-height:.84}
.hero-title span{display:block}
.hero-sub{max-width:31em;margin:30px 0 36px;color:rgba(255,255,255,.88)}
.cta-row{display:flex;flex-wrap:wrap;gap:14px}

/* measured-shot overlay */
.m-line{stroke:var(--turf);stroke-width:4;stroke-linecap:round;fill:none;vector-effect:non-scaling-stroke}
.m-ball{fill:var(--white);stroke:var(--pine);stroke-width:2;vector-effect:non-scaling-stroke}
.m-ring{fill:none;stroke:var(--white);stroke-width:2;vector-effect:non-scaling-stroke;opacity:.9}
.m-star{fill:var(--white)}
.m-pulse{opacity:0;fill:none;stroke:var(--turf);stroke-width:2.5;vector-effect:non-scaling-stroke}
.readout{position:absolute;z-index:3;left:calc(var(--pin-x) - 330px);top:calc(var(--pin-y) - 300px);display:grid;grid-template-columns:auto auto;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.ro-top{grid-column:1/-1;display:flex;align-items:center;gap:12px;background:var(--pine);padding:9px 14px 9px 0;border-left:5px solid var(--turf);font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.ro-rec{display:inline-flex;align-items:center;gap:6px;background:var(--fairway);padding:5px 8px 5px 7px;margin-left:10px;letter-spacing:.12em}
.ro-rec i{width:7px;height:7px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.ro-val{background:var(--white);color:var(--pine);padding:8px 16px 6px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.25rem;line-height:1;font-variant-numeric:tabular-nums;min-width:4.2ch}
.ro-sub{display:flex;align-items:center;background:var(--pine-2);color:var(--flag);padding:0 16px;font:800 .75rem/1.25 var(--body);letter-spacing:.14em;text-transform:uppercase}
@keyframes blink{to{visibility:hidden}}

/* load sequence */
.anim .hero-title span,.anim .hero-sub,.anim .cta-row{opacity:0;transform:translateY(26px);animation:rise .8s cubic-bezier(.2,.7,.2,1) forwards}
.anim .hero-title span:nth-child(2){animation-delay:.08s}
.anim .hero-title span:nth-child(3){animation-delay:.16s}
.anim .hero-sub{animation-delay:.3s}
.anim .cta-row{animation-delay:.4s}
.anim .m-ring,.anim .m-ball{transform-box:fill-box;transform-origin:center;opacity:0;animation:pop .5s cubic-bezier(.3,1.5,.5,1) .55s forwards}
.anim .m-line{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .9s cubic-bezier(.5,0,.2,1) .85s forwards}
.anim .m-star{transform-box:fill-box;transform-origin:center;opacity:0;animation:pop .5s cubic-bezier(.3,1.6,.5,1) 1.65s forwards}
.anim .m-pulse{transform-box:fill-box;transform-origin:center;animation:pulse 1.4s ease-out 1.7s 2}
.anim .readout{opacity:0;transform:translateX(-14px);animation:slide .5s cubic-bezier(.2,.7,.2,1) 1.8s forwards}
@keyframes rise{to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes fade{to{opacity:1}}
@keyframes pulse{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}
@keyframes slide{to{opacity:1;transform:none}}

.hero-title .one-row{white-space:nowrap}
/* showcase */
.showcase{padding-top:24px}
.sc-grid{display:grid;grid-template-columns:1fr auto;gap:clamp(40px,7vw,110px);align-items:center}
.rec-chip{display:inline-flex;align-items:center;gap:8px;background:var(--fairway);padding:7px 11px;font:800 .75rem/1 var(--body);letter-spacing:.14em;margin-bottom:24px}
.rec-chip i{width:8px;height:8px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.sc-copy .lead{color:var(--sage);max-width:32em;margin-top:26px}
.sc-tabs{margin-top:44px;display:grid;gap:4px;max-width:520px}
.sc-tab{display:grid;gap:10px;text-align:left;padding:12px 0}
.sc-tab .lbl{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:1;text-transform:uppercase;color:rgba(181,203,188,.5);transition:color .2s}
.sc-tab:hover .lbl{color:var(--sage)}
.sc-tab[aria-selected="true"] .lbl{color:var(--white)}
.bar{display:block;height:3px;background:rgba(255,255,255,.14);overflow:hidden}
.bar i{display:block;height:100%;background:var(--turf);transform:scaleX(0);transform-origin:left;color:var(--pine)}
.sc-sets{display:flex;align-items:center;gap:10px;margin-top:26px}
.set-dot{width:12px;height:12px;border-radius:50%;border:2px solid var(--sage);opacity:.7}
.set-dot[aria-pressed="true"]{background:var(--white);border-color:var(--white);opacity:1;width:28px;border-radius:6px}
.player{position:relative;width:clamp(272px,27vw,372px);aspect-ratio:9/16;border-radius:26px;overflow:hidden;background:var(--pine-2);box-shadow:0 0 0 1px var(--line),0 40px 90px rgba(0,0,0,.5)}
.player video{width:100%;height:100%;object-fit:cover}
.player-foot{position:absolute;inset:auto 0 0 0;padding:60px 18px 18px;background:linear-gradient(0deg,rgba(7,26,15,.85),rgba(7,26,15,0));display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.player-foot h3{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.25rem;line-height:.9;text-transform:uppercase;margin:0}
.p-ctrls{display:flex;gap:8px}
@media (max-width:900px){
  .hero{display:block;min-height:0;max-height:none;--pin-x:72%;--pin-y:80%}
  .hero-media{position:relative;overflow:hidden;height:clamp(236px,33svh,400px)}
  .stage{height:max(125%, calc(100vw * 1.6 * .5628))}
  .hero-shade{background:linear-gradient(180deg,rgba(11,36,22,.45) 0,rgba(11,36,22,0) 22%),linear-gradient(0deg,var(--pine) 0,rgba(11,36,22,0) 18%)}
  .hero-stars{width:100%;height:40%}
  .readout{left:16px;right:auto;top:16px;bottom:auto}
  .ro-val{font-size:2.5rem}
  .hero-copy{padding:4px 0 56px}
  .hero-title{font-size:clamp(2.4rem,calc((100vw - 40px)/5.15),7rem)}
  .hero-sub{margin:16px 0 22px}
  .sc-grid{grid-template-columns:1fr}
  .sc-grid{justify-items:stretch}
  .player{justify-self:center;width:min(100%,360px)}
  .sc-tabs{grid-template-columns:repeat(2,1fr);gap:4px 20px}
  .sc-tab .lbl{font-size:1.5rem}
}
@media (prefers-reduced-motion:reduce){
  .anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .readout,.anim .m-ring,.anim .m-ball,.anim .m-star{opacity:1!important;transform:none!important}
  .anim .m-line{stroke-dashoffset:0!important}
  .anim .m-pulse{opacity:0!important}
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
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = '/media/video/';
  /* hero readout counts up to 5" as the line lands (the ball sits about 5 in from the pin) */
  const ro = document.querySelector('[data-count]');
  const fmt = n => n < 12 ? \`\${n}″\` : \`\${Math.floor(n / 12)}′ \${n % 12}″\`;
  if (!reduce) {
    ro.textContent = fmt(0);
    setTimeout(() => {
      const t0 = performance.now(), total = 5, dur = 700;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        ro.textContent = fmt(Math.round(total * e));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 1850);
  }

  /* four-video showcase */
  const names = ['1_cinematic', '2_3d_replay', '3_swing_tracer', '4_coaching'];
  const labels = ['Cinematic', '3D Replay', 'Swing Tracer', 'Coaching'];
  const video = document.getElementById('sc-video'), label = document.getElementById('sc-label');
  const tabs = [...document.querySelectorAll('.sc-tab')], dots = [...document.querySelectorAll('.set-dot')];
  const toggle = document.getElementById('sc-toggle');
  let set = 0, idx = 0, userPaused = reduce, inView = false, raf = 0;

  const fills = () => tabs.map(t => t.querySelector('.bar i'));
  const paint = () => {
    const f = fills();
    f.forEach((el, k) => el.style.transform = \`scaleX(\${k < idx ? 1 : 0})\`);
    if (video.duration) f[idx].style.transform = \`scaleX(\${video.currentTime / video.duration})\`;
  };
  const loop = () => { paint(); raf = requestAnimationFrame(loop); };
  const setToggle = playing => {
    toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    toggle.querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
  };
  const play = () => { if (!userPaused && inView) video.play().catch(() => {}); };
  const load = (i, s = set) => {
    idx = (i + 4) % 4; set = s;
    const base = A + \`s\${set + 1}_\${names[idx]}\`;
    video.poster = base + '.jpg'; video.src = base + '.mp4';
    label.textContent = labels[idx];
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === idx); t.tabIndex = k === idx ? 0 : -1; });
    dots.forEach((d, k) => d.setAttribute('aria-pressed', k === set));
    paint(); play();
  };
  video.addEventListener('play', () => { setToggle(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); });
  video.addEventListener('pause', () => { setToggle(false); cancelAnimationFrame(raf); paint(); });
  video.addEventListener('ended', () => load(idx + 1));
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => load(k));
    t.addEventListener('keydown', e => {
      const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
      if (d) { e.preventDefault(); load(k + d); tabs[idx].focus(); }
    });
  });
  dots.forEach((d, k) => d.addEventListener('click', () => load(0, k)));
  document.getElementById('sc-prev').addEventListener('click', () => load(idx - 1));
  document.getElementById('sc-next').addEventListener('click', () => load(idx + 1));
  toggle.addEventListener('click', () => {
    if (video.paused) { userPaused = false; inView = true; video.play().catch(() => {}); }
    else { userPaused = true; video.pause(); }
  });
  setToggle(false);
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) play(); else video.pause();
  }, {threshold: .35}).observe(video);
})();
`,
];
