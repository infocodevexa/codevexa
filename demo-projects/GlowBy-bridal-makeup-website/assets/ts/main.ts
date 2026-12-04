/* ==========================================================================
   GLOWBY — main.ts
   Gallery filtering, lightbox, before/after slider, carousels, reveals,
   package prefill and the bridal booking enquiry form.
   Compile with:  npx tsc   (see README.md)
   ========================================================================== */

/* --------------------------------------------------------------------------
   Config
   -------------------------------------------------------------------------- */
const STUDIO = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@glowby.studio",
  instagram: "https://instagram.com/glowby.studio",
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
   6. Before & After comparison slider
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
   7. Gallery category filters
   -------------------------------------------------------------------------- */
function initGalleryFilters(): void {
  const buttons = $$<HTMLButtonElement>("[data-filter]");
  const items = $$<HTMLElement>("[data-gallery-col]");
  const countEl = $("#galleryCount");
  if (!buttons.length || !items.length) return;

  const apply = (filter: string): void => {
    let visible = 0;

    items.forEach((item) => {
      const cats = (item.dataset.category || "").split(" ");
      const show = filter === "all" || cats.indexOf(filter) !== -1;

      if (show) {
        item.classList.remove("is-hidden");
        void item.offsetWidth;
        item.style.opacity = "1";
        item.style.transform = "none";
        visible++;
      } else {
        item.style.opacity = "0";
        item.style.transform = "translateY(10px)";
        window.setTimeout(() => {
          if (item.style.opacity === "0") item.classList.add("is-hidden");
        }, 200);
      }
    });

    if (countEl) countEl.textContent = `${visible} look${visible === 1 ? "" : "s"}`;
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
   8. Lightbox
   -------------------------------------------------------------------------- */
function initLightbox(): void {
  const items = $$<HTMLElement>("[data-lightbox]");
  const modalEl = document.getElementById("lightboxModal");
  if (!items.length || !modalEl) return;

  const imgEl = $<HTMLImageElement>("#lightboxImage", modalEl);
  const titleEl = $("#lightboxTitle", modalEl);
  const captionEl = $("#lightboxCaption", modalEl);

  items.forEach((item) => {
    const open = (): void => {
      const inner = $<HTMLImageElement>("img", item);
      const src = item.dataset.full || (inner ? inner.src : "");
      const title = item.dataset.title || "Makeup Gallery";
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
   9. Carousels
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
   10. FAQ accordion — single open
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
   11. Parallax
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
   12. WhatsApp links
   -------------------------------------------------------------------------- */
function initWhatsApp(): void {
  $$<HTMLAnchorElement>("[data-whatsapp]").forEach((link) => {
    const message =
      link.dataset.whatsappMessage ||
      "Hi GlowBy, I'd like to enquire about bridal makeup for my wedding.";
    link.href = `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* --------------------------------------------------------------------------
   13. Contact details & Instagram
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

  $$<HTMLAnchorElement>("[data-instagram]").forEach((a) => {
    a.href = STUDIO.instagram;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

/* --------------------------------------------------------------------------
   14. Year
   -------------------------------------------------------------------------- */
function initYear(): void {
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* --------------------------------------------------------------------------
   15. Image fallback
   -------------------------------------------------------------------------- */
function initImageFallback(): void {
  const FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#f7e9e6"/>
        <text x="400" y="298" fill="#5b2a3d" font-family="Georgia,serif"
              font-size="26" letter-spacing="6" text-anchor="middle">GLOWBY</text>
        <text x="400" y="330" fill="#b3a0a4" font-family="Arial,Helvetica,sans-serif"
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
   16. Enquiry prefill (package / event type from query string)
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

  setValue("makeupPackage", params.get("package"));
  setValue("eventType", params.get("event"));

  const banner = $("#prefillBanner");
  if (banner) {
    const pkg = params.get("package");
    banner.innerHTML = `<i class="bi bi-stars"></i><span>We've pre-selected${
      pkg ? ` the <strong>${escapeHtml(pkg)}</strong>` : " your details"
    }. Adjust anything you like before sending.</span>`;
    banner.classList.add("show");
  }
}

/* --------------------------------------------------------------------------
   17. Bridal booking enquiry form
   -------------------------------------------------------------------------- */
function initEnquiryForm(): void {
  const form = $<HTMLFormElement>("#enquiryForm");
  if (!form) return;

  const successBox = $("#formSuccess");
  const errorBox = $("#formError");
  const submitBtn = $<HTMLButtonElement>("#submitBtn", form);

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  const eventDate = $<HTMLInputElement>("#eventDate");
  if (eventDate) eventDate.min = todayISO();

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
    if (name === "people" && value) {
      const n = Number(value);
      if (Number.isNaN(n) || n < 1 || n > 30) {
        return mark(field, false, "Enter between 1 and 30 people.");
      }
    }
    if (name === "eventDate" && value) {
      const chosen = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) return mark(field, false, "Please choose today or a future date.");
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
      eventType: ($<HTMLSelectElement>("#eventType")?.value || "").trim(),
      eventDate: ($<HTMLInputElement>("#eventDate")?.value || "").trim(),
      eventLocation: ($<HTMLInputElement>("#eventLocation")?.value || "").trim(),
      makeupPackage: ($<HTMLSelectElement>("#makeupPackage")?.value || "").trim(),
      people: ($<HTMLInputElement>("#people")?.value || "").trim(),
      requirements: ($<HTMLTextAreaElement>("#requirements")?.value || "").trim(),
      submittedAt: new Date().toISOString(),
    };

    const setLoading = (loading: boolean): void => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-send-fill"></i> Send Enquiry';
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
        console.info("[GlowBy] Bridal enquiry captured locally (demo mode):", payload);
        await new Promise((resolve) => window.setTimeout(resolve, 900));
      }
    };

    send()
      .then(() => {
        if (successBox) {
          successBox.classList.add("show");
          successBox.innerHTML = `<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ${
            payload.fullName.split(" ")[0] || "lovely"
          }!</strong> Your enquiry has been validated.${
            STUDIO.enquiryEndpoint
              ? " We'll be in touch within 24 hours to confirm availability for your date."
              : " <em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint."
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
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your enquiry. Please try again, or message us on WhatsApp.</span>';
        }
        // eslint-disable-next-line no-console
        console.error("[GlowBy] Enquiry submission failed:", err);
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
  initBeforeAfter();
  initGalleryFilters();
  initLightbox();
  initCarousels();
  initAccordion();
  initParallax();
  initWhatsApp();
  initContactDetails();
  initYear();
  initImageFallback();
  prefillEnquiry();
  initEnquiryForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
