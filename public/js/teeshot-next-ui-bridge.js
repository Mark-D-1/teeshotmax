(function (global) {
  global.__TEESHOT_NEXT_UI__ = true;
  global.__TEESHOT_LIVE_API__ = true;
  global.__FAIRWAY_NEXT__ = true;

  function sectionBase() {
    var s = document.body && document.body.dataset.section;
    return s === "m" ? "/m" : "/web";
  }

  global.__TEESHOT_ACCOUNT_PATH__ = function () {
    return sectionBase() + "/login";
  };

  global.teeshotPageFor = function (routeKey) {
    var b = sectionBase();
    var map = {
      auth: b + "/login",
      play: b + "/play",
      pay: b + "/checkout",
      swings: b + "/my-swings",
      wins: b + "/my-wins",
      result: b + "/shot-result",
      coaching: b + "/coaching",
      board: b + "/leaderboard",
      find: b + "/find-course",
      support: b + "/support",
      landing: b,
    };
    return map[routeKey] || b + "/login";
  };

  var page = document.body && document.body.dataset.page;
  if (page === "checkout") global.__ROUTE__ = "pay";
  if (page === "login" || page === "login-code" || page === "register") {
    global.__ROUTE__ = "auth";
  }

})(typeof window !== "undefined" ? window : globalThis);