/* ============================================================
   SMILECARE DENTAL CLINIC — main.ts
   All interactive behaviour for every page of the site.
   ------------------------------------------------------------
   1.  Constants & types
   2.  Utilities
   3.  Image fallback handling
   4.  Header: sticky + mobile navigation
   5.  Scroll reveal (IntersectionObserver)
   6.  Animated counters
   7.  Reusable carousel
   8.  Gallery lightbox
   9.  Before / after comparison slider
   10. Appointment form
   11. Contact form
   12. Treatment filtering
   13. Back to top & footer year
   14. Boot
============================================================ */

/* ------------------------------------------------------------
   1. CONSTANTS & TYPES
------------------------------------------------------------ */

interface CarouselOptions {
  autoplay: number;
  perView: [number, number, number]; // [desktop, tablet, mobile]
}

interface LightboxEntry {
  src: string;
  caption: string;
}

type ToastKind = "success" | "error" | "info";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s\-()]{10,18}$/;

/** Inline SVG used whenever a remote photograph fails to load. */
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#dbeef2"/><stop offset="100%" stop-color="#c7e4ea"/>' +
      "</linearGradient></defs>" +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<circle cx="400" cy="268" r="52" fill="#087E8B" opacity="0.28"/>' +
      '<text x="400" y="356" font-family="Poppins,Arial,sans-serif" font-size="21" ' +
      'fill="#0B3C5D" opacity="0.55" text-anchor="middle">SmileCare Dental Clinic</text>' +
      "</svg>"
  );

/* ------------------------------------------------------------
   2. UTILITIES
------------------------------------------------------------ */

function qs<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

function qsa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Show a floating toast notification. */
function showToast(message: string, kind: ToastKind = "success"): void {
  const stack = qs<HTMLElement>("#scToastStack");
  if (!stack) return;

  const icons: Record<ToastKind, string> = {
    success: "bi-check-circle-fill",
    error: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill",
  };

  const toast = document.createElement("div");
  toast.className = `sc-toast sc-toast--${kind}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<i class="bi ${icons[kind]}"></i><span>${message}</span>`;
  stack.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 380);
  }, 3200);
}

/** Today's date as a yyyy-mm-dd string, for `<input type="date" min>`. */
function todayISO(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/* ------------------------------------------------------------
   3. IMAGE FALLBACK HANDLING
------------------------------------------------------------ */

/**
 * Attach an error handler to every image so a failed remote URL degrades
 * gracefully into a branded placeholder instead of a broken-image icon.
 */
function initImageFallbacks(): void {
  const handle = (img: HTMLImageElement): void => {
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = FALLBACK_IMAGE;
    img.classList.add("sc-img-fallback");
  };

  qsa<HTMLImageElement>("img").forEach((img) => {
    img.addEventListener("error", () => handle(img));
    // Catch images that already failed before this script ran.
    if (img.complete && img.naturalWidth === 0) handle(img);
  });
}

/* ------------------------------------------------------------
   4. HEADER: STICKY + MOBILE NAVIGATION
------------------------------------------------------------ */

function initHeader(): void {
  const header = qs<HTMLElement>("#scHeader");
  const burger = qs<HTMLButtonElement>("#scMenuToggle");
  const nav = qs<HTMLElement>("#scNav");
  const backdrop = qs<HTMLElement>("#scNavBackdrop");

  /* Sticky state */
  const onScroll = (): void => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile drawer */
  const setNav = (open: boolean): void => {
    if (!nav || !burger || !backdrop) return;
    nav.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("sc-no-scroll", open);
  };

  burger?.addEventListener("click", () => {
    setNav(!nav?.classList.contains("is-open"));
  });

  backdrop?.addEventListener("click", () => setNav(false));

  qsa<HTMLAnchorElement>(".sc-nav__link, .sc-nav__cta").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") setNav(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) setNav(false);
  });
}

/* ------------------------------------------------------------
   5. SCROLL REVEAL
------------------------------------------------------------ */

function initReveal(): void {
  const elements = qsa<HTMLElement>(".sc-reveal");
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
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   6. ANIMATED COUNTERS
------------------------------------------------------------ */

function initCounters(): void {
  const counters = qsa<HTMLElement>(".sc-counter");
  if (!counters.length) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.target ?? "0");
    const suffix = el.dataset.suffix ?? "";
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value.toLocaleString("en-IN")}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    counters.forEach((el) => {
      const target = Number(el.dataset.target ?? "0");
      el.textContent = `${target.toLocaleString("en-IN")}${el.dataset.suffix ?? ""}`;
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
    { threshold: 0.35 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   7. REUSABLE CAROUSEL
------------------------------------------------------------ */

class SmileCarousel {
  private readonly root: HTMLElement;
  private readonly track: HTMLElement | null;
  private readonly slides: HTMLElement[];
  private readonly dotsWrap: HTMLElement | null;
  private readonly prevBtn: HTMLButtonElement | null;
  private readonly nextBtn: HTMLButtonElement | null;
  private readonly options: CarouselOptions;

  private index = 0;
  private perView = 1;
  private timer: number | null = null;
  private pointerStartX = 0;
  private pointerDelta = 0;

  constructor(root: HTMLElement) {
    this.root = root;
    this.track = root.querySelector<HTMLElement>(".sc-carousel__track");
    this.slides = Array.from(root.querySelectorAll<HTMLElement>(".sc-carousel__slide"));
    this.dotsWrap = root.querySelector<HTMLElement>("[data-carousel-dots]");
    this.prevBtn = root.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    this.nextBtn = root.querySelector<HTMLButtonElement>("[data-carousel-next]");

    const parts = (root.dataset.perView ?? "3,2,1").split(",").map((n) => Number(n.trim()));
    this.options = {
      autoplay: Number(root.dataset.autoplay ?? "0"),
      perView: [
        parts[0] || 3,
        parts[1] || 2,
        parts[2] || 1,
      ],
    };

    if (!this.track || this.slides.length === 0) return;

    this.perView = this.computePerView();
    this.bind();
    this.buildDots();
    this.render();
    this.startAutoplay();
  }

  private computePerView(): number {
    const width = window.innerWidth;
    if (width < 768) return this.options.perView[2];
    if (width < 1200) return this.options.perView[1];
    return this.options.perView[0];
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

    // Pause while hovered or focused.
    this.root.addEventListener("mouseenter", () => this.stopAutoplay());
    this.root.addEventListener("mouseleave", () => this.startAutoplay());
    this.root.addEventListener("focusin", () => this.stopAutoplay());
    this.root.addEventListener("focusout", () => this.startAutoplay());

    // Keyboard support.
    this.root.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        this.goTo(this.index - 1);
        this.restartAutoplay();
      } else if (event.key === "ArrowRight") {
        this.goTo(this.index + 1);
        this.restartAutoplay();
      }
    });

    // Pointer / touch swipe.
    const viewport = this.root.querySelector<HTMLElement>(".sc-carousel__viewport");
    if (!viewport) return;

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
      if (Math.abs(this.pointerDelta) > 45) {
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

  private buildDots(): void {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";
    for (let i = 0; i <= this.maxIndex; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sc-carousel__dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        this.goTo(i);
        this.restartAutoplay();
      });
      this.dotsWrap.appendChild(dot);
    }
  }

  private refresh(): void {
    const next = this.computePerView();
    if (next !== this.perView) {
      this.perView = next;
      this.buildDots();
    }
    this.index = Math.min(this.index, this.maxIndex);
    this.render();
  }

  private render(): void {
    if (!this.track) return;
    const offset = (this.index * 100) / this.perView;
    this.track.style.transform = `translate3d(-${offset}%, 0, 0)`;

    if (this.dotsWrap) {
      qsa<HTMLButtonElement>(".sc-carousel__dot", this.dotsWrap).forEach((dot, i) => {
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
    if (this.options.autoplay <= 0 || this.timer !== null) return;
    this.timer = window.setInterval(() => this.goTo(this.index + 1), this.options.autoplay);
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
  qsa<HTMLElement>(".sc-carousel").forEach((el) => new SmileCarousel(el));
}

/* ------------------------------------------------------------
   8. GALLERY LIGHTBOX
------------------------------------------------------------ */

function initLightbox(): void {
  const triggers = qsa<HTMLElement>("[data-lightbox]");
  const lightbox = qs<HTMLElement>("#scLightbox");
  const image = qs<HTMLImageElement>("#scLightboxImg");
  const caption = qs<HTMLElement>("#scLightboxCaption");
  const closeBtn = qs<HTMLButtonElement>("#scLightboxClose");
  const prevBtn = qs<HTMLButtonElement>("#scLightboxPrev");
  const nextBtn = qs<HTMLButtonElement>("#scLightboxNext");

  if (!lightbox || !image || triggers.length === 0) return;

  const entries: LightboxEntry[] = triggers.map((trigger) => {
    const img = trigger.querySelector<HTMLImageElement>("img");
    const label = trigger.querySelector<HTMLElement>(".sc-gallery__overlay span");
    return {
      src: img?.getAttribute("src") ?? "",
      caption: label?.textContent?.trim() || img?.alt || "SmileCare Dental Clinic",
    };
  });

  let current = 0;

  const show = (index: number): void => {
    current = (index + entries.length) % entries.length;
    const entry = entries[current];
    image.src = entry.src;
    image.alt = entry.caption;
    if (caption) caption.textContent = entry.caption;
  };

  const open = (index: number): void => {
    show(index);
    lightbox.hidden = false;
    document.body.classList.add("sc-no-scroll");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    closeBtn?.focus();
  };

  const close = (): void => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("sc-no-scroll");
    window.setTimeout(() => {
      lightbox.hidden = true;
    }, 320);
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
   9. BEFORE / AFTER COMPARISON SLIDER
------------------------------------------------------------ */

function initCompareSliders(): void {
  qsa<HTMLElement>("[data-compare]").forEach((root) => {
    const range = root.querySelector<HTMLInputElement>(".sc-compare__range");
    const before = root.querySelector<HTMLElement>(".sc-compare__before");
    const handle = root.querySelector<HTMLElement>(".sc-compare__handle");
    if (!range || !before || !handle) return;

    const update = (value: number): void => {
      const clamped = Math.min(100, Math.max(0, value));
      before.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      handle.style.left = `${clamped}%`;
    };

    update(Number(range.value));
    range.addEventListener("input", () => update(Number(range.value)));
  });
}

/* ------------------------------------------------------------
   10. APPOINTMENT FORM
------------------------------------------------------------ */

function setFieldError(input: HTMLElement, message: string): void {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  const error = qs<HTMLElement>(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = message;
}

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

function validateAppointment(form: HTMLFormElement): boolean {
  const name = qs<HTMLInputElement>("#apName", form);
  const phone = qs<HTMLInputElement>("#apPhone", form);
  const email = qs<HTMLInputElement>("#apEmail", form);
  const treatment = qs<HTMLSelectElement>("#apTreatment", form);
  const doctor = qs<HTMLSelectElement>("#apDoctor", form);
  const date = qs<HTMLInputElement>("#apDate", form);
  const time = qs<HTMLInputElement>("#apTime", form);

  let valid = true;

  if (!name || name.value.trim().length < 2) {
    if (name) setFieldError(name, "Please enter the patient's full name.");
    valid = false;
  } else if (name) setFieldValid(name);

  const digits = phone?.value.replace(/\D/g, "") ?? "";
  if (!phone || !PHONE_PATTERN.test(phone.value.trim()) || digits.length < 10 || digits.length > 15) {
    if (phone) setFieldError(phone, "Enter a valid mobile number (10–15 digits).");
    valid = false;
  } else if (phone) setFieldValid(phone);

  if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
    if (email) setFieldError(email, "Enter a valid email address.");
    valid = false;
  } else if (email) setFieldValid(email);

  if (!treatment || !treatment.value) {
    if (treatment) setFieldError(treatment, "Please select a treatment.");
    valid = false;
  } else if (treatment) setFieldValid(treatment);

  if (!doctor || !doctor.value) {
    if (doctor) setFieldError(doctor, "Please select a doctor.");
    valid = false;
  } else if (doctor) setFieldValid(doctor);

  if (!date || !date.value) {
    if (date) setFieldError(date, "Please choose a preferred date.");
    valid = false;
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${date.value}T00:00:00`);
    if (Number.isNaN(chosen.getTime())) {
      setFieldError(date, "Please choose a valid date.");
      valid = false;
    } else if (chosen < today) {
      setFieldError(date, "The appointment date cannot be in the past.");
      valid = false;
    } else {
      setFieldValid(date);
    }
  }

  if (!time || !time.value) {
    if (time) setFieldError(time, "Please choose a preferred time.");
    valid = false;
  } else if (time) setFieldValid(time);

  return valid;
}

function initAppointmentForm(): void {
  const form = qs<HTMLFormElement>("#scAppointmentForm");
  if (!form) return;

  const dateInput = qs<HTMLInputElement>("#apDate", form);
  const submitBtn = qs<HTMLButtonElement>("#scAppointmentSubmit");
  const resetBtn = qs<HTMLButtonElement>("#scAppointmentReset");
  const successBox = qs<HTMLElement>("#scAppointmentSuccess");

  if (dateInput) dateInput.min = todayISO();

  qsa<HTMLElement>(".sc-form__input", form).forEach((input) => {
    input.addEventListener("input", () => clearFieldState(input));
    input.addEventListener("change", () => clearFieldState(input));
  });

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    if (!validateAppointment(form)) {
      showToast("Please correct the highlighted fields.", "error");
      form.querySelector<HTMLElement>(".is-invalid")?.focus();
      return;
    }

    // --- Simulated submission -------------------------------------------
    // A production build would POST this payload to a booking API and only
    // show confirmation once the server responds with a booking reference.
    const label = submitBtn?.querySelector<HTMLElement>(".sc-btn__label");
    const originalLabel = label?.textContent ?? "Book Appointment";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="sc-spinner" aria-hidden="true"></span> Sending request…';
    }

    window.setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `${originalLabel} <i class="bi bi-arrow-right"></i>`;
      }

      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      showToast("Request sent (demo) — no appointment has been booked.", "success");

      form.reset();
      qsa<HTMLElement>(".sc-form__input", form).forEach((input) => clearFieldState(input));
      if (dateInput) dateInput.min = todayISO();
    }, 1400);
  });

  resetBtn?.addEventListener("click", () => {
    window.setTimeout(() => {
      qsa<HTMLElement>(".sc-form__input", form).forEach((input) => clearFieldState(input));
      if (successBox) successBox.hidden = true;
      if (dateInput) dateInput.min = todayISO();
    }, 0);
  });
}

/* ------------------------------------------------------------
   11. CONTACT FORM
------------------------------------------------------------ */

function initContactForm(): void {
  const form = qs<HTMLFormElement>("#scContactForm");
  if (!form) return;

  const name = qs<HTMLInputElement>("#ctName", form);
  const email = qs<HTMLInputElement>("#ctEmail", form);
  const message = qs<HTMLTextAreaElement>("#ctMessage", form);

  qsa<HTMLElement>(".sc-form__input", form).forEach((input) => {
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
      showToast("Please correct the highlighted fields.", "error");
      return;
    }

    showToast("Message sent (demo) — connect a backend to deliver it.", "success");
    form.reset();
    qsa<HTMLElement>(".sc-form__input", form).forEach((input) => clearFieldState(input));
  });
}

/* ------------------------------------------------------------
   12. TREATMENT FILTERING
------------------------------------------------------------ */

function initTreatmentFilter(): void {
  const filters = qsa<HTMLButtonElement>("#scTreatmentFilters .sc-filter");
  const cards = qsa<HTMLElement>(".sc-treatment-col");
  if (!filters.length || !cards.length) return;

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      button.classList.add("is-active");

      const filter = button.dataset.filter ?? "all";

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });
}

/* ------------------------------------------------------------
   13. BACK TO TOP & FOOTER YEAR
------------------------------------------------------------ */

function initBackToTop(): void {
  const button = qs<HTMLButtonElement>("#scBackTop");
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

function initFooterYear(): void {
  const year = qs<HTMLElement>("#scYear");
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ------------------------------------------------------------
   14. BOOT
------------------------------------------------------------ */

function boot(): void {
  initImageFallbacks();
  initHeader();
  initReveal();
  initCounters();
  initCarousels();
  initLightbox();
  initCompareSliders();
  initAppointmentForm();
  initContactForm();
  initTreatmentFilter();
  initBackToTop();
  initFooterYear();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
