(function syncPracticeContacts() {
  function validProfilePhone(link) {
    const {localCode, localPhone} = link.dataset;
    return /^[1-9]\d{0,2}$/.test(localCode) && /^\d+$/.test(localPhone) &&
      /[1-9]/.test(localPhone) && /^\d{6,15}$/.test(localCode + localPhone);
  }

  const details = document.querySelector('[data-legal-credentials]');
  if (details) {
    const { awards, education, mci, council } = details.dataset;
    const registration = profileValue(mci);
    const parts = [profileValue(awards), profileValue(education)];
    if (registration) parts.push('Registration No. ' + registration, profileValue(council));
    const text = parts.filter(Boolean).join(', ');
    details.textContent = text ? ', ' + text : '';
  }

  const address = document.querySelector('[data-legal-address]');
  if (address) {
    const { clinic, street, district, city, state, pincode } = address.dataset;
    const place = profileValue(district) || profileValue(city);
    const line = [clinic, street, place, state].map(profileValue).filter(Boolean).join(', ');
    address.textContent = [line, profileValue(pincode)].filter(Boolean).join(' – ') || 'NA';
  }

  const legalPhone = document.querySelector('[data-legal-phone]');
  if (legalPhone && !validProfilePhone(legalPhone)) legalPhone.replaceWith('NA');
  const legalEmail = document.querySelector('[data-legal-email]');
  if (legalEmail && !/^[^\s@{}]+@[^\s@{}]+\.[^\s@{}]+$/.test(legalEmail.textContent.trim())) {
    legalEmail.replaceWith('NA');
  }
  const element = document.querySelector('script[data-physician-profile]');
  if (!element) return;
  const { localCode, localPhone, email } = element.dataset;
  const profile = JSON.parse(element.textContent);
  if (validProfilePhone(element)) profile.telephone = '+' + localCode + localPhone;
  else delete profile.telephone;
  if (/^[^s@{}]+@[^s@{}]+.[^s@{}]+$/.test(email)) profile.email = email;
  else delete profile.email;
  element.textContent = JSON.stringify(profile);
})();
