/* Auto-generated */
export const title = "TeeShot.ai · For golf courses";
export const description = "Camera stations on one par 3 run paid skill contests. Your club earns up to 35% of every entry. $0 to install, no staff time, no prize liability.";
export const bodyClass = "anim hero-page";
export const section = "web";
export const pageId = "for-courses";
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

/* hero */
.hero{position:relative;min-height:max(680px,100svh);max-height:1000px;overflow:hidden;display:flex;align-items:center;--pin-x:80%;--pin-y:74%}
.hero-media{position:absolute;inset:0}
.stage{position:absolute;top:var(--pin-y);left:var(--pin-x);aspect-ratio:1672/941;height:max(109%, calc(100vw * 1.05 * .5628));transform:translate(-76.56%,-76.09%)}
.stage img,.stage svg{position:absolute;inset:0;width:100%;height:100%}
.stage svg{overflow:visible}
.hero-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(11,36,22,.72) 0,rgba(11,36,22,0) 22%),linear-gradient(0deg,var(--pine) 0,rgba(11,36,22,0) 14%),linear-gradient(90deg,rgba(11,36,22,.97) 0,rgba(11,36,22,.9) 30%,rgba(11,36,22,.45) 49%,rgba(11,36,22,0) 61%)}
.hero-stars{position:absolute;left:0;top:0;width:52%;height:62%;background-image:var(--mow);opacity:.09;-webkit-mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%);mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%);pointer-events:none}
.hero-copy{position:relative;z-index:2;width:var(--wrap);margin-inline:auto;padding:calc(var(--head-h) + 36px) 0 64px}
.hero-title{font-size:clamp(4.25rem,10.4vw,10.5rem);line-height:.84}
.hero-title span{display:block}
.hero-sub{max-width:32em;margin:28px 0 30px;color:rgba(255,255,255,.88)}
.cta-row{display:flex;flex-wrap:wrap;gap:14px}
.ticks-row{display:flex;flex-wrap:wrap;gap:10px 22px;margin:28px 0 0;padding:0;list-style:none}
.ticks-row li{display:flex;align-items:center;gap:9px;font-weight:700;font-size:.9375rem}
.ticks-row svg{width:18px;height:18px;color:var(--turf)}
.m-line{stroke:var(--turf);stroke-width:4;stroke-linecap:round;fill:none;vector-effect:non-scaling-stroke}
.m-ring{fill:none;stroke:var(--white);stroke-width:2;vector-effect:non-scaling-stroke}
.m-pulse{opacity:0;fill:none;stroke:var(--turf);stroke-width:2.5;vector-effect:non-scaling-stroke}
.readout{position:absolute;z-index:3;left:calc(var(--pin-x) - 330px);top:calc(var(--pin-y) - 300px);box-shadow:0 18px 40px rgba(0,0,0,.35)}
.ro-grid{display:grid;grid-template-columns:auto auto}
.ro-top{grid-column:1/-1;display:flex;align-items:center;gap:12px;background:var(--pine);padding:9px 14px 9px 0;border-left:5px solid var(--turf);font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.rec{display:inline-flex;align-items:center;gap:6px;background:var(--fairway);padding:5px 8px 5px 7px;margin-left:10px;letter-spacing:.12em}
.rec i{width:7px;height:7px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.ro-val{background:var(--white);color:var(--pine);padding:8px 16px 6px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.25rem;line-height:1;font-variant-numeric:tabular-nums;min-width:4.2ch}
.ro-sub{display:flex;align-items:center;background:var(--pine-2);color:var(--flag);padding:0 16px;font:800 .75rem/1.25 var(--body);letter-spacing:.14em;text-transform:uppercase}
.ro-pay{display:flex;align-items:baseline;justify-content:space-between;gap:14px;background:var(--fairway);padding:9px 14px 10px;border-left:5px solid var(--white)}
.ro-pay b{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:1}
.ro-pay span{font:800 .6875rem/1.3 var(--body);letter-spacing:.12em;text-transform:uppercase;text-align:right}
@keyframes blink{to{visibility:hidden}}
.anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .ticks-row{opacity:0;transform:translateY(24px);animation:rise .8s cubic-bezier(.2,.7,.2,1) forwards}
.anim .hero-title span:nth-child(2){animation-delay:.08s}.anim .hero-title span:nth-child(3){animation-delay:.16s}
.anim .hero-sub{animation-delay:.28s}.anim .cta-row{animation-delay:.38s}.anim .ticks-row{animation-delay:.46s}
.anim .m-ring{transform-box:fill-box;transform-origin:center;opacity:0;animation:pop .5s cubic-bezier(.3,1.5,.5,1) .55s forwards}
.anim .m-line{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .9s cubic-bezier(.5,0,.2,1) .85s forwards}
.anim .m-pulse{transform-box:fill-box;transform-origin:center;animation:pulse 1.4s ease-out 1.7s 2}
.anim .ro-grid{opacity:0;transform:translateX(-14px);animation:rise .5s cubic-bezier(.2,.7,.2,1) 1.8s forwards}
.anim .ro-pay{opacity:0;transform:translateY(-8px);animation:rise .5s cubic-bezier(.2,.7,.2,1) 2.7s forwards}
@keyframes rise{to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes pulse{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}

.section{position:relative;padding:clamp(72px,8vw,112px) 0}

/* 2. three numbers */
.numbers{padding:56px 0 64px}
.cards3{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:18px}
.stat{border-radius:14px;padding:28px 30px 30px;background:var(--pine);color:var(--white);position:relative;overflow:hidden}
.stat b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:clamp(3.25rem,5.4vw,5rem);line-height:.9;color:var(--flag)}
.stat p{margin:12px 0 0;color:var(--sage);max-width:20em}
.stat-hero{background:var(--fairway)}
.stat-hero b{color:var(--white)}
.stat-hero p{color:rgba(255,255,255,.92)}
.stat-hero::after{content:"";position:absolute;right:-10px;top:-10px;width:60%;height:60%;background-image:var(--mow);opacity:.14;-webkit-mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%);mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%)}

/* 3. how it works */
.how-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:clamp(40px,5vw,80px);align-items:center}
.steps{list-style:none;margin:34px 0 0;padding:0;display:grid;gap:16px}
.steps li{display:grid;grid-template-columns:96px 1fr;gap:18px;align-items:center;background:var(--pine-2);border:1px solid var(--line);border-radius:14px;padding:12px 18px 12px 12px}
.steps figure{margin:0;width:96px;height:96px;border-radius:10px;overflow:hidden;background:#000}
.steps figure img{width:100%;height:100%;object-fit:cover}
.steps li:first-child figure img{object-position:top}
.steps li:last-child figure img{object-position:left top}
.steps h3{display:flex;align-items:center;gap:10px;font:800 1.1875rem/1.25 var(--body);margin:0 0 4px}
.steps h3 i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-size:.875rem}
.steps p{margin:0;color:var(--sage);font-size:.9844rem}
.tv{border-radius:14px;padding:10px;background:#04060c;box-shadow:0 0 0 1px var(--line),0 40px 80px rgba(0,0,0,.5)}
.tv video{width:100%;height:auto;border-radius:6px;aspect-ratio:16/9;object-fit:cover;background:#000}
.tv-stand{width:24%;height:14px;margin:0 auto;background:linear-gradient(180deg,#0f1424,#04060c);border-radius:0 0 8px 8px}
.tv-cap{margin:18px 0 0;color:var(--sage);font-size:.9375rem;text-align:center}
.tv-cap b{color:var(--white)}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.chip{display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border-radius:999px;border:1px solid var(--line);font:700 .875rem/1 var(--body)}
.chip svg{width:15px;height:15px;color:var(--turf)}

/* 4. earn + 5. calculator */
.earn{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:2px solid var(--pine);margin-top:40px}
.earn div{padding:22px 24px 0 0}
.earn div + div{padding-left:24px;border-left:1px solid var(--mist-2)}
.earn b{display:flex;align-items:center;gap:10px;font:800 1.125rem/1.25 var(--body);margin-bottom:6px}
.earn b i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:var(--pine);color:var(--white);display:grid;place-items:center;font-size:.8125rem}
.earn span{color:var(--ink-muted)}
.earn div:first-child b i{background:var(--fairway)}
.calc{margin-top:56px;display:grid;grid-template-columns:1.1fr .9fr;border-radius:18px;overflow:hidden;box-shadow:0 30px 70px rgba(11,36,22,.18)}
.inputs{background:var(--pine);color:var(--white);padding:clamp(26px,3vw,40px)}
.inputs h3{font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--flag);margin:0 0 24px}
.slider{margin-bottom:24px}
.slider label{display:flex;justify-content:space-between;align-items:baseline;gap:14px;font-weight:700;margin-bottom:10px}
.slider output{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:1;font-variant-numeric:tabular-nums}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:28px;background:transparent;margin:0}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--turf) var(--p,50%),var(--line) var(--p,50%))}
input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--turf) var(--p,50%),var(--line) var(--p,50%))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:var(--white);border:4px solid var(--turf);margin-top:-9px;box-shadow:0 2px 8px rgba(0,0,0,.4)}
input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--white);border:4px solid var(--turf)}
.marks{display:flex;justify-content:space-between;font:600 .75rem/1.2 var(--body);color:var(--sage);margin-top:4px}
.assume{margin:6px 0 0;font-size:.875rem;color:var(--sage)}
.result{background:var(--mist);color:var(--pine);padding:clamp(26px,3vw,40px);display:flex;flex-direction:column;justify-content:center}
.result small{font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--fairway)}
.big-num{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:clamp(4rem,7.5vw,6.5rem);line-height:.9;margin:12px 0 6px;font-variant-numeric:tabular-nums}
.per{margin:0;color:var(--ink-muted);font-weight:600}
.eq{margin:22px 0 0;padding-top:16px;border-top:1px solid var(--mist-2);font:600 .9375rem/1.65 var(--body);color:var(--ink-muted)}
.eq b{color:var(--pine)}

/* 6. demo */
.demo{background:var(--pine);overflow:hidden}
.demo::before{content:"";position:absolute;left:0;top:0;width:50%;height:60%;background-image:var(--mow);opacity:.07;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%)}
.demo-grid{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,5vw,80px);align-items:start}
.included{margin:26px 0 0;padding:20px 22px;border-radius:12px;background:var(--pine-2);border:1px solid var(--line)}
.included p{margin:0;font-weight:600}
.included ul{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px 18px}
.included li{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.9375rem}
.included svg{width:16px;height:16px;color:var(--turf);flex:none}
.qa{margin:26px 0 0;display:grid;gap:14px}
.qa div{border-top:1px solid var(--line);padding-top:14px}
.qa b{display:block;font-weight:800;margin-bottom:4px}
.qa span{color:var(--sage);font-size:.9688rem}
.form{background:var(--white);color:var(--pine);border-radius:18px;padding:clamp(26px,3vw,38px);box-shadow:0 40px 80px rgba(0,0,0,.4)}
.form h3{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.5rem;line-height:.95;text-transform:uppercase;margin:0 0 6px}
.form > p{margin:0 0 20px;color:var(--ink-muted)}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}
.field{display:grid;gap:6px}
.field.full{grid-column:1/-1}
.field label{font:700 .875rem/1.2 var(--body)}
.field label span{font-weight:500;color:var(--ink-muted)}
.field input,.field select{height:50px;border-radius:8px;border:1.5px solid #C8DACD;background:var(--white);padding:0 14px;font-size:1rem;color:var(--pine)}
.field input:focus,.field select:focus{outline:none;border-color:var(--pine);box-shadow:0 0 0 3px rgba(255,225,77,.45)}
.form .btn{width:100%;margin-top:20px}
.form-note{margin:12px 0 0;font-size:.8125rem;color:var(--ink-muted);text-align:center}
.form-done{display:none;margin-top:12px;padding:12px 14px;border-radius:8px;background:var(--mist);font-weight:600;font-size:.9375rem}
.pdf{display:flex;align-items:center;gap:14px;margin-top:14px;padding:14px 16px;border-radius:12px;border:1.5px dashed var(--line);color:var(--white)}
.pdf:hover{border-color:var(--sage)}
.pdf svg{width:26px;height:26px;color:var(--turf);flex:none}
.pdf b{display:block;font-weight:800}
.pdf span{font-size:.875rem;color:var(--sage)}


.hero-title .one-row{white-space:nowrap}
.hero-copy{padding-top:calc(var(--head-h) + 36px)}
/* numbers: four cards */
.cards4{display:grid;grid-template-columns:1.25fr 1fr 1fr 1.15fr;gap:18px}
.cards4 .stat b{font-size:clamp(3rem,4.6vw,4.5rem)}
.stat-plus{background:var(--pine-2)}
/* why now */
.why-head{display:grid;grid-template-columns:1.1fr .9fr;gap:24px 72px;align-items:end}
.why-head .lead{color:var(--ink-muted);max-width:30em}
.why-stats{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:clamp(40px,5vw,64px)}
.why-stat{background:var(--white);border-radius:16px;padding:30px 32px 26px;box-shadow:0 1px 0 var(--mist-2),0 18px 40px rgba(11,36,22,.07)}
.why-stat b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:clamp(3.5rem,5.5vw,5.5rem);line-height:.9;color:var(--fairway)}
.why-stat p{margin:12px 0 0;font-weight:600;font-size:1.0625rem;max-width:26em}
.why-stat cite{display:block;margin-top:12px;font:600 .8125rem/1.3 var(--body);font-style:normal;color:var(--ink-muted)}
/* earn: free marketing note */
.share-note{margin:28px 0 0;padding:18px 22px;border-radius:12px;border:1.5px dashed var(--mist-2);color:var(--ink-muted)}
.share-note b{color:var(--pine)}
/* calculator quick picks */
.presets{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.presets button{min-height:36px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);font:700 .8125rem/1 var(--body);color:var(--sage)}
.presets button:hover{border-color:var(--sage);color:var(--white)}
.presets button[aria-pressed="true"]{background:var(--turf);border-color:var(--turf);color:var(--pine)}
#offer,#faq,#math{scroll-margin-top:calc(var(--head-h) + 20px)}
.demo .lead{margin-top:24px;color:var(--sage)}
.why-head h2{font-size:clamp(2.5rem,4.6vw,4.5rem)}
@media (max-width:1050px){
  .earn{grid-template-columns:1fr 1fr;row-gap:22px}
  .earn div:nth-child(3){padding-left:0;border-left:0}
  .cards4{grid-template-columns:1fr 1fr}
}
@media (max-width:900px){
  .hero{display:block;min-height:0;max-height:none;--pin-x:72%;--pin-y:80%;}
  .hero-media{position:relative;overflow:hidden;height:clamp(250px,36svh,400px)}
  .stage{height:max(125%, calc(100vw * 1.6 * .5628))}
  .hero-shade{background:linear-gradient(0deg,var(--pine) 0,rgba(11,36,22,0) 22%)}
  .hero-stars{width:100%;height:40%}
  .readout{left:14px;top:14px}.ro-val{font-size:2.25rem}.ro-pay b{font-size:1.5rem}
  .hero-copy{padding:6px 0 56px}
  .hero-title{font-size:clamp(2.4rem,calc((100vw - 40px)/5.15),7rem)}
  .cta-row .btn{flex:1 1 auto}
  .cards4,.how-grid,.calc,.demo-grid,.why-head,.why-stats{grid-template-columns:1fr}
  .earn{grid-template-columns:1fr}.earn div,.earn div + div{padding:18px 0 0;border-left:0}
  .fields,.included ul{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){
  .anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .ticks-row,.anim .ro-grid,.anim .ro-pay,.anim .m-ring{opacity:1!important;transform:none!important}
  .anim .m-line{stroke-dashoffset:0!important}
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
  const $ = id => document.getElementById(id);

  const ro = document.querySelector('[data-count]');
  const fmtIn = n => n < 12 ? \`\${n}″\` : \`\${Math.floor(n / 12)}′ \${n % 12}″\`;
  if (!reduce) { ro.textContent = fmtIn(0); setTimeout(() => { const t0 = performance.now(); const step = now => { const p = Math.min(1, (now - t0) / 700); ro.textContent = fmtIn(Math.round(5 * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, 1850); }

  const tv = $('tv');
  if (!reduce) new IntersectionObserver(([e]) => { if (e.isIntersecting) tv.play().catch(() => {}); else tv.pause(); }, {threshold: .4}).observe(tv); else tv.controls = true;

  /* calculator: golfers a week x share entering x $20 x 35% x 4 weeks */
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const calc = () => {
    const g = +$('golfers').value, e = +$('enter').value;
    for (const id of ['golfers', 'enter']) { const el = $(id); el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); }
    $('o-golfers').textContent = g.toLocaleString('en-US'); $('o-enter').textContent = e + '%';
    document.querySelectorAll('.presets button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.enter === e));
    const m = g * e / 100 * 20 * 0.35 * 4;
    $('o-month').textContent = money(m);
    $('o-eq').innerHTML = \`<b>\${g.toLocaleString('en-US')}</b> golfers × <b>\${e}%</b> = <b>\${Math.round(g * e / 100).toLocaleString('en-US')}</b> entries a week × <b>$20</b> × <b>35%</b> × <b>4</b> weeks = <b>\${money(m)}</b> a month.\`;
  };
  ['golfers', 'enter'].forEach(id => $(id).addEventListener('input', calc));
  document.querySelectorAll('.presets button').forEach(b => b.addEventListener('click', () => { $('enter').value = b.dataset.enter; calc(); }));
  calc();

  /* demo form: opens an email to sales */
  const form = $('demo-form');
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\\S+@\\S+\\.\\S+$/.test(i.value)));
    const done = $('form-done');
    if (bad) { bad.focus(); done.style.display = 'block'; done.textContent = bad.type === 'email' ? 'Enter an email address like name@yourclub.com.' : 'Fill in ' + bad.previousElementSibling.textContent.replace(/\\(optional\\)/, '').trim().toLowerCase() + ' to book your demo.'; return; }
    const d = Object.fromEntries(new FormData(form));
    const body = [\`Course: \${d.course}\`, \`Name: \${d.name}\`, \`Email: \${d.email}\`, d.phone ? \`Phone: \${d.phone}\` : '', \`Par 3s: \${d.par3}\`, '', \`Calculator on the page: \${$('o-golfers').textContent} golfers a week, \${$('o-enter').textContent} enter = \${$('o-month').textContent} a month\`].filter(Boolean).join('\\n');
    location.href = 'mailto:sales@TEESHOT.ai?subject=' + encodeURIComponent('Demo request: ' + d.course) + '&body=' + encodeURIComponent(body);
    done.style.display = 'block'; done.textContent = 'Your email app should open with your details filled in. Send it and we’ll reply within one business day.';
  });
})();
`,
];
