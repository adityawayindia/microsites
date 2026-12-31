// Optional per-site fallback for public UI missing from managed catalogs.
// Mark a plain text leaf with data-i18n-extra="call", or use an attribute binding below.
(() => {
  const words = {
    call: {en:'Call', hi:'कॉल करें'},
    qr_open: {en:'Show doctor QR code', hi:'डॉक्टर का क्यूआर कोड दिखाएँ'}
  };
  const ignore = '[translate="no"],[data-i18n-ignore],.notranslate,[contenteditable],input,textarea,select,option,.saved-item,#chatbotMessages,.chatbot-messages,#chatMessages';
  const attrs = ['', 'aria-label', 'alt', 'title', 'data-tooltip'];
  const binding = a => 'data-i18n-extra' + (a ? '-'+a : '');
  const selector = attrs.map(a=>'['+binding(a)+']').join(',');
  const state = new WeakMap();
  function apply(el) {
    if (el.closest(ignore)) return;
    const lang = document.documentElement.lang;
    for(const attr of attrs) {
      const key=el.getAttribute(binding(attr));
      if(!key || !Object.hasOwn(words,key) || (!attr && el.childElementCount)) continue;
      const entry=words[key], present=attr ? el.getAttribute(attr) : el.textContent;
      let history=state.get(el);
      if (!history) state.set(el,history=new Map());
      const last=history.get(attr);
      if (present!==entry.en && (!last || last.output!==present || last.key!==key)) continue;
      const output=entry[lang] || entry.en;
      history.set(attr,{key,output});
      if (output===present) continue;
      if (attr) el.setAttribute(attr,output);
      else el.textContent=output;
    }
  }
  function scan(el) {
    if(el.matches?.(selector)) apply(el);
    el.querySelectorAll?.(selector).forEach(apply);
  }
  function refresh(){scan(document.body)}
  document.addEventListener('site-language-change',refresh);
  new MutationObserver(records=>{
    for(const r of records) {
      const el=r.target.nodeType===3?r.target.parentElement:r.target;
      if(el?.matches(selector)) apply(el);
      for(const child of r.addedNodes) if(child.nodeType===1 && child.isConnected) scan(child);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs.slice(1)});
  refresh();
})();
