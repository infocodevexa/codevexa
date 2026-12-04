(() => {
  const slider = document.querySelector('#beforeAfterRange');
  const visual = document.querySelector('#beforeAfterVisual');
  if (!slider || !visual) return;

  const update = () => {
    visual.style.setProperty('--compare-position', `${slider.value}%`);
    slider.setAttribute('aria-valuetext', `${slider.value} percent reveal`);
  };
  slider.addEventListener('input', update);
  update();
})();
