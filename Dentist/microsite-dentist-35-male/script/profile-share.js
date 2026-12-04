(() => {
  const rail = document.querySelector('[data-side-rail]');
  if (!rail) return;
  const share = rail.querySelector('[data-profile-share]');
  const call = rail.querySelector('[data-profile-call]');
  const whatsapp = rail.querySelector('[data-profile-whatsapp]');
  const copy = rail.querySelector('[data-profile-copy]');
  const input = copy.querySelector('input');
  const status = rail.querySelector('[data-profile-share-status]');

  function setContact(link, href, label) {
    if (!link) return; // The template may already have rendered a disabled span.
    if (href) {
      link.setAttribute('href', href);
      return;
    }
    link.removeAttribute('href');
    link.removeAttribute('data-ga-event');
    link.setAttribute('role', 'link');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('aria-label', label + ' not enabled');
    link.tabIndex = 0;
    (link.querySelector('[data-disabled-label]') || link.querySelector('.share-label')).textContent = 'Not Enabled';
  }

  // Template inputs are separate so a missing country code cannot yield a plausible dial link.
  let phone = document.querySelector('[data-contact-phone]')?.getAttribute('href') || '';
  if (call && call.hasAttribute('data-call-code')) {
    const { callCode, callPhone } = call.dataset;
    phone = /^[1-9]\d{0,2}$/.test(callCode) && /^\d+$/.test(callPhone)
      ? 'tel:+' + callCode + callPhone : '';
  }
  setContact(call, /^tel:\+[1-9]\d{5,14}$/.test(phone) ? phone : '', 'Call');
  const chat = whatsapp?.getAttribute('href') || '';
  setContact(whatsapp, /^https:\/\/wa\.me\/91\d{10}$/.test(chat) ? chat : '', 'WhatsApp');

  function publicUrl(raw) {
    if (!raw || /[{}]|%7[bd]/i.test(raw)) return '';
    try {
      const url = new URL(raw);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return '';
      if (url.hostname === 'digidr.app' && url.pathname === '/') return '';
      url.search = '';
      url.hash = '';
      return url.href;
    } catch { return ''; }
  }
  const configuredUrl = share.dataset.profileUrl;
  const url = configuredUrl ? publicUrl(configuredUrl) :
    publicUrl(document.querySelector('link[rel="canonical"]')?.href) || publicUrl(location.href);
  const title = document.querySelector('.brand-name')?.textContent.trim() || document.title;
  let sharing = false;
  let copiedTimer;
  input.addEventListener('blur', () => { copy.hidden = true; });
  input.addEventListener('keydown', e => { if (e.key === 'Escape') share.focus(); });
  share.addEventListener('click', async () => {
    if (sharing) return;
    copy.hidden = true;
    status.textContent = '';
    if (!url) { status.textContent = 'A public profile link is not configured yet.'; return; }
    sharing = true;
    try {
      const data = { title, url };
      try {
        if (window.isSecureContext && typeof navigator.share === 'function' &&
            (!navigator.canShare || navigator.canShare(data))) {
          await navigator.share(data);
          return;
        }
      } catch (error) { if (error.name === 'AbortError') return; }
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Profile link copied.';
        share.classList.add('is-copied');
        clearTimeout(copiedTimer);
        copiedTimer = setTimeout(() => {
          share.classList.remove('is-copied');
          if (status.textContent === 'Profile link copied.') status.textContent = '';
        }, 2000);
      } catch {
        input.value = url;
        copy.hidden = false;
        input.focus();
        input.select();
        status.textContent = 'Select and copy the profile link.';
      }
    } finally { sharing = false; }
  });
})();
