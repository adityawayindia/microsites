from common import *
def cut_comments(s):return re.sub(r'<!--[\s\S]*?-->','',s)
def tag(s,rx):
 for m in re.finditer(r'<!--[\s\S]*?-->|'+rx,s,re.I):
  if not m[0].startswith('<!--'):return m
 raise ValueError(rx)
def slot(s,page,static,doctor,role,number,haswidget):
 p='./' if static else '{{path}}/'
 head='<link rel="stylesheet" href="'+p+'styles/language-picker.css">\n<script defer src="'+p+'script/language-picker.js"></script>\n'
 if static:head+=runtime(number)
 if haswidget:head+='<script defer src="'+p+'script/myths-language.js"></script>\n'
 h=tag(s,'</head>').start()
 s=s[:h]+head+s[h:]
 if static:doctor=html.escape(doctor);role=html.escape(role)
 facts='<div id="siteLanguageFacts" hidden data-doctor_name="'+doctor+'" data-speciality="'+role+'"'+('' if static else ' data-doctor_url="https://digidr.app/{{slug}}/" data-effective_date="{{date}}" data-registration_number="{{mci}}"')+'></div>\n'
 picker='<div class="language-picker" hidden>\n  <select id="siteLanguage" aria-label="Website language"></select>\n  <span id="languageStatus" role="status" aria-live="polite"></span>\n</div>\n'
 b=tag(s,r'<body\b[^>]*>').end()
 s=s[:b]+'\n'+facts+s[b:]
 pos=tag(s,r'<header\b[^>]*[\w-]+-header[^>]*>').end() if page in ['index','myth-busters'] else b+len(facts)+1
 s=s[:pos]+'\n'+picker+s[pos:]
 assert cut_comments(s).count('id="siteLanguage"')==1
 return s
def runtime(number):
 return '<script id="digidr-i18n-config" type="application/json">{"micrositeId":'+str(number)+',"manifestUrl":"./drafts/language_manifest.json","catalogBaseUrl":"./"}</script>\n<script defer src="./script/language.js"></script>\n'


