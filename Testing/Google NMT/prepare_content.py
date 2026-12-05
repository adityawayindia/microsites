"""Export public doctor text from rendered parameterized HTML, without API calls.

Run against English backend output, never the unrendered Mustache template.
Translation targets only explicit localization hooks, not booking inputs or scripts.
"""
from __future__ import annotations
import argparse
import hashlib
from html.parser import HTMLParser
from pathlib import Path
import re
import shutil
from translation_utils import read_json, save_json

ROOT = Path(__file__).resolve().parent
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}


class PublicContent(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.values = []
        self.facts = {}

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get('id') == 'siteLanguageFacts':
            self.facts = {key[5:]: value for key, value in attrs.items() if key.startswith('data-')}
        for key in attrs:
            if key.startswith('data-l10n-source-'):
                self.values.append(attrs.get(key[len('data-l10n-source-'):], ''))
        if tag == 'br': self.handle_data(' ')
        if tag not in VOID:
            self.stack.append((tag, 'data-l10n-source' in attrs, []))

    def handle_startendtag(self, tag, attributes):
        self.handle_starttag(tag, attributes)
        if tag not in VOID: self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if not self.stack: return
        current, marked, parts = self.stack.pop()
        if current != tag: raise ValueError(f'Unbalanced rendered HTML: {current} / {tag}')
        if marked: self.values.append(''.join(parts))

    def handle_data(self, data):
        for _, marked, parts in self.stack:
            if marked: parts.append(data)


def prepare(pages: list[Path], output: Path, site: Path | None = None) -> int:
    labels = (site or ROOT / 'microsite-testing-male-param') / 'locales/en.json'
    if not labels.is_file():
        raise ValueError(f'Missing English interface catalog: {labels}')
    values, facts = [], None
    for page in pages:
        text = page.read_text(encoding='utf-8-sig')
        if '{{' in text:
            raise ValueError(f'{page}: render backend placeholders before exporting.')
        parser = PublicContent()
        parser.feed(text)
        if not parser.facts.get('doctor_url'):
            raise ValueError(f'{page}: missing rendered siteLanguageFacts.')
        if facts is not None and facts != parser.facts:
            raise ValueError('All pages must belong to the same doctor and English profile.')
        facts = parser.facts
        values.extend(parser.values)
    if facts.get('speciality'): values.append(facts['speciality'])
    fields = {}
    for value in values:
        value = re.sub(r'\s+', ' ', value).strip()
        if not value: continue
        # Keep identity/contact facts as tokens, outside machine translation.
        for key, fact in sorted(facts.items(), key=lambda pair: -len(pair[1])):
            if fact and key != 'speciality': value = value.replace(fact, '{{' + key + '}}')
        if re.fullmatch(r'\{\{\w+\}\}', value): continue
        key = 'text_' + hashlib.sha256(value.encode('utf-8')).hexdigest()[:20]
        fields[key] = value
    fact_path = output / 'content/doctor_facts.json'
    if fact_path.exists() and read_json(fact_path).get('doctor_url') != facts['doctor_url']:
        raise ValueError('Use a separate output directory for each doctor.')
    save_json(output / 'content/doctor.en.json', {'doctor': fields})
    save_json(fact_path, facts)
    if not (output / 'content/doctor_display.json').exists():
        save_json(output / 'content/doctor_display.json', {})
    (output / 'locales').mkdir(parents=True, exist_ok=True)
    destination = output / 'locales/en.json'
    if labels.resolve() != destination.resolve():
        shutil.copyfile(labels, destination)
    return len(fields)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--html', type=Path, nargs='+', required=True,
                        help='Rendered English home, privacy and terms HTML files.')
    parser.add_argument('--output', type=Path, required=True, help='Doctor-specific translation package directory.')
    parser.add_argument('--site', type=Path, help='Template folder containing the matching English interface catalog.')
    args = parser.parse_args()
    try:
        count = prepare(args.html, args.output, args.site)
    except (ValueError, OSError) as error:
        parser.exit(1, f'ERROR: {error}\n')
    print(f'Prepared {count} public text fields in {args.output}. No translation API calls made.')
