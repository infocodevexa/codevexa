/* ==========================================================================
   ESTATELY — property-listing.ts
   Results grid, grid/list toggle, pagination, load-more and skeletons.
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_SIZE = 6;

  let page = 1;
  let view: "grid" | "list" = "grid";
  let all: Property[] = [];

  function el(id: string): HTMLElement | null { return document.getElementById(id); }

  function skeletonHTML(n: number): string {
    let html = "";
    for (let i = 0; i < n; i++) {
      html +=
        '<div class="skeleton">' +
          '<div class="sk-box"></div>' +
          '<div class="sk-line tall"></div>' +
          '<div class="sk-line short"></div>' +
          '<div class="sk-line"></div>' +
          '<div class="sk-line short"></div>' +
        "</div>";
    }
    return html;
  }

  function render(): void {
    const grid = el("listingGrid");
    if (!grid) { return; }

    all = EST_FILTERS.results();
    const total = all.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (page > pages) { page = pages; }

    const slice = all.slice(0, page * PAGE_SIZE);

    grid.className = view === "list" ? "grid" : "grid grid-3";
    if (!slice.length) {
      EST.renderProperties(grid, []);
    } else {
      let html = "";
      for (let i = 0; i < slice.length; i++) {
        const card = EST.propertyCardHTML(slice[i], i);
        html += view === "list" ? card.replace('class="property-card reveal-up"', 'class="property-card is-list reveal-up"') : card;
      }
      grid.innerHTML = html;
      if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) {
        (window as any).EST_ANIM.refresh(grid);
      }
    }

    const count = el("resultCount");
    if (count) {
      count.innerHTML = "Showing <b>" + slice.length + "</b> of <b>" + total + "</b> propert" + (total === 1 ? "y" : "ies");
    }

    const chips = el("activeChips");
    if (chips) { chips.innerHTML = EST_FILTERS.activeChipsHTML(); }

    renderPagination(total, pages);
    renderLoadMore(slice.length, total);
  }

  function renderPagination(total: number, pages: number): void {
    const wrap = el("listingPagination");
    if (!wrap) { return; }
    if (pages <= 1) { wrap.innerHTML = ""; return; }
    let html = '<button class="page-btn" type="button" data-page="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + ' aria-label="Previous page"><i class="bi bi-chevron-left"></i></button>';
    for (let i = 1; i <= pages; i++) {
      html += '<button class="page-btn' + (i === page ? " is-active" : "") + '" type="button" data-page="' + i + '">' + i + "</button>";
    }
    html += '<button class="page-btn" type="button" data-page="' + (page + 1) + '"' + (page === pages ? " disabled" : "") + ' aria-label="Next page"><i class="bi bi-chevron-right"></i></button>';
    wrap.innerHTML = html;

    const btns = wrap.querySelectorAll("[data-page]");
    for (let i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        const p = parseInt((btns[i] as HTMLElement).getAttribute("data-page") || "1", 10);
        if (p < 1 || p > pages) { return; }
        page = p;
        render();
        const top = el("listingTop");
        if (top) { top.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
    }
  }

  function renderLoadMore(shown: number, total: number): void {
    const wrap = el("loadMoreWrap");
    if (!wrap) { return; }
    if (shown >= total) { wrap.innerHTML = ""; return; }
    wrap.innerHTML = '<button class="btn-est-outline" type="button" id="loadMoreBtn">Load More Properties <i class="bi bi-arrow-down"></i></button>';
    const btn = el("loadMoreBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        page += 1;
        render();
      });
    }
  }

  function bindToolbar(): void {
    const gridBtn = el("viewGrid");
    const listBtn = el("viewList");
    if (gridBtn && listBtn) {
      gridBtn.addEventListener("click", function () {
        view = "grid";
        gridBtn.classList.add("is-active");
        listBtn.classList.remove("is-active");
        render();
      });
      listBtn.addEventListener("click", function () {
        view = "list";
        listBtn.classList.add("is-active");
        gridBtn.classList.remove("is-active");
        render();
      });
    }
  }

  function boot(): void {
    const grid = el("listingGrid");
    if (!grid) { return; }

    grid.innerHTML = skeletonHTML(6);

    const hasSidebar = !!el("filterSidebar");
    if (hasSidebar) {
      EST_FILTERS.init(function () { page = 1; render(); });
    } else {
      EST_FILTERS.init(function () { page = 1; render(); });
    }

    bindToolbar();

    window.setTimeout(function () {
      page = 1;
      render();
    }, 320);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
