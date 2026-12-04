/* ==========================================================================
   TRIPVISTA — main.ts
   Travel search, package filtering, detail modals, gallery lightbox,
   carousels, reveals, traveller steppers and the booking enquiry form.
   Compile with:  npx tsc   (see README.md)
   ========================================================================== */

/* --------------------------------------------------------------------------
   Config
   -------------------------------------------------------------------------- */
const AGENCY = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@tripvista.travel",
  /**
   * BACKEND INTEGRATION POINT
   * Set this to your form endpoint to enable real submission.
   * Empty string = demo mode (validates, shows success, logs to console).
   */
  enquiryEndpoint: "",
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));

const reducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const escapeHtml = (s: string): string =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const todayISO = (): string => new Date().toISOString().split("T")[0];

const addDays = (iso: string, days: number): string => {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
};

/* --------------------------------------------------------------------------
   1. Header
   -------------------------------------------------------------------------- */
function initHeader(): void {
  const header = $(".site-header");
  if (!header) return;

  const onScroll = (): void => {
    header.classList.toggle("is-stuck", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Mobile navigation
   -------------------------------------------------------------------------- */
function initMobileNav(): void {
  const toggle = $(".nav-toggle");
  const drawer = $(".mobile-nav");
  const backdrop = $(".nav-backdrop");
  const closeBtn = $(".mobile-nav-close");
  if (!toggle || !drawer) return;

  const open = (): void => {
    drawer.classList.add("is-open");
    backdrop?.classList.add("is-open");
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };

  const close = (): void => {
    drawer.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    drawer.classList.contains("is-open") ? close() : open();
  });

  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  $$(".mobile-nav a").forEach((a) => a.addEventListener("click", close));

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) close();
  });
}

/* --------------------------------------------------------------------------
   3. Active nav
   -------------------------------------------------------------------------- */
function initActiveNav(): void {
  const path = window.location.pathname.split("/").pop() || "index.html";
  $$(".nav-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0];
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   4. Scroll reveal
   -------------------------------------------------------------------------- */
function initReveal(): void {
  const items = $$("[data-reveal], [data-stagger]");
  if (!items.length) return;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.1, rootMargin: "0px 0px -55px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. Animated counters
   -------------------------------------------------------------------------- */
function initCounters(): void {
  const counters = $$<HTMLElement>("[data-count]");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.count ?? 0);
    const duration = Number(el.dataset.countDuration ?? 1600);

    if (reducedMotion()) {
      el.textContent = String(target);
      return;
    }

    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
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

  counters.forEach((c) => observer.observe(c));
}

/* --------------------------------------------------------------------------
   6. Travel search panel
   -------------------------------------------------------------------------- */
function initSearchPanel(): void {
  const form = $<HTMLFormElement>("#searchForm");
  if (!form) return;

  const dest = $<HTMLInputElement>("#sDestination");
  const from = $<HTMLInputElement>("#sFrom");
  const to = $<HTMLInputElement>("#sTo");
  const travellers = $<HTMLInputElement>("#sTravellers");
  const type = $<HTMLSelectElement>("#sType");

  // Date constraints
  if (from) {
    from.min = todayISO();
    from.addEventListener("change", () => {
      if (!to || !from.value) return;
      to.min = addDays(from.value, 1);
      if (to.value && to.value <= from.value) to.value = addDays(from.value, 1);
    });
  }
  if (to) to.min = addDays(todayISO(), 1);

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    if (!dest || !dest.value.trim()) {
      dest?.focus();
      dest?.classList.add("is-invalid");
      window.setTimeout(() => dest?.classList.remove("is-invalid"), 1600);
      return;
    }

    const params = new URLSearchParams();
    params.set("destination", dest.value.trim());
    if (from?.value) params.set("from", from.value);
    if (to?.value) params.set("to", to.value);
    if (travellers?.value) params.set("adults", travellers.value);
    if (type?.value) params.set("category", type.value);

    window.location.href = `enquiry.html?${params.toString()}`;
  });
}

/* --------------------------------------------------------------------------
   7. Package filtering
   -------------------------------------------------------------------------- */
function initPackageFilters(): void {
  const buttons = $$<HTMLButtonElement>("[data-filter]");
  const cards = $$<HTMLElement>("[data-package-col]");
  const countEl = $("#packageCount");
  if (!buttons.length || !cards.length) return;

  const apply = (filter: string): void => {
    let visible = 0;

    cards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      const show = filter === "all" || cats.indexOf(filter) !== -1;

      if (show) {
        card.classList.remove("is-hidden");
        void card.offsetWidth;
        card.style.opacity = "1";
        card.style.transform = "none";
        visible++;
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";
        window.setTimeout(() => {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 200);
      }
    });

    if (countEl) countEl.textContent = `${visible} package${visible === 1 ? "" : "s"}`;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      apply(btn.dataset.filter || "all");
    });
  });
}

/* --------------------------------------------------------------------------
   8. Package detail modal
   -------------------------------------------------------------------------- */
interface ItineraryDay {
  day: string;
  title: string;
  desc: string;
}

interface PackageData {
  title: string;
  location: string;
  duration: string;
  price: string;
  category: string;
  group: string;
  bestTime: string;
  image: string;
  description: string;
  activities: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
}

function initPackageModal(): void {
  const triggers = $$<HTMLElement>("[data-package-open]");
  const modalEl = document.getElementById("packageModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });

    trigger.addEventListener("click", () => {
      let data: PackageData | null = null;
      try {
        data = JSON.parse(trigger.dataset.package || "null") as PackageData;
      } catch {
        data = null;
      }
      if (!data) return;

      const setText = (sel: string, value: string): void => {
        const el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      const hero = $<HTMLImageElement>("#pkgImage", modalEl);
      if (hero) {
        hero.src = data.image;
        hero.alt = data.title;
      }

      setText("#pkgTitle", data.title);
      setText("#pkgLocation", data.location);
      setText("#pkgDuration", data.duration);
      setText("#pkgPrice", data.price);
      setText("#pkgCategory", data.category);
      setText("#pkgGroup", data.group);
      setText("#pkgBestTime", data.bestTime);
      setText("#pkgDesc", data.description);

      const acts = $("#pkgActivities", modalEl);
      if (acts) {
        acts.innerHTML = data.activities
          .map((a) => `<span>${escapeHtml(a)}</span>`)
          .join("");
      }

      const itinerary = $("#pkgItinerary", modalEl);
      if (itinerary) {
        itinerary.innerHTML = data.itinerary
          .map(
            (d) => `
          <div class="itinerary-day">
            <div class="day-num">${escapeHtml(d.day)}</div>
            <div>
              <h6>${escapeHtml(d.title)}</h6>
              <p>${escapeHtml(d.desc)}</p>
            </div>
          </div>`
          )
          .join("");
      }

      const incl = $("#pkgInclusions", modalEl);
      if (incl) {
        incl.innerHTML = data.inclusions
          .map((i) => `<li><i class="bi bi-check2-circle"></i><span>${escapeHtml(i)}</span></li>`)
          .join("");
      }

      const enquire = $<HTMLAnchorElement>("#pkgEnquire", modalEl);
      if (enquire) {
        enquire.href = `enquiry.html?destination=${encodeURIComponent(data.location)}&package=${encodeURIComponent(data.title)}`;
      }

      const bs = (window as unknown as { bootstrap?: any }).bootstrap;
      bs?.Modal?.getOrCreateInstance(modalEl).show();
    });
  });
}

/* --------------------------------------------------------------------------
   8b. Tour concept preview modal
   -------------------------------------------------------------------------- */
function initProjectModal(): void {
  const triggers = $$<HTMLElement>("[data-project-open]");
  const modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      let data: Record<string, unknown> | null = null;
      try {
        data = JSON.parse(trigger.dataset.project || "null");
      } catch {
        data = null;
      }
      if (!data) return;

      const setText = (sel: string, value: string): void => {
        const el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      const img = $<HTMLImageElement>("#projectModalImage", modalEl);
      if (img) {
        img.src = String(data.image || "");
        img.alt = String(data.title || "");
      }

      setText("#projectModalTitle", String(data.title || ""));
      setText("#projectModalCategory", String(data.category || ""));
      setText("#projectModalOverview", String(data.overview || ""));

      const features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = ((data.features as string[]) || [])
          .map((f) => `<li><i class="bi bi-check2-circle"></i><span>${escapeHtml(f)}</span></li>`)
          .join("");
      }

      const tech = $("#projectModalTech", modalEl);
      if (tech) {
        tech.innerHTML = ((data.tech as string[]) || [])
          .map((t) => `<span>${escapeHtml(t)}</span>`)
          .join("");
      }

      const demoWrap = $("#projectModalDemoWrap", modalEl);
      const demoLink = $<HTMLAnchorElement>("#projectModalDemo", modalEl);
      if (demoWrap && demoLink) {
        if (data.demo) {
          demoWrap.classList.remove("d-none");
          demoLink.href = String(data.demo);
        } else {
          demoWrap.classList.add("d-none");
          demoLink.href = "#";
        }
      }

      const bs = (window as unknown as { bootstrap?: any }).bootstrap;
      bs?.Modal?.getOrCreateInstance(modalEl).show();
    });
  });
}

/* --------------------------------------------------------------------------
   9. Gallery lightbox
   -------------------------------------------------------------------------- */
function initGallery(): void {
  const items = $$<HTMLElement>("[data-gallery]");
  const modalEl = document.getElementById("galleryModal");
  if (!items.length || !modalEl) return;

  const imgEl = $<HTMLImageElement>("#galleryModalImage", modalEl);
  const titleEl = $("#galleryModalTitle", modalEl);
  const captionEl = $("#galleryModalCaption", modalEl);

  items.forEach((item) => {
    const open = (): void => {
      const inner = $<HTMLImageElement>("img", item);
      const src = item.dataset.full || (inner ? inner.src : "");
      const title = item.dataset.title || "Travel Gallery";
      const caption = item.dataset.caption || "";

      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = title;
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      const bs = (window as unknown as { bootstrap?: any }).bootstrap;
      bs?.Modal?.getOrCreateInstance(modalEl).show();
    };

    item.addEventListener("click", (e: MouseEvent) => {
      e.preventDefault();
      open();
    });

    item.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. Carousels
   -------------------------------------------------------------------------- */
function initCarousels(): void {
  const bs = (window as unknown as { bootstrap?: any }).bootstrap;
  if (!bs?.Carousel) return;

  $$<HTMLElement>(".carousel").forEach((el) => {
    const instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 5500),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (reducedMotion()) instance.pause();
  });
}

/* --------------------------------------------------------------------------
   11. FAQ accordion — single open
   -------------------------------------------------------------------------- */
function initAccordion(): void {
  $$(".faq-accordion").forEach((acc) => {
    acc.addEventListener("show.bs.collapse", (event) => {
      const target = event.target as HTMLElement;
      $$(".accordion-collapse.show", acc).forEach((open) => {
        if (open === target) return;
        const btn = $(`.accordion-button[data-bs-target="#${open.id}"]`, acc);
        const bs = (window as unknown as { bootstrap?: any }).bootstrap;
        if (btn && bs?.Collapse) {
          bs.Collapse.getOrCreateInstance(open, { toggle: false }).hide();
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   12. Traveller steppers
   -------------------------------------------------------------------------- */
function initSteppers(): void {
  $$<HTMLElement>("[data-stepper]").forEach((stepper) => {
    const input = $<HTMLInputElement>("input", stepper);
    if (!input) return;

    const min = Number(input.min || 0);
    const max = Number(input.max || 20);

    const set = (value: number): void => {
      const clamped = Math.max(min, Math.min(max, value));
      input.value = String(clamped);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };

    $$("[data-step]", stepper).forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.getAttribute("data-step") || 1);
        set(Number(input.value || 0) + dir);
      });
    });

    input.addEventListener("blur", () => {
      const n = Number(input.value);
      set(Number.isNaN(n) ? min : n);
    });
  });
}

/* --------------------------------------------------------------------------
   13. Parallax
   -------------------------------------------------------------------------- */
function initParallax(): void {
  const items = $$<HTMLElement>("[data-parallax]");
  if (!items.length || reducedMotion()) return;

  let ticking = false;

  const update = (): void => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -220 || rect.top > vh + 220) return;
      const speed = Number(el.dataset.parallax || 0.1);
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    });
    ticking = false;
  };

  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

/* --------------------------------------------------------------------------
   14. WhatsApp links
   -------------------------------------------------------------------------- */
function initWhatsApp(): void {
  $$<HTMLAnchorElement>("[data-whatsapp]").forEach((link) => {
    const message =
      link.dataset.whatsappMessage ||
      "Hi TripVista, I'd like to know more about your holiday packages.";
    link.href = `https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* --------------------------------------------------------------------------
   15. Contact details
   -------------------------------------------------------------------------- */
function initContactDetails(): void {
  $$<HTMLAnchorElement>('a[href^="tel:"]').forEach((a) => {
    a.href = AGENCY.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = AGENCY.phone;
  });

  $$<HTMLAnchorElement>('a[href^="mailto:"]').forEach((a) => {
    a.href = `mailto:${AGENCY.email}`;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = AGENCY.email;
  });
}

/* --------------------------------------------------------------------------
   16. Year
   -------------------------------------------------------------------------- */
function initYear(): void {
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* --------------------------------------------------------------------------
   17. Image fallback
   -------------------------------------------------------------------------- */
function initImageFallback(): void {
  const FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#e3edef"/>
        <text x="400" y="298" fill="#0b6e6e" font-family="Georgia,serif"
              font-size="24" letter-spacing="6" text-anchor="middle">TRIPVISTA</text>
        <text x="400" y="330" fill="#93aab0" font-family="Arial,Helvetica,sans-serif"
              font-size="11" letter-spacing="3" text-anchor="middle">IMAGE UNAVAILABLE</text>
      </svg>`
    );

  document.addEventListener(
    "error",
    (e: Event) => {
      const img = e.target as HTMLImageElement;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK;
    },
    true
  );
}

/* --------------------------------------------------------------------------
   18. Newsletter (footer)
   -------------------------------------------------------------------------- */
function initNewsletter(): void {
  $$<HTMLFormElement>("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e: Event) => {
      e.preventDefault();
      const input = $<HTMLInputElement>("input", form);
      if (!input) return;

      const valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(input.value.trim());
      const note = $("[data-newsletter-note]", form.parentElement || form);

      if (!valid) {
        if (note) {
          note.textContent = "Please enter a valid email address.";
          note.style.color = "#ff9a8a";
        }
        input.focus();
        return;
      }

      if (note) {
        note.textContent = "Subscribed — demo only, no emails are sent.";
        note.style.color = "#7fd8a8";
      }
      input.value = "";
    });
  });
}

/* --------------------------------------------------------------------------
   19. Enquiry form — prefill from search panel
   -------------------------------------------------------------------------- */
function prefillEnquiry(): void {
  const params = new URLSearchParams(window.location.search);
  if (!params.toString()) return;

  const setValue = (id: string, value: string | null): void => {
    if (!value) return;
    const el = $<HTMLInputElement | HTMLSelectElement>(`#${id}`);
    if (!el) return;

    if (el instanceof HTMLSelectElement) {
      const match = Array.from(el.options).find(
        (o) => o.value.toLowerCase() === value.toLowerCase()
      );
      if (match) el.value = match.value;
      else return;
    } else {
      el.value = value;
    }
    el.classList.add("is-valid");
  };

  setValue("destination", params.get("destination"));
  setValue("departureDate", params.get("from"));
  setValue("returnDate", params.get("to"));
  setValue("adults", params.get("adults"));
  setValue("travelCategory", params.get("category"));

  const pkg = params.get("package");
  const req = $<HTMLTextAreaElement>("#requirements");
  if (pkg && req && !req.value) {
    req.value = `I'm interested in the "${pkg}" package. `;
  }

  const banner = $("#prefillBanner");
  if (banner) {
    const dest = params.get("destination");
    banner.innerHTML = `<i class="bi bi-info-circle-fill"></i><span>We've pre-filled your search${
      dest ? ` for <strong>${escapeHtml(dest)}</strong>` : ""
    }. Adjust anything you like before submitting.</span>`;
    banner.classList.add("show");
  }
}

/* --------------------------------------------------------------------------
   20. Enquiry form validation + submission
   -------------------------------------------------------------------------- */
function initEnquiryForm(): void {
  const form = $<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = $("#formSuccess");
  const errorBox = $("#formError");
  const submitBtn = $<HTMLButtonElement>("#submitBtn", form);

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  const departure = $<HTMLInputElement>("#departureDate");
  const returnDate = $<HTMLInputElement>("#returnDate");

  if (departure) {
    departure.min = todayISO();
    departure.addEventListener("change", () => {
      if (!returnDate || !departure.value) return;
      returnDate.min = addDays(departure.value, 1);
      if (returnDate.value && returnDate.value <= departure.value) {
        returnDate.value = addDays(departure.value, 1);
      }
    });
  }
  if (returnDate) returnDate.min = addDays(todayISO(), 1);

  const fields = $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    "input[name], select[name], textarea[name]",
    form
  ).filter((f) => f.type !== "checkbox" && f.type !== "submit");

  const mark = (
    field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    valid: boolean,
    message: string
  ): boolean => {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    const feedback = field.parentElement?.querySelector<HTMLElement>(".invalid-feedback");
    if (feedback && message) feedback.textContent = message;
    return valid;
  };

  const validate = (
    field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  ): boolean => {
    const value = field.value.trim();
    const name = field.name;

    if (field.hasAttribute("required") && !value) {
      return mark(field, false, "This field is required.");
    }
    if (name === "email" && value && !emailRe.test(value)) {
      return mark(field, false, "Enter a valid email address.");
    }
    if (name === "mobile" && value && !phoneRe.test(value)) {
      return mark(field, false, "Enter a valid mobile number (10–15 digits).");
    }
    if (name === "adults" && value) {
      const n = Number(value);
      if (Number.isNaN(n) || n < 1) return mark(field, false, "At least one adult is required.");
    }
    if (name === "children" && value) {
      const n = Number(value);
      if (Number.isNaN(n) || n < 0) return mark(field, false, "Enter 0 or more children.");
    }
    if (name === "returnDate" && value && departure?.value && value <= departure.value) {
      return mark(field, false, "Return date must be after departure.");
    }
    if (value) return mark(field, true, "");
    field.classList.remove("is-invalid", "is-valid");
    return true;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validate(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();
    successBox?.classList.remove("show");
    errorBox?.classList.remove("show");

    let valid = true;
    fields.forEach((f) => {
      if (!validate(f)) valid = false;
    });

    const consent = $<HTMLInputElement>("#consent");
    if (consent && !consent.checked) {
      consent.classList.add("is-invalid");
      valid = false;
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      const first = $<HTMLElement>(".is-invalid", form);
      first?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      if (errorBox) {
        errorBox.classList.add("show");
        errorBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill"></i><span>Please fix the highlighted fields and try again.</span>';
      }
      return;
    }

    const payload = {
      fullName: ($<HTMLInputElement>("#fullName")?.value || "").trim(),
      email: ($<HTMLInputElement>("#email")?.value || "").trim(),
      mobile: ($<HTMLInputElement>("#mobile")?.value || "").trim(),
      destination: ($<HTMLInputElement>("#destination")?.value || "").trim(),
      departureDate: ($<HTMLInputElement>("#departureDate")?.value || "").trim(),
      returnDate: ($<HTMLInputElement>("#returnDate")?.value || "").trim(),
      adults: ($<HTMLInputElement>("#adults")?.value || "").trim(),
      children: ($<HTMLInputElement>("#children")?.value || "").trim(),
      budget: ($<HTMLSelectElement>("#budget")?.value || "").trim(),
      travelCategory: ($<HTMLSelectElement>("#travelCategory")?.value || "").trim(),
      requirements: ($<HTMLTextAreaElement>("#requirements")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
    };

    const setLoading = (loading: boolean): void => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-send-fill"></i> Submit Enquiry';
    };

    setLoading(true);

    const send = async (): Promise<void> => {
      if (AGENCY.enquiryEndpoint) {
        const res = await fetch(AGENCY.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      } else {
        // DEMO MODE — no backend configured. Nothing is transmitted or stored.
        // eslint-disable-next-line no-console
        console.info("[TripVista] Travel enquiry captured locally (demo mode):", payload);
        await new Promise((resolve) => window.setTimeout(resolve, 900));
      }
    };

    send()
      .then(() => {
        if (successBox) {
          successBox.classList.add("show");
          successBox.innerHTML = `<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ${
            payload.fullName.split(" ")[0] || "traveller"
          }!</strong> Your enquiry has been validated. <strong>This is not a confirmed reservation.</strong> ${
            AGENCY.enquiryEndpoint
              ? "A travel planner will contact you within 24 hours with availability and pricing."
              : "<em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint."
          }</span>`;
          successBox.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
        }
        form.reset();
        fields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
        consent?.classList.remove("is-invalid");
        $("#prefillBanner")?.classList.remove("show");
      })
      .catch((err) => {
        if (errorBox) {
          errorBox.classList.add("show");
          errorBox.innerHTML =
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your enquiry. Please try again, or reach us on WhatsApp.</span>';
        }
        // eslint-disable-next-line no-console
        console.error("[TripVista] Enquiry submission failed:", err);
      })
      .finally(() => setLoading(false));
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot(): void {
  initHeader();
  initMobileNav();
  initActiveNav();
  initReveal();
  initCounters();
  initSearchPanel();
  initPackageFilters();
  initPackageModal();
  initProjectModal();
  initGallery();
  initCarousels();
  initAccordion();
  initSteppers();
  initParallax();
  initWhatsApp();
  initContactDetails();
  initYear();
  initImageFallback();
  initNewsletter();
  prefillEnquiry();
  initEnquiryForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
