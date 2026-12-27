/* ============================================================
   CONTENT — course "I segreti della pasta e della pizza", module 1 as 4 short lessons (A1–A2)
   Lessons: Marco Polo e la leggenda · I mangiamaccheroni · Perché tante forme? · La carbonara
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

const COURSE = {
  title: "I segreti della pasta",
  en: "Secrets of Italian pasta",
  chest: "pasta",
  lessons: [
    { id:"marcopolo", it:"Chi ha inventato la pasta?", en:"Who invented pasta?", min:6, ready:true },
    { id:"napoli", it:"I mangiamaccheroni", en:"The macaroni-eaters of Naples", min:6, ready:true },
    { id:"forme", it:"Perché tante forme?", en:"Why so many shapes?", min:6, ready:true },
    { id:"carbonara", it:"La carbonara", en:"Let's cook a carbonara", min:6, ready:true }
  ],
  key: "lingualecta:pasta:course",   /* where progress is saved: never change it */
  icon: "nest",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Cultura",
  done: { it:"Congratulazioni! Ora sai tutto sulla pasta: dalla leggenda alla carbonara.", en:"Congratulations! Now you know the story of pasta, from the legend to the carbonara." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Chef", say:"Chef!",
    it:"Giacca bianca, fazzoletto rosso e cappello da cuoco: pronto per la cucina!",
    en:"A white jacket, a red neckerchief and a chef's hat: ready for the kitchen!",
    aria:"La volpe con il look Chef: giacca bianca, fazzoletto rosso e cappello da cuoco" }
};

/* lesson intros, shown under the title */
const INTRO = {
  marcopolo: ["In questo corso scopri i segreti della pasta: chi l'ha inventata, perché ha tante forme e come si cucina. Oggi: la pasta arriva davvero dalla Cina?",
    "In this course you'll discover the secrets of pasta: who invented it, why it has so many shapes and how to cook it. Today: did pasta really come from China?"],
  napoli: ["Oggi andiamo a Napoli: perché i napoletani diventano i «mangiamaccheroni»?",
    "Today we go to Naples: why did the Neapolitans become the 'macaroni-eaters'?"],
  forme: ["Spaghetti, penne, farfalle… Oggi scopri perché la pasta ha tante forme.",
    "Spaghetti, penne, farfalle… Today you'll find out why pasta has so many shapes."],
  carbonara: ["Oggi andiamo a Roma e cuciniamo una carbonara, quella vera!",
    "Today we go to Rome and cook a carbonara, the real one!"]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M5 20 L19 4"/><path d="M4 16c3 0 5 2 5 5M7 12c3 1 4 3 5 6M11 9c2 1 3 3 3 5M15 6c1 1 2 3 2 4"/></svg>';

/* the grammar steps' own examples, in pasta words (the slot passes them to lessons/shared/ll-grammar.js as "own") */
const PG = {"g01.1":{"hl":["piatti","forme"],"pairs":[{"w":"-o → -i","m":"one → many","ex":"un piatto, due piatti","exEn":"one plate, two plates","hl":["piatti"]},{"w":"-a → -e","m":"one → many","ex":"una forma, tante forme","exEn":"one shape, lots of shapes","hl":["forme"]}],"choices":["forma","forme"],"rows":[{"a":"Ogni","b":"ha il suo nome.","ok":"forma","en":"Every shape has its own name."},{"a":"In Italia ci sono più di 300","b":"di pasta.","ok":"forme","en":"In Italy there are more than 300 pasta shapes."}],"order":{"head":"In Naples people ate lots of green leaves.","words":["A","Napoli","mangiavano","tante","foglie","verdi."],"trap":"foglia","hlw":"foglie"},"chat":[{"fox":{"it":"Quante forme di pasta ci sono in Italia?","en":"How many pasta shapes are there in Italy?"},"opts":[{"it":"Più di 300 forme.","en":"More than 300 shapes.","ok":true},{"it":"Più di 300 forma.","en":"(one forma, many forme)"},{"it":"Più di 300 formi.","en":"(-a becomes -e: forme)"}]},{"fox":{"it":"E tu, quanti piatti di pasta mangi in una settimana?","en":"And you, how many plates of pasta do you eat in a week?"},"opts":[{"it":"Tre piatto.","en":"(-o becomes -i: piatti)"},{"it":"Tre piatti.","en":"Three plates.","ok":true},{"it":"Tre piatte.","en":"(piatto is masculine: piatti)"}]}]},"g41.1":{"pairs":[{"w":"il","m":"the · masculine","ex":"il sugo","exEn":"the sauce","hl":["il"]},{"w":"la","m":"the · feminine","ex":"la pasta","exEn":"the pasta","hl":["la"]}],"rows":[{"a":"","b":"pasta è il simbolo dell'Italia.","ok":"la","en":"Pasta is the symbol of Italy."},{"a":"","b":"sugo è denso.","ok":"il","en":"The sauce is thick."}],"order":{"head":"The pasta and the sauce are ready.","words":["La","pasta","e","il","sugo","sono","pronti."],"trap":"lo","hlw":"il"},"chat":[{"fox":{"it":"Che cosa vedi nel piatto?","en":"What do you see on the plate?"},"opts":[{"it":"La pasta.","en":"The pasta.","ok":true},{"it":"Il pasta.","en":"(pasta is feminine: la)"},{"it":"Lo pasta.","en":"(la pasta)"}]},{"fox":{"it":"E sopra la pasta, tutto rosso?","en":"And on top of the pasta, all red?"},"opts":[{"it":"La sugo.","en":"(sugo is masculine: il)"},{"it":"Il sugo.","en":"The sauce.","ok":true},{"it":"Le sugo.","en":"(one: il sugo)"}]}]},"g41.2":{"hl":["i","le"],"pairs":[{"w":"i","m":"the · many, masculine","ex":"i maccheroni","exEn":"the macaroni","hl":["i"]},{"w":"le","m":"the · many, feminine","ex":"le forme","exEn":"the shapes","hl":["le"]}],"rows":[{"a":"","b":"napoletani mangiavano la pasta per strada.","ok":"i","en":"The people of Naples ate pasta in the street."},{"a":"","b":"farfalle sono come farfalle.","ok":"le","en":"Farfalle are like butterflies."}],"order":{"head":"The boys and the girls eat spaghetti.","words":["I","ragazzi","e","le","ragazze","mangiano","spaghetti."],"trap":"la","hlw":"le"},"chat":[{"fox":{"it":"Che cosa mangiavano i napoletani prima della pasta?","en":"What did the people of Naples eat before pasta?"},"opts":[{"it":"Le foglie verdi.","en":"Green leaves.","ok":true},{"it":"I foglie verdi.","en":"(foglia is feminine: le foglie)"},{"it":"La foglie verdi.","en":"(many: le)"}]},{"fox":{"it":"E dopo, a Napoli?","en":"And later, in Naples?"},"opts":[{"it":"Le maccheroni.","en":"(masculine: i maccheroni)"},{"it":"Il maccheroni.","en":"(many: i)"},{"it":"I maccheroni!","en":"Macaroni!","ok":true}]}]},"g02.2":{"pairs":[{"w":"sono","m":"are","ex":"Gli spaghetti sono lunghi.","exEn":"Spaghetti is long.","hl":["sono"]},{"w":"hanno","m":"have","ex":"I paccheri hanno un grande buco.","exEn":"Paccheri have a big hole.","hl":["hanno"]}]},"g42.1":{"pairs":[{"w":"due","m":"two","ex":"due mani","exEn":"two hands","hl":["due"]},{"w":"quattro","m":"four","ex":"quattro zampe","exEn":"four legs","hl":["quattro"]}],"rows":[{"a":"Il gatto ha","b":"zampe.","ok":"quattro","en":"The cat has four paws."},{"a":"Una persona ha","b":"mani.","ok":"due","en":"A person has two hands."}]},"g03.1":{"pairs":[{"w":"mangia","m":"eats · one","ex":"Il bambino mangia la pasta.","exEn":"The child eats pasta.","hl":["mangia"]},{"w":"mangiano","m":"eat · many","ex":"I bambini mangiano la pasta.","exEn":"The children eat pasta.","hl":["mangiano"]}],"order":{"head":"In Naples people eat pasta in the street.","words":["A","Napoli","mangiano","la","pasta","per","strada."],"trap":"mangia","hlw":"mangiano"}},"g42.4":{"chat":[{"fox":{"it":"Quanti anni hanno i noodles più antichi?","en":"How old are the oldest noodles?"},"opts":[{"it":"Circa quattromila anni.","en":"About four thousand years.","ok":true},{"it":"Circa quattromille anni.","en":"(mille → -mila: quattromila)"},{"it":"Circa quattro mille anni.","en":"(one word: quattromila)"}]},{"fox":{"it":"E quanti abitanti ha Roma, più o meno?","en":"And how many people live in Rome, more or less?"},"opts":[{"it":"Quasi tre milioni.","en":"Almost three million.","ok":true},{"it":"Quasi tre milione.","en":"(many: milioni)"},{"it":"Quasi tremila milioni.","en":"(far too many!)"}]}],"order":{"head":"In Italy there are more than three hundred shapes.","words":["In","Italia","ci","sono","più","di","trecento","forme."],"trap":"tremila","hlw":"trecento"}},"g42.7":{"rows":[{"a":"Marco Polo è tornato a Venezia","b":"1295.","ok":"nel","en":"Marco Polo came back to Venice in 1295."},{"a":"Natale è","b":"25 dicembre.","ok":"il","en":"Christmas is on 25 December."}]}};

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   ============================================================ */
const LESSONS = {
  /* lesson 1: Chi ha inventato la pasta? */
  marcopolo: {
  meta: { id:"marcopolo", n:1, it:"Chi ha inventato la pasta?", en:"Who invented pasta?", key:"lingualecta:pasta:marcopolo:v1",
  hero:"polotravel", found:"ciotola", kind:"object", loot:"ciotola", nextId:"napoli", spotPhoto:"polo", addSay:"Aggiunta alle tue scoperte!",
  endFox:{ it:"Ho trovato qualcosa di molto antico… Che cos'è?", en:"I found something very old… What is it?" },
  app:{ id:"pasta-pizza/ciotola:fact", kind:"fact", icon:"ciotola", lessonId:"pasta-pizza/marcopolo", title:"La ciotola di noodles",
    fact:"The oldest noodles ever found, about 4,000 years old, were in an upturned bowl at Lajia, in China.", topic:"Cultura", place:"Lajia, Cina", era:"4.000 anni fa", href:"/courses/pasta-pizza" } },
  warm: [
  { it:"la pasta", en:"pasta", c:["#e0a93a","#b47d1d","#8f6214"] },
  { it:"il viaggio", en:"the journey", c:["#3f7fa3","#1d4a6b","#163a55"] },
  { it:"il mercante", en:"the merchant", c:["#b5532e","#8c3a1d","#6e2d16"] },
  { it:"la leggenda", en:"the legend", c:["#7a5aa6","#563c7d","#432f61"] }
],
  spots: [
  { x:35, y:22, side:"r", it:"il cappello", en:"the cap" },
  { x:52, y:37, side:"l", it:"la barba", en:"the beard" },
  { x:63, y:64, side:"t", it:"il libro", en:"the book" }
],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Venezia, 1295" },
      { k:"fig", f:"venezia" },
      { k:"p", it:"Siamo a Venezia, nel 1295. Un mercante torna a casa dopo un viaggio lunghissimo.", en:"We're in Venice, in 1295. A merchant comes home after a very long journey." },
      { k:"p", it:"È partito nel 1271 ed è stato in Cina. Ventiquattro anni di viaggio!", en:"He left in 1271 and went as far as China. Twenty-four years of travelling!" }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Marco Polo" },
      { k:"spots" },
      { k:"p", it:"Si chiama Marco Polo. In questo mosaico ha un cappello rosso, la barba lunga e un libro.", en:"His name is Marco Polo. In this mosaic he has a red cap, a long beard and a book." },
      { k:"p", it:"Molte persone raccontano una storia: Marco Polo ha portato la pasta dalla Cina in Italia.", en:"Many people tell a story: Marco Polo brought pasta from China to Italy." }
  ]},
  /* question 1 · format 1 "Scegli la risposta" */
  { type:"quiz", q:"scegli", cta:"Continua", ask:"Secondo la storia, che cosa ha portato Marco Polo dalla Cina?", askEn:"According to the story, what did Marco Polo bring from China?",
    opts:[ { it:"La pizza", en:"Pizza" }, { it:"La pasta", en:"Pasta" }, { it:"Il caffè", en:"Coffee" } ], ok:1,
    good:"Giusto!", bad:"Quasi!", fact:"Così dice la storia. Ma è vera?", factEn:"That's what the story says. But is it true?" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una leggenda" },
      { k:"p", it:"Questa storia è una leggenda: non è vera!", en:"This story is a legend: it isn't true!" },
      { k:"p", it:"È nata nel 1929, in America, in una rivista dei produttori di pasta.", en:"It was born in 1929, in America, in a magazine of the pasta makers." },
      { k:"p", it:"Nella storia c'è un marinaio di Marco Polo. Il suo nome? Spaghetti!", en:"In the story there's one of Marco Polo's sailors. His name? Spaghetti!" },
      { k:"fox", it:"Lo sai? Era una storia per vendere più pasta in America!", en:"Did you know? It was a story to sell more pasta in America!" }
  ]},
  /* grammar slot: the app fills it with the learner's own grammar step (lessons/shared/ll-grammar.js); without grammar this time, the fallback question is asked */
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"La storia di Marco Polo e della pasta è una", after:".", en:"The story of Marco Polo and pasta is a …",
      opts:["ricetta","leggenda","città"], ok:1,
      good:"Giusto! È una leggenda.", bad:"No: è una leggenda!", say:"La storia di Marco Polo e della pasta è una leggenda.", sayEn:"The story of Marco Polo and pasta is a legend." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Prima di Marco Polo" },
      { k:"p", it:"In realtà, in Italia la pasta c'era già prima del suo viaggio.", en:"In fact, there was already pasta in Italy before his journey." },
      { k:"p", it:"Nel 1154 un geografo arabo, al-Idrisi, scrive di un paese in Sicilia: Trabia.", en:"In 1154 an Arab geographer, al-Idrisi, writes about a town in Sicily: Trabia." },
      { k:"p", it:"A Trabia fanno tanta pasta lunga e secca, e la mandano con le navi in altri paesi.", en:"In Trabia they make lots of long, dried pasta and send it by ship to other countries." },
      { k:"p", it:"E in Cina? Anche lì le persone mangiano i noodles da tanto tempo.", en:"And in China? People there have been eating noodles for a long time too." }
  ]},
  /* question 3 · format A "Indovina il numero" (the answer is a new fact) */
  { type:"quiz", q:"numero", cta:"Continua",
    ask:"Quanti anni hanno i noodles più antichi del mondo?", askEn:"How old are the oldest noodles in the world?",
    opts:["400","1.000","4.000"], unit:"anni", ok:2,
    good:"Giusto!", bad:"Di più!",
    fact:"Circa 4.000 anni! Nel 2005, in Cina, gli archeologi hanno trovato una ciotola di noodles sotto tre metri di terra.",
    factEn:"About 4,000 years! In 2005, in China, archaeologists found a bowl of noodles under three metres of earth." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Allora, chi l'ha inventata?" },
      { k:"ptl", items:[
        { w:"4.000 anni fa", it:"Noodles in Cina", en:"Noodles in China", ic:"bowl" },
        { w:"1154", it:"Pasta secca in Sicilia", en:"Dried pasta in Sicily", ic:"ship" },
        { w:"1295", it:"Marco Polo torna a Venezia", en:"Marco Polo comes back to Venice", ic:"polo" },
        { w:"1929", it:"Nasce la leggenda", en:"The legend is born", ic:"news", hot:true } ] },
      { k:"p", it:"Nessuno da solo! Tante persone, in tanti posti, hanno fatto la pasta.", en:"No one on their own! Many people, in many places, made pasta." }
  ]},
  /* question 4 · format 6 "Ascolta e scegli" (listening) */
  { type:"quiz", q:"ascolta", cta:"Continua",
    line:"La pasta non ha un solo inventore.", before:"La pasta non ha un solo", after:".", en:"Pasta doesn't have just one inventor.",
    opts:["inventore","ingrediente","ristorante"], ok:0,
    good:"Giusto! Hai sentito bene.", bad:"No: un solo inventore.", skipped:"Nessun problema! Era: un solo inventore." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"La pasta oggi" },
      { k:"photobare", f:"spaghetti" },
      { k:"p", it:"Oggi la pasta è il simbolo dell'Italia. Ma come è diventata così famosa?", en:"Today pasta is the symbol of Italy. But how did it become so famous?" },
      { k:"p", it:"Tutto comincia in una città del sud: Napoli.", en:"It all begins in a city in the south: Naples." }
  ]},
  { type:"end" }
],
  next: { it:"I mangiamaccheroni", en:"The macaroni-eaters of Naples", img:"../../images/35d2587b99c4.avif", pos:"50% 30%", alt:"Una vecchia cartolina: tre ragazzi di Napoli mangiano gli spaghetti con le mani", credit:"Anonimo · pubblico dominio", url:"https://commons.wikimedia.org/wiki/File:Napoli_-_Mangiamaccheroni_(Boys_eating_spaghetti).jpg",
  qEn:"In Naples people ate pasta in the street, with their hands. Even a king! Why?" },
  disc: {
  id:"pasta-pizza/ciotola:fact", it:"La ciotola di noodles", en:"The bowl of noodles",
  fact:"I noodles più antichi del mondo hanno circa 4.000 anni.", factEn:"The oldest noodles in the world are about 4,000 years old."
},
  words: [
  { it:"la pasta", en:"pasta" }, { it:"il viaggio", en:"the journey" }, { it:"il mercante", en:"the merchant" }, { it:"la leggenda", en:"the legend" }
]
  },
napoli: {
  meta: { id:"napoli", n:2, it:"I mangiamaccheroni", en:"The macaroni-eaters of Naples", key:"lingualecta:pasta:napoli:v1",
    hero:"factory", found:"torchio", kind:"object", loot:"torchio", addSay:"Aggiunto alle tue scoperte!", nextId:"forme", spotPhoto:"boys",
    endFox:{ it:"Guarda! Nello scrigno c'è una macchina…", en:"Look! There's a machine in the chest…" },
    app:{ id:"pasta-pizza/torchio:fact", kind:"fact", icon:"torchio", lessonId:"pasta-pizza/napoli", title:"Il torchio",
      fact:"In the 1600s the press made pasta quick and cheap in Naples: the city went from 'leaf-eaters' to 'macaroni-eaters'.", topic:"Cultura", place:"Napoli", era:"Seicento", href:"/courses/pasta-pizza" } },
  warm: [
    { it:"la foglia", en:"the leaf", c:["#6f9a3e","#4b7128","#3a581f"] },
    { it:"la macchina", en:"the machine", c:["#5b6f80","#3c4d5c","#2d3a46"] },
    { it:"la strada", en:"the street", c:["#c98a4b","#9c5d2a","#7a461f"] },
    { it:"le mani", en:"the hands", c:["#b5532e","#8c3a1d","#6e2d16"] }
  ],
  spots: [
    { x:56, y:30, side:"r", it:"gli spaghetti", en:"the spaghetti" },
    { x:20, y:57, side:"r", it:"il piatto", en:"the plate" },
    { x:45, y:90, side:"t", it:"i piedi", en:"the feet" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Napoli, Cinquecento" },
      { k:"fig", f:"napoli1500" },
      { k:"p", it:"Siamo a Napoli, nel Cinquecento. È una città grande, con tanta gente.", en:"We're in Naples, in the 1500s. It's a big city, with lots of people." },
      { k:"p", it:"I napoletani mangiano tanta verdura: soprattutto broccoli e foglie verdi.", en:"The people of Naples eat lots of vegetables: above all broccoli and green leaves." },
      { k:"p", it:"Per questo hanno un soprannome: i «mangiafoglia».", en:"That's why they have a nickname: the 'leaf-eaters'." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Nel Cinquecento i napoletani mangiano soprattutto pasta.", en:"In the 1500s the people of Naples mostly eat pasta.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Mangiano soprattutto verdura. Sono i «mangiafoglia».", factEn:"They mostly eat vegetables. They're the 'leaf-eaters'." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una macchina nuova" },
      { k:"fig", f:"torchio" },
      { k:"p", it:"Nel Seicento a Napoli arriva una macchina: il torchio.", en:"In the 1600s a machine arrives in Naples: the press." },
      { k:"p", it:"Con il torchio la pasta esce lunga e sottile, come tanti fili.", en:"With the press, the pasta comes out long and thin, like lots of threads." },
      { k:"p", it:"Fare la pasta è più facile e più veloce. E costa poco!", en:"Making pasta is easier and faster. And it costs little!" }
    ]},
    /* grammar slot; when this learner gets no grammar here, the matching question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
        pairs:[ ["la foglia","leaf"], ["la macchina","machine"], ["la strada","street"], ["le mani","hands"] ], order:[2,0,3,1],
        good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La pasta al sole" },
      { k:"photo", f:"factory" },
      { k:"p", it:"Per le strade di Napoli la pasta è appesa ad asciugare, al sole e al vento.", en:"In the streets of Naples the pasta hangs out to dry, in the sun and the wind." },
      { k:"p", it:"La pasta secca dura tanto tempo. È perfetta per una città grande e povera.", en:"Dried pasta lasts a long time. It's perfect for a big, poor city." }
    ]},
    /* question 3 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"La pasta", after:"dura tanto tempo.", en:"… pasta lasts a long time.",
      opts:["calda","secca","fresca"], ok:1,
      good:"Giusto! La pasta secca.", bad:"No: la pasta secca!", say:"La pasta secca dura tanto tempo.", sayEn:"Dried pasta lasts a long time." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"I mangiamaccheroni" },
      { k:"spots" },
      { k:"p", it:"Ora a Napoli tutti mangiano la pasta. I napoletani hanno un nuovo soprannome: i «mangiamaccheroni»!", en:"Now everyone in Naples eats pasta. The people of Naples have a new nickname: the 'macaroni-eaters'!" },
      { k:"p", it:"Mangiano la pasta per strada, con le mani. Alzano gli spaghetti e li fanno scendere in bocca.", en:"They eat pasta in the street, with their hands. They lift the spaghetti up and let it drop into their mouths." },
      { k:"p", it:"Per i turisti è uno spettacolo!", en:"For tourists it's quite a show!" }
    ]},
    /* question 4 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? A part of the body is talking.",
      clues:[ "Siamo dieci.", "Siamo sulle mani.", "A Napoli prendevamo la pasta, senza forchetta." ],
      cluesEn:[ "There are ten of us.", "We're on your hands.", "In Naples we picked up the pasta, without a fork." ],
      opts:["i piedi","le dita","le orecchie"], ok:1, tag:"Bravissimo!",
      solved:"Siamo le dita! A Napoli la gente mangiava la pasta con le dita.", solvedEn:"We're the fingers! In Naples people ate pasta with their fingers." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Anche il re!" },
      { k:"p", it:"Anche un re di Napoli mangiava i maccheroni con le dita, a teatro, davanti a tutti!", en:"Even a king of Naples ate macaroni with his fingers, at the theatre, in front of everyone!" },
      { k:"fox", it:"Lo sai? Oggi, per fortuna, usiamo la forchetta!", en:"Did you know? Today, luckily, we use a fork!" },
      { k:"p", it:"Da Napoli la pasta va in tutta l'Italia. E nascono tante forme diverse…", en:"From Naples, pasta goes all over Italy. And lots of different shapes are born…" }
    ]},
    { type:"end" }
  ],
  next: { it:"Perché tante forme?", en:"Why so many shapes?", img:"../../images/78b057793c90.avif", pos:"50% 50%", alt:"Tanti fusilli gialli, a spirale", credit:"Luigi Chiesa · CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Fusilli_pasta.jpg",
    qEn:"Little ears, butterflies, shells… why does Italy have more than 300 pasta shapes?" },
  disc: { it:"Il torchio", en:"The pasta press", fact:"Con il torchio la pasta diventa facile, veloce ed economica.", factEn:"With the press, pasta became easy, quick and cheap to make." },
  words: [ { it:"la foglia", en:"the leaf" }, { it:"la macchina", en:"the machine" }, { it:"la strada", en:"the street" }, { it:"le mani", en:"the hands" } ]
},

forme: {
  meta: { id:"forme", n:3, it:"Perché tante forme?", en:"Why so many shapes?", key:"lingualecta:pasta:forme:v1",
    hero:"fusilli", found:"farfalla", kind:"object", loot:"farfalla", addSay:"Aggiunta alle tue scoperte!", nextId:"carbonara", spotPhoto:"shapes",
    endFox:{ it:"Ho trovato una forma di pasta speciale… Quale?", en:"I found a special pasta shape… Which one?" },
    app:{ id:"pasta-pizza/farfalla:fact", kind:"fact", icon:"farfalla", lessonId:"pasta-pizza/forme", title:"La farfalla di pasta",
      fact:"Italy has more than 300 pasta shapes, and many have funny names: farfalle are 'butterflies', orecchiette 'little ears'.", topic:"Cultura", place:"Italia", era:"Oggi", href:"/courses/pasta-pizza" } },
  warm: [
    { it:"la forma", en:"the shape", c:["#e0a93a","#b47d1d","#8f6214"] },
    { it:"il sugo", en:"the sauce", c:["#c4452f","#9a3423","#7b2a1c"] },
    { it:"la farfalla", en:"the butterfly", c:["#7a5aa6","#563c7d","#432f61"] },
    { it:"l'orecchio", en:"the ear", c:["#d98a6b","#ad6146","#8a4b36"] }
  ],
  spots: [
    { x:22, y:20, side:"b", it:"la sfoglia", en:"the pasta sheet" },
    { x:22, y:42, side:"r", it:"i ravioli", en:"ravioli (filled pasta)" },
    { x:54, y:42, side:"t", it:"la pasta lunga", en:"long pasta" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"In Italia, oggi" },
      { k:"spots" },
      { k:"p", it:"In Italia ci sono più di 300 tipi di pasta!", en:"In Italy there are more than 300 kinds of pasta!" },
      { k:"p", it:"Lunga, corta, piccola, grande, liscia o rigata: ogni forma ha il suo nome.", en:"Long, short, small, big, smooth or ridged: every shape has its own name." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Nomi divertenti" },
      { k:"fig", f:"shapes" },
      { k:"p", it:"Molti nomi sono divertenti. Le orecchiette sono «piccole orecchie».", en:"Lots of names are funny. Orecchiette are 'little ears'." },
      { k:"p", it:"Le farfalle sono come farfalle, e le conchiglie sono come conchiglie del mare.", en:"Farfalle are like butterflies, and conchiglie are like seashells." }
    ]},
    /* question 1 · format I "Quale foto?" */
    { type:"quiz", q:"foto", cta:"Continua", ask:"Le orecchiette sono «piccole orecchie». Quale foto sono le orecchiette?", askEn:"Orecchiette are 'little ears'. Which photo shows orecchiette?",
      photos:["fusilli","orecchiette","paccheri"], ok:1,
      fact:"Sono le orecchiette: piccole e rotonde, con un buco al centro, come un orecchio. Si fanno a mano, in Puglia.", factEn:"These are orecchiette: small and round, with a dip in the middle, like an ear. They're made by hand, in Puglia." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Ogni forma ha il suo sugo" },
      { k:"fig", f:"sughi" },
      { k:"p", it:"Le forme non sono solo belle: servono al sugo.", en:"The shapes aren't just pretty: they're there for the sauce." },
      { k:"p", it:"La pasta corta, come le penne, va bene con un sugo denso, come il ragù.", en:"Short pasta, like penne, goes well with a thick sauce, like ragù." },
      { k:"p", it:"La pasta lunga, come gli spaghetti, va bene con un sugo più leggero. E la pasta piccola? È perfetta nel brodo.", en:"Long pasta, like spaghetti, goes well with a lighter sauce. And small pasta? It's perfect in broth." }
    ]},
    /* grammar slot; without grammar, the tap-the-word question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «thick».",
        toks:["La","pasta","corta","va","bene","con","un","sugo","denso."], ok:8, en:"Short pasta goes well with a thick sauce.",
        good:"Giusto! Denso = thick.", bad:"No: denso = thick." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Grandi e piccoli" },
      { k:"photobare", f:"paccheri" },
      { k:"p", it:"I paccheri sono grandissimi: sono tubi larghi, e a volte sono pieni.", en:"Paccheri are huge: they're wide tubes, and sometimes they're filled." },
      { k:"p", it:"Le stelline, invece, sono piccolissime: sono come piccole stelle, nel brodo.", en:"Stelline, on the other hand, are tiny: they're like little stars, in broth." }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Quanti chili di pasta mangia un italiano in un anno?", askEn:"How many kilos of pasta does an Italian eat in a year?",
      min:0, max:50, step:1, start:10, truth:23, near:4, per:1, unit:"chili", legend:"= 1 chilo di pasta", pre:"circa ", aria:"Quanti chili?",
      fact:"Circa 23 chili all'anno! Sei italiani su dieci mangiano la pasta tutti i giorni.", factEn:"About 23 kilos a year! Six Italians out of ten eat pasta every day." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La pasta dei nonni" },
      { k:"photo", f:"orecchiette" },
      { k:"p", it:"Alcune forme si fanno ancora a mano, a casa, come le orecchiette.", en:"Some shapes are still made by hand, at home, like orecchiette." },
      { k:"p", it:"Basta un po' di farina, un po' d'acqua e il pollice!", en:"All you need is some flour, some water and your thumb!" }
    ]},
    /* question 4 · format 4 "Abbina le coppie" */
    { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
      pairs:[ ["la forma","shape"], ["il sugo","sauce"], ["corto","short"], ["piccolo","small"] ], order:[3,1,0,2],
      good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"E tu?" },
      { k:"p", it:"E tu, che pasta preferisci? Lunga o corta?", en:"And you, which pasta do you prefer? Long or short?" },
      { k:"fox", it:"Io preferisco gli spaghetti. E nella prossima lezione… cuciniamo!", en:"I prefer spaghetti. And in the next lesson… we cook!" }
    ]},
    { type:"end" }
  ],
  next: { it:"La carbonara", en:"Let's cook a carbonara", img:"../../images/4783cecb1a94.avif", pos:"50% 55%", alt:"Un piatto di spaghetti alla carbonara con guanciale e pepe nero", credit:"Luca Nebuloni · CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Spaghetti_alla_carbonara_(32998643591).jpg",
    qEn:"Five ingredients and no cream: can you cook Rome's most famous pasta?" },
  disc: { it:"La farfalla", en:"The butterfly pasta", fact:"In Italia ci sono più di 300 forme di pasta.", factEn:"Italy has more than 300 pasta shapes." },
  words: [ { it:"la forma", en:"the shape" }, { it:"il sugo", en:"the sauce" }, { it:"la farfalla", en:"the butterfly" }, { it:"l'orecchio", en:"the ear" } ]
},

carbonara: {
  meta: { id:"carbonara", n:4, it:"La carbonara", en:"Let's cook a carbonara", key:"lingualecta:pasta:carbonara:v1", last:true,
    hero:"carbonara", found:"carbonara", kind:"recipe", loot:"piatto", addSay:"Aggiunta al tuo ricettario!", spotPhoto:"carbonara",
    endFox:{ it:"Che profumo! Nello scrigno c'è una ricetta…", en:"What a smell! There's a recipe in the chest…" },
    app:{ id:"pasta-pizza/carbonara:recipe", kind:"recipe", recipe:"carbonara", lessonId:"pasta-pizza/carbonara", title:"Spaghetti alla carbonara",
      fact:"Carbonara has just five ingredients: pasta, guanciale, eggs, pecorino and black pepper. No cream!", topic:"Cultura", place:"Roma", era:"Anni Cinquanta", href:"/courses/pasta-pizza",
      image:{ src:"images/4783cecb1a94.avif", alt:"A nest of spaghetti carbonara with guanciale and black pepper in a white bowl", title:"Spaghetti alla carbonara", creator:"Luca Nebuloni", license:"CC BY 2.0", sourceUrl:"https://commons.wikimedia.org/wiki/File:Spaghetti_alla_carbonara_(32998643591).jpg" } } },
  warm: [
    { it:"l'uovo", en:"the egg", c:["#e0a93a","#b47d1d","#8f6214"] },
    { it:"il formaggio", en:"the cheese", c:["#d3a656","#a77a2c","#86601f"] },
    { it:"il pepe", en:"the pepper", c:["#5b5048","#3d342e","#2b2521"] },
    { it:"la padella", en:"the frying pan", c:["#3f7fa3","#1d4a6b","#163a55"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Roma, oggi" },
      { k:"photobare", f:"colosseo" },
      { k:"p", it:"Siamo a Roma. Oggi cuciniamo il piatto più famoso della città: la carbonara!", en:"We're in Rome. Today we're cooking the city's most famous dish: carbonara!" },
      { k:"p", it:"Non è una ricetta antica: è nata negli anni Cinquanta.", en:"It isn't an old recipe: it was born in the 1950s." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Solo cinque ingredienti" },
      { k:"p", it:"Per la carbonara servono solo cinque ingredienti. Niente di più!", en:"For carbonara you only need five ingredients. Nothing more!" },
      { k:"p", it:"Ma quali? Attenzione: a Roma qualcuno si arrabbia se sbagli!", en:"But which ones? Careful: in Rome someone gets angry if you get it wrong!" }
    ]},
    /* question 1 · story game "Scegli gli ingredienti": 5 right ones out of 8 */
    { type:"quiz", q:"pick", cta:"Continua", ask:"Quali sono i cinque ingredienti della carbonara?", askEn:"Which are the five ingredients of carbonara? Tap them.",
      items:[ { k:"guanciale", it:"il guanciale", en:"pork cheek", ok:1 }, { k:"panna", it:"la panna", en:"cream", why:"Niente panna! La crema la fanno le uova.", whyEn:"No cream! The eggs make it creamy." },
              { k:"uova", it:"le uova", en:"eggs", ok:1 }, { k:"aglio", it:"l'aglio", en:"garlic", why:"Niente aglio: il sapore viene dal guanciale e dal pepe.", whyEn:"No garlic: the flavour comes from the guanciale and the pepper." },
              { k:"spaghetti", it:"la pasta", en:"pasta", ok:1 }, { k:"cipolla", it:"la cipolla", en:"onion", why:"La cipolla non c'è. A Roma qualcuno si arrabbia!", whyEn:"No onion. Someone in Rome would get angry!" },
              { k:"pecorino", it:"il pecorino", en:"sheep's cheese", ok:1 }, { k:"pepe", it:"il pepe nero", en:"black pepper", ok:1 } ],
      fact:"Ecco i cinque ingredienti: la pasta, il guanciale, le uova, il pecorino e il pepe nero. Niente panna: la crema la fanno le uova!",
      factEn:"Here are the five ingredients: pasta, guanciale, eggs, pecorino and black pepper. No cream: the eggs make it creamy!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Si comincia!" },
      { k:"p", it:"Il guanciale è la guancia del maiale. Il pecorino è un formaggio di pecora.", en:"Guanciale is pork cheek. Pecorino is a sheep's cheese." },
      { k:"fig", f:"pentola" },
      { k:"p", it:"Prima metti sul fuoco una pentola d'acqua. Quando l'acqua bolle, aggiungi il sale.", en:"First put a pot of water on the heat. When the water boils, add the salt." },
      { k:"p", it:"Poi taglia il guanciale a pezzetti e cuocilo in padella, senza olio, finché è croccante.", en:"Then cut the guanciale into small pieces and cook it in a pan, without oil, until it's crisp." }
    ]},
    /* grammar slot; without grammar, the listening question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"ascolta", cta:"Continua",
        line:"Quando l'acqua bolle, aggiungi il sale.", before:"Quando l'acqua bolle, aggiungi il", after:".", en:"When the water boils, add the salt.",
        opts:["sole","sale","pane"], ok:1,
        good:"Giusto! Hai sentito bene.", bad:"No: il sale.", skipped:"Nessun problema! Era: il sale." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La crema" },
      { k:"fig", f:"ciotola" },
      { k:"p", it:"In una ciotola sbatti le uova con il pecorino e tanto pepe nero.", en:"In a bowl, beat the eggs with the pecorino and lots of black pepper." },
      { k:"p", it:"Intanto cuoci gli spaghetti al dente: morbidi, ma non troppo.", en:"Meanwhile cook the spaghetti al dente: soft, but not too soft." }
    ]},
    /* question 3 · format E "La volpe chiede" (fox chat inside the story) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[
        { fox:{ it:"Gli spaghetti sono pronti! Che cosa facciamo adesso?", en:"The spaghetti is ready! What do we do now?" },
          opts:[ { it:"Spegniamo il fuoco e mettiamo la pasta nella padella.", en:"We turn off the heat and put the pasta in the pan.", ok:true },
                 { it:"Aggiungiamo la panna!", en:"We add the cream!" },
                 { it:"Mettiamo la pasta nel frigo.", en:"We put the pasta in the fridge." } ] },
        { fox:{ it:"Bravo! E perché spegniamo il fuoco?", en:"Well done! And why do we turn off the heat?" },
          opts:[ { it:"Perché fa caldo.", en:"Because it's hot." },
                 { it:"Perché le uova non devono cuocere troppo.", en:"Because the eggs mustn't cook too much.", ok:true },
                 { it:"Perché è tardi.", en:"Because it's late." } ] }
      ],
      end:{ it:"Esatto! Altrimenti diventa una frittata!", en:"Exactly! Otherwise it turns into an omelette!" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"In tavola!" },
      { k:"p", it:"Metti la pasta nella padella con il guanciale, a fuoco spento.", en:"Put the pasta in the pan with the guanciale, with the heat off." },
      { k:"p", it:"Aggiungi le uova e mescola veloce, con un po' d'acqua della pasta. Ecco la crema!", en:"Add the eggs and stir quickly, with a little of the pasta water. There's your creamy sauce!" },
      { k:"photobare", f:"carbonara" },
      { k:"p", it:"Servi subito, con un po' di pecorino e di pepe. Buon appetito!", en:"Serve straight away, with a little pecorino and pepper. Enjoy your meal!" }
    ]},
    /* question 4 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"In quanti minuti è pronta una carbonara?", askEn:"How many minutes does a carbonara take?",
      opts:["5","25","90"], unit:"minuti", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Circa 25 minuti: è un piatto veloce! Per questo a Roma lo cucinano anche la sera, dopo il lavoro.",
      factEn:"About 25 minutes: it's a quick dish! That's why in Rome people cook it in the evening too, after work." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Perché «carbonara»?" },
      { k:"p", it:"Nessuno lo sa con certezza. Forse il nome viene dai carbonari: uomini che facevano il carbone nei boschi.", en:"Nobody knows for sure. Maybe the name comes from the carbonari: men who made charcoal in the woods." },
      { k:"fox", it:"Lo sai? Il pepe nero sulla pasta sembra un po' di carbone!", en:"Did you know? The black pepper on the pasta looks a bit like charcoal!" }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { it:"La carbonara", en:"The carbonara recipe", fact:"Cinque ingredienti e niente panna: la crema la fanno le uova.", factEn:"Five ingredients and no cream: the eggs make it creamy." },
  words: [ { it:"l'uovo", en:"the egg" }, { it:"il formaggio", en:"the cheese" }, { it:"il pepe", en:"the pepper" }, { it:"la padella", en:"the frying pan" } ]
}
};

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "casa":"home, house", "dopo":"after", "viaggio":"journey, trip", "ventiquattro":"twenty-four", "chiama":"calls (si chiama = is called)", "marco":"Marco (a name)",
  "ha":"has", "libro":"book", "pasta":"pasta", "italia":"Italy", "vera":"true", "nata":"born (nascere = to be born)", "suo":"his, her, its", "spaghetti":"spaghetti",
  "prima":"before; first", "scrive":"writes", "paese":"town, village; country", "fanno":"they make, they do", "anche":"also, too, even", "mangiano":"they eat",
  "hanno":"they have (quanti anni hanno? = how old are they?)", "nasce":"is born", "nessuno":"nobody, no one", "solo":"only; alone (da solo = on his own)",
  "tanti":"many, lots of", "così":"so, like this", "comincia":"begins, starts", "città":"city, town", "napoli":"Naples", "circa":"about, around",
  "cinquecento":"five hundred (il Cinquecento = the 1500s)", "verdi":"green", "arriva":"arrives", "costa":"costs", "ad":"to (before a vowel)", "sole":"sun",
  "ora":"now; hour", "mani":"hands", "sono":"I am; they are", "dieci":"ten", "re":"king", "dita":"fingers", "va":"goes (va bene = it's fine, goes well)",
  "tutta":"all, the whole", "guarda":"look!", "diventa":"becomes", "mare":"sea", "foto":"photo", "servono":"they're needed, they serve", "stelle":"stars", "anno":"year",
  "mano":"hand", "un po'":"a little, some", "farina":"flour", "d'":"of (before a vowel)", "tu":"you", "io":"I", "roma":"Rome",
  "cinquanta":"fifty (gli anni Cinquanta = the 1950s)", "uova":"eggs", "sale":"salt", "olio":"oil", "mescola":"stir! mix!", "subito":"straight away, at once",
  "minuti":"minutes", "pronta":"ready", "sa":"knows", "viene":"comes", "uomini":"men", "sulla":"on the", "niente":"nothing, no", "bene":"well, good",
  "bravo":"well done!", "caffè":"coffee", "calda":"hot, warm", "caldo":"hot; heat (fa caldo = it's hot)", "centro":"centre, middle", "dice":"says", "esatto":"exactly!",
  "fa":"makes, does (fa caldo = it's hot)", "facciamo":"we do, let's do", "falso":"false", "hai":"you have (hai sentito = you heard)", "lavoro":"work, job",
  "nessun":"no (nessun problema = no problem)", "pane":"bread", "perché":"why; because", "piccoli":"small, little", "pizza":"pizza", "problema":"problem",
  "sei":"six; you are", "sentito":"heard (sentire = to hear)", "sera":"evening", "su":"on, out of", "terra":"earth, ground", "tocca":"tap! touch!",
  "delle":"some, of the", "un'":"a", "abitanti":"inhabitants", "agosto":"August", "alle":"at (the)", "antartide":"Antarctica", "aprile":"April", "are":"(-are verbs)",
  "arrivati":"arrived", "baffi":"whiskers", "bambini":"children", "bambino":"child", "bosco":"wood, forest", "caccia":"hunts", "cacciano":"they hunt",
  "calcio":"football", "cammina":"walks", "camminano":"they walk", "campo":"field", "capodanno":"New Year's Day", "cento":"a hundred", "chiuso":"closed",
  "classe":"class", "com'":"how (com'è = how is)", "criniera":"mane", "curiosi":"curious", "data":"date", "denta":"(wrong form: denti)", "dente":"tooth",
  "dicembre":"December", "diciannove":"nineteen", "diciassette":"seventeen", "diciotto":"eighteen", "dodici":"twelve", "domani":"tomorrow", "domenica":"Sunday",
  "dormire":"to sleep", "dormono":"they sleep", "duemila":"two thousand", "elefanti":"elephants", "euro":"euros", "faccia":"face", "febbraio":"February",
  "femminile":"feminine", "gennaio":"January", "giocatori":"players", "giorni":"days", "giovedì":"Thursday", "giugno":"June", "grotte":"caves", "has":"(English: ha)",
  "have":"(English: hanno)", "ieri":"yesterday", "intelligenti":"clever", "is":"(English: è)", "letto":"bed", "luglio":"July", "luna":"moon", "lunedì":"Monday",
  "lupi":"wolves", "maggio":"May", "mangi":"you eat", "mangiare":"to eat", "mangiavano":"they ate, used to eat", "mangio":"I eat", "martedì":"Tuesday", "marzo":"March",
  "maschile":"masculine", "mattina":"morning", "meno":"less; minus", "mercoledì":"Wednesday", "mesi":"months", "metro":"metre", "mezza":"half (e mezza = half past)",
  "mezzogiorno":"midday", "mia":"my", "mille":"a thousand", "millennio":"millennium", "mucca":"cow", "muso":"muzzle, snout", "natale":"Christmas", "nelle":"in the",
  "nevica":"it snows", "nonna":"grandmother", "novanta":"ninety", "nove":"nine", "novembre":"November", "numero":"number",
  "ore":"hours (che ore sono? = what time is it?)", "orsi":"bears", "orso":"bear", "ottanta":"eighty", "ottobre":"October", "parte":"part; leaves",
  "pecore":"sheep (many)", "pesce":"fish", "piccolo":"small", "pipistrelli":"bats", "plurale":"plural", "pranziamo":"we have lunch", "primo":"first",
  "proboscide":"trunk", "quand'":"when (quand'è = when is)", "quante":"how many", "quaranta":"forty", "quattordici":"fourteen", "quattromila":"four thousand",
  "quattromille":"(wrong form: quattromila)", "quindici":"fifteen", "ragno":"spider", "rotta":"broken", "sabato":"Saturday", "scusa":"sorry, excuse me",
  "sedici":"sixteen", "sessanta":"sixty", "settanta":"seventy", "settembre":"September", "settimana":"week", "sopra":"on top, above", "squadra":"team",
  "stata":"been (è stata trovata = was found)", "studenti":"students", "tomba":"tomb", "trecento":"three hundred", "tredici":"thirteen", "tremila":"three thousand",
  "treno":"train", "trenta":"thirty", "trentotto":"thirty-eight", "trovata":"found", "uccello":"bird", "undici":"eleven", "vacanza":"holiday", "vado":"I go",
  "vanno":"they go", "vedi":"you see", "venerdì":"Friday", "venti":"twenty", "venticinque":"twenty-five", "ventuno":"twenty-one", "vivo":"I live", "vivono":"they live",
  "zanni":"(wrong form: zanne)", "arrabbia":"gets angry (si arrabbia)", "attenzione":"careful!, attention", "quali":"which (ones)", "sbagli":"you get it wrong"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare"
});
const PHRASES = ["lo sai","che cos'è","c'è","c'era","al dente","per fortuna","mangiamaccheroni","mangiafoglia","va bene","con certezza","buon appetito","un po'","a volte","tutti i giorni","finché"];
/* Words that can't be added to My Words: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set(["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "venezia", "marco", "polo", "cina", "italia", "america", "sicilia", "trabia", "al-idrisi", "idrisi", "napoli", "roma", "spaghetti", "puglia"]);
/* Small words whose meaning depends on the sentence (come, per, che…): saved with their sentence and practised only inside it. */
const CTX = new Set(["cos'", "che cos'è", "in", "e", "ed", "ma", "nella", "nel", "nei", "a", "al", "di", "con", "del", "della", "dell'", "dai", "dalla", "dall'", "da", "su", "sul", "sulle", "per", "che", "non", "così", "si", "c'", "all'", "tra", "come", "più", "sua", "suo", "o", "ogni", "solo", "già", "ancora", "molto", "poi", "quando", "dove", "anche", "lì", "li", "lo", "ne", "invece", "prima", "intanto", "finché", "ecco", "allora", "forse", "tanto", "tanta", "tante", "tanti"]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  polotravel:{ src:"../../images/pasta-polo-viaggio.avif", alt:"Una miniatura antica: Marco Polo in viaggio, con una barca, i cammelli e la porta di una città", pos:"30% 50%", cap:"Marco Polo in viaggio, miniatura del «Livre des merveilles», circa 1410.", credit:"Livre des merveilles · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Marco_Polo_traveling.JPG" },
  polo:{ src:"../../images/c1765d44412f.avif", alt:"Un ritratto di Marco Polo in mosaico: un uomo con la barba, un cappello rosso e un libro", cap:"Marco Polo, mosaico a Genova.", credit:"Salviati · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Marco_Polo_Mosaic_from_Palazzo_Tursi.jpg" },
  spaghetti:{ src:"../../images/1be14b3af268.avif", alt:"In una fabbrica di pasta, centinaia di spaghetti lunghi e gialli pendono da una grande macchina verde", pos:"50% 40%", cap:"Spaghetti ad asciugare, Gragnano.", credit:"Pasta Faella", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg" },
  factory:{ src:"../../images/c473c6dd433e.avif", alt:"Una vecchia foto di una strada di Napoli: lunghe tende di pasta asciugano davanti a un laboratorio", pos:"50% 55%", cap:"Una fabbrica di maccheroni a Napoli, circa 1880.", credit:"Giorgio Sommer · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Sommer,_Giorgio_(1834-1914)_-_n._6204_-_Napoli_-_Fabbrica_di_maccheroni.jpg" },
  boys:{ src:"../../images/35d2587b99c4.avif", alt:"Una vecchia cartolina: tre ragazzi seduti su un tavolo mangiano gli spaghetti con le mani", cap:"«Mangiamaccheroni», una cartolina di Napoli.", credit:"Anonimo · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Napoli_-_Mangiamaccheroni_(Boys_eating_spaghetti).jpg" },
  shapes:{ src:"../../images/3a26ff78fef7.avif", alt:"Pasta fresca fatta a mano su un tagliere: strisce larghe, ravioli rotondi, pasta lunga arrotolata e forme piccole", cap:"Pasta fresca fatta a mano.", credit:"Viaggiatore", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Formati_di_paste_01.JPG" },
  fusilli:{ src:"../../images/78b057793c90.avif", alt:"Tanti fusilli gialli, corti e a spirale", credit:"Luigi Chiesa", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Fusilli_pasta.jpg" },
  orecchiette:{ src:"../../images/25ef5818d158.avif", alt:"Mani che tagliano piccoli pezzi di pasta su un tavolo di legno, accanto a un vassoio pieno di orecchiette fresche", pos:"60% 55%", cap:"Orecchiette fatte a mano, in Puglia.", credit:"Signorealex · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Orecchiette_pugliesi.JPG" },
  paccheri:{ src:"../../images/283e55e5dfe4.avif", alt:"Tre grandi paccheri ripieni su un piatto bianco, con una salsa arancione", credit:"Franz Conde", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Paccheri_di_Gragnano.jpg" },
  carbonara:{ src:"../../images/4783cecb1a94.avif", alt:"Un nido di spaghetti alla carbonara con guanciale e pepe nero in un piatto bianco", pos:"50% 55%", credit:"Luca Nebuloni", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Spaghetti_alla_carbonara_(32998643591).jpg" },
  vongole:{ src:"../../images/9690873a7fc9.avif", alt:"Un piatto di spaghetti alle vongole", credit:"Flickr user, retouched by AM", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Spaghetti_alle_vongole.jpg" },
  colosseo:{ src:"../../images/b8bd7f6a3b99.avif", alt:"Il Colosseo a Roma, nella luce del mattino", pos:"50% 40%", credit:"Paris Orlando", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
const SHAPE = { spaghetti:"../../images/220667a266ac.svg", penne:"../../images/da20736d6c57.svg", farfalle:"../../images/02b177fb2acb.svg", fusilli:"../../images/039b1890cd0f.svg", conchiglie:"../../images/289d2f8a8dcb.svg", orecchiette:"../../images/494b7eeab5bc.svg" };
function ptl(items){
  const IC = {
    bowl:'<svg viewBox="0 0 100 100"><use href="#ciotola" width="100" height="100"/></svg>',
    ship:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18l-2.5 4.5H5.5z"/><path d="M12 3v12M12 4l6 8h-6"/><path d="M12 6l-5 7h5"/></svg>',
    polo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="15" height="16" rx="2"/><path d="M18 8h3v10a2 2 0 01-2 2"/><path d="M6 8h9M6 12h9M6 16h6"/></svg>'
  };
  return `<div class="ptl">${items.map((t,k)=>`<div class="pti ${t.hot?"hot":""}" style="animation-delay:${.2+k*.45}s">
      <div class="ptd">${IC[t.ic]||""}</div>
      <div class="ptb"><div class="ptw">${esc(t.w)}</div><div class="ptt" data-say="${esc(t.it)}">${words(t.it)}</div><p class="en">${esc(t.en)}</p></div>
    </div>`).join("")}</div>`;
}
BLOCKS.ptl = b => ptl(b.items);
BAR_BEFORE.push("ptl");

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  venezia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 260" role="img" aria-label="Disegno: Venezia nel Medioevo. Le cupole di San Marco, il campanile, le colonne con il leone, le case rosse e due navi nel canale.">
  <defs>
    <linearGradient id="vzSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5d9a"/><stop offset=".7" stop-color="#7fa6cf"/><stop offset="1" stop-color="#cfdceb"/></linearGradient>
    <linearGradient id="vzSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c6e8f"/><stop offset="1" stop-color="#1f4a66"/></linearGradient>
    <linearGradient id="vzDome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c46a"/><stop offset="1" stop-color="#a97a2a"/></linearGradient>
    <pattern id="vzWave" width="24" height="10" patternUnits="userSpaceOnUse"><path d="M0 6 Q6 1 12 6 T24 6" fill="none" stroke="#9cc3d8" stroke-width="1.4" opacity=".7"/></pattern>
  </defs>
  <rect x="0" y="0" width="400" height="260" rx="14" fill="#f3e6c8"/>
  <rect x="8" y="8" width="384" height="244" rx="10" fill="url(#vzSky)"/>
  <g fill="#fff" opacity=".55"><ellipse cx="80" cy="40" rx="30" ry="8"/><ellipse cx="300" cy="30" rx="38" ry="9"/></g>
  <!-- houses behind -->
  <g>
    <rect x="20" y="96" width="50" height="62" fill="#c4674a"/><path d="M16 98 L45 78 L74 98Z" fill="#8f3a24"/>
    <rect x="300" y="90" width="44" height="68" fill="#d98a5e"/><path d="M296 92 L322 72 L348 92Z" fill="#9a4a2a"/>
    <rect x="344" y="104" width="40" height="54" fill="#e0b07a"/><path d="M340 106 L364 90 L388 106Z" fill="#9a5b2a"/>
    <g fill="#5b2a18"><path d="M28 112 h8 v12 h-8z M44 112 h8 v12 h-8z M28 132 h8 v12 h-8z M44 132 h8 v12 h-8z" /><path d="M308 106 q4 -6 8 0 v12 h-8z M326 106 q4 -6 8 0 v12 h-8z M308 128 q4 -6 8 0 v12 h-8z M326 128 q4 -6 8 0 v12 h-8z"/><path d="M352 118 h7 v10 h-7z M368 118 h7 v10 h-7z M352 136 h7 v10 h-7z M368 136 h7 v10 h-7z"/></g>
  </g>
  <!-- the campanile -->
  <rect x="78" y="40" width="24" height="118" fill="#b5532e"/><rect x="76" y="56" width="28" height="18" fill="#e7d3b0"/>
  <g fill="#5b2a18"><rect x="81" y="59" width="5" height="12" rx="2"/><rect x="88" y="59" width="5" height="12" rx="2"/><rect x="95" y="59" width="5" height="12" rx="2"/></g>
  <path d="M76 40 L90 14 L104 40Z" fill="#3f7a5a"/><circle cx="90" cy="11" r="3" fill="#e9c46a"/>
  <!-- San Marco: five domes over arches -->
  <rect x="120" y="104" width="160" height="54" fill="#efe2c4"/>
  <g fill="#c9b48a"><path d="M128 158 v-30 q12 -18 24 0 v30z M160 158 v-34 q20 -24 40 0 v34z M208 158 v-30 q12 -18 24 0 v30z M240 158 v-30 q12 -18 24 0 v30z"/></g>
  <g fill="#9a3423" opacity=".8"><path d="M133 158 v-24 q7 -11 14 0 v24z M166 158 v-28 q14 -17 28 0 v28z M213 158 v-24 q7 -11 14 0 v24z M245 158 v-24 q7 -11 14 0 v24z"/></g>
  <g fill="url(#vzDome)">
    <path d="M140 104 q0 -24 18 -24 q18 0 18 24z"/><path d="M222 104 q0 -24 18 -24 q18 0 18 24z"/>
    <path d="M176 104 q0 -32 24 -32 q24 0 24 32z"/>
    <path d="M124 104 q0 -14 10 -14 q10 0 10 14z" opacity=".9"/><path d="M256 104 q0 -14 10 -14 q10 0 10 14z" opacity=".9"/>
  </g>
  <g stroke="#e9c46a" stroke-width="1.6"><path d="M158 80 v-10 M200 72 v-12 M240 80 v-10"/></g>
  <g fill="#e9c46a"><path d="M154 70 h8 M156 66 h4" stroke="#e9c46a" stroke-width="1.6"/><circle cx="200" cy="58" r="2.6"/><circle cx="158" cy="68" r="2.2"/><circle cx="240" cy="68" r="2.2"/></g>
  <!-- the quay and the two columns, one with the lion -->
  <rect x="8" y="158" width="384" height="10" fill="#d9c7a3"/>
  <rect x="104" y="112" width="7" height="46" fill="#e7dcc8"/><rect x="290" y="112" width="7" height="46" fill="#e7dcc8"/>
  <rect x="101" y="108" width="13" height="5" fill="#cbbb9c"/><rect x="287" y="108" width="13" height="5" fill="#cbbb9c"/>
  <path d="M100 108 q2 -10 10 -10 q4 -6 8 -2 l-2 4 q4 2 2 8z" fill="#e9c46a"/><path d="M104 99 l-6 -6 l8 2z" fill="#e9c46a"/>
  <path d="M293 108 v-12 M289 100 h8" stroke="#7a5b3a" stroke-width="2"/><circle cx="293" cy="94" r="3" fill="#7a5b3a"/>
  <!-- the water -->
  <rect x="8" y="168" width="384" height="84" fill="url(#vzSea)"/>
  <rect x="8" y="168" width="384" height="84" fill="url(#vzWave)"/>
  <!-- a big galley with a red sail -->
  <g transform="translate(36 150)">
    <path d="M0 52 Q60 70 132 52 L124 62 Q60 78 8 62Z" fill="#6b3f22"/>
    <path d="M0 52 Q60 66 132 52" fill="none" stroke="#e9c46a" stroke-width="2"/>
    <g stroke="#4a2a14" stroke-width="2"><path d="M20 60 l-8 16 M36 63 l-6 16 M52 65 l-4 16 M68 66 l-2 16 M84 65 l0 16 M100 63 l2 16"/></g>
    <path d="M62 52 V-16" stroke="#4a2a14" stroke-width="3"/>
    <path d="M62 -12 Q96 8 64 40 Q78 14 62 -12Z" fill="#c4452f"/><path d="M62 -12 Q34 10 62 40 Q48 14 62 -12Z" fill="#e0624a"/>
    <path d="M58 -16 h8 l-4 -8z" fill="#e9c46a"/><path d="M66 -22 l14 4 l-14 4z" fill="#c4452f"/>
  </g>
  <!-- a second ship, further away -->
  <g transform="translate(262 166) scale(.7)">
    <path d="M0 40 Q50 54 110 40 L102 50 Q50 62 8 50Z" fill="#7a4a2a"/>
    <path d="M54 40 V-10" stroke="#4a2a14" stroke-width="3"/><path d="M54 -6 Q84 12 56 32 Q68 12 54 -6Z" fill="#f3e6c8"/><path d="M54 -6 Q28 12 54 32 Q42 12 54 -6Z" fill="#fff"/>
  </g>
  <!-- a small boat with Marco Polo, red cap -->
  <g transform="translate(196 206)">
    <path d="M0 10 Q30 20 64 10 L58 18 Q30 26 6 18Z" fill="#3a2a1e"/>
    <circle cx="30" cy="0" r="5" fill="#f1c9a5"/><path d="M24 -2 q6 -10 12 0z" fill="#c4452f"/><path d="M25 3 q5 8 10 0" fill="#5b3a22"/>
    <path d="M24 12 v-8 q6 -4 12 0 v8z" fill="#9a2f22"/>
    <path d="M50 10 l10 -18" stroke="#5b3a22" stroke-width="2"/>
  </g>
  <rect x="8" y="8" width="384" height="244" rx="10" fill="none" stroke="#b08a4a" stroke-width="3"/>
  <rect x="2" y="2" width="396" height="256" rx="14" fill="none" stroke="#e2cfa6" stroke-width="4"/>
</svg><div class="cap">Venezia nel Medioevo, come in un libro antico.</div></div>`,
  torchio: ()=>`<div class="fig" style="background:linear-gradient(#f6ead6,#fff7ea)"><svg viewBox="0 0 400 210" role="img" aria-label="Un torchio per la pasta: dalla macchina escono lunghi fili di pasta.">
      <rect x="0" y="178" width="400" height="32" fill="#e9dcc4"/>
      <g transform="translate(110 14) scale(1.7)"><use href="#torchio" width="100" height="100"/></g>
      <g stroke="#7a4d29" stroke-width="3" stroke-linecap="round"><path d="M40 70 H96"/><path d="M304 70 H360"/></g>
      <g fill="none" stroke="#e2ad3f" stroke-width="2.6" stroke-linecap="round">${Array.from({length:7},(_,i)=>`<path d="M${48+i*7} 72 C${46+i*7} 110 ${50+i*7} 140 ${47+i*7} 170"/>`).join("")}${Array.from({length:7},(_,i)=>`<path d="M${310+i*7} 72 C${308+i*7} 110 ${312+i*7} 140 ${309+i*7} 170"/>`).join("")}</g>
    </svg></div>`,
  shapes: ()=>`<div class="fig shapes">${[["orecchiette","le orecchiette","little ears"],["farfalle","le farfalle","butterflies"],["conchiglie","le conchiglie","shells"],["fusilli","i fusilli","spirals"]].map(([k,it,en])=>`<div class="shp"><img src="${SHAPE[k]}" alt=""><b data-say="${esc(it)}">${words(it)}</b><span class="le">${en}</span></div>`).join("")}</div>`,
  sughi: ()=>`<div class="fig sughi">
      <div class="sg"><img src="${SHAPE.penne}" alt=""><span class="arr" aria-hidden="true">+</span><svg viewBox="0 0 90 60" aria-hidden="true"><ellipse cx="45" cy="38" rx="38" ry="16" fill="#fff" stroke="#e0d6c6"/><ellipse cx="45" cy="34" rx="28" ry="10" fill="#8f2e1c"/><g fill="#b4553a"><circle cx="36" cy="32" r="3"/><circle cx="50" cy="30" r="2.6"/><circle cx="56" cy="36" r="3"/><circle cx="42" cy="37" r="2.4"/></g></svg><div><b>la pasta corta</b><span class="le">il sugo denso · thick sauce</span></div></div>
      <div class="sg"><img src="${SHAPE.spaghetti}" alt=""><span class="arr" aria-hidden="true">+</span><svg viewBox="0 0 90 60" aria-hidden="true"><ellipse cx="45" cy="38" rx="38" ry="16" fill="#fff" stroke="#e0d6c6"/><ellipse cx="45" cy="35" rx="28" ry="9" fill="#e05a3a" opacity=".85"/><path d="M34 32 l4 -3 l3 3 M52 34 l4 -3 l3 3" stroke="#3f8a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><div><b>la pasta lunga</b><span class="le">il sugo leggero · light sauce</span></div></div>
    </div>`,
  pentola: ()=>`<div class="fig" style="background:linear-gradient(#f7efe2,#fffaf2)"><svg viewBox="0 0 400 200" role="img" aria-label="Una pentola d'acqua che bolle e una padella con il guanciale.">
      <rect x="0" y="160" width="400" height="40" fill="#e9dcc4"/>
      <g><path d="M40 152 l20 -14 l20 14 l20 -14 l20 14 l20 -14 l20 14" fill="#f2a23a" opacity=".9"/><path d="M52 152 l8 -8 l8 8 M92 152 l8 -8 l8 8 M132 152 l8 -8 l8 8" fill="#ffd36a"/></g>
      <rect x="44" y="62" width="132" height="84" rx="10" fill="#9aa6b0"/><rect x="44" y="62" width="132" height="84" rx="10" fill="none" stroke="#6f7c87" stroke-width="2"/>
      <rect x="36" y="56" width="148" height="12" rx="6" fill="#7f8b95"/><rect x="24" y="80" width="20" height="8" rx="4" fill="#6f7c87"/><rect x="176" y="80" width="20" height="8" rx="4" fill="#6f7c87"/>
      <g fill="#fff" opacity=".85" class="bub"><circle cx="80" cy="50" r="5"/><circle cx="110" cy="40" r="4"/><circle cx="140" cy="48" r="5"/><circle cx="96" cy="30" r="3"/><circle cx="128" cy="26" r="3.4"/></g>
      <path d="M70 72 v60" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/>
      <g transform="translate(224 104)"><ellipse cx="70" cy="40" rx="68" ry="16" fill="#3c3f44"/><ellipse cx="70" cy="34" rx="62" ry="12" fill="#2a2c30"/><rect x="134" y="30" width="44" height="8" rx="4" fill="#3c3f44"/>
        <g><rect x="40" y="26" width="12" height="9" rx="2" fill="#c4674a"/><rect x="58" y="30" width="11" height="8" rx="2" fill="#b4553a"/><rect x="76" y="25" width="12" height="9" rx="2" fill="#d27a5c"/><rect x="92" y="31" width="11" height="8" rx="2" fill="#b4553a"/><path d="M41 28 h10 M77 27 h10" stroke="#f6dacb" stroke-width="2"/></g></g>
      <g fill="#f2a23a" opacity=".9" transform="translate(240 0)"><path d="M10 156 l14 -10 l14 10 l14 -10 l14 10 l14 -10 l14 10 l14 -10 l14 10"/></g>
    </svg></div>`,
  ciotola: ()=>`<div class="fig" style="background:linear-gradient(#f7efe2,#fffaf2)"><svg viewBox="0 0 400 190" role="img" aria-label="Una ciotola con le uova sbattute, il pecorino e il pepe nero.">
      <rect x="0" y="156" width="400" height="34" fill="#e9dcc4"/>
      <path d="M100 84 H300 C300 140 260 162 200 162 C140 162 100 140 100 84Z" fill="#fff" stroke="#e0d6c6" stroke-width="2"/>
      <ellipse cx="200" cy="84" rx="100" ry="18" fill="#f3d36d"/><ellipse cx="200" cy="84" rx="100" ry="18" fill="none" stroke="#e0d6c6" stroke-width="2"/>
      <g fill="#fff6d8" opacity=".8"><circle cx="170" cy="80" r="4"/><circle cx="214" cy="86" r="3"/><circle cx="238" cy="78" r="3.4"/><circle cx="190" cy="90" r="2.6"/></g>
      <g fill="#231d19"><circle cx="180" cy="86" r="1.6"/><circle cx="206" cy="78" r="1.4"/><circle cx="226" cy="88" r="1.6"/><circle cx="160" cy="84" r="1.3"/><circle cx="246" cy="84" r="1.4"/></g>
      <g transform="rotate(-28 260 70)"><rect x="254" y="-6" width="10" height="56" rx="5" fill="#9a6a44"/><path d="M259 48 C236 60 236 96 259 104 C282 96 282 60 259 48Z" fill="none" stroke="#b9c2c9" stroke-width="3"/><path d="M259 48 C246 64 248 92 259 104 C270 92 272 64 259 48Z" fill="none" stroke="#b9c2c9" stroke-width="2.4"/></g>
      <g transform="translate(318 92)"><path d="M0 50 L46 30 L52 50Z" fill="#f2e4b8"/><path d="M0 50 L52 50 L52 58 L0 58Z" fill="#e3cf94"/><path d="M0 50 L46 30" stroke="#3d342e" stroke-width="3"/></g>
    </svg></div>`,
  napoli1500: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: Napoli nel Cinquecento, con il Vesuvio dietro; in una strada piena di gente un venditore ha un grande cesto di broccoli e foglie verdi.">
    <defs><linearGradient id="naSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9a8"/><stop offset="1" stop-color="#f7ead2"/></linearGradient></defs>
    <rect width="400" height="230" rx="14" fill="url(#naSky)"/>
    <path d="M190 120 L260 40 L280 46 L350 120Z" fill="#a89a8a"/><path d="M258 42 q10 -18 26 -14 q-8 -10 -22 -4" fill="#d8d0c4" opacity=".8"/>
    <rect x="0" y="118" width="400" height="16" fill="#7fb2d1"/>
    ${[["#e8c99a",0,70],["#d9a679",58,92],["#efd7b0",130,78],["#c98f6a",196,96],["#e6c38c",276,74],["#d9b48a",336,88]].map(([c,x,h])=>`<g transform="translate(${x} ${200-h})"><rect width="64" height="${h}" fill="${c}"/><rect x="0" y="0" width="64" height="6" fill="#a8663a" opacity=".5"/>${[0,1].map(r=>[0,1,2].map(k=>`<rect x="${8+k*18}" y="${14+r*26}" width="10" height="14" rx="5" fill="#5a4636" opacity=".7"/>`).join("")).join("")}</g>`).join("")}
    <rect x="0" y="200" width="400" height="30" fill="#b9a586"/>
    ${[[60,"#6b4630","#a8432a"],[96,"#4a3426","#3f6fa3"],[300,"#6b4630","#5f8a4c"],[338,"#4a3426","#8a5aa6"]].map(([x,h,c])=>`<g transform="translate(${x} 214)"><circle cx="0" cy="-40" r="7" fill="${h}"/><path d="M-9 -32 h18 l4 30 h-26z" fill="${c}"/></g>`).join("")}
    <g transform="translate(196 214)"><circle cx="0" cy="-44" r="8" fill="#6b4630"/><path d="M-10 -36 h20 l4 34 h-28z" fill="#c0503a"/>
      <path d="M14 -30 h44 l-6 26 h-32z" fill="#a87b48"/><g fill="#4f8f4c"><circle cx="24" cy="-32" r="7"/><circle cx="36" cy="-36" r="8"/><circle cx="48" cy="-32" r="7"/></g><path d="M20 -36 q8 -14 16 -2 M38 -38 q10 -14 18 0" fill="#6fae5a"/></g>
  </svg><div class="cap">Napoli nel Cinquecento: verdura per tutti.</div></div>`
};

/* small drawings for the "pick the right ones" question */
Object.assign(ING, {
  spaghetti:`<img src="${SHAPE.spaghetti}" alt="">`,
  guanciale:`<svg viewBox="0 0 80 60"><path d="M8 20 L58 12 L72 26 L22 36Z" fill="#f4dccd"/><path d="M8 20 L22 36 L22 52 L8 36Z" fill="#c9785e"/><path d="M22 36 L72 26 L72 42 L22 52Z" fill="#e7a58e"/><path d="M22 41 L72 31 M22 46 L72 36" stroke="#fbe9df" stroke-width="2.4"/><path d="M8 26 L22 42" stroke="#f4cdbd" stroke-width="2"/><path d="M8 20 L58 12 L72 26" fill="none" stroke="#7a3f2a" stroke-width="1.2" opacity=".5"/></svg>`,
  uova:`<svg viewBox="0 0 80 60"><ellipse cx="30" cy="34" rx="14" ry="18" fill="#f6ead8" stroke="#d6c3a6" stroke-width="1.4"/><ellipse cx="52" cy="36" rx="13" ry="16" fill="#efdcc0" stroke="#d1b58f" stroke-width="1.4"/><path d="M24 24 Q27 20 31 20" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
  pecorino:`<svg viewBox="0 0 80 60"><path d="M10 42 L64 20 L70 42Z" fill="#f2e4b8"/><path d="M10 42 L70 42 L70 50 L10 50Z" fill="#e3cf94"/><path d="M64 20 L70 42 L70 50" fill="none" stroke="#3d342e" stroke-width="3"/><path d="M10 42 L64 20" stroke="#3d342e" stroke-width="3"/><g fill="#e0cc8e"><circle cx="40" cy="36" r="2"/><circle cx="52" cy="33" r="1.6"/><circle cx="30" cy="40" r="1.4"/></g></svg>`,
  pepe:`<svg viewBox="0 0 80 60"><path d="M30 8 h20 l-3 10 h-14z" fill="#5b4a3e"/><rect x="28" y="18" width="24" height="34" rx="6" fill="#8a6a50"/><rect x="28" y="18" width="24" height="34" rx="6" fill="none" stroke="#5b4a3e" stroke-width="1.4"/><circle cx="40" cy="5" r="3" fill="#5b4a3e"/><g fill="#231d19"><circle cx="16" cy="44" r="2.2"/><circle cx="62" cy="40" r="2"/><circle cx="66" cy="50" r="1.8"/><circle cx="12" cy="52" r="1.6"/></g><path d="M33 22 v26" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/></svg>`,
  panna:`<svg viewBox="0 0 80 60"><path d="M28 14 L52 14 L52 54 L28 54Z" fill="#f7f9fb" stroke="#c9d3dc" stroke-width="1.4"/><path d="M28 14 L40 4 L52 14Z" fill="#e3eaf0" stroke="#c9d3dc" stroke-width="1.4"/><rect x="31" y="26" width="18" height="14" rx="2" fill="#7fb8cf"/><path d="M34 33 q6 -6 12 0" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
  aglio:`<svg viewBox="0 0 80 60"><path d="M40 8 C36 16 22 22 22 38 C22 50 32 54 40 54 C48 54 58 50 58 38 C58 22 44 16 40 8Z" fill="#f6efe2" stroke="#d6c7ad" stroke-width="1.4"/><path d="M40 12 V52 M31 22 Q28 38 34 52 M49 22 Q52 38 46 52" fill="none" stroke="#d9cbb2" stroke-width="1.3"/><path d="M38 6 q2 -4 4 0" stroke="#b9a684" stroke-width="2" fill="none"/></svg>`,
  cipolla:`<svg viewBox="0 0 80 60"><path d="M40 10 C30 20 20 26 20 38 C20 50 30 55 40 55 C50 55 60 50 60 38 C60 26 50 20 40 10Z" fill="#c98a4b" stroke="#9c5d2a" stroke-width="1.4"/><path d="M40 12 Q30 32 34 54 M40 12 Q50 32 46 54" fill="none" stroke="#a8693a" stroke-width="1.3"/><path d="M38 10 q2 -8 4 0" stroke="#6f9a3e" stroke-width="2.4" fill="none"/><path d="M28 30 q-2 8 2 14" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></svg>`
});

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"marcopolo": {"words": [["la pasta", "pasta"], ["il viaggio", "the journey"], ["il mercante", "the merchant"], ["la leggenda", "the legend"], ["il libro", "the book"], ["la nave", "the ship"], ["il mondo", "the world"], ["il nome", "the name"]], "sents": [{"it": "Questa storia è una leggenda.", "en": "This story is a legend.", "gap": "leggenda", "opts": ["leggenda", "ricetta", "città"]}, {"it": "Un mercante torna a casa dopo un viaggio lunghissimo.", "en": "A merchant comes home after a very long journey.", "gap": "viaggio", "opts": ["viaggio", "libro", "nome"]}, {"it": "La pasta non ha un solo inventore.", "en": "Pasta doesn't have just one inventor.", "gap": "inventore", "opts": ["inventore", "ingrediente", "piatto"]}, {"it": "In Cina le persone mangiano i noodles da tanto tempo.", "en": "In China people have been eating noodles for a long time.", "gap": "tempo", "opts": ["tempo", "mare", "sole"]}], "order": [{"it": "La storia è una leggenda.", "en": "The story is a legend."}, {"it": "Marco Polo torna a Venezia.", "en": "Marco Polo comes back to Venice.", "trap": "tornano"}], "gram": [{"a": "Marco Polo", "b": "partito nel 1271.", "ok": "è", "choices": ["è", "ha"], "en": "Marco Polo left in 1271.", "why": "Partire takes essere: è partito."}, {"a": "Marco Polo", "b": "portato la pasta? No!", "ok": "ha", "choices": ["è", "ha"], "en": "Did Marco Polo bring pasta? No!", "why": "Portare takes avere: ha portato."}, {"a": "", "b": "leggenda è nata nel 1929.", "ok": "La", "choices": ["Il", "La"], "en": "The legend was born in 1929.", "why": "Leggenda is feminine: la."}, {"a": "", "b": "viaggio è lunghissimo.", "ok": "Il", "choices": ["Il", "La"], "en": "The journey is very long.", "why": "Viaggio is masculine: il."}], "photo": {"tessere": [{"p": "polo", "opts": ["un mercante", "un re", "un marinaio"], "ok": 0, "fact": "È Marco Polo, il mercante di Venezia.", "en": "It's Marco Polo, the merchant from Venice."}, {"p": "spaghetti", "opts": ["la pasta", "il pane", "il riso"], "ok": 0, "fact": "È la pasta: tanti spaghetti lunghi e gialli.", "en": "It's pasta: lots of long, yellow spaghetti."}], "quale": [{"ask": "Marco Polo", "photos": ["factory", "polo", "paccheri"], "ok": 1}, {"ask": "gli spaghetti", "photos": ["fusilli", "orecchiette", "spaghetti"], "ok": 2}], "tocca": [{"p": "polo", "ask": "Tocca il libro!", "en": "Tap the book!", "x": [50, 78], "y": [52, 80], "at": [63, 64], "label": "il libro"}, {"p": "polo", "ask": "Tocca il cappello!", "en": "Tap the cap!", "x": [22, 52], "y": [10, 32], "at": [36, 20], "label": "il cappello"}]}}, "napoli": {"words": [["la foglia", "the leaf"], ["la macchina", "the machine"], ["la strada", "the street"], ["le mani", "the hands"], ["la verdura", "vegetables"], ["il re", "the king"], ["le dita", "the fingers"], ["il sole", "the sun"]], "sents": [{"it": "I napoletani mangiano tanta verdura.", "en": "The people of Naples eat lots of vegetables.", "gap": "verdura", "opts": ["verdura", "carne", "pasta"]}, {"it": "La pasta secca dura tanto tempo.", "en": "Dried pasta lasts a long time.", "gap": "secca", "opts": ["secca", "fresca", "calda"]}, {"it": "Mangiano la pasta per strada, con le mani.", "en": "They eat pasta in the street, with their hands.", "gap": "mani", "opts": ["mani", "piedi", "orecchie"]}, {"it": "Il re mangiava i maccheroni con le dita.", "en": "The king ate macaroni with his fingers.", "gap": "dita", "opts": ["dita", "forchette", "mani"]}], "order": [{"it": "La pasta asciuga al sole.", "en": "The pasta dries in the sun."}, {"it": "Il re mangia con le dita.", "en": "The king eats with his fingers.", "trap": "mangiano"}], "gram": [{"a": "I napoletani", "b": "la verdura.", "ok": "mangiano", "choices": ["mangia", "mangiano"], "en": "The people of Naples eat vegetables.", "why": "Many people: mangiano."}, {"a": "Il re", "b": "con le dita.", "ok": "mangia", "choices": ["mangia", "mangiano"], "en": "The king eats with his fingers.", "why": "One person: mangia."}, {"a": "", "b": "strade sono strette.", "ok": "Le", "choices": ["I", "Le"], "en": "The streets are narrow.", "why": "Strade: feminine and many: le."}, {"a": "", "b": "napoletani amano la pasta.", "ok": "I", "choices": ["I", "Le"], "en": "The people of Naples love pasta.", "why": "Napoletani: masculine and many: i."}], "photo": {"tessere": [{"p": "boys", "opts": ["i ragazzi", "i soldati", "i cuochi"], "ok": 0, "fact": "Sono tre ragazzi di Napoli: mangiano gli spaghetti con le mani!", "en": "They're three boys from Naples: they're eating spaghetti with their hands!"}, {"p": "factory", "opts": ["i panni al sole", "la pasta al sole", "le reti al sole"], "ok": 1, "fact": "È la pasta appesa ad asciugare, per le strade di Napoli.", "en": "It's pasta hanging out to dry, in the streets of Naples."}], "quale": [{"ask": "mangiare con le mani", "photos": ["carbonara", "boys", "shapes"], "ok": 1}, {"ask": "la pasta ad asciugare", "photos": ["colosseo", "fusilli", "factory"], "ok": 2}], "tocca": [{"p": "boys", "ask": "Tocca il piatto!", "en": "Tap the plate!", "x": [8, 34], "y": [50, 64], "at": [20, 57], "label": "il piatto"}, {"p": "boys", "ask": "Tocca gli spaghetti!", "en": "Tap the spaghetti!", "x": [44, 70], "y": [18, 46], "at": [56, 30], "label": "gli spaghetti"}]}}, "forme": {"words": [["la forma", "the shape"], ["il sugo", "the sauce"], ["la farfalla", "the butterfly"], ["l'orecchio", "the ear"], ["corto", "short"], ["lungo", "long"], ["piccolo", "small"], ["il brodo", "broth"]], "sents": [{"it": "Ogni forma ha il suo nome.", "en": "Every shape has its own name.", "gap": "nome", "opts": ["nome", "sugo", "mare"]}, {"it": "La pasta corta va bene con un sugo denso.", "en": "Short pasta goes well with a thick sauce.", "gap": "denso", "opts": ["denso", "leggero", "freddo"]}, {"it": "La pasta piccola è perfetta nel brodo.", "en": "Small pasta is perfect in broth.", "gap": "brodo", "opts": ["brodo", "forno", "mare"]}, {"it": "In Italia ci sono più di 300 tipi di pasta.", "en": "In Italy there are more than 300 kinds of pasta.", "gap": "tipi", "opts": ["tipi", "nomi", "piatti"]}], "order": [{"it": "Le stelline sono piccolissime.", "en": "Stelline are tiny."}, {"it": "Io preferisco gli spaghetti.", "en": "I prefer spaghetti.", "trap": "preferisci"}], "gram": [{"a": "La pasta è", "b": ".", "ok": "corta", "choices": ["corto", "corta"], "en": "The pasta is short.", "why": "Pasta is feminine: corta."}, {"a": "Il sugo è", "b": ".", "ok": "denso", "choices": ["denso", "densa"], "en": "The sauce is thick.", "why": "Sugo is masculine: denso."}, {"a": "Le orecchiette sono", "b": ".", "ok": "piccole", "choices": ["piccoli", "piccole"], "en": "Orecchiette are small.", "why": "Feminine and many: piccole."}, {"a": "Gli spaghetti sono", "b": ".", "ok": "lunghi", "choices": ["lunghi", "lunghe"], "en": "Spaghetti is long.", "why": "Masculine and many: lunghi."}], "photo": {"tessere": [{"p": "orecchiette", "opts": ["le orecchiette", "le farfalle", "i fusilli"], "ok": 0, "fact": "Sono le orecchiette, fatte a mano: piccole orecchie di pasta.", "en": "They're orecchiette, made by hand: little ears of pasta."}, {"p": "fusilli", "opts": ["le penne", "i fusilli", "gli spaghetti"], "ok": 1, "fact": "Sono i fusilli: pasta corta, a spirale.", "en": "They're fusilli: short, spiral pasta."}], "quale": [{"ask": "i paccheri", "photos": ["fusilli", "paccheri", "orecchiette"], "ok": 1}, {"ask": "le orecchiette", "photos": ["orecchiette", "spaghetti", "fusilli"], "ok": 0}], "tocca": [{"p": "shapes", "ask": "Tocca i ravioli!", "en": "Tap the ravioli!", "x": [2, 44], "y": [28, 56], "at": [22, 42], "label": "i ravioli"}, {"p": "shapes", "ask": "Tocca la pasta lunga!", "en": "Tap the long pasta!", "x": [40, 96], "y": [24, 70], "at": [54, 42], "label": "la pasta lunga"}]}}, "carbonara": {"words": [["l'uovo", "the egg"], ["il formaggio", "the cheese"], ["il pepe", "the pepper"], ["la padella", "the frying pan"], ["la pentola", "the pot"], ["il sale", "the salt"], ["la ciotola", "the bowl"], ["la panna", "cream"]], "sents": [{"it": "Quando l'acqua bolle, aggiungi il sale.", "en": "When the water boils, add the salt.", "gap": "sale", "opts": ["sale", "sole", "pane"]}, {"it": "In una ciotola sbatti le uova con il pecorino.", "en": "In a bowl, beat the eggs with the pecorino.", "gap": "uova", "opts": ["uova", "mani", "foglie"]}, {"it": "Taglia il guanciale a pezzetti.", "en": "Cut the guanciale into small pieces.", "gap": "guanciale", "opts": ["guanciale", "formaggio", "pane"]}, {"it": "Servi subito: buon appetito!", "en": "Serve straight away: enjoy your meal!", "gap": "subito", "opts": ["subito", "domani", "tardi"]}], "order": [{"it": "Metti la pasta nella padella.", "en": "Put the pasta in the pan.", "trap": "mette"}, {"it": "Niente panna nella carbonara!", "en": "No cream in carbonara!"}], "gram": [{"a": "", "b": "il sale nell'acqua.", "ok": "Metti", "choices": ["Metti", "Mette"], "en": "Put the salt in the water.", "why": "Telling someone (tu) what to do: metti."}, {"a": "", "b": "il fuoco!", "ok": "Spegni", "choices": ["Spegni", "Spegne"], "en": "Turn off the heat!", "why": "Tu: spegni."}, {"a": "", "b": "uova sono nella ciotola.", "ok": "Le", "choices": ["Gli", "Le"], "en": "The eggs are in the bowl.", "why": "Un uovo, ma due uova: le uova."}, {"a": "", "b": "pepe è nero.", "ok": "Il", "choices": ["Il", "La"], "en": "The pepper is black.", "why": "Pepe is masculine: il."}], "photo": {"tessere": [{"p": "carbonara", "opts": ["la carbonara", "la pizza", "il risotto"], "ok": 0, "fact": "È la carbonara: spaghetti, guanciale, uova, pecorino e pepe.", "en": "It's carbonara: spaghetti, guanciale, eggs, pecorino and pepper."}, {"p": "colosseo", "opts": ["la Torre di Pisa", "il Colosseo", "San Marco"], "ok": 1, "fact": "È il Colosseo, a Roma: la città della carbonara.", "en": "It's the Colosseum, in Rome: the city of carbonara."}], "quale": [{"ask": "la carbonara", "photos": ["vongole", "carbonara", "paccheri"], "ok": 1}, {"ask": "Roma", "photos": ["colosseo", "polo", "factory"], "ok": 0}], "tocca": [{"p": "carbonara", "ask": "Tocca il guanciale!", "en": "Tap the guanciale!", "x": [46, 82], "y": [14, 48], "at": [66, 32], "label": "il guanciale"}, {"p": "carbonara", "ask": "Tocca il piatto!", "en": "Tap the plate!", "x": [0, 100], "y": [0, 100], "not": [[38, 92], [6, 96]], "at": [14, 60], "label": "il piatto"}]}}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"chJ\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e4ded5\"/></linearGradient>\n<linearGradient id=\"chT\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".7\" stop-color=\"#f3efe8\"/><stop offset=\"1\" stop-color=\"#ddd6cb\"/></linearGradient>\n<linearGradient id=\"chR\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2553f\"/><stop offset=\"1\" stop-color=\"#a8291c\"/></linearGradient>", "b": "", "c": "<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"url(#chJ)\"/>\n<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"none\" stroke=\"#cfc6b8\" stroke-width=\".8\"/>\n<path d=\"M50 79 L64 84 L60 112 L40 112 L36 84Z\" fill=\"#fff\" stroke=\"#d9d1c4\" stroke-width=\".7\"/>\n<path d=\"M60 84 Q58 98 60 112\" fill=\"none\" stroke=\"#d2c9bb\" stroke-width=\".9\"/>\n<g fill=\"#cfc6b8\"><circle cx=\"44\" cy=\"91\" r=\"1.9\"/><circle cx=\"44\" cy=\"101\" r=\"1.9\"/><circle cx=\"56\" cy=\"91\" r=\"1.9\"/><circle cx=\"56\" cy=\"101\" r=\"1.9\"/></g>\n<g fill=\"#fff\" opacity=\".9\"><circle cx=\"43.5\" cy=\"90.4\" r=\".6\"/><circle cx=\"43.5\" cy=\"100.4\" r=\".6\"/><circle cx=\"55.5\" cy=\"90.4\" r=\".6\"/><circle cx=\"55.5\" cy=\"100.4\" r=\".6\"/></g>\n<g fill=\"none\" stroke=\"#000\" stroke-opacity=\".07\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M16 96 Q22 104 21 112\"/><path d=\"M84 96 Q78 104 79 112\"/></g>\n<path d=\"M33 78 Q50 86 67 78 L67 82 Q50 91 33 82Z\" fill=\"url(#chR)\"/>\n<path d=\"M45 82 L50 96 L55 82 Q50 86 45 82Z\" fill=\"url(#chR)\"/>\n<path d=\"M47.4 82.6 Q50 85 52.6 82.6 L52 87 Q50 88.4 48 87Z\" fill=\"#8f2216\"/>\n<path d=\"M36 80 Q50 86.5 64 80\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\".8\"/>\n<rect x=\"70\" y=\"92\" width=\"11\" height=\"8\" rx=\"1.5\" fill=\"none\" stroke=\"#d2c9bb\" stroke-width=\".8\"/>\n<path d=\"M73.5 93 L72.8 86 M76.5 93 L77.6 85.5\" stroke=\"#b07a45\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>", "h": "<path d=\"M27 25 C19 23 15 13 22 8 C25 1 35 -1 40 3 C44 -3 56 -3 60 3 C65 -1 75 1 78 8 C85 13 81 23 73 25Z\" fill=\"url(#chT)\"/>\n<path d=\"M27 25 C19 23 15 13 22 8 C25 1 35 -1 40 3 C44 -3 56 -3 60 3 C65 -1 75 1 78 8 C85 13 81 23 73 25Z\" fill=\"none\" stroke=\"#d6cec2\" stroke-width=\".8\"/>\n<g fill=\"none\" stroke=\"#d9d1c5\" stroke-width=\".9\" stroke-linecap=\"round\"><path d=\"M38 5 Q36 14 39 22\"/><path d=\"M50 2 Q49 13 50 22\"/><path d=\"M62 5 Q64 14 61 22\"/></g>\n<path d=\"M28 6 Q36 1 42 4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".9\"/>\n<path d=\"M26 22 Q50 18 74 22 L74 31 Q50 27 26 31Z\" fill=\"#fff\" stroke=\"#d3cabd\" stroke-width=\".8\"/>\n<path d=\"M27 26.5 Q50 22.6 73 26.5\" fill=\"none\" stroke=\"#e4ddd2\" stroke-width=\".8\"/>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../../?go=courses/pompei", it:"Pompei", en:"Pompeii: a Roman town under the ash", img:"../../images/921ad5b3be9a.avif" },
  { href:"../../?go=courses/roma-antica", it:"Roma antica", en:"Ancient Rome", img:"../../images/b8bd7f6a3b99.avif" }
];

/* ============================================================
   FACT NOTES (for reviewers)
   - Marco Polo left Venice in 1271 and came back in 1295.
   - The "Marco Polo brought pasta from China" story is a legend; it is traced to the US pasta makers' trade magazine,
     the Macaroni Journal, in 1929 (a sailor called Spaghetti). Oxford Companion to Food; Gambero Rosso (Luca Cesari); NPR.
   - 1154: al-Idrisi, for King Roger II of Sicily, describes Trabia, west of Termini, where much pasta (itriyya) is made and exported by ship.
   - Oldest noodles: millet noodles about 4,000 years old in an upturned bowl at Lajia, China, under ~3 m of sediment (Lu et al., Nature 2005; National Geographic).
   - Naples: "mangiafoglia" (leaf-eaters; foglie = mostly broccoli/greens) became "mangiamaccheroni" from the 1600s, helped by the mechanical press
     (torchio) and dried pasta; eating pasta in the street with the fingers was a tourist sight by the 1800s (Emilio Sereni; Italy Magazine).
   - A king of Naples eating macaroni with his fingers in his theatre box: The Spectator, 26 Feb 1831 (no name given here on purpose).
   - Italy has more than 300 pasta shapes (italia.it; AIDEPI). Italians eat about 23 kg of pasta a year each; 6 in 10 eat it every day (AGI, 2021).
   - Carbonara: first records from the 1950s; today's Roman recipe = pasta, guanciale, eggs, pecorino romano, black pepper, no cream;
     the "carbonari" (charcoal makers) origin of the name is one theory only. About 25 minutes (the app's Cookbook).
   The Italian should be checked by a native speaker before wider release.
   ============================================================ */

startCourse();
