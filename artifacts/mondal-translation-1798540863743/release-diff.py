from pathlib import Path
import difflib,hashlib,json
D=Path(__file__).parent
files=['index.html','myth-busters.html','privacy-policy.html','terms-of-service.html','script/header-fit.js','script/language-picker.js','styles/language-picker.css','script/myths-language.js','assets/google-translate-attribution.svg']
lines=[]
for f in files:
 a,b=D/'before'/f,D/'release'/f
 old=a.read_bytes().decode() if a.exists() else ''
 new=b.read_bytes().decode()
 lines.extend(difflib.unified_diff(old.splitlines(True),new.splitlines(True),fromfile='a/'+f if a.exists() else '/dev/null',tofile='b/'+f))
(D/'arunoday-mondal-translation.diff').write_bytes(''.join(lines).encode())
print(len(lines), 'diff lines')
