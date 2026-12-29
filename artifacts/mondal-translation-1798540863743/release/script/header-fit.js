/* Keep full navigation while the actual header content fits its available width. */
(() => {
  const bar = document.querySelector('.navbar');
  const nav = bar?.querySelector('#mainNav');
  const brand = bar?.querySelector('.brand');
  const toggle = bar?.querySelector('#menuToggle');
  const booking = bar?.querySelector('#openBookingBtn');
  if (!bar || !nav || !brand || !toggle) return;
  let frame = 0;
  const intrinsicWidth = element => {
    const original = element.getAttribute('style');
    element.style.cssText += ';position:absolute!important;visibility:hidden!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;width:max-content!important;max-width:none!important;min-width:0!important;left:0!important;right:auto!important;top:0!important;margin:0!important;padding-block:0!important;overflow:visible!important;';
    if (element === nav) element.style.setProperty('padding', '0', 'important');
    const width = element.getBoundingClientRect().width;
    if (original === null) element.removeAttribute('style');
    else element.setAttribute('style', original);
    return width;
  };
  function update() {
    frame = 0;
    const style = getComputedStyle(bar);
    const available = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const gap = parseFloat(style.columnGap) || 18;
    const hasBooking = booking && !booking.hidden && getComputedStyle(booking).display !== 'none';
    const languageWidth = bar.querySelector('.read-dropdown:not([hidden])')?.getBoundingClientRect().width || 0;
    const required = intrinsicWidth(brand) + intrinsicWidth(nav) + (hasBooking ? intrinsicWidth(booking) : 0) + gap * 2 + 24
      + (languageWidth ? languageWidth + gap : 0);
    const wide = innerWidth > 480 && available >= required;
    bar.classList.add('nav-fit-ready');
    bar.classList.toggle('nav-fit-wide', wide);
    bar.classList.toggle('nav-fit-compact', !wide);
    if (wide) {
      const menuHadFocus = document.activeElement === toggle;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      if (menuHadFocus) nav.querySelector('a')?.focus();
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  let lastWidth = -1;
  const resize = new ResizeObserver(entries => { const width = entries[0].contentRect.width; if (Math.abs(width - lastWidth) > .5) { lastWidth = width; schedule(); } });
  resize.observe(bar);
  // The picker changes width when the backend publishes options or the visitor switches language.
  const picker = document.getElementById('siteLanguage')?.closest('.language-picker');
  if (picker) new ResizeObserver(schedule).observe(picker);
  const changes = new MutationObserver(schedule);
  changes.observe(nav, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  changes.observe(brand, { childList: true, subtree: true, characterData: true });
  if (booking) changes.observe(booking, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener('loadingdone', schedule);
  update();
})();
