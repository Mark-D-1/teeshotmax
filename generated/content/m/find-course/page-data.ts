/* Auto-generated */
export const title = "TeeShot.ai · Find a Course";
export const description = "";
export const bodyClass = "";
export const section = "mobile";
export const pageId = "find-course";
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
  --app:480px; --pad:16px; --head-h:60px;
  --mow:none;
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--pine-deep);color:var(--white);font:400 1rem/1.5 var(--body);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
body::before{content:"";position:fixed;inset:0;background-image:var(--mow);opacity:.05;pointer-events:none}
img,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input{font:inherit;color:inherit}
button{background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid var(--flag);outline-offset:2px;border-radius:6px}
[hidden]{display:none!important}
.app{position:relative;max-width:var(--app);margin:0 auto;min-height:100svh;background:var(--pine);overflow-x:clip;box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 90px rgba(0,0,0,.55)}
.app::before{content:"";position:absolute;left:0;top:0;width:75%;height:300px;background-image:var(--mow);opacity:.08;-webkit-mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);mask-image:radial-gradient(110% 100% at 0 0,#000 20%,transparent 70%);pointer-events:none}
.display{font-family:var(--display);font-style:italic;font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.88;margin:0}
.red-word{color:var(--turf)}
.eyebrow{font:800 .6875rem/1.2 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--flag)}

/* header */
.head{position:sticky;top:0;z-index:20;height:var(--head-h);display:flex;align-items:center;gap:8px;padding:0 10px 0 var(--pad);background:var(--pine);box-shadow:0 1px 0 rgba(255,255,255,.08)}
.head .logo{margin-right:auto}
.head img{height:22px;width:auto}
.head-play{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:9px;background:var(--flag);font-weight:800;font-size:.9375rem;box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.head-play svg{width:16px;height:16px}
.icon-btn{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.1)}
.icon-btn svg{width:22px;height:22px}

main{position:relative;padding:20px var(--pad) 40px}
h1.display{font-size:clamp(3rem,15vw,4rem)}
.sub{margin:10px 0 0;color:var(--sage)}

/* search */
.search{display:flex;gap:8px;margin-top:20px}
.field{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:52px;padding:0 14px;border-radius:12px;background:var(--white);color:var(--pine)}
.field svg{flex:none;width:20px;height:20px;color:var(--muted)}
.field input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--pine);font-size:1rem;font-weight:600}
.field input::placeholder{color:#6F8A78;font-weight:500}
.field input::-webkit-search-cancel-button{-webkit-appearance:none}
.field:focus-within{box-shadow:0 0 0 3px var(--flag)}
.locate{flex:none;width:52px;height:52px;border-radius:12px;background:var(--pine-2);border:1.5px solid var(--line);display:grid;place-items:center}
.locate svg{width:22px;height:22px;color:var(--flag)}
.locate[aria-busy="true"] svg{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.status{min-height:0;margin:8px 2px 0;font-size:.875rem;color:var(--sage)}
.status:empty{margin:0}
.status.err{color:#FF8A95}
.chips{display:flex;gap:8px;margin-top:12px}
.chips button{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 14px;border-radius:999px;background:var(--pine-2);border:1.5px solid var(--line);font-weight:800;font-size:.875rem}
.chips button svg{width:16px;height:16px}
.chips button[aria-pressed="true"]{background:var(--white);border-color:var(--white);color:var(--pine)}

/* map */
.map{position:relative;margin-top:16px;aspect-ratio:2/1;border-radius:16px;overflow:hidden;background:#0E2A18;border:1px solid var(--line)}
.map > img{width:100%;height:100%;object-fit:cover}
.map::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 40px rgba(7,26,15,.7);pointer-events:none}
.pin{position:absolute;z-index:2;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center}
.pin svg{width:30px;height:40px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5))}
.pin::after{content:"";position:absolute;left:50%;bottom:-6px;width:14px;height:14px;margin-left:-7px;border-radius:50%;border:2px solid var(--turf);animation:pulse 2s ease-out infinite;z-index:-1}
@keyframes pulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(3.2);opacity:0}}
.pin-label{position:absolute;z-index:3;transform:translate(14px,-62px);display:flex;box-shadow:0 6px 16px rgba(0,0,0,.45);white-space:nowrap}
.pin-label span{display:flex;align-items:center;padding:5px 7px;font:800 .625rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.pin-label span:first-child{background:var(--fairway);gap:5px}
.pin-label span:first-child i{width:6px;height:6px;border-radius:50%;background:var(--white);animation:blink 1.4s steps(2,start) infinite}
@keyframes blink{to{opacity:.2}}
.pin-label span:last-child{background:var(--white);color:var(--pine);letter-spacing:.04em;text-transform:none;font-size:.75rem}
.you-dot{position:absolute;z-index:2;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:var(--flag);border:3px solid var(--white);box-shadow:0 0 0 6px rgba(255,225,77,.25);color:var(--pine)}
.legend{position:absolute;z-index:3;left:10px;bottom:10px;display:flex;align-items:center;gap:6px;padding:5px 9px;border-radius:999px;background:rgba(7,26,15,.82);font-size:.75rem;font-weight:700}
.legend i{width:9px;height:9px;border-radius:50%;background:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.3);color:var(--pine)}
.attrib{position:absolute;z-index:3;right:6px;bottom:4px;font-size:.5625rem;color:rgba(181,203,188,.75)}

/* results */
.count{margin:20px 0 10px;font:800 .75rem/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--sage);display:flex;align-items:center;gap:10px}
.count::after{content:"";flex:1;height:1px;background:var(--line)}
.list{display:grid;gap:10px}
.cc{border-radius:16px;background:var(--pine-2);border:1.5px solid var(--line);overflow:hidden}
.cc.sel{border-color:var(--turf);box-shadow:0 0 0 3px rgba(255,225,77,.14)}
.cc-main{display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:center;width:100%;padding:14px;text-align:left}
.cc-ic{width:46px;height:46px;border-radius:12px;background:var(--fairway);display:grid;place-items:center}
.cc-ic svg{width:24px;height:24px}
.cc-name{display:block;font-weight:800;font-size:1.0625rem;line-height:1.25}
.cc-meta{display:block;color:var(--sage);font-size:.875rem;margin-top:2px}
.cc-meta b{color:var(--white);font-weight:700}
.cc-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px}
.live{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 7px;border-radius:5px;background:var(--turf);font:800 .625rem/1 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--pine)}
.live i{width:6px;height:6px;border-radius:50%;background:var(--white)}
.hole{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:5px;background:var(--white);color:var(--pine);font:800 .625rem/1 var(--body);letter-spacing:.1em;text-transform:uppercase}
.cc-act{display:grid;grid-template-columns:1fr auto;gap:8px;padding:0 14px 14px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 18px;border-radius:10px;font-weight:800;font-size:1rem}
.btn svg{width:18px;height:18px}
.btn-red{background:var(--flag);box-shadow:inset 0 -3px 0 rgba(11,36,22,.18);color:var(--pine)}
.btn-line{border:1.5px solid rgba(255,255,255,.45)}
.empty{padding:22px 16px;border-radius:16px;border:1.5px dashed var(--line);text-align:center;color:var(--sage)}
.empty b{display:block;color:var(--white);font-size:1.0625rem}
.empty p{margin:4px 0 0;font-size:.9375rem}

/* notify */
.notify{position:relative;margin-top:24px;padding:20px 16px 18px 26px;border-radius:16px;background:var(--pine-2);border:1px solid var(--line);overflow:hidden}
.notify::before{content:"";position:absolute;left:0;top:0;bottom:0;width:10px;background:none}
.notify h2{font-size:2.25rem}
.notify p{margin:8px 0 0;color:var(--sage);font-size:.9375rem}
.nform{display:grid;gap:8px;margin-top:14px}
.nform .field{height:50px}
.nform .btn{width:100%}
.done{display:flex;gap:10px;align-items:flex-start;margin-top:14px;padding:12px 14px;border-radius:12px;background:rgba(255,225,77,.1);border:1px solid rgba(255,225,77,.35);font-size:.9375rem}
.done svg{flex:none;width:20px;height:20px;color:var(--flag);margin-top:2px}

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
.drawer nav a[aria-current="page"]{color:var(--turf);font-weight:800}
.drawer nav a.out{color:var(--sage)}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`,
];
export const inlineScripts: string[] = [
  `
(() => {
  const $ = id => document.getElementById(id);
  /* course catalog, same as the live page */
  const COURSE = {name: 'Glen Eagle Golf Club', lat: 43.8167, lng: -79.8767};
  /* map image bounds (Web Mercator), used to place the "you" dot */
  const MAP = {x0: 87, y0: 164, w: 640, h: 320, z: 8, tileX0: 70 * 256, tileY0: 92 * 256};
  const cards = [...document.querySelectorAll('.cc')];
  let filter = 'near', q = '';

  const apply = () => {
    let n = 0;
    cards.forEach(c => {
      const show = (!q || c.dataset.name.includes(q)) && (filter !== 'open' || c.dataset.live === '1');
      c.hidden = !show; if (show) n++;
    });
    $('empty').hidden = n > 0;
    $('count').textContent = n === 1 ? '1 course' : \`\${n} courses\`;
    if (!n && q) $('where').value = $('q').value.trim();
  };
  let t;
  $('q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = $('q').value.trim().toLowerCase(); apply(); }, 150); });
  $('search').addEventListener('submit', e => { e.preventDefault(); q = $('q').value.trim().toLowerCase(); apply(); $('q').blur(); });

  const setFilter = f => { filter = f; $('f-near').setAttribute('aria-pressed', f === 'near'); $('f-open').setAttribute('aria-pressed', f === 'open'); apply(); };
  $('f-open').addEventListener('click', () => setFilter('open'));
  $('f-near').addEventListener('click', () => { setFilter('near'); locate(); });

  /* location: distance is worked out on the phone; nothing is sent anywhere */
  const miles = (a, b, c, d) => { const R = 3958.8, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const project = (lat, lng) => { const s = 256 * 2 ** MAP.z, x = (lng + 180) / 360 * s, sl = Math.sin(lat * Math.PI / 180), y = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * Math.PI)) * s; return [(x - MAP.tileX0 - MAP.x0) / MAP.w, (y - MAP.tileY0 - MAP.y0) / MAP.h]; };
  const status = (msg, err) => { $('status').textContent = msg; $('status').classList.toggle('err', !!err); };
  function locate() {
    if (!navigator.geolocation) return status('We could not get your location. Try searching your city or zip instead.', true);
    $('locate').setAttribute('aria-busy', 'true'); status('Finding courses near you…');
    navigator.geolocation.getCurrentPosition(p => {
      $('locate').removeAttribute('aria-busy');
      const {latitude: la, longitude: lo} = p.coords, m = miles(la, lo, COURSE.lat, COURSE.lng);
      $('miles').innerHTML = \` · <b>\${m < 10 ? m.toFixed(1) : Math.round(m).toLocaleString('en-US')} mi away</b>\`;
      status(m < 60 ? 'Glen Eagle Golf Club is the closest live course.' : 'No live course near you yet. Ask us to text you when one opens.');
      const [px, py] = project(la, lo), dot = $('you-dot');
      if (px > 0.03 && px < 0.97 && py > 0.05 && py < 0.95) { dot.style.left = px * 100 + '%'; dot.style.top = py * 100 + '%'; dot.hidden = false; } else dot.hidden = true;
    }, () => { $('locate').removeAttribute('aria-busy'); status('We could not get your location. Try searching your city or zip instead.', true); }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 60000});
  }
  $('locate').addEventListener('click', () => { setFilter('near'); locate(); });
  cards.forEach(c => c.querySelector('.cc-main').addEventListener('click', () => { cards.forEach(x => x.classList.toggle('sel', x === c)); $('map').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'}); }));

  $('nform').addEventListener('submit', e => { e.preventDefault(); $('nform').hidden = true; $('done').hidden = false; });

  /* menu */
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; s.querySelector('[data-close].icon-btn').focus(); $('open-menu').setAttribute('aria-expanded', 'true'); };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; $('open-menu').setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); };
  $('drawer').querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close($('drawer'))));
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('drawer').classList.contains('open')) close($('drawer')); });
  $('open-menu').addEventListener('click', () => open($('drawer')));
})();
`,
];
