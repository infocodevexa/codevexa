/* ==========================================================================
   ESTATELY — property-gallery.ts
   Full-screen lightbox with thumbnails, keyboard and swipe navigation.
   ========================================================================== */

const EST_GALLERY = (function () {
  "use strict";

  let images: string[] = [];
  let index = 0;
  let box: HTMLElement | null = null;

  function ensure(): HTMLElement {
    if (box) { return box; }
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Property photo gallery");
    box.innerHTML =
      '<button class="lb-close" type="button" aria-label="Close gallery"><i class="bi bi-x-lg"></i></button>' +
      '<button class="lb-prev" type="button" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button>' +
      '<button class="lb-next" type="button" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button>' +
      '<img src="" alt="Property photograph">' +
      '<div class="lb-thumbs"></div>' +
      '<div class="lb-counter"></div>';
    document.body.appendChild(box);

    (box.querySelector(".lb-close") as HTMLElement).addEventListener("click", close);
    (box.querySelector(".lb-prev") as HTMLElement).addEventListener("click", function () { show(index - 1); });
    (box.querySelector(".lb-next") as HTMLElement).addEventListener("click", function () { show(index + 1); });
    box.addEventListener("click", function (ev) {
      if (ev.target === box) { close(); }
    });

    let startX = 0;
    box.addEventListener("touchstart", function (ev) { startX = ev.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (ev) {
      const dx = ev.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) { show(index + (dx < 0 ? 1 : -1)); }
    });

    return box;
  }

  function show(i: number): void {
    if (!box || !images.length) { return; }
    index = (i + images.length) % images.length;
    const img = box.querySelector("img") as HTMLImageElement;
    img.src = images[index];
    img.alt = "Property photograph " + (index + 1) + " of " + images.length;
    (box.querySelector(".lb-counter") as HTMLElement).textContent = (index + 1) + " / " + images.length;
    const thumbs = box.querySelectorAll(".lb-thumbs img");
    for (let t = 0; t < thumbs.length; t++) {
      thumbs[t].classList.toggle("is-active", t === index);
    }
  }

  function open(list: string[], start: number): void {
    images = list.slice();
    const b = ensure();
    const thumbs = b.querySelector(".lb-thumbs") as HTMLElement;
    let html = "";
    for (let i = 0; i < images.length; i++) {
      html += '<img src="' + images[i] + '" alt="" data-thumb="' + i + '" loading="lazy">';
    }
    thumbs.innerHTML = html;
    const tEls = thumbs.querySelectorAll("[data-thumb]");
    for (let i = 0; i < tEls.length; i++) {
      tEls[i].addEventListener("click", function () { show(i); });
    }
    b.classList.add("is-open");
    document.body.classList.add("is-locked");
    show(start || 0);
  }

  function close(): void {
    if (!box) { return; }
    box.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  function bindTriggers(): void {
    const triggers = document.querySelectorAll("[data-gallery-index]");
    for (let i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function () {
        const el = triggers[i] as HTMLElement;
        const list = (el.getAttribute("data-gallery") || "").split("|").filter(Boolean);
        const idx = parseInt(el.getAttribute("data-gallery-index") || "0", 10);
        if (list.length) { open(list, idx); }
      });
    }
  }

  document.addEventListener("keydown", function (ev) {
    if (!box || !box.classList.contains("is-open")) { return; }
    if (ev.key === "Escape") { close(); }
    if (ev.key === "ArrowRight") { show(index + 1); }
    if (ev.key === "ArrowLeft") { show(index - 1); }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggers);
  } else {
    bindTriggers();
  }

  return { open: open, close: close, bind: bindTriggers };
})();

(window as unknown as Record<string, unknown>)["EST_GALLERY"] = EST_GALLERY;
