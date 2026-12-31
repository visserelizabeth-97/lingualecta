#!/usr/bin/env python3
"""Checks the LinguaLecta app and lessons. Needs only macOS (no installs).

  python3 tools/check.py                 everything (about half a minute)
  python3 tools/check.py pompei          one course (folder in lessons/)
  python3 tools/check.py --quick         without replaying the lessons
  python3 tools/check.py pompei --plan   also the word plan of an older course, line by line
  python3 tools/check.py pompei --words  also every question the word spot can ask

ERROR = must be fixed. note = breaks a rule for good lessons; fix it in a new course, leave old ones unless asked.
"""
import glob, json, os, re, subprocess, sys, collections
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); LIB = R + '/tools/lib/'
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
errors, notes = [], []
err = lambda w, m: errors.append(f'{w}: {m}')
note = lambda w, m: notes.append(f'{w}: {m}')

def js(course, script, *a):
    args = json.dumps(['.', *map(str, a)] + [''] * (6 - len(a)))
    p = subprocess.run([JSC, '-e', f'var __ARGS={args};var __FN=[];', LIB + 'dom.js', LIB + 'robot.js', LIB + script], cwd=f'{R}/lessons/{course}', capture_output=True, text=True, timeout=300)
    return p.stdout + p.stderr
def js_json(course, script, *a):
    out = js(course, script, *a); m = re.search(r'^JSON(.*)$', out, re.M)
    if not m: err(course, f'{script} stopped: {out.strip()[:300]}'); return None
    return json.loads(m.group(1))

def size(p):
    """width and height of a jpg"""
    try: b = open(p, 'rb').read()
    except OSError: return None
    i = 2
    while i < len(b) - 9:
        if b[i] != 0xFF: i += 1; continue
        if b[i+1] in (0xC0, 0xC1, 0xC2): return b[i+7] * 256 + b[i+8], b[i+5] * 256 + b[i+6]
        i += 2 + b[i+2] * 256 + b[i+3]
def sharp(c, d):
    for k, p in d['photos'].items():
        z = size(R + '/' + re.sub(r'\.avif$', '.jpg', (p.get('src') or '').replace('../../', '')))
        if z and z[0] < 900: note(c, f'photo {k} is small and will not look sharp: {z[0]} x {z[1]}')
    for i, l in d['lessons'].items():
        p = d['photos'].get(l['meta'].get('hero') or '', {}); s = p.get('cover') or p.get('src') or ''
        z = size(R + '/' + re.sub(r'\.avif$', '.jpg', s.replace('../../', '')))
        if z and z[1] < 1400: note(f'{c}/{i}', f'the cover is too small: {z[0]} x {z[1]} (at least 1400 high)')
        if s and not s.endswith('.svg') and not os.path.exists(R + '/' + s.replace('../../', '')): err(f'{c}/{i}', f'cover missing: {s}')

def syntax():
    fs = [f'{d}/{f}' for d in ('app', 'lessons/shared', 'scenes') for f in os.listdir(f'{R}/{d}') if f.endswith('.js')]
    fs += [f'lessons/{c}/course.js' for c in os.listdir(R + '/lessons') if os.path.exists(f'{R}/lessons/{c}/course.js')]
    code = 'for(const f of %s){try{new Function(readFile(f).replace(/^let |^const /gm,"var "))}catch(e){print(f+": "+e+" line "+e.line)}}' % json.dumps(fs)
    p = subprocess.run([JSC, '-e', code], cwd=R, capture_output=True, text=True)
    for l in (p.stdout + p.stderr).strip().splitlines(): err('code', l)

def colours(c):
    """every course has the same orange: those colours are set once, in ll-lesson.css"""
    for k in re.findall(r'(--(?:accent|edge|accent-hi|head1|head2)):', open(f'{R}/lessons/{c}/course.css', encoding='utf-8').read()): err(c, f'course.css sets {k}: every course has the same orange, from ll-lesson.css')

def recs(c):
    """"What next?" on the last page of a course: every link goes to a course that exists, with a picture that exists"""
    m = re.search(r'const RECS\s*=\s*\[(.*?)\n\];', open(f'{R}/lessons/{c}/course.js', encoding='utf-8').read(), re.S)
    if not m: return err(c, 'RECS is missing: which courses come next?')
    for h, i in re.findall(r'href:\s*"([^"]*)".*?img:\s*"([^"]*)"', m[1]):
        if not re.fullmatch(r'\.\./[\w-]+/', h) or not os.path.exists(f'{R}/lessons/{c}/{h}course.js') or h == f'../{c}/': err(c, f'RECS: {h} is not another course')
        if not os.path.exists(f'{R}/lessons/{c}/{i}'): err(c, f'RECS: picture missing: {i}')

def cards(c, d):
    """an interactive card stands alone, and no text explains the buttons"""
    for i, l in d['lessons'].items():
        for s in l['steps']:
            b = s.get('blocks') or []
            f = [x.get('f') for x in b if x['k'] == 'fig' and x.get('f') in d['cards']]
            f += [x['k'] for x in b if x['k'] in d['stepcards'] and (x['k'] != 'map' or x.get('tour'))]
            if len(f) > 1 or f and [x for x in b if x['k'] not in ('label', 'h', 'fig', *d['stepcards'])]: err(f'{c}/{i}', f'text next to the interactive card {f[0]}: put it in a story step after the card')
            for x in b:
                if re.search(r'\b(tocca|clicca|premi|trascina|scorri) (?!a |ai |al |alla )', x.get('it') or '', re.I): err(f'{c}/{i}', f"a text explains a button: «{x['it']}»")

# the user asked for more than half here (31 Dec 2026)
MORE_MAX = {'animali-era-glaciale': 3}

def visuals(c, d):
    """docs/visuals.md: Read more in at least 1 lesson and at most half of them, the right length, and every photo there"""
    more = set()
    for i, l in d['lessons'].items():
        for s in l['steps']:
            b = s.get('blocks') or []
            if sum(x['k'] in ('more', 'meet') for x in b) > 1: err(f'{c}/{i}', 'two visuals that fold open in one step: spread them')
            for x in b:
                for f in ('p', 'old', 'now'):
                    if x['k'] in ('quote', 'compare', 'prints', 'desk', 'original', 'meet', 'more') and x.get(f) and not (x['k'] == 'original' and f == 'old') and x[f] not in d['photos']: err(f'{c}/{i}', f"{x['k']}: no photo «{x[f]}» in PHOTOS")
                if x['k'] in ('more', 'meet'):
                    n = len(re.findall(r"\w+", ' '.join(p[0] for p in x['paras']).replace("'", '')))
                    lo, hi = (80, 110) if x['k'] == 'more' else (25, 45)
                    if not lo <= n <= hi and '___' not in str(x): err(f'{c}/{i}', f"{'Read more' if x['k'] == 'more' else 'Meet'}: {n} Italian words, it should be {lo} to {hi}")
                if x['k'] == 'more': more.add(i)
    if not more: err(c, 'no lesson with Read more: at least 1 per course (docs/visuals.md)')
    if len(more) > MORE_MAX.get(c, len(d['lessons']) / 2): err(c, f"Read more in {len(more)} of {len(d['lessons'])} lessons: at most half (docs/visuals.md)")

def sounds(c, d):
    """Ascolta e abbina: 4 different words that the learner has already read in this lesson"""
    def it(o):
        if isinstance(o, dict): return [x for k, v in o.items() for x in ([v] if k in ('it', 't') and isinstance(v, str) else it(v))]
        return [x for v in o for x in it(v)] if isinstance(o, list) else []
    for i, l in d['lessons'].items():
        read = ''
        for s in l['steps']:
            if s.get('type') == 'story': read += ' ' + ' '.join(it(s)).lower()
            if s.get('q') != 'suoni': continue
            w = [p[0] for p in s['pairs']]
            if len(set(w)) != 4 or sorted(s['order']) != [0, 1, 2, 3]: err(f'{c}/{i}', 'suoni: needs 4 different words and an order with 0, 1, 2 and 3')
            elif any(k == n for n, k in enumerate(s['order'])): note(f'{c}/{i}', 'suoni: a word stands right beside its own sound, change the order')
            for x in w:
                if not re.search(r'(?<!\w)' + re.escape(x.lower()) + r'(?!\w)', read): note(f'{c}/{i}', f'suoni: «{x}» is not in the story before the question')

def told(c, d):
    """a "Take a guess" question whose number is already in the story before it"""
    def lines(o):
        if isinstance(o, dict): return [x for k, v in o.items() for x in ([v] if k == 'en' and isinstance(v, str) else lines(v))]
        return [x for v in o for x in lines(v)] if isinstance(o, list) else []
    for i, l in d['lessons'].items():
        before = []
        for s in l['steps']:
            if s.get('type') == 'story': before += lines(s)
            if s.get('q') in ('numero', 'stima') and s.get('guess') is not False:
                n = str(s['truth'] if s['q'] == 'stima' else s['opts'][s['ok']])
                if any(re.search(r'(?<![\d.,])' + re.escape(n) + r'(?![\d]|[.,]\d)', x) for x in before): err(f'{c}/{i}', f'"Take a guess", but the story already says {n}: ask it earlier, or add guess:false')

def texts(o):
    """all Italian texts in a piece of a lesson"""
    if isinstance(o, dict): return [x for k, v in o.items() if not re.search(r'(^e|E)n$', k) for x in ([v] if isinstance(v, str) else texts(v))]
    return [x for v in o for x in ([v] if isinstance(v, str) else texts(v))] if isinstance(o, list) else []
def wording(c, d):
    """a learner has no known gender, a course is read on its own and at any time, a line to hear is short, the right number is not always in the same place"""
    place = []
    for i, l in d['lessons'].items():
        w = f'{c}/{i}'
        for x in dict.fromkeys(texts(l['steps'])):
            if re.search(r"\bbenvenut[oaei]\b|(?<!più )\bbrav[oa]\b!|\bsei (pronto|pronta|bravo|brava)\b", x, re.I): note(w, f'speaks to a man or a woman, but the learner can be anybody: «{x[:90]}»')
            if re.search(r"\b(ultima|prima) lezione\b|\baltro corso\b|\bcorso (di|su|sul|sulla)\b", x, re.I): note(w, f'names another lesson or course: «{x[:90]}»')
            if re.search(r"\b(pochi|qualche|due|tre) (mesi|mese|settimane|settimana) fa\b|\b(l'anno|il mese) scorso\b", x, re.I): note(w, f'will not be true for long, write the year: «{x[:90]}»')
        for q in [q for s in l['steps'] if s.get('type') == 'quiz' for q in (s, s.get('fallback') or {})]:
            if q.get('q') in ('ascolta', 'ripeti') and len(q['line'].split()) > 8: note(w, f"{q['q']}: {len(q['line'].split())} words is too long to hear at once (8 at most): «{q['line']}»")
            if q.get('q') == 'numero':
                v = [int(re.sub(r'\D', '', str(o)) or 0) for o in q['opts']]; place.append(sorted(v).index(v[q['ok']]))
                if all(1000 <= x <= 2100 for x in v): note(w, f"numero: asks for a year ({', '.join(map(str, q['opts']))}), ask for something you can picture")
        n = sum(b['k'] == 'fox' for s in l['steps'] for b in s.get('blocks') or [])
        if n > 1: note(w, f'the fox speaks {n} times (once is the rule)')
    if len(place) > 1 and len(set(place)) == 1: note(c, 'numero: the right number is always the ' + ('smallest', 'middle', 'largest')[min(place[0], 2)])
    for k, z in d['svgtext']:
        if z < 14.5: note(c, f'drawing {k}: text of {z} is too small to read on a phone (14.5 at least in a drawing 400 wide)')
# made before the word plan existed (29 Dec 2026): what is missing there is one note per course. Every newer course gets an error. Take a course off this list when it is repaired
OLD = {'animali-era-glaciale', 'crispr', 'crispr-chi', 'dna', 'marchi', 'pasta', 'pizza', 'pompei'}
def wordplan(c, d):
    """the words of a lesson come back: often enough in the lesson, in its questions, in a later lesson and in the scenes"""
    W, ids, bad = d['words'], list(d['words']), []; name = lambda i: i[2:].split('#')[0]
    for n, i in enumerate(ids):
        w, later = W[i], ids[n + 1:]; use = {x: w['told'].get(x, 0) + w['quiz'].get(x, 0) for x in w['warm']}
        for x, k in use.items():
            if k < 3: bad.append((i, f'«{name(x)}» is used {k} times besides its card (3 at least)'))
            if x not in w['short']: bad.append((i, f'«{name(x)}» has no sentence of at most 10 words in the story: Practise needs one'))
        if len(set(w['warm']) & set(w['asked'])) < 2: bad.append((i, 'the questions ask fewer than 2 of the 4 words'))
        if not set(w['warm']) & set(d['core']): bad.append((i, 'no everyday word among the 4 (python3 tools/needs.py shows which are wanted)'))
        back = {x for x in w['warm'] if any(x in W[j]['told'] or x in W[j]['quiz'] for j in later)}
        if later and len(back) < 2: bad.append((i, f'{len(back)} of the 4 words come back in a later lesson (2 at least)'))
        S = d['scenewords']; after = [k for k in S if k == 'big' or k in later]
        if S: bad += [(i, f'«{name(x)}» never comes back: not in a later lesson, not in a later miniscene, not in the big scene') for x in w['warm'] if x not in back and not any(x in S[k] for k in after)]
    if c in OLD and '--plan' not in sys.argv:
        if bad: note(c, f'{len(bad)} gaps in the word plan (an older course; to see them: python3 tools/check.py {c} --quick --plan)')
    else:
        for i, m in bad: (note if c in OLD else err)(f'{c}/{i}', m)
    if c not in OLD:
        kb = sum(os.path.getsize(f) for p in d['photos'].values() for f in [f"{R}/{(p.get('src') or '').replace('../../', '')}"] if os.path.isfile(f)) / 1e6
        if kb > 10: note(c, f'the photos are {kb:.0f} MB together (10 at most)')

def blanks(c):
    """what is still open (___) in a course that was made with tools/new.py"""
    for f in (f'lessons/{c}/course.js', f'lessons/{c}/index.html', f'scenes/{c}.js', 'lessons/shared/ll-courses.js', 'lessons/shared/ll-scenes.js'):
        L = [n + 1 for n, l in enumerate(open(f'{R}/{f}', encoding='utf-8').read().split('\n')) if '___' in l] if os.path.exists(f'{R}/{f}') else []
        if L: err(f, f'{len(L)} lines are still open (___): line ' + ', '.join(map(str, L[:12])) + (' …' if len(L) > 12 else ''))

def across(info):
    """a cover or a question is used only once in the whole app"""
    cov, ask = collections.defaultdict(list), collections.defaultdict(list)
    for c, d in info.items():
        for i, l in d['lessons'].items():
            p = d['photos'].get(l['meta'].get('hero') or '') or {}
            if p.get('src'): cov[(p.get('cover') or p['src']).split('/')[-1]].append(f'{c}/{i}')
            for q in [q for s in l['steps'] if s.get('type') == 'quiz' for q in (s, s.get('fallback') or {})]:
                a = q.get('ask') or q.get('stmt') or q.get('line')
                if a: ask[re.sub(r'\W+', ' ', a.lower()).strip()].append(f'{c}/{i}')
    word = collections.defaultdict(dict); two = {k for d in info.values() for k in d['two']}
    for c, d in info.items():
        for l in d['lessons'].values():
            for w in l.get('words') or []: word[re.sub(r"^(il|lo|la|i|gli|le|l'|un|una|uno|un')\s*", '', w['it'].lower())].setdefault(re.sub(r'^(the|to|an|a) ', '', w['en'].lower()), c)
    for k, v in word.items():
        if len(v) > 1 and k not in two: note('words', f"«{k}» has two meanings: " + ', '.join(f'{e} ({c})' for e, c in v.items()) + '. The same thing? Use the same English. Something else? Add it to TWO in ll-know.js')
    for k, v in cov.items():
        if len(v) > 1: note(v[0], f'the same cover photo as {", ".join(v[1:])}: {k}')
    for k, v in ask.items():
        if len(set(v)) > 1: note(v[0], f'the same question as in {", ".join(sorted(set(v[1:])))}: «{k}»')

LISTEN = {'ascolta', 'ripeti', 'suoni'}; MAX3 = {'completa', 'abbina'}
def content(c, d):
    for e in d['err']: err(c, 'does not load: ' + e)
    entry = next((x for x in d['courses'] if x['dir'] == c), None)
    if not entry: return err(c, 'not in lessons/shared/ll-courses.js')
    if entry['key'] != d['key']: err(c, f"key in ll-courses.js ({entry['key']}) is not COURSE.key ({d['key']})")
    a, b = [l[0] for l in entry['lessons']], [l['id'] for l in d['list']]
    if a != b or a != list(d['lessons']): err(c, f"lessons differ: ll-courses.js {a}, COURSE.lessons {b}, LESSONS {list(d['lessons'])}")
    for l, k in zip(entry['lessons'], d['list']):
        if l[1] != k['it']: note(c, f"title of {l[0]} differs: «{l[1]}» in ll-courses.js, «{k['it']}» in course.js")
        if not os.path.exists(f'{R}/{l[3]}'): err(c, f'picture missing: {l[3]}')
    if not os.path.exists(f"{R}/{entry['photo']['src']}"): err(c, f"cover missing: {entry['photo']['src']}")
    if not entry['photo'].get('license'): note(c, 'the cover photo has no credit')
    for v in d['noverb']: err(c, f'verb without English forms: {v} (add it to VERB_EN in ll-words.js)')
    for i in d['lessons']:
        t = d['intro'].get(i) or ''
        if not t: err(f'{c}/{i}', 'no opening sentence (INTRO)')
        elif not 45 <= len(t) <= 90 or re.search(r'[.!?…]\s+[A-Z0-9]', t): err(f'{c}/{i}', f'the opening must be 1 sentence that makes you curious, 45 to 90 characters: «{t}»')
    f = entry['find']
    if not os.path.exists(f"{R}/images/find-{f['id']}.svg"): err(c, f"drawing missing: images/find-{f['id']}.svg")
    if f['pool'] not in d['pools']: err(c, f"unknown collection for the find: {f['pool']}")
    for k in ('it', 'en', 'fact', 'factEn', 'c', 'item'):
        if not f.get(k): err(c, f'the find has no {k}')
    if f"id=\"{d['icon']}\"" not in open(f'{R}/lessons/{c}/index.html', encoding='utf-8').read(): err(c, f"COURSE.icon {d['icon']} is not a symbol in index.html")
    for k, p in d['photos'].items():
        s = (p.get('src') or '').replace('../../', '')
        if s and not os.path.exists(f'{R}/{s}'): err(c, f'photo missing: {s}')
        if s and not p.get('alt'): note(c, f'photo {k} has no alt text')
        if s and not s.endswith('.svg') and not p.get('credit'): note(c, f'photo {k} has no credit')
    used, keys, prev, bare = collections.Counter(), [], [], []
    for i, l in d['lessons'].items():
        w = f'{c}/{i}'; T = [s['type'] for s in l['steps']]; keys.append(l['meta'].get('key'))
        if T[:2] != ['hero', 'warmup'] or T[-1] != 'end': err(w, 'must start with hero, warmup and finish with end')
        if l['warm'] != 4: note(w, f"{l['warm']} warm-up words (4 is the rule)")
        for part, ph, known, there in l['phrases']:   # the thin green lines
            if not known: err(w, f'the useful phrase «{ph}» is not in ll-core.js (STORY or PHRASES)')
            if not there: err(w, f'the useful phrase «{part}» does not stand in the story')
        spot = []
        for part, *_ in l['phrases']:   # two green lines never touch the same words: the second one would not be shown
            for n, b in enumerate(b for s in l['steps'] if s['type'] == 'story' for b in s['blocks'] if b['k'] in ('p', 'fox')):
                m = re.search(r'(?<![a-zà-ÿ])' + re.escape(part) + r'(?![a-zà-ÿ])', b['it'], re.I)
                if m: spot.append((n, m.start(), m.end(), part, b['it'])); break
        spot.sort()
        for x, y in zip(spot, spot[1:]):
            if x[0] == y[0] and y[1] <= x[2] + 1: err(w, f'the green lines «{x[3]}» and «{y[3]}» stand on or right next to each other')
        if not 1 <= len(l['phrases']) <= 6: err(w, f"{len(l['phrases'])} useful phrases: 1 to 6 in every lesson")
        qs = [s for s in l['steps'] if s['type'] == 'quiz']; G = [q for q in qs if q['q'] == 'slot' and q.get('of') != 'word']; W = [q for q in qs if q['q'] == 'slot' and q.get('of') == 'word']
        # the word spot counts as the question that is written in it: most learners see that one, and the rules for formats hold for it too
        mix = [(q.get('fallback') or {}).get('q', '?') if q in W else q['q'] for q in qs if q not in G]
        if not W and len(qs) == 4: bare.append(i)
        elif (len(qs), len(G), len(W)) != (4, 1, 1): note(w, f'{len(qs) - len(G) - len(W)} questions, {len(G)} grammar spot and {len(W)} word spot (the rule: 2, 1 and 1)')
        if len(G) != 1: note(w, f'{len(G)} grammar spots (1 is the rule)')
        if any(x == y == 'quiz' for x, y in zip(T, T[1:])): note(w, 'two questions in a row')
        for q in {q for q in mix if mix.count(q) > 1}: note(w, f'format {q} is used twice')
        if len(LISTEN & set(mix)) > 1: note(w, 'more than one listening or speaking question')
        for q in qs:
            if q['q'] == 'slot':
                fb = q.get('fallback')
                if not fb: err(w, 'a spot without a question of its own (fallback)')
                elif q in G and fb['q'] in mix: note(w, f"the fallback is also {fb['q']}")
            if isinstance(q.get('opts'), list) and isinstance(q.get('ok'), int) and not 0 <= q['ok'] < len(q['opts']): err(w, f"{q['q']}: ok={q['ok']} is not one of the answers")
            for p in ([q['p']] if isinstance(q.get('p'), str) else []) + (q.get('photos') or []):
                if isinstance(p, str) and p not in d['photos']: err(w, f"{q['q']}: photo {p} is not in PHOTOS")
        same = [q for k, q in enumerate(mix) if k < len(prev) and prev[k] == q]
        if same: note(w, f'same format in the same place as the lesson before: {same}')
        prev = mix; used.update(mix)
    if bare: (note if c in OLD else err)(c, f"no word spot in: {', '.join(bare)} (every new lesson needs one)")
    tf = [f['ok'] for l in d['lessons'].values() for s in l['steps'] for f in [s['fallback'] if s.get('of') == 'word' else s] if f.get('q') == 'vf']
    if len(tf) > 1 and len(set(tf)) == 1: note(c, f"all {len(tf)} vero/falso questions have the same answer ({'vero' if tf[0] == 'v' else 'falso'})")
    if len(set(keys)) != len(keys) or None in keys: err(c, 'every lesson needs its own meta.key')
    for q, n in used.items():
        if n > (3 if q in MAX3 else 2): note(c, f'format {q} is used {n} times (max {3 if q in MAX3 else 2})')
    print(f"  {c}: {len(keys)} lessons · " + ' '.join(f'{q} {n}' for q, n in used.most_common()))
    return keys

HEAVY = {'scrivi', 'traduci', 'dillo', 'cosa', 'detta'}   # you do it all yourself
PLAY = {'tessere', 'riddle', 'confronto', 'numero', 'stima', 'toccafoto', 'foto', 'chat', 'pick'} | {'lista', 'crea', 'menu', 'dichi', 'sbaglia', 'chi', 'storia', 'situa', 'figure', 'libero'}
EARS = {'ascolta', 'suoni', 'ripeti', 'senti', 'quale', 'figure', 'componi', 'detta', 'prezzo', 'situa', 'chi', 'storia', 'lista', 'crea', 'sbaglia', 'dichi'}
def mixture(c, d):
    """the questions of a course: learning and fun in balance, nothing hard too early, no answer that gives itself away (docs/exercises.md)"""
    say = note if c in OLD else err; kind = lambda f: f['ex']['fmt'] if f.get('q') == 'ex' else f.get('q'); play = ears = 0; every = set()
    for i, l in d['lessons'].items():
        w = f'{c}/{i}'; Q = [s.get('fallback') or {} if s['q'] == 'slot' else s for s in l['steps'] if s['type'] == 'quiz']; K = [kind(f) for f in Q]; every |= set(K); play += bool(PLAY & set(K)); ears += bool(EARS & set(K))
        hard = [n for n, k in enumerate(K) if k in HEAVY]
        if len(hard) > 1: say(w, f'{len(hard)} questions where you write or say it all yourself (1 at most)')
        if hard and hard[0] < len(K) / 2: say(w, f'{K[hard[0]]} comes too early: only in the second half of a lesson')
        for f in Q:
            o = f.get('opts') or (f.get('ex') or {}).get('options'); T = [x if isinstance(x, str) else x.get('it') or x.get('t') or '' for x in o] if isinstance(o, list) else []; ok = 0 if f.get('q') == 'ex' else f.get('ok')
            if f.get('q') == 'chat': rows = [([x['it'] for x in t['opts']], next((n for n, x in enumerate(t['opts']) if x.get('ok')), 0)) for t in f['turns']]
            else: rows = [(T, ok)] if T and isinstance(ok, int) and f.get('q') not in ('numero', 'grammar') else []
            for T, ok in rows:
                rest = [len(t) for n, t in enumerate(T) if n != ok]
                if len(T) < 3: say(w, f"{kind(f)}: fewer than 3 answers: {' / '.join(T)}")
                elif len(T[ok]) > 14 and len(T[ok]) > 1.6 * max(rest): say(w, f'{kind(f)}: the right answer is much longer than the others, so it gives itself away: «{T[ok]}»')
            if f.get('q') == 'ripeti' and 'p:' + f['line'] not in d['phraseids']: err(w, f"ripeti: «{f['line']}» is not a phrase in ll-core.js. You say something you can use in real life, and it goes to your phrases")
        for x in l.get('words') or []:
            if not x.get('ex') and x['id'] not in d['core']: err(w, f"«{x['it']}» needs a neutral sentence for Practise: ex:\"Il *pane* è caldo.|The bread is warm.\"")
    n = len(d['lessons'])
    if play * 2 < n: say(c, f'only {play} of {n} lessons have a playful question (half at least)')
    if ears * 3 < n: say(c, f'only {ears} of {n} lessons have something to hear or say (a third at least)')
    if len(every) < min(12, n + 4): say(c, f'only {len(every)} different kinds of questions in {n} lessons ({min(12, n + 4)} at least)')

def sets(d):
    ids = {c['id'] for c in d['courses']}; K = [k for c in d['courses'] for k in (c['id'], c['key'])] + ['find ' + c['find']['id'] for c in d['courses']]
    for k in {k for k in K if K.count(k) > 1}: err('ll-courses.js', f'used twice: {k}')
    for n, s in d['sets'].items():
        for c in set(s['courses']) - ids: err('ll-finds.js', f'look {n} asks for an unknown course: {c}')
    for n in d['looks']: err('ll-look.js', f'no drawing for the look {n}')

def wordspot(c, d):
    """the open spot for a word: a robot asks every question that it can give"""
    a = js_json(c, 'wordspot.js')
    if not a: return
    for i, x in a.items():
        for b in list(dict.fromkeys(x['bad']))[:4]: err(f'{c}/{i}', 'the word spot: ' + b)
        if any(s.get('of') == 'word' for s in d['lessons'][i]['steps']) and x['n'] < 6: note(f'{c}/{i}', f"only {x['n']} words can come back in the word spot: put it further on, or write more sentences of 5 to 11 words")
    if '--words' in sys.argv: print('\n'.join(f'  {c}/{i}: ' + '\n      '.join(dict.fromkeys(x['ask'])) for i, x in a.items()))

def reward(c, d):
    """a new learner who did everything except one lesson finishes it: the chest must open and give the find; one lesson earlier it must not"""
    ids = list(d['lessons']); key = d['key']
    def store(done):
        s = {key: json.dumps({'lessons': {i: {'done': True, 'step': 12, 'total': 13} for i in done}, 'cur': ids[-1], 't': 1})}
        for i in done: s[d['lessons'][i]['meta']['key']] = json.dumps({'done': True, 'step': 12, 'total': 13, 'found': []})
        return json.dumps(s)
    a = js_json(c, 'reward.js', '?l=' + ids[-1], store(ids[:-1]))
    if a and not (a['locks'] == a['open'] == len(ids) and a['card'] and a['got'] and a['full'] and not a['extra'] and bool(a['look']) == a['wants']): err(c, f'the last lesson does not open the chest: {a}')
    if len(ids) > 1:
        a = js_json(c, 'reward.js', '?l=' + ids[0], store([]))
        if a and (a['open'] != 1 or a['card'] or a['got'] or a['extra'] != 1): err(c, f'the first lesson should open exactly one lock: {a}')

def shared(files, test):
    """runs a test in tools/lib with only these files of lessons/shared/ and an empty memory"""
    p = subprocess.run([JSC, '-e', 'var window=this,_s={},localStorage={getItem:function(k){return k in _s?_s[k]:null},setItem:function(k,v){_s[k]=String(v)},removeItem:function(k){delete _s[k]}};', *(f'{R}/{f}.js' for f in files), LIB + test], cwd=R, capture_output=True, text=True, timeout=300)
    m = re.search(r'^JSON(.*)$', p.stdout, re.M)
    if not m: err(test, 'stopped: ' + (p.stdout + p.stderr).strip()[:300]); return {'bad': []}
    d = json.loads(m.group(1))
    for w, x in d['bad']: err(f'{test[:-3]} {w}', x)
    return d
S = 'lessons/shared/ll-'
def memory():
    """the shared memory (ll-know.js) with a made-up calendar, the lists of common words and phrases, and the grammar path"""
    d = shared([S + 'core', S + 'know', S + 'courses', S + 'scenes'], 'know.js'); print(f"Memory: {d.get('words')} common words, {d.get('phrases')} phrases, {d.get('day')} phrases of the day.")
    print(f"Grammar path: {shared([S + 'core', S + 'know', S + 'grammar'], 'grammar.js').get('steps')} steps.")
    d = shared(['tools/lib/page'] + [S + f for f in ('core', 'know', 'grammar', 'words', 'answers', 'sentences', 'pics', 'mix', 'ex', 'make', 'fun', 'again')] + ['app/round'], 'round.js')
    print(f"Practise: {d.get('rounds')} rounds of 12 with {d.get('made')} kinds of exercises; {d.get('things')} different things in a round, {d.get('often')} of them more than once.")
    for d in ('app', 'lessons/shared', 'scenes'):
        for f in os.listdir(f'{R}/{d}'):
            if f.endswith('.js') and f != 'll-know.js' and 'lingualecta:know' in open(f'{R}/{d}/{f}', encoding='utf-8').read(): err(f'{d}/{f}', 'touches the memory itself: only ll-know.js may do that')

def moments():
    """what appears when: the streak screen, prizes, the comeback (tools/lib/moments.js)"""
    p = subprocess.run([JSC, LIB + 'dom.js', '-e', '__parsePage("<html><head></head><body></body></html>");var _s=__store,matchMedia=()=>({matches:true});', *(f'{R}/{S}{f}.js' for f in ('courses', 'finds', 'grammar', 'core', 'know', 'scenes', 'look', 'progress', 'moments')), LIB + 'moments.js'], cwd=R, capture_output=True, text=True, timeout=300)
    m = re.search(r'^JSON(.*)$', p.stdout, re.M)
    if not m: return err('moments.js', 'stopped: ' + (p.stdout + p.stderr).strip()[:400])
    d = json.loads(m.group(1)); print('Extra screens in 120 days: ' + ', '.join(f'{n} ({k.replace("/0", "").replace("/", " a day, misses one in ")})' for k, n in d['screens'].items()) + '.')
    for w, x in d['bad']: err(f'moments {w}', x)

def clashes():
    """the extra screens stand on every page: a bare class like .shade{…} of a page would also change them"""
    use = set()
    for f in ('moments', 'progress'):
        c = re.sub(r'/\*.*?\*/', '', open(f'{R}/{S}{f}.css', encoding='utf-8').read(), flags=re.S)
        use |= set(re.findall(r'\.([a-z][\w-]*)', c))
    use -= {'go', 'sheet-card'}   # the button and the card that the last page shares with lessons and the app, on purpose
    for p in glob.glob(f'{R}/{S}*.css') + glob.glob(f'{R}/lessons/*/course.css') + [f'{R}/scenes/scenes.css', f'{R}/app/app.css']:
        if re.search(r'll-(moments|progress)\.css$', p): continue
        c = re.sub(r'/\*.*?\*/', '', open(p, encoding='utf-8').read(), flags=re.S)
        for s in re.findall(r'(?:^|[},{])\s*\.([a-z][\w-]*)\s*(?=[,{])', c):
            if s in use: err(os.path.relpath(p, R), f'the style .{s} also changes the extra screens or the last page: give one of the two another name')

def card_photos():
    """names of the photos on the small cards: one per course, one per topic and one per scene"""
    t = ''.join(open(f'{R}/{f}', encoding='utf-8').read() for f in ('lessons/shared/ll-courses.js', 'app/catalog.js', 'app/app.js'))
    return sorted(set(re.findall(r'"?photo"?\s*:\s*\{\s*"?src"?\s*:\s*"images/([\w-]+)\.(?:avif|jpg)"', t)) | set(re.findall(r'"([\w-]+)\.avif"', open(f'{R}/lessons/shared/ll-scenes.js', encoding='utf-8').read())))
def small():
    for d, _, fs in os.walk(R + '/images'):   # Chrome shows an AVIF made of tiles as an empty box when its width or height is odd
        for n in fs:
            if not n.endswith('.avif'): continue
            b = open(f'{d}/{n}', 'rb').read(4000); z = [(int.from_bytes(b[m.end() + 4:m.end() + 8], 'big'), int.from_bytes(b[m.end() + 8:m.end() + 12], 'big')) for m in re.finditer(b'ispe', b)]
            if b'grid' in b and z and (max(z)[0] % 2 or max(z)[1] % 2): err(os.path.relpath(f'{d}/{n}', R), f'odd size {max(z)[0]} x {max(z)[1]}: empty in Chrome. Run bash tools/photos.sh again on the .jpg')
    for n in card_photos():
        p = f'{R}/images/small/{n}.avif'
        if not os.path.exists(p): err(f'images/{n}', 'no light copy for the small cards: run bash tools/small.sh')
        elif os.path.getsize(p) > 150 * 1024: err(f'images/small/{n}.avif', f'too heavy for a small card: {os.path.getsize(p) // 1024} KB (at most 150)')

def lineups():
    """No copies: every scene has its own order of exercises (docs/exercises.md, "No patterns")"""
    seen = {}
    for f in sorted(os.listdir(R + '/scenes')):
        if not f.endswith('.js') or f in ('play.js', 'places.js'): continue
        t = open(f'{R}/scenes/{f}', encoding='utf-8').read(); minis = {}
        for k, body in re.findall(r'^SCENES\["([^"]+)"\] = .*?steps: \[\n(.*?)\n\]', t, re.S | re.M):
            q = [a if a in ('PRACTISE', 'GRAMMAR') else c or b for a, b, c in re.findall(r'^  (?:(PRACTISE|GRAMMAR)|PHRASE\(.*?fmt: "(\w+)"|\{ fmt: "(\w+)")', body, re.M)]
            keys = [('the first two exercises', tuple(q[:2])), ('the last two exercises', tuple(q[-2:]))] if k.endswith('/big') else [('all exercises in the same order', tuple(q))]
            for what, x in keys:
                if (what, x) in seen: err('scene ' + k, f"the same as {seen[what, x]}: {what} ({', '.join(x)}). Give this scene an order of its own")
                seen[what, x] = k
            if not k.endswith('/big'): minis.setdefault(q[0], []).append(k)
        for x, ks in minis.items():
            if len(ks) > 2: err(f, f"{len(ks)} miniscenes start with {x}: {', '.join(ks)} (2 at most in a course)")

def scenes(only):
    """Italian in Action: every scene in ll-scenes.js is right, and a robot plays it to the end (tools/lib/scenes.js)"""
    code = 'globalThis.window=globalThis;var localStorage={getItem:()=>null,setItem(){}};for(const f of ["courses","finds","core","know","scenes"])load("lessons/shared/ll-"+f+".js");print("JSON"+JSON.stringify(LLScenes.ALL.map(s=>({k:s.k,dir:s.c.dir,id:s.c.id,img:s.img,ok:s.big?!!s.topic:s.n>0,last:!s.big&&s.n===s.c.lessons.length,n:s.c.lessons.length}))))'
    p = subprocess.run([JSC, '-e', code], cwd=R, capture_output=True, text=True); m = re.search(r'^JSON(.*)$', p.stdout, re.M)
    if not m: return err('ll-scenes.js', 'does not load: ' + (p.stdout + p.stderr).strip()[:300])
    L = json.loads(m.group(1))
    for s in L:
        if not s['ok']: err(s['k'], 'unknown topic or lesson in ll-scenes.js')
        if s['last']: err(s['k'], 'the last lesson of a course has no miniscene: the big scene follows it')
        if s['img'] and not os.path.exists(f"{R}/{s['img']}"): err(s['k'], f"photo missing: {s['img']}")
        if not os.path.exists(f"{R}/scenes/{s['dir']}.js"): err(s['k'], f"scenes/{s['dir']}.js is missing")
    have = {s['id'] for s in L}   # every course has scenes: a lesson always ends with one
    for i, d in re.findall(r'\{ id:"([\w-]+)", dir:"([\w-]+)"', open(R + '/lessons/shared/ll-courses.js', encoding='utf-8').read()):
        if i not in have: err(d, 'no scenes in ll-scenes.js: write the miniscenes and the big scene (skills/new-scene/)')
    for i in have:
        mine = [s for s in L if s['id'] == i]
        if len(mine) != mine[0]['n']: err(i, f"{len(mine)} scenes in ll-scenes.js, but a course with {mine[0]['n']} lessons needs {mine[0]['n'] - 1} miniscenes and the big scene")
    lineups()
    def robot(j):
        k, seed, done = j
        p = subprocess.run([JSC, '-e', f'var __ARGS={json.dumps([k, str(seed), json.dumps(done) if done else ""])};', LIB + 'dom.js', LIB + 'robot.js', LIB + 'mix.js', LIB + 'scenes.js'], cwd=R + '/scenes', capture_output=True, text=True, timeout=300); out = p.stdout + p.stderr
        m = re.search(r'^JSON(.*)$', out, re.M)
        if not m: err('scene ' + k, 'stopped: ' + out.strip()[:300]); return
        for x in out.splitlines():
            if x.startswith('!!'): err('scene ' + k, x[3:260])
        d = json.loads(m.group(1))
        for i in (json.loads(done['lingualecta:know'])['v'] if done else {}):   # what is due comes in one of the open steps
            if i not in d['asked']: err('scene ' + k, f'{i} was due, but was not asked')
        return d
    K = [s for s in L if not only or s['dir'] in only]
    know = lambda v: {'lingualecta:know': json.dumps({'v': v, 'r': {}})}
    with ThreadPoolExecutor(os.cpu_count() or 4) as ex:
        first = dict(zip([s['k'] for s in K], ex.map(robot, [(s['k'], 3, None) for s in K])))
        # every phrase that fits, for a learner on the first, the second and the third day; and every grammar step
        fill = [(k, 5 + n, know({'p:' + p: {'n': n, 'm': '2025-01-01', 't': '2025-01-02'}})) for k, d in first.items() if d for p in d['fills'] for n in (0, 1, 2)]
        jobs = [(s['k'], n, None) for s in K for n in (7, 23, 41)] + fill + [(s['k'], 11, know({'g:' + g: {'n': 1, 'm': '2025-01-01', 't': '2025-01-02'}})) for s in K for g in ('g01.1', 'g41.1', 'g41.2', 'g08.1', 'g43.1', 'g05.1', 'g03.2', 'g43.2')]
        list(ex.map(robot, jobs))
    print(f'Played {len(K)} scenes, {len(K) + len(jobs)} times.')
    for k, d in first.items():
        if d and only: print(f"  {k}, the phrase spot: " + ' · '.join(d['fills']))
    places()

def places():
    """the collection of places (scenes/places.js): every kind of place is complete, and its lines fit every story"""
    code = f"""globalThis.window=globalThis;var localStorage={{getItem:()=>null,setItem(){{}}}},O={{}};for(const f of ["core","words"])load("lessons/shared/ll-"+f+".js");
      var GR=(at,L)=>{{(O[at]=O[at]||{{g:[],p:[]}}).g.push(...L)}},PHR=(at,w,L)=>{{(O[at]=O[at]||{{g:[],p:[]}}).p.push(...L.map(x=>[w,...x]))}};load("scenes/places.js");
      print("JSON"+JSON.stringify({{O,sit:Object.fromEntries(Object.values(LLCore.P).map(p=>[p.it,p.sit])),gloss:Object.keys(GLOSS)}}))"""
    p = subprocess.run([JSC, '-e', code], cwd=R, capture_output=True, text=True); m = re.search(r'^JSON(.*)$', p.stdout, re.M)
    if not m: return err('places.js', 'does not load: ' + (p.stdout + p.stderr).strip()[:300])
    d = json.loads(m.group(1)); G = set(d['gloss']); rules = re.findall(r'^  "(g[\d.]+)":', open(R + '/scenes/play.js', encoding='utf-8').read(), re.M)
    for f in os.listdir(R + '/scenes'):   # the lines of one story never hide under the name of a kind of place
        if f not in ('play.js', 'places.js', 'page.js') and f.endswith('.js'):
            t = open(f'{R}/scenes/{f}', encoding='utf-8').read()
            for at in set(re.findall(r'\bat: \[([^\]]*)\]', t) + re.findall(r'\b(?:PHR|GR)\((\[[^\]]*\]|"[^"]*")', t)):
                for n in re.findall(r'"([^"]+)"', at):
                    if n in d['O']: err(f'scenes/{f}', f'lines of this story for "{n}": that is a kind of place (places.js). Give the scene a name of its own: at:"…", kind:"{n}"')
    for at, x in d['O'].items():
        for r in rules:
            if not any(g[0] == r for g in x['g']): err('places.js ' + at, f'no line for grammar step {r}')
        S = {d['sit'].get(q[1]) for q in x['p']}
        if len(x['p']) < 6 or len(S) < 2 or {q[0] for q in x['p']} != {'start', 'middle', 'end'}: err('places.js ' + at, f"{len(x['p'])} phrases from {len(S)} situations: at least 6, from 2 situations, for start, middle and end")
        for q in x['p']:
            if q[1] not in d['sit']: err('places.js ' + at, 'unknown phrase: ' + q[1])
        for it in [t for g in x['g'] for t in (g[1], g[4], g[5], g[6], g[8])] + [t for q in x['p'] for t in (q[3], q[5])]:
            if re.search(r"\d|\beuro\b|\b(tre|quattro|cinque|sette|otto|nove|dieci|venti|trenta|cento|mezzogiorno|mezzanotte)\b", it, re.I): err('places.js ' + at, f'a price, a time or a number does not fit every story: {it}')
            for w in re.findall(r"[a-zà-ÿ]+'?", it.lower().replace('’', "'")):
                if w not in G and w.rstrip("'") not in G and not any(w in k.split() or w in re.split(r"[ ']", k) for k in G if ' ' in k or "'" in k): err('places.js', f'word without a meaning in ll-words.js: {w}')

def app(info):
    """the main app really starts, and every page opens: for a new learner, one halfway, and one who finished everything (tools/lib/app.js)"""
    def store(part):
        o = {}
        for n, (c, d) in enumerate(sorted(info.items())):
            ids = list(d['lessons']); done = ids if part == 'all' else ids[:n % 3] if part == 'half' else []
            for i in done: o[d['lessons'][i]['meta']['key']] = json.dumps({'done': True, 'step': 12, 'total': 13, 'found': []})
            if done: o[d['key']] = json.dumps({'lessons': {i: {'done': True, 'step': 12, 'total': 13} for i in done}, 'cur': (ids + ids[-1:])[len(done)], 't': 1000 + n})
        return json.dumps(o) if o else ''
    C = next(iter(info.values()))['courses']
    pages = ['/unfinished', '/library', '/atlas', '/words', '/mywords', '/phrases', '/grammar', '/account'] + ['/topics/' + t for t in sorted({c['topic'] for c in C if c.get('topic')})]
    def go(part):
        p = subprocess.run([JSC, '-e', f'var __ARGS={json.dumps([store(part), json.dumps(pages)])};', LIB + 'dom.js', LIB + 'app.js'], cwd=R, capture_output=True, text=True, timeout=300); m = re.search(r'^JSON(.*)$', p.stdout, re.M)
        if not m: return err('app', f'does not start ({part}): ' + (p.stdout + p.stderr).strip()[:300])
        for x in json.loads(m.group(1))['bad'][:3]: err('app', f'{x[:240]} ({part})')
    with ThreadPoolExecutor(3) as ex: list(ex.map(go, ('new', 'half', 'all')))
    print(f'Opened {len(pages) + 1} pages of the app as 3 learners.')

def play(j):
    c, l, seed = j; out = js(c, 'play.js', '?l=' + l if l else '', '', '', seed, 'lesson' if l else 'course')
    if 'PLAYED' not in out: err(f'{c}/{l}', 'stopped: ' + out.strip()[-300:])
    for x in out.splitlines():
        if x.startswith('NO MEANING'): err(f'{c}/{l}', 'word without a meaning: ' + x[11:])
        elif '!!' in x or 'STUCK' in x or 'LOADERR' in x: err(f'{c}/{l}', x.strip()[:200])

def main():
    if '--card-photos' in sys.argv: return print('\n'.join(card_photos()))
    a = [x.strip('/').split('/')[-1] for x in sys.argv[1:] if not x.startswith('-')]
    all_ = sorted(c for c in os.listdir(R + '/lessons') if os.path.exists(f'{R}/lessons/{c}/course.js'))
    for c in a:
        if c not in all_: sys.exit(f'no course lessons/{c}. Choose from: ' + ' '.join(all_))
    syntax(); memory(); moments(); clashes(); small(); print('Questions per course:')
    for c in a or all_: blanks(c)
    if a and (o := [e for e in dict.fromkeys(errors) if 'still open (___)' in e]): sys.exit('\n'.join('ERROR ' + e for e in o) + '\n\nFirst write everything that is marked ___. After that this plays the lessons and scenes.')
    info = {c: js_json(c, 'inspect.js', c) for c in (a or all_)}; info = {c: d for c, d in info.items() if d}; K = []
    for c, d in info.items(): K += content(c, d) or []; mixture(c, d); sharp(c, d); sounds(c, d); told(c, d); cards(c, d); visuals(c, d); wording(c, d); wordplan(c, d); colours(c); recs(c)
    across(info)
    for k in {k for k in K if k and K.count(k) > 1}: err('lessons', f'two lessons save under the same name: {k}')
    if info: sets(next(iter(info.values()))); app(info)
    with ThreadPoolExecutor(os.cpu_count() or 4) as ex:
        list(ex.map(lambda x: reward(*x), info.items())); list(ex.map(lambda x: wordspot(*x), info.items()))
        if '--quick' not in sys.argv:
            jobs = [(c, l, s) for c, d in info.items() for l in list(d['lessons']) + [''] for s in ((7, 23, 41, 59) if l else (7, 23))]
            list(ex.map(play, jobs)); print(f'Played {len(jobs)} times.')
    if '--quick' not in sys.argv: scenes(a)
    for n in notes: print('note ', n)
    for e in dict.fromkeys(errors): print('ERROR', e)
    print(f'\n{len(set(errors))} errors, {len(notes)} notes'); sys.exit(bool(errors))
if __name__ == '__main__': main()

