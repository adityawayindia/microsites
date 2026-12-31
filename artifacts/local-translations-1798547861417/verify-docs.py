from pathlib import Path as P
import sys,re,hashlib
d=P(sys.argv[1]);m=P('TRANSLATION_MODULE.md').read_text('utf8');ag=P('AGENTS.md').read_text('utf8')
f=dict(re.findall(r'^<!-- module-file: ([\w./-]+) -->\n~~~\w+\n([\s\S]*?)\n~~~$',m,re.M))
assert len(f)==16
assert {k:hashlib.sha256((s+'\n').encode()).hexdigest() for k,s in f.items()}==__import__('json').loads((d/'tested.json').read_text('utf8'))
headings={re.sub(r'[^\w -]','',h.lower()).replace(' ','-') for h in re.findall('^#+ (.+)$',m,re.M)}
anchors=set(re.findall(r'\]\(TRANSLATION_MODULE.md#([^)]+)\)',ag)+re.findall(r'\]\(#([^)]+)\)',m))
assert anchors<=headings,anchors-headings
assert m.count('~~~')%2==0
print(len(f),'tested files matched,',len(anchors),'distinct cross-references resolved')
