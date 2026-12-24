/* Auto-generated */
export const title = "TeeShot.ai · Find a Course";
export const description = "Find courses where you can play.";
export const bodyClass = "";
export const section = "web";
export const pageId = "find-course";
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

:root{--muted:#8FA897}
[hidden]{display:none!important}

/* ---------- heading band ---------- */
.fc-top{position:relative;overflow:hidden}
.fc-top::after{content:"";position:absolute;right:-20px;top:-20px;width:46%;height:120%;background-image:var(--mow);opacity:.045;-webkit-mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);pointer-events:none}
.fc-top .wrap{position:relative;z-index:1}
.fc-top h1{font-size:clamp(3.5rem,7.4vw,7rem)}
.fc-top .lead{margin-top:18px}

/* ---------- locator: list | map ---------- */
.locator{display:grid;grid-template-columns:minmax(340px,440px) minmax(0,1fr);grid-template-areas:"ctrl map" "list map";grid-template-rows:auto 1fr;gap:0 clamp(28px,3vw,40px);align-items:start;padding-bottom:clamp(72px,8vw,112px)}
.ctrl{grid-area:ctrl}
.results{grid-area:list}
.map-col{grid-area:map;position:sticky;top:calc(var(--head-h) + 24px)}

/* search */
.search{display:flex;gap:10px}
.field{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;border-radius:12px;background:var(--white);color:var(--pine)}
.field svg{flex:none;width:20px;height:20px;color:var(--muted)}
.field input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--pine);font:600 1rem/1 var(--body)}
.field input::placeholder{color:#6F8A78;font-weight:500}
.field input::-webkit-search-cancel-button{-webkit-appearance:none}
.field:focus-within{box-shadow:0 0 0 3px var(--flag)}
.locate{flex:none;width:56px;height:56px;border-radius:12px;background:var(--pine-2);border:1.5px solid var(--line);display:grid;place-items:center;transition:border-color .2s}
.locate:hover{border-color:var(--sage)}
.locate svg{width:22px;height:22px;color:var(--flag)}
.locate[aria-busy="true"] svg{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.status{margin:10px 2px 0;font-size:.9375rem;color:var(--sage)}
.status:empty{margin:0}
.status.err{color:#FF8A95}
.chips{display:flex;gap:8px;margin-top:14px}
.chips button{display:inline-flex;align-items:center;gap:7px;height:42px;padding:0 16px;border-radius:999px;background:var(--pine-2);border:1.5px solid var(--line);font-weight:800;font-size:.9375rem;transition:border-color .2s}
.chips button:hover{border-color:var(--sage)}
.chips button svg{width:16px;height:16px}
.chips button[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}

/* results */
.count{margin:26px 0 12px;font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--sage);display:flex;align-items:center;gap:10px}
.count::after{content:"";flex:1;height:1px;background:var(--line)}
.list{display:grid;gap:10px}
.cc{border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line);overflow:hidden;transition:border-color .2s,box-shadow .2s}
.cc:hover{border-color:var(--sage)}
.cc.sel{border-color:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.14)}
.cc-main{display:grid;grid-template-columns:50px 1fr;gap:14px;align-items:center;width:100%;padding:18px;text-align:left}
.cc-ic{width:50px;height:50px;border-radius:12px;background:var(--fairway);display:grid;place-items:center}
.cc-ic svg{width:26px;height:26px}
.cc-name{display:block;font-weight:800;font-size:1.1875rem;line-height:1.25}
.cc-meta{display:block;color:var(--sage);font-size:.9375rem;margin-top:2px}
.cc-meta b{color:var(--white);font-weight:700}
.cc-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px}
.live{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 8px;border-radius:5px;background:var(--turf);font:800 .6875rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--pine)}
.live i{width:6px;height:6px;border-radius:50%;background:var(--white)}
.hole{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:5px;background:var(--white);color:var(--pine);font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.cc-act{display:grid;grid-template-columns:1fr auto;gap:10px;padding:0 18px 18px}
.cc-act .btn{min-height:50px}
.btn-line{border:1.5px solid rgba(255,255,255,.45);color:var(--white)}
.btn-line:hover{border-color:var(--white);background:rgba(255,255,255,.08)}
.btn-line .i{width:18px;height:18px}
.btn-line:hover .i{transform:none}
.empty{padding:26px 20px;border-radius:16px;border:1.5px dashed var(--line);text-align:center;color:var(--sage)}
.empty b{display:block;color:var(--white);font-size:1.0625rem}
.empty p{margin:6px 0 0;font-size:.9375rem}

/* notify */
.notify{position:relative;margin-top:28px;padding:26px 24px 24px 34px;border-radius:18px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.notify::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.notify h2{font-size:clamp(2.25rem,3vw,2.75rem)}
.notify p{margin:10px 0 0;color:var(--sage)}
.nform{display:grid;gap:10px;margin-top:18px}
.nform .field{height:54px}
.nform .btn{width:100%}
.nform .btn svg{width:20px;height:20px}
.done{display:flex;gap:10px;align-items:flex-start;margin-top:18px;padding:14px 16px;border-radius:12px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.35);color:var(--white)}
.done svg{flex:none;width:20px;height:20px;color:var(--flag);margin-top:2px}

/* map */
.map{position:relative;container-type:size;height:clamp(460px,calc(100svh - var(--head-h) - 56px),620px);border-radius:20px;overflow:hidden;background:#0E2A18;border:1px solid var(--line);box-shadow:0 30px 70px rgba(0,0,0,.35)}
.stage{--sw:max(100cqw,200cqh);position:absolute;width:var(--sw);aspect-ratio:2/1;left:clamp(calc(100cqw - var(--sw)),calc(50cqw - var(--sw) * .38),0px);top:clamp(calc(100cqh - var(--sw) / 2),calc(50cqh - var(--sw) / 4),0px)}
.stage > img{width:100%;height:100%;object-fit:cover}
.map::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 60px rgba(7,26,15,.75);pointer-events:none;border-radius:inherit}
.pin{position:absolute;z-index:2;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center}
.pin svg{width:36px;height:48px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5));transform-origin:50% 100%}
.pin::after{content:"";position:absolute;left:50%;bottom:-7px;width:16px;height:16px;margin-left:-8px;border-radius:50%;border:2px solid var(--turf);animation:pulse 2s ease-out infinite;z-index:-1}
.pin.ping svg{animation:hop .6s cubic-bezier(.3,1.6,.5,1) 2}
@keyframes hop{50%{transform:translateY(-12px) scale(1.12)}}
@keyframes pulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(3.2);opacity:0}}
.pin-label{position:absolute;z-index:3;transform:translate(18px,-72px);display:flex;box-shadow:0 6px 16px rgba(0,0,0,.45);white-space:nowrap}
.pin-label span{display:flex;align-items:center;padding:6px 9px;font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.pin-label span:first-child{background:var(--fairway);gap:6px;border-left:4px solid var(--flag)}
.pin-label span:first-child i{width:6px;height:6px;border-radius:50%;background:var(--white);animation:blink 1.4s steps(2,start) infinite}
@keyframes blink{to{opacity:.2}}
.pin-label span:last-child{background:var(--white);color:var(--pine);letter-spacing:.04em;text-transform:none;font-size:.8125rem}
.you-dot{position:absolute;z-index:2;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--flag);border:3px solid var(--white);box-shadow:0 0 0 7px rgba(255,225,77,.25)}
.legend{position:absolute;z-index:3;left:14px;bottom:14px;display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;background:rgba(7,26,15,.85);font-size:.8125rem;font-weight:700}
.legend i{width:10px;height:10px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.3)}
.attrib{position:absolute;z-index:3;right:10px;bottom:6px;font-size:.6875rem;color:rgba(181,203,188,.8)}

@media (max-width:900px){
  .locator{grid-template-columns:1fr;grid-template-areas:"ctrl" "map" "list";grid-template-rows:auto}
  .map-col{position:relative;top:auto;margin-top:16px}
  .map{height:auto;aspect-ratio:2/1;border-radius:16px}
  .pin svg{width:30px;height:40px}
  .pin-label{transform:translate(14px,-62px)}
  .pin-label span{padding:5px 7px;font-size:.625rem}
  .pin-label span:last-child{font-size:.75rem}
  .legend{left:10px;bottom:10px;padding:5px 9px;font-size:.75rem}
  .attrib{right:6px;bottom:4px;font-size:.5625rem}
}
@media (max-width:640px){
  .fc-top h1{font-size:clamp(3rem,15vw,4rem)}
  .field{height:52px;padding:0 14px}
  .locate{width:52px;height:52px}
  .chips button{height:38px;padding:0 14px;font-size:.875rem}
  .cc-main{grid-template-columns:46px 1fr;gap:12px;padding:14px}
  .cc-ic{width:46px;height:46px}
  .cc-name{font-size:1.0625rem}
  .cc-meta{font-size:.875rem}
  .cc-act{padding:0 14px 14px;gap:8px}
  .cc-act .btn{min-height:48px;padding:0 16px;font-size:1rem}
  .notify{padding:20px 16px 18px 26px}
  .notify h2{font-size:2.25rem}
  .notify p{font-size:.9375rem}
}
@media (prefers-reduced-motion:reduce){
  .pin.ping svg{animation:none}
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
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* course catalog, same as the live page */
  const COURSE = {name: 'Glen Eagle Golf Club', lat: 43.8167, lng: -79.8767};
  /* map image bounds (Web Mercator), used to place the "you" dot */
  const MAP = {x0: 87, y0: 164, w: 640, h: 320, z: 8, tileX0: 70 * 256, tileY0: 92 * 256};
  const cards = [...document.querySelectorAll('.cc')];
  let filter = 'near', q = '';

  const apply = () => {
    let n = 0;
    cards.forEach(c => {
      const show = (!q || c.dataset.name.includes(q)) && (filter !== 'open' || c.dataset.live === '1');
      c.hidden = !show; if (show) n++;
    });
    $('empty').hidden = n > 0;
    $('count').textContent = n === 1 ? '1 course' : \`\${n} courses\`;
    if (!n && q) $('where').value = $('q').value.trim();
  };
  let t;
  $('q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = $('q').value.trim().toLowerCase(); apply(); }, 150); });
  $('search').addEventListener('submit', e => { e.preventDefault(); q = $('q').value.trim().toLowerCase(); apply(); $('q').blur(); });

  const setFilter = f => { filter = f; $('f-near').setAttribute('aria-pressed', f === 'near'); $('f-open').setAttribute('aria-pressed', f === 'open'); apply(); };
  $('f-open').addEventListener('click', () => setFilter('open'));
  $('f-near').addEventListener('click', () => { setFilter('near'); locate(); });

  /* location: distance is worked out in the browser; nothing is sent anywhere */
  const miles = (a, b, c, d) => { const R = 3958.8, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const project = (lat, lng) => { const s = 256 * 2 ** MAP.z, x = (lng + 180) / 360 * s, sl = Math.sin(lat * Math.PI / 180), y = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * Math.PI)) * s; return [(x - MAP.tileX0 - MAP.x0) / MAP.w, (y - MAP.tileY0 - MAP.y0) / MAP.h]; };
  const status = (msg, err) => { $('status').textContent = msg; $('status').classList.toggle('err', !!err); };
  function locate() {
    if (!navigator.geolocation) return status('We could not get your location. Try searching your city or zip instead.', true);
    $('locate').setAttribute('aria-busy', 'true'); status('Finding courses near you…');
    navigator.geolocation.getCurrentPosition(p => {
      $('locate').removeAttribute('aria-busy');
      const {latitude: la, longitude: lo} = p.coords, m = miles(la, lo, COURSE.lat, COURSE.lng);
      $('miles').innerHTML = \` · <b>\${m < 10 ? m.toFixed(1) : Math.round(m).toLocaleString('en-US')} mi away</b>\`;
      status(m < 60 ? 'Glen Eagle Golf Club is the closest live course.' : 'No live course near you yet. Ask us to text you when one opens.');
      const [px, py] = project(la, lo), dot = $('you-dot');
      if (px > 0.03 && px < 0.97 && py > 0.05 && py < 0.95) { dot.style.left = px * 100 + '%'; dot.style.top = py * 100 + '%'; dot.hidden = false; } else dot.hidden = true;
    }, () => { $('locate').removeAttribute('aria-busy'); status('We could not get your location. Try searching your city or zip instead.', true); }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 60000});
  }
  $('locate').addEventListener('click', () => { setFilter('near'); locate(); });

  /* picking a course: highlight it and its pin; bring the map into view when it is off screen (phones) */
  cards.forEach(c => c.querySelector('.cc-main').addEventListener('click', () => {
    cards.forEach(x => x.classList.toggle('sel', x === c));
    const r = $('map').getBoundingClientRect(), head = document.querySelector('.site-head').offsetHeight;
    if (r.top < head || r.bottom > innerHeight) $('map').scrollIntoView({behavior: calm() ? 'auto' : 'smooth', block: 'center'});
    const pin = $('pin'); pin.classList.remove('ping'); void pin.offsetWidth; pin.classList.add('ping');
  }));

  $('nform').addEventListener('submit', e => { e.preventDefault(); $('nform').hidden = true; $('done').hidden = false; });
})();
`,
];
