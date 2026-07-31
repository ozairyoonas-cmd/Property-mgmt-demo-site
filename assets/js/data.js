/* ==========================================================================
   Demo data for the landlord portal.
   Everything here is fictional and lives client-side — no backend, no real
   records. Totals are derived from these arrays rather than hard-coded so the
   dashboard can never drift out of sync with the underlying rows.
   ========================================================================== */

window.NG = window.NG || {};

NG.PERIOD_LABEL = "Jan 1 – Jul 31, 2026";
NG.MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

NG.ACCOUNTS = {
  "landlord@demo.com": {
    password: "demo1234",
    name: "Sarah Whitfield",
    entity: "Whitfield Family Holdings",
    since: "2019",
    manager: { name: "Daniel Okafor", role: "Senior Portfolio Manager", phone: "(555) 014-2280" },

    properties: [
      {
        id: "P-101", name: "Maple Court Apartments", address: "128 Maple Ct, Riverton",
        type: "residential", subtype: "Multifamily", units: 12, occupied: 11,
        monthlyRent: 24600, value: 2850000, yearBuilt: 1998, status: "good",
        note: "Unit 4B turning over — listed Jul 18"
      },
      {
        id: "P-102", name: "The Harrow Building", address: "210 Commerce Ave, Riverton",
        type: "commercial", subtype: "Office", units: 6, occupied: 5,
        monthlyRent: 18400, value: 3200000, yearBuilt: 1974, status: "warn",
        note: "Suite 300 vacant since May — 2 tours booked"
      },
      {
        id: "P-103", name: "Northgate Business Park", address: "500 Industrial Pkwy, Ashford",
        type: "commercial", subtype: "Flex / Industrial", units: 9, occupied: 8,
        monthlyRent: 27300, value: 4600000, yearBuilt: 2006, status: "good",
        note: "Bay 7 lease renewal signed through 2029"
      },
      {
        id: "P-104", name: "Birchwood Townhomes", address: "7–19 Birchwood Ln, Ashford",
        type: "residential", subtype: "Townhomes", units: 7, occupied: 7,
        monthlyRent: 15050, value: 1960000, yearBuilt: 2011, status: "good",
        note: "Fully leased — roof inspection passed"
      },
      {
        id: "P-105", name: "Station Road Retail", address: "88 Station Rd, Riverton",
        type: "commercial", subtype: "Retail", units: 4, occupied: 3,
        monthlyRent: 11200, value: 1740000, yearBuilt: 1989, status: "warn",
        note: "End cap vacant — repositioning as café space"
      },
      {
        id: "P-106", name: "Elm Street Duplex", address: "44 Elm St, Riverton",
        type: "residential", subtype: "Duplex", units: 2, occupied: 2,
        monthlyRent: 3900, value: 545000, yearBuilt: 1962, status: "good",
        note: "Both leases renewed in March"
      },
      {
        id: "P-107", name: "Cedar Hill House", address: "32 Cedar Hill Dr, Ashford",
        type: "residential", subtype: "Single family", units: 1, occupied: 1,
        monthlyRent: 2450, value: 415000, yearBuilt: 2004, status: "good",
        note: "Tenant in year three, on time every month"
      }
    ],

    /* Rent actually collected and operating expenses paid, by month. */
    monthly: [
      { m: "Jan", rent: 98400,  expenses: 41200 },
      { m: "Feb", rent: 101150, expenses: 33800 },
      { m: "Mar", rent: 99800,  expenses: 46500 },
      { m: "Apr", rent: 102900, expenses: 31400 },
      { m: "May", rent: 102900, expenses: 38900 },
      { m: "Jun", rent: 104350, expenses: 35200 },
      { m: "Jul", rent: 103600, expenses: 29700 }
    ],

    expenseCategories: [
      { k: "Repairs & maintenance",   v: 71450 },
      { k: "Management fee",          v: 57050 },
      { k: "Property taxes",          v: 48300 },
      { k: "Insurance",               v: 26400 },
      { k: "Utilities (common area)", v: 19800 },
      { k: "Capital improvements",    v: 14200 },
      { k: "Landscaping & snow",      v: 12600 },
      { k: "Legal & professional",    v: 6900  }
    ],

    workOrders: [
      { id: "WO-4471", property: "Maple Court Apartments", issue: "Water heater replacement, Unit 9", opened: "Jul 24", status: "In progress", severity: "warn", cost: 1840 },
      { id: "WO-4468", property: "The Harrow Building",    issue: "HVAC quarterly service, floors 2–3",  opened: "Jul 21", status: "Scheduled",   severity: "none", cost: 950  },
      { id: "WO-4462", property: "Station Road Retail",    issue: "Storefront glass repair",             opened: "Jul 14", status: "Awaiting parts", severity: "warn", cost: 2260 },
      { id: "WO-4455", property: "Birchwood Townhomes",    issue: "Gutter cleaning, all units",          opened: "Jul 09", status: "Completed",  severity: "good", cost: 640  },
      { id: "WO-4449", property: "Northgate Business Park",issue: "Parking lot restriping",              opened: "Jul 02", status: "Completed",  severity: "good", cost: 3100 }
    ],

    leases: [
      { property: "The Harrow Building",     tenant: "Kellerman & Voss LLP",   unit: "Suite 210", ends: "2026-09-30", rent: 4850, type: "commercial" },
      { property: "Maple Court Apartments",  tenant: "R. Delgado",             unit: "Unit 2A",   ends: "2026-10-31", rent: 2050, type: "residential" },
      { property: "Station Road Retail",     tenant: "Brightline Cycles",      unit: "Bay 2",     ends: "2026-11-30", rent: 3400, type: "commercial" },
      { property: "Birchwood Townhomes",     tenant: "A. Petrov",              unit: "Unit 11",   ends: "2026-12-31", rent: 2150, type: "residential" },
      { property: "Northgate Business Park", tenant: "Coastal Freight Co.",    unit: "Bay 3",     ends: "2027-01-31", rent: 5900, type: "commercial" }
    ],

    activity: [
      { title: "July owner distribution released", detail: "$73,900 transferred to account ••4192", when: "Jul 29", dot: "good" },
      { title: "Rent collected — July",            detail: "40 of 41 leased units paid in full",     when: "Jul 28", dot: "good" },
      { title: "Invoice approved",                 detail: "Water heater replacement — $1,840",      when: "Jul 25", dot: "" },
      { title: "New application received",         detail: "Maple Court Unit 4B — screening started", when: "Jul 22", dot: "" },
      { title: "Late notice issued",               detail: "Harrow Building Suite 120 — 6 days late", when: "Jul 08", dot: "warn" },
      { title: "Mid-year statement published",     detail: "H1 2026 owner statement (PDF)",          when: "Jul 03", dot: "good" }
    ]
  },

  "kestrel@demo.com": {
    password: "demo1234",
    name: "Marcus Reyes",
    entity: "Kestrel Holdings LLC",
    since: "2015",
    manager: { name: "Priya Raman", role: "Director, Commercial Assets", phone: "(555) 014-2264" },

    properties: [
      {
        id: "K-201", name: "Kestrel Tower", address: "1200 Market St, Riverton",
        type: "commercial", subtype: "Class A office", units: 14, occupied: 12,
        monthlyRent: 61500, value: 11200000, yearBuilt: 2008, status: "warn",
        note: "Floors 9 & 11 marketed — anchor tenant renewed 10 yrs"
      },
      {
        id: "K-202", name: "Fairview Logistics Center", address: "4400 Depot Rd, Ashford",
        type: "commercial", subtype: "Industrial", units: 3, occupied: 3,
        monthlyRent: 38900, value: 7400000, yearBuilt: 2016, status: "good",
        note: "Triple-net, fully leased through 2030"
      },
      {
        id: "K-203", name: "Waverly Shops", address: "15 Waverly Sq, Riverton",
        type: "commercial", subtype: "Retail", units: 8, occupied: 6,
        monthlyRent: 22750, value: 3850000, yearBuilt: 1996, status: "warn",
        note: "Two units vacant — façade refresh underway"
      },
      {
        id: "K-204", name: "Anchor Point Flex", address: "77 Anchor Pt, Ashford",
        type: "commercial", subtype: "Flex", units: 5, occupied: 5,
        monthlyRent: 19400, value: 2950000, yearBuilt: 2013, status: "good",
        note: "Fully leased — CAM reconciliation complete"
      }
    ],

    monthly: [
      { m: "Jan", rent: 138200, expenses: 52400 },
      { m: "Feb", rent: 141900, expenses: 48600 },
      { m: "Mar", rent: 140050, expenses: 61300 },
      { m: "Apr", rent: 142550, expenses: 44900 },
      { m: "May", rent: 142550, expenses: 57800 },
      { m: "Jun", rent: 144100, expenses: 49500 },
      { m: "Jul", rent: 142550, expenses: 46200 }
    ],

    expenseCategories: [
      { k: "Repairs & maintenance",   v: 94300 },
      { k: "Management fee",          v: 79350 },
      { k: "Property taxes",          v: 78400 },
      { k: "Insurance",               v: 41200 },
      { k: "Utilities (common area)", v: 32600 },
      { k: "Landscaping & snow",      v: 14900 },
      { k: "Capital improvements",    v: 12050 },
      { k: "Legal & professional",    v: 7900  }
    ],

    workOrders: [
      { id: "WO-8812", property: "Kestrel Tower",             issue: "Elevator bank 2 modernization, phase 1", opened: "Jul 26", status: "In progress",    severity: "warn", cost: 18400 },
      { id: "WO-8807", property: "Waverly Shops",             issue: "Façade tuckpointing, north elevation",   opened: "Jul 19", status: "In progress",    severity: "none", cost: 9600  },
      { id: "WO-8801", property: "Fairview Logistics Center", issue: "Dock leveler 4 hydraulic repair",        opened: "Jul 11", status: "Awaiting parts", severity: "warn", cost: 4250  },
      { id: "WO-8794", property: "Anchor Point Flex",         issue: "Roof drain clearing, annual",            opened: "Jul 05", status: "Completed",     severity: "good", cost: 1180  },
      { id: "WO-8788", property: "Kestrel Tower",             issue: "Lobby lighting retrofit to LED",         opened: "Jun 27", status: "Completed",     severity: "good", cost: 7400  }
    ],

    leases: [
      { property: "Waverly Shops",             tenant: "Meridian Optics",     unit: "Unit 4",     ends: "2026-08-31", rent: 3900,  type: "commercial" },
      { property: "Kestrel Tower",             tenant: "Halden Advisory",     unit: "Floor 6",    ends: "2026-10-31", rent: 11200, type: "commercial" },
      { property: "Anchor Point Flex",         tenant: "Rowe Fabrication",    unit: "Bay B",      ends: "2027-02-28", rent: 4300,  type: "commercial" },
      { property: "Kestrel Tower",             tenant: "Sable Data Group",    unit: "Floor 12",   ends: "2027-05-31", rent: 9750,  type: "commercial" },
      { property: "Fairview Logistics Center", tenant: "Northline Freight",   unit: "Building A", ends: "2030-06-30", rent: 21400, type: "commercial" }
    ],

    activity: [
      { title: "July owner distribution released", detail: "$96,350 transferred to account ••7731",   when: "Jul 30", dot: "good" },
      { title: "CAM reconciliation issued",        detail: "Anchor Point Flex — 5 tenants billed",    when: "Jul 27", dot: "good" },
      { title: "LOI received",                     detail: "Kestrel Tower Floor 9 — 7,400 sq ft",     when: "Jul 23", dot: "good" },
      { title: "Capital project approved",         detail: "Elevator modernization phase 1 — $18,400", when: "Jul 18", dot: "" },
      { title: "Lease expiring in 60 days",        detail: "Waverly Shops Unit 4 — renewal offer sent", when: "Jul 12", dot: "warn" },
      { title: "Insurance renewal bound",          detail: "Portfolio policy — 4.2% premium increase", when: "Jul 02", dot: "" }
    ]
  }
};

/* ------------------------------------------------------------- derived ---- */

NG.derive = function (account) {
  const props = account.properties;
  const sum = (arr, f) => arr.reduce((a, b) => a + f(b), 0);

  const units = sum(props, p => p.units);
  const occupied = sum(props, p => p.occupied);
  const rentYtd = sum(account.monthly, m => m.rent);
  const expensesYtd = sum(account.monthly, m => m.expenses);

  const last = account.monthly[account.monthly.length - 1];
  const prev = account.monthly[account.monthly.length - 2];

  return {
    propertyCount: props.length,
    residentialCount: props.filter(p => p.type === "residential").length,
    commercialCount: props.filter(p => p.type === "commercial").length,
    units,
    occupied,
    vacant: units - occupied,
    occupancy: units ? occupied / units : 0,
    portfolioValue: sum(props, p => p.value),
    monthlyRentRoll: sum(props, p => p.monthlyRent),
    rentYtd,
    expensesYtd,
    netYtd: rentYtd - expensesYtd,
    marginYtd: rentYtd ? (rentYtd - expensesYtd) / rentYtd : 0,
    lastMonth: last,
    prevMonth: prev,
    netChangePct: prev && (prev.rent - prev.expenses)
      ? ((last.rent - last.expenses) - (prev.rent - prev.expenses)) / (prev.rent - prev.expenses)
      : 0,
    openWorkOrders: account.workOrders.filter(w => w.status !== "Completed").length,
    openWorkOrderCost: sum(account.workOrders.filter(w => w.status !== "Completed"), w => w.cost)
  };
};

/* ------------------------------------------------------------ format ------ */

NG.fmt = {
  money(n, opts) {
    const o = opts || {};
    return new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD",
      minimumFractionDigits: o.cents ? 2 : 0,
      maximumFractionDigits: o.cents ? 2 : 0
    }).format(n);
  },
  /* Compact form for stat tiles: $15.3M, $713K */
  moneyShort(n) {
    const abs = Math.abs(n);
    if (abs >= 1e6) return "$" + (n / 1e6).toFixed(abs >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M";
    if (abs >= 1e4) return "$" + Math.round(n / 1e3) + "K";
    return NG.fmt.money(n);
  },
  pct(n, digits) {
    return (n * 100).toFixed(digits === undefined ? 1 : digits) + "%";
  },
  num(n) { return new Intl.NumberFormat("en-US").format(n); },
  date(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  },
  monthsUntil(iso) {
    const now = new Date("2026-07-31T00:00:00");
    const d = new Date(iso + "T00:00:00");
    return Math.max(0, Math.round((d - now) / (1000 * 60 * 60 * 24 * 30.44)));
  }
};
