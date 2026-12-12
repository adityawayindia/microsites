/* Decorative motion only. All content and controls are available before this runs. */
(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet();
  const active = new Set();
  let observer;

  function play(element, frames, duration, delay = 0) {
    if (!element?.animate || preference.matches) return;
    const animation = element.animate(frames, {
      duration, delay, easing: 'cubic-bezier(.20,.72,.25,1)', fill: 'backwards'
    });
    active.add(animation);
    animation.finished.then(() => active.delete(animation), () => active.delete(animation));
  }

  function reveal(entries) {
    let sequence = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      const item = entry.target;
      observer.unobserve(item);
      seen.add(item);
      const delay = Math.min(sequence++, 3) * 55;
      if (item.matches('.service-icon')) {
        play(item, [{ translate: '0 7px', rotate: '-5deg', scale: '.95' },
                    { translate: '0 0', rotate: '0deg', scale: '1' }], 490, delay);
      } else {
        play(item.querySelector('img'), [{ scale: '1.038' }, { scale: '1' }], 670, delay);
      }
    });
  }

  function sync() {
    observer?.disconnect();
    for (const animation of active) animation.cancel();
    active.clear();
    if (preference.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(reveal, { threshold: .18 });
    document.querySelectorAll('.service-icon,.gallery-item').forEach(item => {
      if (!seen.has(item)) observer.observe(item);
    });
  }

  sync();
  const portrait = document.querySelector('#home .hero-portrait');
  if (portrait && getComputedStyle(portrait).animationName === 'none') {
    play(portrait.querySelector('img'), [{ scale: '1.028' }, { scale: '1' }], 730);
  }
  const viewer = document.getElementById('galleryLightboxImage');
  viewer?.addEventListener('load', () => {
    if (viewer.closest('[aria-hidden="false"],.is-open')) {
      play(viewer, [{ scale: '.985' }, { scale: '1' }], 230);
    }
  });
  preference.addEventListener('change', sync);
})();
(function optical(){
 const frame=document.querySelector('.hero-visual');if(!frame)return;
 const allowed=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');frame.setAttribute('data-optical','');
 frame.addEventListener('pointermove',event=>{
   if(!allowed.matches)return;
   const r=frame.getBoundingClientRect();
   frame.style.setProperty('--portrait-x',((event.clientX-r.left)/r.width*3-1.5).toFixed(2)+'px');
   frame.style.setProperty('--portrait-y',((event.clientY-r.top)/r.height*3-1.5).toFixed(2)+'px');
 },{passive:true});
 frame.addEventListener('pointerleave',()=>{frame.style.removeProperty('--portrait-x');frame.style.removeProperty('--portrait-y');});
})();

(function installAtmosphere(){
 const stage=document.querySelector('#home .hero-stage');if(!stage||stage.querySelector('.practice-light'))return;
 const light=document.createElement('span');light.className='practice-light';light.setAttribute('aria-hidden','true');stage.prepend(light);
 const pointer=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
 let frame=0,x=0,y=0;
 function paint(){const b=stage.getBoundingClientRect();frame=0;if(!b.width||!b.height)return;light.style.setProperty('--light-x',Math.round((x-b.left)/b.width*100)+'%');light.style.setProperty('--light-y',Math.round((y-b.top)/b.height*100)+'%');}
 stage.addEventListener('pointermove',e=>{if(!pointer.matches||e.pointerType==='touch')return;x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(paint);},{passive:true});
 function reset(){cancelAnimationFrame(frame);frame=0;light.style.removeProperty('--light-x');light.style.removeProperty('--light-y');}
 stage.addEventListener('pointerleave',reset);pointer.addEventListener('change',reset);
})();
