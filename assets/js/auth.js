/* ==========================================================================
   Demo-only sign-in.

   This is a static site with no server: the "accounts" live in data.js and the
   session is a flag in sessionStorage. It exists to demonstrate the portal UX,
   NOT to protect anything. Nothing here is real authentication — do not model a
   production login on it.
   ========================================================================== */

window.NG = window.NG || {};

NG.auth = {
  KEY: "ng.demo.session",

  signIn(email, password) {
    const key = String(email || "").trim().toLowerCase();
    const account = NG.ACCOUNTS[key];
    if (!account || account.password !== password) return null;
    sessionStorage.setItem(this.KEY, key);
    return account;
  },

  signOut() {
    sessionStorage.removeItem(this.KEY);
  },

  currentKey() {
    return sessionStorage.getItem(this.KEY);
  },

  current() {
    const key = this.currentKey();
    return key ? NG.ACCOUNTS[key] || null : null;
  },

  /* Portal pages call this first. Bounces to login when there's no session. */
  require(loginPath) {
    const account = this.current();
    if (!account) {
      window.location.replace(loginPath || "../login.html");
      return null;
    }
    return account;
  }
};

/* Wires the shared portal chrome: user name, sign-out, active nav item. */
NG.mountPortalChrome = function (account) {
  document.querySelectorAll("[data-user-name]").forEach(el => { el.textContent = account.name; });
  document.querySelectorAll("[data-user-entity]").forEach(el => { el.textContent = account.entity; });

  document.querySelectorAll("[data-signout]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      NG.auth.signOut();
      window.location.href = "../index.html";
    });
  });
};
