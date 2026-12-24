(function () {
  if (document.body.dataset.page !== "home") return;
  if (!window.teeshotApi || !window.teeshotApi.contests) return;
  window.teeshotApi.contests
    .prizePot()
    .then(function (d) {
      document.querySelectorAll("[data-prize-pot]").forEach(function (el) {
        if (d && d.prizePot != null) {
          el.textContent = "$" + Math.round(d.prizePot).toLocaleString("en-US");
        }
      });
    })
    .catch(function () {});
})();