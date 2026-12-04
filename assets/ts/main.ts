/* ==========================================================================
   CODEVEXA Technologies — main.ts
   All interactive behaviour for the site.
   Compile with:  npx tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js
   (a pre-compiled assets/js/main.js is included so the site runs without a build step)
   ========================================================================== */

/* Bootstrap is loaded globally via CDN in every page. */
declare const bootstrap: any;

/* --------------------------------------------------------------------------
   Typed helpers
   -------------------------------------------------------------------------- */
type RevealDirection = "up" | "down" | "left" | "right" | "zoom" | "fade";

interface CounterConfig {
  target: number;
  duration: number;
  decimals: number;
}

interface ProjectData {
  title: string;
  category: string;
  image: string;
  description: string;
  overview: string;
  features: string[];
  tech: string[];
  type: string;
  demo: string;
}

const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   1. Page loader
   -------------------------------------------------------------------------- */
function initLoader(): void {
  const loader = qs<HTMLElement>("#pageLoader");
  if (!loader) return;

  document.body.classList.add("is-loading");

  const finish = (): void => {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => loader.remove(), 700);
  };

  if (document.readyState === "complete") {
    window.setTimeout(finish, 380);
  } else {
    window.addEventListener("load", () => window.setTimeout(finish, 380), { once: true });
    // Safety net so the loader can never trap the page.
    window.setTimeout(finish, 3200);
  }
}

/* --------------------------------------------------------------------------
   2. Sticky header
   -------------------------------------------------------------------------- */
function initStickyHeader(): void {
  const header = qs<HTMLElement>("#siteHeader");
  if (!header) return;

  const threshold = 24;
  let ticking = false;

  const update = (): void => {
    header.classList.toggle("is-stuck", window.scrollY > threshold);
    ticking = false;
  };

  update();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   3. Mobile navigation
   -------------------------------------------------------------------------- */
function initMobileNav(): void {
  const toggle = qs<HTMLButtonElement>("#navToggle");
  const drawer = qs<HTMLElement>("#mobileNav");
  const backdrop = qs<HTMLElement>("#navBackdrop");
  const closeBtn = qs<HTMLButtonElement>("#navClose");
  if (!toggle || !drawer || !backdrop) return;

  const open = (): void => {
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const firstLink = qs<HTMLAnchorElement>("a", drawer);
    if (firstLink) window.setTimeout(() => firstLink.focus(), 320);
  };

  const close = (): void => {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    drawer.classList.contains("is-open") ? close() : open();
  });

  backdrop.addEventListener("click", close);
  if (closeBtn) closeBtn.addEventListener("click", close);

  qsa<HTMLAnchorElement>("a", drawer).forEach((link) => {
    link.addEventListener("click", close);
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) close();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991 && drawer.classList.contains("is-open")) close();
  });
}

/* --------------------------------------------------------------------------
   4. Active navigation link
   -------------------------------------------------------------------------- */
function initActiveNav(): void {
  const update = (): void => {
    const normalizePath = (path: string): string => path.replace(/\/+$/, "") || "/";
    const currentPath = normalizePath(window.location.pathname);
    const currentHash = window.location.hash;
    qsa<HTMLAnchorElement>("[data-nav-link], [data-mobile-footer-link]").forEach((link) => {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");

      const target = new URL(link.href, document.baseURI);
      if (normalizePath(target.pathname) === currentPath && (target.hash ? target.hash === currentHash : !currentHash)) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", target.hash ? "location" : "page");
      }
    });
  };

  update();
  window.addEventListener("hashchange", update);
}

/* --------------------------------------------------------------------------
   5. Scroll reveal (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollReveal(): void {
  const items = qsa<HTMLElement>("[data-reveal], [data-stagger], .process");

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-revealed", "is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay || 0);
        window.setTimeout(() => el.classList.add("is-revealed", "is-visible"), delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach((el) => observer.observe(el));

  // Stagger children: assign incremental transition delays.
  qsa<HTMLElement>("[data-stagger]").forEach((group) => {
    const step = Number(group.dataset.stagger || 90);
    Array.from(group.children).forEach((child, index) => {
      (child as HTMLElement).style.transitionDelay = `${index * step}ms`;
    });
  });
}

/* --------------------------------------------------------------------------
   6. Animated counters
   -------------------------------------------------------------------------- */
function animateCounter(el: HTMLElement, config: CounterConfig): void {
  const { target, duration, decimals } = config;
  const start = performance.now();

  const frame = (now: number): void => {
    const progress = Math.min((now - start) / duration, 1);
    // easeOutExpo for a premium feel
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const value = target * eased;
    el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
    if (progress < 1) window.requestAnimationFrame(frame);
    else el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
  };

  window.requestAnimationFrame(frame);
}

function initCounters(): void {
  const counters = qsa<HTMLElement>("[data-counter]");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.counter || 0);
    const decimals = Number(el.dataset.decimals || 0);
    const duration = Number(el.dataset.duration || 1800);

    if (prefersReducedMotion()) {
      el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
      return;
    }
    animateCounter(el, { target, duration, decimals });
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. Back to top
   -------------------------------------------------------------------------- */
function initBackToTop(): void {
  const btn = qs<HTMLButtonElement>("#toTop");
  if (!btn) return;

  const update = (): void => {
    btn.classList.toggle("is-visible", window.scrollY > 520);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.max(0, Math.min(window.scrollY / maxScroll, 1)) * 100 : 0;
    btn.style.setProperty("--scroll-progress", `${progress}%`);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* --------------------------------------------------------------------------
   8. Smooth in-page anchors (offset for sticky header)
   -------------------------------------------------------------------------- */
function initSmoothAnchors(): void {
  qsa<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event: MouseEvent) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      const header = qs<HTMLElement>("#siteHeader");
      const offset = (header ? header.offsetHeight : 80) + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
}

/* --------------------------------------------------------------------------
   9. Image fallback
   -------------------------------------------------------------------------- */
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#635bff"/><stop offset="1" stop-color="#00c2a8"/></linearGradient></defs>' +
      '<rect width="800" height="560" fill="url(#g)"/>' +
      '<g fill="#ffffff" opacity="0.92" font-family="Manrope,Arial,sans-serif" text-anchor="middle">' +
      '<text x="400" y="288" font-size="30" font-weight="700">CODEVEXA Technologies</text>' +
      '<text x="400" y="326" font-size="17" opacity="0.8">Preview unavailable</text></g></svg>'
  );

function initImageFallback(): void {
  qsa<HTMLImageElement>("img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (img.dataset.fallbackApplied === "true") return;
        img.dataset.fallbackApplied = "true";
        img.src = FALLBACK_IMAGE;
      },
      { once: false }
    );
  });
}

/* --------------------------------------------------------------------------
   10. Project filtering (projects.html)
   -------------------------------------------------------------------------- */
function initProjectFilters(): void {
  const buttons = qsa<HTMLButtonElement>("[data-filter]");
  const items = qsa<HTMLElement>("[data-category]");
  const empty = qs<HTMLElement>("#filterEmpty");
  if (!buttons.length || !items.length) return;

  const apply = (filter: string): void => {
    let visible = 0;

    items.forEach((item) => {
      const categories = (item.dataset.category || "").split(" ");
      const match = filter === "all" || categories.includes(filter);
      item.classList.toggle("is-hidden", !match);
      item.classList.remove("is-entering");

      if (match) {
        visible += 1;
        // Force reflow so the animation replays on each filter change.
        void item.offsetWidth;
        item.classList.add("is-entering");
      }
    });

    if (empty) empty.hidden = visible !== 0;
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

  apply("all");
}

/* --------------------------------------------------------------------------
   11. Project detail modal
   -------------------------------------------------------------------------- */
function initProjectModal(): void {
  const modalEl = qs<HTMLElement>("#projectModal");
  if (!modalEl || typeof bootstrap === "undefined") return;

  const modal = new bootstrap.Modal(modalEl);

  const setText = (sel: string, value: string): void => {
    const el = qs<HTMLElement>(sel, modalEl);
    if (el) el.textContent = value;
  };

  qsa<HTMLElement>("[data-project-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (event: MouseEvent) => {
      event.preventDefault();

      const data: ProjectData = {
        title: trigger.dataset.title || "Project",
        category: trigger.dataset.categoryLabel || "Project",
        image: trigger.dataset.image || "",
        description: trigger.dataset.description || "",
        overview: trigger.dataset.overview || trigger.dataset.description || "",
        features: (trigger.dataset.features || "").split("|").filter(Boolean),
        tech: (trigger.dataset.tech || "").split("|").filter(Boolean),
        type: trigger.dataset.type || "Website",
        demo: trigger.dataset.demo || "",
      };

      const img = qs<HTMLImageElement>("#modalProjectImage", modalEl);
      if (img) {
        img.src = data.image;
        img.alt = `${data.title} — project preview`;
      }

      setText("#modalProjectTitle", data.title);
      setText("#modalProjectCategory", data.category);
      setText("#modalProjectType", data.type);
      setText("#modalProjectOverview", data.overview);

      const featureList = qs<HTMLElement>("#modalProjectFeatures", modalEl);
      if (featureList) {
        featureList.innerHTML = data.features
          .map((feature) => `<li>${feature}</li>`)
          .join("");
      }

      const techWrap = qs<HTMLElement>("#modalProjectTech", modalEl);
      if (techWrap) {
        techWrap.innerHTML = data.tech
          .map((tech) => `<span class="tag">${tech}</span>`)
          .join("");
      }

      const demoLink = qs<HTMLAnchorElement>("#modalProjectDemo", modalEl);
      if (demoLink) {
        if (data.demo) {
          demoLink.href = data.demo;
          demoLink.hidden = false;
          demoLink.removeAttribute("aria-hidden");
        } else {
          demoLink.hidden = true;
          demoLink.setAttribute("aria-hidden", "true");
        }
      }

      modal.show();
    });
  });
}

/* --------------------------------------------------------------------------
   12. Enquiry form
   -------------------------------------------------------------------------- */
/**
 * ---------------------------------------------------------------------------
 * API INTEGRATION POINT
 * ---------------------------------------------------------------------------
 * This is a front-end only form. Nothing is stored or emailed until you
 * configure a backend endpoint below.
 *
 * Set ENDPOINT to a URL that accepts a JSON POST, e.g.
 *   - your own API:        "https://api.yourdomain.com/enquiries"
 *   - Cloudflare Worker:   "https://enquiry.yourdomain.workers.dev"
 *   - Formspree/Getform:   "https://formspree.io/f/xxxxxxx"
 *
 * The payload posted is:
 *   { name, email, mobile, company, service, package, budget, message, submittedAt }
 *
 * While ENDPOINT is empty the form validates, shows a clear "not connected"
 * notice, and offers the WhatsApp / email fallback instead of pretending to send.
 */
const ENQUIRY_ENDPOINT = ""; // <-- set your endpoint here to go live

const WHATSAPP_NUMBER = "919876543210"; // international format, no + or spaces

function initEnquiryForm(): void {
  const form = qs<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = qs<HTMLElement>("#formSuccess");
  const errorBox = qs<HTMLElement>("#formError");
  const infoBox = qs<HTMLElement>("#formInfo");
  const submitBtn = qs<HTMLButtonElement>("#enquirySubmit");
  const mobileInput = qs<HTMLInputElement>("#mobile");
  const emailInput = qs<HTMLInputElement>("#email");

  /* ---- Pre-select package / service from URL query ---- */
  const params = new URLSearchParams(window.location.search);
  const pkg = params.get("package");
  const service = params.get("service");

  const packageSelect = qs<HTMLSelectElement>("#package");
  if (pkg && packageSelect) {
    const match = Array.from(packageSelect.options).find(
      (opt) => opt.value.toLowerCase() === pkg.toLowerCase()
    );
    if (match) packageSelect.value = match.value;
  }

  const serviceSelect = qs<HTMLSelectElement>("#service");
  if (service && serviceSelect) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === service.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }

  /* ---- Live validation helpers ---- */
  const show = (box: HTMLElement | null, visible: boolean): void => {
    if (!box) return;
    box.classList.toggle("is-visible", visible);
  };

  const hideAll = (): void => {
    show(successBox, false);
    show(errorBox, false);
    show(infoBox, false);
  };

  const emailValid = (value: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());

  const mobileValid = (value: string): boolean => {
    const digits = value.replace(/[\s\-()]/g, "").replace(/^\+/, "");
    return /^\d{10,15}$/.test(digits);
  };

  const validateField = (input: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    const value = input.value.trim();
    let ok = true;

    if (input.hasAttribute("required") && !value) ok = false;

    if (ok && input.id === "email" && value) ok = emailValid(value);
    if (ok && input.id === "mobile" && value) ok = mobileValid(value);
    if (ok && input.id === "message" && value.length < 15) ok = false;
    if (ok && input.id === "name" && value.length < 2) ok = false;

    input.classList.toggle("is-invalid", !ok);
    input.classList.toggle("is-valid", ok && value.length > 0);
    return ok;
  };

  const fields = qsa<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    "input, select, textarea",
    form
  ).filter((el) => el.type !== "checkbox" || el.hasAttribute("required"));

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  const consentBox = qs<HTMLInputElement>("#consent");
  if (consentBox) {
    consentBox.addEventListener("change", () => {
      const consentError = qs<HTMLElement>("#consentError");
      if (consentBox.checked) {
        consentBox.classList.remove("is-invalid");
        if (consentError) consentError.hidden = true;
      }
    });
  }

  /* ---- Submit ---- */
  form.addEventListener("submit", async (event: SubmitEvent) => {
    event.preventDefault();
    hideAll();

    const consent = qs<HTMLInputElement>("#consent");
    let allValid = true;

    fields.forEach((field) => {
      if (!validateField(field)) allValid = false;
    });

    const consentError = qs<HTMLElement>("#consentError");

    if (consent && !consent.checked) {
      allValid = false;
      consent.classList.add("is-invalid");
      if (consentError) consentError.hidden = false;
    } else if (consent) {
      consent.classList.remove("is-invalid");
      if (consentError) consentError.hidden = true;
    }

    form.classList.add("was-validated");

    if (!allValid) {
      show(errorBox, true);
      const firstInvalid = qs<HTMLElement>(".is-invalid", form);
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        firstInvalid.focus({ preventScroll: true });
      }
      return;
    }

    const payload = {
      name: (qs<HTMLInputElement>("#name")?.value || "").trim(),
      email: (emailInput?.value || "").trim(),
      mobile: (mobileInput?.value || "").trim(),
      company: (qs<HTMLInputElement>("#company")?.value || "").trim(),
      service: qs<HTMLSelectElement>("#service")?.value || "",
      package: qs<HTMLSelectElement>("#package")?.value || "",
      budget: qs<HTMLSelectElement>("#budget")?.value || "",
      message: (qs<HTMLTextAreaElement>("#message")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
    };

    /* ---- No backend configured: be explicit, never fake success ---- */
    if (!ENQUIRY_ENDPOINT) {
      show(infoBox, true);
      infoBox?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      return;
    }

    /* ---- Backend configured: POST the payload ---- */
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.label = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Sending…';
    }

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      form.reset();
      form.classList.remove("was-validated");
      qsa(".is-valid, .is-invalid", form).forEach((el) => el.classList.remove("is-valid", "is-invalid"));
      show(successBox, true);
      successBox?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
    } catch (error) {
      show(errorBox, true);
      console.error("Enquiry submission failed:", error);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitBtn.dataset.label || "Submit Enquiry";
      }
    }
  });

  /* ---- WhatsApp prefilled message ---- */
  qsa<HTMLAnchorElement>("[data-whatsapp]").forEach((link) => {
    link.addEventListener("click", (event: MouseEvent) => {
      event.preventDefault();

      const name = (qs<HTMLInputElement>("#name")?.value || "").trim();
      const service = qs<HTMLSelectElement>("#service")?.value || "";
      const pkg = qs<HTMLSelectElement>("#package")?.value || "";
      const budget = qs<HTMLSelectElement>("#budget")?.value || "";
      const message = (qs<HTMLTextAreaElement>("#message")?.value || "").trim();

      const lines: string[] = [
        "Hello CODEVEXA Technologies, I would like to enquire about a project.",
        name ? `Name: ${name}` : "",
        service ? `Service: ${service}` : "",
        pkg ? `Package: ${pkg}` : "",
        budget ? `Budget: ${budget}` : "",
        message ? `Details: ${message}` : "",
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

/* --------------------------------------------------------------------------
   13. Pricing buttons -> enquiry page with package preselected
   -------------------------------------------------------------------------- */
function initPricingLinks(): void {
  qsa<HTMLAnchorElement>("[data-package-link]").forEach((link) => {
    const pkg = link.dataset.packageLink;
    if (!pkg) return;
    const base = link.getAttribute("href") || "enquiry.html";
    const url = new URL(base, window.location.href);
    url.searchParams.set("package", pkg);
    link.href = url.pathname + url.search + url.hash;
  });
}

/* --------------------------------------------------------------------------
   14. Footer year
   -------------------------------------------------------------------------- */
function initYear(): void {
  qsa<HTMLElement>("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear().toString();
  });
}

/* --------------------------------------------------------------------------
   15. Bootstrap tooltips (if present)
   -------------------------------------------------------------------------- */
function initTooltips(): void {
  if (typeof bootstrap === "undefined") return;
  qsa<HTMLElement>('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot(): void {
  initLoader();
  initStickyHeader();
  initMobileNav();
  initActiveNav();
  initScrollReveal();
  initCounters();
  initBackToTop();
  initSmoothAnchors();
  initImageFallback();
  initProjectFilters();
  initProjectModal();
  initEnquiryForm();
  initPricingLinks();
  initYear();
  initTooltips();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
