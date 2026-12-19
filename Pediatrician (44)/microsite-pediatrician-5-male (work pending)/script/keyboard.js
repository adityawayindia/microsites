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

  // Let the existing click handlers own opening, closing and form state.
  function manageFocus(id, selector) {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    let trigger;
    document.addEventListener('click', event => {
      const button = event.target.closest(selector);
      if (button) trigger = button;
    }, true);
    new MutationObserver(() => {
      if (dialog.getAttribute('aria-hidden') === 'false') {
        if (!dialog.contains(document.activeElement)) {
          document.getElementById(id + 'Close')?.focus({ preventScroll: true });
        }
      } else if (!document.getElementById('customPopup')) {
        trigger?.focus({ preventScroll: true });
      }
    }).observe(dialog, { attributes: true, attributeFilter: ['aria-hidden'] });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab' || event.defaultPrevented) return;
      const items = [...dialog.querySelectorAll('button, input, select, textarea, a[href], [tabindex="0"]')]
        .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
      const first = items[0], last = items[items.length - 1];
      if (first && event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });
  }
  manageFocus('galleryLightbox', '.gallery-item img');
  manageFocus('bookingModal', '.cta-btn');
})();
