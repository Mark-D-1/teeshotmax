(function () {
  // Temporary: mobile custom checkout is disabled while Stripe payment handling is being set up.
  if (/^\/m\/checkout(?:\.html)?\/?$/.test(window.location.pathname)) return;
  var stripe = null;
  var elements = null;
  var paymentElement = null;
  var expressElement = null;
  var clientSecret = null;
  var paymentIntentId = null;
  var betDetails = null;
  var chargeAmount = 0;
  var mounting = false;
  var paying = false;

  function toast(msg) {
    if (typeof window.teeshotToast === "function") window.teeshotToast(msg);
    else alert(msg);
  }

  function statusEl() {
    return document.getElementById("teeshot-pay-status");
  }

  function setStatus(msg) {
    var el = statusEl();
    if (el) el.textContent = msg || "";
  }

  function loadStripeJs() {
    if (window.Stripe) return Promise.resolve(window.Stripe);
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://js.stripe.com/v3/";
      s.onload = function () {
        if (window.Stripe) resolve(window.Stripe);
        else reject(new Error("Stripe.js failed to load"));
      };
      s.onerror = function () {
        reject(new Error("Could not load Stripe.js"));
      };
      document.head.appendChild(s);
    });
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

  function appearance() {
    return {
      theme: "stripe",
      variables: {
        colorPrimary: "#0B6B2F",
        borderRadius: "12px",
        fontFamily: "IBM Plex Sans, system-ui, sans-serif",
      },
    };
  }

  function finishSucceeded(intentId) {
    var userId = window.teeshotStorage && window.teeshotStorage.getUserId();
    return window.teeshotApi.payments
      .confirm({
        paymentIntentId: intentId || paymentIntentId,
        userId: userId,
        betDetails: betDetails,
      })
      .then(function () {
        try {
          sessionStorage.removeItem("teeshot_checkout");
          sessionStorage.removeItem("teeshot_payment_intent");
        } catch (e3) {}
        if (window.teeshotStorage && window.teeshotStorage.markBetPaid) {
          window.teeshotStorage.markBetPaid();
        }
        paying = false;
        if (typeof window.teeshotPaymentSuccess === "function") {
          window.teeshotPaymentSuccess({
            how: "Paid securely",
            amount: chargeAmount,
          });
          return;
        }
        location.href =
          typeof window.teeshotPageFor === "function"
            ? window.teeshotPageFor("swings")
            : (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/my-swings";
      });
  }

  function setupMobilePaymentOptions() {
    if (!/^\/m\/checkout(?:\/|\.html)?$/.test(location.pathname)) return null;
    var view = document.getElementById("pay-view");
    var express = view && view.querySelector(".express");
    if (!view || !express) return null;
    var toggle = document.getElementById("teeshot-more-payments");
    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.id = "teeshot-more-payments";
      toggle.setAttribute("aria-controls", "teeshot-stripe-secondary teeshot-stripe-shell");
      var secondary = document.createElement("div");
      secondary.id = "teeshot-stripe-secondary";
      express.insertAdjacentElement("afterend", toggle);
      toggle.insertAdjacentElement("afterend", secondary);

      var style = document.createElement("style");
      style.textContent =
        "#teeshot-stripe-express{width:100%}" +
        "#teeshot-more-payments{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;margin:12px 0 0;padding:10px 14px;border:1px solid currentColor;border-color:rgba(100,130,110,.45);border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:left}" +
        "#teeshot-more-payments svg{width:18px;height:18px;flex:none;transition:transform .2s}" +
        "#teeshot-more-payments[aria-expanded=true] svg{transform:rotate(180deg)}" +
        "#teeshot-stripe-secondary{margin-top:12px}" +
        "#teeshot-stripe-secondary:empty{display:none}" +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) .express>.or," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open)>.card>.or," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) #teeshot-stripe-secondary," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) #teeshot-stripe-payment," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) #teeshot-stripe-test-hint," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) #pay," +
        "#pay-view.ts-pay-mobile:not(.ts-pay-open) #form>.secure{display:none!important}" +
        "#pay-view.ts-pay-mobile.no-primary-wallets #teeshot-stripe-express{display:none!important}" +
        "#pay-view.ts-pay-mobile #teeshot-stripe-express-note{margin:8px 0 0}";
      document.head.appendChild(style);
    }
    view.classList.add("ts-pay-mobile");
    var currentToggle = toggle;
    function setOpen(open) {
      view.classList.toggle("ts-pay-open", open);
      currentToggle.setAttribute("aria-expanded", open ? "true" : "false");
      currentToggle.innerHTML =
        "<span>" + (open ? "Fewer payment options" : "More payment options") + "</span>" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    }
    setOpen(view.classList.contains("ts-pay-open"));
    currentToggle.onclick = function () {
      view.dataset.paymentToggled = "1";
      setOpen(currentToggle.getAttribute("aria-expanded") !== "true");
    };
    return { view: view, setOpen: setOpen };
  }

  function mountElements() {
    var mobilePayments = setupMobilePaymentOptions();
    var mountHost = document.getElementById("teeshot-stripe-payment");
    var expressHost = document.getElementById("teeshot-stripe-express");
    var expressNote = document.getElementById("teeshot-stripe-express-note");
    if (!mountHost) throw new Error("Card field missing");

    elements = stripe.elements({
      clientSecret: clientSecret,
      appearance: appearance(),
    });

    if (expressHost) {
      expressHost.innerHTML = "";
      try {
        var expressOptions = {
          buttonHeight: 48,
          paymentMethods: {
            applePay: "always",
            googlePay: "always",
            link: "auto",
            paypal: "auto",
          },
        };
        if (mobilePayments) {
          expressOptions.paymentMethodOrder = ["apple_pay", "google_pay"];
          expressOptions.layout = { maxRows: 2, maxColumns: 1, overflow: "never" };
          expressOptions.paymentMethods = {
            applePay: "always",
            googlePay: "always",
            link: "never",
            paypal: "never",
            klarna: "never",
            amazonPay: "never",
          };
        }
        expressElement = elements.create("expressCheckout", expressOptions);
        expressElement.mount(expressHost);
        expressElement.on("ready", function (event) {
          var methods = event && event.availablePaymentMethods;
          var any =
            methods &&
            (methods.applePay ||
              methods.googlePay ||
              methods.link ||
              methods.paypal);
          if (mobilePayments) {
            any = !!(methods && (methods.applePay || methods.googlePay));
            mobilePayments.view.classList.toggle("no-primary-wallets", !any);
            if (expressNote) {
              expressNote.textContent = any ? "" : "Apple Pay and Google Pay are not available in this browser. Use another payment option below.";
            }
            if (!any && !mobilePayments.view.dataset.paymentToggled) mobilePayments.setOpen(true);
          }
          if (expressNote) expressNote.hidden = !!any;
        });
        if (mobilePayments) {
          expressElement.on("loaderror", function () {
            mobilePayments.view.classList.add("no-primary-wallets");
            if (expressNote) {
              expressNote.hidden = false;
              expressNote.textContent = "Apple Pay and Google Pay are not available in this browser. Use another payment option below.";
            }
            if (!mobilePayments.view.dataset.paymentToggled) mobilePayments.setOpen(true);
          });
        }
        expressElement.on("click", function (event) {
          if (event && typeof event.resolve === "function") event.resolve();
        });
        expressElement.on("confirm", function () {
          if (paying) return;
          paying = true;
          setStatus("Confirming wallet payment…");
          stripe
            .confirmPayment({
              elements: elements,
              redirect: "if_required",
              confirmParams: {
                return_url: location.origin + "/pay",
              },
            })
            .then(function (result) {
              if (result.error) throw new Error(result.error.message);
              var intent = result.paymentIntent;
              if (intent && intent.status !== "succeeded") {
                throw new Error("Payment not completed (" + intent.status + ")");
              }
              return finishSucceeded((intent && intent.id) || paymentIntentId);
            })
            .catch(function (err) {
              paying = false;
              setStatus((err && err.message) || "Payment failed");
              toast((err && err.message) || "Payment failed");
            });
        });
        if (expressNote) expressNote.hidden = false;
      } catch (expressErr) {
        expressElement = null;
        if (expressNote) {
          expressNote.hidden = false;
          if (mobilePayments) expressNote.textContent = "Apple Pay and Google Pay are not available in this browser. Use another payment option below.";
        }
        if (mobilePayments) {
          mobilePayments.view.classList.add("no-primary-wallets");
          mobilePayments.setOpen(true);
        }
      }
    }

    if (mobilePayments) {
      var secondaryHost = document.getElementById("teeshot-stripe-secondary");
      if (secondaryHost) {
        secondaryHost.innerHTML = "";
        try {
          var secondaryElements = stripe.elements({
            clientSecret: clientSecret,
            appearance: appearance(),
          });
          var secondaryExpress = secondaryElements.create("expressCheckout", {
            buttonHeight: 48,
            layout: { maxRows: 3, maxColumns: 1, overflow: "never" },
            paymentMethodOrder: ["link", "klarna", "paypal", "amazon_pay"],
            paymentMethods: {
              applePay: "never",
              googlePay: "never",
              link: "auto",
              klarna: "auto",
              paypal: "auto",
            },
          });
          secondaryExpress.mount(secondaryHost);
          secondaryExpress.on("click", function (event) {
            if (event && typeof event.resolve === "function") event.resolve();
          });
          secondaryExpress.on("confirm", function () {
            if (paying) return;
            paying = true;
            setStatus("Confirming wallet payment…");
            stripe.confirmPayment({
              elements: secondaryElements,
              redirect: "if_required",
              confirmParams: { return_url: location.origin + "/pay" },
            }).then(function (result) {
              if (result.error) throw new Error(result.error.message);
              var intent = result.paymentIntent;
              if (intent && intent.status !== "succeeded") {
                throw new Error("Payment not completed (" + intent.status + ")");
              }
              return finishSucceeded((intent && intent.id) || paymentIntentId);
            }).catch(function (err) {
              paying = false;
              setStatus((err && err.message) || "Payment failed");
              toast((err && err.message) || "Payment failed");
            });
          });
        } catch (secondaryErr) {
          // The standard Payment Element below still provides the other payment methods.
          secondaryHost.innerHTML = "";
        }
      }
    }

    mountHost.innerHTML = "";
    paymentElement = elements.create("payment", {
      layout: "tabs",
      wallets: {
        applePay: "never",
        googlePay: "never",
      },
      paymentMethodOrder: mobilePayments ? ["card", "link", "klarna", "paypal"] : ["card", "link"],
    });
    paymentElement.mount(mountHost);
    setStatus("");
    if (typeof window.teeshotShowStripeTestHint === "function") {
      window.teeshotShowStripeTestHint();
    }
  }

  function mountPayment() {
  if (
    window.__ROUTE__ !== "pay" &&
    (!document.body || document.body.dataset.page !== "checkout")
  ) {
    return;
  }
    if (typeof window.teeshotPrepCheckout === "function") {
      window.teeshotPrepCheckout();
    }
    var host = document.getElementById("teeshot-stripe-payment");
    if (!host) return;
    if (mounting) return;
    if (paymentElement && host.childNodes.length) return;

    if (clientSecret && stripe && !host.childNodes.length) {
      mountElements();
      return;
    }

    var userId = window.teeshotStorage && window.teeshotStorage.getUserId();
    if (!userId) {
      if (typeof window.teeshotRequireAuthForRoute === "function") {
        window.teeshotRequireAuthForRoute("pay");
      }
      return;
    }

    var pk = window.__STRIPE_PK__ || "";
    if (!pk) {
      setStatus("Stripe publishable key is missing.");
      return;
    }
    if (!window.teeshotApi || !window.teeshotApi.payments) {
      setStatus("Payment API not ready.");
      return;
    }

    var info = readSelection();
    if (!info.games) {
      toast("Pick a game to enter");
      location.href =
        typeof window.teeshotPageFor === "function"
          ? window.teeshotPageFor("play")
          : (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/play";
      return;
    }

    chargeAmount = info.chargeAmount;
    betDetails = {
      betAmount: info.betAmount,
      contestFee: info.contestFee,
      potentialPayout: info.potentialPayout,
      totalAmount: info.chargeAmount,
      contestEnrolled: info.sel.ctp,
      courseName: info.sel.course,
      holeNumber: 7,
      par: 3,
      paymentMethod: "card",
      agreedToTerms: true,
      allowPublicVideo: false,
      aiCoachRequested: info.sel.coach && info.games > 0,
      longestPutt: info.sel.putt,
    };

    mounting = true;
    setStatus("Preparing secure payment…");

    loadStripeJs()
      .then(function (StripeCtor) {
        stripe = StripeCtor(pk);
        return window.teeshotApi.payments.eligibility(userId);
      })
      .then(function (elig) {
        if (elig && elig.canPlaceBet === false) {
          throw new Error(
            (elig && (elig.message || elig.reason)) ||
              "You cannot place a bet right now",
          );
        }
        return window.teeshotApi.payments.createIntent({
          amount: chargeAmount,
          userId: userId,
          betDetails: betDetails,
        });
      })
      .then(function (res) {
        clientSecret = res.clientSecret;
        paymentIntentId = res.paymentIntentId;
        try {
          sessionStorage.setItem(
            "teeshot_payment_intent",
            JSON.stringify({
              paymentIntentId: paymentIntentId,
              clientSecret: clientSecret,
              betDetails: betDetails,
            }),
          );
        } catch (e2) {}
        mountElements();
      })
      .catch(function (err) {
        setStatus((err && err.message) || "Could not start payment");
        toast((err && err.message) || "Could not start payment");
      })
      .then(function () {
        mounting = false;
      });
  }

  function confirmPay() {
    if (paying) return;
    var userId = window.teeshotStorage && window.teeshotStorage.getUserId();
    if (!userId) {
      toast("Log in to pay");
      location.href =
        typeof window.teeshotPageFor === "function"
          ? window.teeshotPageFor("auth")
          : "/account";
      return;
    }
    if (!stripe || !elements || !clientSecret) {
      toast("Payment form is still loading");
      mountPayment();
      return;
    }
    paying = true;
    setStatus("Confirming payment…");
    stripe
      .confirmPayment({
        elements: elements,
        redirect: "if_required",
        confirmParams: {
          return_url: location.origin + "/pay",
        },
      })
      .then(function (result) {
        if (result.error) throw new Error(result.error.message);
        var intent = result.paymentIntent;
        if (intent && intent.status !== "succeeded") {
          throw new Error("Payment not completed (" + intent.status + ")");
        }
        return finishSucceeded((intent && intent.id) || paymentIntentId);
      })
      .catch(function (err) {
        paying = false;
        setStatus((err && err.message) || "Payment failed");
        toast((err && err.message) || "Payment failed");
      });
  }

  window.teeshotConfirmPay = confirmPay;

  var prev = window.__TEESHOT_REDRAW__;
  window.__TEESHOT_REDRAW__ = function () {
    paymentElement = null;
    expressElement = null;
    if (typeof prev === "function") prev();
    setTimeout(mountPayment, 0);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(mountPayment, 200);
    });
  } else {
    setTimeout(mountPayment, 200);
  }
})();
