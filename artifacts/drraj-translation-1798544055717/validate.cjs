const fs=require('fs'),path=require('path'),assert=require('assert/strict'),D=__dirname;
const mustache=require(path.resolve('scripts/mondal-renderer/node_modules/mustache'));
const read=p=>fs.readFileSync(path.join(D,p),'utf8');
const langs=JSON.parse(read('live/doctor.en.json'));
const renderFolder=path.join(D,'rendered');fs.mkdirSync(renderFolder,{recursive:true});
function clean(s){
 return s.replace(/<link rel="stylesheet" href="[^"]*styles\/language-picker.css">[\s\S]*?(?=<\/head>)/,'')
 .replace(/\n<div id="siteLanguageFacts" [^\n]+<\/div>\n/,'')
 .replace(/\n?<div class="language-picker" hidden>[\s\S]*?<\/div>\n/,'')
 .replace(/  <div hidden inert data-language-sources>[\s\S]*?<\/div>\n/,'')
 .replace(/<span class="locale-fragment" [^>]+>([^<>]*)<\/span>/g,'$1')
 .replace(/ data-l10n(?:-[a-z-]+)?(?:="[\w.]+")?/g,'')
 .replace(/>\s+</g,'><')
}
const pages=['index','myth-busters','privacy-policy','terms-of-service'];
for(const folder of ['preview','param']){
 const en=JSON.parse(read(folder+'/locales/en.json'));
 for(const p of pages){
 const raw=read('baseline-'+folder+'/'+p+'.html'),out=read(folder+'/'+p+'.html');
 const a=clean(raw),b=clean(out);
 if(a!==b){let i=0;while(a[i]===b[i])i++;throw Error(JSON.stringify([folder,p,i,a.slice(i-35,i+55),b.slice(i-35,i+55)]))}
 assert.equal(out.match(/id="siteLanguage"/g).length,1);assert.equal(out.match(/id="siteLanguageFacts"/g).length,1);
 assert.equal(out.includes('id="digidr-i18n-config"'),folder==='preview');
 for(const [,g,k] of out.matchAll(/ data-l10n(?:-[a-z-]+)?="(\w+)\.(\w+)"/g))assert(en[g]?.[k],k);
 if(folder==='param'){
 assert(!out.includes('900028')&&!out.includes('Dr. Kumar Raj'));
 const record={...langs.profile,profile:'./assets/kumar_og.png',speciality:'Emergency Medicine',mci:'WBMC 85771',hasmic:true,date:'27 August 2026',micrositeId:28,path:'.',slug:'drraj',hasresearchpaper:true,researchpaper:[{title:'Preview'}],languages_count:2,doctorfaq:[],consultation_modes_count:2};
 for(let i=1;i<=6;i++)record.doctorfaq.push({faqquestion:langs.faq['faq_'+i+'_question'],faqanswer:langs.faq['faq_'+i+'_answer']});
 for(const [,flag] of out.matchAll(/\{\{#(no\w+)\}\}/g))record[flag]=true;
 const rendered=mustache.render(out,record);
 fs.writeFileSync(path.join(renderFolder,p+'.html'),rendered);
 assert.equal(clean(rendered),clean(mustache.render(raw,record)));
 }
 }
 console.log(folder,'Original page text, actions, template logic, links and translation keys passed');
}
