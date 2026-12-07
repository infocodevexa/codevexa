/* ==========================================================================
   ESTATELY — navigation.ts
   Injects the shared header, mobile drawer, bottom navigation and footer,
   then wires sticky behaviour, active states, drawer and search overlay.
   ========================================================================== */

(function () {
  "use strict";

  const LOGO_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
    '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M10 21v-6h4v6"/></svg>';

  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "buy", label: "Buy", href: "buy.html" },
    { key: "rent", label: "Rent", href: "rent.html" },
    { key: "sell", label: "Sell", href: "sell-property.html" },
    { key: "projects", label: "Projects", href: "projects.html" },
    { key: "agents", label: "Agents", href: "agents.html" },
    { key: "about", label: "About Us", href: "about.html" }
  ];

  const CATEGORY_MENU = [
    { label: "Luxury Villas", href: "properties.html?type=villa", img: "1613490493576-7fde63acd811", count: "42 listings" },
    { label: "Modern Apartments", href: "properties.html?type=apartment", img: "1545324418-cc1a3fa10c00", count: "128 listings" },
    { label: "Independent Houses", href: "properties.html?type=house", img: "1568605114967-8130f3a36994", count: "64 listings" },
    { label: "Premium Penthouses", href: "properties.html?type=penthouse", img: "1600607687939-ce8a6c25118c", count: "18 listings" },
    { label: "Residential Plots", href: "properties.html?type=plot", img: "1500382017468-9049fed747ef", count: "36 listings" },
    { label: "Commercial Spaces", href: "commercial.html", img: "1486406146926-c627a92ad1ab", count: "51 listings" }
  ];

  function pageKey(): string {
    return (document.body.getAttribute("data-page") || "").toLowerCase();
  }

  function isActive(key: string): boolean {
    const current = pageKey();
    if (key === current) { return true; }
    if (key === "buy" && (current === "properties" || current === "property-details")) { return true; }
    if (key === "agents" && current === "agent-details") { return true; }
    if (key === "projects" && current === "project-details") { return true; }
    return false;
  }

  /* ----------------------------- Header --------------------------------- */

  function buildHeader(): string {
    let nav = "";
    for (let i = 0; i < NAV_ITEMS.length; i++) {
      const item = NAV_ITEMS[i];
      const active = isActive(item.key) ? " is-active" : "";
      if (item.key === "buy") {
        let mega = "";
        for (let j = 0; j < CATEGORY_MENU.length; j++) {
          const c = CATEGORY_MENU[j];
          mega +=
            '<a class="mega-link" href="' + c.href + '">' +
              '<img src="https://images.unsplash.com/photo-' + c.img + '?auto=format&fit=crop&w=120&q=60" alt="" loading="lazy" onerror="EST.imgFallback(this)">' +
              "<span><b>" + c.label + "</b><span>" + c.count + "</span></span>" +
            "</a>";
        }
        nav +=
          '<li class="nav-item' + active + '">' +
            '<button class="nav-link" type="button" aria-haspopup="true">Buy <i class="bi bi-chevron-down"></i></button>' +
            '<div class="mega-est">' +
              '<div class="mega-grid">' + mega + "</div>" +
              '<a class="mega-feature" href="properties.html">' +
                '<img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=70" alt="" loading="lazy" onerror="EST.imgFallback(this)">' +
                "<div><b>Browse all properties</b><span>12 curated listings across 5 cities</span></div>" +
              "</a>" +
            "</div>" +
          "</li>";
        continue;
      }
      if (item.key === "rent") {
        nav +=
          '<li class="nav-item' + active + '">' +
            '<button class="nav-link" type="button" aria-haspopup="true">Rent <i class="bi bi-chevron-down"></i></button>' +
            '<div class="dropdown-est">' +
              '<a href="rent.html"><i class="bi bi-building"></i> Apartments for rent</a>' +
              '<a href="rent.html"><i class="bi bi-house-door"></i> Independent houses</a>' +
              '<a href="commercial.html"><i class="bi bi-briefcase"></i> Office &amp; retail</a>' +
              '<a href="properties.html?listing=rent"><i class="bi bi-grid"></i> All rentals</a>' +
            "</div>" +
          "</li>";
        continue;
      }
      if (item.key === "agents") {
        nav +=
          '<li class="nav-item' + active + '">' +
            '<a class="nav-link" href="' + item.href + '">' + item.label + "</a>" +
          "</li>";
        continue;
      }
      nav += '<li class="nav-item' + active + '"><a class="nav-link" href="' + item.href + '">' + item.label + "</a></li>";
    }

    return (
      '<header class="site-header" id="siteHeader">' +
        '<div class="container">' +
          '<div class="header-inner">' +
            '<a class="brand" href="index.html" aria-label="Estately home">' +
              '<span class="brand-mark">' + LOGO_SVG + "</span>" +
              '<span><span class="brand-name">Estately</span><span class="brand-sub">Real Estate</span></span>' +
            "</a>" +
            '<nav class="main-nav" aria-label="Primary">' +
              '<ul class="nav-list">' + nav + "</ul>" +
            "</nav>" +
            '<div class="header-actions">' +
              '<a class="icon-action" href="compare.html" aria-label="Compare properties">' +
                '<i class="bi bi-arrow-left-right"></i><span class="count-pill" data-compare-count data-empty="true">0</span></a>' +
              '<a class="icon-action" href="wishlist.html" aria-label="Saved properties">' +
                '<i class="bi bi-heart"></i><span class="count-pill" data-wish-count data-empty="true">0</span></a>' +
              '<button class="icon-action" type="button" data-search-open aria-label="Search properties"><i class="bi bi-search"></i></button>' +
              '<a class="nav-link" href="contact.html" style="margin-left:6px">Contact Agent</a>' +
              '<a class="btn-est-gold btn-sm header-cta" href="sell-property.html">List Your Property</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</header>"
    );
  }

  /* ----------------------------- Mobile header -------------------------- */

  function buildMobileHeader(): string {
    return (
      '<header class="mobile-header" id="mobileHeader">' +
        '<div class="mh-inner">' +
          '<a class="mh-brand" href="index.html" aria-label="Estately home">' +
            '<span class="brand-mark">' + LOGO_SVG + "</span>" +
            '<span class="brand-name">Estately</span>' +
          "</a>" +
          '<div class="mh-actions">' +
            '<a class="icon-action" href="wishlist.html" aria-label="Saved properties">' +
              '<i class="bi bi-heart"></i><span class="count-pill" data-wish-count data-empty="true">0</span></a>' +
            '<button class="icon-action" type="button" data-search-open aria-label="Search"><i class="bi bi-search"></i></button>' +
            '<button class="mh-toggle" type="button" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">' +
              "<span></span><span></span><span></span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</header>"
    );
  }

  function buildDrawer(): string {
    let links = "";
    for (let i = 0; i < NAV_ITEMS.length; i++) {
      const item = NAV_ITEMS[i];
      links +=
        '<li><a href="' + item.href + '"' + (isActive(item.key) ? ' class="is-active"' : "") + ">" +
          item.label + '<i class="bi bi-arrow-up-right"></i></a></li>';
    }
    links += '<li><a href="properties.html">All Properties<i class="bi bi-arrow-up-right"></i></a></li>';
    links += '<li><a href="virtual-tour.html">Virtual Tours<i class="bi bi-arrow-up-right"></i></a></li>';
    links += '<li><a href="emi-calculator.html">EMI Calculator<i class="bi bi-arrow-up-right"></i></a></li>';
    links += '<li><a href="blog.html">Insights<i class="bi bi-arrow-up-right"></i></a></li>';

    return (
      '<div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">' +
        '<div class="drawer-backdrop" data-drawer-close></div>' +
        '<div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Site menu">' +
          '<div class="drawer-head">' +
            '<a class="brand" href="index.html">' +
              '<span class="brand-mark">' + LOGO_SVG + "</span>" +
              '<span class="brand-name">Estately</span>' +
            "</a>" +
            '<button class="drawer-close" type="button" data-drawer-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button>' +
          "</div>" +
          '<ul class="drawer-nav">' + links + "</ul>" +
          '<div class="drawer-foot">' +
            '<a class="btn-est-gold btn-block" href="contact.html">Contact Agent</a>' +
            '<a class="btn-est-ghost btn-block" href="sell-property.html">List Your Property</a>' +
            '<a class="drawer-contact" href="tel:+914224001234"><i class="bi bi-telephone"></i> +91 422 400 1234</a>' +
            '<a class="drawer-contact" href="mailto:hello@estately.example"><i class="bi bi-envelope"></i> hello@estately.example</a>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function buildBottomNav(): string {
    const items = [
      { key: "home", label: "Home", href: "index.html", icon: "bi-house-door" },
      { key: "explore", label: "Explore", href: "properties.html", icon: "bi-compass" },
      { key: "saved", label: "Saved", href: "wishlist.html", icon: "bi-heart" },
      { key: "compare", label: "Compare", href: "compare.html", icon: "bi-arrow-left-right" },
      { key: "profile", label: "Profile", href: "contact.html", icon: "bi-person" }
    ];
    let html = "";
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const active = pageKey() === it.key || (it.key === "explore" && pageKey() === "properties") ? " is-active" : "";
      html +=
        '<a class="bn-item' + active + '" href="' + it.href + '">' +
          '<i class="bi ' + it.icon + '"></i><span>' + it.label + "</span>" +
          (it.key === "saved" ? '<span class="count-pill" data-wish-count data-empty="true">0</span>' : "") +
          (it.key === "compare" ? '<span class="count-pill" data-compare-count data-empty="true">0</span>' : "") +
        "</a>";
    }
    return '<nav class="bottom-nav" aria-label="Mobile navigation">' + html + "</nav>";
  }

  /* ----------------------------- Footer --------------------------------- */

  function buildFooter(): string {
    return (
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a class="brand" href="index.html">' +
                '<span class="brand-mark">' + LOGO_SVG + "</span>" +
                '<span><span class="brand-name">Estately</span><span class="brand-sub">Real Estate</span></span>' +
              "</a>" +
              "<p>Discover spaces. Experience better living. Estately curates exceptional homes, apartments and commercial addresses across India's most liveable cities.</p>" +
              '<div class="social-row">' +
                '<a href="https://instagram.com" aria-label="Instagram" rel="noopener"><i class="bi bi-instagram"></i></a>' +
                '<a href="https://facebook.com" aria-label="Facebook" rel="noopener"><i class="bi bi-facebook"></i></a>' +
                '<a href="https://linkedin.com" aria-label="LinkedIn" rel="noopener"><i class="bi bi-linkedin"></i></a>' +
                '<a href="https://youtube.com" aria-label="YouTube" rel="noopener"><i class="bi bi-youtube"></i></a>' +
              "</div>" +
            "</div>" +
            "<div>" +
              '<div class="footer-title">Quick Links</div>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html">Home</a></li>' +
                '<li><a href="about.html">About</a></li>' +
                '<li><a href="properties.html">Properties</a></li>' +
                '<li><a href="projects.html">Projects</a></li>' +
                '<li><a href="agents.html">Agents</a></li>' +
              "</ul>" +
            "</div>" +
            "<div>" +
              '<div class="footer-title">Property Categories</div>' +
              '<ul class="footer-links">' +
                '<li><a href="properties.html?type=villa">Villas</a></li>' +
                '<li><a href="properties.html?type=apartment">Apartments</a></li>' +
                '<li><a href="properties.html?type=house">Houses</a></li>' +
                '<li><a href="properties.html?type=plot">Plots</a></li>' +
                '<li><a href="commercial.html">Commercial Spaces</a></li>' +
              "</ul>" +
            "</div>" +
            "<div>" +
              '<div class="footer-title">Customer Support</div>' +
              '<ul class="footer-links">' +
                '<li><a href="contact.html">Contact</a></li>' +
                '<li><a href="contact.html#faq">FAQs</a></li>' +
                '<li><a href="contact.html">Privacy Policy</a></li>' +
                '<li><a href="contact.html">Terms &amp; Conditions</a></li>' +
                '<li><a href="emi-calculator.html">EMI Calculator</a></li>' +
              "</ul>" +
            "</div>" +
            "<div>" +
              '<div class="footer-title">The Estately Journal</div>' +
              '<p style="font-size:0.86rem;color:#9aa8a2;margin:0 0 4px">Monthly market notes and buying guides. No spam.</p>' +
              '<form class="newsletter-form" data-newsletter novalidate>' +
                '<label class="sr-only" for="footerEmail">Email address</label>' +
                '<input id="footerEmail" type="email" placeholder="Your email address" required>' +
                '<button type="submit" aria-label="Subscribe"><i class="bi bi-arrow-right"></i></button>' +
              "</form>" +
              '<div class="footer-note">Demo form — no data is transmitted.</div>' +
            "</div>" +
          "</div>" +
          '<div class="footer-bottom">' +
            '<span>© <span data-year>2026</span> Estately Real Estate. Demo project for portfolio purposes.</span>' +
            '<div class="footer-legal">' +
              '<a href="contact.html">Privacy</a><a href="contact.html">Terms</a><a href="contact.html">Cookies</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</footer>"
    );
  }

  /* ----------------------------- Search overlay ------------------------- */

  function buildSearchOverlay(): string {
    return (
      '<div class="search-overlay" id="searchOverlay" aria-hidden="true">' +
        '<div class="search-overlay-inner">' +
          '<button class="search-close" type="button" data-search-close aria-label="Close search"><i class="bi bi-x-lg"></i></button>' +
          '<div class="eyebrow">Search Estately</div>' +
          '<form class="search-overlay-form" data-search-form>' +
            '<label class="sr-only" for="overlaySearch">Search by location, project or property type</label>' +
            '<input id="overlaySearch" type="search" placeholder="Try “Indiranagar” or “villa”" autocomplete="off">' +
            '<button type="submit" aria-label="Search"><i class="bi bi-arrow-right"></i></button>' +
          "</form>" +
          '<div class="search-suggest-list" id="searchSuggest"></div>' +
        "</div>" +
      "</div>"
    );
  }

  /* ----------------------------- Behaviour ------------------------------ */

  function initSticky(): void {
    const header = document.getElementById("siteHeader");
    const mobile = document.getElementById("mobileHeader");
    const update = function () {
      const y = window.scrollY;
      const solid = y > 40;
      if (header) { header.classList.toggle("is-solid", solid); }
      if (mobile) { mobile.classList.toggle("is-solid", solid); }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initDrawer(): void {
    const drawer = document.getElementById("mobileDrawer");
    const toggle = document.getElementById("menuToggle");
    if (!drawer || !toggle) { return; }

    const open = function () {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
    };
    const close = function () {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
    };

    toggle.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) { close(); } else { open(); }
    });
    const closers = drawer.querySelectorAll("[data-drawer-close]");
    for (let i = 0; i < closers.length; i++) { closers[i].addEventListener("click", close); }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) { close(); }
    });
  }

  function initSearchOverlay(): void {
    const overlay = document.getElementById("searchOverlay");
    if (!overlay) { return; }
    const input = overlay.querySelector("#overlaySearch") as HTMLInputElement | null;
    const suggest = overlay.querySelector("#searchSuggest") as HTMLElement | null;
    const form = overlay.querySelector("[data-search-form]") as HTMLFormElement | null;

    const open = function () {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      if (input) { window.setTimeout(function () { input.focus(); }, 220); }
      renderSuggest("");
    };
    const close = function () {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
    };

    const openers = document.querySelectorAll("[data-search-open]");
    for (let i = 0; i < openers.length; i++) { openers[i].addEventListener("click", open); }
    const closers = overlay.querySelectorAll("[data-search-close]");
    for (let i = 0; i < closers.length; i++) { closers[i].addEventListener("click", close); }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { close(); }
    });

    function renderSuggest(q: string): void {
      if (!suggest) { return; }
      const query = q.trim().toLowerCase();
      let html = "";
      const recent = EST.getRecent();
      if (!query && recent.length) {
        html += '<div class="suggest-head">Recent searches</div>';
        for (let i = 0; i < recent.length; i++) {
          html += '<a class="suggest-row" href="properties.html?q=' + encodeURIComponent(recent[i]) + '"><i class="bi bi-clock-history"></i>' + EST.esc(recent[i]) + "</a>";
        }
      }
      const locs = (EST_DATA.locations as string[]).filter(function (l) {
        return !query || l.toLowerCase().indexOf(query) > -1;
      }).slice(0, 5);
      if (locs.length) {
        html += '<div class="suggest-head">Popular locations</div>';
        for (let i = 0; i < locs.length; i++) {
          html += '<a class="suggest-row" href="properties.html?q=' + encodeURIComponent(locs[i]) + '"><i class="bi bi-geo-alt"></i>' + EST.esc(locs[i]) + "</a>";
        }
      }
      const props = (EST_DATA.properties as Property[]).filter(function (p) {
        return query && (p.title.toLowerCase().indexOf(query) > -1 || p.typeLabel.toLowerCase().indexOf(query) > -1);
      }).slice(0, 4);
      if (props.length) {
        html += '<div class="suggest-head">Properties</div>';
        for (let i = 0; i < props.length; i++) {
          html += '<a class="suggest-row" href="property-details.html?id=' + props[i].id + '"><i class="bi bi-house"></i>' +
            EST.esc(props[i].title) + '<span class="suggest-meta">' + EST.esc(props[i].priceLabel) + "</span></a>";
        }
      }
      suggest.innerHTML = html || '<div class="suggest-empty">Start typing to search properties and locations.</div>';
    }

    if (input) {
      input.addEventListener("input", function () { renderSuggest(input.value); });
    }
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const q = input ? input.value.trim() : "";
        if (q) { EST.pushRecent(q); }
        window.location.href = "properties.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      });
    }
  }

  /* ----------------------------- Boot ----------------------------------- */

  function boot(): void {
    const headerSlot = document.getElementById("site-header");
    if (headerSlot) {
      headerSlot.outerHTML =
        buildHeader() + buildMobileHeader() + buildDrawer() + buildSearchOverlay();
    }
    const footerSlot = document.getElementById("site-footer");
    if (footerSlot) { footerSlot.outerHTML = buildFooter(); }
    const bottomSlot = document.getElementById("bottom-nav");
    if (bottomSlot) { bottomSlot.outerHTML = buildBottomNav(); }

    initSticky();
    initDrawer();
    initSearchOverlay();
    EST.syncWishCounters();
    EST.syncCompareCounters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
