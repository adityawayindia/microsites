from pathlib import Path
import re,sys
D=Path(__file__).parent
sites=['microsite-arunoday-mondal','microsite-arunoday-mondal-param','LIVE MICROSITES/arunoday-mondal']
targets=[D/name for name in ['preview','assigned','local','release']]
msg="""    const msg = source => {
      const text = window.micrositeLanguage?.message?.('header', source) || source;
      if (text !== source) return text;
      // Only for picker captions missing from earlier catalogs. Options still come from DigiDr.
      const captions = {
        hi: {'Read in:':'भाषा:', 'Website language':'वेबसाइट की भाषा', 'Translation notice':'अनुवाद संबंधी सूचना'},
        bn: {'Read in:':'ভাষা:', 'Website language':'ওয়েবসাইটের ভাষা', 'Translation notice':'অনুবাদ সংক্রান্ত বিজ্ঞপ্তি'}
      };
      return captions[document.documentElement.lang]?.[source] || source;
    };
"""
block="""  // English has a separate verb so the phone header can shorten the CTA.
  // Other languages must use the same complete phrase as the accessible label.
  const booking = header?.querySelector('#openBookingBtn .booking-label');
  if (booking?.textContent.trim() === 'Book Appointment') {
    const original = [...booking.childNodes];
    booking.setAttribute('translate','no');
    function syncBooking() {
      const phrase = booking.parentElement.getAttribute('aria-label');
      if (phrase && phrase !== 'Book Appointment') booking.textContent = phrase;
      else if (booking.firstChild !== original[0]) booking.replaceChildren(...original);
    }
    document.addEventListener('site-language-change',syncBooking);
    syncBooking();
  }

  // Some managed catalogs publish the doctor's exact text without a display_facts group.
  // Keep explicit display spellings when present and never replace a changed profile.
  const facts = document.getElementById('siteLanguageFacts')?.dataset;
  function syncProfile() {
    const api = window.micrositeLanguage;
    if (!api?.setMessage || document.documentElement.lang === 'en') return;
    for (const el of document.querySelectorAll('[data-l10n-fact="doctor_name"],[data-l10n-fact="speciality"]')) {
      const source = facts?.[el.dataset.l10nFact];
      if (!source || el.childElementCount || el.textContent !== source || api.message('profile',source) === source) continue;
      api.setMessage(el,'profile',source);
      // On the next switch let the runtime check the current display facts first.
      delete el.dataset.messageGroup;
      delete el.dataset.messageSource;
    }
  }
  document.addEventListener('site-language-change',syncProfile);
  syncProfile();

"""
for i,root in enumerate(targets):
 p=root/'script/language-picker.js'
 old=D/(root.name+'-v1.js')
 if not old.exists():old.write_bytes(p.read_bytes())
 s=old.read_bytes().decode()
 s,n=re.subn(r'    const msg = source => .*?(?=    const setLabel)',lambda m:msg,s,flags=re.S)
 assert n==1
 s=s.replace('  const sticky = header || host;',block+'  const sticky = header || host;')
 assert s.count('function syncBooking')==1
 assert p.read_bytes() in [old.read_bytes(),s.encode()]
 p.write_bytes(s.encode())
 if '--apply' in sys.argv and i<3:
  dest=Path(sites[i])/'script/language-picker.js'
  assert dest.read_bytes() in [old.read_bytes(),p.read_bytes()]
  dest.write_bytes(p.read_bytes())

