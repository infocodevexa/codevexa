# FreshCart — Premium Grocery Delivery Website

> **Fresh Groceries. Fast Delivery. Everyday Happiness.**

A complete, multi-page grocery e-commerce front end built with **HTML5, CSS3, Bootstrap 5, TypeScript, Bootstrap Icons and Google Fonts** — no frameworks, no jQuery, no build tooling required to run it.

Built as a portfolio showcase for **Codevexa Technologies**.

---

## ✨ What's included

| Page | Contents |
|---|---|
| `index.html` | Hero, promotional carousel, category grid, featured products, deals carousel with live countdown, why-shop, testimonials carousel, brand marquee, newsletter, support strip |
| `categories.html` | All 12 categories + popular products |
| `products.html` | Full listing with category / brand / price / rating / discount / availability filters, 6 sort modes, mobile offcanvas filter panel |
| `product-details.html` | Image gallery with zoom, pack-size selection, PIN availability checker, tabbed description / specs / reviews, related products |
| `cart.html` | Line items with quantity steppers, order summary, coupon engine, free-delivery progress bar |
| `checkout.html` | 4-step flow — address book, delivery slot, payment method, review — plus demo order confirmation |
| `wishlist.html` | Saved products with move-to-cart and remove |
| `orders.html` | Demo order history with tracking links |
| `order-tracking.html` | Horizontal (desktop) / vertical (mobile) progress timeline, delivery partner card, simulated route map |
| `contact.html` | Support cards, WhatsApp, Google Maps embed, validated contact form, FAQ accordion |

---

## 🎨 Design system

```css
--fc-primary:   #159447;   /* FreshCart green */
--fc-primary-dark: #087238;
--fc-primary-soft: #EAF7EE;
--fc-accent:    #FFD54F;   /* accent yellow   */
--fc-bg:        #F7FAF7;
--fc-text:      #182B21;
--fc-muted:     #718078;
--fc-border:    #E5ECE7;
--fc-red:       #E84B4B;   /* discount red    */
```

- **Headings:** Poppins · **Body:** Inter
- Every custom class is prefixed `fc-` to avoid collisions with Bootstrap utilities
- Two stylesheets: `style.css` (components) and `responsive.css` (all media queries)

---

## 📁 Project structure

```
freshcart-grocery/
│
├── index.html
├── categories.html
├── products.html
├── product-details.html
├── cart.html
├── checkout.html
├── wishlist.html
├── orders.html
├── order-tracking.html
├── contact.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   │
│   ├── ts/
│   │   ├── products.ts      # types, catalogue, coupons, shared utils
│   │   ├── cart.ts          # cart state, totals, coupons, cart page
│   │   ├── wishlist.ts      # wishlist state + page
│   │   ├── checkout.ts      # address book, slots, payment, orders
│   │   ├── tracking.ts      # order tracking + simulation
│   │   └── main.ts          # nav, search, carousels, listing, PDP, boot
│   │
│   ├── js/
│   │   └── app.js           # compiled bundle (loaded by every page)
│   │
│   └── images/
│
├── tsconfig.json
└── README.md
```

### Why a single JS bundle?

`tsconfig.json` uses `"module": "none"` with `"outFile"`, which concatenates the six
TypeScript modules into one classic script in a **fixed, dependency-safe order**
(declared via the `files` array). Every page loads one `<script src="assets/js/app.js">`.

This avoids two classic pitfalls of multi-file `module: none` projects: global
`const` collisions between separately-loaded scripts, and load-order bugs where
`cart.js` runs before `products.js`. All TypeScript lives in `assets/ts/` — **none
is written inside HTML**.

---

## 🚀 Run locally

No build step is required — `assets/js/app.js` is already compiled and committed.

```bash
# Option A — Python
python3 -m http.server 5173

# Option B — Node
npx serve .
```

Then open <http://localhost:5173>. Serving over HTTP (rather than `file://`) ensures
the Google Maps embed and web fonts load correctly.

---

## 🔧 Recompiling TypeScript

Edit any file in `assets/ts/`, then:

```bash
npx tsc
```

---

## 🧠 TypeScript architecture

**Typed interfaces** — `Product`, `Category`, `CartItem`, `Coupon`,
`CustomerAddress`, `Order`, `DeliveryStatus`, `WishlistItem`, `CartTotals`,
`DeliverySlot`, `PaymentMethod`.

**Requested functions, all implemented:**

`initializeNavigation()` · `initializeSearch()` · `filterProducts()` ·
`sortProducts()` · `renderProducts()` · `addToCart()` · `updateCartQuantity()` ·
`removeFromCart()` · `calculateCartTotal()` · `applyCoupon()` · `removeCoupon()` ·
`toggleWishlist()` · `renderWishlist()` · `initializeCheckout()` ·
`validateCheckout()` · `placeDemoOrder()` · `renderOrderTracking()` ·
`initializeCarousels()` · `initializeScrollAnimations()` · `initializeCounters()` ·
`initializeNewsletter()` · `initializeBackToTop()`

**localStorage keys** (all versioned and namespaced):

| Key | Stores |
|---|---|
| `freshcart.cart.v1` | Cart lines |
| `freshcart.wishlist.v1` | Saved products |
| `freshcart.coupon.v1` | Applied coupon |
| `freshcart.addresses.v1` | Saved demo addresses |
| `freshcart.orders.v1` | Demo orders |

Every read/write is wrapped in `try/catch`, so private-browsing mode degrades to
in-memory state rather than throwing.

---

## 🎟️ Demo coupons

| Code | Discount | Minimum order |
|---|---|---|
| `FRESH10` | 10% off (max ₹150) | ₹299 |
| `SAVE50` | ₹50 off | ₹399 |
| `WELCOME15` | 15% off (max ₹250) | ₹599 |

Delivery is **₹49**, free on orders of **₹499+**.

---

## ✅ Functional checklist

- Sticky header, category dropdown, live search suggestions, search results page
- Cart count and wishlist count update everywhere, with a bump animation
- Add / increment / decrement / remove / clear cart, persisted across reloads
- Coupon validation with minimum-order checks and inline errors
- Product filtering (6 dimensions) and 6 sort modes, mobile offcanvas filters
- Product detail gallery, zoom, pack sizes, PIN check, tabs, related products
- 4-step checkout with per-step validation, address book, slots, payment
- Demo order placement → unique reference → confirmation screen
- Order history and tracking timeline with simulated progress
- Newsletter validation, contact form validation, back-to-top, toasts

---

## ♿ Accessibility & performance

- Semantic landmarks, skip link, `aria-label` / `aria-expanded` / `aria-live`
- Visible `:focus-visible` outlines; keyboard arrow support in carousels
- Descriptive `alt` text; `loading="lazy"` below the fold; explicit `width`/`height`
- `prefers-reduced-motion` disables animation and reveals content immediately
- Animations use only `transform` / `opacity`; `overflow-x: clip` guards every section
- Image fallbacks: any failed remote URL swaps to a branded inline SVG

---

## 📱 Tested breakpoints

`320px` · `375px` · `425px` · `576px` · `768px` · `1024px` · `1366px` · `1920px`

---

## ⚠️ Demo disclaimer

This is a **demonstration project**. Before publishing:

- Replace all contact details, address and hours with verified information
- Replace brand names and marquee artwork with authorised logos
- Replace product photography with licensed images you have rights to use
- Connect the cart, checkout and contact forms to a secure backend
- Integrate a real payment gateway — **this front end never collects card numbers, CVV or banking credentials**, and payment selection is simulated only
- Treat orders as demo records only: nothing is charged, dispatched or tracked via GPS

Photography courtesy of [Unsplash](https://unsplash.com). Verify licensing before commercial use.

---

## 📄 License

Free to use for portfolio and demonstration purposes.
