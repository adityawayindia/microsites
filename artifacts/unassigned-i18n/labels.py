"""Only public UI literals and static markup. Never collect runtime data or user content."""
from pathlib import Path
from html import unescape
import re
_QUOTED = re.compile(r"""'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\x60(?:\\.|[^\x60\\\n])*\x60""")
def extract(root):
    root=Path(root)
    result={}
    def add(text,group):
        t=' '.join(unescape(text).replace("\\'", "'").replace('\\"', '"').split())
        if not t or not re.search('[a-zA-Z]',t) or len(t)>700:return
        if re.search(r'[{}<>\x60@]|https?:|www\.|\\|=>|[;=]|[0-9]{7,}',t):return
        result.setdefault(t,group)
    prior=Path(__file__).resolve().parents[1]/'local-translations-1798547861417'/'extra.txt'
    for t in prior.read_text('utf-8-sig').split('[myths]')[0].splitlines():
        if t.startswith('['):g=t[1:-1]
        elif t and not t.startswith('Hi there!'):add(t,g)
    for g,ts in {
    'header':'WhatsApp|Call not enabled|WhatsApp not enabled|A public profile link is not configured yet.|Profile link copied.|Select and copy the profile link.',
    'home':'Online|Offline|NA|Phone number: NA|Email: NA|Registration No.|QR|Show doctor QR code|Close QR code|Share QR code|Download QR code|Back to QR code|Doctor profile QR code|KYD-QR Studio',
    'media':'Watch video|Play video|YouTube video|View this post from|on Facebook|View this post on Facebook',
    'gallery':'Previous image|Next image|Enlarged gallery image|Open gallery image|Practice photograph|Enlarge practice photograph|Open image:|Enlarge:',
    'booking':'Your appointment is confirmed.|Please join 5 minutes before your scheduled time. Check your email for details.|Your online consultation has been booked successfully.|Your Appointment is Confirmed!|Appointment Location:|Confirmation details have been sent to your registered email|Please arrive 15 minutes before your scheduled appointment to complete any necessary check-in.|Appointment confirmation|Change phone country.|Select Time Slot|I Agree|Please read the full notice to continue|Remove report|Compressing image|Preview|Error compressing image. Please try another file.',
    'calendar':'Sun|Mon|Tue|Wed|Thu|Fri|Sat|AM|PM'}.items():
        for t in ts.split('|'):add(t,g)
    def script(name):
        f=root/'script'/(name+'.js')
        return f.read_text('utf-8-sig') if f.is_file() else ''
    for name,g in [('index','booking'),('profile-qr','home'),('profile-share','header'),('chatbot','chatbot'),('sample-media','media'),('publications-videos','media'),('practice-guide','guide'),('banner-module','header'),('header-fit','header')]:
        js=script(name)
        if not js:continue
        if 'Hello ${fullName},' in js:add('Hello','booking')
        js=re.sub(r'(?m)^\s*//[^\n]*|/\*[\s\S]*?\*/','',js)
        for m in re.finditer(r"""(?:aria-label|placeholder|alt|title)="([^"\n]+)"|>([^<>\n]{1,500})<""",js):
            t=(m[1] or m[2]).strip()
            if re.match(r'[A-Z]',t) and not re.search(r'[()+*]',t):add(t,g)
        for line in js.splitlines():
            if line.strip().startswith(('console.', 'throw ')):continue
            for literal in _QUOTED.finditer(line):
                t=literal[0][1:-1].strip()
                if re.match(r"^(?:Please |Choose |Date cannot |Phone validation |Your |You |Hi |Hello|Thanks |Sorry|The assistant |Read [MmLl]|View [MmLl]|Play video|No slots|Select |Uploading|Compressing|Download|File size|Only |Close |Copy |Invalid |Appointments |Appointment confirmation|Unable |Try again|Share |Loading |Previous |Next |Open |Practice photograph|Enlarge |Discuss )",t):
                    add(t,g)
                elif re.search(r"""(?:\.textContent\s*=|\.replaceWith\(|\.title\s*=|\.alt\s*=|summary\.append\(|['"]aria-label['"],|WELCOME_MSG\s*=|BOT_NAME\s*=|alert\()\s*$""",line[:literal.start()]) and re.match('[A-Z]',t):add(t,g)
        if name=='chatbot':
            bot=re.search(r"""BOT_NAME\s*=\s*['"]([^'"\n]+)['"]""",js)
            if bot:add(bot[1]+' chat window',g)
    raw=re.sub(r'<!--[\s\S]*?-->','',(root/'index.html').read_text('utf-8-sig'))
    if script('practice-guide'):
        topics=re.findall(r'''class=["']examination-note["'][^>]*>[\s\S]*?<h3\b[^>]*>([\s\S]*?)</h3>''',raw)
        for topic in topics:add('Discuss this topic: '+re.sub('<[^>]*>','',topic).strip(),'guide')
        for i in range(len(topics)+1):
            if topics:add(f'{i} of {len(topics)} selected','guide')
        for t in ['Discuss this topic','Discuss this topic:','of','selected']:add(t,'guide')
    for block in re.findall(r'<li\b[^>]*class="video-widget[^"]*"[^>]*>([\s\S]*?)</li>',raw):
        title=re.search(r'<iframe\b[^>]*\btitle="([^"]*)"',block)
        label=re.search(r'data-play-label="([^"]*)"',block)
        if label:add(label[1],'media')
        if title:
            add(title[1],'media')
            add((label[1] if label else 'Play video')+' — '+title[1],'media')
    for attr in re.findall(r'(?:aria-label|alt)="([^"]+)"',raw):
        if re.match(r'^(Open |Enlarge|Practice photograph|Gallery )',attr):add(attr,'gallery')
    return result

