import json, re
P='/home/claude/linguaviva/index.html'
s=open(P).read()
def rep(a,b,count=1):
    global s
    n=s.count(a); assert n==count,(a[:90],n); s=s.replace(a,b)
B='/home/claude/build/crispr2/'
look=json.load(open(B+'look.json')); syms=open(B+'symbols.svg').read()

# 1. course card, after the DNA course
card=('{id:"crispr2",topicId:"scienza",title:"CRISPR, Part 2: Medicine and Food",titleIt:"Correggere una lettera",externalHref:"lessons/crispr2/",lessonCount:4,'
 'tagline:"The first CRISPR medicine, a medicine made for one baby, and a tomato from Japan.",'
 'description:"What can CRISPR do today? See how a cell repairs a cut and how base editing changes one letter like a pencil with an eraser, meet Victoria Gray and Casgevy, the first CRISPR medicine in the world, follow baby KJ and the medicine made just for him, and visit a Japanese market for the first CRISPR tomato. Best after CRISPR part 1.",'
 'motif:"crispr",hue:"green",photo:{"src":"images/cr2-sangue.svg","alt":"Drawing: round red blood cells and a few sickle-shaped ones","position":"center","credit":"Drawing by LinguaLecta","license":"","source":""},modules:[]},')
rep('{id:"lego",topicId:"business",', card+'{id:"lego",topicId:"business",')

# 2. summary helpers
rep(' function llCr1Found(k){let s=llCr1Sum();return!!(s.L[k]&&(s.L[k].found||[]).length)}',
 ' function llCr1Found(k){let s=llCr1Sum();return!!(s.L[k]&&(s.L[k].found||[]).length)}'
 ' /* CRISPR part 2 (lessons/crispr2, 4 lessons): summary in lingualecta:crispr2:course */'
 ' var LLCR2=[["taglio","Taglia, cuci, correggi","Cut, stitch, correct","images/470e322e5a02.jpg"],["victoria","La cura di Victoria","Victoria\'s cure","images/cr2-sangue.svg"],["kj","Il piccolo KJ","Little KJ","images/cr2-kj.svg"],["piatto","CRISPR nel piatto","CRISPR on your plate","images/pizza-sanmarzano.jpg"]];'
 ' function llCr2Sum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr2:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLCR2.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"taglio",cur=LLCR2.find(x=>x[0]===curId)||LLCR2[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLCR2.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLCR2.length?part:0))/LLCR2.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}'
 ' function llCr2Found(k){let s=llCr2Sum();return!!(s.L[k]&&(s.L[k].found||[]).length)}')
rep(' if(c1K&&c1s.t>=Math.max(dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c1K;',
 ' let c2=da.find(c=>c.id==="crispr2"),c2s=llCr2Sum(),c2K=c2&&c2s.any&&!c2s.all?{c:c2,src:c2s.cur[3],title:c2s.cur[1],en:c2s.cur[2],p:c2s.p,mid:c2s.mid}:null;'
 ' if(c2K&&c2s.t>=Math.max(c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c2K;'
 ' if(c1K&&c1s.t>=Math.max(dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c1K;')
rep('c.id==="crispr1"?llCr1Sum().any:','c.id==="crispr1"?llCr1Sum().any:c.id==="crispr2"?llCr2Sum().any:')
rep('c.id==="crispr1"?llCr1Sum().t:','c.id==="crispr1"?llCr1Sum().t:c.id==="crispr2"?llCr2Sum().t:')
rep('||c.id==="crispr1"&&llCr1Sum().all)n++','||c.id==="crispr1"&&llCr1Sum().all||c.id==="crispr2"&&llCr2Sum().all)n++')
rep('if(id==="crispr1")return llCr1Sum().any;','if(id==="crispr1")return llCr1Sum().any;if(id==="crispr2")return llCr2Sum().any;')
rep('if(id==="crispr1")return llCr1Sum().all;','if(id==="crispr1")return llCr1Sum().all;if(id==="crispr2")return llCr2Sum().all;')
rep('if(c.id==="crispr1"){let cs=llCr1Sum();return cs.all?1:cs.p}','if(c.id==="crispr1"){let cs=llCr1Sum();return cs.all?1:cs.p}if(c.id==="crispr2"){let cs=llCr2Sum();return cs.all?1:cs.p}')
rep(' [20,"C9","Le forbici Cas9","tec","lb_forbici","crispr1","Con una guida di venti lettere tagliano il DNA in un punto preciso. Nobel 2020.","With a twenty-letter guide they cut DNA at a precise spot. Nobel Prize 2020.","forbici"]];',
 ' [20,"C9","Le forbici Cas9","tec","lb_forbici","crispr1","Con una guida di venti lettere tagliano il DNA in un punto preciso. Nobel 2020.","With a twenty-letter guide they cut DNA at a precise spot. Nobel Prize 2020.","forbici"],'
 '\n [21,"Be","La matita del DNA","tec","lb_matita","crispr2","Il base editing cambia una sola lettera senza tagliare, come una matita con la gomma.","Base editing changes one letter without cutting, like a pencil with an eraser.","taglio"],'
 '\n [22,"Cv","La prima medicina CRISPR","bio","lb_medicina","crispr2","Casgevy, approvata nel 2023: riaccende l\'emoglobina del neonato nelle cellule del sangue.","Casgevy, approved in 2023: it switches newborn haemoglobin back on in blood cells.","victoria"],'
 '\n [23,"Np","La bolla di grasso","tec","lb_bolla","crispr2","Piccolissime bolle di grasso portano la medicina di KJ fino al fegato.","Tiny bubbles of fat carry KJ\'s medicine to the liver.","kj"],'
 '\n [24,"Po","Il pomodoro GABA","bio","lb_pomodoro","crispr2","Il primo cibo CRISPR in vendita, in Giappone dal 2021.","The first CRISPR food on sale, in Japan since 2021.","piatto"]];')
rep('x[5]==="crispr1"&&x[8]?llCr1Found(x[8]):','x[5]==="crispr1"&&x[8]?llCr1Found(x[8]):x[5]==="crispr2"&&x[8]?llCr2Found(x[8]):')
defs=re.findall(r'(<(?:linear|radial)Gradient.*?</(?:linear|radial)Gradient>)',syms,re.S)
def art(sid):
    body=re.search(r'<symbol id="%s" viewBox="0 0 100 100">(.*?)</symbol>'%sid,syms,re.S).group(1)
    used=''.join(d for d in defs if 'url(#%s)'%re.search(r'id="(\w+)"',d).group(1) in body)
    return '<svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true"><defs>'+used.replace('id="gGlass"','id="lbGlass3"').replace('id="gBub"','id="lbBub"')+'</defs>'+body.replace('url(#gGlass)','url(#lbGlass3)').replace('url(#gBub)','url(#lbBub)')+'</svg>'
arts={"lb_matita":art("matita"),"lb_medicina":art("medicina"),"lb_bolla":art("bolla"),"lb_pomodoro":art("pomodoro")}
i=s.index('Object.assign(LLA2,{"lb_fago"')
s=s[:i]+'Object.assign(LLA2,'+json.dumps(arts)+');\n'+s[i:]
rep('"Scientist","Virus Hunter","Jungle Explorer"','"Scientist","Virus Hunter","Doctor","Jungle Explorer"')
rep('"Virus Hunter":"crispr1","Jungle Explorer"','"Virus Hunter":"crispr1","Doctor":"crispr2","Jungle Explorer"')
i=s.index('LLLOOK["Virus Hunter"]='); j=s.index(';',s.index('}',s.index('"h":',i)))+1
s=s[:j]+'\nLLLOOK["Doctor"]='+json.dumps(look)+';'+s[j:]
open(P,'w').write(s); print('patched')
