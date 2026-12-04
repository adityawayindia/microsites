if(scope==='year'){
 await record('Missing and unusable practising year falls back to NA; dates retain their year',async()=>{
  const rows=[];
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const value of [undefined,null,'','   ',0,'not provided','invalid','{{practising_since}}','{{2014}}',2014,'2014-05-06','06/05/2014']){
   overrides={practising_since:value};await go();const stat=page.locator('[data-practising-since]');await stat.scrollIntoViewIfNeeded();await wait(80);
   const expected=[2014,'2014-05-06','06/05/2014'].includes(value)?'2014':'NA';const actual=await stat.textContent();assert.equal(actual,expected,JSON.stringify(value));rows.push({input:value===undefined?'[omitted]':value,actual});
   if(value===undefined)await capture(page,'missing-year',false);
  }return rows;
 });
 await record('Normal-motion counter preserves missing fallback and formatted date',async()=>{
  await page.emulateMedia({reducedMotion:'no-preference'});const rows=[];
  for(const [value,expected] of [[null,'NA'],[0,'NA'],['2014-05-06','2014']]){
   overrides={practising_since:value};await go();const stat=page.locator('[data-practising-since]');await stat.scrollIntoViewIfNeeded();await wait(1550);assert.equal(await stat.textContent(),expected);rows.push({input:value,actual:await stat.textContent()});
  }return rows;
 });
}
