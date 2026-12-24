(function () {
  if (document.body.dataset.page !== "play") return;
  if (window.teeshotRequireAuthForRoute && !window.teeshotRequireAuthForRoute("play")) {
    return;
  }

  function readSelection() {
    var on = function (label) {
      var el = document.querySelector('.game[aria-label="' + label + '"]');
      return el && el.getAttribute("aria-checked") === "true";
    };
    var amtEl = document.querySelector(".game[aria-label=\"Hole in One\"] .amt");
    var amt = 20;
    if (amtEl) {
      var n = parseInt(amtEl.textContent.replace(/\D/g, ""), 10);
      if (!isNaN(n)) amt = n;
    }
    return {
      hio: on("Hole in One"),
      ctp: on("Closest to Pin"),
      putt: on("Longest Putt"),
      coach: on("AI Coaching"),
      amt: amt,
      course: "Glen Eagle Golf Club",
    };
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target && e.target.closest("a.btn-cta, a.btn.btn-cta");
      if (!a || !a.href || a.href.indexOf("checkout") === -1) return;
      e.preventDefault();
      if (!window.teeshotRequireAuthForRoute("pay")) return;
      var sel = readSelection();
      var games =
        (sel.hio ? 1 : 0) + (sel.ctp ? 1 : 0) + (sel.putt ? 1 : 0);
      if (!games) {
        window.teeshotToast("Pick at least one game");
        return;
      }
      try {
        sessionStorage.setItem("teeshot_checkout", JSON.stringify(sel));
      } catch (err) {}
      var base =
        document.body.dataset.section === "m" ? "/m/checkout" : "/web/checkout";
      location.href = base;
    },
    true,
  );
})();