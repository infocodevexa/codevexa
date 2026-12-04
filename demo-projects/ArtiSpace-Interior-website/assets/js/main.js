/* ==========================================================================
   ARTISPACE — main.js
   Compiled output of assets/ts/main.ts  (target: ES2019)
   Do not edit by hand — edit main.ts and re-run `npx tsc`.
   ========================================================================== */
"use strict";

var STUDIO = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "studio@artispace.design",
  /**
   * BACKEND INTEGRATION POINT — set to your endpoint to enable real submission.
   * Empty string = demo mode (validates, shows success, logs to console).
   */
  enquiryEndpoint: "",
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
function $(sel, root) {
  return (root || document).querySelector(sel);
}

function $$(sel, root) {
  return Array.prototype.slice.call((root || document).querySelectorAll(sel));
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* 1. Header */
function initHeader() {
  var header = $(".site-header");
  if (!header) return;

  var onScroll = function () {
    header.classList.toggle("is-stuck", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* 2. Mobile navigation */
function initMobileNav() {
  var toggle = $(".nav-toggle");
  var drawer = $(".mobile-nav");
  var backdrop = $(".nav-backdrop");
  var closeBtn = $(".mobile-nav-close");
  if (!toggle || !drawer) return;

  var open = function () {
    drawer.classList.add("is-open");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };

  var close = function () {
    drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", function () {
    if (drawer.classList.contains("is-open")) close();
    else open();
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backdrop) backdrop.addEventListener("click", close);

  $$(".mobile-nav a").forEach(function (a) {
    a.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 991) close();
  });
}

/* 3. Active nav */
function initActiveNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  $$(".nav-link").forEach(function (link) {
    var href = (link.getAttribute("href") || "").split("#")[0];
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* 4. Hero slideshow */
function initHeroSlides() {
  var slides = $$(".hero-slide");
  var dots = $$(".hero-dot");
  if (slides.length < 2) return;

  var index = 0;
  var timer = 0;

  var show = function (i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) {
      s.classList.toggle("is-active", n === index);
    });
    dots.forEach(function (d, n) {
      d.classList.toggle("is-active", n === index);
      d.setAttribute("aria-current", n === index ? "true" : "false");
    });
  };

  var start = function () {
    if (reducedMotion()) return;
    window.clearInterval(timer);
    timer = window.setInterval(function () {
      show(index + 1);
    }, 6500);
  };

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
      start();
    });
  });

  show(0);
  start();
}

/* 5. Scroll reveal */
function initReveal() {
  var items = $$("[data-reveal], [data-stagger], .img-reveal");
  if (!items.length) return;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
}

/* 6. Counters */
function initCounters() {
  var counters = $$("[data-count]");
  if (!counters.length) return;

  var run = function (el) {
    var target = Number(el.dataset.count || 0);
    var duration = Number(el.dataset.countDuration || 1600);

    if (reducedMotion()) {
      el.textContent = String(target);
      return;
    }

    var start = performance.now();
    var step = function (now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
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

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(function (c) {
    observer.observe(c);
  });
}

/* 7. Before & After sliders */
function initBeforeAfter() {
  var sliders = $$("[data-ba]");
  if (!sliders.length) return;

  sliders.forEach(function (slider) {
    var dragging = false;

    var setPos = function (clientX) {
      var rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      slider.style.setProperty("--pos", pct.toFixed(2) + "%");
      slider.setAttribute("aria-valuenow", String(Math.round(pct)));
    };

    var currentPos = function () {
      var raw = slider.style.getPropertyValue("--pos") || "50%";
      var n = parseFloat(raw);
      return isNaN(n) ? 50 : n;
    };

    slider.addEventListener("pointerdown", function (e) {
      dragging = true;
      if (slider.setPointerCapture) {
        try {
          slider.setPointerCapture(e.pointerId);
        } catch (err) {
          /* ignore */
        }
      }
      setPos(e.clientX);
    });

    slider.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      setPos(e.clientX);
    });

    var stop = function () {
      dragging = false;
    };

    slider.addEventListener("pointerup", stop);
    slider.addEventListener("pointercancel", stop);
    slider.addEventListener("pointerleave", stop);

    slider.addEventListener("keydown", function (e) {
      var cur = currentPos();
      var next = cur;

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

/* 8. Project filters */
function initProjectFilters() {
  var buttons = $$("[data-filter]");
  var cards = $$("[data-project-col]");
  if (!buttons.length || !cards.length) return;

  var apply = function (filter) {
    cards.forEach(function (card) {
      var cats = (card.dataset.category || "").split(" ");
      var show = filter === "all" || cats.indexOf(filter) !== -1;

      if (show) {
        card.classList.remove("is-hidden");
        void card.offsetWidth;
        card.style.opacity = "1";
        card.style.transform = "none";
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";
        window.setTimeout(function () {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 200);
      }
    });
  };

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      apply(btn.dataset.filter || "all");
    });
  });
}

/* 9. Project detail modal */
function initProjectModal() {
  var triggers = $$("[data-project-open]");
  var modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach(function (trigger) {
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });

    trigger.addEventListener("click", function () {
      var data = null;
      try {
        data = JSON.parse(trigger.dataset.project || "null");
      } catch (err) {
        data = null;
      }
      if (!data) return;

      var setText = function (sel, value) {
        var el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      var hero = $("#projectModalImage", modalEl);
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

      var features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = data.features
          .map(function (f) {
            return '<li><i class="bi bi-dash"></i><span>' + escapeHtml(f) + "</span></li>";
          })
          .join("");
      }

      var thumbs = $("#projectModalThumbs", modalEl);
      if (thumbs) {
        thumbs.innerHTML = data.gallery
          .map(function (src, i) {
            return (
              '<img src="' + src + '" alt="' + escapeHtml(data.title) + " view " + (i + 1) +
              '" loading="lazy" data-pd-thumb="' + src + '" width="400" height="300" />'
            );
          })
          .join("");
      }

      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    });
  });

  modalEl.addEventListener("click", function (e) {
    var thumb = e.target.closest("[data-pd-thumb]");
    if (!thumb) return;
    var hero = $("#projectModalImage", modalEl);
    if (hero) hero.src = thumb.dataset.pdThumb || hero.src;
  });
}

/* 10. Gallery lightbox */
function initGallery() {
  var items = $$("[data-gallery]");
  var modalEl = document.getElementById("galleryModal");
  if (!items.length || !modalEl) return;

  var imgEl = $("#galleryModalImage", modalEl);
  var titleEl = $("#galleryModalTitle", modalEl);
  var captionEl = $("#galleryModalCaption", modalEl);

  items.forEach(function (item) {
    var open = function () {
      var inner = $("img", item);
      var src = item.dataset.full || (inner ? inner.src : "");
      var title = item.dataset.title || "Project Gallery";
      var caption = item.dataset.caption || "";

      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = title;
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    };

    item.addEventListener("click", function (e) {
      e.preventDefault();
      open();
    });

    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/* 11. Carousels */
function initCarousels() {
  var bs = window.bootstrap;
  if (!bs || !bs.Carousel) return;

  $$(".carousel").forEach(function (el) {
    var instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 6000),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (reducedMotion()) instance.pause();
  });
}

/* 12. FAQ accordion — single open */
function initAccordion() {
  $$(".faq-accordion").forEach(function (acc) {
    acc.addEventListener("show.bs.collapse", function (event) {
      var target = event.target;
      $$(".accordion-collapse.show", acc).forEach(function (open) {
        if (open === target) return;
        var btn = $('.accordion-button[data-bs-target="#' + open.id + '"]', acc);
        var bs = window.bootstrap;
        if (btn && bs && bs.Collapse) {
          bs.Collapse.getOrCreateInstance(open, { toggle: false }).hide();
        }
      });
    });
  });
}

/* 13. Parallax */
function initParallax() {
  var items = $$("[data-parallax]");
  if (!items.length || reducedMotion()) return;

  var ticking = false;

  var update = function () {
    var vh = window.innerHeight;
    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.bottom < -240 || rect.top > vh + 240) return;
      var speed = Number(el.dataset.parallax || 0.1);
      var offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = "translate3d(0, " + offset.toFixed(2) + "px, 0)";
    });
    ticking = false;
  };

  var onScroll = function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

/* 14. WhatsApp */
function initWhatsApp() {
  $$("[data-whatsapp]").forEach(function (link) {
    var message =
      link.dataset.whatsappMessage ||
      "Hi ArtiSpace, I'd like to book a design consultation for my project.";
    link.href = "https://wa.me/" + STUDIO.whatsapp + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* 15. Contact details */
function initContactDetails() {
  $$('a[href^="tel:"]').forEach(function (a) {
    a.href = STUDIO.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = STUDIO.phone;
  });

  $$('a[href^="mailto:"]').forEach(function (a) {
    a.href = "mailto:" + STUDIO.email;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = STUDIO.email;
  });
}

/* 16. Year */
function initYear() {
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
}

/* 17. Image fallback */
function initImageFallback() {
  var FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
        '<rect width="800" height="600" fill="#f1ebe3"/>' +
        '<text x="400" y="298" fill="#a8825a" font-family="Georgia,serif" font-size="22" letter-spacing="8" text-anchor="middle">ARTISPACE</text>' +
        '<text x="400" y="330" fill="#a79e94" font-family="Arial,Helvetica,sans-serif" font-size="11" letter-spacing="3" text-anchor="middle">IMAGE UNAVAILABLE</text>' +
        "</svg>"
    );

  document.addEventListener(
    "error",
    function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK;
    },
    true
  );
}

/* 18. Consultation enquiry form */
function initEnquiryForm() {
  var form = $("#enquiryForm");
  if (!form) return;

  var successBox = $("#formSuccess");
  var errorBox = $("#formError");
  var submitBtn = $("#submitBtn", form);

  var emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  var fields = $$("input[name], select[name], textarea[name]", form).filter(function (f) {
    return f.type !== "checkbox" && f.type !== "submit";
  });

  var mark = function (field, valid, message) {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    var parent = field.parentElement;
    var feedback = parent ? parent.querySelector(".invalid-feedback") : null;
    if (feedback && message) feedback.textContent = message;
    return valid;
  };

  var validate = function (field) {
    var value = field.value.trim();
    var name = field.name;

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
      var n = Number(value);
      if (isNaN(n) || n < 50) {
        return mark(field, false, "Enter an area of at least 50 sq ft.");
      }
    }
    if (value) return mark(field, true, "");
    field.classList.remove("is-invalid", "is-valid");
    return true;
  };

  fields.forEach(function (field) {
    field.addEventListener("blur", function () {
      validate(field);
    });
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (successBox) successBox.classList.remove("show");
    if (errorBox) errorBox.classList.remove("show");

    var valid = true;
    fields.forEach(function (f) {
      if (!validate(f)) valid = false;
    });

    var consent = $("#consent");
    if (consent && !consent.checked) {
      consent.classList.add("is-invalid");
      valid = false;
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      var first = $(".is-invalid", form);
      if (first) {
        first.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      }
      if (errorBox) {
        errorBox.classList.add("show");
        errorBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill"></i><span>Please fix the highlighted fields and try again.</span>';
      }
      return;
    }

    var payload = {
      fullName: ($("#fullName") ? $("#fullName").value : "").trim(),
      email: ($("#email") ? $("#email").value : "").trim(),
      phone: ($("#phone") ? $("#phone").value : "").trim(),
      propertyType: ($("#propertyType") ? $("#propertyType").value : "").trim(),
      area: ($("#area") ? $("#area").value : "").trim(),
      designStyle: ($("#designStyle") ? $("#designStyle").value : "").trim(),
      budget: ($("#budget") ? $("#budget").value : "").trim(),
      location: ($("#location") ? $("#location").value : "").trim(),
      requirements: ($("#requirements") ? $("#requirements").value : "").trim(),
      submittedAt: new Date().toISOString(),
    };

    var setLoading = function (loading) {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-arrow-right"></i> Request Consultation';
    };

    setLoading(true);

    var send = function () {
      if (STUDIO.enquiryEndpoint) {
        return fetch(STUDIO.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).then(function (res) {
          if (!res.ok) throw new Error("Request failed with status " + res.status);
        });
      }
      console.info("[ArtiSpace] Consultation enquiry captured locally (demo mode):", payload);
      return new Promise(function (resolve) {
        window.setTimeout(resolve, 900);
      });
    };

    send()
      .then(function () {
        if (successBox) {
          successBox.classList.add("show");
          successBox.innerHTML =
            '<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ' +
            (payload.fullName.split(" ")[0] || "there") +
            "!</strong> Your consultation request has been validated." +
            (STUDIO.enquiryEndpoint
              ? " Our studio will be in touch within one business day."
              : " <em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint.") +
            "</span>";
          successBox.scrollIntoView({
            behavior: reducedMotion() ? "auto" : "smooth",
            block: "center",
          });
        }
        form.reset();
        fields.forEach(function (f) {
          f.classList.remove("is-valid", "is-invalid");
        });
        if (consent) consent.classList.remove("is-invalid");
      })
      .catch(function (err) {
        if (errorBox) {
          errorBox.classList.add("show");
          errorBox.innerHTML =
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your request. Please try again, or reach us on WhatsApp.</span>';
        }
        console.error("[ArtiSpace] Enquiry submission failed:", err);
      })
      .then(function () {
        setLoading(false);
      });
  });
}

/* Boot */
function boot() {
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
