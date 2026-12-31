from inventory import *
from backup import backup
n='sameeran-sinha'
d=docs[n]
assert d['slug']==n and not (R/n/'verified.json').exists()
d.update(slug='samiran-sinha',url='https://digidr.app/samiran-sinha')
auth()
p=plan(n)
print(p['public'],p['state'])
assert p['public']['title']=='Dr. Samiran Sinha | Ayurvedic Physician' and p['folder']==d['slug']
save(R/n/'plan.json',p)
backup(p)

