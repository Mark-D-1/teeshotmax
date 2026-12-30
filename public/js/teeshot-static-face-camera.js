(function () {
  function $(id) {
    return document.getElementById(id);
  }
  var allow = $("allow");
  var retry = $("retry");
  if (!allow && !retry) return;

  var stream = null;
  var poseTimer = null;
  var lastFocus = null;
  var captures = { center: null, left: null, right: null };
  var POSE_LABELS = [
    ["Look straight at the", "camera"],
    ["Turn slowly to your", "left"],
    ["Turn slowly to your", "right"],
  ];
  var POSE_KEYS = ["center", "left", "right"];

  function toast(msg) {
    if (window.teeshotToast) window.teeshotToast(msg);
  }

  function showScreen(name) {
    document.querySelectorAll("[data-screen]").forEach(function (s) {
      s.hidden = s.dataset.screen !== name;
    });
    if (name === "face") {
      document.dispatchEvent(new CustomEvent("teeshot-auth-screen", { detail: "face" }));
    }
  }

  function stopCam() {
    if (stream) stream.getTracks().forEach(function (t) {
      t.stop();
    });
    stream = null;
    var cam = $("cam");
    if (cam) cam.srcObject = null;
    if (poseTimer) clearInterval(poseTimer);
    poseTimer = null;
  }

  function closeLive() {
    stopCam();
    var live = $("live");
    if (live) live.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function captureFrame() {
    var cam = $("cam");
    if (!cam || !cam.videoWidth) return null;
    var canvas = document.createElement("canvas");
    canvas.width = cam.videoWidth;
    canvas.height = cam.videoHeight;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(cam, 0, 0, canvas.width, canvas.height);
    try {
      return canvas.toDataURL("image/jpeg", 0.9);
    } catch (e) {
      return null;
    }
  }

  function getUserMediaVideo() {
    var constraints = {
      video: { facingMode: { ideal: "user" }, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false,
    };
    var md = navigator.mediaDevices;
    if (md && md.getUserMedia) {
      return md.getUserMedia(constraints);
    }
    var legacy =
      navigator.getUserMedia ||
      navigator.webkitGetUserMedia ||
      navigator.mozGetUserMedia;
    if (legacy) {
      return new Promise(function (resolve, reject) {
        legacy.call(navigator, constraints, resolve, reject);
      });
    }
    return Promise.reject(new Error("Camera not supported"));
  }

  function attachVideo() {
    var cam = $("cam");
    if (!cam || !stream) return Promise.resolve();
    cam.setAttribute("playsinline", "true");
    cam.setAttribute("webkit-playsinline", "true");
    cam.muted = true;
    cam.playsInline = true;
    cam.srcObject = stream;
    return cam.play().catch(function () {});
  }

  function paintPose(pose, t, step) {
    var title = $("live-title");
    var text = $("live-text");
    var arc = $("arc");
    var poses = $("poses");
    if (title) title.textContent = "Face check · Step " + (pose + 1) + " of 3";
    if (text) {
      text.innerHTML =
        POSE_LABELS[pose][0] + " <span>" + POSE_LABELS[pose][1] + "</span>";
    }
    if (poses) {
      Array.prototype.forEach.call(poses.children, function (p, i) {
        p.className = i < pose ? "done" : i === pose ? "cur" : "";
        p.textContent = (i < pose ? "✓ " : "") + ["Center", "Left", "Right"][i];
      });
    }
    if (arc) {
      arc.setAttribute(
        "stroke-dasharray",
        Math.min(100, (t / step) * 100).toFixed(1) + " 100",
      );
    }
  }

  function onEnrollmentComplete() {
    window.teeshotFaceImages = {
      center: captures.center,
      left: captures.left,
      right: captures.right,
    };
    closeLive();
    if (typeof window.teeshotOnFaceEnrollmentComplete === "function") {
      window.teeshotOnFaceEnrollmentComplete();
      return;
    }
    showScreen("verified");
    var vPhone = $("v-phone");
    if (vPhone && window.teeshotFormatAuthPhone) {
      vPhone.textContent = window.teeshotFormatAuthPhone();
    }
  }

  function runPoses() {
    var pose = 0;
    var t = 0;
    var step = 26;
    paintPose(pose, t, step);
    poseTimer = setInterval(function () {
      t++;
      if (t > step) {
        var key = POSE_KEYS[pose];
        if (!captures[key]) captures[key] = captureFrame();
        t = 0;
        pose++;
        if (pose > 2) {
          clearInterval(poseTimer);
          poseTimer = null;
          if (!captures.center) captures.center = captureFrame();
          onEnrollmentComplete();
          return;
        }
      }
      paintPose(pose, t, step);
    }, 100);
  }

  function openLive() {
    lastFocus = document.activeElement;
    var live = $("live");
    if (live) live.hidden = false;
    document.body.style.overflow = "hidden";
    var back = $("live-back");
    if (back) back.focus();
    runPoses();
  }

  function startCam() {
    if (!window.isSecureContext) {
      toast("Camera needs a secure connection (HTTPS).");
      return;
    }
    var sil = $("sil");
    var note = $("cam-note");
    captures = { center: null, left: null, right: null };

    getUserMediaVideo()
      .then(function (s) {
        stream = s;
        return attachVideo();
      })
      .then(function () {
        if (sil) sil.hidden = true;
        if (note) note.hidden = true;
        openLive();
      })
      .catch(function (e) {
        if (e && (e.name === "NotAllowedError" || e.name === "SecurityError" || e.name === "PermissionDeniedError")) {
          showScreen("blocked");
          return;
        }
        if (sil) sil.hidden = false;
        if (note) note.hidden = false;
        toast(
          (e && e.message) || "Could not open the camera. Try again or use Safari/Chrome.",
        );
        openLive();
      });
  }

  if (allow) allow.addEventListener("click", startCam);
  if (retry) retry.addEventListener("click", function () {
    showScreen("face");
    startCam();
  });

  var liveBack = $("live-back");
  if (liveBack) {
    liveBack.addEventListener("click", function () {
      closeLive();
      showScreen("face");
    });
  }

  var flash = $("flash");
  if (flash) {
    flash.addEventListener("click", function () {
      var on = flash.getAttribute("aria-pressed") !== "true";
      flash.setAttribute("aria-pressed", on ? "true" : "false");
      flash.setAttribute("aria-label", on ? "Turn off flash" : "Turn on flash");
      var inner = $("live") && $("live").querySelector(".live-in");
      if (inner) inner.style.background = on ? "#fff" : "";
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var live = $("live");
    if (live && !live.hidden) {
      closeLive();
      showScreen("face");
    }
  });
})();