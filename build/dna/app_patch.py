import json, re
P='/home/claude/linguaviva/index.html'
s=open(P).read()
def rep(a,b,count=1):
    global s
    n=s.count(a); assert n==count,(a[:80],n); s=s.replace(a,b)
look=json.load(open('/home/claude/build/dna/look.json'))
syms=open('/home/claude/build/dna/symbols.svg').read()

# 1. course card
card=('{id:"dna",topicId:"scienza",title:"How DNA Works",titleIt:"Il libro della vita",externalHref:"lessons/dna/",lessonCount:5,'
 'tagline:"A castle laboratory, four letters, a famous photo and one wrong letter, in five short stories.",'
 'description:"Zoom into your body until you reach the letters of life. Find DNA in a castle kitchen with Friedrich Miescher, learn its four-letter alphabet, see how Rosalind Franklin\'s Photo 51 revealed the double helix, read your genes like recipes, and find out how one wrong letter causes sickle cell disease. The first step before the CRISPR courses.",'
 'motif:"dna",hue:"olive",photo:{"src":"images/066d314705ca.jpg","alt":"An old black and white portrait of Friedrich Miescher, a man with a beard","position":"center 25%","credit":"Unknown photographer, Wikimedia Commons","license":"Public domain","source":"https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg"},modules:[]},')
rep('{id:"lego",topicId:"business",', card+'{id:"lego",topicId:"business",')

# 2. summary helpers
rep('function llPizzaDone(k){let s=llPizzaSum();return!!(s.L[k]&&s.L[k].done)}',
 'function llPizzaDone(k){let s=llPizzaSum();return!!(s.L[k]&&s.L[k].done)}'
 ' /* LinguaLecta (24 Dec 2026): the DNA course (lessons/dna, 5 lessons) writes its summary to lingualecta:dna:course */'
 ' var LLDNA=[["castello","Il DNA in un castello","DNA in a castle","images/066d314705ca.jpg"],["lettere","Quattro lettere","Four letters","images/470e322e5a02.jpg"],["elica","La scala a chiocciola","The spiral staircase","images/4a5134abd119.jpg"],["ricetta","Il libro di ricette","The recipe book","images/c1b26b89792f.jpg"],["errore","Un errore di stampa","A misprint","images/cfce5591d6c3.jpg"]];'
 ' function llDnaSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:dna:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLDNA.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"castello",cur=LLDNA.find(x=>x[0]===curId)||LLDNA[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLDNA.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLDNA.length?part:0))/LLDNA.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}'
 ' function llDnaDone(k){let s=llDnaSum();return!!(s.L[k]&&s.L[k].done)}'
 ' function llDnaFound(k){let s=llDnaSum();return!!(s.L[k]&&(s.L[k].found||[]).length)}')

# 3. Home "continue" card
rep(' if(pzK&&(!(ice&&is.any&&!is.all)||zs.t>iceT)&&(!paK||zs.t>ps.t))return pzK;',
 ' let dz=da.find(c=>c.id==="dna"),ds=llDnaSum(),dzK=dz&&ds.any&&!ds.all?{c:dz,src:ds.cur[3],title:ds.cur[1],en:ds.cur[2],p:ds.p,mid:ds.mid}:null;'
 ' if(dzK&&ds.t>=Math.max(pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return dzK;'
 ' if(pzK&&(!(ice&&is.any&&!is.all)||zs.t>iceT)&&(!paK||zs.t>ps.t))return pzK;')
# 4. For you
rep('c.id==="pizza"?llPizzaSum().any:!!e.enrollments[c.id]','c.id==="pizza"?llPizzaSum().any:c.id==="dna"?llDnaSum().any:!!e.enrollments[c.id]')
rep('c.id==="pizza"?llPizzaSum().t:last(c)','c.id==="pizza"?llPizzaSum().t:c.id==="dna"?llDnaSum().t:last(c)')
# 5. courses done
rep('||c.id==="pizza"&&llPizzaSum().all)n++','||c.id==="pizza"&&llPizzaSum().all||c.id==="dna"&&llDnaSum().all)n++')
# 6. started / full / percent
rep('if(id==="pizza")return llPizzaSum().any;','if(id==="pizza")return llPizzaSum().any;if(id==="dna")return llDnaSum().any;')
rep('if(id==="pizza")return llPizzaSum().all;','if(id==="pizza")return llPizzaSum().all;if(id==="dna")return llDnaSum().all;')
rep('if(c.id==="pizza"){let zs=llPizzaSum();return zs.all?1:zs.p}','if(c.id==="pizza"){let zs=llPizzaSum();return zs.all?1:zs.p}if(c.id==="dna"){let ds=llDnaSum();return ds.all?1:ds.p}')

# 7. Laboratorium: one element per lesson
rep('LLLB2=[[1,"Dn","Il DNA","bio","lb_dna","crispr","Una scala a spirale con le istruzioni di ogni essere vivente.","A spiral ladder with the instructions for every living thing."],',
 'LLLB2=[[1,"Dn","Il DNA","bio","lb_dna","dna","Una scala a spirale con le istruzioni di ogni essere vivente. Rosalind Franklin l\'ha fotografata nel 1952.","A spiral ladder with the instructions for every living thing. Rosalind Franklin photographed it in 1952.","elica"],')
rep(' [12,"Ma","Il magma","min","","supervulcani","Roccia fusa sotto i nostri piedi.","Molten rock under our feet."]];',
 ' [12,"Ma","Il magma","min","","supervulcani","Roccia fusa sotto i nostri piedi.","Molten rock under our feet."],'
 '\n [13,"Nu","La nucleina","bio","lb_fiala","dna","Nel 1869 Friedrich Miescher trova il DNA nella cucina di un castello e lo chiama «nucleina».","In 1869 Friedrich Miescher found DNA in a castle kitchen and called it \'nuclein\'.","castello"],'
 '\n [14,"Ba","Le quattro basi","bio","lb_basi","dna","A, T, C e G: tre miliardi di lettere nel tuo DNA, ma solo quattro diverse.","A, T, C and G: three billion letters in your DNA, but only four different ones.","lettere"],'
 '\n [15,"Ge","Il gene","bio","lb_gene","dna","Una ricetta per una proteina. Tu hai circa ventimila geni.","A recipe for a protein. You have about twenty thousand genes.","ricetta"],'
 '\n [16,"Fa","La cellula a falce","bio","lb_falce","dna","Una sola lettera cambia, e i globuli rossi diventano come una falce.","One single letter changes, and red blood cells become like a sickle.","errore"]];')
rep('if(k==="laboratorium")return LLLB2.map(x=>({id:x[0],sym:x[1],name:x[2],cat:x[3],art:LLA2[x[4]]||"",course:x[5],it:x[6],en:x[7],on:llCStarted(x[5])}));',
    'if(k==="laboratorium")return LLLB2.map(x=>({id:x[0],sym:x[1],name:x[2],cat:x[3],art:LLA2[x[4]]||"",course:x[5],it:x[6],en:x[7],on:x[5]==="dna"&&x[8]?llDnaFound(x[8]):llCStarted(x[5])}));')
# arts for the new elements, from the lesson's chest drawings
defs=re.findall(r'(<(?:linear|radial)Gradient.*?</(?:linear|radial)Gradient>)',syms,re.S)
def art(sid):
    m=re.search(r'<symbol id="%s" viewBox="0 0 100 100">(.*?)</symbol>'%sid,syms,re.S)
    body=m.group(1)
    used=''.join(d for d in defs if re.search(r'id="(\w+)"',d).group(1) in body)
    body=body.replace('id="gGlass"','id="lbGl"') if False else body
    return '<svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true"><defs>'+used.replace('gGlass','lbGlass').replace('gRbc','lbRbc')+'</defs>'+body.replace('url(#gGlass)','url(#lbGlass)').replace('url(#gRbc)','url(#lbRbc)')+'</svg>'
arts={"lb_fiala":art("fiala"),"lb_basi":art("basi"),"lb_gene":art("gene"),"lb_falce":art("falce")}
i=s.index('var LLLB2=') if 'var LLLB2=' in s else s.index('LLLB2=')
s=s[:i]+'Object.assign(LLA2,'+json.dumps(arts)+');\n'+s[i:]

# 8. fox look
rep('"Pizzaiolo","Jungle Explorer"','"Pizzaiolo","Scientist","Jungle Explorer"')
rep('"Pizzaiolo":"pizza","Jungle Explorer"','"Pizzaiolo":"pizza","Scientist":"dna","Jungle Explorer"')
i=s.index('LLLOOK["Pizzaiolo"]='); j=s.index('};',i)+2
s=s[:j]+'\nLLLOOK["Scientist"]='+json.dumps(look)+';'+s[j:]
open(P,'w').write(s); print('patched')
