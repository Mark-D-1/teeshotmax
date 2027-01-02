/*
 * What both leaderboards (/m and /web) share: reading the results, the shot window, and the Longest Putt, Target and
 * All shots sections. Each page draws its own Closest to Pin and Hole-in-One sections from `loadDays`.
 */
(function () {
  if (document.body.dataset.page !== "leaderboard") return;
  const $ = id => document.getElementById(id);
  const web = document.body.dataset.section === "web";
  const TZ = "America/Toronto";
  const thumb = window.teeshotThumb;

  const ORD = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const ft1 = n => (Math.floor(n * 10 + 1e-6) / 10).toFixed(1);
  const ico = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const money = n => { const r = Math.round(n * 100) / 100, d = Number.isInteger(r) ? 0 : 2; return "$" + r.toLocaleString("en-US", {minimumFractionDigits: d, maximumFractionDigits: d}); };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const getJson = async path => {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
    try {
      const res = await fetch(path, {signal: ctl.signal, cache: "no-store", credentials: "same-origin"});
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || data.error || "Request failed (" + res.status + ")");
      return data;
    } finally { clearTimeout(t); }
  };
  const qs = o => { const p = new URLSearchParams(); Object.entries(o).forEach(([k, v]) => { if (v != null && v !== "") p.set(k, String(v)); }); return p.toString(); };

  /* ---------- one result ---------- */
  const dayKey = iso => new Date(iso).toLocaleDateString("en-CA", {timeZone: TZ});
  const ftOf = r => r.distanceFt != null ? r.distanceFt : (r.distanceToPin != null ? r.distanceToPin : null);
  const nameOf = r => r.displayName || "Golfer";
  const iniOf = r => (r.initials || nameOf(r).replace(/\./g, "").split(/\s+/).map(w => w[0] || "").join("")).toUpperCase();
  const avatar = (r, cls) => '<span class="' + (web ? "pav" : "av") + (cls || "") + '" aria-hidden="true" data-initials="' + esc(iniOf(r)) + '">' +
    (r.faceImage && r.shotId ? '<img src="/api/leaderboard/faces/' + esc(r.shotId) + '" alt="" loading="lazy" decoding="async" onerror="this.parentElement.textContent=this.parentElement.dataset.initials">' : esc(iniOf(r))) + "</span>";
  const picture = (url, width, cls, alt) => url
    ? '<img class="' + (cls || "") + '" src="' + esc(thumb(url, width)) + '" data-full="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">' : "";

  /* ---------- Closest to Pin days ---------- */
  const amount = v => {
    if (typeof v === "string" && v.trim() !== "") v = Number(v);
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
  };
  const poolOf = o => {
    for (const k of o ? ["poolAmount", "dailyPool", "prizePool", "totalPool"] : []) { const v = amount(o[k]); if (v != null) return v; }
    return null;
  };
  const prizeOf = r => {
    for (const k of ["prizeWon", "prizeAmount", "winAmount", "payoutAmount"]) { const v = amount(r[k]); if (v != null && v > 0) return v; }
    return null;
  };
  /* The daily winner receives 50% of that day's pool. Only the payout is displayed. */
  const payoutOf = (r, day) => {
    const direct = prizeOf(r);
    if (direct != null) return direct;
    if (r.rank !== 1 || !day) return null;
    let pool = poolOf(r);
    if (pool == null) pool = amount(day.pool);
    if (pool == null) for (const x of day.rows) { pool = poolOf(x); if (pool != null) break; }
    return pool != null && pool > 0 ? pool * 0.5 : null;
  };
  const winnerText = (r, d) => {
    const prize = payoutOf(r, d);
    if (d && d.live) return prize != null ? "Leading today · can win " + money(prize) : "Leading today's contest";
    if (prize != null) return "Won " + money(prize);
    return r.rank === 1 ? "Won the daily prize" : ORD(r.rank) + " place";
  };

  function dateParts(d) {
    const dt = new Date(d.iso + "T12:00:00Z");
    const opt = o => dt.toLocaleDateString("en-US", Object.assign({timeZone: "UTC"}, o));
    return Object.assign(d, {
      label: opt({weekday: "short", month: "short", day: "numeric", year: "numeric"}), short: opt({month: "short", day: "numeric"}),
      wk: opt({weekday: "short"}), dnum: dt.getUTCDate(), mon: opt({month: "short"}),
      mkey: d.iso.slice(0, 7), mlabel: opt({month: "long", year: "numeric"})
    });
  }
  /* Results grouped by course and contest day (a contest day ends at windowEnd, 6:30 PM Toronto), newest first. */
  function groupDays(rows) {
    const map = new Map();
    rows.forEach(r => {
      if (!r || !r.windowEnd || !r.courseName) return;
      const iso = dayKey(r.windowEnd), key = r.courseName + "|" + iso;
      if (!map.has(key)) map.set(key, dateParts({key, course: r.courseName, iso, rows: [], live: false}));
      const day = map.get(key), known = day.rows.find(x => x.id === r.id);
      if (!known) day.rows.push(Object.assign({}, r));
      else ["poolAmount", "dailyPool", "prizePool", "totalPool", "prizeWon"].forEach(k => { if (known[k] == null && r[k] != null) known[k] = r[k]; });
    });
    return [...map.values()].sort((a, b) => b.iso.localeCompare(a.iso));
  }
  function rankedDays(rows) {
    const days = groupDays(rows);
    days.forEach(d => {
      d.rows.sort((a, b) => (a.rank - b.rank) || ((ftOf(a) ?? 1e9) - (ftOf(b) ?? 1e9)));
      d.rows.forEach((r, i) => { r.pos = r.rank >= 1 ? r.rank : i + 1; });
    });
    return days;
  }
  async function allWinners() {
    const rows = [];
    for (let page = 1; page <= 20; page++) {
      const d = await getJson("/api/leaderboard/winners?" + qs({page, limit: 100, includeCurrent: "true"}));
      rows.push(...(d.rows || []));
      if (!d.pagination || !d.pagination.hasNextPage) break;
    }
    return rows;
  }
  /** Every Closest to Pin day of every course, today's included, the courses, and the verified aces. */
  async function loadDays() {
    const [winners, live, inprogress, hio] = await Promise.all([
      allWinners(),
      getJson("/api/leaderboard/live?" + qs({page: 1, limit: 50})).catch(() => null),
      getJson("/api/leaderboard/live?" + qs({page: 1, limit: 50, view: "inprogress"})).catch(() => null),
      getJson("/api/leaderboard/hio-winners").catch(() => null)
    ]);
    const days = rankedDays(winners.concat((live && live.rows) || []));
    if (inprogress && inprogress.windowEnd) rankedDays(inprogress.rows || []).forEach(d => {
      d.live = true;
      const i = days.findIndex(x => x.key === d.key);
      if (i >= 0) days[i] = d; else days.push(d);
    });
    /* /live poolAmount describes the featured window, or the current window when in progress. */
    [inprogress, live].forEach(resp => {
      const pool = resp && resp.rows && resp.rows.length ? poolOf(resp) : null;
      const end = resp && (resp.displaySource === "champions" ? resp.featuredWindowEnd : resp.windowEnd);
      if (pool == null || !end) return;
      const iso = dayKey(end), here = new Set(resp.rows.filter(r => r.windowEnd && dayKey(r.windowEnd) === iso).map(r => r.courseName));
      days.forEach(d => { if (d.iso === iso && here.has(d.course)) d.pool = pool; });
    });
    days.sort((a, b) => b.iso.localeCompare(a.iso));
    return {days, courses: [...new Set([...((live && live.courses) || []), ...days.map(d => d.course)].filter(Boolean))], hio: (hio && hio.rows) || []};
  }

  /* ---------- a shot's video ---------- */
  const mediaCache = new Map();
  function loadMedia(shotId) {
    if (!mediaCache.has(shotId)) {
      mediaCache.set(shotId, getJson("/api/leaderboard/shots/" + encodeURIComponent(shotId)).then(data => {
        const s = data.shot || data, items = Array.isArray(s.mediaItems) ? s.mediaItems : [];
        const find = k => items.find(m => m && m.mediaUrl && String(m.mediaKind || "").toLowerCase() === k);
        const vid = find("shot_reel") || find("hole_feed_proxy") || find("hole_annotated") || find("launch_feed_proxy") || find("annotated");
        const pos = find("shot_reel_thumbnail") || find("hole_thumbnail") || find("launch_thumbnail");
        return {video: vid ? vid.mediaUrl : null, poster: pos ? pos.mediaUrl : null, hole: s.holeNumber ?? null, course: s.courseName || null};
      }).catch(() => { mediaCache.delete(shotId); return null; }));
    }
    return mediaCache.get(shotId);
  }

  /**
   * The shot window: the picture at once, the video over it when it can play. `shot`: {row, badge, line, stats:
   * [{value, label}], day}. `open` and `wire` are the page's own dialog functions.
   */
  function showShot(shot, {open, wire}) {
    const r = shot.row, sheet = $("shot-sheet"), panel = $("shot-panel");
    panel.innerHTML = '<div class="grab" aria-hidden="true"></div>' +
      (web ? '<button class="round x" type="button" aria-label="Close" data-close>' + ico("i-x") + "</button>" : "") +
      '<div class="gx-video" data-shot="' + esc(r.shotId) + '">' + picture(r.thumbnailUrl, 640, "gx-poster") +
      (shot.badge ? '<span class="gx-badge">' + esc(shot.badge) + "</span>" : "") + "</div>" +
      '<div class="gx-body"><div class="gx-who">' + avatar(r) + '<span><b id="shot-name">' + esc(nameOf(r)) + "</b><small>" + esc(shot.line || "") + "</small></span></div>" +
      (shot.stats.length ? '<div class="gx-stats">' + shot.stats.map(s => '<span><b class="num">' + esc(s.value) + "</b><small>" + esc(s.label) + "</small></span>").join("") + "</div>" : "") +
      '<p class="gx-meta"><b>' + esc(r.courseName) + '</b><span id="shot-hole">' + (r.holeNumber != null ? " · Hole " + esc(r.holeNumber) : "") + "</span> · " + esc(shot.day) + "</p>" +
      '<button class="' + (web ? "quiet" : "btn-quiet") + ' shot-close" type="button" data-close>Close</button></div>';
    wire(sheet);
    open(sheet, panel.querySelector(".x, .shot-close"));
    loadMedia(r.shotId).then(m => {
      const box = panel.querySelector('.gx-video[data-shot="' + CSS.escape(r.shotId) + '"]');
      if (!box || !sheet.classList.contains("open")) return;
      if (m && m.hole != null) $("shot-hole").textContent = " · Hole " + m.hole;
      if (!m || !m.video) { box.insertAdjacentHTML("beforeend", '<span class="gx-none">' + (m ? "No video for this shot" : "Could not load the video") + "</span>"); return; }
      const v = document.createElement("video");
      Object.assign(v, {src: m.video, playsInline: true, controls: true, muted: true, loop: true, preload: "metadata", poster: thumb(m.poster || r.thumbnailUrl, 640)});
      v.setAttribute("aria-label", nameOf(r) + "'s shot");
      /* The films open from black: the picture stays until there is something to see, or until it waits to be played. */
      const show = () => { if (v.currentTime > 0.6) { v.classList.add("on"); v.removeEventListener("timeupdate", show); } };
      v.addEventListener("timeupdate", show);
      v.addEventListener("error", () => v.remove(), {once: true});
      box.append(v);
      if (calm()) v.classList.add("on"); else v.play().catch(() => v.classList.add("on"));
    });
  }

  /* ---------- Longest Putt, Target and All shots ---------- */
  const GAME = {hio: "Hole-in-One", ctp: "Closest to Pin", putt: "Longest Putt", target: "Target"};
  const dayOf = r => dateParts({iso: dayKey(r.playedAt)}).label;
  const boxName = b => b ? "Box " + b.number : "In the box";
  const SECTIONS = {
    putt: {
      title: 'Longest <span class="red-word">Putt</span>', text: "The longest putt made each day wins.", image: "/media/game-longest-putt.jpg",
      empty: "No putts yet", emptyText: "The first measured putt goes here.",
      value: r => r.putt.distanceFt != null ? {value: ft1(r.putt.distanceFt), unit: "ft"} : {value: "—", unit: ""},
      line: r => r.putt.result === "made" ? (r.putt.winner ? "Made · winner of the day" : "Made the putt") : "Missed the putt"
    },
    target: {
      title: '<span class="red-word">Target</span>', text: "Stop your tee shot inside a numbered box to win its reward.", image: null,
      empty: "No Target shots yet", emptyText: "The first shot at the boxes goes here.",
      value: r => r.target.answer === "yes" ? {value: r.target.box ? r.target.box.number : "✓", unit: "box"} : {value: "—", unit: ""},
      line: r => r.target.answer === "yes" ? (r.target.box && r.target.box.reward) || "In the box" : "Missed the boxes"
    }
  };
  /* What a shot did, in a few words, for the All shots cards and the shot window. */
  const outcome = r => r.ace ? "Hole-in-one"
    : r.target && r.target.answer === "yes" ? boxName(r.target.box)
    : r.distanceFt != null ? ft1(r.distanceFt) + " ft from the pin"
    : r.onGreen === false ? "Missed the green" : "";

  function mountGames(dialog) {
    const store = new Map();
    const openRow = (r, badge) => showShot({
      row: r, badge, day: dayOf(r), line: r.games.map(g => GAME[g]).join(" · "),
      stats: [
        r.ace ? {value: "ACE", label: "hole-in-one"} : r.distanceFt != null && {value: ft1(r.distanceFt) + " ft", label: "from the pin"},
        r.putt && r.putt.distanceFt != null && {value: ft1(r.putt.distanceFt) + " ft", label: "putt " + r.putt.result},
        r.target && {value: r.target.answer === "yes" ? boxName(r.target.box) : "Missed", label: r.target.answer === "yes" ? (r.target.box && r.target.box.reward) || "target" : "the boxes"}
      ].filter(Boolean)
    }, dialog);
    ["putt", "target", "all"].forEach(game => $("p-" + game).addEventListener("click", e => {
      const b = e.target.closest("[data-shot-id]");
      const r = b && store.get(game + b.dataset.shotId);
      if (r) openRow(r, r.rank ? (r.rank === 1 ? "1st" : ORD(r.rank)) : null);
    }));

    const ghosts = (n, cls) => Array.from({length: n}, () => '<span class="' + cls + ' gx-ghost" aria-hidden="true"></span>').join("");
    const failed = (box, again) => {
      box.innerHTML = '<div class="gx-empty"><b>Could not load this</b><small>Check your connection and try again.</small><button class="gx-more" type="button">Try again</button></div>';
      box.querySelector("button").addEventListener("click", again);
    };

    /* One game's days: today and the newest first, five days at a time. */
    async function showGame(game) {
      const s = SECTIONS[game], panel = $("p-" + game);
      panel.innerHTML = '<div class="gx-head">' + (s.image ? '<img src="' + s.image + '" alt="" width="72" height="72">' : '<span class="gx-head-i">' + ico("i-flag") + "</span>") +
        '<div><h2 class="display">' + s.title + "</h2><p>" + s.text + '</p></div></div><div class="gx-days" aria-live="polite">' + ghosts(4, "gx-row") + "</div>";
      const list = panel.querySelector(".gx-days");
      let days;
      try { days = groupDays((await getJson("/api/leaderboard/published?" + qs({game}))).rows || []); }
      catch { failed(list, () => showGame(game)); return; }
      if (!days.length) { list.innerHTML = '<div class="gx-empty"><b>' + s.empty + "</b><small>" + s.emptyText + "</small></div>"; return; }
      const now = Date.now();
      let shown = 5;
      const draw = () => {
        list.innerHTML = days.slice(0, shown).map(d => {
          const open = new Date(d.rows[0].windowEnd) > now;
          return '<section class="gx-day"><h3>' + esc(d.label) + "<small>" + esc(d.course) + (open ? " · in progress" : "") + "</small></h3><ol>" + d.rows.map(r => {
            store.set(game + r.shotId, r);
            const v = s.value(r);
            return '<li><button class="gx-row' + (r.rank && r.rank <= 3 ? " p" + r.rank : "") + '" type="button" data-shot-id="' + esc(r.shotId) + '"><span class="gx-pos">' + (r.rank || "–") + '</span><span class="gx-pic">' +
              picture(r.thumbnailUrl, 192) + ico("i-tri") + '</span><span class="gx-txt"><b>' + esc(nameOf(r)) + "</b><small>" + esc(s.line(r)) + '</small></span><span class="gx-val"><b class="num">' + esc(v.value) + "</b><small>" + v.unit + "</small></span></button></li>";
          }).join("") + "</ol></section>";
        }).join("") + (days.length > shown ? '<button class="gx-more" type="button" data-more>Show older days</button>' : "");
        const more = list.querySelector("[data-more]");
        if (more) more.addEventListener("click", () => { shown += 5; draw(); });
      };
      draw();
    }

    /* Every published bet, newest first. */
    async function showAll() {
      const panel = $("p-all");
      panel.innerHTML = '<div class="gx-head"><span class="gx-head-i">' + ico(web ? "i-tri" : "i-video") + '</span><div><h2 class="display">All <span class="red-word">shots</span></h2><p>Every published shot, newest first.</p></div></div><div class="gx-grid">' + ghosts(6, "gx-card") + '</div><div class="gx-foot"></div>';
      const grid = panel.querySelector(".gx-grid"), foot = panel.querySelector(".gx-foot");
      let page = 0;
      const next = async () => {
        foot.querySelectorAll("button").forEach(b => { b.disabled = true; b.textContent = "Loading…"; });
        let data;
        try { data = await getJson("/api/leaderboard/published?" + qs({game: "all", page: page + 1})); }
        catch { if (page) foot.innerHTML = '<button class="gx-more" type="button">Could not load more. Try again</button>'; else failed(grid, showAll); if (page) foot.firstChild.addEventListener("click", next); return; }
        if (!page) grid.innerHTML = "";
        page++;
        /* A shot published meanwhile moves the pages along: show each one once. */
        const rows = (data.rows || []).filter(r => !store.has("all" + r.shotId));
        rows.forEach(r => store.set("all" + r.shotId, r));
        grid.insertAdjacentHTML("beforeend", rows.map(r => '<button class="gx-card" type="button" data-shot-id="' + esc(r.shotId) + '" aria-label="Watch ' + esc(nameOf(r)) + "'s shot, " + esc(dayOf(r)) + '">' +
          picture(r.thumbnailUrl, 384) + '<span class="gx-play">' + ico("i-tri") + '</span><span class="gx-over"><b>' + esc(nameOf(r)) + "</b>" + (outcome(r) ? "<em>" + esc(outcome(r)) + "</em>" : "") +
          "<small>" + esc(dateParts({iso: dayKey(r.playedAt)}).short) + (r.games.length ? " · " + esc(r.games.map(g => GAME[g]).join(", ")) : "") + "</small></span></button>").join(""));
        if (!grid.children.length) grid.innerHTML = '<div class="gx-empty"><b>No shots yet</b><small>The first published shot goes here.</small></div>';
        foot.innerHTML = data.pagination && data.pagination.hasNextPage ? '<button class="gx-more" type="button">Show more shots</button>' : "";
        if (foot.firstChild) foot.firstChild.addEventListener("click", next);
      };
      store.forEach((_, k) => { if (k.startsWith("all")) store.delete(k); });
      await next();
    }

    const started = new Set();
    /** Call when a tab opens: its list loads the first time only. */
    return id => {
      const game = id.replace("t-", "");
      if (!["putt", "target", "all"].includes(game) || started.has(game)) return;
      started.add(game);
      if (game === "all") showAll(); else showGame(game);
    };
  }

  /** The tab asked for in the address (?game=putt), so a section can be linked to. */
  const wantedTab = () => { const t = $("t-" + new URLSearchParams(location.search).get("game")); return t && t.getAttribute("role") === "tab" ? t : null; };

  window.teeshotBoard = {ORD, ft1, ico, esc, money, calm, dayKey, ftOf, nameOf, avatar, picture, thumb, prizeOf, payoutOf, winnerText, loadDays, loadMedia, showShot, mountGames, wantedTab};
})();
