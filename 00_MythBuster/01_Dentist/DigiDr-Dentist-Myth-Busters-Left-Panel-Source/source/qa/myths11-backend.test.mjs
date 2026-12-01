import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handleMythsApi } from '../src/myths11/server.js';

// Real SQLite exercises query syntax, uniqueness, transactions and access scoping.
// This adapter exists only in tests; the hosted Worker receives Sites' D1 binding.
const MYTHS=JSON.parse(readFileSync(new URL('../src/myths11/data.json',import.meta.url),'utf8'));
const SQL=readFileSync(new URL('../drizzle/0000_myths11_shared_state.sql',import.meta.url),'utf8');
const ORIGIN='https://myths.example.test';
function harness(extra={}){
  const sqlite=new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys=ON;');
  sqlite.exec(SQL);
  const prepare=sql=>{
    let args=[];
    return {
      bind(...values){args=values;return this;},
      async first(){return sqlite.prepare(sql).get(...args)||null;},
      async all(){return {success:true,results:sqlite.prepare(sql).all(...args)};},
      async run(){const result=sqlite.prepare(sql).run(...args);return {success:true,meta:{changes:result.changes}};},
    };
  };
  const DB={prepare,async batch(statements){sqlite.exec('BEGIN');try{const results=[];for(const statement of statements)results.push(await statement.run());sqlite.exec('COMMIT');return results;}catch(error){sqlite.exec('ROLLBACK');throw error;}}};
  const env={DB,...extra};
  function browser(userId=''){
    let cookie='';
    return {
      get cookie(){return cookie;},
      async call(path,options={}){
        const method=options.method||'GET',headers=new Headers(options.headers||{});
        if(cookie)headers.set('cookie',cookie);
        if(userId)headers.set('oai-authenticated-user-id',userId);
        if(method==='POST'){
          if(options.origin!==null)headers.set('origin',options.origin||ORIGIN);
          if(!headers.has('content-type'))headers.set('content-type','application/json');
        }
        const request=new Request(ORIGIN+path,{method,headers,...(method==='POST'?{body:options.raw??JSON.stringify(options.body??{})}:{})});
        const response=await handleMythsApi(request,env,{},MYTHS);
        if(!response)return {response,status:null,data:null};
        const setCookie=response.headers.get('set-cookie');
        if(setCookie)cookie=setCookie.split(';')[0];
        return {response,status:response.status,data:await response.json()};
      },
      async start(){return this.call('/api/state');},
      async post(path,body,options={}){return this.call(path,{method:'POST',body,...options});},
    };
  }
  return {sqlite,env,browser,close:()=>sqlite.close()};
}
const votePath=topic=>`/api/myths/${encodeURIComponent(topic)}/vote`;
const newSubmission=(browser,overrides={})=>browser.post('/api/submissions',{claim:'Does sugar-free always mean enamel-friendly?',context:'General education only.',wantsReply:true,consentPublic:true,...overrides});
const adminPath=(ticketId,action)=>`/api/admin/submissions/${ticketId}/${action}`;
const answer={verdict:'Depends',summary:'Sugar content and acidity are different properties.',analysis:'This is a controlled test fixture, not patient advice.',takeaway:'Discuss dental concerns with a qualified dentist.',sources:[{label:'Example authoritative source',url:'https://www.nidcr.nih.gov/health-info/tooth-decay'}]};

test('unconfigured storage is explicit; a non-API route is not intercepted',async()=>{
  const request=new Request(ORIGIN+'/api/health');
  const response=await handleMythsApi(request,{},null,MYTHS);
  assert.equal(response.status,503);
  assert.deepEqual((await response.json()).survey,{status:'not_fielded',verifiedResponses:0,target:1000});
  assert.equal(await handleMythsApi(new Request(ORIGIN+'/legacy/'),{},null,MYTHS),null);
});

test('new state starts with eleven genuine zero counts and a secure browser session',async t=>{
  const h=harness();t.after(h.close);
  const b=h.browser(),result=await b.start();
  assert.equal(result.status,200);
  assert.equal(result.data.mode,'live');
  assert.equal(MYTHS.length,11);
  assert.deepEqual(result.data.votes,Object.fromEntries(MYTHS.map(m=>[m.id,0])));
  assert.deepEqual(result.data.voted,[]);
  assert.deepEqual(result.data.communityCandidates,[]);
  assert.deepEqual(result.data.ownTickets,[]);
  assert.equal(result.data.admin.configured,false);
  assert.equal(result.data.survey.verifiedResponses,0);
  assert.match(result.response.headers.get('set-cookie'),/^__Host-digidr-myth-voter=[a-f0-9]{64}; Path=\/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax$/);
  assert.equal(result.response.headers.get('cache-control'),'no-store');
  const health=await b.call('/api/health');
  assert.equal(health.data.database,true);
});

test('votes are idempotent per browser, shared between browsers and reversible',async t=>{
  const h=harness();t.after(h.close);
  const a=h.browser(),b=h.browser();await a.start();await b.start();
  const path=votePath(MYTHS[0].id);
  const repeated=await Promise.all(Array.from({length:8},()=>a.post(path,{voted:true})));
  assert.ok(repeated.every(result=>result.status===200&&result.data.votes===1));
  assert.equal((await b.post(path,{voted:true})).data.votes,2);
  assert.equal((await a.post(path,{voted:false})).data.votes,1);
  assert.equal((await a.post(path,{voted:false})).data.votes,1);
  assert.deepEqual((await a.start()).data.voted,[]);
  assert.deepEqual((await b.start()).data.voted,[MYTHS[0].id]);
  const persisted=h.sqlite.prepare('SELECT voter_key FROM myth_votes').get();
  assert.match(persisted.voter_key,/^[a-f0-9]{64}$/);
  assert.ok(!b.cookie.includes(persisted.voter_key),'only a hash of the browser token is persisted');
});

test('a browser that does not retain cookies cannot silently accumulate anonymous votes',async t=>{
  const h=harness();t.after(h.close);
  const first=await h.browser().post(votePath(MYTHS[0].id),{voted:true});
  assert.equal(first.status,409);
  assert.equal(first.data.error.code,'cookies_required');
  const next=await h.browser().post(votePath(MYTHS[0].id),{voted:true});
  assert.equal(next.status,409);
  assert.equal(h.sqlite.prepare('SELECT COUNT(*) AS total FROM myth_votes').get().total,0);
});

test('mutations require same origin, typed input and a valid public topic',async t=>{
  const h=harness();t.after(h.close);
  const b=h.browser();await b.start();const path=votePath(MYTHS[0].id);
  assert.equal((await b.post(path,{voted:true},{origin:'https://another.example.test'})).status,403);
  assert.equal((await b.post(path,{voted:true},{origin:null})).status,403);
  assert.equal((await b.post(path,{voted:'true'})).status,400);
  assert.equal((await b.post('/api/myths/not-a-topic/vote',{voted:true})).status,404);
  assert.equal((await b.post('/api/myths/%ZZ/vote',{voted:true})).status,400);
  assert.equal((await b.post(path,{}, {raw:'{'})).status,400);
  assert.equal((await b.post(path,{}, {raw:'a'.repeat(14001)})).status,413);
  assert.equal((await b.post(path,{voted:true},{headers:{'content-type':'text/plain'}})).status,415);
  assert.equal(h.sqlite.prepare('SELECT COUNT(*) AS total FROM myth_votes').get().total,0);
});

test('submissions and follow-ups are private and scoped to their originating browser',async t=>{
  const h=harness();t.after(h.close);
  const owner=h.browser(),other=h.browser();await owner.start();await other.start();
  const created=await newSubmission(owner,{context:'This private context must never be shown in public candidates.'});
  assert.equal(created.status,201);
  const ticket=created.data.ticket;
  assert.equal(ticket.status,'received');
  assert.equal(ticket.publicTitle,undefined);
  assert.equal((await owner.start()).data.ownTickets.length,1);
  const foreign=await other.start();
  assert.deepEqual(foreign.data.ownTickets,[]);
  assert.deepEqual(foreign.data.communityCandidates,[]);
  assert.deepEqual((await other.call('/api/submissions')).data.tickets,[]);
  assert.equal((await other.post(`/api/submissions/${ticket.id}/messages`,{body:'Wrong browser'})).status,404);
  assert.equal((await other.post(votePath(ticket.id),{voted:true})).status,404);
  const message=await owner.post(`/api/submissions/${ticket.id}/messages`,{body:'Could you explain the general principle?'});
  assert.equal(message.status,201);
  assert.equal(message.data.ticket.messages[0].role,'user');
  assert.equal(message.data.ticket.messages[0].body,'Could you explain the general principle?');
  const noFollowup=await newSubmission(owner,{wantsReply:false});
  assert.equal((await owner.post(`/api/submissions/${noFollowup.data.ticket.id}/messages`,{body:'Hello'})).status,409);
});

test('admin endpoints fail closed until exact Site user IDs are configured',async t=>{
  const h=harness();t.after(h.close);
  const arbitrary=h.browser('not-an-admin');await arbitrary.start();
  let result=await arbitrary.call('/api/admin/queue');
  assert.equal(result.status,503);assert.equal(result.data.error.code,'admin_not_configured');
  h.env.ADMIN_USER_IDS='exact-site-admin-id';
  result=await arbitrary.call('/api/admin/queue');
  assert.equal(result.status,403);assert.equal(result.data.error.code,'admin_required');
  const configured=h.browser('exact-site-admin-id');await configured.start();
  assert.equal((await configured.call('/api/admin/queue')).status,200);
  assert.equal((await configured.call('/api/admin/queue?status=unknown')).status,400);
});

test('public candidates need consent and manual moderation; interest never publishes an answer',async t=>{
  const h=harness({ADMIN_USER_IDS:'moderator',REVIEW_THRESHOLD:'1'});t.after(h.close);
  const owner=h.browser(),moderator=h.browser('moderator'),publicBrowser=h.browser();
  await owner.start();await moderator.start();await publicBrowser.start();
  const noConsent=(await newSubmission(owner,{consentPublic:false})).data.ticket;
  assert.equal((await moderator.post(adminPath(noConsent.id,'candidate'),{title:'A general topic'})).status,409);
  const source=(await newSubmission(owner,{context:'PRIVATE-SENTINEL'})).data.ticket;
  const moderation=await moderator.post(adminPath(source.id,'candidate'),{title:'Are all sugar-free drinks enamel-friendly?'});
  assert.equal(moderation.status,200);
  assert.equal(moderation.data.ticket.publicTitle,'Are all sugar-free drinks enamel-friendly?');
  assert.equal(moderation.data.ticket.publishedAnswer,null);
  await publicBrowser.post(votePath(source.id),{voted:true});
  const state=(await publicBrowser.start()).data;
  assert.equal(state.communityCandidates.length,1);
  const candidate=state.communityCandidates[0];
  assert.equal(candidate.votes,1);
  assert.equal(candidate.reviewPriority,true);
  assert.equal(candidate.status,'candidate');
  assert.equal(candidate.answer,undefined);
  assert.ok(!JSON.stringify(state).includes('PRIVATE-SENTINEL'));
  assert.ok(!('owner_key' in candidate));
  const queue=(await moderator.call('/api/admin/queue?status=candidate')).data.tickets;
  assert.equal(queue.length,1);
  assert.equal(queue[0].reviewPriority,true);
  assert.equal(queue[0].context,'PRIVATE-SENTINEL');
});

test('only an assigned reviewer can publish a supported answer, regardless of popularity',async t=>{
  const h=harness({ADMIN_USER_IDS:'moderator,reviewer',REVIEWER_USER_IDS:'reviewer'});t.after(h.close);
  const owner=h.browser(),moderator=h.browser('moderator'),reviewer=h.browser('reviewer'),publicBrowser=h.browser();
  await owner.start();await moderator.start();await reviewer.start();await publicBrowser.start();
  const source=(await newSubmission(owner)).data.ticket;
  await moderator.post(adminPath(source.id,'candidate'),{title:'Does sugar-free mean acid-free?'});
  const publication={answer,reviewerName:'Assigned reviewer'};
  let result=await moderator.post(adminPath(source.id,'publish'),publication);
  assert.equal(result.status,403);assert.equal(result.data.error.code,'reviewer_required');
  result=await reviewer.post(adminPath(source.id,'publish'),{...publication,answer:{...answer,sources:[]}});
  assert.equal(result.status,400);assert.equal(result.data.error.code,'sources_required');
  result=await reviewer.post(adminPath(source.id,'publish'),{...publication,answer:{...answer,sources:[{label:'Invalid',url:'javascript:alert(1)'}]}});
  assert.equal(result.status,400);
  result=await reviewer.post(adminPath(source.id,'publish'),publication);
  assert.equal(result.status,200);
  assert.equal(result.data.ticket.status,'published');
  assert.deepEqual(result.data.ticket.publishedAnswer,answer);
  const published=(await publicBrowser.start()).data.communityCandidates[0];
  assert.equal(published.status,'published');
  assert.deepEqual(published.answer,answer);
  assert.equal(published.reviewerName,'Assigned reviewer');
  assert.ok(!Number.isNaN(Date.parse(published.reviewedAt)));
  assert.equal(h.sqlite.prepare("SELECT COUNT(*) AS total FROM myth_review_audit WHERE action='publish'").get().total,1);
  // Sources being in the response never turns the unreviewed static launch catalogue into reviewed content.
  assert.ok(MYTHS.every(m=>m.reviewStatus!=='clinician-approved'));
});

test('private replies, closing and rejecting update only the authorized thread',async t=>{
  const h=harness({ADMIN_USER_IDS:'moderator,reviewer',REVIEWER_USER_IDS:'reviewer'});t.after(h.close);
  const owner=h.browser(),moderator=h.browser('moderator'),reviewer=h.browser('reviewer');
  await owner.start();await moderator.start();await reviewer.start();
  const source=(await newSubmission(owner)).data.ticket;
  const reply=await reviewer.post(adminPath(source.id,'reply'),{body:'Test reviewer educational reply.'});
  assert.equal(reply.status,200);
  assert.equal((await owner.call('/api/submissions')).data.tickets[0].messages[0].role,'reviewer');
  const closed=await moderator.post(adminPath(source.id,'close'),{});
  assert.equal(closed.data.ticket.status,'closed');
  assert.equal((await owner.post(`/api/submissions/${source.id}/messages`,{body:'Cannot append'})).status,409);
  assert.equal((await moderator.post(adminPath(source.id,'reply'),{body:'Cannot append'})).status,409);
  const rejected=await moderator.post(adminPath(source.id,'reject'),{});
  assert.equal(rejected.data.ticket.status,'rejected');
  assert.deepEqual((await owner.start()).data.communityCandidates,[]);
});

test('submission and voting rate limits reject additional mutations without fabricating counts',async t=>{
  const h=harness();t.after(h.close);
  const b=h.browser();await b.start();
  for(let n=0;n<5;n++)assert.equal((await newSubmission(b)).status,201);
  const limited=await newSubmission(b);
  assert.equal(limited.status,429);
  assert.equal(limited.data.error.code,'rate_limit');
  assert.equal(h.sqlite.prepare('SELECT COUNT(*) AS total FROM myth_submissions').get().total,5);
  const path=votePath(MYTHS[0].id);
  for(let n=0;n<90;n++)assert.equal((await b.post(path,{voted:true})).status,200);
  assert.equal((await b.post(path,{voted:false})).status,429);
  assert.equal(h.sqlite.prepare('SELECT COUNT(*) AS total FROM myth_votes').get().total,1);
});

test('missing migrations report unavailable storage instead of inventing live data',async()=>{
  const sqlite=new DatabaseSync(':memory:');
  const DB={prepare(sql){return {async first(){return sqlite.prepare(sql).get();},async all(){return {results:sqlite.prepare(sql).all()};}};}};
  try{const response=await handleMythsApi(new Request(ORIGIN+'/api/state'),{DB},null,MYTHS);assert.equal(response.status,503);assert.equal((await response.json()).error.code,'database_not_ready');}finally{sqlite.close();}
});
