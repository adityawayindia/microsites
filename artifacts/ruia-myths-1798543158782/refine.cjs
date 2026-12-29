const fs=require('fs'),f=__dirname+'/release/myths-language.js';
let s=fs.readFileSync(f,'utf8');
s=s.replace("  const lookup = value => window.micrositeLanguage?.message?.('myths',value) ?? value;",`  // Disambiguate only these exact machine translations of public controls.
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
  }`);
s=s.replace('pre,.busters,','pre,.wordmark .myth-word,.wordmark .busters,');
s=s.replace(/  \/\/ The animated heading[\s\S]*?(?=  function scan\(root\))/, `  // Use the page title as a phrase. Keep the widget's animated second line.
  function wordmark(root) {
    const first = root.querySelector('.wordmark .myth-word');
    const word = root.querySelector('.wordmark .busters');
    if (!word || !first) return;
    const title = lookup('Myth Busters');
    const parts = title.trim().split(/\\s+/);
    const useTitle = title !== 'Myth Busters' && parts.length > 1;
    const split = Math.ceil(parts.length / 2);
    const line = useTitle ? parts.slice(0,split).join(' ') : lookup('MYTH');
    const text = useTitle ? parts.slice(split).join(' ') : lookup('BUSTERS');
    // Allow the translated first line to clear the animated check mark.
    first.style.paddingInlineEnd = useTitle ? '1.15em' : '';
    first.style.fontSize = useTitle && split > 1 ? '.74em' : '';
    first.style.lineHeight = useTitle ? '1.28' : '';
    word.style.lineHeight = useTitle ? '1.22' : '';
    if (first.textContent !== line) first.textContent = line;
    if (word.textContent.replaceAll('\\u00a0',' ') === text) return;
    // The original animation has seven offsets. Keep joined letters together.
    const letters = text === 'BUSTERS' ? [...text] : text.split(/(?= )/);
    word.replaceChildren(...(letters.length<=7 ? letters : [text]).map(part=>{
      const span = document.createElement('span');
      span.textContent = part.replaceAll(' ','\\u00a0');
      return span;
    }));
  }
`);
s=s.replace("    const split = Math.ceil(parts.length / 2);","    const split = Math.floor(parts.length / 2);");
s=s.replace("    if(node.nodeType===3 && !el?.closest('textarea,input,svg :not(title)')) apply(node,'');", "    if(node.nodeType===3 && !el?.closest('textarea,input') && (!el?.closest('svg') || el.localName==='title')) apply(node,'');");
fs.writeFileSync(f,s);
