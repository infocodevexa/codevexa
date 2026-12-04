/* ==========================================================================
   IRONFORGE FITNESS — main.js
   Compiled output of assets/ts/main.ts  (target: ES2019)
   Do not edit by hand — edit main.ts and re-run `npx tsc`.
   ========================================================================== */
"use strict";

var SITE = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@ironforgefitness.com",
  address: "IronForge Fitness, 24 Steel Street, Andheri West, Mumbai 400053",
  /**
   * BACKEND INTEGRATION POINT — set to your endpoint to enable real submission.
   * Empty string = demo mode (validates, shows success, logs to console).
   */
  enquiryEndpoint: "",
};

var $ = function (sel, root) {
  return (root || document).querySelector(sel);
};
var $$ = function (sel, root) {
  return Array.prototype.slice.call((root || document).querySelectorAll(sel));
};
var prefersReducedMotion = function () {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/* 1. Page loader */
function initLoader() {
  var loader = $(".page-loader");
  if (!loader) return;
  var hide = function () {
    loader.classList.add("is-done");
    window.setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  };
  if (document.readyState === "complete") {
    window.setTimeout(hide, 350);
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(hide, 350);
    }, { once: true });
    window.setTimeout(hide, 3200);
  }
}

/* 2. Sticky header */
function initHeader() {
  var header = $(".site-header");
  if (!header) return;
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* 3. Mobile nav */
function initMobileNav() {
  var toggle = $(".nav-toggle");
  var drawer = $(".mobile-nav");
  var backdrop = $(".nav-backdrop");
  var closeBtn = $(".mobile-nav-close");
  if (!toggle || !drawer) return;

  var open = function () {
    drawer.classList.add("is-open");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
  };
  var close = function () {
    drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", function () {
    if (drawer.classList.contains("is-open")) close();
    else open();
  });
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (backdrop) backdrop.addEventListener("click", close);
  $$(".mobile-nav a").forEach(function (l) {
    l.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 991) close();
  });
}

/* 4. Active nav */
function initActiveNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  var hash = window.location.hash;

  $$(".nav-link").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var parts = href.split("#");
    var file = parts[0];
    var frag = parts[1];
    var fileMatch = file === "" || file === path || (path === "" && file === "index.html");
    if (frag && hash && "#" + frag === hash) link.classList.add("active");
    else if (!frag && fileMatch && !hash) link.classList.add("active");
  });

  if (path !== "index.html" && path !== "") return;

  var sectionLinks = $$('.nav-link[href^="#"]');
  if (!sectionLinks.length) return;

  var targets = [];
  sectionLinks.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var el = document.getElementById(id);
    if (el) targets.push({ link: link, el: el });
  });
  if (!targets.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(function (l) {
          l.classList.remove("active");
        });
        targets.forEach(function (t) {
          if (t.el === entry.target) t.link.classList.add("active");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  targets.forEach(function (t) {
    observer.observe(t.el);
  });
}

/* 5. Smooth scroll */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#" || id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      var header = $(".site-header");
      var headerH = header ? header.clientHeight : 72;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top: top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
}

/* 6. Scroll reveal */
function initReveal() {
  var items = $$("[data-reveal], [data-stagger]");
  if (!items.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }
  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.dataset.revealDelay || 0);
        if (delay > 0) {
          window.setTimeout(function () {
            el.classList.add("is-visible");
          }, delay);
        } else {
          el.classList.add("is-visible");
        }
        obs.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  items.forEach(function (el) {
    observer.observe(el);
  });
}

/* 7. Counters */
function initCounters() {
  var counters = $$("[data-count]");
  if (!counters.length) return;

  var run = function (el) {
    var target = Number(el.dataset.count || 0);
    var duration = Number(el.dataset.countDuration || 1800);
    if (prefersReducedMotion()) {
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

/* 8. Back to top */
function initBackToTop() {
  var btn = $(".back-to-top");
  if (!btn) return;
  var onScroll = function () {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* 9. Image fallback */
function initImageFallback() {
  var FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
        '<rect width="800" height="600" fill="#181818"/>' +
        '<g fill="none" stroke="#2e2e2e" stroke-width="2"><path d="M0 0 L800 600 M800 0 L0 600"/></g>' +
        '<text x="400" y="300" fill="#d7ff00" font-family="Arial,Helvetica,sans-serif" font-size="26" font-weight="bold" letter-spacing="6" text-anchor="middle">IRONFORGE</text>' +
        '<text x="400" y="336" fill="#6b6b6b" font-family="Arial,Helvetica,sans-serif" font-size="14" letter-spacing="3" text-anchor="middle">IMAGE UNAVAILABLE</text>' +
        "</svg>"
    );

  $$("img").forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK;
    });
  });
}

/* 10. Gallery lightbox */
function initGallery() {
  var items = $$("[data-gallery-item]");
  var modalEl = document.getElementById("galleryModal");
  if (!items.length || !modalEl) return;

  var imgEl = $("#galleryModalImage", modalEl);
  var titleEl = $("#galleryModalTitle", modalEl);
  var captionEl = $("#galleryModalCaption", modalEl);

  items.forEach(function (item) {
    var open = function () {
      var inner = $("img", item);
      var src = item.dataset.full || (inner ? inner.src : "");
      var title = item.dataset.title || "Workout Gallery";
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

/* 11. Project filters */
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
        card.style.transform = "translateY(14px)";
        window.setTimeout(function () {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 220);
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

/* 12. Project modals */
function initProjectModals() {
  var triggers = $$("[data-project-open]");
  var modalEl = document.getElementById("projectModal");
  if (!triggers.length || !modalEl) return;

  triggers.forEach(function (trigger) {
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

      var img = $("#projectModalImage", modalEl);
      if (img) {
        img.src = data.image;
        img.alt = data.title;
      }
      setText("#projectModalTitle", data.title);
      setText("#projectModalCategory", data.category);
      setText("#projectModalOverview", data.overview);

      var featureList = $("#projectModalFeatures", modalEl);
      if (featureList) {
        featureList.innerHTML = data.features
          .map(function (f) {
            return '<li><i class="bi bi-check2-circle"></i><span>' + f + "</span></li>";
          })
          .join("");
      }
      var techList = $("#projectModalTech", modalEl);
      if (techList) {
        techList.innerHTML = data.tech
          .map(function (t) {
            return "<span>" + t + "</span>";
          })
          .join("");
      }

      var demoWrap = $("#projectModalDemoWrap", modalEl);
      var demoLink = $("#projectModalDemo", modalEl);
      if (demoWrap && demoLink) {
        if (data.demo) {
          demoWrap.classList.remove("d-none");
          demoLink.href = data.demo;
        } else {
          demoWrap.classList.add("d-none");
          demoLink.href = "#";
        }
      }

      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    });
  });
}

/* 13. Plan prefill */
var PLAN_MAP = {
  basic: "Basic Membership",
  standard: "Standard Membership",
  premium: "Premium Membership",
  "personal-training": "Personal Training",
  custom: "Custom Requirement",
};

function initPlanPrefill() {
  var select = $("#membership");
  if (!select) return;
  var params = new URLSearchParams(window.location.search);
  var plan = (params.get("plan") || "").toLowerCase();
  if (!plan) return;
  var value = PLAN_MAP[plan];
  if (!value) return;
  var matched = Array.prototype.slice.call(select.options).some(function (o) {
    return o.value === value;
  });
  if (matched) {
    select.value = value;
    select.classList.add("is-valid");
  }
  var banner = $("#planBanner");
  if (banner) {
    banner.textContent =
      "You selected the " + value + ". Complete the form and we'll confirm availability.";
    banner.classList.add("show");
  }
}

/* 14. Enquiry form */
function initEnquiryForm() {
  var form = $("#enquiryForm");
  if (!form) return;

  var successBox = $("#formSuccess");
  var errorBox = $("#formError");
  var submitBtn = $("#submitBtn", form);
  var emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  var showError = function (field, message) {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    var parent = field.parentElement;
    var feedback = parent ? parent.querySelector(".invalid-feedback") : null;
    if (feedback) feedback.textContent = message;
    field.setAttribute("aria-invalid", "true");
  };
  var showValid = function (field) {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.removeAttribute("aria-invalid");
  };

  var validateField = function (field) {
    var value = field.value.trim();
    var name = field.name;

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
      var age = Number(value);
      if (isNaN(age) || age < 12 || age > 100) {
        showError(field, "Enter an age between 12 and 100.");
        return false;
      }
    }
    if (name === "joiningDate" && value) {
      var chosen = new Date(value);
      var today = new Date();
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

  var fields = $$("input[name], select[name], textarea[name]", form).filter(function (f) {
    return f.type !== "checkbox" && f.type !== "submit";
  });

  fields.forEach(function (field) {
    field.addEventListener("blur", function () {
      validateField(field);
    });
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  var dateInput = $("#joiningDate");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (successBox) successBox.classList.remove("show");
    if (errorBox) errorBox.classList.remove("show");

    var valid = true;
    fields.forEach(function (field) {
      if (!validateField(field)) valid = false;
    });

    var consent = $("#consent");
    if (consent && !consent.checked) {
      valid = false;
      consent.classList.add("is-invalid");
    } else if (consent) {
      consent.classList.remove("is-invalid");
    }

    if (!valid) {
      var firstInvalid = $(".is-invalid", form);
      if (firstInvalid) {
        firstInvalid.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "center",
        });
        firstInvalid.focus({ preventScroll: true });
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
      mobile: ($("#mobile") ? $("#mobile").value : "").trim(),
      age: ($("#age") ? $("#age").value : "").trim(),
      gender: ($("#gender") ? $("#gender").value : "").trim(),
      membership: ($("#membership") ? $("#membership").value : "").trim(),
      goal: ($("#goal") ? $("#goal").value : "").trim(),
      joiningDate: ($("#joiningDate") ? $("#joiningDate").value : "").trim(),
      message: ($("#message") ? $("#message").value : "").trim(),
      submittedAt: new Date().toISOString(),
      page: window.location.href,
    };

    var setLoading = function (loading) {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-send-fill"></i> Submit Enquiry';
    };

    setLoading(true);

    var request =
      SITE.enquiryEndpoint && window.fetch
        ? fetch(SITE.enquiryEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }).then(function (res) {
            if (!res.ok) throw new Error("Request failed with status " + res.status);
          })
        : new Promise(function (resolve) {
            console.info(
              "[IronForge] Enquiry captured locally (demo mode, no backend configured):",
              payload
            );
            window.setTimeout(resolve, 900);
          });

    request
      .then(function () {
        if (successBox) {
          successBox.classList.add("show");
          successBox.innerHTML =
            '<i class="bi bi-check-circle-fill"></i><span><strong>Thank you, ' +
            (payload.fullName.split(" ")[0] || "friend") +
            "!</strong> Your enquiry has been validated successfully." +
            (SITE.enquiryEndpoint
              ? " Our team will contact you within 24 hours."
              : " <em>Demo mode:</em> no backend is connected yet, so nothing was sent — see README.md to connect your endpoint.") +
            "</span>";
          successBox.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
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
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your enquiry. Please try again, or reach us on WhatsApp.</span>';
        }
        console.error("[IronForge] Enquiry submission failed:", err);
      })
      .then(function () {
        setLoading(false);
      });
  });
}

/* 15. WhatsApp */
function initWhatsApp() {
  var links = $$("[data-whatsapp]");
  if (!links.length) return;
  links.forEach(function (link) {
    var message =
      link.dataset.whatsappMessage ||
      "Hi IronForge Fitness! I'd like to know more about your gym memberships and training programs.";
    link.href = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* 16. Year */
function initYear() {
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
}

/* 17. Parallax */
function initParallax() {
  var items = $$("[data-parallax]");
  if (!items.length || prefersReducedMotion()) return;
  var ticking = false;

  var update = function () {
    var vh = window.innerHeight;
    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      var speed = Number(el.dataset.parallax || 0.12);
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

/* 18. Carousels */
function initCarousels() {
  var bs = window.bootstrap;
  if (!bs || !bs.Carousel) return;
  $$(".carousel").forEach(function (el) {
    var instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 5000),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (prefersReducedMotion()) instance.pause();
  });
}

/* 19. Accordion single-open */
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

/* 20. Contact details */
function initContactDetails() {
  $$('a[href^="tel:"]').forEach(function (a) {
    a.href = SITE.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = SITE.phone;
  });
  $$('a[href^="mailto:"]').forEach(function (a) {
    a.href = "mailto:" + SITE.email;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = SITE.email;
  });
}

/* Boot */
function boot() {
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
