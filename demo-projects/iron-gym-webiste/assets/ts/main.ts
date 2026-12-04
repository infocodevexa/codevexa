/* ==========================================================================
   IRONFORGE FITNESS — main.ts
   All interactive behaviour for the site.
   Compile with:  npx tsc   (see README.md)
   ========================================================================== */

/* --------------------------------------------------------------------------
   Config
   -------------------------------------------------------------------------- */
const SITE = {
  /** Change these to the gym's real details. */
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@ironforgefitness.com",
  address: "IronForge Fitness, 24 Steel Street, Andheri West, Mumbai 400053",
  /**
   * BACKEND INTEGRATION POINT
   * -------------------------
   * Set this to your form endpoint (e.g. "/api/enquiry", a Formspree URL, or a
   * Cloudflare Worker route). While it is an empty string the form runs in
   * DEMO mode: it validates, shows a success message, and logs the payload to
   * the console. Nothing is transmitted or stored.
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

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   1. Page loader
   -------------------------------------------------------------------------- */
function initLoader(): void {
  const loader = $(".page-loader");
  if (!loader) return;

  const hide = (): void => {
    loader.classList.add("is-done");
    window.setTimeout(() => loader.remove(), 700);
  };

  if (document.readyState === "complete") {
    window.setTimeout(hide, 350);
  } else {
    window.addEventListener("load", () => window.setTimeout(hide, 350), { once: true });
    // Safety net so the loader can never trap the page.
    window.setTimeout(hide, 3200);
  }
}

/* --------------------------------------------------------------------------
   2. Sticky header
   -------------------------------------------------------------------------- */
function initHeader(): void {
  const header = $(".site-header");
  if (!header) return;

  const onScroll = (): void => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Mobile navigation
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
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
  };

  const close = (): void => {
    drawer.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    drawer.classList.contains("is-open") ? close() : open();
  });

  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);

  $$(".mobile-nav a").forEach((link) => link.addEventListener("click", close));

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) close();
  });
}

/* --------------------------------------------------------------------------
   4. Active nav highlighting
   -------------------------------------------------------------------------- */
function initActiveNav(): void {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const hash = window.location.hash;

  $$(".nav-link").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const [file, frag] = href.split("#");

    // Page-level match
    const fileMatch = file === "" || file === path || (path === "" && file === "index.html");

    if (frag && hash && `#${frag}` === hash) {
      link.classList.add("active");
    } else if (!frag && fileMatch && !hash) {
      link.classList.add("active");
    }
  });

  // Section links on the home page highlight while scrolling.
  if (path !== "index.html" && path !== "") return;

  const sectionLinks = $$<HTMLAnchorElement>('.nav-link[href^="#"]');
  if (!sectionLinks.length) return;

  const targets = sectionLinks
    .map((link) => {
      const id = link.getAttribute("href")!.slice(1);
      const el = document.getElementById(id);
      return el ? { link, el } : null;
    })
    .filter((v): v is { link: HTMLAnchorElement; el: HTMLElement } => v !== null);

  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((l) => l.classList.remove("active"));
        const match = targets.find((t) => t.el === entry.target);
        match?.link.classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  targets.forEach((t) => observer.observe(t.el));
}

/* --------------------------------------------------------------------------
   5. Smooth scrolling for in-page anchors
   -------------------------------------------------------------------------- */
function initSmoothScroll(): void {
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#" || id.length < 2) return;

      const target = document.getElementById(id.slice(1));
      if (!target) return;

      e.preventDefault();
      const headerH = $(".site-header")?.clientHeight ?? 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });

      history.replaceState(null, "", id);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Scroll reveal (Intersection Observer)
   -------------------------------------------------------------------------- */
function initReveal(): void {
  const items = $$("[data-reveal], [data-stagger]");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay ?? 0);
        if (delay > 0) {
          window.setTimeout(() => el.classList.add("is-visible"), delay);
        } else {
          el.classList.add("is-visible");
        }
        obs.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. Animated counters
   -------------------------------------------------------------------------- */
function initCounters(): void {
  const counters = $$<HTMLElement>("[data-count]");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.count ?? 0);
    const duration = Number(el.dataset.countDuration ?? 1800);

    if (prefersReducedMotion()) {
      el.textContent = String(target);
      return;
    }

    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo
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
   8. Back to top
   -------------------------------------------------------------------------- */
function initBackToTop(): void {
  const btn = $(".back-to-top");
  if (!btn) return;

  const onScroll = (): void => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* --------------------------------------------------------------------------
   9. Image fallback (broken images)
   -------------------------------------------------------------------------- */
function initImageFallback(): void {
  const FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#181818"/>
        <g fill="none" stroke="#2e2e2e" stroke-width="2">
          <path d="M0 0 L800 600 M800 0 L0 600"/>
        </g>
        <text x="400" y="300" fill="#d7ff00" font-family="Arial,Helvetica,sans-serif"
              font-size="26" font-weight="bold" letter-spacing="6" text-anchor="middle">IRONFORGE</text>
        <text x="400" y="336" fill="#6b6b6b" font-family="Arial,Helvetica,sans-serif"
              font-size="14" letter-spacing="3" text-anchor="middle">IMAGE UNAVAILABLE</text>
      </svg>`
    );

  $$<HTMLImageElement>("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK;
    });
  });
}

/* --------------------------------------------------------------------------
   10. Gallery lightbox
   -------------------------------------------------------------------------- */
function initGallery(): void {
  const items = $$<HTMLElement>("[data-gallery-item]");
  const modalEl = document.getElementById("galleryModal");
  if (!items.length || !modalEl) return;

  const imgEl = $<HTMLImageElement>("#galleryModalImage", modalEl);
  const titleEl = $("#galleryModalTitle", modalEl);
  const captionEl = $("#galleryModalCaption", modalEl);

  items.forEach((item) => {
    const open = (): void => {
      const src = item.dataset.full || $<HTMLImageElement>("img", item)?.src || "";
      const title = item.dataset.title || "Workout Gallery";
      const caption = item.dataset.caption || "";

      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = title;
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      const modal = (window as unknown as { bootstrap?: any }).bootstrap?.Modal?.getOrCreateInstance(modalEl);
      modal?.show();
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
   11. Project filters
   -------------------------------------------------------------------------- */
function initProjectFilters(): void {
  const buttons = $$<HTMLButtonElement>("[data-filter]");
  const cards = $$<HTMLElement>("[data-project-col]");
  if (!buttons.length || !cards.length) return;

  const apply = (filter: string): void => {
    cards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      const show = filter === "all" || cats.includes(filter);

      if (show) {
        card.classList.remove("is-hidden");
        // force reflow so the transition replays
        void card.offsetWidth;
        card.style.opacity = "1";
        card.style.transform = "none";
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(14px)";
        window.setTimeout(() => {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 220);
      }
    });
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
   12. Project detail modal
   -------------------------------------------------------------------------- */
interface ProjectDetail {
  title: string;
  category: string;
  image: string;
  overview: string;
  features: string[];
  tech: string[];
  demo: string | null;
}

function initProjectModals(): void {
  const triggers = $$<HTMLElement>("[data-project-open]");
  const modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      let data: ProjectDetail | null = null;
      const raw = trigger.dataset.project;
      if (raw) {
        try {
          data = JSON.parse(raw) as ProjectDetail;
        } catch {
          data = null;
        }
      }
      if (!data) return;

      const setText = (sel: string, value: string): void => {
        const el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      const img = $<HTMLImageElement>("#projectModalImage", modalEl);
      if (img) {
        img.src = data.image;
        img.alt = data.title;
      }

      setText("#projectModalTitle", data.title);
      setText("#projectModalCategory", data.category);
      setText("#projectModalOverview", data.overview);

      const featureList = $("#projectModalFeatures", modalEl);
      if (featureList) {
        featureList.innerHTML = data.features
          .map((f) => `<li><i class="bi bi-check2-circle"></i><span>${f}</span></li>`)
          .join("");
      }

      const techList = $("#projectModalTech", modalEl);
      if (techList) {
        techList.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join("");
      }

      const demoWrap = $("#projectModalDemoWrap", modalEl);
      const demoLink = $<HTMLAnchorElement>("#projectModalDemo", modalEl);
      if (demoWrap && demoLink) {
        if (data.demo) {
          demoWrap.classList.remove("d-none");
          demoLink.href = data.demo;
        } else {
          demoWrap.classList.add("d-none");
          demoLink.href = "#";
        }
      }

      const modal = (window as unknown as { bootstrap?: any }).bootstrap?.Modal?.getOrCreateInstance(modalEl);
      modal?.show();
    });
  });
}

/* --------------------------------------------------------------------------
   13. Enquiry form — prefill from ?plan=
   -------------------------------------------------------------------------- */
const PLAN_MAP: Record<string, string> = {
  basic: "Basic Membership",
  standard: "Standard Membership",
  premium: "Premium Membership",
  "personal-training": "Personal Training",
  custom: "Custom Requirement",
};

function initPlanPrefill(): void {
  const select = $<HTMLSelectElement>("#membership");
  if (!select) return;

  const params = new URLSearchParams(window.location.search);
  const plan = (params.get("plan") || "").toLowerCase();
  if (!plan) return;

  const value = PLAN_MAP[plan];
  if (!value) return;

  const option = Array.from(select.options).find((o) => o.value === value);
  if (option) {
    select.value = value;
    select.classList.add("is-valid");
  }

  // Friendly confirmation banner
  const banner = $("#planBanner");
  if (banner) {
    banner.textContent = `You selected the ${value}. Complete the form and we'll confirm availability.`;
    banner.classList.add("show");
  }
}

/* --------------------------------------------------------------------------
   14. Enquiry form validation + submission
   -------------------------------------------------------------------------- */
function initEnquiryForm(): void {
  const form = $<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = $("#formSuccess");
  const errorBox = $("#formError");
  const submitBtn = $<HTMLButtonElement>("#submitBtn", form);

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  const showError = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, message: string): void => {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    const feedback = field.parentElement?.querySelector<HTMLElement>(".invalid-feedback");
    if (feedback) feedback.textContent = message;
    field.setAttribute("aria-invalid", "true");
  };

  const showValid = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): void => {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.removeAttribute("aria-invalid");
  };

  const validateField = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    const value = field.value.trim();
    const name = field.name;

    if (field.hasAttribute("required") && !value) {
      showError(field, "This field is required.");
      return false;
    }

    if (name === "fullName" && value && value.length < 2) {
      showError(field, "Please enter your full name.");
      return false;
    }

    if (name === "email" && value && !emailRe.test(value)) {
      showError(field, "Enter a valid email address (e.g. name@example.com).");
      return false;
    }

    if (name === "mobile" && value && !phoneRe.test(value)) {
      showError(field, "Enter a valid mobile number (10–15 digits).");
      return false;
    }

    if (name === "age" && value) {
      const age = Number(value);
      if (Number.isNaN(age) || age < 12 || age > 100) {
        showError(field, "Enter an age between 12 and 100.");
        return false;
      }
    }

    if (name === "joiningDate" && value) {
      const chosen = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        showError(field, "Please choose today or a future date.");
        return false;
      }
    }

    if (value) showValid(field);
    else field.classList.remove("is-invalid", "is-valid");

    return true;
  };

  const fields = $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    "input[name], select[name], textarea[name]",
    form
  ).filter((f) => f.type !== "checkbox" && f.type !== "submit");

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  // Minimum date = today
  const dateInput = $<HTMLInputElement>("#joiningDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  form.addEventListener("submit", async (e: Event) => {
    e.preventDefault();
    successBox?.classList.remove("show");
    errorBox?.classList.remove("show");

    let valid = true;
    fields.forEach((field) => {
      if (!validateField(field)) valid = false;
    });

    const consent = $<HTMLInputElement>("#consent");
    if (consent && !consent.checked) {
      valid = false;
      consent.classList.add("is-invalid");
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      const firstInvalid = $<HTMLElement>(".is-invalid", form);
      firstInvalid?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      firstInvalid?.focus({ preventScroll: true });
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
      age: ($<HTMLInputElement>("#age")?.value || "").trim(),
      gender: ($<HTMLSelectElement>("#gender")?.value || "").trim(),
      membership: ($<HTMLSelectElement>("#membership")?.value || "").trim(),
      goal: ($<HTMLSelectElement>("#goal")?.value || "").trim(),
      joiningDate: ($<HTMLInputElement>("#joiningDate")?.value || "").trim(),
      message: ($<HTMLTextAreaElement>("#message")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
      page: window.location.href,
    };

    const setLoading = (loading: boolean): void => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-send-fill"></i> Submit Enquiry';
    };

    setLoading(true);

    try {
      if (SITE.enquiryEndpoint) {
        const res = await fetch(SITE.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      } else {
        // DEMO MODE — no backend configured. Nothing is stored or sent.
        // eslint-disable-next-line no-console
        console.info("[IronForge] Enquiry captured locally (demo mode, no backend configured):", payload);
        await new Promise((resolve) => window.setTimeout(resolve, 900));
      }

      if (successBox) {
        successBox.classList.add("show");
        successBox.innerHTML = `<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ${payload.fullName.split(" ")[0] || "friend"}!</strong> Your enquiry has been validated successfully.${
          SITE.enquiryEndpoint
            ? " Our team will contact you within 24 hours."
            : " <em>Demo mode:</em> no backend is connected yet, so nothing was sent — see README.md to connect your endpoint."
        }</span>`;
        successBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      }

      form.reset();
      fields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
      consent?.classList.remove("is-invalid");
    } catch (err) {
      if (errorBox) {
        errorBox.classList.add("show");
        errorBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your enquiry. Please try again, or reach us on WhatsApp.</span>';
      }
      // eslint-disable-next-line no-console
      console.error("[IronForge] Enquiry submission failed:", err);
    } finally {
      setLoading(false);
    }
  });
}

/* --------------------------------------------------------------------------
   15. WhatsApp links
   -------------------------------------------------------------------------- */
function initWhatsApp(): void {
  const links = $$<HTMLAnchorElement>("[data-whatsapp]");
  if (!links.length) return;

  links.forEach((link) => {
    const custom = link.dataset.whatsappMessage;
    const message =
      custom ||
      "Hi IronForge Fitness! I'd like to know more about your gym memberships and training programs.";
    link.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* --------------------------------------------------------------------------
   16. Footer year
   -------------------------------------------------------------------------- */
function initYear(): void {
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* --------------------------------------------------------------------------
   17. Subtle parallax
   -------------------------------------------------------------------------- */
function initParallax(): void {
  const items = $$<HTMLElement>("[data-parallax]");
  if (!items.length || prefersReducedMotion()) return;

  let ticking = false;

  const update = (): void => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      const speed = Number(el.dataset.parallax || 0.12);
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
   18. Carousel autoplay tuning (Bootstrap)
   -------------------------------------------------------------------------- */
function initCarousels(): void {
  const bs = (window as unknown as { bootstrap?: any }).bootstrap;
  if (!bs?.Carousel) return;

  $$<HTMLElement>(".carousel").forEach((el) => {
    const instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 5000),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });

    if (prefersReducedMotion()) instance.pause();
  });
}

/* --------------------------------------------------------------------------
   19. Accordion: close others (single-open behaviour)
   -------------------------------------------------------------------------- */
function initAccordion(): void {
  const accordions = $$(".faq-accordion");
  accordions.forEach((acc) => {
    acc.addEventListener("show.bs.collapse", (event) => {
      const target = event.target as HTMLElement;
      $$(".accordion-collapse.show", acc).forEach((open) => {
        if (open !== target) {
          const btn = $(`.accordion-button[data-bs-target="#${open.id}"]`, acc) as HTMLElement | null;
          const bs = (window as unknown as { bootstrap?: any }).bootstrap;
          if (btn && bs?.Collapse) bs.Collapse.getOrCreateInstance(open, { toggle: false }).hide();
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   20. Contact detail injection (keeps phone/email consistent site-wide)
   -------------------------------------------------------------------------- */
function initContactDetails(): void {
  $$<HTMLAnchorElement>('a[href^="tel:"]').forEach((a) => {
    a.href = SITE.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = SITE.phone;
  });

  $$<HTMLAnchorElement>('a[href^="mailto:"]').forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = SITE.email;
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot(): void {
  initLoader();
  initHeader();
  initMobileNav();
  initActiveNav();
  initSmoothScroll();
  initReveal();
  initCounters();
  initBackToTop();
  initImageFallback();
  initGallery();
  initProjectFilters();
  initProjectModals();
  initPlanPrefill();
  initEnquiryForm();
  initWhatsApp();
  initYear();
  initParallax();
  initCarousels();
  initAccordion();
  initContactDetails();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
