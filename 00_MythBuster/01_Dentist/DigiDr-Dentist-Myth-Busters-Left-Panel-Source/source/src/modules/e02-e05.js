/* Four patient experiences. Clinical copy is linked to primary sources below. */
(() => {
  const SOURCES = {
    cleaning: {label:'NHS · Everyday care for adults',url:'https://www.kentcht.nhs.uk/leaflet/a-quick-guide-to-a-healthy-mouth-in-adults/'},
    hygiene: {label:'NIDCR · Oral hygiene',url:'https://www.nidcr.nih.gov/health-info/oral-hygiene'},
    anatomy: {label:'ADA · Anatomy of a tooth',url:'https://www.mouthhealthy.org/all-topics-a-z/tooth'},
    visits: {label:'NHS · Dental checkups',url:'https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-check-ups/'},
    options: {label:'ADA · Understanding treatment options',url:'https://www.ada.org/resources/practice/practice-management/types-of-consent'},
    questions: {label:'AHRQ · Question Builder',url:'https://www.ahrq.gov/questions/question-builder/online.html'}
  };
  const intro=(ctx,kicker,title,lead)=>`<div class="sl-intro"><p class="sl-eyebrow">${ctx.esc(kicker)}</p><h2 class="sl-title">${ctx.esc(title)}</h2><p class="sl-lead">${ctx.esc(lead)}</p></div>`;
  const progress=(ctx,n,total,label)=>`<div class="sa-progress-copy"><span>${ctx.esc(label)}</span><span>${n} / ${total}</span></div><div class="sl-progress" role="progressbar" aria-label="${ctx.esc(label)}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}"><span class="sl-progress-fill" style="width:${100*n/total}%"></span></div>`;
  const focus=(ctx,s)=>ctx.host.querySelector(s)?.focus?.({preventScroll:true});

  Lab.register({id:'E02',title:'Your daily habits',category:'Know Your Health',cue:'Discover a small habit to build on',icon:'sun',art:'habits',time:'1 min',mount(ctx){
    const items=[
      {title:'When do you usually brush?',subtitle:'Choose the closest match. There is no score.',icon:'sun',choices:[['twice','Morning and bedtime','sun-moon'],['once','Usually once a day','sun'],['varies','It varies','calendar']]},
      {title:'What happens after brushing?',subtitle:'Think about your usual routine.',icon:'droplets',choices:[['spit','I spit out the toothpaste','sparkles'],['rinse','I rinse with water','glass-water'],['unsure','I’m not sure','circle-help']]},
      {title:'How do you clean between teeth?',subtitle:'A toothbrush is only one part of the routine.',icon:'smile',choices:[['daily','Floss or another tool each day','check-check'],['sometimes','Sometimes, when I remember','calendar-days'],['help','I’d like help choosing a tool','message-circle']]}
    ];
    let step=0, answers=Array(3).fill(null), finished=false;
    const tips=()=>[
      {icon:'sun-moon',title:answers[0]==='twice'?'Keep your two daily anchors':'Build a second brushing moment',text:answers[0]==='twice'?'Keep brushing twice daily with fluoride toothpaste, including before bed.':'Aim for two daily brushes with fluoride toothpaste, including one before bed.'},
      {icon:'droplets',title:answers[1]==='spit'?'Let fluoride linger':'A small change after brushing',text:answers[1]==='spit'?'Spitting without a water rinse leaves more fluoride on your teeth.':'After brushing, spit out extra toothpaste. Avoid rinsing with water immediately afterwards.'},
      {icon:'message-circle',title:answers[2]==='daily'?'Keep reaching the gaps':'Find a tool that works for you',text:answers[2]==='daily'?'Keep cleaning between teeth each day. Ask your dental team to check your technique.':'Ask your dental team about floss, interdental brushes or another suitable aid. Aim to clean between teeth daily.'}
    ];
    function render(){
      if(finished){
        ctx.show(`${intro(ctx,'YOUR HABIT REFLECTION','Three ideas for your routine.','Based on the choices you made. Pick one that feels useful.')}
          <div class="sl-layout"><div class="sl-stack sa-tip-list">${tips().map((t,i)=>`<section class="sa-tip"><span class="sa-tip-icon">${ctx.icon(t.icon)}</span><div><h3>${ctx.esc(t.title)}</h3><p>${ctx.esc(t.text)}</p></div></section>`).join('')}<p class="sl-note">A learning activity for adults, not an assessment of your dental health.</p><div class="sl-actions"><button type="button" class="sl-secondary cursor-interaction" data-habit-restart>${ctx.icon('rotate-ccw')}Reflect again</button></div></div><div class="sl-scene">${ctx.art('habits',{complete:true})}<span class="sa-art-caption">Small steps. Everyday care.</span></div></div>${ctx.sources([SOURCES.cleaning,SOURCES.hygiene])}`);
        ctx.on('[data-habit-restart]','click',()=>{step=0;answers=Array(3).fill(null);finished=false;render();focus(ctx,'[data-habit-choice]');});
        return;
      }
      const item=items[step];
      ctx.show(`${intro(ctx,'KNOW YOUR HEALTH','A little look at your routine.','Three everyday questions. Three useful ideas.')}
        <div class="sl-layout"><div class="sl-stack">${progress(ctx,step,3,'Habits explored')}<div><p class="sl-kicker">Habit ${step+1} of 3</p><h3 class="sa-question">${ctx.esc(item.title)}</h3><p class="sl-small">${ctx.esc(item.subtitle)}</p></div><div class="sl-choices">${item.choices.map(([value,label,icon])=>`<button type="button" class="sl-choice cursor-interaction ${answers[step]===value?'sl-selected':''}" data-habit-choice="${value}" aria-pressed="${answers[step]===value}">${ctx.icon(icon)}<span>${ctx.esc(label)}</span>${answers[step]===value?ctx.icon('circle-check'):''}</button>`).join('')}</div><div class="sl-actions">${step?'<button type="button" class="sl-quiet cursor-interaction" data-habit-back>Back</button>':''}<button type="button" class="sl-primary cursor-interaction" data-habit-next ${answers[step]===null?'disabled':''}>${step===2?'See my three ideas':'Next habit'}</button></div></div><div class="sl-scene">${ctx.art('habits',{step})}<span class="sa-art-caption">${['Morning. Night. A fresh start.','A tiny finish to your brushing routine.','Make room for the spaces between.'][step]}</span></div></div>`);
      ctx.on('[data-habit-choice]','click',event=>{answers[step]=event.currentTarget.dataset.habitChoice;render();focus(ctx,`[data-habit-choice="${answers[step]}"]`);ctx.say('Choice saved. Continue when you are ready.');});
      ctx.on('[data-habit-back]','click',()=>{step--;render();focus(ctx,'[data-habit-choice]');});
      ctx.on('[data-habit-next]','click',()=>{if(answers[step]===null)return;if(step<2){step++;render();focus(ctx,'[data-habit-choice]');ctx.say(`Habit ${step+1} of 3. ${items[step].title}`);}else{finished=true;render();ctx.complete();ctx.celebrate();ctx.say('Your three routine ideas are ready.');focus(ctx,'[data-habit-restart]');}});
    }
    render();
  }});

  Lab.register({id:'E03',title:'Inside a tooth',category:'Explore Your Body',cue:'Tap the layers. Find their hidden jobs.',icon:'scan',art:'anatomy',time:'1 min',mount(ctx){
    const parts=[
      {id:'enamel',name:'Enamel',hint:'The outer shield',icon:'shield',text:'Enamel covers the crown: the visible part of a tooth. This hard outer layer protects the dentin underneath.',extra:'Think: protective outer coat.'},
      {id:'dentin',name:'Dentin',hint:'The layer beneath',icon:'layers',text:'Dentin lies beneath enamel and the root covering. Tiny channels in it can pass sensations toward the centre of the tooth.',extra:'Think: a layer with microscopic channels.'},
      {id:'pulp',name:'Pulp',hint:'The living centre',icon:'activity',text:'The soft tissue in the centre contains nerves, blood vessels and connective tissue. It continues into the roots.',extra:'Think: the living tissue inside.'},
      {id:'gums',name:'Gums',hint:'Around the tooth',icon:'heart',text:'Gums are the soft tissues around the teeth. They cover and protect the roots; other tissues and bone also help support teeth.',extra:'Think: part of the tooth’s surroundings.'}
    ];
    let selected=null;const visited=new Set();
    const illustration=()=>`<svg class="sa-anatomy-svg" viewBox="0 0 360 330" role="img" aria-label="Conceptual tooth cross-section. ${selected?parts.find(p=>p.id===selected).name+' is highlighted.':'Choose a labeled part to explore.'}"><title>Layers inside a tooth</title><circle cx="180" cy="151" r="131" fill="#EDF2FF"/><path class="sa-layer sa-gums ${selected==='gums'?'sa-active':''}" d="M39 154Q68 142 103 160L118 276Q180 311 242 276L257 160Q292 142 321 154V285H39Z" fill="#FFF6D5"/><path d="M109 152C105 190 114 263 138 291C150 304 155 243 169 224Q180 207 191 224C205 243 210 304 222 291C246 263 255 190 251 152Z" fill="#FFFFFF" stroke="#111E35" stroke-width="3"/><path class="sa-layer sa-dentin ${selected==='dentin'?'sa-active':''}" d="M112 149C106 115 99 94 112 76C129 53 154 69 180 73C206 69 231 53 248 76C261 94 254 115 248 149C244 184 239 242 222 267C213 243 207 211 190 195Q180 186 170 195C153 211 147 243 138 267C121 242 116 184 112 149Z" fill="#FFD84D"/><path class="sa-layer sa-enamel ${selected==='enamel'?'sa-active':''}" d="M109 154C108 132 92 105 99 78C106 48 135 48 159 58Q180 68 201 58C225 48 254 48 261 78C268 105 252 132 251 154L235 151C238 128 250 105 242 86C233 64 209 80 180 85C151 80 127 64 118 86C110 105 122 128 125 151Z" fill="#FFFFFF"/><path class="sa-layer sa-pulp ${selected==='pulp'?'sa-active':''}" d="M155 104Q166 92 180 107Q194 92 205 104C218 119 207 139 209 154Q209 179 213 201L222 253L203 209Q192 178 180 179Q168 178 157 209L138 253L147 201Q151 179 151 154C153 139 142 119 155 104Z" fill="#C7D5FF"/><path d="M180 111V170M180 169Q169 183 163 204M180 169Q191 183 197 204" fill="none" stroke="#2458F6" stroke-width="2" stroke-linecap="round"/><path d="M39 154Q68 142 106 160M254 160Q292 142 321 154" fill="none" stroke="#111E35" stroke-width="3" stroke-linecap="round"/>${selected?'<circle cx="286" cy="68" r="7" fill="#FFD84D" data-sl-motion="pulse"/>':''}</svg>`;
    function render(){
      const active=parts.find(p=>p.id===selected);
      ctx.show(`${intro(ctx,'EXPLORE YOUR BODY','There’s more beneath the surface.','Tap a labeled part to light it up and discover what it does.')}
        <div class="sa-anatomy-layout"><div class="sl-scene sa-anatomy-scene">${illustration()}<p class="sl-small">Conceptual cross-section. Other supporting tissues are omitted.</p></div><div class="sl-stack"><div class="sa-part-buttons">${parts.map(p=>`<button type="button" class="sa-part cursor-interaction ${selected===p.id?'sl-selected':''}" data-part="${p.id}" aria-pressed="${selected===p.id}"><span>${ctx.icon(p.icon)}<strong>${p.name}</strong></span><small>${p.hint}</small>${visited.has(p.id)?'<span class="sa-part-visited" aria-label="Explored">'+ctx.icon('check')+'</span>':''}</button>`).join('')}</div><div class="sl-feedback sa-anatomy-fact" aria-live="polite">${active?`<p class="sl-kicker">${active.hint}</p><h3>${active.name}</h3><p>${active.text}</p><strong>${active.extra}</strong>`:'<h3>Start with any part.</h3><p>Four parts. Four small discoveries.</p>'}</div>${progress(ctx,visited.size,4,'Parts explored')}${visited.size===4?'<div class="sl-takeaway">All four explored. Your tooth is a layered structure, with living tissue inside.</div>':''}</div></div>${ctx.sources([SOURCES.anatomy])}`);
      ctx.on('[data-part]','click',event=>{const wasComplete=visited.size===4;selected=event.currentTarget.dataset.part;visited.add(selected);render();focus(ctx,`[data-part="${selected}"]`);ctx.animate(ctx.host.querySelector('.sa-active'),[{opacity:.5},{opacity:1}],{duration:450});ctx.say(`${parts.find(p=>p.id===selected).name}. ${visited.size} of 4 explored.`);if(!wasComplete&&visited.size===4){ctx.complete();ctx.celebrate();}});
    }
    render();
  }});

  Lab.register({id:'E04',title:'What would you do?',category:'What Would You Do?',cue:'Guide Asha through three small decisions',icon:'route',art:'story',time:'2 min',mount(ctx){
    let step=0, selected=null, complete=false;const answers=[];
    const scenes=()=>[
      {tag:'THE REMINDER',title:'“My teeth feel fine. Do I still go?”',story:'Asha’s routine dental visit is due. She has no pain and wonders whether to cancel.',choices:['Keep the planned checkup','Wait until a tooth hurts'],feedback:['A checkup is useful even when nothing hurts. Asha keeps the visit and brings her questions.','Pain is not the only reason for a checkup. Asha calls the practice and keeps a review on the calendar.'],lesson:'Routine checks help your dentist look for problems and plan care.'},
      {tag:'THE CONVERSATION',title:'“I don’t understand this treatment.”',story:answers[0]===1?'At her rearranged review, Asha hears an unfamiliar treatment option. She wants to feel informed.':'At the visit, Asha hears an unfamiliar treatment option. She wants to feel informed.',choices:['Ask about benefits, risks and alternatives','Pick the option a friend had'],feedback:['Asha asks for a clear explanation and compares the options with her dentist.','A friend’s experience is useful to hear, but it cannot decide Asha’s care. She asks what each option means for her.'],lesson:'Your questions belong in the treatment conversation.'},
      {tag:'THE NEXT STEP',title:'“When should I come back?”',story:answers[1]===1?'After asking more questions, Asha is ready to discuss her followup.':'With her options clearer, Asha is ready to discuss her followup.',choices:['Ask for a review interval based on her needs','Choose the same interval as everyone else'],feedback:['Asha leaves with an agreed next step. Routine checkup timing can vary with a person’s needs.','There is no one routine checkup interval for everybody. Asha asks her dentist what timing fits her.'],lesson:'Ask when to return and what to do if a new problem appears before then.'}
    ];
    function render(){
      if(complete){
        ctx.show(`${intro(ctx,'STORY COMPLETE','A better conversation starts with you.','Three questions from Asha’s story to keep in mind.')}
          <div class="sl-layout"><div class="sl-stack"><ol class="sa-story-takeaways"><li>What have you found at my checkup?</li><li>What are the benefits, risks and alternatives?</li><li>When should I return, and what should I watch for?</li></ol><div class="sl-takeaway">You do not need to know all the answers before a visit. Bring your questions.</div><button type="button" class="sl-secondary cursor-interaction" data-story-restart>${ctx.icon('rotate-ccw')}Try another path</button></div><div class="sl-scene">${ctx.art('story',{complete:true})}</div></div>${ctx.sources([SOURCES.visits,SOURCES.options])}`);
        ctx.on('[data-story-restart]','click',()=>{step=0;selected=null;complete=false;answers.length=0;render();focus(ctx,'[data-story-choice]');});return;
      }
      const scene=scenes()[step];
      ctx.show(`${intro(ctx,'WHAT WOULD YOU DO?','Asha’s next move.','A fictional story. Tap the choice you would make, then see what happens.')}
        <div class="sl-layout"><div class="sl-stack">${progress(ctx,step,3,'Decisions explored')}<div><p class="sl-kicker">${scene.tag} · ${step+1} / 3</p><h3 class="sa-question">${scene.title}</h3><p>${scene.story}</p></div>${selected===null?`<div class="sl-choices">${scene.choices.map((label,i)=>`<button type="button" class="sl-choice cursor-interaction" data-story-choice="${i}"><span>${ctx.esc(label)}</span>${ctx.icon('message-circle')}</button>`).join('')}</div>`:`<div class="sl-feedback"><p class="sl-kicker">YOU CHOSE</p><strong>${ctx.esc(scene.choices[selected])}</strong><p>${scene.feedback[selected]}</p></div><div class="sl-takeaway">${scene.lesson}</div><button type="button" class="sl-primary cursor-interaction" data-story-next>${step===2?'Finish the story':'Continue the story'}</button>`}</div><div class="sl-scene">${ctx.art('story',{step,selected})}<div class="sa-story-trail" aria-hidden="true">${['Reminder','Conversation','Next step'].map((name,i)=>`<span class="${i<=step?'sa-trail-on':''}">${ctx.icon(i<step?'check':i===step?'message-circle':'circle')}<small>${name}</small></span>`).join('')}</div></div></div>${ctx.sources([SOURCES.visits,SOURCES.options])}`);
      ctx.on('[data-story-choice]','click',event=>{if(selected!==null)return;selected=Number(event.currentTarget.dataset.storyChoice);answers[step]=selected;render();ctx.animate(ctx.host.querySelector('.sl-feedback'),[{transform:'translateY(8px)'},{transform:'translateY(0)'}],{duration:350});ctx.say(scene.feedback[selected]);focus(ctx,'[data-story-next]');});
      ctx.on('[data-story-next]','click',()=>{if(selected===null)return;if(step<2){step++;selected=null;render();focus(ctx,'[data-story-choice]');}else{complete=true;render();ctx.complete();ctx.celebrate();ctx.say('Story complete. Your three conversation questions are ready.');focus(ctx,'[data-story-restart]');}});
    }
    render();
  }});

  Lab.register({id:'E05',title:'Your visit checklist',category:'Prepare for Your Visit',cue:'Build a question list you can take along',icon:'clipboard-check',art:'visit',time:'2 min',mount(ctx){
    const groups=[
      {id:'checkup',name:'Checkup',questions:[['found','What did you notice about my teeth and gums?'],['routine','What would you change in my daily care?'],['review','When should I have my next review?']]},
      {id:'treatment',name:'Treatment',questions:[['why','What is this treatment meant to improve?'],['options','What other options could be suitable for me?'],['tradeoffs','What benefits and risks should I understand?'],['cost','What visits, time and cost should I plan for?']]},
      {id:'aftercare',name:'Aftercare',questions:[['home','What care will I need at home?'],['changes','What changes should make me contact the practice?'],['followup','What followup will I need?']]}
    ];
    let group='checkup', note='', review=false, alive=true;const selected=new Set();
    ctx.cleanup(()=>{alive=false;});
    const all=groups.flatMap(g=>g.questions);
    const chosen=()=>all.filter(([id])=>selected.has(id)).map(([,text])=>text);
    const bodyText=()=>`MY DENTAL VISIT QUESTIONS\n\n${chosen().map((q,i)=>`${i+1}. ${q}`).join('\n')}${note.trim()?`\n\nMy extra question:\n${note.trim()}`:''}\n\nPrepared with DigiDr Smile Lab. This is a conversation checklist, not a treatment plan.`;
    const canBuild=()=>selected.size>0||Boolean(note.trim());
    function sync(){
      ctx.update('[data-selected-count]',`${selected.size} question${selected.size===1?'':'s'} selected`);
      const build=ctx.host.querySelector('[data-build-list]');if(build)build.disabled=!canBuild();
      const sheet=ctx.host.querySelector('[data-sheet-list]');if(sheet)sheet.innerHTML=chosen().slice(0,4).map(q=>`<li>${ctx.esc(q)}</li>`).join('')+(selected.size>4?`<li class="sa-more">+ ${selected.size-4} more</li>`:'');
      const empty=ctx.host.querySelector('[data-empty-list]');if(empty)empty.hidden=selected.size>0;
    }
    function printList(){
      const popup=window.open('','_blank','width=760,height=760');
      if(!popup){ctx.update('[data-export-status]','The print window was blocked. You can copy or download your list instead.');ctx.say('Print window blocked. Copy and download are available.');return;}
      popup.document.open();popup.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>My dental visit questions</title><style>body{font:18px/1.6 system-ui,sans-serif;color:#111E35;max-width:740px;margin:36px auto;padding:24px}h1{font-size:30px}li{margin:14px 0}p{white-space:pre-wrap}.foot{font-size:13px;color:#59677F;border-top:1px solid #DCE4F1;padding-top:18px}@media print{body{margin:0}}</style></head><body><h1>My dental visit questions</h1><ol>${chosen().map(q=>`<li>${ctx.esc(q)}</li>`).join('')}</ol>${note.trim()?`<h2>My extra question</h2><p>${ctx.esc(note.trim())}</p>`:''}<p class="foot">Prepared with DigiDr Smile Lab. A conversation checklist, not a treatment plan.</p></body></html>`);popup.document.close();popup.focus();popup.print();
    }
    function render(){
      if(review){
        ctx.show(`${intro(ctx,'YOUR VISIT, YOUR QUESTIONS','Your checklist is ready.','Copy, download or print it for your next dental visit.')}
          <div class="sa-checklist-review"><div class="sa-paper"><span class="sa-paper-clip" aria-hidden="true"></span><p class="sl-kicker">MY DENTAL VISIT</p><h3>Questions I want to ask</h3><ol>${chosen().map(q=>`<li>${ctx.esc(q)}</li>`).join('')}</ol>${note.trim()?`<div class="sa-personal-question"><strong>My extra question</strong><p>${ctx.esc(note.trim())}</p></div>`:''}</div><div class="sl-stack"><div class="sl-scene sa-visit-small">${ctx.art('visit',{complete:true})}</div><div class="sl-actions"><button type="button" class="sl-primary cursor-interaction" data-copy-list>${ctx.icon('copy')}Copy my list</button><button type="button" class="sl-secondary cursor-interaction" data-download-list>${ctx.icon('download')}Download</button><button type="button" class="sl-secondary cursor-interaction" data-print-list>${ctx.icon('printer')}Print</button></div><p class="sl-small" data-export-status aria-live="polite">Your list is ready to take with you.</p><textarea class="sl-field sa-copy-fallback" id="sa-copy-fallback" aria-label="Your checklist text: select and copy" readonly hidden>${ctx.esc(bodyText())}</textarea><button type="button" class="sl-quiet cursor-interaction" data-edit-list>Edit my questions</button><p class="sl-note">A conversation checklist, not a treatment plan.</p></div></div>${ctx.sources([SOURCES.questions,SOURCES.options])}`);
        ctx.on('[data-copy-list]','click',async()=>{const copied=await ctx.copy(bodyText(),'#sa-copy-fallback');if(!alive)return;ctx.update('[data-export-status]',copied?'Copied. Your questions are ready to paste.':'Select and copy your checklist from the text box.');ctx.say(copied?'Checklist copied.':'Copy your checklist from the text box.');});
        ctx.on('[data-download-list]','click',()=>{ctx.downloadText(bodyText(),'My-Dental-Visit-Questions.txt');ctx.update('[data-export-status]','Your checklist download is ready.');});
        ctx.on('[data-print-list]','click',printList);
        ctx.on('[data-edit-list]','click',()=>{review=false;render();focus(ctx,'[data-question-check]');});return;
      }
      const current=groups.find(g=>g.id===group);
      ctx.show(`${intro(ctx,'PREPARE FOR YOUR VISIT','Make room for your questions.','Tap the questions you want to take to your dentist.')}
        <div class="sa-checklist-layout"><div class="sl-stack"><div class="sa-category-switch" role="group" aria-label="Question topic">${groups.map(g=>`<button type="button" class="cursor-interaction ${g.id===group?'sa-category-active':''}" data-question-group="${g.id}" aria-pressed="${g.id===group}">${g.name}</button>`).join('')}</div><div class="sa-question-checks">${current.questions.map(([id,text])=>`<label class="sl-checkrow sa-checkrow cursor-interaction"><input type="checkbox" data-question-check="${id}" ${selected.has(id)?'checked':''}><span>${ctx.esc(text)}</span></label>`).join('')}</div><label class="sa-note-label" for="sa-visit-note">Add your own question <span>(optional)</span></label><textarea id="sa-visit-note" class="sl-field" data-visit-note maxlength="240" rows="3" placeholder="Something I don’t want to forget to ask…">${ctx.esc(note)}</textarea><div class="sl-actions"><span class="sl-small" data-selected-count>${selected.size} questions selected</span><button type="button" class="sl-primary cursor-interaction" data-build-list ${!canBuild()?'disabled':''}>Build my checklist</button></div></div><div class="sa-preview-column"><div class="sl-scene sa-visit-small">${ctx.art('visit')}</div><div class="sa-paper sa-paper-preview"><span class="sa-paper-clip" aria-hidden="true"></span><p class="sl-kicker">YOUR LIST IS TAKING SHAPE</p><p class="sl-small" data-empty-list ${selected.size?'hidden':''}>Your chosen questions will appear here.</p><ul data-sheet-list></ul></div></div></div>${ctx.sources([SOURCES.questions,SOURCES.options])}`);
      sync();
      ctx.on('[data-question-group]','click',event=>{group=event.currentTarget.dataset.questionGroup;render();focus(ctx,`[data-question-group="${group}"]`);});
      ctx.on('[data-question-check]','change',event=>{const id=event.currentTarget.dataset.questionCheck;event.currentTarget.checked?selected.add(id):selected.delete(id);sync();ctx.animate(ctx.host.querySelector('.sa-paper-preview'),[{transform:'rotate(-.4deg)'},{transform:'rotate(.4deg)'},{transform:'rotate(0deg)'}],{duration:300});ctx.say(`${selected.size} questions selected.`);});
      ctx.on('[data-visit-note]','input',event=>{note=event.currentTarget.value.slice(0,240);sync();});
      ctx.on('[data-build-list]','click',()=>{if(!canBuild())return;review=true;render();ctx.complete();ctx.celebrate();ctx.say('Your visit checklist is ready.');focus(ctx,'[data-copy-list]');});
    }
    render();
  }});
})();
