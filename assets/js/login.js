/* ==========================================================================
   Demo sign-in form. See auth.js — this is not authentication.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("signin");
    if (!form) return;

    var err = document.getElementById("signin-error");

    /* Already signed in? Go straight through. */
    if (window.AN.session()) window.location.replace("portal/dashboard.html");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.hidden = true;

      var account = window.AN.signIn(form.elements.email.value, form.elements.password.value);
      if (!account) {
        err.hidden = false;
        err.textContent = "That email and password pair is not one of the demo accounts. Both are listed below the form.";
        form.elements.password.focus();
        form.elements.password.select();
        return;
      }

      window.location.href = "portal/dashboard.html";
    });

    /* One-click fill for the demo accounts. */
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-fill]");
      if (!b) return;
      form.elements.email.value = b.getAttribute("data-fill");
      form.elements.password.value = b.getAttribute("data-pass");
      err.hidden = true;
      form.elements.email.focus();
    });
  });
})();
