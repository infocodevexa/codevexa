/* ==========================================================================
   CODEVEXA Technologies — main.js
   Pre-compiled output of assets/ts/main.ts (target ES2019).
   Rebuild with:  npx tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js
   Do not edit by hand — edit main.ts instead.
   ========================================================================== */
"use strict";

var qs = function (sel, root) {
  if (root === void 0) { root = document; }
  return root.querySelector(sel);
};

var qsa = function (sel, root) {
  if (root === void 0) { root = document; }
  return Array.prototype.slice.call(root.querySelectorAll(sel));
};

var prefersReducedMotion = function () {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/* 1. Page loader ---------------------------------------------------------- */
function initLoader() {
  var loader = qs("#pageLoader");
  if (!loader) return;

  document.body.classList.add("is-loading");

  var finished = false;
  var finish = function () {
    if (finished) return;
    finished = true;
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    window.setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  };

  if (document.readyState === "complete") {
    window.setTimeout(finish, 380);
  } else {
    window.addEventListener("load", function () { window.setTimeout(finish, 380); }, { once: true });
    window.setTimeout(finish, 3200);
  }
}

/* 2. Sticky header -------------------------------------------------------- */
function initStickyHeader() {
  var header = qs("#siteHeader");
  if (!header) return;

  var ticking = false;
  var update = function () {
    header.classList.toggle("is-stuck", window.scrollY > 24);
    ticking = false;
  };

  update();
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
}

/* 3. Mobile navigation ---------------------------------------------------- */
function initMobileNav() {
  var toggle = qs("#navToggle");
  var drawer = qs("#mobileNav");
  var backdrop = qs("#navBackdrop");
  var closeBtn = qs("#navClose");
  if (!toggle || !drawer || !backdrop) return;

  var open = function () {
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var firstLink = qs("a", drawer);
    if (firstLink) window.setTimeout(function () { firstLink.focus(); }, 320);
  };

  var close = function () {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", function () {
    if (drawer.classList.contains("is-open")) close();
    else open();
  });

  backdrop.addEventListener("click", close);
  if (closeBtn) closeBtn.addEventListener("click", close);

  qsa("a", drawer).forEach(function (link) {
    link.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) close();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 991 && drawer.classList.contains("is-open")) close();
  });
}

/* 4. Active nav link ------------------------------------------------------ */
function initActiveNav() {
  var update = function () {
    var normalizePath = function (path) {
      return path.replace(/\/+$/, "") || "/";
    };
    var currentPath = normalizePath(window.location.pathname);
    var currentHash = window.location.hash;
    qsa("[data-nav-link], [data-mobile-footer-link]").forEach(function (link) {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");

      var target = new URL(link.href, document.baseURI);
      if (normalizePath(target.pathname) === currentPath && (target.hash ? target.hash === currentHash : !currentHash)) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", target.hash ? "location" : "page");
      }
    });
  };

  update();
  window.addEventListener("hashchange", update);
}

/* 5. Scroll reveal -------------------------------------------------------- */
function initScrollReveal() {
  var items = qsa("[data-reveal], [data-stagger], .process");

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-revealed", "is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var delay = Number(el.dataset.revealDelay || 0);
      window.setTimeout(function () { el.classList.add("is-revealed", "is-visible"); }, delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  items.forEach(function (el) { observer.observe(el); });

  qsa("[data-stagger]").forEach(function (group) {
    var step = Number(group.dataset.stagger || 90);
    Array.prototype.forEach.call(group.children, function (child, index) {
      child.style.transitionDelay = index * step + "ms";
    });
  });
}

/* 6. Counters ------------------------------------------------------------- */
function animateCounter(el, config) {
  var target = config.target;
  var duration = config.duration;
  var decimals = config.decimals;
  var start = performance.now();

  var frame = function (now) {
    var progress = Math.min((now - start) / duration, 1);
    var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    var value = target * eased;
    el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
    if (progress < 1) window.requestAnimationFrame(frame);
    else el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
  };

  window.requestAnimationFrame(frame);
}

function initCounters() {
  var counters = qsa("[data-counter]");
  if (!counters.length) return;

  var run = function (el) {
    var target = Number(el.dataset.counter || 0);
    var decimals = Number(el.dataset.decimals || 0);
    var duration = Number(el.dataset.duration || 1800);

    if (prefersReducedMotion()) {
      el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
      return;
    }
    animateCounter(el, { target: target, duration: duration, decimals: decimals });
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      run(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  counters.forEach(function (el) { observer.observe(el); });
}

/* 7. Back to top ---------------------------------------------------------- */
function initBackToTop() {
  var btn = qs("#toTop");
  if (!btn) return;

  var update = function () {
    btn.classList.toggle("is-visible", window.scrollY > 520);
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var progress = maxScroll > 0 ? Math.max(0, Math.min(window.scrollY / maxScroll, 1)) * 100 : 0;
    btn.style.setProperty("--scroll-progress", progress + "%");
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
}

/* 8. Smooth anchors ------------------------------------------------------- */
function initSmoothAnchors() {
  qsa('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      var header = qs("#siteHeader");
      var offset = (header ? header.offsetHeight : 80) + 16;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
}

/* 9. Image fallback ------------------------------------------------------- */
var FALLBACK_IMAGE =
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

function initImageFallback() {
  qsa("img").forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK_IMAGE;
    });
  });
}

/* 10. Project filters ----------------------------------------------------- */
function initProjectFilters() {
  var buttons = qsa("[data-filter]");
  var items = qsa("[data-category]");
  var empty = qs("#filterEmpty");
  if (!buttons.length || !items.length) return;

  var apply = function (filter) {
    var visible = 0;

    items.forEach(function (item) {
      var categories = (item.dataset.category || "").split(" ");
      var match = filter === "all" || categories.indexOf(filter) !== -1;
      item.classList.toggle("is-hidden", !match);
      item.classList.remove("is-entering");

      if (match) {
        visible += 1;
        void item.offsetWidth;
        item.classList.add("is-entering");
      }
    });

    if (empty) empty.hidden = visible !== 0;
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

  apply("all");
}

/* 11. Project modal ------------------------------------------------------- */
function initProjectModal() {
  var modalEl = qs("#projectModal");
  if (!modalEl || typeof bootstrap === "undefined") return;

  var modal = new bootstrap.Modal(modalEl);

  var setText = function (sel, value) {
    var el = qs(sel, modalEl);
    if (el) el.textContent = value;
  };

  qsa("[data-project-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();

      var data = {
        title: trigger.dataset.title || "Project",
        category: trigger.dataset.categoryLabel || "Project",
        image: trigger.dataset.image || "",
        description: trigger.dataset.description || "",
        overview: trigger.dataset.overview || trigger.dataset.description || "",
        features: (trigger.dataset.features || "").split("|").filter(Boolean),
        tech: (trigger.dataset.tech || "").split("|").filter(Boolean),
        type: trigger.dataset.type || "Website",
        demo: trigger.dataset.demo || ""
      };

      var img = qs("#modalProjectImage", modalEl);
      if (img) {
        img.src = data.image;
        img.alt = data.title + " — project preview";
      }

      setText("#modalProjectTitle", data.title);
      setText("#modalProjectCategory", data.category);
      setText("#modalProjectType", data.type);
      setText("#modalProjectOverview", data.overview);

      var featureList = qs("#modalProjectFeatures", modalEl);
      if (featureList) {
        featureList.innerHTML = data.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
      }

      var techWrap = qs("#modalProjectTech", modalEl);
      if (techWrap) {
        techWrap.innerHTML = data.tech.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("");
      }

      var demoLink = qs("#modalProjectDemo", modalEl);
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

/* 12. Enquiry form -------------------------------------------------------- */
var ENQUIRY_ENDPOINT = ""; // <-- set your endpoint here to go live
var WHATSAPP_NUMBER = "919876543210";

function initEnquiryForm() {
  var form = qs("#enquiryForm");
  if (!form) return;

  var successBox = qs("#formSuccess");
  var errorBox = qs("#formError");
  var infoBox = qs("#formInfo");
  var submitBtn = qs("#enquirySubmit");
  var mobileInput = qs("#mobile");
  var emailInput = qs("#email");

  var params = new URLSearchParams(window.location.search);
  var pkg = params.get("package");
  var service = params.get("service");

  var packageSelect = qs("#package");
  if (pkg && packageSelect) {
    Array.prototype.slice.call(packageSelect.options).forEach(function (opt) {
      if (opt.value.toLowerCase() === pkg.toLowerCase()) packageSelect.value = opt.value;
    });
  }

  var serviceSelect = qs("#service");
  if (service && serviceSelect) {
    Array.prototype.slice.call(serviceSelect.options).forEach(function (opt) {
      if (opt.value.toLowerCase() === service.toLowerCase()) serviceSelect.value = opt.value;
    });
  }

  var show = function (box, visible) {
    if (!box) return;
    box.classList.toggle("is-visible", visible);
  };

  var hideAll = function () {
    show(successBox, false);
    show(errorBox, false);
    show(infoBox, false);
  };

  var emailValid = function (value) {
    return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());
  };

  var mobileValid = function (value) {
    var digits = value.replace(/[\s\-()]/g, "").replace(/^\+/, "");
    return /^\d{10,15}$/.test(digits);
  };

  var validateField = function (input) {
    var value = input.value.trim();
    var ok = true;

    if (input.hasAttribute("required") && !value) ok = false;
    if (ok && input.id === "email" && value) ok = emailValid(value);
    if (ok && input.id === "mobile" && value) ok = mobileValid(value);
    if (ok && input.id === "message" && value.length < 15) ok = false;
    if (ok && input.id === "name" && value.length < 2) ok = false;

    input.classList.toggle("is-invalid", !ok);
    input.classList.toggle("is-valid", ok && value.length > 0);
    return ok;
  };

  var fields = qsa("input, select, textarea", form).filter(function (el) {
    return el.type !== "checkbox" || el.hasAttribute("required");
  });

  fields.forEach(function (field) {
    field.addEventListener("blur", function () { validateField(field); });
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  var consentBox = qs("#consent");
  if (consentBox) {
    consentBox.addEventListener("change", function () {
      var consentError = qs("#consentError");
      if (consentBox.checked) {
        consentBox.classList.remove("is-invalid");
        if (consentError) consentError.hidden = true;
      }
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    hideAll();

    var consent = qs("#consent");
    var allValid = true;

    fields.forEach(function (field) {
      if (!validateField(field)) allValid = false;
    });

    var consentError = qs("#consentError");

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
      var firstInvalid = qs(".is-invalid", form);
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        firstInvalid.focus({ preventScroll: true });
      }
      return;
    }

    var nameEl = qs("#name");
    var companyEl = qs("#company");
    var budgetEl = qs("#budget");
    var messageEl = qs("#message");

    var payload = {
      name: (nameEl ? nameEl.value : "").trim(),
      email: (emailInput ? emailInput.value : "").trim(),
      mobile: (mobileInput ? mobileInput.value : "").trim(),
      company: (companyEl ? companyEl.value : "").trim(),
      service: serviceSelect ? serviceSelect.value : "",
      package: packageSelect ? packageSelect.value : "",
      budget: budgetEl ? budgetEl.value : "",
      message: (messageEl ? messageEl.value : "").trim(),
      submittedAt: new Date().toISOString()
    };

    if (!ENQUIRY_ENDPOINT) {
      show(infoBox, true);
      if (infoBox) infoBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.label = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Sending…';
    }

    try {
      var response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("Request failed with status " + response.status);

      form.reset();
      form.classList.remove("was-validated");
      qsa(".is-valid, .is-invalid", form).forEach(function (el) {
        el.classList.remove("is-valid", "is-invalid");
      });
      show(successBox, true);
      if (successBox) successBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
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

  qsa("[data-whatsapp]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      var nameEl = qs("#name");
      var messageEl = qs("#message");
      var budgetEl = qs("#budget");

      var name = nameEl ? nameEl.value.trim() : "";
      var service = serviceSelect ? serviceSelect.value : "";
      var pkgValue = packageSelect ? packageSelect.value : "";
      var budget = budgetEl ? budgetEl.value : "";
      var message = messageEl ? messageEl.value.trim() : "";

      var lines = [
        "Hello CODEVEXA Technologies, I would like to enquire about a project.",
        name ? "Name: " + name : "",
        service ? "Service: " + service : "",
        pkgValue ? "Package: " + pkgValue : "",
        budget ? "Budget: " + budget : "",
        message ? "Details: " + message : ""
      ].filter(Boolean);

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

/* 13. Pricing links ------------------------------------------------------- */
function initPricingLinks() {
  qsa("[data-package-link]").forEach(function (link) {
    var pkg = link.dataset.packageLink;
    if (!pkg) return;
    var base = link.getAttribute("href") || "enquiry.html";
    var url = new URL(base, window.location.href);
    url.searchParams.set("package", pkg);
    link.href = url.pathname + url.search + url.hash;
  });
}

/* 14. Footer year --------------------------------------------------------- */
function initYear() {
  qsa("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear().toString();
  });
}

/* 15. Tooltips ------------------------------------------------------------ */
function initTooltips() {
  if (typeof bootstrap === "undefined") return;
  qsa('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
  });
}

/* Boot -------------------------------------------------------------------- */
function boot() {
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
