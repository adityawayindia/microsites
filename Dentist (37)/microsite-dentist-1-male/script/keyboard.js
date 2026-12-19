(() => {
  const menu = document.getElementById('mainNav');
  const toggle = document.getElementById('menuToggle');
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu?.classList.contains('open')) return;
    if (menu.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }, true);

  document.getElementById('gallery')?.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (!event.target.matches('.gallery-item[role="button"], .gallery-item img[role="button"]')) return;
    event.preventDefault();
    event.target.click();
  });
})();
