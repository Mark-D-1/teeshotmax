(function () {
  function sectionBase() {
    return (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web");
  }

  function applySignedIn(profile) {
    if (!profile) return;
    var name = profile.name || profile.firstName || "Player";
    var initial = (name.charAt(0) || "P").toUpperCase();
    document.querySelectorAll(".who .av").forEach(function (el) {
      el.textContent = initial;
    });
    document.querySelectorAll(".who b").forEach(function (el) {
      el.textContent = name;
    });
    document.querySelectorAll(".who small").forEach(function (el) {
      if (el.textContent && /log\s*in/i.test(el.textContent)) {
        el.textContent = "Signed in";
      }
    });
    document.querySelectorAll(".guest-badge").forEach(function (el) {
      el.textContent = initial;
    });
    document.querySelectorAll(".guest strong").forEach(function (el) {
      el.textContent = name;
    });
    document.querySelectorAll(".guest strong + span").forEach(function (el) {
      el.textContent = "Signed in";
    });
    document.querySelectorAll(".site-head .who").forEach(function (el) {
      if (el.childNodes.length && el.childNodes[1]) {
        el.childNodes[1].textContent = name;
      }
    });
    document.body.classList.add("signed-in");
    document.body.classList.remove("signed-out");
  }

  function applyGuest() {
    document.querySelectorAll(".who .av").forEach(function (el) {
      el.textContent = "G";
    });
    document.querySelectorAll(".who b").forEach(function (el) {
      el.textContent = "Guest";
    });
    document.querySelectorAll(".who small").forEach(function (el) {
      el.textContent = "Log in to play";
    });
    document.querySelectorAll(".guest-badge").forEach(function (el) {
      el.textContent = "G";
    });
    document.querySelectorAll(".guest strong").forEach(function (el) {
      el.textContent = "Guest";
    });
    document.querySelectorAll(".guest strong + span").forEach(function (el) {
      el.textContent = "Log in to play";
    });
    document.body.classList.remove("signed-in");
    document.body.classList.add("signed-out");
  }

  function wireDrawerAuth() {
    var b = sectionBase();
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    document.querySelectorAll("#drawer a.out").forEach(function (a) {
      if (uid) {
        a.textContent = "Log out";
        a.classList.add("out");
        a.setAttribute("href", b + "/login");
      } else {
        a.textContent = "Log in";
        a.classList.remove("out");
        a.setAttribute("href", b + "/login");
      }
    });
    document.querySelectorAll("#drawer .btn-flag, #drawer .btn-red").forEach(function (btn) {
      if (!btn.closest(".drawer-panel") && !btn.closest(".panel")) return;
      if (/log\s*in/i.test(btn.textContent || "")) {
        btn.setAttribute("href", b + "/login");
      }
    });
  }

  function apply(profile) {
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    if (uid && profile) applySignedIn(profile);
    else if (!uid) applyGuest();
    wireDrawerAuth();
  }

  window.teeshotApplyProfileToDom = apply;

  function boot() {
    if (window.teeshotStorage && window.teeshotStorage.syncAuthCookie) {
      window.teeshotStorage.syncAuthCookie();
    }
    var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
    if (!uid) {
      applyGuest();
      wireDrawerAuth();
      return;
    }
    var cached =
      window.teeshotStorage && window.teeshotStorage.getProfile
        ? window.teeshotStorage.getProfile()
        : null;
    if (cached) apply(cached);
    else apply({ name: "Player" });
    if (window.teeshotRefreshProfile) {
      window.teeshotRefreshProfile().then(function (p) {
        if (p) apply(p);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") boot();
  });
})();