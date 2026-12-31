/* Auto-generated */
export const title = "TeeShot.ai · AI Coaching";
export const description = "";
export const bodyClass = "signed-in";
export const section = "web";
export const pageId = "coaching";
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
:root{--muted:#8FA897;--gold:#F2C94C}
[hidden]{display:none!important}
.kick{display:block;margin:0 0 10px;font:800 .75rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.co{position:relative;padding:clamp(20px,2.6vw,36px) 0 clamp(72px,8vw,112px);overflow-x:clip}
.co::before{content:"";position:absolute;left:0;top:0;width:55%;height:560px;background-image:var(--mow);opacity:.06;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.back{position:relative;display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 12px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage);transition:color .2s}
.back:hover{color:var(--white)}
.back svg{width:20px;height:20px}

/* title + score */
.co-top{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:28px 64px;align-items:end;margin-top:clamp(12px,2vw,24px)}
.co-top .chy{margin:0}
.page-h1{margin-top:22px;font-size:clamp(3.5rem,7vw,6.75rem)}
.panel{position:relative;border-radius:20px;background:var(--pine-2);border:1.5px solid var(--line);padding:clamp(20px,2.2vw,28px)}
.score{box-shadow:0 24px 60px rgba(0,0,0,.3)}
.score-top{display:flex;align-items:center;gap:20px}
.ring{position:relative;flex:none;width:104px;height:104px}
.ring svg{width:104px;height:104px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3.25rem;line-height:1}
.score-top small{display:block;font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.score-top .of{display:block;margin-top:8px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2rem;line-height:1;text-transform:uppercase}
.band-pill{display:inline-flex;align-items:center;height:26px;margin-top:10px;padding:0 10px;border-radius:6px;background:var(--white);color:var(--pine);font:800 .75rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.scale{position:relative;margin-top:22px}
.scale-bar{display:grid;grid-template-columns:45fr 25fr 30fr;gap:3px;height:10px}
.scale-bar i{border-radius:5px;background:var(--pine-3)}
.scale-bar i.on{background:var(--turf)}
.scale-lbl{display:grid;grid-template-columns:45fr 25fr 30fr;gap:3px;margin-top:8px;font-size:.8125rem;font-weight:700;color:var(--muted)}
.scale-lbl span.on{color:var(--white)}
.marker{position:absolute;top:-5px;width:4px;height:20px;margin-left:-2px;border-radius:2px;background:var(--white);box-shadow:0 0 0 2px var(--pine-2)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0;padding:0;list-style:none}
.chips li{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:7px;background:rgba(255,255,255,.06);border:1px solid var(--line);font-weight:700;font-size:.875rem}
.chips b{color:var(--gold)}

/* dashboard */
.dash{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-areas:
  "steps steps steps steps steps steps trace trace trace trace trace trace"
  "swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare swing-compare"
  "swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern swing-pattern"
  "vs vs vs vs vs vs vs vs drills drills drills drills";gap:24px;margin-top:clamp(32px,3.6vw,48px)}
#steps{grid-area:steps}
#trace{grid-area:trace}
#vs{grid-area:vs}
#drills{grid-area:drills}
#swing-compare{grid-area:swing-compare}
#swing-pattern{grid-area:swing-pattern}
.blk{scroll-margin-top:20px}

/* your swing, compared + your pattern */
.sc-cards{display:flex;flex-direction:column;gap:22px;margin-top:18px}
.sc-card{padding:18px;border-radius:16px;background:var(--pine);border:1.5px solid var(--line)}
.sc-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0}
.sc-card-title{margin:0;font-size:1.25rem;font-weight:800;line-height:1.25}
.sc-badge{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:6px;font:800 .6875rem/1 var(--body);letter-spacing:.08em;text-transform:uppercase;flex:none}
.sc-badge--fault{background:rgba(232,69,47,.18);color:#ff9a88;box-shadow:inset 0 0 0 1px rgba(232,69,47,.45)}
.sc-badge--little{background:rgba(242,201,76,.16);color:var(--gold);box-shadow:inset 0 0 0 1px rgba(242,201,76,.45)}
.sc-badge--strength{background:rgba(100,210,140,.14);color:#9dffc4;box-shadow:inset 0 0 0 1px rgba(100,210,140,.4)}
.sc-badge--pattern{background:rgba(255,255,255,.08);color:var(--white);box-shadow:inset 0 0 0 1px var(--line)}
.sc-badge--progress{background:rgba(100,210,140,.14);color:#9dffc4;box-shadow:inset 0 0 0 1px rgba(100,210,140,.4)}
.sc-img-btn{display:block;width:100%;margin:14px 0 0;padding:0;border:0;background:transparent;border-radius:12px;overflow:hidden;cursor:zoom-in;text-align:left}
.sc-img-btn img{display:block;width:100%;height:auto;object-fit:contain;border-radius:12px;background:var(--pine-3)}
.sc-caption{margin:12px 0 0;font-size:1.0625rem;font-weight:600;line-height:1.45}
.sc-legend{margin:10px 0 0;font-size:.8125rem;line-height:1.5;color:var(--muted)}
.sc-legend b{color:var(--sage);font-weight:800}
.sc-fix{margin-top:16px}
.sc-fix>b{display:block;margin-bottom:6px;font-size:.875rem;letter-spacing:.06em;text-transform:uppercase;color:var(--gold)}
.sc-drill{margin-top:14px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.04);overflow:hidden}
.sc-drill summary{padding:12px 14px;font-weight:800;cursor:pointer;list-style:none}
.sc-drill summary::-webkit-details-marker{display:none}
.sc-drill-in{padding:0 14px 14px;color:var(--sage);font-size:.9375rem;line-height:1.5}
.sc-drill-in ol{margin:8px 0 0;padding-left:18px}
.sc-drill-safety{color:var(--muted);font-size:.875rem}
.sc-drill-img{display:block;width:100%;max-width:280px;margin-top:12px;border-radius:10px}
.sc-pattern-card{margin-top:16px;padding:18px;border-radius:16px;background:var(--pine);border:1.5px solid var(--line)}
.sc-pattern-head{margin:12px 0 8px;font-size:1.375rem;font-weight:800}
.sc-try{margin:14px 0 0;padding:14px 16px;border-radius:12px;background:rgba(242,201,76,.1);border:1px solid rgba(242,201,76,.35);font-weight:600;line-height:1.45}
.sc-fs{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px 16px}
.sc-fs img{max-width:100%;max-height:100%;object-fit:contain;touch-action:pinch-zoom}
.sc-fs-close{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:1.75rem;line-height:1;cursor:pointer}
.ph{font-size:clamp(2.25rem,3.1vw,3rem)}
.sub{margin:10px 0 0;color:var(--sage)}
.split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:start;margin-top:20px}

/* video frame */
.vid{position:relative;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line);box-shadow:0 24px 50px rgba(0,0,0,.35)}
.vid video{width:100%;height:100%;object-fit:cover;cursor:pointer}
.vbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:32px 10px 10px;background:linear-gradient(180deg,transparent,rgba(7,26,15,.88))}
.vbtn{flex:none;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;transition:background-color .2s}
.vbtn:hover{background:rgba(255,255,255,.28)}
.vbtn svg{width:16px;height:16px}
.segs{flex:1;display:flex;gap:3px;height:22px;align-items:center}
.segs button{position:relative;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}
.segs button::before{content:"";position:absolute;inset:-8px 0}
.segs button i{position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);background:var(--turf)}
.track{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}
.track i{display:block;height:100%;width:0;background:var(--turf)}

/* steps */
.side{display:flex;flex-direction:column;gap:12px;min-width:0;align-self:stretch}
.steps-rail{display:flex;flex-direction:column;gap:6px}
.steps-rail button{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 14px 0 8px;border-radius:999px;border:1.5px solid var(--line);font-weight:800;font-size:.875rem;color:var(--sage);text-align:left;transition:background-color .15s,border-color .15s,color .15s}
.steps-rail button:hover{border-color:var(--sage);color:var(--white)}
.steps-rail button span{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--pine-3);color:var(--white);font-size:.75rem}
.steps-rail button[aria-selected="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}
.steps-rail button[aria-selected="true"] span{background:var(--fairway);color:var(--white)}
.tip{position:relative;padding:16px 16px 18px 22px;border-radius:16px;background:var(--pine);border:1.5px solid var(--line);overflow:hidden}
.tip::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--gold)}
.tip-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.kind{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:6px;background:rgba(242,201,76,.16);color:var(--gold);box-shadow:inset 0 0 0 1px rgba(242,201,76,.45);font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.count{font:800 .75rem/1 var(--body);letter-spacing:.08em;color:var(--muted)}
.tip h3{margin-top:12px;font-size:clamp(1.875rem,2.3vw,2.25rem)}
.tip p{margin:8px 0 0;font-size:1.0625rem;font-weight:600;line-height:1.4}
.nav3{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:8px;margin-top:auto}
.sq{height:52px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid var(--line);display:grid;place-items:center;transition:border-color .2s}
.sq:hover{border-color:var(--sage)}
.sq svg{width:20px;height:20px}
.sq[aria-disabled="true"]{opacity:.35;pointer-events:none}
.nav3 .btn{min-height:52px;padding:0 12px;font-size:1rem}
.nav3 .btn .i{width:18px;height:18px}
.nav3 .btn:hover .i{transform:translateY(3px)}

/* swing trace */
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:.875rem;font-weight:700;color:var(--sage)}
.legend span{display:inline-flex;align-items:center;gap:7px}
.legend i{width:20px;height:4px;border-radius:2px}
.saw{position:relative;padding:18px 18px 18px 28px;border-radius:16px;background:var(--pine);border:1px solid var(--line);overflow:hidden}
.saw::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.saw .kick{margin:0}
.saw p:last-child{margin:8px 0 0;font-size:1.0625rem;line-height:1.55}

/* you vs pro */
#vs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-template-areas:"txt pair" "cap pair";grid-template-rows:auto 1fr;gap:0 32px}
.vs-txt{grid-area:txt}
.vs-wrap{grid-area:pair;position:relative;align-self:start}
.vs-cap{grid-area:cap;align-self:end;padding-top:20px}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.side-pic{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--pine-3);border:1.5px solid var(--line);margin:0}
.side-pic img{width:100%;height:100%;object-fit:cover}
.side-pic .chy{position:absolute;left:10px;top:10px}
.side-pic.pro{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;border-style:dashed;text-align:center;background:none}
.side-pic.pro svg{width:60px;height:60px;color:var(--line)}
.side-pic.pro b{font-size:1rem}
.side-pic.pro small{color:var(--muted);font-size:.875rem;line-height:1.4}
.vs-badge{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-6deg);z-index:2;padding:5px 12px 4px;border-radius:6px;background:var(--fairway);font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.75rem;line-height:1;box-shadow:0 0 0 3px var(--pine-2)}
.pos-cap{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid var(--line)}
.pos-cap b{font-size:1.0625rem}
.pos-cap span{color:var(--muted);font-size:.875rem;font-weight:700}
.vs-cap p{margin:6px 0 0;color:var(--sage)}

/* drills */
.drill{display:grid;grid-template-columns:112px 1fr;gap:16px;align-items:start;margin-top:20px;padding:14px;border-radius:16px;background:var(--pine);border:1.5px solid var(--line)}
.drill img{width:112px;height:150px;border-radius:10px;object-fit:cover}
.drill .kick{margin:2px 0 0}
.drill-video{position:relative;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:#0c1512;cursor:pointer}
.drill-video video,.drill .drill-video img,.drill-video img{display:block;width:100%;height:100%;object-fit:cover;border-radius:0;margin:0}
.drill-play{position:absolute;left:12px;bottom:12px;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border:0;border-radius:999px;background:rgba(8,16,13,.82);color:#fff;font:inherit;font-weight:800;font-size:.9375rem;cursor:pointer}
.drill-play svg{width:22px;height:22px;fill:currentColor}
.drill-play:focus-visible{outline:3px solid #fff;outline-offset:2px}
.drill-video.on .drill-play{opacity:0}
.drill-video.on .drill-play:focus-visible{opacity:1}
.sc-drill-in .drill-video{max-width:320px;margin-top:12px}
.drill--video{grid-template-columns:minmax(0,1fr)}
.drill--video .drill-video{width:100%;max-width:400px}
.drill b{display:block;font-size:1.125rem;margin-top:4px}
.drill ol{margin:8px 0 0;padding:0 0 0 18px;color:var(--sage)}

@media (max-width:1180px){
  .co-top{grid-template-columns:minmax(0,1fr) minmax(0,500px);gap:28px 40px}
  .dash{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"steps steps" "trace vs" "swing-compare swing-compare" "swing-pattern swing-pattern" "trace drills"}
  #steps .split{grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:28px}
  #trace .split{grid-template-columns:minmax(0,1fr);gap:16px}
  #trace .vid{width:min(100%,320px);margin-inline:auto}
  #vs{grid-template-columns:minmax(0,1fr);grid-template-areas:"txt" "pair" "cap";grid-template-rows:auto;align-content:start}
  .vs-wrap{margin-top:18px}
  .vs-cap{align-self:start;padding-top:16px}
}
@media (max-width:900px){
  .co-top{grid-template-columns:1fr;align-items:start}
  .page-h1{margin-top:14px}
  .dash{grid-template-columns:minmax(0,1fr);grid-template-areas:"steps" "vs" "trace" "swing-compare" "swing-pattern" "drills";gap:20px;margin-top:20px}
  .split,#steps .split,#trace .split{grid-template-columns:minmax(0,1fr);gap:12px;margin-top:16px}
  .vid{width:min(100%,calc(72svh * .5625));margin-inline:auto}
  .side{gap:12px}
  .steps-rail{flex-direction:row;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
  .steps-rail::-webkit-scrollbar{display:none}
  .steps-rail button{flex:none;min-height:38px;gap:7px;padding:0 12px 0 6px;font-size:.8125rem}
  .steps-rail button span{width:26px;height:26px}
  .nav3{grid-template-columns:52px 1fr 52px;margin-top:0}
  .vs-wrap{margin-top:16px}
  .vs-cap{padding-top:10px}
  .pos-cap{padding-top:0;border-top:0}
  #trace .vid{width:min(100%,calc(72svh * .5625))}
}
/* phones: blocks sit on the page like the app, only the score keeps its card */
@media (max-width:600px){
  .co-top{gap:18px}
  .page-h1{font-size:clamp(3rem,15vw,4rem)}
  .panel{border-radius:16px;padding:16px}
  .dash .panel{padding:0;background:none;border:0;border-radius:0}
  .dash{gap:34px;margin-top:34px}
  .score-top{gap:16px}
  .ring,.ring svg{width:92px;height:92px}
  .ring b{font-size:2.75rem}
  .score-top small{font-size:.6875rem}
  .score-top .of{margin-top:6px;font:800 1.0625rem/1.2 var(--body);text-transform:none;font-style:normal}
  .band-pill{height:24px;margin-top:8px;padding:0 9px;font-size:.6875rem}
  .scale{margin-top:16px}
  .scale-bar{height:8px}
  .scale-lbl{margin-top:6px;font-size:.75rem}
  .marker{height:18px}
  .chips{gap:6px;margin-top:16px}
  .chips li{height:30px;padding:0 10px;font-size:.8125rem}
  .kick{font-size:.6875rem;margin-bottom:8px}
  .ph{font-size:clamp(2.5rem,12vw,3rem)}
  .sub{font-size:.9375rem}
  .tip h3{font-size:2.25rem}
  .side-pic .chy{left:8px;top:8px}
  .side-pic.pro{padding:16px}
  .side-pic.pro svg{width:54px;height:54px}
  .side-pic.pro b{font-size:.9375rem}
  .side-pic.pro small{font-size:.8125rem}
  .vs{gap:8px}
  .vs-badge{font-size:1.5rem;padding:4px 10px 3px;box-shadow:0 0 0 3px var(--pine)}
  .pos-cap b{font-size:1rem}
  .pos-cap span{font-size:.8125rem}
  .vs-cap p{margin-top:4px;font-size:.9375rem}
  .legend{font-size:.8125rem}
  .saw{padding:16px 16px 16px 26px}
  .drill:not(.drill--video){grid-template-columns:96px 1fr}
  .drill{gap:14px;margin-top:16px;padding:12px}
  .drill img{width:96px;height:128px}
  .drill b{font-size:1.0625rem;margin-top:2px}
  .drill ol{font-size:.9375rem}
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

  /* segmented progress + step tabs */
  const segs = $('segs'), rail = $('rail');
  const vertical = matchMedia('(min-width: 901px)');
  const ends = () => STEPS.map((s, i) => i < STEPS.length - 1 ? STEPS[i + 1].from : dur);
  const buildSegs = () => {
    const e = ends();
    segs.innerHTML = STEPS.map((s, i) => \`<button type="button" aria-label="Go to step \${i + 1}, \${s.name}" style="flex:\${(e[i] - s.from).toFixed(2)}"><i></i></button>\`).join('');
    [...segs.children].forEach((b, i) => b.addEventListener('click', () => go(i, true)));
  };
  rail.innerHTML = STEPS.map((s, i) => \`<button type="button" role="tab" id="tab-\${i}" aria-selected="\${i === 0}" aria-controls="tip" tabindex="\${i === 0 ? 0 : -1}"><span>\${i + 1}</span>\${s.name}</button>\`).join('');
  const chips = [...rail.children];
  const orient = () => rail.setAttribute('aria-orientation', vertical.matches ? 'vertical' : 'horizontal');
  vertical.addEventListener('change', orient); orient();
  chips.forEach((b, i) => {
    b.addEventListener('click', () => go(i, true));
    b.addEventListener('keydown', e => {
      const d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? STEPS.length - 1 : i + d;
      if ((d || e.key === 'Home' || e.key === 'End') && STEPS[to]) { go(to, true); chips[to].focus(); e.preventDefault(); }
    });
  });
  buildSegs();
  v.addEventListener('loadedmetadata', () => { if (isFinite(v.duration)) { dur = v.duration; buildSegs(); } });

  const show = i => {
    if (i === shown) return;
    cur = shown = i; const s = STEPS[i];
    $('tip-count').textContent = \`Step \${i + 1} of \${STEPS.length}\`;
    $('tip-title').textContent = s.label; $('tip-cue').textContent = s.cue;
    $('tip').setAttribute('aria-labelledby', \`tab-\${i}\`);
    chips.forEach((c, j) => { c.setAttribute('aria-selected', j === i); c.tabIndex = j === i ? 0 : -1; });
    if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({left: chips[i].offsetLeft - (rail.clientWidth - chips[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth'});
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
})();
`,
];
