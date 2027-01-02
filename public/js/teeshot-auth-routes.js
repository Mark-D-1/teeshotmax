(function (global) {
  var PUBLIC = { landing: 1, howItWorks: 1, auth: 1, board: 1, find: 1, forCourses: 1, support: 1 };
  var PRIVATE = {
    play: 1,
    enter: 1,
    swings: 1,
    result: 1,
    coaching: 1,
    wins: 1,
    pay: 1,
    supportTickets: 1,
    supportTicket: 1,
  };
  var POST_LOGIN = "teeshot_post_login";

  function accountPath() {
    if (typeof global.__TEESHOT_ACCOUNT_PATH__ === "function") {
      return global.__TEESHOT_ACCOUNT_PATH__();
    }
    return (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/login";
  }

  function getUserId() {
    return global.teeshotStorage && global.teeshotStorage.getUserId();
  }

  function pageFor(routeKey) {
    if (typeof global.teeshotPageFor === "function") {
      return global.teeshotPageFor(routeKey);
    }
    return accountPath();
  }

  function sendToLogin(routeKey) {
    try {
      sessionStorage.setItem(POST_LOGIN, routeKey || "play");
    } catch (e) {}
    var dest = accountPath();
    var next = location.pathname + location.search;
    location.assign(dest + "?next=" + encodeURIComponent(next));
  }

  global.teeshotIsAuthed = function () {
    return !!getUserId();
  };

  global.teeshotLogout = function () {
    if (global.teeshotStorage && global.teeshotStorage.clearSession) {
      global.teeshotStorage.clearSession();
    }
    var b = (/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web");
    location.replace(b === "/m" ? b + "/login" : b);
  };

  global.teeshotRequireAuthForRoute = function (routeKey) {
    if (PUBLIC[routeKey]) return true;
    if (!PRIVATE[routeKey]) return true;
    if (getUserId()) return true;
    sendToLogin(routeKey);
    return false;
  };

  function phoneFromUserId(userId) {
    var m = String(userId || "").match(/^(US|IN)_(\+\d+)$/);
    return m ? m[2] : "";
  }

  function profileFromMe(res, userId) {
    res = res || {};
    var first = String(res.firstName || "").trim();
    var last = String(res.lastName || "").trim();
    var name = String(res.name || "").trim();
    if (!name) {
      name =
        first && last && first.toLowerCase() === last.toLowerCase()
          ? first
          : [first, last].filter(Boolean).join(" ");
    }
    return {
      firstName: first,
      lastName: last,
      name: name,
      phone: String(res.phone || phoneFromUserId(userId) || "").trim(),
      faceImageUrl: res.faceImageUrl || "",
    };
  }

  global.teeshotRefreshProfile = function () {
    var uid = getUserId();
    if (!uid || !global.teeshotApi || !global.teeshotStorage) {
      return Promise.resolve(null);
    }
    return global.teeshotApi.auth
      .me(uid)
      .then(function (res) {
        var profile = profileFromMe(res, uid);
        if (global.teeshotStorage.setProfile) {
          global.teeshotStorage.setProfile(profile);
        }
        if (global.teeshotApplyProfileToDom) global.teeshotApplyProfileToDom(profile);
        return profile;
      })
      .catch(function () {
        return null;
      });
  };

  global.teeshotAfterLogin = function () {
    var dest = "play";
    try {
      var q = new URLSearchParams(location.search).get("next");
      if (q && q.indexOf((/^\/m(\/|$)/.test(location.pathname) ? "/m" : "/web") + "/") === 0 && !/\/(login|register)/.test(q)) {
        location.href = q;
        return;
      }
      var saved = sessionStorage.getItem(POST_LOGIN);
      if (saved && (PUBLIC[saved] || PRIVATE[saved])) dest = saved;
      sessionStorage.removeItem(POST_LOGIN);
    } catch (e) {}
    if (global.teeshotStorage && global.teeshotStorage.syncAuthCookie) {
      global.teeshotStorage.syncAuthCookie();
    }
    if (typeof global.teeshotRefreshProfile === "function") {
      global.teeshotRefreshProfile();
    }
    location.href = pageFor(dest);
  };

  document.addEventListener(
    "click",
    function (e) {
      var el = e.target && e.target.closest && e.target.closest("a.out");
      if (el && /log\s*out/i.test(el.textContent || "")) {
        e.preventDefault();
        global.teeshotLogout();
      }
    },
    true,
  );
})(typeof window !== "undefined" ? window : globalThis);