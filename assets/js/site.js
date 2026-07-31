/* ==========================================================================
   Shared site behaviour: theme toggle, mobile nav, footer year, demo forms.
   ========================================================================== */

window.NG = window.NG || {};

NG.theme = {
  KEY: "ng.theme",
  apply(mode) {
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
      localStorage.setItem(this.KEY, mode);
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.removeItem(this.KEY);
    }
  },
  current() {
    const stamped = document.documentElement.getAttribute("data-theme");
    if (stamped) return stamped;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  },
  toggle() { this.apply(this.current() === "dark" ? "light" : "dark"); }
};

document.addEventListener("DOMContentLoaded", function () {

  /* Theme toggle */
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
      NG.theme.toggle();
      btn.setAttribute("aria-label",
        NG.theme.current() === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  });

  /* Mobile nav */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* Mark the current page in the nav without hand-editing every file */
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav] a, .portal-nav a").forEach(a => {
    const target = a.getAttribute("href").split("/").pop();
    if (target === here) a.setAttribute("aria-current", "page");
  });

  /* Demo forms never submit anywhere — they acknowledge and reset. */
  document.querySelectorAll("[data-demo-form]").forEach(form => {
    const ok = form.querySelector("[data-form-success]");
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (ok) {
        ok.removeAttribute("hidden");
        ok.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  });
});
