// The rail supplies the QR image URL for this doctor.
(() => {
  const rail = document.querySelector('[data-side-rail]');
  const share = rail?.querySelector('[data-profile-share]');
  const qrSource = rail?.dataset.qrcode?.trim();
  if (!share || document.getElementById('profile-qr') || !qrSource ||
      /^(null|undefined)$/i.test(qrSource) || qrSource.includes('{{')) return;
  let qrUrl;
  try {
    qrUrl = new URL(qrSource, document.baseURI);
    if (!['https:', 'http:'].includes(qrUrl.protocol) && !(location.protocol === 'file:' && qrUrl.protocol === 'file:')) return;
  } catch {
    return;
  }

  // Lay out each PNG at its final pixel size, independently of the popup.
  const formats = {
    square:   { label: 'Square', ratio: '1:1', width: 1080, height: 1080, frame: 554, gap: 32, inset: 44 },
    portrait: { label: 'Portrait', ratio: '4:5', width: 1080, height: 1350, frame: 640, gap: 48, inset: 84 },
    story:    { label: 'Story / Status', ratio: '9:16', width: 1080, height: 1920, frame: 680, gap: 60, inset: 330 },
    pin:      { label: 'Pin', ratio: '2:3', width: 1080, height: 1620, frame: 720, gap: 72, inset: 110 },
    wide:     { label: 'Wide', ratio: '1.91:1', width: 1200, height: 628, frame: 500, gap: 48, inset: 54 }
  };

  const formatButtons = Object.entries(formats).map(([key, { label, ratio, width, height }]) => {
    const scale = 42 / Math.max(width, height);
    return `<button type="button" data-qr-format="${key}">
      <span class="qr-example" aria-hidden="true">
        <span style="width:${width * scale}px;height:${height * scale}px">
          <svg width="16" height="16" viewBox="0 0 32 32"><use href="#qr-symbol"/></svg>
        </span>
      </span>
      <span class="qr-size"><strong data-l10n="home.qr_${key}">${label}</strong>
        <span>${width} &times; ${height} px</span>
      </span>
      <span class="qr-ratio">${ratio}</span>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
    </button>`;
  }).join('');

  // All interpolated doctor data goes through textContent or image.src below.
  share.insertAdjacentHTML('afterend', `
 <button type="button" class="share-action qr-action" data-profile-qr aria-haspopup="dialog" aria-controls="profile-qr" aria-label="QR — Know Your Doctor — View QR code" data-l10n-aria-label="home.show_qr" data-ga-event="profile_qr_click">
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
<dialog id="profile-qr" aria-labelledby="qr-title" aria-describedby="qr-subtitle qr-prompt">
  <div class="qr-back" aria-hidden="true">
    <svg width="108" height="108" viewBox="0 0 32 32" fill="currentColor">
      <g id="qr-symbol" fill="currentColor">
        <g fill="none" stroke="currentColor" stroke-width="2.5">
          <rect x="3" y="3" width="10" height="10" rx="2"/>
          <rect x="19" y="3" width="10" height="10" rx="2"/>
          <rect x="3" y="19" width="10" height="10" rx="2"/>
        </g>
        <path d="M6 6h4v4H6zM22 6h4v4h-4zM6 22h4v4H6zM18 18h4v4h-4zM26 18h4v8h-4zM22 22h4v8h-8v-4h4zM27 27h3v3h-3z"/>
      </g>
    </svg>
  </div>
  <div class="qr-card">
    <button type="button" class="qr-close" aria-label="Close QR code" data-l10n-aria-label="home.close_qr" autofocus>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
    <div class="qr-main">
      <svg class="qr-pulse" width="96" height="28" viewBox="0 0 96 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path pathLength="1" d="M2 15h29l5-6 6 11 6-18 6 24 6-15 4 4h30"/>
      </svg>
      <div class="qr-heading">
        <h2 id="qr-title"><span data-l10n="home.qr_title" style="display:block;font:inherit;color:inherit">Know Your Doctor</span><span data-l10n="home.qr_code" style="display:block;font:inherit;color:inherit;margin-top:-.18em">QR Code</span></h2>
        <p id="qr-subtitle" data-l10n="home.qr_studio">KYD-QR Studio</p>
      </div>
      <p id="qr-prompt" data-l10n="home.qr_prompt">Your Professional Identity for every touchpoint</p>
      <div class="qr-stage">
        <div class="qr-frame">
          <img alt="Doctor profile QR code" data-l10n-alt="home.qr_alt" hidden>
          <span role="status" data-l10n="home.qr_loading">Loading QR code…</span>
          <span role="alert" data-l10n="home.qr_unavailable" hidden>QR code unavailable. Close this window and use Share Profile instead.</span>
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
    </div>
    <div class="qr-formats" inert>
      <button type="button" class="qr-return" aria-label="Back to QR code" data-l10n-aria-label="home.qr_back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
      </button>
      <h2 id="qr-action-title"></h2>
      <p id="qr-format-prompt" data-l10n="home.qr_format">Choose a format</p>
      <div class="qr-options">${formatButtons}</div>
    </div>
    <p class="qr-feedback" role="status" hidden data-l10n="home.qr_copied">QR image copied. Paste it into your message.</p>
    <p class="qr-feedback" role="alert" hidden data-l10n="home.qr_share_error">Sharing is unavailable. Download the QR code and attach it to your message.</p>
    <p class="qr-error" role="alert" hidden data-l10n="home.qr_error">Couldn’t save the complete card. Check that the photo is available and try again.</p>
  </div>
</dialog>`);

  const status = rail.querySelector('[data-profile-share-status]');
  const qrButton = rail.querySelector('[data-profile-qr]');
  const dialog = document.getElementById('profile-qr');

  // One short invitation. Stop it as soon as the visitor starts interacting.
  function inviteVisitor() {
    const photo = qrButton.querySelector('img');
    const portrait = document.querySelector('header .avatar img, .hero-image');
    if (portrait) {
      photo.addEventListener('load', () => { photo.hidden = false; });
      photo.src = portrait.currentSrc || portrait.src;
    }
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
    const intro = setTimeout(() => {
      if (!document.hidden && !window.scrollY && !document.querySelector('dialog[open]')) {
        qrButton.classList.add('qr-intro');
        placeInvitation();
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
  function readPalette() {
    const probe = document.createElement('span');
    probe.hidden = true;
    dialog.append(probe);
    const sample = document.createElement('canvas');
    sample.width = sample.height = 1;
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    const colors = {};
    try {
      for (const key of ['ink', 'muted', 'brand', 'action', 'dark', 'top', 'middle', 'bottom', 'left', 'right']) {
        probe.style.color = 'var(--qr-' + key + ')';
        ctx.fillStyle = getComputedStyle(probe).color;
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        colors[key] = 'rgb(' + [r, g, b].join(',') + ')';
      }
    } finally {
      probe.remove();
    }
    return colors;
  }

  function drawProfileCard(dialog, photo, code, colors, format) {
    const { width, height, frame, gap, inset } = formats[format];
    const wide = format === 'wide';
    const compact = wide || format === 'square';
    const card = document.createElement('canvas');
    card.width = width;
    card.height = height;
    const ctx = card.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    const text = selector => dialog.querySelector(selector).textContent.trim();
    const styles = getComputedStyle(dialog);
    const heading = styles.getPropertyValue('--font-heading') || 'system-ui';
    const body = styles.getPropertyValue('--font-body') || 'system-ui';
    const { ink, muted } = colors;

    // Wrap the doctor's details before reserving space for the QR.
    function block(selector, font, lineHeight, maxWidth, color) {
      ctx.font = font;
      const lines = [];
      if (selector === '#qr-title') {
        // Keep the same two title lines on shared and downloaded cards.
        dialog.querySelectorAll('#qr-title > span').forEach(line => lines.push(line.textContent.trim()));
      } else {
        for (const word of text(selector).split(/\s+/).filter(Boolean)) {
          const last = lines.length - 1;
          const next = lines[last] + ' ' + word;
          if (last >= 0 && ctx.measureText(next).width <= maxWidth) lines[last] = next;
          else lines.push(word);
        }
      }
      return {
        height: lines.length * lineHeight,
        width: Math.min(maxWidth, Math.max(0, ...lines.map(line => ctx.measureText(line).width))),
        draw(x, y, align = 'left') {
          ctx.font = font;
          ctx.fillStyle = color;
          ctx.textAlign = align;
          ctx.textBaseline = 'middle';
          lines.forEach((line, i) => ctx.fillText(line, x, y + (i + .5) * lineHeight, maxWidth));
        }
      };
    }

    const colWidth = wide ? 548 : 940;
    const center = wide ? 328 : width / 2;
    const portrait = wide ? 108 : compact ? 132 : 158;
    const offset = portrait + 28;
    const title = block('#qr-title', '800 ' + (wide ? 62 : compact ? 72 : 82) + 'px ' + heading, wide ? 62 : compact ? 72 : 82, colWidth, ink);
    const subtitle = block('#qr-subtitle', '700 ' + (wide ? 36 : compact ? 42 : 46) + 'px ' + heading, wide ? 48 : 58, colWidth, colors.brand);
    const prompt = block('#qr-prompt', '500 ' + (wide ? 33 : 37) + 'px ' + body, wide ? 43 : 50, wide ? 460 : colWidth, muted);
    const name = block('.qr-identity strong', '800 ' + (wide ? 40 : 53) + 'px ' + heading, wide ? 50 : 64, colWidth - offset, ink);
    const role = block('.qr-identity span', '500 ' + (wide ? 31 : 40) + 'px ' + body, wide ? 40 : 52, colWidth - offset, muted);
    const pulseScale = wide ? 1.6 : compact ? 1.7 : 2.25;
    const titleTop = 28 * pulseScale + (compact ? 10 : 20);
    const subtitleTop = titleTop + title.height + 5;
    const promptTop = subtitleTop + subtitle.height + 6;
    const headerHeight = promptTop + prompt.height;
    const textHeight = name.height + 6 + role.height;
    const identityHeight = Math.max(portrait, textHeight);
    // Scale text groups together for long names. Never shrink or crop the QR.
    const available = height - 2 * inset - (wide ? gap : frame + 2 * gap);
    const fit = Math.min(1, available / (headerHeight + identityHeight));
    const contentHeight = (headerHeight + identityHeight) * fit + (wide ? gap : frame + 2 * gap);
    const top = Math.round((height - contentHeight) / 2);
    const qrTop = wide ? (height - frame) / 2 : Math.round(top + headerHeight * fit + gap);
    const qrLeft = wide ? width - inset - frame : (width - frame) / 2;
    const identityTop = wide ? top + headerHeight * fit + gap : qrTop + frame + gap;

    // Opaque edges avoid dark corners when apps recompress images.
    const base = ctx.createLinearGradient(0, 0, 120, height);
    base.addColorStop(0, colors.top);
    base.addColorStop(.55, colors.middle);
    base.addColorStop(.87, colors.bottom);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);
    const radius = wide ? 435 : 670;
    for (const [x, y, color] of [[0, qrTop + frame * .25, colors.left], [width, qrTop + frame * .5, colors.right]]) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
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
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 45; x < width; x += 90) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = 45; y < height; y += 90) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();

    ctx.save();
    ctx.translate(center, top);
    ctx.scale(fit, fit);
    ctx.save();
    ctx.scale(pulseScale, pulseScale);
    ctx.translate(-48, 0);
    ctx.strokeStyle = colors.action;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.stroke(new Path2D(dialog.querySelector('.qr-pulse path').getAttribute('d')));
    ctx.restore();
    title.draw(0, titleTop, 'center');
    subtitle.draw(0, subtitleTop, 'center');
    prompt.draw(0, promptTop, 'center');
    ctx.restore();

    function panel(padding, radius, fill) {
      ctx.beginPath();
      const size = frame - padding * 2;
      if (ctx.roundRect) ctx.roundRect(qrLeft + padding, qrTop + padding, size, size, radius);
      else ctx.rect(qrLeft + padding, qrTop + padding, size, size);
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.save();
    ctx.shadowColor = colors.dark.replace('rgb(', 'rgba(').replace(')', ',.22)');
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 20;
    panel(0, 64, '#ffffff99');
    ctx.restore();
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    panel(14, 50, '#fff');
    // Preserve the source quiet zone and add a white margin on all sides.
    const ratio = (frame - 80) / Math.max(code.naturalWidth, code.naturalHeight);
    const w = Math.round(code.naturalWidth * ratio);
    const h = Math.round(code.naturalHeight * ratio);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(code, qrLeft + Math.round((frame - w) / 2), qrTop + Math.round((frame - h) / 2), w, h);
    ctx.imageSmoothingEnabled = true;

    ctx.save();
    ctx.translate(center, identityTop);
    ctx.scale(fit, fit);
    const left = -(offset + Math.max(name.width, role.width)) / 2;
    const mid = identityHeight / 2;
    const side = Math.min(photo.naturalWidth, photo.naturalHeight);
    ctx.save();
    ctx.beginPath();
    ctx.arc(left + portrait / 2, mid, portrait / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 4,
      side, side, left, mid - portrait / 2, portrait, portrait);
    ctx.restore();
    ctx.lineWidth = 5;
    ctx.stroke();
    name.draw(left + offset, mid - textHeight / 2);
    role.draw(left + offset, mid - textHeight / 2 + name.height + 6);
    ctx.restore();
    return card;
  }

  const card = dialog.querySelector('.qr-card');
  const main = card.querySelector('.qr-main');
  const picker = card.querySelector('.qr-formats');
  const back = picker.querySelector('.qr-return');
  const choices = picker.querySelectorAll('[data-qr-format]');
  let action;
  const shareQR = dialog.querySelector('.qr-share');
  const download = dialog.querySelector('.qr-download');
  const copied = dialog.querySelector('[data-l10n="home.qr_copied"]');
  const shareError = dialog.querySelector('[data-l10n="home.qr_share_error"]');
  const error = dialog.querySelector('.qr-error');
  const identity = dialog.querySelector('.qr-identity');
  const avatar = identity.querySelector('img');
  const code = dialog.querySelector('.qr-frame img');
  const loading = dialog.querySelector('.qr-frame [role="status"]');
  const unavailable = dialog.querySelector('.qr-frame [role="alert"]');
  let palette;
  let cardFile;
  let cardImages;
  avatar.addEventListener('error', () => { avatar.hidden = true; });
  qrButton.addEventListener('click', () => {
    qrButton.classList.remove('qr-intro');
    if (status) status.textContent = '';
    palette = readPalette();
    error.hidden = copied.hidden = shareError.hidden = true;
    const portrait = document.querySelector('header .avatar img, .hero-image');
    avatar.hidden = !portrait;
    if (portrait) avatar.src = portrait.currentSrc || portrait.src;
    identity.querySelector('strong').textContent = document.querySelector('header .brand-name, h1')?.textContent.trim() || document.title;
    identity.querySelector('span').textContent = document.querySelector('header .brand-role')?.textContent.trim() || '';
    code.hidden = unavailable.hidden = true;
    loading.hidden = false;
    shareQR.disabled = download.disabled = true;
    card.classList.remove('qr-returned', 'qr-sliding');
    dialog.showModal();
    if (qrUrl.protocol !== 'file:') code.crossOrigin = 'anonymous';
    code.src = qrUrl.href;
  });
  code.addEventListener('load', () => {
    if (!dialog.open) return;
    loading.hidden = true;
    code.hidden = false;
    if (!code.crossOrigin && qrUrl.protocol !== 'file:') {
      error.hidden = false;
      return;
    }
    shareQR.disabled = download.disabled = false;
  });
  code.addEventListener('error', () => {
    if (!dialog.open) return;
    // A host may allow scanning the image but deny canvas access.
    if (code.crossOrigin && qrUrl.origin !== location.origin) {
      code.removeAttribute('crossorigin');
      code.src = qrUrl.href;
      return;
    }
    loading.hidden = true;
    unavailable.hidden = false;
  });

  // Direct file previews can display sibling files, but browsers block
  // exporting a canvas drawn from them. Load the same bytes as data URLs.
  let localImages;
  function loadLocalImages() {
    if (!localImages) {
      localImages = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = './script/profile-qr-local.js';
        script.onload = () => resolve(window.qrPreviewImages);
        script.onerror = () => {
          localImages = null;
          reject(new Error('Local QR preview images unavailable'));
        };
        document.head.appendChild(script);
      });
    }
    return localImages;
  }

  async function exportImage(image) {
    const url = new URL(image.src);
    if (url.protocol === 'file:') {
      const images = await loadLocalImages();
      const data = images[url.pathname.split('/').pop()];
      if (!data) throw new Error('Missing local QR preview image');
      image = new Image();
      image.src = data;
    } else if (url.origin !== location.origin) {
      image = new Image();
      image.crossOrigin = 'anonymous';
      image.src = url.href;
    }
    await image.decode();
    return image;
  }

  let cardResize;
  function switchScreen(choosing) {
    const animate = dialog.open && matchMedia('(prefers-reduced-motion: no-preference)').matches;
    // Measure the current height first so a quick Back reverses mid-slide.
    const from = animate && card.offsetHeight;
    cardResize?.cancel();
    card.classList.toggle('qr-sliding', animate);
    main.toggleAttribute('inert', choosing);
    picker.toggleAttribute('inert', !choosing);
    card.scrollTop = 0;
    if (animate && card.animate) {
      const to = card.offsetHeight;
      // Let the outgoing controls fade before the card shrinks past them.
      const delay = from > to ? 110 : 0;
      cardResize = card.animate([
        { height: from + 'px', overflowY: 'hidden' },
        { height: to + 'px', overflowY: 'hidden' }
      ], { delay, duration: 340 - delay, fill: 'backwards', easing: 'cubic-bezier(.22,.75,.24,1)' });
    }
  }

  function showFormats(event) {
    action = event.currentTarget;
    error.hidden = copied.hidden = shareError.hidden = true;
    picker.querySelector('#qr-action-title').textContent = action.getAttribute('aria-label');
    dialog.setAttribute('aria-labelledby', 'qr-action-title');
    dialog.setAttribute('aria-describedby', 'qr-format-prompt');
    switchScreen(true);
    choices[0].focus({ preventScroll: true });
    // Decode now, then encode only the format the user chooses.
    getCardImages();
  }

  function showQR() {
    cardFile = null;
    choices.forEach(button => { button.disabled = false; });
    card.classList.add('qr-returned');
    switchScreen(false);
    dialog.setAttribute('aria-labelledby', 'qr-title');
    dialog.setAttribute('aria-describedby', 'qr-subtitle qr-prompt');
    error.hidden = copied.hidden = shareError.hidden = true;
    if (dialog.open) action.focus({ preventScroll: true });
    action = null;
  }

  async function loadCardImages() {
    const [photo, qr] = await Promise.all([exportImage(avatar), exportImage(code), document.fonts.ready]);
    return [photo, qr];
  }

  function getCardImages() {
    return cardImages ??= loadCardImages().catch(() => null);
  }

  async function prepareCard(format) {
    const images = getCardImages();
    try {
      const sources = await images;
      if (images !== cardImages || picker.hasAttribute('inert')) return null;
      if (!sources) throw new Error('QR images unavailable');
      const [photo, qr] = sources;
      const card = drawProfileCard(dialog, photo, qr, palette, format);
      const png = await new Promise(resolve => card.toBlob(resolve, 'image/png'));
      if (!png) throw new Error('PNG encoding failed');
      const slug = document.body.dataset.slug?.trim();
      const suffix = /^[a-z0-9_-]+$/i.test(slug || '') ? '-' + slug : '';
      return new File([png], 'know-your-doctor' + suffix + '-' + format + '.png', { type: 'image/png' });
    } catch {
      return null;
    }
  }

  async function exportCard(event) {
    if (!action || cardFile) return;
    const sharing = action === shareQR;
    const choice = event.currentTarget;
    error.hidden = copied.hidden = shareError.hidden = true;
    choices.forEach(button => { button.disabled = true; });
    const pending = cardFile = prepareCard(choice.dataset.qrFormat);
    try {
      const file = await pending;
      if (!dialog.open || pending !== cardFile) return;
      if (!file) {
        cardImages = null;
        error.hidden = false;
        return;
      }
      if (sharing) {
        const data = { files: [file] };
        if (navigator.share && navigator.canShare?.(data)) {
          await navigator.share(data);
        } else if (navigator.clipboard?.write && window.ClipboardItem) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]);
          if (pending === cardFile) {
            showQR();
            copied.hidden = false;
          }
          return;
        } else {
          shareError.hidden = false;
          return;
        }
      } else {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = file.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      }
      if (pending === cardFile) showQR();
    } catch (err) {
      if (pending === cardFile && err.name !== 'AbortError') {
        (sharing ? shareError : error).hidden = false;
      }
    } finally {
      if (pending === cardFile) {
        cardFile = null;
        choices.forEach(button => { button.disabled = false; });
        choice.focus({ preventScroll: true });
      }
    }
  }
  shareQR.addEventListener('click', showFormats);
  download.addEventListener('click', showFormats);
  choices.forEach(button => button.addEventListener('click', exportCard));
  back.addEventListener('click', showQR);
  dialog.addEventListener('cancel', event => {
    if (picker.hasAttribute('inert')) return;
    event.preventDefault();
    showQR();
  });
  dialog.querySelector('.qr-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    cardResize?.cancel();
    if (!picker.hasAttribute('inert')) showQR();
    cardImages = null;
    qrButton.focus({ preventScroll: true });
    qrButton.classList.add('qr-dismissed');
  });
})();
