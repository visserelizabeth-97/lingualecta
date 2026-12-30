#!/usr/bin/env python3
"""An empty form for a new course: its folder, its scenes and its lines in the two lists, with every part in place.
What still has to be written is marked ___ and python3 tools/check.py <folder> says which lines are still open.

  python3 tools/new.py cioccolato "Il cioccolato" "Chocolate" cultura seme torino fabbrica bacio
                       folder     Italian title   English     topic   a short name for every lesson
"""
import os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    if len(sys.argv) < 8 or not all(re.fullmatch(r'[a-z0-9-]+', x) for x in [sys.argv[1], *sys.argv[4:]]): sys.exit(__doc__)
    c, it, en, topic, *ids = sys.argv[1:]; D = f'{R}/lessons/{c}'; read = lambda p: open(f'{R}/{p}', encoding='utf-8').read()
    if '"' in it + en: sys.exit('No " in a title, please')
    if os.path.exists(D): sys.exit(f'lessons/{c} exists already')
    def lesson(n, i):
        last = n == len(ids) - 1
        more = f''',
      /* a side story of 80 to 110 Italian words: in at least 1 lesson, in at most half of them */
      {{ k:"more", p:"cover{n + 1}", title:"___", paras:[["___", "___"], ["___", "___"]] }}''' if n == 0 else ''
        story = lambda title, extra='', cta='Continua', more='': f'''  {{ type:"story", cta:"{cta}", blocks:[
      {extra or f'{{ k:"h", t:"{title}" }},'}
      {{ k:"p", it:"___", en:"___" }},
      {{ k:"p", it:"___", en:"___" }}{more}
  ]}},'''
        return f'''  /* ---------- lesson {n + 1}: ___ ---------- */
  /* visuals: go through the whole list in docs/visuals.md before you write, and use what fits: ___ */
  {i}: {{
  meta: {{ id:"{i}", n:{n + 1}, it:"___", en:"___", key:"lingualecta:{c}:{i}:v1", hero:"cover{n + 1}"{'' if last else f', nextId:"{ids[n + 1]}"'} }},
  /* four words that the story needs, at least one of them an everyday word. Each comes back 3 times in this lesson, 2 of them in a later lesson */
  phrases: [["___", "___"]],   /* 1 to 6 useful phrases that stand in the story: [the words there, the phrase in STORY in ll-core.js] */
  warm: [
    {{ it:"___", en:"___", ex:"___ *___* ___.|___", c:["#d9663f","#a8432a","#86331f"] }},
    {{ it:"___", en:"___", ex:"___ *___* ___.|___", c:["#3f7fa3","#1d4a6b","#163a55"] }},
    {{ it:"___", en:"___", ex:"___ *___* ___.|___", c:["#8a5a32","#6b4224","#53331c"] }},
    {{ it:"___", en:"___", ex:"___ *___* ___.|___", c:["#6f9a3e","#4b7128","#3a581f"] }}
  ],
  steps: [
  {{ type:"hero", cta:"Inizia" }},
  {{ type:"warmup", cta:"Continua" }},
{story('', '{ k:"label", t:"___" }, { k:"photo", f:"___" },')}
  /* question 1: ___ */
  {{ type:"quiz", q:"___", cta:"Continua" }},
{story('___')}
{story('___')}
  /* the grammar spot: the app fills it. The fallback is for learners who get no grammar this time */
  {{ type:"quiz", q:"slot", cta:"Continua", own:PG, fallback:{{ type:"quiz", q:"completa", cta:"Continua", before:"___", after:".", en:"___", opts:["___","___","___"], ok:0, good:"Giusto!", bad:"Quasi!", say:"___", sayEn:"___" }} }},
{story('___', more=more)}
  /* question 2: ___ */
  {{ type:"quiz", q:"___", cta:"Continua" }},
{story('___')}
  /* the word spot: a word that this learner has to see again, in a sentence of the story above. The fallback is for learners without such a word */
  {{ type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{{ type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «___».", toks:["___"], ok:0, en:"___", good:"Giusto!", bad:"Quasi!" }} }},
{story('___', cta='Finisci il corso' if last else 'Finisci la lezione')}
  {{ type:"end" }}
  ],
  next: {'null' if last else '{ it:"___", en:"___", img:"___", pos:"50% 50%", alt:"___", credit:"___" }'}
  }}'''
    js = f'''/* ============================================================
   CONTENT — course "{it}" ({len(ids)} short lessons)
   Made with tools/new.py. Everything that still has to be written is marked ___
   How a lesson works is in lessons/shared/ (see lessons/README.md), the rules are in skills/new-course/.
   ============================================================ */
const COURSE = {{
  title: "{it}",
  en: "{en}",
  chest: "{c}",
  lessons: [
{(',' + chr(10)).join(f'    {{ id:"{i}", it:"___", en:"___", min:6, ready:true }}' for i in ids)}
  ],
  key: "lingualecta:{c}:course",
  icon: "{c}line",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "___",
  done: {{ it:"___", en:"___" }}
}};

/* one sentence that makes you curious, only in English, 45 to 90 characters */
const INTRO = {{
{(',' + chr(10)).join(f'  {i}: "___"' for i in ids)}
}};

/* the small drawing on the warm-up cards: ___ */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/></svg>';

/* the grammar steps' own examples: ___ copy PG from lessons/pizza/course.js and replace every sentence */
const PG = {{}};

const LESSONS = {{
{(',' + chr(10)).join(lesson(n, i) for n, i in enumerate(ids))}
}};

/* only words that mean something else in this course. All other meanings: lessons/shared/ll-words.js */
Object.assign(GLOSS, {{
}});
/* words that belong together and are tapped as one ("c'è", "per strada") */
const PHRASES = [];
/* words that nobody saves: articles and names */
const FUNC = new Set(["il","lo","la","i","gli","le","l'","un","uno","una","un'"]);

const PHOTOS = {{
{(',' + chr(10)).join(f'  cover{n + 1}:{{ src:"../../images/cover-{c}-{i}.avif", alt:"___", pos:"50% 50%", cap:"___", credit:"___", license:"___", url:"___" }}' for n, i in enumerate(ids))}
}};
const FIG = {{
}};
/* what to read next */
const RECS = [
  {{ href:"../___/", it:"___", en:"___", img:"___" }}
];

/* FACT NOTES: every date, number and name with its two sources: ___ */

startCourse();
'''
    page = read('lessons/pizza/index.html')
    page = re.sub(r'<title>.*?</title>', f'<title>{it} · LinguaLecta</title>', page)
    page = re.sub(r'(<meta name="(?:claude:search|description)" content=")[^"]*', r'\1___', page)
    page = re.sub(r'<!-- a pizza outline.*?</symbol>', f'<!-- the drawing of the course: ___ -->\n    <symbol id="{c}line" viewBox="0 0 240 170"><circle cx="120" cy="85" r="60" fill="none" stroke="currentColor" stroke-width="6"/></symbol>', page, flags=re.S)
    mini = '\n\n'.join(f'''/* ---------- after lesson {n + 1}: ___ ---------- */
SCENES["{c}/{i}"] = {{ at: "___", kind: "___", steps: [
  /* 4 exercises of the story, all different (docs/exercises.md), the right answer first. PRACTISE is filled by the app for this learner */
  {{ fmt: "rispondi", speak: 1, who: "___", line: "___", lineEn: "___", options: [
    {{ t: "___", en: "___" }},
    {{ t: "___", en: "___", re: ["___", "___"] }},
    {{ t: "___", en: "___", re: ["___", "___"] }}], re: ["___", "___"] }},
  PRACTISE,
  {{ fmt: "___" }},
  {{ fmt: "___" }},
  PRACTISE,
  {{ fmt: "scrivi", before: "___", answer: "___", after: ".", cue: "___", en: "___" }}
], end: {{ can: "___", t: "___", p: ["___"] }} }};''' for n, i in enumerate(ids[:-1]))
    scenes = f'''/* Italian in Action: the scenes of "{it}". Made with tools/new.py; what still has to be written is marked ___
   The exercises are explained in docs/exercises.md, the rules in skills/new-scene/. The kinds of place are in places.js: at = the name of this place, kind = what kind of place it is. */
{{
{mini}

/* ---------- after the last lesson: ___ ---------- */
SCENES["{c}/big"] = {{ at: "___", kind: "___", cover: {{ ph: ["___", "___", ["___", "___"], "50% 50%"], line: "___" }}, story: {{
  0: {{ title: "___", ph: ["___", "___", ["___", "___"]], it: "___", en: "___" }}
}}, steps: [
  /* 9 to 11 steps: the words of the last lesson, and every word that did not come back yet: ___ */
  {{ fmt: "rispondi", who: "___", line: "___", lineEn: "___", options: ["___", "___", "___"], re: ["___", "___"] }},
  {{ fmt: "___" }},
  GRAMMAR("g41.1"),
  PHRASE("end", {{ fmt: "libero", star: 2, speak: 1, head: "___", who: "___", line: "___", lineEn: "___", example: "___", good: ["___"], re: "___" }}),
  {{ fmt: "scrivi", before: "___", answer: "___", after: ".", cue: "___", en: "___" }}
], last: () => PARA("___", "___"),
  end: {{ can: "___", p: ["___", "___"] }} }};
}}
'''
    entry = f'''{{ id:"{c}", dir:"{c}", key:"lingualecta:{c}:course", topic:"{topic}",
  titleIt:"{it}", title:"{en}", short:"{it}",
  tagline:"___", description:"___",
  motif:"volcano", hue:"terracotta",
  photo:{{"src": "images/cover-{c}-{ids[0]}.avif", "alt": "___", "position": "center", "credit": "___", "license": "___", "source": "___"}},
  lessons:[
{(',' + chr(10)).join(f'    ["{i}", "___", "___", "images/cover-{c}-{i}.avif"]' for i in ids)} ],
  find:{{ id:"{c}", pool:"___", item:"___", c:"#c98a4b", it:"___", en:"___", fact:"___", factEn:"___" }} }}
'''
    lst = ''.join(f'  ["{c}/{i}", "___", "___"],\n' for i in ids[:-1]) + f'  ["{c}/big", "___", "___", "___", "___", "___", "___"]\n'
    C, S = 'lessons/shared/ll-courses.js', 'lessons/shared/ll-scenes.js'; a, b = read(C), read(S)
    k = a.index('\n];', a.index('window.LLCourses = [')); m = b.index('\n];', b.index('var LIST = ['))
    comma = lambda t, x: t[:x].rstrip() + ('' if t[:x].rstrip().endswith(',') else ',') + '\n'
    os.makedirs(D)
    for f, t in {f'lessons/{c}/course.js': js, f'lessons/{c}/course.css': f'/* LinguaLecta course: {it}. Drawings of this course only; everything else is in lessons/shared/ll-lesson.css */\n',
                 f'lessons/{c}/index.html': page, f'scenes/{c}.js': scenes, C: comma(a, k) + entry.rstrip() + a[k:], S: comma(b, m) + lst.rstrip() + b[m:]}.items():
        open(f'{R}/{f}', 'w', encoding='utf-8').write(t); print('wrote ', f)
    print(f'\nNow write everything that is marked ___ (skills new-course and new-scene), then: python3 tools/check.py {c}')
if __name__ == '__main__': main()
