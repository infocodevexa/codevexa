/* ESTATELY — main.js (compiled from assets/ts/main.ts) */
"use strict";

const EST = (function () {
  const KEY_WISH = "est_wishlist";
  const KEY_COMPARE = "est_compare";
  const KEY_RECENT = "est_recent_searches";
  const KEY_FILTERS = "est_saved_filters";

  function read(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { }
  }

  function getWishlist() { const v = read(KEY_WISH, []); return Array.isArray(v) ? v : []; }
  function isWished(id) { return getWishlist().indexOf(id) > -1; }

  function toggleWishlist(id) {
    const list = getWishlist();
    const idx = list.indexOf(id);
    let active = false;
    if (idx > -1) { list.splice(idx, 1); } else { list.push(id); active = true; }
    write(KEY_WISH, list);
    syncWishCounters();
    const p = findProperty(id);
    toast(active ? (p ? p.title : "Property") + " saved to your shortlist" : "Removed from your shortlist", active ? "ok" : "err");
    return active;
  }

  function getCompare() { const v = read(KEY_COMPARE, []); return Array.isArray(v) ? v.slice(0, 3) : []; }
  function isCompared(id) { return getCompare().indexOf(id) > -1; }

  function toggleCompare(id) {
    const list = getCompare();
    const idx = list.indexOf(id);
    let active = false;
    if (idx > -1) { list.splice(idx, 1); }
    else {
      if (list.length >= 3) { toast("You can compare up to 3 properties", "err"); return false; }
      list.push(id); active = true;
    }
    write(KEY_COMPARE, list);
    syncCompareCounters();
    toast(active ? "Added to comparison" : "Removed from comparison", active ? "ok" : "err");
    return active;
  }

  function clearCompare() { write(KEY_COMPARE, []); syncCompareCounters(); }

  function getRecent() { const v = read(KEY_RECENT, []); return Array.isArray(v) ? v : []; }
  function pushRecent(term) {
    const t = (term || "").trim();
    if (!t) { return; }
    const list = getRecent().filter(function (x) { return x.toLowerCase() !== t.toLowerCase(); });
    list.unshift(t);
    write(KEY_RECENT, list.slice(0, 6));
  }

  function saveFilters(state) { write(KEY_FILTERS, state); }
  function getSavedFilters() { return read(KEY_FILTERS, null); }

  function findProperty(id) {
    const list = EST_DATA.properties;
    for (let i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return undefined;
  }
  function findAgent(id) {
    const list = EST_DATA.agents;
    for (let i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return undefined;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function money(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }

  function amenityLabel(key) {
    const list = EST_DATA.amenities;
    for (let i = 0; i < list.length; i++) { if (list[i].key === key) { return list[i].label; } }
    return key;
  }
  function amenityIcon(key) {
    const list = EST_DATA.amenities;
    for (let i = 0; i < list.length; i++) { if (list[i].key === key) { return list[i].icon; } }
    return "bi-check2";
  }

  function toast(message, kind) {
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("role", "status");
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "toast-est" + (kind === "err" ? " is-err" : "");
    el.innerHTML = '<i class="bi ' + (kind === "err" ? "bi-exclamation-circle" : "bi-check-circle") + '"></i><span>' + esc(message) + "</span>";
    stack.appendChild(el);
    window.setTimeout(function () {
      el.classList.add("is-out");
      window.setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 320);
    }, 2800);
  }

  function imgFallback(el) { el.onerror = null; el.src = EST_DATA.placeholder; }

  function syncWishCounters() {
    const n = getWishlist().length;
    const nodes = document.querySelectorAll("[data-wish-count]");
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].textContent = String(n);
      nodes[i].setAttribute("data-empty", n === 0 ? "true" : "false");
    }
  }
  function syncCompareCounters() {
    const n = getCompare().length;
    const nodes = document.querySelectorAll("[data-compare-count]");
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].textContent = String(n);
      nodes[i].setAttribute("data-empty", n === 0 ? "true" : "false");
    }
  }

  function propertyCardHTML(p, index) {
    const agent = findAgent(p.agentId);
    const wished = isWished(p.id);
    const compared = isCompared(p.id);
    const badges = [];
    if (p.featured) { badges.push('<span class="badge-est gold">Featured</span>'); }
    if (p.isNew) { badges.push('<span class="badge-est">New Listing</span>'); }
    badges.push('<span class="badge-est ' + (p.listing === "rent" ? "rent" : "dark") + '">For ' + (p.listing === "rent" ? "Rent" : "Sale") + "</span>");

    const specs = [];
    if (p.beds > 0) { specs.push('<span class="pc-spec"><i class="bi bi-door-open"></i><b>' + p.beds + "</b> Beds</span>"); }
    if (p.baths > 0) { specs.push('<span class="pc-spec"><i class="bi bi-droplet"></i><b>' + p.baths + "</b> Baths</span>"); }
    if (p.area > 0) { specs.push('<span class="pc-spec"><i class="bi bi-bounding-box"></i><b>' + p.area.toLocaleString("en-IN") + "</b> sq ft</span>"); }
    if (p.landArea > 0 && p.area === 0) { specs.push('<span class="pc-spec"><i class="bi bi-map"></i><b>' + p.landArea.toLocaleString("en-IN") + "</b> sq ft land</span>"); }

    return '<article class="property-card reveal-up" style="--i:' + (typeof index === "number" ? index % 6 : 0) + '" data-id="' + p.id + '">' +
      '<div class="pc-media">' +
        '<div class="pc-badges">' + badges.join("") + "</div>" +
        '<div class="pc-actions">' +
          '<button class="pc-icon-btn' + (wished ? " is-active" : "") + '" type="button" data-wish="' + p.id + '" aria-label="' + (wished ? "Remove from" : "Save to") + ' shortlist" aria-pressed="' + wished + '"><i class="bi ' + (wished ? "bi-heart-fill" : "bi-heart") + '"></i></button>' +
          '<button class="pc-icon-btn' + (compared ? " is-active" : "") + '" type="button" data-compare="' + p.id + '" aria-label="Add to comparison" aria-pressed="' + compared + '"><i class="bi bi-arrow-left-right"></i></button>' +
        "</div>" +
        '<a href="property-details.html?id=' + p.id + '" aria-label="View ' + esc(p.title) + '">' +
          '<img src="' + p.images[0] + '" alt="' + esc(p.title) + " in " + esc(p.location) + '" loading="lazy" width="800" height="600" onerror="EST.imgFallback(this)">' +
        "</a>" +
        '<div class="pc-price-tag">' + esc(p.priceLabel) + "<small>" + (p.listing === "rent" ? "per month" : "asking price") + "</small></div>" +
      "</div>" +
      '<div class="pc-body">' +
        '<div class="pc-type">' + esc(p.typeLabel) + "</div>" +
        '<h3 class="pc-title"><a href="property-details.html?id=' + p.id + '">' + esc(p.title) + "</a></h3>" +
        '<div class="pc-location"><i class="bi bi-geo-alt"></i>' + esc(p.location) + "</div>" +
        '<p class="pc-desc">' + esc(p.description) + "</p>" +
        '<div class="pc-specs">' + specs.join("") + "</div>" +
        '<div class="pc-foot">' +
          '<div class="pc-agent">' +
            (agent ? '<img src="' + agent.photo + '" alt="' + esc(agent.name) + '" loading="lazy" onerror="EST.imgFallback(this)"><div><b>' + esc(agent.name) + "</b><span>" + esc(agent.role) + "</span></div>" : "") +
          "</div>" +
          '<a class="pc-view" href="property-details.html?id=' + p.id + '">View Details <i class="bi bi-arrow-right"></i></a>' +
        "</div>" +
      "</div></article>";
  }

  function renderProperties(target, list, emptyMessage) {
    if (!target) { return; }
    if (!list.length) {
      target.innerHTML = '<div class="empty-state" style="grid-column:1/-1">' +
        '<div class="es-icon"><i class="bi bi-house-slash"></i></div>' +
        "<h3>No properties match your search</h3>" +
        "<p>" + esc(emptyMessage || "Try widening your price range, removing a filter, or searching a nearby locality.") + "</p>" +
        '<button class="btn-est" type="button" data-clear-filters>Clear All Filters</button></div>';
      return;
    }
    let html = "";
    for (let i = 0; i < list.length; i++) { html += propertyCardHTML(list[i], i); }
    target.innerHTML = html;
    if (window.EST_ANIM && window.EST_ANIM.refresh) { window.EST_ANIM.refresh(target); }
  }

  function bindGlobalActions() {
    document.addEventListener("click", function (ev) {
      const t = ev.target;
      const wish = t.closest("[data-wish]");
      if (wish) {
        ev.preventDefault();
        const id = wish.getAttribute("data-wish") || "";
        const active = toggleWishlist(id);
        wish.classList.toggle("is-active", active);
        wish.setAttribute("aria-pressed", String(active));
        const icon = wish.querySelector("i");
        if (icon) { icon.className = "bi " + (active ? "bi-heart-fill" : "bi-heart"); }
        if (document.body.hasAttribute("data-page-wishlist")) {
          document.dispatchEvent(new CustomEvent("est:wishlist-changed"));
        }
        return;
      }
      const cmp = t.closest("[data-compare]");
      if (cmp) {
        ev.preventDefault();
        const id = cmp.getAttribute("data-compare") || "";
        const active = toggleCompare(id);
        cmp.classList.toggle("is-active", active);
        cmp.setAttribute("aria-pressed", String(active));
      }
    });
  }

  function initLoader() {
    const loader = document.querySelector(".page-loader");
    if (!loader) { return; }
    const done = function () { window.setTimeout(function () { loader.classList.add("is-done"); }, 380); };
    if (document.readyState === "complete") { done(); } else { window.addEventListener("load", done); }
    window.setTimeout(done, 2600);
  }

  function initScrollProgress() {
    const bar = document.querySelector(".scroll-progress");
    if (!bar) { return; }
    const update = function () {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, p)) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initBackToTop() {
    let btn = document.querySelector(".back-top");
    if (!btn) {
      btn = document.createElement("button");
      btn.className = "back-top";
      btn.type = "button";
      btn.setAttribute("aria-label", "Back to top");
      btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
      document.body.appendChild(btn);
    }
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 520);
    }, { passive: true });
  }

  function initNewsletter() {
    const forms = document.querySelectorAll("[data-newsletter]");
    for (let i = 0; i < forms.length; i++) {
      const form = forms[i];
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const input = form.querySelector("input[type=email]");
        const note = form.parentElement ? form.parentElement.querySelector(".footer-note") : null;
        const val = input ? input.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(val)) {
          toast("Please enter a valid email address", "err");
          if (input) { input.classList.add("is-invalid"); }
          return;
        }
        if (input) { input.classList.remove("is-invalid"); input.value = ""; }
        if (note) { note.textContent = "Subscribed — demo only, nothing was sent."; }
        toast("Subscribed to the Estately journal (demo)");
      });
    }
  }

  function initAccordion() {
    const triggers = document.querySelectorAll(".acc-trigger");
    for (let i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function () {
        const item = triggers[i].closest(".acc-item");
        if (!item) { return; }
        const panel = item.querySelector(".acc-panel");
        const isOpen = item.classList.contains("is-open");
        const parent = item.parentElement;
        if (parent) {
          const siblings = parent.querySelectorAll(".acc-item.is-open");
          for (let j = 0; j < siblings.length; j++) {
            siblings[j].classList.remove("is-open");
            const sp = siblings[j].querySelector(".acc-panel");
            if (sp) { sp.style.maxHeight = "0px"; }
            const st = siblings[j].querySelector(".acc-trigger");
            if (st) { st.setAttribute("aria-expanded", "false"); }
          }
        }
        if (!isOpen && panel) {
          item.classList.add("is-open");
          panel.style.maxHeight = panel.scrollHeight + "px";
          triggers[i].setAttribute("aria-expanded", "true");
        }
      });
    }
  }

  function initCounters() {
    const nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) { return; }
    if (!("IntersectionObserver" in window)) {
      for (let i = 0; i < nodes.length; i++) { nodes[i].textContent = nodes[i].getAttribute("data-count") || "0"; }
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) { continue; }
        const el = entries[i].target;
        obs.unobserve(el);
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        const start = performance.now();
        const dur = 1500;
        const step = function (now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
          if (p < 1) { window.requestAnimationFrame(step); }
        };
        window.requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    for (let i = 0; i < nodes.length; i++) { obs.observe(nodes[i]); }
  }

  function initYear() {
    const nodes = document.querySelectorAll("[data-year]");
    for (let i = 0; i < nodes.length; i++) { nodes[i].textContent = String(new Date().getFullYear()); }
  }

  function boot() {
    initLoader();
    initScrollProgress();
    initBackToTop();
    initNewsletter();
    initAccordion();
    initCounters();
    initYear();
    bindGlobalActions();
    syncWishCounters();
    syncCompareCounters();
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); }
  else { boot(); }

  return {
    getWishlist: getWishlist, isWished: isWished, toggleWishlist: toggleWishlist,
    getCompare: getCompare, isCompared: isCompared, toggleCompare: toggleCompare, clearCompare: clearCompare,
    getRecent: getRecent, pushRecent: pushRecent, saveFilters: saveFilters, getSavedFilters: getSavedFilters,
    findProperty: findProperty, findAgent: findAgent, esc: esc, money: money,
    amenityLabel: amenityLabel, amenityIcon: amenityIcon, toast: toast, imgFallback: imgFallback,
    propertyCardHTML: propertyCardHTML, renderProperties: renderProperties,
    syncWishCounters: syncWishCounters, syncCompareCounters: syncCompareCounters
  };
})();

window["EST"] = EST;
