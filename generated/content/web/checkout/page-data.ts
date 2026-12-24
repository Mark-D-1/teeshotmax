/* Auto-generated */
export const title = "TeeShot.ai · Checkout";
export const description = "Step 2 of 2: pay for your games at Glen Eagle Golf Club, Hole 7, Par 3.";
export const bodyClass = "signed-in";
export const section = "web";
export const pageId = "checkout";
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
h1:focus,h2:focus{outline:0}

/* ---------- layout ---------- */
.co{position:relative;padding:clamp(28px,3.4vw,48px) 0 clamp(80px,9vw,128px)}
.co::before{content:"";position:absolute;left:0;top:0;width:62%;height:420px;background-image:var(--mow);opacity:.06;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.co-grid{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 420px;grid-template-areas:"head head" "pay order";gap:0 48px;align-items:start}
.co-grid.done{grid-template-areas:"head head" "pay pay"}
.co-head{grid-area:head;margin-bottom:clamp(28px,3vw,44px)}
.back{display:flex;width:max-content;align-items:center;gap:6px;height:44px;margin-bottom:16px;padding-right:10px;font-weight:800;font-size:.9375rem;color:var(--sage);transition:color .2s}
.back:hover{color:var(--white)}
.back svg{width:20px;height:20px}
.co-head .chy{margin:0 0 22px}
.page-h1{font-size:clamp(3.5rem,7vw,6.75rem)}
.where{margin:18px 0 0;color:var(--sage);font-size:1.125rem}
.where b{color:var(--white)}

.card{border-radius:18px;background:var(--pine-2);border:1.5px solid var(--line)}
.lbl-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:24px 28px 0}
.lbl-h h2{margin:0;font:800 .8125rem/1.2 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--flag)}
.lbl-h a{font-weight:800;font-size:.9375rem;text-decoration:underline;text-underline-offset:3px;transition:color .2s}
.lbl-h a:hover{color:var(--turf)}

/* ---------- order (sticky on desktop) ---------- */
.order{grid-area:order;position:sticky;top:calc(var(--head-h) + 24px);box-shadow:0 30px 70px rgba(0,0,0,.3)}
.items{list-style:none;margin:0;padding:8px 28px 0}
.items li{display:grid;grid-template-columns:60px minmax(0,1fr) auto;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)}
.items img{width:60px;height:60px;border-radius:12px;object-fit:cover}
.items .top{object-position:center 25%}
.items b{display:block;font-size:1.0625rem;line-height:1.25}
.items small{display:block;margin-top:2px;color:var(--sage);font-size:.875rem}
.items .p{font-weight:800;font-size:1.0625rem;font-variant-numeric:tabular-nums}
.total{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:18px 28px 26px}
.total span{font-weight:800;font-size:.875rem;letter-spacing:.12em;text-transform:uppercase;color:var(--sage)}
.total b{font-size:3.5rem;font-variant-numeric:tabular-nums}

/* ---------- payment ---------- */
.paycard{grid-area:pay}
.express{padding:20px 28px 0}
.wallets{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.wallet{display:flex;align-items:center;justify-content:center;gap:6px;height:56px;border-radius:10px;font-weight:700;font-size:1.125rem;transition:box-shadow .2s}
.wallet:hover{box-shadow:0 0 0 3px rgba(255,255,255,.2)}
.wallet.apple{background:#000;color:#fff;border:1.5px solid rgba(255,255,255,.25)}
.wallet.google{background:#fff;color:#1F1F1F}
.wallet svg{width:22px;height:22px}
.note{margin:12px 0 0;color:var(--muted);font-size:.875rem;text-align:center}
.or{display:flex;align-items:center;gap:14px;margin:24px 28px 0;color:var(--sage);font-weight:800;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase}
.or::before,.or::after{content:"";flex:1;height:1px;background:var(--line)}

/* card form (styled like Stripe's Payment Element with this site's colours) */
.form{padding:22px 28px 28px}
.field{display:block}
.ft{display:block;margin:0 0 8px;font-weight:700;font-size:.9375rem}
.box{position:relative;display:flex;align-items:center;height:56px;padding:0 14px 0 16px;border-radius:12px;background:var(--white);color:var(--pine);border:2px solid transparent}
.box:focus-within{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.box.bad{border-color:#FF5A6A}
.box input,.box select{flex:1;width:0;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--pine);font:600 1.0625rem/1 var(--body)}
.box input::placeholder{color:#6F8A78;font-weight:500}
.box select{-webkit-appearance:none;appearance:none;cursor:pointer}
.chev{flex:none;width:16px;height:16px;color:var(--ink-muted);pointer-events:none}
.brands{flex:none;display:flex;gap:4px;margin-left:6px}
.brands i{display:grid;place-items:center;height:22px;padding:0 5px;border-radius:4px;font:800 .625rem/1 var(--body);font-style:normal;letter-spacing:.02em;border:1px solid #D5DBE8;color:var(--ink-muted);background:#fff;transition:opacity .2s}
.brands i.dim{opacity:.25}
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin-top:18px}
.row2 > *,.field,.box{min-width:0}
.err{display:flex;align-items:center;gap:6px;margin:8px 2px 0;font-size:.875rem;font-weight:600;line-height:1.35;color:var(--err)}
.err svg{flex:none;width:16px;height:16px}
.pay{width:100%;min-height:60px;margin-top:26px;font-size:1.125rem}
.pay[aria-busy="true"]{opacity:.8;pointer-events:none}
.spin{width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.secure{display:flex;align-items:center;justify-content:center;gap:8px;margin:14px 0 0;color:var(--muted);font-size:.875rem;text-align:center}
.secure svg{flex:none;width:16px;height:16px;color:var(--flag)}

/* ---------- paid ---------- */
.paid{grid-area:pay;position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);grid-template-areas:"head next" "links next";gap:30px 72px;align-items:start;padding:52px 56px 56px 68px;border-radius:20px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.3)}
.paid::before{content:"";position:absolute;left:0;top:0;bottom:0;width:12px;background:none}
.paid::after{content:"";position:absolute;right:-20px;top:-20px;width:46%;height:70%;background-image:var(--mow);opacity:.06;-webkit-mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%);mask-image:radial-gradient(100% 100% at 100% 0,#000 20%,transparent 70%);pointer-events:none}
.paid-head{grid-area:head}
.ok{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 8px rgba(255,225,77,.22);color:var(--pine)}
.ok svg{width:38px;height:38px}
.paid h2{margin-top:28px;font-size:clamp(3.25rem,5.4vw,5rem)}
.paid-head > p{margin:16px 0 0;color:var(--sage);font-size:1.125rem}
.paid-amt{display:flex;justify-content:space-between;gap:12px;margin-top:24px;padding:14px 18px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--line);font-weight:700}
.next{grid-area:next;position:relative;z-index:1;list-style:none;margin:0;padding:0;align-self:center}
.next li{display:flex;gap:18px;align-items:center;padding:22px 0;border-bottom:1px solid var(--line);font-weight:600;font-size:1.125rem;line-height:1.4}
.next li:first-child{border-top:1px solid var(--line)}
.n{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--fairway);font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.5rem;line-height:1}
.links{grid-area:links;display:flex;flex-wrap:wrap;gap:12px}

@media (max-width:1100px){
  .co-grid{grid-template-columns:minmax(0,1fr) 360px;gap:0 32px}
  .lbl-h{padding:20px 22px 0}
  .items{padding:6px 22px 0}
  .items li{grid-template-columns:52px minmax(0,1fr) auto;gap:12px}
  .items img{width:52px;height:52px}
  .total{padding:16px 22px 22px}
  .total b{font-size:3rem}
  .express{padding:18px 22px 0}
  .or{margin:22px 22px 0}
  .form{padding:20px 22px 24px}
  .paid{gap:28px 48px;padding:44px 40px 44px 56px}
}
@media (max-width:900px){
  .co-grid,.co-grid.done{grid-template-columns:minmax(0,1fr);gap:16px 0}
  .co-grid{grid-template-areas:"head" "order" "pay"}
  .co-grid.done{grid-template-areas:"head" "pay"}
  .co-head{margin-bottom:8px}
  .order{position:static;box-shadow:none}
  .paid{grid-template-columns:minmax(0,1fr);grid-template-areas:"head" "next" "links";gap:22px;padding:32px 24px 28px 36px}
  .next{align-self:stretch}
  .next li{padding:14px 0;font-size:1rem;gap:14px;align-items:flex-start}
  .n{width:34px;height:34px;font-size:1.25rem}
}
@media (max-width:600px){
  .co{padding-top:12px}
  .back{margin-bottom:6px}
  .co-head .chy{margin-bottom:14px}
  .page-h1{font-size:clamp(3rem,15vw,4rem)}
  .where{font-size:1rem;margin-top:10px}
  .lbl-h{padding:16px 16px 0}
  .items{padding:4px 16px 0}
  .items li{grid-template-columns:48px minmax(0,1fr) auto;padding:10px 0}
  .items img{width:48px;height:48px;border-radius:10px}
  .items b{font-size:1rem}
  .items small{font-size:.8125rem}
  .items .p{font-size:1rem}
  .total{padding:12px 16px 16px}
  .total b{font-size:2.75rem}
  .express{padding:16px 16px 0}
  .wallets{gap:8px}
  .wallet{height:50px;font-size:1.0625rem}
  .note{font-size:.8125rem}
  .or{margin:18px 16px 0}
  .form{padding:16px}
  .ft{font-size:.875rem;margin-bottom:6px}
  .box{height:52px;padding:0 12px 0 14px}
  .brands{gap:3px}
  .brands i{height:20px;padding:0 4px;font-size:.5625rem}
  .row2{gap:10px;margin-top:12px}
  .err{font-size:.8125rem}
  .pay{min-height:58px;margin-top:20px}
  .secure{font-size:.8125rem;align-items:flex-start;text-align:left}
  .secure svg{margin-top:2px}
  .paid{padding:24px 18px 22px 30px}
  .ok{width:64px;height:64px;box-shadow:0 0 0 7px rgba(255,225,77,.22)}
  .ok svg{width:34px;height:34px}
  .paid h2{margin-top:18px;font-size:3rem}
  .paid-head > p{font-size:1rem}
  .links{flex-direction:column}
  .links .btn{width:100%}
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
  /* this design demo sends nothing: on the live site these fields are Stripe's own secure inputs */
  const digits = el => el.value.replace(/\\D/g, '');
  const brand = d => /^3[47]/.test(d) ? 'amex' : /^(5[1-5]|2[2-7])/.test(d) ? 'mc' : /^4/.test(d) ? 'visa' : '';
  const luhn = d => { let s = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; };
  const fieldErr = (k, on, msg) => { $('e-' + k).hidden = !on; $('b-' + k).classList.toggle('bad', on); $(k).setAttribute('aria-invalid', on); if (msg && $('e-' + k + '-t')) $('e-' + k + '-t').textContent = msg; };

  $('num').addEventListener('input', () => {
    const d = digits($('num')).slice(0, 19), b = brand(d);
    $('num').value = b === 'amex' ? d.replace(/^(\\d{0,4})(\\d{0,6})(\\d{0,5}).*/, (m, a, c, e) => [a, c, e].filter(Boolean).join(' ')) : d.replace(/(\\d{4})(?=\\d)/g, '$1 ');
    document.querySelectorAll('.brands i').forEach(i => i.classList.toggle('dim', !!b && i.dataset.b !== b));
    $('cvc').placeholder = b === 'amex' ? '1234' : 'CVC';
    if (numOk()) { fieldErr('num', false); if (d.length === (b === 'amex' ? 15 : 16)) $('exp').focus(); }
  });
  const numOk = () => { const d = digits($('num')), b = brand(d); return d.length === (b === 'amex' ? 15 : 16) && luhn(d); };
  $('exp').addEventListener('input', () => {
    let d = digits($('exp')).slice(0, 4);
    if (d.length === 1 && d > '1') d = '0' + d;
    $('exp').value = d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d;
    if (expOk() === true) { fieldErr('exp', false); if (d.length === 4) $('cvc').focus(); }
  });
  const expOk = () => {
    const d = digits($('exp')); if (d.length !== 4) return 'Your card’s expiration date is incomplete.';
    const m = +d.slice(0, 2), y = 2000 + +d.slice(2); if (m < 1 || m > 12) return 'Check the month.';
    const now = new Date(); if (y < now.getFullYear() || (y === now.getFullYear() && m < now.getMonth() + 1)) return 'Your card has expired.';
    return true;
  };
  $('cvc').addEventListener('input', () => { $('cvc').value = digits($('cvc')).slice(0, 4); if (cvcOk()) fieldErr('cvc', false); });
  const cvcOk = () => digits($('cvc')).length === (brand(digits($('num'))) === 'amex' ? 4 : 3);
  const ZIP = {US: [/^\\d{5}(-\\d{4})?$/, 'ZIP', '12345', 'Enter a 5-digit ZIP code.'], CA: [/^[A-Z]\\d[A-Z] ?\\d[A-Z]\\d$/, 'Postal code', 'A1A 1A1', 'Enter a postal code like A1A 1A1.']};
  $('country').addEventListener('change', () => { const z = ZIP[$('country').value]; $('zip-l').textContent = z[1]; $('zip').placeholder = z[2]; $('zip').value = ''; fieldErr('zip', false); });
  $('zip').addEventListener('input', () => {
    let z = $('zip').value.toUpperCase().replace(/[^A-Z0-9 -]/g, '');
    if ($('country').value === 'CA' && /^[A-Z]\\d[A-Z]\\d[A-Z]\\d$/.test(z)) z = z.slice(0, 3) + ' ' + z.slice(3);
    $('zip').value = z; if (zipOk()) fieldErr('zip', false);
  });
  const zipOk = () => ZIP[$('country').value][0].test($('zip').value.trim());

  const finish = how => {
    $('pay-view').hidden = true; $('order').hidden = true; $('co-grid').classList.add('done');
    $('paid').hidden = false; $('paid-how').textContent = how;
    $('chy-state').textContent = 'Done';
    scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'}); $('paid-h').focus({preventScroll: true});
  };
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const bad = [];
    if (!numOk()) { fieldErr('num', true); bad.push($('num')); }
    const ex = expOk(); if (ex !== true) { fieldErr('exp', true, ex); bad.push($('exp')); }
    if (!cvcOk()) { fieldErr('cvc', true); bad.push($('cvc')); }
    if (!zipOk()) { fieldErr('zip', true, ZIP[$('country').value][3]); bad.push($('zip')); }
    if (bad.length) { bad[0].focus(); return; }
    const b = $('pay'); b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="spin" aria-hidden="true"></span>Processing…';
    setTimeout(() => finish('Paid by card ending ' + digits($('num')).slice(-4)), 1200);
  });
  document.querySelectorAll('.wallet').forEach(w => w.addEventListener('click', () => finish('Paid with ' + w.dataset.wallet)));
})();
`,
];
