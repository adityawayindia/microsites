/* The heading stays complete and readable without enhancement. */
(() => {
  const title = document.querySelector('#home .hero-title');
  const panel = document.querySelector('#home .hero-content');
  if (!title || !panel) return;

  const name = title.textContent.trim();
  const split = name.lastIndexOf(' ');
  if (split > 3) {
    const family = document.createElement('span');
    family.textContent = name.slice(split + 1);
    title.replaceChildren(name.slice(0, split) + ' ', family);
  }

  // Check rendered text at its normal width, independent of the expanded layout.
  function fitName() {
    panel.classList.remove('name-wrap');
    const line = parseFloat(getComputedStyle(title).lineHeight);
    if (title.getBoundingClientRect().height > line * 2.1) panel.classList.add('name-wrap');
  }
  fitName();
  document.fonts?.ready.then(fitName);
  let previousWidth = 0;
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === previousWidth) return;
    previousWidth = entry.contentRect.width;
    fitName();
  }).observe(panel);

  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  const scene = panel.querySelector('.air-scene');
  if (!scene) return;
  let frame;
  function reset() {
    cancelAnimationFrame(frame);
    scene.style.removeProperty('--lean-x');
    scene.style.removeProperty('--lean-y');
  }
  panel.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = panel.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      scene.style.setProperty('--lean-x', (-y * 12) + 'deg');
      scene.style.setProperty('--lean-y', (x * 15) + 'deg');
    });
  });
  panel.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
})();
