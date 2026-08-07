/* ==========================================================================
   Net income estimator (owners.html).

   Deliberately simple arithmetic, shown in full on the page so nobody has to
   trust a black box: gross rent, less the void, less the management fee, less
   service charge and a maintenance allowance. It is an estimate for a
   conversation, not a valuation.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("calc");
    if (!form) return;

    var out = {
      gross: document.getElementById("c-gross"),
      void: document.getElementById("c-void"),
      fee: document.getElementById("c-fee"),
      service: document.getElementById("c-service"),
      maint: document.getElementById("c-maint"),
      net: document.getElementById("c-net"),
      monthly: document.getElementById("c-monthly"),
      yield: document.getElementById("c-yield"),
      note: document.getElementById("c-note")
    };

    function num(name) {
      var el = form.elements[name];
      var v = parseFloat(el && el.value);
      return isFinite(v) && v >= 0 ? v : 0;
    }

    function run() {
      var rent = num("rent");
      var value = num("value");
      var service = num("service");
      var voidDays = Math.min(num("voidDays"), 365);
      var maintPct = num("maint");
      var feePct = parseFloat(form.elements.fee.value) || 0;

      var voidLoss = rent * (voidDays / 365);
      var collected = Math.max(0, rent - voidLoss);
      var fee = collected * (feePct / 100);
      var maint = collected * (maintPct / 100);
      var net = collected - fee - service - maint;

      out.gross.textContent = AN.money(rent);
      out.void.textContent = "− " + AN.money(voidLoss);
      out.fee.textContent = "− " + AN.money(fee);
      out.service.textContent = "− " + AN.money(service);
      out.maint.textContent = "− " + AN.money(maint);
      out.net.textContent = AN.money(net);
      out.monthly.textContent = AN.money(net / 12) + " a month";
      out.yield.textContent = value > 0 ? AN.pct((net / value) * 100) + " net yield" : "Add a value for the yield";

      out.note.textContent = voidDays > 0
        ? "Assumes " + Math.round(voidDays) + " vacant days a year and a " + feePct + "% management fee."
        : "Assumes the unit never sits empty — optimistic for most buildings.";
    }

    form.addEventListener("input", run);
    form.addEventListener("change", run);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    run();
  });
})();
