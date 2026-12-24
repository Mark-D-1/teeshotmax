/* Auto-generated */
export const title = "TeeShot.ai · AI Coaching";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "coaching";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --turf:#FFE14D; --flag:#FFE14D; --gold:#F2C94C;
  --white:#FFFFFF; --sage:#B5CBBC; --muted:#8FA897;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px; --tabs-h:62px;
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
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.eyebrow{margin:0 0 8px;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.h2{font-size:clamp(2.5rem,12vw,3rem)}
.sub{margin:10px 0 0;color:var(--sage);font-size:.9375rem}
.chy{display:inline-flex;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:8px var(--pad) calc(var(--tabs-h) + 36px + env(safe-area-inset-bottom))}
.back{display:flex;width:max-content;align-items:center;gap:4px;height:44px;margin-bottom:6px;padding:0 10px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage)}
.back svg{width:20px;height:20px}
h1.display{margin-top:10px;font-size:clamp(3rem,15vw,4rem)}

/* score */
.score{margin-top:18px;padding:16px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.score-top{display:flex;align-items:center;gap:16px}
.ring{position:relative;flex:none;width:92px;height:92px}
.ring svg{width:92px;height:92px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.75rem;line-height:1}
.score-top small{display:block;font:800 .6875rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.score-top .of{display:block;margin-top:6px;font-weight:800;font-size:1.0625rem}
.band-pill{display:inline-flex;align-items:center;height:24px;margin-top:8px;padding:0 9px;border-radius:6px;background:var(--white);color:var(--pine);font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.scale{position:relative;margin-top:16px}
.scale-bar{display:grid;grid-template-columns:45fr 25fr 30fr;gap:3px;height:8px}
.scale-bar i{border-radius:4px;background:var(--pine-3)}
.scale-bar i.on{background:var(--turf);color:var(--pine)}
.scale-lbl{display:grid;grid-template-columns:45fr 25fr 30fr;gap:3px;margin-top:6px;font-size:.75rem;font-weight:700;color:var(--muted)}
.scale-lbl span.on{color:var(--white)}
.marker{position:absolute;top:-5px;width:4px;height:18px;margin-left:-2px;border-radius:2px;background:var(--white);box-shadow:0 0 0 2px var(--pine-2)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0 0;padding:0;list-style:none}
.chips li{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:7px;background:rgba(255,255,255,.06);border:1px solid var(--line);font-weight:700;font-size:.8125rem}
.chips b{color:var(--gold)}

.blk{padding-top:34px;scroll-margin-top:calc(var(--head-h) + 8px)}

/* video frame */
.vid{position:relative;border-radius:16px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line);aspect-ratio:9/16;max-height:72svh;margin:16px auto 0}
.vid video{width:100%;height:100%;object-fit:cover}
.vbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:28px 10px 10px;background:linear-gradient(180deg,transparent,rgba(7,26,15,.85))}
.vbtn{flex:none;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center}
.vbtn svg{width:16px;height:16px}
.segs{flex:1;display:flex;gap:3px;height:22px;align-items:center}
.segs button{position:relative;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}
.segs button::before{content:"";position:absolute;inset:-8px 0}
.segs button i{position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);background:var(--turf);color:var(--pine)}
.track{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}
.track i{display:block;height:100%;width:0;background:var(--turf);color:var(--pine)}

/* steps */
.steps-rail{display:flex;gap:6px;margin-top:12px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.steps-rail::-webkit-scrollbar{display:none}
.steps-rail button{flex:none;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 12px 0 6px;border-radius:999px;border:1.5px solid var(--line);font-weight:800;font-size:.8125rem;color:var(--sage)}
.steps-rail button span{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--pine-3);color:var(--white);font-size:.75rem}
.steps-rail button[aria-selected="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}
.steps-rail button[aria-selected="true"] span{background:var(--fairway);color:var(--white)}
.tip{position:relative;margin-top:12px;padding:16px 16px 16px 22px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line);overflow:hidden}
.tip::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--gold)}
.tip-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.kind{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:6px;background:rgba(242,201,76,.16);color:var(--gold);box-shadow:inset 0 0 0 1px rgba(242,201,76,.45);font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.count{font:800 .75rem/1 var(--body);letter-spacing:.08em;color:var(--muted)}
.tip h3{margin-top:12px;font-size:2.25rem}
.tip p{margin:8px 0 0;font-size:1.0625rem;font-weight:600;line-height:1.4}
.nav3{display:grid;grid-template-columns:52px 1fr 52px;gap:8px;margin-top:10px}
.sq{height:52px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid var(--line);display:grid;place-items:center}
.sq svg{width:20px;height:20px}
.sq[aria-disabled="true"]{opacity:.35;pointer-events:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 18px;border-radius:12px;font-weight:800;font-size:1rem}
.btn svg{width:18px;height:18px}
.btn-red{background:var(--flag);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}

/* you vs pro */
.vs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
.side{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line)}
.side img{width:100%;height:100%;object-fit:cover}
.side .chy{position:absolute;left:8px;top:8px}
.side.pro{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;border-style:dashed;text-align:center;background:none}
.side.pro svg{width:54px;height:54px;color:var(--line)}
.side.pro b{font-size:.9375rem}
.side.pro small{color:var(--muted);font-size:.8125rem;line-height:1.35}
.vs-badge{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-6deg);z-index:2;padding:4px 10px 3px;border-radius:6px;background:var(--fairway);font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.5rem;line-height:1;box-shadow:0 0 0 3px var(--pine)}
.vs-wrap{position:relative}
.pos-cap{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:10px}
.pos-cap b{font-size:1rem}
.pos-cap span{color:var(--muted);font-size:.8125rem;font-weight:700}
.pos-cap + p{margin:4px 0 0;color:var(--sage);font-size:.9375rem}

/* trace */
.legend{display:flex;gap:14px;margin-top:10px;font-size:.8125rem;font-weight:700;color:var(--sage)}
.legend span{display:inline-flex;align-items:center;gap:6px}
.legend i{width:18px;height:4px;border-radius:2px}
.saw{position:relative;margin-top:14px;padding:16px 16px 16px 26px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.saw::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.saw p{margin:6px 0 0;font-size:1.0625rem;line-height:1.5}

/* swing compare + pattern */
.sc-cards{display:flex;flex-direction:column;gap:20px;margin-top:14px}
.sc-card{padding:16px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.sc-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0}
.sc-card-title{margin:0;font-size:1.125rem;font-weight:800;line-height:1.25}
.sc-badge{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:6px;font:800 .6875rem/1 var(--body);letter-spacing:.08em;text-transform:uppercase;flex:none}
.sc-badge--fault{background:rgba(232,69,47,.18);color:#ff9a88;box-shadow:inset 0 0 0 1px rgba(232,69,47,.45)}
.sc-badge--little{background:rgba(242,201,76,.16);color:var(--gold);box-shadow:inset 0 0 0 1px rgba(242,201,76,.45)}
.sc-badge--strength{background:rgba(100,210,140,.14);color:#9dffc4;box-shadow:inset 0 0 0 1px rgba(100,210,140,.4)}
.sc-badge--pattern{background:rgba(255,255,255,.08);color:var(--white);box-shadow:inset 0 0 0 1px var(--line)}
.sc-badge--progress{background:rgba(100,210,140,.14);color:#9dffc4;box-shadow:inset 0 0 0 1px rgba(100,210,140,.4)}
.sc-img-btn{display:block;width:100%;margin:12px 0 0;padding:0;border:0;background:transparent;border-radius:12px;overflow:hidden;cursor:zoom-in}
.sc-img-btn img{display:block;width:100%;height:auto;object-fit:contain;border-radius:12px;background:var(--pine-3)}
.sc-caption{margin:10px 0 0;font-size:1rem;font-weight:600;line-height:1.45}
.sc-legend{margin:8px 0 0;font-size:.75rem;line-height:1.5;color:var(--muted)}
.sc-legend b{color:var(--sage);font-weight:800}
.sc-fix{margin-top:14px}
.sc-fix>b{display:block;margin-bottom:6px;font-size:.8125rem;letter-spacing:.06em;text-transform:uppercase;color:var(--gold)}
.sc-drill{margin-top:12px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.04);overflow:hidden}
.sc-drill summary{padding:11px 12px;font-weight:800;cursor:pointer;list-style:none}
.sc-drill summary::-webkit-details-marker{display:none}
.sc-drill-in{padding:0 12px 12px;color:var(--sage);font-size:.9375rem;line-height:1.5}
.sc-drill-in ol{margin:8px 0 0;padding-left:18px}
.sc-pattern-card{margin-top:12px;padding:16px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.sc-pattern-head{margin:10px 0 6px;font-size:1.25rem;font-weight:800}
.sc-try{margin:12px 0 0;padding:12px 14px;border-radius:12px;background:rgba(242,201,76,.1);border:1px solid rgba(242,201,76,.35);font-weight:600;line-height:1.45;font-size:.9375rem}
.sc-fs{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px 16px}
.sc-fs img{max-width:100%;max-height:100%;object-fit:contain;touch-action:pinch-zoom}
.sc-fs-close{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:1.75rem;line-height:1;cursor:pointer}

/* drill */
.drill{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:start;margin-top:16px;padding:12px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.drill img{width:96px;height:128px;border-radius:10px;object-fit:cover}
.drill b{display:block;font-size:1.0625rem;margin-top:2px}
.drill ol{margin:8px 0 0;padding:0 0 0 18px;color:var(--sage);font-size:.9375rem}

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
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the 5 coaching steps and their cues, as shown in this swing's coaching video */
  const STEPS = [
    {name: 'Setup', label: 'Setup', from: 0, at: 1.2, cue: 'Stand tall, then tip from the hips and let arms hang'},
    {name: 'Takeaway', label: 'Takeaway', from: 4.75, at: 5.1, cue: 'Take the club back low, like sweeping a floor'},
    {name: 'Backswing', label: 'Backswing', from: 7.25, at: 7.6, cue: 'Wind your shoulders against steady hips, then settle'},
    {name: 'Impact', label: 'Downswing + impact', from: 9.75, at: 10.1, cue: 'Stay long through your spine as your hips open'},
    {name: 'Finish', label: 'Follow through + finish', from: 13, at: 13.6, cue: 'Hold the pose until you count to three'}
  ];
  const v = $('sv');
  let cur = 0, shown = -1, dur = 17.73;

  /* segmented progress + step chips */
  const segs = $('segs'), rail = $('rail');
  const ends = () => STEPS.map((s, i) => i < STEPS.length - 1 ? STEPS[i + 1].from : dur);
  const buildSegs = () => {
    const e = ends();
    segs.innerHTML = STEPS.map((s, i) => \`<button type="button" aria-label="Go to step \${i + 1}, \${s.name}" style="flex:\${(e[i] - s.from).toFixed(2)}"><i></i></button>\`).join('');
    [...segs.children].forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  };
  rail.innerHTML = STEPS.map((s, i) => \`<button type="button" role="tab" aria-selected="\${i === 0}" aria-controls="tip" tabindex="\${i === 0 ? 0 : -1}"><span>\${i + 1}</span>\${s.name}</button>\`).join('');
  const chips = [...rail.children];
  chips.forEach((b, i) => {
    b.addEventListener('click', () => go(i, true));
    b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && STEPS[i + d]) { go(i + d, true); chips[i + d].focus(); e.preventDefault(); } });
  });
  buildSegs();
  v.addEventListener('loadedmetadata', () => { if (isFinite(v.duration)) { dur = v.duration; buildSegs(); } });

  const show = i => {
    if (i === shown) return;
    cur = shown = i; const s = STEPS[i];
    $('tip-count').textContent = \`Step \${i + 1} of \${STEPS.length}\`;
    $('tip-title').textContent = s.label; $('tip-cue').textContent = s.cue;
    chips.forEach((c, j) => { c.setAttribute('aria-selected', j === i); c.tabIndex = j === i ? 0 : -1; });
    rail.scrollTo({left: chips[i].offsetLeft - (rail.clientWidth - chips[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth'});
    $('prev').setAttribute('aria-disabled', i === 0); $('next').setAttribute('aria-disabled', i === STEPS.length - 1);
  };
  function go(i, seek) { show(i); if (seek) { v.currentTime = STEPS[i].at; paint(); } }
  $('prev').addEventListener('click', () => cur > 0 && go(cur - 1, true));
  $('next').addEventListener('click', () => cur < STEPS.length - 1 && go(cur + 1, true));

  const paint = () => {
    const t = v.currentTime, e = ends();
    [...segs.children].forEach((b, i) => b.style.setProperty('--p', t >= e[i] ? '100%' : t <= STEPS[i].from ? '0%' : ((t - STEPS[i].from) / (e[i] - STEPS[i].from) * 100).toFixed(1) + '%'));
    let k = 0; STEPS.forEach((s, i) => { if (t >= s.from) k = i; }); show(k);
  };
  v.addEventListener('timeupdate', paint); v.addEventListener('seeked', paint);
  show(0);

  /* play / pause / full screen for both videos; play while on screen unless the golfer paused */
  const wire = (vid, btn, full, onTime) => {
    let userPaused = calm;
    const sync = () => { const p = !vid.paused; btn.setAttribute('aria-label', p ? 'Pause video' : 'Play video'); btn.innerHTML = \`<svg aria-hidden="true"><use href="#\${p ? 'i-pause' : 'i-tri'}"/></svg>\`; };
    vid.addEventListener('play', sync); vid.addEventListener('pause', sync);
    btn.addEventListener('click', () => { if (vid.paused) { userPaused = false; vid.play().catch(() => {}); } else { userPaused = true; vid.pause(); } });
    vid.addEventListener('click', () => btn.click());
    full.addEventListener('click', () => { const f = vid.requestFullscreen || vid.webkitRequestFullscreen || vid.webkitEnterFullscreen; if (f) f.call(vid); });
    if (onTime) vid.addEventListener('timeupdate', onTime);
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !userPaused) vid.play().catch(() => {}); else if (!e.isIntersecting && !vid.paused) vid.pause(); }), {threshold: .5}).observe(vid);
  };
  wire(v, $('sv-play'), $('sv-full'));
  const tv = $('tv');
  wire(tv, $('tv-play'), $('tv-full'), () => { if (tv.duration) $('tv-bar').style.width = (tv.currentTime / tv.duration * 100) + '%'; });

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
