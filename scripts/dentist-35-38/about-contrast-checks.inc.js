if(scope==='about-contrast'){
 const fixture='<p><strong>Dr. Sample Dentist</strong> discusses your questions and dental history during the consultation.</p>'+
  'Direct text outside a paragraph must remain readable. '+
  '<div>Your visit is a chance to discuss your concerns, relevant records and next steps. '.repeat(1)+
  '<div>Nested biography text has the same contrast as the introduction. <em>Emphasized information remains visible.</em></div></div>'+
  '<p><span style="color:#222;background-color:#fff">Publisher-formatted text uses the panel colours.</span> <strong>Important details</strong> remain readable.</p>'+
  '<ul><li>Bring relevant records.</li><li><span>Prepare the questions you wish to discuss.</span></li></ul>'+
  '<p><a href="#contact-us" style="color:#202e49"><span>Contact the practice</span></a> for appointment information.</p>'+
  '<div>'+('The final biography paragraphs must stay readable after expanding Read More. '.repeat(8))+'</div>';
 async function populate(){await page.locator('.about-content .read-more-content').evaluate((e,html)=>{e.innerHTML=html;window.DigiDrReadMore.init(e.closest('.read-more-wrap'));},fixture);}
 async function measure(){return page.locator('.about-content').evaluate(panel=>{
  const rgb=v=>v.match(/[\d.]+/g).slice(0,3).map(Number),lum=v=>rgb(v).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
  const rows=[],walker=document.createTreeWalker(panel,NodeFilter.SHOW_TEXT);let node;
  while(node=walker.nextNode()){if(!node.textContent.trim())continue;const e=node.parentElement;if(!e.getClientRects().length)continue;let ancestor=e,bg;while(ancestor){const c=getComputedStyle(ancestor).backgroundColor;if(!c.includes('rgba')&&c!=='transparent'){bg=c;break;}ancestor=ancestor.parentElement;}if(!bg)throw Error('No opaque background for '+e.tagName);const fg=getComputedStyle(e).color,a=lum(fg),b=lum(bg);rows.push({tag:e.tagName,text:node.textContent.trim().slice(0,70),foreground:fg,background:bg,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)});}
  return rows;
 });}
 await record('Original stylesheet reproduces mixed contrast with nested biography content',async()=>{
  const oldCSS=require('child_process').execFileSync('git',['show','af40845a:'+path.relative(process.cwd(),path.join(folder,'styles/style.css')).replaceAll('\\','/')],{encoding:'utf8'});
  await context.route('**/styles/style.css*',route=>route.fulfill({contentType:'text/css',body:oldCSS}));await go();await populate();await page.locator('.about-content .read-more-btn').click();const rows=await measure();assert(rows.some(r=>r.ratio<4.5));await context.unroute('**/styles/style.css*');return rows.filter(r=>r.ratio<4.5);
 });
 await record('All biography text has AA contrast across wrappers, expansion and link states',async()=>{
  await go();await populate();await page.emulateMedia({reducedMotion:'reduce'});const evidence=[];
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:950});await wait(220);
   for(const expanded of [false,true]){
    const button=page.locator('.about-content .read-more-btn');if((await button.getAttribute('aria-expanded')==='true')!==expanded)await button.click();
    const rows=await measure();assert(rows.length>=15);assert(rows.every(r=>r.ratio>=4.5),JSON.stringify(rows.filter(r=>r.ratio<4.5)));assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));evidence.push({width,expanded,rows});
    if(expanded){const link=page.locator('.about-content .read-more-content a');await link.hover();assert((await measure()).every(r=>r.ratio>=4.5));await link.focus();assert((await measure()).every(r=>r.ratio>=4.5));await page.locator('.about-content').screenshot({path:path.join(out,'expanded-about-'+width+'.jpg'),type:'jpeg',quality:85});}
   }
   await page.locator('.about-content .read-more-btn').click();assert.equal(await page.locator('.about-content .read-more-btn').getAttribute('aria-expanded'),'false');
  }return evidence;
 });
 await record('Axe AA scan of expanded About panel',async()=>{
  await page.locator('.about-content .read-more-btn').click();await page.addScriptTag({path:path.join(toolsDir,'axe-core/axe.min.js')});const violations=await page.evaluate(async()=>{const r=await axe.run({include:['.about-content']},{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.failureSummary)}));});assert(!violations.length,JSON.stringify(violations));return violations;
 });
}
