# Northgate Property Group — demo site

A demonstration website for a **fictional** residential and commercial property
management company, with a landlord portal behind a sign-in.

Northgate Property Group does not exist. Every property, tenant, figure, staff
member, and account on this site is invented sample data.

## What's here

**Marketing site** — for prospective landlords:

| Page | Purpose |
|---|---|
| `index.html` | Hero, both service lines, what's included, portal preview, onboarding, fees, testimonials, FAQ |
| `residential.html` | Residential scope, vacancy economics, property types |
| `commercial.html` | Commercial scope, lease administration and recoveries, asset classes |
| `about.html` | Company, how the team is structured, leadership |
| `contact.html` | Proposal request form (front-end only — submits nowhere) |

**Landlord portal** — behind `login.html`:

| Page | Shows |
|---|---|
| `portal/dashboard.html` | Net operating income, rent collected, expenses, occupancy; rent vs. expenses by month; expense breakdown; rent roll; activity; work orders; expiring leases |
| `portal/properties.html` | Every asset as a card and a table, filterable by residential / commercial, with occupancy, rent, valuation, and gross yield |
| `portal/financials.html` | Monthly operating statement, expenses by category, owner distributions, statements and tax documents, portfolio manager contact |

## Demo accounts

| Email | Password | Portfolio |
|---|---|---|
| `landlord@demo.com` | `demo1234` | Sarah Whitfield — 7 mixed residential and commercial properties |
| `kestrel@demo.com` | `demo1234` | Kestrel Holdings LLC — 4 commercial assets |

### The sign-in is not real authentication

There is no server. The "accounts" are plain objects in `assets/js/data.js`, and
signing in sets a flag in `sessionStorage`. It exists to demonstrate the portal's
user experience and protects nothing — anyone can read the credentials by opening
the source. Do not model a production login on `assets/js/auth.js`.

## Running it

No build step, no dependencies. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

It deploys as-is to GitHub Pages or any static host.

## Deploying to GitHub Pages

`.github/workflows/pages.yml` publishes the site on every push to the default
branch. **Pages must be switched on once by hand before the workflow can
deploy** — a workflow token is not allowed to create a Pages site for a
repository that has never had one, so the first run fails with
`Create Pages site failed: Resource not accessible by integration`.

To enable it: **Settings → Pages → Build and deployment → Source →
"GitHub Actions"**. Then re-run the workflow (Actions tab → latest run →
"Re-run all jobs"), or push any commit. Subsequent pushes deploy automatically.

Choosing **"Deploy from a branch"** instead also works — pick this branch and
the `/ (root)` folder. The `.nojekyll` file at the repository root keeps Jekyll
from touching the files on that path.

## How it's built

Plain HTML, CSS, and JavaScript — no framework, no bundler, no external requests.
Fonts are the system UI stack and every illustration is inline SVG, so the site
works offline and with no network calls.

```
index.html, residential.html, commercial.html, about.html, contact.html, login.html
portal/dashboard.html, portal/properties.html, portal/financials.html
assets/css/styles.css     design tokens, layout, components (light + dark)
assets/js/data.js         demo accounts, properties, monthly figures, derived totals
assets/js/auth.js         demo-only session handling
assets/js/charts.js       dependency-free SVG charts
assets/js/site.js         theme toggle, mobile nav, demo forms
```

Portfolio totals, occupancy, yields, and year-to-date figures are **derived** from
the underlying rows in `data.js` rather than hard-coded, so the tiles and tables
cannot drift out of sync with the data behind them.

### Light and dark

Both themes are designed, not auto-inverted. The site follows the operating
system preference by default and the header toggle overrides it, persisting the
choice in `localStorage`.

### Charts

Charts are hand-rolled SVG in `assets/js/charts.js`:

- one y-axis only, never a second scale
- bars capped at 24px with a 4px rounded data-end, square at the baseline
- a 2px surface-coloured gap separates touching bars
- gridlines are solid recessive hairlines
- series colour lives on the mark; all text uses ink tokens
- a legend for two or more series, plus a hover tooltip and a data-table view

The two series colours (`#2a78d6` / `#eb6834` light, `#3987e5` / `#d95926` dark)
were validated for colour-vision-deficiency separation and contrast against the
chart surfaces actually used — worst-pair ΔE 24.7 light and 26.8 dark under
protanopia simulation, against a floor of 8.

## Making it real

To turn this into a working product you would need, at minimum: a backend with
real authentication and per-owner authorisation, a database behind the portal
data, a server-side contact form, and document storage for the statements the
financials page lists.
