# ESTATELY — Premium Real Estate Platform

> **Discover Spaces. Experience Better Living.**

A complete, multi-page luxury real estate front end built with **HTML5, CSS3, Bootstrap 5, TypeScript, Bootstrap Icons, Google Fonts, GSAP + ScrollTrigger, Three.js and Leaflet** — no Angular, React, Vue, Next.js or jQuery.

---

## 1. Quick start

```bash
# Option A — open directly
open index.html

# Option B — serve locally (recommended)
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080`. Map tiles require an internet connection.

### Map tiles

Maps use OpenStreetMap Germany tiles with OpenStreetMap data. No API key is required.

### Rebuilding the TypeScript

Sources live in `assets/ts/` and compile to `assets/js/`. Pre-compiled JavaScript is committed so the site runs out of the box.

```bash
npm install -g typescript
tsc -p tsconfig.json          # compile
tsc -p tsconfig.json --watch  # watch mode
```

---

## 2. Project structure

```
estately-real-estate/
├── index.html               Cinematic hero, categories, featured, projects, map, agents, testimonials, journal, FAQ
├── about.html               Brand story and operating principles
├── properties.html          Full listing with sidebar filters, grid/list, pagination
├── property-details.html    Gallery, specs, amenities, agent panel, enquiry, neighbourhood, similar
├── buy.html                 Sale listings (preset filter)
├── rent.html                Rental listings (preset filter)
├── commercial.html          Office & retail (preset filter)
├── projects.html            New developments with status tabs
├── agents.html              Advisory desk grid
├── agent-details.html       Advisor profile + their mandates
├── compare.html             Side-by-side comparison table
├── wishlist.html            Saved properties
├── virtual-tour.html        Three.js 3D concept model + room walkthrough
├── sell-property.html       Seller form with drag-and-drop upload
├── emi-calculator.html      Home loan EMI calculator
├── blog.html                Journal index with category tabs
├── blog-details.html        Article page with related reading
├── contact.html             Contact details, form, map, 10-question FAQ
│
├── assets/
│   ├── css/
│   │   ├── main.css         Tokens, reset, typography, header, footer
│   │   ├── components.css   Cards, tiles, forms, chips, accordion, tables
│   │   ├── animations.css   Keyframes, reveals, cursor, loader, marquee
│   │   ├── pages.css        Hero, listing, details, tour, map, EMI, contact
│   │   └── responsive.css   Breakpoints 320 → 1920
│   ├── ts/                  16 TypeScript modules (see below)
│   ├── js/                  Compiled JavaScript
│   └── images/placeholder.svg
│
├── tsconfig.json
└── README.md
```

### TypeScript modules

| File | Responsibility |
|---|---|
| `property-data.ts` | Types + demo dataset (properties, agents, projects, articles, testimonials) |
| `main.ts` | Storage layer, wishlist/compare engine, card rendering, toasts, chrome |
| `navigation.ts` | Injects header, mobile drawer, bottom nav, footer, search overlay |
| `animations.ts` | GSAP timelines, ScrollTrigger reveals, parallax, tilt, magnetic, cursor |
| `property-listing.ts` | Results grid, grid/list toggle, pagination, load-more, skeletons |
| `property-filters.ts` | Filter state, sidebar/offcanvas UI, chips, sorting |
| `property-details.ts` | Property presentation page renderer |
| `property-gallery.ts` | Full-screen lightbox with thumbnails and swipe |
| `virtual-tour.ts` | Three.js 3D room model + room-by-room walkthrough |
| `property-map.ts` | Leaflet map with OpenStreetMap tiles, price markers and filters |
| `wishlist.ts` | Saved properties page |
| `compare.ts` | Comparison table with difference highlighting |
| `emi-calculator.ts` | EMI maths and principal/interest split |
| `enquiry.ts` | Form validation, simulated submit, drag-and-drop upload |
| `carousel.ts` | Generic scroll-snap carousel |
| `home.ts` | Homepage sections, projects/agents/blog grids, hero search |
| `contact.ts` | Contact page map |

---

## 3. Design system

| Token | Value |
|---|---|
| Primary ink | `#1B2522` |
| Secondary | `#283B34` |
| Accent gold | `#C7A66A` |
| Light gold | `#E7D7B7` |
| Background | `#F7F7F4` |
| Text primary | `#202723` |
| Text secondary | `#777F79` |
| Border | `#E5E7E2` |

Typography: **Playfair Display** (headings), **Manrope** (body), **DM Sans** (UI labels and buttons). All tokens are CSS custom properties in `main.css`.

---

## 4. Features

### Discovery
- 12 properties across 6 cities, 8 property types, sale and rent.
- Hero search panel (Buy/Rent tabs, location, type, price, bedrooms).
- Full-text search overlay with recent searches and live suggestions.
- Listing page with 10 filter groups, 5 sort modes, active-filter chips, grid/list toggle, pagination and load-more.
- Property discovery map with price markers, type filters and rich popups.

### Property presentation
- Five-image gallery with a full-screen lightbox (keyboard, swipe, thumbnails).
- Spec grid, amenities, property information table, neighbourhood distances.
- Agent panel with direct call/email/WhatsApp and a validated viewing-request form.
- Similar-properties carousel.

### Comparison & shortlist
- Save to shortlist (heart) and compare (up to 3) — both persisted in `localStorage`.
- Comparison table highlights every row that differs.
- Live counters in the header and mobile bottom navigation.

### Virtual tour
- A **procedurally generated Three.js 3D concept model** — drag to orbit, scroll to zoom, four switchable rooms.
- A room-by-room walkthrough with photographs.
- Clearly labelled as a demo: it is **not** a 360° photographic capture of a real property.

### Tools
- EMI calculator with live principal/interest split.
- Seller form with drag-and-drop image preview.
- Contact form, newsletter and enquiry forms with inline validation.

### Motion
GSAP entrance timeline with character-level hero reveal, ScrollTrigger section reveals, clip-path image masks, parallax, 3D tilt, magnetic buttons, a desktop-only custom cursor and hero spotlight. Everything degrades to CSS/IntersectionObserver when GSAP is unavailable and is disabled under `prefers-reduced-motion`.

---

## 5. Responsive behaviour

| Range | Layout |
|---|---|
| 320–375 | Compact mobile header, single-column cards, stacked hero search |
| 376–575 | Mobile header + fixed bottom nav, offcanvas filters |
| 576–767 | Two-column compact grids, stacked forms |
| 768–991 | Tablet: 2-column property grid, drawer navigation, vertical timeline |
| 992–1199 | Laptop: compact nav, 3-column grid, reduced animation |
| 1200+ | Full desktop: mega menu, sidebar filters, 3-column cards, mouse effects |

The mobile experience is a separate layout — fixed header, slide-in drawer with scroll lock, five-item bottom navigation with safe-area insets, and offcanvas filters with a sticky apply button.

---

## 6. Accessibility & SEO

- Semantic landmarks and a single `<h1>` per page.
- Unique titles, meta descriptions and Open Graph tags on every page.
- Descriptive `alt` text; `loading="lazy"` below the fold.
- Visible focus rings, `aria-label`s on icon-only controls, `aria-expanded` on accordions and the menu toggle.
- Keyboard-operable carousels, gallery and radio-style option cards.
- `prefers-reduced-motion` support throughout.

---

## 7. Demo data & limitations

This is a **front-end demonstration**.

- All properties, prices, agents, projects, articles and testimonials are illustrative sample data — **not verified real listings**.
- Enquiries, viewings, property submissions and newsletter sign-ups are validated locally and **never transmitted**. No backend exists.
- Shortlist, comparison and recent searches persist in `localStorage` only.
- Maps use OpenStreetMap tiles; coordinates are approximate.
- The virtual tour is a generated 3D concept model, not a photographic 360° capture.
- Photography is loaded from Unsplash and Pexels-style providers; every `<img>` falls back to `assets/images/placeholder.svg` if a URL fails.

A production platform additionally needs: a listings database and CMS, authentication, a payment/booking flow, a CRM for enquiries, RERA-compliant project data, and a real 360° capture pipeline.

---

## 8. Testing checklist

1. Homepage hero animates; search panel submits to the listing page.
2. Search overlay opens with `Esc` to close; recent searches persist.
3. Filters update results, chips and counts together; reset clears everything.
4. Grid/list toggle and pagination both work.
5. Open a property → gallery lightbox, tabs, agent panel, enquiry validation.
6. Heart a property → counter increments → appears on the Saved page.
7. Compare three properties → table highlights differences.
8. EMI calculator updates EMI, interest and the split bar live.
9. Virtual tour orbits on drag and switches rooms.
10. Map markers open popups and filter by type.
11. Mobile: drawer opens with scroll lock, bottom nav marks the active item, no horizontal overflow.

---

*Built as a portfolio demonstration. Not affiliated with Sotheby's, Zillow or Realtor.com.*
