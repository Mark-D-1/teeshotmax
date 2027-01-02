(function (global) {
  var ENTRY_KEY = "teeskills_entry";
  var USER_ID_KEY = "userId";
  var PROFILE_KEY = "teeshot_profile";
  var ENROLLMENT_KEY = "teeshot_enrollment";
  var BET_PAID_KEY = "teeshot_bet_paid";
  var USER_ID_PATTERN = /^(US|IN)_\+[1-9]\d{6,14}$/;
  var AUTH_COOKIE = "teeshot_authed";

  function setAuthCookie(on) {
    try {
      if (on) {
        document.cookie =
          AUTH_COOKIE + "=1; path=/; SameSite=Lax; max-age=31536000";
      } else {
        document.cookie = AUTH_COOKIE + "=; path=/; max-age=0";
      }
    } catch (e) {}
  }

  function readEntry() {
    try {
      var raw = localStorage.getItem(ENTRY_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeEntry(entry) {
    localStorage.setItem(ENTRY_KEY, JSON.stringify(entry));
  }

  function getUserId() {
    var userId = localStorage.getItem(USER_ID_KEY);
    if (!userId || !USER_ID_PATTERN.test(userId)) return null;
    return userId;
  }

  function setUserId(userId) {
    if (!USER_ID_PATTERN.test(userId)) throw new Error("Invalid user ID");
    localStorage.setItem(USER_ID_KEY, userId);
    setAuthCookie(true);
  }

  function getProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function setProfile(profile) {
    try {
      if (!profile) {
        localStorage.removeItem(PROFILE_KEY);
        return;
      }
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {}
  }

  function clearUserId() {
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem("teeshot_swings");
    setAuthCookie(false);
  }

  function clearEntry() {
    localStorage.removeItem(ENTRY_KEY);
  }

  function clearEnrollment() {
    try {
      sessionStorage.removeItem(ENROLLMENT_KEY);
    } catch (e) {}
  }

  function syncAuthCookie() {
    setAuthCookie(!!getUserId());
  }

  function clearBetPaid() {
    try {
      localStorage.removeItem(BET_PAID_KEY);
    } catch (e) {}
  }

  function isBetPaid() {
    try {
      return localStorage.getItem(BET_PAID_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function markBetPaid() {
    try {
      localStorage.setItem(BET_PAID_KEY, "1");
    } catch (e) {}
  }

  function clearSession() {
    clearUserId();
    // The login cookie cannot be removed from here; if this fails it only lasts until the next login.
    fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(function () {});
    clearEntry();
    clearEnrollment();
    clearBetPaid();
    try {
      sessionStorage.removeItem("teeshot_checkout");
      sessionStorage.removeItem("teeshot_payment_intent");
      sessionStorage.removeItem("teeshot_post_login");
      sessionStorage.removeItem("teeshot_auth_phone");
      sessionStorage.removeItem("teeshot_auth_cc");
      sessionStorage.removeItem("teeshot_phone_session");
    } catch (e) {}
  }

  global.teeshotStorage = {
    readEntry: readEntry,
    writeEntry: writeEntry,
    getUserId: getUserId,
    setUserId: setUserId,
    getProfile: getProfile,
    setProfile: setProfile,
    clearUserId: clearUserId,
    clearEntry: clearEntry,
    clearEnrollment: clearEnrollment,
    clearBetPaid: clearBetPaid,
    isBetPaid: isBetPaid,
    markBetPaid: markBetPaid,
    clearSession: clearSession,
    syncAuthCookie: syncAuthCookie,
  };

  syncAuthCookie();
})(typeof window !== "undefined" ? window : globalThis);
