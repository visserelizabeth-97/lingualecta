"""26 Dec 2026: merged CRISPR course (app id crispr1 → lessons/crispr), new CRISPR 2 'Chi decide?' (app id crispr2 → lessons/crispr-chi), Pompeii in the new format."""
import re, json
P='/home/claude/linguaviva/index.html'
s=open(P).read()
def rep(a,b,count=1):
    global s
    n=s.count(a); assert n==count,(a[:100],n); s=s.replace(a,b)
def card(cid, new):
    global s
    i=s.index('{id:"%s",topicId:"scienza",'%cid); j=s.index('modules:[]},',i)+len('modules:[]},')
    s=s[:i]+new+s[j:]
# 1. course cards
card("crispr1",'{id:"crispr1",topicId:"scienza",title:"CRISPR: From Bacteria to Medicine",titleIt:"CRISPR: le forbici del DNA",externalHref:"lessons/crispr/",lessonCount:8,'
 'tagline:"A war in the yogurt, scissors with GPS, the first CRISPR medicine and a tomato from Japan.",'
 'description:"Where does CRISPR come from, and what can it do today? Watch viruses attack the bacteria in yogurt, travel to the salt pans of Alicante, discover how bacteria remember their enemies and how Charpentier and Doudna turned that memory into scissors for DNA. Then see how a cell repairs a cut, meet Victoria Gray and the first CRISPR medicine, follow baby KJ, and visit a market in Japan for the first CRISPR tomato. Best after Il libro della vita.",'
 'motif:"crispr",hue:"blue",photo:{"src":"images/971d735c0dce.jpg","alt":"Two portraits side by side: Emmanuelle Charpentier and Jennifer Doudna","position":"center 30%","credit":"Hallbauer & Fioretti; Duncan.Hull / The Royal Society, Wikimedia Commons","license":"CC BY-SA 4.0","source":"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg"},modules:[]},')
card("crispr2",'{id:"crispr2",topicId:"scienza",title:"CRISPR 2: Who Decides?",titleIt:"CRISPR: chi decide?",externalHref:"lessons/crispr-chi/",lessonCount:5,'
 'tagline:"A pig that never gets ill, mosquitoes in Terni, white wolves in Texas and the babies that shocked the world.",'
 'description:"CRISPR can change almost any DNA. But what should it change, and who decides? Meet the PRRS-proof pigs approved in 2025, visit the gene-drive mosquitoes in cages in Terni, judge the dire wolves of Colossal, follow the story of He Jiankui and the first gene-edited babies, and weigh the rules around the world. Best after the CRISPR course.",'
 'motif:"crispr",hue:"violet",photo:{"src":"images/cc-maiale.svg","alt":"Drawing: a pink piglet in a meadow in front of a farm","position":"center 70%","credit":"","license":"","source":""},modules:[]},')
rep('{id:"pompei",topicId:"storia",title:"Pompeii",titleIt:"Pompei",tagline:"Six interactive stories from a Roman town frozen in time.",',
    '{id:"pompei",topicId:"storia",title:"Pompeii",titleIt:"Pompei",externalHref:"lessons/pompei/",lessonCount:6,tagline:"Bread before dawn, walls that talk, gladiators, the day of Vesuvius and the shapes in the ash.",')
# 2. summaries: merged CRISPR (8 lessons, old part 1/2 progress carried over) and CRISPR 2
i=s.index('LLCR1=['); j=s.index(']];',i)+3
s=s[:i]+('LLCR1=[["yogurt","Una guerra nello yogurt","A war in the yogurt","images/a255b5beaa98.jpg"],["saline","Le saline di Alicante","The salt pans of Alicante","images/a029546bf65a.jpg"],["memoria","La memoria dei batteri","The bacteria\'s memory","images/be344de0795a.jpg"],["forbici","Le forbici con il GPS","Scissors with GPS","images/971d735c0dce.jpg"],'
 '["taglio","Taglia, cuci, correggi","Cut, stitch, correct","images/470e322e5a02.jpg"],["victoria","La cura di Victoria","Victoria\'s cure","images/cr2-sangue.svg"],["kj","Il piccolo KJ","Little KJ","images/cr2-kj.svg"],["piatto","CRISPR nel piatto","CRISPR on your plate","images/pizza-sanmarzano.jpg"]];'
 ' function llCrMerged(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr:course"))}catch{}if(c)return c;let o1=null,o2=null;try{o1=JSON.parse(localStorage.getItem("lingualecta:crispr1:course"));o2=JSON.parse(localStorage.getItem("lingualecta:crispr2:course"))}catch{}if(!o1&&!o2)return null;let L=Object.assign({},o1&&o1.lessons||{},o2&&o2.lessons||{});return{lessons:L,cur:o2&&Object.values(o2.lessons||{}).some(x=>x&&(x.done||x.step>0))?o2.cur:o1&&o1.cur||"yogurt",t:Math.max(o1&&o1.t||0,o2&&o2.t||0)}}')+s[j:]
rep('function llCr1Sum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr1:course"))}catch{}','function llCr1Sum(){let c=llCrMerged();')
i=s.index('var LLCR2=['); j=s.index(']];',i)+3
s=s[:i]+'var LLCR2=[["maiali","Il maiale che non si ammala","The pig that doesn\'t get ill","images/cc-maiale.svg"],["zanzare","Le zanzare di Terni","The mosquitoes of Terni","images/cc-zanzara.svg"],["lupi","Il ritorno del metalupo","The return of the dire wolf","images/ig-direwolf-restoration.jpg"],["gemelle","Due gemelle in Cina","Twin girls in China","images/cc-embrione.svg"],["decide","Chi decide?","Who decides?","images/2c742f916d27.jpg"]];'+s[j:]
rep('/* CRISPR part 2 (lessons/crispr2, 4 lessons): summary in lingualecta:crispr2:course */','/* CRISPR 2 "Chi decide?" (lessons/crispr-chi, 5 lessons): summary in lingualecta:crispr-chi:course */')
rep('c=JSON.parse(localStorage.getItem("lingualecta:crispr2:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLCR2.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"taglio"',
    'c=JSON.parse(localStorage.getItem("lingualecta:crispr-chi:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLCR2.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"maiali"')
# 3. Pompeii summary + wiring
rep(' function llCr2Found(k){', ' /* Pompei (lessons/pompei, 6 lessons): summary in lingualecta:pompei:course */'
 ' var LLPOM=[["mattina","Una mattina a Pompei","A morning in Pompeii","images/15e5f99bb491.jpg"],["muri","I muri parlano","The walls talk","images/a9393a364074.jpg"],["anfiteatro","Gladiatori all\'anfiteatro","Gladiators at the amphitheatre","images/78061279c3a5.jpg"],["vesuvio","Il giorno del Vesuvio","The day of Vesuvius","images/bb00af548d4a.jpg"],["calchi","Le forme nella cenere","The shapes in the ash","images/5b87f77d8fda.jpg"],["scavi","Pompei ritrovata","Pompeii rediscovered","images/c03378667f17.jpg"]];'
 ' function llPomSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:pompei:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLPOM.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"mattina",cur=LLPOM.find(x=>x[0]===curId)||LLPOM[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLPOM.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLPOM.length?part:0))/LLPOM.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}'
 ' function llCr2Found(k){')
rep(' if(c2K&&c2s.t>=Math.max(', ' let pm=da.find(c=>c.id==="pompei"),pms=llPomSum(),pmK=pm&&pms.any&&!pms.all?{c:pm,src:pms.cur[3],title:pms.cur[1],en:pms.cur[2],p:pms.p,mid:pms.mid}:null;'
 ' if(pmK&&pms.t>=Math.max(c2K?c2s.t:0,c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return pmK;'
 ' if(c2K&&c2s.t>=Math.max(pmK?pms.t:0,')
rep('c.id==="crispr2"?llCr2Sum().any:','c.id==="crispr2"?llCr2Sum().any:c.id==="pompei"?llPomSum().any:')
rep('c.id==="crispr2"?llCr2Sum().t:','c.id==="crispr2"?llCr2Sum().t:c.id==="pompei"?llPomSum().t:')
rep('||c.id==="crispr2"&&llCr2Sum().all)n++','||c.id==="crispr2"&&llCr2Sum().all||c.id==="pompei"&&llPomSum().all)n++')
rep('if(id==="crispr2")return llCr2Sum().any;','if(id==="crispr2")return llCr2Sum().any;if(id==="pompei")return llPomSum().any;')
rep('if(id==="crispr2")return llCr2Sum().all;','if(id==="crispr2")return llCr2Sum().all;if(id==="pompei")return llPomSum().all;')
rep('if(c.id==="crispr2"){let cs=llCr2Sum();return cs.all?1:cs.p}','if(c.id==="crispr2"){let cs=llCr2Sum();return cs.all?1:cs.p}if(c.id==="pompei"){let cs=llPomSum();return cs.all?1:cs.p}')
# 4. Laboratorium: 21–24 now belong to the merged course; 25–29 to CRISPR 2
for n in ["21","22","23","24"]:
    s=re.sub(r'(\[%s,"[A-Za-z]+","[^"]+","(?:bio|tec)","lb_[a-z]+",)"crispr2"'%n, r'\1"crispr1"', s, count=1)
rep(',"Il primo cibo CRISPR in vendita, in Giappone dal 2021.","The first CRISPR food on sale, in Japan since 2021.","piatto"]];',
 ',"Il primo cibo CRISPR in vendita, in Giappone dal 2021.","The first CRISPR food on sale, in Japan since 2021.","piatto"],'
 '\n [25,"Pr","Il maiale senza PRRS","bio","lb_maialino","crispr2","Senza un pezzo della proteina CD163, il virus PRRS non entra. La FDA dice sì nel 2025.","Without a piece of the CD163 protein, the PRRS virus cannot get in. FDA approval in 2025.","maiali"],'
 '\n [26,"Gd","Il gene drive","tec","lb_zanzara","crispr2","Un gene che si copia da solo: a Terni fa sparire le zanzare della malaria nelle gabbie.","A gene that copies itself: in Terni it wipes out caged malaria mosquitoes.","zanzare"],'
 '\n [27,"Dw","Il metalupo di Colossal","bio","lb_lupo","crispr2","Venti modifiche in quattordici geni di lupo grigio, per assomigliare al metalupo.","Twenty edits in fourteen grey-wolf genes, to resemble the dire wolf.","lupi"],'
 '\n [28,"Em","La linea rossa","bio","lb_embrione","crispr2","Una modifica negli embrioni passa ai figli dei figli: per questo molti paesi la vietano.","A change in embryos passes to the children\'s children: that\'s why many countries ban it.","gemelle"],'
 '\n [29,"Rg","Le regole di CRISPR","tec","lb_regole","crispr2","È sicuro? È giusto? Chi paga? Ogni paese ha le sue regole.","Is it safe? Is it fair? Who pays? Every country has its own rules.","decide"]];')
syms=open('/home/claude/build/crispr-chi/symbols.svg').read()
def art(sid):
    body=re.search(r'<symbol id="%s" viewBox="0 0 100 100">(.*?)</symbol>'%sid,syms,re.S).group(1)
    return '<svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true">'+body.strip()+'</svg>'
arts={"lb_maialino":art("maialino"),"lb_zanzara":art("zanzara"),"lb_lupo":art("lupo"),"lb_embrione":art("embrione"),"lb_regole":art("regole")}
i=s.index('Object.assign(LLA2,{"lb_fago"')
s=s[:i]+'Object.assign(LLA2,'+json.dumps(arts)+');\n'+s[i:]
open(P,'w').write(s); print('app patched')
