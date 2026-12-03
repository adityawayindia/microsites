"""CDN-only typography shared by the current pages and their build script."""
import re

ICONS = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css'

def font_url(number):
    families = {35:'Outfit:wght@100..900&family=Manrope:wght@200..800',36:'Sora:wght@100..800&family=Inter:wght@100..900',37:'DM+Sans:wght@100..900&family=Plus+Jakarta+Sans:wght@200..800',38:'Bricolage+Grotesque:wght@200..800&family=DM+Sans:wght@100..900'}[number]
    return 'https://fonts.googleapis.com/css2?family=' + families + '&family=Inter:wght@100..900&display=swap'

def page_fonts(text, number):
    # Replace either the old local icon link or the reference's CDN typography.
    text = re.sub(r'<link\b[^>]*href="https://fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*', '', text)
    links = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
             '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
             '<link rel="stylesheet" href="' + font_url(number).replace('&', '&amp;') + '">\n'
             '<link rel="stylesheet" href="' + ICONS + '">')
    text, count = re.subn(r'<link rel="stylesheet" href="(?:[^"]*styles/icons\.css|' + re.escape(ICONS) + r')">', lambda _: links, text)
    if count != 1:
        raise ValueError('Expected exactly one icon stylesheet')
    return text

def widget_fonts(text):
    text = re.sub(r'const (?:DISPLAY_FONT_URL|FONT_URL)="[^"]*";\s*', '', text)
    start = text.find("  if ('FontFace' in window")
    end = text.find('  class DentistMyths', start)
    if start < 0 or end < 0:
        raise ValueError('Expected the original embedded font loader')
    text = text[:start] + '  // Inter is supplied by the page through Google Fonts.\n\n' + text[end:]
    return text.replace('DigiDr General', 'Inter').replace('DigiDr Display', 'Inter').replace(', FONT_URL.', '.')
