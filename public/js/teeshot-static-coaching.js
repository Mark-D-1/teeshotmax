(function () {
  if (document.body.dataset.page !== "coaching") return;

  var $ = function (id) {
    return document.getElementById(id);
  };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vertical = matchMedia("(min-width: 901px)");
  var steps = [];
  var cur = 0;
  var shown = -1;
  var dur = 18;
  var posIndex = 0;
  var posSlides = [];
  var playerReady = false;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function modelSteps(model) {
    var raw = model.STEPS || [];
    var tips = model.TIPS || [];
    var sorted = raw.slice().sort(function (a, b) {
      return (a.time || 0) - (b.time || 0);
    });
    if (!sorted.length) return [];
    return sorted.map(function (s, i) {
      var label = s.title || s.tag || "Step " + (i + 1);
      var t = typeof s.time === "number" && isFinite(s.time) ? s.time : i * 2.5;
      var kind = s.tag || (tips[i] && tips[i].kind) || "COACH";
      return {
        name: label,
        label: label,
        from: t,
        at: t,
        cue: s.text || "",
        kind: kind,
      };
    });
  }

  function ends() {
    return steps.map(function (s, i) {
      return i < steps.length - 1 ? steps[i + 1].from : dur;
    });
  }

  function showStep(i) {
    if (i === shown || !steps[i]) return;
    cur = shown = i;
    var s = steps[i];
    var tipCount = $("tip-count");
    if (tipCount) tipCount.textContent = "Step " + (i + 1) + " of " + steps.length;
    var tipTitle = $("tip-title");
    if (tipTitle) tipTitle.textContent = s.label;
    var tipCue = $("tip-cue");
    if (tipCue) tipCue.textContent = s.cue;
    var tipKind = $("tip-kind");
    if (tipKind) tipKind.textContent = s.kind || "COACH";
    var tip = $("tip");
    if (tip) tip.setAttribute("aria-labelledby", "tab-" + i);
    var rail = $("rail");
    if (!rail) return;
    var chips = rail.children;
    for (var j = 0; j < chips.length; j++) {
      chips[j].setAttribute("aria-selected", j === i);
      chips[j].tabIndex = j === i ? 0 : -1;
    }
    if (rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({
        left: chips[i].offsetLeft - (rail.clientWidth - chips[i].offsetWidth) / 2,
        behavior: calm ? "auto" : "smooth",
      });
    }
    var prev = $("prev");
    var next = $("next");
    if (prev) prev.setAttribute("aria-disabled", i === 0);
    if (next) next.setAttribute("aria-disabled", i === steps.length - 1);
  }

  function goStep(i, seek) {
    showStep(i);
    var v = $("sv");
    if (seek && v && steps[i]) {
      v.currentTime = steps[i].at;
      paintSegs();
    }
  }

  function paintSegs() {
    var v = $("sv");
    var segs = $("segs");
    if (!v || !segs || !steps.length) return;
    var t = v.currentTime;
    var e = ends();
    var children = segs.children;
    for (var i = 0; i < children.length; i++) {
      var p =
        t >= e[i]
          ? "100%"
          : t <= steps[i].from
            ? "0%"
            : (((t - steps[i].from) / (e[i] - steps[i].from)) * 100).toFixed(1) + "%";
      children[i].style.setProperty("--p", p);
    }
    var k = 0;
    for (var j = 0; j < steps.length; j++) {
      if (t >= steps[j].from) k = j;
    }
    showStep(k);
  }

  function buildStepUi() {
    var segs = $("segs");
    var rail = $("rail");
    if (!segs || !rail || !steps.length) return;
    var e = ends();
    segs.innerHTML = steps
      .map(function (s, i) {
        var flex = (e[i] - s.from).toFixed(2);
        return (
          '<button type="button" aria-label="Go to step ' +
          (i + 1) +
          ", " +
          esc(s.name) +
          '" style="flex:' +
          flex +
          '"><i></i></button>'
        );
      })
      .join("");
    rail.innerHTML = steps
      .map(function (s, i) {
        return (
          '<button type="button" role="tab" id="tab-' +
          i +
          '" aria-selected="' +
          (i === 0) +
          '" aria-controls="tip" tabindex="' +
          (i === 0 ? 0 : -1) +
          '"><span>' +
          (i + 1) +
          "</span>" +
          esc(s.name) +
          "</button>"
        );
      })
      .join("");
    rail.setAttribute("aria-orientation", vertical.matches ? "vertical" : "horizontal");
    var chips = rail.children;
    for (var i = 0; i < chips.length; i++) {
      (function (idx) {
        chips[idx].addEventListener("click", function () {
          goStep(idx, true);
        });
        chips[idx].addEventListener("keydown", function (ev) {
          var d =
            ev.key === "ArrowRight" || ev.key === "ArrowDown"
              ? 1
              : ev.key === "ArrowLeft" || ev.key === "ArrowUp"
                ? -1
                : 0;
          var to =
            ev.key === "Home" ? 0 : ev.key === "End" ? steps.length - 1 : idx + d;
          if ((d || ev.key === "Home" || ev.key === "End") && steps[to]) {
            goStep(to, true);
            chips[to].focus();
            ev.preventDefault();
          }
        });
      })(i);
    }
    for (var b = 0; b < segs.children.length; b++) {
      (function (idx) {
        segs.children[idx].addEventListener("click", function () {
          goStep(idx, true);
        });
      })(b);
    }
    showStep(0);
  }

  function wireVideo(vid, btn, full, onTime) {
    if (!vid || !btn || !full) return;
    var userPaused = calm;
    var sync = function () {
      var p = !vid.paused;
      btn.setAttribute("aria-label", p ? "Pause video" : "Play video");
      btn.innerHTML =
        '<svg aria-hidden="true"><use href="#' + (p ? "i-pause" : "i-tri") + '"/></svg>';
    };
    vid.addEventListener("play", sync);
    vid.addEventListener("pause", sync);
    btn.addEventListener("click", function () {
      if (vid.paused) {
        userPaused = false;
        vid.play().catch(function () {});
      } else {
        userPaused = true;
        vid.pause();
      }
    });
    vid.addEventListener("click", function () {
      btn.click();
    });
    full.addEventListener("click", function () {
      var f =
        vid.requestFullscreen || vid.webkitRequestFullscreen || vid.webkitEnterFullscreen;
      if (f) f.call(vid);
    });
    if (onTime) vid.addEventListener("timeupdate", onTime);
    new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !userPaused) vid.play().catch(function () {});
          else if (!e.isIntersecting && !vid.paused) vid.pause();
        });
      },
      { threshold: 0.5 }
    ).observe(vid);
    sync();
  }

  function initPlayerOnce() {
    if (playerReady) return;
    playerReady = true;
    var v = $("sv");
    if (v) {
      v.addEventListener("loadedmetadata", function () {
        if (isFinite(v.duration) && v.duration > 0) {
          dur = v.duration;
          buildStepUi();
        }
      });
      v.addEventListener("timeupdate", paintSegs);
      v.addEventListener("seeked", paintSegs);
    }
    var prev = $("prev");
    var next = $("next");
    if (prev) prev.addEventListener("click", function () {
      if (cur > 0) goStep(cur - 1, true);
    });
    if (next) next.addEventListener("click", function () {
      if (cur < steps.length - 1) goStep(cur + 1, true);
    });
    vertical.addEventListener("change", function () {
      var rail = $("rail");
      if (rail) rail.setAttribute("aria-orientation", vertical.matches ? "vertical" : "horizontal");
    });
    wireVideo(v, $("sv-play"), $("sv-full"));
    var tv = $("tv");
    wireVideo(tv, $("tv-play"), $("tv-full"), function () {
      var bar = $("tv-bar");
      if (bar && tv.duration) bar.style.width = (tv.currentTime / tv.duration) * 100 + "%";
    });
  }

  function picCls() {
    return /^\/m(\/|$)/.test(location.pathname) ? "side" : "side-pic";
  }

  function youFigure(pos) {
    var label = pos.name || pos.title || "Position";
    var cls = picCls();
    return (
      '<figure class="' +
      cls +
      '" style="margin:0">' +
      '<img src="' +
      esc(pos.youImg) +
      '" alt="You at ' +
      esc(label) +
      '" width="450" height="600" loading="lazy" decoding="async">' +
      '<figcaption class="chy"><span>You</span><span>' +
      esc(label) +
      "</span></figcaption></figure>"
    );
  }

  function proFigure(pos) {
    var label = pos.name || pos.title || "Position";
    var proLabel = pos.proLabel || "Pro · " + label;
    var cls = picCls();
    if (pos.hasProImage && pos.proImg) {
      return (
        '<figure class="' +
        cls +
        '" style="margin:0">' +
        '<img src="' +
        esc(pos.proImg) +
        '" alt="Tour pro at ' +
        esc(label) +
        '" width="450" height="600" loading="lazy" decoding="async">' +
        '<figcaption class="chy"><span>Pro</span><span>' +
        esc(label) +
        "</span></figcaption></figure>"
      );
    }
    return (
      '<div class="' +
      cls +
      ' pro">' +
      '<svg aria-hidden="true"><use href="#i-golfer"/></svg>' +
      "<b>" +
      esc(proLabel) +
      "</b>" +
      "<small>The tour pro reference shows here when it is ready.</small></div>"
    );
  }

  function renderPos(i) {
    posIndex = i;
    var pos = posSlides[i];
    if (!pos) return;
    var wrap = document.querySelector("#vs .vs");
    if (wrap) wrap.innerHTML = youFigure(pos) + proFigure(pos);
    var capTitle = document.querySelector("#vs .pos-cap b, #vs .vs-cap .pos-cap b");
    var capCount = document.querySelector("#vs .pos-cap span, #vs .vs-cap .pos-cap span");
    if (capTitle) capTitle.textContent = pos.name || pos.title || "Setup";
    if (capCount) {
      capCount.textContent = "Position " + (i + 1) + " of " + posSlides.length;
    }
    var capP =
      document.querySelector("#vs .vs-cap p") ||
      document.querySelector("#vs .pos-cap + p");
    if (capP && pos.text) capP.textContent = pos.text;
    var dots = $("pos-dots");
    if (dots) {
      var dch = dots.children;
      for (var d = 0; d < dch.length; d++) {
        dch[d].setAttribute("aria-selected", d === i);
      }
    }
    var prev = $("pos-prev");
    var next = $("pos-next");
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i >= posSlides.length - 1;
  }

  function ensurePosNav() {
    if ($("pos-nav") || !document.getElementById("vs")) return;
    var nav = document.createElement("div");
    nav.className = "nav3";
    nav.id = "pos-nav";
    nav.style.marginTop = "12px";
    nav.innerHTML =
      '<button class="sq" type="button" id="pos-prev" aria-label="Previous position"><svg aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<span id="pos-dots" role="tablist" aria-label="Positions"></span>' +
      '<button class="sq" type="button" id="pos-next" aria-label="Next position"><svg aria-hidden="true"><use href="#i-right"/></svg></button>';
    var vs = document.getElementById("vs");
    var cap = vs.querySelector(".vs-cap") || vs.querySelector(".pos-cap");
    if (cap && cap.parentNode) cap.parentNode.insertBefore(nav, cap.nextSibling);
    else vs.appendChild(nav);
    $("pos-prev").addEventListener("click", function () {
      if (posIndex > 0) renderPos(posIndex - 1);
    });
    $("pos-next").addEventListener("click", function () {
      if (posIndex < posSlides.length - 1) renderPos(posIndex + 1);
    });
  }

  function applyScore(model) {
    var isMobile = /^\/m(\/|$)/.test(location.pathname);
    var scoreNum = model.scoreValue && model.scoreValue !== "—" ? Number(model.scoreValue) : null;
    var ringB = document.querySelector(".score-top .ring b, .score-row .ring b");
    if (ringB && scoreNum != null) ringB.textContent = String(Math.round(scoreNum));
    var of = document.querySelector(".score-top .of, .score-id .of");
    if (of && scoreNum != null) {
      of.textContent = isMobile ? Math.round(scoreNum) + "/100" : Math.round(scoreNum) + " out of 100";
    }
    var band = document.querySelector(".band-pill");
    if (band && model.skillBand && model.skillBand !== "—") band.textContent = model.skillBand;
    var marker = document.querySelector(".score .marker");
    if (marker && scoreNum != null) marker.style.left = Math.min(100, Math.max(0, scoreNum)) + "%";
    var arc = document.querySelector(".score-top .ring circle:last-of-type, .score-row .ring circle:last-of-type");
    if (isMobile && scoreNum != null && arc) {
      var r = Number(arc.getAttribute("r") || 25);
      var circ = 2 * Math.PI * r;
      arc.setAttribute("stroke-dasharray", ((circ * scoreNum) / 100).toFixed(2) + " " + circ.toFixed(2));
      var at = scoreNum >= 70 ? 2 : scoreNum >= 45 ? 1 : 0;
      document.querySelectorAll(".score .scale-bar i, .score .scale-lbl span").forEach(function (el, i) {
        el.classList.toggle("on", i % 3 === at);
      });
    }
    var chips = document.querySelector(".score .chips");
    var focusRow = document.getElementById("focus-row");
    if (chips && model.scoreChips && model.scoreChips.length) {
      if (isMobile) {
        var workOn = model.scoreChips.filter(function (c) {
          return /work|focus|fix/i.test(String(c.status || ""));
        });
        var list = workOn.length ? workOn.slice(0, 3) : model.scoreChips.slice(0, 3);
        chips.innerHTML = list
          .map(function (c) {
            return "<li>" + esc(c.label) + "</li>";
          })
          .join("");
        if (focusRow) focusRow.hidden = false;
      } else {
        chips.innerHTML = model.scoreChips
          .map(function (c) {
            return "<li>" + esc(c.label) + " · <b>" + esc(c.status) + "</b></li>";
          })
          .join("");
      }
    } else if (isMobile && focusRow) {
      focusRow.hidden = true;
    }
    var chy = document.querySelector(".chy span:last-child");
    if (chy && model.coachStatusLabel) chy.textContent = model.coachStatusLabel;
    var pill = document.getElementById("coach-pill-text");
    if (pill && model.coachStatusLabel) pill.textContent = "AI Coach · " + model.coachStatusLabel;
  }

  function applyDrills(model) {
    var sec = document.getElementById("drills");
    if (!sec || !model.DRILLS || !model.DRILLS.length) return;
    var head = sec.querySelector(".ph, .h2");
    var sub = sec.querySelector(".sub");
    var videoHtml = window.teeshotSwingSections && window.teeshotSwingSections.drillVideoHtml;
    var html = "";
    model.DRILLS.forEach(function (d, i) {
      var stepsHtml = (d.steps || [])
        .map(function (line) {
          return "<li>" + esc(line) + "</li>";
        })
        .join("");
      html +=
        '<article class="drill' +
        (d.video && videoHtml ? " drill--video" : "") +
        '">' +
        (d.video && videoHtml
          ? videoHtml(d.video, d.img, d.title)
          : '<img src="' + esc(d.img || "") + '" alt="" width="450" height="600" loading="lazy">') +
        "<div>" +
        '<p class="kick eyebrow" style="margin:0">Drill ' +
        (i + 1) +
        " of " +
        model.DRILLS.length +
        "</p>" +
        (d.why ? "<p class=\"small muted\">" + esc(d.why) + "</p>" : "") +
        "<b>" +
        esc(d.title) +
        "</b>" +
        (d.text ? "<p>" + esc(d.text) + "</p>" : "") +
        "<ol>" +
        (stepsHtml || "<li>Follow the coach tip on this drill.</li>") +
        "</ol>" +
        (d.reps ? "<p class=\"small\"><b>Reps:</b> " + esc(d.reps) + "</p>" : "") +
        "</div></article>";
    });
    var keep = "";
    if (head) keep += head.outerHTML;
    if (sub) keep += sub.outerHTML;
    sec.innerHTML = keep + html;
  }

  function applyTrace(model, shot) {
    var sm = window.teeshotShotMedia;
    var tv = $("tv");
    var traceSec = document.getElementById("trace");
    if (model.hasSwingTrace && tv && model.swingTraceUrl) {
      tv.src = model.swingTraceUrl;
    } else if (traceSec && !model.hasSwingTrace) {
      traceSec.hidden = true;
    }
    var narrative =
      (typeof shot.aiCoach === "object" && shot.aiCoach && shot.aiCoach.narrative) ||
      "";
    if (!narrative && model.TIPS && model.TIPS[0]) narrative = model.TIPS[0].what || "";
    var saw = document.querySelector("#trace .saw p:last-child, #trace .saw > p:not(.kick):not(.eyebrow)");
    if (saw && narrative) saw.textContent = narrative;
  }

  function hydrate(shot, model) {
    initPlayerOnce();
    applyScore(model);

    var sv = $("sv");
    if (sv && model.videoUrl) {
      sv.src = model.videoUrl;
      if (model.poster) sv.poster = model.poster;
      sv.load();
    }

    steps = modelSteps(model);
    var kick = document.querySelector("#steps .kick, #steps .eyebrow");
    if (kick) {
      kick.textContent =
        steps.length > 1 ? "Your swing in " + steps.length + " steps" : "Your swing coaching";
    }
    if (steps.length) buildStepUi();
    else paintSegs();

    // mobile: a section this swing has no data for stays out of the page
    var mobile = /^\/m(\/|$)/.test(location.pathname);
    var drop = function (selector, gone) {
      var el = document.querySelector(selector);
      if (el && mobile && gone) el.hidden = true;
    };
    var noScore = !model.scoreValue || model.scoreValue === "—";
    drop(".score", noScore);
    drop("#tip", !steps.length);
    drop("#rail", !steps.length);
    drop("#steps .nav3", steps.length < 2 && !model.hasSwingTrace);
    drop("#steps-vid", !model.videoUrl);
    drop("#steps", !model.videoUrl && !steps.length);
    drop("#vs", !model.hasPositions);
    drop("#drills", !model.hasDrills);

    posSlides = document.getElementById("vs") ? (model.POS || []) : [];
    if (posSlides.length) {
      ensurePosNav();
      var dots = $("pos-dots");
      if (dots) {
        dots.innerHTML = posSlides
          .map(function (_, i) {
            return (
              '<button type="button" role="tab" aria-selected="' +
              (i === 0) +
              '" aria-label="Position ' +
              (i + 1) +
              '"></button>'
            );
          })
          .join("");
        for (var i = 0; i < dots.children.length; i++) {
          (function (idx) {
            dots.children[idx].addEventListener("click", function () {
              renderPos(idx);
            });
          })(i);
        }
      }
      renderPos(0);
    }

    applyTrace(model, shot);
    if (window.teeshotSwingSections && window.teeshotSwingSections.apply) {
      var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
      var sid = "";
      try {
        sid = sessionStorage.getItem("teeshot_shot_id") || "";
      } catch (eSid) {}
      if (!sid) {
        var m = location.pathname.match(/\/coaching\/([^/?#]+)/);
        if (m && m[1]) sid = decodeURIComponent(m[1]);
      }
      window.teeshotSwingSections.apply(shot, sid, uid);
    }
    applyDrills(model);
    var saw = document.querySelector("#trace .saw p:last-child");
    drop("#trace .saw", !saw || !saw.textContent.trim());
    drop("#trace", !model.hasSwingTrace && !(saw && saw.textContent.trim()));
    drop("#trace .vid", !model.hasSwingTrace);
    drop("#trace .legend", !model.hasSwingTrace);
    var fix = document.querySelector('#steps a[href="#trace"]');
    if (fix && mobile) fix.style.visibility = model.hasSwingTrace ? "" : "hidden";

    if (model.showPending) {
      window.teeshotToast("AI coaching is still preparing for this swing.");
    }
  }

  window.teeshotCoachingUI = { hydrate: hydrate };

  function boot() {
    initPlayerOnce();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();