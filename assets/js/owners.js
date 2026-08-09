/* ==========================================================================
   Net income estimator (owners.html).

   Deliberately simple arithmetic, shown in full on the page so nobody has to
   trust a black box: gross rent, less vacancy, less the management fee, less
   property tax, insurance, HOA dues and a maintenance allowance. It is an
   estimate for a conversation, not an appraisal.
   ========================================================================== */

(function () {
  "use strict";

  var AN = (window.AN = window.AN || {});

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("calc");
    if (!form) return;

    var out = {
      gross: document.getElementById("c-gross"),
      vacancy: document.getElementById("c-void"),
      fee: document.getElementById("c-fee"),
      tax: document.getElementById("c-tax"),
      insurance: document.getElementById("c-insurance"),
      hoa: document.getElementById("c-hoa"),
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
      var annualRent = num("rent") * 12;
      var value = num("value");
      var tax = num("tax");
      var insurance = num("insurance");
      var hoa = num("hoa");
      var voidDays = Math.min(num("voidDays"), 365);
      var maintPct = num("maint");
      var feePct = parseFloat(form.elements.fee.value) || 0;

      var vacancy = annualRent * (voidDays / 365);
      var collected = Math.max(0, annualRent - vacancy);
      var fee = collected * (feePct / 100);
      var maint = collected * (maintPct / 100);
      var net = collected - fee - tax - insurance - hoa - maint;

      out.gross.textContent = AN.money(annualRent);
      out.vacancy.textContent = "− " + AN.money(vacancy);
      out.fee.textContent = "− " + AN.money(fee);
      out.tax.textContent = "− " + AN.money(tax);
      out.insurance.textContent = "− " + AN.money(insurance);
      out.hoa.textContent = "− " + AN.money(hoa);
      out.maint.textContent = "− " + AN.money(maint);
      out.net.textContent = AN.money(net);
      out.monthly.textContent = AN.money(net / 12) + " a month";
      out.yield.textContent = value > 0
        ? AN.pct((net / value) * 100) + " cap rate"
        : "Add a value for the cap rate";

      out.note.textContent = voidDays > 0
        ? "Assumes " + Math.round(voidDays) + " vacant days a year and a " + feePct + "% management fee."
        : "Assumes the property never sits empty — optimistic almost everywhere.";
    }

    form.addEventListener("input", run);
    form.addEventListener("change", run);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    run();
  });
})();
