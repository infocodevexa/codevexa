# SmileCare Dental Clinic — Premium Website

> **Your Smile, Our Priority.**

A complete, multi-page dental clinic website built with **HTML5, CSS3, Bootstrap 5, TypeScript, Bootstrap Icons and Google Fonts** — no frameworks, no jQuery, no build tooling required to run it.

Built as a portfolio showcase for **Codevexa Technologies**.

---

## ✨ What's included

| Page | Contents |
|---|---|
| `index.html` | Hero, animated statistics, About, 6 featured treatments, doctor carousel, Why Choose (6 cards), gallery grid + lightbox, appointment form, testimonial carousel, before/after sliders, FAQ accordion, contact section |
| `about.html` | Story, mission / vision / commitment pillars, statistics, standards, **clinic gallery carousel**, CTA |
| `treatments.html` | All 12 treatments with **category filtering**, plus three in-depth treatment detail blocks (overview, benefits, process steps, CTA) |
| `doctors.html` | Six specialist profiles with experience badges, qualifications and booking actions |
| `appointment.html` | Full booking form with validation + simulated submission, "what to expect" steps, booking FAQ |
| `contact.html` | Contact cards, WhatsApp button, Google Maps embed, validated message form, directions |

---

## 🎨 Design system

```css
--sc-primary:   #087E8B;   /* teal          */
--sc-secondary: #0B3C5D;   /* deep navy     */
--sc-accent:    #40C4D7;   /* light cyan    */
--sc-bg:        #F5FAFC;   /* pale blue     */
--sc-text:      #183344;
--sc-muted:     #647987;
--sc-success:   #20A779;
```

- **Headings:** Poppins · **Body:** Inter
- All custom classes are prefixed `sc-` to avoid collisions with Bootstrap utilities
- Soft gradients, subtle shadows, rounded corners and generous spacing throughout

---

## 📁 Project structure

```
dental-clinic-website/
│
├── index.html
├── about.html
├── treatments.html
├── doctors.html
├── appointment.html
├── contact.html
│
├── assets/
│   ├── css/
│   │   └── style.css        # All custom styles (sc- prefixed)
│   │
│   ├── ts/
│   │   └── main.ts          # TypeScript source (strictly typed)
│   │
│   ├── js/
│   │   └── main.js          # Compiled output — loaded by every page
│   │
│   └── images/              # (optional) local assets
│
├── tsconfig.json
└── README.md
```

---

## 🚀 Run locally

No build step is required — `assets/js/main.js` is already compiled and committed.

```bash
# Option A — Python
python3 -m http.server 5173

# Option B — Node
npx serve .
```

Then open <http://localhost:5173>. Serving over HTTP (rather than `file://`) ensures the Google Maps embed and web fonts load correctly.

---

## 🔧 Recompiling TypeScript

Edit `assets/ts/main.ts`, then:

```bash
npx tsc
```

`tsconfig.json` emits `assets/ts/main.ts` → `assets/js/main.js` using `"module": "none"` + `"outFile"`, producing a single classic script that every page loads with a plain `<script src>` tag. **No TypeScript is written inside HTML.**

---

## 🧠 TypeScript architecture

`main.ts` is organised into clearly separated modules:

1. **Constants & types** — regexes, fallback SVG, interfaces
2. **Utilities** — typed `qs` / `qsa`, `showToast`, `todayISO`
3. **Image fallbacks** — every `<img>` degrades to a branded SVG placeholder instead of a broken icon
4. **Header** — sticky state, mobile drawer, Escape / backdrop / resize handling
5. **Scroll reveal** — IntersectionObserver on `.sc-reveal`
6. **Counters** — eased `requestAnimationFrame` count-up with `toLocaleString`
7. **`SmileCarousel`** — reusable class: autoplay, dots, arrows, pointer swipe, keyboard arrows, pause on hover/focus, responsive `data-per-view="3,2,1"`
8. **Lightbox** — click, keyboard and prev/next navigation
9. **Compare slider** — `clip-path` driven by a native range input (accessible + touch friendly)
10. **Appointment form** — full validation, loading state, simulated submission
11. **Contact form** — validation and demo confirmation
12. **Treatment filtering** — category pills
13. **Back to top**, **footer year**, **boot**

---

## ✅ Functional checklist

- Responsive mobile navigation with backdrop, Escape key and auto-close on link click
- Smooth anchor navigation with `scroll-padding-top` for the fixed header
- Appointment form: required fields, mobile-number length, email format, treatment/doctor selection, past-date prevention, inline errors, loading spinner, success panel
- Contact form validation with inline errors
- Doctor carousel, testimonial carousel and gallery carousel — all with swipe, dots, arrows and autoplay
- Gallery lightbox with prev/next and keyboard support
- Before/after comparison sliders
- Bootstrap FAQ accordions
- Animated statistics counters
- Scroll reveal animations
- Back-to-top button
- WhatsApp link using a demo number (`+91 98765 43210`)

---

## ♿ Accessibility & performance

- Semantic landmarks and a skip link
- `aria-label`, `aria-expanded`, `aria-controls`, `aria-live` on interactive controls
- Visible `:focus-visible` outlines
- Descriptive `alt` text on every image; `loading="lazy"` below the fold
- `prefers-reduced-motion` disables all animation and reveals content immediately
- Animations use only `transform` / `opacity` — no layout thrash
- `overflow-x: clip` guards on every major section — no horizontal scroll at any width

---

## 📱 Tested breakpoints

`320px` · `375px` · `425px` · `768px` · `1024px` · `1366px` · `1920px`

---

## ⚠️ Demo content disclaimer

This is a **demonstration project**. Before publishing:

- Replace all clinic details (address, phone, email, hours) with verified information
- Replace the statistics with audited clinic data
- Replace doctor names, qualifications and experience with real staff records
- Replace testimonials with genuine, consented patient reviews
- Replace before/after imagery with properly licensed, consented patient photographs — the current images are illustrative stock and are **not** real treatment results
- Connect the appointment and contact forms to a backend API and database. **No appointment is confirmed by this frontend** — submissions are simulated in the browser
- Update the `Dentist` JSON-LD structured data with verified business details

Photography courtesy of [Unsplash](https://unsplash.com). Verify licensing before commercial use.

---

## 📄 License

Free to use for portfolio and demonstration purposes.
