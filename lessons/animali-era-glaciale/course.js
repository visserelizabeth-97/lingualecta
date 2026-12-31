/* ============================================================
   CONTENT — course "Gli animali dell'era glaciale", 4 short lessons (A1–A2)
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

const COURSE = {
  title: "Gli animali dell'era glaciale",
  en: "Ice Age animals",
  chest: "ice",   // the treasure chest gets this course's details (snow, icicles)
  lessons: [
    { id:"mammut", it:"Il mammut lanoso", en:"The woolly mammoth", min:6, ready:true },
    { id:"smilodonte", it:"La tigre dai denti a sciabola", en:"The sabre-toothed cat", min:6, ready:true },
    { id:"bradipo", it:"Il bradipo gigante", en:"The giant ground sloth", min:6, ready:true },
    { id:"metalupo", it:"Il metalupo", en:"The dire wolf", min:6, ready:true }
  ],
  key: "lingualecta:iceage:course",   /* where progress is saved */
  icon: "mammoth",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Natura",
  done: { it:"Congratulazioni! Hai scoperto i giganti dell'era glaciale.", en:"Congratulations! You've discovered the giants of the Ice Age." }
};

/* lesson intros, shown under the title */
const INTRO = {
  mammut: "How does an animal as big as an elephant survive in a world of snow and ice?",
  smilodonte: "If the sabre-toothed tiger wasn't a tiger, then what was it?",
  bradipo: "What does a sloth do when it's as heavy as an elephant and too big for the trees?",
  metalupo: "Why does a museum in Los Angeles have a wall covered with 400 wolf skulls?"
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/></svg>';

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   Question formats follow the board "Question formats for LinguaLecta lessons":
   L2: 1 Scegli · K Il, la o le?* · 4 Abbina · I Quale foto
   L3: 2 Vero o falso · N Metti in ordine* · C Chi sono? · 3 Completa
   L4: 7 Tocca · D Stima · O La volpe chiede* · 4 Abbina      (* = right under the Grammar Spotlight)
   ============================================================ */
const LESSONS = {
  /* lesson 1: Il mammut lanoso */
  mammut: {
  meta: { id:"mammut", n:1, it:"Il mammut lanoso", en:"The woolly mammoth", sym:"mammoth", key:"lingualecta:iceage:v4",
  nextId:"smilodonte", spotPhoto:"mammut",
  note:{ title:"era · aveva", rule:"Per un animale che non c'è più usiamo era e aveva.", ruleEn:"For an animal that no longer exists we use “was” (era) and “had” (aveva).", hl:["era","aveva"],
    pairs:[ { w:"era", m:"was", ex:"Il mammut era grande.", exEn:"The mammoth was big.", hl:["era"] }, { w:"aveva", m:"had", ex:"Il mammut aveva il pelo lungo.", exEn:"The mammoth had long fur.", hl:["aveva"] } ] } },
  phrases: [["fa molto freddo", "Fa molto freddo!"], ["tutto il giorno", "Tutto il giorno."], ["lo sai", "Lo sai?"], ["c'è ancora il latte", "C'è ancora latte?"], ["ha 42.000 anni", "Quanti anni hai?"]],
  warm: [
  { it:"il mammut", en:"the mammoth", ex:"Al museo c'è un *mammut*.|There's a mammoth at the museum.", c:["#3f7fa3","#1d4a6b","#163a55"] },
  { it:"la neve", en:"the snow", ex:"La *neve* è bianca e fredda.|The snow is white and cold.", c:["#6cb3cf","#3b84a6","#2b6a88"] },
  { it:"il pelo", en:"the fur", ex:"Il mio cane ha il *pelo* lungo.|My dog has long fur.", c:["#c9774a","#9a4e2a","#7b3d20"] },
  { it:"le zanne", en:"the tusks", ex:"L'elefante ha due *zanne* bianche.|The elephant has two white tusks.", c:["#d3a656","#a77a2c","#86601f"] }
],
  spots: [
  { x:24, y:34, side:"t", it:"le zanne", en:"the tusks" },
  { x:48, y:62, side:"l", it:"la proboscide", en:"the trunk" },
  { x:74, y:44, side:"t", it:"il pelo lungo", en:"the long fur" }
],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"L'era glaciale" },
      { k:"fig", f:"glacier" },
      { k:"p", it:"Siamo nell'era glaciale. La Terra è molto più fredda di oggi.", en:"We're in the Ice Age. The Earth is much colder than today." },
      { k:"p", it:"In Canada e nel nord dell'Europa c'è un mare di ghiaccio. In alcuni posti è alto circa tre chilometri!", en:"In Canada and the north of Europe there is a sea of ice. In some places it is about three kilometres high!" },
      { k:"stages", look:"long", open:1, ends:["130.000 anni fa", "Oggi"], items:[
        { t:"15.000 anni", when:"130.000–115.000 anni fa", n:15000, c:"#a9781f", name:"Prima del freddo", it:"Fa caldo. In Inghilterra vivono gli ippopotami!", en:"It's warm. Hippos live in England!", art:"eCaldo" },
        { t:"100.000 anni", when:"115.000–11.700 anni fa", n:103300, c:"#3b84a6", name:"L'era glaciale", it:"Fa molto freddo e il ghiaccio cresce.", en:"It's very cold and the ice grows.", art:"eGhiaccio" },
        { t:"11.700 anni", when:"11.700 anni fa–oggi", n:11700, c:"#b5532e", name:"Dopo il ghiaccio", it:"Fa più caldo. Nascono le prime città.", en:"It's warmer. The first cities are born.", art:"eCitta" } ] },
      { k:"p", it:"Questo freddo dura circa 100.000 anni.", en:"This cold lasts about 100,000 years." },
      { k:"p", it:"Ma non c'è solo ghiaccio. Ci sono anche grandi pianure, e lì vivono animali giganti.", en:"But there isn't only ice. There are also great plains, and giant animals live there." }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Siberia, 40.000 anni fa" },
      { k:"fig", f:"blizzard" },
      { k:"p", it:"Siamo in Siberia, 40.000 anni fa. È inverno e fa molto freddo.", en:"We're in Siberia, 40,000 years ago. It's winter and it's very cold." },
      { k:"p", it:"Tutto è bianco. Ma nella neve qualcosa si muove…", en:"Everything is white. But in the snow, something is moving…" }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un gigante" },
      { k:"spots" },
      { k:"p", it:"È un mammut lanoso. Era grande come un elefante: alto circa tre metri.", en:"It's a woolly mammoth. It was as big as an elephant: about three metres tall." },
      { k:"p", it:"Pesava fino a sei tonnellate. Come quattro automobili!", en:"It weighed up to six tonnes. Like four cars!" }
  ]},
  /* question 1 · format 3 "Completa la frase" (words) */
  { type:"quiz", q:"completa", cta:"Continua",
    before:"Il mammut era grande come", after:".", en:"The mammoth was as big as …",
    opts:["un orso", "un elefante", "un cavallo"], ok:1,
    good:"Giusto! Grande come un elefante.", bad:"No: grande come un elefante!", say:"Il mammut era grande come un elefante.", sayEn:"The mammoth was as big as an elephant." },
  {"type": "story", "cta": "Continua", "blocks": [{"k": "h", "t": "E tu?"}, {"k": "nextto", "m": 3, "art": "mammutAccanto", "aria": "In scala: un mammut di circa 3 metri accanto a una persona", "it": "Il mammut è alto circa tre metri. E tu?", "en": "The mammoth is about three metres tall. And you?"}]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Dove viveva?" },
      {"k": "map", "base": "world", "view": [50, 2, 640, 222], "range": "mammut", "ice": 1, "legend": "Dove viveva il mammut", "labels": [["Europa", 430, 92], ["Asia", 580, 84], ["Nord America", 196, 146]], "pins": [{"t": "Spagna", "xy": [371.4, 97.7], "side": -1}, {"t": "Alaska", "xy": [114.4, 40.1]}], "aria": "Mappa del mondo: il mammut viveva dalla Spagna, attraverso l'Europa e l'Asia, fino all'Alaska e al Nord America. Al nord c'era il ghiaccio."},
      { k:"p", it:"Il mammut viveva in Europa, in Asia e in America del Nord: dalla Spagna all'Alaska.", en:"The mammoth lived in Europe, Asia and North America: from Spain to Alaska." },
      { k:"p", it:"Viveva nella steppa: una grande pianura fredda e secca, con tanta erba.", en:"It lived on the steppe: a big, cold, dry plain with lots of grass." },
      { k:"p", it:"Tra l'Asia e l'America c'era un ponte di terra: la Beringia.", en:"Between Asia and America there was a land bridge: Beringia." },
      { k:"p", it:"Il mammut lanoso è vissuto per circa mezzo milione di anni.", en:"The woolly mammoth lived for about half a million years." },
      { k:"tlr", f:["mammut"] }
  ]},
  /* grammar slot: the app fills it with the learner's own grammar step (lessons/shared/ll-grammar.js); without grammar this time, the fallback question is asked */
  { type:"quiz", q:"slot", cta:"Continua",
    fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"Il mammut viveva solo in Europa.", en:"The mammoth lived only in Europe.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Viveva in Europa, in Asia e in America del Nord.", factEn:"It lived in Europe, Asia and North America." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le zanne" },
      { k:"photobare", f:"zanne" },
      { k:"p", it:"Il mammut aveva due zanne lunghe e curve, fino a quattro metri.", en:"The mammoth had two long, curved tusks, up to four metres." },
      { k:"p", it:"Con le zanne spostava la neve e trovava l'erba. Mangiava erba tutto il giorno!", en:"With its tusks it moved the snow and found the grass. It ate grass all day long!" },
      { k:"fox", it:"Lo sai? Il mammut cambiava i denti sei volte nella vita!", en:"Did you know? The mammoth changed its teeth six times in its life!" }
  ]},
  /* question 3 · format A "Indovina il numero" (story game: the answer is a new fact) */
  { type:"quiz", q:"numero", cta:"Continua",
    ask:"Quanta erba mangiava in un giorno?", askEn:"How much grass did it eat in a day?",
    opts:["2","20","180"], unit:"chili", ok:2,
    good:"Giusto!", bad:"Di più!",
    fact:"Circa 180 chili di piante, ogni giorno! Come due persone grandi. Per questo il mammut camminava sempre: cercava erba nuova.",
    factEn:"About 180 kilos of plants every day – as heavy as two grown-ups. So the mammoth was always walking, looking for fresh grass." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un cucciolo nel ghiaccio" },
      { k:"p", it:"Nel 2007, in Siberia, un pastore di renne trova qualcosa nel terreno ghiacciato, vicino a un fiume.", en:"In 2007, in Siberia, a reindeer herder finds something in the frozen ground, near a river." },
      { k:"photo", f:"lyuba" },
      { k:"p", it:"È un cucciolo di mammut! Ha 42.000 anni, ma è quasi intatto.", en:"It's a baby mammoth! It's 42,000 years old, but it's almost intact." },
      { k:"p", it:"Si chiama Lyuba. Era una femmina e aveva solo un mese. Nella sua pancia c'è ancora il latte della mamma.", en:"Her name is Lyuba. She was a female and was only one month old. In her tummy there is still her mother's milk." }
  ]},
  /* question 4 · format 6 "Ascolta e scegli" (listening) */
  { type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{ type:"quiz", q:"ascolta", cta:"Continua",
    line:"Lyuba aveva solo un mese.", before:"Lyuba aveva solo", after:".", en:"Lyuba was only one month old.",
    opts:["un mare","un paese","un mese"], ok:2,
    good:"Giusto! Hai sentito bene.", bad:"No: un mese.", skipped:"Nessun problema! Era: un mese." } },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Gli ultimi mammut" },
      { k:"p", it:"Gli ultimi mammut vivevano su un'isola fredda: l'isola di Wrangel.", en:"The last mammoths lived on a cold island: Wrangel Island." },
      {"k": "map", "base": "wrangel", "labels": [["Mar Glaciale Artico", 239.8, 77.5, 14], ["Siberia", 78.9, 225.4], ["Alaska", 350.2, 235.7], ["Stretto di Bering", 247.2, 258.1, 13]], "pins": [{"t": "Isola di Wrangel", "xy": [170.4, 122.7]}], "aria": "Mappa: l'isola di Wrangel è nel Mar Glaciale Artico, a nord della Siberia e vicino all'Alaska."},
      { k:"p", it:"Sono morti circa 4.000 anni fa.", en:"They died out about 4,000 years ago." },
      {"k": "time", "items": [{"t": "4.500 anni fa", "it": "Gli egiziani costruiscono le piramidi.", "en": "The Egyptians build the pyramids.", "art": "tPiramidi"}, {"t": "4.000 anni fa", "it": "Muoiono gli ultimi mammut.", "en": "The last mammoths die.", "art": "tMammut", "hot": 1}, {"t": "Oggi", "it": "Troviamo le loro ossa nel ghiaccio.", "en": "We find their bones in the ice.", "art": "tOssa"}]},
      { k:"p", it:"In Egitto, le piramidi c'erano già!", en:"In Egypt, the pyramids were already there!" },
      { k:"more", p:"wrangel", title:"When you could walk from Italy to Croatia", paras:[
        ["Nell'era glaciale tanta acqua era ghiaccio, e nel mare c'era meno acqua. Circa 20.000 anni fa il mare era 120 metri più basso di oggi! Nel nord dell'Adriatico non c'era il mare: c'era una grande pianura. Potevi andare a piedi dall'Italia alla Croazia.", "In the Ice Age a lot of water was ice, and there was less water in the sea. About 20,000 years ago the sea was 120 metres lower than today! In the north of the Adriatic there was no sea: there was a great plain. You could walk from Italy to Croatia."],
        ["Anche il Lago di Garda racconta questa storia: un enorme ghiacciaio ha dato la forma alla sua valle.", "Lake Garda tells this story too: an enormous glacier gave its valley its shape."],
        ["Poi la Terra è diventata più calda. Il ghiaccio è diventato acqua e il mare è salito. Circa 10.000 anni fa Wrangel è diventata un'isola, e gli ultimi mammut sono rimasti lì, da soli.", "Then the Earth became warmer. The ice turned into water and the sea rose. About 10,000 years ago Wrangel became an island, and the last mammoths stayed there, alone."] ] }
  ]},
  { type:"end" }
],
  next: { it:"La tigre dai denti a sciabola", en:"The sabre-toothed cat", img:"../../images/ig-smilo-model-nhm.avif", pos:"35% 42%", alt:"Una tigre dai denti a sciabola ruggisce: un modello al Natural History Museum di Londra", credit:"John Cummings · CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Saber-toothed_cat_(Smilodon_fatalis)_reconstruction,_Natural_History_Museum,_London,_Mammals_Gallery.JPG" },
  words: [
  { it:"il mammut", en:"the mammoth" },
  { it:"il pelo", en:"fur, hair" },
  { it:"le zanne", en:"the tusks" },
  { it:"il cucciolo", en:"baby animal, cub" },
  { it:"era · aveva", en:"was · had" }
]
  },
smilodonte: {
  meta: { id:"smilodonte", n:2, it:"La tigre dai denti a sciabola", en:"The sabre-toothed cat", sym:"smilodon", key:"lingualecta:iceage:smilodonte:v1",
    nextId:"bradipo", spotPhoto:"smilo",
    note:{ title:"il · la · le", rule:"«The» in italiano cambia: il, la o le.", ruleEn:"“The” changes in Italian: il, la or le.", hl:["il","la","le"],
      pairs:[ { w:"il", m:"one · masculine", ex:"il gatto", exEn:"the cat" }, { w:"la", m:"one · feminine", ex:"la bocca", exEn:"the mouth" }, { w:"le", m:"many · feminine", ex:"le zampe", exEn:"the paws" } ] } },
  phrases: [["non c'è più", "Non c'è più."], ["attenzione", "Attenzione!"], ["per questo", "Per questo!"], ["era diverso", "È diverso."], ["facile", "È facile!"]],
  warm: [
    { it:"i denti", en:"the teeth", ex:"Dopo cena mi lavo i *denti*.|After dinner I brush my teeth.", c:["#c98a4b","#9c5d2a","#7a461f"] },
    { it:"la bocca", en:"the mouth", ex:"Il bambino apre la *bocca*.|The child opens his mouth.", c:["#c4612f","#9a4423","#7b361c"] },
    { it:"il gatto", en:"the cat", ex:"Il *gatto* dorme sul divano.|The cat is sleeping on the sofa.", c:["#d3a656","#a77a2c","#86601f"] },
    { it:"il lago", en:"the lake", ex:"Ogni estate nuoto nel *lago*.|Every summer I swim in the lake.", c:["#3f7fa3","#1d4a6b","#163a55"] }
  ],
  spots: [
    { x:35, y:17, side:"r", it:"l'orecchio", en:"the ear" },
    { x:25, y:64, side:"b", it:"i denti", en:"the teeth" },
    { x:62, y:78, side:"t", it:"la zampa", en:"the paw" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Los Angeles, 20.000 anni fa" },
      { k:"photo", f:"labrea" },
      { k:"p", it:"Siamo a Los Angeles, 20.000 anni fa. Non ci sono case e non ci sono strade.", en:"We're in Los Angeles, 20,000 years ago. There are no houses and no roads." },
      { k:"p", it:"C'è un lago nero. Un mammut entra nel lago… e non può più uscire!", en:"There's a black lake. A mammoth walks into the lake… and can't get out again!" },
      { k:"p", it:"Ma qualcuno lo guarda…", en:"But someone is watching it…" }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un grande gatto" },
      { k:"spots" },
      { k:"p", it:"È lo smilodonte, la «tigre dai denti a sciabola». Ma attenzione: non era una tigre!", en:"It's Smilodon, the “sabre-toothed tiger”. But careful: it wasn't a tiger!" },
      { k:"p", it:"Era un grande gatto, diverso da tutti i gatti di oggi. Pesava fino a 280 chili.", en:"It was a big cat, different from all the cats of today. It weighed up to 280 kilos." }
    ]},
    /* question 1 · format 1 "Scegli la risposta" */
    { type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Che cos'era lo smilodonte?", askEn:"What was Smilodon?",
      opts:[ { it:"Una grande tigre", en:"A big tiger" }, { it:"Un grande gatto", en:"A big cat" }, { it:"Un grande lupo", en:"A big wolf" } ], ok:1,
      good:"Giusto!", bad:"Quasi!", fact:"Era un grande gatto, non una tigre. Pesava come una tigre siberiana.", factEn:"It was a big cat, not a tiger. It weighed as much as a Siberian tiger." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"I denti" },
      { k:"photobare", f:"skull" },
      { k:"p", it:"I due denti erano lunghi come una matita: circa 18 centimetri.", en:"The two teeth were as long as a pencil: about 18 centimetres." },
      { k:"p", it:"Erano piatti e avevano il bordo seghettato, come un coltello da bistecca.", en:"They were flat and had a serrated edge, like a steak knife." },
      { k:"fig", f:"jaw" },
      { k:"p", it:"Per usarli, lo smilodonte apriva la bocca tantissimo: quasi il doppio di un leone!", en:"To use them, Smilodon opened its mouth really wide: almost twice as wide as a lion!" }
    ]},
    /* grammar slot; when this learner gets no grammar here, the true/false question is asked */
    { type:"quiz", q:"slot", cta:"Continua",
      fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"Lo smilodonte apriva la bocca meno di un leone.", en:"Smilodon opened its mouth less wide than a lion.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"La apriva tantissimo: quasi il doppio di un leone!", factEn:"It opened it really wide: almost twice as wide as a lion!" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La trappola nera" },
      { k:"p", it:"Il lago nero era una trappola. Sotto l'acqua c'era il catrame: nero e appiccicoso.", en:"The black lake was a trap. Under the water there was tar: black and sticky." },
      { k:"p", it:"Gli animali grandi entravano e restavano bloccati.", en:"Big animals went in and got stuck." },
      { k:"p", it:"Lo smilodonte vedeva un pranzo facile… e restava bloccato anche lui! Per questo nel lago ci sono migliaia di smilodonti.", en:"Smilodon saw an easy lunch… and got stuck too! That's why there are thousands of sabre-toothed cats in the lake." },
      { k:"fox", it:"Lo sai? Lo smilodonte è il fossile ufficiale della California!", en:"Did you know? Smilodon is California's official state fossil!" }
    ]},
    /* question 3 · format 4 "Abbina le coppie" */
    { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
      pairs:[ ["i denti","teeth"], ["la bocca","mouth"], ["il lago","lake"], ["il coltello","knife"] ], order:[2,0,3,1],
      good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"I parenti" },
      { k:"p", it:"Lo smilodonte non c'è più. Ma ha dei lontani parenti: il leone, la tigre… e anche il tuo gatto!", en:"Smilodon is gone. But it has some distant relatives: the lion, the tiger… and your cat too!" },
      { k:"p", it:"Però era diverso da loro: aveva le zampe davanti molto forti e la coda corta.", en:"But it was different from them: it had very strong front legs and a short tail." }
    ]},
    /* question 4 · format C "Chi sono?" (replaces the photo question, which was too easy): a part of Smilodon talks, you need the story to answer */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? A part of Smilodon is talking.",
      clues:[ "Sono corta.", "Il leone e la tigre mi hanno lunga.", "Sono dietro, alla fine del corpo." ],
      cluesEn:[ "I'm short.", "The lion and the tiger have me long.", "I'm at the back, at the end of the body." ],
      opts:["la zampa","la coda","la bocca"], ok:1, solved:"Sono la coda! Lo smilodonte aveva la coda corta, non lunga come il leone.", solvedEn:"I'm the tail! Smilodon had a short tail, not a long one like the lion." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Gli ultimi smilodonti" },
      {"k": "map", "base": "americhe", "range": "smilo", "ice": 1, "legend": "Dove viveva lo smilodonte", "labels": [["Nord America", 375.2, 329.8], ["Sud America", 608.9, 750.7]], "pins": [{"t": "Il lago nero", "xy": [225.2, 259.6], "side": 1}], "aria": "Mappa: lo smilodonte viveva in America del Nord e in America del Sud. Il lago nero è a Los Angeles."},
      { k:"p", it:"Viveva in America del Nord e in America del Sud. Il lago nero è a Los Angeles.", en:"It lived in North and South America. The black lake is in Los Angeles." },
      { k:"p", it:"Lo smilodonte ha vissuto in America per più di due milioni di anni.", en:"Smilodon lived in America for more than two million years." },
      { k:"p", it:"Gli ultimi sono spariti circa 10.000 anni fa, come il mammut.", en:"The last ones disappeared about 10,000 years ago, like the mammoth." },
      { k:"tlr", f:["smilo"] }
    ]},
    { type:"end" }
  ],
  next: { it:"Il bradipo gigante", en:"The giant ground sloth", img:"../../images/ig-megatherium-model.avif", pos:"50% 30%", alt:"Un modello di bradipo gigante, in piedi sulle zampe di dietro", credit:"Hunsvotti · CC0", url:"https://commons.wikimedia.org/wiki/File:Megatherium_model_at_Heureka_(front).jpg" },
  words: [ { it:"i denti", en:"the teeth" }, { it:"la bocca", en:"the mouth" }, { it:"il lago", en:"the lake" }, { it:"il coltello", en:"the knife" }, { it:"il · la · le", en:"the" } ]
},

bradipo: {
  meta: { id:"bradipo", n:3, it:"Il bradipo gigante", en:"The giant ground sloth", sym:"sloth", key:"lingualecta:iceage:bradipo:v1",
    nextId:"metalupo", spotPhoto:"megaterio",
    note:{ title:"c'era · c'erano", rule:"C'era per una cosa. C'erano per tante cose.", ruleEn:"C'era (there was) for one thing. C'erano (there were) for many things.", hl:["c'era","c'erano"],
      pairs:[ { w:"c'era", m:"there was", ex:"C'era un albero.", exEn:"There was a tree." }, { w:"c'erano", m:"there were", ex:"C'erano tante foglie.", exEn:"There were lots of leaves." } ] } },
  phrases: [["era troppo grande", "È troppo grande."], ["è molto lento", "È molto lento."], ["ma no", "Ma no!"], ["dorme tanto", "Dormo tanto."], ["strano", "Che strano!"]],
  warm: [
    { it:"il bradipo", en:"the sloth", ex:"Il *bradipo* è un animale molto lento.|The sloth is a very slow animal.", c:["#8a6240","#5e4026","#4a321c"] },
    { it:"l'albero", en:"the tree", ex:"Leggo un libro sotto un *albero*.|I'm reading a book under a tree.", c:["#5f8a45","#3f6a2e","#2f5222"] },
    { it:"le foglie", en:"the leaves", ex:"In autunno le *foglie* cadono.|In autumn the leaves fall.", c:["#7aa35a","#557d3b","#41622c"] },
    { it:"gli artigli", en:"the claws", ex:"Il gatto ha gli *artigli* piccoli.|The cat has small claws.", c:["#c9a46a","#9a7740","#7a5c30"] }
  ],
  spots: [
    { x:39, y:19, side:"l", it:"la bocca", en:"the mouth" },
    { x:66, y:34, side:"r", it:"il pelo", en:"the fur" },
    { x:52, y:62, side:"t", it:"gli artigli", en:"the claws" }
  ],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"America del Sud, oggi" },
      { k:"photo", f:"slothnow" },
      { k:"p", it:"Questo è un bradipo di oggi. Vive sugli alberi ed è molto lento.", en:"This is a sloth of today. It lives in the trees and it's very slow." },
      { k:"p", it:"Dorme tanto e mangia foglie.", en:"It sleeps a lot and eats leaves." },
      { k:"p", it:"Ma nell'era glaciale c'era un bradipo… gigante!", en:"But in the Ice Age there was a sloth… a giant one!" }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un gigante" },
      { k:"spots" },
      { k:"p", it:"È il megaterio, un bradipo gigante. Era lungo sei metri e pesava quattro tonnellate: come un elefante!", en:"It's Megatherium, a giant sloth. It was six metres long and weighed four tonnes: like an elephant!" },
      { k:"p", it:"Non viveva sugli alberi: era troppo grande! Stava in piedi sulle zampe di dietro e mangiava le foglie in alto.", en:"It didn't live in the trees: it was too big! It stood up on its back legs and ate the leaves up high." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Il megaterio mangiava carne.", en:"Megatherium ate meat.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Mangiava foglie e piante. Gli artigli servivano per prendere i rami.", factEn:"It ate leaves and plants. Its claws were for grabbing branches." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Gli artigli" },
      { k:"fig", f:"claw" },
      { k:"p", it:"Il bradipo gigante aveva artigli lunghi e curvi, come grandi ganci.", en:"The giant sloth had long, curved claws, like big hooks." },
      { k:"p", it:"Con gli artigli prendeva i rami e tirava giù le foglie.", en:"With its claws it grabbed branches and pulled the leaves down." },
      { k:"p", it:"Per questo camminava in modo strano: sul lato dei piedi!", en:"That's why it walked in a funny way: on the sides of its feet!" },
      { k:"more", p:"scava", title:"Who dug these giant tunnels?", paras:[
        ["In Brasile ci sono gallerie enormi sotto la terra. Non sono opera di un fiume, e nemmeno delle persone. Sui muri ci sono segni lunghi e profondi: sono segni di artigli!", "In Brazil there are enormous tunnels under the ground. They are not the work of a river, or of people. On the walls there are long, deep marks: they are claw marks!"],
        ["Chi ha scavato qui? Forse i bradipi giganti, con i loro artigli forti. Ma alcuni scienziati pensano agli armadilli giganti.", "Who dug here? Maybe the giant sloths, with their strong claws. But some scientists think of giant armadillos."],
        ["Oggi conosciamo più di 1.500 gallerie. Una, in Amazzonia, è lunga circa 600 metri ed era alta quasi due metri. Perché così grande? Nessuno lo sa. Per dormire bastava una casa molto più piccola!", "Today we know more than 1,500 tunnels. One, in the Amazon, is about 600 metres long and was almost two metres high. Why so big? Nobody knows. For sleeping, a much smaller home was enough!"] ] }
    ]},
    /* grammar slot: filled per learner (lessons/shared/ll-grammar.js); without grammar this time, the fallback question is asked */
    { type:"quiz", q:"slot", cta:"Continua",
      fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Come camminava il bradipo gigante?", askEn:"How did the giant sloth walk?",
        opts:[ { it:"Sulle punte dei piedi", en:"On tiptoe" }, { it:"Sul lato dei piedi", en:"On the sides of its feet" }, { it:"Solo su due zampe", en:"Only on two legs" } ], ok:1,
        good:"Giusto!", bad:"Quasi!", fact:"Per gli artigli lunghi camminava sul lato dei piedi.", factEn:"Because of its long claws it walked on the sides of its feet." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un leone?" },
      { k:"photobare", f:"megalonyx" },
      { k:"p", it:"Nel 1797 Thomas Jefferson, il futuro presidente degli Stati Uniti, studia delle ossa con un artiglio enorme.", en:"In 1797 Thomas Jefferson, the future president of the United States, studies some bones with a huge claw." },
      { k:"p", it:"Lui pensa: «È un leone gigante!» Ma no: era un bradipo.", en:"He thinks: “It's a giant lion!” But no: it was a sloth." },
      { k:"p", it:"Oggi si chiama Megalonyx jeffersonii: «il grande artiglio di Jefferson».", en:"Today it's called Megalonyx jeffersonii: “Jefferson's great claw”." }
    ]},
    /* question 3 · format C "Chi sono?" (riddle) */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? A part of the giant sloth is talking.",
      clues:[ "Sono lungo e curvo.", "Sono sulle zampe del bradipo gigante.", "Jefferson mi ha visto e ha pensato: «Un leone!»" ],
      cluesEn:[ "I'm long and curved.", "I'm on the giant sloth's paws.", "Jefferson saw me and thought: “A lion!”" ],
      opts:["la coda","l'artiglio","il dente"], ok:1, solved:"Sono l'artiglio! Megalonyx vuol dire «grande artiglio».", solvedEn:"I'm the claw! Megalonyx means “great claw”." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Con il mammut" },
      { k:"p", it:"Il bradipo gigante viveva nello stesso tempo del mammut.", en:"The giant sloth lived at the same time as the mammoth." },
      { k:"p", it:"In America del Nord c'erano mammut, smilodonti e bradipi giganti. Anche nel lago nero di Los Angeles ci sono le loro ossa!", en:"In North America there were mammoths, sabre-toothed cats and giant sloths. There are bones of all of them in the black lake of Los Angeles too!" },
      { k:"fox", it:"Lo sai? Sid, il bradipo del film «L'era glaciale», è un bradipo di terra come questo. E il suo amico Manny è un mammut!", en:"Did you know? Sid, the sloth in the film Ice Age, is a ground sloth like this one. And his friend Manny is a mammoth!" }
    ]},
    /* question 4 · format 3 "Completa la frase" */
    { type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"Il bradipo gigante viveva con il", after:".", en:"The giant sloth lived with the …",
      opts:["dinosauro","mammut","pinguino"], ok:1,
      good:"Giusto! Vivevano insieme.", bad:"No: con il mammut!", say:"Il bradipo gigante viveva con il mammut.", sayEn:"The giant sloth lived with the mammoth." } },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Gli ultimi giganti" },
      {"k": "map", "base": "americhe", "range": "sloth", "ice": 1, "legend": "Dove vivevano i bradipi giganti", "labels": [["Nord America", 375.2, 329.8], ["Sud America", 608.9, 750.7]], "pins": [{"t": "Il lago nero", "xy": [225.2, 259.6], "side": 1}, {"t": "Alaska", "xy": [78.5, 28], "side": 1}, {"t": "Argentina", "xy": [594.9, 808.4], "side": -1}], "aria": "Mappa: i bradipi giganti vivevano in tutta l'America, dall'Alaska all'Argentina."},
      { k:"p", it:"I bradipi giganti vivevano in tutta l'America: dall'Alaska all'Argentina.", en:"Giant sloths lived all over America: from Alaska to Argentina." },
      { k:"p", it:"I bradipi giganti sono spariti più di 10.000 anni fa.", en:"The giant sloths disappeared more than 10,000 years ago." },
      { k:"p", it:"Oggi ci sono solo i bradipi piccoli, sugli alberi: sono i loro lontani parenti.", en:"Today there are only the small sloths, in the trees: they are their distant relatives." },
      { k:"tlr", f:["sloth"] }
    ]},
    { type:"end" }
  ],
  next: { it:"Il metalupo", en:"The dire wolf", img:"../../images/ig-direwolf-restoration.avif", pos:"50% 45%", alt:"Un disegno di un metalupo che cammina", credit:"Erwin S. Christman · public domain", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg" },
  words: [ { it:"il bradipo", en:"the sloth" }, { it:"l'albero", en:"the tree" }, { it:"le foglie", en:"the leaves" }, { it:"gli artigli", en:"the claws" }, { it:"c'era · c'erano", en:"there was · there were" } ]
},

metalupo: {
  meta: { id:"metalupo", n:4, it:"Il metalupo", en:"The dire wolf", sym:"direwolf", key:"lingualecta:iceage:metalupo:v1",
    nextId:null, last:true,
    note:{ title:"più … di", rule:"Per confrontare due cose usiamo più … di.", ruleEn:"To compare two things we use più … di (more … than). di + il = del.", hl:["più","di","del"],
      pairs:[ { w:"più grande", m:"bigger", ex:"L'elefante è più grande del cane.", exEn:"The elephant is bigger than the dog." }, { w:"più forte", m:"stronger", ex:"Il leone è più forte del gatto.", exEn:"The lion is stronger than the cat." } ] } },
  phrases: [["sorpresa", "Che sorpresa!"], ["più grande", "Più grande, per favore."], ["è notte", "È notte."], ["lo stesso", "Lo stesso per me!"], ["più forte", "Più forte, per favore."]],
  warm: [
    { it:"il lupo", en:"the wolf", c:["#7d6b5c","#4a3f38","#3a312b"] },
    { it:"il branco", en:"the pack", ex:"I lupi vivono in *branco*.|Wolves live in a pack.", c:["#3f7fa3","#1d4a6b","#163a55"] },
    { it:"la testa", en:"the head", c:["#c9774a","#9a4e2a","#7b3d20"] },
    { it:"il cranio", en:"the skull", ex:"Il *cranio* protegge il cervello.|The skull protects the brain.", c:["#d3a656","#a77a2c","#86601f"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Los Angeles, 15.000 anni fa" },
      { k:"fig", f:"pack" },
      { k:"p", it:"Torniamo al lago nero di Los Angeles. È notte.", en:"Let's go back to the black lake in Los Angeles. It's night." },
      { k:"p", it:"Arriva un branco: cinque, sei, sette animali… Sono metalupi!", en:"A pack arrives: five, six, seven animals… They're dire wolves!" }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Più grande del lupo" },
      { k:"photo", f:"direwolf" },
      { k:"p", it:"Il metalupo era simile a un lupo, ma più grande e più pesante: circa 60 chili.", en:"The dire wolf was similar to a wolf, but bigger and heavier: about 60 kilos." },
      { k:"p", it:"Aveva la testa grande e i denti molto forti: mangiava anche le ossa!", en:"It had a big head and very strong teeth: it even ate bones!" }
    ]},
    /* question 1 · format 7 "Tocca la parola" */
    { type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{ type:"quiz", q:"tocca", cta:"Continua", ask:"Quale parola vuol dire «teeth»?",
      toks:["Il","metalupo","aveva","la","testa","grande","e","i","denti","molto","forti."], ok:8,
      say:"i denti", good:"Giusto!", bad:"Quasi! È «denti».", en:"The dire wolf had a big head and very strong teeth." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un muro di teste" },
      { k:"photo", f:"skullwall" },
      { k:"p", it:"Nel museo di Los Angeles c'è un muro con 400 crani di metalupo!", en:"In the Los Angeles museum there's a wall with 400 dire wolf skulls!" },
      { k:"p", it:"Vengono tutti dal lago nero.", en:"They all come from the black lake." },
      {"k": "more", "p": "labrea", "title": "A black lake in the middle of Los Angeles", "paras": [["Il lago nero c'è ancora oggi, nel centro di Los Angeles, tra le strade e i palazzi. Ogni tanto l'acqua fa le bolle. Ma non è calda: è gas che viene da sotto la terra.", "The black lake is still there today, in the middle of Los Angeles, among the streets and buildings. Now and then the water bubbles. But it isn't hot: it's gas that comes from under the ground."], ["Da più di cento anni gli scienziati scavano qui, e non hanno ancora finito. Nel catrame trovano lupi, gatti, uccelli, insetti e perfino piccoli semi.", "Scientists have been digging here for more than a hundred years, and they still haven't finished. In the tar they find wolves, cats, birds, insects and even small seeds."], ["E le persone? Hanno trovato una sola donna, morta circa diecimila anni fa. Oggi puoi visitare il museo e guardare gli scienziati che puliscono le ossa, dietro un vetro. Un lavoro lento, ma molto bello!", "And people? They have found only one woman, who died about ten thousand years ago. Today you can visit the museum and watch the scientists clean the bones, behind a window. Slow work, but very beautiful!"]]}
    ]},
    /* question 2 · format D "Fai una stima" */
    { type:"quiz", q:"stima", aria:"Quanti metalupi?", cta:"Continua", ask:"Quanti metalupi hanno trovato nel lago nero?", askEn:"How many dire wolves have been found in the black lake?",
      min:100, max:5000, step:100, start:500, truth:3600, near:600,
      fact:"Più di 3.600! È l'animale più comune del lago nero.", factEn:"More than 3,600! It's the most common animal in the black lake." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Due nemici" },
      { k:"p", it:"Al lago nero arrivavano anche gli smilodonti.", en:"Sabre-toothed cats came to the black lake too." },
      { k:"p", it:"Smilodonti e metalupi volevano lo stesso pranzo: gli animali bloccati nel catrame.", en:"Sabre-toothed cats and dire wolves wanted the same lunch: the animals stuck in the tar." },
      { k:"p", it:"Lo smilodonte era più forte. Ma i metalupi erano tanti: vivevano in branco.", en:"The sabre-toothed cat was stronger. But the dire wolves were many: they lived in packs." },
      { k:"p", it:"E spesso restavano bloccati anche loro!", en:"And often they got stuck too!" }
    ]},
    /* grammar slot; when this learner gets no grammar here, the complete-the-sentence question is asked */
    { type:"quiz", q:"slot", cta:"Continua",
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"Smilodonti e metalupi volevano lo stesso", after:".", en:"Sabre-toothed cats and dire wolves wanted the same …",
      opts:["lago","pranzo","branco"], ok:1,
      good:"Giusto! Lo stesso pranzo.", bad:"No: lo stesso pranzo!", say:"Smilodonti e metalupi volevano lo stesso pranzo.", sayEn:"Sabre-toothed cats and dire wolves wanted the same lunch." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un lupo? No!" },
      { k:"p", it:"Nel 2021 gli scienziati hanno studiato il DNA del metalupo.", en:"In 2021 scientists studied the dire wolf's DNA." },
      { k:"p", it:"Sorpresa: non era un vero lupo! Era un lontano parente. Le due famiglie si sono separate quasi sei milioni di anni fa.", en:"Surprise: it wasn't a real wolf! It was a distant relative. The two families split almost six million years ago." },
      { k:"fox", it:"Lo sai? I metalupi ci sono anche nella serie TV «Il Trono di Spade»!", en:"Did you know? Dire wolves are in the TV series Game of Thrones too!" }
    ]},
    /* question 4 · format P "Ascolta e abbina" (listening) */
    { type:"quiz", q:"suoni", cta:"Continua",
      pairs:[ ["nero","black"], ["denti","teeth"], ["vero","real"], ["tanti","many"] ], order:[2,3,0,1] },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"La fine dell'era glaciale" },
      {"k": "map", "base": "americhe", "range": "wolf", "ice": 1, "legend": "Dove viveva il metalupo", "labels": [["Nord America", 375.2, 329.8], ["Sud America", 608.9, 750.7]], "pins": [{"t": "Il lago nero", "xy": [225.2, 259.6], "side": 1}, {"t": "Perù", "xy": [515.6, 614.6], "side": -1}], "aria": "Mappa: il metalupo viveva soprattutto in America del Nord, ma anche in America del Sud."},
      { k:"p", it:"Il metalupo viveva soprattutto in America del Nord, ma anche in America del Sud.", en:"The dire wolf lived mostly in North America, but in South America too." },
      { k:"p", it:"Gli ultimi metalupi sono spariti circa 13.000 anni fa.", en:"The last dire wolves disappeared about 13,000 years ago." },
      { k:"p", it:"Il mammut, lo smilodonte, il bradipo gigante, il metalupo: i giganti dell'era glaciale non ci sono più.", en:"The mammoth, the sabre-toothed cat, the giant sloth, the dire wolf: the giants of the Ice Age are gone." },
      { k:"p", it:"Ma le loro ossa raccontano ancora la loro storia.", en:"But their bones still tell their story." },
      { k:"tlr", f:["smilo","sloth","mammut","wolf"], t:"Quando vivevano?" }
    ]},
    { type:"end" }
  ],
  next: null,
  words: [ { it:"il lupo", en:"the wolf" }, { it:"il branco", en:"the pack" }, { it:"il cranio", en:"the skull" }, { it:"la preda", en:"the prey" }, { it:"più … di", en:"more … than" } ]
}
};

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "grandi":"big, grown-up", "questo":"this (one)", "scopri":"discover!", "fa":"ago / it makes (fa freddo = it's cold)", "si":"(itself)", "come":"like, as / how",
  "alto":"tall, high", "fino":"up (to)", "sei":"six / you are", "al":"in the, at the", "caldo":"warm, heat", "nel":"in (the)", "cucciolo":"baby animal, cub",
  "chiama":"is called", "così":"so, this way", "glaciale":"glacial, ice", "dai":"with the", "che":"than / that", "più":"more, anymore", "sono":"I am / they are",
  "dalla":"from (the)", "all'":"to (the)", "tanta":"lots of, much", "sai":"(you) know", "terra":"ground, land", "strade":"roads, streets", "entra":"goes in, enters",
  "guarda":"look! / watches", "piatti":"flat", "lui":"he, it", "dei":"some", "loro":"them, their", "strano":"strange, funny", "delle":"some, of the", "enorme":"huge",
  "suo":"his, its", "piccoli":"small, little", "lontano":"distant", "scrigno":"chest, treasure chest", "tutta":"all (the whole)", "dall'":"from (the)",
  "soprattutto":"mostly, above all"
});
/* verbs: which verb each word form belongs to */
Object.assign(VERBS, {
  fare:{ en:"to do, to make (fa freddo = it's cold)", t:[L("faccio,fai,fa,facciamo,fate,fanno"),L("ho fatto,hai fatto,ha fatto,abbiamo fatto,avete fatto,hanno fatto"),L("facevo,facevi,faceva,facevamo,facevate,facevano"),L("farò,farai,farà,faremo,farete,faranno"),L("farei,faresti,farebbe,faremmo,fareste,farebbero"),L("faccia,faccia,faccia,facciamo,facciate,facciano")] },
  stare:{ en:"to stay, to be (stare al caldo = to keep warm)", t:[L("sto,stai,sta,stiamo,state,stanno"),L("sono stato/a,sei stato/a,è stato/a,siamo stati/e,siete stati/e,sono stati/e"),L("stavo,stavi,stava,stavamo,stavate,stavano"),L("starò,starai,starà,staremo,starete,staranno"),L("starei,staresti,starebbe,staremmo,stareste,starebbero"),L("stia,stia,stia,stiamo,stiate,stiano")] },
  muoversi:{ en:"to move", t:[L("mi muovo,ti muovi,si muove,ci muoviamo,vi muovete,si muovono"),L("mi sono mosso/a,ti sei mosso/a,si è mosso/a,ci siamo mossi/e,vi siete mossi/e,si sono mossi/e"),L("mi muovevo,ti muovevi,si muoveva,ci muovevamo,vi muovevate,si muovevano"),L("mi muoverò,ti muoverai,si muoverà,ci muoveremo,vi muoverete,si muoveranno"),L("mi muoverei,ti muoveresti,si muoverebbe,ci muoveremmo,vi muovereste,si muoverebbero"),L("mi muova,ti muova,si muova,ci muoviamo,vi muoviate,si muovano")] },
  pesare:{ en:"to weigh", t:are("pes") },
  cercare:{ en:"to look for", t:[L("cerco,cerchi,cerca,cerchiamo,cercate,cercano"),L("ho cercato,hai cercato,ha cercato,abbiamo cercato,avete cercato,hanno cercato"),L("cercavo,cercavi,cercava,cercavamo,cercavate,cercavano"),L("cercherò,cercherai,cercherà,cercheremo,cercherete,cercheranno"),L("cercherei,cercheresti,cercherebbe,cercheremmo,cerchereste,cercherebbero"),L("cerchi,cerchi,cerchi,cerchiamo,cerchiate,cerchino")] },
  spostare:{ en:"to move, to push aside", t:are("spost") },
  entrare:{ en:"to enter, to get in", t:Object.assign(are("entr"), { 1:L("sono entrato/a,sei entrato/a,è entrato/a,siamo entrati/e,siete entrati/e,sono entrati/e") }) },
  guardare:{ en:"to look at, to watch", t:are("guard") },
  restare:{ en:"to stay (restare bloccato = to get stuck)", t:Object.assign(are("rest"), { 1:L("sono restato/a,sei restato/a,è restato/a,siamo restati/e,siete restati/e,sono restati/e") }) },
  tirare:{ en:"to pull", t:are("tir") },
  raccontare:{ en:"to tell (a story)", t:are("raccont") },
  uscire:{ en:"to go out, to get out", t:[L("esco,esci,esce,usciamo,uscite,escono"),L("sono uscito/a,sei uscito/a,è uscito/a,siamo usciti/e,siete usciti/e,sono usciti/e"),L("uscivo,uscivi,usciva,uscivamo,uscivate,uscivano"),L("uscirò,uscirai,uscirà,usciremo,uscirete,usciranno"),L("uscirei,usciresti,uscirebbe,usciremmo,uscireste,uscirebbero"),L("esca,esca,esca,usciamo,usciate,escano")] },
  sparire:{ en:"to disappear", t:[L("sparisco,sparisci,sparisce,spariamo,sparite,spariscono"),L("sono sparito/a,sei sparito/a,è sparito/a,siamo spariti/e,siete spariti/e,sono spariti/e"),L("sparivo,sparivi,spariva,sparivamo,sparivate,sparivano"),L("sparirò,sparirai,sparirà,spariremo,sparirete,spariranno"),L("sparirei,spariresti,sparirebbe,spariremmo,sparireste,sparirebbero"),L("sparisca,sparisca,sparisca,spariamo,spariate,spariscano")] },
  servire:{ en:"to be used for, to serve", t:[L("servo,servi,serve,serviamo,servite,servono"),L("ho servito,hai servito,ha servito,abbiamo servito,avete servito,hanno servito"),L("servivo,servivi,serviva,servivamo,servivate,servivano"),L("servirò,servirai,servirà,serviremo,servirete,serviranno"),L("servirei,serviresti,servirebbe,serviremmo,servireste,servirebbero"),L("serva,serva,serva,serviamo,serviate,servano")] },
  prendere:{ en:"to take, to grab", t:[L("prendo,prendi,prende,prendiamo,prendete,prendono"),L("ho preso,hai preso,ha preso,abbiamo preso,avete preso,hanno preso"),L("prendevo,prendevi,prendeva,prendevamo,prendevate,prendevano"),L("prenderò,prenderai,prenderà,prenderemo,prenderete,prenderanno"),L("prenderei,prenderesti,prenderebbe,prenderemmo,prendereste,prenderebbero"),L("prenda,prenda,prenda,prendiamo,prendiate,prendano")] },
  "volere dire":{ en:"to mean", t:[L("voglio dire,vuoi dire,vuol dire,vogliamo dire,volete dire,vogliono dire"),L("ho voluto dire,hai voluto dire,ha voluto dire,abbiamo voluto dire,avete voluto dire,hanno voluto dire"),L("volevo dire,volevi dire,voleva dire,volevamo dire,volevate dire,volevano dire"),L("vorrò dire,vorrai dire,vorrà dire,vorremo dire,vorrete dire,vorranno dire"),L("vorrei dire,vorresti dire,vorrebbe dire,vorremmo dire,vorreste dire,vorrebbero dire"),L("voglia dire,voglia dire,voglia dire,vogliamo dire,vogliate dire,vogliano dire")] },
  volere:{ en:"to want", t:[L("voglio,vuoi,vuole,vogliamo,volete,vogliono"),L("ho voluto,hai voluto,ha voluto,abbiamo voluto,avete voluto,hanno voluto"),L("volevo,volevi,voleva,volevamo,volevate,volevano"),L("vorrò,vorrai,vorrà,vorremo,vorrete,vorranno"),L("vorrei,vorresti,vorrebbe,vorremmo,vorreste,vorrebbero"),L("voglia,voglia,voglia,vogliamo,vogliate,vogliano")] },
  separarsi:{ en:"to split up, to separate", t:[L("mi separo,ti separi,si separa,ci separiamo,vi separate,si separano"),L("mi sono separato/a,ti sei separato/a,si è separato/a,ci siamo separati/e,vi siete separati/e,si sono separati/e"),L("mi separavo,ti separavi,si separava,ci separavamo,vi separavate,si separavano"),L("mi separerò,ti separerai,si separerà,ci separeremo,vi separerete,si separeranno"),L("mi separerei,ti separeresti,si separerebbe,ci separeremmo,vi separereste,si separerebbero"),L("mi separi,ti separi,si separi,ci separiamo,vi separiate,si separino")] }
});
const PHRASES = [
  "coltello da bistecca", "restavano bloccati", "nello stesso tempo", "il trono di spade", "restava bloccato", "si sono separate", "stava in piedi", "in modo strano",
  "hanno studiato", "hanno trovato", "sono spariti", "non può più", "stati uniti", "più pesante", "secondo te", "ha vissuto", "tirava giù", "ha pensato", "più comune",
  "più grande", "che cos'è", "si chiama", "il doppio", "lo guarda", "di dietro", "vuol dire", "in branco", "più forte", "si muove", "in piedi", "ha visto", "di terra",
  "in tanti", "c'è più", "c'erano", "è morto", "in alto", "di oggi", "del sud", "lo sai", "c'era", "dov'è", "c'è"
];
/* words that nobody saves (articles, prepositions, names…) */
/* words that nobody saves: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set([
  "il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "siberia", "lyuba", "wrangel", "egitto", "europa", "asia", "america", "spagna", "alaska",
  "beringia", "los", "angeles", "california", "jefferson", "thomas", "megalonyx", "jeffersonii", "sid", "manny", "dna", "tv", "argentina"
]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  mammut:{ src:"../../images/ig-mammut-909a3b.avif", alt:"Un modello a grandezza naturale di un mammut lanoso, con il pelo lungo e le zanne curve", cap:"Un modello di mammut lanoso.", credit:"Thomas Quine", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg" },
  lyuba:{ src:"../../images/ig-lyuba-7d1a2c.avif", alt:"Una copia a grandezza naturale di Lyuba, il cucciolo di mammut, sdraiata su un fianco", cap:"Una copia di Lyuba: 85 cm, la grandezza di un cane grande.", credit:"Thomas Quine", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Baby_Mammoth_Lyuba.jpg" },
  zanne:{ src:"../../images/ig-zanne-ab810f.avif", alt:"Due grandi zanne di mammut, lunghe e curve, in un museo", credit:"Лапоть", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Mammoth_tusks_-_Rybinsk_museum-reserve.jpg", note:"cropped" },
  pelo:{ src:"../../images/ig-pelo-2f0d65.avif", alt:"Peli di mammut lunghi e sottili, color oro e marrone", credit:"James St. John", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Mammuthus_primigenius_mammoth_hair_(Upper_Pleistocene;_Yakutia,_northern_Siberia,_Russia)_(15460859952).jpg" },
  testa:{ src:"../../images/ig-testa-f57428.avif", alt:"La testa di un modello di mammut: le orecchie sono nascoste nel pelo", credit:"Thomas Quine", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg", note:"cropped" },
  yuka:{ src:"../../images/ig-yuka-bf7ea5.avif", alt:"Yuka, un giovane mammut trovato nel ghiaccio, con la pelle spessa e il pelo", pos:"72% 62%", credit:"Cyclonaut", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BC%D0%BE%D0%BD%D1%82%D1%91%D0%BD%D0%BE%D0%BA_%D0%AE%D0%BA%D0%B0.JPG" },
  wrangel:{ src:"../../images/ig-wrangel-fea809.avif", alt:"Tundra e colline basse sull'isola di Wrangel, con un fiume", cap:"L'isola di Wrangel oggi.", credit:"Grichanov I.Ya. & Khruleva O.A.", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:Landscape_of_Wrangel_Island_Nature_Reserve_(Chukotka,_Russia)_1.png" },
  labrea:{ src:"../../images/ig-labrea-lakepit.avif", alt:"Il lago nero di La Brea a Los Angeles, con i modelli di un mammut bloccato nel catrame", cap:"Il lago nero oggi, con i modelli di mammut.", credit:"Jerrye & Roy Klotz MD", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:LA_BREA_TAR_PITS,_LOS_ANGELES.jpg" },
  smilo:{ src:"../../images/ig-smilo-model-nhm.avif", alt:"Un modello di smilodonte con la bocca aperta e i denti lunghi", credit:"John Cummings", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Saber-toothed_cat_model_(Smilodon_fatalis),_Natural_History_Museum,_London.jpg" },
  skull:{ src:"../../images/ig-smilo-skull.avif", alt:"Il cranio di uno smilodonte con i due denti lunghi", credit:"Dallas Krentzel", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Smilodon_skull_close_up_Page_museum.jpg" },
  smiloq:{ src:"../../images/ig-smilo-model-nhm.avif", pos:"30% 55%", alt:"Foto 2", credit:"John Cummings", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Saber-toothed_cat_model_(Smilodon_fatalis),_Natural_History_Museum,_London.jpg" },
  tiger:{ src:"../../images/ig-tiger.avif", pos:"60% 45%", alt:"Foto 1", credit:"Appaloosa", license:"CC BY 3.0", url:"https://commons.wikimedia.org/wiki/File:Portrait_Panthera_tigris_altaica_Leipzig_Zoo_2013.jpg" },
  lion:{ src:"../../images/ig-lion.avif", pos:"55% 40%", alt:"Foto 3", credit:"William Warby", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Panthera_leo_(male)_Colchester_Zoo.jpg" },
  slothnow:{ src:"../../images/ig-sloth-today.avif", alt:"Un bradipo di oggi appeso a un albero", cap:"Un bradipo di oggi, in Costa Rica.", credit:"Charles J. Sharp", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Brown-throated_sloth_(Bradypus_variegatus)_female.jpg" },
  megaterio:{ src:"../../images/ig-megatherium-model.avif", alt:"Un modello di megaterio in piedi sulle zampe di dietro, con artigli lunghi", credit:"Hunsvotti", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Megatherium_model_at_Heureka_(front).jpg" },
  scava:{ src:"../../images/ig-megatherium-model.avif", pos:"50% 22%", alt:"Un modello di megaterio in piedi sulle zampe di dietro, con artigli lunghi", credit:"Hunsvotti", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Megatherium_model_at_Heureka_(front).jpg" },
  megalonyx:{ src:"../../images/ig-megalonyx-skeleton.avif", alt:"Lo scheletro di un bradipo gigante, Megalonyx, in piedi", credit:"Daderot", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Megalonyx_jeffersonii_-_Natural_History_Museum_of_Utah_-_DSC07263.JPG" },
  direwolf:{ src:"../../images/ig-direwolf-restoration.avif", alt:"Un disegno di un metalupo che cammina", cap:"Un metalupo, come era forse da vivo.", credit:"Erwin S. Christman", license:"pubblico dominio", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg" },
  skullwall:{ src:"../../images/ig-direwolf-wall.avif", alt:"Un muro arancione con tanti crani di metalupo", cap:"Il muro dei crani a La Brea.", credit:"Maarten Heerlien", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
/* the parts of the world of this course, for the shared maps (ll-maps.js) */
Object.assign(MAPS.world, {"bridge": "M101.7,24.7L101.7,24.7L112.3,26.8L111.3,33.4L100.3,40.1L89.4,47.1L73.7,48.2L73.7,48.2L87.3,36.2L101.7,24.7ZM726.3,48.2L715.4,46.3L704.6,44.7L704.6,44.7L694.1,35.1L683.1,25.7L698.3,24.7L712.7,36.2L726.3,48.2ZM683.1,25.7L694.1,35.1L704.6,44.7L690.2,37.9L683.6,29Z", "ice": "M127,49.4L139.1,40.1L152.5,33.4L168,24.7L176.1,20.4L185,16.3L205.2,12.3L221.2,11.9L236.4,12.3L241.8,14.1L246.5,16.1L250.4,18.2L253.7,20.4L256.9,23L259.6,25.6L263.7,31.2L266,37.8L267.4,44.7L268.9,58.9L267.6,73.6L256.6,83.6L243.1,88.7L228.6,96.4L216.7,95.1L205,93.8L196.9,83.6L190,81.6L182.7,79.9L173.3,79L163.6,78.6L149.3,76.1L139.1,73.6L136.9,66L134,58.9L130.9,54ZM290.8,49.4L290.2,42.4L289,35.6L289,29L288.4,22.5L289.9,15.3L290.4,8.5L300.1,5.6L312.3,3.1L326.6,2.1L342.4,1.5L347.6,3.1L351.6,4.8L354.8,6.6L357.4,8.5L353.7,15.3L350.8,22.5L340.2,27.8L331.3,33.4L324,37.1L317.3,41L305.4,49.4ZM362,63.7L362.8,56.5L368.5,50.5L374.9,44.7L378.8,40L383,35.5L387.8,31L393.3,26.8L396.2,22.5L399.6,18.2L403.9,14.2L409.2,10.4L418.1,7.4L429.7,4.8L445.5,5.5L460.1,6.6L473.3,9.3L484.2,12.3L490.2,17.3L495.2,22.5L489.7,26.7L485.2,31.2L475.4,35.4L467,40.1L458.5,44.5L451,49.4L444,55.2L437.7,61.3L428.2,64.1L419.2,67.4L409.6,66.5L400,66.2L384.7,67.4L369.2,68.7Z", "ranges": {"mammut": "M94.3,30.4L102.8,29L114.3,26.1L126.2,23.6L133.9,25L140.7,26.8L153.5,29L150.3,35.6L138.4,44.7L123.4,49.4L106.6,51.7L87.5,56.5L76.8,54.1L71.2,50.6L82.5,40.3L94.3,30.4ZM728.8,50.6L723.9,49.4L709.4,49.4L702,51.5L695.5,54.1L689.7,58.7L684.8,63.7L680.4,68.5L676.5,73.6L670,79.6L664.2,86.2L655.2,88.4L646.7,91.3L636.9,92.3L627.5,93.8L614.3,90.9L601.2,88.7L585.2,85.5L569.3,83.6L553.9,81.8L538.6,81.1L523.8,81.8L509.5,83.6L499.5,83.4L489.6,83.6L479.6,83.4L469.7,83.6L460.7,83.4L451.8,83.6L436,86.2L420.1,88.7L404,86.2L389.9,88.7L375.7,91.3L361.1,98.9L361.1,98.9L361.8,88.7L370.7,74.8L380.6,72.4L392.3,68.7L407.6,66.2L417,64.7L426.6,63.7L433.5,60L440.9,56.5L446.9,50.4L453.8,44.7L459.4,40L465.9,35.6L476.7,31.2L487,26.8L491.8,23.5L497.5,20.4L511.1,21.5L517.1,18.8L524.2,16.3L532.1,14.6L541,13.3L552,14.6L562.5,16.3L574.5,17.6L586,19.4L597,19.7L608.1,20.4L629.8,22.5L648.6,24.7L666.4,25.7L677.1,23.6L687.7,26.8L703.2,31.2L705.7,30.4L717.5,40.3L728.8,50.6ZM165,83.6L174.6,84.6L183.8,86.2L198.8,88.7L208.4,90.3L217.6,92.5L233.4,93.8L226.3,104.1L215.6,105.1L204.9,106.7L193.1,105L180.9,104.1L172.3,100L163.3,96.4Z"}});
MAPS.wrangel = {"vb": [0, 50, 400, 250], "land": "M168.3,117.7L169.3,117.5L170.3,117.1L171.2,117.1L172.1,117.4L173,117.4L174,117L174.7,117.1L175.4,117.5L178.2,118.3L178.7,118.6L179.5,119.6L180,120L180.5,120.6L181,121.5L181.9,122.6L183.4,123.8L183.7,124.2L183.9,125.1L183.7,126.1L181.6,128L180,128.5L177,128.8L172.8,130.1L171,130.4L170.5,130.3L169.1,129.2L167.4,128.6L166.6,128.9L164.9,130.3L161.6,130.4L159.6,131.3L159.2,131.3L158.6,127.6L158.5,126.7L159,125.6L160.1,124.2L160.6,123.2L163,121.6L165.2,119.3L166.3,119L167.5,118ZM231.5,276.5L231.7,277L232.6,276.9L233.9,277L235.4,277.4L236.8,277.1L238.5,275.5L239.5,275L240.6,274.8L241.8,275L243,275.7L243.5,276.1L243.9,276.9L244.2,277.9L244.6,278.6L246.8,279.3L248.2,279.5L248.5,280L248.9,280.6L250.1,281L251.3,280.7L251.9,280.8L254,280.7L256.5,281.1L256.3,283.1L255.6,284L253.2,284L251,284.5L250.1,285.6L249.4,286.9L249.4,288.1L249,288.7L248.5,289L248.1,288.4L247.4,286.4L246.9,285.8L246.5,285.5L245.3,284.9L244.2,284.6L243.5,284.6L242.9,283.9L242.6,282.9L242.1,282.4L241.2,281.7L240.2,281.2L237.2,280.1L236.3,280L235.3,280.2L234.3,280.8L233.4,281.8L232.4,282.5L231.3,282.7L230.3,282.4L229.3,281.6L228.8,281L228.5,279.9L228.5,278.9L228.5,277.9L228.9,275.4L229.8,274.9ZM287.6,336.2L288.6,337L289.1,337L290.6,336.5L291.2,336.6L291.7,337L292.2,337.6L292.4,338.7L292.3,339.8L292.6,341.1L292.6,341.8L293.5,342.5L294,343.5L294.2,344.7L292.5,345.3L290.8,345.7L289.4,346.7L289.1,347.3L289.5,348.2L289.1,348.4L288.7,348.3L287.8,347.6L287,347.3L284.1,347.1L280.2,345.2L278.6,344.9L276.9,343.4L275.2,341.4L276.1,340.9L277,340.7L281.1,340.4L281.4,338.8L281.9,338.3L283.1,337.7L284.3,336.7L284.8,336.6L285.4,336.9L286.5,336.2L287,336ZM30.4,-5L30.5,-4.9L32.2,-3.2L32.3,-1.8L32.5,-0.9L32.6,-0.1L33.2,-0.2L33.9,-0.6L34.3,-0.5L34.5,-0.2L31.4,2.9L30.9,3.1L29.2,3.3L26.3,3.1L25,2.8L22.7,1.3L19.8,-1.3L19.2,-2.4L19.1,-3.2L19,-5L30.4,-5ZM-5,45.1L-4.5,46L-4,48.1L-4.1,50.4L-4.4,51.2L-4.9,52.2L-5,52.2L-5,45.1ZM-5,64.5L-4.6,64.8L-3.2,67.7L-2.9,69.5L-3.2,73.9L-3.9,73.9L-5,73.6L-5,64.5ZM-5,74.3L-2.8,78.5L-1.2,79.4L2.9,80.8L4.8,81.9L9.2,82.1L13.3,82.9L16.5,84.6L18.8,84.4L23.3,86.7L27.5,89.2L30.6,91.5L33.6,95.2L36.2,99.5L37.3,103.1L37.4,104.1L37.3,106.2L36.9,107.9L36.3,110.1L35.4,111.7L34.4,112.6L33.4,113.8L32.7,115.6L31,117.5L31,119.3L32.4,121.1L35.7,124.1L36.4,125.5L35.4,128.3L34.8,130.7L33.4,135.2L33.6,136.6L34.3,138.1L33.9,139.7L30.6,143.7L29.4,144.3L27.9,145.2L29.7,145.4L31.3,144L33.5,141.3L34.5,141.1L35.4,140.3L36.6,137.3L37,134.5L37.8,132.7L38.7,131.3L42.6,129.3L44.5,128.6L46.1,128.4L50,129.2L52,129.2L53.7,130.3L55.1,130.7L56.9,130.6L58.2,131.4L59.8,134.3L67.8,137.5L69,138.7L74.3,141.3L74.8,141.4L76.3,140.8L81.1,138.2L82.6,138.9L83,139.7L83.3,141.3L83.7,142.4L83.5,145.1L83.1,148.6L83.7,149.4L84.8,150L86.9,151.9L89,154.2L88.9,157.5L89.6,160.4L92.8,161L96.3,161.2L100.5,157.7L100.9,155.9L100.7,153.2L100.1,150.5L100.1,146.5L97.5,145L98,143.9L99.4,142.9L100.9,141L101.4,139.5L101.9,136.1L104.4,137L106.8,137.9L111.3,140.5L115.1,141.9L117,143.3L118.1,144.6L119.4,145.7L120.3,143.9L121,143.5L122.7,145L124.1,145.6L126.7,145.9L129.8,146.9L133.3,147.4L136.5,147L137.6,147.4L138.8,148.2L140.6,150.4L143.8,153.3L147,154.4L150.4,157.1L153.9,158.4L156.6,160L157,160.5L157,161.2L157.2,161.9L159.4,162.8L163.1,168.1L164.1,168.8L164.1,168.8L165.4,169.7L166.8,170.6L167.4,170.4L167.7,170.5L168.5,171.8L169,172.3L171.8,174L173.1,175.6L174.1,177.5L173.6,177.1L172.6,175.9L172.6,177.2L172.9,178.2L174.5,179.2L176.1,180L177.1,180.9L177.5,181.6L177.6,182.9L177.3,184.1L178.3,183.7L179.3,182.7L178.8,181.9L175.9,178.9L175.3,177.9L176.1,178.5L180.2,182.3L181.3,183.7L180.8,183.9L180.4,184.7L180.7,185.1L181.3,184.8L182.1,184.7L182.9,185.2L183.8,186.2L185.7,187.3L197.4,196.4L197.6,197.9L198,198.7L198.2,199.6L198.2,201.1L197.1,202.9L198.8,202.7L199.1,202.5L199.5,201.7L200,201.3L200.6,201.8L201.2,203L201,204.6L200.5,206L200.5,208.2L200.9,210L201.3,210.8L201.7,211.7L201.8,214.4L201,215.5L200.6,217.6L201.1,217.8L202.6,218L203.1,218.4L204,219.3L204.2,220.2L204.4,221.4L204.7,222.6L204.9,223.2L205.1,223.1L206,221.5L206.4,221L207.3,220.5L207.9,222.4L207.6,225.4L207.9,225.4L208.1,225.1L208.4,224.3L208.9,223.8L209.4,222.7L209.8,221.3L209.3,220.2L208.6,219.5L207.2,219.2L206.4,218.4L206.1,217.4L206.8,217L207.5,216.2L207.9,214.4L207.7,213.4L207.6,212.5L207.2,211.1L206.6,210.3L205.6,210L205.2,209.2L204.5,209.2L203.8,209L203.5,208.8L203.5,208.2L204.3,208L208.7,207.8L210.3,207L211,207.2L211.8,207.8L214.4,208.4L214.3,208.8L213.9,209.1L213.2,210.8L213,211.7L213,212.9L213.7,213L214.4,212.5L214,211.6L213.9,210.5L214.2,210L214.5,209.9L215.2,210.7L216,210.9L218.5,211.2L219.3,211L219.5,210.6L219,210.1L215.6,209.1L215.6,208.5L218.6,209.2L220,209.8L221.4,210.3L223.3,210L225.2,210.7L227.1,212.9L228.9,215.7L230.7,217.3L232.5,218.4L235.7,221.6L236.1,221.9L236.4,222.4L235.9,223L235.5,223.9L236.4,223.2L237.4,222.7L237.9,222.8L238.3,223.2L238.7,223.9L238.9,224.6L238.5,225.2L241.4,225.1L242.3,225.5L242.9,227.1L242.2,228.4L241.6,228.2L241.1,227.8L240.7,227.8L239.4,228.4L237.6,230.1L236.6,231.5L236.4,232.4L236.8,234.6L236.7,235.7L235.9,236.4L233.9,236.2L233.1,235.8L232,235.2L231.1,234.5L229.8,233.2L229.4,233.1L229.2,233.4L229.6,234.2L230.5,235.3L232,236.6L232.8,238.1L232.4,238.9L231.9,239.1L231.5,239.1L230.2,238.7L229.3,238.6L226.7,239.2L225.7,239.6L225.4,239.3L225.3,238.7L223.8,238.2L222.9,238.2L222.5,238L222.2,237.3L221.2,236.3L219.8,236L218.8,235.9L218.3,236.2L220.3,237.5L222,239.7L221.7,240.2L221.5,240.7L222.5,240.7L223.1,240.5L223.3,241.1L222.9,243.6L222.6,244.1L219.6,244.8L220.4,245.2L221.2,245.3L222,245.1L222.8,245.6L223.4,247.1L223.6,248.7L222.9,249.6L222.1,250.4L220.5,251.6L218.8,252.2L217.9,252.1L217.1,252.4L216.5,253L216.4,253.6L217.1,253.2L217.9,253.3L218.8,254L218.7,254.6L218,255.3L217.8,255.8L218.1,256.6L218.1,257.3L218.5,257.7L219.4,257.8L220.5,258.2L221.7,258.9L222.1,259.4L222.5,260.2L222.7,261.1L222.5,261.5L220,261.7L219.6,261.6L219.4,260.6L219.1,259.9L218.1,259.4L217.7,259.8L218.1,262.5L217.7,263.3L217.3,264L216.1,264.4L215,264.2L214.1,262.9L214.1,261.8L214.7,261.1L214.6,260.2L214.4,259.2L213.9,260.4L213.2,261.4L212.1,262.8L211.6,262.9L211,262.8L209.6,261.9L208.6,261.1L206.9,258.6L205.9,257.4L203.7,255.8L201.5,254.6L199.7,253.9L198.7,254L197.8,254.3L196.6,254.1L196.2,253.8L195.9,253.2L195.6,252.8L193.9,251.2L192.8,249.9L192.7,249L193,248L192.8,245.4L192.3,243L190.9,240.6L187.1,239L184.1,237.9L183,237.6L182,237.8L179.3,239.6L177.5,239.9L172.4,239.7L171.6,239.5L170.9,238.6L170.8,237.4L171.1,235.4L171.1,234.5L170.9,234.2L170.7,234.2L169.7,233.3L168.9,231.9L168.3,230.4L167.9,228.4L168.6,228.4L169.4,228.9L169.6,228.5L170,226.7L170.7,225.9L171,225.3L171.5,223L171.7,221.3L170.9,222.1L169.7,224.4L169.1,225.1L168.7,225.4L168.3,225.5L167.4,225L166.8,224.3L167,222.1L166.7,221.5L166.4,221.9L166.2,222.7L165.4,222.8L165,223.1L165.1,224.5L164.9,225.6L164.1,226L162.6,226.1L162.1,225L161.5,226.5L161,228.3L160.8,230.6L161.1,232.6L161.8,233.5L163.3,235.1L163.9,236.1L164,237.4L163.8,238.5L162.9,239.9L162.3,241.1L161.1,243.8L160.4,244.9L157.7,247.1L156.2,247.6L154.6,249.8L152.7,251.6L150.1,252.2L145.9,254.8L144.3,255.2L142.5,253.6L138,252.2L136.7,250.8L135,247.5L134.4,247L133.9,245.7L131.6,244L129.3,244.6L127.6,243.7L127,244.1L127.8,244.7L129.4,245.3L131.9,245.4L132.7,245.8L133.3,247L133.9,248.8L133.1,249.8L132.4,250.1L130.6,248.6L128.2,248.5L127.2,248L124.4,245.5L121.7,247.5L118.3,248.2L115.7,247.9L110.8,249L112,249.2L115.6,248.5L117.6,248.8L120.6,248.5L122.3,247.9L123.1,247.3L124.2,246.6L125.1,247.1L125.6,248L125.9,249.3L126.1,250.9L125.4,251.7L124.8,252L124,253L127.4,251.5L129.1,252.9L130.1,252.9L132.1,251.4L135.1,250.7L135.4,250.9L135.6,251.5L134.8,254.7L134.7,257.3L136.5,260.4L138.6,262.3L139.4,262.4L140.2,262.2L140.7,260.7L141.3,259.7L141.9,260.8L142.4,261.9L143,264.6L142.9,265.4L142.5,267L143.2,267.7L144.2,268L144.3,270.5L144.3,274.1L143.8,274.3L143.3,274.3L141.6,275L141.8,275.7L143.4,276.2L143.8,276.9L143.3,278.5L143.3,279.3L143.9,279.5L144.4,278.6L144.4,277.2L144.6,276.6L145.5,279.6L145.4,280.6L146.2,282L148.8,284.1L149.2,285L149.2,286.4L148.5,286.7L147.8,287.6L148.1,289.1L148.7,290.2L149.8,290.7L150.2,292.6L150.1,294.3L149.1,295.7L147.2,297.6L146.1,298.3L145.5,299.7L145.3,301.2L144.6,301.1L143.9,300.4L135.6,295.7L132.4,294.6L129.5,294.1L129,293.8L129.2,292.9L129.4,292.1L130,291.2L129.9,290.3L129.5,290.1L129.1,290.8L128.3,290.7L127.6,289.8L127,290L126.6,291L126.3,291.6L126.2,292.3L126.5,292.9L128.1,293.8L127.7,294.4L125.3,294.6L123.4,295L120.7,296.5L119.5,297.7L112.5,299.9L110.7,300.8L110,300.8L109.1,301L108.2,302.2L104.2,303.5L103.4,303.2L102.2,304.6L101.2,305.4L99,305.1L97.6,305.3L94.2,307.1L92.5,306L89.8,308.7L86.8,311.2L86.1,311.1L84.5,309.5L83.9,310L83.9,311.3L84.4,312.7L83.9,312.9L83.2,312.4L82.7,312.3L82.2,312.6L82.1,313.5L80.8,314.4L80,314.3L79,314.5L78.5,315.4L78.5,316.6L76.6,317.4L74.9,318.8L74.2,318.9L73.3,319.5L72.3,319.8L71.4,319.5L68.6,321.3L62.6,324.1L61.1,324.2L59,325L58.6,325.7L58.4,326.7L57.3,328.2L55.5,332.1L55.1,332.8L54.4,333.5L52.6,332.6L51.3,330.7L50.9,329.8L50.9,328.9L51.1,327.5L50.9,326.8L50.6,326.4L49.5,322.6L46.8,319.5L46.5,318.6L42.2,318.1L41.1,317.8L39.3,316.7L36.1,316.2L32.1,316.4L30.7,316.9L26.6,317L23.6,318.1L16.8,323.5L15.2,324.6L14.6,324.7L13.7,324.6L13.8,323.1L14,322L14.9,320L16,318.4L17.5,315.4L18,314.2L18.8,313L17.2,312.6L14.3,314.2L10.2,315.4L8.5,315.5L6.8,316.4L5.9,316.3L4.7,316.5L3.7,319.3L2.7,320.8L2,320.9L1,320.6L0.5,319.8L0.2,317.1L-0.7,315.4L-1.5,314.9L-2.2,315L-3.9,316.1L-5,316.8L-5,315.8L-5,315.8L-4.9,315.6L-5,315.4L-5,297L-5,297L-4.4,296.9L-3,296.6L-3.7,294L-3,293.1L-2.5,292.6L0.7,291.1L2.4,289.5L2.6,288.6L2.6,288L1.4,286.6L2.3,284.9L3.2,283.5L4.9,282.6L6.3,279.7L7.5,276.5L10.2,272.2L11.2,271.4L14.7,270L15.4,270.2L17,271.6L18.9,272.7L19.4,273.7L19.8,273.1L19.9,272.3L20.6,272.1L21.7,272.9L21.8,271.9L18.9,270.4L17,268.7L15.7,266L14.6,265L13.2,264.7L4.3,264.6L3.6,265.2L2.9,266.1L2.9,267.9L2.2,268.4L1.7,268.7L0.9,269.6L-0.2,271.4L-0.8,273.4L-2.8,276L-3.6,277.8L-2.2,279.5L-2,280.4L-2.8,281.2L-3.6,281.7L-4.3,282.3L-4.8,282.4L-5,282.4L-5,74.3ZM44.7,102.5L44.1,102.6L43.3,102L43.2,101.3L43.8,99.9L43.9,99.7L44.5,100.2L44.7,101.2ZM90.7,144.3L88.8,143.9L85.5,141.1L84.4,139.8L83.7,138.3L82.8,137.1L82.7,136.7L83.1,136.1L83.6,135.6L85.3,134.5L86.3,134.2L87.4,134.3L93.5,138.7L93.6,139.3L93.6,139.8L93.2,140.8L92.6,140.8L92.2,141.4L91.4,143.4L91.2,143.9ZM222.3,340.6L224.5,341.8L225.9,341.6L227,342.7L227.5,343.5L225.9,343L223.5,343.1L220.2,340.6L219,340L219.2,338.5L220.5,337.7L221.1,339.7ZM252.6,403.9L251.5,404.9L250.5,404.7L250.1,404L250.1,403.7L253,402.7ZM345.9,361.7L345.2,362.2L344.4,362.2L343.3,360.4L343.8,360.3L344.5,358.8L346.5,357.3L347,357ZM34.7,140.1L34.4,140L35.1,138.8L35.4,138.3L35.1,137.1L34.2,136L34.1,135.3L34.7,133.6L36,131.2L36,129.7L36.7,128.5L38.6,127.8L39.5,127L40.5,126.4L40.5,126.6L40.9,127.6L40.1,129.3L39.2,130.3L37.9,130.3L37.5,131L37,132.5L36.3,134.4L35.8,136.1L35.8,138L35.6,138.9L35.2,139.7ZM405,361.8L404.5,362.2L404,362.9L404.2,363.5L404,364.1L403.2,365.3L403,366.6L402.7,366.9L400.9,367.7L400.6,368.2L400.9,369.8L400.6,369.9L399.8,369.8L399,370.4L397.5,372.6L397.2,373.4L397.3,373.7L397.7,373.9L398.5,374.8L398.7,375.5L398.5,377.6L398.2,378L397.4,378.7L397.4,379.9L396.5,380L395.8,380.4L395.5,381.3L395.1,381.8L394.6,382.1L394.1,382.8L393.6,384.1L393,385L392.4,385.5L391.7,385.7L391,385.8L390.4,386.1L390,386.6L389.7,387.3L389.7,389.1L389.4,390L389.1,390.2L388.4,390.3L387.3,390.2L386.2,390.7L384.8,392.1L384.5,393L385.6,392.9L386.2,393L386.2,393.2L385.7,393.6L384.8,393.8L384.3,394.2L383.7,394.8L382.1,395.7L381.5,396.2L380.7,398.5L380.6,399L380.8,399L381.5,398.7L382.4,398.7L383,399L383.4,399.4L383.9,400.3L384.1,400.4L382.8,402.5L382.6,403.3L382.3,403.7L382.1,403.5L381.4,401.8L381.2,401.5L380.8,401.6L380.6,402.2L380.2,404.6L380,405L361.5,405L361.5,405L361.8,403.8L363.1,401.8L364.1,400.8L366.3,397.7L371.1,393.9L372,392L373.4,389.8L374,389.2L374.2,389.8L374.6,390.4L375.9,390.4L376.7,390.4L377,390.1L377,389.5L376.5,388.4L376.2,387.3L376,386.3L376,385.5L376.4,383.8L377.2,381.9L378.3,379.5L379.1,378.4L379.9,377.7L380.6,376.6L381.7,374.2L382.1,373.8L383.1,373.1L383.6,373.1L384,373.5L384.3,373.8L385.5,373.7L386.2,373L386,372.9L385.3,372.9L384.9,372.7L384.2,371.7L383.3,371.2L382.9,370.4L382.7,369.2L382.5,366.1L381.9,363.1L382,361.2L383,360.3L385.3,359.1L383.7,358.8L383.1,359L382.1,358.9L381.2,357.1L380.8,355.8L381.1,354L382.6,350.7L384.7,348.1L384.3,348.1L383.8,347.6L384,343.7L384.2,340.1L383.5,343.3L382.3,346L377.8,349.9L374.8,353L373.2,354L371.9,353.8L370.6,352L369.9,351.4L368.9,350.3L368.8,348.6L369,347.3L370,346.8L371.4,347L372.5,346.7L370.8,346L368.6,345.5L367.7,346.1L367.5,347.9L366.8,349.3L365.9,349.1L365.3,348.8L366,350L365.8,352.3L366,353.8L367.8,357.4L368,359L366.6,360.1L364.9,359.2L361,355.1L359.7,354L357,352.2L356.3,352.7L355.7,354.1L354.9,354.6L352.2,353.5L350.8,352.5L349.5,351.2L348.1,352.5L346.9,353.8L345.7,355.8L344.6,356L341.9,358.1L341.6,358.2L341.4,359L341.1,359.4L341,361L337.2,363L333.1,363.2L334.4,362.1L335.8,361.1L336.8,359.4L335.9,357.5L335.5,356.5L335.3,355.2L336.4,353L334.9,353.4L334,354.2L332.9,353.1L331.9,350.5L332.6,348.7L332.8,347.4L332.9,345.6L332.7,344.1L331.4,341.9L328.1,337.2L326.3,333.5L324.2,331.8L324.8,328.2L325.6,324.8L327.2,323L327,322.9L326,323.1L325.3,323.4L324.9,324.5L324.5,325.4L323.3,329.7L322.4,331.9L321.7,332.6L323.1,333.1L323.5,333.7L324,335L324,336.8L323.8,337.9L322.2,338.1L321,339.8L317.9,341.9L313.5,343.7L311.3,344L308.7,342.6L308.5,341.6L308.4,340.7L304.6,338.2L302.2,335.5L300.9,335.7L299.6,335.1L298,334L298,333L298.1,332.2L297.1,331.9L296.1,332.1L294.8,331.9L297.4,327.5L298.1,324.7L299,324.2L300.3,324.4L302.1,325.1L303.5,325.4L304.1,325.8L304.8,326.6L304.5,328.2L304.1,329.4L304.7,329L306.2,327L307.2,325.3L307.8,325.3L308.3,325.5L309.2,326.9L310.3,328.3L312,326.5L312.8,324.5L311.7,323.8L310.6,323.6L307.8,323.4L308.4,322.8L310.1,322.5L310.7,321.9L309.8,321.3L308.9,320.9L306.9,323.4L302.6,324L299.4,323.3L296.4,324L295.9,323.9L295.2,323.3L296.7,321.5L297.7,320.4L297.7,320L297,320L295.8,320.6L295.1,320L295,318.8L294.8,318.9L294.4,319.7L293.6,319.4L292.9,319L293.2,318.3L293.7,317.4L293.4,317.4L292.8,317.6L292.4,318.8L292.7,319.6L292.9,320.8L291.9,321.2L291.1,321.2L290.3,320L289.3,317.5L287.6,317L287,315.8L287.8,313.8L287.2,313L286.1,312.9L284.9,314L284.3,313.3L284,312.4L283.8,311.2L284.2,311.1L284.5,311.3L286.9,310.2L287.1,309.8L285,309.1L284.3,308.1L285,307.4L286.5,307.1L288.4,306.1L287.4,305.1L287.1,304.5L286.8,303.5L286.9,301.7L288.7,297.3L290.5,293.6L291.1,292.7L292.1,292.1L293.2,292.3L294.3,292.8L294.4,292.5L294,292.2L293.4,290.9L294.7,290.2L295.3,288.5L295.3,288L294.5,288.8L293.7,290L293.3,289L292.7,286.6L292.7,284.2L292.9,283.1L293.5,282L295.6,281.3L296.1,281.4L296.1,280.9L294.5,279.7L294.9,278.4L295.3,277.8L297.8,276.4L299.3,276.4L301.3,277.1L302.6,278.3L302.6,279L302.4,279.4L301.9,280L301.8,280.4L301.9,280.6L302.6,279.7L303.7,278.5L304.5,278.7L305.2,279.4L305.8,279.3L307.7,278.2L308.6,277.3L309.5,275.3L310.9,273.8L312.5,269.6L312.8,268L313.6,267.6L314.3,267.6L315,268.8L315.8,268.9L319.9,267.7L321.8,266.7L323,265.2L324.1,262.9L324.6,261.3L324.6,259.5L323.6,257.3L322.6,255.6L321,251.4L318.4,249.1L316.8,248.5L315.9,248.8L316.2,246.9L318.1,246.7L319.2,246L320,244.9L320.2,244.2L320.3,242.7L319.9,241.3L319.4,240.6L318.6,239.9L317.5,238.8L316.8,238.5L316.4,238.7L314.6,241.7L313.2,242.1L312.1,241.8L311.5,243.5L309.2,245.3L308.1,246.8L306.2,250.5L305.8,252.1L305.1,252.4L303.9,249.7L300.7,247.5L300,248.6L300.6,249.4L301.3,249.8L302.4,249.9L302.1,250.8L302,251.9L300.8,251.1L298.6,250L296.6,249.6L291.6,250.6L288.6,252.7L288.2,252.4L287.9,252.3L287.4,252.8L287.2,253.4L287,253.9L286.3,254.1L284.9,254.1L282.1,253.6L276,253.1L274.3,252.5L272.7,250.6L272.6,249.2L273.1,248.6L272.8,246.6L271.5,246.2L268.8,243.7L267.8,242.6L268,242.4L268.5,242.7L269.3,242.8L271.2,242.2L271.6,240.3L272.9,239.5L274.3,239.6L273.9,239.1L273.5,238.8L270,238.3L269.6,238.7L263.2,237.8L258.1,235.5L257.6,235L257,233.8L257.6,232.5L258.1,231.8L258.3,232.5L258.4,233.2L261,231.3L262.1,229.1L264.8,228.4L265.4,227.8L266,226.6L267,224.6L268.5,223.4L269.6,222.4L271,221.7L272.4,222.3L272.7,222.4L275.1,222.2L275.8,221.7L276,221.4L276.2,220.9L273.7,219.7L273.8,218.8L274,218.2L276.4,216L278.3,215.1L279.3,215L282,212.1L283.6,211.2L286.6,210.2L289.2,209.6L290.1,210.3L288.7,210.4L288.1,210.6L288.5,210.9L289.2,211.3L289.2,212.1L288.7,214.6L289.1,216.4L288.6,217L288.2,218L291.4,220.1L295.6,219.5L297.8,218.5L299.2,219.1L300.3,219L303.2,218L305.6,218.1L306.5,217.7L307.7,213.4L308.3,212.6L309.4,213.1L310.6,213.3L311.2,212.8L312,213.6L311.3,211.6L310.7,210.9L307.1,210.3L305,211.4L304.2,210.8L304.1,209.2L300.9,205.7L299.7,205.1L298.6,205.3L297.7,204.1L296.8,202.4L297.7,201.5L298.5,201L299.5,201.4L300.9,203.5L301.8,203.7L302.1,206L303.6,207.9L306.5,209.3L308.3,208.2L309.7,207.9L310.7,208.1L313.1,209.4L314.2,209.3L317.3,207.6L316.9,205.9L316.3,204.7L315.4,204.1L313.2,204.8L311.2,203.9L309.8,204.6L307.6,207.2L306.1,206.7L305,205.8L303.4,205.1L302.8,203L303.5,200.5L304.1,199.2L303.1,198.5L301.1,198.3L298,199.7L297.7,198.9L297.5,198L296.5,200L295.1,199.9L293.3,200.4L289,199.7L287.2,198.1L286.3,196.8L284.5,192.9L282.7,190.6L271.8,183.5L267.2,181.9L264.8,179.8L263.5,179.4L262.2,179.3L260.6,178.7L261.5,177.6L262.2,177.2L261.6,178.3L262.2,178.5L263,177.8L263.4,177L263.7,174L263.8,169.4L263.3,167.7L268.4,167.3L271.6,166.5L272.7,165.9L276.7,164.5L277.7,163.8L279.4,162L281.3,159L282.6,155.1L282.7,154.1L282.9,154.3L283,154.1L283,152.8L282.7,149.7L283,146.6L285.8,139.2L287,136.2L287.4,134.8L287.9,133.9L288.5,134.6L288.7,134.8L289,135.1L288.6,135.4L288.2,136.4L287.4,137.1L287.3,137.5L287.8,137.3L289.2,136.4L289.9,135.4L293.8,133.1L295.5,130.3L295.5,129.8L298.2,126.1L298.6,126.2L299.3,126.4L298.8,128.4L299.6,128.8L299.5,131.1L300.8,130.9L301.3,131.8L301.2,130.9L300.8,129.7L300.6,128.4L300.6,127.5L301.5,127.7L303.2,126.3L300.8,126.7L298.9,125.1L298.2,125.2L300,121.7L301.8,119.3L302.4,119.2L302.7,119.4L302.9,120L302.5,120.4L302.2,121.2L302.6,121.7L302.9,121.7L303.9,120.9L304.3,120.2L306.7,119.7L307.2,119L307.3,118.6L310.3,117.7L310.8,117.2L312.3,115.1L313.5,112.7L313.9,111.4L314.5,108.4L315.1,106.3L316.5,104.1L317,104.1L316.5,104.6L316.3,105.5L317.2,106.3L321.9,107L322.9,106.8L323.7,107.8L323.8,109L323.1,110.6L321.4,112.6L322.2,112.9L323,113.9L323.7,113.8L324.6,113.1L325.1,112.1L326,109.3L326.1,107.8L326.4,107.4L327.9,107.2L328.9,107.6L330.1,108.5L330.2,109.7L330.1,110.5L331.5,111L332.9,110.7L334.3,111L335.5,108.9L336.7,108.2L338,107.8L339.3,106.4L342.4,106.4L343,105.9L344.2,105.7L345.6,105.9L346.3,106.4L345.6,108.3L346,109.9L346.6,110.3L347.5,110.1L347.9,111L348.5,111L351,109.9L350.9,110.4L351,111L350.7,112.4L355.4,111.2L355.7,110.4L356.5,109.8L358.1,108.1L359,108.2L360.2,108.7L361.1,108.5L361.8,108L362.9,106.1L364.9,105.1L365.9,105.2L366.6,104.6L369.8,104.9L370.9,104.6L373,105.8L373.6,105.5L374,104.4L374.7,104.2L375.6,104.6L376.7,104.4L377.8,105.3L378.5,105.4L382.8,104.4L384.5,103.1L387.3,101.8L388.9,101.7L390.3,100.9L393.6,101.6L394.9,101.3L395.4,101.6L399.1,100.2L399.7,98.6L401.7,97.2L403.1,95.3L404.1,94.7L405,94.4L405,361.8ZM271.6,220.4L271.4,220.5L271.3,220.2L272.1,219.3L273.6,218.1L273.6,218.3L272.8,219.2Z"};
MAPS.americhe = {"vb": [0, 0, 800, 982], "land": "M542.2,965.6L549.3,970.2L557.3,972.1L554.1,975.9L548.5,976.2L545.8,973.6L543.5,976.6L538.1,979.0L531.9,978.1L527.9,975.9L521.8,974.8L514.8,970.5L509.2,966.4L501.8,957.9L506.6,959.5L514.4,964.6L522.0,967.3L525.5,963.8L528.0,958.6L533.9,955.4L538.0,956.3L539.9,959.9ZM600.3,944.5L604.6,948.0L602.3,950.7L593.8,953.0L591.6,950.3L585.9,953.7L583.4,950.3L591.4,945.6L596.2,947.6ZM612.8,453.0L607.1,453.9L605.8,453.2L607.8,450.9L607.5,447.8L611.5,446.7L612.9,447.0ZM578.7,387.6L577.0,389.6L571.9,389.6L567.9,389.9L567.3,386.4L568.3,385.2L573.9,385.3L577.4,386.0ZM501.4,390.5L499.4,391.9L495.5,390.6L491.5,387.6L492.3,385.8L495.2,385.2L496.7,385.5L501.4,386.2L505.0,388.2L506.2,390.4ZM530.5,374.3L536.5,375.6L537.3,374.2L542.6,374.3L546.7,376.4L548.5,376.1L549.8,379.0L553.5,378.9L553.4,381.3L556.5,381.5L559.9,384.5L557.5,387.8L554.2,386.0L551.1,386.4L548.8,386.0L547.6,387.5L545.0,388.0L543.9,386.0L541.7,387.2L539.1,392.7L537.3,391.4L536.9,389.1L532.3,387.7L529.1,388.3L524.9,387.7L521.8,389.2L518.0,386.7L518.6,384.1L524.9,385.2L530.1,385.8L532.5,384.1L529.2,380.6L529.2,377.5L524.9,376.2L526.3,374.0ZM481.6,351.0L484.4,353.9L490.7,353.0L493.1,354.9L499.0,359.9L503.3,363.6L505.6,363.4L509.7,365.1L509.2,367.4L514.3,367.7L519.5,371.0L518.8,372.9L514.2,373.9L509.7,374.3L505.0,373.7L495.2,374.5L499.7,370.0L496.9,367.9L492.5,367.3L490.1,365.0L488.3,360.4L484.5,360.7L478.1,358.5L476.1,356.8L467.2,355.6L464.8,354.0L467.3,352.0L460.6,351.6L455.8,355.8L453.0,355.9L452.1,357.9L448.7,358.8L445.8,358.0L449.4,355.5L450.8,352.6L453.8,350.8L457.3,349.2L462.4,348.4L464.0,347.5L469.8,348.1L475.2,348.2ZM495.9,342.9L494.3,343.3L492.4,338.7L489.8,336.3L491.1,331.2L493.2,331.5L495.7,338.2ZM493.3,320.1L486.0,321.4L485.5,318.4L488.6,317.8L493.1,318.0ZM498.8,320.0L497.8,325.8L496.6,324.8L496.5,320.5L493.4,317.3L493.4,316.4ZM573.9,159.6L578.6,160.6L584.3,160.4L581.6,163.7L579.4,164.2L571.1,160.8L569.3,158.2L571.3,155.7ZM582.8,139.5L579.9,139.7L571.6,137.2L565.5,133.5L567.5,132.9L575.8,134.8L582.4,138.1ZM204.7,144.2L201.5,145.3L191.9,141.7L190.5,138.9L185.5,136.2L184.7,134.0L178.7,132.6L177.1,128.4L177.9,126.6L184.0,128.3L187.5,129.4L193.1,130.3L194.7,132.9L197.2,136.6L202.8,139.9ZM615.5,127.2L612.6,134.0L616.1,131.4L620.5,133.1L618.8,135.8L624.6,137.9L627.1,136.0L633.6,138.4L632.7,144.1L636.7,142.8L638.2,146.9L641.0,151.8L639.5,158.7L636.8,159.0L632.5,157.6L632.8,151.1L630.9,150.1L624.8,156.9L621.1,156.7L624.9,153.0L618.6,151.1L612.1,151.5L600.1,151.3L598.8,149.0L602.2,146.2L599.2,144.1L603.7,139.4L608.0,127.0L611.0,122.6L615.8,119.9L618.7,120.3L617.9,122.3ZM156.6,101.5L162.4,100.8L158.9,109.5L162.9,115.7L160.5,115.7L157.6,112.2L156.1,108.6L153.5,106.3L153.1,102.9L154.0,100.5ZM43.7,78.2L37.0,81.1L34.6,79.2L35.0,75.7L41.1,73.0L44.6,71.9L48.3,72.4L49.9,74.7ZM469.3,41.2L467.4,45.0L464.9,44.4L463.3,42.2L463.5,41.7L465.5,39.6L467.8,39.7ZM454.4,37.2L448.1,41.2L444.1,41.0L442.8,39.1L446.8,35.8L454.4,35.8ZM435.3,16.3L436.4,19.4L439.2,18.3L442.4,20.1L448.6,22.6L455.0,24.8L455.7,28.2L459.7,27.6L463.8,30.0L459.1,32.2L450.4,30.5L447.1,27.3L441.8,31.1L434.1,34.8L432.0,30.6L424.5,31.3L429.2,27.8L429.7,22.2L431.3,15.7ZM800,31.1L796.1,30.5L779.7,28.3L783.7,25.1L770.3,21.7L779.3,20.3L778.1,18.2L766.0,16.6L767.6,12.1L775.3,11.0L786.0,15.8L792.4,12.0L800,13.9L800,31.1ZM488.0,0L488.4,2.9L487.9,3.8L484.7,5.9L484.7,5.9L478.7,6.2L477.0,2.8L478.4,0L488.0,0ZM418.0,0L417.7,0.9L423.1,5.5L428.5,0.5L428.8,0L452.5,0L452.5,0L455.5,2.8L455.1,6.1L444.8,11.0L437.4,12.1L431.7,10.0L430.2,13.5L425.2,19.4L423.7,22.5L417.5,27.3L409.6,27.8L405.3,30.8L405.0,35.4L398.5,36.3L391.6,42.2L385.5,50.3L383.2,56.1L382.7,64.6L391.2,65.9L393.7,72.8L396.4,78.5L404.5,77.0L415.4,80.2L421.2,83.1L425.5,86.6L432.9,88.7L439.2,91.9L449.0,92.3L455.4,93.0L454.8,99.6L457.0,107.3L461.8,115.9L471.1,123.2L475.6,120.7L478.4,112.8L474.5,100.7L470.0,96.7L479.2,93.1L485.5,87.8L488.3,82.6L487.4,77.6L482.9,71.3L475.5,65.7L481.6,58.0L478.6,51.4L475.7,40.0L479.5,38.4L489.2,40.3L495.0,41.0L499.5,39.1L504.9,41.6L512.3,45.8L514.4,48.6L524.5,49.1L525.2,55.3L528.3,64.6L533.7,65.7L538.5,70.1L546.2,66.0L550.4,57.8L553.6,54.4L559.1,61.0L568.2,70.4L576.1,79.4L574.5,84.1L583.0,88.3L589.0,92.6L598.8,94.6L603.0,97.0L606.5,103.4L611.3,104.4L614.2,107.3L616.2,116.0L612.4,118.8L608.5,121.5L599.0,124.3L592.4,130.7L582.3,131.9L569.0,130.3L559.9,130.2L553.7,130.8L549.2,136.4L541.8,139.8L534.0,150.2L527.6,157.4L532.7,156.1L541.6,145.8L553.8,139.3L562.8,138.5L568.7,142.4L563.5,147.6L566.5,156.1L569.2,162.0L577.8,166.0L587.9,164.8L593.0,156.0L594.2,161.7L598.6,164.6L591.5,169.7L578.2,174.4L572.4,177.7L566.0,183.4L561.1,182.8L560.2,176.1L570.4,169.5L560.4,169.8L553.5,170.7L554.9,173.3L548.6,177.2L542.4,179.9L535.9,182.3L532.8,187.5L532.1,188.8L532.3,193.0L534.8,197.3L537.4,197.5L536.5,194.6L538.6,196.3L538.2,198.6L534.0,199.9L531.0,199.8L526.4,201.2L523.6,201.6L520.0,202.0L514.8,204.3L524.1,202.8L526.1,204.3L517.3,206.7L513.2,206.7L513.3,205.7L511.6,207.9L513.5,208.3L512.4,214.1L508.1,220.3L507.5,218.2L506.1,217.8L503.9,215.8L505.4,220.1L507.1,221.5L507.4,224.6L505.5,227.7L502.2,234.1L501.6,233.8L503.3,228.3L499.9,225.2L498.7,218.6L497.7,222.0L499.3,227.1L495.2,225.9L499.6,228.5L500.3,236.1L502.1,236.7L502.9,239.5L504.3,247.6L500.4,253.6L493.7,256.0L489.6,260.7L486.4,261.2L483.1,264.2L482.3,266.9L475.3,272.1L471.7,276.0L468.7,280.8L467.8,286.5L469.2,292.2L471.6,299.1L474.7,304.8L474.8,308.3L478.2,317.7L478.2,323.1L478.0,326.3L476.4,331.2L474.4,332.2L471.1,331.3L469.9,327.7L467.3,325.9L463.6,318.9L460.4,312.7L459.3,309.6L460.5,304.2L458.6,299.7L453.2,292.9L450.6,291.7L444.0,295.4L442.8,295.0L439.5,291.2L435.3,289.2L427.8,290.2L421.9,289.3L416.8,289.9L414.0,291.0L415.3,293.3L415.2,296.6L416.7,298.2L415.4,299.2L412.9,298.0L410.4,299.6L405.6,299.3L400.6,295.0L394.8,296.1L390.0,294.2L385.8,294.8L380.2,296.6L374.1,302.6L367.4,306.1L363.7,310.0L362.2,313.6L362.0,319.2L362.3,323.1L363.5,325.9L363.6,325.9L363.5,325.9L360.9,333.0L359.6,338.8L359.0,349.6L358.3,353.6L359.4,358.0L361.5,361.9L362.8,368.2L367.3,374.2L368.8,378.8L371.5,382.8L378.7,384.9L381.5,388.3L387.5,386.0L392.8,385.2L397.9,383.8L402.2,382.4L406.5,379.1L408.1,374.4L408.6,367.6L409.8,365.2L414.4,363.1L421.6,361.2L427.6,361.5L431.7,360.8L433.4,362.5L433.2,366.4L429.6,371.2L428.0,376.2L429.3,377.6L428.2,381.1L426.6,387.3L424.8,385.3L423.4,385.4L423.4,386.6L424.7,386.6L424.6,388.8L423.5,392.3L424.1,393.6L423.4,396.5L423.9,397.2L423.1,401.3L421.8,403.4L420.5,403.7L419.2,406.5L421.4,407.9L422.0,406.7L424.0,407.8L424.8,408.1L426.3,406.7L428.2,406.6L428.9,407.2L429.9,406.8L433.1,407.5L436.3,407.3L438.5,406.4L439.3,405.5L441.5,405.9L443.1,406.5L444.9,406.3L446.3,405.6L449.4,406.7L450.5,406.9L452.6,408.4L454.6,410.2L457.1,411.4L458.9,413.7L458.4,414.4L458.0,416.2L458.8,419.2L457.2,421.9L456.5,425.2L456.3,428.7L456.7,430.8L456.9,434.4L455.9,435.2L455.2,438.7L455.7,440.8L454.4,442.8L454.7,445.0L455.7,446.3L457.5,450.7L460.2,453.9L463.5,457.4L466.0,460.3L465.9,462.0L468.6,462.3L469.3,461.7L471.2,463.6L474.6,463.1L477.5,461.0L481.7,459.4L484.0,457.0L487.9,457.5L487.6,458.3L491.5,458.6L494.6,459.9L496.9,462.4L499.5,464.6L503.1,464.8L508.2,459.2L511.0,458.4L511.1,455.7L512.2,448.9L516.1,445.2L520.5,445.0L521.0,443.3L526.4,444.0L531.8,439.9L534.5,438.2L537.7,434.3L540.2,434.8L542.0,436.9L540.7,439.6L540.6,441.5L536.5,442.4L538.9,446.1L538.9,450.3L535.9,455.0L538.6,461.3L541.6,460.8L543.0,455.0L540.8,452.2L540.4,446.1L548.9,442.8L547.9,439.0L550.2,436.5L552.8,442.1L557.7,442.3L562.3,446.8L562.6,449.4L568.8,449.5L576.2,448.7L580.2,452.3L585.5,453.3L589.3,450.8L589.4,448.7L597.9,448.2L606.2,448.1L600.4,450.5L602.8,454.3L608.4,454.9L613.7,458.9L615.0,465.3L618.5,465.1L621.3,467.0L625.9,470.0L630.3,475.2L630.6,479.3L633.2,479.5L637.0,483.5L639.8,486.3L648.1,487.9L648.8,486.4L654.4,485.8L661.9,488L664.3,488.9L669.4,490.8L676.9,497.6L678.1,500.9L680.4,500.5L682.2,504.9L686.2,519.0L689.9,520.3L690.1,525.8L685.0,532.5L687.1,534.9L699.4,536.1L699.6,544.2L704.9,538.9L713.6,541.8L725.1,546.7L728.5,551.4L727.3,555.9L735.4,553.4L748.9,557.7L759.2,557.3L769.4,564.0L778.1,573.0L783.4,575.3L789.3,575.6L791.8,578.2L793.9,588.4L794.8,593.3L791.6,606.6L787.8,611.8L777.6,623.0L772.7,632.1L767.2,639.1L765.5,639.2L763.3,645.2L762.8,660.3L760.0,672.7L758.9,678.0L756.5,681.2L754.4,692.0L746.6,702.5L744.7,710.9L738.9,714.4L736.8,719.2L729.5,719.2L718.5,722.3L713.5,725.9L705.7,728.3L697.1,734.7L690.7,742.7L689.2,748.7L689.8,753.2L687.8,761.4L685.9,765.3L680.7,769.8L671.9,784.0L665.3,790.5L660.4,794.2L656.6,801.9L651.7,806.5L648.3,811.6L640.4,816.1L635.8,814.5L632.1,815.4L626.5,811.9L622.0,812.2L618.4,807.7L617.6,811.9L625.2,818.8L623.7,824.4L627.4,827.9L626.6,831.9L619.2,842.2L609.2,846.5L596.1,848.2L589.1,847.4L590.0,852.2L588.1,858.2L588.8,862.2L584.7,865.0L578.0,866.1L572.2,863.2L569.5,865.3L569.6,873.3L573.7,875.7L577.4,873.1L578.8,877.3L572.8,879.8L567.2,884.7L565.4,892.7L563.5,897.0L557.5,897.0L552.2,901.0L549.8,907.0L555.3,912.7L561.1,914.3L558.1,921.4L550.4,925.8L545.4,934.9L539.5,938.0L536.6,941.6L537.7,949.7L541.2,954.1L538.7,953.7L533.4,953.7L530.3,955.6L524.6,958.3L522.8,965.5L520.3,965.7L513.9,963.2L507.5,957.8L500.5,953.5L499.0,948.6L501.1,944.1L498.4,938.9L498.6,925.6L501.8,918.1L508.8,912.0L499.5,909.7L506.0,902.7L509.0,889.5L515.8,892.3L520.3,875.9L516.2,873.7L513.5,883.7L509.6,882.6L512.4,871.2L515.5,856.3L518.8,850.8L517.5,843.0L517.5,833.9L520.2,833.6L525.0,820.6L530.3,807.7L533.8,795.6L532.9,783.5L535.2,776.9L534.9,766.9L539.3,757.0L541.3,741.3L544.2,724.5L547.0,706.5L547.0,693.2L546.0,681.9L539.2,677.2L538.7,673.9L525.4,665.8L513.3,657.0L508.1,652.1L505.3,645.4L506.5,643.1L500.8,632.5L494.2,617.7L487.9,601.6L485.0,598.0L482.9,592.1L477.6,586.8L472.6,583.6L474.9,580.0L471.6,572.3L473.8,566.7L479.3,561.6L483.0,555.6L481.5,552.1L478.9,555.8L474.7,552.3L476.1,550.0L475.0,542.8L477.4,541.5L478.7,536.5L481.3,531.4L480.8,528.1L484.6,526.4L489.4,523.2L488.5,520.7L491.0,520.1L490.7,516.0L492.3,513.1L495.8,512.6L498.7,507.5L501.3,503.3L498.8,501.4L500.0,496.7L498.4,489.4L499.9,487.3L498.8,480.5L495.9,476.2L493.6,473.9L492.1,469.6L493.8,467.4L492.0,466.9L490.7,464.2L487.2,462.0L484.2,462.5L482.8,465.3L480.1,467.3L478.5,467.6L477.9,469.2L481.2,473.6L479.3,474.6L478.3,475.8L475.1,476.2L473.9,471.4L473.0,472.8L470.7,472.3L469.3,469.1L466.4,468.6L464.6,467.6L461.7,467.6L461.5,469.4L460.7,468.2L456.9,466.4L455.5,464.7L456.3,463.3L456.0,461.5L454.1,459.6L451.3,458.0L449.0,457.0L448.5,454.6L446.7,453.2L447.1,455.5L445.8,457.4L444.2,455.2L441.9,454.4L441.0,452.8L441.0,450.4L441.9,447.8L440.0,446.7L441.5,445.1L439.1,442.6L435.9,439.4L434.4,436.6L431.4,434.1L428.0,430.5L428.7,429.2L429.9,430.4L430.4,429.9L429.2,427.3L427.1,426.6L426.3,428.5L422.3,428.4L419.9,427.6L417.0,426.1L413.2,425.5L411.2,423.8L407.7,422.4L403.4,422.3L400.2,420.7L396.6,417.3L388.8,408.7L385.2,406.0L379.7,403.9L375.8,404.5L370.3,407.6L366.8,408.4L362.0,406.2L356.9,404.7L350.5,401.0L345.4,399.9L337.7,396.1L332.0,392.3L330.3,390.1L326.5,389.6L319.5,387.1L316.7,383.4L309.5,378.8L306.2,373.7L304.6,369.8L306.9,369.0L306.3,366.7L307.9,364.6L308.0,361.8L305.8,358.2L305.2,355.0L303.1,350.9L297.3,342.9L290.7,336.5L287.6,331.5L282.0,328.2L280.8,326.2L282.0,321.2L278.6,319.3L274.8,315.4L273.4,309.8L269.9,309.1L266.1,304.8L263.2,300.9L263.1,298.4L259.8,292.3L257.8,286.1L258.0,283.0L253.4,279.7L251.2,280.1L247.6,277.9L246.3,281.2L247.2,285.0L247.5,291.1L249.5,294.5L254.2,300.0L255.2,301.9L256.2,302.5L256.9,305.3L258.1,305.2L259.2,310.4L261.1,312.5L262.4,315.3L266.5,319.4L268.4,327.0L270.2,330.5L272.0,334.3L272.2,338.6L275.4,338.8L278.0,342.5L280.3,346.1L280.1,347.6L277.2,350.5L276.0,350.5L274.3,345.6L270.1,341.0L265.4,337.1L262.0,335.0L262.5,329.1L261.6,324.7L258.5,322.2L254.1,318.6L253.2,319.6L251.6,317.5L247.5,315.6L243.8,310.9L244.3,310.3L247.1,310.7L249.7,307.7L250.2,304.0L245.3,298.3L241.6,296.0L239.4,291.0L237.3,285.7L234.6,279.2L232.4,271.9L231.6,267.8L227.7,263.1L224.7,262.2L224.2,259.9L220.5,259.5L218.3,257.3L212.3,256.5L210.8,255.2L210.3,250.7L204.7,242.6L200.4,231.4L200.8,229.6L198.2,226.9L193.9,220.2L193.8,213.6L190.9,209.2L193.0,202.6L193.6,195.7L192.3,189.6L195.7,182.1L199.1,167.7L199.4,157.1L198.4,150.4L197.1,146.7L198.1,145.2L206.6,147.9L208.9,155.3L210.7,153.2L210.6,146.8L209.4,140.3L208.5,140.3L197.9,132.7L194.0,129.3L183.6,126.1L181.4,119.3L183.1,114.5L176.0,111.3L176.1,105.1L170.0,99.6L170.7,95.7L168.0,92.8L163.3,90.4L163.1,83.8L156.9,77.8L155.5,70.7L150.0,70.3L140.9,70.1L134.7,67.9L124.9,60.3L119.9,58.9L110.7,56.3L102.6,56.9L92.5,53.5L86.8,50.4L80.0,52.0L79.5,57.1L76.2,57.5L69.1,59.1L63.2,61.5L56.4,63.1L57.0,58.8L62.1,51.6L68.9,49.3L68.0,47.5L59.4,51.6L53.8,56.4L43.7,61.7L46.6,65.3L39.3,70.6L32.0,73.7L25.4,76.0L22.8,79.3L12.3,83.1L9.2,86.7L1.1,89.9L0,89.7L0,84.0L0,84.0L0.7,83.5L10.5,79.0L12.3,77.5L17.6,74.9L20.7,69.2L25.2,64.9L17.7,67.1L16.4,65.8L12.2,68.5L9.9,64.8L7.4,67.4L6.7,63.7L0,66.6L0,33.6L0,33.6L0.2,33.6L3.5,34.7L9.5,31.3L13.3,31.9L18.5,29.7L18.9,26.4L16.4,25.1L21.6,22.4L18.2,22.5L11.7,24.0L9.3,25.6L5.7,24.0L0,24.6L0,11.7L0,11.7L7.4,9.9L11.8,9.9L9.4,13.3L21.0,13.1L18.6,8.8L13.3,6.1L11.2,2.6L7.9,0L275.5,0L275.5,0L273.9,0.7L283.4,2.2L297.9,1.3L302.6,0.1L307.7,4.3L313.9,0.8L312.6,0L340.4,0L340.4,0L347.6,2.4L356.0,1.3L363.7,1.5L363.6,0L376.2,0L376.2,0L376.0,4.9L379.2,0L418.0,0ZM536.7,0L542.8,1.1L551.7,7.4L560.3,7.9L559.5,12.8L551.6,20.9L544.3,17.9L534.6,11.2L527.8,12.1L527.7,16.1L534.1,20.2L542.1,23.4L544.7,25.3L549.5,32.3L548.4,37.5L541.1,35.5L526.3,29.8L535.1,36.0L541.5,40.3L542.9,42.8L527.3,40.0L514.7,35.8L507.6,32.3L509.2,30.3L500.6,26.6L492.2,23.2L492.5,25.2L476.7,26.4L471.8,23.9L475.0,18.7L485.2,18.6L496.3,17.7L494.2,15.2L495.7,11.7L501.8,4.9L499.9,1.9L498.0,0L536.7,0ZM717.0,0L714.0,1.8L709.4,9.1L699.7,14.0L696.0,14.3L689.4,16.0L682.2,17.7L679.0,22.0L680.5,27.0L679.3,31.7L672.0,37.4L676.0,43.1L675.2,49.0L674.4,56.2L666.6,56.6L656.5,50.7L645.2,50.6L638.7,46.6L633.1,39.6L621.2,30.7L617.2,26.0L614.8,19.7L605.7,13.2L606.3,8.1L602.1,5.6L604.2,0L717.0,0Z", "ice": "M529.7,0L537.9,5.7L558.8,23.6L577.3,42.3L600.6,78.9L620.5,117.1L602.2,143.8L585.8,171.8L555.0,186.9L525.7,203.7L487.2,210.5L449.6,219.8L411.8,206.5L372.7,195.7L331.7,170.1L287.3,148.2L247.5,146.7L207.3,148.2L178.0,119.8L144.6,94.2L129.3,79.8L112.5,66.3L93.9,53.8L73.3,42.3L73.3,42.3L89.6,0L529.7,0Z", "ranges": {"smilo": "M179.1,132.6L229.5,125.7L280.3,123.4L330.7,125.7L379.9,132.6L434.8,130.4L489.7,133.8L543.7,142.4L596.2,156.0L615.6,189.3L633.2,223.3L664.0,292.4L685.4,330.2L705.1,368.2L740.6,444.8L771.9,521.6L799.7,598.5L782.7,667.0L762.1,735.6L729.3,778.3L693.4,819.8L654.1,859.5L610.8,896.7L566.8,898.4L523.2,896.7L511.4,827.0L500.8,756.3L481.1,614.6L467.5,494.1L373.4,430.8L325.0,401.1L275.5,373.3L230.9,311.0L207.3,281.0L182.4,252.0Z", "sloth": "M222.6,0L247.1,8.9L276.9,23.5L302.8,39.7L325.6,57.4L345.7,76.3L363.8,96.3L380.1,117.1L408.2,117.2L436.2,118.8L491.5,126.1L545.0,138.7L596.2,156.0L615.6,189.3L633.2,223.3L664.0,292.4L685.4,330.2L705.1,368.2L740.6,444.8L771.9,521.6L799.7,598.5L782.7,667.0L762.1,735.6L724.3,785.3L682.4,833.4L659.6,856.5L635.5,878.8L609.9,900.1L582.8,920.3L545.7,921.6L508.9,920.3L497,835.1L486.8,748.2L467.5,574.4L467.5,494.1L373.4,430.8L325.0,401.1L275.5,373.3L250.8,331.2L224.9,290.0L197.4,250.0L167.5,211.7L147.5,188.2L126.0,165.9L102.7,145.0L77.3,125.8L49.4,108.6L18.7,93.6L0,86.7L0,0Z", "wolf": "M197.3,132.6L243.2,126.9L289.2,125.0L335.0,126.9L379.9,132.6L427.9,134.5L475.2,140.5L521.4,150.4L566.1,163.9L550.8,195.0L536.6,227.0L511.1,292.4L479.0,332.9L446.2,413.6L498.8,441.0L550.5,470.0L606.2,574.4L604.7,642.8L601.7,711.4L533.9,711.4L467.4,598.5L467.5,494.1L373.4,430.8L325.0,401.1L275.5,373.3L230.9,311.0L207.3,281.0L182.4,252.0L189.1,191.7Z"}};
function hills(){
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 40 C70 10 140 30 200 18 C270 4 330 28 400 12 L400 300 L0 300Z" fill="#1c3a52"/>
    <path d="M0 70 C90 40 170 66 250 52 C320 40 360 56 400 50 L400 300 L0 300Z" fill="#2a4f6b"/>
    <path d="M0 70 C90 40 170 66 250 52 C320 40 360 56 400 50" fill="none" stroke="#9cc4d8" stroke-width="2" opacity=".5"/>
    <path d="M0 150 C100 126 220 150 400 128 L400 300 L0 300Z" fill="#203f57"/>
  </svg>`;
}
/* ---------- timelines: from when until when they lived (and us, for scale) ---------- */
const TLR = {
  mammut:{ it:"Mammut lanoso", from:500000, to:4000, ft:"circa 500.000 anni fa", tt:"4.000 anni fa", c:"#8a5a3c" },
  smilo:{ it:"Smilodonte", from:2500000, to:10000, ft:"2,5 milioni di anni fa", tt:"10.000 anni fa", c:"#c98a4b" },
  sloth:{ it:"Megaterio", from:4000000, to:12000, ft:"circa 4 milioni di anni fa", tt:"12.000 anni fa", c:"#7a5a3a" },
  wolf:{ it:"Metalupo", from:250000, to:13000, ft:"250.000 anni fa", tt:"13.000 anni fa", c:"#6e6258" },
  noi:{ it:"Noi (Homo sapiens)", from:300000, to:0, ft:"300.000 anni fa", tt:"oggi", c:"#2f6f8a" }
};
function tlr(keys, title){
  const rows = [...keys, "noi"].map(k=>TLR[k]), max = Math.max(...rows.map(r=>r.from)) * 1.08;
  const ago = n => n>=1e6 ? (n/1e6).toLocaleString("it-IT",{maximumFractionDigits:1}) + " milioni di anni fa" : n.toLocaleString("it-IT").replace(/\B(?=(\d{3})+(?!\d))/g,".") + " anni fa";
  return `<div class="tlr">${title?`<div class="tlr-t">${esc(title)}</div>`:""}
    ${rows.map((r,n)=>{ const l = 100*(max-r.from)/max, wd = Math.max(1.6, 100*(r.from-r.to)/max);
      return `<div class="tlr-row ${r===TLR.noi?"us":""}"><div class="tlr-lab"><b>${esc(r.it)}</b><span>${esc(r.ft)} → ${esc(r.tt)}</span></div>
        <div class="tlr-track"><i style="left:${l.toFixed(2)}%;width:${wd.toFixed(2)}%;background:${r.c};animation-delay:${.15+n*.18}s"></i></div></div>`; }).join("")}
    <div class="tlr-axis"><span>${ago(Math.round(max/1e5)*1e5)}</span><span>oggi</span></div>
  </div>`;
}
BLOCKS.tlr = b => tlr(b.f, b.t);
/* the opening picture: an animal walking in the snow at night */
function heroHTML(){
  return `<div class="hero" id="hero">
    <div class="stars"></div><div class="moon"></div>
    <div class="aurora"><span class="a1"></span><span class="a2"></span><span class="a3"></span></div>
    <div class="land">${hills()}</div>
    <div class="walker ${LESSON.sym!=="mammoth"?"lit":""}"><svg viewBox="0 0 240 170" aria-label="${esc(LESSON.it)}: l'animale cammina nella neve"><use href="#${LESSON.sym}" color="#3a2a22"/></svg><span class="breath"></span></div>
    <canvas id="snow"></canvas>
    ${heroText()}
  </div>`;
}
/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* the small pictures of the timeline, and the mammoth next to you (lesson 1) */
  tPiramidi:'<svg viewBox="0 0 24 24"><path d="M3 19L12 5L21 19Z" fill="#d8a85a"/><path d="M12 5L21 19H15Z" fill="#b98a3e"/></svg>',
  tMammut:'<svg viewBox="0 0 240 170"><use href="#mammoth" width="240" height="170" color="#5b3d2b"/></svg>',
  tOssa:'<svg viewBox="0 0 24 24"><g transform="rotate(-40 12 12)" fill="#e9dfcb" stroke="#a99c86" stroke-width="1"><path d="M6 10.500A2.300 2.300 0 1 0 3.500 12A2.300 2.300 0 1 0 6 13.500H18A2.300 2.300 0 1 0 20.500 12A2.300 2.300 0 1 0 18 10.500Z"/></g></svg>',
  mammutAccanto:'<use href="#mammoth" x="24" y="-6.500" width="281" height="199" color="#5b3d2b"/>',
  /* the three stages of the timeline (lesson 1): a hippo in the water, a mountain of ice, the first houses */
  eCaldo:'<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="80" cy="20" r="11" fill="#f0b83e"/><path d="M4 72C20 66 80 66 96 72V90C80 96 20 96 4 90Z" fill="#7fb6c9"/><path d="M22 74C18 46 34 32 54 34C78 34 92 48 90 62C90 74 80 78 70 76Z" fill="#8d7480"/><path d="M52 52C62 46 88 48 91 60C93 74 82 80 68 78C54 78 46 62 52 52Z" fill="#a98d97"/><circle cx="35" cy="34" r="6" fill="#8d7480"/><circle cx="35" cy="34" r="3" fill="#d9aeb2"/><circle cx="53" cy="31" r="6" fill="#8d7480"/><circle cx="53" cy="31" r="3" fill="#d9aeb2"/><circle cx="55" cy="45" r="4" fill="#fff"/><circle cx="56" cy="45" r="2.400" fill="#231d19"/><ellipse cx="76" cy="56" rx="2.600" ry="2" fill="#5b4650"/><ellipse cx="86" cy="58" rx="2.200" ry="2" fill="#5b4650"/><path d="M60 69C70 74 80 74 88 69" fill="none" stroke="#5b4650" stroke-width="2.500" stroke-linecap="round"/><path d="M4 80C16 75 26 85 38 80S62 75 74 80S90 84 96 80V90C80 96 20 96 4 90Z" fill="#5d9db5"/></svg>',
  eGhiaccio:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M4 84L26 40L38 54L58 12L78 48L86 42L97 84Z" fill="#8fc3da"/><path d="M58 12L78 48L86 42L97 84H62L66 52Z" fill="#5f9fbd"/><path d="M58 12L46 37L54 34L60 42L66 32L71 36Z" fill="#fff"/><path d="M26 40L18 56L25 53L30 59L35 51Z" fill="#fff"/><path d="M42 58L46 70L41 84M74 58L71 70L76 84" fill="none" stroke="#3f7f9e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 84C20 78 40 88 60 83S90 80 98 84V92H2Z" fill="#eef7fb" stroke="#a9cfe0" stroke-width="1.500"/></svg>',
  eCitta:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M4 86C24 78 76 78 96 86V92H4Z" fill="#a9a45c"/><path d="M34 24H66V58H34Z" fill="#dcb98a"/><path d="M66 24L74 30V58H66Z" fill="#b58f60"/><path d="M31 20H69V26H31Z" fill="#c79f6d"/><path d="M8 46H46V84H8Z" fill="#e8cda3"/><path d="M5 42H49V48H5Z" fill="#c79f6d"/><path d="M50 54H88V84H50Z" fill="#d9b483"/><path d="M88 54L95 59V84H88Z" fill="#a9824f"/><path d="M47 50H91V56H47Z" fill="#b98f5c"/><g fill="#5e4229"><path d="M20 84V66C20 59 32 59 32 66V84ZM64 84V70C64 63 76 63 76 70V84Z"/><path d="M44 32H51V40H44ZM56 32H62V40H56ZM12 53H18V59H12ZM36 53H42V59H36ZM54 61H59V67H54ZM80 61H85V67H80Z"/></g></svg>',
  /* the wall of ice and the plain in front of it (lesson 1); the mammoths are small on purpose */
  glacier: ()=>`<div class="fig" style="background:linear-gradient(#a9cfe2,#eaf3f5)"><svg viewBox="0 0 400 210" role="img" aria-label="Un enorme muro di ghiaccio e, davanti, una pianura con piccoli mammut.">
      <defs><linearGradient id="glw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7fcfe"/><stop offset=".45" stop-color="#bfe0ee"/><stop offset="1" stop-color="#6fabc7"/></linearGradient></defs>
      <circle cx="348" cy="36" r="15" fill="#fff6d8"/>
      <path d="M0 24 L46 18 L88 28 L132 22 L176 36 L214 34 L248 52 L282 60 L304 84 L330 98 L346 128 L372 160 L0 164Z" fill="url(#glw)"/>
      <path d="M0 24 L46 18 L88 28 L132 22 L176 36 L214 34 L248 52 L282 60 L304 84 L262 72 L226 58 L182 52 L130 38 L84 44 L40 34 L0 40Z" fill="#fff"/>
      <g fill="none" stroke="#4f8fae" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><path d="M40 52 L46 92 L38 158"/><path d="M92 60 L86 104 L96 158"/><path d="M146 58 L152 96 L144 158"/><path d="M200 72 L194 116 L204 158"/><path d="M250 84 L256 120 L248 158"/><path d="M300 104 L298 132 L306 158"/></g>
      <path d="M0 158 C80 148 170 162 250 156 C310 152 360 158 400 154 L400 210 L0 210Z" fill="#b9b06a"/>
      <path d="M0 180 C100 168 220 188 400 174 L400 210 L0 210Z" fill="#9a9450"/>
      <g stroke="#77723a" stroke-width="2" stroke-linecap="round">${Array.from({length:22},(_,i)=>`<path d="M${(i*47+9)%396} ${186+(i*7)%20} l-2 -6 m2 6 l3 -5"/>`).join("")}</g>
      ${[[236,150,.17],[274,154,.13],[308,151,.15]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><use href="#mammoth" width="240" height="170" color="#4a3022"/></g>`).join("")}
    </svg></div>`,
  blizzard: ()=>`<div class="fig" style="background:linear-gradient(#dfeaf0,#f4f8fa)"><svg viewBox="0 0 400 210" aria-label="Una tempesta di neve. Una grande ombra nella neve.">
      <path d="M0 150 C90 130 160 150 240 138 C310 128 360 140 400 134 L400 210 L0 210Z" fill="#fff"/>
      <g opacity=".16" transform="translate(140 46) scale(.62)"><use href="#mammoth" width="240" height="170" color="#16324a"/></g>
      <g fill="#fff">${Array.from({length:70},(_,i)=>`<circle cx="${(i*53)%400}" cy="${(i*37)%200}" r="${1+(i%3)}" opacity="${.5+(i%5)/10}"/>`).join("")}</g>
      <g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7">${Array.from({length:14},(_,i)=>`<path d="M${(i*31)%400} ${(i*23)%180} l26 6"/>`).join("")}</g>
    </svg></div>`,
  lyuba: ()=>`<div class="fig" style="background:#e6eef2"><svg viewBox="0 0 400 210" role="img" aria-label="Un piccolo mammut nel ghiaccio.">
      <defs><linearGradient id="icegr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d7eef7"/><stop offset="1" stop-color="#8fc0d6"/></linearGradient></defs>
      <rect x="0" y="0" width="400" height="210" fill="#5a4636"/>
      <path d="M0 0 H400 V40 C300 52 100 30 0 46Z" fill="#6d5644"/>
      <rect x="90" y="40" width="220" height="140" rx="18" fill="url(#icegr)" opacity=".92"/>
      <g transform="translate(142 70) scale(.5)" style="--tusk:transparent;--tuskhl:transparent"><use href="#mammoth" width="240" height="170" color="#7b4f36"/></g>
      <path d="M110 60 l30 22 l-8 18 M280 54 l-22 30 l12 20 M300 150 l-30 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
      <rect x="90" y="40" width="220" height="140" rx="18" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      <text x="200" y="200" text-anchor="middle" font-size="16" font-weight="600" fill="#f3e9db">Lyuba · 85 cm</text>
    </svg></div>`,
  /* how wide the mouth opened: lion about 65°, Smilodon about 120° */
  jaw: ()=>{
    const wedge = (cx, deg, col, lab, sub) => { const r = 70, a = deg*Math.PI/180, x2 = cx + r*Math.cos(a), y2 = 110 + r*Math.sin(a);
      return `<path d="M${cx} 110 L${cx+r} 110 A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M${cx} 110 H${cx+r+6}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><path d="M${cx} 110 L${(cx+(r+6)*Math.cos(a)).toFixed(1)} ${(110+(r+6)*Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${cx}" cy="110" r="5" fill="${col}"/>
        <text x="${cx+8}" y="36" font-weight="700" fill="#231d19">${lab}</text><text x="${cx+8}" y="54" fill="${col}" font-weight="700" font-size="20">${sub}</text>`; };
    return `<div class="fig"><svg viewBox="0 0 400 200" role="img" aria-label="Il leone apre la bocca circa 65 gradi, lo smilodonte circa 120 gradi.">
      <g font-family="Inter, sans-serif" font-size="15">${wedge(40, 65, "#7a6e64", "Il leone", "65°")}${wedge(230, 120, "#b5532e", "Lo smilodonte", "120°")}</g></svg></div>`;
  },
  claw: ()=>`<div class="fig" style="background:radial-gradient(90% 90% at 50% 40%,#fffaf0,#efe4d0)"><svg viewBox="0 0 400 210" role="img" aria-label="Un artiglio di bradipo gigante, lungo e curvo">
      <g transform="translate(102 -4) scale(2.15)"><use href="#claw" width="100" height="100"/></g></svg></div>`,
  pack: ()=>`<div class="fig" style="background:linear-gradient(#0b1626,#16324a)"><svg viewBox="0 0 400 210" role="img" aria-label="Di notte, un branco di metalupi cammina vicino al lago nero.">
      <circle cx="330" cy="46" r="20" fill="#f3ead2"/><circle cx="338" cy="40" r="20" fill="#0f1f33"/>
      <g fill="#fff">${Array.from({length:26},(_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*29)%110}" r="${i%4?.8:1.4}" opacity="${.4+(i%5)/10}"/>`).join("")}</g>
      <path d="M0 150 C90 132 170 146 260 136 C320 130 370 138 400 134 L400 210 L0 210Z" fill="#1c3a52"/>
      <ellipse cx="300" cy="178" rx="110" ry="16" fill="#05090f" opacity=".85"/><ellipse cx="300" cy="174" rx="80" ry="6" fill="#fff" opacity=".06"/>
      ${[[20,98,.42],[98,92,.46],[178,104,.38]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" style="filter:brightness(.18)"><use href="#direwolf" width="240" height="170"/></g>`).join("")}
    </svg></div>`
};


/* what to read next, once the course is finished */
const RECS = [
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/cover-dna-modello.avif" },
  { href:"../pompei/", it:"Pompei", en:"Pompeii: a Roman town under the ash", img:"../../images/921ad5b3be9a.avif" },
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" }
];

/* ============================================================
   FACT NOTES (for reviewers)
   - Last woolly mammoths on Wrangel Island ~4,000 years ago, after the Giza pyramids (~4,500 years ago). National Geographic; EarthSky.
   - Woolly mammoth ~African-elephant size; adapted with dense undercoat, small fur-lined ears, 2 cm hide, 8 cm fat. Australian Museum.
   - Lyuba: found May 2007, Yamal Peninsula, by Nenets reindeer herder Yuri Khudi; ~42,000 years old; ~1 month old; 85 cm tall; mother's milk in stomach. NHM London; Australian Museum.
   - Tusks up to ~4 m; used to clear snow to reach grass (common reconstruction).
   Visuals (30 Dec 2026):
   - La Brea: bubbles are methane, not heat; digging still goes on; one human found, 1914, about 9-10,000 years old. Wikipedia, La Brea Tar Pits; ucmp.berkeley.edu.
   - Ice Age (31 Dec 2026): the last glacial period, about 115,000 to 11,700 years ago; about 6 °C colder at the coldest point (Tierney, Nature 2020); ice over Canada about 3 to 4 km thick (models; antarcticglaciers.org).
   - The three stages: the warm Eemian, about 129,000 to 115,000 years ago, with hippos in Britain (Royal Holloway, 2021); the last glacial period; since 11,700 years ago the Holocene.
   - Read more, lesson 1: sea about 112 to 120 m lower, northern Adriatic dry (Peresani et al., Quaternary International; Sikora et al.); Garda shaped by the Adige-Sarca glacier, perhaps in an older valley (Ravazzi et al. 2014); Wrangel an island since 12,000 to 9,000 years ago (Dehasque et al., Cell 2024: 10,000).
   - Read more, lesson 3: more than 1,500 paleoburrows; the longest about 600 m, Rondônia, once about 1.8 m high; sloths or giant armadillos, still debated (Lopes et al., Ichnos 2017; Pesquisa FAPESP; Discover Magazine).
   - Scale: a male woolly mammoth was 2.7 to 3.4 m at the shoulder; drawn at 3 m.
   ============================================================ */

startCourse();
