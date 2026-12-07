/* ==========================================================================
   ESTATELY — wishlist.ts
   Saved properties page.
   ========================================================================== */

(function () {
  "use strict";

  function render(): void {
    const grid = document.getElementById("wishlistGrid");
    const empty = document.getElementById("wishlistEmpty");
    if (!grid) { return; }

    const ids = EST.getWishlist();
    const list: Property[] = [];
    for (let i = 0; i < ids.length; i++) {
      const p = EST.findProperty(ids[i]);
      if (p) { list.push(p); }
    }

    if (!list.length) {
      grid.innerHTML = "";
      grid.classList.add("hide");
      if (empty) {
        empty.classList.remove("hide");
        empty.innerHTML =
          '<div class="empty-state">' +
            '<div class="es-icon"><i class="bi bi-heart"></i></div>' +
            "<h3>Your shortlist is empty</h3>" +
            "<p>Tap the heart on any property to keep it here while you compare options.</p>" +
            '<a class="btn-est" href="properties.html">Explore Properties</a>' +
          "</div>";
      }
      return;
    }

    grid.classList.remove("hide");
    if (empty) { empty.classList.add("hide"); }
    EST.renderProperties(grid, list);

    const counter = document.getElementById("wishCount");
    if (counter) { counter.textContent = String(list.length); }
  }

  function boot(): void {
    if (!document.getElementById("wishlistGrid")) { return; }
    render();
    document.addEventListener("est:wishlist-changed", function () {
      window.setTimeout(render, 60);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
