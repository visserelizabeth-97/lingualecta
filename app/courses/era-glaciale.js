/* The lessons of the old course "The Ice Age". Loaded when one of them is opened. */
LLAPP.course("era-glaciale",{
 "ghiaccio":{
  "journey":{
   "id":"era-glaciale/ghiaccio@A2",
   "lessonKey":"era-glaciale/ghiaccio",
   "level":"A2",
   "minutes":20,
   "title":"Il mondo sotto il ghiaccio",
   "titleEn":"A World Under Ice",
   "plainKickers":true,
   "labels":{
    "hook":"Il mondo sotto il ghiaccio",
    "practice1":"Pattern",
    "practice2":"Ripasso: il ghiaccio"
   },
   "hook":{
    "imageId":"ig-ice",
    "question":"Secondo te, ventimila anni fa si poteva andare a piedi da Venezia alla Croazia?",
    "en":"Do you think you could walk from Venice to Croatia twenty thousand years ago?",
    "prediction":{
     "options":[{"it":"Sì, a piedi","en":"Yes, on foot"},{"it":"No, c'era il mare","en":"No, there was sea"},{"it":"Solo sul ghiaccio","en":"Only on the ice"}],
     "answer":"Yes: the sea was about 120 metres lower and the northern Adriatic was a plain."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo indietro di ventimila anni. Prendi una sciarpa.",
     "en":"Hi! Today we're going back twenty thousand years. Grab a scarf."
    },
    "warmup":[
     {"it":"il ghiaccio","en":"ice"},
     {"it":"la neve","en":"snow"},
     {"it":"il freddo","en":"cold"},
     {"it":"il mare","en":"sea"},
     {"it":"la pianura","en":"plain"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The ice left a pattern behind. Let's dig it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: picture your town twenty thousand years ago."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: air older than anything you've ever breathed."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il freddo",
     "title":"Tre chilometri di ghiaccio",
     "titleEn":"Three Kilometres of Ice",
     "blocks":[{"type":"image","imageId":"ig-ice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Immagina di fare un salto indietro nel tempo di ventimila anni, nel momento più freddo dell'ultima era glaciale.","en":"Imagine jumping twenty thousand years back in time, to the coldest moment of the last ice age."},{"id":"a2","it":"Sopra il Canada, la Scandinavia e gran parte della Gran Bretagna c'era una calotta di ghiaccio enorme.","en":"Over Canada, Scandinavia and most of Britain there was a huge ice sheet."},{"id":"a3","it":"In certi punti era spessa più di tre chilometri: sotto, intere montagne sparivano.","en":"In places it was more than three kilometres thick: whole mountains disappeared underneath."}]},{"type":"stack","id":"ig1a2-stack","prompt":"Quanto era spesso il ghiaccio? Tocca e metti una torre Eiffel sopra l'altra.","en":"How thick was the ice? Tap to stack one Eiffel Tower on top of another.","unit":330,"count":10,"pic":"🗼","say":["una torre","due torri","tre torri","quattro torri","cinque torri","sei torri","sette torri","otto torri","nove torri","dieci torri"],"line":3000,"done":{"it":"Dieci torri Eiffel: più di tre chilometri di ghiaccio.","en":"Ten Eiffel Towers: more than three kilometres of ice."}},{"type":"p","sentences":[{"id":"a4","it":"Nel resto del mondo faceva più freddo di oggi, ma forse meno di quanto pensi: in media circa sei gradi in meno.","en":"In the rest of the world it was colder than today, but maybe less than you think: on average about six degrees less."},{"id":"a5","it":"Sembra poco, eppure sei gradi bastavano per cambiare tutto.","en":"It sounds like very little, yet six degrees were enough to change everything."}]},{"type":"p","sentences":[{"id":"a6","it":"Più a sud, dove finiva il ghiaccio, non c'erano grandi boschi ma la steppa: chilometri di erba bassa, vento e pochi alberi.","en":"Further south, where the ice ended, there were no big forests but the steppe: kilometres of short grass, wind and few trees."},{"id":"a7","it":"D'estate l'erba cresceva in fretta e sulla steppa pascolavano cavalli, bisonti, renne e mammut.","en":"In summer the grass grew fast and horses, bison, reindeer and mammoths grazed on the steppe."},{"id":"a8","it":"Era un paesaggio aperto, dove lo sguardo arrivava lontano per chilometri.","en":"It was an open landscape, where you could see for kilometres."},{"id":"a9","it":"D'inverno la neve copriva tutto e la temperatura scendeva molto sotto lo zero.","en":"In winter snow covered everything and the temperature fell far below zero."},{"id":"a10","it":"Il vento era forte e secco, e portava una polvere sottilissima.","en":"The wind was strong and dry, and it carried a very fine dust."}]},{"type":"p","sentences":[{"id":"a11","it":"Anche le Alpi erano diverse.","en":"The Alps were different too."},{"id":"a12","it":"I ghiacciai scendevano lungo le valli fino alla pianura: dove oggi c'è il lago di Garda, c'era una lingua di ghiaccio lunga decine di chilometri.","en":"Glaciers came down the valleys all the way to the plain: where Lake Garda is today, there was a tongue of ice dozens of kilometres long."},{"id":"a13","it":"Tutto quel ghiaccio, però, doveva venire da qualche parte.","en":"All that ice, though, had to come from somewhere."}]},{"type":"useful","id":"ig1a2-u-freddo","it":"Fa un freddo cane!","en":"It's freezing!","when":"When you step outside on a January morning.","note":"Literally «a dog's cold». Italians say it with a shiver."},{"type":"fox","line":{"expression":"wink","text":"Six degrees doesn't sound like much. Ask the three kilometres of ice."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il mare",
     "title":"Il mare si ritira",
     "titleEn":"The Sea Draws Back",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Tutto quel ghiaccio veniva dal mare.","en":"All that ice came from the sea."},{"id":"b2","it":"L'acqua evaporava dagli oceani, cadeva come neve sui continenti e lì restava, anno dopo anno, senza sciogliersi.","en":"Water evaporated from the oceans, fell as snow on the continents and stayed there, year after year, without melting."},{"id":"b3","it":"Così il livello del mare è sceso di circa centoventi metri.","en":"So the sea level dropped by about a hundred and twenty metres."}]},{"type":"p","sentences":[{"id":"b4","it":"Le coste si sono spostate e sono apparse terre nuove.","en":"Coastlines shifted and new lands appeared."},{"id":"b5","it":"La Gran Bretagna non era un'isola: dalla Francia ci si arrivava a piedi.","en":"Britain wasn't an island: you could walk there from France."},{"id":"b6","it":"Tra la Siberia e l'Alaska c'era un ponte di terra largo centinaia di chilometri, e da lì, più tardi, i primi esseri umani sono arrivati in America.","en":"Between Siberia and Alaska there was a land bridge hundreds of kilometres wide, and from there, later on, the first humans reached America."}]},{"type":"p","sentences":[{"id":"b7","it":"E l'Italia?","en":"And Italy?"},{"id":"b8","it":"Il nord dell'Adriatico è poco profondo, e quando il mare si è abbassato è diventato una grande pianura, attraversata dal Po.","en":"The northern Adriatic is shallow, and when the sea dropped it became a large plain, crossed by the Po."},{"id":"b9","it":"Il Po era molto più lungo di oggi e arrivava al mare molto più a sud.","en":"The Po was much longer than today and reached the sea much further south."},{"id":"b10","it":"Da Venezia si poteva camminare fino alla Croazia, tra erba, fiumi e paludi.","en":"From Venice you could walk all the way to Croatia, through grass, rivers and marshes."},{"id":"b11","it":"Era una terra ricca di acqua e di erba.","en":"It was a land rich in water and grass."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: Venice to Croatia, on foot. Bring boots. It's marshy."}},{"type":"sealevel","id":"ig1a2-sea","prompt":"Abbassa il mare e guarda che cosa succede.","en":"Lower the sea and watch what happens.","button":{"it":"Abbassa il mare","en":"Lower the sea"},"steps":[{"it":"Meno quaranta metri.","en":"Minus forty metres."},{"it":"Meno ottanta metri.","en":"Minus eighty metres."},{"it":"Meno centoventi metri.","en":"Minus a hundred and twenty metres."}],"reverse":false,"done":{"it":"Meno centoventi metri: da Venezia alla Croazia si va a piedi.","en":"Minus a hundred and twenty metres: you can walk from Venice to Croatia."}},{"type":"p","sentences":[{"id":"b12","it":"Su quella pianura vivevano cervi, cavalli e bisonti, e c'erano cacciatori che li seguivano.","en":"Deer, horses and bison lived on that plain, and there were hunters who followed them."},{"id":"b13","it":"Oggi quella terra è in fondo al mare.","en":"Today that land is at the bottom of the sea."},{"id":"b14","it":"Nel mare del Nord, tra l'Inghilterra e l'Olanda, i pescherecci tirano ancora su con le reti ossa di mammut.","en":"In the North Sea, between England and the Netherlands, fishing boats still haul up mammoth bones in their nets."},{"id":"b15","it":"Ma come facciamo a sapere quanto faceva freddo, ventimila anni fa?","en":"But how do we know how cold it was, twenty thousand years ago?"}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il ghiaccio ricorda",
     "title":"Un libro di ghiaccio",
     "titleEn":"A Book Made of Ice",
     "blocks":[{"type":"image","imageId":"ig-core","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Una parte della risposta è proprio dentro il ghiaccio.","en":"Part of the answer is right inside the ice."},{"id":"c2","it":"In Antartide gli scienziati scavano pozzi profondi alcuni chilometri e tirano fuori lunghi cilindri di ghiaccio: si chiamano carote.","en":"In Antarctica scientists drill holes several kilometres deep and pull out long cylinders of ice: they're called cores (in Italian, «carrots»)."},{"id":"c3","it":"Ogni anno la neve forma un nuovo strato, come la pagina di un libro: più si scende, più si torna indietro nel tempo.","en":"Every year the snow forms a new layer, like the page of a book: the deeper you go, the further back in time you travel."},{"id":"c4","it":"In profondità gli strati sono così schiacciati che in un metro di ghiaccio ci possono essere migliaia di anni.","en":"Deep down the layers are so squashed that a single metre of ice can hold thousands of years."}]},{"type":"fox","line":{"expression":"curious","text":"Carota. Yes, like the vegetable. Don't put it in a salad."}},{"type":"p","sentences":[{"id":"c5","it":"Dentro il ghiaccio ci sono anche bollicine d'aria, chiuse lì da migliaia di anni.","en":"Inside the ice there are also tiny air bubbles, sealed in for thousands of years."},{"id":"c6","it":"Studiandole, gli scienziati capiscono com'era l'aria del passato e quanto faceva freddo.","en":"By studying them, scientists work out what the air of the past was like and how cold it was."},{"id":"c7","it":"Le carote più profonde contengono ghiaccio di più di un milione di anni fa.","en":"The deepest cores contain ice from more than a million years ago."}]},{"type":"icecore","id":"ig1a2-core","prompt":"Leggi la carota: tocca gli strati, dall'alto in basso.","en":"Read the core: tap the layers, from the top down.","layers":[{"when":"Oggi","it":"Oggi fa abbastanza caldo.","en":"Today it's fairly warm.","cold":false},{"when":"Diecimila anni fa","it":"Diecimila anni fa il ghiaccio si scioglieva.","en":"Ten thousand years ago the ice was melting.","cold":false},{"when":"Ventimila anni fa","it":"Ventimila anni fa faceva freddissimo.","en":"Twenty thousand years ago it was freezing cold.","cold":true},{"when":"Centotrentamila anni fa","it":"Centotrentamila anni fa faceva caldo, come oggi.","en":"A hundred and thirty thousand years ago it was warm, like today.","cold":false}],"done":{"it":"Freddo, caldo, freddo: il ghiaccio ricorda tutto.","en":"Cold, warm, cold: the ice remembers everything."}},{"type":"p","sentences":[{"id":"c8","it":"E che cosa racconta questo libro?","en":"And what does this book tell us?"},{"id":"c9","it":"Che le ere glaciali vanno e vengono: circa centomila anni di freddo, poi un periodo caldo molto più breve.","en":"That ice ages come and go: about a hundred thousand years of cold, then a much shorter warm period."},{"id":"c10","it":"Il ritmo dipende dal viaggio della Terra intorno al Sole, che cambia lentamente nel corso dei millenni.","en":"The rhythm depends on the Earth's journey around the Sun, which changes slowly over thousands of years."}]},{"type":"p","sentences":[{"id":"c11","it":"L'ultima fase fredda è finita circa dodicimila anni fa.","en":"The last cold phase ended about twelve thousand years ago."},{"id":"c12","it":"Eppure, per gli scienziati, l'era glaciale non è finita del tutto: ai poli c'è ancora tanto ghiaccio, e noi viviamo in una pausa calda tra due fasi fredde.","en":"And yet, for scientists, the ice age isn't completely over: there's still lots of ice at the poles, and we're living in a warm break between two cold phases."},{"id":"c13","it":"E nel freddo di ventimila anni fa, sulla steppa, camminava un gigante con il cappotto.","en":"And in the cold of twenty thousand years ago, on the steppe, walked a giant wearing a coat."}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"fa un freddo cane",
     "en":"it's freezing"
    },
    {
     "it":"a piedi",
     "en":"on foot"
    },
    {
     "it":"in fondo al mare",
     "en":"at the bottom of the sea"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g14",
    "title":"Era, c'erano, faceva: l'imperfetto",
    "titleEn":"Was, there were, it was: the imperfetto",
    "slides":[
     {"tab":"1","title":"How things used to be","sub":"c'era il ghiaccio, faceva freddo, l'erba cresceva","columns":[{"head":"-are → -ava","accent":true,"rows":[{"left":"pascolare","it":"pascol{ava}"},{"left":"diventare","it":"divent{ava}"}]},{"head":"-ere → -eva","rows":[{"left":"crescere","it":"cresc{eva}"},{"left":"scendere","it":"scend{eva}"}]},{"head":"essere","rows":[{"left":"lui / lei","it":"{era}"},{"left":"c'è → ","it":"{c'era}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig1a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig1a2-pic",
     "kind":"pickimg",
     "tags":["vocab:ghiaccio","vocab:neve"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il ghiaccio","en":"the ice","options":[{"pic":"🧊","ok":true,"label":"ice"},{"pic":"🍞","label":"bread"},{"pic":"🎈","label":"balloon"},{"pic":"🚗","label":"car"}]},{"it":"la neve","en":"the snow","options":[{"pic":"❄️","ok":true,"label":"snow"},{"pic":"☀️","label":"sun"},{"pic":"🍋","label":"lemon"},{"pic":"📚","label":"books"}]},{"it":"il mare","en":"the sea","options":[{"pic":"🌊","ok":true,"label":"sea"},{"pic":"🏔️","label":"mountain"},{"pic":"🔑","label":"key"},{"pic":"🧦","label":"sock"}]},{"it":"l'erba","en":"the grass","options":[{"pic":"🌱","ok":true,"label":"grass"},{"pic":"🐟","label":"fish"},{"pic":"🕯️","label":"candle"},{"pic":"🎸","label":"guitar"}]}]
    },
    {
     "id":"ig1a2-lines",
     "kind":"lines",
     "tags":["vocab:ghiacciaio","vocab:pianura"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il ghiacciaio","en":"glacier"},{"it":"la steppa","en":"steppe"},{"it":"la pianura","en":"plain"},{"it":"lo strato","en":"layer"},{"it":"il livello del mare","en":"sea level"}]
    },
    {
     "id":"ig1a2-odd",
     "kind":"odd",
     "tags":["vocab:neve","vocab:ghiaccio"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non c'entra con il freddo?",
     "en":"Which word has nothing to do with the cold?",
     "odd":3,
     "items":[{"it":"la neve","en":"snow","pic":"❄️"},{"it":"il ghiaccio","en":"ice","pic":"🧊"},{"it":"il ghiacciaio","en":"glacier","pic":"🏔️"},{"it":"la spiaggia","en":"beach","pic":"🏖️"}],
     "why":{"it":"La spiaggia è per l'estate, non per l'era glaciale.","en":"The beach is for summer, not for the ice age."}
    },
    {
     "id":"ig1a2-num",
     "kind":"listenq",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Ventimila anni fa il ghiaccio era spesso più di tre chilometri.","Faceva circa sei gradi in meno.","Il mare era centoventi metri più basso."],
     "questions":[{"q":{"it":"Quanto era spesso il ghiaccio?","en":"How thick was the ice?"},"opts":[{"it":"più di tre chilometri","en":"more than three kilometres","ok":true},{"it":"trecento metri","en":"three hundred metres"},{"it":"sei chilometri","en":"six kilometres"}]},{"q":{"it":"Quanti gradi in meno?","en":"How many degrees less?"},"opts":[{"it":"sei","en":"six","ok":true},{"it":"sedici","en":"sixteen"},{"it":"venti","en":"twenty"}]},{"q":{"it":"Quanto era più basso il mare?","en":"How much lower was the sea?"},"opts":[{"it":"centoventi metri","en":"120 metres","ok":true},{"it":"dodici metri","en":"12 metres"},{"it":"mille metri","en":"1,000 metres"}]}]
    },
    {
     "id":"ig1a2-tr",
     "kind":"transform",
     "tags":["grammar:g14"],
     "hint":"The imperfetto describes how things were: -ava, -eva, -iva; essere → era.",
     "explain":"era, c'erano, cresceva: the imperfetto.",
     "prompt":"Da oggi a ventimila anni fa: scegli l'imperfetto.",
     "en":"From today to twenty thousand years ago: choose the imperfetto.",
     "items":[{"from":{"it":"Oggi il mare è alto.","en":"Today the sea is high."},"before":"Ventimila anni fa il mare ","after":" basso.","options":["era","è","erano"],"answer":"era","en":"Twenty thousand years ago the sea was low."},{"from":{"it":"Oggi ci sono tanti boschi.","en":"Today there are lots of forests."},"before":"Ventimila anni fa ","after":" pochi alberi.","options":["c'erano","c'era","ci sono"],"answer":"c'erano","en":"Twenty thousand years ago there were few trees."},{"from":{"it":"Oggi l'erba cresce piano.","en":"Today the grass grows slowly."},"before":"D'estate l'erba ","after":" in fretta.","options":["cresceva","crescevano","cresce"],"answer":"cresceva","en":"In summer the grass grew fast."}]
    },
    {
     "id":"ig1a2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Ventimila anni fa il mare era più ___. Il nord dell'Adriatico era una grande ___. Da Venezia si andava a ___ fino alla Croazia.",
     "answers":[["basso"],["pianura"],["piedi"]],
     "extra":["caldo","isola"],
     "done":{"it":"Esatto: una passeggiata di ventimila anni fa.","en":"Exactly: a walk from twenty thousand years ago."}
    },
    {
     "id":"ig1a2-translate",
     "kind":"vocab",
     "tags":["vocab:ghiaccio","vocab:neve"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🧊","en":"the ice","answer":"il ghiaccio","alt":["ghiaccio"]},{"pic":"❄️","en":"the snow","answer":"la neve","alt":["neve"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Com'era il posto dove vivi, ventimila anni fa?",
    "en":"What was the place where you live like, twenty thousand years ago?",
    "hints":["Imagine your town during the ice age: what was there, what was the weather like, which animals walked by? Use the imperfetto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il paesaggio","it":"la steppa","en":"the steppe"},
     {"group":"Il paesaggio","it":"il ghiaccio","en":"the ice"},
     {"group":"Il paesaggio","it":"la pianura","en":"the plain"},
     {"group":"Gli animali","it":"i mammut","en":"mammoths"},
     {"group":"Gli animali","it":"le renne","en":"reindeer"},
     {"group":"Com'era","it":"c'era","en":"there was"},
     {"group":"Com'era","it":"faceva freddo","en":"it was cold"}
    ],
    "frames":[
     {"it":"Ventimila anni fa, dove abito io, ___.","en":"Twenty thousand years ago, where I live, …","options":[["c'era il ghiaccio","c'era la steppa","c'era il mare"]]},
     {"it":"D'inverno ___.","en":"In winter …","options":[["faceva freddissimo","nevicava sempre","tirava un vento forte"]]},
     {"it":"Sulla steppa ___.","en":"On the steppe …","options":[["pascolavano i mammut","correvano i cavalli","c'erano pochi alberi"]]}
    ],
    "starter":"Ventimila anni fa, dove abito io…",
    "minWords":12,
    "lessonWords":["era","c'era","freddo","ghiaccio","steppa","mare"],
    "example":"Ventimila anni fa, dove abito io, c'era la steppa. D'inverno faceva freddissimo e il mare era molto lontano. Sulla steppa pascolavano i mammut.",
    "speaking":{
     "it":"Racconta a voce il tuo paesaggio dell'era glaciale.",
     "en":"Describe your ice age landscape out loud."
    },
    "blocks":[
     {"type":"words","id":"ig1a2-words"},
     {"type":"exercise","ex":{"id":"ig1a2-y-build","kind":"build","tags":["grammar:g14"],"hint":"Ventimila anni fa…","explain":"","en":"Twenty thousand years ago it was very cold.","tiles":["Ventimila","anni","fa","faceva","molto","freddo"],"extra":["fa freddo"]}}
    ]
   },
   "funFact":{
    "title":"Aria antica",
    "titleEn":"Ancient air",
    "fact":"Nelle bollicine del ghiaccio antartico c'è aria di centinaia di migliaia di anni fa.",
    "factEn":"The tiny bubbles in Antarctic ice hold air from hundreds of thousands of years ago.",
    "sourceIds":["beyond-epica"],
    "tags":["era-glaciale"],
    "imageId":"ig-core"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Antartide e alto Adriatico",
    "era":"20.000 anni fa"
   },
   "images":[
    {
     "id":"ig-ice",
     "src":"images/ig-ice-aa5035.avif",
     "title":"Oceans Melting Greenland (35028286141).jpg",
     "creator":"NASA / Oceans Melting Greenland",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Oceans_Melting_Greenland_(35028286141).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"The tall blue-white front of a glacier in Greenland rising above flat sea ice",
     "caption":"A glacier front in Greenland.",
     "ratio":1.5005
    },
    {
     "id":"ig-core",
     "src":"images/ig-core-64f151.avif",
     "title":"The EastGRIP ice core in core buffer.jpg",
     "creator":"Helle Astrid Kjær",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:The_EastGRIP_ice_core_in_core_buffer.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"Sections of an ice core from Greenland, stored in trays",
     "caption":"An ice core from Greenland.",
     "ratio":1.5
    }
   ],
   "sources":[
    {
     "id":"tierney-2020",
     "label":"University of Arizona, «How cold was the ice age? Researchers now know» (2020)",
     "url":"https://news.arizona.edu/story/how-cold-was-ice-age-researchers-now-know",
     "note":"Last Glacial Maximum about 20,000 years ago; global average about 6 °C colder than today."
    },
    {
     "id":"adriatic-lgm",
     "label":"Peresani et al., «Hunter-gatherers across the Great Adriatic-Po region during the LGM», Quaternary International (2021)",
     "url":"https://doi.org/10.1016/j.quaint.2020.10.007",
     "note":"Sea level about −120 m; the northern Adriatic became the Great Adriatic-Po plain; Alpine glaciers reached the plain; hunters of bison and horses."
    },
    {
     "id":"garda-lgm",
     "label":"Monegato et al., «The Alpine LGM in the boreal ice-sheets game», Scientific Reports (2017)",
     "url":"https://doi.org/10.1038/s41598-017-02148-7",
     "note":"The Garda glacier and its morainic amphitheatre during the LGM."
    },
    {
     "id":"beyond-epica",
     "label":"Beyond EPICA – Oldest Ice (2025)",
     "url":"https://www.beyondepica.eu/",
     "note":"2,800 m core at Little Dome C reaching ice older than 1.2 million years; EPICA Dome C core about 3,200 m reached 800,000 years."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  },
  "journeyA1":{
   "id":"era-glaciale/ghiaccio@A1",
   "lessonKey":"era-glaciale/ghiaccio",
   "level":"A1",
   "minutes":15,
   "title":"Il mondo sotto il ghiaccio",
   "titleEn":"A World Under Ice",
   "plainKickers":true,
   "labels":{
    "hook":"Il mondo sotto il ghiaccio",
    "practice1":"Pattern",
    "practice2":"Ripasso: il ghiaccio"
   },
   "hook":{
    "imageId":"ig-ice",
    "question":"Ventimila anni fa, tra Venezia e la Croazia c'è il mare?",
    "en":"Twenty thousand years ago, is there sea between Venice and Croatia?",
    "prediction":{
     "options":[{"it":"Sì, c'è il mare","en":"Yes, there's sea"},{"it":"No, c'è una pianura","en":"No, there's a plain"},{"it":"C'è solo ghiaccio","en":"There's only ice"}],
     "answer":"No: there's a big plain. The sea is about 120 metres lower."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo indietro di ventimila anni. Prendi una sciarpa.",
     "en":"Hi! Today we're going back twenty thousand years. Grab a scarf."
    },
    "warmup":[
     {"it":"il ghiaccio","en":"ice"},
     {"it":"la neve","en":"snow"},
     {"it":"il freddo","en":"cold"},
     {"it":"il mare","en":"sea"},
     {"it":"la pianura","en":"plain"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The ice left a pattern behind. Let's dig it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: picture your town twenty thousand years ago."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: air older than anything you've ever breathed."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il freddo",
     "title":"Tanto ghiaccio",
     "titleEn":"Lots of Ice",
     "blocks":[{"type":"image","imageId":"ig-ice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Siamo ventimila anni fa.","en":"We're twenty thousand years ago."},{"id":"a2","it":"Fa molto freddo: è l'era glaciale.","en":"It's very cold: it's the ice age."},{"id":"a3","it":"Nel nord dell'Europa c'è tanto ghiaccio.","en":"In the north of Europe there's lots of ice."},{"id":"a4","it":"Il ghiaccio copre la Scandinavia, una grande parte della Gran Bretagna e il Canada.","en":"The ice covers Scandinavia, a large part of Britain and Canada."},{"id":"a5","it":"In alcuni posti il ghiaccio è alto più di tre chilometri!","en":"In some places the ice is more than three kilometres high!"}]},{"type":"stack","id":"ig1a1-stack","prompt":"Quanto è alto il ghiaccio? Tocca e metti una torre Eiffel sopra l'altra.","en":"How high is the ice? Tap to stack one Eiffel Tower on top of another.","unit":330,"count":10,"pic":"🗼","say":["una torre","due torri","tre torri","quattro torri","cinque torri","sei torri","sette torri","otto torri","nove torri","dieci torri"],"line":3000,"done":{"it":"Dieci torri Eiffel: più di tre chilometri di ghiaccio!","en":"Ten Eiffel Towers: more than three kilometres of ice!"}},{"type":"p","sentences":[{"id":"a6","it":"Le montagne sono sotto il ghiaccio.","en":"The mountains are under the ice."},{"id":"a7","it":"Nel resto del mondo fa più freddo di oggi: in media sei gradi in meno.","en":"In the rest of the world it's colder than today: on average six degrees less."},{"id":"a8","it":"Sei gradi non sono tanti, ma cambiano tutto.","en":"Six degrees isn't much, but it changes everything."}]},{"type":"p","sentences":[{"id":"a9","it":"A sud del ghiaccio c'è la steppa.","en":"South of the ice there's the steppe."},{"id":"a10","it":"Nella steppa ci sono tanta erba, tanto vento e pochi alberi.","en":"On the steppe there's lots of grass, lots of wind and few trees."},{"id":"a11","it":"Ci sono anche tanti animali: cavalli, bisonti, renne e mammut.","en":"There are lots of animals too: horses, bison, reindeer and mammoths."},{"id":"a12","it":"D'inverno c'è la neve e fa freddissimo.","en":"In winter there's snow and it's freezing."}]},{"type":"p","sentences":[{"id":"a13","it":"Anche nelle Alpi c'è tanto ghiaccio.","en":"There's lots of ice in the Alps too."},{"id":"a14","it":"Il ghiaccio scende dalle montagne fino alla pianura.","en":"The ice comes down from the mountains to the plain."},{"id":"a15","it":"Dove oggi c'è il lago di Garda, c'è un grande ghiacciaio.","en":"Where Lake Garda is today, there's a big glacier."}]},{"type":"useful","id":"ig1a1-u-freddo","it":"Che freddo! Hai una sciarpa?","en":"It's so cold! Have you got a scarf?","when":"When you're outside with a friend in winter.","note":"«Che freddo!» = it's so cold!"},{"type":"fox","line":{"expression":"wink","text":"Six degrees. Doesn't sound like much. Ask the ice."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il mare",
     "title":"Dov'è il mare?",
     "titleEn":"Where's the Sea?",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Ma da dove viene tutto questo ghiaccio?","en":"But where does all this ice come from?"},{"id":"b2","it":"Viene dal mare!","en":"It comes from the sea!"},{"id":"b3","it":"L'acqua del mare va in cielo e cade come neve.","en":"Sea water goes up into the sky and falls as snow."},{"id":"b4","it":"La neve resta sulla terra e diventa ghiaccio.","en":"The snow stays on the land and turns into ice."},{"id":"b5","it":"Così nel mare c'è meno acqua.","en":"So there's less water in the sea."},{"id":"b6","it":"Il mare è più basso di oggi: centoventi metri più basso!","en":"The sea is lower than today: a hundred and twenty metres lower!"}]},{"type":"p","sentences":[{"id":"b7","it":"Ci sono terre nuove.","en":"There are new lands."},{"id":"b8","it":"La Gran Bretagna non è un'isola: dalla Francia si va a piedi.","en":"Britain isn't an island: you can walk there from France."},{"id":"b9","it":"E in Italia?","en":"And in Italy?"},{"id":"b10","it":"Nel nord dell'Adriatico non c'è il mare.","en":"In the northern Adriatic there's no sea."},{"id":"b11","it":"C'è una grande pianura, con l'erba, i fiumi e il Po.","en":"There's a big plain, with grass, rivers and the Po."},{"id":"b12","it":"Da Venezia alla Croazia si va a piedi!","en":"You can walk from Venice to Croatia!"}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: no sea, just a big plain."}},{"type":"sealevel","id":"ig1a1-sea","prompt":"Abbassa il mare e guarda.","en":"Lower the sea and look.","button":{"it":"Abbassa il mare","en":"Lower the sea"},"steps":[{"it":"Meno quaranta metri.","en":"Minus forty metres."},{"it":"Meno ottanta metri.","en":"Minus eighty metres."},{"it":"Meno centoventi metri.","en":"Minus a hundred and twenty metres."}],"reverse":false,"done":{"it":"Ecco la pianura: da Venezia alla Croazia si va a piedi!","en":"Here's the plain: you can walk from Venice to Croatia!"}},{"type":"p","sentences":[{"id":"b13","it":"Nella pianura ci sono cervi, cavalli e bisonti.","en":"On the plain there are deer, horses and bison."},{"id":"b14","it":"E ci sono anche uomini e donne: cacciano gli animali.","en":"And there are men and women too: they hunt the animals."},{"id":"b15","it":"Oggi questa pianura è sotto il mare.","en":"Today this plain is under the sea."},{"id":"b16","it":"Ma come sappiamo tutte queste cose?","en":"But how do we know all these things?"}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il ghiaccio ricorda",
     "title":"Il libro di ghiaccio",
     "titleEn":"The Ice Book",
     "blocks":[{"type":"image","imageId":"ig-core","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"La risposta è nel ghiaccio!","en":"The answer is in the ice!"},{"id":"c2","it":"In Antartide il ghiaccio è molto vecchio.","en":"In Antarctica the ice is very old."},{"id":"c3","it":"Gli scienziati fanno un buco profondo e prendono un lungo cilindro di ghiaccio.","en":"Scientists drill a deep hole and take out a long cylinder of ice."},{"id":"c4","it":"Si chiama «carota».","en":"It's called a «carrot» (an ice core)."}]},{"type":"fox","line":{"expression":"curious","text":"Yes, carota. Like the vegetable. Don't eat it."}},{"type":"p","sentences":[{"id":"c5","it":"Ogni anno la neve fa un nuovo strato.","en":"Every year the snow makes a new layer."},{"id":"c6","it":"Il ghiaccio è come un libro: ogni strato è una pagina.","en":"The ice is like a book: every layer is a page."},{"id":"c7","it":"Più giù, il ghiaccio è più vecchio.","en":"Further down, the ice is older."},{"id":"c8","it":"Nel ghiaccio ci sono piccole bolle d'aria.","en":"In the ice there are little air bubbles."},{"id":"c9","it":"È aria di tanti anni fa!","en":"It's air from many years ago!"},{"id":"c10","it":"Gli scienziati studiano l'aria e capiscono se fa caldo o freddo.","en":"Scientists study the air and work out whether it was warm or cold."}]},{"type":"icecore","id":"ig1a1-core","prompt":"Leggi la carota: tocca gli strati.","en":"Read the core: tap the layers.","layers":[{"when":"Oggi","it":"Oggi fa caldo.","en":"Today it's warm.","cold":false},{"when":"Diecimila anni fa","it":"Diecimila anni fa il ghiaccio va via.","en":"Ten thousand years ago the ice goes away.","cold":false},{"when":"Ventimila anni fa","it":"Ventimila anni fa c'è tanto ghiaccio.","en":"Twenty thousand years ago there's lots of ice.","cold":true},{"when":"Centotrentamila anni fa","it":"Centotrentamila anni fa fa caldo.","en":"A hundred and thirty thousand years ago it's warm.","cold":false}],"done":{"it":"Freddo, caldo, freddo: il ghiaccio ricorda tutto!","en":"Cold, warm, cold: the ice remembers everything!"}},{"type":"p","sentences":[{"id":"c11","it":"Il ghiaccio racconta una storia: le ere glaciali vanno e vengono.","en":"The ice tells a story: ice ages come and go."},{"id":"c12","it":"Ci sono tanti anni di freddo, poi pochi anni di caldo.","en":"There are many years of cold, then a few years of warmth."},{"id":"c13","it":"L'ultima era glaciale finisce dodicimila anni fa.","en":"The last ice age ends twelve thousand years ago."},{"id":"c14","it":"Ma ai poli c'è ancora tanto ghiaccio: per gli scienziati, oggi siamo in una pausa calda.","en":"But there's still lots of ice at the poles: for scientists, today we're in a warm break."},{"id":"c15","it":"E ventimila anni fa, nella steppa, c'è un animale grande grande, con un cappotto di pelo…","en":"And twenty thousand years ago, on the steppe, there's a very big animal, with a fur coat…"}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"che freddo",
     "en":"it's so cold"
    },
    {
     "it":"a piedi",
     "en":"on foot"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g08",
    "title":"C'è il ghiaccio, ci sono i mammut: c'è e ci sono",
    "titleEn":"There's ice, there are mammoths: c'è and ci sono",
    "slides":[
     {"tab":"1","title":"There is, there are","sub":"c'è + one thing, ci sono + more things","columns":[{"head":"una cosa","accent":true,"rows":[{"left":"","it":"{c'è} il ghiaccio"},{"left":"","it":"{c'è} la steppa"}]},{"head":"tante cose","rows":[{"left":"","it":"{ci sono} i mammut"},{"left":"","it":"{ci sono} pochi alberi"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig1a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig1a1-pic",
     "kind":"pickimg",
     "tags":["vocab:ghiaccio","vocab:neve"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il ghiaccio","en":"the ice","options":[{"pic":"🧊","ok":true,"label":"ice"},{"pic":"🍞","label":"bread"},{"pic":"🎈","label":"balloon"},{"pic":"🚗","label":"car"}]},{"it":"la neve","en":"the snow","options":[{"pic":"❄️","ok":true,"label":"snow"},{"pic":"☀️","label":"sun"},{"pic":"🍋","label":"lemon"},{"pic":"📚","label":"books"}]},{"it":"il mare","en":"the sea","options":[{"pic":"🌊","ok":true,"label":"sea"},{"pic":"🏔️","label":"mountain"},{"pic":"🔑","label":"key"},{"pic":"🧦","label":"sock"}]},{"it":"l'erba","en":"the grass","options":[{"pic":"🌱","ok":true,"label":"grass"},{"pic":"🐟","label":"fish"},{"pic":"🕯️","label":"candle"},{"pic":"🎸","label":"guitar"}]}]
    },
    {
     "id":"ig1a1-lines",
     "kind":"lines",
     "tags":["vocab:pianura","vocab:isola"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il ghiacciaio","en":"glacier"},{"it":"la pianura","en":"plain"},{"it":"il fiume","en":"river"},{"it":"la steppa","en":"steppe"},{"it":"l'isola","en":"island"}]
    },
    {
     "id":"ig1a1-sort",
     "kind":"sort",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ig1a1-sort","title":{"it":"C'è o ci sono?","en":"C'è or ci sono?"},"prompt":"Una cosa o tante cose?","en":"One thing or lots of things?","bins":[{"id":"ce","it":"c'è","en":"there is"},{"id":"cisono","it":"ci sono","en":"there are"}],"items":[{"it":"una pianura","en":"a plain","bin":"ce","why":{"it":"Una pianura: c'è.","en":"One plain: c'è."}},{"it":"tanti animali","en":"lots of animals","bin":"cisono","why":{"it":"Tanti animali: ci sono.","en":"Lots of animals: ci sono."}},{"it":"il ghiaccio","en":"the ice","bin":"ce","why":{"it":"Il ghiaccio: c'è.","en":"The ice: c'è."}},{"it":"pochi alberi","en":"few trees","bin":"cisono","why":{"it":"Alberi: ci sono.","en":"Trees: ci sono."}},{"it":"la neve","en":"the snow","bin":"ce","why":{"it":"La neve: c'è.","en":"The snow: c'è."}},{"it":"i fiumi","en":"the rivers","bin":"cisono","why":{"it":"I fiumi: ci sono.","en":"The rivers: ci sono."}}]}
    },
    {
     "id":"ig1a1-odd",
     "kind":"odd",
     "tags":["vocab:neve","vocab:ghiaccio"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non c'entra con il freddo?",
     "en":"Which word has nothing to do with the cold?",
     "odd":3,
     "items":[{"it":"la neve","en":"snow","pic":"❄️"},{"it":"il ghiaccio","en":"ice","pic":"🧊"},{"it":"il freddo","en":"cold","pic":"🥶"},{"it":"la spiaggia","en":"beach","pic":"🏖️"}],
     "why":{"it":"La spiaggia è per l'estate!","en":"The beach is for summer!"}
    },
    {
     "id":"ig1a1-num",
     "kind":"listenq",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Il ghiaccio è alto tre chilometri.","Fa sei gradi in meno.","Il mare è centoventi metri più basso."],
     "questions":[{"q":{"it":"Quanto è alto il ghiaccio?","en":"How high is the ice?"},"opts":[{"it":"tre chilometri","en":"three kilometres","ok":true},{"it":"tre metri","en":"three metres"},{"it":"trenta chilometri","en":"thirty kilometres"}]},{"q":{"it":"Quanti gradi in meno?","en":"How many degrees less?"},"opts":[{"it":"sei","en":"six","ok":true},{"it":"sette","en":"seven"},{"it":"sedici","en":"sixteen"}]},{"q":{"it":"Com'è il mare?","en":"What's the sea like?"},"opts":[{"it":"più basso","en":"lower","ok":true},{"it":"più alto","en":"higher"},{"it":"uguale","en":"the same"}]}]
    },
    {
     "id":"ig1a1-lq",
     "kind":"listenq",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Ventimila anni fa nel nord dell'Adriatico non c'è il mare.","C'è una grande pianura.","Da Venezia alla Croazia si va a piedi."],
     "questions":[{"q":{"it":"Che cosa c'è nel nord dell'Adriatico?","en":"What is there in the northern Adriatic?"},"opts":[{"it":"una pianura","en":"a plain","ok":true},{"it":"un'isola","en":"an island"},{"it":"un ghiacciaio","en":"a glacier"}]},{"q":{"it":"Come si va da Venezia alla Croazia?","en":"How do you get from Venice to Croatia?"},"opts":[{"it":"a piedi","en":"on foot","ok":true},{"it":"in barca","en":"by boat"},{"it":"in treno","en":"by train"}]}]
    },
    {
     "id":"ig1a1-translate",
     "kind":"vocab",
     "tags":["vocab:ghiaccio","vocab:neve"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🧊","en":"the ice","answer":"il ghiaccio","alt":["ghiaccio"]},{"pic":"❄️","en":"the snow","answer":"la neve","alt":["neve"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che tempo fa da te d'inverno?",
    "en":"What's the weather like where you live in winter?",
    "hints":["Say what winter is like where you live: c'è / ci sono, fa freddo / fa caldo.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il tempo","it":"fa freddo","en":"it's cold"},
     {"group":"Il tempo","it":"fa caldo","en":"it's warm"},
     {"group":"Il tempo","it":"la neve","en":"snow"},
     {"group":"Il tempo","it":"il vento","en":"wind"},
     {"group":"I vestiti","it":"la sciarpa","en":"scarf"},
     {"group":"I vestiti","it":"il cappotto","en":"coat"}
    ],
    "frames":[
     {"it":"D'inverno da me ___.","en":"In winter where I live …","options":[["fa freddo","fa caldo","piove"]]},
     {"it":"___ la neve.","en":"… snow.","options":[["C'è","Non c'è","A volte c'è"]]},
     {"it":"Io porto ___.","en":"I wear …","options":[["una sciarpa","un cappotto","i guanti"]]}
    ],
    "starter":"D'inverno da me…",
    "minWords":12,
    "lessonWords":["freddo","neve","c'è","ghiaccio"],
    "example":"D'inverno da me fa freddo. A volte c'è la neve. Io porto un cappotto e una sciarpa.",
    "speaking":{
     "it":"Racconta a voce il tuo inverno.",
     "en":"Describe your winter out loud."
    },
    "blocks":[
     {"type":"words","id":"ig1a1-words"},
     {"type":"exercise","ex":{"id":"ig1a1-y-build","kind":"build","tags":["grammar:g08"],"hint":"D'inverno…","explain":"","en":"In winter there's snow.","tiles":["D'inverno","c'è","la","neve"],"extra":["ci sono"]}}
    ]
   },
   "funFact":{
    "title":"Aria antica",
    "titleEn":"Ancient air",
    "fact":"Nelle bollicine del ghiaccio antartico c'è aria di centinaia di migliaia di anni fa.",
    "factEn":"The tiny bubbles in Antarctic ice hold air from hundreds of thousands of years ago.",
    "sourceIds":["beyond-epica"],
    "tags":["era-glaciale"],
    "imageId":"ig-core"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Antartide e alto Adriatico",
    "era":"20.000 anni fa"
   },
   "images":[
    {
     "id":"ig-ice",
     "src":"images/ig-ice-aa5035.avif",
     "title":"Oceans Melting Greenland (35028286141).jpg",
     "creator":"NASA / Oceans Melting Greenland",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Oceans_Melting_Greenland_(35028286141).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"The tall blue-white front of a glacier in Greenland rising above flat sea ice",
     "caption":"A glacier front in Greenland.",
     "ratio":1.5005
    },
    {
     "id":"ig-core",
     "src":"images/ig-core-64f151.avif",
     "title":"The EastGRIP ice core in core buffer.jpg",
     "creator":"Helle Astrid Kjær",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:The_EastGRIP_ice_core_in_core_buffer.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"Sections of an ice core from Greenland, stored in trays",
     "caption":"An ice core from Greenland.",
     "ratio":1.5
    }
   ],
   "sources":[
    {
     "id":"tierney-2020",
     "label":"University of Arizona, «How cold was the ice age? Researchers now know» (2020)",
     "url":"https://news.arizona.edu/story/how-cold-was-ice-age-researchers-now-know",
     "note":"Last Glacial Maximum about 20,000 years ago; global average about 6 °C colder than today."
    },
    {
     "id":"adriatic-lgm",
     "label":"Peresani et al., «Hunter-gatherers across the Great Adriatic-Po region during the LGM», Quaternary International (2021)",
     "url":"https://doi.org/10.1016/j.quaint.2020.10.007",
     "note":"Sea level about −120 m; the northern Adriatic became the Great Adriatic-Po plain; Alpine glaciers reached the plain; hunters of bison and horses."
    },
    {
     "id":"garda-lgm",
     "label":"Monegato et al., «The Alpine LGM in the boreal ice-sheets game», Scientific Reports (2017)",
     "url":"https://doi.org/10.1038/s41598-017-02148-7",
     "note":"The Garda glacier and its morainic amphitheatre during the LGM."
    },
    {
     "id":"beyond-epica",
     "label":"Beyond EPICA – Oldest Ice (2025)",
     "url":"https://www.beyondepica.eu/",
     "note":"2,800 m core at Little Dome C reaching ice older than 1.2 million years; EPICA Dome C core about 3,200 m reached 800,000 years."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  }
 },
 "mammut":{
  "journey":{
   "id":"era-glaciale/mammut@A2",
   "lessonKey":"era-glaciale/mammut",
   "level":"A2",
   "minutes":20,
   "title":"I mammut",
   "titleEn":"Mammoths",
   "plainKickers":true,
   "labels":{
    "hook":"I mammut",
    "practice1":"Pattern",
    "practice2":"Ripasso: i mammut"
   },
   "hook":{
    "imageId":"ig-mammut",
    "question":"Secondo te, il mammut lanoso era più grande di un elefante africano?",
    "en":"Do you think the woolly mammoth was bigger than an African elephant?",
    "prediction":{
     "options":[{"it":"Molto più grande","en":"Much bigger"},{"it":"Più o meno uguale","en":"About the same"},{"it":"Grande come un cavallo","en":"The size of a horse"}],
     "answer":"About the same: males reached 3 to 3.5 m at the shoulder, like a big African elephant."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo un elefante che non aveva mai freddo.",
     "en":"Hi! Today we meet an elephant that was never cold."
    },
    "warmup":[
     {"it":"il pelo","en":"hair, fur"},
     {"it":"le orecchie","en":"ears"},
     {"it":"la coda","en":"tail"},
     {"it":"le zanne","en":"tusks"},
     {"it":"la proboscide","en":"trunk"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The mammoth left a pattern in its fur. Let's comb it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: compare the mammoth with an animal you know."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a 42,000-year-old lunch."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il gigante",
     "title":"Un elefante con il cappotto",
     "titleEn":"An Elephant in a Coat",
     "blocks":[{"type":"image","imageId":"ig-mammut","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nei film il mammut è sempre un mostro gigantesco, molto più grande di qualsiasi elefante.","en":"In films the mammoth is always a gigantic monster, much bigger than any elephant."},{"id":"a2","it":"In realtà il mammut lanoso, quello dell'ultima era glaciale, era alto più o meno come un elefante africano: i maschi arrivavano a tre metri, tre metri e mezzo, e pesavano circa sei tonnellate.","en":"In reality the woolly mammoth, the one from the last ice age, was about as tall as an African elephant: males reached three metres, three and a half, and weighed about six tonnes."}]},{"type":"fox","line":{"expression":"pleased","text":"First question answered: same size, more hair. The films exaggerated."}},{"type":"p","sentences":[{"id":"a3","it":"La differenza vera era un'altra: il mammut era fatto per il freddo.","en":"The real difference was something else: the mammoth was built for the cold."},{"id":"a4","it":"Aveva un pelo lunghissimo, fino a un metro, e sotto un secondo strato di pelo più corto e morbido, come una lana.","en":"It had very long hair, up to a metre, and underneath a second layer of shorter, softer hair, like wool."},{"id":"a5","it":"Sotto la pelle c'era uno strato di grasso spesso fino a otto centimetri.","en":"Under the skin there was a layer of fat up to eight centimetres thick."}]},{"type":"dressup","id":"ig2a2-dress","prompt":"Trasforma l'elefante in un mammut: tocca le quattro parti.","en":"Turn the elephant into a mammoth: tap the four parts.","parts":[{"key":"pelo","it":"il pelo","en":"the hair","say":{"it":"Il pelo è più lungo.","en":"The hair is longer."}},{"key":"orecchie","it":"le orecchie","en":"the ears","say":{"it":"Le orecchie sono più piccole.","en":"The ears are smaller."}},{"key":"coda","it":"la coda","en":"the tail","say":{"it":"La coda è più corta.","en":"The tail is shorter."}},{"key":"grasso","it":"il grasso","en":"the fat","say":{"it":"Il grasso è più spesso.","en":"The fat is thicker."}}],"done":{"it":"Ecco un mammut: un elefante pronto per l'inverno.","en":"Here's a mammoth: an elephant ready for winter."}},{"type":"p","sentences":[{"id":"a6","it":"Anche le orecchie erano diverse: piccole, lunghe solo una trentina di centimetri, mentre quelle di un elefante africano possono superare il metro e mezzo.","en":"The ears were different too: small, only about thirty centimetres long, while an African elephant's can be more than a metre and a half."},{"id":"a7","it":"Orecchie piccole e coda corta volevano dire meno pelle esposta al vento, e quindi meno calore perso.","en":"Small ears and a short tail meant less skin exposed to the wind, and so less heat lost."}]},{"type":"p","sentences":[{"id":"a8","it":"E le zanne?","en":"And the tusks?"},{"id":"a9","it":"Erano lunghe e curve, a volte quasi quattro metri.","en":"They were long and curved, sometimes almost four metres."},{"id":"a10","it":"Il mammut le usava per lottare e, probabilmente, per spostare la neve e trovare l'erba sotto.","en":"The mammoth used them to fight and, probably, to push snow aside and find the grass underneath."},{"id":"a11","it":"Ma per capire davvero un mammut, bisogna guardarlo in bocca.","en":"But to really understand a mammoth, you have to look in its mouth."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i denti",
     "title":"Sei dentiere",
     "titleEn":"Six Sets of Teeth",
     "blocks":[{"type":"image","imageId":"ig-molar","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Un mammut passava quasi tutta la giornata a mangiare.","en":"A mammoth spent almost the whole day eating."},{"id":"b2","it":"Erba, fiori, rametti, muschio: un adulto ne mangiava più di cento chili al giorno.","en":"Grass, flowers, twigs, moss: an adult ate more than a hundred kilos of it a day."},{"id":"b3","it":"Per masticare tutto questo servivano denti speciali.","en":"Chewing all that took special teeth."}]},{"type":"p","sentences":[{"id":"b4","it":"In bocca il mammut aveva solo quattro grandi molari, uno per lato, sopra e sotto.","en":"In its mouth the mammoth had only four big molars, one on each side, top and bottom."},{"id":"b5","it":"Ogni molare era grande più o meno come una scarpa, e la superficie era piena di creste di smalto, come una grattugia.","en":"Each molar was roughly the size of a shoe, and its surface was covered in ridges of enamel, like a grater."},{"id":"b6","it":"L'erba della steppa è dura e consuma i denti come la carta vetrata.","en":"Steppe grass is tough and wears teeth down like sandpaper."}]},{"type":"teethbelt","id":"ig2a2-teeth","prompt":"Fai passare gli anni e guarda i denti.","en":"Let the years go by and watch the teeth.","button":{"it":"Avanti di dieci anni","en":"Ten years on"},"ordinals":["il primo molare","il secondo molare","il terzo molare","il quarto molare","il quinto molare","il sesto molare"],"after":{"it":"Dopo il sesto molare non ne arrivano altri.","en":"After the sixth molar no more come."},"done":{"it":"Sei molari in una vita: poi basta.","en":"Six molars in a lifetime: then that's it."}},{"type":"p","sentences":[{"id":"b7","it":"Con tutta quell'erba, però, i denti si consumavano.","en":"With all that grass, though, the teeth wore down."},{"id":"b8","it":"Il mammut aveva una soluzione: quando un molare era consumato, ne arrivava uno nuovo da dietro e spingeva fuori quello vecchio.","en":"The mammoth had a solution: when a molar was worn out, a new one came in from behind and pushed the old one out."},{"id":"b9","it":"Succedeva sei volte nella vita.","en":"It happened six times in a lifetime."},{"id":"b10","it":"Anche gli elefanti di oggi cambiano i denti così.","en":"Today's elephants change their teeth the same way too."},{"id":"b11","it":"Dopo il sesto non ce n'erano altri, e un mammut molto vecchio poteva morire di fame.","en":"After the sixth there were no more, and a very old mammoth could starve."}]},{"type":"p","sentences":[{"id":"b12","it":"Gli scienziati leggono i denti e le zanne come gli anelli di un albero: dicono quanti anni aveva l'animale e che cosa mangiava.","en":"Scientists read teeth and tusks like the rings of a tree: they tell how old the animal was and what it ate."},{"id":"b13","it":"Per questo i molari di mammut sono così preziosi: sono duri e resistono bene al tempo.","en":"That's why mammoth molars are so valuable: they're hard and stand up well to time."},{"id":"b14","it":"E qualche volta, nel terreno gelato della Siberia, non si trovano solo i denti, ma il mammut intero.","en":"And sometimes, in the frozen ground of Siberia, they don't find just the teeth, but the whole mammoth."}]},{"type":"fox","line":{"expression":"wink","text":"Six sets of teeth. Somewhere, a dentist is weeping with joy."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la piccola",
     "title":"La piccola nel fango",
     "titleEn":"The Little One in the Mud",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel maggio del 2007, sulla riva di un fiume della penisola di Jamal, in Siberia, un pastore di renne ha visto qualcosa di strano nel fango.","en":"In May 2007, on the bank of a river on the Yamal peninsula, in Siberia, a reindeer herder saw something strange in the mud."},{"id":"c2","it":"Era un cucciolo di mammut, intero, con la pelle e la proboscide.","en":"It was a baby mammoth, whole, with its skin and trunk."},{"id":"c3","it":"Gli scienziati l'hanno chiamata Lyuba, come la moglie del pastore.","en":"Scientists named her Lyuba, after the herder's wife."}]},{"type":"p","sentences":[{"id":"c4","it":"Era una femmina di circa un mese, grande come un cane grosso.","en":"She was a female about a month old, the size of a big dog."},{"id":"c5","it":"Pesava circa cinquanta chili.","en":"She weighed about fifty kilos."},{"id":"c6","it":"È morta circa quarantaduemila anni fa: probabilmente è caduta nel fango vicino al fiume e non è più riuscita a uscire.","en":"She died about forty-two thousand years ago: she probably fell into the mud near the river and couldn't get out again."},{"id":"c7","it":"Il fango e poi il gelo l'hanno conservata quasi perfettamente.","en":"The mud and then the frost preserved her almost perfectly."},{"id":"c8","it":"Per studiarla senza rovinarla, gli scienziati hanno usato le stesse macchine degli ospedali, come la TAC.","en":"To study her without damaging her, scientists used the same machines as hospitals, such as CT scanners."}]},{"type":"hotspots","id":"ig2a2-lyuba","imageId":"ig-lyuba","prompt":"Ecco la piccola Lyuba. Tocca 1, 2, 3 e 4.","en":"Here's little Lyuba. Tap 1, 2, 3 and 4.","spots":[{"id":"proboscide","x":80,"y":62,"it":"la proboscide","en":"the trunk"},{"id":"orecchio","x":59,"y":27,"it":"l'orecchio","en":"the ear"},{"id":"zampa","x":33,"y":80,"it":"la zampa","en":"the leg"},{"id":"gobba","x":41,"y":20,"it":"la gobba","en":"the hump"}]},{"type":"p","sentences":[{"id":"c9","it":"Nella pancia gli scienziati hanno trovato ancora il latte della mamma.","en":"In her stomach scientists still found her mother's milk."},{"id":"c10","it":"Dietro il collo aveva una piccola gobba di grasso: una riserva di energia per i giorni più freddi.","en":"Behind her neck she had a little hump of fat: an energy store for the coldest days."},{"id":"c11","it":"Studiando i suoi denti, hanno capito anche quando era nata: in primavera.","en":"By studying her teeth, they also worked out when she had been born: in spring."}]},{"type":"p","sentences":[{"id":"c12","it":"Oggi la piccola Lyuba è il mammut meglio conservato del mondo, ed è stata esposta nei musei di mezzo mondo, da Chicago a Londra.","en":"Today little Lyuba is the best-preserved mammoth in the world, and she has been shown in museums across half the world, from Chicago to London."},{"id":"c13","it":"Ma prima di arrivare in un museo, ha rischiato di sparire per sempre.","en":"But before she reached a museum, she nearly vanished for good."}]},{"type":"readmore","id":"ig2a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il mammut scomparso","en":"The vanishing mammoth"},"sentences":[{"id":"ig2a2-more-1","it":"Il pastore non ha toccato il cucciolo: sapeva che era una scoperta importante.","en":"The herder didn't touch the calf: he knew it was an important find."},{"id":"ig2a2-more-2","it":"È andato fino al villaggio più vicino a chiamare il direttore del museo.","en":"He went all the way to the nearest village to call the museum director."},{"id":"ig2a2-more-3","it":"Ma quando sono tornati insieme, in elicottero, il mammut non c'era più.","en":"But when they came back together, by helicopter, the mammoth was gone."},{"id":"ig2a2-more-4","it":"Qualcuno l'aveva portato via.","en":"Someone had taken it."},{"id":"ig2a2-more-5","it":"Il pastore ha fatto qualche domanda e ha scoperto la verità: un suo cugino aveva preso il mammut e l'aveva venduto al proprietario di un negozio.","en":"The herder asked around and found out the truth: a cousin of his had taken the mammoth and sold it to a shop owner."},{"id":"ig2a2-more-6","it":"Il prezzo? Due motoslitte e il cibo per un anno.","en":"The price? Two snowmobiles and a year's food."},{"id":"ig2a2-more-7","it":"I due sono partiti subito in motoslitta e hanno trovato il cucciolo appoggiato al muro del negozio, tra la gente che gli faceva le foto con il telefonino.","en":"The two set off at once by snowmobile and found the calf propped against the shop wall, among people taking photos of it on their phones."},{"id":"ig2a2-more-8","it":"Nel frattempo dei cani randagi gli avevano mangiato la coda e un orecchio.","en":"Meanwhile stray dogs had eaten its tail and one ear."},{"id":"ig2a2-more-9","it":"Con l'aiuto della polizia sono riusciti a riprenderlo.","en":"With the police's help they managed to get it back."},{"id":"ig2a2-more-10","it":"Il resto del corpo, per fortuna, era intatto.","en":"The rest of the body, luckily, was intact."},{"id":"ig2a2-more-11","it":"Così il mammut più famoso del mondo ha perso un orecchio, ma ha trovato una casa.","en":"So the world's most famous mammoth lost an ear, but found a home."}]},{"type":"fox","line":{"expression":"wink","text":"Two snowmobiles for a 42,000-year-old mammoth. Someone got a bad deal."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"più o meno",
     "en":"more or less"
    },
    {
     "it":"morire di fame",
     "en":"to starve"
    },
    {
     "it":"per fortuna",
     "en":"luckily"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Alto come un elefante: i comparativi",
    "titleEn":"As tall as an elephant: comparisons",
    "slides":[
     {"tab":"1","title":"Comparing two things","sub":"più … di, meno … di, come","columns":[{"head":"più","accent":true,"rows":[{"left":"","it":"{più} piccole"},{"left":"","it":"{più} lungo"}]},{"head":"meno","rows":[{"left":"","it":"{meno} lungo"},{"left":"","it":"{meno} caldo"}]},{"head":"come","rows":[{"left":"","it":"alto {come} un elefante"},{"left":"","it":"morbido {come} la lana"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig2a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig2a2-pic",
     "kind":"pickimg",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il dente","en":"the tooth","options":[{"pic":"🦷","ok":true,"label":"tooth"},{"pic":"🎩","label":"hat"},{"pic":"🍐","label":"pear"},{"pic":"🚲","label":"bike"}]},{"it":"l'orecchio","en":"the ear","options":[{"pic":"👂","ok":true,"label":"ear"},{"pic":"👟","label":"shoe"},{"pic":"🌽","label":"corn"},{"pic":"⏰","label":"clock"}]},{"it":"il latte","en":"the milk","options":[{"pic":"🥛","ok":true,"label":"milk"},{"pic":"🧱","label":"brick"},{"pic":"🎻","label":"violin"},{"pic":"🪑","label":"chair"}]},{"it":"l'erba","en":"the grass","options":[{"pic":"🌿","ok":true,"label":"grass"},{"pic":"🧊","label":"ice"},{"pic":"🔦","label":"torch"},{"pic":"🍕","label":"pizza"}]}]
    },
    {
     "id":"ig2a2-lines",
     "kind":"lines",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"le zanne","en":"tusks"},{"it":"la proboscide","en":"trunk"},{"it":"il pelo","en":"hair, fur"},{"it":"l'orecchio","en":"ear"},{"it":"il dente","en":"tooth"}]
    },
    {
     "id":"ig2a2-comp",
     "kind":"transform",
     "tags":["grammar:g19"],
     "hint":"più = more, meno = less, come = as.",
     "explain":"come, più, meno: comparisons.",
     "prompt":"Il mammut e l'elefante: più, meno o come?",
     "en":"The mammoth and the elephant: more, less or as?",
     "items":[{"from":{"it":"L'elefante è alto tre metri. Anche il mammut.","en":"The elephant is three metres tall. So is the mammoth."},"before":"Il mammut è alto ","after":" l'elefante.","options":["come","più di","meno di"],"answer":"come","en":"The mammoth is as tall as the elephant."},{"from":{"it":"Le orecchie del mammut: trenta centimetri. Quelle dell'elefante: un metro e mezzo.","en":"Mammoth ears: thirty centimetres. Elephant ears: a metre and a half."},"before":"Le orecchie del mammut sono ","after":" piccole.","options":["più","meno","come"],"answer":"più","en":"The mammoth's ears are smaller."},{"from":{"it":"Il pelo del mammut: un metro. Quello dell'elefante: pochi centimetri.","en":"Mammoth hair: a metre. Elephant hair: a few centimetres."},"before":"Il pelo dell'elefante è ","after":" lungo.","options":["meno","più","come"],"answer":"meno","en":"The elephant's hair is less long."}]
    },
    {
     "id":"ig2a2-op",
     "kind":"orderpics",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Lyuba nasce in primavera.","pic":"🌷","label":"spring"},{"it":"Cade nel fango vicino al fiume.","pic":"🟫","label":"mud"},{"it":"Il gelo la conserva.","pic":"🧊","label":"ice"},{"it":"Arriva in un museo.","pic":"🏛️","label":"museum"}],
     "done":{"it":"Esatto: primavera, fango, gelo, museo.","en":"Exactly: spring, mud, frost, museum."}
    },
    {
     "id":"ig2a2-odd",
     "kind":"odd",
     "tags":["vocab:pelo"],
     "hint":"",
     "explain":"",
     "prompt":"Quale cosa non tiene caldo al mammut?",
     "en":"Which thing doesn't keep the mammoth warm?",
     "odd":3,
     "items":[{"it":"il pelo","en":"the hair","pic":"🦣"},{"it":"la lana","en":"the wool","pic":"🧶"},{"it":"il grasso","en":"the fat","pic":"🥓"},{"it":"la grattugia","en":"the grater","pic":"🧀"}],
     "why":{"it":"La grattugia è in bocca, non sulla pelle!","en":"The grater is in the mouth, not on the skin!"}
    },
    {
     "id":"ig2a2-chat",
     "kind":"chat",
     "tags":["grammar:g19","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ig2a2-chat","turns":[{"fox":{"it":"Sono al museo davanti a un mammut. È più alto di un elefante?","en":"I'm at the museum in front of a mammoth. Is it taller than an elephant?"},"pick":{"before":"No, è alto ","after":" un elefante africano.","words":[{"it":"come"},{"it":"di","reply":{"it":"«Alto di un elefante»? Così non si dice.","en":"«Tall of an elephant»? That's not how you say it."}},{"it":"che","reply":{"it":"«Alto che»? Prova un'altra parola.","en":"«Tall that»? Try another word."}}],"en":"No, it's as tall as an African elephant."}},{"fox":{"it":"Però ha le orecchie piccolissime. Perché?","en":"But its ears are tiny. Why?"},"pick":{"before":"Così perde meno ","after":".","words":[{"it":"calore"},{"it":"denti","reply":{"it":"Perde i denti? Solo sei volte nella vita.","en":"It loses its teeth? Only six times in a lifetime."}},{"it":"latte","reply":{"it":"Il latte? Quello era nella pancia di Lyuba.","en":"Milk? That was in Lyuba's stomach."}}],"en":"That way it loses less heat."}},{"fox":{"it":"Qui c'è scritto che mangiava più di cento chili al giorno. Mi è venuta fame. Pranziamo?","en":"It says here it ate more than a hundred kilos a day. Now I'm hungry. Shall we have lunch?"},"pick":{"before":"Sì, ma niente ","after":", per favore.","words":[{"it":"erba"},{"it":"zanne","reply":{"it":"Zanne al ristorante? Non le servono.","en":"Tusks at the restaurant? They don't serve them."}},{"it":"neve","reply":{"it":"La neve è gratis, ma non riempie.","en":"Snow is free, but it doesn't fill you up."}}],"en":"Yes, but no grass, please."}}],"end":{"it":"Niente erba. Una pizza, e i nostri denti bastano.","en":"No grass. A pizza, and our teeth will do."}}
    },
    {
     "id":"ig2a2-build",
     "kind":"build",
     "tags":["grammar:g19"],
     "hint":"Il mammut era…",
     "explain":"",
     "en":"The mammoth was as tall as an elephant.",
     "tiles":["Il","mammut","era","alto","come","un","elefante"],
     "extra":["di"]
    },
    {
     "id":"ig2a2-translate",
     "kind":"vocab",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦷","en":"the tooth","answer":"il dente","alt":["dente"]},{"pic":"👂","en":"the ear","answer":"l'orecchio","alt":["orecchio"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Confronta il mammut con un animale che conosci.",
    "en":"Compare the mammoth with an animal you know.",
    "hints":["Use più … di, meno … di and come to compare.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il corpo","it":"il pelo","en":"hair, fur"},
     {"group":"Il corpo","it":"le orecchie","en":"ears"},
     {"group":"Il corpo","it":"la coda","en":"tail"},
     {"group":"Confronti","it":"più … di","en":"more … than"},
     {"group":"Confronti","it":"meno … di","en":"less … than"},
     {"group":"Confronti","it":"come","en":"as, like"}
    ],
    "frames":[
     {"it":"Il mio gatto è ___ del mammut.","en":"My cat is … than the mammoth.","options":[["più piccolo","meno peloso","più veloce"]]},
     {"it":"Ha le orecchie ___.","en":"It has … ears.","options":[["più grandi","più piccole","come le mie"]]},
     {"it":"Il mammut era ___.","en":"The mammoth was …","options":[["alto come un elefante","più peloso","più lento"]]}
    ],
    "starter":"Il mio gatto è…",
    "minWords":12,
    "lessonWords":["più","meno","come","orecchie","pelo","alto"],
    "example":"Il mio gatto è molto più piccolo del mammut. Ha le orecchie più grandi e la coda più lunga. Però il suo pelo è morbido come la lana del mammut.",
    "speaking":{
     "it":"Confronta a voce due animali.",
     "en":"Compare two animals out loud."
    },
    "blocks":[
     {"type":"words","id":"ig2a2-words"},
     {"type":"exercise","ex":{"id":"ig2a2-y-build","kind":"build","tags":["grammar:g19"],"hint":"Le orecchie…","explain":"","en":"The mammoth's ears were smaller.","tiles":["Le","orecchie","del","mammut","erano","più","piccole"],"extra":["piccoli"]}}
    ]
   },
   "funFact":{
    "title":"Il latte di Lyuba",
    "titleEn":"Lyuba's milk",
    "fact":"Nella pancia di Lyuba, morta quarantaduemila anni fa, c'era ancora il latte della mamma.",
    "factEn":"In the stomach of Lyuba, who died forty-two thousand years ago, there was still her mother's milk.",
    "sourceIds":["nhm-lyuba"],
    "tags":["era-glaciale"],
    "imageId":"ig-lyuba"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Penisola di Jamal, Siberia",
    "era":"42.000 anni fa"
   },
   "images":[
    {
     "id":"ig-mammut",
     "src":"images/ig-mammut-909a3b.avif",
     "title":"Woolly mammoth model Royal BC Museum in Victoria.jpg",
     "creator":"Thomas Quine",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A life-size model of a woolly mammoth with long brown hair and curved tusks",
     "caption":"A woolly mammoth model, Royal BC Museum.",
     "ratio":1.5
    },
    {
     "id":"ig-molar",
     "src":"images/ig-molar-0c7b15.avif",
     "title":"Mammoth fossil tooth - Pleistocene, USA - 23202566565.jpg",
     "creator":"James St. John",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_fossil_tooth_-_Pleistocene,_USA_-_23202566565.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"The chewing surface of a fossil mammoth molar, with rows of enamel ridges",
     "caption":"A mammoth molar.",
     "ratio":2.2752
    },
    {
     "id":"ig-lyuba",
     "src":"images/ig-lyuba-7d1a2c.avif",
     "title":"Baby Mammoth Lyuba.jpg",
     "creator":"Thomas Quine",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Baby_Mammoth_Lyuba.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A life-size cast of Lyuba, the baby mammoth, lying on her side with her trunk curled",
     "caption":"A cast of Lyuba, the baby mammoth.",
     "ratio":1.5005
    }
   ],
   "sources":[
    {
     "id":"nhm-mammoths",
     "label":"Natural History Museum, «Were all mammoths woolly?»",
     "url":"https://www.nhm.ac.uk/discover/were-all-mammoths-woolly.html",
     "note":"Woolly mammoths had small ears, a shorter tail and a sloping back."
    },
    {
     "id":"mammoth-size",
     "label":"Woolly mammoth – size and adaptations (summary of Lister & Bahn and others)",
     "url":"https://en.wikipedia.org/wiki/Woolly_mammoth",
     "note":"Males 2.7–3.4 m at the shoulder, up to 6 t; hair up to 1 m; fat up to 8 cm; ears about 30 cm vs 180 cm in African elephants; four molars replaced six times."
    },
    {
     "id":"ng-lyuba",
     "label":"National Geographic, «Baby mammoth, frozen in time» (2009)",
     "url":"https://www.nationalgeographic.com/magazine/article/mammoths",
     "note":"Found May 2007 by a Nenets herder on the Yuribey river; sold by a cousin to a shop owner for two snowmobiles and a year's food; dogs chewed her tail and right ear; named after the herder's wife."
    },
    {
     "id":"nhm-lyuba",
     "label":"Natural History Museum, «Emotional welcome for beautiful mammoth Lyuba» (2014)",
     "url":"https://www.nhm.ac.uk/discover/news/2014/may/emotional-welcome-beautiful-mammoth-lyuba.html",
     "note":"42,000 years old, about one month old, size of a large dog, mother's milk in her stomach."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  },
  "journeyA1":{
   "id":"era-glaciale/mammut@A1",
   "lessonKey":"era-glaciale/mammut",
   "level":"A1",
   "minutes":15,
   "title":"I mammut",
   "titleEn":"Mammoths",
   "plainKickers":true,
   "labels":{
    "hook":"I mammut",
    "practice1":"Pattern",
    "practice2":"Ripasso: i mammut"
   },
   "hook":{
    "imageId":"ig-mammut",
    "question":"Il mammut è più grande di un elefante?",
    "en":"Is the mammoth bigger than an elephant?",
    "prediction":{
     "options":[{"it":"Sì, molto più grande","en":"Yes, much bigger"},{"it":"No, è più o meno uguale","en":"No, it's about the same"},{"it":"È piccolo come un cane","en":"It's as small as a dog"}],
     "answer":"No: it's about the same size as an African elephant."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo un elefante che non ha mai freddo.",
     "en":"Hi! Today we meet an elephant that's never cold."
    },
    "warmup":[
     {"it":"il pelo","en":"hair, fur"},
     {"it":"le orecchie","en":"ears"},
     {"it":"la coda","en":"tail"},
     {"it":"le zanne","en":"tusks"},
     {"it":"la proboscide","en":"trunk"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The mammoth left a pattern in its fur. Let's comb it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: compare the mammoth with an animal you know."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a 42,000-year-old lunch."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il gigante",
     "title":"Un elefante con il cappotto",
     "titleEn":"An Elephant in a Coat",
     "blocks":[{"type":"image","imageId":"ig-mammut","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Questo è il mammut lanoso.","en":"This is the woolly mammoth."},{"id":"a2","it":"Vive nell'era glaciale, nella steppa.","en":"It lives in the ice age, on the steppe."},{"id":"a3","it":"È un parente dell'elefante.","en":"It's a relative of the elephant."},{"id":"a4","it":"Nei film il mammut è enorme, ma in realtà è alto più o meno come un elefante africano: circa tre metri.","en":"In films the mammoth is huge, but in reality it's about as tall as an African elephant: around three metres."},{"id":"a5","it":"Pesa circa sei tonnellate.","en":"It weighs about six tonnes."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer: same size as an African elephant. Hairier, though."}},{"type":"p","sentences":[{"id":"a6","it":"Il mammut ha un pelo lungo, fino a un metro.","en":"The mammoth has long hair, up to a metre."},{"id":"a7","it":"Sotto ha anche un pelo corto e morbido, come la lana.","en":"Underneath it also has short, soft hair, like wool."},{"id":"a8","it":"Sotto la pelle c'è il grasso.","en":"Under the skin there's fat."},{"id":"a9","it":"Così il mammut non ha freddo.","en":"So the mammoth isn't cold."}]},{"type":"dressup","id":"ig2a1-dress","prompt":"Trasforma l'elefante in un mammut: tocca le quattro parti.","en":"Turn the elephant into a mammoth: tap the four parts.","parts":[{"key":"pelo","it":"il pelo","en":"the hair","say":{"it":"Il pelo è lungo.","en":"The hair is long."}},{"key":"orecchie","it":"le orecchie","en":"the ears","say":{"it":"Le orecchie sono piccole.","en":"The ears are small."}},{"key":"coda","it":"la coda","en":"the tail","say":{"it":"La coda è corta.","en":"The tail is short."}},{"key":"zanne","it":"le zanne","en":"the tusks","say":{"it":"Le zanne sono lunghe.","en":"The tusks are long."}}],"done":{"it":"Ecco un mammut, pronto per l'inverno!","en":"Here's a mammoth, ready for winter!"}},{"type":"p","sentences":[{"id":"a10","it":"Le orecchie del mammut sono piccole e la coda è corta.","en":"The mammoth's ears are small and its tail is short."},{"id":"a11","it":"Perché?","en":"Why?"},{"id":"a12","it":"Con le orecchie piccole e la coda corta, il mammut perde meno calore.","en":"With small ears and a short tail, the mammoth loses less heat."},{"id":"a13","it":"Il mammut ha anche due zanne lunghe e curve.","en":"The mammoth also has two long, curved tusks."},{"id":"a14","it":"Con le zanne sposta la neve e cerca l'erba.","en":"With its tusks it pushes the snow aside and looks for grass."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i denti",
     "title":"I denti del mammut",
     "titleEn":"The Mammoth's Teeth",
     "blocks":[{"type":"image","imageId":"ig-molar","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il mammut mangia tutto il giorno.","en":"The mammoth eats all day."},{"id":"b2","it":"Mangia erba, fiori e piccoli rami: più di cento chili al giorno!","en":"It eats grass, flowers and little branches: more than a hundred kilos a day!"},{"id":"b3","it":"Per mangiare, ha bisogno di denti forti.","en":"To eat, it needs strong teeth."},{"id":"b4","it":"In bocca ha solo quattro grandi denti.","en":"In its mouth it has only four big teeth."},{"id":"b5","it":"Ogni dente è grande come una scarpa.","en":"Each tooth is as big as a shoe."}]},{"type":"teethbelt","id":"ig2a1-teeth","prompt":"Fai passare gli anni e guarda i denti.","en":"Let the years go by and watch the teeth.","button":{"it":"Avanti di dieci anni","en":"Ten years on"},"ordinals":["il primo molare","il secondo molare","il terzo molare","il quarto molare","il quinto molare","il sesto molare"],"after":{"it":"Dopo il sesto dente non ci sono altri denti.","en":"After the sixth tooth there are no more teeth."},"done":{"it":"Sei denti nuovi in una vita!","en":"Six new teeth in a lifetime!"}},{"type":"p","sentences":[{"id":"b6","it":"Ma l'erba consuma i denti.","en":"But the grass wears the teeth down."},{"id":"b7","it":"L'erba della steppa è dura.","en":"Steppe grass is tough."},{"id":"b8","it":"Quando un dente è vecchio, arriva un dente nuovo da dietro.","en":"When a tooth is old, a new tooth comes in from behind."},{"id":"b9","it":"Succede sei volte nella vita del mammut.","en":"It happens six times in the mammoth's life."},{"id":"b10","it":"Anche l'elefante di oggi cambia i denti così.","en":"Today's elephant changes its teeth like this too."},{"id":"b11","it":"Il dente nuovo è grande e forte.","en":"The new tooth is big and strong."},{"id":"b12","it":"I denti raccontano tante cose: quanti anni ha il mammut e che cosa mangia.","en":"The teeth tell lots of things: how old the mammoth is and what it eats."},{"id":"b13","it":"In Siberia, a volte, gli scienziati trovano anche un mammut intero nella terra gelata.","en":"In Siberia, sometimes, scientists even find a whole mammoth in the frozen ground."}]},{"type":"fox","line":{"expression":"wink","text":"Six sets of teeth. Lucky mammoth."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la piccola",
     "title":"La piccola Lyuba",
     "titleEn":"Little Lyuba",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 2007, in Siberia, un pastore di renne cammina vicino a un fiume.","en":"In 2007, in Siberia, a reindeer herder is walking near a river."},{"id":"c2","it":"Nel fango vede un piccolo mammut.","en":"In the mud he sees a little mammoth."},{"id":"c3","it":"È intero: ha la pelle, la proboscide, le orecchie.","en":"It's whole: it has its skin, its trunk, its ears."},{"id":"c4","it":"È una femmina.","en":"It's a female."},{"id":"c5","it":"Il suo nome è Lyuba, come la moglie del pastore.","en":"Her name is Lyuba, like the herder's wife."}]},{"type":"p","sentences":[{"id":"c6","it":"La piccola è grande come un cane.","en":"The little one is the size of a dog."},{"id":"c7","it":"Ha solo un mese.","en":"She's only a month old."},{"id":"c8","it":"Muore quarantaduemila anni fa.","en":"She dies forty-two thousand years ago."},{"id":"c9","it":"Forse cade nel fango vicino al fiume.","en":"Maybe she falls into the mud near the river."},{"id":"c10","it":"Il fango e il freddo conservano il suo corpo.","en":"The mud and the cold preserve her body."}]},{"type":"hotspots","id":"ig2a1-lyuba","imageId":"ig-lyuba","prompt":"Ecco la piccola Lyuba. Tocca 1, 2, 3 e 4.","en":"Here's little Lyuba. Tap 1, 2, 3 and 4.","spots":[{"id":"proboscide","x":80,"y":62,"it":"la proboscide","en":"the trunk"},{"id":"orecchio","x":59,"y":27,"it":"l'orecchio","en":"the ear"},{"id":"zampa","x":33,"y":80,"it":"la zampa","en":"the leg"},{"id":"gobba","x":41,"y":20,"it":"la gobba","en":"the hump"}]},{"type":"p","sentences":[{"id":"c11","it":"Nella sua pancia c'è ancora il latte della mamma!","en":"In her stomach there's still her mother's milk!"},{"id":"c12","it":"Oggi la piccola Lyuba è il mammut più famoso del mondo.","en":"Today little Lyuba is the most famous mammoth in the world."},{"id":"c13","it":"Va nei musei di tante città, da Chicago a Londra.","en":"She goes to museums in lots of cities, from Chicago to London."},{"id":"c14","it":"Ma prima del museo, ha una brutta avventura…","en":"But before the museum, she has a nasty adventure…"}]},{"type":"readmore","id":"ig2a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Dov'è il mammut?","en":"Where's the mammoth?"},"sentences":[{"id":"ig2a1-more-1","it":"Il pastore non tocca il mammut.","en":"The herder doesn't touch the mammoth."},{"id":"ig2a1-more-2","it":"Va a chiamare il direttore del museo.","en":"He goes to call the museum director."},{"id":"ig2a1-more-3","it":"Ma quando tornano, il mammut non c'è più!","en":"But when they come back, the mammoth isn't there any more!"},{"id":"ig2a1-more-4","it":"Dov'è?","en":"Where is it?"},{"id":"ig2a1-more-5","it":"Un cugino del pastore prende il mammut e lo vende a un negozio.","en":"A cousin of the herder takes the mammoth and sells it to a shop."},{"id":"ig2a1-more-6","it":"Il prezzo? Due motoslitte e cibo per un anno!","en":"The price? Two snowmobiles and food for a year!"},{"id":"ig2a1-more-7","it":"Il pastore va al negozio.","en":"The herder goes to the shop."},{"id":"ig2a1-more-8","it":"Il mammut è lì, davanti al negozio, e le persone fanno foto con il telefono.","en":"The mammoth is there, in front of the shop, and people are taking photos with their phones."},{"id":"ig2a1-more-9","it":"Ma ci sono anche dei cani: mangiano la coda e un orecchio!","en":"But there are dogs too: they eat the tail and an ear!"},{"id":"ig2a1-more-10","it":"Con l'aiuto della polizia, il pastore riprende il mammut.","en":"With help from the police, the herder gets the mammoth back."},{"id":"ig2a1-more-11","it":"Oggi il piccolo mammut è al sicuro, in un museo.","en":"Today the little mammoth is safe, in a museum."}]},{"type":"fox","line":{"expression":"wink","text":"A mammoth for two snowmobiles. Bad deal."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"più o meno",
     "en":"more or less"
    },
    {
     "it":"al sicuro",
     "en":"safe"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g05",
    "title":"Pelo lungo, coda corta: gli aggettivi",
    "titleEn":"Long hair, short tail: adjectives",
    "slides":[
     {"tab":"1","title":"Adjectives agree with the noun","sub":"lungo, lunga, lunghi, lunghe","columns":[{"head":"maschile","accent":true,"rows":[{"left":"il pelo","it":"lung{o}"},{"left":"i denti","it":"lungh{i}"}]},{"head":"femminile","rows":[{"left":"la coda","it":"cort{a}"},{"left":"le zanne","it":"lungh{e}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig2a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig2a1-pic",
     "kind":"pickimg",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il dente","en":"the tooth","options":[{"pic":"🦷","ok":true,"label":"tooth"},{"pic":"🎩","label":"hat"},{"pic":"🍐","label":"pear"},{"pic":"🚲","label":"bike"}]},{"it":"l'orecchio","en":"the ear","options":[{"pic":"👂","ok":true,"label":"ear"},{"pic":"👟","label":"shoe"},{"pic":"🌽","label":"corn"},{"pic":"⏰","label":"clock"}]},{"it":"il latte","en":"the milk","options":[{"pic":"🥛","ok":true,"label":"milk"},{"pic":"🧱","label":"brick"},{"pic":"🎻","label":"violin"},{"pic":"🪑","label":"chair"}]},{"it":"l'erba","en":"the grass","options":[{"pic":"🌿","ok":true,"label":"grass"},{"pic":"🧊","label":"ice"},{"pic":"🔦","label":"torch"},{"pic":"🍕","label":"pizza"}]}]
    },
    {
     "id":"ig2a1-lines",
     "kind":"lines",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"le zanne","en":"tusks"},{"it":"la proboscide","en":"trunk"},{"it":"il pelo","en":"hair, fur"},{"it":"l'orecchio","en":"ear"},{"it":"il dente","en":"tooth"}]
    },
    {
     "id":"ig2a1-sort",
     "kind":"sort",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ig2a1-sort","title":{"it":"Lungo, lunga, lunghi, lunghe","en":"Long: four forms"},"prompt":"Quale parola va con quale forma?","en":"Which word goes with which form?","bins":[{"id":"lungo","it":"lungo","en":"m. sing."},{"id":"lunga","it":"lunga","en":"f. sing."},{"id":"lunghi","it":"lunghi","en":"m. pl."},{"id":"lunghe","it":"lunghe","en":"f. pl."}],"items":[{"it":"il pelo","en":"the hair","bin":"lungo","why":{"it":"Il pelo è lungo.","en":"The hair is long."}},{"it":"la proboscide","en":"the trunk","bin":"lunga","why":{"it":"La proboscide è lunga.","en":"The trunk is long."}},{"it":"i denti","en":"the teeth","bin":"lunghi","why":{"it":"I denti lunghi.","en":"Long teeth."}},{"it":"le zanne","en":"the tusks","bin":"lunghe","why":{"it":"Le zanne sono lunghe.","en":"The tusks are long."}}]}
    },
    {
     "id":"ig2a1-odd",
     "kind":"odd",
     "tags":["vocab:corpo"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è una parte del corpo?",
     "en":"Which word isn't a body part?",
     "odd":3,
     "items":[{"it":"la coda","en":"the tail","pic":"🐒"},{"it":"l'orecchio","en":"the ear","pic":"👂"},{"it":"la proboscide","en":"the trunk","pic":"🐘"},{"it":"la scarpa","en":"the shoe","pic":"👟"}],
     "why":{"it":"La scarpa non è una parte del corpo!","en":"A shoe isn't a body part!"}
    },
    {
     "id":"ig2a1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["La piccola Lyuba ha solo un mese.","È grande come un cane.","Nella sua pancia c'è il latte della mamma."],
     "questions":[{"q":{"it":"Quanti anni ha?","en":"How old is she?"},"opts":[{"it":"un mese","en":"one month","ok":true},{"it":"un anno","en":"one year"},{"it":"dieci anni","en":"ten years"}]},{"q":{"it":"Com'è grande?","en":"How big is she?"},"opts":[{"it":"come un cane","en":"like a dog","ok":true},{"it":"come una casa","en":"like a house"},{"it":"come un elefante","en":"like an elephant"}]},{"q":{"it":"Che cosa c'è nella pancia?","en":"What's in her stomach?"},"opts":[{"it":"il latte","en":"milk","ok":true},{"it":"l'erba","en":"grass"},{"it":"l'acqua","en":"water"}]}]
    },
    {
     "id":"ig2a1-chat",
     "kind":"chat",
     "tags":["grammar:g05","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ig2a1-chat","turns":[{"fox":{"it":"Guarda, un mammut! Com'è il suo pelo?","en":"Look, a mammoth! What's its hair like?"},"pick":{"before":"È ","after":" e marrone.","words":[{"it":"lungo"},{"it":"lunga","reply":{"it":"Pelo è maschile: lungo.","en":"Pelo is masculine: lungo."}},{"it":"lunghi","reply":{"it":"Un pelo, singolare.","en":"One pelo: singular."}}],"en":"It's long and brown."}},{"fox":{"it":"E le orecchie? Sono grandi?","en":"And the ears? Are they big?"},"pick":{"before":"No, sono ","after":".","words":[{"it":"piccole"},{"it":"piccolo","reply":{"it":"Orecchie: femminile, plurale.","en":"Orecchie: feminine plural."}},{"it":"piccola","reply":{"it":"Le orecchie sono due: plurale!","en":"There are two ears: plural!"}}],"en":"No, they're small."}},{"fox":{"it":"E la coda?","en":"And the tail?"},"pick":{"before":"È molto ","after":".","words":[{"it":"corta"},{"it":"corto","reply":{"it":"Coda è femminile: corta.","en":"Coda is feminine: corta."}},{"it":"corti","reply":{"it":"Una coda sola, singolare.","en":"Just one tail: singular."}}],"en":"It's very short."}}],"end":{"it":"Pelo lungo, orecchie piccole, coda corta: perfetto per l'inverno.","en":"Long hair, small ears, short tail: perfect for winter."}}
    },
    {
     "id":"ig2a1-translate",
     "kind":"vocab",
     "tags":["vocab:dente","vocab:orecchio"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦷","en":"the tooth","answer":"il dente","alt":["dente"]},{"pic":"👂","en":"the ear","answer":"l'orecchio","alt":["orecchio"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Descrivi un animale che ti piace.",
    "en":"Describe an animal you like.",
    "hints":["Say what its body is like: lungo, corto, piccolo, grande. Make the adjective agree.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il corpo","it":"il pelo","en":"hair, fur"},
     {"group":"Il corpo","it":"le orecchie","en":"ears"},
     {"group":"Il corpo","it":"la coda","en":"tail"},
     {"group":"Com'è","it":"lungo / lunga","en":"long"},
     {"group":"Com'è","it":"corto / corta","en":"short"},
     {"group":"Com'è","it":"piccolo / piccola","en":"small"}
    ],
    "frames":[
     {"it":"Il mio animale preferito è ___.","en":"My favourite animal is …","options":[["il gatto","il cane","il mammut"]]},
     {"it":"Ha il pelo ___.","en":"It has … hair.","options":[["lungo","corto","morbido"]]},
     {"it":"Le orecchie sono ___.","en":"Its ears are …","options":[["piccole","grandi","lunghe"]]}
    ],
    "starter":"Il mio animale preferito è…",
    "minWords":12,
    "lessonWords":["pelo","orecchie","coda","lungo","piccole","corta"],
    "example":"Il mio animale preferito è il gatto. Ha il pelo corto e morbido. Le orecchie sono piccole e la coda è lunga.",
    "speaking":{
     "it":"Descrivi il tuo animale a voce.",
     "en":"Describe your animal out loud."
    },
    "blocks":[
     {"type":"words","id":"ig2a1-words"},
     {"type":"exercise","ex":{"id":"ig2a1-y-build","kind":"build","tags":["grammar:g05"],"hint":"Il mammut ha…","explain":"","en":"The mammoth has long hair.","tiles":["Il","mammut","ha","il","pelo","lungo"],"extra":["lunga"]}}
    ]
   },
   "funFact":{
    "title":"Il latte di Lyuba",
    "titleEn":"Lyuba's milk",
    "fact":"Nella pancia di Lyuba, morta quarantaduemila anni fa, c'era ancora il latte della mamma.",
    "factEn":"In the stomach of Lyuba, who died forty-two thousand years ago, there was still her mother's milk.",
    "sourceIds":["nhm-lyuba"],
    "tags":["era-glaciale"],
    "imageId":"ig-lyuba"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Penisola di Jamal, Siberia",
    "era":"42.000 anni fa"
   },
   "images":[
    {
     "id":"ig-mammut",
     "src":"images/ig-mammut-909a3b.avif",
     "title":"Woolly mammoth model Royal BC Museum in Victoria.jpg",
     "creator":"Thomas Quine",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A life-size model of a woolly mammoth with long brown hair and curved tusks",
     "caption":"A woolly mammoth model, Royal BC Museum.",
     "ratio":1.5
    },
    {
     "id":"ig-molar",
     "src":"images/ig-molar-0c7b15.avif",
     "title":"Mammoth fossil tooth - Pleistocene, USA - 23202566565.jpg",
     "creator":"James St. John",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_fossil_tooth_-_Pleistocene,_USA_-_23202566565.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"The chewing surface of a fossil mammoth molar, with rows of enamel ridges",
     "caption":"A mammoth molar.",
     "ratio":2.2752
    },
    {
     "id":"ig-lyuba",
     "src":"images/ig-lyuba-7d1a2c.avif",
     "title":"Baby Mammoth Lyuba.jpg",
     "creator":"Thomas Quine",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Baby_Mammoth_Lyuba.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A life-size cast of Lyuba, the baby mammoth, lying on her side with her trunk curled",
     "caption":"A cast of Lyuba, the baby mammoth.",
     "ratio":1.5005
    }
   ],
   "sources":[
    {
     "id":"nhm-mammoths",
     "label":"Natural History Museum, «Were all mammoths woolly?»",
     "url":"https://www.nhm.ac.uk/discover/were-all-mammoths-woolly.html",
     "note":"Woolly mammoths had small ears, a shorter tail and a sloping back."
    },
    {
     "id":"mammoth-size",
     "label":"Woolly mammoth – size and adaptations (summary of Lister & Bahn and others)",
     "url":"https://en.wikipedia.org/wiki/Woolly_mammoth",
     "note":"Males 2.7–3.4 m at the shoulder, up to 6 t; hair up to 1 m; fat up to 8 cm; ears about 30 cm vs 180 cm in African elephants; four molars replaced six times."
    },
    {
     "id":"ng-lyuba",
     "label":"National Geographic, «Baby mammoth, frozen in time» (2009)",
     "url":"https://www.nationalgeographic.com/magazine/article/mammoths",
     "note":"Found May 2007 by a Nenets herder on the Yuribey river; sold by a cousin to a shop owner for two snowmobiles and a year's food; dogs chewed her tail and right ear; named after the herder's wife."
    },
    {
     "id":"nhm-lyuba",
     "label":"Natural History Museum, «Emotional welcome for beautiful mammoth Lyuba» (2014)",
     "url":"https://www.nhm.ac.uk/discover/news/2014/may/emotional-welcome-beautiful-mammoth-lyuba.html",
     "note":"42,000 years old, about one month old, size of a large dog, mother's milk in her stomach."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  }
 },
 "smilodonte":{
  "journey":{
   "id":"era-glaciale/smilodonte@A2",
   "lessonKey":"era-glaciale/smilodonte",
   "level":"A2",
   "minutes":20,
   "title":"La tigre dai denti a sciabola",
   "titleEn":"The Sabre-Toothed Cat",
   "plainKickers":true,
   "labels":{
    "hook":"La tigre dai denti a sciabola",
    "practice1":"Pattern",
    "practice2":"Ripasso: lo smilodonte"
   },
   "hook":{
    "imageId":"ig-smilo",
    "question":"Secondo te, la tigre dai denti a sciabola era una tigre?",
    "en":"Do you think the sabre-toothed tiger was a tiger?",
    "prediction":{
     "options":[{"it":"Sì, una tigre con i denti lunghi","en":"Yes, a tiger with long teeth"},{"it":"No, era un altro felino","en":"No, it was a different cat"},{"it":"No, era un orso","en":"No, it was a bear"}],
     "answer":"No: it was a cat, but on a branch of its own, no closer to the tiger than to a house cat."
    },
    "intro":{
     "it":"Ciao! Oggi incontriamo un gatto che non faresti mai salire sul divano.",
     "en":"Hi! Today we meet a cat you'd never let on the sofa."
    },
    "warmup":[
     {"it":"il dente","en":"tooth"},
     {"it":"la bocca","en":"mouth"},
     {"it":"il gatto","en":"cat"},
     {"it":"la trappola","en":"trap"},
     {"it":"il catrame","en":"tar"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The sabre-tooth left a pattern behind. Mind the teeth."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell a little story with a «when» in it."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the cat that became a state symbol."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il nome",
     "title":"Non chiamatela tigre",
     "titleEn":"Don't Call It a Tiger",
     "blocks":[{"type":"image","imageId":"ig-smilo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Si chiama smilodonte, ma quasi tutti lo conoscono come «la tigre dai denti a sciabola».","en":"It's called Smilodon, but almost everyone knows it as «the sabre-toothed tiger»."},{"id":"a2","it":"È un bel nome, ma è sbagliato due volte.","en":"It's a nice name, but it's wrong twice over."},{"id":"a3","it":"Il nome scientifico, smilodonte, viene dal greco e vuol dire più o meno «dente a coltello».","en":"The scientific name, Smilodon, comes from Greek and means roughly «knife tooth»."},{"id":"a4","it":"Prima di tutto, lo smilodonte non era una tigre.","en":"First of all, Smilodon wasn't a tiger."},{"id":"a5","it":"Era un felino, questo sì, ma faceva parte di un ramo della famiglia dei gatti che si è staccato milioni di anni fa.","en":"It was a cat, yes, but it belonged to a branch of the cat family that split off millions of years ago."},{"id":"a6","it":"Era parente della tigre tanto quanto del gatto di casa: cioè poco.","en":"It was as closely related to the tiger as to the house cat: that is, not very."},{"id":"a7","it":"Altri felini con i denti a sciabola sono vissuti per milioni di anni in Africa, in Asia e in Europa.","en":"Other sabre-toothed cats lived for millions of years in Africa, Asia and Europe."}]},{"type":"fox","line":{"expression":"pleased","text":"That answers my first question: not a tiger. Not even a close cousin."}},{"type":"nametags","id":"ig3a2-name","prompt":"Il nome è giusto? Tocca le tre parole.","en":"Is the name right? Tap the three words.","cards":[{"it":"tigre","ok":false,"say":{"it":"Tigre? No: non era una tigre.","en":"Tiger? No: it wasn't a tiger."}},{"it":"denti","ok":true,"say":{"it":"Denti? Sì: due canini lunghissimi.","en":"Teeth? Yes: two very long canines."}},{"it":"a sciabola","ok":true,"say":{"it":"A sciabola? Sì: piatti e curvi, come la lama di una sciabola.","en":"Sabre? Yes: flat and curved, like the blade of a sabre."}}],"done":{"it":"Due parole giuste su tre.","en":"Two words right out of three."}},{"type":"p","sentences":[{"id":"a8","it":"E poi le tigri vivono in Asia, mentre lo smilodonte viveva in America, dagli Stati Uniti all'Argentina.","en":"And then tigers live in Asia, whereas Smilodon lived in the Americas, from the United States to Argentina."},{"id":"a9","it":"Le prime ossa sono state descritte nell'Ottocento, in Brasile.","en":"The first bones were described in the nineteenth century, in Brazil."},{"id":"a10","it":"In Europa, nello stesso periodo, c'era un suo lontano cugino con i denti più corti: l'omoterio.","en":"In Europe, at the same time, there was a distant cousin of its with shorter teeth: Homotherium."}]},{"type":"p","sentences":[{"id":"a11","it":"Il corpo era quello di un leone molto robusto, con le zampe davanti fortissime e la coda corta.","en":"The body was like a very sturdy lion's, with hugely strong front legs and a short tail."},{"id":"a12","it":"Le specie più grandi pesavano fino a quattrocento chili.","en":"The largest species weighed up to four hundred kilos."},{"id":"a13","it":"Ma la cosa più impressionante, naturalmente, erano i denti.","en":"But the most striking thing, of course, was the teeth."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i denti",
     "title":"Una bocca a centoventi gradi",
     "titleEn":"A Mouth at 120 Degrees",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"I due canini superiori dello smilodonte erano lunghi quasi venti centimetri, piatti e curvi come la lama di una sciabola.","en":"Smilodon's two upper canines were almost twenty centimetres long, flat and curved like the blade of a sabre."},{"id":"b2","it":"Erano armi terribili, ma anche delicate: contro un osso potevano rompersi.","en":"They were terrible weapons, but delicate too: against a bone they could break."},{"id":"b3","it":"Avevano il bordo seghettato, come un coltello da pane, e un dente rotto non ricresceva.","en":"They had a serrated edge, like a bread knife, and a broken tooth didn't grow back."},{"id":"b4","it":"Per usarli, lo smilodonte doveva aprire la bocca moltissimo: la mandibola si apriva fino a circa centoventi gradi, quasi il doppio di quella di un leone.","en":"To use them, Smilodon had to open its mouth extremely wide: its jaw opened to about a hundred and twenty degrees, almost twice as far as a lion's."}]},{"type":"gape","id":"ig3a2-gape","prompt":"Apri la bocca: trascina la mandibola verso il basso.","en":"Open the mouth: drag the jaw down.","marks":[{"deg":65,"it":"Sessantacinque gradi: la bocca di un leone.","en":"Sixty-five degrees: a lion's mouth."},{"deg":120,"it":"Centoventi gradi: la bocca dello smilodonte.","en":"A hundred and twenty degrees: Smilodon's mouth."}],"done":{"it":"Adesso i denti passano.","en":"Now the teeth fit through."}},{"type":"p","sentences":[{"id":"b5","it":"Come cacciava?","en":"How did it hunt?"},{"id":"b6","it":"Probabilmente si nascondeva tra gli alberi e aspettava.","en":"It probably hid among the trees and waited."},{"id":"b7","it":"Quando passava un bisonte o un cavallo, saltava fuori, lo afferrava con le zampe davanti e lo teneva fermo.","en":"When a bison or a horse came by, it leapt out, grabbed it with its front legs and held it still."},{"id":"b8","it":"Solo allora usava i denti, con un morso preciso alla gola.","en":"Only then did it use its teeth, with a precise bite to the throat."},{"id":"b9","it":"Le sue zampe davanti erano così forti che le ossa erano più grosse di quelle di un leone.","en":"Its front legs were so strong that the bones were thicker than a lion's."},{"id":"b10","it":"Così poteva bloccare a terra animali molto più grandi di lui.","en":"That way it could pin down animals much bigger than itself."},{"id":"b11","it":"Non era un corridore: era un lottatore.","en":"It wasn't a runner: it was a wrestler."},{"id":"b12","it":"E il colore del pelo? Forse era corto e senza strisce, ma in realtà nessuno lo sa.","en":"And the colour of its fur? It may have been short and without stripes, but in reality nobody knows."}]},{"type":"p","sentences":[{"id":"b13","it":"Sappiamo tante cose sullo smilodonte grazie a un posto molto strano, nel mezzo di una grande città americana.","en":"We know a lot about Smilodon thanks to a very strange place, in the middle of a big American city."}]},{"type":"fox","line":{"expression":"wink","text":"Open wide. Wider. No, wider than that."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la trappola",
     "title":"La trappola di catrame",
     "titleEn":"The Tar Trap",
     "blocks":[{"type":"image","imageId":"ig-labrea","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"A Los Angeles, tra i palazzi e i musei, ci sono delle pozze di catrame naturale: si chiamano La Brea.","en":"In Los Angeles, among the buildings and museums, there are pools of natural tar: they're called La Brea."},{"id":"c2","it":"Il catrame esce dal terreno da decine di migliaia di anni; è nero, appiccicoso e spesso è nascosto sotto l'acqua o le foglie.","en":"Tar has been seeping out of the ground for tens of thousands of years; it's black, sticky and often hidden under water or leaves."}]},{"type":"p","sentences":[{"id":"c3","it":"Un giorno di ventimila anni fa, un bisonte è entrato in una pozza per bere ed è rimasto incollato.","en":"One day twenty thousand years ago, a bison walked into a pool to drink and got stuck."},{"id":"c4","it":"Più si muoveva, più affondava.","en":"The more it moved, the deeper it sank."},{"id":"c5","it":"I suoi lamenti hanno attirato uno smilodonte, che vedeva un pranzo facile… ed è rimasto incollato anche lui.","en":"Its cries drew in a Smilodon, which saw an easy lunch… and got stuck too."},{"id":"c6","it":"Scene così si sono ripetute per migliaia di anni.","en":"Scenes like this happened again and again for thousands of years."}]},{"type":"trap","id":"ig3a2-trap","prompt":"Guarda la trappola: tocca le quattro scene.","en":"Watch the trap: tap the four scenes.","panels":[{"pic":"🦬","it":"Il bisonte aveva sete ed è entrato nella pozza.","en":"The bison was thirsty and walked into the pool."},{"pic":"😩","it":"Era incollato e gridava.","en":"It was stuck and was crying out."},{"pic":"🐈","it":"È arrivato lo smilodonte.","en":"The Smilodon arrived."},{"pic":"⚫","it":"Anche lui è rimasto lì.","en":"It stayed there too."}],"done":{"it":"Per questo a La Brea ci sono più predatori che prede.","en":"That's why at La Brea there are more predators than prey."}},{"type":"p","sentences":[{"id":"c7","it":"Per questo a La Brea i predatori sono più numerosi delle loro prede.","en":"That's why at La Brea there are more predators than prey."},{"id":"c8","it":"Gli scienziati hanno trovato le ossa di più di duemila smilodonti: è la collezione più grande del mondo.","en":"Scientists have found the bones of more than two thousand Smilodons: it's the largest collection in the world."},{"id":"c9","it":"E quelle ossa raccontano una storia sorprendente.","en":"And those bones tell a surprising story."}]},{"type":"p","sentences":[{"id":"c10","it":"Alcuni smilodonti avevano ferite gravi: ossa rotte e poi guarite.","en":"Some Smilodons had serious injuries: bones that had broken and then healed."},{"id":"c11","it":"Un animale ferito non poteva cacciare per settimane: come ha fatto a sopravvivere?","en":"An injured animal couldn't hunt for weeks: how did it survive?"},{"id":"c12","it":"Forse il gruppo lo aiutava e divideva il cibo con lui.","en":"Maybe the group helped it and shared food with it."},{"id":"c13","it":"Forse, insomma, la «tigre» non era un animale solitario come le tigri.","en":"Maybe, in short, the «tiger» wasn't a solitary animal like tigers are."}]},{"type":"readmore","id":"ig3a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il catrame bolle ancora","en":"The tar still bubbles"},"sentences":[{"id":"ig3a2-more-1","it":"Le pozze di La Brea non sono solo un ricordo del passato: il catrame esce ancora oggi e ogni tanto forma grosse bolle che scoppiano piano.","en":"The La Brea pools aren't just a memory of the past: tar still seeps out today and now and then forms big bubbles that slowly pop."},{"id":"ig3a2-more-2","it":"Per migliaia di anni i popoli nativi della zona lo hanno usato come colla e per rendere impermeabili le canoe; poi gli spagnoli lo hanno usato per i tetti delle case.","en":"For thousands of years the region's Native peoples used it as glue and to waterproof canoes; then the Spanish used it for roofs."},{"id":"ig3a2-more-3","it":"Il nome, del resto, è spagnolo: «la brea» vuol dire «il catrame».","en":"The name, after all, is Spanish: «la brea» means «the tar»."},{"id":"ig3a2-more-4","it":"Così, quando gli americani dicono «La Brea Tar Pits», dicono in pratica «le pozze di catrame del catrame».","en":"So when Americans say «La Brea Tar Pits», they're more or less saying «the tar tar pits»."},{"id":"ig3a2-more-5","it":"Nel 2006, mentre costruivano un parcheggio sotterraneo per il museo d'arte vicino, gli operai hanno trovato altri sedici depositi di fossili.","en":"In 2006, while building an underground car park for the art museum next door, workers found sixteen more fossil deposits."},{"id":"ig3a2-more-6","it":"Per non fermare i lavori, li hanno chiusi in ventitré grandi casse di legno e li hanno spostati con una gru.","en":"So as not to stop the work, they boxed them up in twenty-three huge wooden crates and moved them with a crane."},{"id":"ig3a2-more-7","it":"Tra i resti c'era un mammut quasi completo, che i paleontologi hanno chiamato Zed.","en":"Among the remains was an almost complete mammoth, which palaeontologists named Zed."},{"id":"ig3a2-more-8","it":"Ancora oggi i visitatori possono guardare, dietro un vetro, gli scienziati che aprono quelle casse.","en":"Visitors can still watch, behind glass, as scientists open those crates."},{"id":"ig3a2-more-9","it":"E ogni tanto un insetto o un uccellino resta incollato al catrame: la trappola funziona ancora.","en":"And now and then an insect or a small bird gets stuck in the tar: the trap still works."}]},{"type":"fox","line":{"expression":"wink","text":"A trap that's been working for fifty thousand years. Impressive. Also, keep walking."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"tanto quanto",
     "en":"as much as"
    },
    {
     "it":"prima di tutto",
     "en":"first of all"
    },
    {
     "it":"ogni tanto",
     "en":"now and then"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g15",
    "title":"Beveva quando è arrivato: imperfetto o passato prossimo?",
    "titleEn":"Was drinking when it arrived: imperfetto or passato prossimo?",
    "slides":[
     {"tab":"1","title":"Scene and event","sub":"the scene (imperfetto) + what happened (passato prossimo)","columns":[{"head":"scena","accent":true,"rows":[{"left":"","it":"il bisonte {beveva}"},{"left":"","it":"{faceva} caldo"}]},{"head":"evento","rows":[{"left":"","it":"{è arrivato} lo smilodonte"},{"left":"","it":"{è rimasto} incollato"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig3a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g15"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig3a2-pic",
     "kind":"pickimg",
     "tags":["vocab:bocca","vocab:osso"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la bocca","en":"the mouth","options":[{"pic":"👄","ok":true,"label":"mouth"},{"pic":"🧤","label":"glove"},{"pic":"🍇","label":"grapes"},{"pic":"🛶","label":"canoe"}]},{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🎀","label":"ribbon"},{"pic":"🥕","label":"carrot"},{"pic":"📷","label":"camera"}]},{"it":"il gatto","en":"the cat","options":[{"pic":"🐈","ok":true,"label":"cat"},{"pic":"🐟","label":"fish"},{"pic":"🦆","label":"duck"},{"pic":"🐄","label":"cow"}]},{"it":"l'albero","en":"the tree","options":[{"pic":"🌳","ok":true,"label":"tree"},{"pic":"🧊","label":"ice"},{"pic":"🪣","label":"bucket"},{"pic":"🛏️","label":"bed"}]}]
    },
    {
     "id":"ig3a2-lines",
     "kind":"lines",
     "tags":["vocab:catrame","vocab:trappola"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la sciabola","en":"sabre"},{"it":"il catrame","en":"tar"},{"it":"la trappola","en":"trap"},{"it":"la preda","en":"prey"},{"it":"la zampa","en":"leg, paw"}]
    },
    {
     "id":"ig3a2-num",
     "kind":"listenq",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["I canini erano lunghi quasi venti centimetri.","La bocca si apriva fino a centoventi gradi.","A La Brea ci sono le ossa di più di duemila smilodonti."],
     "questions":[{"q":{"it":"Quanto erano lunghi i canini?","en":"How long were the canines?"},"opts":[{"it":"quasi venti centimetri","en":"almost 20 cm","ok":true},{"it":"due centimetri","en":"2 cm"},{"it":"un metro","en":"a metre"}]},{"q":{"it":"Fino a quanti gradi si apriva la bocca?","en":"How far did the mouth open?"},"opts":[{"it":"centoventi","en":"120","ok":true},{"it":"venti","en":"20"},{"it":"sessantacinque","en":"65"}]},{"q":{"it":"Quanti smilodonti a La Brea?","en":"How many Smilodons at La Brea?"},"opts":[{"it":"più di duemila","en":"more than 2,000","ok":true},{"it":"dodici","en":"twelve"},{"it":"duecento","en":"two hundred"}]}]
    },
    {
     "id":"ig3a2-then",
     "kind":"transform",
     "tags":["grammar:g15"],
     "hint":"Background (how things were): imperfetto. A single event: passato prossimo.",
     "explain":"beveva … è arrivato: scene + event.",
     "prompt":"Scena o evento? Scegli la forma giusta.",
     "en":"Background or event? Choose the right form.",
     "items":[{"from":{"it":"Il bisonte beve. Arriva lo smilodonte.","en":"The bison drinks. Smilodon arrives."},"before":"Il bisonte beveva quando ","after":" lo smilodonte.","options":["è arrivato","arrivava","arriva"],"answer":"è arrivato","en":"The bison was drinking when Smilodon arrived."},{"from":{"it":"Fa caldo. Il bisonte entra nella pozza.","en":"It's hot. The bison walks into the pool."},"before":"Faceva caldo e il bisonte ","after":" nella pozza.","options":["è entrato","entrava","entra"],"answer":"è entrato","en":"It was hot and the bison walked into the pool."},{"from":{"it":"Lo smilodonte ha fame. Vede il bisonte.","en":"Smilodon is hungry. It sees the bison."},"before":"Lo smilodonte ","after":" fame quando ha visto il bisonte.","options":["aveva","ha avuto","ha"],"answer":"aveva","en":"Smilodon was hungry when it saw the bison."}]
    },
    {
     "id":"ig3a2-op",
     "kind":"orderpics",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Il bisonte beve.","pic":"🦬","label":"bison"},{"it":"Resta incollato.","pic":"⚫","label":"tar"},{"it":"Arriva lo smilodonte.","pic":"🐈","label":"cat"},{"it":"Resta incollato anche lui.","pic":"🦴","label":"bones"}],
     "done":{"it":"Esatto: una trappola per due.","en":"Exactly: a trap for two."}
    },
    {
     "id":"ig3a2-odd",
     "kind":"odd",
     "tags":["vocab:catrame"],
     "hint":"",
     "explain":"",
     "prompt":"Quale non è un animale?",
     "en":"Which isn't an animal?",
     "odd":3,
     "items":[{"it":"il bisonte","en":"bison","pic":"🦬"},{"it":"il cavallo","en":"horse","pic":"🐎"},{"it":"il mammut","en":"mammoth","pic":"🦣"},{"it":"il catrame","en":"tar","pic":"⚫"}],
     "why":{"it":"Il catrame non è un animale: è la trappola!","en":"Tar isn't an animal: it's the trap!"}
    },
    {
     "id":"ig3a2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"A La Brea c'è il ___. Un bisonte è entrato per ___ ed è rimasto ___. Poi è arrivato uno smilodonte e ha aperto la ___.",
     "answers":[["catrame"],["bere"],["incollato"],["bocca"]],
     "extra":["osso","neve"],
     "done":{"it":"Perfetto: e la trappola si è chiusa.","en":"Perfect: and the trap closed."}
    },
    {
     "id":"ig3a2-translate",
     "kind":"vocab",
     "tags":["vocab:bocca","vocab:osso"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"👄","en":"the mouth","answer":"la bocca","alt":["bocca"]},{"pic":"🦴","en":"the bone","answer":"l'osso","alt":["osso"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Racconta un piccolo incidente: che cosa facevi quando è successo?",
    "en":"Tell a little mishap: what were you doing when it happened?",
    "hints":["Set the scene with the imperfetto, then say what happened with the passato prossimo.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La scena","it":"camminavo","en":"I was walking"},
     {"group":"La scena","it":"bevevo","en":"I was drinking"},
     {"group":"La scena","it":"pioveva","en":"it was raining"},
     {"group":"L'evento","it":"è arrivato","en":"arrived"},
     {"group":"L'evento","it":"sono caduto/a","en":"I fell"},
     {"group":"L'evento","it":"ho visto","en":"I saw"}
    ],
    "frames":[
     {"it":"Ieri ___","en":"Yesterday …","options":[["camminavo in centro","bevevo un caffè","aspettavo l'autobus"]]},
     {"it":"quando ___.","en":"when …","options":[["è arrivato un cane","sono caduto","ho visto un amico"]]},
     {"it":"Alla fine ___.","en":"In the end …","options":[["ho riso","sono tornato a casa","è andato tutto bene"]]}
    ],
    "starter":"Ieri camminavo…",
    "minWords":12,
    "lessonWords":["quando","era","è arrivato","ho visto","facevo"],
    "example":"Ieri camminavo in centro quando è arrivato un cane enorme. Pioveva e io avevo fretta. Il cane è saltato su di me e io sono caduto nell'acqua.",
    "speaking":{
     "it":"Racconta il tuo incidente a voce.",
     "en":"Tell your mishap out loud."
    },
    "blocks":[
     {"type":"words","id":"ig3a2-words"},
     {"type":"exercise","ex":{"id":"ig3a2-y-build","kind":"build","tags":["grammar:g15"],"hint":"Il bisonte…","explain":"","en":"The bison was drinking when Smilodon arrived.","tiles":["Il","bisonte","beveva","quando","è","arrivato","lo","smilodonte"],"extra":["ha bevuto"]}}
    ]
   },
   "funFact":{
    "title":"Il fossile della California",
    "titleEn":"California's fossil",
    "fact":"Lo smilodonte è il fossile ufficiale dello stato della California.",
    "factEn":"Smilodon is the official state fossil of California.",
    "sourceIds":["tarpits-kitty"],
    "tags":["era-glaciale"],
    "imageId":"ig-labrea"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Los Angeles, California",
    "era":"50.000 – 10.000 anni fa"
   },
   "images":[
    {
     "id":"ig-smilo",
     "src":"images/ig-smilo-87baa0.avif",
     "title":"Smilodon fatalis skeleton.jpg",
     "creator":"TheUltimateGrass",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smilodon_fatalis_skeleton.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A Smilodon skeleton with long upper canines, at the La Brea Tar Pits museum",
     "caption":"A Smilodon skeleton, La Brea.",
     "ratio":1.3333
    },
    {
     "id":"ig-labrea",
     "src":"images/ig-labrea-00b827.avif",
     "title":"LA BREA TAR PITS, LOS ANGELES.jpg",
     "creator":"JERRYE AND ROY KLOTZ MD",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LA_BREA_TAR_PITS,_LOS_ANGELES.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"The Lake Pit at La Brea, with life-size mammoth models, one stuck in the tar",
     "caption":"The Lake Pit at La Brea, Los Angeles.",
     "ratio":1.4809
    }
   ],
   "sources":[
    {
     "id":"smilodon",
     "label":"Smilodon – overview (Wikipedia, with references)",
     "url":"https://en.wikipedia.org/wiki/Smilodon",
     "note":"Not closely related to tigers; lived in the Americas; S. populator 220–436 kg; gape about 120° vs about 65° in lions; canines fragile against bone."
    },
    {
     "id":"tarpits-kitty",
     "label":"La Brea Tar Pits, «Here, Kitty, Kitty»",
     "url":"https://tarpits.org/stories/here-kitty-kitty",
     "note":"Bones of more than 2,000 Smilodon individuals; California state fossil."
    },
    {
     "id":"sciencenews-smilodon",
     "label":"Science News, «Saber-toothed cats were fierce and family-oriented»",
     "url":"https://www.sciencenews.org/article/saber-toothed-cats-fierce-family-oriented",
     "note":"Healed injuries in La Brea Smilodon bones suggest social living."
    },
    {
     "id":"project23",
     "label":"La Brea Tar Pits, «Project 23»",
     "url":"https://tarpits.org/experience-tar-pits/project-23",
     "note":"2006: 16 fossil deposits found during LACMA garage construction, boxed in 23 wooden crates; nearly complete mammoth «Zed»."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  },
  "journeyA1":{
   "id":"era-glaciale/smilodonte@A1",
   "lessonKey":"era-glaciale/smilodonte",
   "level":"A1",
   "minutes":15,
   "title":"La tigre dai denti a sciabola",
   "titleEn":"The Sabre-Toothed Cat",
   "plainKickers":true,
   "labels":{
    "hook":"La tigre dai denti a sciabola",
    "practice1":"Pattern",
    "practice2":"Ripasso: lo smilodonte"
   },
   "hook":{
    "imageId":"ig-smilo",
    "question":"La tigre dai denti a sciabola è una tigre?",
    "en":"Is the sabre-toothed tiger a tiger?",
    "prediction":{
     "options":[{"it":"Sì, è una tigre","en":"Yes, it's a tiger"},{"it":"No, è un altro felino","en":"No, it's a different cat"},{"it":"No, è un orso","en":"No, it's a bear"}],
     "answer":"No: it's a cat, but not a tiger."
    },
    "intro":{
     "it":"Ciao! Oggi incontriamo un gatto molto, molto grande.",
     "en":"Hi! Today we meet a very, very big cat."
    },
    "warmup":[
     {"it":"il dente","en":"tooth"},
     {"it":"la bocca","en":"mouth"},
     {"it":"il gatto","en":"cat"},
     {"it":"la trappola","en":"trap"},
     {"it":"il catrame","en":"tar"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The sabre-tooth left a pattern behind. Mind the teeth."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell a little story with a «when» in it."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the cat that became a state symbol."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il nome",
     "title":"Non è una tigre!",
     "titleEn":"It's Not a Tiger!",
     "blocks":[{"type":"image","imageId":"ig-smilo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Questo animale si chiama smilodonte.","en":"This animal is called Smilodon."},{"id":"a2","it":"Molte persone lo chiamano «la tigre dai denti a sciabola».","en":"Lots of people call it «the sabre-toothed tiger»."},{"id":"a3","it":"Ma è una tigre?","en":"But is it a tiger?"},{"id":"a4","it":"No!","en":"No!"},{"id":"a5","it":"È un felino, come il gatto, ma non è una tigre.","en":"It's a cat, like the house cat, but it isn't a tiger."},{"id":"a6","it":"È un cugino lontano di tutti i gatti.","en":"It's a distant cousin of all cats."}]},{"type":"fox","line":{"expression":"pleased","text":"First question answered: not a tiger."}},{"type":"nametags","id":"ig3a1-name","prompt":"Il nome è giusto? Tocca le tre parole.","en":"Is the name right? Tap the three words.","cards":[{"it":"tigre","ok":false,"say":{"it":"Tigre? No!","en":"Tiger? No!"}},{"it":"denti","ok":true,"say":{"it":"Denti? Sì!","en":"Teeth? Yes!"}},{"it":"a sciabola","ok":true,"say":{"it":"A sciabola? Sì: i denti sono curvi come una sciabola.","en":"Sabre? Yes: the teeth are curved like a sabre."}}],"done":{"it":"Due parole giuste, una sbagliata.","en":"Two words right, one wrong."}},{"type":"p","sentences":[{"id":"a7","it":"Le tigri vivono in Asia.","en":"Tigers live in Asia."},{"id":"a8","it":"Lo smilodonte vive in America, nell'era glaciale.","en":"Smilodon lives in the Americas, in the ice age."},{"id":"a9","it":"Vive negli Stati Uniti, in Messico, in Brasile e in Argentina.","en":"It lives in the United States, Mexico, Brazil and Argentina."},{"id":"a10","it":"Anche in Europa ci sono gatti con i denti a sciabola, ma sono diversi.","en":"In Europe too there are cats with sabre teeth, but they're different."},{"id":"a11","it":"È grande come un leone, ma è più robusto.","en":"It's as big as a lion, but sturdier."},{"id":"a12","it":"Ha le zampe davanti molto forti e la coda corta.","en":"It has very strong front legs and a short tail."},{"id":"a13","it":"Pesa fino a quattrocento chili.","en":"It weighs up to four hundred kilos."},{"id":"a14","it":"Ma la cosa più famosa sono i denti.","en":"But the most famous thing is its teeth."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i denti",
     "title":"Due denti lunghissimi",
     "titleEn":"Two Very Long Teeth",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Lo smilodonte ha due denti molto lunghi: quasi venti centimetri!","en":"Smilodon has two very long teeth: almost twenty centimetres!"},{"id":"b2","it":"Sono piatti e curvi, come una sciabola.","en":"They're flat and curved, like a sabre."},{"id":"b3","it":"Sono forti, ma contro un osso si possono rompere.","en":"They're strong, but against a bone they can break."},{"id":"b4","it":"Per usare i denti, lo smilodonte apre la bocca molto, molto grande.","en":"To use its teeth, Smilodon opens its mouth very, very wide."},{"id":"b5","it":"Un leone apre la bocca a sessantacinque gradi.","en":"A lion opens its mouth to sixty-five degrees."},{"id":"b6","it":"Lo smilodonte la apre a centoventi gradi!","en":"Smilodon opens it to a hundred and twenty degrees!"}]},{"type":"gape","id":"ig3a1-gape","prompt":"Apri la bocca: trascina la mandibola.","en":"Open the mouth: drag the jaw.","marks":[{"deg":65,"it":"Sessantacinque gradi: un leone.","en":"Sixty-five degrees: a lion."},{"deg":120,"it":"Centoventi gradi: lo smilodonte!","en":"A hundred and twenty degrees: Smilodon!"}],"done":{"it":"Ecco: adesso i denti passano!","en":"There: now the teeth fit through!"}},{"type":"p","sentences":[{"id":"b7","it":"Come caccia lo smilodonte?","en":"How does Smilodon hunt?"},{"id":"b8","it":"Aspetta tra gli alberi.","en":"It waits among the trees."},{"id":"b9","it":"Quando arriva un bisonte, salta fuori.","en":"When a bison comes, it leaps out."},{"id":"b10","it":"Prende il bisonte con le zampe e lo tiene fermo.","en":"It grabs the bison with its legs and holds it still."},{"id":"b11","it":"Poi usa i denti.","en":"Then it uses its teeth."},{"id":"b12","it":"Lo smilodonte non corre molto: è un lottatore.","en":"Smilodon doesn't run much: it's a wrestler."},{"id":"b13","it":"Oggi sappiamo tante cose sullo smilodonte grazie a un posto speciale, in America.","en":"Today we know lots about Smilodon thanks to a special place, in America."}]},{"type":"fox","line":{"expression":"wink","text":"Open wide. Wider. That's a hundred and twenty."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la trappola",
     "title":"La trappola nera",
     "titleEn":"The Black Trap",
     "blocks":[{"type":"image","imageId":"ig-labrea","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"A Los Angeles c'è un posto strano: La Brea.","en":"In Los Angeles there's a strange place: La Brea."},{"id":"c2","it":"Lì il catrame esce dalla terra.","en":"There, tar comes out of the ground."},{"id":"c3","it":"Il catrame è nero e appiccicoso.","en":"Tar is black and sticky."},{"id":"c4","it":"Nell'era glaciale, un bisonte entra nel catrame per bere.","en":"In the ice age, a bison walks into the tar to drink."},{"id":"c5","it":"Non può più uscire!","en":"It can't get out again!"},{"id":"c6","it":"Il bisonte grida.","en":"The bison cries out."},{"id":"c7","it":"Arriva uno smilodonte: vede un pranzo facile.","en":"A Smilodon arrives: it sees an easy lunch."},{"id":"c8","it":"Ma anche lo smilodonte resta nel catrame!","en":"But Smilodon stays stuck in the tar too!"}]},{"type":"trap","id":"ig3a1-trap","prompt":"Guarda la trappola: tocca le quattro scene.","en":"Watch the trap: tap the four scenes.","panels":[{"pic":"🦬","it":"Il bisonte entra nel catrame.","en":"The bison walks into the tar."},{"pic":"😩","it":"Non può uscire.","en":"It can't get out."},{"pic":"🐈","it":"Arriva lo smilodonte.","en":"The Smilodon arrives."},{"pic":"⚫","it":"Anche lo smilodonte resta lì.","en":"The Smilodon stays there too."}],"done":{"it":"Una trappola per due!","en":"A trap for two!"}},{"type":"p","sentences":[{"id":"c9","it":"A La Brea gli scienziati trovano le ossa di più di duemila smilodonti.","en":"At La Brea scientists find the bones of more than two thousand Smilodons."},{"id":"c10","it":"Alcuni smilodonti hanno le ossa rotte, ma guarite.","en":"Some Smilodons have broken bones, but healed ones."},{"id":"c11","it":"Un animale ferito non può cacciare.","en":"An injured animal can't hunt."},{"id":"c12","it":"Chi gli porta il cibo?","en":"Who brings it food?"},{"id":"c13","it":"Forse il suo gruppo!","en":"Maybe its group!"},{"id":"c14","it":"Forse lo smilodonte non vive da solo, come la tigre, ma in gruppo.","en":"Maybe Smilodon doesn't live alone, like the tiger, but in a group."}]},{"type":"readmore","id":"ig3a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il catrame c'è ancora","en":"The tar is still there"},"sentences":[{"id":"ig3a1-more-1","it":"A La Brea il catrame esce ancora oggi.","en":"At La Brea tar still comes out today."},{"id":"ig3a1-more-2","it":"A volte fa grandi bolle.","en":"Sometimes it makes big bubbles."},{"id":"ig3a1-more-3","it":"Tanti anni fa i nativi americani lo usano come colla, anche per le barche.","en":"Many years ago Native Americans use it as glue, for boats too."},{"id":"ig3a1-more-4","it":"«Brea» in spagnolo vuol dire «catrame».","en":"«Brea» in Spanish means «tar»."},{"id":"ig3a1-more-5","it":"Nel 2006, vicino a La Brea, gli operai costruiscono un parcheggio.","en":"In 2006, near La Brea, workers are building a car park."},{"id":"ig3a1-more-6","it":"Sotto la terra trovano tantissimi fossili!","en":"Under the ground they find lots and lots of fossils!"},{"id":"ig3a1-more-7","it":"Mettono i fossili in ventitré grandi casse di legno.","en":"They put the fossils in twenty-three big wooden crates."},{"id":"ig3a1-more-8","it":"In una cassa c'è un mammut quasi intero: il suo nome è Zed.","en":"In one crate there's an almost complete mammoth: its name is Zed."},{"id":"ig3a1-more-9","it":"Ancora oggi le persone guardano gli scienziati al lavoro, dietro un vetro.","en":"Still today people watch the scientists at work, behind glass."},{"id":"ig3a1-more-10","it":"E a volte un piccolo insetto resta nel catrame: la trappola funziona ancora!","en":"And sometimes a little insect gets stuck in the tar: the trap still works!"}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"salta fuori",
     "en":"leaps out"
    },
    {
     "it":"a volte",
     "en":"sometimes"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g42",
    "title":"Venti centimetri, centoventi gradi: i numeri",
    "titleEn":"Twenty centimetres, a hundred and twenty degrees: numbers",
    "slides":[
     {"tab":"1","title":"Numbers in the story","sub":"venti, sessantacinque, centoventi, quattrocento, duemila","columns":[{"head":"10–100","accent":true,"rows":[{"left":"20","it":"{venti}"},{"left":"65","it":"{sessantacinque}"}]},{"head":"100+","rows":[{"left":"120","it":"{centoventi}"},{"left":"400","it":"{quattrocento}"},{"left":"2000","it":"{duemila}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig3a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g42"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig3a1-pic",
     "kind":"pickimg",
     "tags":["vocab:bocca","vocab:osso"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la bocca","en":"the mouth","options":[{"pic":"👄","ok":true,"label":"mouth"},{"pic":"🧤","label":"glove"},{"pic":"🍇","label":"grapes"},{"pic":"🛶","label":"canoe"}]},{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🎀","label":"ribbon"},{"pic":"🥕","label":"carrot"},{"pic":"📷","label":"camera"}]},{"it":"il gatto","en":"the cat","options":[{"pic":"🐈","ok":true,"label":"cat"},{"pic":"🐟","label":"fish"},{"pic":"🦆","label":"duck"},{"pic":"🐄","label":"cow"}]},{"it":"l'albero","en":"the tree","options":[{"pic":"🌳","ok":true,"label":"tree"},{"pic":"🧊","label":"ice"},{"pic":"🪣","label":"bucket"},{"pic":"🛏️","label":"bed"}]}]
    },
    {
     "id":"ig3a1-lines",
     "kind":"lines",
     "tags":["vocab:bocca","vocab:catrame"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il dente","en":"tooth"},{"it":"la bocca","en":"mouth"},{"it":"la zampa","en":"leg, paw"},{"it":"la coda","en":"tail"},{"it":"il catrame","en":"tar"}]
    },
    {
     "id":"ig3a1-num",
     "kind":"listenq",
     "tags":["grammar:g42"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta i numeri e rispondi.",
     "en":"Listen to the numbers and answer.",
     "lines":["I denti sono lunghi venti centimetri.","Il leone apre la bocca a sessantacinque gradi.","Lo smilodonte la apre a centoventi gradi.","Pesa fino a quattrocento chili."],
     "questions":[{"q":{"it":"Quanto sono lunghi i denti?","en":"How long are the teeth?"},"opts":[{"it":"venti centimetri","en":"20 cm","ok":true},{"it":"due centimetri","en":"2 cm"},{"it":"dodici centimetri","en":"12 cm"}]},{"q":{"it":"E il leone?","en":"And the lion?"},"opts":[{"it":"sessantacinque gradi","en":"65 degrees","ok":true},{"it":"centoventi gradi","en":"120 degrees"},{"it":"cinque gradi","en":"5 degrees"}]},{"q":{"it":"Quanto pesa lo smilodonte?","en":"How much does Smilodon weigh?"},"opts":[{"it":"fino a quattrocento chili","en":"up to 400 kg","ok":true},{"it":"quattro chili","en":"4 kg"},{"it":"quaranta chili","en":"40 kg"}]}]
    },
    {
     "id":"ig3a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"ig3a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Lo smilodonte è una tigre.","en":"Smilodon is a tiger.","answer":false,"why":{"it":"No: è un felino, ma non una tigre.","en":"No: it's a cat, but not a tiger."}},{"it":"Lo smilodonte vive in America.","en":"Smilodon lives in the Americas.","answer":true,"why":{"it":"Sì, dagli Stati Uniti all'Argentina.","en":"Yes, from the US to Argentina."}},{"it":"Lo smilodonte ha la coda lunga.","en":"Smilodon has a long tail.","answer":false,"why":{"it":"No: la coda è corta.","en":"No: its tail is short."}},{"it":"Apre la bocca a centoventi gradi.","en":"It opens its mouth to 120 degrees.","answer":true,"why":{"it":"Sì: quasi il doppio di un leone.","en":"Yes: almost twice as wide as a lion."}}]}
    },
    {
     "id":"ig3a1-odd",
     "kind":"odd",
     "tags":["vocab:catrame"],
     "hint":"",
     "explain":"",
     "prompt":"Quale non è un animale?",
     "en":"Which isn't an animal?",
     "odd":3,
     "items":[{"it":"il bisonte","en":"bison","pic":"🦬"},{"it":"il cavallo","en":"horse","pic":"🐎"},{"it":"il leone","en":"lion","pic":"🦁"},{"it":"il catrame","en":"tar","pic":"⚫"}],
     "why":{"it":"Il catrame non è un animale!","en":"Tar isn't an animal!"}
    },
    {
     "id":"ig3a1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Il bisonte entra nel catrame per bere.","Poi arriva lo smilodonte."],
     "questions":[{"q":{"it":"Perché il bisonte entra nel catrame?","en":"Why does the bison walk into the tar?"},"opts":[{"it":"per bere","en":"to drink","ok":true},{"it":"per dormire","en":"to sleep"},{"it":"per giocare","en":"to play"}]},{"q":{"it":"Chi arriva dopo?","en":"Who comes next?"},"opts":[{"it":"lo smilodonte","en":"Smilodon","ok":true},{"it":"un mammut","en":"a mammoth"},{"it":"un uomo","en":"a man"}]}]
    },
    {
     "id":"ig3a1-translate",
     "kind":"vocab",
     "tags":["vocab:bocca","vocab:dente"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"👄","en":"the mouth","answer":"la bocca","alt":["bocca"]},{"pic":"🦷","en":"the tooth","answer":"il dente","alt":["dente"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Il tuo animale preferito: com'è? Quanto pesa?",
    "en":"Your favourite animal: what's it like? How much does it weigh?",
    "hints":["Use numbers: how long, how heavy, how many.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Numeri","it":"venti","en":"twenty"},
     {"group":"Numeri","it":"cento","en":"a hundred"},
     {"group":"Numeri","it":"mille","en":"a thousand"},
     {"group":"Misure","it":"i chili","en":"kilos"},
     {"group":"Misure","it":"i centimetri","en":"centimetres"},
     {"group":"Misure","it":"i metri","en":"metres"}
    ],
    "frames":[
     {"it":"Il mio animale preferito è ___.","en":"My favourite animal is …","options":[["il leone","il gatto","lo smilodonte"]]},
     {"it":"Pesa ___.","en":"It weighs …","options":[["cinque chili","cento chili","quattrocento chili"]]},
     {"it":"Ha ___.","en":"It has …","options":[["quattro zampe","due denti lunghi","una coda corta"]]}
    ],
    "starter":"Il mio animale preferito è…",
    "minWords":12,
    "lessonWords":["pesa","chili","centimetri","denti","zampe"],
    "example":"Il mio animale preferito è il leone. Pesa quasi duecento chili. Ha quattro zampe forti e una coda lunga.",
    "speaking":{
     "it":"Descrivi il tuo animale a voce.",
     "en":"Describe your animal out loud."
    },
    "blocks":[
     {"type":"words","id":"ig3a1-words"},
     {"type":"exercise","ex":{"id":"ig3a1-y-build","kind":"build","tags":["grammar:g42"],"hint":"Lo smilodonte…","explain":"","en":"Smilodon weighs four hundred kilos.","tiles":["Lo","smilodonte","pesa","quattrocento","chili"],"extra":["quaranta"]}}
    ]
   },
   "funFact":{
    "title":"Il fossile della California",
    "titleEn":"California's fossil",
    "fact":"Lo smilodonte è il fossile ufficiale dello stato della California.",
    "factEn":"Smilodon is the official state fossil of California.",
    "sourceIds":["tarpits-kitty"],
    "tags":["era-glaciale"],
    "imageId":"ig-labrea"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Los Angeles, California",
    "era":"50.000 – 10.000 anni fa"
   },
   "images":[
    {
     "id":"ig-smilo",
     "src":"images/ig-smilo-87baa0.avif",
     "title":"Smilodon fatalis skeleton.jpg",
     "creator":"TheUltimateGrass",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smilodon_fatalis_skeleton.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A Smilodon skeleton with long upper canines, at the La Brea Tar Pits museum",
     "caption":"A Smilodon skeleton, La Brea.",
     "ratio":1.3333
    },
    {
     "id":"ig-labrea",
     "src":"images/ig-labrea-00b827.avif",
     "title":"LA BREA TAR PITS, LOS ANGELES.jpg",
     "creator":"JERRYE AND ROY KLOTZ MD",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LA_BREA_TAR_PITS,_LOS_ANGELES.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"The Lake Pit at La Brea, with life-size mammoth models, one stuck in the tar",
     "caption":"The Lake Pit at La Brea, Los Angeles.",
     "ratio":1.4809
    }
   ],
   "sources":[
    {
     "id":"smilodon",
     "label":"Smilodon – overview (Wikipedia, with references)",
     "url":"https://en.wikipedia.org/wiki/Smilodon",
     "note":"Not closely related to tigers; lived in the Americas; S. populator 220–436 kg; gape about 120° vs about 65° in lions; canines fragile against bone."
    },
    {
     "id":"tarpits-kitty",
     "label":"La Brea Tar Pits, «Here, Kitty, Kitty»",
     "url":"https://tarpits.org/stories/here-kitty-kitty",
     "note":"Bones of more than 2,000 Smilodon individuals; California state fossil."
    },
    {
     "id":"sciencenews-smilodon",
     "label":"Science News, «Saber-toothed cats were fierce and family-oriented»",
     "url":"https://www.sciencenews.org/article/saber-toothed-cats-fierce-family-oriented",
     "note":"Healed injuries in La Brea Smilodon bones suggest social living."
    },
    {
     "id":"project23",
     "label":"La Brea Tar Pits, «Project 23»",
     "url":"https://tarpits.org/experience-tar-pits/project-23",
     "note":"2006: 16 fossil deposits found during LACMA garage construction, boxed in 23 wooden crates; nearly complete mammoth «Zed»."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  }
 },
 "cacciatori":{
  "journey":{
   "id":"era-glaciale/cacciatori@A2",
   "lessonKey":"era-glaciale/cacciatori",
   "level":"A2",
   "minutes":20,
   "title":"I cacciatori dell'era glaciale",
   "titleEn":"Ice Age Hunters",
   "plainKickers":true,
   "labels":{
    "hook":"I cacciatori dell'era glaciale",
    "practice1":"Pattern",
    "practice2":"Ripasso: i cacciatori"
   },
   "hook":{
    "imageId":"ig-hut",
    "question":"Secondo te, dove non c'erano alberi, con che cosa costruivano le case i cacciatori?",
    "en":"Where there were no trees, what do you think the hunters built their houses with?",
    "prediction":{
     "options":[{"it":"Con le ossa di mammut","en":"With mammoth bones"},{"it":"Con il ghiaccio","en":"With ice"},{"it":"Con le pietre","en":"With stones"}],
     "answer":"With mammoth bones, probably covered with skins."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo i nostri antenati più freddolosi.",
     "en":"Hi! Today we meet our chilliest ancestors."
    },
    "warmup":[
     {"it":"la casa","en":"house"},
     {"it":"l'osso","en":"bone"},
     {"it":"l'ago","en":"needle"},
     {"it":"il fuoco","en":"fire"},
     {"it":"il colore","en":"colour"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The hunters left a pattern behind. Grab your needle."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: give someone instructions, ice age style."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the oldest needles in the world."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la casa",
     "title":"Una casa di ossa",
     "titleEn":"A House of Bones",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Gli esseri umani come noi sono arrivati in Europa circa quarantacinquemila anni fa, in piena era glaciale.","en":"Humans like us reached Europe about forty-five thousand years ago, in the middle of the ice age."},{"id":"a2","it":"Vivevano di caccia e raccolta, e si spostavano seguendo le mandrie di renne, cavalli e bisonti.","en":"They lived by hunting and gathering, and moved around following the herds of reindeer, horses and bison."},{"id":"a3","it":"D'inverno, però, serviva un riparo.","en":"In winter, though, they needed shelter."},{"id":"a4","it":"Nelle valli c'erano grotte e rocce sporgenti, ma sulle grandi pianure dell'Europa dell'est non c'erano né grotte né alberi.","en":"In the valleys there were caves and rock overhangs, but on the great plains of Eastern Europe there were neither caves nor trees."},{"id":"a5","it":"Come si costruisce una casa senza legno?","en":"How do you build a house without wood?"}]},{"type":"image","imageId":"ig-hut","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a6","it":"Nel 1965, in un villaggio dell'Ucraina, un contadino che allargava la sua cantina ha trovato una mandibola di mammut.","en":"In 1965, in a village in Ukraine, a farmer who was enlarging his cellar found a mammoth jawbone."},{"id":"a7","it":"Sotto c'erano i resti di quattro capanne rotonde, costruite quasi solo con ossa di mammut.","en":"Underneath were the remains of four round huts, built almost entirely of mammoth bones."},{"id":"a8","it":"Ogni capanna era larga cinque o sei metri.","en":"Each hut was five or six metres wide."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: no trees, so mammoth bones. Ice Age recycling."}},{"type":"hut","id":"ig4a2-hut","prompt":"Costruisci la capanna: tocca i pezzi nell'ordine giusto.","en":"Build the hut: tap the pieces in the right order.","pieces":[{"it":"le mandibole","en":"the jawbones","role":{"it":"in cerchio, alla base","en":"in a ring, at the base"}},{"it":"le ossa lunghe","en":"the long bones","role":{"it":"per le pareti","en":"for the walls"}},{"it":"le zanne","en":"the tusks","role":{"it":"per la porta","en":"for the door"}},{"it":"le pelli","en":"the skins","role":{"it":"per il tetto","en":"for the roof"}}],"wrong":{"it":"Prima la base!","en":"The base first!"},"done":{"it":"Ecco una capanna di ossa: solida, calda e un po' strana.","en":"Here's a hut of bones: solid, warm and a bit strange."}},{"type":"p","sentences":[{"id":"a9","it":"Alla base mettevano decine di mandibole, una sopra l'altra; poi ossa lunghe e zanne, e sopra, probabilmente, delle pelli.","en":"At the base they put dozens of jawbones, one on top of another; then long bones and tusks, and on top, probably, skins."},{"id":"a10","it":"Non tutte le ossa venivano da mammut cacciati: molte, forse, erano raccolte da animali morti da tempo.","en":"Not all the bones came from hunted mammoths: many, perhaps, were collected from animals long dead."},{"id":"a11","it":"Dentro e intorno alle capanne c'erano focolari, buche piene di ossa e attrezzi di pietra.","en":"In and around the huts there were hearths, pits full of bones and stone tools."},{"id":"a12","it":"Le ossa pesavano tonnellate: un lavoro enorme per un piccolo gruppo.","en":"The bones weighed tonnes: a huge job for a small group."},{"id":"a13","it":"Secondo le analisi più recenti, sono state usate circa diciottomila anni fa, nel periodo più freddo dell'era glaciale.","en":"According to the latest analyses, they were used about eighteen thousand years ago, in the coldest period of the ice age."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · gli attrezzi",
     "title":"Ago e filo",
     "titleEn":"Needle and Thread",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"A meno venti gradi, i vestiti non sono un dettaglio.","en":"At minus twenty degrees, clothes are not a detail."},{"id":"b2","it":"I cacciatori avevano bisogno di vestiti caldi, ma anche aderenti, che non facevano entrare il vento.","en":"The hunters needed warm clothes, but close-fitting ones too, that kept the wind out."},{"id":"b3","it":"Per questo una delle invenzioni più importanti dell'era glaciale è piccolissima: l'ago con la cruna.","en":"That's why one of the most important inventions of the ice age is tiny: the eyed needle."},{"id":"b4","it":"I più antichi, trovati in Siberia, hanno circa quarantamila anni; in Europa sono comparsi più tardi, circa ventiseimila anni fa.","en":"The oldest, found in Siberia, are about forty thousand years old; in Europe they appeared later, about twenty-six thousand years ago."}]},{"type":"craft","id":"ig4a2-ago","prompt":"Fai un ago: scegli il verbo giusto per ogni passo.","en":"Make a needle: choose the right verb for each step.","steps":[{"before":"","after":" un osso.","options":["Prendi","Prende","Prendere"],"answer":"Prendi","en":"Take a bone."},{"before":"","after":" una scheggia sottile.","options":["Taglia","Tagli","Tagliano"],"answer":"Taglia","en":"Cut a thin splinter."},{"before":"","after":" la punta con una pietra.","options":["Leviga","Levighi","Levigare"],"answer":"Leviga","en":"Smooth the point with a stone."},{"before":"","after":" un piccolo buco: la cruna.","options":["Fai","Fa","Fare"],"answer":"Fai","en":"Make a small hole: the eye."}],"done":{"it":"Ecco un ago. Adesso ci vuole il filo.","en":"Here's a needle. Now you need thread."}},{"type":"p","sentences":[{"id":"b5","it":"Erano d'osso, lunghi pochi centimetri, con un piccolo buco per il filo, fatto di tendini o di fibre vegetali.","en":"They were made of bone, a few centimetres long, with a small hole for the thread, made of sinew or plant fibres."},{"id":"b6","it":"Un ago era prezioso: quando si rompeva, a volte lo riparavano.","en":"A needle was precious: when it broke, they sometimes repaired it."},{"id":"b7","it":"Con ago e filo si potevano cucire pelli di renna e di volpe in giacche, pantaloni, stivali e cappucci.","en":"With needle and thread you could sew reindeer and fox skins into jackets, trousers, boots and hoods."}]},{"type":"fox","line":{"expression":"thinking","text":"Fox skins. Let's not dwell on that."}},{"type":"image","imageId":"ig-propulsore","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b8","it":"L'altra grande invenzione serviva per la caccia: il propulsore.","en":"The other great invention was for hunting: the spear-thrower."},{"id":"b9","it":"Era un bastone con un gancio in fondo: si appoggiava la lancia al gancio e la si lanciava con tutto il braccio, come una leva.","en":"It was a stick with a hook at the end: you rested the spear against the hook and threw it with your whole arm, like a lever."},{"id":"b10","it":"Così la lancia andava molto più lontano e più veloce.","en":"That way the spear went much further and faster."},{"id":"b11","it":"Con il propulsore un cacciatore poteva colpire una renna da decine di metri.","en":"With a spear-thrower a hunter could hit a reindeer from dozens of metres away."},{"id":"b12","it":"Alcuni propulsori erano piccole opere d'arte, con animali scolpiti.","en":"Some spear-throwers were little works of art, with carved animals."},{"id":"b13","it":"E l'arte, per questi cacciatori, era una cosa seria.","en":"And art, for these hunters, was serious business."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'arte",
     "title":"I colori della grotta",
     "titleEn":"The Colours of the Cave",
     "blocks":[{"type":"image","imageId":"ig-lascaux","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel 1940, in Francia, quattro ragazzi si sono calati in una buca su una collina vicino a Lascaux.","en":"In 1940, in France, four boys climbed down into a hole on a hillside near Lascaux."},{"id":"c2","it":"Dentro hanno trovato centinaia di animali dipinti: cavalli, cervi, bisonti, tori enormi.","en":"Inside they found hundreds of painted animals: horses, deer, bison, enormous bulls."},{"id":"c3","it":"Avevano circa diciassettemila anni.","en":"They were about seventeen thousand years old."}]},{"type":"p","sentences":[{"id":"c4","it":"Come lavoravano i pittori dell'era glaciale?","en":"How did ice age painters work?"},{"id":"c5","it":"Il rosso e il giallo venivano dall'ocra, una terra colorata; il nero dal carbone di legna o da un minerale scuro.","en":"Red and yellow came from ochre, a coloured earth; black from charcoal or a dark mineral."},{"id":"c6","it":"Macinavano i colori, li mescolavano con acqua o grasso e li stendevano con le dita, con pennelli di pelo, o soffiandoli con la bocca.","en":"They ground the colours, mixed them with water or fat and spread them with their fingers, with hair brushes, or by blowing them with their mouths."}]},{"type":"paint","id":"ig4a2-paint","prompt":"Dipingi il cavallo: scegli un colore, poi tocca una parte.","en":"Paint the horse: choose a colour, then tap a part.","pots":[{"id":"rossa","it":"l'ocra rossa","en":"red ochre","color":"#b3472b"},{"id":"gialla","it":"l'ocra gialla","en":"yellow ochre","color":"#d9a43b"},{"id":"nero","it":"il carbone","en":"charcoal","color":"#2a2420"}],"parts":[{"id":"corpo","it":"il corpo","en":"the body","pot":"rossa","say":{"it":"Il corpo è rosso: ci vuole l'ocra rossa.","en":"The body is red: you need red ochre."}},{"id":"pancia","it":"la pancia","en":"the belly","pot":"gialla","say":{"it":"La pancia è gialla: ci vuole l'ocra gialla.","en":"The belly is yellow: you need yellow ochre."}},{"id":"criniera","it":"la criniera","en":"the mane","pot":"nero","say":{"it":"La criniera è nera: ci vuole il carbone.","en":"The mane is black: you need charcoal."}}],"done":{"it":"Un cavallo di diciassettemila anni fa, fresco di colore.","en":"A horse from seventeen thousand years ago, freshly painted."}},{"type":"p","sentences":[{"id":"c7","it":"Lavoravano al buio, con piccole lampade di pietra piene di grasso animale, e usavano spesso le forme della roccia: una sporgenza diventava la pancia di un bisonte, una crepa la schiena di un cavallo.","en":"They worked in the dark, with small stone lamps full of animal fat, and often used the shapes of the rock: a bulge became a bison's belly, a crack a horse's back."},{"id":"c8","it":"Anche in Italia ci sono grotte così: a Levanzo, una piccola isola vicino alla Sicilia, ci sono cervi e buoi selvatici incisi nella roccia circa undicimila anni fa.","en":"There are caves like this in Italy too: on Levanzo, a small island off Sicily, there are deer and wild cattle carved into the rock about eleven thousand years ago."}]},{"type":"p","sentences":[{"id":"c9","it":"Perché dipingevano?","en":"Why did they paint?"},{"id":"c10","it":"Nessuno lo sa con certezza: forse per la caccia, forse per raccontare storie, forse per qualche rito.","en":"Nobody knows for sure: perhaps for hunting, perhaps to tell stories, perhaps for some ritual."},{"id":"c11","it":"Una cosa però è sicura: molti degli animali sulle pareti oggi non esistono più.","en":"One thing is certain, though: many of the animals on the walls no longer exist today."}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"in piena era glaciale",
     "en":"in the middle of the ice age"
    },
    {
     "it":"una cosa seria",
     "en":"serious business"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g24",
    "title":"Prendi, taglia, cuci! L'imperativo",
    "titleEn":"Take, cut, sew! The imperative",
    "slides":[
     {"tab":"1","title":"Orders to a friend (tu)","sub":"-are → -a, -ere / -ire → -i","columns":[{"head":"-are","accent":true,"rows":[{"left":"tagliare","it":"tagli{a}"},{"left":"mescolare","it":"mescol{a}"}]},{"head":"-ere / -ire","rows":[{"left":"prendere","it":"prend{i}"},{"left":"cucire","it":"cuc{i}"}]},{"head":"fare","rows":[{"left":"fare","it":"{fai}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig4a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g24"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig4a2-pic",
     "kind":"pickimg",
     "tags":["vocab:ago","vocab:fuoco"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'ago","en":"the needle","options":[{"pic":"🪡","ok":true,"label":"needle"},{"pic":"🥄","label":"spoon"},{"pic":"🎲","label":"dice"},{"pic":"🧢","label":"cap"}]},{"it":"il fuoco","en":"the fire","options":[{"pic":"🔥","ok":true,"label":"fire"},{"pic":"💧","label":"water"},{"pic":"🌙","label":"moon"},{"pic":"🍄","label":"mushroom"}]},{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🧸","label":"teddy"},{"pic":"🍬","label":"sweet"},{"pic":"📎","label":"paperclip"}]},{"it":"il pennello","en":"the brush","options":[{"pic":"🖌️","ok":true,"label":"brush"},{"pic":"🔨","label":"hammer"},{"pic":"🧹","label":"broom"},{"pic":"✂️","label":"scissors"}]}]
    },
    {
     "id":"ig4a2-lines",
     "kind":"lines",
     "tags":["vocab:capanna","vocab:lancia"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la capanna","en":"hut"},{"it":"la pelle","en":"skin, hide"},{"it":"la lancia","en":"spear"},{"it":"il propulsore","en":"spear-thrower"},{"it":"l'ocra","en":"ochre"}]
    },
    {
     "id":"ig4a2-sort",
     "kind":"sort",
     "tags":["story:part2","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ig4a2-sort","title":{"it":"Gli attrezzi","en":"The tools"},"prompt":"Per che cosa serve?","en":"What's it for?","bins":[{"id":"caccia","it":"per cacciare","en":"for hunting"},{"id":"cucire","it":"per cucire","en":"for sewing"},{"id":"dipingere","it":"per dipingere","en":"for painting"}],"items":[{"it":"la lancia","en":"the spear","bin":"caccia","why":{"it":"Con la lancia si caccia.","en":"You hunt with a spear."}},{"it":"il propulsore","en":"the spear-thrower","bin":"caccia","why":{"it":"Lancia più lontano.","en":"It throws further."}},{"it":"l'ago","en":"the needle","bin":"cucire","why":{"it":"Con l'ago si cuce.","en":"You sew with a needle."}},{"it":"il filo","en":"the thread","bin":"cucire","why":{"it":"Il filo va nella cruna.","en":"The thread goes through the eye."}},{"it":"l'ocra","en":"ochre","bin":"dipingere","why":{"it":"L'ocra è un colore.","en":"Ochre is a colour."}},{"it":"il fuoco","en":"the fire","bin":"dipingere","why":{"it":"Dal fuoco viene il carbone, per il nero.","en":"Charcoal comes from the fire, for black."}}]}
    },
    {
     "id":"ig4a2-conj",
     "kind":"conj",
     "tags":["grammar:g24"],
     "hint":"-are → -a, -ere/-ire → -i",
     "explain":"prendi, taglia, cuci, dipingi",
     "prompt":"L'imperativo con tu: completa.",
     "en":"The imperative with tu: complete.",
     "verb":{"it":"dare ordini","en":"giving orders"},
     "rows":[{"p":"prendere","a":"prendi"},{"p":"tagliare","a":"taglia"},{"p":"cucire","a":"cuci"},{"p":"dipingere","a":"dipingi"}]
    },
    {
     "id":"ig4a2-op",
     "kind":"orderpics",
     "tags":["grammar:g24","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Macina l'ocra.","pic":"🪨","label":"grind"},{"it":"Mescola con il grasso.","pic":"🥣","label":"mix"},{"it":"Prendi un pennello.","pic":"🖌️","label":"brush"},{"it":"Dipingi il cavallo.","pic":"🐎","label":"horse"}],
     "done":{"it":"Esatto: macina, mescola, prendi, dipingi.","en":"Exactly: grind, mix, take, paint."}
    },
    {
     "id":"ig4a2-chat",
     "kind":"chat",
     "tags":["grammar:g24","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ig4a2-chat","turns":[{"fox":{"it":"Arriva l'inverno e io ho solo questa vecchia pelliccia. Che cosa faccio?","en":"Winter's coming and I've only got this old fur. What do I do?"},"pick":{"before":"","after":" un ago e cuci una giacca!","words":[{"it":"Prendi"},{"it":"Prende","reply":{"it":"Prende? Chi? Sto parlando con te.","en":"Takes? Who? I'm talking to you."}},{"it":"Prendere","reply":{"it":"E poi? Dimmelo come un ordine.","en":"And then? Say it like an order."}}],"en":"Take a needle and sew a jacket!"}},{"fox":{"it":"Fatto. Ma la mia lancia non arriva mai alla renna.","en":"Done. But my spear never reaches the reindeer."},"pick":{"before":"Usa il ","after":": va più lontano.","words":[{"it":"propulsore"},{"it":"pennello","reply":{"it":"Un pennello? La renna la dipingo, non la prendo.","en":"A brush? I'd paint the reindeer, not catch it."}},{"it":"filo","reply":{"it":"Con il filo? Solo se la renna sta ferma.","en":"With thread? Only if the reindeer stands still."}}],"en":"Use the spear-thrower: it goes further."}},{"fox":{"it":"Presa! E con tutte queste ossa, adesso, che cosa ci faccio?","en":"Got it! And what do I do with all these bones now?"},"pick":{"before":"","after":" una capanna!","words":[{"it":"Costruisci"},{"it":"Costruisce","reply":{"it":"Costruisce: lui? No, tu.","en":"Builds: him? No, you."}},{"it":"Costruire","reply":{"it":"Su, un ordine vero.","en":"Come on, a proper order."}}],"en":"Build a hut!"}}],"end":{"it":"Giacca nuova, capanna di ossa. Quest'inverno lo passo al caldo.","en":"New jacket, bone hut. I'll spend this winter in the warm."}}
    },
    {
     "id":"ig4a2-build",
     "kind":"build",
     "tags":["grammar:g24"],
     "hint":"Prendi…",
     "explain":"",
     "en":"Take a needle and sew a jacket.",
     "tiles":["Prendi","un","ago","e","cuci","una","giacca"],
     "extra":["prende"]
    },
    {
     "id":"ig4a2-translate",
     "kind":"vocab",
     "tags":["vocab:ago","vocab:fuoco"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🪡","en":"the needle","answer":"l'ago","alt":["ago"]},{"pic":"🔥","en":"the fire","answer":"il fuoco","alt":["fuoco"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Insegna a un amico a fare qualcosa.",
    "en":"Teach a friend how to do something.",
    "hints":["Give instructions with the imperative: prendi, metti, mescola, aspetta.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"prendi","en":"take"},
     {"group":"Verbi","it":"metti","en":"put"},
     {"group":"Verbi","it":"mescola","en":"mix"},
     {"group":"Verbi","it":"aspetta","en":"wait"},
     {"group":"Ordine","it":"prima","en":"first"},
     {"group":"Ordine","it":"poi","en":"then"},
     {"group":"Ordine","it":"alla fine","en":"finally"}
    ],
    "frames":[
     {"it":"Prima ___.","en":"First …","options":[["prendi una tazza","accendi il fuoco","prendi un foglio"]]},
     {"it":"Poi ___.","en":"Then …","options":[["metti l'acqua","mescola bene","aspetta cinque minuti"]]},
     {"it":"Alla fine ___.","en":"Finally …","options":[["bevi il tè","mangia con calma","mostralo a tutti"]]}
    ],
    "starter":"Prima prendi…",
    "minWords":12,
    "lessonWords":["prendi","metti","mescola","poi","fai"],
    "example":"Prima prendi una tazza e metti l'acqua calda. Poi aggiungi il tè e aspetta tre minuti. Alla fine mescola e bevi con calma.",
    "speaking":{
     "it":"Spiega a voce come si fa una cosa che sai fare.",
     "en":"Explain out loud how to do something you can do."
    },
    "blocks":[
     {"type":"words","id":"ig4a2-words"},
     {"type":"exercise","ex":{"id":"ig4a2-y-build","kind":"build","tags":["grammar:g24"],"hint":"Mescola…","explain":"","en":"Mix the ochre with water.","tiles":["Mescola","l'ocra","con","l'acqua"],"extra":["mescolare"]}}
    ]
   },
   "funFact":{
    "title":"Un ago per l'inverno",
    "titleEn":"A needle for winter",
    "fact":"I più antichi aghi con la cruna, trovati in Siberia, hanno circa quarantamila anni.",
    "factEn":"The oldest eyed needles, found in Siberia, are about forty thousand years old.",
    "sourceIds":["needles-2024"],
    "tags":["era-glaciale"],
    "imageId":"ig-hut"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Mezhyrich (Ucraina) e Lascaux (Francia)",
    "era":"18.000 – 17.000 anni fa"
   },
   "images":[
    {
     "id":"ig-hut",
     "src":"images/ig-hut-fbf363.avif",
     "title":"Dwelling made with mammoth bones.jpg",
     "creator":"Momotarou2012",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Dwelling_made_with_mammoth_bones.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A museum reconstruction of a round hut built from mammoth jawbones, bones and tusks",
     "caption":"A hut of mammoth bones (reconstruction).",
     "ratio":1.3793
    },
    {
     "id":"ig-propulsore",
     "src":"images/ig-propulsore-e1deee.avif",
     "title":"Propulseur - Faon aux oiseaux.jpg",
     "creator":"Tylwyth Eldar",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Propulseur_-_Faon_aux_oiseaux.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A carved spear-thrower from the Mas d'Azil cave, decorated with a young deer",
     "caption":"A carved spear-thrower, Mas d'Azil.",
     "ratio":1.5
    },
    {
     "id":"ig-lascaux",
     "src":"images/ig-lascaux-1092a6.avif",
     "title":"Lascaux painting.jpg",
     "creator":"Prehistoric painters (photo in the public domain)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Painted aurochs, horses and deer on the wall of the Lascaux cave",
     "caption":"Paintings in the Lascaux cave.",
     "ratio":1.5254
    }
   ],
   "sources":[
    {
     "id":"mezhyrich-2025",
     "label":"Chu, Shydlovskyi & Maier, «A revised radiocarbon chronology for the mammoth bone structures at Mezhyrich», Open Research Europe (2025)",
     "url":"https://doi.org/10.12688/openreseurope.20112.1",
     "note":"Four mammoth-bone structures; the largest dates to about 18,250–17,750 years ago; found in 1965 by a farmer enlarging his cellar."
    },
    {
     "id":"needles-2024",
     "label":"Gilligan et al., «Paleolithic eyed needles and the evolution of dress», Science Advances (2024)",
     "url":"https://doi.org/10.1126/sciadv.adp2887",
     "note":"Earliest eyed needles about 40,000 years ago in Siberia; by 26,000 years ago in Europe; Homo sapiens in Europe by about 45,000 years ago."
    },
    {
     "id":"lascaux",
     "label":"Lascaux – UNESCO / overview",
     "url":"https://en.wikipedia.org/wiki/Lascaux",
     "note":"Paintings about 17,000 years old; found in 1940 by four teenagers; pigments from ochre, iron oxides, charcoal and manganese."
    },
    {
     "id":"levanzo",
     "label":"Grotta del Genovese, Levanzo",
     "url":"https://en.wikipedia.org/wiki/Grotta_del_Genovese",
     "note":"Upper Palaeolithic engravings of deer and aurochs dated to about 11,000 years ago."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  },
  "journeyA1":{
   "id":"era-glaciale/cacciatori@A1",
   "lessonKey":"era-glaciale/cacciatori",
   "level":"A1",
   "minutes":15,
   "title":"I cacciatori dell'era glaciale",
   "titleEn":"Ice Age Hunters",
   "plainKickers":true,
   "labels":{
    "hook":"I cacciatori dell'era glaciale",
    "practice1":"Pattern",
    "practice2":"Ripasso: i cacciatori"
   },
   "hook":{
    "imageId":"ig-hut",
    "question":"Nella steppa non ci sono alberi. Con che cosa fanno le case i cacciatori?",
    "en":"There are no trees on the steppe. What do the hunters make their houses with?",
    "prediction":{
     "options":[{"it":"Con le ossa di mammut","en":"With mammoth bones"},{"it":"Con il ghiaccio","en":"With ice"},{"it":"Con le pietre","en":"With stones"}],
     "answer":"With mammoth bones."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo i nostri antenati più freddolosi.",
     "en":"Hi! Today we meet our chilliest ancestors."
    },
    "warmup":[
     {"it":"la casa","en":"house"},
     {"it":"l'osso","en":"bone"},
     {"it":"l'ago","en":"needle"},
     {"it":"il fuoco","en":"fire"},
     {"it":"il colore","en":"colour"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The hunters left a pattern behind. Grab your needle."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: give someone instructions, ice age style."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the oldest needles in the world."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la casa",
     "title":"Una casa di ossa",
     "titleEn":"A House of Bones",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Quarantacinquemila anni fa arrivano in Europa uomini e donne come noi.","en":"Forty-five thousand years ago men and women like us arrive in Europe."},{"id":"a2","it":"È l'era glaciale e fa molto freddo.","en":"It's the ice age and it's very cold."},{"id":"a3","it":"Questi uomini e queste donne sono cacciatori.","en":"These men and women are hunters."},{"id":"a4","it":"Seguono gli animali: renne, cavalli e bisonti.","en":"They follow the animals: reindeer, horses and bison."},{"id":"a5","it":"D'inverno hanno bisogno di una casa.","en":"In winter they need a house."},{"id":"a6","it":"Ma nella steppa non ci sono alberi e non c'è legno.","en":"But on the steppe there are no trees and there's no wood."},{"id":"a7","it":"Come fanno?","en":"What do they do?"}]},{"type":"image","imageId":"ig-hut","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a8","it":"In Ucraina gli archeologi trovano delle capanne rotonde fatte di ossa di mammut!","en":"In Ukraine archaeologists find round huts made of mammoth bones!"},{"id":"a9","it":"Ogni capanna è larga cinque o sei metri.","en":"Each hut is five or six metres wide."},{"id":"a10","it":"Le ossa sono pesanti: è un grande lavoro!","en":"The bones are heavy: it's a big job!"}]},{"type":"fox","line":{"expression":"pleased","text":"There's your answer: mammoth bones. No trees? No problem."}},{"type":"hut","id":"ig4a1-hut","prompt":"Costruisci la capanna: tocca i pezzi nell'ordine giusto.","en":"Build the hut: tap the pieces in the right order.","pieces":[{"it":"le mandibole","en":"the jawbones","role":{"it":"sotto","en":"at the bottom"}},{"it":"le ossa lunghe","en":"the long bones","role":{"it":"per le pareti","en":"for the walls"}},{"it":"le zanne","en":"the tusks","role":{"it":"per la porta","en":"for the door"}},{"it":"le pelli","en":"the skins","role":{"it":"sopra","en":"on top"}}],"wrong":{"it":"Prima la base!","en":"The base first!"},"done":{"it":"Ecco la capanna di ossa!","en":"Here's the bone hut!"}},{"type":"p","sentences":[{"id":"a11","it":"Sotto mettono le mandibole, poi le ossa lunghe e le zanne.","en":"At the bottom they put the jawbones, then the long bones and the tusks."},{"id":"a12","it":"Sopra, forse, ci sono le pelli degli animali.","en":"On top, perhaps, there are animal skins."},{"id":"a13","it":"Dentro c'è il fuoco.","en":"Inside there's the fire."},{"id":"a14","it":"Queste capanne hanno circa diciottomila anni.","en":"These huts are about eighteen thousand years old."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · gli attrezzi",
     "title":"Ago e filo",
     "titleEn":"Needle and Thread",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Fuori fa molto freddo: meno venti gradi!","en":"Outside it's very cold: minus twenty degrees!"},{"id":"b2","it":"I cacciatori devono avere vestiti caldi.","en":"The hunters must have warm clothes."},{"id":"b3","it":"Per fare i vestiti usano le pelli degli animali.","en":"To make clothes they use animal skins."},{"id":"b4","it":"Ma come cuciono le pelli?","en":"But how do they sew the skins?"},{"id":"b5","it":"Con un ago!","en":"With a needle!"},{"id":"b6","it":"L'ago è di osso ed è piccolo, lungo pochi centimetri.","en":"The needle is made of bone and it's small, a few centimetres long."},{"id":"b7","it":"Ha un piccolo buco per il filo.","en":"It has a small hole for the thread."},{"id":"b8","it":"Il filo è fatto con i tendini degli animali.","en":"The thread is made from animal sinews."},{"id":"b9","it":"Un ago è prezioso: se si rompe, a volte lo riparano.","en":"A needle is precious: if it breaks, they sometimes repair it."}]},{"type":"craft","id":"ig4a1-ago","prompt":"Fai un ago: scegli la parola giusta.","en":"Make a needle: choose the right word.","steps":[{"before":"Devi ","after":" un osso.","options":["prendere","prendi","prende"],"answer":"prendere","en":"You must take a bone."},{"before":"Devi ","after":" un pezzo piccolo.","options":["tagliare","taglia","tagli"],"answer":"tagliare","en":"You must cut a small piece."},{"before":"Devi ","after":" la punta.","options":["fare","fai","fa"],"answer":"fare","en":"You must make the point."},{"before":"Puoi ","after":" il buco per il filo.","options":["fare","fai","faccio"],"answer":"fare","en":"You can make the hole for the thread."}],"done":{"it":"Ecco l'ago!","en":"Here's the needle!"}},{"type":"p","sentences":[{"id":"b10","it":"Con l'ago e il filo i cacciatori fanno giacche, pantaloni, stivali e cappucci.","en":"With the needle and thread the hunters make jackets, trousers, boots and hoods."}]},{"type":"fox","line":{"expression":"thinking","text":"Fox skins too. Let's move on."}},{"type":"image","imageId":"ig-propulsore","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b11","it":"Per cacciare usano una lancia.","en":"To hunt they use a spear."},{"id":"b12","it":"E per lanciare la lancia più lontano usano un bastone speciale: il propulsore.","en":"And to throw the spear further they use a special stick: the spear-thrower."},{"id":"b13","it":"Con il propulsore la lancia va lontano e veloce.","en":"With the spear-thrower the spear goes far and fast."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'arte",
     "title":"I colori della grotta",
     "titleEn":"The Colours of the Cave",
     "blocks":[{"type":"image","imageId":"ig-lascaux","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel 1940, in Francia, quattro ragazzi entrano in una grotta vicino a Lascaux.","en":"In 1940, in France, four boys go into a cave near Lascaux."},{"id":"c2","it":"Sulle pareti ci sono tanti animali dipinti: cavalli, cervi, bisonti e tori.","en":"On the walls there are lots of painted animals: horses, deer, bison and bulls."},{"id":"c3","it":"Hanno diciassettemila anni!","en":"They're seventeen thousand years old!"},{"id":"c4","it":"I pittori usano colori naturali.","en":"The painters use natural colours."},{"id":"c5","it":"Il rosso e il giallo vengono dall'ocra, una terra colorata.","en":"Red and yellow come from ochre, a coloured earth."},{"id":"c6","it":"Il nero viene dal carbone.","en":"Black comes from charcoal."}]},{"type":"paint","id":"ig4a1-paint","prompt":"Dipingi il cavallo: scegli un colore, poi tocca una parte.","en":"Paint the horse: choose a colour, then tap a part.","pots":[{"id":"rossa","it":"l'ocra rossa","en":"red ochre","color":"#b3472b"},{"id":"gialla","it":"l'ocra gialla","en":"yellow ochre","color":"#d9a43b"},{"id":"nero","it":"il carbone","en":"charcoal","color":"#2a2420"}],"parts":[{"id":"corpo","it":"il corpo","en":"the body","pot":"rossa","say":{"it":"Il corpo è rosso.","en":"The body is red."}},{"id":"pancia","it":"la pancia","en":"the belly","pot":"gialla","say":{"it":"La pancia è gialla.","en":"The belly is yellow."}},{"id":"criniera","it":"la criniera","en":"the mane","pot":"nero","say":{"it":"La criniera è nera.","en":"The mane is black."}}],"done":{"it":"Bello! Un cavallo di diciassettemila anni fa.","en":"Lovely! A horse from seventeen thousand years ago."}},{"type":"p","sentences":[{"id":"c7","it":"I pittori dipingono con le dita, con i pennelli o con la bocca: soffiano il colore sulla roccia!","en":"The painters paint with their fingers, with brushes or with their mouths: they blow the colour onto the rock!"},{"id":"c8","it":"Nella grotta è buio.","en":"In the cave it's dark."},{"id":"c9","it":"Per vedere usano piccole lampade con il grasso degli animali.","en":"To see, they use small lamps with animal fat."},{"id":"c10","it":"Anche in Italia ci sono animali sulla roccia, per esempio a Levanzo, una piccola isola vicino alla Sicilia.","en":"In Italy too there are animals on the rock, for example on Levanzo, a small island near Sicily."},{"id":"c11","it":"Perché dipingono?","en":"Why do they paint?"},{"id":"c12","it":"Non lo sappiamo.","en":"We don't know."},{"id":"c13","it":"Ma molti di questi animali oggi non ci sono più…","en":"But many of these animals aren't around any more today…"}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"avere bisogno di",
     "en":"to need"
    },
    {
     "it":"per esempio",
     "en":"for example"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g44",
    "title":"Devi cucire, puoi fare: dovere, potere, volere",
    "titleEn":"You must sew, you can make: dovere, potere, volere",
    "slides":[
     {"tab":"1","title":"Must, can, want + verb","sub":"devo / devi + infinito, posso / puoi + infinito","columns":[{"head":"dovere","accent":true,"rows":[{"left":"io","it":"{devo} cucire"},{"left":"tu","it":"{devi} cucire"}]},{"head":"potere","rows":[{"left":"io","it":"{posso} fare"},{"left":"tu","it":"{puoi} fare"}]},{"head":"volere","rows":[{"left":"io","it":"{voglio} dipingere"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig4a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g44"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig4a1-pic",
     "kind":"pickimg",
     "tags":["vocab:ago","vocab:osso"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'ago","en":"the needle","options":[{"pic":"🪡","ok":true,"label":"needle"},{"pic":"🥄","label":"spoon"},{"pic":"🎲","label":"dice"},{"pic":"🧢","label":"cap"}]},{"it":"il fuoco","en":"the fire","options":[{"pic":"🔥","ok":true,"label":"fire"},{"pic":"💧","label":"water"},{"pic":"🌙","label":"moon"},{"pic":"🍄","label":"mushroom"}]},{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🧸","label":"teddy"},{"pic":"🍬","label":"sweet"},{"pic":"📎","label":"paperclip"}]},{"it":"il pennello","en":"the brush","options":[{"pic":"🖌️","ok":true,"label":"brush"},{"pic":"🔨","label":"hammer"},{"pic":"🧹","label":"broom"},{"pic":"✂️","label":"scissors"}]}]
    },
    {
     "id":"ig4a1-lines",
     "kind":"lines",
     "tags":["vocab:capanna","vocab:ago"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la capanna","en":"hut"},{"it":"la pelle","en":"skin, hide"},{"it":"la lancia","en":"spear"},{"it":"l'ago","en":"needle"},{"it":"il colore","en":"colour"}]
    },
    {
     "id":"ig4a1-sort",
     "kind":"sort",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ig4a1-sort","title":{"it":"Colori e cose","en":"Colours and things"},"prompt":"È un colore o una cosa?","en":"Is it a colour or a thing?","bins":[{"id":"colore","it":"un colore","en":"a colour"},{"id":"cosa","it":"una cosa","en":"a thing"}],"items":[{"it":"rosso","en":"red","bin":"colore","why":{"it":"Rosso è un colore.","en":"Red is a colour."}},{"it":"giallo","en":"yellow","bin":"colore","why":{"it":"Giallo è un colore.","en":"Yellow is a colour."}},{"it":"nero","en":"black","bin":"colore","why":{"it":"Nero è un colore.","en":"Black is a colour."}},{"it":"l'ocra","en":"ochre","bin":"cosa","why":{"it":"L'ocra è una terra.","en":"Ochre is an earth."}},{"it":"il carbone","en":"charcoal","bin":"cosa","why":{"it":"Il carbone fa il nero.","en":"Charcoal makes black."}},{"it":"l'osso","en":"the bone","bin":"cosa","why":{"it":"Con l'osso fai l'ago.","en":"You make the needle with the bone."}}]}
    },
    {
     "id":"ig4a1-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale non è un animale?",
     "en":"Which isn't an animal?",
     "odd":3,
     "items":[{"it":"la renna","en":"reindeer","pic":"🦌"},{"it":"il cavallo","en":"horse","pic":"🐎"},{"it":"il bisonte","en":"bison","pic":"🦬"},{"it":"il pennello","en":"brush","pic":"🖌️"}],
     "why":{"it":"Il pennello non è un animale!","en":"A brush isn't an animal!"}
    },
    {
     "id":"ig4a1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Il rosso viene dall'ocra.","Il nero viene dal carbone.","I pittori usano anche la bocca."],
     "questions":[{"q":{"it":"Da dove viene il nero?","en":"Where does black come from?"},"opts":[{"it":"dal carbone","en":"from charcoal","ok":true},{"it":"dall'ocra","en":"from ochre"},{"it":"dalla neve","en":"from snow"}]},{"q":{"it":"Con che cosa dipingono anche?","en":"What else do they paint with?"},"opts":[{"it":"con la bocca","en":"with their mouths","ok":true},{"it":"con i piedi","en":"with their feet"},{"it":"con il ghiaccio","en":"with ice"}]}]
    },
    {
     "id":"ig4a1-chat",
     "kind":"chat",
     "tags":["grammar:g44","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ig4a1-chat","turns":[{"fox":{"it":"Brr! Fa freddo. Che cosa devo fare?","en":"Brr! It's cold. What must I do?"},"pick":{"before":"","after":" cucire una giacca calda.","words":[{"it":"Devi"},{"it":"Devo","reply":{"it":"Devo è io. Qui parli a me.","en":"Devo is I. Here you're talking to me."}},{"it":"Deve","reply":{"it":"Deve è lui o lei.","en":"Deve is he or she."}}],"en":"You must sew a warm jacket."}},{"fox":{"it":"Ma io non ho un ago!","en":"But I haven't got a needle!"},"pick":{"before":"Puoi fare un ago con un ","after":".","words":[{"it":"osso"},{"it":"gelato","reply":{"it":"Un ago di gelato? Si scioglie.","en":"A needle made of ice cream? It melts."}},{"it":"fiore","reply":{"it":"Un ago di fiore? Troppo morbido.","en":"A needle made of a flower? Too soft."}}],"en":"You can make a needle from a bone."}},{"fox":{"it":"Adesso voglio dipingere un cavallo rosso. Che cosa uso?","en":"Now I want to paint a red horse. What do I use?"},"pick":{"before":"Puoi usare l'","after":".","words":[{"it":"ocra"},{"it":"carbone","reply":{"it":"Il carbone fa il nero, non il rosso.","en":"Charcoal makes black, not red."}},{"it":"neve","reply":{"it":"Con la neve? Un cavallo bianco… e bagnato.","en":"With snow? A white horse… and a wet one."}}],"en":"You can use ochre."}}],"end":{"it":"Ocra rossa, cavallo rosso. Sono un artista dell'era glaciale!","en":"Red ochre, red horse. I'm an ice age artist!"}}
    },
    {
     "id":"ig4a1-translate",
     "kind":"vocab",
     "tags":["vocab:ago","vocab:osso"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🪡","en":"the needle","answer":"l'ago","alt":["ago"]},{"pic":"🦴","en":"the bone","answer":"l'osso","alt":["osso"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa devi fare quando fa freddo?",
    "en":"What do you have to do when it's cold?",
    "hints":["Use devo, posso and voglio + a verb.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"devo","en":"I must"},
     {"group":"Verbi","it":"posso","en":"I can"},
     {"group":"Verbi","it":"voglio","en":"I want"},
     {"group":"Vestiti","it":"la giacca","en":"jacket"},
     {"group":"Vestiti","it":"gli stivali","en":"boots"},
     {"group":"Vestiti","it":"il cappuccio","en":"hood"}
    ],
    "frames":[
     {"it":"Quando fa freddo, devo ___.","en":"When it's cold, I must …","options":[["mettere la giacca","chiudere la finestra","accendere il fuoco"]]},
     {"it":"Posso ___.","en":"I can …","options":[["bere un tè caldo","stare a casa","leggere un libro"]]},
     {"it":"Voglio ___.","en":"I want …","options":[["stare al caldo","dormire","mangiare una zuppa"]]}
    ],
    "starter":"Quando fa freddo, devo…",
    "minWords":12,
    "lessonWords":["devo","posso","voglio","freddo","giacca"],
    "example":"Quando fa freddo, devo mettere la giacca e gli stivali. Posso bere un tè caldo. Voglio stare al caldo, vicino al fuoco.",
    "speaking":{
     "it":"Racconta a voce che cosa fai quando fa freddo.",
     "en":"Say out loud what you do when it's cold."
    },
    "blocks":[
     {"type":"words","id":"ig4a1-words"},
     {"type":"exercise","ex":{"id":"ig4a1-y-build","kind":"build","tags":["grammar:g44"],"hint":"D'inverno devo…","explain":"","en":"In winter I must put on my jacket.","tiles":["D'inverno","devo","mettere","la","giacca"],"extra":["metto"]}}
    ]
   },
   "funFact":{
    "title":"Un ago per l'inverno",
    "titleEn":"A needle for winter",
    "fact":"I più antichi aghi con la cruna, trovati in Siberia, hanno circa quarantamila anni.",
    "factEn":"The oldest eyed needles, found in Siberia, are about forty thousand years old.",
    "sourceIds":["needles-2024"],
    "tags":["era-glaciale"],
    "imageId":"ig-hut"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Mezhyrich (Ucraina) e Lascaux (Francia)",
    "era":"18.000 – 17.000 anni fa"
   },
   "images":[
    {
     "id":"ig-hut",
     "src":"images/ig-hut-fbf363.avif",
     "title":"Dwelling made with mammoth bones.jpg",
     "creator":"Momotarou2012",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Dwelling_made_with_mammoth_bones.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A museum reconstruction of a round hut built from mammoth jawbones, bones and tusks",
     "caption":"A hut of mammoth bones (reconstruction).",
     "ratio":1.3793
    },
    {
     "id":"ig-propulsore",
     "src":"images/ig-propulsore-e1deee.avif",
     "title":"Propulseur - Faon aux oiseaux.jpg",
     "creator":"Tylwyth Eldar",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Propulseur_-_Faon_aux_oiseaux.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A carved spear-thrower from the Mas d'Azil cave, decorated with a young deer",
     "caption":"A carved spear-thrower, Mas d'Azil.",
     "ratio":1.5
    },
    {
     "id":"ig-lascaux",
     "src":"images/ig-lascaux-1092a6.avif",
     "title":"Lascaux painting.jpg",
     "creator":"Prehistoric painters (photo in the public domain)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Painted aurochs, horses and deer on the wall of the Lascaux cave",
     "caption":"Paintings in the Lascaux cave.",
     "ratio":1.5254
    }
   ],
   "sources":[
    {
     "id":"mezhyrich-2025",
     "label":"Chu, Shydlovskyi & Maier, «A revised radiocarbon chronology for the mammoth bone structures at Mezhyrich», Open Research Europe (2025)",
     "url":"https://doi.org/10.12688/openreseurope.20112.1",
     "note":"Four mammoth-bone structures; the largest dates to about 18,250–17,750 years ago; found in 1965 by a farmer enlarging his cellar."
    },
    {
     "id":"needles-2024",
     "label":"Gilligan et al., «Paleolithic eyed needles and the evolution of dress», Science Advances (2024)",
     "url":"https://doi.org/10.1126/sciadv.adp2887",
     "note":"Earliest eyed needles about 40,000 years ago in Siberia; by 26,000 years ago in Europe; Homo sapiens in Europe by about 45,000 years ago."
    },
    {
     "id":"lascaux",
     "label":"Lascaux – UNESCO / overview",
     "url":"https://en.wikipedia.org/wiki/Lascaux",
     "note":"Paintings about 17,000 years old; found in 1940 by four teenagers; pigments from ochre, iron oxides, charcoal and manganese."
    },
    {
     "id":"levanzo",
     "label":"Grotta del Genovese, Levanzo",
     "url":"https://en.wikipedia.org/wiki/Grotta_del_Genovese",
     "note":"Upper Palaeolithic engravings of deer and aurochs dated to about 11,000 years ago."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  }
 },
 "fine":{
  "journey":{
   "id":"era-glaciale/fine@A2",
   "lessonKey":"era-glaciale/fine",
   "level":"A2",
   "minutes":20,
   "title":"La fine dei giganti",
   "titleEn":"The End of the Giants",
   "plainKickers":true,
   "labels":{
    "hook":"La fine dei giganti",
    "practice1":"Pattern",
    "practice2":"Ripasso: la fine dei giganti"
   },
   "hook":{
    "imageId":"ig-giza",
    "question":"Secondo te, quando in Egitto costruivano le piramidi, c'erano ancora mammut vivi?",
    "en":"Do you think there were still living mammoths when the pyramids were being built in Egypt?",
    "prediction":{
     "options":[{"it":"Sì, su un'isola","en":"Yes, on an island"},{"it":"No, erano già scomparsi","en":"No, they'd already gone"},{"it":"Sì, in Egitto","en":"Yes, in Egypt"}],
     "answer":"Yes: on Wrangel Island, in the Arctic, mammoths lived until about 4,000 years ago; the Great Pyramid dates from around 2560 BC."
    },
    "intro":{
     "it":"Ciao! Ultima puntata. Porta un fazzoletto: finisce male, ma non subito.",
     "en":"Hi! Last episode. Bring a tissue: it ends badly, but not straight away."
    },
    "warmup":[
     {"it":"il caldo","en":"warmth, heat"},
     {"it":"l'isola","en":"island"},
     {"it":"il bosco","en":"forest"},
     {"it":"la piramide","en":"pyramid"},
     {"it":"il futuro","en":"future"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The giants left one last pattern. Let's read it before it melts."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you think will happen."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: pyramids and mammoths, same planet, same time."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il caldo",
     "title":"Il grande disgelo",
     "titleEn":"The Great Thaw",
     "blocks":[{"type":"image","imageId":"ig-rhino","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Circa diciannovemila anni fa il clima ha cominciato a cambiare.","en":"About nineteen thousand years ago the climate began to change."},{"id":"a2","it":"Piano piano faceva più caldo e le grandi calotte di ghiaccio si scioglievano.","en":"Little by little it got warmer and the great ice sheets were melting."},{"id":"a3","it":"In certi secoli il clima è cambiato in fretta, anche di parecchi gradi.","en":"In some centuries the climate changed quickly, by several degrees."},{"id":"a4","it":"L'acqua tornava al mare, e il mare saliva: in certi periodi anche più di un metro ogni cento anni.","en":"The water went back to the sea, and the sea rose: at times by more than a metre every hundred years."}]},{"type":"sealevel","id":"ig5a2-sea","prompt":"Sciogli il ghiaccio e guarda la pianura.","en":"Melt the ice and watch the plain.","button":{"it":"Sciogli il ghiaccio","en":"Melt the ice"},"steps":[{"it":"Meno ottanta metri.","en":"Minus eighty metres."},{"it":"Meno quaranta metri.","en":"Minus forty metres."},{"it":"Zero: il mare di oggi.","en":"Zero: today's sea."}],"reverse":true,"done":{"it":"Addio, pianura. Benvenuto, Adriatico.","en":"Goodbye, plain. Welcome, Adriatic."}},{"type":"p","sentences":[{"id":"a5","it":"La pianura dell'Adriatico è finita sott'acqua, la Gran Bretagna è diventata un'isola e il ponte tra la Siberia e l'Alaska è sparito.","en":"The Adriatic plain ended up under water, Britain became an island and the bridge between Siberia and Alaska disappeared."},{"id":"a6","it":"Circa dodicimila anni fa l'ultima fase fredda era finita.","en":"About twelve thousand years ago the last cold phase was over."},{"id":"a7","it":"I ghiacciai delle Alpi si sono ritirati nelle valli, e dove c'era il ghiaccio sono rimasti laghi e boschi.","en":"The Alpine glaciers retreated into the valleys, and where there had been ice, lakes and forests were left."},{"id":"a8","it":"Gli animali del freddo, come la renna e il bue muschiato, si sono spostati verso nord.","en":"Cold-loving animals, like the reindeer and the musk ox, moved north."}]},{"type":"p","sentences":[{"id":"a9","it":"Con il caldo arrivavano i boschi, e la steppa, il grande prato dei mammut, diventava sempre più piccola.","en":"With the warmth came forests, and the steppe, the mammoths' great meadow, kept shrinking."},{"id":"a10","it":"In pochi millenni, in Europa, in Asia e in America, sono scomparsi quasi tutti i grandi animali: il mammut, il rinoceronte lanoso, lo smilodonte, il bradipo gigante.","en":"Within a few thousand years, in Europe, Asia and America, almost all the big animals disappeared: the mammoth, the woolly rhino, Smilodon, the giant ground sloth."},{"id":"a11","it":"Perché?","en":"Why?"},{"id":"a12","it":"È una delle domande più discusse della paleontologia.","en":"It's one of the most debated questions in palaeontology."}]},{"type":"fox","line":{"expression":"wink","text":"Warmer weather, fewer giants. And then there's us."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i sospettati",
     "title":"Clima o cacciatori?",
     "titleEn":"Climate or Hunters?",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Ci sono due sospettati principali.","en":"There are two main suspects."},{"id":"b2","it":"Il primo è il clima: con il caldo, l'ambiente dei mammut si è ridotto moltissimo, e gli animali sono rimasti in piccoli gruppi isolati.","en":"The first is the climate: with the warmth, the mammoths' habitat shrank enormously, and the animals were left in small, isolated groups."},{"id":"b3","it":"Il secondo siamo noi.","en":"The second is us."},{"id":"b4","it":"Per capire chi ha ragione, gli scienziati confrontano le date: quando un animale scompare e quando arrivano gli esseri umani.","en":"To work out who's right, scientists compare dates: when an animal disappears and when humans arrive."},{"id":"b5","it":"Non è facile, perché le ossa sono poche e le date non sono sempre precise.","en":"It isn't easy, because there are few bones and the dates aren't always precise."},{"id":"b6","it":"Gli esseri umani erano ormai quasi dappertutto, cacciavano bene e in America sono arrivati proprio mentre i grandi animali cominciavano a sparire.","en":"Humans were by now almost everywhere, they hunted well, and they reached America just as the big animals were starting to disappear."},{"id":"b7","it":"Una femmina di mammut aveva un piccolo ogni quattro o cinque anni: per una specie così lenta, anche poca caccia poteva essere troppa.","en":"A female mammoth had a calf every four or five years: for such a slow species, even a little hunting could be too much."}]},{"type":"suspects","id":"ig5a2-sus","prompt":"L'indagine: metti ogni indizio sotto il suo sospettato.","en":"The investigation: put each clue under its suspect.","bins":[{"id":"clima","it":"il clima","en":"the climate","pic":"🌡️"},{"id":"cacciatori","it":"i cacciatori","en":"the hunters","pic":"🏹"}],"cards":[{"it":"La steppa diventa un bosco.","en":"The steppe turns into forest.","bin":"clima"},{"it":"Punte di lancia vicino alle ossa.","en":"Spear points next to the bones.","bin":"cacciatori"},{"it":"Gruppi piccoli e isolati.","en":"Small, isolated groups.","bin":"clima"},{"it":"Gli animali spariscono quando arrivano gli esseri umani.","en":"The animals vanish when humans arrive.","bin":"cacciatori"}],"done":{"it":"Colpevoli? Probabilmente tutti e due.","en":"Guilty? Probably both."}},{"type":"useful","id":"ig5a2-u-ragione","it":"Secondo me hai ragione, ma non del tutto.","en":"I think you're right, but not completely.","when":"When you half agree in a discussion.","note":"«Avere ragione» = to be right."},{"type":"p","sentences":[{"id":"b8","it":"Oggi molti scienziati danno una risposta doppia: il clima ha indebolito i giganti, e la caccia ha dato il colpo finale.","en":"Today many scientists give a double answer: the climate weakened the giants, and hunting dealt the final blow."},{"id":"b9","it":"Lo confermano le isole lontane, dove gli esseri umani sono arrivati molto tardi.","en":"Remote islands, which humans reached very late, bear this out."},{"id":"b10","it":"Su queste isole i mammut sono sopravvissuti molto più a lungo: sull'isola di Saint Paul, in Alaska, fino a circa cinquemilaseicento anni fa.","en":"On those islands mammoths survived much longer: on St Paul Island, in Alaska, until about 5,600 years ago."},{"id":"b11","it":"E su un'altra isola, ancora più a nord, ancora di più.","en":"And on another island, further north still, even longer."}]},{"type":"fox","line":{"expression":"wink","text":"Climate or hunters? In detective films, it's usually both."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'ultima isola",
     "title":"Gli ultimi mammut",
     "titleEn":"The Last Mammoths",
     "blocks":[{"type":"image","imageId":"ig-wrangel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"L'isola di Wrangel è un pezzo di tundra nel mar Glaciale Artico, a nord della Siberia.","en":"Wrangel Island is a piece of tundra in the Arctic Ocean, north of Siberia."},{"id":"c2","it":"È un po' più piccola della Corsica, e oggi ci vivono orsi polari, trichechi e buoi muschiati, ma quasi nessun essere umano.","en":"It's a little smaller than Corsica, and today polar bears, walruses and musk oxen live there, but almost no humans."},{"id":"c3","it":"Circa diecimila anni fa, quando il mare è salito, un piccolo gruppo di mammut è rimasto chiuso lì.","en":"About ten thousand years ago, when the sea rose, a small group of mammoths was trapped there."},{"id":"c4","it":"Forse erano meno di dieci.","en":"Maybe there were fewer than ten."},{"id":"c5","it":"Eppure non sono scomparsi subito: in poche generazioni sono diventati qualche centinaio e sono vissuti sull'isola per altri seimila anni.","en":"And yet they didn't die out straight away: within a few generations there were a few hundred of them, and they lived on the island for another six thousand years."},{"id":"c6","it":"Gli ultimi sono morti circa quattromila anni fa.","en":"The last ones died about four thousand years ago."}]},{"type":"image","imageId":"ig-giza","float":"left","size":"small"},{"type":"p","sentences":[{"id":"c7","it":"Facciamo un confronto: la Grande Piramide di Giza è stata costruita intorno al 2560 avanti Cristo, circa quattromilacinquecento anni fa.","en":"Let's compare: the Great Pyramid of Giza was built around 2560 BC, about four and a half thousand years ago."},{"id":"c8","it":"Quindi, mentre in Egitto si costruivano le piramidi, a Wrangel pascolavano ancora i mammut.","en":"So while the pyramids were going up in Egypt, mammoths were still grazing on Wrangel."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: pyramids and mammoths at the same time. Just not in the same place."}},{"type":"timeline","id":"ig5a2-time","prompt":"La linea del tempo: metti le carte in ordine, dalla più antica.","en":"The timeline: put the cards in order, oldest first.","events":[{"it":"Lyuba","en":"Lyuba","when":{"it":"quarantaduemila anni fa","en":"42,000 years ago"},"years":42000,"pic":"🦣"},{"it":"la fine dell'era glaciale","en":"the end of the ice age","when":{"it":"dodicimila anni fa","en":"12,000 years ago"},"years":12000,"pic":"🧊"},{"it":"la Grande Piramide","en":"the Great Pyramid","when":{"it":"quattromilacinquecento anni fa","en":"4,500 years ago"},"years":4500,"pic":"🔺"},{"it":"gli ultimi mammut","en":"the last mammoths","when":{"it":"quattromila anni fa","en":"4,000 years ago"},"years":4000,"pic":"🏝️"}],"done":{"it":"Prima la piramide, poi l'ultimo mammut.","en":"First the pyramid, then the last mammoth."}},{"type":"p","sentences":[{"id":"c9","it":"Perché sono scomparsi anche loro?","en":"Why did they disappear too?"},{"id":"c10","it":"Non lo sappiamo con certezza.","en":"We don't know for sure."},{"id":"c11","it":"I loro geni non erano così rovinati come si pensava; forse è stata una malattia, forse un inverno terribile.","en":"Their genes weren't as damaged as people thought; perhaps it was a disease, perhaps a terrible winter."},{"id":"c12","it":"Gli esseri umani, a quanto sembra, sono arrivati sull'isola solo dopo.","en":"Humans, it seems, only reached the island afterwards."},{"id":"c13","it":"E oggi c'è chi vuole riportare il mammut in vita.","en":"And today there are people who want to bring the mammoth back to life."}]},{"type":"readmore","id":"ig5a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il ritorno del mammut?","en":"The return of the mammoth?"},"sentences":[{"id":"ig5a2-more-1","it":"Un'azienda americana sta lavorando a un progetto incredibile: riportare in vita il mammut.","en":"An American company is working on an incredible project: bringing the mammoth back to life."},{"id":"ig5a2-more-2","it":"Non con un mammut vero, però.","en":"Not with a real mammoth, though."},{"id":"ig5a2-more-3","it":"Gli scienziati prendono le cellule di un elefante asiatico, il parente più stretto del mammut, e cambiano alcuni geni: quelli del pelo lungo, del grasso, delle orecchie piccole.","en":"Scientists take cells from an Asian elephant, the mammoth's closest relative, and change some genes: those for long hair, fat, small ears."},{"id":"ig5a2-more-4","it":"Nel 2025 hanno presentato un primo risultato: dei topi con un pelo lungo e morbido, quasi da mammut.","en":"In 2025 they presented a first result: mice with long, soft, almost mammoth-like hair."},{"id":"ig5a2-more-5","it":"Se tutto andrà bene, un'elefantessa partorirà un cucciolo «mammutizzato».","en":"If all goes well, an elephant will give birth to a «mammothified» calf."},{"id":"ig5a2-more-6","it":"La gravidanza di un elefante dura quasi due anni, e la data è già stata rimandata: prima si parlava del 2028, ora dei primi anni Trenta.","en":"An elephant pregnancy lasts almost two years, and the date has already slipped: first it was 2028, now the early 2030s."},{"id":"ig5a2-more-7","it":"Ma sarà davvero un mammut?","en":"But will it really be a mammoth?"},{"id":"ig5a2-more-8","it":"Molti scienziati dicono di no: sarà un elefante con qualche caratteristica del mammut.","en":"Many scientists say no: it will be an elephant with a few mammoth traits."},{"id":"ig5a2-more-9","it":"E ci sono altre domande.","en":"And there are other questions."},{"id":"ig5a2-more-10","it":"Dove vivrà?","en":"Where will it live?"},{"id":"ig5a2-more-11","it":"Chi gli insegnerà a essere un mammut?","en":"Who will teach it to be a mammoth?"},{"id":"ig5a2-more-12","it":"Ed è giusto usare gli elefanti, che sono in pericolo, per un esperimento così?","en":"And is it right to use elephants, which are endangered, for an experiment like this?"},{"id":"ig5a2-more-13","it":"Forse lo scopriremo presto.","en":"Perhaps we'll find out soon."}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"piano piano",
     "en":"little by little"
    },
    {
     "it":"avere ragione",
     "en":"to be right"
    },
    {
     "it":"riportare in vita",
     "en":"to bring back to life"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g18",
    "title":"Nascerà, vivrà: il futuro",
    "titleEn":"Will be born, will live: the future",
    "slides":[
     {"tab":"1","title":"What will happen","sub":"infinitive minus -e + -ò, -ai, -à, -emo, -ete, -anno","columns":[{"head":"-ere","accent":true,"rows":[{"left":"nascere","it":"nascer{à}"},{"left":"vivere","it":"viv{rà}"}]},{"head":"-ire","rows":[{"left":"scoprire","it":"scopri{ranno}"}]},{"head":"essere","rows":[{"left":"lui / lei","it":"{sarà}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig5a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g18"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig5a2-pic",
     "kind":"pickimg",
     "tags":["vocab:isola","vocab:bosco"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'isola","en":"the island","options":[{"pic":"🏝️","ok":true,"label":"island"},{"pic":"🚪","label":"door"},{"pic":"🍰","label":"cake"},{"pic":"🧲","label":"magnet"}]},{"it":"il bosco","en":"the forest","options":[{"pic":"🌲","ok":true,"label":"forest"},{"pic":"🌊","label":"sea"},{"pic":"🎺","label":"trumpet"},{"pic":"🥚","label":"egg"}]},{"it":"il sole","en":"the sun","options":[{"pic":"☀️","ok":true,"label":"sun"},{"pic":"❄️","label":"snow"},{"pic":"🧤","label":"glove"},{"pic":"🪨","label":"rock"}]},{"it":"la tempesta","en":"the storm","options":[{"pic":"⛈️","ok":true,"label":"storm"},{"pic":"🌈","label":"rainbow"},{"pic":"🍯","label":"honey"},{"pic":"🎁","label":"present"}]}]
    },
    {
     "id":"ig5a2-lines",
     "kind":"lines",
     "tags":["vocab:bosco","vocab:scomparire"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"sciogliersi","en":"to melt"},{"it":"salire","en":"to rise"},{"it":"scomparire","en":"to disappear"},{"it":"sopravvivere","en":"to survive"},{"it":"il bosco","en":"forest"}]
    },
    {
     "id":"ig5a2-sort",
     "kind":"sort",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ig5a2-sort","title":{"it":"Clima o cacciatori?","en":"Climate or hunters?"},"prompt":"Di chi è la colpa?","en":"Whose fault is it?","bins":[{"id":"clima","it":"il clima","en":"the climate"},{"id":"cacciatori","it":"i cacciatori","en":"the hunters"}],"items":[{"it":"Fa più caldo.","en":"It's getting warmer.","bin":"clima","why":{"it":"Il caldo è il clima.","en":"Warmth is climate."}},{"it":"Ci sono punte di lancia vicino alle ossa.","en":"There are spear points near the bones.","bin":"cacciatori","why":{"it":"Le lance sono dei cacciatori.","en":"Spears belong to hunters."}},{"it":"La steppa diventa un bosco.","en":"The steppe becomes forest.","bin":"clima","why":{"it":"Meno erba per i mammut.","en":"Less grass for mammoths."}},{"it":"Gli animali spariscono quando arrivano gli esseri umani.","en":"Animals vanish when humans arrive.","bin":"cacciatori","why":{"it":"Coincidenza? Forse no.","en":"Coincidence? Maybe not."}}]}
    },
    {
     "id":"ig5a2-num",
     "kind":"listenq",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["L'ultima fase fredda è finita dodicimila anni fa.","Sull'isola di Saint Paul i mammut sono vissuti fino a cinquemilaseicento anni fa.","Gli ultimi mammut sono morti quattromila anni fa."],
     "questions":[{"q":{"it":"Quando è finita l'ultima fase fredda?","en":"When did the last cold phase end?"},"opts":[{"it":"dodicimila anni fa","en":"12,000 years ago","ok":true},{"it":"duemila anni fa","en":"2,000 years ago"},{"it":"ventimila anni fa","en":"20,000 years ago"}]},{"q":{"it":"Fino a quando a Saint Paul?","en":"Until when on St Paul?"},"opts":[{"it":"cinquemilaseicento anni fa","en":"5,600 years ago","ok":true},{"it":"seicento anni fa","en":"600 years ago"},{"it":"cinquantamila anni fa","en":"50,000 years ago"}]},{"q":{"it":"Quando sono morti gli ultimi mammut?","en":"When did the last mammoths die?"},"opts":[{"it":"quattromila anni fa","en":"4,000 years ago","ok":true},{"it":"quattrocento anni fa","en":"400 years ago"},{"it":"quarantamila anni fa","en":"40,000 years ago"}]}]
    },
    {
     "id":"ig5a2-fut",
     "kind":"transform",
     "tags":["grammar:g18"],
     "hint":"The future: -rò, -rai, -rà, -remo, -rete, -ranno.",
     "explain":"nascerà, vivrà, scopriranno: the future.",
     "prompt":"Dal presente al futuro.",
     "en":"From the present to the future.",
     "items":[{"from":{"it":"Il cucciolo nasce.","en":"The calf is born."},"before":"Forse un giorno il cucciolo ","after":".","options":["nascerà","nasce","nasceva"],"answer":"nascerà","en":"Maybe one day the calf will be born."},{"from":{"it":"Dove vive?","en":"Where does it live?"},"before":"Dove ","after":" il nuovo mammut?","options":["vivrà","viverà","viveva"],"answer":"vivrà","en":"Where will the new mammoth live?"},{"from":{"it":"Gli scienziati scoprono la risposta.","en":"Scientists find the answer."},"before":"Gli scienziati ","after":" la risposta.","options":["scopriranno","scoprono","scoprivano"],"answer":"scopriranno","en":"Scientists will find the answer."}]
    },
    {
     "id":"ig5a2-tf",
     "kind":"truefalse",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"ig5a2-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il mammut era molto più grande di un elefante.","en":"The mammoth was much bigger than an elephant.","answer":false,"why":{"it":"No: era alto più o meno come un elefante africano.","en":"No: it was about as tall as an African elephant."}},{"it":"Lo smilodonte viveva in America.","en":"Smilodon lived in the Americas.","answer":true,"why":{"it":"Sì, dagli Stati Uniti all'Argentina.","en":"Yes, from the US to Argentina."}},{"it":"Le capanne dell'Ucraina erano di legno.","en":"The Ukrainian huts were made of wood.","answer":false,"why":{"it":"No: erano di ossa di mammut.","en":"No: they were made of mammoth bones."}},{"it":"Gli ultimi mammut vivevano su un'isola.","en":"The last mammoths lived on an island.","answer":true,"why":{"it":"Sì: l'isola di Wrangel.","en":"Yes: Wrangel Island."}}]}
    },
    {
     "id":"ig5a2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"A Wrangel i mammut sono ___ per seimila anni. Gli ultimi sono ___ quattromila anni fa, dopo la ___ di Giza.",
     "answers":[["vissuti"],["morti"],["piramide"]],
     "extra":["nati","isola"],
     "done":{"it":"Esatto: piramide prima, ultimo mammut dopo.","en":"Exactly: pyramid first, last mammoth after."}
    },
    {
     "id":"ig5a2-translate",
     "kind":"vocab",
     "tags":["vocab:isola","vocab:bosco"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🏝️","en":"the island","answer":"l'isola","alt":["isola"]},{"pic":"🌲","en":"the forest","answer":"il bosco","alt":["bosco"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Secondo te, tra cinquant'anni vedremo un mammut? Ti piacerebbe?",
    "en":"Do you think we'll see a mammoth in fifty years? Would you like that?",
    "hints":["Use the future to predict: vedremo, sarà, vivrà, andrò.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Futuro","it":"sarà","en":"it will be"},
     {"group":"Futuro","it":"vivrà","en":"it will live"},
     {"group":"Futuro","it":"vedremo","en":"we will see"},
     {"group":"Futuro","it":"andrò","en":"I will go"},
     {"group":"Opinioni","it":"secondo me","en":"in my opinion"},
     {"group":"Opinioni","it":"forse","en":"maybe"}
    ],
    "frames":[
     {"it":"Tra cinquant'anni ___.","en":"In fifty years …","options":[["vedremo un mammut","non ci saranno mammut","ci sarà un mammut in uno zoo"]]},
     {"it":"Secondo me il nuovo mammut ___.","en":"In my opinion the new mammoth …","options":[["vivrà in Siberia","sarà solo un elefante peloso","avrà freddo"]]},
     {"it":"Io ___.","en":"I …","options":[["andrò a vederlo","non andrò a vederlo","aspetterò e vedrò"]]}
    ],
    "starter":"Tra cinquant'anni…",
    "minWords":12,
    "lessonWords":["sarà","vivrà","vedremo","forse","secondo me"],
    "example":"Tra cinquant'anni forse vedremo un mammut. Secondo me sarà un elefante con il pelo lungo e vivrà in Siberia. Io andrò a vederlo, ma con una sciarpa.",
    "speaking":{
     "it":"Racconta a voce che cosa succederà, secondo te.",
     "en":"Say out loud what you think will happen."
    },
    "blocks":[
     {"type":"words","id":"ig5a2-words"},
     {"type":"exercise","ex":{"id":"ig5a2-y-build","kind":"build","tags":["grammar:g18"],"hint":"Forse un giorno…","explain":"","en":"Maybe one day a mammoth will be born.","tiles":["Forse","un","giorno","nascerà","un","mammut"],"extra":["nasce"]}}
    ]
   },
   "funFact":{
    "title":"Piramidi e mammut",
    "titleEn":"Pyramids and mammoths",
    "fact":"Quando in Egitto c'era già la Grande Piramide, sull'isola di Wrangel pascolavano ancora i mammut.",
    "factEn":"When the Great Pyramid was already standing in Egypt, mammoths were still grazing on Wrangel Island.",
    "sourceIds":["wrangel-2024"],
    "tags":["era-glaciale"],
    "imageId":"ig-wrangel"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Isola di Wrangel, mar Glaciale Artico",
    "era":"10.000 – 4.000 anni fa"
   },
   "images":[
    {
     "id":"ig-rhino",
     "src":"images/ig-rhino-ee8fe8.avif",
     "title":"Coelodonta antiquitatis 1.jpg",
     "creator":"Wikipek",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Coelodonta_antiquitatis_1.jpg",
     "license":"CC BY 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/3.0",
     "modified":false,
     "alt":"The skeleton of a woolly rhinoceros in a museum",
     "caption":"A woolly rhinoceros skeleton.",
     "ratio":1.3333
    },
    {
     "id":"ig-wrangel",
     "src":"images/ig-wrangel-fea809.avif",
     "title":"Landscape of Wrangel Island Nature Reserve (Chukotka, Russia) 1.png",
     "creator":"Grichanov I.Ya. & Khruleva O.A.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Landscape_of_Wrangel_Island_Nature_Reserve_(Chukotka,_Russia)_1.png",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"Tundra and low hills on Wrangel Island, with a river winding through",
     "caption":"Wrangel Island today.",
     "ratio":1.4367
    },
    {
     "id":"ig-giza",
     "src":"images/ig-giza-b93612.avif",
     "title":"Great Pyramid of Giza.jpg",
     "creator":"kallerna",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Great_Pyramid_of_Giza.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"The top of the Great Pyramid of Giza against a hazy sky",
     "caption":"The Great Pyramid of Giza.",
     "ratio":2.2876
    }
   ],
   "sources":[
    {
     "id":"wrangel-2024",
     "label":"Dehasque et al., «Temporal dynamics of woolly mammoth genome erosion prior to extinction», Cell (2024)",
     "url":"https://doi.org/10.1016/j.cell.2024.05.033",
     "note":"Wrangel population founded by about eight individuals ~10,000 years ago, grew to a few hundred, lasted ~6,000 years; extinction ~4,000 years ago not explained by inbreeding."
    },
    {
     "id":"stpaul",
     "label":"Graham et al., «Timing and causes of mid-Holocene mammoth extinction on St. Paul Island», PNAS (2016)",
     "url":"https://doi.org/10.1073/pnas.1604903113",
     "note":"Mammoths survived on St Paul Island until about 5,600 years ago."
    },
    {
     "id":"sea-rise",
     "label":"Amorosi et al., «Landscape evolution in the Po Plain between the LGM and the present», EGU (2018)",
     "url":"https://meetingorganizer.copernicus.org/EGU2018/EGU2018-13733.pdf",
     "note":"Sea level rose at 10–15 mm/yr between 18 and 10 ka; the Po-Adriatic coastline moved ~300 km in ~10 ka."
    },
    {
     "id":"colossal",
     "label":"Colossal Biosciences – woolly mouse (2025) and timeline reports (2026)",
     "url":"https://colossal.com/",
     "note":"Woolly mouse announced March 2025; first mammoth-like calf planned for 2028, later reported as pushed to the early 2030s."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  },
  "journeyA1":{
   "id":"era-glaciale/fine@A1",
   "lessonKey":"era-glaciale/fine",
   "level":"A1",
   "minutes":15,
   "title":"La fine dei giganti",
   "titleEn":"The End of the Giants",
   "plainKickers":true,
   "labels":{
    "hook":"La fine dei giganti",
    "practice1":"Pattern",
    "practice2":"Ripasso: la fine dei giganti"
   },
   "hook":{
    "imageId":"ig-giza",
    "question":"Quando costruiscono le piramidi in Egitto, ci sono ancora mammut?",
    "en":"When they build the pyramids in Egypt, are there still mammoths?",
    "prediction":{
     "options":[{"it":"Sì, su un'isola","en":"Yes, on an island"},{"it":"No, non ci sono più","en":"No, they're gone"},{"it":"Sì, in Egitto","en":"Yes, in Egypt"}],
     "answer":"Yes: on an island in the Arctic, until about 4,000 years ago."
    },
    "intro":{
     "it":"Ciao! Ultima puntata. Porta un fazzoletto.",
     "en":"Hi! Last episode. Bring a tissue."
    },
    "warmup":[
     {"it":"il caldo","en":"warmth, heat"},
     {"it":"l'isola","en":"island"},
     {"it":"il bosco","en":"forest"},
     {"it":"la piramide","en":"pyramid"},
     {"it":"il futuro","en":"future"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The giants left one last pattern. Let's read it before it melts."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you think will happen."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: pyramids and mammoths, same planet, same time."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il caldo",
     "title":"Il ghiaccio si scioglie",
     "titleEn":"The Ice Melts",
     "blocks":[{"type":"image","imageId":"ig-rhino","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Diciannovemila anni fa il clima cambia.","en":"Nineteen thousand years ago the climate changes."},{"id":"a2","it":"Fa più caldo e il ghiaccio si scioglie.","en":"It gets warmer and the ice melts."},{"id":"a3","it":"L'acqua torna nel mare e il mare sale.","en":"The water goes back into the sea and the sea rises."},{"id":"a4","it":"La pianura dell'Adriatico va sotto il mare.","en":"The Adriatic plain goes under the sea."},{"id":"a5","it":"La Gran Bretagna diventa un'isola.","en":"Britain becomes an island."},{"id":"a6","it":"Il mare sale piano piano, per migliaia di anni.","en":"The sea rises little by little, for thousands of years."}]},{"type":"sealevel","id":"ig5a1-sea","prompt":"Sciogli il ghiaccio e guarda.","en":"Melt the ice and look.","button":{"it":"Sciogli il ghiaccio","en":"Melt the ice"},"steps":[{"it":"Meno ottanta metri.","en":"Minus eighty metres."},{"it":"Meno quaranta metri.","en":"Minus forty metres."},{"it":"Zero: il mare di oggi.","en":"Zero: today's sea."}],"reverse":true,"done":{"it":"Ciao, pianura! Ecco il mare Adriatico.","en":"Bye, plain! Here's the Adriatic Sea."}},{"type":"p","sentences":[{"id":"a7","it":"Dodicimila anni fa l'era glaciale è finita.","en":"Twelve thousand years ago the ice age is over."},{"id":"a8","it":"Con il caldo arrivano i boschi.","en":"With the warmth come the forests."},{"id":"a9","it":"Dove prima c'è il ghiaccio, ora ci sono laghi e alberi.","en":"Where there was ice before, now there are lakes and trees."},{"id":"a10","it":"Le renne vanno verso nord, dove fa ancora freddo.","en":"The reindeer go north, where it's still cold."},{"id":"a11","it":"La steppa diventa piccola, e per i mammut c'è poca erba.","en":"The steppe gets small, and there's little grass for the mammoths."},{"id":"a12","it":"E i grandi animali?","en":"And the big animals?"},{"id":"a13","it":"Sono scomparsi quasi tutti: il mammut, il rinoceronte lanoso, lo smilodonte.","en":"Almost all of them have disappeared: the mammoth, the woolly rhino, Smilodon."},{"id":"a14","it":"Perché?","en":"Why?"}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i sospettati",
     "title":"Chi è stato?",
     "titleEn":"Who Did It?",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Ci sono due risposte possibili.","en":"There are two possible answers."},{"id":"b2","it":"La prima: il clima.","en":"The first: the climate."},{"id":"b3","it":"Fa troppo caldo per il mammut e c'è poca erba.","en":"It's too warm for the mammoth and there's little grass."},{"id":"b4","it":"La seconda: gli esseri umani.","en":"The second: humans."},{"id":"b5","it":"I cacciatori sono bravi e sono dappertutto.","en":"The hunters are good and they're everywhere."},{"id":"b6","it":"Ma chi è stato? Non è facile da capire.","en":"But who did it? It isn't easy to work out."},{"id":"b7","it":"Gli scienziati studiano le ossa e le date.","en":"Scientists study the bones and the dates."},{"id":"b8","it":"Una femmina di mammut ha un piccolo ogni quattro o cinque anni.","en":"A female mammoth has a calf every four or five years."},{"id":"b9","it":"Se i cacciatori prendono troppi mammut, i mammut finiscono.","en":"If the hunters take too many mammoths, the mammoths run out."}]},{"type":"suspects","id":"ig5a1-sus","prompt":"L'indagine: metti ogni indizio sotto il suo sospettato.","en":"The investigation: put each clue under its suspect.","bins":[{"id":"clima","it":"il clima","en":"the climate","pic":"🌡️"},{"id":"cacciatori","it":"i cacciatori","en":"the hunters","pic":"🏹"}],"cards":[{"it":"Fa caldo.","en":"It's warm.","bin":"clima"},{"it":"Ci sono tanti cacciatori.","en":"There are lots of hunters.","bin":"cacciatori"},{"it":"C'è poca erba.","en":"There's little grass.","bin":"clima"},{"it":"Ci sono lance vicino alle ossa.","en":"There are spears near the bones.","bin":"cacciatori"}],"done":{"it":"Colpevoli? Tutti e due!","en":"Guilty? Both!"}},{"type":"p","sentences":[{"id":"b10","it":"Oggi molti scienziati dicono: tutti e due!","en":"Today many scientists say: both!"},{"id":"b11","it":"Il clima e i cacciatori insieme.","en":"The climate and the hunters together."},{"id":"b12","it":"Ma su alcune isole lontane, senza cacciatori, i mammut sono rimasti più a lungo.","en":"But on some remote islands, with no hunters, the mammoths stayed on longer."}]},{"type":"fox","line":{"expression":"wink","text":"Climate and hunters. Teamwork, the bad kind."}},{"type":"useful","id":"ig5a1-u-secondo","it":"Secondo me è il clima. E secondo te?","en":"I think it's the climate. What about you?","when":"When you give your opinion and ask for someone else's."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'ultima isola",
     "title":"L'ultima isola",
     "titleEn":"The Last Island",
     "blocks":[{"type":"image","imageId":"ig-wrangel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"L'isola di Wrangel è a nord della Siberia, nel mare Artico.","en":"Wrangel Island is north of Siberia, in the Arctic Ocean."},{"id":"c2","it":"È un po' più piccola della Corsica.","en":"It's a little smaller than Corsica."},{"id":"c3","it":"Oggi lì vivono orsi polari e buoi muschiati.","en":"Today polar bears and musk oxen live there."},{"id":"c4","it":"Diecimila anni fa il mare sale e alcuni mammut restano sull'isola.","en":"Ten thousand years ago the sea rises and some mammoths stay on the island."},{"id":"c5","it":"Sono pochi, forse otto.","en":"There are few of them, maybe eight."},{"id":"c6","it":"Ma poi diventano tanti: alcune centinaia.","en":"But then they become many: a few hundred."},{"id":"c7","it":"Vivono sull'isola per seimila anni!","en":"They live on the island for six thousand years!"},{"id":"c8","it":"Gli ultimi mammut sono morti quattromila anni fa.","en":"The last mammoths died four thousand years ago."}]},{"type":"image","imageId":"ig-giza","float":"left","size":"small"},{"type":"p","sentences":[{"id":"c9","it":"E la Grande Piramide d'Egitto?","en":"And the Great Pyramid of Egypt?"},{"id":"c10","it":"Ha circa quattromilacinquecento anni.","en":"It's about four and a half thousand years old."},{"id":"c11","it":"Quindi, quando costruiscono la piramide, ci sono ancora mammut!","en":"So, when they build the pyramid, there are still mammoths!"}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer: yes, on an island. The pyramid is older than the last mammoth."}},{"type":"timeline","id":"ig5a1-time","prompt":"La linea del tempo: metti le carte in ordine, dalla più vecchia.","en":"The timeline: put the cards in order, oldest first.","events":[{"it":"Lyuba","en":"Lyuba","when":{"it":"quarantaduemila anni fa","en":"42,000 years ago"},"years":42000,"pic":"🦣"},{"it":"la fine dell'era glaciale","en":"the end of the ice age","when":{"it":"dodicimila anni fa","en":"12,000 years ago"},"years":12000,"pic":"🧊"},{"it":"la Grande Piramide","en":"the Great Pyramid","when":{"it":"quattromilacinquecento anni fa","en":"4,500 years ago"},"years":4500,"pic":"🔺"},{"it":"gli ultimi mammut","en":"the last mammoths","when":{"it":"quattromila anni fa","en":"4,000 years ago"},"years":4000,"pic":"🏝️"}],"done":{"it":"Prima la piramide, poi l'ultimo mammut!","en":"First the pyramid, then the last mammoth!"}},{"type":"p","sentences":[{"id":"c12","it":"Perché sono morti gli ultimi mammut?","en":"Why did the last mammoths die?"},{"id":"c13","it":"Non lo sappiamo.","en":"We don't know."},{"id":"c14","it":"Forse una malattia, forse un inverno terribile.","en":"Maybe a disease, maybe a terrible winter."},{"id":"c15","it":"Oggi un'azienda americana vuole riportare il mammut in vita…","en":"Today an American company wants to bring the mammoth back to life…"}]},{"type":"readmore","id":"ig5a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Torna il mammut?","en":"Is the mammoth coming back?"},"sentences":[{"id":"ig5a1-more-1","it":"In America ci sono scienziati che vogliono fare un nuovo mammut.","en":"In America there are scientists who want to make a new mammoth."},{"id":"ig5a1-more-2","it":"Prendono le cellule di un elefante e cambiano alcuni geni: il pelo, il grasso, le orecchie.","en":"They take cells from an elephant and change some genes: the hair, the fat, the ears."},{"id":"ig5a1-more-3","it":"Nel 2025 fanno un topo con il pelo lungo, come un mammut!","en":"In 2025 they make a mouse with long hair, like a mammoth!"},{"id":"ig5a1-more-4","it":"Il piccolo «mammut» deve nascere da una mamma elefante.","en":"The little «mammoth» has to be born from an elephant mother."},{"id":"ig5a1-more-5","it":"Ma è un vero mammut?","en":"But is it a real mammoth?"},{"id":"ig5a1-more-6","it":"Molti scienziati dicono di no: è un elefante con il pelo lungo.","en":"Many scientists say no: it's an elephant with long hair."},{"id":"ig5a1-more-7","it":"E dove vive?","en":"And where does it live?"},{"id":"ig5a1-more-8","it":"Con chi gioca?","en":"Who does it play with?"},{"id":"ig5a1-more-9","it":"Tu che cosa pensi?","en":"What do you think?"}]}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"tutti e due",
     "en":"both"
    },
    {
     "it":"a lungo",
     "en":"for a long time"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È finita, sono morti: il passato prossimo con essere",
    "titleEn":"It ended, they died: the passato prossimo with essere",
    "slides":[
     {"tab":"1","title":"Change and movement take essere","sub":"essere + participle; the ending agrees: finita, scomparsi, morti","columns":[{"head":"lei","accent":true,"rows":[{"left":"l'era glaciale","it":"è finit{a}"}]},{"head":"loro","rows":[{"left":"i mammut","it":"sono scompars{i}"},{"left":"gli ultimi","it":"sono mort{i}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ig5a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ig5a1-pic",
     "kind":"pickimg",
     "tags":["vocab:isola","vocab:bosco"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'isola","en":"the island","options":[{"pic":"🏝️","ok":true,"label":"island"},{"pic":"🚪","label":"door"},{"pic":"🍰","label":"cake"},{"pic":"🧲","label":"magnet"}]},{"it":"il bosco","en":"the forest","options":[{"pic":"🌲","ok":true,"label":"forest"},{"pic":"🌊","label":"sea"},{"pic":"🎺","label":"trumpet"},{"pic":"🥚","label":"egg"}]},{"it":"il sole","en":"the sun","options":[{"pic":"☀️","ok":true,"label":"sun"},{"pic":"❄️","label":"snow"},{"pic":"🧤","label":"glove"},{"pic":"🪨","label":"rock"}]},{"it":"la tempesta","en":"the storm","options":[{"pic":"⛈️","ok":true,"label":"storm"},{"pic":"🌈","label":"rainbow"},{"pic":"🍯","label":"honey"},{"pic":"🎁","label":"present"}]}]
    },
    {
     "id":"ig5a1-lines",
     "kind":"lines",
     "tags":["vocab:isola","vocab:bosco"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"l'isola","en":"island"},{"it":"il bosco","en":"forest"},{"it":"il caldo","en":"warmth, heat"},{"it":"il cacciatore","en":"hunter"},{"it":"la piramide","en":"pyramid"}]
    },
    {
     "id":"ig5a1-pp",
     "kind":"transform",
     "tags":["grammar:g12"],
     "hint":"Finire (for an event), scomparire, morire: essere + -ato/-ito, agreeing with the subject.",
     "explain":"è finita, sono scomparsi, sono morti.",
     "prompt":"Essere o avere? Scegli la forma giusta.",
     "en":"Essere or avere? Choose the right form.",
     "items":[{"from":{"it":"L'era glaciale finisce.","en":"The ice age ends."},"before":"Dodicimila anni fa l'era glaciale ","after":".","options":["è finita","ha finito","è finito"],"answer":"è finita","en":"Twelve thousand years ago the ice age ended."},{"from":{"it":"I mammut scompaiono.","en":"The mammoths disappear."},"before":"Quasi tutti i mammut ","after":".","options":["sono scomparsi","hanno scomparso","è scomparso"],"answer":"sono scomparsi","en":"Almost all the mammoths disappeared."},{"from":{"it":"Gli ultimi mammut muoiono.","en":"The last mammoths die."},"before":"Gli ultimi mammut ","after":" quattromila anni fa.","options":["sono morti","hanno morto","è morto"],"answer":"sono morti","en":"The last mammoths died four thousand years ago."}]
    },
    {
     "id":"ig5a1-num",
     "kind":"listenq",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta i numeri e rispondi.",
     "en":"Listen to the numbers and answer.",
     "lines":["L'era glaciale è finita dodicimila anni fa.","I mammut vivono sull'isola per seimila anni.","Gli ultimi mammut sono morti quattromila anni fa."],
     "questions":[{"q":{"it":"Quando è finita l'era glaciale?","en":"When did the ice age end?"},"opts":[{"it":"dodicimila anni fa","en":"12,000 years ago","ok":true},{"it":"dodici anni fa","en":"12 years ago"},{"it":"duemila anni fa","en":"2,000 years ago"}]},{"q":{"it":"Per quanti anni vivono sull'isola?","en":"For how many years do they live on the island?"},"opts":[{"it":"seimila","en":"6,000","ok":true},{"it":"sei","en":"six"},{"it":"seicento","en":"600"}]},{"q":{"it":"Quando sono morti gli ultimi?","en":"When did the last ones die?"},"opts":[{"it":"quattromila anni fa","en":"4,000 years ago","ok":true},{"it":"quattro anni fa","en":"4 years ago"},{"it":"quaranta anni fa","en":"40 years ago"}]}]
    },
    {
     "id":"ig5a1-odd",
     "kind":"odd",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale vive ancora oggi?",
     "en":"Which animal is still alive today?",
     "odd":3,
     "items":[{"it":"il mammut","en":"mammoth","pic":"🦣"},{"it":"il rinoceronte lanoso","en":"woolly rhino","pic":"🦏"},{"it":"lo smilodonte","en":"Smilodon","pic":"🐈"},{"it":"il cavallo","en":"horse","pic":"🐎"}],
     "why":{"it":"Il cavallo c'è ancora: gli altri sono scomparsi.","en":"The horse is still here: the others have disappeared."}
    },
    {
     "id":"ig5a1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Gli ultimi mammut vivono su un'isola.","L'isola si chiama Wrangel ed è nel mare Artico."],
     "questions":[{"q":{"it":"Dove vivono gli ultimi mammut?","en":"Where do the last mammoths live?"},"opts":[{"it":"su un'isola","en":"on an island","ok":true},{"it":"in Egitto","en":"in Egypt"},{"it":"in Italia","en":"in Italy"}]},{"q":{"it":"Dov'è l'isola?","en":"Where's the island?"},"opts":[{"it":"nel mare Artico","en":"in the Arctic Ocean","ok":true},{"it":"nel mare Adriatico","en":"in the Adriatic Sea"},{"it":"in un lago","en":"in a lake"}]}]
    },
    {
     "id":"ig5a1-translate",
     "kind":"vocab",
     "tags":["vocab:isola","vocab:bosco"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🏝️","en":"the island","answer":"l'isola","alt":["isola"]},{"pic":"🌲","en":"the forest","answer":"il bosco","alt":["bosco"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa hai imparato in questo corso?",
    "en":"What have you learnt in this course?",
    "hints":["Use the passato prossimo: sono andato/a, ho visto, ho imparato.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"ho imparato","en":"I learnt"},
     {"group":"Verbi","it":"ho letto","en":"I read"},
     {"group":"Verbi","it":"sono rimasto/a","en":"I was (left)"},
     {"group":"Animali","it":"il mammut","en":"mammoth"},
     {"group":"Animali","it":"lo smilodonte","en":"Smilodon"}
    ],
    "frames":[
     {"it":"In questo corso ho imparato ___.","en":"In this course I learnt …","options":[["tante parole nuove","la storia dei mammut","chi era lo smilodonte"]]},
     {"it":"Sono rimasto sorpreso da ___.","en":"I was surprised by …","options":[["la piccola Lyuba","le capanne di ossa","le piramidi e i mammut"]]},
     {"it":"Il mio animale preferito è ___.","en":"My favourite animal is …","options":[["il mammut","lo smilodonte","il bisonte"]]}
    ],
    "starter":"In questo corso ho imparato…",
    "minWords":12,
    "lessonWords":["ho imparato","sono","mammut","isola"],
    "example":"In questo corso ho imparato tante parole nuove. Sono rimasta sorpresa dalla piccola Lyuba. Il mio animale preferito è il mammut.",
    "speaking":{
     "it":"Racconta a voce che cosa hai imparato.",
     "en":"Say out loud what you learnt."
    },
    "blocks":[
     {"type":"words","id":"ig5a1-words"},
     {"type":"exercise","ex":{"id":"ig5a1-y-build","kind":"build","tags":["grammar:g12"],"hint":"Gli ultimi mammut…","explain":"","en":"The last mammoths died on an island.","tiles":["Gli","ultimi","mammut","sono","morti","su","un'isola"],"extra":["hanno"]}}
    ]
   },
   "funFact":{
    "title":"Piramidi e mammut",
    "titleEn":"Pyramids and mammoths",
    "fact":"Quando in Egitto c'era già la Grande Piramide, sull'isola di Wrangel pascolavano ancora i mammut.",
    "factEn":"When the Great Pyramid was already standing in Egypt, mammoths were still grazing on Wrangel Island.",
    "sourceIds":["wrangel-2024"],
    "tags":["era-glaciale"],
    "imageId":"ig-wrangel"
   },
   "atlas":{
    "topic":"Natura e preistoria",
    "place":"Isola di Wrangel, mar Glaciale Artico",
    "era":"10.000 – 4.000 anni fa"
   },
   "images":[
    {
     "id":"ig-rhino",
     "src":"images/ig-rhino-ee8fe8.avif",
     "title":"Coelodonta antiquitatis 1.jpg",
     "creator":"Wikipek",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Coelodonta_antiquitatis_1.jpg",
     "license":"CC BY 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/3.0",
     "modified":false,
     "alt":"The skeleton of a woolly rhinoceros in a museum",
     "caption":"A woolly rhinoceros skeleton.",
     "ratio":1.3333
    },
    {
     "id":"ig-wrangel",
     "src":"images/ig-wrangel-fea809.avif",
     "title":"Landscape of Wrangel Island Nature Reserve (Chukotka, Russia) 1.png",
     "creator":"Grichanov I.Ya. & Khruleva O.A.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Landscape_of_Wrangel_Island_Nature_Reserve_(Chukotka,_Russia)_1.png",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"Tundra and low hills on Wrangel Island, with a river winding through",
     "caption":"Wrangel Island today.",
     "ratio":1.4367
    },
    {
     "id":"ig-giza",
     "src":"images/ig-giza-b93612.avif",
     "title":"Great Pyramid of Giza.jpg",
     "creator":"kallerna",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Great_Pyramid_of_Giza.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"The top of the Great Pyramid of Giza against a hazy sky",
     "caption":"The Great Pyramid of Giza.",
     "ratio":2.2876
    }
   ],
   "sources":[
    {
     "id":"wrangel-2024",
     "label":"Dehasque et al., «Temporal dynamics of woolly mammoth genome erosion prior to extinction», Cell (2024)",
     "url":"https://doi.org/10.1016/j.cell.2024.05.033",
     "note":"Wrangel population founded by about eight individuals ~10,000 years ago, grew to a few hundred, lasted ~6,000 years; extinction ~4,000 years ago not explained by inbreeding."
    },
    {
     "id":"stpaul",
     "label":"Graham et al., «Timing and causes of mid-Holocene mammoth extinction on St. Paul Island», PNAS (2016)",
     "url":"https://doi.org/10.1073/pnas.1604903113",
     "note":"Mammoths survived on St Paul Island until about 5,600 years ago."
    },
    {
     "id":"sea-rise",
     "label":"Amorosi et al., «Landscape evolution in the Po Plain between the LGM and the present», EGU (2018)",
     "url":"https://meetingorganizer.copernicus.org/EGU2018/EGU2018-13733.pdf",
     "note":"Sea level rose at 10–15 mm/yr between 18 and 10 ka; the Po-Adriatic coastline moved ~300 km in ~10 ka."
    },
    {
     "id":"colossal",
     "label":"Colossal Biosciences – woolly mouse (2025) and timeline reports (2026)",
     "url":"https://colossal.com/",
     "note":"Woolly mouse announced March 2025; first mammoth-like calf planned for 2028, later reported as pushed to the early 2030s."
    }
   ],
   "next":{
    "href":"/courses/era-glaciale",
    "label":"Back to the Ice Age course"
   }
  }
 }
});
