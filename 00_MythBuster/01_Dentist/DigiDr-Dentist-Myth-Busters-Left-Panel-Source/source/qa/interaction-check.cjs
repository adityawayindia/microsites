// Focused deterministic DOM/event checks. This does not render CSS, video or pixels.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {fixture}=require('./static-dom.cjs');
const base=path.resolve(__dirname,'..');
const sourceNames=['core.js','art.js','demo-video-data.js','modules/e01.js','modules/e02-e05.js','modules/e06-e10.js'];
const expected='(function(){\n"use strict";\n'+sourceNames.map(n=>fs.readFileSync(path.join(base,'src',n),'utf8')).join('\n')+'\nLab.mount(document.getElementById("digidr-smile-ten"));\n})();\n';
const runtimePath=path.join(base,'dist','runtime.js');
const bundleExists=fs.existsSync(runtimePath);
const script=bundleExists?fs.readFileSync(runtimePath,'utf8'):expected;
const results=[];
const make=options=>fixture({...options,script});
const click=(f,s)=>{const e=f.q(s);assert(e,'Missing '+s);assert(!e.disabled,'Disabled '+s);e.click();return e;};
const change=(f,s,value,type='change')=>{const e=f.q(s);assert(e,'Missing '+s);if(typeof value==='boolean')e.checked=value;else e.value=String(value);e.dispatchEvent(new f.Event(type));return e;};
const tick=async()=>{for(let i=0;i<5;i++)await Promise.resolve();};
const run=async(name,fn)=>{try{await fn();results.push({name,status:'PASS'});}catch(e){results.push({name,status:'FAIL',error:e.message});}};
const playing=f=>f.capture.animations.filter(a=>a.options.iterations===Infinity&&!a.cancelled);

(async()=>{
  const f=make();
  await run('Production runtime is byte-identical to the current ordered source bundle',()=>{
    assert(bundleExists,'Run python3 build.py before the production bundle check.');
    assert.equal(script,expected,'Production runtime differs from source: rebuild before delivery.');
  });
  await run('All ten launch from gallery and return through the visible control',()=>{
    assert.equal(f.api.modules.size,10);assert.equal(f.qa('[data-sl-open]').length,10);
    for(let i=1;i<=10;i++){const id='E'+String(i).padStart(2,'0');click(f,`[data-sl-open="${id}"]`);assert.equal(f.api.active(),id);assert(f.q('[data-sl-activity]'));click(f,'[data-sl-home]');assert.equal(f.api.active(),null);assert.equal(f.qa('[data-sl-open]').length,10);}
  });
  await run('E01 correct/wrong guesses, immediate next and restart',()=>{
    f.api.open('E01');click(f,'[data-e01-start]');
    for(const value of ['false','false','true']){assert.equal(f.qa('[data-e01-answer]').length,2);click(f,`[data-e01-answer="${value}"]`);assert(!f.q('[data-e01-next]').disabled);click(f,'[data-e01-next]');}
    assert(f.api.completed.has('E01'));assert.equal(f.qa('.sl-e01-tips li').length,3);click(f,'[data-e01-start]');assert.equal(f.qa('[data-e01-answer]').length,2);
  });
  await run('E02 answer gating, reflection backtracking and three tailored tips',()=>{
    f.api.open('E02');assert(f.q('[data-habit-next]').disabled);click(f,'[data-habit-choice="once"]');click(f,'[data-habit-next]');click(f,'[data-habit-choice="rinse"]');click(f,'[data-habit-back]');assert.equal(f.q('[data-habit-choice="once"]').getAttribute('aria-pressed'),'true');click(f,'[data-habit-next]');click(f,'[data-habit-next]');click(f,'[data-habit-choice="help"]');click(f,'[data-habit-next]');assert(f.api.completed.has('E02'));assert.equal(f.qa('.sa-tip').length,3);assert(f.q('[data-sl-activity]').textContent.includes('Build a second brushing moment'));click(f,'[data-habit-restart]');assert(f.q('[data-habit-next]').disabled);
  });
  await run('E03 all four tooth parts update content, highlight and completion',()=>{
    f.api.open('E03');for(const part of ['enamel','dentin','pulp','gums']){click(f,`[data-part="${part}"]`);assert.equal(f.q(`[data-part="${part}"]`).getAttribute('aria-pressed'),'true');assert(f.q('.sa-active'));}assert(f.api.completed.has('E03'));assert.equal(f.qa('.sa-part-visited').length,4);
  });
  await run('E04 both story branches stay navigable and finish',()=>{
    for(const choice of [0,1]){f.api.open('E04');for(let i=0;i<3;i++){click(f,`[data-story-choice="${choice}"]`);assert(f.q('[data-story-next]'));click(f,'[data-story-next]');}assert(f.q('[data-story-restart]'));}assert(f.api.completed.has('E04'));
  });
  await run('E05 checklist selection, safe note, copy success/fallback, print and export',async()=>{
    f.api.open('E05');assert(f.q('[data-build-list]').disabled);change(f,'[data-question-check="found"]',true);click(f,'[data-question-group="treatment"]');change(f,'[data-question-check="options"]',true);change(f,'[data-visit-note]','Could you explain <script> and alternatives?','input');click(f,'[data-build-list]');assert(f.api.completed.has('E05'));assert.equal(f.qa('.sa-paper ol li').length,2);assert.equal(f.qa('script').length,0);click(f,'[data-copy-list]');await tick();assert(f.capture.copied.includes('What other options'));f.capture.clipboardBlocked=true;click(f,'[data-copy-list]');await tick();assert.equal(f.q('#sa-copy-fallback').hidden,false);assert(f.q('#sa-copy-fallback').value.includes('<script>'));click(f,'[data-print-list]');assert(f.capture.didPrint);assert(f.capture.printed.includes('&lt;script&gt;'));click(f,'[data-download-list]');f.advance(1100);assert(f.capture.revoked.length);f.capture.clipboardBlocked=false;
  });
  await run('E06 all journey stops and finish control',()=>{
    f.api.open('E06');click(f,'[data-stop="2"]');click(f,'[data-finish]');assert.equal(f.q('[data-stop="1"]').getAttribute('aria-pressed'),'true');click(f,'[data-next]');click(f,'[data-finish]');assert(f.api.completed.has('E06'));
  });
  await run('E07 slider and keyboard-equivalent stage controls; repair only before cavity',()=>{
    f.api.open('E07');change(f,'[data-decay-slider]',1,'input');assert.equal(f.q('[data-stage-number]').textContent,'2');click(f,'[data-decay-stage="2"]');assert.equal(f.q('[data-repair]').hidden,false);click(f,'[data-repair]');assert(f.q('[data-decay-title]').textContent.includes('Early repair'));click(f,'[data-decay-stage="3"]');assert.equal(f.q('[data-repair]').hidden,true);assert(f.q('[data-decay-copy]').textContent.includes('established hole'));assert(f.api.completed.has('E07'));
  });
  await run('E08 seven prompts, optional saved state, undo and reset',()=>{
    f.api.open('E08');click(f,'[data-mission="learn"]');change(f,'[data-remember]',true);for(let day=0;day<7;day++){click(f,`[data-day="${day}"]`);click(f,'[data-mark]');}assert(f.api.completed.has('E08'));let saved=f.api.storage.get('smile-mission-v1');assert.equal(saved.marks.learn.length,7);f.api.home();f.api.open('E08');assert(f.q('[data-mark]').disabled);click(f,'[data-unmark]');assert.equal(f.api.storage.get('smile-mission-v1').marks.learn.length,6);click(f,'[data-reset-mission]');assert.equal(f.api.storage.get('smile-mission-v1').marks.learn.length,0);change(f,'[data-remember]',false);assert.equal(f.api.storage.get('smile-mission-v1'),null);
  });
  await run('E08 progress stays for this visit without device-saving opt-in',()=>{
    const s=make();s.api.open('E08');click(s,'[data-mission="routine"]');click(s,'[data-mark]');s.api.home();s.api.open('E08');assert(s.q('[data-day]'),'Mission should survive returning to the gallery in this visit');assert(s.q('[data-mark]').disabled,'Current day should remain marked');s.api.destroy();
  });
  await run('E09 actual media/captions, checkpoint answer, continue, finish, transcript fallback',async()=>{
    f.api.open('E09');const video=f.q('[data-lesson-video]');assert(video?.getAttribute('src').startsWith('data:video/mp4;base64,'));assert(f.q('track').getAttribute('src').startsWith('data:text/vtt'));click(f,'[data-play-video]');await tick();assert.equal(video.paused,false);video.currentTime=6;video.dispatchEvent(new f.Event('timeupdate'));assert.equal(video.paused,true);assert.equal(f.q('[data-video-question]').hidden,false);click(f,'[data-video-answer="rinse"]');assert(f.q('[data-video-feedback]').textContent.includes('Spit'));click(f,'[data-continue-video]');await tick();assert.equal(video.paused,false);video.currentTime=18;video.dispatchEvent(new f.Event('ended'));assert(f.api.completed.has('E09'));f.api.home();assert.equal(video.paused,true);f.api.open('E09');f.capture.mediaBlocked=true;click(f,'[data-play-video]');await tick();assert.equal(f.q('[data-transcript]').open,true);click(f,'[data-transcript-done]');assert(f.api.completed.has('E09'));f.capture.mediaBlocked=false;
  });
  await run('E10 wrong order, undo, reveal, retry and correct order',()=>{
    f.api.open('E10');assert(f.q('[data-check-order]').disabled);click(f,'[data-pick="3"]');click(f,'[data-undo]');assert.equal(f.q('[data-order-count]').textContent,'0 of 4 steps placed');for(const id of [2,0,3,1])click(f,`[data-pick="${id}"]`);click(f,'[data-check-order]');click(f,'[data-show-order]');assert.equal(f.qa('.sb-reviewed-order li').length,4);click(f,'[data-again]');for(const id of [0,1,2,3])click(f,`[data-pick="${id}"]`);click(f,'[data-check-order]');assert(f.api.completed.has('E10'));assert(f.q('[data-sl-activity]').textContent.includes('Your routine is in order'));
  });
  await run('Collection reaches ten explored and never awards duplicates',()=>{
    assert.equal(f.api.completed.size,10);f.api.home();assert.equal(f.qa('.sl-card-done').length,10);assert.equal(f.q('[data-sl-count]').textContent,'10');
  });
  await run('Manual pause, hidden/offscreen state, reduced motion and teardown clean up effects',async()=>{
    const m=make();assert(playing(m).length>0);click(m,'[data-sl-motion-toggle]');assert.equal(playing(m).length,0);m.doc.hidden=true;m.doc.dispatchEvent(new m.Event('visibilitychange'));m.doc.hidden=false;m.doc.dispatchEvent(new m.Event('visibilitychange'));assert.equal(playing(m).length,0);click(m,'[data-sl-motion-toggle]');assert(playing(m).length>0);m.doc.hidden=true;m.doc.dispatchEvent(new m.Event('visibilitychange'));assert.equal(playing(m).length,0);m.doc.hidden=false;m.doc.dispatchEvent(new m.Event('visibilitychange'));assert(playing(m).length>0);const observer=m.capture.intersectionObservers[0];observer.emit([{target:m.app,isIntersecting:false}]);assert.equal(playing(m).length,0);observer.emit([{target:m.app,isIntersecting:true}]);assert(playing(m).length>0);m.app.hidden=true;assert.equal(playing(m).length,0);m.app.hidden=false;assert(playing(m).length>0);m.media.matches=true;m.media.dispatchEvent(new m.Event('change'));assert.equal(playing(m).length,0);assert(m.q('[data-sl-motion-toggle]').disabled);m.media.matches=false;m.media.dispatchEvent(new m.Event('change'));assert(playing(m).length>0);m.api.destroy();assert.equal(playing(m).length,0);m.doc.dispatchEvent(new m.Event('visibilitychange'));assert.equal(playing(m).length,0);await tick();
  });
  await run('Reduced motion at startup and unavailable storage keep primary flows usable',()=>{
    const r=make({reducedMotion:true,storageBlocked:true});assert.equal(playing(r).length,0);assert(r.q('[data-sl-motion-toggle]').disabled);r.api.open('E01');click(r,'[data-e01-start]');click(r,'[data-e01-answer="true"]');assert(!r.q('[data-e01-next]').disabled);r.api.open('E08');click(r,'[data-mission="learn"]');change(r,'[data-remember]',true);assert(r.q('[data-save-state]').textContent.includes('unavailable'));r.api.destroy();
  });
  await run('Source responsiveness hooks and no positive tabindex',()=>{
    const css=['core.css','art.css','modules/e01.css','modules/e02-e05.css','modules/e06-e10.css'].map(n=>fs.readFileSync(path.join(base,'src',n),'utf8')).join('\n');assert(css.includes('container-name:smile-ten'));for(const match of css.matchAll(/@container\s+([\w-]+)/g))assert.equal(match[1],'smile-ten');assert(css.includes('max-width:370px'));assert(css.includes('prefers-reduced-motion'));assert(!script.includes('tabindex="1"'));
  });
  f.api.destroy();
  const report={status:results.some(r=>r.status==='FAIL')?'FAIL':'PASS',method:'Deterministic simulated DOM, events and media stubs plus source inspection. No browser rendering, real-device testing, media playback validation or performance benchmark.',testedAgainst:bundleExists?'Exact dist/runtime.js. Byte parity with current ordered src modules is checked before the focused interaction suite.':'Source fallback only: production runtime is absent; build is required.',portablePaths:'All source, fixture and bundle paths are resolved from __dirname; no workstation-specific absolute paths.',checks:results};
  const luminance=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
  report.paletteContrast=[['#111E35','#FFFFFF'],['#59677F','#F5F8FF'],['#59677F','#FFF6D5'],['#FFFFFF','#2458F6'],['#2458F6','#EDF2FF']].map(([text,surface])=>{const a=luminance(text),b=luminance(surface);return{text,surface,ratio:Number(((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2))};});
  report.paletteContrastLimit='Calculated from declared palette pairs only; not a rendered computed-style audit.';
  fs.writeFileSync(path.join(__dirname,'validation-results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(report.status==='FAIL')process.exitCode=1;
})();
