// Presentation only. The injected DigiDr runtime owns catalogs, eligibility and language state.
(() => {
  'use strict';
  const script = document.currentScript;
  const picker = document.getElementById('siteLanguage');
  if (!picker || picker.dataset.boundRibbon) return;
  picker.dataset.boundRibbon = 'true';
  const host = picker.closest('.language-picker');
  if (!host) return;
  if (!document.getElementById('digidr-i18n-config')) {
    host.remove();
    return;
  }
  const header = host.closest('header,.site-header');
  const navbar = header?.querySelector('.navbar,[class$="-navbar"],[class*="-navbar "]');
  const actions = header?.querySelector('.nav-actions,.navbar-actions,[class$="-nav-actions"],[class*="-nav-actions "]');
  const appointment = header?.querySelector('#openBookingBtn');
  const sticky = header || host;
  let previewId;
  try { previewId = JSON.parse(document.getElementById('digidr-i18n-config').textContent).micrositeId; }
  catch { /* Leave configuration validation to the runtime. */ }
  const scope = previewId || document.body.dataset.micrositeid || document.body.dataset.slug || location.pathname;
  const sessionKey = 'digidr:language-intro:' + scope;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const status = document.getElementById('languageStatus');
  const label = document.createElement('div');
  label.className = 'read-in-label';
  label.innerHTML = `<svg aria-hidden="true" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-width="1.6">
    <g><path d="M5 1H14Q18 1 18 5V12Q18 16 14 16H8L3 19V15.5Q1 15 1 12V5Q1 1 5 1Z"/>
    <path d="M5 12.3 8.3 4.6H9L12.4 12.3M6.2 9.8H11"/></g>
    <g><path fill="var(--read-bg)" d="M16 10H25Q29 10 29 14V21Q29 24 26.5 24.5V27L22 25H16Q12 25 12 21V14Q12 10 16 10Z"/>
    <text x="20.5" y="22" stroke="none" fill="currentColor" text-anchor="middle" style="font:700 13px sans-serif">अ</text></g>
  </svg><span data-l10n="header.read_in">Read in:</span>`;
  const bar = document.createElement('div');
  bar.className = 'read-in-bar';
  const strip = document.createElement('div');
  strip.className = 'read-in-options';
  strip.setAttribute('role','group');
  strip.setAttribute('translate','no');
  const line = document.createElement('span');
  line.className = 'read-in-line';
  bar.append(label,strip);
  const credit = document.createElement('div');
  credit.className = 'read-in-credit';
  const mark = document.createElement('img');
  const googleLocales = (document.body.dataset.googleLocales || '').split(/\s+/);
  const logoUrl = new URL('../assets/google-translate-attribution.svg', script.src).href;
  mark.alt = 'Powered by Google Translate';
  const notice = document.createElement('a');
  notice.href = 'https://docs.cloud.google.com/translate/attribution#disclaimer';
  notice.dataset.l10n = 'header.translation_notice';
  notice.textContent = 'Translation notice';
  const google = document.createElement('a');
  google.href = 'https://translate.google.com/';
  google.append(mark);
  credit.append(google,notice);
  const creditTarget = document.querySelector('footer .footer-disclaimer');
  let buttons = [], signature = '', selected = '', animation = 0, started = false;
  let last = window.scrollY, distance = 0;

  // English has a separate verb so the phone header can shorten the CTA.
  // Other languages must use the same complete phrase as the accessible label.
  const booking = header?.querySelector('#openBookingBtn .booking-label');
  if (booking?.textContent.trim() === 'Book Appointment') {
    const original = [...booking.childNodes];
    booking.setAttribute('translate','no');
    function syncBooking() {
      const phrase = booking.parentElement.getAttribute('aria-label');
      if (phrase && phrase !== 'Book Appointment') booking.textContent = phrase;
      else if (booking.firstChild !== original[0]) booking.replaceChildren(...original);
    }
    document.addEventListener('site-language-change',syncBooking);
    syncBooking();
  }

  // Some managed catalogs publish the doctor's exact text without a display_facts group.
  // Keep explicit display spellings when present and never replace a changed profile.
  const facts = document.getElementById('siteLanguageFacts')?.dataset;
  function syncProfile() {
    const api = window.micrositeLanguage;
    if (!api?.setMessage || document.documentElement.lang === 'en') return;
    for (const el of document.querySelectorAll('[data-l10n-fact="doctor_name"],[data-l10n-fact="speciality"]')) {
      const source = facts?.[el.dataset.l10nFact];
      if (!source || el.childElementCount || el.textContent !== source || api.message('profile',source) === source) continue;
      api.setMessage(el,'profile',source);
      // On the next switch let the runtime check the current display facts first.
      delete el.dataset.messageGroup;
      delete el.dataset.messageSource;
    }
  }
  document.addEventListener('site-language-change',syncProfile);
  syncProfile();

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

  const mobile = matchMedia('(max-width: 640px)');
  let iconIntroPending = !mobile.matches;
  const anchor = appointment || actions || document.querySelector('.legal-article .blog-detail-back-link');
  function alignActions() {
    if (!appointment || mobile.matches || !host.classList.contains('read-dropdown')) return;
    const group = appointment.parentElement;
    // Read the site's layout before applying any local block-to-row adjustment.
    group.removeAttribute('data-read-row');
    const display = getComputedStyle(group).display;
    group.toggleAttribute('data-read-contents',display === 'contents');
    if (group === actions && display === 'block') group.dataset.readRow = '';
    host.style.order = getComputedStyle(appointment).order;
  }
  if (appointment) {
    window.addEventListener('resize',alignActions,{passive:true});
    if (navbar) new MutationObserver(alignActions).observe(navbar,{attributes:true,attributeFilter:['class']});
  }
  const origin = document.createComment('mobile language picker');
  host.before(origin);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'read-toggle';
  trigger.setAttribute('aria-controls',strip.id = 'read-languages');
  const translateIcon = label.querySelector('svg').cloneNode(true);
  translateIcon.setAttribute('width','24');
  translateIcon.setAttribute('height','23');
  translateIcon.querySelector('text').setAttribute('fill','var(--read-surface)');
  const current = document.createElement('span');
  trigger.append(translateIcon,current);
  trigger.addEventListener('animationend',event=>{
    if (event.animationName==='read-border-glow') trigger.classList.remove('read-glow-intro');
  });
  function closeMenu(restore = false) {
    trigger.setAttribute('aria-expanded','false');
    if (restore) trigger.focus({preventScroll:true});
  }
  function layout() {
    stop();
    trigger.classList.remove('read-glow-intro');
    closeMenu();
    sticky.classList.remove('read-away');
    const dropdown = !mobile.matches;
    host.classList.toggle('read-dropdown',dropdown);
    if (dropdown) {
      if (anchor) anchor.before(host);
      else (navbar || document.querySelector('.legal-article'))?.prepend(host);
      alignActions();
      bar.prepend(trigger);
    } else {
      trigger.remove();
      host.style.removeProperty('order');
      actions?.removeAttribute('data-read-row');
      appointment?.parentElement?.removeAttribute('data-read-contents');
      origin.after(host);
      requestAnimationFrame(()=>{fit(); reveal(buttons.find(b=>b.lang===picker.value))});
    }
  }
  mobile.addEventListener('change',layout);
  window.addEventListener('resize',()=>{if (host.classList.contains('read-dropdown') === mobile.matches) layout()},{passive:true});
  layout();
  function openMenu() {
    trigger.setAttribute('aria-expanded','true');
    buttons.find(b=>b.lang===picker.value && !b.disabled)?.focus({preventScroll:true});
  }
  trigger.addEventListener('click',()=>trigger.getAttribute('aria-expanded')==='true' ? closeMenu() : openMenu());
  host.addEventListener('keydown',e=>{
    if (!trigger.isConnected) return;
    if (e.key==='Escape') {closeMenu(true);return}
    if (!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    e.preventDefault();
    if (e.target===trigger) return openMenu();
    const enabled = buttons.filter(b=>!b.disabled);
    const i = enabled.indexOf(e.target), n = enabled.length;
    enabled[e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowDown'?1:-1)+n)%n]?.focus();
  });
  // WebKit can blur the active button before delivering a click to another option.
  function closeIfOutside(event) {
    if (!host.contains(event.target)) closeMenu();
  }
  document.addEventListener('pointerdown',closeIfOutside);
  document.addEventListener('focusin',closeIfOutside);
  window.addEventListener('blur',()=>closeMenu());

  function edges() {
    const x = strip.scrollLeft;
    strip.style.setProperty('--fade-start', Math.max(0, Math.min(18,x))+'px');
    strip.style.setProperty('--fade-end', Math.max(0, Math.min(22,strip.scrollWidth-strip.clientWidth-x))+'px');
  }
  function fit() {
    const button = buttons.find(b => b.getAttribute('aria-pressed') === 'true');
    if (trigger.isConnected || !button || !bar.isConnected) return;
    line.style.width = (button.offsetWidth-16)+'px';
    line.style.transform = 'translateX('+(button.offsetLeft+8)+'px)';
    sticky.style.setProperty('--read-height',host.offsetHeight+'px');
    edges();
  }
  function reveal(button) {
    if (trigger.isConnected || !button) return;
    const x = button.offsetLeft-strip.scrollLeft;
    if (x<18 || x+button.offsetWidth>strip.clientWidth-22) {
      strip.scrollTo({left:button.offsetLeft+(button.offsetWidth-strip.clientWidth)/2,
        behavior:motion.matches ? 'instant' : 'smooth'});
    }
  }
  function stop() {
    cancelAnimationFrame(animation);
    bar.classList.remove('read-in-intro');
    translateIcon.classList.remove('read-icon-intro');
  }
  function introduce() {
    if (trigger.isConnected || started || !bar.isConnected || motion.matches || document.hidden) return;
    started = true;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey,'1');
    } catch {}
    bar.classList.add('read-in-intro');
    const start = performance.now(), origin = strip.scrollLeft;
    const max = strip.scrollWidth-strip.clientWidth;
    const shift = origin>max/2 ? -Math.min(origin,96) : Math.min(max-origin,96);
    function tick(now) {
      const t = now-start;
      if (t>=1500 && shift) {
        const p = Math.max(0,Math.min(1,(t-1500)/560,(2800-t)/610));
        strip.scrollLeft = origin+shift*p*p*(3-2*p);
      }
      if (t<3500) animation = requestAnimationFrame(tick);
      else stop();
    }
    animation = requestAnimationFrame(tick);
  }

  let lastLanguage = '';
  function sync() {
    const options = [...picker.options].filter(o=>o.value && !o.hidden);
    // A config or a stored preference alone cannot confirm a second usable language.
    const available = !picker.disabled && !picker.hidden &&
      options.some(o=>o.value==='en' && !o.disabled) &&
      options.some(o=>!/^en(?:-|$)/i.test(o.value) && !o.disabled);
    if (!available) {
      closeMenu();
      stop();
      bar.remove();
      credit.remove();
      host.hidden = true;
      sticky.classList.remove('read-active','read-away');
      sticky.style.removeProperty('--read-height');
      signature = selected = '';
      return;
    }
    const next = JSON.stringify(options.map(o=>[o.value,o.text,o.disabled,o.dir]));
    if (signature !== next) {
      signature = next;
      const focused = document.activeElement?.dataset.locale;
      buttons = options.map(o=>{
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.locale = b.lang = o.value;
        b.textContent = o.text;
        b.dir = o.dir || 'auto';
        b.disabled = o.disabled;
        return b;
      });
      strip.replaceChildren(line,...buttons);
      if (!bar.isConnected) host.prepend(bar);
      host.hidden = false;
      sticky.classList.add('read-active');
      alignActions();
      if (iconIntroPending) {
        iconIntroPending = false;
        if (trigger.isConnected && !motion.matches && !document.hidden) {
          translateIcon.classList.add('read-icon-intro');
          trigger.classList.add('read-glow-intro');
        }
      }
      if (focused) buttons.find(b=>b.lang===focused)?.focus({preventScroll:true});
    }

    const value = picker.value || 'en';
    current.textContent = options.find(o=>o.value===value)?.text || 'English';
    current.lang = value;

    buttons.forEach((b,index)=>{
      b.setAttribute('aria-pressed',String(b.lang===value));
      b.disabled = picker.disabled || options[index].disabled;
    });
    if (status.textContent.trim()) sticky.classList.remove('read-away');
    const msg = source => {
      const text = window.micrositeLanguage?.message?.('header', source) || source;
      const hindi = {'Read in:':'भाषा:', 'Website language':'वेबसाइट की भाषा', 'Translation notice':'अनुवाद संबंधी सूचना'};
      return value==='hi' && text===source ? hindi[source] || text : text;
    };
    const setLabel = (node, text) => { if (node.textContent !== text) node.textContent = text; };
    setLabel(label.querySelector('span'), msg('Read in:'));
    const accessibleName = msg('Website language');
    strip.setAttribute('aria-label', accessibleName);
    trigger.setAttribute('aria-label', accessibleName + ', ' + current.textContent);
    const caption = msg('Translation notice');
    if (notice.textContent !== caption) notice.textContent = caption;
    if (value !== 'en' && document.documentElement.lang === value && googleLocales.includes(value) && creditTarget) {
      if (!mark.hasAttribute('src')) mark.src = logoUrl;
      if (!credit.isConnected) creditTarget.after(credit);
    } else credit.remove();
    fit();
    if (lastLanguage !== document.documentElement.lang) {
      lastLanguage = document.documentElement.lang;
      window.DigiDrReadMore?.init();
    }
    if (selected !== value) {
      selected = value;
      reveal(buttons.find(b=>b.lang===value));
    }
    if (!started) requestAnimationFrame(introduce);
  }

  strip.addEventListener('click',event=>{
    const b = event.target.closest('button');
    if (b && trigger.isConnected) closeMenu(true);
    if (!b || b.disabled || b.lang===picker.value) return;
    reveal(b);
    if (window.micrositeLanguage?.selectLanguage) {
      // Leave pending states and the final selected option to the injected runtime.
      Promise.resolve(window.micrositeLanguage.selectLanguage(b.lang)).then(sync,sync);
    } else {
      picker.value = b.lang;
      picker.dispatchEvent(new Event('change',{bubbles:true}));
      sync();
    }
  });
  strip.addEventListener('scroll',edges,{passive:true});
  // Touch and trackpad scrolling are native. Support dragging with a mouse too.
  let drag;
  strip.addEventListener('pointerdown',event=>{
    if (!trigger.isConnected && event.pointerType==='mouse' && event.button===0) {
      drag = {start:event.clientX, offset:strip.scrollLeft};
    }
  });
  strip.addEventListener('pointermove',event=>{
    if (!drag || !event.buttons) return;
    const delta = event.clientX-drag.start;
    if (Math.abs(delta)>4) {
      strip.setPointerCapture(event.pointerId);
      strip.scrollLeft = drag.offset-delta;
    }
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    strip.addEventListener(type,()=>{drag=null});
  }
  strip.addEventListener('focusin',event=>{
    sticky.classList.remove('read-away');
    if (event.target.matches(':focus-visible')) reveal(event.target);
  });
  // Change sticky top instead of transforming the header, which contains a fixed QR rail.
  window.addEventListener('scroll',()=>{
    const y = Math.max(0,window.scrollY), delta=y-last;
    last=y;
    if (trigger.isConnected || !bar.isConnected || !delta) return;
    stop();
    if (delta*distance<0) distance=0;
    distance+=delta;
    if (y<12 || distance<=-6) {
      sticky.classList.remove('read-away');
      distance=0;
    } else if (y>24 && distance>=12 && !strip.matches(':has(:focus-visible)') && !status.textContent.trim()) {
      sticky.classList.add('read-away');
      distance=0;
    }
  },{passive:true});
  for (const event of ['pointerdown','wheel','keydown']) document.addEventListener(event,stop,{passive:true,capture:true});
  motion.addEventListener('change',()=>{
    stop();
    trigger.classList.remove('read-glow-intro');
  });
  const observer = new MutationObserver(sync);
  observer.observe(picker,{subtree:true,childList:true,characterData:true,attributes:true});
  observer.observe(status,{childList:true,subtree:true,characterData:true});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  picker.addEventListener('change',sync);
  document.addEventListener('site-language-change',sync);
  window.addEventListener('pageshow',sync);
  new ResizeObserver(fit).observe(host);
  document.fonts.ready.then(fit);
  sync();
})();

// Only the site's fixed welcome text may be translated inside chat history.
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('digidr-i18n-config')) return;
  const messages = document.getElementById('chatbotMessages');
  // Only the built-in day marker and decorative assistant icon belong to the interface.
  function bindChatUI(row) {
    if (row.nodeType !== 1) return;
    if (row.matches('.chatbot-divider') && row.textContent === 'Today') {
      window.micrositeLanguage?.setMessage?.(row, 'chatbot', 'Today');
    }
    row.querySelectorAll('.chatbot-msg-avatar img[alt="bot"]').forEach(icon => {
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
    });
  }
  if (messages) {
    Array.from(messages.children).forEach(bindChatUI);
    new MutationObserver(records => {
      for (const record of records) record.addedNodes.forEach(bindChatUI);
    }).observe(messages, {childList: true});
  }
  if (messages) {
    const observer = new MutationObserver(bindGreeting);
    function bindGreeting() {
      const bubble = messages.querySelector('[data-l10n-welcome]');
      if (!bubble) return;
      observer.disconnect();
      // Only the fixed greeting creation branch sets this attribute.
      const source = bubble.dataset.messageSource || bubble.textContent;
      if (source) window.micrositeLanguage?.setMessage?.(bubble, 'chatbot', source);
    }
    observer.observe(messages, {childList:true});
    bindGreeting();
  }

  // Translate only the log label. Leave messages and form values alone.
  function refreshPublicLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const log = document.getElementById('chatbotMessages');
    if (log?.getAttribute('aria-label') === 'Chat messages' || log?.hasAttribute('data-l10n-log-label')) {
      log.setAttribute('data-l10n-log-label','');
      log.setAttribute('aria-label',api.message('chatbot','Chat messages'));
    }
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

  // Restore the generated media labels exactly, keeping video links and analytics intact.
  // QR opens with the current display name. Keep the closed card in sync on later switches.
  document.addEventListener('site-language-change', () => {
    const identity = document.querySelector('#profile-qr .qr-identity');
    if (!identity?.querySelector('strong')?.textContent) return;
    const name = document.querySelector('header .brand-name, h1');
    const role = document.querySelector('header .brand-role');
    identity.querySelector('strong').textContent = name?.textContent.trim() || document.title;
    identity.querySelector('span').textContent = role?.textContent.trim() || '';
  });

  const mediaLabels = new WeakMap();
  function refreshMediaLabels() {
    const api = window.micrositeLanguage;
    if (!api?.message) return;
    const translate = value => api.message('home',value);
    for (const item of document.querySelectorAll('.video-poster, .gallery-item, .gallery-item img')) {
      const attr = item.matches('img') ? 'alt' : 'aria-label';
      const current = item.getAttribute(attr);
      if (!current) continue;
      const state = mediaLabels.get(item);
      const source = state && state.output === current ? state.source : current;
      const photo = /^(Enlarge practice photograph|Practice photograph) (\d+) of (\d+)$/.exec(source);
      const image = /^(Open image:|Enlarge:) (.+)$/.exec(source);
      const video = item.matches('.video-poster') && source.match(/^(.+?) — (.+)$/);
      if (!photo && !image && !video) continue;
      let output = translate(source);
      if (output === source && document.documentElement.lang !== 'en') {
        if (photo) output = translate(photo[1])+' '+photo[2]+' '+translate('of')+' '+photo[3];
        if (image) output = translate(image[1])+' '+translate(image[2]);
        if (video) output = translate(video[1])+' — '+translate(video[2]);
      }
      mediaLabels.set(item,{source,output});
      if (current !== output) item.setAttribute(attr,output);
    }
  }
  document.addEventListener('site-language-change',refreshMediaLabels);
  window.addEventListener('load',refreshMediaLabels,{once:true});
  refreshMediaLabels();

  // Preserve practice-guide checkboxes and localize only their public labels.
  const topics = [...document.querySelectorAll('.guide-picker input[type="checkbox"]')].map(input => {
    const name = input.getAttribute('aria-label') || '';
    return {input, name, subject:name.replace(/^Discuss this topic:\s*/, '')};
  });
  if (topics.length) {
    function refreshGuide() {
      const api = window.micrositeLanguage;
      if (!api?.message) return;
      const tr = text => api.message('home',text);
      for (const {input,name,subject} of topics) {
        if (name === subject) continue;
        const full = tr(name);
        input.setAttribute('aria-label',full !== name || document.documentElement.lang === 'en'
          ? full : tr('Discuss this topic:')+' '+tr(subject));
      }
      for (const output of document.querySelectorAll('.guide-summary output')) {
        const boxes = topics.filter(({input})=>output.closest('section')?.contains(input));
        if (!boxes.length) continue;
        const n = boxes.filter(({input})=>input.checked).length;
        const source = n+' of '+boxes.length+' selected';
        const full = tr(source);
        const value = full !== source ? full : n+' '+tr('of')+' '+boxes.length+' '+tr('selected');
        if (output.textContent !== value) output.textContent = value;
      }
    }
    for (const {input} of topics) input.addEventListener('change',refreshGuide);
    document.addEventListener('site-language-change',refreshGuide);
    window.addEventListener('pageshow',refreshGuide);
    refreshGuide();
  }

  // Keep the booking date value and the numeric year unchanged.
  const title = document.querySelector('[data-cal-title]');
  if (!title) return;
  let source, rendered;
  function translateMonth() {
    if (title.textContent !== rendered) source = title.textContent;
    rendered = source.replace(/^([A-Za-z]+)(\s+\d{4})$/, (_,month,year) =>
      (window.micrositeLanguage?.message?.('calendar',month) || month) + year);
    if (title.textContent !== rendered) title.textContent = rendered;
  }
  new MutationObserver(translateMonth).observe(title,{childList:true,characterData:true,subtree:true});
  document.addEventListener('site-language-change',translateMonth);
  translateMonth();
}, {once:true});
