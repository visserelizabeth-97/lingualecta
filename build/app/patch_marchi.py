import re, json
P='/home/claude/linguaviva/index.html'
s=open(P).read()
def rep(a,b,count=1):
    global s
    n=s.count(a); assert n==count,(a[:100],n); s=s.replace(a,b)
rep('{id:"marchi-italiani",topicId:"business",title:"Italian Brands that Conquered the World",titleIt:"I marchi italiani che hanno conquistato il mondo",tagline:"Seven family firms that became global names.",',
    '{id:"marchi-italiani",topicId:"business",title:"Italian Brands that Conquered the World",titleIt:"I marchi italiani che hanno conquistato il mondo",externalHref:"lessons/marchi/",lessonCount:8,'
    'photo:{"src":"images/mk-vespa.svg","alt":"Drawing: a light-blue scooter","position":"center","credit":"","license":"","source":""},'
    'tagline:"A hazelnut spread, a coffee pot, a scooter, a tiny car, a red racer, a typewriter and a pair of glasses.",')
rep(' function llCr2Found(k){', ' /* I marchi italiani (lessons/marchi, 8 lessons): summary in lingualecta:marchi:course */'
 ' var LLMAR=[["nutella","Una crema nata dopo la guerra","A spread born after the war","images/mk-nutella.svg"],["moka","La moka di Bialetti","Bialetti\'s moka pot","images/mk-moka.svg"],["barilla","Barilla, da Parma al mondo","Barilla, from Parma to the world","images/mk-barilla.svg"],["vespa","La Vespa","The Vespa","images/mk-vespa.svg"],["cinquecento","La Cinquecento","The Fiat 500","images/mk-cinquecento.svg"],["ferrari","Il cavallino di Maranello","The little horse of Maranello","images/mk-ferrari.svg"],["olivetti","Olivetti, la fabbrica gentile","Olivetti, the kind factory","images/mk-olivetti.svg"],["occhiali","Il re degli occhiali","The king of glasses","images/mk-occhiali.svg"]];'
 ' function llMarSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:marchi:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLMAR.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"nutella",cur=LLMAR.find(x=>x[0]===curId)||LLMAR[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLMAR.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLMAR.length?part:0))/LLMAR.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}'
 ' function llCr2Found(k){')
rep(' if(pmK&&pms.t>=Math.max(', ' let mk=da.find(c=>c.id==="marchi-italiani"),mks=llMarSum(),mkK=mk&&mks.any&&!mks.all?{c:mk,src:mks.cur[3],title:mks.cur[1],en:mks.cur[2],p:mks.p,mid:mks.mid}:null;'
 ' if(mkK&&mks.t>=Math.max(pmK?pms.t:0,c2K?c2s.t:0,c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return mkK;'
 ' if(pmK&&pms.t>=Math.max(mkK?mks.t:0,')
rep('c.id==="pompei"?llPomSum().any:','c.id==="pompei"?llPomSum().any:c.id==="marchi-italiani"?llMarSum().any:')
rep('c.id==="pompei"?llPomSum().t:','c.id==="pompei"?llPomSum().t:c.id==="marchi-italiani"?llMarSum().t:')
rep('||c.id==="pompei"&&llPomSum().all)n++','||c.id==="pompei"&&llPomSum().all||c.id==="marchi-italiani"&&llMarSum().all)n++')
rep('if(id==="pompei")return llPomSum().any;','if(id==="pompei")return llPomSum().any;if(id==="marchi-italiani")return llMarSum().any;')
rep('if(id==="pompei")return llPomSum().all;','if(id==="pompei")return llPomSum().all;if(id==="marchi-italiani")return llMarSum().all;')
rep('if(c.id==="pompei"){let cs=llPomSum();return cs.all?1:cs.p}','if(c.id==="pompei"){let cs=llPomSum();return cs.all?1:cs.p}if(c.id==="marchi-italiani"){let cs=llMarSum();return cs.all?1:cs.p}')
# Racer look
rep('"Virus Hunter","Doctor","Jungle Explorer"','"Virus Hunter","Doctor","Racer","Jungle Explorer"',count=s.count('"Virus Hunter","Doctor","Jungle Explorer"'))
rep('"Doctor":"crispr2","Jungle Explorer"','"Doctor":"crispr2","Racer":"marchi-italiani","Jungle Explorer"',count=s.count('"Doctor":"crispr2","Jungle Explorer"'))
look=json.load(open('/home/claude/build/marchi/look.json'))
i=s.index('LLLOOK["Doctor"]='); j=s.index(';',s.index('"h":',i))+1
s=s[:j]+'\nLLLOOK["Racer"]='+json.dumps(look)+';'+s[j:]
open(P,'w').write(s); print('patched')
