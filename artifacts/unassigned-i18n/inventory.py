"""Inventory current local candidates only. No website writes or network access."""
from collections import defaultdict, Counter
from pathlib import Path
import json
import re

OUT = Path(__file__).resolve().parent
ROOT = OUT.parents[1]
SKIP = {'live microsites', 'testing', '00_mythbuster', 'scripts', 'artifacts'}
SPECIALTY = re.compile(r'.+ \(\d+\)$')
ROOT_LIVE = {'microsite-arunoday-mondal', 'microsite-aditya-ruia'}
PENDING = ' (work pending)'


def normalize(site):
    name = site.name.casefold().removesuffix(PENDING)
    assigned = name.endswith('-assigned')
    name = name.removesuffix('-assigned')
    template = name.endswith('-param')
    return name.removesuffix('-param'), assigned, template


def candidates():
    for root in ROOT.iterdir():
        if not root.is_dir() or root.name.startswith('.') or root.name.casefold() in SKIP:
            continue
        if root.name.casefold().startswith('microsite-'):
            yield root
        elif SPECIALTY.fullmatch(root.name) or root.name.casefold() == 'dr. raj':
            for site in root.iterdir():
                if not site.is_dir():
                    continue
                if site.name.casefold().startswith(('microsite-', 'homeopathy-')) or (site/'index.html').is_file():
                    yield site


def natural(s):
    return tuple((0, int(t)) if t.isdigit() else (1, t) for t in re.split(r'(\d+)', s.casefold()))


def sort_key(entry):
    parent = Path(entry['static']).parent
    specialty = re.sub(r' \(\d+\)$', '', parent.name.casefold())
    if parent == Path('.'):
        specialty = re.sub(r'-(?:\d+|new)-(?:female|male)$', '', entry['n'].removeprefix('root-'))
    return (natural(specialty), natural(entry['n'].removeprefix('root-')), parent == Path('.'))


def inventory():
    groups = defaultdict(list)
    for site in candidates():
        key, assigned, template = normalize(site)
        groups[(site.parent, key)].append((site, assigned, template))
    pairs, exclusions = [], []
    for (parent, key), rows in groups.items():
        paths = sorted(site.relative_to(ROOT).as_posix() for site, _, _ in rows)
        src = [s for s, _, templ in rows if not templ]
        prm = [s for s, _, templ in rows if templ]
        reason = ''
        if any(a for _, a, _ in rows) or parent.name.casefold() == 'dr. raj':
            reason = 'assigned'
        elif parent == ROOT and key in ROOT_LIVE:
            reason = 'live'
        elif not src and len(prm) == 1:
            reason = 'template only, missing standalone source'
        elif not prm and len(src) == 1:
            reason = 'standalone only, missing template'
        elif len(src) != 1 or len(prm) != 1:
            reason = 'ambiguous pairing'
        elif not re.fullmatch(r'(?:microsite-[a-z0-9-]+|homeopathy-\d+)-(?:male|female)', key):
            reason = 'unknown naming convention'
        elif any(s.is_symlink() or s.resolve() != s or not (s/'index.html').is_file() for s, _, _ in rows):
            reason = 'missing index or indirect path'
        if reason:
            exclusions.append({'reason': reason, 'folders': paths})
            continue
        n = ('root-' if parent == ROOT else '') + key.removeprefix('microsite-')
        assert re.fullmatch(r'[a-z0-9-]+', n) and 'assign' not in n
        pairs.append({'n': n, 'static': src[0].relative_to(ROOT).as_posix(),
                      'path': prm[0].relative_to(ROOT).as_posix()})
    pairs.sort(key=sort_key)
    exclusions.sort(key=lambda row: natural(row['folders'][0]))
    assert len(set(p['n'] for p in pairs)) == len(pairs), 'key collision'
    assert len({p[f].casefold() for p in pairs for f in ('static', 'path')}) == 2*len(pairs)
    assert 2*len(pairs) + sum(len(x['folders']) for x in exclusions) == sum(map(len, groups.values()))
    return pairs, exclusions


if __name__ == '__main__':
    pairs, excluded = inventory()
    print(len(pairs), 'eligible pairs')
    print(Counter(row['reason'] for row in excluded))
    print('First', pairs[0])
    for name, content in [('pairs.json', pairs), ('excluded.json', excluded)]:
        (OUT/name).write_text(json.dumps(content, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')

