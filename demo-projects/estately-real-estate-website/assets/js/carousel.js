/* ESTATELY — carousel.js (compiled from assets/ts/carousel.ts) */
(function () {
  "use strict";

  function setup(root) {
    const track = root.querySelector("[data-track]");
    if (!track) { return; }
    if (track.getAttribute("data-ready") === "1") { return; }
    track.setAttribute("data-ready", "1");

    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    const dotsWrap = root.querySelector("[data-dots]");
    const autoplay = parseInt(root.getAttribute("data-autoplay") || "0", 10);
    let timer = 0;
    let paused = false;

    function pages() { return Math.max(1, Math.ceil((track.scrollWidth - 4) / track.clientWidth)); }
    function current() { return Math.round(track.scrollLeft / track.clientWidth); }

    function buildDots() {
      if (!dotsWrap) { return; }
      const n = pages();
      let html = "";
      for (let i = 0; i < n; i++) { html += '<button type="button" data-dot="' + i + '" aria-label="Go to slide ' + (i + 1) + '"></button>'; }
      dotsWrap.innerHTML = html;
      const dots = dotsWrap.querySelectorAll("[data-dot]");
      for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
          track.scrollTo({ left: parseInt(dots[i].getAttribute("data-dot") || "0", 10) * track.clientWidth, behavior: "smooth" });
        });
      }
    }

    function update() {
      const p = current();
      if (dotsWrap) {
        const dots = dotsWrap.querySelectorAll("[data-dot]");
        for (let i = 0; i < dots.length; i++) { dots[i].classList.toggle("is-active", i === p); }
      }
      if (prev) { prev.disabled = track.scrollLeft <= 2; }
      if (next) { next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2; }
    }

    function step(dir) { track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" }); }

    if (prev) { prev.addEventListener("click", function () { step(-1); }); }
    if (next) { next.addEventListener("click", function () { step(1); }); }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", function () { buildDots(); update(); });
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    root.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { ev.preventDefault(); step(1); }
      if (ev.key === "ArrowLeft") { ev.preventDefault(); step(-1); }
    });

    if (autoplay > 0) {
      timer = window.setInterval(function () {
        if (paused || document.hidden) { return; }
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) { track.scrollTo({ left: 0, behavior: "smooth" }); }
        else { step(1); }
      }, autoplay);
      window.addEventListener("pagehide", function () { window.clearInterval(timer); });
    }

    track.fcRefresh = function () { buildDots(); update(); };
    buildDots();
    update();
  }

  function initAll() {
    const roots = document.querySelectorAll(".carousel-est");
    for (let i = 0; i < roots.length; i++) { setup(roots[i]); }
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initAll); }
  else { initAll(); }

  window["EST_CAROUSEL"] = { initAll: initAll };
})();
