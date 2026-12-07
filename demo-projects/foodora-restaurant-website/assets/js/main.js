"use strict";
var FoodoraPanels;
(function (FoodoraPanels) {
    const AUTOPLAY_DELAY = 6500;
    function init() {
        const root = document.querySelector("[data-foodora-panels]");
        if (!root)
            return;
        const gsap = window.gsap;
        const observerPlugin = window.Observer;
        const scrollTriggerPlugin = window.ScrollTrigger;
        if (!gsap || !observerPlugin || !scrollTriggerPlugin) {
            console.error("Foodora panels could not start because GSAP or its plugins failed to load.");
            return;
        }
        gsap.registerPlugin(observerPlugin, scrollTriggerPlugin);
        const panels = Array.from(root.querySelectorAll("[data-foodora-panel]"));
        const dots = Array.from(root.querySelectorAll("[data-panel-dot]"));
        const previousButton = root.querySelector("[data-panel-prev]");
        const nextButton = root.querySelector("[data-panel-next]");
        const toggleButton = root.querySelector("[data-panel-toggle]");
        const counter = root.querySelector("[data-panel-current]");
        const status = root.querySelector("[data-panel-status]");
        if (panels.length < 2 ||
            dots.length !== panels.length ||
            !previousButton ||
            !nextButton ||
            !toggleButton ||
            !counter ||
            !status) {
            console.error("Foodora panels are missing required slides or controls.");
            return;
        }
        const images = [];
        const copyByPanel = [];
        const headings = [];
        for (const [index, panel] of panels.entries()) {
            const image = panel.querySelector(".foodora-panel__image");
            const heading = panel.querySelector(".foodora-panel__title");
            if (!image || !heading) {
                console.error(`Foodora panel ${index + 1} is missing its image or heading.`);
                return;
            }
            images.push(image);
            headings.push(heading);
            copyByPanel.push(Array.from(panel.querySelectorAll("[data-panel-copy]")));
            image.addEventListener("error", () => {
                console.error(`Foodora panel ${index + 1} image could not be loaded.`);
            });
        }
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let activeIndex = 0;
        let isAnimating = false;
        let isVisible = false;
        let isHovering = false;
        let hasFocus = false;
        let userPaused = false;
        let autoplayTimer = null;
        let queuedIndex = null;
        const parallaxX = images.map((image) => gsap.quickTo(image, "x", { duration: 0.65, ease: "power2.out" }));
        const parallaxY = images.map((image) => gsap.quickTo(image, "y", { duration: 0.65, ease: "power2.out" }));
        gsap.set(panels, { autoAlpha: 1, xPercent: 100, zIndex: 1 });
        gsap.set(panels[0], { xPercent: 0, zIndex: 2 });
        panels.forEach((panel, index) => {
            panel.inert = index !== 0;
            panel.setAttribute("aria-hidden", String(index !== 0));
            gsap.set(images[index], { scale: 1.08, x: 0, y: 0 });
            gsap.set(copyByPanel[index], { autoAlpha: 0, y: 22 });
        });
        const setActivePanel = (index) => {
            var _a, _b;
            activeIndex = index;
            panels.forEach((panel, panelIndex) => {
                var _a, _b;
                const isActive = panelIndex === index;
                panel.classList.toggle("is-active", isActive);
                panel.inert = !isActive;
                panel.setAttribute("aria-hidden", String(!isActive));
                panel.setAttribute("aria-label", `${panelIndex + 1} of ${panels.length}: ${(_b = (_a = headings[panelIndex].textContent) === null || _a === void 0 ? void 0 : _a.replace(/\s+/g, " ").trim()) !== null && _b !== void 0 ? _b : ""}`);
            });
            dots.forEach((dot, dotIndex) => {
                const isActive = dotIndex === index;
                dot.classList.toggle("is-active", isActive);
                if (isActive)
                    dot.setAttribute("aria-current", "true");
                else
                    dot.removeAttribute("aria-current");
            });
            counter.textContent = String(index + 1).padStart(2, "0");
            status.textContent = `Panel ${index + 1} of ${panels.length}: ${(_b = (_a = headings[index].textContent) === null || _a === void 0 ? void 0 : _a.replace(/\s+/g, " ").trim()) !== null && _b !== void 0 ? _b : ""}`;
        };
        const stopAutoplay = () => {
            if (autoplayTimer === null)
                return;
            window.clearTimeout(autoplayTimer);
            autoplayTimer = null;
        };
        const syncAutoplay = () => {
            stopAutoplay();
            if (prefersReducedMotion ||
                userPaused ||
                isHovering ||
                hasFocus ||
                !isVisible ||
                document.hidden ||
                isAnimating) {
                return;
            }
            autoplayTimer = window.setTimeout(() => {
                autoplayTimer = null;
                showPanel((activeIndex + 1) % panels.length);
            }, AUTOPLAY_DELAY);
        };
        const transition = (direction) => {
            if (isAnimating)
                return;
            stopAutoplay();
            const outgoingIndex = activeIndex;
            const incomingIndex = (activeIndex + direction + panels.length) % panels.length;
            const outgoingPanel = panels[outgoingIndex];
            const incomingPanel = panels[incomingIndex];
            const incomingImage = images[incomingIndex];
            const duration = prefersReducedMotion ? 0.01 : 0.95;
            isAnimating = true;
            setActivePanel(incomingIndex);
            gsap.set(incomingPanel, {
                autoAlpha: 1,
                xPercent: direction > 0 ? 100 : -100,
                zIndex: 3,
            });
            gsap.to(copyByPanel[outgoingIndex], {
                autoAlpha: 0,
                duration: prefersReducedMotion ? 0.01 : 0.22,
                ease: "power1.in",
                y: -14,
            });
            gsap.fromTo(copyByPanel[incomingIndex], { autoAlpha: 0, y: 24 }, {
                autoAlpha: 1,
                delay: prefersReducedMotion ? 0 : 0.22,
                duration: prefersReducedMotion ? 0.01 : 0.7,
                ease: "power3.out",
                stagger: prefersReducedMotion ? 0 : 0.08,
                y: 0,
            });
            gsap.fromTo(incomingImage, { scale: 1.14 }, {
                scale: 1.04,
                duration: prefersReducedMotion ? 0.01 : 1.3,
                ease: "power2.out",
            });
            gsap.to(outgoingPanel, {
                duration,
                ease: "power3.inOut",
                overwrite: "auto",
                xPercent: direction > 0 ? -100 : 100,
            });
            gsap.to(incomingPanel, {
                duration,
                ease: "power3.inOut",
                overwrite: "auto",
                xPercent: 0,
                onComplete: () => {
                    gsap.set(panels, { xPercent: 100, zIndex: 1, autoAlpha: 1 });
                    gsap.set(incomingPanel, { xPercent: 0, zIndex: 2 });
                    isAnimating = false;
                    if (queuedIndex !== null) {
                        const queued = queuedIndex;
                        queuedIndex = null;
                        if (queued !== activeIndex) {
                            showPanel(queued);
                            return;
                        }
                    }
                    syncAutoplay();
                },
            });
        };
        function showPanel(targetIndex) {
            const target = (targetIndex + panels.length) % panels.length;
            if (isAnimating) {
                queuedIndex = target;
                return;
            }
            if (target === activeIndex) {
                syncAutoplay();
                return;
            }
            const forwardDistance = (target - activeIndex + panels.length) % panels.length;
            transition(forwardDistance <= panels.length / 2 ? 1 : -1);
        }
        const observer = observerPlugin.create({
            allowClicks: true,
            onChangeX: (self) => {
                if (Math.abs(self.deltaX) <= Math.abs(self.deltaY))
                    return;
                const direction = self.event.type === "wheel"
                    ? (self.deltaX > 0 ? 1 : -1)
                    : (self.deltaX < 0 ? 1 : -1);
                showPanel((activeIndex + direction + panels.length) % panels.length);
            },
            onChangeY: (self) => {
                const direction = self.event.type === "wheel"
                    ? (self.deltaY > 0 ? 1 : -1)
                    : (self.deltaY < 0 ? 1 : -1);
                showPanel((activeIndex + direction + panels.length) % panels.length);
            },
            preventDefault: false,
            target: root,
            tolerance: 32,
            type: "wheel,touch",
        });
        const scrollTrigger = scrollTriggerPlugin.create({
            end: "bottom top",
            onToggle: (trigger) => {
                isVisible = trigger.isActive;
                syncAutoplay();
            },
            start: "top bottom",
            trigger: root,
        });
        previousButton.addEventListener("click", () => {
            showPanel((activeIndex - 1 + panels.length) % panels.length);
        });
        nextButton.addEventListener("click", () => {
            showPanel((activeIndex + 1) % panels.length);
        });
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => showPanel(index));
        });
        const toggleIcon = toggleButton.querySelector("i");
        const updateToggleButton = () => {
            toggleButton.setAttribute("aria-label", userPaused ? "Play featured panels" : "Pause featured panels");
            if (toggleIcon) {
                toggleIcon.className = userPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
            }
        };
        toggleButton.addEventListener("click", () => {
            userPaused = !userPaused;
            updateToggleButton();
            syncAutoplay();
        });
        root.addEventListener("keydown", (event) => {
            const target = event.target;
            if (target instanceof HTMLElement &&
                target.closest("a, button, input, select, textarea")) {
                return;
            }
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                showPanel((activeIndex + 1) % panels.length);
            }
            else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                showPanel((activeIndex - 1 + panels.length) % panels.length);
            }
        });
        root.addEventListener("pointerenter", () => {
            isHovering = true;
            stopAutoplay();
        });
        root.addEventListener("pointerleave", () => {
            isHovering = false;
            syncAutoplay();
        });
        root.addEventListener("focusin", () => {
            hasFocus = true;
            stopAutoplay();
        });
        root.addEventListener("focusout", (event) => {
            const nextTarget = event.relatedTarget;
            if (nextTarget instanceof Node && root.contains(nextTarget))
                return;
            hasFocus = false;
            syncAutoplay();
        });
        root.addEventListener("pointermove", (event) => {
            if (prefersReducedMotion || event.pointerType === "touch")
                return;
            const bounds = root.getBoundingClientRect();
            const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
            const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
            parallaxX[activeIndex](-offsetX * 18);
            parallaxY[activeIndex](-offsetY * 12);
        });
        root.addEventListener("pointerleave", () => {
            parallaxX[activeIndex](0);
            parallaxY[activeIndex](0);
        });
        document.addEventListener("visibilitychange", syncAutoplay);
        if (prefersReducedMotion) {
            toggleButton.hidden = true;
            userPaused = true;
        }
        setActivePanel(0);
        gsap.to(copyByPanel[0], {
            autoAlpha: 1,
            duration: prefersReducedMotion ? 0.01 : 0.8,
            ease: "power3.out",
            stagger: prefersReducedMotion ? 0 : 0.1,
            y: 0,
        });
        gsap.to(images[0], {
            duration: prefersReducedMotion ? 0.01 : 1.2,
            ease: "power2.out",
            scale: 1.04,
        });
        scrollTriggerPlugin.refresh();
        const bounds = root.getBoundingClientRect();
        isVisible = bounds.top < window.innerHeight && bounds.bottom > 0;
        syncAutoplay();
        window.addEventListener("pagehide", () => {
            stopAutoplay();
            observer.kill();
            scrollTrigger.kill();
        }, { once: true });
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    }
    else {
        init();
    }
})(FoodoraPanels || (FoodoraPanels = {}));
/* ============================================================
   FOODORA — main.ts
   Premium restaurant website — all interactive behaviour.
   ------------------------------------------------------------
   Sections:
     1.  Types & data
     2.  Utilities (DOM, toast, formatting)
     3.  Header: sticky, mobile nav, search
     4.  Scroll spy (active nav link)
     5.  Reveal-on-scroll (IntersectionObserver)
     6.  Animated counters
     7.  Generic carousel
     8.  Menu: render, filter, sort, search
     9.  Cart (add, qty, remove, totals, persistence)
     10. Wishlist
     11. Gallery lightbox
     12. Forms validation
     13. Newsletter
     14. Back to top
     15. Bootstrap carousel visibility handling
     16. Boot
============================================================ */
const IMG = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
/** Master dish catalogue. */
const FOOD_ITEMS = [
    {
        id: 1,
        name: "Classic Cheese Burger",
        description: "Flame-grilled patty, aged cheddar, crisp lettuce and our signature house sauce.",
        price: 199,
        image: IMG("photo-1568901346375-23c9450c58cd", 700),
        rating: 4.8,
        reviews: 412,
        veg: false,
        popular: true,
        category: "burgers",
        meals: ["lunch", "dinner"],
    },
    {
        id: 2,
        name: "Margherita Pizza",
        description: "Wood-fired thin crust, San Marzano tomato, fresh mozzarella and basil.",
        price: 249,
        image: IMG("photo-1513104890138-7c749659a591", 700),
        rating: 4.9,
        reviews: 528,
        veg: true,
        popular: true,
        category: "pizza",
        meals: ["lunch", "dinner"],
    },
    {
        id: 3,
        name: "Creamy Alfredo Pasta",
        description: "Fettuccine tossed in silky parmesan cream with roasted garlic and herbs.",
        price: 229,
        image: IMG("photo-1473093295043-cdd812d0e601", 700),
        rating: 4.7,
        reviews: 286,
        veg: true,
        popular: false,
        category: "pasta",
        meals: ["lunch", "dinner"],
    },
    {
        id: 4,
        name: "Crispy Chicken Burger",
        description: "Buttermilk-fried chicken thigh, pickled slaw and smoky chipotle mayo.",
        price: 249,
        image: IMG("photo-1606755962773-d324e0a13086", 700),
        rating: 4.8,
        reviews: 371,
        veg: false,
        popular: true,
        category: "burgers",
        meals: ["lunch", "dinner"],
    },
    {
        id: 5,
        name: "Chocolate Brownie",
        description: "Warm fudge brownie with a molten centre, served with vanilla bean ice cream.",
        price: 149,
        image: IMG("photo-1606313564200-e75d5e30476c", 700),
        rating: 4.9,
        reviews: 604,
        veg: true,
        popular: true,
        category: "desserts",
        meals: ["lunch", "dinner"],
    },
    {
        id: 6,
        name: "Fresh Strawberry Shake",
        description: "Hand-blended strawberries, cold milk and a swirl of whipped cream.",
        price: 129,
        image: IMG("photo-1553530666-ba11a7da3888", 700),
        rating: 4.6,
        reviews: 198,
        veg: true,
        popular: false,
        category: "beverages",
        meals: ["breakfast", "lunch"],
    },
    {
        id: 7,
        name: "Paneer Tikka Pizza",
        description: "Tandoori-spiced paneer, capsicum, onion and mint drizzle on a crisp base.",
        price: 279,
        image: IMG("photo-1565299624946-b28f40a0ae38", 700),
        rating: 4.7,
        reviews: 243,
        veg: true,
        popular: false,
        category: "pizza",
        meals: ["lunch", "dinner"],
    },
    {
        id: 8,
        name: "Veg Supreme Burger",
        description: "Spiced vegetable patty, avocado, tomato and crunchy lettuce in a brioche bun.",
        price: 189,
        image: IMG("photo-1520072959219-c595dc870360", 700),
        rating: 4.5,
        reviews: 167,
        veg: true,
        popular: false,
        category: "burgers",
        meals: ["lunch", "dinner"],
    },
    {
        id: 9,
        name: "Tandoori Chicken Platter",
        description: "Char-grilled chicken marinated overnight in yoghurt and warm spices.",
        price: 329,
        image: IMG("photo-1585937421612-70a008356fbe", 700),
        rating: 4.8,
        reviews: 312,
        veg: false,
        popular: true,
        category: "indian",
        meals: ["lunch", "dinner"],
    },
    {
        id: 10,
        name: "Blueberry Cheesecake",
        description: "Velvety baked cheesecake on a buttery biscuit base with blueberry compote.",
        price: 179,
        image: IMG("photo-1551024506-0bccd828d307", 700),
        rating: 4.9,
        reviews: 455,
        veg: true,
        popular: false,
        category: "desserts",
        meals: ["lunch", "dinner"],
    },
    {
        id: 11,
        name: "Masala Chai Latte",
        description: "Slow-brewed Assam tea with cardamom, ginger and steamed milk.",
        price: 89,
        image: IMG("photo-1544145945-f90425340c7e", 700),
        rating: 4.6,
        reviews: 221,
        veg: true,
        popular: false,
        category: "beverages",
        meals: ["breakfast"],
    },
    {
        id: 12,
        name: "Avocado Sourdough Toast",
        description: "Smashed avocado, chilli flakes, lime and poached egg on toasted sourdough.",
        price: 159,
        image: IMG("photo-1512621776951-a57141f2eefd", 700),
        rating: 4.7,
        reviews: 189,
        veg: true,
        popular: false,
        category: "breakfast",
        meals: ["breakfast", "lunch"],
    },
    {
        id: 13,
        name: "Herb Crusted Signature Steak",
        description: "24-hour marinated steak, rosemary butter, truffle mash and seasonal greens.",
        price: 449,
        image: IMG("photo-1544025162-d76694265947", 700),
        rating: 5.0,
        reviews: 320,
        veg: false,
        popular: true,
        category: "specials",
        meals: ["lunch", "dinner"],
    },
];
const CATEGORY_LABELS = {
    burgers: "Burgers",
    pizza: "Pizza",
    pasta: "Pasta",
    indian: "Indian Food",
    desserts: "Desserts",
    beverages: "Beverages",
    breakfast: "Breakfast",
    specials: "Chef's Specials",
};
const DELIVERY_FEE = 49;
const FREE_DELIVERY_THRESHOLD = 499;
const CART_STORAGE_KEY = "foodora.cart.v1";
/* ------------------------------------------------------------
   2. UTILITIES
------------------------------------------------------------ */
/** Typed query selector for a single element. */
function qs(selector, root = document) {
    return root.querySelector(selector);
}
/** Typed query selector returning an array. */
function qsa(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
}
/** Format a number as Indian rupees. */
function formatPrice(value) {
    return `₹${value.toLocaleString("en-IN")}`;
}
/** Render a 5-star rating as icon markup. */
function starMarkup(rating) {
    let html = "";
    for (let i = 1; i <= 5; i += 1) {
        if (rating >= i)
            html += '<i class="bi bi-star-fill"></i>';
        else if (rating >= i - 0.5)
            html += '<i class="bi bi-star-half"></i>';
        else
            html += '<i class="bi bi-star"></i>';
    }
    return html;
}
/** Show a floating toast notification. */
function showToast(message, kind = "success") {
    const stack = qs("#foodoraToastStack");
    if (!stack)
        return;
    const icons = {
        success: "bi-check-circle-fill",
        error: "bi-exclamation-triangle-fill",
        info: "bi-info-circle-fill",
    };
    const toast = document.createElement("div");
    toast.className = `foodora-toast foodora-toast--${kind}`;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<i class="bi ${icons[kind]}"></i><span>${message}</span>`;
    stack.appendChild(toast);
    // Trigger the entrance transition on the next frame.
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    window.setTimeout(() => {
        toast.classList.add("is-leaving");
        window.setTimeout(() => toast.remove(), 400);
    }, 2800);
}
/** Smoothly scroll to an element, accounting for the sticky header. */
function scrollToSection(id) {
    const target = qs(id);
    if (!target)
        return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
}
/* ------------------------------------------------------------
   3. HEADER: STICKY, MOBILE NAV, SEARCH
------------------------------------------------------------ */
function initHeader() {
    const header = qs("#foodoraHeader");
    const burger = qs("#foodoraMenuToggle");
    const nav = qs("#foodoraNav");
    const backdrop = qs("#foodoraNavBackdrop");
    const searchToggle = qs("#foodoraSearchToggle");
    const searchBar = qs("#foodoraSearchBar");
    const searchClose = qs("#foodoraSearchClose");
    const searchInput = qs("#foodoraSearchInput");
    const searchForm = qs("#foodoraSearchForm");
    /* --- Sticky header state --- */
    const onScroll = () => {
        if (!header)
            return;
        header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    /* --- Mobile navigation --- */
    const setNav = (open) => {
        if (!nav || !burger || !backdrop)
            return;
        nav.classList.toggle("is-open", open);
        backdrop.classList.toggle("is-open", open);
        burger.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("foodora-no-scroll", open);
    };
    burger === null || burger === void 0 ? void 0 : burger.addEventListener("click", () => {
        setNav(!(nav === null || nav === void 0 ? void 0 : nav.classList.contains("is-open")));
    });
    backdrop === null || backdrop === void 0 ? void 0 : backdrop.addEventListener("click", () => setNav(false));
    // Close the mobile menu after choosing a destination.
    qsa(".foodora-nav__link, .foodora-nav__cta").forEach((link) => {
        link.addEventListener("click", () => setNav(false));
    });
    // Close on Escape.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape")
            setNav(false);
    });
    // Reset state when resizing back to desktop.
    window.addEventListener("resize", () => {
        if (window.innerWidth > 991)
            setNav(false);
    });
    /* --- Search panel --- */
    const setSearch = (open) => {
        if (!searchBar || !searchToggle)
            return;
        searchBar.classList.toggle("is-open", open);
        searchToggle.setAttribute("aria-expanded", String(open));
        if (open) {
            window.setTimeout(() => searchInput === null || searchInput === void 0 ? void 0 : searchInput.focus(), 220);
        }
    };
    searchToggle === null || searchToggle === void 0 ? void 0 : searchToggle.addEventListener("click", () => {
        setSearch(!(searchBar === null || searchBar === void 0 ? void 0 : searchBar.classList.contains("is-open")));
    });
    searchClose === null || searchClose === void 0 ? void 0 : searchClose.addEventListener("click", () => setSearch(false));
    searchForm === null || searchForm === void 0 ? void 0 : searchForm.addEventListener("submit", (event) => {
        var _a;
        event.preventDefault();
        const value = (_a = searchInput === null || searchInput === void 0 ? void 0 : searchInput.value.trim()) !== null && _a !== void 0 ? _a : "";
        if (!value) {
            showToast("Type something to search for.", "info");
            return;
        }
        menuState.query = value;
        const menuSearch = qs("#foodoraMenuSearch");
        if (menuSearch)
            menuSearch.value = value;
        renderMenu();
        setSearch(false);
        scrollToSection("#menu");
    });
    // Live search as the user types.
    searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener("input", () => {
        menuState.query = searchInput.value.trim();
        renderMenu();
    });
}
/* ------------------------------------------------------------
   4. SCROLL SPY
------------------------------------------------------------ */
function initScrollSpy() {
    const links = qsa(".foodora-nav__link");
    const sections = links
        .map((link) => {
        const id = link.getAttribute("href");
        return id ? qs(id) : null;
    })
        .filter((el) => el !== null);
    if (!sections.length)
        return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            const id = `#${entry.target.id}`;
            links.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
}
/* ------------------------------------------------------------
   5. REVEAL ON SCROLL
------------------------------------------------------------ */
function initReveal() {
    const elements = qsa(".foodora-reveal");
    if (!elements.length)
        return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
        elements.forEach((el) => el.classList.add("is-visible"));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    elements.forEach((el) => observer.observe(el));
}
/* ------------------------------------------------------------
   6. ANIMATED COUNTERS
------------------------------------------------------------ */
function initCounters() {
    const counters = qsa(".foodora-counter");
    if (!counters.length)
        return;
    const run = (el) => {
        var _a, _b;
        const target = Number((_a = el.dataset.target) !== null && _a !== void 0 ? _a : "0");
        const suffix = (_b = el.dataset.suffix) !== null && _b !== void 0 ? _b : "";
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            // Ease-out cubic for a natural finish.
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1)
                requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
        counters.forEach((el) => {
            var _a, _b;
            el.textContent = `${(_a = el.dataset.target) !== null && _a !== void 0 ? _a : "0"}${(_b = el.dataset.suffix) !== null && _b !== void 0 ? _b : ""}`;
        });
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            run(entry.target);
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.4 });
    counters.forEach((el) => observer.observe(el));
}
/* ------------------------------------------------------------
   7. GENERIC CAROUSEL
------------------------------------------------------------ */
class FoodoraCarousel {
    constructor(root) {
        var _a;
        this.index = 0;
        this.perView = 1;
        this.timer = null;
        this.pointerStartX = 0;
        this.pointerDelta = 0;
        this.root = root;
        this.track = root.querySelector(".foodora-carousel__track");
        this.slides = Array.from(root.querySelectorAll(".foodora-carousel__slide"));
        this.dotsWrap = root.querySelector("[data-carousel-dots]");
        this.prevBtn = root.querySelector("[data-carousel-prev]");
        this.nextBtn = root.querySelector("[data-carousel-next]");
        this.autoplayMs = Number((_a = root.dataset.autoplay) !== null && _a !== void 0 ? _a : "0");
        if (!this.track || this.slides.length === 0)
            return;
        this.bind();
        this.buildDots();
        this.refresh();
        this.startAutoplay();
    }
    /** Number of slides visible at the current breakpoint. */
    computePerView() {
        if (window.innerWidth < 768)
            return 1;
        if (window.innerWidth < 1200)
            return 2;
        return 3;
    }
    get maxIndex() {
        return Math.max(0, this.slides.length - this.perView);
    }
    bind() {
        var _a, _b;
        (_a = this.prevBtn) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
            this.goTo(this.index - 1);
            this.restartAutoplay();
        });
        (_b = this.nextBtn) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
            this.goTo(this.index + 1);
            this.restartAutoplay();
        });
        window.addEventListener("resize", () => this.refresh());
        // Pause while the pointer is over the carousel.
        this.root.addEventListener("mouseenter", () => this.stopAutoplay());
        this.root.addEventListener("mouseleave", () => this.startAutoplay());
        // Touch / pointer swipe support.
        const viewport = this.root.querySelector(".foodora-carousel__viewport");
        if (viewport) {
            viewport.addEventListener("pointerdown", (event) => {
                this.pointerStartX = event.clientX;
                this.pointerDelta = 0;
                this.stopAutoplay();
            });
            viewport.addEventListener("pointermove", (event) => {
                if (this.pointerStartX === 0)
                    return;
                this.pointerDelta = event.clientX - this.pointerStartX;
            });
            const end = () => {
                if (Math.abs(this.pointerDelta) > 50) {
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
    }
    buildDots() {
        if (!this.dotsWrap)
            return;
        this.dotsWrap.innerHTML = "";
        for (let i = 0; i <= this.maxIndex; i += 1) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "foodora-carousel__dot";
            dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
            dot.addEventListener("click", () => {
                this.goTo(i);
                this.restartAutoplay();
            });
            this.dotsWrap.appendChild(dot);
        }
    }
    refresh() {
        const nextPerView = this.computePerView();
        if (nextPerView !== this.perView) {
            this.perView = nextPerView;
            this.buildDots();
        }
        this.index = Math.min(this.index, this.maxIndex);
        this.render();
    }
    render() {
        const offset = (this.index * 100) / this.perView;
        this.track.style.transform = `translate3d(-${offset}%, 0, 0)`;
        if (this.dotsWrap) {
            qsa(".foodora-carousel__dot", this.dotsWrap).forEach((dot, i) => {
                dot.classList.toggle("is-active", i === this.index);
            });
        }
        if (this.prevBtn)
            this.prevBtn.disabled = this.index === 0;
        if (this.nextBtn)
            this.nextBtn.disabled = this.index >= this.maxIndex;
    }
    goTo(next) {
        if (next < 0)
            this.index = this.maxIndex;
        else if (next > this.maxIndex)
            this.index = 0;
        else
            this.index = next;
        this.render();
    }
    startAutoplay() {
        if (this.autoplayMs <= 0 || this.timer !== null)
            return;
        this.timer = window.setInterval(() => this.goTo(this.index + 1), this.autoplayMs);
    }
    stopAutoplay() {
        if (this.timer === null)
            return;
        window.clearInterval(this.timer);
        this.timer = null;
    }
    restartAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }
}
function initCarousels() {
    qsa(".foodora-carousel").forEach((el) => new FoodoraCarousel(el));
}
/* ------------------------------------------------------------
   8. MENU: RENDER, FILTER, SORT, SEARCH
------------------------------------------------------------ */
const menuState = {
    filter: "all",
    category: null,
    sort: "default",
    query: "",
};
/** Apply the active filter, category, search query and sort order. */
function getVisibleItems() {
    let items = FOOD_ITEMS.slice();
    // Category filter (from the category cards).
    if (menuState.category) {
        items = items.filter((item) => item.category === menuState.category);
    }
    // Pill filter.
    switch (menuState.filter) {
        case "vegetarian":
            items = items.filter((item) => item.veg);
            break;
        case "non-vegetarian":
            items = items.filter((item) => !item.veg);
            break;
        case "desserts":
            items = items.filter((item) => item.category === "desserts");
            break;
        case "beverages":
            items = items.filter((item) => item.category === "beverages");
            break;
        case "breakfast":
        case "lunch":
        case "dinner":
            items = items.filter((item) => item.meals.includes(menuState.filter));
            break;
        case "all":
        default:
            break;
    }
    // Search query.
    const query = menuState.query.toLowerCase();
    if (query) {
        items = items.filter((item) => {
            var _a;
            return item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                ((_a = CATEGORY_LABELS[item.category]) !== null && _a !== void 0 ? _a : "").toLowerCase().includes(query);
        });
    }
    // Sorting.
    switch (menuState.sort) {
        case "price-asc":
            items.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            items.sort((a, b) => b.price - a.price);
            break;
        case "popularity":
            items.sort((a, b) => Number(b.popular) - Number(a.popular) || b.reviews - a.reviews);
            break;
        case "rating":
            items.sort((a, b) => b.rating - a.rating);
            break;
        case "default":
        default:
            break;
    }
    return items;
}
/** Build the markup for one dish card. */
function dishCard(item) {
    return `
    <div class="col-6 col-lg-3">
      <article class="foodora-dish" data-id="${item.id}">
        <div class="foodora-dish__media">
          <img class="foodora-dish__img" src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.popular ? '<span class="foodora-dish__badge">Popular</span>' : ""}
          <button class="foodora-dish__wish" type="button" data-wish="${item.id}"
                  aria-label="Add ${item.name} to wishlist" aria-pressed="false">
            <i class="bi bi-heart"></i>
          </button>
          <span class="foodora-dish__veg ${item.veg ? "is-veg" : "is-nonveg"}"
                title="${item.veg ? "Vegetarian" : "Non-vegetarian"}"><span></span></span>
        </div>
        <div class="foodora-dish__body">
          <div class="foodora-dish__rating">
            ${starMarkup(item.rating)}<span>${item.rating.toFixed(1)} (${item.reviews})</span>
          </div>
          <h3 class="foodora-dish__name">${item.name}</h3>
          <p class="foodora-dish__desc">${item.description}</p>
          <div class="foodora-dish__footer">
            <span class="foodora-dish__price">${formatPrice(item.price)}</span>
            <button class="foodora-btn foodora-btn--cart" type="button" data-add="${item.id}">
              <i class="bi bi-plus-lg"></i> <span>Add</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}
/** Render the dish grid for the current state. */
function renderMenu() {
    var _a;
    const grid = qs("#foodoraMenuGrid");
    const empty = qs("#foodoraMenuEmpty");
    const status = qs("#foodoraMenuStatus");
    if (!grid)
        return;
    const items = getVisibleItems();
    grid.innerHTML = items.map(dishCard).join("");
    if (empty)
        empty.hidden = items.length > 0;
    if (status) {
        const parts = [];
        parts.push(`Showing <strong>${items.length}</strong> ${items.length === 1 ? "dish" : "dishes"}`);
        if (menuState.category)
            parts.push(`in <strong>${(_a = CATEGORY_LABELS[menuState.category]) !== null && _a !== void 0 ? _a : menuState.category}</strong>`);
        if (menuState.query)
            parts.push(`matching "<strong>${menuState.query}</strong>"`);
        status.innerHTML = parts.join(" ");
    }
    // Keep wishlist state in sync after a re-render.
    syncWishlistUI();
}
function initMenuControls() {
    const filters = qsa(".foodora-filter");
    const sort = qs("#foodoraSort");
    const reset = qs("#foodoraResetFilters");
    const categoryButtons = qsa(".foodora-category");
    const menuSearch = qs("#foodoraMenuSearch");
    // In-menu search field.
    menuSearch === null || menuSearch === void 0 ? void 0 : menuSearch.addEventListener("input", () => {
        menuState.query = menuSearch.value.trim();
        renderMenu();
    });
    filters.forEach((button) => {
        button.addEventListener("click", () => {
            var _a;
            filters.forEach((b) => b.classList.remove("is-active"));
            button.classList.add("is-active");
            menuState.filter = (_a = button.dataset.filter) !== null && _a !== void 0 ? _a : "all";
            // Choosing a pill clears the category-card filter.
            menuState.category = null;
            renderMenu();
        });
    });
    sort === null || sort === void 0 ? void 0 : sort.addEventListener("change", () => {
        var _a;
        menuState.sort = (_a = sort.value) !== null && _a !== void 0 ? _a : "default";
        renderMenu();
    });
    reset === null || reset === void 0 ? void 0 : reset.addEventListener("click", () => {
        menuState.filter = "all";
        menuState.category = null;
        menuState.sort = "default";
        menuState.query = "";
        filters.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
        if (sort)
            sort.value = "default";
        const searchInput = qs("#foodoraSearchInput");
        if (searchInput)
            searchInput.value = "";
        if (menuSearch)
            menuSearch.value = "";
        renderMenu();
    });
    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            var _a;
            const category = button.dataset.category;
            if (!category)
                return;
            menuState.category = category;
            menuState.filter = "all";
            filters.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
            renderMenu();
            scrollToSection("#menu");
            showToast(`Showing ${(_a = CATEGORY_LABELS[category]) !== null && _a !== void 0 ? _a : category}`, "info");
        });
    });
}
/* ------------------------------------------------------------
   9. CART
------------------------------------------------------------ */
let cart = [];
function loadCart() {
    try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (!raw)
            return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed))
            return;
        cart = parsed
            .filter((line) => typeof line === "object" &&
            line !== null &&
            typeof line.id === "number" &&
            typeof line.qty === "number")
            .filter((line) => FOOD_ITEMS.some((item) => item.id === line.id));
    }
    catch {
        cart = [];
    }
}
function saveCart() {
    try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
    catch {
        /* Storage may be unavailable — the cart still works in memory. */
    }
}
function findItem(id) {
    return FOOD_ITEMS.find((item) => item.id === id);
}
function cartCount() {
    return cart.reduce((total, line) => total + line.qty, 0);
}
function cartSubtotal() {
    return cart.reduce((total, line) => {
        const item = findItem(line.id);
        return item ? total + item.price * line.qty : total;
    }, 0);
}
function cartDelivery() {
    const subtotal = cartSubtotal();
    if (subtotal === 0)
        return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}
function addToCart(id, qty = 1) {
    const item = findItem(id);
    if (!item)
        return;
    const existing = cart.find((line) => line.id === id);
    if (existing)
        existing.qty += qty;
    else
        cart.push({ id, qty });
    saveCart();
    renderCart();
    bumpCartBadge();
    showToast(`${item.name} added to your cart`, "success");
}
function changeQty(id, delta) {
    const line = cart.find((entry) => entry.id === id);
    if (!line)
        return;
    line.qty += delta;
    if (line.qty <= 0)
        cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
}
function removeFromCart(id) {
    const item = findItem(id);
    cart = cart.filter((line) => line.id !== id);
    saveCart();
    renderCart();
    if (item)
        showToast(`${item.name} removed from cart`, "info");
}
function bumpCartBadge() {
    const badge = qs("#foodoraCartCount");
    if (!badge)
        return;
    badge.classList.remove("is-bump");
    // Force a reflow so the animation can restart.
    void badge.offsetWidth;
    badge.classList.add("is-bump");
}
function renderCart() {
    const itemsWrap = qs("#foodoraCartItems");
    const emptyState = qs("#foodoraCartEmpty");
    const footer = qs("#foodoraCartFooter");
    const badge = qs("#foodoraCartCount");
    const subtotalEl = qs("#foodoraCartSubtotal");
    const deliveryEl = qs("#foodoraCartDelivery");
    const totalEl = qs("#foodoraCartTotal");
    if (badge)
        badge.textContent = String(cartCount());
    if (!itemsWrap)
        return;
    if (cart.length === 0) {
        itemsWrap.innerHTML = "";
        if (emptyState)
            emptyState.hidden = false;
        if (footer)
            footer.hidden = true;
        return;
    }
    if (emptyState)
        emptyState.hidden = true;
    if (footer)
        footer.hidden = false;
    itemsWrap.innerHTML = cart
        .map((line) => {
        const item = findItem(line.id);
        if (!item)
            return "";
        return `
        <div class="foodora-cart-item" data-cart-id="${item.id}">
          <img class="foodora-cart-item__img" src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="foodora-cart-item__info">
            <h4 class="foodora-cart-item__name">${item.name}</h4>
            <span class="foodora-cart-item__price">${formatPrice(item.price)}</span>
            <div class="foodora-cart-item__controls">
              <div class="foodora-qty">
                <button type="button" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">
                  <i class="bi bi-dash-lg"></i>
                </button>
                <span>${line.qty}</span>
                <button type="button" data-qty="1" data-id="${item.id}" aria-label="Increase quantity">
                  <i class="bi bi-plus-lg"></i>
                </button>
              </div>
              <button class="foodora-cart-item__remove" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    })
        .join("");
    const subtotal = cartSubtotal();
    const delivery = cartDelivery();
    if (subtotalEl)
        subtotalEl.textContent = formatPrice(subtotal);
    if (deliveryEl)
        deliveryEl.textContent = delivery === 0 ? "Free" : formatPrice(delivery);
    if (totalEl)
        totalEl.textContent = formatPrice(subtotal + delivery);
}
function initCart() {
    const cartToggle = qs("#foodoraCartToggle");
    const panel = qs("#foodoraCartPanel");
    const clearBtn = qs("#foodoraClearCart");
    const checkoutBtn = qs("#foodoraCheckoutBtn");
    // Open the offcanvas cart.
    cartToggle === null || cartToggle === void 0 ? void 0 : cartToggle.addEventListener("click", () => {
        var _a;
        if (!panel)
            return;
        const instance = (_a = window.bootstrap) === null || _a === void 0 ? void 0 : _a.Offcanvas.getOrCreateInstance(panel);
        instance === null || instance === void 0 ? void 0 : instance.show();
    });
    // Delegated clicks for add / quantity / remove.
    document.addEventListener("click", (event) => {
        const target = event.target;
        if (!target)
            return;
        const addBtn = target.closest("[data-add]");
        if (addBtn) {
            const id = Number(addBtn.dataset.add);
            if (!Number.isNaN(id)) {
                addToCart(id);
                addBtn.classList.add("is-added");
                window.setTimeout(() => addBtn.classList.remove("is-added"), 900);
            }
            return;
        }
        const qtyBtn = target.closest("[data-qty]");
        if (qtyBtn) {
            const id = Number(qtyBtn.dataset.id);
            const delta = Number(qtyBtn.dataset.qty);
            if (!Number.isNaN(id) && !Number.isNaN(delta))
                changeQty(id, delta);
            return;
        }
        const removeBtn = target.closest("[data-remove]");
        if (removeBtn) {
            const id = Number(removeBtn.dataset.remove);
            if (!Number.isNaN(id))
                removeFromCart(id);
        }
    });
    clearBtn === null || clearBtn === void 0 ? void 0 : clearBtn.addEventListener("click", () => {
        if (cart.length === 0)
            return;
        cart = [];
        saveCart();
        renderCart();
        showToast("Cart cleared", "info");
    });
    checkoutBtn === null || checkoutBtn === void 0 ? void 0 : checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0)
            return;
        showToast("This is a demo — checkout is not connected to a payment provider.", "info");
    });
    loadCart();
    renderCart();
}
/* ------------------------------------------------------------
   10. WISHLIST
------------------------------------------------------------ */
const wishlist = new Set();
function syncWishlistUI() {
    qsa("[data-wish]").forEach((button) => {
        const id = Number(button.dataset.wish);
        const active = wishlist.has(id);
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
        // Swap between outline and filled heart icons.
        const icon = button.querySelector("i");
        if (icon)
            icon.className = active ? "bi bi-heart-fill" : "bi bi-heart";
    });
}
function initWishlist() {
    document.addEventListener("click", (event) => {
        const target = event.target;
        const button = target === null || target === void 0 ? void 0 : target.closest("[data-wish]");
        if (!button)
            return;
        const id = Number(button.dataset.wish);
        const item = findItem(id);
        if (!item)
            return;
        if (wishlist.has(id)) {
            wishlist.delete(id);
            showToast(`${item.name} removed from wishlist`, "info");
        }
        else {
            wishlist.add(id);
            showToast(`${item.name} saved to wishlist`, "success");
        }
        syncWishlistUI();
    });
}
function initLightbox() {
    const triggers = qsa(".foodora-gallery__item");
    const lightbox = qs("#foodoraLightbox");
    const image = qs("#foodoraLightboxImg");
    const caption = qs("#foodoraLightboxCaption");
    const closeBtn = qs("#foodoraLightboxClose");
    const prevBtn = qs("#foodoraLightboxPrev");
    const nextBtn = qs("#foodoraLightboxNext");
    if (!lightbox || !image || !triggers.length)
        return;
    const images = triggers.map((trigger) => {
        var _a, _b, _c, _d;
        const img = trigger.querySelector("img");
        const label = trigger.querySelector(".foodora-gallery__overlay span");
        return {
            src: (_a = img === null || img === void 0 ? void 0 : img.getAttribute("src")) !== null && _a !== void 0 ? _a : "",
            caption: (_c = (_b = label === null || label === void 0 ? void 0 : label.textContent) === null || _b === void 0 ? void 0 : _b.trim()) !== null && _c !== void 0 ? _c : ((_d = img === null || img === void 0 ? void 0 : img.alt) !== null && _d !== void 0 ? _d : ""),
        };
    });
    let current = 0;
    const show = (index) => {
        current = (index + images.length) % images.length;
        const entry = images[current];
        image.src = entry.src;
        image.alt = entry.caption;
        if (caption)
            caption.textContent = entry.caption;
    };
    const open = (index) => {
        show(index);
        lightbox.hidden = false;
        document.body.classList.add("foodora-no-scroll");
        requestAnimationFrame(() => lightbox.classList.add("is-open"));
        closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.focus();
    };
    const close = () => {
        lightbox.classList.remove("is-open");
        document.body.classList.remove("foodora-no-scroll");
        window.setTimeout(() => {
            lightbox.hidden = true;
        }, 350);
    };
    triggers.forEach((trigger, index) => {
        trigger.addEventListener("click", () => open(index));
    });
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", close);
    prevBtn === null || prevBtn === void 0 ? void 0 : prevBtn.addEventListener("click", () => show(current - 1));
    nextBtn === null || nextBtn === void 0 ? void 0 : nextBtn.addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox)
            close();
    });
    document.addEventListener("keydown", (event) => {
        if (lightbox.hidden)
            return;
        if (event.key === "Escape")
            close();
        if (event.key === "ArrowLeft")
            show(current - 1);
        if (event.key === "ArrowRight")
            show(current + 1);
    });
}
/* ------------------------------------------------------------
   12. FORMS VALIDATION
------------------------------------------------------------ */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s\-()]{10,18}$/;
/** Mark a field invalid and show its message. */
function setFieldError(input, message) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    const error = qs(`[data-error-for="${input.id}"]`);
    if (error)
        error.textContent = message;
}
/** Mark a field valid and clear its message. */
function setFieldValid(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    const error = qs(`[data-error-for="${input.id}"]`);
    if (error)
        error.textContent = "";
}
function clearFieldState(input) {
    input.classList.remove("is-invalid", "is-valid");
    const error = qs(`[data-error-for="${input.id}"]`);
    if (error)
        error.textContent = "";
}
/** Validate the reservation form. Returns true when everything passes. */
function validateReservation() {
    const name = qs("#resName");
    const email = qs("#resEmail");
    const phone = qs("#resPhone");
    const guests = qs("#resGuests");
    const date = qs("#resDate");
    const time = qs("#resTime");
    let valid = true;
    if (!name || name.value.trim().length < 2) {
        if (name)
            setFieldError(name, "Please enter your full name.");
        valid = false;
    }
    else if (name)
        setFieldValid(name);
    if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
        if (email)
            setFieldError(email, "Please enter a valid email address.");
        valid = false;
    }
    else if (email)
        setFieldValid(email);
    if (!phone || !PHONE_PATTERN.test(phone.value.trim()) || phone.value.replace(/\D/g, "").length < 10) {
        if (phone)
            setFieldError(phone, "Please enter a valid phone number (at least 10 digits).");
        valid = false;
    }
    else if (phone)
        setFieldValid(phone);
    if (!guests || !guests.value) {
        if (guests)
            setFieldError(guests, "Please select the number of guests.");
        valid = false;
    }
    else if (guests)
        setFieldValid(guests);
    if (!date || !date.value) {
        if (date)
            setFieldError(date, "Please choose a reservation date.");
        valid = false;
    }
    else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(`${date.value}T00:00:00`);
        if (Number.isNaN(chosen.getTime())) {
            setFieldError(date, "Please choose a valid date.");
            valid = false;
        }
        else if (chosen < today) {
            setFieldError(date, "The reservation date cannot be in the past.");
            valid = false;
        }
        else {
            setFieldValid(date);
        }
    }
    if (!time || !time.value) {
        if (time)
            setFieldError(time, "Please choose a reservation time.");
        valid = false;
    }
    else if (time)
        setFieldValid(time);
    return valid;
}
function initReservationForm() {
    const form = qs("#foodoraReservationForm");
    const dateInput = qs("#resDate");
    if (!form)
        return;
    // Prevent past dates in the native picker.
    if (dateInput) {
        const today = new Date();
        const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        dateInput.min = iso;
    }
    // Clear the error state as soon as the user edits a field.
    qsa(".foodora-form__input", form).forEach((input) => {
        input.addEventListener("input", () => clearFieldState(input));
        input.addEventListener("change", () => clearFieldState(input));
    });
    form.addEventListener("submit", (event) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        event.preventDefault();
        if (!validateReservation()) {
            showToast("Please fix the highlighted fields.", "error");
            const firstInvalid = form.querySelector(".is-invalid");
            firstInvalid === null || firstInvalid === void 0 ? void 0 : firstInvalid.focus();
            return;
        }
        const name = (_b = (_a = qs("#resName")) === null || _a === void 0 ? void 0 : _a.value.trim()) !== null && _b !== void 0 ? _b : "Guest";
        const date = (_d = (_c = qs("#resDate")) === null || _c === void 0 ? void 0 : _c.value) !== null && _d !== void 0 ? _d : "";
        const time = (_f = (_e = qs("#resTime")) === null || _e === void 0 ? void 0 : _e.value) !== null && _f !== void 0 ? _f : "";
        const guests = (_h = (_g = qs("#resGuests")) === null || _g === void 0 ? void 0 : _g.value) !== null && _h !== void 0 ? _h : "";
        showToast(`Thank you, ${name}! Table for ${guests} on ${date} at ${time} — this is a demo confirmation only.`, "success");
        form.reset();
        qsa(".foodora-form__input", form).forEach((input) => clearFieldState(input));
    });
}
function initContactForm() {
    const form = qs("#foodoraContactForm");
    if (!form)
        return;
    const name = qs("#conName");
    const email = qs("#conEmail");
    const message = qs("#conMessage");
    qsa(".foodora-form__input", form).forEach((input) => {
        input.addEventListener("input", () => clearFieldState(input));
    });
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let valid = true;
        if (!name || name.value.trim().length < 2) {
            if (name)
                setFieldError(name, "Please enter your name.");
            valid = false;
        }
        else if (name)
            setFieldValid(name);
        if (!email || !EMAIL_PATTERN.test(email.value.trim())) {
            if (email)
                setFieldError(email, "Please enter a valid email address.");
            valid = false;
        }
        else if (email)
            setFieldValid(email);
        if (!message || message.value.trim().length < 10) {
            if (message)
                setFieldError(message, "Please write at least 10 characters.");
            valid = false;
        }
        else if (message)
            setFieldValid(message);
        if (!valid) {
            showToast("Please fix the highlighted fields.", "error");
            return;
        }
        showToast("Message sent! We'll get back to you shortly. (Demo only)", "success");
        form.reset();
        qsa(".foodora-form__input", form).forEach((input) => clearFieldState(input));
    });
}
/* ------------------------------------------------------------
   13. NEWSLETTER
------------------------------------------------------------ */
function initNewsletter() {
    const form = qs("#foodoraNewsletterForm");
    const input = qs("#foodoraNewsletterEmail");
    if (!form || !input)
        return;
    input.addEventListener("input", () => clearFieldState(input));
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!EMAIL_PATTERN.test(input.value.trim())) {
            setFieldError(input, "Please enter a valid email address.");
            showToast("Please enter a valid email address.", "error");
            return;
        }
        setFieldValid(input);
        showToast("You're subscribed! Watch your inbox for delicious updates.", "success");
        form.reset();
        clearFieldState(input);
    });
}
/* ------------------------------------------------------------
   14. BACK TO TOP
------------------------------------------------------------ */
function initBackToTop() {
    const button = qs("#foodoraBackTop");
    if (!button)
        return;
    const onScroll = () => {
        button.classList.toggle("is-visible", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
/* ------------------------------------------------------------
   15. BOOTSTRAP CAROUSEL VISIBILITY
------------------------------------------------------------ */
function initTestimonialCarousel() {
    const el = qs("#foodoraTestimonialCarousel");
    if (!el || !window.bootstrap)
        return;
    const carousel = window.bootstrap.Carousel.getOrCreateInstance(el);
    // Pause autoplay while the tab is hidden to save resources.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden)
            carousel.pause();
        else
            carousel.cycle();
    });
}
/* ------------------------------------------------------------
   16. BOOT
------------------------------------------------------------ */
function initFooterYear() {
    const year = qs("#foodoraYear");
    if (year)
        year.textContent = String(new Date().getFullYear());
}
function boot() {
    initHeader();
    initScrollSpy();
    initReveal();
    initCounters();
    initCarousels();
    initMenuControls();
    renderMenu();
    initCart();
    initWishlist();
    initLightbox();
    initReservationForm();
    initContactForm();
    initNewsletter();
    initBackToTop();
    initTestimonialCarousel();
    initFooterYear();
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
}
else {
    boot();
}
