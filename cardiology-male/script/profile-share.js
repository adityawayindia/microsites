/* Native sharing, with testing-norma's copy-link fallback; no custom menu. */
(() => {
  const buttons = document.querySelectorAll('[data-profile-share]');
  if (!buttons.length) return;
  // Never send file:, data:, unresolved template fields or credentials to Web Share.
  function publicUrl(raw) {
    if (!raw || /[{}]/.test(raw)) return null;
    try {
      const url = new URL(raw);
      return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.href : null;
    } catch (_) { return null; }
  }
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  const title = document.querySelector('.hero-identity h1')?.textContent.trim() || document.title;
  let sharing = false;
  const phone = document.querySelector('[data-contact-phone]')?.getAttribute('href');
  document.querySelectorAll('[data-profile-call]').forEach(call => {
    if (/^tel:\+?\d{6,15}$/.test(phone || '')) call.href = phone;
    else {
      call.setAttribute('aria-disabled', 'true');
      call.setAttribute('aria-label', 'Call not enabled');
      call.setAttribute('role', 'link');
      call.tabIndex = 0;
      call.removeAttribute('data-ga-event');
      const tooltip = call.querySelector('[data-disabled-label]');
      if (tooltip) tooltip.textContent = tooltip.dataset.disabledLabel;
    }
  });
  buttons.forEach(button => {
  const url = publicUrl(button.dataset.profileUrl) || publicUrl(canonical) || publicUrl(location.href.split(/[?#]/)[0]);
  const scope = button.closest('[data-share-scope]');
  const manualCopy = scope.querySelector('[data-profile-copy]');
  const input = manualCopy.querySelector('input');
  const status = scope.querySelector('[data-profile-share-status]');
  let resetTimer;
  function resetFeedback() {
    clearTimeout(resetTimer);
    button.classList.remove('is-copied');
    status.textContent = '';
  }
  function showFeedback(message, duration = 4000) {
    status.textContent = message;
    resetTimer = setTimeout(resetFeedback, duration);
  }
  function closeManualCopy() {
    manualCopy.hidden = true;
    status.textContent = '';
  }
  input.addEventListener('blur', closeManualCopy);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeManualCopy();
      button.focus();
    }
  });
  button.addEventListener('click', async () => {
    if (sharing) return;
    resetFeedback();
    manualCopy.hidden = true;
    if (!url) {
      showFeedback('A public profile link is not configured yet.');
      return;
    }
    const data = { title, url };
    let canShare = typeof navigator.share === 'function' && window.isSecureContext;
    try { if (canShare && typeof navigator.canShare === 'function') canShare = navigator.canShare(data); }
    catch (_) { canShare = false; }
    if (canShare) {
      sharing = true;
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      } finally { sharing = false; }
    }
    sharing = true;
    try {
      await navigator.clipboard.writeText(url);
      button.classList.add('is-copied');
      showFeedback('Profile link copied.', 2000);
    } catch (_) {
      input.value = url;
      manualCopy.hidden = false;
      status.textContent = 'Select and copy the profile link.';
      input.focus();
      input.select();
    } finally { sharing = false; }
  });
  });
})();
