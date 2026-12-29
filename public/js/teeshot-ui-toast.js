(function (global) {
  function ensureToastEl() {
    var el = document.getElementById("teeshot-ui-toast");
    if (el) return el;
    el = document.createElement("div");
    el.id = "teeshot-ui-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
    return el;
  }

  if (!document.getElementById("teeshot-ui-toast-css")) {
    var s = document.createElement("style");
    s.id = "teeshot-ui-toast-css";
    s.textContent =
      "#teeshot-ui-toast{position:fixed;left:50%;bottom:28px;z-index:9999;max-width:min(420px,92vw);padding:14px 18px;border-radius:14px;background:var(--pine-2,#12351F);color:var(--white,#fff);border:1px solid var(--line,#24472F);box-shadow:0 16px 40px rgba(0,0,0,.45);font:600 .9375rem/1.4 var(--body,system-ui,sans-serif);transform:translate(-50%,120%);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.2,.7,.2,1),opacity .35s}" +
      "#teeshot-ui-toast.on{transform:translate(-50%,0);opacity:1}";
    document.head.appendChild(s);
  }

  global.teeshotToast = function (msg) {
    var loginToast = document.getElementById("toast");
    if (loginToast && document.body.dataset.page === "login") {
      loginToast.textContent = msg;
      loginToast.classList.add("on");
      setTimeout(function () {
        loginToast.classList.remove("on");
      }, 2600);
      return;
    }
    var el = ensureToastEl();
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(function () {
      el.classList.remove("on");
    }, 3200);
  };
})(typeof window !== "undefined" ? window : globalThis);