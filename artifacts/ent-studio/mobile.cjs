const {edition,root}=require('./build.cjs'),fs=require('fs');
const css=`
/* Phone action labels */
@media(max-width:480px){
 #home .visit-actions .hero-tools .visit-link{flex:0 0 auto;white-space:nowrap;min-width:86px}
 #home .visit-actions .hero-tools .hero-book{flex:0 0 auto}
}
@media(max-width:374px){
 #home .visit-actions .hero-tools{flex-direction:column;align-items:stretch;padding-right:68px;gap:8px}
 #home .visit-actions .hero-tools :is(.hero-book,.visit-link){width:100%;justify-content:center;min-height:48px}
}
`
for(let n=24;n<=53;n++){
let z=edition(n);for(let path of [__dirname+'/'+n+'/adjust.css',...[false,true].map(p=>root+z.slug+(p?'-param':'')+'/styles/practice.css')]){
let s=fs.readFileSync(path,'utf8');if(!s.includes('/* Phone action labels */'))fs.writeFileSync(path,s.includes('/* Optical corrections */')?s.replace('/* Optical corrections */',css+'/* Optical corrections */'):s+css)
}}
