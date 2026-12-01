#!/usr/bin/env python3
"""Build the offline page, embeddable component, and portable source package."""
from pathlib import Path
import base64
import json
import re
import zipfile

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
DIST.mkdir(exist_ok=True)
myths = json.loads((ROOT / 'src/myths.json').read_text())
assert len(myths) == 11 and len({m['id'] for m in myths}) == 11
assert all(m['source']['url'].startswith('https://') for m in myths)
assert all('?' not in m['myth'] for m in myths)
art = re.sub(r'\bexport\s+(?=(?:const|function|let|class)\b)', '', (ROOT / 'src/art.js').read_text())
font = 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'assets/Inter-Variable.woff2').read_bytes()).decode()
styles = (ROOT / 'src/widget.css').read_text() + '\n' + (ROOT / 'src/refinement.css').read_text()
constants = 'const DISPLAY_FONT_URL=' + json.dumps(font) + ';\nconst FONT_URL=DISPLAY_FONT_URL;\n'
constants += 'const MYTHS=' + json.dumps(myths, ensure_ascii=False) + ';\nconst STYLE=' + json.dumps(styles) + ';\n'
bundle = '/* DigiDr Gastroenterology Myth Busters. Original inline SVG and local interactions. */\n(() => {\n'
bundle += constants + art + '\nconst SCENE_CSS=sceneCSS;\n' + (ROOT / 'src/widget.js').read_text() + '\n})();\n'
(DIST / 'digidr-gastroenterology-myths.js').write_text(bundle)
head = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#2454ff"><title>DigiDr · Gastroenterology Myth Busters</title><meta name="description" content="11 gut myths. Big surprises. Explore animated digestive health myths, reveal sourced explanations and save a myth for your next visit."><style>html{background:#fff;color:#142039}body{margin:0;background:#fff}digidr-gastroenterology-myths{display:block}noscript{display:block;max-width:700px;margin:60px auto;padding:24px;font:18px/1.6 system-ui;color:#142039}</style></head><body>
<digidr-gastroenterology-myths></digidr-gastroenterology-myths>
<noscript>This interactive myth explorer needs JavaScript. Visit the <a href="https://www.niddk.nih.gov/health-information/digestive-diseases">NIDDK</a> for digestive health information.</noscript>
'''
(DIST / 'index.html').write_text(head + '<script src="./digidr-gastroenterology-myths.js" defer></script>\n</body></html>')
(DIST / 'DigiDr-Gastroenterology-Myth-Busters.html').write_text(head + '<script>\n' + bundle.replace('</script', '<\\/script') + '\n</script></body></html>')
(DIST / 'DigiDr-Gastroenterology-Myths.json').write_text(json.dumps(myths, ensure_ascii=False, indent=2) + '\n')
embed = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gastroenterology Myth Busters · Microsite embedding example</title><style>body{margin:0;background:#f2f5ff;color:#142039;font:16px/1.6 system-ui}header,footer{max-width:1240px;margin:auto;padding:24px}header{display:flex;align-items:center;justify-content:space-between;gap:20px}header p{margin:2px 0;color:#60708a;font-size:14px}a{color:#2454ff}main{max-width:1320px;margin:0 auto 32px;border:1px solid #dce5f4;border-radius:26px;background:white}footer{font-size:14px;color:#60708a}digidr-gastroenterology-myths{display:block}@media(max-width:600px){header{align-items:start;flex-direction:column}main{border-radius:0}}</style></head><body><header><div><strong>Patient learning</strong><p>Example section inside a doctor microsite</p></div><a href="./index.html">Open full preview</a></header><main><digidr-gastroenterology-myths storage-key="embed-example"></digidr-gastroenterology-myths></main><footer>The widget responds to its container. Its styles remain separate from the rest of the microsite.</footer><script src="./digidr-gastroenterology-myths.js" defer></script></body></html>'''
(DIST / 'embed-example.html').write_text(embed)
(DIST / 'embed-snippet.html').write_text('''<!-- Place this element in the patient education section. Use a unique key per doctor. -->
<digidr-gastroenterology-myths storage-key="YOUR-DOCTOR-SLUG"></digidr-gastroenterology-myths>
<script src="/assets/digidr-gastroenterology-myths.js" defer></script>
''')
(DIST / 'backend-adapter.js').write_text((ROOT / 'src/backend-adapter.js').read_text())
package_files = ['README.md', 'src/widget.js', 'src/widget.css', 'src/refinement.css', 'src/art.js', 'src/myths.json', 'src/backend-adapter.js', 'scripts/build.py', 'assets/Inter-Variable.woff2', 'assets/Inter-LICENSE.txt', 'dist/index.html', 'dist/digidr-gastroenterology-myths.js', 'dist/DigiDr-Gastroenterology-Myth-Busters.html', 'dist/DigiDr-Gastroenterology-Myths.json', 'dist/embed-example.html', 'dist/embed-snippet.html', 'dist/backend-adapter.js']
package_files += ['scripts/check_content_assets.py']
package_files += [str(p.relative_to(ROOT)) for p in (ROOT / 'docs').glob('*') if p.is_file()]
package_files += [str(p.relative_to(ROOT)) for p in (ROOT / 'qa').glob('*') if p.is_file() and p.suffix in {'.py', '.cjs', '.mjs', '.json', '.md'}]
with zipfile.ZipFile(DIST / 'DigiDr-Gastroenterology-Myth-Busters-Source.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for name in package_files:
        z.write(ROOT / name, 'DigiDr-Gastroenterology-Myth-Busters/' + name)
print(json.dumps({'myths':len(myths), 'bundle_bytes':len(bundle.encode()), 'output':str(DIST), 'source_zip_bytes':(DIST / 'DigiDr-Gastroenterology-Myth-Busters-Source.zip').stat().st_size}))
