const fs=require('fs');
for(const base of ['microsite-arunoday-mondal','microsite-arunoday-mondal-param']){
 const css=base+'/styles/practice.css',svg=base+'/assets/clinical-waves.svg';
 const waves={sage:'champagne',f2f5f0:'fdf9ef',fdfdfa:'fffefd',e5ede7:'faf4e6',c9dbd2:'f2e6cd',b2c7be:'e6d6b4',e3ede6:'fbf5e7',b0c9bf:'eddbb6','77958a':'d6bb86',f3faf7:'fffaf0',f7fcfa:'fffdf9',a7bdb4:'e5ce9f',fdfdf9:'fffdfa',ecf5ef:'fffaf0',f7fbf9:'fffdf7',d8e6de:'f5e6c9'};
 const palette={'3c574f':'4a453c','293e38':'33312c',f6faf7:'fffdf8','203e3426':'42372226','3d564b':'524a39','25342e':'322e28','505c56':'5d564c',e9f0eb:'f6f1e8',f6f8f4:'fcf9f2','222e29':'2a2825','3a4741':'48433b',a5b4ac:'c9bca1','59655f':'655e53',d7e7de80:'fff6dd80','223f3563':'58431e50','223f3555':'58431e45','849f92':'c2a875',c4d3ca:'e2d7c1',d4ded8:'e9e2d4','455f543b':'87724939',c8d4cd:'e5dbc8',f6f8f5:'fdfbf6',fdfdfb:'fffefb',e2ebe4:'f8f0df','1e372d33':'39311e33','83998e':'af9d7b','24332c':'342d23'};
 const map=(s,o)=>s.replace(new RegExp(Object.keys(o).join('|'),'g'),v=>o[v]);
 const c=fs.readFileSync(css,'utf8'),nl=c.includes('\r\n')?'\r\n':'\n';
 const focus=':is(.cta-btn,.booking-submit-btn,.booking-popup-ok,.chatbot-fab):focus-visible {outline:3px solid #43351e;outline-offset:3px;box-shadow:0 0 0 4px #fff}';
 fs.writeFileSync(svg,map(fs.readFileSync(svg,'utf8'),waves));
 fs.writeFileSync(css,map(c,palette).replace('.chatbot-fab-wrap .chatbot-fab-text',focus+nl+'.chatbot-fab-wrap .chatbot-fab-text'));
}
