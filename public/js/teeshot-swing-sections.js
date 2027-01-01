(function (global) {
  var COMPARE_KEYS = { club_path: 1, posture: 1, hips: 1, best_swing: 1 };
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
   * A drill's 3D video with its picture as the cover. Nothing is downloaded until it is tapped; if the video cannot
   * play, the picture stays. Also used by teeshot-static-coaching.js.
   */
  function drillVideoHtml(url, poster, title) {
    return (
      '<div class="drill-video"><video src="' +
      esc(url) +
      '"' +
      (poster ? ' poster="' + esc(poster) + '"' : "") +
      ' preload="none" muted loop playsinline aria-label="' +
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
      var poster = e.target.getAttribute("poster");
      box.innerHTML = poster ? '<img src="' + esc(poster) + '" alt="">' : "";
      box.classList.remove("on");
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
      parts.push(drillVideoHtml(d.videoUrl, d.imageUrl, d.title));
    } else if (d.imageUrl) {
      parts.push(
        '<img class="sc-drill-img" src="' +
          esc(d.imageUrl) +
          '" alt="" loading="lazy">',
      );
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

  function apply(shot, shotId, userId) {
    var ai = shot && shot.aiCoach;
    renderCompare(ai && ai.swingCompare, shotId, userId);
    renderPattern(ai && ai.swingPattern);
  }

  global.teeshotSwingSections = { apply: apply, filterCompare: filterCompare, drillVideoHtml: drillVideoHtml };
})(window);