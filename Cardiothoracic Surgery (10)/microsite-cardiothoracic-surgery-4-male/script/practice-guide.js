(() => {
  const guide = document.querySelector('.examination-section');
  const heading = guide?.querySelector('.examination-heading');
  const notes = [...(guide?.querySelectorAll('.examination-note') || [])]
    .filter(note => note.querySelector('h3'));

  if (heading && notes.length) {
    const summary = document.createElement('div');
    summary.className = 'guide-summary';
    summary.append('Choose topics to discuss at your visit.');
    const count = document.createElement('output');
    const meter = document.createElement('span');
    meter.className = 'guide-meter';
    meter.setAttribute('aria-hidden', 'true');
    summary.append(count, meter);
    heading.append(summary);

    const boxes = notes.map(note => {
      const title = note.querySelector('h3');
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.autocomplete = 'off';
      input.setAttribute('aria-label', 'Discuss this topic: ' + title.textContent.trim());
      label.className = 'guide-picker';
      label.append(input, 'Discuss this topic');
      title.parentElement.append(label);
      meter.append(document.createElement('i'));
      input.addEventListener('change', update);
      return input;
    });

    function update() {
      const total = boxes.filter(input => input.checked).length;
      count.textContent = total + ' of ' + boxes.length + ' selected';
      [...meter.children].forEach((segment, index) => segment.classList.toggle('selected', boxes[index].checked));
    }

    update();
    window.addEventListener('pageshow', update);
  }

  if (!('IntersectionObserver' in window)) return;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = document.querySelectorAll('.about-intro,.service-card,.examination-note,.contact-item');
  const seen = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      seen.add(target);
      if (!motionPreference.matches) target.classList.add('motion-arrival');
    });
  }, {threshold: .12});

  function observeSections() {
    observer.disconnect();
    targets.forEach(target => {
      target.classList.remove('motion-arrival');
      if (!motionPreference.matches && !seen.has(target)) observer.observe(target);
    });
  }

  observeSections();
  motionPreference.addEventListener('change', observeSections);
})();
