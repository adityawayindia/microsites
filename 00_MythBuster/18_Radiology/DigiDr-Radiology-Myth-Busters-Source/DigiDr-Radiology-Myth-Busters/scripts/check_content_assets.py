#!/usr/bin/env python3
"""Deterministic source/asset checks. No browser or pixel rendering."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
import hashlib
import json
import re
import subprocess
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT / 'src/myths.json').read_text())
expected = ['mri_radiation','radiation_residue','pregnancy','mri_metal','contrast_allergy','kidney_contrast','whole_body','better_scan','normal_scan','ultrasound_safety','biopsy']
checks = []
def check(name, condition):
    assert condition, name
    checks.append({'name':name,'status':'passed'})

check('Exactly 11 distinct topics in the requested editorial order', [m['id'] for m in data] == expected)
check('All myth headlines are statements rather than questions', all('?' not in m['myth'] and m['myth'].endswith('.') for m in data))
required = ['category','myth','hook','factTitle','factExplanation','takeaway','sceneTitle','sceneDescription']
check('Every card has a complete explanation, takeaway and scene caption', all(all(isinstance(m.get(k),str) and m[k].strip() for k in required) for m in data))
authorities = {'www.radiologyinfo.org','radiologyinfo.org','www.acr.org','www.rsna.org','pubs.rsna.org','www.fda.gov','www.nhs.uk','www.cancer.gov','www.cancer.org','www.niddk.nih.gov','www.kidney.org','www.nibib.nih.gov','medlineplus.gov','www.nice.org.uk','www.rcr.ac.uk','www.cancerresearchuk.org','www.nccih.nih.gov','www.nih.gov','www.iaea.org','www.cdc.gov'}
check('Every linked source uses HTTPS on an authoritative medical domain', all(urlparse(s['url']).scheme=='https' and urlparse(s['url']).netloc in authorities for m in data for s in m['sources']))
check('Primary sources are included in the visible source list', all(m['source'] in m['sources'] for m in data))
cards = {m['id']:m for m in data}
def copy_for(id):
    m=cards[id]
    return ' '.join(m.get(k,'') for k in ['factTitle','factExplanation','takeaway','careNote']).lower()
mri=copy_for('mri_radiation')
check('MRI explanation distinguishes ionizing radiation from magnetic safety screening', bool(re.search(r'ioniz|ionis',mri)) and 'magnet' in mri and bool(re.search(r'screen|safety|implant|device',mri)))
residue=copy_for('radiation_residue')
check('X ray and CT residue explanation separates nuclear medicine tracers', 'radioactiv' in residue and bool(re.search(r'nuclear|tracer',residue)) and bool(re.search(r'not|no |doesn.t|does not',residue)))
pregnancy=copy_for('pregnancy')
check('Pregnancy guidance is visible and preserves individual imaging decisions', bool(cards['pregnancy'].get('careNote')) and bool(re.search(r'tell|inform|discuss|team|staff',pregnancy)) and bool(re.search(r'benefit|risk|needed|necessary|individual',pregnancy)))
metal=copy_for('mri_metal')
check('MRI implant guidance requires a team check of the specific device and conditions', bool(cards['mri_metal'].get('careNote')) and bool(re.search(r'device|implant',metal)) and bool(re.search(r'model|specific|exact|condition',metal)) and bool(re.search(r'team|staff|radiolog|screen',metal)))
allergy=copy_for('contrast_allergy')
check('Shellfish card distinguishes contrast reactions and asks about previous reactions', bool(cards['contrast_allergy'].get('careNote')) and 'shellfish' in allergy and bool(re.search(r'prior|previous|past',allergy)) and bool(re.search(r'reaction|allerg',allergy)))
kidney=copy_for('kidney_contrast')
check('Contrast kidney risk remains individual with a visible history and care reminder', bool(cards['kidney_contrast'].get('careNote')) and 'kidney' in kidney and bool(re.search(r'risk|function|injury|disease',kidney)) and bool(re.search(r'type|depend|individual|team|condition',kidney)))
whole=copy_for('whole_body')
check('Routine whole body scanning is distinguished from appropriate screening', bool(re.search(r'screen',whole)) and bool(re.search(r'false|incidental|unnecessary|benefit|proven|evidence|not been shown|health outcomes',whole)) and bool(re.search(r'target|specific|recommend|risk|appropriate',whole)))
choice=copy_for('better_scan')
check('CT and MRI choices remain tied to the clinical question and patient', 'ct' in choice and 'mri' in choice and bool(re.search(r'question|condition|need|problem|clinical|situation',choice)))
normal=copy_for('normal_scan')
check('Normal scan explanation retains limits and symptom follow up', 'symptom' in normal and bool(re.search(r'persist|worsen|continue|new',normal)) and bool(re.search(r'not|cannot|limit|rule out|miss',normal)))
ultrasound=copy_for('ultrasound_safety')
check('Pregnancy ultrasound guidance retains trained medically indicated use', bool(re.search(r'train|qualifi|professional',ultrasound)) and bool(re.search(r'medical|clinical|indicat|needed',ultrasound)) and bool(re.search(r'unnecess|keepsake|souvenir|not|avoid|prudent',ultrasound)))
biopsy=copy_for('biopsy')
check('Imaging limits and possible tissue assessment remain explicit', bool(re.search(r'tissue|sample|biopsy',biopsy)) and bool(re.search(r'may|sometimes|often|some|not',biopsy)) and bool(re.search(r'clinician|team|doctor|radiolog|patholog|clinical context',biopsy)))


js = r'''
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.argv[1],'utf8').replace(/\bexport\s+(?=(?:const|function|let|class)\b)/g,'');
const ids=JSON.parse(process.argv[2]);
const out=vm.runInNewContext(src+';({scenes:'+JSON.stringify(ids)+'.flatMap(id=>[sceneFor(id,false),sceneFor(id,true)]),logos:[logoRadiology(),logoRadiology({decorative:false})],css:sceneCSS})');
process.stdout.write(JSON.stringify(out));
'''
art = json.loads(subprocess.run(['node','-e',js,str(ROOT/'src/art.js'),json.dumps(expected)],check=True,text=True,capture_output=True).stdout)
all_ids = []
for markup in art['scenes'] + art['logos']:
    node=ET.fromstring(markup)
    assert node.tag.endswith('svg') and node.attrib.get('viewBox')
    local_ids={el.attrib['id'] for el in node.iter() if 'id' in el.attrib}
    all_ids.extend(local_ids)
    for el in node.iter():
        for key,val in el.attrib.items():
            assert not key.lower().startswith('on')
            if key.endswith('href'): assert not val.startswith(('http:','https:','javascript:'))
        if 'aria-labelledby' in el.attrib:
            assert set(el.attrib['aria-labelledby'].split()) <= local_ids
check('All 22 scene states and both logo modes are valid self-contained SVG', len(art['scenes'])==22 and len(art['logos'])==2)
check('SVG accessible identifiers do not collide', len(all_ids)==len(set(all_ids)))
def normalize(markup):
    return re.sub(r'(?:id|aria-labelledby|data-state)="[^"]*"','',markup)
check('Each scene has distinct myth and answer markup', all(normalize(art['scenes'][i])!=normalize(art['scenes'][i+1]) for i in range(0,22,2)))
check('SVG motion is opt-in and reduced-motion aware', '[data-motion="on"]' in art['css'] and '[data-motion="off"]' in art['css'] and 'prefers-reduced-motion' in art['css'])

bundle=(ROOT/'dist/digidr-radiology-myths.js').read_text()
check('No stale specialty labels in the runtime bundle', all(t not in bundle.lower() for t in ['digidr-heart-myths','logoheart','the cardiology edition','the homeopathy edition','dental myth','the ophthalmology edition','logoeye','the gastroenterology edition','logogut','gut myths','digestive health','the psychiatry edition','digidr-psychiatry-myths','mental health myths','the pulmonology edition','logolungs','lung myths','digidr-neurology-myths','the neurology edition','logobrain','brain &amp; nerve myths','brain and nerve health myths','digidr-urology-myths','the urology edition','logourology','11 urology myths','urinary and reproductive health','digidr-oncology-myths','the oncology edition','logooncology','11 cancer myths']))
check('Default component has no network submission or tracking calls', not re.search(r'\bfetch\s*\(|sendBeacon\s*\(|XMLHttpRequest',bundle))
check('Built component includes the exact current content', all(m['myth'] in bundle and m['factTitle'] in bundle for m in data))

class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.runtime=[]; self.widgets=0; self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='digidr-radiology-myths': self.widgets+=1
        if tag=='script' and a.get('src'):self.runtime.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.runtime.append(a['href'])
        if tag=='img' and a.get('src'):self.runtime.append(a['src'])
standalone=Page((ROOT/'dist/DigiDr-Radiology-Myth-Busters.html').read_text())
check('Standalone HTML has one widget and no external runtime files', standalone.widgets==1 and not standalone.runtime)
for filename in ['index.html','embed-example.html']:
    page=Page((ROOT/'dist'/filename).read_text())
    check(filename+' uses one widget and existing local runtime assets', page.widgets==1 and all(not urlparse(ref).scheme and (ROOT/'dist'/ref).is_file() for ref in page.runtime))
with zipfile.ZipFile(ROOT/'dist/DigiDr-Radiology-Myth-Busters-Source.zip') as package:
    check('Source ZIP passes integrity check', package.testzip() is None)
    check('Portable package excludes Git and hosting identity', not any('/.git/' in n or '/.openai/' in n for n in package.namelist()))
report={'scope':'Source, content, build, SVG XML and archive checks. No rendering or browser validation.','passed':len(checks),'failed':0,'checks':checks,'bundle_sha256':hashlib.sha256(bundle.encode()).hexdigest()}
(ROOT/'qa/content-assets-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'failed':0,'svg_documents':24,'scope':report['scope']}))
