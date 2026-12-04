# IRONFORGE FITNESS — Premium Gym Website

A complete, production-ready **gym & fitness website** built with plain **HTML5, CSS3, Bootstrap 5 and TypeScript**.
No React, no Vue, no build framework — just static files you can host anywhere.

Bold dark theme, lime accent, full-bleed workout photography, scroll-reveal animations,
animated counters, trainer & testimonial carousels, a filterable project showcase and a
fully validated membership enquiry form.

---

## 1. Project Structure

```
gym-website/
│
├── index.html              # Home — 14 sections (hero → footer)
├── about.html              # About Us — story, mission, vision, values, facilities, trainers
├── projects.html           # Projects — filterable showcase + detail modals
├── enquiry.html            # Enquiry — contact info + validated membership form
│
├── assets/
│   ├── css/
│   │   └── style.css       # Complete design system + all components + responsive rules
│   ├── ts/
│   │   └── main.ts         # TypeScript source (all interactive behaviour)
│   ├── js/
│   │   └── main.js         # Compiled output of main.ts — referenced by the HTML
│   └── images/             # Optional: local images (site currently uses Unsplash URLs)
│
├── tsconfig.json           # TypeScript compiler configuration
├── robots.txt              # Search engine guidance
├── sitemap.xml             # Sitemap guidance (update the domain before publishing)
└── README.md
```

> **Why is there both `main.ts` and `main.js`?**
> Browsers cannot execute TypeScript directly. `assets/js/main.js` is the compiled output and is
> what the HTML files load. Edit **`main.ts`**, then recompile (see §3). The shipped `main.js`
> already works, so the site runs immediately without any build step.

---

## 2. Run The Website Locally

Because the pages use relative asset paths, open them through a local web server (not `file://`).

### Option A — Python (already installed on most systems)

```bash
cd gym-website
python3 -m http.server 5500
# then open http://localhost:5500
```

### Option B — Node.js

```bash
cd gym-website
npx serve .
# or: npx http-server -p 5500
```

### Option C — VS Code

Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**.

Then visit:

| Page | URL |
|---|---|
| Home | `http://localhost:5500/index.html` |
| About | `http://localhost:5500/about.html` |
| Projects | `http://localhost:5500/projects.html` |
| Enquiry | `http://localhost:5500/enquiry.html` |
| Enquiry with plan pre-selected | `http://localhost:5500/enquiry.html?plan=premium` |

---

## 3. Compiling TypeScript → JavaScript

### Install the compiler (once, globally)

```bash
npm install -g typescript
# verify
tsc --version
```

### Compile

From the `gym-website` folder:

```bash
tsc
```

`tsconfig.json` is already configured to compile `assets/ts/main.ts` → `assets/js/main.js`
(target ES2019, no bundler, no module system — a plain browser script).

### Watch mode (recompile on save)

```bash
tsc --watch
```

### One-off compile without a config file

```bash
tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js --lib ES2019,DOM
```

> If you rename or add `.ts` files, update the `include` array in `tsconfig.json`.

---

## 4. Customising The Site

### 4.1 Gym details (phone, email, WhatsApp, address)

All contact values live in **one place** — the `SITE` object at the top of `assets/ts/main.ts`:

```ts
const SITE = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",          // digits only, with country code, no +
  email: "hello@ironforgefitness.com",
  address: "IronForge Fitness, 24 Steel Street, Andheri West, Mumbai 400053",
  enquiryEndpoint: "",               // see §5
};
```

`main.js` automatically rewrites every `tel:` and `mailto:` link and builds every WhatsApp
link (`wa.me/<number>?text=<message>`) from these values. Recompile after editing.

Also update the visible address text in the footer of each HTML page and in `enquiry.html`.

### 4.2 Colours & typography

Everything is driven by CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --lime: #d7ff00;      /* primary accent */
  --secondary: #111111;
  --bg: #090909;
  --card: #181818;
  --white: #ffffff;
  --muted: #a5a5a5;
  --border: #292929;
  --font-heading: "Bebas Neue", "Oswald", Impact, sans-serif;
  --font-body: "Inter", "Poppins", system-ui, sans-serif;
}
```

Change these seven values and the entire site re-themes.

### 4.3 Membership prices

Prices are **sample values** and are marked as such on the page. Update them in
`index.html` inside the `#membership` section (`.price-amount .value`), and update the
matching `<option>` values in `enquiry.html` if you rename a plan.

### 4.4 Images

All photography is loaded from **Unsplash** using direct `images.unsplash.com` URLs with
`?auto=format&fit=crop&w=…&q=80` parameters. To use your own images:

1. Drop files into `assets/images/`.
2. Replace the `src` attributes, e.g. `src="assets/images/hero.jpg"`.
3. Keep the `width` / `height` attributes accurate to avoid layout shift.

Broken images automatically fall back to a branded placeholder (see `initImageFallback()`).

### 4.5 Demo content that must be replaced before launch

| Location | What to replace |
|---|---|
| `index.html` → Trainers | Names, titles, specialisations, experience, social links |
| `index.html` → Testimonials | Member names, quotes, ratings, photos |
| `index.html` → Transformations | Before/after photos and stories (currently illustrative) |
| `index.html` → Membership | All three prices |
| `about.html` → Trainers | Trainer profiles |
| `projects.html` | Project concepts (all are demo portfolio items) |
| All pages → Footer | Address, phone, email, opening hours, social URLs |

Each of these is visibly labelled as demo content on the page — keep those labels until you
have real, authorised material.

---

## 5. Connecting The Enquiry Form To A Backend

The form performs **complete client-side validation** and then either:

- **Demo mode (default)** — `enquiryEndpoint` is `""`. The payload is logged to the browser
  console, a success message is shown, and **nothing is transmitted or stored**.
- **Live mode** — set `enquiryEndpoint` to a URL and the form `POST`s JSON to it.

### Step 1 — set the endpoint

In `assets/ts/main.ts`:

```ts
enquiryEndpoint: "https://your-domain.com/api/enquiry",
```

Recompile with `tsc`.

### Step 2 — the payload your endpoint receives

```json
{
  "fullName": "Aarav Sharma",
  "email": "aarav@example.com",
  "mobile": "+91 98765 43210",
  "age": "27",
  "gender": "Male",
  "membership": "Premium Membership",
  "goal": "Muscle Building",
  "joiningDate": "2026-12-15",
  "message": "Prefer evening sessions.",
  "submittedAt": "2026-12-04T10:22:31.004Z",
  "page": "https://your-domain.com/enquiry.html?plan=premium"
}
```

Your endpoint should return **HTTP 2xx** on success. Any non-2xx response shows the error
state in the form.

### Step 3 — pick a backend

**Option A — Cloudflare Worker (recommended if you are on Cloudflare)**

```js
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

    const data = await request.json();

    // Basic server-side validation (never trust the client alone)
    if (!data.fullName || !data.email || !data.mobile) {
      return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    // Example: forward to email via MailChannels / Resend / your CRM
    // await fetch("https://api.resend.com/emails", { ... });

    // Example: persist to D1
    // await env.DB.prepare(
    //   "INSERT INTO enquiries (name,email,mobile,membership,goal,created_at) VALUES (?,?,?,?,?,?)"
    // ).bind(data.fullName, data.email, data.mobile, data.membership, data.goal, new Date().toISOString()).run();

    return Response.json({ ok: true });
  },
};
```

**Option B — Formspree / Getform / Basin**

Sign up, copy your form endpoint, and set it as `enquiryEndpoint`. No server code needed.

**Option C — your own PHP / Node / Python endpoint**

Accept a JSON `POST`, validate, store or email, and return `200`.

> ⚠️ **Do not claim enquiries are received until `enquiryEndpoint` is configured and tested.**
> The form note on `enquiry.html` states this explicitly — update that note once you go live.

---

## 6. Features Implemented

### Navigation
- Sticky header, transparent over the hero, solid + blurred once scrolled
- Animated hover underline, active-page highlighting
- Scroll-spy active state for in-page sections
- Responsive hamburger drawer with backdrop, `Esc` to close, body scroll lock
- Smooth scrolling with header-height offset

### Home page
1. Full-screen hero — staggered line reveal, floating stats, geometric shapes, scroll indicator
2. Animated counters (Intersection Observer, easeOutExpo)
3. About split section with overlapping images and badge
4. Six program cards with icon reveal and image zoom
5. Facilities masonry-style grid with overlay captions
6. Six "Why choose us" cards with animated icons
7. Trainer carousel — auto-slide, arrows, dots, touch swipe
8. Three pricing cards, Standard highlighted, plan-prefill links
9. Masonry gallery with lightbox modal
10. Transformation cards (clearly labelled demo)
11. Testimonial carousel
12. Ten-item FAQ accordion (single-open)
13. Full-width parallax CTA
14. Four-column footer + back-to-top

### Projects page
- Six category filters with animated show/hide
- Ten project cards with tech tags
- Detail modal populated from a JSON data attribute
- "Live Demo" button only renders when a demo URL exists

### Enquiry page
- Two-column layout: contact card + form
- Dark-styled Google Maps embed
- Full validation: required, email format, phone format, age range, future date, consent
- Bootstrap `is-valid` / `is-invalid` states with per-field messages
- Success / error alert banners
- Plan pre-selection via `?plan=basic|standard|premium|personal-training|custom`
- WhatsApp deep link with prefilled message

### Animation & accessibility
- CSS keyframes + transitions, 400–900 ms reveal timings
- Intersection Observer for all scroll reveals and counters
- Staggered card entrances
- Subtle parallax on the CTA background
- **`prefers-reduced-motion` fully respected** — all animation disabled, content visible
- Semantic HTML5 landmarks, ARIA labels, visible focus rings, alt text on every image

---

## 7. Responsive Design

Tested breakpoints: **320 / 375 / 425 / 768 / 1024 / 1440 / 1920 px**

- `≥1200px` — full desktop layout, 4-column grids
- `992–1199px` — tightened spacing, 3-column grids
- `768–991px` — hamburger nav, 2-column facilities, hidden carousel arrows (swipe instead)
- `576–767px` — single-column cards, stacked CTAs, 2-column stats
- `<576px` — reduced type scale, full-width buttons, single-column gallery

No horizontal overflow at any width (`overflow-x: hidden` on `body` plus fluid type via `clamp()`).

---

## 8. SEO & Performance

- Unique `<title>` and `<meta name="description">` per page
- Open Graph + Twitter card metadata
- Canonical URLs
- `HealthClub` JSON-LD structured data on the home page
- Semantic heading hierarchy (one `<h1>` per page)
- Descriptive `alt` text on every image
- `loading="lazy"` on all below-the-fold images
- Explicit `width` / `height` on images to prevent layout shift
- `preconnect` to Google Fonts
- CSS and JS in separate, cacheable files
- No render-blocking JavaScript (scripts at end of `<body>`)

### `robots.txt`

```
User-agent: *
Allow: /
Disallow: /assets/ts/

Sitemap: https://www.ironforgefitness.com/sitemap.xml
```

### `sitemap.xml`

Included in the project root. **Replace `https://www.ironforgefitness.com` with your real
domain** and update `<lastmod>` dates before submitting to Google Search Console.

---

## 9. Browser Support

| Browser | Version |
|---|---|
| Chrome / Edge | 90+ |
| Firefox | 88+ |
| Safari (macOS / iOS) | 14+ |
| Samsung Internet | 14+ |

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, CSS Grid and `:has()` (the
`:has()` rule only styles the open FAQ item — it degrades gracefully).

---

## 10. Deployment

The site is fully static — upload the whole `gym-website` folder to any host.

**Cloudflare Pages**
```bash
# from the project root
npx wrangler pages deploy . --project-name ironforge-fitness
```

**Netlify / Vercel** — drag the folder into the dashboard, or connect the repo with
build command *none* and publish directory `.`.

**Traditional hosting** — upload via FTP/SFTP to `public_html/`.

---

## 11. Pre-Launch Checklist

- [ ] Replace all demo trainer profiles, testimonials and transformation stories
- [ ] Replace the three sample membership prices
- [ ] Update `SITE` in `main.ts` with real phone / email / WhatsApp / address
- [ ] Update footer address, hours and social URLs on all four pages
- [ ] Set `enquiryEndpoint` and test a real submission end-to-end
- [ ] Remove or update the demo-mode note on `enquiry.html`
- [ ] Replace `https://www.ironforgefitness.com` in canonical tags, OG tags, `robots.txt`, `sitemap.xml`
- [ ] Add a real `favicon.ico` / `apple-touch-icon.png`
- [ ] Add Privacy Policy and Terms & Conditions pages (currently placeholder links)
- [ ] Run Lighthouse and confirm Performance / Accessibility / SEO scores
- [ ] Verify the form on a real mobile device

---

## 12. Credits

- **Bootstrap 5.3** & **Bootstrap Icons 1.11** — CDN
- **Google Fonts** — Bebas Neue, Inter
- **Photography** — [Unsplash](https://unsplash.com) (free to use under the Unsplash License)

All imagery is loaded from live Unsplash URLs. Replace with your own licensed photography
for a production launch.

---

© IronForge Fitness — demo project. Replace all placeholder business details before publishing.
