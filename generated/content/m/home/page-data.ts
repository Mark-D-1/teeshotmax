/* Auto-generated */
export const title = "TeeShot.ai · Play. Win. Improve.";
export const description = "Play. Win. Improve.";
export const bodyClass = "anim";
export const section = "mobile";
export const pageId = "home";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-style:normal;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-normal.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --fairway-hover:#0E7A37; --turf:#FFE14D; --flag:#FFE14D; --flag-hover:#FFE979;
  --white:#FFFFFF; --mist:#EEF5EF; --mist-2:#DCEAE0; --sage:#B5CBBC; --ink-muted:#4E6656;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:20px; --head-h:60px; --install-h:0px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:var(--head-h)}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.55 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,video,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:3px;border-radius:4px}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* the app column: full width on a phone, a centred phone-width column on anything bigger */
.app{position:relative;max-width:var(--app);margin:0 auto;background:var(--pine);min-height:100svh;overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}

/* ---------- type ---------- */
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.h2{font-size:clamp(2.5rem,11vw,3.4rem)}
.lead{font-size:1.0625rem;line-height:1.6;margin:16px 0 0}
.eyebrow{display:inline-flex;font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 16px;padding-left:10px;border-left:4px solid var(--turf)}
.accent-word{color:var(--turf)}
.on-light .accent-word,.on-mist .accent-word{color:var(--fairway)}
.on-light :focus-visible,.on-mist :focus-visible{outline-color:var(--pine)}
.on-light .eyebrow,.on-mist .eyebrow{border-left-color:var(--fairway);color:var(--pine)}

/* ---------- buttons ---------- */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 20px;border-radius:8px;font:800 1.0625rem/1 var(--body);white-space:nowrap;transition:background-color .2s,transform .15s}
.btn:active{transform:scale(.98)}
.btn .i{width:20px;height:20px}
.btn-flag{background:var(--flag);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18)}
.btn-flag:hover{background:var(--flag-hover)}
.btn-ghost{border:1.5px solid rgba(255,255,255,.55);color:var(--white)}
.btn-white{background:var(--white);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.14)}
.btn-outline{border:1.5px solid var(--pine);color:var(--pine)}
.btn-block{width:100%}
.round{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(11,36,22,.55);border:1px solid rgba(255,255,255,.35)}
.round svg{width:18px;height:18px}

/* ---------- install prompt + header ---------- */
.install{display:flex;align-items:center;gap:12px;background:var(--fairway);padding:9px 12px 9px 14px}
.install[hidden]{display:none}
.install-icon{width:40px;height:40px;border-radius:10px;background:var(--white);display:grid;place-items:center;flex:none}
.install-icon img{width:30px;height:auto}
.install-text{flex:1;line-height:1.2}
.install-text strong{display:block;font-size:.9375rem}
.install-text span{font-size:.8125rem;color:rgba(255,255,255,.85)}
.install .btn{min-height:38px;padding:0 14px;font-size:.9375rem}
.install-x{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,.14)}
.install-x svg{width:14px;height:14px}
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 12px 0 var(--pad);background:rgba(11,36,22,.97);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head .brand img{height:23px;width:auto}
.head-right{display:flex;align-items:center;gap:6px}
.login{font:700 .9375rem/1 var(--body);color:rgba(255,255,255,.85);padding:14px 10px}
.menu-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.menu-btn svg{width:22px;height:22px}

/* drawer */
.drawer{position:fixed;inset:0;z-index:50;display:none}
.drawer.is-open{display:block}
.drawer-scrim{position:absolute;inset:0;background:rgba(7,26,15,.62)}
.drawer-panel{position:absolute;top:0;bottom:0;right:max(0px,calc((100vw - var(--app)) / 2));width:min(330px,86vw);background:var(--pine-2);padding:16px 22px 32px;display:flex;flex-direction:column;overflow-y:auto}
.drawer-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.guest{display:flex;align-items:center;gap:12px;padding:14px 0 18px;border-bottom:1px solid var(--line)}
.guest-badge{width:40px;height:40px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-weight:800}
.guest strong{display:block}
.guest span{font-size:.875rem;color:var(--sage)}
.drawer-panel nav a{display:block;padding:14px 0;font:600 1.0625rem/1.2 var(--body);border-bottom:1px solid rgba(255,255,255,.07)}
.drawer-panel .btn{margin-top:22px}

/* ---------- hero ---------- */
.hero{position:relative;height:max(600px,calc(100svh - var(--head-h) - var(--install-h)));overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
.stage{position:absolute;left:74%;top:min(36%, calc(100% - 430px));height:62%;aspect-ratio:1672/941;transform:translate(-76.56%,-76.09%)}
.stage img,.stage svg{position:absolute;inset:0;width:100%;height:100%}
.stage svg{overflow:visible}
.hero-shade{position:absolute;inset:0;pointer-events:none;background:
  linear-gradient(180deg,rgba(11,36,22,.5) 0,rgba(11,36,22,0) 16%),
  linear-gradient(0deg,var(--pine) 0,var(--pine) 52%,rgba(11,36,22,.6) 57%,rgba(11,36,22,0) 65%)}
.readout{position:absolute;z-index:2;left:14px;top:14px;display:grid;grid-template-columns:auto auto;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.ro-top{grid-column:1/-1;display:flex;align-items:center;gap:10px;background:var(--pine);padding:7px 12px 7px 0;border-left:4px solid var(--turf);font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;white-space:nowrap}
.rec{display:inline-flex;align-items:center;gap:6px;background:var(--fairway);padding:5px 8px 5px 7px;margin-left:8px;font:800 .6875rem/1 var(--body);letter-spacing:.12em;color:var(--white)}
.rec i{width:7px;height:7px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.ro-val{background:var(--white);color:var(--pine);padding:6px 12px 4px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.25rem;line-height:1;font-variant-numeric:tabular-nums;min-width:4.2ch}
.ro-sub{display:flex;align-items:center;background:var(--pine-2);color:var(--flag);padding:0 12px;font:800 .6875rem/1.25 var(--body);letter-spacing:.13em;text-transform:uppercase}
.m-line{stroke:var(--turf);stroke-width:4;stroke-linecap:round;fill:none;vector-effect:non-scaling-stroke}
.m-ball{fill:var(--white);stroke:var(--pine);stroke-width:2;vector-effect:non-scaling-stroke}
.m-ring{fill:none;stroke:var(--white);stroke-width:2;vector-effect:non-scaling-stroke}
.m-stick{stroke:var(--white);stroke-width:3;stroke-linecap:round;vector-effect:non-scaling-stroke}
.m-flag{fill:var(--flag);stroke:rgba(11,36,22,.35);stroke-width:1;vector-effect:non-scaling-stroke}
.m-cup{fill:rgba(7,26,15,.6)}
.m-pulse{opacity:0;fill:none;stroke:var(--turf);stroke-width:2.5;vector-effect:non-scaling-stroke}
.hero-stars{position:absolute;left:0;top:0;width:70%;height:30%;background-image:var(--mow);opacity:.1;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.hero-copy{position:relative;z-index:2;padding:0 var(--pad) 26px}
.hero-title{font-size:clamp(2.4rem,calc((min(100vw,480px) - 2*var(--pad))/5.15),5.4rem);line-height:.84}
.hero-title span{display:block}
.hero-title .one-row{white-space:nowrap}
.hero-sub{margin:14px 0 20px;color:rgba(255,255,255,.88);font-size:1rem}
.cta-row{display:grid;grid-template-columns:1.15fr 1fr;gap:10px}
.cta-row .btn{white-space:nowrap;padding:0 16px}
@keyframes blink{to{visibility:hidden}}

/* load sequence: one orchestrated moment */
.anim .hero-title span,.anim .hero-sub,.anim .cta-row{opacity:0;transform:translateY(22px);animation:rise .75s cubic-bezier(.2,.7,.2,1) forwards}
.anim .hero-title span:nth-child(2){animation-delay:.07s}
.anim .hero-title span:nth-child(3){animation-delay:.14s}
.anim .hero-sub{animation-delay:.26s}
.anim .cta-row{animation-delay:.34s}
.anim .m-ring,.anim .m-ball{transform-box:fill-box;transform-origin:center;opacity:0;animation:pop .5s cubic-bezier(.3,1.5,.5,1) .5s forwards}
.anim .m-line{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .85s cubic-bezier(.5,0,.2,1) .8s forwards}
.anim .m-pin{transform-box:fill-box;transform-origin:50% 100%;opacity:0;animation:plant .55s cubic-bezier(.3,1.6,.5,1) 1.55s forwards}
@keyframes plant{from{opacity:0;transform:scaleY(.1)}to{opacity:1;transform:none}}
.anim .m-pulse{transform-box:fill-box;transform-origin:center;animation:pulse 1.4s ease-out 1.6s 2}
.anim .readout{opacity:0;transform:translateY(-10px);animation:rise .5s cubic-bezier(.2,.7,.2,1) 1.7s forwards}
@keyframes rise{to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes pulse{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}

/* ---------- sections ---------- */
.sec{position:relative;padding:60px var(--pad)}
.on-light{background:var(--white);color:var(--pine)}
.on-mist{background:var(--mist);color:var(--pine)}
.on-light .lead,.on-mist .lead{color:var(--ink-muted)}
.on-navy .lead{color:var(--sage)}

/* stories-style showcase */
.showcase{padding-top:28px}
.rec-chip{display:inline-flex;align-items:center;gap:8px;background:var(--fairway);padding:7px 10px;font:800 .6875rem/1 var(--body);letter-spacing:.14em;margin-bottom:18px}
.rec-chip i{width:8px;height:8px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.story{position:relative;margin:28px -8px 0;aspect-ratio:9/16;border-radius:22px;overflow:hidden;background:var(--pine-2);box-shadow:0 0 0 1px var(--line),0 30px 60px rgba(0,0,0,.45);user-select:none;-webkit-user-select:none}
.story video{width:100%;height:100%;object-fit:cover}
.story::before{content:"";position:absolute;inset:0 0 auto 0;height:70px;background:linear-gradient(180deg,rgba(7,26,15,.55),rgba(7,26,15,0));z-index:1;pointer-events:none}
.segs{position:absolute;z-index:3;top:10px;left:12px;right:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.seg{height:3px;border-radius:2px;background:rgba(255,255,255,.38);overflow:hidden}
.seg i{display:block;height:100%;background:var(--turf);transform-origin:left;transform:scaleX(0)}
.tap{position:absolute;z-index:2;top:40px;bottom:96px}
.tap-prev{left:0;width:34%}
.tap-next{right:0;width:66%}
.story-foot{position:absolute;z-index:3;inset:auto 0 0 0;padding:64px 14px 14px 16px;background:linear-gradient(0deg,rgba(7,26,15,.9),rgba(7,26,15,0));display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.story-count{margin:0 0 6px;font:800 .6875rem/1 var(--body);letter-spacing:.16em;color:var(--sage)}
.story-foot h3{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.125rem;line-height:.9;text-transform:uppercase;margin:0}
.story-ctrls{display:flex;gap:6px}
.sets{display:flex;justify-content:center;gap:10px;margin-top:18px}
.set-dot{width:12px;height:12px;border-radius:6px;border:2px solid var(--sage);opacity:.7;transition:width .2s}
.set-dot[aria-pressed="true"]{width:28px;background:var(--white);border-color:var(--white);opacity:1}
.set-dot::after{content:"";display:block;margin:-16px;height:44px}

/* footer */
.foot{background:var(--pine-deep);color:var(--sage);padding:44px var(--pad) calc(110px + env(safe-area-inset-bottom))}
.foot .brand img{height:22px;width:auto}
.foot-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px 20px;margin-top:28px}
.foot h4{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:0 0 12px}
.foot ul{list-style:none;margin:0;padding:0}
.foot li a{display:block;padding:7px 0;font-size:.9375rem}
.foot-base{margin:30px 0 0;padding-top:18px;border-top:1px solid rgba(255,255,255,.1);font-size:.8125rem}

/* sticky Play dock: thumb reach, appears once the hero button scrolls away */
.dock{position:fixed;z-index:30;bottom:0;left:50%;width:min(var(--app),100%);transform:translate(-50%,110%);transition:transform .3s cubic-bezier(.2,.7,.2,1);padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:rgba(11,36,22,.95);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.dock.show{transform:translate(-50%,0)}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .readout,.anim .m-ring,.anim .m-ball,.anim .m-pin{opacity:1!important;transform:none!important}
  .anim .m-line{stroke-dashoffset:0!important}
}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* install prompt: the hero fills what is left of the screen below it */
  const inst = document.querySelector('.install');
  const setInstallH = () => root.style.setProperty('--install-h', (!inst || inst.hidden) ? '0px' : inst.offsetHeight + 'px');
  inst && inst.querySelector('.install-x') && inst.querySelector('.install-x').addEventListener('click', () => { inst.hidden = true; setInstallH(); });
  setInstallH(); addEventListener('resize', setInstallH);

  /* menu */
  const drawer = document.getElementById('drawer'), menuBtn = document.querySelector('.menu-btn');
  const setMenu = open => {
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? drawer.querySelector('.round[data-close]') : menuBtn).focus();
  };
  menuBtn.addEventListener('click', () => setMenu(true));
  drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false); });

  /* hero readout counts up to 5" (the ball sits about 5 in from the pin in the photo) */
  const ro = document.querySelector('[data-count]');
  const fmt = n => n < 12 ? \`\${n}″\` : \`\${Math.floor(n / 12)}′ \${n % 12}″\`;
  if (!reduce) {
    ro.textContent = fmt(0);
    setTimeout(() => {
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / 700);
        ro.textContent = fmt(Math.round(5 * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 1750);
  }

  /* stories-style showcase: tap right = next, tap left = back, swipe either way */
  const names = ['1_cinematic', '2_3d_replay', '3_swing_tracer', '4_coaching'];
  const labels = ['Cinematic', '3D Replay', 'Swing Tracer', 'Coaching'];
  const A = '/media/video/';
  const story = document.getElementById('story'), video = document.getElementById('sc-video');
  const label = document.getElementById('sc-label'), count = document.getElementById('sc-count');
  const fills = [...story.querySelectorAll('.seg i')], dots = [...document.querySelectorAll('.set-dot')];
  const toggle = document.getElementById('sc-toggle');
  let set = 0, idx = 0, userPaused = reduce, inView = false, raf = 0, swiped = false;

  const paint = () => {
    fills.forEach((f, k) => f.style.transform = \`scaleX(\${k < idx ? 1 : 0})\`);
    if (video.duration) fills[idx].style.transform = \`scaleX(\${video.currentTime / video.duration})\`;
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
    label.textContent = labels[idx]; count.textContent = \`\${idx + 1} / 4\`;
    dots.forEach((d, k) => d.setAttribute('aria-pressed', k === set));
    paint(); play();
  };
  video.addEventListener('play', () => { setToggle(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); });
  video.addEventListener('pause', () => { setToggle(false); cancelAnimationFrame(raf); paint(); });
  video.addEventListener('ended', () => load(idx + 1));
  const go = d => { if (swiped) { swiped = false; return; } load(idx + d); };
  story.querySelector('.tap-prev').addEventListener('click', () => go(-1));
  story.querySelector('.tap-next').addEventListener('click', () => go(1));
  document.getElementById('sc-next').addEventListener('click', () => load(idx + 1));
  let x0 = null, y0 = null;
  story.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive: true});
  story.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; load(idx + (dx < 0 ? 1 : -1)); setTimeout(() => swiped = false, 400); }
    x0 = null;
  });
  dots.forEach((d, k) => d.addEventListener('click', () => load(0, k)));
  toggle.addEventListener('click', () => {
    if (video.paused) { userPaused = false; inView = true; video.play().catch(() => {}); }
    else { userPaused = true; video.pause(); }
  });
  setToggle(false);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) play(); else video.pause(); }, {threshold: .4}).observe(video);

  /* sticky Play dock: shows when neither the hero button nor the footer is on screen */
  const dock = document.getElementById('dock');
  if (!dock) return;
  const seen = new Map();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => seen.set(e.target, e.isIntersecting));
    const show = ![...seen.values()].some(Boolean);
    dock.classList.toggle('show', show);
    dock.setAttribute('aria-hidden', !show);
    dock.querySelector('a').tabIndex = show ? 0 : -1;
  });
  [document.getElementById('hero-cta'), document.querySelector('.foot')].forEach(el => io.observe(el));
})();
`,
];
