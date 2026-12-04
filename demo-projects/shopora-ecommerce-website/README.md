# SHOPORA — Premium E-commerce Storefront

A complete, fully responsive online shopping website built with **HTML5, CSS3, Bootstrap 5 and TypeScript**.
No React, no Vue, no build framework — plain static files with a real working cart.

Editorial design system, live product catalogue, persistent cart & wishlist, live search,
category filters, price/popularity sorting, product detail modals, a three-step checkout
demonstration and a validated bulk-order enquiry form.

---

## 1. Project Structure

```
shopora/
│
├── index.html              # Home — hero, categories, featured, offers, trending, new arrivals, testimonials
├── about.html              # Brand story, values, benefits, service, quality, business info
├── projects.html           # Six demo store designs with filters + detail modals
├── enquiry.html            # Business & bulk-order enquiry form
│
├── assets/
│   ├── css/
│   │   └── style.css       # Full design system + all components + responsive rules
│   ├── ts/
│   │   └── main.ts         # TypeScript source (catalogue, cart, wishlist, search, checkout)
│   ├── js/
│   │   └── main.js         # Compiled output of main.ts — referenced by the HTML
│   └── images/             # Optional local images (site uses live Unsplash URLs)
│
├── tsconfig.json           # TypeScript compiler configuration
├── robots.txt              # Search engine guidance
├── sitemap.xml             # Sitemap guidance (update the domain before publishing)
└── README.md
```

> **Why both `main.ts` and `main.js`?**
> Browsers cannot execute TypeScript. `assets/js/main.js` is the compiled output and is what the
> HTML loads. Edit **`main.ts`**, then recompile. The shipped `main.js` already works, so the site
> runs immediately with no build step.

---

## 2. Run Locally

Serve the folder over HTTP (relative asset paths and `localStorage` behave best this way).

```bash
cd shopora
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
| Store Designs | `http://localhost:5500/projects.html` |
| Bulk Enquiry | `http://localhost:5500/enquiry.html` |

---

## 3. Compiling TypeScript

```bash
npm install -g typescript   # once
cd shopora
tsc                         # compile once
tsc --watch                 # recompile on save
```

`tsconfig.json` compiles `assets/ts/main.ts` → `assets/js/main.js` (target ES2019, no bundler).

One-off without the config file:

```bash
tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js --lib ES2019,DOM
```

---

## 4. What Actually Works (frontend)

Everything below is real, working client-side behaviour:

| Feature | Where | Notes |
|---|---|---|
| **Product catalogue** | `PRODUCTS` array in `main.ts` | 28 demo products across 6 categories |
| **Product search** | Header search icon / `Ctrl`+`K` | Live filtering across name, category and description |
| **Category filters** | Trending section + category tiles | Chips filter the grid instantly |
| **Sorting** | Trending section dropdown | Popularity, price ↑/↓, rating, discount |
| **Product detail modal** | Any product card | Gallery thumbs, colour swatches, size options |
| **Add to cart** | Card, modal | Fly-to-cart animation + toast |
| **Cart drawer** | Header bag icon | Quantity steppers, remove, live totals |
| **Cart totals** | Cart drawer | Subtotal + delivery + total, free-shipping progress bar |
| **Wishlist** | Heart on any product | Separate drawer, "move to cart" |
| **Header badges** | Cart / wishlist icons | Live counts with pop animation |
| **Persistence** | `localStorage` | Cart and wishlist survive reloads |
| **Checkout demo** | Cart → Proceed to Checkout | 3 steps: delivery → payment → confirmation |
| **Order confirmation** | Checkout step 3 | Generates a demo order number, clears the cart |
| **Countdown timer** | Offers section | Persisted deadline in `localStorage` |
| **Newsletter** | Home | Email validation + toast |
| **Bulk enquiry form** | `enquiry.html` | Full validation, success/error states |
| **Store design filters** | `projects.html` | Category filtering + detail modals |

### Storage keys

| Key | Contents |
|---|---|
| `shopora_cart_v1` | `[{ id, qty, size, color }]` |
| `shopora_wish_v1` | `["p01", "p07", …]` |
| `shopora_offer_deadline_v1` | Unix timestamp for the demo countdown |

Clear them from DevTools → Application → Local Storage to reset the demo.

---

## 5. ⚠️ What Requires A Backend

**This is a frontend demonstration. The following are NOT implemented and cannot be without a server:**

- ❌ **Real payments** — no gateway is integrated. The payment step is a UI mock; no card data is collected or transmitted.
- ❌ **Order storage** — orders are not saved anywhere. The confirmation screen is generated in the browser and disappears on reload.
- ❌ **Authentication** — there are no accounts, logins or sessions. Anyone can use the cart.
- ❌ **Delivery integration** — no courier API, no tracking, no shipping-rate calculation beyond a flat demo rule.
- ❌ **Inventory** — stock levels are static demo data; nothing decrements.
- ❌ **Email** — the newsletter and enquiry forms do not send anything.

### What a production build needs

| Concern | Typical solution |
|---|---|
| Payments | Razorpay / Stripe / PayU — **always verify server-side** |
| Orders & inventory | Postgres / D1 / Firebase + a REST or GraphQL API |
| Auth | Auth0, Clerk, Supabase Auth, or your own JWT flow |
| Delivery | Shiprocket, Delhivery, EasyPost |
| Email | Resend, SendGrid, Postmark |
| Product data | A CMS or PIM instead of the hard-coded array |

---

## 6. Connecting The Enquiry Form

The form validates fully in the browser, then logs the payload to the console (demo mode).

**Step 1 — add an endpoint.** In `assets/ts/main.ts`, inside `initEnquiryForm()`, replace the
`console.info(...)` + `setTimeout` block with a real request:

```ts
const res = await fetch("https://your-domain.com/api/enquiry", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});
if (!res.ok) throw new Error(`Request failed: ${res.status}`);
```

Recompile with `tsc`.

**Step 2 — the payload:**

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@company.com",
  "mobile": "+91 98765 43210",
  "company": "Northwind Retail",
  "category": "Fashion",
  "quantity": "250",
  "budget": "₹1,00,000 – ₹5,00,000",
  "message": "Need 250 linen shirts for a corporate gifting order.",
  "submittedAt": "2026-12-04T10:22:31.004Z"
}
```

**Step 3 — pick a backend.** A Cloudflare Worker is the shortest path:

```js
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const data = await request.json();
    if (!data.name || !data.email || !data.company) {
      return Response.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }
    // await env.DB.prepare("INSERT INTO enquiries (...) VALUES (...)").bind(...).run();
    // await fetch("https://api.resend.com/emails", { ... });
    return Response.json({ ok: true });
  },
};
```

Formspree / Getform / Basin also work with zero server code — just paste their endpoint URL.

---

## 7. Customising

### Colours & type

Everything is driven by CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --ink: #12100e;        /* primary text */
  --bg: #faf8f5;         /* page background */
  --surface: #ffffff;    /* cards */
  --surface-2: #f3efe9;  /* tinted sections */
  --line: #e7e1d8;       /* borders */
  --muted: #6e6862;      /* secondary text */
  --accent: #ff5a3c;     /* CTAs, sale badges */
  --gold: #b08d57;
  --green: #1e7a4e;

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;
}
```

Change these and the whole site re-themes.

### Products

All products live in the `PRODUCTS` array in `assets/ts/main.ts`:

```ts
{
  id: "p01",                       // unique — used as the cart/wishlist key
  name: "Oversized Cotton Crew Tee",
  category: "fashion",             // fashion | electronics | accessories | home | beauty | footwear
  price: 1299,
  oldPrice: 2199,                  // drives the discount % badge
  rating: 4.6,
  reviews: 214,
  image: "https://…",              // grid image
  gallery: ["https://…", "…"],     // modal gallery
  badge: "sale",                   // sale | new | best | undefined
  desc: "…",
  colors: ["#12100e", "#e8e2d8"],
  sizes: ["S", "M", "L", "XL"],    // omit for one-size products
  featured: true,                  // shows in "This Week's Picks"
  isNew: true,                     // shows in New Arrivals carousel
  sold: 1240                      // used by the "Popularity" sort
}
```

Add or remove entries and every grid, filter, search result and carousel updates automatically.

### Business details

Phone, email, address and support hours appear in the header drawer and footer of each page —
update them in all four HTML files. The enquiry payload field names are in `initEnquiryForm()`.

### Demo content to replace before launch

| Location | What |
|---|---|
| `main.ts` → `PRODUCTS` | All 28 demo products, prices and images |
| `index.html` → Testimonials | Names, quotes, ratings, photos |
| `index.html` → Offers | Campaign copy and discount claims |
| `projects.html` | All six store concepts (demo portfolio items) |
| `about.html` → Business info | Company name, GSTIN, address |
| All pages → Footer | Address, phone, email, social URLs |

---

## 8. Animations

- **Hero** — staggered line reveal, slow background zoom, floating cards, pulsing discount badge
- **Product cards** — image zoom on hover, quick-action slide-up, wishlist heart fill
- **Add to cart** — flying dot animation from button to cart icon, badge pop, toast
- **Filters** — instant grid re-render with fade transitions
- **Scroll reveals** — Intersection Observer, fade-up / left / right / zoom, staggered children
- **Carousels** — offers, new arrivals, testimonials (auto-slide, arrows, dots, touch swipe)
- **Countdown** — live ticking timer, persisted deadline
- **Marquee** — infinite announcement bar, pauses on hover
- **Reduced motion** — `prefers-reduced-motion` disables every animation and reveals all content

---

## 9. Responsive Design

Tested at **320 / 375 / 425 / 768 / 1024 / 1440 / 1920 px**

| Breakpoint | Behaviour |
|---|---|
| ≥1200px | 4-column product grid, 6-column categories, full nav |
| 992–1199px | 3-column grid, 3-column categories |
| 768–991px | Hamburger nav, 2-column grid, stacked hero, hidden carousel arrows (swipe) |
| 576–767px | 2-column grid, scrollable filter chips, stacked CTAs |
| <576px | Single-column grid, 2-column categories, full-width buttons |

No horizontal overflow at any width — fluid type via `clamp()`, `overflow-x: hidden` on `body`,
and `minmax(0, 1fr)` grid tracks.

---

## 10. SEO & Performance

- Unique `<title>` and meta description per page
- Open Graph + Twitter card metadata, canonical URLs
- `OnlineStore` JSON-LD on the home page
- Semantic HTML5 landmarks, one `<h1>` per page
- Descriptive `alt` text on every image
- `loading="lazy"` on below-the-fold images, explicit `width`/`height` to prevent layout shift
- `preconnect` to Google Fonts
- Separate cacheable CSS/JS, scripts at end of `<body>`
- Accessible: ARIA labels on icon buttons, `aria-pressed` on filters, visible focus rings,
  keyboard-operable modals and drawers (Bootstrap handles focus trapping)

---

## 11. Browser Support

Chrome / Edge 90+, Firefox 88+, Safari 14+, Samsung Internet 14+.

Uses `IntersectionObserver`, CSS custom properties, `clamp()`, CSS Grid, `Element.animate()`
and `localStorage`. The fly-to-cart animation degrades silently where `Element.animate` is absent.

---

## 12. Deployment

Static site — upload the whole `shopora` folder anywhere.

**Cloudflare Pages**
```bash
npx wrangler pages deploy . --project-name shopora
```

**Netlify / Vercel** — drag the folder in, or connect the repo with build command *none*
and publish directory `.`.

**Traditional hosting** — FTP/SFTP to `public_html/`.

---

## 13. Pre-Launch Checklist

- [ ] Replace all 28 demo products with real inventory, prices and photography
- [ ] Replace demo testimonials and offer copy
- [ ] Update phone, email, address and social links on all four pages
- [ ] Connect the enquiry form to a real endpoint and test end-to-end
- [ ] Integrate a payment gateway (server-side verification required)
- [ ] Add order storage, inventory and delivery integration
- [ ] Add authentication if accounts are needed
- [ ] Replace `https://www.shopora.com` in canonical tags, OG tags, `robots.txt`, `sitemap.xml`
- [ ] Add real `favicon.ico` / `apple-touch-icon.png`
- [ ] Write Privacy Policy, Terms, Shipping and Returns pages (currently placeholder links)
- [ ] Run Lighthouse and verify Performance / Accessibility / SEO
- [ ] Test the cart on a real mobile device

---

## 14. Credits

- **Bootstrap 5.3** & **Bootstrap Icons 1.11** — CDN
- **Google Fonts** — Playfair Display, Inter
- **Photography** — [Unsplash](https://unsplash.com) (free under the Unsplash License)

---

© Shopora — demo storefront. No real orders, payments or deliveries are processed.
