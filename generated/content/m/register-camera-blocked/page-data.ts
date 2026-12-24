/* Auto-generated */
export const title = "TeeShot.ai · Camera is turned off";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "register";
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
img,svg,video{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
h1:focus{outline:0}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.chy{display:inline-flex;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.chy > span{display:flex;align-items:center;gap:5px;font:800 .6875rem/1 var(--body);letter-spacing:.13em;text-transform:uppercase;padding:7px 9px}
.chy > span:first-child{background:var(--fairway);border-left:4px solid var(--flag)}
.chy > span:last-child{background:var(--white);color:var(--pine)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head img{height:22px;width:auto}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

/* hero band */
.hero{position:relative;padding:18px var(--pad) 20px;background:linear-gradient(180deg,var(--pine-2),var(--pine));border-bottom:1px solid var(--line);overflow:hidden}
.hero::before{content:"";position:absolute;right:0;top:0;width:65%;height:100%;background-image:var(--mow);opacity:.1;-webkit-mask-image:linear-gradient(90deg,transparent,#000 70%);mask-image:linear-gradient(90deg,transparent,#000 70%);pointer-events:none}
.back{position:relative;display:inline-flex;align-items:center;gap:4px;height:40px;margin:-6px 0 8px;padding:0 10px 0 0;font-weight:800;font-size:.9375rem;color:var(--sage)}
.back svg{width:20px;height:20px}
.hero h1{position:relative;margin-top:12px;font-size:clamp(2.75rem,13.5vw,3.75rem)}
.hero p.sub{position:relative;margin:10px 0 0;color:var(--sage)}
.done-badge{position:relative;display:grid;place-items:center;width:56px;height:56px;margin-bottom:12px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 6px rgba(255,225,77,.22);color:var(--pine)}
.done-badge svg{width:30px;height:30px}
.steps{position:relative;display:flex;align-items:center;gap:6px;margin:16px 0 0;padding:0;list-style:none}
.steps li{display:flex;align-items:center;gap:6px;font-weight:700;font-size:.8125rem;color:var(--muted);white-space:nowrap}
.steps li + li::before{content:"";width:14px;height:2px;border-radius:1px;background:var(--line)}
.steps .dot{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.1);font-size:.75rem;font-weight:800;color:var(--sage)}
.steps .dot svg{width:13px;height:13px}
.steps li.cur{color:var(--white)}
.steps li.cur .dot{background:var(--white);color:var(--pine)}
.steps li.done{color:var(--white)}
.steps li.done .dot{background:var(--turf);color:var(--pine)}
.steps li.done::before,.steps li.cur::before{background:var(--turf);color:var(--pine)}

main{position:relative;padding:18px var(--pad) 40px}
.card{padding:18px 16px;border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line)}
.lbl{display:block;margin:0 0 8px;font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}
.lbl-gap{margin-top:18px}
.phone{display:flex;gap:8px}
.cc{flex:none;display:flex;align-items:center;gap:7px;height:56px;padding:0 12px;border-radius:12px;background:var(--white);color:var(--pine);font-weight:800;font-size:1.0625rem}
.cc .chip{display:grid;place-items:center;height:24px;padding:0 6px;border-radius:5px;background:var(--pine);color:var(--white);font-size:.6875rem;letter-spacing:.06em}
.cc svg{width:14px;height:14px;color:#4E6656}
.inp{display:block;width:100%;min-width:0;height:56px;padding:0 14px;border-radius:12px;border:2px solid transparent;background:var(--white);color:var(--pine);font-weight:700;font-size:1.125rem;outline:0}
.inp::placeholder{color:#6F8A78;font-weight:500}
.inp:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.inp[aria-invalid="true"]{border-color:#FF5A6A}
.note{display:flex;align-items:center;gap:8px;margin:12px 2px 0;color:var(--sage);font-size:.875rem}
.note svg{flex:none;width:16px;height:16px;color:var(--flag)}
.err{display:flex;align-items:center;gap:6px;margin:8px 2px 0;font-size:.875rem;font-weight:600;color:var(--err)}
.err svg{flex:none;width:16px;height:16px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:56px;margin-top:16px;padding:0 18px;border-radius:12px;font-weight:800;font-size:1.0625rem}
.btn svg{width:18px;height:18px}
.btn-red{background:var(--flag);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.btn-red[aria-disabled="true"]{opacity:.45}
.btn-red[aria-busy="true"]{opacity:.75;pointer-events:none}
.btn-line{border:1.5px solid rgba(255,255,255,.45)}
.spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(11,36,22,.25);border-top-color:var(--pine);animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* code */
.sent{margin:0;color:var(--sage)}
.sent b{color:var(--white);white-space:nowrap}
.digits{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}
.digit{width:100%;height:68px;border-radius:14px;border:2px solid transparent;background:var(--white);color:var(--pine);text-align:center;font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;font-size:2.5rem;outline:0}
.digit::placeholder{color:#C2D6C8}
.digit:focus{border-color:var(--flag);box-shadow:0 0 0 3px rgba(255,225,77,.35)}
.digits.bad .digit{border-color:#FF5A6A}
.resend{margin:14px 0 0;text-align:center;color:var(--sage);font-size:.9375rem}
.resend button{font-weight:800;color:var(--white);text-decoration:underline;text-underline-offset:3px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.two div{padding:12px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--line)}
.two b{display:block;font-size:.9375rem}
.two span{display:block;color:var(--sage);font-size:.8125rem}

/* name */
.agree{display:flex;gap:12px;align-items:flex-start;width:100%;margin-top:16px;padding:12px;border-radius:12px;background:rgba(255,255,255,.05);border:1.5px solid var(--line);text-align:left;font-size:.9375rem;line-height:1.4;color:var(--sage)}
.agree .box{flex:none;display:grid;place-items:center;width:24px;height:24px;margin-top:1px;border-radius:6px;border:2px solid var(--sage)}
.agree .box svg{width:15px;height:15px;opacity:0}
.agree[aria-checked="true"]{border-color:var(--turf)}
.agree[aria-checked="true"] .box{background:var(--turf);border-color:var(--turf);color:var(--pine)}
.agree[aria-checked="true"] .box svg{opacity:1}
.agree a{color:var(--white);font-weight:700;text-decoration:underline;text-underline-offset:3px}

/* face intro */
.face-art{display:grid;place-items:center;width:112px;height:112px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle at 50% 40%,var(--pine-3),var(--pine));border:2px dashed var(--flag)}
.face-art svg{width:56px;height:56px;color:var(--white)}
.flist{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
.flist li{display:flex;align-items:center;gap:12px;font-weight:700}
.flist .n{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:var(--pine-3);border:1.5px solid var(--line);font-size:.875rem}
.tips{display:flex;gap:8px;margin-top:14px}
.tips span{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:7px;background:rgba(255,225,77,.12);color:var(--flag);font-weight:700;font-size:.8125rem}
.tips svg{width:14px;height:14px}

/* blocked */
.alert{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:12px;background:rgba(255,90,106,.1);border:1px solid rgba(255,90,106,.45)}
.alert svg{flex:none;width:24px;height:24px;color:var(--err)}
.alert b{display:block}
.alert span{color:var(--sage);font-size:.9375rem}
.howto{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.howto li{display:flex;align-items:center;gap:12px}
.howto .n{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:var(--fairway);font-weight:800;font-size:.875rem}

/* verified */
.rows{display:grid;gap:8px}
.row{display:flex;align-items:center;gap:12px;padding:14px;border-radius:14px;background:var(--pine-2);border:1.5px solid var(--line)}
.row .ic{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:10px;background:var(--pine-3);color:var(--flag)}
.row .ic svg{width:20px;height:20px}
.row b{display:block}
.row span.t{flex:1;min-width:0}
.row small{display:block;color:var(--sage);font-size:.875rem}
.row .ok{width:22px;height:22px;color:var(--turf)}

/* live camera */
.live{position:fixed;inset:0;z-index:50;display:flex;justify-content:center;background:#000}
.live-in{position:relative;width:100%;max-width:var(--app);height:100%;overflow:hidden;background:radial-gradient(120% 80% at 50% 40%,#14301F,#030A06)}
.live video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.silhouette{position:absolute;left:50%;top:40%;width:58%;transform:translate(-50%,-50%);color:rgba(255,255,255,.12)}
.live-top{position:absolute;left:0;right:0;top:0;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:calc(10px + env(safe-area-inset-top)) 10px 10px;background:linear-gradient(180deg,rgba(0,0,0,.6),transparent)}
.live-top b{font-size:.9375rem}
.round{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center}
.round svg{width:20px;height:20px}
.round[aria-pressed="true"]{background:var(--white);color:var(--pine)}
.mask{position:absolute;inset:0;z-index:2;pointer-events:none}
.mask svg{width:100%;height:100%}
.live-text{position:absolute;left:0;right:0;bottom:calc(150px + env(safe-area-inset-bottom));z-index:3;padding:0 20px;text-align:center;font-size:clamp(1.75rem,8.4vw,2.25rem)}
.live-text span{color:var(--turf)}
.poses{position:absolute;left:0;right:0;bottom:calc(84px + env(safe-area-inset-bottom));z-index:3;display:flex;justify-content:center;gap:8px}
.poses span{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.12);font-weight:800;font-size:.875rem;color:var(--sage)}
.poses span.cur{background:var(--white);color:var(--pine)}
.poses span.done{background:var(--fairway);color:var(--white)}
.hold{position:absolute;left:0;right:0;bottom:calc(40px + env(safe-area-inset-bottom));z-index:3;margin:0;text-align:center;color:var(--sage);font-size:.9375rem}
.cam-note{position:absolute;left:16px;right:16px;top:calc(70px + env(safe-area-inset-top));z-index:3;margin:0;text-align:center;font-size:.8125rem;color:var(--sage)}

/* toast */
.toast{position:fixed;z-index:80;left:50%;bottom:24px;transform:translate(-50%,20px);padding:12px 16px;border-radius:10px;background:var(--white);color:var(--pine);font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.toast.on{opacity:1;transform:translate(-50%,0)}

/* drawer */
.sheet{position:fixed;inset:0;z-index:60;display:none}
.sheet.open{display:block}
.scrim{position:absolute;inset:0;background:rgba(7,26,15,.7)}
.drawer .panel{position:absolute;right:max(0px,calc((100vw - var(--app)) / 2));top:0;bottom:0;width:min(320px,86vw);background:var(--pine-2);padding:16px 20px;box-shadow:-20px 0 50px rgba(0,0,0,.5);overflow-y:auto}
.drawer .top{display:flex;justify-content:flex-end;margin-bottom:4px}
.who{display:flex;align-items:center;gap:12px;padding:6px 0 18px;border-bottom:1px solid var(--line)}
.av{width:44px;height:44px;border-radius:50%;background:var(--pine-3);border:1.5px solid var(--line);display:grid;place-items:center;font-weight:800;font-size:1.125rem}
.who small{display:block;color:var(--sage);font-size:.8125rem}
.drawer nav a{display:block;padding:14px 0;font-weight:600;font-size:1.0625rem;border-bottom:1px solid rgba(255,255,255,.07)}
.drawer nav a[aria-current="page"]{color:var(--turf);font-weight:800}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      return \`<li class="\${st}"\${st === 'cur' ? ' aria-current="step"' : ''}><span class="dot">\${st === 'done' ? '<svg aria-hidden="true"><use href="#i-tick"/></svg><span class="sr">' : ''}\${st === 'done' ? '</span>' : i + 1}</span>\${l}</li>\`;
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

  /* 3 name */
  const agreeErr = on => $('agree-err').hidden = !on;
  $('agree').addEventListener('click', e => {
    if (e.target.closest('[data-stop]')) { e.preventDefault(); toast('Terms and Privacy open here.'); return; }
    const on = $('agree').getAttribute('aria-checked') !== 'true'; $('agree').setAttribute('aria-checked', on); if (on) agreeErr(false);
  });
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
    if ($('agree').getAttribute('aria-checked') !== 'true') { agreeErr(true); bad.push($('agree')); }
    if (bad.length) { bad[0].focus(); return; }
    show('face');
  });

  /* 4 face check: the camera stays on this phone; nothing is recorded or sent */
  let stream = null, poseTimer = null, lastFocus = null;
  const POSES = [['Look straight at the', 'camera'], ['Turn slowly to your', 'left'], ['Turn slowly to your', 'right']];
  const stopCam = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; $('cam').srcObject = null; clearInterval(poseTimer); };
  const closeLive = () => { stopCam(); $('live').hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  const runPoses = loop => {
    let pose = 0, t = 0; const STEP = 26; // ticks of 100 ms per pose
    const paint = () => {
      $('live-title').textContent = \`Face check · Step \${pose + 1} of 3\`;
      $('live-text').innerHTML = \`\${POSES[pose][0]} <span>\${POSES[pose][1]}</span>\`;
      [...$('poses').children].forEach((p, i) => { p.className = i < pose ? 'done' : i === pose ? 'cur' : ''; p.textContent = (i < pose ? '✓ ' : '') + ['Center', 'Left', 'Right'][i]; });
      $('arc').setAttribute('stroke-dasharray', \`\${Math.min(100, t / STEP * 100).toFixed(1)} 100\`);
    };
    paint();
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
  $('flash').addEventListener('click', () => { const on = $('flash').getAttribute('aria-pressed') !== 'true'; $('flash').setAttribute('aria-pressed', on); $('flash').setAttribute('aria-label', on ? 'Turn off flash' : 'Turn on flash'); $('live').querySelector('.live-in').style.background = on ? '#fff' : ''; });

  /* menu */
  let menuFocus = null;
  const open = s => { menuFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; $('open-menu').setAttribute('aria-expanded', 'false'); if (menuFocus) menuFocus.focus(); };
  $('drawer').querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close($('drawer'))));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if ($('drawer').classList.contains('open')) close($('drawer'));
    else if (!$('live').hidden) { closeLive(); show('face'); }
  });
  $('open-menu').addEventListener('click', () => open($('drawer')));
  /* open any screen straight from the address: #code #name #face #camera #blocked #verified (sample number and name) */
  const fromHash = () => {
    const h = location.hash.slice(1) || document.body.dataset.start || ''; if (!h) return;
    if (!$('ph').value) { $('ph').value = '(555) 000-0000'; }
    $('sent-to').textContent = fullPhone(); $('v-phone').textContent = fullPhone();
    if ((h === 'verified' || h === 'camera') && !$('pname').value) $('pname').value = 'Alex M';
    if (!$('live').hidden) closeLive();
    if (h === 'camera') { show('face', false); $('sil').hidden = false; $('cam-note').hidden = false; openLive(true); return; }
    if (COPY[h]) { show(h, false); if (h === 'code') startTimer(); }
  };
  addEventListener('hashchange', fromHash);
  show('mobile', false); fromHash();
})();
`,
];
