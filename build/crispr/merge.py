"""Builds the inputs of the merged CRISPR course (8 lessons) from the part 1 and part 2 sources."""
import re, json
A='/home/claude/build/crispr1/'; B='/home/claude/build/crispr2/'; O='/home/claude/build/crispr/'
a=open(A+'content.js').read(); b=open(B+'content.js').read()
def grab(src, start, endpat):
    i=src.index(start); m=re.compile(endpat, re.S).search(src, i); return src[i:m.end()]
# part 2: PG → PG2, lesson 1 → MORE.taglio
pg2=grab(b,'const PG = {',r'\n\};\n').replace('const PG = {','const PG2 = {',1)
steps=grab(b,'let STEPS = [',r'\n\];\n')[len('let STEPS = '):-2].replace('own:PG,','own:PG2,')
warm=grab(b,'let WARM = [',r'\n\];\n')[len('let WARM = '):-2]
def obj(name):
    m=re.search(r'let '+name+r' = (\{.*?\});\n', b, re.S); return m.group(1)
nxt=obj('NEXT'); disc=obj('DISCOVERY'); lesson=obj('LESSON')
words=re.search(r'let WORDS = (\[.*?\]);\n', b, re.S).group(1)
more_b=b[b.index('const MORE = {')+len('const MORE = {'):b.rindex('};')].rstrip().replace('own:PG,','own:PG2,')
taglio='\ntaglio: {\n  meta: '+lesson+',\n  warm: '+warm+',\n  spots: [],\n  steps: '+steps+',\n  next: '+nxt+',\n  disc: '+disc+',\n  words: '+words+'\n},'
# lesson numbers 5-8
taglio=taglio.replace('id:"taglio", n:1,','id:"taglio", n:5,')
for k,n in [("victoria",6),("kj",7),("piatto",8)]:
    more_b=re.sub(r'(meta: \{ id:"%s", n:)\d'%k, r'\g<1>%d'%n, more_b)
# part 1: course list, forbici → taglio
a=re.sub(r'const COURSE = \{.*?\n\};\n', '''const COURSE = {
  title: "CRISPR: le forbici del DNA",
  en: "CRISPR: from bacteria to medicine",
  chest: "crispr",
  lessons: [
    { id:"yogurt", it:"Una guerra nello yogurt", en:"A war in the yogurt", min:6, ready:true },
    { id:"saline", it:"Le saline di Alicante", en:"The salt pans of Alicante", min:6, ready:true },
    { id:"memoria", it:"La memoria dei batteri", en:"The bacteria's memory", min:6, ready:true },
    { id:"forbici", it:"Le forbici con il GPS", en:"Scissors with GPS", min:6, ready:true },
    { id:"taglio", it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", min:6, ready:true },
    { id:"victoria", it:"La cura di Victoria", en:"Victoria's cure", min:6, ready:true },
    { id:"kj", it:"Il piccolo KJ", en:"Little KJ", min:6, ready:true },
    { id:"piatto", it:"CRISPR nel piatto", en:"CRISPR on your plate", min:6, ready:true }
  ]
};
''', a, count=1, flags=re.S)
old_end='''      { k:"p", it:"Lo scopri nel prossimo corso: CRISPR nella medicina e nel cibo!", en:"You'll find out in the next course: CRISPR in medicine and food!" }'''
assert old_end in a
a=a.replace(old_end,'''      { k:"p", it:"Lo scopri nella prossima lezione: CRISPR arriva in ospedale!", en:"You'll find out in the next lesson: CRISPR goes to hospital!" }''')
i=a.index('meta: { id:"forbici"'); j=a.index('}',a.index('lab:',i))
seg=a[i:j]
if 'nextId:' not in seg: a=a[:i]+seg.replace('kind:"lab",','kind:"lab", nextId:"taglio",',1)+a[j:]
a=a.replace('''  next: null,
  disc: { id:"crispr1/forbici:fact"''','''  next: { it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", img:"../../images/470e322e5a02.jpg", pos:"50% 50%", alt:"Una doppia elica rosa e blu che brilla come il vetro", credit:"Illustrazione (AI)", url:"",
    qEn:"After the cut: how a cell repairs DNA, and a pencil that changes a single letter." },
  disc: { id:"crispr1/forbici:fact"''')
# part 2 lead-in now continues the same course
a2_old='Benvenuto nel secondo corso su CRISPR! Ora sai che Cas9 è una forbice per il DNA. In questo corso la vediamo al lavoro: negli ospedali e nei campi.'
a2_new='Ora sai che Cas9 è una forbice per il DNA. Da questa lezione la vediamo al lavoro: negli ospedali e nei campi.'
e2_old='Welcome to the second CRISPR course! Now you know Cas9 is a pair of scissors for DNA. In this course we see it at work: in hospitals and in fields.'
e2_new='Now you know Cas9 is a pair of scissors for DNA. From this lesson on we see it at work: in hospitals and in fields.'
assert a2_old in taglio; taglio=taglio.replace(a2_old,a2_new).replace(e2_old,e2_new)
# join
k=a.index('\nlet STEPS = [')
a=a[:k]+'\n'+pg2+a[k:]
end=a.rindex('};')
a=a[:end].rstrip()+','+taglio+more_b+'\n};\n'
a=a.replace('key:"lingualecta:crispr1:forbici:v1", last:true,','key:"lingualecta:crispr1:forbici:v1",')
open(O+'content.js','w').write(a)
# figs: part 2's objects are added to part 1's
fb=open(B+'figs.js').read()
fb=fb.replace('const PHOTOS = {','Object.assign(PHOTOS, {',1)
lines=fb.split('\n'); lines[7]='});'   # end of PHOTOS (line 8)
fb='\n'.join(lines)
for l in ['const ING = {};','const ZOOM = []; let ZI = 0;','function zoomHere(){ return false; }','function zoomGo(){}']: fb=fb.replace(l+'\n','',1)
fb=fb.replace('const FIG = {','Object.assign(FIG, {',1)
i=fb.index('Object.assign(FIG, {'); j=fb.index('\n};\n',i); fb=fb[:j]+'\n});\n'+fb[j+4:]
open(O+'figs.js','w').write(open(A+'figs.js').read().rstrip()+'\n/* ===== part 2 (medicine and food) ===== */\n'+fb)
# the rest
sa=open(A+'symbols.svg').read(); sb=open(B+'symbols.svg').read().replace('id="gGlass"','id="gGlass2"').replace('url(#gGlass)','url(#gGlass2)')
open(O+'symbols.svg','w').write(sa.rstrip()+'\n'+sb)
for f in ['gloss_add.json','lemma_add.json','practice.json']:
    d=json.load(open(A+f)); d.update(json.load(open(B+f))); json.dump(d,open(O+f,'w'),ensure_ascii=False,indent=1)
open(O+'verbs_add.js','w').write(open(A+'verbs_add.js').read()+'\n'+open(B+'verbs_add.js').read())
open(O+'extra.css','w').write(open(A+'extra.css').read()+'\n'+open(B+'extra.css').read())
open(O+'xq.js','w').write(open(B+'xq.js').read())
open(O+'tok.js','w').write(open(B+'tok.js').read())
open(O+'look.json','w').write(open(A+'look.json').read())
open(O+'notes.txt','w').write(open(A+'notes.txt').read().rstrip().rstrip('*/').rstrip()+'\n\n'+open(B+'notes.txt').read().lstrip().lstrip('/*'))
open(O+'figs.js','a').write('\n'+open('/home/claude/build/anim/cas9.js').read()+'\n'+open('/home/claude/build/anim/stepper.js').read())
open(O+'extra.css','a').write('\n'+open('/home/claude/build/anim/ix.css').read()+'\n'+open('/home/claude/build/anim/anim.css').read())
c=open(O+'content.js').read(); k='{ k:"h", t:"2012: cambiamo la guida!" },'
assert k in c; c=c.replace(k, k+'\n      { k:"fig", f:"cas9" },',1); open(O+'content.js','w').write(c)
print('merged inputs written')
