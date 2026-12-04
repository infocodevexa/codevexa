/* ==========================================================================
   Fix it Mobile service center — Application TypeScript
   Compile:  npx tsc assets/ts/app.ts --target ES2019 --outDir assets/js
   ========================================================================== */

/* ---------------------------- Types -------------------------------------- */
interface CounterEl extends HTMLElement {
  dataset: DOMStringMap & { count?: string; suffix?: string; decimals?: string };
}

type FormKind = "contact" | "repair" | "review";

interface FieldRule {
  name: string;
  label: string;
  required: boolean;
  pattern?: RegExp;
  minLength?: number;
  maxLength?: number;
  message?: string;
}

/* ---------------------------- Constants ---------------------------------- */
const PHONE = "+919994184922";
const WHATSAPP = "919994184922";

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------- Header / Nav ------------------------------- */
function initHeader(): void {
  const header = document.getElementById("akmHeader");
  if (header) {
    const onScroll = (): void => {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const burger = document.getElementById("akmBurger") as HTMLButtonElement | null;
  const panel = document.getElementById("akmNavPanel");
  const backdrop = document.getElementById("akmNavBackdrop");
  if (!burger || !panel) return;

  const close = (): void => {
    panel.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    backdrop?.classList.remove("is-visible");
    document.body.style.overflow = "";
  };

  const open = (): void => {
    panel.classList.add("is-open");
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Close menu");
    backdrop?.classList.add("is-visible");
    document.body.style.overflow = "hidden";
  };

  burger.addEventListener("click", (): void => {
    panel.classList.contains("is-open") ? close() : open();
  });

  backdrop?.addEventListener("click", close);

  panel.querySelectorAll("a").forEach((link: Element): void => {
    link.addEventListener("click", (): void => {
      if (window.innerWidth < 992) close();
    });
  });

  document.addEventListener("keydown", (e: KeyboardEvent): void => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) close();
  });

  window.addEventListener("resize", (): void => {
    if (window.innerWidth >= 992) close();
  });
}

/* ---------------------------- Active nav link ---------------------------- */
function initActiveNav(): void {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll<HTMLAnchorElement>(".akm-nav__link").forEach((link): void => {
    const href = link.getAttribute("href") || "";
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------------------------- Mobile navigation ------------------------- */
function initMobileNav(): void {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll<HTMLAnchorElement>(".akm-mobile-nav__link").forEach((link): void => {
    if (link.getAttribute("href") === path) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------------------------- Reveal on scroll --------------------------- */
function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".akm-reveal");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el): void => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]): void => {
      entries.forEach((entry): void => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.delay || 0);
        window.setTimeout((): void => el.classList.add("is-visible"), delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach((el): void => observer.observe(el));
}

/* ---------------------------- Animated counters -------------------------- */
function initCounters(): void {
  const counters = document.querySelectorAll<CounterEl>("[data-count]");
  if (!counters.length) return;

  const run = (el: CounterEl): void => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    const decimals = Number(el.dataset.decimals || 0);

    if (prefersReducedMotion()) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  const observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]): void => {
      entries.forEach((entry): void => {
        if (!entry.isIntersecting) return;
        run(entry.target as CounterEl);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el): void => observer.observe(el));
}

/* ---------------------------- Back to top -------------------------------- */
function initBackToTop(): void {
  const btn = document.getElementById("akmToTop");
  if (!btn) return;

  const toggle = (): void => {
    btn.classList.toggle("is-visible", window.scrollY > 420);
  };
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });

  btn.addEventListener("click", (): void => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* ---------------------------- Smooth anchor scroll ----------------------- */
function initSmoothScroll(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link): void => {
    link.addEventListener("click", (e: MouseEvent): void => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = document.getElementById("akmHeader")?.offsetHeight ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  });
}

/* ---------------------------- Image fallback ----------------------------- */
function initImageFallback(): void {
  const FALLBACK =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
        '<rect width="800" height="600" fill="#eef4fd"/>' +
        '<text x="50%" y="50%" font-family="sans-serif" font-size="26" fill="#718096" ' +
        'text-anchor="middle" dominant-baseline="middle">Fix it Mobile service center</text></svg>'
    );

  document.querySelectorAll<HTMLImageElement>("img").forEach((img): void => {
    img.addEventListener("error", (): void => {
      if (img.dataset.fallbackApplied === "1") return;
      img.dataset.fallbackApplied = "1";
      img.src = FALLBACK;
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event("error"));
    }
  });
}

/* ---------------------------- Gallery lightbox --------------------------- */
function initLightbox(): void {
  const items = document.querySelectorAll<HTMLElement>(".akm-gallery__item");
  if (!items.length) return;

  const box = document.createElement("div");
  box.className = "akm-lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image preview");
  box.innerHTML =
    '<button class="akm-lightbox__close" type="button" aria-label="Close preview">' +
    '<i class="bi bi-x-lg"></i></button>' +
    '<div><img alt=""><p class="akm-lightbox__cap"></p></div>';
  document.body.appendChild(box);

  const boxImg = box.querySelector("img") as HTMLImageElement;
  const boxCap = box.querySelector(".akm-lightbox__cap") as HTMLElement;
  const closeBtn = box.querySelector(".akm-lightbox__close") as HTMLButtonElement;

  const close = (): void => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  items.forEach((item): void => {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");

    const show = (): void => {
      const img = item.querySelector("img");
      if (!img) return;
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      boxCap.textContent = item.dataset.caption || img.alt;
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    item.addEventListener("click", show);
    item.addEventListener("keydown", (e: KeyboardEvent): void => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        show();
      }
    });
  });

  closeBtn.addEventListener("click", close);
  box.addEventListener("click", (e: MouseEvent): void => {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", (e: KeyboardEvent): void => {
    if (e.key === "Escape") close();
  });
}

/* ---------------------------- Form validation ---------------------------- */
const RULES: Record<FormKind, FieldRule[]> = {
  contact: [
    { name: "name", label: "Customer name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: true, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number (10–15 digits)." },
    { name: "email", label: "Email", required: false, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Enter a valid email address." },
    { name: "message", label: "Message", required: true, minLength: 10, maxLength: 600 },
  ],
  repair: [
    { name: "name", label: "Customer name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: true, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number (10–15 digits)." },
    { name: "brand", label: "Device brand", required: true },
    { name: "model", label: "Device model", required: true, minLength: 2, maxLength: 60 },
    { name: "service", label: "Service required", required: true },
    { name: "problem", label: "Problem description", required: true, minLength: 10, maxLength: 600 },
  ],
  review: [
    { name: "name", label: "Your name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: false, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number." },
    { name: "rating", label: "Rating", required: true },
    { name: "review", label: "Your review", required: true, minLength: 10, maxLength: 600 },
  ],
};

function fieldError(field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, rule: FieldRule): string {
  const value = field.value.trim();

  if (rule.required && !value) return `${rule.label} is required.`;
  if (!value) return "";
  if (rule.minLength && value.length < rule.minLength) return `${rule.label} must be at least ${rule.minLength} characters.`;
  if (rule.maxLength && value.length > rule.maxLength) return `${rule.label} must be under ${rule.maxLength} characters.`;
  if (rule.pattern && !rule.pattern.test(value)) return rule.message || `${rule.label} is not valid.`;
  return "";
}

function initForms(): void {
  document.querySelectorAll<HTMLFormElement>("form[data-akm-form]").forEach((form): void => {
    const kind = (form.dataset.akmForm || "contact") as FormKind;
    const rules = RULES[kind] || RULES.contact;
    const status = form.querySelector<HTMLElement>(".akm-form-status");
    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');

    const setStatus = (type: "ok" | "err", text: string): void => {
      if (!status) return;
      status.className = `akm-form-status is-visible akm-form-status--${type}`;
      status.innerHTML = `<i class="bi ${type === "ok" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill"}"></i><span>${text}</span>`;
    };

    const validateField = (rule: FieldRule): boolean => {
      const field = form.elements.namedItem(rule.name) as HTMLInputElement | null;
      if (!field) return true;
      const msg = fieldError(field, rule);
      field.classList.toggle("is-invalid", Boolean(msg));
      field.classList.toggle("is-valid", !msg && field.value.trim().length > 0);
      field.setAttribute("aria-invalid", msg ? "true" : "false");

      let feedback = field.parentElement?.querySelector<HTMLElement>(".invalid-feedback");
      if (!feedback && field.parentElement) {
        feedback = document.createElement("div");
        feedback.className = "invalid-feedback";
        field.parentElement.appendChild(feedback);
      }
      if (feedback) feedback.textContent = msg;
      return !msg;
    };

    rules.forEach((rule): void => {
      const field = form.elements.namedItem(rule.name) as HTMLInputElement | null;
      if (!field) return;
      const handler = (): void => void validateField(rule);
      field.addEventListener("blur", handler);
      field.addEventListener("input", (): void => {
        if (field.classList.contains("is-invalid")) handler();
      });
    });

    form.addEventListener("submit", (e: SubmitEvent): void => {
      e.preventDefault();
      let valid = true;
      rules.forEach((rule): void => {
        if (!validateField(rule)) valid = false;
      });

      if (!valid) {
        setStatus("err", "Please correct the highlighted fields and try again.");
        const firstInvalid = form.querySelector<HTMLElement>(".is-invalid");
        firstInvalid?.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.original = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…';
      }

      window.setTimeout((): void => {
        setStatus(
          "ok",
          "Thank you! Your request has been received. Our team will contact you shortly on the number provided."
        );
        form.reset();
        form.querySelectorAll(".is-valid, .is-invalid").forEach((el): void => {
          el.classList.remove("is-valid", "is-invalid");
        });
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitBtn.dataset.original || "Submit";
        }
        status?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      }, 900);
    });
  });
}

/* ---------------------------- Product filters ---------------------------- */
function initFilters(): void {
  const pills = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
  if (!pills.length) return;

  const targets = document.querySelectorAll<HTMLElement>("[data-category]");

  pills.forEach((pill): void => {
    pill.addEventListener("click", (): void => {
      const value = pill.dataset.filter || "all";
      pills.forEach((p): void => p.classList.toggle("is-active", p === pill));

      targets.forEach((card): void => {
        const match = value === "all" || card.dataset.category === value;
        card.style.display = match ? "" : "none";
        if (match) {
          card.classList.remove("is-visible");
          window.setTimeout((): void => card.classList.add("is-visible"), 20);
        }
      });
    });
  });
}

/* ---------------------------- Year in footer ----------------------------- */
function initYear(): void {
  document.querySelectorAll<HTMLElement>("[data-year]").forEach((el): void => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* ---------------------------- WhatsApp links ----------------------------- */
function initWhatsApp(): void {
  document.querySelectorAll<HTMLAnchorElement>("[data-wa]").forEach((link): void => {
    const product = link.dataset.wa || "";
    const text = product
      ? `Hello Fix it Mobile service center, I would like to enquire about: ${product}`
      : "Hello Fix it Mobile service center, I would like to know more about mobile repair services.";
    link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll<HTMLAnchorElement>("[data-tel]").forEach((link): void => {
    link.href = `tel:${PHONE}`;
  });
}

/* ---------------------------- Boot --------------------------------------- */
function boot(): void {
  initHeader();
  initActiveNav();
  initMobileNav();
  initReveal();
  initCounters();
  initBackToTop();
  initSmoothScroll();
  initImageFallback();
  initLightbox();
  initForms();
  initFilters();
  initYear();
  initWhatsApp();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

export {};
