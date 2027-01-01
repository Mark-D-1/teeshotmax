/**
 * Fairway shot media helpers (vanilla port of lib/shotsUi.ts essentials).
 */
(function (global) {
  var CF_DOMAIN = "d3swqc5tw3uwwq.cloudfront.net";
  var CF_KINDS = {
    launch_angle: 1,
    hole: 1,
    annotated: 1,
    hole_annotated: 1,
    launch_feed_proxy: 1,
    hole_feed_proxy: 1,
    launch_thumbnail: 1,
    hole_thumbnail: 1,
    wide_angle: 1,
    coach_overlay: 1,
    coach_video: 1,
    coach_thumbnail: 1,
    side_cam: 1,
    summary: 1,
    replay_3d: 1,
    replay_3d_thumbnail: 1,
    shot_reel: 1,
    shot_reel_thumbnail: 1,
  };

  function norm(value) {
    return String(value || "")
      .trim()
      .toLowerCase();
  }

  function toVideoUrl(mediaUrl, mediaKind) {
    if (!mediaUrl) return "";
    var trimmed = String(mediaUrl).trim();
    if (!trimmed) return "";
    if (trimmed.indexOf("://") !== -1) {
      try {
        var parsed = new URL(trimmed);
        var q = parsed.search || "";
        var isSigned =
          q.indexOf("X-Amz-") !== -1 ||
          q.indexOf("Signature=") !== -1 ||
          q.indexOf("AWSAccessKeyId=") !== -1;
        if (isSigned || parsed.hostname.indexOf(CF_DOMAIN) !== -1) return trimmed;
      } catch (e) {
        return trimmed;
      }
      return trimmed;
    }
    var kind = norm(mediaKind);
    if (!CF_KINDS[kind]) {
      return trimmed.charAt(0) === "/" ? trimmed : "/" + trimmed;
    }
    var path = trimmed.charAt(0) === "/" ? trimmed : "/" + trimmed;
    try {
      if (trimmed.indexOf("://") !== -1) path = new URL(trimmed).pathname;
    } catch (e2) {}
    return "https://" + CF_DOMAIN + path;
  }

  function findItem(shot, kind) {
    var items = (shot && shot.mediaItems) || [];
    var target = norm(kind);
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it && it.mediaUrl && norm(it.mediaKind) === target) return it;
    }
    return null;
  }

  function findUrl(shot, kind) {
    var item = findItem(shot, kind);
    if (!item || !item.mediaUrl) return "";
    return toVideoUrl(item.mediaUrl, item.mediaKind) || item.mediaUrl;
  }

  function pickFirstUrl(shot, kinds) {
    for (var i = 0; i < kinds.length; i++) {
      var url = findUrl(shot, kinds[i]);
      if (url) return url;
    }
    return "";
  }

  function pickFirstItem(shot, kinds) {
    for (var i = 0; i < kinds.length; i++) {
      var item = findItem(shot, kinds[i]);
      if (item && item.mediaUrl) return item;
    }
    return null;
  }

  /** Unique playable URLs in preference order (for 403 fallback). */
  function collectPlayableUrls(shot, kinds) {
    var out = [];
    var seen = {};
    for (var i = 0; i < kinds.length; i++) {
      var url = findUrl(shot, kinds[i]);
      if (!url || seen[url]) continue;
      seen[url] = 1;
      out.push(url);
    }
    return out;
  }

  function posterForKinds(shot, kinds) {
    return pickFirstUrl(shot, kinds) || "";
  }

  function isShotProcessing(shot) {
    var status = norm(shot && (shot.status || shot.state));
    return (
      status === "submitted" ||
      status === "queued" ||
      status === "pending" ||
      status === "processing" ||
      status === "in_progress"
    );
  }

  function placeholderPoster(label, sub) {
    var title = String(label || "Processing");
    var detail = String(sub || "Swing video will appear shortly");
    return (
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">' +
          '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#64748B"/>' +
          '<stop offset="100%" stop-color="#334155"/>' +
          "</linearGradient></defs>" +
          '<rect width="640" height="360" fill="url(#g)"/>' +
          '<circle cx="320" cy="132" r="28" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="4" stroke-dasharray="40 20"/>' +
          '<text x="320" y="210" text-anchor="middle" fill="rgba(255,255,255,0.96)" font-family="IBM Plex Sans,system-ui,sans-serif" font-size="28" font-weight="700">' +
          title +
          "</text>" +
          '<text x="320" y="246" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-family="IBM Plex Sans,system-ui,sans-serif" font-size="16">' +
          detail +
          "</text>" +
          "</svg>",
      )
    );
  }

  var PROCESSING_POSTER = placeholderPoster(
    "Processing",
    "Swing video will appear shortly",
  );
  var NO_VIDEO_POSTER = placeholderPoster("No video yet", "This angle is not ready");

  /**
   * Four Fairway Result tabs → real media when present.
   * Launch Angle prefers stream proxy / raw launch first (matches working Jackpot
   * owner view). Annotated UHD is last — it often stalls on mobile. Fallbacks
   * still cycle on 403 via data-fairway-fallback-srcs.
   */
  function buildResultViews(shot) {
    var slots = [
      {
        name: "Launch Angle",
        play: ["launch_feed_proxy", "launch_angle", "annotated"],
        poster: ["launch_thumbnail"],
      },
      {
        name: "Annotated",
        play: ["annotated", "launch_feed_proxy", "launch_angle"],
        poster: ["launch_thumbnail"],
      },
      {
        name: "Hole Cam",
        play: ["hole_feed_proxy", "hole", "hole_annotated"],
        poster: ["hole_thumbnail", "launch_thumbnail"],
      },
      {
        name: "Wide Angle",
        play: ["wide_angle", "side_cam"],
        poster: ["launch_thumbnail", "hole_thumbnail"],
      },
    ];
    var processing = isShotProcessing(shot);
    return slots.map(function (slot) {
      if (processing) {
        return {
          name: slot.name,
          img: PROCESSING_POSTER,
          poster: PROCESSING_POSTER,
          videoUrl: "",
          fallbackSrcs: "",
          hasVideo: false,
          noVideo: true,
          hasPoster: true,
          noPoster: false,
          isProcessing: true,
        };
      }
      var urls = collectPlayableUrls(shot, slot.play);
      var videoUrl = urls[0] || "";
      var realPoster = posterForKinds(shot, slot.poster) || "";
      var poster = realPoster;
      var img = realPoster;
      if (!videoUrl) {
        poster = realPoster || NO_VIDEO_POSTER;
        img = poster;
      } else if (!realPoster) {
        // Keep video poster empty (first frame), but never leave tab thumbs blank.
        img = placeholderPoster(slot.name, "Tap to play");
      }
      return {
        name: slot.name,
        img: img,
        poster: poster,
        videoUrl: videoUrl,
        fallbackSrcs: urls.slice(1).join("|"),
        hasVideo: Boolean(videoUrl),
        noVideo: !videoUrl,
        hasPoster: Boolean(img),
        noPoster: !img,
        isProcessing: false,
      };
    });
  }

  function formatResultMeta(shot) {
    if (!shot) return "Loading swing…";
    var parts = [];
    var course = shot.courseName || shot.clubName || shot.facilityName;
    if (course) parts.push(course);
    if (shot.holeNumber != null) parts.push("Hole " + shot.holeNumber);
    if (shot.par != null) parts.push("Par " + shot.par);
    var when = shot.createdAt || shot.processedAt;
    if (when) {
      try {
        parts.push(
          new Date(when).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        );
      } catch (e) {}
    }
    return parts.length ? parts.join(" · ") : "Your swing";
  }

  /** Backend mediaKinds: replay_3d + replay_3d_thumbnail (signed mediaUrl). */
  /** Cinematic portrait reel (mediaKind shot_reel + shot_reel_thumbnail). */
  function buildShotReel(shot) {
    var videoItem = findItem(shot, "shot_reel");
    var videoUrl = videoItem
      ? toVideoUrl(videoItem.mediaUrl, videoItem.mediaKind) || videoItem.mediaUrl
      : "";
    if (!videoUrl) {
      return {
        hasShotReel: false,
        noShotReel: true,
        shotReelUrl: "",
        shotReelPoster: "",
      };
    }
    var poster =
      findUrl(shot, "shot_reel_thumbnail") ||
      findUrl(shot, "launch_thumbnail") ||
      "";
    return {
      hasShotReel: true,
      noShotReel: false,
      shotReelUrl: videoUrl,
      shotReelPoster: poster,
    };
  }

  function buildReplay3d(shot) {
    var videoItem = findItem(shot, "replay_3d");
    var videoUrl = videoItem
      ? toVideoUrl(videoItem.mediaUrl, videoItem.mediaKind) || videoItem.mediaUrl
      : "";
    if (!videoUrl) {
      return {
        hasReplay3d: false,
        noReplay3d: true,
        replay3dUrl: "",
        replay3dPoster: "",
      };
    }
    var poster =
      findUrl(shot, "replay_3d_thumbnail") ||
      findUrl(shot, "hole_thumbnail") ||
      findUrl(shot, "launch_thumbnail") ||
      "";
    return {
      hasReplay3d: true,
      noReplay3d: false,
      replay3dUrl: videoUrl,
      replay3dPoster: poster,
    };
  }

  function formatPinDistanceParts(shot) {
    var ft = shot && shot.ballToPinFt;
    if (ft == null || !isFinite(Number(ft))) {
      return { value: "—", unit: "" };
    }
    var n = Number(ft);
    var feet = Math.floor(n);
    var inches = Math.round((n - feet) * 12);
    if (inches === 12) {
      feet += 1;
      inches = 0;
    }
    if (inches === 0) return { value: String(feet), unit: "ft" };
    return { value: feet + "′ " + inches + "″", unit: "" };
  }

  function buildShotData(shot) {
    var pin = formatPinDistanceParts(shot);
    var hasPin =
      !!(shot && shot.ballToPinFt != null && isFinite(Number(shot.ballToPinFt)));
    var speed =
      shot && shot.ballSpeedMph != null && isFinite(Number(shot.ballSpeedMph)) && Number(shot.ballSpeedMph) > 0
        ? Number(shot.ballSpeedMph)
        : null;
    var launch =
      shot && shot.launchAngleDeg != null && isFinite(Number(shot.launchAngleDeg))
        ? Number(shot.launchAngleDeg)
        : null;
    var totalDist =
      shot && shot.totalDistanceYd != null && isFinite(Number(shot.totalDistanceYd))
        ? Math.round(Number(shot.totalDistanceYd))
        : null;
    var holeTagParts = [];
    if (shot && shot.holeNumber != null) holeTagParts.push("HOLE " + shot.holeNumber);
    if (shot && shot.par != null) holeTagParts.push("PAR " + shot.par);
    if (shot && shot.teeToPinYd != null && isFinite(Number(shot.teeToPinYd))) {
      holeTagParts.push(Math.round(Number(shot.teeToPinYd)) + " YDS");
    }
    return {
      pinValue: pin.value,
      pinUnit: pin.unit,
      hasPin: hasPin,
      ballSpeedValue: speed != null ? (Math.round(speed) === speed ? String(Math.round(speed)) : speed.toFixed(1)) : "—",
      ballSpeedUnit: speed != null ? "mph" : "",
      hasBallSpeed: speed != null,
      launchValue: launch != null ? launch.toFixed(1) : "—",
      launchUnit: launch != null ? "deg" : "",
      hasLaunch: launch != null,
      totalDistanceValue: totalDist != null ? String(totalDist) : "—",
      totalDistanceUnit: totalDist != null ? "yd" : "",
      hasTotalDistance: totalDist != null,
      holeTag: holeTagParts.join(" · "),
      hasHoleTag: holeTagParts.length > 0,
      hasShotData: hasPin || speed != null || launch != null || totalDist != null,
      hasReplayStats: speed != null || launch != null,
    };
  }

  function resolveShotId(props) {
    if (props && props.shotId) return props.shotId;
    if (global.__ROUTE_PARAMS__ && global.__ROUTE_PARAMS__.shotId) {
      return global.__ROUTE_PARAMS__.shotId;
    }
    try {
      return sessionStorage.getItem("teeshot_shot_id");
    } catch (e) {
      return null;
    }
  }

  function asRecord(value) {
    return value && typeof value === "object" ? value : null;
  }

  function readStr(record, key) {
    var value = record && record[key];
    return typeof value === "string" ? value.trim() : "";
  }

  function readNum(record, key) {
    var value = record && record[key];
    if (typeof value === "number" && isFinite(value)) return value;
    if (typeof value === "string" && value.trim()) {
      var n = Number(value);
      if (isFinite(n)) return n;
    }
    return 0;
  }

  function parseCoachTips(tips) {
    if (!Array.isArray(tips)) return [];
    var out = [];
    for (var i = 0; i < tips.length; i++) {
      var item = tips[i];
      if (typeof item === "string") {
        var cue0 = item.trim();
        if (!cue0) continue;
        out.push({
          index: i,
          id: "tip-" + i,
          label: "Tip " + (i + 1),
          kind: "focus",
          cue: cue0,
          start_s: 0,
          end_s: 0,
        });
        continue;
      }
      var rec = asRecord(item);
      if (!rec) continue;
      var cue =
        readStr(rec, "cue") ||
        readStr(rec, "text") ||
        readStr(rec, "message") ||
        readStr(rec, "title");
      if (!cue) continue;
      out.push({
        index: readNum(rec, "index") || i,
        id: readStr(rec, "id") || "tip-" + i,
        label: readStr(rec, "label") || "Tip " + (i + 1),
        kind: readStr(rec, "kind") || "focus",
        cue: cue,
        start_s: readNum(rec, "start_s") || 0,
        end_s: readNum(rec, "end_s") || 0,
      });
    }
    out.sort(function (a, b) {
      return a.index - b.index;
    });
    return out;
  }

  function parseYouVsPro(raw) {
    if (!Array.isArray(raw)) return [];
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var rec = asRecord(raw[i]);
      if (!rec) continue;
      var you =
        readStr(rec, "youImageUrl") ||
        readStr(rec, "you_image_url") ||
        readStr(rec, "youUrl");
      var pro =
        readStr(rec, "proImageUrl") ||
        readStr(rec, "pro_image_url") ||
        readStr(rec, "proUrl");
      if (!you && !pro) continue;
      out.push({
        index: readNum(rec, "index") || i,
        id: readStr(rec, "id") || "yvp-" + i,
        label: readStr(rec, "label") || "Position " + (i + 1),
        hasProImage: Boolean(pro),
        youImageUrl: you || pro,
        proImageUrl: pro || you,
      });
    }
    out.sort(function (a, b) {
      return a.index - b.index;
    });
    return out;
  }

  function parseFixItDrills(aiCoach) {
    var block = asRecord(aiCoach && aiCoach.fixItDrills);
    var drills = (block && block.drills) || (aiCoach && aiCoach.fixItDrills);
    if (!Array.isArray(drills)) return [];
    // The drill in "Fix this first" is not listed again.
    var fix = asRecord(aiCoach && aiCoach.fixFirst);
    var shownDrill = fix && asRecord(fix.drill) ? fix.drill.id : null;
    var out = [];
    for (var i = 0; i < drills.length; i++) {
      var rec = asRecord(drills[i]);
      if (!rec) continue;
      if (shownDrill && rec.id === shownDrill) continue;
      var title = readStr(rec, "title");
      if (!title) continue;
      var stepsRaw = rec.steps;
      var steps = Array.isArray(stepsRaw)
        ? stepsRaw.filter(function (s) {
            return typeof s === "string";
          })
        : [];
      out.push({
        id: readStr(rec, "id") || "drill-" + i,
        title: title,
        purpose: readStr(rec, "purpose"),
        setup: readStr(rec, "setup"),
        steps: steps,
        feel: readStr(rec, "feel"),
        dose: readStr(rec, "dose"),
        image_url: readStr(rec, "image_url"),
        video_url: readStr(rec, "video_url"),
        reason: readStr(rec, "reason"),
      });
    }
    return out;
  }

  function tipKindUi(kind) {
    var k = norm(kind);
    if (k === "correction" || k === "fix") {
      return {
        kind: "FIX",
        badge: "background: #FDEBDD; color: #8A3A0E",
        bar: "#E2672F",
        chipColor: "#B4441A",
        chipLabel: "Fix",
      };
    }
    if (k === "good" || k === "strength") {
      return {
        kind: "GOOD",
        badge: "background: #E3EFE0; color: #0B6B2F",
        bar: "#0B6B2F",
        chipColor: "#0F7A36",
        chipLabel: "Good",
      };
    }
    return {
      kind: "WORK ON",
      badge: "background: #FFF3C4; color: #6B4E00",
      bar: "#E7B416",
      chipColor: "#7A5A00",
      chipLabel: "Work on",
    };
  }

  function coachGate(shot) {
    var aiRaw = shot && shot.aiCoach;
    var ai = aiRaw || {};
    var status = norm(ai.status);
    var requested = Boolean(shot && shot.aiCoachRequested);
    var completed = status === "completed";
    var failed =
      status === "failed" || status === "cancelled" || status === "skipped";
    var videoUrl =
      findUrl(shot, "coach_overlay") || findUrl(shot, "coach_video") || "";
    var ready = Boolean(videoUrl);
    // Mirror lib/aiCoachUi.ts isAiCoachPending / showExperience
    var pending = false;
    if (requested && !completed && !failed) {
      if (!( !aiRaw && shot.publishedAt && ready)) pending = true;
    }
    var showExperience = Boolean(requested && !pending && (completed || ready));
    var scoreRec = asRecord(ai.scoreSummary);
    var score =
      scoreRec && typeof scoreRec.score === "number" && isFinite(scoreRec.score)
        ? Math.round(scoreRec.score)
        : null;
    return {
      requested: requested,
      pending: pending,
      completed: completed,
      ready: ready,
      showExperience: showExperience,
      showNotPurchased: Boolean(shot && !requested),
      showPending: Boolean(requested && pending),
      videoUrl: videoUrl,
      score: score,
      scoreLabel: score != null ? score + "/100" : "—",
      statusLabel: pending
        ? "PREPARING"
        : showExperience
          ? "READY"
          : requested
            ? "PENDING"
            : "AVAILABLE",
    };
  }

  /**
   * Map shot.aiCoach + mediaItems into Fairway Coaching carousel data.
   */
  function buildCoachingModel(shot) {
    var gate = coachGate(shot);
    var ai = (shot && shot.aiCoach) || {};
    var tips = parseCoachTips(ai.tips);
    var yvp = parseYouVsPro(ai.youVsPro);
    var drills = parseFixItDrills(ai);
    var scoreRec = asRecord(ai.scoreSummary);
    var score =
      gate.score != null
        ? gate.score
        : scoreRec && typeof scoreRec.score === "number" && isFinite(scoreRec.score)
          ? Math.round(scoreRec.score)
          : null;
    var skillBand =
      (scoreRec && readStr(scoreRec, "skill_band")) ||
      (score != null
        ? score >= 70
          ? "High"
          : score >= 45
            ? "Mid"
            : "Developing"
        : "");
    var caption = (scoreRec && readStr(scoreRec, "caption")) || "";
    var narrative =
      typeof ai.narrative === "string" && ai.narrative.trim()
        ? ai.narrative.trim()
        : "";

    var thumbUrl =
      findUrl(shot, "coach_thumbnail") ||
      findUrl(shot, "launch_thumbnail") ||
      "";
    var videoUrl = gate.videoUrl || "";

    var STEPS =
      tips.length > 0
        ? tips.map(function (tip) {
            var ui = tipKindUi(tip.kind);
            return {
              tag: ui.kind,
              title: tip.label,
              text: tip.cue,
              img: thumbUrl,
              time: typeof tip.start_s === "number" ? tip.start_s : 0,
            };
          })
        : [
            {
              tag: "COACH",
              title: score != null ? "Your swing score" : "AI Coaching",
              text:
                narrative ||
                caption ||
                (shot && shot.aiCoachRequested
                  ? "Your coaching tips will show here when ready."
                  : "No coaching data for this swing yet."),
              img: thumbUrl,
              time: 0,
            },
          ];

    var POS =
      yvp.length > 0
        ? yvp.map(function (row) {
            return {
              name: row.label,
              title: String(row.label || "").toUpperCase(),
              text:
                "Compare your " +
                String(row.label || "position").toLowerCase() +
                " to a tour pro reference.",
              proLabel: "PRO · " + String(row.label || "REFERENCE").toUpperCase(),
              youImg: row.youImageUrl || thumbUrl,
              proImg: row.hasProImage ? row.proImageUrl : "",
              hasProImage: Boolean(row.hasProImage),
            };
          })
        : [
            {
              name: "Setup",
              title: "SETUP",
              text: "Compare your setup to a tour pro reference.",
              proLabel: "PRO · REFERENCE",
              youImg: thumbUrl,
              proImg: thumbUrl,
            },
          ];

    var TIPS =
      tips.length > 0
        ? tips.map(function (tip) {
            var ui = tipKindUi(tip.kind);
            return {
              kind: ui.kind,
              badge: ui.badge,
              bar: ui.bar,
              title: String(tip.label || "FOCUS").toUpperCase(),
              what: tip.cue,
              feel: "",
              drill: "",
              how: narrative || "",
              freq: "",
            };
          })
        : [
            {
              kind: "WORK ON",
              badge: "background: #FFF3C4; color: #6B4E00",
              bar: "#E7B416",
              title: "COACHING",
              what:
                narrative ||
                caption ||
                "Tips will appear here once AI coaching finishes.",
              feel: "",
              drill: "",
              how: "",
              freq: "",
            },
          ];

    var DRILLS =
      drills.length > 0
        ? drills.map(function (d) {
            return {
              why: d.reason
                ? "Why: " + d.reason
                : d.purpose
                  ? "Why: " + d.purpose
                  : "",
              title: d.title,
              text: d.purpose || d.setup || "",
              reps: d.dose || d.feel || "",
              steps:
                d.steps && d.steps.length
                  ? d.steps
                  : d.setup
                    ? [d.setup]
                    : ["Follow the coach tip on this drill."],
              video: d.video_url || "",
            };
          })
        : [
            {
              why: "",
              title: "Practice tip",
              text:
                narrative ||
                "Drills will show here when your coach package includes them.",
              reps: "",
              steps: ["Review your tips above and hit a few focused reps."],
            },
          ];

    // "Work on": the faults the coach found in this swing. None found = no list.
    var fixBlock = asRecord(ai.fixFirst);
    var workOn = fixBlock && Array.isArray(fixBlock.workOn) ? fixBlock.workOn : [];
    var scoreChips = workOn
      .filter(function (label) { return typeof label === "string" && label.trim(); })
      .map(function (label) { return { label: label, status: "Work on" }; });

    var posPreloadSeen = {};
    var posPreloadUrls = [];
    POS.forEach(function (p) {
      [p.youImg, p.proImg].forEach(function (u) {
        var url = String(u || "").trim();
        if (!url || posPreloadSeen[url]) return;
        posPreloadSeen[url] = 1;
        posPreloadUrls.push(url);
      });
    });

    var swingTrace = asRecord(ai.swingTrace);
    var traceStatus = swingTrace ? norm(swingTrace.status) : "";
    var rawTraceUrl =
      swingTrace && typeof swingTrace.videoUrl === "string"
        ? swingTrace.videoUrl.trim()
        : "";
    var swingTraceUrl =
      traceStatus === "ready" && rawTraceUrl
        ? toVideoUrl(rawTraceUrl, "coach_video") || rawTraceUrl
        : "";

    return {
      STEPS: STEPS,
      hasPositions: yvp.length > 0,
      hasDrills: drills.length > 0,
      hasTips: tips.length > 0,
      narrative: narrative,
      POS: POS,
      TIPS: TIPS,
      DRILLS: DRILLS,
      scoreValue: score != null ? String(score) : "—",
      skillBand: skillBand || "—",
      scoreChips: scoreChips,
      posPreloadUrls: posPreloadUrls,
      videoUrl: videoUrl,
      poster: thumbUrl,
      hasVideo: Boolean(videoUrl),
      noVideo: !videoUrl,
      swingTraceUrl: swingTraceUrl,
      hasSwingTrace: Boolean(swingTraceUrl),
      noSwingTrace: !swingTraceUrl,
      status: norm(ai.status) || "",
      requested: gate.requested,
      pending: gate.pending,
      showExperience: gate.showExperience,
      showNotPurchased: gate.showNotPurchased,
      showPending: gate.showPending,
      coachStatusLabel: gate.statusLabel,
      coachScoreLabel: gate.scoreLabel,
    };
  }

  /**
   * My Swings tiles — prefer stream proxy / raw launch (matches Jackpot owner list).
   * Annotated UHD is last; fallback binder still cycles on 403.
   */
  var OWNER_LIST_VIDEO_KINDS = [
    "launch_feed_proxy",
    "launch_angle",
    "annotated",
    "wide_angle",
    "side_cam",
    "hole",
  ];
  var LIST_POSTER_KINDS = [
    "launch_thumbnail",
    "hole_thumbnail",
    "coach_thumbnail",
    "replay_3d_thumbnail",
  ];

  function pickOwnerListVideoUrl(shot) {
    return pickFirstUrl(shot, OWNER_LIST_VIDEO_KINDS) || "";
  }

  function collectOwnerListVideoUrls(shot) {
    return collectPlayableUrls(shot, OWNER_LIST_VIDEO_KINDS);
  }

  function pickListPosterUrl(shot) {
    return pickFirstUrl(shot, LIST_POSTER_KINDS) || "";
  }

  function formatSwingsWhen(shot) {
    var hole =
      shot && shot.holeNumber != null ? "Hole " + shot.holeNumber : "Swing";
    var when = shot && (shot.createdAt || shot.processedAt);
    if (!when) return hole;
    try {
      return (
        hole +
        " · " +
        new Date(when).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      );
    } catch (e) {
      return hole;
    }
  }

  function buildSwingsRow(shot) {
    if (!shot) {
      return {
        img: "",
        hasPoster: false,
        noPoster: true,
        videoUrl: "",
        fallbackSrcs: "",
        hasVideo: false,
        noVideo: true,
        dur: "",
        hasDur: false,
        courseName: "Your swing",
        when: "",
        tags: [],
        won: false,
        wonText: "",
        status: "",
        ready: false,
        shotId: "",
        href: "#",
      };
    }
    var processing = isShotProcessing(shot);
    var poster = pickListPosterUrl(shot);
    var listUrls = processing ? [] : collectOwnerListVideoUrls(shot);
    var videoUrl = listUrls[0] || "";
    if (processing && !poster) poster = PROCESSING_POSTER;
    if (!processing && !poster && !videoUrl) poster = NO_VIDEO_POSTER;
    var isHio = Boolean(shot.ballInHole || shot.holeVerdict === "made");
    var tags = [];
    if (isHio) tags.push("hio");
    else tags.push("ctp");
    if (shot.aiCoachRequested) tags.push("ai");
    var coaching = false;
    if (shot.aiCoachRequested) {
      var st = norm(shot.aiCoach && shot.aiCoach.status);
      if (st === "completed" || st === "ready") coaching = true;
      else {
        var items = shot.mediaItems || [];
        for (var ci = 0; ci < items.length; ci++) {
          var mk = norm(items[ci] && items[ci].mediaKind);
          if (
            (mk === "coach_overlay" || mk === "coach_video") &&
            items[ci].mediaUrl
          ) {
            coaching = true;
            break;
          }
        }
      }
    }
    var courseName =
      shot.courseName || shot.clubName || shot.facilityName || "Your swing";
    var shotId = shot.shotId || shot.id || "";
    return {
      img: poster,
      hasPoster: Boolean(poster),
      noPoster: !poster,
      videoUrl: videoUrl,
      fallbackSrcs: listUrls.slice(1).join("|"),
      hasVideo: Boolean(videoUrl),
      noVideo: !videoUrl,
      dur: "",
      hasDur: false,
      courseName: courseName,
      when: formatSwingsWhen(shot),
      tags: tags,
      won: isHio,
      wonText:
        isHio && shot.potentialPayout
          ? "Won · $" +
            Math.round(Number(shot.potentialPayout)).toLocaleString("en-US")
          : "",
      status: coaching
        ? "Coaching ready"
        : processing
          ? "Processing…"
          : "Measured",
      ready: coaching,
      shotId: shotId,
      href: shotId ? "/shot-result/" + encodeURIComponent(shotId) : "#",
    };
  }

  global.teeshotShotMedia = {
    toVideoUrl: toVideoUrl,
    findUrl: findUrl,
    buildResultViews: buildResultViews,
    buildShotReel: buildShotReel,
    buildReplay3d: buildReplay3d,
    buildShotData: buildShotData,
    buildCoachingModel: buildCoachingModel,
    buildSwingsRow: buildSwingsRow,
    pickOwnerListVideoUrl: pickOwnerListVideoUrl,
    pickListPosterUrl: pickListPosterUrl,
    collectPlayableUrls: collectPlayableUrls,
    coachGate: coachGate,
    formatResultMeta: formatResultMeta,
    resolveShotId: resolveShotId,
    isShotProcessing: isShotProcessing,
  };
})(typeof window !== "undefined" ? window : globalThis);
