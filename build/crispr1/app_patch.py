import json, re
P='/home/claude/linguaviva/index.html'
s=open(P).read()
def rep(a,b,count=1):
    global s
    n=s.count(a); assert n==count,(a[:90],n); s=s.replace(a,b)
B='/home/claude/build/crispr1/'
look=json.load(open(B+'look.json')); syms=open(B+'symbols.svg').read()

# 1. course card, after the DNA course
card=('{id:"crispr1",topicId:"scienza",title:"CRISPR, Part 1: The Bacteria\'s Scissors",titleIt:"Le forbici dei batteri",externalHref:"lessons/crispr1/",lessonCount:4,'
 'tagline:"A war in the yogurt, pink salt pans in Spain, and scissors you can send anywhere in DNA.",'
 'description:"Where does CRISPR come from? Watch viruses attack the bacteria in yogurt, follow Francisco Mojica to the pink salt pans of Alicante, learn how bacteria keep photos of their enemies in their DNA, and meet Emmanuelle Charpentier and Jennifer Doudna, who turned it into precise scissors and won the 2020 Nobel Prize. Best after Il libro della vita.",'
 'motif:"crispr",hue:"blue",photo:{"src":"images/971d735c0dce.jpg","alt":"Two portraits side by side: Emmanuelle Charpentier and Jennifer Doudna","position":"center 30%","credit":"Hallbauer & Fioretti; Duncan.Hull / The Royal Society, Wikimedia Commons","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg"},modules:[]},')
rep('{id:"lego",topicId:"business",', card+'{id:"lego",topicId:"business",')

# 2. summary helpers (same shape as the DNA course)
rep(' function llDnaFound(k){let s=llDnaSum();return!!(s.L[k]&&(s.L[k].found||[]).length)}',
 ' function llDnaFound(k){let s=llDnaSum();return!!(s.L[k]&&(s.L[k].found||[]).length)}'
 ' /* CRISPR part 1 (lessons/crispr1, 4 lessons): summary in lingualecta:crispr1:course */'
 ' var LLCR1=[["yogurt","Una guerra nello yogurt","A war in the yogurt","images/a255b5beaa98.jpg"],["saline","Le saline di Alicante","The salt pans of Alicante","images/a029546bf65a.jpg"],["memoria","La memoria dei batteri","The bacteria\'s memory","images/be344de0795a.jpg"],["forbici","Le forbici con il GPS","Scissors with GPS","images/971d735c0dce.jpg"]];'
 ' function llCr1Sum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr1:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLCR1.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"yogurt",cur=LLCR1.find(x=>x[0]===curId)||LLCR1[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLCR1.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLCR1.length?part:0))/LLCR1.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}'
 ' function llCr1Found(k){let s=llCr1Sum();return!!(s.L[k]&&(s.L[k].found||[]).length)}')

# 3. Home "continue" card
rep(' if(dzK&&ds.t>=Math.max(pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return dzK;',
 ' let c1=da.find(c=>c.id==="crispr1"),c1s=llCr1Sum(),c1K=c1&&c1s.any&&!c1s.all?{c:c1,src:c1s.cur[3],title:c1s.cur[1],en:c1s.cur[2],p:c1s.p,mid:c1s.mid}:null;'
 ' if(c1K&&c1s.t>=Math.max(dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c1K;'
 ' if(dzK&&ds.t>=Math.max(pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return dzK;')
# 4-6. started / last / counts / full / percent
rep('c.id==="dna"?llDnaSum().any:','c.id==="dna"?llDnaSum().any:c.id==="crispr1"?llCr1Sum().any:')
rep('c.id==="dna"?llDnaSum().t:','c.id==="dna"?llDnaSum().t:c.id==="crispr1"?llCr1Sum().t:')
rep('||c.id==="dna"&&llDnaSum().all)n++','||c.id==="dna"&&llDnaSum().all||c.id==="crispr1"&&llCr1Sum().all)n++')
rep('if(id==="dna")return llDnaSum().any;','if(id==="dna")return llDnaSum().any;if(id==="crispr1")return llCr1Sum().any;')
rep('if(id==="dna")return llDnaSum().all;','if(id==="dna")return llDnaSum().all;if(id==="crispr1")return llCr1Sum().all;')
rep('if(c.id==="dna"){let ds=llDnaSum();return ds.all?1:ds.p}','if(c.id==="dna"){let ds=llDnaSum();return ds.all?1:ds.p}if(c.id==="crispr1"){let cs=llCr1Sum();return cs.all?1:cs.p}')

# 7. Laboratorium elements 17–20
rep(' [16,"Fa","La cellula a falce","bio","lb_falce","dna","Una sola lettera cambia, e i globuli rossi diventano come una falce.","One single letter changes, and red blood cells become like a sickle.","errore"]];',
 ' [16,"Fa","La cellula a falce","bio","lb_falce","dna","Una sola lettera cambia, e i globuli rossi diventano come una falce.","One single letter changes, and red blood cells become like a sickle.","errore"],'
 '\n [17,"Fg","Il fago","bio","lb_fago","crispr1","Un virus che attacca solo i batteri. Sulla Terra ci sono più fagi che stelle nell\'universo.","A virus that attacks only bacteria. There are more phages on Earth than stars in the universe.","yogurt"],'
 '\n [18,"Hf","Il microbo del sale","bio","lb_sale","crispr1","Vive nelle saline di Santa Pola. Nel suo DNA Francisco Mojica trova le ripetizioni CRISPR.","It lives in the salt pans of Santa Pola. In its DNA Francisco Mojica found the CRISPR repeats.","saline"],'
 '\n [19,"Cr","L\'album CRISPR","bio","lb_album","crispr1","I batteri conservano un pezzo di ogni virus nel loro DNA, come foto in un album.","Bacteria keep a piece of every virus in their DNA, like photos in an album.","memoria"],'
 '\n [20,"C9","Le forbici Cas9","tec","lb_forbici","crispr1","Con una guida di venti lettere tagliano il DNA in un punto preciso. Nobel 2020.","With a twenty-letter guide they cut DNA at a precise spot. Nobel Prize 2020.","forbici"]];')
rep('on:x[5]==="dna"&&x[8]?llDnaFound(x[8]):llCStarted(x[5])','on:x[5]==="dna"&&x[8]?llDnaFound(x[8]):x[5]==="crispr1"&&x[8]?llCr1Found(x[8]):llCStarted(x[5])')
defs=re.findall(r'(<(?:linear|radial)Gradient.*?</(?:linear|radial)Gradient>)',syms,re.S)
def art(sid):
    body=re.search(r'<symbol id="%s" viewBox="0 0 100 100">(.*?)</symbol>'%sid,syms,re.S).group(1)
    used=''.join(d for d in defs if 'url(#%s)'%re.search(r'id="(\w+)"',d).group(1) in body)
    return '<svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true"><defs>'+used.replace('id="gGlass"','id="lbGlass2"')+'</defs>'+body.replace('url(#gGlass)','url(#lbGlass2)')+'</svg>'
arts={"lb_fago":art("fago"),"lb_sale":art("sale"),"lb_album":art("album"),"lb_forbici":art("forbici")}
i=s.index('Object.assign(LLA2,{"lb_fiala"')
s=s[:i]+'Object.assign(LLA2,'+json.dumps(arts)+');\n'+s[i:]

# 8. fox look
rep('"Pizzaiolo","Scientist","Jungle Explorer"','"Pizzaiolo","Scientist","Virus Hunter","Jungle Explorer"')
rep('"Scientist":"dna","Jungle Explorer"','"Scientist":"dna","Virus Hunter":"crispr1","Jungle Explorer"')
i=s.index('LLLOOK["Scientist"]='); j=s.index(';',s.index('}',s.index('"h":',i)))+1
s=s[:j]+'\nLLLOOK["Virus Hunter"]='+json.dumps(look)+';'+s[j:]
open(P,'w').write(s); print('patched')
