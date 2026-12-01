// Exercises actual component behavior in a limited DOM fixture, not a browser.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {make,tick,settle}=require('./ayurveda-fixture.cjs');
const q=(f,selector)=>{const el=f.q(selector);assert(el,'Missing '+selector);return el;};
const click=(f,selector)=>{const el=q(f,selector);assert(!el.disabled,'Disabled '+selector);el.click();return el;};
const formWith=(f,claim,kind='doctor')=>{f.widget.openForm();const form=q(f,'.myth-form');form.elements.claim.value=claim;form.elements.kind.value=kind;return form;};
const transport=(overrides={})=>({state:async()=>({votes:{},voted:[]}),vote:async(id,voted)=>({id,voted,votes:voted?1:0}),submit:async()=>({ticket:{id:'qa-ticket'}}),...overrides});
const results=[];
async function check(name,fn){try{await fn();results.push({name,status:'PASS'});}catch(error){results.push({name,status:'FAIL',error:error.message,stack:error.stack?.split('\n').slice(0,4).join('\n')});}}

(async()=>{
  await check('New visitors can explore all 11 myths, without an empty Mine tab or discovery tracker',async()=>{
    // Dentist is the inherited legacy-prefix check; eight other prefixes were checked against current source.
    const foreign={suggestions:[{id:'foreign',claim:'A private question from another specialty',kind:'doctor'}],votes:['natural'],seen:['natural']};
    const f=make({memory:[['digidr-heart-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-dentist-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-dermatology-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-diabetology-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-pediatrics-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-gynaecology-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-general-medicine-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-orthopedics-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)],['digidr-ent-myth-deck:v1:qa-ayurveda-top-mine',JSON.stringify(foreign)]]});assert.equal(f.widget.activeTab,'top');
    assert.equal(f.widget.dataset.build,'ayurveda-1.0');assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.local.votes.length,0);assert.equal(f.widget.local.seen.length,0);assert.equal(f.widget.storeKey,'digidr-ayurveda-myth-deck:v1:qa-ayurveda-top-mine');
    assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);
    assert.equal(q(f,'#tab-top').getAttribute('aria-selected'),'true');assert.equal(q(f,'#tab-top').getAttribute('tabindex'),'0');
    assert.equal(q(f,'#panel-top').getAttribute('aria-labelledby'),'tab-top');assert.equal(q(f,'.collection-tabs').getAttribute('role'),'tablist');
    assert.equal(f.qa('.journey,.intro-tools').length,0);assert.equal(f.qa('#panel-top .rail button').length,11);
    click(f,'[data-top-browse]');assert.equal(f.qa('.myth-menu [data-action="jump"]').length,11);assert.deepEqual(f.qa('.menu-question').map(el=>el.textContent),f.myths.map(m=>m.mythClaim));
  });
  await check('The invitation opens the form; saving selects Mine with escaped text and copyable content',async()=>{
    const f=make();click(f,'.add-invitation [data-action="add"]');assert(q(f,'.modal').open);
    const claim='Can <img src=x onerror=alert(1)> make a herbal product safe?';const form=q(f,'.myth-form');form.elements.claim.value=claim;
    await f.widget.submitForm(form);await tick();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'#tab-mine').hidden);assert(!q(f,'#panel-mine').hidden);assert(q(f,'#panel-top').hidden);assert(q(f,'[data-top-browse]').hidden);
    assert.equal(q(f,'[data-mine-count]').textContent,'1');assert.equal(f.doc.activeElement,q(f,'#tab-mine'));assert(!q(f,'.modal').open);
    assert.equal(q(f,'.mine-card h3').textContent,claim);assert.equal(f.qa('.mine-card img').length,0);assert.equal(f.qa('.modal .saved-item').length,0);
    click(f,'.mine-card [data-action="copy"]');await tick();assert.equal(f.capture.copied,claim);
  });
  await check('Existing local and submitted-copy records survive reload with the original storage key',async()=>{
    const key='digidr-ayurveda-myth-deck:v1:qa-ayurveda-top-mine';
    const prior={votes:['natural','fit','M01'],seen:['natural','fit','M01'],paused:true,suggestions:[{id:'legacy-local',claim:'Is every herbal product suitable for every adult?',kind:'doctor',createdAt:'2026-11-28',delivery:'local'},{id:'legacy-sent',claim:'Can I discuss all my medicines with my clinician?',kind:'community',createdAt:'2026-11-28',delivery:'submitted',serverId:'server-123'}]};
    const f=make({memory:[[key,JSON.stringify(prior)]]});assert.equal(f.widget.storeKey,key);assert(!q(f,'#tab-mine').hidden);assert.equal(q(f,'[data-mine-count]').textContent,'2');assert.equal(f.widget.activeTab,'top');
    click(f,'#tab-mine');assert.equal(f.qa('.mine-card').length,2);assert(q(f,'.mine-content').textContent.includes('Can I discuss all my medicines with my clinician?'));
    assert.deepEqual(Array.from(f.widget.local.votes),['natural']);assert.deepEqual(Array.from(f.widget.local.seen),['natural']);assert.equal(f.widget.local.suggestions[1].serverId,'server-123');assert.equal(f.widget.local.suggestions[1].delivery,'submitted');assert.equal(q(f,'.vote-count').textContent,'1');
  });
  await check('Tab arrow keys, Home and End keep selection, panels and keyboard focus synchronized',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Can product labels help identify all the ingredients?'));const top=q(f,'#tab-top'),mine=q(f,'#tab-mine');
    const press=(el,key)=>{const e=new f.Event('keydown',{key,bubbles:true});el.dispatchEvent(e);assert(e.defaultPrevented);};
    top.focus();press(top,'ArrowRight');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);assert.equal(mine.getAttribute('tabindex'),'0');assert.equal(top.getAttribute('tabindex'),'-1');
    press(mine,'ArrowRight');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);assert(!q(f,'#panel-top').hidden);
    press(top,'End');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);
    press(mine,'Home');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);
    press(top,'ArrowLeft');assert.equal(f.widget.activeTab,'mine');assert.equal(mine.getAttribute('aria-selected'),'true');assert.equal(top.getAttribute('aria-selected'),'false');
  });
  await check('Switching Top and Mine preserves the active answer, topic and original animated SVG node',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Is a traditional product suitable with prescribed medicines?'));f.widget.selectTab('top');
    await settle(f,f.widget.go(4));f.widget.reveal();await tick();const scene=q(f,'.illustration svg'),answer=q(f,'.answer-inner');
    click(f,'#tab-mine');click(f,'#tab-top');assert.equal(f.widget.index,4);assert.equal(f.widget.face,'fact');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.answer-inner'),answer);assert.equal(q(f,'.fact-title').textContent,f.myths[4].factTitle);
  });
  await check('Removing the final local copy returns to Top and restores usable keyboard focus',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Should a new symptom after a herbal product be checked?'));
    const remove=q(f,'.mine-card [data-action="delete"]');remove.focus();remove.click();await tick();
    assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.activeTab,'top');assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);assert(!q(f,'[data-top-browse]').hidden);assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);
  });
  await check('Legacy saved-myth entry points lead to inline Mine rather than a second list dialog',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Is every natural product suitable during pregnancy?'));f.widget.selectTab('top');f.widget.openForm();f.widget.openSaved();
    assert.equal(f.widget.activeTab,'mine');assert(!q(f,'.modal').open);assert.equal(f.qa('#panel-mine .mine-card').length,1);
  });
  await check('A delayed submission after the form closes adds Mine without reopening or stealing focus',async()=>{
    const f=make();let resolve;await f.widget.setTransport(transport({submit:()=>new Promise(r=>resolve=r)}));
    const form=formWith(f,'Can a herbal product interact with prescribed medicines?');const pending=f.widget.submitForm(form);f.widget.closeModal();q(f,'#tab-top').focus();resolve({ticket:{id:'remote-late'}});await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);assert(!q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert.equal(f.widget.local.suggestions[0].serverId,'remote-late');assert.equal(f.widget.local.suggestions[0].delivery,'submitted');
    click(f,'#tab-mine');assert(q(f,'.mine-card').textContent.includes('interact with prescribed medicines'));
  });
  await check('A rejected submission preserves the draft and creates no saved or submitted entry',async()=>{
    const f=make();await f.widget.setTransport(transport({submit:async()=>{throw Error('QA service unavailable');}}));
    const claim='Should I ask about a product before starting it?';const form=formWith(f,claim);await f.widget.submitForm(form);await tick();
    assert(q(f,'.modal').open);assert.equal(q(f,'.myth-form'),form);assert.equal(form.elements.claim.value,claim);assert(q(f,'.form-error').textContent.includes('QA service unavailable'));assert(!q(f,'.form-error').hidden);assert(!form.querySelector('[type="submit"]').disabled);assert.equal(f.widget.local.suggestions.length,0);assert(q(f,'#tab-mine').hidden);
  });
  await check('All 11 Ayurveda myth statements and answers retain their scene, context scope, visible safety guidance, captions, verdict and evidence links on reveal',async()=>{
    const f=make();let revealEffects=0;f.widget.particles=()=>{revealEffects++;};f.widget.burstLogo=()=>{revealEffects++;};assert.equal(f.myths.length,11);const expected=['natural','interactions','ingredients','evidence','turmeric','ashwagandha','pregnancy','detox','medicines','oilpulling','wholecare'].sort();
    assert.deepEqual(f.myths.map(m=>m.id).sort(),expected);assert.deepEqual(Array.from(f.win.testSceneIds).sort(),expected);
    for(let i=0;i<f.myths.length;i++){
      await settle(f,f.widget.go(i));const myth=f.myths[i],scene=q(f,'.illustration svg');assert.equal(typeof myth.ageLabel,'string');assert(myth.ageLabel.trim().length>0);assert.equal(typeof myth.mythClaim,'string');assert(myth.mythClaim.trim().length>0);assert.equal(typeof myth.headline,'string');assert.equal(myth.headline,myth.mythClaim);assert(!('question' in myth),'Featured content must use mythClaim rather than question');for(const value of [myth.headline,myth.mythClaim,f.sceneCopy[myth.id].questionTitle,f.sceneCopy[myth.id].questionDetail,f.sceneCopy[myth.id].answerTitle,f.sceneCopy[myth.id].answerDetail])assert(!value.includes('?'),'Featured copy must be declarative');assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].questionTitle);assert.equal(q(f,'.scene-caption-detail').textContent,f.sceneCopy[myth.id].questionDetail);assert.equal(q(f,'.question').textContent,myth.mythClaim);if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}
      revealEffects=0;f.widget.reveal();await tick();if(myth.celebrateReveal===false)assert.equal(revealEffects,0,'This card must reveal without celebration effects');else assert(revealEffects>0,'The standard reveal still requests its restrained celebration');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.fact-title').textContent,myth.factTitle);const links=f.qa('.answer-evidence a');assert.equal(links.length,myth.sources.length);assert.deepEqual(links.map(link=>link.getAttribute('href')),myth.sources.map(source=>source.url));assert(q(f,'.fact-explanation').textContent.includes(myth.factExplanation));
      if(myth.verdict==='Myth')assert(q(f,'.fact-stamp').textContent.includes('MYTH BUSTED'));else assert(q(f,'.fact-stamp').textContent.toLowerCase().includes(myth.verdict.toLowerCase()));
      if(myth.safetyNote){const note=q(f,'aside.care-note');assert(!note.hidden);assert(!note.closest('details'));assert(note.textContent.includes(myth.safetyNote));if(myth.safetyTitle)assert(note.textContent.includes(myth.safetyTitle));}else assert.equal(f.qa('.care-note').length,0);
      if(myth.ageLabel){assert.equal(q(f,'.age-label').textContent,myth.ageLabel);assert(!q(f,'.age-label').hidden);}else assert.equal(f.qa('.age-label').length,0);
      assert.equal(myth.reviewStatus,'Evidence checked; awaiting clinical review');assert(q(f,'.answer-evidence').textContent.includes(myth.reviewStatus));assert(myth.sources.length>0);assert(myth.sources.every(source=>source.url.startsWith('https://')));assert(!/awaiting (?:ENT specialist|physician|orthopedist|gynaecologist|pediatrician|dermatologist|diabetologist|dentist|cardiologist) review/i.test(q(f,'.answer-inner').textContent));assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].answerTitle);assert.equal(q(f,'.scene-caption-detail').textContent,f.sceneCopy[myth.id].answerDetail);assert(q(f,'.ayurveda-takeaway').textContent.includes(myth.takeaway));assert(q(f,'.answer-details').textContent.includes(myth.analysis));assert.equal(q(f,'.widget').dataset.sceneState,'answer');
    }
    assert.equal(f.widget.local.seen.length,11);assert(q(f,'#tab-mine').hidden);
  });
  await check('Every flagged care note is present before reveal, announced on navigation and retained through Top / Mine without duplicates',async()=>{
    const catalogue=make().myths,flagged=catalogue.filter(m=>m.safetyBeforeReveal===true);assert(flagged.length>0,'The edition must retain its pre-reveal care guidance');
    for(const item of flagged){
      const f=make(),index=f.myths.findIndex(m=>m.id===item.id),myth=f.myths[index];assert(index>=0);assert.equal(myth.celebrateReveal,false);assert(myth.safetyNote);assert(myth.safetyTitle);
      const assertNote=()=>{assert(!q(f,'#panel-top').hidden);assert.equal(f.qa('#panel-top .care-note').length,1);const note=q(f,'#panel-top .care-note');assert(!note.hidden);assert(!note.closest('details'));assert(note.textContent.includes(myth.safetyTitle));assert(note.textContent.includes(myth.safetyNote));assert.equal(note.getAttribute('aria-label'),myth.safetyTitle);return note;};
      const assertLiveWarning=()=>{const live=q(f,'[data-live]').textContent;assert(live.includes(myth.safetyTitle));assert(live.includes(myth.safetyNote));};
      const ordinary=f.myths.findIndex(m=>m.safetyBeforeReveal!==true);assert(ordinary>=0);await settle(f,f.widget.go(ordinary));await settle(f,f.widget.go(index));assertLiveWarning();assert.equal(f.widget.face,'myth');assert(q(f,'[data-action="reveal"]'));const scene=q(f,'.illustration svg'),before=assertNote();assert(before.classList.contains('pre-reveal-care'));
      await f.widget.submitForm(formWith(f,'What should I discuss about this product and my care plan?'));assert.equal(f.widget.activeTab,'mine');assert(q(f,'#panel-top').hidden);
      click(f,'#tab-top');assert.equal(f.widget.face,'myth');assert.equal(assertNote(),before);assert.equal(q(f,'.illustration svg'),scene);
      let effects=0;f.widget.particles=()=>{effects++;};f.widget.burstLogo=()=>{effects++;};click(f,'[data-action="reveal"]');await tick();assert.equal(f.widget.face,'fact');assert.equal(effects,0);const after=assertNote();assert(!after.classList.contains('pre-reveal-care'));
      click(f,'#tab-mine');click(f,'#tab-top');assert.equal(f.widget.face,'fact');assert.equal(assertNote(),after);assert.equal(q(f,'.illustration svg'),scene);
      click(f,'[data-action="back"]');await tick();assert.equal(f.widget.face,'myth');assertNote();
      await settle(f,f.widget.go(ordinary));assert.equal(f.qa('#panel-top .care-note').length,0);
      await settle(f,f.widget.go(index));assertLiveWarning();assert.equal(f.widget.face,'myth');assertNote();
    }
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
    const f=make();assert.equal(f.widget.rankFor('natural'),null);assert.equal(q(f,'[data-vote-rank]').dataset.rankState,'unranked');assert(q(f,'[data-vote-rank]').textContent.includes('Preview rank'));
    const votes={natural:7,interactions:12,ingredients:12,evidence:0};await f.widget.setTransport(transport({state:async()=>({votes,voted:[]})}));
    assert.equal(f.widget.rankFor('interactions'),1);assert.equal(f.widget.rankFor('ingredients'),1);assert.equal(f.widget.rankFor('natural'),3);assert.equal(f.widget.rankFor('evidence'),null);assert.equal(q(f,'[data-vote-rank]').textContent,'Vote rank #3');assert.equal(q(f,'.big-number').textContent,'01');
  });
  const report={status:results.some(x=>x.status==='FAIL')?'FAIL':'PASS',method:'Actual Ayurveda data, art and custom-element sources executed in a deterministic limited DOM fixture with explicit API test doubles. No browser, preview server, network, CSS rendering, screenshot, pixel or device testing.',checks:results};
  fs.writeFileSync(path.join(__dirname,'ayurveda-top-mine-results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
