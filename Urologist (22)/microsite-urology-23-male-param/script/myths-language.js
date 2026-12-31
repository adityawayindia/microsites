// Required for open-shadow Myth Busters widgets without built-in translation. Check private selectors first.
(() => {
  const ignore = 'style,script,canvas,input,code,pre,[contenteditable],.saved-item h3,.saved-item > p:not(.mine-explanation):not(.form-note),.thread-message p,.mine-private-context p,.busters > span,.saved-item [data-claim],.saved-question,[data-private],[data-i18n-ignore],[translate="no"],.notranslate';
  const attributes = ['aria-label','aria-roledescription','title','alt','placeholder','data-tooltip'];
  const original = new WeakMap();
  function translated(key) {
    const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;
    const direct = lookup(key);
    if (direct !== key) return direct;
    // The widget adds counts, titles and punctuation after rendering a card.
    const card = key.match(/^(Answer to myth|Myth) (\d+)(?: of (\d+))?([:.]) (.+)$/u);
    if (card) {
      const count = card[3] ? ' ' + lookup('of') + ' ' + card[3] : '';
      return lookup(card[1]) + ' ' + card[2] + count + card[4] + ' ' + lookup(card[5]);
    }
    const vote = key.match(/^(?:(Preview rank|Vote rank) )?([#\d—,]+ · [\d,—]+) (upvotes?)$/u);
    if (vote) return (vote[1] ? lookup(vote[1]) + ' ' : '') + vote[2] + ' ' + lookup(vote[3]);
    const review = 'Dentist review recorded';
    if (key.startsWith(review+' · ')) return lookup(review) + key.slice(review.length);
    const community = key.match(/^(Remove upvote|Upvote topic)( · [\d,]+)$/u);
    if (community) return lookup(community[1]) + community[2];
    const topic = key.match(/^(\d+ · )(.+)$/);
    if (topic) return topic[1] + lookup(topic[2]);
    const quoted = key.match(/^“(.+)”$/);
    if (quoted) return '“' + lookup(quoted[1]) + '”';
    const rank = key.match(/^(Preview rank|Vote rank)( .+)$/);
    if (rank) return lookup(rank[1]) + rank[2];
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
    const svg = el?.closest?.('svg');
    if (svg && (svg.getAttribute('role') !== 'img' || svg.closest('[aria-hidden="true"]') ||
        !(el === svg || el.matches('svg > title,svg > desc')))) return;
    if(node.nodeType===3 && el?.closest('textarea')) return;
    if(node.nodeType===3) apply(node,'');
    else if(node.nodeType===1) for(const attr of attributes) apply(node,attr);
  }
  // Preserve the separate animated letters, including when restoring English.
  const boundWords = new WeakSet();
  function wordmark(root) {
    const slots = [...root.querySelectorAll('.busters > span')];
    if (slots.length !== 7) return;
    if (!boundWords.has(slots[0]) && slots.map(s=>s.textContent).join('') !== 'BUSTERS') return;
    boundWords.add(slots[0]);
    const word = translated('BUSTERS');
    const parts = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(word), item => item.segment)
      : Array.from(word);
    slots.forEach((slot,i) => {
      const value = i === slots.length-1 ? parts.slice(i).join('') : parts[i] || '';
      if (slot.textContent !== value) slot.textContent = value;
    });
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
      // Keep long translations within a phone viewport without changing the English logo.
      let frame;
      const originalSizes = new WeakMap();
      function fitWordmark() {
        const logo = root.querySelector('.wordmark');
        if (!logo) return;
        if (!originalSizes.has(logo)) originalSizes.set(logo, logo.style.fontSize);
        logo.style.fontSize = originalSizes.get(logo);
        if (document.documentElement.lang === 'en' || innerWidth > 640) return;
        for (let i=0; i<3; ++i) {
          const box = logo.getBoundingClientRect();
          const available = innerWidth - box.left - 14;
          if (available <= 0 || box.width <= available) break;
          const size = parseFloat(getComputedStyle(logo).fontSize);
          logo.style.fontSize = Math.max(16, Math.floor(size * available / box.width)) + 'px';
        }
      }
      function scheduleFit() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fitWordmark);
      }
      document.addEventListener('site-language-change', scheduleFit);
      window.addEventListener('resize', scheduleFit, {passive:true});
      document.fonts?.ready.then(scheduleFit);
      document.fonts?.addEventListener('loadingdone', scheduleFit);
      let previousWidth;
      new ResizeObserver(([entry]) => {
        if (previousWidth === entry.contentRect.width) return;
        previousWidth = entry.contentRect.width;
        scheduleFit();
      }).observe(host);

      const observer=new MutationObserver(records=>{
        for (const r of records) {
          if(r.type==='childList') {
            for (const n of r.addedNodes) if (n.isConnected) {
              scan(n);
              if (n.nodeType===1 && (n.matches('.busters,.wordmark') || n.querySelector('.busters,.wordmark'))) {
                wordmark(root);
                scheduleFit();
              }
            }
          } else visit(r.target);
        }
      });
      observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:attributes,characterData:true});
      document.addEventListener('site-language-change',()=>{wordmark(root);scan(root)});
      wordmark(root);
      scan(root);
    });
  }
})();
