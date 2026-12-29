// Translate public heart cards through DigiDr. Keep typed and saved claims private.
(() => {
  const ignore = 'style,script,svg[aria-hidden="true"],canvas,code,pre,.wordmark .myth-word,.wordmark .busters,[contenteditable],.saved-item h3,.saved-item [data-claim],[data-i18n-ignore],[translate="no"],.notranslate';
  const attributes = ['aria-label','aria-roledescription','title','alt','placeholder','data-tooltip'];
  const original = new WeakMap();
  // Disambiguate only these exact machine translations of public controls.
  // A revised catalog entry wins automatically. Questions and answers always come from DigiDr.
  const controls = {
    'Mine': {'খনি':'আমার'},
    'Add your question. Find it under Mine.': {"আপনার প্রশ্নটি যোগ করুন। এটি 'আমার' (Mine) অংশে খুঁজে পাবেন।":"আপনার প্রশ্ন যোগ করুন। 'আমার' বিভাগে এটি পাবেন।"},
    'THE MYTH': {'काल्पनिक':'मिथक','পৌরাণিক কাহিনী':'ভুল ধারণা'},
    'Myth': {'পৌরাণিক কাহিনী':'ভুল ধারণা'},
    'Answer to myth': {'পৌরাণিক কাহিনীর উত্তর':'ভুল ধারণার উত্তর'},
    'A myth, uncovered': {'একটি কিংবদন্তি উন্মোচিত':'ভুল ধারণার আসল তথ্য'},
    'Next myth': {'পরবর্তী কল্পকাহিনী':'পরবর্তী ভুল ধারণা'},
    'Choose a myth': {'একটি কল্পকাহিনী বেছে নিন':'একটি ভুল ধারণা বেছে নিন'},
    'Heart myth collections': {'হৃদয়ের পৌরাণিক কাহিনী সংগ্রহ':'হৃদ্‌স্বাস্থ্য নিয়ে ভুল ধারণা'},
    'Your myths': {'আপনার কল্পকাহিনী':'আপনার প্রশ্নগুলো'},
    'YOUR MYTH': {'তোমার কল্পকাহিনী':'আপনার প্রশ্ন'},
    'What myth have you heard?': {'आपने कौन-कौन सी अफवाह सुनी है?':'आपने कौन सा मिथक सुना है?','আপনি কোন লোককথা শুনেছেন?':'আপনি কোন ভুল ধারণার কথা শুনেছেন?'},
    'Add your myth': {'अपनी कहानी जोड़ें':'अपना सवाल जोड़ें','আপনার কল্পকাহিনী যোগ করুন':'আপনার প্রশ্ন যোগ করুন'},
    'Add a myth': {'একটি কল্পকাহিনী যোগ করুন':'একটি প্রশ্ন যোগ করুন'},
    'Save my myth': {'मेरी मिथक को बचाओ':'मेरा सवाल सहेजें','আমার কল্পকাহিনী বাঁচাও':'আমার প্রশ্ন সংরক্ষণ করুন'},
    'Submit my myth': {'मेरी मिथक प्रस्तुत करें':'मेरा सवाल भेजें','আমার কল্পকাহিনী জমা দিন':'আমার প্রশ্ন জমা দিন'}
  };
  function lookup(value) {
    const text = window.micrositeLanguage?.message?.('myths',value) ?? value;
    return Object.hasOwn(controls,value) && Object.hasOwn(controls[value],text) ? controls[value][text] : text;
  }
  function translated(key) {
    if (!key || document.documentElement.lang === 'en') return key;
    const direct = lookup(key);
    if (direct !== key) return direct;
    // The widget adds punctuation and live counts outside the source strings.
    const quoted = key.match(/^“(.+)”$/);
    if (quoted) return '“' + lookup(quoted[1]) + '”';
    const rank = key.match(/^(Preview rank|Vote rank)( .+)$/);
    if (rank) return lookup(rank[1]) + rank[2];

    const number = key.match(/^(Myth|Answer to myth) (\d+)(?: of (\d+))?(?:([:.] )(.+))?$/);
    if (number) {
      const [,kind,index,count,separator,detail] = number;
      const position = count ? index + ' / ' + count : index;
      return lookup(kind) + ' ' + position + (detail ? separator + lookup(detail) : '');
    }
    const reveal = key.match(/^Myth busted\. (.+)$/);
    if (reveal) return lookup('Myth busted.') + ' ' + lookup(reveal[1]);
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
    if(node.nodeType===3 && !el?.closest('textarea,input') && (!el?.closest('svg') || el.localName==='title')) apply(node,'');
    else if(node.nodeType===1) for(const attr of attributes) apply(node,attr);
  }
  // Use the page title as a phrase. Keep the widget's animated second line.
  function wordmark(root) {
    const first = root.querySelector('.wordmark .myth-word');
    const word = root.querySelector('.wordmark .busters');
    if (!word || !first) return;
    const title = lookup('Myth Busters');
    const parts = title.trim().split(/\s+/);
    const useTitle = title !== 'Myth Busters' && parts.length > 1;
    const split = Math.floor(parts.length / 2);
    const line = useTitle ? parts.slice(0,split).join(' ') : lookup('MYTH');
    const text = useTitle ? parts.slice(split).join(' ') : lookup('BUSTERS');
    // Allow the translated first line to clear the animated check mark.
    first.style.paddingInlineEnd = useTitle ? '1.65em' : '';
    first.style.fontSize = useTitle && split > 1 ? '.74em' : '';
    first.style.lineHeight = useTitle ? '1.28' : '';
    word.style.lineHeight = useTitle ? '1.22' : '';
    if (first.textContent !== line) first.textContent = line;
    if (word.textContent.replaceAll('\u00a0',' ') === text) return;
    // The original animation has seven offsets. Keep joined letters together.
    const letters = text === 'BUSTERS' ? [...text] : text.split(/(?= )/);
    word.replaceChildren(...(letters.length<=7 ? letters : [text]).map(part=>{
      const span = document.createElement('span');
      span.textContent = part.replaceAll(' ','\u00a0');
      return span;
    }));
  }
  function scan(root) {
    if(root instanceof ShadowRoot) wordmark(root);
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
