# CODEVEXA Technologies — Digital Solutions Website

A production-ready, fully responsive marketing website for a digital agency offering **Website Development**, **Android App Development**, **iOS App Development**, and **Digital Marketing**.

Built with **HTML5, CSS3, Bootstrap 5, and TypeScript** — no React, Vue, Angular, Next.js, or any other frontend framework.

---

## 1. Quick start

No frontend build step is required; the compiled JavaScript is included. GitHub Pages uses Jekyll to render the clean routes and the repository `baseurl`.

For a local preview from the project root, run:

```bash
bundle exec jekyll serve --baseurl=
```

`_config.yml` sets `/codevexa` for GitHub Pages, while local and Cloudflare deployments serve from the domain root. The empty base URL is therefore required for local asset links to resolve. If `bundle` is not recognized after installing Ruby, restart the terminal (or add `C:\Ruby34-x64\bin` to its `PATH`) and run the command again. Opening the source HTML files directly does not render their Jekyll front matter.

### GitHub Pages and clean URLs

The site uses Jekyll permalinks so pages are published without `.html`, for example `/codevexa/about/` and `/codevexa/projects/`. In the repository, open **Settings → Pages** and publish from the `main` branch and `/` folder. The repository prefix and Pages hostname are set in `_config.yml`; update them if you use a custom domain.

For Cloudflare **Workers Builds**, keep the build command unset and use `npx wrangler deploy` as the deploy command. `wrangler.jsonc` defines the Jekyll build that Wrangler runs before deployment and uploads the generated `_site` directory. Do not prefix the Jekyll command with `npx`; `bundle` is a Ruby command, not an npm executable. The empty base URL serves the site from the Worker domain root rather than the GitHub Pages `/codevexa` path. The `Gemfile` declares Jekyll for the build environment.

### Rebuilding the TypeScript

`assets/ts/main.ts` is the source of truth for all behaviour. `assets/js/main.js` is its compiled output.

```bash
npx --yes --package typescript@5.9.3 tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js
```

Or, if you prefer a project setup:

```bash
npm init -y
npm install --save-dev typescript@5.9.3
npx tsc --init          # set "target": "ES2019", "outFile": "assets/js/main.js"
npx tsc
```

> Edit `main.ts`, never `main.js` — the compiled file is overwritten on every build.

---

## 2. Project structure

```
digital-agency/
├── index.html              # Home — services, featured projects, pricing, and technology marquee
├── about.html              # Company profile — 10 sections
├── projects.html           # Fourteen demo projects with direct demo links
├── enquiry.html            # Contact details + validated enquiry form
├── privacy.html            # Privacy policy
├── terms.html              # Terms and conditions
├── demo-projects/           # Fifteen standalone website demos
│
├── assets/
│   ├── css/
│   │   └── style.css       # Complete design system (24 documented sections)
│   ├── ts/
│   │   └── main.ts         # TypeScript source (all interactivity)
│   ├── js/
│   │   └── main.js         # Compiled output — do not edit by hand
│   └── images/             # Local image assets (optional — see §7)
│
├── robots.txt              # Crawler guidance
├── sitemap.xml             # Sitemap template
└── README.md
```

---

## 3. Design system

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#635BFF` | Primary brand, links, icons |
| `--secondary` | `#17172E` | Headings, dark sections |
| `--accent` | `#00C2A8` | Checkmarks, success, highlights |
| `--bg` | `#F8F9FC` | Page background |
| `--white` | `#FFFFFF` | Cards, alternating sections |
| `--text` | `#20243A` | Body copy |
| `--muted` | `#747B91` | Secondary copy |

- **Typography:** Manrope (Google Fonts), weights 400–800, fluid `clamp()` sizing.
- **Radii:** 10 / 16 / 24 / 32 px + pill.
- **Shadows:** 5-step scale from `--shadow-xs` to `--shadow-lg`, plus a brand-tinted `--shadow-brand`.
- **Gradients:** `--grad-primary` (brand), `--grad-brand` (buttons), `--grad-dark` (dark sections).
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` used consistently for a premium feel.

All tokens live at the top of `style.css` under `:root` — change them there and the whole site follows.

---

## 4. Pages

### `index.html` — Home
1. Hero banner (two-column, floating tech cards, phone mockup, animated gradient glow)
2. Animated statistics counters
3. Four service cards
4. Why Choose Us (split layout, animated check icons)
5. Featured projects (six website demos and three 3D website demos, filterable by type)
6. Development process timeline (horizontal → vertical on mobile)
7. Pricing packages (Best / Professional / Advanced, all "Starting from")
8. Technology logo marquee (continuous scroll)
9. Testimonial carousel (Bootstrap, auto-slide, swipe, dots, arrows)
10. FAQ accordion (10 questions)
11. Final CTA band
12. Footer

### `about.html` — About Us
Hero → Who We Are → Mission → Vision → Core Values (6) → Why Choose Us → Services Overview → Technology Expertise → Development Process → CTA.

### `projects.html` — Portfolio
- Fifteen standalone website demos, including FreshCart, Foodora, SmileCare Dental Clinic, Estately, Stem & Story, Stride Plant Protein Bars, and Nocturne Cold Brew
- Each "View Demo" link opens its corresponding local demo in a new tab
- The Stride demo includes a responsive flavour shop, a saved shopping bag, and a 3-pack offers page; checkout is demo-only

### `enquiry.html` — Enquiry
- Two-column layout: contact panel (phone, email, WhatsApp, location, hours, socials) + form
- 9 fields with required/email/mobile/min-length validation
- Success, error, and "not connected" status messages
- WhatsApp fallback with the form contents prefilled
- Package/service auto-selected from the URL query string

### `privacy.html` and `terms.html`
- Plain-language policy pages linked from the site footers and enquiry consent

---

## 5. Pricing

All three packages display **"Starting from"** and are explicitly framed as starting points, not fixed prices:

| Package | Starting price | Intended for |
|---|---|---|
| Best | ₹2,000 | Landing pages |
| Professional *(recommended, Package 02)* | ₹5,000 | E-commerce and business websites |
| Advanced | ₹10,000+ | Larger applications with a customer-facing site and dashboard |

A visible note explains that final pricing depends on scope and features. Hosting/server costs, domain costs, and GST are separate.

A separate dark panel offers a **custom quotation** for Android apps, iOS apps, and digital marketing, making clear that mobile and marketing work is **not** included in the three website packages.

**Pricing buttons** link to the matching package in `enquiry.html`, where the selected option is pre-filled.

---

## 6. Interactivity (`assets/ts/main.ts`)

| # | Feature | Notes |
|---|---|---|
| 1 | Page loader | Logo reveal, auto-dismiss on `load`, 3.2s safety timeout |
| 2 | Sticky header | Transparent → white + shadow after 24px, `requestAnimationFrame` throttled |
| 3 | Mobile navigation | Slide-in drawer, backdrop, Esc to close, focus management, body scroll lock |
| 4 | Active nav link | Matches `location.pathname` against `data-nav-link` |
| 5 | Scroll reveal | `IntersectionObserver`, directions `up/down/left/right/zoom/fade`, stagger support |
| 6 | Counters | `easeOutExpo` animation triggered at 40% visibility |
| 7 | Back to top | Appears after 520px |
| 8 | Smooth anchors | Header-height offset so headings aren't hidden |
| 9 | Image fallback | Inline SVG gradient placeholder on any `img` error |
| 10 | Project showcase | Static project cards link directly to their demos |
| 11 | Enquiry form | Live + submit validation, payload builder, API integration point |
| 12 | Pricing links | Appends `?package=` to enquiry URLs |
| 13 | Footer year | Auto-updates |
| 14 | Tooltips | Bootstrap tooltips for any `data-bs-toggle="tooltip"` |

Everything degrades gracefully: if `IntersectionObserver` is unavailable, content is shown immediately; if Bootstrap's JS fails to load, the modal and carousel simply don't initialise while the rest of the page still works.

---

## 7. Images

All imagery is loaded from **Unsplash** with explicit `width`/`height`, `alt` text, and `loading="lazy"` on everything below the fold. The hero image uses `fetchpriority="high"`.

- Format: `https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=<width>&q=80`
- Technology logos: `https://cdn.simpleicons.org/<slug>/<hex>`
- **Fallback:** `main.ts` swaps any failed image for an inline SVG gradient placeholder, so no broken-image icons ever appear.
- **Swapping in real screenshots:** drop files into `assets/images/` and replace the `src` values. Keep the `width`/`height` attributes accurate to avoid layout shift.

---

## 8. Enquiry form — email delivery

The enquiry form uses FormSubmit's AJAX endpoint to deliver submissions to `info.codevexa@gmail.com`; no custom backend is required. The endpoint is configured in `assets/ts/main.ts`, and `assets/js/main.js` is the compiled file used by the site.

On the first submission, FormSubmit may send a verification email to the recipient address. Confirm it to activate delivery. The form sends the submitted name, email, phone, company, service, package, budget, and project description by JSON POST. FormSubmit processes these details as a third-party service; see the Privacy Policy for the site's data-handling notice.

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@company.com",
  "mobile": "+91 98765 43210",
  "company": "Sharma Retail",
  "service": "Website Development",
  "package": "Professional",
  "budget": "₹5,000 – ₹10,000",
  "message": "We need a 5-page site with a product catalogue…",
  "submittedAt": "2026-12-04T10:15:00.000Z"
}
```

If the endpoint is intentionally cleared, submitting a valid form shows an explicit notice instead of pretending the enquiry was sent.

### Google Sheets destination

The Apps Script receiver source is in `_apps_script/Code.gs`. To connect the supplied spreadsheet:

1. Open the spreadsheet and choose **Extensions → Apps Script**.
2. Replace the editor contents with `_apps_script/Code.gs` and save.
3. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to **Anyone**, then deploy and authorize.
4. Copy the deployed Web App URL ending in `/exec` and provide it so the site can be connected to the sheet.

The script creates an `Enquiries` tab and adds a header row on the first submission. Until its Web App URL is configured in the site’s receiving endpoint, form submissions continue to use email delivery only.

### Backend options

- **Cloudflare Workers** — a small Worker with a `fetch` handler that forwards to email or D1.
- **FormSubmit** — the current email delivery service; no server needed.
- **Formspree / Getform / Basin** — alternative hosted form services.
- **Your own API** — any endpoint accepting `POST` with `Content-Type: application/json`.

Remember to add CORS headers if the endpoint is on a different origin.

---

## 9. Responsive behaviour

Tested at **320, 375, 425, 768, 1024, 1440, and 1920 px**.

| Breakpoint | Key changes |
|---|---|
| ≥ 1200px | Full two-column hero, 3-column project grid, horizontal timeline |
| ≤ 1199px | Container narrows, carousel arrows move inward |
| ≤ 991px | Hamburger nav, single-column hero, 2-column stats, 2-column projects, vertical timeline, stacked pricing, 2-column footer |
| ≤ 767px | Single-column everything, full-width CTAs, carousel arrows hidden (swipe still works), stacked footer |
| ≤ 575px | Smaller logo, reduced hero mockup, compact cards, tighter form padding |
| ≤ 359px | Phone mockup and one floating card hidden to prevent crowding |

`overflow-x: hidden` on `body` plus fluid `clamp()` typography guarantee **no horizontal scrolling** at any width.

---

## 10. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`) and a skip link
- One `h1` per page, logical heading hierarchy
- Visible `:focus-visible` outlines on all interactive elements
- `aria-expanded`, `aria-controls`, `aria-hidden`, `aria-pressed`, `aria-live` on dynamic UI
- Decorative icons marked `aria-hidden="true"`; meaningful icons have text labels
- Carousel controls have `visually-hidden` labels
- Colour contrast meets WCAG AA for body text
- Full `prefers-reduced-motion` support — all animation, the marquee, and the loader are disabled

---

## 11. SEO & performance

- Unique `<title>` and `<meta name="description">` per page
- Open Graph + Twitter Card metadata
- Canonical URLs
- `ProfessionalService` JSON-LD with Coimbatore service area and offerings
- Homepage Open Graph/Twitter previews and business structured data use the CODEVEXA storefront image
- `robots.txt` and `sitemap.xml` point to the deployed Cloudflare Workers host
- Lazy-loaded images, `width`/`height` on every image to prevent layout shift
- CSS and JS loaded once and cached; Bootstrap via CDN
- `defer` on all scripts
- No render-blocking JavaScript; animations are CSS-driven wherever possible

### Google Search visibility
1. Deploy the site and confirm `https://codevexa.info-codevexa.workers.dev/robots.txt` and `/sitemap.xml` load publicly.
2. Verify `https://codevexa.info-codevexa.workers.dev/` in Google Search Console.
3. Submit `https://codevexa.info-codevexa.workers.dev/sitemap.xml`, then use URL Inspection to request indexing for the homepage and key pages.
4. If serving local customers, claim and complete the matching Google Business Profile with accurate business details.

Search Console can report crawling and indexing status, but Google decides whether and when to index pages and how they rank. Metadata alone cannot guarantee a search result or ranking.

---

## 12. Browser support

Chrome, Edge, Firefox, and Safari — current and previous two major versions. Uses `IntersectionObserver`, CSS custom properties, `clamp()`, `aspect-ratio`, and `:has()` (used only for an accordion border accent, with a graceful fallback).

---

## 13. Content disclaimer

- The **testimonials are sample content**, clearly labelled as such in the UI. Replace them with real, permissioned client quotes before launch.
- The **projects are demo entries** used to illustrate capabilities. Swap in real case studies and screenshots when available.
- Company name, contact details, and statistics are placeholders for a template build.

---

## 14. License

Provided as a template for the commissioning client. Third-party assets retain their own licenses:
Bootstrap (MIT), Bootstrap Icons (MIT), Manrope (SIL OFL), Unsplash images (Unsplash License), Simple Icons (CC0).
