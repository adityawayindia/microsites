/* Show this recognition and community work only on Dr. Mondal’s profile. */
(() => {
  const one = selector => document.querySelector(selector);
  const doctor = (document.body.dataset.record || '').trim().replace(/^dr\.?\s+/i, '');
  const own = /^arunoday\s+mondal$/i.test(doctor);
  document.body.classList.toggle('practice-owner', own);
  if (!own) document.querySelectorAll('[data-mondal]').forEach(el => el.remove());
  const badge = one('.verified');
  if (badge && own && one('[data-profile-mci]')?.textContent.trim() === '41002') badge.hidden = false;
  const portrait = one('.hero-image');
  if (portrait && !/\/portrait\.webp(?:[?#]|$)/i.test(portrait.src)) portrait.parentElement.dataset.photo = '';
  const header = one('.site-header');
  if (header) new ResizeObserver(() => {
    document.documentElement.style.scrollPaddingTop = (header.offsetHeight + 8) + 'px';
  }).observe(header);
})();

/* Animate on entry only once. No scroll interception or hidden initial state. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const mouse = matchMedia('(pointer:fine) and (hover:hover)');
  let observer;
  const effects = new Set();
  const zones = document.querySelectorAll('.hero-stage,.medallion,.care-photo,.service-card,.visit-steps li,.care-pillars li');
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
    for (const prop of ['--hx','--hy','--drift-x','--drift-y','--tilt-x','--tilt-y']) element.style.removeProperty(prop);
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
  function activate(row) {
    rows.forEach(el => el.classList.toggle('current-care', el === row));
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
    icon.prepend(preview);
    if (!i) activate(row);
    if (rows.length > 1) row.tabIndex = 0;
    for (const event of ['pointerenter','focusin','click']) {
      row.addEventListener(event, () => activate(row));
    }
  });
  scene.remove();
})();

