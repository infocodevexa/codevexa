/* =========================================================
   Krishna Developers and Promoters — main.js
   Compiled output of ts/main.ts (target: ES2019, no modules)
   Edit ts/main.ts and re-compile with:  npx tsc
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };

  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  /* ---------------------------------------------------------
     1. Sticky header + scroll progress + back to top
     --------------------------------------------------------- */
  function initScrollUI() {
    var header = $('#siteHeader');
    var progress = $('#scrollProgress');
    var backToTop = $('#backToTop');

    var onScroll = function () {
      var y = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) header.classList.toggle('is-scrolled', y > 20);
      if (progress) progress.style.width = (docHeight > 0 ? (y / docHeight) * 100 : 0) + '%';
      if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------------------------------------------------------
     2. Reveal on scroll
     --------------------------------------------------------- */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Number(el.dataset.revealDelay || 0);
          window.setTimeout(function () { el.classList.add('is-visible'); }, delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------
     3. Active navigation link
     --------------------------------------------------------- */
  function initActiveNav() {
    var links = $$('.nav-links .nav-link');
    var sections = links
      .map(function (link) {
        var id = link.getAttribute('href');
        return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = '#' + entry.target.id;
          links.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------------------------------------------------------
     4. Animated counters
     --------------------------------------------------------- */
  function initCounters() {
    var counters = $$('.counter');
    if (!counters.length) return;

    var format = function (value) { return value < 10 ? '0' + value : String(value); };

    var animate = function (el) {
      var target = Number(el.dataset.count || 0);
      var duration = 1600;
      var start = performance.now();

      var tick = function (now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = format(target);
      };

      requestAnimationFrame(tick);
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) { observer.observe(counter); });
  }

  /* ---------------------------------------------------------
     5. Process timeline activation
     --------------------------------------------------------- */
  function initTimeline() {
    var timeline = $('#timeline');
    if (!timeline || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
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
  function initProjectFilter() {
    var buttons = $$('.filter-btn');
    var items = $$('.project-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.dataset.filter || 'all';

        buttons.forEach(function (btn) {
          var isActive = btn === button;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        items.forEach(function (item) {
          var match = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !match);
          if (match) {
            item.classList.remove('is-visible');
            requestAnimationFrame(function () { item.classList.add('is-visible'); });
          }
        });
      });
    });
  }

  /* ---------------------------------------------------------
     7. Project detail modal
     --------------------------------------------------------- */
  function initProjectModal() {
    var cards = $$('.project-card');
    var modalEl = $('#projectModal');
    if (!cards.length || !modalEl || typeof bootstrap === 'undefined') return;

    var modal = new bootstrap.Modal(modalEl);
    var image = $('#projectModalImage');
    var title = $('#projectModalTitle');
    var category = $('#projectModalCategory');
    var location = $('#projectModalLocation');
    var description = $('#projectModalDescription');

    cards.forEach(function (card) {
      var open = function () {
        if (image) {
          image.src = card.dataset.image || '';
          image.alt = card.dataset.title || 'Project image';
        }
        if (title) title.textContent = card.dataset.title || '';
        if (category) category.textContent = card.dataset.categoryLabel || '';
        if (location) location.textContent = card.dataset.location || '';
        if (description) description.textContent = card.dataset.description || '';
        modal.show();
      };

      card.addEventListener('click', function (event) {
        var target = event.target;
        if (target.closest && target.closest('[data-project-open]')) event.preventDefault();
        open();
      });
    });
  }

  /* ---------------------------------------------------------
     8. Gallery lightbox
     --------------------------------------------------------- */
  function initLightbox() {
    var items = $$('.gallery-item');
    var lightbox = $('#lightbox');
    var image = $('#lightboxImage');
    var caption = $('#lightboxCaption');
    if (!items.length || !lightbox || !image) return;

    var current = 0;

    var render = function (index) {
      current = (index + items.length) % items.length;
      var item = items[current];
      var img = item.querySelector('img');
      if (!img) return;
      image.src = img.src;
      image.alt = img.alt;
      var label = item.querySelector('figcaption span');
      if (caption) caption.textContent = label ? label.textContent : '';
    };

    var open = function (index) {
      render(index);
      lightbox.hidden = false;
      requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
      document.body.style.overflow = 'hidden';
    };

    var close = function () {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(function () { lightbox.hidden = true; }, 320);
    };

    items.forEach(function (item, index) {
      item.addEventListener('click', function () { open(index); });
    });

    var closeBtn = $('#lightboxClose');
    var prevBtn = $('#lightboxPrev');
    var nextBtn = $('#lightboxNext');

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { render(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { render(current + 1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') render(current + 1);
      if (event.key === 'ArrowLeft') render(current - 1);
    });
  }

  /* ---------------------------------------------------------
     9. Testimonial slider
     --------------------------------------------------------- */
  function initTestimonialSlider() {
    var track = $('#testimonialTrack');
    var prev = $('#testimonialPrev');
    var next = $('#testimonialNext');
    var dotsWrap = $('#testimonialDots');
    if (!track) return;

    var cards = $$('.testimonial-card', track);
    if (!cards.length) return;

    var step = function () {
      var card = cards[0];
      var gap = parseFloat(getComputedStyle(track).columnGap || '24') || 24;
      return card.offsetWidth + gap;
    };

    var pageCount = function () {
      var perView = Math.max(1, Math.round(track.clientWidth / step()));
      return Math.max(1, cards.length - perView + 1);
    };

    var buildDots = function () {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      var count = pageCount();
      for (var i = 0; i < count; i += 1) {
        (function (index) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'slider-dot';
          dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1));
          dot.addEventListener('click', function () {
            track.scrollTo({ left: index * step(), behavior: 'smooth' });
          });
          dotsWrap.appendChild(dot);
        })(i);
      }
    };

    var sync = function () {
      var index = Math.round(track.scrollLeft / step());
      $$('.slider-dot', dotsWrap || document).forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
      if (prev) prev.toggleAttribute('disabled', track.scrollLeft <= 4);
      if (next) {
        var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        next.toggleAttribute('disabled', atEnd);
      }
    };

    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('scroll', sync, { passive: true });

    buildDots();
    sync();

    window.addEventListener('resize', function () {
      buildDots();
      sync();
    });
  }

  /* ---------------------------------------------------------
     10. Contact form validation
     --------------------------------------------------------- */
  function initContactForm() {
    var form = $('#contactForm');
    if (!form) return;

    var success = $('#formSuccess');
    var submitBtn = $('#submitBtn');

    var validateField = function (field) {
      var valid = field.checkValidity();

      if (field.type === 'tel' && valid) {
        var digits = field.value.replace(/\D/g, '');
        valid = digits.length >= 7;
      }
      if (field.id === 'fullName' && valid) {
        valid = field.value.trim().length >= 2;
      }

      field.classList.toggle('is-invalid', !valid);
      return valid;
    };

    var fields = $$('input, select, textarea', form);

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) validateField(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var allValid = fields.map(function (field) { return validateField(field); }).every(Boolean);

      if (!allValid) {
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending… <i class="bi bi-arrow-repeat"></i>';
      }

      window.setTimeout(function () {
        if (success) {
          success.hidden = false;
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        form.reset();
        fields.forEach(function (field) { field.classList.remove('is-invalid'); });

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
  function initMobileMenu() {
    var collapseEl = $('#mainNav');
    if (!collapseEl || typeof bootstrap === 'undefined') return;

    var instance = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

    collapseEl.addEventListener('show.bs.collapse', function () {
      document.body.classList.add('mobile-menu-open');
    });
    collapseEl.addEventListener('hide.bs.collapse', function () {
      document.body.classList.remove('mobile-menu-open');
    });
    collapseEl.addEventListener('click', function (event) {
      if (event.target === collapseEl) instance.hide();
    });

    $$('a', collapseEl).forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 992 && collapseEl.classList.contains('show')) {
          instance.hide();
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && window.innerWidth < 992 && collapseEl.classList.contains('show')) {
        instance.hide();
      }
    });
  }

  /* ---------------------------------------------------------
     12. Footer year
     --------------------------------------------------------- */
  function initYear() {
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------------------------------------------------------
     13. Image fallback
     --------------------------------------------------------- */
  function initImageFallback() {
    $$('img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.style.background = 'linear-gradient(135deg, #F1EFE8 0%, #E6E3DA 50%, #F7F6F2 100%)';
        img.style.objectFit = 'cover';
        img.removeAttribute('src');
      });
    });
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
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
})();
