const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const pw=require(path.join(process.env.USERPROFILE,'AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'));
const Mustache=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
const D=__dirname,docs=load(path.join(D,'docs.json')),origin='http://127.0.0.1:4179/',assets=new Map();
function load(f){return JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))}
function save(f,data){fs.writeFileSync(f,JSON.stringify(data,null,1))}
function checksum(f){return fs.existsSync(f)?crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'):null}
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif'};
function render(s,meta){
 if(meta.static)return s;
 const record={full_name:meta.name.replace(/^Dr\.?\s+/,'').trim(),slug:meta.slug,speciality:meta.role,profile:meta.photo||'assets/test-profile.svg',path:'.',micrositeId:meta.id,userid:String(meta.id),
 awards:'MBBS',education:'MD',mci:'12345',hasmic:true,languages:'English, Hindi',languages_count:2,practising_since:'2010',consultation_modes_count:2,online:true,offline:true,hasonline:true,hasoffline:true,hasappointment:true,hasbooking:true,
 no_about:true,no_banner:true,no_services:true,no_faq:true,no_gallery:true,date:'1 January 2026',year:'2026',phone:'',email:'',city:'',experience:'16',country:'India'};
 if(s.includes('data-doctor_name="{{full_name}}"'))record.full_name=meta.name;
 for(const [,key] of s.matchAll(/{{#(no_[a-zA-Z0-9_]+)}}/g))if(key.endsWith('title')||key.endsWith('description')||key.endsWith('_text'))record[key]=true;
 Object.assign(record,{has_about:true,no_about:false,introduction:"Example public biography",has_faq:true,no_faq:false,faq:[{question:'Example FAQ question',answer:'Example FAQ answer'}],faqs:[{question:'Example FAQ question',answer:'Example FAQ answer'}],has_services:true,no_services:false,services:[{title:'Example service title',description:'Example service description',name:'Example service name'}]});
 Object.assign(record,{hasresearchpaper:true,hasdoctorfaq:true,hasdoctoryoutube:true,hasgallery:true,no_gallery:false,
 researchpaper:[{title:"Example paper",year:"2024",journal:"Example journal",coauthor:"Example coauthor",link:"https://example.org/paper"}],
 doctoryoutube:[{youtubevideoid:"abcdefgh123",youtubeembedurl:"https://www.youtube.com/embed/abcdefgh123",youtubelink:"https://www.youtube.com/watch?v=abcdefgh123",youtubetitle:"Example video title",youtubedescription:"Example video description",youtubelinkname:"Watch video",youtubepublisheddate:'2024'}],
 images:[{image:'assets/example.jpg'}],doctorfaq:[{faqquestion:"Example FAQ question",faqanswer:"Example FAQ answer"}]});
 return Mustache.render(s,record);
}
function routeHandler(stage,meta,options){
 const root=path.resolve(meta.root),patch=path.join(D,'reviewed',meta.n,meta.static?'static':'managed','after'),qa=path.join(stage,'qa');
 return async route=>{
 const req=route.request(),url=new URL(req.url()),local=url.origin+'/'===origin;
 try{
 if(req.method()!=='GET')return await route.abort();
 if(!local||req.resourceType()==='image'||req.resourceType()==='font')return await route.abort();
 let f=decodeURIComponent(url.pathname.slice(1))||'index.html';
 if(f.startsWith(meta.slug+'/'))f=f.slice(meta.slug.length+1)||'index.html';
 if(!/^[\w./ -]+$/.test(f)||f.includes('..'))return await route.abort();
 let file=[patch,root].map(base=>path.join(base,f)).find(v=>fs.existsSync(v)&&fs.statSync(v).isFile());
 if(options.original&&fs.existsSync(path.join(stage,'baseline',f)))file=path.join(stage,'baseline',f);
 if(options.allCards&&options.probe[f])return await route.fulfill({body:options.probe[f],contentType:'application/json'});
 if(f==='script/analytics.js')return await route.fulfill({contentType:'application/javascript',body:''});
 if(f==='assets/test-profile.svg'&&meta.n==='sameeran-sinha'&&fs.existsSync(path.join(docs[meta.n].static,'assets/doctor-18.jpg')))return await route.fulfill({path:path.join(docs[meta.n].static,'assets/doctor-18.jpg')});
 if(f==='assets/test-profile.svg')return await route.fulfill({contentType:mime['.svg'],body:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#eee" d="M0 0h200v200H0z"/><circle cx="100" cy="70" r="40" fill="#888"/><circle cx="100" cy="190" r="75" fill="#888"/></svg>'});
 if(f==='drafts/language_manifest.json'){
 options.requests++;
 if(options.onlyEnglish){
 const obj=load(path.join(qa,f));delete obj.languages.hi;
 await new Promise(r=>setTimeout(r,95));
 return route.fulfill({json:obj})}}
 if(options.enabled&&(/^(?:drafts|locales|content)\//.test(f)||f==='script/language.js'))file=path.join(f.startsWith('script/')?path.join(D,'kit'):qa,f);
 if(!file||!fs.existsSync(file))return await route.fulfill({status:404,body:''});
 const ext=path.extname(f);let body=fs.readFileSync(file);
 if(ext==='.html'){
  let text=render(body.toString(),meta);
  if(options.enabled&&!meta.static)text=text.replace('</head>',meta.runtime+'</head>');
  if(!options.enabled&&!meta.static)text=text.replace('</head>','<script>window.micrositeLanguage={message:(g,s)=>s,setMessage:(e,g,s)=>e.textContent=s}</script></head>');
  body=Buffer.from(text);
 }
 if(!options.random&&options.allCards&&ext==='.js'&&f.endsWith(docs[meta.n].widget)&&meta.count)body=Buffer.from(body.toString().replace(/selectMyths\(CATALOGUE,\s*4\)/,'CATALOGUE'));
 return await route.fulfill({body,contentType:(mime[ext]||'application/octet-stream')+(['.html','.js','.css','.json'].includes(ext)?'; charset=utf-8':'')});
 }catch(e){options.errors.push(friendly(e));await route.abort().catch(()=>{})}
 };
}
function friendly(e){return String(e.message||e).slice(0,220)}

const output=path.join(D,process.argv[2]||'detail');fs.mkdirSync(output,{recursive:true});
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function build(dir,m,docsEn){
 const qa=path.join(dir,'qa'),man=load(path.join(qa,'drafts/language_manifest.json'));
 const all={};
 const source=load(path.join(qa,'locales/en.json'));
 const keys={};let i=0;
 for(const {key,text} of docsEn){
  if(!text)continue;
  let [group,id]=key?.split('.')||[];
  if(!id||!group){group='public';id='t'+i++}
  const value=source[group]?.[id]||text;
  if(!all[group])all[group]={};all[group][id]=value;
 }
 const en=m.static?load(path.join(D,'reviewed',m.n,'static','after','locales/en.json')):all;
 const hi={};
 for(const [g,group] of Object.entries(en)){
 hi[g]={};for(const [k,t] of Object.entries(group))hi[g][k]='⟦'+t+'⟧';
 }
 const buffers={};
 for(const l of ['en','hi']){
 const a=man.languages[l];const b=Buffer.from(JSON.stringify(l==='en'?en:hi));
 buffers[(l==='hi'?'drafts/':'')+'locales/'+l+'.json']=b;a.uiHash=sha(b);a.version=sha(a.uiHash+':'+a.doctorHash);
 }
 buffers['drafts/language_manifest.json']=Buffer.from(JSON.stringify(man));
 return buffers
}
function markup(pages){
 let strings=[];
 for(const s of pages){
 let doc=new DOMParser().parseFromString(s,'text/html');
 for(const el of [...doc.querySelectorAll('*'),...[...doc.querySelectorAll('template')].flatMap(t=>[...t.content.querySelectorAll('*')])]){
 for(const at of el.attributes){
 const m=at.name.match(/^data-l10n(?:-source)?(?:-(alt|title|placeholder|content|aria-label|aria-roledescription|data-tooltip))?$/);
 if(!m)continue;
 let text=m[1]?el.getAttribute(m[1]):el.textContent;
 if(text?.trim())strings.push({key:at.value,text:text.replace(/\s+/g,' ').trim()});
 }
 }
 }
 return strings;
}
async function pageAudit({name,cards,role,doctor,random}){
 const missing=new Map();let hit=0;let facts=[],results=[],safety=[],dialogs=[];
 const tick=async()=>{await Promise.resolve();await Promise.resolve();};
 const norm=v=>v?.replace(/\s+/g,' ').trim()||'';
 const entry=(v,el,attr,place)=>{
 let t=norm(v);if(!t)return;
 if(t.includes('⟦')){hit++;t=t.replace(/⟦[^⟦⟧]*⟧/g,'').trim()}
 if(!/[a-zA-Z]/.test(t)||/^(?:https?:\/\/|www\.|[^\s]+@|[a-zA-Z]\s*$)/.test(t))return;
 if(el.closest('.busters > span,.thread-message p,.mine-private-context p,.saved-item > p:not(.mine-explanation):not(.form-note),.iti__country-name'))return;
 if(el.closest('style,script,svg,canvas,iframe,pre,code,noscript,template,[data-language-sources],.language-picker,#siteLanguageFacts,[data-private],.saved-item h3, [contenteditable],.notranslate'))return;
 if(el.tagName==='META'&&!['og:title','og:description','description','twitter:title','twitter:description'].includes(el.name||el.getAttribute('property')))return;
 const key=[t,attr,place==='shell'].join('|');if(!missing.has(key))missing.set(key,{t,attr,where:el.localName+'.'+el.className,place});
 };
 function inspect(root,place){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){
 if(n.nodeType===3&&n.parentElement)entry(n.data,n.parentElement,'',place);
 if(n.nodeType===1)for(const attr of ['aria-label','title','alt','placeholder','data-tooltip','aria-roledescription','content'])if(n.hasAttribute(attr))entry(n.getAttribute(attr),n,attr,place);
 }
 }
 await window.micrositeLanguage.selectLanguage('hi');await tick();
 if(document.documentElement.lang!=='hi')throw Error('language switch failed');
 for(const e of document.querySelectorAll('[data-l10n-fact=doctor_name],[data-l10n-fact=speciality]')){
 let value=norm(e.textContent);if(value&&value!==(e.dataset.l10nFact==='doctor_name'?doctor:role))facts.push(value);
 }
 inspect(document,'shell');
 const samples=['.faq-question','.faq-answer','.research-card h3','.video-caption h3','.video-description','.service-card h3,.service-card-new h3','.service-card p,.service-card-new p'].map(sel=>[sel,norm(document.querySelector(sel)?.textContent)]);
 const host=document.querySelector('[data-i18n-myths]'),r=host?.shadowRoot;
 if(name==='myth-busters'&&cards.length){
 if(!r)throw Error('no shadow');
 if(r.querySelector('.busters > span'))safety.push(r.querySelector('.busters').textContent==='⟦BUSTERS⟧');
 const q=s=>r.querySelector(s);
 const has=(s,value)=>norm(q(s)?.textContent).includes('⟦'+norm(value)+'⟧');
 const marked=v=>norm(r.textContent).includes('⟦'+norm(v)+'⟧');
 for(let i=0;i<(random?1:cards.length);i++){
 const m=cards[i];
 host.index=i;host.face='myth';host.renderCard();await tick();
 inspect(r,'question');
 const row={id:m.id,question:[m.question,m.myth,m.mythClaim,m.headline].some(v=>v&&has('.question,#active-question',v)),category:marked(m.category),hook:!m.hook||marked(m.hook)};
 host.face='fact';host.renderAnswer();await tick();
 inspect(r,'answer');
 if(!random){
 const spoken=m.question||m.mythClaim||m.myth;
 host.announce('Myth '+(i+1)+' of '+cards.length+'. '+spoken);
 await tick();inspect(r.querySelector('[data-live]'),'spoken');
 }
 Object.assign(row,{title:has('.fact-title',m.factTitle),explanation:marked(m.factExplanation)});
 for(const k of ['takeaway','safetyNote','analysis'])if(m[k]&&norm(r.textContent).includes(norm(m[k])))row[k]=marked(m[k]);
 if(!random)results.push(row);
 }
 for(const live of [false,true]){
 if(live)host._transport={};
 for(const method of ['openBrowse','openForm','openAbout'])if(host[method]){
 host[method]();await tick();inspect(q('.modal'),method);dialogs.push(method);host.closeModal();
 }
 if(live)host._transport=null;
 }
 if(host.renderMine&&host.local){
 host.local.suggestions=[{id:'audit-probe',claim:'Next myth',kind:'doctor',delivery:'local'},{id:'probe-two',claim:'Title example',kind:'community',delivery:'submitted'}];
 host.renderMine();await tick();inspect(q('.mine-content'),'mine');
 safety.push(q('.saved-item h3,.saved-item > p:not(.mine-explanation)')?.textContent==='Next myth');
 host.local.suggestions=[];
 if(host.openCommunity&&host.renderConnection){
 host.liveRequested=true;host.liveStatus='ready';host._transport={};
 host.serviceState={ownTickets:[{id:'test',claim:'Next myth',context:'Next myth',messages:[{role:'reviewer',body:'Next myth'}],status:'received',wantsReply:true}],communityCandidates:[{title:'Next myth',status:'candidate',votes:3,id:'one'}],voted:[]};
 host.renderMine(true);await tick();inspect(q('.mine-content'),'inbox');
 safety.push(['.inbox-item h3','.mine-private-context p','.thread-message p'].every(s=>q(s)?.textContent==='Next myth'));
 host.openCommunity();await tick();inspect(q('.modal'),'community');host.closeModal();
 host.liveStatus='error';host.renderConnection();await tick();inspect(q('.connection-status'),'connection');
 host._transport=null;
 }

 const synthetic=document.createElement('div');
 synthetic.innerHTML='<div class="thread-message"><p>Next myth</p></div><div class="mine-private-context"><p>Next myth</p></div><textarea>Next myth</textarea>';
 r.appendChild(synthetic);await tick();safety.push([...synthetic.querySelectorAll('p,textarea')].every(el=>el.textContent==='Next myth'));synthetic.remove();
 }
 }
 await window.micrositeLanguage.selectLanguage('en');await tick();
 const restored=!document.body.textContent.includes('⟦')&&!r?.textContent.includes('⟦');
 return {samples,missing:[...missing.values()],hit,facts,results,safety,dialogs,restored};
}

async function main(){
 const browser=await pw.chromium.launch({executablePath:path.join(process.env.USERPROFILE,'AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe')});
 let i=0;
 const args=process.argv.slice(3);
 try{
 for(const [n,info] of Object.entries(docs)){
 if(args.length&&!args.includes(n))continue;
 for(const mode of ['managed']){
 const stage=path.join(D,'sites',n,mode),meta=load(path.join(stage,'meta.json'));
 const p=await browser.newPage({reducedMotion:'reduce',serviceWorkers:'block'});p.setDefaultTimeout(5200);
 const o={enabled:true,allCards:true,errors:[],requests:0},record={n,mode,pages:{},errors:o.errors};
 const cards=load(path.join(stage,'cards.json'));
 try{
 const pages=meta.pages.map(f=>{const a=path.join(D,'reviewed',n,mode,'after',f+'.html');return render(fs.readFileSync(fs.existsSync(a)?a:path.join(meta.root,f+'.html'),'utf8'),meta)});
 const src=await p.evaluate(markup,pages);
 o.probe=build(stage,meta,src);
 await p.route('**/*',routeHandler(stage,meta,o));
 for(const page of ['index',...(info.widget==='digidr-dentist-myths.js'?['myth-busters','rotating']:[])]){
 const name=page==='rotating'?'myth-busters':page;o.random=page==='rotating';
 await p.goto(origin+name+'.html',{waitUntil:'domcontentloaded',timeout:16000});
 await p.waitForFunction(()=>document.querySelector('#siteLanguage option[value=hi]')&&!document.querySelector('#siteLanguage').disabled);
 record.pages[page]=await p.evaluate(pageAudit,{name,cards,random:o.random,role:meta.hiRole,doctor:meta.hiName});
 }
 }catch(e){record.errors.push(friendly(e));console.log(n,mode,record.errors)}
 await p.close();save(path.join(output,n+'-'+mode+'.json'),record);
 if(++i%8===0||args.length)console.log(i,n,mode,Object.values(record.pages).map(pg=>pg.missing.length).join(','))
 }
 }
 }finally{await browser.close()}
 console.log('total',i);
}
main().catch(e=>{console.error(e);process.exitCode=1});

