# TRIPVISTA — Premium Travel & Booking

A travel agency website built with **HTML5, CSS3, Bootstrap 5 and TypeScript**.
No React, no Vue, no build framework — plain static files.

Bright, airy travel aesthetic: deep teal and sunset coral, Fraunces display type, rounded cards,
a working destination search panel that hands off to the enquiry form, and package detail modals
with full itineraries.

---

## 1. Project Structure

```
tripvista/
│
├── index.html              # Home — hero, search, destinations, packages, categories,
│                           #        why us, experiences, gallery, process, testimonials,
│                           #        blogs, FAQ, CTA
├── about.html              # Story, mission, vision, team, expertise, service, coverage
├── projects.html           # 6 tour concepts with filters + preview modals
├── enquiry.html            # Travel booking enquiry form
│
├── assets/
│   ├── css/
│   │   └── style.css       # Design system + all components + responsive rules
│   ├── ts/
│   │   └── main.ts         # TypeScript source
│   ├── js/
│   │   └── main.js         # Compiled output of main.ts — referenced by the HTML
│   └── images/             # Optional local images (site uses live Unsplash URLs)
│
├── tsconfig.json
├── robots.txt
├── sitemap.xml
└── README.md
```

> **Why both `main.ts` and `main.js`?**
> Browsers cannot execute TypeScript. `assets/js/main.js` is the compiled output and is what the
> HTML loads. Edit **`main.ts`**, then recompile. The shipped `main.js` already works, so the site
> runs immediately with no build step.

---

## 2. Run Locally

```bash
cd tripvista
python3 -m http.server 5500
# open http://localhost:5500
```

Or with Node:

```bash
npx serve .
# or: npx http-server -p 5500
```

Or in VS Code: install **Live Server** → right-click `index.html` → **Open with Live Server**.

| Page | URL |
|---|---|
| Home | `http://localhost:5500/index.html` |
| About | `http://localhost:5500/about.html` |
| Tour Showcase | `http://localhost:5500/projects.html` |
| Enquiry | `http://localhost:5500/enquiry.html` |

---

## 3. Compiling TypeScript

```bash
npm install -g typescript   # once
cd tripvista
tsc                         # compile once
tsc --watch                 # recompile on save
```

`tsconfig.json` compiles `assets/ts/main.ts` → `assets/js/main.js` (target ES2019, no bundler).

One-off without the config file:

```bash
tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js --lib ES2019,DOM
```

---

## 4. Features

### Home page (14 sections)

1. **Hero** — full-bleed scenic background with slow zoom, staggered headline reveal, three floating info cards, scroll cue
2. **Travel search** — destination, travel date, return date, travellers, travel type
3. **Popular destinations** — 8 destination cards with hover price reveal
4. **Featured packages** — 8 packages with category filters and detail modals
5. **Travel categories** — 6 category cards with fill-on-hover
6. **Why choose us** — 5 reasons
7. **Featured experiences** — 5 asymmetric image tiles
8. **Travel gallery** — 8-image grid with lightbox
9. **Planning process** — 5 numbered steps with a dotted connector
10. **Testimonials** — carousel with arrows, dots and touch swipe
11. **Travel blogs** — 3 article cards
12. **FAQ** — 6-item accordion, single-open
13. **CTA** — parallax background
14. **Footer** — 4 columns, newsletter, social, legal links

### Interactive behaviour (all real)

| Feature | Where | Notes |
|---|---|---|
| **Destination search** | Home | Builds a query string and hands off to `enquiry.html` with everything pre-filled |
| **Date validation** | Home + Enquiry | Return date is constrained to after departure; past dates blocked |
| **Package filtering** | Home | 7 category chips with fade transitions and a live result count |
| **Package detail modal** | Home | Populated from a JSON data attribute — itinerary, activities, inclusions |
| **Tour concept modals** | Showcase | Same pattern, separate modal |
| **Gallery lightbox** | Home | Click any tile |
| **Traveller steppers** | Enquiry | +/− controls with min/max clamping |
| **Carousels** | Home | Testimonials, auto-slide, arrows, dots, swipe |
| **FAQ accordion** | Home | Single-open behaviour |
| **Animated counters** | About | Intersection Observer, easeOutExpo |
| **Scroll reveals** | All pages | Fade-up / left / right / zoom, staggered children |
| **Parallax** | Home | Subtle translate, disabled for reduced motion |
| **Enquiry validation** | Enquiry | Full field validation, success/error states |
| **WhatsApp links** | All pages | Prefilled message, built from config |
| **Newsletter** | Footer | Email validation with inline feedback |

### The search → enquiry handoff

The home search panel does not pretend to query a database. On submit it builds:

```
enquiry.html?destination=Bali&from=2026-12-20&to=2026-12-27&adults=2&category=Honeymoon%20Packages
```

`prefillEnquiry()` on the enquiry page reads those params, fills the matching fields, marks them
valid, and shows a banner explaining what happened. Package modals do the same with
`?destination=…&package=…`, which also seeds the requirements textarea.

---

## 5. ⚠️ What This Site Does NOT Do

**Submitting an enquiry does not confirm a reservation.** This is stated on the enquiry page, in
the FAQ, and in the success message. Specifically:

- ❌ **No live availability** — nothing checks whether a hotel or flight exists
- ❌ **No real pricing** — all prices are indicative sample values
- ❌ **No bookings or holds** — no inventory is reserved
- ❌ **No payments** — no gateway is integrated
- ❌ **No order storage** — enquiries are not saved anywhere
- ❌ **No flight/hotel APIs** — no provider integration of any kind

### What a production build needs

| Concern | Typical solution |
|---|---|
| Flight availability & fares | Amadeus, Sabre, Travelport, Skyscanner API |
| Hotel inventory | Booking.com Partner API, Expedia Rapid, TBO, RateHawk |
| Payments | Razorpay / Stripe — **always verify server-side** |
| Enquiry storage | Postgres / D1 / Firebase behind a REST API |
| Email confirmations | Resend, SendGrid, Postmark |
| Itinerary PDFs | Server-side generation (Puppeteer, wkhtmltopdf) |

---

## 6. Connecting The Enquiry Form

The form validates fully in the browser, then logs the payload to the console (demo mode).

**Step 1 — set the endpoint** in `assets/ts/main.ts`:

```ts
enquiryEndpoint: "https://your-domain.com/api/enquiry",
```

Recompile with `tsc`.

**Step 2 — the payload your endpoint receives:**

```json
{
  "fullName": "Ananya Rao",
  "email": "ananya@example.com",
  "mobile": "+91 98765 43210",
  "destination": "Bali",
  "departureDate": "2026-12-20",
  "returnDate": "2026-12-27",
  "adults": "2",
  "children": "1",
  "budget": "₹1,00,000 – ₹2,50,000",
  "travelCategory": "Honeymoon Packages",
  "requirements": "Private pool villa, prefer Ubud for 3 nights.",
  "submittedAt": "2026-12-04T10:22:31.004Z"
}
```

Return **HTTP 2xx** on success. Any non-2xx shows the error state.

**Step 3 — pick a backend.** A Cloudflare Worker is the shortest path:

```js
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const data = await request.json();
    if (!data.fullName || !data.email || !data.destination) {
      return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    // await env.DB.prepare("INSERT INTO enquiries (...) VALUES (...)").bind(...).run();
    // await fetch("https://api.resend.com/emails", { ... });
    return Response.json({ ok: true });
  },
};
```

Formspree / Getform / Basin also work with zero server code.

---

## 7. Customising

### Agency details

All contact values live in one place — the `AGENCY` object at the top of `assets/ts/main.ts`:

```ts
const AGENCY = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",          // digits only, with country code, no +
  email: "hello@tripvista.travel",
  enquiryEndpoint: "",               // see §6
};
```

`main.js` rewrites every `tel:` and `mailto:` link and builds every WhatsApp link from these
values. Recompile after editing. Also update the visible address in each footer.

### Colours & typography

Everything is driven by CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --ink: #0c2b33;        /* primary text */
  --bg: #fbfdfd;         /* page background */
  --surface: #ffffff;    /* cards */
  --sand: #fff6ec;       /* warm tinted sections */
  --line: #e3edef;       /* borders */
  --muted: #5e7a82;      /* secondary text */
  --primary: #0b6e6e;    /* teal */
  --accent: #ff7a45;     /* sunset coral — CTAs */

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;
}
```

### Packages

Each package card carries its full data set in a `data-package` JSON attribute:

```html
<button data-package-open
  data-package='{"title":"…","location":"…","duration":"…","price":"…","category":"…",
                 "group":"…","bestTime":"…","image":"…","description":"…",
                 "activities":["…"],"itinerary":[{"day":"Day 1","title":"…","desc":"…"}],
                 "inclusions":["…"]}'>
```

Add a card, set `data-category` on its wrapper (space-separated for multiple categories, e.g.
`"honeymoon international"`), and it appears in the filters automatically.

### Demo content to replace before launch

| Location | What |
|---|---|
| `index.html` → Packages | All 8 packages, prices and itineraries |
| `index.html` → Destinations | Destination names, counts and "from" prices |
| `index.html` → Testimonials | Names, quotes, ratings, photos |
| `index.html` → Blogs | All three articles |
| `about.html` → Team | Four demo team profiles |
| `projects.html` | All six tour concepts (demo portfolio items) |
| All pages → Footer | Address, phone, email, social URLs |

Each of these is labelled as demo content on the page — keep those labels until you have real,
authorised material.

---

## 8. Animations

- **Hero** — slow background zoom, staggered line reveal, fade-up copy, floating info cards
- **Search panel** — rises into view on load, overlapping the hero
- **Cards** — image zoom on hover, price reveal, category fill-on-hover
- **Scroll** — Intersection Observer reveals with staggered children
- **Parallax** — subtle translate on the CTA background
- **Counters** — easeOutExpo count-up on the About page
- **Carousels** — Bootstrap with custom pill indicators
- **Reduced motion** — `prefers-reduced-motion` disables every animation and reveals all content

---

## 9. Responsive Design

Tested at **320 / 375 / 425 / 768 / 1024 / 1440 / 1920 px**

| Breakpoint | Behaviour |
|---|---|
| ≥1200px | 6-column search grid, 4-column destinations, 3-column packages |
| 992–1199px | 3-column search grid, 3-column destinations, 2-column packages |
| 768–991px | Hamburger nav, 2-column search grid, 2-column destinations |
| 576–767px | Single-column search, 2-column destinations, single-column packages |
| <576px | Single-column destinations and gallery, full-width buttons |

No horizontal overflow at any width — fluid type via `clamp()`, `overflow-x: hidden` on `body`,
and `minmax(0, 1fr)` grid tracks.

---

## 10. SEO & Performance

- Unique `<title>` and meta description per page
- Open Graph + Twitter card metadata, canonical URLs
- `TravelAgency` JSON-LD on the home page
- Semantic HTML5 landmarks, one `<h1>` per page
- Descriptive `alt` text on every image
- `loading="lazy"` on below-the-fold images, explicit `width`/`height` to prevent layout shift
- `preconnect` to Google Fonts
- Separate cacheable CSS/JS, scripts at end of `<body>`
- Accessible: `aria-pressed` on filters, keyboard-operable gallery tiles, visible focus rings,
  labelled form fields, `aria-live` regions for form feedback

---

## 11. Browser Support

Chrome / Edge 90+, Firefox 88+, Safari 14+, Samsung Internet 14+.

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, CSS Grid, `URLSearchParams`
and `localStorage`-free state (no persistence is needed here).

---

## 12. Deployment

Static site — upload the whole `tripvista` folder anywhere.

**Cloudflare Pages**
```bash
npx wrangler pages deploy . --project-name tripvista
```

**Netlify / Vercel** — drag the folder in, or connect the repo with build command *none*
and publish directory `.`.

**Traditional hosting** — FTP/SFTP to `public_html/`.

---

## 13. Pre-Launch Checklist

- [ ] Replace all demo packages, prices and itineraries with real inventory
- [ ] Replace destination counts and "from" prices
- [ ] Replace testimonials and blog articles
- [ ] Replace the four demo team profiles
- [ ] Update `AGENCY` in `main.ts` with real phone / email / WhatsApp
- [ ] Update footer address, hours and social URLs on all four pages
- [ ] Set `enquiryEndpoint` and test a real submission end-to-end
- [ ] Remove or update the demo-mode note on `enquiry.html`
- [ ] Integrate flight/hotel APIs if you intend to show live availability
- [ ] Replace `https://www.tripvista.travel` in canonical tags, OG tags, `robots.txt`, `sitemap.xml`
- [ ] Add a real `favicon.ico` / `apple-touch-icon.png`
- [ ] Write Privacy Policy, Terms and Cancellation Policy pages (currently placeholder links)
- [ ] Run Lighthouse and verify Performance / Accessibility / SEO
- [ ] Test the search → enquiry handoff on a real mobile device

---

## 14. Credits

- **Bootstrap 5.3** & **Bootstrap Icons 1.11** — CDN
- **Google Fonts** — Fraunces, Plus Jakarta Sans
- **Photography** — [Unsplash](https://unsplash.com) (free under the Unsplash License)

All imagery is loaded from live Unsplash URLs and is illustrative. Replace with your own
licensed destination photography for a production launch.

---

© TripVista Holidays — demo project. No bookings, payments or reservations are processed.
