(function (global) {
  var TIMEOUT_MS = 12000;

  /** The server no longer accepts this player's login. Same rule as lib/login-again.ts. */
  function loginAgain(code) {
    if (code !== "LOGIN_REQUIRED" && code !== "WRONG_PLAYER") return;
    // Several requests can be refused at once: forget the login only once.
    if (global.teeshotStorage && global.teeshotStorage.getUserId()) global.teeshotStorage.clearSession();
    var page = /^\/(m|web)\/(play|checkout|my-swings|my-wins|shot-result|coaching)(\/|\.|$)/.exec(location.pathname);
    if (!page) return;
    location.replace("/" + page[1] + "/login?next=" + encodeURIComponent(location.pathname + location.search));
  }

  function request(path, init) {
    init = init || {};
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, init.timeoutMs || TIMEOUT_MS);

    return fetch(path, {
      method: init.method || "GET",
      body: init.body,
      signal: controller.signal,
      cache: "no-store",
      headers: Object.assign(
        { "Content-Type": "application/json" },
        init.headers || {},
      ),
    })
      .then(function (response) {
        clearTimeout(timer);
        return response.json().catch(function () {
          return {};
        }).then(function (data) {
          if (!response.ok) {
            loginAgain(data.code);
            var message =
              data.message || data.error || "Request failed (" + response.status + ")";
            var err = new Error(message);
            err.status = response.status;
            throw err;
          }
          return data;
        });
      })
      .catch(function (err) {
        clearTimeout(timer);
        if (err && err.name === "AbortError") {
          throw new Error("Request timed out — check your connection or API URL");
        }
        throw err;
      });
  }

  global.teeshotApi = {
    auth: {
      sendOtp: function (phone, countryCode) {
        return request("/api/auth/send-otp", {
          method: "POST",
          body: JSON.stringify({ phone: phone, countryCode: countryCode }),
        });
      },
      verifyOtp: function (phone, countryCode, code) {
        return request("/api/auth/verify-otp", {
          method: "POST",
          body: JSON.stringify({ phone: phone, countryCode: countryCode, code: code }),
        });
      },
      register: function (body) {
        return request("/api/auth/register", {
          method: "POST",
          body: JSON.stringify(body),
        });
      },
      me: function (userId) {
        return request(
          "/api/auth/me?userId=" + encodeURIComponent(userId),
        );
      },
    },
    payments: {
      eligibility: function (userId) {
        return request(
          "/api/payments/bet-eligibility?userId=" + encodeURIComponent(userId),
        );
      },
      createIntent: function (body) {
        return request("/api/payments/create-intent", {
          method: "POST",
          body: JSON.stringify(body),
        });
      },
      confirm: function (body) {
        return request("/api/payments/confirm", {
          method: "POST",
          body: JSON.stringify(body),
        });
      },
    },
    shots: {
      list: function (userId, limit, offset) {
        limit = limit == null ? 50 : limit;
        offset = offset == null ? 0 : offset;
        return request(
          "/api/shots?userId=" +
            encodeURIComponent(userId) +
            "&limit=" +
            limit +
            "&offset=" +
            offset +
            "&view=player",
        );
      },
      get: function (userId, shotId) {
        var path =
          "/api/shots/" +
          encodeURIComponent(shotId) +
          "?userId=" +
          encodeURIComponent(userId) +
          "&view=player";
        // The page asked for this shot while its HTML was still loading (lib/mobile-shot-loader.ts): use that answer.
        var early = window.__teeshotEarlyShot;
        if (early && early.path === path) {
          delete window.__teeshotEarlyShot;
          if (Date.now() - early.created < 15000) {
            return early.promise.catch(function () {
              return window.teeshotApi.shots.get(userId, shotId);
            });
          }
        }
        return request(path).then(function (data) {
          if (data.shot) return data.shot;
          if (data.shotId) return data;
          throw new Error("Shot not found");
        });
      },
      /** The "How to land it closer" card. The server finishes its picture first, so this can take longer. */
      landCloser: function (userId, shotId) {
        return request(
          "/api/shots/" +
            encodeURIComponent(shotId) +
            "/land-closer?userId=" +
            encodeURIComponent(userId),
          { timeoutMs: 45000 },
        ).then(function (data) {
          return data.landCloser || null;
        });
      },
    },
    leaderboard: {
      winners: function (page, limit, courseName, date, includeCurrent) {
        page = page == null ? 1 : page;
        limit = limit == null ? 100 : limit;
        var params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (courseName) params.set("courseName", courseName);
        if (date) params.set("date", date);
        if (includeCurrent) params.set("includeCurrent", "true");
        return request("/api/leaderboard/winners?" + params);
      },
      live: function (page, limit, courseName, view) {
        page = page == null ? 1 : page;
        limit = limit == null ? 20 : limit;
        var params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (courseName) params.set("courseName", courseName);
        if (view) params.set("view", view);
        return request("/api/leaderboard/live?" + params);
      },
      courses: function () {
        return request("/api/leaderboard/courses");
      },
      winner: function (winnerId) {
        return request(
          "/api/leaderboard/winners/" + encodeURIComponent(winnerId),
        );
      },
      contestShot: function (shotId) {
        return request(
          "/api/leaderboard/shots/" + encodeURIComponent(shotId),
        ).then(function (data) {
          if (data.shot) return data.shot;
          if (data.shotId) return data;
          throw new Error("Shot not found");
        });
      },
      hioWinners: function (courseName, date) {
        var params = new URLSearchParams();
        if (courseName) params.set("courseName", courseName);
        if (date) params.set("date", date);
        var query = params.toString();
        return request(
          "/api/leaderboard/hio-winners" + (query ? "?" + query : ""),
        );
      },
    },
    contests: {
      prizePot: function () {
        return request("/api/contests/current-prize-pot");
      },
    },
    support: {
      categories: function () {
        return request("/api/support/categories");
      },
      createTicket: function (body) {
        return request("/api/support/tickets", {
          method: "POST",
          body: JSON.stringify(body),
        });
      },
      listTickets: function (userId, limit, offset) {
        limit = limit == null ? 50 : limit;
        offset = offset == null ? 0 : offset;
        return request(
          "/api/support/tickets?userId=" +
            encodeURIComponent(userId) +
            "&limit=" +
            limit +
            "&offset=" +
            offset,
        );
      },
      getTicket: function (userId, ticketNumber) {
        return request(
          "/api/support/tickets/" +
            encodeURIComponent(ticketNumber) +
            "?userId=" +
            encodeURIComponent(userId),
        );
      },
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
