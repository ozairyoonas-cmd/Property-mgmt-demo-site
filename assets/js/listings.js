/* ==========================================================================
   Public listings — artwork, cards, filtering.

   Every image on this site is generated SVG rather than a photograph, so the
   pages make no network requests at all. The artwork is deterministic: the
   same reference always draws the same skyline.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});

  /* --- Deterministic pseudo-random from a string ------------------------ */

  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      return ((h >>> 0) % 10000) / 10000;
    };
  }

  /* --- Artwork ----------------------------------------------------------
     A layered elevation: sky, a disc, a far skyline, then a foreground built
     to suit the asset type. Colors come from CSS tokens so the drawings
     follow the theme.
     -------------------------------------------------------------------- */

  function windows(x, y, w, h, cols, rows, rnd) {
    var out = "";
    var padX = w * 0.14, padY = h * 0.1;
    var cw = (w - padX * 2) / cols, ch = (h - padY * 2) / rows;
    for (var c = 0; c < cols; c++) {
      for (var r = 0; r < rows; r++) {
        if (rnd() < 0.26) continue;
        out += '<rect x="' + (x + padX + c * cw + cw * 0.16).toFixed(1) +
          '" y="' + (y + padY + r * ch + ch * 0.18).toFixed(1) +
          '" width="' + (cw * 0.68).toFixed(1) + '" height="' + (ch * 0.58).toFixed(1) +
          '" rx="0.8" fill="var(--art-win)" opacity="' + (0.5 + rnd() * 0.5).toFixed(2) + '"/>';
      }
    }
    return out;
  }

  AN.artwork = function (type, seed) {
    var rnd = seeded(seed || type);
    var W = 400, H = 250, ground = 202;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';

    s += '<defs><linearGradient id="sky-' + seed + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="var(--art-sky-1)"/>' +
      '<stop offset="1" stop-color="var(--art-sky-2)"/></linearGradient></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#sky-' + seed + ')"/>';

    /* Sun disc, low and off to one side. */
    s += '<circle cx="' + (300 + rnd() * 60).toFixed(0) + '" cy="' + (58 + rnd() * 26).toFixed(0) +
      '" r="' + (20 + rnd() * 12).toFixed(0) + '" fill="var(--art-accent)" opacity=".26"/>';

    /* Far skyline — always present, keeps every card in the same city. */
    var x = -10;
    while (x < W + 10) {
      var bw = 16 + rnd() * 30;
      var bh = 34 + rnd() * 78;
      s += '<rect x="' + x.toFixed(0) + '" y="' + (ground - bh).toFixed(0) +
        '" width="' + bw.toFixed(0) + '" height="' + bh.toFixed(0) + '" fill="var(--art-far)"/>';
      x += bw + 3;
    }

    /* Mid layer */
    x = -20;
    while (x < W + 10) {
      var mw = 26 + rnd() * 40;
      var mh = 22 + rnd() * 48;
      s += '<rect x="' + x.toFixed(0) + '" y="' + (ground - mh).toFixed(0) +
        '" width="' + mw.toFixed(0) + '" height="' + mh.toFixed(0) + '" rx="1.5" fill="var(--art-mid)"/>';
      x += mw + 8;
    }

    /* Foreground, by asset type */
    if (type === "house" || type === "townhome") {
      var bx = 96, bwid = 208, bhgt = 84, by = ground - bhgt;
      s += '<path d="M' + (bx - 14) + ',' + by + ' L' + (bx + bwid / 2) + ',' + (by - 34) +
        ' L' + (bx + bwid + 14) + ',' + by + ' Z" fill="var(--art-accent)"/>';
      s += '<rect x="' + bx + '" y="' + by + '" width="' + bwid + '" height="' + bhgt + '" fill="var(--art-near)"/>';
      s += windows(bx, by, bwid, bhgt - 26, 4, 1, rnd);
      s += '<rect x="' + (bx + bwid / 2 - 15) + '" y="' + (ground - 40) +
        '" width="30" height="40" rx="2" fill="var(--art-win)" opacity=".85"/>';
      /* A Georgia pine on the lot line. */
      s += '<rect x="56" y="' + (ground - 30) + '" width="5" height="30" fill="var(--art-near)"/>';
      s += '<path d="M58.5,' + (ground - 96) + ' L74,' + (ground - 62) + ' L64,' + (ground - 62) +
        ' L78,' + (ground - 34) + ' L39,' + (ground - 34) + ' L53,' + (ground - 62) +
        ' L43,' + (ground - 62) + ' Z" fill="var(--art-near)"/>';
    } else if (type === "industrial") {
      var wx = 62, ww = 276, wh = 68, wy = ground - wh;
      s += '<path d="M' + wx + ',' + wy + ' L' + (wx + 34) + ',' + (wy - 20) +
        ' L' + (wx + ww) + ',' + (wy - 20) + ' L' + (wx + ww) + ',' + wy + ' Z" fill="var(--art-accent)"/>';
      s += '<rect x="' + wx + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" fill="var(--art-near)"/>';
      for (var d = 0; d < 4; d++) {
        s += '<rect x="' + (wx + 22 + d * 66) + '" y="' + (wy + 20) +
          '" width="46" height="' + (wh - 20) + '" rx="2" fill="var(--art-win)" opacity=".7"/>';
      }
    } else if (type === "retail") {
      /* A strip center: upper story, an awning, then glazing split into bays. */
      var rx = 70, rw = 260, rh = 128, ry = ground - rh;
      s += '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="var(--art-near)"/>';
      s += windows(rx, ry, rw, 56, 5, 2, rnd);
      s += '<rect x="' + (rx - 10) + '" y="' + (ry + 66) + '" width="' + (rw + 20) +
        '" height="11" rx="3" fill="var(--art-accent)"/>';
      for (var b = 0; b < 4; b++) {
        s += '<rect x="' + (rx + 12 + b * 62) + '" y="' + (ry + 84) +
          '" width="50" height="' + (rh - 84) + '" rx="2" fill="var(--art-win)" opacity=".82"/>';
      }
    } else if (type === "office") {
      var ox = 118, ow = 164, oh = 158, oy = ground - oh;
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + ow + '" height="' + oh + '" rx="3" fill="var(--art-near)"/>';
      s += windows(ox, oy, ow, oh - 16, 5, 8, rnd);
      s += '<rect x="' + (ox + ow / 2 - 3) + '" y="' + (oy - 26) + '" width="6" height="26" fill="var(--art-accent)"/>';
    } else {
      /* apartment / studio — a pair of residential towers */
      var ax = 96, aw = 104, ah = 148;
      s += '<rect x="' + ax + '" y="' + (ground - ah) + '" width="' + aw + '" height="' + ah + '" rx="3" fill="var(--art-near)"/>';
      s += windows(ax, ground - ah, aw, ah - 14, 4, 7, rnd);
      var a2 = ax + aw + 10, aw2 = 88, ah2 = 112;
      s += '<rect x="' + a2 + '" y="' + (ground - ah2) + '" width="' + aw2 + '" height="' + ah2 + '" rx="3" fill="var(--art-accent)"/>';
      s += windows(a2, ground - ah2, aw2, ah2 - 12, 3, 5, rnd);
    }

    s += '<rect x="0" y="' + ground + '" width="' + W + '" height="' + (H - ground) + '" fill="var(--art-ground)"/>';
    s += "</svg>";
    return s;
  };

  /* --- Icons ------------------------------------------------------------ */

  var ICON = {
    bed: '<path d="M2 17v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M2 17v3M22 17v3M2 14h20M6 10V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3"/>',
    bath: '<path d="M4 12V6a2 2 0 0 1 3.4-1.4M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM7 6h.01M6 19l-1 2M18 19l1 2"/>',
    area: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    car: '<path d="M5 17h14M6 17v2M18 17v2M4 13l1.6-5A2 2 0 0 1 7.5 6.5h9A2 2 0 0 1 18.4 8l1.6 5v4H4v-4ZM7 13h10"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + "</svg>";
  }

  /* --- Card -------------------------------------------------------------- */

  AN.listingCard = function (p) {
    var price = p.purpose === "rent"
      ? AN.money(p.price) + ' <span>/ month</span>'
      : AN.money(p.price);

    var meta = "";
    if (p.beds !== null) {
      meta += "<span>" + icon("bed") + (p.beds === 0 ? "Studio" : p.beds + " bed") + "</span>";
    }
    meta += "<span>" + icon("bath") + p.baths + " bath</span>";
    meta += "<span>" + icon("area") + p.area.toLocaleString(AN.LOCALE) + " sq ft</span>";
    if (p.parking) meta += "<span>" + icon("car") + p.parking + "</span>";

    return '<article class="listing">' +
      '<div class="listing__media">' + AN.artwork(p.type, p.ref) +
      '<span class="listing__tag' + (p.purpose === "sale" ? " listing__tag--gold" : "") + '">' +
      (p.purpose === "sale" ? "For sale" : "For rent") + "</span></div>" +
      '<div class="listing__body">' +
      '<p class="listing__price">' + price + "</p>" +
      '<h3 class="listing__name">' + AN.esc(p.name) + "</h3>" +
      '<p class="listing__loc">' + AN.esc(p.community) + " · Ref " + AN.esc(p.ref) + "</p>" +
      '<p class="small muted mt-3">' + AN.esc(p.blurb) + "</p>" +
      '<div class="mt-3"><span class="pill">' + AN.esc(AN.TYPE_LABEL[p.type]) + "</span> " +
      '<span class="pill pill--gold">' + AN.esc(p.badge) + "</span> " +
      '<span class="pill">' + AN.esc(p.lease) + "</span></div>" +
      '<div class="listing__meta">' + meta + "</div>" +
      "</div></article>";
  };

  /* --- Page wiring ------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("listing-grid");
    if (!grid) return;

    var empty = document.getElementById("listing-empty");
    var count = document.getElementById("listing-count");
    var form = document.getElementById("listing-filters");

    /* Deep link: properties.html?purpose=sale */
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("purpose");

    /* A monthly rent and a sale price are not on the same scale, so a price
       threshold carries the purpose it belongs to and implies that filter. */
    var state = {
      purpose: initial === "sale" || initial === "rent" ? initial : "all",
      type: "all", max: "any", maxFor: null
    };

    Array.prototype.forEach.call(form.querySelectorAll("[data-purpose]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-purpose") === state.purpose));
    });

    function matches(p) {
      if (state.purpose !== "all" && p.purpose !== state.purpose) return false;
      if (state.type !== "all" && p.type !== state.type) return false;
      if (state.max !== "any") {
        if (state.maxFor && p.purpose !== state.maxFor) return false;
        if (p.price > Number(state.max)) return false;
      }
      return true;
    }

    function render() {
      var rows = AN.LISTINGS.filter(matches);
      grid.innerHTML = rows.map(AN.listingCard).join("");
      empty.hidden = rows.length > 0;
      count.textContent = rows.length === 1 ? "1 property" : rows.length + " properties";
    }

    form.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-purpose]");
      if (!chip) return;
      state.purpose = chip.getAttribute("data-purpose");
      Array.prototype.forEach.call(form.querySelectorAll("[data-purpose]"), function (b) {
        b.setAttribute("aria-pressed", String(b === chip));
      });
      render();
    });

    form.addEventListener("change", function (e) {
      if (e.target.name === "type") state.type = e.target.value;
      if (e.target.name === "max") {
        state.max = e.target.value;
        var opt = e.target.options[e.target.selectedIndex];
        state.maxFor = (opt && opt.getAttribute("data-for")) || null;
      }
      render();
    });

    form.addEventListener("submit", function (e) { e.preventDefault(); });

    render();
  });
})();
