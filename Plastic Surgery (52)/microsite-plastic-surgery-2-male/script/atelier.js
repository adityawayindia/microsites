(() => {
  // JSON-LD is raw text. The same profile URL in the avatar is already HTML-decoded.
  const schema = document.querySelector('script[type="application/ld+json"]');
  const profile = document.querySelector('.site-header .avatar img')?.getAttribute('src');
  if (schema && profile && /&(?:#(?:x[\da-f]+|\d+)|amp);/i.test(schema.textContent)) {
    try {
      const doctor = JSON.parse(schema.textContent);
      if (doctor['@type'] === 'Physician' && doctor.image !== profile) {
        doctor.image = profile;
        schema.textContent = JSON.stringify(doctor, null, 2).replace(/</g, '\\u003c');
      }
    } catch {
      // A malformed metadata block must not prevent navigation and contact setup.
    }
  }

  // A partial profile should never publish an incomplete dial link or dangling separators.
  const card = document.querySelector('.legal-contact-card[data-practice-contact]');
  if (card) {
    const name = card.querySelector('strong');
    if (!name.textContent.trim()) name.closest('p').remove();
    const phone = card.querySelector('a[href^="tel:"]');
    if (phone && !/^\+\d+-\d+$/.test(phone.textContent.trim())) phone.closest('p').remove();
    const email = card.querySelector('a[href^="mailto:"]');
    if (email && !email.textContent.trim()) email.closest('p').remove();
    const address = card.querySelector('[data-legal-address]');
    const parts = Array.from(address.children, item => item.textContent.trim());
    const pin = parts.pop();
    const line = [parts.filter(Boolean).join(', '), pin].filter(Boolean).join(' - ');
    if (line) address.textContent = 'Address: ' + line;
    else address.remove();
    if (!card.textContent.trim()) card.textContent = 'NA';
  }

  const stage = document.querySelector('.studio');
  const portrait = stage?.querySelector('.likeness');
  if (!portrait) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  stage.addEventListener('pointermove', event => {
    if (!fine.matches) return;
    const rect = stage.getBoundingClientRect();
    portrait.style.setProperty('--drift-x', ((event.clientX - rect.left) / rect.width - .5) * 18 + 'px');
    portrait.style.setProperty('--drift-y', ((event.clientY - rect.top) / rect.height - .5) * 14 + 'px');
  });
  stage.addEventListener('pointerleave', () => {
    portrait.style.removeProperty('--drift-x');
    portrait.style.removeProperty('--drift-y');
  });
})();
