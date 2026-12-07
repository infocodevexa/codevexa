/* ==========================================================================
   ESTATELY — property-filters.ts
   Filter state, sidebar/offcanvas UI, chips, sorting and result computation.
   ========================================================================== */

const EST_FILTERS = (function () {
  "use strict";

  interface FilterState {
    q: string;
    listing: string;
    types: string[];
    cities: string[];
    minPrice: number;
    maxPrice: number;
    beds: number;
    baths: number;
    minArea: number;
    furnishing: string[];
    status: string[];
    amenities: string[];
    sort: string;
  }

  const state: FilterState = {
    q: "", listing: "", types: [], cities: [], minPrice: 0, maxPrice: 50000000,
    beds: 0, baths: 0, minArea: 0, furnishing: [], status: [], amenities: [], sort: "popularity"
  };

  let onChange: (() => void) | null = null;

  const TYPE_OPTIONS = [
    { key: "villa", label: "Luxury Villa" },
    { key: "apartment", label: "Apartment" },
    { key: "house", label: "Independent House" },
    { key: "penthouse", label: "Penthouse" },
    { key: "plot", label: "Plot / Land" },
    { key: "commercial", label: "Commercial" },
    { key: "office", label: "Office Space" },
    { key: "retail", label: "Retail Space" }
  ];

  const CITY_OPTIONS = ["Coimbatore", "Chennai", "Bengaluru", "Mumbai", "Hyderabad", "Ooty"];

  const FURNISH_OPTIONS = ["Furnished", "Semi-Furnished", "Unfurnished"];
  const STATUS_OPTIONS = ["Ready to Move", "Under Construction"];
  const AMENITY_OPTIONS = [
    { key: "parking", label: "Parking" },
    { key: "pool", label: "Swimming Pool" },
    { key: "garden", label: "Garden" },
    { key: "balcony", label: "Balcony" },
    { key: "security", label: "Security" }
  ];

  function params(): URLSearchParams { return new URLSearchParams(location.search); }

  function readURL(): void {
    const p = params();
    const q = p.get("q");
    if (q) { state.q = q; }
    const listing = p.get("listing");
    if (listing) { state.listing = listing; }
    const type = p.get("type");
    if (type) { state.types = [type]; }
    const city = p.get("city");
    if (city) { state.cities = [city]; }
    const sort = p.get("sort");
    if (sort) { state.sort = sort; }
  }

  function applyPreset(): void {
    const presetListing = document.body.getAttribute("data-preset-listing");
    const presetType = document.body.getAttribute("data-preset-type");
    if (presetListing && !state.listing) { state.listing = presetListing; }
    if (presetType && !state.types.length) { state.types = [presetType]; }
  }

  /* ----------------------------- Rendering ------------------------------ */

  function group(title: string, body: string, open?: boolean): string {
    return (
      '<div class="filter-group' + (open === false ? " is-collapsed" : "") + '">' +
        '<button class="filter-group-title" type="button" aria-expanded="' + (open === false ? "false" : "true") + '">' +
          title + '<i class="bi bi-chevron-down"></i></button>' +
        '<div class="filter-group-body">' + body + "</div>" +
      "</div>"
    );
  }

  function checkRow(name: string, value: string, label: string, checked: boolean, count?: number): string {
    return (
      '<label class="check-row"><input type="checkbox" data-filter="' + name + '" value="' + EST.esc(value) + '"' +
        (checked ? " checked" : "") + "><span>" + EST.esc(label) + "</span>" +
        (typeof count === "number" ? '<span class="cnt">' + count + "</span>" : "") +
      "</label>"
    );
  }

  function countBy(name: string, value: string): number {
    const list = EST_DATA.properties as Property[];
    let n = 0;
    for (let i = 0; i < list.length; i++) {
      if (name === "type" && list[i].type === value) { n++; }
      if (name === "city" && list[i].city === value) { n++; }
    }
    return n;
  }

  function buildSidebar(target: HTMLElement | null): void {
    if (!target) { return; }

    let typeBody = "";
    for (let i = 0; i < TYPE_OPTIONS.length; i++) {
      typeBody += checkRow("type", TYPE_OPTIONS[i].key, TYPE_OPTIONS[i].label, state.types.indexOf(TYPE_OPTIONS[i].key) > -1, countBy("type", TYPE_OPTIONS[i].key));
    }

    let listingBody =
      checkRow("listing", "sale", "For Sale", state.listing === "sale") +
      checkRow("listing", "rent", "For Rent", state.listing === "rent");

    let cityBody = "";
    for (let i = 0; i < CITY_OPTIONS.length; i++) {
      cityBody += checkRow("city", CITY_OPTIONS[i], CITY_OPTIONS[i], state.cities.indexOf(CITY_OPTIONS[i]) > -1, countBy("city", CITY_OPTIONS[i]));
    }

    let furnishBody = "";
    for (let i = 0; i < FURNISH_OPTIONS.length; i++) {
      furnishBody += checkRow("furnishing", FURNISH_OPTIONS[i], FURNISH_OPTIONS[i], state.furnishing.indexOf(FURNISH_OPTIONS[i]) > -1);
    }

    let statusBody = "";
    for (let i = 0; i < STATUS_OPTIONS.length; i++) {
      statusBody += checkRow("status", STATUS_OPTIONS[i], STATUS_OPTIONS[i], state.status.indexOf(STATUS_OPTIONS[i]) > -1);
    }

    let amenityBody = "";
    for (let i = 0; i < AMENITY_OPTIONS.length; i++) {
      amenityBody += checkRow("amenity", AMENITY_OPTIONS[i].key, AMENITY_OPTIONS[i].label, state.amenities.indexOf(AMENITY_OPTIONS[i].key) > -1);
    }

    const priceBody =
      '<div class="range-wrap">' +
        '<div class="range-values"><span>Max price</span><span id="priceOut">' + EST.money(state.maxPrice) + "</span></div>" +
        '<input type="range" min="0" max="50000000" step="500000" value="' + state.maxPrice + '" data-filter="maxPrice" aria-label="Maximum price">' +
      "</div>";

    const bedsBody =
      '<div class="chip-row">' +
        [0, 2, 3, 4].map(function (b) {
          return '<button class="map-chip' + (state.beds === b ? " is-active" : "") + '" type="button" data-beds="' + b + '">' + (b === 0 ? "Any" : b + "+ Beds") + "</button>";
        }).join("") +
      "</div>";

    const bathsBody =
      '<div class="chip-row">' +
        [0, 2, 3, 4].map(function (b) {
          return '<button class="map-chip' + (state.baths === b ? " is-active" : "") + '" type="button" data-baths="' + b + '">' + (b === 0 ? "Any" : b + "+ Baths") + "</button>";
        }).join("") +
      "</div>";

    const areaBody =
      '<div class="range-wrap">' +
        '<div class="range-values"><span>Min area</span><span id="areaOut">' + (state.minArea === 0 ? "Any" : state.minArea.toLocaleString("en-IN") + " sq ft") + "</span></div>" +
        '<input type="range" min="0" max="5000" step="100" value="' + state.minArea + '" data-filter="minArea" aria-label="Minimum area">' +
      "</div>";

    target.innerHTML =
      '<div class="filter-head"><h2>Filters</h2><button class="filter-clear" type="button" data-filter-reset>Clear all</button></div>' +
      group("Buy or Rent", listingBody) +
      group("Property Category", typeBody) +
      group("Location", cityBody) +
      group("Price Range", priceBody) +
      group("Bedrooms", bedsBody) +
      group("Bathrooms", bathsBody) +
      group("Property Size", areaBody) +
      group("Furnishing", furnishBody) +
      group("Property Status", statusBody) +
      group("Amenities", amenityBody);

    bindSidebar(target);
  }

  function bindSidebar(scope: HTMLElement): void {
    const checks = scope.querySelectorAll("[data-filter]") as NodeListOf<HTMLInputElement>;
    for (let i = 0; i < checks.length; i++) {
      const el = checks[i];
      const name = el.getAttribute("data-filter") || "";
      if (name === "maxPrice" || name === "minArea") {
        el.addEventListener("input", function () {
          const v = parseInt(el.value, 10);
          if (name === "maxPrice") {
            state.maxPrice = v;
            const out = document.getElementById("priceOut");
            if (out) { out.textContent = EST.money(v); }
          } else {
            state.minArea = v;
            const out = document.getElementById("areaOut");
            if (out) { out.textContent = v === 0 ? "Any" : v.toLocaleString("en-IN") + " sq ft"; }
          }
          emit();
        });
        continue;
      }
      el.addEventListener("change", function () {
        const v = el.value;
        if (name === "type") { toggleIn(state.types, v, el.checked); }
        if (name === "city") { toggleIn(state.cities, v, el.checked); }
        if (name === "furnishing") { toggleIn(state.furnishing, v, el.checked); }
        if (name === "status") { toggleIn(state.status, v, el.checked); }
        if (name === "amenity") { toggleIn(state.amenities, v, el.checked); }
        if (name === "listing") { state.listing = el.checked ? v : ""; }
        emit();
      });
    }

    const bedBtns = scope.querySelectorAll("[data-beds]");
    for (let i = 0; i < bedBtns.length; i++) {
      bedBtns[i].addEventListener("click", function () {
        state.beds = parseInt((bedBtns[i] as HTMLElement).getAttribute("data-beds") || "0", 10);
        syncChips(scope);
        emit();
      });
    }
    const bathBtns = scope.querySelectorAll("[data-baths]");
    for (let i = 0; i < bathBtns.length; i++) {
      bathBtns[i].addEventListener("click", function () {
        state.baths = parseInt((bathBtns[i] as HTMLElement).getAttribute("data-baths") || "0", 10);
        syncChips(scope);
        emit();
      });
    }

    const titles = scope.querySelectorAll(".filter-group-title");
    for (let i = 0; i < titles.length; i++) {
      titles[i].addEventListener("click", function () {
        const g = (titles[i] as HTMLElement).closest(".filter-group") as HTMLElement | null;
        if (!g) { return; }
        g.classList.toggle("is-collapsed");
        (titles[i] as HTMLElement).setAttribute("aria-expanded", g.classList.contains("is-collapsed") ? "false" : "true");
      });
    }

    const reset = scope.querySelector("[data-filter-reset]");
    if (reset) { reset.addEventListener("click", resetAll); }
  }

  function syncChips(scope: HTMLElement): void {
    const bedBtns = scope.querySelectorAll("[data-beds]");
    for (let i = 0; i < bedBtns.length; i++) {
      bedBtns[i].classList.toggle("is-active", parseInt((bedBtns[i] as HTMLElement).getAttribute("data-beds") || "0", 10) === state.beds);
    }
    const bathBtns = scope.querySelectorAll("[data-baths]");
    for (let i = 0; i < bathBtns.length; i++) {
      bathBtns[i].classList.toggle("is-active", parseInt((bathBtns[i] as HTMLElement).getAttribute("data-baths") || "0", 10) === state.baths);
    }
  }

  function toggleIn(arr: string[], value: string, on: boolean): void {
    const idx = arr.indexOf(value);
    if (on && idx === -1) { arr.push(value); }
    if (!on && idx > -1) { arr.splice(idx, 1); }
  }

  function emit(): void {
    EST.saveFilters(state);
    if (onChange) { onChange(); }
  }

  /* ----------------------------- Computation ---------------------------- */

  function matches(p: Property): boolean {
    if (state.q) {
      const q = state.q.toLowerCase();
      const hay = (p.title + " " + p.location + " " + p.city + " " + p.typeLabel + " " + p.description).toLowerCase();
      if (hay.indexOf(q) === -1) { return false; }
    }
    if (state.listing && p.listing !== state.listing) { return false; }
    if (state.types.length && state.types.indexOf(p.type) === -1) { return false; }
    if (state.cities.length && state.cities.indexOf(p.city) === -1) { return false; }
    if (p.price > state.maxPrice) { return false; }
    if (state.beds && p.beds < state.beds) { return false; }
    if (state.baths && p.baths < state.baths) { return false; }
    if (state.minArea && p.area < state.minArea) { return false; }
    if (state.furnishing.length && state.furnishing.indexOf(p.furnishing) === -1) { return false; }
    if (state.status.length && state.status.indexOf(p.status) === -1) { return false; }
    if (state.amenities.length) {
      for (let i = 0; i < state.amenities.length; i++) {
        if (p.amenities.indexOf(state.amenities[i]) === -1) { return false; }
      }
    }
    return true;
  }

  function sortList(list: Property[]): Property[] {
    const out = list.slice();
    switch (state.sort) {
      case "price-asc": out.sort(function (a, b) { return a.price - b.price; }); break;
      case "price-desc": out.sort(function (a, b) { return b.price - a.price; }); break;
      case "latest": out.sort(function (a, b) { return b.added - a.added; }); break;
      case "rating": out.sort(function (a, b) { return b.rating - a.rating; }); break;
      default: out.sort(function (a, b) { return b.popularity - a.popularity; });
    }
    return out;
  }

  function results(): Property[] {
    const list = (EST_DATA.properties as Property[]).filter(matches);
    return sortList(list);
  }

  function activeChipsHTML(): string {
    const chips: string[] = [];
    if (state.q) { chips.push(chip("q", state.q, "Search: " + state.q)); }
    if (state.listing) { chips.push(chip("listing", state.listing, state.listing === "rent" ? "For Rent" : "For Sale")); }
    for (let i = 0; i < state.types.length; i++) { chips.push(chip("type", state.types[i], labelForType(state.types[i]))); }
    for (let i = 0; i < state.cities.length; i++) { chips.push(chip("city", state.cities[i], state.cities[i])); }
    for (let i = 0; i < state.furnishing.length; i++) { chips.push(chip("furnishing", state.furnishing[i], state.furnishing[i])); }
    for (let i = 0; i < state.status.length; i++) { chips.push(chip("status", state.status[i], state.status[i])); }
    for (let i = 0; i < state.amenities.length; i++) { chips.push(chip("amenity", state.amenities[i], EST.amenityLabel(state.amenities[i]))); }
    if (state.beds) { chips.push(chip("beds", String(state.beds), state.beds + "+ Beds")); }
    if (state.baths) { chips.push(chip("baths", String(state.baths), state.baths + "+ Baths")); }
    if (state.maxPrice < 50000000) { chips.push(chip("maxPrice", String(state.maxPrice), "Under " + EST.money(state.maxPrice))); }
    if (state.minArea) { chips.push(chip("minArea", String(state.minArea), state.minArea + "+ sq ft")); }
    if (!chips.length) { return ""; }
    return chips.join("") + '<button class="chip" type="button" data-filter-reset style="background:transparent;border-style:dashed">Clear all <i class="bi bi-x"></i></button>';
  }

  function chip(kind: string, value: string, label: string): string {
    return '<span class="chip">' + EST.esc(label) +
      '<button type="button" data-chip-kind="' + kind + '" data-chip-value="' + EST.esc(value) + '" aria-label="Remove filter"><i class="bi bi-x"></i></button></span>';
  }

  function labelForType(key: string): string {
    for (let i = 0; i < TYPE_OPTIONS.length; i++) { if (TYPE_OPTIONS[i].key === key) { return TYPE_OPTIONS[i].label; } }
    return key;
  }

  function removeChip(kind: string, value: string): void {
    if (kind === "q") { state.q = ""; }
    if (kind === "listing") { state.listing = ""; }
    if (kind === "type") { toggleIn(state.types, value, false); }
    if (kind === "city") { toggleIn(state.cities, value, false); }
    if (kind === "furnishing") { toggleIn(state.furnishing, value, false); }
    if (kind === "status") { toggleIn(state.status, value, false); }
    if (kind === "amenity") { toggleIn(state.amenities, value, false); }
    if (kind === "beds") { state.beds = 0; }
    if (kind === "baths") { state.baths = 0; }
    if (kind === "maxPrice") { state.maxPrice = 50000000; }
    if (kind === "minArea") { state.minArea = 0; }
    emit();
  }

  function resetAll(): void {
    state.q = "";
    state.listing = "";
    state.types = [];
    state.cities = [];
    state.minPrice = 0;
    state.maxPrice = 50000000;
    state.beds = 0;
    state.baths = 0;
    state.minArea = 0;
    state.furnishing = [];
    state.status = [];
    state.amenities = [];
    state.sort = "popularity";
    emit();
    EST.toast("All filters cleared");
  }

  /* ----------------------------- Public --------------------------------- */

  function init(cb: () => void): void {
    onChange = cb;
    readURL();
    applyPreset();
    buildSidebar(document.getElementById("filterSidebar"));
    buildSidebar(document.getElementById("filterOffcanvasBody"));

    document.addEventListener("click", function (ev) {
      const t = ev.target as HTMLElement;
      const chipBtn = t.closest("[data-chip-kind]") as HTMLElement | null;
      if (chipBtn) {
        removeChip(chipBtn.getAttribute("data-chip-kind") || "", chipBtn.getAttribute("data-chip-value") || "");
        return;
      }
      if (t.closest("[data-filter-reset]")) { resetAll(); }
    });

    const sortSel = document.getElementById("sortSelect") as HTMLSelectElement | null;
    if (sortSel) {
      sortSel.value = state.sort;
      sortSel.addEventListener("change", function () {
        state.sort = sortSel.value;
        emit();
      });
    }

    const searchInput = document.getElementById("listingSearch") as HTMLInputElement | null;
    if (searchInput) {
      if (state.q) { searchInput.value = state.q; }
      let timer = 0;
      searchInput.addEventListener("input", function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          state.q = searchInput.value;
          emit();
        }, 240);
      });
    }
  }

  return {
    state: state,
    init: init,
    results: results,
    activeChipsHTML: activeChipsHTML,
    resetAll: resetAll,
    labelForType: labelForType,
    onChange: function (cb: () => void) { onChange = cb; }
  };
})();

(window as unknown as Record<string, unknown>)["EST_FILTERS"] = EST_FILTERS;
