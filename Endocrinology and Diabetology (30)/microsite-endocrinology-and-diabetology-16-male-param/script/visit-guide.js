document.querySelectorAll('.visit-guide').forEach(guide => {
  const steps = guide.querySelectorAll('[data-guide-step]');
  for (const button of steps) {
    button.addEventListener('click', () => {
      guide.dataset.scene = button.dataset.guideStep;
      for (const step of steps) step.setAttribute('aria-pressed', String(step === button));
    });
  }
});