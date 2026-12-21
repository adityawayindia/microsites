import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf('const workProgress='),html.indexOf('async function draftIntroduction('));

// Simulate a slow model and quick retries without making network requests.
function progressFixture(){
 const nodes={},timers=new Set(),dismissals=new Set();
 const $=id=>nodes[id]??={dataset:{},style:{},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}};
 let now=0;
 const progress=runInNewContext(source+';workProgress',{
  $,performance:{now:()=>now},
  setInterval:fn=>timers.add(fn)&&fn,clearInterval:fn=>timers.delete(fn),
  setTimeout:fn=>dismissals.add(fn)&&fn,clearTimeout:fn=>dismissals.delete(fn)
 });
 const tick=ms=>{now+=ms;timers.forEach(fn=>fn())};
 const width=()=>parseFloat($('workFill').style.width);
 return {progress,$,timers,dismissals,tick,width}
}

test('progress advances through stages, keeping 100% for completion',()=>{
 const {progress,$,timers,dismissals,tick,width}=progressFixture();
 progress.start('Reading',4,19,9);
 tick(3000);
 assert.ok(width()>4&&width()<19);
 progress.stage('Extracting',20,67,15);
 tick(61000);
 assert.equal($('workClock').textContent,'1:04');
 assert.ok(width()>20&&width()<67);
 progress.stage('Drafting',68,91,12);
 tick(350000);
 assert.ok(width()<=91);
 assert.equal(timers.size,1);
 assert.equal($('workTrack')['aria-valuenow'],undefined);
 progress.finish('Ready');
 assert.equal(width(),100);
 assert.equal(timers.size,0);
 assert.equal($('workTrack')['aria-valuenow'],'100');
 dismissals.forEach(fn=>fn());
 assert.equal($('workProgress').hidden,true)
});

test('errors stop the timer without showing success, and retry cancels pending dismissal',()=>{
 const {progress,$,timers,dismissals,tick,width}=progressFixture();
 progress.start('Drafting',5,96,12);
 tick(5200);
 progress.finish('Could not draft About',false);
 assert.equal(timers.size,0);
 assert.equal($('workProgress').dataset.state,'error');
 assert.ok(width()<100);
 assert.equal(dismissals.size,1);
 progress.start('Reading',4,19,9);
 assert.equal(dismissals.size,0);
 assert.equal($('workClock').textContent,'0:00');
 assert.equal($('workProgress').hidden,false);
 assert.equal(width(),4)
});
