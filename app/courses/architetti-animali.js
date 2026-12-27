/* The lessons of the old course "The World's Greatest Animal Architects". Loaded when one of them is opened. */
LLAPP.course("architetti-animali",{
 "termiti":{
  "journey":{
   "id":"architetti-animali/termiti@A2",
   "lessonKey":"architetti-animali/termiti",
   "level":"A2",
   "minutes":20,
   "title":"Le termiti: grattacieli di fango",
   "titleEn":"Termites: Skyscrapers of Mud",
   "plainKickers":true,
   "labels":{
    "hook":"Le termiti: grattacieli di fango",
    "practice1":"Pattern",
    "practice2":"Ripasso: le termiti"
   },
   "hook":{
    "imageId":"aa-termitaio",
    "question":"Secondo te, quanto può essere alto un termitaio?",
    "en":"How tall do you think a termite mound can be?",
    "prediction":{
     "options":[{"it":"Ottanta centimetri","en":"Eighty centimetres"},{"it":"Otto metri","en":"Eight metres"},{"it":"Ottanta metri","en":"Eighty metres"}],
     "answer":"Eight metres or more: the tallest are built in Africa and northern Australia."
    },
    "intro":{
     "it":"Ciao! Oggi visitiamo un cantiere dove lavorano milioni di operaie, e nessuna vede.",
     "en":"Hi! Today we visit a building site with millions of workers, and none of them can see."
    },
    "warmup":[
     {"it":"la termite","en":"termite"},
     {"it":"la torre","en":"tower"},
     {"it":"la terra","en":"earth, soil"},
     {"it":"l'aria","en":"air"},
     {"it":"il fungo","en":"fungus, mushroom"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The termites leave a pattern behind: would, could, should. Let's catch it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: design your ideal house. No termites required."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: termites are basically cockroaches that learned to share."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · le torri",
     "title":"Grattacieli di fango",
     "titleEn":"Skyscrapers of Mud",
     "blocks":[{"type":"image","imageId":"aa-termitaio","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nella savana africana si vedono a volte strane torri di terra, più alte di un elefante.","en":"In the African savanna you sometimes see strange towers of earth, taller than an elephant."},{"id":"a2","it":"Non le ha costruite nessun architetto: sono opera delle termiti, insetti lunghi pochi millimetri.","en":"No architect built them: they are the work of termites, insects a few millimetres long."},{"id":"a3","it":"I termitai più grandi possono arrivare a otto o nove metri.","en":"The biggest termite mounds can reach eight or nine metres."},{"id":"a4","it":"Da lontano sembrano castelli di sabbia giganti, pieni di punte e di guglie.","en":"From a distance they look like giant sandcastles, full of points and spires."}]},{"type":"fox","line":{"expression":"pleased","text":"There's my answer: eight metres or more. And not one of the builders is taller than a grain of rice."}},{"type":"p","sentences":[{"id":"a5","it":"Le termiti costruiscono con quello che hanno: terra, saliva ed escrementi.","en":"Termites build with what they have: earth, saliva and droppings."},{"id":"a6","it":"Ogni operaia porta una pallina di fango e la attacca alle altre.","en":"Each worker carries a little ball of mud and sticks it to the others."},{"id":"a7","it":"Nessuna di loro vede il progetto intero, anche perché le operaie sono cieche.","en":"None of them sees the whole plan, partly because the workers are blind."},{"id":"a8","it":"Eppure, tutte insieme, costruiscono torri, gallerie e camini.","en":"And yet, all together, they build towers, tunnels and chimneys."},{"id":"a9","it":"Per un grande termitaio ci vogliono milioni di palline, e nessuna gru.","en":"A big mound takes millions of little balls, and not a single crane."}]},{"type":"skyscale","id":"aa1a2-sky","prompt":"Una termite è lunga circa quattro millimetri. Ingrandiamola fino alla tua altezza, insieme al suo termitaio.","en":"A termite is about four millimetres long. Let's scale it up to your height, together with its mound.","factor":425,"start":1,"max":8,"predict":{"q":{"it":"Un termitaio di otto metri, per noi, sarebbe alto come…","en":"An eight-metre mound, for us, would be as tall as…"},"opts":[{"it":"la Torre di Pisa","en":"the Leaning Tower of Pisa"},{"it":"la Torre Eiffel","en":"the Eiffel Tower"},{"it":"quattro Burj Khalifa","en":"four Burj Khalifas","ok":true}]},"marks":[{"it":"Torre di Pisa","m":56},{"it":"Torre Eiffel","m":330},{"it":"Burj Khalifa","m":828}],"you":{"it":"il termitaio, per noi"},"mound":{"it":"Il termitaio: #."},"line":{"it":"Per noi sarebbe alto # metri."},"count":{"it":"# Burj Khalifa"},"slider":{"it":"Alza il termitaio fino a otto metri.","en":"Raise the mound to eight metres."},"done":{"it":"Più di tremila metri: nessun grattacielo umano è così alto.","en":"Over three thousand metres: no human skyscraper is that tall."}},{"type":"p","sentences":[{"id":"a10","it":"Per noi, un termitaio di otto metri sarebbe un grattacielo di più di tremila metri.","en":"For us, an eight-metre mound would be a skyscraper more than three thousand metres tall.","gap":{"id":"gp-architetti-termiti-A2","answer":"sarebbe","options":["sarebbe","è","sarà"]}},{"id":"a11","it":"Nessun palazzo umano è così alto, nemmeno il Burj Khalifa di Dubai.","en":"No human building is that tall, not even the Burj Khalifa in Dubai."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · dentro",
     "title":"Una città che respira",
     "titleEn":"A City That Breathes",
     "blocks":[{"type":"image","imageId":"aa-termiti","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Dentro un grande termitaio vive una colonia enorme, a volte di milioni di termiti.","en":"Inside a big mound lives an enormous colony, sometimes millions of termites."},{"id":"b2","it":"Ognuna ha il suo lavoro: le operaie costruiscono e cercano il cibo, i soldati difendono la colonia con le loro grandi mandibole.","en":"Each one has its job: the workers build and look for food, the soldiers defend the colony with their big jaws."},{"id":"b3","it":"In una camera speciale vivono il re e la regina.","en":"In a special chamber live the king and the queen."},{"id":"b4","it":"La regina è una vera macchina da uova: può deporne decine di migliaia al giorno.","en":"The queen is a real egg machine: she can lay tens of thousands a day."}]},{"type":"p","sentences":[{"id":"b5","it":"Molte termiti africane hanno anche un orto sotto terra.","en":"Many African termites also have an underground vegetable garden."},{"id":"b6","it":"Portano a casa erba e legno secco, e ci coltivano sopra un fungo, che trasforma tutto in cibo per la colonia.","en":"They bring home grass and dry wood, and grow a fungus on it, which turns everything into food for the colony."},{"id":"b7","it":"Ma il fungo è delicato: vuole aria pulita e una temperatura sempre uguale.","en":"But the fungus is delicate: it wants clean air and a temperature that never changes."},{"id":"b8","it":"Come fa a respirare una città senza finestre?","en":"How does a city with no windows breathe?"}]},{"type":"vent","id":"aa1a2-vent","prompt":"Il termitaio non ha finestre. Guarda come gira l'aria, di giorno e di notte.","en":"The mound has no windows. Watch how the air moves, by day and by night.","labels":{"chimney":"camino","flutes":"canali"},"rounds":[{"when":"day","whenIt":"Di giorno","q":{"it":"Il sole scalda i canali vicino alla superficie. Dove sale l'aria calda?","en":"The sun warms the channels near the surface. Where does the warm air rise?"},"opts":[{"id":"canali","it":"nei canali esterni"},{"id":"camino","it":"nel camino centrale"}],"ans":"canali","say":{"it":"Di giorno l'aria sale nei canali esterni e scende nel camino.","en":"By day the air rises in the outer channels and sinks in the chimney."}},{"when":"night","whenIt":"Di notte","q":{"it":"Di notte i canali esterni si raffreddano. E adesso?","en":"At night the outer channels cool down. And now?"},"opts":[{"id":"canali","it":"sale nei canali esterni"},{"id":"camino","it":"sale nel camino centrale"}],"ans":"camino","say":{"it":"Di notte tutto si gira: l'aria sale nel camino e scende nei canali.","en":"At night everything flips: the air rises in the chimney and sinks in the channels."}}],"wrong":{"it":"Pensa: l'aria calda va sempre verso l'alto. Dov'è più calda adesso?","en":"Think: warm air always goes up. Where is it warmer now?"},"nextBtn":{"it":"Arriva la notte","en":"Night falls"},"done":{"it":"Su e giù, una volta al giorno: il termitaio respira.","en":"Up and down, once a day: the mound breathes."}},{"type":"p","sentences":[{"id":"b9","it":"Per molti anni gli scienziati hanno pensato che fosse il vento a muovere l'aria.","en":"For many years scientists thought it was the wind that moved the air."},{"id":"b10","it":"Poi, nel 2015, alcuni ricercatori di Harvard hanno misurato l'aria dentro i termitai, in India, e hanno scoperto un'altra cosa.","en":"Then, in 2015, some Harvard researchers measured the air inside mounds in India, and discovered something else."},{"id":"b11","it":"Di giorno i canali vicino alla superficie si scaldano in fretta e l'aria sale; di notte si raffreddano e l'aria scende.","en":"By day the channels near the surface warm up quickly and the air rises; at night they cool down and the air sinks."},{"id":"b12","it":"Così il termitaio respira una volta al giorno, come un polmone molto lento.","en":"So the mound breathes once a day, like a very slow lung."}]},{"type":"useful","id":"aa1a2-u-unione","it":"L'unione fa la forza!","en":"Unity is strength!","when":"When the whole family turns up to help you move house.","note":"A few million termites would agree."},{"type":"fox","line":{"expression":"wink","text":"A building that breathes on its own. My flat can't even manage that with the window open."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la lezione",
     "title":"Architetti senza progetto",
     "titleEn":"Architects Without a Plan",
     "blocks":[{"type":"image","imageId":"aa-magnetico","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel nord dell'Australia, vicino alla città di Darwin, ci sono termitai ancora più strani.","en":"In the north of Australia, near the city of Darwin, there are even stranger mounds."},{"id":"c2","it":"Sono piatti come lapidi e sono girati tutti nella stessa direzione, da nord a sud.","en":"They are flat like gravestones and all face the same way, from north to south."},{"id":"c3","it":"Per questo le loro costruttrici si chiamano «termiti magnetiche».","en":"That's why their builders are called «magnetic termites»."},{"id":"c4","it":"Perché proprio questa forma?","en":"Why exactly this shape?"}]},{"type":"compass","id":"aa1a2-compass","prompt":"Vista dall'alto: gira il termitaio e fai passare una giornata d'estate australiana.","en":"Seen from above: turn the mound and let an Australian dry-season day go by.","orients":[{"id":"ns","it":"nord-sud","en":"north–south"},{"id":"eo","it":"est-ovest","en":"east–west"}],"times":[{"it":"la mattina"},{"it":"a mezzogiorno"},{"it":"la sera"}],"temps":{"ns":[2,1,2],"eo":[0,3,0]},"words":["freddo","fresco","caldo","troppo caldo"],"say":{"ns":[{"it":"Il sole batte sul lato largo: il termitaio si scalda in fretta.","en":"The sun hits the broad side: the mound warms up quickly."},{"it":"Il sole è alto e vede solo la cresta sottile: dentro non fa troppo caldo.","en":"The sun is high and only sees the thin ridge: inside it doesn't get too hot."},{"it":"Il sole batte sull'altro lato largo: il caldo dura fino a sera.","en":"The sun hits the other broad side: the warmth lasts until evening."}],"eo":[{"it":"Il sole vede solo la punta stretta: il termitaio resta freddo.","en":"The sun only sees the narrow tip: the mound stays cold."},{"it":"Il sole batte in pieno sul lato largo: troppo caldo!","en":"The sun beats straight onto the broad side: too hot!"},{"it":"Di nuovo solo la punta: il termitaio si raffredda presto.","en":"Only the tip again: the mound cools down early."}]},"runBtn":{"it":"Fai passare il giorno","en":"Let the day go by"},"tryBoth":{"it":"Prova tutte e due le direzioni.","en":"Try both directions."},"q":{"it":"Quale direzione scelgono le termiti?","en":"Which direction do the termites choose?"},"ans":"ns","right":{"it":"Nord-sud: caldo la mattina e la sera, mai troppo a mezzogiorno.","en":"North–south: warm in the morning and evening, never too hot at midday."},"wrongMsg":{"it":"Guarda il termometro a mezzogiorno.","en":"Look at the thermometer at midday."},"done":{"it":"Le termiti magnetiche costruiscono sempre da nord a sud.","en":"Magnetic termites always build from north to south."}},{"type":"p","sentences":[{"id":"c5","it":"La mattina il sole scalda il lato largo e il termitaio si riscalda in fretta.","en":"In the morning the sun warms the broad side and the mound heats up quickly."},{"id":"c6","it":"A mezzogiorno, invece, il sole è alto e tocca solo la cresta sottile, così dentro non fa troppo caldo.","en":"At midday, on the other hand, the sun is high and only touches the thin ridge, so it doesn't get too hot inside."},{"id":"c7","it":"Un architetto direbbe: orientamento perfetto.","en":"An architect would say: perfect orientation."},{"id":"c8","it":"E come fanno a trovare il nord? Alcuni esperimenti fanno pensare che sentano il campo magnetico della Terra, come una bussola.","en":"And how do they find north? Some experiments suggest that they sense the Earth's magnetic field, like a compass."}]},{"type":"p","sentences":[{"id":"c9","it":"Anche gli architetti veri studiano le termiti.","en":"Real architects study termites too."},{"id":"c10","it":"Ad Harare, in Zimbabwe, Mick Pearce ha progettato l'Eastgate Centre, un grande palazzo di uffici e negozi ispirato ai termitai.","en":"In Harare, in Zimbabwe, Mick Pearce designed the Eastgate Centre, a large office and shopping building inspired by termite mounds."},{"id":"c11","it":"Il palazzo non ha la solita aria condizionata, eppure consuma molta meno energia di un edificio normale.","en":"The building has no conventional air conditioning, and yet it uses much less energy than an ordinary building."},{"id":"c12","it":"Noi lo chiameremmo un progetto ecologico; le termiti lo fanno da milioni di anni.","en":"We would call it a green design; termites have been doing it for millions of years."}]},{"type":"readmore","id":"aa1a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Una città vista dallo spazio","en":"A city seen from space"},"sentences":[{"id":"aa1a2-more-1","it":"Nel nord-est del Brasile, sotto una foresta bassa e spinosa, gli scienziati hanno trovato una cosa incredibile.","en":"In north-eastern Brazil, under a low, thorny forest, scientists found something incredible."},{"id":"aa1a2-more-2","it":"Ci sono circa duecento milioni di mucchi di terra, alti due o tre metri e larghi nove.","en":"There are about two hundred million mounds of earth, two or three metres tall and nine metres wide."},{"id":"aa1a2-more-3","it":"Coprono una zona grande come la Gran Bretagna, e si vedono bene dalle immagini dei satelliti.","en":"They cover an area the size of Great Britain, and they show up clearly on satellite images."},{"id":"aa1a2-more-4","it":"Non sono case: le termiti scavano lunghe gallerie sotto terra e portano fuori la terra che avanza.","en":"They aren't homes: the termites dig long tunnels underground and carry out the leftover soil."},{"id":"aa1a2-more-5","it":"Mucchio dopo mucchio, la terra si è accumulata per migliaia di anni.","en":"Heap after heap, the soil has piled up over thousands of years."},{"id":"aa1a2-more-6","it":"I mucchi più vecchi hanno quasi quattromila anni: sono antichi quasi come le piramidi d'Egitto.","en":"The oldest heaps are almost four thousand years old: nearly as old as the pyramids of Egypt."},{"id":"aa1a2-more-7","it":"E le termiti che li hanno costruiti sono ancora lì, al lavoro.","en":"And the termites that built them are still there, at work."}]},{"type":"fox","line":{"expression":"thinking","text":"Four thousand years on the same building site. Still no lift."}}]
    }
   ],
   "annotations":{
    "respira":{
     "lemma":"respirare",
     "en":"breathes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tocca":{
     "lemma":"toccare",
     "en":"touches",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sale":{
     "lemma":"salire",
     "en":"rises, goes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "saliva":{
     "lemma":"saliva",
     "en":"saliva",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "consuma":{
     "lemma":"consumare",
     "en":"uses, consumes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "piatti":{
     "lemma":"piatto",
     "en":"flat",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "canali":{
     "lemma":"canale",
     "en":"channels",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "girati":{
     "lemma":"girare",
     "en":"turned, facing",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "mandibole":{
     "lemma":"mandibola",
     "en":"jaws, mandibles",
     "pos":"noun",
     "infl":"feminine plural"
    }
   },
   "phrases":[
    {
     "it":"eppure",
     "en":"and yet"
    },
    {
     "it":"in fretta",
     "en":"quickly"
    },
    {
     "it":"l'unione fa la forza",
     "en":"unity is strength"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g23",
    "title":"Sarebbe, direbbe: il condizionale",
    "titleEn":"It would be, they would say: the conditional",
    "slides":[
     {"tab":"1","title":"Would: the future stem + -ei, -ebbe, -ebbero","sub":"sarebbe un grattacielo, un architetto direbbe, lo chiameremmo","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"sar{ei}"},{"left":"lui / lei","it":"sar{ebbe}"},{"left":"noi","it":"sar{emmo}"},{"left":"loro","it":"sar{ebbero}"}]},{"head":"costruire","rows":[{"left":"io","it":"costruir{ei}"},{"left":"lui / lei","it":"costruir{ebbe}"},{"left":"noi","it":"costruir{emmo}"},{"left":"loro","it":"costruir{ebbero}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa1a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g23"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa1a2-pic",
     "kind":"pickimg",
     "tags":["vocab:fungo","vocab:regina"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il fungo","en":"the fungus","options":[{"pic":"🍄","ok":true,"label":"mushroom"},{"pic":"🌵","label":"cactus"},{"pic":"🧲","label":"magnet"},{"pic":"🎈","label":"balloon"}]},{"it":"la regina","en":"the queen","options":[{"pic":"👑","ok":true,"label":"crown"},{"pic":"🔨","label":"hammer"},{"pic":"🧦","label":"sock"},{"pic":"🚲","label":"bike"}]},{"it":"il sole","en":"the sun","options":[{"pic":"☀️","ok":true,"label":"sun"},{"pic":"🌙","label":"moon"},{"pic":"⭐","label":"star"},{"pic":"☁️","label":"cloud"}]},{"it":"la bussola","en":"the compass","options":[{"pic":"🧭","ok":true,"label":"compass"},{"pic":"⏰","label":"clock"},{"pic":"🔑","label":"key"},{"pic":"📷","label":"camera"}]}]
    },
    {
     "id":"aa1a2-lines",
     "kind":"lines",
     "tags":["vocab:operaia","vocab:camino"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"l'operaia","en":"worker"},{"it":"il soldato","en":"soldier"},{"it":"il camino","en":"chimney"},{"it":"la galleria","en":"tunnel"},{"it":"il fango","en":"mud"}]
    },
    {
     "id":"aa1a2-tr",
     "kind":"transform",
     "tags":["grammar:g23"],
     "hint":"Conditional: the future stem + -ei, -ebbe, -emmo, -ebbero.",
     "explain":"è → sarebbe, costruiamo → costruiremmo, dice → direbbe.",
     "prompt":"Immagina: scegli il condizionale.",
     "en":"Imagine: choose the conditional.",
     "items":[{"from":{"it":"Per noi è un grattacielo.","en":"For us it is a skyscraper."},"before":"Per noi ","after":" un grattacielo.","options":["sarebbe","sarebbero","sarei"],"answer":"sarebbe","en":"For us it would be a skyscraper."},{"from":{"it":"Noi costruiamo con il cemento.","en":"We build with concrete."},"before":"Noi ","after":" con il cemento.","options":["costruiremmo","costruirebbero","costruirei"],"answer":"costruiremmo","en":"We would build with concrete."},{"from":{"it":"Un architetto dice: perfetto.","en":"An architect says: perfect."},"before":"Un architetto ","after":": perfetto.","options":["direbbe","direbbero","direi"],"answer":"direbbe","en":"An architect would say: perfect."}]
    },
    {
     "id":"aa1a2-odd",
     "kind":"odd",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Quale materiale non usano le termiti?",
     "en":"Which material don't termites use?",
     "odd":3,
     "items":[{"it":"la terra","en":"earth","pic":"🟫"},{"it":"la saliva","en":"saliva","pic":"💧"},{"it":"gli escrementi","en":"droppings","pic":"💩"},{"it":"il cemento","en":"concrete","pic":"🧱"}],
     "why":{"it":"Il cemento lo usiamo noi. Le termiti usano terra, saliva ed escrementi.","en":"Concrete is what we use. Termites use earth, saliva and droppings."}
    },
    {
     "id":"aa1a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["I termitai più grandi arrivano a otto o nove metri.","Una colonia può avere milioni di termiti.","Il termitaio respira una volta al giorno."],
     "questions":[{"q":{"it":"Quanto sono alti i termitai più grandi?","en":"How tall are the biggest mounds?"},"opts":[{"it":"otto o nove metri","en":"eight or nine metres","ok":true},{"it":"ottanta metri","en":"eighty metres"},{"it":"otto centimetri","en":"eight centimetres"}]},{"q":{"it":"Quante termiti ci sono in una colonia?","en":"How many termites are there in a colony?"},"opts":[{"it":"anche milioni","en":"even millions","ok":true},{"it":"una decina","en":"about ten"},{"it":"cento","en":"a hundred"}]},{"q":{"it":"Quante volte respira il termitaio?","en":"How often does the mound breathe?"},"opts":[{"it":"una volta al giorno","en":"once a day","ok":true},{"it":"ogni minuto","en":"every minute"},{"it":"una volta all'anno","en":"once a year"}]}]
    },
    {
     "id":"aa1a2-op",
     "kind":"orderpics",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"La mattina il sole scalda il lato largo.","pic":"🌅","label":"sunrise"},{"it":"A mezzogiorno il sole tocca solo la cresta.","pic":"☀️","label":"midday sun"},{"it":"La sera il sole scalda l'altro lato.","pic":"🌇","label":"sunset"},{"it":"Di notte l'aria sale nel camino.","pic":"🌙","label":"moon"}],
     "done":{"it":"Esatto: mattina, mezzogiorno, sera, notte.","en":"Exactly: morning, midday, evening, night."}
    },
    {
     "id":"aa1a2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Le termiti portano a casa erba e ___ secco. Ci coltivano sopra un ___, che vuole aria pulita e una ___ sempre uguale.",
     "answers":[["legno"],["fungo"],["temperatura"]],
     "extra":["vento","sole"],
     "done":{"it":"Un orto sotto terra, con l'aria condizionata naturale.","en":"An underground garden, with natural air conditioning."}
    },
    {
     "id":"aa1a2-translate",
     "kind":"vocab",
     "tags":["vocab:torre","vocab:regina"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🗼","en":"the tower","answer":"la torre","alt":["torre"]},{"pic":"👑","en":"the queen","answer":"la regina","alt":["regina"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Immagina la tua casa ideale: come sarebbe?",
    "en":"Imagine your ideal house: what would it be like?",
    "hints":["Use the conditional: sarebbe, avrebbe, costruirei, vorrei.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"in campagna","en":"in the countryside"},
     {"group":"Dove","it":"al mare","en":"by the sea"},
     {"group":"Com'è","it":"un tetto verde","en":"a green roof"},
     {"group":"Com'è","it":"tante finestre","en":"lots of windows"},
     {"group":"Il condizionale","it":"sarebbe","en":"it would be"},
     {"group":"Il condizionale","it":"avrebbe","en":"it would have"}
    ],
    "frames":[
     {"it":"La mia casa ideale sarebbe ___.","en":"My ideal house would be …","options":[["in campagna","al mare","in montagna"]]},
     {"it":"Avrebbe ___.","en":"It would have …","options":[["un grande giardino","tante finestre","un tetto verde"]]},
     {"it":"La costruirei ___.","en":"I would build it …","options":[["con il legno","con la terra","con il vetro"]]}
    ],
    "starter":"La mia casa ideale sarebbe…",
    "minWords":15,
    "lessonWords":["sarebbe","avrebbe","costruirei","casa","terra","finestre"],
    "example":"La mia casa ideale sarebbe al mare. Avrebbe un tetto verde e tante finestre. La costruirei con il legno, e d'estate sarebbe sempre fresca, come un termitaio.",
    "speaking":{
     "it":"Descrivi la tua casa ideale a voce.",
     "en":"Describe your ideal house out loud."
    },
    "blocks":[
     {"type":"words","id":"aa1a2-words"},
     {"type":"exercise","ex":{"id":"aa1a2-y-build","kind":"build","tags":["grammar:g23"],"hint":"Per noi…","explain":"","en":"For us it would be a skyscraper.","tiles":["Per","noi","sarebbe","un","grattacielo"],"extra":["sarebbero"]}}
    ]
   },
   "funFact":{
    "title":"Scarafaggi socievoli",
    "titleEn":"Sociable cockroaches",
    "fact":"Le termiti non sono parenti delle formiche: sono parenti strette degli scarafaggi, scarafaggi che hanno imparato a vivere in società.",
    "factEn":"Termites aren't related to ants: they are close relatives of cockroaches, cockroaches that learned to live in societies.",
    "sourceIds":["berkeley-iso"],
    "tags":["architetti-animali"],
    "imageId":"aa-termiti"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Savana africana e Australia del Nord"
   },
   "images":[
    {
     "id":"aa-termitaio",
     "src":"images/aa-termitaio-3af2e8.avif",
     "title":"Macrotermes genus Selous Game Reserve 2011.jpg",
     "creator":"Awinch1001",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Macrotermes_genus_Selous_Game_Reserve_2011.jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A tall, narrow termite mound of grey-brown earth rising from dry grassland",
     "caption":"A Macrotermes mound in the Selous reserve, Tanzania.",
     "ratio":1.3333
    },
    {
     "id":"aa-termiti",
     "src":"images/aa-termiti-0286b8.avif",
     "title":"Macrotermes bellicosus minor soldier.jpg",
     "creator":"ETF89",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Macrotermes_bellicosus_minor_soldier.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Pale termite workers and a soldier with a big orange head among crumbs of soil",
     "caption":"Macrotermes workers and a soldier.",
     "ratio":1.3462
    },
    {
     "id":"aa-magnetico",
     "src":"images/aa-magnetico-e79aee.avif",
     "title":"Litchfield National Park (AU), Magnetic Termite Mounds -- 2019 -- 3725.jpg",
     "creator":"Dietmar Rabich",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Litchfield_National_Park_(AU),_Magnetic_Termite_Mounds_--_2019_--_3725.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Flat, gravestone-like termite mounds standing in dry grass, all facing the same way",
     "caption":"Magnetic termite mounds in Litchfield National Park, Australia.",
     "ratio":1.4989
    }
   ],
   "sources":[
    {
     "id":"brit-termite",
     "label":"Britannica, «Termite»",
     "url":"https://www.britannica.com/animal/termite",
     "note":"Some African Macrotermes mounds reach 8–9 m; physogastric queens up to 11 cm, as many as 36,000 eggs a day."
    },
    {
     "id":"guinness-mound",
     "label":"Guinness World Records, «Tallest termite mound»",
     "url":"https://www.guinnessworldrecords.com/world-records/106950-tallest-termite-mound",
     "note":"Cathedral termite chimneys up to 8 m; scaled to human size, equivalent to four Burj Khalifas stacked."
    },
    {
     "id":"king-2015",
     "label":"King, Ocko & Mahadevan, PNAS 112 (2015)",
     "url":"https://doi.org/10.1073/pnas.1423242112",
     "note":"Odontotermes obesus mounds in India: thin outer flutes heat up in the day, air rises in the flutes and sinks in the chimney; reversed at night. The mound 'breathes' once a day."
    },
    {
     "id":"ocko-2017",
     "label":"Ocko et al., J. Exp. Biol. 220 (2017)",
     "url":"https://dash.harvard.edu/entities/publication/228b64b3-5e27-4058-9153-6a09bacfa79e",
     "note":"Same solar-driven mechanism in the African Macrotermes michaelseni."
    },
    {
     "id":"grigg-1973",
     "label":"Grigg, Aust. J. Zool. 21 (1973)",
     "url":"https://connectsci.au/zo/article/21/2/231/41980/Some-Consequences-of-the-Shape-and-Orientation-of",
     "note":"North–south wedge: rapid warming in the morning, low profile to the midday sun, warmth kept late into the day."
    },
    {
     "id":"eastgate",
     "label":"Eastgate Centre, Harare (Mick Pearce, 1996)",
     "url":"https://en.wikipedia.org/wiki/Eastgate_Centre,_Harare",
     "note":"Passive cooling inspired by termite mounds; far less energy than a conventionally cooled building."
    },
    {
     "id":"martin-2018",
     "label":"Martin et al., Current Biology 28 (2018)",
     "url":"https://salford-repository.worktribe.com/OutputFile/1490819",
     "note":"About 200 million Syntermes dirus mounds in NE Brazil, ~2.5 m tall, 9 m wide, over 230,000 km², up to ~4,000 years old; spoil heaps from tunnels, not nests."
    },
    {
     "id":"berkeley-iso",
     "label":"UC Berkeley, Isoptera chapter",
     "url":"https://cnr.berkeley.edu/upmc/documents/isoptera_book_chapter.pdf",
     "note":"Termites are closely related to cockroaches; workers are wingless and, in most families, blind."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  },
  "journeyA1":{
   "id":"architetti-animali/termiti@A1",
   "lessonKey":"architetti-animali/termiti",
   "level":"A1",
   "minutes":15,
   "title":"Le termiti: grattacieli di fango",
   "titleEn":"Termites: Skyscrapers of Mud",
   "plainKickers":true,
   "labels":{
    "hook":"Le termiti: grattacieli di fango",
    "practice1":"Pattern",
    "practice2":"Ripasso: le termiti"
   },
   "hook":{
    "imageId":"aa-termitaio",
    "question":"Quanto è alto un grande termitaio?",
    "en":"How tall is a big termite mound?",
    "prediction":{
     "options":[{"it":"Ottanta centimetri","en":"Eighty centimetres"},{"it":"Otto metri","en":"Eight metres"},{"it":"Ottanta metri","en":"Eighty metres"}],
     "answer":"Up to about eight metres."
    },
    "intro":{
     "it":"Ciao! Oggi visitiamo una città costruita da insetti.",
     "en":"Hi! Today we visit a city built by insects."
    },
    "warmup":[
     {"it":"la termite","en":"termite"},
     {"it":"la torre","en":"tower"},
     {"it":"la terra","en":"earth, soil"},
     {"it":"l'aria","en":"air"},
     {"it":"la regina","en":"queen"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"There's a pattern in this city: c'è, ci sono. Let's find it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what is there in your home?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: termites are basically cockroaches that learned to share."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · le torri",
     "title":"Grattacieli di fango",
     "titleEn":"Skyscrapers of Mud",
     "blocks":[{"type":"image","imageId":"aa-termitaio","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nella savana africana ci sono torri di terra molto alte.","en":"In the African savanna there are very tall towers of earth."},{"id":"a2","it":"Chi le costruisce? Le termiti!","en":"Who builds them? Termites!"},{"id":"a3","it":"Le termiti sono insetti piccoli: sono lunghe pochi millimetri.","en":"Termites are small insects: they are a few millimetres long."},{"id":"a4","it":"Ma le loro torri sono alte anche otto metri.","en":"But their towers can be eight metres tall."},{"id":"a5","it":"Da lontano sembrano grandi castelli di sabbia.","en":"From a distance they look like big sandcastles."}]},{"type":"fox","line":{"expression":"pleased","text":"There's my answer: up to eight metres. Built by insects smaller than a grain of rice."}},{"type":"p","sentences":[{"id":"a6","it":"Le termiti usano la terra, la saliva e gli escrementi.","en":"Termites use earth, saliva and droppings."},{"id":"a7","it":"Ogni operaia porta una pallina di fango, e le palline sono milioni.","en":"Each worker carries a little ball of mud, and there are millions of them."},{"id":"a8","it":"Le operaie non vedono: sono cieche.","en":"The workers can't see: they are blind."},{"id":"a9","it":"Ma lavorano insieme, e insieme costruiscono una città.","en":"But they work together, and together they build a city."}]},{"type":"skyscale","id":"aa1a1-sky","prompt":"Facciamo una termite grande come una persona. E il suo termitaio?","en":"Let's make a termite as big as a person. And its mound?","factor":425,"start":1,"max":8,"predict":{"q":{"it":"Un termitaio di otto metri, per noi, è alto come…","en":"An eight-metre mound, for us, would be as tall as…"},"opts":[{"it":"la Torre di Pisa","en":"the Leaning Tower of Pisa"},{"it":"la Torre Eiffel","en":"the Eiffel Tower"},{"it":"quattro Burj Khalifa","en":"four Burj Khalifas","ok":true}]},"marks":[{"it":"Torre di Pisa","m":56},{"it":"Torre Eiffel","m":330},{"it":"Burj Khalifa","m":828}],"you":{"it":"il termitaio, per noi"},"mound":{"it":"Il termitaio: #."},"line":{"it":"Per noi è alto # metri."},"count":{"it":"# Burj Khalifa"},"slider":{"it":"Alza il termitaio fino a otto metri.","en":"Raise the mound to eight metres."},"done":{"it":"Più di tremila metri: nessun grattacielo umano è così alto.","en":"Over three thousand metres: no human skyscraper is that tall."}},{"type":"p","sentences":[{"id":"a10","it":"Per noi, un termitaio di otto metri è come una torre di tremila metri!","en":"For us, an eight-metre mound is like a tower three thousand metres tall!"},{"id":"a11","it":"Nel mondo non c'è un palazzo così alto.","en":"There's no building that tall in the world."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · dentro",
     "title":"Una città che respira",
     "titleEn":"A City That Breathes",
     "blocks":[{"type":"image","imageId":"aa-termiti","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Nel termitaio ci sono tante termiti, a volte milioni.","en":"In the mound there are lots of termites, sometimes millions.","gap":{"id":"gp-architetti-termiti-A1","answer":"sono","options":["sono","è","ha"]}},{"id":"b2","it":"Ci sono le operaie: costruiscono e cercano il cibo.","en":"There are the workers: they build and look for food."},{"id":"b3","it":"Ci sono i soldati: hanno la testa grande e difendono la colonia.","en":"There are the soldiers: they have big heads and defend the colony."},{"id":"b4","it":"E c'è la regina: fa migliaia di uova ogni giorno!","en":"And there's the queen: she lays thousands of eggs every day!"}]},{"type":"p","sentences":[{"id":"b5","it":"Nel termitaio c'è anche un orto speciale, un giardino di funghi.","en":"In the mound there's also a special garden, a garden of fungus."},{"id":"b6","it":"Le termiti portano erba e legno, e il fungo li trasforma in cibo.","en":"The termites bring grass and wood, and the fungus turns them into food."},{"id":"b7","it":"Il fungo vuole aria pulita e sempre la stessa temperatura.","en":"The fungus wants clean air and always the same temperature."},{"id":"b8","it":"Ma nel termitaio non ci sono finestre!","en":"But there are no windows in the mound!"}]},{"type":"vent","id":"aa1a1-vent","prompt":"Il termitaio non ha finestre. Come gira l'aria?","en":"The mound has no windows. How does the air move?","labels":{"chimney":"camino","flutes":"canali"},"rounds":[{"when":"day","whenIt":"Di giorno","q":{"it":"Il sole scalda i canali vicino alla superficie. Dove sale l'aria calda?","en":"The sun warms the channels near the surface. Where does the warm air rise?"},"opts":[{"id":"canali","it":"nei canali esterni"},{"id":"camino","it":"nel camino centrale"}],"ans":"canali","say":{"it":"Di giorno l'aria sale nei canali esterni e scende nel camino.","en":"By day the air rises in the outer channels and sinks in the chimney."}},{"when":"night","whenIt":"Di notte","q":{"it":"Di notte i canali esterni si raffreddano. E adesso?","en":"At night the outer channels cool down. And now?"},"opts":[{"id":"canali","it":"sale nei canali esterni"},{"id":"camino","it":"sale nel camino centrale"}],"ans":"camino","say":{"it":"Di notte tutto si gira: l'aria sale nel camino e scende nei canali.","en":"At night everything flips: the air rises in the chimney and sinks in the channels."}}],"wrong":{"it":"Pensa: l'aria calda va sempre verso l'alto. Dov'è più calda adesso?","en":"Think: warm air always goes up. Where is it warmer now?"},"nextBtn":{"it":"Arriva la notte","en":"Night falls"},"done":{"it":"Su e giù, una volta al giorno: il termitaio respira.","en":"Up and down, once a day: the mound breathes."}},{"type":"p","sentences":[{"id":"b9","it":"Di giorno l'aria sale nei canali esterni, di notte sale nel camino.","en":"By day the air rises in the outer channels, at night it rises in the chimney."},{"id":"b10","it":"Il termitaio respira come un polmone, una volta al giorno.","en":"The mound breathes like a lung, once a day."}]},{"type":"useful","id":"aa1a1-u-unione","it":"L'unione fa la forza!","en":"Unity is strength!","when":"When the whole family turns up to help you move house.","note":"A few million termites would agree."},{"type":"fox","line":{"expression":"wink","text":"A building that breathes on its own. My flat can't even manage that with the window open."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la lezione",
     "title":"Architetti senza progetto",
     "titleEn":"Architects Without a Plan",
     "blocks":[{"type":"image","imageId":"aa-cattedrale","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"In Australia, vicino a Darwin, ci sono altri termitai famosi.","en":"In Australia, near Darwin, there are other famous mounds."},{"id":"c2","it":"Alcuni sono alti e pieni di punte, come cattedrali, e arrivano a cinque metri.","en":"Some are tall and full of spires, like cathedrals, and reach five metres."},{"id":"c3","it":"Altri sono piatti e guardano tutti verso nord e verso sud.","en":"Others are flat and all face north and south."},{"id":"c4","it":"Così la mattina e la sera sono caldi, ma a mezzogiorno non sono troppo caldi.","en":"That way they're warm in the morning and evening, but not too hot at midday."}]},{"type":"p","sentences":[{"id":"c5","it":"Ad Harare, in Zimbabwe, c'è un palazzo speciale: l'Eastgate Centre.","en":"In Harare, in Zimbabwe, there's a special building: the Eastgate Centre."},{"id":"c6","it":"L'architetto Mick Pearce ha studiato i termitai.","en":"The architect Mick Pearce studied termite mounds."},{"id":"c7","it":"Il palazzo non ha la solita aria condizionata, ma dentro non fa troppo caldo.","en":"The building doesn't have the usual air conditioning, but it doesn't get too hot inside."},{"id":"c8","it":"Le termiti costruiscono così da milioni di anni.","en":"Termites have been building like this for millions of years."},{"id":"c9","it":"Insegnano qualcosa anche a noi!","en":"They teach us something too!"}]},{"type":"readmore","id":"aa1a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Una città vista dallo spazio","en":"A city seen from space"},"sentences":[{"id":"aa1a1-more-1","it":"In Brasile ci sono duecento milioni di mucchi di terra.","en":"In Brazil there are two hundred million heaps of earth."},{"id":"aa1a1-more-2","it":"Ogni mucchio è alto due o tre metri.","en":"Each heap is two or three metres tall."},{"id":"aa1a1-more-3","it":"Insieme sono grandi come la Gran Bretagna!","en":"Together they're as big as Great Britain!"},{"id":"aa1a1-more-4","it":"Si vedono anche dalle foto dei satelliti.","en":"You can even see them in satellite photos."},{"id":"aa1a1-more-5","it":"Chi li fa? Le termiti, quando scavano le gallerie sotto terra.","en":"Who makes them? Termites, when they dig tunnels underground."},{"id":"aa1a1-more-6","it":"I mucchi più vecchi hanno quasi quattromila anni.","en":"The oldest heaps are almost four thousand years old."},{"id":"aa1a1-more-7","it":"E le termiti sono ancora lì!","en":"And the termites are still there!"}]},{"type":"fox","line":{"expression":"thinking","text":"Four thousand years on the same building site. Still no lift."}}]
    }
   ],
   "annotations":{
    "respira":{
     "lemma":"respirare",
     "en":"breathes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sale":{
     "lemma":"salire",
     "en":"rises, goes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "saliva":{
     "lemma":"saliva",
     "en":"saliva",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "piatti":{
     "lemma":"piatto",
     "en":"flat",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "canali":{
     "lemma":"canale",
     "en":"channels",
     "pos":"noun",
     "infl":"masculine plural"
    }
   },
   "phrases":[
    {
     "it":"insieme",
     "en":"together"
    },
    {
     "it":"a volte",
     "en":"sometimes"
    },
    {
     "it":"l'unione fa la forza",
     "en":"unity is strength"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g08",
    "title":"C'è la regina, ci sono i soldati",
    "titleEn":"There's the queen, there are the soldiers",
    "slides":[
     {"tab":"1","title":"There is, there are","sub":"c'è + one thing, ci sono + more things","columns":[{"head":"uno","accent":true,"rows":[{"left":"","it":"{c'è} la regina"},{"left":"","it":"{c'è} un fungo"}]},{"head":"tanti","rows":[{"left":"","it":"{ci sono} i soldati"},{"left":"","it":"{ci sono} le operaie"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa1a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa1a1-pic",
     "kind":"pickimg",
     "tags":["vocab:regina","vocab:sole"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la regina","en":"the queen","options":[{"pic":"👑","ok":true,"label":"crown"},{"pic":"🔨","label":"hammer"},{"pic":"🧦","label":"sock"},{"pic":"🚲","label":"bike"}]},{"it":"il fungo","en":"the fungus","options":[{"pic":"🍄","ok":true,"label":"mushroom"},{"pic":"🌵","label":"cactus"},{"pic":"🧲","label":"magnet"},{"pic":"🎈","label":"balloon"}]},{"it":"il sole","en":"the sun","options":[{"pic":"☀️","ok":true,"label":"sun"},{"pic":"🌙","label":"moon"},{"pic":"⭐","label":"star"},{"pic":"☁️","label":"cloud"}]},{"it":"la notte","en":"the night","options":[{"pic":"🌙","ok":true,"label":"moon"},{"pic":"☀️","label":"sun"},{"pic":"🌈","label":"rainbow"},{"pic":"🌊","label":"wave"}]}]
    },
    {
     "id":"aa1a1-lines",
     "kind":"lines",
     "tags":["vocab:torre","vocab:operaia"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la torre","en":"tower"},{"it":"l'operaia","en":"worker"},{"it":"il soldato","en":"soldier"},{"it":"l'uovo","en":"egg"},{"it":"la finestra","en":"window"}]
    },
    {
     "id":"aa1a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"aa1a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Le termiti sono insetti grandi.","en":"Termites are big insects.","answer":false,"why":{"it":"No: sono lunghe pochi millimetri.","en":"No: they're a few millimetres long."}},{"it":"Le operaie sono cieche.","en":"The workers are blind.","answer":true,"why":{"it":"Sì: non vedono, ma lavorano insieme.","en":"Yes: they can't see, but they work together."}},{"it":"Nel termitaio ci sono tante finestre.","en":"There are lots of windows in the mound.","answer":false,"why":{"it":"No: non ci sono finestre, ma ci sono i canali.","en":"No: there are no windows, but there are channels."}},{"it":"La regina fa migliaia di uova.","en":"The queen lays thousands of eggs.","answer":true,"why":{"it":"Sì: ogni giorno!","en":"Yes: every day!"}}]}
    },
    {
     "id":"aa1a1-sort",
     "kind":"sort",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"aa1a1-sort","title":{"it":"C'è o ci sono?","en":"C'è or ci sono?"},"prompt":"Nel termitaio: c'è o ci sono?","en":"In the mound: c'è or ci sono?","bins":[{"id":"uno","it":"c'è","en":"there is"},{"id":"tanti","it":"ci sono","en":"there are"}],"items":[{"it":"la regina","en":"the queen","bin":"uno","why":{"it":"C'è la regina.","en":"There's the queen."}},{"it":"i soldati","en":"the soldiers","bin":"tanti","why":{"it":"Ci sono i soldati.","en":"There are the soldiers."}},{"it":"un fungo","en":"a fungus","bin":"uno","why":{"it":"C'è un fungo.","en":"There's a fungus."}},{"it":"le operaie","en":"the workers","bin":"tanti","why":{"it":"Ci sono le operaie.","en":"There are the workers."}},{"it":"il re","en":"the king","bin":"uno","why":{"it":"C'è il re.","en":"There's the king."}},{"it":"tanti canali","en":"lots of channels","bin":"tanti","why":{"it":"Ci sono tanti canali.","en":"There are lots of channels."}}]}
    },
    {
     "id":"aa1a1-hear",
     "kind":"hearnum",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":8,"pre":"📏"},{"n":3000,"pre":"🏙️"},{"n":4000,"pre":"📅"}]
    },
    {
     "id":"aa1a1-build",
     "kind":"build",
     "tags":["grammar:g08"],
     "hint":"Nel termitaio…",
     "explain":"",
     "en":"In the mound there are lots of termites.",
     "tiles":["Nel","termitaio","ci","sono","tante","termiti"],
     "extra":["c'è"]
    },
    {
     "id":"aa1a1-translate",
     "kind":"vocab",
     "tags":["vocab:torre","vocab:regina"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🗼","en":"the tower","answer":"la torre","alt":["torre"]},{"pic":"👑","en":"the queen","answer":"la regina","alt":["regina"]}]
    }
   ],
   "makeItYours":{
    "prompt":"La tua casa: che cosa c'è?",
    "en":"Your home: what is there?",
    "hints":["Use c'è for one thing, ci sono for more, non c'è for things you don't have.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La casa","it":"la cucina","en":"kitchen"},
     {"group":"La casa","it":"il balcone","en":"balcony"},
     {"group":"La casa","it":"la camera","en":"bedroom"},
     {"group":"La casa","it":"il giardino","en":"garden"},
     {"group":"C'è?","it":"c'è","en":"there is"},
     {"group":"C'è?","it":"ci sono","en":"there are"}
    ],
    "frames":[
     {"it":"Nella mia casa c'è ___.","en":"In my home there is …","options":[["una cucina grande","un giardino","un balcone"]]},
     {"it":"Ci sono ___.","en":"There are …","options":[["due camere","tante finestre","tre gatti"]]},
     {"it":"Non c'è ___.","en":"There isn't …","options":[["l'ascensore","il garage","l'aria condizionata"]]}
    ],
    "starter":"Nella mia casa c'è…",
    "minWords":12,
    "lessonWords":["c'è","ci","sono","casa","finestre","aria"],
    "example":"Nella mia casa c'è una cucina grande. Ci sono due camere e tante finestre. Non c'è l'aria condizionata, ma d'estate apro le finestre.",
    "speaking":{
     "it":"Descrivi la tua casa a voce.",
     "en":"Describe your home out loud."
    },
    "blocks":[
     {"type":"words","id":"aa1a1-words"},
     {"type":"exercise","ex":{"id":"aa1a1-y-build","kind":"build","tags":["grammar:g08"],"hint":"Nel termitaio…","explain":"","en":"In the mound there's a queen.","tiles":["Nel","termitaio","c'è","una","regina"],"extra":["sono"]}}
    ]
   },
   "funFact":{
    "title":"Scarafaggi socievoli",
    "titleEn":"Sociable cockroaches",
    "fact":"Le termiti non sono parenti delle formiche: sono parenti degli scarafaggi!",
    "factEn":"Termites aren't related to ants: they're relatives of cockroaches!",
    "sourceIds":["berkeley-iso"],
    "tags":["architetti-animali"],
    "imageId":"aa-termiti"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Savana africana e Australia del Nord"
   },
   "images":[
    {
     "id":"aa-termitaio",
     "src":"images/aa-termitaio-3af2e8.avif",
     "title":"Macrotermes genus Selous Game Reserve 2011.jpg",
     "creator":"Awinch1001",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Macrotermes_genus_Selous_Game_Reserve_2011.jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A tall, narrow termite mound of grey-brown earth rising from dry grassland",
     "caption":"A Macrotermes mound in the Selous reserve, Tanzania.",
     "ratio":1.3333
    },
    {
     "id":"aa-termiti",
     "src":"images/aa-termiti-0286b8.avif",
     "title":"Macrotermes bellicosus minor soldier.jpg",
     "creator":"ETF89",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Macrotermes_bellicosus_minor_soldier.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Pale termite workers and a soldier with a big orange head among crumbs of soil",
     "caption":"Macrotermes workers and a soldier.",
     "ratio":1.3462
    },
    {
     "id":"aa-cattedrale",
     "src":"images/aa-cattedrale-5ab520.avif",
     "title":"Flickr - brewbooks - Cathedral Termite Mound - Litchfield National Park.jpg",
     "creator":"brewbooks from near Seattle, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Flickr_-_brewbooks_-_Cathedral_Termite_Mound_-_Litchfield_National_Park.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A huge ridged termite mound, taller than the young trees around it, in open woodland",
     "caption":"A cathedral termite mound in Litchfield National Park, Australia.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"brit-termite",
     "label":"Britannica, «Termite»",
     "url":"https://www.britannica.com/animal/termite",
     "note":"Some African Macrotermes mounds reach 8–9 m; physogastric queens up to 11 cm, as many as 36,000 eggs a day."
    },
    {
     "id":"guinness-mound",
     "label":"Guinness World Records, «Tallest termite mound»",
     "url":"https://www.guinnessworldrecords.com/world-records/106950-tallest-termite-mound",
     "note":"Cathedral termite chimneys up to 8 m; scaled to human size, equivalent to four Burj Khalifas stacked."
    },
    {
     "id":"king-2015",
     "label":"King, Ocko & Mahadevan, PNAS 112 (2015)",
     "url":"https://doi.org/10.1073/pnas.1423242112",
     "note":"Odontotermes obesus mounds in India: thin outer flutes heat up in the day, air rises in the flutes and sinks in the chimney; reversed at night. The mound 'breathes' once a day."
    },
    {
     "id":"ocko-2017",
     "label":"Ocko et al., J. Exp. Biol. 220 (2017)",
     "url":"https://dash.harvard.edu/entities/publication/228b64b3-5e27-4058-9153-6a09bacfa79e",
     "note":"Same solar-driven mechanism in the African Macrotermes michaelseni."
    },
    {
     "id":"grigg-1973",
     "label":"Grigg, Aust. J. Zool. 21 (1973)",
     "url":"https://connectsci.au/zo/article/21/2/231/41980/Some-Consequences-of-the-Shape-and-Orientation-of",
     "note":"North–south wedge: rapid warming in the morning, low profile to the midday sun, warmth kept late into the day."
    },
    {
     "id":"eastgate",
     "label":"Eastgate Centre, Harare (Mick Pearce, 1996)",
     "url":"https://en.wikipedia.org/wiki/Eastgate_Centre,_Harare",
     "note":"Passive cooling inspired by termite mounds; far less energy than a conventionally cooled building."
    },
    {
     "id":"martin-2018",
     "label":"Martin et al., Current Biology 28 (2018)",
     "url":"https://salford-repository.worktribe.com/OutputFile/1490819",
     "note":"About 200 million Syntermes dirus mounds in NE Brazil, ~2.5 m tall, 9 m wide, over 230,000 km², up to ~4,000 years old; spoil heaps from tunnels, not nests."
    },
    {
     "id":"berkeley-iso",
     "label":"UC Berkeley, Isoptera chapter",
     "url":"https://cnr.berkeley.edu/upmc/documents/isoptera_book_chapter.pdf",
     "note":"Termites are closely related to cockroaches; workers are wingless and, in most families, blind."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  }
 },
 "castori":{
  "journey":{
   "id":"architetti-animali/castori@A2",
   "lessonKey":"architetti-animali/castori",
   "level":"A2",
   "minutes":20,
   "title":"I castori: ingegneri dei fiumi",
   "titleEn":"Beavers: River Engineers",
   "plainKickers":true,
   "labels":{
    "hook":"I castori: ingegneri dei fiumi",
    "practice1":"Pattern",
    "practice2":"Ripasso: i castori"
   },
   "hook":{
    "imageId":"aa-castoro",
    "question":"Secondo te, quanto è lunga la diga di castori più lunga del mondo?",
    "en":"How long do you think the world's longest beaver dam is?",
    "prediction":{
     "options":[{"it":"Ottantacinque metri","en":"Eighty-five metres"},{"it":"Ottocentocinquanta metri","en":"Eight hundred and fifty metres"},{"it":"Otto chilometri","en":"Eight kilometres"}],
     "answer":"About 850 metres: it was found on satellite images in 2007."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo un ingegnere che lavora di notte, con i denti.",
     "en":"Hi! Today we meet an engineer who works at night, with its teeth."
    },
    "warmup":[
     {"it":"il castoro","en":"beaver"},
     {"it":"il fiume","en":"river"},
     {"it":"la diga","en":"dam"},
     {"it":"il ramo","en":"branch"},
     {"it":"il ghiaccio","en":"ice"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The beaver takes things and moves them: lo, la, li, le. Let's catch the pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about something you built or fixed."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: from twelve hundred beavers to over a million."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il boscaiolo",
     "title":"Un ingegnere con i denti",
     "titleEn":"An Engineer with Teeth",
     "blocks":[{"type":"image","imageId":"aa-tronco","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Il castoro è il roditore più grande d'Europa: può pesare più di venti chili.","en":"The beaver is the largest rodent in Europe: it can weigh more than twenty kilos."},{"id":"a2","it":"Vive vicino ai fiumi e ai laghi, e ha sempre con sé il suo attrezzo migliore: i denti.","en":"It lives near rivers and lakes, and always has its best tool with it: its teeth."},{"id":"a3","it":"Sono arancioni, perché lo smalto contiene ferro, e non smettono mai di crescere.","en":"They're orange, because the enamel contains iron, and they never stop growing."}]},{"type":"p","sentences":[{"id":"a4","it":"Il castoro sceglie un albero e lo rosicchia tutto intorno, finché cade.","en":"The beaver chooses a tree and gnaws all the way round it, until it falls.","gap":{"id":"gp-architetti-castori-A2","answer":"lo","options":["lo","la","li"]}},{"id":"a5","it":"Un salice più grosso di una gamba? Gli bastano pochi minuti.","en":"A willow thicker than a leg? A few minutes are enough for it."},{"id":"a6","it":"Poi taglia i rami, li trascina fino all'acqua e li porta via nuotando.","en":"Then it cuts off the branches, drags them to the water and takes them away by swimming."},{"id":"a7","it":"Il legno, in realtà, non lo mangia: mangia la corteccia, le foglie e le piante d'acqua, e il legno lo usa per costruire.","en":"It doesn't actually eat the wood: it eats the bark, leaves and water plants, and it uses the wood for building."}]},{"type":"fox","line":{"expression":"pleased","text":"Iron in the teeth. I'd settle for never having to go to the dentist."}},{"type":"p","sentences":[{"id":"a8","it":"In acqua il castoro è a casa sua.","en":"In the water the beaver is at home."},{"id":"a9","it":"Ha le zampe posteriori palmate e una coda piatta che usa come timone.","en":"It has webbed hind feet and a flat tail that it uses as a rudder."},{"id":"a10","it":"Quando si tuffa chiude il naso e le orecchie, e può restare sotto fino a quindici minuti.","en":"When it dives it closes its nose and ears, and it can stay under for up to fifteen minutes."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la diga",
     "title":"Fermare il fiume",
     "titleEn":"Stopping the River",
     "blocks":[{"type":"image","imageId":"aa-tana","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Perché il castoro costruisce una diga?","en":"Why does the beaver build a dam?"},{"id":"b2","it":"Perché ha bisogno di acqua profonda e tranquilla intorno alla sua casa.","en":"Because it needs deep, calm water around its home."},{"id":"b3","it":"La casa del castoro si chiama tana: è una cupola di rami e fango, spesso in mezzo all'acqua.","en":"The beaver's home is called a lodge: it's a dome of sticks and mud, often in the middle of the water."},{"id":"b4","it":"Gli ingressi sono sott'acqua, così i predatori non la trovano.","en":"The entrances are underwater, so predators can't find it."}]},{"type":"p","sentences":[{"id":"b5","it":"D'inverno il lago gela, ma sotto il ghiaccio l'acqua resta liquida.","en":"In winter the pond freezes, but under the ice the water stays liquid."},{"id":"b6","it":"Lì, sul fondo, il castoro tiene la sua scorta di rami: la mangia un po' alla volta, fino alla primavera.","en":"There, on the bottom, the beaver keeps its store of branches: it eats it a little at a time, until spring."},{"id":"b7","it":"Ma se l'acqua è troppo bassa, gela tutta: niente cibo e niente uscita.","en":"But if the water is too shallow, it all freezes: no food and no way out."}]},{"type":"dam","id":"aa2a2-dam","prompt":"Arriva l'inverno: il lago gelerà. Costruisci una diga alta abbastanza perché l'ingresso della tana resti sotto il ghiaccio.","en":"Winter is coming: the pond will freeze. Build a dam high enough for the lodge entrance to stay below the ice.","need":3,"max":4,"btns":{"rami":{"it":"rami"},"fango":{"it":"fango e sassi"},"inverno":{"it":"inverno"}},"level":{"it":"Acqua profonda: #"},"depths":["mezzo metro","un metro","un metro e mezzo","due metri","due metri e mezzo"],"msgs":{"leak":{"it":"I rami da soli non bastano: l'acqua passa nei buchi.","en":"Sticks alone aren't enough: the water gets through the gaps."},"sealed":{"it":"Il fango chiude i buchi: l'acqua sale.","en":"The mud plugs the gaps: the water rises."},"tooLow":{"it":"Il ghiaccio blocca l'ingresso della tana! Ci vuole più acqua.","en":"The ice blocks the lodge entrance! You need more water."},"ok":{"it":"Sotto il ghiaccio l'acqua resta liquida: il castoro nuota fino ai suoi rami.","en":"Under the ice the water stays liquid: the beaver swims to its branches."}},"done":{"it":"Ecco perché il castoro costruisce dighe: per avere acqua profonda tutto l'anno.","en":"That's why beavers build dams: to have deep water all year round."}},{"type":"p","sentences":[{"id":"b8","it":"Per costruire la diga, il castoro mette rami e tronchi di traverso nel fiume.","en":"To build the dam, the beaver lays branches and logs across the river."},{"id":"b9","it":"Poi li copre con fango, sassi e foglie, e chiude ogni buco.","en":"Then it covers them with mud, stones and leaves, and plugs every hole."},{"id":"b10","it":"Dietro la diga l'acqua sale e nasce un lago nuovo, pieno di pesci, rane e uccelli.","en":"Behind the dam the water rises and a new pond appears, full of fish, frogs and birds."}]},{"type":"useful","id":"aa2a2-u-darsi","it":"Datti da fare!","en":"Get busy! / Get a move on!","when":"When your flatmate has spent all Sunday on the sofa.","note":"Nobody ever needs to say it to a beaver."},{"type":"fox","line":{"expression":"wink","text":"A whole new lake, just to keep the fridge cold. That's commitment."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il suono",
     "title":"Il castoro ascolta",
     "titleEn":"The Beaver Listens",
     "blocks":[{"type":"image","imageId":"aa-diga","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Una diga perde sempre un po' d'acqua, e il castoro la controlla ogni notte.","en":"A dam always leaks a little water, and the beaver checks it every night."},{"id":"c2","it":"Ma come trova i buchi, al buio?","en":"But how does it find the holes, in the dark?"}]},{"type":"leak","id":"aa2a2-leak","prompt":"Sei un castoro: di notte non vedi bene. Tocca la diga e ascolta: dove passa l'acqua?","en":"You're a beaver: you can't see well at night. Tap the dam and listen: where is the water getting through?","spots":6,"rounds":[4,1],"round":{"it":"Buco numero #"},"start":{"it":"Tocca un punto della diga.","en":"Tap a spot on the dam."},"far":{"it":"Silenzio, o quasi: il buco è lontano.","en":"Silence, or nearly: the hole is far away."},"near":{"it":"Si sente l'acqua! Sei vicino.","en":"You can hear the water! You're close."},"found":{"it":"Eccolo! Il castoro lo chiude con fango e rami.","en":"There it is! The beaver plugs it with mud and sticks."},"nextBtn":{"it":"Un altro buco","en":"Another hole"},"speaker":{"q":{"it":"Esperimento: uno scienziato mette un altoparlante con il rumore dell'acqua su un pavimento asciutto. Che cosa fa il castoro?","en":"Experiment: a scientist puts a loudspeaker playing running water on a dry floor. What does the beaver do?"},"opts":[{"id":"copre","it":"Lo copre di rami e fango."},{"id":"niente","it":"Niente: non c'è acqua."},{"id":"scappa","it":"Scappa."}],"ans":"copre","wrong":{"it":"Ricorda: il castoro non guarda, ascolta.","en":"Remember: the beaver doesn't look, it listens."},"say":{"it":"Lo copre: per il castoro, rumore d'acqua vuol dire buco.","en":"It covers it: to a beaver, the sound of water means a hole."}},"done":{"it":"Il castoro non guarda: ascolta.","en":"The beaver doesn't look: it listens."}},{"type":"p","sentences":[{"id":"c3","it":"Negli anni Sessanta il biologo svedese Lars Wilsson ha fatto un esperimento famoso.","en":"In the 1960s the Swedish biologist Lars Wilsson did a famous experiment."},{"id":"c4","it":"Ha messo un altoparlante su un pavimento di cemento e l'ha acceso: si sentiva il rumore dell'acqua che scorre.","en":"He put a loudspeaker on a concrete floor and switched it on: you could hear the sound of running water."},{"id":"c5","it":"I castori l'hanno coperto di rami e fango, anche se lì non c'era una goccia d'acqua.","en":"The beavers covered it with sticks and mud, even though there wasn't a drop of water there."},{"id":"c6","it":"Per loro il rumore dell'acqua vuol dire una cosa sola: c'è un buco, chiudilo!","en":"For them the sound of water means only one thing: there's a hole, plug it!"}]},{"type":"p","sentences":[{"id":"c7","it":"In Italia i castori sono spariti nel Cinquecento: li hanno cacciati per la pelliccia e per la carne.","en":"In Italy beavers disappeared in the 1500s: they were hunted for their fur and meat."},{"id":"c8","it":"Nel 2018 un castoro è tornato da solo dall'Austria, nei boschi di Tarvisio, in Friuli.","en":"In 2018 a beaver came back on its own from Austria, into the woods of Tarvisio, in Friuli."},{"id":"c9","it":"Oggi ci sono castori anche in Toscana, in Umbria e nelle Marche, ma lì qualcuno li ha portati di nascosto.","en":"Today there are beavers in Tuscany, Umbria and the Marche too, but there someone brought them in secret."}]},{"type":"readmore","id":"aa2a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"La diga che si vede dal cielo","en":"The dam you can see from the sky"},"sentences":[{"id":"aa2a2-more-1","it":"Nel 2007 lo scienziato canadese Jean Thie stava studiando le immagini dei satelliti su Google Earth.","en":"In 2007 the Canadian scientist Jean Thie was studying satellite images on Google Earth."},{"id":"aa2a2-more-2","it":"Cercava i segni del ghiaccio che si scioglie nel nord del Canada.","en":"He was looking for signs of thawing ground in northern Canada."},{"id":"aa2a2-more-3","it":"A un certo punto ha visto una lunga linea curva in mezzo a una palude, nel parco nazionale di Wood Buffalo.","en":"At one point he saw a long curved line in the middle of a marsh, in Wood Buffalo National Park."},{"id":"aa2a2-more-4","it":"Era una diga di castori lunga circa ottocentocinquanta metri: la più lunga del mondo.","en":"It was a beaver dam about eight hundred and fifty metres long: the longest in the world."},{"id":"aa2a2-more-5","it":"Probabilmente ci hanno lavorato molte generazioni di castori.","en":"Probably many generations of beavers have worked on it."},{"id":"aa2a2-more-6","it":"Il posto è così isolato che quasi nessuno l'ha mai vista dal vivo.","en":"The place is so remote that almost nobody has ever seen it in person."},{"id":"aa2a2-more-7","it":"Neanche i guardiaparco sapevano che c'era.","en":"Not even the park rangers knew it was there."}]},{"type":"fox","line":{"expression":"thinking","text":"Eight hundred and fifty metres of dam, and no one noticed. Beavers don't do publicity."}}]
    }
   ],
   "annotations":{
    "taglia":{
     "lemma":"tagliare",
     "en":"cuts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sale":{
     "lemma":"salire",
     "en":"rises, goes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "primavera":{
     "lemma":"primavera",
     "en":"spring",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "controlla":{
     "lemma":"controllare",
     "en":"checks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "uscita":{
     "lemma":"uscita",
     "en":"way out, exit",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"they find",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "venti":{
     "lemma":"venti",
     "en":"twenty",
     "pos":"number"
    },
    "perde":{
     "lemma":"perdere",
     "en":"loses; leaks («perde acqua»)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sessanta":{
     "lemma":"sessanta",
     "en":"sixty («gli anni Sessanta» = the 1960s)",
     "pos":"number"
    },
    "acceso":{
     "lemma":"accendere",
     "en":"switched on",
     "pos":"verb",
     "infl":"past participle, masculine singular"
    },
    "nascosto":{
     "lemma":"nascondere",
     "en":"hidden («di nascosto» = in secret)",
     "pos":"verb",
     "infl":"past participle"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"half; «in mezzo a» = in the middle of",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sola":{
     "lemma":"solo",
     "en":"alone («da sola» = by herself)",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "realtà":{
     "lemma":"realtà",
     "en":"reality («in realtà» = actually)",
     "pos":"noun",
     "infl":"feminine"
    }
   },
   "phrases":[
    {
     "it":"finché",
     "en":"until"
    },
    {
     "it":"di nascosto",
     "en":"in secret"
    },
    {
     "it":"datti da fare",
     "en":"get busy"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g16",
    "title":"Lo rosicchia, li porta: i pronomi diretti",
    "titleEn":"It gnaws it, it carries them: direct object pronouns",
    "slides":[
     {"tab":"1","title":"Instead of repeating the thing","sub":"lo, la, li, le go before the verb","columns":[{"head":"maschile","accent":true,"rows":[{"left":"l'albero","it":"{lo} rosicchia"},{"left":"i rami","it":"{li} porta"}]},{"head":"femminile","rows":[{"left":"la tana","it":"{la} costruisce"},{"left":"le foglie","it":"{le} mangia"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa2a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g16"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa2a2-pic",
     "kind":"pickimg",
     "tags":["vocab:castoro","vocab:fiume"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il castoro","en":"the beaver","options":[{"pic":"🦫","ok":true,"label":"beaver"},{"pic":"🐿️","label":"squirrel"},{"pic":"🦔","label":"hedgehog"},{"pic":"🐇","label":"rabbit"}]},{"it":"il ghiaccio","en":"the ice","options":[{"pic":"🧊","ok":true,"label":"ice"},{"pic":"🔥","label":"fire"},{"pic":"🌵","label":"cactus"},{"pic":"🍋","label":"lemon"}]},{"it":"il tronco","en":"the log","options":[{"pic":"🪵","ok":true,"label":"log"},{"pic":"🧱","label":"brick"},{"pic":"🪨","label":"rock"},{"pic":"🧵","label":"thread"}]},{"it":"il dente","en":"the tooth","options":[{"pic":"🦷","ok":true,"label":"tooth"},{"pic":"👂","label":"ear"},{"pic":"👃","label":"nose"},{"pic":"🦶","label":"foot"}]}]
    },
    {
     "id":"aa2a2-lines",
     "kind":"lines",
     "tags":["vocab:diga","vocab:tana"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la diga","en":"dam"},{"it":"la tana","en":"lodge, den"},{"it":"il ramo","en":"branch"},{"it":"il fango","en":"mud"},{"it":"la coda","en":"tail"}]
    },
    {
     "id":"aa2a2-tr",
     "kind":"transform",
     "tags":["grammar:g16"],
     "hint":"lo (masc. sing.), la (fem. sing.), li (masc. pl.), le (fem. pl.)",
     "explain":"l'albero → lo, la tana → la, i rami → li, le foglie → le",
     "prompt":"Non ripetere: usa il pronome.",
     "en":"Don't repeat: use the pronoun.",
     "items":[{"from":{"it":"Il castoro rosicchia l'albero.","en":"The beaver gnaws the tree."},"before":"Il castoro ","after":" rosicchia.","options":["lo","la","li"],"answer":"lo","en":"The beaver gnaws it."},{"from":{"it":"Il castoro porta i rami nel fiume.","en":"The beaver carries the branches to the river."},"before":"Il castoro ","after":" porta nel fiume.","options":["li","le","lo"],"answer":"li","en":"The beaver carries them to the river."},{"from":{"it":"Il castoro costruisce la tana.","en":"The beaver builds the lodge."},"before":"Il castoro ","after":" costruisce.","options":["la","lo","le"],"answer":"la","en":"The beaver builds it."}]
    },
    {
     "id":"aa2a2-odd",
     "kind":"odd",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Quale cosa non serve per la diga?",
     "en":"Which thing isn't needed for the dam?",
     "odd":3,
     "items":[{"it":"i rami","en":"branches","pic":"🌿"},{"it":"il fango","en":"mud","pic":"🟫"},{"it":"i sassi","en":"stones","pic":"🪨"},{"it":"il vetro","en":"glass","pic":"🪟"}],
     "why":{"it":"Il castoro usa rami, fango e sassi. Il vetro no!","en":"The beaver uses branches, mud and stones. Not glass!"}
    },
    {
     "id":"aa2a2-chat",
     "kind":"chat",
     "tags":["grammar:g16","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"aa2a2-chat","turns":[{"fox":{"it":"Guarda quel castoro! Che cosa fa con l'albero?","en":"Look at that beaver! What's it doing with the tree?"},"pick":{"before":"","after":" rosicchia tutto intorno.","words":[{"it":"Lo"},{"it":"La","reply":{"it":"L'albero è maschile: lo.","en":"Albero is masculine: lo."}},{"it":"Li","reply":{"it":"È un albero solo: lo.","en":"It's just one tree: lo."}}],"en":"It gnaws all the way round it."}},{"fox":{"it":"E i rami, dove li mette?","en":"And the branches, where does it put them?"},"pick":{"before":"","after":" porta nel fiume.","words":[{"it":"Li"},{"it":"Lo","reply":{"it":"Sono tanti rami: li.","en":"There are lots of branches: li."}},{"it":"Le","reply":{"it":"I rami sono maschili: li.","en":"Rami is masculine: li."}}],"en":"It takes them to the river."}},{"fox":{"it":"E la tana? Dove la costruisce?","en":"And the lodge? Where does it build it?"},"pick":{"before":"","after":" costruisce in mezzo al lago.","words":[{"it":"La"},{"it":"Lo","reply":{"it":"La tana è femminile: la.","en":"Tana is feminine: la."}},{"it":"Le","reply":{"it":"È una tana sola: la.","en":"It's just one lodge: la."}}],"en":"It builds it in the middle of the pond."}}],"end":{"it":"Lo rosicchia, li porta, la costruisce: che lavoratore!","en":"Gnaws it, carries them, builds it: what a worker!"}}
    },
    {
     "id":"aa2a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Il castoro può pesare più di venti chili.","Può restare sott'acqua fino a quindici minuti.","Nel 2018 un castoro è tornato in Italia."],
     "questions":[{"q":{"it":"Quanto pesa il castoro?","en":"How much does the beaver weigh?"},"opts":[{"it":"più di venti chili","en":"more than 20 kilos","ok":true},{"it":"due chili","en":"two kilos"},{"it":"duecento chili","en":"200 kilos"}]},{"q":{"it":"Quanto può restare sott'acqua?","en":"How long can it stay underwater?"},"opts":[{"it":"fino a quindici minuti","en":"up to 15 minutes","ok":true},{"it":"quindici secondi","en":"15 seconds"},{"it":"un'ora","en":"an hour"}]},{"q":{"it":"Quando è tornato in Italia un castoro?","en":"When did a beaver come back to Italy?"},"opts":[{"it":"nel 2018","en":"in 2018","ok":true},{"it":"nel 1918","en":"in 1918"},{"it":"nel 2008","en":"in 2008"}]}]
    },
    {
     "id":"aa2a2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Wilsson ha messo un ___ sul pavimento. Si sentiva il rumore dell'___. I castori l'hanno coperto di rami e ___.",
     "answers":[["altoparlante"],["acqua"],["fango"]],
     "extra":["vento","vetro"],
     "done":{"it":"Rumore d'acqua? Allora c'è un buco!","en":"Sound of water? Then there's a hole!"}
    },
    {
     "id":"aa2a2-translate",
     "kind":"vocab",
     "tags":["vocab:castoro","vocab:diga"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦫","en":"the beaver","answer":"il castoro","alt":["castoro"]},{"pic":"🧊","en":"the ice","answer":"il ghiaccio","alt":["ghiaccio"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Racconta una cosa che hai costruito o riparato.",
    "en":"Tell me about something you built or fixed.",
    "hints":["Use the passato prossimo and the pronouns lo, la, li, le: l'ho comprato, l'ho montata, li ho tagliati.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Le cose","it":"uno scaffale","en":"a shelf"},
     {"group":"Le cose","it":"una bicicletta","en":"a bicycle"},
     {"group":"Le cose","it":"un tavolo","en":"a table"},
     {"group":"I verbi","it":"riparare","en":"to repair"},
     {"group":"I verbi","it":"montare","en":"to assemble"},
     {"group":"I verbi","it":"dipingere","en":"to paint"}
    ],
    "frames":[
     {"it":"Una volta ho ___.","en":"Once I …","options":[["costruito uno scaffale","riparato una bicicletta","montato un tavolo"]]},
     {"it":"L'ho fatto ___.","en":"I did it …","options":[["da solo","da sola","con un amico"]]},
     {"it":"Alla fine ___.","en":"In the end …","options":[["l'ho dipinto di blu","l'ho regalato a mia madre","l'ho usato per anni"]]}
    ],
    "starter":"Una volta ho costruito…",
    "minWords":15,
    "lessonWords":["lo","la","li","l'ho","costruito","riparato"],
    "example":"Una volta ho costruito uno scaffale per i libri. L'ho fatto con mio padre. Abbiamo tagliato il legno e l'abbiamo dipinto di verde. Lo uso ancora oggi.",
    "speaking":{
     "it":"Racconta il tuo lavoro a voce.",
     "en":"Tell the story out loud."
    },
    "blocks":[
     {"type":"words","id":"aa2a2-words"},
     {"type":"exercise","ex":{"id":"aa2a2-y-build","kind":"build","tags":["grammar:g16"],"hint":"Il castoro…","explain":"","en":"The beaver carries them to the river.","tiles":["Il","castoro","li","porta","nel","fiume"],"extra":["lo"]}}
    ]
   },
   "funFact":{
    "title":"Il grande ritorno",
    "titleEn":"The great comeback",
    "fact":"Cento anni fa in tutta l'Europa e l'Asia restavano circa milleduecento castori europei; oggi sono più di un milione e mezzo.",
    "factEn":"A hundred years ago only about 1,200 Eurasian beavers were left in all of Europe and Asia; today there are more than a million and a half.",
    "sourceIds":["halley-2020"],
    "tags":["architetti-animali"],
    "imageId":"aa-castoro"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Fiumi d'Europa e del Canada"
   },
   "images":[
    {
     "id":"aa-castoro",
     "src":"images/aa-castoro-c83339.avif",
     "title":"Bever - Eurasian beaver - Castor fiber 2.jpg",
     "creator":"Bouke ten Cate",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Bever_-_Eurasian_beaver_-_Castor_fiber_2.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A wet brown beaver sitting at the water's edge among chewed twigs",
     "caption":"A Eurasian beaver in Trondheim, Norway.",
     "ratio":1.2951
    },
    {
     "id":"aa-tronco",
     "src":"images/aa-tronco-cadb18.avif",
     "title":"Tree gnawed at by european beaver 01.jpg",
     "creator":"Gzzz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Tree_gnawed_at_by_european_beaver_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A tree trunk gnawed into an hourglass shape by a beaver, lying by a lake",
     "caption":"A tree felled by beavers near Lausanne, Switzerland.",
     "ratio":1.4989
    },
    {
     "id":"aa-tana",
     "src":"images/aa-tana-5e7059.avif",
     "title":"Beaver lodge (51464415003).jpg",
     "creator":"U.S. Fish and Wildlife Service - Midwest Region",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Beaver_lodge_(51464415003).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"A dome-shaped heap of sticks rising from the water of a marshy lake",
     "caption":"A beaver lodge in Superior National Forest, Minnesota.",
     "ratio":1.4973
    },
    {
     "id":"aa-diga",
     "src":"images/aa-diga-48a64e.avif",
     "title":"Beaver Dam Bantam River 1.jpg",
     "creator":"Versageek",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Beaver_Dam_Bantam_River_1.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A long beaver dam of sticks holding back a still pond that reflects autumn trees",
     "caption":"A beaver dam on the Bantam River, Connecticut.",
     "ratio":1.7305
    }
   ],
   "sources":[
    {
     "id":"nzp-beaver",
     "label":"Smithsonian's National Zoo, «North American beaver»",
     "url":"https://nationalzoo.si.edu/animals/north-american-beaver",
     "note":"Orange incisors from iron in the enamel; teeth grow continuously; up to 15 minutes underwater; lodges with underwater entrances."
    },
    {
     "id":"mdc-beaver",
     "label":"Missouri Dept. of Conservation, «Leave it to beavers»",
     "url":"https://mdc.mo.gov/magazines/xplor/2017-05/leave-it-beavers",
     "note":"A willow thicker than your leg can be felled in under five minutes."
    },
    {
     "id":"wilsson",
     "label":"Lars Wilsson's experiments (1960s), reported by Britannica and Mental Floss",
     "url":"https://www.mentalfloss.com/animals/sound-running-water-puts-beavers-mood-build",
     "note":"Beavers built over a loudspeaker playing running water, even on a dry concrete floor."
    },
    {
     "id":"guinness-dam",
     "label":"Guinness World Records, «Longest beaver dam»",
     "url":"https://www.guinnessworldrecords.com/world-records/longest-beaver-dam",
     "note":"About 850 m, Wood Buffalo National Park, Alberta; spotted by Jean Thie on satellite images in 2007."
    },
    {
     "id":"ilpost-castori",
     "label":"Il Post, «Cosa sappiamo del ritorno dei castori in Toscana» (2023)",
     "url":"https://www.ilpost.it/2023/02/23/castori-centro-italia-reintroduzione-illegale/",
     "note":"Extinct in Italy since the 1500s; back since 2018 in the north-east from Austria; in central Italy brought illegally."
    },
    {
     "id":"halley-2020",
     "label":"Halley, Saveljev & Rosell, Mammal Review (2020)",
     "url":"https://beavertrust.org/journal-article/population-and-distribution-of-european-beavers-castor-fiber/",
     "note":"About 1,200 Eurasian beavers a century ago; at least 1.5 million by 2020."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  },
  "journeyA1":{
   "id":"architetti-animali/castori@A1",
   "lessonKey":"architetti-animali/castori",
   "level":"A1",
   "minutes":15,
   "title":"I castori: ingegneri dei fiumi",
   "titleEn":"Beavers: River Engineers",
   "plainKickers":true,
   "labels":{
    "hook":"I castori: ingegneri dei fiumi",
    "practice1":"Pattern",
    "practice2":"Ripasso: i castori"
   },
   "hook":{
    "imageId":"aa-castoro",
    "question":"Quanto è lunga la diga di castori più lunga del mondo?",
    "en":"How long is the world's longest beaver dam?",
    "prediction":{
     "options":[{"it":"Ottantacinque metri","en":"Eighty-five metres"},{"it":"Ottocentocinquanta metri","en":"Eight hundred and fifty metres"},{"it":"Otto chilometri","en":"Eight kilometres"}],
     "answer":"About 850 metres, in Canada."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo un animale che costruisce laghi.",
     "en":"Hi! Today we meet an animal that builds lakes."
    },
    "warmup":[
     {"it":"il castoro","en":"beaver"},
     {"it":"il fiume","en":"river"},
     {"it":"l'albero","en":"tree"},
     {"it":"il dente","en":"tooth"},
     {"it":"il ghiaccio","en":"ice"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The beaver's verbs end in -a and -ano. Let's catch the pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about your week, beaver-style."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: from twelve hundred beavers to over a million."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il boscaiolo",
     "title":"Un ingegnere con i denti",
     "titleEn":"An Engineer with Teeth",
     "blocks":[{"type":"image","imageId":"aa-tronco","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Il castoro è un roditore grande: pesa più di venti chili.","en":"The beaver is a big rodent: it weighs more than twenty kilos."},{"id":"a2","it":"Abita vicino ai fiumi e ai laghi, e lavora soprattutto di notte.","en":"It lives near rivers and lakes, and works mostly at night."},{"id":"a3","it":"Ha i denti arancioni e molto forti.","en":"It has orange, very strong teeth."},{"id":"a4","it":"I denti crescono sempre, per tutta la vita.","en":"Its teeth keep growing, all its life."}]},{"type":"p","sentences":[{"id":"a5","it":"I castori tagliano gli alberi con i denti.","en":"Beavers cut down trees with their teeth.","gap":{"id":"gp-architetti-castori-A1","answer":"tagliano","options":["tagliano","taglia","tagli"]}},{"id":"a6","it":"Poi portano i rami nell'acqua.","en":"Then they carry the branches into the water."},{"id":"a7","it":"Il castoro mangia la corteccia, le foglie e le piante, ma il legno lo usa per costruire.","en":"The beaver eats bark, leaves and plants, but it uses the wood for building."},{"id":"a8","it":"Il castoro nuota molto bene: ha una coda piatta e le zampe palmate.","en":"The beaver swims very well: it has a flat tail and webbed feet."},{"id":"a9","it":"Resta sott'acqua anche quindici minuti!","en":"It can stay underwater for fifteen minutes!"}]},{"type":"fox","line":{"expression":"pleased","text":"Orange teeth that never stop growing. I'd need a very big toothbrush."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la diga",
     "title":"Fermare il fiume",
     "titleEn":"Stopping the River",
     "blocks":[{"type":"image","imageId":"aa-tana","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il castoro abita in una tana di rami e fango.","en":"The beaver lives in a lodge of sticks and mud."},{"id":"b2","it":"La tana è in mezzo all'acqua, e l'ingresso è sott'acqua.","en":"The lodge is in the middle of the water, and the entrance is underwater."},{"id":"b3","it":"Così i predatori non entrano.","en":"That way predators can't get in."},{"id":"b4","it":"Ma l'acqua deve essere profonda: per questo il castoro costruisce una diga.","en":"But the water has to be deep: that's why the beaver builds a dam."}]},{"type":"dam","id":"aa2a1-dam","prompt":"Arriva l'inverno. Costruisci la diga: l'acqua deve essere profonda!","en":"Winter is coming. Build the dam: the water has to be deep!","need":3,"max":4,"btns":{"rami":{"it":"rami"},"fango":{"it":"fango e sassi"},"inverno":{"it":"inverno"}},"level":{"it":"Acqua profonda: #"},"depths":["mezzo metro","un metro","un metro e mezzo","due metri","due metri e mezzo"],"msgs":{"leak":{"it":"I rami da soli non bastano: l'acqua passa nei buchi.","en":"Sticks alone aren't enough: the water gets through the gaps."},"sealed":{"it":"Il fango chiude i buchi: l'acqua sale.","en":"The mud plugs the gaps: the water rises."},"tooLow":{"it":"Il ghiaccio blocca l'ingresso della tana! Ci vuole più acqua.","en":"The ice blocks the lodge entrance! You need more water."},"ok":{"it":"Sotto il ghiaccio l'acqua resta liquida: il castoro nuota fino ai suoi rami.","en":"Under the ice the water stays liquid: the beaver swims to its branches."}},"done":{"it":"Ecco perché il castoro costruisce dighe: per avere acqua profonda tutto l'anno.","en":"That's why beavers build dams: to have deep water all year round."}},{"type":"p","sentences":[{"id":"b5","it":"Il castoro mette rami, fango e sassi nel fiume.","en":"The beaver puts branches, mud and stones in the river."},{"id":"b6","it":"La diga ferma il fiume, e l'acqua diventa un lago.","en":"The dam stops the river, and the water becomes a pond."},{"id":"b7","it":"Nel lago nuovo arrivano pesci, rane e uccelli.","en":"Fish, frogs and birds come to the new pond."},{"id":"b8","it":"D'inverno l'acqua gela sopra, ma sotto il ghiaccio resta liquida.","en":"In winter the water freezes on top, but under the ice it stays liquid."},{"id":"b9","it":"Il castoro non dorme tutto l'inverno: nuota sotto il ghiaccio e mangia i suoi rami.","en":"The beaver doesn't sleep all winter: it swims under the ice and eats its branches."}]},{"type":"useful","id":"aa2a1-u-darsi","it":"Datti da fare!","en":"Get busy! / Get a move on!","when":"When your flatmate has spent all Sunday on the sofa.","note":"Nobody ever needs to say it to a beaver."},{"type":"fox","line":{"expression":"wink","text":"A whole new lake, just to keep the fridge cold. That's commitment."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il suono",
     "title":"Il castoro ascolta",
     "titleEn":"The Beaver Listens",
     "blocks":[{"type":"image","imageId":"aa-diga","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"La diga perde sempre un po' d'acqua.","en":"The dam always leaks a little water."},{"id":"c2","it":"Di notte il castoro controlla la diga.","en":"At night the beaver checks the dam."},{"id":"c3","it":"Non guarda: ascolta.","en":"It doesn't look: it listens."},{"id":"c4","it":"Il rumore dell'acqua vuol dire: c'è un buco!","en":"The sound of water means: there's a hole!"},{"id":"c5","it":"Se sente l'acqua che passa, trova il buco e lo chiude con fango e rami.","en":"If it hears water getting through, it finds the hole and plugs it with mud and sticks."}]},{"type":"leak","id":"aa2a1-leak","prompt":"Sei un castoro. Tocca la diga e ascolta: dov'è il buco?","en":"You're a beaver. Tap the dam and listen: where's the hole?","spots":6,"rounds":[4,1],"round":{"it":"Buco numero #"},"start":{"it":"Tocca un punto della diga.","en":"Tap a spot on the dam."},"far":{"it":"Silenzio, o quasi: il buco è lontano.","en":"Silence, or nearly: the hole is far away."},"near":{"it":"Si sente l'acqua! Sei vicino.","en":"You can hear the water! You're close."},"found":{"it":"Eccolo! Il castoro lo chiude con fango e rami.","en":"There it is! The beaver plugs it with mud and sticks."},"nextBtn":{"it":"Un altro buco","en":"Another hole"},"speaker":{"q":{"it":"Uno scienziato mette un altoparlante con il rumore dell'acqua sul pavimento. Non c'è acqua. Che cosa fa il castoro?","en":"Experiment: a scientist puts a loudspeaker playing running water on a dry floor. What does the beaver do?"},"opts":[{"id":"copre","it":"Lo copre di rami e fango."},{"id":"niente","it":"Niente: non c'è acqua."},{"id":"scappa","it":"Scappa."}],"ans":"copre","wrong":{"it":"Ricorda: il castoro non guarda, ascolta.","en":"Remember: the beaver doesn't look, it listens."},"say":{"it":"Lo copre: per il castoro, rumore d'acqua vuol dire buco.","en":"It covers it: to a beaver, the sound of water means a hole."}},"done":{"it":"Il castoro non guarda: ascolta.","en":"The beaver doesn't look: it listens."}},{"type":"p","sentences":[{"id":"c6","it":"Uno scienziato svedese mette un altoparlante con il rumore dell'acqua su un pavimento asciutto.","en":"A Swedish scientist puts a loudspeaker playing the sound of water on a dry floor."},{"id":"c7","it":"I castori portano rami e fango e coprono l'altoparlante!","en":"The beavers bring sticks and mud and cover the loudspeaker!"}]},{"type":"p","sentences":[{"id":"c8","it":"Per quasi cinquecento anni in Italia non ci sono stati castori.","en":"For almost five hundred years there were no beavers in Italy."},{"id":"c9","it":"Nel 2018 un castoro arriva dall'Austria, a Tarvisio, in Friuli.","en":"In 2018 a beaver arrives from Austria, at Tarvisio, in Friuli."},{"id":"c10","it":"Oggi ci sono castori anche in Toscana e in Umbria.","en":"Today there are beavers in Tuscany and Umbria too."}]},{"type":"readmore","id":"aa2a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"La diga che si vede dal cielo","en":"The dam you can see from the sky"},"sentences":[{"id":"aa2a1-more-1","it":"In Canada c'è una diga di castori lunghissima.","en":"In Canada there's a very long beaver dam."},{"id":"aa2a1-more-2","it":"È lunga circa ottocentocinquanta metri!","en":"It's about eight hundred and fifty metres long!"},{"id":"aa2a1-more-3","it":"Nessuno la conosce fino al 2007.","en":"Nobody knows about it until 2007."},{"id":"aa2a1-more-4","it":"Poi uno scienziato guarda le foto dei satelliti e la vede.","en":"Then a scientist looks at satellite photos and sees it."},{"id":"aa2a1-more-5","it":"Il posto è in mezzo a una palude, lontano da tutto.","en":"The place is in the middle of a marsh, far from everything."},{"id":"aa2a1-more-6","it":"Tante generazioni di castori lavorano a questa diga.","en":"Many generations of beavers work on this dam."}]},{"type":"fox","line":{"expression":"thinking","text":"Eight hundred and fifty metres of dam, and no one noticed. Beavers don't do publicity."}}]
    }
   ],
   "annotations":{
    "ascolta":{
     "lemma":"ascoltare",
     "en":"listens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"looks (at); also: look! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "controlla":{
     "lemma":"controllare",
     "en":"checks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "stati":{
     "lemma":"essere",
     "en":"been (ci sono stati = there have been)",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "venti":{
     "lemma":"venti",
     "en":"twenty",
     "pos":"number"
    },
    "perde":{
     "lemma":"perdere",
     "en":"loses; leaks («perde acqua»)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"half; «in mezzo a» = in the middle of",
     "pos":"noun",
     "infl":"masculine singular"
    }
   },
   "phrases":[
    {
     "it":"per questo",
     "en":"that's why"
    },
    {
     "it":"anche",
     "en":"also, even"
    },
    {
     "it":"datti da fare",
     "en":"get busy"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g03",
    "title":"Taglia, portano: i verbi in -are",
    "titleEn":"Cuts, carry: -are verbs",
    "slides":[
     {"tab":"1","title":"Present tense of -are verbs","sub":"tagliare, portare, nuotare, abitare","columns":[{"head":"tagliare","accent":true,"rows":[{"left":"io","it":"tagli{o}"},{"left":"tu","it":"tagl{i}"},{"left":"lui / lei","it":"tagli{a}"},{"left":"loro","it":"tagli{ano}"}]},{"head":"nuotare","rows":[{"left":"io","it":"nuot{o}"},{"left":"tu","it":"nuot{i}"},{"left":"lui / lei","it":"nuot{a}"},{"left":"loro","it":"nuot{ano}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa2a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa2a1-pic",
     "kind":"pickimg",
     "tags":["vocab:castoro","vocab:albero"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il castoro","en":"the beaver","options":[{"pic":"🦫","ok":true,"label":"beaver"},{"pic":"🐿️","label":"squirrel"},{"pic":"🦔","label":"hedgehog"},{"pic":"🐇","label":"rabbit"}]},{"it":"l'albero","en":"the tree","options":[{"pic":"🌳","ok":true,"label":"tree"},{"pic":"🌷","label":"tulip"},{"pic":"🍄","label":"mushroom"},{"pic":"🌵","label":"cactus"}]},{"it":"il dente","en":"the tooth","options":[{"pic":"🦷","ok":true,"label":"tooth"},{"pic":"👂","label":"ear"},{"pic":"👃","label":"nose"},{"pic":"🦶","label":"foot"}]},{"it":"il ghiaccio","en":"the ice","options":[{"pic":"🧊","ok":true,"label":"ice"},{"pic":"🔥","label":"fire"},{"pic":"🌵","label":"cactus"},{"pic":"🍋","label":"lemon"}]}]
    },
    {
     "id":"aa2a1-lines",
     "kind":"lines",
     "tags":["vocab:diga","vocab:fiume"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il fiume","en":"river"},{"it":"il lago","en":"lake, pond"},{"it":"la diga","en":"dam"},{"it":"il ramo","en":"branch"},{"it":"la coda","en":"tail"}]
    },
    {
     "id":"aa2a1-conj",
     "kind":"conj",
     "tags":["grammar:g03"],
     "hint":"-are: -o, -i, -a, -ano.",
     "explain":"taglio, nuoti, porta, abitano",
     "prompt":"Completa i verbi.",
     "en":"Complete the verbs.",
     "verb":{"it":"verbi in -are","en":"-are verbs"},
     "rows":[{"p":"io (tagliare)","a":"taglio"},{"p":"tu (nuotare)","a":"nuoti"},{"p":"lui (portare)","a":"porta"},{"p":"loro (abitare)","a":"abitano"}]
    },
    {
     "id":"aa2a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"aa2a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il castoro ha i denti bianchi.","en":"The beaver has white teeth.","answer":false,"why":{"it":"No: ha i denti arancioni.","en":"No: its teeth are orange."}},{"it":"L'ingresso della tana è sott'acqua.","en":"The lodge entrance is underwater.","answer":true,"why":{"it":"Sì: così i predatori non entrano.","en":"Yes: that way predators can't get in."}},{"it":"D'inverno il castoro nuota sotto il ghiaccio.","en":"In winter the beaver swims under the ice.","answer":true,"why":{"it":"Sì: e mangia i suoi rami.","en":"Yes: and eats its branches."}},{"it":"Il castoro guarda la diga per trovare i buchi.","en":"The beaver looks at the dam to find holes.","answer":false,"why":{"it":"No: ascolta il rumore dell'acqua.","en":"No: it listens to the sound of the water."}}]}
    },
    {
     "id":"aa2a1-chat",
     "kind":"chat",
     "tags":["grammar:g03","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"aa2a1-chat","turns":[{"fox":{"it":"Che cosa fa il castoro?","en":"What does the beaver do?"},"pick":{"before":"Il castoro ","after":" gli alberi.","words":[{"it":"taglia"},{"it":"tagliano","reply":{"it":"C'è un castoro solo: taglia.","en":"There's only one beaver: taglia."}},{"it":"taglio","reply":{"it":"Io taglio... ma il castoro taglia!","en":"I cut... but the beaver cuts: taglia!"}}],"en":"The beaver cuts down trees."}},{"fox":{"it":"E dove abitano i castori?","en":"And where do beavers live?"},"pick":{"before":"I castori ","after":" vicino ai fiumi.","words":[{"it":"abitano"},{"it":"abita","reply":{"it":"Sono tanti castori: abitano.","en":"There are lots of beavers: abitano."}},{"it":"abiti","reply":{"it":"Abiti è per tu. Loro abitano.","en":"Abiti is for tu. Loro abitano."}}],"en":"Beavers live near rivers."}},{"fox":{"it":"E tu? Nuoti bene?","en":"And you? Do you swim well?"},"pick":{"before":"Sì, ","after":" abbastanza bene!","words":[{"it":"nuoto"},{"it":"nuota","reply":{"it":"Nuota è per lui o lei. Io nuoto!","en":"Nuota is for him or her. Io nuoto!"}},{"it":"nuotano","reply":{"it":"Nuotano è per loro. Io nuoto!","en":"Nuotano is for them. Io nuoto!"}}],"en":"Yes, I swim quite well!"}}],"end":{"it":"Bravo! Ma il castoro resta sott'acqua quindici minuti. Tu?","en":"Well done! But the beaver stays underwater for fifteen minutes. You?"}}
    },
    {
     "id":"aa2a1-build",
     "kind":"build",
     "tags":["grammar:g03"],
     "hint":"I castori…",
     "explain":"",
     "en":"Beavers cut down trees.",
     "tiles":["I","castori","tagliano","gli","alberi"],
     "extra":["taglia"]
    },
    {
     "id":"aa2a1-translate",
     "kind":"vocab",
     "tags":["vocab:castoro","vocab:albero"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦫","en":"the beaver","answer":"il castoro","alt":["castoro"]},{"pic":"🌳","en":"the tree","answer":"l'albero","alt":["albero"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Come passi la tua settimana? Lavori come un castoro?",
    "en":"How do you spend your week? Do you work like a beaver?",
    "hints":["Use -are verbs in the present: lavoro, studio, cucino, nuoto, porto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"I verbi","it":"lavorare","en":"to work"},
     {"group":"I verbi","it":"studiare","en":"to study"},
     {"group":"I verbi","it":"cucinare","en":"to cook"},
     {"group":"I verbi","it":"nuotare","en":"to swim"},
     {"group":"Quando","it":"la mattina","en":"in the morning"},
     {"group":"Quando","it":"la sera","en":"in the evening"}
    ],
    "frames":[
     {"it":"La mattina ___.","en":"In the morning I …","options":[["lavoro","studio","cammino"]]},
     {"it":"La sera ___.","en":"In the evening I …","options":[["cucino","guardo un film","ascolto la musica"]]},
     {"it":"Il sabato ___.","en":"On Saturdays I …","options":[["nuoto","riposo","incontro gli amici"]]}
    ],
    "starter":"La mattina lavoro…",
    "minWords":12,
    "lessonWords":["lavoro","studio","nuoto","porto","mattina","sera"],
    "example":"La mattina lavoro in ufficio. La sera cucino e ascolto la musica. Il sabato nuoto in piscina, ma non resto sott'acqua quindici minuti!",
    "speaking":{
     "it":"Racconta la tua settimana a voce.",
     "en":"Describe your week out loud."
    },
    "blocks":[
     {"type":"words","id":"aa2a1-words"},
     {"type":"exercise","ex":{"id":"aa2a1-y-build","kind":"build","tags":["grammar:g03"],"hint":"Il castoro…","explain":"","en":"The beaver swims under the ice.","tiles":["Il","castoro","nuota","sotto","il","ghiaccio"],"extra":["nuotano"]}}
    ]
   },
   "funFact":{
    "title":"Il grande ritorno",
    "titleEn":"The great comeback",
    "fact":"Cento anni fa i castori europei erano circa milleduecento. Oggi sono più di un milione!",
    "factEn":"A hundred years ago there were about 1,200 Eurasian beavers. Today there are more than a million!",
    "sourceIds":["halley-2020"],
    "tags":["architetti-animali"],
    "imageId":"aa-castoro"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Fiumi d'Europa e del Canada"
   },
   "images":[
    {
     "id":"aa-castoro",
     "src":"images/aa-castoro-c83339.avif",
     "title":"Bever - Eurasian beaver - Castor fiber 2.jpg",
     "creator":"Bouke ten Cate",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Bever_-_Eurasian_beaver_-_Castor_fiber_2.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A wet brown beaver sitting at the water's edge among chewed twigs",
     "caption":"A Eurasian beaver in Trondheim, Norway.",
     "ratio":1.2951
    },
    {
     "id":"aa-tronco",
     "src":"images/aa-tronco-cadb18.avif",
     "title":"Tree gnawed at by european beaver 01.jpg",
     "creator":"Gzzz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Tree_gnawed_at_by_european_beaver_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A tree trunk gnawed into an hourglass shape by a beaver, lying by a lake",
     "caption":"A tree felled by beavers near Lausanne, Switzerland.",
     "ratio":1.4989
    },
    {
     "id":"aa-tana",
     "src":"images/aa-tana-5e7059.avif",
     "title":"Beaver lodge (51464415003).jpg",
     "creator":"U.S. Fish and Wildlife Service - Midwest Region",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Beaver_lodge_(51464415003).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"A dome-shaped heap of sticks rising from the water of a marshy lake",
     "caption":"A beaver lodge in Superior National Forest, Minnesota.",
     "ratio":1.4973
    },
    {
     "id":"aa-diga",
     "src":"images/aa-diga-48a64e.avif",
     "title":"Beaver Dam Bantam River 1.jpg",
     "creator":"Versageek",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Beaver_Dam_Bantam_River_1.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A long beaver dam of sticks holding back a still pond that reflects autumn trees",
     "caption":"A beaver dam on the Bantam River, Connecticut.",
     "ratio":1.7305
    }
   ],
   "sources":[
    {
     "id":"nzp-beaver",
     "label":"Smithsonian's National Zoo, «North American beaver»",
     "url":"https://nationalzoo.si.edu/animals/north-american-beaver",
     "note":"Orange incisors from iron in the enamel; teeth grow continuously; up to 15 minutes underwater; lodges with underwater entrances."
    },
    {
     "id":"mdc-beaver",
     "label":"Missouri Dept. of Conservation, «Leave it to beavers»",
     "url":"https://mdc.mo.gov/magazines/xplor/2017-05/leave-it-beavers",
     "note":"A willow thicker than your leg can be felled in under five minutes."
    },
    {
     "id":"wilsson",
     "label":"Lars Wilsson's experiments (1960s), reported by Britannica and Mental Floss",
     "url":"https://www.mentalfloss.com/animals/sound-running-water-puts-beavers-mood-build",
     "note":"Beavers built over a loudspeaker playing running water, even on a dry concrete floor."
    },
    {
     "id":"guinness-dam",
     "label":"Guinness World Records, «Longest beaver dam»",
     "url":"https://www.guinnessworldrecords.com/world-records/longest-beaver-dam",
     "note":"About 850 m, Wood Buffalo National Park, Alberta; spotted by Jean Thie on satellite images in 2007."
    },
    {
     "id":"ilpost-castori",
     "label":"Il Post, «Cosa sappiamo del ritorno dei castori in Toscana» (2023)",
     "url":"https://www.ilpost.it/2023/02/23/castori-centro-italia-reintroduzione-illegale/",
     "note":"Extinct in Italy since the 1500s; back since 2018 in the north-east from Austria; in central Italy brought illegally."
    },
    {
     "id":"halley-2020",
     "label":"Halley, Saveljev & Rosell, Mammal Review (2020)",
     "url":"https://beavertrust.org/journal-article/population-and-distribution-of-european-beavers-castor-fiber/",
     "note":"About 1,200 Eurasian beavers a century ago; at least 1.5 million by 2020."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  }
 },
 "uccelli":{
  "journey":{
   "id":"architetti-animali/uccelli@A2",
   "lessonKey":"architetti-animali/uccelli",
   "level":"A2",
   "minutes":20,
   "title":"Gli uccelli e i loro nidi",
   "titleEn":"Birds and Their Nests",
   "plainKickers":true,
   "labels":{
    "hook":"Gli uccelli e i loro nidi",
    "practice1":"Pattern",
    "practice2":"Ripasso: i nidi"
   },
   "hook":{
    "imageId":"aa-tessitore",
    "question":"Secondo te, quanto può pesare il nido dei tessitori socievoli?",
    "en":"How much do you think a sociable weaver nest can weigh?",
    "prediction":{
     "options":[{"it":"Un chilo","en":"A kilo"},{"it":"Cento chili","en":"A hundred kilos"},{"it":"Più di una tonnellata","en":"More than a tonne"}],
     "answer":"More than a tonne: sometimes the branch breaks under it."
    },
    "intro":{
     "it":"Ciao! Oggi visitiamo i cantieri degli uccelli: erba, fango, seta e plastica blu.",
     "en":"Hi! Today we visit the birds' building sites: grass, mud, silk and blue plastic."
    },
    "warmup":[
     {"it":"il nido","en":"nest"},
     {"it":"l'erba","en":"grass"},
     {"it":"il becco","en":"beak"},
     {"it":"la piuma","en":"feather"},
     {"it":"il fango","en":"mud"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The males keep doing things for the females: le mostra, le porta. Let's catch it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what do you give people, and what do they give you?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: bowerbirds steal blue things from the neighbours."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il tessitore",
     "title":"Nodi con il becco",
     "titleEn":"Knots with a Beak",
     "blocks":[{"type":"image","imageId":"aa-tessitore","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"In Africa vive un uccellino giallo e nero che costruisce nidi incredibili: il tessitore.","en":"In Africa lives a little yellow and black bird that builds incredible nests: the weaver."},{"id":"a2","it":"Il maschio strappa lunghe strisce d'erba verde e le intreccia con il becco e con le zampe.","en":"The male tears off long strips of green grass and weaves them with his beak and feet."},{"id":"a3","it":"Sa fare perfino dei nodi veri.","en":"He can even tie real knots."},{"id":"a4","it":"Prima fa un anello intorno a un ramo, poi il tetto e la camera per le uova, e alla fine un ingresso che si apre verso il basso.","en":"First he makes a ring around a branch, then the roof and the egg chamber, and finally an entrance that opens downwards."}]},{"type":"weave","id":"aa3a2-weave","prompt":"Sei un tessitore maschio: costruisci il nido nell'ordine giusto.","en":"You're a male weaver: build the nest in the right order.","steps":[{"it":"un anello d'erba intorno al ramo"},{"it":"il tetto e la camera per le uova"},{"it":"l'ingresso, aperto verso il basso"}],"order":{"it":"Non ancora: si comincia dall'anello, poi la camera, alla fine l'ingresso.","en":"Not yet: you start with the ring, then the chamber, the entrance last."},"female":{"it":"Arriva una femmina e ispeziona tre nidi. Tocca un nido: quale sceglie?","en":"A female arrives and inspects three nests. Tap a nest: which one does she choose?"},"chooseBtn":{"it":"Scelgo questo","en":"I choose this one"},"nests":[{"id":"vecchio","color":"#9a7a4e","stage":3,"feat":[{"it":"marrone"},{"it":"costruito dieci giorni fa"},{"it":"erba secca"}],"why":{"it":"Troppo vecchio: l'erba secca è debole. Il maschio lo smonta.","en":"Too old: dry grass is weak. The male pulls it down."}},{"id":"nuovo","color":"#7fae4e","stage":3,"ok":true,"feat":[{"it":"verde"},{"it":"costruito ieri"},{"it":"con l'ingresso"}]},{"id":"senza","color":"#7fae4e","stage":2,"feat":[{"it":"verde"},{"it":"costruito oggi"},{"it":"senza ingresso"}],"why":{"it":"Non è finito: manca l'ingresso.","en":"It isn't finished: there's no entrance."}}],"done":{"it":"Il nido verde, nuovo e finito: lei entra e ci deporrà le uova.","en":"The green, new, finished nest: she goes in and will lay her eggs there."}},{"type":"p","sentences":[{"id":"a5","it":"Quando arriva una femmina, il maschio le mostra il nido.","en":"When a female arrives, the male shows her the nest.","gap":{"id":"gp-architetti-uccelli-A2","answer":"le","options":["le","gli","la"]}},{"id":"a6","it":"Si appende sotto, a testa in giù, e sbatte le ali.","en":"He hangs underneath, upside down, and flaps his wings."},{"id":"a7","it":"Lei entra e lo ispeziona con calma.","en":"She goes in and inspects it calmly."},{"id":"a8","it":"L'erba secca diventa marrone in una settimana, e le femmine vogliono nidi verdi, freschi e forti.","en":"Dry grass turns brown in a week, and the females want green, fresh, strong nests."},{"id":"a9","it":"Se il nido non le piace, lei se ne va, e il maschio lo smonta e ricomincia da capo.","en":"If she doesn't like the nest, she leaves, and the male pulls it apart and starts all over again."}]},{"type":"fox","line":{"expression":"pleased","text":"Rejected? He takes it apart and starts again. No sulking. I admire that."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il condominio",
     "title":"Un condominio di paglia",
     "titleEn":"A Block of Flats Made of Straw",
     "blocks":[{"type":"image","imageId":"aa-socievoli","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Nel deserto del Kalahari vive un parente del tessitore, il tessitore socievole.","en":"In the Kalahari desert lives a relative of the weaver, the sociable weaver."},{"id":"b2","it":"Questi uccelli non costruiscono un nido per ogni coppia: costruiscono un condominio.","en":"These birds don't build a nest for each pair: they build a block of flats."},{"id":"b3","it":"Su un albero, o anche su un palo del telefono, ammucchiano erba secca e rametti, anno dopo anno.","en":"On a tree, or even on a telephone pole, they pile up dry grass and twigs, year after year."},{"id":"b4","it":"Sotto ci sono tanti ingressi, e ognuno porta all'appartamento di una famiglia.","en":"Underneath there are lots of entrances, and each one leads to a family's flat."},{"id":"b5","it":"Ogni coppia aggiunge ogni giorno qualche filo d'erba alla sua parte del condominio.","en":"Every pair adds a few blades of grass to its part of the building every day."}]},{"type":"fox","line":{"expression":"curious","text":"There's my answer: more than a tonne. Sometimes the tree gives up before the birds do."}},{"type":"p","sentences":[{"id":"b6","it":"Un nido può avere cento camere e durare un secolo.","en":"A nest can have a hundred chambers and last a century."},{"id":"b7","it":"Alcuni pesano più di una tonnellata, e a volte il ramo si rompe.","en":"Some weigh more than a tonne, and sometimes the branch breaks."},{"id":"b8","it":"Dentro, però, si sta benissimo: d'estate la paglia ripara dal sole, e nelle notti d'inverno cinque uccelli stretti in una camera la scaldano fino a trentatré gradi.","en":"Inside, though, it's very comfortable: in summer the straw shelters them from the sun, and on winter nights five birds squeezed into one chamber warm it up to thirty-three degrees."},{"id":"b9","it":"Ogni tanto arriva anche un ospite: il falchetto pigmeo, che occupa qualche appartamento e non paga l'affitto.","en":"Every now and then a guest turns up too: the pygmy falcon, which takes over a few flats and doesn't pay rent."}]},{"type":"useful","id":"aa3a2-u-rondine","it":"Una rondine non fa primavera.","en":"One swallow doesn't make a spring.","when":"When your team wins one match after ten defeats.","note":"The English version says summer; the Italian swallow is more cautious."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · materiali",
     "title":"Fango, seta e un palcoscenico",
     "titleEn":"Mud, Silk and a Stage",
     "blocks":[{"type":"image","imageId":"aa-rondine","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Non tutti gli uccelli costruiscono con l'erba.","en":"Not all birds build with grass."},{"id":"c2","it":"La rondine, che torna in Italia ogni primavera, fa il nido con il fango: le servono più di mille palline, e ogni pallina è un viaggio.","en":"The swallow, which comes back to Italy every spring, makes its nest of mud: it needs more than a thousand little pellets, and each pellet is a trip."},{"id":"c3","it":"Il colibrì, invece, prende la seta ai ragni: con i fili delle ragnatele lega il suo nido minuscolo, che così si allarga quando i piccoli crescono.","en":"The hummingbird, on the other hand, takes silk from spiders: with the threads of spider webs it binds its tiny nest, which then stretches as the chicks grow."}]},{"type":"image","imageId":"aa-pergolato","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c4","it":"In Australia c'è un uccello che costruisce una cosa diversa, un palcoscenico per l'amore.","en":"In Australia there's a bird that builds something different, a stage for love."},{"id":"c5","it":"Il maschio dell'uccello giardiniere satinato costruisce un pergolato, due pareti di rametti, e davanti ci mette i suoi tesori.","en":"The male satin bowerbird builds a bower, two walls of twigs, and in front of it he puts his treasures."},{"id":"c6","it":"Sceglie soprattutto oggetti blu: piume, fiori e bacche, ma anche tappi e mollette di plastica.","en":"He mainly chooses blue objects: feathers, flowers and berries, but also plastic bottle tops and clothes pegs."}]},{"type":"bower","id":"aa3a2-bower","prompt":"Aiuta il maschio a decorare il pergolato: la femmina arriva quando ci sono quattro oggetti giusti.","en":"Help the male decorate his bower: the female comes when there are four right objects.","need":4,"items":[{"id":"tappo","it":"un tappo blu","color":"#2f5fd0","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"bacca","it":"una bacca rossa","color":"#c0392b","blue":false,"say":{"it":"Rossa? No, la butta via: lui vuole il blu.","en":"Red? No, he throws it away: he wants blue."}},{"id":"piuma","it":"una piuma blu","color":"#3b7dd8","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"foglia","it":"una foglia gialla","color":"#e0b52c","blue":false,"say":{"it":"Gialla… ogni tanto va bene, ma oggi lui sceglie il blu.","en":"Yellow… sometimes fine, but today he's choosing blue."}},{"id":"molletta","it":"una molletta blu","color":"#2350a8","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"sasso","it":"un sasso grigio","color":"#8b8b8b","blue":false,"say":{"it":"Grigio? Troppo normale. Lui vuole il blu.","en":"Grey? Too ordinary. He wants blue."}},{"id":"fiore","it":"un fiore blu","color":"#4a6fe3","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"cannuccia","it":"una cannuccia blu","color":"#1f4fbf","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}}],"done":{"it":"Quattro tesori blu: arriva la femmina!","en":"Four blue treasures: here comes the female!"}},{"type":"p","sentences":[{"id":"c7","it":"Quando arriva una femmina, lui le porta un tesoro nel becco e le fa una danza.","en":"When a female arrives, he brings her a treasure in his beak and does a dance for her."},{"id":"c8","it":"Se lo spettacolo le piace, lei entra nel pergolato.","en":"If she likes the show, she goes into the bower."},{"id":"c9","it":"Poi costruirà da sola un nido normale, lontano da lì.","en":"Then she will build an ordinary nest by herself, far from there."}]},{"type":"readmore","id":"aa3a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il nido che si mangia","en":"The nest you can eat"},"sentences":[{"id":"aa3a2-more-1","it":"Nelle grotte del Sud-est asiatico vivono le salangane, piccoli uccelli parenti dei rondoni.","en":"In the caves of South-East Asia live swiftlets, small birds related to swifts."},{"id":"aa3a2-more-2","it":"Alcune salangane costruiscono il nido solo con la saliva.","en":"Some swiftlets build their nest out of nothing but saliva."},{"id":"aa3a2-more-3","it":"Sotto la lingua hanno due ghiandole speciali, e stendono la saliva a fili sulla parete della grotta, strato dopo strato.","en":"Under their tongue they have two special glands, and they lay the saliva in threads on the cave wall, layer after layer."},{"id":"aa3a2-more-4","it":"Quando si asciuga, la saliva diventa dura e bianca, e il nido sembra una piccola coppa.","en":"When it dries, the saliva turns hard and white, and the nest looks like a little cup."},{"id":"aa3a2-more-5","it":"In Cina questi nidi sono da secoli un cibo prezioso: con loro si fa la famosa zuppa di nido di rondine.","en":"In China these nests have been a prized food for centuries: they're used to make the famous bird's nest soup."},{"id":"aa3a2-more-6","it":"Costano moltissimo: un chilo può arrivare a migliaia di euro.","en":"They cost a fortune: a kilo can reach thousands of euros."},{"id":"aa3a2-more-7","it":"Oggi molte salangane fanno il nido in «case per uccelli» costruite apposta.","en":"Today many swiftlets nest in «bird houses» built specially for them."}]},{"type":"fox","line":{"expression":"thinking","text":"Bottle tops as a love letter. I've seen worse dating strategies."}}]
    }
   ],
   "annotations":{
    "primavera":{
     "lemma":"primavera",
     "en":"spring",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ripara":{
     "lemma":"riparare",
     "en":"shelters, protects",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "capo":{
     "lemma":"capo",
     "en":"head («da capo» = from scratch)",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "strisce":{
     "lemma":"striscia",
     "en":"strips",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sola":{
     "lemma":"solo",
     "en":"alone («da sola» = by herself)",
     "pos":"adjective",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"da capo",
     "en":"from scratch"
    },
    {
     "it":"ogni tanto",
     "en":"every now and then"
    },
    {
     "it":"una rondine non fa primavera",
     "en":"one swallow doesn't make a spring"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g17",
    "title":"Le mostra il nido: i pronomi indiretti",
    "titleEn":"He shows her the nest: indirect object pronouns",
    "slides":[
     {"tab":"1","title":"To him, to her","sub":"gli = to him, le = to her; they go before the verb","columns":[{"head":"a lei","accent":true,"rows":[{"left":"a lei","it":"{le} mostra il nido"},{"left":"a lei","it":"{le} porta un tesoro"}]},{"head":"a lui","rows":[{"left":"a lui","it":"{gli} piace il blu"},{"left":"a lui","it":"{gli} servono i rami"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa3a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g17"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa3a2-pic",
     "kind":"pickimg",
     "tags":["vocab:nido","vocab:piuma"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il nido","en":"the nest","options":[{"pic":"🪺","ok":true,"label":"nest"},{"pic":"🧺","label":"basket"},{"pic":"🎩","label":"top hat"},{"pic":"🥣","label":"bowl"}]},{"it":"la piuma","en":"the feather","options":[{"pic":"🪶","ok":true,"label":"feather"},{"pic":"🍃","label":"leaf"},{"pic":"🖊️","label":"pen"},{"pic":"🧹","label":"broom"}]},{"it":"l'uovo","en":"the egg","options":[{"pic":"🥚","ok":true,"label":"egg"},{"pic":"🥔","label":"potato"},{"pic":"🧅","label":"onion"},{"pic":"⚽","label":"ball"}]},{"it":"il ramo","en":"the branch","options":[{"pic":"🌿","ok":true,"label":"branch"},{"pic":"🌸","label":"blossom"},{"pic":"🌾","label":"wheat"},{"pic":"🍁","label":"maple leaf"}]}]
    },
    {
     "id":"aa3a2-lines",
     "kind":"lines",
     "tags":["vocab:nido","vocab:fango"],
     "hint":"",
     "explain":"",
     "prompt":"Collega l'uccello al suo materiale.",
     "en":"Match each bird with its material.",
     "pairs":[{"it":"il tessitore","en":"green grass"},{"it":"la rondine","en":"mud"},{"it":"il colibrì","en":"spider silk"},{"it":"la salangana","en":"saliva"},{"it":"il giardiniere satinato","en":"blue objects"}]
    },
    {
     "id":"aa3a2-tr",
     "kind":"transform",
     "tags":["grammar:g17"],
     "hint":"a lei → le, a lui → gli, before the verb.",
     "explain":"mostra il nido a lei → le mostra il nido",
     "prompt":"Usa il pronome: le o gli?",
     "en":"Use the pronoun: le or gli?",
     "items":[{"from":{"it":"Il maschio mostra il nido alla femmina.","en":"The male shows the nest to the female."},"before":"Il maschio ","after":" mostra il nido.","options":["le","gli","la"],"answer":"le","en":"The male shows her the nest."},{"from":{"it":"Lui porta un tappo blu alla femmina.","en":"He brings a blue bottle top to the female."},"before":"Lui ","after":" porta un tappo blu.","options":["le","gli","lo"],"answer":"le","en":"He brings her a blue bottle top."},{"from":{"it":"Il blu piace al maschio.","en":"Blue pleases the male."},"before":"Il blu ","after":" piace.","options":["gli","le","lo"],"answer":"gli","en":"He likes blue."}]
    },
    {
     "id":"aa3a2-odd",
     "kind":"odd",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Quale oggetto non sceglie il giardiniere satinato?",
     "en":"Which object does the satin bowerbird not choose?",
     "odd":1,
     "items":[{"it":"un tappo blu","en":"a blue bottle top","pic":"🔵"},{"it":"una bacca rossa","en":"a red berry","pic":"🔴"},{"it":"una piuma blu","en":"a blue feather","pic":"🪶"},{"it":"un fiore blu","en":"a blue flower","pic":"💠"}],
     "why":{"it":"Lui vuole il blu: la bacca rossa la butta via.","en":"He wants blue: he throws the red berry away."}
    },
    {
     "id":"aa3a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Un nido di tessitori socievoli può avere cento camere.","Alcuni nidi pesano più di una tonnellata.","La rondine usa più di mille palline di fango."],
     "questions":[{"q":{"it":"Quante camere può avere un nido?","en":"How many chambers can a nest have?"},"opts":[{"it":"cento","en":"a hundred","ok":true},{"it":"dieci","en":"ten"},{"it":"mille","en":"a thousand"}]},{"q":{"it":"Quanto pesano alcuni nidi?","en":"How much do some nests weigh?"},"opts":[{"it":"più di una tonnellata","en":"more than a tonne","ok":true},{"it":"un chilo","en":"a kilo"},{"it":"dieci chili","en":"ten kilos"}]},{"q":{"it":"Quante palline di fango usa la rondine?","en":"How many mud pellets does the swallow use?"},"opts":[{"it":"più di mille","en":"more than a thousand","ok":true},{"it":"cento","en":"a hundred"},{"it":"dieci","en":"ten"}]}]
    },
    {
     "id":"aa3a2-op",
     "kind":"orderpics",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Il maschio fa un anello d'erba.","pic":"⭕","label":"ring"},{"it":"Poi costruisce la camera per le uova.","pic":"🥚","label":"egg"},{"it":"Poi aggiunge l'ingresso.","pic":"🚪","label":"door"},{"it":"Alla fine arriva la femmina.","pic":"🐦","label":"bird"}],
     "done":{"it":"Anello, camera, ingresso: ora tocca a lei decidere.","en":"Ring, chamber, entrance: now it's her turn to decide."}
    },
    {
     "id":"aa3a2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Il tessitore socievole costruisce un ___. Sotto ci sono tanti ___, e ogni camera è l'appartamento di una ___.",
     "answers":[["condominio"],["ingressi"],["famiglia"]],
     "extra":["castello","finestre"],
     "done":{"it":"Un condominio di paglia, con cento appartamenti.","en":"A straw block of flats, with a hundred apartments."}
    },
    {
     "id":"aa3a2-translate",
     "kind":"vocab",
     "tags":["vocab:nido","vocab:uovo"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🪺","en":"the nest","answer":"il nido","alt":["nido"]},{"pic":"🪶","en":"the feather","answer":"la piuma","alt":["piuma"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa regali alle persone che ami? E loro che cosa ti regalano?",
    "en":"What do you give the people you love? And what do they give you?",
    "hints":["Use gli (to him), le (to her), mi (to me): le regalo un libro, mi porta i fiori.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Le persone","it":"mia madre","en":"my mother"},
     {"group":"Le persone","it":"mio fratello","en":"my brother"},
     {"group":"Le persone","it":"la mia amica","en":"my friend (f)"},
     {"group":"I regali","it":"un libro","en":"a book"},
     {"group":"I regali","it":"dei fiori","en":"some flowers"},
     {"group":"I regali","it":"una torta","en":"a cake"}
    ],
    "frames":[
     {"it":"Mia madre? ___.","en":"My mother? …","options":[["Le regalo dei fiori","Le scrivo una lettera","Le preparo una torta"]]},
     {"it":"Mio fratello? ___.","en":"My brother? …","options":[["Gli regalo un libro","Gli porto il caffè","Gli mando un messaggio"]]},
     {"it":"E a me? ___.","en":"And to me? …","options":[["Mi regalano sempre le calze","Mi portano i dolci","Mi fanno una sorpresa"]]}
    ],
    "starter":"Mia madre? Le regalo…",
    "minWords":15,
    "lessonWords":["le","gli","regalo","porto","mostra","piace"],
    "example":"Mia madre? Le regalo sempre dei fiori blu. Mio fratello? Gli porto un libro, perché gli piace leggere. E a me che cosa regalano? Le calze. Ogni anno.",
    "speaking":{
     "it":"Racconta i tuoi regali a voce.",
     "en":"Talk about your presents out loud."
    },
    "blocks":[
     {"type":"words","id":"aa3a2-words"},
     {"type":"exercise","ex":{"id":"aa3a2-y-build","kind":"build","tags":["grammar:g17"],"hint":"Il maschio…","explain":"","en":"The male shows her the nest.","tiles":["Il","maschio","le","mostra","il","nido"],"extra":["gli"]}}
    ]
   },
   "funFact":{
    "title":"Ladri di blu",
    "titleEn":"Blue thieves",
    "fact":"I maschi di giardiniere satinato a volte rubano gli oggetti blu dai pergolati dei vicini.",
    "factEn":"Male satin bowerbirds sometimes steal blue objects from their neighbours' bowers.",
    "sourceIds":["satin-bower"],
    "tags":["architetti-animali"],
    "imageId":"aa-pergolato"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Africa, Kalahari e Australia"
   },
   "images":[
    {
     "id":"aa-tessitore",
     "src":"images/aa-tessitore-c7fe1b.avif",
     "title":"Black-headed weaver (Ploceus cucullatus bohndorffi) male nest building.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Black-headed_weaver_(Ploceus_cucullatus_bohndorffi)_male_nest_building.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A yellow and black weaver bird hanging upside down under its round nest of green grass",
     "caption":"A male village weaver building his nest, Uganda.",
     "ratio":1.4989
    },
    {
     "id":"aa-socievoli",
     "src":"images/aa-socievoli-f3bfd9.avif",
     "title":"119 Sociable weaver nests on an Acacia tree in the Kalahari Desert of Namibia Photo by Giles Laurent.jpg",
     "creator":"Giles Laurent",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:119_Sociable_weaver_nests_on_an_Acacia_tree_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A huge haystack-like nest hanging in an acacia tree in the red Kalahari",
     "caption":"Sociable weaver nests in the Kalahari, Namibia.",
     "ratio":1.4989
    },
    {
     "id":"aa-rondine",
     "src":"images/aa-rondine-6bd363.avif",
     "title":"Swallow August 2013-2.jpg",
     "creator":"Alvesgaspar",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Swallow_August_2013-2.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Barn swallow chicks with wide yellow mouths in a nest made of mud pellets",
     "caption":"Young swallows in their mud nest, Portugal.",
     "ratio":1.5351
    },
    {
     "id":"aa-pergolato",
     "src":"images/aa-pergolato-01d57f.avif",
     "title":"Satin Bowerbird at Bower 6533.jpg",
     "creator":"JJ Harrison",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Satin_Bowerbird_at_Bower_6533.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A glossy blue-black bird standing between two walls of sticks, with blue objects on the ground in front",
     "caption":"A satin bowerbird at his bower, Australia.",
     "ratio":1.4989
    }
   ],
   "sources":[
    {
     "id":"collias",
     "label":"Collias & Collias, The Auk 79 (1962) and 81 (1964), village weaver nest building",
     "url":"https://sora.unm.edu/sites/default/files/journals/auk/v079n04/p0568-p0595.pdf",
     "note":"The male starts with a ring, then roof and egg chamber, then the entrance; nests built of green grass strips, with real knots."
    },
    {
     "id":"weaver-green",
     "label":"Animal Demography Unit, Weaver news; N. Shukla on weaver courtship",
     "url":"https://weavers.adu.org.za/newstable.php?id=424",
     "note":"A nest turns brown within about a week; females prefer fresh green nests; unaccepted nests are pulled down by the male and rebuilt."
    },
    {
     "id":"covas",
     "label":"Science News, «Extreme bird nests bring comforts and catastrophe»",
     "url":"https://sciencenews.org/article/extreme-bird-nests-bring-comforts-and-catastrophe",
     "note":"Sociable weaver nests can weigh a tonne and last about a century; a chamber with five birds reaches about 33 °C on winter nights."
    },
    {
     "id":"sdzoo-weaver",
     "label":"San Diego Zoo, «Sociable weaver»",
     "url":"https://animals.sandiegozoo.org/node/229",
     "note":"Up to about 100 chambers; some nests occupied for over 100 years."
    },
    {
     "id":"satin-bower",
     "label":"AMNH, «Fast facts: bowerbirds»",
     "url":"https://www.amnh.org/explore/news-blogs/bowerbird-facts",
     "note":"Male satin bowerbirds prefer vivid blue objects, natural and plastic; they steal decorations from rival bowers; the male dances holding a trinket."
    },
    {
     "id":"swallow",
     "label":"Rutgers NJAES, «Barn swallows»; Brown & Brown (1999)",
     "url":"https://njaes.rutgers.edu/FS1378/",
     "note":"Nests built from hundreds of mud pellets, typically over 1,000 trips (about 750–1,400 pellets)."
    },
    {
     "id":"hummingbird",
     "label":"BirdNote, «Spider silk and bird nests»",
     "url":"https://birdnote.org/node/15020",
     "note":"Hummingbirds bind their nests with spider silk, which stretches as the chicks grow."
    },
    {
     "id":"swiftlet",
     "label":"Edible bird's nest (Aerodramus swiftlets)",
     "url":"https://en.wikipedia.org/wiki/Edible_bird%27s_nest",
     "note":"Nests made of solidified saliva from glands under the tongue; a prized Chinese delicacy; up to about $9,500 per kg."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  },
  "journeyA1":{
   "id":"architetti-animali/uccelli@A1",
   "lessonKey":"architetti-animali/uccelli",
   "level":"A1",
   "minutes":15,
   "title":"Gli uccelli e i loro nidi",
   "titleEn":"Birds and Their Nests",
   "plainKickers":true,
   "labels":{
    "hook":"Gli uccelli e i loro nidi",
    "practice1":"Pattern",
    "practice2":"Ripasso: i nidi"
   },
   "hook":{
    "imageId":"aa-tessitore",
    "question":"Quanto pesa un grande nido di tessitori socievoli?",
    "en":"How much does a big sociable weaver nest weigh?",
    "prediction":{
     "options":[{"it":"Un chilo","en":"A kilo"},{"it":"Cento chili","en":"A hundred kilos"},{"it":"Più di una tonnellata","en":"More than a tonne"}],
     "answer":"More than a tonne!"
    },
    "intro":{
     "it":"Ciao! Oggi guardiamo i nidi degli uccelli: verdi, marroni, blu e bianchi.",
     "en":"Hi! Today we look at birds' nests: green, brown, blue and white."
    },
    "warmup":[
     {"it":"il nido","en":"nest"},
     {"it":"l'erba","en":"grass"},
     {"it":"il becco","en":"beak"},
     {"it":"verde","en":"green"},
     {"it":"blu","en":"blue"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Nests come in colours: verde, verdi, nera, nere. Let's find the pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: describe your favourite room. Colours welcome."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: bowerbirds steal blue things from the neighbours."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il tessitore",
     "title":"Nodi con il becco",
     "titleEn":"Knots with a Beak",
     "blocks":[{"type":"image","imageId":"aa-tessitore","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"In Africa vive un uccello piccolo, giallo e nero: il tessitore.","en":"In Africa lives a small yellow and black bird: the weaver."},{"id":"a2","it":"Il maschio costruisce un nido rotondo con l'erba verde.","en":"The male builds a round nest with green grass."},{"id":"a3","it":"Per un nido usa centinaia di fili d'erba.","en":"For one nest he uses hundreds of blades of grass."},{"id":"a4","it":"Fa anche i nodi, con il becco!","en":"He even ties knots, with his beak!"},{"id":"a5","it":"L'ingresso del nido è sotto, così i serpenti non entrano facilmente.","en":"The entrance of the nest is underneath, so snakes can't get in easily."}]},{"type":"weave","id":"aa3a1-weave","prompt":"Aiuta il tessitore: costruisci il nido.","en":"Help the weaver: build the nest.","steps":[{"it":"un anello d'erba intorno al ramo"},{"it":"il tetto e la camera per le uova"},{"it":"l'ingresso, aperto verso il basso"}],"order":{"it":"Non ancora: si comincia dall'anello, poi la camera, alla fine l'ingresso.","en":"Not yet: you start with the ring, then the chamber, the entrance last."},"female":{"it":"Arriva la femmina. Tocca un nido: quale sceglie?","en":"A female arrives and inspects three nests. Tap a nest: which one does she choose?"},"chooseBtn":{"it":"Scelgo questo","en":"I choose this one"},"nests":[{"id":"vecchio","color":"#9a7a4e","stage":3,"feat":[{"it":"marrone"},{"it":"costruito dieci giorni fa"},{"it":"erba secca"}],"why":{"it":"Troppo vecchio: l'erba secca è debole. Il maschio lo smonta.","en":"Too old: dry grass is weak. The male pulls it down."}},{"id":"nuovo","color":"#7fae4e","stage":3,"ok":true,"feat":[{"it":"verde"},{"it":"costruito ieri"},{"it":"con l'ingresso"}]},{"id":"senza","color":"#7fae4e","stage":2,"feat":[{"it":"verde"},{"it":"costruito oggi"},{"it":"senza ingresso"}],"why":{"it":"Non è finito: manca l'ingresso.","en":"It isn't finished: there's no entrance."}}],"done":{"it":"Il nido verde, nuovo e finito: lei entra e ci deporrà le uova.","en":"The green, new, finished nest: she goes in and will lay her eggs there."}},{"type":"p","sentences":[{"id":"a6","it":"Il maschio fa tanti nidi, uno dopo l'altro.","en":"The male makes lots of nests, one after another."},{"id":"a7","it":"Poi arriva la femmina e guarda il nido.","en":"Then the female arrives and looks at the nest."},{"id":"a8","it":"Lei vuole un nido nuovo, verde e forte.","en":"She wants a new, green, strong nest."},{"id":"a9","it":"Un nido marrone è vecchio: il maschio lo distrugge e ne fa un altro.","en":"A brown nest is old: the male destroys it and makes another."}]},{"type":"fox","line":{"expression":"pleased","text":"Rejected? He takes it apart and starts again. No sulking. I admire that."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il condominio",
     "title":"Un condominio di paglia",
     "titleEn":"A Block of Flats Made of Straw",
     "blocks":[{"type":"image","imageId":"aa-socievoli","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Nel deserto del Kalahari ci sono nidi enormi.","en":"In the Kalahari desert there are enormous nests."},{"id":"b2","it":"Sono i nidi dei tessitori socievoli.","en":"They're the nests of sociable weavers."},{"id":"b3","it":"Tante famiglie abitano insieme nello stesso nido, come in un grande palazzo.","en":"Lots of families live together in the same nest, like in a big building."},{"id":"b4","it":"Ogni famiglia ha la sua camera, con l'ingresso sotto il nido.","en":"Each family has its own room, with the entrance under the nest."},{"id":"b5","it":"Ogni giorno gli uccelli portano un po' di erba nuova.","en":"Every day the birds bring a bit of new grass."}]},{"type":"fox","line":{"expression":"curious","text":"There's my answer: more than a tonne. Sometimes the branch gives up before the birds do."}},{"type":"p","sentences":[{"id":"b6","it":"Un nido può pesare più di una tonnellata!","en":"A nest can weigh more than a tonne!"},{"id":"b7","it":"Dentro non fa troppo caldo e non fa troppo freddo.","en":"Inside it's not too hot and not too cold."},{"id":"b8","it":"Alcuni nidi sono vecchi di cento anni.","en":"Some nests are a hundred years old."},{"id":"b9","it":"A volte anche un piccolo falco abita nel nido, insieme agli altri uccelli!","en":"Sometimes a small falcon lives in the nest too, together with the other birds!"}]},{"type":"useful","id":"aa3a1-u-rondine","it":"Una rondine non fa primavera.","en":"One swallow doesn't make a spring.","when":"When your team wins one match after ten defeats.","note":"The English version says summer; the Italian swallow is more cautious."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · materiali",
     "title":"Fango, seta e un palcoscenico",
     "titleEn":"Mud, Silk and a Stage",
     "blocks":[{"type":"image","imageId":"aa-pergolato","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"In Australia vive un uccello speciale: l'uccello giardiniere.","en":"In Australia lives a special bird: the bowerbird."},{"id":"c2","it":"Il maschio ha le piume nere e lucide, e gli occhi viola.","en":"The male has shiny black feathers and violet eyes.","gap":{"id":"gp-architetti-uccelli-A1","answer":"nere","options":["nere","neri","nera"]}},{"id":"c3","it":"Costruisce due pareti di rametti, e davanti mette tanti oggetti blu.","en":"He builds two walls of twigs, and in front he puts lots of blue objects."}]},{"type":"bower","id":"aa3a1-bower","prompt":"Decora il pergolato: scegli quattro oggetti.","en":"Decorate the bower: choose four objects.","need":4,"items":[{"id":"tappo","it":"un tappo blu","color":"#2f5fd0","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"bacca","it":"una bacca rossa","color":"#c0392b","blue":false,"say":{"it":"Rossa? No, la butta via: lui vuole il blu.","en":"Red? No, he throws it away: he wants blue."}},{"id":"piuma","it":"una piuma blu","color":"#3b7dd8","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"foglia","it":"una foglia gialla","color":"#e0b52c","blue":false,"say":{"it":"Gialla… ogni tanto va bene, ma oggi lui sceglie il blu.","en":"Yellow… sometimes fine, but today he's choosing blue."}},{"id":"molletta","it":"una molletta blu","color":"#2350a8","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"sasso","it":"un sasso grigio","color":"#8b8b8b","blue":false,"say":{"it":"Grigio? Troppo normale. Lui vuole il blu.","en":"Grey? Too ordinary. He wants blue."}},{"id":"fiore","it":"un fiore blu","color":"#4a6fe3","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}},{"id":"cannuccia","it":"una cannuccia blu","color":"#1f4fbf","blue":true,"say":{"it":"Perfetto: è blu! Lo mette davanti al pergolato.","en":"Perfect: it's blue! He puts it in front of the bower."}}],"done":{"it":"Quattro tesori blu: arriva la femmina!","en":"Four blue treasures: here comes the female!"}},{"type":"p","sentences":[{"id":"c4","it":"La femmina guarda gli oggetti blu e sceglie il maschio.","en":"The female looks at the blue objects and chooses the male."}]},{"type":"image","imageId":"aa-rondine","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c5","it":"Gli altri uccelli usano materiali diversi.","en":"Other birds use different materials."},{"id":"c6","it":"La rondine torna in Italia ogni primavera e fa il nido con il fango.","en":"The swallow comes back to Italy every spring and makes its nest with mud."},{"id":"c7","it":"Per un nido usa più di mille palline di fango!","en":"For one nest it uses more than a thousand little mud pellets!"},{"id":"c8","it":"Il colibrì usa i fili delle ragnatele: il suo nido è piccolo ed elastico.","en":"The hummingbird uses the threads of spider webs: its nest is small and stretchy."}]},{"type":"readmore","id":"aa3a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il nido che si mangia","en":"The nest you can eat"},"sentences":[{"id":"aa3a1-more-1","it":"In Asia vivono uccelli piccoli: le salangane.","en":"In Asia live small birds: swiftlets."},{"id":"aa3a1-more-2","it":"Le salangane fanno il nido con la saliva!","en":"Swiftlets make their nest with saliva!"},{"id":"aa3a1-more-3","it":"Il nido è bianco e duro, come una piccola coppa.","en":"The nest is white and hard, like a little cup."},{"id":"aa3a1-more-4","it":"In Cina la gente mangia questi nidi in una zuppa.","en":"In China people eat these nests in a soup."},{"id":"aa3a1-more-5","it":"È un cibo molto caro.","en":"It's a very expensive food."}]},{"type":"fox","line":{"expression":"thinking","text":"Bottle tops as a love letter. I've seen worse dating strategies."}}]
    }
   ],
   "annotations":{
    "guarda":{
     "lemma":"guardare",
     "en":"looks (at); also: look! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "primavera":{
     "lemma":"primavera",
     "en":"spring",
     "pos":"noun",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"insieme",
     "en":"together"
    },
    {
     "it":"così",
     "en":"so, that way"
    },
    {
     "it":"una rondine non fa primavera",
     "en":"one swallow doesn't make a spring"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g05",
    "title":"Un nido verde, piume nere: gli aggettivi",
    "titleEn":"A green nest, black feathers: adjectives",
    "slides":[
     {"tab":"1","title":"The adjective follows the noun","sub":"-o/-a/-i/-e adjectives change; -e adjectives have two forms; blu never changes","columns":[{"head":"nero","accent":true,"rows":[{"left":"il becco","it":"ner{o}"},{"left":"la piuma","it":"ner{a}"},{"left":"i becchi","it":"ner{i}"},{"left":"le piume","it":"ner{e}"}]},{"head":"verde, blu","rows":[{"left":"il nido","it":"verd{e}"},{"left":"i nidi","it":"verd{i}"},{"left":"la piuma","it":"{blu}"},{"left":"le piume","it":"{blu}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa3a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa3a1-pic",
     "kind":"pickimg",
     "tags":["vocab:nido","vocab:uovo"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il nido","en":"the nest","options":[{"pic":"🪺","ok":true,"label":"nest"},{"pic":"🧺","label":"basket"},{"pic":"🎩","label":"top hat"},{"pic":"🥣","label":"bowl"}]},{"it":"l'uovo","en":"the egg","options":[{"pic":"🥚","ok":true,"label":"egg"},{"pic":"🥔","label":"potato"},{"pic":"🧅","label":"onion"},{"pic":"⚽","label":"ball"}]},{"it":"blu","en":"blue","options":[{"pic":"🔵","ok":true,"label":"blue circle"},{"pic":"🔴","label":"red circle"},{"pic":"🟡","label":"yellow circle"},{"pic":"🟢","label":"green circle"}]},{"it":"la piuma","en":"the feather","options":[{"pic":"🪶","ok":true,"label":"feather"},{"pic":"🍃","label":"leaf"},{"pic":"🖊️","label":"pen"},{"pic":"🧹","label":"broom"}]}]
    },
    {
     "id":"aa3a1-lines",
     "kind":"lines",
     "tags":["vocab:colori"],
     "hint":"",
     "explain":"",
     "prompt":"Collega il colore.",
     "en":"Match each colour.",
     "pairs":[{"it":"verde","en":"green"},{"it":"marrone","en":"brown"},{"it":"giallo","en":"yellow"},{"it":"nero","en":"black"},{"it":"rosso","en":"red"}]
    },
    {
     "id":"aa3a1-sort",
     "kind":"sort",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"aa3a1-sort","title":{"it":"Nero, nera, neri, nere","en":"Nero, nera, neri, nere"},"prompt":"Quale forma va bene?","en":"Which form fits?","bins":[{"id":"o","it":"nero / neri","en":"masculine"},{"id":"a","it":"nera / nere","en":"feminine"}],"items":[{"it":"il becco ___","en":"the black beak","bin":"o","why":{"it":"Il becco nero.","en":"The black beak."}},{"it":"le piume ___","en":"the black feathers","bin":"a","why":{"it":"Le piume nere.","en":"The black feathers."}},{"it":"gli occhi ___","en":"the black eyes","bin":"o","why":{"it":"Gli occhi neri.","en":"The black eyes."}},{"it":"la coda ___","en":"the black tail","bin":"a","why":{"it":"La coda nera.","en":"The black tail."}},{"it":"il ramo ___","en":"the black branch","bin":"o","why":{"it":"Il ramo nero.","en":"The black branch."}},{"it":"le zampe ___","en":"the black feet","bin":"a","why":{"it":"Le zampe nere.","en":"The black feet."}}]}
    },
    {
     "id":"aa3a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"aa3a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"La femmina del tessitore vuole un nido marrone.","en":"The female weaver wants a brown nest.","answer":false,"why":{"it":"No: vuole un nido verde e nuovo.","en":"No: she wants a green, new nest."}},{"it":"L'ingresso del nido è sotto.","en":"The nest entrance is underneath.","answer":true,"why":{"it":"Sì: così i serpenti non entrano facilmente.","en":"Yes: so snakes can't get in easily."}},{"it":"La rondine fa il nido con il fango.","en":"The swallow makes its nest with mud.","answer":true,"why":{"it":"Sì: con tante palline di fango.","en":"Yes: with lots of little mud pellets."}},{"it":"L'uccello giardiniere preferisce gli oggetti rossi.","en":"The bowerbird prefers red objects.","answer":false,"why":{"it":"No: preferisce il blu.","en":"No: he prefers blue."}}]}
    },
    {
     "id":"aa3a1-gap",
     "kind":"vocab",
     "tags":["grammar:g05"],
     "hint":"Il nido: singular. Verde has one singular form.",
     "explain":"un nido verde",
     "mode":"gap",
     "sentence":"La femmina vuole un nido ___ e nuovo.",
     "en":"The female wants a green, new nest.",
     "answer":"verde",
     "choices":["verde","verdi","verda"]
    },
    {
     "id":"aa3a1-build",
     "kind":"build",
     "tags":["grammar:g05"],
     "hint":"Il maschio…",
     "explain":"",
     "en":"The male has black feathers.",
     "tiles":["Il","maschio","ha","le","piume","nere"],
     "extra":["neri"]
    },
    {
     "id":"aa3a1-translate",
     "kind":"vocab",
     "tags":["vocab:nido","vocab:piuma"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🪺","en":"the nest","answer":"il nido","alt":["nido"]},{"pic":"🥚","en":"the egg","answer":"l'uovo","alt":["uovo"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Descrivi la tua stanza preferita: com'è? Di che colore?",
    "en":"Describe your favourite room: what's it like? What colour?",
    "hints":["Put the adjective after the noun and match it: un divano verde, le pareti bianche.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Le cose","it":"il divano","en":"sofa"},
     {"group":"Le cose","it":"le pareti","en":"walls"},
     {"group":"Le cose","it":"la lampada","en":"lamp"},
     {"group":"I colori","it":"bianco","en":"white"},
     {"group":"I colori","it":"blu","en":"blue"},
     {"group":"I colori","it":"giallo","en":"yellow"}
    ],
    "frames":[
     {"it":"La mia stanza preferita è ___.","en":"My favourite room is …","options":[["la cucina","il soggiorno","la camera da letto"]]},
     {"it":"Le pareti sono ___.","en":"The walls are …","options":[["bianche","gialle","blu"]]},
     {"it":"C'è un ___.","en":"There's a …","options":[["divano verde","tappeto rosso","tavolo nero"]]}
    ],
    "starter":"La mia stanza preferita è…",
    "minWords":12,
    "lessonWords":["verde","nero","nere","blu","piccolo","grande"],
    "example":"La mia stanza preferita è il soggiorno. Le pareti sono bianche e c'è un divano verde. Sul tavolo nero ci sono tanti oggetti blu, come nel pergolato!",
    "speaking":{
     "it":"Descrivi la tua stanza a voce.",
     "en":"Describe your room out loud."
    },
    "blocks":[
     {"type":"words","id":"aa3a1-words"},
     {"type":"exercise","ex":{"id":"aa3a1-y-build","kind":"build","tags":["grammar:g05"],"hint":"Il nido…","explain":"","en":"The nest is green and new.","tiles":["Il","nido","è","verde","e","nuovo"],"extra":["verdi"]}}
    ]
   },
   "funFact":{
    "title":"Ladri di blu",
    "titleEn":"Blue thieves",
    "fact":"I maschi di uccello giardiniere a volte rubano gli oggetti blu ai vicini!",
    "factEn":"Male bowerbirds sometimes steal blue objects from their neighbours!",
    "sourceIds":["satin-bower"],
    "tags":["architetti-animali"],
    "imageId":"aa-pergolato"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Africa, Kalahari e Australia"
   },
   "images":[
    {
     "id":"aa-tessitore",
     "src":"images/aa-tessitore-c7fe1b.avif",
     "title":"Black-headed weaver (Ploceus cucullatus bohndorffi) male nest building.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Black-headed_weaver_(Ploceus_cucullatus_bohndorffi)_male_nest_building.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A yellow and black weaver bird hanging upside down under its round nest of green grass",
     "caption":"A male village weaver building his nest, Uganda.",
     "ratio":1.4989
    },
    {
     "id":"aa-socievoli",
     "src":"images/aa-socievoli-f3bfd9.avif",
     "title":"119 Sociable weaver nests on an Acacia tree in the Kalahari Desert of Namibia Photo by Giles Laurent.jpg",
     "creator":"Giles Laurent",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:119_Sociable_weaver_nests_on_an_Acacia_tree_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A huge haystack-like nest hanging in an acacia tree in the red Kalahari",
     "caption":"Sociable weaver nests in the Kalahari, Namibia.",
     "ratio":1.4989
    },
    {
     "id":"aa-pergolato",
     "src":"images/aa-pergolato-01d57f.avif",
     "title":"Satin Bowerbird at Bower 6533.jpg",
     "creator":"JJ Harrison",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Satin_Bowerbird_at_Bower_6533.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A glossy blue-black bird standing between two walls of sticks, with blue objects on the ground in front",
     "caption":"A satin bowerbird at his bower, Australia.",
     "ratio":1.4989
    },
    {
     "id":"aa-rondine",
     "src":"images/aa-rondine-6bd363.avif",
     "title":"Swallow August 2013-2.jpg",
     "creator":"Alvesgaspar",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Swallow_August_2013-2.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Barn swallow chicks with wide yellow mouths in a nest made of mud pellets",
     "caption":"Young swallows in their mud nest, Portugal.",
     "ratio":1.5351
    }
   ],
   "sources":[
    {
     "id":"collias",
     "label":"Collias & Collias, The Auk 79 (1962) and 81 (1964), village weaver nest building",
     "url":"https://sora.unm.edu/sites/default/files/journals/auk/v079n04/p0568-p0595.pdf",
     "note":"The male starts with a ring, then roof and egg chamber, then the entrance; nests built of green grass strips, with real knots."
    },
    {
     "id":"weaver-green",
     "label":"Animal Demography Unit, Weaver news; N. Shukla on weaver courtship",
     "url":"https://weavers.adu.org.za/newstable.php?id=424",
     "note":"A nest turns brown within about a week; females prefer fresh green nests; unaccepted nests are pulled down by the male and rebuilt."
    },
    {
     "id":"covas",
     "label":"Science News, «Extreme bird nests bring comforts and catastrophe»",
     "url":"https://sciencenews.org/article/extreme-bird-nests-bring-comforts-and-catastrophe",
     "note":"Sociable weaver nests can weigh a tonne and last about a century; a chamber with five birds reaches about 33 °C on winter nights."
    },
    {
     "id":"sdzoo-weaver",
     "label":"San Diego Zoo, «Sociable weaver»",
     "url":"https://animals.sandiegozoo.org/node/229",
     "note":"Up to about 100 chambers; some nests occupied for over 100 years."
    },
    {
     "id":"satin-bower",
     "label":"AMNH, «Fast facts: bowerbirds»",
     "url":"https://www.amnh.org/explore/news-blogs/bowerbird-facts",
     "note":"Male satin bowerbirds prefer vivid blue objects, natural and plastic; they steal decorations from rival bowers; the male dances holding a trinket."
    },
    {
     "id":"swallow",
     "label":"Rutgers NJAES, «Barn swallows»; Brown & Brown (1999)",
     "url":"https://njaes.rutgers.edu/FS1378/",
     "note":"Nests built from hundreds of mud pellets, typically over 1,000 trips (about 750–1,400 pellets)."
    },
    {
     "id":"hummingbird",
     "label":"BirdNote, «Spider silk and bird nests»",
     "url":"https://birdnote.org/node/15020",
     "note":"Hummingbirds bind their nests with spider silk, which stretches as the chicks grow."
    },
    {
     "id":"swiftlet",
     "label":"Edible bird's nest (Aerodramus swiftlets)",
     "url":"https://en.wikipedia.org/wiki/Edible_bird%27s_nest",
     "note":"Nests made of solidified saliva from glands under the tongue; a prized Chinese delicacy; up to about $9,500 per kg."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  }
 },
 "ragni":{
  "journey":{
   "id":"architetti-animali/ragni@A2",
   "lessonKey":"architetti-animali/ragni",
   "level":"A2",
   "minutes":20,
   "title":"I ragni: la ragnatela",
   "titleEn":"Spiders: the Web",
   "plainKickers":true,
   "labels":{
    "hook":"I ragni: la ragnatela",
    "practice1":"Pattern",
    "practice2":"Ripasso: i ragni"
   },
   "hook":{
    "imageId":"aa-ragnatela",
    "question":"Il ragno di Darwin tende un filo sopra i fiumi. Secondo te, quanto può essere lungo?",
    "en":"Darwin's bark spider stretches a thread across rivers. How long do you think it can be?",
    "prediction":{
     "options":[{"it":"Venticinque centimetri","en":"Twenty-five centimetres"},{"it":"Due metri e mezzo","en":"Two and a half metres"},{"it":"Venticinque metri","en":"Twenty-five metres"}],
     "answer":"Up to 25 metres: the longest spider thread known."
    },
    "intro":{
     "it":"Ciao! Oggi conosciamo un architetto che costruisce una casa nuova ogni mattina.",
     "en":"Hi! Today we meet an architect who builds a new house every morning."
    },
    "warmup":[
     {"it":"il ragno","en":"spider"},
     {"it":"la tela","en":"web"},
     {"it":"il filo","en":"thread"},
     {"it":"la seta","en":"silk"},
     {"it":"la mosca","en":"fly"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The spider's recipe is full of orders: lascia, cammina, fai. Let's catch the pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: give me instructions for something you make well."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: two spiders in space, 1973."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la seta",
     "title":"Più forte dell'acciaio",
     "titleEn":"Stronger than Steel",
     "blocks":[{"type":"image","imageId":"aa-ragno","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Un ragno non ha mattoni e non ha attrezzi: ha la seta.","en":"A spider has no bricks and no tools: it has silk."},{"id":"a2","it":"La produce dentro l'addome e la fa uscire dalle filiere, piccoli tubi in fondo al corpo.","en":"It makes it inside its abdomen and lets it out through its spinnerets, little tubes at the end of its body."},{"id":"a3","it":"Un filo di seta è più sottile di un capello, ma a parità di peso è più forte dell'acciaio.","en":"A silk thread is thinner than a hair, but weight for weight it's stronger than steel."},{"id":"a4","it":"Ed è anche elastico: si allunga molto prima di rompersi.","en":"And it's stretchy too: it stretches a long way before it breaks."},{"id":"a5","it":"Non tutti i ragni fanno la tela, ma tutti producono la seta.","en":"Not all spiders make webs, but they all produce silk."}]},{"type":"hotspots","id":"aa4a2-ragno","imageId":"aa-ragno","prompt":"Ecco un ragno crociato, fotografato vicino a Livorno. Tocca 1, 2, 3 e 4.","en":"Here's a garden spider, photographed near Livorno. Tap 1, 2, 3 and 4.","spots":[{"id":"addome","x":53,"y":36,"it":"l'addome, con la croce","en":"the abdomen, with the cross"},{"id":"zampa","x":76,"y":22,"it":"una zampa (ne ha otto)","en":"a leg (it has eight)"},{"id":"testa","x":45,"y":61,"it":"la testa","en":"the head"},{"id":"tela","x":18,"y":15,"it":"i fili della tela","en":"the threads of the web"}]},{"type":"thread","id":"aa4a2-thread","prompt":"Tre fili sottilissimi, tutti dello stesso peso. Una mosca ci vola contro a tutta velocità.","en":"Three very thin threads, all of the same weight. A fly crashes into them at full speed.","q":{"it":"Quale filo ferma la mosca?","en":"Which thread stops the fly?"},"hint":{"it":"Prova tutti e tre i fili.","en":"Try all three threads."},"threads":[{"id":"acciaio","it":"un filo d'acciaio","short":"acciaio","res":"snap","color":"#7d8790","say":{"it":"L'acciaio è forte, ma non si allunga quasi per niente: si rompe.","en":"Steel is strong, but it hardly stretches at all: it snaps."}},{"id":"gomma","it":"un filo di gomma","short":"gomma","res":"bounce","color":"#a3402c","say":{"it":"La gomma si allunga, ma poi torna indietro e lancia via la mosca, come una fionda.","en":"Rubber stretches, but then springs back and flings the fly away, like a catapult."}},{"id":"seta","it":"un filo di seta di ragno","short":"seta","res":"hold","color":"#d9b54a","say":{"it":"La seta si allunga, frena la mosca piano piano e non la lascia andare.","en":"Silk stretches, brakes the fly gently and doesn't let it go."}}],"done":{"it":"Forte come l'acciaio, elastica come la gomma, ma senza rimbalzo: ecco la seta.","en":"Strong like steel, stretchy like rubber, but without the bounce: that's silk."}},{"type":"p","sentences":[{"id":"a6","it":"Per questo un insetto che sbatte contro la tela non rimbalza via: il filo lo frena e lo trattiene.","en":"That's why an insect that crashes into the web doesn't bounce off: the thread brakes it and holds it."},{"id":"a7","it":"I ragni sanno fare diversi tipi di seta: una per il filo di sicurezza, una per la tela, una appiccicosa per catturare, una per proteggere le uova.","en":"Spiders can make several kinds of silk: one for the safety line, one for the web, a sticky one for catching, one for protecting the eggs."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la tela",
     "title":"Istruzioni per una tela",
     "titleEn":"Instructions for a Web",
     "blocks":[{"type":"image","imageId":"aa-ragnatela","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il ragno crociato, quello dei nostri giardini, costruisce una tela nuova quasi ogni giorno, in circa un'ora.","en":"The garden spider, the one in our gardens, builds a new web almost every day, in about an hour."},{"id":"b2","it":"Le sue istruzioni, più o meno, sono queste.","en":"Its instructions, more or less, are these."},{"id":"b3","it":"Sali in alto e lascia un filo nel vento: aspetta che si attacchi a un ramo.","en":"Climb up high and let a thread out into the wind: wait for it to catch on a branch.","gap":{"id":"gp-architetti-ragni-A2","answer":"lascia","options":["lascia","lasci","lasciare"]}},{"id":"b4","it":"Cammina sul filo avanti e indietro, e rinforzalo.","en":"Walk back and forth along the thread, and strengthen it."},{"id":"b5","it":"Poi fai una cornice, tira i raggi dal centro, come in una ruota di bicicletta, e alla fine fai la spirale appiccicosa.","en":"Then make a frame, run the radii out from the centre, like a bicycle wheel, and finally make the sticky spiral."}]},{"type":"orbweb","id":"aa4a2-orb","prompt":"Sei un ragno crociato: scegli ogni volta il passo giusto.","en":"You're a garden spider: choose the right step each time.","steps":[{"it":"Lascia un filo nel vento.","say":{"it":"Il filo si attacca a un ramo lontano: ecco il ponte.","en":"The thread catches on a distant branch: there's the bridge."}},{"it":"Fai una cornice e una Y.","say":{"it":"Ecco la cornice: il centro della Y sarà il centro della tela.","en":"There's the frame: the centre of the Y will be the centre of the web."}},{"it":"Tira i raggi dal centro.","say":{"it":"I raggi sono come quelli di una ruota, e non sono appiccicosi.","en":"The radii are like the spokes of a wheel, and they aren't sticky."}},{"it":"Fai una spirale provvisoria.","say":{"it":"Una spirale larga, per camminare mentre lavori.","en":"A wide spiral, to walk on while you work."}},{"it":"Fai la spirale appiccicosa, dal bordo al centro.","say":{"it":"La spirale appiccicosa è la trappola. Quella provvisoria la togli.","en":"The sticky spiral is the trap. You remove the temporary one."}},{"it":"Mettiti al centro e aspetta.","say":{"it":"Fatto. Adesso pazienza.","en":"Done. Now, patience."}}],"order":{"it":"Non ancora! Prima viene un altro passo.","en":"Not yet! Another step comes first."},"catch":{"q":{"it":"Una mosca è rimasta attaccata! Dove cammina il ragno per arrivare?","en":"A fly is stuck! Where does the spider walk to reach it?"},"opts":[{"id":"raggi","it":"sui raggi"},{"id":"spirale","it":"sulla spirale appiccicosa"}],"ans":"raggi","wrong":{"it":"Attento: la spirale è appiccicosa anche per lui!","en":"Careful: the spiral is sticky for him too!"},"say":{"it":"Sui raggi, che non sono appiccicosi.","en":"On the radii, which aren't sticky."}},"done":{"it":"Una tela intera in circa un'ora, quasi ogni giorno.","en":"A whole web in about an hour, almost every day."}},{"type":"p","sentences":[{"id":"b6","it":"Il risultato è una trappola quasi invisibile, fatta con circa venti metri di filo.","en":"The result is an almost invisible trap, made with about twenty metres of thread."},{"id":"b7","it":"Il ragno sa dove mettere i piedi: cammina sui raggi, che non sono appiccicosi.","en":"The spider knows where to put its feet: it walks on the radii, which aren't sticky."},{"id":"b8","it":"E non spreca niente: la mattina, prima di fare la tela nuova, molti ragni mangiano quella vecchia, e così riciclano la seta.","en":"And it wastes nothing: in the morning, before making the new web, many spiders eat the old one, and so recycle the silk."}]},{"type":"useful","id":"aa4a2-u-ragno","it":"Non cavare un ragno dal buco.","en":"To get nowhere.","when":"After an hour trying to assemble flat-pack furniture.","note":"Literally «not to get a spider out of its hole». Usually: non ho cavato un ragno dal buco."},{"type":"fox","line":{"expression":"wink","text":"Building a new house every morning and eating the old one. Efficient, if a bit strange."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i record",
     "title":"Il ragno di Darwin",
     "titleEn":"Darwin's Spider",
     "blocks":[{"type":"image","imageId":"aa-darwini","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel 2001, in Madagascar, un giovane biologo ha visto una tela enorme sopra un fiume.","en":"In 2001, in Madagascar, a young biologist saw an enormous web over a river."},{"id":"c2","it":"Apparteneva a un ragno che nessuno conosceva, e che più tardi hanno chiamato «ragno della corteccia di Darwin».","en":"It belonged to a spider nobody knew, which was later named «Darwin's bark spider»."},{"id":"c3","it":"La sua tela è la più grande del mondo: è sospesa sopra i fiumi e i laghi, e il filo che la tiene può essere lungo venticinque metri.","en":"Its web is the biggest in the world: it hangs over rivers and lakes, and the thread holding it can be twenty-five metres long."},{"id":"c4","it":"La sua seta è il materiale naturale più tenace che conosciamo: dieci volte più del Kevlar dei giubbotti antiproiettile.","en":"Its silk is the toughest natural material we know: ten times tougher than the Kevlar in bulletproof vests."}]},{"type":"fox","line":{"expression":"pleased","text":"There's my answer: twenty-five metres of thread across a river. I can't get a washing line across a balcony."}},{"type":"p","sentences":[{"id":"c5","it":"Anche Darwin conosceva bene i ragni.","en":"Darwin knew spiders well too."},{"id":"c6","it":"Durante il viaggio del Beagle, più volte la nave si è riempita di ragnatele, anche lontano dalla costa.","en":"During the Beagle's voyage, the ship was covered in cobwebs several times, even far from the coast."}]},{"type":"voice","id":"aa4a2-darwin","kicker":{"it":"Le parole di Darwin","en":"Darwin's own words"},"who":"Charles Darwin","role":{"it":"Viaggio di un naturalista intorno al mondo, 1845","en":"Journal of Researches, 1845"},"it":"Più volte, quando il Beagle era alla foce del Plata, le corde della nave si sono coperte di ragnatele sottilissime.","en":"On several occasions, when the Beagle has been within the mouth of the Plata, the rigging has been coated with the web of the Gossamer Spider."},{"type":"p","sentences":[{"id":"c7","it":"Erano ragnetti che viaggiano nel vento, appesi a un filo di seta, come piccoli palloni.","en":"They were tiny spiders that travel on the wind, hanging from a silk thread, like little balloons."},{"id":"c8","it":"Una volta la nave era a circa cento chilometri dalla terra.","en":"One time the ship was about a hundred kilometres from land."}]},{"type":"readmore","id":"aa4a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il mantello d'oro","en":"The golden cape"},"sentences":[{"id":"aa4a2-more-1","it":"In Madagascar vive anche un altro ragno famoso: il ragno tessitore dorato, che fa una seta color oro.","en":"Madagascar is also home to another famous spider: the golden orb-weaver, which makes gold-coloured silk."},{"id":"aa4a2-more-2","it":"Nel 2004 due amici, l'inglese Simon Peers e l'americano Nicholas Godley, hanno deciso di tessere quella seta, come si faceva in Madagascar più di cento anni fa.","en":"In 2004 two friends, the Englishman Simon Peers and the American Nicholas Godley, decided to weave that silk, as people did in Madagascar more than a hundred years ago."},{"id":"aa4a2-more-3","it":"Ogni mattina raccoglievano i ragni, prendevano la seta con una piccola macchina a mano e poi li liberavano.","en":"Every morning they gathered the spiders, took the silk with a small hand-turned machine and then set them free."},{"id":"aa4a2-more-4","it":"Ci sono voluti più di un milione di ragni e diversi anni di lavoro.","en":"It took more than a million spiders and several years of work."},{"id":"aa4a2-more-5","it":"Il risultato è un mantello d'oro, esposto a Londra, al Victoria and Albert Museum, nel 2012.","en":"The result was a golden cape, shown in London, at the Victoria and Albert Museum, in 2012."},{"id":"aa4a2-more-6","it":"E il colore non è tinto: è proprio il colore della seta.","en":"And the colour isn't dyed: it's the silk's own colour."}]}]
    }
   ],
   "annotations":{
    "cammina":{
     "lemma":"camminare",
     "en":"walks; also: walk! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "lascia":{
     "lemma":"lasciare",
     "en":"let out, leave (here: a command)",
     "pos":"verb",
     "infl":"imperativo, tu"
    },
    "fai":{
     "lemma":"fare",
     "en":"make! (command); also: you make",
     "pos":"verb",
     "infl":"imperativo / presente, tu"
    },
    "tira":{
     "lemma":"tirare",
     "en":"run, stretch out (here: a command)",
     "pos":"verb",
     "infl":"imperativo, tu"
    },
    "aspetta":{
     "lemma":"aspettare",
     "en":"waits; also: wait! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "venti":{
     "lemma":"venti",
     "en":"twenty",
     "pos":"number"
    },
    "prova":{
     "lemma":"prova",
     "en":"trial, attempt («di prova» = of trying)",
     "pos":"noun",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"a parità di peso",
     "en":"weight for weight"
    },
    {
     "it":"più o meno",
     "en":"more or less"
    },
    {
     "it":"non cavare un ragno dal buco",
     "en":"to get nowhere"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g24",
    "title":"Lascia un filo, fai la spirale: l'imperativo",
    "titleEn":"Let out a thread, make the spiral: the imperative",
    "slides":[
     {"tab":"1","title":"Giving instructions (tu)","sub":"-are → -a, -ere/-ire → -i; some short forms: fai, vai, sta'","columns":[{"head":"-are","accent":true,"rows":[{"left":"lasciare","it":"lasci{a}"},{"left":"camminare","it":"cammin{a}"},{"left":"aspettare","it":"aspett{a}"}]},{"head":"-ere / -ire / fare","rows":[{"left":"prendere","it":"prend{i}"},{"left":"salire","it":"sal{i}"},{"left":"fare","it":"{fai}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa4a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g24"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa4a2-pic",
     "kind":"pickimg",
     "tags":["vocab:ragno","vocab:mosca"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il ragno","en":"the spider","options":[{"pic":"🕷️","ok":true,"label":"spider"},{"pic":"🐞","label":"ladybird"},{"pic":"🐝","label":"bee"},{"pic":"🦋","label":"butterfly"}]},{"it":"la mosca","en":"the fly","options":[{"pic":"🪰","ok":true,"label":"fly"},{"pic":"🐜","label":"ant"},{"pic":"🦗","label":"cricket"},{"pic":"🐌","label":"snail"}]},{"it":"la ragnatela","en":"the cobweb","options":[{"pic":"🕸️","ok":true,"label":"web"},{"pic":"🧶","label":"yarn"},{"pic":"🎣","label":"fishing rod"},{"pic":"🪢","label":"knot"}]},{"it":"il vento","en":"the wind","options":[{"pic":"🌬️","ok":true,"label":"wind"},{"pic":"🌧️","label":"rain"},{"pic":"❄️","label":"snow"},{"pic":"🌈","label":"rainbow"}]}]
    },
    {
     "id":"aa4a2-lines",
     "kind":"lines",
     "tags":["vocab:seta","vocab:filo"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la seta","en":"silk"},{"it":"il filo","en":"thread"},{"it":"il raggio","en":"radius, spoke"},{"it":"appiccicoso","en":"sticky"},{"it":"la zampa","en":"leg (of an animal)"}]
    },
    {
     "id":"aa4a2-tr",
     "kind":"transform",
     "tags":["grammar:g24"],
     "hint":"Tu imperative: -are → -a; -ere/-ire → -i; fare → fai.",
     "explain":"lasci → lascia, prendi → prendi, fai → fai",
     "prompt":"Dai le istruzioni al ragno.",
     "en":"Give the spider its instructions.",
     "items":[{"from":{"it":"Il ragno cammina sui raggi.","en":"The spider walks on the radii."},"before":"","after":" sui raggi!","options":["Cammina","Cammini","Camminare"],"answer":"Cammina","en":"Walk on the radii!"},{"from":{"it":"Il ragno sale in alto.","en":"The spider climbs up high."},"before":"","after":" in alto!","options":["Sali","Sale","Salire"],"answer":"Sali","en":"Climb up high!"},{"from":{"it":"Il ragno fa la spirale.","en":"The spider makes the spiral."},"before":"","after":" la spirale!","options":["Fai","Fa","Fare"],"answer":"Fai","en":"Make the spiral!"}]
    },
    {
     "id":"aa4a2-chat",
     "kind":"chat",
     "tags":["grammar:g24","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"aa4a2-chat","turns":[{"fox":{"it":"Voglio fare una tela come un ragno. Da dove comincio?","en":"I want to make a web like a spider. Where do I start?"},"pick":{"before":"","after":" un filo nel vento!","words":[{"it":"Lascia"},{"it":"Lasci","reply":{"it":"Lasci vuol dire «you let». L'ordine è: lascia!","en":"Lasci means «you let». The order is: lascia!"}},{"it":"Lasciare","reply":{"it":"Lasciare è l'infinito. A me dici: lascia!","en":"Lasciare is the infinitive. To me you say: lascia!"}}],"en":"Let a thread out into the wind!"}},{"fox":{"it":"Fatto, il filo si è attaccato! E poi?","en":"Done, the thread caught! And then?"},"pick":{"before":"","after":" i raggi dal centro.","words":[{"it":"Tira"},{"it":"Tiri","reply":{"it":"Con tu l'imperativo è tira.","en":"With tu the imperative is tira."}},{"it":"Tirare","reply":{"it":"Non l'infinito: tira!","en":"Not the infinitive: tira!"}}],"en":"Run the radii out from the centre."}},{"fox":{"it":"E quando arriva una mosca?","en":"And when a fly arrives?"},"pick":{"before":"","after":" al centro, senza muoverti.","words":[{"it":"Aspetta"},{"it":"Aspetti","reply":{"it":"Tu aspetti… ma l'ordine è: aspetta!","en":"Tu aspetti… but the order is: aspetta!"}},{"it":"Aspettare","reply":{"it":"Non l'infinito: aspetta!","en":"Not the infinitive: aspetta!"}}],"en":"Wait in the centre, without moving."}}],"end":{"it":"Perfetto. Adesso ti mancano solo otto zampe.","en":"Perfect. Now all you need is eight legs."}}
    },
    {
     "id":"aa4a2-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"aa4a2-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"A parità di peso, la seta è più forte dell'acciaio.","en":"Weight for weight, silk is stronger than steel.","answer":true,"why":{"it":"Sì, ed è anche elastica.","en":"Yes, and it's stretchy too."}},{"it":"Il ragno cammina sulla spirale appiccicosa.","en":"The spider walks on the sticky spiral.","answer":false,"why":{"it":"No: cammina sui raggi.","en":"No: it walks on the radii."}},{"it":"Il ragno di Darwin vive in Madagascar.","en":"Darwin's bark spider lives in Madagascar.","answer":true,"why":{"it":"Sì: fa le tele sopra i fiumi.","en":"Yes: it makes its webs over rivers."}},{"it":"I ragni buttano via la tela vecchia.","en":"Spiders throw the old web away.","answer":false,"why":{"it":"Molti la mangiano e riciclano la seta.","en":"Many eat it and recycle the silk."}}]}
    },
    {
     "id":"aa4a2-hear",
     "kind":"hearnum",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":25,"pre":"📏"},{"n":1845,"pre":"📖"},{"n":2012,"pre":"🏛️"}]
    },
    {
     "id":"aa4a2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Sali in alto e lascia un filo nel ___. Poi tira i ___ dal centro e fai la spirale ___.",
     "answers":[["vento"],["raggi"],["appiccicosa"]],
     "extra":["mare","rotonda"],
     "done":{"it":"Ricetta completa: buon appetito, ragno!","en":"Recipe complete: enjoy your meal, spider!"}
    },
    {
     "id":"aa4a2-translate",
     "kind":"vocab",
     "tags":["vocab:ragno","vocab:filo"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🕷️","en":"the spider","answer":"il ragno","alt":["ragno"]},{"pic":"🧵","en":"the thread","answer":"il filo","alt":["filo"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Dammi le istruzioni per una cosa che sai fare bene.",
    "en":"Give me instructions for something you do well.",
    "hints":["Use the tu imperative: prendi, metti, aspetta, mescola, fai.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"I verbi","it":"prendi","en":"take"},
     {"group":"I verbi","it":"metti","en":"put"},
     {"group":"I verbi","it":"mescola","en":"stir"},
     {"group":"I verbi","it":"aspetta","en":"wait"},
     {"group":"L'ordine","it":"prima","en":"first"},
     {"group":"L'ordine","it":"alla fine","en":"finally"}
    ],
    "frames":[
     {"it":"Prima ___.","en":"First …","options":[["prendi una pentola","accendi il forno","apri la scatola"]]},
     {"it":"Poi ___.","en":"Then …","options":[["metti l'acqua","mescola tutto","aspetta dieci minuti"]]},
     {"it":"Alla fine ___.","en":"Finally …","options":[["assaggia","chiama gli amici","lava i piatti"]]}
    ],
    "starter":"Prima prendi…",
    "minWords":15,
    "lessonWords":["prendi","metti","fai","aspetta","prima","poi"],
    "example":"Prima prendi una pentola e metti l'acqua. Quando bolle, aggiungi il sale e la pasta. Mescola e aspetta dieci minuti. Alla fine assaggia, e chiama gli amici!",
    "speaking":{
     "it":"Dai le tue istruzioni a voce.",
     "en":"Give your instructions out loud."
    },
    "blocks":[
     {"type":"words","id":"aa4a2-words"},
     {"type":"exercise","ex":{"id":"aa4a2-y-build","kind":"build","tags":["grammar:g24"],"hint":"Lascia…","explain":"","en":"Let a thread out into the wind.","tiles":["Lascia","un","filo","nel","vento"],"extra":["lasci"]}}
    ]
   },
   "funFact":{
    "title":"Ragni nello spazio",
    "titleEn":"Spiders in space",
    "fact":"Nel 1973 due ragni crociati, Arabella e Anita, sono andati nello spazio, sulla stazione Skylab: dopo qualche giorno di prova, anche senza peso, hanno tessuto tele quasi normali.",
    "factEn":"In 1973 two garden spiders, Arabella and Anita, went into space on the Skylab station: after a few days of trying, even without weight, they spun almost normal webs.",
    "sourceIds":["skylab"],
    "tags":["architetti-animali"],
    "imageId":"aa-ragnatela"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Madagascar e i nostri giardini"
   },
   "images":[
    {
     "id":"aa-ragnatela",
     "src":"images/aa-ragnatela-4d61b8.avif",
     "title":"2016 Pajęczyna 2.jpg",
     "creator":"Jacek Halicki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:2016_Paj%C4%99czyna_2.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A round spider web covered in dew among green grass",
     "caption":"An orb web in the morning dew.",
     "ratio":1.4028
    },
    {
     "id":"aa-ragno",
     "src":"images/aa-ragno-8b551d.avif",
     "title":"Araneus diadematus, Livorno 1.JPG",
     "creator":"Lucarelli",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Araneus_diadematus,_Livorno_1.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A garden spider with a white cross pattern on its back, sitting in its web",
     "caption":"A garden spider near Livorno, Tuscany.",
     "ratio":0.8893
    },
    {
     "id":"aa-darwini",
     "src":"images/aa-darwini-6b5dbc.avif",
     "title":"Caerostris darwini web span.png",
     "creator":"Agnarsson, I.; Kuntner, M.; Blackledge, T. A.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Caerostris_darwini_web_span.png",
     "license":"CC BY 2.5",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.5",
     "modified":false,
     "alt":"Long silk threads stretched across a river between the trees on both banks",
     "caption":"Webs of Darwin's bark spider over a river in Madagascar.",
     "ratio":1.6617
    }
   ],
   "sources":[
    {
     "id":"agnarsson-2010",
     "label":"Agnarsson, Kuntner & Blackledge, PLoS ONE 5 (2010)",
     "url":"https://doi.org/10.1371/journal.pone.0011234",
     "note":"Darwin's bark spider, Madagascar: orb webs up to 2.8 m² over rivers, bridge lines up to 25 m; toughest silk known, over 10 times tougher than Kevlar."
    },
    {
     "id":"orb-build",
     "label":"British Arachnological Society, «Orb web construction»",
     "url":"https://britishspiders.org.uk/orb-webs",
     "note":"Bridge line first, then frame and radii, a temporary spiral, then the sticky capture spiral; garden spiders replace their web most mornings."
    },
    {
     "id":"orb-recycle",
     "label":"BBC Wildlife, «Why do spiders eat their own webs?»",
     "url":"https://www.discoverwildlife.com/wildlife/insects-invertebrates/why-do-spiders-eat-their-own-webs",
     "note":"Many orb weavers eat the old web to recycle the silk proteins before building a new one; about an hour to build."
    },
    {
     "id":"silk-steel",
     "label":"A-Z Animals, «How orb weaver spiders spin intricate webs»",
     "url":"https://a-z-animals.com/articles/how-orb-weaver-spiders-spin-intricate-webs-every-day/",
     "note":"Weight for weight, spider silk has a higher tensile strength than steel and stretches like rubber."
    },
    {
     "id":"darwin-1845",
     "label":"Charles Darwin, Journal of Researches, 2nd ed. (1845), ch. VIII",
     "url":"https://darwin-online.org.uk/",
     "note":"Gossamer spiders landed on the Beagle's rigging off the mouth of the Plata, once when the ship was sixty miles from land."
    },
    {
     "id":"golden-cape",
     "label":"Victoria and Albert Museum, «Golden spider silk»",
     "url":"https://www.vam.ac.uk/articles/golden-spider-silk",
     "note":"Silk from more than a million female golden orb-weavers collected in Madagascar's highlands; shown at the V&A in 2012."
    },
    {
     "id":"skylab",
     "label":"NASA, «View of Arabella, one of two Skylab spiders and her web»",
     "url":"https://www.nasa.gov/image-detail/amf-sl3-108-1307/",
     "note":"Arabella and Anita, cross spiders on Skylab 3 (1973); after a poor start, near-normal webs in weightlessness."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  },
  "journeyA1":{
   "id":"architetti-animali/ragni@A1",
   "lessonKey":"architetti-animali/ragni",
   "level":"A1",
   "minutes":15,
   "title":"I ragni: la ragnatela",
   "titleEn":"Spiders: the Web",
   "plainKickers":true,
   "labels":{
    "hook":"I ragni: la ragnatela",
    "practice1":"Pattern",
    "practice2":"Ripasso: i ragni"
   },
   "hook":{
    "imageId":"aa-ragnatela",
    "question":"Quanto è lungo il filo più lungo di un ragno?",
    "en":"How long is a spider's longest thread?",
    "prediction":{
     "options":[{"it":"Venticinque centimetri","en":"Twenty-five centimetres"},{"it":"Due metri e mezzo","en":"Two and a half metres"},{"it":"Venticinque metri","en":"Twenty-five metres"}],
     "answer":"Up to 25 metres, across a river in Madagascar."
    },
    "intro":{
     "it":"Ciao! Oggi guardiamo un piccolo architetto: il ragno.",
     "en":"Hi! Today we look at a small architect: the spider."
    },
    "warmup":[
     {"it":"il ragno","en":"spider"},
     {"it":"la tela","en":"web"},
     {"it":"il filo","en":"thread"},
     {"it":"la mosca","en":"fly"},
     {"it":"il vento","en":"wind"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"The spider is busy right now: sta costruendo, sta aspettando. Let's catch the pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what's everyone doing right now?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: two spiders in space, 1973."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la seta",
     "title":"Più forte dell'acciaio",
     "titleEn":"Stronger than Steel",
     "blocks":[{"type":"image","imageId":"aa-ragno","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Il ragno ha otto zampe e, di solito, otto occhi.","en":"The spider has eight legs and, usually, eight eyes."},{"id":"a2","it":"Non ha mattoni e non ha attrezzi: ha la seta.","en":"It has no bricks and no tools: it has silk."},{"id":"a3","it":"La seta esce dalle filiere, in fondo al corpo.","en":"The silk comes out of the spinnerets, at the end of its body."},{"id":"a4","it":"Il filo è sottile, ma è fortissimo ed elastico.","en":"The thread is thin, but it's very strong and stretchy."},{"id":"a5","it":"Non tutti i ragni fanno la tela, ma tutti fanno la seta.","en":"Not all spiders make webs, but they all make silk."},{"id":"a6","it":"Con la seta il ragno fa la tela, un filo di sicurezza e una casa per le uova.","en":"With silk the spider makes its web, a safety line and a home for its eggs."}]},{"type":"hotspots","id":"aa4a1-ragno","imageId":"aa-ragno","prompt":"Ecco un ragno crociato, fotografato vicino a Livorno. Tocca 1, 2, 3 e 4.","en":"Here's a garden spider, photographed near Livorno. Tap 1, 2, 3 and 4.","spots":[{"id":"addome","x":53,"y":36,"it":"l'addome, con la croce","en":"the abdomen, with the cross"},{"id":"zampa","x":76,"y":22,"it":"una zampa (ne ha otto)","en":"a leg (it has eight)"},{"id":"testa","x":45,"y":61,"it":"la testa","en":"the head"},{"id":"tela","x":18,"y":15,"it":"i fili della tela","en":"the threads of the web"}]},{"type":"thread","id":"aa4a1-thread","prompt":"Tre fili sottili. Arriva una mosca!","en":"Three thin threads. Here comes a fly!","q":{"it":"Quale filo prende la mosca?","en":"Which thread stops the fly?"},"hint":{"it":"Prova tutti e tre i fili.","en":"Try all three threads."},"threads":[{"id":"acciaio","it":"un filo d'acciaio","short":"acciaio","res":"snap","color":"#7d8790","say":{"it":"Il filo d'acciaio non si allunga: si rompe!","en":"The steel thread doesn't stretch: it snaps!"}},{"id":"gomma","it":"un filo di gomma","short":"gomma","res":"bounce","color":"#a3402c","say":{"it":"La gomma si allunga e lancia via la mosca!","en":"The rubber stretches and flings the fly away!"}},{"id":"seta","it":"un filo di seta di ragno","short":"seta","res":"hold","color":"#d9b54a","say":{"it":"La seta si allunga e tiene la mosca!","en":"The silk stretches and holds the fly!"}}],"done":{"it":"Forte come l'acciaio, elastica come la gomma, ma senza rimbalzo: ecco la seta.","en":"Strong like steel, stretchy like rubber, but without the bounce: that's silk."}},{"type":"p","sentences":[{"id":"a7","it":"La seta si allunga e non si rompe: per questo la mosca resta nella tela.","en":"Silk stretches and doesn't break: that's why the fly stays in the web."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la tela",
     "title":"Istruzioni per una tela",
     "titleEn":"Instructions for a Web",
     "blocks":[{"type":"image","imageId":"aa-ragnatela","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Guarda: il ragno sta costruendo la tela!","en":"Look: the spider is building its web!","gap":{"id":"gp-architetti-ragni-A1","answer":"sta","options":["sta","è","ha"]}},{"id":"b2","it":"Prima lancia un filo nel vento.","en":"First it sends a thread out into the wind."},{"id":"b3","it":"Il filo si attacca a un ramo: ecco il ponte.","en":"The thread sticks to a branch: there's the bridge."},{"id":"b4","it":"Poi fa i raggi, come in una ruota, e alla fine la spirale appiccicosa.","en":"Then it makes the radii, like in a wheel, and finally the sticky spiral."}]},{"type":"orbweb","id":"aa4a1-orb","prompt":"Aiuta il ragno: che cosa fa adesso?","en":"Help the spider: what does it do now?","steps":[{"it":"Il ragno lancia un filo nel vento.","say":{"it":"Il filo si attacca a un ramo: ecco il ponte.","en":"The thread sticks to a branch: there's the bridge."}},{"it":"Il ragno fa una cornice.","say":{"it":"Ecco la cornice, con una Y al centro.","en":"There's the frame, with a Y in the middle."}},{"it":"Il ragno fa i raggi.","say":{"it":"I raggi sono come in una ruota.","en":"The radii are like in a wheel."}},{"it":"Il ragno fa una spirale larga.","say":{"it":"Una spirale larga, per camminare.","en":"A wide spiral, for walking on."}},{"it":"Il ragno fa la spirale appiccicosa.","say":{"it":"Questa spirale è la trappola!","en":"This spiral is the trap!"}},{"it":"Il ragno aspetta al centro.","say":{"it":"Pronto!","en":"Ready!"}}],"order":{"it":"Non ancora! Prima c'è un altro passo.","en":"Not yet! There's another step first."},"catch":{"q":{"it":"Una mosca è rimasta attaccata! Dove cammina il ragno per arrivare?","en":"A fly is stuck! Where does the spider walk to reach it?"},"opts":[{"id":"raggi","it":"sui raggi"},{"id":"spirale","it":"sulla spirale appiccicosa"}],"ans":"raggi","wrong":{"it":"Attento: la spirale è appiccicosa anche per lui!","en":"Careful: the spiral is sticky for him too!"},"say":{"it":"Sui raggi, che non sono appiccicosi.","en":"On the radii, which aren't sticky."}},"done":{"it":"Una tela intera in circa un'ora, quasi ogni giorno.","en":"A whole web in about an hour, almost every day."}},{"type":"p","sentences":[{"id":"b5","it":"La tela è pronta in circa un'ora.","en":"The web is ready in about an hour."},{"id":"b6","it":"Adesso il ragno sta aspettando al centro.","en":"Now the spider is waiting in the middle."},{"id":"b7","it":"Una mosca arriva e resta attaccata alla spirale.","en":"A fly arrives and gets stuck to the spiral."},{"id":"b8","it":"Il ragno sente il filo che vibra e corre dalla mosca.","en":"The spider feels the thread vibrating and runs to the fly."},{"id":"b9","it":"Cammina sui raggi, perché i raggi non sono appiccicosi.","en":"It walks on the radii, because the radii aren't sticky."},{"id":"b10","it":"Ogni mattina tanti ragni mangiano la tela vecchia e ne fanno una nuova.","en":"Every morning lots of spiders eat the old web and make a new one."}]},{"type":"useful","id":"aa4a1-u-ragno","it":"Non cavare un ragno dal buco.","en":"To get nowhere.","when":"After an hour trying to assemble flat-pack furniture.","note":"Literally «not to get a spider out of its hole». Usually: non ho cavato un ragno dal buco."},{"type":"fox","line":{"expression":"wink","text":"Building a new house every morning and eating the old one. Efficient, if a bit strange."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i record",
     "title":"Il ragno di Darwin",
     "titleEn":"Darwin's Spider",
     "blocks":[{"type":"image","imageId":"aa-darwini","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"In Madagascar vive il ragno della corteccia di Darwin.","en":"In Madagascar lives Darwin's bark spider."},{"id":"c2","it":"Un giovane biologo lo scopre nel 2001, e il suo nome è per il grande naturalista Charles Darwin.","en":"A young biologist discovers it in 2001, and its name honours the great naturalist Charles Darwin."},{"id":"c3","it":"La sua tela è enorme e sta sopra i fiumi.","en":"Its web is enormous and hangs over rivers."},{"id":"c4","it":"Il filo che tiene la tela è lungo fino a venticinque metri!","en":"The thread holding the web is up to twenty-five metres long!"},{"id":"c5","it":"La sua seta è la più forte che conosciamo.","en":"Its silk is the strongest we know."},{"id":"c6","it":"Il ragno sta al centro, sopra l'acqua, e aspetta gli insetti del fiume.","en":"The spider sits in the middle, over the water, and waits for the river's insects."}]},{"type":"fox","line":{"expression":"pleased","text":"There's my answer: twenty-five metres of thread across a river. I can't get a washing line across a balcony."}},{"type":"p","sentences":[{"id":"c7","it":"Anche Darwin, sulla nave Beagle, vede tanti ragni piccoli.","en":"Darwin too, on the ship Beagle, sees lots of little spiders."},{"id":"c8","it":"Viaggiano nel vento, appesi a un filo, lontano dalla terra.","en":"They travel on the wind, hanging from a thread, far from land."}]},{"type":"readmore","id":"aa4a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il mantello d'oro","en":"The golden cape"},"sentences":[{"id":"aa4a1-more-1","it":"In Madagascar vive un ragno con la seta color oro.","en":"In Madagascar lives a spider with gold-coloured silk."},{"id":"aa4a1-more-2","it":"Due amici, un inglese e un americano, raccolgono la seta di questo ragno.","en":"Two friends, an Englishman and an American, collect this spider's silk."},{"id":"aa4a1-more-3","it":"Ogni giorno prendono la seta e poi liberano i ragni.","en":"Every day they take the silk and then free the spiders."},{"id":"aa4a1-more-4","it":"Ci vogliono più di un milione di ragni!","en":"It takes more than a million spiders!"},{"id":"aa4a1-more-5","it":"Alla fine fanno un mantello d'oro.","en":"In the end they make a golden cape."},{"id":"aa4a1-more-6","it":"Nel 2012 il mantello è in un museo di Londra.","en":"In 2012 the cape is in a museum in London."}]}]
    }
   ],
   "annotations":{
    "cammina":{
     "lemma":"camminare",
     "en":"walks; also: walk! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"looks (at); also: look! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "aspetta":{
     "lemma":"aspettare",
     "en":"waits; also: wait! (command)",
     "pos":"verb",
     "infl":"presente / imperativo"
    },
    "lancia":{
     "lemma":"lanciare",
     "en":"throws, sends out",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"di solito",
     "en":"usually"
    },
    {
     "it":"alla fine",
     "en":"finally"
    },
    {
     "it":"non cavare un ragno dal buco",
     "en":"to get nowhere"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g46",
    "title":"Sta costruendo: stare + gerundio",
    "titleEn":"It's building: stare + gerund",
    "slides":[
     {"tab":"1","title":"Happening right now","sub":"stare + -ando (-are verbs) or -endo (-ere, -ire verbs)","columns":[{"head":"stare","accent":true,"rows":[{"left":"io","it":"{sto}"},{"left":"tu","it":"{stai}"},{"left":"lui / lei","it":"{sta}"},{"left":"loro","it":"{stanno}"}]},{"head":"gerundio","rows":[{"left":"aspettare","it":"aspett{ando}"},{"left":"costruire","it":"costru{endo}"},{"left":"fare","it":"fac{endo}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"aa4a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g46"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"aa4a1-pic",
     "kind":"pickimg",
     "tags":["vocab:ragno","vocab:mosca"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il ragno","en":"the spider","options":[{"pic":"🕷️","ok":true,"label":"spider"},{"pic":"🐞","label":"ladybird"},{"pic":"🐝","label":"bee"},{"pic":"🦋","label":"butterfly"}]},{"it":"la mosca","en":"the fly","options":[{"pic":"🪰","ok":true,"label":"fly"},{"pic":"🐜","label":"ant"},{"pic":"🦗","label":"cricket"},{"pic":"🐌","label":"snail"}]},{"it":"la ragnatela","en":"the cobweb","options":[{"pic":"🕸️","ok":true,"label":"web"},{"pic":"🧶","label":"yarn"},{"pic":"🎣","label":"fishing rod"},{"pic":"🪢","label":"knot"}]},{"it":"il vento","en":"the wind","options":[{"pic":"🌬️","ok":true,"label":"wind"},{"pic":"🌧️","label":"rain"},{"pic":"❄️","label":"snow"},{"pic":"🌈","label":"rainbow"}]}]
    },
    {
     "id":"aa4a1-lines",
     "kind":"lines",
     "tags":["vocab:seta","vocab:filo"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il filo","en":"thread"},{"it":"la seta","en":"silk"},{"it":"la zampa","en":"leg (of an animal)"},{"it":"l'occhio","en":"eye"},{"it":"il ramo","en":"branch"}]
    },
    {
     "id":"aa4a1-chat",
     "kind":"chat",
     "tags":["grammar:g46","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"aa4a1-chat","turns":[{"fox":{"it":"Guarda! Che cosa sta facendo il ragno?","en":"Look! What's the spider doing?"},"pick":{"before":"Sta ","after":" la tela.","words":[{"it":"costruendo"},{"it":"costruisce","reply":{"it":"Dopo sta ci vuole il gerundio: costruendo.","en":"After sta you need the gerund: costruendo."}},{"it":"costruire","reply":{"it":"Dopo sta: costruendo, non costruire.","en":"After sta: costruendo, not costruire."}}],"en":"It's building its web."}},{"fox":{"it":"E adesso?","en":"And now?"},"pick":{"before":"Sta ","after":" al centro.","words":[{"it":"aspettando"},{"it":"aspetta","reply":{"it":"Ci vuole il gerundio: aspettando.","en":"You need the gerund: aspettando."}},{"it":"aspettare","reply":{"it":"Sta aspettando, con -ando.","en":"Sta aspettando, with -ando."}}],"en":"It's waiting in the middle."}},{"fox":{"it":"E tu, che cosa stai facendo?","en":"And you, what are you doing?"},"pick":{"before":"Sto ","after":" l'italiano!","words":[{"it":"studiando"},{"it":"studio","reply":{"it":"Dopo sto: studiando.","en":"After sto: studiando."}},{"it":"studiare","reply":{"it":"Sto studiando, con -ando.","en":"Sto studiando, with -ando."}}],"en":"I'm studying Italian!"}}],"end":{"it":"Bravo! E il ragno sta ancora aspettando.","en":"Well done! And the spider is still waiting."}}
    },
    {
     "id":"aa4a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"aa4a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il ragno ha sei zampe.","en":"The spider has six legs.","answer":false,"why":{"it":"No: ha otto zampe.","en":"No: it has eight legs."}},{"it":"Il filo di seta è elastico.","en":"The silk thread is stretchy.","answer":true,"why":{"it":"Sì: si allunga e non si rompe.","en":"Yes: it stretches and doesn't break."}},{"it":"Il ragno cammina sui raggi.","en":"The spider walks on the radii.","answer":true,"why":{"it":"Sì: i raggi non sono appiccicosi.","en":"Yes: the radii aren't sticky."}},{"it":"Il ragno di Darwin vive in Italia.","en":"Darwin's bark spider lives in Italy.","answer":false,"why":{"it":"No: vive in Madagascar.","en":"No: it lives in Madagascar."}}]}
    },
    {
     "id":"aa4a1-hear",
     "kind":"hearnum",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":8,"pre":"🕷️"},{"n":25,"pre":"📏"},{"n":1973,"pre":"🚀"}]
    },
    {
     "id":"aa4a1-build",
     "kind":"build",
     "tags":["grammar:g46"],
     "hint":"Il ragno…",
     "explain":"",
     "en":"The spider is building the web.",
     "tiles":["Il","ragno","sta","costruendo","la","tela"],
     "extra":["costruisce"]
    },
    {
     "id":"aa4a1-translate",
     "kind":"vocab",
     "tags":["vocab:ragno","vocab:filo"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🕷️","en":"the spider","answer":"il ragno","alt":["ragno"]},{"pic":"🪰","en":"the fly","answer":"la mosca","alt":["mosca"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa stanno facendo tutti, adesso?",
    "en":"What is everyone doing right now?",
    "hints":["Use stare + gerund: sto leggendo, mia sorella sta dormendo.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Le persone","it":"io","en":"I"},
     {"group":"Le persone","it":"il mio gatto","en":"my cat"},
     {"group":"Le persone","it":"mia sorella","en":"my sister"},
     {"group":"Il gerundio","it":"leggendo","en":"reading"},
     {"group":"Il gerundio","it":"dormendo","en":"sleeping"},
     {"group":"Il gerundio","it":"mangiando","en":"eating"}
    ],
    "frames":[
     {"it":"Io sto ___.","en":"I'm …","options":[["studiando l'italiano","bevendo un caffè","ascoltando la musica"]]},
     {"it":"Il mio gatto sta ___.","en":"My cat is …","options":[["dormendo","mangiando","guardando fuori"]]},
     {"it":"Fuori sta ___.","en":"Outside it's …","options":[["piovendo","nevicando","facendo buio"]]}
    ],
    "starter":"Io sto…",
    "minWords":12,
    "lessonWords":["sto","sta","stanno","studiando","aspettando","costruendo"],
    "example":"Io sto studiando l'italiano. Il mio gatto sta dormendo sul divano. Fuori sta piovendo, e in giardino un ragno sta costruendo la tela.",
    "speaking":{
     "it":"Racconta che cosa sta succedendo, a voce.",
     "en":"Say what's happening, out loud."
    },
    "blocks":[
     {"type":"words","id":"aa4a1-words"},
     {"type":"exercise","ex":{"id":"aa4a1-y-build","kind":"build","tags":["grammar:g46"],"hint":"Il ragno…","explain":"","en":"The spider is waiting.","tiles":["Il","ragno","sta","aspettando"],"extra":["aspetta"]}}
    ]
   },
   "funFact":{
    "title":"Ragni nello spazio",
    "titleEn":"Spiders in space",
    "fact":"Nel 1973 due ragni, Arabella e Anita, vanno nello spazio. Dopo qualche giorno fanno tele quasi normali!",
    "factEn":"In 1973 two spiders, Arabella and Anita, go into space. After a few days they make almost normal webs!",
    "sourceIds":["skylab"],
    "tags":["architetti-animali"],
    "imageId":"aa-ragnatela"
   },
   "atlas":{
    "topic":"Natura: gli architetti",
    "place":"Madagascar e i nostri giardini"
   },
   "images":[
    {
     "id":"aa-ragnatela",
     "src":"images/aa-ragnatela-4d61b8.avif",
     "title":"2016 Pajęczyna 2.jpg",
     "creator":"Jacek Halicki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:2016_Paj%C4%99czyna_2.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A round spider web covered in dew among green grass",
     "caption":"An orb web in the morning dew.",
     "ratio":1.4028
    },
    {
     "id":"aa-ragno",
     "src":"images/aa-ragno-8b551d.avif",
     "title":"Araneus diadematus, Livorno 1.JPG",
     "creator":"Lucarelli",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Araneus_diadematus,_Livorno_1.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A garden spider with a white cross pattern on its back, sitting in its web",
     "caption":"A garden spider near Livorno, Tuscany.",
     "ratio":0.8893
    },
    {
     "id":"aa-darwini",
     "src":"images/aa-darwini-6b5dbc.avif",
     "title":"Caerostris darwini web span.png",
     "creator":"Agnarsson, I.; Kuntner, M.; Blackledge, T. A.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Caerostris_darwini_web_span.png",
     "license":"CC BY 2.5",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.5",
     "modified":false,
     "alt":"Long silk threads stretched across a river between the trees on both banks",
     "caption":"Webs of Darwin's bark spider over a river in Madagascar.",
     "ratio":1.6617
    }
   ],
   "sources":[
    {
     "id":"agnarsson-2010",
     "label":"Agnarsson, Kuntner & Blackledge, PLoS ONE 5 (2010)",
     "url":"https://doi.org/10.1371/journal.pone.0011234",
     "note":"Darwin's bark spider, Madagascar: orb webs up to 2.8 m² over rivers, bridge lines up to 25 m; toughest silk known, over 10 times tougher than Kevlar."
    },
    {
     "id":"orb-build",
     "label":"British Arachnological Society, «Orb web construction»",
     "url":"https://britishspiders.org.uk/orb-webs",
     "note":"Bridge line first, then frame and radii, a temporary spiral, then the sticky capture spiral; garden spiders replace their web most mornings."
    },
    {
     "id":"orb-recycle",
     "label":"BBC Wildlife, «Why do spiders eat their own webs?»",
     "url":"https://www.discoverwildlife.com/wildlife/insects-invertebrates/why-do-spiders-eat-their-own-webs",
     "note":"Many orb weavers eat the old web to recycle the silk proteins before building a new one; about an hour to build."
    },
    {
     "id":"silk-steel",
     "label":"A-Z Animals, «How orb weaver spiders spin intricate webs»",
     "url":"https://a-z-animals.com/articles/how-orb-weaver-spiders-spin-intricate-webs-every-day/",
     "note":"Weight for weight, spider silk has a higher tensile strength than steel and stretches like rubber."
    },
    {
     "id":"darwin-1845",
     "label":"Charles Darwin, Journal of Researches, 2nd ed. (1845), ch. VIII",
     "url":"https://darwin-online.org.uk/",
     "note":"Gossamer spiders landed on the Beagle's rigging off the mouth of the Plata, once when the ship was sixty miles from land."
    },
    {
     "id":"golden-cape",
     "label":"Victoria and Albert Museum, «Golden spider silk»",
     "url":"https://www.vam.ac.uk/articles/golden-spider-silk",
     "note":"Silk from more than a million female golden orb-weavers collected in Madagascar's highlands; shown at the V&A in 2012."
    },
    {
     "id":"skylab",
     "label":"NASA, «View of Arabella, one of two Skylab spiders and her web»",
     "url":"https://www.nasa.gov/image-detail/amf-sl3-108-1307/",
     "note":"Arabella and Anita, cross spiders on Skylab 3 (1973); after a poor start, near-normal webs in weightlessness."
    }
   ],
   "next":{
    "href":"/courses/architetti-animali",
    "label":"Back to the animal architects course"
   }
  }
 }
});
