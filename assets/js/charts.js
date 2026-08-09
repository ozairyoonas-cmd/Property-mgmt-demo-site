/* ==========================================================================
   Charts — hand-rolled SVG, no libraries.

   Two forms only, each matched to the job its data does:
     AN.groupedBars  two measures over time, one shared y-axis
     AN.rankedBars   a single measure compared across categories

   House rules held here: one y-axis and never a second; bars capped at 24px
   with a 4px rounded data-end and a square baseline; a 2px surface-colored
   gap between touching bars; recessive hairline gridlines; series color on
   the mark only, every glyph of text in an ink token; a legend whenever two
   series share a frame; hover tooltips; and a table view of the same numbers
   for anyone the colors fail.

   Series colors are read from CSS custom properties so light and dark are
   two designed palettes rather than one auto-inverted one. Both pairs were
   run through a color-vision-deficiency check against the surfaces actually
   used — worst adjacent pair 12.4 ΔE light, 10.4 dark under protanopia, on a
   floor of 8.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});

  /* --- Small helpers ---------------------------------------------------- */

  var NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    return n;
  }

  function token(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  /* Pick the axis top and the tick count together, so every gridline lands on
     a round number. Choosing a "nice" maximum first and then dividing it by a
     fixed tick count is what produces axes labelled 19K / 38K / 56K. */
  function scale(dataMax, target) {
    if (!(dataMax > 0)) return { max: 1, ticks: 1 };
    var raw = dataMax / (target || 4);
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var n = raw / p;
    var step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
    var max = Math.ceil(dataMax / step) * step;
    return { max: max, ticks: Math.max(1, Math.round(max / step)) };
  }

  /* Rounded at the data end, square where it meets the baseline. */
  function barUp(x, y, w, h, r) {
    r = Math.min(r, w / 2, Math.max(h, 0));
    if (h <= 0.5) return "M" + x + "," + (y + h) + " h" + w;
    return "M" + x + "," + (y + h) +
      " L" + x + "," + (y + r) +
      " Q" + x + "," + y + " " + (x + r) + "," + y +
      " L" + (x + w - r) + "," + y +
      " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) +
      " L" + (x + w) + "," + (y + h) + " Z";
  }

  function barRight(x, y, w, h, r) {
    r = Math.min(r, Math.max(w, 0), h / 2);
    if (w <= 0.5) return "M" + x + "," + y + " v" + h;
    return "M" + x + "," + y +
      " L" + (x + w - r) + "," + y +
      " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) +
      " L" + (x + w) + "," + (y + h - r) +
      " Q" + (x + w) + "," + (y + h) + " " + (x + w - r) + "," + (y + h) +
      " L" + x + "," + (y + h) + " Z";
  }

  /* --- Shared tooltip --------------------------------------------------- */

  var tip;

  function tipEl() {
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "tip";
      tip.setAttribute("role", "status");
      document.body.appendChild(tip);
    }
    return tip;
  }

  function showTip(html, evt) {
    var t = tipEl();
    t.innerHTML = html;
    t.classList.add("is-on");
    var box = t.getBoundingClientRect();
    var x = Math.min(Math.max(8, evt.clientX - box.width / 2), window.innerWidth - box.width - 8);
    var y = evt.clientY - box.height - 14;
    if (y < 8) y = evt.clientY + 18;
    t.style.left = x + "px";
    t.style.top = y + "px";
  }

  function hideTip() {
    if (tip) tip.classList.remove("is-on");
  }

  function hoverable(node, html) {
    node.addEventListener("mousemove", function (e) { showTip(html, e); });
    node.addEventListener("mouseleave", hideTip);
    node.addEventListener("focus", function (e) {
      var r = node.getBoundingClientRect();
      showTip(html, { clientX: r.left + r.width / 2, clientY: r.top });
    });
    node.addEventListener("blur", hideTip);
  }

  /* --- Legend and table view -------------------------------------------
     The table is the accessible twin of every chart: identical numbers, no
     color required to read them.
     -------------------------------------------------------------------- */

  function legendFor(series) {
    var wrap = document.createElement("div");
    wrap.className = "legend";
    series.forEach(function (s) {
      var span = document.createElement("span");
      var swatch = document.createElement("i");
      swatch.style.background = s.color;
      span.appendChild(swatch);
      span.appendChild(document.createTextNode(s.name));
      wrap.appendChild(span);
    });
    return wrap;
  }

  function tableView(head, rows) {
    var box = document.createElement("div");
    box.className = "table-scroll mt-3";
    box.hidden = true;

    var html = '<table class="data"><thead><tr>';
    head.forEach(function (h, i) {
      html += '<th' + (i ? ' class="r"' : "") + ">" + AN.esc(h) + "</th>";
    });
    html += "</tr></thead><tbody>";
    rows.forEach(function (r) {
      html += "<tr>";
      r.forEach(function (c, i) {
        html += "<td" + (i ? ' class="r num"' : "") + ">" + AN.esc(c) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table>";
    box.innerHTML = html;
    return box;
  }

  function tableToggle(box) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--ghost btn--sm mt-3";
    btn.textContent = "View as table";
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      box.hidden = !box.hidden;
      btn.setAttribute("aria-expanded", String(!box.hidden));
      btn.textContent = box.hidden ? "View as table" : "Hide table";
    });
    return btn;
  }

  /* --- Responsive redraw ------------------------------------------------ */

  function responsive(host, draw) {
    var frame = document.createElement("div");
    frame.className = "chart";
    host.appendChild(frame);

    var last = 0;
    var render = function () {
      var w = frame.clientWidth;
      if (!w || Math.abs(w - last) < 2) return;
      last = w;
      frame.innerHTML = "";
      frame.appendChild(draw(w));
    };

    render();
    if (!last) requestAnimationFrame(render);

    if (window.ResizeObserver) new ResizeObserver(render).observe(frame);
    else window.addEventListener("resize", render);

    /* Series colors are theme-dependent, so redraw when the theme moves. */
    new MutationObserver(function () { last = 0; render(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      last = 0; render();
    });
  }

  /* ======================================================================
     Grouped bars — two measures across the same time axis.
     opts: { labels, series: [{name, key, values}], fmt, tipFmt }
     ====================================================================== */

  AN.groupedBars = function (host, opts) {
    if (!host) return;
    host.innerHTML = "";

    var fmt = opts.fmt || function (v) { return String(v); };
    var colors = ["--series-1", "--series-2"];

    var legendHost = document.createElement("div");
    host.appendChild(legendHost);

    var rows = opts.labels.map(function (lab, i) {
      return [lab].concat(opts.series.map(function (s) { return fmt(s.values[i]); }));
    });
    var table = tableView(["Month"].concat(opts.series.map(function (s) { return s.name; })), rows);

    responsive(host, function (W) {
      var series = opts.series.map(function (s, i) {
        return { name: s.name, values: s.values, color: token(colors[i % colors.length]) };
      });

      legendHost.innerHTML = "";
      legendHost.appendChild(legendFor(series));

      var H = W < 520 ? 230 : 290;
      var pad = { t: 14, r: 6, b: 30, l: W < 520 ? 44 : 58 };
      var pw = Math.max(10, W - pad.l - pad.r);
      var ph = Math.max(10, H - pad.t - pad.b);

      var peak = 0;
      series.forEach(function (s) { s.values.forEach(function (v) { if (v > peak) peak = v; }); });
      var axis = scale(peak, H < 260 ? 3 : 4);
      var max = axis.max;

      var svg = el("svg", {
        viewBox: "0 0 " + W + " " + H, width: W, height: H,
        role: "img", "aria-label": opts.label || "Bar chart"
      });

      /* Gridlines + y labels */
      var ticks = axis.ticks;
      for (var t = 0; t <= ticks; t++) {
        var v = (max / ticks) * t;
        var y = pad.t + ph - (v / max) * ph;
        svg.appendChild(el("line", {
          class: "grid-line", x1: pad.l, x2: pad.l + pw, y1: y, y2: y
        }));
        var lbl = el("text", {
          x: pad.l - 9, y: y + 4, "text-anchor": "end",
          "font-size": W < 520 ? 10 : 11
        });
        lbl.textContent = AN.money(v, { compact: true, bare: true });
        svg.appendChild(lbl);
      }

      svg.appendChild(el("line", {
        class: "axis-line", x1: pad.l, x2: pad.l + pw, y1: pad.t + ph, y2: pad.t + ph
      }));

      /* Bars */
      var n = opts.labels.length;
      var group = pw / n;
      var bw = Math.min(24, Math.max(5, (group - 14) / series.length));
      var gap = 2;
      var span = bw * series.length + gap * (series.length - 1);

      /* Below roughly 26px a label per group collides; show every other one. */
      var labelEvery = group < 26 ? 2 : 1;

      opts.labels.forEach(function (lab, i) {
        var cx = pad.l + group * i + group / 2;
        var x0 = cx - span / 2;

        series.forEach(function (s, si) {
          var val = s.values[i];
          var h = (val / max) * ph;
          var x = x0 + si * (bw + gap);
          var y = pad.t + ph - h;

          var path = el("path", {
            d: barUp(x, y, bw, h, 4), fill: s.color, tabindex: "0",
            role: "img", "aria-label": lab + ", " + s.name + " " + fmt(val)
          });
          hoverable(path, "<b>" + AN.esc(lab) + "</b>" + AN.esc(s.name) + " · " + AN.esc(fmt(val)));
          svg.appendChild(path);
        });

        if (i % labelEvery === 0) {
          var xl = el("text", {
            x: cx, y: pad.t + ph + 19, "text-anchor": "middle",
            "font-size": W < 520 ? 10 : 11.5
          });
          xl.textContent = lab;
          svg.appendChild(xl);
        }
      });

      return svg;
    });

    host.appendChild(tableToggle(table));
    host.appendChild(table);
  };

  /* ======================================================================
     Ranked horizontal bars — one measure across categories.
     A single series carries no identity to encode, so it takes one hue and
     a direct value label instead of a legend.
     opts: { rows: [{k, v}], fmt, total }
     ====================================================================== */

  AN.rankedBars = function (host, opts) {
    if (!host) return;
    host.innerHTML = "";

    var fmt = opts.fmt || function (v) { return String(v); };
    var data = opts.rows.slice().sort(function (a, b) { return b.v - a.v; });
    var total = opts.total || data.reduce(function (s, r) { return s + r.v; }, 0);

    var table = tableView(["Category", "Amount", "Share"], data.map(function (r) {
      return [r.k, fmt(r.v), AN.pct(total ? (r.v / total) * 100 : 0)];
    }));

    responsive(host, function (W) {
      var color = token("--series-1");
      var narrow = W < 560;
      var rowH = 34;
      /* The right gutter has to hold the value label, in both layouts. */
      var pad = { t: 6, r: narrow ? 74 : 92, b: 6, l: narrow ? 8 : 186 };
      var H = pad.t + pad.b + rowH * data.length;
      var pw = Math.max(10, W - pad.l - pad.r);
      var max = scale(data[0] ? data[0].v : 1).max;

      var svg = el("svg", {
        viewBox: "0 0 " + W + " " + H, width: W, height: H,
        role: "img", "aria-label": opts.label || "Ranked bar chart"
      });

      data.forEach(function (r, i) {
        var y = pad.t + i * rowH;
        var bh = narrow ? 12 : 18;
        var by = narrow ? y + 20 : y + (rowH - bh) / 2;
        var w = (r.v / max) * pw;

        var name = el("text", {
          x: narrow ? pad.l : pad.l - 14,
          y: narrow ? y + 12 : by + bh / 2 + 4,
          "text-anchor": narrow ? "start" : "end",
          "font-size": 12.5
        });
        name.textContent = r.k;
        svg.appendChild(name);

        var bar = el("path", {
          d: barRight(pad.l, by, w, bh, 4), fill: color, tabindex: "0",
          role: "img", "aria-label": r.k + " " + fmt(r.v)
        });
        hoverable(bar, "<b>" + AN.esc(r.k) + "</b>" + AN.esc(fmt(r.v)) +
          " · " + AN.pct(total ? (r.v / total) * 100 : 0) + " of total");
        svg.appendChild(bar);

        var val = el("text", {
          x: narrow ? pad.l + w + 8 : pad.l + pw + 10,
          y: by + bh / 2 + 4,
          "text-anchor": "start",
          "font-size": 12.5
        });
        val.textContent = fmt(r.v);
        svg.appendChild(val);
      });

      return svg;
    });

    host.appendChild(tableToggle(table));
    host.appendChild(table);
  };
})();
