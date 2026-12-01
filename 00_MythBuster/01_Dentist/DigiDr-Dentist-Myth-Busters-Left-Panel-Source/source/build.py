from pathlib import Path
import argparse, json, shutil, subprocess, zipfile

base=Path(__file__).resolve().parent
src=base/'src'
dist=base/'dist'
dist.mkdir(exist_ok=True)
scripts=['core.js','art.js','demo-video-data.js','modules/e01.js','modules/e02-e05.js','modules/e06-e10.js']
styles=['core.css','art.css','modules/e01.css','modules/e02-e05.css','modules/e06-e10.css']
runtime='(function(){\n"use strict";\n'+'\n'.join((src/f).read_text() for f in scripts)+'\nLab.mount(document.getElementById("digidr-smile-ten"));\n})();\n'
(dist/'runtime.js').write_text(runtime)
subprocess.run(['node','--check',str(dist/'runtime.js')],check=True)
fragment='<style>\n'+'\n'.join((src/f).read_text() for f in styles)+'\n</style>\n'+(src/'shell.html').read_text()+'\n<script>\n'+runtime+'\n</script>\n'
assert fragment.lstrip().startswith('<style>')
assert len(fragment.encode())<1_000_000
standalone=(src/'standalone-head.html').read_text()+fragment+(src/'standalone-tail.html').read_text()
(dist/'index.html').write_text(standalone)
(dist/'DigiDr-Patient-Playground.html').write_text(standalone)
shutil.copy2(src/'digidr-smile-lab.js',dist/'digidr-smile-lab.js')
shutil.copy2(base/'embed-example.html',dist/'embed-example.html')
parser=argparse.ArgumentParser()
parser.add_argument('--inline',type=Path)
parser.add_argument('--package',action='store_true')
args=parser.parse_args()
if args.inline: args.inline.write_text(fragment)
if args.package:
    archive=dist/'DigiDr-Ten-Experiences-Source.zip'
    with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,9) as z:
        for name in ['DigiDr-Patient-Playground.html','digidr-smile-lab.js','embed-example.html']:
            z.write(dist/name,name)
        for p in sorted(src.rglob('*')):
            if p.is_file():z.write(p,'source/src/'+str(p.relative_to(src)))
        for name in ['build.py','embed-example.html','README.txt','sources-A.json','sources-B.json','sources-core.json','palette-source.json']:
            if (base/name).is_file():z.write(base/name,'source/'+name if name.endswith('.py') or name=='embed-example.html' else name)
        for p in sorted((base/'qa').glob('*')):
            if p.is_file() and p.suffix in ('.json','.cjs','.py'):z.write(p,'source/qa/'+p.name)
    with zipfile.ZipFile(archive) as z:assert z.testzip() is None
    print('Source package: '+str(archive))
print(json.dumps({'activities':10,'inline_bytes':len(fragment.encode()),'standalone_bytes':len(standalone.encode()),'media':'embedded original illustrated MP4; 18 seconds'}))
