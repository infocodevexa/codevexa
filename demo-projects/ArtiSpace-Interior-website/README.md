# ARTISPACE — Interior Design Studio

A premium interior design studio website built with **HTML5, CSS3, Bootstrap 5 and TypeScript**.
No React, no Vue, no build framework — plain static files.

Minimal luxury aesthetic: ivory and sand neutrals, Cormorant Garamond display type, hairline rules,
generous whitespace, and a working before/after comparison slider.

---

## 1. Project Structure

```
artispace/
│
├── index.html              # Home — hero, studio, services, projects, before/after, process,
│                           #        materials, why us, gallery, testimonials, FAQ, CTA
├── about.html              # Story, mission, vision, philosophy, team, experience, methodology
├── projects.html           # 12 projects with 7 category filters + detail modals
├── enquiry.html            # Consultation form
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
cd artispace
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
| Studio | `http://localhost:5500/about.html` |
| Portfolio | `http://localhost:5500/projects.html` |
| Consultation | `http://localhost:5500/enquiry.html` |

---

## 3. Compiling TypeScript

```bash
npm install -g typescript   # once
cd artispace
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

1. **Hero** — three-slide crossfading image carousel, staggered line reveal, animated counters in a glass meta strip, slide dots, scroll cue
2. **Studio introduction** — split layout with overlapping images, image-reveal mask, philosophy list
3. **Services** — 8 cards in a bordered grid with a dark fill-on-hover effect
4. **Featured projects** — 6 project cards, hover zoom, click to open the detail modal
5. **Before & After** — draggable comparison slider (pointer + keyboard)
6. **Design process** — 6 steps on a dark band
7. **Materials & finishes** — 5 image cards with hover reveal line
8. **Why choose us** — 5 reasons in a hairline grid
9. **Gallery carousel** — 8 images, click for lightbox
10. **Testimonials** — carousel with arrows, dots and touch swipe
11. **FAQ** — 6-item accordion, single-open
12. **CTA band** — parallax background
13. **Footer** — four columns, social, contact, legal links

### Interactive behaviour (all real)

| Feature | Where | Notes |
|---|---|---|
| **Hero slideshow** | Home | Auto-advances every 6.5s, dots are clickable |
| **Before/after slider** | Home | Drag with mouse or touch; arrow keys / Home / End when focused |
| **Project filtering** | Portfolio | 7 filters with fade transitions |
| **Project detail modal** | Home + Portfolio | Populated from a JSON data attribute; thumbnail swaps the hero image |
| **Gallery lightbox** | Home | Click any gallery tile |
| **Carousels** | Home | Gallery + testimonials, auto-slide, arrows, dots, swipe |
| **FAQ accordion** | Home | Single-open behaviour |
| **Animated counters** | Home + Studio | Intersection Observer, easeOutExpo |
| **Scroll reveals** | All pages | Fade-up / left / right / zoom, staggered children |
| **Parallax** | Home | Subtle translate on scroll, disabled for reduced motion |
| **Consultation form** | Enquiry | Full validation, success/error states |
| **WhatsApp links** | All pages | Prefilled message, built from config |
| **Mobile drawer** | All pages | Backdrop, `Esc` to close, body scroll lock |

### Before/after slider — how it works

The container holds two stacked images. The "before" layer is clipped with
`clip-path: inset(0 calc(100% - var(--pos)) 0 0)`, and `--pos` is updated on pointer drag.
The container carries `role="slider"` with `aria-valuemin/max/now`, and arrow keys move it in
4% steps. No library, no canvas.

---

## 5. Customising

### Studio details

All contact values live in one place — the `STUDIO` object at the top of `assets/ts/main.ts`:

```ts
const STUDIO = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",          // digits only, with country code, no +
  email: "studio@artispace.design",
  enquiryEndpoint: "",               // see §6
};
```

`main.js` rewrites every `tel:` and `mailto:` link and builds every WhatsApp link from these
values. Recompile after editing. Also update the visible address text in each footer.

### Colours & typography

Everything is driven by CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --ink: #1b1917;        /* primary text */
  --bg: #fbf9f6;         /* ivory background */
  --surface: #ffffff;    /* cards */
  --sand: #f1ebe3;       /* tinted sections */
  --line: #e3dad0;       /* hairline borders */
  --muted: #7c746b;      /* secondary text */
  --accent: #a8825a;     /* brass accent */

  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: "Jost", system-ui, sans-serif;
}
```

### Projects

Each project card carries its full data set in a `data-project` JSON attribute:

```html
<article class="project-card" role="button" tabindex="0" data-project-open
  data-project='{"title":"…","category":"…","style":"…","type":"…","area":"…",
                 "location":"…","year":"…","image":"…","gallery":["…","…"],
                 "description":"…","features":["…","…"]}'>
```

Add a card, set `data-category` on its `.project-col` wrapper (space-separated for multiple
categories, e.g. `"commercial office"`), and it appears in the filters automatically.

### Demo content to replace before launch

| Location | What |
|---|---|
| `about.html` → Team | Four demo team profiles |
| `index.html` → Testimonials | Names, quotes, ratings, photos |
| `index.html` → Before/After | Illustrative imagery — not a single project |
| `projects.html` + `index.html` | All project data and imagery |
| All pages → Footer | Address, phone, email, social URLs |

Each of these is labelled as demo content on the page — keep those labels until you have real,
authorised material.

---

## 6. Connecting The Consultation Form

The form validates fully in the browser, then logs the payload to the console (demo mode).

**Step 1 — set the endpoint** in `assets/ts/main.ts`:

```ts
enquiryEndpoint: "https://your-domain.com/api/consultation",
```

Recompile with `tsc`.

**Step 2 — the payload your endpoint receives:**

```json
{
  "fullName": "Ananya Rao",
  "email": "ananya@example.com",
  "phone": "+91 98765 43210",
  "propertyType": "Apartment",
  "area": "1800",
  "designStyle": "Contemporary Minimal",
  "budget": "₹15,00,000 – ₹40,00,000",
  "location": "Bandra West, Mumbai",
  "requirements": "3BHK, full interiors, possession in March.",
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
    if (!data.fullName || !data.email || !data.phone) {
      return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    // await env.DB.prepare("INSERT INTO enquiries (...) VALUES (...)").bind(...).run();
    // await fetch("https://api.resend.com/emails", { ... });
    return Response.json({ ok: true });
  },
};
```

Formspree / Getform / Basin also work with zero server code.

> ⚠️ **Do not claim enquiries are received until `enquiryEndpoint` is configured and tested.**
> The form note on `enquiry.html` states this explicitly — update it once you go live.

---

## 7. Animations

- **Hero** — crossfading slides with slow zoom, staggered line reveal, fade-up copy
- **Images** — reveal mask (`clip-path` wipe) on key images, zoom on hover
- **Scroll** — Intersection Observer reveals with 0.9s easing, staggered children
- **Parallax** — subtle translate on the CTA background and marked elements
- **Cards** — service cards fill with dark on hover; project cards zoom and lift their arrow
- **Counters** — easeOutExpo count-up when scrolled into view
- **Carousels** — Bootstrap with custom hairline indicators
- **Reduced motion** — `prefers-reduced-motion` disables every animation, reveals all content,
  and stops the hero slideshow

---

## 8. Responsive Design

Tested at **320 / 375 / 425 / 768 / 1024 / 1440 / 1920 px**

| Breakpoint | Behaviour |
|---|---|
| ≥1200px | 4-column services, 3-column projects, 5-column materials and why-us |
| 992–1199px | 2-column services, 2-column projects, 3-column materials |
| 768–991px | Hamburger nav, stacked hero, 2-column projects, hidden carousel arrows (swipe) |
| 576–767px | Single-column services and projects, stacked process steps |
| <576px | Single-column materials, stacked hero meta, full-width buttons |

No horizontal overflow at any width — fluid type via `clamp()`, `overflow-x: hidden` on `body`,
and `minmax(0, 1fr)` grid tracks.

---

## 9. SEO & Performance

- Unique `<title>` and meta description per page
- Open Graph + Twitter card metadata, canonical URLs
- `InteriorDesignBusiness` JSON-LD on the home page
- Semantic HTML5 landmarks, one `<h1>` per page
- Descriptive `alt` text on every image
- `loading="lazy"` on below-the-fold images, explicit `width`/`height` to prevent layout shift
- `preconnect` to Google Fonts
- Separate cacheable CSS/JS, scripts at end of `<body>`
- Accessible: `role="slider"` with ARIA values on the comparison slider, `aria-pressed` on
  filters, keyboard-operable project cards, visible focus rings

---

## 10. Browser Support

Chrome / Edge 90+, Firefox 88+, Safari 14+, Samsung Internet 14+.

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, CSS Grid, `clip-path`,
Pointer Events and `Element.animate()`.

---

## 11. Deployment

Static site — upload the whole `artispace` folder anywhere.

**Cloudflare Pages**
```bash
npx wrangler pages deploy . --project-name artispace
```

**Netlify / Vercel** — drag the folder in, or connect the repo with build command *none*
and publish directory `.`.

**Traditional hosting** — FTP/SFTP to `public_html/`.

---

## 12. Pre-Launch Checklist

- [ ] Replace all demo project data, imagery and testimonials
- [ ] Replace the four demo team profiles
- [ ] Replace the before/after imagery with a real project pair
- [ ] Update `STUDIO` in `main.ts` with real phone / email / WhatsApp
- [ ] Update footer address, hours and social URLs on all four pages
- [ ] Set `enquiryEndpoint` and test a real submission end-to-end
- [ ] Remove or update the demo-mode note on `enquiry.html`
- [ ] Replace `https://www.artispace.design` in canonical tags, OG tags, `robots.txt`, `sitemap.xml`
- [ ] Add a real `favicon.ico` / `apple-touch-icon.png`
- [ ] Add Privacy Policy and Terms pages (currently placeholder links)
- [ ] Run Lighthouse and verify Performance / Accessibility / SEO
- [ ] Test the before/after slider on a real touch device

---

## 13. Credits

- **Bootstrap 5.3** & **Bootstrap Icons 1.11** — CDN
- **Google Fonts** — Cormorant Garamond, Jost
- **Photography** — [Unsplash](https://unsplash.com) (free under the Unsplash License)

All imagery is loaded from live Unsplash URLs and is illustrative. Replace with your own
licensed project photography for a production launch.

---

© ArtiSpace Interior Design Studio — demo project. Replace all placeholder business details
and project imagery before publishing.
