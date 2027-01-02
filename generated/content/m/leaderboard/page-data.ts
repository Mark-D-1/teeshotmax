/* Auto-generated */
export const title = "TeeShot.ai · Leaderboard";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "leaderboard";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=14"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=16"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --turf:#FFE14D; --flag:#FFE14D;
  --white:#FFFFFF; --sage:#B5CBBC; --muted:#8FA897;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px; --tabs-h:62px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.num{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-variant-numeric:tabular-nums;line-height:1}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:20px var(--pad) calc(var(--tabs-h) + 36px + env(safe-area-inset-bottom))}
h1.display{font-size:clamp(3rem,15vw,4rem)}
.sub{margin:10px 0 0;color:var(--sage)}
.eyebrow{font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}

/* game tabs */
.games{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:20px;padding:5px;border-radius:14px;background:var(--pine-deep);border:1px solid var(--line)}
.games button{display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:8px 6px;border-radius:10px;text-align:center;transition:background-color .15s,color .15s}
.games b{font-size:.875rem;line-height:1.2}
.games small{display:block;margin-top:3px;font-size:.6875rem;line-height:1.2;color:var(--muted)}
.games button[aria-selected="true"]{background:var(--white);color:var(--pine)}
.games button[aria-selected="true"] small{color:var(--fairway)}

/* course + days */
.course{display:flex;align-items:center;gap:12px;margin-top:16px;background:var(--pine-2);border:1px solid var(--line);border-radius:14px;padding:12px}
.course-pin{flex:none;width:42px;height:42px;border-radius:12px;background:var(--fairway);display:grid;place-items:center}
.course-pin svg{width:22px;height:22px}
.course-txt{flex:1;min-width:0}
.course-txt b{display:block;font-size:1.0625rem;line-height:1.25}
.course-txt small{display:block;color:var(--sage);font-size:.8125rem}
.change{flex:none;height:38px;padding:0 12px;border-radius:9px;border:1.5px solid rgba(255,255,255,.45);font-weight:800;font-size:.875rem}
.for{margin:18px 0 8px;color:var(--sage);font-size:.9375rem}
.for b{color:var(--white)}
.dayrow{display:flex;gap:8px;align-items:stretch}
.days{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px;margin:-2px;-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}
.days::-webkit-scrollbar{display:none}
.day{position:relative;flex:none;width:58px;padding:8px 0 9px;border-radius:12px;background:var(--pine-2);border:1.5px solid var(--line);text-align:center}
.day small{display:block;font:800 .625rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.day .num{display:block;margin:5px 0 4px;font-size:1.75rem}
.day .mo{font:700 .6875rem/1 var(--body);letter-spacing:0;text-transform:none;color:var(--sage)}
.day.latest small:first-child{color:var(--turf)}
.day[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}
.day[aria-pressed="true"] small,.day[aria-pressed="true"] .mo{color:var(--pine)}
.day[aria-pressed="true"].latest small:first-child{color:var(--fairway)}
.day .dot{position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:var(--turf);color:var(--pine)}
.bymonth{flex:none;width:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:12px;border:1.5px dashed rgba(255,255,255,.35);font-weight:800;font-size:.6875rem;line-height:1.15;text-align:center}
.bymonth svg{width:20px;height:20px;color:var(--flag)}
.played{display:flex;align-items:center;gap:6px;margin:8px 0 0;font-size:.75rem;color:var(--muted)}
.played i{width:7px;height:7px;border-radius:50%;background:var(--turf);color:var(--pine)}

/* winner */
.lead{display:block;width:100%;margin-top:18px;border-radius:16px;overflow:hidden;background:var(--pine-2);border:1.5px solid var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.14);text-align:left}
.lead-media{position:relative;display:block;aspect-ratio:16/9;background:#000}
.lead-media img,.lead-media video{width:100%;height:100%;object-fit:cover}
.chyron{position:absolute;left:12px;top:12px;display:flex;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chyron span{display:flex;align-items:center;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chyron span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chyron span:last-child{background:var(--white);color:var(--pine)}
.lead-media .pl{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:rgba(7,26,15,.7);display:grid;place-items:center;box-shadow:0 0 0 1.5px rgba(255,255,255,.7)}
.lead-media .pl svg{width:15px;height:15px;margin-left:2px}
.lead-info{display:flex;align-items:center;gap:12px;padding:14px}
.av{flex:none;width:44px;height:44px;border-radius:50%;background:var(--pine-3);border:1.5px solid var(--line);display:grid;place-items:center;font-weight:800;font-size:.875rem}
.av.you{background:var(--fairway);border-color:var(--fairway)}
.lead .av{width:48px;height:48px;font-size:1rem;background:var(--white);color:var(--pine);border-color:var(--white)}
.who-l{flex:1;min-width:0}
.who-l b{display:flex;align-items:center;gap:6px;font-size:1.125rem;line-height:1.2}
.who-l small{display:block;color:var(--sage);font-size:.8125rem}
.youtag{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:4px;background:var(--turf);color:var(--pine);font:800 .5625rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase}
.lead-ft{flex:none;text-align:right}
.lead-ft .num{font-size:2.75rem}
.lead-ft .num small{font-size:.45em;color:var(--sage);margin-left:2px}
.lead-ft em{display:block;font-style:normal;font-size:.75rem;color:var(--sage);margin-top:2px}

/* ranking */
.rhead{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:24px 0 10px}
.rhead b{font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--sage)}
.rhead small{color:var(--muted);font-size:.75rem;text-align:right}
.rank{list-style:none;margin:0;padding:0;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.rank li + li{border-top:1px solid rgba(255,255,255,.07)}
.rank li.gap{padding:6px;text-align:center;color:var(--muted);font-weight:800;letter-spacing:.3em;font-size:.75rem}
.row{display:grid;grid-template-columns:34px 40px 1fr auto;gap:10px;align-items:center;width:100%;padding:10px 14px 10px 10px;text-align:left}
.row .pos{width:34px;height:34px;border-radius:8px;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.25rem;background:rgba(255,255,255,.06);color:var(--sage)}
.row .av{width:40px;height:40px;font-size:.8125rem}
li.p1 .pos{background:var(--turf);color:var(--pine)}
li.p2 .pos{background:var(--white);color:var(--pine)}
li.p3 .pos{background:var(--flag);color:var(--pine)}
.nm{min-width:0}
.nm b{display:flex;align-items:center;gap:6px;font-size:.9375rem;line-height:1.2;white-space:nowrap}
.track{position:relative;display:block;height:4px;margin-top:7px;border-radius:2px;background:rgba(255,255,255,.08)}
.track i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:linear-gradient(90deg,rgba(255,225,77,.25),var(--flag))}
.track i::after{content:"";position:absolute;right:-4px;top:-3px;width:10px;height:10px;border-radius:50%;background:var(--white);box-shadow:0 0 0 2px var(--pine-2)}
.row .ft{text-align:right}
.row .ft .num{font-size:1.5rem}
.row .ft small{font:700 .6875rem/1 var(--body);color:var(--muted);margin-left:2px}
li.you{background:linear-gradient(90deg,rgba(255,225,77,.18),transparent 70%);box-shadow:inset 4px 0 0 var(--turf)}
.more{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;margin-top:10px;border-radius:12px;border:1.5px solid var(--line);font-weight:800;font-size:.9375rem;color:var(--sage)}
.more svg{width:16px;height:16px;transition:transform .2s}
.more[aria-expanded="true"] svg{transform:rotate(180deg)}

/* hio */
.jack{margin-top:18px;border-radius:16px;overflow:hidden;background:var(--pine-2);border:1.5px solid var(--line)}
.jack .banner{position:relative;height:118px;background:url(/media/jackpot-banner.jpg) center/cover}
.jack .banner::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,36,22,.05),rgba(18,53,31,.96))}
.jack .chyron{z-index:1}
.jack .chyron span:last-child{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.25rem;letter-spacing:0;padding:3px 10px 2px}
.jack-body{position:relative;z-index:1;margin-top:-30px;padding:0 16px 16px}
.jack h2{font-size:2.5rem}
.jack p{margin:8px 0 0;color:var(--sage);font-size:.9375rem}
.jack p b{color:var(--white)}
.pays{display:grid;grid-template-columns:repeat(3,1fr);margin-top:14px;border-radius:12px;background:var(--pine);border:1px solid var(--line)}
.pays div{padding:10px;text-align:center}
.pays div + div{border-left:1px solid var(--line)}
.pays small{display:block;font:800 .625rem/1.2 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.pays .num{display:block;margin-top:5px;font-size:1.5rem}
.pays div:last-child .num{color:var(--turf)}
.noace{display:flex;align-items:center;gap:14px;margin-top:12px;padding:16px;border-radius:16px;border:1.5px dashed rgba(255,255,255,.3)}
.noace .flag{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(255,225,77,.14);color:var(--turf)}
.noace .flag svg{width:22px;height:22px}
.noace b{display:block;font-size:1.0625rem}
.noace small{color:var(--sage);font-size:.875rem}
.calls .nm small{display:block;margin-top:2px;color:var(--muted);font-size:.75rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* putt */
.putt{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:start;margin-top:18px;padding:14px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.putt img{width:96px;height:96px;border-radius:12px;object-fit:cover}
.putt h2{font-size:2.25rem;margin-top:6px}
.putt p{margin:8px 0 0;color:var(--sage);font-size:.9375rem}
.notify{display:inline-flex;align-items:center;gap:8px;height:44px;margin-top:12px;padding:0 16px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;font-size:.9375rem}
.notify svg{width:18px;height:18px}
.notify[aria-pressed="true"]{background:transparent;color:var(--flag);box-shadow:inset 0 0 0 1.5px var(--flag)}
.soon-note{margin:14px 0 0;text-align:center;color:var(--muted);font-size:.875rem}

.fair{display:flex;gap:12px;margin-top:22px;padding:14px;border-radius:14px;background:rgba(255,225,77,.07);border:1px solid rgba(255,225,77,.22);font-size:.8125rem;line-height:1.55;color:var(--sage)}
.fair svg{flex:none;width:22px;height:22px;color:var(--flag);margin-top:1px}
.fair b{color:var(--white)}
.btn-wide{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:54px;margin-top:16px;border-radius:10px;background:var(--fairway);font-weight:800;font-size:1.0625rem;box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}
.btn-wide svg{width:20px;height:20px}
.btn-quiet{display:block;width:100%;height:46px;margin-top:8px;border-radius:10px;color:var(--sage);font-weight:700}

/* tabs */
.tabs{position:fixed;z-index:31;left:50%;transform:translateX(-50%);bottom:0;width:min(var(--app),100%);height:calc(var(--tabs-h) + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);display:grid;grid-template-columns:repeat(3,1fr);background:var(--pine-deep);border-top:1px solid rgba(255,255,255,.08)}
.tabs a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:700 .75rem/1 var(--body);color:var(--muted)}
.tabs svg{width:22px;height:22px}
.tabs a[aria-current="page"]{color:var(--white)}
.tabs a[aria-current="page"] svg{color:var(--turf)}

/* sheets */
.sheet{position:fixed;inset:0;z-index:60;display:none}
.sheet.open{display:block}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.7)}
.panel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(var(--app),100%);max-height:92svh;overflow-y:auto;background:var(--pine-2);border-radius:20px 20px 0 0;padding:10px var(--pad) calc(22px + env(safe-area-inset-bottom));box-shadow:0 -20px 50px rgba(0,0,0,.5)}
.grab{width:40px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 14px}
.panel h2{font-size:2rem;margin-bottom:14px}
.opt{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border-radius:12px;border:1.5px solid var(--turf);background:var(--pine-3);text-align:left}
.opt b{display:block}
.opt small{color:var(--sage)}
.opt .def{margin-left:auto;font:800 .6875rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase;background:var(--white);color:var(--pine);padding:5px 8px;border-radius:6px}
.soon{margin:10px 0 0;padding:14px;border-radius:12px;border:1.5px dashed var(--line);color:var(--muted);font-weight:700;text-align:center}
.mlist{display:grid;gap:8px}
.mbtn{display:flex;align-items:center;justify-content:space-between;width:100%;padding:14px;border-radius:12px;background:var(--pine-3);border:1.5px solid var(--line);text-align:left}
.mbtn small{display:block;color:var(--sage);font-size:.8125rem}
.mbtn svg{width:18px;height:18px;color:var(--sage)}
.mbtn[aria-current="true"]{border-color:var(--turf)}
.mback{display:inline-flex;align-items:center;gap:4px;height:36px;margin-bottom:6px;font-weight:800;color:var(--flag)}
.mback svg{width:18px;height:18px}
.dgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.dgrid .day{width:auto}
.shot-media{position:relative;margin:0 calc(-1 * var(--pad));aspect-ratio:16/9;background:#000}
.shot-media img,.shot-media video{width:100%;height:100%;object-fit:cover}
.shot-top{display:flex;align-items:center;gap:12px;margin-top:14px}
.shot-ft{display:flex;align-items:baseline;gap:8px;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
.shot-ft .num{font-size:3.25rem}
.shot-ft span{color:var(--sage)}
.shot-meta{margin:6px 0 0;color:var(--sage);font-size:.875rem}
.shot-meta b{color:var(--white)}
.drawer .panel{left:auto;right:max(0px,calc((100vw - var(--app)) / 2));top:0;bottom:0;transform:none;max-height:none;width:min(320px,86vw);border-radius:0;padding:16px 20px}
.drawer .top{display:flex;justify-content:flex-end;margin-bottom:4px}
.who{display:flex;align-items:center;gap:12px;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.who .av{background:var(--fairway);border-color:var(--fairway);font-size:1.125rem}
.who small{display:block;color:var(--sage);font-size:.8125rem}
.drawer nav a{display:block;padding:14px 0;font-weight:600;font-size:1.0625rem;border-bottom:1px solid rgba(255,255,255,.07)}
.drawer nav a[aria-current="page"]{color:var(--turf);font-weight:800}
.drawer nav a.out{color:var(--sage)}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}

/* live leaderboard states */
.app .av,.sheet .av,body[data-page="leaderboard"] .av{--av-size:44px;box-sizing:border-box;position:relative;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;width:var(--av-size);height:var(--av-size);min-width:var(--av-size);max-width:var(--av-size);min-height:var(--av-size);max-height:var(--av-size);flex:0 0 var(--av-size);flex-shrink:0;align-self:center;aspect-ratio:1/1;border-radius:50%;overflow:hidden;padding:0}
.app .lead .av{--av-size:48px}
.app .row .av{--av-size:40px}
.av img,.app .av > img,.sheet .av > img{box-sizing:border-box;display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:cover;object-position:center;border-radius:50%}
.nm > small{display:block;margin-top:2px;font-size:.75rem;color:var(--sage)}
.lead-info .who-l small,.shot-top .who-l small{font-weight:700;font-size:.9375rem}

.course-list{display:grid;gap:8px}
.course-list .opt{border-color:var(--line);background:var(--pine-2)}
.course-list .opt.on{border-color:var(--turf);background:var(--pine-3)}
.lb-skel{background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.14),rgba(255,255,255,.06));background-size:200% 100%;animation:lbshim 1.2s linear infinite}
@keyframes lbshim{to{background-position:-200% 0}}
.lb-line{display:block;height:14px;width:120px;border-radius:6px}
.lb-line.short{width:80px;height:10px;margin-top:6px}
.lb-empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:36px 20px;text-align:center}
.lb-empty .flag{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(255,225,77,.14);color:var(--turf);margin-bottom:4px}
.lb-empty .flag svg{width:22px;height:22px}
.lb-empty b{font-size:1.0625rem}
.lb-empty small{color:var(--sage);font-size:.875rem}
.lb-empty .btn-quiet{margin-top:8px}
.lb-empty-row{padding:18px 14px;text-align:center;color:var(--muted);font-size:.875rem}
.lead-media video,.shot-media video{position:absolute;inset:0;transition:opacity .2s}
.lead-media .chyron,.lead-media .pl,.shot-media .chyron{z-index:2}
.lb-nomedia{display:grid;place-items:center;width:100%;height:100%;color:var(--muted)}
.lb-nomedia svg{width:36px;height:36px}
.lead:disabled{cursor:default}
.day.live small:first-child{color:var(--turf)}

/* Closest to Pin portrait winner spotlight */
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight{
  padding:0;border:1px solid #436B50;border-radius:20px;overflow:hidden;background:#071A0F !important;color:#fff !important;
  box-shadow:0 12px 30px rgba(0,0,0,.32),0 0 0 1px rgba(255,216,77,.12) !important;
}
html[data-theme="light"] body[data-page="leaderboard"] .app #lead.lead-spotlight{
  border-color:#BFD4C5;box-shadow:0 2px 4px rgba(14,36,24,.05),0 12px 30px rgba(14,36,24,.14) !important;
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-media{
  display:block;position:relative;width:100%;aspect-ratio:9/14;border-radius:19px;overflow:hidden;background:#071A0F;isolation:isolate;
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight :is(.lead-poster,.lead-media video){
  position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:center 70%;
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-scrim{
  position:absolute;inset:0;z-index:1;pointer-events:none;
  background:linear-gradient(180deg,rgba(5,20,11,.28) 0%,rgba(5,20,11,0) 16%,rgba(5,20,11,0) 48%,rgba(5,20,11,.48) 65%,rgba(5,20,11,.84) 80%,rgba(5,20,11,.96) 100%);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-top{
  position:absolute;z-index:3;top:16px;left:12px;right:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;pointer-events:none;
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-badge{
  display:inline-flex;align-items:center;gap:5px;min-width:0;min-height:28px;max-width:100%;padding:5px 10px;border-radius:999px;
  background:#FFD84D !important;color:#0B2416 !important;font:800 10px/1.1 var(--body);letter-spacing:.055em;text-transform:uppercase;white-space:nowrap;
  box-shadow:0 3px 10px rgba(0,0,0,.2);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-badge svg{width:14px;height:14px;flex:none;color:#0B2416}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-distance{
  display:inline-flex;align-items:center;flex:0 0 auto;min-height:28px;margin-left:auto;padding:4px 10px;border-radius:999px;
  background:rgba(7,26,15,.76);border:1px solid rgba(255,255,255,.28);color:#fff !important;font:600 11px/1 var(--body);white-space:nowrap;
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-bottom{
  position:absolute;z-index:2;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:12px;padding:0 16px 18px;
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-media .pl{
  position:relative;inset:auto;align-self:flex-end;flex:none;width:48px;height:48px;aspect-ratio:1/1;border-radius:50%;
  display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.95);color:#0B2416 !important;
  box-shadow:0 5px 20px rgba(0,0,0,.28),0 0 0 4px rgba(255,255,255,.18);
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-media .pl svg{width:18px;height:18px;margin-left:2px}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-person{display:flex;align-items:center;gap:9px;flex:1 1 0;min-width:0}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-person .av{
  --av-size:44px;box-sizing:border-box;display:grid;place-items:center;width:44px;height:44px;min-width:44px;max-width:44px;min-height:44px;max-height:44px;
  flex:0 0 44px;flex-shrink:0;aspect-ratio:1/1;border-radius:50%;overflow:hidden;padding:0;
  border:2px solid #fff !important;background:#17402A !important;color:#fff !important;
}
html[data-theme] body[data-page="leaderboard"] .app #lead.lead-spotlight .lead-person .av>img{
  display:block;width:100%;height:100%;object-fit:cover;object-position:center 50%;border-radius:50%;
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-name{display:flex;flex-direction:column;gap:4px;min-width:0}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-name b{
  display:block;color:#fff !important;font:700 17px/1.15 var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 4px rgba(0,0,0,.65);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-name small{
  display:block;color:#F1F5F2 !important;font:500 11px/1.3 var(--body);overflow-wrap:anywhere;text-shadow:0 1px 4px rgba(0,0,0,.8);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize{
  display:flex;flex:0 0 auto;flex-direction:column;align-items:flex-end;justify-content:center;gap:3px;max-width:48%;text-align:right;padding-right:3px;
}
html[data-theme] body[data-page="leaderboard"] .app #lead :is(.lead-prize-label,.lead-prize-value){
  display:block;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-variant-numeric:tabular-nums;text-transform:uppercase;
  color:#FFD84D !important;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.7);
}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize-label{font-size:25px;line-height:1;letter-spacing:.06em;color:#FFF7D6 !important}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize-value{font-size:76px;line-height:.95;padding:0 2px;letter-spacing:-.005em}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize.is-medium .lead-prize-value{font-size:46px}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize.is-long .lead-prize-value{font-size:34px}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize.is-compact .lead-prize-value{font-size:43px;line-height:.95}
html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize-sub{display:block;color:#FFD84D !important;font:800 11px/1.2 var(--body);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
@media (max-width:359px){
 html[data-theme] body[data-page="leaderboard"] .app #lead .lead-bottom{padding:0 12px 14px}
 html[data-theme] body[data-page="leaderboard"] .app #lead .lead-prize-value{font-size:62px}
 html[data-theme] body[data-page="leaderboard"] .app #lead .lead-person{gap:6px}
}

`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const ORD = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const ft1 = n => (Math.floor(n * 10 + 1e-6) / 10).toFixed(1);
  const ico = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const money = n => { const r = Math.round(n * 100) / 100; const digits = Number.isInteger(r) ? 0 : 2; return '$' + r.toLocaleString('en-US', {minimumFractionDigits: digits, maximumFractionDigits: digits}); };
  const TZ = 'America/Toronto';
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Live leaderboard API (same-origin proxy to the TeeShot backend). */
  const getJson = async path => {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 15000);
    try {
      const res = await fetch(path, {signal: ctl.signal, cache: 'no-store', credentials: 'same-origin'});
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || data.error || ('Request failed (' + res.status + ')'));
      return data;
    } finally { clearTimeout(t); }
  };
  const qs = o => { const p = new URLSearchParams(); Object.entries(o).forEach(([k, v]) => { if (v != null && v !== '') p.set(k, String(v)); }); return p.toString(); };

  async function allWinners() {
    const rows = [];
    for (let page = 1; page <= 20; page++) {
      const d = await getJson('/api/leaderboard/winners?' + qs({page, limit: 100, includeCurrent: 'true'}));
      rows.push(...(d.rows || []));
      if (!d.pagination || !d.pagination.hasNextPage) break;
    }
    return rows;
  }

  const dayKey = iso => new Date(iso).toLocaleDateString('en-CA', {timeZone: TZ});
  const ftOf = r => r.distanceFt != null ? r.distanceFt : (r.distanceToPin != null ? r.distanceToPin : null);
  const nameOf = r => r.displayName || 'Golfer';
  const iniOf = r => (r.initials || nameOf(r).replace(/\\./g, '').split(/\\s+/).map(w => w[0] || '').join('')).toUpperCase();
  const amount = v => {
    if (typeof v === 'string' && v.trim() !== '') v = Number(v);
    return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null;
  };
  const poolOf = o => {
    if (!o) return null;
    for (const k of ['poolAmount', 'dailyPool', 'prizePool', 'totalPool']) { const v = amount(o[k]); if (v != null) return v; }
    return null;
  };
  const prizeOf = r => {
    for (const k of ['prizeWon', 'prizeAmount', 'winAmount', 'payoutAmount']) { const v = amount(r[k]); if (v != null && v > 0) return v; }
    return null;
  };
  /* Closest to Pin: the daily winner receives 50% of that day's pool. Only the payout is displayed. */
  const payoutOf = (r, d) => {
    const direct = prizeOf(r);
    if (direct != null) return direct;
    if (r.rank !== 1 || !d) return null;
    const day = state.days.find(x => x.key === d.key) || d;
    let pool = poolOf(r);
    if (pool == null) pool = amount(day.pool);
    if (pool == null) for (const x of day.rows) { pool = poolOf(x); if (pool != null) break; }
    return pool != null && pool > 0 ? pool * 0.5 : null;
  };
  const winnerText = (r, d) => {
    const prize = payoutOf(r, d);
    if (d && d.live) return prize != null ? 'Leading today · can win ' + money(prize) : 'Leading today\\'s contest';
    if (prize != null) return 'Won ' + money(prize);
    return r.rank === 1 ? 'Won the daily prize' : ORD(r.rank) + ' place';
  };

  function decorate(d) {
    const dt = new Date(d.iso + 'T12:00:00Z');
    const opt = o => dt.toLocaleDateString('en-US', Object.assign({timeZone: 'UTC'}, o));
    d.label = opt({weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'});
    d.short = opt({month: 'short', day: 'numeric'});
    d.wk = opt({weekday: 'short'});
    d.dnum = dt.getUTCDate();
    d.mon = opt({month: 'short'});
    d.mkey = d.iso.slice(0, 7);
    d.mlabel = opt({month: 'long', year: 'numeric'});
    d.rows.sort((a, b) => (a.rank - b.rank) || ((ftOf(a) ?? 1e9) - (ftOf(b) ?? 1e9)));
    d.rows.forEach((r, i) => { r.pos = r.rank >= 1 ? r.rank : i + 1; });
    return d;
  }

  /* Group API rows into contest days per course (a contest day ends at windowEnd, 6:30 PM Toronto). */
  function buildDays(rows) {
    const map = new Map();
    rows.forEach(r => {
      if (!r || !r.windowEnd || !r.courseName) return;
      const iso = dayKey(r.windowEnd);
      const key = r.courseName + '|' + iso;
      let d = map.get(key);
      if (!d) map.set(key, d = {key, course: r.courseName, iso, windowStart: r.windowStart, windowEnd: r.windowEnd, rows: [], live: false});
      const existing = d.rows.find(x => x.id === r.id);
      if (!existing) d.rows.push(Object.assign({}, r));
      else ['poolAmount', 'dailyPool', 'prizePool', 'totalPool', 'prizeWon'].forEach(k => { if (existing[k] == null && r[k] != null) existing[k] = r[k]; });
    });
    return [...map.values()].map(decorate);
  }

  const state = {courses: [], course: null, days: [], sel: 0, expanded: false, live: null, loaded: false, error: null};
  const courseDays = () => state.days.filter(d => d.course === state.course).sort((a, b) => b.iso.localeCompare(a.iso));

  /* ---------- rendering ---------- */
  const avatar = (r, cls) => r.faceImage
    ? '<span class="av' + (cls || '') + '" aria-hidden="true" data-initials="' + esc(iniOf(r)) + '"><img src="' + esc(r.faceImage) + '" alt="" loading="lazy" onerror="this.parentElement.textContent=this.parentElement.dataset.initials"></span>'
    : '<span class="av' + (cls || '') + '" aria-hidden="true">' + esc(iniOf(r)) + '</span>';

  const rowHtml = (row, max, sub) => {
    const ft = ftOf(row);
    const prize = row.rank === 1 ? payoutOf(row, state.days.find(x => x.course === row.courseName && row.windowEnd && x.iso === dayKey(row.windowEnd))) : null;
    const isLive = row.windowEnd && state.days.some(x => x.live && x.course === row.courseName && x.iso === dayKey(row.windowEnd));
    const subText = sub || (prize != null && row.pos === 1 && !isLive ? 'Won ' + money(prize) : '');
    return '<li class="' + (row.pos <= 3 ? 'p' + row.pos : '') + '"><button class="row" type="button" data-id="' + esc(row.id) + '">' +
      '<span class="pos">' + row.pos + '</span>' + avatar(row) +
      '<span class="nm"><b>' + esc(nameOf(row)) + '</b>' + (subText ? '<small>' + esc(subText) + '</small>' : '<span class="track" aria-hidden="true"><i style="width:' + (ft != null && max ? Math.max(4, ft / max * 100).toFixed(1) : 4) + '%"></i></span>') + '</span>' +
      '<span class="ft"><b class="num">' + (ft != null ? ft1(ft) : '—') + '</b><small>ft</small></span></button></li>';
  };

  const pill = (d, i) => '<button class="day' + (i === 0 ? ' latest' : '') + (d.live ? ' live' : '') + '" type="button" data-i="' + i + '" aria-pressed="' + (i === state.sel) + '" aria-label="' + (i === 0 ? 'Latest, ' : '') + esc(d.label) + (d.live ? ', in progress' : '') + '"><small>' + (d.live ? 'Today' : i === 0 ? 'Latest' : d.wk) + '</small><b class="num">' + d.dnum + '</b><small class="mo">' + d.mon + '</small></button>';

  function renderCourse() {
    const box = document.querySelector('#p-ctp .course');
    box.querySelector('.course-txt b').textContent = state.course || 'No courses yet';
    const small = box.querySelector('.course-txt small');
    const n = courseDays().length;
    small.textContent = state.loaded ? (n ? n + ' contest day' + (n === 1 ? '' : 's') + ' on record' : 'No contest results yet') : 'Loading…';
    const opts = state.courses.map(c => {
      const k = state.days.filter(d => d.course === c).length;
      return '<button class="opt' + (c === state.course ? ' on' : '') + '" type="button" data-course="' + esc(c) + '" aria-pressed="' + (c === state.course) + '"><span><b>' + esc(c) + '</b><small>' + k + ' contest day' + (k === 1 ? '' : 's') + '</small></span>' + (c === state.course ? '<span class="def">Selected</span>' : '') + '</button>';
    }).join('');
    $('course-list').innerHTML = opts || '<p class="soon">No courses with results yet</p>';
    $('open-course').hidden = state.courses.length < 2;
  }

  function skeleton() {
    $('lead').classList.remove('lead-spotlight');
    $('lead').innerHTML = '<span class="lead-media lb-skel"></span><span class="lead-info"><span class="av" aria-hidden="true"></span><span class="who-l"><b class="lb-skel lb-line"></b><small class="lb-skel lb-line short"></small></span></span>';
    $('lead').disabled = true;
    $('rank').innerHTML = [0, 1, 2, 3, 4].map(() => '<li><span class="row"><span class="pos"></span><span class="av lb-skel"></span><span class="nm"><b class="lb-skel lb-line"></b></span></span></li>').join('');
    $('more').hidden = true;
  }

  function emptyState(title, text, retry) {
    $('lead').classList.remove('lead-spotlight');
    $('lead').disabled = true;
    $('lead').innerHTML = '<span class="lb-empty"><span class="flag" aria-hidden="true">' + ico('i-flag') + '</span><b>' + esc(title) + '</b><small>' + esc(text) + '</small>' + (retry ? '<button class="btn-quiet" type="button" id="lb-retry">Try again</button>' : '') + '</span>';
    $('rank').innerHTML = '<li class="lb-empty-row">' + esc(text) + '</li>';
    $('more').hidden = true;
    $('rank-cap').textContent = '';
    const rb = $('lb-retry'); if (rb) rb.addEventListener('click', load);
  }

  const render = () => {
    renderCourse();
    if (!state.loaded) { skeleton(); return; }
    if (state.error) { $('days').innerHTML = ''; $('day-cap').textContent = '—'; emptyState('Leaderboard unavailable', 'We couldn\\'t load the live results. Please try again.', true); return; }
    const days = courseDays();
    $('days').innerHTML = days.map(pill).join('');
    if (!days.length) {
      $('day-cap').textContent = '—';
      emptyState('No results yet', state.course ? 'No Closest to Pin results for ' + state.course + ' yet.' : 'No Closest to Pin results have been announced yet.');
      return;
    }
    if (state.sel >= days.length) state.sel = 0;
    const d = days[state.sel];
    document.querySelectorAll('#days .day').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === state.sel));
    $('day-cap').textContent = d.label + (d.live ? ' · in progress' : '');
    const w = d.rows.find(r => r.pos === 1) || d.rows[0];
    const ft = ftOf(w);
    const poster = w.thumbnailUrl || '';
    const media = poster ? '<img class="lead-poster" src="' + esc(poster) + '" alt="' + esc(nameOf(w)) + '\\'s shot" onerror="this.remove()">' : '<span class="lb-nomedia">' + ico('i-video') + '</span>';
    const wonLine = winnerText(w, d);
    $('lead').disabled = false;
    const prize = payoutOf(w, d);
    const first = w.pos === 1;
    const place = ORD(w.pos).toUpperCase();
    const badge = d.live && first ? 'LIVE · LEADER' : first ? '1ST · WINNER' : place + ' PLACE';
    const moneySize = v => { const n = money(v).length; return n <= 5 ? '' : n <= 7 ? ' is-medium' : ' is-long'; };
    const value = (label, val, sub) => '<span class="lead-prize' + moneySize(val) + '"><span class="lead-prize-label">' + esc(label) + '</span>' +
      (sub ? '<span class="lead-prize-sub">' + esc(sub) + '</span>' : '') + '<b class="lead-prize-value">' + esc(money(val)) + '</b></span>';
    const compact = (label, val) => '<span class="lead-prize is-compact">' + (label ? '<span class="lead-prize-label">' + esc(label) + '</span>' : '') + '<b class="lead-prize-value">' + esc(val) + '</b></span>';
    let prizeHtml;
    if (!first) prizeHtml = compact(place, 'PLACE');
    else if (d.live) prizeHtml = prize != null ? value('LEADING', prize, 'CAN WIN') : compact('', 'LEADING');
    else prizeHtml = prize != null ? value('WON', prize) : compact('DAILY', 'WINNER');
    const trophy = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0V3Z"/><path d="M8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v4m-4 4h8m-6-4h4"/></svg>';
    $('lead').classList.add('lead-spotlight');
    $('lead').innerHTML = '<span class="lead-media" data-shot="' + esc(w.shotId || '') + '">' + media +
      '<span class="lead-scrim" aria-hidden="true"></span>' +
      '<span class="lead-top"><span class="lead-badge">' + (first ? trophy : '') + '<span>' + esc(badge) + '</span></span>' +
      (ft != null ? '<span class="lead-distance">' + esc(ft1(ft)) + ' ft</span>' : '') + '</span>' +
      '<span class="lead-bottom"><span class="pl" aria-hidden="true">' + ico('i-tri') + '</span>' +
      '<span class="lead-summary"><span class="lead-person">' + avatar(w) + '<span class="lead-name"><b>' + esc(nameOf(w)) + '</b>' +
      (ft != null ? '<small>' + esc(ft1(ft)) + ' ft from the pin</small>' : '') + '</span></span>' + prizeHtml + '</span></span></span>';
    $('lead').setAttribute('aria-label', (d.live ? 'Leader: ' : 'Winner: ') + nameOf(w) + (ft != null ? ', ' + ft1(ft) + ' feet from the pin' : '') + '. Watch the shot');
    if (w.shotId) loadMedia(w.shotId).then(m => {
      const slot = $('lead').querySelector('.lead-media[data-shot="' + CSS.escape(w.shotId) + '"]');
      if (!slot || !m) return;
      if (m.video) {
        const v = document.createElement('video');
        const previewPoster = m.poster || poster;
        v.src = m.video; if (previewPoster) v.poster = previewPoster;
        if (previewPoster) {
          let still = slot.querySelector('img.lead-poster');
          if (!still) {
            slot.querySelectorAll('.lb-nomedia').forEach(x => x.remove());
            still = document.createElement('img'); still.className = 'lead-poster'; still.alt = nameOf(w) + "'s shot";
            still.onerror = () => still.remove();
            slot.prepend(still);
          }
          if (still.getAttribute('src') !== previewPoster) still.src = previewPoster;
        }
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('playsinline', '');
        v.setAttribute('aria-label', nameOf(w) + '\\'s shot');
        // Keep the thumbnail showing until the video has a decoded frame (the cinematic opens on black while it buffers).
        v.style.opacity = '0';
        slot.appendChild(v);
        const reveal = () => { if (!v.isConnected) return; v.style.opacity = '1'; slot.querySelectorAll('img.lead-poster, .lb-nomedia').forEach(x => x.remove()); };
        v.addEventListener('playing', reveal, {once: true});
        v.addEventListener('error', () => v.remove(), {once: true});
        if (!reduceMotion() && !$('p-ctp').hidden) v.play().catch(() => {});
        else v.addEventListener('loadeddata', reveal, {once: true});
      } else if (m.poster && !slot.querySelector('img.lead-poster')) {
        const img = document.createElement('img'); img.className = 'lead-poster'; img.src = m.poster; img.alt = nameOf(w) + '\\'s shot';
        slot.querySelectorAll('.lb-nomedia').forEach(x => x.remove()); slot.prepend(img);
      }
    });
    const n = d.rows.length;
    $('rank-cap').textContent = d.label + (d.live ? ' · live' : ' · final results') + ' · ' + n + ' ranked shot' + (n === 1 ? '' : 's');
    const fts = d.rows.map(ftOf).filter(x => x != null);
    const max = fts.length ? Math.max(...fts) : 0, LIMIT = 10;
    $('rank').innerHTML = (state.expanded || n <= LIMIT ? d.rows : d.rows.slice(0, LIMIT)).map(r => rowHtml(r, max)).join('');
    $('more').hidden = n <= LIMIT;
    $('more').setAttribute('aria-expanded', state.expanded);
    $('more').innerHTML = (state.expanded ? 'Show top 10' : 'Show all ' + n) + ' ' + ico('i-chev-d');
  };

  const pick = i => { state.sel = i; state.expanded = false; render(); const b = $('days').querySelector('[data-i="' + i + '"]'); b && b.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'smooth'}); };
  $('days').addEventListener('click', e => { const b = e.target.closest('.day'); if (b) pick(+b.dataset.i); });
  $('more').addEventListener('click', () => { state.expanded = !state.expanded; render(); });

  /* ---------- shot media ---------- */
  const mediaCache = new Map();
  function loadMedia(shotId) {
    if (!mediaCache.has(shotId)) {
      mediaCache.set(shotId, getJson('/api/leaderboard/shots/' + encodeURIComponent(shotId)).then(data => {
        const s = data.shot || data;
        const items = Array.isArray(s.mediaItems) ? s.mediaItems : [];
        const find = k => items.find(m => m && m.mediaUrl && String(m.mediaKind || '').toLowerCase() === k);
        const vid = find('shot_reel') || find('hole_feed_proxy') || find('hole_annotated') || find('launch_feed_proxy') || find('annotated');
        const pos = find('shot_reel_thumbnail') || find('hole_thumbnail') || find('launch_thumbnail');
        return {video: vid ? vid.mediaUrl : null, poster: pos ? pos.mediaUrl : null, hole: s.holeNumber ?? null, course: s.courseName || null};
      }).catch(() => null));
    }
    return mediaCache.get(shotId);
  }

  /* ---------- sheets ---------- */
  let lastFocus = null;
  const open = sheet => { lastFocus = document.activeElement; sheet.classList.add('open'); document.body.style.overflow = 'hidden'; const f = sheet.querySelector('[data-close].icon-btn, .opt, .mbtn, .shot-close, .btn-wide'); if (f) f.focus(); };
  const close = sheet => { sheet.classList.remove('open'); document.body.style.overflow = ''; sheet.querySelectorAll('video').forEach(v => v.pause()); if (sheet.id === 'drawer') $('open-menu') && $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  const wire = s => s.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(s)));
  document.querySelectorAll('.sheet').forEach(wire);
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open').forEach(close); });

  const showShot = (row, d) => {
    const ft = ftOf(row);
    const prize = payoutOf(row, d);
    const place = row.pos === 1 ? '1st · Winner' : ORD(row.pos) + ' of ' + d.rows.length;
    const poster = row.thumbnailUrl || '';
    $('shot-panel').innerHTML = '<div class="grab" aria-hidden="true"></div><div class="shot-media">' + (poster ? '<img src="' + esc(poster) + '" alt="" onerror="this.remove()">' : '<span class="lb-nomedia">' + ico('i-video') + '</span>') + '<span class="chyron"><span>' + (row.pos === 1 ? '1st' : ORD(row.pos)) + '</span><span>' + (row.pos === 1 ? 'Winner' : 'of ' + d.rows.length) + '</span></span></div>' +
      '<div class="shot-top">' + avatar(row) + '<span class="who-l"><b id="shot-name">' + esc(nameOf(row)) + '</b><small>' + esc(row.pos === 1 ? winnerText(row, d) : place + ' ranked shots') + '</small></span></div>' +
      '<div class="shot-ft"><b class="num">' + (ft != null ? ft1(ft) + ' ft' : '—') + '</b><span>from the pin</span></div>' +
      '<p class="shot-meta"><b>' + esc(row.courseName || d.course) + '</b><span id="shot-hole"></span> · ' + esc(d.label) + '</p>' +
      '<button class="btn-quiet shot-close" type="button" data-close>Close</button>';
    wire($('shot-sheet'));
    open($('shot-sheet'));
    if (!row.shotId) return;
    loadMedia(row.shotId).then(m => {
      if (!m || !$('shot-sheet').classList.contains('open')) return;
      const hole = $('shot-hole'); if (hole && m.hole != null) hole.textContent = ' · Hole ' + m.hole;
      if (!m.video) return;
      const box = $('shot-panel').querySelector('.shot-media');
      const v = document.createElement('video');
      v.src = m.video; if (m.poster || poster) v.poster = m.poster || poster;
      v.playsInline = true; v.controls = true; v.muted = true; v.loop = true; v.preload = 'metadata'; v.setAttribute('playsinline', '');
      v.style.opacity = '0';
      box.appendChild(v);
      const revealSheet = () => { if (!v.isConnected) return; v.style.opacity = '1'; box.querySelectorAll('img, .lb-nomedia').forEach(x => x.remove()); };
      v.addEventListener('playing', revealSheet, {once: true});
      v.addEventListener('loadeddata', revealSheet, {once: true});
      v.addEventListener('error', () => v.remove(), {once: true});
      if (!reduceMotion()) v.play().catch(() => {});
    });
  };
  const findRow = (d, id) => d && d.rows.find(r => r.id === id);
  $('lead').addEventListener('click', () => { const d = courseDays()[state.sel]; if (d && d.rows.length) showShot(d.rows.find(r => r.pos === 1) || d.rows[0], d); });
  $('rank').addEventListener('click', e => { const b = e.target.closest('.row[data-id]'); if (!b) return; const d = courseDays()[state.sel]; const r = findRow(d, b.dataset.id); if (r) showShot(r, d); });

  /* closest calls (Hole-in-One tab): best real tee shots on record */
  let calls = [];
  function renderCalls() {
    const all = state.days.flatMap(d => d.rows.filter(r => ftOf(r) != null).map(r => ({r, d})));
    calls = all.sort((a, b) => ftOf(a.r) - ftOf(b.r)).slice(0, 8);
    $('calls').innerHTML = calls.length
      ? calls.map((c, i) => rowHtml(Object.assign({}, c.r, {pos: i + 1}), 0, (c.r.courseName || c.d.course) + ' · ' + c.d.short)).join('')
      : '<li class="lb-empty-row">' + (state.error ? 'Couldn\\'t load results.' : 'No recorded shots yet.') + '</li>';
  }
  $('calls').addEventListener('click', e => { const b = e.target.closest('.row[data-id]'); if (!b) return; const c = calls.find(x => x.r.id === b.dataset.id); if (c) showShot(c.r, c.d); });

  function renderHio(rows) {
    const box = document.querySelector('#p-hio .noace');
    if (!box) return;
    if (rows && rows.length) {
      const w = rows[0];
      box.innerHTML = avatar(w) + '<span><b>' + esc(nameOf(w)) + '</b><small>Hole-in-one · ' + esc(w.courseName || '') + (w.windowEnd ? ' · ' + esc(new Date(w.windowEnd).toLocaleDateString('en-US', {timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric'})) : '') + (prizeOf(w) != null ? ' · Won ' + money(prizeOf(w)) : '') + '</small></span>';
    }
  }

  /* month picker */
  const showMonths = () => {
    const months = [];
    courseDays().forEach((d, i) => { let m = months.find(x => x.key === d.mkey); if (!m) months.push(m = {key: d.mkey, label: d.mlabel, days: []}); m.days.push(i); });
    $('month-body').innerHTML = '<h2 class="display" id="month-title">Pick a month</h2>' + (months.length ? '<div class="mlist">' + months.map(m => '<button class="mbtn" type="button" data-m="' + m.key + '"' + (m.days.includes(state.sel) ? ' aria-current="true"' : '') + '><span><b>' + m.label + '</b><small>' + m.days.length + ' contest day' + (m.days.length === 1 ? '' : 's') + '</small></span>' + ico('i-chev-r') + '</button>').join('') + '</div>' : '<p class="soon">No contest days yet</p>');
  };
  const showMonthDays = key => {
    const days = courseDays();
    const idx = days.map((d, i) => i).filter(i => days[i].mkey === key);
    const label = days[idx[0]] ? days[idx[0]].mlabel : '';
    $('month-body').innerHTML = '<button class="mback" type="button" id="mback">' + ico('i-chev-l') + 'Months</button><h2 class="display" id="month-title">' + esc(label) + '</h2><div class="dgrid">' + idx.map(i => pill(days[i], i)).join('') + '</div>';
    $('mback').focus();
  };
  $('month-body').addEventListener('click', e => {
    const mb = e.target.closest('.mbtn'); if (mb) return showMonthDays(mb.dataset.m);
    if (e.target.closest('#mback')) { showMonths(); const f = $('month-body').querySelector('.mbtn'); f && f.focus(); return; }
    const db = e.target.closest('.day'); if (db) { close($('month-sheet')); pick(+db.dataset.i); }
  });
  $('open-month').addEventListener('click', () => { showMonths(); open($('month-sheet')); const f = $('month-body').querySelector('.mbtn'); f && f.focus(); });
  $('latest-btn').addEventListener('click', () => { close($('month-sheet')); pick(0); });
  $('open-course').addEventListener('click', () => open($('course-sheet')));
  $('course-list').addEventListener('click', e => {
    const b = e.target.closest('[data-course]'); if (!b) return;
    state.course = b.dataset.course; state.sel = 0; state.expanded = false;
    close($('course-sheet')); render();
  });

  /* game tabs */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const selectTab = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
    $('fair').hidden = t.id === 't-putt';
    const v = $('lead').querySelector('video'); if (v) { if (t.id === 't-ctp' && !reduceMotion()) v.play().catch(() => {}); else v.pause(); }
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const k = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!k) return;
      const n = tabs[(i + k + tabs.length) % tabs.length]; selectTab(n); n.focus();
    });
  });
  $('notify').addEventListener('click', () => { const b = $('notify'), on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? "We'll let you know" : 'Notify me'; b.querySelector('use').setAttribute('href', on ? '#i-check' : '#i-bell'); });

  /* ---------- load ---------- */
  async function load() {
    state.loaded = false; state.error = null; render();
    try {
      const [winners, live, inprogress, hio] = await Promise.all([
        allWinners(),
        getJson('/api/leaderboard/live?' + qs({page: 1, limit: 50})).catch(() => null),
        getJson('/api/leaderboard/live?' + qs({page: 1, limit: 50, view: 'inprogress'})).catch(() => null),
        getJson('/api/leaderboard/hio-winners').catch(() => null)
      ]);
      state.live = live;
      let rows = winners.slice();
      if (live && Array.isArray(live.rows)) rows = rows.concat(live.rows);
      const days = buildDays(rows);
      if (inprogress && Array.isArray(inprogress.rows) && inprogress.rows.length && inprogress.windowEnd) {
        const liveDays = buildDays(inprogress.rows);
        liveDays.forEach(ld => { ld.live = true; const i = days.findIndex(d => d.key === ld.key); if (i >= 0) days[i] = ld; else days.push(ld); });
      }
      /* /live poolAmount describes the featured window, or the current window when in progress. */
      [inprogress, live].forEach(resp => {
        if (!resp || !Array.isArray(resp.rows) || !resp.rows.length) return;
        const pool = poolOf(resp);
        if (pool == null) return;
        const end = resp.displaySource === 'champions' ? resp.featuredWindowEnd : resp.windowEnd;
        if (!end) return;
        const iso = dayKey(end);
        const respCourses = new Set(resp.rows.filter(r => r.windowEnd && dayKey(r.windowEnd) === iso).map(r => r.courseName));
        days.forEach(d => { if (d.iso === iso && respCourses.has(d.course)) d.pool = pool; });
      });
      state.days = days;
      const courses = [];
      const add = c => { if (c && !courses.includes(c)) courses.push(c); };
      ((live && live.courses) || []).forEach(add);
      days.slice().sort((a, b) => b.iso.localeCompare(a.iso)).forEach(d => add(d.course));
      state.courses = courses;
      const wanted = new URLSearchParams(location.search).get('course');
      state.course = (wanted && courses.includes(wanted)) ? wanted : courses[0] || null;
      const wantDate = new URLSearchParams(location.search).get('date');
      state.sel = 0;
      if (wantDate) { const i = courseDays().findIndex(d => d.iso === wantDate); if (i >= 0) state.sel = i; }
      renderHio(hio && hio.rows);
    } catch (e) {
      state.error = e;
      state.days = [];
    }
    state.loaded = true;
    render();
    renderCalls();
  }
  renderCalls();
  load();
})();
`,
];
