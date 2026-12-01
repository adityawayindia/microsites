// Focused checks of the actual dental custom-element source, using a limited DOM fixture.
// No browser, server, network, CSS layout, screenshot, or device rendering is performed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {make,tick,settle,read}=require('./dentist-final-fixture.cjs');
const clone=value=>JSON.parse(JSON.stringify(value));
const emptyState=()=>({mode:'live',votes:Object.fromEntries(Array.from({length:11},(_,i)=>['M'+String(i+1).padStart(2,'0'),0])),voted:[],ownTickets:[],communityCandidates:[],reviewThreshold:25,admin:{allowed:false,configured:false,reviewer:false}});
const transport=(state=emptyState(),overrides={})=>({state:async()=>clone(state),vote:async(id,voted)=>({id,voted,votes:voted?1:0}),submit:async data=>({ticket:{id:'qa-ticket',claim:data.claim,context:data.context,wantsReply:data.wantsReply,consentPublic:data.consentPublic,status:'received',messages:[]}}),...overrides});
const q=(f,selector)=>{const el=f.q(selector);assert(el,'Missing '+selector);return el;};
const click=(f,selector)=>{const el=q(f,selector);assert(!el.disabled,'Disabled '+selector);el.click();return el;};
const formWith=(f,claim,kind='doctor')=>{f.widget.openForm();const form=q(f,'.myth-form');form.elements.claim.value=claim;form.elements.kind.value=kind;return form;};
const result=[];
async function check(name,fn){try{await fn();result.push({name,status:'PASS'});}catch(error){result.push({name,status:'FAIL',error:error.message,stack:error.stack?.split('\n').slice(0,4).join('\n')});}}

(async()=>{
  await check('All 11 answers keep their illustration, actual verdict, sources and pending review status',async()=>{
    const f=make();
    assert.equal(f.myths.length,11);
    for(let i=0;i<f.myths.length;i++){
      await settle(f,f.widget.go(i));const myth=f.myths[i];
      const scene=q(f,'.illustration svg');
      assert(q(f,'.question').textContent.includes(myth.question));
      f.widget.reveal();await tick();
      assert.equal(q(f,'.illustration svg'),scene,'Reveal replaced its persistent illustration');
      assert.equal(q(f,'.fact-title').textContent,myth.factTitle);
      assert(q(f,'.fact-explanation').textContent.includes(myth.factExplanation));
      assert.equal(q(f,'.fact-stamp').textContent,myth.verdict==='Myth'?'MYTH BUSTED':myth.verdict.toUpperCase());
      const links=f.qa('.answer-evidence a');assert.equal(links.length,myth.sources.length);
      assert.deepEqual(links.map(a=>a.getAttribute('href')),myth.sources.map(s=>s.url));
      assert(q(f,'.answer-evidence').textContent.includes(myth.reviewStatus));
      assert.equal(q(f,'.widget').dataset.sceneState,'answer');
      assert.equal(q(f,'.scene-caption-title').textContent,f.sceneCopy[myth.id].answerTitle);
    }
    assert.equal(f.widget.local.seen.length,11);assert.equal(f.qa('.journey').length,0);
  });
  await check('All dental scene IDs match the catalogue and expose unique SVG titles and reveal states',async()=>{
    const f=make();assert.deepEqual(Array.from(f.win.testSceneIds).sort(),f.myths.map(m=>m.id).sort());
    const titles=new Set();
    for(const myth of f.myths){
      const svg=f.win.testSceneFor(myth.id);
      assert(svg.includes('viewBox="0 0 360 360"'));
      assert(svg.includes('face-question')&&svg.includes('face-answer'));
      const id=svg.match(/<title id="([^"]+)"/)[1];assert(!titles.has(id));titles.add(id);
      assert(!/cardiology|heart attack|cholesterol/i.test(svg));
    }
    assert.equal(Object.keys(f.sceneCopy).length,11);
    assert(read('art.js').includes('data-scene-state="answer"'));
  });
  await check('Local preview vote and undo update count, rank, pressed state and storage without community claims',async()=>{
    const f=make();assert.equal(q(f,'.vote-count').textContent,'0');assert.equal(q(f,'[data-vote-rank]').dataset.rankState,'unranked');
    click(f,'[data-action="vote"]');await tick();assert.equal(q(f,'.vote-count').textContent,'1');assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'true');assert.equal(f.widget.rankFor('M01'),1);
    assert(q(f,'[data-vote-rank]').textContent.includes('Preview rank #1'));
    click(f,'[data-action="vote"]');await tick();assert.equal(q(f,'.vote-count').textContent,'0');assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'false');assert.equal(f.widget.rankFor('M01'),null);
    assert.deepEqual(JSON.parse(f.memory.get(f.widget.storeKey)).votes,[]);assert(q(f,'.preview-label').textContent.includes('not community totals'));
  });
  await check('Live connection waits with writes disabled, preserves entered draft, and uses server state when ready',async()=>{
    const f=make();let resolve,posts=0;
    const pending=f.widget.setTransport(transport(emptyState(),{state:()=>new Promise(r=>resolve=r),submit:async()=>{posts++;}}));await tick();
    assert(q(f,'[data-action="vote"]').disabled);assert.equal(q(f,'.vote-count').textContent,'—');
    const form=formWith(f,'Does tooth whitening affect my existing crown?');assert(q(f,'.myth-form [type="submit"]').disabled);
    await f.widget.submitForm(form);assert.equal(posts,0);assert.equal(f.widget.local.suggestions.length,0);
    const state=emptyState();state.votes.M01=7;resolve(state);await pending;await tick();
    assert.equal(q(f,'.vote-count').textContent,'7');assert(!q(f,'[data-action="vote"]').disabled);assert(!q(f,'.myth-form [type="submit"]').disabled);
    assert.equal(q(f,'[name="claim"]').value,'Does tooth whitening affect my existing crown?');assert.equal(q(f,'.myth-form').dataset.delivery,'live');
  });
  await check('Failed live initialization never falls back to local voting or submission and keeps answers readable',async()=>{
    const f=make();await assert.rejects(f.widget.setTransport(transport(emptyState(),{state:async()=>{throw Error('QA connection rejected');}})),/QA connection rejected/);
    assert(q(f,'[data-action="vote"]').disabled);assert.equal(q(f,'.vote-count').textContent,'—');assert(!q(f,'.connection-status').hidden);
    const form=formWith(f,'Does tooth whitening affect my existing crown?');assert(q(f,'.myth-form [type="submit"]').disabled);await f.widget.submitForm(form);
    await f.widget.vote(q(f,'[data-action="vote"]'));assert.equal(f.widget.local.votes.length,0);assert.equal(f.widget.local.suggestions.length,0);
    f.widget.closeModal();f.widget.reveal();await tick();assert(q(f,'.fact-title').textContent.includes(f.myths[0].factTitle));
  });
  await check('Live voting waits for the server, blocks duplicate requests, uses server count and supports undo',async()=>{
    const f=make(),state=emptyState();state.votes.M01=7;let resolve,posts=0;
    await f.widget.setTransport(transport(state,{vote:(id,voted)=>{posts++;return new Promise(r=>resolve=()=>r({id,voted,votes:voted?8:7}));}}));
    click(f,'[data-action="vote"]');await tick();assert(q(f,'[data-action="vote"]').disabled);q(f,'[data-action="vote"]').click();await tick();assert.equal(posts,1);assert.equal(q(f,'.vote-count').textContent,'7');
    resolve();await tick();assert.equal(q(f,'.vote-count').textContent,'8');assert(!q(f,'[data-action="vote"]').disabled);
    click(f,'[data-action="vote"]');await tick();resolve();await tick();assert.equal(q(f,'.vote-count').textContent,'7');assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'false');
  });
  await check('Rejected live vote leaves counts unchanged and reports failure without a saved local vote',async()=>{
    const f=make();await f.widget.setTransport(transport(emptyState(),{vote:async()=>{throw Error('QA vote rejected');}}));
    click(f,'[data-action="vote"]');await tick();assert.equal(q(f,'.vote-count').textContent,'0');assert.equal(f.widget.local.votes.length,0);assert.equal(q(f,'[data-action="vote"]').getAttribute('aria-pressed'),'false');assert(q(f,'.toast').textContent.includes('QA vote rejected'));
  });
  await check('Actual positive votes determine tied competition rank while browse sorting keeps position separate',async()=>{
    const f=make(),state=emptyState();Object.assign(state.votes,{M01:5,M02:9,M03:9,M04:3});state.communityCandidates=[{id:'qa-topic',title:'QA topic',votes:100,status:'candidate'}];
    await f.widget.setTransport(transport(state));assert.equal(f.widget.rankFor('M01'),3);assert.equal(f.widget.rankFor('M02'),1);assert.equal(f.widget.rankFor('M03'),1);assert.equal(f.widget.rankFor('M04'),4);assert.equal(f.widget.rankFor('M05'),null);
    assert.equal(q(f,'.big-number').textContent,'01');assert(q(f,'[data-vote-rank]').textContent.includes('#3'));
    f.widget.openBrowse();click(f,'[data-action="browse-sort"][data-sort="votes"]');
    assert.deepEqual(f.qa('.myth-menu [data-action="jump"]').slice(0,4).map(b=>b.dataset.index),['1','2','0','3']);
    click(f,'[data-action="browse-sort"][data-sort="featured"]');assert.deepEqual(f.qa('.myth-menu [data-action="jump"]').map(b=>b.dataset.index),Array.from({length:11},(_,i)=>String(i)));
  });
  await check('Preview submission is escaped, explicitly local and can be copied or deleted',async()=>{
    const f=make(),claim='QA dental question <img src=x onerror=alert(1)>';
    await f.widget.submitForm(formWith(f,claim,'community'));assert.equal(f.widget.activeTab,'mine');assert(!q(f,'.modal').open);assert(q(f,'.mine-local-note').textContent.includes('Nothing has been sent'));
    f.widget.openSaved();assert(q(f,'.mine-card h3').textContent.includes(claim));assert.equal(f.qa('.mine-card img').length,0);assert(q(f,'.mine-status').textContent.includes('Saved on this device'));
    const id=f.widget.local.suggestions[0].id;await f.widget.copySuggestion(id);assert.equal(f.capture.copied,claim);f.widget.deleteSuggestion(id);assert.equal(f.widget.local.suggestions.length,0);
  });
  await check('Successful live submission preserves explicit privacy choices and appears in private questions',async()=>{
    const f=make();let received;
    await f.widget.setTransport(transport(emptyState(),{submit:async data=>{received=clone(data);return {ticket:{id:'qa-submitted',...data,status:'received',messages:[]}};}}));
    await f.widget.submitForm(formWith(f,'Can whitening change the colour of an existing crown?','community'));
    assert.equal(received.wantsReply,false);assert.equal(received.consentPublic,true);assert.equal(received.context,'');assert.equal(f.widget.serviceState.ownTickets.length,1);assert.equal(f.widget.activeTab,'mine');assert(!q(f,'.modal').open);assert(q(f,'.mine-status').textContent.includes('Submitted for review'));
    f.widget.openSaved();assert(q(f,'.inbox-item').textContent.includes(received.claim));assert.equal(f.qa('.followup-form').length,0);
  });
  await check('Rejected live submission retains the private draft, reports failure and never adds a saved record',async()=>{
    const f=make();await f.widget.setTransport(transport(emptyState(),{submit:async()=>{throw Error('QA submit unavailable');}}));
    const draft='QA UNSAVED DRAFT <script>doNotRun()</script>',form=formWith(f,draft);
    await f.widget.submitForm(form);assert.equal(q(f,'[name="claim"]').value,draft);assert(q(f,'.form-error').textContent.includes('QA submit unavailable'));assert(!q(f,'.myth-form [type="submit"]').disabled);
    assert.equal(f.widget.local.suggestions.length,0);assert.equal(f.widget.serviceState.ownTickets.length,0);assert.equal(f.qa('.success').length,0);
  });
  await check('Private follow-up failure and inbox refresh preserve drafts; closed or no-reply tickets cannot send',async()=>{
    const f=make(),state=emptyState();
    const ticket=(id,status,wantsReply)=>({id,claim:'QA question '+id,context:'',status,wantsReply,messages:[]});
    state.ownTickets=[ticket('qa-open','received',true),ticket('qa-closed','closed',true),ticket('qa-no-reply','received',false)];
    state.ownTickets[0].messages=[{role:'user',body:'QA user'},{role:'team',body:'QA team'},{role:'reviewer',body:'QA reviewer'}];
    await f.widget.setTransport(transport(state,{message:async()=>{throw Error('QA follow-up unavailable');}}));f.widget.openInbox();
    assert.equal(f.qa('.followup-form').length,1);assert.deepEqual(f.qa('.thread-message strong').map(el=>el.textContent),['You','Review team','Reviewing dentist']);
    const form=q(f,'.followup-form');form.elements.body.value='QA FOLLOWUP DRAFT';await f.widget.sendFollowup(form);assert.equal(q(f,'.followup-form textarea').value,'QA FOLLOWUP DRAFT');assert(q(f,'.form-error').textContent.includes('QA follow-up unavailable'));
    await f.widget.refreshInbox();assert.equal(q(f,'.followup-form textarea').value,'QA FOLLOWUP DRAFT');
  });
  await check('A late private follow-up response never switches tabs and retains failure drafts',async()=>{
    const f=make(),state=emptyState();
    const ticket={id:'qa-late',claim:'QA saved question',context:'',status:'received',wantsReply:true,messages:[]};state.ownTickets=[ticket];
    let resolve,reject,requests=0;
    await f.widget.setTransport(transport(state,{message:()=>{requests++;return new Promise((yes,no)=>{resolve=yes;reject=no;});}}));
    f.widget.openInbox();let form=q(f,'.followup-form');form.elements.body.value='QA late follow-up';
    let pending=f.widget.sendFollowup(form);await f.widget.sendFollowup(form);assert.equal(requests,1,'Duplicate pending follow-up');f.widget.selectTab('top',true);
    resolve({ticket:{...ticket,messages:[{role:'user',body:'QA late follow-up'}]}});await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert(q(f,'#panel-mine').hidden);assert(!q(f,'.modal').open);assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert.equal(f.widget.serviceState.ownTickets[0].messages[0].body,'QA late follow-up');
    f.widget.openInbox();form=q(f,'.followup-form');assert.equal(form.elements.body.value,'');form.elements.body.value='QA failing late follow-up';pending=f.widget.sendFollowup(form);f.widget.selectTab('top',true);reject(Error('QA late message failed'));await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert(!q(f,'.modal').open);assert(q(f,'.toast').textContent.toLowerCase().includes('could not be saved'));
    f.widget.selectTab('mine');assert.equal(q(f,'.followup-form textarea').value,'QA failing late follow-up');assert(q(f,'.followup-form .form-error').textContent.includes('QA late message failed'));assert(!q(f,'.followup-form [type="submit"]').disabled);
  });
  await check('Pause motion stops new effects, remains paused across navigation, and reduced motion blocks bursts',async()=>{
    const f=make({reducedMotion:false});assert.equal(q(f,'.widget').dataset.motion,'on');
    click(f,'.motion-control[data-action="motion"]');assert.equal(q(f,'.widget').dataset.motion,'off');assert(q(f,'.widget').classList.contains('motion-paused'));
    const before=f.capture.animations.length;f.widget.burstLogo();assert.equal(f.capture.animations.length,before);await settle(f,f.widget.go(1));assert.equal(q(f,'.widget').dataset.motion,'off');
    click(f,'.motion-control[data-action="motion"]');assert.equal(q(f,'.widget').dataset.motion,'on');
    const reduced=make({reducedMotion:true});assert.equal(q(reduced,'.widget').dataset.motion,'off');assert(q(reduced,'.motion-control[data-action="motion"]').disabled);
    const count=reduced.capture.animations.length;reduced.widget.burstLogo();click(reduced,'[data-action="vote"]');await tick();assert.equal(reduced.capture.animations.length,count);assert.equal(q(reduced,'.vote-count').textContent,'1');
    assert(read('widget.css').includes('animation-play-state:paused!important'));
  });
  await check('The right-side Top collection replaces the tracker and Mine remains hidden without personal questions',async()=>{
    const f=make();assert.equal(f.qa('.journey,.intro-tools').length,0);assert(!q(f,'.intro').textContent.includes('Your discoveries'));assert(!q(f,'.intro').textContent.includes('Replay the burst'));assert.equal(f.qa('.intro [data-action="saved"]').length,0);
    assert.equal(q(f,'.collection-tabs').getAttribute('role'),'tablist');assert.equal(q(f,'#tab-top').getAttribute('role'),'tab');assert.equal(q(f,'#tab-top').getAttribute('aria-controls'),'panel-top');assert.equal(q(f,'#panel-top').getAttribute('aria-labelledby'),'tab-top');assert.equal(q(f,'#panel-top').getAttribute('role'),'tabpanel');
    assert.equal(q(f,'#tab-top').getAttribute('aria-selected'),'true');assert.equal(q(f,'#tab-top').getAttribute('tabindex'),'0');assert(q(f,'#tab-top').textContent.includes('11'));assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'#panel-top').hidden);
    assert.equal(f.qa('#panel-top .rail button').length,11);assert(q(f,'.widget-footer .motion-control'));
    click(f,'[data-top-browse]');assert.equal(f.qa('.myth-menu [data-action="jump"]').length,11);
    const state=emptyState();state.communityCandidates=[{id:'qa-public-topic',title:'Someone else’s public topic',status:'candidate',votes:1}];f.widget.closeModal();await f.widget.setTransport(transport(state));assert(q(f,'#tab-mine').hidden,'Community topics incorrectly created Mine');
  });
  await check('Saving a first myth selects Mine inline, and removing the last local copy returns focus to Top',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Can a crown change shade after whitening?'));
    assert(!q(f,'#tab-mine').hidden);assert.equal(q(f,'[data-mine-count]').textContent,'1');assert.equal(q(f,'#tab-mine').getAttribute('aria-selected'),'true');assert.equal(q(f,'#panel-mine').getAttribute('aria-labelledby'),'tab-mine');assert(q(f,'#panel-top').hidden);assert(!q(f,'#panel-mine').hidden);assert(q(f,'[data-top-browse]').hidden);assert.equal(f.doc.activeElement,q(f,'#tab-mine'));assert(!q(f,'.modal').open);
    assert.equal(f.qa('#panel-mine .mine-card').length,1);assert.equal(f.qa('.modal .saved-item').length,0);
    const remove=q(f,'.mine-card [data-action="delete"]');remove.focus();remove.click();
    assert.equal(f.widget.activeTab,'top');assert(q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert(!q(f,'[data-top-browse]').hidden);assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert.equal(f.widget.local.suggestions.length,0);
  });
  await check('Tabs support arrow keys, Home and End with roving focus and matching panel selection',async()=>{
    const f=make();await f.widget.submitForm(formWith(f,'Can a crown change shade after whitening?'));
    const top=q(f,'#tab-top'),mine=q(f,'#tab-mine');
    const press=(el,key)=>{const e=new f.Event('keydown',{key,bubbles:true});el.dispatchEvent(e);assert(e.defaultPrevented,'Key was not handled: '+key);};
    top.focus();press(top,'ArrowRight');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);assert.equal(mine.getAttribute('tabindex'),'0');assert.equal(top.getAttribute('tabindex'),'-1');
    press(mine,'ArrowRight');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);assert(!q(f,'#panel-top').hidden);
    press(top,'End');assert.equal(f.widget.activeTab,'mine');assert.equal(f.doc.activeElement,mine);
    press(mine,'Home');assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,top);
    press(top,'ArrowLeft');assert.equal(f.widget.activeTab,'mine');assert.equal(mine.getAttribute('aria-selected'),'true');assert.equal(top.getAttribute('aria-selected'),'false');
  });
  await check('Switching collections retains the current Top answer and unsent Mine follow-up drafts',async()=>{
    const f=make(),state=emptyState();state.ownTickets=[{id:'qa-draft',claim:'My private dental question',context:'',status:'received',wantsReply:true,messages:[]}];
    await f.widget.setTransport(transport(state));await settle(f,f.widget.go(4));f.widget.reveal();await tick();const scene=q(f,'.illustration svg');
    f.widget.selectTab('mine');const field=q(f,'.followup-form textarea');field.value='QA unsent draft';field.focus();
    f.widget.selectTab('top',true);assert.equal(f.widget.index,4);assert.equal(f.widget.face,'fact');assert.equal(q(f,'.illustration svg'),scene);assert.equal(q(f,'.fact-title').textContent,f.myths[4].factTitle);
    f.widget.selectTab('mine',true);assert.equal(q(f,'.followup-form textarea'),field);assert.equal(field.value,'QA unsent draft');assert.equal(f.doc.activeElement,q(f,'#tab-mine'));
    state.ownTickets[0].messages=[{role:'reviewer',body:'QA dentist response'}];await f.widget.refreshInbox();assert.equal(q(f,'.followup-form textarea').value,'QA unsent draft');assert(q(f,'.mine-status').textContent.includes('Reply received'));assert(q(f,'.thread-message').textContent.includes('QA dentist response'));
  });
  await check('Late submission success adds Mine without reopening a dialog or taking the user away from Top',async()=>{
    const f=make();let resolve,reject;
    await f.widget.setTransport(transport(emptyState(),{submit:data=>new Promise((yes,no)=>{resolve=()=>yes({ticket:{id:'qa-late-submit',...data,status:'received',messages:[]}});reject=no;})}));
    const form=formWith(f,'QA new myth waiting for the service');const pending=f.widget.submitForm(form);f.widget.closeModal();q(f,'#tab-top').focus();resolve();await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(!q(f,'.modal').open);assert(!q(f,'#tab-mine').hidden);assert(q(f,'#panel-mine').hidden);assert.equal(q(f,'[data-mine-count]').textContent,'1');
    f.widget.selectTab('mine');assert(q(f,'.mine-card').textContent.includes('QA new myth waiting for the service'));
    const failing=formWith(f,'QA another delayed myth that will fail');const failed=f.widget.submitForm(failing);f.widget.closeModal();f.widget.selectTab('top',true);reject(Error('QA late submit rejected'));await failed;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.widget.serviceState.ownTickets.length,1);assert(!q(f,'.modal').open);assert(q(f,'.toast').textContent.includes('QA late submit rejected'));
  });
  await check('A pending inbox refresh updates Mine without stealing focus or losing a draft after switching to Top',async()=>{
    const f=make(),state=emptyState();state.ownTickets=[{id:'qa-refresh',claim:'QA private refresh question',context:'',status:'received',wantsReply:true,messages:[]}];
    let resolve;const api=transport(state);await f.widget.setTransport(api);f.widget.selectTab('mine');q(f,'.followup-form textarea').value='QA refresh draft';
    api.state=()=>new Promise(r=>resolve=r);const pending=f.widget.refreshInbox();f.widget.selectTab('top',true);const fresh=clone(state);fresh.ownTickets[0].messages=[{role:'team',body:'QA fresh reply'}];resolve(fresh);await pending;await tick();
    assert.equal(f.widget.activeTab,'top');assert.equal(f.doc.activeElement,q(f,'#tab-top'));assert(q(f,'#panel-mine').hidden);assert(!q(f,'.modal').open);f.widget.selectTab('mine');assert(q(f,'.mine-card').textContent.includes('QA fresh reply'));assert.equal(q(f,'.followup-form textarea').value,'QA refresh draft');
  });
  const report={status:result.some(x=>x.status==='FAIL')?'FAIL':'PASS',method:'Actual src/dentist-final data, art and custom-element sources executed in a deterministic limited DOM fixture with explicit API test doubles. No browser, server, network, CSS rendering, screenshot, pixel or device testing.',checks:result};
  fs.writeFileSync(path.join(__dirname,'dentist-final-results.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
