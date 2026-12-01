#!/usr/bin/env python3
"""Build the self-contained Homeopathy Myth Busters component and source package."""
from pathlib import Path
import base64, hashlib, json, re, zipfile

ROOT=Path(__file__).resolve().parent.parent
DIST=ROOT/'dist'
DIST.mkdir(exist_ok=True)
myths=json.loads((ROOT/'src/myths.json').read_text())
assert len(myths)==11 and len({m['id'] for m in myths})==11
assert all(m.get('mythClaim')==m.get('headline') and '?' not in m['mythClaim'] and 'question' not in m for m in myths)
assert all(m.get('verdict')=='Myth' for m in myths)
assert all(m.get('ageLabel') and m.get('reviewStatus') for m in myths)
assert all(m.get('safetyTitle') for m in myths if m.get('safetyNote'))
assert all(m.get('sources') and all(s['url'].startswith('https://') for s in m['sources']) for m in myths)
scene_copy=json.loads((ROOT/'src/scene-copy.json').read_text())
assert set(scene_copy)=={m['id'] for m in myths}
art=re.sub(r'\bexport\s+(?=(?:const|function|let|class)\b)','',(ROOT/'src/art.js').read_text())
style='\n'.join((ROOT/'src'/name).read_text() for name in ['widget.css','refinement.css','collections.css','homeopathy.css'])
font='data:font/woff2;base64,'+base64.b64encode((ROOT/'assets/GeneralSans-Semibold.woff2').read_bytes()).decode()
display_font='data:font/woff2;base64,'+base64.b64encode((ROOT/'assets/Inter-Variable.woff2').read_bytes()).decode()
constants='\n'.join('const '+name+'='+json.dumps(value,ensure_ascii=False)+';' for name,value in [('MYTHS',myths),('SCENE_COPY',scene_copy),('STYLE',style),('FONT_URL',font),('DISPLAY_FONT_URL',display_font)])
bundle='/* DigiDr Homeopathy Myth Busters — Top / Mine, animated SVG, isolated embedding. */\n(()=>{\n'+constants+'\n'+art+'\nconst SCENE_CSS=sceneCSS;\n'+(ROOT/'src/widget.js').read_text()+'\n})();\n'
bundle_name='digidr-homeopathy-myths.'+hashlib.sha256(bundle.encode()).hexdigest()[:12]+'.js'
for old in DIST.glob('digidr-homeopathy-myths.*.js'):
    if old.name!=bundle_name:old.unlink()
(DIST/bundle_name).write_text(bundle)
(DIST/'digidr-homeopathy-myths.js').write_text(bundle)
head='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#2454ff"><title>DigiDr · Homeopathy Myth Busters</title><meta name="description" content="11 Homeopathy myths. Discover evidence-linked answers with animated illustrations, save your questions, and explore at your own pace."><style>html,body{margin:0;background:#fff}digidr-homeopathy-myths{display:block}noscript{display:block;max-width:700px;margin:80px auto;font:18px/1.6 system-ui;color:#142039;padding:25px}</style></head><body>
<digidr-homeopathy-myths></digidr-homeopathy-myths>
<noscript>This interactive myth explorer needs JavaScript. For general education about Homeopathy, visit <a href="https://www.nccih.nih.gov/health/homeopathy">NCCIH</a>.</noscript>
'''
(DIST/'index.html').write_text(head+'<script src="./'+bundle_name+'" defer></script></body></html>')
standalone=head+'<script>\n'+bundle.replace('</script','<\\/script')+'\n</script></body></html>'
(DIST/'DigiDr-Homeopathy-Myth-Busters.html').write_text(standalone)
(DIST/'DigiDr-Homeopathy-Myths.json').write_text(json.dumps(myths,ensure_ascii=False,indent=2)+'\n')
(DIST/'backend-adapter.js').write_text((ROOT/'src/backend-adapter.js').read_text())
embed='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Embedded Homeopathy Myth Busters</title><style>body{margin:0;background:#f1f4fa;color:#17243d;font:16px/1.5 system-ui}header{max-width:1100px;margin:auto;padding:24px 20px;display:flex;justify-content:space-between;gap:20px;align-items:center}header p{font-size:14px;color:#6d7b92}main{max-width:1100px;margin:0 auto 36px;background:#fff;border:1px solid #dce5f4;border-radius:28px;overflow:hidden}footer{text-align:center;color:#637594;font-size:14px;padding:0 20px 30px}</style></head><body><header><div><strong>Doctor microsite</strong><p>Homeopathy · Component embedding example</p></div><a href="./index.html">Open full preview</a></header><main><digidr-homeopathy-myths storage-key="clinic-homeopathy"></digidr-homeopathy-myths></main><footer>The component responds to the space available in your microsite.</footer><script src="./digidr-homeopathy-myths.js" defer></script></body></html>'''
(DIST/'embed-example.html').write_text(embed)
files=[ROOT/'README.md',ROOT/'scripts/build.py']
for folder in ['src','assets','docs','qa']:
    files.extend(p for p in sorted((ROOT/folder).rglob('*')) if p.is_file() and '__pycache__' not in p.parts and p.suffix!='.pyc')
files.extend(DIST/name for name in ['index.html',bundle_name,'digidr-homeopathy-myths.js','DigiDr-Homeopathy-Myth-Busters.html','DigiDr-Homeopathy-Myths.json','embed-example.html','backend-adapter.js'])
archive=DIST/'DigiDr-Homeopathy-Myth-Busters-Source.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,9) as z:
    for p in files:z.write(p,Path('DigiDr-Homeopathy-Myth-Busters')/p.relative_to(ROOT))
print(json.dumps({'myths':len(myths),'bundle_bytes':len(bundle.encode()),'standalone_bytes':len(standalone.encode()),'source_zip_bytes':archive.stat().st_size,'runtime_dependencies':0}))
