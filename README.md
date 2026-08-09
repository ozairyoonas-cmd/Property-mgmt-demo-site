# Alnoor Property Management LLC — demonstration website

A website for a **fictional** Georgia property management company: a marketing
site for prospective landlords, a public listings page, and an owner portal
behind a sign-in.

Alnoor Property Management LLC as portrayed here does not exist. Every
property, tenant, figure, staff member, license number, email address and
portal account is invented sample data, and no form on the site sends anything
anywhere.

## What's here

**Marketing site**

| Page | Purpose |
|---|---|
| `index.html` | Hero, credentials, six service lines, portal preview, onboarding process, fees, testimonials, FAQ |
| `services.html` | Each service line in full — what is included and where it stops |
| `properties.html` | Available units, filterable by rent/sale, type and price |
| `owners.html` | Fee schedule, what is passed through at cost, service standards, onboarding checklist, net income estimator |
| `about.html` | Company, principles, leadership, team structure, offices |
| `contact.html` | Proposal request form (front-end only), department contacts, office location |

**Owner portal** — behind `login.html`

| Page | Shows |
|---|---|
| `portal/dashboard.html` | Net operating income, rent collected, costs, occupancy, market value; rent vs. costs by month; cost breakdown; rent roll; activity; work orders |
| `portal/properties.html` | Every asset as a card and a table, filterable residential / commercial, with occupancy, rent, value and gross yield |
| `portal/statements.html` | Monthly operating statement, costs by category, owner distributions, documents, portfolio manager contact |

## Demo accounts

| Email | Password | Portfolio |
|---|---|---|
| `owner@demo.com` | `alnoor2026` | Renée Alston — 7 mixed residential and commercial assets |
| `kestrel@demo.com` | `alnoor2026` | Kestrel Southeast Holdings — 4 commercial assets |

### The sign-in is not authentication

There is no server. The "accounts" are plain objects in `assets/js/data.js`,
which the browser downloads in full, and signing in sets a flag in
`sessionStorage`. It exists to demonstrate the portal's user experience and
protects nothing — anyone can read the credentials from the page source. Do not
model a production login on `assets/js/auth.js`.

## Running it

No build step, no dependencies, no network requests. Open `index.html`
directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

`.github/workflows/pages.yml` publishes the site on every push to
`claude/alnoor-property-management-z2c4b3`. The workflow calls
`actions/configure-pages` with `enablement: true`, which switches Pages on for
the repository if it is still off.

If that step is rejected — a workflow token cannot always create a Pages site
for a repository that has never had one — turn it on by hand once:
**Settings → Pages → Build and deployment → Source → "GitHub Actions"**, then
re-run the workflow. Choosing **"Deploy from a branch"** works too; pick this
branch and the `/ (root)` folder. The `.nojekyll` file at the repository root
keeps Jekyll away from the files on that path.

## How it's built

Plain HTML, CSS and JavaScript. No framework, no bundler, no web fonts, no
analytics, no external requests of any kind — every illustration, including
the hero skyline, the property photography and the office map, is inline SVG
generated from a seed. The site works offline.

```
index.html  services.html  properties.html  owners.html  about.html  contact.html  login.html
portal/dashboard.html  portal/properties.html  portal/statements.html

assets/css/main.css      design tokens, layout, components (light + dark)
assets/js/data.js        listings, demo accounts, monthly figures, derived totals
assets/js/site.js        theme, mobile nav, sticky header, demo forms
assets/js/auth.js        demo-only session handling
assets/js/charts.js      dependency-free SVG charts
assets/js/listings.js    generated property artwork, cards and filtering
assets/js/owners.js      net income estimator
assets/js/login.js       demo sign-in form
assets/js/portal.js      dashboard, portfolio and statement rendering
assets/favicon.svg
```

Portfolio totals, occupancy, yields and year-to-date figures are **derived**
from the underlying rows in `data.js` rather than hard-coded, so the tiles,
tables and charts cannot drift out of sync with the data behind them.

### Light and dark

Both themes are designed, not auto-inverted. The site follows the operating
system preference and the header toggle overrides it, persisting the choice in
`localStorage`. The theme is applied before first paint so no page flashes the
wrong one.

### Charts

Hand-rolled SVG in `assets/js/charts.js`, in two forms:

- `groupedBars` — two measures on one shared time axis, never a second y-scale
- `rankedBars` — a single measure across categories, one hue and direct value
  labels instead of a legend

Bars are capped at 24px with a 4px rounded data-end and a square baseline, with
a 2px gap between touching bars. Gridlines are recessive hairlines, series
color lives on the mark and every glyph of text wears an ink token. Each chart
carries a hover tooltip, keyboard-focusable marks and a "view as table" toggle
so the numbers are reachable without color.

The two series colors (`#00806a` / `#bf8a2c` light, `#2f9d86` / `#bd8a2f`
dark) were validated against the chart surfaces actually used — worst adjacent
pair 12.4 ΔE light and 10.4 dark under protanopia simulation, against a floor
of 8 — and both sit inside their mode's lightness band with enough chroma not
to read as gray.

### Localization

The site is set in metro Atlanta, Georgia: US dollars, Atlanta-area
submarkets, and references to the Georgia Real Estate Commission, security
deposit escrow under O.C.G.A. § 44-7-31, move-in condition lists, HOA dues,
dispossessory filings in Magistrate Court, fair housing, and 1099 reporting.

Currency and locale are set in two constants at the top of `assets/js/data.js`
(`AN.CURRENCY`, `AN.LOCALE`), formatting goes through `AN.money`, and the
listings and portfolio accounts are ordinary arrays. Retargeting to another
market is a data change plus a copy pass, not a rewrite — this site was
previously built for Dubai and moved with no changes to the CSS, the chart
engine or the page structure.

## Making it real

To turn this into a working product you would need, at minimum: a backend with
real authentication and per-owner authorization; a database behind the portal
data; a server-side contact form; document storage for the statements the
portal lists; and a payments or banking integration behind the distributions.
The demo disclaimers in the footer and on the login page would need removing
too — they are deliberate, and they are the only thing stopping this from
reading as a real company's site.
