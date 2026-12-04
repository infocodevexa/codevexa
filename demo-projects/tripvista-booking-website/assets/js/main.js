/* ==========================================================================
   TRIPVISTA — main.js
   Compiled output of assets/ts/main.ts  (target: ES2019)
   Do not edit by hand — edit main.ts and re-run `npx tsc`.
   ========================================================================== */
"use strict";

var AGENCY = {
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@tripvista.travel",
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

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function addDays(iso, days) {
  var d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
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

/* 4. Scroll reveal */
function initReveal() {
  var items = $$("[data-reveal], [data-stagger]");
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
    { threshold: 0.1, rootMargin: "0px 0px -55px 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
}

/* 5. Counters */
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

/* 6. Travel search panel */
function initSearchPanel() {
  var form = $("#searchForm");
  if (!form) return;

  var dest = $("#sDestination");
  var from = $("#sFrom");
  var to = $("#sTo");
  var travellers = $("#sTravellers");
  var type = $("#sType");

  if (from) {
    from.min = todayISO();
    from.addEventListener("change", function () {
      if (!to || !from.value) return;
      to.min = addDays(from.value, 1);
      if (to.value && to.value <= from.value) to.value = addDays(from.value, 1);
    });
  }
  if (to) to.min = addDays(todayISO(), 1);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!dest || !dest.value.trim()) {
      if (dest) {
        dest.focus();
        dest.classList.add("is-invalid");
        window.setTimeout(function () {
          dest.classList.remove("is-invalid");
        }, 1600);
      }
      return;
    }

    var params = new URLSearchParams();
    params.set("destination", dest.value.trim());
    if (from && from.value) params.set("from", from.value);
    if (to && to.value) params.set("to", to.value);
    if (travellers && travellers.value) params.set("adults", travellers.value);
    if (type && type.value) params.set("category", type.value);

    window.location.href = "enquiry.html?" + params.toString();
  });
}

/* 7. Package filtering */
function initPackageFilters() {
  var buttons = $$("[data-filter]");
  var cards = $$("[data-package-col]");
  var countEl = $("#packageCount");
  if (!buttons.length || !cards.length) return;

  var apply = function (filter) {
    var visible = 0;

    cards.forEach(function (card) {
      var cats = (card.dataset.category || "").split(" ");
      var show = filter === "all" || cats.indexOf(filter) !== -1;

      if (show) {
        card.classList.remove("is-hidden");
        void card.offsetWidth;
        card.style.opacity = "1";
        card.style.transform = "none";
        visible++;
      } else {
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";
        window.setTimeout(function () {
          if (card.style.opacity === "0") card.classList.add("is-hidden");
        }, 200);
      }
    });

    if (countEl) countEl.textContent = visible + " package" + (visible === 1 ? "" : "s");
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

/* 8. Package detail modal */
function initPackageModal() {
  var triggers = $$("[data-package-open]");
  var modalEl = document.getElementById("packageModal");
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
        data = JSON.parse(trigger.dataset.package || "null");
      } catch (err) {
        data = null;
      }
      if (!data) return;

      var setText = function (sel, value) {
        var el = $(sel, modalEl);
        if (el) el.textContent = value;
      };

      var hero = $("#pkgImage", modalEl);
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

      var acts = $("#pkgActivities", modalEl);
      if (acts) {
        acts.innerHTML = data.activities
          .map(function (a) {
            return "<span>" + escapeHtml(a) + "</span>";
          })
          .join("");
      }

      var itinerary = $("#pkgItinerary", modalEl);
      if (itinerary) {
        itinerary.innerHTML = data.itinerary
          .map(function (d) {
            return (
              '<div class="itinerary-day">' +
              '<div class="day-num">' + escapeHtml(d.day) + "</div>" +
              "<div><h6>" + escapeHtml(d.title) + "</h6><p>" + escapeHtml(d.desc) + "</p></div>" +
              "</div>"
            );
          })
          .join("");
      }

      var incl = $("#pkgInclusions", modalEl);
      if (incl) {
        incl.innerHTML = data.inclusions
          .map(function (i) {
            return '<li><i class="bi bi-check2-circle"></i><span>' + escapeHtml(i) + "</span></li>";
          })
          .join("");
      }

      var enquire = $("#pkgEnquire", modalEl);
      if (enquire) {
        enquire.href =
          "enquiry.html?destination=" +
          encodeURIComponent(data.location) +
          "&package=" +
          encodeURIComponent(data.title);
      }

      var bs = window.bootstrap;
      if (bs && bs.Modal) bs.Modal.getOrCreateInstance(modalEl).show();
    });
  });
}

/* 8b. Tour concept preview modal */
function initProjectModal() {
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

      var features = $("#projectModalFeatures", modalEl);
      if (features) {
        features.innerHTML = (data.features || [])
          .map(function (f) {
            return '<li><i class="bi bi-check2-circle"></i><span>' + escapeHtml(f) + "</span></li>";
          })
          .join("");
      }

      var tech = $("#projectModalTech", modalEl);
      if (tech) {
        tech.innerHTML = (data.tech || [])
          .map(function (t) {
            return "<span>" + escapeHtml(t) + "</span>";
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

/* 9. Gallery lightbox */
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
      var title = item.dataset.title || "Travel Gallery";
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

/* 10. Carousels */
function initCarousels() {
  var bs = window.bootstrap;
  if (!bs || !bs.Carousel) return;

  $$(".carousel").forEach(function (el) {
    var instance = bs.Carousel.getOrCreateInstance(el, {
      interval: Number(el.dataset.interval || 5500),
      ride: "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
    if (reducedMotion()) instance.pause();
  });
}

/* 11. FAQ accordion — single open */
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

/* 12. Traveller steppers */
function initSteppers() {
  $$("[data-stepper]").forEach(function (stepper) {
    var input = $("input", stepper);
    if (!input) return;

    var min = Number(input.min || 0);
    var max = Number(input.max || 20);

    var set = function (value) {
      var clamped = Math.max(min, Math.min(max, value));
      input.value = String(clamped);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };

    $$("[data-step]", stepper).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = Number(btn.getAttribute("data-step") || 1);
        set(Number(input.value || 0) + dir);
      });
    });

    input.addEventListener("blur", function () {
      var n = Number(input.value);
      set(isNaN(n) ? min : n);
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
      if (rect.bottom < -220 || rect.top > vh + 220) return;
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
      "Hi TripVista, I'd like to know more about your holiday packages.";
    link.href = "https://wa.me/" + AGENCY.whatsapp + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* 15. Contact details */
function initContactDetails() {
  $$('a[href^="tel:"]').forEach(function (a) {
    a.href = AGENCY.phoneHref;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = AGENCY.phone;
  });

  $$('a[href^="mailto:"]').forEach(function (a) {
    a.href = "mailto:" + AGENCY.email;
    if (a.dataset.keepText !== "true" && !a.querySelector("i")) a.textContent = AGENCY.email;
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
        '<rect width="800" height="600" fill="#e3edef"/>' +
        '<text x="400" y="298" fill="#0b6e6e" font-family="Georgia,serif" font-size="24" letter-spacing="6" text-anchor="middle">TRIPVISTA</text>' +
        '<text x="400" y="330" fill="#93aab0" font-family="Arial,Helvetica,sans-serif" font-size="11" letter-spacing="3" text-anchor="middle">IMAGE UNAVAILABLE</text>' +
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

/* 18. Newsletter */
function initNewsletter() {
  $$("[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("input", form);
      if (!input) return;

      var valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(input.value.trim());
      var note = $("[data-newsletter-note]", form.parentElement || form);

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

/* 19. Enquiry prefill */
function prefillEnquiry() {
  var params = new URLSearchParams(window.location.search);
  if (!params.toString()) return;

  var setValue = function (id, value) {
    if (!value) return;
    var el = $("#" + id);
    if (!el) return;

    if (el.tagName === "SELECT") {
      var match = Array.prototype.slice.call(el.options).find(function (o) {
        return o.value.toLowerCase() === value.toLowerCase();
      });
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

  var pkg = params.get("package");
  var req = $("#requirements");
  if (pkg && req && !req.value) {
    req.value = 'I\'m interested in the "' + pkg + '" package. ';
  }

  var banner = $("#prefillBanner");
  if (banner) {
    var dest = params.get("destination");
    banner.innerHTML =
      '<i class="bi bi-info-circle-fill"></i><span>We\'ve pre-filled your search' +
      (dest ? " for <strong>" + escapeHtml(dest) + "</strong>" : "") +
      ". Adjust anything you like before submitting.</span>";
    banner.classList.add("show");
  }
}

/* 20. Enquiry form */
function initEnquiryForm() {
  var form = $("#enquiryForm");
  if (!form) return;

  var successBox = $("#formSuccess");
  var errorBox = $("#formError");
  var submitBtn = $("#submitBtn", form);

  var emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var phoneRe = /^[+]?[\d\s\-()]{10,16}$/;

  var departure = $("#departureDate");
  var returnDate = $("#returnDate");

  if (departure) {
    departure.min = todayISO();
    departure.addEventListener("change", function () {
      if (!returnDate || !departure.value) return;
      returnDate.min = addDays(departure.value, 1);
      if (returnDate.value && returnDate.value <= departure.value) {
        returnDate.value = addDays(departure.value, 1);
      }
    });
  }
  if (returnDate) returnDate.min = addDays(todayISO(), 1);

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
    if (name === "mobile" && value && !phoneRe.test(value)) {
      return mark(field, false, "Enter a valid mobile number (10–15 digits).");
    }
    if (name === "adults" && value) {
      var n = Number(value);
      if (isNaN(n) || n < 1) return mark(field, false, "At least one adult is required.");
    }
    if (name === "children" && value) {
      var c = Number(value);
      if (isNaN(c) || c < 0) return mark(field, false, "Enter 0 or more children.");
    }
    if (name === "returnDate" && value && departure && departure.value && value <= departure.value) {
      return mark(field, false, "Return date must be after departure.");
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
      mobile: ($("#mobile") ? $("#mobile").value : "").trim(),
      destination: ($("#destination") ? $("#destination").value : "").trim(),
      departureDate: ($("#departureDate") ? $("#departureDate").value : "").trim(),
      returnDate: ($("#returnDate") ? $("#returnDate").value : "").trim(),
      adults: ($("#adults") ? $("#adults").value : "").trim(),
      children: ($("#children") ? $("#children").value : "").trim(),
      budget: ($("#budget") ? $("#budget").value : "").trim(),
      travelCategory: ($("#travelCategory") ? $("#travelCategory").value : "").trim(),
      requirements: ($("#requirements") ? $("#requirements").value : "").trim(),
      submittedAt: new Date().toISOString(),
    };

    var setLoading = function (loading) {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.innerHTML = loading
        ? '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…'
        : '<i class="bi bi-send-fill"></i> Submit Enquiry';
    };

    setLoading(true);

    var send = function () {
      if (AGENCY.enquiryEndpoint) {
        return fetch(AGENCY.enquiryEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).then(function (res) {
          if (!res.ok) throw new Error("Request failed with status " + res.status);
        });
      }
      console.info("[TripVista] Travel enquiry captured locally (demo mode):", payload);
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
            (payload.fullName.split(" ")[0] || "traveller") +
            "!</strong> Your enquiry has been validated. <strong>This is not a confirmed reservation.</strong> " +
            (AGENCY.enquiryEndpoint
              ? "A travel planner will contact you within 24 hours with availability and pricing."
              : "<em>Demo mode:</em> no backend is connected, so nothing was sent — see README.md to connect your endpoint.") +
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
        var banner = $("#prefillBanner");
        if (banner) banner.classList.remove("show");
      })
      .catch(function (err) {
        if (errorBox) {
          errorBox.classList.add("show");
          errorBox.innerHTML =
            '<i class="bi bi-exclamation-triangle-fill"></i><span>Something went wrong while sending your enquiry. Please try again, or reach us on WhatsApp.</span>';
        }
        console.error("[TripVista] Enquiry submission failed:", err);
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
