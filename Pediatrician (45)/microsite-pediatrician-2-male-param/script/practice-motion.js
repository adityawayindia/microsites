// Animate the first appearance of each service and each visit step.
(() => {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('practice-arrived');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const section of document.querySelectorAll('#services, #process')) {
    const cards = section.querySelectorAll(
      'article, .alt-step, .peds2-timeline-step, .peds4-step-card, .peds5-step, .process-step'
    );
    let index = 0;
    for (const card of cards) {
      if (card.parentElement.closest('article, .peds2-timeline-step, .peds5-step')) continue;
      card.style.setProperty('--arrival-delay', (index++ % 3) * 55 + 'ms');
      observer.observe(card);
    }
  }
})();
