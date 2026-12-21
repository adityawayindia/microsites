// Drop-in profile QR for a DigiDr quick-action rail. Load after uqr.min.js.
(() => {
  const rail = document.querySelector('[data-side-rail]');
  const share = rail?.querySelector('[data-profile-share]');
  if (!share || document.getElementById('profile-qr') || !window.profileQR) return;

  // All interpolated doctor data goes through textContent or image.src below.
  share.insertAdjacentHTML('afterend', `
 <button type="button" class="share-action qr-action" data-profile-qr aria-haspopup="dialog" aria-controls="profile-qr" aria-label="Show doctor QR code" data-l10n-aria-label="home.show_qr" data-ga-event="profile_qr_click">
   <span class="qr-beacon" aria-hidden="true">
   <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25">
     <rect x="2.5" y="2.5" width="7" height="7" rx="1.5"/><rect x="14.5" y="2.5" width="7" height="7" rx="1.5"/><rect x="2.5" y="14.5" width="7" height="7" rx="1.5"/>
     <path d="M13.5 14.5h4v4h-4v4m8-9v4m-4 4h5"/>
   </svg>
   </span>
   <span class="compact-label" aria-hidden="true">QR</span>
   <span class="qr-invite" aria-hidden="true">
     <img width="38" height="38" alt="" hidden>
     <span>
       <strong data-l10n="home.qr_title">Know Your Doctor</strong>
       <span class="qr-invite-link"><span data-l10n="home.qr_label">View QR code</span>
         <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>
       </span>
     </span>
   </span>
 </button>`);
  document.body.insertAdjacentHTML('beforeend', `
<dialog id="profile-qr" aria-labelledby="qr-title" aria-describedby="qr-prompt">
  <div class="qr-back" aria-hidden="true">
    <svg width="108" height="108" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6">
      <g transform="rotate(141 24 24)"><ellipse cx="24" cy="24" rx="8" ry="15"/><ellipse cx="24" cy="24" rx="15" ry="8"/></g>
    </svg>
  </div>
  <div class="qr-card">
    <button type="button" class="qr-close" aria-label="Close QR code" data-l10n-aria-label="home.close_qr" autofocus>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
    <svg class="qr-pulse" width="96" height="28" viewBox="0 0 96 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path pathLength="1" d="M2 15h29l5-6 6 11 6-18 6 24 6-15 4 4h30"/>
    </svg>
    <h2 id="qr-title" data-l10n="home.qr_title">Know Your Doctor</h2>
    <p id="qr-prompt" data-l10n="home.qr_prompt">Scan to try this demo QR code</p>
    <div class="qr-stage">
      <div class="qr-frame">
        <canvas role="img" aria-label="Demo doctor profile QR code" data-l10n-aria-label="home.qr_alt"></canvas>
      </div>
    </div>
    <div class="qr-identity">
      <img width="50" height="50" alt="">
      <div><strong></strong><span></span></div>
    </div>
    <div class="qr-actions">
      <button type="button" class="qr-share" data-ga-event="profile_qr_share" aria-label="Share QR code" data-l10n-aria-label="home.qr_share">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>
        <span data-l10n="home.share">Share</span>
      </button>
      <button type="button" class="qr-download" data-ga-event="profile_qr_download" aria-label="Download QR code" data-l10n-aria-label="home.qr_download">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
        <span data-l10n="home.qr_download_short">Download</span>
      </button>
    </div>
    <p class="qr-feedback" role="status" hidden data-l10n="home.qr_copied">QR image copied. Paste it into your message.</p>
    <p class="qr-feedback" role="alert" hidden data-l10n="home.qr_share_error">Sharing is unavailable. Download the QR code and attach it to your message.</p>
    <p class="qr-error" role="alert" hidden data-l10n="home.qr_error">Couldn’t save the complete card. Check that the photo is available and try again.</p>
  </div>
</dialog>`);

  const status = rail.querySelector('[data-profile-share-status]');
  let feedbackTimer;
  function showFeedback(message) {
    if (!status) return;
    clearTimeout(feedbackTimer);
    status.textContent = message;
    feedbackTimer = setTimeout(() => {
      if (status.textContent === message) status.textContent = '';
    }, 4000);
  }
  const qrButton = rail.querySelector('[data-profile-qr]');
  const dialog = document.getElementById('profile-qr');

  // Temporary offline sample until the QR API is connected.
  const demoPayload = 'DigiDr demo - Sample doctor profile';

  // One short invitation. Stop it as soon as the visitor starts interacting.
  function inviteVisitor() {
    const photo = qrButton.querySelector('img');
    const portrait = document.querySelector('header .avatar img, .hero-image');
    if (portrait) {
      photo.addEventListener('load', () => { photo.hidden = false; });
      photo.src = portrait.currentSrc || portrait.src;
    }
    const intro = setTimeout(() => {
      if (!document.hidden && !window.scrollY && !document.querySelector('dialog[open]')) {
        qrButton.classList.add('qr-intro');
      }
    }, 900);
    const end = setTimeout(stop, 5100);
    function stop(event) {
      if (event?.type === 'pointerdown' && qrButton.contains(event.target)) return;
      clearTimeout(intro);
      clearTimeout(end);
      qrButton.classList.remove('qr-intro');
      window.removeEventListener('scroll', stop);
      document.removeEventListener('pointerdown', stop, true);
      document.removeEventListener('keydown', stop);
    }
    window.addEventListener('scroll', stop, { passive: true });
    document.addEventListener('pointerdown', stop, true);
    document.addEventListener('keydown', stop);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && qrButton.matches(':hover,:focus-visible')) {
        qrButton.classList.add('qr-dismissed');
      }
    });
    qrButton.addEventListener('focus', () => qrButton.classList.remove('qr-dismissed'));
    qrButton.addEventListener('pointerenter', () => qrButton.classList.remove('qr-dismissed'));
    qrButton.addEventListener('blur', () => qrButton.classList.remove('qr-dismissed'));
  }
  inviteVisitor();

  // Resolve CSS expressions (including color-mix and HSL) once per opening.
  // Very bright site colours need darker ink to remain readable on white.
  function readPalette() {
    const probe = document.createElement('span');
    probe.hidden = true;
    dialog.append(probe);
    const sample = document.createElement('canvas');
    sample.width = sample.height = 1;
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    const colors = {};
    try {
      for (const key of ['ink', 'muted', 'action', 'dark', 'top', 'middle', 'bottom', 'left', 'right']) {
        probe.style.color = 'var(--qr-' + key + ')';
        ctx.fillStyle = getComputedStyle(probe).color;
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        colors[key] = 'rgb(' + [r, g, b].join(',') + ')';
        if (key === 'action' || key === 'dark') {
          const factor = Math.min(1, 90 / (.2126 * r + .7152 * g + .0722 * b || 1));
          colors[key + 'Ink'] = 'rgb(' + [r, g, b].map(c => Math.round(c * factor)).join(',') + ')';
        }
      }
    } finally {
      probe.remove();
    }
    return colors;
  }

  // Keep a four-module white border and a high-resolution copy for printing.
  function renderCode(canvas, payload, colors) {
    const border = 4;
    const { data, size } = profileQR.encode(payload, { ecc: 'Q', border });
    const unit = 24;
    canvas.width = canvas.height = size * unit;
    const ctx = canvas.getContext('2d');
    ctx.scale(unit, unit);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, size, size);
    const ink = ctx.createLinearGradient(0, 0, size, size);
    ink.addColorStop(0, colors.darkInk);
    ink.addColorStop(1, colors.actionInk);
    ctx.fillStyle = ink;
    const far = size - border - 7;
    const eyes = [[border, border], [far, border], [border, far]];
    function square(x, y, width, radius) {
      if (!ctx.roundRect) return ctx.fillRect(x, y, width, width);
      ctx.beginPath();
      ctx.roundRect(x, y, width, width, radius);
      ctx.fill();
    }
    data.forEach((row, y) => row.forEach((dark, x) => {
      if (!dark || eyes.some(([i, j]) => x >= i && x < i + 7 && y >= j && y < j + 7)) return;
      square(x, y, 1, .23);
    }));
    for (const [x, y] of eyes) {
      ctx.fillStyle = colors.actionInk;
      square(x, y, 7, 1.75);
      ctx.fillStyle = '#fff';
      square(x + 1, y + 1, 5, .95);
      ctx.fillStyle = colors.darkInk;
      square(x + 2, y + 2, 3, .65);
    }
  }

  // Export a portrait card at a fixed print resolution, independent of the
  // viewport and of which frame of the opening animation is on screen.
  function drawProfileCard(dialog, photo, colors) {
    const card = document.createElement('canvas');
    const ctx = card.getContext('2d');
    const scale = 4;
    const width = 420;
    const center = width / 2;
    const text = selector => dialog.querySelector(selector).textContent.trim();
    const styles = getComputedStyle(dialog);
    const heading = styles.getPropertyValue('--font-heading') || 'system-ui';
    const body = styles.getPropertyValue('--font-body') || 'system-ui';
    const { ink, muted } = colors;

    // Measure each line before sizing the canvas, including long names and
    // multi-line specialities. Allow unbroken words to shrink to fit.
    function block(selector, font, lineHeight, maxWidth, color) {
      ctx.font = font;
      const lines = [];
      for (const word of text(selector).split(/\s+/)) {
        const last = lines.length - 1;
        const next = lines[last] + ' ' + word;
        if (last >= 0 && ctx.measureText(next).width <= maxWidth) lines[last] = next;
        else lines.push(word);
      }
      return {
        height: lines.length * lineHeight,
        width: Math.min(maxWidth, Math.max(...lines.map(line => ctx.measureText(line).width))),
        draw(x, y, align = 'left') {
          ctx.font = font;
          ctx.fillStyle = color;
          ctx.textAlign = align;
          ctx.textBaseline = 'middle';
          lines.forEach((line, i) => ctx.fillText(line, x, y + (i + .5) * lineHeight, maxWidth));
        }
      };
    }
    const title = block('#qr-title', '800 32px ' + heading, 40, 370, ink);
    const prompt = block('#qr-prompt', '500 15px ' + body, 22, 360, muted);
    const name = block('.qr-identity strong', '800 21px ' + heading, 27, 272, ink);
    const role = block('.qr-identity span', '500 16px ' + body, 22, 272, muted);
    const qrTop = 66 + title.height + 6 + prompt.height + 28;
    const identityTop = qrTop + 250 + 30;
    const textHeight = name.height + 3 + role.height;
    const identityHeight = Math.max(66, textHeight);
    const height = identityTop + identityHeight + 34;
    card.width = width * scale;
    card.height = height * scale;
    ctx.scale(scale, scale);
    ctx.imageSmoothingQuality = 'high';

    function rounded(x, y, w, h, radius) {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, radius);
      else ctx.rect(x, y, w, h);
    }
    rounded(0, 0, width, height, 32);
    ctx.clip();
    const base = ctx.createLinearGradient(0, 0, 70, height);
    base.addColorStop(0, colors.top);
    base.addColorStop(.55, colors.middle);
    base.addColorStop(.87, colors.bottom);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);
    for (const [x, y, color] of [[0, qrTop + 36, colors.left], [440, qrTop + 100, colors.right]]) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 257);
      glow.addColorStop(0, color);
      glow.addColorStop(1, color.replace('rgb(', 'rgba(').replace(')', ',0)'));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }
    const grid = ctx.createLinearGradient(0, 0, 0, height);
    grid.addColorStop(0, '#ffffff00');
    grid.addColorStop(.5, '#ffffff50');
    grid.addColorStop(.88, '#ffffff00');
    ctx.strokeStyle = grid;
    ctx.beginPath();
    for (let x = 30; x < width; x += 36) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = 30; y < height; y += 36) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();
    ctx.strokeStyle = '#ffffffaa';
    for (const angle of [-24, 17]) {
      ctx.beginPath();
      ctx.ellipse(center, qrTop + 125, 255, 80, angle * Math.PI / 180, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(center - 48, 28);
    ctx.strokeStyle = colors.action;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.stroke(new Path2D(dialog.querySelector('.qr-pulse path').getAttribute('d')));
    ctx.restore();
    title.draw(center, 66, 'center');
    prompt.draw(center, 72 + title.height, 'center');

    ctx.save();
    rounded(85, qrTop, 250, 250, 30);
    ctx.shadowColor = colors.dark.replace('rgb(', 'rgba(').replace(')', ',.22)');
    ctx.shadowBlur = 22 * scale;
    ctx.shadowOffsetY = 10 * scale;
    ctx.fillStyle = '#ffffff99';
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'white';
    ctx.stroke();
    ctx.save();
    rounded(92, qrTop + 7, 236, 236, 23);
    ctx.clip();
    ctx.drawImage(dialog.querySelector('canvas'), 92, qrTop + 7, 236, 236);
    ctx.restore();

    const left = (width - 80 - Math.max(name.width, role.width)) / 2;
    const mid = identityTop + identityHeight / 2;
    const side = Math.min(photo.naturalWidth, photo.naturalHeight);
    ctx.save();
    ctx.beginPath();
    ctx.arc(left + 33, mid, 33, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 4,
      side, side, left, mid - 33, 66, 66);
    ctx.restore();
    ctx.lineWidth = 2;
    ctx.stroke();
    name.draw(left + 80, mid - textHeight / 2);
    role.draw(left + 80, mid - textHeight / 2 + name.height + 3);
    return card;
  }

  const shareQR = dialog.querySelector('.qr-share');
  const download = dialog.querySelector('.qr-download');
  const copied = dialog.querySelector('[data-l10n="home.qr_copied"]');
  const shareError = dialog.querySelector('[data-l10n="home.qr_share_error"]');
  const error = dialog.querySelector('.qr-error');
  const identity = dialog.querySelector('.qr-identity');
  const avatar = identity.querySelector('img');
  let palette;
  let cardFile;
  avatar.addEventListener('error', () => { avatar.hidden = true; });
  qrButton.addEventListener('click', () => {
    qrButton.classList.remove('qr-intro');
    if (status) status.textContent = '';
    try {
      palette = readPalette();
      renderCode(dialog.querySelector('canvas'), demoPayload, palette);
    } catch {
      showFeedback('QR code unavailable. Use Share Profile instead.');
      return;
    }
    error.hidden = copied.hidden = shareError.hidden = true;
    const portrait = document.querySelector('header .avatar img, .hero-image');
    avatar.hidden = !portrait;
    if (portrait) avatar.src = portrait.currentSrc || portrait.src;
    identity.querySelector('strong').textContent = document.querySelector('header .brand-name, h1')?.textContent.trim() || document.title;
    identity.querySelector('span').textContent = document.querySelector('header .brand-role')?.textContent.trim() || '';
    dialog.showModal();
    // Prepare the file before the click so native sharing keeps user activation.
    cardFile = prepareCard();
  });

  async function prepareCard() {
    try {
      // Request remote portraits separately so a denied canvas read doesn't
      // prevent the original avatar from displaying in the dialog.
      let photo = avatar;
      if (new URL(avatar.src).origin !== location.origin) {
        photo = new Image();
        photo.crossOrigin = 'anonymous';
        photo.src = avatar.src;
      }
      await Promise.all([photo.decode(), document.fonts.ready]);
      const card = drawProfileCard(dialog, photo, palette);
      const png = await new Promise(resolve => card.toBlob(resolve, 'image/png'));
      if (!png) throw new Error('PNG encoding failed');
      return new File([png], 'know-your-doctor-demo.png', { type: 'image/png' });
    } catch {
      return null;
    }
  }

  async function exportCard(event) {
    const sharing = event.currentTarget === shareQR;
    error.hidden = copied.hidden = shareError.hidden = true;
    shareQR.disabled = download.disabled = true;
    const pending = cardFile;
    try {
      const file = await pending;
      if (!dialog.open || pending !== cardFile) return;
      if (!file) {
        error.hidden = false;
        cardFile = prepareCard();
        return;
      }
      if (sharing) {
        const data = { files: [file] };
        if (navigator.share && navigator.canShare?.(data)) {
          await navigator.share(data);
        } else if (navigator.clipboard?.write && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]);
          if (pending === cardFile) copied.hidden = false;
        } else {
          shareError.hidden = false;
        }
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      }
    } catch (err) {
      if (pending === cardFile && err.name !== 'AbortError') {
        (sharing ? shareError : error).hidden = false;
      }
    } finally {
      shareQR.disabled = download.disabled = false;
    }
  }
  shareQR.addEventListener('click', exportCard);
  download.addEventListener('click', exportCard);
  dialog.querySelector('.qr-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    cardFile = null;
    qrButton.focus({ preventScroll: true });
    qrButton.classList.add('qr-dismissed');
  });
})();
