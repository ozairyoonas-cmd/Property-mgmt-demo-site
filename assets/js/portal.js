/* ==========================================================================
   Owner portal — renders the dashboard, portfolio and statements pages from
   the demo account in data.js. Which page to build is read from
   <body data-portal="...">.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});

  var ICON = {
    cash: '<path d="M2 7h20v10H2zM12 12h.01M6 12h.01M18 12h.01"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M9 15h6"/>',
    key: '<path d="M15 7a4 4 0 1 1-3.9 5L7 16l-2 2-2-2 1-1-1-1 1-1 4-4A4 4 0 0 1 15 7Z"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9 9a2.8 2.8 0 0 1-4-4l9-9Z"/>'
  };

  function ico(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || ICON.doc) + "</svg>";
  }

  function set(id, value) {
    var n = document.getElementById(id);
    if (n) n.innerHTML = value;
  }

  function stateClass(state) {
    if (state === "vacant") return "pill--warn";
    if (state === "expiring") return "pill--info";
    return "pill--ok";
  }

  function stateLabel(state) {
    return state === "vacant" ? "Vacant" : state === "expiring" ? "Expiring" : "Current";
  }

  function delta(v) {
    if (Math.abs(v) < 0.05) return '<span class="delta muted">Level</span>';
    var cls = v > 0 ? "delta--up" : "delta--down";
    return '<span class="delta ' + cls + '">' + (v > 0 ? "▲" : "▼") + " " +
      Math.abs(v).toFixed(1) + "%</span>";
  }

  /* --- Shared chrome ----------------------------------------------------- */

  function chrome(sess) {
    var a = sess.account;
    set("who-name", AN.esc(a.name));
    set("who-entity", AN.esc(a.entity));
    set("period", AN.esc(AN.PERIOD));

    var out = document.querySelector("[data-signout]");
    if (out) {
      out.addEventListener("click", function (e) {
        e.preventDefault();
        AN.signOut();
        window.location.href = "../login.html";
      });
    }
  }

  /* --- Dashboard ---------------------------------------------------------- */

  function dashboard(sess) {
    var a = sess.account;
    var t = AN.totals(a);

    set("kpi-noi", AN.money(t.noiYtd));
    set("kpi-noi-d", "Margin " + AN.pct(t.marginYtd) + " of rent collected");

    set("kpi-rent", AN.money(t.rentYtd));
    set("kpi-rent-d", delta(AN.momChange(a.monthly, "rent")) + " on last month");

    set("kpi-cost", AN.money(t.expensesYtd));
    set("kpi-cost-d", delta(AN.momChange(a.monthly, "expenses")) + " on last month");

    set("kpi-occ", AN.pct(t.occupancy, 0));
    set("kpi-occ-d", t.occupied + " of " + t.units + " units leased · " + t.vacant + " vacant");

    set("kpi-value", AN.money(t.value, { compact: true }));
    set("kpi-value-d", "Gross yield " + AN.pct(t.grossYield) + " · cap rate " + AN.pct(t.netYield));

    set("kpi-props", String(t.properties));
    set("kpi-props-d", AN.money(t.monthlyRent) + " contracted per month");

    /* Rent vs operating costs — two measures, one shared axis. */
    AN.groupedBars(document.getElementById("chart-cashflow"), {
      label: "Rent collected and operating costs by month, in dollars",
      labels: a.monthly.map(function (m) { return m.m; }),
      series: [
        { name: "Rent collected", values: a.monthly.map(function (m) { return m.rent; }) },
        { name: "Operating costs", values: a.monthly.map(function (m) { return m.expenses; }) }
      ],
      fmt: function (v) { return AN.money(v); }
    });

    /* Where the money went — one measure across categories. */
    AN.rankedBars(document.getElementById("chart-costs"), {
      label: "Operating costs by category, year to date, in dollars",
      rows: a.expenseCategories.map(function (c) { return { k: c.k, v: c.v }; }),
      fmt: function (v) { return AN.money(v, { compact: true }); }
    });

    /* Rent roll */
    var roll = a.rentRoll.map(function (r) {
      return "<tr><td><strong>" + AN.esc(r.unit) + "</strong></td>" +
        "<td>" + AN.esc(r.tenant) + "</td>" +
        '<td class="r num">' + (r.rent ? AN.money(r.rent) : "—") + "</td>" +
        "<td>" + AN.esc(r.ends) + "</td>" +
        '<td><span class="pill ' + stateClass(r.state) + '"><i class="dot"></i>' +
        stateLabel(r.state) + "</span></td></tr>";
    }).join("");
    set("rent-roll", roll);

    /* Activity */
    set("activity", a.activity.map(function (r) {
      return '<li><span class="rows__ico">' + ico(r.icon) + "</span>" +
        "<span>" + r.text + '<br><time>' + AN.esc(r.when) + "</time></span></li>";
    }).join(""));

    /* Work orders */
    set("work-orders", a.workOrders.map(function (w) {
      var tone = w.state === "Complete" ? "pill--ok" : w.state === "In progress" ? "pill--info" : "pill--warn";
      return "<tr><td><strong>" + AN.esc(w.what) + "</strong><br>" +
        '<span class="xs muted">' + AN.esc(w.ref) + " · " + AN.esc(w.where) + "</span></td>" +
        '<td><span class="pill ' + tone + '">' + AN.esc(w.state) + "</span><br>" +
        '<span class="xs muted">' + AN.esc(w.when) + "</span></td>" +
        '<td class="r num">' + (w.cost === null ? "Pending" : AN.money(w.cost)) + "</td></tr>";
    }).join(""));
  }

  /* --- Portfolio ---------------------------------------------------------- */

  function portfolio(sess) {
    var a = sess.account;
    var t = AN.totals(a);
    var filter = "all";

    set("pf-count", String(t.properties));
    set("pf-units", String(t.units));
    set("pf-value", AN.money(t.value, { compact: true }));
    set("pf-rent", AN.money(t.monthlyRent));

    var grid = document.getElementById("pf-grid");
    var table = document.getElementById("pf-table");

    function rows() {
      return a.properties.filter(function (p) { return filter === "all" || p.type === filter; });
    }

    function render() {
      var list = rows();

      if (!list.length) {
        grid.innerHTML = '<p class="empty" style="grid-column:1/-1">No ' + filter +
          " assets in this portfolio.</p>";
        table.innerHTML = "";
        return;
      }

      grid.innerHTML = list.map(function (p) {
        var occ = p.units ? (p.occupied / p.units) * 100 : 0;
        var yieldPct = p.value ? ((p.monthlyRent * 12) / p.value) * 100 : 0;
        var tone = p.status === "warn" ? "pill--warn" : "pill--ok";
        return '<article class="card card--hover">' +
          '<div class="flex between items-center gap-sm">' +
          '<span class="pill">' + AN.esc(p.subtype) + "</span>" +
          '<span class="pill ' + tone + '"><i class="dot"></i>' +
          (p.status === "warn" ? "Attention" : "On track") + "</span></div>" +
          '<h3 class="mt-3">' + AN.esc(p.name) + "</h3>" +
          '<p class="small muted">' + AN.esc(p.community) + " · built " + p.built + "</p>" +
          '<div class="mt-4 flex between small"><span class="muted">Occupancy</span>' +
          '<span class="num"><strong>' + AN.pct(occ, 0) + "</strong> · " +
          p.occupied + "/" + p.units + " units</span></div>" +
          '<div class="meter mt-2"><i style="width:' + occ.toFixed(1) + '%"></i></div>' +
          '<div class="mt-4 flex between small"><span class="muted">Monthly rent</span>' +
          '<span class="num"><strong>' + AN.money(p.monthlyRent) + "</strong></span></div>" +
          '<div class="mt-2 flex between small"><span class="muted">Market value</span>' +
          '<span class="num">' + AN.money(p.value, { compact: true }) + "</span></div>" +
          '<div class="mt-2 flex between small"><span class="muted">Gross yield</span>' +
          '<span class="num">' + AN.pct(yieldPct) + "</span></div>" +
          '<p class="xs muted mt-3">' + AN.esc(p.note) + "</p>" +
          "</article>";
      }).join("");

      table.innerHTML = list.map(function (p) {
        var occ = p.units ? (p.occupied / p.units) * 100 : 0;
        var yieldPct = p.value ? ((p.monthlyRent * 12) / p.value) * 100 : 0;
        return "<tr><td><strong>" + AN.esc(p.name) + '</strong><br><span class="xs muted">' +
          AN.esc(p.id) + " · " + AN.esc(p.community) + "</span></td>" +
          "<td>" + AN.esc(p.subtype) + "</td>" +
          '<td class="r num">' + p.occupied + " / " + p.units + "</td>" +
          '<td class="r num">' + AN.pct(occ, 0) + "</td>" +
          '<td class="r num">' + AN.money(p.monthlyRent) + "</td>" +
          '<td class="r num">' + AN.money(p.value, { compact: true }) + "</td>" +
          '<td class="r num">' + AN.pct(yieldPct) + "</td></tr>";
      }).join("");
    }

    var bar = document.getElementById("pf-filters");
    bar.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-filter]");
      if (!chip) return;
      filter = chip.getAttribute("data-filter");
      Array.prototype.forEach.call(bar.querySelectorAll("[data-filter]"), function (b) {
        b.setAttribute("aria-pressed", String(b === chip));
      });
      render();
    });

    render();
  }

  /* --- Statements --------------------------------------------------------- */

  function statements(sess) {
    var a = sess.account;
    var t = AN.totals(a);

    set("st-rent", AN.money(t.rentYtd));
    set("st-cost", AN.money(t.expensesYtd));
    set("st-noi", AN.money(t.noiYtd));
    set("st-margin", AN.pct(t.marginYtd));

    /* Operating statement, month by month, with a totals row. */
    var body = a.monthly.map(function (m) {
      var noi = m.rent - m.expenses;
      return "<tr><td><strong>" + AN.esc(m.m) + " 2026</strong></td>" +
        '<td class="r num">' + AN.money(m.rent) + "</td>" +
        '<td class="r num">' + AN.money(m.expenses) + "</td>" +
        '<td class="r num">' + AN.money(noi) + "</td>" +
        '<td class="r num">' + AN.pct(m.rent ? (noi / m.rent) * 100 : 0) + "</td></tr>";
    }).join("");
    body += '<tr><td><strong>Year to date</strong></td>' +
      '<td class="r num"><strong>' + AN.money(t.rentYtd) + "</strong></td>" +
      '<td class="r num"><strong>' + AN.money(t.expensesYtd) + "</strong></td>" +
      '<td class="r num"><strong>' + AN.money(t.noiYtd) + "</strong></td>" +
      '<td class="r num"><strong>' + AN.pct(t.marginYtd) + "</strong></td></tr>";
    set("st-table", body);

    AN.rankedBars(document.getElementById("chart-costs-2"), {
      label: "Operating costs by category, year to date, in dollars",
      rows: a.expenseCategories.map(function (c) { return { k: c.k, v: c.v }; }),
      fmt: function (v) { return AN.money(v, { compact: true }); }
    });

    set("st-dist", a.distributions.map(function (d) {
      var paid = d.state.indexOf("Paid") === 0;
      return "<tr><td><strong>" + AN.esc(d.period) + "</strong></td>" +
        '<td class="r num">' + AN.money(d.gross) + "</td>" +
        '<td class="r num">' + AN.money(d.costs) + "</td>" +
        '<td class="r num"><strong>' + AN.money(d.net) + "</strong></td>" +
        '<td><span class="pill ' + (paid ? "pill--ok" : "pill--info") + '">' +
        AN.esc(d.state) + "</span></td></tr>";
    }).join(""));

    set("st-docs", a.documents.map(function (d) {
      return '<li><span class="rows__ico">' + ico("doc") + "</span>" +
        "<span><b>" + AN.esc(d.name) + "</b><br><time>" + AN.esc(d.kind) + " · " +
        AN.esc(d.when) + "</time></span>" +
        '<span style="margin-left:auto"><button type="button" class="btn btn--ghost btn--sm" ' +
        "data-doc>Download</button></span></li>";
    }).join(""));

    var docs = document.getElementById("st-docs");
    if (docs) {
      docs.addEventListener("click", function (e) {
        var b = e.target.closest("[data-doc]");
        if (!b) return;
        b.textContent = "Demo only";
        b.disabled = true;
      });
    }

    var m = a.manager;
    set("st-manager",
      "<b>" + AN.esc(m.name) + "</b>" +
      '<span class="small muted">' + AN.esc(m.role) + "</span>" +
      '<span class="small mt-2">' + AN.esc(m.phone) + "</span>" +
      '<span class="small">' + AN.esc(m.email) + "</span>");
  }

  /* --- Boot --------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-portal");
    if (!page) return;

    var sess = AN.requireSession("../login.html");
    if (!sess) return;

    chrome(sess);
    if (page === "dashboard") dashboard(sess);
    else if (page === "properties") portfolio(sess);
    else if (page === "statements") statements(sess);

    document.body.hidden = false;
  });
})();
