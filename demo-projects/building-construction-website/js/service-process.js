(() => {
  const section = document.querySelector('#service-process');
  const steps = Array.from(document.querySelectorAll('.service-process-step'));
  const status = document.querySelector('#serviceProcessStatus');
  const progress = document.querySelector('.service-process-progress');
  const progressFill = document.querySelector('#serviceProcessProgress');
  const toggle = document.querySelector('#serviceProcessToggle');
  if (!section || !steps.length || !status || !progress || !progressFill || !toggle) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let timer = 0;
  let inView = false;
  let paused = false;

  const setActiveStep = (index) => {
    activeIndex = (index + steps.length) % steps.length;
    steps.forEach((step, stepIndex) => {
      const active = stepIndex === activeIndex;
      step.classList.toggle('is-active', active);
      if (active) {
        step.setAttribute('aria-current', 'step');
      } else {
        step.removeAttribute('aria-current');
      }
    });

    const currentStep = steps[activeIndex].querySelector('h3').textContent.trim();
    status.textContent = `Stage ${activeIndex + 1} of ${steps.length} · ${currentStep}`;
    progress.setAttribute('aria-valuenow', String(activeIndex + 1));
    progress.setAttribute('aria-valuetext', `Stage ${activeIndex + 1} of ${steps.length}: ${currentStep}`);
    progressFill.style.width = `${((activeIndex + 1) / steps.length) * 100}%`;
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  const start = () => {
    if (timer || paused || !inView || document.hidden || reducedMotion.matches) return;
    timer = window.setInterval(() => setActiveStep(activeIndex + 1), 2000);
  };

  const updateToggle = () => {
    toggle.hidden = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.innerHTML = paused
      ? '<i class="bi bi-play-fill" aria-hidden="true"></i><span>Resume timeline</span>'
      : '<i class="bi bi-pause-fill" aria-hidden="true"></i><span>Pause timeline</span>';
  };

  toggle.addEventListener('click', () => {
    paused = !paused;
    updateToggle();
    if (paused) stop();
    else start();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stop();
    else start();
    updateToggle();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) start();
      else stop();
    }, { threshold: 0.15 });
    observer.observe(section);
  } else {
    inView = true;
    start();
  }

  setActiveStep(0);
  updateToggle();
})();
