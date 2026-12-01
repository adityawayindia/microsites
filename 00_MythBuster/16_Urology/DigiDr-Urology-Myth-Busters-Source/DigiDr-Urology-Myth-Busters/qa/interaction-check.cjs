// Executes the unmodified component logic in a limited deterministic DOM fixture.
// This is not a browser or layout test. Illustration functions are stubs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {fixture} = require('./static-dom.cjs');

const results=[];
const tick=async()=>{for(let i=0;i<25;i++)await Promise.resolve();};
async function check(name,fn){try{await fn();results.push({name,status:'pass'});}catch(error){results.push({name,status:'fail',error:error.message,stack:error.stack});}}
const make=options=>fixture({reducedMotion:true,...options});
async function click(f,selector){const node=f.q(selector);assert(node,'Missing '+selector);node.click();await tick();}
async function save(f,claim,kind='doctor'){
  f.app.openForm();
  const form=f.q('.myth-form');form.elements.claim.value=claim;
  f.qa('input[name="kind"]').forEach(n=>n.checked=n.value===kind);
  await f.app.submitForm(form);await tick();
  return form;
}

(async()=>{
 await check('11 statement headlines and every reveal with HTTPS source links',async()=>{
   const f=make();assert.equal(f.myths.length,11);
   for(let i=0;i<11;i++){
     await f.app.go(i);assert.equal(f.app.face,'myth');
     assert.equal(f.q('#active-myth').textContent,'“'+f.myths[i].myth+'”');
     assert(!f.myths[i].myth.includes('?'));
     await click(f,'[data-action="reveal"]');
     assert.equal(f.app.face,'fact');assert.equal(f.q('#active-answer').textContent,f.myths[i].factTitle);
     assert(f.q('.fact-explanation').textContent.length>50);
     const sources=f.qa('.source-row a');assert(sources.length>=1);
     for(const s of sources){assert(s.getAttribute('href').startsWith('https://'));assert.equal(s.getAttribute('rel'),'noopener noreferrer');}
     assert.equal(f.q('.illustration svg').getAttribute('data-revealed'),'true');
   }
   assert.equal(f.app.local.seen.length,11);
 });
 await check('Urology warning signs and care guidance remain visible before and after reveal',async()=>{
   const f=make();
   for(const id of ['blood_urine','testicular_pain','retention','cranberry'])assert(f.myths.find(m=>m.id===id)?.careNote,'Missing care note for '+id);
   for(const m of f.myths.filter(m=>m.careNote)){
     await f.app.go(f.myths.indexOf(m));assert.equal(f.app.face,'myth');
     assert(f.q('.care-note').textContent.includes(m.careNote));assert(!f.q('.care-note').hidden);
     if(m.careLevel==='urgent')assert(f.q('.care-note').classList.contains('care-urgent'));
     if(['testicular_pain','retention'].includes(m.id)){assert.equal(m.careLevel,'urgent');assert(/urgent|emergency|immediate/i.test(f.q('.care-note').textContent));}
     await click(f,'[data-action="reveal"]');assert(f.q('.care-note').textContent.includes(m.careNote));
   }
 });
 await check('First and last navigation, keyboard Home and End, browse jump',async()=>{
   const f=make();assert(f.q('[data-action="prev"]').disabled);
   f.q('.myth-card').dispatchEvent(new f.Event('keydown',{key:'End'}));await tick();assert.equal(f.app.index,10);
   assert.equal(f.q('.deck-controls [data-action="next"]').textContent,'Back to first');
   await click(f,'.deck-controls [data-action="next"]');assert.equal(f.app.index,0);
   await f.app.go(5);f.q('.myth-card').dispatchEvent(new f.Event('keydown',{key:'Home'}));await tick();assert.equal(f.app.index,0);
   await click(f,'[data-action="browse"]');assert(f.q('.modal').open);assert.equal(f.qa('.myth-menu button').length,11);
   await click(f,'.myth-menu [data-index="8"]');assert.equal(f.app.index,8);assert(!f.q('.modal').open);
 });
 await check('Local upvote toggles, survives reload, and remains isolated per doctor key',async()=>{
   const memory=new Map(),f=make({memory,storageKey:'clinic-a'});
   assert.equal(f.q('.vote-count').textContent,'0');const rank=f.q('.vote-rank');assert(!rank||rank.hidden);assert(!rank||!rank.textContent.trim());
   await click(f,'.vote');assert.equal(f.q('.vote-count').textContent,'1');assert.equal(f.q('.vote').getAttribute('aria-pressed'),'true');
   const a=make({memory,storageKey:'clinic-a'}),b=make({memory,storageKey:'clinic-b'});
   assert.equal(a.q('.vote-count').textContent,'1');assert.equal(b.q('.vote-count').textContent,'0');
   await click(a,'.vote');assert.equal(a.q('.vote-count').textContent,'0');assert.equal(a.app.local.votes.length,0);
 });
 await check('Mine appears after saving, contains only personal myths, copies and deletes',async()=>{
   const f=make();assert(f.q('#tab-mine').hidden);
   const claim='  I have heard a claim about urology treatment.  ';
   await save(f,claim);assert.equal(f.app.local.suggestions.length,1);assert(!f.q('#tab-mine').hidden);
   assert.equal(f.app.local.suggestions[0].claim,claim.trim());assert.equal(f.app.local.suggestions[0].delivery,'local');
   await click(f,'[data-action="saved"]');assert.equal(f.app.tab,'mine');assert(f.q('#top-panel').hidden);assert(!f.q('#mine-panel').hidden);
   assert.equal(f.qa('.saved-item').length,1);assert(f.q('.saved-item').textContent.includes(claim.trim()));
   assert(!f.q('.mine-content').textContent.includes(f.myths[0].myth));
   await click(f,'.saved-item [data-action="copy"]');assert.equal(f.capture.copied,claim.trim());
   await click(f,'.saved-item [data-action="delete"]');assert.equal(f.app.local.suggestions.length,0);assert(f.q('#tab-mine').hidden);assert.equal(f.app.tab,'top');
   assert.equal(f.app.shadowRoot.activeElement,f.q('#tab-top'));
 });
 await check('Saved myth is restored after reload and carries no fabricated doctor answer',async()=>{
   const memory=new Map(),f=make({memory});await save(f,'I heard a claim about bladder health that I want to discuss.');
   const restored=make({memory});assert(!restored.q('#tab-mine').hidden);restored.app.selectTab('mine');
   assert.equal(restored.qa('.saved-item').length,1);assert(restored.q('.saved-item').textContent.includes('Saved locally · Not sent'));
   assert(!restored.q('.mine-content').textContent.includes('Doctor replied'));
 });
 await check('Short trimmed claims are rejected and user markup is escaped in Mine',async()=>{
   const f=make();await save(f,'        x        ');assert.equal(f.app.local.suggestions.length,0);assert(!f.q('.form-error').hidden);
   await save(f,'<img src=x onerror=alert(1)> is an unreviewed myth.');f.app.closeModal();f.app.selectTab('mine');
   assert.equal(f.qa('.saved-item img').length,0);assert(f.q('.saved-item p').textContent.startsWith('<img'));
 });
 await check('Tab keyboard navigation and roving selection are consistent',async()=>{
   const f=make();await save(f,'A saved urology myth for keyboard navigation.');f.app.closeModal();
   f.q('#tab-top').focus();f.q('#tab-top').dispatchEvent(new f.Event('keydown',{key:'ArrowRight'}));await tick();
   assert.equal(f.app.tab,'mine');assert.equal(f.q('#tab-mine').getAttribute('aria-selected'),'true');assert.equal(f.app.shadowRoot.activeElement,f.q('#tab-mine'));
   f.q('#tab-mine').dispatchEvent(new f.Event('keydown',{key:'Home'}));await tick();assert.equal(f.app.tab,'top');
 });
 await check('Native dialog close restores opener and clipboard denial offers selectable text',async()=>{
   const f=make();const opener=f.q('[data-action="add"]');opener.focus();opener.click();assert.equal(f.app.shadowRoot.activeElement,f.q('textarea'));
   f.app.closeModal();assert.equal(f.app.shadowRoot.activeElement,opener);
   await save(f,'A personal myth to copy without clipboard access.');f.app.closeModal();f.app.selectTab('mine');f.capture.clipboardBlocked=true;
   await f.app.copySuggestion(f.app.local.suggestions[0].id);assert(f.q('.copy-fallback'));assert.equal(f.q('.copy-fallback').value,f.app.local.suggestions[0].claim);
 });
 await check('OS reduced motion prevents motion and disables override',async()=>{
   const f=make();assert.equal(f.q('.widget').dataset.motion,'off');assert(f.q('[data-action="motion"]').disabled);
   f.advance(1000);await tick();await click(f,'[data-action="reveal"]');assert.equal(f.capture.animations.length,0);
 });
 await check('Manual pause persists and resumes only when reduced motion permits it',async()=>{
   const memory=new Map(),f=fixture({memory});assert.equal(f.q('.widget').dataset.motion,'on');
   await click(f,'[data-action="motion"]');assert.equal(f.q('.widget').dataset.motion,'off');
   const restored=fixture({memory});assert.equal(restored.q('.widget').dataset.motion,'off');
   await click(restored,'[data-action="motion"]');assert.equal(restored.q('.widget').dataset.motion,'on');
   restored.media.matches=true;restored.media.dispatchEvent(new restored.Event('change'));assert.equal(restored.q('.widget').dataset.motion,'off');
 });
 await check('Corrupt or malformed saved state cannot populate invalid votes or execute markup',async()=>{
   const memory=new Map([['digidr-urology-myth-deck:v1:qa','not JSON']]);assert(make({memory}).q('#tab-mine').hidden);
   memory.set('digidr-urology-myth-deck:v1:qa',JSON.stringify({votes:['blood_urine','blood_urine','bogus'],seen:[null,'retention','retention'],suggestions:[null,{id:'valid',claim:'<script>alert(1)</script> future myth.'},{id:2,claim:'bad'}]}));
   const f=make({memory});assert.equal(f.app.local.votes.length,1);assert.equal(f.app.local.seen.length,1);assert.equal(f.app.local.suggestions.length,1);
   f.app.selectTab('mine');assert.equal(f.qa('.saved-item script').length,0);
 });
 await check('Unavailable storage remains usable and never claims a server submission',async()=>{
   const f=make({storageBlocked:true});await click(f,'.vote');assert.equal(f.q('.vote-count').textContent,'1');assert(f.q('.toast').textContent.includes('this visit'));
   await save(f,'A saved myth in a browser that blocks local storage.');assert.equal(f.app.local.suggestions[0].delivery,'local');assert.equal(f.q('#modal-title').textContent,'Saved for this visit.');
 });
 await check('Invalid live state is rejected before switching from local mode',async()=>{
   const f=make();await assert.rejects(f.app.setTransport({state:async()=>({votes:{blood_urine:-1},voted:[]}),vote:async()=>{},submit:async()=>{}}));
   assert.equal(f.app._transport,null);assert(f.q('.preview-label').textContent.includes('this device'));
 });
 await check('Live vote and submission rejection preserve existing state without false success',async()=>{
   const f=make();await f.app.setTransport({state:async()=>({votes:{blood_urine:4},voted:[]}),vote:async()=>{throw Error('Service unavailable');},submit:async()=>{throw Error('Submission rejected');}});
   await click(f,'.vote');assert.equal(f.q('.vote-count').textContent,'4');assert.equal(f.app.remoteVoted.length,0);assert(f.q('.toast').textContent.includes('Service unavailable'));
   await save(f,'A myth that the server will reject for this fixture.');assert.equal(f.app.local.suggestions.length,0);assert(f.q('.form-error').textContent.includes('Submission rejected'));
   assert(!f.q('.myth-form [type="submit"]').disabled);
 });
 await check('Malformed submission acknowledgement cannot produce false submitted status',async()=>{
   const f=make();await f.app.setTransport({state:async()=>({votes:{},voted:[]}),vote:async()=>({votes:0,voted:false}),submit:async()=>({})});
   await save(f,'A saved myth receiving an invalid server acknowledgement.');
   assert.equal(f.app.local.suggestions.length,0);assert(f.q('.form-error'));assert(!f.q('.form-error').hidden);
   assert(!f.q('.myth-form [type="submit"]').disabled);
 });
 await check('Delayed live vote result updates only its own topic',async()=>{
   const f=make();let resolveVote;
   await f.app.setTransport({state:async()=>({votes:{blood_urine:3,testicular_pain:8},voted:[]}),vote:()=>new Promise(resolve=>{resolveVote=resolve;}),submit:async()=>({ticket:{id:'x'}})});
   const vote=f.app.vote(f.q('.vote'));await f.app.go(1);resolveVote({votes:4,voted:true});await vote;
   assert.equal(f.app.index,1);assert.equal(f.q('.vote-count').textContent,'8');assert.equal(f.app.remoteVotes.blood_urine,4);
 });
 const root=path.join(__dirname,'..');
 const report={scope:'Non-rendering deterministic DOM fixture executing unmodified src/widget.js with source data. Art and CSS are stubs; no browser, layout, pixels, device, or screen-reader verification.',source_sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'src/widget.js'))).digest('hex'),data_sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'src/myths.json'))).digest('hex'),passed:results.filter(r=>r.status==='pass').length,failed:results.filter(r=>r.status==='fail').length,checks:results};
 fs.writeFileSync(path.join(__dirname,'results.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report,null,2));
 if(report.failed)process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1;});
