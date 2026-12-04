# Fix it Mobile service center — Responsive Business Website

A responsive multi-page website for Fix it Mobile service center in Tiruppur, India.

**Stack:** HTML5 · CSS3 · Bootstrap 5 · TypeScript · Bootstrap Icons · Google Fonts · minimal vanilla JS (Bootstrap-required only).

No Angular, React, Vue, Tailwind or other frontend frameworks are used.

---

## 1. Project Structure

```
Fix-it-Mobile/
├── index.html            Home
├── about.html            About Us
├── mobile-sales.html     Mobile Sales
├── accessories.html      Accessories
├── services.html         Mobile Services (+ repair booking form)
├── gallery.html          Gallery (with lightbox)
├── reviews.html          Reviews (+ submit review form)
├── contact.html          Contact (+ enquiry & repair forms)
│
├── assets/
│   ├── css/
│   │   └── style.css     Complete design system (single stylesheet)
│   ├── ts/
│   │   └── app.ts        TypeScript source
│   ├── js/
│   │   └── app.js        Compiled browser JavaScript
│   └── images/           Shop and mobile repair photos
│
└── README.md
```

---

## 2. Running Locally

The site is fully static. Any simple local server works.

### Option A — Python (built in on macOS / Linux)

```bash
cd AK-Mobiles
python3 -m http.server 8080
```

Open <http://localhost:8080>

### Option B — Node.js

```bash
cd AK-Mobiles
npx serve .
```

### Option C — VS Code Live Server

Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.

> Opening `index.html` directly via `file://` also works, but a local server is recommended so relative asset paths and lazy loading behave exactly as in production.

---

## 3. TypeScript Setup & Compilation

### 3.1 Install TypeScript (one-time, global)

```bash
npm install -g typescript
```

Or as a local dev dependency:

```bash
npm init -y
npm install --save-dev typescript
```

### 3.2 Compile

From the project root:

```bash
npx tsc assets/ts/app.ts --target ES2019 --module ES2015 --outDir assets/js
```

This produces `assets/js/app.js`, which every page already references:

```html
<script src="assets/js/app.js" defer></script>
```

### 3.3 Watch mode (recommended during development)

```bash
npx tsc assets/ts/app.ts --target ES2019 --module ES2015 --outDir assets/js --watch
```

### 3.4 Optional `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2019",
    "module": "ES2015",
    "lib": ["ES2019", "DOM", "DOM.Iterable"],
    "outDir": "assets/js",
    "rootDir": "assets/ts",
    "strict": true,
    "noImplicitAny": true,
    "removeComments": false,
    "sourceMap": false
  },
  "include": ["assets/ts/**/*.ts"]
}
```

Then simply run:

```bash
npx tsc
```

> **Note:** `app.ts` ends with `export {}` so TypeScript treats it as a module. The compiled `app.js` is still a plain script that runs in the browser without `type="module"`.

---

## 4. Design System

### Colour Palette

| Token | Value | Usage |
|---|---|---|
| Primary Blue | `#0756C9` | Primary buttons, links, active states |
| Dark Navy | `#0B1730` | Headings, footer, dark sections |
| Accent Cyan | `#16B8D4` | Highlights, badges, icons |
| Light Background | `#F4F7FC` | Alternating section backgrounds |
| White | `#FFFFFF` | Cards, header |
| Text | `#263247` | Body copy |
| Secondary Text | `#718096` | Muted descriptions |
| Success | `#16A36A` | Positive badges, checkmarks |

Light mode only. All colours are defined as CSS custom properties in `:root` inside `style.css`.

### Typography

- **Headings:** Plus Jakarta Sans (700 / 800)
- **Body:** Inter (400 / 500 / 600)
- Loaded from Google Fonts with `preconnect` for performance.

### Class Naming

Every custom class is prefixed **`akm-`** to avoid collisions with Bootstrap utilities.

Examples: `.akm-header`, `.akm-btn--primary`, `.akm-product`, `.akm-reveal`, `.akm-gallery__item`.

---

## 5. Responsive Breakpoints

Verified at: **1920, 1440, 1366, 1280, 1024, 768, 430, 414, 390, 375, 320 px**

| Breakpoint | Behaviour |
|---|---|
| ≥ 1200px | Full desktop layout, 8-column brand strip, 4-column product grid |
| 992–1199px | Hamburger menu, slide-in navigation panel, stacked hero |
| ≤ 991px | Compact navigation panel and stacked hero |
| ≤ 767px | Single-column gallery, full-width CTA buttons |
| ≤ 575px | 2-column brand strip, stacked product actions |
| ≤ 374px | Tagline hidden, tighter container padding |

`overflow-x: hidden` on `body` plus fluid `clamp()` typography and spacing prevent horizontal scrolling at every width.

---

## 6. JavaScript / TypeScript Features

All behaviour lives in `assets/ts/app.ts` (compiled to `assets/js/app.js`):

| Function | Purpose |
|---|---|
| `initHeader()` | Sticky header shadow on scroll |
| `initActiveNav()` | Highlights the current page in the nav |
| `initReveal()` | IntersectionObserver fade/slide-up on scroll |
| `initCounters()` | Animated stat counters (eased, requestAnimationFrame) |
| `initBackToTop()` | Back-to-top button visibility + smooth scroll |
| `initSmoothScroll()` | Header-offset anchor scrolling |
| `initImageFallback()` | Replaces broken images with an inline SVG placeholder |
| `initLightbox()` | Accessible gallery lightbox (click, Enter/Space, Esc) |
| `initForms()` | Client-side validation + success/error feedback |
| `initFilters()` | Category filter pills on Mobile Sales |
| `initYear()` | Auto-updating footer copyright year |
| `initWhatsApp()` | Builds `wa.me` links with pre-filled product messages |

### Mobile navigation

- Slide-in panel from the right (`transform: translateX`)
- Backdrop overlay, body scroll lock
- Closes on: link click, backdrop click, `Escape`, resize ≥ 992px
- `aria-expanded` and `aria-label` updated on toggle

### Form validation

Three rule sets are defined in `RULES`: `contact`, `repair`, `review`.

- Validates on `blur`, re-validates on `input` once a field is invalid
- Adds `.is-invalid` / `.is-valid` Bootstrap classes
- Injects `.invalid-feedback` messages
- Shows a status banner (`role="status"`, `aria-live="polite"`)
- Disables the submit button and shows a spinner while "sending"
- **Demo only** — no network request is made. Connect `initForms()` to your backend or a form service (Formspree, Netlify Forms, your own API) before going live.

### Accessibility

- `prefers-reduced-motion` fully respected — all animations and smooth scrolling disabled
- Skip-to-content link
- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Keyboard-operable gallery items and lightbox
- Visible `:focus-visible` outlines
- Descriptive `alt` text on every image
- AA-contrast colour pairings

---

## 7. Customisation Checklist

## Business details

- **Name:** Fix it Mobile service center
- **Phone / WhatsApp:** +91 99941 84922
- **Address:** 15, Town Extension Second St, Sheriff Colony, Town Extn, Tiruppur, Tamil Nadu 641604
- **Hours:** Mon & Sat 9:30 AM–10 PM; Tue–Thu & Sun 9 AM–10 PM; Fri 9 AM–10:30 PM
- **Google rating:** 4.7 / 5 from 35 reviews

The contact and repair forms are demonstration-only and do not send data. The review excerpts and shop photos are supplied content. Social media destinations should be connected to the business's official accounts before publishing.

---

## 8. Browser Support

Chrome, Edge, Firefox and Safari (last 2 versions), plus iOS Safari and Chrome for Android.

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, `aspect-ratio` and `backdrop-filter` — all widely supported. Graceful fallbacks are in place for missing `IntersectionObserver` (content simply appears immediately).

---

## 9. Performance Notes

- Bootstrap CSS/JS and Bootstrap Icons served from jsDelivr CDN
- `loading="lazy"` on all below-the-fold images
- `fetchpriority="high"` on the hero image
- `defer` on all scripts
- Animations use `transform` and `opacity` only (GPU-friendly)
- No animation libraries — everything is CSS + IntersectionObserver
- Single stylesheet, single script file

---

## 10. Licence & Credits

- Design and code: custom, built for Fix it Mobile service center.
- Photography: [Unsplash](https://unsplash.com) (free to use under the Unsplash licence).
- Icons: [Bootstrap Icons](https://icons.getbootstrap.com).
- Framework: [Bootstrap 5](https://getbootstrap.com).

Product examples do not represent confirmed stock. Contact the service center for current availability and pricing.
