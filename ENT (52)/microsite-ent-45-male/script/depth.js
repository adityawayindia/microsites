(() => {
  const frame = document.querySelector('.hero-visual');
  if (!frame) return;
  const allowed = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
  frame.addEventListener('pointermove', e => {
    if (!allowed.matches) return;
    const r = frame.getBoundingClientRect();
    frame.style.setProperty('--tilt', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
    frame.style.setProperty('--rise', (.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
  });
  frame.addEventListener('pointerleave', () => {
    frame.style.removeProperty('--tilt');
    frame.style.removeProperty('--rise');
  });
})();
