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

  const address = document.querySelector('[data-legal-address]');
  if (address) {
    const parts = Array.from(address.querySelectorAll('span'), el => el.textContent.trim());
    const pin = parts.pop();
    const line = [parts.filter(Boolean).join(', '), pin].filter(Boolean).join(' – ');
    if (line) address.textContent = 'Address: ' + line;
    else address.remove();
  }
  const section = document.querySelector('#research-papers');
  const records = document.getElementById('publication-shortcut-records');
  const titles = records ? records.content.querySelectorAll('span') : section?.querySelectorAll('.research-card h3');
  const available = titles ? Array.from(titles).some(t => t.textContent.trim()) : !!document.querySelector('[data-publication-shortcut]:not([hidden])');
  if (section || records || document.querySelector('[data-publication-shortcut]')) {
    document.querySelectorAll('[data-publication-shortcut]').forEach(link => {
      if (!available) link.remove();
      else link.hidden = false;
    });
    document.querySelectorAll('.nav-research-unavailable,.footer-research-unavailable').forEach(el => el.hidden = available);
    records?.remove();
  }
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('menuToggle');
  if (nav && toggle) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open') && nav.contains(document.activeElement)) toggle.focus({preventScroll:true});
    }, true);
  }
})();