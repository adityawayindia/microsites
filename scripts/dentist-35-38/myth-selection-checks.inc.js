if(scope==='four-myths'){
 const expected=require('./myth-selections.json')[num];
 const catalogue=JSON.parse(fs.readFileSync(path.join(folder,'script/digidr-dentist-myths.js'),'utf8').match(/^const MYTHS=(\[.*\])\.filter/m)[1]);
 const selected=catalogue.filter(m=>expected.includes(m.id));
 await go();
 await record('Home invitation belongs to selected deck',async()=>{assert.equal(await page.locator('.myths-peek-question').textContent(),selected[0].question);return selected[0].id;});
 const dest=base+(param?'/qa-dentist-'+num+'/myth-busters':'/myth-busters.html');
 await page.emulateMedia({reducedMotion:'reduce'});await go(dest);const widget=page.locator('digidr-dentist-myths');
 await record('Exactly four myths, accurate counts and responsive layout',async()=>{
  assert.equal(await widget.locator('.rail button').count(),4);assert((await widget.locator('h1').innerText()).includes('4 dental myths'));assert.equal(await widget.locator('#tab-top .tab-count').textContent(),'4');assert((await widget.locator('[data-top-browse]').textContent()).includes('Show all 4'));assert((await page.locator('meta[name="description"]').getAttribute('content')).includes('Explore 4'));
  for(const width of [320,375,768,1440]){await page.setViewportSize({width,height:950});await wait(100);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));if([375,1440].includes(width))await capture(page,'four-myths-'+width,true);}
  await widget.locator('[data-top-browse]').click();assert.equal(await widget.locator('.myth-menu button').count(),4);await page.keyboard.press('Escape');return expected;
 });
 await record('All four answers, sources, voting, wraparound and saved state',async()=>{
  const observed=[];await page.evaluate(()=>{window.mythQA=[];document.addEventListener('digidr:reveal',e=>window.mythQA.push(e.detail.id));});
  for(let i=0;i<4;i++){
   assert((await widget.locator('.question').innerText()).includes(selected[i].question));await widget.locator('[data-action="reveal"]').click();await wait(150);
   assert((await widget.locator('.fact-title').innerText()).includes(selected[i].factTitle));const sources=await widget.locator('.answer-panel a[href^="https://"]').evaluateAll(a=>a.map(e=>e.href));assert(sources.length>0);observed.push({id:selected[i].id,sources});
   if(i===0){await widget.locator('[data-action="vote"]').click();assert.equal(await widget.locator('.vote').getAttribute('aria-pressed'),'true');}
   await widget.locator('.nav-control[data-action="next"]').click();await wait(150);
  }
  assert((await widget.locator('.question').innerText()).includes(selected[0].question));assert.deepEqual(await page.evaluate(()=>window.mythQA),expected);
  await page.reload();await widget.locator('.myth-card').waitFor();assert.equal(await widget.locator('.vote').getAttribute('aria-pressed'),'true');assert.equal(await widget.locator('.rail button').count(),4);
  await widget.locator('[data-action="add"]').first().click();await widget.locator('textarea').fill('What should I discuss at my next dental visit?');await widget.locator('.myth-form button[type="submit"]').click();await page.reload();await widget.locator('#tab-mine').click();assert((await widget.locator('#panel-mine').innerText()).includes('What should I discuss'));return observed;
 });
}
