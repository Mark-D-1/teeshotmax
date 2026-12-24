/* Auto-generated */
export const title = "Play · TeeShot.ai";
export const description = "";
export const bodyClass = "tp-play-body";
export const section = "mobile";
export const pageId = "play";
export const stylesheetHrefs = ["/shared/tp-play.css?v=11","/shared/teeshot-theme.css?v=13"] as const;
export const externalScripts = ["/shared/teeshot-theme.js?v=13"] as const;
export const inlineStyles: string[] = [

];
export const inlineScripts: string[] = [
  `/* TeeShot Pulse · Play: tap a game card to expand + select it, tap again to collapse + deselect.
   Hole in One expands to the Potential payout (400x entry) and the Entry stepper ($20-$2,500).
   The bottom total bar updates live. No dependencies. */
(function(){
  var GAMES=[
    {id:'hio',label:'Hole in One',code:'H1'},
    {id:'ctp',label:'Closest to Pin',code:'CTP',price:10},
    {id:'lp',label:'Longest Putt',code:'LP',price:10},
    {id:'ai',label:'AI Coaching',code:'AI',price:2}
  ];
  var MIN=20,MAX=2500,STEP=10,MULT=400;
  var cards={}, sel={}, entry=MIN;
  GAMES.forEach(function(g){cards[g.id]=document.querySelector('.game[aria-label="'+g.label+'"]');sel[g.id]=false;});
  if(!cards.hio) return;
  var bar=document.querySelector('.totalbar');
  if(!bar) return; /* course-sheet state has no total bar */
  var fmt=function(n){return '$'+n.toLocaleString('en-US');};

  function render(){
    var n=0,total=0,codes='';
    GAMES.forEach(function(g){
      var c=cards[g.id]; if(!c) return;
      var on=sel[g.id];
      c.classList.toggle('sel',on);
      c.setAttribute('aria-checked',on?'true':'false');
      c.setAttribute('aria-expanded',on?'true':'false');
      var gx=c.querySelector('.gx'); if(gx) gx.setAttribute('aria-hidden',on?'false':'true');
      if(on){n++;total+=(g.id==='hio'?entry:g.price);codes+='<span class="code" title="'+g.label+'">'+g.code+'</span>';}
    });
    var hio=cards.hio;
    var amt=hio.querySelector('.amt'); if(amt) amt.innerHTML='<i>$</i>'+entry.toLocaleString('en-US');
    var pay=hio.querySelector('.payout b'); if(pay) pay.textContent=fmt(entry*MULT);
    var dec=hio.querySelector('[data-step="-1"]'), inc=hio.querySelector('[data-step="1"]');
    if(dec) dec.disabled=entry<=MIN; if(inc) inc.disabled=entry>=MAX;

    var l=bar.querySelector('.l'), v=bar.querySelector('.v');
    l.textContent = n===0 ? 'No games selected' : (n+' game'+(n>1?'s':'')+' · total');
    v.className='v';
    v.innerHTML = '<span class="num">'+fmt(total)+'</span>' + (codes?'<span class="codes">'+codes+'</span>':'');
    var old=bar.querySelector('.btn');
    var btn;
    var under=n>0 && total<MIN;
    var warn=bar.querySelector('.tp-min-warn');
    if(!warn){warn=document.createElement('p');warn.className='tp-min-warn';warn.setAttribute('role','status');warn.textContent='$'+MIN+' minimum entry. Add games or raise your Hole-in-One amount so the total is at least $'+MIN+'.';bar.insertBefore(warn,bar.firstChild);}
    warn.hidden=!under;
    bar.classList.toggle('tp-under-min',under);
    if(n>0 && !under){
      btn=document.createElement('a'); btn.href=(document.body.dataset.section==='web'?'/web/':'/m/')+'checkout.html'; btn.className='btn btn-cta';
      btn.innerHTML='Enter Contest <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    }else{
      btn=document.createElement('span'); btn.className='btn'; btn.setAttribute('aria-disabled','true'); btn.style.cssText='width:auto;padding:0 22px';
      btn.textContent=under?'$'+MIN+' minimum':'Enter Contest';
    }
    btn.style.minWidth='168px';
    old.replaceWith(btn);
  }
  function toggle(id){ sel[id]=!sel[id]; render(); }

  GAMES.forEach(function(g){
    var c=cards[g.id]; if(!c) return;
    c.setAttribute('role','checkbox');
    c.addEventListener('click',function(e){
      if(e.target.closest('.entryrow')) return; /* stepper / entry field never toggles the card */
      toggle(g.id);
    });
    c.addEventListener('keydown',function(e){
      if(e.target!==c) return;
      if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle(g.id);}
    });
  });
  cards.hio.querySelectorAll('[data-step]').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      entry=Math.min(MAX,Math.max(MIN,entry+STEP*Number(b.getAttribute('data-step'))));
      render();
    });
  });
  /* start from the markup state (collapsed, nothing selected) */
  render();
})();
`,
  `
(() => {
  const drawer = document.getElementById('drawer');
  const btn = document.getElementById('open-menu');
  let lastFocus = null;
  const open = s => { lastFocus = document.activeElement; s.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = s => { s.classList.remove('open'); document.body.style.overflow = ''; if (s === drawer && btn) btn.setAttribute('aria-expanded','false'); };
  btn.addEventListener('click', () => { btn.setAttribute('aria-expanded','true'); open(drawer); });
  drawer.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => close(drawer)));
  const cs = document.getElementById('course-sheet');
  document.getElementById('open-course').addEventListener('click', () => open(cs));
  cs.querySelectorAll('[data-close-sheet]').forEach(b => b.addEventListener('click', () => close(cs)));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.sheet.open, .tp-sheet.open').forEach(close); });
})();
`,
];
