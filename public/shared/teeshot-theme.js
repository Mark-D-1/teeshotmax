(() => {
  const KEY = 'teeshot-theme';
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const LOGO_DARK = '/media/logo-original-dark.png';
  const LOGO_LIGHT = '/media/logo-original-light.png';

  const getInitial = () => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    // Default to Day (light) mode unless the user picked a theme.
    return 'light';
  };

  const swapLogos = (theme) => {
    document.querySelectorAll('img').forEach((img) => {
      const src = img.getAttribute('src') || '';
      if (!src.includes('logo-original-')) return;
      if (img.classList.contains('logo-light') || img.classList.contains('logo-dark')) return; // paired logos handled by CSS
      if (img.closest('.foot, .site-foot') && !img.closest('.side')) {
        // v7: Day mode footer is light now, so use the light-background logo there
        img.setAttribute('src', theme === 'light' ? LOGO_LIGHT : LOGO_DARK);
        return;
      }
      if (img.closest('.tv-stage, .hero, .banner, .story, .side, .side-brand')) {
        img.setAttribute('src', LOGO_DARK);
        return;
      }
      img.setAttribute('src', theme === 'light' ? LOGO_LIGHT : LOGO_DARK);
    });
  };

  const updateToggleButtons = (theme) => {
    document.querySelectorAll('.ts-theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  };

  const syncThemeColor = (theme) => {
    const color = theme === 'light' ? '#F4F7F5' : '#071A0F';
    let metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!metas.length) {
      const m = document.createElement('meta');
      m.setAttribute('name', 'theme-color');
      document.head.appendChild(m);
      metas = [m];
    }
    metas.forEach((m) => { m.removeAttribute('media'); m.setAttribute('content', color); });
  };

  const applyTheme = (theme, persist) => {
    document.documentElement.dataset.theme = theme;
    syncThemeColor(theme);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch {}
    }
    swapLogos(theme);
    updateToggleButtons(theme);
  };

  const makeToggle = () => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ts-theme-toggle';
    btn.innerHTML =
      '<span class="ts-ico ts-ico-sun" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
        '</svg>' +
      '</span>' +
      '<span class="ts-ico ts-ico-moon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
        '</svg>' +
      '</span>';
    btn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      applyTheme(cur === 'light' ? 'dark' : 'light', true);
    });
    return btn;
  };

  const mountToggles = () => {
    // mobile has its theme switch inside the menu (components/mobile/mobile-nav.tsx)
    if (/^\/m(\/|$)/.test(location.pathname)) return;
    document.querySelectorAll('footer.foot, footer.site-foot').forEach((foot) => {
      if (foot.querySelector('.ts-theme-toggle')) return;
      const wrap = document.createElement('div');
      wrap.className = 'ts-foot-toggle-wrap';
      wrap.appendChild(makeToggle());
      const container = foot.querySelector('.wrap') || foot;
      container.appendChild(wrap);
    });

    // Side menu drawer: logo + Day/Night toggle + close at the top
    document.querySelectorAll('#drawer .drawer-panel, #drawer .panel').forEach((panel) => {
      let top = panel.querySelector('.drawer-top, .top');
      if (!top) {
        top = document.createElement('div');
        top.className = 'top';
        panel.insertBefore(top, panel.firstChild);
      }
      if (!top.querySelector('img') && !top.querySelector('.ts-drawer-logo')) {
        const a = document.createElement('a');
        a.className = 'ts-drawer-logo';
        a.href = document.body.dataset.section === 'web' ? '/web/' : '/m/';
        a.setAttribute('aria-label', 'TeeShot.ai home');
        a.innerHTML = '<img class="logo-light" src="' + LOGO_LIGHT + '" alt="TeeShot.ai"><img class="logo-dark" src="' + LOGO_DARK + '" alt="" aria-hidden="true">';
        top.insertBefore(a, top.firstChild);
      }
      if (!top.querySelector('.ts-theme-toggle')) {
        const closeBtn = top.querySelector('[data-close]');
        const t = makeToggle();
        if (closeBtn) top.insertBefore(t, closeBtn);
        else top.appendChild(t);
      }
      if (!panel.querySelector('.ts-drawer-foot')) {
        const f = document.createElement('p');
        f.className = 'ts-drawer-foot';
        f.textContent = '© 2026 TeeShot.ai · Players must be 16+';
        panel.appendChild(f);
      }
    });

    const headActions = document.querySelector('.site-head .head-actions');
    if (headActions && !headActions.querySelector('.ts-theme-toggle')) {
      headActions.insertBefore(makeToggle(), headActions.firstChild);
    }
    const topbar = document.querySelector('header.topbar');
    if (topbar && !topbar.querySelector('.ts-theme-toggle')) {
      const userEl = topbar.querySelector('.top-user');
      const t = makeToggle();
      if (userEl) topbar.insertBefore(t, userEl);
      else topbar.appendChild(t);
    }
  };

  const maybeFilterWins = () => {
    const params = new URLSearchParams(location.search);
    if (params.get('filter') === 'won') {
      const wonBtn = [...document.querySelectorAll('button, [role="tab"], .tp-play .chips .chip, .chips .chip')].find(
        (b) => /\bwon\b|\bwins\b/i.test((b.textContent || '').trim())
      );
      if (wonBtn) wonBtn.click();
    }
  };

  if (mq.addEventListener) {
    mq.addEventListener('change', (e) => {
      try { if (localStorage.getItem(KEY)) return; } catch {}
      // No saved choice: stay on the Day default instead of following the OS.
      applyTheme('light', false);
    });
  }
  window.addEventListener('storage', (e) => {
    if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) applyTheme(e.newValue, false);
  });


  /* ===== v7: one constant right-side menu (the Home menu) on every /m/ and /web/ page ===== */
  const X_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>';
  const unifyDrawer = () => {
    if (document.documentElement.dataset.teeshotNext === '1') return;
    const sec = document.body.dataset.section;
    if (sec !== 'mobile' && sec !== 'web') return;
    const drawer = document.getElementById('drawer');
    if (!drawer) return;
    const panel = drawer.querySelector('.drawer-panel, .panel');
    if (!panel || panel.dataset.tsUnified) return;
    panel.dataset.tsUnified = '1';
    const base = sec === 'web' ? '/web/' : '/m/';
    const page = (document.body.dataset.page || '').toLowerCase();
    const path = location.pathname;
    const items = [
      ['Play', 'play.html', ['play']],
      ['My Swings', 'my-swings.html', ['my-swings', 'myswings']],
      ['My Wins', 'my-wins.html', ['my-wins', 'mywins']],
      ['How to play', 'how-to-play.html', ['how-to-play', 'howtoplay']],
      ['Find a Course', 'find-course.html', ['find-course', 'findcourse']],
      ['Leaderboard', 'leaderboard.html', ['leaderboard']],
    ];
    if (sec === 'web') items.push(['AI Coaching', 'coaching.html', ['coaching']], ['For Golf Courses', 'for-courses.html', ['for-courses', 'forcourses']]);
    items.push(['Support', 'support.html', ['support']]);
    const file = path.split('/').pop() || '';
    const wins = /my-wins/.test(file);
    const nav = items.map(([label, href, keys]) => {
      let cur = false;
      if (label === 'My Wins') cur = wins;
      else if (label === 'My Swings') cur = !wins && (keys.includes(page) || /my-swings/.test(file));
      else cur = keys.includes(page) || keys.some(k => file === k + '.html');
      return '<a href="' + base + href + '"' + (cur ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }).join('');
    const who = '<div class="guest"><span class="guest-badge" aria-hidden="true">G</span><div><strong>Guest</strong><span>Log in to play</span></div></div>';
    const cta = '<a class="btn btn-flag" href="' + base + 'login.html">Log in</a>';
    const oldClose = panel.querySelector('[data-close]');
    panel.innerHTML =
      '<div class="drawer-top">' +
        '<a class="ts-drawer-logo" href="' + base + '" aria-label="TeeShot.ai home"><img class="logo-light" src="' + LOGO_LIGHT + '" alt="TeeShot.ai"><img class="logo-dark" src="' + LOGO_DARK + '" alt="" aria-hidden="true"></a>' +
        '<button class="round" type="button" aria-label="Close menu" data-close>' + X_SVG + '</button>' +
      '</div>' + who +
      '<nav aria-label="Menu">' + nav + '</nav>' + cta +
      '<p class="ts-drawer-foot">© 2026 TeeShot.ai · Players must be 16+</p>';
    const toggle = makeToggle();
    const closeBtn = panel.querySelector('[data-close]');
    closeBtn.parentNode.insertBefore(toggle, closeBtn);
    updateToggleButtons(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    // keep the page's own close behaviour (listeners bound directly on the old button / links)
    // pages bind close handlers directly on their original [data-close] nodes, which we just replaced:
    // close the drawer ourselves (both open-state conventions) on the new close button / scrim.
    const closeDrawer = () => {
      drawer.classList.remove('is-open', 'open');
      document.body.style.overflow = '';
      const mb = document.querySelector('.menu-btn, #open-menu, [aria-controls="drawer"]');
      if (mb) { mb.setAttribute('aria-expanded', 'false'); try { mb.focus({ preventScroll: true }); } catch {} }
    };
    closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('.drawer-scrim, .scrim').forEach(sc => sc.addEventListener('click', closeDrawer));
    addEventListener('keydown', e => { if (e.key === 'Escape' && (drawer.classList.contains('is-open') || drawer.classList.contains('open'))) closeDrawer(); });
    panel.querySelectorAll('nav a[href^="#"], .btn[href^="#"]').forEach(() => {});
  };

  /* ===== v7: For Courses gets the How to play horizontal section rail ===== */
  const forCoursesRail = () => {
    if ((document.body.dataset.page || '') !== 'for-courses' || document.getElementById('jump')) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    /* v12: pills follow the real top-to-bottom order of their targets on the page
       (e.g. #demo starts before #offer and #faq, which sit inside it) */
    const docTop = el => el.getBoundingClientRect().top + scrollY;
    const secs = [['why', 'Why now'], ['how', 'How it works'], ['earn', 'How you earn'], ['math', 'Run your numbers'], ['offer', 'The offer'], ['faq', 'FAQ'], ['demo', 'Book a demo']]
      .filter(([id]) => document.getElementById(id))
      .sort((a, b) => docTop(document.getElementById(a[0])) - docTop(document.getElementById(b[0])));
    if (!secs.length) return;
    const navEl = document.createElement('nav');
    navEl.className = 'jump ts-fc-jump'; navEl.id = 'jump'; navEl.setAttribute('aria-label', 'On this page');
    navEl.innerHTML = '<div class="jump-in" id="jump-in">' + secs.map(([id, l], i) => '<a href="#' + id + '"' + (i === 0 ? ' aria-current="location"' : '') + '>' + l + '</a>').join('') + '</div>';
    hero.parentNode.insertBefore(navEl, hero.nextSibling);
    const rail = navEl.querySelector('.jump-in');
    const links = [...rail.querySelectorAll('a')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setOn = id => links.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      if (on) { a.setAttribute('aria-current', 'location'); rail.scrollTo({ left: a.offsetLeft - (rail.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
      else a.removeAttribute('aria-current');
    });
    /* v12: position-based scroll spy (works with nested targets; the old band observer
       missed parents that never left the band and picked the wrong pill near the bottom) */
    /* the line sits just below where a clicked target lands (scroll-margin + html scroll-padding) */
    const landTop = () => {
      const t = document.getElementById(secs[0][0]);
      return (parseFloat(getComputedStyle(t).scrollMarginTop) || 0) + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
    };
    const spyLine = () => Math.max(navEl.getBoundingClientRect().bottom, landTop()) + 12;
    const currentByScroll = () => {
      const line = spyLine();
      let cur = secs[0][0];
      for (const [id] of secs) if (document.getElementById(id).getBoundingClientRect().top <= line) cur = id;
      return cur;
    };
    let lock = null, lockTarget = 0, lockStart = 0, raf = 0, lockLanded = null;
    let held = null, userBroke = false;
    const release = () => { lock = null; };
    const update = () => {
      raf = 0;
      if (lock) {
        const now = performance.now();
        const reached = Math.abs(scrollY - lockTarget) <= 2;
        if (reached) { lockLanded = scrollY; held = lock; release(); setOn(held); return; }
        if (now - lockStart <= 3000 && !userBroke) { setOn(lock); return; }
        release();
      }
      if (lockLanded !== null) {
        if (Math.abs(scrollY - lockLanded) <= 2) return;
        lockLanded = null;
      }
      setOn(currentByScroll());
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    links.forEach(a => a.addEventListener('click', () => {
      const id = a.getAttribute('href').slice(1);
      const t = document.getElementById(id);
      if (!t) return;
      const sm = parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
      const sp = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; /* scroll-padding adds to scroll-margin */
      const maxY = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      lockTarget = Math.min(maxY, Math.max(0, docTop(t) - sm - sp));
      lock = id; lockStart = performance.now(); lockLanded = null; userBroke = false;
      setOn(id);
    }));
    ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => { if (lock && performance.now() - lockStart > 120) { userBroke = true; release(); req(); } if (lockLanded !== null) { lockLanded = null; req(); } }, { passive: true }));
    if (location.hash && secs.some(([id]) => '#' + id === location.hash)) { lock = location.hash.slice(1); lockTarget = scrollY; lockStart = performance.now(); }
    setOn(lock || currentByScroll());
    const fade = () => navEl.classList.toggle('end', rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
    rail.addEventListener('scroll', fade, { passive: true }); addEventListener('resize', fade); fade();
  };

  /* ===== v7: demo sign-in note (no SMS is sent in this design demo) ===== */
  const demoCodeNote = () => {
    if (window.__TEESHOT_LIVE_API__ || window.teeshotApi) return;
    document.querySelectorAll('.sent').forEach(sent => {
      if (sent.parentNode.querySelector('.ts-demo-note')) return;
      const n = document.createElement('p');
      n.className = 'ts-demo-note';
      n.innerHTML = '<b>Demo mode:</b> no text message is sent. Enter any 4 digits (e.g. <b>1234</b>) and tap Verify.';
      const digits = sent.parentNode.querySelector('.digits');
      (digits || sent).insertAdjacentElement('afterend', n);
    });
  };

  /* v7-8: For Courses hero photo — no partial/progressive paint */
  const heroNoFlash = () => {
    if ((document.body.dataset.page || '') !== 'for-courses') return;
    const img = document.querySelector('.hero .stage img');
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) return;
    document.documentElement.classList.add('ts-hero-wait');
    const done = () => document.documentElement.classList.remove('ts-hero-wait');
    if (img.decode) img.decode().then(done, () => { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); });
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
    setTimeout(done, 6000);
  };
  if (document.body) heroNoFlash(); else document.addEventListener('DOMContentLoaded', heroNoFlash);

  /* v8: Home (mobile) — slide the sticky Play dock away whenever it would cover the showcase video/controls */
  const dockClear = () => {
    if ((document.body.dataset.page || '') !== 'home' || document.body.dataset.section !== 'mobile') return;
    const dock = document.getElementById('dock');
    const story = document.querySelector('.showcase .story');
    if (!dock || !story) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const sr = story.getBoundingClientRect();
      const dockH = dock.offsetHeight || 76;
      const dockTop = innerHeight - dockH;
      const onScreen = sr.bottom > 0 && sr.top < innerHeight;
      const covers = onScreen && sr.bottom > dockTop + 2 && sr.top < innerHeight - 2;
      document.body.classList.toggle('ts-dock-clear', covers);
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(check); };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    new MutationObserver(req).observe(dock, { attributes: true, attributeFilter: ['class'] });
    check();
  };
  const init = () => {
    dockClear();
    unifyDrawer();
    forCoursesRail();
    demoCodeNote();
    mountToggles();
    applyTheme(getInitial(), false);
    maybeFilterWins();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
