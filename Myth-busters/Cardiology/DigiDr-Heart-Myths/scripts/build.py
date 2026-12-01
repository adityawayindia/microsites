#!/usr/bin/env python3
"""Dependency-free build: reusable script, standalone HTML and a source ZIP."""
from pathlib import Path
import argparse, base64, hashlib, json, re, zipfile

ROOT = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--microsite', type=Path, action='append', default=[],
                    help='Install the host-themed player in an existing microsite (repeatable).')
sites = parser.parse_args().microsite
for site in sites:
    if not (site / 'index.html').is_file() or not all((site / d).is_dir() for d in ('script', 'styles')):
        parser.error(f'Expected a microsite with index.html, script/ and styles/ at {site}')
DIST = ROOT / 'dist'
myths = json.loads((ROOT/'src/myths.json').read_text(encoding='utf-8'))
assert len(myths) == 11 and len({m['id'] for m in myths}) == 11
assert all(m['source']['url'].startswith('https://') for m in myths)
art = re.sub(r'\bexport\s+(?=(?:const|function|let|class)\b)', '', (ROOT/'src/art.js').read_text(encoding='utf-8'))
scene_copy = json.loads((ROOT/'src/scene-copy.json').read_text(encoding='utf-8'))
assert set(scene_copy) == {m['id'] for m in myths}
styles = [ROOT / 'src' / name for name in ('widget.css', 'refinement.css', 'collections.css')]
if sites:
    styles.append(ROOT / 'src/microsite.css')

def embedded_font(filename):
    return 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'assets' / filename).read_bytes()).decode()

values = {
    'SCENE_COPY': scene_copy,
    'DISPLAY_FONT_URL': embedded_font('Inter-Variable.woff2'),
    'MYTHS': myths,
    'STYLE': '\n'.join(sheet.read_text(encoding='utf-8') for sheet in styles),
    'FONT_URL': embedded_font('GeneralSans-Semibold.woff2'),
}
constants = ''.join(f'const {name}={json.dumps(value, ensure_ascii=False)};\n' for name, value in values.items())
bundle = '/* DigiDr Heart Myth Busters V5 — Top / Mine with a compact left-column invitation. */\n(() => {\n'+constants+art+'\nconst SCENE_CSS=sceneCSS;\n'+(ROOT/'src/widget.js').read_text(encoding='utf-8')+'\n})();\n'
if sites:
    for site in sites:
        target = site / 'script/digidr-heart-myths.js'
        target.write_bytes(bundle.encode('utf-8'))
        (site / 'script/heart-myths-invitation.js').write_bytes((ROOT / 'src/heart-myths-invitation.js').read_bytes())
        (site / 'styles/heart-myths.css').write_bytes((ROOT / 'src/microsite-page.css').read_bytes())
        print(target)
    raise SystemExit(0)

DIST.mkdir(exist_ok=True)
bundle_name = 'digidr-heart-myths.' + hashlib.sha256(bundle.encode()).hexdigest()[:12] + '.js'
for old_bundle in DIST.glob('digidr-heart-myths.*.js'):
    if old_bundle.name != bundle_name:
        old_bundle.unlink()
(DIST/bundle_name).write_text(bundle)
(DIST/'digidr-heart-myths.js').write_text(bundle)
head = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#2454ff"><title>DigiDr · Heart Myth Busters</title><meta name="description" content="11 heart myths. Big surprises. Explore illustrated cardiology myths, reveal evidence-based answers and save your own questions."><style>html{background:#fff}body{margin:0;background:#fff}digidr-heart-myths{display:block}.preview-version{max-width:1512px;margin:0 auto;padding:10px 32px;background:#eef3ff;border-bottom:1px solid #dce5f5;color:#3158a1;font:600 13px/1.5 system-ui;letter-spacing:.02em}.preview-version strong{color:#2454ff;margin-right:8px}noscript{display:block;max-width:700px;margin:80px auto;font:18px/1.6 system-ui;color:#142039;padding:25px}</style></head><body>
<digidr-heart-myths></digidr-heart-myths>
<noscript>This interactive myth explorer needs JavaScript. For heart-health education, visit the <a href="https://www.heart.org/">American Heart Association</a>.</noscript>
'''
script_tag='<script src="./'+bundle_name+'" defer></script>'
(DIST/'index.html').write_text(head+script_tag+'\n</body></html>')
standalone=head+'<script>\n'+bundle.replace('</script','<\\/script')+'\n</script></body></html>'
(DIST/'DigiDr-Heart-Myths.html').write_text(standalone)
(DIST/'DigiDr-Cardiologist-Myth-Busters-Left-Panel.html').write_text(standalone)
mobile = head.replace('<body>','<body style="background:#eef2fa;padding:20px 0">').replace('<digidr-heart-myths>','<div style="width:390px;max-width:100%;margin:auto;background:white"><digidr-heart-myths storage-key="mobile-review">').replace('</digidr-heart-myths>','</digidr-heart-myths></div>')
(DIST/'mobile-review.html').write_text(mobile+script_tag+'</body></html>')
embed = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Embedded Heart Myth Busters · Demo microsite</title><style>body{margin:0;background:#f1f4fa;color:#17243d;font:16px/1.5 system-ui}header{max-width:1000px;margin:auto;padding:24px 20px;display:flex;justify-content:space-between;align-items:center}header p{font-size:13px;color:#6d7b92}main{max-width:1000px;margin:0 auto 36px;background:#fff;border:1px solid #dce5f4;border-radius:28px;overflow:hidden}footer{text-align:center;color:#637594;font-size:14px;padding:0 20px 30px}</style></head><body><header><div><strong>Doctor microsite</strong><p>Example embedding surface</p></div><a href="./index.html">Open full preview</a></header><main><digidr-heart-myths storage-key="embed-example"></digidr-heart-myths></main><footer>Host styles stay outside the widget. The layout responds to its container.</footer><script src="./digidr-heart-myths.js" defer></script></body></html>'''
(DIST/'embed-example.html').write_text(embed.replace('./digidr-heart-myths.js','./'+bundle_name))
(DIST/'backend-adapter.js').write_text((ROOT/'src/backend-adapter.js').read_text(encoding='utf-8'))
with zipfile.ZipFile(DIST/'DigiDr-Cardiologist-Myth-Busters-Left-Panel-Source.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write(ROOT/'src/heart-myths-invitation.js', 'DigiDr-Heart-Myths/src/heart-myths-invitation.js')
    for name in ['README.md','src/microsite.css','src/microsite-page.css','src/widget.js','src/widget.css','src/refinement.css','src/collections.css','src/art.js','src/myths.json','src/scene-copy.json','src/backend-adapter.js','scripts/build.py','qa/cardio-top-mine.cjs','qa/cardio-fixture.cjs','qa/static-dom.cjs','qa/domparse.py','qa/cardio-top-mine-results.json','assets/GeneralSans-Semibold.woff2','assets/Inter-Variable.woff2','assets/Inter-LICENSE.txt','dist/index.html','dist/'+bundle_name,'dist/digidr-heart-myths.js','dist/DigiDr-Cardiologist-Myth-Busters-Left-Panel.html','dist/embed-example.html','dist/backend-adapter.js']:
        z.write(ROOT/name,'DigiDr-Heart-Myths/'+name)
(DIST/'DigiDr-Heart-Myths-Source.zip').write_bytes((DIST/'DigiDr-Cardiologist-Myth-Busters-Left-Panel-Source.zip').read_bytes())
print(json.dumps({'myths':len(myths),'bundle_bytes':len(bundle.encode()),'output':str(DIST),'source_zip_bytes':(DIST/'DigiDr-Heart-Myths-Source.zip').stat().st_size}))
