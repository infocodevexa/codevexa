/* ==========================================================================
   ESTATELY — contact.ts
   Contact page map initialisation.
   ========================================================================== */

(function () {
  "use strict";

  function boot(): void {
    const host = document.getElementById("contactMap");
    if (!host) { return; }
    if ((window as any).EST_MAP) {
      (window as any).EST_MAP.initSingle("contactMap", 11.0048, 76.9610, "Estately — Race Course Road, Coimbatore", "Office");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
