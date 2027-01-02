(function (global) {
  var COMPARE_KEYS = { club_slot: 1, club_path: 1, posture: 1, hips: 1, best_swing: 1 };
  var COMPARE_STATES = { fault: 1, little: 1, strength: 1 };
  var PATTERN_STATES = { pattern: 1, progress: 1 };

  var STATE_BADGE = {
    fault: { label: "Fix this", cls: "sc-badge--fault" },
    little: { label: "Small thing", cls: "sc-badge--little" },
    strength: { label: "Keep it", cls: "sc-badge--strength" },
  };

  var PATTERN_BADGE = {
    pattern: { label: "Habit", cls: "sc-badge--pattern" },
    progress: { label: "Improving", cls: "sc-badge--progress" },
  };

  var LEGEND = {
    club_slot: {
      title: "Ideal swing area",
      lines:
        "Yellow (going back) and red (coming down) should both stay inside the green area · Dashed = club not seen there",
    },
    club_path: {
      title: "Club back vs club down",
      lines:
        "Green area = good path, from your own backswing · Yellow = club going back · Red = club coming down · Dashed = club not seen there",
    },
    posture: {
      title: "Setup vs impact",
      lines:
        "White = your back at setup · Orange = your back at impact · Green = your setup angle",
    },
    hips: {
      title: "Hips toward the ball",
      lines: "White line = your hips at setup · Orange = your hips at impact",
    },
    best_swing: {
      title: "You vs your best swing",
      lines:
        "Both at impact · Orange = your back and hips at impact · White = where they were at setup",
    },
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function filterCompare(block) {
    if (!block || !Array.isArray(block.items) || !block.items.length) return null;
    var items = block.items.filter(function (item) {
      if (!item || typeof item !== "object") return false;
      if (!COMPARE_KEYS[item.key] || !COMPARE_STATES[item.state]) return false;
      if (!item.imageUrl || !item.caption) return false;
      return true;
    });
    return items.length ? { items: items } : null;
  }

  function filterPattern(card) {
    if (!card || typeof card !== "object") return null;
    if (!PATTERN_STATES[card.state]) return null;
    if (!String(card.headline || "").trim() || !String(card.sentence || "").trim()) return null;
    return card;
  }

  /**
   * A drill's 3D video. It shows its own first frame and plays only when the player taps it: no picture is used.
   * The file is not touched until the player scrolls near it (see below). preload="metadata" fetches just its start; "#t=0.1" makes iPhones paint that frame.
   * Also used by teeshot-static-coaching.js.
   */
  function drillVideoHtml(url, title) {
    return (
      '<div class="drill-video"><video data-lazy-src="' +
      esc(String(url).split("#")[0] + "#t=0.1") +
      '" preload="metadata" muted loop playsinline aria-label="' +
      esc((title || "Drill") + " video") +
      '"></video><button type="button" class="drill-play" aria-label="' +
      esc("Play " + (title || "drill") + " video") +
      '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Watch the drill</span></button></div>'
    );
  }

  /*
   * Videos further down the page get their address only when they come near the screen, or at once when the player
   * touches them. Otherwise every video competes with the one at the top of the page for the connection.
   */
  function loadLazyVideo(video) {
    var url = video && video.getAttribute("data-lazy-src");
    if (!url) return;
    video.removeAttribute("data-lazy-src");
    video.src = url;
  }
  var nearby =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              nearby.unobserve(entry.target);
              loadLazyVideo(entry.target);
            });
          },
          { rootMargin: "600px 0px" },
        );
  function watchLazyVideos() {
    document.querySelectorAll("video[data-lazy-src]").forEach(function (video) {
      if (nearby) nearby.observe(video);
      else loadLazyVideo(video);
    });
  }
  function lazyVideo(video, url) {
    video.setAttribute("data-lazy-src", url);
    watchLazyVideos();
  }
  new MutationObserver(watchLazyVideos).observe(document.body, { childList: true, subtree: true });
  ["pointerdown", "click", "keydown"].forEach(function (name) {
    window.addEventListener(
      name,
      function (e) {
        var box = e.target && e.target.closest ? e.target.closest(".drill-video, .vid") : null;
        if (box) loadLazyVideo(box.querySelector("video"));
      },
      true,
    );
  });

  document.addEventListener("click", function (e) {
    var box = e.target && e.target.closest ? e.target.closest(".drill-video") : null;
    if (!box) return;
    if (e.target.closest(".coach-video-share")) return;
    var video = box.querySelector("video");
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    document.querySelectorAll(".drill-video video").forEach(function (other) {
      if (other !== video) other.pause();
    });
    video.play().catch(function () {});
  });
  ["play", "pause"].forEach(function (name) {
    document.addEventListener(
      name,
      function (e) {
        var box = e.target && e.target.closest ? e.target.closest(".drill-video") : null;
        if (box) box.classList.toggle("on", name === "play");
      },
      true,
    );
  });
  document.addEventListener(
    "error",
    function (e) {
      var box = e.target && e.target.closest ? e.target.closest(".drill-video") : null;
      if (!box || e.target.tagName !== "VIDEO") return;
      var card = box.closest(".drill--video");
      if (card) card.classList.remove("drill--video");
      box.remove();
    },
    true,
  );

  function drillBody(d) {
    if (!d || typeof d !== "object") return "";
    var parts = [];
    if (d.purpose) parts.push("<p class=\"sc-drill-purpose\">" + esc(d.purpose) + "</p>");
    if (d.setup) {
      parts.push("<p><b>Setup</b> " + esc(d.setup) + "</p>");
    }
    var steps = Array.isArray(d.steps) ? d.steps.filter(Boolean) : [];
    if (steps.length) {
      parts.push(
        "<ol>" +
          steps.map(function (line) {
            return "<li>" + esc(line) + "</li>";
          }).join("") +
          "</ol>",
      );
    }
    if (d.feel) parts.push("<p><b>Feel</b> " + esc(d.feel) + "</p>");
    if (d.dose) parts.push("<p><b>Reps</b> " + esc(d.dose) + "</p>");
    if (d.safety) parts.push("<p class=\"sc-drill-safety\"><b>Safety</b> " + esc(d.safety) + "</p>");
    var eq = Array.isArray(d.equipment) ? d.equipment.filter(Boolean) : [];
    if (eq.length) {
      parts.push("<p class=\"small muted\">Equipment: " + esc(eq.join(", ")) + "</p>");
    }
    if (d.videoUrl) {
      parts.push(drillVideoHtml(d.videoUrl, d.title));
    }
    return parts.join("");
  }

  function drillHtml(d, prefix) {
    var body = drillBody(d);
    if (!body) return "";
    return (
      '<details class="sc-drill">' +
      "<summary>" +
      esc(prefix) +
      esc(d.title || "Drill") +
      "</summary>" +
      '<div class="sc-drill-in">' +
      body +
      "</div></details>"
    );
  }

  var fsEl = null;
  function closeFs() {
    if (fsEl && fsEl.parentNode) fsEl.parentNode.removeChild(fsEl);
    fsEl = null;
    document.body.style.overflow = "";
  }

  function openFs(src, alt) {
    closeFs();
    fsEl = document.createElement("div");
    fsEl.className = "sc-fs";
    fsEl.setAttribute("role", "dialog");
    fsEl.setAttribute("aria-modal", "true");
    fsEl.setAttribute("aria-label", alt || "Swing comparison image");
    fsEl.innerHTML =
      '<button type="button" class="sc-fs-close" aria-label="Close">×</button>' +
      '<img src="' +
      esc(src) +
      '" alt="' +
      esc(alt || "") +
      '">';
    fsEl.querySelector(".sc-fs-close").addEventListener("click", closeFs);
    fsEl.addEventListener("click", function (e) {
      if (e.target === fsEl || e.target.tagName === "IMG") closeFs();
    });
    document.body.appendChild(fsEl);
    document.body.style.overflow = "hidden";
    addEventListener(
      "keydown",
      function onKey(e) {
        if (e.key === "Escape") {
          closeFs();
          removeEventListener("keydown", onKey);
        }
      },
      { once: true },
    );
  }

  function wireImage(img, shotId, userId, key) {
    if (!img) return;
    /* On the button, not the picture in it: a press from the keyboard only reaches the button. */
    (img.closest("button") || img).addEventListener("click", function () {
      openFs(img.currentSrc || img.src, img.alt);
    });
    img.addEventListener("error", function onErr() {
      img.removeEventListener("error", onErr);
      if (img.dataset.retried === "1") return;
      img.dataset.retried = "1";
      if (!shotId || !userId || !global.teeshotApi) return;
      global.teeshotApi.shots
        .get(userId, shotId)
        .then(function (shot) {
          var items =
            (shot.aiCoach && shot.aiCoach.swingCompare && shot.aiCoach.swingCompare.items) ||
            [];
          var match = items.find(function (it) {
            return it && it.key === key;
          });
          if (match && match.imageUrl) img.src = match.imageUrl;
        })
        .catch(function () {});
    });
  }

  function renderCompare(block, shotId, userId) {
    var sec = document.getElementById("swing-compare");
    var mount = document.getElementById("swing-compare-mount");
    if (!sec || !mount) return;
    var data = filterCompare(block);
    if (!data) {
      sec.hidden = true;
      mount.innerHTML = "";
      return;
    }
    mount.innerHTML =
      '<div class="sc-cards">' +
      data.items
        .map(function (item) {
          var badge = STATE_BADGE[item.state] || STATE_BADGE.fault;
          var leg = LEGEND[item.key] || { title: item.title, lines: "" };
          var fix =
            item.state !== "strength" && item.fix
              ? '<div class="sc-fix"><b>How to fix it</b><p>' + esc(item.fix) + "</p></div>"
              : "";
          var drill =
            item.state !== "strength" && item.drill
              ? drillHtml(item.drill, "Drill: ")
              : "";
          return (
            '<article class="sc-card">' +
            '<div class="sc-card-head">' +
            '<h3 class="sc-card-title">' +
            esc(item.title) +
            "</h3>" +
            '<span class="sc-badge ' +
            badge.cls +
            '">' +
            esc(badge.label) +
            "</span>" +
            "</div>" +
            '<button type="button" class="sc-img-btn" aria-label="Open comparison image full screen">' +
            '<img src="' +
            esc(item.imageUrl) +
            '" alt="' +
            esc(item.title) +
            '" loading="lazy" data-sc-key="' +
            esc(item.key) +
            '">' +
            "</button>" +
            '<p class="sc-caption">' +
            esc(item.caption) +
            "</p>" +
            (leg.lines
              ? '<p class="sc-legend"><b>' +
                esc(leg.title) +
                "</b> · " +
                esc(leg.lines) +
                "</p>"
              : "") +
            fix +
            drill +
            "</article>"
          );
        })
        .join("") +
      "</div>";

    mount.querySelectorAll(".sc-img-btn img").forEach(function (img) {
      wireImage(img, shotId, userId, img.dataset.scKey);
    });
    sec.hidden = false;
  }

  function renderPattern(card) {
    var sec = document.getElementById("swing-pattern");
    var mount = document.getElementById("swing-pattern-mount");
    if (!sec || !mount) return;
    var data = filterPattern(card);
    if (!data) {
      sec.hidden = true;
      mount.innerHTML = "";
      return;
    }
    var badge = PATTERN_BADGE[data.state] || PATTERN_BADGE.pattern;
    var tryBox = data.tryThis
      ? '<p class="sc-try"><b>Try this:</b> ' + esc(data.tryThis) + "</p>"
      : "";
    var drill = data.drill ? drillHtml(data.drill, "Drill: ") : "";
    mount.innerHTML =
      '<article class="sc-pattern-card">' +
      '<span class="sc-badge ' +
      badge.cls +
      '">' +
      esc(badge.label) +
      "</span>" +
      "<h3 class=\"sc-pattern-head\">" +
      esc(data.headline) +
      "</h3>" +
      "<p>" +
      esc(data.sentence) +
      "</p>" +
      tryBox +
      drill +
      "</article>";
    sec.hidden = false;
  }

  /* ---- How to land it closer: one thing to do next time, on a picture of where the ball ended up ----
     The server draws the ring, the arrow and the labels into the picture, so here it is a plain image. */
  function filterLandCloser(card) {
    if (!card || typeof card !== "object") return null;
    var ok = ["title", "headline", "whatHappened", "closer", "nextShot"].every(function (k) {
      return typeof card[k] === "string" && card[k].trim();
    });
    return ok ? card : null;
  }

  function fact(label, text) {
    return text ? '<div class="sc-fact"><dt>' + esc(label) + "</dt><dd>" + esc(text) + "</dd></div>" : "";
  }

  function lcFigure(kind, url, alt, note) {
    return (
      '<figure class="lc-fig lc-fig--' + kind + '"' + (url ? "" : ' data-wait="1"') + '>' +
      '<button type="button" class="lc-open" aria-label="Open the picture full screen"' + (url ? "" : " disabled") + ">" +
      "<img" + (url ? ' src="' + esc(url) + '"' : "") + ' alt="' + esc(alt) + '"></button>' +
      (url ? "" : '<p class="lc-wait" role="status">Making your picture…</p>') +
      (note ? "<figcaption>" + esc(note) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  /** Puts a picture in its place; the figure goes away when there is no picture to show. */
  function lcShow(fig, url) {
    if (!url) {
      fig.remove();
      return;
    }
    fig.removeAttribute("data-wait");
    var wait = fig.querySelector(".lc-wait");
    if (wait) wait.remove();
    fig.querySelector(".lc-open").disabled = false;
    fig.querySelector("img").src = url;
  }

  /**
   * One request serves both pictures: it waits for the one still being made, and brings new links
   * when the old ones have run out. Each picture gets one second chance, then it is left out.
   */
  function wireLandCloser(mount, shotId, userId) {
    var asked = null;
    var fresh = function () {
      if (!asked) {
        asked = shotId && userId && global.teeshotApi
          ? global.teeshotApi.shots.landCloser(userId, shotId).catch(function () { return null; })
          : Promise.resolve(null);
      }
      return asked;
    };
    var urlOf = {
      green: function (card) { return card && card.picture && card.picture.imageUrl; },
      posture: function (card) { return card && card.postureImageUrl; },
    };
    Object.keys(urlOf).forEach(function (kind) {
      var fig = mount.querySelector(".lc-fig--" + kind);
      if (!fig) return;
      var img = fig.querySelector("img");
      var retried = false;
      var again = function () {
        retried = true;
        fresh().then(function (card) { lcShow(fig, urlOf[kind](card)); });
      };
      img.addEventListener("error", function () {
        if (retried) fig.remove();
        else again();
      });
      fig.querySelector(".lc-open").addEventListener("click", function () {
        openFs(img.currentSrc || img.src, img.alt);
      });
      if (fig.dataset.wait) again();
    });
  }

  /** The page's heading look: the last word in the accent colour. */
  function lcHeadline(text) {
    var words = String(text).trim().split(/\s+/);
    var last = words.pop();
    return (words.length ? esc(words.join(" ")) + " " : "") + '<span class="red-word">' + esc(last) + "</span>";
  }

  function renderLandCloser(raw, shotId, userId) {
    var sec = document.getElementById("land-closer");
    var mount = document.getElementById("land-closer-mount");
    if (!sec || !mount) return null;
    // phone pages only: the desktop page does not show this card
    var card = /^\/m(\/|$)/.test(location.pathname) ? filterLandCloser(raw) : null;
    sec.hidden = !card;
    mount.innerHTML = "";
    if (!card) return null;
    var pic = card.picture && (card.picture.imageUrl || card.picture.pending) ? card.picture : null;
    var drill = card.drill && card.drill.title && card.drill.text ? card.drill : null;
    var say = function (label, text) {
      return '<div class="lc-say"><h4>' + esc(label) + "</h4><p>" + esc(text) + "</p></div>";
    };
    mount.innerHTML =
      '<article class="lc">' +
      '<header class="lc-head"><p class="eyebrow">' + esc(card.title) + '</p><h2 class="display" id="land-closer-title">' + lcHeadline(card.headline) + "</h2></header>" +
      (pic ? lcFigure("green", pic.imageUrl, pic.alt || "Where your ball finished and the flag", pic.note) : "") +
      '<div class="lc-words">' + say("What happened", card.whatHappened) + say("What would have landed it closer", card.closer) +
      '<div class="lc-next"><h4>On your next shot</h4><p>' + esc(card.nextShot) + "</p>" +
      (card.aimNote ? '<p class="lc-aim">' + esc(card.aimNote) + "</p>" : "") + "</div></div>" +
      (card.postureImageUrl ? lcFigure("posture", card.postureImageUrl, "Your back angle at setup and at impact", "") : "") +
      (drill ? '<p class="lc-drill">Practise it: <b>' + esc(drill.title.replace(/[.\s]+$/, "")) + ".</b> " + esc(drill.text) + "</p>" : "") +
      "</article>";
    wireLandCloser(mount, shotId, userId);
    return card;
  }

  /* ---- Shot review: what the shot did, as facts ---- */
  function renderShotReview(review, hasLandCloser) {
    var sec = document.getElementById("shot-review");
    var mount = document.getElementById("shot-review-mount");
    if (!sec || !mount) return;
    var c = review && review.card;
    var flight = c && typeof c.ball_flight === "string" ? c.ball_flight.trim() : "";
    sec.hidden = !flight;
    mount.innerHTML = flight
      ? '<dl class="sc-facts">' + fact("Ball flight", flight) + fact("Your body", c.body) +
        // the card above already says where it finished
        (hasLandCloser ? "" : fact("Where it finished", c.result)) + "</dl>"
      : "";
  }

  /* ---- Fix this first: one fault, its picture, one feel, one drill. Then what went well. ---- */
  function renderFixFirst(block, shotId, userId) {
    var sec = document.getElementById("fix-first");
    if (!sec) return null;
    var str = function (v) { return typeof v === "string" ? v.trim() : ""; };
    var b = block && (block.kind === "fix" || block.kind === "keep") && str(block.title) && str(block.text) && str(block.feel) ? block : null;
    sec.hidden = !b;
    sec.innerHTML = "";
    if (!b) return null;
    var pic = b.picture && b.picture.imageUrl ? b.picture : null;
    var drill = b.drill && str(b.drill.title) ? b.drill : null;
    var good = (Array.isArray(b.good) ? b.good : []).filter(str);
    var leg = pic && LEGEND[pic.key];
    var part = function (title, html, cls) {
      return '<div class="ff-part' + (cls ? " " + cls : "") + '"><h3>' + title + "</h3>" + html + "</div>";
    };
    var see = pic
      ? part("See it", '<button type="button" class="sc-img-btn ff-img" aria-label="Open the picture full screen"><img src="' + esc(pic.imageUrl) + '" alt="' + esc(b.text) +
          '"></button>' + (leg ? '<p class="ff-key">' + esc(leg.lines) + "</p>" : ""), "ff-see")
      : "";
    var feel = part("Feel this", '<p class="ff-feel">' + esc(b.feel) + "</p>");
    var doIt = drill
      ? part("Do this drill", (drill.videoUrl ? drillVideoHtml(drill.videoUrl, drill.title) : "") + '<p class="ff-drill"><b>' + esc(drill.title) + "</b>" + esc(drill.dose) + "</p>", "ff-do")
      : "";
    var goodList = good.length
      ? "<ul>" + good.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul>"
      : "";
    var keep = b.kind === "keep";
    sec.innerHTML =
      '<article class="ff ff--' + b.kind + (pic ? " ff--pic" : "") + '"><header><span>' + (keep ? "Keep doing this" : "Fix this first") +
      '</span><h2 class="display" id="fix-first-title">' + esc(b.title) + "</h2><p>" + esc(b.text) + '</p></header><div class="ff-body">' + see +
      '<div class="ff-side">' + feel + doIt + (keep && goodList ? part("Also good", goodList, "ff-good") : "") + "</div></div></article>" +
      (!keep && goodList ? '<div class="ff-good ff-good--box"><h3>What you did well</h3>' + goodList + "</div>" : "");
    if (pic) wireImage(sec.querySelector(".ff-img img"), shotId, userId, pic.key);
    return b;
  }

  /** The picture already shown in "Fix this first" is not repeated further down. */
  function withoutPicture(block, key) {
    if (!block || !Array.isArray(block.items) || !key) return block;
    return { items: block.items.filter(function (i) { return !i || i.key !== key; }) };
  }

  function apply(shot, shotId, userId) {
    var ai = shot && shot.aiCoach;
    renderShotReview(ai && ai.shotReview, Boolean(renderLandCloser(ai && ai.landCloser, shotId, userId)));
    var fix = renderFixFirst(ai && ai.fixFirst, shotId, userId);
    renderCompare(withoutPicture(ai && ai.swingCompare, fix && fix.picture && fix.picture.key), shotId, userId);
    renderPattern(ai && ai.swingPattern);
  }

  global.teeshotLazyVideo = lazyVideo;
  global.teeshotSwingSections = { apply: apply, filterCompare: filterCompare, drillVideoHtml: drillVideoHtml };
})(window);