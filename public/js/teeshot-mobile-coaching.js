(function () {
  if (!/^\/m\/coaching(\/|$)/.test(location.pathname)) return;

  var expanded = null;

  function routeId() {
    var m = location.pathname.match(/^\/m\/coaching\/([^/?#]+)/);
    if (!m) return "";
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }

  function syncBack() {
    var id = routeId();
    var back = document.querySelector(".coach-h4 .back");
    if (id && back) back.href = "/m/shot-result/" + encodeURIComponent(id);
  }
  syncBack();
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".coach-h4 .back")) syncBack();
  }, true);

  function icon(kind) {
    return '<svg aria-hidden="true"><use href="#' + (kind === "full" ? "i-full" : kind === "pause" ? "i-pause" : "i-tri") + '"/></svg>';
  }

  function format(t) {
    var n = isFinite(t) && t > 0 ? Math.floor(t) : 0;
    var sec = n % 60;
    return Math.floor(n / 60) + ":" + (sec < 10 ? "0" : "") + sec;
  }

  function closeExpanded() {
    if (!expanded) return;
    var state = expanded;
    expanded = null;
    var playing = !state.video.paused;
    if (state.marker.parentNode) state.marker.parentNode.replaceChild(state.video, state.marker);
    state.box.remove();
    document.body.style.overflow = state.overflow;
    if (playing) state.video.play().catch(function () {});
    if (state.trigger && state.trigger.isConnected) state.trigger.focus({ preventScroll: true });
  }

  function openExpanded(video, trigger) {
    closeExpanded();
    var parent = video.parentNode;
    if (!parent) return;
    var playing = !video.paused;
    var marker = document.createComment("coaching video");
    parent.insertBefore(marker, video);
    var box = document.createElement("div");
    box.className = "coach-expanded";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Full screen video");

    var close = document.createElement("button");
    close.type = "button";
    close.className = "coach-expanded-close";
    close.textContent = "Close full screen";
    close.addEventListener("click", closeExpanded);

    var bar = document.createElement("div");
    bar.className = "vbar coach-controls coach-expanded-controls";
    var play = document.createElement("button");
    play.type = "button";
    play.className = "vbtn coach-play";
    var time = document.createElement("span");
    time.className = "coach-time";
    var seek = document.createElement("input");
    seek.type = "range";
    seek.className = "coach-seek";
    seek.min = "0";
    seek.max = "1000";
    seek.value = "0";
    seek.setAttribute("aria-label", "Full screen video progress");
    bar.appendChild(play);
    bar.appendChild(time);
    bar.appendChild(seek);
    box.appendChild(video);
    box.appendChild(close);
    box.appendChild(bar);
    document.body.appendChild(box);
    expanded = { video: video, marker: marker, box: box, trigger: trigger, overflow: document.body.style.overflow };
    document.body.style.overflow = "hidden";

    function toggle() {
      if (video.paused) {
        video.play().catch(function () {});
      } else video.pause();
    }
    play.addEventListener("click", function () {
      var original = document.getElementById(video.id + "-play");
      if (video.id && original) original.click();
      else toggle();
    });
    addShareButton(bar, video);
    bindProgress(video, bar);
    if (playing) video.play().catch(function () {});
    close.focus({ preventScroll: true });
  }

  function fullscreen(video, trigger) {
    if (!video) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen && document.fullscreenElement) {
          var exiting = document.exitFullscreen();
          if (exiting && exiting.catch) exiting.catch(function () {});
        } else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (e) {}
      return;
    }
    if (expanded) {
      closeExpanded();
      return;
    }
    function native() {
      if (expanded && expanded.video === video) return;
      if (typeof video.webkitEnterFullscreen === "function") {
        try {
          video.webkitEnterFullscreen();
          return;
        } catch (e) {}
      }
      openExpanded(video, trigger);
    }
    if (/iPhone|iPod/.test(navigator.userAgent) && typeof video.webkitEnterFullscreen === "function") {
      native();
      return;
    }
    try {
      if (typeof video.requestFullscreen === "function" && document.fullscreenEnabled !== false) {
        var result = video.requestFullscreen();
        if (result && typeof result.catch === "function") result.catch(native);
        return;
      }
    } catch (e) {
      native();
      return;
    }
    if (typeof video.webkitEnterFullscreen === "function") {
      native();
      return;
    }
    try {
      if (typeof video.webkitRequestFullscreen === "function") {
        video.webkitRequestFullscreen();
        return;
      }
    } catch (e) {}
    openExpanded(video, trigger);
  }

  function bindProgress(video, bar) {
    var seek = bar.querySelector(".coach-seek");
    var time = bar.querySelector(".coach-time");
    if (!seek) return;
    var dragging = false;

    function paint() {
      var d = video.duration;
      var valid = isFinite(d) && d > 0;
      var fraction = valid ? Math.max(0, Math.min(1, video.currentTime / d)) : 0;
      if (!dragging) seek.value = String(Math.round(fraction * 1000));
      var shown = dragging ? Number(seek.value) / 1000 : fraction;
      seek.style.setProperty("--coach-progress", (shown * 100).toFixed(2) + "%");
      if (time) time.textContent = format(dragging && valid ? shown * d : video.currentTime);
      seek.setAttribute("aria-valuetext", format(dragging && valid ? shown * d : video.currentTime) + (valid ? " of " + format(d) : ""));
    }

    function apply() {
      var d = video.duration;
      if (!isFinite(d) || d <= 0) return;
      try {
        video.currentTime = (Number(seek.value) / 1000) * d;
      } catch (e) {}
    }

    seek.addEventListener("pointerdown", function () { dragging = true; });
    seek.addEventListener("input", function () {
      dragging = true;
      apply();
      paint();
    });
    function finish() {
      dragging = false;
      paint();
    }
    seek.addEventListener("change", function () {
      apply();
      finish();
    });
    ["pointerup", "pointercancel", "blur"].forEach(function (name) {
      seek.addEventListener(name, finish);
    });
    ["timeupdate", "loadedmetadata", "durationchange", "seeked", "pause", "ended", "emptied"].forEach(function (name) {
      video.addEventListener(name, paint);
    });

    var frame = 0;
    function loop() {
      frame = 0;
      if (video.paused || !bar.isConnected) return;
      paint();
      frame = requestAnimationFrame(loop);
    }
    video.addEventListener("play", function () {
      if (!frame) frame = requestAnimationFrame(loop);
    });
    bar.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".coach-seek, .coach-time, .coach-full")) {
        e.stopPropagation();
      }
    });
    paint();
  }

  function sizeVideo(video) {
    if (video.videoWidth && video.videoHeight) {
      video.style.setProperty("--coach-video-ratio", video.videoWidth + " / " + video.videoHeight);
    }
  }

  function shareVideoLabel(video) {
    if (video.id === "sv") return "Coaching video";
    if (video.id === "tv") return "Swing Trace";
    var label = (video.getAttribute("aria-label") || "Drill").replace(/^Play /, "").replace(/ video$/i, "").trim();
    return label || "Drill";
  }

  function shareVideoUrl(video) {
    var source = video.querySelector("source");
    var raw = video.currentSrc || video.getAttribute("src") || video.getAttribute("data-lazy-src") || (source && source.getAttribute("src")) || "";
    try {
      if (raw) {
        var url = new URL(raw, location.href);
        if (url.protocol === "http:" || url.protocol === "https:") {
          if (/^#t=/.test(url.hash)) url.hash = "";
          return url.href;
        }
      }
    } catch (e) {}
    return location.href;
  }

  function shareToast(message) {
    if (typeof window.teeshotToast === "function") {
      window.teeshotToast(message);
      return;
    }
    var toast = document.querySelector(".coach-share-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "coach-share-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  async function copyShareUrl(url, trigger) {
    var copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        copied = true;
      }
    } catch (e) {}
    if (!copied) {
      var area = document.createElement("textarea");
      try {
        area.value = url;
        area.setAttribute("readonly", "");
        area.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;";
        document.body.appendChild(area);
        area.select();
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
      } finally {
        area.remove();
        if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
      }
    }
    shareToast(copied ? "Link copied" : "Couldn't copy the link. Please try again.");
  }

  function createShareButton(video) {
    var label = shareVideoLabel(video);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "coach-video-share";
    button.title = "Share " + label;
    button.setAttribute("aria-label", "Share " + label);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>';

    ["pointerdown", "pointerup", "touchstart", "touchend", "dblclick", "keydown", "keyup"].forEach(function (name) {
      button.addEventListener(name, function (e) {
        if (name === "keydown" && e.key === "Escape") return;
        if (name === "keydown" && e.key === "Tab") return;
        e.stopPropagation();
      });
    });

    button.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      var url = shareVideoUrl(video);
      var title = "TeeShot AI Coaching — " + shareVideoLabel(video);
      var fallback = function (error) {
        if (error && error.name === "AbortError") return;
        return copyShareUrl(url, button);
      };
      if (typeof navigator.share === "function") {
        try {
          Promise.resolve(navigator.share({ title: title, url: url })).catch(fallback);
        } catch (error) {
          fallback(error);
        }
      } else {
        copyShareUrl(url, button);
      }
    });
    return button;
  }

  function addShareButton(bar, video) {
    if (!bar) return;
    if (bar.querySelector(".coach-video-share")) return;
    var full = bar.querySelector(".coach-full");
    bar.insertBefore(createShareButton(video), full || null);
  }

  function bind(player) {
    if (player.dataset.coachPlayer) return;
    var video = player.querySelector("video");
    if (!video) return;
    player.dataset.coachPlayer = "1";

    if (player.classList.contains("drill-video")) {
      var old = player.querySelector(".drill-play");
      var bar = document.createElement("div");
      bar.className = "vbar coach-controls";
      var play = old || document.createElement("button");
      play.type = "button";
      play.className = "drill-play vbtn coach-play";
      var title = (video.getAttribute("aria-label") || "drill video").replace(/^Play /, "");
      play.setAttribute("aria-label", "Play " + title);
      play.innerHTML = icon("play");

      var time = document.createElement("span");
      time.className = "coach-time";
      time.setAttribute("aria-hidden", "true");
      time.textContent = "0:00";

      var seek = document.createElement("input");
      seek.type = "range";
      seek.className = "coach-seek";
      seek.min = "0";
      seek.max = "1000";
      seek.step = "1";
      seek.value = "0";
      seek.setAttribute("aria-label", title + " progress");

      var full = document.createElement("button");
      full.type = "button";
      full.className = "vbtn coach-full";
      full.setAttribute("aria-label", "Full screen");
      full.innerHTML = icon("full");

      bar.appendChild(play);
      bar.appendChild(time);
      bar.appendChild(seek);
      bar.appendChild(full);
      player.appendChild(bar);

      function sync() {
        play.innerHTML = icon(video.paused ? "play" : "pause");
        play.setAttribute("aria-label", (video.paused ? "Play " : "Pause ") + title);
      }
      ["play", "pause", "ended"].forEach(function (name) { video.addEventListener(name, sync); });
      sync();
    }

    var controls = player.querySelector(".coach-controls");
    addShareButton(controls, video);
    var fullscreenButton = player.querySelector(".coach-full");
    if (fullscreenButton) {
      // Capture before the shared coaching handler attached directly to this button.
      fullscreenButton._coachVideo = video;
    }
    if (controls) bindProgress(video, controls);
    ["loadedmetadata", "loadeddata", "resize"].forEach(function (name) {
      video.addEventListener(name, function () { sizeVideo(video); });
    });
    sizeVideo(video);
  }

  // Override legacy fullscreen at the window capture stage, before other handlers.
  window.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var button = target.closest(".coach-h4 .coach-full");
    if (button && button._coachVideo) {
      e.preventDefault();
      e.stopImmediatePropagation();
      fullscreen(button._coachVideo, button);
      return;
    }
  }, true);

  window.addEventListener("keydown", function (e) {
    if (!expanded) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeExpanded();
    } else if (e.key === "Tab") {
      var items = Array.prototype.slice.call(expanded.box.querySelectorAll("button,input"));
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function scan() {
    document.querySelectorAll(".coach-h4 .coach-vid-wrap, .coach-h4 #trace .vid, .coach-h4 .drill-video").forEach(bind);
    document.querySelectorAll(".coach-h4 video").forEach(function (video) {
      var player = video.parentElement;
      if (!player || player.querySelector(".coach-video-share")) return;
      var controls = player.querySelector(".coach-controls");
      if (controls) {
        addShareButton(controls, video);
      } else {
        controls = document.createElement("div");
        controls.className = "vbar coach-controls coach-share-only";
        player.appendChild(controls);
        addShareButton(controls, video);
      }
    });
  }
  scan();
  var app = document.querySelector(".coach-h4");
  if (app) {
    new MutationObserver(scan).observe(app, { childList: true, subtree: true });
  }
})();