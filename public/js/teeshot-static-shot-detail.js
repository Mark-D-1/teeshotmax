(function () {
  var page = document.body.dataset.page;
  if (page !== "shot-result" && page !== "coaching") return;

  function sectionBase() {
    return (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web");
  }

  function shotIdFromUrl() {
    var m = location.pathname.match(/\/(?:shot-result|coaching)\/([^/?#]+)/);
    if (m && m[1]) return decodeURIComponent(m[1]);
    try {
      var q = new URLSearchParams(location.search).get("id");
      if (q) return q;
    } catch (e) {}
    try {
      return sessionStorage.getItem("teeshot_shot_id") || "";
    } catch (e2) {
      return "";
    }
  }

  function setDisplayHtml(el, value, unit) {
    if (!el) return;
    if (unit) el.innerHTML = value + ' <span class="u">' + unit + "</span>";
    else el.innerHTML = value;
  }

  function hideEl(el, hide) {
    if (!el) return;
    el.hidden = !!hide;
    el.style.display = hide ? "none" : "";
  }

  function applyResultPage(shot, shotId) {
    var sm = window.teeshotShotMedia;
    if (!sm) return;
    var data = sm.buildShotData(shot);
    var meta = document.querySelector(".sr-head .meta");
    if (meta) meta.textContent = sm.formatResultMeta(shot);

    var chy = document.querySelector(".sr-head .chy span:last-child");
    if (chy && data.hasHoleTag) chy.textContent = data.holeTag;
    var shotPill = document.getElementById("shot-pill-text");
    if (shotPill && data.hasHoleTag) shotPill.textContent = "TEE SHOT · " + data.holeTag;

    var pinB = document.querySelector(".stats .pin b.display");
    if (pinB) {
      if (data.hasPin) setDisplayHtml(pinB, data.pinValue, data.pinUnit || "ft");
      else hideEl(document.querySelector(".stats .pin"), !data.hasPin);
    }

    var isMobile = /^\/m(\/|$)/.test(location.pathname);
    var trio = document.querySelectorAll(".stats .trio > div");
    var anyUnmeasured = false;
    if (trio[0]) {
      if (data.hasBallSpeed) setDisplayHtml(trio[0].querySelector("b"), data.ballSpeedValue, data.ballSpeedUnit);
      else if (isMobile) { trio[0].hidden = false; setDisplayHtml(trio[0].querySelector("b"), "—"); anyUnmeasured = true; }
      else trio[0].hidden = true;
    }
    if (trio[1]) {
      if (data.hasTotalDistance) {
        setDisplayHtml(trio[1].querySelector("b"), data.totalDistanceValue, data.totalDistanceUnit);
      } else if (isMobile) { trio[1].hidden = false; setDisplayHtml(trio[1].querySelector("b"), "—"); anyUnmeasured = true; }
      else trio[1].hidden = true;
    }
    if (trio[2]) {
      if (data.hasLaunch) setDisplayHtml(trio[2].querySelector("b"), data.launchValue, "°");
      else if (isMobile) { trio[2].hidden = false; setDisplayHtml(trio[2].querySelector("b"), "—"); anyUnmeasured = true; }
      else trio[2].hidden = true;
    }
    var nmNote = document.querySelector(".stats .nm-note");
    if (nmNote) nmNote.hidden = !anyUnmeasured;

    var reel = sm.buildShotReel(shot);
    var rv = document.getElementById("rv");
    if (rv && reel.hasShotReel) {
      rv.src = reel.shotReelUrl;
      if (reel.shotReelPoster) rv.poster = reel.shotReelPoster;
    }

    var gate = sm.coachGate(shot);
    var coachSec = document.querySelector(".coach");
    var coachHref = shotId ? sectionBase() + "/coaching/" + encodeURIComponent(shotId) : "";
    var coachBtn = document.querySelector(".coach .btn.btn-white, a.coach");
    if (coachBtn && coachHref) {
      coachBtn.href = coachHref;
    }
    if (coachSec && !shot.aiCoachRequested && !gate.ready) {
      coachSec.hidden = true;
    }
    if (gate.score != null) {
      var title = document.getElementById("coach-title");
      if (title) title.textContent = isMobile ? "Your swing score" : "Your swing score: " + gate.score + "/100";
      var small = document.querySelector(".coach-top small");
      if (small && isMobile) small.textContent = "AI COACHING READY · SCORE " + gate.score;
      var ringB = document.querySelector(".coach .ring b");
      if (ringB) ringB.textContent = String(gate.score);
    }

    var shareBtn = document.getElementById("share");
    if (shareBtn && !shareBtn.dataset.wired && !shareBtn.dataset.mobileShareWired) {
      shareBtn.dataset.wired = "1";
      shareBtn.addEventListener("click", function () {
        var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
        if (!uid || !shotId) {
          window.teeshotToast("Sign in to share");
          return;
        }
        if (window.teeshotApi.shots.share) {
          window.teeshotApi.shots.share(uid, shotId).catch(function () {});
        }
        var url = location.href;
        var title = document.title || "TeeShot.ai";
        if (navigator.share) {
          navigator
            .share({ title: title, url: url })
            .catch(function (e) {
              if (e && e.name === "AbortError") return;
              fallbackCopy(url);
            });
          return;
        }
        fallbackCopy(url);
      });
    }

    function fallbackCopy(url) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(url)
          .then(function () {
            window.teeshotToast("Link copied");
          })
          .catch(function () {
            window.teeshotToast("Copy the link from your browser.");
          });
        return;
      }
      window.teeshotToast("Copy the link from your browser.");
    }
  }

  function applyCoachingPage(shot, shotId) {
    var sm = window.teeshotShotMedia;
    if (!sm) return;
    var model = sm.buildCoachingModel(shot);
    var meta = document.querySelector(".co-top .meta, .co-head .meta, .sr-head .meta");
    if (meta) meta.textContent = sm.formatResultMeta(shot);

    var back = document.querySelector(".back");
    var mobileCoaching = /^\/m(\/|$)/.test(location.pathname);
    var route = mobileCoaching && location.pathname.match(/^\/m\/coaching\/([^/?#]+)/);
    if (route) shotId = decodeURIComponent(route[1]);
    if (back && shotId) {
      back.href = sectionBase() + "/shot-result/" + encodeURIComponent(shotId);
    }
    var eyebrow = mobileCoaching && document.getElementById("coach-eyebrow");
    if (eyebrow) {
      var parts = [];
      var course = shot.courseName || shot.clubName || shot.facilityName;
      if (course) {
        course = String(course);
        parts.push(course.replace(/\s+(golf\s+club|golf\s+course|country\s+club|golf\s+links|golf)\s*$/i, "").trim() || course);
      }
      if (shot.holeNumber != null) parts.push("Hole " + shot.holeNumber);
      var when = shot.createdAt || shot.processedAt;
      if (when) {
        var date = new Date(when);
        if (!isNaN(date.getTime())) parts.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      }
      eyebrow.textContent = parts.join(" · ");
    }

    if (window.teeshotCoachingUI && window.teeshotCoachingUI.hydrate) {
      window.teeshotCoachingUI.hydrate(shot, model);
    }
  }

  /* mobile coaching: a skeleton covers the page until this swing's data is in */
  function revealCoaching() {
    var data = document.getElementById("coach-data");
    var skel = document.getElementById("coach-skel");
    if (data) data.hidden = false;
    if (skel) skel.hidden = true;
  }

  function coachingNote(message, href, label) {
    var skel = document.getElementById("coach-skel");
    if (!skel) return;
    skel.className = "shot-note";
    skel.setAttribute("aria-label", message);
    skel.textContent = message + " ";
    var a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    skel.appendChild(a);
  }

  /* the menu's "AI Coaching" has no swing id: open the latest coached swing */
  function openLatestCoaching(uid) {
    window.teeshotApi.shots
      .list(uid, 50, 0)
      .then(function (res) {
        var coached = (res.shots || []).filter(function (s) {
          return s.aiCoachRequested;
        });
        coached.sort(function (a, b) {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
        if (coached[0]) {
          location.replace(sectionBase() + "/coaching/" + encodeURIComponent(coached[0].shotId));
          return;
        }
        coachingNote("No coached swings yet.", sectionBase() + "/play", "Add AI Coaching to your next swing");
      })
      .catch(function () {
        coachingNote("Could not load your coaching.", sectionBase() + "/my-swings", "Go to My Swings");
      });
  }

  function load() {
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    var shotId = shotIdFromUrl();
    var hasSkeleton = page === "coaching" && document.getElementById("coach-skel");
    if (hasSkeleton) {
      var back = document.querySelector(".back");
      if (/\/coaching\/?$/.test(location.pathname)) {
        if (back) {
          back.href = sectionBase() + "/my-swings";
          back.lastChild.textContent = "Back to My Swings";
        }
        if (uid && window.teeshotApi) openLatestCoaching(uid);
        else coachingNote("Log in to see your coaching.", sectionBase() + "/login", "Log in");
        return;
      }
      if (back && shotId) back.href = sectionBase() + "/shot-result/" + encodeURIComponent(shotId);
      if (!uid) coachingNote("Log in to see your coaching.", sectionBase() + "/login", "Log in");
    }
    if (!uid || !shotId || !window.teeshotApi) {
      if (!shotId) window.teeshotToast("Missing swing id");
      return;
    }
    try {
      sessionStorage.setItem("teeshot_shot_id", shotId);
    } catch (e) {}
    window.teeshotApi.shots
      .get(uid, shotId)
      .then(function (shot) {
        if (page === "shot-result") applyResultPage(shot, shotId);
        else {
          applyCoachingPage(shot, shotId);
          revealCoaching();
        }
      })
      .catch(function (err) {
        if (page === "coaching") {
          coachingNote("Could not load your coaching.", location.pathname, "Reload");
        }
        window.teeshotToast((err && err.message) || "Could not load swing");
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();