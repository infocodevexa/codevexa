(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const startedAt = performance.now();
  let loader;
  let finished = false;
  let loadSeen = document.readyState === 'complete';
  let minimumTimer;
  let maximumTimer;

  root.classList.add('page-loading');

  const removeLoader = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(minimumTimer);
    window.clearTimeout(maximumTimer);

    if (loader) {
      loader.classList.add('is-exiting');
      window.setTimeout(() => loader.remove(), reducedMotion.matches ? 20 : 520);
    }

    root.classList.remove('page-loading');
    root.classList.add('page-ready');
    if (document.body) document.body.removeAttribute('aria-busy');
  };

  const tryFinish = () => {
    if (!loadSeen) return;
    const minimumDuration = reducedMotion.matches ? 120 : 650;
    const remaining = minimumDuration - (performance.now() - startedAt);
    if (remaining <= 0) {
      removeLoader();
    } else {
      minimumTimer = window.setTimeout(removeLoader, remaining);
    }
  };

  const initialize = () => {
    if (!document.body) {
      removeLoader();
      return;
    }

    loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.setAttribute('aria-label', 'Loading Krishna Developers and Promoters');
    loader.innerHTML = '<div class="loader-scene" aria-hidden="true"><div class="loader-cube"><span class="loader-face loader-front"><svg viewBox="0 0 48 48" fill="none"><path d="M7 22 24 8l17 14M12 20v20h24V20M20 40V28h8v12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="loader-face loader-back"></span><span class="loader-face loader-right"></span><span class="loader-face loader-left"></span><span class="loader-face loader-top"></span><span class="loader-face loader-bottom"></span></div></div><p class="loader-brand">Krishna Developers and Promoters</p><div class="loader-progress" aria-hidden="true"><span></span></div><span class="loader-caption" aria-hidden="true">Building your experience</span>';
    document.body.prepend(loader);

    document.body.setAttribute('aria-busy', 'true');
    maximumTimer = window.setTimeout(removeLoader, reducedMotion.matches ? 900 : 2200);

    if (loadSeen) tryFinish();
    else window.addEventListener('load', () => {
      loadSeen = true;
      tryFinish();
    }, { once: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
