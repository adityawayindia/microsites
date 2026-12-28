const fs=require('fs'),{root,edition}=require('./build.cjs');
const plans=[
[24,'seam','index','pastel','One blue surface connects the portrait to the sapphire inner ear. Fine rules separate the qualifications.'],
[25,'arch','plain','reverse','A deeper arch frames the portrait. The social links sit beneath the photo on wide screens.'],
[26,'inset','spread','joined','The name runs above the information and nose illustration. The three statistics share a single tinted band.'],
[27,'slant','center','rail','The rose panel has a centred name and aligned actions, with a slim Mulberry edge on the statistics.'],
[28,'mat','plain','ink','A white mount separates the portrait from the microphone. A slate strip groups the figures.'],
[29,'seam','chip','reverse','The portrait meets the green panel at a narrow seam. On wide screens the framed facts line up with the three statistics below.'],
[30,'arch','index','bookends','A softly arched picture sits beside a ruled list of credentials. Rounded ends connect the lower tiles.'],
[31,'lift','glass','pastel','The portrait sits just inside the upper margin and the profile reads as one glass card next to the microphone.'],
[32,'slant','chip','joined','Two rounded corners pick up the direction of the tuning forks. A continuous pale bar groups the figures.'],
[33,'mat','spread','rail','A wide heading sits above a compact list and the ear illustration, with thin coloured lines on the lower tiles.'],
[34,'inset','center','reverse','The centred profile sits beside a recessed photograph. Social links align with the portrait at desktop widths.'],
[35,'seam','plain','tally','The copper background runs through the join. A column of figures below the photo leads into the consultation options.'],
[36,'arch','glass','flags','A translucent panel holds the name and details alongside the headlamp. Colour runs along the top of the statistic tiles.'],
[37,'lift','index','ink','The qualifications have their own ruled inset. Blue statistics ground the pale hearing aid panel.'],
[38,'inset','chip','bookends','The purple inset around the portrait repeats in the specialty label and the ends of the statistics row.'],
[39,'slant','spread','pastel','The name sits across the profile above a shorter row for the details and head mirror. Two broad corners soften the portrait.'],
[40,'mat','center','flags','The portrait has a paper border, with a centred short name opposite it and coloured tabs below.'],
[41,'seam','glass','joined','A single rose panel holds the photo, glass profile and ear illustration. The lower figures share a surface.'],
[42,'arch','plain','tally','An arched portrait mirrors the curved glass nose. The first two numbers read as a stacked pair beneath the photograph.'],
[43,'lift','spread','reverse','A short title opens the page above the facts. The social tray aligns with the raised photograph on a wide display.'],
[44,'slant','index','ink','Diagonal corner accents frame the portrait. Fine lines between facts contrast with the solid navy statistics bar.'],
[45,'inset','plain','flags','A champagne mount and three narrow coloured edges frame the numbers without competing with the otoscope.'],
[46,'seam','chip','rail','The joined blue panels leave space for the longer surname. A narrow line leads each lower statistic.'],
[47,'mat','glass','tally','A slim white border around the photograph repeats around the glass profile, with the first two figures stacked below.'],
[48,'lift','plain','bookends','A raised portrait balances the emerald ear model. The lower numbers and social controls form one rounded row.'],
[49,'arch','spread','ink','A short name opens the lilac panel above the illustration. A deeper plum bar carries the figures.'],
[50,'seam','center','pastel','The portrait meets the pale panel directly. The centred name and buttons balance the angled otoscope.'],
[51,'slant','plain','reverse','The rose gold otoscope sits opposite the curved portrait corners. Social actions follow the portrait column on desktop.'],
[52,'inset','glass','rail','A second fine frame surrounds the profile within the jade panel. A slim colour bar marks each figure.'],
[53,'mat','index','joined','The portrait has a narrow white surround. Ruled qualifications and a softly divided statistics band repeat the alignment.']
];
const css=fs.readFileSync(__dirname+'/variation-parts.css','utf8').split(/\/\* ([a-z]+) \*\//);
const rules={};for(let i=1;i<css.length;i+=2)rules[css[i]]=css[i+1].trim();
const mark='/* Profile arrangement */';
function apply(n,par){
 const z=edition(n),site=root+z.slug+(par?'-param':''),[id,frame,profile,strip,note]=plans[n-24];
 if(n!==id||![frame,profile,strip].every(k=>k in rules))throw Error('Invalid selection '+n);
 const file=site+'/styles/practice.css',base=fs.readFileSync(file,'utf8').split(mark)[0].trimEnd();
 const parts=fs.readFileSync(__dirname+'/profiles.css','utf8').split('/* variant */');
 const {kind}=require('./heroes.cjs').direction(z);
 const offset=base.indexOf('#main-content #home {\n',base.indexOf('/* ENT profile */'));
 if(offset<0)throw Error('Profile block missing in '+site);
 const crop={30:23,32:20,33:0,36:24,37:1,38:1,39:14,45:0,46:23,48:5,51:27,52:17}[n]??5;
 const previous=base.slice(0,offset).trimEnd()+'\n'+parts[0]+parts[kind+1]+parts.at(-1).trimEnd()+'\n#main-content #home .hero-image {object-position:50% '+crop+'%}';
 const inheritedBlur=profile==='glass'&&/profile-facts \{[^\n]*backdrop-filter/.test(previous);
 const reset=inheritedBlur?'\n@media(min-width:1021px){#main-content #home .ent-info .profile-facts {backdrop-filter:none}}':'';
 const selected=[frame,profile,strip].map(k=>rules[k]).filter(Boolean).join('\n').replaceAll('H ','#main-content #home ')+reset;
 fs.writeFileSync(file,previous+'\n\n'+mark+'\n'+selected+'\n');
 if(!par){
 const brief=__dirname+'/'+n+'/design.md';
 const doc=fs.readFileSync(brief,'utf8').replace(/^Profile refinement .*\r?\n\r?\n/m,'');
 fs.writeFileSync(brief,doc.replace(/^Viewed /m,'Profile refinement · '+note+'\n\nViewed '));
 }
 return site
}
module.exports=Object.assign(apply,{plans});
if(require.main===module)for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++)for(let par of [false,true])apply(n,par)
