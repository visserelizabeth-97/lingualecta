import json
from gen import L
HERO={"nutella":"images/ph-nut1.jpg","moka":"images/ph-moka1.jpg","barilla":"images/ph-spaghetti.jpg","vespa":"images/ph-vespa2.jpg","cinquecento":"images/ph-fiat2.jpg","olivetti":"images/ph-lettera.jpg","occhiali":"images/ph-agordo.jpg"}
J=lambda o: json.dumps(o, ensure_ascii=False)
PAL=[["#b5532e","#8c3c1f","#6e2f18"],["#3f6fa3","#2a5079","#203e5e"],["#4f9a5a","#2f7240","#245a32"],["#c98a3a","#a06a26","#7d521c"],["#8a5aa6","#6a4382","#503263"],["#c0392b","#962d22","#73231a"]]
PG='''const PG = {
 "g01.1":{ hl:["marchi","fabbriche"], pairs:[ {w:"-o → -i", m:"one → many", ex:"un marchio, tanti marchi", exEn:"one brand, lots of brands", hl:["marchi"]}, {w:"-a → -e", m:"one → many", ex:"una fabbrica, due fabbriche", exEn:"one factory, two factories", hl:["fabbriche"]} ],
   choices:["vasetto","vasetti"], rows:[ {a:"Ad Alba escono tanti", b:"di crema.", ok:"vasetti", en:"Lots of jars of spread come out of Alba."}, {a:"Il primo", b:"esce nel 1964.", ok:"vasetto", en:"The first jar comes out in 1964."} ],
   order:{ head:"In Italy there are lots of famous brands.", words:["In","Italia","ci","sono","tanti","marchi","famosi."], trap:"marchio", hlw:"marchi" },
   chat:[ { fox:{ it:"Che cosa mescola Pietro Ferrero?", en:"What does Pietro Ferrero mix?" }, opts:[ {it:"Tante nocciole!", en:"Lots of hazelnuts!", ok:true}, {it:"Tante nocciola.", en:"(many: nocciole)"}, {it:"Tante noccioli.", en:"(-a becomes -e: nocciole)"} ] },
         { fox:{ it:"E che cosa costruisce la Fiat?", en:"And what does Fiat build?" }, opts:[ {it:"Le auto.", en:"Cars.", ok:true}, {it:"Le auta.", en:"(l'auto doesn't change: le auto)"}, {it:"Gli auto.", en:"(le auto)"} ] } ] },
 "g41.1":{ pairs:[ {w:"il", m:"the · masculine", ex:"il caffè", exEn:"the coffee", hl:["il"]}, {w:"la", m:"the · feminine", ex:"la moka", exEn:"the moka", hl:["la"]} ],
   rows:[ {a:"", b:"moka nasce a Omegna.", ok:"la", en:"The moka is born in Omegna."}, {a:"", b:"caffè è pronto!", ok:"il", en:"The coffee is ready!"} ],
   order:{ head:"The moka makes the coffee.", words:["La","moka","fa","il","caffè."], trap:"lo", hlw:"la" },
   chat:[ { fox:{ it:"Che cosa metti nel filtro?", en:"What do you put in the filter?" }, opts:[ {it:"Il caffè.", en:"The coffee.", ok:true}, {it:"La caffè.", en:"(caffè is masculine: il)"}, {it:"Lo caffè.", en:"(il caffè)"} ] },
         { fox:{ it:"E dove metti l'acqua?", en:"And where do you put the water?" }, opts:[ {it:"Nella caldaia.", en:"In the boiler.", ok:true}, {it:"Nel caldaia.", en:"(caldaia is feminine: nella)"}, {it:"Nello caldaia.", en:"(nella caldaia)"} ] } ] },
 "g41.2":{ hl:["i","le"], pairs:[ {w:"i", m:"the · many, masculine", ex:"i marchi", exEn:"the brands", hl:["i"]}, {w:"le", m:"the · many, feminine", ex:"le auto", exEn:"the cars", hl:["le"]} ],
   rows:[ {a:"", b:"Ferrari sono rosse.", ok:"le", en:"Ferraris are red."}, {a:"", b:"lavoratori hanno una biblioteca.", ok:"i", en:"The workers have a library."} ],
   order:{ head:"The workers build the cars.", words:["I","lavoratori","costruiscono","le","auto."], trap:"gli", hlw:"i" },
   chat:[ { fox:{ it:"Di che colore sono le Ferrari da corsa?", en:"What colour are Ferrari racing cars?" }, opts:[ {it:"Le Ferrari sono rosse.", en:"Ferraris are red.", ok:true}, {it:"I Ferrari sono rosse.", en:"(feminine: le)"}, {it:"La Ferrari sono rosse.", en:"(many: le)"} ] },
         { fox:{ it:"E chi lavora a Ivrea?", en:"And who works in Ivrea?" }, opts:[ {it:"I lavoratori della Olivetti.", en:"Olivetti's workers.", ok:true}, {it:"Le lavoratori.", en:"(masculine: i)"}, {it:"Gli lavoratori.", en:"(i lavoratori)"} ] } ] },
 "g02.2":{ pairs:[ {w:"sono", m:"are", ex:"Le Ferrari sono rosse.", exEn:"Ferraris are red.", hl:["sono"]}, {w:"hanno", m:"have", ex:"Gli scooter hanno due ruote.", exEn:"Scooters have two wheels.", hl:["hanno"]} ] },
 "g42.1":{ pairs:[ {w:"due", m:"two", ex:"due ruote", exEn:"two wheels", hl:["due"]}, {w:"quattro", m:"four", ex:"quattro persone", exEn:"four people", hl:["quattro"]} ],
   rows:[ {a:"La Vespa ha", b:"ruote.", ok:"due", en:"The Vespa has two wheels."}, {a:"Nella Cinquecento ci sono", b:"posti.", ok:"quattro", en:"In the 500 there are four seats."} ] },
 "g03.1":{ pairs:[ {w:"costruisce", m:"builds · one", ex:"La Fiat costruisce auto.", exEn:"Fiat builds cars.", hl:["costruisce"]}, {w:"costruiscono", m:"build · many", ex:"I lavoratori costruiscono auto.", exEn:"The workers build cars.", hl:["costruiscono"]} ],
   order:{ head:"Italians eat pasta every day.", words:["Gli","italiani","mangiano","la","pasta","ogni","giorno."], trap:"mangia", hlw:"mangiano" } },
 "g42.4":{ chat:[ { fox:{ it:"Quante Cinquecento costruisce la Fiat?", en:"How many 500s does Fiat build?" }, opts:[ {it:"Quasi quattro milioni.", en:"Almost four million.", ok:true}, {it:"Quasi quattro milione.", en:"(many: milioni)"}, {it:"Quasi quattrocento.", en:"(far more: four million)"} ] },
         { fox:{ it:"E quante Vespe ci sono oggi nel mondo?", en:"And how many Vespas are there in the world today?" }, opts:[ {it:"Milioni!", en:"Millions!", ok:true}, {it:"Milione!", en:"(many: milioni)"}, {it:"Dieci.", en:"(far more)"} ] } ],
   order:{ head:"Fiat builds almost four million 500s.", words:["La","Fiat","costruisce","quasi","quattro","milioni","di","Cinquecento."], trap:"milione", hlw:"milioni" } },
 "g42.7":{ rows:[ {a:"La Vespa nasce", b:"1946.", ok:"nel", en:"The Vespa is born in 1946."}, {a:"La Ferrari corre in Formula 1", b:"1950.", ok:"dal", en:"Ferrari has raced in Formula 1 since 1950."} ] }
};
'''
def lesson_parts(i, d):
    steps=[{"type":"hero","cta":"Inizia"},{"type":"warmup","cta":"Continua"}]+d["steps"]+[{"type":"end"}]
    warm=[{"it":a,"en":b,"c":PAL[k%len(PAL)]} for k,(a,b) in enumerate(d["warm"])]
    words=[{"it":a,"en":b} for a,b in d["warm"]]
    nx = L[i+1] if i+1 < len(L) else None
    nxt = None if not nx else {"it":nx["it"],"en":nx["en"],"img":"../../"+HERO.get(nx["hero"],"images/mk-%s.svg"%nx["hero"]),"pos":"50% 50%","alt":"Disegno","credit":"","url":"","qEn":{
        "moka":"An aluminium coffee pot from Lake Orta, a man with a moustache, and how the water climbs.",
        "barilla":"A bread-and-pasta shop in Parma that became the world's biggest pasta maker.",
        "vespa":"An aircraft engineer who hated motorbikes, and a scooter that buzzes like a wasp.",
        "cinquecento":"A tiny round car that took millions of Italian families to the seaside.",
        "ferrari":"A racing driver, a black horse from a First World War plane, and the colour red.",
        "olivetti":"Typewriters, a factory with libraries, and the computer NASA took to the Moon.",
        "occhiali":"A boy from a Milan orphanage, a workshop in the mountains and millions of glasses."}[nx["id"]]}
    f=d["find"]
    disc={"id":"marchi/%s:fact"%d["id"],"it":f[0],"en":f[1],"fact":f[2],"factEn":f[3]}
    meta={"id":d["id"],"n":i+1,"it":d["it"],"en":d["en"],"key":"lingualecta:marchi:%s:v1"%d["id"],"hero":d["hero"],"found":d["loot"],"kind":"object","loot":d["loot"],
          "addSay":"Aggiunto alle tue scoperte!","endFox":{"it":d["fox"][0],"en":d["fox"][1]},
          "app":{"id":"marchi/%s:fact"%d["id"],"kind":"fact","lessonId":"marchi/%s"%d["id"],"title":f[0],"fact":f[4],"topic":f[5],"place":f[6],"era":f[7],"href":"/courses/marchi-italiani",
                 "image":{"src":HERO.get(d["hero"],"images/mk-%s.svg"%d["hero"]),"alt":"Drawing for "+d["en"]}}}
    if nx: meta["nextId"]=nx["id"]
    if d.get("last"): meta["last"]=True
    return steps,warm,words,nxt,disc,meta
out=['const COURSE = '+J({"title":"I marchi italiani","en":"Italian brands that conquered the world","chest":"marchi","lessons":[{"id":d["id"],"it":d["it"],"en":d["en"],"min":6,"ready":True} for d in L]})+';\nconst OPTIONS = [], RIGHT = 0;\n',
     '/* the grammar steps\' own examples, in the words of this course (passed to lessons/shared/ll-grammar.js as "own") */\n'+PG]
steps,warm,words,nxt,disc,meta=lesson_parts(0,L[0])
out.append('\n/* lesson 1 */\nlet STEPS = '+J(steps)+';\nlet WARM = '+J(warm)+';\n')
out.append(open('../crispr-chi/boiler.part').read()+'\n')
out.append('let NEXT = '+J(nxt)+';\nlet DISCOVERY = '+J(disc)+';\nlet WORDS = '+J(words)+';\nlet LESSON = '+J(meta)+';\n\nconst MORE = {\n')
more=[]
for i,d in enumerate(L[1:],1):
    steps,warm,words,nxt,disc,meta=lesson_parts(i,d)
    more.append(J(d["id"])+': '+J({"meta":meta,"warm":warm,"spots":[],"steps":steps,"next":nxt,"disc":disc,"words":words}))
out.append(',\n'.join(more)+'\n};\n')
s=''.join(out).replace('"own": "__PG__"','"own": PG').replace('"own":"__PG__"','"own":PG')
open('content.js','w').write(s); print(len(s), s.count('own":PG')+s.count('own": PG'))
