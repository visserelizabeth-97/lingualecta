const COURSE = {
  title: "Pompei",
  en: "Pompeii: a Roman town and its last day",
  chest: "pompei",
  lessons: [
    { id:"mattina", it:"Una mattina a Pompei", en:"A morning in Pompeii", min:6, ready:true },
    { id:"muri", it:"I muri parlano", en:"The walls talk", min:6, ready:true },
    { id:"anfiteatro", it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", min:6, ready:true },
    { id:"vesuvio", it:"Il giorno del Vesuvio", en:"The day of Vesuvius", min:6, ready:true },
    { id:"calchi", it:"Le forme nella cenere", en:"The shapes in the ash", min:6, ready:true },
    { id:"scavi", it:"Pompei ritrovata", en:"Pompeii rediscovered", min:6, ready:true }
  ]
};
const OPTIONS = [], RIGHT = 0;
/* the grammar steps' own examples, in the words of this course (passed to lessons/shared/ll-grammar.js as "own") */
const PG = {
 "g01.1":{ hl:["gladiatori","strade"], pairs:[ {w:"-o → -i", m:"one → many", ex:"un gladiatore, tanti gladiatori", exEn:"one gladiator, lots of gladiators", hl:["gladiatori"]}, {w:"-a → -e", m:"one → many", ex:"una strada, due strade", exEn:"one street, two streets", hl:["strade"]} ],
   choices:["forno","forni"], rows:[ {a:"A Pompei ci sono tanti", b:"per il pane.", ok:"forni", en:"In Pompeii there are lots of ovens for bread."}, {a:"Il fornaio accende il", b:"prima dell'alba.", ok:"forno", en:"The baker lights the oven before dawn."} ],
   order:{ head:"On the walls there are lots of messages.", words:["Sui","muri","ci","sono","tanti","messaggi."], trap:"messaggio", hlw:"messaggi" },
   chat:[ { fox:{ it:"Che cosa c'è sui muri di Pompei?", en:"What is there on the walls of Pompeii?" }, opts:[ {it:"Tante scritte!", en:"Lots of writing!", ok:true}, {it:"Tante scritta.", en:"(many: scritte)"}, {it:"Tante scritti.", en:"(-a becomes -e: scritte)"} ] },
         { fox:{ it:"E all'anfiteatro chi combatte?", en:"And who fights at the amphitheatre?" }, opts:[ {it:"I gladiatori.", en:"The gladiators.", ok:true}, {it:"I gladiatore.", en:"(many: gladiatori)"}, {it:"Le gladiatore.", en:"(i gladiatori)"} ] } ] },
 "g41.1":{ pairs:[ {w:"il", m:"the · masculine", ex:"il pane", exEn:"the bread", hl:["il"]}, {w:"la", m:"the · feminine", ex:"la strada", exEn:"the street", hl:["la"]} ],
   rows:[ {a:"", b:"strada è fatta di grandi pietre.", ok:"la", en:"The street is made of big stones."}, {a:"", b:"fornaio cuoce il pane.", ok:"il", en:"The baker bakes the bread."} ],
   order:{ head:"The baker lights the oven.", words:["Il","fornaio","accende","il","forno."], trap:"la", hlw:"il" },
   chat:[ { fox:{ it:"Che cosa vende il fornaio?", en:"What does the baker sell?" }, opts:[ {it:"Il pane.", en:"Bread.", ok:true}, {it:"La pane.", en:"(pane is masculine: il)"}, {it:"Lo pane.", en:"(il pane)"} ] },
         { fox:{ it:"E dove mangiano i romani a mezzogiorno?", en:"And where do the Romans eat at midday?" }, opts:[ {it:"Per la strada, al thermopolium.", en:"In the street, at the thermopolium.", ok:true}, {it:"Per il strada.", en:"(strada is feminine: la)"}, {it:"Per lo strada.", en:"(la strada)"} ] } ] },
 "g41.2":{ hl:["i","le"], pairs:[ {w:"i", m:"the · many, masculine", ex:"i gladiatori", exEn:"the gladiators", hl:["i"]}, {w:"le", m:"the · many, feminine", ex:"le pietre", exEn:"the stones", hl:["le"]} ],
   rows:[ {a:"", b:"pietre aiutano ad attraversare la strada.", ok:"le", en:"The stones help you cross the street."}, {a:"", b:"gladiatori combattono nell'arena.", ok:"i", en:"The gladiators fight in the arena."} ],
   order:{ head:"The archaeologists find the casts.", words:["Gli","archeologi","trovano","i","calchi."], trap:"le", hlw:"i" },
   chat:[ { fox:{ it:"Che cosa trovano gli archeologi nella cenere?", en:"What do the archaeologists find in the ash?" }, opts:[ {it:"Le forme delle persone.", en:"The shapes of people.", ok:true}, {it:"I forme delle persone.", en:"(forme is feminine: le)"}, {it:"La forme.", en:"(many: le)"} ] },
         { fox:{ it:"E chi viene a vedere Pompei oggi?", en:"And who comes to see Pompeii today?" }, opts:[ {it:"I visitatori di tutto il mondo.", en:"Visitors from all over the world.", ok:true}, {it:"Le visitatori.", en:"(masculine: i visitatori)"}, {it:"Gli visitatori.", en:"(i visitatori)"} ] } ] },
 "g02.2":{ pairs:[ {w:"sono", m:"are", ex:"Le strade sono di pietra.", exEn:"The streets are made of stone.", hl:["sono"]}, {w:"hanno", m:"have", ex:"I gladiatori hanno l'elmo.", exEn:"The gladiators have helmets.", hl:["hanno"]} ] },
 "g42.1":{ pairs:[ {w:"tre", m:"three", ex:"tre pietre", exEn:"three stones", hl:["tre"]}, {w:"otto", m:"eight", ex:"otto pezzi", exEn:"eight pieces", hl:["otto"]} ],
   rows:[ {a:"Nella strada ci sono", b:"pietre alte.", ok:"tre", en:"In the street there are three tall stones."}, {a:"Il pane di Pompei è diviso in", b:"pezzi.", ok:"otto", en:"Pompeii bread is divided into eight pieces."} ] },
 "g03.1":{ pairs:[ {w:"combatte", m:"fights · one", ex:"Il gladiatore combatte.", exEn:"The gladiator fights.", hl:["combatte"]}, {w:"combattono", m:"fight · many", ex:"I gladiatori combattono.", exEn:"The gladiators fight.", hl:["combattono"]} ],
   order:{ head:"The Romans eat in the street.", words:["I","romani","mangiano","per","la","strada."], trap:"mangia", hlw:"mangiano" } },
 "g42.4":{ chat:[ { fox:{ it:"Quante persone entrano nell'anfiteatro?", en:"How many people fit in the amphitheatre?" }, opts:[ {it:"Circa ventimila.", en:"About twenty thousand.", ok:true}, {it:"Circa venti.", en:"(far more: twenty thousand)"}, {it:"Circa venti milione.", en:"(ventimila)"} ] },
         { fox:{ it:"E quanti visitatori arrivano a Pompei ogni anno?", en:"And how many visitors come to Pompeii every year?" }, opts:[ {it:"Più di quattro milioni.", en:"More than four million.", ok:true}, {it:"Più di quattro milione.", en:"(many: milioni)"}, {it:"Più di quattrocento.", en:"(far more: four million)"} ] } ],
   order:{ head:"Four million visitors come every year.", words:["Ogni","anno","arrivano","quattro","milioni","di","visitatori."], trap:"milione", hlw:"milioni" } },
 "g42.7":{ rows:[ {a:"Il Vesuvio esplode", b:"79 dopo Cristo.", ok:"nel", en:"Vesuvius erupts in AD 79."}, {a:"Gli scavi continuano", b:"1748.", ok:"dal", en:"The excavations have continued since 1748."} ] }
};

/* lesson 1: Una mattina a Pompei */
let STEPS = [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Pompei, anno 79" },
      { k:"photo", f:"breadfresco" },
      { k:"p", it:"Benvenuto nel corso su Pompei! In sei lezioni scopri una città romana, la sua vita di ogni giorno e il giorno terribile del Vesuvio.", en:"Welcome to the Pompeii course! In six lessons you'll discover a Roman town, its everyday life and the terrible day of Vesuvius." },
      { k:"p", it:"Siamo a Pompei, una città romana vicino a Napoli. Qui vivono tra diecimila e ventimila persone.", en:"We're in Pompeii, a Roman town near Naples. Between ten and twenty thousand people live here." },
      { k:"p", it:"È mattina presto e il sole non c'è ancora. Ma i fornai lavorano già.", en:"It's early morning and the sun isn't up yet. But the bakers are already at work." }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le pietre nella strada" },
      { k:"photo", f:"stones" },
      { k:"p", it:"Le strade di Pompei sono fatte di grandi pietre. Quando piove, l'acqua corre nella strada come un fiume.", en:"Pompeii's streets are made of big stones. When it rains, water runs down the street like a river." },
      { k:"p", it:"Per attraversare senza bagnarsi i piedi, ci sono pietre alte in mezzo alla strada. I carri passano tra le pietre.", en:"To cross without getting your feet wet, there are tall stones in the middle of the street. Carts pass between the stones." }
  ]},
  /* question 1 · format J "Tocca sulla foto" */
  { type:"quiz", q:"toccafoto", cta:"Continua", p:"stones", ask:"Tocca una pietra per attraversare la strada.", en:"Tap a stone for crossing the street. Hint: they're the tall blocks in the middle.",
    ats:[[30,45],[50,44],[72,44]], at:[50,44], r:13, label:"Una pietra alta",
    fact:"Le pietre alte sono tre, in fila: si cammina sopra senza toccare l'acqua.", factEn:"There are three tall stones in a row: you walk on them without touching the water." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il pane" },
      { k:"photo", f:"bakery" },
      { k:"p", it:"Il fornaio accende il forno e cuoce il pane. Gli asini girano le macine e fanno la farina.", en:"The baker lights the oven and bakes the bread. Donkeys turn the millstones and make the flour." },
      { k:"p", it:"Il pane di Pompei è rotondo e diviso in otto pezzi, come una torta. Gli archeologi lo hanno trovato ancora nel forno!", en:"Pompeii bread is round and divided into eight pieces, like a cake. Archaeologists found it still in the oven!" }
  ]},
  /* question 2 · format A "Numero" */
  { type:"quiz", q:"numero", cta:"Continua", ask:"Quante panetterie ci sono a Pompei, più o meno?", askEn:"About how many bakeries are there in Pompeii?",
    opts:["3","35","350"], unit:"panetterie", ok:1, good:"Giusto!", bad:"Quasi!",
    fact:"Circa trentacinque: il pane è il cibo di tutti i giorni.", factEn:"About thirty-five: bread is everyday food." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il cibo per strada" },
      { k:"photo", f:"thermo" },
      { k:"p", it:"A mezzogiorno molti romani non cucinano a casa. Mangiano per strada, al thermopolium: un bancone con grandi vasi pieni di cibo caldo.", en:"At midday many Romans don't cook at home. They eat in the street, at the thermopolium: a counter with big jars full of hot food." },
      { k:"p", it:"Ci sono zuppe, lenticchie, pane e vino. È il fast food dei romani!", en:"There's soup, lentils, bread and wine. It's the Romans' fast food!" }
  ]},
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"A mezzogiorno molti romani mangiano per", after:".", en:"At midday many Romans eat in the …",
      opts:["strada","mare","letto"], ok:0,
      good:"Giusto! Per strada.", bad:"No: per strada!", say:"A mezzogiorno molti romani mangiano per strada.", sayEn:"At midday many Romans eat in the street." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il garum" },
      { k:"photo", f:"garum" },
      { k:"p", it:"I romani amano il garum, una salsa fatta con pesce e sale, lasciata al sole per settimane. Ha un odore fortissimo!", en:"The Romans love garum, a sauce made from fish and salt, left in the sun for weeks. It has a very strong smell!" },
      { k:"p", it:"A Pompei un uomo diventa ricco con il garum: Aulo Umbricio Scauro. Sul pavimento di casa sua ci sono i suoi vasi, in un mosaico.", en:"In Pompeii one man gets rich with garum: Aulus Umbricius Scaurus. On the floor of his house there are his jars, in a mosaic." }
  ]},
  /* question 4 · format 4 "Abbina" */
  { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
    pairs:[ ["il pane","bread"], ["il fornaio","baker"], ["la strada","street"], ["la pietra","stone"] ], order:[2,0,3,1],
    good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Una città che parla" },
      { k:"p", it:"Pompei è piena di vita. E anche i muri hanno qualcosa da dire!", en:"Pompeii is full of life. And even the walls have something to say!" },
      { k:"p", it:"Nella prossima lezione leggiamo i messaggi sui muri.", en:"In the next lesson we read the messages on the walls." }
  ]},
  { type:"end" }
];
let WARM = [
  { it:"il pane", en:"the bread", c:["#c98a3a","#a06a26","#7d521c"] },
  { it:"il fornaio", en:"the baker", c:["#b5532e","#8c3c1f","#6e2f18"] },
  { it:"la strada", en:"the street", c:["#7d7468","#5f584f","#47423b"] },
  { it:"la pietra", en:"the stone", c:["#6b7480","#4f5762","#3b4149"] }
];
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" opacity=".55"/></svg>';
let SPOTS = [];
const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
let NEXT_LESSON_URL = null;
let NEXT = { it:"I muri parlano", en:"The walls talk", img:"../../images/a9393a364074.jpg", pos:"50% 50%", alt:"Grandi lettere rosse dipinte su un vecchio muro", credit:"Katharine Sykes", url:"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
  qEn:"Election posters, love messages and insults: what the people of Pompeii wrote on their walls." };
let DISCOVERY = { id:"pompei/mattina:fact", it:"Il pane di Pompei", en:"Pompeii bread",
  fact:"A Pompei ci sono circa trentacinque panetterie. Il pane è rotondo e diviso in otto pezzi: alcuni sono rimasti nel forno per quasi duemila anni.", factEn:"Pompeii had about thirty-five bakeries. The bread was round and divided into eight pieces: some loaves stayed in the oven for almost two thousand years." };
let WORDS = [ { it:"il pane", en:"the bread" }, { it:"il fornaio", en:"the baker" }, { it:"la strada", en:"the street" }, { it:"la pietra", en:"the stone" } ];
let LESSON = { id:"mattina", n:1, it:"Una mattina a Pompei", en:"A morning in Pompeii", key:"lingualecta:pompei:mattina:v1",
  hero:"forum", found:"pane", kind:"object", loot:"pane", nextId:"muri", addSay:"Aggiunto alle tue scoperte!",
  endFox:{ it:"Guarda! Nello scrigno c'è un pane rotondo… di duemila anni fa!", en:"Look! There's a round loaf in the chest… from two thousand years ago!" },
  app:{ id:"pompei/mattina:fact", kind:"fact", lessonId:"pompei/mattina", title:"Il pane di Pompei",
    fact:"Pompeii had about thirty-five bakeries. Its round loaves, cut into eight pieces, were found still in the ovens.", topic:"Cibo e vita quotidiana", place:"Pompei", era:"I secolo d.C., prima del 79", href:"/courses/pompei",
    image:{ src:"images/d2b663eb0e18.jpg", alt:"Ruins of a bakery in Pompeii: a brick oven and hourglass-shaped millstones" } } };

const MORE = {
muri: {
  meta: { id:"muri", n:2, it:"I muri parlano", en:"The walls talk", key:"lingualecta:pompei:muri:v1",
    hero:"graffiti", found:"manifesto", kind:"object", loot:"manifesto", addSay:"Aggiunto alle tue scoperte!", nextId:"anfiteatro",
    endFox:{ it:"Guarda! Nello scrigno c'è un manifesto rosso: «Vota per me!»", en:"Look! There's a red poster in the chest: 'Vote for me!'" },
    app:{ id:"pompei/muri:fact", kind:"fact", lessonId:"pompei/muri", title:"Il manifesto elettorale",
      fact:"Pompeii was in the middle of an election campaign when it was buried: painted red notices on the walls ask people to vote for candidates.", topic:"Politica e scrittura", place:"Pompei, via dell'Abbondanza", era:"79 d.C.", href:"/courses/pompei",
      image:{ src:"images/101ef148b38b.jpg", alt:"Big red painted letters across a long wall" } } },
  warm: [
    { it:"il muro", en:"the wall", c:["#b5532e","#8c3c1f","#6e2f18"] },
    { it:"la scritta", en:"the writing, the inscription", c:["#c0392b","#962d22","#73231a"] },
    { it:"votare", en:"to vote", c:["#3f6fa3","#2a5079","#203e5e"] },
    { it:"il messaggio", en:"the message", c:["#8a5aa6","#6a4382","#503263"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Via dell'Abbondanza" },
      { k:"photo", f:"electoral" },
      { k:"p", it:"Nella prima lezione abbiamo visto il pane, le strade e il cibo. Oggi guardiamo i muri: a Pompei parlano!", en:"In the first lesson we saw the bread, the streets and the food. Today we look at the walls: in Pompeii they talk!" },
      { k:"p", it:"Sui muri della città ci sono migliaia di scritte.", en:"On the town's walls there are thousands of inscriptions." },
      { k:"p", it:"Alcune sono dipinte in rosso, con lettere grandi e belle. Sono manifesti per le elezioni!", en:"Some are painted in red, with big, beautiful letters. They're election posters!" }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Le grandi scritte rosse sono pubblicità per il pane.", en:"The big red inscriptions are adverts for bread.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Sono manifesti elettorali: chiedono di votare per qualcuno.", factEn:"They're election notices: they ask people to vote for someone." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Vota per me!" },
      { k:"photo", f:"notice" },
      { k:"p", it:"Pompei elegge ogni anno i suoi magistrati. Prima del voto, i muri si riempiono di nomi.", en:"Every year Pompeii elects its magistrates. Before the vote, the walls fill up with names." },
      { k:"p", it:"Un manifesto dice, più o meno: «Tutti quelli che bevono fino a tardi votano per Vatia». Forse lo hanno scritto i suoi nemici!", en:"One notice says, more or less: 'All the late-night drinkers vote for Vatia.' Maybe his enemies wrote it!" }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Prima del voto, i muri si riempiono di", after:".", en:"Before the vote, the walls fill up with …",
        opts:["nomi","fiori","finestre"], ok:0,
        good:"Giusto! Di nomi.", bad:"No: di nomi!", say:"Prima del voto, i muri si riempiono di nomi.", sayEn:"Before the vote, the walls fill up with names." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Messaggi per tutti" },
      { k:"photo", f:"redletters" },
      { k:"p", it:"Ma non ci sono solo le elezioni. Sui muri le persone scrivono messaggi d'amore, saluti, conti e anche insulti.", en:"But it's not just elections. On the walls people write love messages, greetings, sums and even insults." },
      { k:"p", it:"Qualcuno scrive: «Muro, ti ammiro: porti tante scritte noiose e non cadi!»", en:"Someone writes: 'Wall, I admire you: you carry so much boring writing and you don't fall down!'" }
    ]},
    /* question 3 · format 7 "Tocca la parola" */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «walls».", toks:["Sui","muri","ci","sono","tante","scritte."], ok:1,
      en:"On the walls there's lots of writing.", good:"Giusto! Muri = walls.", bad:"No: muri = walls." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le scritte di un giorno" },
      { k:"p", it:"Queste scritte sono come i nostri messaggi sul telefono: veloci, divertenti, a volte cattive.", en:"These inscriptions are like our phone messages: quick, funny, sometimes nasty." },
      { k:"p", it:"Grazie al Vesuvio, sono rimaste sui muri per quasi duemila anni.", en:"Thanks to Vesuvius, they stayed on the walls for almost two thousand years." }
    ]},
    /* question 4 · format 6 "Ascolta e scegli" (listening) */
    { type:"quiz", q:"ascolta", cta:"Continua",
      line:"Sui muri ci sono messaggi d'amore.", before:"Sui muri ci sono messaggi d'", after:".", en:"On the walls there are love messages.",
      opts:["amore","acqua","oro"], ok:0,
      good:"Giusto! Hai sentito bene.", bad:"No: messaggi d'amore.", skipped:"Nessun problema! Era: sui muri ci sono messaggi d'amore." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dai muri all'arena" },
      { k:"p", it:"Alcune scritte parlano anche dei gladiatori. Una dice: «Celado fa sospirare le ragazze!»", en:"Some inscriptions talk about gladiators too. One says: 'Celadus makes the girls sigh!'" },
      { k:"p", it:"Nella prossima lezione andiamo all'anfiteatro.", en:"In the next lesson we go to the amphitheatre." }
    ]},
    { type:"end" }
  ],
  next: { it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", img:"../../images/78061279c3a5.jpg", pos:"50% 50%", alt:"L'esterno di un anfiteatro di pietra, con archi e scale", credit:"", url:"",
    qEn:"The oldest stone amphitheatre we know, twenty thousand fans, and a riot that closed the arena." },
  disc: { id:"pompei/muri:fact", it:"Il manifesto elettorale", en:"The election poster",
    fact:"Quando il Vesuvio esplode, a Pompei c'è una campagna elettorale: sui muri ci sono manifesti rossi con i nomi dei candidati.", factEn:"When Vesuvius erupts, Pompeii is in the middle of an election campaign: the walls carry red notices with the candidates' names." },
  words: [ { it:"il muro", en:"the wall" }, { it:"la scritta", en:"the writing" }, { it:"votare", en:"to vote" }, { it:"il messaggio", en:"the message" } ]
},
anfiteatro: {
  meta: { id:"anfiteatro", n:3, it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", key:"lingualecta:pompei:anfiteatro:v1",
    hero:"amphi", found:"elmo", kind:"object", loot:"elmo", addSay:"Aggiunto alle tue scoperte!", nextId:"vesuvio",
    endFox:{ it:"Guarda! Nello scrigno c'è un elmo da gladiatore… è pesante!", en:"Look! There's a gladiator's helmet in the chest… it's heavy!" },
    app:{ id:"pompei/anfiteatro:fact", kind:"fact", lessonId:"pompei/anfiteatro", title:"L'elmo del gladiatore",
      fact:"Pompeii's amphitheatre, built in 70 BC, is the oldest stone Roman amphitheatre we know. It held about 20,000 people; after a riot in AD 59, Rome banned games there for ten years.", topic:"Spettacoli", place:"Pompei, anfiteatro", era:"70 a.C. – 79 d.C.", href:"/courses/pompei",
      image:{ src:"images/7413684858fb.jpg", alt:"A decorated bronze helmet with a wide brim and a face grille" } } },
  warm: [
    { it:"il gladiatore", en:"the gladiator", c:["#9a6b3a","#7a5229","#5d3e1f"] },
    { it:"l'anfiteatro", en:"the amphitheatre", c:["#b5532e","#8c3c1f","#6e2f18"] },
    { it:"combattere", en:"to fight", c:["#c0392b","#962d22","#73231a"] },
    { it:"la rissa", en:"the brawl, the riot", c:["#5e6873","#47505a","#353c44"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"L'anfiteatro" },
      { k:"fig", f:"arena" },
      { k:"p", it:"Sui muri abbiamo letto i nomi dei gladiatori. Oggi andiamo a vederli!", en:"On the walls we read the names of gladiators. Today we go and watch them!" },
      { k:"p", it:"In fondo alla città c'è l'anfiteatro. È costruito nel 70 avanti Cristo: è il più antico anfiteatro romano in pietra che conosciamo.", en:"At the edge of town is the amphitheatre. It was built in 70 BC: it's the oldest stone Roman amphitheatre we know." },
      { k:"p", it:"È più vecchio del Colosseo di più di cento anni!", en:"It's more than a hundred years older than the Colosseum!" }
    ]},
    /* question 1 · format H "Scopri la foto" */
    { type:"quiz", q:"tessere", cta:"Continua", p:"helmet", title:"Che cos'è?", opts:["Un elmo da gladiatore","Una pentola","Una lanterna"], ok:0,
      fact:"È un elmo da gladiatore, trovato a Pompei. La griglia protegge il viso.", factEn:"It's a gladiator's helmet, found in Pompeii. The grille protects the face." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Lo spettacolo" },
      { k:"p", it:"I gladiatori combattono davanti al pubblico. Ci sono anche cacce con animali selvatici.", en:"Gladiators fight in front of the crowd. There are also hunts with wild animals." },
      { k:"p", it:"Spesso i gladiatori sono schiavi. Ma i più bravi diventano famosi, come i calciatori di oggi.", en:"Gladiators are often slaves. But the best ones become famous, like today's footballers." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"I gladiatori combattono davanti al", after:".", en:"The gladiators fight in front of the …",
        opts:["pubblico","forno","mare"], ok:0,
        good:"Giusto! Davanti al pubblico.", bad:"No: davanti al pubblico!", say:"I gladiatori combattono davanti al pubblico.", sayEn:"The gladiators fight in front of the crowd." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La rissa del 59" },
      { k:"photo", f:"riot" },
      { k:"p", it:"Nel 59 dopo Cristo arrivano all'anfiteatro anche i tifosi di Nocera, una città vicina.", en:"In AD 59 fans from Nuceria, a nearby town, also come to the amphitheatre." },
      { k:"p", it:"Prima ci sono gli insulti, poi le pietre, poi le spade. Molti muoiono. Questo dipinto racconta la rissa.", en:"First there are insults, then stones, then swords. Many die. This painting tells the story of the riot." }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Quante persone entrano nell'anfiteatro?", askEn:"How many people fit in the amphitheatre?",
      min:0, max:40000, step:1000, start:5000, truth:20000, near:3000, per:5000, unit:"persone", legend:"= 5.000 persone", pre:"circa ", aria:"Quante persone?",
      fact:"Circa ventimila: forse tutta la città!", factEn:"About twenty thousand: perhaps the whole town!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Dieci anni di silenzio" },
      { k:"p", it:"Il Senato di Roma punisce Pompei: niente gladiatori per dieci anni!", en:"The Senate in Rome punishes Pompeii: no gladiators for ten years!" },
      { k:"p", it:"Ma nel 62 c'è un forte terremoto, e l'anfiteatro riapre prima.", en:"But in 62 there's a strong earthquake, and the amphitheatre reopens early." }
    ]},
    /* question 4 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? A town is talking.",
      clues:[ "Sono una città vicina a Pompei.", "Nel 59 i miei tifosi vanno all'anfiteatro.", "Dopo la rissa, Pompei è punita." ],
      cluesEn:[ "I'm a town near Pompeii.", "In 59 my fans go to the amphitheatre.", "After the riot, Pompeii is punished." ],
      opts:["Nocera","Roma","Napoli"], ok:0, tag:"Bravissimo!",
      solved:"Sono Nocera: una vecchia rivale di Pompei!", solvedEn:"I'm Nuceria: an old rival of Pompeii!" },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"La montagna tranquilla" },
      { k:"p", it:"Nel 62 la terra trema. Ma nessuno pensa alla montagna sopra la città: il Vesuvio.", en:"In 62 the ground shakes. But no one thinks about the mountain above the town: Vesuvius." },
      { k:"p", it:"Nella prossima lezione: il giorno del Vesuvio.", en:"In the next lesson: the day of Vesuvius." }
    ]},
    { type:"end" }
  ],
  next: { it:"Il giorno del Vesuvio", en:"The day of Vesuvius", img:"../../images/bb00af548d4a.jpg", pos:"50% 50%", alt:"Le rovine del foro di Pompei con il Vesuvio dietro", credit:"", url:"",
    qEn:"A cloud shaped like a pine tree, a seventeen-year-old who writes it all down, and his uncle who sails towards the volcano." },
  disc: { id:"pompei/anfiteatro:fact", it:"L'elmo del gladiatore", en:"The gladiator's helmet",
    fact:"L'anfiteatro di Pompei, del 70 avanti Cristo, è il più antico anfiteatro romano in pietra che conosciamo. Ci entrano circa ventimila persone.", factEn:"Pompeii's amphitheatre, from 70 BC, is the oldest stone Roman amphitheatre we know. About twenty thousand people fit inside." },
  words: [ { it:"il gladiatore", en:"the gladiator" }, { it:"l'anfiteatro", en:"the amphitheatre" }, { it:"combattere", en:"to fight" }, { it:"la rissa", en:"the riot" } ]
},
vesuvio: {
  meta: { id:"vesuvio", n:4, it:"Il giorno del Vesuvio", en:"The day of Vesuvius", key:"lingualecta:pompei:vesuvio:v1",
    hero:"vesuvius", found:"lettera", kind:"object", loot:"lettera", addSay:"Aggiunta alle tue scoperte!", nextId:"calchi",
    endFox:{ it:"Nello scrigno c'è una lettera di Plinio: «Ti racconto la morte di mio zio…»", en:"In the chest there's a letter from Pliny: 'I'll tell you about my uncle's death…'" },
    app:{ id:"pompei/vesuvio:fact", kind:"fact", lessonId:"pompei/vesuvio", title:"La lettera di Plinio",
      fact:"Pliny the Younger, aged 17, watched the eruption from Misenum and described it in two letters to the historian Tacitus: the first eyewitness account of an eruption.", topic:"Il Vesuvio", place:"Miseno · Pompei", era:"79 d.C.", href:"/courses/pompei",
      image:{ src:"images/90b1b2eb8130.jpg", alt:"A stone relief of a Roman writer seated at a desk" } } },
  warm: [
    { it:"il vulcano", en:"the volcano", c:["#c0503a","#94392a","#742d21"] },
    { it:"la cenere", en:"the ash", c:["#7d7468","#5f584f","#47423b"] },
    { it:"la nuvola", en:"the cloud", c:["#6b7a86","#505c66","#3c454d"] },
    { it:"scappare", en:"to run away, to escape", c:["#3f6fa3","#2a5079","#203e5e"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Anno 79 dopo Cristo" },
      { k:"photo", f:"crater" },
      { k:"p", it:"Fino ad ora abbiamo visto la vita di Pompei. Oggi arriva il giorno che cambia tutto.", en:"So far we've seen life in Pompeii. Today comes the day that changes everything." },
      { k:"p", it:"Per i romani il Vesuvio è una montagna verde, con vigne e boschi. Nessuno sa che è un vulcano.", en:"For the Romans, Vesuvius is a green mountain with vineyards and woods. No one knows it's a volcano." },
      { k:"p", it:"Ma nel 79 dopo Cristo, verso mezzogiorno, la montagna esplode.", en:"But in AD 79, around midday, the mountain explodes." }
    ]},
    /* question 1 · format I "Quale foto?" */
    { type:"quiz", q:"foto", cta:"Continua", ask:"Quale dipinto mostra l'eruzione?", askEn:"Which painting shows the eruption?",
      photos:["bryullov","riot","breadfresco"], ok:0,
      fact:"Questo! «L'ultimo giorno di Pompei» di Karl Brjullov, del 1833: la gente scappa mentre le case cadono.", factEn:"This one! 'The Last Day of Pompeii' by Karl Bryullov, from 1833: people flee as the houses fall." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una nuvola come un pino" },
      { k:"photo", f:"pliny" },
      { k:"p", it:"Dall'altra parte del golfo, a Miseno, un ragazzo di diciassette anni guarda il cielo. Si chiama Plinio il Giovane.", en:"On the other side of the bay, at Misenum, a seventeen-year-old boy looks at the sky. His name is Pliny the Younger." },
      { k:"p", it:"Vede una nuvola enorme, alta e larga in cima, come un pino. Più tardi racconta tutto in due lettere.", en:"He sees an enormous cloud, tall and wide at the top, like a pine tree. Later he tells it all in two letters." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Plinio vede una nuvola alta e larga, come un", after:".", en:"Pliny sees a tall, wide cloud, like a …",
        opts:["pino","gatto","pane"], ok:0,
        good:"Giusto! Come un pino.", bad:"No: come un pino!", say:"Plinio vede una nuvola alta e larga, come un pino.", sayEn:"Pliny sees a tall, wide cloud, like a pine tree." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Lo zio Plinio" },
      { k:"p", it:"Suo zio, Plinio il Vecchio, comanda le navi romane a Miseno. Parte con le navi per aiutare le persone vicino al vulcano.", en:"His uncle, Pliny the Elder, commands the Roman fleet at Misenum. He sets off with the ships to help the people near the volcano." },
      { k:"p", it:"Ma non torna: muore sulla spiaggia di Stabia.", en:"But he doesn't come back: he dies on the beach at Stabiae." }
    ]},
    /* question 3 · format B "Chi è più grande?" */
    { type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più alto: il Vesuvio o la nuvola dell'eruzione?", askEn:"Which is taller: Vesuvius or the eruption cloud?",
      a:{ it:"il Vesuvio", en:"Vesuvius", size:"circa 1.300 metri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M10 74 L42 50 L58 50 L90 74Z" fill="#8a7f72"/><path d="M42 50 L50 46 L58 50" fill="#6b6259"/></svg>' },
      b:{ it:"la nuvola", en:"the cloud", size:"più di 30 chilometri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M36 76 L46 66 L54 66 L64 76Z" fill="#8a7f72"/><path d="M48 66 V22" stroke="#9a948c" stroke-width="8"/><ellipse cx="50" cy="16" rx="34" ry="12" fill="#b3ada5"/><ellipse cx="36" cy="12" rx="14" ry="8" fill="#c4bfb8"/><ellipse cx="62" cy="11" rx="16" ry="8" fill="#c4bfb8"/></svg>' },
      ok:1, fact:"La nuvola! Sale nel cielo per più di trenta chilometri: molto più in alto degli aerei.", factEn:"The cloud! It rises more than thirty kilometres into the sky: far higher than planes fly." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Cenere e pietre" },
      { k:"fig", f:"eruzione" },
      { k:"p", it:"Per ore cadono cenere e piccole pietre. I tetti crollano. Molte persone scappano.", en:"For hours ash and small stones fall. Roofs collapse. Many people run away." },
      { k:"p", it:"La mattina dopo arriva una nuvola di gas caldissimo. Pompei sparisce sotto metri di cenere.", en:"The next morning a cloud of scorching gas arrives. Pompeii disappears under metres of ash." }
    ]},
    /* question 4 · format 1 "Scegli la risposta" */
    { type:"quiz", q:"scegli", cta:"Continua", ask:"Chi racconta l'eruzione nelle sue lettere?", askEn:"Who describes the eruption in his letters?",
      opts:[ { it:"Plinio il Giovane", en:"Pliny the Younger" }, { it:"Plinio il Vecchio", en:"Pliny the Elder" }, { it:"Un gladiatore", en:"A gladiator" } ], ok:0,
      good:"Giusto!", bad:"Quasi!", fact:"Plinio il Giovane: le sue lettere sono il primo racconto di un'eruzione.", factEn:"Pliny the Younger: his letters are the first account of an eruption." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Una data misteriosa" },
      { k:"p", it:"Per secoli la data è il 24 agosto. Ma nel 2018 gli archeologi trovano una scritta a carbone: forse l'eruzione è in autunno!", en:"For centuries the date was 24 August. But in 2018 archaeologists found a charcoal inscription: maybe the eruption was in autumn!" },
      { k:"p", it:"Nella prossima lezione: che cosa resta sotto la cenere?", en:"In the next lesson: what is left under the ash?" }
    ]},
    { type:"end" }
  ],
  next: { it:"Le forme nella cenere", en:"The shapes in the ash", img:"../../images/5b87f77d8fda.jpg", pos:"50% 50%", alt:"Una vecchia foto di un giardino romano con una vasca di marmo e operai sugli scavi", credit:"", url:"",
    qEn:"Holes in the hardened ash, an archaeologist with a bucket of plaster, and a gold bracelet that DNA reread in 2024." },
  disc: { id:"pompei/vesuvio:fact", it:"La lettera di Plinio", en:"Pliny's letter",
    fact:"Plinio il Giovane, a diciassette anni, guarda l'eruzione da Miseno e la racconta in due lettere: è il primo racconto di un'eruzione.", factEn:"Pliny the Younger, at seventeen, watched the eruption from Misenum and described it in two letters: the first account of an eruption." },
  words: [ { it:"il vulcano", en:"the volcano" }, { it:"la cenere", en:"the ash" }, { it:"la nuvola", en:"the cloud" }, { it:"scappare", en:"to run away" } ]
},
calchi: {
  meta: { id:"calchi", n:5, it:"Le forme nella cenere", en:"The shapes in the ash", key:"lingualecta:pompei:calchi:v1",
    hero:"excav", found:"bracciale", kind:"object", loot:"bracciale", addSay:"Aggiunto alle tue scoperte!", nextId:"scavi",
    endFox:{ it:"Nello scrigno c'è un bracciale d'oro a forma di serpente…", en:"In the chest there's a gold bracelet shaped like a snake…" },
    app:{ id:"pompei/calchi:fact", kind:"fact", lessonId:"pompei/calchi", title:"Il bracciale d'oro",
      fact:"From 1863 Giuseppe Fiorelli poured plaster into the hollows left in the ash. In the House of the Golden Bracelet an adult and a child were long thought to be mother and son; DNA in 2024 showed the adult was a man, not related to the child.", topic:"Archeologia", place:"Pompei, Casa del Bracciale d'Oro", era:"1863 · 2024", href:"/courses/pompei",
      image:{ src:"images/b717fbaf5b69.jpg", alt:"A gold bracelet shaped like a coiled snake" } } },
  warm: [
    { it:"il gesso", en:"the plaster", c:["#9aa6b2","#7a8692","#5e6873"] },
    { it:"il buco", en:"the hole", c:["#5e4128","#47301d","#352315"] },
    { it:"la forma", en:"the shape", c:["#8a5aa6","#6a4382","#503263"] },
    { it:"l'archeologo", en:"the archaeologist", c:["#a0724a","#7d5636","#5f4128"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Pompei, 1863" },
      { k:"photo", f:"fiorelli" },
      { k:"p", it:"Nell'ultima lezione la città scompare sotto la cenere. Oggi scopriamo che cosa resta.", en:"In the last lesson the town disappeared under the ash. Today we find out what is left." },
      { k:"p", it:"Nel 1863 l'archeologo napoletano Giuseppe Fiorelli dirige gli scavi di Pompei.", en:"In 1863 the Neapolitan archaeologist Giuseppe Fiorelli is in charge of the Pompeii excavations." },
      { k:"p", it:"Nella cenere dura trova dei buchi strani. Hanno la forma di una persona.", en:"In the hard ash he finds strange holes. They have the shape of a person." }
    ]},
    /* question 1 · format E "La volpe chiede" (fox chat) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[ { fox:{ it:"Fiorelli, che cosa c'è in questi buchi?", en:"Fiorelli, what's in these holes?" },
                opts:[ { it:"Il corpo non c'è più: è rimasta solo la forma.", en:"The body is gone: only the shape is left.", ok:true }, { it:"Ci sono monete d'oro.", en:"There are gold coins." } ] },
              { fox:{ it:"E come fai a vedere la forma?", en:"And how can you see the shape?" },
                opts:[ { it:"Verso il gesso liquido nel buco.", en:"I pour liquid plaster into the hole.", ok:true }, { it:"Guardo con una lente.", en:"I look with a magnifying glass." } ] } ],
      end:{ it:"Che idea! Il gesso diventa duro e mostra la forma.", en:"What an idea! The plaster hardens and shows the shape." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il gesso" },
      { k:"photo", f:"casts" },
      { k:"p", it:"Fiorelli versa il gesso liquido nei buchi. Quando il gesso è duro, toglie la cenere.", en:"Fiorelli pours liquid plaster into the holes. When the plaster is hard, he removes the ash." },
      { k:"p", it:"Appaiono le forme delle persone, con i vestiti e i sandali, nell'ultimo momento della loro vita.", en:"The shapes of people appear, with their clothes and sandals, at the last moment of their lives." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Fiorelli versa il gesso liquido nei", after:".", en:"Fiorelli pours liquid plaster into the …",
        opts:["buchi","forni","muri"], ok:0,
        good:"Giusto! Nei buchi.", bad:"No: nei buchi!", say:"Fiorelli versa il gesso liquido nei buchi.", sayEn:"Fiorelli pours liquid plaster into the holes." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Più di cento calchi" },
      { k:"p", it:"Oggi ci sono più di cento calchi di persone, e anche di animali, porte e mobili.", en:"Today there are more than a hundred casts of people, and of animals, doors and furniture too." },
      { k:"p", it:"Dentro molti calchi ci sono ancora le ossa.", en:"Inside many casts the bones are still there." }
    ]},
    /* question 3 · format 9 "Scrivi la parola" */
    { type:"quiz", q:"scrivi", cta:"Continua", before:"Fiorelli trova dei buchi nella", after:".", word:"cenere",
      en:"Fiorelli finds holes in the ash.", say:"Fiorelli trova dei buchi nella cenere.", sayEn:"Fiorelli finds holes in the ash." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La casa del bracciale" },
      { k:"photo", f:"bracelet" },
      { k:"p", it:"In una casa ci sono un adulto con un bracciale d'oro e un bambino. Per anni tutti pensano: è una mamma con il suo bambino.", en:"In one house there's an adult with a gold bracelet and a child. For years everyone thinks: it's a mother with her child." },
      { k:"p", it:"Ma nel 2024 il DNA dice un'altra cosa: l'adulto è un uomo, e non è il padre del bambino.", en:"But in 2024 DNA tells a different story: the adult is a man, and he isn't the child's father." }
    ]},
    /* question 4 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"Il DNA dice che l'adulto con il bracciale è un", after:".", en:"DNA says the adult with the bracelet is a …",
      opts:["uomo","gatto","gladiatore"], ok:0,
      good:"Giusto! È un uomo.", bad:"No: è un uomo!", say:"Il DNA dice che l'adulto con il bracciale è un uomo.", sayEn:"DNA says the adult with the bracelet is a man." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Le storie nella cenere" },
      { k:"p", it:"I calchi ci ricordano che a Pompei vivevano persone vere, come noi.", en:"The casts remind us that real people, like us, lived in Pompeii." },
      { k:"p", it:"Nell'ultima lezione: come ritroviamo Pompei, e che cosa troviamo ancora oggi.", en:"In the last lesson: how we found Pompeii again, and what we're still finding today." }
    ]},
    { type:"end" }
  ],
  next: { it:"Pompei ritrovata", en:"Pompeii rediscovered", img:"../../images/c03378667f17.jpg", pos:"50% 50%", alt:"Una lunga strada romana dritta, con pietre per attraversare e case in rovina", credit:"", url:"",
    qEn:"A king looking for treasure, an inscription with the town's name, four million visitors and a painting that looks like pizza." },
  disc: { id:"pompei/calchi:fact", it:"Il bracciale d'oro", en:"The gold bracelet",
    fact:"Nella Casa del Bracciale d'Oro tutti pensavano a una mamma con il suo bambino. Nel 2024 il DNA dice che l'adulto è un uomo, e non è il padre.", factEn:"In the House of the Golden Bracelet everyone thought it was a mother and her child. In 2024 DNA showed the adult was a man, and not the father." },
  words: [ { it:"il gesso", en:"the plaster" }, { it:"il buco", en:"the hole" }, { it:"la forma", en:"the shape" }, { it:"l'archeologo", en:"the archaeologist" } ]
},
scavi: {
  meta: { id:"scavi", n:6, it:"Pompei ritrovata", en:"Pompeii rediscovered", key:"lingualecta:pompei:scavi:v1", last:true,
    hero:"via", found:"focaccia", kind:"object", loot:"focaccia", addSay:"Aggiunto alle tue scoperte!",
    endFox:{ it:"Nello scrigno c'è un piatto d'argento con un pane rotondo… una pizza romana?", en:"In the chest there's a silver plate with a round flatbread… a Roman pizza?" },
    app:{ id:"pompei/scavi:fact", kind:"fact", lessonId:"pompei/scavi", title:"L'antenato della pizza",
      fact:"In 2023 the new digs in Regio IX found a still-life fresco of a silver plate with a round flatbread and fruit: perhaps a distant ancestor of pizza, without tomato or mozzarella.", topic:"Archeologia", place:"Pompei, Regio IX", era:"2023", href:"/courses/pompei",
      image:{ src:"images/pm-natura.svg", alt:"Drawing: a silver plate with a round flatbread, fruit and a cup of wine" } } },
  warm: [
    { it:"lo scavo", en:"the excavation, the dig", c:["#a0724a","#7d5636","#5f4128"] },
    { it:"il re", en:"the king", c:["#c9a03a","#a07d26","#7d611c"] },
    { it:"il biglietto", en:"the ticket", c:["#3f7fbf","#2a5f99","#214a78"] },
    { it:"il visitatore", en:"the visitor", c:["#4f9a5a","#2f7240","#245a32"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Napoli, 1748" },
      { k:"photo", f:"crossroads" },
      { k:"p", it:"Ultima lezione! Pompei resta sotto la cenere per quasi diciassette secoli. Poi qualcuno comincia a scavare.", en:"Last lesson! Pompeii stays under the ash for almost seventeen centuries. Then someone starts to dig." },
      { k:"p", it:"Nel 1748 il re di Napoli, Carlo di Borbone, fa cominciare gli scavi. Cerca statue e tesori per il suo palazzo.", en:"In 1748 the king of Naples, Charles of Bourbon, has the excavations begun. He's looking for statues and treasures for his palace." },
      { k:"p", it:"Nel 1763 gli operai trovano una scritta con il nome della città: è proprio Pompei!", en:"In 1763 the workers find an inscription with the town's name: it really is Pompeii!" }
    ]},
    /* question 1 · format G "Ripeti a voce" (speaking) */
    { type:"quiz", q:"ripeti", cta:"Continua", line:"Pompei resta sotto la cenere.", en:"Pompeii stays under the ash." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una città da visitare" },
      { k:"photo", f:"basilica" },
      { k:"p", it:"Più tardi gli archeologi lavorano con più attenzione. Fiorelli divide la città in nove regioni, con un numero per ogni casa.", en:"Later the archaeologists work more carefully. Fiorelli divides the town into nine regions, with a number for every house." },
      { k:"p", it:"E apre Pompei ai visitatori di tutto il mondo, con il primo biglietto d'ingresso.", en:"And he opens Pompeii to visitors from all over the world, with the first entrance ticket." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Fiorelli divide la città in nove", after:".", en:"Fiorelli divides the town into nine …",
        opts:["regioni","forni","navi"], ok:0,
        good:"Giusto! Nove regioni.", bad:"No: nove regioni!", say:"Fiorelli divide la città in nove regioni.", sayEn:"Fiorelli divides the town into nine regions." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Milioni di visitatori" },
      { k:"p", it:"Oggi Pompei è uno dei luoghi più visitati d'Italia. Ogni anno arrivano milioni di persone.", en:"Today Pompeii is one of the most visited places in Italy. Millions of people come every year." },
      { k:"p", it:"Per proteggere le rovine, dal 2024 possono entrare al massimo ventimila persone al giorno.", en:"To protect the ruins, since 2024 at most twenty thousand people a day can go in." }
    ]},
    /* question 3 · format A "Numero" */
    { type:"quiz", q:"numero", cta:"Continua", ask:"Quanti visitatori arrivano a Pompei nel 2024, più o meno?", askEn:"About how many visitors came to Pompeii in 2024?",
      opts:["40.000","400.000","4 milioni"], unit:"", ok:2, good:"Giusto!", bad:"Quasi!",
      fact:"Più di quattro milioni: è un record!", factEn:"More than four million: a record!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una sorpresa nel 2023" },
      { k:"photo", f:"natura" },
      { k:"p", it:"Gli scavi continuano ancora oggi. Nel 2023 gli archeologi trovano un dipinto con un piatto d'argento.", en:"The excavations are still going on today. In 2023 archaeologists find a painting of a silver plate." },
      { k:"p", it:"Sul piatto c'è un pane rotondo con la frutta. Sembra una pizza! Ma non può esserlo: mancano il pomodoro e la mozzarella.", en:"On the plate there's a round flatbread with fruit. It looks like a pizza! But it can't be: the tomato and mozzarella are missing." }
    ]},
    /* question 4 · format 4 "Abbina" */
    { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
      pairs:[ ["lo scavo","dig"], ["il re","king"], ["il biglietto","ticket"], ["il visitatore","visitor"] ], order:[2,0,3,1],
      good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Fine del viaggio" },
      { k:"p", it:"Pane, muri, gladiatori, il Vesuvio, i calchi e gli scavi: ora conosci Pompei!", en:"Bread, walls, gladiators, Vesuvius, the casts and the digs: now you know Pompeii!" },
      { k:"p", it:"La prossima volta che vai a Napoli, prendi il treno per Pompei. Ti aspetta!", en:"Next time you go to Naples, take the train to Pompeii. It's waiting for you!" }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { id:"pompei/scavi:fact", it:"L'antenato della pizza", en:"The ancestor of pizza",
    fact:"Nel 2023 gli scavi trovano un dipinto con un pane rotondo e la frutta su un piatto d'argento: forse un lontano antenato della pizza.", factEn:"In 2023 the digs found a painting of a round flatbread with fruit on a silver plate: perhaps a distant ancestor of pizza." },
  words: [ { it:"lo scavo", en:"the dig" }, { it:"il re", en:"the king" }, { it:"il biglietto", en:"the ticket" }, { it:"il visitatore", en:"the visitor" } ]
}
};
