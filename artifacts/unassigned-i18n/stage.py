from common import *
import common as c,insert,datetime,subprocess,traceback,os
from pathlib import Path
T=P(__file__).resolve().parent;K=T/'kit';top=T.parents[1];os.chdir(top)
def sha(b):return hashlib.sha256(b).hexdigest()
def serialize(v):return json.dumps(v,ensure_ascii=False,indent=2)+'\n'
def fingerprint(f):return sha(f.read_bytes()) if f.exists() else None
def adapt(style,baseMode):
 dark=next((key for key in ['brand-dark','brand','primary-dark','primary','navy-dark','coral-dark','mint-dark','text','ink','accent-dark'] if re.search('--'+key+r'\s*:',style)),None)
 assert dark,'missing theme'
 css=read(K/'styles/language-picker.css')
 css=css[:css.index('@media(max-width:1200px){.navbar > .read-dropdown')]+read(T/'header.css').replace('@media (min-width:641px) and (max-width:1024px)','@media (min-width:641px) and (max-width:1024px)').replace('.navbar :is(.nav-actions,.navbar-actions):has(> .read-dropdown + .cta-btn) {column-gap:10px}', '.navbar.nav-fit-compact :is(.nav-actions,.navbar-actions):has(> .read-dropdown + .cta-btn) {column-gap:10px}')+'\n'+css[css.index('.read-dropdown .read-in-bar'):]
 css=css.replace('--read-bg:var(--brand-dark);','--read-bg:var(--'+dark+',var(--brand,var(--text,currentColor)));')
 css+="""
.site-header.read-active .navbar .read-dropdown + #openBookingBtn {margin-inline-start:0}
.site-header.read-active .navbar.nav-fit-wide :is(.nav-actions,.navbar-actions):has(> .read-dropdown + #openBookingBtn:not([hidden])) {column-gap:12px}
.site-header.read-active .navbar:has(> .read-dropdown + #openBookingBtn:not([hidden])) {column-gap:12px}
.language-picker.read-dropdown .read-toggle {box-sizing:border-box}
"""
 if re.search(r'\.navbar\s*>\s*\.cta-btn\s*\{\s*grid-column:\s*3',style):
  css+="""
@media(min-width:901px){
  .site-header.read-active .navbar:has(> .read-dropdown + #openBookingBtn:not([hidden])) {grid-template-columns:minmax(0,1fr) auto auto auto}
  .site-header.read-active .navbar > .read-dropdown:has(+ #openBookingBtn:not([hidden])) {grid-column:3;grid-row:1}
  .site-header.read-active .navbar > .read-dropdown + #openBookingBtn:not([hidden]) {grid-column:4;grid-row:1}
}
"""
 if not re.search(r'\.nav-actions[^{]*\{[^}]*display\s*:\s*(?:inline-)?flex',style) or baseMode:
  css+='\n@media(min-width:641px){.site-header.read-active .navbar :is(.nav-actions,.navbar-actions):has(> .read-dropdown + #openBookingBtn){display:flex;flex-wrap:nowrap;align-items:center;column-gap:12px}}\n'
 return css
def assets(base,static,widget):
 data={}
 style=read(base/'styles/style.css')
 data['styles/language-picker.css']=adapt(style,"ayurvedic-new-male" in base.name)
 data['assets/google-translate-attribution.svg']=read(K/'assets/google-translate-attribution.svg')
 js=read(K/'script/language-picker.js').replace("header?.querySelector('.nav-actions')","header?.querySelector('#openBookingBtn') || header?.querySelector('.nav-actions, .navbar-actions')")
 js=js.replace('  const observer = new MutationObserver(sync);',read(T/'header.js')+'\n  const observer = new MutationObserver(sync);')
 if static:js=js.replace("const scope = document.body.dataset.micrositeid || document.body.dataset.slug;","const scope = JSON.parse(document.getElementById('digidr-i18n-config').textContent).micrositeId;")
 chat=base/'script/chatbot.js'
 if chat.exists():
  text=read(chat)
  match=re.search(r'\bWELCOME_MSG\s*=\s*(["\'])(.+?)\1\s*;',text)
  if match:
   welcome=match[2].replace("\\'","'").replace('\\"','"')
   js=js.replace('  const welcome = "Hi there! 👋 I\'m your Assistant. How can I help you today?";','  const welcome = '+json.dumps(welcome,ensure_ascii=False)+';')
   if "addMessage(WELCOME_MSG, 'bot');" in text and 'messagesEl.appendChild(msgEl);' in text:
    out=text.replace("addMessage(WELCOME_MSG, 'bot');","addMessage(WELCOME_MSG, 'bot', true);").replace("messagesEl.appendChild(msgEl);","if (arguments[2] === true) msgEl.querySelector('.chatbot-msg-bubble')?.setAttribute('data-l10n-welcome', '');\n        messagesEl.appendChild(msgEl);")
    data['script/chatbot.js']=out
 if (base/'script/practice-guide.js').is_file():
  js+=read(T/'guide.js')
 head=re.search(r'<header\b[^>]*class="([\w-]+)-header\b',insert.cut_comments(read(base/'index.html')))
 if head and head[1]!='site':
  def alternate(text):
   return text.replace('.site-header','.alt-header').replace('.navbar ','.alt-navbar ').replace('.navbar:', '.alt-navbar:').replace('.navbar.', '.alt-navbar.').replace(".navbar'",".alt-navbar'").replace('.nav-actions','.alt-nav-actions').replace('.alt-', '.'+head[1]+'-')
  js=alternate(js)
  data['styles/language-picker.css']=alternate(data['styles/language-picker.css'])
 if head and (base/'myth-busters.html').is_file():
  other=re.search(r'<header\b[^>]*class="([\w-]+)-header\b',insert.cut_comments(read(base/'myth-busters.html')))
  if other and other[1]!=head[1]:
   for key in ('-header','-navbar','-nav-actions'):
    original='.'+head[1]+key
    both=':is('+original+',.'+other[1]+key+')'
    js=js.replace(original,both)
    data['styles/language-picker.css']=data['styles/language-picker.css'].replace(original,both)
 data['script/language-picker.js']=js
 if widget:data['script/myths-language.js']=read(K/'script/myths-language.js').replace("if(el?.closest?.(ignore)) return;", """if (el?.closest?.(ignore) && !(el.matches('svg[role="img"] > title,svg[role="img"] > desc') && !el.closest('svg').parentElement?.closest(ignore))) return;""").replace('    return key;',"""    if (key.startsWith('Dentist review recorded · ')) return lookup('Dentist review recorded') + key.slice('Dentist review recorded'.length);
    return key;""")
 fit=base/'script/header-fit.js'
 if fit.exists():
  code=read(fit)
  if 'const required = intrinsicWidth' in code and 'intrinsicWidth(booking)' in code:
   code=code.replace('const required = intrinsicWidth',"""const translationWidth = bar.querySelector('.read-dropdown:not([hidden])')?.getBoundingClientRect().width || 0;
    const required = (translationWidth ? translationWidth + 12 : 0) + intrinsicWidth""")
   code=code.replace('resize.observe(bar);',"""resize.observe(bar);
  const picker = document.getElementById('siteLanguage')?.closest('.language-picker');
  if (picker) new ResizeObserver(schedule).observe(picker);""")
   data['script/header-fit.js']=code
 return data
def remove(s):
 s=re.sub(r'<link rel="stylesheet" href="[^"]*/styles/language-picker.css">\n(?:<script[^\n]+</script>\n)+(?=</head>)','',s)
 s=re.sub(r'\n<div id="siteLanguageFacts" hidden [^>]*></div>\n','',s)
 s=re.sub(r'\n<div class="language-picker" hidden>\n  <select id="siteLanguage"[^>]*></select>\n  <span id="languageStatus"[^>]*></span>\n</div>\n','',s)
 s=re.sub(r'<div hidden inert data-language-sources>[\s\S]*?</div>\n','',s)
 s=re.sub(r'<span class="locale-fragment" data-l10n[^>]*>([^<]*)</span>',lambda m:m[1],s)
 return re.sub(r' data-(?:l10n|i18n-myths)[\w-]*(?:="[^"]*")?','',s)
def identity(s):
 def text(key):
  match=re.search(r'class="[^"]*\bbrand-'+key+r'\b[^"]*"[^>]*>(.*?)</(?:span|strong|div|b|p|small)>',s,re.S)
  assert match,'no '+key
  return norm(html.unescape(re.sub(r'<[^>]+>','',match[1])))
 return text('name'),text('role')
def build(job,static,num,alias):
 import labels
 root=P(job['static' if static else 'path'])
 assert root.resolve().is_relative_to(top) and 'assigned' not in str(root).lower() and 'live microsites' not in str(root).lower()
 folder=T/'sites'/job['n']/('s' if static else 'm')
 patch=folder/'patch';backup=folder/'before'
 def baseline(f):return read(backup/f if (backup/f).is_file() else root/f)
 pages={f:baseline(f+'.html') for f in ('index','myth-busters','privacy-policy','terms-of-service') if (root/(f+'.html')).is_file()}
 home=insert.cut_comments(pages['index'])
 doctor,role=identity(home)
 assert doctor and role and (static or '{{full_name}}' in doctor),(doctor,role)
 c.doctor=doctor;c.role=role;c.demo=static;c.ui={};c.keys={}
 fixed=labels.extract(root)
 for v,g in [('Read in:','header'),('Website language','header'),('Translation notice','header'),('Registration No.','privacy'),('of','home'),('Not Enabled','header'),('NA','home'),('selected','home'),('Discuss this topic:','home'),('Enlarge practice photograph','home'),('Practice photograph','home'),('Open image:','home'),('Enlarge:','home'),('Watch video','home')]:fixed.setdefault(v,g)
 widget='';cards=[]
 if 'myth-busters' in pages:
  mb=insert.cut_comments(pages['myth-busters'])
  if re.search(r'<digidr-[\w-]*myth',mb):
   import deck
   widget=re.search(r'[\w-]+myth[\w-]*\.js',mb).group()
   cards,words=deck.extract(read(root/'script'/widget))
   assert cards,widget
   js=read(root/'script'/widget)
   for suffix in re.findall(r"(?:modalHead\(|textContent\s*=\s*)(?:MYTHS|this\.myths)\.length\s*\+\s*'([^'<>]+)'",js):
    words.extend(str(l)+suffix for l in {len(cards),min(4,len(cards))})
   if 'It does not mean that the myth is true.' in js:
    words=list(words)+['It does not mean that the myth is true. '+x for x in re.findall(r"(?:'|\x60)((?:Counts come |Preview (?:counts|votes) begin )[^'\x60]+)(?:'|\x60)",js)]
   fixed.update({v:'myths' for v in words})
 data=assets(root,static,widget)
 for f,s in pages.items():
  assert not re.search('digidr-i18n-config|script/language\\.js|siteLanguageFacts|class="language-picker"',s)
  parsed=c.Parser(s,f).render()
  data[f+'.html']=insert.slot(parsed,f,static,doctor,role,num,widget and f=='myth-busters')
 for t,g in fixed.items():c.add(t,g)
 if not c.ui.get('myths') and 'myth-busters' in pages:c.ui['myths']={'title':'Myth Busters'}
 for page,s in pages.items():
  f=page+'.html'
  if not static:
   export=[]
   if page in ('index','myth-busters'):
    for text,key in c.keys.items():
     if page=='index' and key.startswith('myths.') or page=='myth-busters' and key.split('.')[0] not in ('myths','booking','chatbot','header','calendar'):continue
     if '{{' in text or 'data-l10n="'+key+'"' in data[f]:continue
     if text not in fixed and not re.search(r'\{\{#no_\w+\}\}\s*'+re.escape(text),s):continue
     export.append('<span data-l10n="'+key+'">'+html.escape(text,quote=False)+'</span>')
    if export:data[f]=data[f].replace('</body>','<div hidden inert data-language-sources>\n'+'\n'.join(export)+'\n</div>\n</body>',1)
  assert remove(data[f])==s,(f,'source drift')
  assert data[f].count('id="siteLanguage"')==1 and data[f].count('id="siteLanguageFacts"')==1
  assert ('digidr-i18n-config' in data[f])==static
  if not static:assert re.findall(r'\{\{[#/^][^}]+\}\}',data[f])==re.findall(r'\{\{[#/^][^}]+\}\}',s)
 if static:
  data.update({'site.json':serialize({'micrositeId':num,'languages':{'en':{'label':'English','direction':'ltr'}}}),'locales/en.json':serialize(c.ui),'content/doctor.en.json':serialize({'display_facts':{'doctor_name':doctor,'speciality':role}}),'script/language.js':read(K/'script/language.js'),'build.cjs':read(K/'build.cjs')})
  if 'myth-busters' not in pages:data['build.cjs']=re.sub(r'^  assert\(Object.keys\(current\).*missing public Myth Busters catalog.*$','',data['build.cjs'],flags=re.M)
  u=sha(data['locales/en.json'].encode());d=sha(data['content/doctor.en.json'].encode());h=sha((u+':'+d).encode())
  data['drafts/language_manifest.json']=serialize(dict(generator='local-example',schemaVersion=2,micrositeId=num,sourceLanguage='en',sourceHash=h,englishVersion=h,updatedAt=datetime.datetime.now(datetime.timezone.utc).isoformat(),languages={'en':dict(label='English',direction='ltr',status='ready',version=h,sourceHash=h,uiHash=u,doctorHash=d,wordingHash=None)}))
 if static:alias=[doctor,role]
 if not alias:alias=['Dr. Local Preview','Homeopathy']
 alias=[alias[i] if '{{' in val else val for i,val in enumerate([doctor,role])]
 image=re.search(r'(?:src|data-src)="([^"]*(?:jpg|webp|jpeg|png)[^"]*)"',home[home.find('<body'):],re.I)
 meta=dict(n=job['n'],root=root.as_posix(),static=static,id=num,identity=alias,widget=widget,photo=image[1] if static and image else '',pages=list(pages),total=len(cards),keys=len(c.keys),localPhone='script/intlTelInput.min.js' in home,hashes={},baseline={})
 for f,text in data.items():
  if (root/f).exists():
   assert f in ('script/chatbot.js','script/header-fit.js') or f.endswith('.html'),f
   if not (backup/f).exists():
    (backup/f).parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(root/f,backup/f)
   assert fingerprint(root/f)==fingerprint(backup/f)
  assert not (root/f).is_symlink() and (root/f).resolve().is_relative_to(root.resolve())
  meta['baseline'][f]=fingerprint(root/f)
  write(patch/f,text)
  meta['hashes'][f]=sha(text.encode())
 save(folder/'catalog.json',c.ui);save(folder/'cards.json',cards);save(folder/'meta.json',meta)
 return meta
def jobs():
 result=get(T/'pairs.json')
 for e in get(T/'excluded.json'):
  if e['reason'].startswith('template only'):
   p=e['folders'][0];result.append(dict(n=P(p).name.lower().removesuffix('-param'),path=p,static=None))
 assert len(set(j['n'] for j in result))==len(result)
 return result
def prepare(idx):
 job=jobs()[idx];num=7800000+idx*2
 source=build(job,True,num,None) if job.get('static') else None
 param=build(job,False,num+1,source['identity'] if source else None)
 if source:assert source['pages']==param['pages'] and source['total']==param['total']
 return job['n']
if __name__=='__main__':
 for idx in (sys.argv[1:] or sys.stdin):
  try:print(prepare(int(idx)),flush=True)
  except Exception as e:traceback.print_exc(); print('ERROR '+str(e)[:140],flush=True)

