/* Auto-generated */
export const title = "TeeShot.ai · How to play";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "how-to-play";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --turf:#FFE14D; --flag:#FFE14D;
  --white:#FFFFFF; --sage:#B5CBBC; --muted:#8FA897; --mist:#EEF5EF; --mist-2:#DCEAE0; --ink-muted:#4E6656;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px; --jump-h:50px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:320px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.eyebrow{display:inline-flex;font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 18px;padding-left:10px;border-left:4px solid var(--turf)}
.h2{font-size:clamp(2.6rem,11.6vw,3.5rem)}
.sub{margin:12px 0 0;color:var(--sage)}

/* broadcast label: red cell + white cell */
.chy{display:inline-flex;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}
.chy svg{width:13px;height:13px}
.chy.abs{position:absolute;left:12px;top:12px}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;gap:8px;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head .logo{margin-right:auto}
.head img{height:22px;width:auto}
.head-play{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:9px;background:var(--flag);font-weight:800;font-size:.9375rem;box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.head-play svg{width:16px;height:16px}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

/* on-this-page rail */
.jump{position:sticky;top:var(--head-h);z-index:15;height:var(--jump-h);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.jump-in{display:flex;align-items:center;gap:6px;height:100%;padding:0 var(--pad);overflow-x:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 84%,transparent);mask-image:linear-gradient(90deg,#000 84%,transparent)}
.jump-in::-webkit-scrollbar{display:none}
.jump.end .jump-in{-webkit-mask-image:none;mask-image:none}
.jump a{flex:none;display:inline-flex;align-items:center;height:34px;padding:0 13px;border-radius:999px;border:1.5px solid var(--line);font-weight:800;font-size:.8125rem;color:var(--sage);transition:background .2s,color .2s,border-color .2s}
.jump a[aria-current]{background:var(--white);border-color:var(--white);color:var(--pine)}

.blk{position:relative;padding:64px var(--pad);scroll-margin-top:calc(var(--head-h) + var(--jump-h))}

/* every shot: broadcast camera frame */
.cam{position:relative;margin:0 0 22px;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:var(--pine-3);border:1px solid var(--line)}
.cam img{width:100%;height:100%;object-fit:cover}
.cam::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,26,15,.35),transparent 30%,transparent 62%,rgba(7,26,15,.55));pointer-events:none}
.corners{position:absolute;inset:10px;z-index:1;pointer-events:none;--c:rgba(255,255,255,.85);background:
  linear-gradient(var(--c),var(--c)) top left/18px 2px no-repeat,linear-gradient(var(--c),var(--c)) top left/2px 18px no-repeat,
  linear-gradient(var(--c),var(--c)) top right/18px 2px no-repeat,linear-gradient(var(--c),var(--c)) top right/2px 18px no-repeat,
  linear-gradient(var(--c),var(--c)) bottom left/18px 2px no-repeat,linear-gradient(var(--c),var(--c)) bottom left/2px 18px no-repeat,
  linear-gradient(var(--c),var(--c)) bottom right/18px 2px no-repeat,linear-gradient(var(--c),var(--c)) bottom right/2px 18px no-repeat}
.rec{position:absolute;z-index:2;left:22px;top:20px;display:flex;align-items:center;gap:6px;font:800 .6875rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase}
.rec i{width:9px;height:9px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.3);animation:blink 1.4s steps(2,start) infinite;color:var(--pine)}
@keyframes blink{to{opacity:.25}}
.cam .chy{position:absolute;z-index:2;left:22px;bottom:20px}
.four{display:grid;grid-template-columns:1fr 1fr;gap:10px;list-style:none;margin:18px 0 0;padding:0}
.four li{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line);font-weight:800;font-size:.9375rem;line-height:1.3}
.four svg{width:26px;height:26px;color:var(--flag)}

/* sections moved from the home page: how to play, games, payout, AI coaching */
.lead{font-size:1.0625rem;line-height:1.6;margin:16px 0 0}
.accent-word{color:var(--turf)}
.sec{position:relative;padding:64px var(--pad);scroll-margin-top:calc(var(--head-h) + var(--jump-h))}
.on-light{background:var(--white);color:var(--pine)}
.on-mist{background:var(--mist);color:var(--pine)}
.on-light .accent-word,.on-mist .accent-word{color:var(--fairway)}
.on-light :focus-visible,.on-mist :focus-visible{outline-color:var(--fairway)}
.on-light .eyebrow,.on-mist .eyebrow{border-left-color:var(--fairway);color:var(--pine)}
.on-light .lead,.on-mist .lead{color:var(--ink-muted)}
.on-navy .lead{color:var(--sage)}
/* how to play: a vertical shot-path stepper */
.stepper{list-style:none;margin:36px 0 0;padding:0;position:relative}
.stepper::before{content:"";position:absolute;left:11px;top:22px;bottom:96px;width:2px;background:none}
.st{position:relative;padding:0 0 34px 46px}
.st:last-child{padding-bottom:0}
.st::before{content:"";position:absolute;left:2px;top:12px;width:20px;height:20px;border-radius:50%;background:var(--white);border:3px solid var(--pine);box-sizing:border-box}
.st:first-child::before{background:var(--fairway);border-color:var(--fairway)}
.st .st-word{font-size:3.5rem;color:var(--pine)}
.st h3{font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.375rem;line-height:1.05;text-transform:uppercase;color:var(--fairway);margin:14px 0 6px}
.st p{margin:0;color:var(--ink-muted)}
/* games: swipe rail */
.rail{display:grid;grid-auto-flow:column;grid-auto-columns:86%;gap:12px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding-inline:var(--pad);padding:6px var(--pad) 14px;margin:28px calc(-1 * var(--pad)) 0;scrollbar-width:none}
.rail::-webkit-scrollbar{display:none}
.g-card{scroll-snap-align:start;border-radius:16px;padding:24px 22px;min-height:360px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.g-tag{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 16px}
.g-card h3{font-size:2.875rem;margin:0 0 14px}
.g-card p{margin:0}
.g-hio{background:var(--pine);color:var(--white)}
.g-hio .g-tag{color:var(--turf)}
.g-hio h3{font-size:3.25rem}
.g-hio p{color:var(--sage)}
.facts{display:grid;grid-template-columns:auto auto auto;justify-content:start;margin-top:auto;padding-top:24px}
.fact{padding:0 11px;border-left:1px solid var(--line)}
.fact:first-child{padding-left:0;border-left:0}
.fact b{display:block;white-space:nowrap;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.625rem;line-height:1;color:var(--flag)}
.fact span{display:block;margin-top:6px;font:700 .6875rem/1.2 var(--body);letter-spacing:.06em;text-transform:uppercase;color:var(--sage)}
.g-ctp{background:var(--white);box-shadow:0 1px 0 var(--mist-2),0 14px 30px rgba(11,36,22,.08)}
.g-lp{background:transparent;border:2px dashed #B7CDBE}
.g-ctp .g-tag,.g-lp .g-tag{color:var(--fairway)}
.g-ctp p,.g-lp p{color:var(--ink-muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:22px}
.chip{display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border-radius:999px;background:var(--mist);font:600 .875rem/1 var(--body);color:var(--pine)}
.chip b{font-weight:800}
.chip-soon{background:var(--pine);color:var(--white)}
.rail-dots{display:flex;justify-content:center;gap:6px;margin-top:6px}
.rail-dots span{width:16px;height:4px;border-radius:2px;background:#C2D6C8;transition:width .2s,background-color .2s}
.rail-dots span.on{width:30px;background:var(--fairway)}
/* payout */
.msg{position:relative;margin-top:34px;border-radius:18px;background:#000;padding:34px 10px 10px;box-shadow:0 20px 44px rgba(11,36,22,.22)}
.msg img{width:100%;height:auto;border-radius:6px}
.confirm{position:absolute;left:-8px;top:-14px;display:flex;box-shadow:0 10px 24px rgba(11,36,22,.3);white-space:nowrap}
.confirm .rec{position:static;z-index:auto;display:inline-flex;align-items:center;gap:6px;margin:0;padding:9px 10px;background:var(--fairway);color:var(--white);font:800 .6875rem/1 var(--body);letter-spacing:.12em;text-transform:none}
.confirm span:last-child{background:var(--white);color:var(--pine);padding:9px 12px;font:800 .8125rem/1 var(--body);border:1px solid var(--mist-2)}
.ticks{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:12px}
.ticks li{display:flex;align-items:center;gap:12px;font-weight:600}
.tick{flex:none;width:28px;height:28px;border-radius:50%;background:var(--fairway);color:var(--white);display:grid;place-items:center}
.tick svg{width:15px;height:15px}
/* AI coaching */
.coach-visual{position:relative;margin-top:30px;display:grid;grid-template-columns:1fr;align-items:end}
.coach-still{grid-area:1/1;width:60%;aspect-ratio:9/16;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px var(--line),0 24px 50px rgba(0,0,0,.45)}
.coach-still img{width:100%;height:100%;object-fit:cover}
.score{grid-area:1/1;justify-self:end;width:64%;margin-bottom:22px;background:var(--white);color:var(--pine);border-radius:16px;padding:18px 18px 20px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.score-tag{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--ink-muted);margin:0}
.score-num{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:4rem;line-height:.9;margin:8px 0 12px}
.score-num small{font-size:.42em;color:var(--ink-muted)}
.metric{display:grid;grid-template-columns:1fr auto;gap:5px 10px;align-items:center;margin-top:10px;font-weight:600;font-size:.875rem}
.metric .bar{grid-column:1/-1;height:6px;border-radius:3px;background:var(--mist);overflow:hidden}
.metric .bar i{display:block;height:100%;background:var(--fairway);border-radius:3px}
.coach-list{list-style:none;padding:0;margin:28px 0 0;border-top:1px solid var(--line)}
.coach-list li{display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid var(--line);font-weight:600}
.coach-list .tick{background:transparent;color:var(--turf);border:2px solid var(--turf);width:26px;height:26px}

/* footer */
.foot{background:var(--pine-deep);color:var(--sage);padding:40px var(--pad) calc(32px + env(safe-area-inset-bottom))}
.foot .brand img{height:22px;width:auto}
.foot-grid{display:grid;grid-template-columns:1fr 1fr;gap:30px 20px;margin-top:28px}
.foot h4{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:0 0 14px}
.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.foot li a{display:block;padding:7px 0;font-size:.9375rem}
.foot-base{margin:30px 0 0;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);font-size:.8125rem}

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
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* on-this-page rail: highlight the section in view */
  const links = [...document.querySelectorAll('#jump-in a')];
  const rail = $('jump-in');
  const setOn = id => links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    if (on) { a.setAttribute('aria-current', 'location'); rail.scrollTo({left: a.offsetLeft - (rail.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth'}); }
    else a.removeAttribute('aria-current');
  });
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id); }), {rootMargin: '-45% 0px -50% 0px'});
  links.forEach(a => spy.observe(document.querySelector(a.getAttribute('href'))));
  const fade = () => $('jump').classList.toggle('end', rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
  rail.addEventListener('scroll', fade, {passive: true}); addEventListener('resize', fade); fade();

  /* games rail position */
  const grail = $('rail'), rdots = [...document.querySelectorAll('.rail-dots span')];
  grail.addEventListener('scroll', () => {
    const card = grail.firstElementChild, w = card.getBoundingClientRect().width + 12;
    const k = Math.min(rdots.length - 1, Math.round(grail.scrollLeft / w));
    rdots.forEach((d, j) => d.classList.toggle('on', j === k));
  }, {passive: true});

  /* menu */
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  $('drawer').querySelectorAll('[data-close]').forEach(x => x.addEventListener('click', () => close($('drawer'))));
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('drawer').classList.contains('open')) close($('drawer')); });
  $('open-menu').addEventListener('click', () => open($('drawer')));
})();
`,
];
