const fs=require('fs'),assert=require('node:assert/strict');
const labels={
 'About the practice':'user-doctor',
 'Before your consultation':'clipboard-list',
 'Clinic details':'location-dot',
 'Independent reading':'book-open',
 'Publications':'book-open',
 'Practice gallery':'images',
 'Patient questions':'comments'
};
function home(html){
 if(html.includes('data-ent-label'))return html;
 const out=html.replace(/<span class="(about-kicker|section-kicker|social-media-kicker|services-kicker)">([\s\S]*?)<\/span>/g,(_,cls,body)=>{
  const label=body.trim(),glyph=labels[label];
  if(!glyph)assert(label.includes('<i class="fa-solid '),label);
  return `<span class="${cls}" data-ent-label>${glyph?' <i class="fa-solid fa-'+glyph+'" aria-hidden="true"></i> ':''}${label}</span>`;
 });
 assert.equal(out.split('data-ent-label').length,9);
 return out;
}
function theme(css,n){
 css=css.split('/* ENT section labels */')[0]
  .replaceAll(':is(.section-kicker,h2,p.faq-subtitle)',':is(h2,p.faq-subtitle)')
  .replaceAll(':is(.services-kicker,.services-subtitle)','.services-subtitle');
 const [shape,frame,box]=[
 ['50px','50%','color-mix(in srgb,var(--brand-light) 58%,white)'],
 ['9px 26px 26px 9px','7px','var(--brand-light)'],
 ['50px','50%','white'],
 ['10px','6px','color-mix(in srgb,var(--brand-light) 36%,white)']
 ][n%4];
 return css.replace(/#social-media \.social-media-kicker i \{display:none\}/g,'').trimEnd()+`

/* ENT section labels */
#main-content #home .expert-badge {overflow-wrap:anywhere;min-width:0}
#main-content #home .expert-badge i {flex:none;color:inherit}
#main-content :is(#about,#services,#social-media,#visit-guide,#contact-us,#research-papers,#gallery,#faq) [data-ent-label][class] {
  display:inline-flex;align-items:center;vertical-align:middle;gap:8px;
  width:fit-content;max-width:100%;min-width:0;padding:4px 13px 4px 5px;
  background:${box};color:var(--ink);border:1px solid color-mix(in srgb,var(--brand) 21%,white);
  box-shadow:inset 0 1px 0 #ffffffab;border-radius:${shape};
  font:600 var(--type-body)/1.35 var(--font-body);letter-spacing:0;text-align:start;
  white-space:normal;overflow-wrap:anywhere;text-transform:none;
}
#main-content :is(#about,#services,#social-media,#visit-guide,#contact-us,#research-papers,#gallery,#faq) [data-ent-label] > i {
  display:inline-grid;place-items:center;align-self:flex-start;flex:none;
  background:var(--brand);color:white;border-radius:${frame};margin:0;
  width:24px;height:24px;font-size:calc(15px * var(--type-scale));line-height:1;
}
#main-content :is(#about,#services,#social-media,#visit-guide,#contact-us,#research-papers,#gallery,#faq) [data-ent-label][class]::before,
#main-content :is(#about,#services,#social-media,#visit-guide,#contact-us,#research-papers,#gallery,#faq) [data-ent-label][class]::after {content:none}
`;
}
function myths(s){
 if(s.includes('/* ENT myth labels */'))return s;
 const css=`/* ENT myth labels */
.widget :is(.intro .eyebrow,.claim-meta .claim-label,.answer-prompt .answer-eyebrow) {
 display:flex;align-items:center;gap:7px;width:fit-content;max-width:100%;box-sizing:border-box;
 padding:4px 10px;border-radius:20px;border:1px solid var(--border);
 background:var(--bg-2);color:var(--brand);line-height:1.35;letter-spacing:.055em;overflow-wrap:anywhere
}
.widget :is(.eyebrow,.claim-label,.answer-eyebrow) svg {width:16px;height:16px;flex:none}
.widget .answer-eyebrow .reveal-emblem {display:inline-grid;width:20px;height:20px;margin:0;border-radius:6px;flex:none}
.widget .answer-eyebrow .reveal-emblem svg {width:16px;height:16px}
.widget .intro .eyebrow>span {text-align:start}
`;
 const out=s.replace('${SCENE_CSS}</style>','${SCENE_CSS}\n'+css+'</style>')
 .replace('<p class="eyebrow">The ENT edition','<p class="eyebrow">${icon("book")}<span>The ENT edition')
 .replace('</span> By DigiDr</p>','</span> By DigiDr</span></p>')
 .replace('<p class="claim-label">THE MYTH','<p class="claim-label">${icon("chat")}THE MYTH')
 .replace(/(<span class="reveal-emblem".*?<\/span>)(<p class="answer-eyebrow">)/,'$2$1');
 assert(out.includes('/* ENT myth labels */')&&out.includes('class="answer-eyebrow"><span')&&out.includes('By DigiDr</span>'));
 new Function(out);return out;
}
module.exports={home,theme,myths};
if(require.main===module){
 const {edition,root}=require('./build.cjs');
 for(let n=24;n<=53;n++)for(const suffix of ['','-param']){
  const folder=root+edition(n).slug+suffix+'/';
  for(const [file,fn] of [['index.html',home],['styles/practice.css',theme],['script/specialty-myths.js',myths]]){
   const f=folder+file,src=fs.readFileSync(f,'utf8'),out=fn(src,n);
   if(out!==src)fs.writeFileSync(f,out);
  }
 }
}
