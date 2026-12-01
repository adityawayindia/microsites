/* Five distinct activities. Sources are recorded in sources-B.json. */
(() => {
  'use strict';
  const ROOT_CANAL = {label:'NHS · Root canal treatment',url:'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/'};
  const DECAY = {label:'NIDCR · How tooth decay develops',url:'https://www.nidcr.nih.gov/health-info/tooth-decay'};
  const CLEAN = {label:'NHS · Keeping teeth clean',url:'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/'};
  const PREVENT = {label:'NHS · Preventing tooth decay',url:'https://www.nhs.uk/conditions/tooth-decay/'};
  const BRUSH = {label:'ADA · Brushing your teeth',url:'https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth'};
  const FLOSS = {label:'ADA · Cleaning between teeth',url:'https://www.mouthhealthy.org/all-topics-a-z/flossing'};
  const progress = (done,total,label) => `<div class="sb-progress-label"><span>${label}</span><strong>${done} / ${total}</strong></div><div class="sl-progress" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span class="sl-progress-fill" style="width:${done/total*100}%"></span></div>`;

  Lab.register({id:'E06',title:'Root canal journey',category:'Procedure Explorer',cue:'Explore before, during and after',icon:'route',art:'procedure',time:'2 min',mount(ctx){
    let step = 0;
    const seen = new Set([0]);
    const stops = [
      {label:'Before',icon:'message-circle',title:'First, understand the plan.',body:'Your dentist explains why treatment may help and discusses your options. Local anaesthetic is usually used to numb the area.',reveal:'You stay awake. You can agree on a hand signal if you need a pause.',ask:'What are my options, and how many appointments might I need?'},
      {label:'During',icon:'scan-line',title:'The work happens inside.',body:'The dentist removes infected pulp, cleans and shapes the canals, then fills and seals them. Treatment may involve more than one visit.',reveal:'A temporary filling can protect the tooth between appointments.',ask:'Will I have a temporary filling, and what should I avoid until the next visit?'},
      {label:'After',icon:'shield-check',title:'Protect the finished tooth.',body:'Follow the aftercare plan and attend follow-up appointments. A final restoration, sometimes a crown, may be needed to protect the tooth.',reveal:'The restoration and follow-up are part of the plan, too.',ask:'What restoration do I need, and when should I contact you during recovery?'}
    ];
    function render(){
      const s=stops[step];
      ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">PROCEDURE EXPLORER</p><h2 class="sl-title">A little less unknown.</h2><p class="sl-lead">Tap a stop to see what a root canal journey can involve.</p></div><nav class="sb-journey" aria-label="Treatment stages">${stops.map((v,i)=>`<button type="button" class="sb-stop cursor-interaction ${step===i?'sl-selected':''}" data-stop="${i}" aria-pressed="${step===i}"><span class="sb-stop-icon">${ctx.icon(seen.has(i)&&step!==i?'check':v.icon)}</span><span>${v.label}</span></button>`).join('')}</nav><div class="sl-layout"><div class="sl-stack"><p class="sl-kicker">${s.label.toUpperCase()} TREATMENT</p><h3 class="sb-heading">${s.title}</h3><p>${s.body}</p><div class="sl-feedback">${ctx.icon('lightbulb')}<p>${s.reveal}</p></div><div class="sl-takeaway"><span class="sl-kicker">A GOOD QUESTION TO ASK</span><p>“${s.ask}”</p></div><div class="sl-actions">${step>0?'<button type="button" class="sl-secondary cursor-interaction" data-prev>Previous stop</button>':''}${ctx.button(step<2?'Next stop':'Finish journey',step<2?'data-next':'data-finish')}</div></div><div class="sl-scene sb-journey-art">${ctx.art('procedure',{stage:step})}<span class="sb-scene-label">${s.label} · ${step+1} of 3</span></div></div><div class="sb-bottom-progress">${progress(seen.size,3,'Stops explored')}</div><p class="sl-note">A general overview. Your dentist will explain your own treatment and aftercare.</p>${ctx.sources([ROOT_CANAL])}`);
      ctx.on('[data-stop]','click',e=>go(Number(e.currentTarget.dataset.stop)));
      ctx.on('[data-prev]','click',()=>go(step-1));
      ctx.on('[data-next]','click',()=>go(step+1));
      ctx.on('[data-finish]','click',()=>{
        if(seen.size<3){go([0,1,2].find(i=>!seen.has(i)));return;}
        ctx.complete();ctx.celebrate();ctx.say('Journey explored. You now have three questions to discuss with your dentist.');
        ctx.host.querySelector('[data-finish]').textContent='Journey explored';
      });
    }
    function go(index){step=Math.max(0,Math.min(2,index));seen.add(step);render();ctx.host.querySelector(`[data-stop="${step}"]`)?.focus();ctx.say(`${stops[step].label}. ${stops[step].title}`);}
    render();
  }});

  Lab.register({id:'E07',title:'Cavity rewind',category:'What Happens Inside?',cue:'Slide through the tooth decay story',icon:'sliders-horizontal',art:'decay',time:'1 min',mount(ctx){
    let stage=0,repair=false;
    const seen=new Set([0]);
    const stages=[
      {name:'Protected surface',title:'Meet the enamel.',text:'Enamel is the hard outside of the tooth. The illustration starts with an intact surface.',take:'The outer layer is worth protecting.'},
      {name:'Acid challenge',title:'Bacteria can make acid.',text:'Bacteria use sugars and starches to make acids. Repeated acid attacks can remove minerals from enamel.',take:'Frequency matters as well as what you eat.'},
      {name:'Early mineral loss',title:'There can still be time.',text:'Before a hole forms, early decay can sometimes be stopped or reversed. Saliva and fluoride help restore minerals.',take:'A dentist can assess early changes and guide prevention.'},
      {name:'A cavity forms',title:'A hole is a different story.',text:'If mineral loss continues, the surface can break down into a cavity. An established hole needs dental assessment and treatment.',take:'Toothpaste does not fill an existing cavity.'}
    ];
    const toothPath='M99 60 C72 40 52 63 57 92 C60 120 75 178 88 208 C94 221 102 216 104 202 L118 153 Q124 140 130 153 L145 202 C149 219 158 220 163 206 C175 174 190 121 193 92 C197 63 176 42 149 60 Q124 72 99 60Z';
    const diagram=()=>`<svg class="sb-decay-diagram" viewBox="0 0 250 250" role="img" aria-label="${ctx.esc(repair?'Conceptual early mineral repair before a cavity exists':stages[stage].name+' shown on a simplified tooth')}" xmlns="http://www.w3.org/2000/svg"><circle cx="125" cy="128" r="106" fill="#EDF2FF"/><path d="${toothPath}" fill="#FFF6D5" stroke="#111E35" stroke-width="3"/><path d="M90 75 C72 75 72 96 80 120 L101 181 L111 143 Q125 114 139 143 L151 181 L173 119 C182 96 179 77 162 76 Q125 94 90 75Z" fill="#FFFFFF" stroke="#DCE4F1" stroke-width="2"/>${stage===3?'<path d="M144 61 l-4 12 12 3 -4 11 15 4 7 -19 -10 -15" fill="#111E35"/>':stage===2&&!repair?'<path d="M140 65q18-7 28 0l-8 17-21-4z" fill="#FFFFFF" stroke="#2458F6" stroke-width="2" stroke-dasharray="3 3"/>':''}${stage===1||stage===2&&!repair?[0,1,2,3,4].map((_,i)=>`<circle class="sb-acid-dot" cx="${92+i*18}" cy="${33+(i%2)*10}" r="${4+(i%2)}" fill="#FFD84D" stroke="#111E35" stroke-width="1.5"/>`).join(''):''}${repair?'<g class="sb-repair-particles" fill="#2458F6"><circle cx="146" cy="69" r="4"/><circle cx="158" cy="72" r="4"/><circle cx="149" cy="80" r="3"/></g><path d="m192 52 7 7 13-17" fill="none" stroke="#2458F6" stroke-width="4" stroke-linecap="round"/>':''}<path d="M78 227h96" stroke="#DCE4F1" stroke-width="3" stroke-linecap="round"/></svg>`;
    function render(){
      ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">WHAT HAPPENS INSIDE?</p><h2 class="sl-title">Before a hole. After a hole.</h2><p class="sl-lead">Move the slider to discover why the difference matters.</p></div><div class="sl-layout"><div class="sl-stack"><div class="sb-stage-count">Stage <strong data-stage-number>1</strong> of 4</div><h3 class="sb-heading" data-decay-title>${stages[0].title}</h3><p data-decay-copy>${stages[0].text}</p><div class="sl-takeaway"><p data-decay-tip>${stages[0].take}</p></div><label class="sb-range-label" for="sl-decay-slider">Explore the stages</label><input class="sb-range" id="sl-decay-slider" data-decay-slider type="range" min="0" max="3" step="1" value="0" aria-valuetext="${stages[0].name}"><div class="sb-stage-buttons">${stages.map((s,i)=>`<button type="button" class="cursor-interaction ${i===0?'sl-selected':''}" data-decay-stage="${i}" aria-pressed="${i===0}">${i+1}<span class="sl-sr">: ${s.name}</span></button>`).join('')}</div><button type="button" class="sl-secondary cursor-interaction" data-repair hidden>Show early repair</button><p class="sl-small" data-decay-count>1 of 4 stages explored</p></div><div class="sl-scene sb-decay-scene"><div data-decay-art>${diagram()}</div><span class="sb-scene-label" data-decay-label>${stages[0].name}</span></div></div><p class="sl-note">An educational sequence, not a time scale or a picture of your own teeth. Early repair is shown only before a cavity forms.</p>${ctx.sources([DECAY])}`);
      ctx.on('[data-decay-slider]','input',e=>setStage(Number(e.currentTarget.value),false));
      ctx.on('[data-decay-slider]','change',()=>ctx.say(stages[stage].name+'. '+stages[stage].text));
      ctx.on('[data-decay-stage]','click',e=>setStage(Number(e.currentTarget.dataset.decayStage),true));
      ctx.on('[data-repair]','click',()=>{repair=!repair;update();if(repair){ctx.celebrate();ctx.say('Early mineral loss can sometimes be repaired. This does not apply to an established cavity.');}});
    }
    function setStage(value,announce){stage=Math.max(0,Math.min(3,Math.round(value)||0));repair=false;seen.add(stage);update();if(announce)ctx.say(stages[stage].name+'. '+stages[stage].text);if(seen.size===4)ctx.complete();}
    function update(){
      const s=stages[stage],range=ctx.host.querySelector('[data-decay-slider]');range.value=String(stage);range.setAttribute('aria-valuetext',s.name);
      ctx.update('[data-stage-number]',stage+1);ctx.update('[data-decay-title]',repair?'Early repair can be possible.':s.title);ctx.update('[data-decay-copy]',s.text);ctx.update('[data-decay-tip]',s.take);ctx.update('[data-decay-label]',repair?'Early repair · before a hole':s.name);ctx.update('[data-decay-count]',`${seen.size} of 4 stages explored`);
      ctx.host.querySelector('[data-decay-art]').innerHTML=diagram();
      ctx.host.querySelectorAll('[data-decay-stage]').forEach(button=>{const selected=Number(button.dataset.decayStage)===stage;button.classList.toggle('sl-selected',selected);button.setAttribute('aria-pressed',String(selected));});
      const repairButton=ctx.host.querySelector('[data-repair]');repairButton.hidden=stage!==2;repairButton.textContent=repair?'Show mineral loss again':'Show early repair';
      ctx.sceneChanged();
      ctx.animate(ctx.host.querySelector('.sb-decay-diagram'),[{transform:'translateY(5px)'},{transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
    }
    render();
  }});

  Lab.register({id:'E08',title:'7 day smile mission',category:'7 Day Health Mission',cue:'Pick a mission. Collect little wins.',icon:'calendar-check',art:'mission',time:'Your pace',mount(ctx){
    const saved=ctx.session?.get('smile-mission-v1',null)||ctx.storage.get('smile-mission-v1',null);
    let remember=Boolean(saved&&saved.remember===true),mission=saved?.mission==='routine'?'routine':saved?.mission==='learn'?'learn':null,day=0;
    const marks={learn:new Set(),routine:new Set()};
    if(saved?.marks)for(const key of ['learn','routine'])if(Array.isArray(saved.marks[key]))saved.marks[key].filter(n=>Number.isInteger(n)&&n>=0&&n<7).forEach(n=>marks[key].add(n));
    const topics=[
      {title:'Meet fluoride',learn:'Find the word fluoride on a toothpaste label.',routine:'Check that your everyday toothpaste contains fluoride.',icon:'shield-check'},
      {title:'Make room for two',learn:'Remember the usual goal: brush twice each day.',routine:'Choose two realistic times for brushing.',icon:'sun-moon'},
      {title:'Every surface counts',learn:'Name the three areas: outside, inside and chewing surfaces.',routine:'Pay attention to each of those surfaces as you brush.',icon:'scan-line'},
      {title:'Mind the gaps',learn:'Brushing alone does not clean all the spaces between teeth.',routine:'Think of one question about cleaning between your teeth for your dentist.',icon:'between-horizontal-start'},
      {title:'Keep it gentle',learn:'Gentle short strokes are part of the ADA brushing technique.',routine:'Notice your brushing pressure and keep it gentle.',icon:'feather'},
      {title:'Notice your brush',learn:'Frayed bristles are a useful reminder to replace a toothbrush.',routine:'Check whether your brush bristles are worn or frayed.',icon:'search'},
      {title:'Take one question',learn:'Choose one thing you would like your dentist to explain.',routine:'Save one practical question for your next dental visit.',icon:'message-circle'}
    ];
    function persist(){const state={remember,mission,marks:{learn:[...marks.learn],routine:[...marks.routine]}};ctx.session?.set('smile-mission-v1',state);ctx.storage.set('smile-mission-v1',remember?state:null);}
    function render(){
      if(!mission){
        ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">7 DAY HEALTH MISSION</p><h2 class="sl-title">Small moments. Little wins.</h2><p class="sl-lead">Choose your mission. Try one card a day, or explore at your own pace.</p></div><div class="sl-layout"><div class="sl-stack"><div class="sl-choices"><button type="button" class="sl-choice cursor-interaction" data-mission="learn">${ctx.icon('lightbulb')}<span><strong>Learn one little thing</strong><span class="sl-small">Seven bite-size discoveries.</span></span></button><button type="button" class="sl-choice cursor-interaction" data-mission="routine">${ctx.icon('calendar-check')}<span><strong>Make my routine more mindful</strong><span class="sl-small">Seven gentle prompts to try.</span></span></button></div><p class="sl-note">Your pace. No streak to lose.</p></div><div class="sl-scene">${ctx.art('mission',{progress:0})}</div></div>`);
        ctx.on('[data-mission]','click',e=>{mission=e.currentTarget.dataset.mission;day=0;persist();render();ctx.say('Mission chosen. Open any day to get started.');});return;
      }
      const t=topics[day],done=marks[mission].has(day),count=marks[mission].size;
      ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">${mission==='learn'?'A WEEK OF DISCOVERY':'A WEEK OF SMALL HABITS'}</p><h2 class="sl-title">Your smile mission.</h2><p class="sl-lead">Open a day. Try its prompt. Mark it when you’re ready.</p></div><div class="sb-mission-progress">${progress(count,7,'Prompts completed')}</div><nav class="sb-days" aria-label="Mission days">${topics.map((topic,i)=>`<button type="button" class="sb-day cursor-interaction ${day===i?'sl-selected':''} ${marks[mission].has(i)?'sb-day-done':''}" data-day="${i}" aria-pressed="${day===i}" aria-label="Day ${i+1}: ${topic.title}${marks[mission].has(i)?', completed':''}"><span>Day ${i+1}</span><strong>${ctx.icon(marks[mission].has(i)?'check':topic.icon)}</strong></button>`).join('')}</nav><div class="sl-layout"><div class="sl-stack"><p class="sl-kicker">DAY ${day+1}</p><h3 class="sb-heading">${t.title}</h3><p>${t[mission]}</p><div class="sl-actions">${ctx.button(done?'Marked as done':'I did this',`data-mark ${done?'disabled':''}`)}${day<6?'<button type="button" class="sl-secondary cursor-interaction" data-next-day>Next prompt</button>':''}</div>${done?'<button type="button" class="sl-quiet cursor-interaction" data-unmark>Undo this mark</button>':''}${count===7?'<div class="sl-takeaway"><strong>Seven little wins, collected.</strong><p>Keep the ideas that fit your routine. Your dentist can help tailor them.</p></div>':''}<label class="sl-checkrow"><input type="checkbox" data-remember ${remember?'checked':''}><span>Remember my mission on this device</span></label><p class="sl-small" data-save-state>${remember?(ctx.storeAvailable()?'Saved only in this browser.':'Browser saving is unavailable. Keep this page open to retain progress.'):'Progress stays in this visit unless you choose to save it.'}</p><div class="sl-actions"><button type="button" class="sl-quiet cursor-interaction" data-change-mission>Choose another mission</button><button type="button" class="sl-quiet cursor-interaction" data-reset-mission>Reset this mission</button></div></div><div class="sl-scene sb-mission-art">${ctx.art('mission',{progress:count})}<div class="sb-mission-stars" aria-label="${count} of 7 prompts completed">${topics.map((_,i)=>`<span class="${i<count?'sb-star-earned':''}">${ctx.icon(i<count?'star':'circle')}</span>`).join('')}</div></div></div><p class="sl-note">These are general adult learning prompts. Follow any personal instructions from your dental team.</p>${ctx.sources([BRUSH,FLOSS])}`);
      ctx.on('[data-day]','click',e=>{day=Number(e.currentTarget.dataset.day);render();ctx.say(`Day ${day+1}. ${topics[day].title}.`);});
      ctx.on('[data-mark]','click',()=>{if(marks[mission].has(day))return;marks[mission].add(day);persist();render();ctx.celebrate();ctx.say(`Day ${day+1} marked. ${marks[mission].size} of 7 prompts complete.`);if(marks[mission].size===7)ctx.complete();});
      ctx.on('[data-unmark]','click',()=>{marks[mission].delete(day);persist();render();ctx.say('Mark removed.');});
      ctx.on('[data-next-day]','click',()=>{day=Math.min(6,day+1);render();});
      ctx.on('[data-remember]','change',e=>{remember=e.currentTarget.checked;persist();ctx.update('[data-save-state]',remember?(ctx.storeAvailable()?'Saved only in this browser.':'Browser saving is unavailable. Keep this page open to retain progress.'):'Saved progress removed. This visit still keeps your current marks.');});
      ctx.on('[data-change-mission]','click',()=>{mission=null;persist();render();});
      ctx.on('[data-reset-mission]','click',()=>{marks[mission].clear();day=0;persist();render();ctx.say('This mission has been reset.');});
    }
    render();
  }});

  Lab.register({id:'E09',title:'Watch & learn',category:'Interactive Doctor Video',cue:'Watch a tiny lesson. Make a choice.',icon:'play',art:'video',time:'20 sec',mount(ctx){
    const media=Lab.demoVideo||Lab.video||null;
    let checkpointSeen=false,checkpointResolved=false,answered=false,finished=false,alive=true,video=null;
    const checkpoint=Number(media?.checkpoint)||6;
    const transcript=[{time:'0:00',text:'Brush with fluoride toothpaste.'},{time:'0:06',text:'Spit after brushing.'},{time:'0:12',text:'Don’t rinse straight away.'}];
    const poster='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#F5F8FF"/><circle cx="320" cy="165" r="100" fill="#EDF2FF"/><path d="M290 100c-40-18-57 12-43 57l30 90c7 20 18 13 21-2l13-47q9-26 18 0l14 47c4 16 14 20 21 0l29-88c14-45-4-74-43-57q-30 14-60 0z" fill="white" stroke="#111E35" stroke-width="5"/><circle cx="320" cy="160" r="32" fill="#2458F6"/><path d="m313 143 24 17-24 17z" fill="white"/><text x="320" y="310" text-anchor="middle" fill="#111E35" font-family="sans-serif" font-size="23">A tiny lesson in fluoride</text></svg>');
    ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">WATCH & LEARN <span class="sl-chip">Illustrated demo</span></p><h2 class="sl-title">One small change after brushing.</h2><p class="sl-lead">Press play. There’s an optional question along the way.</p></div><div class="sb-video-layout"><div class="sb-video-player">${media?.src?`<video data-lesson-video controls playsinline preload="metadata" poster="${ctx.esc(poster)}" aria-label="Illustrated fluoride lesson" src="${ctx.esc(media.src)}">${media.captions?`<track kind="captions" src="${ctx.esc(media.captions)}" srclang="en" label="English" default>`:''}Your browser does not support this video. Read the transcript below.</video>`:`<div class="sl-scene">${ctx.art('video')}</div>`}<p class="sl-small sb-video-caption">Silent illustrated lesson · captions included</p></div><div class="sl-stack sb-video-side"><div class="sl-feedback"><strong data-video-status>Ready when you are.</strong><p data-video-helper>Watch the short clip, or read the transcript.</p></div><div class="sl-actions"><button type="button" class="sl-primary cursor-interaction" data-play-video>${ctx.icon('play')}Play lesson</button><button type="button" class="sl-secondary cursor-interaction" data-open-question>Try the question now</button></div><div class="sb-video-question" data-video-question hidden><p class="sl-kicker">QUICK CHOICE</p><h3 class="sb-heading">What helps fluoride stay after brushing?</h3><div class="sl-choices"><button type="button" class="sl-choice cursor-interaction" data-video-answer="spit">Spit without rinsing straight away</button><button type="button" class="sl-choice cursor-interaction" data-video-answer="rinse">Rinse with water immediately</button></div><div data-video-feedback aria-live="polite"></div><div class="sl-actions"><button type="button" class="sl-secondary cursor-interaction" data-continue-video>Continue lesson</button><button type="button" class="sl-quiet cursor-interaction" data-skip-question>Skip question</button></div></div><p class="sl-note" data-media-error ${media?.src?'hidden':''}>Use the transcript and question if video playback is unavailable.</p></div></div><details class="sl-transcript" data-transcript><summary class="cursor-interaction">Read the full transcript</summary><ol>${transcript.map(line=>`<li><span>${line.time}</span><p>${line.text}</p></li>`).join('')}</ol><p>Immediately rinsing can wash away fluoride left by toothpaste.</p><button type="button" class="sl-secondary cursor-interaction" data-transcript-done>I’ve read the lesson</button></details>${ctx.sources([CLEAN])}`);
    video=ctx.host.querySelector('[data-lesson-video]');
    function openQuestion(){checkpointSeen=true;video?.pause();ctx.host.querySelector('[data-video-question]').hidden=false;ctx.update('[data-video-status]','Your turn, if you like.');ctx.update('[data-video-helper]','Choose an answer or continue watching.');ctx.say('Optional question: what helps fluoride stay after brushing?');}
    function endLesson(fromTranscript=false){if(finished)return;if(!fromTranscript&&!checkpointResolved){openQuestion();ctx.update('[data-video-helper]','Try the question, or choose Continue lesson to finish.');return;}finished=true;ctx.complete();ctx.celebrate();ctx.update('[data-video-status]','One useful idea, learned.');ctx.update('[data-video-helper]','Spit after brushing. Avoid rinsing straight away.');ctx.say('Lesson complete. Spit after brushing and avoid rinsing straight away.');}
    function playLesson(fromStart=false){
      if(!video){ctx.host.querySelector('[data-transcript]').open=true;return;}
      if(fromStart&&video.ended){video.currentTime=0;checkpointSeen=false;checkpointResolved=false;answered=false;ctx.host.querySelectorAll('[data-video-answer]').forEach(b=>b.disabled=false);ctx.host.querySelector('[data-video-feedback]').innerHTML='';ctx.host.querySelector('[data-video-question]').hidden=true;}
      Promise.resolve(video.play()).then(()=>{if(!alive)return;ctx.update('[data-video-status]','Lesson playing');ctx.update('[data-video-helper]','Use the video controls to pause at any time.');}).catch(()=>{if(!alive)return;ctx.host.querySelector('[data-media-error]').hidden=false;ctx.host.querySelector('[data-transcript]').open=true;ctx.say('Playback is unavailable here. The complete lesson is in the transcript.');});
    }
    ctx.on('[data-play-video]','click',()=>playLesson(true));
    ctx.on('[data-open-question]','click',openQuestion);
    ctx.on('[data-lesson-video]','timeupdate',()=>{if(!checkpointSeen&&video.currentTime>=checkpoint)openQuestion();});
    ctx.on('[data-lesson-video]','ended',()=>endLesson());
    ctx.on('[data-lesson-video]','error',()=>{ctx.host.querySelector('[data-media-error]').hidden=false;});
    ctx.on('[data-video-answer]','click',e=>{
      if(answered)return;answered=true;checkpointResolved=true;
      const right=e.currentTarget.dataset.videoAnswer==='spit';
      ctx.host.querySelectorAll('[data-video-answer]').forEach(b=>b.disabled=true);
      ctx.host.querySelector('[data-video-feedback]').innerHTML=`<div class="sl-takeaway"><strong>${right?'That’s the useful little change.':'Here’s the useful little change.'}</strong><p>Spit out excess toothpaste. Rinsing immediately washes away fluoride that remains.</p></div>`;
      if(right)ctx.celebrate();ctx.say('Spit out excess toothpaste. Avoid rinsing immediately.');
    });
    const resume=()=>{checkpointSeen=true;checkpointResolved=true;ctx.host.querySelector('[data-video-question]').hidden=true;if(video&&(video.ended||video.currentTime>=(Number(media?.duration)||18)-.1))endLesson();else playLesson();};
    ctx.on('[data-continue-video]','click',resume);ctx.on('[data-skip-question]','click',resume);
    ctx.on('[data-transcript-done]','click',()=>endLesson(true));
    const pauseHidden=()=>{if(document.hidden)video?.pause();};document.addEventListener('visibilitychange',pauseHidden);
    ctx.cleanup(()=>{alive=false;document.removeEventListener('visibilitychange',pauseHidden);video?.pause();});
    ctx.cleanup(ctx.onMotionChange(enabled=>{if(!enabled)video?.pause();}));
  }});

  Lab.register({id:'E10',title:'Brushing shuffle',category:'Show Me How',cue:'Put four simple steps in order',icon:'list-ordered',art:'brushing',time:'1 min',mount(ctx){
    let picked=[],checked=false,showAnswer=false;
    const cards=[
      {title:'Start with fluoride toothpaste',copy:'Use a suitable brush and fluoride toothpaste.',icon:'shield-check'},
      {title:'Brush every surface gently',copy:'Clean outside, inside and chewing surfaces for about two minutes.',icon:'scan-line'},
      {title:'Spit out the excess',copy:'Spit out the toothpaste left in your mouth.',icon:'droplet'},
      {title:'Skip the immediate rinse',copy:'Leave the remaining fluoride on your teeth.',icon:'sparkles'}
    ];
    const order=[2,0,3,1];
    const correct=()=>picked.length===4&&picked.every((id,i)=>id===i);
    function render(){
      const success=checked&&correct();
      ctx.show(`<div class="sl-intro"><p class="sl-eyebrow">SHOW ME HOW</p><h2 class="sl-title">Build your brushing routine.</h2><p class="sl-lead">Tap the four cards in the order you would do them.</p></div><div class="sl-layout"><div class="sl-stack"><div class="sb-order-slots" aria-label="Your selected order">${[0,1,2,3].map((_,i)=>`<span class="${picked[i]!==undefined?'sb-slot-filled':''}"><b>${i+1}</b>${picked[i]!==undefined?ctx.icon(cards[picked[i]].icon):'<span class="sl-sr">Empty</span>'}</span>`).join('')}</div><div class="sl-choices sb-order-options">${order.map(id=>{const at=picked.indexOf(id);return `<button type="button" class="sl-choice cursor-interaction ${at>=0?'sl-selected':''}" data-pick="${id}" ${at>=0||checked?'disabled':''}><span class="sb-pick-number">${at>=0?at+1:ctx.icon(cards[id].icon)}</span><strong>${cards[id].title}</strong>${at>=0?ctx.icon('check'):''}</button>`;}).join('')}</div><div class="sl-actions">${!checked?`${ctx.button('Check my order',`data-check-order ${picked.length<4?'disabled':''}`)}<button type="button" class="sl-secondary cursor-interaction" data-undo ${!picked.length?'disabled':''}>Undo last</button>`:`<button type="button" class="sl-primary cursor-interaction" data-again>${success?'Play again':'Try again'}</button>${!success?'<button type="button" class="sl-secondary cursor-interaction" data-show-order>Show the sequence</button>':''}`}</div><p class="sl-small" data-order-count>${picked.length} of 4 steps placed</p>${checked?`<div class="sl-takeaway"><strong>${success?'Your routine is in order.':'A useful place to pause and check.'}</strong><p>${success?'Keep the pressure gentle and brush twice a day. Your dental team can tailor the technique to you.':'Prepare first, brush next, then spit and leave the remaining fluoride on your teeth.'}</p></div>`:''}</div><div class="sl-scene sb-brushing-art">${ctx.art('brushing',{stage:picked.length,complete:success})}<span class="sb-scene-label">${success?'A small routine worth remembering':picked.length?`${picked.length} steps placed`:'Four cards. One simple routine.'}</span></div></div>${showAnswer||success?`<ol class="sb-reviewed-order">${cards.map((c,i)=>`<li><span>${i+1}</span><div><strong>${c.title}</strong><p>${c.copy}</p></div></li>`).join('')}</ol>`:''}<p class="sl-note">A learning sequence for adults, not a two-minute brushing timer.</p>${ctx.sources([PREVENT,BRUSH,FLOSS])}`);
      ctx.on('[data-pick]','click',e=>{const id=Number(e.currentTarget.dataset.pick);if(checked||picked.includes(id))return;picked.push(id);render();ctx.say(`Step ${picked.length}: ${cards[id].title}.`);const filled=ctx.host.querySelectorAll('.sb-slot-filled');ctx.animate(filled[filled.length-1],[{transform:'scale(.85)'},{transform:'scale(1)'}],{duration:230,easing:'ease-out'});(ctx.host.querySelector('[data-pick]:not(:disabled)')||ctx.host.querySelector('[data-check-order]'))?.focus();});
      ctx.on('[data-undo]','click',()=>{picked.pop();render();ctx.say('Last step removed.');});
      ctx.on('[data-check-order]','click',()=>{if(picked.length!==4)return;checked=true;render();if(correct()){ctx.complete();ctx.celebrate();ctx.say('All four steps are in order.');}else ctx.say('Check the sequence, or try again. Prepare, brush, spit, then avoid an immediate rinse.');});
      ctx.on('[data-again]','click',()=>{picked=[];checked=false;showAnswer=false;render();});
      ctx.on('[data-show-order]','click',()=>{showAnswer=true;render();ctx.complete();ctx.say('The reviewed sequence is shown below the cards.');});
    }
    render();
  }});
})();
