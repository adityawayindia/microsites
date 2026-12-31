from common import *
roles=dict(zip('Endocrinology / Diabetology|Ayurvedic|Dentist|Gastroenterologist|General Medicine|General Physician|Gynaecology|Homeopathy|Nephrology|Neuro psychiatrist|Neurology|Neurosurgeon|Oncologist|Ophthalmologist|Orthopedist|Pediatrician|Plastic Surgeon|Rheumatologist|Unani|Urologist|Gynaecologist|Neurologist|Orthopedic Surgeon|Ayurvedic Physician|Neuropsychiatrist|Unani Physician|Nephrologist'.split('|'),'अंतःस्राव एवं मधुमेह रोग|आयुर्वेद|दंत चिकित्सक|पाचन रोग विशेषज्ञ|सामान्य चिकित्सा|सामान्य चिकित्सक|स्त्री रोग|होम्योपैथी|गुर्दा रोग|तंत्रिका मनोचिकित्सक|तंत्रिका विज्ञान|न्यूरोसर्जन|कैंसर विशेषज्ञ|नेत्र रोग विशेषज्ञ|हड्डी रोग विशेषज्ञ|बाल रोग विशेषज्ञ|प्लास्टिक सर्जन|गठिया रोग विशेषज्ञ|यूनानी चिकित्सा|मूत्र रोग विशेषज्ञ|स्त्री रोग विशेषज्ञ|तंत्रिका रोग विशेषज्ञ|हड्डी रोग सर्जन|आयुर्वेदिक चिकित्सक|तंत्रिका मनोचिकित्सक|यूनानी चिकित्सक|गुर्दा रोग विशेषज्ञ'.split('|')))
names="""अजय कुमार मिश्रा
अक्षय तांदले
अमित कुमार
अनिल मोहन मिश्रा
अनुराग चौधरी
अविनाश कुमार
बैद्यनाथ सहाय रंजन
भवानी शंकर प्रधान
चंद्रशेखर पात्रो
देबदीप चौधरी
देबाशीष नंदा
दीपक डाबकारा
देओनिस खेस
अशोक एस गौड़ा
हरप्रसाद मोहंती
हिमाद्री पॉल
जगदानंद होता
जैस्मिन बिसोई
कमलेश मिश्रा
कवीन्द्र प्रसाद सरभाई
किरण सिलवाल
लोपामुद्रा महापात्र
लवली कुमारी
मोनल गर्ग
नवाब मो. दिलावर हसन
नीरव राडा
प्रयाशी पाणिग्रही
प्रीति गुप्ता
राजेश कुमार साहू
आलापन मुखर्जी
अपूर्व आनंद मुखर्जी
बाकुल सरकार
जयदीप बिस्वास
प्रवीण कुमार
रिया मंडल
रॉबिन एस चौधरी
सहेली बिस्वास
समीरन सिन्हा
शुभम माइती
सोहेल मंडल
सुकृति मुखर्जी
सुमन कल्याण सेन
तन्मय बराई
सव्यसाची बसु
समीक्षा मिश्रा
समीर शाह
समीरन दास
संतनु कुमार साहू
सौरभ गोयल
सिद्धांत बेहरा
सिद्धार्थ कतरुका
सौम्य गोल्डर
सौम्य कांत मिश्रा
सृष्टि सामंतराय
सुभाष चंद्र सामल
शुभश्री शुभ्रज्योति
सुलिप्त कुमार मोहंती
सुमन कुमार पात्र
स्वदेश पटनायक
उदय प्रसाद नंदा
उज्ज्वल मित्तल
विनीत राज""".splitlines()
staticNames='आरव मेनन|मीरा शाह|मिहिर मेहता|आदित्य राव|राघव सिन्हा|अनन्या नायर|करण मेहता|काव्या शाह|समीरन सिन्हा|देवेंद्र शाह|अर्जुन कुलकर्णी|रोहन अय्यर|समीर कुरैशी|विवेक नायर'.split('|')
def lexicon():
 d={}
 for f in ['microsite-aditya-ruia','Dr. Raj/microsite-intensivist-2-male-assigned',D/'kit']:
  root=P(f)
  en=get(root/'locales/en.json');hi=get(root/'drafts/locales/hi.json')
  for group,records in en.items():
   for key,source in records.items():
    target=hi.get(group,{}).get(key)
    if target and re.search('[\u0900-\u097f]',target) and len(source)<140 and not re.search(r'Dr\.|\{\{|[0-9]{4}|https:|Ruia|Sharma|Kumar|Example|@',source,re.I):d[source]=target
 d.update({'Services':'सेवाएँ','Research':'शोध','Contact':'संपर्क','Mythbuster':'मिथक और तथ्य','Myth Busters':'मिथक और तथ्य','Mythbusters':'मिथक और तथ्य','Dr Login':'डॉक्टर लॉगिन','Doctor Login':'डॉक्टर लॉगिन','Book Appointment':'अपॉइंटमेंट बुक करें','Appointment':'अपॉइंटमेंट','Back to Home':'होम पर वापस जाएँ','Privacy Policy':'गोपनीयता नीति','Terms of Service':'सेवा की शर्तें','Terms of Use':'उपयोग की शर्तें','Qualification:':'योग्यता:','Languages:':'भाषाएँ:','Languages':'भाषाएँ','Practising since':'प्रैक्टिस शुरू की','MCI Regd No:':'एमसीआई पंजीकरण संख्या:','Read in:':'भाषा:','Website language':'वेबसाइट की भाषा','Call':'कॉल करें','Next myth':'अगला मिथक','Previous':'पिछला','Discover the facts':'तथ्य जानें','Reveal the facts':'तथ्य देखें','Myth':'मिथक','Top':'शीर्ष','Mine':'मेरे प्रश्न','MYTH BUSTED':'मिथक का सच','THE MYTH':'मिथक','Coming soon.':'जल्द आ रहा है।','Show all 4':'सभी 4 दिखाएँ','Show all 11':'सभी 11 दिखाएँ','A LITTLE CURIOSITY':'थोड़ी जिज्ञासा','One tap. A clearer picture.':'एक टैप में बेहतर समझ।','Upvote':'वोट दें','Sources:':'स्रोत:','Explore again':'फिर से देखें','Next discovery':'अगला तथ्य','Hide facts':'तथ्य छिपाएँ','Back to first':'पहले पर जाएँ','Share':'साझा करें','Share Profile':'प्रोफ़ाइल साझा करें','Reading':'पठन','Your myths':'आपके मिथक'})
 d.update(roles)
 return d

