#!/usr/bin/env python3
"""What do the courses still lack? Read this AFTER the topic of a new course or scene is chosen: courses are chosen for their story.
It helps to choose between two words, formats or places that both fit.

  python3 tools/needs.py
"""
import collections, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check as C

def main():
    names = sorted(c for c in os.listdir(C.R + '/lessons') if os.path.exists(f'{C.R}/lessons/{c}/course.js'))
    with ThreadPoolExecutor(4) as ex: info = {c: d for c, d in zip(names, ex.map(lambda c: C.js_json(c, 'inspect.js', c), names)) if d}
    W = [x for d in info.values() for x in d['words'].values()]; core = next(iter(info.values()))['core']; n = collections.Counter(); show = lambda L: ', '.join(L) or 'none'
    for x in W: n.update(set(x['told']) | set(x['quiz']) | set(x['warm']))
    word = lambda i: i[2:].split('#')[0]
    print(f'COMMON WORDS IN NO LESSON ({sum(not n[i] for i in core)} of {len(core)})\n  ' + show([word(i) for i in core if not n[i]]))
    print(f'\nCOMMON WORDS IN ONLY 1 OR 2 LESSONS\n  ' + show([word(i) for i in core if 0 < n[i] < 3]))
    warm = collections.Counter(i for x in W for i in x['warm'])
    print(f'\nLESSON WORDS THAT ARE IN ONE LESSON ONLY\n  ' + show(sorted(word(i) for i in warm if n[i] < 2)))
    q = collections.Counter((s['fallback'] if s.get('of') == 'word' else s)['q'] for d in info.values() for l in d['lessons'].values() for s in l['steps'] if s['type'] == 'quiz' and (s['q'] != 'slot' or s.get('of') == 'word'))
    print('\nQUESTION FORMATS IN LESSONS, least used first\n  ' + ' · '.join(f'{k} {v}' for k, v in sorted(q.items(), key=lambda x: x[1])))
    t = open(C.R + '/lessons/shared/ll-scenes.js', encoding='utf-8').read(); T = re.findall(r'^\s*\["(\w+)", "[^"]*", "([^"]*)", \'<', t, re.M); used = collections.Counter(re.findall(r'/big", "[^"]*", "[^"]*", "(\w+)"', t))
    print('\nTOPICS OF BIG SCENES, least used first\n  ' + ' · '.join(f'{b} {used[a]}' for a, b in sorted(T, key=lambda x: used[x[0]])))
    files = [f for f in os.listdir(C.R + '/scenes') if f.endswith('.js') and f not in ('play.js', 'places.js', 'page.js')]; S = ''.join(open(f'{C.R}/scenes/{f}', encoding='utf-8').read() for f in files)
    every = [(k, m[1].strip()) for m in re.findall(r'^\| ((?:`\w+` ?)+)\| ([^|]+)\| [^|]*\| ([^|]*)\|', open(C.R + '/docs/exercises.md', encoding='utf-8').read(), re.M) if re.search('[LMB]', m[2]) for k in re.findall(r'\w+', m[0])]; f = collections.Counter(re.findall(r'\bfmt: ?"(\w+)"', S))
    for d in info.values(): f.update(s['ex']['fmt'] for l in d['lessons'].values() for s in l['steps'] if s.get('q') == 'ex')
    print('\nEXERCISES IN SCENES (and the same ones in lessons), least used first. The rules: docs/exercises.md\n  ' + ' · '.join(f'{k} ({n}) {f[k]}' for k, n in sorted(every, key=lambda x: f[x[0]])))
    kinds = sorted(set(re.findall(r'^GR\("(\w+)"', open(C.R + '/scenes/places.js', encoding='utf-8').read(), re.M))); k = collections.Counter(re.findall(r'kind: "(\w+)"', S))
    print('\nPLACES WITH LINES READY (used so often)\n  ' + ' · '.join(f'{x} {k[x]}' for x in kinds))
    print('\nCOURSES WITHOUT SCENES\n  ' + show([c for c, d in info.items() if not d['scenewords']]))
if __name__ == '__main__': main()
