interface FoodoraGsapTweenVars {
  autoAlpha?: number;
  delay?: number;
  duration?: number;
  ease?: string;
  onComplete?: () => void;
  overwrite?: boolean | "auto";
  scale?: number;
  stagger?: number;
  x?: number;
  xPercent?: number;
  y?: number;
  zIndex?: number;
}

interface FoodoraGsap {
  fromTo(
    target: HTMLElement | HTMLElement[],
    fromVars: FoodoraGsapTweenVars,
    toVars: FoodoraGsapTweenVars
  ): void;
  quickTo(
    target: HTMLElement,
    property: "x" | "y",
    vars: FoodoraGsapTweenVars
  ): (value: number) => void;
  registerPlugin(...plugins: unknown[]): void;
  set(target: HTMLElement | HTMLElement[], vars: FoodoraGsapTweenVars): void;
  to(
    target: HTMLElement | HTMLElement[],
    vars: FoodoraGsapTweenVars
  ): void;
}

interface FoodoraObserverState {
  deltaX: number;
  deltaY: number;
  event: Event;
}

interface FoodoraObserverOptions {
  allowClicks: boolean;
  onChangeX?: (observer: FoodoraObserverState) => void;
  onChangeY?: (observer: FoodoraObserverState) => void;
  preventDefault: boolean;
  target: HTMLElement;
  tolerance: number;
  type: string;
}

interface FoodoraScrollTriggerOptions {
  end: string;
  onToggle: (trigger: { isActive: boolean }) => void;
  start: string;
  trigger: HTMLElement;
}

interface Window {
  gsap?: FoodoraGsap;
  Observer?: {
    create(options: FoodoraObserverOptions): { kill(): void };
  };
  ScrollTrigger?: {
    create(options: FoodoraScrollTriggerOptions): { kill(): void };
    refresh(): void;
  };
}

namespace FoodoraPanels {
  const AUTOPLAY_DELAY = 6500;

  function init(): void {
    const root = document.querySelector<HTMLElement>("[data-foodora-panels]");
    if (!root) return;

    const gsap = window.gsap;
    const observerPlugin = window.Observer;
    const scrollTriggerPlugin = window.ScrollTrigger;
    if (!gsap || !observerPlugin || !scrollTriggerPlugin) {
      console.error("Foodora panels could not start because GSAP or its plugins failed to load.");
      return;
    }

    gsap.registerPlugin(observerPlugin, scrollTriggerPlugin);

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-foodora-panel]"));
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-panel-dot]"));
    const previousButton = root.querySelector<HTMLButtonElement>("[data-panel-prev]");
    const nextButton = root.querySelector<HTMLButtonElement>("[data-panel-next]");
    const toggleButton = root.querySelector<HTMLButtonElement>("[data-panel-toggle]");
    const counter = root.querySelector<HTMLElement>("[data-panel-current]");
    const status = root.querySelector<HTMLElement>("[data-panel-status]");

    if (
      panels.length < 2 ||
      dots.length !== panels.length ||
      !previousButton ||
      !nextButton ||
      !toggleButton ||
      !counter ||
      !status
    ) {
      console.error("Foodora panels are missing required slides or controls.");
      return;
    }

    const images: HTMLImageElement[] = [];
    const copyByPanel: HTMLElement[][] = [];
    const headings: HTMLElement[] = [];

    for (const [index, panel] of panels.entries()) {
      const image = panel.querySelector<HTMLImageElement>(".foodora-panel__image");
      const heading = panel.querySelector<HTMLElement>(".foodora-panel__title");
      if (!image || !heading) {
        console.error(`Foodora panel ${index + 1} is missing its image or heading.`);
        return;
      }

      images.push(image);
      headings.push(heading);
      copyByPanel.push(Array.from(panel.querySelectorAll<HTMLElement>("[data-panel-copy]")));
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
    let autoplayTimer: number | null = null;
    let queuedIndex: number | null = null;

    const parallaxX = images.map((image) =>
      gsap.quickTo(image, "x", { duration: 0.65, ease: "power2.out" })
    );
    const parallaxY = images.map((image) =>
      gsap.quickTo(image, "y", { duration: 0.65, ease: "power2.out" })
    );

    gsap.set(panels, { autoAlpha: 1, xPercent: 100, zIndex: 1 });
    gsap.set(panels[0], { xPercent: 0, zIndex: 2 });
    panels.forEach((panel, index) => {
      panel.inert = index !== 0;
      panel.setAttribute("aria-hidden", String(index !== 0));
      gsap.set(images[index], { scale: 1.08, x: 0, y: 0 });
      gsap.set(copyByPanel[index], { autoAlpha: 0, y: 22 });
    });

    const setActivePanel = (index: number): void => {
      activeIndex = index;
      panels.forEach((panel, panelIndex) => {
        const isActive = panelIndex === index;
        panel.classList.toggle("is-active", isActive);
        panel.inert = !isActive;
        panel.setAttribute("aria-hidden", String(!isActive));
        panel.setAttribute(
          "aria-label",
          `${panelIndex + 1} of ${panels.length}: ${headings[panelIndex].textContent?.replace(/\s+/g, " ").trim() ?? ""}`
        );
      });
      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === index;
        dot.classList.toggle("is-active", isActive);
        if (isActive) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      counter.textContent = String(index + 1).padStart(2, "0");
      status.textContent = `Panel ${index + 1} of ${panels.length}: ${headings[index].textContent?.replace(/\s+/g, " ").trim() ?? ""}`;
    };

    const stopAutoplay = (): void => {
      if (autoplayTimer === null) return;
      window.clearTimeout(autoplayTimer);
      autoplayTimer = null;
    };

    const syncAutoplay = (): void => {
      stopAutoplay();
      if (
        prefersReducedMotion ||
        userPaused ||
        isHovering ||
        hasFocus ||
        !isVisible ||
        document.hidden ||
        isAnimating
      ) {
        return;
      }

      autoplayTimer = window.setTimeout(() => {
        autoplayTimer = null;
        showPanel((activeIndex + 1) % panels.length);
      }, AUTOPLAY_DELAY);
    };

    const transition = (direction: 1 | -1): void => {
      if (isAnimating) return;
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
      gsap.fromTo(
        copyByPanel[incomingIndex],
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          delay: prefersReducedMotion ? 0 : 0.22,
          duration: prefersReducedMotion ? 0.01 : 0.7,
          ease: "power3.out",
          stagger: prefersReducedMotion ? 0 : 0.08,
          y: 0,
        }
      );
      gsap.fromTo(
        incomingImage,
        { scale: 1.14 },
        {
          scale: 1.04,
          duration: prefersReducedMotion ? 0.01 : 1.3,
          ease: "power2.out",
        }
      );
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

    function showPanel(targetIndex: number): void {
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
        if (Math.abs(self.deltaX) <= Math.abs(self.deltaY)) return;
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

    const toggleIcon = toggleButton.querySelector<HTMLElement>("i");
    const updateToggleButton = (): void => {
      toggleButton.setAttribute(
        "aria-label",
        userPaused ? "Play featured panels" : "Pause featured panels"
      );
      if (toggleIcon) {
        toggleIcon.className = userPaused ? "bi bi-play-fill" : "bi bi-pause-fill";
      }
    };
    toggleButton.addEventListener("click", () => {
      userPaused = !userPaused;
      updateToggleButton();
      syncAutoplay();
    });

    root.addEventListener("keydown", (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("a, button, input, select, textarea")
      ) {
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        showPanel((activeIndex + 1) % panels.length);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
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
    root.addEventListener("focusout", (event: FocusEvent) => {
      const nextTarget = event.relatedTarget;
      if (nextTarget instanceof Node && root.contains(nextTarget)) return;
      hasFocus = false;
      syncAutoplay();
    });
    root.addEventListener("pointermove", (event: PointerEvent) => {
      if (prefersReducedMotion || event.pointerType === "touch") return;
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
  } else {
    init();
  }
}
