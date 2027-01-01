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
   * preload="metadata" fetches just the start of the file; "#t=0.1" makes iPhones paint that frame.
   * Also used by teeshot-static-coaching.js.
   */
  function drillVideoHtml(url, title) {
    return (
      '<div class="drill-video"><video src="' +
      esc(String(url).split("#")[0] + "#t=0.1") +
      '" preload="metadata" muted loop playsinline aria-label="' +
      esc((title || "Drill") + " video") +
      '"></video><button type="button" class="drill-play" aria-label="' +
      esc("Play " + (title || "drill") + " video") +
      '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Watch the drill</span></button></div>'
    );
  }

  document.addEventListener("click", function (e) {
    var box = e.target && e.target.closest ? e.target.closest(".drill-video") : null;
    if (!box) return;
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
    img.addEventListener("click", function () {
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

  /* ---- How to land it closer: one thing to do next time, on a photo of where the ball ended up ---- */
  var LC_W = 600;
  var LC_H = 400;

  function pt(v) {
    return Array.isArray(v) && isFinite(v[0]) && isFinite(v[1]) && v[0] !== null && v[1] !== null ? [Number(v[0]), Number(v[1])] : null;
  }

  function filterLandCloser(card) {
    if (!card || typeof card !== "object") return null;
    var ok = ["title", "headline", "whatHappened", "closer", "nextShot"].every(function (k) {
      return typeof card[k] === "string" && card[k].trim();
    });
    return ok ? card : null;
  }

  /** The 3:2 part of the frame that holds the ball and the flag, and how its pixels map onto the drawing. */
  function lcView(pic) {
    var sw = pic.size[0], sh = pic.size[1], ball = pic.ball, other = pic.flag || ball;
    var closest = (pic.camera === "hole" ? 1150 : 1000) * (sw / 3840);
    var w = Math.min(sw, sh * 1.5, Math.max(closest, Math.abs(ball[0] - other[0]) * 1.5, Math.abs(ball[1] - other[1]) * 3.4));
    var h = w / 1.5;
    var clamp = function (v, max) { return Math.min(Math.max(v, 0), max); };
    var x = clamp((ball[0] + other[0]) / 2 - w / 2, sw - w);
    var y = clamp((ball[1] + other[1]) / 2 - h * (pic.camera === "hole" ? 0.58 : 0.52), sh - h);
    var k = LC_W / w;
    return { x: x, y: y, k: k, at: function (p) { return [(p[0] - x) * k, (p[1] - y) * k]; } };
  }

  function lcPill(x, y, text, fill) {
    var w = text.length * 12.4 + 26;
    var cx = Math.min(Math.max(x, w / 2 + 6), LC_W - w / 2 - 6);
    var cy = Math.min(Math.max(y, 22), LC_H - 22);
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 19) + '" width="' + w + '" height="38" rx="19" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-size="23" font-weight="700" fill="#fff">' + esc(text) + "</text>";
  }

  /** Ball to flag only. Never a tee-to-flag line: we do not know where the golfer aimed. */
  function lcArrow(from, to) {
    var d = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (d < 54) return "";
    var ux = (to[0] - from[0]) / d, uy = (to[1] - from[1]) / d;
    var tx = to[0] - ux * 8, ty = to[1] - uy * 8;
    return '<path d="M' + (from[0] + ux * 20) + " " + (from[1] + uy * 20) + "L" + (tx - ux * 14) + " " + (ty - uy * 14) +
      '" stroke="#ffd34d" stroke-width="5" stroke-dasharray="11 8"/><path fill="#ffd34d" d="M' + tx + " " + ty +
      "L" + (tx - ux * 18 - uy * 9) + " " + (ty - uy * 18 + ux * 9) + "L" + (tx - ux * 18 + uy * 9) + " " + (ty - uy * 18 - ux * 9) + 'z"/>';
  }

  function lcPicture(card) {
    var raw = card.picture;
    if (!raw || !raw.videoUrl || !pt(raw.size) || !pt(raw.ball) || !isFinite(raw.at)) return "";
    var pic = { camera: raw.camera, size: pt(raw.size), ball: pt(raw.ball), flag: pt(raw.flag), flagTop: pt(raw.flagTop) };
    var view = lcView(pic);
    var b = view.at(pic.ball);
    var f = pic.flag ? view.at(pic.flag) : null;
    var top = pic.flagTop ? view.at(pic.flagTop) : null;
    var fall = (Array.isArray(raw.path) ? raw.path : []).map(pt).filter(Boolean).map(function (p) {
      return view.at(p).map(function (n) { return n.toFixed(1); }).join(",");
    });
    var above = f && b[1] < f[1] - 4 && Math.abs(b[0] - f[0]) < 190;
    var label = pic.camera === "tee" ? "Landed here" : card.distanceFt == null ? "Your ball" : Math.round(card.distanceFt) + " ft from the flag";
    var line = function (color, width) {
      return '<polyline points="' + fall.join(" ") + '" stroke="' + color + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
    };
    var pct = function (v, of) { return ((v * view.k) / of) * 100 + "%"; };
    return (
      '<figure class="lc-pic"><div class="lc-frame"><video src="' + esc(raw.videoUrl) + '" muted playsinline preload="metadata" aria-hidden="true" data-at="' + Number(raw.at) +
      '" style="width:' + pct(pic.size[0], LC_W) + ";left:" + pct(-view.x, LC_W) + ";top:" + pct(-view.y, LC_H) + '"></video>' +
      '<svg viewBox="0 0 ' + LC_W + " " + LC_H + '" fill="none" role="img" aria-label="' +
      (pic.camera === "hole" ? "Photo of the green with your ball and the flag marked" : "Photo from the tee with your landing spot and the flag marked") + '">' +
      (fall.length > 1 ? line("#0b1f14", 7) + line("#fff", 4) : "") +
      (f ? lcArrow(b, f) : "") +
      '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="15" stroke="#fff" stroke-width="4"/>' +
      lcPill(b[0], above ? b[1] - 40 : b[1] + 40, label, "#0f2a1b") +
      (top ? lcPill(top[0], top[1] - 18, "Flag", "#c8362f") : "") +
      '</svg><span class="lc-wait">Loading the picture…</span></div>' +
      (pic.camera === "hole" ? "<figcaption>Seen from behind the green, so left and right are swapped.</figcaption>" : "") +
      "</figure>"
    );
  }

  function wireLcPicture(mount) {
    var fig = mount.querySelector(".lc-pic");
    var v = fig && fig.querySelector("video");
    if (!v) return;
    var at = Number(v.dataset.at);
    var seek = function () {
      if (!isFinite(v.duration)) return;
      v.currentTime = Math.min(Math.max(at < 0 ? v.duration + at : at, 0.01), Math.max(v.duration - 0.05, 0));
    };
    v.addEventListener("seeked", function () { fig.classList.add("on"); });
    v.addEventListener("error", function () { fig.remove(); });
    v.addEventListener("loadedmetadata", seek);
    if (v.readyState >= 1) seek();
  }

  function fact(label, text) {
    return text ? '<div class="sc-fact"><dt>' + esc(label) + "</dt><dd>" + esc(text) + "</dd></div>" : "";
  }

  function renderLandCloser(raw) {
    var sec = document.getElementById("land-closer");
    var mount = document.getElementById("land-closer-mount");
    if (!sec || !mount) return null;
    var card = filterLandCloser(raw);
    sec.hidden = !card;
    mount.innerHTML = "";
    if (!card) return null;
    var title = document.getElementById("land-closer-title");
    if (title) title.textContent = card.title;
    var drill = card.drill && card.drill.title && card.drill.text
      ? '<details class="sc-drill"><summary>Drill: ' + esc(card.drill.title) + '</summary><div class="sc-drill-in"><p>' + esc(card.drill.text) + "</p></div></details>"
      : "";
    mount.innerHTML =
      '<div class="lc-grid">' + lcPicture(card) +
      '<div class="lc-words"><div class="lc-next"><span>On your next shot</span><b>' + esc(card.headline) + "</b><p>" + esc(card.nextShot) + "</p>" +
      (card.aimNote ? "<p>" + esc(card.aimNote) + "</p>" : "") + "</div>" +
      '<dl class="sc-facts">' + fact("What happened", card.whatHappened) + fact("What would have been closer", card.closer) + "</dl>" +
      drill + "</div></div>";
    wireLcPicture(mount);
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
    renderShotReview(ai && ai.shotReview, Boolean(renderLandCloser(ai && ai.landCloser)));
    var fix = renderFixFirst(ai && ai.fixFirst, shotId, userId);
    renderCompare(withoutPicture(ai && ai.swingCompare, fix && fix.picture && fix.picture.key), shotId, userId);
    renderPattern(ai && ai.swingPattern);
  }

  global.teeshotSwingSections = { apply: apply, filterCompare: filterCompare, drillVideoHtml: drillVideoHtml };
})(window);