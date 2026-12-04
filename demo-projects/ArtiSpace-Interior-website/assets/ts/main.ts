/* ==========================================================================
   ARTISPACE — main.ts
   Interior design studio: hero slideshow, before/after sliders, project
   filtering, modals, lightbox, carousels, reveals, consultation form.
   Compile with:  npx tsc   (see README.md)
   ========================================================================== */

/* --------------------------------------------------------------------------
   Config
   -------------------------------------------------------------------------- */
const STUDIO = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "studio@artispace.design",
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
   3. Active nav link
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
   4. Hero slideshow
   -------------------------------------------------------------------------- */
function initHeroSlides(): void {
  const slides = $$<HTMLElement>(".hero-slide");
  const dots = $$<HTMLButtonElement>(".hero-dot");
  if (slides.length < 2) return;

  let index = 0;
  let timer = 0;

  const show = (i: number): void => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("is-active", n === index));
    dots.forEach((d, n) => {
      d.classList.toggle("is-active", n === index);
      d.setAttribute("aria-current", n === index ? "true" : "false");
    });
  };

  const start = (): void => {
    if (reducedMotion()) return;
    window.clearInterval(timer);
    timer = window.setInterval(() => show(index + 1), 6500);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      show(i);
      start();
    });
  });

  show(0);
  start();
}

/* --------------------------------------------------------------------------
   5. Scroll reveal
   -------------------------------------------------------------------------- */
function initReveal(): void {
  const items = $$("[data-reveal], [data-stagger], .img-reveal");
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
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Animated counters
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
   7. Before & After comparison sliders
   -------------------------------------------------------------------------- */
function initBeforeAfter(): void {
  const sliders = $$<HTMLElement>("[data-ba]");
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    let dragging = false;

    const setPos = (clientX: number): void => {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      slider.style.setProperty("--pos", pct.toFixed(2) + "%");
      slider.setAttribute("aria-valuenow", String(Math.round(pct)));
    };

    const currentPos = (): number => {
      const raw = slider.style.getPropertyValue("--pos") || "50%";
      const n = parseFloat(raw);
      return Number.isNaN(n) ? 50 : n;
    };

    slider.addEventListener("pointerdown", (e: PointerEvent) => {
      dragging = true;
      if (slider.setPointerCapture) {
        try {
          slider.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      }
      setPos(e.clientX);
    });

    slider.addEventListener("pointermove", (e: PointerEvent) => {
      if (!dragging) return;
      setPos(e.clientX);
    });

    const stop = (): void => {
      dragging = false;
    };

    slider.addEventListener("pointerup", stop);
    slider.addEventListener("pointercancel", stop);
    slider.addEventListener("pointerleave", stop);

    slider.addEventListener("keydown", (e: KeyboardEvent) => {
      const cur = currentPos();
      let next = cur;

      if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, cur - 4);
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(100, cur + 4);
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 100;
      else return;

      e.preventDefault();
      slider.style.setProperty("--pos", next + "%");
      slider.setAttribute("aria-valuenow", String(Math.round(next)));
    });
  });
}

/* --------------------------------------------------------------------------
   8. Project filters (projects.html)
   -------------------------------------------------------------------------- */
function initProjectFilters(): void {
  const buttons = $$<HTMLButtonElement>("[data-filter]");
  const cards = $$<HTMLElement>("[data-project-col]");
  if (!buttons.length || !cards.length) return;

  const apply = (filter: string): void => {
    cards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      const show = filter === "all" || cats.indexOf(filter) !== -1;

      if (show) {
        card.classList.remove("is-hidden");
        void card.offsetWidth;
        card.style.opacity = "1";
        card.style.transform = "none";
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";
        window.setTimeout(() => {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 200);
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
   9. Project detail modal
   -------------------------------------------------------------------------- */
interface ProjectData {
  title: string;
  category: string;
  style: string;
  type: string;
  area: string;
  location: string;
  year: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
}

function initProjectModal(): void {
  const triggers = $$<HTMLElement>("[data-project-open]");
  const modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });

    trigger.addEventListener("click", () => {
      let data: ProjectData | null = null;
      try {
        data = JSON.parse(trigger.dataset.project || "null") as ProjectData;
      } catch {
        data = null;
      }
      if (!data) return;

      const setText = (sel: string, value: string): void => {
        const el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      const hero = $<HTMLImageElement>("#projectModalImage", modalEl);
      if (hero) {
        hero.src = data.image;
        hero.alt = data.title;
      }

      setText("#projectModalTitle", data.title);
      setText("#projectModalCategory", data.category);
      setText("#projectModalStyle", data.style);
      setText("#projectModalType", data.type);
      setText("#projectModalArea", data.area);
      setText("#projectModalLocation", data.location);
      setText("#projectModalYear", data.year);
      setText("#projectModalDesc", data.description);

      const features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = data.features
          .map((f) => `<li><i class="bi bi-dash"></i><span>${escapeHtml(f)}</span></li>`)
          .join("");
      }

      const thumbs = $("#projectModalThumbs", modalEl);
      if (thumbs) {
        thumbs.innerHTML = data.gallery
          .map(
            (src, i) =>
              `<img src="${src}" alt="${escapeHtml(data!.title)} view ${i + 1}" loading="lazy"
                    data-pd-thumb="${src}" width="400" height="300" />`
          )
          .join("");
      }

      const bs = (window as unknown as { bootstrap?: any }).bootstrap;
      bs?.Modal?.getOrCreateInstance(modalEl).show();
    });
  });

  // Swap the hero image when a thumbnail is clicked
  modalEl.addEventListener("click", (e: Event) => {
    const thumb = (e.target as HTMLElement).closest<HTMLElement>("[data-pd-thumb]");
    if (!thumb) return;
    const hero = $<HTMLImageElement>("#projectModalImage", modalEl);
    if (hero) hero.src = thumb.dataset.pdThumb || hero.src;
  });
}

/* --------------------------------------------------------------------------
   10. Gallery lightbox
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
      const title = item.dataset.title || "Project Gallery";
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
   11. Carousels
   -------------------------------------------------------------------------- */
function initCarousels(): void {
  const bs = (window as unknown as { bootstrap?: any }).bootstrap;
  if (!bs?.Carousel) return;

  $$<HTMLElement>(".carousel").forEach((el) => {
    const instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 6000),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (reducedMotion()) instance.pause();
  });
}

/* --------------------------------------------------------------------------
   12. FAQ accordion — single open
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
   13. Subtle parallax
   -------------------------------------------------------------------------- */
function initParallax(): void {
  const items = $$<HTMLElement>("[data-parallax]");
  if (!items.length || reducedMotion()) return;

  let ticking = false;

  const update = (): void => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -240 || rect.top > vh + 240) return;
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
      "Hi ArtiSpace, I'd like to book a design consultation for my project.";
    link.href = `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* --------------------------------------------------------------------------
   15. Contact details
   -------------------------------------------------------------------------- */
function initContactDetails(): void {
  $$<HTMLAnchorElement>('a[href^="tel:"]').forEach((a) => {
    a.href = STUDIO.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = STUDIO.phone;
  });

  $$<HTMLAnchorElement>('a[href^="mailto:"]').forEach((a) => {
    a.href = `mailto:${STUDIO.email}`;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = STUDIO.email;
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
        <rect width="800" height="600" fill="#f1ebe3"/>
        <text x="400" y="298" fill="#a8825a" font-family="Georgia,serif"
              font-size="22" letter-spacing="8" text-anchor="middle">ARTISPACE</text>
        <text x="400" y="330" fill="#a79e94" font-family="Arial,Helvetica,sans-serif"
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
   18. Consultation enquiry form
   -------------------------------------------------------------------------- */
function initEnquiryForm(): void {
  const form = $<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = $("#formSuccess");
  const errorBox = $("#formError");
  const submitBtn = $<HTMLButtonElement>("#submitBtn", form);

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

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
    if (name === "phone" && value && !phoneRe.test(value)) {
      return mark(field, false, "Enter a valid phone number (10–15 digits).");
    }
    if (name === "area" && value) {
      const n = Number(value);
      if (Number.isNaN(n) || n < 50) {
        return mark(field, false, "Enter an area of at least 50 sq ft.");
      }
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
      phone: ($<HTMLInputElement>("#phone")?.value || "").trim(),
      propertyType: ($<HTMLSelectElement>("#propertyType")?.value || "").trim(),
      area: ($<HTMLInputElement>("#area")?.value || "").trim(),
      designStyle: ($<HTMLSelectElement>("#designStyle")?.value || "").trim(),
      budget: ($<HTMLSelectElement>("#budget")?.value || "").trim(),
      location: ($<HTMLInputElement>("#location")?.value || "").trim(),
      requirements: ($<HTMLTextAreaElement>("#requirements")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
    };

    const setLoading = (loading: boolean): void => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-arrow-right"></i> Request Consultation';
    };

    setLoading(true);

    const send = async (): Promise<void> => {
      if (STUDIO.enquiryEndpoint) {
        const res = await fetch(STUDIO.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      } else {
        // DEMO MODE — no backend configured. Nothing is transmitted or stored.
        // eslint-disable-next-line no-console
        console.info("[ArtiSpace] Consultation enquiry captured locally (demo mode):", payload);
        await new Promise((resolve) => window.setTimeout(resolve, 900));
      }
    };

    send()
      .then(() => {
        if (successBox) {
          successBox.classList.add("show");
          successBox.innerHTML = `<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ${
            payload.fullName.split(" ")[0] || "there"
          }!</strong> Your consultation request has been validated.${
            STUDIO.enquiryEndpoint
              ? " Our studio will be in touch within one business day."
              : " <em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint."
          }</span>`;
          successBox.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
        }
        form.reset();
        fields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
        consent?.classList.remove("is-invalid");
      })
      .catch((err) => {
        if (errorBox) {
          errorBox.classList.add("show");
          errorBox.innerHTML =
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your request. Please try again, or reach us on WhatsApp.</span>';
        }
        // eslint-disable-next-line no-console
        console.error("[ArtiSpace] Enquiry submission failed:", err);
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
  initHeroSlides();
  initReveal();
  initCounters();
  initBeforeAfter();
  initProjectFilters();
  initProjectModal();
  initGallery();
  initCarousels();
  initAccordion();
  initParallax();
  initWhatsApp();
  initContactDetails();
  initYear();
  initImageFallback();
  initEnquiryForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
