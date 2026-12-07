/* ============================================================
   FOODORA — main.ts
   Premium restaurant website — all interactive behaviour.
   ------------------------------------------------------------
   Sections:
     1.  Types & data
     2.  Utilities (DOM, toast, formatting)
     3.  Header: sticky, mobile nav, search
     4.  Scroll spy (active nav link)
     5.  Reveal-on-scroll (IntersectionObserver)
     6.  Animated counters
     7.  Generic carousel
     8.  Menu: render, filter, sort, search
     9.  Cart (add, qty, remove, totals, persistence)
     10. Wishlist
     11. Gallery lightbox
     12. Forms validation
     13. Newsletter
     14. Back to top
     15. Bootstrap carousel visibility handling
     16. Boot
============================================================ */

/* ------------------------------------------------------------
   0. GLOBAL DECLARATIONS
   Bootstrap is loaded from a CDN as a UMD bundle, so we describe
   only the small surface this project actually uses.
------------------------------------------------------------ */

interface Window {
  bootstrap?: {
    Carousel: {
      getOrCreateInstance(
        el: Element,
        options?: Record<string, unknown>
      ): { pause(): void; cycle(): void; next(): void; prev(): void };
    };
    Offcanvas: {
      getOrCreateInstance(
        el: Element,
        options?: Record<string, unknown>
      ): { show(): void; hide(): void };
    };
  };
}

/* ------------------------------------------------------------
   1. TYPES & DATA
------------------------------------------------------------ */

type Meal = "breakfast" | "lunch" | "dinner";
type Category = "burgers" | "pizza" | "pasta" | "indian" | "desserts" | "beverages" | "breakfast" | "specials";
type FilterKey =
  | "all"
  | "breakfast"
  | "lunch"
  | "dinner"
  | "vegetarian"
  | "non-vegetarian"
  | "desserts"
  | "beverages";
type SortKey = "default" | "price-asc" | "price-desc" | "popularity" | "rating";

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  veg: boolean;
  popular: boolean;
  category: Category;
  meals: Meal[];
}

interface CartLine {
  id: number;
  qty: number;
}

interface MenuState {
  filter: FilterKey;
  category: Category | null;
  sort: SortKey;
  query: string;
}

const IMG = (id: string, w: number): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Master dish catalogue. */
const FOOD_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: "Classic Cheese Burger",
    description: "Flame-grilled patty, aged cheddar, crisp lettuce and our signature house sauce.",
    price: 199,
    image: IMG("photo-1568901346375-23c9450c58cd", 700),
    rating: 4.8,
    reviews: 412,
    veg: false,
    popular: true,
    category: "burgers",
    meals: ["lunch", "dinner"],
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description: "Wood-fired thin crust, San Marzano tomato, fresh mozzarella and basil.",
    price: 249,
    image: IMG("photo-1513104890138-7c749659a591", 700),
    rating: 4.9,
    reviews: 528,
    veg: true,
    popular: true,
    category: "pizza",
    meals: ["lunch", "dinner"],
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    description: "Fettuccine tossed in silky parmesan cream with roasted garlic and herbs.",
    price: 229,
    image: IMG("photo-1473093295043-cdd812d0e601", 700),
    rating: 4.7,
    reviews: 286,
    veg: true,
    popular: false,
    category: "pasta",
    meals: ["lunch", "dinner"],
  },
  {
    id: 4,
    name: "Crispy Chicken Burger",
    description: "Buttermilk-fried chicken thigh, pickled slaw and smoky chipotle mayo.",
    price: 249,
    image: IMG("photo-1606755962773-d324e0a13086", 700),
    rating: 4.8,
    reviews: 371,
    veg: false,
    popular: true,
    category: "burgers",
    meals: ["lunch", "dinner"],
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    description: "Warm fudge brownie with a molten centre, served with vanilla bean ice cream.",
    price: 149,
    image: IMG("photo-1606313564200-e75d5e30476c", 700),
    rating: 4.9,
    reviews: 604,
    veg: true,
    popular: true,
    category: "desserts",
    meals: ["lunch", "dinner"],
  },
  {
    id: 6,
    name: "Fresh Strawberry Shake",
    description: "Hand-blended strawberries, cold milk and a swirl of whipped cream.",
    price: 129,
    image: IMG("photo-1553530666-ba11a7da3888", 700),
    rating: 4.6,
    reviews: 198,
    veg: true,
    popular: false,
    category: "beverages",
    meals: ["breakfast", "lunch"],
  },
  {
    id: 7,
    name: "Paneer Tikka Pizza",
    description: "Tandoori-spiced paneer, capsicum, onion and mint drizzle on a crisp base.",
    price: 279,
    image: IMG("photo-1565299624946-b28f40a0ae38", 700),
    rating: 4.7,
    reviews: 243,
    veg: true,
    popular: false,
    category: "pizza",
    meals: ["lunch", "dinner"],
  },
  {
    id: 8,
    name: "Veg Supreme Burger",
    description: "Spiced vegetable patty, avocado, tomato and crunchy lettuce in a brioche bun.",
    price: 189,
    image: IMG("photo-1520072959219-c595dc870360", 700),
    rating: 4.5,
    reviews: 167,
    veg: true,
    popular: false,
    category: "burgers",
    meals: ["lunch", "dinner"],
  },
  {
    id: 9,
    name: "Tandoori Chicken Platter",
    description: "Char-grilled chicken marinated overnight in yoghurt and warm spices.",
    price: 329,
    image: IMG("photo-1585937421612-70a008356fbe", 700),
    rating: 4.8,
    reviews: 312,
    veg: false,
    popular: true,
    category: "indian",
    meals: ["lunch", "dinner"],
  },
  {
    id: 10,
    name: "Blueberry Cheesecake",
    description: "Velvety baked cheesecake on a buttery biscuit base with blueberry compote.",
    price: 179,
    image: IMG("photo-1551024506-0bccd828d307", 700),
    rating: 4.9,
    reviews: 455,
    veg: true,
    popular: false,
    category: "desserts",
    meals: ["lunch", "dinner"],
  },
  {
    id: 11,
    name: "Masala Chai Latte",
    description: "Slow-brewed Assam tea with cardamom, ginger and steamed milk.",
    price: 89,
    image: IMG("photo-1544145945-f90425340c7e", 700),
    rating: 4.6,
    reviews: 221,
    veg: true,
    popular: false,
    category: "beverages",
    meals: ["breakfast"],
  },
  {
    id: 12,
    name: "Avocado Sourdough Toast",
    description: "Smashed avocado, chilli flakes, lime and poached egg on toasted sourdough.",
    price: 159,
    image: IMG("photo-1512621776951-a57141f2eefd", 700),
    rating: 4.7,
    reviews: 189,
    veg: true,
    popular: false,
    category: "breakfast",
    meals: ["breakfast", "lunch"],
  },
  {
    id: 13,
    name: "Herb Crusted Signature Steak",
    description: "24-hour marinated steak, rosemary butter, truffle mash and seasonal greens.",
    price: 449,
    image: IMG("photo-1544025162-d76694265947", 700),
    rating: 5.0,
    reviews: 320,
    veg: false,
    popular: true,
    category: "specials",
    meals: ["lunch", "dinner"],
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  burgers: "Burgers",
  pizza: "Pizza",
  pasta: "Pasta",
  indian: "Indian Food",
  desserts: "Desserts",
  beverages: "Beverages",
  breakfast: "Breakfast",
  specials: "Chef's Specials",
};

const DELIVERY_FEE = 49;
const FREE_DELIVERY_THRESHOLD = 499;
const CART_STORAGE_KEY = "foodora.cart.v1";

/* ------------------------------------------------------------
   2. UTILITIES
------------------------------------------------------------ */

/** Typed query selector for a single element. */
function qs<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

/** Typed query selector returning an array. */
function qsa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Format a number as Indian rupees. */
function formatPrice(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

/** Render a 5-star rating as icon markup. */
function starMarkup(rating: number): string {
  let html = "";
  for (let i = 1; i <= 5; i += 1) {
    if (rating >= i) html += '<i class="bi bi-star-fill"></i>';
    else if (rating >= i - 0.5) html += '<i class="bi bi-star-half"></i>';
    else html += '<i class="bi bi-star"></i>';
  }
  return html;
}

type ToastKind = "success" | "error" | "info";

/** Show a floating toast notification. */
function showToast(message: string, kind: ToastKind = "success"): void {
  const stack = qs<HTMLElement>("#foodoraToastStack");
  if (!stack) return;

  const icons: Record<ToastKind, string> = {
    success: "bi-check-circle-fill",
    error: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill",
  };

  const toast = document.createElement("div");
  toast.className = `foodora-toast foodora-toast--${kind}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<i class="bi ${icons[kind]}"></i><span>${message}</span>`;
  stack.appendChild(toast);

  // Trigger the entrance transition on the next frame.
  requestAnimationFrame(() => toast.classList.add("is-visible"));

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 400);
  }, 2800);
}

/** Smoothly scroll to an element, accounting for the sticky header. */
function scrollToSection(id: string): void {
  const target = qs<HTMLElement>(id);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ------------------------------------------------------------
   3. HEADER: STICKY, MOBILE NAV, SEARCH
------------------------------------------------------------ */

function initHeader(): void {
  const header = qs<HTMLElement>("#foodoraHeader");
  const burger = qs<HTMLButtonElement>("#foodoraMenuToggle");
  const nav = qs<HTMLElement>("#foodoraNav");
  const backdrop = qs<HTMLElement>("#foodoraNavBackdrop");
  const searchToggle = qs<HTMLButtonElement>("#foodoraSearchToggle");
  const searchBar = qs<HTMLElement>("#foodoraSearchBar");
  const searchClose = qs<HTMLButtonElement>("#foodoraSearchClose");
  const searchInput = qs<HTMLInputElement>("#foodoraSearchInput");
  const searchForm = qs<HTMLFormElement>("#foodoraSearchForm");

  /* --- Sticky header state --- */
  const onScroll = (): void => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- Mobile navigation --- */
  const setNav = (open: boolean): void => {
    if (!nav || !burger || !backdrop) return;
    nav.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("foodora-no-scroll", open);
  };

  burger?.addEventListener("click", () => {
    setNav(!nav?.classList.contains("is-open"));
  });
  backdrop?.addEventListener("click", () => setNav(false));

  // Close the mobile menu after choosing a destination.
  qsa<HTMLAnchorElement>(".foodora-nav__link, .foodora-nav__cta").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  // Close on Escape.
  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") setNav(false);
  });

  // Reset state when resizing back to desktop.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) setNav(false);
  });

  /* --- Search panel --- */
  const setSearch = (open: boolean): void => {
    if (!searchBar || !searchToggle) return;
    searchBar.classList.toggle("is-open", open);
    searchToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      window.setTimeout(() => searchInput?.focus(), 220);
    }
  };

  searchToggle?.addEventListener("click", () => {
    setSearch(!searchBar?.classList.contains("is-open"));
  });
  searchClose?.addEventListener("click", () => setSearch(false));

  searchForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const value = searchInput?.value.trim() ?? "";
    if (!value) {
      showToast("Type something to search for.", "info");
      return;
    }
    menuState.query = value;
    const menuSearch = qs<HTMLInputElement>("#foodoraMenuSearch");
    if (menuSearch) menuSearch.value = value;
    renderMenu();
    setSearch(false);
    scrollToSection("#menu");
  });

  // Live search as the user types.
  searchInput?.addEventListener("input", () => {
    menuState.query = searchInput.value.trim();
    renderMenu();
  });
}

/* ------------------------------------------------------------
   4. SCROLL SPY
------------------------------------------------------------ */

function initScrollSpy(): void {
  const links = qsa<HTMLAnchorElement>(".foodora-nav__link");
  const sections = links
    .map((link) => {
      const id = link.getAttribute("href");
      return id ? qs<HTMLElement>(id) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ------------------------------------------------------------
   5. REVEAL ON SCROLL
------------------------------------------------------------ */

function initReveal(): void {
  const elements = qsa<HTMLElement>(".foodora-reveal");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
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
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   6. ANIMATED COUNTERS
------------------------------------------------------------ */

function initCounters(): void {
  const counters = qsa<HTMLElement>(".foodora-counter");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.target ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic for a natural finish.
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    counters.forEach((el) => {
      el.textContent = `${el.dataset.target ?? "0"}${el.dataset.suffix ?? ""}`;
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
   7. GENERIC CAROUSEL
------------------------------------------------------------ */

class FoodoraCarousel {
  private readonly root: HTMLElement;
  private readonly track: HTMLElement;
  private readonly slides: HTMLElement[];
  private readonly dotsWrap: HTMLElement | null;
  private readonly prevBtn: HTMLButtonElement | null;
  private readonly nextBtn: HTMLButtonElement | null;
  private readonly autoplayMs: number;

  private index = 0;
  private perView = 1;
  private timer: number | null = null;
  private pointerStartX = 0;
  private pointerDelta = 0;

  constructor(root: HTMLElement) {
    this.root = root;
    this.track = root.querySelector<HTMLElement>(".foodora-carousel__track") as HTMLElement;
    this.slides = Array.from(root.querySelectorAll<HTMLElement>(".foodora-carousel__slide"));
    this.dotsWrap = root.querySelector<HTMLElement>("[data-carousel-dots]");
    this.prevBtn = root.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    this.nextBtn = root.querySelector<HTMLButtonElement>("[data-carousel-next]");
    this.autoplayMs = Number(root.dataset.autoplay ?? "0");

    if (!this.track || this.slides.length === 0) return;

    this.bind();
    this.buildDots();
    this.refresh();
    this.startAutoplay();
  }

  /** Number of slides visible at the current breakpoint. */
  private computePerView(): number {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1200) return 2;
    return 3;
  }

  private get maxIndex(): number {
    return Math.max(0, this.slides.length - this.perView);
  }

  private bind(): void {
    this.prevBtn?.addEventListener("click", () => {
      this.goTo(this.index - 1);
      this.restartAutoplay();
    });
    this.nextBtn?.addEventListener("click", () => {
      this.goTo(this.index + 1);
      this.restartAutoplay();
    });

    window.addEventListener("resize", () => this.refresh());

    // Pause while the pointer is over the carousel.
    this.root.addEventListener("mouseenter", () => this.stopAutoplay());
    this.root.addEventListener("mouseleave", () => this.startAutoplay());

    // Touch / pointer swipe support.
    const viewport = this.root.querySelector<HTMLElement>(".foodora-carousel__viewport");
    if (viewport) {
      viewport.addEventListener("pointerdown", (event: PointerEvent) => {
        this.pointerStartX = event.clientX;
        this.pointerDelta = 0;
        this.stopAutoplay();
      });
      viewport.addEventListener("pointermove", (event: PointerEvent) => {
        if (this.pointerStartX === 0) return;
        this.pointerDelta = event.clientX - this.pointerStartX;
      });
      const end = (): void => {
        if (Math.abs(this.pointerDelta) > 50) {
          this.goTo(this.index + (this.pointerDelta < 0 ? 1 : -1));
        }
        this.pointerStartX = 0;
        this.pointerDelta = 0;
        this.startAutoplay();
      };
      viewport.addEventListener("pointerup", end);
      viewport.addEventListener("pointercancel", end);
      viewport.addEventListener("pointerleave", end);
    }
  }

  private buildDots(): void {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";
    for (let i = 0; i <= this.maxIndex; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "foodora-carousel__dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        this.goTo(i);
        this.restartAutoplay();
      });
      this.dotsWrap.appendChild(dot);
    }
  }

  private refresh(): void {
    const nextPerView = this.computePerView();
    if (nextPerView !== this.perView) {
      this.perView = nextPerView;
      this.buildDots();
    }
    this.index = Math.min(this.index, this.maxIndex);
    this.render();
  }

  private render(): void {
    const offset = (this.index * 100) / this.perView;
    this.track.style.transform = `translate3d(-${offset}%, 0, 0)`;

    if (this.dotsWrap) {
      qsa<HTMLButtonElement>(".foodora-carousel__dot", this.dotsWrap).forEach((dot, i) => {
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

  private stopAutoplay(): void {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
  }

  private restartAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }
}

function initCarousels(): void {
  qsa<HTMLElement>(".foodora-carousel").forEach((el) => new FoodoraCarousel(el));
}

/* ------------------------------------------------------------
   8. MENU: RENDER, FILTER, SORT, SEARCH
------------------------------------------------------------ */

const menuState: MenuState = {
  filter: "all",
  category: null,
  sort: "default",
  query: "",
};

/** Apply the active filter, category, search query and sort order. */
function getVisibleItems(): FoodItem[] {
  let items = FOOD_ITEMS.slice();

  // Category filter (from the category cards).
  if (menuState.category) {
    items = items.filter((item) => item.category === menuState.category);
  }

  // Pill filter.
  switch (menuState.filter) {
    case "vegetarian":
      items = items.filter((item) => item.veg);
      break;
    case "non-vegetarian":
      items = items.filter((item) => !item.veg);
      break;
    case "desserts":
      items = items.filter((item) => item.category === "desserts");
      break;
    case "beverages":
      items = items.filter((item) => item.category === "beverages");
      break;
    case "breakfast":
    case "lunch":
    case "dinner":
      items = items.filter((item) => item.meals.includes(menuState.filter as Meal));
      break;
    case "all":
    default:
      break;
  }

  // Search query.
  const query = menuState.query.toLowerCase();
  if (query) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (CATEGORY_LABELS[item.category] ?? "").toLowerCase().includes(query)
    );
  }

  // Sorting.
  switch (menuState.sort) {
    case "price-asc":
      items.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      items.sort((a, b) => b.price - a.price);
      break;
    case "popularity":
      items.sort((a, b) => Number(b.popular) - Number(a.popular) || b.reviews - a.reviews);
      break;
    case "rating":
      items.sort((a, b) => b.rating - a.rating);
      break;
    case "default":
    default:
      break;
  }

  return items;
}

/** Build the markup for one dish card. */
function dishCard(item: FoodItem): string {
  return `
    <div class="col-6 col-lg-3">
      <article class="foodora-dish" data-id="${item.id}">
        <div class="foodora-dish__media">
          <img class="foodora-dish__img" src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.popular ? '<span class="foodora-dish__badge">Popular</span>' : ""}
          <button class="foodora-dish__wish" type="button" data-wish="${item.id}"
                  aria-label="Add ${item.name} to wishlist" aria-pressed="false">
            <i class="bi bi-heart"></i>
          </button>
          <span class="foodora-dish__veg ${item.veg ? "is-veg" : "is-nonveg"}"
                title="${item.veg ? "Vegetarian" : "Non-vegetarian"}"><span></span></span>
        </div>
        <div class="foodora-dish__body">
          <div class="foodora-dish__rating">
            ${starMarkup(item.rating)}<span>${item.rating.toFixed(1)} (${item.reviews})</span>
          </div>
          <h3 class="foodora-dish__name">${item.name}</h3>
          <p class="foodora-dish__desc">${item.description}</p>
          <div class="foodora-dish__footer">
            <span class="foodora-dish__price">${formatPrice(item.price)}</span>
            <button class="foodora-btn foodora-btn--cart" type="button" data-add="${item.id}">
              <i class="bi bi-plus-lg"></i> <span>Add</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

/** Render the dish grid for the current state. */
function renderMenu(): void {
  const grid = qs<HTMLElement>("#foodoraMenuGrid");
  const empty = qs<HTMLElement>("#foodoraMenuEmpty");
  const status = qs<HTMLElement>("#foodoraMenuStatus");
  if (!grid) return;

  const items = getVisibleItems();

  grid.innerHTML = items.map(dishCard).join("");

  if (empty) empty.hidden = items.length > 0;

  if (status) {
    const parts: string[] = [];
    parts.push(`Showing <strong>${items.length}</strong> ${items.length === 1 ? "dish" : "dishes"}`);
    if (menuState.category) parts.push(`in <strong>${CATEGORY_LABELS[menuState.category] ?? menuState.category}</strong>`);
    if (menuState.query) parts.push(`matching "<strong>${menuState.query}</strong>"`);
    status.innerHTML = parts.join(" ");
  }

  // Keep wishlist state in sync after a re-render.
  syncWishlistUI();
}

function initMenuControls(): void {
  const filters = qsa<HTMLButtonElement>(".foodora-filter");
  const sort = qs<HTMLSelectElement>("#foodoraSort");
  const reset = qs<HTMLButtonElement>("#foodoraResetFilters");
  const categoryButtons = qsa<HTMLButtonElement>(".foodora-category");
  const menuSearch = qs<HTMLInputElement>("#foodoraMenuSearch");

  // In-menu search field.
  menuSearch?.addEventListener("input", () => {
    menuState.query = menuSearch.value.trim();
    renderMenu();
  });

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      button.classList.add("is-active");
      menuState.filter = (button.dataset.filter as FilterKey) ?? "all";
      // Choosing a pill clears the category-card filter.
      menuState.category = null;
      renderMenu();
    });
  });

  sort?.addEventListener("change", () => {
    menuState.sort = (sort.value as SortKey) ?? "default";
    renderMenu();
  });

  reset?.addEventListener("click", () => {
    menuState.filter = "all";
    menuState.category = null;
    menuState.sort = "default";
    menuState.query = "";
    filters.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
    if (sort) sort.value = "default";
    const searchInput = qs<HTMLInputElement>("#foodoraSearchInput");
    if (searchInput) searchInput.value = "";
    if (menuSearch) menuSearch.value = "";
    renderMenu();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category as Category | undefined;
      if (!category) return;
      menuState.category = category;
      menuState.filter = "all";
      filters.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
      renderMenu();
      scrollToSection("#menu");
      showToast(`Showing ${CATEGORY_LABELS[category] ?? category}`, "info");
    });
  });
}

/* ------------------------------------------------------------
   9. CART
------------------------------------------------------------ */

let cart: CartLine[] = [];

function loadCart(): void {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    cart = parsed
      .filter((line): line is CartLine =>
        typeof line === "object" &&
        line !== null &&
        typeof (line as CartLine).id === "number" &&
        typeof (line as CartLine).qty === "number"
      )
      .filter((line) => FOOD_ITEMS.some((item) => item.id === line.id));
  } catch {
    cart = [];
  }
}

function saveCart(): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    /* Storage may be unavailable — the cart still works in memory. */
  }
}

function findItem(id: number): FoodItem | undefined {
  return FOOD_ITEMS.find((item) => item.id === id);
}

function cartCount(): number {
  return cart.reduce((total, line) => total + line.qty, 0);
}

function cartSubtotal(): number {
  return cart.reduce((total, line) => {
    const item = findItem(line.id);
    return item ? total + item.price * line.qty : total;
  }, 0);
}

function cartDelivery(): number {
  const subtotal = cartSubtotal();
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

function addToCart(id: number, qty = 1): void {
  const item = findItem(id);
  if (!item) return;

  const existing = cart.find((line) => line.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });

  saveCart();
  renderCart();
  bumpCartBadge();
  showToast(`${item.name} added to your cart`, "success");
}

function changeQty(id: number, delta: number): void {
  const line = cart.find((entry) => entry.id === id);
  if (!line) return;

  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter((entry) => entry.id !== id);

  saveCart();
  renderCart();
}

function removeFromCart(id: number): void {
  const item = findItem(id);
  cart = cart.filter((line) => line.id !== id);
  saveCart();
  renderCart();
  if (item) showToast(`${item.name} removed from cart`, "info");
}

function bumpCartBadge(): void {
  const badge = qs<HTMLElement>("#foodoraCartCount");
  if (!badge) return;
  badge.classList.remove("is-bump");
  // Force a reflow so the animation can restart.
  void badge.offsetWidth;
  badge.classList.add("is-bump");
}

function renderCart(): void {
  const itemsWrap = qs<HTMLElement>("#foodoraCartItems");
  const emptyState = qs<HTMLElement>("#foodoraCartEmpty");
  const footer = qs<HTMLElement>("#foodoraCartFooter");
  const badge = qs<HTMLElement>("#foodoraCartCount");
  const subtotalEl = qs<HTMLElement>("#foodoraCartSubtotal");
  const deliveryEl = qs<HTMLElement>("#foodoraCartDelivery");
  const totalEl = qs<HTMLElement>("#foodoraCartTotal");

  if (badge) badge.textContent = String(cartCount());

  if (!itemsWrap) return;

  if (cart.length === 0) {
    itemsWrap.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
    if (footer) footer.hidden = true;
    return;
  }

  if (emptyState) emptyState.hidden = true;
  if (footer) footer.hidden = false;

  itemsWrap.innerHTML = cart
    .map((line) => {
      const item = findItem(line.id);
      if (!item) return "";
      return `
        <div class="foodora-cart-item" data-cart-id="${item.id}">
          <img class="foodora-cart-item__img" src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="foodora-cart-item__info">
            <h4 class="foodora-cart-item__name">${item.name}</h4>
            <span class="foodora-cart-item__price">${formatPrice(item.price)}</span>
            <div class="foodora-cart-item__controls">
              <div class="foodora-qty">
                <button type="button" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">
                  <i class="bi bi-dash-lg"></i>
                </button>
                <span>${line.qty}</span>
                <button type="button" data-qty="1" data-id="${item.id}" aria-label="Increase quantity">
                  <i class="bi bi-plus-lg"></i>
                </button>
              </div>
              <button class="foodora-cart-item__remove" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const subtotal = cartSubtotal();
  const delivery = cartDelivery();

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (deliveryEl) deliveryEl.textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  if (totalEl) totalEl.textContent = formatPrice(subtotal + delivery);
}

function initCart(): void {
  const cartToggle = qs<HTMLButtonElement>("#foodoraCartToggle");
  const panel = qs<HTMLElement>("#foodoraCartPanel");
  const clearBtn = qs<HTMLButtonElement>("#foodoraClearCart");
  const checkoutBtn = qs<HTMLButtonElement>("#foodoraCheckoutBtn");

  // Open the offcanvas cart.
  cartToggle?.addEventListener("click", () => {
    if (!panel) return;
    const instance = window.bootstrap?.Offcanvas.getOrCreateInstance(panel);
    instance?.show();
  });

  // Delegated clicks for add / quantity / remove.
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const addBtn = target.closest<HTMLElement>("[data-add]");
    if (addBtn) {
      const id = Number(addBtn.dataset.add);
      if (!Number.isNaN(id)) {
        addToCart(id);
        addBtn.classList.add("is-added");
        window.setTimeout(() => addBtn.classList.remove("is-added"), 900);
      }
      return;
    }

    const qtyBtn = target.closest<HTMLElement>("[data-qty]");
    if (qtyBtn) {
      const id = Number(qtyBtn.dataset.id);
      const delta = Number(qtyBtn.dataset.qty);
      if (!Number.isNaN(id) && !Number.isNaN(delta)) changeQty(id, delta);
      return;
    }

    const removeBtn = target.closest<HTMLElement>("[data-remove]");
    if (removeBtn) {
      const id = Number(removeBtn.dataset.remove);
      if (!Number.isNaN(id)) removeFromCart(id);
    }
  });

  clearBtn?.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    renderCart();
    showToast("Cart cleared", "info");
  });

  checkoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) return;
    showToast("This is a demo — checkout is not connected to a payment provider.", "info");
  });

  loadCart();
  renderCart();
}

/* ------------------------------------------------------------
   10. WISHLIST
------------------------------------------------------------ */

const wishlist = new Set<number>();

function syncWishlistUI(): void {
  qsa<HTMLButtonElement>("[data-wish]").forEach((button) => {
    const id = Number(button.dataset.wish);
    const active = wishlist.has(id);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));

    // Swap between outline and filled heart icons.
    const icon = button.querySelector<HTMLElement>("i");
    if (icon) icon.className = active ? "bi bi-heart-fill" : "bi bi-heart";
  });
}

function initWishlist(): void {
  document.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLButtonElement>("[data-wish]");
    if (!button) return;

    const id = Number(button.dataset.wish);
    const item = findItem(id);
    if (!item) return;

    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast(`${item.name} removed from wishlist`, "info");
    } else {
      wishlist.add(id);
      showToast(`${item.name} saved to wishlist`, "success");
    }
    syncWishlistUI();
  });
}

/* ------------------------------------------------------------
   11. GALLERY LIGHTBOX
------------------------------------------------------------ */

interface LightboxImage {
  src: string;
  caption: string;
}

function initLightbox(): void {
  const triggers = qsa<HTMLButtonElement>(".foodora-gallery__item");
  const lightbox = qs<HTMLElement>("#foodoraLightbox");
  const image = qs<HTMLImageElement>("#foodoraLightboxImg");
  const caption = qs<HTMLElement>("#foodoraLightboxCaption");
  const closeBtn = qs<HTMLButtonElement>("#foodoraLightboxClose");
  const prevBtn = qs<HTMLButtonElement>("#foodoraLightboxPrev");
  const nextBtn = qs<HTMLButtonElement>("#foodoraLightboxNext");

  if (!lightbox || !image || !triggers.length) return;

  const images: LightboxImage[] = triggers.map((trigger) => {
    const img = trigger.querySelector<HTMLImageElement>("img");
    const label = trigger.querySelector<HTMLElement>(".foodora-gallery__overlay span");
    return {
      src: img?.getAttribute("src") ?? "",
      caption: label?.textContent?.trim() ?? (img?.alt ?? ""),
    };
  });

  let current = 0;

  const show = (index: number): void => {
    current = (index + images.length) % images.length;
    const entry = images[current];
    image.src = entry.src;
    image.alt = entry.caption;
    if (caption) caption.textContent = entry.caption;
  };

  const open = (index: number): void => {
    show(index);
    lightbox.hidden = false;
    document.body.classList.add("foodora-no-scroll");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    closeBtn?.focus();
  };

  const close = (): void => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("foodora-no-scroll");
    window.setTimeout(() => {
      lightbox.hidden = true;
    }, 350);
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => open(index));
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => show(current - 1));
  nextBtn?.addEventListener("click", () => show(current + 1));

  lightbox.addEventListener("click", (event: MouseEvent) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
}

/* ------------------------------------------------------------
   12. FORMS VALIDATION
------------------------------------------------------------ */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s\-()]{10,18}$/;

/** Mark a field invalid and show its message. */
function setFieldError(input: HTMLElement, message: string): void {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = message;
}

/** Mark a field valid and clear its message. */
function setFieldValid(input: HTMLElement): void {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = "";
}

function clearFieldState(input: HTMLElement): void {
  input.classList.remove("is-invalid", "is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = "";
}

/** Validate the reservation form. Returns true when everything passes. */
function validateReservation(): boolean {
  const name = qs<HTMLInputElement>("#resName");
  const email = qs<HTMLInputElement>("#resEmail");
  const phone = qs<HTMLInputElement>("#resPhone");
  const guests = qs<HTMLSelectElement>("#resGuests");
  const date = qs<HTMLInputElement>("#resDate");
  const time = qs<HTMLInputElement>("#resTime");

  let valid = true;

  if (!name || name.value.trim().length < 2) {
    if (name) setFieldError(name, "Please enter your full name.");
    valid = false;
  } else if (name) setFieldValid(name);

  if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
    if (email) setFieldError(email, "Please enter a valid email address.");
    valid = false;
  } else if (email) setFieldValid(email);

  if (!phone || !PHONE_PATTERN.test(phone.value.trim()) || phone.value.replace(/\D/g, "").length < 10) {
    if (phone) setFieldError(phone, "Please enter a valid phone number (at least 10 digits).");
    valid = false;
  } else if (phone) setFieldValid(phone);

  if (!guests || !guests.value) {
    if (guests) setFieldError(guests, "Please select the number of guests.");
    valid = false;
  } else if (guests) setFieldValid(guests);

  if (!date || !date.value) {
    if (date) setFieldError(date, "Please choose a reservation date.");
    valid = false;
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${date.value}T00:00:00`);
    if (Number.isNaN(chosen.getTime())) {
      setFieldError(date, "Please choose a valid date.");
      valid = false;
    } else if (chosen < today) {
      setFieldError(date, "The reservation date cannot be in the past.");
      valid = false;
    } else {
      setFieldValid(date);
    }
  }

  if (!time || !time.value) {
    if (time) setFieldError(time, "Please choose a reservation time.");
    valid = false;
  } else if (time) setFieldValid(time);

  return valid;
}

function initReservationForm(): void {
  const form = qs<HTMLFormElement>("#foodoraReservationForm");
  const dateInput = qs<HTMLInputElement>("#resDate");
  if (!form) return;

  // Prevent past dates in the native picker.
  if (dateInput) {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
      today.getDate()
    ).padStart(2, "0")}`;
    dateInput.min = iso;
  }

  // Clear the error state as soon as the user edits a field.
  qsa<HTMLElement>(".foodora-form__input", form).forEach((input) => {
    input.addEventListener("input", () => clearFieldState(input));
    input.addEventListener("change", () => clearFieldState(input));
  });

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    if (!validateReservation()) {
      showToast("Please fix the highlighted fields.", "error");
      const firstInvalid = form.querySelector<HTMLElement>(".is-invalid");
      firstInvalid?.focus();
      return;
    }

    const name = qs<HTMLInputElement>("#resName")?.value.trim() ?? "Guest";
    const date = qs<HTMLInputElement>("#resDate")?.value ?? "";
    const time = qs<HTMLInputElement>("#resTime")?.value ?? "";
    const guests = qs<HTMLSelectElement>("#resGuests")?.value ?? "";

    showToast(
      `Thank you, ${name}! Table for ${guests} on ${date} at ${time} — this is a demo confirmation only.`,
      "success"
    );

    form.reset();
    qsa<HTMLElement>(".foodora-form__input", form).forEach((input) => clearFieldState(input));
  });
}

function initContactForm(): void {
  const form = qs<HTMLFormElement>("#foodoraContactForm");
  if (!form) return;

  const name = qs<HTMLInputElement>("#conName");
  const email = qs<HTMLInputElement>("#conEmail");
  const message = qs<HTMLTextAreaElement>("#conMessage");

  qsa<HTMLElement>(".foodora-form__input", form).forEach((input) => {
    input.addEventListener("input", () => clearFieldState(input));
  });

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    let valid = true;

    if (!name || name.value.trim().length < 2) {
      if (name) setFieldError(name, "Please enter your name.");
      valid = false;
    } else if (name) setFieldValid(name);

    if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
      if (email) setFieldError(email, "Please enter a valid email address.");
      valid = false;
    } else if (email) setFieldValid(email);

    if (!message || message.value.trim().length < 10) {
      if (message) setFieldError(message, "Please write at least 10 characters.");
      valid = false;
    } else if (message) setFieldValid(message);

    if (!valid) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    showToast("Message sent! We'll get back to you shortly. (Demo only)", "success");
    form.reset();
    qsa<HTMLElement>(".foodora-form__input", form).forEach((input) => clearFieldState(input));
  });
}

/* ------------------------------------------------------------
   13. NEWSLETTER
------------------------------------------------------------ */

function initNewsletter(): void {
  const form = qs<HTMLFormElement>("#foodoraNewsletterForm");
  const input = qs<HTMLInputElement>("#foodoraNewsletterEmail");
  if (!form || !input) return;

  input.addEventListener("input", () => clearFieldState(input));

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(input.value.trim())) {
      setFieldError(input, "Please enter a valid email address.");
      showToast("Please enter a valid email address.", "error");
      return;
    }

    setFieldValid(input);
    showToast("You're subscribed! Watch your inbox for delicious updates.", "success");
    form.reset();
    clearFieldState(input);
  });
}

/* ------------------------------------------------------------
   14. BACK TO TOP
------------------------------------------------------------ */

function initBackToTop(): void {
  const button = qs<HTMLButtonElement>("#foodoraBackTop");
  if (!button) return;

  const onScroll = (): void => {
    button.classList.toggle("is-visible", window.scrollY > 600);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ------------------------------------------------------------
   15. BOOTSTRAP CAROUSEL VISIBILITY
------------------------------------------------------------ */

function initTestimonialCarousel(): void {
  const el = qs<HTMLElement>("#foodoraTestimonialCarousel");
  if (!el || !window.bootstrap) return;

  const carousel = window.bootstrap.Carousel.getOrCreateInstance(el);

  // Pause autoplay while the tab is hidden to save resources.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) carousel.pause();
    else carousel.cycle();
  });
}

/* ------------------------------------------------------------
   16. BOOT
------------------------------------------------------------ */

function initFooterYear(): void {
  const year = qs<HTMLElement>("#foodoraYear");
  if (year) year.textContent = String(new Date().getFullYear());
}

function boot(): void {
  initHeader();
  initScrollSpy();
  initReveal();
  initCounters();
  initCarousels();
  initMenuControls();
  renderMenu();
  initCart();
  initWishlist();
  initLightbox();
  initReservationForm();
  initContactForm();
  initNewsletter();
  initBackToTop();
  initTestimonialCarousel();
  initFooterYear();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
