/* ==========================================================================
   CODEVEXA Technologies — main.ts
   All interactive behaviour for the site.
   Compile with:  npx tsc assets/ts/main.ts --target ES2019 --outFile assets/js/main.js
   (a pre-compiled assets/js/main.js is included so the site runs without a build step)
   ========================================================================== */
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* --------------------------------------------------------------------------
   1. Page loader
   -------------------------------------------------------------------------- */
function initLoader() {
    const loader = qs("#pageLoader");
    if (!loader)
        return;
    document.body.classList.add("is-loading");
    const finish = () => {
        loader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        window.setTimeout(() => loader.remove(), 700);
    };
    if (document.readyState === "complete") {
        window.setTimeout(finish, 380);
    }
    else {
        window.addEventListener("load", () => window.setTimeout(finish, 380), { once: true });
        // Safety net so the loader can never trap the page.
        window.setTimeout(finish, 3200);
    }
}
/* --------------------------------------------------------------------------
   2. Sticky header
   -------------------------------------------------------------------------- */
function initStickyHeader() {
    const header = qs("#siteHeader");
    if (!header)
        return;
    const threshold = 24;
    let ticking = false;
    const update = () => {
        header.classList.toggle("is-stuck", window.scrollY > threshold);
        ticking = false;
    };
    update();
    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });
}
/* --------------------------------------------------------------------------
   3. Mobile navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const toggle = qs("#navToggle");
    const drawer = qs("#mobileNav");
    const backdrop = qs("#navBackdrop");
    const closeBtn = qs("#navClose");
    if (!toggle || !drawer || !backdrop)
        return;
    const open = () => {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
        toggle.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        drawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        const firstLink = qs("a", drawer);
        if (firstLink)
            window.setTimeout(() => firstLink.focus(), 320);
    };
    const close = () => {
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
    if (closeBtn)
        closeBtn.addEventListener("click", close);
    qsa("a", drawer).forEach((link) => {
        link.addEventListener("click", close);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && drawer.classList.contains("is-open"))
            close();
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 991 && drawer.classList.contains("is-open"))
            close();
    });
}
/* --------------------------------------------------------------------------
   4. Active navigation link
   -------------------------------------------------------------------------- */
function initActiveNav() {
    const update = () => {
        const normalizePath = (path) => path.replace(/\/+$/, "") || "/";
        const currentPath = normalizePath(window.location.pathname);
        const currentHash = window.location.hash;
        qsa("[data-nav-link], [data-mobile-footer-link]").forEach((link) => {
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
function initScrollReveal() {
    const items = qsa("[data-reveal], [data-stagger], .process");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-revealed", "is-visible"));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            const el = entry.target;
            const delay = Number(el.dataset.revealDelay || 0);
            window.setTimeout(() => el.classList.add("is-revealed", "is-visible"), delay);
            observer.unobserve(el);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    items.forEach((el) => observer.observe(el));
    // Stagger children: assign incremental transition delays.
    qsa("[data-stagger]").forEach((group) => {
        const step = Number(group.dataset.stagger || 90);
        Array.from(group.children).forEach((child, index) => {
            child.style.transitionDelay = `${index * step}ms`;
        });
    });
}
/* --------------------------------------------------------------------------
   6. Animated counters
   -------------------------------------------------------------------------- */
function animateCounter(el, config) {
    const { target, duration, decimals } = config;
    const start = performance.now();
    const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        // easeOutExpo for a premium feel
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const value = target * eased;
        el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
        if (progress < 1)
            window.requestAnimationFrame(frame);
        else
            el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toString();
    };
    window.requestAnimationFrame(frame);
}
function initCounters() {
    const counters = qsa("[data-counter]");
    if (!counters.length)
        return;
    const run = (el) => {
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
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            run(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.4 });
    counters.forEach((el) => observer.observe(el));
}
/* --------------------------------------------------------------------------
   7. Back to top
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const btn = qs("#toTop");
    if (!btn)
        return;
    const update = () => {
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
function initSmoothAnchors() {
    qsa('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const id = link.getAttribute("href");
            if (!id || id === "#")
                return;
            const target = document.querySelector(id);
            if (!target)
                return;
            event.preventDefault();
            const header = qs("#siteHeader");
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
const FALLBACK_IMAGE = "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#635bff"/><stop offset="1" stop-color="#00c2a8"/></linearGradient></defs>' +
        '<rect width="800" height="560" fill="url(#g)"/>' +
        '<g fill="#ffffff" opacity="0.92" font-family="Manrope,Arial,sans-serif" text-anchor="middle">' +
        '<text x="400" y="288" font-size="30" font-weight="700">CODEVEXA Technologies</text>' +
        '<text x="400" y="326" font-size="17" opacity="0.8">Preview unavailable</text></g></svg>');
function initImageFallback() {
    qsa("img").forEach((img) => {
        img.addEventListener("error", () => {
            if (img.dataset.fallbackApplied === "true")
                return;
            img.dataset.fallbackApplied = "true";
            img.src = FALLBACK_IMAGE;
        }, { once: false });
    });
}
/* --------------------------------------------------------------------------
   10. Project filtering (home and projects pages)
   -------------------------------------------------------------------------- */
function initProjectFilters() {
    const buttons = qsa("[data-filter]");
    const items = qsa("[data-category]");
    const empty = qs("#filterEmpty");
    if (!buttons.length || !items.length)
        return;
    const apply = (filter) => {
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
        if (empty)
            empty.hidden = visible !== 0;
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
    const initialButton = buttons.find((button) => button.classList.contains("is-active")) || buttons[0];
    initialButton.classList.add("is-active");
    initialButton.setAttribute("aria-pressed", "true");
    apply(initialButton.dataset.filter || "all");
}
/* --------------------------------------------------------------------------
   11. Project detail modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
    const modalEl = qs("#projectModal");
    if (!modalEl || typeof bootstrap === "undefined")
        return;
    const modal = new bootstrap.Modal(modalEl);
    const setText = (sel, value) => {
        const el = qs(sel, modalEl);
        if (el)
            el.textContent = value;
    };
    qsa("[data-project-trigger]").forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            const data = {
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
            const img = qs("#modalProjectImage", modalEl);
            if (img) {
                img.src = data.image;
                img.alt = `${data.title} — project preview`;
            }
            setText("#modalProjectTitle", data.title);
            setText("#modalProjectCategory", data.category);
            setText("#modalProjectType", data.type);
            setText("#modalProjectOverview", data.overview);
            const featureList = qs("#modalProjectFeatures", modalEl);
            if (featureList) {
                featureList.innerHTML = data.features
                    .map((feature) => `<li>${feature}</li>`)
                    .join("");
            }
            const techWrap = qs("#modalProjectTech", modalEl);
            if (techWrap) {
                techWrap.innerHTML = data.tech
                    .map((tech) => `<span class="tag">${tech}</span>`)
                    .join("");
            }
            const demoLink = qs("#modalProjectDemo", modalEl);
            if (demoLink) {
                if (data.demo) {
                    demoLink.href = data.demo;
                    demoLink.hidden = false;
                    demoLink.removeAttribute("aria-hidden");
                }
                else {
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
 * FormSubmit handles email delivery; no custom backend is required.
 *
 * The recipient must confirm FormSubmit's verification email after the first
 * submission before enquiries can be delivered to the inbox.
 *
 * FormSubmit accepts JSON at its AJAX endpoint.
 */
const ENQUIRY_ENDPOINT = "https://formsubmit.co/ajax/info.codevexa@gmail.com";
function initEnquiryForm() {
    const form = qs("#enquiryForm");
    if (!form)
        return;
    const successBox = qs("#formSuccess");
    const errorBox = qs("#formError");
    const infoBox = qs("#formInfo");
    const submitBtn = qs("#enquirySubmit");
    const mobileInput = qs("#mobile");
    const emailInput = qs("#email");
    /* ---- Pre-select package / service from URL query ---- */
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get("package");
    const service = params.get("service");
    const packageSelect = qs("#package");
    if (pkg && packageSelect) {
        const match = Array.from(packageSelect.options).find((opt) => opt.value.toLowerCase() === pkg.toLowerCase());
        if (match)
            packageSelect.value = match.value;
    }
    const serviceSelect = qs("#service");
    if (service && serviceSelect) {
        const match = Array.from(serviceSelect.options).find((opt) => opt.value.toLowerCase() === service.toLowerCase());
        if (match)
            serviceSelect.value = match.value;
    }
    /* ---- Live validation helpers ---- */
    const show = (box, visible) => {
        if (!box)
            return;
        box.classList.toggle("is-visible", visible);
    };
    const hideAll = () => {
        show(successBox, false);
        show(errorBox, false);
        show(infoBox, false);
    };
    const emailValid = (value) => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());
    const mobileValid = (value) => {
        const digits = value.replace(/[\s\-()]/g, "").replace(/^\+/, "");
        return /^\d{10,15}$/.test(digits);
    };
    const validateField = (input) => {
        const value = input.value.trim();
        let ok = true;
        if (input.hasAttribute("required") && !value)
            ok = false;
        if (ok && input.id === "email" && value)
            ok = emailValid(value);
        if (ok && input.id === "mobile" && value)
            ok = mobileValid(value);
        if (ok && input.id === "message" && value.length < 15)
            ok = false;
        if (ok && input.id === "name" && value.length < 2)
            ok = false;
        input.classList.toggle("is-invalid", !ok);
        input.classList.toggle("is-valid", ok && value.length > 0);
        return ok;
    };
    const fields = qsa("input, select, textarea", form).filter((el) => el.type !== "checkbox" || el.hasAttribute("required"));
    fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.classList.contains("is-invalid"))
                validateField(field);
        });
    });
    const consentBox = qs("#consent");
    if (consentBox) {
        consentBox.addEventListener("change", () => {
            const consentError = qs("#consentError");
            if (consentBox.checked) {
                consentBox.classList.remove("is-invalid");
                if (consentError) {
                    consentError.hidden = true;
                    consentError.classList.remove("d-block");
                }
            }
        });
    }
    /* ---- Submit ---- */
    form.addEventListener("submit", async (event) => {
        var _a, _b, _c, _d, _e, _f;
        event.preventDefault();
        hideAll();
        const consent = qs("#consent");
        let allValid = true;
        fields.forEach((field) => {
            if (!validateField(field))
                allValid = false;
        });
        const consentError = qs("#consentError");
        if (consent && !consent.checked) {
            allValid = false;
            consent.classList.add("is-invalid");
            if (consentError) {
                consentError.hidden = false;
                consentError.classList.add("d-block");
            }
        }
        else if (consent) {
            consent.classList.remove("is-invalid");
            if (consentError) {
                consentError.hidden = true;
                consentError.classList.remove("d-block");
            }
        }
        form.classList.add("was-validated");
        if (!allValid) {
            show(errorBox, true);
            const firstInvalid = qs(".is-invalid", form);
            if (firstInvalid) {
                firstInvalid.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
                firstInvalid.focus({ preventScroll: true });
            }
            return;
        }
        const payload = {
            _subject: "New CODEVEXA website enquiry",
            _template: "table",
            _replyto: ((emailInput === null || emailInput === void 0 ? void 0 : emailInput.value) || "").trim(),
            name: (((_a = qs("#name")) === null || _a === void 0 ? void 0 : _a.value) || "").trim(),
            email: ((emailInput === null || emailInput === void 0 ? void 0 : emailInput.value) || "").trim(),
            mobile: ((mobileInput === null || mobileInput === void 0 ? void 0 : mobileInput.value) || "").trim(),
            company: (((_b = qs("#company")) === null || _b === void 0 ? void 0 : _b.value) || "").trim(),
            service: ((_c = qs("#service")) === null || _c === void 0 ? void 0 : _c.value) || "",
            package: ((_d = qs("#package")) === null || _d === void 0 ? void 0 : _d.value) || "",
            budget: ((_e = qs("#budget")) === null || _e === void 0 ? void 0 : _e.value) || "",
            message: (((_f = qs("#message")) === null || _f === void 0 ? void 0 : _f.value) || "").trim(),
            submittedAt: new Date().toISOString(),
        };
        /* ---- No email service configured: be explicit, never fake success ---- */
        if (!ENQUIRY_ENDPOINT) {
            show(infoBox, true);
            infoBox === null || infoBox === void 0 ? void 0 : infoBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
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
            const result = await response.json();
            if (!response.ok || (result.success !== true && result.success !== "true")) {
                throw new Error(result.message || `Request failed with status ${response.status}`);
            }
            form.reset();
            form.classList.remove("was-validated");
            qsa(".is-valid, .is-invalid", form).forEach((el) => el.classList.remove("is-valid", "is-invalid"));
            show(successBox, true);
            successBox === null || successBox === void 0 ? void 0 : successBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        }
        catch (error) {
            show(errorBox, true);
            console.error("Enquiry submission failed:", error);
        }
        finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = submitBtn.dataset.label || "Submit Enquiry";
            }
        }
    });
}
/* --------------------------------------------------------------------------
   13. Pricing buttons -> enquiry page with package preselected
   -------------------------------------------------------------------------- */
function initPricingLinks() {
    qsa("[data-package-link]").forEach((link) => {
        const pkg = link.dataset.packageLink;
        if (!pkg)
            return;
        const base = link.getAttribute("href") || "enquiry.html";
        const url = new URL(base, window.location.href);
        url.searchParams.set("package", pkg);
        link.href = url.pathname + url.search + url.hash;
    });
}
/* --------------------------------------------------------------------------
   14. Footer year
   -------------------------------------------------------------------------- */
function initYear() {
    qsa("[data-year]").forEach((el) => {
        el.textContent = new Date().getFullYear().toString();
    });
}
/* --------------------------------------------------------------------------
   15. Bootstrap tooltips (if present)
   -------------------------------------------------------------------------- */
function initTooltips() {
    if (typeof bootstrap === "undefined")
        return;
    qsa('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
}
/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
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
}
else {
    boot();
}
