/* Auto-generated */
export const title = "TeeShot.ai · Leaderboard";
export const description = "Winners & leaders verified by AI.";
export const bodyClass = "signed-in";
export const section = "web";
export const pageId = "leaderboard";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13","/shared/teeshot-leaderboard.css?v=3"] as const;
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
.num{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-variant-numeric:tabular-nums;line-height:1}

/* ---------- heading band ---------- */
.lb-top{position:relative;overflow:hidden;padding-bottom:clamp(32px,3.6vw,48px)}
.lb-top::after{content:"";position:absolute;right:-20px;top:-20px;width:46%;height:120%;background-image:var(--mow);opacity:.045;-webkit-mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);pointer-events:none}
.lb-head{position:relative;z-index:1;display:grid;grid-template-columns:1fr auto;gap:28px 56px;align-items:end}
.lb-head h1{font-size:clamp(3.5rem,7.4vw,7rem)}
.lb-head .lead{margin-top:18px}

/* game tabs */
.games{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(600px,100%);padding:6px;border-radius:16px;background:var(--pine-deep);border:1px solid var(--line)}
.games button{display:flex;flex-direction:column;justify-content:center;min-height:68px;padding:10px 14px;border-radius:11px;text-align:left;transition:background-color .15s,color .15s}
.games button:hover{background:rgba(255,255,255,.06)}
.games b{font-size:1rem;line-height:1.2}
.games small{display:block;margin-top:4px;font-size:.8125rem;line-height:1.2;color:var(--muted)}
.games button[aria-selected="true"]{background:var(--white);color:var(--pine)}
.games button[aria-selected="true"] small{color:var(--fairway)}

.lb-body{padding-bottom:clamp(72px,8vw,112px)}

/* ---------- filters: course + contest days ---------- */
.filters{display:grid;grid-template-columns:minmax(290px,370px) minmax(0,1fr) auto;align-items:stretch;border-radius:18px;background:var(--pine-2);border:1px solid var(--line)}
.course{display:flex;align-items:center;gap:14px;padding:16px 18px;border-right:1px solid var(--line)}
.course-pin{flex:none;width:46px;height:46px;border-radius:12px;background:var(--fairway);display:grid;place-items:center}
.course-pin svg{width:24px;height:24px}
.course-txt{flex:1;min-width:0}
.course-txt b{display:block;font-size:1.0625rem;line-height:1.25}
.course-txt small{display:block;color:var(--sage);font-size:.875rem}
.change{flex:none;height:40px;padding:0 14px;border-radius:9px;border:1.5px solid rgba(255,255,255,.45);font-weight:800;font-size:.875rem;transition:border-color .2s,background-color .2s}
.change:hover{border-color:var(--white);background:rgba(255,255,255,.08)}
.days{min-width:0;display:flex;gap:8px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:12px 16px}
.days::-webkit-scrollbar{display:none}
.days.ovf{-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}
.day{position:relative;flex:none;width:58px;padding:9px 0 10px;border-radius:12px;background:var(--pine);border:1.5px solid var(--line);text-align:center;transition:border-color .15s}
.day:hover{border-color:var(--sage)}
.day small{display:block;font:800 .625rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.day .num{display:block;margin:6px 0 5px;font-size:1.875rem}
.day .mo{font:700 .6875rem/1 var(--body);letter-spacing:0;text-transform:none;color:var(--sage)}
.day.latest small:first-child{color:var(--turf)}
.day[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}
.day[aria-pressed="true"] small,.day[aria-pressed="true"] .mo{color:var(--pine)}
.day[aria-pressed="true"].latest small:first-child{color:var(--fairway)}
.day .dot{position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--turf)}
.bymonth{flex:none;width:78px;margin:12px 12px 12px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:12px;border:1.5px dashed rgba(255,255,255,.35);font-weight:800;font-size:.75rem;line-height:1.15;text-align:center;transition:border-color .2s,background-color .2s}
.bymonth:hover{border-color:var(--white);background:rgba(255,255,255,.06)}
.bymonth svg{width:22px;height:22px;color:var(--flag)}
.for-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 24px;margin:22px 0 18px}
.for{margin:0;color:var(--sage);font-size:1.0625rem}
.for b{color:var(--white)}
.played{display:flex;align-items:center;gap:8px;margin:0;font-size:.875rem;color:var(--muted)}
.played i{width:8px;height:8px;border-radius:50%;background:var(--turf)}

/* ---------- podium ---------- */
.podium{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-rows:1fr 1fr;gap:16px}
.pav{flex:none;width:44px;height:44px;border-radius:50%;background:var(--pine-3);border:1.5px solid var(--line);display:grid;place-items:center;font-weight:800;font-size:.875rem;color:var(--white)}
.pav.you{background:var(--fairway);border-color:var(--fairway)}
.youtag{display:inline-flex;align-items:center;height:19px;padding:0 6px;border-radius:4px;background:var(--turf);color:var(--pine);font:800 .5625rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase}
.win{grid-row:1/3;display:flex;flex-direction:column;width:100%;border-radius:18px;overflow:hidden;background:var(--pine-2);border:1.5px solid var(--turf);box-shadow:0 0 0 4px rgba(255,225,77,.12),0 30px 70px rgba(0,0,0,.35);text-align:left}
.media{position:relative;display:block;background:#000;overflow:hidden}
.media img,.media video{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.win .media{aspect-ratio:16/9;flex:1 1 auto;min-height:0}
.win:hover .media img,.win:hover .media video,.ru:hover .media img{transform:scale(1.025)}
.media .chy{position:absolute;left:16px;top:16px}
.ru .media .chy{left:12px;top:12px}
.pl{position:absolute;right:16px;bottom:16px;width:52px;height:52px;border-radius:50%;background:rgba(7,26,15,.7);display:grid;place-items:center;box-shadow:0 0 0 1.5px rgba(255,255,255,.75);transition:background-color .2s}
.pl svg{width:18px;height:18px;margin-left:3px}
.win:hover .pl,.ru:hover .pl{background:var(--fairway)}
.ru .pl{width:40px;height:40px;right:12px;bottom:12px}
.ru .pl svg{width:14px;height:14px;margin-left:2px}
.win-info{display:flex;align-items:center;gap:14px;padding:18px 22px}
.win .pav{width:54px;height:54px;font-size:1.0625rem;background:var(--white);color:var(--pine);border-color:var(--white)}
.who-l{flex:1;min-width:0}
.who-l b{display:flex;align-items:center;gap:8px;font-size:1.25rem;line-height:1.2}
.who-l small{display:block;color:var(--sage);font-size:.875rem;margin-top:2px}
.ft-big{flex:none;text-align:right}
.ft-big .num{font-size:3.5rem}
.ft-big .num small{font-size:.42em;color:var(--sage);margin-left:3px}
.ft-big em{display:block;font-style:normal;font-size:.8125rem;color:var(--sage);margin-top:2px}
.ru{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);width:100%;min-height:0;border-radius:18px;overflow:hidden;background:var(--pine-2);border:1.5px solid var(--line);text-align:left;transition:border-color .2s}
.ru:hover{border-color:var(--sage)}
.ru .media{height:100%;min-height:150px}
.ru-info{display:flex;flex-direction:column;justify-content:space-between;gap:14px;padding:18px 20px;min-width:0}
.ru-who{display:flex;align-items:center;gap:10px;min-width:0}
.ru-who b{display:flex;align-items:center;gap:6px;font-size:1.0625rem;line-height:1.2;min-width:0}
.ru-who .nmx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ru-ft .num{font-size:2.75rem}
.ru-ft .num small{font-size:.42em;color:var(--sage);margin-left:3px}
.ru-ft em{display:block;font-style:normal;font-size:.8125rem;color:var(--sage);margin-top:4px}
.ru.p2 .chy > span:first-child{background:var(--white);color:var(--pine);border-left-color:var(--turf)}
.ru.p3 .chy > span:first-child{background:var(--flag);color:var(--pine);border-left-color:var(--fairway)}

/* ---------- ranking tables ---------- */
.rhead{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:6px 18px;margin:clamp(44px,5vw,64px) 0 14px}
.rhead h2{font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--white);margin:0;padding-left:12px;border-left:4px solid var(--turf)}
.rhead small{color:var(--muted);font-size:.875rem}
.tbl{border-radius:18px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.rank{width:100%;border-collapse:collapse}
.rank th{font:800 .6875rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);text-align:left;padding:15px 18px;border-bottom:1px solid var(--line);white-space:nowrap}
.rank td{padding:10px 18px;vertical-align:middle}
.rank tbody tr + tr td{border-top:1px solid rgba(255,255,255,.07)}
.rank tr[data-pos]{cursor:pointer;transition:background-color .15s}
.rank tr[data-pos]:hover{background:rgba(255,255,255,.04)}
.rank .c-pos{width:76px}
.rank .c-ft{width:120px;text-align:right}
.rank .c-go{width:72px;text-align:right}
.rank .c-pl{width:32%}
.pos{width:36px;height:36px;border-radius:9px;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.3125rem;background:rgba(255,255,255,.06);color:var(--sage)}
tr.p1 .pos{background:var(--turf);color:var(--pine)}
tr.p2 .pos{background:var(--white);color:var(--pine)}
tr.p3 .pos{background:var(--flag);color:var(--pine)}
.plr{display:flex;align-items:center;gap:12px;min-width:0}
.plr .pav{width:40px;height:40px;font-size:.8125rem}
.plr-t{min-width:0;flex:1}
.plr-t b{display:flex;align-items:center;gap:7px;font-size:1rem;line-height:1.2;white-space:nowrap}
.plr-t small{display:none;margin-top:3px;color:var(--muted);font-size:.75rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track{position:relative;display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.08)}
.track i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:linear-gradient(90deg,rgba(255,225,77,.25),var(--flag))}
.track i::after{content:"";position:absolute;right:-5px;top:-3px;width:11px;height:11px;border-radius:50%;background:var(--white);box-shadow:0 0 0 2px var(--pine-2)}
.plr-t .track{display:none;margin-top:8px}
.where{color:var(--sage);font-size:.9375rem}
.ftv .num{font-size:1.75rem}
.ftv small{font:700 .75rem/1 var(--body);color:var(--muted);margin-left:3px}
.go{width:40px;height:40px;border-radius:50%;display:inline-grid;place-items:center;border:1.5px solid var(--line);color:var(--sage);transition:background-color .15s,color .15s,border-color .15s}
.go svg{width:14px;height:14px;margin-left:2px}
tr[data-pos]:hover .go,.go:hover{background:var(--fairway);border-color:var(--fairway);color:var(--white)}
tr.you{background:linear-gradient(90deg,rgba(255,225,77,.18),transparent 60%)}
tr.you td:first-child{box-shadow:inset 4px 0 0 var(--turf)}
tr.gap td{padding:6px;text-align:center;color:var(--muted);font-weight:800;letter-spacing:.3em;font-size:.75rem}
.more{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:56px;border-top:1px solid var(--line);font-weight:800;font-size:.9375rem;color:var(--sage);transition:color .15s,background-color .15s}
.more:hover{color:var(--white);background:rgba(255,255,255,.04)}
.more svg{width:16px;height:16px;transition:transform .2s}
.more[aria-expanded="true"] svg{transform:rotate(180deg)}

/* ---------- hole in one ---------- */
.hio-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px}
.jack{position:relative;border-radius:18px;overflow:hidden;background:var(--pine-2);border:1.5px solid var(--line)}
.jack .banner{position:relative;height:clamp(170px,16vw,230px);background:url(/media/jackpot-banner.jpg) 60% 45%/cover}
.jack .banner::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,36,22,.05),rgba(18,53,31,.97))}
.jack .chy{position:absolute;z-index:1;left:22px;top:20px}
.jack .chy .big{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.5rem;letter-spacing:0;padding:3px 12px 2px}
.jack-body{position:relative;z-index:1;margin-top:-52px;padding:0 clamp(22px,2.4vw,32px) clamp(22px,2.4vw,32px)}
.kick{font:800 .75rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.jack h2{font-size:clamp(2.75rem,4.4vw,4.25rem);margin-top:10px}
.jack p{margin:14px 0 0;color:var(--sage);max-width:36em}
.jack p b{color:var(--white)}
.pays{display:grid;grid-template-columns:repeat(3,1fr);margin-top:22px;border-radius:14px;background:var(--pine);border:1px solid var(--line)}
.pays div{padding:16px 14px;text-align:center}
.pays div + div{border-left:1px solid var(--line)}
.pays small{display:block;font:800 .6875rem/1.2 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.pays .num{display:block;margin-top:8px;font-size:clamp(1.75rem,2.6vw,2.5rem)}
.pays div:last-child .num{color:var(--turf)}
.noace{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:32px 24px;border-radius:18px;border:2px dashed rgba(255,255,255,.3);text-align:center;background:none}
.noace .flag{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:rgba(255,225,77,.14);color:var(--turf);box-shadow:0 0 0 10px rgba(255,225,77,.06)}
.noace .flag svg{width:36px;height:36px}
.noace b{display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;font-size:2.5rem;line-height:.95}
.noace small{display:block;margin-top:8px;color:var(--sage);font-size:1rem}

/* ---------- longest putt ---------- */
.putt{width:min(920px,100%);margin-inline:auto;display:grid;grid-template-columns:240px minmax(0,1fr);gap:clamp(24px,3vw,40px);align-items:center;padding:clamp(20px,2.4vw,28px);border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line)}
.putt img{width:240px;height:240px;border-radius:14px;object-fit:cover}
.putt h2{font-size:clamp(3rem,5vw,4.75rem);margin-top:10px}
.putt p{margin:14px 0 0;color:var(--sage);max-width:32em;font-size:1.0625rem}
.notify{display:inline-flex;align-items:center;gap:10px;min-height:52px;margin-top:22px;padding:0 22px;border-radius:8px;background:var(--white);color:var(--pine);font-weight:800;font-size:1rem;transition:background-color .2s}
.notify:hover{background:var(--mist)}
.notify svg{width:20px;height:20px}
.notify[aria-pressed="true"]{background:transparent;color:var(--flag);box-shadow:inset 0 0 0 1.5px var(--flag)}
.soon-note{margin:18px 0 0;text-align:center;color:var(--muted)}

/* ---------- closer ---------- */
.closer{display:flex;align-items:center;gap:24px 40px;margin-top:clamp(44px,5vw,64px);padding-top:clamp(28px,3vw,40px);border-top:1px solid var(--line)}
.closer .btn{margin-left:auto;flex:none;min-width:200px}
.closer:has(.fair[hidden]) .btn{margin-right:auto}
.fair{display:flex;gap:14px;margin:0;max-width:62em;padding:16px 18px;border-radius:14px;background:rgba(255,225,77,.07);border:1px solid rgba(255,225,77,.22);font-size:.9375rem;line-height:1.6;color:var(--sage)}
.fair svg{flex:none;width:24px;height:24px;color:var(--flag);margin-top:1px}
.fair b{color:var(--white)}

/* ---------- dialogs ---------- */
.sheet{position:fixed;inset:0;z-index:70;display:none;place-items:center;padding:24px}
.sheet.open{display:grid}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.8)}
.panel{position:relative;width:min(520px,100%);max-height:calc(100svh - 48px);overflow-y:auto;background:var(--pine-2);border:1px solid var(--line);border-radius:20px;padding:30px;box-shadow:0 40px 90px rgba(0,0,0,.6)}
.panel.wide{width:min(860px,100%);padding:0}
.grab{display:none;width:40px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 14px}
.x{position:absolute;right:16px;top:16px;z-index:3}
.panel h2{font-size:2.5rem;margin:0 48px 20px 0}
.opt{display:flex;align-items:center;gap:12px;width:100%;padding:16px;border-radius:12px;border:1.5px solid var(--turf);background:var(--pine-3);text-align:left}
.opt b{display:block}
.opt small{color:var(--sage)}
.opt .def{margin-left:auto;font:800 .6875rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase;background:var(--white);color:var(--pine);padding:5px 8px;border-radius:6px}
.soon{margin:10px 0 0;padding:16px;border-radius:12px;border:1.5px dashed var(--line);color:var(--muted);font-weight:700;text-align:center}
.mlist{display:grid;gap:8px}
.mbtn{display:flex;align-items:center;justify-content:space-between;width:100%;padding:15px 16px;border-radius:12px;background:var(--pine-3);border:1.5px solid var(--line);text-align:left;transition:border-color .15s}
.mbtn:hover{border-color:var(--sage)}
.mbtn small{display:block;color:var(--sage);font-size:.8125rem}
.mbtn svg{width:18px;height:18px;color:var(--sage)}
.mbtn[aria-current="true"]{border-color:var(--turf)}
.mback{display:inline-flex;align-items:center;gap:4px;height:36px;margin-bottom:8px;font-weight:800;color:var(--flag)}
.mback svg{width:18px;height:18px}
.dgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.dgrid .day{width:auto}
.dlg-act{display:grid;gap:8px;margin-top:22px}
.dlg-act .btn{width:100%}
.quiet{display:block;width:100%;height:48px;border-radius:8px;color:var(--sage);font-weight:700;transition:color .15s,background-color .15s}
.quiet:hover{color:var(--white);background:rgba(255,255,255,.06)}
.shot-media{position:relative;aspect-ratio:16/9;background:#000}
.shot-media img,.shot-media video{width:100%;height:100%;object-fit:cover}
.shot-media .chy{position:absolute;left:18px;top:18px}
.shot-body{padding:24px 30px 28px}
.shot-top{display:flex;align-items:center;gap:14px}
.shot-top .pav{width:52px;height:52px;font-size:1rem}
.shot-ft{flex:none;display:flex;align-items:baseline;gap:8px}
.shot-ft .num{font-size:3.5rem}
.shot-ft span{color:var(--sage)}
.shot-meta{margin:16px 0 0;padding-top:16px;border-top:1px solid var(--line);color:var(--sage)}
.shot-meta b{color:var(--white)}
.shot-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.shot-act .quiet{width:auto;padding:0 22px;height:56px}

@media (max-width:1100px){
  .lb-head{grid-template-columns:1fr}
  .games{width:100%}
  .filters{grid-template-columns:minmax(0,1fr) auto}
  .course{grid-column:1/-1;border-right:0;border-bottom:1px solid var(--line)}
  .hio-grid{grid-template-columns:1fr}
  .noace{flex-direction:row;justify-content:flex-start;text-align:left;padding:20px 22px}
  .noace .flag{width:56px;height:56px;box-shadow:none}
  .noace .flag svg{width:26px;height:26px}
  .noace b{font-size:1.75rem}
  .noace small{margin-top:4px}
}
@media (max-width:900px){
  .podium{grid-template-columns:1fr 1fr;grid-template-rows:auto}
  .win{grid-row:auto;grid-column:1/-1}
  .ru{grid-template-columns:1fr;grid-template-rows:auto 1fr}
  .ru .media{aspect-ratio:16/9;height:auto}
  .closer{flex-direction:column;align-items:stretch}
  .closer .btn{margin-left:0;width:100%}
  .rank .c-mid{display:none}
  .plr-t .track,.plr-t small{display:block}
  .rank .c-pl{width:auto}
}
@media (max-width:640px){
  .lb-head h1{font-size:clamp(3rem,15vw,4rem)}
  .games{gap:4px;padding:4px}
  .games button{min-height:58px;padding:8px 6px;text-align:center}
  .games b{font-size:.875rem}
  .games small{font-size:.6875rem}
  .podium{grid-template-columns:1fr;gap:12px}
  .ru{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto}
  .ru .media{aspect-ratio:auto;height:100%;min-height:128px}
  .ru-info{padding:14px}
  .ru-ft .num{font-size:2.25rem}
  .win-info{padding:14px;gap:12px}
  .win .pav{width:46px;height:46px;font-size:.9375rem}
  .who-l b{font-size:1.0625rem}
  .who-l small{font-size:.8125rem}
  .ft-big .num{font-size:2.75rem}
  .ft-big em{font-size:.75rem}
  .media .chy{left:12px;top:12px}
  .pl{width:42px;height:42px;right:12px;bottom:12px}
  .rank th{padding:13px 12px}
  .rank td{padding:10px 12px}
  .rank .c-pos{width:52px}
  .rank .c-ft{width:86px}
  .rank .c-go{display:none}
  .pos{width:32px;height:32px;font-size:1.125rem}
  .plr{gap:10px}
  .plr .pav{width:36px;height:36px;font-size:.75rem}
  .plr-t b{font-size:.9375rem}
  .ftv .num{font-size:1.5rem}
  .jack-body{margin-top:-40px}
  .pays div{padding:12px 6px}
  .pays small{font-size:.5625rem;letter-spacing:.08em}
  .putt{grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:start;padding:14px}
  .putt img{width:96px;height:96px;border-radius:12px}
  .putt h2{font-size:2.25rem;margin-top:6px}
  .putt p{font-size:.9375rem;margin-top:8px}
  .notify{min-height:44px;padding:0 16px;margin-top:12px;font-size:.9375rem}
  .fair{font-size:.8125rem}
  .sheet{place-items:end stretch;padding:0}
  .panel{width:100%;max-height:92svh;border-radius:20px 20px 0 0;padding:10px 16px calc(22px + env(safe-area-inset-bottom))}
  .panel.wide{width:100%}
  .grab{display:block}
  .panel.wide .grab{position:absolute;left:50%;top:8px;margin:0 0 0 -20px;z-index:3;background:rgba(255,255,255,.5)}
  .x{right:12px;top:12px}
  .panel h2{font-size:2rem;margin:4px 52px 14px 0}
  .dgrid{grid-template-columns:repeat(4,1fr)}
  .shot-body{padding:16px 16px 22px}
  .shot-top{flex-wrap:wrap}
  .shot-ft{width:100%;margin-top:4px}
  .shot-ft .num{font-size:2.75rem}
  .shot-act .btn,.shot-act .quiet{width:100%}
}
@media (prefers-reduced-motion:reduce){
  .media img,.media video{transition:none}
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
  const B = window.teeshotBoard;
  const {ORD, ft1, ico, esc, money, ftOf, nameOf, avatar, picture, prizeOf, payoutOf, winnerText, calm} = B;
  const state = {days: [], courses: [], course: null, sel: 0, expanded: false, loaded: false, error: false};
  const courseDays = () => state.days.filter(d => d.course === state.course);
  const LIMIT = 10;

  /* day pills */
  const pill = (d, i) => \`<button class="day\${i === 0 ? ' latest' : ''}" type="button" data-i="\${i}" aria-pressed="\${i === state.sel}" aria-label="\${i === 0 ? 'Latest, ' : ''}\${esc(d.label)}\${d.live ? ', in progress' : ''}"><small>\${d.live ? 'Today' : i === 0 ? 'Latest' : d.wk}</small><b class="num">\${d.dnum}</b><small class="mo">\${d.mon}</small></button>\`;
  $('days').addEventListener('click', e => { const b = e.target.closest('.day'); if (b) pick(+b.dataset.i); });
  const fade = () => $('days').classList.toggle('ovf', $('days').scrollWidth > $('days').clientWidth + 2);
  addEventListener('resize', fade);

  /* table row: pos · player · distance (or course + day) · feet · watch */
  const rowHtml = (row, max, sub) => {
    const ft = ftOf(row), text = ft != null ? ft1(ft) : '—';
    const bar = \`<span class="track" aria-hidden="true"><i style="width:\${ft != null && max ? Math.max(4, ft / max * 100).toFixed(1) : 4}%"></i></span>\`;
    return \`<tr class="\${row.pos <= 3 ? 'p' + row.pos : ''}" data-pos="\${row.pos}">
      <td class="c-pos"><span class="pos">\${row.pos}</span></td>
      <td class="c-pl"><span class="plr">\${avatar(row)}<span class="plr-t"><b>\${esc(nameOf(row))}</b>\${sub ? \`<small>\${esc(sub)}</small>\` : bar}</span></span></td>
      <td class="c-mid">\${sub ? \`<span class="where">\${esc(sub)}</span>\` : bar}</td>
      <td class="c-ft"><span class="ftv"><b class="num">\${text}</b><small>ft</small></span></td>
      <td class="c-go"><button class="go" type="button" aria-label="Watch \${esc(nameOf(row))}, \${text} feet">\${ico('i-tri')}</button></td></tr>\`;
  };
  const feet = row => ftOf(row) != null ? \`<b class="num">\${ft1(ftOf(row))}<small>ft</small></b><em>from the pin</em>\` : '';
  const ruHtml = (row, d) => \`<span class="media">\${picture(row.thumbnailUrl, 640)}<span class="chy"><span>\${ORD(row.pos)}</span><span>of \${d.rows.length}</span></span><span class="pl" aria-hidden="true">\${ico('i-tri')}</span></span>
      <span class="ru-info"><span class="ru-who">\${avatar(row)}<b><span class="nmx">\${esc(nameOf(row))}</span></b></span><span class="ru-ft">\${feet(row)}</span></span>\`;

  const message = (title, text, retry) => {
    document.querySelector('.podium').innerHTML = \`<div class="gx-empty"><b>\${esc(title)}</b><small>\${esc(text)}</small>\${retry ? '<button class="gx-more" type="button">Try again</button>' : ''}</div>\`;
    if (retry) document.querySelector('.podium button').addEventListener('click', load);
    $('days').innerHTML = ''; $('day-cap').textContent = '—'; $('rank-cap').textContent = '';
    $('rank').closest('.tbl').hidden = $('rank-title').parentElement.hidden = true;
  };

  const render = () => {
    const days = courseDays();
    const box = document.querySelector('#p-ctp .course-txt');
    box.querySelector('b').textContent = state.course || 'Closest to Pin';
    box.querySelector('small').textContent = state.loaded ? \`\${days.length} contest day\${days.length === 1 ? '' : 's'} on record\` : 'Loading results';
    $('open-course').hidden = state.courses.length < 2;
    $('open-month').disabled = !days.length;
    if (!state.loaded) return;
    if (state.error) return message('Leaderboard unavailable', "We couldn't load the results. Please try again.", true);
    if (!days.length) return message('No results yet', 'The first Closest to Pin results go here.');
    if (!$('win')) document.querySelector('.podium').innerHTML = '<button class="win" type="button" id="win"></button><button class="ru p2" type="button" id="ru2"></button><button class="ru p3" type="button" id="ru3"></button>';
    const d = days[state.sel], n = d.rows.length;
    $('rank').closest('.tbl').hidden = $('rank-title').parentElement.hidden = false;
    $('days').innerHTML = days.map(pill).join('');
    fade();
    $('day-cap').textContent = d.label + (d.live ? ' · in progress' : '');
    [['win', 0], ['ru2', 1], ['ru3', 2]].forEach(([id, i]) => {
      const row = d.rows[i], b = $(id);
      b.hidden = !row;
      b.classList.remove('gx-ghost');
      if (!row) return;
      b.dataset.pos = row.pos;
      b.innerHTML = i ? ruHtml(row, d) : \`<span class="media">\${picture(row.thumbnailUrl, 640)}<span class="chy"><span>\${ORD(row.pos)}</span><span>\${d.live ? 'Leader' : 'Winner'}</span></span><span class="pl" aria-hidden="true">\${ico('i-tri')}</span></span>
      <span class="win-info">\${avatar(row)}<span class="who-l"><b>\${esc(nameOf(row))}</b><small>\${esc(winnerText(row, d))}</small></span><span class="ft-big">\${feet(row)}</span></span>\`;
      b.setAttribute('aria-label', \`\${ORD(row.pos)} of \${n}: \${nameOf(row)}\${ftOf(row) != null ? \`, \${ft1(ftOf(row))} feet from the pin\` : ''}. Watch the shot\`);
    });
    $('rank-cap').textContent = \`\${d.label} · \${d.live ? 'in progress' : 'final results'} · \${n} shot\${n === 1 ? '' : 's'}\`;
    const max = Math.max(0, ...d.rows.map(ftOf).filter(x => x != null));
    $('rank').innerHTML = (state.expanded ? d.rows : d.rows.slice(0, LIMIT)).map(r => rowHtml(r, max)).join('');
    $('more').hidden = n <= LIMIT;
    $('more').setAttribute('aria-expanded', state.expanded);
    $('more').innerHTML = (state.expanded ? 'Show top 10' : \`Show all \${n} shots\`) + ' ' + ico('i-chev-d');
  };
  const pick = i => { state.sel = i; state.expanded = false; render(); const b = $('days').querySelector(\`[data-i="\${i}"]\`); b && b.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: calm() ? 'auto' : 'smooth'}); };
  $('more').addEventListener('click', () => { state.expanded = !state.expanded; render(); });

  /* dialogs */
  let lastFocus = null;
  const FOCUSABLE = 'a[href],button:not([disabled]),video[controls],input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const open = (sheet, first) => {
    lastFocus = document.activeElement; sheet.classList.add('open'); document.body.style.overflow = 'hidden';
    const f = first || sheet.querySelector('.opt, .mbtn, .x'); if (f) f.focus();
  };
  const close = sheet => { sheet.classList.remove('open'); document.body.style.overflow = ''; sheet.querySelectorAll('video').forEach(v => v.pause()); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); };
  const wire = s => s.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(s)));
  document.querySelectorAll('.sheet').forEach(wire);
  addEventListener('keydown', e => {
    const s = document.querySelector('.sheet.open'); if (!s) return;
    if (e.key === 'Escape') return close(s);
    if (e.key !== 'Tab') return;
    const f = [...s.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  const dialog = {open, wire};

  const showShot = (row, d) => B.showShot({
    row, day: d.label, line: winnerText(row, d), badge: row.pos === 1 ? (d.live ? 'Leader' : '1st · Winner') : \`\${ORD(row.pos)} of \${d.rows.length}\`,
    stats: ftOf(row) != null ? [{value: ft1(ftOf(row)) + ' ft', label: 'from the pin'}] : []
  }, dialog);
  $('p-ctp').addEventListener('click', e => {
    const at = e.target.closest('.podium [data-pos], tr[data-pos]'), d = courseDays()[state.sel];
    const row = at && d && d.rows.find(r => r.pos === +at.dataset.pos);
    if (row) showShot(row, d);
  });

  /* Hole-in-One: the latest verified ace, and the best tee shots on record across all days */
  let calls = [];
  const renderHio = aces => {
    if (aces.length) {
      const w = aces[0], won = prizeOf(w);
      document.querySelector('#p-hio .noace').innerHTML = \`\${avatar(w)}<span><b>\${esc(nameOf(w))}</b><small>Hole-in-one · \${esc(w.courseName || '')}\${won != null ? ' · Won ' + money(won) : ''}</small></span>\`;
    }
    calls = state.days.flatMap(d => d.rows.filter(r => ftOf(r) != null).map(r => ({r, d}))).sort((a, b) => ftOf(a.r) - ftOf(b.r)).slice(0, 8);
    $('calls').innerHTML = calls.map((c, i) => rowHtml({...c.r, pos: i + 1}, 0, \`\${c.d.course} · \${c.d.short}\`)).join('') || '<tr><td colspan="5">No recorded shots yet.</td></tr>';
  };
  $('calls').addEventListener('click', e => { const tr = e.target.closest('tr[data-pos]'); const c = tr && calls[+tr.dataset.pos - 1]; if (c) showShot(c.r, c.d); });

  /* month picker */
  const showMonths = () => {
    const months = [];
    courseDays().forEach((d, i) => { let m = months.find(x => x.key === d.mkey); if (!m) months.push(m = {key: d.mkey, label: d.mlabel, days: []}); m.days.push(i); });
    $('month-body').innerHTML = \`<h2 class="display" id="month-title">Pick a month</h2><div class="mlist">\${months.map(m => \`<button class="mbtn" type="button" data-m="\${m.key}"\${m.days.includes(state.sel) ? ' aria-current="true"' : ''}><span><b>\${m.label}</b><small>\${m.days.length} contest day\${m.days.length === 1 ? '' : 's'}</small></span>\${ico('i-chev-r')}</button>\`).join('')}</div>\`;
  };
  const showMonthDays = key => {
    const days = courseDays(), at = days.map((d, i) => i).filter(i => days[i].mkey === key);
    $('month-body').innerHTML = \`<button class="mback" type="button" id="mback">\${ico('i-chev-l')}Months</button><h2 class="display" id="month-title">\${days[at[0]].mlabel}</h2><div class="dgrid">\${at.map(i => pill(days[i], i)).join('')}</div>\`;
    $('mback').focus();
  };
  $('month-body').addEventListener('click', e => {
    const mb = e.target.closest('.mbtn'); if (mb) return showMonthDays(mb.dataset.m);
    if (e.target.closest('#mback')) { showMonths(); $('month-body').querySelector('.mbtn').focus(); return; }
    const db = e.target.closest('.day'); if (db) { close($('month-sheet')); pick(+db.dataset.i); }
  });
  $('open-month').addEventListener('click', () => { showMonths(); open($('month-sheet'), $('month-body').querySelector('.mbtn')); });
  $('latest-btn').addEventListener('click', () => { close($('month-sheet')); pick(0); });
  $('open-course').addEventListener('click', () => {
    $('course-list').innerHTML = state.courses.map(c => \`<button class="opt" type="button" data-course="\${esc(c)}"><span><b>\${esc(c)}</b><small>\${state.days.filter(d => d.course === c).length} contest days</small></span>\${c === state.course ? '<span class="def">Selected</span>' : ''}</button>\`).join('');
    open($('course-sheet'));
  });
  $('course-list').addEventListener('click', e => {
    const b = e.target.closest('[data-course]'); if (!b) return;
    Object.assign(state, {course: b.dataset.course, sel: 0, expanded: false});
    close($('course-sheet')); render();
  });

  /* game tabs */
  const tabs = [...document.querySelectorAll('.games [role="tab"]')];
  const openGame = B.mountGames(dialog);
  const selectTab = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
    t.scrollIntoView({block: 'nearest', inline: 'nearest'});
    openGame(t.id);
    if (t.id === 't-ctp') fade();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const k = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!k) return;
      const n = tabs[(i + k + tabs.length) % tabs.length]; selectTab(n); n.focus();
    });
  });

  async function load() {
    Object.assign(state, {loaded: false, error: false}); render();
    try {
      const {days, courses, hio} = await B.loadDays();
      const wanted = new URLSearchParams(location.search);
      Object.assign(state, {days, courses, course: courses.includes(wanted.get('course')) ? wanted.get('course') : courses[0] || null});
      state.sel = Math.max(0, courseDays().findIndex(d => d.iso === wanted.get('date')));
      renderHio(hio);
    } catch { state.error = true; }
    state.loaded = true;
    render();
  }
  if (B.wantedTab()) selectTab(B.wantedTab());
  load();
})();
`,
];
