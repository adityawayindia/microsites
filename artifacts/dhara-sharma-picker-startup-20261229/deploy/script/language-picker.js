// Presentation only. The injected DigiDr runtime owns catalogs, eligibility and language state.
(() => {
  'use strict';
  const script = document.currentScript;
  const picker = document.getElementById('siteLanguage');
  if (!picker || picker.dataset.boundRibbon) return;
  picker.dataset.boundRibbon = 'true';
  const host = picker.closest('.language-picker');
  const initial = document.querySelector('[data-read-start]');
  if (!document.getElementById('digidr-i18n-config')) {
    initial?.remove();
    host.remove();
    return;
  }
  const header = host.closest('.site-header');
  if (initial) window.addEventListener('load',()=>{
    if (!window.micrositeLanguage?.selectLanguage) initial.remove();
  },{once:true});
  const sticky = header || host;
  const scope = document.body.dataset.micrositeid || document.body.dataset.slug;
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
  mark.src = new URL('../assets/google-translate-attribution.svg', script.src).href;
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

  const mobile = matchMedia('(max-width: 640px)');
  let iconIntroPending = !mobile.matches;
  const anchor = header?.querySelector('.nav-actions') || document.querySelector('.legal-article .blog-detail-back-link');
  const origin = document.createComment('mobile language picker');
  host.before(origin);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'read-toggle';
  trigger.setAttribute('aria-controls',strip.id = 'read-languages');
  const translateIcon = label.querySelector('svg').cloneNode(true);
  translateIcon.setAttribute('width','24');
  translateIcon.setAttribute('height','23');
  translateIcon.querySelector('text').setAttribute('fill','#fff');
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
      else (header?.querySelector('.navbar') || document.querySelector('.legal-article'))?.prepend(host);
      bar.prepend(trigger);
    } else {
      trigger.remove();
      origin.after(host);
      requestAnimationFrame(()=>{fit(); reveal(buttons.find(b=>b.lang===picker.value))});
    }
  }
  mobile.addEventListener('change',layout);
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
    if (initial?.open && !initial.contains(event.target)) initial.open = false;
    if (!host.contains(event.target)) closeMenu();
  }
  initial?.addEventListener('keydown',event=>{
    if (event.key==='Escape') initial.open = false;
  });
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
    // Keep the first-paint control until the runtime supplies its definitive options.
    const replacing = initial?.isConnected && picker.options.length > 0;
    const openEarly = replacing && initial.open;
    const focusedEarly = replacing && initial.contains(document.activeElement);
    if (replacing) initial.remove();
    const available = options.some(o=>o.value!=='en') && options.length>1;
    if (!available) {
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
      if (iconIntroPending) {
        iconIntroPending = false;
        if (trigger.isConnected && !motion.matches && !document.hidden) {
          translateIcon.classList.add('read-icon-intro');
          trigger.classList.add('read-glow-intro');
        }
      }
      if (focused) buttons.find(b=>b.lang===focused)?.focus({preventScroll:true});
    }
    strip.setAttribute('aria-label',picker.getAttribute('aria-label') || 'Website language');
    const value = picker.value || 'en';
    current.textContent = options.find(o=>o.value===value)?.text || 'English';
    current.lang = value;
    trigger.setAttribute('aria-label',strip.getAttribute('aria-label')+', '+current.textContent);
    buttons.forEach((b,index)=>{
      b.setAttribute('aria-pressed',String(b.lang===value));
      b.disabled = picker.disabled || options[index].disabled;
    });
    if (status.textContent.trim()) sticky.classList.remove('read-away');
    const caption = value==='hi' ? 'अनुवाद संबंधी सूचना' : 'Translation notice';
    if (notice.textContent !== caption) notice.textContent = caption;
    if (document.documentElement.lang !== 'en' && value!=='en' && creditTarget && !credit.isConnected) creditTarget.after(credit);
    if (value==='en' || document.documentElement.lang==='en') credit.remove();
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
    if (trigger.isConnected) {
      if (openEarly) openMenu();
      else if (focusedEarly) trigger.focus({preventScroll:true});
    }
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
  // Dhara's supplemental Hindi strings for UI not present in the published manifest.
  // Prefer the server's translations whenever a source has already been translated.
  const ui = new Map([
[
"Dr. Dhara Sharma",
"डॉ. धारा शर्मा"
],
[
"Dhara Sharma.",
"धारा शर्मा।"
],
[
"Dhara Sharma",
"धारा शर्मा"
],
[
"© 2026 Dr.",
"© 2026 डॉ."
],
[
"Regd No:",
"पंजीकरण संख्या:"
],
[
"Offline",
"ऑफ़लाइन"
],
[
"Online",
"ऑनलाइन"
],
[
"1 mode",
"1 तरीका"
],
[
"Not Enabled",
"उपलब्ध नहीं"
],
[
"Phone number: NA",
"फ़ोन नंबर उपलब्ध नहीं है"
],
[
"Email: NA",
"ईमेल उपलब्ध नहीं है"
],
[
"Read Less",
"कम पढ़ें"
],
[
"Read More",
"और पढ़ें"
],
[
"Read in:",
"भाषा:"
],
[
"Website language",
"वेबसाइट की भाषा"
],
[
"Website language, हिन्दी",
"वेबसाइट की भाषा, हिन्दी"
],
[
"Call not enabled",
"कॉल उपलब्ध नहीं है"
],
[
", MBBS, MS ENT, FHNS Australia,DY Patil University, School of Medicine",
", एमबीबीएस, एमएस ईएनटी, एफएचएनएस (ऑस्ट्रेलिया), डी वाई पाटिल विश्वविद्यालय, चिकित्सा विद्यालय"
],
[
"10641, MCI",
"10641, एमसीआई"
],
[
", Registration No.",
", पंजीकरण संख्या"
],
[
". It is hosted on technology provided by DigiDr (digidr.app).",
"। यह वेबसाइट DigiDr (digidr.app) की तकनीक पर होस्ट की गई है।"
],
[
"To use any of these rights, write to Dr.",
"इनमें से किसी भी अधिकार का उपयोग करने के लिए डॉ."
],
[
"using the details below, or to DigiDr at",
"को नीचे दिए गए पते पर या DigiDr को इस ईमेल पते पर लिखें"
],
[
"Ask Doctor",
"डॉक्टर से पूछें"
],
[
"Assistant",
"सहायक"
],
[
"Today",
"आज"
],
[
"Hi there! 👋 I'm your Assistant. How can I help you today?",
"नमस्ते! 👋 मैं आपका सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?"
],
[
"Type your message…",
"अपना संदेश लिखें…"
],
[
"Informational only, not medical advice.",
"यह सिर्फ़ जानकारी है, चिकित्सा सलाह नहीं।"
],
[
"Consult your doctor",
"अपने डॉक्टर से सलाह लें"
],
[
"Open Assistant",
"सहायक खोलें"
],
[
"Close Assistant",
"सहायक बंद करें"
],
[
"Assistant chat window",
"सहायक से बातचीत"
],
[
"1 new message",
"1 नया संदेश"
],
[
"Close chat",
"चैट बंद करें"
],
[
"Send message",
"संदेश भेजें"
],
[
"bot",
"सहायक"
],
[
"Thanks for your message! My team will get back to you shortly. For immediate assistance, please call or visit my support page.",
"आपके संदेश के लिए धन्यवाद! मेरी टीम जल्द आपसे संपर्क करेगी। तुरंत सहायता के लिए कॉल करें या मेरे सहायता पेज पर जाएँ।"
],
[
"Sorry, I'm having trouble responding right now. Please call or visit my support page for immediate assistance.",
"क्षमा करें, अभी उत्तर देने में समस्या आ रही है। तुरंत सहायता के लिए कॉल करें या मेरे सहायता पेज पर जाएँ।"
],
[
"Show doctor QR code",
"डॉक्टर का क्यूआर कोड दिखाएँ"
],
[
"Know Your Doctor",
"अपने डॉक्टर को जानें"
],
[
"View QR code",
"क्यूआर कोड देखें"
],
[
"Close QR code",
"क्यूआर कोड बंद करें"
],
[
"QR Code",
"क्यूआर कोड"
],
[
"QR",
"क्यूआर"
],
[
"KYD-QR Studio",
"केवाईडी-क्यूआर स्टूडियो"
],
[
"Your Professional Identity for every touchpoint",
"हर संपर्क के लिए आपकी पेशेवर पहचान"
],
[
"Doctor profile QR code",
"डॉक्टर की प्रोफ़ाइल का क्यूआर कोड"
],
[
"Loading QR code…",
"क्यूआर कोड लोड हो रहा है…"
],
[
"QR code unavailable. Close this window and use Share Profile instead.",
"क्यूआर कोड उपलब्ध नहीं है। यह विंडो बंद करके प्रोफ़ाइल साझा करें।"
],
[
"Share QR code",
"क्यूआर कोड साझा करें"
],
[
"Download QR code",
"क्यूआर कोड डाउनलोड करें"
],
[
"Download",
"डाउनलोड करें"
],
[
"Back to QR code",
"क्यूआर कोड पर लौटें"
],
[
"Choose a format",
"फ़ॉर्मैट चुनें"
],
[
"QR image copied. Paste it into your message.",
"क्यूआर की तस्वीर कॉपी हो गई। इसे अपने संदेश में पेस्ट करें।"
],
[
"Sharing is unavailable. Download the QR code and attach it to your message.",
"साझा करना उपलब्ध नहीं है। क्यूआर कोड डाउनलोड करके अपने संदेश में जोड़ें।"
],
[
"Couldn’t save the complete card. Check that the photo is available and try again.",
"पूरा कार्ड सेव नहीं हुआ। फ़ोटो उपलब्ध है या नहीं, जाँचकर फिर कोशिश करें।"
],
[
"The ENT edition",
"कान, नाक और गला विशेषांक"
],
[
"By DigiDr",
"DigiDr की प्रस्तुति"
],
[
"MYTH",
"मिथक"
],
[
"4 ENT myths.",
"ईएनटी के 4 मिथक।"
],
[
"Big surprises.",
"चौंकाने वाले तथ्य।"
],
[
"Your ears, nose & throat. Clearer facts.",
"कान, नाक और गले के बारे में सही जानकारी।"
],
[
"Pick a myth. See what the evidence says.",
"एक मिथक चुनें और जानें कि प्रमाण क्या कहते हैं।"
],
[
"No timer. Your pace.",
"कोई समय सीमा नहीं। अपनी गति से पढ़ें।"
],
[
"Short answers. Trusted sources.",
"छोटे जवाब। भरोसेमंद स्रोत।"
],
[
"Top",
"प्रमुख"
],
[
"Mine",
"मेरे"
],
[
"Show all 4",
"सभी 4 देखें"
],
[
"CARD",
"कार्ड"
],
[
"Tap to discover",
"जानने के लिए टैप करें"
],
[
"A myth, uncovered",
"मिथक की सच्चाई"
],
[
"Discovered · explore again",
"देख चुके हैं · फिर देखें"
],
[
"Upvote",
"वोट दें"
],
[
"Upvoted",
"वोट दिया"
],
[
"THE MYTH",
"मिथक"
],
[
"Replay scene",
"दृश्य फिर देखें"
],
[
"A LITTLE CURIOSITY",
"ज़रा सोचिए"
],
[
"A TIMELY FACT",
"समय पर ज़रूरी जानकारी"
],
[
"One tap. A clearer picture.",
"एक टैप से बात समझें।"
],
[
"Let’s uncover the facts.",
"आइए तथ्य जानें।"
],
[
"Reveal the facts",
"तथ्य जानें"
],
[
"A short explanation. Sources included.",
"स्रोतों सहित संक्षिप्त जानकारी।"
],
[
"Previous",
"पिछला"
],
[
"4 myths",
"4 मिथक"
],
[
"of",
"में से"
],
[
"Next myth",
"अगला मिथक"
],
[
"Swipe a card or choose a number. No rush.",
"कार्ड स्वाइप करें या अंक चुनें। आराम से पढ़ें।"
],
[
"Heard a myth we haven’t busted?",
"कोई और मिथक सुना है?"
],
[
"Add your question. Find it under Mine.",
"अपना सवाल जोड़ें। इसे ‘मेरे’ में देखें।"
],
[
"Add your myth",
"अपना मिथक जोड़ें"
],
[
"Ear, nose and throat education for adults.",
"वयस्कों के लिए कान, नाक और गले की जानकारी।"
],
[
"Reduced motion",
"कम गति"
],
[
"Pause motion",
"गति रोकें"
],
[
"Resume motion",
"गति फिर शुरू करें"
],
[
"About the facts",
"तथ्यों के बारे में"
],
[
"Interactive preview · Votes and saved myths stay on this device. No community totals or doctor replies are simulated.",
"पूर्वावलोकन · वोट और सहेजे मिथक इसी डिवाइस पर रहते हैं। समुदाय के कुल वोट या डॉक्टर के जवाब का अनुकरण नहीं होता।"
],
[
"MYTH BUSTED",
"मिथक का खंडन"
],
[
"A closer look",
"विस्तार से जानें"
],
[
"Discuss with your doctor",
"अपने डॉक्टर से चर्चा करें"
],
[
"Sources:",
"स्रोत"
],
[
"Evidence checked; awaiting ENT specialist review",
"प्रमाण जाँचे गए हैं। ईएनटी विशेषज्ञ की समीक्षा बाकी है।"
],
[
"Explore again",
"फिर देखें"
],
[
"Next discovery",
"अगला तथ्य"
],
[
"Hide facts",
"तथ्य छिपाएँ"
],
[
"Choose a myth to bust",
"एक मिथक चुनें"
],
[
"Pick any of the 4. There’s no wrong place to start.",
"चार में से कोई भी चुनें। कहीं से भी शुरू करें।"
],
[
"Your curiosity belongs here.",
"अपनी जिज्ञासा यहाँ रखें।"
],
[
"Something you heard. Something you wonder. Start with a question.",
"कुछ सुना है या मन में कोई संदेह है? सवाल से शुरुआत करें।"
],
[
"What myth have you heard?",
"आपने क्या मिथक सुना है?"
],
[
"I’ve heard that… Is that really true?",
"मैंने सुना है कि… क्या यह सच है?"
],
[
"Keep it general. Leave out personal health details.",
"सामान्य सवाल लिखें। निजी स्वास्थ्य जानकारी न दें।"
],
[
"What would you like to do with it?",
"आप क्या करना चाहते हैं?"
],
[
"Ask my doctor",
"अपने डॉक्टर से पूछें"
],
[
"A question for my next visit.",
"अगली मुलाकात के लिए सवाल।"
],
[
"Suggest a future topic",
"आगे के लिए विषय सुझाएँ"
],
[
"Allow a deidentified topic after review.",
"समीक्षा के बाद पहचान हटाकर विषय के उपयोग की अनुमति दें।"
],
[
"In this preview, your myth is saved only on this device. It is not sent to a doctor or published. You can copy it to take to your next visit.",
"इस पूर्वावलोकन में मिथक केवल इसी डिवाइस पर सहेजा जाता है। यह डॉक्टर को भेजा या प्रकाशित नहीं होता। अगली मुलाकात के लिए इसे कॉपी कर सकते हैं।"
],
[
"View Mine",
"मेरे सवाल देखें"
],
[
"Save my myth",
"मेरा मिथक सहेजें"
],
[
"Submit my myth",
"मेरा मिथक भेजें"
],
[
"Add a little more detail — at least 10 characters.",
"थोड़ा और विवरण दें। कम से कम 10 अक्षर लिखें।"
],
[
"Your myths",
"आपके मिथक"
],
[
"Questions you’ve saved for your doctor.",
"डॉक्टर के लिए सहेजे गए सवाल।"
],
[
"Add a myth",
"मिथक जोड़ें"
],
[
"YOUR MYTH",
"आपका मिथक"
],
[
"Saved on this device",
"इस डिवाइस पर सहेजा गया"
],
[
"A topic you’d like explained.",
"विषय जिसे आप समझना चाहते हैं।"
],
[
"A question to take to your doctor.",
"डॉक्टर से पूछने का सवाल।"
],
[
"Copy question",
"सवाल कॉपी करें"
],
[
"Remove local copy",
"स्थानीय प्रति हटाएँ"
],
[
"Preview: saved only in this browser. Nothing has been sent to a doctor.",
"पूर्वावलोकन में केवल इस ब्राउज़र में सहेजा गया है। डॉक्टर को कुछ नहीं भेजा गया है।"
],
[
"Saved under Mine on this device.",
"इस डिवाइस पर ‘मेरे’ में सहेजा गया।"
],
[
"Question copied.",
"सवाल कॉपी किया गया।"
],
[
"Copy your question",
"अपना सवाल कॉपी करें"
],
[
"Select the text below and copy it.",
"नीचे का पाठ चुनकर कॉपी करें।"
],
[
"A little context matters.",
"कुछ ज़रूरी जानकारी।"
],
[
"Curated for curiosity.",
"आपकी जिज्ञासा के लिए चुने गए विषय।"
],
[
"These 4 ENT topics are an editorial selection, not a ranking from a patient survey. Top is the featured collection; vote ranks reflect the available counts. “Card 01” describes its position in the deck.",
"ये 4 ईएनटी विषय संपादकीय चयन हैं। इनका क्रम रोगी सर्वेक्षण पर आधारित नहीं है। ‘प्रमुख’ में चुने हुए विषय हैं। वोट का क्रम उपलब्ध गिनती से तय होता है। ‘कार्ड 01’ उसका स्थान बताता है।"
],
[
"Evidence you can open.",
"प्रमाण के लिंक देखें।"
],
[
"Each answer links to a source from a professional medical organization or clinical guideline. The explanations have linked evidence and await ENT specialist review. They are general education, not a diagnosis or a personal treatment plan.",
"हर उत्तर में चिकित्सा संगठन या चिकित्सकीय दिशानिर्देश का लिंक है। इन स्पष्टीकरणों के प्रमाण दिए गए हैं और ईएनटी विशेषज्ञ की समीक्षा बाकी है। यह सामान्य जानकारी है, निदान या निजी उपचार योजना नहीं।"
],
[
"A vote means “worth exploring.”",
"वोट का मतलब है “जानने योग्य”।"
],
[
"It does not mean that the myth is true.",
"इसका मतलब यह नहीं कि मिथक सच है।"
],
[
"Preview counts begin at zero and reflect only your choices on this device.",
"पूर्वावलोकन में गिनती शून्य से शुरू होती है और केवल इस डिवाइस के आपके विकल्प दिखाती है।"
],
[
"Your privacy.",
"आपकी गोपनीयता।"
],
[
"This preview has no account, analytics, third-party tracker or server submission. Votes, discoveries and saved myths use this browser’s local storage. Anyone with access to the same browser can see saved myths.",
"इस पूर्वावलोकन में खाता, विश्लेषण या तीसरे पक्ष का ट्रैकर नहीं है। सर्वर पर कुछ नहीं भेजा जाता। वोट, देखे गए तथ्य और सहेजे मिथक इसी ब्राउज़र में रहते हैं। इस ब्राउज़र का उपयोग करने वाला कोई भी व्यक्ति सहेजे गए मिथक देख सकता है।"
],
[
"Animate the sound emblem",
"ध्वनि चिह्न को गतिशील करें"
],
[
"Replay the Myth Busters celebration",
"मिथक उत्सव फिर देखें"
],
[
"ENT myth collections",
"ईएनटी मिथक संग्रह"
],
[
"Choose your myth collection",
"मिथक संग्रह चुनें"
],
[
"Choose a myth",
"मिथक चुनें"
],
[
"Close",
"बंद करें"
],
[
"Upvote this topic as worth exploring",
"इस विषय को जानने योग्य मानकर वोट दें"
],
[
"Remove upvote from this topic as worth exploring",
"इस विषय से अपना वोट हटाएँ"
],
[
"Upvoted as worth exploring.",
"जानने योग्य विषय को वोट दिया।"
],
[
"Upvote removed.",
"वोट हटा दिया।"
],
[
"ASSESS",
"जाँचें"
],
[
"BREATHING",
"साँस"
],
[
"CARE",
"देखभाल"
],
[
"CAUSE",
"कारण"
],
[
"CHECK",
"जाँच"
],
[
"COLOUR IS NOT A PRESCRIPTION",
"रंग से दवा तय नहीं होती"
],
[
"DECONGESTANT",
"नाक खोलने का"
],
[
"DIRECTIONS",
"निर्देश"
],
[
"DISTILLED",
"आसुत"
],
[
"DURATION",
"अवधि"
],
[
"EAR CARE",
"कान की देखभाल"
],
[
"EXAM",
"जाँच"
],
[
"FIRST AID",
"प्राथमिक मदद"
],
[
"GET URGENT HELP TODAY",
"आज ही तुरंत मदद लें"
],
[
"HEARING",
"श्रवण"
],
[
"HELP",
"मदद"
],
[
"HISTORY",
"इतिहास"
],
[
"KEEP OBJECTS OUT OF THE CANAL",
"कान में चीज़ें न डालें"
],
[
"MANAGE",
"सँभालें"
],
[
"NO PAIN DOES NOT MEAN NO RISK",
"दर्द न हो तब भी खतरा है"
],
[
"OVERUSE CAN WORSEN BLOCKAGE",
"अति से रुकावट बढ़ सकती है"
],
[
"PAIN DOES NOT DECIDE THE CAUSE",
"दर्द से कारण तय नहीं होता"
],
[
"PAUSE",
"विराम"
],
[
"PLAN",
"योजना"
],
[
"POSITION",
"स्थिति"
],
[
"PRESSURE",
"दबाव"
],
[
"READ LABEL",
"लेबल पढ़ें"
],
[
"REVIEW",
"समीक्षा"
],
[
"RINSE WATER",
"धुलाई का पानी"
],
[
"SLEEP",
"नींद"
],
[
"SNORING CAN DESERVE A REVIEW",
"खर्राटों की जाँच कराएँ"
],
[
"SPRAY",
"स्प्रे"
],
[
"STERILE",
"जीवाणुरहित"
],
[
"SUPPORT CAN MAKE A DIFFERENCE",
"सहायता से फ़र्क संभव है"
],
[
"SUPPORT",
"सहयोग"
],
[
"SYMPTOMS",
"लक्षण"
],
[
"TODAY",
"आज"
],
[
"URGENT",
"तुरंत"
],
[
"VOICE REST",
"आवाज़ को आराम"
],
[
"WHISPERING CAN STRAIN THE VOICE",
"फुसफुसाने से भी ज़ोर पड़ता है"
],
[
"WRITE",
"लिखें"
],
[
"Chat messages",
"चैट संदेश"
],
[
"Type your message",
"अपना संदेश लिखें"
],
[
"Pause animation",
"एनीमेशन रोकें"
],
[
"Resume animation",
"एनीमेशन चालू करें"
],
[
"Replay the celebration",
"उत्सव फिर देखें"
],
[
"Tap the sound emblem to celebrate",
"उत्सव के लिए ध्वनि चिह्न दबाएँ"
],
[
"DRINKING-SAFE ≠ RINSE-SAFE",
"पेयजल ≠ धुलाई का पानी"
],
[
"LEAN FORWARD, NOT BACK",
"आगे झुकें, पीछे नहीं"
],
[
"Back to first",
"पहले पर लौटें"
],
[
"Square",
"वर्गाकार"
],
[
"Portrait",
"खड़ा"
],
[
"Story / Status",
"स्टोरी / स्टेटस"
],
[
"Pin",
"पिन"
],
[
"Wide",
"चौड़ा"
],
[
"Myth Busters",
"मिथक भंजक"
],
[
"Upvote means this topic is worth exploring, not that you agree with the myth",
"वोट का अर्थ है कि यह विषय जानने योग्य है। यह मिथक से सहमति नहीं दर्शाता।"
],
[
"Discover the facts",
"तथ्य जानें"
],
[
"Your device’s reduced motion setting is enabled.",
"आपके डिवाइस पर कम गति की सेटिंग चालू है।"
],
[
"Close dialog",
"संवाद बंद करें"
],
[
"All 4 ENT myths",
"ईएनटी के सभी 4 मिथक"
],
[
"Discovered",
"देख लिया"
],
[
"It does not mean that the myth is true. Preview counts begin at zero and reflect only your choices on this device.",
"इसका मतलब यह नहीं कि मिथक सच है। पूर्वावलोकन में गिनती शून्य से शुरू होती है और केवल इस डिवाइस के आपके विकल्प दिखाती है।"
],
[
"A small ear and sound mark for ENT Myth Busters",
"ईएनटी मिथक भंजक के लिए कान और ध्वनि का छोटा चिह्न"
],
[
"Your vote is kept for this visit. Device storage is unavailable.",
"डिवाइस में जगह उपलब्ध नहीं है। आपका वोट इस बार के लिए रखा गया है।"
],
[
"Saved under Mine for this visit. Copy your question before closing this page.",
"सवाल इस बार के लिए ‘मेरे’ में सहेजा गया। पेज बंद करने से पहले इसे कॉपी करें।"
],
[
"Removed for this visit. Browser storage could not be updated.",
"इस बार के लिए हटाया गया। ब्राउज़र में बदलाव सहेजा नहीं जा सका।"
]
]);
  const widget = document.querySelector('digidr-ent-myths');
  const myths = widget ? new Map([
[
"EARWAX & EVERYDAY EAR CARE",
"कान का मैल और रोज़ की देखभाल"
],
[
"Cotton buds are the safest way to remove earwax.",
"कॉटन बड से कान का मैल निकालना सबसे सुरक्षित है।"
],
[
"Adults · Earwax and ear-canal care",
"वयस्क · कान का मैल और नली की देखभाल"
],
[
"A clean-looking ear is not the same as a healthy ear.",
"साफ़ दिखने वाला कान हमेशा स्वस्थ हो, यह ज़रूरी नहीं।"
],
[
"Ear canals usually clean themselves.",
"कान की नली आम तौर पर खुद साफ़ होती है।"
],
[
"Earwax helps protect and lubricate the ear canal, and usually moves out naturally. Cotton buds can push wax deeper, worsen a blockage or injure the ear canal and eardrum. A blocked feeling does not prove that wax is the cause. Persistent symptoms or hearing changes deserve an assessment rather than repeated probing.",
"कान का मैल नली की रक्षा करता है, उसमें चिकनाई बनाए रखता है और आम तौर पर अपने आप बाहर निकलता है। कॉटन बड मैल को और अंदर धकेल सकती है, रुकावट बढ़ा सकती है या नली और कान के पर्दे को चोट पहुँचा सकती है। कान बंद लगने की वजह हमेशा मैल नहीं होती। लक्षण बने रहें या सुनने में बदलाव हो तो बार-बार कान कुरेदने की जगह जाँच कराएँ।"
],
[
"The outer ear can be cleaned gently without inserting objects into the canal. Suitable wax treatment depends on your ear history. A previous operation, a hole in the eardrum, discharge or pain can change which methods are appropriate; check before trying drops or irrigation.",
"कान की नली में कुछ डाले बिना बाहरी हिस्सा धीरे से साफ़ कर सकते हैं। मैल का उचित उपचार कान की पिछली समस्याओं पर निर्भर है। पहले ऑपरेशन हुआ हो, पर्दे में छेद हो, कान बहता हो या दर्द हो तो उपचार बदल सकता है। बूँदें डालने या पानी से सफ़ाई से पहले सलाह लें।"
],
[
"Keep cotton buds out of the ear canal. Ask a clinician how to manage persistent blockage, pain or hearing changes safely.",
"कॉटन बड कान की नली में न डालें। कान बंद रहे, दर्द हो या सुनने में बदलाव हो तो सुरक्षित देखभाल के लिए डॉक्टर से पूछें।"
],
[
"ENT Health · Earwax care",
"ENT Health · कान के मैल की देखभाल"
],
[
"ENT Health · Earwax do’s and don’ts",
"ENT Health · क्या करें, क्या न करें"
],
[
"Earwax and the urge to clean inside.",
"कान के अंदर सफ़ाई करने की इच्छा"
],
[
"The belief that a cotton bud is the safest way to remove earwax.",
"यह धारणा कि मैल निकालने के लिए कॉटन बड सबसे सुरक्षित है।"
],
[
"Objects can push wax deeper or injure the ear.",
"चीज़ें मैल अंदर धकेल सकती हैं या चोट पहुँचा सकती हैं।"
],
[
"Suitable ear care depends on symptoms and the condition of the ear.",
"देखभाल लक्षणों और कान की स्थिति पर निर्भर है।"
],
[
"SUDDEN HEARING CHANGE",
"सुनने में अचानक बदलाव"
],
[
"Sudden hearing loss is just a blocked ear and can wait.",
"अचानक कम सुनाई देना बस कान बंद होना है, जाँच बाद में भी हो सकती है।"
],
[
"Adults · Sudden hearing loss · Act promptly",
"वयस्क · अचानक कम सुनाई देना · तुरंत कदम उठाएँ"
],
[
"A blocked feeling can hide a time-sensitive hearing problem.",
"कान बंद लगने के पीछे ऐसी समस्या हो सकती है जिसमें समय अहम है।"
],
[
"Sudden hearing loss needs urgent medical assessment.",
"अचानक कम सुनाई देने पर तुरंत चिकित्सकीय जाँच ज़रूरी है।"
],
[
"A sudden drop in hearing can feel like a blocked ear, but it may involve the inner ear rather than wax. It can happen in one or both ears and may come with ringing or dizziness. Prompt assessment matters because delaying diagnosis and treatment can reduce the chance of recovery. Do not wait for spontaneous improvement.",
"अचानक सुनने की क्षमता घटने पर कान बंद लग सकता है। कारण मैल की जगह भीतरी कान की समस्या हो सकती है। ऐसा एक या दोनों कानों में हो सकता है और साथ में घंटी बजने जैसी आवाज़ या चक्कर भी आ सकते हैं। पहचान और इलाज में देर होने से ठीक होने की संभावना घट सकती है। अपने आप सुधार का इंतज़ार न करें।"
],
[
"An examination and hearing tests help distinguish a blockage from other causes. The sensation of fullness cannot make that distinction. This card is not a hearing test, and it cannot predict recovery or select treatment for an individual person.",
"कान और सुनने की क्षमता की जाँच से रुकावट और अन्य कारणों का अंतर पता चलता है। केवल कान भरा लगने से यह अंतर नहीं पता चलता। यह कार्ड सुनने की जाँच नहीं करता और किसी व्यक्ति के ठीक होने का अनुमान या उपचार तय नहीं कर सकता।"
],
[
"Seek urgent medical help now and explain when the hearing changed. Do not delay assessment while trying to clear presumed wax at home.",
"अभी तत्काल चिकित्सा सहायता लें और बताएँ कि सुनने में बदलाव कब आया। मैल समझकर घर पर सफ़ाई करने में जाँच न टालें।"
],
[
"NIDCD · Sudden hearing loss",
"NIDCD · अचानक कम सुनाई देना"
],
[
"NHS · Urgent hearing changes",
"NHS · सुनने में बदलाव पर तत्काल सहायता"
],
[
"Get urgent help for sudden hearing loss",
"अचानक कम सुनाई दे तो तुरंत मदद लें"
],
[
"Seek urgent medical help now for sudden hearing loss in one or both ears and ask to be assessed today. Do not wait for wax remedies or spontaneous improvement.",
"एक या दोनों कानों में अचानक कम सुनाई दे तो अभी चिकित्सकीय सहायता लें और आज ही जाँच का अनुरोध करें। मैल के इलाज या अपने आप सुधार का इंतज़ार न करें।"
],
[
"Sudden hearing loss needs urgent attention.",
"अचानक कम सुनाई देने पर तुरंत ध्यान दें।"
],
[
"A new loss of hearing can feel like a blocked ear.",
"अचानक कम सुनाई देने पर कान बंद लग सकता है।"
],
[
"Sudden hearing loss is a medical emergency.",
"अचानक सुनने की क्षमता घटना एक आपात स्थिति है।"
],
[
"Urgent medical assessment matters; a wax explanation should not be assumed.",
"तुरंत जाँच ज़रूरी है। इसे केवल मैल न समझें।"
],
[
"LOUD SOUND & HEARING",
"तेज़ आवाज़ और सुनने की क्षमता"
],
[
"Loud music is safe as long as your ears do not hurt.",
"कान में दर्द न हो तो तेज़ संगीत सुरक्षित है।"
],
[
"Adults · Music and noise exposure",
"वयस्क · संगीत और शोर"
],
[
"Pain is not a reliable volume meter.",
"दर्द से आवाज़ का सुरक्षित स्तर पता नहीं चलता।"
],
[
"Hearing damage can happen before you notice it.",
"नुकसान का पता लगने से पहले ही सुनने की क्षमता घट सकती है।"
],
[
"Loud sound can damage hearing even when it does not feel painful. Risk depends on how loud the sound is, how long it lasts and repeated exposure. Damage may build gradually and go unnoticed at first. Lowering the volume, taking listening breaks and using suitable hearing protection can help reduce the risk.",
"तेज़ आवाज़ बिना दर्द के भी सुनने की क्षमता को नुकसान पहुँचा सकती है। जोखिम आवाज़ की तीव्रता, अवधि और बार-बार उसके संपर्क में आने पर निर्भर है। नुकसान धीरे-धीरे बढ़ सकता है और शुरू में पता नहीं चलता। आवाज़ कम करने, बीच में विराम लेने और कानों की उचित सुरक्षा से जोखिम घट सकता है।"
],
[
"A single very loud event can cause injury, while repeated exposure can cause gradual loss. Feeling comfortable or noticing that temporary muffling has cleared does not prove there was no damage. This card does not measure your headphone output or provide a personal safe limit.",
"एक बार बहुत तेज़ आवाज़ भी चोट पहुँचा सकती है। बार-बार शोर से धीरे-धीरे सुनना कम हो सकता है। असुविधा न होना या थोड़ी देर बाद फिर साफ़ सुनाई देना नुकसान न होने का प्रमाण नहीं है। यह कार्ड हेडफ़ोन की आवाज़ नहीं मापता और निजी सुरक्षित सीमा नहीं बताता।"
],
[
"Use lower listening levels and take breaks from loud sound. Seek urgent medical assessment for sudden hearing loss, including after noise exposure.",
"कम आवाज़ में सुनें और तेज़ शोर से बीच-बीच में विराम लें। अचानक कम सुनाई दे तो तुरंत जाँच कराएँ, भले ही ऐसा शोर के बाद हुआ हो।"
],
[
"NIDCD · Noise and hearing",
"NIDCD · शोर और सुनना"
],
[
"WHO · Safe listening",
"WHO · सुरक्षित तरीके से सुनना"
],
[
"Loud music without an obvious warning.",
"तेज़ संगीत का खतरा हमेशा महसूस नहीं होता।"
],
[
"The belief that sound is safe whenever the ears do not hurt.",
"यह धारणा कि दर्द न हो तो आवाज़ सुरक्षित है।"
],
[
"Sound can damage hearing without causing pain.",
"बिना दर्द भी सुनने की क्षमता घट सकती है।"
],
[
"Loudness and exposure time both matter for hearing protection.",
"सुरक्षा के लिए आवाज़ का स्तर और अवधि दोनों अहम हैं।"
],
[
"TINNITUS & SUPPORT",
"टिनिटस और सहायता"
],
[
"Nothing can help tinnitus, so there is no point seeking care.",
"कान में आवाज़ आने का कोई उपाय नहीं, इसलिए इलाज लेने का फ़ायदा नहीं है।"
],
[
"Adults · Persistent or bothersome tinnitus",
"वयस्क · लगातार या परेशान करने वाला टिनिटस"
],
[
"A cure is not the only way care can make a difference.",
"पूरी तरह ठीक हुए बिना भी देखभाल से फ़र्क पड़ सकता है।"
],
[
"Care can reduce the impact of tinnitus.",
"देखभाल से टिनिटस का असर कम हो सकता है।"
],
[
"Tinnitus does not have one treatment that works for everyone, but help is available. Assessment may identify a treatable cause or associated hearing loss. Depending on your needs, counselling, cognitive behavioural therapy, hearing aids or sound-based approaches may reduce its impact on sleep and daily life. Improvement does not always mean the sound disappears.",
"टिनिटस का कोई एक उपचार सबके लिए कारगर नहीं है, फिर भी सहायता उपलब्ध है। जाँच में इलाज योग्य कारण या सुनने की क्षमता में कमी का पता चल सकता है। ज़रूरत के अनुसार परामर्श, संज्ञानात्मक व्यवहार थेरेपी, श्रवण यंत्र या ध्वनि आधारित तरीकों से नींद और दिनचर्या पर असर घट सकता है। सुधार के लिए आवाज़ का पूरी तरह बंद होना ज़रूरी नहीं।"
],
[
"Treating an underlying problem can sometimes reduce tinnitus. For persistent symptoms, the aim may be better sleep, less distress and easier daily functioning. Be cautious about products promising a guaranteed cure, and do not change prescribed medicines without discussing them with the prescriber.",
"मूल समस्या के इलाज से कभी-कभी टिनिटस घट सकता है। लक्षण बने रहें तो लक्ष्य बेहतर नींद, कम परेशानी और आसान दिनचर्या हो सकता है। पक्के इलाज का दावा करने वाले उत्पादों से सावधान रहें। दवा लिखने वाले डॉक्टर से पूछे बिना दवाएँ न बदलें।"
],
[
"Tell your clinician how tinnitus affects sleep, concentration and mood. Ask which assessment and support options fit your symptoms and hearing needs.",
"डॉक्टर को बताएँ कि नींद, ध्यान और मनोदशा पर क्या असर पड़ता है। अपने लक्षणों और सुनने की ज़रूरतों के अनुसार जाँच और सहायता के विकल्प पूछें।"
],
[
"NIDCD · Tinnitus care",
"NIDCD · टिनिटस की देखभाल"
],
[
"NHS · Tinnitus assessment",
"NHS · टिनिटस की जाँच"
],
[
"Some tinnitus symptoms need urgent help",
"कुछ लक्षणों में तुरंत मदद ज़रूरी है"
],
[
"Seek urgent medical help for tinnitus with sudden hearing loss, facial weakness, a new spinning sensation, or after a head injury. Tinnitus that beats with your pulse also needs prompt assessment.",
"टिनिटस के साथ अचानक कम सुनाई दे, चेहरे में कमज़ोरी हो, पहली बार सब घूमता लगे या सिर की चोट के बाद टिनिटस हो तो तुरंत चिकित्सा सहायता लें। नाड़ी के साथ धड़कती आवाज़ की भी शीघ्र जाँच कराएँ।"
],
[
"Tinnitus and the belief that nothing can help.",
"टिनिटस और उपाय न होने की धारणा"
],
[
"The belief that there is no value in seeking care for tinnitus.",
"यह धारणा कि टिनिटस के लिए सहायता लेना बेकार है।"
],
[
"Assessment and support can make a difference.",
"जाँच और सहयोग से फ़र्क पड़ सकता है।"
],
[
"Care can help manage the impact, even when a complete cure is not available.",
"पूरा इलाज उपलब्ध न हो तब भी इसके असर को सँभालने में मदद मिल सकती है।"
],
[
"NASAL MUCUS & ANTIBIOTICS",
"नाक का स्राव और एंटीबायोटिक"
],
[
"Green nasal mucus always means you need antibiotics.",
"नाक से हरा स्राव आए तो हमेशा एंटीबायोटिक चाहिए।"
],
[
"Adults · Colds and sinus symptoms",
"वयस्क · ज़ुकाम और साइनस के लक्षण"
],
[
"Colour alone cannot choose the right treatment.",
"सिर्फ़ रंग देखकर इलाज तय नहीं होता।"
],
[
"Mucus colour does not prove a bacterial infection.",
"स्राव का रंग बैक्टीरिया के संक्रमण का प्रमाण नहीं है।"
],
[
"Nasal mucus can turn yellow or green during a viral cold. Colour alone does not show that antibiotics are needed. A clinician considers how long symptoms have lasted, their severity and whether they are worsening. Many sinus infections improve without antibiotics; when antibiotics are unnecessary, they can still cause side effects and contribute to resistance.",
"वायरल ज़ुकाम में भी नाक का स्राव पीला या हरा हो सकता है। केवल रंग से एंटीबायोटिक की ज़रूरत पता नहीं चलती। डॉक्टर लक्षणों की अवधि, तीव्रता और उनके बढ़ने पर विचार करते हैं। कई साइनस संक्रमण बिना एंटीबायोटिक ठीक हो जाते हैं। अनावश्यक एंटीबायोटिक से दुष्प्रभाव हो सकते हैं और बैक्टीरिया में दवा के प्रति प्रतिरोध बढ़ सकता है।"
],
[
"A new worsening after initial improvement, persistent symptoms or severe facial pain may change the assessment. This does not mean every sinus infection is viral or that an existing prescription should be stopped. Follow the treatment and review plan agreed with your clinician.",
"शुरुआती सुधार के बाद फिर बिगड़ना, लक्षण बने रहना या चेहरे में तेज़ दर्द जाँच के निष्कर्ष बदल सकते हैं। इसका अर्थ यह नहीं कि हर संक्रमण वायरल है या लिखी हुई दवा बंद कर दें। डॉक्टर के साथ तय उपचार और दोबारा जाँच की योजना का पालन करें।"
],
[
"Describe the timing and pattern of your symptoms, not just the colour. Ask whether an antibiotic is likely to help your specific illness.",
"रंग के साथ लक्षणों का समय और क्रम भी बताएँ। पूछें कि आपकी बीमारी में एंटीबायोटिक से लाभ होने की कितनी संभावना है।"
],
[
"CDC · Appropriate antibiotic use",
"CDC · एंटीबायोटिक का सही उपयोग"
],
[
"CDC · Sinus infections",
"CDC · साइनस संक्रमण"
],
[
"Nasal mucus and an assumption about antibiotics.",
"नाक का स्राव और एंटीबायोटिक की धारणा"
],
[
"The belief that green mucus automatically means antibiotics are needed.",
"यह धारणा कि हरे स्राव में एंटीबायोटिक ज़रूरी है।"
],
[
"Colour alone does not choose the treatment.",
"अकेले रंग से इलाज तय नहीं होता।"
],
[
"The pattern of symptoms and clinical assessment guide the next step.",
"लक्षणों के क्रम और चिकित्सकीय जाँच से अगला कदम तय होता है।"
],
[
"DECONGESTANT NASAL SPRAYS",
"बंद नाक खोलने वाले स्प्रे"
],
[
"Decongestant nasal sprays are safe to use for as long as you like.",
"नाक खोलने वाला डीकंजेस्टेंट स्प्रे जितने दिन चाहें इस्तेमाल करना सुरक्षित है।"
],
[
"Adults · Decongestant sprays, not all nasal sprays",
"वयस्क · केवल डीकंजेस्टेंट स्प्रे, सभी नेज़ल स्प्रे नहीं"
],
[
"A quick unblock can become a cycle of congestion.",
"तुरंत राहत के बाद नाक बार-बार बंद हो सकती है।"
],
[
"Overuse can make a blocked nose worse.",
"अधिक इस्तेमाल से नाक की रुकावट बढ़ सकती है।"
],
[
"Decongestant nasal sprays can give short-term relief, but using them for longer than directed can worsen congestion. Repeated use may then feel necessary to unblock the nose again. Saline and steroid nasal sprays are different products with different instructions. Check the active ingredient and follow the product label or the plan your clinician has given you.",
"डीकंजेस्टेंट स्प्रे थोड़े समय के लिए राहत देते हैं। निर्देश से अधिक समय तक इस्तेमाल करने पर नाक और बंद हो सकती है। फिर नाक खोलने के लिए बार-बार स्प्रे की ज़रूरत महसूस हो सकती है। सलाइन और स्टेरॉयड स्प्रे अलग हैं और उनके निर्देश भी अलग हैं। सक्रिय घटक देखें और लेबल या डॉक्टर के निर्देश मानें।"
],
[
"The word nasal spray describes how a product is delivered, not which medicine it contains. Decongestant, steroid and saline products should not be treated as interchangeable. If symptoms persist or your spray use has become difficult to control, ask for a review rather than escalating it.",
"नेज़ल स्प्रे दवा देने का तरीका बताता है, उसमें कौन सी दवा है यह नहीं। डीकंजेस्टेंट, स्टेरॉयड और सलाइन एक-दूसरे के विकल्प नहीं हैं। लक्षण बने रहें या इस्तेमाल नियंत्रित करना मुश्किल हो तो मात्रा बढ़ाने की जगह डॉक्टर से दोबारा सलाह लें।"
],
[
"Ask a pharmacist which type of spray you have and how long to use it. Seek advice if you keep needing it.",
"फ़ार्मासिस्ट से स्प्रे का प्रकार और इस्तेमाल की अवधि पूछें। बार-बार ज़रूरत पड़े तो सलाह लें।"
],
[
"NHS · Decongestants",
"NHS · डीकंजेस्टेंट"
],
[
"NHS · Types of nasal treatment",
"NHS · नाक के उपचार के प्रकार"
],
[
"NHS · Steroid spray distinction",
"NHS · स्टेरॉयड स्प्रे का अंतर"
],
[
"A decongestant spray and longer use.",
"डीकंजेस्टेंट स्प्रे का लंबा इस्तेमाल"
],
[
"The belief that these sprays can be used for as long as needed.",
"यह धारणा कि ज़रूरत रहने तक स्प्रे इस्तेमाल कर सकते हैं।"
],
[
"Overuse can worsen a blocked nose.",
"अधिक इस्तेमाल रुकावट बढ़ा सकता है।"
],
[
"Decongestant sprays have different instructions from saline and steroid sprays.",
"डीकंजेस्टेंट के निर्देश सलाइन और स्टेरॉयड स्प्रे से अलग हैं।"
],
[
"NOSEBLEED FIRST AID",
"नकसीर की प्राथमिक सहायता"
],
[
"Tilting your head back is the right way to stop a nosebleed.",
"नाक से खून रोकने के लिए सिर पीछे झुकाना सही है।"
],
[
"Adults · Typical nosebleed first aid",
"वयस्क · सामान्य नकसीर की प्राथमिक सहायता"
],
[
"Where the blood goes matters as much as what you can see.",
"खून कितना दिखता है और कहाँ जाता है, दोनों अहम हैं।"
],
[
"Sit up and lean forward during a nosebleed.",
"नकसीर में सीधे बैठकर आगे झुकें।"
],
[
"Tilting back can send blood into the throat instead of helping you judge the bleeding. For a typical nosebleed, sit down, lean forward and pinch the soft part of the nose just above the nostrils continuously for 10 to 15 minutes. Breathe through your mouth. Heavy or persistent bleeding needs medical help.",
"पीछे झुकने से खून गले में जा सकता है और रक्तस्राव का अंदाज़ा लगाना मुश्किल होता है। सामान्य नकसीर में बैठें, आगे झुकें और नथुनों के ठीक ऊपर नाक के नरम हिस्से को लगातार 10 से 15 मिनट दबाएँ। मुँह से साँस लें। बहुत ज़्यादा या लगातार खून बहने पर चिकित्सा सहायता ज़रूरी है।"
],
[
"Pressure belongs on the soft part of the nose, not the bony bridge. Avoid repeatedly releasing it to check. Regular nosebleeds, blood-thinning medicines or a bleeding disorder warrant medical advice; do not change a prescribed blood thinner on your own.",
"दबाव नरम हिस्से पर दें, नाक की हड्डी पर नहीं। जाँचने के लिए बार-बार दबाव न हटाएँ। अक्सर नकसीर आती हो, खून पतला करने की दवा लेते हों या रक्तस्राव का विकार हो तो डॉक्टर से सलाह लें। लिखी हुई दवा खुद न बदलें।"
],
[
"Remember forward, soft-part pressure and mouth breathing. Seek help if bleeding is heavy, does not stop with pressure or makes you feel unwell.",
"आगे झुकना, नरम हिस्से पर दबाव और मुँह से साँस लेना याद रखें। बहुत खून बहे, दबाने से न रुके या तबीयत खराब लगे तो मदद लें।"
],
[
"NHS · Nosebleed first aid",
"NHS · नकसीर की प्राथमिक सहायता"
],
[
"ENT Health · Nosebleed guidance",
"ENT Health · नकसीर पर मार्गदर्शन"
],
[
"Heavy or persistent bleeding needs help",
"बहुत या लगातार खून बहने पर मदद लें"
],
[
"Get urgent medical help if bleeding is heavy, continues after 10 to 15 minutes of pressure, follows a head injury, or causes weakness, dizziness or breathing difficulty.",
"बहुत खून बहे, 10 से 15 मिनट दबाने के बाद भी न रुके, सिर पर चोट के बाद खून आए या कमज़ोरी, चक्कर या साँस लेने में तकलीफ़ हो तो तुरंत चिकित्सा सहायता लें।"
],
[
"A nosebleed and the position of the head.",
"नकसीर और सिर की स्थिति"
],
[
"The belief that tipping the head back is the right way to stop bleeding.",
"यह धारणा कि सिर पीछे झुकाने से खून रुकता है।"
],
[
"Leaning forward keeps the first-aid position safer.",
"आगे झुकना प्राथमिक सहायता के लिए अधिक सुरक्षित है।"
],
[
"Correct pressure and appropriate help also matter.",
"सही दबाव और उचित सहायता भी अहम हैं।"
],
[
"SAFE WATER FOR NASAL RINSING",
"नाक धोने के लिए सुरक्षित पानी"
],
[
"If water is safe to drink, it is safe to use in a nasal rinse.",
"पीने योग्य पानी से नाक धोना भी सुरक्षित है।"
],
[
"Adults · Nasal and sinus rinsing",
"वयस्क · नाक और साइनस की धुलाई"
],
[
"Drinking and nasal rinsing need different water checks.",
"पीने और नाक धोने के पानी की जाँच अलग होती है।"
],
[
"Drinking-safe water is not automatically safe for the nose.",
"पीने योग्य पानी नाक के लिए हमेशा सुरक्षित नहीं होता।"
],
[
"Water suitable for drinking may still contain organisms that are unsafe in a nasal rinse. Use water labelled distilled or sterile, or water that has been properly boiled and cooled. Follow the rinse product and device instructions, including cleaning. Ordinary bottled drinking water is not the same as water labelled distilled or sterile.",
"पीने योग्य पानी में भी ऐसे जीव हो सकते हैं जो नाक धोने के लिए असुरक्षित हैं। आसुत या जीवाणुरहित लिखा हुआ पानी या ठीक से उबालकर ठंडा किया हुआ पानी इस्तेमाल करें। सफ़ाई सहित उत्पाद और उपकरण के निर्देश मानें। सामान्य बोतलबंद पेयजल और आसुत या जीवाणुरहित लिखा पानी एक जैसे नहीं हैं।"
],
[
"This is about the route of use, not a claim that ordinary drinking water is generally unsafe to swallow. Rinses also need an appropriate solution and a clean device. Do not use plain tap water or assume a household drinking-water filter makes it suitable.",
"यह अंतर पानी के इस्तेमाल के तरीके का है। इसका मतलब यह नहीं कि सामान्य पेयजल पीना असुरक्षित है। धुलाई के लिए उचित घोल और साफ़ उपकरण भी चाहिए। सीधे नल का पानी न लें और यह न मानें कि घर का फ़िल्टर पानी को नाक धोने योग्य बनाता है।"
],
[
"Check the water label before rinsing and follow the device instructions. Ask your clinician or pharmacist if you are unsure about safe preparation.",
"धुलाई से पहले पानी का लेबल देखें और उपकरण के निर्देश मानें। सुरक्षित तैयारी को लेकर संदेह हो तो डॉक्टर या फ़ार्मासिस्ट से पूछें।"
],
[
"CDC · Safe sinus rinsing",
"CDC · साइनस की सुरक्षित धुलाई"
],
[
"CDC · Water for different uses",
"CDC · अलग उपयोगों के लिए पानी"
],
[
"FDA · Nasal-rinse safety",
"FDA · नाक धोने में सुरक्षा"
],
[
"New illness after rinsing needs prompt care",
"धुलाई के बाद नई तकलीफ़ पर तुरंत जाँच कराएँ"
],
[
"Seek medical attention right away for headache, fever, vomiting or confusion after nasal rinsing, and tell the clinician that you used a nasal rinse.",
"नाक धोने के बाद सिरदर्द, बुखार, उल्टी या भ्रम हो तो तुरंत चिकित्सा सहायता लें और डॉक्टर को नाक धोने के बारे में बताएँ।"
],
[
"Drinking water and nasal-rinse water.",
"पीने और नाक धोने का पानी"
],
[
"The belief that water safe to drink is automatically safe for a nasal rinse.",
"यह धारणा कि पीने योग्य पानी नाक धोने के लिए भी सुरक्षित है।"
],
[
"Nasal rinsing needs appropriately prepared water.",
"नाक धोने के लिए सही तरह तैयार पानी चाहिए।"
],
[
"Distilled, sterile or properly boiled and cooled water is used for nasal rinsing.",
"आसुत, जीवाणुरहित या ठीक से उबालकर ठंडा किया पानी इस्तेमाल होता है।"
],
[
"SNORING & SLEEP BREATHING",
"खर्राटे और नींद में साँस"
],
[
"Loud snoring is harmless if you sleep through it.",
"तेज़ खर्राटों से आपकी नींद न खुले तो वे हानिरहित हैं।"
],
[
"Adults · Snoring and possible sleep apnoea",
"वयस्क · खर्राटे और संभावित स्लीप एपनिया"
],
[
"You may not notice what happens while you are asleep.",
"नींद में क्या होता है, आपको पता न भी चले।"
],
[
"Snoring can be a clue to a breathing problem.",
"खर्राटे साँस की समस्या का संकेत हो सकते हैं।"
],
[
"Snoring is common and does not always mean a serious problem. However, loud snoring with breathing pauses, gasping or marked daytime sleepiness can suggest obstructive sleep apnoea. You may not remember these events. A clinician can assess the pattern and decide whether sleep testing is needed; snoring loudness alone cannot make the diagnosis.",
"खर्राटे आम हैं और हमेशा गंभीर समस्या का संकेत नहीं होते। मगर तेज़ खर्राटों के साथ साँस रुकना, हाँफना या दिन में बहुत नींद आना ऑब्सट्रक्टिव स्लीप एपनिया का संकेत हो सकता है। आपको ये घटनाएँ याद न हों। डॉक्टर लक्षणों का क्रम देखकर नींद की जाँच की ज़रूरत तय कर सकते हैं। सिर्फ़ खर्राटों की आवाज़ से निदान नहीं होता।"
],
[
"Sleep apnoea can affect sleep quality and health even when someone feels they slept through the night. Treatment depends on the findings and individual circumstances. This card does not diagnose sleep apnoea, recommend a device or suggest stopping an existing treatment.",
"पूरी रात सोने का एहसास होने पर भी स्लीप एपनिया नींद की गुणवत्ता और स्वास्थ्य पर असर डाल सकता है। इलाज जाँच और निजी परिस्थितियों पर निर्भर है। यह कार्ड निदान नहीं करता, किसी उपकरण की सलाह नहीं देता और मौजूदा इलाज बंद करने को नहीं कहता।"
],
[
"Mention breathing pauses, gasping and daytime sleepiness at your appointment. A partner’s observations can help describe what happens while you are asleep.",
"मुलाकात में साँस रुकने, हाँफने और दिन में नींद आने की बात बताएँ। साथ सोने वाले व्यक्ति के अनुभव से नींद की घटनाएँ समझने में मदद मिल सकती है।"
],
[
"NHS · Sleep apnoea",
"NHS · स्लीप एपनिया"
],
[
"NHS · Snoring assessment",
"NHS · खर्राटों की जाँच"
],
[
"Daytime sleepiness deserves attention",
"दिन में नींद आने पर ध्यान दें"
],
[
"Ask for medical assessment if snoring comes with breathing pauses, gasping or persistent daytime sleepiness. Do not drive or operate machinery when sleepy.",
"खर्राटों के साथ साँस रुकती हो, हाँफते हों या दिन में लगातार नींद आए तो जाँच कराएँ। नींद आने पर गाड़ी या मशीन न चलाएँ।"
],
[
"Snoring that the sleeper may not notice.",
"खर्राटे जिनका सोने वाले को पता नहीं चलता"
],
[
"The belief that loud snoring is harmless when sleep seems uninterrupted.",
"यह धारणा कि नींद न खुले तो तेज़ खर्राटे सुरक्षित हैं।"
],
[
"Snoring can be a reason to seek advice.",
"खर्राटों की जाँच ज़रूरी हो सकती है।"
],
[
"Breathing pauses, gasping and daytime sleepiness can be relevant clues.",
"साँस रुकने और दिन में नींद आने पर ध्यान दें।"
],
[
"HOARSENESS & VOICE CARE",
"आवाज़ बैठना और देखभाल"
],
[
"Whispering is the best way to rest a hoarse voice.",
"बैठी हुई आवाज़ को आराम देने का सबसे अच्छा तरीका फुसफुसाना है।"
],
[
"Adults · Hoarse or tired voice",
"वयस्क · बैठी या थकी आवाज़"
],
[
"Quieter speech is not always easier on your voice.",
"धीमे बोलने से हमेशा आवाज़ पर कम ज़ोर नहीं पड़ता।"
],
[
"Whispering can still strain your voice.",
"फुसफुसाने से भी आवाज़ पर ज़ोर पड़ सकता है।"
],
[
"Whispering is not the same as resting your voice and can strain it. When your voice is hoarse or tired, reduce unnecessary speaking and avoid forcing it through whispering or shouting. The right care depends on the cause. Persistent or recurring hoarseness deserves assessment, especially if speaking is painful or swallowing is difficult.",
"फुसफुसाना आवाज़ को आराम देने जैसा नहीं है और इससे ज़ोर पड़ सकता है। आवाज़ बैठी या थकी हो तो अनावश्यक बातचीत घटाएँ और फुसफुसाकर या चिल्लाकर ज़ोर न डालें। सही देखभाल कारण पर निर्भर है। आवाज़ लगातार या बार-बार बैठे तो जाँच कराएँ, खासकर बोलने में दर्द या निगलने में कठिनाई हो तो।"
],
[
"Voice problems can follow an infection or overuse, but there are other possible causes. A clinician may recommend an ENT assessment or voice therapy. Follow any specific postoperative voice instructions rather than replacing them with general advice from this card.",
"संक्रमण या बहुत बोलने के बाद आवाज़ की समस्या हो सकती है, मगर अन्य कारण भी संभव हैं। डॉक्टर ईएनटी जाँच या वॉइस थेरेपी सुझा सकते हैं। ऑपरेशन के बाद आवाज़ के बारे में मिले विशेष निर्देशों की जगह इस कार्ड की सामान्य सलाह न अपनाएँ।"
],
[
"Give your voice breaks and use written messages when practical. Ask for advice if hoarseness persists, keeps returning or affects your work.",
"आवाज़ को बीच-बीच में आराम दें और संभव हो तो लिखकर बात करें। आवाज़ बैठी रहे, बार-बार ऐसा हो या काम पर असर पड़े तो सलाह लें।"
],
[
"NIDCD · Voice care",
"NIDCD · आवाज़ की देखभाल"
],
[
"NHS · Laryngitis advice",
"NHS · स्वरयंत्र की सूजन"
],
[
"A hoarse voice and the instinct to whisper.",
"फुसफुसाना और आवाज़ को आराम देना"
],
[
"The belief that whispering is the best way to rest the voice.",
"यह धारणा कि फुसफुसाना आराम देने का सबसे अच्छा तरीका है।"
],
[
"Whispering can strain the voice.",
"फुसफुसाने से भी ज़ोर पड़ सकता है।"
],
[
"Voice rest and written messages can reduce the need to speak.",
"आवाज़ को आराम दें और समस्या बनी रहे तो सलाह लें।"
],
[
"NECK LUMPS & ASSESSMENT",
"गर्दन की गाँठ और जाँच"
],
[
"A neck lump that does not hurt is nothing to worry about.",
"गर्दन की गाँठ में दर्द न हो तो चिंता की कोई बात नहीं।"
],
[
"Adults · New or persistent neck lump",
"वयस्क · गर्दन में नई या बनी हुई गाँठ"
],
[
"Pain does not decide whether a lump needs checking.",
"दर्द से यह तय नहीं होता कि जाँच चाहिए या नहीं।"
],
[
"A painless neck lump can still need assessment.",
"बिना दर्द वाली गाँठ की भी जाँच ज़रूरी हो सकती है।"
],
[
"A neck lump has many possible causes, including infection and benign growths, but absence of pain cannot rule out a more serious problem. Arrange assessment for an unexplained lump that persists, grows or has been present for an uncertain time. Voice changes or trouble swallowing add reasons to seek advice promptly. Do not wait for pain.",
"गर्दन की गाँठ के कई कारण हो सकते हैं, जैसे संक्रमण या गैर-कैंसरकारी बढ़त। दर्द न होने से गंभीर समस्या की संभावना खत्म नहीं होती। बिना स्पष्ट कारण की गाँठ बनी रहे, बढ़े या पता न हो कब से है तो जाँच कराएँ। आवाज़ बदलने या निगलने में कठिनाई होने पर शीघ्र सलाह लेना और ज़रूरी है। दर्द होने का इंतज़ार न करें।"
],
[
"An examination helps decide whether any tests or follow-up are needed. A lump does not automatically mean cancer, but reassurance should come from assessment rather than whether it hurts. Keep the agreed follow-up even if the lump becomes smaller but does not disappear.",
"जाँच से तय होता है कि परीक्षण या दोबारा दिखाने की ज़रूरत है या नहीं। गाँठ का मतलब हमेशा कैंसर नहीं होता। आश्वासन जाँच से मिलना चाहिए, दर्द होने या न होने से नहीं। गाँठ छोटी हो मगर पूरी तरह न जाए तो तय समय पर फिर दिखाएँ।"
],
[
"Tell your clinician when you first noticed the lump and whether it is changing. Mention swallowing problems, voice changes and other associated symptoms.",
"डॉक्टर को बताएँ कि गाँठ पहली बार कब देखी और क्या वह बदल रही है। निगलने की समस्या, आवाज़ में बदलाव और अन्य लक्षण बताएँ।"
],
[
"ENT Health · Adult neck lumps",
"ENT Health · वयस्कों में गर्दन की गाँठ"
],
[
"NHS · Lumps and follow-up",
"NHS · गाँठ और आगे की जाँच"
],
[
"Arrange assessment for a persistent or growing lump",
"बनी हुई या बढ़ती गाँठ की जाँच कराएँ"
],
[
"Get a new unexplained, growing or persistent neck lump checked. Seek emergency help if neck swelling causes difficulty breathing.",
"गर्दन में नई और अस्पष्ट, बढ़ती या बनी हुई गाँठ की जाँच कराएँ। सूजन से साँस लेने में कठिनाई हो तो आपातकालीन मदद लें।"
],
[
"A neck lump without pain.",
"गर्दन की गाँठ और दर्द"
],
[
"The belief that a painless neck lump never needs assessment.",
"यह धारणा कि बिना दर्द वाली गाँठ की चिंता नहीं करनी चाहिए।"
],
[
"Pain alone does not determine the cause.",
"दर्द से कारण तय नहीं होता।"
],
[
"A new or persistent unexplained neck lump deserves medical assessment.",
"बनी हुई या बढ़ती गाँठ की जाँच ज़रूरी है।"
],
[
"A simple external ear is separated from a cotton bud by a dotted divider. The bud stays well outside the ear in every state. The reveal says to keep objects out of the canal; no wax removal is performed.",
"कान और कॉटन बड के बीच बिंदीदार रेखा है। बड बाहर ही रहती है। नली में कुछ न डालने की सलाह है। मैल निकालना नहीं दिखाया गया।"
],
[
"A simple ear sits beside an urgent assessment card. The instruction to get urgent help today is visible before and after reveal. No hearing test, wait-and-see timer, earwax fix or restored hearing is shown.",
"कान के पास आज ही तत्काल जाँच कराने का संदेश है। सुनने की जाँच, इंतज़ार, मैल का उपचार या सुनने की क्षमता लौटना नहीं दिखाया गया।"
],
[
"Headphones sit beside symbolic sound waves. The reveal explains that a lack of pain does not make sound safe. The illustration plays no audio and gives no individual sound-exposure reading.",
"हेडफ़ोन और ध्वनि तरंगें दिख रही हैं। दर्द न होने पर भी नुकसान हो सकता है। चित्र में ध्वनि या निजी माप नहीं है।"
],
[
"A simple ear and quiet symbolic waves sit beside a support and review card. The reveal says support can make a difference. The waves do not disappear and no cure or specific treatment result is promised.",
"कान और हल्की तरंगों के साथ सहायता और जाँच का कार्ड है। तरंगें बनी रहती हैं। इलाज के परिणाम की गारंटी नहीं दी गई है।"
],
[
"A tissue box sits beside notes about symptoms, history and review. The reveal says colour is not a prescription. No bacteria are identified, medicine is dispensed or infection is shown being cured.",
"टिशू बॉक्स और लक्षणों, इतिहास और जाँच के नोट हैं। रंग से दवा तय नहीं होती। बैक्टीरिया, दवा देना या ठीक होना नहीं दिखाया गया।"
],
[
"An unbranded bottle explicitly labelled decongestant spray sits beside a label and duration checklist. The reveal says overuse can worsen blockage. No dosing, universal day limit, spraying into a nose or instruction to stop a prescribed medicine is shown.",
"डीकंजेस्टेंट स्प्रे की बोतल के साथ लेबल और अवधि की सूची है। अधिक उपयोग रुकावट बढ़ा सकता है। मात्रा या इस्तेमाल की विधि नहीं दिखाई गई है।"
],
[
"A neutral upright head outline sits beside a first-aid guide. The reveal says to lean forward, not back. There is no blood, backward head tilt, insertion into the nose or demonstration of a pinch technique.",
"सीधे सिर और प्राथमिक सहायता का चित्र आगे झुकने का संकेत देता है। इसमें रक्तस्राव, नाक में कुछ डालना या दबाने का प्रदर्शन नहीं है।"
],
[
"Bottles labelled distilled and sterile sit beside an empty nasal-rinse pot. Decorative bubbles stay inside the bottles. The reveal distinguishes drinking-safe water from rinse-safe water. Nothing flows into a nose and no preparation recipe or purification process is animated.",
"आसुत और जीवाणुरहित पानी की बोतलें और नाक धोने का खाली पात्र है। पीने और धुलाई के पानी में अंतर दिखाया है। तरल नाक में नहीं जाता।"
],
[
"A pillow and moon sit beside a sleep and breathing review card. The reveal says snoring can deserve review. No person is diagnosed with sleep apnoea, breathing interruption is simulated or treatment benefit is guaranteed.",
"तकिए और चाँद के साथ नींद और साँस की जाँच का कार्ड है। खर्राटों की जाँच ज़रूरी हो सकती है। निदान, साँस रुकना या इलाज का परिणाम नहीं दिखाया गया है।"
],
[
"A speech bubble sits beside a written-note and voice-rest card. The reveal says whispering can strain the voice. No forced speech, exaggerated whisper, vocal exercise or medicine is demonstrated.",
"बातचीत के चिह्न के साथ लिखित नोट और आवाज़ को आराम देने का कार्ड है। फुसफुसाने से ज़ोर पड़ सकता है। व्यायाम या दवा का प्रदर्शन नहीं है।"
],
[
"A neutral head and neck outline includes a small outline highlight beside a clinical assessment card. The reveal says pain does not decide the cause. No mass grows, disappears or is diagnosed as cancer.",
"सिर और गर्दन के चित्र में एक स्थान चिह्नित है और जाँच का कार्ड है। दर्द से कारण तय नहीं होता। गाँठ बढ़ना, गायब होना या कैंसर का निदान नहीं दिखाया गया।"
],
[
"Myth. Ear canals usually clean themselves.",
"मिथक। कान की नली आम तौर पर खुद साफ़ होती है।"
],
[
"Read the source: ENT Health · Earwax care",
"स्रोत पढ़ें · ENT Health · कान के मैल की देखभाल"
],
[
"Read the source: ENT Health · Earwax do’s and don’ts",
"स्रोत पढ़ें · ENT Health · क्या करें, क्या न करें"
],
[
"Myth. Sudden hearing loss needs urgent medical assessment.",
"मिथक। अचानक कम सुनाई देने पर तुरंत चिकित्सकीय जाँच ज़रूरी है।"
],
[
"Read the source: NIDCD · Sudden hearing loss",
"स्रोत पढ़ें · NIDCD · अचानक कम सुनाई देना"
],
[
"Read the source: NHS · Urgent hearing changes",
"स्रोत पढ़ें · NHS · सुनने में बदलाव पर तत्काल सहायता"
],
[
"Sudden hearing loss is just a blocked ear and can wait. Get urgent help for sudden hearing loss. Seek urgent medical help now for sudden hearing loss in one or both ears and ask to be assessed today. Do not wait for wax remedies or spontaneous improvement.",
"अचानक कम सुनाई देना बस कान बंद होना है, जाँच बाद में भी हो सकती है। अचानक कम सुनाई दे तो तुरंत मदद लें। एक या दोनों कानों में अचानक कम सुनाई दे तो अभी चिकित्सकीय सहायता लें और आज ही जाँच का अनुरोध करें। मैल के इलाज या अपने आप सुधार का इंतज़ार न करें।"
],
[
"Myth. Hearing damage can happen before you notice it.",
"मिथक। नुकसान का पता लगने से पहले ही सुनने की क्षमता घट सकती है।"
],
[
"Read the source: NIDCD · Noise and hearing",
"स्रोत पढ़ें · NIDCD · शोर और सुनना"
],
[
"Read the source: WHO · Safe listening",
"स्रोत पढ़ें · WHO · सुरक्षित तरीके से सुनना"
],
[
"Myth. Care can reduce the impact of tinnitus.",
"मिथक। देखभाल से टिनिटस का असर कम हो सकता है।"
],
[
"Read the source: NIDCD · Tinnitus care",
"स्रोत पढ़ें · NIDCD · टिनिटस की देखभाल"
],
[
"Read the source: NHS · Tinnitus assessment",
"स्रोत पढ़ें · NHS · टिनिटस की जाँच"
],
[
"Myth. Mucus colour does not prove a bacterial infection.",
"मिथक। स्राव का रंग बैक्टीरिया के संक्रमण का प्रमाण नहीं है।"
],
[
"Read the source: CDC · Appropriate antibiotic use",
"स्रोत पढ़ें · CDC · एंटीबायोटिक का सही उपयोग"
],
[
"Read the source: CDC · Sinus infections",
"स्रोत पढ़ें · CDC · साइनस संक्रमण"
],
[
"Myth. Overuse can make a blocked nose worse.",
"मिथक। अधिक इस्तेमाल से नाक की रुकावट बढ़ सकती है।"
],
[
"Read the source: NHS · Decongestants",
"स्रोत पढ़ें · NHS · डीकंजेस्टेंट"
],
[
"Read the source: NHS · Types of nasal treatment",
"स्रोत पढ़ें · NHS · नाक के उपचार के प्रकार"
],
[
"Read the source: NHS · Steroid spray distinction",
"स्रोत पढ़ें · NHS · स्टेरॉयड स्प्रे का अंतर"
],
[
"Myth. Sit up and lean forward during a nosebleed.",
"मिथक। नकसीर में सीधे बैठकर आगे झुकें।"
],
[
"Read the source: NHS · Nosebleed first aid",
"स्रोत पढ़ें · NHS · नकसीर की प्राथमिक सहायता"
],
[
"Read the source: ENT Health · Nosebleed guidance",
"स्रोत पढ़ें · ENT Health · नकसीर पर मार्गदर्शन"
],
[
"Myth. Drinking-safe water is not automatically safe for the nose.",
"मिथक। पीने योग्य पानी नाक के लिए हमेशा सुरक्षित नहीं होता।"
],
[
"Read the source: CDC · Safe sinus rinsing",
"स्रोत पढ़ें · CDC · साइनस की सुरक्षित धुलाई"
],
[
"Read the source: CDC · Water for different uses",
"स्रोत पढ़ें · CDC · अलग उपयोगों के लिए पानी"
],
[
"Read the source: FDA · Nasal-rinse safety",
"स्रोत पढ़ें · FDA · नाक धोने में सुरक्षा"
],
[
"Myth. Snoring can be a clue to a breathing problem.",
"मिथक। खर्राटे साँस की समस्या का संकेत हो सकते हैं।"
],
[
"Read the source: NHS · Sleep apnoea",
"स्रोत पढ़ें · NHS · स्लीप एपनिया"
],
[
"Read the source: NHS · Snoring assessment",
"स्रोत पढ़ें · NHS · खर्राटों की जाँच"
],
[
"Myth. Whispering can still strain your voice.",
"मिथक। फुसफुसाने से भी आवाज़ पर ज़ोर पड़ सकता है।"
],
[
"Read the source: NIDCD · Voice care",
"स्रोत पढ़ें · NIDCD · आवाज़ की देखभाल"
],
[
"Read the source: NHS · Laryngitis advice",
"स्रोत पढ़ें · NHS · स्वरयंत्र की सूजन"
],
[
"Myth. A painless neck lump can still need assessment.",
"मिथक। बिना दर्द वाली गाँठ की भी जाँच ज़रूरी हो सकती है।"
],
[
"Read the source: ENT Health · Adult neck lumps",
"स्रोत पढ़ें · ENT Health · वयस्कों में गर्दन की गाँठ"
],
[
"Read the source: NHS · Lumps and follow-up",
"स्रोत पढ़ें · NHS · गाँठ और आगे की जाँच"
]
]) : null;
  const originals = new WeakMap();
  const attrs = ['aria-label','title','alt','placeholder','data-tooltip'];
  const excluded = 'script,style,noscript,template,option,textarea,.saved-item h3,[contenteditable=true],.read-in-credit,.read-in-options,.read-toggle span';
  function localText(source, shadow) {
    const key = source.trim().replace(/\s+/g,' ');
    let result = ui.get(key);
    if (shadow) {
      result = myths.get(key) || result;
      if (/^(Preview|Vote) rank /.test(key)) result = key.replace('Preview rank','पूर्वावलोकन क्रम').replace('Vote rank','वोट क्रम');
      const announcement = key.match(/^Myth (\d+) of (\d+)\. (.*)$/);
      if (announcement) result = 'मिथक '+announcement[1]+' / '+announcement[2]+'। '+(myths.get(announcement[3])||announcement[3]);
      else if (/^(Answer to myth|Myth) \d/.test(key)) {
        const [title,category] = key.split(': ');
        result = title.replace('Answer to myth','मिथक का उत्तर').replace('Myth','मिथक').replace(' of ',' / ') + (category ? ' · '+(myths.get(category)||category) : '');
      }
    }
    return result ? source.replace(source.trim(),result) : source;
  }
  function apply(node, name, shadow, hindi) {
    const value = name ? node.getAttribute(name) : node.data;
    if (!value) return;
    let states = originals.get(node);
    const old = states?.get(name);
    if (old && value !== old.output) states.delete(name);
    let next = value;
    // Only the mobile quick action uses this label. Keep its English source for switching back.
    if (hindi && !name && (value==='पुकारना' || value==='Call') &&
        node.parentElement?.matches('.profile-side-rail .call-action .compact-label')) {
      if (!states) originals.set(node,states=new Map());
      next='कॉल करें';
      states.set(name,{source:'Call',output:next});
    } else if (hindi && /[a-z]/i.test(value)) {
      next = localText(value,shadow);
      if (next !== value) {
        if (!states) originals.set(node,states=new Map());
        states.set(name,{source:value,output:next});
      }
    } else if (!hindi && old && value===old.output) {
      next=old.source;
      states.delete(name);
    }
    if (next!==value) {
      if (name) node.setAttribute(name,next);
      else node.data=next;
    }
  }
  function visit(node,hindi,shadow) {
    const el=node.nodeType===3 ? node.parentElement : node;
    if (!el || el.nodeType!==1) return;
    if (!shadow && el.closest('#chatbotMessages') && !el.closest('[data-l10n],.chatbot-divider') && !el.matches('#chatbotMessages')) return;
    if (node.nodeType===3) {
      if (!el.closest(excluded)) apply(node,'',shadow,hindi);
    } else if (el.hasAttributes()) {
      for(const name of attrs) if(el.hasAttribute(name)) apply(el,name,shadow,hindi);
    }
  }
  function scan(root,hindi,shadow) {
    visit(root,hindi,shadow);
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(walk.nextNode()) visit(walk.currentNode,hindi,shadow);
  }
  function observeRoot(root,shadow) {
    const watch=new MutationObserver(records=>{
      if (document.documentElement.lang!=='hi') return;
      for (const r of records) {
        if (r.type==='childList') {
          for (const n of r.addedNodes) if(n.isConnected) scan(n,true,shadow);
        } else visit(r.target,true,shadow);
      }
    });
    watch.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
    function refresh(){
      const hindi=document.documentElement.lang==='hi';
      scan(root,hindi,shadow);
      if (shadow) {
        const word=root.querySelector('.busters');
        if(word) {
          if(hindi) word.style.letterSpacing='normal';
          else word.style.removeProperty('letter-spacing');
        }
        const letters=root.querySelectorAll('.busters>span');
        letters.forEach((letter,i)=>letter.textContent=hindi?['भं','ज','क'][i]||'':'BUSTERS'[i]);
      }
    }
    document.addEventListener('site-language-change',refresh);
    if(document.documentElement.lang==='hi')refresh();
  }
  observeRoot(document.body,false);
  if(widget)customElements.whenDefined('digidr-ent-myths').then(()=>{
    if(widget.shadowRoot)observeRoot(widget.shadowRoot,true);
  });

  document.addEventListener('site-language-change',sync);
  window.addEventListener('pageshow',sync);
  new ResizeObserver(fit).observe(host);
  document.fonts.ready.then(fit);
  sync();
})();
