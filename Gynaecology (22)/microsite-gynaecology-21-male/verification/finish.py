"""Record assets and finish local validation helpers for the two new sites only."""
from pathlib import Path
import hashlib, json, re

root=Path.cwd()
briefs={
21:('14','doctor-34.jpg','exec-3fb1a1b1-f5c8-4658-8509-1616a86a94db.png',
    'White orchids in a sculptural ivory ceramic vase on limestone, an abstract glass petal object, muted burgundy and terracotta backdrop, editorial morning light. No people, writing, logos or watermark.',
    'Botanical oval linework; consultation notes with botanical illustration; circular bloom favicon.'),
22:('13','doctor-33.jpg','exec-19f15857-c927-4da9-9545-acb39abf3adf.png',
    'White ultrasound transducer with a looping cable on a frosted glass plinth, a blank notebook and a geometric blue backdrop. Cool editorial clinical still life. No flowers, people, writing, logos or watermark.',
    'Architectural octagonal linework; calendar and consultation note illustration; faceted F favicon.')
}
for n,(ref,portrait,original,brief,vectors) in briefs.items():
    source=root/f'Gynaecology/microsite-gynaecology-{n}-male'
    c=json.loads((source/'verification/design.json').read_text(encoding='utf-8'))
    text=f'''Gynaecology {n} male - image provenance
Prepared 3 December 2026. Source and parameterized counterpart share this asset set.
Dr. {c['doctor']} is an illustrative profile, not a verified real practitioner. The portrait is fictional. Configure doctor identity and practice details before deployment.

about.jpg
Created for this site using the built-in OpenAI imagegen tool on 3 December 2026.
Original: C:/Users/Lenovo/.codex/generated_images/01a23ab4-f389-72e2-a6d8-8123c062016b/{original}
Generation brief: {brief}
Processed to an optimized JPEG, maximum 1200 pixels wide. Visually inspected: people-free, no visible writing or brand marks; appropriate to the site's palette. Generated artwork, not a photograph of an actual practice or a medical-device specification.

doctor.jpg
Authorized reuse under the user's portrait exception, from Gynaecology/microsite-gynaecology-{ref}-male/assets/{portrait}.
Original generation prompt and provenance: Gynaecology/microsite-gynaecology-{ref}-male/assets/IMAGE-SOURCES.txt.
Visually inspected: one male doctor, white coat, face and head unobstructed. No other person.

gallery-1.webp, gallery-2.webp, gallery-3.webp
Authorized gallery reuse from Gynaecology/microsite-gynaecology-14-male/assets/gallery-assessment.jpg, gallery-detail.jpg and gallery-tools.jpg, respectively. Re-encoded as WebP.
Original generated-image provenance: Gynaecology/microsite-gynaecology-14-male/assets/IMAGE-SOURCES.txt and rays-medical/Gynaecologist_male/assets/IMAGE-SOURCES.txt.
Visually inspected: blood pressure monitor/stethoscope; ultrasound probe/cable; manufactured uterus teaching model/notebook. Equipment only, no people. These are illustrations, not photographs of the named demo clinic.

hero.svg, feature.svg, favicon.svg
Original code-native vector artwork created for this site on 3 December 2026.
{vectors}
The two sites use different artwork and palettes, not shared content images.

youtube-play.svg
Existing standard YouTube play icon from the shared publication component; retained as a UI brand symbol. Not used as a supporting content photograph.

Myth Busters artwork
Existing approved Gynaecology deck from 00_MythBuster/05_Gynaecology/DigiDr-Gynaecology-Myth-Busters-Source/DigiDr-Gynaecology-Myth-Busters/dist/digidr-gynaecology-myths.js. Its vector diagrams inherit this site's colour tokens; catalogue, layout and interactions are preserved as required by AGENTS.md section 46.

Fonts and icons
Google Fonts: {c['heading']} / {c['body']}. Existing Font Awesome and telephone-input assets retain the shared component integration. No third-party stock photographs were downloaded for these builds.
'''
    hero_record=source/'verification/hero-background-image.json'
    if hero_record.exists():
        r=json.loads(hero_record.read_text(encoding='utf-8'))
        text+='\nhero-background.webp\nGenerated 3 December 2026 using '+r['tool']+'.\nOriginal: '+r['original']+'\nPrompt: '+r['prompt']+'\nInspection: '+r['inspection']+'\nProcessing: '+r['processing']+'\n'
    for suffix in ['', '-param']:
        site=Path(str(source)+suffix)
        (site/'assets/IMAGE-SOURCES.txt').write_text(text,encoding='utf-8')

# Ensure the final smoke check covers the copied chatbot greeting and actual local anchors.
addition=r'''
 if(scope==="final"){
  await record("All four pages resolve local navigation and section anchors",async()=>{
   let checked=0;await go();const homeIds=await page.evaluate(()=>Array.from(document.querySelectorAll('[id]'),e=>e.id));
   for(const part of ["index","privacy-policy","terms-of-service","myth-busters"]){
    await go(part==="index"?url:base+(param?"/qa-gynaecology-"+num+"/"+part:"/"+part+".html"));
    const bad=await page.evaluate(async({homeIds,homeUrl})=>{
     const failures=[],cache=new Map();
     for(const a of document.querySelectorAll('a[href]')){
      const href=a.getAttribute('href');if(!href||href==='#')continue;
      const u=new URL(href,location.href);if(u.origin!==location.origin)continue;
      const key=u.origin+u.pathname;if(!cache.has(key)){const r=await fetch(key);cache.set(key,{status:r.status,html:await r.text()});}
      const r=cache.get(key);if(r.status!==200){failures.push(href+' status '+r.status);continue;}
      if(u.hash&&!(u.pathname===new URL(homeUrl).pathname&&homeIds.includes(decodeURIComponent(u.hash.slice(1))))&&!new DOMParser().parseFromString(r.html,'text/html').getElementById(decodeURIComponent(u.hash.slice(1))))failures.push(href+' missing anchor');
     }return failures;
    },{homeIds,homeUrl:url});assert.deepEqual(bad,[]);checked++;
   }return {pages:checked};
  });
  await record("Gynaecology chatbot greeting and reply at phone and landscape widths",async()=>{
   await page.setViewportSize({width:375,height:820});await go();await page.locator('#chatbotFab').click();await page.waitForSelector('#chatbotFabWrap.is-open');await wait(350);
   assert((await page.locator('#chatbotMessages').innerText()).includes('gynaecology consultations'));
   assert(!(await page.locator('#chatbotMessages').innerText()).includes('gastroenterology'));
   await page.locator('#chatbotInput').fill('How can I book?');await page.locator('#chatbotSendBtn').click();await page.waitForFunction(()=>document.querySelector('#chatbotMessages')?.textContent.includes('Gynaecology appointment question'));
   await capture(page,'chatbot-mobile');await page.setViewportSize({width:844,height:390});await wait(150);await capture(page,'chatbot-landscape');return 'Localized greeting; shared request/reply behavior retained';
  });
  await record("Final full home captures after footer correction",async()=>{
   for(const w of [320,375,768,1024,1440,1900]){await page.setViewportSize({width:w,height:w<600?820:950});await go();await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,35));}scrollTo(0,0);});await wait(1700);await capture(page,'index-'+w,true);}
   return 'Six viewports; final home/footer content';
  });
 }
'''
for n in [21,22]:
    p=root/f'Gynaecology/microsite-gynaecology-{n}-male/verification/qa.cjs'
    s=p.read_text(encoding='utf-8')
    if 'if(scope==="final")' not in s:
        s=s.replace(' await record("No browser errors, missing files or failed requests",',addition+'\n await record("No browser errors, missing files or failed requests",')
        p.write_text(s,encoding='utf-8')

def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
for f in ['about.jpg','hero.svg','feature.svg','favicon.svg','hero-background.webp']:
    a=root/'Gynaecology/microsite-gynaecology-21-male/assets'/f
    b=root/'Gynaecology/microsite-gynaecology-22-male/assets'/f
    assert digest(a)!=digest(b),f
print('Recorded image provenance; unique content artwork verified; final browser check added.')
