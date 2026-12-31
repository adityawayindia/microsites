from pathlib import Path as P
import re,json,sys
D=P(__file__).parent
m=P('artifacts/mondal-translation-1798540863743')
src=(m/'build.py').read_text('utf8')
common=src[:src.index('E=P(')]+src[src.index('def read(p)'):src.index('def clean(')]+'''
def clean(t):
 t=t.replace(doctor,'{{doctor_name}}')
 if demo and t==role:return '{{speciality}}'
 if not demo:t=t.replace('{{mci}}','{{registration_number}}').replace('{{date}}','{{effective_date}}')
 return t
'''+src[src.index('def binding('):src.index('def inject(')]
common=common.replace("if tag=='digidr-general-medicine-myths':", "if tag.startswith('digidr-') and 'myth' in tag:").replace("if n['skip']:continue","if n['skip'] or 'data-l10n' in a:continue").replace("if not attr:continue","if not attr:continue\n     if tag in ['title','option','meta'] and (n['kids'] or len(n['texts'])>1):continue")
common=common.replace("elif 'data-l10n-source' in attr and tag not in", "elif tag not in").replace("'<span class=\"locale-fragment\" data-l10n-source>'+raw", "'<span class=\"locale-fragment\"'+attr+'>'+raw")
common=common.replace("if len(n['texts'])==1 and (not n['kids'] or all(c['tag'] in ('i','svg') for c in n['kids'])):", "if len(n['texts'])==1 and not n['kids']:")
common=common.replace("if tag not in VOID:self.stack.append(n)","if tag not in VOID:self.stack.append(n)").replace('style script template noscript','style script noscript')
common=common.replace("if not re.search('[a-zA-Z]',t)", "if not re.search('[a-zA-Z]',t)")
common=common.replace("k=re.sub(", "k=re.sub(")
common=common.replace("if not t or re.fullmatch", "if not re.search('[a-zA-Z]',t) or re.fullmatch")
common=common.replace("return ' data-l10n-source'+attr", "return ' data-l10n-source'+attr")
common=common.replace("if not leaf:continue", "if not leaf or '{{#' in leaf and '{{/' not in leaf:continue")
(D/'common.py').write_text(common,'utf8')
for name in ['widget.js','dynamic.js','extra.txt']:(D/name).write_bytes((m/name).read_bytes())
(D/'booking.txt').write_text((m/'upgrade.py').read_text('utf8').split('block="""')[1].split('"""')[0],'utf8')

