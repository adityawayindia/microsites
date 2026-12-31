from pathlib import Path
import os, sys, shutil
sys.path.insert(0,str(Path(os.environ['TEMP'])/'digidr-dental34-python'))
from PIL import Image
p=Path('Gynaecology/microsite-gynaecology-22-male/assets');p.mkdir(exist_ok=True)
shutil.copy2('Gynaecology/microsite-gynaecology-13-male/assets/doctor-33.jpg',p/'doctor.jpg')
im=Image.open('C:/Users/Lenovo/.codex/generated_images/01a23ab4-f389-72e2-a6d8-8123c062016b/exec-19f15857-c927-4da9-9545-acb39abf3adf.png');im.thumbnail((1200,1000));im.convert('RGB').save(p/'about.jpg',quality=89,optimize=True)
for f in Path('Gynaecology/microsite-gynaecology-21-male/assets').glob('gallery-*'):shutil.copy2(f,p/f.name)
shutil.copy2('Gynaecology/microsite-gynaecology-21-male/assets/youtube-play.svg',p/'youtube-play.svg')
