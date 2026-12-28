const fs=require('fs'),{paths,prompts}=require('./art.json'),read=f=>fs.readFileSync(f,'utf8'),write=fs.writeFileSync;
const items='blue audiometry headphones|blue otoscope|aqua ear|blue hearing aid|blue head mirror|cyan nose|brass otoscope|amber ear|champagne head mirror|gold microphone|champagne headphones|gold tuning forks|rose ear|ruby hearing aid|rose microphone|red headphones|ruby otoscope|rose head mirror|emerald nose|emerald otoscope|green headphones|jade hearing aid|jade ear|green headlamp|lilac studio microphone|violet otoscope|inner ear|violet headphones|lilac ear|silver tuning forks|sapphire inner ear|violet tuning forks|emerald ear|rose gold otoscope|ruby glass ear|amber inner ear'.split('|');
const art=[30,7,18,13,24,19,8,9,29,2,31,11,23,3,14,17,28,12,5,21,4,6,1,16,32,26,25,33,22,34];
const tones='b6bbff fdc6a8 71d5e2 e4afff b7aaf9 8de0d3 ffb3b4 aba1ff c7d4dd 80ddca adc0ff f1ba76 bcd890 89c6ff d69cd3 f6ac91 9dacf9 eeabc4 b0a3ff 8dd6ae 82b8f4 ffd082 7fd8de f18caa 9cd9b1 c3abfb 9ecce8 ffa790 80d3bf f09baf'.split(' ');
const frames=['Studio grid','Luminous arch','Coastal horizon','Satin folio','Sound field','Gallery window'];
const style=[0,1,2,3,4,5,2,4,5,1,0,3,1,5,3,0,2,4,5,2,4,1,3,0,4,0,1,5,2,3];
function direction(z){
 const i=z.i,id=art[i],kind=style[i],name=items[id],frame=frames[kind],share=[36,34,37,35,33,36,34,37,35,36][i%10];
 return {id,name,frame,share,kind,shade:'#'+tones[i],cell:Math.floor(id/6)}
}
async function heroes(n,par){
 const {modules,root,edition}=require('./build.cjs'),sharp=require(modules+'sharp'),z=edition(n),d=root+z.slug+(par?'-param':'')+'/',{id,name,frame,share,kind,shade,cell}=direction(z);
 const img=await sharp(paths[cell]).extract({left:id%3*512,top:Math.floor(id%6/3)*512,width:512,height:512}).webp({quality:94,alphaQuality:98}).toBuffer();
 write(d+'assets/ent-instrument.webp',img);
 let credit=d+'assets/IMAGE-CREDITS.md';
 write(credit,read(credit).replace(/Original vector sound study\. |ent-instrument\.webp [^\n]+?OpenAI ImageGen\. /,'ent-instrument.webp depicts '+name+', generated with OpenAI ImageGen. '));
 let html=read(d+'index.html'),start=html.indexOf('<div class="hero-stage"'),stop=html.indexOf('</section>',start),old=html.slice(start,stop);
 const block=c=>old.match(new RegExp('<div class="'+c+'"[^>]*>[\\s\\S]*?</div>'))[0];
 const url=(par?'https://storage.googleapis.com/digidr/microsites/{{slug}}/':'')+'assets/ent-instrument.webp';
 const hero=`<div class="hero-stage">
      <div class="container hero-layout">
        <div class="hero-content">
          <div class="hero-visual">
            ${block('hero-portrait')}
          </div>
          <div class="ent-profile">
            <div class="ent-info">
              ${block('profile-heading').replace('fa-stethoscope','fa-ear-listen')}
              ${block('profile-facts')}
              <div class="visit-actions">${block('hero-tools')}</div>
            </div>
            <div class="ent-art" aria-hidden="true">
              <img class="glass-art" src="${url}" width="512" height="512" alt="" decoding="async">
            </div>
          </div>
          <div class="ent-strip">
            ${block('hero-stats-grid')}
            ${block('social-links')}
          </div>
        </div>
      </div>
    </div>
  `;
 if(start<0||stop<0||hero.match(/{{#/g)?.length!==old.match(/{{#/g)?.length)throw Error('Check field groups '+d);
 write(d+'index.html',html.slice(0,start)+hero+html.slice(stop));
 let f=d+'styles/practice.css',css=read(f).split('/* ENT profile */')[0].trimEnd();
 const variant=read(__dirname+'/profiles.css').split('/* variant */');
 const colors=['#fff1b7','#cef5ea','#e7e2ff','#ffe1d7','#d4edff','#f7dfef'];
 const a=z.i%6,b=(z.i+2+Math.floor(z.i/6))%6,c=(a+1)%6;
 const vars=`--panel:${z.pop};--light:${shade};--portrait:${share}%;--edge:${[26,32,22,18,36,24][kind]}px;--one:${colors[a]};--two:${colors[c]};--three:${colors[b===a?(a+3)%6:b]};--angle:${115+z.i*7}deg`;
 write(f,css+'\n\n/* ENT profile */\n/* '+frame+' */\n#main-content #home {'+vars+'}\n'+variant[0]+variant[kind+1]+variant.at(-1));
 let brief=__dirname+'/'+n+'/design.md';
 if(!par&&fs.existsSync(brief))write(brief,read(brief).replace(/identifies primary actions\..*/,`identifies primary actions. ${frame} follows the supplied Dr. Anil Banerjee example. The portrait has ${share}% of the desktop width. The ${name} illustration sits beside the profile, leaving the face unobstructed. On phones the image moves beside the title and the facts use the full panel width.`).replace(/^\| Profile rows .*/m,`| Profile rows | portrait beside heading and facts, stats below | ${frame}, framed portrait at left, ${name} beside details, statistics and social actions below |`));
 await require('./clinical-art.cjs')(n,par);
 return require('./variations.cjs')(n,par)
}
module.exports=Object.assign(heroes,{direction});
if(require.main===module)(async()=>{
 const {root,edition}=require('./build.cjs');
 let doc='# ENT hero artwork\n\nThe built-in OpenAI ImageGen tool produced five transparent sheets. Each practice uses one separate WebP illustration in both editions. These are decorative illustrations.\n\n';
 for(let n=24;n<=53;n++){let z=edition(n),{name,frame,cell,id}=direction(z),file='/assets/ent-instrument.webp';doc+=`- ${n} · ${frame} · ${name} · Sheet ${cell+1}, position ${id%6+1} · [Source](<../../${root+z.slug+file}>) · [Template](<../../${root+z.slug+'-param'+file}>)\n`}
 write(__dirname+'/artwork.md',doc+prompts.map((p,i)=>'\n## Sheet '+(i+1)+'\n\n'+p+'\n').join(''));
 if(process.argv[2])for(let par of [false,true])await heroes(+process.argv[2],par)
})();
