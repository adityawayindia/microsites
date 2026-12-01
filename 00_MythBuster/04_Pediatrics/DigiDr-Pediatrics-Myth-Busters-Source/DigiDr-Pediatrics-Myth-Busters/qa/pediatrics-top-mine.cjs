// Exercises actual component behavior in a limited DOM fixture, not a browser.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {make,tick,settle}=require('./pediatrics-fixture.cjs');
const q=(f,selector)=>{const el=f.q(selector);assert(el,'Missing '+selector);return el;};
const click=(f,selector)=>{const el=q(f,selector);assert(!el.disabled,'Disabled '+selector);el.click();return el;};
const formWith=(f,claim,kind='doctor')=>{f.widget.openForm();const form=q(f,'.myth-form');form.elements.claim.value=claim;form.elements.kind.value=kind;return form;};
const transport=(overrides={})=>({state:async()=>({votes:{},voted:[]}),vote:async(id,voted)=>({id,voted,votes:voted?1:0}),submit:async()=>({ticket:{id:'qa-ticket'}}),...overrides});
const results=[];
async function check(name,fn){try{await fn();results.push({name,status:'PASS'});}catch(error){results.push({name,status:'FAIL',error:error.message,stack:error.stack?.split('\n').slice(0,4).join('\n')});}}

(async()=>{
  await check('New visitors can explore all 11 myths, without an empty Mine tab or discovery tracker',async()=>{
    const foreign={suggestions:[{id:'foreign',claim:'A private question from another specialty',kind:'doctor'}],votes:['fit'],seen:[]};
    const f=make({memory:[['digidr-heart-myth-deck:v1:qa-pediatrics-top-mine',JSON.stringify(foreign)],['digidr-dentist-myth-deck:v1:qa-pediatrics-top-mine',JSON.stringify(foreign)],['digidr-dermatology-myth-deck:v1:qa-pediatrics-top-mine',JSON.stringify(foreign)],['digidr-diabetology-myth-deck:v1:qa-pediatrics-top-mine',JSON.stringify(foreign)]]});assert.equal(f.widget.activeTab,'top');
    assert.equal(f.widget.dataset.build,'pediatrics-1.0');assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.storeKey,'digidr-pediatrics-myth-deck:v1:qa-pediatrics-top-mine');
    assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);
    assert.equal(q(f,'#tab-top').getAttribute('aria-selected'),'true');assert.equal(q(f,'#tab-top').getAttribute('tabindex'),'0');
    assert.equal(q(f,'#panel-top').getAttribute('aria-labelledby'),'tab-top');assert.equal(q(f,'.collection-tabs').getAttribute('role'),'tablist');
    assert.equal(f.qa('.journey,.intro-tools').length,0);assert.equal(f.qa('#panel-top .rail button').length,11);
    click(f,'[data-top-browse]');assert.equal(f.qa('.myth-menu [data-action="jump"]').length,11);
  });
  await check('The invitation opens the form; saving selects Mine with escaped text and copyable content',async()=>{
    const f=make();click(f,'.add-invitation [data-action="add"]');assert(q(f,'.modal').open);
    const claim='Can <img src=x onerror=alert(1)> help a child with a cough?';const form=q(f,'.myth-form');form.elements.claim.value=claim;
    await f.widget.submitForm(form);await tick();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'#tab-mine').hidden);assert(!q(f,'#panel-mine').hidden);assert(q(f,'#panel-top').hidden);assert(q(f,'[data-top-browse]').hidden);
    assert.equal(q(f,'[data-mine-count]').textContent,'1');assert.equal(f.doc.activeElement,q(f,'#tab-mine'));assert(!q(f,'.modal').open);
    assert.equal(q(f,'.mine-card h3').textContent,claim);assert.equal(f.qa('.mine-card img').length,0);assert.equal(f.qa('.modal .saved-item').length,0);
    click(f,'.mine-card [data-action="copy"]');await tick();assert.equal(f.capture.copied,claim);
  });
  await check('Existing local and submitted-copy records survive reload with the original storage key',async()=>{
    const key='digidr-pediatrics-myth-deck:v1:qa-pediatrics-top-mine';
    const prior={votes:['fever','fit','M01'],seen:['fever','fit','M01'],paused:true,suggestions:[{id:'legacy-local',claim:'Can a baby have water on a hot day?',kind:'doctor',createdAt:'2026-11-28',delivery:'local'},{id:'legacy-sent',claim:'Can honey be given to a young baby?',kind:'community',createdAt:'2026-11-28',delivery:'submitted',serverId:'server-123'}]};
    const f=make({memory:[[key,JSON.stringify(prior)]]});assert.equal(f.widget.storeKey,key);assert(!q(f,'#tab-mine').hidden);assert.equal(q(f,'[data-mine-count]').textContent,'2');assert.equal(f.widget.activeTab,'top');
    click(f,'#tab-mine');assert.equal(f.qa('.mine-card').length,2);assert(q(f,'.mine-content').textContent.includes('Can honey be given to a young baby?'));
    assert.deepEqual(Array.from(f.widget.local.votes),['fever']);assert.deepEqual(Array.from(f.widget.local.seen),['fever']);assert.equal(f.widget.local.suggestions[1].serverId,'server-123');assert.equal(f.widget.local.suggestions[1].delivery,'submitted');assert.equal(q(f,'.vote-count').textContent,'1');
  });
  await check('Tab arrow keys, Home and End keep selection, panels and keyboard focus synchronized',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Should I delay a recommended vaccine?'));const top=q(f,'#tab-top'),mine=q(f,'#tab-mine');
    const press=(el,key)=>{const e=new f.Event('keydown',{key,bubbles:true});el.dispatchEvent(e);assert(e.defaultPrevented);};
    top.focus();press(top,'ArrowRight');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);assert.equal(mine.getAttribute('tabindex'),'0');assert.equal(top.getAttribute('tabindex'),'-1');
    press(mine,'ArrowRight');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);assert(!q(f,'#panel-top').hidden);
    press(top,'End');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);
    press(mine,'Home');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);
    press(top,'ArrowLeft');assert.equal(f.widget.activeTab,'mine');assert.equal(mine.getAttribute('aria-selected'),'true');assert.equal(top.getAttribute('aria-selected'),'false');
  });
  await check('Switching Top and Mine preserves the active answer, topic and original animated SVG node',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Can green mucus mean my child needs antibiotics?'));f.widget.selectTab('top');
    await settle(f,f.widget.go(4));f.widget.reveal();await tick();const scene=q(f,'.illustration svg'),answer=q(f,'.answer-inner');
    click(f,'#tab-mine');click(f,'#tab-top');assert.equal(f.widget.index,4);assert.equal(f.widget.face,'fact');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.answer-inner'),answer);assert.equal(q(f,'.fact-title').textContent,f.myths[4].factTitle);
  });
  await check('Removing the final local copy returns to Top and restores usable keyboard focus',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Should speech delays be checked early?'));
    const remove=q(f,'.mine-card [data-action="delete"]');remove.focus();remove.click();await tick();
    assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.activeTab,'top');assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);assert(!q(f,'[data-top-browse]').hidden);assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);
  });
  await check('Legacy saved-myth entry points lead to inline Mine rather than a second list dialog',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Does a baby walker teach walking sooner?'));f.widget.selectTab('top');f.widget.openForm();f.widget.openSaved();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'.modal').open);assert.equal(f.qa('#panel-mine .mine-card').length,1);
  });
  await check('A delayed submission after the form closes adds Mine without reopening or stealing focus',async()=>{
    const f=make();let resolve;await f.widget.setTransport(transport({submit:()=>new Promise(r=>resolve=r)}));
    const form=formWith(f,'Can an inhaler cause addiction in children?');const pending=f.widget.submitForm(form);f.widget.closeModal();q(f,'#tab-top').focus();resolve({ticket:{id:'remote-late'}});await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);assert(!q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert.equal(f.widget.local.suggestions[0].serverId,'remote-late');assert.equal(f.widget.local.suggestions[0].delivery,'submitted');
    click(f,'#tab-mine');assert(q(f,'.mine-card').textContent.includes('cause addiction in children'));
  });
  await check('A rejected submission preserves the draft and creates no saved or submitted entry',async()=>{
    const f=make();await f.widget.setTransport(transport({submit:async()=>{throw Error('QA service unavailable');}}));
    const claim='Should I ask about a toddler cough medicine?';const form=formWith(f,claim);await f.widget.submitForm(form);await tick();
    assert(q(f,'.modal').open);assert.equal(q(f,'.myth-form'),form);assert.equal(form.elements.claim.value,claim);assert(q(f,'.form-error').textContent.includes('QA service unavailable'));assert(!q(f,'.form-error').hidden);assert(!form.querySelector('[type="submit"]').disabled);assert.equal(f.widget.local.suggestions.length,0);assert(q(f,'#tab-mine').hidden);
  });
  await check('All 11 pediatrics answers retain their scene, age scope, visible safety guidance, captions, verdict and evidence links on reveal',async()=>{
    const f=make();assert.equal(f.myths.length,11);const expected=['fever','antibiotics','vaccines','cough','honey','water','sleep','diarrhea','speech','walkers','inhalers'].sort();
    assert.deepEqual(f.myths.map(m=>m.id).sort(),expected);assert.deepEqual(Array.from(f.win.testSceneIds).sort(),expected);
    for(let i=0;i<f.myths.length;i++){
      await settle(f,f.widget.go(i));const myth=f.myths[i],scene=q(f,'.illustration svg');assert(q(f,'.question').textContent.includes(myth.question));if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}
      f.widget.reveal();await tick();assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.fact-title').textContent,myth.factTitle);const links=f.qa('.answer-evidence a');assert.equal(links.length,myth.sources.length);assert.deepEqual(links.map(link=>link.getAttribute('href')),myth.sources.map(source=>source.url));assert(q(f,'.fact-explanation').textContent.includes(myth.factExplanation));
      if(myth.verdict==='Myth')assert(q(f,'.fact-stamp').textContent.includes('MYTH BUSTED'));else assert(q(f,'.fact-stamp').textContent.toLowerCase().includes(myth.verdict.toLowerCase()));
      if(myth.safetyNote){const note=q(f,'aside.care-note');assert(!note.hidden);assert(!note.closest('details'));assert(note.textContent.includes(myth.safetyNote));if(myth.safetyTitle)assert(note.textContent.includes(myth.safetyTitle));}else assert.equal(f.qa('.care-note').length,0);
      if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}else assert.equal(f.qa('.age-label').length,0);
      assert.equal(myth.reviewStatus,'Evidence checked; awaiting pediatrician review');assert(q(f,'.answer-evidence').textContent.includes(myth.reviewStatus));assert(myth.sources.length>0);assert(myth.sources.every(source=>source.url.startsWith('https://')));assert(!/dermatolog|diabetolog|dentist|cardiologist|skin and hair/i.test(q(f,'.answer-inner').textContent));assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].answerTitle);assert.equal(q(f,'.widget').dataset.sceneState,'answer');
    }
    assert.equal(f.widget.local.seen.length,11);assert(q(f,'#tab-mine').hidden);
  });
  await check('Footer motion control and reduced-motion preference continue to stop new effects',async()=>{
    const f=make({reducedMotion:false});assert.equal(q(f,'.widget').dataset.motion,'on');
    click(f,'.widget-footer .motion-control');assert.equal(q(f,'.widget').dataset.motion,'off');assert(q(f,'.widget').classList.contains('motion-paused'));const count=f.capture.animations.length;f.widget.burstLogo();assert.equal(f.capture.animations.length,count);
    await settle(f,f.widget.go(1));assert.equal(q(f,'.widget').dataset.motion,'off');click(f,'.motion-control');assert.equal(q(f,'.widget').dataset.motion,'on');
    const reduced=make({reducedMotion:true});assert.equal(q(reduced,'.widget').dataset.motion,'off');assert(q(reduced,'.motion-control').disabled);const before=reduced.capture.animations.length;reduced.widget.burstLogo();assert.equal(reduced.capture.animations.length,before);
  });
  await check('Voting remains reversible and updates the selected topic without replacing its illustration',async()=>{
    const f=make(),scene=q(f,'.illustration svg');click(f,'[data-action="vote"]');await tick();assert.equal(q(f,'.vote-count').textContent,'1');assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'true');assert.equal(q(f,'.illustration svg'),scene);
    click(f,'[data-action="vote"]');await tick();assert.equal(q(f,'.vote-count').textContent,'0');assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'false');assert.equal(f.widget.local.votes.length,0);
  });
  await check('Only positive votes receive rank; tied shared totals use competition rank and local ranks are labeled preview',async()=>{
    const f=make();assert.equal(f.widget.rankFor('fever'),null);assert.equal(q(f,'[data-vote-rank]').dataset.rankState,'unranked');assert(q(f,'[data-vote-rank]').textContent.includes('Preview rank'));
    const votes={fever:7,antibiotics:12,vaccines:12,cough:0};await f.widget.setTransport(transport({state:async()=>({votes,voted:[]})}));
    assert.equal(f.widget.rankFor('antibiotics'),1);assert.equal(f.widget.rankFor('vaccines'),1);assert.equal(f.widget.rankFor('fever'),3);assert.equal(f.widget.rankFor('cough'),null);assert.equal(q(f,'[data-vote-rank]').textContent,'Vote rank #3');assert.equal(q(f,'.big-number').textContent,'01');
  });
  const report={status:results.some(x=>x.status==='FAIL')?'FAIL':'PASS',method:'Actual pediatrics data, art and custom-element sources executed in a deterministic limited DOM fixture with explicit API test doubles. No browser, preview server, network, CSS rendering, screenshot, pixel or device testing.',checks:results};
  fs.writeFileSync(path.join(__dirname,'pediatrics-top-mine-results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
