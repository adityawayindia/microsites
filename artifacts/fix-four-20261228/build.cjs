const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'), live=path.join(root,'LIVE MICROSITES');
const sites={'amit-kumar':['neurosurgery-edition','Neurosurgeon'],'deonis-xess':['rheumatology-edition','Rheumatologist'],'priti-gupta':['ophthalmology-edition','Ophthalmologist'],'awinash-kumar':['style',null]};
const hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,10);
const common=fs.readFileSync(path.join(__dirname,'labels.css'),'utf8');
const about=fs.readFileSync(path.join(__dirname,'../live-check-four-20261228/amit-kumar/preview-only.css'),'utf8').split('@media(min-width:861px)')[1];
const changes=[];
for(const [slug,[theme,role]] of Object.entries(sites)){
 const from=path.join(__dirname,'before',slug),dest=path.join(live,slug);
 if(fs.existsSync(dest))throw Error('Existing live folder '+slug);
 fs.cpSync(from,dest,{recursive:true,errorOnExist:true,force:false});
 const write=(file,text)=>{
  const p=path.join(dest,file),prior=fs.readFileSync(path.join(from,file),'utf8');
  if(prior===text)return;
  fs.writeFileSync(p,text);
  const stage=path.join(__dirname,file.endsWith('.html')?'pages':'assets',slug,file);
  fs.mkdirSync(path.dirname(stage),{recursive:true});fs.writeFileSync(stage,text);
  changes.push(slug+'/'+file);
 };
 const sheet='styles/'+theme+'.css';
 const css=fs.readFileSync(path.join(from,sheet),'utf8')+'\n'+common+(slug==='amit-kumar'?'\n@media(min-width:861px)'+about:'')+'\n';
 write(sheet,css);
 for(const file of fs.readdirSync(from).filter(f=>f.endsWith('.html')||f==='llms.txt')){
  let html=fs.readFileSync(path.join(from,file),'utf8');
  if(slug==='awinash-kumar')html=html.replaceAll('Dr. {{full_name}}','{{full_name}}');
  if(role)html=html.replaceAll('{{speciality}}',role);
  if(slug==='deonis-xess')html=html.replaceAll('Fellowship: {{fellowship}}','{{fellowship}}');
  html=html.replace(/<(span|a) class="(?:nav|footer)-research-unavailable"[^>]*>Research<\/\1>/g,'');
  const re=new RegExp('styles/'+theme+'\\.css(?:\\?v=[\\w-]+)?(?=")','g');
  html=html.replace(re,sheet+'?v='+hash(css));
  if(file==='index.html'&&!html.includes(sheet+'?v='+hash(css)))throw Error('Missing style '+slug);
  if(/research-unavailable/.test(html))throw Error(file);
  write(file,html);
 }
}
console.log(changes);fs.writeFileSync(path.join(__dirname,'changed.json'),JSON.stringify(changes,null,2));

