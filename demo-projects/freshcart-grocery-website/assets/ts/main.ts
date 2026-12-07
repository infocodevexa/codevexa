/* ============================================================
   FRESHCART — main.ts
   Navigation, search, carousels, scroll animations, counters,
   countdown, newsletter, back-to-top and the page controllers
   for home, listing and product-details.
============================================================ */

/* ------------------------------------------------------------
   HEADER & NAVIGATION
------------------------------------------------------------ */

function initializeNavigation(): void {
  const header = qs<HTMLElement>("#fcHeader");
  const burger = qs<HTMLButtonElement>("#fcMenuToggle");
  const nav = qs<HTMLElement>("#fcNav");
  const backdrop = qs<HTMLElement>("#fcNavBackdrop");
  const dropdown = qs<HTMLElement>("#fcNavDropdown");
  const dropdownBtn = qs<HTMLButtonElement>("#fcNavDropdownBtn");

  // Sticky shadow
  const onScroll = (): void => {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile drawer
  const setNav = (open: boolean): void => {
    if (!nav || !burger || !backdrop) return;
    nav.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("fc-no-scroll", open);
  };

  burger?.addEventListener("click", () => setNav(!nav?.classList.contains("is-open")));
  backdrop?.addEventListener("click", () => setNav(false));

  qsa<HTMLAnchorElement>(".fc-nav__link[href]").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setNav(false);
      dropdown?.classList.remove("is-open");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) setNav(false);
  });

  // Category dropdown (mobile toggle; desktop uses hover)
  dropdownBtn?.addEventListener("click", (event: MouseEvent) => {
    if (window.innerWidth > 991) return;
    event.preventDefault();
    dropdown?.classList.toggle("is-open");
  });

  // Render the category dropdown links
  const menu = qs<HTMLElement>("#fcNavCategories");
  if (menu) {
    menu.innerHTML = FC_CATEGORIES.map(
      (cat) => `<a href="products.html?category=${cat.id}"><i class="bi ${cat.icon}"></i>${cat.name}</a>`
    ).join("");
  }
}

/* ------------------------------------------------------------
   SEARCH
------------------------------------------------------------ */

function initializeSearch(): void {
  const form = qs<HTMLFormElement>("#fcSearchForm");
  const input = qs<HTMLInputElement>("#fcSearchInput");
  const suggest = qs<HTMLElement>("#fcSuggest");
  if (!form || !input || !suggest) return;

  const close = (): void => suggest.classList.remove("is-open");

  const renderSuggestions = (query: string): void => {
    const q = query.trim().toLowerCase();

    if (q.length < 2) {
      close();
      return;
    }

    const matches = FC_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        categoryName(p.category).toLowerCase().includes(q)
    ).slice(0, 6);

    if (matches.length === 0) {
      suggest.innerHTML = `<div class="fc-suggest__empty">No products match “${query}”.</div>`;
      suggest.classList.add("is-open");
      return;
    }

    suggest.innerHTML = matches
      .map(
        (p) => `
        <button type="button" class="fc-suggest__item" data-suggest="${p.id}">
          <img src="${p.image}" alt="" loading="lazy" width="38" height="38" />
          <span class="fc-suggest__info">
            <span class="fc-suggest__name">${p.name}</span>
            <span class="fc-suggest__meta">${p.brand} · ${p.weight} · ${formatINR(p.price)}</span>
          </span>
        </button>
      `
      )
      .join("");
    suggest.classList.add("is-open");
  };

  input.addEventListener("input", () => renderSuggestions(input.value));
  input.addEventListener("focus", () => {
    if (input.value.trim().length >= 2) renderSuggestions(input.value);
  });

  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const item = target.closest<HTMLElement>("[data-suggest]");
    if (item) {
      const id = item.dataset.suggest;
      if (id) window.location.href = `product-details.html?id=${encodeURIComponent(id)}`;
      return;
    }

    if (!target.closest("#fcSearchForm")) close();
  });

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const query = input.value.trim();
    close();
    window.location.href = query
      ? `products.html?q=${encodeURIComponent(query)}`
      : "products.html";
  });
}

/* ------------------------------------------------------------
   CAROUSEL ENGINE
------------------------------------------------------------ */

class FCarousel {
  private readonly root: HTMLElement;
  private readonly track: HTMLElement | null;
  private readonly slides: HTMLElement[];
  private readonly dotsWrap: HTMLElement | null;
  private readonly prevBtn: HTMLButtonElement | null;
  private readonly nextBtn: HTMLButtonElement | null;
  private readonly perView: [number, number, number];
  private readonly autoplayMs: number;

  private index = 0;
  private current = 1;
  private timer: number | null = null;
  private startX = 0;
  private delta = 0;

  constructor(root: HTMLElement) {
    this.root = root;
    this.track = root.querySelector<HTMLElement>(".fc-carousel__track");
    this.slides = Array.from(root.querySelectorAll<HTMLElement>(".fc-carousel__slide"));
    this.dotsWrap = root.querySelector<HTMLElement>("[data-carousel-dots]");
    this.prevBtn = root.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    this.nextBtn = root.querySelector<HTMLButtonElement>("[data-carousel-next]");

    const parts = (root.dataset.perView ?? "4,3,2").split(",").map((n) => Number(n.trim()));
    this.perView = [parts[0] || 4, parts[1] || 3, parts[2] || 2];
    this.autoplayMs = Number(root.dataset.autoplay ?? "0");

    if (!this.track || this.slides.length === 0) return;

    this.current = this.computePerView();
    this.bind();
    this.buildDots();
    this.render();
    this.startAutoplay();
  }

  private computePerView(): number {
    const w = window.innerWidth;
    if (w < 768) return this.perView[2];
    if (w < 1200) return this.perView[1];
    return this.perView[0];
  }

  private get maxIndex(): number {
    return Math.max(0, this.slides.length - this.current);
  }

  private bind(): void {
    this.prevBtn?.addEventListener("click", () => {
      this.goTo(this.index - 1);
      this.restart();
    });
    this.nextBtn?.addEventListener("click", () => {
      this.goTo(this.index + 1);
      this.restart();
    });

    window.addEventListener("resize", () => this.refresh());

    this.root.addEventListener("mouseenter", () => this.stop());
    this.root.addEventListener("mouseleave", () => this.startAutoplay());
    this.root.addEventListener("focusin", () => this.stop());
    this.root.addEventListener("focusout", () => this.startAutoplay());

    this.root.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        this.goTo(this.index - 1);
        this.restart();
      } else if (event.key === "ArrowRight") {
        this.goTo(this.index + 1);
        this.restart();
      }
    });

    const viewport = this.root.querySelector<HTMLElement>(".fc-carousel__viewport");
    if (!viewport) return;

    viewport.addEventListener("pointerdown", (event: PointerEvent) => {
      this.startX = event.clientX;
      this.delta = 0;
      this.stop();
    });
    viewport.addEventListener("pointermove", (event: PointerEvent) => {
      if (this.startX === 0) return;
      this.delta = event.clientX - this.startX;
    });

    const end = (): void => {
      if (Math.abs(this.delta) > 40) {
        this.goTo(this.index + (this.delta < 0 ? 1 : -1));
      }
      this.startX = 0;
      this.delta = 0;
      this.startAutoplay();
    };

    viewport.addEventListener("pointerup", end);
    viewport.addEventListener("pointercancel", end);
    viewport.addEventListener("pointerleave", end);
  }

  private buildDots(): void {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";
    for (let i = 0; i <= this.maxIndex; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "fc-carousel__dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        this.goTo(i);
        this.restart();
      });
      this.dotsWrap.appendChild(dot);
    }
  }

  private refresh(): void {
    const next = this.computePerView();
    if (next !== this.current) {
      this.current = next;
      this.buildDots();
    }
    this.index = Math.min(this.index, this.maxIndex);
    this.render();
  }

  private render(): void {
    if (!this.track) return;

    const basis = `${100 / this.current}%`;
    this.slides.forEach((slide) => {
      slide.style.flex = `0 0 ${basis}`;
      slide.style.maxWidth = basis;
    });

    const offset = (this.index * 100) / this.current;
    this.track.style.transform = `translate3d(-${offset}%, 0, 0)`;

    if (this.dotsWrap) {
      qsa<HTMLButtonElement>(".fc-carousel__dot", this.dotsWrap).forEach((dot, i) => {
        dot.classList.toggle("is-active", i === this.index);
      });
    }

    if (this.prevBtn) this.prevBtn.disabled = this.index === 0;
    if (this.nextBtn) this.nextBtn.disabled = this.index >= this.maxIndex;
  }

  private goTo(next: number): void {
    if (next < 0) this.index = this.maxIndex;
    else if (next > this.maxIndex) this.index = 0;
    else this.index = next;
    this.render();
  }

  private startAutoplay(): void {
    if (this.autoplayMs <= 0 || this.timer !== null) return;
    this.timer = window.setInterval(() => this.goTo(this.index + 1), this.autoplayMs);
  }

  private stop(): void {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
  }

  private restart(): void {
    this.stop();
    this.startAutoplay();
  }
}

function initializeCarousels(): void {
  qsa<HTMLElement>(".fc-carousel").forEach((el) => new FCarousel(el));
}

/* ------------------------------------------------------------
   SCROLL ANIMATIONS & COUNTERS
------------------------------------------------------------ */

function initializeScrollAnimations(): void {
  const elements = qsa<HTMLElement>(".fc-reveal");
  if (!elements.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function initializeCounters(): void {
  const counters = qsa<HTMLElement>(".fc-counter");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.target ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased).toLocaleString("en-IN")}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    counters.forEach((el) => {
      el.textContent = `${Number(el.dataset.target ?? 0).toLocaleString("en-IN")}${el.dataset.suffix ?? ""}`;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target as HTMLElement);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   COUNTDOWN (demo offer)
------------------------------------------------------------ */

let fcCountdownTimer: number | null = null;

function initializeCountdown(): void {
  const root = qs<HTMLElement>("#fcCountdown");
  if (!root) return;

  const hoursEl = qs<HTMLElement>("#fcCdHours");
  const minsEl = qs<HTMLElement>("#fcCdMins");
  const secsEl = qs<HTMLElement>("#fcCdSecs");

  // Demo deadline: end of the current day.
  const deadline = new Date();
  deadline.setHours(23, 59, 59, 999);

  const pad = (n: number): string => String(n).padStart(2, "0");

  const tick = (): void => {
    const remaining = deadline.getTime() - Date.now();
    if (remaining <= 0) {
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      stopCountdown();
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    if (hoursEl) hoursEl.textContent = pad(Math.floor(totalSeconds / 3600));
    if (minsEl) minsEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    if (secsEl) secsEl.textContent = pad(totalSeconds % 60);
  };

  tick();
  fcCountdownTimer = window.setInterval(tick, 1000);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopCountdown();
    } else if (fcCountdownTimer === null) {
      tick();
      fcCountdownTimer = window.setInterval(tick, 1000);
    }
  });

  window.addEventListener("beforeunload", stopCountdown);
}

function stopCountdown(): void {
  if (fcCountdownTimer === null) return;
  window.clearInterval(fcCountdownTimer);
  fcCountdownTimer = null;
}

/* ------------------------------------------------------------
   NEWSLETTER
------------------------------------------------------------ */

function initializeNewsletter(): void {
  const form = qs<HTMLFormElement>("#fcNewsletterForm");
  const input = qs<HTMLInputElement>("#fcNewsletterEmail");
  const message = qs<HTMLElement>("#fcNewsletterMsg");
  if (!form || !input) return;

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);

    if (!valid) {
      input.classList.add("is-invalid");
      if (message) {
        message.textContent = "Please enter a valid email address.";
        message.className = "fc-newsletter__msg is-error";
      }
      return;
    }

    input.classList.remove("is-invalid");
    if (message) {
      message.textContent = "You're subscribed! (Demo — no email was sent.)";
      message.className = "fc-newsletter__msg is-ok";
    }
    showToast("Subscribed to FreshCart deals", "success");
    form.reset();
  });

  input.addEventListener("input", () => {
    input.classList.remove("is-invalid");
    if (message) message.textContent = "";
  });
}

/* ------------------------------------------------------------
   BACK TO TOP
------------------------------------------------------------ */

function initializeBackToTop(): void {
  const button = qs<HTMLButtonElement>("#fcBackTop");
  if (!button) return;

  const onScroll = (): void => {
    button.classList.toggle("is-visible", window.scrollY > 500);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ------------------------------------------------------------
   CONTACT FORM
------------------------------------------------------------ */

function initializeContactForm(): void {
  const form = qs<HTMLFormElement>("#fcContactForm");
  if (!form) return;

  const name = qs<HTMLInputElement>("#fcContactName");
  const email = qs<HTMLInputElement>("#fcContactEmail");
  const message = qs<HTMLTextAreaElement>("#fcContactMessage");

  qsa<HTMLElement>(".fc-input", form).forEach((input) => {
    input.addEventListener("input", () => clearFieldState(input));
  });

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    let valid = true;

    if (!name || name.value.trim().length < 2) {
      if (name) setFieldError(name, "Please enter your name.");
      valid = false;
    } else if (name) setFieldValid(name);

    if (!email || !FC_EMAIL_PATTERN.test(email.value.trim())) {
      if (email) setFieldError(email, "Please enter a valid email address.");
      valid = false;
    } else if (email) setFieldValid(email);

    if (!message || message.value.trim().length < 10) {
      if (message) setFieldError(message, "Please write at least 10 characters.");
      valid = false;
    } else if (message) setFieldValid(message);

    if (!valid) {
      showToast("Please correct the highlighted fields.", "error");
      return;
    }

    showToast("Message sent (demo) — connect a backend to deliver it.", "success");
    form.reset();
    qsa<HTMLElement>(".fc-input", form).forEach((input) => clearFieldState(input));
  });
}

/* ------------------------------------------------------------
   HOME PAGE
------------------------------------------------------------ */

function initializeHomePage(): void {
  const catGrid = qs<HTMLElement>("#fcHomeCategories");
  if (catGrid) renderCategories(catGrid, FC_CATEGORIES);

  const featured = qs<HTMLElement>("#fcFeaturedGrid");
  if (featured) renderProducts(featured, FC_PRODUCTS.slice(0, 12));

  const deals = qs<HTMLElement>("#fcDealsTrack");
  if (deals) {
    const trending = FC_PRODUCTS.slice()
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 10);
    deals.innerHTML = trending
      .map((p) => `<div class="fc-carousel__slide">${productCardHTML(p)}</div>`)
      .join("");
    refreshCartControls();
    refreshWishlistControls();
  }
}

/* ------------------------------------------------------------
   PRODUCT LISTING PAGE
------------------------------------------------------------ */

interface ListingState {
  categories: string[];
  brands: string[];
  query: string;
  maxPrice: number;
  minRating: number;
  minDiscount: number;
  inStockOnly: boolean;
  sort: string;
}

const fcListing: ListingState = {
  categories: [],
  brands: [],
  query: "",
  maxPrice: 500,
  minRating: 0,
  minDiscount: 0,
  inStockOnly: false,
  sort: "popularity",
};

function filterProducts(): Product[] {
  let items = FC_PRODUCTS.slice();

  if (fcListing.categories.length > 0) {
    items = items.filter((p) => fcListing.categories.includes(p.category));
  }
  if (fcListing.brands.length > 0) {
    items = items.filter((p) => fcListing.brands.includes(p.brand));
  }
  if (fcListing.query) {
    const q = fcListing.query.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        categoryName(p.category).toLowerCase().includes(q)
    );
  }

  items = items.filter((p) => p.price <= fcListing.maxPrice);
  items = items.filter((p) => p.rating >= fcListing.minRating);
  items = items.filter((p) => discountPercent(p) >= fcListing.minDiscount);
  if (fcListing.inStockOnly) items = items.filter((p) => p.inStock);

  return sortProducts(items);
}

function sortProducts(items: Product[]): Product[] {
  const sorted = items.slice();

  switch (fcListing.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      sorted.sort((a, b) => b.addedAt - a.addedAt);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
      break;
    case "popularity":
    default:
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
  }

  return sorted;
}

function renderListing(): void {
  const grid = qs<HTMLElement>("#fcProductGrid");
  const count = qs<HTMLElement>("#fcResultCount");
  const empty = qs<HTMLElement>("#fcListingEmpty");
  if (!grid) return;

  const items = filterProducts();

  if (count) count.textContent = String(items.length);

  if (items.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;
  renderProducts(grid, items);
}

function renderFilterSidebar(): void {
  const catWrap = qs<HTMLElement>("#fcFilterCategories");
  const brandWrap = qs<HTMLElement>("#fcFilterBrands");

  if (catWrap) {
    catWrap.innerHTML = FC_CATEGORIES.map(
      (cat) => `
      <label class="fc-check">
        <input type="checkbox" value="${cat.id}" data-filter-category />
        <span>${cat.name}</span>
        <span class="fc-check__count">${productsInCategory(cat.id).length}</span>
      </label>
    `
    ).join("");
  }

  if (brandWrap) {
    const brands = Array.from(new Set(FC_PRODUCTS.map((p) => p.brand))).sort();
    brandWrap.innerHTML = brands
      .map(
        (brand) => `
        <label class="fc-check">
          <input type="checkbox" value="${brand}" data-filter-brand />
          <span>${brand}</span>
        </label>
      `
      )
      .join("");
  }
}

function initializeListingPage(): void {
  const grid = qs<HTMLElement>("#fcProductGrid");
  if (!grid) return;

  // Seed state from the URL
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const query = params.get("q");

  if (category) fcListing.categories = [category];
  if (query) {
    fcListing.query = query;
    const searchInput = qs<HTMLInputElement>("#fcSearchInput");
    if (searchInput) searchInput.value = query;
  }

  renderFilterSidebar();

  // Reflect the URL category in the sidebar checkboxes
  qsa<HTMLInputElement>("[data-filter-category]").forEach((input) => {
    input.checked = fcListing.categories.includes(input.value);
  });

  // Heading reflects the active category
  const heading = qs<HTMLElement>("#fcListingTitle");
  if (heading && category) heading.textContent = categoryName(category);

  // Category checkboxes
  qsa<HTMLInputElement>("[data-filter-category]").forEach((input) => {
    input.addEventListener("change", () => {
      fcListing.categories = qsa<HTMLInputElement>("[data-filter-category]")
        .filter((el) => el.checked)
        .map((el) => el.value);
      renderListing();
    });
  });

  // Brand checkboxes
  qsa<HTMLInputElement>("[data-filter-brand]").forEach((input) => {
    input.addEventListener("change", () => {
      fcListing.brands = qsa<HTMLInputElement>("[data-filter-brand]")
        .filter((el) => el.checked)
        .map((el) => el.value);
      renderListing();
    });
  });

  // Price range
  const priceRange = qs<HTMLInputElement>("#fcPriceRange");
  const priceLabel = qs<HTMLElement>("#fcPriceLabel");
  if (priceRange) {
    priceRange.addEventListener("input", () => {
      fcListing.maxPrice = Number(priceRange.value);
      if (priceLabel) priceLabel.textContent = `Up to ${formatINR(fcListing.maxPrice)}`;
      renderListing();
    });
  }

  // Rating
  qsa<HTMLInputElement>("[data-filter-rating]").forEach((input) => {
    input.addEventListener("change", () => {
      fcListing.minRating = Number(input.value);
      renderListing();
    });
  });

  // Discount
  qsa<HTMLInputElement>("[data-filter-discount]").forEach((input) => {
    input.addEventListener("change", () => {
      fcListing.minDiscount = input.checked ? Number(input.value) : 0;
      renderListing();
    });
  });

  // Availability
  const stockOnly = qs<HTMLInputElement>("#fcFilterStock");
  stockOnly?.addEventListener("change", () => {
    fcListing.inStockOnly = stockOnly.checked;
    renderListing();
  });

  // Sort
  const sortSelect = qs<HTMLSelectElement>("#fcSort");
  sortSelect?.addEventListener("change", () => {
    fcListing.sort = sortSelect.value;
    renderListing();
  });

  // Reset
  const reset = (): void => {
    fcListing.categories = [];
    fcListing.brands = [];
    fcListing.query = "";
    fcListing.maxPrice = 500;
    fcListing.minRating = 0;
    fcListing.minDiscount = 0;
    fcListing.inStockOnly = false;
    fcListing.sort = "popularity";

    qsa<HTMLInputElement>("[data-filter-category], [data-filter-brand]").forEach((el) => {
      el.checked = false;
    });
    qsa<HTMLInputElement>("[data-filter-rating]").forEach((el) => {
      el.checked = el.value === "0";
    });
    qsa<HTMLInputElement>("[data-filter-discount]").forEach((el) => {
      el.checked = false;
    });
    if (priceRange) priceRange.value = "500";
    if (priceLabel) priceLabel.textContent = "Up to ₹500";
    if (stockOnly) stockOnly.checked = false;
    if (sortSelect) sortSelect.value = "popularity";

    renderListing();
  };

  qs<HTMLElement>("#fcFilterReset")?.addEventListener("click", reset);
  qs<HTMLElement>("#fcFilterResetMobile")?.addEventListener("click", reset);

  // Mobile filter offcanvas
  const offcanvasEl = qs<HTMLElement>("#fcFilterOffcanvas");
  const filterBtn = qs<HTMLButtonElement>("#fcFilterBtn");
  const offcanvasClose = qs<HTMLElement>("#fcFilterClose");

  filterBtn?.addEventListener("click", () => offcanvasEl?.classList.add("is-open"));
  offcanvasClose?.addEventListener("click", () => offcanvasEl?.classList.remove("is-open"));
  qs<HTMLElement>("#fcFilterApply")?.addEventListener("click", () =>
    offcanvasEl?.classList.remove("is-open")
  );
  offcanvasEl?.addEventListener("click", (event: MouseEvent) => {
    if (event.target === offcanvasEl) offcanvasEl.classList.remove("is-open");
  });

  renderListing();
}

/* ------------------------------------------------------------
   PRODUCT DETAILS PAGE
------------------------------------------------------------ */

let fcPdProduct: Product | null = null;
let fcPdMultiplier = 1;

function renderProductDetails(): void {
  const root = qs<HTMLElement>("#fcProductDetail");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") ?? FC_PRODUCTS[0].id;
  const product = getProduct(id);

  if (!product) {
    root.innerHTML = `
      <div class="fc-empty">
        <i class="bi bi-box-seam"></i>
        <h3>Product not found</h3>
        <p>That product may have been removed.</p>
        <a href="products.html" class="fc-btn fc-btn--primary">Browse Products</a>
      </div>`;
    return;
  }

  fcPdProduct = product;
  const off = discountPercent(product);

  document.title = `${product.name} — FreshCart`;

  root.innerHTML = `
    <div class="fc-pd">
      <div class="fc-pd__gallery">
        <div class="fc-pd__stage" id="fcPdStage">
          <img id="fcPdImage" src="${product.images[0]}" alt="${product.name}" width="900" height="900" />
        </div>
        <div class="fc-pd__thumbs" id="fcPdThumbs">
          ${product.images
            .map(
              (src, i) =>
                `<button class="fc-pd__thumb ${i === 0 ? "is-active" : ""}" type="button" data-thumb="${i}" aria-label="View image ${i + 1}">
                   <img src="${src}" alt="" loading="lazy" width="68" height="68" />
                 </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="fc-pd__info">
        <h1 class="fc-pd__title">${product.name}</h1>
        <p class="fc-pd__brand">by ${product.brand} · ${categoryName(product.category)}</p>

        <div class="fc-pd__rating">
          <i class="bi bi-star-fill"></i> ${product.rating.toFixed(1)} · ${product.reviews} reviews
        </div>

        <div class="fc-pd__price">
          <strong id="fcPdPrice">${formatINR(product.price)}</strong>
          ${product.mrp > product.price ? `<s>${formatINR(product.mrp)}</s>` : ""}
        </div>
        ${off > 0 ? `<p class="fc-pd__save">You save ${formatINR(product.mrp - product.price)} (${off}% off)</p>` : ""}

        <div class="fc-pd__row">
          <span class="fc-pd__label">Pack size</span>
          <div class="fc-chips" id="fcPdPacks">
            <button class="fc-chip is-active" type="button" data-pack="1">${product.weight}</button>
            <button class="fc-chip" type="button" data-pack="2">2 × ${product.weight}</button>
            <button class="fc-chip" type="button" data-pack="3">3 × ${product.weight}</button>
          </div>
        </div>

        <div class="fc-pd__row">
          <span class="fc-pd__label">Availability</span>
          <span class="fc-badge ${product.inStock ? "fc-badge--soft" : "fc-badge--discount"}">
            ${product.inStock ? "In stock" : "Out of stock"}
          </span>
        </div>

        <div class="fc-pd__actions">
          <button class="fc-btn fc-btn--primary" type="button" id="fcPdAdd" ${product.inStock ? "" : "disabled"}>
            <i class="bi bi-bag-plus"></i> Add to Cart
          </button>
          <button class="fc-btn fc-btn--outline" type="button" id="fcPdBuy" ${product.inStock ? "" : "disabled"}>
            Buy Now
          </button>
        </div>

        <div class="fc-pd__row">
          <span class="fc-pd__label">Check delivery availability</span>
          <div class="fc-pincheck">
            <input type="text" id="fcPinInput" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN code" aria-label="PIN code" />
            <button class="fc-btn fc-btn--dark fc-btn--sm" type="button" id="fcPinCheck">Check</button>
          </div>
          <p class="fc-pincheck__result" id="fcPinResult"></p>
        </div>

        <div class="fc-pd__tabs" role="tablist">
          <button class="fc-tab is-active" type="button" data-tab="desc" role="tab">Description</button>
          <button class="fc-tab" type="button" data-tab="info" role="tab">Product Info</button>
          <button class="fc-tab" type="button" data-tab="reviews" role="tab">Reviews (${product.reviews})</button>
        </div>

        <div class="fc-panel" data-panel="desc">
          <p>${product.description}</p>
          <h3>Why you'll love it</h3>
          <ul>
            <li>Sourced from trusted suppliers and quality-checked on arrival</li>
            <li>Packed hygienically and delivered in temperature-safe bags</li>
            <li>Backed by our freshness guarantee — not happy? We'll refund it</li>
          </ul>
        </div>

        <div class="fc-panel" data-panel="info" hidden>
          <table class="fc-spec">
            <tbody>
              <tr><th>Brand</th><td>${product.brand}</td></tr>
              <tr><th>Net quantity</th><td>${product.weight}</td></tr>
              <tr><th>Category</th><td>${categoryName(product.category)}</td></tr>
              <tr><th>Country of origin</th><td>India</td></tr>
              <tr><th>Storage</th><td>Store in a cool, dry place</td></tr>
              <tr><th>Customer rating</th><td>${product.rating.toFixed(1)} / 5 (${product.reviews} reviews)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="fc-panel" data-panel="reviews" hidden>
          ${[
            { name: "Ritika S.", stars: 5, date: "2 days ago", text: "Arrived fresh and well packed. Exactly as described — will order again." },
            { name: "Aman K.", stars: 4, date: "1 week ago", text: "Good quality for the price. Delivery was quick and the packaging was neat." },
            { name: "Priya M.", stars: 5, date: "2 weeks ago", text: "Been buying this every week now. Consistent quality, no complaints." },
          ]
            .map(
              (review) => `
              <div class="fc-review">
                <div class="fc-review__head">
                  <img class="fc-review__avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="" loading="lazy" width="34" height="34" />
                  <span class="fc-review__name">${review.name}</span>
                  <span class="fc-review__stars">${"★".repeat(review.stars)}</span>
                  <span class="fc-review__date">${review.date}</span>
                </div>
                <p class="fc-review__text">${review.text}</p>
              </div>
            `
            )
            .join("")}
          <p style="margin-top:.8rem;font-size:.74rem">Sample reviews shown for demonstration.</p>
        </div>
      </div>
    </div>
  `;

  // Related products
  const relatedWrap = qs<HTMLElement>("#fcRelatedGrid");
  if (relatedWrap) {
    const related = FC_PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
    renderProducts(relatedWrap, related);
  }

  bindProductDetailEvents(product);
}

function bindProductDetailEvents(product: Product): void {
  // Thumbnail gallery
  qsa<HTMLButtonElement>("[data-thumb]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const index = Number(thumb.dataset.thumb ?? "0");
      const image = qs<HTMLImageElement>("#fcPdImage");
      if (image) image.src = product.images[index];
      qsa<HTMLElement>("[data-thumb]").forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");
    });
  });

  // Zoom on the stage
  const stage = qs<HTMLElement>("#fcPdStage");
  stage?.addEventListener("click", () => stage.classList.toggle("is-zoomed"));

  // Pack size
  qsa<HTMLButtonElement>("[data-pack]").forEach((chip) => {
    chip.addEventListener("click", () => {
      fcPdMultiplier = Number(chip.dataset.pack ?? "1");
      qsa<HTMLElement>("[data-pack]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      const priceEl = qs<HTMLElement>("#fcPdPrice");
      if (priceEl) priceEl.textContent = formatINR(product.price * fcPdMultiplier);
    });
  });

  // Add to cart / buy now
  qs<HTMLElement>("#fcPdAdd")?.addEventListener("click", () => {
    addToCart(product.id, fcPdMultiplier);
  });

  qs<HTMLElement>("#fcPdBuy")?.addEventListener("click", () => {
    addToCart(product.id, fcPdMultiplier);
    window.setTimeout(() => {
      window.location.href = "checkout.html";
    }, 400);
  });

  // PIN availability check (demo)
  qs<HTMLElement>("#fcPinCheck")?.addEventListener("click", () => {
    const input = qs<HTMLInputElement>("#fcPinInput");
    const result = qs<HTMLElement>("#fcPinResult");
    if (!input || !result) return;

    const pin = input.value.trim();
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      result.textContent = "Please enter a valid 6-digit PIN code.";
      result.className = "fc-pincheck__result is-bad";
      return;
    }

    const serviceable = /^[1-6]/.test(pin);
    result.textContent = serviceable
      ? `Deliverable to ${pin} — express delivery available. (Demo check)`
      : `Sorry, we don't deliver to ${pin} yet. (Demo check)`;
    result.className = `fc-pincheck__result ${serviceable ? "is-ok" : "is-bad"}`;
  });

  // Tabs
  qsa<HTMLButtonElement>("[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.tab;
      qsa<HTMLElement>("[data-tab]").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      qsa<HTMLElement>("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== key;
      });
    });
  });
}

/* ------------------------------------------------------------
   BOOT
------------------------------------------------------------ */

function initializeFooterYear(): void {
  const year = qs<HTMLElement>("#fcYear");
  if (year) year.textContent = String(new Date().getFullYear());
}

function boot(): void {
  // Shared state
  loadCartState();
  loadWishlistState();

  // Global behaviour
  initImageFallbacks();
  initializeNavigation();
  initializeSearch();
  initializeCountdown();
  initializeNewsletter();
  initializeBackToTop();
  initializeContactForm();

  // Cart, wishlist & address book
  initCartActions();
  initWishlistActions();
  initAddressBook();

  // Page controllers render their dynamic content first…
  initializeHomePage();
  initializeListingPage();
  renderProductDetails();
  initCheckout();
  renderOrdersPage();
  initTracking();
  renderWishlistPage();

  // …so carousels and reveal observers see the final DOM.
  initializeCarousels();
  initializeScrollAnimations();
  initializeCounters();

  // Sync UI with persisted state
  refreshCartUI();
  refreshWishlistUI();
  initializeFooterYear();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
