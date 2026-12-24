(function () {
  if (document.body.dataset.page !== "find-course") return;
  if (!window.teeshotApi) return;

  window.teeshotApi.leaderboard
    .courses()
    .then(function (res) {
      var list = document.querySelector("[data-course-list], .course-list");
      if (!list || !res.courses) return;
      list.innerHTML = res.courses
        .map(function (c) {
          return (
            '<li><button type="button" class="course-opt" data-course="' +
            c.replace(/"/g, "&quot;") +
            '">' +
            c +
            "</button></li>"
          );
        })
        .join("");
    })
    .catch(function () {});
})();