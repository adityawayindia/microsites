// Keep the invitation attached to its button without covering a booking action.
    const invite = qrButton.querySelector('.qr-invite');
    function placeInvitation() {
      const railBox = qrButton.getBoundingClientRect();
      const width = invite.offsetWidth;
      const height = invite.offsetHeight;
      const strip = invite.offsetTop >= railBox.height - 1;
      const left = strip ? railBox.left + invite.offsetLeft : railBox.left - width;
      const top = strip ? railBox.bottom : railBox.top + (railBox.height - height) / 2;
      const boxes = selector => Array.from(document.querySelectorAll(selector), el => el.getBoundingClientRect())
        .filter(r => r.width && r.height && left < r.right + 4 && left + width > r.left - 4);
      const buttons = boxes('#home a, #home button, #openBookingBtn, #chatbotFab');
      const meets = (y, r) => y < r.bottom + 5 && y + height > r.top - 5;
      const candidates = [top, ...buttons.flatMap(r => [r.top - height - 6, r.bottom + 6])];
      const free = candidates.sort((a,b) => Math.abs(a-top) - Math.abs(b-top))
        .find(y => y > 0 && y+height <= innerHeight && buttons.every(r => !meets(y,r)));
      const y = free ?? top;
      invite.style.translate = '0 ' + (y - top) + 'px';
      if (Math.abs(y - top) > 16) invite.dataset.offset = y < top ? 'above' : 'below';
      else invite.removeAttribute('data-offset');
      // In dense layouts give the scanner its brief pulse without obscuring the profile.
      const obstructs = free == null || y !== top || boxes('#home .profile-heading, #home .profile-facts, #home .hero-stat-box, .back-profile, #home .hero-portrait').some(r => meets(y,r));
      qrButton.classList.toggle('qr-pulse-only', obstructs);
    }
    function updateInvitation() {
      if (qrButton.matches('.qr-intro,:hover,:focus-visible')) placeInvitation();
    }
    function alignInvitation() {
      placeInvitation();
      requestAnimationFrame(updateInvitation);
    }
    qrButton.addEventListener('pointerenter', alignInvitation);
    qrButton.addEventListener('focus', alignInvitation);
    window.addEventListener('resize', updateInvitation);
    document.fonts?.ready.then(updateInvitation);
    if ('ResizeObserver' in window) {
      const changes = new ResizeObserver(updateInvitation);
      [invite, rail, document.querySelector('#home .hero-content')].forEach(node => {
        if (node) changes.observe(node);
      });
    }
