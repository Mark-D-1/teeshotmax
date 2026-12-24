/* Auto-generated */
export const title = "For Golf Courses · TeeShot.ai";
export const description = "Camera stations on one par 3 run paid skill contests. Your club earns up to 35% of every entry. $0 to install, no staff time, no prize liability.";
export const bodyClass = "anim";
export const section = "mobile";
export const pageId = "for-courses";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-style:normal;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-normal.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --fairway-hover:#0E7A37; --turf:#FFE14D; --flag:#FFE14D;
  --white:#FFFFFF; --mist:#EEF5EF; --mist-2:#DCEAE0; --sage:#B5CBBC; --ink-muted:#4E6656;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:20px; --head-h:60px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:var(--head-h)}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.55 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,video,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input,select{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:3px;border-radius:4px}
.on-light :focus-visible,.on-mist :focus-visible{outline-color:var(--pine)}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.app{position:relative;max-width:var(--app);margin:0 auto;background:var(--pine);min-height:100svh;overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}

/* type */
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.h2{font-size:clamp(2.5rem,11vw,3.4rem)}
.lead{font-size:1.0625rem;line-height:1.6;margin:16px 0 0}
.eyebrow{display:inline-flex;font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 16px;padding-left:10px;border-left:4px solid var(--turf)}
.red-word{color:var(--turf)}
.on-light,.on-mist{color:var(--pine)}
.on-light .red-word,.on-mist .red-word{color:var(--fairway)}
.on-light .eyebrow,.on-mist .eyebrow{border-left-color:var(--fairway)}
.on-light .lead,.on-mist .lead{color:var(--ink-muted)}
.on-navy .lead{color:var(--sage)}
.fine{font-size:.78rem;line-height:1.5;color:var(--ink-muted);margin:18px 0 0}
.on-navy .fine{color:var(--sage)}
.nw{white-space:nowrap}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 20px;border-radius:8px;font:800 1.0625rem/1 var(--body);white-space:nowrap;transition:background-color .2s,transform .15s}
.btn:active{transform:scale(.98)}
.btn .i{width:20px;height:20px}
.btn-red{background:var(--flag);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18)}
.btn-red:hover{background:var(--fairway-hover)}
.btn-ghost{border:1.5px solid rgba(255,255,255,.55);color:var(--white)}
.btn-block{width:100%}
.round{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(11,36,22,.55);border:1px solid rgba(255,255,255,.35)}
.round svg{width:18px;height:18px}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 12px 0 var(--pad);background:rgba(11,36,22,.97);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.brand{display:flex;align-items:center;gap:10px}
.brand img{height:22px;width:auto}
.brand span{font:800 .625rem/1.1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--sage);padding-left:10px;border-left:1px solid var(--line)}
.menu-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.menu-btn svg{width:22px;height:22px}
.drawer{position:fixed;inset:0;z-index:50;display:none}
.drawer.is-open{display:block}
.drawer-scrim{position:absolute;inset:0;background:rgba(7,26,15,.62)}
.drawer-panel{position:absolute;top:0;bottom:0;right:max(0px,calc((100vw - var(--app)) / 2));width:min(330px,86vw);background:var(--pine-2);padding:16px 22px 32px;display:flex;flex-direction:column;overflow-y:auto}
.drawer-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.drawer-panel nav a{display:block;padding:14px 0;font:600 1.0625rem/1.2 var(--body);border-bottom:1px solid rgba(255,255,255,.07)}
.drawer-panel .btn{margin-top:22px}

/* hero */
.hero{position:relative;height:max(660px,calc(100svh - var(--head-h)));overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
.stage{position:absolute;left:74%;top:min(34%, calc(100% - 500px));height:60%;aspect-ratio:1672/941;transform:translate(-76.56%,-76.09%)}
.stage img,.stage svg{position:absolute;inset:0;width:100%;height:100%}
.stage svg{overflow:visible}
.hero-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(11,36,22,.5) 0,rgba(11,36,22,0) 16%),linear-gradient(0deg,var(--pine) 0,var(--pine) 55%,rgba(11,36,22,.6) 60%,rgba(11,36,22,0) 68%)}
.hero-stars{position:absolute;left:0;top:0;width:70%;height:30%;background-image:var(--mow);opacity:.1;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.readout{position:absolute;z-index:2;left:14px;top:14px;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.ro-grid{display:grid;grid-template-columns:auto auto}
.ro-top{grid-column:1/-1;display:flex;align-items:center;gap:10px;background:var(--pine);padding:7px 12px 7px 0;border-left:4px solid var(--turf);font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;white-space:nowrap}
.rec{display:inline-flex;align-items:center;gap:6px;background:var(--fairway);padding:5px 8px 5px 7px;margin-left:8px;font:800 .6875rem/1 var(--body);letter-spacing:.12em}
.rec i{width:7px;height:7px;border-radius:50%;background:var(--white);animation:blink 1.2s steps(2,start) infinite}
.ro-val{background:var(--white);color:var(--pine);padding:6px 12px 4px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.25rem;line-height:1;font-variant-numeric:tabular-nums;min-width:4.2ch}
.ro-sub{display:flex;align-items:center;background:var(--pine-2);color:var(--flag);padding:0 12px;font:800 .6875rem/1.25 var(--body);letter-spacing:.13em;text-transform:uppercase}
.ro-pay{display:flex;align-items:baseline;justify-content:space-between;gap:12px;background:var(--fairway);padding:7px 12px 8px;border-left:4px solid var(--white)}
.ro-pay b{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.5rem;line-height:1}
.ro-pay span{font:800 .625rem/1.3 var(--body);letter-spacing:.1em;text-transform:uppercase;text-align:right}
.m-line{stroke:var(--turf);stroke-width:4;stroke-linecap:round;fill:none;vector-effect:non-scaling-stroke}
.m-ring{fill:none;stroke:var(--white);stroke-width:2;vector-effect:non-scaling-stroke}
.m-pulse{opacity:0;fill:none;stroke:var(--turf);stroke-width:2.5;vector-effect:non-scaling-stroke}
.hero-copy{position:relative;z-index:2;padding:0 var(--pad) 26px}
.hero-title{font-size:clamp(2.4rem,calc((min(100vw,480px) - 2*var(--pad))/5.15),5.2rem);line-height:.84}
.hero-title span{display:block}
.hero-title .one-row{white-space:nowrap}
.hero-sub{margin:14px 0 20px;color:rgba(255,255,255,.88);font-size:1rem}
.cta-row{display:grid;grid-template-columns:1.35fr 1fr;gap:10px}
.cta-row .btn{padding:0 14px}
.ticks-row{display:flex;flex-wrap:wrap;gap:8px 16px;margin:18px 0 0;padding:0;list-style:none}
.ticks-row li{display:flex;align-items:center;gap:7px;font-weight:700;font-size:.875rem}
.ticks-row svg{width:16px;height:16px;color:var(--turf)}
@keyframes blink{to{visibility:hidden}}
.anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .ticks-row{opacity:0;transform:translateY(20px);animation:rise .7s cubic-bezier(.2,.7,.2,1) forwards}
.anim .hero-title span:nth-child(2){animation-delay:.07s}.anim .hero-title span:nth-child(3){animation-delay:.14s}
.anim .hero-sub{animation-delay:.24s}.anim .cta-row{animation-delay:.32s}.anim .ticks-row{animation-delay:.4s}
.anim .m-ring{transform-box:fill-box;transform-origin:center;opacity:0;animation:pop .5s cubic-bezier(.3,1.5,.5,1) .5s forwards}
.anim .m-line{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .85s cubic-bezier(.5,0,.2,1) .8s forwards}
.anim .m-pulse{transform-box:fill-box;transform-origin:center;animation:pulse 1.4s ease-out 1.6s 2}
.anim .ro-grid{opacity:0;transform:translateY(-10px);animation:rise .5s cubic-bezier(.2,.7,.2,1) 1.7s forwards}
.anim .ro-pay{opacity:0;transform:translateY(-6px);animation:rise .5s cubic-bezier(.2,.7,.2,1) 2.6s forwards}
@keyframes rise{to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes pulse{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}

/* sections */
.sec{position:relative;padding:60px var(--pad)}
.on-light{background:var(--white)}
.on-mist{background:var(--mist)}
.on-navy{background:var(--pine)}

/* proposal */
.stat{border-radius:14px;padding:22px 22px 24px;background:var(--pine);color:var(--white);position:relative;overflow:hidden}
.stat b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.4rem;line-height:.9;color:var(--flag)}
.stat p{margin:10px 0 0;color:var(--sage);font-size:.9375rem}
.stat-hero{background:var(--fairway);margin-top:26px}
.stat-hero b{color:var(--white);font-size:4.2rem}
.stat-hero p{color:rgba(255,255,255,.92)}
.stat-hero::after{content:"";position:absolute;right:-8px;top:-8px;width:60%;height:70%;background-image:var(--mow);opacity:.14;-webkit-mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%);mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%)}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.pair .stat b{font-size:2.5rem}
.qa{margin:28px 0 0;border-top:2px solid var(--pine)}
.qa div{padding:18px 0;border-bottom:1px solid var(--mist-2)}
.qa h3{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--fairway);margin:0 0 8px}
.qa p{margin:0;font-weight:600}

/* swipe rails */
.rail{display:grid;grid-auto-flow:column;grid-auto-columns:84%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scroll-padding-inline:var(--pad);padding:6px var(--pad) 12px;margin:26px calc(-1 * var(--pad)) 0;scrollbar-width:none}
.rail::-webkit-scrollbar{display:none}
.rail > *{scroll-snap-align:start}
.rail-dots{display:flex;justify-content:center;gap:6px;margin-top:6px}
.rail-dots span{width:16px;height:4px;border-radius:2px;background:#C2D6C8;transition:width .2s,background-color .2s}
.on-navy .rail-dots span{background:var(--line)}
.rail-dots span.on{width:30px;background:var(--fairway)}
.on-navy .rail-dots span.on{background:var(--turf);color:var(--pine)}

/* why now */
.fact{border-radius:14px;background:var(--pine-2);border:1px solid var(--line);padding:22px;display:flex;flex-direction:column;min-height:260px}
.fact b{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:4.5rem;line-height:.86}
.fact p{margin:12px 0 0;font-weight:600}
.fact cite{margin-top:auto;padding-top:14px;font:600 .8125rem/1.4 var(--body);font-style:normal;color:var(--flag)}

/* saturday */
.day{list-style:none;margin:26px 0 0;padding:0;position:relative}
.day::before{content:"";position:absolute;left:9px;top:8px;bottom:30px;width:2px;background:none}
.day li{position:relative;padding:0 0 24px 40px}
.day li::before{content:"";position:absolute;left:0;top:3px;width:20px;height:20px;border-radius:50%;background:var(--white);border:3px solid var(--pine)}
.day li:nth-child(3)::before,.day li:last-child::before{background:var(--fairway);border-color:var(--fairway)}
.day time{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.6rem;line-height:1;text-transform:uppercase;color:var(--fairway);margin-bottom:6px}
.day p{margin:0;color:var(--ink-muted)}
.day li:last-child p{color:var(--pine);font-weight:700}

/* how it works cards */
.part{background:var(--white);border-radius:14px;overflow:hidden;box-shadow:0 1px 0 var(--mist-2),0 14px 30px rgba(11,36,22,.08);display:flex;flex-direction:column}
.part figure{margin:0;height:230px;background:var(--pine);overflow:hidden;position:relative}
.part figure img{width:100%;height:100%;object-fit:cover}
.part figure.top img{object-position:top}
.part figure.sms{background:#000;display:grid;place-items:center;padding:14px}
.part figure.sms img{height:auto;object-fit:contain}
.part figure.dash img{object-position:left top}
.part-body{padding:18px 18px 20px;display:flex;gap:12px;align-items:flex-start}
.num{flex:none;width:32px;height:32px;border-radius:50%;background:var(--fairway);color:var(--white);display:grid;place-items:center;font:800 .9375rem/1 var(--body)}
.part h3{font:800 1.125rem/1.25 var(--body);margin:2px 0 4px}
.part p{margin:0;color:var(--ink-muted);font-size:.9375rem}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.chip{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border-radius:999px;background:var(--white);border:1px solid var(--mist-2);font:700 .8125rem/1 var(--body);color:var(--pine)}
.chip svg{width:14px;height:14px;color:var(--fairway)}

/* on the hole */
.render{margin:26px auto 0;border-radius:16px;overflow:hidden;background:#05070d;box-shadow:0 0 0 1px var(--line);max-width:340px}
.render img{width:100%;height:auto}
.points{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:18px 16px}
.points li{border-top:2px solid var(--turf);padding-top:12px}
.points b{display:block;font:800 .9875rem/1.25 var(--body);margin-bottom:4px}
.points span{color:var(--sage);font-size:.875rem}

/* stories player */
.story{position:relative;margin:26px -8px 0;aspect-ratio:9/16;border-radius:22px;overflow:hidden;background:var(--pine-2);box-shadow:0 20px 50px rgba(11,36,22,.25);user-select:none;-webkit-user-select:none}
.story video{width:100%;height:100%;object-fit:cover}
.story::before{content:"";position:absolute;inset:0 0 auto 0;height:70px;background:linear-gradient(180deg,rgba(7,26,15,.55),rgba(7,26,15,0));z-index:1;pointer-events:none}
.segs{position:absolute;z-index:3;top:10px;left:12px;right:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.seg{height:3px;border-radius:2px;background:rgba(255,255,255,.38);overflow:hidden}
.seg i{display:block;height:100%;background:var(--turf);transform-origin:left;transform:scaleX(0);color:var(--pine)}
.tap{position:absolute;z-index:2;top:40px;bottom:96px}
.tap-prev{left:0;width:34%}.tap-next{right:0;width:66%}
.story-foot{position:absolute;z-index:3;inset:auto 0 0 0;padding:64px 14px 14px 16px;background:linear-gradient(0deg,rgba(7,26,15,.9),rgba(7,26,15,0));display:flex;align-items:flex-end;justify-content:space-between;gap:10px;color:var(--white)}
.story-count{margin:0 0 6px;font:800 .6875rem/1 var(--body);letter-spacing:.16em;color:var(--sage)}
.story-foot h3{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.125rem;line-height:.9;text-transform:uppercase;margin:0}
.story-ctrls{display:flex;gap:6px}

/* clubhouse */
.tv{margin:26px -8px 0;border-radius:12px;padding:6px;background:#04060c;box-shadow:0 0 0 1px var(--line),0 24px 50px rgba(0,0,0,.45)}
.tv video{width:100%;height:auto;border-radius:6px;aspect-ratio:16/9;object-fit:cover;background:#000}
.list3{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:16px}
.list3 li{display:grid;grid-template-columns:auto 1fr;gap:2px 12px}
.list3 .num{grid-row:span 2}
.list3 b{font:800 1.0625rem/1.3 var(--body)}
.list3 span{color:var(--sage);font-size:.9375rem}

/* earn */
.way{background:var(--mist);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.way figure{margin:0;height:230px;background:#000;display:grid;place-items:center;overflow:hidden}
.way figure img{width:100%;height:100%;object-fit:cover;object-position:top}
.way figure.sms{padding:14px}.way figure.sms img{height:auto;object-fit:contain}
.way figure.big{background:var(--fairway);color:var(--white);text-align:center;position:relative;align-content:center}
.way figure.big::after{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.12}
.way figure.big b{position:relative;display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:6rem;line-height:.85}
.way figure.big span{position:relative;display:block;font:800 .6875rem/1.3 var(--body);letter-spacing:.14em;text-transform:uppercase;margin-top:6px}
.way div{padding:18px 18px 20px}
.way h3{display:flex;align-items:center;gap:10px;font:800 1.125rem/1.2 var(--body);margin:0 0 6px}
.way h3 i{font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--pine);color:var(--white);display:grid;place-items:center;font-size:.8125rem}
.way p{margin:0;color:var(--ink-muted);font-size:.9375rem}
.plus{margin:20px 0 0;padding:18px 18px;border-radius:12px;background:var(--pine);color:var(--white)}
.plus b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.5rem;line-height:1;color:var(--flag);margin-bottom:6px}

/* math */
.result{position:sticky;top:calc(var(--head-h) + 8px);z-index:5;margin:24px 0 0;background:var(--white);color:var(--pine);border-radius:14px;padding:16px 18px;box-shadow:0 18px 40px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:space-between;gap:12px}
.result small{display:block;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--fairway)}
.result p{margin:2px 0 0;font-size:.8125rem;color:var(--ink-muted);font-weight:600}
.result output{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.1rem;line-height:.9;font-variant-numeric:tabular-nums}
.inputs{margin-top:18px;background:var(--pine-2);border:1px solid var(--line);border-radius:14px;padding:20px 18px 6px}
.slider{margin-bottom:22px}
.slider label{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-weight:700;margin-bottom:8px}
.slider output{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.75rem;line-height:1;font-variant-numeric:tabular-nums}
.slider small{display:block;color:var(--sage);font-size:.78rem;margin-top:6px}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:32px;background:transparent;margin:0}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--turf) var(--p,50%),var(--line) var(--p,50%))}
input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--turf) var(--p,50%),var(--line) var(--p,50%))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;background:var(--white);border:4px solid var(--turf);margin-top:-11px;box-shadow:0 2px 8px rgba(0,0,0,.4)}
input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--white);border:4px solid var(--turf)}
.marks{display:flex;justify-content:space-between;font:600 .6875rem/1.2 var(--body);color:var(--sage);margin-top:2px}
.eq{margin:16px 0 0;font:600 .875rem/1.65 var(--body);color:var(--sage)}
.eq b{color:var(--white)}
.compare{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:16px}
.compare div{background:var(--pine-2);border:1px solid var(--line);border-radius:10px;padding:10px 10px 8px}
.compare small{display:block;font:800 .625rem/1.2 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--sage)}
.compare b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.5rem;line-height:1.1;font-variant-numeric:tabular-nums}

/* offer */
.zero{margin-top:26px;background:var(--pine);color:var(--white);border-radius:16px;padding:24px 22px;position:relative;overflow:hidden}
.zero::before{content:"";position:absolute;right:0;top:0;width:70%;height:55%;background-image:var(--mow);opacity:.1}
.zero small{position:relative;font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--flag)}
.zero .z{position:relative;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:6.5rem;line-height:.85;margin:10px 0 2px}
.zero p{position:relative;margin:0;color:var(--sage);font-weight:600}
.terms{position:relative;list-style:none;margin:18px 0 0;padding:16px 0 0;border-top:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr;gap:10px}
.terms li{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.9375rem}
.terms svg{width:16px;height:16px;color:var(--turf);flex:none}
.stack{margin-top:12px;background:var(--mist);border-radius:16px;padding:20px 18px}
.stack h3{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--fairway);margin:0 0 6px}
.stack ul{list-style:none;margin:0;padding:0}
.stack li{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--mist-2);font-weight:600;font-size:.9375rem}
.stack li:last-child{border-bottom:0}
.tick{flex:none;width:24px;height:24px;border-radius:50%;background:var(--fairway);color:var(--white);display:grid;place-items:center;margin-top:1px}
.tick svg{width:13px;height:13px}
.timing{margin:18px 0 14px;font-size:.9375rem}

/* plan */
.plan{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:12px}
.plan li{background:var(--white);border-radius:14px;padding:20px 20px 22px;border-left:5px solid var(--fairway);box-shadow:0 12px 28px rgba(11,36,22,.07);display:grid;grid-template-columns:auto 1fr;gap:4px 14px}
.plan .stepno{grid-row:span 2;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3rem;line-height:.9;color:var(--fairway)}
.plan h3{font:800 1.125rem/1.25 var(--body);margin:2px 0 0}
.plan p{margin:0;color:var(--ink-muted);font-size:.9375rem}

/* faq */
.faq{margin-top:22px}
.faq details{border-bottom:1px solid var(--mist-2)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;font:800 1.0625rem/1.35 var(--body)}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"";flex:none;width:12px;height:12px;border-right:2.5px solid var(--fairway);border-bottom:2.5px solid var(--fairway);transform:rotate(45deg) translate(-3px,-3px);transition:transform .2s}
.faq details[open] summary::after{transform:rotate(225deg) translate(-3px,-3px)}
.faq details p{margin:0 0 18px;color:var(--ink-muted)}

/* next step + form */
.next{background:var(--pine);overflow:hidden}
.stakes{display:grid;gap:10px;margin-top:22px}
.stakes div{border-radius:12px;padding:16px 18px}
.stakes small{display:block;font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin-bottom:8px}
.stakes p{margin:0;font-weight:600}
.wait{background:var(--pine-2);border:1px solid var(--line)}.wait small{color:var(--sage)}
.start{background:var(--fairway)}
.form{margin-top:26px;background:var(--white);color:var(--pine);border-radius:16px;padding:22px 18px}
.form h3{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.25rem;line-height:.95;text-transform:uppercase;margin:0 0 6px}
.form > p{margin:0 0 18px;color:var(--ink-muted)}
.fields{display:grid;gap:14px}
.field{display:grid;gap:6px}
.field label{font:700 .875rem/1.2 var(--body)}
.field label span{font-weight:500;color:var(--ink-muted)}
.field input,.field select{height:52px;border-radius:10px;border:1.5px solid #C8DACD;background:var(--white);padding:0 14px;font-size:1rem;color:var(--pine)}
.field input:focus,.field select:focus{outline:none;border-color:var(--pine);box-shadow:0 0 0 3px rgba(255,225,77,.45)}
.form .btn{width:100%;margin-top:20px}
.form-note{margin:12px 0 0;font-size:.78rem;color:var(--ink-muted);text-align:center}
.form-done{display:none;margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--mist);font-weight:600;font-size:.9375rem}
.contact{margin:22px 0 0;color:var(--sage);font-size:.9375rem}
.contact a{color:var(--white);font-weight:800;border-bottom:2px solid var(--turf)}

/* footer + dock */
.foot{background:var(--pine-deep);color:var(--sage);padding:44px var(--pad) calc(110px + env(safe-area-inset-bottom))}
.foot .brand img{height:22px}
.foot-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px 20px;margin-top:28px}
.foot h4{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:0 0 12px}
.foot ul{list-style:none;margin:0;padding:0}
.foot li a{display:block;padding:7px 0;font-size:.9375rem}
.foot-base{margin:30px 0 0;padding-top:18px;border-top:1px solid rgba(255,255,255,.1);font-size:.8125rem}
.dock{position:fixed;z-index:30;bottom:0;left:50%;width:min(var(--app),100%);transform:translate(-50%,110%);transition:transform .3s cubic-bezier(.2,.7,.2,1);padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:rgba(11,36,22,.95);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.dock.show{transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .anim .hero-title span,.anim .hero-sub,.anim .cta-row,.anim .ticks-row,.anim .ro-grid,.anim .ro-pay,.anim .m-ring{opacity:1!important;transform:none!important}
  .anim .m-line{stroke-dashoffset:0!important}
}

.steps{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:12px}
.steps li{display:grid;grid-template-columns:76px 1fr;gap:14px;align-items:center;background:var(--pine-2);border:1px solid var(--line);border-radius:14px;padding:10px 14px 10px 10px}
.steps figure{margin:0;width:76px;height:76px;border-radius:10px;overflow:hidden;background:#000}
.steps figure img{width:100%;height:100%;object-fit:cover}
.steps li:first-child figure img{object-position:top}
.steps li:last-child figure img{object-position:left top}
.steps h3{display:flex;align-items:center;gap:8px;font:800 1rem/1.25 var(--body);margin:0 0 3px}
.steps h3 i{font-style:normal;flex:none;width:24px;height:24px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-size:.75rem}
.steps p{margin:0;color:var(--sage);font-size:.875rem}
.tv-cap{margin:12px 0 0;color:var(--sage);font-size:.875rem}
.tv-cap b{color:var(--white)}
.earn4{list-style:none;margin:22px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.earn4 li{background:var(--mist);border-radius:12px;padding:14px}
.earn4 b{display:flex;align-items:center;gap:8px;font:800 1rem/1.2 var(--body);margin-bottom:4px}
.earn4 b i{font-style:normal;flex:none;width:24px;height:24px;border-radius:50%;background:var(--pine);color:var(--white);display:grid;place-items:center;font-size:.75rem}
.earn4 li:first-child{background:var(--fairway);color:var(--white)}
.earn4 li:first-child b i{background:var(--white);color:var(--fairway)}
.earn4 span{font-size:.875rem;color:var(--ink-muted)}
.earn4 li:first-child span{color:rgba(255,255,255,.92)}
.calc-box{margin-top:26px;background:var(--pine);color:var(--white);border-radius:16px;padding:20px 18px}
.calc-box h3{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--flag);margin:0 0 14px}
.calc-box .result{position:static;margin:0 0 18px;box-shadow:none}
.calc-box .eq{margin:6px 0 0}
.assume{margin:0 0 6px;font-size:.78rem;color:var(--sage)}
.included{margin:22px 0 0;padding:16px 16px;border-radius:12px;background:var(--pine-2);border:1px solid var(--line)}
.included p{margin:0 0 10px;font-weight:700}
.included ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.included li{display:flex;align-items:center;gap:8px;font-weight:600;font-size:.9375rem}
.included svg{width:16px;height:16px;color:var(--turf);flex:none}
.qa3{margin:20px 0 0;display:grid;gap:12px}
.qa3 div{border-top:1px solid var(--line);padding-top:12px}
.qa3 b{display:block;font-weight:800;margin-bottom:2px}
.qa3 span{color:var(--sage);font-size:.9375rem}
.pdf{display:flex;align-items:center;gap:12px;margin-top:14px;padding:14px;border-radius:12px;border:1.5px dashed var(--line);color:var(--white)}
.pdf svg{width:26px;height:26px;color:var(--turf);flex:none}
.pdf b{display:block;font-weight:800}
.pdf span{font-size:.875rem;color:var(--sage)}
.nums{padding-top:40px;padding-bottom:44px}
.stat-plus{margin-top:10px}
.stat-plus b{font-size:2.9rem}
.why .lead{margin-top:14px}
.why-stats{display:grid;gap:10px;margin-top:22px}
.why-stat{background:var(--white);border-radius:14px;padding:18px 18px 16px;box-shadow:0 1px 0 var(--mist-2),0 12px 26px rgba(11,36,22,.07)}
.why-stat b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.1rem;line-height:.9;color:var(--fairway)}
.why-stat p{margin:8px 0 0;font-weight:600;line-height:1.45}
.why-stat cite{display:block;margin-top:8px;font:600 .75rem/1.3 var(--body);font-style:normal;color:var(--ink-muted)}
.share-note{margin:10px 0 0;padding:14px 16px;border-radius:12px;border:1.5px dashed var(--mist-2);font-size:.9375rem;line-height:1.5;color:var(--ink-muted)}
.share-note b{color:var(--pine)}
.presets{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.presets button{min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid var(--line);font:700 .78rem/1 var(--body);color:var(--sage)}
.presets button[aria-pressed="true"]{background:var(--turf);border-color:var(--turf);color:var(--pine)}
#offer,#faq{scroll-margin-top:calc(var(--head-h) + 16px)}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const drawer = $('drawer'), menuBtn = document.querySelector('.menu-btn');
  const setMenu = open => { drawer.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; (open ? drawer.querySelector('.round') : menuBtn).focus(); };
  menuBtn.addEventListener('click', () => setMenu(true));
  drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false); });

  const ro = document.querySelector('[data-count]');
  const fmtIn = n => n < 12 ? \`\${n}″\` : \`\${Math.floor(n / 12)}′ \${n % 12}″\`;
  if (!reduce) { ro.textContent = fmtIn(0); setTimeout(() => { const t0 = performance.now(); const step = now => { const p = Math.min(1, (now - t0) / 700); ro.textContent = fmtIn(Math.round(5 * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, 1750); }

  const tv = $('tv');
  if (!reduce) new IntersectionObserver(([e]) => { if (e.isIntersecting) tv.play().catch(() => {}); else tv.pause(); }, {threshold: .5}).observe(tv); else tv.controls = true;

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

  const dock = $('dock'), seen = new Map();
  const io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); const show = ![...seen.values()].some(Boolean); dock.classList.toggle('show', show); dock.setAttribute('aria-hidden', !show); dock.querySelector('a').tabIndex = show ? 0 : -1; });
  [$('hero-cta'), $('demo-form'), document.querySelector('.foot')].forEach(el => io.observe(el));
})();
`,
];
