/* Auto-generated */
export const title = "TeeShot.ai · How to play";
export const description = "Play. Win. Improve.";
export const bodyClass = "";
export const section = "web";
export const pageId = "how-to-play";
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

/* how to play */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;position:relative}
.step{padding:34px 40px 0 0;border-top:2px solid var(--pine);position:relative}
.step + .step{padding-left:40px;border-left:1px solid var(--mist-2)}
.step::before{content:"";position:absolute;top:-2px;left:0;width:56px;height:6px;background:var(--fairway)}
.step + .step::before{left:40px}
.step .step-word{font-size:clamp(4rem,7.4vw,7rem);color:var(--pine);max-width:none}
.step h3{font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.625rem;line-height:1.05;text-transform:uppercase;color:var(--fairway);margin:22px 0 10px}
.step p{margin:0;color:var(--ink-muted);max-width:22em}

/* games */
.games-grid{display:grid;grid-template-columns:1.3fr 1fr auto;grid-template-rows:auto auto;gap:20px}
.card{border-radius:14px;padding:clamp(26px,3vw,40px);position:relative;overflow:hidden}
.card-tag{font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;margin:0 0 24px}
.card h3{font-size:clamp(2.5rem,3.8vw,3.5rem);margin:0 0 16px}
.card p{margin:0}
.card-hio{grid-row:1/3;background:var(--pine);color:var(--white);display:flex;flex-direction:column}
.card-hio::after{content:"";position:absolute;right:-10px;top:-10px;width:62%;height:46%;background-image:var(--mow);opacity:.1;-webkit-mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%);mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%)}
.card-hio .card-tag{color:var(--flag)}
.card-hio h3{font-size:clamp(3rem,5.2vw,4.75rem)}
.card-hio p{color:var(--sage);max-width:26em}
.facts{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0;margin:auto 0 0;padding-top:34px}
.fact{padding:0 26px;border-left:1px solid var(--line)}
.fact:first-child{padding-left:0;border-left:0}
.fact b{display:block;white-space:nowrap;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:clamp(1.875rem,2.7vw,2.625rem);line-height:1;color:var(--flag);text-transform:uppercase}
.fact span{display:block;margin-top:8px;font:700 .8125rem/1.2 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--sage)}
.card-ctp{background:var(--white);box-shadow:0 1px 0 var(--mist-2),0 18px 40px rgba(11,36,22,.07)}
.card-lp{background:transparent;border:2px dashed #B7CDBE}
.card-ctp .card-tag,.card-lp .card-tag{color:var(--fairway)}
.card-ctp p,.card-lp p{color:var(--ink-muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;background:var(--mist);font:600 .875rem/1 var(--body);color:var(--pine)}
.chip b{font-weight:800}
.chip-soon{background:var(--pine);color:var(--white)}
.phone{grid-row:1/3;grid-column:3;align-self:center;width:clamp(220px,19vw,280px);border-radius:38px;padding:10px;background:var(--pine);box-shadow:0 30px 70px rgba(11,36,22,.28)}
.phone img{border-radius:29px;width:100%;height:auto}

/* payout */
.payout-grid{display:grid;grid-template-columns:auto 1fr;gap:clamp(48px,8vw,120px);align-items:center}
.payout-visual{position:relative;width:clamp(240px,22vw,300px);margin-inline:auto}
.payout-visual .phone{width:100%;grid-row:auto;grid-column:auto}
.confirm{position:absolute;left:-34px;bottom:15%;display:flex;align-items:stretch;box-shadow:0 16px 36px rgba(11,36,22,.3);white-space:nowrap}
.confirm .ro-rec{margin:0;padding:10px 12px;font:800 .75rem/1 var(--body);letter-spacing:.14em;color:var(--white)}
.confirm span:last-child{background:var(--white);color:var(--pine);padding:10px 14px;font:800 .875rem/1 var(--body);border:1px solid var(--mist-2)}
.payout-copy .lead{color:var(--ink-muted);max-width:30em;margin-top:24px}
.ticks{list-style:none;padding:0;margin:30px 0 0;display:grid;gap:14px}
.ticks li{display:flex;align-items:center;gap:14px;font-weight:600}
.tick{flex:none;width:28px;height:28px;border-radius:50%;background:var(--fairway);display:grid;place-items:center}
.tick svg{width:15px;height:15px}

/* coaching */
.coach-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(48px,7vw,110px);align-items:center}
.coach-visual{position:relative;justify-self:center;width:min(100%,520px);display:grid;grid-template-columns:1fr 1fr;align-items:end}
.coach-still{grid-column:1/2;grid-row:1;width:100%;aspect-ratio:9/16;border-radius:22px;overflow:hidden;box-shadow:0 0 0 1px var(--line),0 30px 70px rgba(0,0,0,.45);background:var(--pine-2)}
.coach-still img{width:100%;height:100%;object-fit:cover}
.score{grid-column:1/3;grid-row:1;justify-self:end;margin-bottom:34px;width:min(78%,330px);background:var(--white);color:var(--pine);border-radius:16px;padding:24px 26px 26px;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.score-tag{font:800 .75rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--ink-muted);margin:0}
.score-num{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:5.5rem;line-height:.9;margin:10px 0 18px}
.score-num small{font-size:.42em;color:var(--ink-muted);font-weight:800}
.metric{display:grid;grid-template-columns:1fr auto;gap:6px 12px;align-items:center;margin-top:12px;font-weight:600;font-size:.9375rem}
.metric b{font-variant-numeric:tabular-nums}
.metric .bar{grid-column:1/-1;height:6px;border-radius:3px;background:var(--mist)}
.metric .bar i{background:var(--fairway);transform:none;border-radius:3px}
.coach-copy .lead{color:var(--sage);max-width:30em;margin-top:24px}
.coach-list{list-style:none;padding:0;margin:34px 0 0;border-top:1px solid var(--line)}
.coach-list li{display:flex;align-items:center;gap:14px;padding:15px 0;border-bottom:1px solid var(--line);font-weight:600}
.coach-list .tick{background:transparent;border:2px solid var(--turf);width:26px;height:26px}


/* every shot recorded (desktop layout of the mobile section) */
.rec-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(40px,6vw,96px);align-items:center}
.cam{position:relative;margin:0;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:var(--pine-3);box-shadow:0 0 0 1px var(--line),0 40px 90px rgba(0,0,0,.45)}
.cam img{width:100%;height:100%;object-fit:cover}
.cam::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,26,15,.35),transparent 30%,transparent 62%,rgba(7,26,15,.55));pointer-events:none}
.corners{position:absolute;inset:16px;z-index:1;pointer-events:none;--c:rgba(255,255,255,.85);background:
  linear-gradient(var(--c),var(--c)) top left/26px 2px no-repeat,linear-gradient(var(--c),var(--c)) top left/2px 26px no-repeat,
  linear-gradient(var(--c),var(--c)) top right/26px 2px no-repeat,linear-gradient(var(--c),var(--c)) top right/2px 26px no-repeat,
  linear-gradient(var(--c),var(--c)) bottom left/26px 2px no-repeat,linear-gradient(var(--c),var(--c)) bottom left/2px 26px no-repeat,
  linear-gradient(var(--c),var(--c)) bottom right/26px 2px no-repeat,linear-gradient(var(--c),var(--c)) bottom right/2px 26px no-repeat}
.cam .rec{position:absolute;z-index:2;left:34px;top:30px;display:flex;align-items:center;gap:8px;font:800 .8125rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase}
.cam .rec i{width:10px;height:10px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.3);animation:blink 1.4s steps(2,start) infinite}
@keyframes blink{to{opacity:.25}}
.cam .chy{position:absolute;z-index:2;left:34px;bottom:30px}
.cam .chy svg{width:14px;height:14px}
.rec-copy .lead{color:var(--sage);margin-top:24px;max-width:30em}
.four{display:grid;grid-template-columns:1fr 1fr;gap:12px;list-style:none;margin:32px 0 0;padding:0}
.four li{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line);font-weight:800;line-height:1.3}
.four svg{width:28px;height:28px;color:var(--flag)}
.metric .bar{display:block;overflow:hidden}
.metric .bar i{display:block;height:100%}
/* payout chip (REC + text) */
.ro-rec{display:inline-flex;align-items:center;gap:6px;background:var(--fairway);padding:5px 8px 5px 7px;letter-spacing:.12em;color:var(--white)}
/* on-this-page bar */
html{scroll-padding-top:calc(var(--head-h) + 60px)}
.jump{position:sticky;top:var(--head-h);z-index:30;background:rgba(11,36,22,.97);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.jump-in{width:var(--wrap);margin-inline:auto;height:60px;display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:none}
.jump-in::-webkit-scrollbar{display:none}
.jump a{flex:none;display:inline-flex;align-items:center;height:38px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);font-weight:800;font-size:.875rem;color:var(--sage);transition:background .2s,color .2s,border-color .2s}
.jump a:hover{color:var(--white);border-color:var(--sage)}
.jump a[aria-current]{background:var(--white);border-color:var(--white);color:var(--pine)}
.section{scroll-margin-top:calc(var(--head-h) + 60px)}
.page-h1{font-size:clamp(2.75rem,5.4vw,5.25rem)}
@media (max-width:1100px){
  .games-grid{grid-template-columns:1fr 1fr}
  .card-hio{grid-row:auto;grid-column:1/-1}
  .phone{display:none}
  .payout-visual .phone{display:block}
}
@media (max-width:900px){
  .steps{grid-template-columns:1fr;gap:44px}
  .step,.step + .step{padding:28px 0 0;border-left:0}
  .step + .step::before{left:0}
  .games-grid{grid-template-columns:1fr}
  .card-hio{grid-column:auto}
  .facts{grid-template-columns:repeat(3,auto)}
  .fact{padding:0 16px}
  .payout-visual{order:2}
  .confirm{left:-14px}
  .coach-visual{width:min(100%,420px)}
  .coach-still{grid-column:1/3;width:60%}
  .score{width:66%;margin-bottom:22px;padding:20px 20px 22px}
  .score-num{font-size:4.25rem}
  .sec-head,.payout-grid,.coach-grid,.rec-grid{grid-template-columns:1fr}
  .four{grid-template-columns:1fr 1fr}
  .jump-in{justify-content:flex-start}
}
@media (max-width:420px){
  .facts{grid-template-columns:1fr 1fr 1fr}
  .fact{padding:0 10px}
  .fact b{font-size:1.875rem}
  .fact span{font-size:.6875rem}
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
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const links = [...document.querySelectorAll('#jump-in a')], rail = document.getElementById('jump-in');
  const setOn = id => links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    if (on) { a.setAttribute('aria-current', 'location'); rail.scrollTo({left: a.offsetLeft - (rail.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth'}); }
    else a.removeAttribute('aria-current');
  });
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(e.target.id); }), {rootMargin: '-45% 0px -50% 0px'});
  links.forEach(a => spy.observe(document.querySelector(a.getAttribute('href'))));
})();
`,
];
