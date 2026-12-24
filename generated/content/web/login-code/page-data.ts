/* Auto-generated */
export const title = "TeeShot.ai · Log in";
export const description = "Log in to play. New here? Same steps. We set you up after the code.";
export const bodyClass = "";
export const section = "web";
export const pageId = "login-code";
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

/* ---------- login / registration (desktop) ---------- */
:root{--err:#FF8A95;--muted:#8FA897}
[hidden]{display:none!important}
h1:focus{outline:0}

/* minimal header: logo + menu, like the phone version */
.main-nav,.head-actions .login,.head-actions .who,.head-actions .btn{display:none!important}
.head-inner{justify-content:space-between}
.menu-btn{display:inline-flex}

/* two-panel layout */
.auth{display:grid;grid-template-columns:minmax(24px,1fr) minmax(0,640px) minmax(0,600px) minmax(24px,1fr);min-height:calc(100svh - var(--head-h))}
.auth-brand{grid-column:1/3;position:relative;display:flex;justify-content:flex-end;align-items:center;overflow:hidden;background:var(--pine-2);isolation:isolate}
.brand-media{position:absolute;inset:0;z-index:-1}
.brand-media img{width:100%;height:100%;object-fit:cover;object-position:86% 50%}
.brand-shade{position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(11,36,22,.9) 0,rgba(11,36,22,.88) 52%,rgba(11,36,22,.4) 70%,rgba(11,36,22,.05) 84%,rgba(11,36,22,.45) 100%),
  linear-gradient(90deg,rgba(11,36,22,.55) 0,rgba(11,36,22,0) 60%)}
.brand-mow{position:absolute;left:0;top:0;width:70%;height:60%;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%);mask-image:radial-gradient(120% 100% at 0 0,#000 25%,transparent 72%)}
.auth-brand::after{content:"";position:absolute;top:0;right:0;bottom:0;width:4px;background:linear-gradient(180deg,var(--turf),var(--fairway) 60%,transparent)}
.brand-copy{position:relative;width:min(100% - 24px,640px);padding:clamp(48px,7vh,88px) clamp(32px,4.5vw,72px) clamp(120px,22vh,220px) 0}
.done-badge{display:grid;place-items:center;width:72px;height:72px;margin-bottom:22px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 8px rgba(255,225,77,.22);color:var(--pine)}
.done-badge svg{width:38px;height:38px}
.auth-brand .chy{margin:0}
.auth-brand h1{margin-top:22px;font-size:clamp(3.5rem,6.4vw,6.5rem);text-wrap:balance}
.auth-brand .sub{margin:22px 0 0;max-width:30em;text-shadow:0 1px 14px rgba(7,26,15,.7);font-size:clamp(1.0625rem,1.35vw,1.1875rem);color:rgba(255,255,255,.86)}

/* step tracker */
.steps{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:34px 0 0;padding:0;list-style:none}
.steps li{display:flex;align-items:center;gap:10px;font-weight:700;font-size:.9375rem;color:var(--sage);white-space:nowrap}
.steps li + li::before{content:"";width:28px;height:2px;border-radius:1px;background:rgba(255,255,255,.22)}
.steps .dot{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.2);font-size:.875rem;font-weight:800;color:var(--sage)}
.steps .dot svg{width:15px;height:15px}
.steps li.cur,.steps li.done{color:var(--white)}
.steps li.cur .dot{background:var(--white);border-color:var(--white);color:var(--pine)}
.steps li.done .dot{background:var(--turf);border-color:var(--turf);color:var(--pine)}
.steps li.done::before,.steps li.cur::before{background:var(--turf)}

/* form side */
.forms{grid-column:3;display:flex;justify-content:center;align-items:center;padding:clamp(48px,7vh,88px) 0 clamp(56px,9vh,104px) clamp(32px,5vw,72px)}
.forms{background:radial-gradient(55% 45% at 50% 50%,rgba(255,225,77,.07),transparent 70%)}
.forms-in{width:100%;max-width:480px}
.back{display:inline-flex;align-items:center;gap:6px;height:40px;margin:0 0 14px;padding:0 12px 0 4px;border-radius:8px;font-weight:800;font-size:.9375rem;color:var(--sage)}
.back:hover{color:var(--white);background:rgba(255,255,255,.06)}
.back svg{width:20px;height:20px}
.card{padding:clamp(22px,2.6vw,34px);border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line);box-shadow:0 30px 70px rgba(0,0,0,.35)}
.card-title{margin:0 0 20px;font:800 .8125rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf)}
.lbl{display:block;margin:0 0 9px;font:800 .75rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.lbl-gap{margin-top:22px}
.phone{display:flex;gap:10px}
.cc{flex:none;display:flex;align-items:center;gap:8px;height:58px;padding:0 14px;border-radius:12px;background:var(--white);color:var(--pine);font-weight:800;font-size:1.0625rem}
.cc:hover{background:var(--mist)}
.cc .chip{display:grid;place-items:center;height:24px;padding:0 6px;border-radius:5px;background:var(--pine);color:var(--white);font-size:.6875rem;letter-spacing:.06em}
.cc svg{width:14px;height:14px;color:var(--ink-muted)}
.inp{display:block;width:100%;min-width:0;height:58px;padding:0 16px;border-radius:12px;border:2px solid transparent;background:var(--white);color:var(--pine);font-weight:700;font-size:1.125rem;outline:0}
.inp::placeholder{color:#6F8A78;font-weight:500}
.inp:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.inp[aria-invalid="true"]{border-color:#FF5A6A}
.note{display:flex;align-items:flex-start;gap:9px;margin:14px 2px 0;color:var(--sage);font-size:.9375rem;line-height:1.45}
.note svg{flex:none;width:17px;height:17px;margin-top:2px;color:var(--flag)}
.err{display:flex;align-items:flex-start;gap:7px;margin:9px 2px 0;font-size:.9375rem;font-weight:600;line-height:1.4;color:var(--err)}
.err svg{flex:none;width:17px;height:17px;margin-top:2px}
.btn-block{width:100%;margin-top:22px}
.btn-red[aria-busy="true"]{opacity:.75;pointer-events:none}
.btn-ghost.btn-block{margin-top:12px;border-color:rgba(255,255,255,.45)}
.btn svg:not(.i){width:20px;height:20px}
.spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* code */
.sent{margin:0;color:var(--sage);font-size:1.0625rem}
.sent b{color:var(--white);white-space:nowrap}
.digits{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}
.digit{width:100%;height:80px;border-radius:14px;border:2px solid transparent;background:var(--white);color:var(--pine);text-align:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.875rem;outline:0}
.digit::placeholder{color:#C2D6C8}
.digit:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.digits.bad .digit{border-color:#FF5A6A}
.resend{margin:16px 0 0;text-align:center;color:var(--sage);font-size:.9375rem;min-height:1.5em}
.resend b{color:var(--white)}
.resend button{font-weight:800;color:var(--white);text-decoration:underline;text-underline-offset:3px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.two div{padding:16px 18px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid var(--line)}
.two b{display:block;font-size:1rem}
.two span{display:block;margin-top:2px;color:var(--sage);font-size:.875rem}

/* profile: age + terms (real checkbox) */
.agree{position:relative;display:flex;gap:14px;align-items:flex-start;margin-top:22px;padding:14px 16px;border-radius:12px;background:rgba(255,255,255,.04);border:1.5px solid var(--line);font-size:.9375rem;line-height:1.45;color:var(--sage);cursor:pointer}
.agree input{position:absolute;opacity:0;width:24px;height:24px;margin:0;left:16px;top:15px;cursor:pointer}
.agree .box{flex:none;display:grid;place-items:center;width:24px;height:24px;margin-top:0;border-radius:6px;border:2px solid var(--sage);transition:background .15s,border-color .15s}
.agree .box svg{width:15px;height:15px;opacity:0}
.agree:has(input:checked){border-color:var(--turf)}
.agree input:checked + .box{background:var(--turf);border-color:var(--turf);color:var(--pine)}
.agree input:checked + .box svg{opacity:1}
.agree input:focus-visible + .box{outline:3px solid var(--flag);outline-offset:3px}
.agree input[aria-invalid="true"] + .box{border-color:#FF5A6A}
.agree a{color:var(--white);font-weight:700;text-decoration:underline;text-underline-offset:3px}

/* face check intro */
.face-top{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center}
.face-art{display:grid;place-items:center;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 50% 40%,var(--pine-3),var(--pine));border:2px dashed var(--flag)}
.face-art svg{width:60px;height:60px;color:var(--white)}
.flist{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.flist li{display:flex;align-items:center;gap:12px;font-weight:700;line-height:1.3}
.flist .n{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:var(--pine-3);border:1.5px solid var(--line);font-size:.875rem}
.tips{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.tips span{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px;border-radius:8px;background:rgba(255,225,77,.12);color:var(--flag);font-weight:700;font-size:.875rem}
.tips svg{width:15px;height:15px}

/* camera blocked */
.alert{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;border-radius:14px;background:rgba(255,90,106,.1);border:1px solid rgba(255,90,106,.45)}
.alert svg{flex:none;width:24px;height:24px;color:var(--err)}
.alert b{display:block}
.alert span span{color:var(--sage);font-size:.9375rem}
.blocked-card{margin-top:14px}
.howto{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:12px}
.howto li{display:flex;align-items:center;gap:12px}
.howto .n{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:var(--fairway);font-weight:800;font-size:.875rem}

/* verified */
.rows{display:grid;gap:10px}
.row{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line)}
.row .ic{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px;background:var(--pine-3);color:var(--flag)}
.row .ic svg{width:22px;height:22px}
.row b{display:block}
.row span.t{flex:1;min-width:0}
.row small{display:block;color:var(--sage);font-size:.9375rem}
.row .ok{flex:none;width:24px;height:24px;color:var(--turf)}

/* live face check */
.live{position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;background:radial-gradient(90% 80% at 40% 45%,#14301F,#030A06);color:var(--white)}
.live-top{flex:none;display:flex;align-items:center;justify-content:space-between;gap:16px;width:var(--wrap);margin-inline:auto;height:calc(var(--head-h) + 8px)}
.live-top b{font-size:1rem;font-weight:800;text-align:center}
.live .round{width:46px;height:46px;background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3)}
.live .round svg{width:20px;height:20px}
.live .round[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}
.live-body{flex:1;min-height:0;width:var(--wrap);margin-inline:auto;display:grid;grid-template-columns:auto minmax(0,420px);justify-content:center;align-items:center;gap:clamp(40px,6vw,104px);padding-bottom:clamp(24px,5vh,56px)}
.live-frame{position:relative;height:min(calc(100svh - var(--head-h) - 100px),680px);aspect-ratio:3/4;border-radius:26px;overflow:hidden;background:radial-gradient(120% 80% at 50% 40%,#14301F,#030A06);box-shadow:0 0 0 1px var(--line),0 40px 90px rgba(0,0,0,.55);transition:background-color .2s,box-shadow .2s}
.live.flash .live-frame{background:#fff;box-shadow:0 0 0 10px #fff,0 0 160px 50px rgba(255,255,255,.5)}
.live video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.silhouette{position:absolute;left:50%;top:47.5%;width:56%;transform:translate(-50%,-50%);color:rgba(255,255,255,.13)}
.live.flash .silhouette{color:rgba(11,36,22,.18)}
.mask{position:absolute;inset:0;pointer-events:none}
.mask svg{width:100%;height:100%}
.cam-note{display:flex;gap:9px;align-items:flex-start;margin:0 0 26px;padding:12px 14px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid var(--line);font-size:.875rem;color:var(--sage)}
.cam-note svg{flex:none;width:17px;height:17px;margin-top:1px;color:var(--flag)}
.live-text{font-size:clamp(2.75rem,4.6vw,4.5rem)}
.live-text span{color:var(--turf)}
.poses{display:flex;flex-wrap:wrap;gap:8px;margin-top:30px}
.poses span{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 16px;border-radius:999px;background:rgba(255,255,255,.1);font-weight:800;font-size:.9375rem;color:var(--sage)}
.poses span.cur{background:var(--white);color:var(--pine)}
.poses span.done{background:var(--fairway);color:var(--white)}
.hold{margin:22px 0 0;color:var(--sage)}

/* toast */
.toast{position:fixed;z-index:80;left:50%;bottom:28px;margin:0;transform:translate(-50%,20px);padding:13px 18px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translate(-50%,0)}

@media (max-width:1100px){
  .auth-brand h1{font-size:clamp(3.25rem,6.6vw,5rem)}
  .steps{gap:6px}
  .steps li{gap:7px;font-size:.875rem}
  .steps li + li::before{width:14px}
  .steps .dot{width:28px;height:28px;font-size:.8125rem}
}
@media (max-width:900px){
  .auth{grid-template-columns:1fr;min-height:0}
  .auth-brand{grid-column:1;justify-content:flex-start}
  .auth-brand::after{top:auto;left:0;width:auto;height:3px;background:linear-gradient(90deg,var(--turf),var(--fairway) 60%,transparent)}
  .brand-media img{object-position:88% 70%}
  .brand-shade{background:linear-gradient(180deg,rgba(11,36,22,.94),rgba(11,36,22,.86) 60%,rgba(11,36,22,.7))}
  .brand-mow{width:100%;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 70%);mask-image:linear-gradient(90deg,transparent,#000 70%)}
  .brand-copy{width:100%;padding:24px 20px 26px}
  .done-badge{width:56px;height:56px;margin-bottom:14px;box-shadow:0 0 0 6px rgba(255,225,77,.22)}
  .done-badge svg{width:30px;height:30px}
  .auth-brand h1{margin-top:14px;font-size:clamp(2.75rem,13.5vw,4.5rem)}
  .auth-brand .sub{margin-top:12px;font-size:1rem}
  .steps{gap:6px;margin-top:18px}
  .steps li{gap:6px;font-size:.8125rem}
  .steps li + li::before{width:14px}
  .steps .dot{width:26px;height:26px;font-size:.75rem}
  .steps .dot svg{width:13px;height:13px}
  .forms{grid-column:1;padding:20px 20px 56px}
  .forms-in{max-width:560px}
  .back{margin:-4px 0 10px}
  .card{padding:20px 18px}
  .digit{height:70px;font-size:2.5rem}
  .two div{padding:12px}
  .face-top{grid-template-columns:1fr;justify-items:center;gap:18px}
  .live-top{height:var(--head-h)}
  .live-body{grid-template-columns:1fr;justify-items:center;align-content:start;gap:22px;padding-bottom:24px;text-align:center}
  .live-frame{height:min(56svh,calc((100vw - 32px) * 4 / 3));border-radius:22px}
  .live-side{max-width:520px}
  .cam-note{margin:0 0 14px;text-align:left}
  .live-text{font-size:clamp(1.75rem,8.4vw,2.5rem)}
  .poses{justify-content:center;margin-top:16px}
  .poses span{height:36px;padding:0 14px;font-size:.875rem}
  .hold{margin-top:14px;font-size:.9375rem}
}
@media (max-width:420px){
  .flist li{font-size:.9375rem}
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

  /* this page is for guests: the shared menu shows Guest, not a signed-in golfer */
  if (!document.body.classList.contains('signed-in')) {
    const g = document.querySelector('.drawer .guest');
    if (g) { g.querySelector('.guest-badge').textContent = 'G'; g.querySelector('strong').textContent = 'Guest'; g.querySelector('strong + span').textContent = 'Log in to play'; }
    const nav = document.querySelector('.drawer-panel nav');
    if (nav) { const a = document.createElement('a'); a.href = '/web/login.html'; a.textContent = 'Log in'; a.setAttribute('aria-current', 'page'); nav.append(a); }
  }

  /* the sign-in screens, copy from the live page; this demo sends nothing */
  const COPY = {
    mobile:   ['Enter contest', 'Log in to play', 'New here? Same steps. We set you up after the code.', 0, null],
    code:     ['Enter contest', 'Enter your code', 'Check your texts for a 4 digit code.', 1, ['Change number', 'mobile']],
    name:     ['Enter contest', 'Set up your profile', 'Your name is shown on leaderboards and to course staff.', 2, null],
    face:     ['Enter contest', 'One quick face check', 'This is how the course camera knows the shot is yours.', 3, ['Back', 'name']],
    blocked:  ['Enter contest', 'Camera is turned off', 'We need the camera once to finish setting you up.', 3, ['Back', 'face']],
    verified: ['All set', 'You’re verified', 'Your face check is done. You only do this once.', 4, null]
  };
  const LABELS = ['Mobile', 'Code', 'Name', 'Face'];
  let screen = 'mobile', country = 'US';

  const show = (name, focus = true) => {
    screen = name; const c = COPY[name];
    document.querySelectorAll('[data-screen]').forEach(s => s.hidden = s.dataset.screen !== name);
    $('eyebrow').textContent = c[0];
    const first = ($('pname').value.trim().split(/\\s+/)[0] || '');
    $('title').textContent = name === 'verified' && first ? \`You’re verified, \${first}\` : c[1];
    $('sub').textContent = c[2];
    $('back').hidden = !c[4]; if (c[4]) $('back-t').textContent = c[4][0];
    $('done-badge').hidden = name !== 'verified';
    $('steps').hidden = name === 'verified';
    $('steps').innerHTML = LABELS.map((l, i) => {
      const st = i < c[3] ? 'done' : i === c[3] ? 'cur' : '';
      return \`<li class="\${st}"\${st === 'cur' ? ' aria-current="step"' : ''}><span class="dot">\${st === 'done' ? '<svg aria-hidden="true"><use href="#i-tick"/></svg>' : i + 1}</span>\${l}\${st === 'done' ? '<span class="sr-only"> (done)</span>' : ''}</li>\`;
    }).join('');
    scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'});
    if (focus) $('title').focus({preventScroll: true});
  };
  $('back').addEventListener('click', () => { const c = COPY[screen][4]; if (c) show(c[1]); });

  /* toast */
  let tt;
  const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 2200); };

  /* 1 mobile */
  const digitsOf = () => $('ph').value.replace(/\\D/g, '').slice(0, 10);
  const fmt = (d, c) => c === 'IN' ? (d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d)
    : d.length > 6 ? \`(\${d.slice(0, 3)}) \${d.slice(3, 6)}-\${d.slice(6)}\` : d.length > 3 ? \`(\${d.slice(0, 3)}) \${d.slice(3)}\` : d;
  const phErr = on => { $('ph-err').hidden = !on; $('ph').setAttribute('aria-invalid', on); };
  $('ph').addEventListener('input', () => { $('ph').value = fmt(digitsOf(), country); if (digitsOf().length === 10) phErr(false); });
  $('cc').addEventListener('click', () => {
    country = country === 'US' ? 'IN' : 'US';
    $('cc-chip').textContent = country === 'IN' ? 'IN' : 'US'; $('cc-dial').textContent = country === 'IN' ? '+91' : '+1';
    $('cc').setAttribute('aria-label', country === 'IN' ? 'Country code: India, plus 91. Tap to change.' : 'Country code: US and Canada, plus 1. Tap to change.');
    $('ph').placeholder = country === 'IN' ? '98765 43210' : '(555) 000-0000';
    $('ph').value = fmt(digitsOf(), country);
    const inC = country === 'IN';
    $('zip-lbl').textContent = inC ? 'PIN code' : 'ZIP or postal code';
    $('zip').placeholder = inC ? '560001' : '12345 or A1A 1A1';
    $('zip').setAttribute('inputmode', inC ? 'numeric' : 'text');
    $('zip-err-t').textContent = inC ? 'Enter your 6-digit PIN code.' : 'Enter a 5-digit ZIP code or a postal code like A1A 1A1.';
    $('note-zip').textContent = inC ? 'PIN code' : 'ZIP';
  });
  const busy = (b, label) => { b.setAttribute('aria-busy', 'true'); b.dataset.html = b.innerHTML; b.innerHTML = \`<span class="spin" aria-hidden="true"></span>\${label}\`; };
  const idle = b => { b.removeAttribute('aria-busy'); if (b.dataset.html) b.innerHTML = b.dataset.html; };
  const fullPhone = () => \`\${$('cc-dial').textContent} \${$('ph').value}\`;
  $('send').addEventListener('click', () => {
    if (digitsOf().length !== 10) { phErr(true); $('ph').focus(); return; }
    busy($('send'), 'Sending code…');
    setTimeout(() => { idle($('send')); $('sent-to').textContent = fullPhone(); clearCode(); show('code'); startTimer(); setTimeout(() => boxes[0].focus(), 50); }, 800);
  });
  $('ph').addEventListener('keydown', e => { if (e.key === 'Enter') $('send').click(); });

  /* 2 code */
  const boxes = [...document.querySelectorAll('.digit')];
  const code = () => boxes.map(b => b.value).join('');
  const codeErr = on => { $('code-err').hidden = !on; $('digits').classList.toggle('bad', on); };
  const clearCode = () => { boxes.forEach(b => b.value = ''); codeErr(false); };
  boxes.forEach((b, i) => {
    b.addEventListener('input', () => {
      const d = b.value.replace(/\\D/g, '');
      if (d.length > 1) { d.slice(0, 4 - i).split('').forEach((ch, k) => boxes[i + k].value = ch); boxes[Math.min(i + d.length, 3)].focus(); }
      else { b.value = d; if (d && i < 3) boxes[i + 1].focus(); }
      if (code().length === 4) codeErr(false);
    });
    b.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !b.value && i > 0) { boxes[i - 1].value = ''; boxes[i - 1].focus(); e.preventDefault(); }
      if (e.key === 'ArrowLeft' && i > 0) boxes[i - 1].focus();
      if (e.key === 'ArrowRight' && i < 3) boxes[i + 1].focus();
      if (e.key === 'Enter') $('verify').click();
    });
    b.addEventListener('paste', e => {
      const d = (e.clipboardData.getData('text') || '').replace(/\\D/g, '').slice(0, 4); if (!d) return;
      e.preventDefault(); d.split('').forEach((ch, k) => { if (boxes[k]) boxes[k].value = ch; }); boxes[Math.min(d.length, 3)].focus(); if (d.length === 4) codeErr(false);
    });
  });
  let left = 30, timer;
  const renderTimer = () => {
    $('resend').innerHTML = left > 0 ? \`Didn’t get it? <b>Send again in 0:\${String(left).padStart(2, '0')}</b>\` : 'Didn’t get it? <button type="button" id="again">Send again</button>';
    const a = $('again'); if (a) a.addEventListener('click', () => { toast('New code sent'); clearCode(); boxes[0].focus(); startTimer(); });
  };
  function startTimer() { clearInterval(timer); left = 30; renderTimer(); timer = setInterval(() => { left--; if (left <= 0) { left = 0; clearInterval(timer); } renderTimer(); }, 1000); }
  $('verify').addEventListener('click', () => {
    if (code().length !== 4) { codeErr(true); boxes[code().length] && boxes[code().length].focus(); return; }
    busy($('verify'), 'Verifying…');
    setTimeout(() => { idle($('verify')); clearInterval(timer); show('name'); }, 700);
  });

  /* 3 profile */
  const agreeErr = on => { $('agree-err').hidden = !on; on ? $('agree').setAttribute('aria-invalid', 'true') : $('agree').removeAttribute('aria-invalid'); };
  document.querySelectorAll('.agree [data-stop]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('Terms and Privacy open here.'); }));
  $('agree').addEventListener('change', () => { if ($('agree').checked) agreeErr(false); });
  $('pname').addEventListener('input', () => { if ($('pname').value.trim()) { $('name-err').hidden = true; $('pname').removeAttribute('aria-invalid'); } });
  /* email + ZIP / postal code (US ZIP, Canadian postal code, or India PIN) */
  const emailOk = () => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test($('email').value.trim());
  const zipOk = () => {
    const z = $('zip').value.trim().toUpperCase();
    return country === 'IN' ? /^\\d{6}$/.test(z) : (/^\\d{5}(-\\d{4})?$/.test(z) || /^[A-Z]\\d[A-Z] ?\\d[A-Z]\\d$/.test(z));
  };
  const fieldErr = (k, on) => { $(k + '-err').hidden = !on; on ? $(k).setAttribute('aria-invalid', 'true') : $(k).removeAttribute('aria-invalid'); };
  $('email').addEventListener('input', () => { if (emailOk()) fieldErr('email', false); });
  $('email').addEventListener('blur', () => { if ($('email').value.trim() && !emailOk()) fieldErr('email', true); });
  $('zip').addEventListener('input', () => {
    let z = $('zip').value.toUpperCase().replace(/[^A-Z0-9 -]/g, '');
    if (/^[A-Z]\\d[A-Z]\\d[A-Z]\\d$/.test(z)) z = z.slice(0, 3) + ' ' + z.slice(3);   // A1A1A1 -> A1A 1A1
    $('zip').value = z; if (zipOk()) fieldErr('zip', false);
  });
  $('zip').addEventListener('blur', () => { if ($('zip').value.trim() && !zipOk()) fieldErr('zip', true); });
  $('to-face').addEventListener('click', () => {
    const bad = [];
    if (!$('pname').value.trim()) { $('name-err').hidden = false; $('pname').setAttribute('aria-invalid', 'true'); bad.push($('pname')); }
    if (!emailOk()) { fieldErr('email', true); bad.push($('email')); }
    if (!zipOk()) { fieldErr('zip', true); bad.push($('zip')); }
    if (!$('agree').checked) { agreeErr(true); bad.push($('agree')); }
    if (bad.length) { bad[0].focus(); return; }
    show('face');
  });

  /* 4 face check: the camera stays in this browser; nothing is recorded or sent */
  let stream = null, poseTimer = null, lastFocus = null;
  const POSES = [['Look straight at the', 'camera'], ['Turn slowly to your', 'left'], ['Turn slowly to your', 'right']];
  const stopCam = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; $('cam').srcObject = null; clearInterval(poseTimer); };
  const closeLive = () => { stopCam(); $('live').hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.isConnected) lastFocus.focus(); };
  const runPoses = loop => {
    let pose = 0, t = 0; const STEP = 26; // ticks of 100 ms per pose
    const paint = () => {
      $('live-title').textContent = \`Face check · Step \${pose + 1} of 3\`;
      $('live-text').innerHTML = \`\${POSES[pose][0]} <span>\${POSES[pose][1]}</span>\`;
      [...$('poses').children].forEach((p, i) => { p.className = i < pose ? 'done' : i === pose ? 'cur' : ''; p.textContent = (i < pose ? '✓ ' : '') + ['Center', 'Left', 'Right'][i]; });
      $('arc').setAttribute('stroke-dasharray', \`\${Math.min(100, t / STEP * 100).toFixed(1)} 100\`);
    };
    clearInterval(poseTimer); paint();
    poseTimer = setInterval(() => {
      t++; if (t > STEP) { t = 0; pose++; if (pose > 2) { if (loop) { pose = 0; } else { closeLive(); show('verified'); $('v-phone').textContent = fullPhone(); return; } } }
      paint();
    }, 100);
  };
  const openLive = loop => {
    lastFocus = document.activeElement; $('live').hidden = false; document.body.style.overflow = 'hidden'; $('live-back').focus(); runPoses(loop);
  };
  const startCam = async () => {
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { $('sil').hidden = false; $('cam-note').hidden = false; openLive(); return; }
    try {
      stream = await md.getUserMedia({video: {facingMode: 'user'}, audio: false});
      $('cam').srcObject = stream; $('sil').hidden = true; $('cam-note').hidden = true; openLive();
    } catch (e) {
      if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) { show('blocked'); return; }
      $('sil').hidden = false; $('cam-note').hidden = false; openLive();
    }
  };
  $('allow').addEventListener('click', startCam);
  $('retry').addEventListener('click', startCam);
  $('live-back').addEventListener('click', () => { closeLive(); show('face'); });
  $('flash').addEventListener('click', () => {
    const on = $('flash').getAttribute('aria-pressed') !== 'true';
    $('flash').setAttribute('aria-pressed', on); $('flash').setAttribute('aria-label', on ? 'Turn off flash' : 'Turn on flash');
    $('live').classList.toggle('flash', on);
  });
  /* keep keyboard focus inside the camera view while it is open */
  $('live').addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const a = $('live-back'), b = $('flash');
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
    else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('live').hidden) { closeLive(); show('face'); } });

  /* open any screen straight from the address: #code #name #face #camera #blocked #verified (sample number and name) */
  const TITLES = {code: 'Enter your code', name: 'Set up your profile', face: 'Face check', camera: 'Face check camera', blocked: 'Camera is turned off', verified: 'You’re verified'};
  const start = document.body.dataset.start;
  if (start && TITLES[start]) document.title = \`TeeShot.ai · \${TITLES[start]}\`;
  const fromHash = () => {
    const h = location.hash.slice(1) || start || ''; if (!h || !(COPY[h] || h === 'camera')) return;
    if (!$('ph').value) { $('ph').value = '(555) 000-0000'; }
    $('sent-to').textContent = fullPhone(); $('v-phone').textContent = fullPhone();
    if ((h === 'verified' || h === 'camera') && !$('pname').value) $('pname').value = 'Alex M';
    if (!$('live').hidden) closeLive();
    if (h === 'camera') { show('face', false); $('sil').hidden = false; $('cam-note').hidden = false; openLive(true); return; }
    show(h, false); if (h === 'code') startTimer();
  };
  addEventListener('hashchange', fromHash);
  show('mobile', false); fromHash();
})();
`,
];
