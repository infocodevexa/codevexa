/* ==========================================================================
   Fix it Mobile service center — Compiled JavaScript
   AUTO-GENERATED from assets/ts/app.ts
   Rebuild:  npx tsc assets/ts/app.ts --target ES2019 --outDir assets/js
   ========================================================================== */
"use strict";

var PHONE = "+919994184922";
var WHATSAPP = "919994184922";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------------------------- Header / Nav ------------------------------- */
function initHeader() {
  var header = document.getElementById("akmHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var burger = document.getElementById("akmBurger");
  var panel = document.getElementById("akmNavPanel");
  var backdrop = document.getElementById("akmNavBackdrop");
  if (!burger || !panel) return;

  var close = function () {
    panel.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    if (backdrop) backdrop.classList.remove("is-visible");
    document.body.style.overflow = "";
  };

  var open = function () {
    panel.classList.add("is-open");
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Close menu");
    if (backdrop) backdrop.classList.add("is-visible");
    document.body.style.overflow = "hidden";
  };

  burger.addEventListener("click", function () {
    if (panel.classList.contains("is-open")) close();
    else open();
  });

  if (backdrop) backdrop.addEventListener("click", close);

  panel.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 992) close();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("is-open")) close();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) close();
  });
}

/* ---------------------------- Active nav link ---------------------------- */
function initActiveNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".akm-nav__link").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------------------------- Mobile navigation ------------------------- */
function initMobileNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".akm-mobile-nav__link").forEach(function (link) {
    if (link.getAttribute("href") === path) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------------------------- Reveal on scroll --------------------------- */
function initReveal() {
  var items = document.querySelectorAll(".akm-reveal");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.dataset.delay || 0);
        window.setTimeout(function () { el.classList.add("is-visible"); }, delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  items.forEach(function (el) { observer.observe(el); });
}

/* ---------------------------- Animated counters -------------------------- */
function initCounters() {
  var counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  var run = function (el) {
    var target = Number(el.dataset.count || 0);
    var suffix = el.dataset.suffix || "";
    var decimals = Number(el.dataset.decimals || 0);

    if (prefersReducedMotion()) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    var duration = 1500;
    var start = performance.now();

    var tick = function (now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(function (el) { observer.observe(el); });
}

/* ---------------------------- Back to top -------------------------------- */
function initBackToTop() {
  var btn = document.getElementById("akmToTop");
  if (!btn) return;

  var toggle = function () {
    btn.classList.toggle("is-visible", window.scrollY > 420);
  };
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* ---------------------------- Smooth anchor scroll ----------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var header = document.getElementById("akmHeader");
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top: top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  });
}

/* ---------------------------- Image fallback ----------------------------- */
function initImageFallback() {
  var FALLBACK =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
        '<rect width="800" height="600" fill="#eef4fd"/>' +
        '<text x="50%" y="50%" font-family="sans-serif" font-size="26" fill="#718096" ' +
        'text-anchor="middle" dominant-baseline="middle">Fix it Mobile service center</text></svg>'
    );

  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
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
function initLightbox() {
  var items = document.querySelectorAll(".akm-gallery__item");
  if (!items.length) return;

  var box = document.createElement("div");
  box.className = "akm-lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image preview");
  box.innerHTML =
    '<button class="akm-lightbox__close" type="button" aria-label="Close preview">' +
    '<i class="bi bi-x-lg"></i></button>' +
    '<div><img alt=""><p class="akm-lightbox__cap"></p></div>';
  document.body.appendChild(box);

  var boxImg = box.querySelector("img");
  var boxCap = box.querySelector(".akm-lightbox__cap");
  var closeBtn = box.querySelector(".akm-lightbox__close");

  var close = function () {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  items.forEach(function (item) {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");

    var show = function () {
      var img = item.querySelector("img");
      if (!img) return;
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      boxCap.textContent = item.dataset.caption || img.alt;
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    item.addEventListener("click", show);
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        show();
      }
    });
  });

  closeBtn.addEventListener("click", close);
  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
}

/* ---------------------------- Form validation ---------------------------- */
var RULES = {
  contact: [
    { name: "name", label: "Customer name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: true, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number (10-15 digits)." },
    { name: "email", label: "Email", required: false, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Enter a valid email address." },
    { name: "message", label: "Message", required: true, minLength: 10, maxLength: 600 }
  ],
  repair: [
    { name: "name", label: "Customer name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: true, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number (10-15 digits)." },
    { name: "brand", label: "Device brand", required: true },
    { name: "model", label: "Device model", required: true, minLength: 2, maxLength: 60 },
    { name: "service", label: "Service required", required: true },
    { name: "problem", label: "Problem description", required: true, minLength: 10, maxLength: 600 }
  ],
  review: [
    { name: "name", label: "Your name", required: true, minLength: 2, maxLength: 60 },
    { name: "phone", label: "Mobile number", required: false, pattern: /^[+]?[\d\s-]{10,15}$/, message: "Enter a valid mobile number." },
    { name: "rating", label: "Rating", required: true },
    { name: "review", label: "Your review", required: true, minLength: 10, maxLength: 600 }
  ]
};

function fieldError(field, rule) {
  var value = field.value.trim();
  if (rule.required && !value) return rule.label + " is required.";
  if (!value) return "";
  if (rule.minLength && value.length < rule.minLength) return rule.label + " must be at least " + rule.minLength + " characters.";
  if (rule.maxLength && value.length > rule.maxLength) return rule.label + " must be under " + rule.maxLength + " characters.";
  if (rule.pattern && !rule.pattern.test(value)) return rule.message || rule.label + " is not valid.";
  return "";
}

function initForms() {
  document.querySelectorAll("form[data-akm-form]").forEach(function (form) {
    var kind = form.dataset.akmForm || "contact";
    var rules = RULES[kind] || RULES.contact;
    var status = form.querySelector(".akm-form-status");
    var submitBtn = form.querySelector('button[type="submit"]');

    var setStatus = function (type, text) {
      if (!status) return;
      status.className = "akm-form-status is-visible akm-form-status--" + type;
      status.innerHTML =
        '<i class="bi ' +
        (type === "ok" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill") +
        '"></i><span>' + text + "</span>";
    };

    var validateField = function (rule) {
      var field = form.elements.namedItem(rule.name);
      if (!field) return true;
      var msg = fieldError(field, rule);
      field.classList.toggle("is-invalid", Boolean(msg));
      field.classList.toggle("is-valid", !msg && field.value.trim().length > 0);
      field.setAttribute("aria-invalid", msg ? "true" : "false");

      var feedback = field.parentElement ? field.parentElement.querySelector(".invalid-feedback") : null;
      if (!feedback && field.parentElement) {
        feedback = document.createElement("div");
        feedback.className = "invalid-feedback";
        field.parentElement.appendChild(feedback);
      }
      if (feedback) feedback.textContent = msg;
      return !msg;
    };

    rules.forEach(function (rule) {
      var field = form.elements.namedItem(rule.name);
      if (!field) return;
      var handler = function () { validateField(rule); };
      field.addEventListener("blur", handler);
      field.addEventListener("input", function () {
        if (field.classList.contains("is-invalid")) handler();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      rules.forEach(function (rule) {
        if (!validateField(rule)) valid = false;
      });

      if (!valid) {
        setStatus("err", "Please correct the highlighted fields and try again.");
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.original = submitBtn.innerHTML;
        submitBtn.innerHTML =
          '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending…';
      }

      window.setTimeout(function () {
        setStatus(
          "ok",
          "Thank you! Your request has been received. Our team will contact you shortly on the number provided."
        );
        form.reset();
        form.querySelectorAll(".is-valid, .is-invalid").forEach(function (el) {
          el.classList.remove("is-valid", "is-invalid");
        });
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitBtn.dataset.original || "Submit";
        }
        if (status) {
          status.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "center"
          });
        }
      }, 900);
    });
  });
}

/* ---------------------------- Product filters ---------------------------- */
function initFilters() {
  var pills = document.querySelectorAll("[data-filter]");
  if (!pills.length) return;

  var targets = document.querySelectorAll("[data-category]");

  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var value = pill.dataset.filter || "all";
      pills.forEach(function (p) { p.classList.toggle("is-active", p === pill); });

      targets.forEach(function (card) {
        var match = value === "all" || card.dataset.category === value;
        card.style.display = match ? "" : "none";
        if (match) {
          card.classList.remove("is-visible");
          window.setTimeout(function () { card.classList.add("is-visible"); }, 20);
        }
      });
    });
  });
}

/* ---------------------------- Year in footer ----------------------------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
}

/* ---------------------------- WhatsApp links ----------------------------- */
function initWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var product = link.dataset.wa || "";
    var text = product
      ? "Hello Fix it Mobile service center, I would like to enquire about: " + product
      : "Hello Fix it Mobile service center, I would like to know more about mobile repair services.";
    link.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-tel]").forEach(function (link) {
    link.href = "tel:" + PHONE;
  });
}

/* ---------------------------- Boot --------------------------------------- */
function boot() {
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
