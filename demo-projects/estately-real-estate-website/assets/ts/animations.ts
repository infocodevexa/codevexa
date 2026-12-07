/* ==========================================================================
   ESTATELY — animations.ts
   GSAP + ScrollTrigger choreography with graceful CSS/IO fallbacks.
   Desktop-only mouse effects (cursor, tilt, magnetic, spotlight).
   ========================================================================== */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const hasGSAP = typeof (window as any).gsap !== "undefined";
  const hasST = hasGSAP && typeof (window as any).ScrollTrigger !== "undefined";

  let gsap: any = hasGSAP ? (window as any).gsap : null;

  if (hasST) {
    gsap.registerPlugin((window as any).ScrollTrigger);
  }

  /* ----------------------------- Split text ----------------------------- */

  function splitChars(el: HTMLElement): HTMLElement[] {
    const text = el.textContent || "";
    el.textContent = "";
    el.setAttribute("aria-label", text);
    const out: HTMLElement[] = [];
    const words = text.split(" ");
    for (let w = 0; w < words.length; w++) {
      const wordWrap = document.createElement("span");
      wordWrap.className = "split-word";
      const wordInner = document.createElement("span");
      const chars = words[w].split("");
      for (let c = 0; c < chars.length; c++) {
        const ch = document.createElement("span");
        ch.className = "split-char";
        ch.textContent = chars[c];
        wordInner.appendChild(ch);
        out.push(ch);
      }
      wordWrap.appendChild(wordInner);
      el.appendChild(wordWrap);
      if (w < words.length - 1) { el.appendChild(document.createTextNode(" ")); }
    }
    return out;
  }

  function splitWords(el: HTMLElement): HTMLElement[] {
    const text = el.textContent || "";
    el.textContent = "";
    el.setAttribute("aria-label", text);
    const out: HTMLElement[] = [];
    const words = text.split(" ");
    for (let w = 0; w < words.length; w++) {
      const wrap = document.createElement("span");
      wrap.className = "split-word";
      const inner = document.createElement("span");
      inner.textContent = words[w];
      wrap.appendChild(inner);
      el.appendChild(wrap);
      if (w < words.length - 1) { el.appendChild(document.createTextNode(" ")); }
      out.push(inner);
    }
    return out;
  }

  /* ----------------------------- Hero timeline -------------------------- */

  function initHero(): void {
    const hero = document.querySelector(".hero");
    if (!hero) { return; }

    const title = hero.querySelector("[data-split='chars']") as HTMLElement | null;
    const eyebrow = hero.querySelector(".hero-eyebrow") as HTMLElement | null;
    const desc = hero.querySelector(".hero-desc") as HTMLElement | null;
    const cta = hero.querySelector(".hero-cta") as HTMLElement | null;
    const panel = hero.querySelector(".hero-search") as HTMLElement | null;
    const bg = hero.querySelector(".hero-bg img") as HTMLElement | null;

    if (!gsap || reduceMotion) {
      [eyebrow, desc, cta, panel].forEach(function (n) { if (n) { n.style.opacity = "1"; } });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (bg) {
      tl.fromTo(bg, { scale: 1.22, opacity: 0.4 }, { scale: 1.06, opacity: 1, duration: 1.8 }, 0);
    }
    if (eyebrow) {
      tl.fromTo(eyebrow, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.25);
    }
    if (title) {
      const chars = splitChars(title);
      tl.fromTo(chars, { yPercent: 118, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.016 }, 0.4);
    }
    if (desc) {
      tl.fromTo(desc, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.85);
    }
    if (cta) {
      tl.fromTo(cta.children, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 1.0);
    }
    if (panel) {
      tl.fromTo(panel, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0 }, 1.15);
    }
    const cue = hero.querySelector(".scroll-cue");
    if (cue) { tl.fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.5); }

    if (hasST && bg) {
      gsap.to(bg, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
      });
    }
  }

  /* ----------------------------- Scroll reveals ------------------------- */

  function initReveals(root: ParentNode = document): void {
    const selectors = ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-mask, .img-mask";
    const nodes = root.querySelectorAll(selectors);
    if (!nodes.length) { return; }

    if (!gsap || !hasST || reduceMotion) {
      const pending: Element[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (el.hasAttribute("data-reveal-bound")) { continue; }
        el.setAttribute("data-reveal-bound", "");
        pending.push(el);
      }
      if (!("IntersectionObserver" in window)) {
        for (let i = 0; i < pending.length; i++) { pending[i].classList.add("is-in"); }
        return;
      }
      const io = new IntersectionObserver(function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-in");
            io.unobserve(entries[i].target);
          }
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
      for (let i = 0; i < pending.length; i++) { io.observe(pending[i]); }
      return;
    }

    const groups: { sel: string; from: any }[] = [
      { sel: ".reveal-up", from: { y: 46, opacity: 0 } },
      { sel: ".reveal-left", from: { x: -48, opacity: 0 } },
      { sel: ".reveal-right", from: { x: 48, opacity: 0 } },
      { sel: ".reveal-scale", from: { scale: 0.93, opacity: 0 } },
      { sel: ".reveal", from: { y: 34, opacity: 0 } }
    ];

    for (let g = 0; g < groups.length; g++) {
      const els = root.querySelectorAll(groups[g].sel);
      for (let i = 0; i < els.length; i++) {
        const el = els[i] as HTMLElement;
        if (el.classList.contains("is-in") || el.hasAttribute("data-reveal-bound")) { continue; }
        el.setAttribute("data-reveal-bound", "");
        gsap.fromTo(el, groups[g].from, {
          y: 0, x: 0, scale: 1, opacity: 1, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onStart: function () { el.classList.add("is-in"); }
        });
      }
    }

    const masks = root.querySelectorAll(".reveal-mask, .img-mask");
    for (let i = 0; i < masks.length; i++) {
      const el = masks[i] as HTMLElement;
      if (el.hasAttribute("data-reveal-bound")) { continue; }
      el.setAttribute("data-reveal-bound", "");
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
        onStart: function () { el.classList.add("is-in"); }
      });
    }

    const staggers = root.querySelectorAll("[data-stagger]");
    for (let i = 0; i < staggers.length; i++) {
      const wrap = staggers[i] as HTMLElement;
      if (wrap.hasAttribute("data-stagger-bound")) { continue; }
      const kids = wrap.children;
      if (!kids.length) { continue; }
      wrap.setAttribute("data-stagger-bound", "");
      gsap.fromTo(kids, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.09,
        scrollTrigger: { trigger: wrap, start: "top 86%", once: true }
      });
    }
  }

  /* ----------------------------- Parallax ------------------------------- */

  function initParallax(): void {
    if (!gsap || !hasST || reduceMotion || isTouch) { return; }
    const nodes = document.querySelectorAll("[data-parallax]");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i] as HTMLElement;
      const strength = parseFloat(el.getAttribute("data-parallax") || "12");
      gsap.fromTo(el, { yPercent: -strength / 2 }, {
        yPercent: strength / 2,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true }
      });
    }
  }

  /* ----------------------------- Section headings ----------------------- */

  function initHeadingSplits(): void {
    if (!gsap || !hasST || reduceMotion) { return; }
    const nodes = document.querySelectorAll("[data-split='words']");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i] as HTMLElement;
      const words = splitWords(el);
      gsap.fromTo(words, { yPercent: 110, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: 1.0, ease: "power3.out", stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    }
  }

  /* ----------------------------- Tilt ----------------------------------- */

  function initTilt(): void {
    if (isTouch || reduceMotion) { return; }
    const nodes = document.querySelectorAll(".tilt");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i] as HTMLElement;
      let raf = 0;
      el.addEventListener("mousemove", function (ev: MouseEvent) {
        const rect = el.getBoundingClientRect();
        const px = (ev.clientX - rect.left) / rect.width - 0.5;
        const py = (ev.clientY - rect.top) / rect.height - 0.5;
        if (raf) { cancelAnimationFrame(raf); }
        raf = requestAnimationFrame(function () {
          el.style.transform = "rotateX(" + (-py * 7).toFixed(2) + "deg) rotateY(" + (px * 9).toFixed(2) + "deg) translateY(-4px)";
        });
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    }
  }

  /* ----------------------------- Magnetic ------------------------------- */

  function initMagnetic(): void {
    if (isTouch || reduceMotion) { return; }
    const nodes = document.querySelectorAll(".magnetic");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i] as HTMLElement;
      el.addEventListener("mousemove", function (ev: MouseEvent) {
        const rect = el.getBoundingClientRect();
        const x = ev.clientX - rect.left - rect.width / 2;
        const y = ev.clientY - rect.top - rect.height / 2;
        el.style.transform = "translate(" + (x * 0.22).toFixed(1) + "px," + (y * 0.28).toFixed(1) + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    }
  }

  /* ----------------------------- Cursor --------------------------------- */

  function initCursor(): void {
    if (isTouch || reduceMotion) { return; }
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    const label = document.createElement("div");
    label.className = "cursor-label";
    label.textContent = "View";
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.body.appendChild(label);
    document.body.classList.add("has-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener("mousemove", function (ev) {
      mx = ev.clientX;
      my = ev.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
      label.style.left = mx + "px";
      label.style.top = my + "px";
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();

    const hoverables = document.querySelectorAll("a, button, .property-card, .cat-tile, .blog-card, .agent-card");
    for (let i = 0; i < hoverables.length; i++) {
      hoverables[i].addEventListener("mouseenter", function () { document.body.classList.add("is-hovering"); });
      hoverables[i].addEventListener("mouseleave", function () { document.body.classList.remove("is-hovering"); });
    }
  }

  /* ----------------------------- Spotlight ------------------------------ */

  function initSpotlight(): void {
    if (isTouch || reduceMotion) { return; }
    const hero = document.querySelector(".hero") as HTMLElement | null;
    const spot = document.querySelector(".hero-spotlight") as HTMLElement | null;
    if (!hero || !spot) { return; }
    hero.addEventListener("mousemove", function (ev: MouseEvent) {
      const rect = hero.getBoundingClientRect();
      spot.style.left = (ev.clientX - rect.left) + "px";
      spot.style.top = (ev.clientY - rect.top) + "px";
    });
  }

  /* ----------------------------- Horizontal pin ------------------------- */

  function initHorizontal(): void {
    if (!gsap || !hasST || reduceMotion || isTouch) { return; }
    const section = document.querySelector("[data-horizontal]") as HTMLElement | null;
    if (!section) { return; }
    const track = section.querySelector("[data-horizontal-track]") as HTMLElement | null;
    if (!track) { return; }
    const distance = function () { return Math.max(0, track.scrollWidth - window.innerWidth + 80); };
    gsap.to(track, {
      x: function () { return -distance(); },
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: function () { return "+=" + distance(); },
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });
  }

  /* ----------------------------- Refresh -------------------------------- */

  function refresh(scope?: HTMLElement): void {
    const root = scope || document;
    initReveals(root);
    if (hasST) { (window as any).ScrollTrigger.refresh(); }
  }

  /* ----------------------------- Boot ----------------------------------- */

  function boot(): void {
    initHero();
    initHeadingSplits();
    initReveals();
    initParallax();
    initTilt();
    initMagnetic();
    initCursor();
    initSpotlight();
    initHorizontal();
    if (hasST) {
      window.addEventListener("load", function () { (window as any).ScrollTrigger.refresh(); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  (window as unknown as Record<string, unknown>)["EST_ANIM"] = { refresh: refresh, splitWords: splitWords, splitChars: splitChars };
})();
