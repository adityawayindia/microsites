from sourceaudit import *
import subprocess
docs=get(D/'docs.json')
hashes=get(D/'local-file-hashes.json')
base=D/'coverage-changes'
def revise(n,v,commit=False):
 info=docs[n];mode=v
 stage=D/'sites'/n/mode
 meta=get(stage/'meta.json');root=P(meta['root'])
 folder=base/n/v
 before=folder/'before';after=folder/'after'
 static=meta['static']
 def original(f):
  src=root/f
  assert hashlib.sha256(src.read_bytes()).hexdigest()==hashes[root.as_posix()][f],str(src)
  return read(src)
 updates={}
 def update(f,t):
  if t!=original(f):updates[f]=t
 ui=get(root/'locales/en.json') if static else {}
 keys={t for g in ui.values() for t in g.values()}
 def add(t,g):
  k=re.sub('[^a-z0-9]+','_',t.lower()).strip('_')[:48].rstrip('_')+'_'+hashlib.sha1(t.encode()).hexdigest()[:7]
  if static and t not in keys:ui.setdefault(g,{})[k]=t;keys.add(t)
  return '<span data-l10n="'+g+'.'+k+'">'+html.escape(t,quote=False)+'</span>'
 raw=get(D/'detail'/(n+'-'+v+'.json'))
 labels=set();myths=set()
 for page,entry in raw['pages'].items():
  for m in entry['missing']:
   if not usable(m):continue
   if m['place']=='shell':labels.add(m['t'])
   else:myths.add(m['t'])
 labels.update(['Online','Offline','Not Enabled','Call not enabled','WhatsApp not enabled','Previous image','Next image','Remove report','Open Assistant','Profile link copied.','Select and copy the profile link.','A public profile link is not configured yet.','Show doctor QR code','Close QR code','QR Code','Doctor profile QR code','Share QR code','Download QR code','Back to QR code','Registration No.','Search','Clear search','No results found','List of countries'])
 labels.update(['Read More','Read Less','Assistant','Chat messages','Ask Doctor','Share Profile','Download','Know Your Doctor','Choose a format','Loading QR code…','Translation notice','Website language','Read in:'])
 widget=info['widget']
 if widget:
  w=read(root/'script'/widget)
  branch=get(D/'branches'/(n+'-managed.json'))['pages']['myth-busters']
  for m in branch['missing']:
   if m['place']!='shell' and usable(m):myths.add(m['t'])
  cards=get(stage/'cards.json')
  for item in cards:
   msg=item.get('question') or item.get('mythClaim') or item.get('myth')
   if item.get('safetyBeforeReveal') and item.get('safetyNote'):myths.add(msg+' '+item['safetyNote'])
   if 'Replaying the ' in w:myths.add('Replaying the '+item['category'].lower()+' scene.')
   if item.get('verdict'):myths.add(item['verdict']+'. '+item['factTitle'])
   if "'Myth busted. '" in w:myths.add('Myth busted. '+item['factTitle'])
  myths.update(['BUSTERS','MYTH','Answer to myth','Myth','of','upvote','upvotes','slide','Upvote this topic as worth exploring','Remove upvote from this topic as worth exploring','Pause animation','Resume animation','Pause the decorative animations','Resume the decorative animations','Your device’s reduced motion setting is enabled.','Vote rank','Preview rank','Upvoted','Upvote','Upvote removed.','Back to first','Next myth','Close dialog','Saved myth','Saved question','Save my myth','Submit my myth'])
  for line in w.splitlines():
   if not re.search(r'(?:notify\(|announce\(|error\.message|\.title\s*=|\.textContent\s*=|\.modalHead\(|\.status===|\.setAttribute\(.aria-label|local\.suggestions|form-note|\.wantsReply|\.serviceState)',line):continue
   for t in re.findall(r"""['"]([A-Z][^'"\r\n<>={}\\]{2,164})['"]""",line):
    if not re.search(r'[a-z]',t) or not re.search(r'\s',t) or re.search(r'[/+()$]|^HTTP|^Error:|^TypeError|^\w+ [=:]',t):continue
    if t!=t.strip() or t.startswith(('Invalid ','Connect the widget','DigiDr:','Example','Title example')):continue
    myths.add(t)
  a='script/myths-language.js';s=original(a)
  s=s.replace('svg,canvas,input,textarea,code','svg,canvas,input,code').replace('.saved-item h3,','.saved-item h3,.saved-item > p:not(.mine-explanation):not(.form-note),.thread-message p,.mine-private-context p,.busters > span,')
  s=s.replace("['aria-label','title'","['aria-label','aria-roledescription','title'")
  s=s.replace("    // The widget adds punctuation and live counts outside the source strings.\n",read(D/'dynamic-labels.js'))
  s=s[:s.index("    const number = key.match")]+s[s.index('    return key;'):]
  s=s.replace('    if(node.nodeType===3) apply',"""    if(node.nodeType===3 && el?.closest('textarea')) return;
    if(node.nodeType===3) apply""")
  s=s.replace('  function scan(root) {',read(D/'wordmark.js')+'  function scan(root) {').replace("document.addEventListener('site-language-change',()=>scan(root));","document.addEventListener('site-language-change',()=>{wordmark(root);scan(root)});\n      wordmark(root);")
  update(a,s)
 a='script/language-picker.js'
 s=original(a).replace("  // Keep the booking date value",read(D/'public-labels.js')+"\n  // Keep the booking date value")
 update(a,s)
 for page in meta['pages']:
  file=page+'.html';s=original(file)
  if static or page in ['index','myth-busters']:
   # Export only public English labels, including fragments rendered by the practice's scripts.
   uiStrings=set(labels) if page=='index' else set()
   if page=='myth-busters':uiStrings.update(myths)
   present={norm(html.unescape(t)) for t in re.findall(r'<span data-l10n="[\w.]+">([^<]+)</span>',s)}
   export=[]
   for t in sorted(uiStrings):
    assert not any(x in t for x in ['Example public','Example FAQ','Example service','12345','Title example','⟦','⟧','{{','}}','MBBS, MD','http://','https://','@'])
    if t in present and not static:continue
    export.append(add(t,'myths' if t in myths else 'interface'))
   if not static and export:
    assert '</body>' in s
    if '<div hidden inert data-language-sources>' in s:
     s=s.replace('<div hidden inert data-language-sources>\n','<div hidden inert data-language-sources>\n'+'\n'.join(export)+'\n',1)
    else:s=s.replace('</body>','<div hidden inert data-language-sources>\n'+'\n'.join(export)+'\n</div>\n</body>',1)
    update(file,s)
 if static:
  update('locales/en.json',json.dumps(ui,ensure_ascii=False,indent=2)+'\n')
  manifest=get(root/'drafts/language_manifest.json');en=manifest['languages']['en']
  en['uiHash']=hashlib.sha256(updates['locales/en.json'].encode()).hexdigest()
  manifest['sourceHash']=manifest['englishVersion']=en['version']=en['sourceHash']=hashlib.sha256((en['uiHash']+':'+en['doctorHash']).encode()).hexdigest()
  update('drafts/language_manifest.json',json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
 assert 'script/language-picker.js' in updates
 for key,t in updates.items():
  write(before/key,original(key));write(after/key,t)
 save(folder/'changes.json',list(updates.keys()))
 save(folder/'additions.json',{'interface':sorted(labels),'myths':sorted(myths)})
if __name__=='__main__':
 for n,d in docs.items():
  for mode in ['managed','static'] if d['static'] else ['managed']:revise(n,mode)
 print('ready')
