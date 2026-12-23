const {edition,root}=require('./build.cjs'),fs=require('fs');
const read=f=>fs.readFileSync(f,'utf8'),write=(f,t)=>fs.writeFileSync(f,t);
const subjects=['water lily','cinnamon','nautilus','olive','ginkgo','rose','sea fan','iris','bay','apricot blossom','coral','mulberry','marigold','ice crystal','tea','orchid','jasmine','anemone','lilac','lemon balm','starflower','cedar','juniper','fern','periwinkle','sandalwood','plume','fig','spearmint','evening primrose'];
function engraving(i){
 let s='',type=[0,1,2,1,3,0,3,0,1,0,2,1,0,3,1,0,0,0,3,1,0,1,1,2,0,1,3,3,1,0][i],n=5+(i*7)%11;
 const repeat=(k,fn)=>Array.from({length:k},(_,j)=>fn(j)).join('');
 if(type===0){
 const w=240/n+5;
 s=repeat(n,j=>'<g transform="rotate('+360*j/n+')">'+repeat(6,k=>{
 let a=w*(1-k*.16),h=152-4*k;
 return '<path d="M0 -20 C'+[-a,-48,-a*1.5,-h+21,0,-h].join(' ')+' C'+[a*1.6,-h+9,a,-50,0,-20].join(' ')+'"/>'})+'</g>')+
 repeat(n*3,j=>'<g transform="rotate('+120*j/n+')"><path d="M0 -6V-36"/><circle cy="-39" r="2"/></g>');
 }else if(type===1){
 const height=240+i%6*5;
 s='<g transform="translate(-86 140) rotate(27)"><path stroke-width="2" d="M0 0Q-30 -122 0 -290"/>'+repeat(9,j=>{
 let y=-20-j*26,sign=j%2?1:-1,w=14+i%7*3,len=height/2-j*6;
 return '<g transform="translate('+(-14+Math.abs(j-4)*1.35)+' '+y+') rotate('+(sign*(71-j*4))+')">'+repeat(5,k=>{
 let a=w*(1-k*.22);
 return '<path d="M0 0Q'+[-a*1.6,-len*.39,-4,-len].join(' ')+' Q'+[a*1.6,-len*.65,0,0].join(' ')+'"/>'})+'</g>'})+'</g>';
 }else if(type===2){
 s=repeat(40,j=>'<ellipse transform="rotate('+j*(7+i%4)+')" cx="'+(j*1.62)+'" cy="0" rx="'+(11+j*2.23)+'" ry="'+(6+j*1.49)+'"/>')
 }else{
 s=repeat(64,j=>'<g transform="rotate('+j*(2+i%3*.23)+' 0 120)"><path d="M0 120 C-48 42 -14 -62 0 -'+(88+Math.sin(j*.31)*15)+'"/><circle cy="-'+(94+Math.sin(j*.31)*15)+'" r="2.6"/></g>');
 s='<g transform="translate(8 4) rotate(-66)">'+s+'</g>'
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-165 -165 330 330"><g fill="none" stroke="black" stroke-width="1.25" stroke-linecap="round">'+s+'</g></svg>'
}
function compose(z,par){
 let {n,slug,i,service:s,about:a,notes:g,contact:c}=z,dir=root+slug+(par?'-param':''),base=par?'https://storage.googleapis.com/digidr/microsites/{{slug}}/assets/':'../assets/';
 write(dir+'/assets/engraving.svg',engraving(i));
 for(let page of ['index','privacy-policy','terms-of-service','myth-busters']){
 let f=dir+'/'+page+'.html',html=read(f).replace(/practice\.css\?v=hm\d+-\d+/g,'practice.css?v=hm'+n+'-5');
 html=html.replace(/<style data-practice-art>.*?<\/style>\s*/g,'').replace('</head>','<style data-practice-art>:root{--engraving:url("'+base+'engraving.svg");--folio:url("'+base+'botanical.webp")}</style></head>');
 write(f,html)}
 let file=dir+'/styles/practice.css',css=read(file).split('/* Practice engraving')[0].trimEnd();
 const vars={ANGLE:105+i*13,EDGE:['65px 8px','8px 44px 8px 8px','24px 24px 4px 4px','6px 6px 42px 6px','42px 6px 6px 6px','24px'][a],MOTIF:subjects[i],SIDE:i%2?'right':'left',TINT:s%2?'var(--pop)':'var(--brand)',ART:i%3===0?'18%':'10%',LAYOUT:i%4,POSITION:i%2?'85% 74%':'8% 42%',MOVE:i%2?'-7deg':'8deg'};
 let rules=read(__dirname+'/atelier.css').replace(/@([A-Z]+)/g,(_,k)=>vars[k]);
 // Keep the source and rendered design identical, with asset locations owned by each page.
 let faq=(i*7+Math.floor(i/6))%5;
 rules+=read(__dirname+'/details.css').replace(/\/\*\[(\w)(\d+)\]\*\/([\s\S]*?)(?=\/\*\[|$)/g,(_,k,v,r)=>({S:s,A:a,F:faq,C:c,G:g,R:(i+g)%4,H:i%3}[k]==+v)?r:'');
 if(n===53)rules+='\n#main-content #about .practice-photograph {object-position:left center;border-radius:16px 80px 16px 16px}';
 if(n===47||n===39)rules+='\n#main-content #about .practice-photograph {object-position:right center}';
 if(n===49)rules+='\n#home .hero-stage::after {opacity:.105}';
 if(n===55)rules+='\n#main-content #about .practice-photograph {object-position:60% 74%;min-height:min(24vw,315px)}';
 const deck=__dirname+'/'+n+'/deck.css';
 write(file,css+'\n\n'+rules.trim()+'\n'+(fs.existsSync(deck)?read(deck):''));
}
module.exports=compose;
if(require.main===module)for(let n=+process.argv[2];n<=+(process.argv[3]||process.argv[2]);n++)for(let p of [false,true])compose(edition(n),p)
