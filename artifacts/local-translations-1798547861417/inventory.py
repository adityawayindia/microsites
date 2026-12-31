from pathlib import Path as P
import re,json,collections,sys
D=P(__file__).parent
docs=json.loads((D/'docs.json').read_text('utf8'))
a=P('artifacts/dr-login-audit-20261229')
pages=[json.loads(l) for l in (a/'checks.jsonl').read_text('utf-8-sig').splitlines()]
for i in json.loads((a/'urls.json').read_text('utf-8-sig')):
 k=P(i['folder']).name.removesuffix('-param')
 if k not in docs:continue
 row=next(r for r in pages if r['url']==i['url'])
 docs[k].update(url=i['url'],slug=i['url'].split('/')[-1],header=(row.get('header') or row.get('title') or '-').splitlines()[:2])
z=set()
for n,i in docs.items():
 p=P(i['path'])
 s=(p/'index.html').read_text('utf-8-sig')
 css=(p/'styles/style.css').read_text('utf-8-sig')
 props=re.findall(r'--([a-z-]+)\s*:',css.split('}',1)[0])
 line=re.search(r'--(brand-dark|sky-dark|brand|iv-deep)\s*:\s*([^;]+);',css)
 k=i['widget']
 if k:
  js=(p/'script'/k).read_text('utf8')
  m=re.search(r'const (CATALOGUE|MYTHS)\s*=\s*(\[.*?\]);\s*$',js,re.M)
  try:
   data=json.loads(m[2]); i['count']=len(data)
   key=str(list(data[0]))
   if key not in z:print('keys',n,key);z.add(key)
  except Exception as ex:print('widget',n,ex)
 print(n,'|'.join(i.get('header',[])),i.get('count','-'),'/'.join([t for t in ('brand-dark','sky-dark','iv-deep','brand','surface') if t in props]),line[2][:18] if line else '')
(D/'docs.json').write_text(json.dumps(docs,ensure_ascii=False,indent=1),'utf8')
md=P('TRANSLATION_MODULE.md').read_text('utf-8')
for f,src in re.findall(r'^<!-- module-file: ([\w./-]+) -->\n~~~\w+\n([\s\S]*?)\n~~~$',md,re.M):
 path=D/'kit'/f; path.parent.mkdir(exist_ok=True,parents=True);path.write_text(src+'\n','utf8',newline='\n')


