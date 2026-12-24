/* Auto-generated */
export const title = "TeeShot.ai · Support";
export const description = "Tell us what went wrong & we will text you updates on your phone.";
export const bodyClass = "";
export const section = "web";
export const pageId = "support";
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

:root{--muted:#8FA897;--err:#FF8A95}
[hidden]{display:none!important}
input,select,textarea{font:inherit;color:inherit}

/* ---------- heading band ---------- */
.sp-top{position:relative;overflow:hidden}
.sp-top::after{content:"";position:absolute;right:-20px;top:-20px;width:46%;height:120%;background-image:var(--mow);opacity:.045;-webkit-mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);mask-image:radial-gradient(100% 90% at 100% 0,#000 15%,transparent 70%);pointer-events:none}
.sp-top .wrap{position:relative;z-index:1}
.sp-top h1{font-size:clamp(3.5rem,7.4vw,7rem)}
.sp-top .lead{margin-top:18px}

/* ---------- layout: form | your tickets ---------- */
.sp-body{padding-bottom:clamp(72px,8vw,112px)}
.sp-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,400px);gap:clamp(28px,3.5vw,56px);align-items:start}
.side{position:sticky;top:calc(var(--head-h) + 24px)}
.col-h{display:flex;align-items:center;gap:10px;min-height:24px;margin:0 0 16px;padding-left:12px;border-left:4px solid var(--turf);font:800 .8125rem/1.2 var(--body);letter-spacing:.16em;text-transform:uppercase;outline:0}
.n{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:var(--turf);color:var(--pine);font:800 .75rem/1 var(--body);letter-spacing:0}

/* tabs (phones and small tablets only) */
.seg{display:none;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:14px;padding:4px;border-radius:12px;background:var(--pine-deep);border:1px solid var(--line)}
.seg button{display:flex;align-items:center;justify-content:center;gap:7px;height:44px;border-radius:9px;font-weight:800;font-size:.9375rem;color:var(--sage)}
.seg button[aria-selected="true"]{background:var(--white);color:var(--pine)}

/* ---------- form ---------- */
.card{padding:clamp(22px,2.6vw,34px);border-radius:20px;background:var(--pine-2);border:1.5px solid var(--line)}
fieldset{margin:0;padding:0;border:0;min-width:0}
.lbl{display:block;margin:0 0 10px;padding:0;font:800 .9375rem/1.25 var(--body);color:var(--white)}
.lbl small{font-weight:600;font-size:.8125rem;color:var(--muted)}
.row{margin-top:24px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.two .row{margin-top:0}
.two-wrap{margin-top:24px}
.cat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.cat{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-height:100px;padding:14px 16px;border-radius:14px;background:var(--pine);border:1.5px solid var(--line);font-weight:700;font-size:.9375rem;line-height:1.25;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.cat:hover{border-color:var(--sage)}
.cat input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.cat svg{width:24px;height:24px;color:var(--flag)}
.cat.on{background:var(--white);border-color:var(--white);color:var(--pine)}
.cat.on svg{color:var(--fairway)}
.cat.on::after{content:"";position:absolute;right:12px;top:12px;width:22px;height:22px;border-radius:50%;background:var(--fairway) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/14px no-repeat}
.cat:has(input:focus-visible){outline:3px solid var(--flag);outline-offset:2px}
.cats.bad .cat{border-color:rgba(255,90,106,.6)}
.inp{display:block;width:100%;height:54px;padding:0 16px;border-radius:12px;border:2px solid transparent;background:var(--white);color:var(--pine);font-weight:600;font-size:1rem;outline:0}
.inp::placeholder{color:#6F8A78;font-weight:500}
.inp:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.inp[aria-invalid="true"]{border-color:#FF5A6A}
textarea.inp{height:auto;min-height:150px;padding:14px 16px;line-height:1.5;resize:vertical}
.phone{display:flex;gap:8px}
.ccode{position:relative;flex:none;display:flex;align-items:center;gap:6px;height:54px;padding:0 12px 0 14px;border-radius:12px;background:var(--white);color:var(--pine);font-weight:800}
.ccode svg{width:14px;height:14px;color:var(--ink-muted)}
.ccode select{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}
.ccode:focus-within{box-shadow:0 0 0 3px var(--flag)}
.phone .inp{flex:1;min-width:0}
.hint{display:flex;justify-content:space-between;gap:10px;margin:8px 2px 0;font-size:.875rem;color:var(--muted)}
.hint .ok{color:var(--flag);font-weight:700}
.err{display:flex;align-items:flex-start;gap:6px;margin:8px 2px 0;font-size:.9375rem;font-weight:600;color:var(--err)}
.err svg{flex:none;width:16px;height:16px;margin-top:3px}
.submit-row{display:flex;align-items:center;gap:16px;margin-top:28px;padding-top:24px;border-top:1px solid var(--line)}
.submit{min-width:300px}
.submit svg{width:20px;height:20px}
.submit[aria-busy="true"]{opacity:.75;pointer-events:none}
.spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.btn-line{border:1.5px solid rgba(255,255,255,.45);color:var(--white)}
.btn-line:hover{border-color:var(--white);background:rgba(255,255,255,.08)}

/* ---------- submitted ---------- */
.done{position:relative;padding:clamp(26px,3vw,40px) clamp(24px,3vw,40px) clamp(26px,3vw,36px) clamp(34px,3.6vw,52px);border-radius:20px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden;outline:0}
.done::before{content:"";position:absolute;left:0;top:0;bottom:0;width:12px;background:none}
.done .chy{margin:0}
.tnum{margin-top:18px;font-size:clamp(3.25rem,6vw,5.5rem);letter-spacing:.01em}
.done > p:not(.chy){margin:14px 0 0;color:var(--sage);max-width:36em}
.done .to{display:inline-flex!important;align-items:center;gap:10px;margin-top:16px;padding:12px 16px;border-radius:10px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.3);color:var(--white)!important}
.done .to svg{flex:none;width:20px;height:20px;color:var(--flag)}
.done-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}

/* ---------- your tickets ---------- */
.list-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.list-head p{margin:0;color:var(--sage);font-size:.9375rem}
.btn-new{flex:none;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:9px;background:var(--flag);font-weight:800;font-size:.875rem;color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);transition:background-color .2s}
.btn-new:hover{background:#FFE979}
.btn-new svg{width:15px;height:15px}
.tickets{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}
.tk{display:block;width:100%;padding:16px 18px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line);text-align:left;transition:border-color .2s}
.tk:hover{border-color:var(--sage)}
.tk-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tk-id{font:800 .8125rem/1 var(--body);letter-spacing:.08em;color:var(--sage)}
.tk-sub{display:block;margin-top:10px;font-weight:800;font-size:1.0625rem;line-height:1.3}
.tk-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px;color:var(--muted);font-size:.875rem}
.tk-meta svg{flex:none;width:16px;height:16px;color:var(--sage)}
.tk.new{border-color:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.14)}
.pill{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;border-radius:6px;font:800 .6875rem/1 var(--body);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.pill i{width:6px;height:6px;border-radius:50%;background:currentColor}
.st-open{background:var(--turf);color:var(--pine)}
.st-progress{background:rgba(255,225,77,.16);color:var(--flag);box-shadow:inset 0 0 0 1px rgba(255,225,77,.45)}
.st-done{background:rgba(255,255,255,.08);color:var(--sage);box-shadow:inset 0 0 0 1px var(--line)}
.empty{margin-top:14px;padding:26px 18px;border-radius:16px;border:1.5px dashed var(--line);text-align:center;color:var(--sage)}
.empty b{display:block;color:var(--white);font-size:1.0625rem}
.empty p{margin:6px 0 16px;font-size:.9375rem}

/* ---------- ticket dialog ---------- */
.sheet{position:fixed;inset:0;z-index:70;display:none;place-items:center;padding:24px}
.sheet.open{display:grid}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.8)}
.bpanel{position:relative;width:min(600px,100%);max-height:calc(100svh - 48px);overflow-y:auto;background:var(--pine-2);border:1px solid var(--line);border-radius:20px;padding:28px 30px 30px;box-shadow:0 40px 90px rgba(0,0,0,.6)}
.grab{display:none;width:40px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 12px}
.ts-top{display:flex;align-items:center;gap:10px}
.ts-top .tk-id{margin-right:auto}
.bpanel h2{margin-top:16px;font-size:clamp(2.25rem,3.4vw,3rem)}
.ts-meta{margin:10px 0 0;color:var(--muted);font-size:.9375rem}
.ts-lbl{margin:24px 0 10px;font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.msg{margin:0;padding:14px 16px;border-radius:14px 14px 14px 4px;background:var(--pine);border:1px solid var(--line);white-space:pre-wrap;overflow-wrap:anywhere}
.ts-note{display:flex;gap:10px;align-items:flex-start;margin:18px 0 0;padding:14px 16px;border-radius:12px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.3);font-size:.9375rem}
.ts-note svg{flex:none;width:20px;height:20px;color:var(--flag);margin-top:1px}
.ts-act{margin-top:18px}
.ts-act .btn{width:100%}

@media (max-width:1100px){
  .cat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .two{grid-template-columns:1fr;gap:0}
  .two .row + .row{margin-top:24px}
}
@media (max-width:900px){
  .seg{display:grid}
  .sp-grid{grid-template-columns:1fr}
  .side{position:static}
  .col-h{display:none}
  .submit{width:100%;min-width:0}
}
@media (max-width:640px){
  .sp-top h1{font-size:clamp(3rem,15vw,4rem)}
  .card{padding:18px 16px 20px;border-radius:16px}
  .lbl{font-size:.875rem;margin-bottom:8px}
  .row,.two-wrap{margin-top:20px}
  .two .row + .row{margin-top:20px}
  .cat-grid{gap:8px}
  .cat{min-height:86px;padding:12px;font-size:.875rem}
  .cat svg{width:22px;height:22px}
  .inp,.ccode{height:52px}
  .submit-row{margin-top:22px;padding-top:0;border-top:0}
  .done{padding:22px 16px 18px 28px;border-radius:16px}
  .done::before{width:10px}
  .tnum{font-size:3.25rem;margin-top:14px}
  .done-act{display:grid;gap:8px;margin-top:18px}
  .done-act .btn{width:100%}
  .sheet{place-items:end stretch;padding:0}
  .bpanel{width:100%;max-height:92svh;border-radius:20px 20px 0 0;padding:10px 16px calc(22px + env(safe-area-inset-bottom))}
  .grab{display:block}
  .bpanel h2{font-size:2.25rem;margin-top:14px}
}
@media (prefers-reduced-motion:reduce){.spin{animation:none}}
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
  const CATS = {payment: 'Payment / billing issue', bet_contest: 'Contest or entry issue', shot_video: 'Shot or video not showing', account_login: 'Account or login help', course_device: 'Course or device issue', other: 'Other'};
  const STATUS = {open: ['Open', 'st-open'], in_progress: ['In progress', 'st-progress'], resolved: ['Resolved', 'st-done'], closed: ['Closed', 'st-done']};
  /* sample history for the placeholder player (the live page shows TKT-482910 the same way) */
  const tickets = [
    {id: 'TKT-482910', subject: 'Payout not received', cat: 'payment', status: 'open', updated: 'Updated 2h ago', body: 'I won Closest to the Pin at Glen Eagle on Nov 21 and the $250 is not in my account yet.'},
    {id: 'TKT-471305', subject: 'Can’t log in on my new phone', cat: 'account_login', status: 'resolved', updated: 'Oct 20, 2026', body: 'I switched phones and the login code is not arriving.'}
  ];
  const esc = s => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const pill = st => \`<span class="pill \${STATUS[st][1]}">\${st === 'open' ? '<i aria-hidden="true"></i>' : ''}\${STATUS[st][0]}</span>\`;

  /* tabs on phones; on wider screens both panels show side by side */
  const wide = matchMedia('(min-width: 901px)');
  const tabs = [$('t-new'), $('t-list')];
  let cur = 't-new';
  const layout = () => tabs.forEach(t => {
    const on = t.id === cur, p = $(t.getAttribute('aria-controls'));
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    if (wide.matches) { p.hidden = false; p.removeAttribute('role'); p.setAttribute('aria-labelledby', p.dataset.h); }
    else { p.hidden = !on; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id); }
  });
  const show = which => { cur = which; layout(); };
  wide.addEventListener('change', layout);
  layout();
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.id));
    t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + 1) % 2]; show(n.id); n.focus(); e.preventDefault(); } });
  });
  /* where focus goes when a panel is "opened" by a button */
  const focusNew = () => wide.matches ? $('h-new').focus() : $('t-new').focus();
  const focusList = () => { if (wide.matches) { $('h-list').focus(); } else { show('t-list'); $('t-list').focus(); } };

  /* ticket list */
  let fresh = null;
  const render = () => {
    $('tickets').innerHTML = tickets.map((t, i) => \`<li><button class="tk\${t.id === fresh ? ' new' : ''}" type="button" data-i="\${i}">
      <span class="tk-top"><span class="tk-id">\${t.id}</span>\${pill(t.status)}</span>
      <span class="tk-sub">\${esc(t.subject)}</span>
      <span class="tk-meta"><span>\${esc(CATS[t.cat])} · \${t.updated}</span><svg aria-hidden="true"><use href="#i-right"/></svg></span></button></li>\`).join('');
    $('t-empty').hidden = tickets.length > 0;
    [$('tcount'), $('tcount2')].forEach(n => { n.textContent = tickets.length; n.setAttribute('aria-label', tickets.length === 1 ? '1 ticket' : \`\${tickets.length} tickets\`); });
  };
  render();

  /* ticket dialog */
  let lastFocus = null;
  const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].round').focus(); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); };
  document.querySelectorAll('.sheet').forEach(s => s.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(s))));
  addEventListener('keydown', e => {
    const s = document.querySelector('.sheet.open'); if (!s) return;
    if (e.key === 'Escape') return close(s);
    if (e.key !== 'Tab') return;
    const f = [...s.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  $('tickets').addEventListener('click', e => {
    const b = e.target.closest('.tk'); if (!b) return;
    const t = tickets[+b.dataset.i], done = t.status === 'resolved' || t.status === 'closed';
    $('ts-id').textContent = t.id;
    $('ts-st').className = 'pill ' + STATUS[t.status][1]; $('ts-st').textContent = STATUS[t.status][0];
    $('ts-title').textContent = t.subject;
    $('ts-meta').textContent = \`\${CATS[t.cat]} · \${t.updated}\`;
    $('ts-body').textContent = t.body;
    $('ts-note-t').textContent = done ? 'This ticket is resolved. If you still need help, open a new ticket.' : 'We will text you when our team updates this ticket.';
    $('ts-act').hidden = !done;
    open($('tsheet'));
  });
  const startNew = () => { if ($('tsheet').classList.contains('open')) close($('tsheet')); resetForm(); show('t-new'); focusNew(); };
  $('ts-new').addEventListener('click', startNew); $('new2').addEventListener('click', startNew); $('new3').addEventListener('click', startNew);

  /* category tiles */
  const radios = [...document.querySelectorAll('input[name="cat"]')];
  const cat = () => (radios.find(r => r.checked) || {}).value || '';
  radios.forEach(r => r.addEventListener('change', () => {
    radios.forEach(x => x.closest('.cat').classList.toggle('on', x.checked));
    $('other-row').hidden = cat() !== 'other';
    setErr('cat', false);
    if (cat() === 'other') $('other').focus();
  }));

  /* phone: digits only, shown the way people write them */
  const fmt = (d, c) => c === 'IN' ? (d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d)
    : d.length > 6 ? \`(\${d.slice(0, 3)}) \${d.slice(3, 6)}-\${d.slice(6)}\` : d.length > 3 ? \`(\${d.slice(0, 3)}) \${d.slice(3)}\` : d;
  const digits = () => $('phone').value.replace(/\\D/g, '').slice(0, 10);
  $('phone').addEventListener('input', () => { $('phone').value = fmt(digits(), $('country').value); if (digits().length === 10) setErr('phone', false); });
  $('country').addEventListener('change', () => {
    const inCode = $('country').value === 'IN';
    $('dial').textContent = inCode ? '+91' : '+1';
    $('phone').placeholder = inCode ? '98765 43210' : '(416) 555-0198';
    $('phone').value = fmt(digits(), $('country').value);
  });

  /* description counter */
  const len = () => $('desc').value.trim().length;
  $('desc').addEventListener('input', () => {
    const n = len(); $('d-count').textContent = n >= 10 ? '✓ ' + n : n; $('d-count').className = n >= 10 ? 'ok' : '';
    if (n >= 10) setErr('desc', false);
  });
  $('other').addEventListener('input', () => { if ($('other').value.trim().length >= 3) setErr('other', false); });

  function setErr(k, on) {
    $('e-' + k).hidden = !on;
    if (k === 'cat') $('cats').classList.toggle('bad', on);
    else ({other: $('other'), phone: $('phone'), desc: $('desc')})[k].setAttribute('aria-invalid', on);
  }
  function resetForm() {
    $('form').reset(); radios.forEach(r => r.closest('.cat').classList.remove('on'));
    $('other-row').hidden = true; ['cat', 'other', 'phone', 'desc'].forEach(k => setErr(k, false));
    $('dial').textContent = '+1'; $('phone').placeholder = '(416) 555-0198'; $('d-count').textContent = '0'; $('d-count').className = '';
    $('form').hidden = false; $('done').hidden = true;
  }

  /* submit: same checks as the live page; this page sends nothing and shows the confirmation */
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const bad = [];
    if (!cat()) { setErr('cat', true); bad.push(radios[0]); }
    if (cat() === 'other' && $('other').value.trim().length < 3) { setErr('other', true); bad.push($('other')); }
    if (digits().length !== 10) { setErr('phone', true); bad.push($('phone')); }
    if (len() < 10) { setErr('desc', true); bad.push($('desc')); }
    if (bad.length) { bad[0].focus(); return; }
    const b = $('submit');
    b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="spin" aria-hidden="true"></span>Submitting…';
    setTimeout(() => {
      const id = 'TKT-' + Math.floor(100000 + Math.random() * 900000), c = cat();
      tickets.unshift({id, subject: $('subject').value.trim() || (c === 'other' ? $('other').value.trim() : CATS[c]), cat: c, status: 'open', updated: 'Updated just now', body: $('desc').value.trim()});
      fresh = id; render();
      $('done-num').textContent = id;
      $('done-phone').textContent = \`\${$('dial').textContent} \${$('phone').value}\`;
      b.removeAttribute('aria-busy'); b.innerHTML = 'Submit support ticket <svg aria-hidden="true"><use href="#i-arrow"/></svg>';
      $('form').hidden = true; $('done').hidden = false; $('done').focus({preventScroll: true});
      scrollTo({top: 0, behavior: calm() ? 'auto' : 'smooth'});
    }, 700);
  });
  $('view-list').addEventListener('click', focusList);
  $('again').addEventListener('click', () => { resetForm(); focusNew(); });
})();
`,
];
