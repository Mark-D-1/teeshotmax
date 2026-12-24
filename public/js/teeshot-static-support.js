(function () {
  if (document.body.dataset.page !== "support") return;
  if (!window.teeshotApi) return;

  function boot() {
    window.teeshotApi.support
      .categories()
      .then(function (res) {
        var sel = document.querySelector("select[name=category], #category");
        if (!sel || !res.categories) return;
        res.categories.forEach(function (c) {
          var opt = document.createElement("option");
          opt.value = c.key;
          opt.textContent = c.label;
          sel.appendChild(opt);
        });
      })
      .catch(function () {});

    var form = document.querySelector("form[data-support], #support-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var uid = window.teeshotStorage && window.teeshotStorage.getUserId();
      var body = {
        userId: uid || undefined,
        category: String(fd.get("category") || "other"),
        description: String(fd.get("description") || fd.get("message") || ""),
        subject: String(fd.get("subject") || ""),
        contactName: String(fd.get("name") || ""),
      };
      window.teeshotApi.support
        .createTicket(body)
        .then(function () {
          window.teeshotToast("Support ticket submitted");
          form.reset();
        })
        .catch(function (err) {
          window.teeshotToast((err && err.message) || "Could not send ticket");
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();