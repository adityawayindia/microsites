const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const D=__dirname,src='microsite-aditya-ruia',sites=[src,src+'-param-assigned','LIVE MICROSITES/aditya-vikram-ruia'];
const read=f=>fs.readFileSync(f,'utf8'),write=(f,t)=>fs.writeFileSync(f,t,'utf8');
const widget=read(D+'/before/digidr-heart-myths.js');
const cards=JSON.parse(widget.match(/const MYTHS=(.*);/)[1]);
const labels=[...widget.match(/const labels=\{(.*)\};/)[1].matchAll(/\w+:'([^']+)'/g)].map(m=>m[1]);
assert.equal(cards.length,11);assert.equal(labels.length,11);
const extra=[...labels,
'Myth Busters','Discover the answer','Discovered','slide','Answer to myth','Myth busted.',
'Upvote this topic as worth exploring','Remove upvote from this topic as worth exploring',
'Upvote means this topic is worth exploring, not that you agree with the myth',
'I’ve heard that… Is that really true?',
'Your device has reduced motion enabled. The heart stays still.',
'Motion is paused. Resume it to replay the burst.',
'Reduced motion is on. The scene still shows the same clues.',
'Your vote is kept for this visit. Device storage is unavailable.',
'The vote could not be saved. Please try again.',
'Your myth was submitted. Find the local copy under Mine.',
'Saved under Mine for this visit. Copy your question before closing this page.',
'Your myth could not be submitted. Please try again.',
'Removed for this visit. Browser storage could not be updated.',
'Connected voting · New myth submissions enter private review before any publication.',
'No community totals or doctor replies are simulated.',
'It does not mean that the myth is true. Counts come from the connected service.',
'The connected service handles submitted questions according to the clinic’s privacy policy.',
...cards.map(c=>'Replaying the '+c.category.toLowerCase()+' scene.')
];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
for(const [i,root] of [...sites,D+'/live'].entries()){
 const dest=D+'/'+['preview','assigned','local','release'][i];
 fs.mkdirSync(dest,{recursive:true});
 const original=read(root+'/myth-busters.html');
 const en=JSON.parse(read(sites[i] ? root+'/locales/en.json':sites[2]+'/locales/en.json'));
 const values=new Set(Object.values(en.myths));
 const lines=Object.entries(en.myths).filter(([k])=>k!=='back_to_profile').map(([k,s])=>'    <span data-l10n="myths.'+k+'">'+esc(s)+'</span>');
 for(const s of new Set(extra))if(!values.has(s))lines.push('    <span data-l10n-source>'+esc(s)+'</span>');
 for(const c of cards)for(const s of [c.question,c.hook,c.category,c.takeaway,c.factTitle,c.factExplanation,c.source.label])assert(values.has(s),s);
 const nl=original.includes('\r\n')?'\r\n':'\n';
 const block=['  <!-- Public translation sources for the heart widget, including cards outside the initial deck. -->','  <div hidden inert data-language-sources>',...lines,'  </div>',''].join(nl);
 assert(!original.includes('data-language-sources'));
 const marker='</body>';
 assert.equal(original.split(marker).length,2);
 const output=original.replace(marker,()=>block+marker);
 assert.equal(output.replace(block,''),original);
 write(dest+'/myth-busters.html',output);
 if(i<3)write(dest+'/original.html',original);
 console.log(dest,lines.length,crypto.createHash('sha256').update(output).digest('hex'));
}

