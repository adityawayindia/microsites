// Exercises actual component behavior in a limited DOM fixture, not a browser.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {make,tick,settle}=require('./orthopedics-fixture.cjs');
const q=(f,selector)=>{const el=f.q(selector);assert(el,'Missing '+selector);return el;};
const click=(f,selector)=>{const el=q(f,selector);assert(!el.disabled,'Disabled '+selector);el.click();return el;};
const formWith=(f,claim,kind='doctor')=>{f.widget.openForm();const form=q(f,'.myth-form');form.elements.claim.value=claim;form.elements.kind.value=kind;return form;};
const transport=(overrides={})=>({state:async()=>({votes:{},voted:[]}),vote:async(id,voted)=>({id,voted,votes:voted?1:0}),submit:async()=>({ticket:{id:'qa-ticket'}}),...overrides});
const results=[];
async function check(name,fn){try{await fn();results.push({name,status:'PASS'});}catch(error){results.push({name,status:'FAIL',error:error.message,stack:error.stack?.split('\n').slice(0,4).join('\n')});}}

(async()=>{
  await check('New visitors can explore all 11 myths, without an empty Mine tab or discovery tracker',async()=>{
    // Dentist prefix is retained from the earlier edition's QA; six other prefixes were checked against current source.
    const foreign={suggestions:[{id:'foreign',claim:'A private question from another specialty',kind:'doctor'}],votes:['fit'],seen:[]};
    const f=make({memory:[['digidr-heart-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-dentist-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-dermatology-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-diabetology-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-pediatrics-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-gynaecology-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)],['digidr-general-medicine-myth-deck:v1:qa-orthopedics-top-mine',JSON.stringify(foreign)]]});assert.equal(f.widget.activeTab,'top');
    assert.equal(f.widget.dataset.build,'orthopedics-1.0');assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.storeKey,'digidr-orthopedics-myth-deck:v1:qa-orthopedics-top-mine');
    assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);
    assert.equal(q(f,'#tab-top').getAttribute('aria-selected'),'true');assert.equal(q(f,'#tab-top').getAttribute('tabindex'),'0');
    assert.equal(q(f,'#panel-top').getAttribute('aria-labelledby'),'tab-top');assert.equal(q(f,'.collection-tabs').getAttribute('role'),'tablist');
    assert.equal(f.qa('.journey,.intro-tools').length,0);assert.equal(f.qa('#panel-top .rail button').length,11);
    click(f,'[data-top-browse]');assert.equal(f.qa('.myth-menu [data-action="jump"]').length,11);assert.deepEqual(f.qa('.menu-question').map(el=>el.textContent),f.myths.map(m=>m.mythClaim));
  });
  await check('The invitation opens the form; saving selects Mine with escaped text and copyable content',async()=>{
    const f=make();click(f,'.add-invitation [data-action="add"]');assert(q(f,'.modal').open);
    const claim='Can <img src=x onerror=alert(1)> help a sore knee?';const form=q(f,'.myth-form');form.elements.claim.value=claim;
    await f.widget.submitForm(form);await tick();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'#tab-mine').hidden);assert(!q(f,'#panel-mine').hidden);assert(q(f,'#panel-top').hidden);assert(q(f,'[data-top-browse]').hidden);
    assert.equal(q(f,'[data-mine-count]').textContent,'1');assert.equal(f.doc.activeElement,q(f,'#tab-mine'));assert(!q(f,'.modal').open);
    assert.equal(q(f,'.mine-card h3').textContent,claim);assert.equal(f.qa('.mine-card img').length,0);assert.equal(f.qa('.modal .saved-item').length,0);
    click(f,'.mine-card [data-action="copy"]');await tick();assert.equal(f.capture.copied,claim);
  });
  await check('Existing local and submitted-copy records survive reload with the original storage key',async()=>{
    const key='digidr-orthopedics-myth-deck:v1:qa-orthopedics-top-mine';
    const prior={votes:['bedrest','fit','M01'],seen:['bedrest','fit','M01'],paused:true,suggestions:[{id:'legacy-local',claim:'Does every slipped disc need surgery?',kind:'doctor',createdAt:'2026-11-28',delivery:'local'},{id:'legacy-sent',claim:'Can exercise help arthritic joints?',kind:'community',createdAt:'2026-11-28',delivery:'submitted',serverId:'server-123'}]};
    const f=make({memory:[[key,JSON.stringify(prior)]]});assert.equal(f.widget.storeKey,key);assert(!q(f,'#tab-mine').hidden);assert.equal(q(f,'[data-mine-count]').textContent,'2');assert.equal(f.widget.activeTab,'top');
    click(f,'#tab-mine');assert.equal(f.qa('.mine-card').length,2);assert(q(f,'.mine-content').textContent.includes('Can exercise help arthritic joints?'));
    assert.deepEqual(Array.from(f.widget.local.votes),['bedrest']);assert.deepEqual(Array.from(f.widget.local.seen),['bedrest']);assert.equal(f.widget.local.suggestions[1].serverId,'server-123');assert.equal(f.widget.local.suggestions[1].delivery,'submitted');assert.equal(q(f,'.vote-count').textContent,'1');
  });
  await check('Tab arrow keys, Home and End keep selection, panels and keyboard focus synchronized',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Can a sprain be a serious injury?'));const top=q(f,'#tab-top'),mine=q(f,'#tab-mine');
    const press=(el,key)=>{const e=new f.Event('keydown',{key,bubbles:true});el.dispatchEvent(e);assert(e.defaultPrevented);};
    top.focus();press(top,'ArrowRight');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);assert.equal(mine.getAttribute('tabindex'),'0');assert.equal(top.getAttribute('tabindex'),'-1');
    press(mine,'ArrowRight');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);assert(!q(f,'#panel-top').hidden);
    press(top,'End');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);
    press(mine,'Home');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);
    press(top,'ArrowLeft');assert.equal(f.widget.activeTab,'mine');assert.equal(mine.getAttribute('aria-selected'),'true');assert.equal(top.getAttribute('aria-selected'),'false');
  });
  await check('Switching Top and Mine preserves the active answer, topic and original animated SVG node',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Does knee pain always need an MRI?'));f.widget.selectTab('top');
    await settle(f,f.widget.go(4));f.widget.reveal();await tick();const scene=q(f,'.illustration svg'),answer=q(f,'.answer-inner');
    click(f,'#tab-mine');click(f,'#tab-top');assert.equal(f.widget.index,4);assert.equal(f.widget.face,'fact');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.answer-inner'),answer);assert.equal(q(f,'.fact-title').textContent,f.myths[4].factTitle);
  });
  await check('Removing the final local copy returns to Top and restores usable keyboard focus',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Should persistent joint pain be checked?'));
    const remove=q(f,'.mine-card [data-action="delete"]');remove.focus();remove.click();await tick();
    assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.activeTab,'top');assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);assert(!q(f,'[data-top-browse]').hidden);assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);
  });
  await check('Legacy saved-myth entry points lead to inline Mine rather than a second list dialog',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Does osteoporosis only affect older women?'));f.widget.selectTab('top');f.widget.openForm();f.widget.openSaved();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'.modal').open);assert.equal(f.qa('#panel-mine .mine-card').length,1);
  });
  await check('A delayed submission after the form closes adds Mine without reopening or stealing focus',async()=>{
    const f=make();let resolve;await f.widget.setTransport(transport({submit:()=>new Promise(r=>resolve=r)}));
    const form=formWith(f,'Can I move a limb with a broken bone?');const pending=f.widget.submitForm(form);f.widget.closeModal();q(f,'#tab-top').focus();resolve({ticket:{id:'remote-late'}});await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);assert(!q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert.equal(f.widget.local.suggestions[0].serverId,'remote-late');assert.equal(f.widget.local.suggestions[0].delivery,'submitted');
    click(f,'#tab-mine');assert(q(f,'.mine-card').textContent.includes('move a limb'));
  });
  await check('A rejected submission preserves the draft and creates no saved or submitted entry',async()=>{
    const f=make();await f.widget.setTransport(transport({submit:async()=>{throw Error('QA service unavailable');}}));
    const claim='Should I ask about recurring ankle swelling?';const form=formWith(f,claim);await f.widget.submitForm(form);await tick();
    assert(q(f,'.modal').open);assert.equal(q(f,'.myth-form'),form);assert.equal(form.elements.claim.value,claim);assert(q(f,'.form-error').textContent.includes('QA service unavailable'));assert(!q(f,'.form-error').hidden);assert(!form.querySelector('[type="submit"]').disabled);assert.equal(f.widget.local.suggestions.length,0);assert(q(f,'#tab-mine').hidden);
  });
  await check('All 11 Orthopedics myth statements and answers retain their scene, context scope, visible safety guidance, captions, verdict and evidence links on reveal',async()=>{
    const f=make();let revealEffects=0;f.widget.particles=()=>{revealEffects++;};f.widget.burstLogo=()=>{revealEffects++;};assert.equal(f.myths.length,11);const expected=['bedrest','discs','scans','arthritis','running','fractures','sprains','osteoporosis','calcium','meniscus','replacement'].sort();
    assert.deepEqual(f.myths.map(m=>m.id).sort(),expected);assert.deepEqual(Array.from(f.win.testSceneIds).sort(),expected);
    for(let i=0;i<f.myths.length;i++){
      await settle(f,f.widget.go(i));const myth=f.myths[i],scene=q(f,'.illustration svg');assert.equal(typeof myth.ageLabel,'string');assert(myth.ageLabel.trim().length>0);assert.equal(typeof myth.mythClaim,'string');assert(myth.mythClaim.trim().length>0);assert.equal(typeof myth.headline,'string');assert.equal(myth.headline,myth.mythClaim);assert(!('question' in myth),'Featured content must use mythClaim rather than question');for(const value of [myth.headline,myth.mythClaim,f.sceneCopy[myth.id].questionTitle,f.sceneCopy[myth.id].questionDetail])assert(!value.includes('?'),'Featured copy must be declarative');assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].questionTitle);assert.equal(q(f,'.scene-caption-detail').textContent,f.sceneCopy[myth.id].questionDetail);assert.equal(q(f,'.question').textContent,myth.mythClaim);if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}
      revealEffects=0;f.widget.reveal();await tick();if(myth.celebrateReveal===false)assert.equal(revealEffects,0,'This card must reveal without celebration effects');else assert(revealEffects>0,'The standard reveal still requests its restrained celebration');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.fact-title').textContent,myth.factTitle);const links=f.qa('.answer-evidence a');assert.equal(links.length,myth.sources.length);assert.deepEqual(links.map(link=>link.getAttribute('href')),myth.sources.map(source=>source.url));assert(q(f,'.fact-explanation').textContent.includes(myth.factExplanation));
      if(myth.verdict==='Myth')assert(q(f,'.fact-stamp').textContent.includes('MYTH BUSTED'));else assert(q(f,'.fact-stamp').textContent.toLowerCase().includes(myth.verdict.toLowerCase()));
      if(myth.safetyNote){const note=q(f,'aside.care-note');assert(!note.hidden);assert(!note.closest('details'));assert(note.textContent.includes(myth.safetyNote));if(myth.safetyTitle)assert(note.textContent.includes(myth.safetyTitle));}else assert.equal(f.qa('.care-note').length,0);
      if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}else assert.equal(f.qa('.age-label').length,0);
      assert.equal(myth.reviewStatus,'Evidence checked; awaiting orthopedist review');assert(q(f,'.answer-evidence').textContent.includes(myth.reviewStatus));assert(myth.sources.length>0);assert(myth.sources.every(source=>source.url.startsWith('https://')));assert(!/awaiting (?:physician|gynaecologist|pediatrician|dermatologist|diabetologist|dentist|cardiologist) review/i.test(q(f,'.answer-inner').textContent));assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].answerTitle);assert.equal(q(f,'.scene-caption-detail').textContent,f.sceneCopy[myth.id].answerDetail);assert(q(f,'.orthopedics-takeaway').textContent.includes(myth.takeaway));assert(q(f,'.answer-details').textContent.includes(myth.analysis));assert.equal(q(f,'.widget').dataset.sceneState,'answer');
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
    const f=make();assert.equal(f.widget.rankFor('bedrest'),null);assert.equal(q(f,'[data-vote-rank]').dataset.rankState,'unranked');assert(q(f,'[data-vote-rank]').textContent.includes('Preview rank'));
    const votes={bedrest:7,discs:12,scans:12,arthritis:0};await f.widget.setTransport(transport({state:async()=>({votes,voted:[]})}));
    assert.equal(f.widget.rankFor('discs'),1);assert.equal(f.widget.rankFor('scans'),1);assert.equal(f.widget.rankFor('bedrest'),3);assert.equal(f.widget.rankFor('arthritis'),null);assert.equal(q(f,'[data-vote-rank]').textContent,'Vote rank #3');assert.equal(q(f,'.big-number').textContent,'01');
  });
  const report={status:results.some(x=>x.status==='FAIL')?'FAIL':'PASS',method:'Actual Orthopedics data, art and custom-element sources executed in a deterministic limited DOM fixture with explicit API test doubles. No browser, preview server, network, CSS rendering, screenshot, pixel or device testing.',checks:results};
  fs.writeFileSync(path.join(__dirname,'orthopedics-top-mine-results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
