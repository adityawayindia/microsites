"""Build a dependency-free Worker, portable preview, and reviewable source package."""
from pathlib import Path
import json, shutil, subprocess, zipfile, importlib.util

base = Path(__file__).resolve().parent
src = base / 'src' / 'myths11'
dist = base / 'dist'
dist.mkdir(exist_ok=True)
artifacts = base / 'artifacts'
artifacts.mkdir(exist_ok=True)
myths = json.loads((src/'data.json').read_text())
assert len(myths)==11 and len({m['id'] for m in myths})==11
styles = (src/'style.css').read_text()+'\n'+(src/'redesign.css').read_text()
head = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#2458f6"><meta name="description" content="Explore 11 surprising dental claims, discover sourced explanations and suggest the next myth to investigate."><title>Myth Busters — Smile Lab | DigiDr</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='20' fill='%23ffd84d'/%3E%3Cpath d='m32 12 5 15 15 5-15 5-5 15-5-15-15-5 15-5z' fill='%232458f6'/%3E%3C/svg%3E"><style>html{background:#edf2fb}body{margin:0;padding:24px 16px 40px} @media(max-width:580px){body{padding:0;background:white}}</style></head><body>'''
tail = '</body></html>'
runtime_base = 'const Lab={};\nconst MYTHS='+json.dumps(myths,ensure_ascii=False)+';\n'+(src/'art.js').read_text()+'\n'
pages = {}
for mode in ('live','demo'):
    runtime = '(function(){"use strict";\n'+runtime_base+(src/(mode+'.js')).read_text()+'\n'+(src/'client.js').read_text()+'\n})();'
    runtime_path = dist / ('runtime-myths-'+mode+'.js')
    runtime_path.write_text(runtime)
    subprocess.run(['node','--check',str(runtime_path)],check=True)
    fragment = '<style>\n'+styles+'\n</style>\n'+(src/'shell.html').read_text().replace('__MODE__',mode)+'\n<script>\n'+runtime.replace('</script','<\\/script')+'\n</script>\n'
    pages[mode] = head+fragment+tail
    if mode=='demo':
        (artifacts/'DigiDr-Dental-Myths.html').write_text(pages[mode])
        (dist/'preview.html').write_text(pages[mode])
    else:
        (dist/'index.html').write_text(pages[mode])

# Preserve the earlier ten-experience collection, with its own source build.
legacy_scripts=['core.js','art.js','demo-video-data.js','modules/e01.js','modules/e02-e05.js','modules/e06-e10.js']
legacy_styles=['core.css','art.css','modules/e01.css','modules/e02-e05.css','modules/e06-e10.css']
legacy_src=base/'src'
legacy_runtime='(function(){"use strict";\n'+'\n'.join((legacy_src/p).read_text() for p in legacy_scripts)+'\nLab.mount(document.getElementById("digidr-smile-ten"));\n})();'
legacy_fragment='<style>\n'+'\n'.join((legacy_src/p).read_text() for p in legacy_styles)+'\n</style>\n'+(legacy_src/'shell.html').read_text()+'\n<script>\n'+legacy_runtime+'\n</script>'
legacy=(legacy_src/'standalone-head.html').read_text()+legacy_fragment+(legacy_src/'standalone-tail.html').read_text()
(dist/'collection.html').write_text(legacy)

# Apply the attached V4 deck format while retaining the previous review tools.
review_page = pages['live']
(dist/'review.html').write_text(review_page)
spec = importlib.util.spec_from_file_location('dentist_final_build',base/'src'/'dentist-final'/'build.py')
final_builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(final_builder)
final = final_builder.build(dist)
pages = {'live':final['live'],'demo':final['preview']}
(dist/'index.html').write_text(pages['live'])
(dist/'preview.html').write_text(pages['demo'])
(artifacts/'DigiDr-Dentist-Myth-Busters-Final.html').write_text(final['standalone'])
(artifacts/'DigiDr-Dentist-Myth-Busters-Top-Mine.html').write_text(final['standalone'])
(artifacts/'DigiDr-Dentist-Myth-Busters-Left-Panel.html').write_text(final['standalone'])
(artifacts/'DigiDr-Dental-Myths.html').write_text(final['standalone'])
(artifacts/'digidr-dentist-myths.js').write_text(final['bundle'])
(artifacts/'dentist-embed-example.html').write_text(final['embed'].replace(final['bundle_name'],'digidr-dentist-myths.js'))
(artifacts/'dentist-backend-adapter.js').write_text(final['adapter'])

(dist/'server').mkdir(exist_ok=True)
worker = (src/'server.js').read_text()+'\nconst MYTHS='+json.dumps(myths,ensure_ascii=False)+';\n'
for name,value in [('PAGE',pages['live']),('PREVIEW',pages['demo']),('REVIEW',review_page),('COLLECTION',legacy),('EMBED',(src/'embed.js').read_text()),('DENTIST_BUNDLE',final['bundle']),('DENTIST_BUNDLE_NAME',final['bundle_name']),('DENTIST_ADAPTER',final['adapter']),('DENTIST_EMBED',final['embed'])]:
    worker+='const '+name+'='+json.dumps(value,ensure_ascii=False)+';\n'
worker+=(src/'worker-shell.js').read_text()
(dist/'server'/'index.js').write_text(worker)
(dist/'.openai').mkdir(exist_ok=True)
shutil.copy2(base/'.openai'/'hosting.json',dist/'.openai'/'hosting.json')
if (dist/'.openai'/'drizzle').exists():shutil.rmtree(dist/'.openai'/'drizzle')
shutil.copytree(base/'drizzle',dist/'.openai'/'drizzle')
subprocess.run(['node','--check',str(dist/'server'/'index.js')],check=True)
shutil.copy2(src/'embed.js',artifacts/'digidr-dental-myths.js')

with zipfile.ZipFile(artifacts/'DigiDr-Dental-Myths-Source.zip','w',zipfile.ZIP_DEFLATED,9) as z:
    z.write(artifacts/'DigiDr-Dental-Myths.html','DigiDr-Dental-Myths.html')
    for name in ['DigiDr-Dentist-Myth-Busters-Final.html','DigiDr-Dentist-Myth-Busters-Top-Mine.html','digidr-dentist-myths.js','dentist-embed-example.html','dentist-backend-adapter.js']:
        z.write(artifacts/name,name)
    z.write(base/'launch-docs'/'DENTIST-FINAL.md','README.md')
    for directory in ['src','db','drizzle','launch-docs','qa','scripts','.openai']:
        for p in sorted((base/directory).rglob('*')):
            if p.is_file() and '__pycache__' not in p.parts and p.suffix not in ['.pyc','.sqlite']:
                z.write(p,'source/'+str(p.relative_to(base)))
    for filename in ['build-myths.py','build.py','package.json','drizzle.config.ts','README.txt','embed-example.html']:
        if (base/filename).exists():z.write(base/filename,'source/'+filename)
shutil.copy2(artifacts/'DigiDr-Dental-Myths-Source.zip',artifacts/'DigiDr-Dentist-Myth-Busters-Final-Source.zip')
shutil.copy2(artifacts/'DigiDr-Dental-Myths-Source.zip',artifacts/'DigiDr-Dentist-Myth-Busters-Top-Mine-Source.zip')
shutil.copy2(artifacts/'DigiDr-Dental-Myths-Source.zip',artifacts/'DigiDr-Dentist-Myth-Busters-Left-Panel-Source.zip')
with zipfile.ZipFile(artifacts/'DigiDr-1000-Person-Survey-Kit.zip','w',zipfile.ZIP_DEFLATED,9) as z:
    for p in sorted((base/'launch-docs'/'survey').rglob('*')):
        if p.is_file() and '__pycache__' not in p.parts and p.suffix!='.pyc':z.write(p,p.relative_to(base/'launch-docs'/'survey'))
for archive in artifacts.glob('*.zip'):
    with zipfile.ZipFile(archive) as z:assert z.testzip() is None
print(json.dumps({'myths':len(myths),'live_html_bytes':len(pages['live'].encode()),'preview_bytes':len(pages['demo'].encode()),'worker_bytes':len(worker.encode()),'survey_responses':0,'runtime_dependencies':0}))
