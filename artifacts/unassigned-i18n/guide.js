
// Localize generated practice-guide controls without replacing the checkboxes.
(() => {
  const counts = [...document.querySelectorAll('.guide-summary output')];
  if (!counts.length) return;
  const labels = [...document.querySelectorAll('.guide-picker input')].map(input => {
    const name = input.getAttribute('aria-label') || '';
    return {input, name, subject:name.replace(/^Discuss this topic:\s*/, '')};
  });
  function refresh() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const translate = s => api.message('home', s);
    for (const el of counts) {
      const boxes = labels.filter(({input}) => el.closest('section')?.contains(input));
      if (!boxes.length) continue;
      const value = boxes.filter(({input}) => input.checked).length + ' ' + translate('of') + ' ' + boxes.length + ' ' + translate('selected');
      if (el.textContent !== value) el.textContent = value;
    }
    for (const {input,name,subject} of labels) {
      if (name !== subject) input.setAttribute('aria-label',translate('Discuss this topic:') + ' ' + translate(subject));
    }
  }
  document.addEventListener('site-language-change', refresh);
  for (const {input} of labels) input.addEventListener('change', refresh);
})();
