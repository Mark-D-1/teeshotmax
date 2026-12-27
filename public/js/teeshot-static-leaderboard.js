(function () {
  if (document.body.dataset.page !== "leaderboard") return;
  if (!window.teeshotApi) return;

  function load() {
    window.teeshotApi.leaderboard
      .live(1, 20)
      .then(function (data) {
        var tbody = document.querySelector(".lb-rows, .board-rows, tbody[data-live]");
        if (!tbody || !data.rows) return;
        var html = data.rows
          .slice(0, 20)
          .map(function (r) {
            var name = r.displayName || "Golfer";
            var ft = r.distanceFt != null ? r.distanceFt : r.distanceToPin;
            // One decimal, cut and never rounded, the same as the numbers inside the shot videos.
            var dist = ft != null ? (Math.floor(ft * 10 + 1e-6) / 10).toFixed(1) + " ft" : "—";
            return (
              "<tr><td>" +
              r.rank +
              "</td><td>" +
              name +
              "</td><td>" +
              (r.courseName || "") +
              "</td><td>" +
              dist +
              "</td></tr>"
            );
          })
          .join("");
        if (html) tbody.innerHTML = html;
        var pool = document.querySelector("[data-pool-amount]");
        if (pool && data.poolAmount != null) {
          pool.textContent = "$" + Math.round(data.poolAmount).toLocaleString("en-US");
        }
      })
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();