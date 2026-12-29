const fs=require('fs'),D=__dirname;
let s=fs.readFileSync(D+'/before/myths-language.js','utf8').replace(/\r\n/g,'\n');
s=s.replace(/^\/\/ Optional\..*/, '// Translate public heart cards through DigiDr. Keep typed and saved claims private.')
.replace('style,script,svg,canvas,input,textarea,code,pre,','style,script,svg[aria-hidden="true"],canvas,code,pre,.busters,')
.replace("['aria-label','title'","['aria-label','aria-roledescription','title'")
.replace('  function translated(key) {\n    const lookup = value => window.micrositeLanguage?.message?.(\'myths\',value) ?? value;', "  const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;\n  function translated(key) {")
.replace(/    const number = key\.match[\s\S]+?(?=    return key;)/,String.raw`
    const number = key.match(/^(Myth|Answer to myth) (\d+)(?: of (\d+))?(?:([:.] )(.+))?$/);
    if (number) {
      const [,kind,index,count,separator,detail] = number;
      const position = count ? index + ' / ' + count : index;
      return lookup(kind) + ' ' + position + (detail ? separator + lookup(detail) : '');
    }
    const reveal = key.match(/^Myth busted\. (.+)$/);
    if (reveal) return lookup('Myth busted.') + ' ' + lookup(reveal[1]);
`)
.replace('    const direct = lookup(key);',"    if (!key || document.documentElement.lang === 'en') return key;\n    const direct = lookup(key);")
.replace("    const output=key && value!==key ? source.replace(key,()=>value) : source;","    const output=key && value!==key ? source.replace(key,()=>value) : source;")
.replace("    if(node.nodeType===3) apply(node,'');", "    if(node.nodeType===3 && !el?.closest('textarea,input,svg :not(title)')) apply(node,'');")
.replace("  function scan(root) {",`  // The animated heading stores BUSTERS as seven separate letter nodes.
  // Keep complete graphemes together, and restore the original animation in English.
  function wordmark(root) {
    const word = root.querySelector('.busters');
    const text = lookup('BUSTERS');
    if (!word || word.textContent === text) return;
    const parts = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(document.documentElement.lang).segment(text), s=>s.segment)
      : text === 'BUSTERS' ? [...text] : [text];
    word.replaceChildren(...parts.map(part=>{
      const span = document.createElement('span');
      span.textContent = part === ' ' ? '\u00a0' : part;
      return span;
    }));
  }
  function scan(root) {
    if(root instanceof ShadowRoot) wordmark(root);`);
if(!s.includes('const [,kind')||!s.includes('const lookup = value')||s.includes('function translated(key) {\n    const lookup'))throw Error('failed');
fs.writeFileSync(D+'/release/myths-language.js',s);
