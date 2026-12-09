(function prepareResearchAnchor() {
  const section = document.getElementById('research-papers');
  if (!section) return;
  const header = document.querySelector('.site-header') || document.querySelector('header');
  function updateOffset() {
    const sticky = header && ['fixed', 'sticky'].includes(getComputedStyle(header).position);
    const height = sticky ? header.getBoundingClientRect().height : 0;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    section.style.scrollMarginTop = Math.max(0, height + 8 - padding) + 'px';
  }
  updateOffset();
  if (header && 'ResizeObserver' in window) new ResizeObserver(updateOffset).observe(header);
  if (location.hash === '#research-papers' && performance.getEntriesByType('navigation')[0]?.type !== 'reload') {
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (section.isConnected && !section.hidden) section.scrollIntoView({behavior: 'instant', block: 'start'});
    }), {once: true});
  }
})();

(function initPublicationShortcuts() {
  const records = document.getElementById('publication-shortcut-records');
  const section = document.getElementById('research-papers');
  const titles = records
    ? Array.from(records.content.querySelectorAll('span'), item => item.textContent.trim())
    : Array.from(section?.querySelectorAll('.research-card h3') || [], heading => heading.textContent.trim());
  const validTitles = titles.filter(title => title && !/^\{\{.*\}\}$/.test(title));
  for (const link of document.querySelectorAll('[data-publication-shortcut]')) {
    if (validTitles.length) {
      link.dataset.paperTitles = validTitles.join(' ');
      link.hidden = false;
    } else {
      link.remove();
    }
  }
  const unavailable = document.querySelector('[data-publication-unavailable]');
  if (unavailable) unavailable.hidden = validTitles.length > 0;
  records?.remove();
})();
