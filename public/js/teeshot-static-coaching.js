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
    if (tipKind) {
      // Only a real result ("Fix", "Good") gets a label. "Work on" stood on every step, also the fine ones.
      var label = /^(fix|good)$/i.test(String(s.kind || "")) ? s.kind : "";
      tipKind.textContent = label;
      tipKind.hidden = !label;
    }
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
    var ring = document.querySelector(".score .ring");
    if (ring && scoreNum != null) ring.setAttribute("aria-label", "Swing score " + Math.round(scoreNum) + " out of 100");
    if (scoreNum != null && arc) {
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
    var workOn = (model.scoreChips || []).slice(0, 3);
    if (chips) {
      chips.innerHTML = workOn
        .map(function (c) {
          return "<li>" + esc(c.label) + (isMobile ? "" : " · <b>" + esc(c.status) + "</b>") + "</li>";
        })
        .join("");
      chips.hidden = !workOn.length;
    }
    if (focusRow) focusRow.hidden = !workOn.length;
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
        (d.video && videoHtml ? " drill--video" : " drill--text") +
        '">' +
        (d.video && videoHtml ? videoHtml(d.video, d.title) : "") +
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
      if (window.teeshotLazyVideo) window.teeshotLazyVideo(tv, model.swingTraceUrl);
      else tv.src = model.swingTraceUrl;
    } else if (traceSec && !model.hasSwingTrace) {
      traceSec.hidden = true;
    }
    var narrative =
      (typeof shot.aiCoach === "object" && shot.aiCoach && shot.aiCoach.narrative) ||
      "";
    if (!narrative && model.hasTips && model.TIPS[0]) narrative = model.TIPS[0].what || "";
    var saw = document.querySelector("#trace .saw p:last-child, #trace .saw > p:not(.kick):not(.eyebrow)");
    if (saw && narrative) saw.textContent = narrative;
  }

  /* no score, no video and no tips: say why instead of showing empty blocks */
  function showWaiting(waiting, model) {
    var box = $("coach-wait");
    if (!box) return;
    box.hidden = !waiting;
    if (!waiting) return;
    var failed = /^(failed|cancelled|skipped)$/.test(model.status || "");
    var words = !model.requested
      ? ["No AI Coaching on this swing", "AI Coaching was not added to this swing."]
      : failed
        ? ["No coaching for this swing", "We could not make the coaching for this swing."]
        : ["Your coaching is being prepared", "It will show here when it is ready. Check back soon."];
    if (failed) {
      var status = $("coach-status");
      var pill = $("coach-pill-text");
      if (status) status.textContent = "Not available";
      if (pill) pill.textContent = "AI Coach · Not available";
    }
    box.querySelector("b").textContent = words[0];
    box.querySelector("p").textContent = words[1];
  }

  function hydrate(shot, model) {
    initPlayerOnce();
    applyScore(model);

    var sv = $("sv");
    if (sv && model.videoUrl) {
      sv.src = model.videoUrl;
      if (model.poster) sv.poster = model.poster;
      sv.addEventListener("loadeddata", function () { document.documentElement.style.removeProperty("--shot-pic"); }, { once: true });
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

    // a section this swing has no data for stays out of the page
    var drop = function (selector, gone) {
      var el = document.querySelector(selector);
      if (el) el.hidden = Boolean(gone);
    };
    var noScore = !model.scoreValue || model.scoreValue === "—";
    drop(".score", noScore);
    drop("#tip", !steps.length);
    drop("#rail", !steps.length);
    drop("#steps .nav3", steps.length < 2);
    drop("#steps-vid", !model.videoUrl);
    // the phone page has no step-by-step block, so tips alone do not fill it
    var hasStepBlock = Boolean($("rail"));
    var waiting = noScore && !model.videoUrl && !(hasStepBlock && model.hasTips);
    drop("#steps", waiting || (!model.videoUrl && !steps.length));
    showWaiting(waiting, model);
    drop("#drills", !model.hasDrills);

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

    // phone: the advice card, a review, a trace or a drill is coaching too, so the page is not "waiting"
    if (waiting && !hasStepBlock && document.querySelector(".blk:not([hidden]), #fix-first:not([hidden])")) {
      waiting = false;
      showWaiting(false, model);
    }

    if (model.showPending && !waiting) {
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