from pathlib import Path as P
import re,json
T=P(__file__).resolve().parent
D=T.parent/'local-translations-1798547861417'
m=P('TRANSLATION_MODULE.md').read_text('utf-8-sig')
blocks=re.findall(r'^<!-- module-file: ([\w./-]+) -->\n~~~\w+\n([\s\S]*?)\n~~~$',m,re.M)
assert len(blocks)==16
for f,s in blocks:
 p=T/'kit'/f
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_bytes((s+'\n').encode())
for f in ['common.py','header.css','header.js']:
 (T/f).write_bytes((D/f).read_bytes())
src=(D/'build.py').read_text('utf-8')
(T/'insert.py').write_text('from common import *\n'+src[src.index('def cut_comments'):src.index('def widgetdata')],'utf-8')
print('extracted module')

