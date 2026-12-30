#!/usr/bin/env python3
"""A page to read for a native speaker: all Italian of one course and its scenes, with the English next to it.

  python3 tools/italian.py pizza          makes _preview_italian_pizza.html
  python3 tools/italian.py shared         the sentences for Practise, the 300 common words, the phrases, the phrases of the day and the lines for every kind of place
"""
import html, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check as C
PAIR = [('it', 'en'), ('ask', 'askEn'), ('ask', 'en'), ('target', 'ask'), ('answer', 'ask'), ('stmt', 'en'), ('line', 'en'), ('say', 'sayEn'), ('fact', 'factEn'), ('title', 'titleEn'), ('why', 'whyEn'), ('good', 'goodEn'), ('solved', 'solvedEn')]

def walk(x, out):
    if isinstance(x, dict):
        if isinstance(x.get('ex'), str) and '|' in x['ex']: out.append(tuple(x['ex'].split('|')[:2]))
        for a, b in PAIR:
            if isinstance(x.get(a), str) and isinstance(x.get(b), str): out.append((x[a], x[b]))
        for k in ('pairs',):
            for p in x.get(k) or []:
                if len(p) > 1: out.append((p[0], p[1]))
        for k, a in (('clues', 'cluesEn'),): out += list(zip(x.get(k) or [], x.get(a) or []))
        if x.get('opts') and isinstance(x['opts'][0], str): out.append((' / '.join(x['opts']), ''))
        for k, v in x.items():
            if k != 'own': walk(v, out)
    elif isinstance(x, list):
        for y in x: walk(y, out)
    return out

def strings(t):
    """Italian and English stand next to each other in the scenes: "…", "…" or it: "…", en: "…" """
    s = r'"((?:[^"\\]|\\.)*)"'; t = re.sub(r'/\*.*?\*/', '', t, flags=re.S)
    return [(a, b) for a, b in re.findall(s + r',\s*(?:en: |\w+En: )?(?=' + s + ')', t) if ' ' in a and ' ' in b and not re.search(r'https?:|\.avif|CC BY|<svg', a + b)]

def main():
    if len(sys.argv) != 2: sys.exit(__doc__)
    c = sys.argv[1]; read = lambda p: open(f'{C.R}/{p}', encoding='utf-8').read(); parts = []
    if c == 'shared':
        core, day = re.split(r'`, DAY = `', read('lessons/shared/ll-core.js')); core, story = core.split('`, STORY = `'); D = [l.split('|') for l in day.split('`')[0].split('\n') if '|' in l]
        W = [l.split('|') for l in core.split('\n') if l.count('|') >= 3 and not l.startswith(('#', ' ', '/'))]
        parts = [('Neutral sentences for Practise', [tuple(l.split('|')[:2]) for l in read('lessons/shared/ll-sentences.js').split('const LIST = `')[1].split('`')[0].split('\n') if '|' in l]), ('Common words and phrases', [(f'{l[0]}: {l[2]}', f'{l[1]}: {l[3]}') for l in W]), ('Useful phrases in the stories', [tuple(l.split('|')[:2]) for l in story.split('\n') if '|' in l]), ('Phrases of the day', [(l[0], ' · '.join([l[1]] + l[3:])) for l in D]), ('Lines for every kind of place', strings(read('scenes/places.js')))]
    else:
        d = C.js_json(c, 'inspect.js', c) if os.path.exists(f'{C.R}/lessons/{c}/course.js') else sys.exit(f'no course lessons/{c}')
        parts = [(l['meta']['it'], walk(l['words'], []) + walk(l['steps'], [])) for l in d['lessons'].values()]
        if os.path.exists(f'{C.R}/scenes/{c}.js'): parts.append(('Italian in Action', strings(read(f'scenes/{c}.js'))))
    e = html.escape; f = f'{C.R}/_preview_italian_{c}.html'; n = 0; body = ''
    for t, L in parts:
        L = list(dict.fromkeys(L)); n += len(L); body += f'<h2>{e(t)}</h2><table>' + ''.join(f'<tr><td lang="it">{e(a.replace("*", ""))}<td>{e(b.replace("*", ""))}<td>' for a, b in L) + '</table>'
    open(f, 'w', encoding='utf-8').write(f'<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Italian to check: {e(c)}</title><style>body{{font:16px/1.45 Inter,system-ui,sans-serif;max-width:1000px;margin:24px auto;padding:0 16px}}table{{width:100%;border-collapse:collapse}}td{{border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top;width:40%}}td:last-child{{width:20%}}td:first-child{{font-weight:600}}</style><h1>Italian to check: {e(c)}</h1><p>Is this natural Italian? Write in the last column what should change.</p>{body}')
    print(f'{n} lines: {f}')
if __name__ == '__main__': main()
