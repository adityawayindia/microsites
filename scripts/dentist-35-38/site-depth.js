/* Finite entrance motion and gentle pointer depth; content never depends on animation. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const running = new Set();
  const cards = [...document.querySelectorAll('.service-card')];
  cards.forEach(card => {
    card.classList.add('depth-card');
    let frame = 0, point = null;
    card.addEventListener('pointermove', event => {
      if (motion.matches || !pointer.matches) return;
      point = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = card.getBoundingClientRect();
        const x = Math.max(0,Math.min(1,(point.x-rect.left)/rect.width));
        const y = Math.max(0,Math.min(1,(point.y-rect.top)/rect.height));
        card.style.setProperty('--pointer-x', `${x*100}%`);
        card.style.setProperty('--pointer-y', `${y*100}%`);
        card.style.setProperty('--tilt-x', `${(0.5-y)*3}deg`);
        card.style.setProperty('--tilt-y', `${(x-0.5)*3}deg`);
      });
    }, { passive:true });
    const reset = () => { cancelAnimationFrame(frame); frame=0; card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y'); };
    card.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
  });
  if ('IntersectionObserver' in window && Element.prototype.animate) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (motion.matches) return;
      const animation = entry.target.animate([{ opacity:.65,translate:'0 12px' },{ opacity:1,translate:'0 0' }],{ duration:650,easing:'cubic-bezier(.2,.7,.2,1)' });
      running.add(animation);
      animation.finished.then(()=>running.delete(animation)).catch(()=>running.delete(animation));
    }),{threshold:.12});
    document.querySelectorAll('.practice-plate,.service-card,.contact-card,.gallery-item').forEach(element=>observer.observe(element));
  }
  motion.addEventListener('change',()=>{if(motion.matches){running.forEach(animation=>animation.cancel());running.clear();}});
})();
