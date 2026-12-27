/* ============================================================
   CONTENT — course "Pompei", 6 short lessons (A1–A2)
   Lessons: Una mattina a Pompei · I muri parlano · Gladiatori all anfiteatro · Il giorno del Vesuvio · Le forme nella cenere · Pompei ritrovata
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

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
  ],
  key: "lingualecta:pompei:course",   /* where progress is saved: never change it */
  icon: "pompline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Storia · Pompei",
  done: { it:"Congratulazioni! Ora conosci Pompei: la sua vita, il suo ultimo giorno e la sua scoperta.", en:"Congratulations! Now you know Pompeii: its life, its last day and its rediscovery." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Captain", say:"Capitano!",
    it:"Giacca blu e cappello da capitano, come Plinio il Vecchio, comandante delle navi!",
    en:"A blue jacket and a hat, like Pliny the Elder, commander of the fleet!",
    aria:"La volpe con il look Captain: giacca blu da capitano e cappello" }
};

/* lesson intros, shown under the title */
const INTRO = {
  mattina: ["In questo corso scopri Pompei: una città romana, la sua vita di ogni giorno e il suo ultimo giorno. Oggi passiamo una mattina in città.",
    "In this course you'll discover Pompeii: a Roman town, its everyday life and its last day. Today we spend a morning in town."],
  muri: ["A Pompei i muri parlano! Oggi leggiamo manifesti, messaggi d'amore e insulti.",
    "In Pompeii the walls talk! Today we read posters, love messages and insults."],
  anfiteatro: ["Oggi andiamo all'anfiteatro: gladiatori, ventimila tifosi e una rissa famosa.",
    "Today we go to the amphitheatre: gladiators, twenty thousand fans and a famous riot."],
  vesuvio: ["Oggi arriva il giorno del Vesuvio, raccontato da un ragazzo di diciassette anni.",
    "Today comes the day of Vesuvius, told by a seventeen-year-old boy."],
  calchi: ["Che cosa resta sotto la cenere? Oggi scopri le forme delle persone di Pompei.",
    "What is left under the ash? Today you discover the shapes of the people of Pompeii."],
  scavi: ["Ultima lezione: come ritroviamo Pompei, e che cosa troviamo ancora oggi.",
    "Last lesson: how Pompeii was found again, and what we're still finding today."]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" opacity=".55"/></svg>';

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

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   ============================================================ */
const LESSONS = {
  /* lesson 1: Una mattina a Pompei */
  mattina: {
  meta: { id:"mattina", n:1, it:"Una mattina a Pompei", en:"A morning in Pompeii", key:"lingualecta:pompei:mattina:v1",
  hero:"forum", found:"pane", kind:"object", loot:"pane", nextId:"muri", addSay:"Aggiunto alle tue scoperte!",
  endFox:{ it:"Guarda! Nello scrigno c'è un pane rotondo… di duemila anni fa!", en:"Look! There's a round loaf in the chest… from two thousand years ago!" },
  app:{ id:"pompei/mattina:fact", kind:"fact", lessonId:"pompei/mattina", title:"Il pane di Pompei",
    fact:"Pompeii had about thirty-five bakeries. Its round loaves, cut into eight pieces, were found still in the ovens.", topic:"Cibo e vita quotidiana", place:"Pompei", era:"I secolo d.C., prima del 79", href:"/courses/pompei",
    image:{ src:"images/d2b663eb0e18.avif", alt:"Ruins of a bakery in Pompeii: a brick oven and hourglass-shaped millstones" } } },
  warm: [
  { it:"il pane", en:"the bread", c:["#c98a3a","#a06a26","#7d521c"] },
  { it:"il fornaio", en:"the baker", c:["#b5532e","#8c3c1f","#6e2f18"] },
  { it:"la strada", en:"the street", c:["#7d7468","#5f584f","#47423b"] },
  { it:"la pietra", en:"the stone", c:["#6b7480","#4f5762","#3b4149"] }
],
  spots: [],
  steps: [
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
],
  next: { it:"I muri parlano", en:"The walls talk", img:"../../images/a9393a364074.avif", pos:"50% 50%", alt:"Grandi lettere rosse dipinte su un vecchio muro", credit:"Katharine Sykes", url:"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
  qEn:"Election posters, love messages and insults: what the people of Pompeii wrote on their walls." },
  disc: { id:"pompei/mattina:fact", it:"Il pane di Pompei", en:"Pompeii bread",
  fact:"A Pompei ci sono circa trentacinque panetterie. Il pane è rotondo e diviso in otto pezzi: alcuni sono rimasti nel forno per quasi duemila anni.", factEn:"Pompeii had about thirty-five bakeries. The bread was round and divided into eight pieces: some loaves stayed in the oven for almost two thousand years." },
  words: [ { it:"il pane", en:"the bread" }, { it:"il fornaio", en:"the baker" }, { it:"la strada", en:"the street" }, { it:"la pietra", en:"the stone" } ]
  },
muri: {
  meta: { id:"muri", n:2, it:"I muri parlano", en:"The walls talk", key:"lingualecta:pompei:muri:v1",
    hero:"graffiti", found:"manifesto", kind:"object", loot:"manifesto", addSay:"Aggiunto alle tue scoperte!", nextId:"anfiteatro",
    endFox:{ it:"Guarda! Nello scrigno c'è un manifesto rosso: «Vota per me!»", en:"Look! There's a red poster in the chest: 'Vote for me!'" },
    app:{ id:"pompei/muri:fact", kind:"fact", lessonId:"pompei/muri", title:"Il manifesto elettorale",
      fact:"Pompeii was in the middle of an election campaign when it was buried: painted red notices on the walls ask people to vote for candidates.", topic:"Politica e scrittura", place:"Pompei, via dell'Abbondanza", era:"79 d.C.", href:"/courses/pompei",
      image:{ src:"images/101ef148b38b.avif", alt:"Big red painted letters across a long wall" } } },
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
  next: { it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", img:"../../images/78061279c3a5.avif", pos:"50% 50%", alt:"L'esterno di un anfiteatro di pietra, con archi e scale", credit:"", url:"",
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
      image:{ src:"images/7413684858fb.avif", alt:"A decorated bronze helmet with a wide brim and a face grille" } } },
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
  next: { it:"Il giorno del Vesuvio", en:"The day of Vesuvius", img:"../../images/bb00af548d4a.avif", pos:"50% 50%", alt:"Le rovine del foro di Pompei con il Vesuvio dietro", credit:"", url:"",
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
      image:{ src:"images/90b1b2eb8130.avif", alt:"A stone relief of a Roman writer seated at a desk" } } },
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
  next: { it:"Le forme nella cenere", en:"The shapes in the ash", img:"../../images/5b87f77d8fda.avif", pos:"50% 50%", alt:"Una vecchia foto di un giardino romano con una vasca di marmo e operai sugli scavi", credit:"", url:"",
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
      image:{ src:"images/b717fbaf5b69.avif", alt:"A gold bracelet shaped like a coiled snake" } } },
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
  next: { it:"Pompei ritrovata", en:"Pompeii rediscovered", img:"../../images/c03378667f17.avif", pos:"50% 50%", alt:"Una lunga strada romana dritta, con pietre per attraversare e case in rovina", credit:"", url:"",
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

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "casa":"home, house", "dopo":"after, later", "ventiquattro":"twenty-four", "marco":"Marco (a name)", "libro":"book", "pasta":"pasta", "italia":"Italy", "nata":"born",
  "spaghetti":"spaghetti", "scrive":"writes (scrivere)", "paese":"town, village; country", "mangiano":"they eat",
  "hanno":"they have (quanti anni hanno? = how old are they?)", "città":"city, town", "napoli":"Naples", "verdi":"green", "ad":"to (before a vowel)", "ora":"now",
  "mani":"hands", "dieci":"ten", "re":"king", "dita":"fingers", "va":"goes (va bene = it's fine, goes well)", "diventa":"becomes (diventare)", "mare":"sea",
  "foto":"photo", "stelle":"stars", "anno":"year", "mano":"hand", "farina":"flour", "d'":"of (before a vowel)", "tu":"you", "io":"I", "roma":"Rome",
  "cinquanta":"fifty (gli anni Cinquanta = the 1950s)", "uova":"eggs", "sale":"salt", "olio":"oil", "minuti":"minutes", "pronta":"ready", "sa":"knows", "viene":"comes",
  "uomini":"men", "sulla":"on the", "bene":"well", "bravo":"well done!", "caffè":"coffee", "calda":"hot, warm", "dice":"says (dire = to say)", "falso":"false",
  "hai":"you have (avere)", "nessun":"no (nessun problema = no problem)", "pane":"bread", "pizza":"pizza", "problema":"problem", "sentito":"heard (sentire)",
  "sera":"evening", "tocca":"tap! touch! (toccare)", "abitanti":"inhabitants", "agosto":"August", "alle":"at (the)", "antartide":"Antarctica", "aprile":"April",
  "are":"(-are verbs)", "arrivati":"arrived", "baffi":"whiskers", "bambini":"children", "bosco":"wood, forest", "caccia":"hunts", "cacciano":"they hunt",
  "calcio":"football", "cammina":"walks", "camminano":"they walk", "campo":"field", "capodanno":"New Year's Day", "cento":"a hundred", "chiuso":"closed",
  "classe":"class", "com'":"how (com'è = how is)", "criniera":"mane", "curiosi":"curious", "data":"date", "denta":"(wrong form: denti)", "dente":"tooth",
  "dicembre":"December", "diciannove":"nineteen", "diciassette":"seventeen", "diciotto":"eighteen", "dodici":"twelve", "domani":"tomorrow", "domenica":"Sunday",
  "dormire":"to sleep", "dormono":"they sleep", "duemila":"two thousand", "elefanti":"elephants", "euro":"euros", "faccia":"face", "febbraio":"February",
  "femminile":"feminine", "gennaio":"January", "giocatori":"players", "giorni":"days", "giovedì":"Thursday", "giugno":"June", "grotte":"caves", "has":"(English: ha)",
  "have":"(English: hanno)", "ieri":"yesterday", "intelligenti":"clever", "is":"(English: è)", "letto":"bed", "luglio":"July", "luna":"moon", "lunedì":"Monday",
  "lupi":"wolves", "maggio":"May", "mangiare":"to eat", "mangiavano":"they ate, used to eat", "mangio":"I eat", "martedì":"Tuesday", "marzo":"March",
  "maschile":"masculine", "mattina":"morning", "meno":"less, minus", "mercoledì":"Wednesday", "mesi":"months", "metro":"metre", "mezza":"half (e mezza = half past)",
  "mezzogiorno":"midday", "mia":"my", "mille":"a thousand", "millennio":"millennium", "mucca":"cow", "muso":"muzzle, snout", "natale":"Christmas", "nelle":"in the",
  "nevica":"it snows", "nonna":"grandmother", "novanta":"ninety", "nove":"nine", "novembre":"November", "numero":"number", "ore":"hours", "orsi":"bears", "orso":"bear",
  "ottanta":"eighty", "ottobre":"October", "parte":"part; leaves", "pecore":"sheep (many)", "pesce":"fish", "piccolo":"small", "pipistrelli":"bats", "plurale":"plural",
  "pranziamo":"we have lunch", "primo":"first", "proboscide":"trunk", "quand'":"when (quand'è = when is)", "quante":"how many", "quaranta":"forty",
  "quattordici":"fourteen", "quattromila":"four thousand", "quattromille":"(not a word: quattromila)", "quindici":"fifteen", "ragno":"spider", "rotta":"broken",
  "sabato":"Saturday", "scusa":"sorry, excuse me", "sedici":"sixteen", "sessanta":"sixty", "settanta":"seventy", "settembre":"September", "settimana":"week",
  "squadra":"team", "stata":"been (è stata trovata = was found)", "studenti":"students", "tomba":"tomb", "trecento":"three hundred", "tredici":"thirteen",
  "tremila":"three thousand", "treno":"train", "trenta":"thirty", "trentotto":"thirty-eight", "trovata":"found", "uccello":"bird", "undici":"eleven",
  "vacanza":"holiday", "vado":"I go", "vanno":"they go", "vedi":"you see (vedere)", "venerdì":"Friday", "venti":"twenty", "venticinque":"twenty-five",
  "ventuno":"twenty-one", "vivo":"I live", "vivono":"they live", "zanni":"(wrong form: zanne)", "pizze":"pizzas", "forno":"oven", "porta":"carries; door",
  "pomodoro":"tomato", "loro":"them, they", "pomodori":"tomatoes", "gialli":"yellow", "cuoco":"cook", "uomo":"man", "san":"Saint (San Marzano: a town near Naples)",
  "margherita":"Margherita (a name; also a daisy)", "prepara":"makes, prepares (preparare)", "alla":"to the", "mozzarella":"mozzarella", "grazie":"thank you",
  "noi":"we, us", "mette":"puts (mettere = to put)", "gradi":"degrees", "cuoce":"cooks, bakes (cuocere)", "zucchero":"sugar", "case":"houses", "nera":"black",
  "riso":"rice", "me":"me", "nell'":"in the", "abbiamo":"we have", "aggiunta":"added", "aggiunto":"added", "c":"C (a DNA letter)", "completa":"complete! (completare)",
  "corpo":"body", "essere":"to be; being", "g":"G (a DNA letter)", "girano":"turn, twist (girare)", "legge":"law; reads (leggere)", "leggere":"to read",
  "lei":"her, she", "lungo":"long", "mila":"thousand (in duemila, ventimila)", "mio":"my", "ne":"of them (ne ha ventisei = it has twenty-six of them)", "occhi":"eyes",
  "pagine":"pages", "parlano":"talk, speak (parlare)", "piccolissimo":"tiny", "serve":"is for, is needed (a che cosa serve? = what is it for?)", "spirale":"spiral",
  "t":"T (a DNA letter)", "te":"you (secondo te = in your opinion)", "tuo":"your", "amano":"love (amare)", "amico":"friend", "animali":"animals",
  "capisce":"understands (capire)", "collega":"colleague", "diversi":"different", "idea":"idea", "spagna":"Spain", "teste":"heads", "vediamo":"we see",
  "vengono":"come (venire)", "inventato":"invented", "mangiamo":"we eat", "ago":"needle", "avere":"to have", "base":"base", "chilo":"kilo", "lui":"him, he",
  "notti":"nights", "prendono":"take (prendere)", "preparano":"prepare (preparare)", "ricordi":"you remember (ti ricordi?)",
  "spegne":"switches off (si spegne = goes off)", "tornano":"go back, come back (tornare)", "victoria":"Victoria (a name)", "visto":"seen (vedere)", "andiamo":"we go",
  "cane":"dog", "contrario":"opposite", "controllare":"to check", "cucinare":"to cook", "diecimila":"ten thousand", "entra":"gets in, enters", "far":"to make",
  "leggono":"they read", "parliamo":"we talk", "pesci":"fish", "simili":"similar", "lion":"lion", "sull'":"on the", "aria":"air", "scale":"scales", "apre":"opens",
  "autunno":"autumn", "chilometri":"kilometres", "colosseo":"Colosseum", "elmo":"helmet", "fatte":"made", "fiume":"river", "montagna":"mountain", "pietre":"stones",
  "rotondo":"round", "scoperte":"discoveries", "scrivono":"write", "trovano":"find"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare", "mette":"mettere", "prepara":"preparare",
  "cuoce":"cuocere", "porta":"portare", "parlano":"parlare", "cambia":"cambiare", "legge":"leggere", "leggere":"leggere", "girano":"girare", "serve":"servire",
  "vengono":"venire", "capisce":"capire", "amano":"amare", "prendono":"prendere", "preparano":"preparare", "spegne":"spegnere", "tornano":"tornare", "entra":"entrare",
  "leggono":"leggere", "parliamo":"parlare", "andiamo":"andare", "apre":"aprire", "combattono":"combattere", "scrivono":"scrivere", "trovano":"trovare"
});
const PHRASES = ["plinio il giovane", "plinio il vecchio", "più o meno", "fast food", "in mezzo", "in fondo", "dopo cristo", "avanti cristo", "prima del", "a carbone", "al massimo", "al giorno", "ti aspetta", "gene drive", "lupo grigio", "lupo rosso", "più di", "in meno", "per sempre", "fa paura", "fare male", "da solo", "tocca a te", "alla prossima", "c'è", "c'era", "che cosa", "a volte", "a occhio nudo", "di solito", "per esempio", "alla volta", "più o meno", "un po'", "in fila", "premio nobel", "raggi x", "doppia elica", "scala a chiocciola", "globuli rossi", "globuli bianchi", "globulo rosso", "anemia falciforme", "vasi del sangue", "esseri umani", "essere vivente", "sala di controllo", "gomitolo di lana", "che schifo", "lo sa", "non lo sa", "torni indietro"];
/* Words that can't be added to My Words: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set(["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "friedrich", "miescher", "tubinga", "germania", "rosalind", "franklin", "londra", "cambridge", "james", "watson", "francis", "crick", "maurice", "wilkins", "africa", "india", "mediterraneo", "atg", "gag", "gtg", "a", "t", "c", "g", "dna", "crispr", "sole", "he", "jiankui", "hong", "kong", "colossal", "khaleesi", "romolo", "remo", "roslin", "institute", "terni", "prrs", "fda", "cd", "ccr", "hiv", "doublesex", "raffaello", "victoria", "miescher", "kj", "aulo", "umbricio", "scauro", "carlo", "borbone", "celado", "fiorelli", "giuseppe", "karl", "brjullov", "miseno", "nocera", "plinio", "pompei", "stabia", "vatia", "colosseo"]);
/* Small words whose meaning depends on the sentence (come, per, che…): saved with their sentence and practised only inside it. */
const CTX = new Set(["cos'", "che cosa", "in", "e", "ed", "ma", "nella", "nel", "nei", "a", "al", "di", "con", "del", "della", "dell'", "dei", "dai", "dalla", "dall'", "da", "su", "sul", "sulla", "per", "che", "non", "così", "si", "c'", "all'", "tra", "come", "più", "sua", "suo", "o", "ogni", "solo", "già", "ancora", "molto", "poi", "quando", "dove", "anche", "lì", "li", "lo", "la", "ne", "invece", "prima", "intanto", "ecco", "allora", "forse", "tanto", "tanta", "tante", "tanti", "mentre", "però", "sopra", "alla", "dalla", "d'", "vicino", "quasi", "subito"]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  forum:{ src:"../../images/15e5f99bb491.avif", alt:"The ruined forum of Pompeii, with broken columns, brick arches and the steps of a temple, and Mount Vesuvius rising behind under a clear sky", pos:"50% 50%", cap:"Il foro di Pompei e il Vesuvio.", credit:"", license:"", url:"" },
  breadfresco:{ src:"../../images/3d037c88ded2.avif", alt:"Roman wall painting: a man in a white toga behind a wooden stall piled with round loaves hands bread to two men and a boy", pos:"50% 50%", cap:"Un dipinto di Pompei: si vende il pane.", credit:"Marie-Lan Nguyen (photo, 2011)", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Sale_bread_MAN_Napoli_Inv9071_n01.jpg" },
  stones:{ src:"../../images/6714bfe97fd8.avif", alt:"A Pompeii street paved with big lava blocks, three raised stepping stones across it, deep wheel ruts between them and high kerbs on both sides", pos:"50% 50%", cap:"Le pietre per attraversare la strada.", credit:"Dvortygirl", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Wheel_ruts_Pompeii.JPG" },
  bakery:{ src:"../../images/d2b663eb0e18.avif", alt:"Ruins of a bakery in Pompeii: a brick oven with an arched mouth and several hourglass-shaped millstones of dark lava stone", pos:"50% 50%", cap:"Una panetteria di Pompei, con il forno e le macine.", credit:"Carole Raddato", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:The_Pistrinum_(bakery)_on_Vicolo_Storto_(Reg_VII,_Ins_2,_22)_belonging_to_N._Popidius_Priscus,_Pompeii_(14856682197).jpg" },
  thermo:{ src:"../../images/290e08a3ca1a.avif", alt:"An L-shaped marble counter with round holes for jars, and a painted shrine on the wall behind it", pos:"50% 50%", cap:"Il bancone di un thermopolium.", credit:"Carole Raddato", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Thermopolium_of_Vetutius_Placidus_opening_directly_onto_the_south_side_of_the_Via_dell%27Abbondanza,_Pompeii_(15042641332).jpg" },
  garum:{ src:"../../images/595cf969987c.jpg", alt:"Mosaic of a white one-handled jar on a dark background, with a black Latin label on its body", pos:"50% 50%", cap:"Un vaso di garum, in un mosaico.", credit:"Claus Ableiter", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Garum_Mosaik_Pompeji.JPG" },
  graffiti:{ src:"../../images/a9393a364074.avif", alt:"Big red Latin letters painted across an old plastered wall", pos:"50% 50%", cap:"Scritte rosse su un muro.", credit:"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)", license:"CC BY-SA", url:"https://www.worldhistory.org/image/962/electoral-notices-pompeii/" },
  electoral:{ src:"../../images/101ef148b38b.avif", alt:"Big red painted letters across a long wall", pos:"50% 50%", cap:"Manifesti elettorali su un muro di Pompei.", credit:"", license:"", url:"" },
  notice:{ src:"../../images/18cb88db45dd.avif", alt:"Faded red Latin letters painted on the plaster beside a doorway", pos:"50% 50%", cap:"Una scritta rossa vicino a una porta.", credit:"", license:"", url:"" },
  redletters:{ src:"../../images/b7d1e87bebd4.avif", alt:"Close-up of red Latin letters painted on an old plaster wall", pos:"50% 50%", cap:"Lettere rosse dipinte sul muro.", credit:"", license:"", url:"" },
  amphi:{ src:"../../images/78061279c3a5.avif", alt:"The outside of an oval stone amphitheatre with arches and stairs", pos:"50% 50%", cap:"L'anfiteatro di Pompei.", credit:"", license:"", url:"" },
  helmet:{ src:"../../images/7413684858fb.avif", alt:"A decorated bronze helmet with a wide brim and a face grille", pos:"50% 50%", cap:"Un elmo da gladiatore.", credit:"", license:"", url:"" },
  riot:{ src:"../../images/bf24049cec07.avif", alt:"A Roman wall painting of an amphitheatre with small figures fighting inside and around it", pos:"50% 50%", cap:"Un dipinto della rissa all'anfiteatro.", credit:"", license:"", url:"" },
  vesuvius:{ src:"../../images/bb00af548d4a.avif", alt:"The ruins of the forum of Pompeii with Mount Vesuvius behind", pos:"50% 50%", cap:"Il foro di Pompei e il Vesuvio.", credit:"", license:"", url:"" },
  crater:{ src:"../../images/272b42ce61d4.avif", alt:"The huge round crater of Vesuvius seen from above", pos:"50% 50%", cap:"Il cratere del Vesuvio, oggi.", credit:"", license:"", url:"" },
  pliny:{ src:"../../images/90b1b2eb8130.avif", alt:"A stone relief of a Roman writer seated at a desk, with a Latin inscription", pos:"50% 50%", cap:"Plinio il Giovane, su un rilievo.", credit:"", license:"", url:"" },
  bryullov:{ src:"../../images/3d0d7a936424.avif", alt:"A huge dramatic painting of people fleeing as buildings fall", pos:"50% 50%", cap:"L'ultimo giorno di Pompei, di Karl Brjullov (1833).", credit:"", license:"", url:"" },
  casts:{ src:"../../images/efb1130aa6f9.jpg", alt:"White plaster figures of people lying on the ground", pos:"50% 50%", cap:"I calchi di gesso.", credit:"", license:"", url:"" },
  bracelet:{ src:"../../images/b717fbaf5b69.avif", alt:"A gold bracelet shaped like a coiled snake, with letters inside", pos:"50% 50%", cap:"Il bracciale d'oro a forma di serpente.", credit:"", license:"", url:"" },
  fiorelli:{ src:"../../images/bddc71c8a8ea.avif", alt:"An old portrait of a man with a beard", pos:"50% 50%", cap:"Giuseppe Fiorelli.", credit:"", license:"", url:"" },
  excav:{ src:"../../images/5b87f77d8fda.avif", alt:"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind", pos:"50% 50%", cap:"Gli scavi di Pompei in una vecchia foto.", credit:"", license:"", url:"" },
  via:{ src:"../../images/c03378667f17.avif", alt:"A long straight Roman street with stepping stones and ruined houses on both sides", pos:"50% 50%", cap:"Via dell'Abbondanza.", credit:"", license:"", url:"" },
  crossroads:{ src:"../../images/3472da345098.jpg", alt:"A Roman street corner with big stepping stones across the road and brick houses", pos:"50% 50%", cap:"Un incrocio di Pompei.", credit:"", license:"", url:"" },
  basilica:{ src:"../../images/58645b8fe39a.avif", alt:"Rows of brick columns in a large ruined hall, with modern bronze statues", pos:"50% 50%", cap:"La basilica di Pompei.", credit:"", license:"", url:"" },
  natura:{ src:"../../images/pm-natura.svg", alt:"Disegno: un piatto d'argento con un pane rotondo, frutta e una coppa di vino", pos:"50% 50%", cap:"Un piatto romano, come nel dipinto del 2023.", credit:"", license:"", url:"" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
const ERU = window.ERU = { h:0, t:null };
const ERUTXT = [
  [0,"Mezzogiorno: la montagna esplode.","Midday: the mountain explodes."],
  [1,"Una nuvola altissima sale nel cielo, come un pino.","A very tall cloud rises into the sky, like a pine tree."],
  [3,"Cadono cenere e piccole pietre. Il cielo diventa scuro.","Ash and small stones fall. The sky grows dark."],
  [7,"I tetti crollano sotto il peso. Molti scappano.","Roofs collapse under the weight. Many run away."],
  [11,"È notte, ma la cenere continua a cadere.","It's night, but the ash keeps falling."],
  [18,"Mattina: una nuvola di gas caldissimo scende dal vulcano.","Morning: a cloud of scorching gas rushes down the volcano."],
  [20,"Pompei sparisce sotto metri di cenere.","Pompeii disappears under metres of ash."]];
function eruTxt(h){ let r = ERUTXT[0]; for(const x of ERUTXT) if(h >= x[0]) r = x; return r; }
function eruClock(h){ const t = (12 + h) % 24; return (t<10?"0":"") + t + ":00"; }
function eruScene(h){
  const dark = Math.min(1, h/10), night = h>=11 && h<18 ? 1 : 0, col = Math.min(1, h/1.5), ash = Math.min(1, h/20), surge = h>=18;
  const sky = night ? "#1d1a22" : `rgb(${Math.round(150-110*dark)},${Math.round(190-150*dark)},${Math.round(225-170*dark)})`;
  return `<rect width="400" height="240" fill="${sky}" style="transition:fill .6s"/>
    ${h<3?`<circle cx="330" cy="40" r="16" fill="#fff3c4" opacity="${1-dark}"/>`:""}
    <g class="eru-col" style="transform:scaleY(${col});transform-origin:120px 120px;transition:transform .8s ease">
      <path d="M112 120 L106 50 Q80 46 70 30 Q100 6 120 18 Q140 4 172 28 Q160 46 134 50 L128 120Z" fill="#8a8178"/>
      <path d="M118 120 L114 56 Q98 52 92 40 Q112 24 122 32 Q134 22 152 36 Q144 50 128 54 L124 120Z" fill="#a49b90"/></g>
    ${h>=1?`<g class="eru-ash">${Array.from({length:46},(_,k)=>`<circle cx="${150+(k*37)%250}" cy="${10+(k*23)%60}" r="${1.2+(k%3)*.6}" fill="#cfc7bc" style="animation-delay:${(k%12)*0.18}s;animation-duration:${1.6+(k%5)*0.3}s"/>`).join("")}</g>`:""}
    <path d="M20 200 L100 120 L140 120 L230 200Z" fill="#5e5348"/><path d="M100 120 L112 112 L128 112 L140 120Z" fill="#3e352d"/>
    ${h>=0?`<path d="M112 118 q8 -10 16 0" fill="#f2a33a" class="eru-glow"/>`:""}
    <g>${[[250,188],[276,182],[302,186],[328,180],[354,186],[380,182]].map(([x,y],k)=>`<g><rect x="${x}" y="${y}" width="22" height="${200-y+6}" fill="#e6c9a0"/>${h>=7&&k%2===0?`<path d="M${x-2} ${y} l12 6 l12 -6" fill="none" stroke="#7a5a3a" stroke-width="2"/>`:`<path d="M${x-3} ${y} L${x+11} ${y-9} L${x+25} ${y}Z" fill="#b5532e"/>`}</g>`).join("")}</g>
    <rect x="0" y="${206-ash*46}" width="400" height="${40+ash*46}" fill="#b3aa9e" style="transition:all .8s ease"/>
    <rect x="0" y="206" width="400" height="34" fill="#9c9387"/>
    ${surge?`<path class="eru-surge" d="M100 120 Q150 150 180 170 Q220 196 400 196 L400 230 L60 230 Z" fill="#cfc6ba" opacity=".9"/>`:""}
    <text x="16" y="28" font-size="20" font-weight="800" fill="${dark>.5?"#fff":"#2b2620"}">${eruClock(h)}</text>
    <text x="16" y="46" font-size="11" fill="${dark>.5?"#ddd":"#5a4f44"}">${h<12?"24 ottobre? · anno 79":"il giorno dopo"}</text>`;
}
function eruHTML(){
  const [_, it, en] = eruTxt(ERU.h);
  return `<div class="ix" id="ixeru"><div class="ixhead"><span class="ixk">Esplora · ora per ora</span><b>Il giorno del Vesuvio</b></div>
  <svg viewBox="0 0 400 240" class="ixsvg" id="erusvg" role="img" aria-label="Il Vesuvio esplode: una nuvola sale, la cenere cade sulla città e la copre.">${eruScene(ERU.h)}</svg>
  <input type="range" class="ixrange" min="0" max="20" step="1" value="${ERU.h}" oninput="eruSet(this.value)" aria-label="Ora">
  <div class="ixinfo ixin"><div><b data-say="${it}">${it}</b><i>${en}</i></div></div>
  <p class="ixhint">Tocca «Avanti» qui sotto, o trascina la barra.</p></div>`;
}
window.eruSet = function(v){
  ERU.h = +v; const el = document.getElementById("ixeru"); if(!el) return; try{ updateChrome(); }catch(e){}
  el.querySelector("#erusvg").innerHTML = eruScene(ERU.h); el.querySelector(".ixrange").value = ERU.h;
  const [_, it, en] = eruTxt(ERU.h), info = el.querySelector(".ixinfo");
  if(info.dataset.it !== it){ info.dataset.it = it; info.innerHTML = `<div><b data-say="${it}">${it}</b><i>${en}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin"); }
};
window.eruPlay = function(){
  clearInterval(ERU.t); let reduce = false; try{ reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce) return eruSet(20);
  if(ERU.h >= 20) eruSet(0);
  ERU.t = setInterval(()=>{ if(ERU.h >= 20 || !document.getElementById("ixeru")) return clearInterval(ERU.t); eruSet(ERU.h + 1); }, 700);
};
/* the big bottom button moves this card on, step by step */
STEPPERS.eruzione = { n:()=>ERUTXT.length, label:"Avanti",
  get:()=>{ let i = 0; ERUTXT.forEach((x,k)=>{ if(ERU.h >= x[0]) i = k; }); return i; },
  set:k=>eruTo(ERUTXT[k][0]) };
/* the eruption moves hour by hour to the next stage */
window.eruTo = function(target){
  clearInterval(ERU.t); let reduce = false; try{ reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce || target < ERU.h) return eruSet(target);
  ERU.t = setInterval(()=>{ if(ERU.h >= target || !document.getElementById("ixeru")) return clearInterval(ERU.t); eruSet(ERU.h + 1); }, 260);
};

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* lesson 3 · first page: the amphitheatre from above, full of people */
  arena: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: l'anfiteatro di Pompei visto dall'alto, un grande ovale pieno di persone; al centro due gladiatori combattono sulla sabbia.">
    <rect width="400" height="220" rx="14" fill="#cfe0ea"/>
    <ellipse cx="200" cy="112" rx="178" ry="96" fill="#b5844f"/><ellipse cx="200" cy="112" rx="160" ry="82" fill="#c99a62"/>
    ${Array.from({length:4},(_,r)=>Array.from({length:44},(_,k)=>{ const a=k/44*Math.PI*2, rx=150-r*16, ry=76-r*9; return `<circle cx="${(200+Math.cos(a)*rx).toFixed(1)}" cy="${(112+Math.sin(a)*ry).toFixed(1)}" r="3.2" fill="${["#8c3c1f","#e9d7b5","#3f6fa3","#6b8a3a","#f2c45c"][(k+r)%5]}"/>`; }).join("")).join("")}
    <ellipse cx="200" cy="112" rx="84" ry="40" fill="#eadbb6" stroke="#a88a5a" stroke-width="3"/>
    <g transform="translate(184 112)"><circle cx="0" cy="-14" r="5" fill="#8a8f96"/><path d="M-5 -8 h10 l2 14 h-14z" fill="#b5532e"/><path d="M7 -6 l12 -6" stroke="#c9c9c2" stroke-width="2.5"/><ellipse cx="-8" cy="-2" rx="5" ry="8" fill="#c9a03a"/></g>
    <g transform="translate(218 114)"><circle cx="0" cy="-14" r="5" fill="#8a8f96"/><path d="M-5 -8 h10 l2 14 h-14z" fill="#3f6fa3"/><path d="M-7 -6 l-12 -8" stroke="#c9c9c2" stroke-width="2.5"/><path d="M6 -10 v12" stroke="#6b4f34" stroke-width="2"/></g>
  </svg><div class="cap">L'anfiteatro di Pompei, pieno di gente.</div></div>`,
  eruzione: ()=>eruHTML()
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"mattina": {"words": [["il pane", "the bread"], ["il fornaio", "the baker"], ["la strada", "the street"], ["la pietra", "the stone"], ["il forno", "the oven"], ["attraversare", "to cross"], ["il bancone", "the counter"], ["la salsa", "the sauce"]], "sents": [{"it": "Il fornaio cuoce il pane.", "en": "The baker bakes the bread.", "gap": "cuoce", "opts": ["cuoce", "legge", "vota"]}, {"it": "I carri passano tra le pietre.", "en": "The carts pass between the stones.", "gap": "passano", "opts": ["passano", "dormono", "cantano"]}], "order": [{"it": "Le strade sono fatte di pietre.", "en": "The streets are made of stones.", "trap": "è"}, {"it": "Molti romani mangiano per strada.", "en": "Many Romans eat in the street.", "trap": "mangia"}], "gram": [{"a": "", "b": "fornaio accende il forno.", "ok": "Il", "choices": ["Il", "La"], "en": "The baker lights the oven.", "why": "Fornaio is masculine: il."}, {"a": "Nella strada ci sono tre", "b": ".", "ok": "pietre", "choices": ["pietra", "pietre"], "en": "In the street there are three stones.", "why": "Many: pietra → pietre."}]}, "muri": {"words": [["il muro", "the wall"], ["la scritta", "the writing"], ["votare", "to vote"], ["il messaggio", "the message"], ["il nome", "the name"], ["le elezioni", "the elections"], ["il nemico", "the enemy"], ["rosso", "red"]], "sents": [{"it": "Sui muri ci sono tante scritte.", "en": "On the walls there's lots of writing.", "gap": "scritte", "opts": ["scritte", "pietre", "navi"]}, {"it": "Prima del voto i muri si riempiono di nomi.", "en": "Before the vote the walls fill with names.", "gap": "nomi", "opts": ["nomi", "pani", "fiumi"]}], "order": [{"it": "Tutti votano per Vatia.", "en": "Everyone votes for Vatia.", "trap": "vota"}, {"it": "Le scritte sono rosse.", "en": "The inscriptions are red."}], "gram": [{"a": "", "b": "scritte rosse sono manifesti.", "ok": "Le", "choices": ["La", "Le"], "en": "The red inscriptions are posters.", "why": "Many, feminine: le."}, {"a": "Sui", "b": "ci sono messaggi d'amore.", "ok": "muri", "choices": ["muro", "muri"], "en": "On the walls there are love messages.", "why": "Many: muro → muri."}]}, "anfiteatro": {"words": [["il gladiatore", "the gladiator"], ["l'anfiteatro", "the amphitheatre"], ["combattere", "to fight"], ["la rissa", "the riot"], ["il pubblico", "the crowd"], ["la spada", "the sword"], ["il tifoso", "the fan"], ["il terremoto", "the earthquake"]], "sents": [{"it": "I gladiatori combattono nell'arena.", "en": "The gladiators fight in the arena.", "gap": "combattono", "opts": ["combattono", "cucinano", "scrivono"]}, {"it": "Nel 62 c'è un forte terremoto.", "en": "In 62 there's a strong earthquake.", "gap": "terremoto", "opts": ["terremoto", "mercato", "biglietto"]}], "order": [{"it": "Il pubblico guarda i gladiatori.", "en": "The crowd watches the gladiators.", "trap": "guardano"}, {"it": "Roma punisce Pompei per dieci anni.", "en": "Rome punishes Pompeii for ten years."}], "gram": [{"a": "", "b": "gladiatori sono famosi.", "ok": "I", "choices": ["I", "Le"], "en": "The gladiators are famous.", "why": "Many, masculine: i."}, {"a": "L'anfiteatro è vecchio di più di cento", "b": ".", "ok": "anni", "choices": ["anno", "anni"], "en": "The amphitheatre is more than a hundred years old.", "why": "Many: anno → anni."}]}, "vesuvio": {"words": [["il vulcano", "the volcano"], ["la cenere", "the ash"], ["la nuvola", "the cloud"], ["scappare", "to run away"], ["la nave", "the ship"], ["lo zio", "the uncle"], ["la lettera", "the letter"], ["il tetto", "the roof"]], "sents": [{"it": "Per ore cade la cenere.", "en": "For hours the ash falls.", "gap": "cenere", "opts": ["cenere", "farina", "pioggia"]}, {"it": "Molte persone scappano.", "en": "Many people run away.", "gap": "scappano", "opts": ["scappano", "votano", "cuociono"]}], "order": [{"it": "La montagna esplode a mezzogiorno.", "en": "The mountain explodes at midday."}, {"it": "Plinio scrive due lettere.", "en": "Pliny writes two letters.", "trap": "scrivono"}], "gram": [{"a": "", "b": "nuvola è alta come un pino.", "ok": "La", "choices": ["Il", "La"], "en": "The cloud is as tall as a pine tree.", "why": "Nuvola is feminine: la."}, {"a": "Lo zio parte con le", "b": ".", "ok": "navi", "choices": ["nave", "navi"], "en": "The uncle sets off with the ships.", "why": "Many: nave → navi."}]}, "calchi": {"words": [["il gesso", "the plaster"], ["il buco", "the hole"], ["la forma", "the shape"], ["l'archeologo", "the archaeologist"], ["versare", "to pour"], ["l'osso", "the bone"], ["il bracciale", "the bracelet"], ["duro", "hard"]], "sents": [{"it": "Fiorelli versa il gesso nei buchi.", "en": "Fiorelli pours plaster into the holes.", "gap": "versa", "opts": ["versa", "vota", "canta"]}, {"it": "Il gesso diventa duro.", "en": "The plaster becomes hard.", "gap": "duro", "opts": ["duro", "rosso", "alto"]}], "order": [{"it": "Appaiono le forme delle persone.", "en": "The shapes of people appear.", "trap": "appare"}, {"it": "L'adulto ha un bracciale d'oro.", "en": "The adult has a gold bracelet."}], "gram": [{"a": "", "b": "calchi sono più di cento.", "ok": "I", "choices": ["I", "Le"], "en": "There are more than a hundred casts.", "why": "Many, masculine: i."}, {"a": "Nella cenere ci sono tanti", "b": ".", "ok": "buchi", "choices": ["buco", "buchi"], "en": "In the ash there are lots of holes.", "why": "Many: buco → buchi."}]}, "scavi": {"words": [["lo scavo", "the dig"], ["il re", "the king"], ["il biglietto", "the ticket"], ["il visitatore", "the visitor"], ["la statua", "the statue"], ["il tesoro", "the treasure"], ["la regione", "the region"], ["il piatto", "the plate"]], "sents": [{"it": "Il re cerca statue e tesori.", "en": "The king looks for statues and treasures.", "gap": "cerca", "opts": ["cerca", "beve", "dorme"]}, {"it": "Ogni anno arrivano milioni di visitatori.", "en": "Millions of visitors come every year.", "gap": "visitatori", "opts": ["visitatori", "gladiatori", "fornai"]}], "order": [{"it": "Gli scavi continuano ancora oggi.", "en": "The digs are still going on today.", "trap": "continua"}, {"it": "Sul piatto c'è un pane rotondo.", "en": "On the plate there's a round flatbread."}], "gram": [{"a": "", "b": "scavi cominciano nel 1748.", "ok": "Gli", "choices": ["Gli", "Le"], "en": "The digs begin in 1748.", "why": "Scavi starts with s + consonant: gli."}, {"a": "Fiorelli divide la città in nove", "b": ".", "ok": "regioni", "choices": ["regione", "regioni"], "en": "Fiorelli divides the town into nine regions.", "why": "Many: regione → regioni."}]}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"lCapC\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#33497a\"/><stop offset=\"1\" stop-color=\"#17233f\"/></linearGradient><linearGradient id=\"lCapG\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff0b8\"/><stop offset=\"0.4\" stop-color=\"#f2c45c\"/><stop offset=\"0.75\" stop-color=\"#d4932f\"/><stop offset=\"1\" stop-color=\"#9a5f1e\"/></linearGradient>", "b": "", "c": "<path d=\"M8 112 C8 90 26 76 50 76 C74 76 92 90 92 112Z\" fill=\"url(#lCapC)\"/>\n  <path d=\"M40 78 L50 98 L60 78\" fill=\"#f7f4ec\"/><path d=\"M44 80 q6 6 12 0 q-6 10 -12 0z\" fill=\"#e8e2d2\"/>\n  <path d=\"M40 78 L36 112 M60 78 L64 112\" stroke=\"url(#lCapG)\" stroke-width=\"1.6\"/>\n  <g fill=\"url(#lCapG)\"><circle cx=\"42\" cy=\"92\" r=\"1.6\"/><circle cx=\"42\" cy=\"100\" r=\"1.6\"/><circle cx=\"42\" cy=\"108\" r=\"1.6\"/><circle cx=\"58\" cy=\"92\" r=\"1.6\"/><circle cx=\"58\" cy=\"100\" r=\"1.6\"/><circle cx=\"58\" cy=\"108\" r=\"1.6\"/></g>\n  <path d=\"M10 88 Q20 80 30 82 L30 87 Q20 86 12 92Z M90 88 Q80 80 70 82 L70 87 Q80 86 88 92Z\" fill=\"url(#lCapG)\"/>\n  <g stroke=\"url(#lCapG)\" stroke-width=\".9\"><path d=\"M12 91 v4\"/><path d=\"M88 91 v4\"/><path d=\"M15 91 v4\"/><path d=\"M85 91 v4\"/><path d=\"M18 91 v4\"/><path d=\"M82 91 v4\"/><path d=\"M21 91 v4\"/><path d=\"M79 91 v4\"/><path d=\"M24 91 v4\"/><path d=\"M76 91 v4\"/><path d=\"M27 91 v4\"/><path d=\"M73 91 v4\"/></g>", "h": "<path d=\"M12 26 Q50 40 88 26 Q78 2 50 8 Q22 2 12 26Z\" fill=\"#1f1a17\"/>\n  <path d=\"M12 26 Q50 40 88 26\" stroke=\"url(#lCapG)\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M14 24 Q22 6 50 9 Q78 6 86 24\" stroke=\"url(#lCapG)\" stroke-width=\"1.2\" fill=\"none\" opacity=\".8\"/>\n  <circle cx=\"50\" cy=\"21\" r=\"5\" fill=\"#f7f4ec\"/><circle cx=\"50\" cy=\"21\" r=\"3\" fill=\"#c4361f\"/><circle cx=\"50\" cy=\"21\" r=\"1.2\" fill=\"url(#lCapG)\"/>\n  <path d=\"M26 14 Q36 10 44 11\" stroke=\"#fff\" stroke-opacity=\".2\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/066d314705ca.jpg" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../crispr/", it:"CRISPR: le forbici del DNA", en:"CRISPR", img:"../../images/971d735c0dce.avif" },
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.avif" }
];

/* ============================================================
   NOTES — Pompei (facts checked 26 Dec 2026)
   - Population 10,000–20,000 (Wikipedia; the Park says about 20,000). About 35 bakeries; round loaves cut into eight found carbonised.
   - Thermopolia, garum and Aulus Umbricius Scaurus (the garum mosaic of his house) — from the old Pompeii course and its sources.
   - Election notices (programmata), "the late drinkers support Vatia" (CIL IV 581); the wall graffito ("admiror, paries…"); Celadus "suspirium puellarum".
   - Amphitheatre: about 70 BC, oldest known stone Roman amphitheatre, about 20,000 seats (pompeiisites.org). Riot with Nuceria AD 59 (Tacitus, Annals XIV.17), 10-year ban, lifted after the AD 62 earthquake. Riot fresco from the house of Actius Anicetus (MANN).
   - Eruption AD 79: Pliny the Younger (17) at Misenum, two letters to Tacitus, the pine-shaped cloud; Pliny the Elder, fleet commander, died at Stabiae. Plinian column over 30 km. 2018 charcoal inscription suggests an autumn date (17 October).
   - Casts: Giuseppe Fiorelli, 1863; 104 individuals cast to date (Cambridge, 2020). House of the Golden Bracelet: 2024 ancient DNA study (Current Biology) — the adult was male and unrelated to the child.
   - Excavations from 1748 under Charles of Bourbon; inscription naming the town found 1763. Fiorelli: nine regions, house numbers, first entrance fee (Smarthistory).
   - Visitors: more than 4 million in 2024 (record); cap of 20,000 a day from 15 Nov 2024. Still-life fresco with a flatbread ("ancestor of pizza"), Regio IX, announced 27 Jun 2023.
   ============================================================ */

startCourse();
