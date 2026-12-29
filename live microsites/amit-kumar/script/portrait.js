(() => {
  const hero = document.querySelector('#home .ak-stage');
  if (!hero) return;
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  function pose(x, y) {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      hero.style.setProperty('--turn', x * 3 + 'deg');
      hero.style.setProperty('--tilt', -y * 2.5 + 'deg');
      hero.style.setProperty('--glint', 50 + x * 48 + '%');
      hero.style.setProperty('--shift-x', x * 8 + 'px');
      hero.style.setProperty('--shift-y', y * 7 + 'px');
    });
  }
  hero.addEventListener('pointermove', e => {
    if (!enabled.matches || e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    pose(2 * (e.clientX - r.left) / r.width - 1, 2 * (e.clientY - r.top) / r.height - 1);
  }, {passive: true});
  hero.addEventListener('pointerleave', () => pose(0, 0));
  enabled.addEventListener('change', () => pose(0, 0));
})();
