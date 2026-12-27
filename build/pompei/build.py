import re, json, sys
SRC='/home/claude/linguaviva/lessons/pizza/index.html'
OUT='/home/claude/linguaviva/lessons/pompei/index.html'
B='/home/claude/build/pompei/'
s=open(SRC).read()
def rep(a,b,count=1):
    global s
    n=s.count(a)
    assert n==count, (a[:70], n)
    s=s.replace(a,b)
def between(start, end, new, incl_end=True):
    global s
    i=s.index(start); j=s.index(end, i)
    if incl_end: j+=len(end)
    s=s[:i]+new+s[j:]

content=open(B+'content.js').read()
figs=open(B+'figs.js').read()
syms=open(B+'symbols.svg').read()
look=json.load(open(B+'look.json'))
gloss_add=json.load(open(B+'gloss_add.json'))
lemma_add=json.load(open(B+'lemma_add.json'))
practice=json.load(open(B+'practice.json'))
extra_css=open(B+'extra.css').read()

# head
s=re.sub(r'<title>.*?</title>','<title>Pompei · LinguaLecta</title>',s,1)
s=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="A mobile-first Italian reading course in six short lessons on Pompeii: bread, stepping stones and street food, election notices and graffiti, gladiators and the riot of AD 59, the eruption of Vesuvius and the letters of Pliny the Younger, the plaster casts of Fiorelli, and the rediscovery of the town from 1748 to today.">',s,1)
s=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="LinguaLecta: Italian micro-lessons on Pompeii, a Roman town and its last day">',s,1)

# css
pass
i=s.index('</style>'); s=s[:i]+extra_css+s[i:]

# theme colours: teal instead of terracotta
css_end=s.index('</style>')
css=s[:css_end]
s=css+s[css_end:]
rep('<p class="tocca">${st.toks.map(','<p class="tocca${st.toks.every(t=>t.length===1)?" big":""}">${st.toks.map(')

# zoom: the Continue button zooms in until the last level, with a small zoom-out button beside it
rep('cta.innerHTML = `<button class="go" id="go"></button>`;','cta.innerHTML = `<button class="zout" id="zout" aria-label="Zoom out" hidden>−</button><button class="go" id="go"></button>`;')
rep('  goBtn.onclick = next;\n','  goBtn.onclick = next;\n  $("#zout").onclick = ()=>{ ac(); zoomGo(ZI-1); };\n')
rep("  goBtn.innerHTML = (st.cta||\"Continua\") + ' <span aria-hidden=\"true\">↓</span>';\n}",
    "  const zm = zoomHere() && ZI < ZOOM.length-1;\n  cta.classList.toggle(\"zooming\", zoomHere());\n  const zo = $(\"#zout\"); if(zo) zo.hidden = !(zoomHere() && ZI > 0);\n  goBtn.innerHTML = zm ? (typeof zoomLabel===\"function\" ? zoomLabel() : 'Zoom in <span aria-hidden=\"true\">+</span>') : (st.cta||\"Continua\") + ' <span aria-hidden=\"true\">↓</span>';\n}")
rep('  if(S.step >= STEPS.length-1) return;\n  S.step++;','  if(zoomHere() && ZI < ZOOM.length-1){ zoomGo(ZI+1); return; }\n  if(S.step >= STEPS.length-1) return;\n  S.step++;')

# drawings
between('<linearGradient id="gCrust"', '</symbol>\n  </defs>', syms+'  </defs>')

# content
i=s.index('/* ============================================================\n   CONTENT'); j=s.index('const COURSE = {')
s=s[:i]+'/* ============================================================\n   CONTENT — course "Pompei", 6 short lessons (A1–A2)\n   Lessons: Una mattina a Pompei · I muri parlano · Gladiatori all anfiteatro · Il giorno del Vesuvio · Le forme nella cenere · Pompei ritrovata\n   Facts: see the notes at the end of this file.\n   ============================================================ */\n'+s[j:]
between('const COURSE = {', '\n/* tap-to-translate glossary', content+'\n/* tap-to-translate glossary', incl_end=False)
between('/* tap-to-translate glossary', '\n/* tap-to-translate glossary', '/* tap-to-translate glossary', incl_end=False) if False else None

# glossary, phrases, names, lemmas
m=re.search(r'const GLOSS = (\{.*?\});\n',s); G=json.loads(m.group(1)); G.update(gloss_add)
s=s[:m.start()]+'const GLOSS = '+json.dumps(G,ensure_ascii=False)+';\n'+s[m.end():]
m=re.search(r'const PHRASES = \[.*?\];\n',s)
PH=["plinio il giovane","plinio il vecchio","più o meno","fast food","in mezzo","in fondo","dopo cristo","avanti cristo","prima del","a carbone","al massimo","al giorno","ti aspetta","gene drive","lupo grigio","lupo rosso","più di","in meno","per sempre","fa paura","fare male","da solo","tocca a te","alla prossima","c'è","c'era","che cosa","a volte","a occhio nudo","di solito","per esempio","alla volta","più o meno","un po'","in fila","premio nobel","raggi x","doppia elica","scala a chiocciola","globuli rossi","globuli bianchi","globulo rosso","anemia falciforme","vasi del sangue","esseri umani","essere vivente","sala di controllo","gomitolo di lana","che schifo","lo sa","non lo sa","torni indietro"]
s=s[:m.start()]+'const PHRASES = '+json.dumps(PH,ensure_ascii=False)+';\n'+s[m.end():]
m=re.search(r'const FUNC = new Set\(\[.*?\]\);\n',s)
FN=["il","lo","la","i","gli","le","l'","un","uno","una","un'","friedrich","miescher","tubinga","germania","rosalind","franklin","londra","cambridge","james","watson","francis","crick","maurice","wilkins","africa","india","mediterraneo","atg","gag","gtg","a","t","c","g","dna","crispr","sole","he","jiankui","hong","kong","colossal","khaleesi","romolo","remo","roslin","institute","terni","prrs","fda","cd","ccr","hiv","doublesex","raffaello","victoria","miescher","kj","aulo","umbricio","scauro","carlo","borbone","celado","fiorelli","giuseppe","karl","brjullov","miseno","nocera","plinio","pompei","stabia","vatia","colosseo"]
s=s[:m.start()]+'const FUNC = new Set('+json.dumps(FN,ensure_ascii=False)+');\n'+s[m.end():]
m=re.search(r'const LEMMA = (\{.*?\});\n',s); LM=json.loads(m.group(1)); LM.update(lemma_add)
s=s[:m.start()]+'const LEMMA = '+json.dumps(LM,ensure_ascii=False)+';\n'+s[m.end():]

# extra verbs
i=s.index('const VERBS = (()=>{'); j=s.index('})();',i)+len('})();')
s=s[:j]+'\n'+open(B+'verbs_add.js').read()+s[j:]

# storage keys
rep('const COURSE_KEY = "lingualecta:pizza:course";','const COURSE_KEY = "lingualecta:pompei:course";')
s=s.replace('(q==="portafoglio" || MORE[q])','(q==="mattina" || MORE[q])').replace('(c==="portafoglio" || MORE[c])','(c==="mattina" || MORE[c])')
rep('  return "portafoglio"; })();','  return "mattina"; })();')
rep('if(LID !== "portafoglio"){','if(LID !== "mattina"){')
rep('const LESSON_IDS = ["portafoglio","pomodoro","margherita","forno"];','const LESSON_IDS = ["mattina","muri","anfiteatro","vesuvio","calchi","scavi"];')
rep('function lessonKey(id){ return id==="portafoglio" ? "lingualecta:pizza:portafoglio:v1" : MORE[id].meta.key; }','function lessonKey(id){ return id==="mattina" ? "lingualecta:pompei:mattina:v1" : MORE[id].meta.key; }')

# extra question formats (board formats H, J, B, 9, G)
rep('function quizHTML(st, i){\n  const a = S.qa[i];','function quizHTML(st, i){\n  if(XQ[st.q]) return XQ[st.q].html(st, i);\n  const a = S.qa[i];')
rep('function quizDone(st, a){\n  if(a==null) return false;','function quizDone(st, a){\n  if(XQ[st.q]) return XQ[st.q].done(st, a);\n  if(a==null) return false;')
xq=open(B+'xq.js').read()

# estimate: decimals with a comma, the slider keeps the unit and the step size
rep('const num = v => String(v).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");','const num = v => (Number.isInteger(+v) ? String(v).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") : (+v).toFixed(1).replace(".", ","));')
rep('  const sec = input.closest(".qbody"), n = Math.round(v/100);','  const st = STEPS[i], sec = input.closest(".qbody"), n = Math.round(v/(st.per||100));')
rep('  sec.querySelector(".sval").textContent = num(v);','  sec.querySelector(".sval").innerHTML = num(v) + (st.unit ? ` <small>${esc(st.unit)}</small>` : "");')

# photos + drawings
between('const PHOTOS = {', 'function ptl(items){ return ""; }', figs.rstrip()+'\n'+xq)
m=re.search(r'const PRACTICE = \{.*?\};\n',s)
s=s[:m.start()]+'const PRACTICE = '+json.dumps(practice,ensure_ascii=False)+';\n'+s[m.end():]

# hero
rep('const hp = PHOTOS[LESSON.hero] || PHOTOS.margherita;','const hp = PHOTOS[LESSON.hero] || PHOTOS.forum;')
rep('<a class="hcred" href="${hp.url}" target="_blank" rel="noopener">Foto: ${esc(hp.credit)}</a>','${hp.url?`<a class="hcred" href="${hp.url}" target="_blank" rel="noopener">Foto: ${esc(hp.credit)}</a>`:`<span class="hcred">${esc(hp.credit)}</span>`}')
rep('<div class="kicker">Lezione ${LESSON.n} di 4</div>','<div class="kicker">Lezione ${LESSON.n} di ${COURSE.lessons.length}</div>')

# end screen: Laboratorium
rep('${beast ? `<div class="ft">Bestiary · new page</div>` : LESSON.kind==="recipe" ? `<div class="ft">Cookbook · new recipe</div>` : ""}',
    '${beast ? `<div class="ft">Bestiary · new page</div>` : LESSON.kind==="recipe" ? `<div class="ft">Cookbook · new recipe</div>` : LESSON.kind==="lab" ? `<div class="ft">Laboratorium · elemento n. ${LESSON.lab.n} · ${LESSON.lab.sym}</div>` : ""}')
rep('${got?(beast?"✓ In your Bestiary":LESSON.kind==="recipe"?"✓ In your Cookbook":"✓ In your Discoveries"):(beast?"+ Add to Bestiary":LESSON.kind==="recipe"?"+ Add to Cookbook":"+ Add to Discoveries")}',
    '${got?(beast?"✓ In your Bestiary":LESSON.kind==="recipe"?"✓ In your Cookbook":LESSON.kind==="lab"?"✓ In your Laboratorium":"✓ In your Discoveries"):(beast?"+ Add to Bestiary":LESSON.kind==="recipe"?"+ Add to Cookbook":LESSON.kind==="lab"?"+ Add to Laboratorium":"+ Add to Discoveries")}')
rep('ad.textContent = LESSON.kind==="beast" ? "✓ In your Bestiary" : LESSON.kind==="recipe" ? "✓ In your Cookbook" : "✓ In your Discoveries";',
    'ad.textContent = LESSON.kind==="beast" ? "✓ In your Bestiary" : LESSON.kind==="recipe" ? "✓ In your Cookbook" : LESSON.kind==="lab" ? "✓ In your Laboratorium" : "✓ In your Discoveries";')
rep('    const A = LESSON.app;\n','    const A = LESSON.app; if(!A) return;   /* Laboratorium finds: the app reads them from this lesson\'s saved state */\n')

# loot
m=re.search(r'  const k = \{ portafoglio:"portafoglio".*?\n',s); s=s[:m.start()]+'  const k = LESSON.loot || "elica";\n'+s[m.end():]

# look
m=re.search(r'const ICE_LOOK = \{.*?\};\n',s); s=s[:m.start()]+'const ICE_LOOK = '+json.dumps(look)+';\n'+s[m.end():]
rep('const LOOK_NAME = "Pizzaiolo"','const LOOK_NAME = "Captain"')
rep('aria-label="La volpe con il look Pizzaiolo: camicia bianca, grembiule verde e cappello bianco da pizzaiolo"','aria-label="La volpe con il look Captain: giacca blu da capitano e cappello"')
rep('<p class="cen">Congratulazioni! Ora conosci la storia della pizza, dalla strada al forno a legna.</p><p class="cen2">Congratulations! Now you know the story of pizza, from the street to the wood-fired oven.</p>',
    '<p class="cen">Congratulazioni! Ora conosci Pompei: la sua vita, il suo ultimo giorno e la sua scoperta.</p><p class="cen2">Congratulations! Now you know Pompeii: its life, its last day and its rediscovery.</p>')
s=s.replace('Camicia bianca, grembiule verde e cappello bianco: pronto per il forno a legna!<span>A white shirt, a green apron and a white cap: ready for the wood-fired oven!</span>',
            'Giacca blu e cappello da capitano, come Plinio il Vecchio, comandante delle navi!<span>A blue jacket and a hat, like Pliny the Elder, commander of the fleet!</span>')
rep('say("Pizzaiolo!");','say("Capitano!");')
m=re.search(r'const RECS = \[.*?\n\];\n',s,re.S)
s=s[:m.start()]+'''const RECS = [
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.jpg" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/066d314705ca.jpg" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.jpg" },
  { href:"../crispr/", it:"CRISPR: le forbici del DNA", en:"CRISPR", img:"../../images/971d735c0dce.jpg" },
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.jpg" }
];
'''+s[m.end():]

# course page
m=re.search(r'  const SHELF = \[.*?\];\n',s,re.S)
s=s[:m.start()]+'  const SHELF = [["mattina","pane"],["muri","manifesto"],["anfiteatro","elmo"],["vesuvio","lettera"],["calchi","bracciale"],["scavi","focaccia"]].map(([id,f])=>[id,f,`<svg viewBox="0 0 100 100"><use href="#${f}"/></svg>`]);\n'+s[m.end():]
rep('<use href="#pizzaline" color="#fff"/>','<use href="#pompline" color="#fff"/>')
rep('<div class="kicker">Cultura · 4 lezioni</div>','<div class="kicker">Storia · Pompei · ${COURSE.lessons.length} lezioni</div>')

# sources note at the end
i=s.index('   - Naples in the 1700s'); a=s.rfind('/*',0,i); b=s.index('*/',i)+2
s=s[:a]+open(B+'notes.txt').read().rstrip()+s[b:]

s=s.replace('PHOTOS AND DRAWINGS — the pizza course','PHOTOS AND DRAWINGS — the CRISPR part 2 course').replace('/* the folding pizza (lesson 1) */','/* (pizza fold drawing styles, unused here) */')
open(OUT,'w').write(s)
print('written', len(s))


