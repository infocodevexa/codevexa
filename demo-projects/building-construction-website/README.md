# Krishna Developers and Promoters — Premium Construction Website

A responsive, multi-page website for a building and construction company. Built with
**HTML5, CSS3, TypeScript, Bootstrap 5, Bootstrap Icons and Google Fonts**.

---

## Quick start

Open `index.html` in a browser — no build step is required, because the compiled
JavaScript is already included at `js/main.js`. The main navigation destinations are
separate pages, with reusable detail templates and the calculator:

- `index.html` — Home
- `about.html` — About Us
- `services.html` — Services
- `projects.html` — Our Projects
- `gallery.html` — filterable project image gallery with lightbox and load more
- `project-detail.html?slug=...` — reusable project detail and progress template
- `why-us.html` — Why Choose Us
- `blog.html` — searchable, filterable construction and design articles
- `blog-post.html?slug=...` — reusable article detail template
- `calculator.html` — sample residential construction cost calculator
- `contact.html` — Contact and quote enquiry
- `privacy-policy.html` — Draft privacy information; review and customize before launch
- `terms.html` — Draft website and service terms; review and customize before launch

Each page shares the same seven-link desktop and mobile header navigation, quote button,
footer, WhatsApp contact button and responsive five-item mobile bottom navigation.

To serve it locally:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Local links intentionally keep their `.html` filenames. On Apache hosting with
`mod_rewrite` enabled, `.htaccess` redirects public `.html` requests to clean URLs
such as `/blog` and serves the matching HTML file behind the scenes. The sitemap
uses the clean production URL format; replace its example domain before launch.

---

## Project structure

```
krishna-developers/
├── index.html          # Home page
├── about.html          # Company overview, vision, mission and values
├── services.html       # Six construction and design services
├── projects.html       # Completed, ongoing and upcoming sample projects
├── gallery.html        # Filterable project image gallery and lightbox
├── project-detail.html # Reusable individual project template
├── why-us.html         # Quality, team, delivery, pricing and safety
├── blog.html           # Searchable and filterable article listing
├── blog-post.html      # Reusable individual article template
├── calculator.html     # Sample-only construction cost estimate
├── contact.html        # Contact details, map preview and quote form
├── privacy-policy.html # Draft privacy information requiring business/legal review
├── terms.html          # Draft website/service terms requiring business/legal review
├── css/
│   └── styles.css      # Design system + all component styles
├── js/
│   ├── blog-data.js    # Reusable article content and metadata
│   └── blog.js         # Listing filters, pagination, article rendering and SEO metadata
│   ├── calculator.js   # Editable sample cost estimator
│   ├── project-data.js # Reusable sample portfolio content and progress
│   ├── project-detail.js # Project detail rendering and SEO metadata
│   ├── project-gallery.js # Before/after comparison control
│   └── main.js         # Compiled output loaded by HTML pages
├── ts/
│   └── main.ts         # TypeScript source (typed, commented)
├── tsconfig.json       # TypeScript config (compiles ts/ → js/main.js)
└── README.md
```

### Re-compiling the TypeScript

```bash
npm install -g typescript
tsc -p tsconfig.json
```

`tsconfig.json` compiles `ts/main.ts` into a single non-module file at `js/main.js`,
so the page keeps working without a bundler.

---

## Design system

| Token | Value | Usage |
|---|---|---|
| Primary | `#183B56` | Headings, buttons, footer |
| Secondary | `#C99A45` | Accents, icons, underlines |
| Background | `#FFFFFF` | Page base |
| Alternate | `#F7F6F2` | Alternating sections |
| Text | `#252B32` | Body copy |
| Muted | `#737B84` | Secondary copy |

- **Headings:** Playfair Display
- **Body:** Inter
- All tokens live in `:root` at the top of `css/styles.css` — change them once and the whole site follows.

---

## Features

- Home page with company introduction, services overview, featured projects, achievements, testimonials and enquiry call-to-action
- Dedicated About, Services, Projects, Why Choose Us and Contact pages
- Blog listing and reusable detail page seeded with 12 sample articles
- Project detail pages with gallery, progress and milestone timeline
- Before/after comparison slider and project progress overview
- Construction calculator with editable sample per-square-foot ranges
- Responsive seven-item header navigation and five-item mobile bottom navigation
- Blog search, category filters, crawlable pagination, recent posts and article navigation
- Per-article metadata, canonical URL, Open Graph tags and BlogPosting/Breadcrumb schema
- XML sitemap includes the sample article URLs
- Scroll reveals, project filtering, image lightbox, client-side form validation and back-to-top
- WhatsApp contact link, Google Maps preview and reduced-motion support

---

## What to replace before launch

Everything below is an intentional placeholder so nothing is invented.

### 1. Blog content, author and SEO
Add or edit entries in `js/blog-data.js`. Each entry supplies the slug, title, category,
author, publication and update dates, reading time, image and alt text, excerpt, focus
keyword, article sections and related project. Article names, dates, author attribution,
project references and editorial content are samples; verify them before publishing.
The detail template derives its title, description, canonical URL, social metadata and
structured data from the selected entry.

The blog uses a query-string route (`blog-post.html?slug=...`) locally and on static
hosts without routing support. Apache hosting with `mod_rewrite` exposes it as
`/blog-post?slug=...`.

### 2. Sitemap and newsletter
The sitemap and `robots.txt` are configured for `https://krishnadevelopersandpromoters.in/`.
Project and blog detail URLs use query parameters so they work on static hosting. The
newsletter form is a front-end demo only; connect an email marketing provider before
collecting subscriptions.

### 3. Calculator rates and project gallery
Edit the `data-min-rate` and `data-max-rate` values in `calculator.html` to set local
sample rates. The calculator is not a quote or professional estimate; replace the sample
rates and disclaimer with reviewed, location-specific wording before launch. Project
names, progress, timelines, gallery images and video testimonial placeholders are in
`js/project-data.js` and `projects.html`; replace all samples with verified, approved
project material.

### 4. Contact details, map and WhatsApp
Replace the sample phone, email, address and WhatsApp number in all six HTML pages.
The map on `contact.html` is a generic preview; replace it with an embed for the
verified office location.

### 5. Company statistics
`index.html` → `#about` and `#stats` sections.
Set `data-count` to the real figure; the counter animates to it automatically.

```html
<span class="counter" data-count="0">00</span>   <!-- → data-count="120" -->
```

### 6. Projects
Each `.project-card` carries its content in `data-*` attributes, which feed the modal:

```html
<article class="project-card"
         data-title="Project Name Placeholder 01"
         data-category-label="Residential"
         data-location="Location Placeholder"
         data-image="…"
         data-description="…">
```

Also update the visible `<h3>`, the `.project-tag` and the `<img>` inside the card.
Filtering uses `data-category` on the parent `.project-item`
(`residential` | `institutional` | `commercial`).
The sample cards on `projects.html` also need verified project names, stages, locations
and details.

### 7. Testimonials
Replace the four `.testimonial-card` blocks with genuine quotes, names and project types.
Swap the `.testimonial-avatar` icon for a real photo:

```html
<span class="testimonial-avatar"><img src="…" alt="Client name"></span>
```

### 8. Contact form submission
The form validates in the browser and shows a demo confirmation, but does **not** send
email yet. Connect the form handler in `ts/main.ts` (`initContactForm`) to a backend
endpoint or form service before accepting real enquiries.

### 9. Photography
All images are Unsplash CDN URLs (free to use). Replace them with your own project
photography for authenticity — keep the same aspect ratios so the layout holds.

### 10. Social links
The footer social icons point to `#`. Add real profile URLs.

---

## Accessibility & performance notes

- Semantic landmarks, `aria-label`s on icon-only controls, `aria-live` on the form status
- Lightbox closes with `Escape` and navigates with arrow keys
- Full `prefers-reduced-motion` support — all animation is disabled for users who ask for it
- Images use `loading="lazy"` below the fold
- No jQuery, no framework, no build step required to run
