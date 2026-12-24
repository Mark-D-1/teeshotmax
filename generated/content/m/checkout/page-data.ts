/* Auto-generated */
export const title = "TeeShot.ai · Checkout";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "checkout";
export const stylesheetHrefs = ["/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [
  `
@font-face{font-family:"Archivo";font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/shared/fonts/Archivo-italic.woff2) format("woff2")}
@font-face{font-family:"Public Sans";font-style:normal;font-weight:100 900;font-display:swap;src:url(/shared/fonts/PublicSans-normal.woff2) format("woff2")}
:root{
  --pine:#0B2416; --pine-2:#12351F; --pine-3:#17402A; --pine-deep:#071A0F; --line:#24472F;
  --fairway:#0B6B2F; --turf:#FFE14D; --flag:#FFE14D; --err:#FF8A95;
  --white:#FFFFFF; --sage:#B5CBBC; --muted:#8FA897;
  --display:"Archivo","Arial Narrow",Impact,sans-serif;
  --body:"Public Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  --app:480px; --pad:16px; --head-h:60px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input,select{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
h1:focus,h2:focus{outline:0}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.chy{display:inline-flex;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;gap:8px;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head .logo{margin-right:auto}
.head img{height:22px;width:auto}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:8px var(--pad) 40px}
.back{display:flex;width:max-content;align-items:center;gap:4px;height:44px;margin-bottom:6px;padding:0 10px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage)}
.back svg{width:20px;height:20px}
h1.display{margin-top:12px;font-size:clamp(3rem,15vw,4rem)}
.where{margin:8px 0 0;color:var(--sage)}
.where b{color:var(--white)}

.card{margin-top:16px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.lbl-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 0}
.lbl-h h2{margin:0;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.lbl-h a{font-weight:800;font-size:.875rem;color:var(--white);text-decoration:underline;text-underline-offset:3px}

/* order */
.items{list-style:none;margin:0;padding:6px 16px 0}
.items li{display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.items img{width:48px;height:48px;border-radius:10px;object-fit:cover}
.items b{display:block;font-size:1rem;line-height:1.25}
.items small{display:block;color:var(--sage);font-size:.8125rem}
.items .p{font-weight:800;font-size:1rem}
.total{display:flex;align-items:baseline;justify-content:space-between;padding:12px 16px 16px}
.total span{font-weight:800;font-size:.875rem;letter-spacing:.12em;text-transform:uppercase;color:var(--sage)}
.total b{font-size:2.75rem;color:var(--white)}

/* express wallets */
.express{padding:16px}
.wallets{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wallet{display:flex;align-items:center;justify-content:center;gap:6px;height:50px;border-radius:10px;font-weight:700;font-size:1.0625rem}
.wallet.apple{background:#000;color:#fff;border:1.5px solid rgba(255,255,255,.25)}
.wallet.google{background:#fff;color:#1F1F1F}
.wallet svg{width:20px;height:20px}
.note{margin:10px 0 0;color:var(--muted);font-size:.8125rem;text-align:center}
.or{display:flex;align-items:center;gap:12px;margin:6px 16px 0;color:var(--sage);font-weight:800;font-size:.75rem;letter-spacing:.14em;text-transform:uppercase}
.or::before,.or::after{content:"";flex:1;height:1px;background:var(--line)}

/* card form (styled like Stripe's Payment Element with this site's colours) */
.form{padding:16px}
.field{display:block;margin-top:12px}
.field:first-child{margin-top:0}
.field .ft{display:block;margin:0 0 6px;font-weight:700;font-size:.875rem}
.box{position:relative;display:flex;align-items:center;height:52px;padding:0 12px 0 14px;border-radius:12px;background:var(--white);color:var(--pine);border:2px solid transparent}
.box:focus-within{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.box.bad{border-color:#FF5A6A}
.box input,.box select{flex:1;width:0;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--pine);font-weight:600;font-size:1.0625rem}
.box input::placeholder{color:#6F8A78;font-weight:500}
.box select{appearance:none;cursor:pointer}
.box .chev{width:16px;height:16px;color:#4E6656;pointer-events:none}
.brands{flex:none;display:flex;gap:3px;margin-left:6px}
.brands i{display:grid;place-items:center;height:20px;padding:0 4px;border-radius:4px;font:800 .5625rem/1 var(--body);font-style:normal;letter-spacing:.02em;border:1px solid #D5DBE8;color:#4E6656;background:#fff;transition:opacity .2s}
.brands i.dim{opacity:.25}
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.row2 > *,.field,.box{min-width:0}
.err{display:flex;align-items:center;gap:6px;margin:6px 2px 0;font-size:.8125rem;font-weight:600;color:var(--err)}
.err svg{flex:none;width:15px;height:15px}
.pay{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:58px;margin-top:18px;border-radius:12px;font-weight:800;font-size:1.125rem}
.pay svg{width:18px;height:18px}
.btn-red{background:var(--flag);color:var(--pine);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18)}
.pay[aria-busy="true"]{opacity:.8;pointer-events:none}
.spin{width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.secure{display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 0;color:var(--muted);font-size:.8125rem;text-align:center}
.secure svg{flex:none;width:15px;height:15px;color:var(--flag)}

/* paid */
.paid{margin-top:18px;padding:22px 16px 18px 26px;position:relative;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.paid::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.ok{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 7px rgba(255,225,77,.22);color:var(--pine)}
.ok svg{width:34px;height:34px}
.paid h2{margin-top:16px;font-size:3rem}
.paid > p{margin:10px 0 0;color:var(--sage)}
.paid .amt{display:flex;justify-content:space-between;margin-top:14px;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--line);font-weight:700}
.steps{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.steps li{display:flex;gap:12px;align-items:flex-start;font-weight:600}
.steps .n{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--fairway);font-weight:800;font-size:.875rem}
.links{display:grid;gap:8px;margin-top:18px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:12px;font-weight:800}
.btn svg{width:18px;height:18px}
.btn-line{border:1.5px solid rgba(255,255,255,.45)}

/* footer */
.foot{background:var(--pine-deep);color:var(--sage);padding:40px var(--pad) calc(32px + env(safe-area-inset-bottom))}
.foot .brand img{height:22px;width:auto}
.foot-grid{display:grid;grid-template-columns:1fr 1fr;gap:30px 20px;margin-top:28px}
.foot h4{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:0 0 14px}
.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.foot li a{display:block;padding:7px 0;font-size:.9375rem}
.foot-base{margin:30px 0 0;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);font-size:.8125rem}

/* drawer */
.sheet{position:fixed;inset:0;z-index:60;display:none}
.sheet.open{display:block}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.7)}
.drawer .panel{position:absolute;right:max(0px,calc((100vw - var(--app)) / 2));top:0;bottom:0;width:min(320px,86vw);background:var(--pine-2);padding:16px 20px;box-shadow:-20px 0 50px rgba(0,0,0,.5);overflow-y:auto}
.drawer .top{display:flex;justify-content:flex-end;margin-bottom:4px}
.who{display:flex;align-items:center;gap:12px;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.av{width:44px;height:44px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-weight:800;font-size:1.125rem}
.who small{display:block;color:var(--sage);font-size:.8125rem}
.drawer nav a{display:block;padding:14px 0;font-weight:600;font-size:1.0625rem;border-bottom:1px solid rgba(255,255,255,.07)}
.drawer nav a.out{color:var(--sage)}
.toast{position:fixed;z-index:80;left:50%;bottom:24px;transform:translate(-50%,20px);padding:12px 16px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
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
  $('exp').addEventListener('input', e => {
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
    $('pay-view').hidden = true; $('paid').hidden = false; $('paid-how').textContent = how;
    document.querySelector('.chy span:last-child').textContent = 'Done';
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

  /* menu */
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  $('drawer').querySelectorAll('[data-close]').forEach(x => x.addEventListener('click', () => close($('drawer'))));
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('drawer').classList.contains('open')) close($('drawer')); });
  $('open-menu').addEventListener('click', () => open($('drawer')));
})();
`,
];
