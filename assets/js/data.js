/* ==========================================================================
   Demo data — Alnoor Property Management LLC
   Everything here is fictional sample data held client-side. There is no
   backend and no real record of any kind. Portfolio totals are derived from
   these rows rather than written by hand, so the tiles, tables and charts
   cannot drift out of sync with the data behind them.
   ========================================================================== */

window.AN = window.AN || {};

AN.CURRENCY = "AED";

/* --- Formatting --------------------------------------------------------- */

AN.money = function (n, opts) {
  var o = opts || {};
  var v = Math.round(Number(n) || 0);
  var s = v.toLocaleString("en-AE");
  if (o.compact && Math.abs(v) >= 1000000) {
    s = (v / 1000000).toFixed(v % 1000000 === 0 ? 0 : 1) + "M";
  } else if (o.compact && Math.abs(v) >= 10000) {
    s = Math.round(v / 1000) + "K";
  }
  return o.bare ? s : AN.CURRENCY + " " + s;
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
   Shown on properties.html. `price` is the annual rent for purpose "rent"
   and the asking price for purpose "sale".
   ---------------------------------------------------------------------- */

AN.LISTINGS = [
  {
    ref: "AL-1042", purpose: "rent", type: "apartment",
    name: "Bloom Heights — 1 Bedroom",
    community: "Jumeirah Village Circle",
    price: 78000, beds: 1, baths: 2, area: 812,
    furnished: "Unfurnished", cheques: "1–4 cheques", parking: 1,
    badge: "Chiller free",
    blurb: "High-floor one bedroom with a fitted kitchen, balcony and a pool-facing aspect."
  },
  {
    ref: "AL-1058", purpose: "rent", type: "apartment",
    name: "Marina Gate II — 2 Bedroom",
    community: "Dubai Marina",
    price: 168000, beds: 2, baths: 3, area: 1340,
    furnished: "Furnished", cheques: "1–2 cheques", parking: 1,
    badge: "Marina view",
    blurb: "Corner unit with full marina frontage, upgraded appliances and building spa access."
  },
  {
    ref: "AL-1071", purpose: "rent", type: "studio",
    name: "Binghatti Point — Studio",
    community: "Dubai Silicon Oasis",
    price: 46000, beds: 0, baths: 1, area: 425,
    furnished: "Unfurnished", cheques: "1–6 cheques", parking: 1,
    badge: "Vacant now",
    blurb: "Efficient studio with a separate kitchen, ideal first tenancy or staff accommodation."
  },
  {
    ref: "AL-1088", purpose: "rent", type: "villa",
    name: "Sidra Villas III — 4 Bedroom",
    community: "Dubai Hills Estate",
    price: 385000, beds: 4, baths: 5, area: 3620,
    furnished: "Unfurnished", cheques: "1–2 cheques", parking: 2,
    badge: "Landscaped",
    blurb: "Type E2 with a private garden, maid's room and direct park access behind the plot."
  },
  {
    ref: "AL-1094", purpose: "rent", type: "townhouse",
    name: "Casa Viva — 3 Bedroom",
    community: "Serena, Dubailand",
    price: 165000, beds: 3, baths: 4, area: 2100,
    furnished: "Unfurnished", cheques: "1–4 cheques", parking: 2,
    badge: "Community pool",
    blurb: "Mid-terrace townhouse a short walk from the community centre, pool and nursery."
  },
  {
    ref: "AL-1103", purpose: "rent", type: "office",
    name: "Bay Square Building 6 — Fitted Office",
    community: "Business Bay",
    price: 172000, beds: null, baths: 2, area: 1285,
    furnished: "Fitted", cheques: "1–4 cheques", parking: 2,
    badge: "Ejari ready",
    blurb: "Fitted floor with ten workstations, two meeting rooms and a pantry. DED licence friendly."
  },
  {
    ref: "AL-1110", purpose: "rent", type: "retail",
    name: "Al Rigga Road — Ground Floor Retail",
    community: "Deira",
    price: 218000, beds: null, baths: 1, area: 940,
    furnished: "Shell & core", cheques: "1–2 cheques", parking: 0,
    badge: "High footfall",
    blurb: "Corner shopfront on a metro-adjacent stretch, glazed frontage on two elevations."
  },
  {
    ref: "AL-1117", purpose: "rent", type: "warehouse",
    name: "Al Quoz Industrial 3 — Warehouse",
    community: "Al Quoz",
    price: 340000, beds: null, baths: 2, area: 6800,
    furnished: "Shell & core", cheques: "1–4 cheques", parking: 4,
    badge: "8m clear height",
    blurb: "Insulated shed with a roller shutter, mezzanine office and a 15-tonne loading apron."
  },
  {
    ref: "AL-2011", purpose: "sale", type: "apartment",
    name: "Burj Vista Tower 1 — 2 Bedroom",
    community: "Downtown Dubai",
    price: 2780000, beds: 2, baths: 3, area: 1180,
    furnished: "Unfurnished", cheques: "Cash or mortgage", parking: 1,
    badge: "Burj view",
    blurb: "Vacant on transfer, full Burj Khalifa and fountain aspect from the living room."
  },
  {
    ref: "AL-2024", purpose: "sale", type: "villa",
    name: "Garden Homes Frond K — 4 Bedroom",
    community: "Palm Jumeirah",
    price: 19500000, beds: 4, baths: 5, area: 5200,
    furnished: "Upgraded", cheques: "Cash or mortgage", parking: 2,
    badge: "Beachfront",
    blurb: "Fully renovated Garden Home with a private beach stretch, pool and new kitchen."
  },
  {
    ref: "AL-2033", purpose: "sale", type: "townhouse",
    name: "Casa Familia — 3 Bedroom",
    community: "Motor City",
    price: 2240000, beds: 3, baths: 4, area: 2340,
    furnished: "Unfurnished", cheques: "Cash or mortgage", parking: 2,
    badge: "Tenanted",
    blurb: "Producing AED 165,000 a year on a lease running to March — an income-ready purchase."
  },
  {
    ref: "AL-2047", purpose: "sale", type: "office",
    name: "Clover Bay Tower — Half Floor",
    community: "Business Bay",
    price: 3950000, beds: null, baths: 3, area: 2870,
    furnished: "Fitted", cheques: "Cash or mortgage", parking: 4,
    badge: "Freehold",
    blurb: "Freehold half floor with a canal aspect, currently let to a single covenant tenant."
  }
];

AN.TYPE_LABEL = {
  studio: "Studio", apartment: "Apartment", villa: "Villa", townhouse: "Townhouse",
  office: "Office", retail: "Retail", warehouse: "Warehouse"
};

/* --- Owner portal accounts ----------------------------------------------
   Demonstration sign-ins only. See assets/js/auth.js — these are plain
   objects in a file the browser downloads, not credentials.
   ---------------------------------------------------------------------- */

AN.PERIOD = "1 January – 31 July 2026";
AN.MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

AN.ACCOUNTS = {
  "owner@demo.ae": {
    password: "alnoor2026",
    name: "Reem Al Suwaidi",
    entity: "Al Suwaidi Family Holdings",
    since: "2019",
    manager: {
      name: "Faisal Rahman", role: "Senior Portfolio Manager",
      phone: "+971 4 555 0142", email: "faisal.rahman@alnoor.example"
    },

    properties: [
      {
        id: "AS-01", name: "Bloom Heights", community: "Jumeirah Village Circle",
        type: "residential", subtype: "Apartments", units: 9, occupied: 8,
        monthlyRent: 58500, value: 8100000, handover: 2019, status: "good",
        note: "Unit 704 turning over — listed 18 July"
      },
      {
        id: "AS-02", name: "Bay Square Building 6", community: "Business Bay",
        type: "commercial", subtype: "Office floors", units: 4, occupied: 3,
        monthlyRent: 48200, value: 9400000, handover: 2014, status: "warn",
        note: "Floor 12 vacant since May — three viewings booked"
      },
      {
        id: "AS-03", name: "Sidra Villas — Plot 22", community: "Dubai Hills Estate",
        type: "residential", subtype: "Villa", units: 1, occupied: 1,
        monthlyRent: 32100, value: 7250000, handover: 2018, status: "good",
        note: "Tenant in year four, renewed to April 2027"
      },
      {
        id: "AS-04", name: "Casa Viva Row 7", community: "Serena, Dubailand",
        type: "residential", subtype: "Townhouses", units: 4, occupied: 4,
        monthlyRent: 54200, value: 8600000, handover: 2020, status: "good",
        note: "Fully leased — annual pool servicing complete"
      },
      {
        id: "AS-05", name: "Al Rigga Retail", community: "Deira",
        type: "commercial", subtype: "Retail units", units: 3, occupied: 2,
        monthlyRent: 30400, value: 5900000, handover: 2008, status: "warn",
        note: "End unit vacant — repositioning as a café"
      },
      {
        id: "AS-06", name: "Al Quoz Shed 14", community: "Al Quoz Industrial 3",
        type: "commercial", subtype: "Warehouse", units: 1, occupied: 1,
        monthlyRent: 28300, value: 4300000, handover: 2011, status: "good",
        note: "Renewal signed through 2029 with a 4% annual uplift"
      },
      {
        id: "AS-07", name: "Binghatti Point 1204", community: "Dubai Silicon Oasis",
        type: "residential", subtype: "Studio", units: 1, occupied: 1,
        monthlyRent: 3900, value: 620000, handover: 2016, status: "good",
        note: "Cheque cleared on time every quarter since 2023"
      }
    ],

    /* Rent actually collected and operating costs paid, by month. */
    monthly: [
      { m: "Jan", rent: 241800, expenses: 96400 },
      { m: "Feb", rent: 248300, expenses: 71200 },
      { m: "Mar", rent: 244100, expenses: 118500 },
      { m: "Apr", rent: 252700, expenses: 64300 },
      { m: "May", rent: 251900, expenses: 88700 },
      { m: "Jun", rent: 255600, expenses: 73100 },
      { m: "Jul", rent: 255600, expenses: 61900 }
    ],

    expenseCategories: [
      { k: "Service charges (Mollak)", v: 198400 },
      { k: "Repairs & maintenance", v: 142600 },
      { k: "Management fee", v: 87500 },
      { k: "Chiller & DEWA (vacant units)", v: 51300 },
      { k: "Insurance", v: 38200 },
      { k: "Leasing & Ejari fees", v: 30100 },
      { k: "Legal & compliance", v: 26000 }
    ],

    rentRoll: [
      { unit: "Bloom Heights 704", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Bloom Heights 1102", tenant: "M. Haddad", rent: 6900, ends: "12 Nov 2026", state: "current" },
      { unit: "Bay Square 6 — Fl. 12", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Bay Square 6 — Fl. 14", tenant: "Meridian Freight FZ", rent: 16400, ends: "31 Mar 2027", state: "current" },
      { unit: "Sidra Plot 22", tenant: "J. & K. Okonkwo", rent: 32100, ends: "14 Apr 2027", state: "current" },
      { unit: "Casa Viva 7-2", tenant: "S. Menon", rent: 13600, ends: "02 Sep 2026", state: "expiring" },
      { unit: "Al Rigga Unit C", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "Al Quoz Shed 14", tenant: "Gulf Cold Chain LLC", rent: 28300, ends: "31 Dec 2029", state: "current" }
    ],

    workOrders: [
      { ref: "WO-3391", what: "AC compressor replacement", where: "Bloom Heights 704", state: "In progress", cost: 4200, when: "Opened 22 Jul" },
      { ref: "WO-3387", what: "Annual pool & pump service", where: "Casa Viva Row 7", state: "Complete", cost: 3150, when: "Closed 19 Jul" },
      { ref: "WO-3382", what: "Shopfront glazing repair", where: "Al Rigga Unit B", state: "Awaiting quote", cost: null, when: "Opened 15 Jul" },
      { ref: "WO-3376", what: "Fire alarm panel certification", where: "Bay Square 6", state: "Complete", cost: 6800, when: "Closed 09 Jul" }
    ],

    activity: [
      { icon: "cash", text: "Rent received — <b>Gulf Cold Chain LLC</b>, cheque 4 of 4", when: "31 Jul 2026" },
      { icon: "doc", text: "June owner statement published", when: "28 Jul 2026" },
      { icon: "key", text: "Viewing booked — <b>Bay Square 6, Floor 12</b>", when: "26 Jul 2026" },
      { icon: "tool", text: "Work order <b>WO-3391</b> raised at Bloom Heights 704", when: "22 Jul 2026" },
      { icon: "cash", text: "Owner distribution transferred — AED 168,400", when: "20 Jul 2026" },
      { icon: "doc", text: "Ejari renewed — <b>Sidra Plot 22</b>", when: "16 Apr 2026" }
    ],

    distributions: [
      { period: "July 2026", gross: 255600, costs: 61900, net: 193700, state: "Scheduled 05 Aug" },
      { period: "June 2026", gross: 255600, costs: 73100, net: 182500, state: "Paid 05 Jul" },
      { period: "May 2026", gross: 251900, costs: 88700, net: 163200, state: "Paid 05 Jun" },
      { period: "April 2026", gross: 252700, costs: 64300, net: 188400, state: "Paid 05 May" },
      { period: "March 2026", gross: 244100, costs: 118500, net: 125600, state: "Paid 06 Apr" }
    ],

    documents: [
      { name: "Owner statement — July 2026", kind: "Statement", when: "28 Jul 2026" },
      { name: "Owner statement — June 2026", kind: "Statement", when: "28 Jun 2026" },
      { name: "Service charge invoice — Bloom Heights Q3", kind: "Invoice", when: "12 Jul 2026" },
      { name: "Tenancy contract — Gulf Cold Chain LLC", kind: "Contract", when: "04 Jan 2026" },
      { name: "Ejari certificate — Sidra Plot 22", kind: "Certificate", when: "16 Apr 2026" },
      { name: "Building insurance schedule 2026", kind: "Policy", when: "02 Jan 2026" }
    ]
  },

  "kestrel@demo.ae": {
    password: "alnoor2026",
    name: "Idris Kamau",
    entity: "Kestrel Gulf Investments",
    since: "2022",
    manager: {
      name: "Noor Sheikh", role: "Commercial Portfolio Manager",
      phone: "+971 4 555 0177", email: "noor.sheikh@alnoor.example"
    },

    properties: [
      {
        id: "KG-01", name: "Clover Bay — Half Floor 18", community: "Business Bay",
        type: "commercial", subtype: "Office", units: 1, occupied: 1,
        monthlyRent: 27500, value: 3950000, handover: 2016, status: "good",
        note: "Single covenant tenant, lease to June 2028"
      },
      {
        id: "KG-02", name: "JLT Cluster R — Units 8–11", community: "Jumeirah Lake Towers",
        type: "commercial", subtype: "Office suites", units: 4, occupied: 3,
        monthlyRent: 41200, value: 6100000, handover: 2010, status: "warn",
        note: "Unit 10 handed back in June — refit priced at AED 92,000"
      },
      {
        id: "KG-03", name: "DIP Logistics Bay 4", community: "Dubai Investments Park",
        type: "commercial", subtype: "Warehouse", units: 1, occupied: 1,
        monthlyRent: 36800, value: 5400000, handover: 2013, status: "good",
        note: "Tenant exercised the five-year extension in February"
      },
      {
        id: "KG-04", name: "Motor City Retail Parade", community: "Motor City",
        type: "commercial", subtype: "Retail units", units: 5, occupied: 5,
        monthlyRent: 44600, value: 7300000, handover: 2009, status: "good",
        note: "Fully let — pharmacy renewed for a further three years"
      }
    ],

    monthly: [
      { m: "Jan", rent: 152400, expenses: 44100 },
      { m: "Feb", rent: 152400, expenses: 38600 },
      { m: "Mar", rent: 149800, expenses: 67200 },
      { m: "Apr", rent: 149800, expenses: 41300 },
      { m: "May", rent: 146100, expenses: 92800 },
      { m: "Jun", rent: 143300, expenses: 55400 },
      { m: "Jul", rent: 150100, expenses: 39900 }
    ],

    expenseCategories: [
      { k: "Service charges (Mollak)", v: 121700 },
      { k: "Repairs & maintenance", v: 96400 },
      { k: "Fit-out & reinstatement", v: 92000 },
      { k: "Management fee", v: 52300 },
      { k: "Insurance", v: 24800 },
      { k: "Leasing & Ejari fees", v: 21400 },
      { k: "Legal & compliance", v: 20700 }
    ],

    rentRoll: [
      { unit: "Clover Bay Fl. 18", tenant: "Harrow Legal Consultants", rent: 27500, ends: "30 Jun 2028", state: "current" },
      { unit: "JLT Cluster R — 8", tenant: "Ampere Systems FZE", rent: 14300, ends: "31 Oct 2026", state: "expiring" },
      { unit: "JLT Cluster R — 9", tenant: "Sable Marine Services", rent: 13600, ends: "15 Feb 2027", state: "current" },
      { unit: "JLT Cluster R — 10", tenant: "Vacant", rent: 0, ends: "—", state: "vacant" },
      { unit: "JLT Cluster R — 11", tenant: "Corniche Media DMCC", rent: 13300, ends: "31 Jul 2027", state: "current" },
      { unit: "DIP Logistics Bay 4", tenant: "Northwind Distribution", rent: 36800, ends: "31 Jan 2031", state: "current" },
      { unit: "Motor City Parade A–E", tenant: "5 tenants (see schedule)", rent: 44600, ends: "Various", state: "current" }
    ],

    workOrders: [
      { ref: "WO-3402", what: "Unit 10 strip-out and reinstatement", where: "JLT Cluster R", state: "In progress", cost: 92000, when: "Opened 02 Jul" },
      { ref: "WO-3395", what: "Loading dock levelling repair", where: "DIP Logistics Bay 4", state: "Complete", cost: 11400, when: "Closed 24 Jul" },
      { ref: "WO-3390", what: "Parade signage relamping", where: "Motor City Parade", state: "Complete", cost: 2600, when: "Closed 17 Jul" }
    ],

    activity: [
      { icon: "tool", text: "Reinstatement 60% complete — <b>JLT Unit 10</b>", when: "30 Jul 2026" },
      { icon: "doc", text: "June owner statement published", when: "28 Jul 2026" },
      { icon: "cash", text: "Rent received — <b>Northwind Distribution</b>", when: "25 Jul 2026" },
      { icon: "key", text: "Renewal notice served — <b>Ampere Systems FZE</b>", when: "18 Jul 2026" },
      { icon: "cash", text: "Owner distribution transferred — AED 110,200", when: "05 Jul 2026" }
    ],

    distributions: [
      { period: "July 2026", gross: 150100, costs: 39900, net: 110200, state: "Scheduled 05 Aug" },
      { period: "June 2026", gross: 143300, costs: 55400, net: 87900, state: "Paid 05 Jul" },
      { period: "May 2026", gross: 146100, costs: 92800, net: 53300, state: "Paid 05 Jun" },
      { period: "April 2026", gross: 149800, costs: 41300, net: 108500, state: "Paid 05 May" },
      { period: "March 2026", gross: 149800, costs: 67200, net: 82600, state: "Paid 06 Apr" }
    ],

    documents: [
      { name: "Owner statement — July 2026", kind: "Statement", when: "28 Jul 2026" },
      { name: "Owner statement — June 2026", kind: "Statement", when: "28 Jun 2026" },
      { name: "Reinstatement schedule — JLT Unit 10", kind: "Schedule", when: "02 Jul 2026" },
      { name: "Lease extension — Northwind Distribution", kind: "Contract", when: "11 Feb 2026" },
      { name: "Building insurance schedule 2026", kind: "Policy", when: "02 Jan 2026" }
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
    /* Net yield uses annualised year-to-date NOI against capital value. */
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
