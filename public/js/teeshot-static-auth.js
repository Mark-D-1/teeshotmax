(function () {
  var $ = function (id) {
    return document.getElementById(id);
  };
  if (!$("send") && !$("verify")) return;

  var STUB =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
  var COPY = {
    mobile: ["Enter contest", "Log in to play", 0],
    code: ["Enter contest", "Enter your code", 1],
    name: ["Enter contest", "Set up your profile", 2],
    face: ["Enter contest", "One quick face check", 3],
    verified: ["All set", "You're verified", 4],
  };
  var LABELS = ["Mobile", "Code", "Name", "Face"];
  var screen = "mobile";
  var country = "US";

  function show(name) {
    screen = name;
    var c = COPY[name];
    document.querySelectorAll("[data-screen]").forEach(function (s) {
      s.hidden = s.dataset.screen !== name;
    });
    if ($("eyebrow")) $("eyebrow").textContent = c[0];
    if ($("title")) $("title").textContent = c[1];
    if ($("steps")) {
      $("steps").hidden = name === "verified";
      $("steps").innerHTML = LABELS.map(function (l, i) {
        var st = i < c[2] ? "done" : i === c[2] ? "cur" : "";
        return (
          '<li class="' +
          st +
          '"' +
          (st === "cur" ? ' aria-current="step"' : "") +
          "><span class=\"dot\">" +
          (st === "done" ? "✓" : i + 1) +
          "</span>" +
          l +
          "</li>"
        );
      }).join("");
    }
  }

  function digitsOf() {
    return ($("ph") && $("ph").value.replace(/\D/g, "").slice(0, 10)) || "";
  }

  function fmtPhone(d, cc) {
    if (cc === "IN") {
      return d.length > 5 ? d.slice(0, 5) + " " + d.slice(5) : d;
    }
    if (d.length > 6) {
      return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
    }
    if (d.length > 3) return "(" + d.slice(0, 3) + ") " + d.slice(3);
    return d;
  }

  function applyCountry(cc) {
    country = cc === "IN" ? "IN" : "US";
    if ($("cc-chip")) $("cc-chip").textContent = country;
    if ($("cc-dial")) $("cc-dial").textContent = country === "IN" ? "+91" : "+1";
    if ($("cc")) {
      $("cc").setAttribute(
        "aria-label",
        country === "IN"
          ? "Country code: India, plus 91. Tap to change."
          : "Country code: US and Canada, plus 1. Tap to change.",
      );
    }
    if ($("ph")) {
      $("ph").placeholder =
        country === "IN" ? "98765 43210" : "(555) 000-0000";
      $("ph").value = fmtPhone(digitsOf(), country);
    }
    var inC = country === "IN";
    if ($("zip-lbl")) $("zip-lbl").textContent = inC ? "PIN code" : "ZIP or postal code";
    if ($("zip")) $("zip").placeholder = inC ? "560001" : "12345";
    if ($("zip-err-t")) {
      $("zip-err-t").textContent = inC
        ? "Enter your 6-digit PIN code."
        : "Enter a 5-digit ZIP code or a postal code like A1A 1A1.";
    }
    if ($("note-zip")) $("note-zip").textContent = inC ? "PIN code" : "ZIP";
  }

  function toggleCountry() {
    applyCountry(country === "US" ? "IN" : "US");
  }

  if ($("cc")) $("cc").addEventListener("click", toggleCountry);
  if ($("ph")) {
    $("ph").addEventListener("input", function () {
      $("ph").value = fmtPhone(digitsOf(), country);
      var err = $("ph-err");
      if (err && digitsOf().length === 10) err.hidden = true;
    });
    $("ph").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && $("send")) $("send").click();
    });
  }
  applyCountry(country);

  function busy(btn, on, label) {
    if (!btn) return;
    if (on) {
      btn.setAttribute("aria-busy", "true");
      btn.dataset.html = btn.innerHTML;
      btn.innerHTML =
        '<span class="spin" aria-hidden="true"></span>' + (label || "…");
    } else {
      btn.removeAttribute("aria-busy");
      if (btn.dataset.html) btn.innerHTML = btn.dataset.html;
    }
  }

  var startScreen =
    (document.body.dataset.start && document.body.dataset.start) || "mobile";
  if (startScreen === "code") show("code");
  else if (startScreen === "name") show("name");
  else if (startScreen === "face" || startScreen === "camera") show("face");
  else if (startScreen === "verified") show("verified");
  else show("mobile");

  function codeErr(on) {
    var err = $("code-err");
    var wrap = $("digits");
    if (err) err.hidden = !on;
    if (wrap) wrap.classList.toggle("bad", on);
  }

  function clearCode() {
    document.querySelectorAll(".digit").forEach(function (b) {
      b.value = "";
    });
    codeErr(false);
  }

  function wireDigitBoxes() {
    document.querySelectorAll(".ts-demo-note").forEach(function (n) {
      n.remove();
    });
    var boxes = Array.prototype.slice.call(document.querySelectorAll(".digit"));
    if (!boxes.length) return;
    boxes.forEach(function (b, i) {
      b.setAttribute("maxlength", "1");
      b.addEventListener("input", function () {
        var d = b.value.replace(/\D/g, "");
        if (d.length > 1) {
          d.slice(0, 4 - i)
            .split("")
            .forEach(function (ch, k) {
              if (boxes[i + k]) boxes[i + k].value = ch;
            });
          var next = Math.min(i + d.length, boxes.length - 1);
          if (boxes[next]) boxes[next].focus();
        } else {
          b.value = d;
          if (d && i < boxes.length - 1) boxes[i + 1].focus();
        }
        if (codeDigits().length === 4) codeErr(false);
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !b.value && i > 0) {
          boxes[i - 1].value = "";
          boxes[i - 1].focus();
          e.preventDefault();
        }
        if (e.key === "ArrowLeft" && i > 0) boxes[i - 1].focus();
        if (e.key === "ArrowRight" && i < boxes.length - 1) boxes[i + 1].focus();
        if (e.key === "Enter" && $("verify")) $("verify").click();
      });
      b.addEventListener("paste", function (e) {
        var d = (e.clipboardData.getData("text") || "")
          .replace(/\D/g, "")
          .slice(0, 4);
        if (!d) return;
        e.preventDefault();
        d.split("").forEach(function (ch, k) {
          if (boxes[k]) boxes[k].value = ch;
        });
        boxes[Math.min(d.length, boxes.length - 1)].focus();
        if (d.length === 4) codeErr(false);
      });
    });
  }

  wireDigitBoxes();

  if ($("send")) {
    $("send").addEventListener("click", function () {
      if (!window.teeshotApi) return;
      if (digitsOf().length !== 10) {
        $("ph").focus();
        return;
      }
      var btn = $("send");
      busy(btn, true, "Sending code…");
      var phone = digitsOf();
      try {
        sessionStorage.setItem("teeshot_auth_phone", phone);
        sessionStorage.setItem("teeshot_auth_cc", country);
      } catch (e) {}
      window.teeshotApi.auth
        .sendOtp(phone, country)
        .then(function () {
          busy(btn, false);
          if ($("sent-to")) $("sent-to").textContent = $("cc-dial").textContent + " " + $("ph").value;
          clearCode();
          show("code");
          wireDigitBoxes();
          setTimeout(function () {
            var first = document.querySelector(".digit");
            if (first) first.focus();
          }, 50);
        })
        .catch(function (err) {
          busy(btn, false);
          window.teeshotToast((err && err.message) || "Could not send code");
        });
    });
  }

  function codeDigits() {
    return Array.prototype.map
      .call(document.querySelectorAll(".digit"), function (b) {
        return b.value;
      })
      .join("")
      .replace(/\D/g, "");
  }

  if ($("verify")) {
    $("verify").addEventListener("click", function () {
      if (!window.teeshotApi || !window.teeshotStorage) return;
      if (codeDigits().length !== 4) {
        codeErr(true);
        var boxes = document.querySelectorAll(".digit");
        var idx = codeDigits().length;
        if (boxes[idx]) boxes[idx].focus();
        return;
      }
      var phone = sessionStorage.getItem("teeshot_auth_phone") || digitsOf();
      var cc = sessionStorage.getItem("teeshot_auth_cc") || country;
      var btn = $("verify");
      busy(btn, true, "Verifying…");
      window.teeshotApi.auth
        .verifyOtp(phone, cc, codeDigits())
        .then(function (res) {
          busy(btn, false);
          try {
            sessionStorage.setItem("teeshot_phone_session", res.phoneSessionToken || "");
          } catch (e) {}
          if (res.needsFaceEnrollment) {
            show("name");
            return;
          }
          window.teeshotStorage.setUserId(res.userId);
          try {
            sessionStorage.removeItem("teeshot_phone_session");
          } catch (e2) {}
          window.teeshotAfterLogin();
        })
        .catch(function (err) {
          busy(btn, false);
          window.teeshotToast((err && err.message) || "Invalid code");
        });
    });
  }

  function faceImagesForRegister() {
    var imgs = window.teeshotFaceImages;
    if (
      imgs &&
      imgs.center &&
      imgs.left &&
      imgs.right
    ) {
      return { center: imgs.center, left: imgs.left, right: imgs.right };
    }
    return { center: STUB, left: STUB, right: STUB };
  }

  window.teeshotFormatAuthPhone = function () {
    var dial = $("cc-dial");
    var ph = $("ph");
    if (dial && ph) return dial.textContent + " " + ph.value;
    var cc = sessionStorage.getItem("teeshot_auth_cc") || "US";
    var phone = sessionStorage.getItem("teeshot_auth_phone") || "";
    return (cc === "IN" ? "+91 " : "+1 ") + fmtPhone(phone, cc);
  };

  window.teeshotOnFaceEnrollmentComplete = function () {
    finishRegister().catch(function (err) {
      window.teeshotToast((err && err.message) || "Could not finish signup");
    });
  };

  function finishRegister() {
    var phone = sessionStorage.getItem("teeshot_auth_phone");
    var token = sessionStorage.getItem("teeshot_phone_session");
    if (!phone || !token || !window.teeshotApi || !window.teeshotStorage) {
      window.teeshotToast("Start again from Send code");
      return Promise.reject(new Error("missing session"));
    }
    var raw = ($("pname") && $("pname").value.trim().split(/\s+/).filter(Boolean)) || [];
    var first = raw[0] || "Player";
    var last = raw.length > 1 ? raw.slice(1).join(" ") : "Player";
    var cc = sessionStorage.getItem("teeshot_auth_cc") || country;
    var emailEl = $("email");
    var zipEl = $("zip");
    var body = {
      phone: phone,
      countryCode: cc,
      firstName: first,
      lastName: last,
      phoneSessionToken: token,
      faceImages: faceImagesForRegister(),
    };
    if (emailEl && emailEl.value.trim()) body.email = emailEl.value.trim();
    if (zipEl && zipEl.value.trim()) body.postalCode = zipEl.value.trim();
    return window.teeshotApi.auth
      .register(body)
      .then(function (res) {
        window.teeshotStorage.setUserId(res.userId);
        try {
          sessionStorage.removeItem("teeshot_phone_session");
          sessionStorage.removeItem("teeshot_auth_phone");
        } catch (e) {}
        window.teeshotAfterLogin();
      });
  }

  if ($("to-face")) {
    $("to-face").addEventListener("click", function () {
      var agree = $("agree");
      if (!$("pname") || !$("pname").value.trim()) {
        $("pname") && $("pname").focus();
        return;
      }
      if (agree && agree.getAttribute("aria-checked") !== "true") {
        window.teeshotToast("Confirm age and terms to continue");
        return;
      }
      show("face");
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest("#start-face, #finish-face, [data-finish-signup]");
    if (!t) return;
    e.preventDefault();
    finishRegister().catch(function (err) {
      window.teeshotToast((err && err.message) || "Could not finish signup");
    });
  });

  if (window.teeshotIsAuthed && window.teeshotIsAuthed()) {
    window.teeshotAfterLogin();
  }
})();