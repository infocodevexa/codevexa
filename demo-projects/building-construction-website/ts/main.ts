/* =========================================================
   Krishna Developers and Promoters — main.ts
   Interactive behaviour & animations (compiled to js/main.js)
   ========================================================= */

type Nullable<T> = T | null;

const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document): Nullable<T> =>
  ctx.querySelector<T>(sel);

const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document): T[] =>
  Array.from(ctx.querySelectorAll<T>(sel));

/* ---------------------------------------------------------
   1. Sticky header + scroll progress + back to top
   --------------------------------------------------------- */
function initScrollUI(): void {
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  const backToTop = $('#backToTop');

  const onScroll = (): void => {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (progress) progress.style.width = `${docHeight > 0 ? (y / docHeight) * 100 : 0}%`;
    if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   2. Reveal on scroll
   --------------------------------------------------------- */
function initReveal(): void {
  const items = $$<HTMLElement>('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay ?? 0);
        window.setTimeout(() => el.classList.add('is-visible'), delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   3. Active navigation link
   --------------------------------------------------------- */
function initActiveNav(): void {
  const links = $$<HTMLAnchorElement>('.nav-links .nav-link');
  const sections = links
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector<HTMLElement>(id) : null;
    })
    .filter((el): el is HTMLElement => Boolean(el));

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) =>
          link.classList.toggle('active', link.getAttribute('href') === id)
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   4. Animated counters
   --------------------------------------------------------- */
function initCounters(): void {
  const counters = $$<HTMLElement>('.counter');
  if (!counters.length) return;

  const format = (value: number): string =>
    value < 10 ? `0${value}` : String(value);

  const animate = (el: HTMLElement): void => {
    const target = Number(el.dataset.count ?? 0);
    const duration = 1600;
    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = format(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = format(target);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------------------------------------------------------
   5. Process timeline activation
   --------------------------------------------------------- */
function initTimeline(): void {
  const timeline = $('#timeline');
  if (!timeline) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          timeline.classList.add('is-active');
          observer.unobserve(timeline);
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(timeline);
}

/* ---------------------------------------------------------
   6. Project filtering
   --------------------------------------------------------- */
function initProjectFilter(): void {
  const buttons = $$<HTMLButtonElement>('.filter-btn');
  const items = $$<HTMLElement>('.project-item');
  if (!buttons.length || !items.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter ?? 'all';

      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
        if (match) {
          item.classList.remove('is-visible');
          requestAnimationFrame(() => item.classList.add('is-visible'));
        }
      });
    });
  });
}

/* ---------------------------------------------------------
   7. Project detail modal
   --------------------------------------------------------- */
function initProjectModal(): void {
  const cards = $$<HTMLElement>('.project-card');
  const modalEl = $('#projectModal');
  if (!cards.length || !modalEl || typeof bootstrap === 'undefined') return;

  const modal = new bootstrap.Modal(modalEl);
  const image = $('#projectModalImage') as HTMLImageElement | null;
  const title = $('#projectModalTitle');
  const category = $('#projectModalCategory');
  const location = $('#projectModalLocation');
  const description = $('#projectModalDescription');

  cards.forEach((card) => {
    const open = (): void => {
      if (image) {
        image.src = card.dataset.image ?? '';
        image.alt = card.dataset.title ?? 'Project image';
      }
      if (title) title.textContent = card.dataset.title ?? '';
      if (category) category.textContent = card.dataset.categoryLabel ?? '';
      if (location) location.textContent = card.dataset.location ?? '';
      if (description) description.textContent = card.dataset.description ?? '';
      modal.show();
    };

    card.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      // Avoid double-firing when the inner button is clicked
      if (target.closest('[data-project-open]')) event.preventDefault();
      open();
    });
  });
}

/* ---------------------------------------------------------
   8. Gallery lightbox
   --------------------------------------------------------- */
function initLightbox(): void {
  const items = $$<HTMLElement>('.gallery-item');
  const lightbox = $('#lightbox');
  const image = $('#lightboxImage') as HTMLImageElement | null;
  const caption = $('#lightboxCaption');
  if (!items.length || !lightbox || !image) return;

  let current = 0;

  const render = (index: number): void => {
    current = (index + items.length) % items.length;
    const item = items[current];
    const img = item.querySelector('img');
    if (!img) return;
    image.src = img.src;
    image.alt = img.alt;
    if (caption) caption.textContent = item.querySelector('figcaption span')?.textContent ?? '';
  };

  const open = (index: number): void => {
    render(index);
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const close = (): void => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      lightbox.hidden = true;
    }, 320);
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => open(index));
  });

  $('#lightboxClose')?.addEventListener('click', close);
  $('#lightboxPrev')?.addEventListener('click', () => render(current - 1));
  $('#lightboxNext')?.addEventListener('click', () => render(current + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowRight') render(current + 1);
    if (event.key === 'ArrowLeft') render(current - 1);
  });
}

/* ---------------------------------------------------------
   9. Testimonial slider
   --------------------------------------------------------- */
function initTestimonialSlider(): void {
  const track = $('#testimonialTrack');
  const prev = $('#testimonialPrev');
  const next = $('#testimonialNext');
  const dotsWrap = $('#testimonialDots');
  if (!track) return;

  const cards = $$<HTMLElement>('.testimonial-card', track);
  if (!cards.length) return;

  const step = (): number => {
    const card = cards[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || '24') || 24;
    return card.offsetWidth + gap;
  };

  const pageCount = (): number => {
    const perView = Math.max(1, Math.round(track.clientWidth / step()));
    return Math.max(1, cards.length - perView + 1);
  };

  const buildDots = (): void => {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = pageCount();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => {
        track.scrollTo({ left: i * step(), behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    }
  };

  const sync = (): void => {
    const index = Math.round(track.scrollLeft / step());
    $$<HTMLButtonElement>('.slider-dot', dotsWrap ?? document).forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
    if (prev) prev.toggleAttribute('disabled', track.scrollLeft <= 4);
    if (next) {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      next.toggleAttribute('disabled', atEnd);
    }
  };

  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });

  buildDots();
  sync();

  window.addEventListener('resize', () => {
    buildDots();
    sync();
  });
}

/* ---------------------------------------------------------
   10. Contact form validation
   --------------------------------------------------------- */
function initContactForm(): void {
  const form = $('#contactForm') as HTMLFormElement | null;
  if (!form) return;

  const success = $('#formSuccess');
  const submitBtn = $('#submitBtn') as HTMLButtonElement | null;

  const validateField = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    let valid = field.checkValidity();

    if (field.type === 'tel' && valid) {
      const digits = field.value.replace(/\D/g, '');
      valid = digits.length >= 7;
    }
    if (field.id === 'fullName' && valid) {
      valid = field.value.trim().length >= 2;
    }

    field.classList.toggle('is-invalid', !valid);
    return valid;
  };

  const fields = $$<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    'input, select, textarea',
    form
  );

  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const results = fields.map((field) => validateField(field));
    const allValid = results.every(Boolean);

    if (!allValid) {
      const firstInvalid = form.querySelector<HTMLElement>('.is-invalid');
      firstInvalid?.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending… <i class="bi bi-arrow-repeat"></i>';
    }

    window.setTimeout(() => {
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
      fields.forEach((field) => field.classList.remove('is-invalid'));

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Request a Consultation <i class="bi bi-arrow-right"></i>';
      }
    }, 900);
  });
}

/* ---------------------------------------------------------
   11. Mobile menu: close after choosing a link
   --------------------------------------------------------- */
function initMobileMenu(): void {
  const collapseEl = $('#mainNav');
  if (!collapseEl || typeof bootstrap === 'undefined') return;

  const instance = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

  collapseEl.addEventListener('show.bs.collapse', () => {
    document.body.classList.add('mobile-menu-open');
  });
  collapseEl.addEventListener('hide.bs.collapse', () => {
    document.body.classList.remove('mobile-menu-open');
  });
  collapseEl.addEventListener('click', (event) => {
    if (event.target === collapseEl) instance.hide();
  });

  $$<HTMLAnchorElement>('a', collapseEl).forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && collapseEl.classList.contains('show')) {
        instance.hide();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && window.innerWidth < 992 && collapseEl.classList.contains('show')) {
      instance.hide();
    }
  });
}

/* ---------------------------------------------------------
   12. Footer year
   --------------------------------------------------------- */
function initYear(): void {
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ---------------------------------------------------------
   13. Image fallback (keeps layout intact if a photo fails)
   --------------------------------------------------------- */
function initImageFallback(): void {
  $$<HTMLImageElement>('img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.background =
        'linear-gradient(135deg, #F1EFE8 0%, #E6E3DA 50%, #F7F6F2 100%)';
      img.style.objectFit = 'cover';
      img.removeAttribute('src');
    });
  });
}

/* ---------------------------------------------------------
   Boot
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollUI();
  initReveal();
  initActiveNav();
  initCounters();
  initTimeline();
  initProjectFilter();
  initProjectModal();
  initLightbox();
  initTestimonialSlider();
  initContactForm();
  initMobileMenu();
  initYear();
  initImageFallback();
});
