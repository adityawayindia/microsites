"""Build the self-contained Dentist custom element from the supplied Heart V4 format."""
from pathlib import Path
import base64
import hashlib
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parent


def build(output):
    output = Path(output)
    output.mkdir(parents=True, exist_ok=True)
    myths = json.loads((ROOT / 'myths.json').read_text())
    scenes = json.loads((ROOT / 'scene-copy.json').read_text())
    assert len(myths) == 11 and {m['id'] for m in myths} == set(scenes)
    assert all(m['sources'] and all(s['url'].startswith('https://') for s in m['sources']) for m in myths)
    art = re.sub(r'\bexport\s+(?=(?:const|function|let|class)\b)', '', (ROOT / 'art.js').read_text())
    styles = '\n'.join((ROOT / name).read_text() for name in ['widget.css', 'refinement.css', 'dental.css'])
    constants = {
        'MYTHS': myths,
        'SCENE_COPY': scenes,
        'STYLE': styles,
        'FONT_URL': 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'assets/GeneralSans-Semibold.woff2').read_bytes()).decode(),
        'DISPLAY_FONT_URL': 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'assets/Inter-Variable.woff2').read_bytes()).decode(),
    }
    bundle = '/* DigiDr Dentist Myth Busters — final V4 format adaptation. */\n(() => {\n'
    bundle += '\n'.join('const ' + name + '=' + json.dumps(value, ensure_ascii=False) + ';' for name, value in constants.items())
    bundle += '\n' + art + '\nconst SCENE_CSS=sceneCSS;\n' + (ROOT / 'widget.js').read_text() + '\n})();\n'
    filename = 'digidr-dentist-myths.' + hashlib.sha256(bundle.encode()).hexdigest()[:12] + '.js'
    for old in output.glob('digidr-dentist-myths.*.js'):
        if old.name != filename:
            old.unlink()
    (output / filename).write_text(bundle)
    (output / 'digidr-dentist-myths.js').write_text(bundle)
    subprocess.run(['node', '--check', str(output / filename)], check=True)
    adapter = (ROOT / 'backend-adapter.js').read_text()
    (output / 'dentist-backend-adapter.js').write_text(adapter)
    head = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#2454ff"><title>Dental Myth Busters | DigiDr</title><meta name="description" content="11 dental myths. Big surprises. Explore animated dental stories, reveal sourced answers and suggest the next myth."><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%23FFDA4D'/%3E%3Cpath d='M31 15C18 6 9 16 14 30L19 49Q23 57 27 39Q32 32 37 39Q42 57 46 49L51 30C56 15 44 6 33 15Z' fill='white' stroke='%232454ff' stroke-width='3'/%3E%3C/svg%3E"><style>html,body{margin:0;background:#fff}digidr-dentist-myths{display:block}.release-note{max-width:1512px;box-sizing:border-box;margin:auto;padding:10px 28px;background:#f1f5ff;color:#50637f;font:500 12px/1.6 system-ui}.release-note strong{color:#2454ff;margin-right:8px}noscript{display:block;max-width:700px;margin:60px auto;padding:24px;font:18px/1.6 system-ui;color:#142039}</style></head><body>
'''
    noscript = '<noscript>This interactive dental explorer needs JavaScript. Visit <a href="https://www.mouthhealthy.org/">ADA MouthHealthy</a> for dental education.</noscript>'
    preview_shell = head + '<div class="release-note"><strong>DENTIST EDITION</strong> Interactive preview · Local votes and saved questions</div><digidr-dentist-myths storage-key="dentist-final-preview"></digidr-dentist-myths>' + noscript
    live_shell = head + '<div class="release-note"><strong>PRIVATE DESIGN PREVIEW</strong> Dental explanations awaiting dentist approval</div><digidr-dentist-myths mode="live" storage-key="dentist-final-live"></digidr-dentist-myths>' + noscript
    external = '<script src="./' + filename + '" defer></script>'
    init = '''<script src="./dentist-backend-adapter.js" defer></script><script>window.addEventListener('DOMContentLoaded',()=>{customElements.whenDefined('digidr-dentist-myths').then(()=>{const widget=document.querySelector('digidr-dentist-myths');widget.setTransport(DigiDrDentist.createTransport()).catch(()=>{});});});</script>'''
    live = live_shell + external + init + '</body></html>'
    preview = preview_shell + external + '</body></html>'
    standalone = preview_shell + '<script>\n' + bundle.replace('</script', '<\\/script') + '\n</script></body></html>'
    embed = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dentist Myth Busters · Microsite embed</title><style>body{margin:0;background:#f2f5fc;color:#142039;font:16px/1.6 system-ui}header{max-width:1100px;margin:auto;padding:24px}header p{margin:4px 0 0;font-size:14px;color:#5c6d88}main{max-width:1100px;margin:0 auto 32px;background:#fff;border:1px solid #dae4f5;border-radius:26px;overflow:hidden}@media(max-width:600px){header{padding:18px}main{border-radius:18px}}</style></head><body><header><strong>Doctor microsite</strong><p>DigiDr dental education · Embedded component preview</p></header><main><digidr-dentist-myths storage-key="dentist-embed-example"></digidr-dentist-myths></main>'''+external+'</body></html>'
    (output / 'dentist-embed-example.html').write_text(embed)
    (output / 'DigiDr-Dentist-Myth-Busters-Final.html').write_text(standalone)
    return {
        'live': live, 'preview': preview, 'standalone': standalone, 'embed': embed,
        'bundle': bundle, 'bundle_name': filename, 'adapter': adapter,
    }


if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'dist')
    args = parser.parse_args()
    result = build(args.output)
    (args.output / 'index.html').write_text(result['preview'])
    print(json.dumps({'myths': 11, 'bundle_bytes': len(result['bundle'].encode()), 'output': str(args.output)}))
