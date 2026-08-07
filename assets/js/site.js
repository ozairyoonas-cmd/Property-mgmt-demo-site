/* ==========================================================================
   Global UI: theme, navigation, sticky header, demo form handling.
   Runs on every page. No dependencies.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;

  /* --- Theme ------------------------------------------------------------ */

  var STORE = "alnoor.theme";

  function stored() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }

  function apply(theme) {
    if (theme === "light" || theme === "dark") root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
  }

  function current() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  apply(stored());

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    var next = current() === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(STORE, next); } catch (err) { /* private mode */ }
    btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
  });

  /* --- Mobile navigation ------------------------------------------------ */

  var burger = document.querySelector("[data-burger]");
  var nav = document.getElementById("primary-nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* --- Sticky header shadow --------------------------------------------- */

  var masthead = document.querySelector(".masthead");
  if (masthead) {
    var onScroll = function () {
      masthead.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- Current year ----------------------------------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Demo forms -------------------------------------------------------
     Nothing is transmitted anywhere. The form validates, then swaps itself
     for a confirmation so the flow can be walked end to end.
     -------------------------------------------------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll("[data-demo-form]"), function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var done = document.getElementById(form.getAttribute("data-demo-form"));
      if (!done) return;

      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var slot = done.querySelector("[data-fill-name]");
      if (slot) slot.textContent = name.trim().split(/\s+/)[0] || "there";

      form.hidden = true;
      done.hidden = false;
      done.setAttribute("tabindex", "-1");
      done.focus();
      done.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  });
})();
