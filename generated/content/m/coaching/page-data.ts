/* Auto-generated */
export const title = "TeeShot.ai · AI Coaching";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "coaching";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=14"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=16"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#062314; --pine-2:#0C3320; --pine-3:#12351F; --pine-deep:#062314; --line:#1E4A30;
  --fairway:#0B6B2F; --turf:#F5D442; --flag:#F5D442; --gold:#F5D442;
  --white:#FFFFFF; --sage:#D3E3D6; --muted:#9DB8A5;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:1.02;word-spacing:.15em;margin:0}
.red-word{color:var(--turf)}
.eyebrow{margin:0 0 6px;font:800 12px/1.2 var(--body);letter-spacing:.1em;text-transform:uppercase;color:var(--flag)}
.h2{font-size:30px;line-height:1.04}
.sub{margin:8px 0 0;color:var(--sage);font-size:14.5px}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 12px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}

main{position:relative;padding:0 var(--pad) calc(36px + env(safe-area-inset-bottom))}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;height:48px}
.back{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 8px 0 0;font-weight:800;font-size:.9375rem;color:var(--white);white-space:nowrap;flex:none}
.back svg{width:18px;height:18px}
.eyebrow-pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;background:var(--pine-2);border:1px solid var(--line);font:800 11.5px/1 var(--body);letter-spacing:.03em;text-transform:uppercase;color:var(--white);white-space:nowrap;flex:none}
.eyebrow-pill .dot{width:6px;height:6px;border-radius:50%;background:var(--flag);flex:none}
h1.display{margin:4px 0 0;font-size:32px;line-height:1.04}

/* full-bleed coaching video FIRST */
.coach-vid-wrap{position:relative;margin:12px calc(var(--pad) * -1) 0;width:calc(100% + var(--pad) * 2);max-width:none;height:500px;max-height:60svh;border-radius:0;overflow:hidden;background:#000}
.coach-vid-wrap video{width:100%;height:100%;object-fit:cover;object-position:center center}
.vbar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:rgba(4,18,10,.82);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(8px)}
.vbtn{flex:none;width:40px;height:40px;border-radius:50%;background:rgba(4,18,11,.82);border:1px solid rgba(255,255,255,.45);color:#fff;display:grid;place-items:center}
.vbtn svg{width:17px;height:17px}
.segs{flex:1;display:flex;gap:4px;align-items:center;height:22px}
.segs button{position:relative;height:6px;border-radius:3px;background:rgba(255,255,255,.32);overflow:hidden;padding:0;border:0}
.segs button i{position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);background:var(--turf)}
.track{position:relative;flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.32);overflow:hidden}
.track i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--turf)}

/* compact swing score */
.score.compact{margin-top:12px;padding:12px 14px;border-radius:18px;background:var(--pine-2);border:1px solid var(--line)}
.score-row{display:flex;align-items:center;gap:14px}
.ring{position:relative;flex:none;width:60px;height:60px}
.ring svg{width:60px;height:60px;transform:rotate(-90deg)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:24px;line-height:1;color:var(--white)}
.score-info{flex:1;min-width:0}
.score-line{display:flex;align-items:center;gap:8px;flex-wrap:nowrap}
.score-id{display:flex;flex-direction:column;gap:1px;flex:none}
.score-id small{display:block;font:800 11px/1.15 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.score-id .of{display:block;font:800 16px/1.15 var(--body);color:var(--white)}
.band-pill{margin-left:auto;display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:999px;background:rgba(245,212,66,.14);color:var(--flag);font:800 11.5px/1 var(--body);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}
.scale{position:relative;margin-top:8px;padding-top:6px}
.scale-bar{display:grid;grid-template-columns:45fr 25fr 30fr;gap:4px;height:8px}
.scale-bar i{display:block;border-radius:4px;background:rgba(255,255,255,.16)}
.scale-bar i.on{background:var(--flag)}
.marker{position:absolute;top:0;width:18px;height:18px;border-radius:50%;background:#062314;border:3px solid #fff;transform:translateX(-50%)}
.scale-lbl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:6px;font:700 11.5px/1.1 var(--body);color:var(--muted);text-align:center}
.scale-lbl .on{color:var(--white);font-weight:800}
.focus-row{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.focus-h{flex:none;font:800 11px/1 var(--body);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.chips{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;min-width:0}
.chips li{display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:999px;background:#F5D442;color:#062314;font:800 12.5px/1 var(--body);white-space:nowrap}
.chips li b{font-weight:800}

/* sections */
.blk{margin-top:26px}
.steps-rail{display:flex;gap:8px;overflow-x:auto;margin:14px calc(var(--pad) * -1) 0;padding:2px var(--pad) 4px;scrollbar-width:none}
.steps-rail::-webkit-scrollbar{display:none}
.steps-rail button{flex:none;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 14px 0 8px;border-radius:12px;border:1.5px solid var(--line);background:var(--pine-2);color:var(--white);font:700 14px/1 var(--body);white-space:nowrap}
.steps-rail button span{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,.1);color:var(--white);font:800 13px/1 var(--body)}
.steps-rail button[aria-selected="true"]{background:#FFFFFF;border-color:#FFFFFF;color:#062314}
.steps-rail button[aria-selected="true"] span{background:#F5D442;color:#062314}

.tip{margin-top:12px;padding:14px 16px 16px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.tip-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.kind{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;background:#F5D442;color:#062314;font:800 12px/1 var(--body);letter-spacing:.04em;text-transform:uppercase}
.count{font:700 13px/1 var(--body);color:var(--muted)}
.tip h3{margin:10px 0 0;font-size:20px;line-height:1.1}
.tip p{margin:6px 0 0;color:var(--sage);font-size:15px;line-height:1.45}

.nav3{display:flex;justify-content:space-between;gap:8px;margin-top:12px}
.sq{width:48px;height:48px;border-radius:12px;border:1.5px solid var(--line);background:var(--pine-2);color:var(--white);display:grid;place-items:center;flex:none}
.sq[aria-disabled="true"]{opacity:.45}
.sq svg{width:20px;height:20px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 18px;border-radius:12px;font-weight:800;font-size:15px}
.btn svg{width:18px;height:18px}
.btn-red{background:var(--flag);color:#062314}

/* trace */
.vid{position:relative;margin-top:14px;border-radius:18px;overflow:hidden;background:#000;aspect-ratio:9/16;max-height:66svh}
.vid video{width:100%;height:100%;object-fit:cover}
.legend{display:flex;justify-content:center;gap:18px;margin-top:12px;font:700 13.5px/1.2 var(--body);color:var(--sage)}
.legend span{display:inline-flex;align-items:center;gap:8px}
.legend i{width:22px;height:6px;border-radius:3px;display:inline-block}
.saw{margin-top:14px;padding:16px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.saw p:last-child{margin:6px 0 0;font-size:15px;line-height:1.5;color:var(--white)}

/* compare / pattern / drills */
.sc-drill{margin-top:10px;border-radius:12px;border:1px solid var(--line);background:var(--pine-2)}
.sc-drill summary{padding:11px 12px;font-weight:800;cursor:pointer;list-style:none}
.sc-drill summary::-webkit-details-marker{display:none}
.sc-drill-in{padding:0 12px 12px;color:var(--sage);font-size:.9375rem;line-height:1.5}
.sc-drill-in ol{margin:8px 0 0;padding-left:18px}
.sc-pattern-card{margin-top:12px;padding:16px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.sc-pattern-head{margin:10px 0 6px;font-size:1.25rem;font-weight:800}
.sc-try{margin:12px 0 0;padding:12px 14px;border-radius:12px;background:rgba(242,201,76,.1);border:1px solid rgba(242,201,76,.35);font-weight:600;line-height:1.45;font-size:.9375rem}
/* how to land it closer + shot review */
/* fix this first */
.kind[hidden],.chips[hidden],.focus-row[hidden]{display:none}
.ff{overflow:hidden;border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line)}
.ff header{padding:16px;background:#FFE14D;color:#14241A}
.ff--keep header{background:#CFEBD7}
.ff header span{font-size:.9375rem;font-weight:800;color:#14241A}
.ff header h2{margin:4px 0 8px;font-size:2rem;line-height:1.04;color:#14241A!important}
.ff header p{margin:0;font-size:1rem;line-height:1.45;color:#14241A}
.ff-part{padding:16px;border-top:1.5px solid var(--line);min-width:0}
.ff-see,.ff--keep:not(.ff--pic) .ff-part:first-child{border-top:0}
.ff-part h3,.ff-good h3{margin:0 0 10px;font-size:1.0625rem;font-weight:800;line-height:1.25}
.ff .ff-img{margin:0;display:block;width:100%;padding:0;border:0;background:transparent;border-radius:12px;overflow:hidden;cursor:zoom-in}
.ff-img img{display:block;width:100%;height:auto;border-radius:12px}
.ff-key{margin:8px 0 0;font-size:.875rem;line-height:1.4;color:var(--sage)}
.ff-feel{margin:0;font-size:1.375rem;font-weight:800;line-height:1.25}
.ff-drill{margin:12px 0 0;font-size:1rem;line-height:1.45}
.ff-drill b{display:block;font-size:1.125rem}
.ff-good--box{margin-top:14px;padding:16px;border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line)}
.ff-good ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.ff-good li{position:relative;padding-left:26px;font-size:1rem;line-height:1.4}
.ff-good li::before{content:"✓";position:absolute;left:0;font-weight:800;color:var(--turf)}
#fix-first{margin:14px 0 20px}
.lc-grid{display:grid;gap:16px;margin-top:14px;grid-template-columns:minmax(0,1fr)}
.lc-pic{margin:0;min-width:0}
.lc-frame{position:relative;aspect-ratio:3/2;overflow:hidden;border-radius:16px;background:#1c4a2e}
.lc-frame video{position:absolute;max-width:none;height:auto}
.lc-frame svg{position:absolute;inset:0;width:100%;height:100%;visibility:hidden}
.lc-wait{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#1c4a2e;color:#fff;font-size:.9375rem}
.lc-pic.on svg{visibility:visible}
.lc-pic.on .lc-wait{display:none}
.lc-pic figcaption{margin-top:6px;color:var(--sage);font-size:.8125rem}
.lc-words{min-width:0}
.lc-next{padding:16px;border-radius:16px;background:#FFE14D;color:#14241A}
.lc-next span{display:block;font-size:.875rem;font-weight:700}
.lc-next b{display:block;margin:2px 0 6px;font-size:1.5rem;line-height:1.15;font-weight:800;color:#14241A}
.lc-next p{margin:6px 0 0;font-size:1rem;line-height:1.45;color:#14241A}
.sc-facts{margin:16px 0 0;display:grid;gap:12px}
.sc-fact dt{color:var(--sage);font-size:.875rem;font-weight:700}
.sc-fact dd{margin:2px 0 0;font-size:1rem;line-height:1.45}
.sc-fs{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px 16px}
.sc-fs img{max-width:100%;max-height:100%;object-fit:contain;touch-action:pinch-zoom}
.sc-fs-close{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:1.75rem;line-height:1;cursor:pointer}

.drill{display:grid;grid-template-columns:92px 1fr;gap:14px;align-items:start;margin-top:14px;padding:12px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.drill img{width:92px;height:122px;border-radius:12px;object-fit:cover}
.drill b{display:block;font-size:17px;margin-top:2px}
.drill ol{margin:6px 0 0;padding:0 0 0 18px;color:var(--sage);font-size:14px;line-height:1.45}
.drill-video{position:relative;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:#0c1512;cursor:pointer}
.drill-video video,.drill .drill-video img,.drill-video img{display:block;width:100%;height:100%;object-fit:cover;border-radius:0;margin:0}
.drill-play{position:absolute;left:12px;bottom:12px;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border:0;border-radius:999px;background:rgba(8,16,13,.82);color:#fff;font:inherit;font-weight:800;font-size:.9375rem;cursor:pointer}
.drill-play svg{width:22px;height:22px;fill:currentColor}
.drill-play:focus-visible{outline:3px solid #fff;outline-offset:2px}
.drill-video.on .drill-play{opacity:0}
.drill-video.on .drill-play:focus-visible{opacity:1}
.sc-drill-in .drill-video{max-width:320px;margin-top:12px}
.drill--video{grid-template-columns:minmax(0,1fr)}
.drill--text{grid-template-columns:minmax(0,1fr)}

.shot-note{margin:16px 0;padding:16px;border-radius:14px;background:var(--pine-2);border:1px solid var(--line);color:var(--sage);font-size:15px}
.coach-wait{margin:16px 0;padding:18px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line)}
.coach-wait b{display:block;font-size:18px;line-height:1.3}
.coach-wait p{margin:6px 0 0;color:var(--sage);font-size:15px;line-height:1.5}
.coach-wait[hidden]{display:none}
.shot-note a{color:var(--flag);font-weight:800;text-decoration:underline}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`,
];
export const inlineScripts: string[] = [

];
