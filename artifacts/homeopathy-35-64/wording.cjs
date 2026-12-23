const fs=require('fs'),{root,modules,edition}=require('./build.cjs'),$=require(modules+'cheerio'),Mustache=require(modules+'mustache');
const get=f=>fs.readFileSync(f,'utf8').replaceAll('\r',''),ref=get('verification.md').split(/### Appendix [AB]: [^\n]*\n/).slice(-2);
const clean=t=>t.replace(/\s+/g,' ').trim().replace(/[‘’]/g,"'").replace(/[“”]/g,'"');
let logs=[];
for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++)for(let par of [false,true])for(let [j,file] of ['privacy-policy','terms-of-service'].entries()){
 let z=edition(n),h=get(root+z.slug+(par?'-param':'')+'/'+file+'.html');
 if(par)h=Mustache.render(h,{full_name:z.name,education:'BHMS',hasmic:true,mci:'[Registration No.]',council:'[Council]',date:'[Insert Date]',email:'test@example.test',code:'91',phone:'9999999999'});
 let doc=$.load(h);
 doc('.legal-contact-card').remove();
 let actual=clean(doc('.legal-article').find('h1,.legal-lead,.legal-effective-date,.blog-detail-content').map((i,el)=>doc(el).text()).get().join(' '));
 let expected=clean(ref[j].replace(/Contact card:\n(?:- [^\n]+\n?){4}/g,'').replaceAll('**','').replace('Title (h1):','').replace('Lead:','').replaceAll(' (mailto link)','').replaceAll('\n- ','\n').replaceAll('[Doctor/Clinic Name]','Dr. '+z.name).replace('[Qualifications]','BHMS').split('\n---')[0]);
 let pass=actual===expected;
 let i=0;if(!pass){while(actual[i]===expected[i])i++;if(n===+process.argv[2])console.log(n,par,file,i,actual.slice(i-26,i+72),'vs',expected.slice(i-26,i+72))}
 logs.push({n,par,file,pass,i});
}
fs.writeFileSync(__dirname+'/wording.json',JSON.stringify(logs,null,1));console.log('Legal',logs.length,logs.filter(r=>!r.pass).length,'differences')
