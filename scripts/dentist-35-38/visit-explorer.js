/* Visit preparation explorer: no API calls, patient data or automatic cycling. */
(() => {
  const section = document.getElementById('visit-notes');
  if (!section || section.querySelector('.visit-controls')) return;
  const heading = section.querySelector('.examination-heading');
  const figure = section.querySelector('.examination-photo');
  const image = figure?.querySelector('img');
  const notes = [...section.querySelectorAll('.examination-note')];
  if (!heading || !figure || !image || notes.length !== 3) return;
  /* VISIT_SCENES */
  const drawings = makeVisitScenes();
  const scenes = drawings.map((drawing, i) => {
    if (!drawing) return image;
    const scene = document.createElement('div');
    scene.className = 'visit-scene';
    scene.innerHTML = drawing;
    scene.hidden = true;
    figure.append(scene);
    return scene;
  });
  const controls = document.createElement('div');
  controls.className = 'visit-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Explore your dental visit');
  const announcement = document.createElement('p');
  announcement.className = 'visit-announcement';
  announcement.setAttribute('role', 'status');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let animations = [];
  function stopMotion() { animations.forEach(animation => animation.cancel()); animations = []; }
  function animateScene() {
    stopMotion();
    if (motion.matches || !Element.prototype.animate) return;
    const scene = scenes[active];
    animations.push(scene.animate([{ opacity: .4, transform: 'perspective(900px) translateY(16px) rotateX(7deg)' }, { opacity: 1, transform: 'perspective(900px) translateY(0) rotateX(0)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }));
    scene.querySelectorAll('[data-visit-float]').forEach(part => animations.push(part.animate([{ translate: '0 10px' }, { translate: '0 -7px', offset: .48 }, { translate: '0 0' }], { duration: 1400, easing: 'ease-in-out' })));
    scene.querySelectorAll('[data-visit-spark]').forEach(part => animations.push(part.animate([{ opacity: .15 }, { opacity: 1, offset: .5 }, { opacity: .7 }], { duration: 1200, easing: 'ease-in-out' })));
    scene.querySelectorAll('[data-visit-draw]').forEach(line => {
      const length = line.getTotalLength();
      animations.push(line.animate([{ strokeDasharray: `${length}`, strokeDashoffset: length }, { strokeDasharray: `${length}`, strokeDashoffset: 0 }], { duration: 850, easing: 'ease-out' }));
    });
  }
  const buttons = ['Prepare', 'Discuss', 'Plan'].map((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'visit-step';
    button.innerHTML = `<span class="visit-step-number" aria-hidden="true">${index + 1}</span>${label}`;
    notes[index].id ||= `visit-step-${index + 1}`;
    button.setAttribute('aria-controls', notes[index].id);
    button.addEventListener('click', () => select(index, true));
    button.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' ? (index + 1) % 3 : event.key === 'ArrowLeft' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
      if (next === null) return;
      event.preventDefault();
      buttons[next].focus();
      select(next, true);
    });
    controls.append(button);
    return button;
  });
  function select(index, animate) {
    active = index;
    scenes.forEach((scene, i) => { scene.hidden = i !== index; });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    notes.forEach((note, i) => note.classList.toggle('is-visit-active', i === index));
    if (animate) { announcement.textContent = notes[index].querySelector('h3').textContent + '. ' + notes[index].querySelector('p').textContent; animateScene(); }
  }
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'visit-replay';
  replay.innerHTML = '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Replay animation';
  replay.addEventListener('click', animateScene);
  const syncMotion = () => { stopMotion(); replay.disabled = motion.matches; replay.title = motion.matches ? 'Animations are paused by your reduced-motion preference' : 'Replay the selected illustration'; };
  image.hidden = true;
  figure.classList.add('visit-ready');
  heading.append(controls, replay, announcement);
  select(0, false);
  syncMotion();
  motion.addEventListener('change', syncMotion);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { animateScene(); observer.disconnect(); } }, { threshold: .3 });
    observer.observe(figure);
  }
})();
