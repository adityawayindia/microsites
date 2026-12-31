// Required for open-shadow Myth Busters widgets without built-in translation. Check private selectors first.
(() => {
  const ignore = 'style,script,svg,canvas,input,textarea,code,pre,[contenteditable],.saved-item h3,.saved-item [data-claim],.saved-question,[data-private],[data-i18n-ignore],[translate="no"],.notranslate';
  const attributes = ['aria-label','title','alt','placeholder','data-tooltip'];
  const original = new WeakMap();
  function translated(key) {
    const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;
    const direct = lookup(key);
    if (direct !== key) return direct;
    // The widget adds punctuation and live counts outside the source strings.
    const topic = key.match(/^(\d+ · )(.+)$/);
    if (topic) return topic[1] + lookup(topic[2]);
    const quoted = key.match(/^“(.+)”$/);
    if (quoted) return '“' + lookup(quoted[1]) + '”';
    const rank = key.match(/^(Preview rank|Vote rank)( .+)$/);
    if (rank) return lookup(rank[1]) + rank[2];
    const number = key.match(/^Myth (\d+)(?:: (.+)| of (\d+)(?:\. (.+))?)$/);
    if (number) {
      const label = lookup('Myth') + ' ' + number[1];
      if (number[2]) return label + ': ' + lookup(number[2]);
      return label + ' ' + lookup('of') + ' ' + number[3] + (number[4] ? '. ' + lookup(number[4]) : '');
    }
    return key;
  }

  function apply(node,attr) {
    const current=attr ? node.getAttribute(attr) : node.data;
    if (!current) return;
    let states=original.get(node);
    if (!states) original.set(node,states=new Map());
    const old=states.get(attr);
    const source=old && current===old.output ? old.source : current;
    const key=source.trim();
    const value=translated(key);
    const output=key && value!==key ? source.replace(key,()=>value) : source;
    states.set(attr,{source,output});
    if(current!==output) {
      if(attr) node.setAttribute(attr,output);
      else node.data=output;
    }
  }
  function visit(node) {
    const el=node.nodeType===3 ? node.parentElement : node;
    if(el?.closest?.(ignore)) return;
    if(node.nodeType===3) apply(node,'');
    else if(node.nodeType===1) for(const attr of attributes) apply(node,attr);
  }
  function scan(root) {
    visit(root);
    const walk=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(walk.nextNode()) visit(walk.currentNode);
  }
  for (const host of document.querySelectorAll('[data-i18n-myths]')) {
    customElements.whenDefined(host.localName).then(()=>{
      const root=host.shadowRoot;
      if (!root) return;
      const observer=new MutationObserver(records=>{
        for (const r of records) {
          if(r.type==='childList') {
            for (const n of r.addedNodes) if (n.isConnected) scan(n);
          } else visit(r.target);
        }
      });
      observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:attributes,characterData:true});
      document.addEventListener('site-language-change',()=>scan(root));
      scan(root);
    });
  }
})();
