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
  key: "lingualecta:pompei:course",   /* where progress is saved */
  icon: "pompline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Storia · Pompei",
  done: { it:"Congratulazioni! Ora conosci Pompei: la sua vita, il suo ultimo giorno e la sua scoperta.", en:"Congratulations! Now you know Pompeii: its life, its last day and its rediscovery." }
};

/* lesson intros, shown under the title */
const INTRO = {
  mattina: "In this course you'll discover Pompeii: a Roman town, its everyday life and its last day. Today we spend a morning in town.",
  muri: "In Pompeii the walls talk! Today we read posters, love messages and insults.",
  anfiteatro: "Today we go to the amphitheatre: gladiators, twenty thousand fans and a famous riot.",
  vesuvio: "Today comes the day of Vesuvius, told by a seventeen-year-old boy.",
  calchi: "What is left under the ash? Today you discover the shapes of the people of Pompeii.",
  scavi: "Last lesson: how Pompeii was found again, and what we're still finding today."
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
  hero:"forum", nextId:"muri" },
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
  next: { it:"I muri parlano", en:"The walls talk", img:"../../images/cover-pompei-muri.avif", pos:"50% 50%", alt:"Grandi lettere rosse dipinte su un vecchio muro di Pompei", credit:"Tyler Bell", url:"https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg",
  qEn:"Election posters, love messages and insults: what the people of Pompeii wrote on their walls." },
  words: [ { it:"il pane", en:"the bread" }, { it:"il fornaio", en:"the baker" }, { it:"la strada", en:"the street" }, { it:"la pietra", en:"the stone" } ]
  },
muri: {
  meta: { id:"muri", n:2, it:"I muri parlano", en:"The walls talk", key:"lingualecta:pompei:muri:v1",
    hero:"coverMuri", nextId:"anfiteatro" },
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
  next: { it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", img:"../../images/78061279c3a5.avif", pos:"50% 50%", alt:"L'esterno di un anfiteatro di pietra, con archi e scale", credit:"Marco Ober", url:"https://commons.wikimedia.org/wiki/File:Amphitheatre_of_Pompeii,_Exterior,_Sunset.jpg",
    qEn:"The oldest stone amphitheatre we know, twenty thousand fans, and a riot that closed the arena." },
  words: [ { it:"il muro", en:"the wall" }, { it:"la scritta", en:"the writing" }, { it:"votare", en:"to vote" }, { it:"il messaggio", en:"the message" } ]
},
anfiteatro: {
  meta: { id:"anfiteatro", n:3, it:"Gladiatori all'anfiteatro", en:"Gladiators at the amphitheatre", key:"lingualecta:pompei:anfiteatro:v1",
    hero:"amphi", nextId:"vesuvio" },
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
      min:0, max:40000, step:1000, start:5000, truth:20000, near:3000, unit:"persone", pre:"circa ", aria:"Quante persone?",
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
  next: { it:"Il giorno del Vesuvio", en:"The day of Vesuvius", img:"../../images/bb00af548d4a.avif", pos:"50% 50%", alt:"Le rovine del foro di Pompei con il Vesuvio dietro", credit:"Commonists", url:"https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg",
    qEn:"A cloud shaped like a pine tree, a seventeen-year-old who writes it all down, and his uncle who sails towards the volcano." },
  words: [ { it:"il gladiatore", en:"the gladiator" }, { it:"l'anfiteatro", en:"the amphitheatre" }, { it:"combattere", en:"to fight" }, { it:"la rissa", en:"the riot" } ]
},
vesuvio: {
  meta: { id:"vesuvio", n:4, it:"Il giorno del Vesuvio", en:"The day of Vesuvius", key:"lingualecta:pompei:vesuvio:v1",
    hero:"vesuvius", nextId:"calchi" },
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
  next: { it:"Le forme nella cenere", en:"The shapes in the ash", img:"../../images/cover-pompei-calchi.avif", pos:"50% 50%", alt:"Il calco di gesso di una persona seduta, con le mani davanti al viso", credit:"Jebulon", url:"https://commons.wikimedia.org/wiki/File:Cast_sitting_victim_Pompeii.jpg",
    qEn:"Holes in the hardened ash, an archaeologist with a bucket of plaster, and a gold bracelet that DNA reread in 2024." },
  words: [ { it:"il vulcano", en:"the volcano" }, { it:"la cenere", en:"the ash" }, { it:"la nuvola", en:"the cloud" }, { it:"scappare", en:"to run away" } ]
},
calchi: {
  meta: { id:"calchi", n:5, it:"Le forme nella cenere", en:"The shapes in the ash", key:"lingualecta:pompei:calchi:v1",
    hero:"coverCalchi", nextId:"scavi" },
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
  next: { it:"Pompei ritrovata", en:"Pompeii rediscovered", img:"../../images/pm-abbondanza.avif", pos:"50% 50%", alt:"Una lunga strada romana dritta, con pietre per attraversare e case in rovina", credit:"© Ad Meskens / Wikimedia Commons", url:"https://commons.wikimedia.org/wiki/File:Pompeii_Via_dell%27_Abbondanza_01.jpg",
    qEn:"A king looking for treasure, an inscription with the town's name, four million visitors and a painting that looks like pizza." },
  words: [ { it:"il gesso", en:"the plaster" }, { it:"il buco", en:"the hole" }, { it:"la forma", en:"the shape" }, { it:"l'archeologo", en:"the archaeologist" } ]
},
scavi: {
  meta: { id:"scavi", n:6, it:"Pompei ritrovata", en:"Pompeii rediscovered", key:"lingualecta:pompei:scavi:v1", last:true,
    hero:"via" },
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
  coverCalchi:{ src:"../../images/cover-pompei-calchi.avif", alt:"Il calco di gesso di una persona seduta, con le mani davanti al viso", pos:"50% 50%", cap:"Un calco di Pompei.", credit:"Jebulon", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Cast_sitting_victim_Pompeii.jpg" },
  coverMuri:{ src:"../../images/cover-pompei-muri.avif", alt:"Grandi lettere rosse dipinte su un vecchio muro di Pompei", pos:"50% 50%", cap:"Lettere rosse su un muro di Pompei.", credit:"Tyler Bell", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg" },
  forum:{ cover:"../../images/cover-pompei-mattina.avif", src:"../../images/15e5f99bb491.avif", alt:"The ruined forum of Pompeii, with broken columns, brick arches and the steps of a temple, and Mount Vesuvius rising behind under a clear sky", pos:"50% 50%", cap:"Il foro di Pompei e il Vesuvio.", credit:"Gary Todd", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Pompeii_Ruins_Forum_(City_Business_Center)_%26_Mt._Vesuvius_(48440863097).jpg" },
  breadfresco:{ src:"../../images/3d037c88ded2.avif", alt:"Roman wall painting: a man in a white toga behind a wooden stall piled with round loaves hands bread to two men and a boy", pos:"50% 50%", cap:"Un dipinto di Pompei: si vende il pane.", credit:"Marie-Lan Nguyen (photo, 2011)", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Sale_bread_MAN_Napoli_Inv9071_n01.jpg" },
  stones:{ src:"../../images/6714bfe97fd8.avif", alt:"A Pompeii street paved with big lava blocks, three raised stepping stones across it, deep wheel ruts between them and high kerbs on both sides", pos:"50% 50%", cap:"Le pietre per attraversare la strada.", credit:"Dvortygirl", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Wheel_ruts_Pompeii.JPG" },
  bakery:{ src:"../../images/d2b663eb0e18.avif", alt:"Ruins of a bakery in Pompeii: a brick oven with an arched mouth and several hourglass-shaped millstones of dark lava stone", pos:"50% 50%", cap:"Una panetteria di Pompei, con il forno e le macine.", credit:"Carole Raddato", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:The_Pistrinum_(bakery)_on_Vicolo_Storto_(Reg_VII,_Ins_2,_22)_belonging_to_N._Popidius_Priscus,_Pompeii_(14856682197).jpg" },
  thermo:{ src:"../../images/290e08a3ca1a.avif", alt:"An L-shaped marble counter with round holes for jars, and a painted shrine on the wall behind it", pos:"50% 50%", cap:"Il bancone di un thermopolium.", credit:"Carole Raddato", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Thermopolium_of_Vetutius_Placidus_opening_directly_onto_the_south_side_of_the_Via_dell%27Abbondanza,_Pompeii_(15042641332).jpg" },
  garum:{ src:"../../images/595cf969987c.avif", alt:"Mosaic of a white one-handled jar on a dark background, with a black Latin label on its body", pos:"50% 50%", cap:"Un vaso di garum, in un mosaico.", credit:"Claus Ableiter", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Garum_Mosaik_Pompeji.JPG" },
  graffiti:{ src:"../../images/a9393a364074.avif", alt:"Big red Latin letters painted across an old plastered wall", pos:"50% 50%", cap:"Scritte rosse su un muro.", credit:"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)", license:"CC BY-SA", url:"https://www.worldhistory.org/image/962/electoral-notices-pompeii/" },
  electoral:{ src:"../../images/101ef148b38b.avif", alt:"Big red painted letters across a long wall", pos:"50% 50%", cap:"Manifesti elettorali su un muro di Pompei.", credit:"Amadalvarez", license:"CC BY 3.0", url:"https://commons.wikimedia.org/wiki/File:Pompeia-ViaAbundancia-propagandaElectoral-5445.jpg" },
  notice:{ src:"../../images/pm-scritta.jpg", alt:"Big faded red Latin letters painted on a pale plaster wall in Pompeii, under a small modern roof", pos:"50% 60%", cap:"Grandi lettere rosse su un muro di Pompei.", credit:"Tyler Bell", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg" },
  redletters:{ src:"../../images/pm-admiror.avif", alt:"A drawing of handwriting scratched on a wall in Pompeii, with the Latin text in capitals below: Admiror te paries non cecidisse", pos:"50% 50%", cap:"«Muro, ti ammiro…»: la scritta vera, copiata dal muro.", credit:"Fer.filol", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:2487(Admiror_paries).jpg" },
  amphi:{ cover:"../../images/cover-pompei-anfiteatro.avif", src:"../../images/78061279c3a5.avif", alt:"The outside of an oval stone amphitheatre with arches and stairs", pos:"50% 50%", cap:"L'anfiteatro di Pompei.", credit:"Marco Ober", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Amphitheatre_of_Pompeii,_Exterior,_Sunset.jpg" },
  helmet:{ src:"../../images/7413684858fb.avif", alt:"A decorated bronze helmet with a wide brim and a face grille", pos:"50% 50%", cap:"Un elmo da gladiatore.", credit:"Carole Raddato", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Gladiator_helmet_found_in_Pompeii_and_richly_decorated_with_scenes_of_Greek_mythology,_Gladiators_%E2%80%93_Death_and_Triumph_at_the_Colosseum_exhibition,_Museum_und_Park_Kalkriese_(9618142634).jpg" },
  riot:{ src:"../../images/bf24049cec07.avif", alt:"A Roman wall painting of an amphitheatre with small figures fighting inside and around it", pos:"50% 50%", cap:"Un dipinto della rissa all'anfiteatro.", credit:"Chappsnet", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Fresco_depicting_the_riot_between_Pompeiians_and_Nucerians_in_the_Pompeii_amphitheater_in_59_CE.jpg" },
  vesuvius:{ cover:"../../images/cover-pompei-vesuvio.avif", src:"../../images/bb00af548d4a.avif", alt:"The ruins of the forum of Pompeii with Mount Vesuvius behind", pos:"50% 50%", cap:"Il foro di Pompei e il Vesuvio.", credit:"Commonists", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg" },
  crater:{ src:"../../images/272b42ce61d4.avif", alt:"The huge round crater of Vesuvius seen from above", pos:"50% 50%", cap:"Il cratere del Vesuvio, oggi.", credit:"Pastorius", license:"CC BY 2.5", url:"https://commons.wikimedia.org/wiki/File:Vesuvius_from_plane.jpg" },
  pliny:{ src:"../../images/90b1b2eb8130.avif", alt:"A stone relief of a Roman writer seated at a desk, with a Latin inscription", pos:"50% 50%", cap:"Plinio il Giovane, su un rilievo.", credit:"JoJan", license:"CC BY 3.0", url:"https://commons.wikimedia.org/wiki/File:C_Plinio_Caecilio_Secundo_(Pliny_the_Younger)_-_Duomo_of_Como.jpg" },
  bryullov:{ src:"../../images/3d0d7a936424.avif", alt:"A huge dramatic painting of people fleeing as buildings fall", pos:"50% 50%", cap:"L'ultimo giorno di Pompei, di Karl Brjullov (1833).", credit:"Karl Brjullov", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Karl_Briullov,_The_Last_Day_of_Pompeii_(1827%E2%80%931833)_(cropped).jpg" },
  casts:{ src:"../../images/pompei-calchi-giardino.avif", alt:"White plaster figures of people lying on the ground", pos:"50% 50%", cap:"I calchi di gesso.", credit:"Sparrow (麻雀)", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Pompeii_casts_08.jpg" },
  bracelet:{ src:"../../images/b717fbaf5b69.avif", alt:"A gold bracelet shaped like a coiled snake, with letters inside", pos:"50% 50%", cap:"Il bracciale d'oro a forma di serpente.", credit:"Gary Todd", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Pompeii_Ruins_Gold_Bracelet_from_Pompeii_(48442962776).jpg" },
  fiorelli:{ src:"../../images/pompei-fiorelli.avif", alt:"An old engraving of Giuseppe Fiorelli, a man in a dark coat", pos:"50% 50%", cap:"Giuseppe Fiorelli.", credit:"Rivista italiana di numismatica, 1896", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Giuseppe_Fiorelli_(portrait)_Rivista_italiana_di_numismatica_1896_(page_120_crop).jpg" },
  excav:{ src:"../../images/pm-sain.jpg", alt:"A painting of young women carrying baskets of earth on their heads at the excavations of Pompeii, with Vesuvius behind", pos:"50% 50%", cap:"Gli scavi di Pompei, dipinti da Édouard Sain nel 1865.", credit:"Édouard Sain", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Excavations_at_Pompeii_(1865),_by_%C3%89douard_Alexandre_Sain.jpg" },
  via:{ cover:"../../images/cover-pompei-scavi.avif", src:"../../images/pm-abbondanza.avif", alt:"A long straight Roman street in Pompeii with big stepping stones across it and ruined houses on both sides", pos:"50% 60%", cap:"Via dell'Abbondanza.", credit:"© Ad Meskens / Wikimedia Commons", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Pompeii_Via_dell%27_Abbondanza_01.jpg" },
  crossroads:{ src:"../../images/pm-scavi1892.jpg", alt:"An old brown photo of a house in Pompeii with four tall columns; behind it a man stands on the earth that has not been dug away yet", pos:"50% 50%", cap:"Una casa trovata negli scavi del 1892. Guarda quanta terra, dietro!", credit:"Alinari / Rijksmuseum", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Pompei_Casa_scoperta_nei_nuovi_scavi_del_1892_(titel_op_object)_Photographicum_Serie_A,_Coll._VI,_Vol_II_(serietitel_op_object),_RP-F-F20178.jpg" },
  basilica:{ src:"../../images/pm-basilica.avif", alt:"The ruins of the Basilica of Pompeii: a high stage with columns, stumps of brick columns in front and two visitors", pos:"50% 50%", cap:"La basilica di Pompei.", credit:"Alago", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Pompeii_Basilica.jpg" },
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
  const dark = Math.min(1, h/10), night = h>=11 && h<18, dawn = h>=18, col = Math.min(1, .25 + h/1.4), ash = Math.min(1, h/20), surge = h>=18, INK = dark>.4;
  const mix = (a,b,t) => `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(",")})`;
  const top = night ? "#14121c" : dawn ? "#5b4a52" : mix([95,160,208],[44,40,50],dark), low = night ? "#3a2830" : dawn ? "#c98d6a" : mix([250,232,200],[128,92,78],dark);
  const puff = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, P = ["#6d635c","#8a7f76","#a89c90","#c4b8aa"];
  /* a house: x, y of the roof edge, width; every other one loses its roof after 7 hours */
  const house = (x,y,w,c,k) => { const gone = h>=7 && k%2===0, H = 214-y;
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${H}" fill="${c}"/><rect x="${x+w*.68}" y="${y}" width="${w*.32}" height="${H}" fill="#000" opacity=".14"/>
      ${gone ? `<path d="M${x-1} ${y+1} l${w*.25} 7 l${w*.2} -4 l${w*.25} 8 l${w*.32} -9 v-3 h${-w-1}z" fill="#3b2a22"/><path d="M${x+3} ${y-2} l${w*.4} 12 M${x+w-3} ${y-3} l${-w*.4} 13" stroke="#6b4527" stroke-width="2.4"/>`
             : `<path d="M${x-3} ${y+1} L${x+w*.5} ${y-w*.3} L${x+w+3} ${y+1}Z" fill="#c25a38"/><path d="M${x+w*.5} ${y-w*.3} L${x+w+3} ${y+1} H${x+w*.5}Z" fill="#8c3a1d" opacity=".6"/>`}
      <path d="M${x+w*.36} 214 v-13 q${w*.12} -6 ${w*.24} 0 v13z" fill="#4a2c1e"/><rect x="${x+w*.12}" y="${y+7}" width="4" height="6" fill="${night&&!gone?"#ffc04a":"#4a2c1e"}"/><rect x="${x+w*.74}" y="${y+7}" width="4" height="6" fill="${night&&k%3===1?"#ffc04a":"#4a2c1e"}"/></g>`; };
  return `<defs><linearGradient id="erS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient>
      <linearGradient id="erM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a7668"/><stop offset=".5" stop-color="#665448"/><stop offset="1" stop-color="#43362f"/></linearGradient>
      <linearGradient id="erC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3a698"/><stop offset=".5" stop-color="#80756c"/><stop offset="1" stop-color="#5c534d"/></linearGradient>
      <radialGradient id="erG"><stop offset="0" stop-color="#ffd36a"/><stop offset=".5" stop-color="#f0702a" stop-opacity=".7"/><stop offset="1" stop-color="#f0702a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="240" fill="url(#erS)"/>
    ${h<3?`<circle cx="340" cy="44" r="30" fill="#fff3c4" opacity="${.35*(1-dark)}"/><circle cx="340" cy="44" r="17" fill="#fff3c4" opacity="${1-dark}"/>`:""}
    <path d="M200 176 Q270 150 330 162 Q370 152 400 158 V206 H200Z" fill="${INK?"#4a4048":"#a9b89a"}" opacity=".7"/>
    <g class="eru-col" style="transform:scaleY(${col});transform-origin:130px 100px;transition:transform .8s ease">
      <path d="M121 102 Q124 74 116 52 Q130 40 146 52 Q138 74 141 102Z" fill="url(#erC)"/>
      ${[[60,34,17,0],[202,34,18,0],[82,24,20,1],[180,22,21,0],[106,18,22,1],[156,16,23,1],[130,14,22,2],[94,42,16,2],[122,38,18,3],[148,42,17,2],[172,42,15,1],[74,38,12,2],[131,60,11,2],[124,74,8,3],[137,82,8,1]].map(([x,y,r,c])=>puff(x,y,r,P[c])).join("")}
      <g fill="#fff" opacity=".14">${[[78,16,9],[102,9,10],[126,5,10],[118,30,8],[90,34,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></g>
    <circle cx="130" cy="102" r="${night?46:28}" fill="url(#erG)" class="eru-glow"/>
    <path d="M-10 208 Q50 190 84 142 Q104 112 112 102 Q130 108 148 102 Q158 114 180 144 Q214 190 280 208Z" fill="url(#erM)"/>
    <path d="M112 102 Q130 108 148 102 Q142 98 130 98 Q118 98 112 102Z" fill="#ffb23f"/>
    <g stroke="#2f2520" stroke-width="2" opacity=".35" fill="none"><path d="M118 108 Q112 140 90 178 M130 108 Q132 148 122 190 M142 108 Q156 144 186 184 M136 108 Q146 150 154 194"/></g>
    <g stroke="#ff8a3a" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="${INK?.9:.5}"><path d="M124 104 Q120 118 112 130 M138 104 Q144 120 153 131"/></g>
    <path d="M-10 208 Q40 194 66 168 Q90 186 130 192 Q190 186 208 172 Q236 198 280 208Z" fill="${INK?"#3f4436":"#6f8a52"}"/>
    ${h>=1?`<g class="eru-ash">${Array.from({length:60},(_,k)=>`<circle cx="${(k*61)%400}" cy="${8+(k*23)%80}" r="${1.1+(k%4)*.55}" fill="${k%3?"#d9d0c4":"#8f857b"}" style="animation-delay:${(k%12)*0.18}s;animation-duration:${1.6+(k%5)*0.3}s"/>`).join("")}</g>`:""}
    <rect x="0" y="206" width="400" height="34" fill="${INK?"#6f655c":"#c9b48c"}"/>
    ${house(206,186,26,"#eed3a4",1)}${house(234,176,30,"#e3a87c",0)}
    <g><rect x="268" y="206" width="56" height="8" fill="#e9dcc4"/>${[272,283,294,305,316].map(x=>`<rect x="${x}" y="178" width="5" height="29" fill="#fbf3e0"/><rect x="${x+3}" y="178" width="2" height="29" fill="#cbb995"/>`).join("")}<rect x="266" y="172" width="60" height="6" fill="#e9dcc4"/><path d="M264 172 L296 156 L328 172Z" fill="#fbf3e0"/><path d="M274 169 L296 159 L318 169Z" fill="#c25a38"/></g>
    ${house(330,180,28,"#f3dfb8",3)}${house(360,172,34,"#d98f68",2)}
    <path d="M0 ${214-ash*44} Q60 ${206-ash*46} 130 ${213-ash*44} T270 ${212-ash*46} T400 ${210-ash*44} V240 H0Z" fill="#b3a99d" style="transition:all .8s ease"/><path d="M0 ${220-ash*40} Q90 ${213-ash*38} 200 ${221-ash*40} T400 ${218-ash*40} V240 H0Z" fill="#978d82" style="transition:all .8s ease"/>
    ${surge?`<g class="eru-surge"><path d="M112 122 Q150 176 230 186 T400 192 V240 H40 Q92 190 112 122Z" fill="#9c9186"/>${Array.from({length:20},(_,k)=>{ const t=k/19, x=116+t*290, y=124+62*Math.pow(t,.45)+((k*7)%5)*2, r=13+t*12+(k%3)*3; return puff(x,y+6,r,P[1+k%2])+puff(x-r*.25,y+2,r*.66,P[2+(k%3===0?1:0)]); }).join("")}<path d="M60 216 Q160 204 400 214 V240 H40Z" fill="#8a7f76" opacity=".8"/></g>`:""}
    <rect x="10" y="10" width="122" height="46" rx="10" fill="#fffaf0" opacity=".92"/>
    <text x="20" y="31" font-size="20" font-weight="800" fill="#2b2620">${eruClock(h)}</text>
    <text x="20" y="48" font-size="11.5" font-weight="600" fill="#4a4038">${h<12?"24 ottobre? · 79":"il giorno dopo"}</text>`;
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
  arena: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: l'anfiteatro di Pompei visto dall'alto, un grande ovale pieno di persone; al centro due gladiatori combattono sulla sabbia."><defs><linearGradient id="arS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c98a"/><stop offset="1" stop-color="#7fa262"/></linearGradient><linearGradient id="arW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c794"/><stop offset="1" stop-color="#a9743f"/></linearGradient><radialGradient id="arA" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fbecc4"/><stop offset="1" stop-color="#dcb877"/></radialGradient></defs><rect width="400" height="230" fill="url(#arS)"/><g transform="translate(22 46) scale(1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(376 44) scale(1.1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(18 216) scale(1.1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(384 214) scale(1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(48 30) scale(0.7)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(352 28) scale(0.7)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><ellipse cx="200" cy="128" rx="186" ry="100" fill="#6b4526" opacity=".45"/><ellipse cx="200" cy="120" rx="184" ry="100" fill="#a9743f"/><g fill="#5f3c20"><path d="M376.3 131.1 v-9 q3.500 -5 7 0 v9z"/><path d="M374.3 141.2 v-9 q3.500 -5 7 0 v9z"/><path d="M370.4 151.1 v-9 q3.500 -5 7 0 v9z"/><path d="M364.5 160.8 v-9 q3.500 -5 7 0 v9z"/><path d="M356.9 170 v-9 q3.500 -5 7 0 v9z"/><path d="M347.5 178.8 v-9 q3.500 -5 7 0 v9z"/><path d="M336.4 187 v-9 q3.500 -5 7 0 v9z"/><path d="M323.8 194.6 v-9 q3.500 -5 7 0 v9z"/><path d="M309.8 201.4 v-9 q3.500 -5 7 0 v9z"/><path d="M294.5 207.4 v-9 q3.500 -5 7 0 v9z"/><path d="M278.2 212.4 v-9 q3.500 -5 7 0 v9z"/><path d="M261 216.6 v-9 q3.500 -5 7 0 v9z"/><path d="M243.1 219.7 v-9 q3.500 -5 7 0 v9z"/><path d="M224.7 221.8 v-9 q3.500 -5 7 0 v9z"/><path d="M205.9 222.9 v-9 q3.500 -5 7 0 v9z"/><path d="M187.1 222.9 v-9 q3.500 -5 7 0 v9z"/><path d="M168.3 221.8 v-9 q3.500 -5 7 0 v9z"/><path d="M149.9 219.7 v-9 q3.500 -5 7 0 v9z"/><path d="M132 216.6 v-9 q3.500 -5 7 0 v9z"/><path d="M114.8 212.4 v-9 q3.500 -5 7 0 v9z"/><path d="M98.5 207.4 v-9 q3.500 -5 7 0 v9z"/><path d="M83.2 201.4 v-9 q3.500 -5 7 0 v9z"/><path d="M69.2 194.6 v-9 q3.500 -5 7 0 v9z"/><path d="M56.6 187 v-9 q3.500 -5 7 0 v9z"/><path d="M45.5 178.8 v-9 q3.500 -5 7 0 v9z"/><path d="M36.1 170 v-9 q3.500 -5 7 0 v9z"/><path d="M28.5 160.8 v-9 q3.500 -5 7 0 v9z"/><path d="M22.6 151.1 v-9 q3.500 -5 7 0 v9z"/><path d="M18.7 141.2 v-9 q3.500 -5 7 0 v9z"/><path d="M16.7 131.1 v-9 q3.500 -5 7 0 v9z"/></g><ellipse cx="200" cy="112" rx="180" ry="95" fill="url(#arW)"/><ellipse cx="200" cy="112" rx="172" ry="90" fill="#d9b27a"/><ellipse cx="200" cy="112" rx="158" ry="81" fill="#c99c62"/><ellipse cx="200" cy="112" rx="144" ry="72" fill="#d9b27a"/><ellipse cx="200" cy="112" rx="130" ry="63.5" fill="#c99c62"/><ellipse cx="200" cy="112" rx="117" ry="55" fill="#d9b27a"/><g stroke="#a87a48" stroke-width="3" opacity=".7"><path d="M300.5 123.8 L368.2 135.4"/><path d="M273.7 144.5 L323.3 176.2"/><path d="M227.1 156.4 L245.3 199.9"/><path d="M173.3 156.5 L155.3 199.9"/><path d="M126.6 144.6 L77.2 176.5"/><path d="M99.6 124 L32 135.7"/><path d="M99.5 100.2 L31.8 88.6"/><path d="M126.3 79.5 L76.7 47.8"/><path d="M172.9 67.6 L154.7 24.1"/><path d="M226.7 67.5 L244.7 24.1"/><path d="M273.4 79.4 L322.8 47.5"/><path d="M300.4 100 L368 88.3"/></g><path d="M363.2 116.9 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="366" cy="110.3" r="1.900" fill="#a8704a"/><path d="M362.8 121 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="365.6" cy="114.4" r="1.900" fill="#a8704a"/><path d="M361.7 126.8 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="364.5" cy="120.2" r="1.900" fill="#e0ac84"/><path d="M359.7 133.6 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="362.5" cy="127" r="1.900" fill="#c98d62"/><path d="M357 139.7 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="359.8" cy="133.1" r="1.900" fill="#e0ac84"/><path d="M353.6 145.6 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="356.4" cy="139" r="1.900" fill="#4a2e1c"/><path d="M349.5 150.9 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="352.3" cy="144.3" r="1.900" fill="#e0ac84"/><path d="M344.6 154.7 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="347.4" cy="148.1" r="1.900" fill="#c98d62"/><path d="M339 161 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="341.8" cy="154.4" r="1.900" fill="#a8704a"/><path d="M332.8 165.7 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="335.6" cy="159.1" r="1.900" fill="#e0ac84"/><path d="M326 169.6 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="328.8" cy="163" r="1.900" fill="#e0ac84"/><path d="M318.5 174.4 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="321.3" cy="167.8" r="1.900" fill="#a8704a"/><path d="M310.5 179.1 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="313.3" cy="172.5" r="1.900" fill="#4a2e1c"/><path d="M302 183.4 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="304.8" cy="176.8" r="1.900" fill="#4a2e1c"/><path d="M292.9 186.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="295.7" cy="179.7" r="1.900" fill="#a8704a"/><path d="M283.5 190.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="286.3" cy="183.7" r="1.900" fill="#4a2e1c"/><path d="M273.6 191.4 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="276.4" cy="184.8" r="1.900" fill="#e0ac84"/><path d="M263.3 195.3 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="266.1" cy="188.7" r="1.900" fill="#a8704a"/><path d="M252.8 196.3 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="255.6" cy="189.7" r="1.900" fill="#a8704a"/><path d="M242 198.1 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="244.8" cy="191.5" r="1.900" fill="#c98d62"/><path d="M231 200 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="233.8" cy="193.4" r="1.900" fill="#e0ac84"/><path d="M219.8 200.5 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="222.6" cy="193.9" r="1.900" fill="#e0ac84"/><path d="M208.5 202 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="211.3" cy="195.4" r="1.900" fill="#c98d62"/><path d="M185.9 202.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="188.7" cy="195.7" r="1.900" fill="#a8704a"/><path d="M174.6 201.2 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="177.4" cy="194.6" r="1.900" fill="#c98d62"/><path d="M163.4 201 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="166.2" cy="194.4" r="1.900" fill="#e0ac84"/><path d="M152.4 198.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="155.2" cy="191.5" r="1.900" fill="#4a2e1c"/><path d="M141.6 196.8 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="144.4" cy="190.2" r="1.900" fill="#a8704a"/><path d="M120.8 193.1 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="123.6" cy="186.5" r="1.900" fill="#a8704a"/><path d="M111 189.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="113.8" cy="182.7" r="1.900" fill="#c98d62"/><path d="M101.5 185.7 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="104.3" cy="179.1" r="1.900" fill="#a8704a"/><path d="M92.4 181.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="95.2" cy="175.3" r="1.900" fill="#a8704a"/><path d="M83.9 178.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="86.7" cy="172.3" r="1.900" fill="#e0ac84"/><path d="M75.9 175.3 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="78.7" cy="168.7" r="1.900" fill="#a8704a"/><path d="M55.4 160.1 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="58.2" cy="153.5" r="1.900" fill="#c98d62"/><path d="M49.8 156.2 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="52.6" cy="149.6" r="1.900" fill="#a8704a"/><path d="M44.9 149.9 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="47.7" cy="143.3" r="1.900" fill="#a8704a"/><path d="M37.4 140 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="40.2" cy="133.4" r="1.900" fill="#e0ac84"/><path d="M34.7 133.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="37.5" cy="126.5" r="1.900" fill="#4a2e1c"/><path d="M32.7 128.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="35.5" cy="121.6" r="1.900" fill="#4a2e1c"/><path d="M31.6 122.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="34.4" cy="116.2" r="1.900" fill="#c98d62"/><path d="M31.2 115.7 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="34" cy="109.1" r="1.900" fill="#a8704a"/><path d="M31.6 110.4 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="34.4" cy="103.8" r="1.900" fill="#4a2e1c"/><path d="M32.7 103.7 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="35.5" cy="97.1" r="1.900" fill="#4a2e1c"/><path d="M34.7 98.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="37.5" cy="91.9" r="1.900" fill="#e0ac84"/><path d="M37.4 93.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="40.2" cy="86.5" r="1.900" fill="#4a2e1c"/><path d="M40.8 87.9 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="43.6" cy="81.3" r="1.900" fill="#4a2e1c"/><path d="M44.9 82 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="47.7" cy="75.4" r="1.900" fill="#4a2e1c"/><path d="M49.8 75.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="52.6" cy="69.3" r="1.900" fill="#a8704a"/><path d="M55.4 71.9 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="58.2" cy="65.3" r="1.900" fill="#4a2e1c"/><path d="M61.6 65.6 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="64.4" cy="59" r="1.900" fill="#e0ac84"/><path d="M68.4 61.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="71.2" cy="54.5" r="1.900" fill="#c98d62"/><path d="M75.9 56.6 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="78.7" cy="50" r="1.900" fill="#4a2e1c"/><path d="M83.9 53.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="86.7" cy="46.5" r="1.900" fill="#c98d62"/><path d="M92.4 49 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="95.2" cy="42.4" r="1.900" fill="#4a2e1c"/><path d="M101.5 46.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="104.3" cy="39.8" r="1.900" fill="#a8704a"/><path d="M110.9 42.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="113.7" cy="35.7" r="1.900" fill="#a8704a"/><path d="M120.8 39.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="123.6" cy="33.2" r="1.900" fill="#a8704a"/><path d="M131 36.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="133.8" cy="30.2" r="1.900" fill="#c98d62"/><path d="M141.6 34.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="144.4" cy="27.6" r="1.900" fill="#e0ac84"/><path d="M152.4 32.7 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="155.2" cy="26.1" r="1.900" fill="#a8704a"/><path d="M163.4 32.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="166.2" cy="25.8" r="1.900" fill="#a8704a"/><path d="M174.6 31.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="177.4" cy="25.1" r="1.900" fill="#a8704a"/><path d="M185.8 29.3 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="188.6" cy="22.7" r="1.900" fill="#a8704a"/><path d="M197.2 29.7 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="200" cy="23.1" r="1.900" fill="#e0ac84"/><path d="M208.5 30.6 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="211.3" cy="24" r="1.900" fill="#a8704a"/><path d="M219.8 30.1 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="222.6" cy="23.5" r="1.900" fill="#a8704a"/><path d="M231 31.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="233.8" cy="24.5" r="1.900" fill="#c98d62"/><path d="M242 33.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="244.8" cy="26.5" r="1.900" fill="#e0ac84"/><path d="M252.8 34.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="255.6" cy="28.2" r="1.900" fill="#e0ac84"/><path d="M263.3 37.6 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="266.1" cy="31" r="1.900" fill="#4a2e1c"/><path d="M273.5 40.5 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="276.3" cy="33.9" r="1.900" fill="#4a2e1c"/><path d="M283.4 43.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="286.2" cy="36.9" r="1.900" fill="#a8704a"/><path d="M292.9 45.5 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="295.7" cy="38.9" r="1.900" fill="#e0ac84"/><path d="M301.9 48.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="304.7" cy="41.9" r="1.900" fill="#c98d62"/><path d="M318.5 58.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="321.3" cy="51.6" r="1.900" fill="#e0ac84"/><path d="M326 62 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="328.8" cy="55.4" r="1.900" fill="#c98d62"/><path d="M332.8 65.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="335.6" cy="59.2" r="1.900" fill="#e0ac84"/><path d="M339 71.5 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="341.8" cy="64.9" r="1.900" fill="#4a2e1c"/><path d="M344.6 75.5 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="347.4" cy="68.9" r="1.900" fill="#4a2e1c"/><path d="M349.4 81.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="352.2" cy="74.8" r="1.900" fill="#e0ac84"/><path d="M353.6 87.5 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="356.4" cy="80.9" r="1.900" fill="#4a2e1c"/><path d="M357 93.6 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="359.8" cy="87" r="1.900" fill="#4a2e1c"/><path d="M359.7 98.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="362.5" cy="92.2" r="1.900" fill="#4a2e1c"/><path d="M362.8 110.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="365.6" cy="103.5" r="1.900" fill="#4a2e1c"/><path d="M349.1 117.7 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="351.9" cy="111.1" r="1.900" fill="#4a2e1c"/><path d="M348.3 124.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="351.1" cy="118.2" r="1.900" fill="#4a2e1c"/><path d="M346.6 129.8 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="349.4" cy="123.2" r="1.900" fill="#e0ac84"/><path d="M344 136.3 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="346.8" cy="129.7" r="1.900" fill="#e0ac84"/><path d="M340.5 141.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="343.3" cy="135.3" r="1.900" fill="#4a2e1c"/><path d="M336.1 147.6 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="338.9" cy="141" r="1.900" fill="#e0ac84"/><path d="M330.9 152 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="333.7" cy="145.4" r="1.900" fill="#a8704a"/><path d="M324.9 156.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="327.7" cy="150.2" r="1.900" fill="#a8704a"/><path d="M318.2 162.4 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="321" cy="155.8" r="1.900" fill="#c98d62"/><path d="M302.5 172.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="305.3" cy="165.6" r="1.900" fill="#4a2e1c"/><path d="M264 184.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="266.8" cy="178.2" r="1.900" fill="#c98d62"/><path d="M242.1 189.2 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="244.9" cy="182.6" r="1.900" fill="#e0ac84"/><path d="M230.7 191.8 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="233.5" cy="185.2" r="1.900" fill="#a8704a"/><path d="M219.1 193.2 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="221.9" cy="186.6" r="1.900" fill="#c98d62"/><path d="M207.4 192.1 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="210.2" cy="185.5" r="1.900" fill="#4a2e1c"/><path d="M195.6 192.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="198.4" cy="186.3" r="1.900" fill="#4a2e1c"/><path d="M183.8 193 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="186.6" cy="186.4" r="1.900" fill="#4a2e1c"/><path d="M160.6 191.1 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="163.4" cy="184.5" r="1.900" fill="#c98d62"/><path d="M149.3 189.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="152.1" cy="182.9" r="1.900" fill="#4a2e1c"/><path d="M138.2 187.2 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="141" cy="180.6" r="1.900" fill="#a8704a"/><path d="M127.6 184.8 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="130.4" cy="178.2" r="1.900" fill="#a8704a"/><path d="M117.3 182 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="120.1" cy="175.4" r="1.900" fill="#a8704a"/><path d="M107.5 177.8 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="110.3" cy="171.2" r="1.900" fill="#e0ac84"/><path d="M98.3 174.5 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="101.1" cy="167.9" r="1.900" fill="#e0ac84"/><path d="M89.6 171.3 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="92.4" cy="164.7" r="1.900" fill="#a8704a"/><path d="M81.6 165.5 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="84.4" cy="158.9" r="1.900" fill="#a8704a"/><path d="M74.3 162.2 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="77.1" cy="155.6" r="1.900" fill="#a8704a"/><path d="M67.8 155.6 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="70.6" cy="149" r="1.900" fill="#c98d62"/><path d="M62 152.2 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="64.8" cy="145.6" r="1.900" fill="#a8704a"/><path d="M57 145.5 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="59.8" cy="138.9" r="1.900" fill="#4a2e1c"/><path d="M52.9 140.7 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="55.7" cy="134.1" r="1.900" fill="#c98d62"/><path d="M49.6 135.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="52.4" cy="128.5" r="1.900" fill="#e0ac84"/><path d="M47.2 128.5 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="50" cy="121.9" r="1.900" fill="#c98d62"/><path d="M45.8 123.5 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="48.6" cy="116.9" r="1.900" fill="#4a2e1c"/><path d="M45.2 117.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="48" cy="110.8" r="1.900" fill="#a8704a"/><path d="M45.6 111.7 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="48.4" cy="105.1" r="1.900" fill="#c98d62"/><path d="M46.8 104.2 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="49.6" cy="97.6" r="1.900" fill="#c98d62"/><path d="M49 98.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="51.8" cy="92.1" r="1.900" fill="#e0ac84"/><path d="M52.1 94.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="54.9" cy="87.5" r="1.900" fill="#c98d62"/><path d="M56 87.4 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="58.8" cy="80.8" r="1.900" fill="#c98d62"/><path d="M60.8 82.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="63.6" cy="75.5" r="1.900" fill="#e0ac84"/><path d="M66.4 77.6 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="69.2" cy="71" r="1.900" fill="#c98d62"/><path d="M72.8 72 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="75.6" cy="65.4" r="1.900" fill="#4a2e1c"/><path d="M79.9 67.2 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="82.7" cy="60.6" r="1.900" fill="#c98d62"/><path d="M87.7 61.9 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="90.5" cy="55.3" r="1.900" fill="#4a2e1c"/><path d="M96.2 57.6 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="99" cy="51" r="1.900" fill="#4a2e1c"/><path d="M105.3 54.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="108.1" cy="47.5" r="1.900" fill="#e0ac84"/><path d="M115 52.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="117.8" cy="45.5" r="1.900" fill="#c98d62"/><path d="M125.2 48.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="128" cy="41.9" r="1.900" fill="#c98d62"/><path d="M135.8 44.8 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="138.6" cy="38.2" r="1.900" fill="#a8704a"/><path d="M146.7 43.3 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="149.5" cy="36.7" r="1.900" fill="#a8704a"/><path d="M158 42.1 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="160.8" cy="35.5" r="1.900" fill="#4a2e1c"/><path d="M169.5 40.3 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="172.3" cy="33.7" r="1.900" fill="#c98d62"/><path d="M181.1 39.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="183.9" cy="32.7" r="1.900" fill="#4a2e1c"/><path d="M192.9 38.2 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="195.7" cy="31.6" r="1.900" fill="#e0ac84"/><path d="M204.7 39 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="207.5" cy="32.4" r="1.900" fill="#c98d62"/><path d="M216.4 39.4 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="219.2" cy="32.8" r="1.900" fill="#e0ac84"/><path d="M228.1 41.2 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="230.9" cy="34.6" r="1.900" fill="#e0ac84"/><path d="M239.5 42.6 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="242.3" cy="36" r="1.900" fill="#a8704a"/><path d="M250.7 43.5 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="253.5" cy="36.9" r="1.900" fill="#a8704a"/><path d="M261.5 45.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="264.3" cy="38.6" r="1.900" fill="#4a2e1c"/><path d="M272 48.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="274.8" cy="41.7" r="1.900" fill="#e0ac84"/><path d="M282 51.7 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="284.8" cy="45.1" r="1.900" fill="#e0ac84"/><path d="M291.6 55.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="294.4" cy="49.2" r="1.900" fill="#a8704a"/><path d="M308.8 64 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="311.6" cy="57.4" r="1.900" fill="#4a2e1c"/><path d="M316.5 68.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="319.3" cy="61.8" r="1.900" fill="#e0ac84"/><path d="M323.4 74 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="326.2" cy="67.4" r="1.900" fill="#e0ac84"/><path d="M329.6 78.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="332.4" cy="71.5" r="1.900" fill="#a8704a"/><path d="M335 84.5 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="337.8" cy="77.9" r="1.900" fill="#c98d62"/><path d="M339.6 89.3 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="342.4" cy="82.7" r="1.900" fill="#c98d62"/><path d="M343.3 95.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="346.1" cy="89.1" r="1.900" fill="#c98d62"/><path d="M346.1 99.8 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="348.9" cy="93.2" r="1.900" fill="#e0ac84"/><path d="M348 105.5 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="350.8" cy="98.9" r="1.900" fill="#c98d62"/><path d="M349 111.5 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="351.8" cy="104.9" r="1.900" fill="#a8704a"/><path d="M335 119.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="337.8" cy="113.2" r="1.900" fill="#4a2e1c"/><path d="M333.7 125.6 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="336.5" cy="119" r="1.900" fill="#a8704a"/><path d="M331.3 132.4 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="334.1" cy="125.8" r="1.900" fill="#c98d62"/><path d="M327.8 137.2 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="330.6" cy="130.6" r="1.900" fill="#4a2e1c"/><path d="M323.3 143.2 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="326.1" cy="136.6" r="1.900" fill="#4a2e1c"/><path d="M317.7 149.1 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="320.5" cy="142.5" r="1.900" fill="#4a2e1c"/><path d="M311.2 154.9 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="314" cy="148.3" r="1.900" fill="#a8704a"/><path d="M295.5 164.4 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="298.3" cy="157.8" r="1.900" fill="#4a2e1c"/><path d="M286.4 167.5 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="289.2" cy="160.9" r="1.900" fill="#c98d62"/><path d="M276.6 170.7 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="279.4" cy="164.1" r="1.900" fill="#4a2e1c"/><path d="M266.2 175.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="269" cy="168.7" r="1.900" fill="#4a2e1c"/><path d="M255.2 178.1 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="258" cy="171.5" r="1.900" fill="#4a2e1c"/><path d="M243.7 181 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="246.5" cy="174.4" r="1.900" fill="#4a2e1c"/><path d="M231.9 181.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="234.7" cy="175.3" r="1.900" fill="#4a2e1c"/><path d="M219.8 183.1 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="222.6" cy="176.5" r="1.900" fill="#c98d62"/><path d="M195.1 183.8 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="197.9" cy="177.2" r="1.900" fill="#c98d62"/><path d="M182.8 182.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="185.6" cy="176.3" r="1.900" fill="#4a2e1c"/><path d="M170.5 182.8 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="173.3" cy="176.2" r="1.900" fill="#e0ac84"/><path d="M158.5 182.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="161.3" cy="175.5" r="1.900" fill="#e0ac84"/><path d="M146.8 179.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="149.6" cy="172.5" r="1.900" fill="#e0ac84"/><path d="M135.5 177.4 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="138.3" cy="170.8" r="1.900" fill="#4a2e1c"/><path d="M124.6 174.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="127.4" cy="167.9" r="1.900" fill="#c98d62"/><path d="M114.4 171.1 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="117.2" cy="164.5" r="1.900" fill="#a8704a"/><path d="M104.9 166.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="107.7" cy="159.7" r="1.900" fill="#a8704a"/><path d="M96 161.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="98.8" cy="155.3" r="1.900" fill="#4a2e1c"/><path d="M88 157.4 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="90.8" cy="150.8" r="1.900" fill="#e0ac84"/><path d="M80.9 152.6 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="83.7" cy="146" r="1.900" fill="#a8704a"/><path d="M74.7 146.7 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="77.5" cy="140.1" r="1.900" fill="#a8704a"/><path d="M69.5 140.9 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="72.3" cy="134.3" r="1.900" fill="#a8704a"/><path d="M65.3 136.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="68.1" cy="130.2" r="1.900" fill="#4a2e1c"/><path d="M62.2 129.4 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="65" cy="122.8" r="1.900" fill="#c98d62"/><path d="M60.2 123.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="63" cy="116.7" r="1.900" fill="#c98d62"/><path d="M59.3 118.4 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="62.1" cy="111.8" r="1.900" fill="#c98d62"/><path d="M59.4 111.6 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="62.2" cy="105" r="1.900" fill="#4a2e1c"/><path d="M60.7 106.8 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="63.5" cy="100.2" r="1.900" fill="#a8704a"/><path d="M63.1 98.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="65.9" cy="92.3" r="1.900" fill="#e0ac84"/><path d="M66.6 93.8 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="69.4" cy="87.2" r="1.900" fill="#4a2e1c"/><path d="M71.1 88.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="73.9" cy="81.7" r="1.900" fill="#e0ac84"/><path d="M76.7 83.8 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="79.5" cy="77.2" r="1.900" fill="#c98d62"/><path d="M83.2 77.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="86" cy="70.5" r="1.900" fill="#c98d62"/><path d="M90.6 72.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="93.4" cy="65.7" r="1.900" fill="#4a2e1c"/><path d="M98.9 67.3 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="101.7" cy="60.7" r="1.900" fill="#c98d62"/><path d="M108 63.6 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="110.8" cy="57" r="1.900" fill="#c98d62"/><path d="M117.8 60.6 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="120.6" cy="54" r="1.900" fill="#a8704a"/><path d="M128.2 57.1 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="131" cy="50.5" r="1.900" fill="#c98d62"/><path d="M139.2 53.9 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="142" cy="47.3" r="1.900" fill="#c98d62"/><path d="M150.7 52 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="153.5" cy="45.4" r="1.900" fill="#e0ac84"/><path d="M162.5 49.7 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="165.3" cy="43.1" r="1.900" fill="#a8704a"/><path d="M174.6 48 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="177.4" cy="41.4" r="1.900" fill="#e0ac84"/><path d="M186.9 49 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="189.7" cy="42.4" r="1.900" fill="#c98d62"/><path d="M199.3 48.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="202.1" cy="41.9" r="1.900" fill="#4a2e1c"/><path d="M211.6 48.1 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="214.4" cy="41.5" r="1.900" fill="#c98d62"/><path d="M223.9 49 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="226.7" cy="42.4" r="1.900" fill="#e0ac84"/><path d="M235.9 50.7 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="238.7" cy="44.1" r="1.900" fill="#a8704a"/><path d="M247.6 51.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="250.4" cy="45.3" r="1.900" fill="#a8704a"/><path d="M280 61 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="282.8" cy="54.4" r="1.900" fill="#e0ac84"/><path d="M289.5 64.6 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="292.3" cy="58" r="1.900" fill="#4a2e1c"/><path d="M298.4 70.5 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="301.2" cy="63.9" r="1.900" fill="#4a2e1c"/><path d="M306.4 74 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="309.2" cy="67.4" r="1.900" fill="#e0ac84"/><path d="M313.5 78.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="316.3" cy="71.8" r="1.900" fill="#c98d62"/><path d="M319.7 84.1 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="322.5" cy="77.5" r="1.900" fill="#a8704a"/><path d="M324.9 90.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="327.7" cy="84.3" r="1.900" fill="#a8704a"/><path d="M329.1 95.9 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="331.9" cy="89.3" r="1.900" fill="#a8704a"/><path d="M332.2 101.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="335" cy="94.9" r="1.900" fill="#c98d62"/><path d="M334.2 106.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="337" cy="100.3" r="1.900" fill="#c98d62"/><path d="M335.1 113.7 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="337.9" cy="107.1" r="1.900" fill="#c98d62"/><path d="M320.7 120.5 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="323.5" cy="113.9" r="1.900" fill="#4a2e1c"/><path d="M318.8 128.4 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="321.6" cy="121.8" r="1.900" fill="#e0ac84"/><path d="M315.6 133.6 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="318.4" cy="127" r="1.900" fill="#c98d62"/><path d="M310.9 139 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="313.7" cy="132.4" r="1.900" fill="#a8704a"/><path d="M305.1 145.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="307.9" cy="138.7" r="1.900" fill="#e0ac84"/><path d="M297.9 151.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="300.7" cy="144.9" r="1.900" fill="#4a2e1c"/><path d="M289.7 155.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="292.5" cy="149.2" r="1.900" fill="#c98d62"/><path d="M280.4 159.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="283.2" cy="152.9" r="1.900" fill="#a8704a"/><path d="M270.1 163.7 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="272.9" cy="157.1" r="1.900" fill="#e0ac84"/><path d="M259.1 166.8 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="261.9" cy="160.2" r="1.900" fill="#e0ac84"/><path d="M247.3 169.7 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="250.1" cy="163.1" r="1.900" fill="#e0ac84"/><path d="M235 171.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="237.8" cy="165.2" r="1.900" fill="#a8704a"/><path d="M222.2 174.7 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="225" cy="168.1" r="1.900" fill="#a8704a"/><path d="M209.1 174.4 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="211.9" cy="167.8" r="1.900" fill="#c98d62"/><path d="M182.8 175.2 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="185.6" cy="168.6" r="1.900" fill="#c98d62"/><path d="M169.8 174.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="172.6" cy="168.3" r="1.900" fill="#4a2e1c"/><path d="M157.1 172.1 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="159.9" cy="165.5" r="1.900" fill="#e0ac84"/><path d="M144.8 170 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="147.6" cy="163.4" r="1.900" fill="#c98d62"/><path d="M133.2 167.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="136" cy="161.2" r="1.900" fill="#e0ac84"/><path d="M122.3 163.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="125.1" cy="156.7" r="1.900" fill="#c98d62"/><path d="M112.2 159.9 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="115" cy="153.3" r="1.900" fill="#4a2e1c"/><path d="M103.1 155.4 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="105.9" cy="148.8" r="1.900" fill="#a8704a"/><path d="M95 149.2 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="97.8" cy="142.6" r="1.900" fill="#c98d62"/><path d="M82.5 138.5 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="85.3" cy="131.9" r="1.900" fill="#4a2e1c"/><path d="M78.1 131.9 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="80.9" cy="125.3" r="1.900" fill="#a8704a"/><path d="M75.1 126.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="77.9" cy="120.1" r="1.900" fill="#a8704a"/><path d="M73.5 119.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="76.3" cy="112.6" r="1.900" fill="#c98d62"/><path d="M73.3 113.8 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="76.1" cy="107.2" r="1.900" fill="#a8704a"/><path d="M74.5 106.8 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="77.3" cy="100.2" r="1.900" fill="#e0ac84"/><path d="M77 101.7 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="79.8" cy="95.1" r="1.900" fill="#c98d62"/><path d="M81 94.9 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="83.8" cy="88.3" r="1.900" fill="#a8704a"/><path d="M86.2 89.5 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="89" cy="82.9" r="1.900" fill="#e0ac84"/><path d="M92.7 83.1 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="95.5" cy="76.5" r="1.900" fill="#a8704a"/><path d="M100.4 78.1 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="103.2" cy="71.5" r="1.900" fill="#4a2e1c"/><path d="M109.2 74.9 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="112" cy="68.3" r="1.900" fill="#e0ac84"/><path d="M119 69.4 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="121.8" cy="62.8" r="1.900" fill="#c98d62"/><path d="M129.7 65.4 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="132.5" cy="58.8" r="1.900" fill="#4a2e1c"/><path d="M141.1 63.2 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="143.9" cy="56.6" r="1.900" fill="#4a2e1c"/><path d="M165.8 58.4 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="168.6" cy="51.8" r="1.900" fill="#e0ac84"/><path d="M178.7 56.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="181.5" cy="49.8" r="1.900" fill="#e0ac84"/><path d="M191.8 56 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="194.6" cy="49.4" r="1.900" fill="#a8704a"/><path d="M205 55.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="207.8" cy="49.3" r="1.900" fill="#4a2e1c"/><path d="M231 58.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="233.8" cy="52.2" r="1.900" fill="#e0ac84"/><path d="M243.5 59.9 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="246.3" cy="53.3" r="1.900" fill="#a8704a"/><path d="M255.5 62.9 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="258.3" cy="56.3" r="1.900" fill="#4a2e1c"/><path d="M266.8 66.1 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="269.6" cy="59.5" r="1.900" fill="#4a2e1c"/><path d="M277.3 71.4 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="280.1" cy="64.8" r="1.900" fill="#c98d62"/><path d="M286.9 74.4 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="289.7" cy="67.8" r="1.900" fill="#c98d62"/><path d="M295.5 80.5 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="298.3" cy="73.9" r="1.900" fill="#a8704a"/><path d="M303 85.2 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="305.8" cy="78.6" r="1.900" fill="#e0ac84"/><path d="M309.2 89.7 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="312" cy="83.1" r="1.900" fill="#e0ac84"/><path d="M314.3 96.8 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="317.1" cy="90.2" r="1.900" fill="#a8704a"/><path d="M317.9 103.3 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="320.7" cy="96.7" r="1.900" fill="#a8704a"/><path d="M321.2 114 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="324" cy="107.4" r="1.900" fill="#e0ac84"/><path d="M307.4 122.6 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="310.2" cy="116" r="1.900" fill="#e0ac84"/><path d="M304.7 129.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="307.5" cy="123.2" r="1.900" fill="#e0ac84"/><path d="M300.2 134.2 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="303" cy="127.6" r="1.900" fill="#a8704a"/><path d="M293.9 140.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="296.7" cy="134.3" r="1.900" fill="#c98d62"/><path d="M286 146.9 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="288.8" cy="140.3" r="1.900" fill="#a8704a"/><path d="M276.5 151.6 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="279.3" cy="145" r="1.900" fill="#e0ac84"/><path d="M265.7 157.4 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="268.5" cy="150.8" r="1.900" fill="#a8704a"/><path d="M253.7 160.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="256.5" cy="154.2" r="1.900" fill="#a8704a"/><path d="M240.8 164 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="243.6" cy="157.4" r="1.900" fill="#4a2e1c"/><path d="M227.1 166.1 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="229.9" cy="159.5" r="1.900" fill="#a8704a"/><path d="M212.9 166.8 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="215.7" cy="160.2" r="1.900" fill="#c98d62"/><path d="M198.4 166.9 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="201.2" cy="160.3" r="1.900" fill="#e0ac84"/><path d="M169.6 166.6 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="172.4" cy="160" r="1.900" fill="#c98d62"/><path d="M155.8 163.6 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="158.6" cy="157" r="1.900" fill="#e0ac84"/><path d="M142.8 160.3 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="145.6" cy="153.7" r="1.900" fill="#c98d62"/><path d="M130.6 157.8 q0 -5 2.800 -5 t2.800 5z" fill="#f6ead2"/><circle cx="133.4" cy="151.2" r="1.900" fill="#4a2e1c"/><path d="M119.6 152.4 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="122.4" cy="145.8" r="1.900" fill="#4a2e1c"/><path d="M109.9 146.9 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="112.7" cy="140.3" r="1.900" fill="#a8704a"/><path d="M101.7 141.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="104.5" cy="135.1" r="1.900" fill="#c98d62"/><path d="M95.1 135.7 q0 -5 2.800 -5 t2.800 5z" fill="#8f6f9c"/><circle cx="97.9" cy="129.1" r="1.900" fill="#a8704a"/><path d="M90.3 130.2 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="93.1" cy="123.6" r="1.900" fill="#e0ac84"/><path d="M87.3 123.7 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="90.1" cy="117.1" r="1.900" fill="#4a2e1c"/><path d="M86.2 116.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="89" cy="109.7" r="1.900" fill="#c98d62"/><path d="M87 110.3 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="89.8" cy="103.7" r="1.900" fill="#c98d62"/><path d="M89.7 102.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="92.5" cy="95.9" r="1.900" fill="#c98d62"/><path d="M94.2 97.8 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="97" cy="91.2" r="1.900" fill="#4a2e1c"/><path d="M100.5 90.4 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="103.3" cy="83.8" r="1.900" fill="#a8704a"/><path d="M108.4 85.5 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="111.2" cy="78.9" r="1.900" fill="#a8704a"/><path d="M117.9 79.4 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="120.7" cy="72.8" r="1.900" fill="#4a2e1c"/><path d="M128.7 75.5 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="131.5" cy="68.9" r="1.900" fill="#e0ac84"/><path d="M140.6 70.9 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="143.4" cy="64.3" r="1.900" fill="#a8704a"/><path d="M153.6 69 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="156.4" cy="62.4" r="1.900" fill="#a8704a"/><path d="M167.3 65.4 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="170.1" cy="58.8" r="1.900" fill="#4a2e1c"/><path d="M181.5 65.2 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="184.3" cy="58.6" r="1.900" fill="#e0ac84"/><path d="M196 65.1 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="198.8" cy="58.5" r="1.900" fill="#4a2e1c"/><path d="M210.5 64.7 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="213.3" cy="58.1" r="1.900" fill="#4a2e1c"/><path d="M224.7 65.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="227.5" cy="58.7" r="1.900" fill="#c98d62"/><path d="M238.5 68.5 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="241.3" cy="61.9" r="1.900" fill="#a8704a"/><path d="M263.8 73.8 q0 -5 2.800 -5 t2.800 5z" fill="#e0a63a"/><circle cx="266.6" cy="67.2" r="1.900" fill="#a8704a"/><path d="M274.8 78.6 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="277.6" cy="72" r="1.900" fill="#e0ac84"/><path d="M284.5 84.5 q0 -5 2.800 -5 t2.800 5z" fill="#fff"/><circle cx="287.3" cy="77.9" r="1.900" fill="#c98d62"/><path d="M292.7 89.9 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="295.5" cy="83.3" r="1.900" fill="#e0ac84"/><path d="M299.3 95.3 q0 -5 2.800 -5 t2.800 5z" fill="#7a9a6a"/><circle cx="302.1" cy="88.7" r="1.900" fill="#a8704a"/><path d="M304.1 103 q0 -5 2.800 -5 t2.800 5z" fill="#b8603c"/><circle cx="306.9" cy="96.4" r="1.900" fill="#c98d62"/><path d="M307.1 108.3 q0 -5 2.800 -5 t2.800 5z" fill="#5d86a8"/><circle cx="309.9" cy="101.7" r="1.900" fill="#e0ac84"/><path d="M308.2 116.3 q0 -5 2.800 -5 t2.800 5z" fill="#d1553c"/><circle cx="311" cy="109.7" r="1.900" fill="#a8704a"/><ellipse cx="200" cy="114" rx="104" ry="46" fill="#8f3f2a"/><ellipse cx="200" cy="112" rx="104" ry="46" fill="#c4614a"/><ellipse cx="200" cy="116" rx="98" ry="42" fill="url(#arA)"/><g stroke="#c9a062" stroke-width="1.200" fill="none" opacity=".6"><path d="M130 108 q14 5 30 1 M240 146 q16 4 32 -3 M150 142 q12 4 24 0 M250 100 q10 3 20 0"/></g><g transform="translate(172 130) scale(1.05 1.05)"><ellipse cx="2" cy="0" rx="14" ry="3" fill="#2b1a10" opacity="0.18"/><path d="M-6 -1 L-3 -16 L1 -16 L-1 -1Z M3 -16 L7 -16 L13 -2 L9 -1Z" fill="#c08a60"/><path d="M-6 -1 l1 -7 h3.500 l-.5 7z M9 -1 l-1.500 -6 l3.500 -1 l2 6z" fill="#b8892f"/><path d="M-5 -24 H8 L10 -13 H-5Z" fill="#c4302a"/><path d="M-5 -37 H7 L8 -23 H-5Z" fill="#c98d62"/><path d="M-5 -24 H8 v-3 H-5z" fill="#e0b64a"/><path d="M5 -35 L17 -32 L25 -40" stroke="#c98d62" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 -39 L36 -49" stroke="#eef3f6" stroke-width="2.600"/><path d="M-4 -44 Q-4 -51 2 -51 Q8 -51 8 -44 V-38 H-4Z" fill="#c99a3c"/><path d="M1 -44 h7 v3 h-7z" fill="#4a3210"/><path d="M-6 -48 Q0 -60 9 -53 Q3 -54 1 -50Z" fill="#c4302a"/><ellipse cx="13" cy="-24" rx="6" ry="9" fill="#8c3a1d" stroke="#e0b64a" stroke-width="1.600"/><circle cx="13" cy="-24" r="2.200" fill="#e0b64a"/></g><g transform="translate(236 130) scale(-1.05 1.05)"><ellipse cx="2" cy="0" rx="14" ry="3" fill="#2b1a10" opacity="0.18"/><path d="M-6 -1 L-3 -16 L1 -16 L-1 -1Z M3 -16 L7 -16 L13 -2 L9 -1Z" fill="#c08a60"/><path d="M-6 -1 l1 -7 h3.500 l-.5 7z M9 -1 l-1.500 -6 l3.500 -1 l2 6z" fill="#b8892f"/><path d="M-5 -24 H8 L10 -13 H-5Z" fill="#2f6f8a"/><path d="M-5 -37 H7 L8 -23 H-5Z" fill="#c98d62"/><path d="M-5 -24 H8 v-3 H-5z" fill="#e0b64a"/><path d="M5 -35 L17 -32 L25 -40" stroke="#c98d62" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 -39 L36 -49" stroke="#eef3f6" stroke-width="2.600"/><path d="M-4 -44 Q-4 -51 2 -51 Q8 -51 8 -44 V-38 H-4Z" fill="#c99a3c"/><path d="M1 -44 h7 v3 h-7z" fill="#4a3210"/><path d="M-6 -48 Q0 -60 9 -53 Q3 -54 1 -50Z" fill="#c4302a"/><path d="M8 -33 h10 v19 q-5 5 -10 0z" fill="#2f5f7a" stroke="#e0b64a" stroke-width="1.600"/><circle cx="13" cy="-24" r="2.200" fill="#e0b64a"/></g></svg><div class="cap">L'anfiteatro di Pompei, pieno di gente.</div></div>`,
  eruzione: ()=>eruHTML()
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"mattina": {"words": [["il pane", "the bread"], ["il fornaio", "the baker"], ["la strada", "the street"], ["la pietra", "the stone"], ["il forno", "the oven"], ["attraversare", "to cross"], ["il bancone", "the counter"], ["la salsa", "the sauce"]], "sents": [{"it": "Il fornaio cuoce il pane.", "en": "The baker bakes the bread.", "gap": "cuoce", "opts": ["cuoce", "legge", "vota"]}, {"it": "I carri passano tra le pietre.", "en": "The carts pass between the stones.", "gap": "passano", "opts": ["passano", "dormono", "cantano"]}], "order": [{"it": "Le strade sono fatte di pietre.", "en": "The streets are made of stones.", "trap": "è"}, {"it": "Molti romani mangiano per strada.", "en": "Many Romans eat in the street.", "trap": "mangia"}], "gram": [{"a": "", "b": "fornaio accende il forno.", "ok": "Il", "choices": ["Il", "La"], "en": "The baker lights the oven.", "why": "Fornaio is masculine: il."}, {"a": "Nella strada ci sono tre", "b": ".", "ok": "pietre", "choices": ["pietra", "pietre"], "en": "In the street there are three stones.", "why": "Many: pietra → pietre."}]}, "muri": {"words": [["il muro", "the wall"], ["la scritta", "the writing"], ["votare", "to vote"], ["il messaggio", "the message"], ["il nome", "the name"], ["le elezioni", "the elections"], ["il nemico", "the enemy"], ["rosso", "red"]], "sents": [{"it": "Sui muri ci sono tante scritte.", "en": "On the walls there's lots of writing.", "gap": "scritte", "opts": ["scritte", "pietre", "navi"]}, {"it": "Prima del voto i muri si riempiono di nomi.", "en": "Before the vote the walls fill with names.", "gap": "nomi", "opts": ["nomi", "pani", "fiumi"]}], "order": [{"it": "Tutti votano per Vatia.", "en": "Everyone votes for Vatia.", "trap": "vota"}, {"it": "Le scritte sono rosse.", "en": "The inscriptions are red."}], "gram": [{"a": "", "b": "scritte rosse sono manifesti.", "ok": "Le", "choices": ["La", "Le"], "en": "The red inscriptions are posters.", "why": "Many, feminine: le."}, {"a": "Sui", "b": "ci sono messaggi d'amore.", "ok": "muri", "choices": ["muro", "muri"], "en": "On the walls there are love messages.", "why": "Many: muro → muri."}]}, "anfiteatro": {"words": [["il gladiatore", "the gladiator"], ["l'anfiteatro", "the amphitheatre"], ["combattere", "to fight"], ["la rissa", "the riot"], ["il pubblico", "the crowd"], ["la spada", "the sword"], ["il tifoso", "the fan"], ["il terremoto", "the earthquake"]], "sents": [{"it": "I gladiatori combattono nell'arena.", "en": "The gladiators fight in the arena.", "gap": "combattono", "opts": ["combattono", "cucinano", "scrivono"]}, {"it": "Nel 62 c'è un forte terremoto.", "en": "In 62 there's a strong earthquake.", "gap": "terremoto", "opts": ["terremoto", "mercato", "biglietto"]}], "order": [{"it": "Il pubblico guarda i gladiatori.", "en": "The crowd watches the gladiators.", "trap": "guardano"}, {"it": "Roma punisce Pompei per dieci anni.", "en": "Rome punishes Pompeii for ten years."}], "gram": [{"a": "", "b": "gladiatori sono famosi.", "ok": "I", "choices": ["I", "Le"], "en": "The gladiators are famous.", "why": "Many, masculine: i."}, {"a": "L'anfiteatro è vecchio di più di cento", "b": ".", "ok": "anni", "choices": ["anno", "anni"], "en": "The amphitheatre is more than a hundred years old.", "why": "Many: anno → anni."}]}, "vesuvio": {"words": [["il vulcano", "the volcano"], ["la cenere", "the ash"], ["la nuvola", "the cloud"], ["scappare", "to run away"], ["la nave", "the ship"], ["lo zio", "the uncle"], ["la lettera", "the letter"], ["il tetto", "the roof"]], "sents": [{"it": "Per ore cade la cenere.", "en": "For hours the ash falls.", "gap": "cenere", "opts": ["cenere", "farina", "pioggia"]}, {"it": "Molte persone scappano.", "en": "Many people run away.", "gap": "scappano", "opts": ["scappano", "votano", "cuociono"]}], "order": [{"it": "La montagna esplode a mezzogiorno.", "en": "The mountain explodes at midday."}, {"it": "Plinio scrive due lettere.", "en": "Pliny writes two letters.", "trap": "scrivono"}], "gram": [{"a": "", "b": "nuvola è alta come un pino.", "ok": "La", "choices": ["Il", "La"], "en": "The cloud is as tall as a pine tree.", "why": "Nuvola is feminine: la."}, {"a": "Lo zio parte con le", "b": ".", "ok": "navi", "choices": ["nave", "navi"], "en": "The uncle sets off with the ships.", "why": "Many: nave → navi."}]}, "calchi": {"words": [["il gesso", "the plaster"], ["il buco", "the hole"], ["la forma", "the shape"], ["l'archeologo", "the archaeologist"], ["versare", "to pour"], ["l'osso", "the bone"], ["il bracciale", "the bracelet"], ["duro", "hard"]], "sents": [{"it": "Fiorelli versa il gesso nei buchi.", "en": "Fiorelli pours plaster into the holes.", "gap": "versa", "opts": ["versa", "vota", "canta"]}, {"it": "Il gesso diventa duro.", "en": "The plaster becomes hard.", "gap": "duro", "opts": ["duro", "rosso", "alto"]}], "order": [{"it": "Appaiono le forme delle persone.", "en": "The shapes of people appear.", "trap": "appare"}, {"it": "L'adulto ha un bracciale d'oro.", "en": "The adult has a gold bracelet."}], "gram": [{"a": "", "b": "calchi sono più di cento.", "ok": "I", "choices": ["I", "Le"], "en": "There are more than a hundred casts.", "why": "Many, masculine: i."}, {"a": "Nella cenere ci sono tanti", "b": ".", "ok": "buchi", "choices": ["buco", "buchi"], "en": "In the ash there are lots of holes.", "why": "Many: buco → buchi."}]}, "scavi": {"words": [["lo scavo", "the dig"], ["il re", "the king"], ["il biglietto", "the ticket"], ["il visitatore", "the visitor"], ["la statua", "the statue"], ["il tesoro", "the treasure"], ["la regione", "the region"], ["il piatto", "the plate"]], "sents": [{"it": "Il re cerca statue e tesori.", "en": "The king looks for statues and treasures.", "gap": "cerca", "opts": ["cerca", "beve", "dorme"]}, {"it": "Ogni anno arrivano milioni di visitatori.", "en": "Millions of visitors come every year.", "gap": "visitatori", "opts": ["visitatori", "gladiatori", "fornai"]}], "order": [{"it": "Gli scavi continuano ancora oggi.", "en": "The digs are still going on today.", "trap": "continua"}, {"it": "Sul piatto c'è un pane rotondo.", "en": "On the plate there's a round flatbread."}], "gram": [{"a": "", "b": "scavi cominciano nel 1748.", "ok": "Gli", "choices": ["Gli", "Le"], "en": "The digs begin in 1748.", "why": "Scavi starts with s + consonant: gli."}, {"a": "Fiorelli divide la città in nove", "b": ".", "ok": "regioni", "choices": ["regione", "regioni"], "en": "Fiorelli divides the town into nine regions.", "why": "Many: regione → regioni."}]}};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/cover-dna-modello.avif" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../crispr/", it:"CRISPR: le forbici del DNA", en:"CRISPR", img:"../../images/cover-crispr-forbici.avif" },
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
