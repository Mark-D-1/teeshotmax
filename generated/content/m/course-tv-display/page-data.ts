/* Auto-generated */
export const title = "TeeShot.ai · Course TV";
export const description = "";
export const bodyClass = "tv";
export const section = "mobile";
export const pageId = "course-tv-display";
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
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;height:100%;overflow:hidden;background:var(--pine-deep);color:var(--white);font-family:var(--body);-webkit-font-smoothing:antialiased}
img,video,svg{display:block}
.d{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88}
/* the screen is drawn at a fixed size and scaled to fit any display */
.stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:radial-gradient(120% 80% at 30% 0%,var(--pine-2),var(--pine) 55%,var(--pine-deep))}
.stage::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
.card{position:absolute;border-radius:18px;background:var(--pine-2);border:2px solid var(--line);overflow:hidden}

/* header */
.top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;background:var(--pine-deep)}
.top::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:none}
.brand img{width:auto}
.course h1{margin:0;white-space:nowrap}
.top > *{flex:none}
.cta .q,.pill,.announce b{white-space:nowrap}
.course p{margin:6px 0 0;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--flag)}
.cta{display:flex;align-items:center}
.cta .q{margin:0}
.btn-red{background:var(--flag);color:var(--pine)}
.pill{display:inline-flex;align-items:center;border-radius:999px;font-weight:800;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
.announce{border:2px solid var(--line);border-radius:12px;background:var(--pine-2)}
.announce small{display:block;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--turf)}
.clock{display:flex;align-items:baseline;gap:8px}
.clock small{font-family:var(--body);font-style:normal;font-weight:800}

/* replay */
.replay{position:absolute;overflow:hidden;border-radius:18px;background:#000;border:2px solid var(--line)}
.replay video{width:100%;height:100%;object-fit:cover}
.chy{position:absolute;display:flex;box-shadow:0 10px 24px rgba(0,0,0,.4)}
.chy span{display:flex;align-items:center;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.chy span:first-child{background:var(--fairway);border-left:6px solid var(--white)}
.chy span:nth-child(2){background:var(--white);color:var(--pine)}
.chy span:nth-child(3){background:var(--pine-deep);color:var(--flag)}
.stats{position:absolute;display:flex;align-items:center;background:var(--white);color:var(--pine);border-radius:14px;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.stats .pin{display:flex;align-items:flex-end;gap:10px}
.stats .pin b{color:var(--pine)}
.stats .pin b small{font-size:.45em;color:var(--fairway)}
.stats .pin span{font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#4E6656}
.stats .sep{align-self:stretch;width:2px;background:#DCEAE0}
.stats .m > small{display:block;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#4E6656}
.stats .m b{white-space:nowrap}
.stats .m b small{font-family:var(--body);font-style:normal;font-weight:800;color:#4E6656}
.who{position:absolute}
.who .nm{display:inline-block;background:var(--fairway);border-left:6px solid var(--white)}
.who .meta{display:block;width:max-content;background:var(--white);color:var(--pine);font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.prog{position:absolute;display:flex;align-items:center}
.prog .bar{flex:1;border-radius:6px;background:rgba(255,255,255,.28);overflow:hidden}
.prog .bar i{display:block;height:100%;width:0;background:var(--turf);color:var(--pine)}
.prog .next{font-weight:800;white-space:nowrap}
.shade{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(180deg,transparent,rgba(7,26,15,.75))}

/* offer */
.offer .head{display:flex;align-items:center;justify-content:space-between}
.tag{display:inline-flex;align-items:center;font-weight:800;letter-spacing:.14em;text-transform:uppercase;background:var(--white);color:var(--pine);border-left:6px solid var(--fairway)}
.dots{display:flex;gap:8px}
.dots i{height:12px;width:12px;border-radius:6px;background:rgba(255,255,255,.3);transition:width .3s}
.dots i.on{width:40px;background:var(--white)}
.offer img.photo{width:100%;object-fit:cover}
.offer h2{margin:0}
.qrcard{background:#fff;border-radius:16px;overflow:hidden;color:var(--pine)}
.qrcard .code{display:grid;place-items:center}
.qrcard .code svg{width:100%;height:auto}
.qr-cta{display:block;text-align:left}

/* winner spotlight + recent winners */
.spot{display:flex;align-items:center}
.av{position:relative;flex:none;display:grid;place-items:center;border-radius:50%;background:var(--fairway);font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;color:#fff}
.av .badge{position:absolute;left:50%;transform:translateX(-50%);text-transform:uppercase;background:var(--white);color:var(--pine);font-family:var(--body);font-style:normal;font-weight:800;letter-spacing:.14em;border-radius:6px;white-space:nowrap}
.spot .info{flex:1;min-width:0}
.spot .when{font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.spot .det{color:var(--sage);font-weight:600}
.spot .won{text-align:right}
.spot .won small{display:block;font-weight:800;letter-spacing:.16em;color:var(--sage)}
.spot .won b{color:var(--turf)}
.recent .rh{display:flex;align-items:center;justify-content:space-between;background:var(--fairway)}
.recent .rh b{margin:0}
.recent .rh span{font-weight:700}
.recent .rh span b{font-family:var(--body);font-style:normal;color:#fff}
.recent ul{list-style:none;margin:0;padding:0}
.recent li{display:flex;align-items:center;border-top:2px solid var(--line)}
.recent li:first-child{border-top:0}
.recent .mini{flex:none;display:grid;place-items:center;border-radius:50%;background:var(--pine-3);border:2px solid var(--line);font-weight:800}
.recent .rn{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.recent .rn b{color:#fff}
.recent .rn .g{color:var(--sage)}
.recent .rn .g::before{content:" · "}
.recent .rd{color:var(--flag);font-weight:800}
.recent .ra{text-align:right}

/* ticker */
.ticker{position:absolute;display:flex;align-items:center;border-radius:14px;background:var(--pine-2);border:2px solid var(--line);overflow:hidden}
.ticker .live{flex:none;display:flex;align-items:center;align-self:stretch;background:var(--fairway);font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.ticker .live i{border-radius:50%;background:#fff;animation:blink 1.4s steps(2,start) infinite}
@keyframes blink{to{opacity:.25}}
.ticker ul{flex:1;display:flex;list-style:none;margin:0;padding:0;min-width:0}
.ticker li{flex:1;display:flex;align-items:center;white-space:nowrap;overflow:hidden;border-left:2px solid var(--line);font-weight:700}
.ticker li b{flex:none;border-radius:6px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;background:var(--white);color:var(--pine)}
.ticker li b.new{background:var(--turf);color:var(--pine)}
.fade{animation:fadein .5s ease}
@keyframes fadein{from{opacity:0}to{opacity:1}}

/* ===== TV layout, 1920 x 1080 ===== */
.tv .top{height:104px;padding:0 28px;gap:24px}
.tv .brand img{height:40px}
.tv .course{padding-left:24px;border-left:2px solid var(--line)}
.tv .course h1{font-size:44px}
.tv .course p{font-size:16px}
.tv .cta{gap:18px;margin-left:auto}
.tv .cta .q{font-size:34px}
.tv .pill{height:54px;padding:0 22px;font-size:21px}
.tv .announce{padding:7px 16px}
.tv .announce small{font-size:13px}
.tv .announce b{font-size:36px}
.tv .clock b{font-size:66px}
.tv .clock small{font-size:22px}
.tv .replay{left:32px;top:120px;width:1424px;height:704px}
.tv .chy{left:0;top:26px}
.tv .chy span{height:50px;padding:0 20px;font-size:21px}
.tv .stats{right:490px;top:146px;gap:22px;padding:14px 24px}  /* over the top-right of the replay */
.tv .stats .pin b{font-size:84px}
.tv .stats .pin span{font-size:15px;padding-bottom:12px;width:84px;line-height:1.2}
.tv .stats .m > small{font-size:13px}
.tv .stats .m b{font-size:44px}
.tv .stats .m b small{font-size:15px}
.tv .shade{height:230px}
.tv .who{left:0;bottom:84px}
.tv .who .nm{padding:8px 26px 6px 22px;font-size:64px}
.tv .who .meta{padding:9px 22px;font-size:18px}
.tv .prog{left:34px;right:34px;bottom:26px;gap:28px}
.tv .prog .bar{height:9px}
.tv .prog .next{font-size:24px}
.tv .offer{left:1476px;top:120px;width:412px;height:884px;padding:22px}
.tv .tag{height:40px;padding:0 14px;font-size:16px}
.tv .offer img.photo{height:250px;margin-top:18px;border-radius:12px}
.tv .offer h2{margin-top:20px;font-size:62px}
.tv .qrcard{margin:20px auto 0;width:300px}
.tv .qrcard .code{padding:22px 22px 14px}
.tv .qr-cta{padding:14px 20px 12px;font-size:30px}
.tv .spot{left:32px;top:844px;width:664px;height:160px;padding:18px 26px 18px 22px;gap:22px}
.tv .av{width:120px;height:120px;font-size:58px}
.tv .av .badge{bottom:-8px;padding:5px 9px;font-size:12px}
.tv .spot .when{font-size:15px}
.tv .spot .nm{margin:6px 0 4px;font-size:52px}
.tv .spot .det{font-size:18px}
.tv .spot .won small{font-size:14px}
.tv .spot .won b{font-size:76px}
.tv .recent{left:716px;top:844px;width:740px;height:160px}
.tv .recent .rh{height:46px;padding:0 20px}
.tv .recent .rh b{font-size:30px}
.tv .recent .rh span{font-size:17px}
.tv .recent li{height:37px;padding:0 20px;gap:14px;font-size:18px}
.tv .recent .mini{width:28px;height:28px;font-size:12px}
.tv .recent .rd{width:80px;text-align:right;font-size:17px}
.tv .recent .ra{width:110px;font-size:32px}
.tv .ticker{left:32px;right:32px;top:1020px;height:48px}
.tv .ticker .live{gap:12px;padding:0 22px;font-size:17px}
.tv .ticker .live i{width:11px;height:11px}
.tv .ticker li{gap:14px;padding:0 22px;font-size:19px}
.tv .ticker li b{padding:4px 9px;font-size:13px}

/* ===== Portrait layout (phone or a TV turned upright), 1080 x 1920 ===== */
.portrait .top{height:150px;padding:0 44px;gap:28px}
.portrait .brand img{height:50px}
.portrait .course{padding-left:28px;border-left:2px solid var(--line)}
.portrait .course h1{font-size:50px}
.portrait .course p{font-size:20px}
.portrait .clock{margin-left:auto}
.portrait .clock b{font-size:84px}
.portrait .clock small{font-size:26px}
.portrait .cta{position:absolute;left:44px;right:44px;top:178px;justify-content:space-between;gap:24px}
.portrait .cta .q{font-size:46px;line-height:.9}
.portrait .pill{height:76px;padding:0 30px;font-size:30px}
.portrait .announce{position:absolute;left:44px;right:44px;top:282px;display:flex;align-items:baseline;justify-content:space-between;padding:12px 22px}
.portrait .announce small{font-size:20px}
.portrait .announce b{font-size:48px}
.portrait .replay{left:44px;top:384px;width:992px;height:558px}
.portrait .chy{left:0;top:24px}
.portrait .chy span{height:50px;padding:0 18px;font-size:22px}
.portrait .shade{height:220px}
.portrait .who{left:0;bottom:70px}
.portrait .who .nm{padding:8px 24px 6px 20px;font-size:62px}
.portrait .who .meta{padding:9px 20px;font-size:20px}
.portrait .prog{left:28px;right:28px;bottom:22px;gap:22px}
.portrait .prog .bar{height:9px}
.portrait .prog .next{font-size:26px}
.portrait .stats{left:44px;right:44px;top:962px;justify-content:space-between;padding:18px 30px}
.portrait .stats .pin b{font-size:96px}
.portrait .stats .pin span{font-size:18px;padding-bottom:14px;width:84px;line-height:1.2}
.portrait .stats .m > small{font-size:17px}
.portrait .stats .m b{font-size:54px}
.portrait .stats .m b small{font-size:19px}
.portrait .spot{left:44px;top:1124px;width:992px;height:176px;padding:20px 30px 20px 24px;gap:26px}
.portrait .av{width:128px;height:128px;font-size:62px}
.portrait .av .badge{bottom:-8px;padding:5px 10px;font-size:14px}
.portrait .spot .when{font-size:19px}
.portrait .spot .nm{margin:6px 0 4px;font-size:58px}
.portrait .spot .det{font-size:22px}
.portrait .spot .won small{font-size:17px}
.portrait .spot .won b{font-size:84px}
.portrait .recent{left:44px;top:1318px;width:992px;height:222px}
.portrait .recent .rh{height:60px;padding:0 24px}
.portrait .recent .rh b{font-size:38px}
.portrait .recent .rh span{font-size:21px}
.portrait .recent li{height:52px;padding:0 24px;gap:16px;font-size:24px}
.portrait .recent .mini{width:36px;height:36px;font-size:15px}
.portrait .recent .rd{width:100px;text-align:right;font-size:22px}
.portrait .recent .ra{width:140px;font-size:42px}
.portrait .offer{left:44px;top:1558px;width:992px;height:262px;padding:20px;display:grid;grid-template-columns:330px 1fr 196px;grid-template-rows:auto 1fr;column-gap:24px}
.portrait .offer .head{grid-column:1 / 3}
.portrait .tag{height:40px;padding:0 14px;font-size:18px}
.portrait .offer img.photo{grid-column:1;grid-row:2;height:162px;margin-top:16px;border-radius:12px}
.portrait .offer h2{grid-column:2;grid-row:2;align-self:center;margin-top:12px;font-size:52px}
.portrait .qrcard{grid-column:3;grid-row:1 / 3;align-self:center;width:196px}
.portrait .qrcard .code{padding:14px 18px 8px}
.portrait .qr-cta{padding:9px 12px 8px;font-size:20px;white-space:nowrap}
.portrait .ticker{left:44px;right:44px;top:1840px;height:56px}
.portrait .ticker .live{gap:10px;padding:0 18px;font-size:17px}
.portrait .ticker .live i{width:12px;height:12px}
.portrait .ticker li{gap:10px;padding:0 14px;font-size:20px}
.portrait .ticker li b{padding:4px 7px;font-size:13px}
.portrait .ticker li:nth-child(n+3){display:none}

/* ===== Phone: the portrait screen becomes a normal scrolling page (under 700 px wide) ===== */
html.flowing,html.flowing body{height:auto;overflow:auto}
.flow .stage{position:relative;display:flex;flex-direction:column;width:auto;max-width:480px;height:auto;margin:0 auto;transform:none!important;padding:0 14px 18px;overflow:visible}
.flow .replay{order:1}.flow .stats{order:2}.flow .spot{order:3}.flow .recent{order:4}.flow .offer{order:5}.flow .ticker{order:6}
.flow .stage > *{position:relative;left:auto;right:auto;top:auto;bottom:auto;width:auto;height:auto}
.flow .top{order:0;flex-wrap:wrap;margin:0 -14px;height:auto;padding:12px 14px 18px;gap:12px}
.flow .top::after{height:4px;background:none}
.flow .brand img{height:20px}
.flow .course{padding-left:12px;border-left:2px solid var(--line);min-width:0}
.flow .course h1{font-size:21px}
.flow .course p{font-size:10px;margin-top:3px}
.flow .clock{display:none}   /* the phone already shows the time */
.flow .brand{order:-3}.flow .course{order:-2}
.flow .clock b{font-size:30px}
.flow .clock small{font-size:11px}
.flow .cta{position:static;flex-basis:100%;display:grid;gap:10px;margin-top:6px}
.flow .cta .q{font-size:26px}
.flow .pill{display:flex;justify-content:center;height:48px;padding:0 16px;font-size:16px}
.flow .announce{position:static;flex-basis:100%;display:flex;align-items:baseline;justify-content:space-between;margin:0;padding:9px 14px}
.flow .announce small{font-size:10px}
.flow .announce b{font-size:24px}
.flow .replay{margin-top:14px;aspect-ratio:16/9;border-radius:14px}
.flow .chy{top:10px}
.flow .chy span{height:24px;padding:0 8px;font-size:10px;letter-spacing:.08em}
.flow .chy span:first-child{border-left-width:3px}
.flow .shade{height:90px}
.flow .who{bottom:34px}
.flow .who .nm{padding:4px 12px 3px 10px;font-size:28px;border-left-width:3px}
.flow .who .meta{padding:4px 10px;font-size:10px}
.flow .prog{left:12px;right:12px;bottom:10px;gap:10px}
.flow .prog .bar{height:5px}
.flow .prog .next{font-size:12px}
.flow .stats{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;align-items:end;gap:8px;margin-top:10px;padding:12px 14px;border-radius:12px}
.flow .stats .sep{display:none}
.flow .stats .pin{display:block}
.flow .stats .pin b{font-size:42px}
.flow .stats .pin span{display:block;width:auto;padding:0;font-size:10px}
.flow .stats .m > small{font-size:9.5px;letter-spacing:.08em}
.flow .stats .m b{font-size:24px}
.flow .stats .m b small{font-size:10px}
.flow .spot{margin-top:14px;padding:14px;gap:14px;border-radius:14px}
.flow .av{width:62px;height:62px;font-size:28px}
.flow .av .badge{bottom:-7px;padding:3px 6px;font-size:9px}
.flow .spot .when{font-size:10.5px;letter-spacing:.1em}
.flow .spot .nm{margin:4px 0 2px;font-size:28px}
.flow .spot .det{font-size:13px}
.flow .spot .won small{font-size:10px}
.flow .spot .won b{font-size:36px}
.flow .recent{margin-top:12px;border-radius:14px}
.flow .recent .rh{flex-wrap:wrap;height:auto;gap:2px 10px;padding:9px 14px}
.flow .recent .rh b{font-size:21px}
.flow .recent .rh span{font-size:12px}
.flow .recent li{height:auto;min-height:44px;padding:8px 14px;gap:10px;font-size:13.5px}
.flow .recent .rn{white-space:normal}
.flow .recent .rn .g{display:block;font-size:12px;margin-top:1px}
.flow .recent .rn .g::before{content:none}
.flow .recent .mini{width:26px;height:26px;font-size:10px}
.flow .recent .rd{width:auto;font-size:12.5px}
.flow .recent .ra{width:auto;min-width:62px;font-size:22px}
.flow .offer{display:block;margin-top:12px;padding:14px;border-radius:14px}
.flow .tag{height:28px;padding:0 10px;font-size:11px;border-left-width:4px}
.flow .offer img.photo{height:auto;aspect-ratio:16/9;margin-top:12px;border-radius:10px}
.flow .offer h2{margin-top:12px;font-size:32px}
.flow .qrcard{width:210px;margin:14px auto 0}
.flow .qrcard .code{padding:14px 18px 8px}
.flow .qr-cta{padding:9px 12px 8px;font-size:19px;white-space:nowrap;text-align:center}
.flow .ticker{display:block;margin-top:12px;border-radius:14px}
.flow .ticker .live{gap:8px;height:40px;padding:0 14px;font-size:11.5px}
.flow .ticker .live i{width:8px;height:8px}
.flow .ticker ul{display:block}
.flow .ticker li,.flow.portrait .ticker li:nth-child(n+3){display:flex;gap:10px;height:40px;padding:0 14px;border-left:0;border-top:2px solid var(--line);font-size:14px}
.flow .ticker li b{padding:3px 7px;font-size:10px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('stage'), W = 1920, H = 1080;
  /* fit the fixed-size screen to the window, centred */
  const fit = () => {
    /* phone: the portrait screen becomes a scrolling page at readable sizes */
    const flow = document.body.classList.contains('portrait') && innerWidth < 700;
    document.body.classList.toggle('flow', flow); document.documentElement.classList.toggle('flowing', flow);
    if (flow) { stage.style.transform = ''; return; }
    const s = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = \`translate(\${(innerWidth - W * s) / 2}px,\${(innerHeight - H * s) / 2}px) scale(\${s})\`;
  };
  addEventListener('resize', fit); fit();

  /* clock */
  const tick = () => { const d = new Date(); let h = d.getHours(); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; $('clock').textContent = \`\${h}:\${String(d.getMinutes()).padStart(2, '0')}\`; $('ampm').textContent = ap; };
  tick(); setInterval(tick, 10000);

  /* sample data: player names match the sample leaderboard; hole and yardage as on the live display */
  const F = '/media/';
  const SHOTS = [
    {src: F + 'replay-a.mp4', poster: F + 'replay-a.jpg', name: 'Ruby F.', meta: 'Red tee · Closest to pin · Dec 3', pin: 23, carry: 123, speed: 65, launch: '22.1°'},
    {src: F + 'replay-b.mp4', poster: F + 'replay-b.jpg', name: 'Zoe K.', meta: 'White tee · Closest to pin · Dec 3', pin: 25, carry: 118, speed: 63, launch: '16.7°'}
  ];
  const WINNERS = [
    {ini: 'TB', when: 'Last night · Closest to pin', name: 'T. Brooks', det: '2.3 ft to the pin · Hole 3', amt: '$210', game: 'Closest to Pin · Dec 6', dist: '2.3 ft'},
    {ini: 'MA', when: 'Dec 7 · Closest to pin', name: 'M. Alvarez', det: '1.6 ft to the pin · Hole 7', amt: '$240', game: 'Closest to Pin · Dec 7', dist: '1.6 ft'},
    {ini: 'JO', when: 'Dec 7 · Longest putt', name: 'J. Okafor', det: '52 ft putt · Hole 7', amt: '$180', game: 'Longest Putt · Dec 7', dist: '52 ft'},
    {ini: 'SL', when: 'Nov 29 · Hole-in-one', name: 'S. Lindqvist', det: 'Ace on Hole 3 · 150 yds', amt: '$8,000', game: 'Hole-in-One · Nov 29', dist: 'Ace'},
    {ini: 'DR', when: 'Aug 12 · Hole-in-one', name: 'D. Reyes', det: 'Ace on Hole 7 · 142 yds', amt: '$10,000', game: 'Hole-in-One · Aug 12', dist: 'Ace'}
  ];
  const OFFERS = [
    {photo: F + 'offer-teetime.jpg', title: '25% off your next tee time', cta: 'Book your tee time', qr: 'qr-teetime'},
    {photo: F + 'offer-beer.jpg', title: 'Free beer when you buy a burger combo', cta: 'Scan to claim', qr: 'qr-beer'}
  ];
  const fade = el => { if (calm) return; el.classList.remove('fade'); void el.offsetWidth; el.classList.add('fade'); };

  /* replays: play one, show its stats, then the next */
  const v = $('vid'); let si = 0;
  const showShot = i => {
    const s = SHOTS[i]; si = i;
    v.poster = s.poster; v.src = s.src; v.play().catch(() => {});
    $('pname').textContent = s.name; $('pmeta').textContent = s.meta; fade($('who'));
    $('s-pin').innerHTML = \`\${s.pin}<small>FT</small>\`; $('s-carry').innerHTML = \`\${s.carry}<small> YD</small>\`;
    $('s-speed').innerHTML = \`\${s.speed}<small> MPH</small>\`; $('s-launch').textContent = s.launch;
  };
  v.addEventListener('timeupdate', () => {
    if (!v.duration) return;
    $('bar').style.width = (v.currentTime / v.duration * 100) + '%';
    $('next').textContent = \`Next shot in 0:\${String(Math.max(0, Math.ceil(v.duration - v.currentTime))).padStart(2, '0')}\`;
  });
  v.addEventListener('ended', () => showShot((si + 1) % SHOTS.length));
  showShot(0);

  /* winners: spotlight one, list the next three */
  let wi = 0;
  const showWinners = () => {
    const w = WINNERS[wi];
    $('sav').firstChild.textContent = w.ini; $('swhen').textContent = w.when; $('sname').textContent = w.name; $('sdet').textContent = w.det; $('samt').textContent = w.amt; fade($('spot'));
    $('rlist').innerHTML = [1, 2, 3].map(k => WINNERS[(wi + k) % WINNERS.length]).map(r =>
      \`<li><span class="mini">\${r.ini}</span><span class="rn"><b>\${r.name}</b><span class="g">\${r.game}</span></span><span class="rd">\${r.dist}</span><span class="ra d">\${r.amt}</span></li>\`).join('');
    wi = (wi + 1) % WINNERS.length;
  };
  showWinners(); setInterval(showWinners, 8000);

  /* offers */
  let oi = 0;
  const showOffer = () => {
    const o = OFFERS[oi];
    $('ophoto').src = o.photo; $('otitle').textContent = o.title; $('octa').textContent = o.cta; $('oqr').innerHTML = $(o.qr).innerHTML;
    [...$('dots').children].forEach((d, k) => d.classList.toggle('on', k === oi)); fade($('ophoto')); fade($('otitle'));
    oi = (oi + 1) % OFFERS.length;
  };
  showOffer(); setInterval(showOffer, 10000);
})();
`,
];
