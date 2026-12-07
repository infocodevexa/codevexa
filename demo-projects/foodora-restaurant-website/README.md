# FOODORA — Premium Restaurant Website

> **Fresh Flavours. Unforgettable Moments.**

A complete, production-quality restaurant website built with **HTML5, CSS3, Bootstrap 5, GSAP, TypeScript, Bootstrap Icons and Google Fonts** — no frameworks, no jQuery, no build tooling required to run it.

Built as a portfolio showcase for **Codevexa Technologies**.

---

## ✨ Highlights

| Area | What's included |
|---|---|
| **Branding** | Warm cream and amber palette (`#D97706`, `#30251D`, `#FFF5E8`, `#EDAA4B`), Poppins typography, food-editorial layout |
| **Navigation** | Transparent → solid sticky header, animated underline links, scroll-spy active state, slide-in mobile menu, search panel, cart badge |
| **Hero** | Four full-screen GSAP panels, seamless looping, wheel/touch/keyboard controls, scroll-aware autoplay, reduced-motion support |
| **Offers** | Custom TypeScript carousel — autoplay, dots, arrows, swipe, responsive slide count, pause on hover |
| **Categories** | Six interactive cards that filter the menu and scroll to it |
| **Menu** | 13 dishes, 8 filter pills, in-menu search, 5 sort modes, veg/non-veg indicators, wishlist, add-to-cart |
| **Cart** | Offcanvas panel, quantity +/−, remove, subtotal, delivery fee logic, total, `localStorage` persistence, toast feedback |
| **Chef's Special** | Split layout with floating price badge and scroll-reveal |
| **About** | Story + 4 promises + animated counters (IntersectionObserver) |
| **Gallery** | Editorial 4×2 grid, hover zoom, overlay, custom lightbox with prev/next and keyboard support |
| **Testimonials** | Bootstrap carousel, autoplay, pause on hover, pause when tab hidden |
| **Chefs** | Four profile cards with hover-reveal social icons |
| **Reservation** | Full client-side validation (name, email, phone, guests, date, time) with inline errors |
| **Contact** | Contact cards, Google Maps embed, validated message form |
| **Newsletter** | Email validation + success toast |
| **Footer** | Four columns, socials, legal links, back-to-top button |

---

## 📁 Project structure

```
foodora-restaurant/
│
├── index.html
│
├── assets/
│   ├── css/
│   │   └── style.css        # All custom styles (foodora- prefixed)
│   │
│   ├── ts/
│   │   ├── main.ts          # Main site interactions (strongly typed)
│   │   └── foodora-panels.ts # GSAP infinite panel carousel
│   │
│   ├── js/
│   │   └── main.js          # Compiled output — loaded by index.html
│   │
│   └── images/              # (optional) local image assets
│
├── tsconfig.json
└── README.md
```

---

## 🚀 Run locally

No build step is needed — `assets/js/main.js` is already compiled and committed.

1. Open the folder in your editor.
2. Serve it with any static server (recommended over `file://` so the Google Maps embed and fonts load correctly):

```bash
# Option A — Python
python3 -m http.server 5173

# Option B — Node
npx serve .
```

3. Visit <http://localhost:5173>.

---

## 🔧 Recompiling TypeScript

Edit a TypeScript source file in `assets/ts/`, then compile:

```bash
npx tsc
```

`tsconfig.json` is configured to emit `assets/js/main.js` directly from `assets/ts/main.ts`:

```json
{
  "compilerOptions": {
    "target": "ES2019",
    "module": "none",
    "lib": ["DOM", "ES2019"],
    "outFile": "assets/js/main.js",
    "strict": true,
    "noImplicitAny": true,
    "removeComments": false
  },
  "include": ["assets/ts/**/*.ts"]
}
```

> `"module": "none"` + `"outFile"` keeps the output as a single classic script, which is exactly what `index.html` loads.

The featured panels use GSAP 3.12.5 with its Observer and ScrollTrigger plugins, loaded from jsDelivr in `index.html`.

---

## 🎨 Design tokens

Defined once in `:root` inside `style.css`:

```css
--foodora-primary:   #D97706;   /* warm amber     */
--foodora-secondary: #30251D;   /* deep brown     */
--foodora-bg:        #FFF5E8;   /* warm cream     */
--foodora-text:      #40352D;
--foodora-muted:     #817365;
--foodora-accent:    #EDAA4B;   /* golden accent  */
```

All custom classes are prefixed with `foodora-` to avoid collisions with Bootstrap utilities.

---

## 🧠 TypeScript architecture

The TypeScript code is organised into clearly separated modules:

1. **Types & data** — `FoodItem`, `CartLine`, `MenuState`, the `FOOD_ITEMS` catalogue
2. **Utilities** — typed `qs` / `qsa`, `formatPrice`, `showToast`, `scrollToSection`
3. **`FoodoraPanels`** — GSAP loop, Observer input, ScrollTrigger autoplay, keyboard and parallax (`foodora-panels.ts`)
4. **Header** — sticky state, mobile nav, search panel
5. **Scroll spy** — IntersectionObserver-driven active link
6. **Reveal** — `.foodora-reveal` → `.is-visible`
7. **Counters** — eased `requestAnimationFrame` count-up
8. **`FoodoraCarousel`** — reusable class (autoplay, dots, swipe, responsive)
9. **Menu** — filter / search / sort / render
10. **Cart** — add, quantity, remove, totals, persistence
11. **Wishlist** — Set-based toggle with icon swap
12. **Lightbox** — keyboard + click navigation
13. **Forms** — reservation, contact, newsletter validation
14. **Back to top**, **Bootstrap carousel visibility**, **boot**

Everything is strongly typed — no `any` in application code.

---

## ♿ Accessibility & performance

- Semantic landmarks (`header`, `main`, `section`, `footer`, `nav`)
- `aria-label`, `aria-expanded`, `aria-pressed`, `aria-live` on interactive controls
- Visible `:focus-visible` outlines
- Images use meaningful `alt` text or empty alt text when decorative; below-the-fold images use `loading="lazy"`
- `prefers-reduced-motion` disables all animation and reveals content immediately
- Animations use only `transform` and `opacity` (no layout thrash)
- No horizontal overflow at any breakpoint

---

## 📱 Tested breakpoints

`320px` · `375px` · `425px` · `768px` · `1024px` · `1440px` · `1920px`

---

## 📝 Demo disclaimer

The reservation, contact and newsletter forms validate input and show a **frontend-only** confirmation. Nothing is stored or transmitted, and checkout is not connected to a payment provider.

---

## 📄 License

Free to use for portfolio and demonstration purposes.

Photography courtesy of [Unsplash](https://unsplash.com).
