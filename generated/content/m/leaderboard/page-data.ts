/* Auto-generated */
export const title = "TeeShot.ai · Leaderboard";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "leaderboard";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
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
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const F = '/media/';
  const ME = 'Alex M.';
  const ORD = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const ft1 = n => (Math.floor(n * 10 + 1e-6) / 10).toFixed(1);
  const ico = id => \`<svg aria-hidden="true"><use href="#\${id}"/></svg>\`;
  const ini = n => n.replace('.', '').split(' ').map(w => w[0]).join('');
  const CLIPS = ['e', 'c', 'a', 'd', 'f'];

  /* sample contest days (newest first). you = the signed-in golfer's result that day */
  const DAYS = [
    {iso: '2026-12-03', n: 14, w: 11.2, img: 'shot-dec3.jpg'},
    {iso: '2026-11-22', n: 23, w: 4.9, you: {rank: 6, ft: 14.2, clip: 'a'}},
    {iso: '2026-11-21', n: 31, w: 3.6, you: {rank: 1, ft: 3.6, clip: 'c'}},
    {iso: '2026-11-20', n: 27, w: 7.5, you: {rank: 9, ft: 22.8, clip: 'd'}},
    {iso: '2026-11-18', n: 12, w: 9.3},
    {iso: '2026-11-17', n: 10, w: 15.6},
    {iso: '2026-11-06', n: 18, w: 8.1},
    {iso: '2026-10-18', n: 16, w: 6.2, you: {rank: 4, ft: 18.4, clip: 'f'}},
    {iso: '2026-09-04', n: 20, w: 5.4},
    {iso: '2026-09-02', n: 11, w: 12.7},
    {iso: '2026-07-08', n: 15, w: 10.0}
  ];
  const NAMES = ['Jordan P.', 'Sam R.', 'Priya K.', 'Marcus T.', 'Olivia B.', 'Dev S.', 'Chris W.', 'Taylor N.', 'Ben H.', 'Maya L.', 'Ryan G.', 'Noah F.', 'Emma D.', 'Liam C.', 'Ava J.', 'Ethan M.', 'Zoe K.', 'Owen R.', 'Leah S.', 'Jack V.', 'Nina A.', 'Cole B.', 'Ella W.', 'Max P.', 'Grace H.', 'Luke D.', 'Ivy T.', 'Sean O.', 'Kate M.', 'Adam Z.', 'Ruby F.', 'Theo G.'];
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  DAYS.forEach((d, di) => {
    const r = rng(di * 7919 + 17), names = NAMES.slice();
    for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; }
    const fts = [], others = d.n - (d.you ? 1 : 0);
    if (d.you && d.you.rank > 1) {
      fts.push(d.w);
      for (let i = 1; i < d.you.rank - 1; i++) fts.push(d.w + 0.2 + r() * (d.you.ft - d.w - 0.6));
      while (fts.length < others) fts.push(d.you.ft + 0.4 + r() * 58);
    } else if (d.you) {
      while (fts.length < others) fts.push(d.you.ft + 0.4 + r() * 58);
    } else {
      fts.push(d.w);
      while (fts.length < others) fts.push(d.w + 0.3 + r() * 62);
    }
    let rows = fts.map((ft, i) => ({name: names[i], ft: Math.floor(ft * 10) / 10}));
    if (d.you) rows.push({name: ME, ft: d.you.ft, you: true, clip: d.you.clip});
    rows.sort((a, b) => a.ft - b.ft || (a.you ? -1 : 1));
    for (let i = 1; i < rows.length; i++) if (rows[i].ft <= rows[i - 1].ft && !rows[i].you) rows[i].ft = Math.round((rows[i - 1].ft + 0.1) * 10) / 10;
    rows.forEach((row, i) => { row.pos = i + 1; row.clip = row.clip || CLIPS[(di + i) % CLIPS.length]; });
    d.rows = rows;
    const dt = new Date(d.iso + 'T12:00:00');
    d.label = dt.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'});
    d.short = dt.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
    d.wk = dt.toLocaleDateString('en-US', {weekday: 'short'});
    d.dnum = dt.getDate(); d.mon = dt.toLocaleDateString('en-US', {month: 'short'});
    d.mkey = d.iso.slice(0, 7); d.mlabel = dt.toLocaleDateString('en-US', {month: 'long', year: 'numeric'});
  });

  let sel = 0, expanded = false;

  /* day pills */
  const pill = (d, i) => \`<button class="day\${i === 0 ? ' latest' : ''}" type="button" data-i="\${i}" aria-pressed="\${i === sel}" aria-label="\${i === 0 ? 'Latest, ' : ''}\${d.label}\${d.you ? ', you played' : ''}"><small>\${i === 0 ? 'Latest' : d.wk}</small><b class="num">\${d.dnum}</b><small class="mo">\${d.mon}</small>\${d.you ? '<span class="dot" aria-hidden="true"></span>' : ''}</button>\`;
  $('days').innerHTML = DAYS.map(pill).join('');
  $('days').addEventListener('click', e => { const b = e.target.closest('.day'); if (b) pick(+b.dataset.i); });

  const rowHtml = (row, max, sub) => \`<li class="\${row.pos <= 3 ? 'p' + row.pos : ''}\${row.you ? ' you' : ''}"><button class="row" type="button" data-pos="\${row.pos}">
      <span class="pos">\${row.pos}</span><span class="av\${row.you ? ' you' : ''}" aria-hidden="true">\${ini(row.name)}</span>
      <span class="nm"><b>\${row.name}\${row.you ? ' <span class="youtag">You</span>' : ''}</b>\${sub ? \`<small>\${sub}</small>\` : \`<span class="track" aria-hidden="true"><i style="width:\${Math.max(4, row.ft / max * 100).toFixed(1)}%"></i></span>\`}</span>
      <span class="ft"><b class="num">\${ft1(row.ft)}</b><small>ft</small></span></button></li>\`;

  const render = () => {
    const d = DAYS[sel], w = d.rows[0];
    document.querySelectorAll('#days .day').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === sel));
    $('day-cap').textContent = d.label;
    const media = d.img ? \`<img src="\${F}\${d.img}" alt="\${w.name}'s shot">\` : \`<video src="\${F}swing-\${w.clip}.mp4" poster="\${F}swing-\${w.clip}.jpg" playsinline muted loop autoplay preload="metadata" aria-label="\${w.name}'s shot"></video>\`;
    $('lead').innerHTML = \`<span class="lead-media">\${media}<span class="chyron"><span>1st</span><span>Winner</span></span>\${d.img ? '' : \`<span class="pl" aria-hidden="true">\${ico('i-tri')}</span>\`}</span>
      <span class="lead-info"><span class="av" aria-hidden="true">\${ini(w.name)}</span><span class="who-l"><b>\${w.name}\${w.you ? ' <span class="youtag">You</span>' : ''}</b><small>Won the daily prize pool</small></span>
      <span class="lead-ft"><b class="num">\${ft1(w.ft)}<small>ft</small></b><em>from the pin</em></span></span>\`;
    $('lead').setAttribute('aria-label', \`Winner: \${w.name}, \${ft1(w.ft)} feet from the pin. Watch the shot\`);
    if (!d.img && matchMedia('(prefers-reduced-motion: reduce)').matches) { const v = $('lead').querySelector('video'); v.removeAttribute('autoplay'); v.pause(); }
    $('rank-cap').textContent = \`\${d.label} · final results · \${d.n} players\`;
    const max = d.rows[d.rows.length - 1].ft, LIMIT = 10;
    let html;
    if (expanded || d.rows.length <= LIMIT) html = d.rows.map(r => rowHtml(r, max)).join('');
    else {
      html = d.rows.slice(0, LIMIT).map(r => rowHtml(r, max)).join('');
      const me = d.rows.find(r => r.you);
      if (me && me.pos > LIMIT) html += \`<li class="gap" aria-hidden="true">···</li>\` + rowHtml(me, max);
    }
    $('rank').innerHTML = html;
    $('more').hidden = d.rows.length <= LIMIT;
    $('more').setAttribute('aria-expanded', expanded);
    $('more').innerHTML = (expanded ? 'Show top 10' : \`Show all \${d.n} players\`) + ' ' + ico('i-chev-d');
  };
  const pick = i => { sel = i; expanded = false; render(); const b = $('days').querySelector(\`[data-i="\${i}"]\`); b && b.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'smooth'}); };
  $('more').addEventListener('click', () => { expanded = !expanded; render(); });

  /* closest calls: best tee shots on record across all days */
  const calls = DAYS.flatMap(d => d.rows.map(r => ({...r, day: d}))).sort((a, b) => a.ft - b.ft).slice(0, 8);
  $('calls').innerHTML = calls.map((c, i) => rowHtml({...c, pos: i + 1}, 0, \`Glen Eagle Golf Club · \${c.day.short}\`)).join('');

  /* shot sheet */
  let lastFocus = null;
  const open = sheet => { lastFocus = document.activeElement; sheet.classList.add('open'); document.body.style.overflow = 'hidden'; const f = sheet.querySelector('[data-close].icon-btn, .opt, .mbtn, .shot-close, .btn-wide'); if (f) f.focus(); };
  const close = sheet => { sheet.classList.remove('open'); document.body.style.overflow = ''; sheet.querySelectorAll('video').forEach(v => v.pause()); if (sheet.id === 'drawer') $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  const wire = s => s.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(s)));
  document.querySelectorAll('.sheet').forEach(wire);
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open').forEach(close); });

  const showShot = (row, d) => {
    const media = d.img && row.pos === 1 ? \`<img src="\${F}\${d.img}" alt="">\` : \`<video src="\${F}swing-\${row.clip}.mp4" poster="\${F}swing-\${row.clip}.jpg" playsinline muted loop controls preload="metadata"></video>\`;
    const place = row.pos === 1 ? '1st · Winner' : \`\${ORD(row.pos)} of \${d.n}\`;
    $('shot-panel').innerHTML = \`<div class="grab" aria-hidden="true"></div><div class="shot-media">\${media}<span class="chyron"><span>\${place.split(' · ')[0].split(' of ')[0]}</span><span>\${row.pos === 1 ? 'Winner' : 'of ' + d.n}</span></span></div>
      <div class="shot-top"><span class="av\${row.you ? ' you' : ''}" aria-hidden="true">\${ini(row.name)}</span><span class="who-l"><b id="shot-name">\${row.name}\${row.you ? ' <span class="youtag">You</span>' : ''}</b><small>\${row.pos === 1 ? 'Won the daily prize pool' : place + ' players'}</small></span></div>
      <div class="shot-ft"><b class="num">\${ft1(row.ft)} ft</b><span>from the pin</span></div>
      <p class="shot-meta"><b>Glen Eagle Golf Club</b> · Hole 7 · \${d.label}</p>
      \${row.you ? \`<a class="btn-wide" href="/m/my-swings.html">See it in My Swings \${ico('i-arrow')}</a>\` : ''}
      <button class="btn-quiet shot-close" type="button" data-close>Close</button>\`;
    wire($('shot-sheet'));
    open($('shot-sheet'));
    const v = $('shot-panel').querySelector('video');
    if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
  };
  $('lead').addEventListener('click', () => showShot(DAYS[sel].rows[0], DAYS[sel]));
  $('rank').addEventListener('click', e => { const b = e.target.closest('.row'); if (b) showShot(DAYS[sel].rows[+b.dataset.pos - 1], DAYS[sel]); });
  $('calls').addEventListener('click', e => { const b = e.target.closest('.row'); if (!b) return; const c = calls[+b.dataset.pos - 1]; showShot(c.day.rows[c.pos - 1], c.day); });

  /* month picker */
  const months = [];
  DAYS.forEach((d, i) => { let m = months.find(x => x.key === d.mkey); if (!m) months.push(m = {key: d.mkey, label: d.mlabel, days: []}); m.days.push(i); });
  const showMonths = () => {
    $('month-body').innerHTML = \`<h2 class="display" id="month-title">Pick a month</h2><div class="mlist">\${months.map(m => \`<button class="mbtn" type="button" data-m="\${m.key}"\${m.days.includes(sel) ? ' aria-current="true"' : ''}><span><b>\${m.label}</b><small>\${m.days.length} contest day\${m.days.length === 1 ? '' : 's'}</small></span>\${ico('i-chev-r')}</button>\`).join('')}</div>\`;
  };
  const showMonthDays = key => {
    const m = months.find(x => x.key === key);
    $('month-body').innerHTML = \`<button class="mback" type="button" id="mback">\${ico('i-chev-l')}Months</button><h2 class="display" id="month-title">\${m.label}</h2><div class="dgrid">\${m.days.map(i => pill(DAYS[i], i)).join('')}</div>\`;
    $('mback').focus();
  };
  $('month-body').addEventListener('click', e => {
    const mb = e.target.closest('.mbtn'); if (mb) return showMonthDays(mb.dataset.m);
    if (e.target.closest('#mback')) { showMonths(); $('month-body').querySelector('.mbtn').focus(); return; }
    const db = e.target.closest('.day'); if (db) { close($('month-sheet')); pick(+db.dataset.i); }
  });
  $('open-month').addEventListener('click', () => { showMonths(); open($('month-sheet')); $('month-body').querySelector('.mbtn').focus(); });
  $('latest-btn').addEventListener('click', () => { close($('month-sheet')); pick(0); });
  $('open-course').addEventListener('click', () => open($('course-sheet')));
  $('open-menu').addEventListener('click', () => { $('open-menu').setAttribute('aria-expanded', 'true'); open($('drawer')); });

  /* game tabs */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const selectTab = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
    $('fair').hidden = t.id === 't-putt';
    const v = $('lead').querySelector('video'); if (v) { if (t.id === 't-ctp' && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); else v.pause(); }
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const k = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!k) return;
      const n = tabs[(i + k + tabs.length) % tabs.length]; selectTab(n); n.focus();
    });
  });
  $('notify').addEventListener('click', () => { const b = $('notify'), on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? "We'll let you know" : 'Notify me'; b.querySelector('use').setAttribute('href', on ? '#i-check' : '#i-bell'); });

  render();
})();
`,
];
