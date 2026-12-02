import json, sys, os
from pathlib import Path
sys.path.insert(0, os.path.join(os.environ['TEMP'], 'digidr-dental34-python'))
from PIL import Image
root=Path(__file__).resolve().parents[2]
n=int(sys.argv[1]); gender='male' if n<33 else 'female'
entries=json.loads((Path(__file__).parent/f'assets-{n}.json').read_text())
for suffix in ['', '-param']:
    out=root/'Dentist'/f'microsite-dentist-{n}-{gender}{suffix}'/'assets'
    for entry in entries:
        image=Image.open(entry['source']).convert('RGB')
        maxsize=(800,1100) if entry['kind']=='portrait' else (1600,1000) if entry['kind']=='hero' else (1000,800)
        image.thumbnail(maxsize)
        name=('doctor' if entry['kind']=='portrait' else entry['kind'])+f'-{n}.webp'
        image.save(out/name,'WEBP',quality=86,method=6)
        entry['file']=name
    (out/'IMAGE-SOURCES.txt').write_text('Original assets generated with the built-in OpenAI imagegen tool, 2 December 2026.\nFictional doctor and illustrative practice data; replace with approved real data before publication.\nAll non-gallery photography is unique to this microsite and its corresponding parameterized copy.\nGallery images reused from Dentist 30 under the requested gallery exception; original generation provenance in that site.\nSystem chatbot icon is the mandated shared DigiDr asset. Site favicon and video icon are original code-native SVGs in this site palette.\n\n'+json.dumps(entries,ensure_ascii=False,indent=2),encoding='utf8')
    print(out)
