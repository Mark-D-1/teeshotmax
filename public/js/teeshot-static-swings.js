(function () {
  var page = document.body.dataset.page;
  if (page !== "my-swings" && page !== "my-wins") return;

  function tagLabel(tags) {
    var parts = [];
    if (tags.indexOf("hio") >= 0) parts.push("Hole in One");
    else parts.push("Closest to Pin");
    if (tags.indexOf("ai") >= 0) parts.push("AI Coach");
    return parts.join(" · ");
  }

  function shotWhen(shot) {
    var when = shot && (shot.createdAt || shot.processedAt);
    if (!when) return new Date(0);
    try {
      return new Date(when);
    } catch (e) {
      return new Date(0);
    }
  }

  function monthLabel(d) {
    try {
      return d.toLocaleString("en-US", { month: "long" });
    } catch (e2) {
      return "Swings";
    }
  }

  function rowHtml(row, base) {
    var media = row.noPoster
      ? '<div class="th proc" aria-label="Video processing"></div>'
      : '<div class="media th"><img src="' +
        row.img +
        '" alt=""/><span class="dur">' +
        (row.dur || "") +
        "</span></div>";
    var statusCls = row.won ? "s-money" : row.ready ? "s-ready" : "s-muted";
    var status = row.wonText || row.status;
    var href =
      row.shotId && base
        ? base + "/shot-result/" + encodeURIComponent(row.shotId)
        : "#";
    return (
      '<a class="item sw" href="' +
      href +
      '" data-shot-id="' +
      row.shotId +
      '">' +
      media +
      '<div class="grow"><div class="t">' +
      row.when +
      '</div><div class="m">' +
      tagLabel(row.tags || []) +
      '</div><div class="mt1"><span class="status ' +
      statusCls +
      '">' +
      status +
      "</span></div></div>" +
      '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg></a>'
    );
  }

  function isWonRow(row) {
    return Boolean(row.won || (row.wonText && /won/i.test(row.wonText)));
  }

  function wireChipFilters() {
    var chips = document.querySelectorAll("[data-teeshot-swings-chips] .chip");
    var items = document.querySelectorAll("[data-teeshot-swings-group] .item.sw");
    function key(c) {
      return (c.childNodes[0] && c.childNodes[0].textContent
        ? c.childNodes[0].textContent
        : c.textContent
      )
        .trim()
        .toLowerCase();
    }
    chips.forEach(function (c) {
      c.setAttribute("role", "button");
      c.setAttribute("tabindex", "0");
      var run = function () {
        chips.forEach(function (x) {
          x.classList.toggle("on", x === c);
        });
        var k = key(c);
        items.forEach(function (it) {
          var txt = it.textContent.toLowerCase();
          var show = true;
          if (k === "won") show = /won/i.test(txt);
          else if (k === "ai coach") show = /ai coach/.test(txt);
          else if (k.indexOf("closest") === 0) show = /closest to pin/.test(txt);
          it.style.display = show ? "" : "none";
        });
        document.querySelectorAll("[data-teeshot-swings-group] .month").forEach(function (m) {
          var n = m.nextElementSibling;
          var any = false;
          while (n && !n.classList.contains("month")) {
            if (n.style.display !== "none") any = true;
            n = n.nextElementSibling;
          }
          m.style.display = any ? "" : "none";
        });
      };
      c.addEventListener("click", run);
      c.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          run();
        }
      });
    });
  }

  function updateChips(rows) {
    var el = document.querySelector("[data-teeshot-swings-chips]");
    if (!el) return;
    if (!rows.length) {
      el.hidden = true;
      return;
    }
    var all = rows.length;
    var won = rows.filter(isWonRow).length;
    var ai = rows.filter(function (r) {
      return (r.tags || []).indexOf("ai") >= 0;
    }).length;
    var ctp = rows.filter(function (r) {
      return (r.tags || []).indexOf("ctp") >= 0;
    }).length;
    el.hidden = false;
    el.innerHTML =
      '<span class="chip on">All <b>' +
      all +
      "</b></span>" +
      '<span class="chip">Won <b>' +
      won +
      "</b></span>" +
      '<span class="chip">AI Coach <b>' +
      ai +
      "</b></span>" +
      '<span class="chip">Closest to Pin <b>' +
      ctp +
      "</b></span>";
    wireChipFilters();
  }

  function updateWinsCard(rows) {
    var amt = document.querySelector("[data-teeshot-wins-amt]");
    var meta = document.querySelector("[data-teeshot-wins-meta]");
    if (!amt || !meta) return;
    var won = rows.filter(isWonRow);
    var totalPayout = 0;
    won.forEach(function (r) {
      var m = (r.wonText || "").match(/\$([\d,]+)/);
      if (m) totalPayout += Number(m[1].replace(/,/g, "")) || 0;
    });
    if (totalPayout > 0) {
      amt.textContent = "$" + totalPayout.toLocaleString("en-US");
    } else {
      amt.textContent = won.length ? "—" : "$0";
    }
    meta.textContent =
      won.length === 0
        ? rows.length
          ? "0 wins from " + rows.length + " swing" + (rows.length === 1 ? "" : "s")
          : "No swings yet"
        : won.length +
          " win" +
          (won.length === 1 ? "" : "s") +
          " from " +
          rows.length +
          " swing" +
          (rows.length === 1 ? "" : "s");
  }

  function updateSubtitle(rows, shots) {
    var sub = document.querySelector("[data-teeshot-swings-sub]");
    if (!sub) return;
    var course =
      (shots[0] &&
        (shots[0].courseName || shots[0].clubName || shots[0].facilityName)) ||
      (rows[0] && rows[0].courseName) ||
      "";
    sub.textContent = course
      ? course + ". Tap a swing for your result and coaching."
      : "Tap a swing for your result and coaching.";
  }

  function renderGroupedList(shots, rows, base) {
    var group = swingsGroupEl();
    if (!group) return;
    var paired = shots
      .map(function (shot, i) {
        return { shot: shot, row: rows[i], t: shotWhen(shot) };
      })
      .sort(function (a, b) {
        return b.t - a.t;
      });
    var html = "";
    var lastMonth = "";
    paired.forEach(function (p) {
      if (!p.row) return;
      var ml = monthLabel(p.t);
      if (ml !== lastMonth) {
        html += '<div class="month">' + ml + "</div>";
        lastMonth = ml;
      }
      html += rowHtml(p.row, base);
    });
    group.innerHTML = html || '<p class="small muted">No swings yet. Enter a contest and tee off.</p>';
    group.querySelectorAll("a[data-shot-id]").forEach(function (a) {
      a.addEventListener("click", function () {
        try {
          sessionStorage.setItem("teeshot_shot_id", a.getAttribute("data-shot-id") || "");
        } catch (e) {}
      });
    });
  }

  /* My Wins lists winning swings only, and shows a total only when there is one */
  function renderWins(shots, rows, base) {
    var wonShots = [];
    var wonRows = [];
    rows.forEach(function (row, i) {
      if (!isWonRow(row)) return;
      wonShots.push(shots[i]);
      wonRows.push(row);
    });
    var total = wonRows.reduce(function (sum, row) {
      var m = (row.wonText || "").match(/\$([\d,]+)/);
      return sum + (m ? Number(m[1].replace(/,/g, "")) || 0 : 0);
    }, 0);
    updateWinsCard(rows);
    var box = document.getElementById("wins-total");
    if (box) {
      box.hidden = !total;
      var card = box.querySelector(".card.wins");
      if (card) card.hidden = false;
    }
    renderGroupedList(wonShots, wonRows, base);
    if (!wonRows.length) swingsGroupEl().innerHTML = '<p class="small muted" style="padding:16px">No wins yet. Enter a contest and tee off.</p>';
  }

  function swingsGroupEl() {
    return (
      document.querySelector("[data-teeshot-swings-group]") ||
      document.querySelector(".tp-play .group") ||
      document.querySelector(".tp-play .px.mt4 .group")
    );
  }

  function clearDemoUi() {
    var chips =
      document.querySelector("[data-teeshot-swings-chips]") ||
      document.querySelector(".tp-play .chips");
    if (chips) chips.innerHTML = "";
    var amt = document.querySelector("[data-teeshot-wins-amt]");
    var meta = document.querySelector("[data-teeshot-wins-meta]");
    if (amt) amt.textContent = "";
    if (meta) meta.textContent = "";
    var winsCard = document.querySelector(".tp-play .card.wins");
    if (winsCard) winsCard.hidden = true;
  }

  function load() {
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    var group = swingsGroupEl();
    if (!group) return;
    clearDemoUi();
    if (!uid || !window.teeshotApi) {
      if (window.teeshotRequireAuthForRoute) {
        window.teeshotRequireAuthForRoute("swings");
        return;
      }
      group.innerHTML = '<p class="small muted">Sign in to see your swings.</p>';
      return;
    }
    var base = (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web");
    if (page !== "my-wins") group.innerHTML = '<p class="small muted">Loading swings…</p>';
    document.documentElement.classList.add("teeshot-swings-ready");
    window.teeshotApi.shots
      .list(uid, 50, 0)
      .then(function (res) {
        var shots = res.shots || [];
        var rows = [];
        shots.forEach(function (shot) {
          var row =
            window.teeshotShotMedia && window.teeshotShotMedia.buildSwingsRow
              ? window.teeshotShotMedia.buildSwingsRow(shot)
              : null;
          if (row) rows.push(row);
        });
        if (page === "my-swings") {
          updateSubtitle(rows, shots);
          updateWinsCard(rows);
          updateChips(rows);
          renderGroupedList(shots, rows, base);
        } else {
          renderWins(shots, rows, base);
        }
      })
      .catch(function (err) {
        group.innerHTML =
          '<p class="small muted">' +
          ((err && err.message) || "Could not load swings") +
          "</p>";
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();