(() => {
  const card = document.querySelector('.myths-peek');
  const hero = document.querySelector('.hero-section') || document.querySelector('section[id="home"]') || document.querySelector('section');
  if (!card || !hero) return;

  const header = document.querySelector('header');
  let heroObserver;
  function observeHero() {
    heroObserver?.disconnect();
    const headerHeight = header?.offsetHeight || 0;
    heroObserver = new IntersectionObserver(([entry]) => {
      card.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > headerHeight;
    }, { rootMargin: `-${headerHeight}px 0px 0px` });
    heroObserver.observe(hero);
  }

  observeHero();
  const headerObserver = new ResizeObserver(observeHero);
  if (header) headerObserver.observe(header);

  card.querySelector('.myths-peek-close').addEventListener('click', () => {
    headerObserver.disconnect();
    heroObserver.disconnect();
    card.hidden = true;
  });
})();
