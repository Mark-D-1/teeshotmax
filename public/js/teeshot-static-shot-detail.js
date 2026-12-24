(function () {
  var page = document.body.dataset.page;
  if (page !== "shot-result" && page !== "coaching") return;

  function sectionBase() {
    return document.body.dataset.section === "m" ? "/m" : "/web";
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

    var pinB = document.querySelector(".stats .pin b.display");
    if (pinB) {
      if (data.hasPin) setDisplayHtml(pinB, data.pinValue, data.pinUnit || "ft");
      else hideEl(document.querySelector(".stats .pin"), !data.hasPin);
    }

    var trio = document.querySelectorAll(".stats .trio > div");
    if (trio[0]) {
      if (data.hasBallSpeed) setDisplayHtml(trio[0].querySelector("b"), data.ballSpeedValue, data.ballSpeedUnit);
      else trio[0].hidden = true;
    }
    if (trio[1]) {
      if (data.hasTotalDistance) {
        setDisplayHtml(trio[1].querySelector("b"), data.totalDistanceValue, data.totalDistanceUnit);
      } else trio[1].hidden = true;
    }
    if (trio[2]) {
      if (data.hasLaunch) setDisplayHtml(trio[2].querySelector("b"), data.launchValue, "°");
      else trio[2].hidden = true;
    }

    var reel = sm.buildShotReel(shot);
    var rv = document.getElementById("rv");
    if (rv && reel.hasShotReel) {
      rv.src = reel.shotReelUrl;
      if (reel.shotReelPoster) rv.poster = reel.shotReelPoster;
    }

    var gate = sm.coachGate(shot);
    var coachSec = document.querySelector(".coach");
    var coachBtn = document.querySelector(".coach .btn.btn-white");
    if (coachBtn && shotId) {
      coachBtn.href = sectionBase() + "/coaching/" + encodeURIComponent(shotId);
    }
    if (coachSec && !shot.aiCoachRequested && !gate.ready) {
      coachSec.hidden = true;
    }
    if (gate.score != null) {
      var title = document.getElementById("coach-title");
      if (title) title.textContent = "Your swing score: " + gate.score + "/100";
      var ringB = document.querySelector(".coach .ring b");
      if (ringB) ringB.textContent = String(gate.score);
    }

    var shareBtn = document.getElementById("share");
    if (shareBtn && !shareBtn.dataset.wired) {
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
    if (back && shotId) {
      back.href = sectionBase() + "/shot-result/" + encodeURIComponent(shotId);
    }

    if (window.teeshotCoachingUI && window.teeshotCoachingUI.hydrate) {
      window.teeshotCoachingUI.hydrate(shot, model);
    }
  }

  function load() {
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    var shotId = shotIdFromUrl();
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
        else applyCoachingPage(shot, shotId);
      })
      .catch(function (err) {
        window.teeshotToast((err && err.message) || "Could not load swing");
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();