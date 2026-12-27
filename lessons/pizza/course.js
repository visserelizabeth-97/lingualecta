/* ============================================================
   CONTENT — course "La pizza", 4 short lessons (A1–A2)
   Lessons: Pizza a portafoglio · Il pomodoro arriva dall'America · La Margherita · Facciamo la pizza
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

const COURSE = {
  title: "La pizza",
  en: "The story of pizza",
  chest: "pizza",
  lessons: [
    { id:"portafoglio", it:"Pizza a portafoglio", en:"Street pizza in old Naples", min:6, ready:true },
    { id:"pomodoro", it:"Il pomodoro arriva dall'America", en:"The tomato comes from America", min:6, ready:true },
    { id:"margherita", it:"La Margherita", en:"A pizza for the queen?", min:6, ready:true },
    { id:"forno", it:"Facciamo la pizza", en:"Let's make a pizza", min:6, ready:true }
  ],
  key: "lingualecta:pizza:course",   /* where progress is saved: never change it */
  icon: "pizzaline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Cultura",
  done: { it:"Congratulazioni! Ora conosci la storia della pizza, dalla strada al forno a legna.", en:"Congratulations! Now you know the story of pizza, from the street to the wood-fired oven." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Pizzaiolo", say:"Pizzaiolo!",
    it:"Camicia bianca, grembiule verde e cappello bianco: pronto per il forno a legna!",
    en:"A white shirt, a green apron and a white cap: ready for the wood-fired oven!",
    aria:"La volpe con il look Pizzaiolo: camicia bianca, grembiule verde e cappello bianco da pizzaiolo" }
};

/* lesson intros, shown under the title */
const INTRO = {
  portafoglio: ["In questo corso scopri la storia della pizza, dalle strade di Napoli al forno a legna. Oggi c'è una pizza piegata in quattro, da mangiare per strada.",
    "In this course you'll discover the story of pizza, from the streets of Naples to the wood-fired oven. Today there's a pizza folded in four, to eat in the street."],
  pomodoro: ["Una pizza senza pomodoro? Oggi scopri come il pomodoro arriva dall'America in Italia.",
    "A pizza without tomato? Today you'll find out how the tomato came from America to Italy."],
  margherita: ["Oggi scopri la storia della Margherita: una pizza per una regina… o forse no?",
    "Today you'll discover the story of the Margherita: a pizza for a queen… or maybe not?"],
  forno: ["Oggi andiamo in pizzeria: ingredienti, impasto e forno a legna. Facciamo la pizza!",
    "Today we go to a pizzeria: ingredients, dough and a wood-fired oven. Let's make a pizza!"]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c5-2 11-2 16 0L12 21z"/><circle cx="10" cy="9" r="1.2"/><circle cx="14" cy="12" r="1.2"/><circle cx="11.5" cy="15" r="1"/></svg>';

/* the grammar steps' own examples, in pizza words (the slot passes them to lessons/shared/ll-grammar.js as "own") */
const PG = {"g01.1":{"hl":["pizze","pomodori"],"pairs":[{"w":"-o → -i","m":"one → many","ex":"un pomodoro, due pomodori","exEn":"one tomato, two tomatoes","hl":["pomodori"]},{"w":"-a → -e","m":"one → many","ex":"una pizza, tre pizze","exEn":"one pizza, three pizzas","hl":["pizze"]}],"choices":["pizza","pizze"],"rows":[{"a":"Il venditore piega una","b":"in quattro.","ok":"pizza","en":"The seller folds a pizza in four."},{"a":"Le","b":"di strada costano poco.","ok":"pizze","en":"Street pizzas cost little."}],"order":{"head":"In Naples there are lots of pizzerias.","words":["A","Napoli","ci","sono","tante","pizzerie."],"trap":"pizzeria","hlw":"pizzerie"},"chat":[{"fox":{"it":"Che cosa c'è sul tavolo del venditore?","en":"What's on the seller's table?"},"opts":[{"it":"Tante pizze.","en":"Lots of pizzas.","ok":true},{"it":"Tante pizza.","en":"(one pizza, many pizze)"},{"it":"Tante pizzi.","en":"(-a becomes -e: pizze)"}]},{"fox":{"it":"E tu, quanti pomodori metti sulla pizza?","en":"And you, how many tomatoes do you put on the pizza?"},"opts":[{"it":"Due pomodoro.","en":"(-o becomes -i: pomodori)"},{"it":"Due pomodori.","en":"Two tomatoes.","ok":true},{"it":"Due pomodore.","en":"(pomodoro is masculine: pomodori)"}]}]},"g41.1":{"pairs":[{"w":"il","m":"the · masculine","ex":"il forno","exEn":"the oven","hl":["il"]},{"w":"la","m":"the · feminine","ex":"la pizza","exEn":"the pizza","hl":["la"]}],"rows":[{"a":"","b":"pizza costa poco.","ok":"la","en":"Pizza costs little."},{"a":"","b":"forno è caldissimo.","ok":"il","en":"The oven is very hot."}],"order":{"head":"The pizza and the oven are ready.","words":["La","pizza","e","il","forno","sono","pronti."],"trap":"lo","hlw":"il"},"chat":[{"fox":{"it":"Che cosa vende il venditore?","en":"What does the seller sell?"},"opts":[{"it":"La pizza.","en":"Pizza.","ok":true},{"it":"Il pizza.","en":"(pizza is feminine: la)"},{"it":"Lo pizza.","en":"(la pizza)"}]},{"fox":{"it":"E dove cuoce la pizza?","en":"And where does the pizza bake?"},"opts":[{"it":"Nella forno.","en":"(forno is masculine: nel forno)"},{"it":"Nel forno.","en":"In the oven.","ok":true},{"it":"Nelle forno.","en":"(one: nel forno)"}]}]},"g41.2":{"hl":["i","le"],"pairs":[{"w":"i","m":"the · many, masculine","ex":"i pomodori","exEn":"the tomatoes","hl":["i"]},{"w":"le","m":"the · many, feminine","ex":"le pizzerie","exEn":"the pizzerias","hl":["le"]}],"rows":[{"a":"","b":"napoletani mangiano la pizza per strada.","ok":"i","en":"The people of Naples eat pizza in the street."},{"a":"","b":"strade sono piene di gente.","ok":"le","en":"The streets are full of people."}],"order":{"head":"The tomatoes and the leaves are on the plant.","words":["I","pomodori","e","le","foglie","sono","sulla","pianta."],"trap":"la","hlw":"le"},"chat":[{"fox":{"it":"Che cosa c'è sulla Margherita, oltre al pomodoro?","en":"What's on the Margherita, besides the tomato?"},"opts":[{"it":"Le foglie di basilico.","en":"Basil leaves.","ok":true},{"it":"I foglie di basilico.","en":"(foglia is feminine: le foglie)"},{"it":"La foglie di basilico.","en":"(many: le)"}]},{"fox":{"it":"E che cosa arriva dall'America?","en":"And what comes from America?"},"opts":[{"it":"Le pomodori.","en":"(masculine: i pomodori)"},{"it":"Il pomodori.","en":"(many: i)"},{"it":"I pomodori!","en":"Tomatoes!","ok":true}]}]},"g02.2":{"pairs":[{"w":"sono","m":"are","ex":"I pomodori sono rossi.","exEn":"The tomatoes are red.","hl":["sono"]},{"w":"hanno","m":"have","ex":"Le pizze hanno il bordo alto.","exEn":"The pizzas have a high edge.","hl":["hanno"]}]},"g42.1":{"pairs":[{"w":"due","m":"two","ex":"due mani","exEn":"two hands","hl":["due"]},{"w":"quattro","m":"four","ex":"quattro ingredienti","exEn":"four ingredients","hl":["quattro"]}],"rows":[{"a":"Per l'impasto servono","b":"ingredienti.","ok":"quattro","en":"For the dough you need four ingredients."},{"a":"Il pizzaiolo allarga la pizza con","b":"mani.","ok":"due","en":"The pizza maker stretches the pizza with two hands."}]},"g03.1":{"pairs":[{"w":"mangia","m":"eats · one","ex":"Il venditore mangia la pizza.","exEn":"The seller eats pizza.","hl":["mangia"]},{"w":"mangiano","m":"eat · many","ex":"I venditori mangiano la pizza.","exEn":"The sellers eat pizza.","hl":["mangiano"]}],"order":{"head":"In Naples people eat pizza in the street.","words":["A","Napoli","mangiano","la","pizza","per","strada."],"trap":"mangia","hlw":"mangiano"}},"g42.4":{"chat":[{"fox":{"it":"Quanti pizzaioli ci sono a Napoli?","en":"How many pizza makers are there in Naples?"},"opts":[{"it":"Circa tremila.","en":"About three thousand.","ok":true},{"it":"Circa tremille.","en":"(mille → -mila: tremila)"},{"it":"Circa tre mille.","en":"(one word: tremila)"}]},{"fox":{"it":"E quanti abitanti ha Roma, più o meno?","en":"And how many people live in Rome, more or less?"},"opts":[{"it":"Quasi tre milioni.","en":"Almost three million.","ok":true},{"it":"Quasi tre milione.","en":"(many: milioni)"},{"it":"Quasi tremila milioni.","en":"(far too many!)"}]}],"order":{"head":"In the oven it's more than four hundred degrees.","words":["Nel","forno","ci","sono","più","di","quattrocento","gradi."],"trap":"quattromila","hlw":"quattrocento"}},"g42.7":{"rows":[{"a":"La regina Margherita è a Napoli","b":"1889.","ok":"nel","en":"Queen Margherita is in Naples in 1889."},{"a":"Natale è","b":"25 dicembre.","ok":"il","en":"Christmas is on 25 December."}]}};

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   ============================================================ */
const LESSONS = {
  /* lesson 1: Pizza a portafoglio */
  portafoglio: {
  meta: { id:"portafoglio", n:1, it:"Pizza a portafoglio", en:"Street pizza in old Naples", key:"lingualecta:pizza:portafoglio:v1",
  hero:"venditore", found:"portafoglio", kind:"object", loot:"portafoglio", nextId:"pomodoro", spotPhoto:"venditore", addSay:"Aggiunta alle tue scoperte!",
  endFox:{ it:"Guarda! Nello scrigno c'è qualcosa di piegato…", en:"Look! There's something folded in the chest…" },
  app:{ id:"pizza/portafoglio:fact", kind:"fact", icon:"portafoglio", lessonId:"pizza/portafoglio", title:"La pizza a portafoglio",
    fact:"In old Naples pizza was street food: the seller folded it in four, like a wallet, and you ate it while you walked.", topic:"Cultura", place:"Napoli", era:"Settecento", href:"/courses/pizza" } },
  warm: [
  { it:"la pizza", en:"pizza", c:["#d9663f","#a8432a","#86331f"] },
  { it:"il venditore", en:"the seller", c:["#3f7fa3","#1d4a6b","#163a55"] },
  { it:"il portafoglio", en:"the wallet", c:["#8a5a32","#6b4224","#53331c"] },
  { it:"la strada", en:"the street", c:["#c98a4b","#9c5d2a","#7a461f"] }
],
  spots: [
  { x:66, y:5, side:"l", it:"il cappello", en:"the cap" },
  { x:40, y:46, side:"r", it:"il coltello", en:"the knife" },
  { x:22, y:28, side:"r", it:"la lanterna", en:"the lantern" }
],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Napoli, Settecento" },
      { k:"fig", f:"vicolo" },
      { k:"p", it:"Siamo a Napoli, nel Settecento. È una delle città più grandi d'Europa.", en:"We're in Naples, in the 1700s. It's one of the biggest cities in Europe." },
      { k:"p", it:"Le strade sono piene di gente. Molte persone sono povere e mangiano per strada.", en:"The streets are full of people. Many people are poor and eat in the street." }
  ]},
  /* question 1 · format 1 "Scegli la risposta" */
  { type:"quiz", q:"scegli", cta:"Continua", ask:"Dove mangiano molte persone, a Napoli?", askEn:"Where do many people eat, in Naples?",
    opts:[ { it:"Al ristorante", en:"At the restaurant" }, { it:"Per strada", en:"In the street" }, { it:"Al castello", en:"At the castle" } ], ok:1,
    good:"Giusto!", bad:"Quasi!", fact:"Mangiano per strada. E che cosa mangiano? Guarda!", factEn:"They eat in the street. And what do they eat? Look!" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il venditore di pizze" },
      { k:"spots" },
      { k:"p", it:"Questo è un venditore di pizze. Ha un cappello, un coltello e un tavolo.", en:"This is a pizza seller. He has a cap, a knife and a table." },
      { k:"p", it:"Taglia la pizza e la vende per pochi soldi.", en:"He cuts the pizza and sells it for a few coins." }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"A portafoglio" },
      { k:"fig", f:"piega" },
      { k:"p", it:"La pizza è piccola. Il venditore la piega in quattro, come un portafoglio.", en:"The pizza is small. The seller folds it in four, like a wallet." },
      { k:"p", it:"Così la mangi in piedi, mentre cammini. È un cibo di strada molto antico!", en:"That way you eat it standing up, while you walk. It's a very old street food!" }
  ]},
  /* grammar slot: the app fills it with the learner's own grammar step (lessons/shared/ll-grammar.js); without grammar this time, the fallback question is asked */
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"Il venditore piega la pizza come un", after:".", en:"The seller folds the pizza like a …",
      opts:["piatto","portafoglio","libro"], ok:1,
      good:"Giusto! Come un portafoglio.", bad:"No: come un portafoglio!", say:"Il venditore piega la pizza come un portafoglio.", sayEn:"The seller folds the pizza like a wallet." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le prime pizzerie" },
      { k:"p", it:"Poi nascono le pizzerie: piccoli negozi con un forno, dove fanno e vendono la pizza.", en:"Then the pizzerias are born: small shops with an oven, where they make and sell pizza." },
      { k:"p", it:"Una delle più antiche è a Port'Alba, vicino a una vecchia porta della città.", en:"One of the oldest is at Port'Alba, near an old city gate." },
      { k:"fox", it:"Lo sai? Molti napoletani non hanno un forno a casa. Per questo comprano la pizza!", en:"Did you know? Many people in Naples have no oven at home. That's why they buy pizza!" }
  ]},
  /* question 3 · format A "Indovina il numero" (the answer is a new fact) */
  { type:"quiz", q:"numero", cta:"Continua",
    ask:"Quante pizzerie ci sono a Napoli nel 1807?", askEn:"How many pizzerias are there in Naples in 1807?",
    opts:["8","68","680"], unit:"pizzerie", ok:1,
    good:"Giusto!", bad:"Quasi!",
    fact:"Già 68! Lo dicono i documenti della città. E ci sono anche tanti venditori per strada.",
    factEn:"Already 68! The city's records say so. And there are lots of street sellers too." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il cibo dei poveri" },
      { k:"p", it:"Nel 1835 lo scrittore francese Alexandre Dumas è a Napoli.", en:"In 1835 the French writer Alexandre Dumas is in Naples." },
      { k:"p", it:"Nel suo libro racconta che la pizza è il cibo dei poveri: costa poco e piace a tutti.", en:"In his book he tells that pizza is the food of the poor: it costs little and everyone likes it." }
  ]},
  /* question 4 · format 6 "Ascolta e scegli" (listening) */
  { type:"quiz", q:"ascolta", cta:"Continua",
    line:"La pizza costa poco e piace a tutti.", before:"La pizza costa poco e piace a", after:".", en:"Pizza costs little and everyone likes it.",
    opts:["tutti","nessuno","pochi"], ok:0,
    good:"Giusto! Hai sentito bene.", bad:"No: piace a tutti.", skipped:"Nessun problema! Era: piace a tutti." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Manca qualcosa…" },
      { k:"p", it:"Queste prime pizze sono semplici: con l'aglio, l'olio, il formaggio o i pesciolini.", en:"These first pizzas are simple: with garlic, oil, cheese or tiny fish." },
      { k:"p", it:"Oggi, invece, c'è un ingrediente rosso su quasi tutte le pizze. Da dove arriva?", en:"Today, though, there's a red ingredient on almost every pizza. Where does it come from?" }
  ]},
  { type:"end" }
],
  next: { it:"Il pomodoro arriva dall'America", en:"The tomato comes from America", img:"../../images/pizza-sanmarzano.avif", pos:"50% 45%", alt:"Pomodori lunghi su una pianta: alcuni sono rossi, altri ancora verdi", credit:"Goldlocki · GFDL", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg",
  qEn:"For years Italians thought the tomato was poisonous. How did it end up on every pizza?" },
  disc: {
  id:"pizza/portafoglio:fact", it:"La pizza a portafoglio", en:"The folded street pizza",
  fact:"A Napoli la pizza si mangia anche piegata in quattro, come un portafoglio.", factEn:"In Naples pizza is also eaten folded in four, like a wallet."
},
  words: [
  { it:"la pizza", en:"pizza" }, { it:"il venditore", en:"the seller" }, { it:"il portafoglio", en:"the wallet" }, { it:"la strada", en:"the street" }
]
  },
pomodoro: {
  meta: { id:"pomodoro", n:2, it:"Il pomodoro arriva dall'America", en:"The tomato comes from America", key:"lingualecta:pizza:pomodoro:v1",
    hero:"sanmarzano", found:"pomodoro", kind:"object", loot:"pomodoro", addSay:"Aggiunto alle tue scoperte!", nextId:"margherita", spotPhoto:"sanmarzano",
    endFox:{ it:"Guarda! Nello scrigno c'è un frutto… d'oro?", en:"Look! There's a fruit in the chest… a golden one?" },
    app:{ id:"pizza/pomodoro:fact", kind:"fact", icon:"pomodoro", lessonId:"pizza/pomodoro", title:"Il pomo d'oro",
      fact:"The tomato came from the Americas in the 1500s. Italians first called it 'pomo d'oro', golden apple: that's where 'pomodoro' comes from.", topic:"Cultura", place:"Messico · Napoli", era:"Cinquecento", href:"/courses/pizza" } },
  warm: [
    { it:"il pomodoro", en:"the tomato", c:["#d9463b","#a82f26","#86251e"] },
    { it:"la pianta", en:"the plant", c:["#6f9a3e","#4b7128","#3a581f"] },
    { it:"il veleno", en:"the poison", c:["#7a5aa6","#563c7d","#432f61"] },
    { it:"l'oro", en:"gold", c:["#e0a93a","#b47d1d","#8f6214"] }
  ],
  spots: [
    { x:70, y:30, side:"l", it:"il pomodoro rosso", en:"the red tomato" },
    { x:79, y:52, side:"l", it:"il pomodoro verde", en:"the green tomato" },
    { x:12, y:8, side:"r", it:"la foglia", en:"the leaf" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Messico, prima del 1500" },
      { k:"fig", f:"rotta" },
      { k:"p", it:"Il pomodoro non è italiano! Viene dall'America.", en:"The tomato isn't Italian! It comes from America." },
      { k:"p", it:"In Messico gli aztechi lo mangiano da tanto tempo. Lo chiamano «tomatl».", en:"In Mexico the Aztecs have been eating it for a long time. They call it 'tomatl'." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Il pomodoro arriva in Europa dalla Cina.", en:"The tomato comes to Europe from China.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Arriva dall'America, sulle navi degli spagnoli, nel Cinquecento.", factEn:"It comes from America, on the Spaniards' ships, in the 1500s." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una pianta che fa paura" },
      { k:"p", it:"In Europa molte persone hanno paura del pomodoro. Per loro è un veleno!", en:"In Europe many people are afraid of the tomato. For them it's a poison!" },
      { k:"p", it:"Per molti anni è solo una bella pianta: la mettono nei giardini, ma non la mangiano.", en:"For many years it's just a pretty plant: they put it in their gardens, but they don't eat it." }
    ]},
    /* grammar slot; when this learner gets no grammar here, the matching question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
        pairs:[ ["il pomodoro","tomato"], ["la pianta","plant"], ["il veleno","poison"], ["l'oro","gold"] ], order:[2,0,3,1],
        good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Pomi d'oro" },
      { k:"spots" },
      { k:"p", it:"Nel Cinquecento uno scienziato italiano, Pietro Andrea Mattioli, chiama questi frutti «pomi d'oro».", en:"In the 1500s an Italian scientist, Pietro Andrea Mattioli, calls these fruits 'golden apples'." },
      { k:"p", it:"Forse i primi pomodori in Italia sono gialli, come l'oro! Da «pomo d'oro» nasce la parola «pomodoro».", en:"Maybe the first tomatoes in Italy are yellow, like gold! The word 'pomodoro' comes from 'pomo d'oro'." }
    ]},
    /* question 3 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something from the kitchen is talking.",
      clues:[ "Anch'io vengo dall'America.", "Cresco sotto terra.", "Con me fai le patatine fritte." ],
      cluesEn:[ "I come from America too.", "I grow under the ground.", "With me you make chips." ],
      opts:["il basilico","la patata","l'aglio"], ok:1, tag:"Bravissimo!",
      solved:"Sono la patata! Anche la patata arriva dall'America, come il pomodoro.", solvedEn:"I'm the potato! The potato comes from America too, like the tomato." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La prima salsa" },
      { k:"p", it:"Nel 1692, a Napoli, un cuoco scrive una ricetta nuova: la salsa di pomodoro!", en:"In 1692, in Naples, a cook writes a new recipe: tomato sauce!" },
      { k:"p", it:"Si chiama Antonio Latini. Lavora per un uomo importante, e il suo libro diventa famoso.", en:"His name is Antonio Latini. He works for an important man, and his book becomes famous." },
      { k:"p", it:"Piano piano, i napoletani mettono il pomodoro su tutto: sulla pasta e sulla pizza!", en:"Little by little, the people of Naples put tomato on everything: on pasta and on pizza!" }
    ]},
    /* question 4 · format 1 "Scegli la risposta" */
    { type:"quiz", q:"scegli", cta:"Continua", ask:"Dove scrive la sua ricetta Antonio Latini?", askEn:"Where does Antonio Latini write his recipe?",
      opts:[ { it:"A Roma", en:"In Rome" }, { it:"A Napoli", en:"In Naples" }, { it:"In Messico", en:"In Mexico" } ], ok:1,
      good:"Giusto!", bad:"Quasi!", fact:"A Napoli, nel 1692. È una delle prime ricette con il pomodoro in Europa.", factEn:"In Naples, in 1692. It's one of the first recipes with tomato in Europe." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"La pizza marinara" },
      { k:"p", it:"Una delle prime pizze con il pomodoro è la marinara: pomodoro, aglio, origano e olio.", en:"One of the first pizzas with tomato is the marinara: tomato, garlic, oregano and oil." },
      { k:"p", it:"Forse il nome viene dai marinai. Ma attenzione: sulla marinara non c'è il pesce!", en:"Maybe the name comes from the sailors. But careful: there's no fish on a marinara!" },
      { k:"fox", it:"Lo sai? I pomodori San Marzano crescono vicino al Vesuvio, nella terra del vulcano.", en:"Did you know? San Marzano tomatoes grow near Vesuvius, in the volcano's soil." }
    ]},
    { type:"end" }
  ],
  next: { it:"La Margherita", en:"A pizza for the queen?", img:"../../images/pizza-margherita.avif", pos:"50% 50%", alt:"Una pizza Margherita con pomodoro, mozzarella e foglie di basilico", credit:"Stu Spivack · CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg",
    qEn:"Red, white and green: was the most famous pizza in the world really made for a queen?" },
  disc: { it:"Il pomo d'oro", en:"The golden apple", fact:"La parola «pomodoro» viene da «pomo d'oro».", factEn:"The word 'pomodoro' comes from 'pomo d'oro', golden apple." },
  words: [ { it:"il pomodoro", en:"the tomato" }, { it:"la pianta", en:"the plant" }, { it:"il veleno", en:"the poison" }, { it:"l'oro", en:"gold" } ]
},

margherita: {
  meta: { id:"margherita", n:3, it:"La Margherita", en:"A pizza for the queen?", key:"lingualecta:pizza:margherita:v1",
    hero:"margherita", found:"lettera", kind:"object", loot:"lettera", addSay:"Aggiunta alle tue scoperte!", nextId:"forno", spotPhoto:"margherita",
    endFox:{ it:"Nello scrigno c'è una lettera… Ma è vera?", en:"There's a letter in the chest… But is it real?" },
    app:{ id:"pizza/lettera:fact", kind:"fact", icon:"lettera", lessonId:"pizza/margherita", title:"La lettera della regina",
      fact:"The famous 1889 letter thanking Raffaele Esposito for the Margherita is probably a fake, written years later. The pizza itself is older than the story.", topic:"Cultura", place:"Napoli", era:"1889", href:"/courses/pizza" } },
  warm: [
    { it:"la regina", en:"the queen", c:["#7a5aa6","#563c7d","#432f61"] },
    { it:"il re", en:"the king", c:["#3f7fa3","#1d4a6b","#163a55"] },
    { it:"la bandiera", en:"the flag", c:["#3d8a52","#286b3a","#1f532d"] },
    { it:"il basilico", en:"basil", c:["#6f9a3e","#4b7128","#3a581f"] }
  ],
  spots: [
    { x:40, y:62, side:"t", it:"il pomodoro", en:"the tomato" },
    { x:67, y:42, side:"l", it:"la mozzarella", en:"the mozzarella" },
    { x:52, y:33, side:"b", it:"il basilico", en:"the basil" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Napoli, giugno 1889" },
      { k:"photo", f:"regina" },
      { k:"p", it:"Napoli, giugno 1889. Il re Umberto e la regina Margherita sono in città.", en:"Naples, June 1889. King Umberto and Queen Margherita are in town." },
      { k:"p", it:"La storia dice che la regina vuole provare un cibo del popolo: la pizza!", en:"The story says the queen wants to try a food of the people: pizza!" }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tre pizze per la regina" },
      { k:"fig", f:"corona" },
      { k:"p", it:"Un pizzaiolo famoso, Raffaele Esposito, prepara tre pizze diverse.", en:"A famous pizza maker, Raffaele Esposito, makes three different pizzas." },
      { k:"p", it:"Alla regina piace di più una pizza con il pomodoro, la mozzarella e il basilico.", en:"The queen likes one pizza best: with tomato, mozzarella and basil." }
    ]},
    /* question 1 · format E "La volpe chiede" (fox chat inside the story) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[
        { fox:{ it:"Guarda la pizza della regina! Di che colore è?", en:"Look at the queen's pizza! What colour is it?" },
          opts:[ { it:"Rossa, bianca e verde.", en:"Red, white and green.", ok:true },
                 { it:"Gialla e nera.", en:"Yellow and black." },
                 { it:"Tutta blu.", en:"All blue." } ] },
        { fox:{ it:"Giusto! E dove vedi questi tre colori?", en:"Right! And where do you see these three colours?" },
          opts:[ { it:"Sulla bandiera italiana!", en:"On the Italian flag!", ok:true },
                 { it:"Nel mare.", en:"In the sea." },
                 { it:"Sulla luna.", en:"On the moon." } ] }
      ],
      end:{ it:"Esatto! Una pizza con i colori dell'Italia!", en:"Exactly! A pizza in Italy's colours!" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"I colori dell'Italia" },
      { k:"spots" },
      { k:"p", it:"Il pomodoro è rosso, la mozzarella è bianca e il basilico è verde.", en:"The tomato is red, the mozzarella is white and the basil is green." },
      { k:"p", it:"Esposito chiama questa pizza «Margherita», come la regina.", en:"Esposito names this pizza 'Margherita', like the queen." }
    ]},
    /* grammar slot; without grammar, the tap-the-word question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «flag».",
        toks:["Sono","i","colori","della","bandiera","italiana."], ok:4, en:"They're the colours of the Italian flag.",
        good:"Giusto! Bandiera = flag.", bad:"No: bandiera = flag." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Ma è vero?" },
      { k:"p", it:"È una bella storia. Ma per molti storici è una leggenda.", en:"It's a lovely story. But for many historians it's a legend." },
      { k:"p", it:"C'è una lettera che dice «grazie» a Esposito. Forse però è falsa: qualcuno l'ha scritta molti anni dopo.", en:"There's a letter that says 'thank you' to Esposito. But maybe it's fake: someone wrote it many years later." },
      { k:"p", it:"E i giornali del 1889? Non dicono niente della pizza.", en:"And the newspapers of 1889? They say nothing about the pizza." }
    ]},
    /* question 3 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"I giornali del 1889 raccontano la storia della pizza Margherita.", en:"The newspapers of 1889 tell the story of the Margherita pizza.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"I giornali non dicono niente. Per questo molti storici non credono alla storia.", factEn:"The newspapers say nothing. That's why many historians don't believe the story." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Prima della regina" },
      { k:"p", it:"In realtà, a Napoli una pizza con pomodoro, mozzarella e basilico c'era già prima del 1889.", en:"In fact, in Naples a pizza with tomato, mozzarella and basil already existed before 1889." },
      { k:"p", it:"Ma la regina Margherita è vera, e anche il suo viaggio a Napoli!", en:"But Queen Margherita is real, and so is her trip to Naples!" }
    ]},
    /* question 4 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"Quanti anni ha la regina Margherita nel 1889?", askEn:"How old is Queen Margherita in 1889?",
      opts:["17","37","67"], unit:"anni", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Ha 37 anni: è nata nel 1851. È la prima regina dell'Italia unita.",
      factEn:"She's 37: she was born in 1851. She's the first queen of united Italy." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Leggenda o no?" },
      { k:"photobare", f:"margherita" },
      { k:"p", it:"Oggi la Margherita è una delle pizze più famose del mondo.", en:"Today the Margherita is one of the most famous pizzas in the world." },
      { k:"fox", it:"Leggenda o no, è buonissima! E nella prossima lezione… la facciamo noi!", en:"Legend or not, it's delicious! And in the next lesson… we make it ourselves!" }
    ]},
    { type:"end" }
  ],
  next: { it:"Facciamo la pizza", en:"Let's make a pizza", img:"../../images/pizza-forno.avif", pos:"50% 60%", alt:"Un forno a legna rotondo, con il fuoco acceso e una pala", credit:"Zacatillo1 · CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Wood-fired_Pizza_Oven_at_Baronessa_Italian_Restaurant.jpg",
    qEn:"Four ingredients, a very hot oven and ninety seconds: can you make a real Neapolitan pizza?" },
  disc: { it:"La lettera della regina", en:"The queen's letter", fact:"La lettera della regina a Esposito forse è falsa.", factEn:"The queen's letter to Esposito is probably a fake." },
  words: [ { it:"la regina", en:"the queen" }, { it:"il re", en:"the king" }, { it:"la bandiera", en:"the flag" }, { it:"il basilico", en:"basil" } ]
},

forno: {
  meta: { id:"forno", n:4, it:"Facciamo la pizza", en:"Let's make a pizza", key:"lingualecta:pizza:forno:v1", last:true,
    hero:"forno", found:"pizza", kind:"recipe", loot:"pizza", addSay:"Aggiunta al tuo ricettario!", spotPhoto:"forno",
    endFox:{ it:"Che profumo! Nello scrigno c'è una ricetta…", en:"What a smell! There's a recipe in the chest…" },
    app:{ id:"pizza/pizza:recipe", kind:"recipe", recipe:"pizza-napoletana", lessonId:"pizza/forno", title:"Pizza napoletana",
      fact:"Neapolitan pizza dough has just four ingredients: flour, water, salt and yeast. In a wood-fired oven it bakes in 60 to 90 seconds.", topic:"Cultura", place:"Napoli", era:"Oggi", href:"/courses/pizza",
      image:{ src:"images/pizza-margherita.avif", alt:"A Margherita pizza with tomato, mozzarella and basil leaves", title:"Pizza Margherita", creator:"Stu Spivack", license:"CC BY-SA 2.0", sourceUrl:"https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg" } } },
  warm: [
    { it:"la farina", en:"flour", c:["#d3a656","#a77a2c","#86601f"] },
    { it:"l'impasto", en:"the dough", c:["#e0a93a","#b47d1d","#8f6214"] },
    { it:"il forno", en:"the oven", c:["#b5532e","#8c3a1d","#6e2d16"] },
    { it:"la pala", en:"the peel (pizza shovel)", c:["#8a5a32","#6b4224","#53331c"] }
  ],
  spots: [
    { x:42, y:45, side:"r", it:"il fuoco", en:"the fire" },
    { x:22, y:76, side:"r", it:"la pala", en:"the peel" },
    { x:50, y:14, side:"b", it:"la cupola", en:"the dome" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Napoli, oggi" },
      { k:"photobare", f:"pizzaiolo" },
      { k:"p", it:"Oggi a Napoli ci sono migliaia di pizzaioli. Il loro lavoro è un'arte.", en:"Today there are thousands of pizza makers in Naples. Their work is an art." },
      { k:"p", it:"Nel 2017 l'UNESCO ha detto che l'arte del pizzaiolo napoletano è patrimonio dell'umanità.", en:"In 2017 UNESCO declared the art of the Neapolitan pizza maker part of humanity's heritage." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Solo quattro ingredienti" },
      { k:"p", it:"Per l'impasto della pizza napoletana servono solo quattro ingredienti.", en:"For Neapolitan pizza dough you only need four ingredients." },
      { k:"p", it:"Quali? Attenzione: a Napoli qualcuno si arrabbia se sbagli!", en:"Which ones? Careful: in Naples someone gets angry if you get it wrong!" }
    ]},
    /* question 1 · story game "Scegli gli ingredienti": 4 right ones out of 8 */
    { type:"quiz", q:"pick", cta:"Continua", ask:"Quali sono i quattro ingredienti dell'impasto?", askEn:"Which are the four ingredients of the dough? Tap them.",
      items:[ { k:"farina", it:"la farina", en:"flour", ok:1 }, { k:"uova", it:"le uova", en:"eggs", why:"Niente uova! Nell'impasto della pizza non ci sono.", whyEn:"No eggs! There are none in pizza dough." },
              { k:"acqua", it:"l'acqua", en:"water", ok:1 }, { k:"burro", it:"il burro", en:"butter", why:"Niente burro: la pizza napoletana non lo usa.", whyEn:"No butter: Neapolitan pizza doesn't use it." },
              { k:"sale", it:"il sale", en:"salt", ok:1 }, { k:"latte", it:"il latte", en:"milk", why:"Niente latte: solo acqua.", whyEn:"No milk: just water." },
              { k:"lievito", it:"il lievito", en:"yeast", ok:1 }, { k:"zucchero", it:"lo zucchero", en:"sugar", why:"Niente zucchero! A Napoli qualcuno si arrabbia.", whyEn:"No sugar! Someone in Naples would get angry." } ],
      fact:"Ecco i quattro ingredienti: la farina, l'acqua, il sale e il lievito. Niente di più!",
      factEn:"Here are the four ingredients: flour, water, salt and yeast. Nothing more!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"L'impasto" },
      { k:"fig", f:"impasto" },
      { k:"p", it:"Mescola la farina con l'acqua, il sale e un po' di lievito. Poi impasta con le mani.", en:"Mix the flour with the water, the salt and a little yeast. Then knead with your hands." },
      { k:"p", it:"L'impasto deve riposare per molte ore: cresce piano piano.", en:"The dough has to rest for many hours: it rises slowly." },
      { k:"p", it:"Poi il pizzaiolo allarga la pizza con le mani. Niente mattarello!", en:"Then the pizza maker stretches the pizza with his hands. No rolling pin!" }
    ]},
    /* grammar slot; without grammar, the listening question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"ascolta", cta:"Continua",
        line:"Il pizzaiolo allarga la pizza con le mani.", before:"Il pizzaiolo allarga la pizza con le", after:".", en:"The pizza maker stretches the pizza with his hands.",
        opts:["mani","piedi","pale"], ok:0,
        good:"Giusto! Hai sentito bene.", bad:"No: con le mani.", skipped:"Nessun problema! Era: con le mani." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il forno a legna" },
      { k:"spots" },
      { k:"p", it:"Sopra la pizza mette il pomodoro, la mozzarella, il basilico e un filo d'olio.", en:"On the pizza he puts tomato, mozzarella, basil and a drizzle of oil." },
      { k:"p", it:"Poi la mette sulla pala e la fa scivolare nel forno. Il forno a legna è caldissimo!", en:"Then he puts it on the peel and slides it into the oven. The wood-fired oven is very, very hot!" }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Quanti gradi ci sono nel forno a legna?", askEn:"How many degrees is it in the wood-fired oven?",
      min:0, max:600, step:10, start:200, truth:485, near:40, per:50, unit:"gradi", legend:"= 50 gradi", pre:"circa ", aria:"Quanti gradi?",
      fact:"Circa 485 gradi! Il forno di casa, invece, arriva a circa 250 gradi.", factEn:"About 485 degrees! A home oven, on the other hand, only gets to about 250 degrees." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Velocissima!" },
      { k:"p", it:"Con questo calore, la pizza è pronta in un minuto, un minuto e mezzo.", en:"With this heat, the pizza is ready in a minute, a minute and a half." },
      { k:"p", it:"Il pizzaiolo la gira con la pala, così cuoce bene da tutte le parti.", en:"The pizza maker turns it with the peel, so it cooks well on every side." }
    ]},
    /* question 4 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"Nel forno a legna la pizza è pronta in circa novanta", after:".", en:"In the wood-fired oven the pizza is ready in about ninety …",
      opts:["minuti","secondi","ore"], ok:1,
      good:"Giusto! Novanta secondi.", bad:"No: novanta secondi!", say:"Nel forno a legna la pizza è pronta in circa novanta secondi.", sayEn:"In the wood-fired oven the pizza is ready in about ninety seconds." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Buon appetito!" },
      { k:"photobare", f:"damichele" },
      { k:"p", it:"Ecco la pizza: morbida al centro, con il bordo alto e un po' bruciacchiato.", en:"Here's the pizza: soft in the middle, with a high, slightly charred edge." },
      { k:"p", it:"Mangiala subito, con coltello e forchetta… o piegata a portafoglio, come nel Settecento!", en:"Eat it straight away, with a knife and fork… or folded like a wallet, as in the 1700s!" },
      { k:"fox", it:"Bravo! Ora sei un vero pizzaiolo.", en:"Well done! Now you're a real pizza maker." }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { it:"La pizza napoletana", en:"The Neapolitan pizza recipe", fact:"Quattro ingredienti per l'impasto e novanta secondi nel forno a legna.", factEn:"Four ingredients for the dough and ninety seconds in the wood-fired oven." },
  words: [ { it:"la farina", en:"flour" }, { it:"l'impasto", en:"the dough" }, { it:"il forno", en:"the oven" }, { it:"la pala", en:"the peel (pizza shovel)" } ]
}
};

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "casa":"home, house", "dopo":"after, later", "ventiquattro":"twenty-four", "marco":"Marco (a name)", "libro":"book", "pasta":"pasta", "italia":"Italy", "nata":"born",
  "spaghetti":"spaghetti", "scrive":"writes (scrivere)", "paese":"town, village; country", "mangiano":"they eat",
  "hanno":"they have (quanti anni hanno? = how old are they?)", "nessuno":"no one", "comincia":"begins, starts", "città":"city, town", "napoli":"Naples",
  "verdi":"green", "ad":"to (before a vowel)", "sole":"sun", "ora":"now", "mani":"hands", "dieci":"ten", "re":"king", "dita":"fingers",
  "va":"goes (va bene = it's fine, goes well)", "diventa":"becomes (diventare)", "mare":"sea", "foto":"photo", "stelle":"stars", "anno":"year", "mano":"hand",
  "farina":"flour", "d'":"of (before a vowel)", "tu":"you", "io":"I", "roma":"Rome", "cinquanta":"fifty (gli anni Cinquanta = the 1950s)", "uova":"eggs", "sale":"salt",
  "olio":"oil", "minuti":"minutes", "pronta":"ready", "sa":"knows", "viene":"comes", "uomini":"men", "sulla":"on the", "bene":"well", "bravo":"well done!",
  "caffè":"coffee", "calda":"hot, warm", "dice":"says (dire = to say)", "fa":"makes, does (fa scivolare = slides)", "falso":"false", "hai":"you have (avere)",
  "lavoro":"work, job", "nessun":"no (nessun problema = no problem)", "pane":"bread", "perché":"why; because", "pizza":"pizza", "problema":"problem",
  "sentito":"heard (sentire)", "sera":"evening", "tocca":"tap! touch! (toccare)", "abitanti":"inhabitants", "agosto":"August", "alle":"at (the)",
  "antartide":"Antarctica", "aprile":"April", "are":"(-are verbs)", "arrivati":"arrived", "baffi":"whiskers", "bambini":"children", "bambino":"child",
  "bosco":"wood, forest", "caccia":"hunts", "cacciano":"they hunt", "calcio":"football", "cammina":"walks", "camminano":"they walk", "campo":"field",
  "capodanno":"New Year's Day", "cento":"a hundred", "chiuso":"closed", "classe":"class", "com'":"how (com'è = how is)", "criniera":"mane", "curiosi":"curious",
  "data":"date", "denta":"(wrong form: denti)", "dente":"tooth", "dicembre":"December", "diciannove":"nineteen", "diciassette":"seventeen", "diciotto":"eighteen",
  "dodici":"twelve", "domani":"tomorrow", "domenica":"Sunday", "dormire":"to sleep", "dormono":"they sleep", "duemila":"two thousand", "elefanti":"elephants",
  "euro":"euros", "faccia":"face", "febbraio":"February", "femminile":"feminine", "gennaio":"January", "giocatori":"players", "giorni":"days", "giovedì":"Thursday",
  "giugno":"June", "grotte":"caves", "has":"(English: ha)", "have":"(English: hanno)", "ieri":"yesterday", "intelligenti":"clever", "is":"(English: è)", "letto":"bed",
  "luglio":"July", "luna":"moon", "lunedì":"Monday", "lupi":"wolves", "maggio":"May", "mangiare":"to eat", "mangiavano":"they ate, used to eat", "mangio":"I eat",
  "martedì":"Tuesday", "marzo":"March", "maschile":"masculine", "mattina":"morning", "meno":"less, minus", "mercoledì":"Wednesday", "mesi":"months", "metro":"metre",
  "mezza":"half (e mezza = half past)", "mezzogiorno":"midday", "mia":"my", "mille":"a thousand", "millennio":"millennium", "mucca":"cow", "muso":"muzzle, snout",
  "natale":"Christmas", "nelle":"in the", "nevica":"it snows", "nonna":"grandmother", "novanta":"ninety", "nove":"nine", "novembre":"November", "numero":"number",
  "ore":"hours", "orsi":"bears", "orso":"bear", "ottanta":"eighty", "ottobre":"October", "parte":"part; leaves", "pecore":"sheep (many)", "pesce":"fish",
  "piccolo":"small", "pipistrelli":"bats", "plurale":"plural", "pranziamo":"we have lunch", "primo":"first", "proboscide":"trunk", "quand'":"when (quand'è = when is)",
  "quante":"how many", "quaranta":"forty", "quattordici":"fourteen", "quattromila":"four thousand", "quattromille":"(not a word: quattromila)", "quindici":"fifteen",
  "ragno":"spider", "rotta":"broken", "sabato":"Saturday", "scusa":"sorry, excuse me", "sedici":"sixteen", "sessanta":"sixty", "settanta":"seventy",
  "settembre":"September", "settimana":"week", "squadra":"team", "stata":"been (è stata trovata = was found)", "studenti":"students", "tomba":"tomb",
  "trecento":"three hundred", "tredici":"thirteen", "tremila":"three thousand", "treno":"train", "trenta":"thirty", "trentotto":"thirty-eight", "trovata":"found",
  "uccello":"bird", "undici":"eleven", "vacanza":"holiday", "vado":"I go", "vanno":"they go", "vedi":"you see (vedere)", "venerdì":"Friday", "venti":"twenty",
  "venticinque":"twenty-five", "ventuno":"twenty-one", "vivo":"I live", "vivono":"they live", "zanni":"(wrong form: zanne)", "pizze":"pizzas", "forno":"oven",
  "porta":"gate, door", "pomodoro":"tomato", "loro":"them, they", "pomodori":"tomatoes", "gialli":"yellow", "cuoco":"cook", "uomo":"man",
  "san":"Saint (San Marzano: a town near Naples)", "margherita":"Margherita (a name; also a daisy)", "prepara":"makes, prepares (preparare)", "alla":"to the",
  "mozzarella":"mozzarella", "grazie":"thank you", "noi":"we, us", "mette":"puts (mettere = to put)", "gradi":"degrees", "cuoce":"cooks, bakes (cuocere)",
  "zucchero":"sugar", "case":"houses", "nera":"black", "riso":"rice", "me":"me", "nell'":"in the"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare", "mette":"mettere", "prepara":"preparare",
  "cuoce":"cuocere"
});
const PHRASES = ["port'alba","lo sai","che cosa","c'è","c'era","per strada","in piedi","per questo","pomi d'oro","pomo d'oro","piano piano","un po'","buon appetito","un filo d'olio","di più","in realtà","forse però","patrimonio dell'umanità","da tutte le parti"];
/* Words that can't be added to My Words: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set(["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "napoli", "europa", "port'alba", "alexandre", "dumas", "messico", "italia", "america", "cina", "pietro", "andrea", "mattioli", "antonio", "latini", "san", "marzano", "vesuvio", "umberto", "margherita", "raffaele", "esposito", "unesco", "roma", "tomatl"]);
/* Small words whose meaning depends on the sentence (come, per, che…): saved with their sentence and practised only inside it. */
const CTX = new Set(["cos'", "che cosa", "in", "e", "ed", "ma", "nella", "nel", "nei", "a", "al", "di", "con", "del", "della", "dell'", "dei", "dai", "dalla", "dall'", "da", "su", "sul", "sulla", "per", "che", "non", "così", "si", "c'", "all'", "tra", "come", "più", "sua", "suo", "o", "ogni", "solo", "già", "ancora", "molto", "poi", "quando", "dove", "anche", "lì", "li", "lo", "la", "ne", "invece", "prima", "intanto", "ecco", "allora", "forse", "tanto", "tanta", "tante", "tanti", "mentre", "però", "sopra", "alla", "dalla", "d'", "vicino", "quasi", "subito"]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  venditore:{ src:"../../images/pizza-venditore-1858.avif", alt:"Una stampa antica a colori: un venditore di pizze con il cappello e una sciarpa, dietro un tavolo con le pizze, un coltello e una lanterna", pos:"50% 8%", cap:"Il pizzaiuolo, da «Usi e costumi di Napoli», 1858.", credit:"Francesco De Bourcard · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:BOURCARD(1858)_p2.172_-_IL_PIZZAIUOLO.jpg" },
  sanmarzano:{ src:"../../images/pizza-sanmarzano.avif", alt:"Pomodori lunghi su una pianta: alcuni sono rossi, altri ancora verdi", pos:"50% 30%", cap:"Pomodori San Marzano sulla pianta.", credit:"Goldlocki", license:"GFDL", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg" },
  margherita:{ src:"../../images/pizza-margherita.avif", alt:"Una pizza Margherita con pomodoro, mozzarella e foglie di basilico", pos:"50% 50%", cap:"Una pizza Margherita.", credit:"Stu Spivack", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg" },
  regina:{ src:"../../images/pizza-regina.avif", alt:"Una vecchia foto in bianco e nero: la regina Margherita con una corona di perle e tante collane", pos:"50% 20%", cap:"La regina Margherita di Savoia, nell'Ottocento.", credit:"H. Le Lieure · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Queen_Margharitha_di_Savoia.jpg" },
  pizzaiolo:{ src:"../../images/pizza-pizzaiolo.avif", alt:"Un pizzaiolo con il cappello bianco mette la pizza nel forno a legna con una lunga pala", pos:"50% 40%", cap:"Un pizzaiolo al forno a legna.", credit:"Dimitri Neyt · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Pizza_in_oven.jpg" },
  damichele:{ src:"../../images/pizza-da-michele.avif", alt:"Una pizza napoletana vista dall'alto: pomodoro, mozzarella, una foglia di basilico e il bordo alto con macchie scure", pos:"50% 50%", cap:"Una pizza dell'Antica Pizzeria da Michele, a Napoli.", credit:"Leandro Neumann Ciuffo", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:La_vera_pizza_Napolitana_(319020748).jpg" },
  forno:{ src:"../../images/pizza-forno.avif", alt:"Un forno a legna rotondo con piccole piastrelle rosse, il fuoco acceso dentro e una pala di metallo", pos:"50% 45%", cap:"Un forno a legna per la pizza.", credit:"Zacatillo1", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Wood-fired_Pizza_Oven_at_Baronessa_Italian_Restaurant.jpg" }
};

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* lesson 1: a street of old Naples, with Vesuvius behind */
  vicolo: ()=>`<div class="fig venice"><svg viewBox="0 0 400 240" role="img" aria-label="Disegno: una strada stretta di Napoli nel Settecento, con le case alte, i panni stesi, le persone e il Vesuvio sullo sfondo.">
    <defs>
      <linearGradient id="vcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b86a"/><stop offset=".6" stop-color="#f8d9a6"/><stop offset="1" stop-color="#fbe9cc"/></linearGradient>
      <linearGradient id="vcRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e7a66"/><stop offset="1" stop-color="#5e4e40"/></linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#vcSky)"/>
    <path d="M140 120 L188 62 Q198 54 206 62 L222 80 L232 72 L262 120Z" fill="#8c7a8e" opacity=".75"/>
    <path d="M196 58 Q190 40 202 30 Q196 18 210 10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <path d="M0 0 H120 V240 H0Z" fill="#d98c5a"/><path d="M120 20 L150 30 V240 H120Z" fill="#b8693f"/>
    <path d="M400 0 H284 V240 H400Z" fill="#e7b25e"/><path d="M284 26 L252 36 V240 H284Z" fill="#c48a3a"/>
    <g fill="#5a3b2a"><rect x="20" y="30" width="22" height="34" rx="2"/><rect x="70" y="30" width="22" height="34" rx="2"/><rect x="20" y="96" width="22" height="34" rx="2"/><rect x="70" y="96" width="22" height="34" rx="2"/>
      <rect x="306" y="36" width="22" height="32" rx="2"/><rect x="356" y="36" width="22" height="32" rx="2"/><rect x="306" y="100" width="22" height="32" rx="2"/><rect x="356" y="100" width="22" height="32" rx="2"/></g>
    <g fill="#f4e3c8" opacity=".9"><rect x="16" y="64" width="30" height="5"/><rect x="66" y="64" width="30" height="5"/><rect x="302" y="68" width="30" height="5"/><rect x="352" y="68" width="30" height="5"/></g>
    <path d="M120 70 Q200 92 284 76" fill="none" stroke="#6b5444" stroke-width="1.4"/>
    <g><path d="M140 75 h14 v18 h-14z" fill="#fff"/><path d="M166 80 h12 v15 h-12z" fill="#3f7fa3"/><path d="M196 84 h16 v20 h-16z" fill="#c4452f"/><path d="M226 82 h12 v14 h-12z" fill="#f2d36d"/><path d="M252 79 h14 v17 h-14z" fill="#fff"/></g>
    <path d="M150 240 L182 128 H222 L254 240Z" fill="url(#vcRoad)"/>
    <g stroke="#4d3f33" stroke-width="1" opacity=".5"><path d="M176 170 H228 M168 200 H236"/></g>
    <g transform="translate(176 150)"><circle cx="0" cy="0" r="6" fill="#7a4d29"/><path d="M-7 8 Q0 2 7 8 L6 34 H-6Z" fill="#3f6f8a"/><path d="M-6 34 v14 M6 34 v14" stroke="#3a2a1e" stroke-width="3"/></g>
    <g transform="translate(232 158)"><circle cx="0" cy="0" r="6" fill="#8a5a32"/><path d="M-8 8 Q0 2 8 8 L9 38 H-9Z" fill="#a8432a"/></g>
    <g transform="translate(206 176)"><circle cx="0" cy="0" r="7" fill="#7a4d29"/><path d="M-6 -6 Q0 -14 6 -6Z" fill="#c4452f"/><path d="M-9 9 Q0 2 9 9 L8 40 H-8Z" fill="#f4e3c8"/>
      <ellipse cx="18" cy="16" rx="12" ry="4" fill="#e8b76a" stroke="#b47d1d"/><path d="M8 18 L-2 26" stroke="#7a4d29" stroke-width="3" stroke-linecap="round"/></g>
  </svg><div class="cap">Una strada di Napoli nel Settecento, sotto il Vesuvio.</div></div>`,
  /* lesson 1: how the pizza is folded "a portafoglio" */
  piega: ()=>`<div class="fig fold">${[["","la pizza","the pizza"],["half","in due","in half"],["quarter","in quattro","in four"]].map(([k,it,en],i)=>`<div class="fd" style="animation-delay:${.1+i*.35}s">
      <svg viewBox="0 0 100 100" aria-hidden="true">${k===""?`<circle cx="50" cy="50" r="40" fill="#e9b86a"/><circle cx="50" cy="50" r="33" fill="#f6d98f"/><g fill="#fff6dc"><circle cx="40" cy="42" r="6"/><circle cx="60" cy="56" r="7"/><circle cx="46" cy="64" r="5"/></g>`
        : k==="half"?`<path d="M10 58 A40 40 0 0 0 90 58Z" fill="#e9b86a"/><path d="M17 58 A33 33 0 0 0 83 58Z" fill="#f6d98f"/><path d="M10 58 H90" stroke="#c98a3a" stroke-width="3" stroke-linecap="round"/>`
        : `<path d="M22 30 L22 78 A48 48 0 0 0 70 30Z" fill="#e9b86a"/><path d="M28 36 L28 72 A40 40 0 0 0 64 36Z" fill="#f6d98f"/><path d="M22 30 H70 M22 30 V78" stroke="#c98a3a" stroke-width="3" stroke-linecap="round"/><rect x="44" y="64" width="34" height="22" rx="4" fill="#8a5a32" opacity=".0"/>`}</svg>
      <b data-say="${esc(it)}">${words(it)}</b><span class="le">${en}</span></div>${i<2?'<span class="farr" aria-hidden="true">→</span>':""}`).join("")}</div>`,
  /* lesson 2: the tomato's journey, from Mexico to Spain to Naples */
  rotta: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Una mappa: il pomodoro parte dal Messico, attraversa l'oceano con una nave spagnola, arriva in Spagna e poi a Napoli.">
    <rect width="400" height="220" rx="14" fill="#cfe3ee"/>
    <g fill="#e9dcc0" stroke="#c9b892" stroke-width="1.2" stroke-linejoin="round">
      <path d="M10 40 Q40 20 80 34 Q110 44 104 70 Q96 96 112 120 Q124 140 110 164 Q96 186 74 176 Q60 150 52 128 Q40 104 22 92 Q6 72 10 40Z"/>
      <path d="M262 74 Q258 56 276 52 Q290 40 312 44 Q340 30 372 34 Q398 36 398 50 L398 76 Q384 80 370 76 Q356 72 344 70 L330 68 Q318 70 304 74 Q298 92 282 98 Q264 96 262 74Z"/>
      <path d="M326 68 L338 66 Q342 78 352 90 Q362 100 372 102 L380 106 Q378 112 370 112 L366 114 L370 124 Q366 132 358 130 L352 118 Q342 108 334 96 Q326 82 326 68Z"/>
      <path d="M346 138 L362 134 L358 146 Q350 148 346 138Z"/>
    </g>
    <path d="M86 120 C150 104 210 84 276 80" fill="none" stroke="#a8432a" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
    <path d="M278 80 C300 88 330 100 352 110" fill="none" stroke="#a8432a" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
    <g fill="#a8432a"><circle cx="84" cy="120" r="6"/><circle cx="278" cy="80" r="5"/><circle cx="352" cy="110" r="6"/></g>
    <g transform="translate(180 82)"><path d="M-18 14 H18 L12 22 H-12Z" fill="#6b4224"/><path d="M0 -14 V14" stroke="#4d3a2a" stroke-width="2"/><path d="M1 -12 L14 6 H1Z" fill="#fff"/><path d="M-1 -8 L-12 8 H-1Z" fill="#f4e3c8"/><path d="M0 -14 l7 3 l-7 3" fill="#c4452f"/></g>
    <g transform="translate(66 96) scale(.9)"><circle cx="0" cy="0" r="9" fill="#d9463b"/><path d="M-5 -8 l5 3 l5 -3 l-2 5 h-6z" fill="#3f8a3a"/></g>
    <g font-family="inherit" font-size="13" font-weight="700" fill="#3d342e">
      <text x="40" y="146">Messico</text><text x="262" y="116">Spagna</text><text x="300" y="150">Napoli</text>
    </g>
    <path d="M322 144 Q338 136 348 116" fill="none" stroke="#3d342e" stroke-width="1" opacity=".5"/>
    <text x="150" y="124" font-size="11" fill="#5a4b40" font-style="italic">l'oceano</text>
  </svg><div class="cap">Il viaggio del pomodoro, nel Cinquecento.</div></div>`,
  /* lesson 3: the royal visit, 1889 */
  corona: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: una corona d'oro sopra una pizza con i tre colori della bandiera italiana, verde, bianco e rosso.">
    <defs><linearGradient id="crG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d77a"/><stop offset="1" stop-color="#c08f2c"/></linearGradient></defs>
    <rect width="400" height="200" rx="14" fill="#f7efe2"/>
    <g opacity=".9"><rect x="0" y="0" width="133" height="200" fill="#e3f0e3"/><rect x="267" y="0" width="133" height="200" fill="#f8e1dd"/></g>
    <ellipse cx="200" cy="148" rx="104" ry="34" fill="#e9b86a"/><ellipse cx="200" cy="144" rx="90" ry="26" fill="#d9463b"/>
    <g fill="#fffaf0"><ellipse cx="170" cy="140" rx="16" ry="7"/><ellipse cx="216" cy="150" rx="18" ry="7"/><ellipse cx="236" cy="136" rx="12" ry="5"/><ellipse cx="190" cy="154" rx="11" ry="4.6"/></g>
    <g fill="#3f8a3a"><path d="M196 134 q8 -8 16 0 q-8 6 -16 0z"/><path d="M152 148 q8 -8 16 0 q-8 6 -16 0z"/><path d="M240 150 q8 -8 16 0 q-8 6 -16 0z"/></g>
    <g transform="translate(200 60)">
      <path d="M-52 34 L-58 -14 L-30 10 L0 -26 L30 10 L58 -14 L52 34Z" fill="url(#crG)" stroke="#9a6d1d" stroke-width="2" stroke-linejoin="round"/>
      <rect x="-54" y="30" width="108" height="14" rx="4" fill="#d9a93e" stroke="#9a6d1d" stroke-width="2"/>
      <g><circle cx="0" cy="-28" r="6" fill="#fff"/><circle cx="-58" cy="-16" r="5" fill="#fff"/><circle cx="58" cy="-16" r="5" fill="#fff"/></g>
      <circle cx="-26" cy="37" r="4" fill="#2f7a3b"/><circle cx="0" cy="37" r="4.6" fill="#c4452f"/><circle cx="26" cy="37" r="4" fill="#2f7a3b"/>
    </g>
    <text x="200" y="194" text-anchor="middle" font-size="12" fill="#5a4b40" font-style="italic">Napoli · 1889</text>
  </svg><div class="cap">Una pizza per la regina?</div></div>`,
  /* lesson 4: the dough */
  impasto: ()=>`<div class="fig" style="background:linear-gradient(#f7efe2,#fffaf2)"><svg viewBox="0 0 400 190" role="img" aria-label="Un tavolo di legno con la farina, una palla di impasto e un panno: l'impasto riposa.">
    <rect x="0" y="120" width="400" height="70" fill="#c99a62"/><path d="M0 120 H400" stroke="#a87a45" stroke-width="3"/>
    <g stroke="#b88a52" stroke-width="1.2" opacity=".6"><path d="M0 146 H400 M0 168 H400"/></g>
    <path d="M30 128 Q60 104 100 112 Q130 118 140 130 Z" fill="#fbf6ea"/><g fill="#fff"><circle cx="70" cy="114" r="2"/><circle cx="96" cy="118" r="1.6"/><circle cx="54" cy="122" r="1.4"/></g>
    <ellipse cx="208" cy="122" rx="62" ry="10" fill="#000" opacity=".1"/>
    <path d="M150 120 Q150 70 208 70 Q266 70 266 120Z" fill="#f4e4c2"/><path d="M166 96 Q190 80 214 84" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <g transform="translate(290 70)">
      <ellipse cx="40" cy="52" rx="44" ry="6" fill="#000" opacity=".1"/>
      <path d="M2 18 H78 Q76 50 40 52 Q4 50 2 18Z" fill="#b5532e"/><path d="M8 30 Q40 40 72 30" fill="none" stroke="#8c3a1d" stroke-width="1.4" opacity=".6"/>
      <path d="M-2 18 Q40 4 82 18 Q84 24 78 22 Q40 12 2 22 Q-4 24 -2 18Z" fill="#fff"/>
      <g fill="#c4452f"><rect x="8" y="12" width="7" height="7"/><rect x="24" y="9" width="7" height="7"/><rect x="40" y="8" width="7" height="7"/><rect x="56" y="9" width="7" height="7"/><rect x="70" y="13" width="6" height="6"/></g>
      <path d="M2 22 L-4 34 L6 30Z M78 22 L86 32 L76 30Z" fill="#fff"/>
    </g>
    <g font-size="12" fill="#5a4b40" font-style="italic"><text x="44" y="156">la farina</text><text x="182" y="156">l'impasto</text><text x="298" y="156">riposa…</text></g>
  </svg></div>`
};

/* small drawings for the "pick the right ones" question */
Object.assign(ING, {
  farina:`<svg viewBox="0 0 80 60"><path d="M24 14 Q40 8 56 14 L60 52 Q40 58 20 52Z" fill="#efe6d2" stroke="#c9b892" stroke-width="1.4"/><path d="M24 14 Q32 20 40 14 Q48 20 56 14" fill="none" stroke="#c9b892" stroke-width="1.4"/><path d="M30 30 h20 M30 36 h20" stroke="#b8a37a" stroke-width="2" stroke-linecap="round"/><path d="M14 54 Q20 46 28 54Z" fill="#fff" stroke="#e0d6c2"/></svg>`,
  acqua:`<svg viewBox="0 0 80 60"><path d="M26 10 H54 L50 54 H30Z" fill="#dcefff" stroke="#9ec3e0" stroke-width="1.4"/><path d="M28 26 H52 L50 52 H30Z" fill="#8cc4ec" opacity=".8"/><path d="M33 30 v16" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-linecap="round"/></svg>`,
  sale:`<svg viewBox="0 0 80 60"><path d="M30 16 Q40 8 50 16 V20 H30Z" fill="#b9c2c9"/><rect x="28" y="20" width="24" height="34" rx="6" fill="#f6f8fa" stroke="#c9d3dc" stroke-width="1.4"/><g fill="#9aa6b0"><circle cx="36" cy="14" r="1.1"/><circle cx="40" cy="12.6" r="1.1"/><circle cx="44" cy="14" r="1.1"/></g><path d="M33 26 v20" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><g fill="#fff" stroke="#d6dde3" stroke-width=".8"><rect x="58" y="44" width="4" height="4"/><rect x="63" y="48" width="3.4" height="3.4"/><rect x="56" y="50" width="3" height="3"/></g></svg>`,
  lievito:`<svg viewBox="0 0 80 60"><path d="M22 26 L46 18 L62 26 L38 34Z" fill="#f3e2b8"/><path d="M22 26 L38 34 V50 L22 42Z" fill="#d9bf86"/><path d="M38 34 L62 26 V42 L38 50Z" fill="#e8d29e"/><g fill="#c9ab6c" opacity=".7"><circle cx="30" cy="38" r="1.3"/><circle cx="48" cy="40" r="1.2"/><circle cx="54" cy="34" r="1.1"/><circle cx="42" cy="26" r="1.2"/></g></svg>`,
  uova:`<svg viewBox="0 0 80 60"><ellipse cx="30" cy="34" rx="14" ry="18" fill="#f6ead8" stroke="#d6c3a6" stroke-width="1.4"/><ellipse cx="52" cy="36" rx="13" ry="16" fill="#efdcc0" stroke="#d1b58f" stroke-width="1.4"/><path d="M24 24 Q27 20 31 20" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
  burro:`<svg viewBox="0 0 80 60"><path d="M14 34 L44 24 L68 32 L38 42Z" fill="#fff1a8"/><path d="M14 34 L38 42 V52 L14 44Z" fill="#f1d36a"/><path d="M38 42 L68 32 V42 L38 52Z" fill="#f7e28a"/><path d="M8 48 H72" stroke="#c9d3dc" stroke-width="3" stroke-linecap="round"/></svg>`,
  latte:`<svg viewBox="0 0 80 60"><path d="M32 6 H48 V14 L54 22 V54 H26 V22 L32 14Z" fill="#fff" stroke="#c9d3dc" stroke-width="1.4"/><rect x="31" y="4" width="18" height="5" rx="1.5" fill="#3f7fa3"/><rect x="26" y="30" width="28" height="12" fill="#cfe4f3"/><path d="M30 26 v24" stroke="#eef3f7" stroke-width="2.4"/></svg>`,
  zucchero:`<svg viewBox="0 0 80 60"><g stroke="#d6dde3" stroke-width="1.2"><path d="M16 34 L30 28 L42 34 L28 40Z" fill="#fff"/><path d="M16 34 L28 40 V52 L16 46Z" fill="#eef2f5"/><path d="M28 40 L42 34 V46 L28 52Z" fill="#f7f9fb"/><path d="M38 22 L52 16 L64 22 L50 28Z" fill="#fff"/><path d="M38 22 L50 28 V40 L38 34Z" fill="#eef2f5"/><path d="M50 28 L64 22 V34 L50 40Z" fill="#f7f9fb"/></g></svg>`
});

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"portafoglio": {"words": [["la pizza", "pizza"], ["il venditore", "the seller"], ["il portafoglio", "the wallet"], ["la strada", "the street"], ["il coltello", "the knife"], ["il cappello", "the cap"], ["il forno", "the oven"], ["povero", "poor"]], "sents": [{"it": "Il venditore piega la pizza come un portafoglio.", "en": "The seller folds the pizza like a wallet.", "gap": "portafoglio", "opts": ["portafoglio", "cappello", "coltello"]}, {"it": "La pizza costa poco e piace a tutti.", "en": "Pizza costs little and everyone likes it.", "gap": "poco", "opts": ["poco", "tanto", "niente"]}, {"it": "Molte persone sono povere e mangiano per strada.", "en": "Many people are poor and eat in the street.", "gap": "strada", "opts": ["strada", "casa", "scuola"]}, {"it": "Il venditore taglia la pizza con il coltello.", "en": "The seller cuts the pizza with the knife.", "gap": "coltello", "opts": ["coltello", "cappello", "forno"]}], "order": [{"it": "La pizza costa poco.", "en": "Pizza costs little."}, {"it": "Il venditore vende la pizza.", "en": "The seller sells pizza.", "trap": "vendono"}], "gram": [{"a": "", "b": "pizza è piccola.", "ok": "La", "choices": ["Il", "La"], "en": "The pizza is small.", "why": "Pizza is feminine: la."}, {"a": "", "b": "venditore ha un cappello.", "ok": "Il", "choices": ["Il", "La"], "en": "The seller has a cap.", "why": "Venditore is masculine: il."}, {"a": "Molte persone", "b": "per strada.", "ok": "mangiano", "choices": ["mangia", "mangiano"], "en": "Many people eat in the street.", "why": "Persone is plural: mangiano."}, {"a": "Il venditore", "b": "la pizza in quattro.", "ok": "piega", "choices": ["piega", "piegano"], "en": "The seller folds the pizza in four.", "why": "One seller: piega."}], "photo": {"tessere": [{"p": "venditore", "opts": ["un venditore", "un re", "un marinaio"], "ok": 0, "fact": "È un venditore di pizze, a Napoli, nel 1858.", "en": "It's a pizza seller, in Naples, in 1858."}, {"p": "margherita", "opts": ["la pizza", "la pasta", "il pane"], "ok": 0, "fact": "È la pizza, con pomodoro, mozzarella e basilico.", "en": "It's pizza, with tomato, mozzarella and basil."}], "quale": [{"ask": "il venditore di pizze", "photos": ["sanmarzano", "venditore", "forno"], "ok": 1}, {"ask": "la pizza", "photos": ["forno", "sanmarzano", "margherita"], "ok": 2}], "tocca": [{"p": "venditore", "ask": "Tocca il coltello!", "en": "Tap the knife!", "x": [30, 50], "y": [34, 58], "at": [40, 46], "label": "il coltello"}, {"p": "venditore", "ask": "Tocca il cappello!", "en": "Tap the cap!", "x": [56, 78], "y": [0, 14], "at": [66, 5], "label": "il cappello"}]}}, "pomodoro": {"words": [["il pomodoro", "the tomato"], ["la pianta", "the plant"], ["il veleno", "the poison"], ["l'oro", "gold"], ["la foglia", "the leaf"], ["la salsa", "the sauce"], ["il cuoco", "the cook"], ["la patata", "the potato"]], "sents": [{"it": "Il pomodoro non è italiano: viene dall'America.", "en": "The tomato isn't Italian: it comes from America.", "gap": "America", "opts": ["America", "Cina", "Spagna"]}, {"it": "Per molti anni è solo una bella pianta.", "en": "For many years it's just a pretty plant.", "gap": "pianta", "opts": ["pianta", "pizza", "casa"]}, {"it": "Nel 1692 un cuoco scrive la ricetta della salsa di pomodoro.", "en": "In 1692 a cook writes the recipe for tomato sauce.", "gap": "cuoco", "opts": ["cuoco", "re", "marinaio"]}, {"it": "Sulla marinara non c'è il pesce.", "en": "There's no fish on a marinara.", "gap": "pesce", "opts": ["pesce", "pomodoro", "olio"]}], "order": [{"it": "Il pomodoro viene dall'America.", "en": "The tomato comes from America.", "trap": "vengono"}, {"it": "Molte persone hanno paura.", "en": "Many people are afraid."}], "gram": [{"a": "", "b": "pomodoro è rosso.", "ok": "Il", "choices": ["Il", "La"], "en": "The tomato is red.", "why": "Pomodoro is masculine: il."}, {"a": "", "b": "pianta è bella.", "ok": "La", "choices": ["Il", "La"], "en": "The plant is pretty.", "why": "Pianta is feminine: la."}, {"a": "I primi pomodori", "b": "gialli.", "ok": "sono", "choices": ["è", "sono"], "en": "The first tomatoes are yellow.", "why": "Pomodori is plural: sono."}, {"a": "Molte persone", "b": "paura.", "ok": "hanno", "choices": ["ha", "hanno"], "en": "Many people are afraid.", "why": "Persone is plural: hanno."}], "photo": {"tessere": [{"p": "sanmarzano", "opts": ["i pomodori", "le patate", "le mele"], "ok": 0, "fact": "Sono pomodori San Marzano, lunghi e rossi.", "en": "They're San Marzano tomatoes, long and red."}], "quale": [{"ask": "i pomodori", "photos": ["venditore", "sanmarzano", "forno"], "ok": 1}], "tocca": [{"p": "sanmarzano", "ask": "Tocca un pomodoro verde!", "en": "Tap a green tomato!", "x": [64, 96], "y": [40, 74], "at": [79, 56], "label": "il pomodoro verde"}]}}, "margherita": {"words": [["la regina", "the queen"], ["il re", "the king"], ["la bandiera", "the flag"], ["il basilico", "basil"], ["la mozzarella", "mozzarella"], ["la lettera", "the letter"], ["il giornale", "the newspaper"], ["il colore", "the colour"]], "sents": [{"it": "Il pomodoro è rosso, la mozzarella è bianca e il basilico è verde.", "en": "The tomato is red, the mozzarella is white and the basil is green.", "gap": "verde", "opts": ["verde", "giallo", "blu"]}, {"it": "Esposito chiama questa pizza Margherita, come la regina.", "en": "Esposito names this pizza Margherita, like the queen.", "gap": "regina", "opts": ["regina", "bandiera", "lettera"]}, {"it": "I giornali del 1889 non dicono niente della pizza.", "en": "The newspapers of 1889 say nothing about the pizza.", "gap": "giornali", "opts": ["giornali", "colori", "re"]}, {"it": "Per molti storici è una leggenda.", "en": "For many historians it's a legend.", "gap": "leggenda", "opts": ["leggenda", "ricetta", "bandiera"]}], "order": [{"it": "La regina è a Napoli.", "en": "The queen is in Naples."}, {"it": "Sono i colori della bandiera.", "en": "They're the colours of the flag.", "trap": "colore"}], "gram": [{"a": "", "b": "regina vuole provare la pizza.", "ok": "La", "choices": ["Il", "La"], "en": "The queen wants to try pizza.", "why": "Regina is feminine: la."}, {"a": "", "b": "basilico è verde.", "ok": "Il", "choices": ["Il", "La"], "en": "The basil is green.", "why": "Basilico is masculine: il."}, {"a": "Il re e la regina", "b": "in città.", "ok": "sono", "choices": ["è", "sono"], "en": "The king and the queen are in town.", "why": "Two people: sono."}, {"a": "Esposito", "b": "tre pizze.", "ok": "prepara", "choices": ["prepara", "preparano"], "en": "Esposito makes three pizzas.", "why": "One person: prepara."}], "photo": {"tessere": [{"p": "regina", "opts": ["una regina", "una cuoca", "una venditrice"], "ok": 0, "fact": "È la regina Margherita, la prima regina dell'Italia unita.", "en": "It's Queen Margherita, the first queen of united Italy."}, {"p": "margherita", "opts": ["la pizza Margherita", "la pizza marinara", "la pasta"], "ok": 0, "fact": "È una Margherita: pomodoro, mozzarella e basilico.", "en": "It's a Margherita: tomato, mozzarella and basil."}], "quale": [{"ask": "la regina", "photos": ["venditore", "regina", "sanmarzano"], "ok": 1}, {"ask": "la Margherita", "photos": ["forno", "sanmarzano", "margherita"], "ok": 2}], "tocca": [{"p": "margherita", "ask": "Tocca il basilico!", "en": "Tap the basil!", "x": [40, 64], "y": [20, 48], "at": [52, 33], "label": "il basilico"}]}}, "forno": {"words": [["la farina", "flour"], ["l'impasto", "the dough"], ["il forno", "the oven"], ["la pala", "the peel"], ["l'acqua", "water"], ["il sale", "salt"], ["il lievito", "yeast"], ["il fuoco", "the fire"]], "sents": [{"it": "Per l'impasto servono la farina, l'acqua, il sale e il lievito.", "en": "For the dough you need flour, water, salt and yeast.", "gap": "farina", "opts": ["farina", "pasta", "carne"]}, {"it": "Il pizzaiolo allarga la pizza con le mani.", "en": "The pizza maker stretches the pizza with his hands.", "gap": "mani", "opts": ["mani", "piedi", "pale"]}, {"it": "Il forno a legna è caldissimo.", "en": "The wood-fired oven is very, very hot.", "gap": "caldissimo", "opts": ["caldissimo", "freddissimo", "piccolissimo"]}, {"it": "L'impasto deve riposare per molte ore.", "en": "The dough has to rest for many hours.", "gap": "ore", "opts": ["ore", "secondi", "anni"]}], "order": [{"it": "Il forno è caldissimo.", "en": "The oven is very hot."}, {"it": "La pizza è pronta in novanta secondi.", "en": "The pizza is ready in ninety seconds.", "trap": "pronto"}], "gram": [{"a": "", "b": "farina è bianca.", "ok": "La", "choices": ["Il", "La"], "en": "The flour is white.", "why": "Farina is feminine: la."}, {"a": "", "b": "forno è caldo.", "ok": "Il", "choices": ["Il", "La"], "en": "The oven is hot.", "why": "Forno is masculine: il."}, {"a": "Per l'impasto", "b": "quattro ingredienti.", "ok": "servono", "choices": ["serve", "servono"], "en": "For the dough you need four ingredients.", "why": "Ingredienti is plural: servono."}, {"a": "Il pizzaiolo", "b": "la pizza con la pala.", "ok": "gira", "choices": ["gira", "girano"], "en": "The pizza maker turns the pizza with the peel.", "why": "One person: gira."}], "photo": {"tessere": [{"p": "forno", "opts": ["il forno a legna", "la cucina", "il camino"], "ok": 0, "fact": "È un forno a legna per la pizza.", "en": "It's a wood-fired pizza oven."}], "quale": [{"ask": "il forno a legna", "photos": ["margherita", "forno", "venditore"], "ok": 1}], "tocca": [{"p": "forno", "ask": "Tocca il fuoco!", "en": "Tap the fire!", "x": [26, 60], "y": [32, 56], "at": [40, 45], "label": "il fuoco"}, {"p": "forno", "ask": "Tocca la pala!", "en": "Tap the peel!", "x": [4, 36], "y": [64, 92], "at": [20, 78], "label": "la pala"}]}}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"pzS\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e6e0d6\"/></linearGradient>\n<linearGradient id=\"pzA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2f7a4a\"/><stop offset=\"1\" stop-color=\"#1f5a35\"/></linearGradient>\n<linearGradient id=\"pzC\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".75\" stop-color=\"#f1ece3\"/><stop offset=\"1\" stop-color=\"#d9d1c4\"/></linearGradient>", "b": "", "c": "<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"url(#pzS)\"/>\n<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"none\" stroke=\"#cfc6b8\" stroke-width=\".8\"/>\n<path d=\"M38 78 L50 90 L62 78\" fill=\"none\" stroke=\"#d6cec2\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n<path d=\"M24 94 Q50 88 76 94 L78 112 L22 112Z\" fill=\"url(#pzA)\"/>\n<path d=\"M24 94 Q50 88 76 94\" fill=\"none\" stroke=\"#174a2b\" stroke-width=\"1\"/>\n<path d=\"M30 94 Q20 86 24 79 M70 94 Q80 86 76 79\" fill=\"none\" stroke=\"#1f5a35\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n<g fill=\"#fff\" opacity=\".55\"><circle cx=\"38\" cy=\"102\" r=\"1.6\"/><circle cx=\"42\" cy=\"106\" r=\"1.1\"/><circle cx=\"35\" cy=\"107\" r=\"1.2\"/><circle cx=\"62\" cy=\"100\" r=\"1.3\"/><circle cx=\"66\" cy=\"105\" r=\"1\"/></g>\n<rect x=\"54\" y=\"98\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#2a6a40\" stroke=\"#174a2b\" stroke-width=\".8\"/>\n<g transform=\"rotate(-18 61 96)\"><rect x=\"59.6\" y=\"84\" width=\"2.8\" height=\"14\" rx=\"1.2\" fill=\"#b07a45\"/><path d=\"M56 78 h10 v7 q-5 3 -10 0z\" fill=\"#c99a62\" stroke=\"#8a5a32\" stroke-width=\".7\"/></g>\n<g fill=\"none\" stroke=\"#000\" stroke-opacity=\".07\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M14 96 Q18 104 17 112\"/><path d=\"M86 96 Q82 104 83 112\"/></g>", "h": "<path d=\"M22 29 C22 19 34 12 50 12 C66 12 78 19 78 29 Q50 24 22 29Z\" fill=\"url(#pzC)\"/>\n<path d=\"M22 29 C22 19 34 12 50 12 C66 12 78 19 78 29 Q50 24 22 29Z\" fill=\"none\" stroke=\"#d3cabd\" stroke-width=\".8\"/>\n<path d=\"M50 12.5 Q50 20 50 26\" fill=\"none\" stroke=\"#d9d1c5\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n<path d=\"M22 29 Q50 24 78 29 L77.4 32.6 Q50 28 22.6 32.6Z\" fill=\"#fff\" stroke=\"#d3cabd\" stroke-width=\".7\"/>\n<g><path d=\"M27 26.6 L27.3 22.4 L31 21.6 L30.8 25.9Z\" fill=\"#2f7a3b\"/><path d=\"M31 25.9 L31 21.6 L34.8 21.1 L34.8 25.4Z\" fill=\"#fff\" stroke=\"#e4ddd2\" stroke-width=\".3\"/><path d=\"M34.8 25.4 L34.8 21.1 L38.6 20.8 L38.6 25.1Z\" fill=\"#c4452f\"/></g>\n<path d=\"M30 17 Q38 13.6 46 13.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".9\"/>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.avif" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../../?go=courses/pompei", it:"Pompei", en:"Pompeii: a Roman town under the ash", img:"../../images/921ad5b3be9a.avif" }
];

/* ============================================================
   FACT NOTES (for reviewers)
   - Naples in the 1700s was one of the largest cities in Europe; pizza was cheap street food, sold by street sellers
     (see the 1858 print "Il pizzaiuolo" in De Bourcard, Usi e costumi di Napoli). Pizza "a portafoglio" (folded in four) is
     still sold in Naples today.
   - Antica Pizzeria Port'Alba: one of the oldest pizzerias, a stall from 1738 and a pizzeria from 1830 (Gambero Rosso).
   - 1807: 68 pizzerias are recorded in the city's archives (Store norske leksikon, "pizza").
   - Alexandre Dumas visited Naples in 1835 and in "Le Corricolo" described pizza as the food of the poor.
   - Tomato: from the Americas (Nahuatl "tomatl"), brought to Europe by the Spanish in the 1500s; long thought poisonous and grown
     as an ornamental plant. P. A. Mattioli (1544/1554) calls the fruits "pomi d'oro"; the first Italian tomatoes may have been yellow.
     Antonio Latini, Naples, 1692: first printed tomato-sauce recipe, "salsa di pomodoro alla spagnola" (Smithsonian, PBS).
   - Marinara: tomato, garlic, oregano, oil; no fish. San Marzano tomatoes grow in the volcanic soil near Vesuvius.
   - Margherita: June 1889, King Umberto I and Queen Margherita in Naples; Raffaele Esposito's three pizzas. Historians doubt the story:
     the thank-you letter is probably a later forgery (Zachary Nowak), no newspaper of the time reports it, and a pizza with tomato,
     mozzarella and basil already existed (Wikipedia, National Geographic). Queen Margherita was born in 1851 (37 in 1889).
   - 2017: UNESCO lists "the art of the Neapolitan 'pizzaiuolo'" as intangible cultural heritage of humanity (about 3,000 pizzaiuoli).
   - Pizza napoletana STG / AVPN: dough of flour, water, salt and yeast only; stretched by hand, no rolling pin; wood-fired oven
     at about 485 °C; 60–90 seconds. A home oven reaches about 250 °C.
   The Italian should be checked by a native speaker before wider release.
   ============================================================ */

startCourse();
