/* ESTATELY — contact.js (compiled from assets/ts/contact.ts) */
(function () {
  "use strict";

  function boot() {
    const host = document.getElementById("contactMap");
    if (!host) { return; }
    if (window.EST_MAP) {
      window.EST_MAP.initSingle("contactMap", 11.0048, 76.9610, "Estately — Race Course Road, Coimbatore", "Office");
    }
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); }
  else { boot(); }
})();
