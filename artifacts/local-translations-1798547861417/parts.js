  // A single translated name can span two differently styled pieces in this hero.
  // Follow the verified header fact, retaining the practice's emphasis on return to English.
  const heading = document.querySelector('h1');
  const fullName = document.querySelector('.brand-name[data-l10n-fact="doctor_name"]');
  if (heading && fullName && facts?.doctor_name && heading.textContent.trim() === facts.doctor_name.trim()) {
    const syncHeading = () => {
      const accent = heading.querySelector(':scope > span:last-child');
      if (!accent || heading.childNodes.length !== 2) return;
      const first = heading.firstChild;
      const name = fullName.textContent.trim();
      if (!name || name === heading.textContent.trim()) return;
      const split = accent.classList.contains('hero-v2-title-accent') ? name.indexOf(' ') : name.lastIndexOf(' ');
      first.textContent = split < 0 ? '' : name.slice(0,split + 1);
      accent.textContent = name.slice(split + 1);
    };
    document.addEventListener('site-language-change',syncHeading);
    document.addEventListener('DOMContentLoaded',syncHeading,{once:true});
  }

