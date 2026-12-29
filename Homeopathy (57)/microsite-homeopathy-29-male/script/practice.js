/* The profile and actions are fully usable without this enhancement. */
(() => {
  const panel = document.querySelector('#home .hero-content');
  if (!panel) return;
  const name = panel.querySelector('h1');
  const text = name.textContent.trim();
  const last = text.lastIndexOf(' ');
  if (last > 3) {
    const span = document.createElement('span');
    span.textContent = text.slice(last + 1);
    name.replaceChildren(text.slice(0, last) + ' ', span);
  }
  const art = panel.querySelector('.glass-art');
  const active = matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
  let frame;
  function reset() {
    cancelAnimationFrame(frame);
    art.style.removeProperty('--pitch');
    art.style.removeProperty('--yaw');
  }
  panel.addEventListener('pointermove', event => {
    if (!active.matches || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = panel.getBoundingClientRect();
      art.style.setProperty('--pitch', (0.5 - (event.clientY - rect.top) / rect.height) * 24 + 'deg');
      art.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - 0.5) * 32 + 'deg');
    });
  });
  panel.addEventListener('pointerleave', reset);
  active.addEventListener('change', reset);
})();