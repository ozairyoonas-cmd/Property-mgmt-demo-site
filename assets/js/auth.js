/* ==========================================================================
   Demo sign-in — NOT authentication.

   There is no server. The "accounts" are plain objects in data.js, which the
   browser downloads in full, and signing in writes a key to sessionStorage.
   This exists so the portal can be walked end to end; it protects nothing and
   must not be used as a model for a real login.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});
  var KEY = "alnoor.demo.session";

  AN.signIn = function (email, password) {
    var id = String(email || "").trim().toLowerCase();
    var account = AN.ACCOUNTS[id];
    if (!account || account.password !== password) return null;
    try { sessionStorage.setItem(KEY, id); } catch (e) { /* storage blocked */ }
    return account;
  };

  AN.signOut = function () {
    try { sessionStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
  };

  AN.session = function () {
    var id;
    try { id = sessionStorage.getItem(KEY); } catch (e) { return null; }
    if (!id || !AN.ACCOUNTS[id]) return null;
    var account = AN.ACCOUNTS[id];
    return { id: id, account: account };
  };

  /* Bounce anyone who lands on a portal page without a demo session. */
  AN.requireSession = function (loginPath) {
    var s = AN.session();
    if (!s) {
      window.location.replace(loginPath || "../login.html");
      return null;
    }
    return s;
  };
})();
