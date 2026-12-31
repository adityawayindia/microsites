from common import *
docs=get(D/'docs.json')
hashes=get(D/'local-file-hashes.json')
style="/* Keep the mobile picker below the verification strip when both share the sticky header. */\n.rays-topbar > .rays-top-strip:not([hidden]) ~ .site-header.read-active.read-away {top:auto}\n"
path='styles/language-picker.css'
changes=[]
for n,doc in docs.items():
 if not doc['static'] or n!=sys.argv[1]: continue
 for v in ('managed','static'):
  a=D/'sites'/n/v
  root=P(get(a/'meta.json')['root']);src=root/path;stage=a/'patch'/path
  assert src.read_bytes()==stage.read_bytes()
  assert hashlib.sha256(src.read_bytes()).hexdigest()==hashes[root.as_posix()][path]
  original=read(src)
  assert '.rays-topbar' not in original
  assert 'class="rays-topbar"' in read(root/'index.html')
  rule='@media (max-width:640px) {\n  .site-header.read-active .read-in-bar {width:100%}'
  assert original.count(rule)==1
  updated=original.replace(rule,rule+'\n  '+style.strip().replace('\n','\n  '))
  changes.append((src,stage,original,updated))
assert len(changes)==2
for src,stage,original,updated in changes:
 if '--save' in sys.argv:
  assert read(src)==original and read(stage)==original
  write(stage,updated);write(src,updated)
print('Rays picker styles',len(changes),'saved' if '--save' in sys.argv else 'dry run')

