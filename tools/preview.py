#!/usr/bin/env python3
"""Makes one self-contained page to look at in the browser pane, with a made-up learner. No server needed.

  python3 tools/preview.py app                              the app, new learner           -> _preview_app.html
  python3 tools/preview.py app pasta=all pizza=2            finished pasta, 2 pizza lessons
  python3 tools/preview.py pizza pizza=3                    the pizza course page          -> _preview_pizza.html
  python3 tools/preview.py app pasta=all --old origin/main  the same learner in an older version -> _preview_app_old.html

  --store f.json   use exactly this saved progress (localStorage as JSON)
  --no-photos   smaller page (the browser pane opens at most 20 MB)

In the app page, __go("/atlas") in the browser opens a page. Delete the _preview files afterwards: rm _preview_*
"""
import base64, glob, json, os, re, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
MT = {'svg': 'image/svg+xml', 'avif': 'image/avif', 'jpg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}
BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
arg = sys.argv[1:]
def opt(n):
    if n in arg: i = arg.index(n); v = arg[i + 1]; del arg[i:i + 2]; return v
def flag(n):
    if n in arg: arg.remove(n); return True
old, storef, small = opt('--old'), opt('--store'), flag('--no-photos')
if not arg: sys.exit(__doc__)
what, prog = arg[0], dict(x.split('=') for x in arg[1:])

def courses():
    out = subprocess.run([JSC, '-e', 'globalThis.window=globalThis;load("lessons/shared/ll-courses.js");print(JSON.stringify(LLCourses))'], cwd=R, capture_output=True, text=True).stdout
    return {c['dir']: c for c in json.loads(out)}
def learner():
    if storef: return json.load(open(storef))
    s = {}; C = courses()
    for d, n in prog.items():
        ids = [l[0] for l in C[d]['lessons']]; done = ids if n == 'all' else ids[:int(n)]; t = open(f'{R}/lessons/{d}/course.js', encoding='utf-8').read(); t = t[t.index('const LESSONS'):]
        st = {'done': True, 'step': 12, 'total': 13, 'found': []}
        for i in done: s[re.search(r'"?id"?: ?"%s"[^\n]*?"?key"?: ?"([^"]+)"' % i, t).group(1)] = json.dumps(st)
        s[C[d]['key']] = json.dumps({'lessons': {i: st for i in done}, 'cur': (ids + [ids[-1]])[len(done)], 't': 1000 + len(s)})
    return s

root = R
if old:
    tmp = tempfile.mkdtemp(); root = tmp
    a = subprocess.run(['git', 'archive', old, 'index.html', 'app', 'lessons', 'images'], cwd=R, capture_output=True, check=True).stdout; subprocess.run(['tar', '-x', '-C', tmp], input=a, check=True)
def uri(n):
    f = f'{root}/images/{n}'
    tool = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'photo')          # tools/photo.swift: smaller copies, so that big photos fit
    if not small and n.endswith('.jpg') and os.path.exists(f) and os.path.getsize(f) > 90000 and os.path.exists(tool):
        o = os.path.join(tempfile.gettempdir(), 'small-' + n[:-4].replace('/', '-'))
        subprocess.run([tool, f, o, '0', '0', '0', '0', '700'], capture_output=True)
        if os.path.exists(o + '.jpg'): f = o + '.jpg'
    return BLANK if small and not n.startswith('find-') or not os.path.exists(f) or os.path.getsize(f) > (260000 if what == 'app' else 500000) else 'data:%s;base64,%s' % (MT[n.rsplit('.', 1)[1]], base64.b64encode(open(f, 'rb').read()).decode())
page = 'index.html' if what == 'app' else f'lessons/{what}/index.html'; base = os.path.dirname(f'{root}/{page}')
rd = lambda u: open(os.path.normpath(f'{base}/{u}'), encoding='utf-8').read()
def js(u):
    t = rd(u)
    t = t.replace('return (base || "") + "images/find-" + FINDS[id].id + ".svg";', 'return window.__FI[FINDS[id].id];').replace('dir+"48a74b311806.svg"', json.dumps(uri('48a74b311806.svg')))
    t = re.sub(r'(?:\.\./\.\./)?images/([\w/-]+\.(?:svg|avif|jpg|png|webp))', lambda m: uri(m.group(1)), t)
    if u.endswith('app/app.js'):   # files that load later, page changes, and moves to a lesson page
        a = 'let s=document.createElement("script");s.src="app/"+file+".js";'; assert a in t
        t = t.replace(a, 'if(window.__C[file]){try{(0,eval)(window.__C[file]);LLDONE[file]=1;return ok()}catch(e){console.error("LOAD "+file+" "+e);return no()}}' + a)
        t = t.replace('var da=LLAPP.catalog', 'window.__go=Kc;var da=LLAPP.catalog', 1).replace('location.replace(to)', '(window.__to=to)')
    return t.replace('</script', '<\\/script')
later = {os.path.relpath(f, root + '/app')[:-3]: js(os.path.relpath(f, root)) for f in glob.glob(root + '/app/courses/*.js')[:0 if not small else 1] + [root + '/app/dictionary.js', root + '/app/practice.js']} if what == 'app' else {}
h = rd(os.path.basename(page)); defer = []
h = re.sub(r'<link[^>]*(?:googleapis|icon)[^>]*>', '', h)
h = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>' + re.sub(r'url\((?!["\']?data)[^)]*\)', 'none', rd(m.group(1))) + '</style>', h)
def tag(m):
    c = '<script>' + js(m.group(2)) + '</script>'
    if m.group(1): defer.append(c); return ''
    return c
h = re.sub(r'<script (defer )?src="([^"]+)"></script>', tag, h).replace('</body>', ''.join(defer) + '</body>')
finds = {n[5:-4]: uri(n) for n in os.listdir(root + '/images') if n.startswith('find-')}; e = lambda o: json.dumps(o).replace('</', '<\\/')
h = h.replace('<head>', '<head><script>window.__C=%s;window.__FI=%s;try{localStorage.clear();var __s=%s;for(var k in __s)localStorage.setItem(k,__s[k])}catch(e){document.title="NO STORAGE "+e}</script>' % (e(later), e(finds), e(learner())), 1)
o = f"_preview_{what}{'_old' if old else ''}.html"; open(f'{R}/{o}', 'w', encoding='utf-8').write(h); print(o, len(h.encode()) // 1024, 'KB')
