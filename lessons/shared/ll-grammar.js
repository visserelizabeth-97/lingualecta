/* LinguaLecta: grammar slots (20 Dec 2026).
   A lesson only marks where a grammar slot is: { type:"quiz", q:"slot", cta:"Continua" }.
   This file decides, per learner, what fills it:
     new step → repeat that step once → an older step → new step → repeat → older → …
   A step counts as done only when every question under it is answered; if not, the same step comes back at the next slot.
   Questions are built from the lesson's own story when it contains the step's words; otherwise the step's own sentences are used.
   Progress: localStorage "lingualecta:gpath"; scores also go to the app (linguaviva:v1 → grammar[gXX]) so app practice and the Grammar page see them. */
(function(){
"use strict";

/* ---------- the path: the order in which every learner meets the steps. To move a step, move it here. ---------- */
var PATH = [
 "g01.1",   /* one, many */
 "g41.1",   /* il, la */
 "g41.2",   /* i, le */
 "g02.1",   /* è, ha */
 "g08.1",   /* c'è, ci sono */
 "g02.2",   /* sono, hanno */
 "g43.1",   /* non */
 "g05.1",   /* describing words: -o, -a */
 "g03.1",   /* -are verbs: one, many */
 "g05.2",   /* describing words, many: -i, -e */
 "g42.1",   /* numbers 1 to 10 */
 "g04.1",   /* -ere and -ire verbs: one, many */
 "g03.2",   /* I and you: -o, -i */
 "g06.1",   /* in, a */
 "g43.2",   /* chi, dove */
 "g42.2",   /* numbers 11 to 20 */
 "g42.5",   /* days */
 "g42.3",   /* tens */
 "g42.6",   /* months */
 "g42.4",   /* big numbers */
 "g42.7",   /* dates and years */
 "g42.8"    /* telling the time */
];
/* ---------- the steps themselves (the order here does not matter) ---------- */
var STEPS = [
 { id:"g01.1", g:"g01", name:"One, many", title:"Uno o tanti?",
   rule:"Una parola in -o diventa -i. Una parola in -a diventa -e.", ruleEn:"Words ending in -o change to -i, words ending in -a change to -e.",
   hl:["lupi","zanne"],
   pairs:[ { w:"-o → -i", m:"one → many", ex:"un lupo, due lupi", exEn:"one wolf, two wolves", hl:["lupi"] },
           { w:"-a → -e", m:"one → many", ex:"una zanna, due zanne", exEn:"one tusk, two tusks", hl:["zanne"] } ],
   groups:[],
   choices:["zanna","zanne"],
   rows:[ { a:"Il mammut aveva due", b:".", ok:"zanne", en:"The mammoth had two tusks." },
          { a:"Una", b:"era rotta.", ok:"zanna", en:"One tusk was broken." } ],
   order:{ head:"The mammoth had two long tusks.", words:["Il","mammut","aveva","due","zanne","lunghe."], trap:"zanna", hlw:"zanne" },
   chat:[ { fox:{ it:"Quante zanne aveva il mammut?", en:"How many tusks did the mammoth have?" },
            opts:[ { it:"Aveva due zanne.", en:"It had two tusks.", ok:true }, { it:"Aveva due zanna.", en:"(one zanna, two zanne)" }, { it:"Aveva due zanni.", en:"(-a becomes -e: zanne)" } ] },
          { fox:{ it:"E lo smilodonte? Quanti denti lunghi?", en:"And the sabre-toothed cat? How many long teeth?" },
            opts:[ { it:"Due denta lunghi.", en:"(-o becomes -i: denti)" }, { it:"Due denti lunghi.", en:"Two long teeth.", ok:true }, { it:"Due dente lunghi.", en:"(one dente, two denti)" } ] } ] },

 { id:"g41.1", g:"g41", name:"The: il, la", title:"Il o la?",
   rule:"Il per una parola maschile, la per una parola femminile.", ruleEn:"Il for a masculine word, la for a feminine word.",
   hl:["il","la"],
   pairs:[ { w:"il", m:"the · masculine", ex:"il mammut", exEn:"the mammoth", hl:["il"] },
           { w:"la", m:"the · feminine", ex:"la neve", exEn:"the snow", hl:["la"] } ],
   groups:[ ["il","la"] ],
   choices:["il","la"],
   rows:[ { a:"", b:"coda era corta.", ok:"la", en:"The tail was short." },
          { a:"", b:"lago era nero.", ok:"il", en:"The lake was black." } ],
   order:{ head:"The tiger and the lion were relatives.", words:["La","tigre","e","il","leone","erano","parenti."], trap:"lo", hlw:"il" },
   chat:[ { fox:{ it:"Che cosa vedi nella foto?", en:"What do you see in the photo?" },
            opts:[ { it:"La mammut.", en:"(mammut is masculine: il)" }, { it:"Il mammut.", en:"The mammoth.", ok:true }, { it:"Lo mammut.", en:"(il mammut)" } ] },
          { fox:{ it:"E sotto le zampe, tutto bianco?", en:"And under its feet, all white?" },
            opts:[ { it:"La neve.", en:"The snow.", ok:true }, { it:"Il neve.", en:"(neve is feminine: la)" }, { it:"Le neve.", en:"(one: la neve)" } ] } ] },

 { id:"g41.2", g:"g41", name:"The, many: i, le", title:"I o le?",
   rule:"Al plurale il diventa i, la diventa le.", ruleEn:"For many: il becomes i, la becomes le.",
   hl:["i","le"],
   pairs:[ { w:"i", m:"the · many, masculine", ex:"i denti", exEn:"the teeth", hl:["i"] },
           { w:"le", m:"the · many, feminine", ex:"le zanne", exEn:"the tusks", hl:["le"] } ],
   groups:[ ["i","le"] ],
   choices:["i","le"],
   rows:[ { a:"", b:"lupi vivevano in branco.", ok:"i", en:"The wolves lived in packs." },
          { a:"", b:"zampe erano forti.", ok:"le", en:"The paws were strong." } ],
   order:{ head:"The wolves and the tigers ate meat.", words:["I","lupi","e","le","tigri","mangiavano","carne."], trap:"la", hlw:"le" },
   chat:[ { fox:{ it:"Che cosa aveva di speciale lo smilodonte?", en:"What was special about the sabre-toothed cat?" },
            opts:[ { it:"Le denti lunghi.", en:"(dente is masculine: i denti)" }, { it:"Il denti lunghi.", en:"(many: i)" }, { it:"I denti lunghi.", en:"The long teeth.", ok:true } ] },
          { fox:{ it:"E il mammut?", en:"And the mammoth?" },
            opts:[ { it:"Le zanne.", en:"The tusks.", ok:true }, { it:"I zanne.", en:"(zanna is feminine: le zanne)" }, { it:"La zanne.", en:"(many: le)" } ] } ] },

 { id:"g02.1", g:"g02", name:"Is and has: è, ha", title:"È o ha?",
   rule:"È vuol dire is. Ha vuol dire has.", ruleEn:"È means is. Ha means has.",
   hl:["è","ha"],
   pairs:[ { w:"è", m:"is", ex:"Il gatto è piccolo.", exEn:"The cat is small.", hl:["è"] },
           { w:"ha", m:"has", ex:"Il gatto ha la coda lunga.", exEn:"The cat has a long tail.", hl:["ha"] } ],
   groups:[ ["è","ha"] ],
   choices:["è","ha"],
   rows:[ { a:"Il leone", b:"forte.", ok:"è", en:"The lion is strong." },
          { a:"Il leone", b:"una criniera.", ok:"ha", en:"The lion has a mane." } ],
   order:{ head:"The elephant has big ears.", words:["L'elefante","ha","le","orecchie","grandi."], trap:"è", hlw:"ha" },
   chat:[ { fox:{ it:"Com'è un elefante?", en:"What is an elephant like?" },
            opts:[ { it:"Ha grande.", en:"(is = è)" }, { it:"È grande.", en:"It's big.", ok:true }, { it:"Sono grande.", en:"(one elephant: è)" } ] },
          { fox:{ it:"E che cosa ha sulla faccia?", en:"And what does it have on its face?" },
            opts:[ { it:"Ha una proboscide.", en:"It has a trunk.", ok:true }, { it:"È una proboscide.", en:"(has = ha)" }, { it:"Hanno una proboscide.", en:"(one elephant: ha)" } ] } ] },

 { id:"g02.2", g:"g02", name:"Are and have: sono, hanno", title:"Sono o hanno?",
   rule:"Per tanti: sono (are) e hanno (have).", ruleEn:"For many: sono (are) and hanno (have).",
   hl:["sono","hanno"],
   pairs:[ { w:"sono", m:"are", ex:"I lupi sono intelligenti.", exEn:"Wolves are clever.", hl:["sono"] },
           { w:"hanno", m:"have", ex:"I lupi hanno denti forti.", exEn:"Wolves have strong teeth.", hl:["hanno"] } ],
   groups:[ ["sono","hanno"] ],
   choices:["sono","hanno"],
   rows:[ { a:"I gatti", b:"curiosi.", ok:"sono", en:"Cats are curious." },
          { a:"I gatti", b:"i baffi.", ok:"hanno", en:"Cats have whiskers." } ],
   order:{ head:"Elephants have big ears.", words:["Gli","elefanti","hanno","le","orecchie","grandi."], trap:"sono", hlw:"hanno" },
   chat:[ { fox:{ it:"Come sono i gatti?", en:"What are cats like?" },
            opts:[ { it:"Sono curiosi.", en:"They're curious.", ok:true }, { it:"Hanno curiosi.", en:"(are = sono)" }, { it:"È curiosi.", en:"(many cats: sono)" } ] },
          { fox:{ it:"E che cosa hanno sul muso?", en:"And what do they have on their face?" },
            opts:[ { it:"Sono i baffi.", en:"(have = hanno)" }, { it:"Ha i baffi.", en:"(many cats: hanno)" }, { it:"Hanno i baffi.", en:"They have whiskers.", ok:true } ] } ] },

 { id:"g42.1", g:"g42", name:"Numbers 1 to 10", title:"Quanti?",
   rule:"uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci", ruleEn:"one to ten",
   hl:["due","tre"],
   pairs:[ { w:"due", m:"two", ex:"due zanne", exEn:"two tusks", hl:["due"] },
           { w:"quattro", m:"four", ex:"quattro zampe", exEn:"four legs", hl:["quattro"] } ],
   groups:[ ["due","tre","quattro"] ],
   choices:["due","quattro"],
   rows:[ { a:"Il gatto ha", b:"zampe.", ok:"quattro", en:"The cat has four legs." },
          { a:"Il mammut aveva", b:"zanne.", ok:"due", en:"The mammoth had two tusks." } ],
   order:{ head:"The spider has eight legs.", words:["Il","ragno","ha","otto","zampe."], trap:"sei", hlw:"otto" },
   chat:[ { fox:{ it:"Quante zampe ha un ragno?", en:"How many legs does a spider have?" },
            opts:[ { it:"Sei.", en:"(that's an insect)" }, { it:"Otto.", en:"Eight.", ok:true }, { it:"Dieci.", en:"(fewer!)" } ] },
          { fox:{ it:"E un uccello?", en:"And a bird?" },
            opts:[ { it:"Due.", en:"Two.", ok:true }, { it:"Quattro.", en:"(birds stand on two)" }, { it:"Tre.", en:"(one fewer)" } ] } ] },

 { id:"g03.1", g:"g03", name:"Verbs in -are: one, many", title:"Mangia o mangiano?",
   rule:"Uno: mangia. Tanti: mangiano.", ruleEn:"One: -a. Many: -ano.",
   hl:["mangia","mangiano"],
   pairs:[ { w:"mangia", m:"eats · one", ex:"Il lupo mangia carne.", exEn:"The wolf eats meat.", hl:["mangia"] },
           { w:"mangiano", m:"eat · many", ex:"I lupi mangiano carne.", exEn:"Wolves eat meat.", hl:["mangiano"] } ],
   groups:[ ["mangia","mangiano"], ["cammina","camminano"], ["caccia","cacciano"] ],
   choices:["mangia","mangiano"],
   rows:[ { a:"Il gatto", b:"il pesce.", ok:"mangia", en:"The cat eats the fish." },
          { a:"I gatti", b:"il pesce.", ok:"mangiano", en:"The cats eat the fish." } ],
   order:{ head:"Wolves hunt at night.", words:["I","lupi","cacciano","di","notte."], trap:"caccia", hlw:"cacciano" },
   chat:[ { fox:{ it:"Che cosa mangia la mucca?", en:"What does the cow eat?" },
            opts:[ { it:"Mangiano l'erba.", en:"(one cow: mangia)" }, { it:"Mangia l'erba.", en:"It eats grass.", ok:true }, { it:"Mangio l'erba.", en:"(mangio = I eat)" } ] },
          { fox:{ it:"E le pecore?", en:"And the sheep?" },
            opts:[ { it:"Mangiano l'erba.", en:"They eat grass.", ok:true }, { it:"Mangia l'erba.", en:"(many sheep: mangiano)" }, { it:"Mangiare l'erba.", en:"(mangiare = to eat)" } ] } ] },
 { id:"g42.2", g:"g42", name:"Numbers 11 to 20", title:"Da undici a venti",
   rule:"undici, dodici, tredici, quattordici, quindici, sedici, diciassette, diciotto, diciannove, venti", ruleEn:"eleven to twenty",
   hl:["dodici", "venti"],
   pairs:[{"w": "dodici", "m": "twelve", "ex": "dodici mesi", "exEn": "twelve months", "hl": ["dodici"]}, {"w": "venti", "m": "twenty", "ex": "venti euro", "exEn": "twenty euros", "hl": ["venti"]}],
   groups:[["dodici", "quindici", "diciotto", "venti"]],
   choices:["dodici", "venti"],
   rows:[{"a": "Un anno ha", "b": "mesi.", "ok": "dodici", "en": "A year has twelve months."}, {"a": "Le dita delle mani e dei piedi sono", "b": ".", "ok": "venti", "en": "Fingers and toes make twenty."}],
   order:{"head": "There are fifteen students in the class.", "words": ["In", "classe", "ci", "sono", "quindici", "studenti."], "trap": "cinque", "hlw": "quindici"},
   chat:[{"fox": {"it": "Quanti mesi ha un anno?", "en": "How many months does a year have?"}, "opts": [{"it": "Dieci.", "en": "(two more)"}, {"it": "Dodici.", "en": "Twelve.", "ok": true}, {"it": "Venti.", "en": "(fewer)"}]}, {"fox": {"it": "E quanti giocatori ha una squadra di calcio in campo?", "en": "And how many players does a football team have on the pitch?"}, "opts": [{"it": "Undici.", "en": "Eleven.", "ok": true}, {"it": "Dodici.", "en": "(one fewer)"}, {"it": "Diciotto.", "en": "(far fewer)"}]}] },
 { id:"g04.1", g:"g04", name:"Verbs in -ere, -ire: one, many", title:"Vive o vivono?",
   rule:"Uno: vive. Tanti: vivono.", ruleEn:"One: -e. Many: -ono.",
   hl:["vive","vivono"],
   pairs:[ { w:"vive", m:"lives · one", ex:"L'orso vive nel bosco.", exEn:"The bear lives in the woods.", hl:["vive"] },
           { w:"vivono", m:"live · many", ex:"Gli orsi vivono nel bosco.", exEn:"Bears live in the woods.", hl:["vivono"] } ],
   groups:[ ["vive","vivono"], ["dorme","dormono"] ],
   choices:["dorme","dormono"],
   rows:[ { a:"Il gatto", b:"sul letto.", ok:"dorme", en:"The cat sleeps on the bed." },
          { a:"I gatti", b:"sul letto.", ok:"dormono", en:"The cats sleep on the bed." } ],
   order:{ head:"Bears sleep in winter.", words:["Gli","orsi","dormono","in","inverno."], trap:"dorme", hlw:"dormono" },
   chat:[ { fox:{ it:"Dove vive il pinguino?", en:"Where does the penguin live?" },
            opts:[ { it:"Vivono in Antartide.", en:"(one penguin: vive)" }, { it:"Vivo in Antartide.", en:"(vivo = I live)" }, { it:"Vive in Antartide.", en:"It lives in Antarctica.", ok:true } ] },
          { fox:{ it:"E dove dormono i pipistrelli?", en:"And where do bats sleep?" },
            opts:[ { it:"Dormono nelle grotte.", en:"They sleep in caves.", ok:true }, { it:"Dorme nelle grotte.", en:"(many bats: dormono)" }, { it:"Dormire nelle grotte.", en:"(dormire = to sleep)" } ] } ] },
 { id:"g42.5", g:"g42", name:"Days of the week", title:"Che giorno è?",
   rule:"lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica", ruleEn:"The days are written with a small letter. Il sabato = on Saturdays.",
   hl:["lunedì", "sabato"],
   pairs:[{"w": "lunedì", "m": "Monday", "ex": "Oggi è lunedì.", "exEn": "Today is Monday.", "hl": ["lunedì"]}, {"w": "il sabato", "m": "on Saturdays", "ex": "Il sabato vado al mare.", "exEn": "On Saturdays I go to the sea.", "hl": ["sabato"]}],
   groups:[["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"]],
   choices:["sabato", "domenica"],
   rows:[{"a": "Dopo il sabato viene la", "b": ".", "ok": "domenica", "en": "After Saturday comes Sunday."}, {"a": "Dopo venerdì viene", "b": ".", "ok": "sabato", "en": "After Friday comes Saturday."}],
   order:{"head": "On Sundays the museum is closed.", "words": ["La", "domenica", "il", "museo", "è", "chiuso."], "trap": "Domenica", "hlw": "domenica"},
   chat:[{"fox": {"it": "Ieri era lunedì. Che giorno è oggi?", "en": "Yesterday was Monday. What day is it today?"}, "opts": [{"it": "Oggi è mercoledì.", "en": "(one day too far)"}, {"it": "Oggi è martedì.", "en": "Today is Tuesday.", "ok": true}, {"it": "Oggi è domenica.", "en": "(that was the day before Monday)"}]}, {"fox": {"it": "E domani?", "en": "And tomorrow?"}, "opts": [{"it": "Domani è mercoledì.", "en": "Tomorrow is Wednesday.", "ok": true}, {"it": "Domani è giovedì.", "en": "(one day too far)"}, {"it": "Domani è lunedì.", "en": "(that was yesterday)"}]}] },
 { id:"g42.3", g:"g42", name:"Tens: 20 to 100", title:"Venti, trenta, quaranta…",
   rule:"venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta, cento. 21 = ventuno, 38 = trentotto.", ruleEn:"Twenty to a hundred, in tens. 21 is ventuno, 38 is trentotto.",
   hl:["trenta", "ventuno"],
   pairs:[{"w": "trenta", "m": "thirty", "ex": "trenta giorni", "exEn": "thirty days", "hl": ["trenta"]}, {"w": "ventuno", "m": "twenty-one", "ex": "ventuno anni", "exEn": "twenty-one years", "hl": ["ventuno"]}],
   groups:[["trenta", "quaranta", "cinquanta", "sessanta", "cento"]],
   choices:["trenta", "sessanta"],
   rows:[{"a": "Un'ora ha", "b": "minuti.", "ok": "sessanta", "en": "An hour has sixty minutes."}, {"a": "Aprile ha", "b": "giorni.", "ok": "trenta", "en": "April has thirty days."}],
   order:{"head": "My grandmother is ninety years old.", "words": ["Mia", "nonna", "ha", "novanta", "anni."], "trap": "nove", "hlw": "novanta"},
   chat:[{"fox": {"it": "Quanti minuti ha un'ora?", "en": "How many minutes does an hour have?"}, "opts": [{"it": "Sedici.", "en": "(16: that's sedici)"}, {"it": "Settanta.", "en": "(ten fewer)"}, {"it": "Sessanta.", "en": "Sixty.", "ok": true}]}, {"fox": {"it": "E quanti centimetri ha un metro?", "en": "And how many centimetres in a metre?"}, "opts": [{"it": "Cento.", "en": "A hundred.", "ok": true}, {"it": "Mille.", "en": "(that's millimetres)"}, {"it": "Dieci.", "en": "(far more)"}]}] },
 { id:"g42.6", g:"g42", name:"Months", title:"In che mese?",
   rule:"gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre", ruleEn:"Months have a small letter. In May = a maggio.",
   hl:["maggio", "dicembre"],
   pairs:[{"w": "a maggio", "m": "in May", "ex": "A maggio fa caldo.", "exEn": "In May it's warm.", "hl": ["maggio"]}, {"w": "dicembre", "m": "December", "ex": "Natale è a dicembre.", "exEn": "Christmas is in December.", "hl": ["dicembre"]}],
   groups:[["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"]],
   choices:["agosto", "dicembre"],
   rows:[{"a": "Natale è a", "b": ".", "ok": "dicembre", "en": "Christmas is in December."}, {"a": "In Italia tanti vanno in vacanza ad", "b": ".", "ok": "agosto", "en": "In Italy lots of people go on holiday in August."}],
   order:{"head": "In January it often snows.", "words": ["A", "gennaio", "nevica", "spesso."], "trap": "Gennaio", "hlw": "gennaio"},
   chat:[{"fox": {"it": "In che mese è Natale?", "en": "Which month is Christmas in?"}, "opts": [{"it": "A novembre.", "en": "(one month later)"}, {"it": "A gennaio.", "en": "(that's after Christmas)"}, {"it": "A dicembre.", "en": "In December.", "ok": true}]}, {"fox": {"it": "E il primo giorno dell'anno?", "en": "And the first day of the year?"}, "opts": [{"it": "A gennaio.", "en": "In January.", "ok": true}, {"it": "A dicembre.", "en": "(that's the last month)"}, {"it": "A febbraio.", "en": "(one month earlier)"}]}] },
 { id:"g42.4", g:"g42", name:"Big numbers", title:"Cento, mille, un milione",
   rule:"cento = 100, mille = 1.000, duemila = 2.000, un milione = 1.000.000", ruleEn:"After one thousand, mille becomes -mila: duemila, quattromila.",
   hl:["mille", "duemila"],
   pairs:[{"w": "mille", "m": "a thousand", "ex": "mille anni", "exEn": "a thousand years", "hl": ["mille"]}, {"w": "-mila", "m": "thousands", "ex": "quattromila anni fa", "exEn": "four thousand years ago", "hl": ["quattromila"]}],
   groups:[["mille", "milione", "milioni"]],
   choices:["mille", "duemila"],
   rows:[{"a": "", "b": "anni sono un millennio.", "ok": "mille", "en": "A thousand years are a millennium."}, {"a": "L'anno 2000 si dice", "b": ".", "ok": "duemila", "en": "The year 2000 is said duemila."}],
   order:{"head": "The last mammoths lived four thousand years ago.", "words": ["Gli", "ultimi", "mammut", "vivevano", "quattromila", "anni", "fa."], "trap": "quattromille", "hlw": "quattromila"},
   chat:[{"fox": {"it": "Quanti anni fa viveva l'ultimo mammut?", "en": "How many years ago did the last mammoth live?"}, "opts": [{"it": "Quattromille anni fa.", "en": "(after mille: -mila)"}, {"it": "Quattromila anni fa.", "en": "Four thousand years ago.", "ok": true}, {"it": "Quattro mille anni fa.", "en": "(one word: quattromila)"}]}, {"fox": {"it": "E quanti abitanti ha Roma, più o meno?", "en": "And how many people live in Rome, more or less?"}, "opts": [{"it": "Quasi tre milioni.", "en": "Almost three million.", "ok": true}, {"it": "Quasi tre milione.", "en": "(many: milioni)"}, {"it": "Quasi tremila milioni.", "en": "(far too many!)"}]}] },
 { id:"g42.7", g:"g42", name:"Dates and years", title:"Che data è?",
   rule:"Il + numero + mese: il 3 maggio. Il primo giorno: il primo gennaio. Per un anno: nel 1922.", ruleEn:"Dates: il + number + month; the 1st is il primo. A year: nel 1922.",
   hl:["il", "nel"],
   pairs:[{"w": "il 25 dicembre", "m": "on 25 December", "ex": "Natale è il 25 dicembre.", "exEn": "Christmas is on 25 December.", "hl": ["il"]}, {"w": "nel 1922", "m": "in 1922", "ex": "Nel 1922 hanno trovato la tomba.", "exEn": "In 1922 they found the tomb.", "hl": ["Nel"]}],
   groups:[],
   choices:["il", "nel"],
   rows:[{"a": "Lyuba è stata trovata", "b": "2007.", "ok": "nel", "en": "Lyuba was found in 2007."}, {"a": "Natale è", "b": "25 dicembre.", "ok": "il", "en": "Christmas is on 25 December."}],
   order:{"head": "Christmas is on the twenty-fifth of December.", "words": ["Natale", "è", "il", "venticinque", "dicembre."], "trap": "nel", "hlw": "il"},
   chat:[{"fox": {"it": "Quand'è Capodanno?", "en": "When is New Year's Day?"}, "opts": [{"it": "Il primo gennaio.", "en": "The first of January.", "ok": true}, {"it": "Il uno gennaio.", "en": "(the 1st is il primo)"}, {"it": "Nel primo gennaio.", "en": "(a date: il)"}]}, {"fox": {"it": "In che anno siamo arrivati sulla Luna?", "en": "In what year did we land on the Moon?"}, "opts": [{"it": "Il 1969.", "en": "(a year: nel)"}, {"it": "Nel 1969.", "en": "In 1969.", "ok": true}, {"it": "In 1969.", "en": "(nel 1969)"}]}] },
 { id:"g42.8", g:"g42", name:"Telling the time", title:"Che ore sono?",
   rule:"Sono le tre. Sono le otto e mezza. Ma: è l'una, è mezzogiorno.", ruleEn:"It's three: sono le tre. One o'clock and noon are singular: è l'una, è mezzogiorno.",
   hl:["sono", "è"],
   pairs:[{"w": "sono le tre", "m": "it's three", "ex": "Sono le tre e mezza.", "exEn": "It's half past three.", "hl": ["sono"]}, {"w": "è l'una", "m": "it's one", "ex": "È l'una: pranziamo!", "exEn": "It's one o'clock: let's have lunch!", "hl": ["È"]}],
   groups:[],
   choices:["è", "sono"],
   rows:[{"a": "", "b": "le otto di mattina.", "ok": "sono", "en": "It's eight in the morning."}, {"a": "", "b": "l'una.", "ok": "è", "en": "It's one o'clock."}],
   order:{"head": "It's half past seven.", "words": ["Sono", "le", "sette", "e", "mezza."], "trap": "è", "hlw": "Sono"},
   chat:[{"fox": {"it": "Scusa, che ore sono?", "en": "Excuse me, what time is it?"}, "opts": [{"it": "È le cinque.", "en": "(more than one: sono le)"}, {"it": "Sono le cinque.", "en": "It's five o'clock.", "ok": true}, {"it": "Sono cinque ore.", "en": "(that's five hours)"}]}, {"fox": {"it": "E a che ora parte il treno?", "en": "And what time does the train leave?"}, "opts": [{"it": "Alle sei.", "en": "At six.", "ok": true}, {"it": "A le sei.", "en": "(a + le = alle)"}, {"it": "Le sei ore.", "en": "(alle sei)"}]}] },

 /* everyday basics (28 Dec 2026): sentences that fit every course, so no course needs its own version */
 { id:"g08.1", g:"g08", name:"There is, there are", title:"C'è o ci sono?",
   rule:"C'è per una cosa, ci sono per tante cose.", ruleEn:"C'è means there is, for one thing. Ci sono means there are, for many.",
   hl:["c'è","ci sono"],
   pairs:[ { w:"c'è", m:"there is · one", ex:"C'è un gatto.", exEn:"There is a cat.", hl:["c'è"] },
           { w:"ci sono", m:"there are · many", ex:"Ci sono due gatti.", exEn:"There are two cats.", hl:["ci","sono"] } ],
   groups:[ ["c'è","ci sono"] ],
   choices:["c'è","ci sono"],
   rows:[ { a:"In cucina", b:"un tavolo.", ok:"c'è", en:"There is a table in the kitchen." },
          { a:"In cucina", b:"quattro sedie.", ok:"ci sono", en:"There are four chairs in the kitchen." } ],
   order:{ head:"In the garden there are two cats.", words:["In","giardino","ci","sono","due","gatti."], trap:"c'è", hlw:"sono" },
   chat:[ { fox:{ it:"Che cosa c'è nel frigo?", en:"What is there in the fridge?" },
            opts:[ { it:"C'è il latte.", en:"There's milk.", ok:true }, { it:"Ci sono il latte.", en:"(one thing: c'è)" }, { it:"Ha il latte.", en:"(there is = c'è)" } ] },
          { fox:{ it:"E quante uova ci sono?", en:"And how many eggs are there?" },
            opts:[ { it:"C'è sei uova.", en:"(many: ci sono)" }, { it:"Ci sono sei uova.", en:"There are six eggs.", ok:true }, { it:"Hanno sei uova.", en:"(there are = ci sono)" } ] } ] },

 { id:"g43.1", g:"g43", name:"Not: non", title:"Non o no?",
   rule:"Non sta prima del verbo. No è una risposta.", ruleEn:"Non means not and goes before the verb. No is an answer, as in English.",
   hl:["non","no"],
   pairs:[ { w:"non", m:"not · before a verb", ex:"Il gatto non dorme.", exEn:"The cat isn't sleeping.", hl:["non"] },
           { w:"no", m:"no · an answer", ex:"No, grazie.", exEn:"No, thank you.", hl:["no"] } ],
   groups:[],
   choices:["non","no"],
   rows:[ { a:"Il pinguino", b:"vola.", ok:"non", en:"The penguin doesn't fly." },
          { a:"Paolo dice di", b:".", ok:"no", en:"Paolo says no." } ],
   order:{ head:"The cat doesn't eat bread.", words:["Il","gatto","non","mangia","il","pane."], trap:"no", hlw:"non" },
   chat:[ { fox:{ it:"Vuoi un caffè?", en:"Would you like a coffee?" },
            opts:[ { it:"Non, grazie.", en:"(an answer: no)" }, { it:"No, grazie.", en:"No, thank you.", ok:true }, { it:"No voglio, grazie.", en:"(before a verb: non)" } ] },
          { fox:{ it:"Non ti piace?", en:"Don't you like it?" },
            opts:[ { it:"No, non mi piace.", en:"No, I don't like it.", ok:true }, { it:"No, no mi piace.", en:"(before a verb: non)" }, { it:"No, mi non piace.", en:"(non goes first: non mi piace)" } ] } ] },

 { id:"g05.1", g:"g05", name:"Describing words: -o, -a", title:"Piccolo o piccola?",
   rule:"L'aggettivo cambia con la parola: -o per il maschile, -a per il femminile.", ruleEn:"A describing word matches its noun: -o for a masculine word, -a for a feminine word.",
   hl:["piccolo","piccola"],
   pairs:[ { w:"-o", m:"masculine", ex:"un gatto piccolo", exEn:"a small cat", hl:["piccolo"] },
           { w:"-a", m:"feminine", ex:"una casa piccola", exEn:"a small house", hl:["piccola"] } ],
   groups:[],
   choices:["piccolo","piccola"],
   rows:[ { a:"Il gatto è", b:".", ok:"piccolo", en:"The cat is small." },
          { a:"La casa è", b:".", ok:"piccola", en:"The house is small." } ],
   order:{ head:"The new car is red.", words:["La","macchina","nuova","è","rossa."], trap:"rosso", hlw:"rossa" },
   chat:[ { fox:{ it:"Com'è la tua casa?", en:"What is your house like?" },
            opts:[ { it:"È piccola.", en:"It's small.", ok:true }, { it:"È piccolo.", en:"(casa is feminine: piccola)" }, { it:"È piccole.", en:"(one house: piccola)" } ] },
          { fox:{ it:"E di che colore è il tuo gatto?", en:"And what colour is your cat?" },
            opts:[ { it:"È nera.", en:"(gatto is masculine: nero)" }, { it:"È neri.", en:"(one cat: nero)" }, { it:"È nero.", en:"It's black.", ok:true } ] } ] },

 { id:"g05.2", g:"g05", name:"Describing words, many: -i, -e", title:"Piccoli o piccole?",
   rule:"Per tanti: -o diventa -i, -a diventa -e.", ruleEn:"For many, describing words change like nouns: -o becomes -i, -a becomes -e.",
   hl:["piccoli","piccole"],
   pairs:[ { w:"-i", m:"many · masculine", ex:"due gatti piccoli", exEn:"two small cats", hl:["piccoli"] },
           { w:"-e", m:"many · feminine", ex:"due case piccole", exEn:"two small houses", hl:["piccole"] } ],
   groups:[],
   choices:["piccoli","piccole"],
   rows:[ { a:"I gatti sono", b:".", ok:"piccoli", en:"The cats are small." },
          { a:"Le case sono", b:".", ok:"piccole", en:"The houses are small." } ],
   order:{ head:"The red shoes are new.", words:["Le","scarpe","rosse","sono","nuove."], trap:"rossi", hlw:"rosse" },
   chat:[ { fox:{ it:"Di che colore sono i tuoi gatti?", en:"What colour are your cats?" },
            opts:[ { it:"Sono nere.", en:"(gatti is masculine: neri)" }, { it:"Sono neri.", en:"They're black.", ok:true }, { it:"Sono nero.", en:"(many: neri)" } ] },
          { fox:{ it:"E le tue scarpe?", en:"And your shoes?" },
            opts:[ { it:"Sono rosse.", en:"They're red.", ok:true }, { it:"Sono rossa.", en:"(many: rosse)" }, { it:"Sono rossi.", en:"(scarpe is feminine: rosse)" } ] } ] },

 { id:"g03.2", g:"g03", name:"I and you: -o, -i", title:"Mangio o mangi?",
   rule:"Con io il verbo finisce in -o, con tu finisce in -i.", ruleEn:"For I the verb ends in -o, for you it ends in -i.",
   hl:["mangio","mangi"],
   pairs:[ { w:"mangio", m:"I eat", ex:"Io mangio la pizza.", exEn:"I eat pizza.", hl:["mangio"] },
           { w:"mangi", m:"you eat", ex:"Tu mangi la pasta.", exEn:"You eat pasta.", hl:["mangi"] } ],
   groups:[],
   choices:["mangio","mangi"],
   rows:[ { a:"Io", b:"la pasta.", ok:"mangio", en:"I eat pasta." },
          { a:"E tu, che cosa", b:"?", ok:"mangi", en:"And you, what are you eating?" } ],
   order:{ head:"I speak Italian with Anna.", words:["Io","parlo","italiano","con","Anna."], trap:"parli", hlw:"parlo" },
   chat:[ { fox:{ it:"Ciao! Parli italiano?", en:"Hi! Do you speak Italian?" },
            opts:[ { it:"Sì, parli italiano.", en:"(I: -o, parlo)" }, { it:"Sì, parla italiano.", en:"(parla = he or she speaks)" }, { it:"Sì, parlo italiano.", en:"Yes, I speak Italian.", ok:true } ] },
          { fox:{ it:"Che bello! E dove abiti?", en:"How nice! And where do you live?" },
            opts:[ { it:"Abito a Londra.", en:"I live in London.", ok:true }, { it:"Abiti a Londra.", en:"(I: -o, abito)" }, { it:"Abita a Londra.", en:"(abita = he or she lives)" } ] } ] },

 { id:"g06.1", g:"g06", name:"In and to: in, a", title:"In o a?",
   rule:"In con i Paesi, a con le città.", ruleEn:"Use in with countries and a with cities. Both can mean “in” or “to”.",
   hl:["in","a"],
   pairs:[ { w:"in", m:"with a country", ex:"Vivo in Italia.", exEn:"I live in Italy.", hl:["in"] },
           { w:"a", m:"with a city", ex:"Vivo a Roma.", exEn:"I live in Rome.", hl:["a"] } ],
   groups:[],
   choices:["in","a"],
   rows:[ { a:"Anna abita", b:"Napoli.", ok:"a", en:"Anna lives in Naples." },
          { a:"Il Colosseo è", b:"Italia.", ok:"in", en:"The Colosseum is in Italy." } ],
   order:{ head:"Marco goes to Milan by train.", words:["Marco","va","a","Milano","in","treno."], trap:"al", hlw:"a" },
   chat:[ { fox:{ it:"Dove vai in vacanza?", en:"Where are you going on holiday?" },
            opts:[ { it:"A Italia!", en:"(a country: in)" }, { it:"In Italia!", en:"To Italy!", ok:true }, { it:"Al Italia!", en:"(a country: in)" } ] },
          { fox:{ it:"Bello! E dove dormi?", en:"Lovely! And where are you staying?" },
            opts:[ { it:"In Firenze.", en:"(a city: a)" }, { it:"Alla Firenze.", en:"(a city: just a)" }, { it:"A Firenze.", en:"In Florence.", ok:true } ] } ] },

 { id:"g43.2", g:"g43", name:"Questions: chi, dove", title:"Chi o dove?",
   rule:"Chi per una persona, dove per un posto.", ruleEn:"Chi asks who, for a person. Dove asks where, for a place.",
   hl:["chi","dove"],
   pairs:[ { w:"chi?", m:"who?", ex:"Chi è?", exEn:"Who is it?", hl:["chi"] },
           { w:"dove?", m:"where?", ex:"Dove abiti?", exEn:"Where do you live?", hl:["dove"] } ],
   groups:[],
   choices:["chi","dove"],
   rows:[ { a:"", b:"abita qui?", ok:"chi", en:"Who lives here?" },
          { a:"", b:"sono le chiavi?", ok:"dove", en:"Where are the keys?" } ],
   order:{ head:"Where does Marco's sister live?", words:["Dove","abita","la","sorella","di","Marco?"], trap:"Chi", hlw:"Dove" },
   chat:[ { fox:{ it:"C'è una persona alla porta!", en:"There's someone at the door!" },
            opts:[ { it:"Chi è?", en:"Who is it?", ok:true }, { it:"Dov'è?", en:"(a person: chi)" }, { it:"Quando è?", en:"(quando = when)" } ] },
          { fox:{ it:"È Luca. Cerca il bagno. Che cosa chiede?", en:"It's Luca. He's looking for the bathroom. What does he ask?" },
            opts:[ { it:"Chi è il bagno?", en:"(a place: dove)" }, { it:"Quando è il bagno?", en:"(quando = when)" }, { it:"Dov'è il bagno?", en:"Where is the bathroom?", ok:true } ] } ] }
];
/* ---------- "More about this rule": in-depth English explanation + extra examples for each step (24 Dec 2026).
   Shown in the pop-up behind the "More about this rule" button on every Grammar Spotlight.
   In the text, *word* marks an Italian word (shown highlighted). ---------- */
var MORE = {
 "g08.1": {
  lead:"To say that something exists or is somewhere, Italian uses *c'è* and *ci sono*, just like “there is” and “there are”.",
  points:[
   "*c'è* goes with one thing: *c'è un problema*.",
   "*ci sono* goes with more than one: *ci sono due problemi*.",
   "For no, put *non* in front: *non c'è tempo*, *non ci sono posti*.",
   "A question has the same words, only your voice goes up: *C'è un bar qui?*",
   "In stories about the past you will meet *c'era* (there was) and *c'erano* (there were)."
  ],
  table:{ head:["one","many"], rows:[["c'è  there is","ci sono  there are"],["c'era  there was","c'erano  there were"]] },
  examples:[
   { it:"C'è un bar qui vicino?", en:"Is there a café near here?", hl:["c'è"] },
   { it:"Ci sono tante persone.", en:"There are lots of people.", hl:["ci","sono"] },
   { it:"Non c'è il sole oggi.", en:"There's no sun today.", hl:["c'è"] },
   { it:"Nel parco ci sono tre cani.", en:"In the park there are three dogs.", hl:["ci","sono"] },
   { it:"C'è posta per te!", en:"There's mail for you!", hl:["c'è"] },
   { it:"Non ci sono domande?", en:"Are there no questions?", hl:["ci","sono"] }
  ],
  tip:"*c'è* and *è* are different: *c'è un gatto* means there is a cat, *è un gatto* means it is a cat."
 },
 "g43.1": {
  lead:"English needs “don't”, “doesn't” or “isn't”. Italian needs only one small word: *non*.",
  points:[
   "*non* goes right before the verb: *dormo → non dormo*.",
   "It never changes, whoever you talk about: *io non mangio*, *loro non mangiano*.",
   "*no* stands alone, as an answer: *No, grazie.*",
   "You often need both: *No, non è vero.*",
   "Small words like *mi* and *ti* stay with the verb, so *non* goes before them: *non mi piace*."
  ],
  table:{ head:["yes","no"], rows:[["dormo","non dormo"],["è vero","non è vero"],["mi piace","non mi piace"]] },
  examples:[
   { it:"Non capisco.", en:"I don't understand.", hl:["non"] },
   { it:"Non lo so.", en:"I don't know.", hl:["non"] },
   { it:"Oggi non lavoro.", en:"I'm not working today.", hl:["non"] },
   { it:"Il museo non è aperto.", en:"The museum isn't open.", hl:["non"] },
   { it:"No, non è lontano.", en:"No, it isn't far.", hl:["no","non"] },
   { it:"Non mangio carne.", en:"I don't eat meat.", hl:["non"] }
  ],
  tip:"“Never” and “nothing” also need *non*: *non dormo mai* (I never sleep), *non vedo niente* (I see nothing)."
 },
 "g05.1": {
  lead:"In English “small” is always “small”. In Italian a describing word changes to match the thing it describes.",
  points:[
   "Many describing words end in *-o* for a masculine word: *un libro nuovo*.",
   "The same words end in *-a* for a feminine word: *una macchina nuova*.",
   "Words in *-e* stay the same for both: *un cane grande*, *una casa grande*.",
   "They usually come after the noun: *una maglia rossa*, a red shirt.",
   "A few common ones often come before it: *una bella giornata*, *un buon caffè*."
  ],
  table:{ head:["masculine","feminine"], rows:[["nuovo","nuova"],["rosso","rossa"],["grande","grande"]] },
  examples:[
   { it:"un treno lento", en:"a slow train", hl:["lento"] },
   { it:"una strada lunga", en:"a long road", hl:["lunga"] },
   { it:"Il mare è calmo.", en:"The sea is calm.", hl:["calmo"] },
   { it:"La torre è alta.", en:"The tower is tall.", hl:["alta"] },
   { it:"una città grande", en:"a big city", hl:["grande"] },
   { it:"La zuppa è calda.", en:"The soup is hot.", hl:["calda"] }
  ],
  tip:"It also works for people: a man says *sono stanco*, a woman says *sono stanca* (I'm tired)."
 },
 "g05.2": {
  lead:"When there is more than one, the noun changes and the describing word changes with it.",
  points:[
   "*-o* becomes *-i*: *un gatto nero → due gatti neri*.",
   "*-a* becomes *-e*: *una casa bianca → due case bianche*.",
   "Words in *-e* become *-i* for both: *due cani grandi*, *due case grandi*.",
   "The two endings are not always the same letter: *le notti lunghe*, *i cani neri*.",
   "For a mixed group, use the masculine *-i*: *Anna e Marco sono simpatici*."
  ],
  table:{ head:["one","many"], rows:[["nero","neri"],["nera","nere"],["grande","grandi"]] },
  examples:[
   { it:"i pomodori rossi", en:"the red tomatoes", hl:["rossi"] },
   { it:"le strade strette", en:"the narrow streets", hl:["strette"] },
   { it:"I treni sono lenti.", en:"The trains are slow.", hl:["lenti"] },
   { it:"Le torri sono alte.", en:"The towers are tall.", hl:["alte"] },
   { it:"due città grandi", en:"two big cities", hl:["grandi"] },
   { it:"Le mani sono fredde.", en:"The hands are cold.", hl:["fredde"] }
  ],
  tip:"Words in *-ca* and *-ga* get an *h*, to keep the hard sound: *bianca → bianche*, *lunga → lunghe*."
 },
 "g03.2": {
  lead:"In Italian the ending of the verb already tells you who does it. That's why you can often leave out *io* and *tu*.",
  points:[
   "For I, the ending is *-o*: *parlo*, *leggo*, *dormo*.",
   "For you, one person you know well, the ending is *-i*: *parli*, *leggi*, *dormi*.",
   "This works for verbs in *-are*, *-ere* and *-ire*.",
   "*Parlo italiano* is enough. Say *io* only to stress it: *Io parlo italiano, lui no.*",
   "To someone you don't know, Italians say *Lei* with the he/she form: *Lei parla inglese?*"
  ],
  table:{ head:["","I","you","he, she"], rows:[["parlare","parlo","parli","parla"],["leggere","leggo","leggi","legge"],["dormire","dormo","dormi","dorme"]] },
  examples:[
   { it:"Abito a Bologna.", en:"I live in Bologna.", hl:["abito"] },
   { it:"Che cosa leggi?", en:"What are you reading?", hl:["leggi"] },
   { it:"Prendo un tè.", en:"I'll have a tea.", hl:["prendo"] },
   { it:"Dormi bene?", en:"Do you sleep well?", hl:["dormi"] },
   { it:"Lavoro in un museo.", en:"I work in a museum.", hl:["lavoro"] },
   { it:"Quando parti?", en:"When are you leaving?", hl:["parti"] }
  ],
  tip:"The most common verbs are irregular: *sono, sei* (I am, you are) and *ho, hai* (I have, you have)."
 },
 "g06.1": {
  lead:"Italian chooses between *in* and *a* by the kind of place, not by the meaning. Both can mean “in” or “to”.",
  points:[
   "*in* goes with countries and regions: *in Francia*, *in Toscana*.",
   "*a* goes with cities: *a Roma*, *a Parigi*.",
   "It doesn't matter if you are there or going there: *sono a Roma*, *vado a Roma*.",
   "*in* also goes with how you travel: *in treno*, *in macchina*.",
   "Many everyday places have a fixed word: *a casa*, *a scuola*, *in ufficio*, *in centro*."
  ],
  table:{ head:["in","a"], rows:[["in Italia","a Roma"],["in Sicilia","a Palermo"],["in ufficio","a casa"]] },
  examples:[
   { it:"Vado a Venezia.", en:"I'm going to Venice.", hl:["a"] },
   { it:"Studia in Francia.", en:"He studies in France.", hl:["in"] },
   { it:"Torno a casa.", en:"I'm going back home.", hl:["a"] },
   { it:"Andiamo in centro.", en:"We're going to the centre.", hl:["in"] },
   { it:"Viaggio in treno.", en:"I travel by train.", hl:["in"] },
   { it:"La torre è a Pisa.", en:"The tower is in Pisa.", hl:["a"] }
  ],
  tip:"“On foot” is the odd one out: *a piedi*, but *in bicicletta*, *in autobus*, *in aereo*."
 },
 "g43.2": {
  lead:"Put the question word first. The rest of the sentence stays simple: Italian has no “do” or “does”.",
  points:[
   "*chi* asks for a person: *Chi parla?*",
   "*dove* asks for a place: *Dove abiti?*",
   "Before *è*, *dove* becomes *dov'è*: *Dov'è la stazione?*",
   "The person or thing usually comes after the verb: *Dove abita Marco?*",
   "Four more to know: *che cosa* (what), *quando* (when), *come* (how), *perché* (why)."
  ],
  table:{ head:["question","answer"], rows:[["chi?","Marco"],["dove?","a Roma"],["quando?","domani"]] },
  examples:[
   { it:"Chi è quella donna?", en:"Who is that woman?", hl:["chi"] },
   { it:"Dove andiamo stasera?", en:"Where are we going tonight?", hl:["dove"] },
   { it:"Dov'è la fermata?", en:"Where is the stop?", hl:["dov'è"] },
   { it:"Che cosa mangi?", en:"What are you eating?", hl:["che","cosa"] },
   { it:"Quando parte il treno?", en:"When does the train leave?", hl:["quando"] },
   { it:"Perché ridi?", en:"Why are you laughing?", hl:["perché"] }
  ],
  tip:"*perché* also means “because”: *Perché ridi? Perché sono felice.*"
 },
 "g01.1": {
  lead:"English usually adds -s for more than one. Italian changes the last letter of the word instead.",
  points:[
   "Words ending in *-o* are usually masculine. For many, the *-o* becomes *-i*: *libro → libri*.",
   "Words ending in *-a* are usually feminine. For many, the *-a* becomes *-e*: *pizza → pizze*.",
   "Words ending in *-e* can be either. For many, the *-e* always becomes *-i*: *dente → denti*, *notte → notti*.",
   "Describing words follow the noun: *un gatto nero → due gatti neri*.",
   "Some words never change: words with an accent on the last letter (*la città → le città*) and short words from other languages (*il bar → i bar*, *il mammut → i mammut*)."
  ],
  table:{ head:["one","many"], rows:[["-o  libro","-i  libri"],["-a  casa","-e  case"],["-e  cane","-i  cani"]] },
  examples:[
   { it:"un libro, tre libri", en:"one book, three books", hl:["libri"] },
   { it:"una pizza, due pizze", en:"one pizza, two pizzas", hl:["pizze"] },
   { it:"un cane, due cani", en:"one dog, two dogs", hl:["cani"] },
   { it:"una notte, tante notti", en:"one night, many nights", hl:["notti"] },
   { it:"un caffè, due caffè", en:"one coffee, two coffees", hl:["caffè"] },
   { it:"due gatti neri", en:"two black cats", hl:["gatti","neri"] }
  ],
  tip:"A few common words are irregular: *l'uomo → gli uomini* (man → men), *l'uovo → le uova* (egg → eggs)."
 },
 "g41.1": {
  lead:"Every Italian noun is masculine or feminine, even things like bread or snow. The word for “the” changes to match.",
  points:[
   "*il* goes before most masculine words: *il pane*, *il mare*.",
   "*la* goes before feminine words: *la pasta*, *la casa*.",
   "Before a vowel, both become *l'*: *l'acqua* (the water), *l'amico* (the friend).",
   "Masculine words that start with *s* + consonant or with *z* take *lo*: *lo zaino*, *lo spuntino*.",
   "The ending is a good clue: *-o* is usually masculine, *-a* usually feminine. Words in *-e* can be either: *il sale*, *la neve*."
  ],
  table:{ head:["masculine","feminine"], rows:[["il pane","la pasta"],["lo zaino","la casa"],["l'amico","l'acqua"]] },
  examples:[
   { it:"il pomodoro", en:"the tomato", hl:["il"] },
   { it:"la mozzarella", en:"the mozzarella", hl:["la"] },
   { it:"l'olio", en:"the oil", hl:["l'"] },
   { it:"lo zucchero", en:"the sugar", hl:["lo"] },
   { it:"il sale", en:"the salt", hl:["il"] },
   { it:"la notte", en:"the night", hl:["la"] }
  ],
  tip:"Learn every new noun together with its “the”: not just *pane*, but *il pane*. A few words break the pattern: *la mano* (the hand), *il problema* (the problem)."
 },
 "g41.2": {
  lead:"When there is more than one, “the” changes too, and it keeps matching masculine or feminine.",
  points:[
   "*il* becomes *i*: *il dente → i denti*.",
   "*la* becomes *le*: *la pizza → le pizze*.",
   "*lo* and a masculine *l'* become *gli*: *lo zaino → gli zaini*, *l'amico → gli amici*.",
   "A feminine *l'* becomes *le*: *l'amica → le amiche*.",
   "When the noun itself does not change, the article is the only sign that there are many: *il mammut → i mammut*, *la città → le città*."
  ],
  table:{ head:["one","many"], rows:[["il","i"],["lo, l' (m.)","gli"],["la, l' (f.)","le"]] },
  examples:[
   { it:"i pomodori", en:"the tomatoes", hl:["i"] },
   { it:"le zanne", en:"the tusks", hl:["le"] },
   { it:"gli animali", en:"the animals", hl:["gli"] },
   { it:"gli zaini", en:"the backpacks", hl:["gli"] },
   { it:"i bar", en:"the bars", hl:["i"] },
   { it:"le città", en:"the cities", hl:["le"] }
  ],
  tip:"*gli* sounds like the “lli” in “million”: say it softly, almost like “lyee”."
 },
 "g02.1": {
  lead:"Essere (to be) and avere (to have) are the two most useful verbs in Italian. For one person or one thing, use *è* and *ha*.",
  points:[
   "*è* means is: *La pizza è calda* (The pizza is hot).",
   "*ha* means has: *Il mammut ha due zanne* (The mammoth has two tusks).",
   "The *h* in *ha* is silent, so it sounds just like “a”.",
   "Italian often uses *ha* where English uses “is”: *ha fame* (is hungry), *ha freddo* (is cold), *ha dieci anni* (is ten years old).",
   "*è* with an accent means is; *e* without an accent means and."
  ],
  examples:[
   { it:"La pasta è pronta.", en:"The pasta is ready.", hl:["è"] },
   { it:"Marco ha fame.", en:"Marco is hungry.", hl:["ha"] },
   { it:"Il gatto è nero e ha gli occhi verdi.", en:"The cat is black and has green eyes.", hl:["è","ha"] },
   { it:"Lei ha vent'anni.", en:"She is twenty.", hl:["ha"] },
   { it:"Il forno è molto caldo.", en:"The oven is very hot.", hl:["è"] },
   { it:"Napoli è bellissima.", en:"Naples is beautiful.", hl:["è"] }
  ],
  tip:"You don't need “he”, “she” or “it”: *è stanco* already means he is tired."
 },
 "g02.2": {
  lead:"For more than one person or thing, *è* becomes *sono* and *ha* becomes *hanno*.",
  points:[
   "*sono* means are: *I mammut sono grandi* (Mammoths are big).",
   "*hanno* means have: *Hanno due gatti* (They have two cats).",
   "The *h* is silent: *hanno* sounds like *anno* (year), so listen to the sentence around it.",
   "The same “have” phrases work for many: *hanno fame* (they are hungry), *hanno sete* (they are thirsty).",
   "*sono* also means I am: *io sono*. The rest of the sentence tells you which one it is."
  ],
  table:{ head:["","essere · to be","avere · to have"], rows:[["io","sono","ho"],["tu","sei","hai"],["lui, lei","è","ha"],["noi","siamo","abbiamo"],["voi","siete","avete"],["loro","sono","hanno"]] },
  examples:[
   { it:"Le pizze sono pronte.", en:"The pizzas are ready.", hl:["sono"] },
   { it:"I bambini hanno fame.", en:"The children are hungry.", hl:["hanno"] },
   { it:"Gli spaghetti sono lunghi.", en:"Spaghetti are long.", hl:["sono"] },
   { it:"I lupi hanno i denti forti.", en:"Wolves have strong teeth.", hl:["hanno"] },
   { it:"Siamo a Napoli.", en:"We are in Naples.", hl:["siamo"] },
   { it:"Ho una domanda.", en:"I have a question.", hl:["ho"] }
  ],
  tip:"*ho, hai, ha, hanno* all start with a silent *h*. It is only there in writing."
 },
 "g42.1": {
  lead:"The numbers from one to ten are the base for every other number, so they are worth knowing by heart.",
  points:[
   "*uno* changes before a noun, like “a”: *un caffè*, *una pizza*.",
   "All the other numbers never change: *due pizze*, *tre caffè*.",
   "Hold double letters a little longer: *sette*, *otto*.",
   "*sei* sounds like the English “say”. *zero* is the same as in English."
  ],
  table:{ head:["",""], rows:[["1 uno","6 sei"],["2 due","7 sette"],["3 tre","8 otto"],["4 quattro","9 nove"],["5 cinque","10 dieci"]] },
  examples:[
   { it:"Un cappuccino, per favore.", en:"One cappuccino, please.", hl:["un"] },
   { it:"Due pizze margherita.", en:"Two margherita pizzas.", hl:["due"] },
   { it:"Ho tre fratelli.", en:"I have three brothers.", hl:["tre"] },
   { it:"Cinque minuti.", en:"Five minutes.", hl:["cinque"] },
   { it:"Sono dieci euro.", en:"That's ten euros.", hl:["dieci"] },
   { it:"Sette giorni.", en:"Seven days.", hl:["sette"] }
  ],
  tip:"In a bar, raise your thumb for one: Italians count from the thumb, not the index finger."
 },
 "g42.2": {
  lead:"Eleven to twenty follow a neat pattern built from *dieci* (ten).",
  points:[
   "11 to 16 end in *-dici*: the small number comes first. *tredici* is three + ten.",
   "17 to 19 start with *dici-*: the ten comes first. *diciassette* is ten + seven.",
   "20 is *venti*, the start of the tens."
  ],
  table:{ head:["",""], rows:[["11 undici","16 sedici"],["12 dodici","17 diciassette"],["13 tredici","18 diciotto"],["14 quattordici","19 diciannove"],["15 quindici","20 venti"]] },
  examples:[
   { it:"Ho sedici anni.", en:"I am sixteen.", hl:["sedici"] },
   { it:"Quindici minuti.", en:"Fifteen minutes.", hl:["quindici"] },
   { it:"Dodici uova.", en:"Twelve eggs.", hl:["dodici"] },
   { it:"Oggi ci sono tredici gradi.", en:"It's thirteen degrees today.", hl:["tredici"] },
   { it:"Sono diciotto euro.", en:"That's eighteen euros.", hl:["diciotto"] },
   { it:"Venti persone.", en:"Twenty people.", hl:["venti"] }
  ],
  tip:"“dici” at the end means 11 to 16; “dici” at the start means 17 to 19."
 },
 "g42.3": {
  lead:"From twenty to a hundred you count in tens, and you glue the small number on the end.",
  points:[
   "The tens: *venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta*, then *cento*.",
   "Add the small number to the end, as one word: *venti + due = ventidue*.",
   "Before *uno* and *otto*, the ten drops its last vowel: *ventuno*, *trentotto*.",
   "*tre* at the end gets an accent: *ventitré*, *trentatré*."
  ],
  table:{ head:["",""], rows:[["20 venti","60 sessanta"],["30 trenta","70 settanta"],["40 quaranta","80 ottanta"],["50 cinquanta","90 novanta"]] },
  examples:[
   { it:"Ventidue euro.", en:"Twenty-two euros.", hl:["ventidue"] },
   { it:"Ha trentotto anni.", en:"She is thirty-eight.", hl:["trentotto"] },
   { it:"Quarantatré gradi!", en:"Forty-three degrees!", hl:["quarantatré"] },
   { it:"Sessantacinque chilometri.", en:"Sixty-five kilometres.", hl:["sessantacinque"] },
   { it:"Novantanove pagine.", en:"Ninety-nine pages.", hl:["novantanove"] },
   { it:"Cento grammi di farina.", en:"A hundred grams of flour.", hl:["cento"] }
  ],
  tip:"Italian writes long numbers as one word, with no hyphen: *settantasette* (77)."
 },
 "g42.4": {
  lead:"Big numbers are built like the small ones: put the pieces together in one long word.",
  points:[
   "*cento* (100) never changes: *duecento*, *trecento*.",
   "*mille* (1,000) becomes *-mila* for more than one: *duemila*, *diecimila*.",
   "A million is *un milione*, two million *due milioni*. Before a noun add *di*: *un milione di stelle*.",
   "Years are said as one big number: 1922 is *millenovecentoventidue*, 2026 is *duemilaventisei*.",
   "Italian uses a dot for thousands and a comma for decimals: 1.000 is a thousand, 2,5 is two and a half."
  ],
  examples:[
   { it:"Cento anni.", en:"A hundred years.", hl:["cento"] },
   { it:"Trecento persone.", en:"Three hundred people.", hl:["trecento"] },
   { it:"Mille grazie!", en:"Thanks a million! (a thousand thanks)", hl:["mille"] },
   { it:"Duemila euro.", en:"Two thousand euros.", hl:["duemila"] },
   { it:"Un milione di stelle.", en:"A million stars.", hl:["milione"] },
   { it:"Nel duemilaventisei.", en:"In 2026.", hl:["duemilaventisei"] }
  ],
  tip:"No “and” inside numbers: 120 is just *centoventi*."
 },
 "g03.1": {
  lead:"Many Italian verbs end in *-are* (*mangiare*, *parlare*, *cucinare*). Take off *-are* and add an ending that shows who is doing it.",
  points:[
   "For one person or thing (he, she, it), add *-a*: *mangia* (eats).",
   "For many (they), add *-ano*: *mangiano* (eat).",
   "The ending already says who it is, so Italians often leave out he, she or they: *Mangia la pizza* = He eats the pizza.",
   "The stress stays at the front in *-ano*: say MAN-gia-no, not man-gia-NO."
  ],
  table:{ head:["","parlare · to speak"], rows:[["io","parlo"],["tu","parli"],["lui, lei","parla"],["noi","parliamo"],["voi","parlate"],["loro","parlano"]] },
  examples:[
   { it:"Marco mangia la pizza.", en:"Marco eats the pizza.", hl:["mangia"] },
   { it:"I bambini mangiano il gelato.", en:"The children eat ice cream.", hl:["mangiano"] },
   { it:"Il cuoco prepara la pasta.", en:"The cook prepares the pasta.", hl:["prepara"] },
   { it:"Loro parlano italiano.", en:"They speak Italian.", hl:["parlano"] },
   { it:"Lei abita a Roma.", en:"She lives in Rome.", hl:["abita"] },
   { it:"Gli amici cantano.", en:"The friends sing.", hl:["cantano"] }
  ],
  tip:"Italian has one present tense for both “eats” and “is eating”: *mangia* covers both."
 },
 "g04.1": {
  lead:"Verbs ending in *-ere* (*scrivere*, *leggere*) and *-ire* (*dormire*, *aprire*) share the same endings for he/she and they.",
  points:[
   "For one person or thing, add *-e*: *dorme* (sleeps), *scrive* (writes).",
   "For many, add *-ono*: *dormono*, *scrivono*.",
   "Some *-ire* verbs add *-isc-*: *capire → capisce, capiscono*; *finire → finisce, finiscono*.",
   "Like the -are verbs, you can leave out he, she or they."
  ],
  table:{ head:["","scrivere","dormire"], rows:[["io","scrivo","dormo"],["tu","scrivi","dormi"],["lui, lei","scrive","dorme"],["noi","scriviamo","dormiamo"],["voi","scrivete","dormite"],["loro","scrivono","dormono"]] },
  examples:[
   { it:"Il gatto dorme.", en:"The cat is sleeping.", hl:["dorme"] },
   { it:"I bambini dormono.", en:"The children are sleeping.", hl:["dormono"] },
   { it:"Lei legge un libro.", en:"She reads a book.", hl:["legge"] },
   { it:"Loro vivono a Napoli.", en:"They live in Naples.", hl:["vivono"] },
   { it:"Il forno cuoce la pizza.", en:"The oven bakes the pizza.", hl:["cuoce"] },
   { it:"Non capisco.", en:"I don't understand.", hl:["capisco"] }
  ],
  tip:"-are verbs: *-a, -ano*. -ere and -ire verbs: *-e, -ono*."
 },
 "g42.5": {
  lead:"The Italian week starts on Monday, and the days are written with a small letter.",
  points:[
   "Monday to Friday end in *-dì*, an old word for day. The accent is on the last letter: *lunedì*.",
   "No word is needed for “on”: *Lunedì vado a Roma* = On Monday I'm going to Rome.",
   "Add *il* (or *la*) for something that happens every week: *il sabato* = on Saturdays.",
   "*domenica* is feminine (*la domenica*); the other days are masculine.",
   "Most days are named after planets: *lunedì* (the Moon), *martedì* (Mars), *mercoledì* (Mercury), *giovedì* (Jupiter), *venerdì* (Venus)."
  ],
  table:{ head:["",""], rows:[["lunedì","Monday"],["martedì","Tuesday"],["mercoledì","Wednesday"],["giovedì","Thursday"],["venerdì","Friday"],["sabato","Saturday"],["domenica","Sunday"]] },
  examples:[
   { it:"Oggi è martedì.", en:"Today is Tuesday.", hl:["martedì"] },
   { it:"Il sabato mangiamo la pizza.", en:"On Saturdays we eat pizza.", hl:["sabato"] },
   { it:"La domenica dormo tanto.", en:"On Sundays I sleep a lot.", hl:["domenica"] },
   { it:"Ci vediamo venerdì!", en:"See you on Friday!", hl:["venerdì"] },
   { it:"Che giorno è oggi?", en:"What day is it today?", hl:["giorno"] },
   { it:"Il museo è chiuso il lunedì.", en:"The museum is closed on Mondays.", hl:["lunedì"] }
  ],
  tip:"*il fine settimana* or *il weekend* means the weekend."
 },
 "g42.6": {
  lead:"Months are written with a small letter, and they are all masculine.",
  points:[
   "“In May” is *a maggio* (or *in maggio*).",
   "*a* becomes *ad* before a vowel: *ad aprile*, *ad agosto*, *ad ottobre*.",
   "Seasons: *la primavera* (spring), *l'estate* (summer), *l'autunno* (autumn), *l'inverno* (winter). “In summer” is *d'estate* or *in estate*.",
   "Many Italians take their holiday in August, around *Ferragosto* (15 August)."
  ],
  table:{ head:["",""], rows:[["gennaio","luglio"],["febbraio","agosto"],["marzo","settembre"],["aprile","ottobre"],["maggio","novembre"],["giugno","dicembre"]] },
  examples:[
   { it:"A dicembre fa freddo.", en:"In December it's cold.", hl:["dicembre"] },
   { it:"Il mio compleanno è ad aprile.", en:"My birthday is in April.", hl:["aprile"] },
   { it:"Ad agosto tutti vanno al mare.", en:"In August everyone goes to the sea.", hl:["agosto"] },
   { it:"Gennaio è il primo mese.", en:"January is the first month.", hl:["gennaio"] },
   { it:"Arrivo a luglio.", en:"I'm arriving in July.", hl:["luglio"] },
   { it:"In inverno nevica.", en:"In winter it snows.", hl:["inverno"] }
  ],
  tip:"Say the month with a small letter in writing, too: *il 5 maggio*, never *Maggio*."
 },
 "g42.7": {
  lead:"Italian dates use *il* + number + month. Where English says “the fifth of May”, Italian says “the five May”.",
  points:[
   "Use the normal number: *il tre marzo*, *il venticinque dicembre*.",
   "The first is special: *il primo maggio*.",
   "Before *otto* and *undici*, *il* becomes *l'*: *l'otto marzo*, *l'undici settembre*.",
   "No word for “on”: *Arrivo il 4 luglio* = I arrive on 4 July.",
   "For a year use *nel* (in + the): *nel 1889*. Dates are written day/month/year: 24/12/2026."
  ],
  examples:[
   { it:"Oggi è il ventiquattro dicembre.", en:"Today is the 24th of December.", hl:["il"] },
   { it:"Natale è il venticinque dicembre.", en:"Christmas is on the 25th of December.", hl:["il"] },
   { it:"Il primo gennaio è festa.", en:"The 1st of January is a holiday.", hl:["primo"] },
   { it:"L'otto marzo è la festa della donna.", en:"The 8th of March is Women's Day.", hl:["l'"] },
   { it:"La pizza Margherita è nata nel 1889.", en:"The Margherita pizza was born in 1889.", hl:["nel"] },
   { it:"Quanti ne abbiamo oggi?", en:"What's the date today?", hl:[] }
  ],
  tip:"*Quanti ne abbiamo oggi?* literally means “How many of them do we have today?”: it's how Italians ask the date."
 },
 "g42.8": {
  lead:"To tell the time, Italians say *sono le* + the hour, because they are counting *le ore* (the hours).",
  points:[
   "*Che ore sono?* = What time is it? Answer: *Sono le tre* (It's three).",
   "One o'clock, noon and midnight are singular: *è l'una*, *è mezzogiorno*, *è mezzanotte*.",
   "Add minutes with *e*: *sono le tre e dieci* (3:10). Quarter past is *e un quarto*, half past *e mezza*.",
   "Take minutes away with *meno*: *sono le quattro meno un quarto* (3:45).",
   "“At” is *alle*: *alle otto*, but *all'una* and *a mezzogiorno*. Timetables use the 24-hour clock: *alle venti* = at 8 pm."
  ],
  examples:[
   { it:"Sono le otto.", en:"It's eight o'clock.", hl:["sono","le"] },
   { it:"È l'una e mezza.", en:"It's half past one.", hl:["è","l'una"] },
   { it:"Sono le sei meno un quarto.", en:"It's a quarter to six.", hl:["meno"] },
   { it:"Ceniamo alle otto.", en:"We have dinner at eight.", hl:["alle"] },
   { it:"Il treno parte alle quindici e venti.", en:"The train leaves at 15:20.", hl:["alle"] },
   { it:"È mezzogiorno: si mangia!", en:"It's noon: time to eat!", hl:["mezzogiorno"] }
  ],
  tip:"*di mattina* (in the morning), *di pomeriggio* (in the afternoon), *di sera* (in the evening): *alle otto di sera*."
 }
};
/* clearer one-line English rules, shown on the Spotlight itself */
var RULE_EN = {
 "g42.1":"The numbers one to ten. Uno changes like “a”: un caffè, una pizza.",
 "g03.1":"Verbs in -are: for one person the ending is -a, for many it is -ano.",
 "g42.2":"Eleven to twenty. 11 to 16 end in -dici; 17 to 19 start with dici-.",
 "g04.1":"Verbs in -ere and -ire: for one person the ending is -e, for many it is -ono.",
 "g02.1":"È means is. Ha means has.",
 "g02.2":"For many: sono means are, hanno means have."
};
STEPS.forEach(function(s){ if(MORE[s.id]) s.more = MORE[s.id]; if(RULE_EN[s.id]) s.ruleEn = RULE_EN[s.id]; });

/* ---------- "Trova l'errore" ----------
   Sentences with one mistake: * stands before the wrong word, then the right word, then the English. A word with _ is two words that belong together.
   The wrong word is another one every time, and it stands in another place in the sentence: so you have to read, not look for one word.
   Only one word can be wrong: there may be no second way to repair the sentence. */
var WRONG = {
 "g01.1":[ ["Due *gatto dormono sul letto.","gatti","Two cats are sleeping on the bed."], ["Compro tre mele e una *banane.","banana","I'm buying three apples and a banana."], ["Nel parco ci sono molti *albero.","alberi","There are many trees in the park."], ["La casa ha quattro *finestra.","finestre","The house has four windows."] ],
 "g41.1":[ ["La nonna mette *il pasta nel piatto.","la","Grandma puts the pasta on the plate."], ["Il gatto guarda la luna e *la pesce.","il","The cat is looking at the moon and the fish."], ["*La treno per Roma è in ritardo.","Il","The train to Rome is late."], ["Il cane e *il bambina giocano nel parco.","la","The dog and the little girl are playing in the park."] ],
 "g41.2":[ ["*Le bambini mangiano il gelato.","I","The children are eating ice cream."], ["Le ragazze aprono *i finestre.","le","The girls are opening the windows."], ["Dove sono *i scarpe di Luca?","le","Where are Luca's shoes?"], ["Il ragazzo compra i pomodori e *i mele.","le","The boy is buying the tomatoes and the apples."] ],
 "g02.1":[ ["Luca *è due gatti.","ha","Luca has two cats."], ["La pizza *ha calda.","è","The pizza is hot."], ["Anna ha un cane e il cane *ha bianco.","è","Anna has a dog, and the dog is white."], ["Il museo è vecchio e *è cento finestre.","ha","The museum is old and has a hundred windows."] ],
 "g02.2":[ ["I bambini *sono fame.","hanno","The children are hungry."], ["Le pizze *hanno pronte.","sono","The pizzas are ready."], ["Gli occhiali *hanno sul tavolo.","sono","The glasses are on the table."], ["Anna e Luca sono simpatici e *sono una casa al mare.","hanno","Anna and Luca are nice and have a house by the sea."] ],
 "g42.1":[ ["Una settimana ha *otto giorni.","sette","A week has seven days."], ["Una mano ha *sei dita.","cinque","A hand has five fingers."], ["Due più due fa *cinque.","quattro","Two plus two is four."], ["Un ragno ha *nove zampe.","otto","A spider has eight legs."] ],
 "g03.1":[ ["I bambini *gioca nel parco.","giocano","The children are playing in the park."], ["Mia sorella *lavorano in banca.","lavora","My sister works in a bank."], ["Anna e Luca *parla italiano.","parlano","Anna and Luca speak Italian."], ["Il treno per Napoli *arrivano alle nove.","arriva","The train to Naples arrives at nine."] ],
 "g42.2":[ ["Dieci più uno fa *dodici.","undici","Ten plus one is eleven."], ["Un anno ha *undici mesi.","dodici","A year has twelve months."], ["Dieci più dieci fa *tredici.","venti","Ten plus ten is twenty."], ["Dieci più cinque fa *sedici.","quindici","Ten plus five is fifteen."] ],
 "g04.1":[ ["I turisti *prende il treno.","prendono","The tourists take the train."], ["La nonna *leggono il giornale.","legge","Grandma reads the newspaper."], ["Alle nove Paolo *aprono la finestra.","apre","At nine Paolo opens the window."], ["Oggi le ragazze *corre nel parco.","corrono","Today the girls are running in the park."] ],
 "g42.5":[ ["Dopo lunedì viene *giovedì.","martedì","After Monday comes Tuesday."], ["Prima di domenica c'è *venerdì.","sabato","Before Sunday there is Saturday."], ["Dopo mercoledì viene *martedì.","giovedì","After Wednesday comes Thursday."], ["Il weekend è sabato e *lunedì.","domenica","The weekend is Saturday and Sunday."] ],
 "g42.3":[ ["Venti più dieci fa *quaranta.","trenta","Twenty plus ten is thirty."], ["Un'ora ha *cinquanta minuti.","sessanta","An hour has sixty minutes."], ["Cinquanta più cinquanta fa *novanta.","cento","Fifty plus fifty is a hundred."], ["Quaranta più trenta fa *ottanta.","settanta","Forty plus thirty is seventy."] ],
 "g42.6":[ ["Natale è a *novembre.","dicembre","Christmas is in December."], ["Dopo marzo viene *maggio.","aprile","After March comes April."], ["Prima di luglio c'è *agosto.","giugno","Before July there is June."], ["L'anno comincia a *febbraio.","gennaio","The year begins in January."] ],
 "g42.4":[ ["Cinquecento più cinquecento fa *cento.","mille","Five hundred plus five hundred is a thousand."], ["Mille più mille fa *tremila.","duemila","A thousand plus a thousand is two thousand."], ["La montagna è alta *tremille metri.","tremila","The mountain is three thousand metres high."], ["Il computer costa *duemille euro.","duemila","The computer costs two thousand euros."] ],
 "g42.7":[ ["Il mio compleanno è *nel tre maggio.","il","My birthday is on the third of May."], ["Il bar è nato *il 1922.","nel","The bar started in 1922."], ["Oggi è il *uno aprile.","primo","Today is the first of April."], ["La festa è *nel dieci giugno.","il","The party is on the tenth of June."] ],
 "g42.8":[ ["*È le tre.","Sono","It's three o'clock."], ["*Sono l'una.","È","It's one o'clock."], ["Che bello, *sono mezzogiorno!","è","How nice, it's noon!"], ["Adesso *è le nove e dieci.","sono","Now it's ten past nine."] ],
 "g08.1":[ ["Nel frigo *c'è tre uova.","ci_sono","There are three eggs in the fridge."], ["*Ci_sono un gatto sul tetto.","C'è","There is a cat on the roof."], ["C'è un *gatti nel giardino.","gatto","There is a cat in the garden."], ["In piazza ci sono due *chiesa.","chiese","There are two churches on the square."] ],
 "g43.1":[ ["Anna *no mangia la carne.","non","Anna doesn't eat meat."], ["Oggi io *no lavoro.","non","Today I'm not working."], ["Un caffè? *Non, grazie!","No","A coffee? No, thanks!"], ["Il museo è grande, ma *no è caro.","non","The museum is big, but it isn't expensive."] ],
 "g05.1":[ ["La macchina di Luca è *rosso.","rossa","Luca's car is red."], ["Oggi il mare è *calda.","caldo","Today the sea is warm."], ["Abbiamo una *piccolo casa al mare.","piccola","We have a small house by the sea."], ["Il vino *bianca è buono.","bianco","The white wine is good."] ],
 "g05.2":[ ["Le scarpe *nuovi sono belle.","nuove","The new shoes are beautiful."], ["I pomodori sono *rosse.","rossi","The tomatoes are red."], ["Le strade di Napoli sono *stretti.","strette","The streets of Naples are narrow."], ["I ragazzi sono *stanche.","stanchi","The boys are tired."] ],
 "g03.2":[ ["Io *abiti a Roma.","abito","I live in Rome."], ["Tu *parlo bene l'italiano!","parli","You speak Italian well!"], ["Io prendo un caffè, e tu che cosa *prendo?","prendi","I'm having a coffee, and what are you having?"], ["Oggi io *lavori a casa.","lavoro","Today I'm working at home."] ],
 "g06.1":[ ["Luca abita *in Roma.","a","Luca lives in Rome."], ["D'estate andiamo *a Spagna.","in","In summer we go to Spain."], ["Anna lavora a Milano, *a Italia.","in","Anna works in Milan, in Italy."], ["Vado in Italia, *in Firenze.","a","I'm going to Italy, to Florence."] ],
 "g43.2":[ ["*Chi sono i bicchieri?","Dove","Where are the glasses?"], ["E tu, *chi vai domani?","dove","And you, where are you going tomorrow?"], ["*Dove vuole un gelato? Io!","Chi","Who wants an ice cream? I do!"], ["Luca, *dove è quel ragazzo? Mio fratello!","chi","Luca, who is that boy? My brother!"] ]
};
STEPS.forEach(function(s){ s.wrong = (WRONG[s.id] || []).map(function(w){
  var toks = w[0].split(" "), k = toks.findIndex(function(x){ return x[0]==="*"; }), end = (toks[k].match(/[.,!?]+$/) || [""])[0], sp = function(x){ return x.replace(/_/g," "); };
  toks[k] = toks[k].slice(1); return { toks:toks.map(sp), ok:k, fix:sp(toks.map(function(x, n){ return n===k ? w[1] + end : x; }).join(" ")), en:w[2] }; }); });

STEPS.sort(function(a,b){ return PATH.indexOf(a.id) - PATH.indexOf(b.id); });

var BY = {}; STEPS.forEach(function(s){ BY[s.id] = s; });
var KEY = "lingualecta:gpath";
var SHARE = 0.7;   /* about 7 in 10 lessons get grammar: 65–75% (user, 20 Dec) */

function load(){ try{ var g = JSON.parse(localStorage.getItem(KEY) || "{}"); return g && typeof g === "object" ? g : {}; }catch(e){ return {}; } }
function save(g){ try{ localStorage.setItem(KEY, JSON.stringify(g)); }catch(e){} }
function st(){ var g = load(); g.seq = g.seq || 0; if(g.score) Object.keys(g.score).forEach(function(k){ if(g.score[k] > 100) g.score[k] = 100; }); g.done = g.done || {}; g.assign = g.assign || {}; g.score = g.score || {}; return g; }
function shuffle(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

/* which step and kind the next slot gets: new → repeat → older, and a pending (unfinished) one comes back first */
function pick(g){
  if(g.pending && BY[g.pending.step]) return { step:g.pending.step, kind:g.pending.kind };
  var pos = g.seq % 3, next = STEPS.filter(function(s){ return !g.done[s.id]; })[0], doneIds = STEPS.filter(function(s){ return g.done[s.id]; }).map(function(s){ return s.id; });
  if(pos === 1 && g.lastNew && BY[g.lastNew]) return { step:g.lastNew, kind:"repeat" };
  if(pos === 2 && doneIds.length){
    var older = doneIds.filter(function(id){ return id !== g.lastNew; });
    if(!older.length) older = doneIds;
    /* weakest first; with equal scores, the one that came back longest ago */
    var used = g.olderAt || {};
    older.sort(function(a,b){ return ((g.score[a]||0) - (g.score[b]||0)) || ((used[a]==null?-1:used[a]) - (used[b]==null?-1:used[b])); });
    return { step:older[0], kind:"older" };
  }
  if(next) return { step:next.id, kind:"new" };
  return doneIds.length ? { step:doneIds[0], kind:"older" } : { step:STEPS[0].id, kind:"new" };
}

/* sentences from this lesson's story that use the step's words: "Il mammut ___ grande." */
function storyRows(step, paras){
  for(var gi=0; gi<step.groups.length; gi++){
    var grp = step.groups[gi], rows = [];
    for(var p=0; p<paras.length && rows.length<2; p++){
      var it = paras[p].it, en = paras[p].en;
      if(!it || it.length > 140) continue;
      var re = new RegExp("(^|[\\s«(])(" + grp.join("|") + ")(?=[\\s,.!?:;»)])", "i"), m = re.exec(it);
      if(!m) continue;
      var at = m.index + m[1].length, w = m[2];
      var a = it.slice(0, at).trim(), b = it.slice(at + w.length).trim(), ok = w;
      if(at === 0){ ok = w.toLowerCase(); }
      if(grp.indexOf(ok) < 0) continue;
      rows.push({ a:a, b:b, ok:ok, en:en, story:true });
    }
    if(rows.length >= 2) return { choices:grp.slice(), rows:rows };
  }
  return null;
}

/* turn a slot into a real question step for this learner */
function fill(slot, ctx){
  var g = st(), key = ctx.lesson + ":" + ctx.index, as = g.assign[key];
  /* keep this slot's step while it is in progress (or finished, for this run of the lesson); an old unfinished one that is no longer pending gets a fresh pick */
  var stale = as && !as.done && !(g.pending && g.pending.step === as.step && g.pending.kind === as.kind);
  if(!as || stale){
    g.lessons = (g.lessons || 0) + 1;
    if(!g.pending && (g.filled || 0) >= Math.round(SHARE * g.lessons)){ g.assign[key] = { skip:true, done:true }; save(g); return null; }
    g.filled = (g.filled || 0) + 1;
    as = pick(g); as.done = false; g.assign[key] = as; g.pending = { step:as.step, kind:as.kind }; save(g);
  }
  if(as.skip) return null;
  var s = BY[as.step] || STEPS[0];
  /* a course can give a step its own examples (pairs, rows, order, chat) in its own words, e.g. the pasta course: slot.own["g01.1"] */
  if(slot.own && slot.own[s.id]) s = Object.assign({}, s, slot.own[s.id]);
  var out = { type:"quiz", cta:slot.cta || "Continua", slot:{ key:key, step:s.id, g:s.g, kind:as.kind },
    note:{ id:s.id, title:s.title, rule:s.rule, ruleEn:s.ruleEn, hl:s.hl, pairs:s.pairs, name:s.name, more:s.more } };
  if(as.kind === "new"){
    var sr = storyRows(s, ctx.paras || []);
    out.q = "grammar"; out.pre = "note"; out.title = "Quale va bene?"; out.titleEn = "Which one fits?";
    out.choices = sr ? sr.choices : s.choices.slice(); out.rows = sr ? sr.rows : s.rows.map(function(r){ return Object.assign({}, r); });
  } else if(as.kind === "repeat"){
    var o = s.order, tiles = o.words.concat([o.trap]), target = o.words.map(function(_,k){ return k; });
    out.q = "ordina"; out.pre = "fold"; out.head = o.head; out.tiles = tiles; out.target = target;
    out.shuffled = shuffle(tiles.map(function(_,k){ return k; })); out.say = o.words.join(" "); out.hlw = o.hlw; out.noteEn = o.head;
  } else {
    out.q = "chat"; out.pre = "fold"; out.turns = s.chat;
    out.end = { it:"Perfetto! Te lo ricordi bene.", en:"Well done! You remember it well." };
  }
  return out;
}

/* every question under the slot is answered: the step is done (right or wrong), the cycle moves on */
function complete(slot, right, total){
  var g = st(), as = g.assign[slot.key];
  if(as && as.done) return;
  if(as) as.done = true;
  g.pending = null; g.seq = (g.seq || 0) + 1;
  if(slot.kind === "new"){ g.done[slot.step] = true; g.lastNew = slot.step; }
  if(slot.kind === "older"){ g.olderAt = g.olderAt || {}; g.olderAt[slot.step] = g.seq; }
  g.times = g.times || {}; g.times[slot.step] = (g.times[slot.step] || 0) + 1;
  var pct = total ? right / total : 1;
  g.score[slot.step] = Math.round((g.score[slot.step] == null ? 100*pct : g.score[slot.step]*0.5 + 100*pct*0.5));   /* 0–100, recent answers count more */
  save(g);
  /* the app's grammar memory: one answer per question, so the app's mastery score and practice pick it up */
  try{
    var d = JSON.parse(localStorage.getItem("linguaviva:v1") || "{}"); d.grammar = d.grammar || {};
    var r = d.grammar[slot.g] || { stepId:slot.g, status:"learning", bestScore:0, answers:[] };
    for(var k=0;k<total;k++) r.answers.push({ ok:k < right });
    r.answers = r.answers.slice(-20); r.bestScore = Math.max(r.bestScore || 0, Math.round(100*pct)); r.status = r.status || "learning";
    d.grammar[slot.g] = r; localStorage.setItem("linguaviva:v1", JSON.stringify(d));
  }catch(e){}
}

/* practice in the app (Grammar page, review): one answer moves the step's score a little and counts as practice */
function practice(stepId, ok){
  var g = st(); if(!BY[stepId]) return;
  var old = g.score[stepId] == null ? (ok ? 100 : 0) : g.score[stepId];
  g.score[stepId] = Math.round(old * 0.75 + (ok ? 100 : 0) * 0.25);
  g.times = g.times || {}; g.times[stepId] = (g.times[stepId] || 0) + 1;
  save(g);
  try{
    var d = JSON.parse(localStorage.getItem("linguaviva:v1") || "{}"); d.grammar = d.grammar || {};
    var sg = BY[stepId].g, r = d.grammar[sg] || { stepId:sg, status:"learning", bestScore:0, answers:[] };
    r.answers.push({ ok:!!ok }); r.answers = r.answers.slice(-20); d.grammar[sg] = r;
    localStorage.setItem("linguaviva:v1", JSON.stringify(d));
  }catch(e){}
}
/* for the app's Grammar page: every step with its state */
function overview(){
  var g = st(), pend = g.pending && g.pending.step;
  return STEPS.map(function(s, n){
    var met = !!g.done[s.id], sc = g.score[s.id] == null ? null : g.score[s.id], times = (g.times && g.times[s.id]) || 0;
    return { step:s, n:n + 1, met:met, started:!met && pend === s.id, score:sc, learned:met && sc != null && sc >= 80 && times >= 3 };
  });
}
/* doing a lesson again: its finished slots get a new step next time */
function forget(lesson){ var g = st(); Object.keys(g.assign).forEach(function(k){ if(k.indexOf(lesson + ":") === 0 && g.assign[k].done) delete g.assign[k]; }); save(g); }

window.LLGrammar = { PATH:PATH, STEPS:STEPS, fill:fill, complete:complete, forget:forget, state:st, practice:practice, overview:overview };
})();
