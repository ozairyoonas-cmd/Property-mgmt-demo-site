/* ==========================================================================
   Demo data — Alnoor Property Management LLC
   Everything here is fictional sample data held client-side. There is no
   backend and no real record of any kind. Portfolio totals are derived from
   these rows rather than written by hand, so the tiles, tables and charts
   cannot drift out of sync with the data behind them.

   Market: metro Atlanta, Georgia. Currency and locale are set in one place
   below, and the property and account rows are ordinary arrays, so pointing
   this at another market is a data change rather than a rewrite.
   ========================================================================== */

window.AN = window.AN || {};

AN.CURRENCY = "$";
AN.LOCALE = "en-US";

/* --- Formatting --------------------------------------------------------- */

AN.money = function (n, opts) {
  var o = opts || {};
  var v = Math.round(Number(n) || 0);
  var neg = v < 0;
  var s = Math.abs(v).toLocaleString(AN.LOCALE);
  if (o.compact && Math.abs(v) >= 1000000) {
    s = (Math.abs(v) / 1000000).toFixed(Math.abs(v) % 1000000 === 0 ? 0 : 1) + "M";
  } else if (o.compact && Math.abs(v) >= 10000) {
    s = Math.round(Math.abs(v) / 1000) + "K";
  }
  return (neg ? "−" : "") + (o.bare ? s : AN.CURRENCY + s);
};

AN.pct = function (n, dp) {
  return (Number(n) || 0).toFixed(dp === undefined ? 1 : dp) + "%";
};

AN.esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

/* --- Public listings ----------------------------------------------------
   Shown on properties.html. `price` is the monthly rent for purpose "rent"
   and the asking price for purpose "sale".
   ---------------------------------------------------------------------- */

AN.LISTINGS = [
  {
    ref: "AL-1042", purpose: "rent", type: "apartment",
    name: "Ponce Court — 1 Bedroom",
    community: "Old Fourth Ward, Atlanta",
    price: 1850, beds: 1, baths: 1, area: 812,
    lease: "12-month lease", parking: 1,
    badge: "BeltLine access",
    blurb: "Top-floor one bedroom with a renovated kitchen, in-unit laundry and a private balcony."
  },
  {
    ref: "AL-1058", purpose: "rent", type: "apartment",
    name: "Peachtree Tower — 2 Bedroom",
    community: "Midtown, Atlanta",
    price: 2950, beds: 2, baths: 2, area: 1340,
    lease: "12- or 18-month lease", parking: 1,
    badge: "Skyline view",
    blurb: "Corner unit on the 24th floor with floor-to-ceiling glass, concierge and rooftop pool."
  },
  {
    ref: "AL-1071", purpose: "rent", type: "studio",
    name: "Church Street Flats — Studio",
    community: "Decatur",
    price: 1395, beds: 0, baths: 1, area: 425,
    lease: "12-month lease", parking: 1,
    badge: "Available now",
    blurb: "Efficient studio two blocks from Decatur Square and the MARTA station."
  },
  {
    ref: "AL-1088", purpose: "rent", type: "house",
    name: "Wexford Lane — 4 Bedroom",
    community: "Alpharetta",
    price: 3900, beds: 4, baths: 3, area: 3620,
    lease: "12- or 24-month lease", parking: 2,
    badge: "Top-rated schools",
    blurb: "Two-story home on a cul-de-sac with a fenced back yard, bonus room and two-car garage."
  },
  {
    ref: "AL-1094", purpose: "rent", type: "townhome",
    name: "Concord Row — 3 Bedroom",
    community: "Smyrna",
    price: 2450, beds: 3, baths: 3, area: 2100,
    lease: "12-month lease", parking: 2,
    badge: "Community pool",
    blurb: "Interior townhome with an attached garage, walkable to the Smyrna Market Village."
  },
  {
    ref: "AL-1103", purpose: "rent", type: "office",
    name: "Marietta Street Lofts — Office Suite",
    community: "West Midtown, Atlanta",
    price: 3650, beds: null, baths: 2, area: 1285,
    lease: "3–5 year term", parking: 4,
    badge: "Move-in ready",
    blurb: "Built-out creative suite with ten workstations, two conference rooms and exposed brick."
  },
  {
    ref: "AL-1110", purpose: "rent", type: "retail",
    name: "Decatur Square — Corner Retail",
    community: "Decatur",
    price: 3100, beds: null, baths: 1, area: 940,
    lease: "5 year term, NNN", parking: 0,
    badge: "High foot traffic",
    blurb: "Corner storefront on the square with glazing on two elevations and a rear service door."
  },
  {
    ref: "AL-1117", purpose: "rent", type: "industrial",
    name: "Norcross Flex — Building 4",
    community: "Norcross",
    price: 6400, beds: null, baths: 2, area: 6800,
    lease: "5 year term, NNN", parking: 8,
    badge: "24 ft clear height",
    blurb: "Insulated flex space with two dock-high doors, a drive-in bay and 1,200 sq ft of office."
  },
  {
    ref: "AL-2011", purpose: "sale", type: "apartment",
    name: "Symphony Tower — 2 Bedroom Condo",
    community: "Midtown, Atlanta",
    price: 585000, beds: 2, baths: 2, area: 1180,
    lease: "Cash or financing", parking: 1,
    badge: "Park view",
    blurb: "Vacant at closing, with direct Piedmont Park views and two deeded parking spaces."
  },
  {
    ref: "AL-2024", purpose: "sale", type: "house",
    name: "Blackland Road — 5 Bedroom",
    community: "Buckhead, Atlanta",
    price: 2150000, beds: 5, baths: 5, area: 5200,
    lease: "Cash or financing", parking: 3,
    badge: "Renovated",
    blurb: "Fully renovated on just under an acre, with a saltwater pool and a finished terrace level."
  },
  {
    ref: "AL-2033", purpose: "sale", type: "townhome",
    name: "Grant Park Row — 3 Bedroom",
    community: "Grant Park, Atlanta",
    price: 479000, beds: 3, baths: 3, area: 2340,
    lease: "Cash or financing", parking: 2,
    badge: "Tenant in place",
    blurb: "Leased at $2,450 a month through March — an income-producing purchase on day one."
  },
  {
    ref: "AL-2047", purpose: "sale", type: "office",
    name: "Perimeter Park — Office Condo",
    community: "Dunwoody",
    price: 865000, beds: null, baths: 3, area: 2870,
    lease: "Cash or financing", parking: 10,
    badge: "Leased",
    blurb: "Half-floor office condo let to a single credit tenant on a term running to 2029."
  }
];

AN.TYPE_LABEL = {
  studio: "Studio", apartment: "Apartment / condo", house: "Single-family",
  townhome: "Townhome", office: "Office", retail: "Retail", industrial: "Industrial / flex"
};

/* --- Owner portal accounts ----------------------------------------------
   Demonstration sign-ins only. See assets/js/auth.js — these are plain
   objects in a file the browser downloads, not credentials.
   ---------------------------------------------------------------------- */

AN.PERIOD = "January 1 – July 31, 2026";
AN.MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

AN.ACCOUNTS = {
  "owner@demo.com": {
    password: "alnoor2026",
    name: "Renée Alston",
    entity: "Alston Family Holdings LLC",
    since: "2019",
    manager: {
      name: "Marcus Doyle", role: "Senior Portfolio Manager",
      phone: "(404) 555-0142", email: "marcus.doyle@alnoor.example"
    },

    properties: [
      {
        id: "AS-01", name: "Ponce Court Apartments", community: "Old Fourth Ward, Atlanta",
        type: "residential", subtype: "Apartments", units: 9, occupied: 8,
        monthlyRent: 16200, value: 2650000, built: 2019, status: "good",
        note: "Unit 104 turning over — listed July 18"
      },
      {
        id: "AS-02", name: "Marietta Street Lofts", community: "West Midtown, Atlanta",
        type: "commercial", subtype: "Office suites", units: 4, occupied: 3,
        monthlyRent: 13800, value: 2900000, built: 2014, status: "warn",
        note: "Suite 200 vacant since May — three showings booked"
      },
      {
        id: "AS-03", name: "Riverside Drive House", community: "Sandy Springs",
        type: "residential", subtype: "Single-family", units: 1, occupied: 1,
        monthlyRent: 3900, value: 1150000, built: 2004, status: "good",
        note: "Tenant in year four, renewed through April 2027"
      },
      {
        id: "AS-04", name: "Concord Row Townhomes", community: "Smyrna",
        type: "residential", subtype: "Townhomes", units: 4, occupied: 4,
        monthlyRent: 9800, value: 1880000, built: 2020, status: "good",
        note: "Fully leased — annual gutter and roof inspection passed"
      },
      {
        id: "AS-05", name: "Decatur Square Retail", community: "Decatur",
        type: "commercial", subtype: "Retail units", units: 3, occupied: 2,
        monthlyRent: 8400, value: 1720000, built: 2008, status: "warn",
        note: "End unit vacant — repositioning as a coffee shop"
      },
      {
        id: "AS-06", name: "Norcross Flex Building 4", community: "Norcross",
        type: "commercial", subtype: "Industrial / flex", units: 1, occupied: 1,
        monthlyRent: 7900, value: 1340000, built: 2011, status: "good",
        note: "Renewal signed through 2029 with 3% annual escalations"
      },
      {
        id: "AS-07", name: "Edgewood Condo 312", community: "Edgewood, Atlanta",
        type: "residential", subtype: "Condo", units: 1, occupied: 1,
        monthlyRent: 1650, value: 255000, built: 2016, status: "good",
        note: "Paid on time every month since 2023"
      }
    ],

    /* Rent actually collected and operating costs paid, by month. */
    monthly: [
      { m: "Jan", rent: 58200, expenses: 23400 },
      { m: "Feb", rent: 59750, expenses: 17900 },
      { m: "Mar", rent: 58900, expenses: 28600 },
      { m: "Apr", rent: 61100, expenses: 15700 },
      { m: "May", rent: 60700, expenses: 21300 },
      { m: "Jun", rent: 61200, expenses: 18200 },
      { m: "Jul", rent: 61650, expenses: 14900 }
    ],

    expenseCategories: [
      { k: "Repairs & maintenance", v: 34800 },
      { k: "Management fee", v: 33700 },
      { k: "HOA dues & assessments", v: 31200 },
      { k: "Property taxes", v: 22400 },
      { k: "Insurance", v: 9600 },
      { k: "Leasing & turnover", v: 5400 },
      { k: "Legal & compliance", v: 2900 }
    ],

    rentRoll: [
      { unit: "Ponce Court 104", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Ponce Court 302", tenant: "R. Delgado", rent: 1850, ends: "Nov 12, 2026", state: "current" },
      { unit: "Marietta St Lofts — Ste 200", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Marietta St Lofts — Ste 310", tenant: "Meridian Freight Co.", rent: 4900, ends: "Mar 31, 2027", state: "current" },
      { unit: "Riverside Drive House", tenant: "J. & K. Okonkwo", rent: 3900, ends: "Apr 14, 2027", state: "current" },
      { unit: "Concord Row 7-2", tenant: "S. Menon", rent: 2450, ends: "Sep 2, 2026", state: "expiring" },
      { unit: "Decatur Square Unit C", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Norcross Flex Bldg 4", tenant: "Southline Cold Storage LLC", rent: 7900, ends: "Dec 31, 2029", state: "current" }
    ],

    workOrders: [
      { ref: "WO-3391", what: "HVAC condenser replacement", where: "Ponce Court 104", state: "In progress", cost: 3850, when: "Opened Jul 22" },
      { ref: "WO-3387", what: "Quarterly landscaping & irrigation", where: "Concord Row Townhomes", state: "Complete", cost: 1240, when: "Closed Jul 19" },
      { ref: "WO-3382", what: "Storefront glazing repair", where: "Decatur Square Unit B", state: "Awaiting bid", cost: null, when: "Opened Jul 15" },
      { ref: "WO-3376", what: "Fire alarm inspection & certification", where: "Marietta Street Lofts", state: "Complete", cost: 2100, when: "Closed Jul 9" }
    ],

    activity: [
      { icon: "cash", text: "Rent received — <b>Southline Cold Storage LLC</b>", when: "Jul 31, 2026" },
      { icon: "doc", text: "June owner statement published", when: "Jul 28, 2026" },
      { icon: "key", text: "Showing scheduled — <b>Marietta Street Lofts, Suite 200</b>", when: "Jul 26, 2026" },
      { icon: "tool", text: "Work order <b>WO-3391</b> opened at Ponce Court 104", when: "Jul 22, 2026" },
      { icon: "cash", text: "Owner distribution sent — $43,000", when: "Jul 6, 2026" },
      { icon: "doc", text: "Lease renewed — <b>Riverside Drive House</b>", when: "Apr 16, 2026" }
    ],

    distributions: [
      { period: "July 2026", gross: 61650, costs: 14900, net: 46750, state: "Scheduled Aug 5" },
      { period: "June 2026", gross: 61200, costs: 18200, net: 43000, state: "Paid Jul 6" },
      { period: "May 2026", gross: 60700, costs: 21300, net: 39400, state: "Paid Jun 5" },
      { period: "April 2026", gross: 61100, costs: 15700, net: 45400, state: "Paid May 5" },
      { period: "March 2026", gross: 58900, costs: 28600, net: 30300, state: "Paid Apr 6" }
    ],

    documents: [
      { name: "Owner statement — July 2026", kind: "Statement", when: "Jul 28, 2026" },
      { name: "Owner statement — June 2026", kind: "Statement", when: "Jun 28, 2026" },
      { name: "HOA assessment invoice — Ponce Court Q3", kind: "Invoice", when: "Jul 12, 2026" },
      { name: "Lease agreement — Southline Cold Storage LLC", kind: "Lease", when: "Jan 4, 2026" },
      { name: "Move-in inspection — Riverside Drive House", kind: "Inspection", when: "Apr 16, 2026" },
      { name: "Property insurance schedule 2026", kind: "Policy", when: "Jan 2, 2026" },
      { name: "Form 1099-MISC — tax year 2025", kind: "Tax", when: "Jan 28, 2026" }
    ]
  },

  "kestrel@demo.com": {
    password: "alnoor2026",
    name: "Idris Kamau",
    entity: "Kestrel Southeast Holdings",
    since: "2022",
    manager: {
      name: "Tanya Ruiz", role: "Commercial Portfolio Manager",
      phone: "(404) 555-0177", email: "tanya.ruiz@alnoor.example"
    },

    properties: [
      {
        id: "KG-01", name: "Peachtree Center — Suite 1800", community: "Downtown Atlanta",
        type: "commercial", subtype: "Office", units: 1, occupied: 1,
        monthlyRent: 9200, value: 1340000, built: 2016, status: "good",
        note: "Single credit tenant, lease through June 2028"
      },
      {
        id: "KG-02", name: "Perimeter Park Suites 8–11", community: "Dunwoody",
        type: "commercial", subtype: "Office suites", units: 4, occupied: 3,
        monthlyRent: 13900, value: 2080000, built: 2010, status: "warn",
        note: "Suite 10 handed back in June — build-out bid at $31,000"
      },
      {
        id: "KG-03", name: "Fulton Industrial Bay 4", community: "Fulton Industrial, Atlanta",
        type: "commercial", subtype: "Warehouse", units: 1, occupied: 1,
        monthlyRent: 12400, value: 1820000, built: 2013, status: "good",
        note: "Tenant exercised the five-year extension in February"
      },
      {
        id: "KG-04", name: "Kennesaw Retail Center", community: "Kennesaw",
        type: "commercial", subtype: "Retail units", units: 5, occupied: 5,
        monthlyRent: 15100, value: 2470000, built: 2009, status: "good",
        note: "Fully leased — pharmacy renewed for a further three years"
      }
    ],

    monthly: [
      { m: "Jan", rent: 51300, expenses: 14900 },
      { m: "Feb", rent: 51300, expenses: 13100 },
      { m: "Mar", rent: 50400, expenses: 22600 },
      { m: "Apr", rent: 50400, expenses: 13900 },
      { m: "May", rent: 49200, expenses: 31200 },
      { m: "Jun", rent: 48300, expenses: 18700 },
      { m: "Jul", rent: 50600, expenses: 13400 }
    ],

    expenseCategories: [
      { k: "Tenant improvements & restoration", v: 31000 },
      { k: "Management fee", v: 28100 },
      { k: "CAM & association dues", v: 24300 },
      { k: "Repairs & maintenance", v: 21700 },
      { k: "Property taxes", v: 14600 },
      { k: "Insurance", v: 5300 },
      { k: "Legal & compliance", v: 2800 }
    ],

    rentRoll: [
      { unit: "Peachtree Center 1800", tenant: "Harrow Legal Group", rent: 9200, ends: "Jun 30, 2028", state: "current" },
      { unit: "Perimeter Park — Ste 8", tenant: "Ampere Systems Inc.", rent: 4800, ends: "Oct 31, 2026", state: "expiring" },
      { unit: "Perimeter Park — Ste 9", tenant: "Sable Marine Services", rent: 4600, ends: "Feb 15, 2027", state: "current" },
      { unit: "Perimeter Park — Ste 10", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Perimeter Park — Ste 11", tenant: "Corniche Media LLC", rent: 4500, ends: "Jul 31, 2027", state: "current" },
      { unit: "Fulton Industrial Bay 4", tenant: "Northwind Distribution", rent: 12400, ends: "Jan 31, 2031", state: "current" },
      { unit: "Kennesaw Retail A–E", tenant: "5 tenants (see schedule)", rent: 15100, ends: "Various", state: "current" }
    ],

    workOrders: [
      { ref: "WO-3402", what: "Suite 10 demolition and build-out", where: "Perimeter Park", state: "In progress", cost: 31000, when: "Opened Jul 2" },
      { ref: "WO-3395", what: "Dock leveler repair", where: "Fulton Industrial Bay 4", state: "Complete", cost: 4100, when: "Closed Jul 24" },
      { ref: "WO-3390", what: "Pylon sign relamping", where: "Kennesaw Retail Center", state: "Complete", cost: 890, when: "Closed Jul 17" }
    ],

    activity: [
      { icon: "tool", text: "Build-out 60% complete — <b>Perimeter Park Suite 10</b>", when: "Jul 30, 2026" },
      { icon: "doc", text: "June owner statement published", when: "Jul 28, 2026" },
      { icon: "cash", text: "Rent received — <b>Northwind Distribution</b>", when: "Jul 25, 2026" },
      { icon: "key", text: "Renewal notice sent — <b>Ampere Systems Inc.</b>", when: "Jul 18, 2026" },
      { icon: "cash", text: "Owner distribution sent — $29,600", when: "Jul 6, 2026" }
    ],

    distributions: [
      { period: "July 2026", gross: 50600, costs: 13400, net: 37200, state: "Scheduled Aug 5" },
      { period: "June 2026", gross: 48300, costs: 18700, net: 29600, state: "Paid Jul 6" },
      { period: "May 2026", gross: 49200, costs: 31200, net: 18000, state: "Paid Jun 5" },
      { period: "April 2026", gross: 50400, costs: 13900, net: 36500, state: "Paid May 5" },
      { period: "March 2026", gross: 50400, costs: 22600, net: 27800, state: "Paid Apr 6" }
    ],

    documents: [
      { name: "Owner statement — July 2026", kind: "Statement", when: "Jul 28, 2026" },
      { name: "Owner statement — June 2026", kind: "Statement", when: "Jun 28, 2026" },
      { name: "Build-out scope — Perimeter Park Suite 10", kind: "Scope", when: "Jul 2, 2026" },
      { name: "Lease extension — Northwind Distribution", kind: "Lease", when: "Feb 11, 2026" },
      { name: "Property insurance schedule 2026", kind: "Policy", when: "Jan 2, 2026" },
      { name: "Form 1099-MISC — tax year 2025", kind: "Tax", when: "Jan 28, 2026" }
    ]
  }
};

/* --- Derived portfolio figures -----------------------------------------
   Computed from the rows above so nothing is stated twice.
   ---------------------------------------------------------------------- */

AN.totals = function (account) {
  var props = account.properties;
  var units = 0, occupied = 0, monthlyRent = 0, value = 0;

  props.forEach(function (p) {
    units += p.units;
    occupied += p.occupied;
    monthlyRent += p.monthlyRent;
    value += p.value;
  });

  var rentYtd = 0, expensesYtd = 0;
  account.monthly.forEach(function (m) {
    rentYtd += m.rent;
    expensesYtd += m.expenses;
  });

  var noiYtd = rentYtd - expensesYtd;

  return {
    properties: props.length,
    units: units,
    occupied: occupied,
    vacant: units - occupied,
    occupancy: units ? (occupied / units) * 100 : 0,
    monthlyRent: monthlyRent,
    annualRent: monthlyRent * 12,
    value: value,
    grossYield: value ? ((monthlyRent * 12) / value) * 100 : 0,
    rentYtd: rentYtd,
    expensesYtd: expensesYtd,
    noiYtd: noiYtd,
    marginYtd: rentYtd ? (noiYtd / rentYtd) * 100 : 0,
    /* Cap rate uses annualised year-to-date NOI against market value. */
    netYield: value ? ((noiYtd / account.monthly.length) * 12 / value) * 100 : 0
  };
};

/* Percentage change between the last two months of a series. */
AN.momChange = function (series, key) {
  if (series.length < 2) return 0;
  var last = series[series.length - 1][key];
  var prev = series[series.length - 2][key];
  if (!prev) return 0;
  return ((last - prev) / prev) * 100;
};
