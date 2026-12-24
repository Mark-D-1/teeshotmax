/* Auto-generated */
export const title = "TV & offers · Course Portal · TeeShot.ai";
export const description = "Shots, revenue and support for TeeShot partner golf courses.";
export const bodyClass = "";
export const section = "portal";
export const pageId = "portal-tv";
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


/* kit: broadcast label + round button */
.chy{display:inline-flex;box-shadow:0 8px 20px rgba(0,0,0,.3)}
.chy > span{display:flex;align-items:center;gap:6px;font:800 .75rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:8px 11px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag);color:var(--white)}
.chy > span:last-child{background:var(--white);color:var(--pine)}
.round{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(11,36,22,.55);border:1px solid rgba(255,255,255,.35)}
.round:hover{background:rgba(11,36,22,.85);border-color:var(--white)}
.round svg{width:18px;height:18px}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
}

/* ================= course portal: app shell + components (shared by all six pages) ================= */
:root{--side-w:264px;--top-h:64px;--gut:clamp(20px,2.8vw,40px);--r:16px;
  --shadow:0 1px 0 var(--mist-2),0 14px 34px rgba(11,36,22,.07);
  --putt-bg:#FFF4BF;--putt-ink:#5E4D00;--daily-bg:#E1F2E7;--hover-row:#F6FAF7;
  --stripe:none}
html{scroll-padding-top:calc(var(--top-h) + 20px)}
body{background:var(--mist);color:var(--pine);font-size:1rem;line-height:1.55}
body.no-scroll{overflow:hidden}
[hidden]{display:none!important}
h1,h2,h3,p{margin:0}
.skip{position:fixed;left:12px;top:-70px;z-index:100;background:var(--flag);color:var(--pine);padding:12px 16px;border-radius:6px;font-weight:800}
.skip:focus{top:12px}
.ic{width:18px;height:18px;flex:none}
.app{display:grid;grid-template-columns:var(--side-w) minmax(0,1fr);min-height:100vh;background:linear-gradient(90deg,var(--pine-deep) var(--side-w),transparent 0)}

/* ---------- sidebar ---------- */
.side{position:sticky;top:0;z-index:50;height:100vh;display:flex;flex-direction:column;padding:24px 16px 16px;background:var(--pine-deep);color:var(--white);overflow-y:auto;overscroll-behavior:contain}
.side::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.03;pointer-events:none}
.side > *{position:relative}
.side-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 8px;min-height:40px}
.side-brand img{height:25px;width:auto}
.side-close{display:none!important}
.course-card{display:flex;align-items:center;gap:12px;margin:24px 0 28px;padding:12px;border-radius:12px;background:var(--pine-2);border:1px solid var(--line)}
.course-mark{flex:none;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--turf);color:var(--pine);font:900 .9375rem/1 var(--body);letter-spacing:.02em}
.course-text{min-width:0;line-height:1.25}
.course-text small{display:block;margin-bottom:5px;font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf)}
.course-text strong{font-weight:700;font-size:.9375rem}
.side-label{margin:0 0 10px;padding:0 14px;font:800 .6875rem/1 var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--sage)}
.side-nav{display:grid;gap:4px}
.nav-item{display:flex;align-items:center;gap:13px;min-height:46px;padding:0 14px;border-radius:10px;font-weight:600;font-size:.9688rem;color:rgba(255,255,255,.8);transition:background-color .2s,color .2s}
.nav-item .ico{width:20px;height:20px;flex:none;color:var(--sage);transition:color .2s}
.nav-item:hover{background:rgba(255,255,255,.06);color:var(--white)}
.nav-item:hover .ico{color:var(--white)}
.nav-item[aria-current="page"]{background:rgba(255,225,77,.14);color:var(--white);font-weight:800;box-shadow:inset 3px 0 0 var(--turf)}
.nav-item[aria-current="page"] .ico{color:var(--turf)}
.side-foot{margin-top:auto;display:flex;align-items:center;gap:12px;padding:16px 6px 4px;border-top:1px solid var(--line)}
.av{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font:800 .8125rem/1 var(--body);letter-spacing:.02em;color:var(--white);background:var(--fairway)}
.av.a1{background:var(--pine-3)}.av.a2{background:#2E7D4F}.av.a3{background:var(--turf);color:var(--pine)}.av.a4{background:var(--ink-muted)}
.side-user{flex:1;min-width:0;line-height:1.3}
.side-user strong{display:block;font-weight:700;font-size:.9375rem}
.side-user small{color:var(--sage);font-size:.8125rem}
.side .round{width:40px;height:40px;background:transparent;border-color:var(--line)}
.side .round:hover{background:var(--pine-2)}
.side-scrim{display:none}

/* ---------- top bar ---------- */
.app-main{min-width:0;display:flex;flex-direction:column}
.topbar{position:sticky;top:0;z-index:40;height:var(--top-h);display:flex;align-items:center;gap:16px;padding:0 var(--gut);background:rgba(11,36,22,.97);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:var(--white);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.menu-btn{display:none;flex:none;width:44px;height:44px;border-radius:10px;align-items:center;justify-content:center;background:rgba(255,255,255,.1)}
.menu-btn svg{width:22px;height:22px}
.top-brand{display:none}
.top-brand img{height:20px;width:auto}
.crumb{display:flex;align-items:center;gap:8px;min-width:0;font-size:.875rem;color:var(--sage);white-space:nowrap}
.crumb svg{width:14px;height:14px;opacity:.7;flex:none}
.crumb strong{color:var(--white);font-weight:700;overflow:hidden;text-overflow:ellipsis}
.top-course{margin-left:auto;font-size:.875rem;color:var(--sage);white-space:nowrap}
.top-user{display:inline-flex;align-items:center;gap:10px;padding-left:16px;border-left:1px solid var(--line);font-weight:600;font-size:.9375rem;white-space:nowrap}
.top-user .av{width:32px;height:32px}
main{flex:1;min-width:0}

/* ---------- page header band ---------- */
.page-head{position:relative;overflow:hidden;background:var(--pine);color:var(--white);padding:clamp(28px,3.2vw,44px) var(--gut) clamp(34px,3.6vw,50px)}
.page-head::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.04;pointer-events:none}
.page-head::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--stripe)}
.ph{position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:24px 40px;flex-wrap:wrap}
.ph-text{flex:1 1 520px;min-width:0}
.ph .eyebrow{margin-bottom:16px}
.ph h1{font-size:clamp(2.5rem,4.2vw,4rem)}
.ph .sub{margin-top:16px;max-width:46em;color:var(--sage);font-size:1.0625rem;line-height:1.55}
.ph .sub strong{color:var(--white)}
.ph-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.ph-extra{position:relative;margin-top:20px}

/* ---------- content ---------- */
.content{display:grid;gap:24px;padding:clamp(24px,2.6vw,36px) var(--gut) 72px}
.grid-2{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:24px;align-items:start}

/* KPI tiles */
.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.kpi{position:relative;overflow:hidden;background:var(--white);border:1px solid var(--mist-2);border-radius:var(--r);padding:20px 22px;box-shadow:var(--shadow)}
.kpi-label{display:flex;align-items:center;gap:8px;font:800 .75rem/1.2 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-muted)}
.kpi-label svg{width:17px;height:17px;flex:none;color:var(--fairway)}
.kpi-value{margin:16px 0 8px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:clamp(2.5rem,3.4vw,3.375rem);line-height:.9;color:var(--pine);font-variant-numeric:tabular-nums;white-space:nowrap}
.kpi-sub{font-size:.875rem;color:var(--ink-muted)}
.kpi.feature{background:var(--pine);border-color:var(--pine);color:var(--white)}
.kpi.feature::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.06;pointer-events:none}
.kpi.feature > *{position:relative}
.kpi.feature .kpi-label,.kpi.feature .kpi-label svg{color:var(--turf)}
.kpi.feature .kpi-value{color:var(--flag)}
.kpi.feature .kpi-sub{color:var(--sage)}
.kpi.warn .kpi-label svg{color:#9A7B00}

/* cards */
.card{min-width:0;overflow:hidden;background:var(--white);border:1px solid var(--mist-2);border-radius:var(--r);box-shadow:var(--shadow)}
.card-head{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:14px 20px;padding:20px 24px 18px;border-bottom:1px solid var(--mist-2)}
.card-head > div:first-child{min-width:0}
.card-title,.card-head h2{display:flex;align-items:center;gap:10px;font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.5rem;line-height:1.05;text-transform:uppercase;color:var(--pine)}
.card-head h2 svg{width:20px;height:20px;flex:none;color:var(--fairway)}
.card-head p{margin-top:6px;font-size:.9063rem;color:var(--ink-muted)}
.card-tools{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.card-body{padding:20px 24px 24px}
.section-title{font:800 .75rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-muted)}

/* segmented filters (buttons with aria-pressed) */
.seg{display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;border-radius:999px;background:var(--mist);border:1px solid var(--mist-2)}
.seg button{height:36px;padding:0 15px;border-radius:999px;font:700 .875rem/1 var(--body);color:var(--ink-muted);white-space:nowrap;transition:background-color .2s,color .2s}
.seg button:hover{color:var(--pine);background:rgba(11,36,22,.06)}
.seg button[aria-pressed="true"]{background:var(--pine);color:var(--white)}
.seg-dark{background:rgba(255,255,255,.06);border-color:var(--line)}
.seg-dark button{color:var(--sage)}
.seg-dark button:hover{color:var(--white);background:rgba(255,255,255,.08)}
.seg-dark button[aria-pressed="true"]{background:var(--white);color:var(--pine)}

/* buttons (kit .btn + portal sizes) */
.btn svg.ic{width:18px;height:18px}
.btn-sm svg.ic{width:16px;height:16px}
.btn-xs{min-height:36px;padding:0 13px;font-size:.8438rem;gap:7px;border-radius:6px}
.btn-xs svg.ic{width:15px;height:15px}
.btn-outline-navy{background:var(--white)}
.btn-quiet{color:var(--ink-muted);border:1.5px solid transparent}
.btn-quiet:hover{color:var(--pine);background:var(--mist)}
.btn-danger{color:#9B2C1F}
.btn-danger:hover{background:#FBECEA;color:#9B2C1F}
.btn:disabled,.btn[aria-disabled="true"]{opacity:.45;cursor:not-allowed;box-shadow:none}
.btn:disabled:hover{transform:none}
.btn-red:disabled:hover{background:var(--flag)}
.link-btn{color:var(--fairway);font-weight:700;font-size:.875rem;text-decoration:underline;text-underline-offset:3px}
.icon-btn{flex:none;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;color:var(--ink-muted);border:1.5px solid var(--mist-2);background:var(--white)}
.icon-btn:hover{color:var(--pine);border-color:var(--sage)}
.icon-btn svg{width:16px;height:16px}

/* form controls */
.input,.select,.textarea{width:100%;min-height:44px;padding:10px 14px;border-radius:10px;border:1.5px solid var(--mist-2);background:var(--white);color:var(--pine);font:500 .9375rem/1.4 var(--body);transition:border-color .2s,box-shadow .2s}
.textarea{resize:vertical;min-height:110px}
.input::placeholder,.textarea::placeholder{color:#7D9486}
.input:hover,.select:hover,.textarea:hover{border-color:var(--sage)}
.input:focus,.select:focus,.textarea:focus{outline:none;border-color:var(--fairway);box-shadow:0 0 0 3px rgba(11,107,47,.2)}
.select{appearance:none;-webkit-appearance:none;padding-right:38px;cursor:pointer;background:var(--white) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%230B2416' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 14px center}
.input-icon{position:relative;display:block}
.input-icon > svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:var(--ink-muted);pointer-events:none}
.input-icon .input{padding-left:40px}
.field{display:grid;gap:7px;min-width:0}
.field-label,.field > span:first-child{font-weight:700;font-size:.875rem;color:var(--pine)}
.field em{font-style:normal;font-weight:500;color:var(--ink-muted)}
.hint{display:flex;justify-content:space-between;gap:12px;font-size:.8125rem;color:var(--ink-muted)}
.hint .over{color:#9B2C1F;font-weight:700}
.field-error{font-size:.8125rem;font-weight:700;color:#9B2C1F}
input[type="checkbox"]{width:18px;height:18px;accent-color:var(--fairway);cursor:pointer;margin:0}

/* tables */
.table-wrap{overflow-x:auto}
.table{width:100%;border-collapse:collapse;font-size:.9375rem}
.table th{position:sticky;top:0;z-index:1;background:var(--mist);padding:12px 20px;text-align:left;font:800 .7188rem/1.2 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-muted);border-bottom:1px solid var(--mist-2);white-space:nowrap}
.table td{padding:14px 20px;border-bottom:1px solid var(--mist-2);vertical-align:middle}
.table tbody tr:last-child td{border-bottom:0}
.table tbody tr:hover{background:var(--hover-row)}
.table .num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.table tfoot td{background:var(--mist);font-weight:800;border-top:1px solid var(--mist-2);border-bottom:0}
.cell-player{display:flex;align-items:center;gap:12px;min-width:0}
.cell-player strong{display:block;font-weight:700;white-space:nowrap}
.cell-sub{display:block;font-size:.8125rem;color:var(--ink-muted);white-space:nowrap}
.share{font-weight:800;color:var(--fairway)}

/* chips + pills */
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font:700 .75rem/1 var(--body);white-space:nowrap;background:var(--mist);color:var(--pine)}
.chip.hole_in_one{background:var(--pine);color:var(--flag)}
.chip.daily{background:var(--daily-bg);color:var(--fairway)}
.chip.longest_putt{background:var(--putt-bg);color:var(--putt-ink)}
.chip.target{background:var(--mist-2);color:var(--pine)}
.pill{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font:800 .6875rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;background:var(--daily-bg);color:var(--fairway)}
.pill.muted{background:var(--mist);color:var(--ink-muted)}
.pill.warn{background:var(--putt-bg);color:var(--putt-ink)}
.pill .dot{width:7px;height:7px;border-radius:50%;background:currentColor}

/* empty states */
.empty{display:grid;justify-items:center;align-content:center;gap:10px;text-align:center;padding:56px 24px 60px}
.empty-icon{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;background:var(--mist);color:var(--fairway);box-shadow:inset 0 0 0 2px var(--mist-2)}
.empty-icon svg{width:28px;height:28px}
.empty h3{margin-top:8px;font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.75rem;line-height:1;text-transform:uppercase}
.empty p{max-width:30em;color:var(--ink-muted)}
.empty .btn{margin-top:12px}

/* toasts */
.toasts{position:fixed;right:24px;bottom:24px;z-index:95;display:grid;gap:10px;width:max-content;max-width:min(440px,calc(100vw - 32px))}
.toast{display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:12px;background:var(--pine);color:var(--white);border-left:4px solid var(--turf);box-shadow:0 18px 40px rgba(7,26,15,.35);font-weight:600;font-size:.9375rem;animation:toast-in .25s ease-out}
.toast svg{width:18px;height:18px;color:var(--turf);flex:none}
@keyframes toast-in{from{opacity:0;transform:translateY(8px)}}

/* dialogs (native <dialog>: focus stays inside, Esc closes) */
dialog.modal{border:0;padding:0;border-radius:18px;width:min(560px,calc(100vw - 32px));max-height:calc(100dvh - 48px);background:var(--white);color:var(--pine);box-shadow:0 40px 90px rgba(7,26,15,.45)}
dialog.modal::backdrop{background:rgba(7,26,15,.66)}
dialog.modal[open]{display:flex;flex-direction:column}
.modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:22px 24px 16px;border-bottom:1px solid var(--mist-2)}
.modal-head h2{font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.75rem;line-height:1;text-transform:uppercase}
.modal-head p{margin-top:6px;font-size:.9063rem;color:var(--ink-muted)}
.modal-body{display:grid;gap:18px;padding:20px 24px;overflow-y:auto}
.modal-foot{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:10px;padding:16px 24px 22px;border-top:1px solid var(--mist-2)}

/* sms preview bubble (promotions) */
.sms-phone{border-radius:18px;padding:18px 16px;background:var(--mist);border:1px solid var(--mist-2)}
.sms-bubble{max-width:88%;padding:12px 14px;border-radius:16px 16px 16px 4px;background:var(--white);box-shadow:0 1px 0 var(--mist-2),0 6px 16px rgba(11,36,22,.08);white-space:pre-wrap;overflow-wrap:anywhere;font-size:.9375rem;line-height:1.45}

/* ---------- responsive shell ---------- */
@media (max-width:1180px){
  :root{--side-w:240px}
  .kpi{padding:18px}
}
@media (max-width:1100px){
  .grid-2{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:900px){
  :root{--top-h:60px}
  .app{grid-template-columns:minmax(0,1fr);background:none}
  .side{position:fixed;left:0;top:0;bottom:0;height:auto;width:min(300px,86vw);transform:translateX(-104%);visibility:hidden;transition:transform .25s ease,visibility .25s;box-shadow:20px 0 60px rgba(0,0,0,.45)}
  .side.is-open{transform:none;visibility:visible}
  .side-close{display:grid!important}
  .side-scrim{display:block;position:fixed;inset:0;z-index:45;background:rgba(7,26,15,.6)}
  .menu-btn{display:inline-flex}
  .top-brand{display:block}
  .crumb > span,.crumb > svg,.top-course{display:none}
  .crumb{padding-left:14px;border-left:1px solid var(--line)}
  .top-user{margin-left:auto}
  .kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ph{align-items:flex-start}
}
@media (max-width:560px){
  .top-user{padding-left:0;border-left:0;font-size:0;gap:0}
  .kpi-value{font-size:2.375rem}
  .card-head,.card-body{padding-left:18px;padding-right:18px}
  .table th,.table td{padding-left:14px;padding-right:14px}
  .toasts{right:16px;bottom:16px}
  .modal-head,.modal-body,.modal-foot{padding-left:18px;padding-right:18px}
}
@media (max-width:400px){
  .kpis{gap:12px}
  .kpi{padding:16px 14px}
  .kpi-label{letter-spacing:.08em;font-size:.6875rem}
}

/* ---------- TV page ---------- */
.tv-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(300px,1fr);gap:24px;align-items:stretch}
.link-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:24px;align-items:center}
.preview-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 22px}
.live{display:inline-flex;align-items:center;gap:8px;height:28px;padding:0 12px;border-radius:999px;background:var(--pine);color:var(--white);font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase}
.live i{width:8px;height:8px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 0 rgba(255,225,77,.6);animation:pulse 1.6s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 8px rgba(255,225,77,0)}100%{box-shadow:0 0 0 0 rgba(255,225,77,0)}}
.preview-body{padding:0 22px 22px}
.preview-note{margin-top:12px;font-size:.875rem;line-height:1.55;color:var(--ink-muted)}
.link-box{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:12px;background:var(--mist);border:1px solid var(--mist-2)}
.link-box code{flex:1;min-width:0;font:600 .8125rem/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--pine);word-break:break-all}
.danger{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-left:24px;border-left:1px dashed var(--mist-2)}
.danger .btn{white-space:nowrap}
.danger p{font-size:.875rem;line-height:1.5;color:var(--ink-muted)}
.danger strong{display:block;color:var(--pine);font-size:.9375rem}
.steps{list-style:none;margin:0;padding:4px 22px 16px;counter-reset:s}
.steps li{position:relative;padding:13px 0 13px 48px;border-bottom:1px solid var(--mist-2);counter-increment:s}
.steps li:last-child{border-bottom:0}
.steps li::before{content:counter(s);position:absolute;left:0;top:13px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--pine);color:var(--flag);font:900 italic 1.125rem/1 var(--display);font-stretch:62%}
.steps strong{display:block;font-weight:700}
.steps span{display:block;margin-top:3px;font-size:.875rem;line-height:1.5;color:var(--ink-muted)}
/* offers */
.offers-head{display:grid;grid-template-columns:1.1fr .9fr;gap:16px 56px;align-items:end;margin-top:28px}
.offers-head .eyebrow{border-left-color:var(--fairway);color:var(--pine);margin-bottom:16px}
.offers-head h2{font-size:clamp(2.25rem,3.6vw,3.5rem);color:var(--pine)}
.offers-head .red-word{color:var(--fairway)}
.offers-head p.lead{color:var(--ink-muted);font-size:1.0625rem}
.offer-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:28px;padding:22px 24px 24px}
.offer-form fieldset{border:0;margin:0;padding:0;min-width:0;display:grid;gap:18px;align-content:start}
.ideas{display:flex;flex-wrap:wrap;gap:6px}
.ideas button{height:30px;padding:0 11px;border-radius:999px;background:var(--mist);border:1px solid var(--mist-2);font:700 .8125rem/1 var(--body);color:var(--pine)}
.ideas button:hover,.ideas button[aria-pressed="true"]{background:var(--daily-bg);border-color:var(--fairway);color:var(--fairway)}
.picture{display:grid;grid-template-columns:200px minmax(0,1fr);gap:20px;align-items:start}
.pic-side{display:grid;gap:14px}
.ai-bar{display:grid;gap:10px;padding:14px;border-radius:12px;background:var(--mist);border:1px solid var(--mist-2)}
.ai-note{display:flex;gap:8px;font-size:.8125rem;line-height:1.5;color:var(--ink-muted)}
.ai-note svg{width:16px;height:16px;flex:none;margin-top:1px;color:var(--fairway)}
.ai-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.ai-quota{font-size:.75rem;color:var(--ink-muted)}
.qr-box{display:flex;align-items:center;gap:14px;padding:14px;border-radius:12px;border:1.5px dashed var(--mist-2)}
.qr-box .qr-slot{flex:none;width:84px;height:84px;border-radius:8px;display:grid;place-items:center;background:var(--mist);color:var(--sage)}
.qr-box .qr-slot svg{width:100%;height:100%}
.qr-box .qr-slot .ph{width:30px;height:30px}
.qr-box p{font-size:.8125rem;line-height:1.5;color:var(--ink-muted)}
.form-foot{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:0 24px 24px}
.form-foot .save-note{font-size:.8125rem;color:var(--ink-muted)}
/* the poster (standard design), drawn at 840x1776 proportions */
.poster{position:relative;width:100%;aspect-ratio:840/1776;border-radius:10px;overflow:hidden;background:radial-gradient(120% 60% at 30% 0,var(--pine-3),var(--pine) 60%,var(--pine-deep));color:var(--white);container-type:inline-size;box-shadow:0 14px 30px rgba(11,36,22,.25)}
.poster::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.06}
.poster .tag{position:absolute;left:6%;top:3%;padding:1.6cqw 3cqw;border-radius:2cqw;background:var(--white);color:var(--pine);font:800 4cqw/1 var(--body);letter-spacing:.12em;text-transform:uppercase}
.poster .p-body{position:absolute;left:6%;right:6%;top:13%;bottom:5%;display:flex;flex-direction:column}
.poster .p-title{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.9;font-size:15cqw;overflow-wrap:anywhere}
.poster .p-desc{margin-top:4cqw;font-size:5.2cqw;line-height:1.35;color:var(--sage);overflow-wrap:anywhere}
.poster .ticket{margin-top:auto;border-radius:4cqw;background:var(--white);overflow:hidden}
.poster .ticket .q{padding:6cqw;display:grid;place-items:center;color:var(--sage)}
.poster .ticket .q svg{width:100%;height:auto;display:block}
.poster .ticket .q .ph{width:40%;height:auto;aspect-ratio:1}
.poster .strip{padding:3cqw 5cqw;background:var(--flag);color:var(--pine);font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:7cqw;line-height:1;text-transform:uppercase;overflow-wrap:anywhere}
.poster-empty{position:absolute;inset:0;display:grid;place-items:center;padding:12%;text-align:center;font-size:.8125rem;line-height:1.45;color:var(--sage)}
/* offer list */
.offer-list{list-style:none;margin:0;padding:0}
.offer-row{display:grid;grid-template-columns:110px minmax(0,1fr) 104px;gap:22px;align-items:start;padding:20px 24px;border-bottom:1px solid var(--mist-2)}
.offer-row:last-child{border-bottom:0}
.o-media{position:relative}
.o-media img,.o-media .poster{width:110px;aspect-ratio:840/1776;object-fit:cover;border-radius:10px;display:block;box-shadow:0 8px 20px rgba(11,36,22,.18)}
.o-state{position:absolute;left:6px;right:6px;bottom:6px;display:flex;align-items:center;justify-content:center;gap:5px;padding:5px 4px;border-radius:6px;background:var(--fairway);color:var(--white);font:800 .625rem/1 var(--body);letter-spacing:.08em;text-transform:uppercase}
.o-state svg{width:11px;height:11px}
.offer-row.is-paused .o-state{background:var(--ink-muted)}
.offer-row.is-paused .o-media img,.offer-row.is-paused .o-media .poster{filter:grayscale(.85);opacity:.7}
.o-body h3{font-family:var(--display);font-style:italic;font-weight:800;font-stretch:72%;font-size:1.5rem;line-height:1.05;text-transform:uppercase}
.o-desc{margin-top:6px;color:var(--ink-muted);font-size:.9375rem}
.o-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px}
.o-link{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:.875rem;color:var(--fairway)}
.o-link svg{width:15px;height:15px}
.o-link:hover{text-decoration:underline}
.o-ai{display:inline-flex;align-items:center;gap:6px;font-size:.8125rem;font-weight:700;color:var(--ink-muted)}
.o-ai svg{width:14px;height:14px;color:var(--fairway)}
.o-upd{margin-top:8px;font-size:.8125rem;color:var(--ink-muted)}
.o-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.o-qr{width:104px;height:104px;padding:6px;border-radius:10px;background:var(--white);border:1px solid var(--mist-2)}
.o-qr img,.o-qr svg{width:100%;height:100%;display:block}
/* ---------- the TV screen, drawn at 1920x1080 and scaled to fit ---------- */
.tv-frame{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:12px;background:#000;box-shadow:0 0 0 6px var(--pine-deep),0 0 0 7px var(--line),0 24px 50px rgba(7,26,15,.35)}
.tv-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;color:var(--white);font-family:var(--body);background:radial-gradient(120% 80% at 30% 0%,var(--pine-2),var(--pine) 55%,var(--pine-deep))}
.tv-stage::before{content:"";position:absolute;inset:0;background-image:var(--mow);opacity:.05}
.tv-d{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.9}
.tv-hdr{position:absolute;left:0;right:0;top:0;height:100px;display:flex;align-items:center;gap:30px;padding:0 36px;background:var(--pine-deep)}
.tv-hdr::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--stripe)}
.tv-hdr > *{flex:none}
.tv-logo{height:42px;width:auto}
.tv-div{width:2px;height:52px;background:var(--line)}
.tv-club b{display:block;font-size:44px;white-space:nowrap}
.tv-club small{display:block;margin-top:6px;font:800 17px/1 var(--body);letter-spacing:.16em;color:var(--flag)}
.tv-cta{display:flex;align-items:center;gap:18px;margin-left:auto}
.tv-cta .q{font-size:36px;white-space:nowrap}
.tv-pill{display:inline-flex;align-items:center;height:54px;padding:0 24px;border-radius:999px;background:var(--flag);color:var(--pine);font:800 21px/1 var(--body);white-space:nowrap;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
.tv-pill b{margin-left:6px}
.tv-ann{padding:10px 16px;border:2px solid var(--line);border-radius:12px;background:var(--pine-2)}
.tv-ann small{display:block;font:800 14px/1 var(--body);letter-spacing:.16em;color:var(--turf)}
.tv-ann b{display:block;margin-top:6px;font-size:34px;white-space:nowrap}
.tv-clock{display:flex;align-items:baseline;gap:8px;font-size:58px}
.tv-clock small{font:800 20px/1 var(--body);font-style:normal}
.tv-cam{position:absolute;left:34px;top:124px;width:1418px;height:700px;border-radius:18px;overflow:hidden;background:#000;border:2px solid var(--line)}
.tv-cam video,.tv-cam > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tv-bug{position:absolute;left:0;top:30px;display:flex;box-shadow:0 10px 24px rgba(0,0,0,.4)}
.tv-bug span{display:flex;align-items:center;height:56px;padding:0 22px;font:800 24px/1 var(--body);letter-spacing:.12em;text-transform:uppercase}
.tv-bug span:nth-child(1){background:var(--fairway);border-left:8px solid var(--white)}
.tv-bug span:nth-child(2){background:var(--white);color:var(--pine)}
.tv-bug span:nth-child(3){background:var(--pine-deep);color:var(--flag)}
.tv-stats{position:absolute;right:28px;top:26px;display:flex;align-items:center;gap:26px;padding:18px 26px;border-radius:14px;background:var(--white);color:var(--pine);box-shadow:0 14px 30px rgba(0,0,0,.4)}
.tv-stats .pin{display:flex;align-items:flex-end;gap:12px}
.tv-stats .pin b{font-size:84px}
.tv-stats .pin b small{font-size:.45em;color:var(--fairway)}
.tv-stats .pin span{padding-bottom:8px;font:800 17px/1.1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-muted)}
.tv-stats i{align-self:stretch;width:2px;background:var(--mist-2)}
.tv-stats .m small{display:block;font:800 14px/1 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-muted)}
.tv-stats .m b{display:block;margin-top:6px;font-size:54px;white-space:nowrap}
.tv-stats .m b small{font:800 17px/1 var(--body);font-style:normal;color:var(--ink-muted)}
.tv-who{position:absolute;left:0;bottom:96px}
.tv-who .nm{display:inline-block;padding:14px 26px 12px;background:var(--fairway);border-left:8px solid var(--white);font-size:72px}
.tv-who .meta{display:block;width:max-content;padding:12px 22px;background:var(--white);color:var(--pine);font:800 22px/1 var(--body);letter-spacing:.12em;text-transform:uppercase}
.tv-replay{position:absolute;left:34px;right:34px;bottom:30px;display:flex;align-items:center;gap:24px}
.tv-replay .bar{flex:1;height:10px;border-radius:5px;background:rgba(255,255,255,.25);overflow:hidden}
.tv-replay .bar i{display:block;height:100%;background:var(--turf)}
.tv-replay span{font:800 24px/1 var(--body);white-space:nowrap}
.tv-card{position:absolute;top:846px;height:156px;border-radius:18px;background:var(--pine-2);border:2px solid var(--line);overflow:hidden}
.tv-win{left:34px;width:660px;display:flex;align-items:center;gap:24px;padding:0 30px}
.tv-av{position:relative;flex:none;width:104px;height:104px;border-radius:50%;display:grid;place-items:center;background:var(--fairway);font-size:48px}
.tv-av span{position:absolute;bottom:-10px;left:50%;transform:translateX(-50%);padding:5px 9px;border-radius:5px;background:var(--white);color:var(--pine);font:800 12px/1 var(--body);font-style:normal;letter-spacing:.14em}
.tv-win-body{flex:1;min-width:0}
.tv-win-body small{display:block;font:800 16px/1 var(--body);letter-spacing:.14em;color:var(--flag)}
.tv-win-body b{display:block;margin-top:8px;font-size:58px;white-space:nowrap}
.tv-win-body span{display:block;margin-top:6px;font-size:19px;color:var(--sage)}
.tv-won{text-align:right}
.tv-won small{display:block;font:800 15px/1 var(--body);letter-spacing:.14em;color:var(--sage)}
.tv-won b{display:block;margin-top:6px;font-size:74px;color:var(--turf)}
.tv-list{left:718px;width:734px}
.tv-list-head{display:flex;align-items:center;justify-content:space-between;height:48px;padding:0 20px;background:var(--fairway)}
.tv-list-head b.tv-d{font-size:30px}
.tv-list-head span{font:700 17px/1 var(--body)}
.tv-list-head span b{font:900 italic 34px/1 var(--display);font-stretch:62%}
.tv-row{display:flex;align-items:center;gap:14px;height:35px;padding:0 20px;border-top:1px solid var(--line);font-size:18px}
.tv-row:first-of-type{border-top:0}
.tv-row i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--line);font:800 10px/1 var(--body);font-style:normal}
.tv-row .n{flex:1;font-weight:700;white-space:nowrap}
.tv-row .n em{font-style:normal;font-weight:500;color:var(--sage)}
.tv-row .s{width:80px;text-align:right;font-weight:800;color:var(--flag)}
.tv-row b{width:110px;text-align:right;font:900 italic 30px/1 var(--display);font-stretch:62%}
.tv-offer{position:absolute;left:1476px;top:124px;width:410px;height:878px;border-radius:18px;overflow:hidden;background:var(--pine-2);border:2px solid var(--line);display:grid;place-items:center}
.tv-offer > img,.tv-offer .poster{width:100%;height:100%;object-fit:cover;border-radius:0;box-shadow:none;aspect-ratio:auto}
.tv-dots{position:absolute;right:20px;top:24px;display:flex;gap:7px}
.tv-dots i{width:10px;height:10px;border-radius:5px;background:rgba(255,255,255,.45)}
.tv-dots i.on{width:30px;background:var(--white)}
.tv-feed{position:absolute;left:34px;right:34px;top:1020px;height:46px;display:flex;align-items:center;gap:34px;padding:0 0 0 0;border-radius:12px;background:var(--pine-deep);border:2px solid var(--line);overflow:hidden;font-size:19px;white-space:nowrap}
.tv-feed .lbl{display:flex;align-items:center;gap:10px;height:100%;padding:0 22px;background:var(--fairway);font:800 17px/1 var(--body);letter-spacing:.12em}
.tv-feed .lbl i{width:10px;height:10px;border-radius:50%;background:var(--flag)}
.tv-feed .it{display:flex;align-items:center;gap:12px;font-weight:700}
.tv-feed .it em{padding:5px 9px;border-radius:5px;background:#E2E9E4;color:var(--pine);font:800 12px/1 var(--body);font-style:normal;letter-spacing:.12em}
.tv-feed .it em.new{background:#FFF0A6}
/* full-screen viewer */
dialog.tv-full{width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#000}
dialog.tv-full::backdrop{background:#000}
dialog.tv-full[open]{display:grid;place-items:center}
.tv-full .tv-frame{width:min(100vw,177.78vh);border-radius:0;box-shadow:none}
.tv-full-bar{position:fixed;right:16px;top:16px;z-index:2;display:flex;gap:10px}
.tv-full-bar .btn{background:rgba(7,26,15,.8);border-color:rgba(255,255,255,.4)}
@media (max-width:1240px){
  .tv-grid{grid-template-columns:minmax(0,1fr)}
  .steps{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}
  .steps li:nth-last-child(2){border-bottom:0}
}
@media (max-width:1100px){
  .offer-form{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:900px){
  .offers-head{grid-template-columns:minmax(0,1fr)}
  .link-grid{grid-template-columns:minmax(0,1fr)}
  .danger{padding:16px 0 0;border-left:0;border-top:1px dashed var(--mist-2)}
}
@media (max-width:560px){
  .preview-head,.preview-body{padding-left:16px;padding-right:16px}
  .offer-form{padding:18px}
  .form-foot{padding:0 18px 20px}
  .picture{grid-template-columns:130px minmax(0,1fr);gap:14px}
  .offer-row{grid-template-columns:84px minmax(0,1fr);gap:16px;padding:18px}
  .o-media img,.o-media .poster{width:84px}
  .o-qr{grid-column:2;width:88px;height:88px}
  .danger{flex-direction:column;align-items:flex-start}
  .steps{grid-template-columns:minmax(0,1fr)}
  .steps li:nth-last-child(2){border-bottom:1px solid var(--mist-2)}
}
`,
];
export const inlineScripts: string[] = [
  `
/* course portal shell: phone menu, toasts, dialogs, small helpers. Nothing here talks to a network. */
const P = (() => {
  const side = document.getElementById('side'), menuBtn = document.querySelector('.menu-btn'), scrim = document.querySelector('.side-scrim');
  const phone = matchMedia('(max-width: 900px)');
  const setSide = (open, quiet) => {
    side.classList.toggle('is-open', open);
    scrim.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('no-scroll', open);
    if (!quiet) (open ? side.querySelector('.side-close') : menuBtn).focus();
  };
  menuBtn.addEventListener('click', () => setSide(true));
  document.querySelectorAll('[data-side-close]').forEach(el => el.addEventListener('click', () => setSide(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('is-open')) setSide(false); });
  phone.addEventListener('change', () => { if (!phone.matches) setSide(false, true); });

  const toasts = document.getElementById('toasts');
  const toast = msg => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<svg aria-hidden="true"><use href="#i-tick"/></svg><span></span>';
    t.lastChild.textContent = msg;
    toasts.append(t);
    setTimeout(() => t.remove(), 4200);
  };
  document.querySelector('[data-signout]').addEventListener('click', () => toast('Signing out is switched off in this preview.'));

  // dialogs: [data-open="id"] opens, [data-dialog-close] or a click on the backdrop closes
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) document.getElementById(o.dataset.open).showModal();
    const c = e.target.closest('[data-dialog-close]');
    if (c) c.closest('dialog').close();
  });
  document.querySelectorAll('dialog.modal').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  // segmented filter: buttons with data-v and aria-pressed
  const seg = (el, onChange) => {
    el.addEventListener('click', e => {
      const b = e.target.closest('button[data-v]');
      if (!b || b.disabled) return;
      el.querySelectorAll('button[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b));
      onChange(b.dataset.v, b);
    });
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const money = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const NOW = new Date('2026-12-11T23:08:00');   // the moment the owner's pages were saved
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const clock = d => { const h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0'); return \`\${h % 12 || 12}:\${m} \${h < 12 ? 'a.m.' : 'p.m.'}\`; };
  const stamp = d => \`\${MON[d.getMonth()]} \${d.getDate()}, \${d.getFullYear()}, \${clock(d)}\`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const avClass = s => 'a' + ([...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 5);
  return {toast, seg, esc, money, NOW, MON, clock, stamp, calm, avClass};
})();

const DATA = {"offers":[{"id":1,"img":"offer-ferrari.jpg","title":"Chance at free ferrari","desc":"Scan for chance to win","qr":"qr-win.png","qrAlt":"QR code for win.ca","cta":"Scan to win","link":"win.ca","url":"https://win.ca/","updated":"Dec 9, 2026, 10:54 a.m.","by":"Alex M","ai":true,"paused":false},{"id":2,"img":"offer-teetime.jpg","title":"25% off Your Next Tee Time","desc":"Get 25% off your next Tee Time","qr":"qr-teeon.png","qrAlt":"QR code for teeon.com","cta":"Book your tee time","link":"teeon.com","url":"https://teeon.com/","updated":"Dec 8, 2026, 8:45 a.m.","by":"Alex M","ai":true,"paused":false},{"id":3,"img":"offer-beer.jpg","title":"Free Beer when you buy a burger combo","desc":"Enjoy a refreshing beer on us when you order any of our delicious burger combos!","qr":"qr-teeshot.png","qrAlt":"QR code for teeshot.ai","cta":"Scan to claim","link":"teeshot.ai","url":"https://teeshot.ai/","updated":"Dec 7, 2026, 8:51 p.m.","by":"Alex M","ai":true,"paused":false}]};
/* Minimal QR code encoder (byte mode, error correction M, versions 1-20), after the public QR spec.
   Runs in the page; nothing is sent anywhere. */
const QR = (() => {
  const ECC = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
  const BLK = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
  const rawMods = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const dataCw = v => Math.floor(rawMods(v) / 8) - ECC[v] * BLK[v];
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const divisor = deg => { const r = new Array(deg).fill(0); r[deg - 1] = 1; let root = 1;
    for (let i = 0; i < deg; i++) { for (let j = 0; j < deg; j++) { r[j] = mul(r[j], root); if (j + 1 < deg) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; };
  const remainder = (data, div) => { const r = div.map(() => 0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };
  return text => {
    const bytes = [...new TextEncoder().encode(text)];
    let v = 1;
    while (v <= 20 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataCw(v) * 8) v++;
    if (v > 20) return null;
    const cap = dataCw(v) * 8, bits = [];
    const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
    const nb = BLK[v], el = ECC[v], raw = Math.floor(rawMods(v) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = divisor(el), blocks = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k + shortLen - el + (i < nShort ? 0 : 1)); k += d.length; const e = remainder(d, div); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
    const cw = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - el || j >= nShort) cw.push(b[i]); });
    const size = v * 4 + 17, M = [], FN = [];
    for (let y = 0; y < size; y++) { M.push(new Array(size).fill(false)); FN.push(new Array(size).fill(false)); }
    const set = (x, y, d) => { M[y][x] = d; FN[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (x, y) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const al = [];
    if (v > 1) { const n = Math.floor(v / 7) + 2, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2; al.push(6); for (let p = size - 7; al.length < n; p -= step) al.splice(1, 0, p); }
    al.forEach((a, i) => al.forEach((b, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
    const format = mask => {
      const d = mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412, g = i => ((b >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i));
      set(8, size - 8, true);
    };
    format(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r;
      for (let i = 0; i < 18; i++) { const c = ((b >>> i) & 1) === 1, a = size - 11 + i % 3, q = Math.floor(i / 3); set(a, q, c); set(q, a, c); } }
    let n = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
        if (!FN[y][x] && n < cw.length * 8) { M[y][x] = ((cw[n >>> 3] >>> (7 - (n & 7))) & 1) === 1; n++; }
      }
    }
    const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0,
      (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const apply = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!FN[y][x] && MASK[m](x, y)) M[y][x] = !M[y][x]; };
    const at = (h, a, b) => h ? M[a][b] : M[b][a];
    const PAT = [true, false, true, true, true, false, true];
    const penalty = () => {
      let p = 0, dark = 0;
      for (const h of [true, false]) for (let a = 0; a < size; a++) {
        let run = 0, prev = null;
        for (let b = 0; b < size; b++) { const c = at(h, a, b); if (c === prev) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { run = 1; prev = c; } }
        for (let b = 0; b + 7 <= size; b++) {
          if (!PAT.every((c, k) => at(h, a, b + k) === c)) continue;
          const light = (s, e) => { for (let k = s; k < e; k++) if (k >= 0 && k < size && at(h, a, k)) return false; return true; };
          if (light(b - 4, b) || light(b + 7, b + 11)) p += 40;
        }
      }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
      M.forEach(r => r.forEach(c => { dark += c; }));
      return p + (Math.ceil(Math.abs(dark * 20 - size * size * 10) / (size * size)) - 1) * 10;
    };
    let best = 0, bestP = Infinity;
    for (let m = 0; m < 8; m++) { apply(m); format(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } apply(m); }
    apply(best); format(best);
    return M;
  };
})();
const qrSvg = (text, label) => {
  const M = QR(text); if (!M) return '';
  const n = M.length, q = 2; let d = '';
  M.forEach((row, y) => row.forEach((on, x) => { if (on) d += \`M\${x + q} \${y + q}h1v1h-1z\`; }));
  return \`<svg viewBox="0 0 \${n + q * 2} \${n + q * 2}" shape-rendering="crispEdges" role="img" aria-label="\${P.esc(label)}"><rect width="100%" height="100%" fill="#fff"/><path d="\${d}" fill="#0B2416"/></svg>\`;
};
const qrPng = text => {
  const M = QR(text), n = M.length, s = 12, q = 4, c = document.createElement('canvas');
  c.width = c.height = (n + q * 2) * s;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#0B2416';
  M.forEach((row, y) => row.forEach((on, x) => { if (on) g.fillRect((x + q) * s, (y + q) * s, s, s); }));
  return c.toDataURL('image/png');
};

(() => {
  const F = '/media', $ = id => document.getElementById(id);
  let offers = DATA.offers.map(o => ({...o})), nextId = 100, editing = null, delId = null, slide = 0;
  const normUrl = s => { s = s.trim(); if (!s) return null; if (!/^https?:\\/\\//i.test(s)) s = 'https://' + s;
    try { const u = new URL(s); return /\\./.test(u.hostname) ? u : null; } catch (e) { return null; } };

  // poster in the standard design (used for new and edited offers)
  const posterHtml = o => {
    const len = o.title.length, size = len > 40 ? 11 : len > 24 ? 13 : 15.5;
    const u = normUrl(o.link || '');
    return \`<div class="poster" role="img" aria-label="Poster: \${P.esc(o.title)}"><span class="tag">Today's offer</span><div class="p-body">
      <div class="p-title" style="font-size:\${size}cqw">\${P.esc(o.title)}</div>\${o.desc ? \`<p class="p-desc">\${P.esc(o.desc)}</p>\` : ''}
      <div class="ticket"><div class="q">\${u ? qrSvg(u.href, 'QR code for ' + u.hostname) : '<svg class="ph" aria-hidden="true"><use href="#i-qr"/></svg>'}</div><div class="strip">\${P.esc(o.cta || 'Scan to claim')}</div></div></div></div>\`;
  };
  const media = o => o.img ? \`<img src="\${F}/\${o.img}" alt="\${P.esc(o.title)}" loading="lazy">\` : posterHtml(o);

  function renderList() {
    const live = offers.filter(o => !o.paused).length;
    $('live-count').textContent = \`\${live} live on your TV · \${offers.length - live} paused\`;
    $('no-offers').hidden = offers.length > 0;
    $('offer-list').innerHTML = offers.map(o => {
      const u = normUrl(o.link || '');
      const qr = o.qr ? \`<img src="\${F}/\${o.qr}" alt="\${P.esc(o.qrAlt)}">\` : (u ? qrSvg(u.href, 'QR code for ' + u.hostname) : '');
      return \`<li class="offer-row\${o.paused ? ' is-paused' : ''}" data-id="\${o.id}">
        <div class="o-media">\${media(o)}<span class="o-state"><svg aria-hidden="true"><use href="#\${o.paused ? 'i-pause' : 'i-tv'}"/></svg>\${o.paused ? 'Paused' : 'On your TV'}</span></div>
        <div class="o-body">
          <h3>\${P.esc(o.title)}</h3>\${o.desc ? \`<p class="o-desc">\${P.esc(o.desc)}</p>\` : ''}
          <div class="o-meta"><span class="chip daily">\${P.esc(o.cta)}</span>\${u ? \`<a class="o-link" href="\${P.esc(u.href)}" target="_blank" rel="noreferrer"><svg aria-hidden="true"><use href="#i-link"/></svg>\${P.esc(o.link.replace(/^https?:\\/\\//, '').replace(/\\/$/, ''))}</a>\` : ''}
            \${o.ai ? \`<span class="o-ai"><svg aria-hidden="true"><use href="#i-spark"/></svg>\${o.img ? 'AI picture' : 'Waiting for the AI picture…'}</span>\` : '<span class="o-ai">Standard design.</span>'}</div>
          <p class="o-upd">Updated \${o.updated} · \${P.esc(o.by)}</p>
          <div class="o-actions">
            \${o.img ? \`<a class="btn btn-outline-navy btn-xs" href="\${F}/\${o.img}" download><svg class="ic" aria-hidden="true"><use href="#i-image"/></svg>Image</a>\` : ''}
            \${o.qr ? \`<a class="btn btn-outline-navy btn-xs" href="\${F}/\${o.qr}" download><svg class="ic" aria-hidden="true"><use href="#i-qr"/></svg>QR code</a>\` : (u ? \`<button class="btn btn-outline-navy btn-xs" type="button" data-act="qr"><svg class="ic" aria-hidden="true"><use href="#i-qr"/></svg>QR code</button>\` : '')}
            <button class="btn btn-quiet btn-xs" type="button" data-act="edit"><svg class="ic" aria-hidden="true"><use href="#i-edit"/></svg>Edit</button>
            <button class="btn btn-quiet btn-xs" type="button" data-act="pause"><svg class="ic" aria-hidden="true"><use href="#\${o.paused ? 'i-play' : 'i-pause'}"/></svg>\${o.paused ? 'Show on TV' : 'Pause'}</button>
            <button class="btn btn-quiet btn-xs btn-danger" type="button" data-act="delete"><svg class="ic" aria-hidden="true"><use href="#i-trash"/></svg>Delete</button>
          </div>
        </div>
        <div class="o-qr">\${qr}</div></li>\`;
    }).join('');
    renderTvOffer();
  }

  // the tall offer panel on the TV: live offers, one at a time
  function renderTvOffer() {
    const live = offers.filter(o => !o.paused);
    if (slide >= live.length) slide = 0;
    $('tv-poster').innerHTML = live.length ? media(live[slide]) : '';
    $('tv-dots').innerHTML = live.length > 1 ? live.map((_, i) => \`<i class="\${i === slide ? 'on' : ''}"></i>\`).join('') : '';
  }
  if (!P.calm) setInterval(() => { slide++; renderTvOffer(); }, 8000);

  $('offer-list').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = +b.closest('[data-id]').dataset.id, o = offers.find(x => x.id === id);
    if (b.dataset.act === 'pause') {
      o.paused = !o.paused; renderList();
      P.toast(o.paused ? "Offer paused. It's off your TV." : 'Offer is back on your TV');
    } else if (b.dataset.act === 'delete') {
      delId = id; $('del-dlg').showModal();
    } else if (b.dataset.act === 'edit') {
      editing = id;
      $('f-title').value = o.title; $('f-desc').value = o.desc; $('f-cta').value = o.cta; $('f-link').value = o.link;
      $('form-title').textContent = 'Edit offer'; $('cancel-edit').hidden = false; $('save-note').hidden = false;
      syncForm(); $('editor').scrollIntoView({behavior: P.calm ? 'auto' : 'smooth', block: 'start'}); $('f-title').focus({preventScroll: true});
    } else if (b.dataset.act === 'qr') {
      const u = normUrl(o.link), a = document.createElement('a');
      a.href = qrPng(u.href); a.download = \`offer-qr-\${u.hostname}.png\`; document.body.append(a); a.click(); a.remove();
    }
  });
  $('del-yes').addEventListener('click', () => {
    offers = offers.filter(o => o.id !== delId); $('del-dlg').close(); renderList(); P.toast('Offer deleted');
    if (editing === delId) resetForm();
  });

  // ---------- the offer form ----------
  const fields = ['f-title', 'f-desc', 'f-cta', 'f-link'].map($);
  function syncForm() {
    const [t, d, c, l] = fields.map(f => f.value);
    $('c-title').textContent = \`\${t.length}/60\`; $('c-desc').textContent = \`\${d.length}/200\`;
    const u = normUrl(l);
    $('c-link').textContent = u ? \`Scanning opens \${u.hostname}\` : '';
    $('link-err').hidden = !(l.trim() && !u && document.activeElement !== $('f-link'));
    document.querySelectorAll('#ideas button').forEach(b => b.setAttribute('aria-pressed', b.textContent === c.trim()));
    $('f-poster').innerHTML = t.trim() && c.trim() ? posterHtml({title: t.trim(), desc: d.trim(), cta: c.trim(), link: l}).replace(/^<div class="poster"[^>]*>|<\\/div>$/g, '')
      : '<div class="poster-empty">Add a title and a call to action to see the poster</div>';
    $('qr-slot').innerHTML = u ? qrSvg(u.href, 'QR code preview for ' + u.hostname) : '<svg class="ph" aria-hidden="true"><use href="#i-qr"/></svg>';
    $('qr-text').textContent = u ? \`Scanning opens \${u.href}\` : 'Appears when you add a link.';
    const label = !t.trim() ? 'Add a title' : !c.trim() ? 'Add a call to action' : !l.trim() ? 'Add the link the QR code opens'
      : !u ? 'Enter a web link (https://…)' : editing ? 'Save changes' : 'Create offer';
    $('save-label').textContent = label;
    $('save').disabled = !(t.trim() && c.trim() && u);
  }
  fields.forEach(f => f.addEventListener('input', syncForm));
  $('f-link').addEventListener('blur', syncForm);
  $('ideas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('f-cta').value = b.textContent; syncForm(); } });
  let quota = 20;
  $('std').addEventListener('click', () => {
    const on = $('std').getAttribute('aria-pressed') !== 'true';
    $('std').setAttribute('aria-pressed', on);
    $('ai-note').textContent = on ? 'Standard design.' : 'After you create the offer, TeeShot makes an AI picture for it (about a minute). Your TV shows this design until then.';
  });
  function resetForm() {
    editing = null; fields.forEach(f => f.value = '');
    $('form-title').textContent = 'New offer'; $('cancel-edit').hidden = true; $('save-note').hidden = true; syncForm();
  }
  $('cancel-edit').addEventListener('click', resetForm);
  $('save').addEventListener('click', () => {
    const u = normUrl($('f-link').value); if ($('save').disabled || !u) return;
    const ai = $('std').getAttribute('aria-pressed') !== 'true';
    const vals = {title: $('f-title').value.trim(), desc: $('f-desc').value.trim(), cta: $('f-cta').value.trim(),
      link: u.hostname + (u.pathname === '/' ? '' : u.pathname), updated: P.stamp(new Date()), by: 'Alex M', img: null, qr: null, ai};
    if (editing) { Object.assign(offers.find(o => o.id === editing), vals); P.toast('Offer updated'); }
    else {
      offers.unshift({id: nextId++, paused: false, ...vals});
      if (ai && quota > 0) { quota--; $('quota').textContent = \`\${quota} of 20 AI pictures left today\`; }
      P.toast(ai ? "Offer created. It's on your TV now, and its AI picture is on the way." : "Offer created. It's on your TV now.");
    }
    resetForm(); renderList();
  });

  // ---------- TV link ----------
  $('copy').addEventListener('click', async () => {
    const text = $('tv-link').textContent;
    try { await navigator.clipboard.writeText(text); P.toast('TV link copied'); }
    catch (e) { getSelection().selectAllChildren($('tv-link')); P.toast("Couldn't copy: select the link and copy it"); }
  });
  $('reset-yes').addEventListener('click', () => {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    $('tv-link').textContent = 'https://course-portal.example.com/display/' + Array.from({length: 24}, () => abc[Math.floor(Math.random() * abc.length)]).join('');
    $('reset-dlg').close(); P.toast('New TV link ready. Open it on your screens.');
  });

  // ---------- the TV screen: scale the 1920x1080 stage to its frame ----------
  const stage = $('tv-stage'), video = $('tv-video');
  const fit = () => { const fr = stage.parentElement; stage.style.transform = \`scale(\${fr.clientWidth / 1920})\`; };
  new ResizeObserver(fit).observe($('tv-home')); new ResizeObserver(fit).observe($('tv-away'));
  if (!P.calm) {
    video.play().catch(() => {});
    const tick = () => {
      if (video.duration) {
        $('tv-fill').style.width = (video.currentTime / video.duration * 100).toFixed(1) + '%';
        $('tv-next').textContent = \`Next shot in 0:\${String(Math.max(0, Math.ceil(video.duration - video.currentTime))).padStart(2, '0')}\`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  $('open-tv').addEventListener('click', () => { $('tv-away').append(stage); $('tv-full').showModal(); fit(); });
  $('tv-full').addEventListener('close', () => { if (document.fullscreenElement) document.exitFullscreen(); $('tv-home').append(stage); fit(); });
  $('fs').addEventListener('click', () => { const d = $('tv-full'); if (d.requestFullscreen) d.requestFullscreen().catch(() => {}); });

  syncForm(); renderList(); fit();
})();
`,
];
