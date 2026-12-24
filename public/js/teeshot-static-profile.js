(function () {
  function apply(profile) {
    if (!profile) return;
    var name = profile.name || profile.firstName || "Player";
    var initial = (name.charAt(0) || "P").toUpperCase();
    document.querySelectorAll(".who .av").forEach(function (el) {
      el.textContent = initial;
    });
    document.querySelectorAll(".who b").forEach(function (el) {
      el.textContent = name;
    });
    document.body.classList.add("signed-in");
  }

  window.teeshotApplyProfileToDom = apply;

  function boot() {
    if (window.teeshotStorage && window.teeshotStorage.syncAuthCookie) {
      window.teeshotStorage.syncAuthCookie();
    }
    var cached =
      window.teeshotStorage && window.teeshotStorage.getProfile
        ? window.teeshotStorage.getProfile()
        : null;
    if (cached) apply(cached);
    if (window.teeshotRefreshProfile) window.teeshotRefreshProfile();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();