/* Auto-generated */
export const title = "Shots gallery · Course Portal · TeeShot.ai";
export const description = "Shots, revenue and support for TeeShot partner golf courses.";
export const bodyClass = "";
export const section = "portal";
export const pageId = "portal-gallery";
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

/* ---------- shots gallery ---------- */
.toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;padding:16px 18px}
.toolbar .input-icon{flex:1 1 220px;min-width:200px;max-width:320px}
.toolbar .select{width:auto;min-width:140px}
.dates{display:flex;align-items:center;gap:10px}
.dates .input{width:auto;min-height:44px}
.dates span{font-size:.875rem;color:var(--ink-muted)}
.count{margin-left:auto;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:1.75rem;line-height:1;text-transform:uppercase;white-space:nowrap}
.shot-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(196px,1fr));gap:18px}
.shot{position:relative;display:block;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:var(--pine-3);color:var(--white);text-align:left;box-shadow:0 1px 0 var(--mist-2),0 14px 30px rgba(11,36,22,.14);isolation:isolate}
.shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .35s ease}
.shot::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(7,26,15,.35) 0,transparent 26%,transparent 46%,rgba(7,26,15,.94) 100%)}
.shot:hover img,.shot:focus-visible img{transform:scale(1.045)}
.shot:focus-visible{outline:3px solid var(--flag);outline-offset:3px}
.badge{position:absolute;z-index:2;left:12px;top:12px;display:inline-flex;align-items:center;gap:6px;padding:6px 9px;background:var(--fairway);border-left:3px solid var(--flag);font:800 .6875rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase;box-shadow:0 6px 14px rgba(0,0,0,.3)}
.badge svg{width:12px;height:12px}
.play{position:absolute;z-index:2;left:50%;top:42%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;display:grid;place-items:center;background:var(--flag);color:var(--pine);opacity:0;transform:scale(.85);transition:opacity .2s,transform .2s;box-shadow:0 10px 24px rgba(0,0,0,.35)}
.play svg{width:20px;height:20px;margin-left:3px}
.shot:hover .play,.shot:focus-visible .play{opacity:1;transform:none}
.shot-bottom{position:absolute;z-index:2;left:0;right:0;bottom:0;display:grid;gap:5px;padding:14px}
.shot-bottom strong{font-weight:800;font-size:1rem;line-height:1.2}
.shot-line{display:flex;flex-wrap:wrap;align-items:center;gap:4px 7px;font-size:.8125rem;color:var(--sage)}
.shot-line .res{color:var(--white);font-weight:800}
.shot-line .dot{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.7}
.gdots{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}
.g{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:999px;background:rgba(255,255,255,.14);font:700 .6875rem/1 var(--body)}
.g i{width:7px;height:7px;border-radius:50%;background:var(--turf)}
.g.Putt i{background:var(--flag)}
.g.Target i{background:var(--white)}
.more{display:flex;justify-content:center;padding-top:8px}
/* viewer */
dialog.viewer{width:min(1100px,calc(100vw - 32px))}
.viewer-in{display:grid;grid-template-columns:minmax(0,1fr) 340px;min-height:0;flex:1}
.viewer-media{position:relative;display:grid;place-items:center;min-height:0;background:var(--pine-deep);padding:18px}
.viewer-media img{max-width:100%;max-height:calc(100dvh - 120px);border-radius:10px;object-fit:contain}
.viewer-media .badge{left:30px;top:30px}
.viewer-info{display:flex;flex-direction:column;gap:18px;padding:22px 24px;overflow-y:auto}
.viewer-info .top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.viewer-info .num{font-size:.8125rem;font-weight:700;color:var(--ink-muted)}
.viewer-info h2{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:3rem;line-height:.9;text-transform:uppercase}
.facts{display:grid;gap:0;margin:0;border-top:1px solid var(--mist-2)}
.facts div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--mist-2)}
.facts dt{font:800 .75rem/1.4 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-muted)}
.facts dd{margin:0;font-weight:700;text-align:right}
.result-hero{padding:16px 18px;border-radius:12px;background:var(--pine);color:var(--white)}
.result-hero small{display:block;font:800 .6875rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--turf)}
.result-hero b{display:block;margin-top:8px;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.25rem;line-height:1;color:var(--flag);text-transform:uppercase}
.viewer-nav{display:flex;gap:10px;margin-top:auto}
.viewer-nav .btn{flex:1}
@media (max-width:1100px){
  .count{margin-left:0}
}
@media (max-width:900px){
  .viewer-in{grid-template-columns:minmax(0,1fr)}
  .viewer-media img{max-height:52dvh}
}
@media (max-width:560px){
  .shot-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .toolbar .input-icon,.toolbar .select{flex:1 1 100%;max-width:none}
  .dates{flex:1 1 100%}
  .dates .input{flex:1;min-width:0}
  .shot-bottom{padding:10px}
  .badge{left:8px;top:8px}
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

const DATA = {"shots":[{"img":"shot-cam-1.jpg","cinematic":false,"name":"S Lee","hole":5,"result":"22.4 ft","when":"Tue","date":"2026-12-08","games":["Daily"]},{"img":"shot-reel-09.jpg","cinematic":true,"name":"R Patel","hole":5,"result":"In play","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-01.jpg","cinematic":true,"name":"R Patel","hole":5,"result":"In play","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-02.jpg","cinematic":true,"name":"R Patel","hole":5,"result":"22.4 ft","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-08.jpg","cinematic":true,"name":"S Lee","hole":5,"result":"24.5 ft","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-03.jpg","cinematic":true,"name":"R Patel","hole":5,"result":"In play","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-11.jpg","cinematic":true,"name":"S Lee","hole":5,"result":"In play","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-13.jpg","cinematic":true,"name":"J Park","hole":5,"result":"In play","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-cam-2.jpg","cinematic":false,"name":"S Lee","hole":5,"result":"52.0 ft","when":"Dec 4","date":"2026-12-04","games":["Daily","Putt"]},{"img":"shot-cam-3.jpg","cinematic":false,"name":"S Lee","hole":5,"result":"15.2 ft","when":"Dec 4","date":"2026-12-04","games":["Daily","Putt"]},{"img":"shot-cam-4.jpg","cinematic":false,"name":"S Lee","hole":5,"result":"30.3 ft","when":"Dec 4","date":"2026-12-04","games":["Daily","Putt"]},{"img":"shot-cam-5.jpg","cinematic":false,"name":"S Lee","hole":5,"result":"31.7 ft","when":"Dec 4","date":"2026-12-04","games":["Daily","Putt"]},{"img":"shot-reel-12.jpg","cinematic":true,"name":"S Lee","hole":5,"result":"25.8 ft","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-06.jpg","cinematic":true,"name":"S Lee","hole":5,"result":"45.6 ft","when":"Dec 4","date":"2026-12-04","games":["Daily"]},{"img":"shot-reel-04.jpg","cinematic":true,"name":"D Kim","hole":5,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-05.jpg","cinematic":true,"name":"T Nguyen","hole":5,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-15.jpg","cinematic":true,"name":"R Patel","hole":5,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-07.jpg","cinematic":true,"name":"M Chen","hole":5,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-14.jpg","cinematic":true,"name":"A Singh","hole":19,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily","Target"]},{"img":"shot-reel-10.jpg","cinematic":true,"name":"M Chen","hole":19,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily","Target"]},{"img":"shot-reel-17.jpg","cinematic":true,"name":"T Nguyen","hole":19,"result":"17.2 ft","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-19.jpg","cinematic":true,"name":"T Nguyen","hole":19,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-16.jpg","cinematic":true,"name":"R Patel","hole":19,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily"]},{"img":"shot-reel-18.jpg","cinematic":true,"name":"S Lee","hole":19,"result":"In play","when":"Nov 22","date":"2026-11-22","games":["Daily","Target"]}]};
(() => {
  const F = '/media', $ = id => document.getElementById(id);
  const shots = DATA.shots, TOTAL = 204;   // the course has 204 published shots; this preview holds the latest 24
  const GAME_CHIP = {Daily: ['daily', 'Daily contest'], Putt: ['longest_putt', 'Longest putt'], Target: ['target', 'Target game'], HIO: ['hole_in_one', 'Hole in One']};
  let game = '', view = [], cur = 0;

  const card = (s, i) => \`<button class="shot" type="button" data-i="\${i}" aria-label="Open \${P.esc(s.name)}">
    <img src="\${F}/\${s.img}" alt="" loading="lazy">
    \${s.cinematic ? '<span class="badge"><svg aria-hidden="true"><use href="#i-spark"/></svg>Cinematic</span>' : ''}
    <span class="play" aria-hidden="true"><svg><use href="#i-play"/></svg></span>
    <span class="shot-bottom"><strong>\${P.esc(s.name)}</strong>
      <span class="shot-line"><span>Hole \${s.hole}</span><i class="dot"></i><span class="res">\${s.result}</span><i class="dot"></i><span>\${s.when}</span></span>
      <span class="gdots">\${s.games.map(g => \`<span class="g \${g}"><i></i>\${g}</span>\`).join('')}</span></span></button>\`;

  function render() {
    const q = $('q').value.trim().toLowerCase(), hole = $('hole').value, from = $('from').value, to = $('to').value;
    const filtered = !!(q || hole || game || from || to);
    view = shots.filter(s => (!q || s.name.toLowerCase().includes(q)) && (!hole || s.hole === +hole)
      && (!game || s.games.includes(game)) && (!from || s.date >= from) && (!to || s.date <= to));
    $('grid').innerHTML = view.map((s, i) => card(s, i)).join('');
    const n = filtered ? view.length : TOTAL;
    $('count').textContent = \`\${n} \${n === 1 ? 'shot' : 'shots'}\`;
    $('none').hidden = !!view.length; $('grid').hidden = !view.length;
    $('more').hidden = filtered;
  }

  function open(i) {
    cur = (i + view.length) % view.length;
    const s = view[cur];
    $('v-media').innerHTML = \`<img src="\${F}/\${s.img}" alt="\${s.cinematic ? 'Cinematic reel' : 'Camera view'} of the shot by \${P.esc(s.name)} on hole \${s.hole}">\`
      + (s.cinematic ? '<span class="badge"><svg aria-hidden="true"><use href="#i-spark"/></svg>Cinematic reel</span>' : '');
    $('v-num').textContent = \`Shot \${cur + 1} of \${view.length}\`;
    $('v-name').textContent = s.name;
    $('v-result').textContent = /ft$/.test(s.result) ? \`\${s.result} from the pin\` : s.result;
    $('v-player').textContent = s.name;
    $('v-hole').textContent = \`Hole \${s.hole}\`;
    $('v-when').textContent = s.when;
    $('v-games').innerHTML = s.games.map(g => \`<span class="chip \${GAME_CHIP[g][0]}">\${GAME_CHIP[g][1]}</span>\`).join('');
    $('prev').disabled = $('next').disabled = view.length < 2;
    if (!$('viewer').open) $('viewer').showModal();
  }

  $('grid').addEventListener('click', e => { const b = e.target.closest('.shot'); if (b) open(+b.dataset.i); });
  $('prev').addEventListener('click', () => open(cur - 1));
  $('next').addEventListener('click', () => open(cur + 1));
  $('viewer').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); open(cur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); open(cur + 1); }
  });
  $('viewer').addEventListener('close', () => { const b = $('grid').querySelector(\`[data-i="\${cur}"]\`); if (b) b.focus(); });

  P.seg($('game'), v => { game = v; render(); });
  ['q', 'hole', 'from', 'to'].forEach(id => $(id).addEventListener(id === 'q' ? 'input' : 'change', render));
  $('clear').addEventListener('click', () => {
    $('q').value = $('hole').value = $('from').value = $('to').value = ''; game = '';
    document.querySelectorAll('#game button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === ''));
    render(); $('q').focus();
  });
  $('more-btn').addEventListener('click', () => P.toast(\`This preview holds the latest \${shots.length} of \${TOTAL} shots.\`));
  render();
})();
`,
];
