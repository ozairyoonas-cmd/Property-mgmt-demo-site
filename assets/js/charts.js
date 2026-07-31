/* ==========================================================================
   Minimal SVG chart layer — no dependencies.

   Design rules applied throughout:
   · one y-axis only (never a second scale)
   · bars capped at 24px, 4px rounded data-end, square at the baseline
   · a 2px surface-coloured gap separates touching bars
   · gridlines are solid hairlines, one step off the surface, recessive
   · series colour lives on the mark; all text uses ink tokens
   · a legend is always present for two or more series
   · every chart ships a hover tooltip and an equivalent table view

   Colours are read as CSS custom properties (var(--series-1) …), so the
   light/dark swap happens in CSS with no re-render.
   ========================================================================== */

window.NG = window.NG || {};

(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    const node = document.createElementNS(SVG_NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  /* Column with rounded top corners, square where it meets the baseline. */
  function colPath(x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h));
    return `M${x},${y + h}L${x},${y + rr}Q${x},${y} ${x + rr},${y}` +
           `L${x + w - rr},${y}Q${x + w},${y} ${x + w},${y + rr}L${x + w},${y + h}Z`;
  }

  /* Round the axis top to a clean number and hand back the tick values. */
  function niceScale(max, targetTicks) {
    const t = targetTicks || 4;
    if (max <= 0) return { top: 1, ticks: [0, 1] };
    const raw = max / t;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    let step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
    step *= mag;
    const top = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = 0; v <= top + step * 1e-6; v += step) ticks.push(v);
    return { top, ticks };
  }

  function axisMoney(v) {
    if (v === 0) return "$0";
    if (Math.abs(v) >= 1e6) return "$" + (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    if (Math.abs(v) >= 1e3) return "$" + Math.round(v / 1e3) + "K";
    return "$" + v;
  }

  /* ---------------------------------------------------- grouped columns ---- */
  /*
     mount(node, {
       categories: ["Jan", …],
       series: [{ name, colorVar, values: [] }, …],
       netLabel: "Net"           // optional extra tooltip row
     })
  */
  NG.groupedColumns = function (node, config) {
    if (!node) return;

    node.classList.add("viz");
    node.innerHTML = "";

    // Legend — always present for two or more series.
    const legend = document.createElement("div");
    legend.className = "viz-legend";
    config.series.forEach(s => {
      const item = document.createElement("span");
      const swatch = document.createElement("i");
      swatch.style.background = `var(${s.colorVar})`;
      item.appendChild(swatch);
      item.appendChild(document.createTextNode(s.name));
      legend.appendChild(item);
    });
    node.appendChild(legend);

    const plot = document.createElement("div");
    plot.style.position = "relative";
    node.appendChild(plot);

    const tip = document.createElement("div");
    tip.className = "viz-tip";
    plot.appendChild(tip);

    const M = { top: 14, right: 8, bottom: 28, left: 52 };
    const H = 300;

    function draw() {
      const W = Math.max(320, plot.clientWidth || node.clientWidth || 640);
      const plotW = W - M.left - M.right;
      const plotH = H - M.top - M.bottom;

      const max = Math.max.apply(null, config.series.flatMap(s => s.values));
      const scale = niceScale(max);
      const y = v => M.top + plotH - (v / scale.top) * plotH;

      const old = plot.querySelector("svg");
      if (old) old.remove();

      const svg = el("svg", {
        viewBox: `0 0 ${W} ${H}`, width: W, height: H,
        role: "img", "aria-label": config.ariaLabel || "Column chart"
      });

      // Gridlines + y ticks
      scale.ticks.forEach(v => {
        svg.appendChild(el("line", {
          class: v === 0 ? "axis-line" : "grid-line",
          x1: M.left, x2: W - M.right, y1: y(v), y2: y(v)
        }));
        const label = el("text", {
          class: "tick", x: M.left - 10, y: y(v) + 4, "text-anchor": "end"
        });
        label.textContent = axisMoney(v);
        svg.appendChild(label);
      });

      const n = config.categories.length;
      const band = plotW / n;
      const seriesCount = config.series.length;
      const GAP = 2; // the surface gap between touching bars
      const barW = Math.min(24, Math.max(6, (band * 0.66 - GAP * (seriesCount - 1)) / seriesCount));
      const clusterW = barW * seriesCount + GAP * (seriesCount - 1);

      config.categories.forEach((cat, i) => {
        const center = M.left + band * i + band / 2;
        const startX = center - clusterW / 2;

        config.series.forEach((s, si) => {
          const v = s.values[i];
          const x = startX + si * (barW + GAP);
          const h = Math.max(1, (v / scale.top) * plotH);
          svg.appendChild(el("path", {
            class: `bar bar-g${i}`,
            d: colPath(x, y(v), barW, h, 4),
            fill: `var(${s.colorVar})`
          }));
        });

        // Category tick
        const label = el("text", { class: "tick-cat", x: center, y: H - 8, "text-anchor": "middle" });
        label.textContent = cat;
        svg.appendChild(label);

        // Hit target spans the whole band and the full plot height.
        const hit = el("rect", {
          class: "hit", x: M.left + band * i, y: M.top, width: band, height: plotH
        });
        hit.addEventListener("mouseenter", () => showTip(i, center));
        hit.addEventListener("mousemove", () => showTip(i, center));
        hit.addEventListener("mouseleave", hideTip);
        hit.addEventListener("focus", () => showTip(i, center));
        hit.addEventListener("blur", hideTip);
        hit.setAttribute("tabindex", "0");
        svg.appendChild(hit);
      });

      plot.appendChild(svg);

      function showTip(i, center) {
        node.classList.add("is-hovering");
        svg.querySelectorAll(".bar").forEach(b => b.classList.remove("is-active"));
        svg.querySelectorAll(`.bar-g${i}`).forEach(b => b.classList.add("is-active"));

        const rows = config.series.map(s =>
          `<div class="t-row"><i style="background:var(${s.colorVar})"></i>` +
          `<span>${s.name}</span><b>${NG.fmt.money(s.values[i])}</b></div>`
        ).join("");

        let net = "";
        if (config.netLabel && config.series.length === 2) {
          const d = config.series[0].values[i] - config.series[1].values[i];
          net = `<div class="t-row t-net"><span>${config.netLabel}</span><b>${NG.fmt.money(d)}</b></div>`;
        }

        tip.innerHTML = `<div class="t-head">${config.categories[i]} 2026</div>${rows}${net}`;
        tip.classList.add("is-on");

        const topY = Math.min.apply(null, config.series.map(s => y(s.values[i])));
        const half = tip.offsetWidth / 2;
        const left = Math.max(half + 2, Math.min(W - half - 2, center));
        tip.style.left = left + "px";
        tip.style.top = Math.max(tip.offsetHeight + 4, topY - 10) + "px";
      }

      function hideTip() {
        node.classList.remove("is-hovering");
        svg.querySelectorAll(".bar").forEach(b => b.classList.remove("is-active"));
        tip.classList.remove("is-on");
      }
    }

    draw();

    if (window.ResizeObserver) {
      let frame;
      new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }).observe(plot);
    } else {
      window.addEventListener("resize", draw);
    }

    /* Table view — the same numbers, reachable without reading the chart. */
    if (config.tableMount) {
      const host = document.querySelector(config.tableMount);
      if (host) {
        const rows = config.categories.map((cat, i) => {
          const cells = config.series.map(s => `<td class="num">${NG.fmt.money(s.values[i])}</td>`).join("");
          const net = config.series.length === 2
            ? `<td class="num">${NG.fmt.money(config.series[0].values[i] - config.series[1].values[i])}</td>` : "";
          return `<tr><td>${cat} 2026</td>${cells}${net}</tr>`;
        }).join("");

        const totals = config.series.map(s =>
          `<td class="num">${NG.fmt.money(s.values.reduce((a, b) => a + b, 0))}</td>`).join("");
        const netTotal = config.series.length === 2
          ? `<td class="num">${NG.fmt.money(
              config.series[0].values.reduce((a, b) => a + b, 0) -
              config.series[1].values.reduce((a, b) => a + b, 0))}</td>` : "";

        host.innerHTML =
          `<div class="table-scroll"><table class="data">` +
          `<thead><tr><th>Month</th>` +
          config.series.map(s => `<th class="num">${s.name}</th>`).join("") +
          (config.netLabel ? `<th class="num">${config.netLabel}</th>` : "") +
          `</tr></thead><tbody>${rows}</tbody>` +
          `<tfoot><tr><td>Year to date</td>${totals}${netTotal}</tr></tfoot></table></div>`;
      }
    }
  };

  /* -------------------------------------------------------- ranked bars ---- */
  /*
     One measure across named categories — a single series, so no legend: the
     panel title says what is plotted and every bar is directly labelled.
  */
  NG.rankedBars = function (node, items) {
    if (!node) return;
    const max = Math.max.apply(null, items.map(i => i.v));
    const total = items.reduce((a, b) => a + b.v, 0);

    node.className = "rank";
    node.innerHTML = items.map(item => {
      const pct = max ? (item.v / max) * 100 : 0;
      const share = total ? (item.v / total) * 100 : 0;
      return `<div class="rank-row">
        <div class="k">${item.k}</div>
        <div class="v">${NG.fmt.money(item.v)} <span class="muted">· ${share.toFixed(0)}%</span></div>
        <div class="track" role="img" aria-label="${item.k}: ${NG.fmt.money(item.v)}, ${share.toFixed(0)} percent of total">
          <i style="width:${pct.toFixed(2)}%"></i>
        </div>
      </div>`;
    }).join("");
  };

  /* ------------------------------------------------------- table toggle ---- */
  NG.wireTableToggle = function (buttonSel, targetSel) {
    const btn = document.querySelector(buttonSel);
    const target = document.querySelector(targetSel);
    if (!btn || !target) return;
    btn.addEventListener("click", () => {
      const open = !target.hasAttribute("hidden");
      if (open) { target.setAttribute("hidden", ""); btn.textContent = "Show data table"; }
      else { target.removeAttribute("hidden"); btn.textContent = "Hide data table"; }
      btn.setAttribute("aria-expanded", String(!open));
    });
  };
})();
