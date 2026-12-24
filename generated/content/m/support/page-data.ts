/* Auto-generated */
export const title = "TeeShot.ai · Support";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "support";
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
button,input,select,textarea{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}

/* broadcast label */
.chy{display:inline-flex;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;gap:8px;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head .logo{margin-right:auto}
.head img{height:22px;width:auto}
.head-play{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:9px;background:var(--flag);font-weight:800;font-size:.9375rem;box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.head-play svg{width:16px;height:16px}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:22px var(--pad) 44px}
h1.display{font-size:clamp(3rem,15vw,4rem)}
.sub{margin:10px 0 0;color:var(--sage)}

/* new ticket / your tickets switch */
.seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:20px;padding:4px;border-radius:12px;background:var(--pine-deep);border:1px solid var(--line)}
.seg button{display:flex;align-items:center;justify-content:center;gap:7px;height:42px;border-radius:9px;font-weight:800;font-size:.9375rem;color:var(--sage)}
.seg button[aria-selected="true"]{background:var(--white);color:var(--pine)}
.seg .n{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--turf);color:var(--pine);font-size:.75rem}

/* form */
.card{margin-top:14px;padding:18px 16px 20px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
fieldset{margin:0;padding:0;border:0;min-width:0}
.lbl{display:block;margin:0 0 8px;padding:0;font:800 .875rem/1.25 var(--body);color:var(--white)}
.lbl small{font-weight:600;font-size:.8125rem;color:var(--muted)}
.row{margin-top:20px}
.cat-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cat{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:86px;padding:12px;border-radius:12px;background:var(--pine);border:1.5px solid var(--line);font-weight:700;font-size:.875rem;line-height:1.25;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.cat input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.cat svg{width:22px;height:22px;color:var(--flag)}
.cat.on{background:var(--white);border-color:var(--white);color:var(--pine)}
.cat.on svg{color:var(--fairway)}
.cat.on::after{content:"";position:absolute;right:10px;top:10px;width:20px;height:20px;border-radius:50%;background:var(--fairway) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/14px no-repeat}
.cat:has(input:focus-visible){outline:3px solid var(--flag);outline-offset:2px}
.cats.bad .cat{border-color:rgba(255,90,106,.6)}
.inp{display:block;width:100%;height:52px;padding:0 14px;border-radius:12px;border:2px solid transparent;background:var(--white);color:var(--pine);font-weight:600;font-size:1rem;outline:0}
.inp::placeholder{color:#6F8A78;font-weight:500}
.inp:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.inp[aria-invalid="true"]{border-color:#FF5A6A}
textarea.inp{height:auto;min-height:136px;padding:12px 14px;line-height:1.45;resize:vertical}
.phone{display:flex;gap:8px}
.cc{position:relative;flex:none;display:flex;align-items:center;gap:6px;height:52px;padding:0 12px 0 14px;border-radius:12px;background:var(--white);color:var(--pine);font-weight:800}
.cc svg{width:14px;height:14px;color:#4E6656}
.cc select{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}
.cc:focus-within{box-shadow:0 0 0 3px var(--flag)}
.phone .inp{flex:1;min-width:0}
.hint{display:flex;justify-content:space-between;gap:10px;margin:6px 2px 0;font-size:.8125rem;color:var(--muted)}
.hint .ok{color:var(--flag);font-weight:700}
.err{display:flex;align-items:flex-start;gap:6px;margin:7px 2px 0;font-size:.875rem;font-weight:600;color:var(--err)}
.err svg{flex:none;width:16px;height:16px;margin-top:2px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 18px;border-radius:10px;font-weight:800;font-size:1.0625rem}
.btn svg{width:18px;height:18px}
.btn-red{background:var(--flag);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.btn-line{border:1.5px solid rgba(255,255,255,.45)}
.btn-block{display:flex;width:100%}
.submit{margin-top:22px}
.submit[aria-busy="true"]{opacity:.75;pointer-events:none}
.spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* submitted */
.done{position:relative;margin-top:14px;padding:22px 16px 18px 28px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden;outline:0}
.done::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.tnum{margin-top:14px;font-size:3.25rem;letter-spacing:.01em}
.done > p:not(.chy){margin:10px 0 0;color:var(--sage)}
.done .to{margin-top:12px;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.3);color:var(--white);font-size:.9375rem}
.done .to svg{flex:none;width:18px;height:18px;color:var(--flag)}
.done-act{display:grid;gap:8px;margin-top:18px}

/* tickets */
.list-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px}
.list-head p{margin:0;color:var(--sage);font-size:.9375rem}
.btn-sm{flex:none;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 13px;border-radius:9px;background:var(--flag);font-weight:800;font-size:.875rem;color:var(--pine)}
.btn-sm svg{width:15px;height:15px}
.tickets{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}
.tk{display:block;width:100%;padding:14px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line);text-align:left}
.tk-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tk-id{font:800 .8125rem/1 var(--body);letter-spacing:.08em;color:var(--sage)}
.tk-sub{display:block;margin-top:8px;font-weight:800;font-size:1.0625rem;line-height:1.3}
.tk-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px;color:var(--muted);font-size:.875rem}
.tk-meta svg{width:16px;height:16px;color:var(--sage)}
.tk.new{border-color:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.14)}
.pill{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;border-radius:6px;font:800 .6875rem/1 var(--body);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.pill i{width:6px;height:6px;border-radius:50%;background:currentColor}
.st-open{background:var(--turf);color:var(--pine)}
.st-progress{background:rgba(255,225,77,.16);color:var(--flag);box-shadow:inset 0 0 0 1px rgba(255,225,77,.45)}
.st-done{background:rgba(255,255,255,.08);color:var(--sage);box-shadow:inset 0 0 0 1px var(--line)}
.empty{margin-top:12px;padding:24px 16px;border-radius:16px;border:1.5px dashed var(--line);text-align:center;color:var(--sage)}
.empty b{display:block;color:var(--white);font-size:1.0625rem}
.empty p{margin:4px 0 14px;font-size:.9375rem}

/* ticket sheet */
.sheet{position:fixed;inset:0;z-index:60;display:none}
.sheet.open{display:block}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.7)}
.bpanel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(var(--app),100%);max-height:92svh;overflow-y:auto;background:var(--pine-2);border-radius:20px 20px 0 0;padding:10px var(--pad) calc(22px + env(safe-area-inset-bottom));box-shadow:0 -20px 50px rgba(0,0,0,.5)}
.grab{width:40px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 12px}
.ts-top{display:flex;align-items:center;gap:10px}
.ts-top .tk-id{margin-right:auto}
.bpanel h2{margin-top:14px;font-size:2.25rem}
.ts-meta{margin:8px 0 0;color:var(--muted);font-size:.875rem}
.ts-lbl{margin:20px 0 8px;font:800 .6875rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.msg{margin:0;padding:12px 14px;border-radius:14px 14px 14px 4px;background:var(--pine);border:1px solid var(--line);white-space:pre-wrap;overflow-wrap:anywhere}
.ts-note{display:flex;gap:10px;align-items:flex-start;margin:16px 0 0;padding:12px 14px;border-radius:12px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.3);font-size:.9375rem}
.ts-note svg{flex:none;width:20px;height:20px;color:var(--flag);margin-top:1px}
.ts-act{margin-top:16px}

/* footer */
.foot{background:var(--pine-deep);color:var(--sage);padding:40px var(--pad) calc(32px + env(safe-area-inset-bottom))}
.foot .brand img{height:22px;width:auto}
.foot-grid{display:grid;grid-template-columns:1fr 1fr;gap:30px 20px;margin-top:28px}
.foot h4{font:800 .6875rem/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--turf);margin:0 0 14px}
.foot ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.foot li a{display:block;padding:7px 0;font-size:.9375rem}
.foot-base{margin:30px 0 0;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);font-size:.8125rem}

/* drawer */
.drawer .panel{position:absolute;right:max(0px,calc((100vw - var(--app)) / 2));top:0;bottom:0;width:min(320px,86vw);background:var(--pine-2);padding:16px 20px;box-shadow:-20px 0 50px rgba(0,0,0,.5);overflow-y:auto}
.drawer .top{display:flex;justify-content:flex-end;margin-bottom:4px}
.who{display:flex;align-items:center;gap:12px;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.av{width:44px;height:44px;border-radius:50%;background:var(--fairway);display:grid;place-items:center;font-weight:800;font-size:1.125rem}
.who small{display:block;color:var(--sage);font-size:.8125rem}
.drawer nav a{display:block;padding:14px 0;font-weight:600;font-size:1.0625rem;border-bottom:1px solid rgba(255,255,255,.07)}
.drawer nav a[aria-current="page"]{color:var(--turf);font-weight:800}
.drawer nav a.out{color:var(--sage)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const CATS = {payment: 'Payment / billing issue', bet_contest: 'Contest or entry issue', shot_video: 'Shot or video not showing', account_login: 'Account or login help', course_device: 'Course or device issue', other: 'Other'};
  const STATUS = {open: ['Open', 'st-open'], in_progress: ['In progress', 'st-progress'], resolved: ['Resolved', 'st-done'], closed: ['Closed', 'st-done']};
  /* sample history for the placeholder player (the live page shows TKT-482910 the same way) */
  const tickets = [
    {id: 'TKT-482910', subject: 'Payout not received', cat: 'payment', status: 'open', updated: 'Updated 2h ago', body: 'I won Closest to the Pin at Glen Eagle on Nov 21 and the $250 is not in my account yet.'},
    {id: 'TKT-471305', subject: 'Can’t log in on my new phone', cat: 'account_login', status: 'resolved', updated: 'Oct 20, 2026', body: 'I switched phones and the login code is not arriving.'}
  ];
  const esc = s => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const pill = st => \`<span class="pill \${STATUS[st][1]}">\${st === 'open' ? '<i aria-hidden="true"></i>' : ''}\${STATUS[st][0]}</span>\`;

  /* tabs */
  const tabs = [$('t-new'), $('t-list')];
  const show = which => {
    tabs.forEach(t => { const on = t.id === which; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $(t.getAttribute('aria-controls')).hidden = !on; });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.id));
    t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + 1) % 2]; show(n.id); n.focus(); e.preventDefault(); } });
  });

  /* ticket list */
  let fresh = null;
  const render = () => {
    $('tickets').innerHTML = tickets.map((t, i) => \`<li><button class="tk\${t.id === fresh ? ' new' : ''}" type="button" data-i="\${i}">
      <span class="tk-top"><span class="tk-id">\${t.id}</span>\${pill(t.status)}</span>
      <span class="tk-sub">\${esc(t.subject)}</span>
      <span class="tk-meta"><span>\${esc(CATS[t.cat])} · \${t.updated}</span><svg aria-hidden="true"><use href="#i-right"/></svg></span></button></li>\`).join('');
    $('t-empty').hidden = tickets.length > 0;
    $('tcount').textContent = tickets.length;
    $('tcount').setAttribute('aria-label', tickets.length === 1 ? '1 ticket' : \`\${tickets.length} tickets\`);
  };
  render();

  /* sheets */
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); if (s.id === 'drawer') $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; if (s.id === 'drawer') $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); };
  document.querySelectorAll('.sheet').forEach(s => s.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(s))));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open').forEach(close); });
  $('open-menu').addEventListener('click', () => open($('drawer')));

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
  const startNew = () => { if ($('tsheet').classList.contains('open')) close($('tsheet')); resetForm(); show('t-new'); $('t-new').focus(); };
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
      $('form').hidden = true; $('done').hidden = false; $('done').focus();
      scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    }, 700);
  });
  $('view-list').addEventListener('click', () => { show('t-list'); $('t-list').focus(); });
  $('again').addEventListener('click', () => { resetForm(); $('t-new').focus(); });
})();
`,
];
