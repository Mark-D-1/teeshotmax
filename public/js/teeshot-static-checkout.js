(function () {
  // Temporary: mobile custom checkout is disabled while Stripe payment handling is being set up.
  if (/^\/m\/checkout(?:\.html)?\/?$/.test(window.location.pathname)) return;
  if (document.body.dataset.page !== "checkout") return;

  function money(n) {
    return "$" + Number(n).toFixed(2).replace(/\.00$/, ".00");
  }

  function readSelection() {
    var sel = {
      hio: false,
      ctp: false,
      putt: false,
      coach: false,
      amt: 20,
      course: "Glen Eagle Golf Club",
    };
    try {
      var p = new URLSearchParams(location.search);
      if (p.get("course")) sel.course = p.get("course");
      if (p.get("hio")) {
        sel.hio = true;
        sel.amt = Number(p.get("hio")) || 20;
      }
      if (p.get("ctp") === "1" || p.get("ctp") === "true") sel.ctp = true;
      if (p.get("putt") === "1" || p.get("putt") === "true") sel.putt = true;
      if (p.get("coaching") === "1" || p.get("coaching") === "true") {
        sel.coach = true;
      }
      var raw = sessionStorage.getItem("teeshot_checkout");
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          if (saved.hio) sel.hio = true;
          if (saved.ctp) sel.ctp = true;
          if (saved.putt) sel.putt = true;
          if (saved.coach) sel.coach = true;
          if (saved.amt != null) sel.amt = Number(saved.amt) || sel.amt;
          if (saved.course) sel.course = saved.course;
        }
      }
    } catch (e) {}
    var games = (sel.hio ? 1 : 0) + (sel.ctp ? 1 : 0) + (sel.putt ? 1 : 0);
    var betAmount = sel.hio ? sel.amt : 0;
    var contestFee = sel.ctp ? 10 : 0;
    var coachFee = sel.coach && games ? 2 : 0;
    var longestPuttFee = sel.putt ? 10 : 0;
    return {
      sel: sel,
      games: games,
      betAmount: betAmount,
      contestFee: contestFee,
      coachFee: coachFee,
      longestPuttFee: longestPuttFee,
      chargeAmount: betAmount + contestFee + coachFee + longestPuttFee,
      potentialPayout: Math.min(Math.round(betAmount * 400), 1000000),
    };
  }

  function injectStyles() {
    if (document.getElementById("ts-checkout-stripe-css")) return;
    var s = document.createElement("style");
    s.id = "ts-checkout-stripe-css";
    s.textContent =
      ".ts-checkout-mock{display:none!important}" +
      "#teeshot-stripe-shell{margin-top:4px}" +
      "#teeshot-stripe-payment{min-height:200px;width:100%}" +
      "#teeshot-stripe-payment iframe{width:100%!important;max-width:100%}" +
      "#teeshot-stripe-express{min-height:48px;margin-bottom:8px}" +
      ".express .wallets{display:grid;gap:10px}" +
      ".express .wallet{display:none}" +
      ".ts-stripe-test-hint{margin:0 0 14px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,225,77,.45);background:rgba(255,225,77,.12);color:var(--mist,#EEF5EF);font-size:.875rem;line-height:1.45}" +
      ".ts-stripe-test-hint strong{color:var(--flag,#FFE14D)}" +
      ".ts-stripe-test-hint code{font:600 .8125rem/1.3 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.25);padding:2px 6px;border-radius:6px}" +
      "@keyframes tsSuccessOverlayIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes tsSuccessCardIn{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}" +
      "@keyframes tsSuccessPop{0%{transform:scale(.2)}70%{transform:scale(1.08)}100%{transform:scale(1)}}" +
      ".ts-pay-success-overlay{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:24px;background:rgba(7,26,15,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:tsSuccessOverlayIn .4s ease}" +
      ".ts-pay-success-card{max-width:420px;width:100%;padding:32px 28px 28px;border-radius:20px;background:var(--pine-2,#12351F);border:1px solid var(--line,#24472F);box-shadow:0 30px 80px rgba(0,0,0,.5);text-align:center;animation:tsSuccessCardIn .55s cubic-bezier(.2,.7,.2,1) .05s both}" +
      ".ts-pay-success-card .ok-badge{width:64px;height:64px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;background:var(--fairway,#0B6B2F);box-shadow:0 0 0 4px rgba(255,225,77,.35);animation:tsSuccessPop .55s cubic-bezier(.3,1.5,.5,1) .2s both}" +
      ".ts-pay-success-card .ok-badge svg{width:32px;height:32px;color:#fff}" +
      ".ts-pay-success-card h2{font-family:var(--display,Impact,sans-serif);font-style:italic;font-weight:900;font-size:2.25rem;line-height:1;margin:0 0 10px;text-transform:uppercase;color:#fff}" +
      ".ts-pay-success-card h2 .ac{color:var(--flag,#FFE14D)}" +
      ".ts-pay-success-card p{margin:0;color:var(--sage,#B5CBBC);font-size:1.0625rem;line-height:1.45}" +
      ".ts-pay-success-card .count{margin-top:18px;font-size:.875rem;color:var(--sage,#B5CBBC)}" +
      ".ts-pay-success-card .btn{margin-top:22px;width:100%;min-height:52px}" +
      ".paid.ts-paid-reveal{animation:tsSuccessCardIn .6s cubic-bezier(.2,.7,.2,1) both}";
    document.head.appendChild(s);
  }

  function renderOrder(info) {
    var items = [];
    if (info.sel.hio) {
      items.push({
        img: "/media/hero-greentheme.jpg",
        cls: "",
        title: "Hole in One",
        sub: "Jackpot · entry $" + info.betAmount,
        price: info.betAmount,
      });
    }
    if (info.sel.ctp) {
      items.push({
        img: "/media/game-closest-to-pin.jpg",
        cls: "",
        title: "Closest to the Pin",
        sub: "Daily pool",
        price: 10,
      });
    }
    if (info.sel.putt) {
      items.push({
        img: "/media/game-longest-putt.jpg",
        cls: "",
        title: "Longest Putt",
        sub: "Daily pool",
        price: 10,
      });
    }
    if (info.sel.coach && info.games > 0) {
      items.push({
        img: "/media/game-ai-coaching.jpg",
        cls: " top",
        title: "AI Coach and Drills",
        sub: "Swing score, tips & drills",
        price: 2,
      });
    }

    var ul = document.querySelector("#order .items");
    if (ul && items.length) {
      ul.innerHTML = items
        .map(function (it) {
          return (
            "<li><img class=\"" +
            it.cls +
            '" src="' +
            it.img +
            '" alt="" width="240" height="240"/>' +
            "<span><b>" +
            it.title +
            "</b><small>" +
            it.sub +
            "</small></span>" +
            '<span class="p">' +
            money(it.price) +
            "</span></li>"
          );
        })
        .join("");
    }

    var totalEl = document.querySelector("#order .total b");
    if (totalEl) totalEl.textContent = money(info.chargeAmount);

    var where = document.querySelector(".co-head .where");
    if (where) {
      where.innerHTML =
        "<b>" +
        (info.sel.course || "Glen Eagle Golf Club") +
        "</b> · Hole 7 · Par 3";
    }

    var pay = document.getElementById("pay");
    if (pay) {
      pay.innerHTML =
        "Pay " +
        money(info.chargeAmount) +
        ' <svg class="i" aria-hidden="true"><use href="#i-arrow"/></svg>';
    }

    var paidAmt = document.querySelector("#paid .paid-amt span:last-child");
    if (paidAmt) paidAmt.textContent = money(info.chargeAmount);

    window.__TEESHOT_CHECKOUT_INFO__ = info;
  }

  function prepStripeMounts() {
    injectStyles();

    var payView = document.getElementById("pay-view");
    if (!payView) return;

    var express = payView.querySelector(".express");
    if (express) {
      var wallets = express.querySelector(".wallets");
      if (wallets && !document.getElementById("teeshot-stripe-express")) {
        wallets.innerHTML = "";
        var ex = document.createElement("div");
        ex.id = "teeshot-stripe-express";
        wallets.appendChild(ex);
      }
      var note = express.querySelector(".note");
      if (note) note.id = "teeshot-stripe-express-note";
    }

    var form = document.getElementById("form");
    if (!form) return;

    form.querySelectorAll(".field, .row2, .err").forEach(function (el) {
      el.classList.add("ts-checkout-mock");
    });

    if (!document.getElementById("teeshot-stripe-shell")) {
      var shell = document.createElement("div");
      shell.id = "teeshot-stripe-shell";
      var mount = document.createElement("div");
      mount.id = "teeshot-stripe-payment";
      shell.appendChild(mount);
      var st = document.createElement("p");
      st.id = "teeshot-pay-status";
      st.className = "note";
      st.style.marginTop = "12px";
      shell.appendChild(st);
      var payBtn = document.getElementById("pay");
      if (payBtn) form.insertBefore(shell, payBtn);
      else form.appendChild(shell);
    }
  }

  function hookForm() {
    var form = document.getElementById("form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (typeof window.teeshotConfirmPay === "function") {
        window.teeshotConfirmPay();
      }
    });
  }

  function boot() {
    var info = readSelection();
    if (!info.games) {
      var base = (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/play";
      window.location.replace(base);
      return;
    }
    renderOrder(info);
    prepStripeMounts();
    hookForm();
    if (window.__STRIPE_PK__ && window.__STRIPE_PK__.indexOf("pk_test_") === 0) {
      window.teeshotShowStripeTestHint();
    }
  }

  window.teeshotPrepCheckout = prepStripeMounts;

  function swingsUrl() {
    return typeof window.teeshotPageFor === "function"
      ? window.teeshotPageFor("swings")
      : (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/my-swings";
  }

  window.teeshotPaymentSuccess = function (opts) {
    opts = opts || {};
    var payView = document.getElementById("pay-view");
    var order = document.getElementById("order");
    var paid = document.getElementById("paid");
    var grid = document.getElementById("co-grid");
    var chy = document.getElementById("chy-state");
    if (payView) payView.hidden = true;
    if (order) order.hidden = true;
    if (grid) grid.classList.add("done");
    if (chy) chy.textContent = "Done";
    if (opts.how && document.getElementById("paid-how")) {
      document.getElementById("paid-how").textContent = opts.how;
    }
    if (paid) {
      paid.hidden = false;
      paid.classList.add("ts-paid-reveal");
    }
    var dest = swingsUrl();
    var existing = document.getElementById("ts-pay-success-overlay");
    if (existing) existing.remove();

    var overlay = document.createElement("div");
    overlay.id = "ts-pay-success-overlay";
    overlay.className = "ts-pay-success-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "ts-success-title");
    overlay.innerHTML =
      '<div class="ts-pay-success-card">' +
      '<span class="ok-badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
      '<h2 id="ts-success-title">You\'re <span class="ac">in!</span></h2>' +
      "<p>Walk to the tee and take your shot.</p>" +
      '<p class="count">Opening My Swings in <b id="ts-redirect-s">5</b> seconds…</p>' +
      '<button type="button" class="btn btn-red" id="ts-go-swings">Go to My Swings</button>' +
      "</div>";
    document.body.appendChild(overlay);

    var sec = 5;
    var tick = document.getElementById("ts-redirect-s");
    var timer = setInterval(function () {
      sec--;
      if (tick) tick.textContent = String(sec);
      if (sec <= 0) clearInterval(timer);
    }, 1000);

    function go() {
      clearInterval(timer);
      location.href = dest;
    }
    document.getElementById("ts-go-swings").addEventListener("click", go);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) go();
    });
    setTimeout(go, 5000);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.teeshotShowStripeTestHint = function () {
    var pk = window.__STRIPE_PK__ || "";
    if (pk.indexOf("pk_test_") !== 0) return;
  if (document.getElementById("teeshot-stripe-test-hint")) return;
    var shell = document.getElementById("teeshot-stripe-shell");
    var mount = document.getElementById("teeshot-stripe-payment");
    if (!shell || !mount) return;
    var hint = document.createElement("div");
    hint.id = "teeshot-stripe-test-hint";
    hint.className = "ts-stripe-test-hint";
    hint.setAttribute("role", "note");
    hint.innerHTML =
      "<strong>Stripe test mode</strong>" +
      "<p>Use card <code>4242 4242 4242 4242</code> · any future expiry · any 3-digit CVC (ZIP/postal: any).</p>" +
      "<p>3D Secure test: <code>4000 0027 6000 3184</code></p>";
    shell.insertBefore(hint, mount);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();