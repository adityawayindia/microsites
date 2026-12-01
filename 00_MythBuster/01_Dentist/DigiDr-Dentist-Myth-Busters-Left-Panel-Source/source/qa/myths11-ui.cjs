// Focused source-level simulated DOM checks. No browser, server, network, or rendering.
// Reuses the project's limited static-dom fixture and runs the actual UI sources.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {fixture}=require('./static-dom.cjs');
const base=path.resolve(__dirname,'..'), src=path.join(base,'src','myths11');
const read=n=>fs.readFileSync(path.join(src,n),'utf8');
const myths=JSON.parse(read('data.json'));
const clone=v=>JSON.parse(JSON.stringify(v));
const emptyState=()=>({mode:'live',votes:Object.fromEntries(myths.map(m=>[m.id,0])),voted:[],communityCandidates:[],ownTickets:[],survey:{status:'not_fielded',verifiedResponses:0,target:1000},reviewThreshold:25,admin:{allowed:false,configured:false,reviewer:false}});
const tick=async()=>{for(let i=0;i<20;i++)await Promise.resolve();};
const q=(f,s)=>{const e=f.q(s);assert(e,'Missing '+s);return e;};
const click=(f,s)=>{const e=q(f,s);assert(!e.disabled,'Disabled '+s);e.click();return e;};
const input=(f,name,value)=>{const e=q(f,`[name="${name}"]`);if(typeof value==='boolean')e.checked=value;else e.value=value;return e;};
const submit=(f,selector)=>q(f,selector).dispatchEvent(new f.Event('submit'));
const fakeResponse=(data,ok=true)=>({ok,json:async()=>clone(data)});
function make({reducedMotion=false}={}){
  const prelude=`document.getElementById('digidr-smile-ten').innerHTML=${JSON.stringify(read('shell.html').replace('__MODE__','demo'))};window.parent=window;const Lab={};const MYTHS=${JSON.stringify(myths)};`;
  return fixture({reducedMotion,script:'(function(){'+prelude+read('art.js')+read('demo.js')+read('client.js')+'})();'});
}
// Install an asynchronous transport bridge before actual source initialization.
// It waits one microtask, giving make() time to assign the deterministic API stub.
function makeLive(server,options={}){
  const prelude=`document.getElementById('digidr-smile-ten').innerHTML=${JSON.stringify(read('shell.html').replace('__MODE__','live'))};window.parent=window;const Lab={};const MYTHS=${JSON.stringify(myths)};const fetch=async(...args)=>{await Promise.resolve();return window.testFetch(...args);};`;
  const f=fixture({...options,script:'(function(){'+prelude+read('art.js')+read('live.js')+read('client.js')+'})();'});
  f.win.testFetch=server;return f;
}
const results=[];
async function run(name,fn){try{await fn();results.push({name,status:'PASS'});}catch(error){results.push({name,status:'FAIL',error:error.message});}}

(async()=>{
  await run('All 11 cards reveal a sourced correction and return to the board',async()=>{
    const f=make();await tick();assert.equal(f.qa('.mm-card').length,11);
    for(const m of myths){click(f,`[data-action="read"][data-id="${m.id}"]`);assert(q(f,'.mm-answer').textContent.includes(m.answer));assert.equal(f.qa('.mm-sources a').length,m.sources.length);assert.equal(f.doc.activeElement,q(f,'[data-view-heading]'));click(f,'[data-action="home"]');}
    assert(q(f,'.mm-discovery').textContent.includes('11 of 11'));
  });
  await run('Demo upvote and undo update count, pressed state and accessible label',async()=>{
    const f=make();await tick();const s='[data-action="vote"][data-id="M01"]';
    assert.equal(q(f,'[data-count="M01"]').textContent,'0');click(f,s);await tick();assert.equal(q(f,'[data-count="M01"]').textContent,'1');assert.equal(q(f,s).getAttribute('aria-pressed'),'true');assert(q(f,s).getAttribute('aria-label').includes('1 upvotes'));
    click(f,s);await tick();assert.equal(q(f,'[data-count="M01"]').textContent,'0');assert.equal(q(f,s).getAttribute('aria-pressed'),'false');
    click(f,'[data-action="read"][data-id="M01"]');click(f,s);await tick();assert(q(f,s).textContent.includes('Upvoted'));click(f,s);await tick();assert(q(f,s).textContent.includes('Worth knowing'));
  });
  await run('Demo submission and private follow-up escape text and stay out of public cards',async()=>{
    const f=make();await tick();const claim='QA claim <img src=x onerror=alert(1)>',context='PRIVATE-QA <script>alert(2)</script> & "quoted"';
    click(f,'[data-action="submit"]');input(f,'claim',claim);input(f,'context',context);input(f,'consentPublic',true);submit(f,'[data-form="submit"]');await tick();
    assert.equal(q(f,'[data-inbox-count]').textContent,'1');assert(q(f,'.mm-ticket h3').textContent.includes(claim));assert(q(f,'.mm-private').textContent.includes(context));assert.equal(f.qa('script').length,0);assert.equal(f.qa('img').length,0);assert(q(f,'[data-toast]').textContent.includes('Not sent'));
    input(f,'body','FOLLOWUP-QA <svg onload=alert(3)>');submit(f,'[data-form="message"]');await tick();assert(q(f,'.mm-message').textContent.includes('<svg onload=alert(3)>'));assert.equal(f.qa('.mm-message svg').length,0);
    click(f,'[data-action="home"]');assert(!q(f,'[data-main]').textContent.includes('PRIVATE-QA'));assert(!q(f,'[data-main]').textContent.includes('QA claim'));assert.equal(f.qa('.mm-request').length,0);
  });
  await run('Live upvote uses server count, blocks duplicate in-flight votes and undoes',async()=>{
    const state=emptyState();let resolveVote,posts=0;const f=makeLive(async(url,opts)=>{if(url==='/api/state')return fakeResponse(state);posts++;return new Promise(resolve=>{resolveVote=()=>resolve(fakeResponse({id:'M01',voted:JSON.parse(opts.body).voted,votes:JSON.parse(opts.body).voted?8:7}));});});
    await tick();const s='[data-action="vote"][data-id="M01"]';click(f,s);await tick();assert(q(f,s).disabled);q(f,s).click();await tick();assert.equal(posts,1);resolveVote();await tick();assert.equal(q(f,'[data-count="M01"]').textContent,'8');assert(!q(f,s).disabled);click(f,s);await tick();resolveVote();await tick();assert.equal(q(f,'[data-count="M01"]').textContent,'7');assert.equal(q(f,s).getAttribute('aria-pressed'),'false');
  });
  await run('Failed vote leaves count unchanged and communicates failure without a success toast',async()=>{
    const f=makeLive(async url=>url==='/api/state'?fakeResponse(emptyState()):fakeResponse({error:{message:'QA service rejected vote'}},false));await tick();click(f,'[data-action="vote"][data-id="M01"]');await tick();assert.equal(q(f,'[data-count="M01"]').textContent,'0');assert.equal(q(f,'[data-action="vote"][data-id="M01"]').getAttribute('aria-pressed'),'false');assert(q(f,'[data-toast]').textContent.includes('QA service rejected vote'));
  });
  await run('Failed submit retains draft and never shows a saved question or increments inbox',async()=>{
    const f=makeLive(async url=>url==='/api/state'?fakeResponse(emptyState()):fakeResponse({error:{message:'QA service unavailable'}},false));await tick();click(f,'[data-action="submit"]');input(f,'claim','Can a dental cleaning change sensitivity?');input(f,'context','PRIVATE UNSAVED DRAFT');submit(f,'[data-form="submit"]');await tick();assert.equal(q(f,'[name="context"]').value,'PRIVATE UNSAVED DRAFT');assert(q(f,'[data-form-error]').textContent.includes('QA service unavailable'));assert.equal(q(f,'[data-inbox-count]').textContent,'0');assert.equal(f.qa('.mm-ticket').length,0);assert(!q(f,'[data-toast]').textContent.includes('Question saved'));assert(!q(f,'button[type="submit"]').disabled);
  });
  await run('Failed follow-up preserves private draft and does not append or claim success',async()=>{
    const state=emptyState();state.ownTickets=[{id:'qa-ticket',claim:'QA saved question',context:'QA private context',status:'received',consentPublic:false,wantsReply:true,messages:[]}];
    const f=makeLive(async url=>url==='/api/state'?fakeResponse(state):fakeResponse({error:{message:'QA follow-up failed'}},false));await tick();click(f,'[data-action="inbox"]');input(f,'body','QA UNSAVED FOLLOWUP <script>');submit(f,'[data-form="message"]');await tick();assert.equal(q(f,'[name="body"]').value,'QA UNSAVED FOLLOWUP <script>');assert.equal(f.qa('.mm-message').length,0);assert(q(f,'[data-form-error]').textContent.includes('QA follow-up failed'));assert(!q(f,'[data-toast]').textContent.includes('Private follow-up saved'));
  });
  await run('Connection failure keeps evidence readable, disables votes and supports reconnect',async()=>{
    let offline=true;const f=makeLive(async()=>{if(offline)throw Error('QA offline');return fakeResponse(emptyState());});await tick();assert(q(f,'[data-action="vote"][data-id="M01"]').disabled);assert(q(f,'.mm-error').textContent.includes('Connection unavailable'));click(f,'[data-action="read"][data-id="M01"]');assert(q(f,'.mm-answer'));click(f,'[data-action="home"]');offline=false;click(f,'[data-action="retry"]');await tick();assert(!q(f,'[data-action="vote"][data-id="M01"]').disabled);assert.equal(f.qa('.mm-error').length,0);
  });
  await run('Initial connection completion preserves a draft entered while connecting',async()=>{
    let resolveState;const f=makeLive(()=>new Promise(resolve=>{resolveState=resolve;}));await tick();click(f,'[data-action="submit"]');input(f,'claim','Does whitening affect my existing crowns?');input(f,'context','QA CONNECTING DRAFT');resolveState(fakeResponse(emptyState()));await tick();assert.equal(q(f,'[name="claim"]').value,'Does whitening affect my existing crowns?');assert.equal(q(f,'[name="context"]').value,'QA CONNECTING DRAFT');
  });
  await run('Inbox refresh preserves drafts, role labels are correct and closed/no-reply conversations cannot send',async()=>{
    const state=emptyState();state.admin={allowed:true,configured:true,reviewer:true};
    const ticket=(id,status,wantsReply)=>({id,claim:'QA question '+id,context:'QA context',status,wantsReply,consentPublic:true,messages:[]});
    state.ownTickets=[ticket('qa-open','received',true),ticket('qa-closed','closed',true),ticket('qa-rejected','rejected',true),ticket('qa-no-reply','received',false),ticket('qa-candidate','candidate',false)];
    state.ownTickets[0].messages=[{role:'user',body:'QA user'},{role:'team',body:'QA team'},{role:'reviewer',body:'QA dentist'}];
    const f=makeLive(async url=>url==='/api/admin/queue'?fakeResponse({tickets:state.ownTickets}):fakeResponse(state));await tick();click(f,'[data-action="inbox"]');
    assert.equal(f.qa('[data-form="message"]').length,1);assert(q(f,'[data-form="message"][data-id="qa-open"]'));assert.deepEqual(f.qa('.mm-message strong').map(e=>e.textContent),['You','Review team','Reviewing dentist']);assert(q(f,'.mm-page-intro').textContent.includes('stored by the service'));assert(q(f,'.mm-page-intro').textContent.includes('not the stored conversation'));
    input(f,'body','QA REFRESH DRAFT');q(f,'[name="body"]').focus();click(f,'[data-action="refresh"]');await tick();assert.equal(q(f,'[name="body"]').value,'QA REFRESH DRAFT');
    click(f,'[data-action="admin"]');await tick();assert.equal(f.qa('[data-form="admin-reply"]').length,1);assert(q(f,'[data-form="admin-reply"][data-id="qa-open"]'));assert.equal(q(f,'[name="analysis"]').getAttribute('maxlength'),'2400');assert.equal(q(f,'[name="takeaway"]').getAttribute('maxlength'),'500');
  });
  await run('Unanswered community requests are voted as topics rather than approved explanations',async()=>{
    const state=emptyState();state.communityCandidates=[{id:'qa-topic',title:'QA topic awaiting review',status:'candidate',votes:0,reviewPriority:false}];
    const f=makeLive(async url=>url==='/api/state'?fakeResponse(state):fakeResponse({id:'qa-topic',voted:true,votes:1}));await tick();const s='[data-action="vote"][data-id="qa-topic"]';assert(q(f,s).getAttribute('aria-label').includes('this topic'));click(f,s);await tick();assert(q(f,s).getAttribute('aria-label').includes('this topic'));assert(q(f,'[data-toast]').textContent.includes('want this topic explained'));
  });
  await run('Shared discoveries retain the correction, sources and pending review status',async()=>{
    const f=make();await tick();click(f,'[data-action="read"][data-id="M01"]');assert(q(f,'.mm-takeaway strong').textContent.includes('A useful next step'));click(f,'[data-action="share"][data-id="M01"]');await tick();assert(f.capture.copied.includes(myths[0].answer));assert(f.capture.copied.includes(myths[0].sources[0].url));assert(f.capture.copied.includes('Review status: '+myths[0].reviewStatus));
  });
  await run('Loading and genuine zero counts remain unranked and never claim established popularity',async()=>{
    let resolveState;const f=makeLive(()=>new Promise(resolve=>{resolveState=resolve;}));await tick();
    assert.equal(f.qa('[data-rank-id]').length,11);
    for(const rank of f.qa('[data-rank-id]')){assert.equal(rank.textContent,'—');assert.equal(rank.dataset.rankState,'loading');}
    assert(f.qa('[data-count]').every(el=>el.textContent==='—'));
    resolveState(fakeResponse(emptyState()));await tick();
    for(const rank of f.qa('[data-rank-id]')){assert.equal(rank.textContent,'—');assert.equal(rank.dataset.rankState,'unranked');}
    assert(f.qa('[data-count]').every(el=>el.textContent==='0'));
    assert(q(f,'[data-ranking-note]').textContent.includes('first real votes'));
    assert(!q(f,'[data-main]').textContent.toLowerCase().includes('11 most popular'));
  });
  await run('Vote ranks share ties, skip the next occupied positions and exclude unvoted topics',async()=>{
    const state=emptyState();Object.assign(state.votes,{M01:5,M02:9,M03:9,M04:3});
    state.communityCandidates=[{id:'qa-community',title:'QA community topic',status:'candidate',votes:100,reviewPriority:true}];
    const f=makeLive(async()=>fakeResponse(state));await tick();
    assert.deepEqual(f.qa('[data-myth-id]').map(el=>el.dataset.mythId),myths.map(m=>m.id));
    for(const [id,rank] of Object.entries({M01:'#3',M02:'#1',M03:'#1',M04:'#4'}))assert.equal(q(f,`[data-rank-id="${id}"]`).textContent,rank);
    assert.equal(q(f,'[data-rank-id="M05"]').dataset.rankState,'unranked');
    assert(q(f,'[data-ranking-note]').textContent.includes('editorial selection'));
    click(f,'[data-action="sort"][data-sort="votes"]');
    assert.deepEqual(f.qa('[data-myth-id]').map(el=>el.dataset.mythId),['M02','M03','M01','M04',...myths.slice(4).map(m=>m.id)]);
    assert(q(f,'[data-ranking-note]').textContent.includes('Equal counts share a rank'));
    assert.equal(q(f,'[data-action="sort"][data-sort="votes"]').getAttribute('aria-pressed'),'true');
  });
  await run('Saved votes and undo reorder the voted list while preserving card/button identity and focus',async()=>{
    const state=emptyState();Object.assign(state.votes,{M01:8,M02:9,M03:9});
    const f=makeLive(async(url,opts)=>url==='/api/state'?fakeResponse(state):fakeResponse({id:'M01',voted:JSON.parse(opts.body).voted,votes:JSON.parse(opts.body).voted?9:8}));await tick();
    click(f,'[data-action="sort"][data-sort="votes"]');
    const button=q(f,'[data-action="vote"][data-id="M01"]'),card=q(f,'[data-myth-id="M01"]');button.focus();button.click();await tick();
    assert.equal(q(f,'[data-action="vote"][data-id="M01"]'),button);assert.equal(q(f,'[data-myth-id="M01"]'),card);assert.equal(f.doc.activeElement,button);
    assert.deepEqual(f.qa('[data-myth-id]').slice(0,3).map(el=>el.dataset.mythId),['M01','M02','M03']);
    assert.equal(q(f,'[data-rank-id="M01"]').textContent,'#1');assert.equal(q(f,'[data-rank-id="M02"]').textContent,'#1');
    assert.equal(f.qa('[data-myth-id]').length,11);button.click();await tick();
    assert.deepEqual(f.qa('[data-myth-id]').slice(0,3).map(el=>el.dataset.mythId),['M02','M03','M01']);
    assert.equal(q(f,'[data-rank-id="M01"]').textContent,'#3');assert.equal(q(f,'[data-count="M01"]').textContent,'8');assert.equal(f.doc.activeElement,button);
    assert.equal(q(f,'[data-myth-id="M01"]'),card);assert.equal(f.qa('[data-myth-id]').length,11);
  });
  await run('Featured order stays editorial after a vote and demo ranking remains explicitly local',async()=>{
    const f=make();await tick();const ids=()=>f.qa('[data-myth-id]').map(el=>el.dataset.mythId);
    assert(q(f,'[data-ranking-note]').textContent.includes('Preview votes only'));
    assert(f.qa('.mm-rank-caption').every(el=>el.textContent==='Preview rank'));
    click(f,'[data-action="vote"][data-id="M11"]');await tick();
    assert.deepEqual(ids(),myths.map(m=>m.id));assert.equal(q(f,'[data-rank-id="M11"]').textContent,'#1');
    assert.equal(q(f,'[data-rank-id="M01"]').textContent,'—');
    click(f,'[data-action="sort"][data-sort="votes"]');assert.equal(ids()[0],'M11');
    click(f,'[data-action="vote"][data-id="M11"]');await tick();assert.equal(q(f,'[data-rank-id="M11"]').dataset.rankState,'unranked');assert.deepEqual(ids(),myths.map(m=>m.id));
  });
  await run('Motion pauses, stays paused after navigation and resumes only in visible content',async()=>{
    const f=make();await tick();const current=()=>f.capture.animations.filter(a=>!a.cancelled&&a.options.iterations===Infinity);
    assert(current().length>0);assert(current().every(a=>a.playState==='running'));
    const bubbles=current().filter(a=>a.el.dataset.slMotion==='bubble');assert(bubbles.length>0);
    for(const bubble of bubbles){const ys=Array.from(bubble.keyframes,k=>Number(k.transform.match(/translateY\((-?[\d.]+)px\)/)[1]));assert(ys.every((y,i)=>i===0||y<ys[i-1]));assert.equal(bubble.keyframes[0].opacity,0);assert.equal(bubble.keyframes.at(-1).opacity,0);}
    click(f,'[data-action="motion"]');assert(current().every(a=>a.playState==='paused'));assert.equal(q(f,'[data-action="motion"]').getAttribute('aria-pressed'),'true');
    click(f,'[data-action="read"][data-id="M06"]');assert(current().length>0);assert(current().every(a=>a.playState==='paused'));
    click(f,'[data-action="motion"]');assert(current().every(a=>a.playState==='running'));
    f.doc.hidden=true;f.doc.dispatchEvent(new f.Event('visibilitychange'));assert(current().every(a=>a.playState==='paused'));
    f.doc.hidden=false;f.doc.dispatchEvent(new f.Event('visibilitychange'));assert(current().every(a=>a.playState==='running'));
    const target=q(f,'#digidr-dental-myths'),observer=f.capture.intersectionObservers[0];observer.emit([{target,isIntersecting:false}]);assert(current().every(a=>a.playState==='paused'));
    observer.emit([{target,isIntersecting:true}]);assert(current().every(a=>a.playState==='running'));
  });
  await run('Reduced-motion preference starts paused and suppresses the upvote particle burst',async()=>{
    const f=make({reducedMotion:true});await tick();const current=f.capture.animations.filter(a=>!a.cancelled);
    assert(current.length>0);assert(current.every(a=>a.playState==='paused'));
    assert.equal(q(f,'[data-action="motion"]').textContent,'Play motion');
    const count=f.capture.animations.length;click(f,'[data-action="vote"][data-id="M01"]');await tick();assert.equal(f.capture.animations.length,count);assert.equal(q(f,'[data-count="M01"]').textContent,'1');
  });
  const report={status:results.some(r=>r.status==='FAIL')?'FAIL':'PASS',method:'Deterministic simulated DOM/event checks using qa/static-dom.cjs and actual src/myths11 sources. API responses are explicitly test fixtures. No browser, local server, network, CSS rendering, pixel or device testing.',checks:results};
  fs.writeFileSync(path.join(__dirname,'myths11-ui-results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
