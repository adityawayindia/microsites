const fs=require('fs'),assert=require('node:assert/strict'),{edition,root}=require('./build.cjs');
const rows=[];
for(let n=24;n<=53;n++){
 const z=edition(n),path=__dirname+'/'+n+'/';
 const loads=['source','param'].map(label=>JSON.parse(fs.readFileSync(path+label+'/video-widths.json','utf8')));
 assert.deepEqual(...loads);
 assert.equal(loads[0].length,11);
 assert(fs.existsSync(path+'video-pair.jpg'));
 for(const css of ['practice.css','publications-videos.css']){
  const [a,b]=['','-param'].map(suffix=>fs.readFileSync(root+z.slug+suffix+'/styles/'+css,'utf8'));
  assert.equal(a,b);assert(!a.includes('.video-widget:only-child'));
 }
 rows.push('| ['+n+' · Dr. '+z.name+']('+n+'/video-pair.jpg) | '+[1440,1024,768,390,320].map(width=>loads[0].find(x=>x.w===width).width.toFixed(1)).join(' | ')+' |');
}
fs.writeFileSync(__dirname+'/videos.md',`# ENT video cards

The non-param previews each have one video. A desktop override replaced the shared flex layout with a block up to 550px wide and stretched the lone card across it. The same override affected templates with one playable record. Removing it restored the [standard card widths](../../AGENTS.md#a7b-youtube-videos) in both versions. A single card stays left-aligned. For odd counts of three or more, the last row is centred.

Each linked comparison shows the standalone page above the rendered template with the same video and caption. Images run left to right at 1440, 768, 390 and 320 CSS pixels. The table gives the matched card widths in CSS pixels.

| Practice | 1440 | 1024 | 768 | 390 | 320 |
|---|---:|---:|---:|---:|---:|
${rows.join('\n')}

Local Chrome checks covered 1440, 1101, 1100, 1024, 901, 768, 641, 640, 600, 390 and 320 pixels. All 30 pairs had identical single-card dimensions with matching data. Each rendered template also used a three-video fixture to check the column widths. The shared component was tested with zero through six records on ENT 51, including keyboard expansion, collapse and player removal. YouTube frames were stubbed during activation checks. Live playback and audio were outside this layout test.
`);
console.log(rows.length+' pairs checked');
