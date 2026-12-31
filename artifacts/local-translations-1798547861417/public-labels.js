
  // Translate only the log label. Leave messages and form values alone.
  function refreshPublicLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const log = document.getElementById('chatbotMessages');
    if (log?.hasAttribute('aria-label')) log.setAttribute('aria-label',api.message('chatbot','Chat messages'));
    const credentials = document.querySelector('[data-legal-credentials]');
    if (credentials && !credentials.childElementCount) {
      const label = 'Registration No.';
      const text = credentials.textContent;
      if (!credentials.hasAttribute('data-registration-label') && text.includes(label)) {
        credentials.dataset.registrationLabel = label;
      }
      const previous = credentials.dataset.registrationLabel;
      if (previous && text.includes(previous)) {
        const next = api.message('privacy',label);
        if (next && next !== previous) {
          credentials.textContent = text.replace(previous,() => next);
          credentials.dataset.registrationLabel = next;
        }
      }
    }
  }
  document.addEventListener('site-language-change', refreshPublicLabels);
  window.addEventListener('load', refreshPublicLabels, {once:true});
  refreshPublicLabels();
