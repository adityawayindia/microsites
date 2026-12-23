/* This recognition and the clinic schedule belong only to this practice. */
(() => {
  const one = selector => document.querySelector(selector);
  const doctor = (document.body.dataset.record || '').trim().replace(/^dr\.?\s+/i, '');
  const own = /^arunoday\s+mondal$/i.test(doctor);
  document.body.classList.toggle('practice-owner', own);
  if (!own) document.querySelectorAll('[data-mondal],.language').forEach(el => el.remove());
  const badge = one('.verified');
  if (badge && own && one('[data-profile-mci]')?.textContent.trim() === '41002') badge.hidden = false;
  const portrait = one('.hero-image');
  if (portrait && !/\/portrait\.webp(?:[?#]|$)/i.test(portrait.src)) portrait.parentElement.dataset.photo = '';
  const header = one('.site-header');
  if (header) new ResizeObserver(() => {
    document.documentElement.style.scrollPaddingTop = (header.offsetHeight + 8) + 'px';
  }).observe(header);
  if (!own || !portrait) return;
  // Never associate the Bangur timetable with a replacement address.
  const fact = one('[data-profile-clinic]');
  if (fact && !/bangur/i.test(fact.dataset.profileClinic + ' ' + fact.dataset.street)) {
    fact.parentElement.querySelectorAll('[data-mondal]').forEach(el => el.remove());
  }
  const title = one('.hero-title');
  const split = title.textContent.trim().match(/^(.+\s)(\S+)$/);
  if (split) {
    const surname = document.createElement('em');
    surname.textContent = split[2];
    title.replaceChildren(split[1], surname);
  }
  const map = fact?.parentElement.querySelector('.directions');
  if (map) {
    const values = [fact.dataset.profileClinic, fact.dataset.street, fact.dataset.district || fact.dataset.city, fact.dataset.state, fact.dataset.pincode];
    map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(values.map(profileValue).filter(Boolean).join(', '));
  }
})();

/* Match supplied English copy exactly. Unrecognised backend text stays as supplied. */
(() => {
  const toggle = document.querySelector('.language');
  if (!toggle) return;
  const displayName = document.querySelector('.hero-title').textContent.trim();
  const shortName = 'Dr. ' + displayName.split(/\s+/).pop();
  const translations = {
  "Services": "পরিষেবা",
  "Contact": "যোগাযোগ",
  "Research": "গবেষণা",
  "Research & Articles": "গবেষণা ও প্রবন্ধ",
  "Publications": "প্রকাশনা",
  "Practice gallery": "ছবির সংগ্রহ",
  "View": "দেখুন",
  "In the press": "সংবাদমাধ্যমে",
  "Dr. Mondal and the instruments used in a routine check-up.": "ডাঃ মণ্ডল ও সাধারণ স্বাস্থ্য পরীক্ষায় ব্যবহৃত যন্ত্রপাতি।",
  "Mythbuster": "ভুল ধারণা",
  "Dr Login": "ডাক্তার লগইন",
  "Book Appointment": "সময় নিন",
  "Share": "শেয়ার",
  "Call": "ফোন",
  "WhatsApp": "হোয়াটসঅ্যাপ",
  "Padma Shri Awardee": "পদ্মশ্রী প্রাপক",
  "General Physician": "জেনারেল ফিজিশিয়ান",
  "Medical Regd. No.": "মেডিকেল রেজিস্ট্রেশন নং",
  "MBBS, Calcutta National Medical College, Kolkata": "এমবিবিএস, কলকাতা ন্যাশনাল মেডিকেল কলেজ",
  "Bengali, English": "বাংলা, ইংরেজি",
  "Languages": "ভাষা",
  "Clinic timings": "চেম্বারের সময়",
  "Practising Since": "চিকিৎসা করছেন",
  "Consultation Modes": "পরামর্শের মাধ্যম",
  "Offline": "চেম্বারে",
  "Online": "অনলাইনে",
  "Not Enabled": "চালু নেই",
  "National honour": "জাতীয় সম্মান",
  "Padma Shri": "পদ্মশ্রী",
  "The Government of India honoured %name% with the Padma Shri in 2020 for his contribution to medicine.": "চিকিৎসাক্ষেত্রে অবদানের জন্য ভারত সরকার ২০২০ সালে ডাঃ অরুণোদয় মণ্ডলকে পদ্মশ্রী সম্মানে ভূষিত করে।",
  "View Official Padma Shri Award Record": "সরকারি পদ্মশ্রী তালিকা দেখুন",
  "Watch the ceremony": "পুরস্কার প্রদান দেখুন",
  "The physician": "চিকিৎসক পরিচিতি",
  "About %short%": "ডাঃ অরুণোদয় মণ্ডল সম্পর্কে",
  "%short% begins each visit by listening to what has changed in his patient’s daily life.": "রোগীর দৈনন্দিন জীবনে কী পরিবর্তন এসেছে, তা মন দিয়ে শুনেই ডাঃ মণ্ডল চিকিৎসা শুরু করেন।",
  "%name% studied medicine at Calcutta National Medical College in Kolkata. At Bangur Health Clinic, he gives patients time to describe their concerns and ask questions. He talks through how exercise, meals and everyday routines fit into their care.\n\nIn 2000, he opened a free medical centre in his home in Chandanpur. For families in the Sundarbans, a visit to a doctor can mean a long journey by river and road. For 26 years, %short% has made that journey himself to bring care closer to them.": "ডাঃ অরুণোদয় মণ্ডল কলকাতা ন্যাশনাল মেডিকেল কলেজ থেকে এমবিবিএস পাশ করেন। বাঙুর হেলথ ক্লিনিকে রোগীদের কথা বলার ও প্রশ্ন করার সময় দেন। খাওয়াদাওয়া, শরীরচর্চা ও দৈনন্দিন অভ্যাস কীভাবে চিকিৎসায় সাহায্য করতে পারে, তা নিয়েও আলোচনা করেন।\n\n২০০০ সালে চন্দনপুরে নিজের বাড়িতে তিনি বিনামূল্যে চিকিৎসা শুরু করেন। সুন্দরবনের বহু মানুষকে চিকিৎসকের কাছে যেতে নদী পেরিয়ে অনেক দূর যেতে হয়। গত ২৬ বছর ধরে ডাঃ মণ্ডল নিজেই সেই পথ পাড়ি দিয়ে তাঁদের কাছে চিকিৎসা পৌঁছে দিচ্ছেন।",
  "Read More": "আরও পড়ুন",
  "Read Less": "কম দেখুন",
  "How %short% can help": "কী কী বিষয়ে পরামর্শ পাবেন",
  "Bring any recent reports and a list of medicines you take. A few notes about your symptoms can help guide the conversation.": "সাম্প্রতিক পরীক্ষার রিপোর্ট ও ওষুধের তালিকা সঙ্গে আনুন। কী কী সমস্যা হচ্ছে তা আগে থেকে লিখে রাখতে পারেন।",
  "Community care": "সামাজিক উদ্যোগ",
  "Sujan Sundarban": "সুজন সুন্দরবন",
  "In 2000, %short% opened his home in Chandanpur to patients who could not afford a consultation. Today, the free clinic serves families across the islands of the Sundarbans.": "২০০০ সালে চন্দনপুরে নিজের বাড়িতে ডাঃ মণ্ডল আর্থিকভাবে অসচ্ছল রোগীদের বিনামূল্যে চিকিৎসা শুরু করেন। আজ সুন্দরবনের বিভিন্ন দ্বীপের মানুষ এই পরিষেবা পান।",
  "Visit Sujan Sundarban": "সুজন সুন্দরবনের ওয়েবসাইট",
  "Read his story in The Better India": "দ্য বেটার ইন্ডিয়ায় তাঁর কাহিনি পড়ুন",
  "Plan a visit": "চেম্বারে আসার আগে",
  "Clinic & contact": "চেম্বার ও যোগাযোগ",
  "Please call to confirm your visit before travelling.": "বেরোনোর আগে ফোন করে সময় নিশ্চিত করুন।",
  "Bangur Health Clinic": "বাঙুর হেলথ ক্লিনিক",
  "140, Bangur Avenue, Block B": "১৪০, বাঙুর অ্যাভিনিউ, ব্লক বি",
  "Kolkata, West Bengal - 700055": "কলকাতা, পশ্চিমবঙ্গ - ৭০০০৫৫",
  "9 am – 10 am": "সকাল ৯টা – ১০টা",
  "By prior appointment only": "আগে থেকে সময় নেওয়া আবশ্যক",
  "Get directions ↗": "পথ দেখুন ↗",
  "Call or email": "ফোন বা ইমেল",
  "%name% on video": "ভিডিওতে ডাঃ অরুণোদয় মণ্ডল",
  "Patient questions": "রোগীদের প্রশ্ন",
  "Frequently Asked Questions": "সাধারণ প্রশ্নোত্তর",
  "Answers to the questions patients ask most before a consultation.": "ডাক্তার দেখানোর আগে প্রায়ই যে প্রশ্নগুলি ওঠে, তার উত্তর।",
  "Quick Links": "প্রয়োজনীয় লিঙ্ক",
  "Follow me on:": "সামাজিক যোগাযোগ",
  "About": "পরিচিতি",
  "Gallery": "ছবির অ্যালবাম",
  "FAQ": "প্রশ্নোত্তর",
  "Myth Busters": "ভুল ধারণা ও সত্য",
  "Legal": "আইনি তথ্য",
  "Privacy Policy": "গোপনীয়তা নীতি",
  "Terms of Service": "ব্যবহারের শর্তাবলি",
  "No. of Visitors:": "দর্শক সংখ্যা",
  "%name%": "ডাঃ অরুণোদয় মণ্ডল",
  "General consultation": "সাধারণ চিকিৎসা",
  "Discuss a new symptom, when it started and how it affects you. %short% will explain the next steps.": "নতুন সমস্যা কবে থেকে হচ্ছে এবং কীভাবে দৈনন্দিন কাজে প্রভাব ফেলছে, তা নিয়ে আলোচনা করুন। ডাঃ মণ্ডল পরবর্তী পদক্ষেপ বুঝিয়ে দেবেন।",
  "Preventive healthcare": "রোগ প্রতিরোধ",
  "Talk about your health history and which routine checks make sense for you.": "আপনার স্বাস্থ্য ও চিকিৎসার ইতিহাস অনুযায়ী নিয়মিত কী কী পরীক্ষা দরকার, তা জেনে নিন।",
  "Nutrition and exercise": "পুষ্টি ও শরীরচর্চা",
  "Work out how to fit balanced meals and regular physical activity into your day.": "প্রতিদিনের রুটিনে সুষম খাবার ও শরীরচর্চার জায়গা করে নেওয়ার উপায় নিয়ে কথা বলুন।",
  "Follow-up visits": "পরবর্তী সাক্ষাৎ",
  "Review changes since your last appointment, go over test results and ask questions about your care.": "আগের সাক্ষাতের পর কী পরিবর্তন হয়েছে জানান। রিপোর্ট দেখান এবং চিকিৎসা নিয়ে প্রশ্ন করুন।",
  "Who is %name%?": "ডাঃ অরুণোদয় মণ্ডল কে?",
  "%short% is a general physician in Kolkata and a graduate of Calcutta National Medical College. He received the Padma Shri for Medicine in 2020.": "তিনি কলকাতার একজন জেনারেল ফিজিশিয়ান। কলকাতা ন্যাশনাল মেডিকেল কলেজ থেকে এমবিবিএস পাশ করেছেন। চিকিৎসায় অবদানের জন্য ২০২০ সালে পদ্মশ্রী পান।",
  "How does he approach patient care?": "তিনি কীভাবে রোগীদের চিকিৎসা করেন?",
  "He takes time to listen, asks about daily routines and encourages patients to speak openly about their concerns.": "তিনি মন দিয়ে রোগীর কথা শোনেন, রোজকার অভ্যাস সম্পর্কে জানতে চান এবং খোলাখুলি প্রশ্ন করতে উৎসাহ দেন।",
  "Does he offer guidance on preventive healthcare?": "তিনি কি রোগ প্রতিরোধ নিয়ে পরামর্শ দেন?",
  "Yes. He discusses regular exercise, balanced meals, daily habits and timely medical check-ups.": "হ্যাঁ। শরীরচর্চা, সুষম খাবার, দৈনন্দিন অভ্যাস ও সময়মতো স্বাস্থ্য পরীক্ষা নিয়ে তিনি আলোচনা করেন।",
  "What is his work in the Sundarbans?": "সুন্দরবনে তিনি কী কাজ করেন?",
  "Since 2000, %short% has organised free medical care for people in remote communities through Sujan Sundarban.": "২০০০ সাল থেকে সুজন সুন্দরবনের মাধ্যমে তিনি প্রত্যন্ত এলাকার মানুষের জন্য বিনামূল্যে চিকিৎসার ব্যবস্থা করছেন।",
  "Why did he receive the Padma Shri?": "তিনি কেন পদ্মশ্রী পেলেন?",
  "The Government of India recognised his contribution to medicine, including his work bringing healthcare to underserved communities.": "প্রত্যন্ত এলাকার মানুষের কাছে চিকিৎসা পৌঁছে দেওয়া সহ চিকিৎসাক্ষেত্রে তাঁর অবদানের স্বীকৃতি দিয়েছে ভারত সরকার।",
  "How can I book an appointment?": "কীভাবে সাক্ষাতের সময় নেব?",
  "Select Book Appointment or call +91 94332 07600. Please book in advance for a visit to Bangur Health Clinic.": "‘সময় নিন’ বেছে নিন অথবা +৯১ ৯৪৩৩২ ০৭৬০০ নম্বরে ফোন করুন। বাঙুর হেলথ ক্লিনিকে যাওয়ার আগে সময় নিয়ে নিন।",
  "In 2000, %name% opened his home in Chandanpur to patients who could not afford a consultation. Today, the free clinic serves families across the islands of the Sundarbans.": "২০০০ সালে চন্দনপুরে নিজের বাড়িতে ডাঃ মণ্ডল আর্থিকভাবে অসচ্ছল রোগীদের বিনামূল্যে চিকিৎসা শুরু করেন। আজ সুন্দরবনের বিভিন্ন দ্বীপের মানুষ এই পরিষেবা পান।",
  "Care that fits daily life": "দৈনন্দিন জীবনের সঙ্গে মানানসই চিকিৎসা",
  "A visit starts with how you feel and what has changed in your routine.": "আপনি কেমন আছেন আর আপনার রোজকার কাজে কী বদল এসেছে, তা দিয়েই কথা শুরু হয়।",
  "Time to listen": "আপনার কথা শোনা",
  "Describe what brought you in, even if you are unsure which details matter.": "কোন তথ্য জরুরি বুঝতে না পারলেও, কী সমস্যা নিয়ে এসেছেন তা নিজের মতো করে বলুন।",
  "Clear explanations": "সহজ ভাষায় ব্যাখ্যা",
  "Ask what a finding means and why a test or treatment might be useful.": "রিপোর্টের অর্থ কী এবং কোনও পরীক্ষা বা চিকিৎসা কেন দরকার হতে পারে, জেনে নিন।",
  "A practical plan": "বাস্তবসম্মত পরিকল্পনা",
  "Discuss how the next steps fit your meals, work and responsibilities at home.": "খাওয়াদাওয়া, কাজ ও বাড়ির দায়িত্বের সঙ্গে কীভাবে চিকিৎসা চালাবেন, আলোচনা করুন।",
  "Your visit, step by step": "আপনার সাক্ষাৎ, ধাপে ধাপে",
  "A little preparation can help you make the most of your time with the doctor.": "সামান্য প্রস্তুতি চিকিৎসকের সঙ্গে সময়টা ভালোভাবে কাজে লাগাতে সাহায্য করে।",
  "Confirm your visit": "সময় নিশ্চিত করুন",
  "Confirm your appointment time before travelling to the clinic.": "চেম্বারে যাওয়ার আগে সাক্ষাতের সময় নিশ্চিত করুন।",
  "Gather your records": "কাগজপত্র গুছিয়ে নিন",
  "Bring recent reports, prescriptions and a list of medicines.": "সাম্প্রতিক রিপোর্ট, প্রেসক্রিপশন ও ওষুধের তালিকা সঙ্গে আনুন।",
  "Talk things through": "সমস্যা নিয়ে কথা বলুন",
  "Explain when your symptoms began and what has changed since.": "কবে থেকে উপসর্গ শুরু হয়েছে ও তার পর কী বদলেছে তা বলুন।",
  "Plan your follow-up": "পরবর্তী সাক্ষাতের পরিকল্পনা করুন",
  "Check what to do next and when to return for a review.": "এর পর কী করবেন ও কবে আবার দেখাবেন তা জেনে নিন।",
  "Care philosophy": "চিকিৎসার দৃষ্টিভঙ্গি",
  "Consultation guide": "সাক্ষাতের প্রস্তুতি",
  "1 mode": "১টি মাধ্যম"
};
  const terms = Object.fromEntries(Object.entries(translations).map(([key, text]) =>
    [key.replaceAll('%name%', displayName).replaceAll('%short%', shortName), text]));
  const root = document.documentElement;
  const name = document.querySelector('.hero-title');
  const original = Array.from(name.childNodes);
  const targets = ['.site-header', 'main', '.footer-inner'];
  const qrLabels = {
    show_qr:'ডাক্তারের QR কোড দেখুন',close_qr:'QR কোড বন্ধ করুন',share:'শেয়ার',
    qr_title:'আপনার ডাক্তারকে জানুন',qr_label:'QR কোড দেখুন',qr_studio:'KYD-QR Studio',
    qr_subtitle:'আপনার ডাক্তারকে জানুন – QR কোড',qr_prompt:'সর্বত্র আপনার পেশাগত পরিচয়',
    qr_alt:'ডাক্তারের প্রোফাইলের QR কোড',qr_loading:'QR কোড লোড হচ্ছে…',
    qr_unavailable:'QR কোড পাওয়া যাচ্ছে না। এই উইন্ডোটি বন্ধ করে শেয়ার ব্যবহার করুন।',
    qr_share:'QR কোড শেয়ার করুন',qr_download_short:'ডাউনলোড',qr_download:'QR কোড ডাউনলোড করুন',
    qr_back:'QR কোডে ফিরুন',qr_format:'একটি আকার বেছে নিন',qr_square:'বর্গাকার',qr_portrait:'পোর্ট্রেট',
    qr_story:'স্টোরি / স্ট্যাটাস',qr_pin:'পিন',qr_wide:'প্রশস্ত',
    qr_copied:'QR ছবিটি কপি হয়েছে। আপনার বার্তায় পেস্ট করুন।',
    qr_share_error:'শেয়ার করা যাচ্ছে না। QR কোডটি ডাউনলোড করুন।',
    qr_error:'কার্ডটি সংরক্ষণ করা যায়নি। ছবি এবং QR কোডটি পরীক্ষা করুন।'
  };
  function translateQR(bengali) {
    for (const el of document.querySelectorAll('[data-profile-qr], [data-profile-qr] *, #profile-qr *')) {
      for (const attr of ['', 'aria-label', 'alt']) {
        const key = el.getAttribute('data-l10n'+(attr ? '-'+attr : ''))?.split('.')[1];
        if (!Object.hasOwn(qrLabels, key)) continue;
        const memo = 'data-original-'+(attr || 'text');
        if (!el.hasAttribute(memo)) el.setAttribute(memo, attr ? el.getAttribute(attr) : el.textContent);
        const value = bengali ? qrLabels[key] : el.getAttribute(memo);
        if (attr) el.setAttribute(attr, value);
        else el.textContent = value;
      }
    }
  }

  const translated = new Map();
  function update(bengali) {
    root.lang = bengali ? 'bn' : 'en';
    translateQR(bengali);
    if (bengali) {
      for (const selector of targets) {
        const region = document.querySelector(selector);
        if (!region) continue;
        const walk = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const node = walk.currentNode;
          const key = node.data.trim();
          if (!Object.hasOwn(terms, key) || node.parentElement.closest('script,style,.language,.hero-title')) continue;
          translated.set(node, node.data);
          node.data = node.data.replace(key, terms[key]);
        }
      }
      name.textContent = terms[displayName] || displayName;
    } else {
      for (const [node, text] of translated) node.data = text;
      translated.clear();
      name.replaceChildren(...original);
    }
    toggle.lang = bengali ? 'en' : 'bn';
    toggle.querySelector('span').textContent = bengali ? 'English' : 'বাংলা';
    toggle.setAttribute('aria-label', bengali ? 'Read profile in English' : 'বাংলায় পড়ুন');
    refreshReadMore();
    document.querySelectorAll('.read-more-wrap').forEach(wrap => window.DigiDrReadMore?.check(wrap));
  }
  function refreshReadMore() {
    const wrap = document.querySelector('.read-more-wrap');
    const label = wrap?.querySelector('.read-more-btn span');
    const key = wrap?.classList.contains('is-expanded') ? 'Read Less' : 'Read More';
    if (label) label.textContent = root.lang === 'bn' ? terms[key] : key;
  }
  document.querySelector('.read-more-btn')?.addEventListener('click', () => queueMicrotask(refreshReadMore));
  toggle.addEventListener('click', () => update(root.lang !== 'bn'));
})();


/* Animate on entry only once. No scroll interception or hidden initial state. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const mouse = matchMedia('(pointer:fine) and (hover:hover)');
  let observer;
  const effects = new Set();
  const zones = document.querySelectorAll('.hero-stage,.hero-stats-grid,.hero-stat-box,.medallion,.care-photo,.service-card,.visit-steps li,.care-pillars li');
  const offsets = new Map();
  let pending = 0;
  function paint() {
    pending = 0;
    for (const [element, {x,y}] of offsets) {
      const box = element.getBoundingClientRect();
      const px = Math.min(1,Math.max(0,(x-box.left)/box.width));
      const py = Math.min(1,Math.max(0,(y-box.top)/box.height));
      const style = element.style;
      if (element.matches('.hero-stage,.care-photo')) {
        style.setProperty('--drift-x', (px-.5)*14+'px');
        style.setProperty('--drift-y', (py-.5)*8+'px');
      } else if (element.matches('.hero-stats-grid')) {
        style.setProperty('--glow', px*100+'%');
      } else {
        style.setProperty('--hx',px*100+'%');
        style.setProperty('--hy',py*100+'%');
        style.setProperty('--tilt-x',(0.5-py)*16+'deg');
        style.setProperty('--tilt-y',(px-.5)*16+'deg');
      }
    }
    offsets.clear();
  }
  function move(event) {
    if (!motion.matches || !mouse.matches || event.pointerType==='touch') return;
    offsets.set(event.currentTarget,{x:event.clientX,y:event.clientY});
    if (!pending) pending = requestAnimationFrame(paint);
  }
  function reset(element) {
    offsets.delete(element);
    for (const prop of ['--hx','--hy','--drift-x','--drift-y','--glow','--tilt-x','--tilt-y']) element.style.removeProperty(prop);
  }
  zones.forEach(el=>{
    el.addEventListener('pointermove',move,{passive:true});
    el.addEventListener('pointerleave',()=>reset(el));
  });
  function sync() {
    if (!motion.matches) {
      observer?.disconnect();
      effects.forEach(animation=>animation.cancel());
      effects.clear();
      zones.forEach(reset);
      return;
    }
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    observer = new IntersectionObserver(entries=>{
      let order=0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el=entry.target;
        observer.unobserve(el);
        el.dataset.arrived='true';
        if (entry.boundingClientRect.top<50 || el.contains(document.activeElement)) continue;
        const animation=el.animate(
          [{opacity:.35,translate:'0 15px'},{opacity:1,translate:'0 0'}],
          {duration:650,delay:Math.min(order++,3)*65,easing:'cubic-bezier(.18,.76,.22,1)',fill:'backwards'}
        );
        effects.add(animation);
        animation.onfinish=()=>effects.delete(animation);
      }
    },{rootMargin:'0px 0px 15px 0px'});
    document.querySelectorAll('.medallion,.honour-copy,.about-heading,.services-header,.service-card,.care-notes header,.care-pillars li,.story,.visit-steps li,.contact-header,.contact-grid,.faq-header,.faq-item').forEach(el=>{
      if (!el.dataset.arrived) observer.observe(el);
    });
  }
  sync();
  motion.addEventListener('change',sync);
})();

/* Keep service images decorative and independent of the server's service order. */
(() => {
  const scene = document.querySelector('.service-scene');
  const rows = Array.from(document.querySelectorAll('#services .service-card'));
  if (!scene || !rows.length) return;
  function activate(row, image) {
    rows.forEach(el => el.classList.toggle('current-care', el === row));
    for (const photo of scene.children) photo.classList.toggle('showing', photo === image);
  }
  rows.forEach((row, i) => {
    const title = row.querySelector('h3').textContent;
    const type = /nutrit|exercise|lifestyle|diet/i.test(title) ? 'habits'
      : /follow.?up|review|report/i.test(title) ? 'review'
      : /prevent|check|screen|blood pressure|hypertension/i.test(title) ? 'check' : 'consult';
    const photo = scene.querySelector('[data-scene="' + type + '"]');
    const icon = row.querySelector('.service-icon');
    const preview = photo.cloneNode(false);
    preview.className = 'service-preview';
    icon.append(preview);
    if (!i) activate(row, photo);
    if (rows.length > 1) row.tabIndex = 0;
    for (const event of ['pointerenter','focusin','click']) {
      row.addEventListener(event, () => activate(row, photo));
    }
  });
  for (const image of scene.querySelectorAll('img')) {
    if (!rows.some(row => row.querySelector('.service-preview')?.src === image.src)) image.remove();
  }
})();

