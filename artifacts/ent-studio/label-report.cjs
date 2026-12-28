const fs=require('fs'),assert=require('node:assert/strict'),{edition,root}=require('./build.cjs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),load=f=>JSON.parse(read(f));
const width=[320,375,768,1024,1440,1900],rows=[];
let count=0;
for(let n=24;n<=53;n++){
 const z=edition(n),base=n+'/',source=root+z.slug;
 const pair=['source','param'].map(v=>load(base+v+'/labels.json'));
 const crops=load(base+'label-views.json');assert.equal(crops.length,24);
 assert(fs.existsSync(__dirname+'/'+base+'kickers.jpg'));
 for(const file of ['styles/practice.css','script/specialty-myths.js'])assert.equal(fs.readFileSync(source+'/'+file,'utf8'),fs.readFileSync(source+'-param/'+file,'utf8'));
 let tall=0;
 for(const [i,result] of pair.entries()){
 assert.deepEqual(result.errors,[]);assert.deepEqual(result.issues,[]);
 for(const w of width){
  const home=result.data['home-'+w],myths=result.data['myths-'+w];
  assert.equal(home.length,9);assert.equal(myths.length,3);
  for(const e of [...home,...myths]){
   assert(e.issues.length===0&&e.text>=4.5&&e.symbol>=3);
   count++;
  }
  if(home[4].h>40)tall++;
 }
 }
 rows.push('| ['+n+' · Dr. '+z.name+']('+base+'kickers.jpg) | [Standalone]('+base+'source/labels.json) · [Rendered]('+base+'param/labels.json) | [Widths]('+base+'label-views.json) | '+(tall?'Consultation label wraps with the icon on the first line.':'Consultation label fits on one line.')+' |');
}
fs.writeFileSync(__dirname+'/kickers.md',`# ENT kicker review

The [D7 review](../../verification.md#kicker-icons-and-styling) covers 30 standalone previews and 30 rendered templates. Local Chrome used sample doctor and social feed data. Each comparison shows selected browser crops with the standalone version above the rendered template. The widths link lists each crop's viewport in reading order. The measurement links record the label text, icon, size, position, contrast checks and any errors at 320, 375, 768, 1024, 1440 and 1900 CSS pixels.

## Changes

The section labels now pair a small icon tile with a tinted or outlined background. Their colours come from the practice palette. The hero keeps its existing badge or underline. The social feed's hidden share icon is visible again. The FAQ label uses dark text on its own light surface. The Myth Busters prompts use the widget's built-in vector icons. The fact reveal was exercised in both versions.

| Position in each half | First | Second | Third | Fourth |
|---|---|---|---|---|
| Top | Specialty · ear | About · doctor | Services · ear | Updates · share |
| Middle | Consultation · clipboard | Clinic · pin | Reading or publications · book | Gallery · images |
| Bottom | Questions · conversation | ENT edition · book | Myth · message | Prompt · spark |

## Comparisons

All ${count} browser measurements passed. The comparison sheets contain a visual sample of each label in each version. Measurement checks cover all six widths. Legal pages have no section kickers. These results supersede the label styling in earlier full-page captures.

| Practice and comparison | Measurements | Crop key | Wrapping |
|---|---|---|---|
${rows.join('\n')}
`);
console.log(rows.length,count);
