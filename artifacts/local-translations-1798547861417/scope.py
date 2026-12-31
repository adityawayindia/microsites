from common import *
from collections import Counter
docs=get(D/'docs.json')
extensions=Counter();summary={}
for n,doc in docs.items():
 folder=D/'sites'/n
 assert (folder/'confirmed.json').exists(),n
 for kind in (['managed','static'] if doc['static'] else ['managed']):
  stage=folder/kind
  meta=get(stage/'meta.json');root=P(meta['root']);audit=get(stage/'audit.json')
  assert not audit['notes'],(n,audit['notes'])
  assert len(audit['cards'])==meta['count']
  assert len(get(stage/'check.json')['views'])==11
  local=get(stage/'files.json')
  summary[meta['root']]={}
  for file in local:
   assert (root/file).read_bytes()==(stage/'patch'/file).read_bytes(),(n,file)
   extensions[file]+=1
   summary[meta['root']][file]=hashlib.sha256((root/file).read_bytes()).hexdigest()
   if file.endswith('.html'):
    s=read(root/file);base=read(stage/'baseline'/file)
    assert s.count('id="siteLanguage"')==s.count('id="siteLanguageFacts"')==1,(n,file)
    assert '<div class="language-picker" hidden>' in s
    assert s.count('id="digidr-i18n-config"')==int(kind=='static')
    assert s.count('script/language.js')==int(kind=='static')
    if kind=='managed':
     assert '{{path}}/styles/language-picker.css' in s and '{{path}}/script/language-picker.js' in s
     assert not re.search('local-example|drafts/language_manifest.json|डॉ\\.',s) or re.search('डॉ\\.',base)
    if file=='myth-busters.html' and meta['count']:
     assert 'data-i18n-myths' in s and 'script/myths-language.js' in s
    # Remove translation additions and compare the original markup and copy.
    original=re.sub(r'<link rel="stylesheet" href="[^"]*/styles/language-picker.css">\n(?:<script[^\n]+</script>\n)+(?=</head>)','',s)
    original=re.sub(r'\n<div id="siteLanguageFacts" hidden [^>]*></div>\n','',original)
    original=re.sub(r'\n<div class="language-picker" hidden>\n  <select id="siteLanguage"[^>]*></select>\n  <span id="languageStatus"[^>]*></span>\n</div>\n','',original)
    original=re.sub(r'<div hidden inert data-language-sources>[\s\S]*?</div>\n','',original)
    original=re.sub(r'<span class="locale-fragment" data-l10n[^>]*>([^<]*)</span>',lambda m:m[1],original)
    original=re.sub(r' data-(?:l10n|i18n-myths)[\w-]*(?:="[^"]*")?','',original)
    if original!=base:
     k=next((i for i in range(min(len(original),len(base))) if original[i]!=base[i]),min(len(original),len(base)))
     raise ValueError((n,file,original[k:k+120],base[k:k+120]))
   elif local[file] is not None:
    assert file=='script/header-fit.js'
   elif kind=='managed':assert file in ['styles/language-picker.css','script/language-picker.js','assets/google-translate-attribution.svg','script/myths-language.js'],file
  assert not (root/'script/language-picker.js').read_text('utf8').find('900001')>=0
print(extensions)
save(D/'local-file-hashes.json',summary)

