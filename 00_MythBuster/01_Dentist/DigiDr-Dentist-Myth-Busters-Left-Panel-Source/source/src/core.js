const Lab = {
  modules: new Map(),
  register(module) { if (this.modules.has(module.id)) throw new Error('Duplicate activity '+module.id); this.modules.set(module.id,module); }
};

Lab.mount = function(root) {
  if (!root) return;
  root.smileLab?.destroy?.();
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = name => `<i class="sl-icon" data-lucide="${esc(name)}" aria-hidden="true"></i>`;
  const media = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  const settings = {motion:!media.matches,sound:false};
  const completed = new Set();
  const sessionValues = new Map();
  const session = {get:(key,fallback)=>sessionValues.has(key)?sessionValues.get(key):fallback,set:(key,value)=>{sessionValues.set(key,value);return true;}};
  const effects = new Set();
  const motionSubscribers = new Set();
  let active=null, renderCleanups=[], moduleCleanups=[], appCleanups=[], isOnscreen=true, destroyed=false, particleFrame=0, toastTimer=0, audio=null;
  let storageAvailable=true;
  try { const key='digidr-smile-test'; localStorage.setItem(key,'1'); localStorage.removeItem(key); } catch (_) { storageAvailable=false; }
  const storage = {
    get(key,fallback) { try {const value=localStorage.getItem('digidr-smile-v1:'+key); return value === null ? fallback : JSON.parse(value);} catch (_) {storageAvailable=false; return fallback;} },
    set(key,value) { try {localStorage.setItem('digidr-smile-v1:'+key,JSON.stringify(value)); return true;} catch (_) {storageAvailable=false; return false;} }
  };
  const modules=()=>[...Lab.modules.values()].sort((a,b)=>a.id.localeCompare(b.id));
  const visible=()=>!destroyed&&!document.hidden&&isOnscreen&&!root.closest('[hidden]');
  const motion=()=>settings.motion&&!media.matches&&visible();
  const paintIcons=()=>{try{globalThis.lucide?.createIcons?.({attrs:{width:20,height:20,'stroke-width':1.8}});}catch(_){}};
  const say=text=>{const live=root.querySelector('[data-sl-live]');if(live)live.textContent=text;};
  const cancelEffects=()=>{effects.forEach(a=>{try{a.cancel();}catch(_){}});effects.clear();if(particleFrame)cancelAnimationFrame(particleFrame);particleFrame=0;const c=root.querySelector('canvas');const g=c?.getContext?.('2d');g?.clearRect(0,0,c.width,c.height);};
  const animate=(element,keyframes,options={})=>{if(!motion()||!element?.animate)return null;const a=element.animate(keyframes,options);effects.add(a);a.finished?.then(()=>effects.delete(a)).catch(()=>effects.delete(a));return a;};
  function ambient() {
    cancelEffects();
    if(!motion())return;
    const all=[...root.querySelectorAll('[data-sl-motion]')];
    all.slice(0,42).forEach((el,i)=>{
      const type=el.dataset.slMotion;
      const spec=type==='bubble' ? [[{opacity:0,transform:'translateY(8px) scale(.75)'},{opacity:.8,offset:.25},{opacity:.65,offset:.7},{opacity:0,transform:'translateY(-22px) scale(1.05)'}],3200+i%3*280,'linear']
        : type==='sway' ? [[{transform:'rotate(-5deg) translateX(-2px)'},{transform:'rotate(5deg) translateX(2px)'},{transform:'rotate(-5deg) translateX(-2px)'}],4200,'ease-in-out']
        : type==='brush' ? [[{transform:'rotate(-2deg)'},{transform:'rotate(2deg)'},{transform:'rotate(-2deg)'}],2800,'ease-in-out']
        : type==='pulse' ? [[{transform:'scale(.94)',opacity:.6},{transform:'scale(1.04)',opacity:1},{transform:'scale(.94)',opacity:.6}],3500,'ease-in-out']
        : [[{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],3900+i%4*200,'ease-in-out'];
      animate(el,spec[0],{duration:spec[1],iterations:Infinity,easing:spec[2],delay:-i*300});
    });
  }
  const sceneChanged=()=>{paintIcons();ambient();};
  const listen=(element,type,fn,list=appCleanups)=>{if(!element)return;element.addEventListener(type,fn);list.push(()=>element.removeEventListener(type,fn));};
  function tone() {
    if(!settings.sound||!visible())return;
    try {const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return;audio ||= new Audio();audio.resume?.();[523,659,784].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,audio.currentTime+i*.08);g.gain.exponentialRampToValueAtTime(.055,audio.currentTime+i*.08+.02);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+i*.08+.2);o.connect(g);g.connect(audio.destination);o.start(audio.currentTime+i*.08);o.stop(audio.currentTime+i*.08+.22);});}catch(_){}
  }
  function celebrate() {
    tone();if(!motion())return;
    const canvas=root.querySelector('[data-sl-particles]'),g=canvas?.getContext?.('2d');if(!g)return;
    const bounds=root.getBoundingClientRect(),w=bounds.width,h=Math.min(bounds.height,650),ratio=Math.min(globalThis.devicePixelRatio||1,2);
    canvas.width=w*ratio;canvas.height=h*ratio;canvas.style.height=h+'px';g.setTransform(ratio,0,0,ratio,0,0);
    if(particleFrame)cancelAnimationFrame(particleFrame);
    const born=performance.now(),dots=Array.from({length:28},(_,i)=>({x:w*.5,y:170,vx:Math.cos(i*2.4)*170,vy:-70-Math.random()*130,s:3+Math.random()*4}));
    const frame=now=>{const t=(now-born)/1000;g.clearRect(0,0,w,h);if(t>1.15||!motion()){particleFrame=0;return;}dots.forEach((p,i)=>{g.globalAlpha=Math.max(0,1-t/1.15);g.fillStyle=i%3===0?'#FFD84D':i%3===1?'#2458F6':'#9BB4FF';g.fillRect(p.x+p.vx*t,p.y+p.vy*t+145*t*t,p.s,p.s);});g.globalAlpha=1;particleFrame=requestAnimationFrame(frame);};particleFrame=requestAnimationFrame(frame);
  }
  const sources=items=>`<details class="sl-source"><summary class="cursor-interaction">Read the sources</summary><ul>${items.filter(s=>/^https:\/\//.test(s.url)).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul></details>`;
  function toast(text) {const el=root.querySelector('[data-sl-toast]');if(!el)return;clearTimeout(toastTimer);el.textContent=text;el.hidden=false;toastTimer=setTimeout(()=>{el.hidden=true;},2600);say(text);}
  function updateCollection(){root.querySelectorAll('[data-sl-count]').forEach(el=>el.textContent=String(completed.size));root.querySelectorAll('[data-sl-progress]').forEach(el=>{el.style.width=(completed.size*10)+'%';});}
  function complete(){if(!active||completed.has(active))return;completed.add(active);updateCollection();toast('Discovery collected · '+completed.size+' of 10 explored');}
  const button=(label,attrs='')=>`<button type="button" class="sl-primary cursor-interaction" ${attrs}>${label}</button>`;
  async function copy(text,fallbackSelector){try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(text);say('Copied. Your checklist is ready to paste.');return true;}catch(_){const input=root.querySelector(fallbackSelector);if(input){input.hidden=false;input.value=text;input.focus?.();input.select?.();}say('Select and copy the checklist below.');return false;}}
  function downloadText(text,name){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.href=url;a.download=name;root.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function clearModule(){renderCleanups.splice(0).forEach(fn=>fn());moduleCleanups.splice(0).forEach(fn=>fn());cancelEffects();motionSubscribers.clear();}
  const header=()=>`<header class="sl-header"><div class="sl-brand"><span class="sl-brandmark">${icon('sparkles')}</span><div><strong>Smile Lab<span class="sl-brand-dot">.</span></strong><small>by DigiDr</small></div></div><div class="sl-tools"><button type="button" class="sl-tool cursor-interaction" data-sl-motion-toggle>${icon('pause')}<span>Pause motion</span></button><button type="button" class="sl-tool sl-sound cursor-interaction" data-sl-sound-toggle aria-pressed="false">${icon('volume-x')}<span>Sound off</span></button></div></header>`;
  function installShell(){root.innerHTML=`<div class="sl-app">${header()}<main class="sl-main" data-sl-main></main><footer class="sl-footer"><span>${icon('book-open')}A little curiosity. A useful discovery.</span><span>General dental education</span></footer><canvas class="sl-particles" data-sl-particles aria-hidden="true"></canvas><div class="sl-toast" data-sl-toast hidden></div><p class="sl-sr" data-sl-live role="status" aria-live="polite" aria-atomic="true"></p></div>`;
    listen(root.querySelector('[data-sl-motion-toggle]'),'click',()=>{if(media.matches)return;settings.motion=!settings.motion;syncMotion();say(settings.motion?'Animations playing.':'Animations paused.');});
    listen(root.querySelector('[data-sl-sound-toggle]'),'click',()=>{settings.sound=!settings.sound;const el=root.querySelector('[data-sl-sound-toggle]');el.innerHTML=`${icon(settings.sound?'volume-2':'volume-x')}<span>Sound ${settings.sound?'on':'off'}</span>`;el.setAttribute('aria-pressed',String(settings.sound));paintIcons();if(settings.sound)tone();});
  }
  function home(){clearModule();active=null;const main=root.querySelector('[data-sl-main]');const items=modules();
    main.innerHTML=`<section class="sl-home-hero"><div class="sl-hero-copy"><p class="sl-eyebrow">YOUR DENTAL DISCOVERY SPACE</p><h1>Little discoveries.<br><em>Bigger smiles.</em></h1><p class="sl-lead">Choose a quick activity.<br>Tap, explore and learn something useful.</p><div class="sl-hero-meta"><span>${icon('mouse-pointer-2')}Simple to play</span><span>${icon('clock-3')}Go at your pace</span></div></div><div class="sl-hero-art">${Lab.art('hero')}</div></section><section class="sl-gallery" aria-label="Choose a dental experience"><div class="sl-gallery-heading"><div><h2>What are you curious about?</h2><p>Pick any activity to begin.</p></div><div class="sl-collection"><strong><span data-sl-count>${completed.size}</span><span> / 10 explored</span></strong><div class="sl-collection-track" aria-hidden="true"><span data-sl-progress style="width:${completed.size*10}%"></span></div></div></div><div class="sl-cards">${items.map((m,i)=>`<button type="button" class="sl-card cursor-interaction ${completed.has(m.id)?'sl-card-done':''}" data-sl-open="${esc(m.id)}"><span class="sl-card-art sl-tone-${i%3}">${Lab.art(m.art,{compact:true})}<span class="sl-duration">${esc(m.time||'1 min')}</span>${completed.has(m.id)?`<span class="sl-completed-label">${icon('check')}Explored</span>`:''}</span><span class="sl-card-copy"><span class="sl-card-title">${esc(m.title)}</span><span class="sl-card-cue">${esc(m.cue)}</span><span class="sl-card-action">${completed.has(m.id)?'Explore again':'Let’s try it'}${icon('circle-play')}</span></span></button>`).join('')}</div></section>`;
    main.querySelectorAll('[data-sl-open]').forEach(el=>listen(el,'click',()=>open(el.dataset.slOpen),renderCleanups));sceneChanged();
  }
  function open(id){const module=Lab.modules.get(id);if(!module)return;clearModule();active=id;const main=root.querySelector('[data-sl-main]');main.innerHTML=`<div class="sl-activity-nav"><button type="button" class="sl-back cursor-interaction" data-sl-home>${icon('layout-grid')}All experiences</button><span class="sl-activity-label">${esc(module.category)}</span><span class="sl-nav-count"><span data-sl-count>${completed.size}</span> / 10 explored</span></div><section class="sl-activity" data-sl-activity aria-label="${esc(module.category)}"></section>`;
    const homeButton=main.querySelector('[data-sl-home]');listen(homeButton,'click',()=>{home();root.querySelector(`[data-sl-open="${id}"]`)?.focus?.({preventScroll:true});},moduleCleanups);
    const host=main.querySelector('[data-sl-activity]');
    const ctx={host,esc,icon,art:(kind,options)=>Lab.art(kind,options),motion,animate,celebrate,complete,say,button,sources,copy,downloadText,storage,session,storeAvailable:()=>storageAvailable,sceneChanged,
      show(html){renderCleanups.splice(0).forEach(fn=>fn());cancelEffects();host.innerHTML=html;sceneChanged();},
      on(selector,event,handler){host.querySelectorAll(selector).forEach(el=>listen(el,event,handler,renderCleanups));},
      update(selector,text){host.querySelectorAll(selector).forEach(el=>el.textContent=text);},
      cleanup(fn){moduleCleanups.push(fn);},
      onMotionChange(fn){motionSubscribers.add(fn);const remove=()=>motionSubscribers.delete(fn);moduleCleanups.push(remove);return remove;}
    };
    module.mount(ctx);paintIcons();const first=host.querySelector('button:not(:disabled),input:not(:disabled),select,textarea');first?.focus?.({preventScroll:true});say(module.title+'. '+module.cue);
  }
  function syncMotion(){root.dataset.motion=String(settings.motion&&!media.matches&&visible());const el=root.querySelector('[data-sl-motion-toggle]');if(el){el.disabled=media.matches;el.innerHTML=`${icon(settings.motion&&!media.matches?'pause':'play')}<span>${media.matches?'Motion off':settings.motion?'Pause motion':'Play motion'}</span>`;el.setAttribute('aria-label',media.matches?'Animation is off because your device requests reduced motion':settings.motion?'Pause decorative animation':'Play decorative animation');}motionSubscribers.forEach(fn=>fn(motion()));if(motion())ambient();else cancelEffects();paintIcons();}
  const visibility=()=>{if(visible())syncMotion();else {cancelEffects();root.querySelectorAll('video').forEach(v=>v.pause?.());motionSubscribers.forEach(fn=>fn(false));}};
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{isOnscreen=entries.some(e=>e.isIntersecting);visibility();},{threshold:.01}):null;
  const mutation=typeof MutationObserver==='function'?new MutationObserver(visibility):null;
  const destroy=()=>{destroyed=true;clearModule();appCleanups.splice(0).forEach(fn=>fn());clearTimeout(toastTimer);observer?.disconnect();mutation?.disconnect();audio?.close?.();};
  installShell();home();syncMotion();observer?.observe(root);mutation?.observe(root,{attributes:true,attributeFilter:['hidden']});listen(document,'visibilitychange',visibility);if(media.addEventListener)listen(media,'change',syncMotion);
  root.smileLab={open,home,destroy,settings,completed,modules:Lab.modules,storage,active:()=>active};
  const initial=root.dataset.initial || (()=>{try{return new URL(location.href).searchParams.get('experience');}catch(_){return null;}})();
  if(initial&&Lab.modules.has(initial))open(initial);
};
