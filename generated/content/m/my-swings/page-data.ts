/* Auto-generated */
export const title = "My Swings · TeeShot.ai";
export const description = "";
export const bodyClass = "tp-play-body";
export const section = "mobile";
export const pageId = "my-swings";
export const stylesheetHrefs = ["/shared/tp-play.css?v=11","/shared/teeshot-theme.css?v=13","/shared/tp-myswings.css?v=11"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [

];
export const inlineScripts: string[] = [
  `
(() => {
  const drawer = document.getElementById('drawer');
  const btn = document.getElementById('open-menu');
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; if (s === drawer && btn) btn.setAttribute('aria-expanded','false'); };
  btn.addEventListener('click', () => { btn.setAttribute('aria-expanded','true'); open(drawer); });
  drawer.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(drawer)));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open, .tp-sheet.open').forEach(close); });
})();
`,
  `
(() => {
  const chips=[...document.querySelectorAll('.tp-play .chips .chip')];
  const items=[...document.querySelectorAll('.tp-play .item.sw')];
  const key=c=>c.childNodes[0].textContent.trim().toLowerCase();
  chips.forEach(c=>{ c.setAttribute('role','button'); c.setAttribute('tabindex','0');
    const run=()=>{ chips.forEach(x=>x.classList.toggle('on',x===c)); const k=key(c);
      items.forEach(it=>{ const txt=it.textContent.toLowerCase(); let show=true;
        if(k==='won') show=/won \\$/.test(txt); else if(k==='ai coach') show=/ai coach/.test(txt); else if(k.startsWith('closest')) show=/closest to pin/.test(txt);
        it.style.display=show?'':'none'; });
      document.querySelectorAll('.tp-play .month').forEach(m=>{ let n=m.nextElementSibling, any=false; while(n && !n.classList.contains('month')){ if(n.style.display!=='none') any=true; n=n.nextElementSibling; } m.style.display=any?'':'none'; });
    };
    c.addEventListener('click',run); c.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();run();} });
  });
})();
`,
];
