# GLOWBY — Luxury Bridal Makeup Studio

A bridal makeup artist portfolio built with **HTML5, CSS3, Bootstrap 5 and TypeScript**.
No React, no Vue, no build framework — plain static files.

Couture beauty aesthetic: deep plum and antique gold on warm ivory, Playfair Display against
Manrope, soft blush surfaces, and a working before/after comparison slider.

---

## 1. Project Structure

```
glowby/
│
├── index.html              # Home — hero, artist, services, portfolio, before/after,
│                           #        signature looks, why us, packages, testimonials,
│                           #        Instagram, FAQ, booking CTA
├── about.html              # Biography, philosophy, journey, certifications, styles, products
├── projects.html           # 18-look gallery with 7 category filters + lightbox
├── enquiry.html            # Bridal booking enquiry form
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
cd glowby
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
| Gallery | `http://localhost:5500/projects.html` |
| Booking | `http://localhost:5500/enquiry.html` |

---

## 3. Compiling TypeScript

```bash
npm install -g typescript   # once
cd glowby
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

### Home page (13 sections)

1. **Hero** — full-bleed bridal photograph, staggered headline reveal, floating info cards, twinkling sparkles
2. **About the artist** — portrait with overlapping detail image, philosophy list, signature
3. **Services** — 8 cards with fill-on-hover
4. **Portfolio** — 5 asymmetric tiles, click for lightbox
5. **Before & After** — draggable comparison slider
6. **Signature looks** — carousel of 8 looks with titles and descriptions
7. **Why choose us** — 5 reasons
8. **Makeup packages** — 3 tiers with sample prices, Premium highlighted
9. **Testimonials** — carousel with arrows, dots and touch swipe
10. **Instagram gallery** — 6-tile grid linking to the profile
11. **FAQ** — 6-item accordion, single-open
12. **Booking CTA** — parallax background
13. **Footer** — 4 columns, social, contact, legal links

### Interactive behaviour (all real)

| Feature | Where | Notes |
|---|---|---|
| **Gallery filters** | Gallery page | 7 categories with fade transitions and a live count |
| **Lightbox** | Home, About, Gallery | Click any tile for a full-size preview with caption |
| **Before/after slider** | Home | Drag with mouse or touch; arrow keys / Home / End when focused |
| **Signature carousel** | Home | 8 looks, auto-slide, arrows, dots, swipe |
| **Package selection** | Home | "Choose Package" links to `enquiry.html?package=…` which pre-selects the dropdown |
| **Service selection** | Home | Service cards link to `enquiry.html?event=…` which pre-selects the event type |
| **Event date picker** | Booking | Past dates blocked via `min` |
| **Enquiry validation** | Booking | Full field validation, success/error states |
| **WhatsApp booking** | All pages | Prefilled message, built from config |
| **Instagram links** | All pages | Profile URL from config |
| **Animated counters** | About | Intersection Observer, easeOutExpo |
| **Scroll reveals** | All pages | Fade-up / left / right / zoom, staggered children |

### The package → booking handoff

Package cards and service cards link with query strings:

```
enquiry.html?package=Premium%20Bridal%20Package
enquiry.html?event=Reception
```

`prefillEnquiry()` reads those params, selects the matching dropdown option, marks it valid, and
shows a banner explaining what was pre-filled. Nothing is submitted automatically.

---

## 5. Customising

### Studio details

All contact values live in one place — the `STUDIO` object at the top of `assets/ts/main.ts`:

```ts
const STUDIO = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",          // digits only, with country code, no +
  email: "hello@glowby.studio",
  instagram: "https://instagram.com/glowby.studio",
  enquiryEndpoint: "",               // see §6
};
```

`main.js` rewrites every `tel:` and `mailto:` link, every WhatsApp link and every Instagram link
from these values. Recompile after editing. Also update the visible address in each footer.

### Colours & typography

Everything is driven by CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --ink: #2a1a21;        /* primary text */
  --bg: #fdf9f7;         /* warm ivory background */
  --surface: #ffffff;    /* cards */
  --blush: #f7e9e6;      /* tinted sections */
  --line: #eaddd9;       /* borders */
  --muted: #8b747a;      /* secondary text */
  --plum: #5b2a3d;       /* primary brand */
  --gold: #c2a15e;       /* accent */

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Manrope", system-ui, sans-serif;
}
```

### Packages & prices

Prices are **sample values** and are labelled as such on the page. Update them in `index.html`
inside the `#packages` section (`.price-amount .value`), and keep the matching `<option>` values
in `enquiry.html` in sync if you rename a package.

### Gallery

Each gallery item carries its category and lightbox data:

```html
<a href="#" class="gallery-item" data-gallery-col data-category="bridal traditional"
   data-lightbox data-full="…large image…" data-title="…" data-caption="…">
```

`data-category` accepts space-separated values, so one look can appear under several filters.

### Demo content to replace before launch

| Location | What |
|---|---|
| `index.html` → Packages | All three sample prices |
| `index.html` → Testimonials | Names, quotes, ratings, photos |
| `index.html` → Portfolio / Looks | All imagery |
| `index.html` → Before/After | Illustrative pair — not a single client |
| `about.html` | Biography, certifications, product list |
| `projects.html` | All 18 gallery images |
| All pages → Footer | Address, phone, email, social URLs |

Each of these is labelled as demo content on the page — keep those labels until you have real,
authorised client photography and testimonials.

---

## 6. Connecting The Booking Form

The form validates fully in the browser, then logs the payload to the console (demo mode).

**Step 1 — set the endpoint** in `assets/ts/main.ts`:

```ts
enquiryEndpoint: "https://your-domain.com/api/booking",
```

Recompile with `tsc`.

**Step 2 — the payload your endpoint receives:**

```json
{
  "fullName": "Ananya Rao",
  "email": "ananya@example.com",
  "mobile": "+91 98765 43210",
  "eventType": "Bridal",
  "eventDate": "2027-02-14",
  "eventLocation": "Taj West End, Bengaluru",
  "makeupPackage": "Premium Bridal Package",
  "people": "3",
  "requirements": "Red lehenga, soft glam, mother and sister also need makeup.",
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
    if (!data.fullName || !data.email || !data.eventDate) {
      return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    // await env.DB.prepare("INSERT INTO bookings (...) VALUES (...)").bind(...).run();
    // await fetch("https://api.resend.com/emails", { ... });
    return Response.json({ ok: true });
  },
};
```

Formspree / Getform / Basin also work with zero server code.

---

## 7. Animations

- **Hero** — slow background zoom, staggered line reveal, fade-up copy, floating cards, twinkling sparkles
- **Images** — soft reveal mask (`clip-path` wipe) on key images, zoom on hover
- **Scroll** — Intersection Observer reveals with staggered children
- **Cards** — service cards fill with plum on hover; portfolio tiles zoom and lift
- **Counters** — easeOutExpo count-up on the About page
- **Carousels** — Bootstrap with custom gold indicators
- **Reduced motion** — `prefers-reduced-motion` disables every animation and reveals all content

---

## 8. Responsive Design

Tested at **320 / 375 / 425 / 768 / 1024 / 1440 / 1920 px**

| Breakpoint | Behaviour |
|---|---|
| ≥1200px | 4-column services, 6-column portfolio grid, 5-column why-us, 6-column Instagram |
| 992–1199px | 2-column services, 4-column portfolio, 3-column why-us |
| 768–991px | Hamburger nav, stacked artist section, single-column packages |
| 576–767px | Single-column services, 2-column portfolio, 3-column Instagram |
| <576px | Single-column portfolio, 2-column Instagram, full-width buttons |

No horizontal overflow at any width — fluid type via `clamp()`, `overflow-x: hidden` on `body`,
and `minmax(0, 1fr)` grid tracks.

---

## 9. SEO & Performance

- Unique `<title>` and meta description per page
- Open Graph + Twitter card metadata, canonical URLs
- `BeautySalon` JSON-LD on the home page
- Semantic HTML5 landmarks, one `<h1>` per page
- Descriptive `alt` text on every image
- `loading="lazy"` on below-the-fold images, explicit `width`/`height` to prevent layout shift
- `preconnect` to Google Fonts
- Separate cacheable CSS/JS, scripts at end of `<body>`
- Accessible: `role="slider"` with ARIA values on the comparison slider, `aria-pressed` on filters,
  keyboard-operable gallery tiles, visible focus rings, `aria-live` regions for form feedback

---

## 10. Browser Support

Chrome / Edge 90+, Firefox 88+, Safari 14+, Samsung Internet 14+.

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, CSS Grid, `clip-path`,
Pointer Events and `URLSearchParams`.

---

## 11. Deployment

Static site — upload the whole `glowby` folder anywhere.

**Cloudflare Pages**
```bash
npx wrangler pages deploy . --project-name glowby
```

**Netlify / Vercel** — drag the folder in, or connect the repo with build command *none*
and publish directory `.`.

**Traditional hosting** — FTP/SFTP to `public_html/`.

---

## 12. Pre-Launch Checklist

- [ ] Replace all gallery imagery with your own client work (with written permission)
- [ ] Replace the before/after pair with a real client comparison
- [ ] Replace testimonials with verified reviews
- [ ] Replace the three sample package prices
- [ ] Update the biography, certifications and product list on `about.html`
- [ ] Update `STUDIO` in `main.ts` with real phone / email / WhatsApp / Instagram
- [ ] Update footer address and hours on all four pages
- [ ] Set `enquiryEndpoint` and test a real submission end-to-end
- [ ] Remove or update the demo-mode note on `enquiry.html`
- [ ] Replace `https://www.glowby.studio` in canonical tags, OG tags, `robots.txt`, `sitemap.xml`
- [ ] Add a real `favicon.ico` / `apple-touch-icon.png`
- [ ] Add Privacy Policy, Terms and Cancellation Policy pages (currently placeholder links)
- [ ] Run Lighthouse and verify Performance / Accessibility / SEO
- [ ] Test the before/after slider on a real touch device

---

## 13. Credits

- **Bootstrap 5.3** & **Bootstrap Icons 1.11** — CDN
- **Google Fonts** — Playfair Display, Manrope
- **Photography** — [Unsplash](https://unsplash.com) (free under the Unsplash License)

All imagery is loaded from live Unsplash URLs and is illustrative. Replace with your own
licensed client photography for a production launch.

---

© GlowBy Makeup Studio — demo project. Replace all placeholder details and imagery before publishing.
