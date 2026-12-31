"""Static English catalog export for DigiDr's open-shadow Myth Busters widgets.

Only literals from the supplied widget source are read. Never executes a widget,
reads browser state, or consumes a visitor's claim, message, reply or draft.
"""
import html
import json
import re


_ILLUSTRATIONS = re.compile(r'\bconst\s+(\w*[Ll]abels|\w+_SCENES)\s*=\s*\{(.*?)\};',re.S)
_CAPTION = re.compile(r"""['"]?([\w.-]+)['"]?\s*:\s*(['"])((?:\\.|(?!\2)[^\r\n])+?)\2""")
_SVG_TITLE = re.compile(r"""<(?:title|desc)\b[^>]*>([^<>$\x60{}'"]+)</(?:title|desc)>""")
_DATA = re.compile(r'\bconst\s+(CATALOGUE|MYTHS|SCENE_COPY)\s*=\s*(?=[\[{])')
_COUNT = re.compile(
    r"\$\{(?:this\.myths|MYTHS)\.length\}|"
    r"'\s*\+\s*(?:this\.myths|MYTHS)\.length\s*\+\s*'"
)
_VISIBLE = re.compile(r'\bselectMyths\(\s*CATALOGUE\s*,\s*(\d+)\s*\)')
_ATTR = re.compile(r'\b(?:aria-label|aria-roledescription|title|placeholder|alt|data-tooltip)="([^"<>$\\{}\n\']+)"')
# Template literals, string concatenations, and their static leaves adjacent
# to injected icons. Never include JS expressions or interpolation delimiters.
_TEXT = re.compile(r"""(?:>|\}|'|\x60)([A-Za-z0-9 \n][^<>'$\x60\\{}"\n]*)(?=<|\$\{|\x60|')""")
_LITERAL = re.compile(r"""(?:'|\x60)((?:[A-Z]|\d+ myths)[^'"\x60\r\n<>$\\{}]*)(?:'|\x60)""")
_NONCOPY = {
    'ArrowLeft','ArrowRight','Home','End','Enter','Escape','Space','Tab',
    'Replaying the','Remove upvote from','Myth busted.','of','span',
    'this topic as worth exploring','Show all','Pick any of the',
    'Connect the widget before setting its transport.',
    'Transport requires state(), vote(id, voted), and submit(data).',
}
_FIELDS = (
    'category','question','myth','mythClaim','headline','hook','ageLabel',
    'verdict','factTitle','factExplanation','analysis','takeaway','reviewStatus',
    'safetyTitle','safetyNote','careNote','sceneTitle','sceneDescription',
)


def _norm(s):
    return ' '.join(s.split())


def _ui(part, count):
    """Capture each count-dependent caption in both preview and full decks."""
    part = _COUNT.sub(str(count), part)
    for m in _ATTR.finditer(part):
        yield html.unescape(m[1])
    for m in _TEXT.finditer(part):
        end = part[m.end():m.end()+1]
        if m[0][0] not in '>}' and end not in '<$':
            continue
        text = _norm(html.unescape(m[1]))
        if (re.match(r'(?:[A-Z]|\d+ [A-Za-z]|differently\.$)',text)
                and not re.search(r'&&|\|\||(?:this|window)\.|===?|[+()]',text)
                and text not in _NONCOPY):
            yield text
    # Text-only branches of ternaries, modal headings, notifications,
    # fixed errors and privacy copy (including the two separate notices).
    for m in _LITERAL.finditer(part):
        text = _norm(m[1])
        if len(text)>1 and text not in _NONCOPY and not re.search(r'&&|\|\||(?:this|window)\.|===?',text):
            yield text


def extract(js):
    """Return (cards, English strings) in stable order. Fail closed on unknown decks."""
    data = {}
    for m in _DATA.finditer(js):
        data[m[1]] = json.JSONDecoder().raw_decode(js,m.end())[0]
    cards = data.get('CATALOGUE',data.get('MYTHS'))
    if not isinstance(cards,list) or not cards or len({c['id'] for c in cards}) != len(cards):
        raise ValueError('Missing or ambiguous Myth Busters card inventory')
    texts = {}
    def add(text):
        if isinstance(text,str):
            t = _norm(text)
            if re.search('[A-Za-z]',t) and not t.startswith(('https:','http:','www.')):
                texts[t] = None

    for card in cards:
        for field in _FIELDS:
            add(card.get(field))
        for src in (card.get('sources') or []) + [card.get('source')]:
            if not isinstance(src,dict) or not src.get('label'):
                continue
            t = src['label']
            add(t)
            if 'Read the source:' in js:
                add('Read the source: '+t)
            if 'publisher=' in js:
                add(t.split(' · ')[0])
        title = card.get('factTitle')
        verdict = card.get('verdict')
        if verdict:
            add(verdict.upper() if verdict!='Myth' else 'MYTH BUSTED')
            if title:
                add(verdict+'. '+title)
        if title and 'Myth busted.' in js:
            add('Myth busted. '+title)
        if 'Replaying the ' in js and card.get('category'):
            add('Replaying the '+card['category'].lower()+' scene.')
        if card.get('safetyBeforeReveal') and card.get('safetyNote'):
            question = card.get('question') or card.get('mythClaim') or card.get('myth')
            if question:
                add(question+' '+card['safetyNote'])
                if card.get('safetyTitle'):
                    add(question+' '+card['safetyTitle']+'. '+card['safetyNote'])

    for scene in data.get('SCENE_COPY',{}).values():
        for field in ('questionTitle','questionDetail','answerTitle','answerDetail'):
            add(scene.get(field))
    # The illustration's SVG title/description are independent of the
    # figcaption. Read the label map or title/description keys only, never
    # editor notes, scene drawing commands, paths or animation properties.
    ids = {str(card['id']) for card in cards}
    for variable, block in _ILLUSTRATIONS.findall(js):
        wanted = {'title','description'} if variable.endswith('_SCENES') else ids
        for key,quote,value in _CAPTION.findall(block):
            if key in wanted:
                add(re.sub(r"""\\(['"\\])""",r'\1',value))
    for value in _SVG_TITLE.findall(js):
        add(html.unescape(value))
    if 'When to get help' in js:
        add('When to get help')
    component = re.search(r'\bclass\s+\w+\s+extends\s+HTMLElement\b',js)
    if not component:
        raise ValueError('Unknown Myth Busters component')
    part = js[component.start():]
    counts = {len(cards)}
    counts.update(int(x) for x in _VISIBLE.findall(js))
    if 'this.myths' in part and 'MYTHS.slice(' in part:
        counts.update(range(1,len(cards)+1))
    for count in sorted(counts):
        for text in _ui(part,count):
            add(text)
    for word in ('Myth','Answer to myth','of','MYTH','BUSTERS','Upvote','Upvoted',
                 'Preview rank','Vote rank','upvote','upvotes','slide',
                 'When to get help','MYTH BUSTED'):
        if word in part:
            add(word)
    if 'this topic as worth exploring' in part:
        add('Upvote this topic as worth exploring')
        add('Remove upvote from this topic as worth exploring')
    return cards, list(texts)

