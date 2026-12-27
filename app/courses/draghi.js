/* The lessons of the old course "Dragons". Loaded when one of them is opened. */
LLAPP.course("draghi",{
 "perche":{
  "journey":{
   "id":"draghi/perche@A2",
   "lessonKey":"draghi/perche",
   "level":"A2",
   "minutes":15,
   "title":"Perché i draghi sono in tante culture?",
   "titleEn":"Why Are Dragons in So Many Cultures?",
   "labels":{
    "hook":"Europa, Cina, Messico",
    "practice1":"Più … di, il più …",
    "practice2":"Ripasso: i draghi del mondo"
   },
   "hook":{
    "question":"Europa, Cina, Messico: dove si raccontano storie di draghi?",
    "en":"Europe, China, Mexico: where are stories about dragons told?",
    "imageId":"dragon-ai",
    "prediction":{
     "options":[{"it":"Solo in Europa","en":"Only in Europe"},{"it":"In Europa e in Cina","en":"In Europe and China"},{"it":"In tutti e tre i posti","en":"In all three places"}],
     "answer":"In all three, even though those peoples had almost no contact with each other."
    },
    "warmup":[
     {"it":"il drago","en":"dragon"},
     {"it":"il serpente","en":"snake, serpent"},
     {"it":"il fuoco","en":"fire"},
     {"it":"la paura","en":"fear"},
     {"it":"più … di","en":"more … than"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Three continents, one monster. Coincidence? I've never trusted coincidences."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Remember: di joins the article. Più grande del serpente, più cattivo della tigre."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: invent a dragon and compare it with a real animal."
    },
    "end":{
     "expression":"wink",
     "text":"I always say the fox is the cleverest animal. Nobody has ever written a myth about it… yet."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · un mostro, tanti mondi",
     "title":"Lo stesso mostro",
     "titleEn":"The same monster",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"In Europa, in Cina e in Messico le persone raccontano storie di draghi.","en":"In Europe, in China and in Mexico people tell stories about dragons."},{"id":"a2","it":"Ma quando sono nate queste storie, quei popoli non avevano quasi contatti.","en":"But when these stories were born, those peoples had almost no contact."},{"id":"a3","it":"Allora perché tutti hanno immaginato un mostro così simile?","en":"So why did everyone imagine such a similar monster?"}]},{"type":"mapquiz","id":"d1-map","imageId":"world-map","prompt":"In uno di questi posti il drago ha le piume. Dove?","en":"In one of these places the dragon has feathers. Where?","spots":[{"id":"eu","label":"A","x":52.3,"y":16,"it":"Europa","en":"Europe"},{"id":"cn","label":"B","x":76.8,"y":25,"it":"Cina","en":"China"},{"id":"mx","label":"C","x":23.3,"y":34,"it":"Messico","en":"Mexico","correct":true}],"reveal":{"it":"In Messico! Quetzalcoatl era un dio: il suo nome significa «serpente piumato».","en":"In Mexico! Quetzalcoatl was a god: his name means «feathered serpent».","sourceId":"ifl-cultures"}},{"type":"image","imageId":"serpent-head","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Nel Messico antico la gente pregava Quetzalcoatl, il serpente con le piume.","en":"In ancient Mexico people prayed to Quetzalcoatl, the serpent with feathers."},{"id":"a5","it":"Secondo il mito, {ha aiutato} a creare gli esseri umani.","en":"According to the myth, he helped create human beings."},{"id":"a6","it":"Le sue teste di pietra guardano ancora i turisti a Teotihuacan.","en":"His stone heads still look down at the tourists in Teotihuacan."}]},{"type":"useful","id":"d1-useful-significa","lead":{"it":"Quetzalcoatl? Non è una parola facile!","en":"Quetzalcoatl? Not an easy word!"},"it":"Scusi, che cosa significa questa parola?","en":"Excuse me, what does this word mean?","when":"When you see a word you don't know: on a menu, a sign, in a museum."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Europa e Cina",
     "title":"Più cattivo, più fortunato",
     "titleEn":"Nastier, luckier",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il drago europeo è {più cattivo del} drago cinese.","en":"The European dragon is nastier than the Chinese dragon."},{"id":"b2","it":"Sputa fuoco, sembra una grande lucertola e porta solo guai.","en":"It breathes fire, looks like a big lizard and brings only trouble."},{"id":"b3","it":"Il drago cinese invece è un simbolo di forza e di fortuna.","en":"The Chinese dragon, on the other hand, is a symbol of strength and good luck.","gap":{"id":"gp-draghi-perche-A2","answer":"invece","options":["invece","perché","quindi"]}},{"id":"b4","it":"Per gli europei è {il nemico più terribile}; per i cinesi è un amico potente.","en":"For Europeans it's the most terrible enemy; for the Chinese it's a powerful friend."}]},{"type":"match","id":"d1-match","prompt":"Di chi è? Abbina ogni drago alla sua descrizione.","en":"Whose is it? Match each dragon to its description.","pairs":[{"a":"il drago europeo","b":"sputa fuoco e porta guai","bEn":"breathes fire and brings trouble"},{"a":"il drago cinese","b":"porta forza e fortuna","bEn":"brings strength and good luck"},{"a":"Quetzalcoatl","b":"ha le piume ed è un dio","bEn":"has feathers and is a god"}],"done":{"it":"Tre draghi, tre caratteri diversi.","en":"Three dragons, three different characters.","sourceId":"ifl-cultures"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · due teorie",
     "title":"Ossa e paura",
     "titleEn":"Bones and fear",
     "blocks":[{"type":"image","imageId":"komodo-mouth","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"La studiosa Adrienne Mayor ha un'idea: forse gli antichi {hanno trovato} fossili di animali estinti.","en":"The scholar Adrienne Mayor has an idea: perhaps ancient people found fossils of extinct animals."},{"id":"c2","it":"Non sapevano che cos'erano, e {hanno immaginato} dei mostri.","en":"They didn't know what they were, and they imagined monsters."},{"id":"c3","it":"L'antropologo David E. Jones pensa un'altra cosa: la paura dei predatori è dentro di noi.","en":"The anthropologist David E. Jones thinks something else: the fear of predators is inside us."},{"id":"c4","it":"Il drago mette insieme le parti {più pericolose} di quattro animali.","en":"The dragon puts together the most dangerous parts of four animals."}]},{"type":"reveal","id":"d1-reveal-jones","q":"Quali sono i quattro animali di Jones?","en":"Which are Jones's four animals?","options":[{"it":"Il coccodrillo, il serpente, il rapace e il grande felino","en":"The crocodile, the snake, the bird of prey and the big cat","correct":true},{"it":"Il cane, il gatto, il cavallo e la mucca","en":"The dog, the cat, the horse and the cow"},{"it":"Il pesce, la rana, la farfalla e il ragno","en":"The fish, the frog, the butterfly and the spider"}],"reveal":{"it":"Il coccodrillo, il serpente, l'uccello rapace e il grande felino: il drago li mette tutti insieme.","en":"The crocodile, the snake, the bird of prey and the big cat: put together, the dragon is all of them at once.","sourceId":"ifl-cultures"}},{"type":"match","id":"d1-words","title":{"it":"Le parole","en":"The words"},"prompt":"Ricordi le parole dell'inizio?","en":"Remember the words from the start? Match each one to its Italian.","pairs":[{"a":"dragon","b":"il drago"},{"a":"snake, serpent","b":"il serpente"},{"a":"fire","b":"il fuoco"},{"a":"fear","b":"la paura"},{"a":"more … than","b":"più … di"}],"done":{"it":"Bravo! Ora sono parole tue.","en":"Well done! Now they're your words."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "europa":{
     "lemma":"Europa",
     "en":"Europe",
     "pos":"proper noun"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun"
    },
    "messico":{
     "lemma":"Messico",
     "en":"Mexico",
     "pos":"proper noun"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "raccontano":{
     "lemma":"raccontare",
     "en":"tell",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"conjunction"
    },
    "sono nate":{
     "lemma":"nascere",
     "en":"were born",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person feminine plural"
    },
    "nate":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono nate»"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "quei":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "popoli":{
     "lemma":"popolo",
     "en":"peoples",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "quasi":{
     "lemma":"quasi",
     "en":"almost",
     "pos":"adverb"
    },
    "contatti":{
     "lemma":"contatto",
     "en":"contacts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "allora":{
     "lemma":"allora",
     "en":"so, then",
     "pos":"adverb"
    },
    "perché":{
     "lemma":"perché",
     "en":"why; because",
     "pos":"adverb / conjunction"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "hanno immaginato":{
     "lemma":"immaginare",
     "en":"imagined",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "immaginato":{
     "lemma":"immaginare",
     "en":"imagined",
     "pos":"verb",
     "infl":"past participle"
    },
    "così":{
     "lemma":"così",
     "en":"so, such",
     "pos":"adverb"
    },
    "simile":{
     "lemma":"simile",
     "en":"similar",
     "pos":"adjective",
     "infl":"singular"
    },
    "uno":{
     "lemma":"uno",
     "en":"one",
     "pos":"number"
    },
    "posti":{
     "lemma":"posto",
     "en":"places",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piume":{
     "lemma":"piuma",
     "en":"feathers",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "dio":{
     "lemma":"dio",
     "en":"god",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: gli dei"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "significa":{
     "lemma":"significare",
     "en":"means",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "serpente":{
     "lemma":"serpente",
     "en":"serpent, snake",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piumato":{
     "lemma":"piumato",
     "en":"feathered",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular"
    },
    "pregava":{
     "lemma":"pregare",
     "en":"prayed to",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"according to",
     "pos":"preposition"
    },
    "mito":{
     "lemma":"mito",
     "en":"myth",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ha aiutato":{
     "lemma":"aiutare",
     "en":"helped",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "aiutato":{
     "lemma":"aiutare",
     "en":"helped",
     "pos":"verb",
     "infl":"past participle"
    },
    "creare":{
     "lemma":"creare",
     "en":"create",
     "pos":"verb",
     "infl":"infinitive"
    },
    "esseri":{
     "lemma":"essere",
     "en":"beings",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«gli esseri umani» = human beings"
    },
    "umani":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sue":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine plural"
    },
    "teste":{
     "lemma":"testa",
     "en":"heads",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pietra":{
     "lemma":"pietra",
     "en":"stone",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "guardano":{
     "lemma":"guardare",
     "en":"look at",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "turisti":{
     "lemma":"turista",
     "en":"tourists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "quetzalcoatl":{
     "lemma":"Quetzalcoatl",
     "en":"Quetzalcoatl",
     "pos":"proper noun",
     "role":"a god of ancient Mexico: «feathered serpent»"
    },
    "cos'":{
     "lemma":"cosa",
     "en":"what",
     "pos":"pronoun",
     "role":"«che cos'erano» = what they were"
    },
    "teotihuacan":{
     "lemma":"Teotihuacan",
     "en":"Teotihuacan",
     "pos":"proper noun",
     "role":"an ancient city in Mexico"
    },
    "europeo":{
     "lemma":"europeo",
     "en":"European",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "più":{
     "lemma":"più",
     "en":"more, most",
     "pos":"adverb",
     "role":"«più … di» = more … than"
    },
    "cattivo":{
     "lemma":"cattivo",
     "en":"nasty, bad",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"than the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "cinese":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"singular"
    },
    "sputa":{
     "lemma":"sputare",
     "en":"spits",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«sputa fuoco» = breathes fire"
    },
    "sembra":{
     "lemma":"sembrare",
     "en":"looks like, seems",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "grande":{
     "lemma":"grande",
     "en":"big, great",
     "pos":"adjective",
     "infl":"singular"
    },
    "lucertola":{
     "lemma":"lucertola",
     "en":"lizard",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "porta":{
     "lemma":"portare",
     "en":"brings",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "guai":{
     "lemma":"guaio",
     "en":"trouble",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "invece":{
     "lemma":"invece",
     "en":"on the other hand, instead",
     "pos":"adverb"
    },
    "simbolo":{
     "lemma":"simbolo",
     "en":"symbol",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "forza":{
     "lemma":"forza",
     "en":"strength",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fortuna":{
     "lemma":"fortuna",
     "en":"luck",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "europei":{
     "lemma":"europeo",
     "en":"Europeans",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinesi":{
     "lemma":"cinese",
     "en":"Chinese (people)",
     "pos":"noun",
     "infl":"plural"
    },
    "nemico":{
     "lemma":"nemico",
     "en":"enemy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "amico":{
     "lemma":"amico",
     "en":"friend",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "potente":{
     "lemma":"potente",
     "en":"powerful",
     "pos":"adjective",
     "infl":"singular"
    },
    "studiosa":{
     "lemma":"studioso",
     "en":"scholar",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "adrienne":{
     "lemma":"Adrienne",
     "en":"Adrienne",
     "pos":"proper noun"
    },
    "mayor":{
     "lemma":"Mayor",
     "en":"Mayor",
     "pos":"proper noun"
    },
    "idea":{
     "lemma":"idea",
     "en":"idea",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "antichi":{
     "lemma":"antico",
     "en":"ancient people",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "hanno trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "fossili":{
     "lemma":"fossile",
     "en":"fossils",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "estinti":{
     "lemma":"estinto",
     "en":"extinct",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sapevano":{
     "lemma":"sapere",
     "en":"knew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "cos'erano":{
     "lemma":"che cosa erano",
     "en":"what they were",
     "pos":"phrase",
     "role":"«che cos'erano» = what they were"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "mostri":{
     "lemma":"mostro",
     "en":"monsters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "antropologo":{
     "lemma":"antropologo",
     "en":"anthropologist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "david":{
     "lemma":"David",
     "en":"David",
     "pos":"proper noun"
    },
    "jones":{
     "lemma":"Jones",
     "en":"Jones",
     "pos":"proper noun"
    },
    "pensa":{
     "lemma":"pensare",
     "en":"thinks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "altra":{
     "lemma":"altro",
     "en":"other, another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "paura":{
     "lemma":"paura",
     "en":"fear",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "predatori":{
     "lemma":"predatore",
     "en":"predators",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "noi":{
     "lemma":"noi",
     "en":"us",
     "pos":"pronoun"
    },
    "mette insieme":{
     "lemma":"mettere insieme",
     "en":"puts together",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mette":{
     "lemma":"mettere",
     "en":"puts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "insieme":{
     "lemma":"insieme",
     "en":"together",
     "pos":"adverb"
    },
    "parti":{
     "lemma":"parte",
     "en":"parts",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pericolose":{
     "lemma":"pericoloso",
     "en":"dangerous",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "quattro":{
     "lemma":"quattro",
     "en":"four",
     "pos":"number"
    },
    "quali":{
     "lemma":"quale",
     "en":"which",
     "pos":"pronoun",
     "infl":"plural"
    },
    "coccodrillo":{
     "lemma":"coccodrillo",
     "en":"crocodile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "rapace":{
     "lemma":"rapace",
     "en":"bird of prey",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "felino":{
     "lemma":"felino",
     "en":"feline, big cat",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "uccello":{
     "lemma":"uccello",
     "en":"bird",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "li":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural"
    }
   },
   "phrases":[
    {
     "it":"raccontare storie",
     "en":"to tell stories"
    },
    {
     "it":"quasi niente",
     "en":"almost nothing"
    },
    {
     "it":"così simile",
     "en":"so similar"
    },
    {
     "it":"secondo il mito",
     "en":"according to the myth"
    },
    {
     "it":"sputare fuoco",
     "en":"to breathe fire"
    },
    {
     "it":"portare fortuna",
     "en":"to bring good luck"
    },
    {
     "it":"mettere insieme",
     "en":"to put together"
    },
    {
     "it":"avere paura di",
     "en":"to be afraid of"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Più cattivo del drago cinese: comparativi e superlativi",
    "titleEn":"Nastier than the Chinese dragon: comparatives and superlatives",
    "slides":[
     {"tab":"Più … di","title":"Comparing two things: più … di, meno … di","sub":"Più (more) or meno (less) before the adjective, then di (+ article) before the second thing: più cattivo del drago cinese.","columns":[{"head":"più … di","rows":[{"it":"{più} grande {del} serpente"},{"it":"{più} cattivo {del} drago cinese"}]},{"head":"meno … di","accent":true,"rows":[{"it":"{meno} pericoloso {di} un leone"},{"it":"{meno} famoso {di} Smaug"}]}],"examples":[{"it":"Il drago europeo è {più cattivo del} drago cinese.","en":"The European dragon is nastier than the Chinese dragon."},{"it":"Il gatto è {meno pericoloso della} tigre.","en":"The cat is less dangerous than the tiger."}],"fox":"Di + the article joins up: del, dello, della, dei… Just like «il drago del Messico»."},
     {"tab":"Il più …","title":"The most: il più …","sub":"Article + noun + più + adjective: il nemico più terribile, le parti più pericolose. Among a group: di (il più grande del mondo).","examples":[{"it":"È {il nemico più terribile}.","en":"It's the most terrible enemy."},{"it":"Le parti {più pericolose} di quattro animali.","en":"The most dangerous parts of four animals."},{"it":"Il drago è il mostro {più famoso del} mondo.","en":"The dragon is the most famous monster in the world."}],"fox":"Four irregular ones you'll hear a lot: migliore (better), peggiore (worse), maggiore, minore."}
    ],
    "more":["«Buono» → «migliore»: questa pizza è migliore di quella. «Bene» → «meglio»: sto meglio!"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g07","title":"Del drago, nel Messico, dei predatori: preposizioni articolate","titleEn":"Of the dragon, in Mexico, of predators: articulated prepositions","slides":[{"tab":"Di + il = del","title":"Preposition + article = one word","sub":"di + il = del, di + i = dei, in + il = nel, a + la = alla, su + le = sulle.","examples":[{"it":"{Nel} Messico antico la gente pregava Quetzalcoatl.","en":"In ancient Mexico people prayed to Quetzalcoatl."},{"it":"La paura {dei} predatori è dentro di noi.","en":"The fear of predators is inside us."},{"it":"Più cattivo {del} drago cinese.","en":"Nastier than the Chinese dragon."}]}],"more":["Con and per usually stay separate: con il, per la."]},
     "exercises":[{"id":"d1-pk7-dei","kind":"vocab","mode":"gap","sentence":"La paura ___ predatori. (di + i)","en":"The fear of predators.","answer":"dei","tags":["grammar:g07"],"hint":"Di + i.","explain":"Dei."},{"id":"d1-pk7-nel","kind":"vocab","mode":"gap","sentence":"___ Messico antico c'era Quetzalcoatl. (in + il)","en":"In ancient Mexico there was Quetzalcoatl.","answer":"Nel","alt":["nel"],"tags":["grammar:g07"],"hint":"In + il.","explain":"Nel."},{"id":"d1-pk7-alla","kind":"build","en":"I'm going to the station.","tiles":["Vado","alla","stazione"],"extra":["al","nella"],"tags":["grammar:g07","phrase:directions"],"hint":"La stazione.","explain":"A + la = alla stazione."}]
    },
    {
     "grammar":{"stepId":"g11","title":"Hanno trovato, hanno immaginato: passato prossimo con avere","titleEn":"They found, they imagined: passato prossimo with avere","slides":[{"tab":"Avere + -ato","title":"What happened: avere + past participle","sub":"-are → -ato, -ere → -uto, -ire → -ito. With avere the participle doesn't change: ha aiutato, hanno trovato.","examples":[{"it":"Quetzalcoatl {ha aiutato} a creare gli esseri umani.","en":"Quetzalcoatl helped create human beings."},{"it":"Gli antichi {hanno trovato} fossili.","en":"Ancient people found fossils."},{"it":"Tutti {hanno immaginato} un mostro.","en":"Everyone imagined a monster."}]}],"more":["Some participles are irregular: fatto, visto, scritto, letto, detto."]},
     "exercises":[{"id":"d1-pk11-trovato","kind":"vocab","mode":"gap","sentence":"Gli antichi hanno ___ dei fossili. (trovare)","en":"Ancient people found some fossils.","answer":"trovato","tags":["grammar:g11"],"hint":"-are → -ato.","explain":"Trovato."},{"id":"d1-pk11-ha","kind":"vocab","mode":"gap","sentence":"Quetzalcoatl ___ aiutato a creare gli esseri umani.","en":"Quetzalcoatl helped create human beings.","answer":"ha","tags":["grammar:g11"],"hint":"Avere, lui.","explain":"Ha aiutato."},{"id":"d1-pk11-visto","kind":"sounds","a":"Ieri ho visto un film.","b":"Ieri ho veduto un film io.","correct":0,"en":"Yesterday I saw a film.","tags":["grammar:g11"],"hint":"Vedere → visto.","why":"Ho visto.","explain":"Visto."}]
    }
   ],
   "practice1":[
    {
     "id":"d1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d1-gap-del",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il drago è più grande ___ serpente.",
     "en":"The dragon is bigger than the snake.",
     "answer":"del",
     "tags":["grammar:g19"],
     "hint":"Di + il.",
     "explain":"Più grande del serpente."
    },
    {
     "id":"d1-build-piu",
     "kind":"build",
     "en":"It's the most terrible enemy.",
     "tiles":["È","il","nemico","più","terribile"],
     "extra":["del","meno"],
     "tags":["grammar:g19"],
     "hint":"Article + noun + più + adjective.",
     "explain":"Il nemico più terribile."
    },
    {
     "id":"d1-gap-significa",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, che cosa ___ questa parola?",
     "en":"Excuse me, what does this word mean?",
     "answer":"significa",
     "tags":["phrase:meaning"],
     "hint":"To mean: significare.",
     "explain":"Che cosa significa?"
    }
   ],
   "practice2":[
    {
     "id":"d1-listen-cattivo",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b1",
     "gapped":"Il drago europeo è più ___ del drago cinese.",
     "answer":"cattivo",
     "tags":["grammar:g19","story:part2"],
     "hint":"Nasty.",
     "explain":"Cattivo."
    },
    {
     "id":"d1-recall-fortuna",
     "kind":"vocab",
     "mode":"recall",
     "en":"luck",
     "answer":"fortuna",
     "alt":["la fortuna"],
     "tags":["vocab:fortuna"],
     "hint":"Buona ___!",
     "explain":"«Buona fortuna!» = good luck!"
    },
    {
     "id":"d1-recall-amico",
     "kind":"vocab",
     "mode":"recall",
     "en":"friend",
     "answer":"amico",
     "alt":["l'amico","amica"],
     "tags":["vocab:amico"],
     "hint":"Un ___ potente.",
     "explain":"L'amico, l'amica."
    }
   ],
   "makeItYours":{
    "creator":"dragon",
    "prompt":"Inventa un drago e confrontalo con gli animali veri.",
    "en":"Invent a dragon and compare it with real animals.",
    "hints":["Use più … di and meno … di, and crown it with il più …","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Animali","it":"il coccodrillo","en":"the crocodile"},
     {"group":"Animali","it":"il serpente","en":"the snake"},
     {"group":"Animali","it":"l'aquila","en":"the eagle"},
     {"group":"Animali","it":"la tigre","en":"the tiger"},
     {"group":"Com'è","it":"più veloce di","en":"faster than"},
     {"group":"Com'è","it":"più forte di","en":"stronger than"},
     {"group":"Com'è","it":"meno pericoloso di","en":"less dangerous than"},
     {"group":"Che cosa fa","it":"sputa fuoco","en":"breathes fire"},
     {"group":"Che cosa fa","it":"porta fortuna","en":"brings good luck"}
    ],
    "starter":"Il mio drago si chiama…",
    "minWords":25,
    "lessonWords":["più","meno","del","della","drago","serpente","fuoco","fortuna","pericoloso"],
    "example":"Il mio drago si chiama Brina. È più grande di un coccodrillo e più veloce di un'aquila, ma è meno cattivo di una tigre. Non sputa fuoco: sputa neve! Per la mia città è l'animale più importante, perché porta fortuna.",
    "speaking":{
     "prompt":"Presenta il tuo drago a voce, come in un documentario.",
     "en":"Present your dragon out loud, like in a documentary."
    },
    "blocks":[
     {"type":"words","id":"draghi/perche@A2-words"}
    ]
   },
   "funFact":{
    "title":"Un istinto per i draghi",
    "titleEn":"An instinct for dragons",
    "fact":"Il libro di David E. Jones si chiama «An Instinct for Dragons», un istinto per i draghi. Per lui la nostra mente ha imparato a riconoscere i predatori più pericolosi, e il drago li mette tutti insieme: coccodrillo, serpente, rapace e grande felino.",
    "factEn":"David E. Jones's book is called «An Instinct for Dragons». For him our minds evolved to recognise the most dangerous predators, and the dragon puts them all together: crocodile, snake, bird of prey and big cat.",
    "imageId":"serpent-temple",
    "sourceIds":["ifl-cultures"],
    "kind":"specimen",
    "tags":["dragons","animals"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Europa, Cina, Messico",
    "era":"Dai miti a oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"draghi/perche@A1",
   "lessonKey":"draghi/perche",
   "level":"A1",
   "minutes":10,
   "title":"Perché i draghi sono in tante culture?",
   "titleEn":"Why Are Dragons in So Many Cultures?",
   "labels":{
    "hook":"Europa, Cina, Messico",
    "practice1":"C'è, ci sono",
    "practice2":"Ripasso: i draghi del mondo"
   },
   "hook":{
    "question":"Dove ci sono draghi?",
    "en":"Where are there dragons?",
    "imageId":"dragon-ai",
    "prediction":{
     "options":[{"it":"Solo in Europa","en":"Only in Europe"},{"it":"In Europa e in Cina","en":"In Europe and China"},{"it":"In tutti e tre i posti","en":"In all three places"}],
     "answer":"In all three, even though those peoples had almost no contact with each other."
    },
    "warmup":[
     {"it":"il drago","en":"dragon"},
     {"it":"il serpente","en":"snake, serpent"},
     {"it":"il fuoco","en":"fire"},
     {"it":"cattivo","en":"bad, nasty"},
     {"it":"le ossa","en":"bones"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Count first: one thing → c'è, two or more → ci sono."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: create your own dragon and give it a name!"
    },
    "end":{
     "expression":"wink",
     "text":"I always say the fox is the cleverest animal. Nobody has written a myth about it… yet."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · un mostro, tanti mondi",
     "title":"Lo stesso mostro",
     "titleEn":"The same monster",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"{Ci sono} draghi in Europa, in Cina e in Messico.","en":"There are dragons in Europe, in China and in Mexico."},{"id":"e1","it":"Quando nascono queste storie, quei popoli non hanno quasi contatti tra loro. Allora perché tutti immaginano lo stesso mostro?","en":"When these stories were born, those peoples had almost no contact with each other. So why did they all imagine the same monster?"}]},{"type":"mapquiz","id":"d1-map","imageId":"world-map","prompt":"In uno di questi posti il drago ha le piume. Dove?","en":"In one of these places the dragon has feathers. Where?","spots":[{"id":"eu","label":"A","x":52.3,"y":16,"it":"Europa","en":"Europe"},{"id":"cn","label":"B","x":76.8,"y":25,"it":"Cina","en":"China"},{"id":"mx","label":"C","x":23.3,"y":34,"it":"Messico","en":"Mexico","correct":true}],"reveal":{"it":"In Messico! Quetzalcoatl era un dio: il suo nome significa «serpente piumato».","en":"In Mexico! Quetzalcoatl was a god: his name means «feathered serpent».","sourceId":"ifl-cultures"}},{"type":"image","imageId":"serpent-head","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Nell'antico Messico la gente prega Quetzalcoatl. Secondo il mito, lui aiuta a creare gli esseri umani.","en":"In ancient Mexico people prayed to Quetzalcoatl. According to the myth, he helped create human beings."},{"id":"a2","it":"Quetzalcoatl è un serpente.","en":"Quetzalcoatl is a serpent."},{"id":"a3","it":"Ha le piume verdi e rosse.","en":"He has green and red feathers."},{"id":"a4","it":"A Teotihuacan {c'è} la sua testa di pietra.","en":"In Teotihuacan there's his stone head."}]},{"type":"useful","id":"d1-useful-significa","lead":{"it":"Quetzalcoatl? Che parola difficile!","en":"Quetzalcoatl? What a difficult word!"},"it":"Scusi, che cosa significa?","en":"Excuse me, what does it mean?","when":"When you see a word you don't know: on a menu, a sign, in a museum."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Europa e Cina",
     "title":"Cattivo o buono?",
     "titleEn":"Bad or good?",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il drago europeo è {cattivo}.","en":"The European dragon is bad."},{"id":"b2","it":"Sputa fuoco.","en":"It breathes fire."},{"id":"e3","it":"Sembra una grande lucertola e porta solo guai.","en":"It looks like a big lizard and brings only trouble.","gap":{"id":"gp-draghi-perche-A1","answer":"una","options":["una","un","uno"]}},{"id":"b3","it":"Il drago cinese è {buono} e {forte}.","en":"The Chinese dragon is good and strong."},{"id":"b4","it":"Porta fortuna!","en":"It brings good luck!"}]},{"type":"match","id":"d1-match","prompt":"Abbina ogni drago.","en":"Match each dragon.","pairs":[{"a":"il drago europeo","b":"sputa fuoco","bEn":"breathes fire"},{"a":"il drago cinese","b":"porta fortuna","bEn":"brings good luck"},{"a":"Quetzalcoatl","b":"ha le piume","bEn":"has feathers"}],"done":{"it":"Tre draghi diversi!","en":"Three different dragons!","sourceId":"ifl-cultures"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · due teorie",
     "title":"Ossa e paura",
     "titleEn":"Bones and fear",
     "blocks":[{"type":"image","imageId":"komodo-mouth","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e4","it":"Un'idea, della studiosa Adrienne Mayor: gli antichi trovano fossili di animali estinti e immaginano mostri.","en":"One idea, from the scholar Adrienne Mayor: ancient people found fossils of extinct animals and imagined monsters."},{"id":"c1","it":"{Ci sono} ossa grandi nella terra.","en":"There are big bones in the ground."},{"id":"c2","it":"Che cosa sono? Ossa di drago?","en":"What are they? Dragon bones?"},{"id":"c3","it":"Il drago è un mostro {di} quattro animali.","en":"The dragon is a monster made of four animals."},{"id":"e5","it":"Un'altra idea, di David E. Jones: nasciamo con la paura dei predatori, e il drago mescola i quattro più pericolosi.","en":"Another idea, from David E. Jones: we are born afraid of predators, and the dragon mixes the four most dangerous ones."}]},{"type":"reveal","id":"d1-reveal-jones","q":"Quali sono i quattro animali di Jones?","en":"Which are Jones's four animals?","options":[{"it":"Il coccodrillo, il serpente, il rapace e il grande felino","en":"The crocodile, the snake, the bird of prey and the big cat","correct":true},{"it":"Il cane, il gatto, il cavallo e la mucca","en":"The dog, the cat, the horse and the cow"},{"it":"Il pesce, la rana, la farfalla e il ragno","en":"The fish, the frog, the butterfly and the spider"}],"reveal":{"it":"Il coccodrillo, il serpente, l'uccello rapace e il grande felino: il drago li mette tutti insieme.","en":"The crocodile, the snake, the bird of prey and the big cat: put together, the dragon is all of them at once.","sourceId":"ifl-cultures"}},{"type":"match","id":"d1a-words","title":{"it":"Le parole","en":"The words"},"prompt":"Ricordi le parole dell'inizio?","en":"Remember the words from the start? Match each one to its Italian.","pairs":[{"a":"dragon","b":"il drago"},{"a":"snake, serpent","b":"il serpente"},{"a":"fire","b":"il fuoco"},{"a":"bad, nasty","b":"cattivo"},{"a":"bones","b":"le ossa"}],"done":{"it":"Bravo! Ora sono parole tue.","en":"Well done! Now they're your words."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«ossa di drago» = dragon bones"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "europa":{
     "lemma":"Europa",
     "en":"Europe",
     "pos":"proper noun"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun"
    },
    "messico":{
     "lemma":"Messico",
     "en":"Mexico",
     "pos":"proper noun"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "raccontano":{
     "lemma":"raccontare",
     "en":"tell",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"conjunction"
    },
    "sono nate":{
     "lemma":"nascere",
     "en":"were born",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person feminine plural"
    },
    "nate":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono nate»"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "quei":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "popoli":{
     "lemma":"popolo",
     "en":"peoples",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "quasi":{
     "lemma":"quasi",
     "en":"almost",
     "pos":"adverb"
    },
    "contatti":{
     "lemma":"contatto",
     "en":"contacts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "allora":{
     "lemma":"allora",
     "en":"so, then",
     "pos":"adverb"
    },
    "perché":{
     "lemma":"perché",
     "en":"why; because",
     "pos":"adverb / conjunction"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "hanno immaginato":{
     "lemma":"immaginare",
     "en":"imagined",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "immaginato":{
     "lemma":"immaginare",
     "en":"imagined",
     "pos":"verb",
     "infl":"past participle"
    },
    "così":{
     "lemma":"così",
     "en":"so, such",
     "pos":"adverb"
    },
    "simile":{
     "lemma":"simile",
     "en":"similar",
     "pos":"adjective",
     "infl":"singular"
    },
    "uno":{
     "lemma":"uno",
     "en":"one",
     "pos":"number"
    },
    "posti":{
     "lemma":"posto",
     "en":"places",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piume":{
     "lemma":"piuma",
     "en":"feathers",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "dio":{
     "lemma":"dio",
     "en":"god",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: gli dei"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "significa":{
     "lemma":"significare",
     "en":"means",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "serpente":{
     "lemma":"serpente",
     "en":"serpent, snake",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piumato":{
     "lemma":"piumato",
     "en":"feathered",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular"
    },
    "pregava":{
     "lemma":"pregare",
     "en":"prayed to",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"according to",
     "pos":"preposition"
    },
    "mito":{
     "lemma":"mito",
     "en":"myth",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ha aiutato":{
     "lemma":"aiutare",
     "en":"helped",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "aiutato":{
     "lemma":"aiutare",
     "en":"helped",
     "pos":"verb",
     "infl":"past participle"
    },
    "creare":{
     "lemma":"creare",
     "en":"create",
     "pos":"verb",
     "infl":"infinitive"
    },
    "esseri":{
     "lemma":"essere",
     "en":"beings",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«gli esseri umani» = human beings"
    },
    "umani":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sue":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine plural"
    },
    "teste":{
     "lemma":"testa",
     "en":"heads",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pietra":{
     "lemma":"pietra",
     "en":"stone",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "guardano":{
     "lemma":"guardare",
     "en":"look at",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "turisti":{
     "lemma":"turista",
     "en":"tourists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "quetzalcoatl":{
     "lemma":"Quetzalcoatl",
     "en":"Quetzalcoatl",
     "pos":"proper noun",
     "role":"a god of ancient Mexico: «feathered serpent»"
    },
    "cos'":{
     "lemma":"cosa",
     "en":"what",
     "pos":"pronoun",
     "role":"«che cos'erano» = what they were"
    },
    "teotihuacan":{
     "lemma":"Teotihuacan",
     "en":"Teotihuacan",
     "pos":"proper noun",
     "role":"an ancient city in Mexico"
    },
    "europeo":{
     "lemma":"europeo",
     "en":"European",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "più":{
     "lemma":"più",
     "en":"more, most",
     "pos":"adverb",
     "role":"«più … di» = more … than"
    },
    "cattivo":{
     "lemma":"cattivo",
     "en":"nasty, bad",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"than the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "cinese":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"singular"
    },
    "sputa":{
     "lemma":"sputare",
     "en":"spits",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«sputa fuoco» = breathes fire"
    },
    "sembra":{
     "lemma":"sembrare",
     "en":"looks like, seems",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "grande":{
     "lemma":"grande",
     "en":"big, great",
     "pos":"adjective",
     "infl":"singular"
    },
    "lucertola":{
     "lemma":"lucertola",
     "en":"lizard",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "porta":{
     "lemma":"portare",
     "en":"brings",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "guai":{
     "lemma":"guaio",
     "en":"trouble",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "invece":{
     "lemma":"invece",
     "en":"on the other hand, instead",
     "pos":"adverb"
    },
    "simbolo":{
     "lemma":"simbolo",
     "en":"symbol",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "forza":{
     "lemma":"forza",
     "en":"strength",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fortuna":{
     "lemma":"fortuna",
     "en":"luck",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "europei":{
     "lemma":"europeo",
     "en":"Europeans",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinesi":{
     "lemma":"cinese",
     "en":"Chinese (people)",
     "pos":"noun",
     "infl":"plural"
    },
    "nemico":{
     "lemma":"nemico",
     "en":"enemy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "amico":{
     "lemma":"amico",
     "en":"friend",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "potente":{
     "lemma":"potente",
     "en":"powerful",
     "pos":"adjective",
     "infl":"singular"
    },
    "studiosa":{
     "lemma":"studioso",
     "en":"scholar",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "adrienne":{
     "lemma":"Adrienne",
     "en":"Adrienne",
     "pos":"proper noun"
    },
    "mayor":{
     "lemma":"Mayor",
     "en":"Mayor",
     "pos":"proper noun"
    },
    "idea":{
     "lemma":"idea",
     "en":"idea",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "antichi":{
     "lemma":"antico",
     "en":"ancient people",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "hanno trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "fossili":{
     "lemma":"fossile",
     "en":"fossils",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "estinti":{
     "lemma":"estinto",
     "en":"extinct",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sapevano":{
     "lemma":"sapere",
     "en":"knew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "cos'erano":{
     "lemma":"che cosa erano",
     "en":"what they were",
     "pos":"phrase",
     "role":"«che cos'erano» = what they were"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "mostri":{
     "lemma":"mostro",
     "en":"monsters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "antropologo":{
     "lemma":"antropologo",
     "en":"anthropologist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "david":{
     "lemma":"David",
     "en":"David",
     "pos":"proper noun"
    },
    "jones":{
     "lemma":"Jones",
     "en":"Jones",
     "pos":"proper noun"
    },
    "pensa":{
     "lemma":"pensare",
     "en":"thinks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "altra":{
     "lemma":"altro",
     "en":"other, another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "paura":{
     "lemma":"paura",
     "en":"fear",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "predatori":{
     "lemma":"predatore",
     "en":"predators",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "noi":{
     "lemma":"noi",
     "en":"us",
     "pos":"pronoun"
    },
    "mette insieme":{
     "lemma":"mettere insieme",
     "en":"puts together",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mette":{
     "lemma":"mettere",
     "en":"puts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "insieme":{
     "lemma":"insieme",
     "en":"together",
     "pos":"adverb"
    },
    "parti":{
     "lemma":"parte",
     "en":"parts",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pericolose":{
     "lemma":"pericoloso",
     "en":"dangerous",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "quattro":{
     "lemma":"quattro",
     "en":"four",
     "pos":"number"
    },
    "quali":{
     "lemma":"quale",
     "en":"which",
     "pos":"pronoun",
     "infl":"plural"
    },
    "coccodrillo":{
     "lemma":"coccodrillo",
     "en":"crocodile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "rapace":{
     "lemma":"rapace",
     "en":"bird of prey",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "felino":{
     "lemma":"felino",
     "en":"feline, big cat",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "uccello":{
     "lemma":"uccello",
     "en":"bird",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "li":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural"
    },
    "ci sono":{
     "lemma":"esserci",
     "en":"there are",
     "pos":"verb",
     "infl":"presente, plural"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente, singular"
    },
    "ci":{
     "lemma":"ci",
     "en":"there",
     "pos":"adverb",
     "role":"«ci sono», «c'è»"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "verdi":{
     "lemma":"verde",
     "en":"green",
     "pos":"adjective",
     "infl":"plural"
    },
    "rosse":{
     "lemma":"rosso",
     "en":"red",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "sua":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "testa":{
     "lemma":"testa",
     "en":"head",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "buono":{
     "lemma":"buono",
     "en":"good",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "forte":{
     "lemma":"forte",
     "en":"strong",
     "pos":"adjective",
     "infl":"singular"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ossa":{
     "lemma":"osso",
     "en":"bones",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'osso, le ossa"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "terra":{
     "lemma":"terra",
     "en":"ground, earth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "che cosa":{
     "lemma":"che cosa",
     "en":"what",
     "pos":"pronoun"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "difficile":{
     "lemma":"difficile",
     "en":"difficult",
     "pos":"adjective",
     "infl":"singular"
    },
    "parola":{
     "lemma":"parola",
     "en":"word",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scusi":{
     "lemma":"scusare",
     "en":"excuse me",
     "pos":"verb",
     "infl":"polite imperative"
    }
   },
   "phrases":[
    {
     "it":"raccontare storie",
     "en":"to tell stories"
    },
    {
     "it":"quasi niente",
     "en":"almost nothing"
    },
    {
     "it":"così simile",
     "en":"so similar"
    },
    {
     "it":"secondo il mito",
     "en":"according to the myth"
    },
    {
     "it":"sputare fuoco",
     "en":"to breathe fire"
    },
    {
     "it":"portare fortuna",
     "en":"to bring good luck"
    },
    {
     "it":"mettere insieme",
     "en":"to put together"
    },
    {
     "it":"avere paura di",
     "en":"to be afraid of"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g08",
    "title":"C'è un drago, ci sono draghi: c'è e ci sono",
    "titleEn":"There's a dragon, there are dragons: c'è and ci sono",
    "slides":[
     {"tab":"C'è, ci sono","title":"There is, there are","sub":"C'è + one thing, ci sono + more than one.","columns":[{"head":"c'è (1)","rows":[{"it":"{c'è} un drago"},{"it":"{c'è} la sua testa"}]},{"head":"ci sono (2+)","accent":true,"rows":[{"it":"{ci sono} draghi"},{"it":"{ci sono} ossa grandi"}]}],"examples":[{"it":"{Ci sono} draghi in Europa, in Cina e in Messico.","en":"There are dragons in Europe, in China and in Mexico."},{"it":"A Teotihuacan {c'è} la sua testa di pietra.","en":"In Teotihuacan there's his stone head."}]},
     {"tab":"Domande","title":"Questions and no","sub":"Same words, with a question mark: C'è…? Ci sono…? For no: non c'è, non ci sono.","examples":[{"it":"Scusi, {c'è} un bagno?","en":"Excuse me, is there a toilet?"},{"it":"{Non c'è} pane, mi dispiace.","en":"There's no bread, I'm sorry."}],"fox":"«C'è un bagno?» might be the most useful question in Italy."}
    ],
    "more":["Ecco = here is / here are, when you show something: «Ecco il drago!»"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g05","title":"Drago cattivo, piume rosse: gli aggettivi","titleEn":"Bad dragon, red feathers: adjectives","slides":[{"tab":"-o, -a, -i, -e","title":"Adjectives agree with the noun","sub":"After the noun, same ending: un drago cattivo, una testa grande, le piume rosse. Adjectives in -e: forte, verde (singular), forti, verdi (plural).","examples":[{"it":"Il drago europeo è {cattivo}.","en":"The European dragon is bad."},{"it":"Ha le piume {verdi} e {rosse}.","en":"He has green and red feathers."}]}],"more":["A few adjectives often go before the noun: un bel drago, una brava persona."]},
     "exercises":[{"id":"d1a-pk5-rosse","kind":"vocab","mode":"gap","sentence":"Le piume sono ___. (rosso)","en":"The feathers are red.","answer":"rosse","tags":["grammar:g05"],"hint":"Le piume: feminine plural.","explain":"Rosse."},{"id":"d1a-pk5-buona","kind":"vocab","mode":"gap","sentence":"La pizza è ___. (buono)","en":"The pizza is good.","answer":"buona","tags":["grammar:g05","vocab:pizza"],"hint":"La pizza: feminine.","explain":"Buona."},{"id":"d1a-pk5-forti","kind":"sounds","a":"I draghi sono forte.","b":"I draghi sono forti.","correct":1,"en":"Dragons are strong.","tags":["grammar:g05"],"hint":"Plural of -e: -i.","why":"Forte → forti.","explain":"Forti."}]
    },
    {
     "grammar":{"stepId":"g01","title":"Un drago, due draghi: i nomi e il plurale","titleEn":"One dragon, two dragons: nouns and plurals","slides":[{"tab":"-o → -i","title":"Masculine and feminine, one and many","sub":"-o → -i (serpente → serpenti too), -a → -e (piuma → piume). -co/-go often add an h: drago → draghi, fuoco → fuochi.","examples":[{"it":"un drago, due {draghi}","en":"one dragon, two dragons"},{"it":"una piuma, tante {piume}","en":"one feather, lots of feathers"},{"it":"un osso, tante {ossa}","en":"one bone, lots of bones (irregular!)"}]}],"more":["Words ending in an accent or a consonant don't change: la città, le città; il bar, i bar."]},
     "exercises":[{"id":"d1a-pk1-draghi","kind":"vocab","mode":"gap","sentence":"Un drago, due ___.","en":"One dragon, two dragons.","answer":"draghi","tags":["grammar:g01"],"hint":"-go → -ghi.","explain":"Draghi."},{"id":"d1a-pk1-piume","kind":"vocab","mode":"gap","sentence":"Una piuma, tante ___.","en":"One feather, lots of feathers.","answer":"piume","tags":["grammar:g01"],"hint":"-a → -e.","explain":"Piume."},{"id":"d1a-pk1-citta","kind":"sounds","a":"Due città.","b":"Due citte.","correct":0,"en":"Two cities.","tags":["grammar:g01"],"hint":"Accent: no change.","why":"La città, le città.","explain":"Città."}]
    }
   ],
   "practice1":[
    {
     "id":"d1a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d1a-gap-cisono",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ draghi in Cina.",
     "en":"There are dragons in China.",
     "answer":"Ci sono",
     "alt":["ci sono"],
     "tags":["grammar:g08"],
     "hint":"More than one.",
     "explain":"Ci sono."
    },
    {
     "id":"d1a-gap-bagno",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, ___ un bagno?",
     "en":"Excuse me, is there a toilet?",
     "answer":"c'è",
     "alt":["c’è","ce"],
     "tags":["grammar:g08","phrase:toilet"],
     "hint":"One.",
     "explain":"C'è un bagno?"
    }
   ],
   "practice2":[
    {
     "id":"d1a-listen-cisono",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a1",
     "gapped":"___ draghi in Europa, in Cina e in Messico.",
     "answer":"Ci sono",
     "alt":["ci sono"],
     "tags":["grammar:g08","story:part1"],
     "hint":"There are.",
     "explain":"Ci sono."
    },
    {
     "id":"d1a-recall-fuoco",
     "kind":"vocab",
     "mode":"recall",
     "en":"fire",
     "answer":"fuoco",
     "alt":["il fuoco"],
     "tags":["vocab:fuoco"],
     "hint":"Sputa ___.",
     "explain":"Il fuoco."
    },
    {
     "id":"d1a-recall-forte",
     "kind":"vocab",
     "mode":"recall",
     "en":"strong",
     "answer":"forte",
     "tags":["vocab:forte"],
     "hint":"Buono e ___.",
     "explain":"Forte."
    }
   ],
   "makeItYours":{
    "creator":"dragon",
    "prompt":"La casa del mio drago",
    "en":"My dragon's home",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Animali","it":"il coccodrillo","en":"the crocodile"},
     {"group":"Animali","it":"il serpente","en":"the snake"},
     {"group":"Animali","it":"l'aquila","en":"the eagle"},
     {"group":"Animali","it":"la tigre","en":"the tiger"},
     {"group":"Com'è","it":"più veloce di","en":"faster than"},
     {"group":"Com'è","it":"più forte di","en":"stronger than"},
     {"group":"Com'è","it":"meno pericoloso di","en":"less dangerous than"},
     {"group":"Che cosa fa","it":"sputa fuoco","en":"breathes fire"},
     {"group":"Che cosa fa","it":"porta fortuna","en":"brings good luck"}
    ],
    "starter":"Il mio drago si chiama…",
    "minWords":10,
    "lessonWords":["c'è","ci sono","drago","fuoco","grande","piume"],
    "example":"Il mio drago si chiama Fumo. È grande. Ha le ali nere. Sputa fuoco. Nella sua grotta c'è un tesoro.",
    "speaking":{
     "prompt":"Descrivi il tuo drago a voce.",
     "en":"Describe your dragon out loud."
    },
    "frames":[
     {"it":"Il mio drago abita ___.","en":"My dragon lives ….","options":[["in una grotta|in a cave","su un vulcano|on a volcano","in un castello|in a castle"]]},
     {"it":"Il mio drago ama ___.","en":"My dragon loves ….","options":[["dormire|sleeping","volare|flying","mangiare la pizza|eating pizza"]]},
     {"it":"A casa sua ___ ___.","en":"At its home … ….","options":[["!c'è|there's","ci sono|there are"],["un tesoro|a treasure","un letto|a bed","una pizza|a pizza"]],"why":["one thing: c'è."]},
     {"it":"Intorno a casa sua ___ tanti ___.","en":"Around its home … lots of ….","options":[["!ci sono|there are","c'è|there's"],["!alberi|trees","albero|tree","albere|trees"]],"ask":[null,"albero"],"why":["more than one thing: ci sono.","albero → alberi (-o becomes -i)."]}
    ],
    "blocks":[
     {"type":"words","id":"draghi/perche@A1-words"}
    ]
   },
   "funFact":{
    "title":"Un istinto per i draghi",
    "titleEn":"An instinct for dragons",
    "fact":"Il drago è un mix di quattro animali: il coccodrillo, il serpente, l'uccello rapace e il grande felino. Che mostro!",
    "factEn":"David E. Jones's book is called «An Instinct for Dragons». For him our minds evolved to recognise the most dangerous predators, and the dragon puts them all together: crocodile, snake, bird of prey and big cat.",
    "imageId":"serpent-temple",
    "sourceIds":["ifl-cultures"],
    "kind":"specimen",
    "tags":["dragons","animals"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Europa, Cina, Messico",
    "era":"Dai miti a oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  }
 },
 "europei":{
  "journey":{
   "id":"draghi/europei@A2",
   "lessonKey":"draghi/europei",
   "level":"A2",
   "minutes":20,
   "title":"I draghi europei",
   "titleEn":"European Dragons",
   "labels":{
    "hook":"Cracovia, Inghilterra, Firenze",
    "practice1":"È arrivato, è esploso",
    "practice2":"Ripasso: i draghi d'Europa"
   },
   "hook":{
    "question":"Come si uccide un drago, se non hai una spada?",
    "en":"How do you kill a dragon, if you haven't got a sword?",
    "imageId":"wawel",
    "prediction":{
     "options":[{"it":"Con l'astuzia","en":"With cunning"},{"it":"Con la musica","en":"With music"},{"it":"Non si può","en":"You can't"}],
     "answer":"With cunning: in Kraków a shoemaker's apprentice did it with a sheep full of sulphur."
    },
    "warmup":[
     {"it":"il cavaliere","en":"knight"},
     {"it":"la principessa","en":"princess"},
     {"it":"il castello","en":"castle"},
     {"it":"è arrivato","en":"he arrived"},
     {"it":"è diventato","en":"he became"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"A dragon, a king, a whole city: and the hero is a shoemaker. My kind of story."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"With essere the ending agrees: Krak è diventato, la città è diventata."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: write a fairy tale of your own. C'era una volta…"
    },
    "end":{
     "expression":"wink",
     "text":"Moral of the story: never eat a sheep you didn't cook yourself."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Cracovia",
     "title":"Il drago e il calzolaio",
     "titleEn":"The dragon and the shoemaker",
     "blocks":[{"type":"image","imageId":"wawel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"C'era una volta, ai piedi della collina di Wawel, un drago terribile.","en":"Once upon a time, at the foot of Wawel Hill, there was a terrible dragon."},{"id":"a2","it":"Molti cavalieri {sono partiti} per ucciderlo, ma nessuno ce l'ha fatta.","en":"Many knights set off to kill it, but nobody managed."},{"id":"a3","it":"Poi {è arrivato} Krak, un povero apprendista calzolaio.","en":"Then along came Krak, a poor shoemaker's apprentice."},{"id":"a4","it":"Non aveva una spada e non aveva un cavallo. Aveva solo un'idea.","en":"He had no sword and no horse. He only had an idea."}]},{"type":"reveal","id":"d2-reveal-krak","q":"Che cosa ha fatto Krak?","en":"What did Krak do?","options":[{"it":"Ha cantato una canzone al drago","en":"He sang the dragon a song"},{"it":"Ha riempito una pecora di zolfo","en":"He stuffed a sheep with sulphur","correct":true},{"it":"Ha costruito una trappola enorme","en":"He built a huge trap"}],"reveal":{"it":"Ha riempito una pecora di zolfo e l'ha cucita. Il drago l'ha mangiata e ha cominciato a bruciare dentro!","en":"He stuffed a sheep with sulphur and sewed it up. The dragon ate it and started to burn inside!","sourceId":"usc-wawel"}},{"type":"p","sentences":[{"id":"a5","it":"Il drago ha bevuto tanta acqua che {è esploso}!","en":"The dragon drank so much water that it exploded!"},{"id":"a6","it":"Krak ha sposato la principessa ed {è diventato} re.","en":"Krak married the princess and became king."},{"id":"a7","it":"Sulla collina ha costruito un castello, e la città {è diventata} Cracovia.","en":"On the hill he built a castle, and the town became Kraków."}]},{"type":"useful","id":"d2-useful-scarpe","lead":{"it":"Krak era un calzolaio. Oggi, dal calzolaio, si dice:","en":"Krak was a shoemaker. Today, at the shoe repairer's, you say:"},"it":"Buongiorno, può riparare queste scarpe? Quando sono pronte?","en":"Good morning, can you fix these shoes? When will they be ready?","when":"At any repair shop: shoes, a bike, a phone.","note":"For one shoe: «questa scarpa»; for a bag: «questa borsa»."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Beowulf",
     "title":"La coppa rubata",
     "titleEn":"The stolen cup",
     "blocks":[{"type":"image","imageId":"beowulf","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"«Beowulf» è un poema molto antico, scritto in inglese antico.","en":"«Beowulf» is a very old poem, written in Old English."},{"id":"b2","it":"Verso la fine, un drago dorme sotto la terra, sopra un tesoro.","en":"Towards the end, a dragon sleeps under the ground, on top of a treasure."},{"id":"b3","it":"Un giorno qualcuno entra e prende una coppa d'oro.","en":"One day someone comes in and takes a gold cup."},{"id":"b4","it":"Quando il drago {si è svegliato}, era furioso.","en":"When the dragon woke up, it was furious."}]},{"type":"quote","id":"d2-quote-beowulf","original":"When the dragon awoke, new woe was kindled.","it":"Quando il drago si è svegliato, è cominciato un nuovo dolore.","who":{"name":"Il poeta di Beowulf","role":{"it":"il narratore, un poeta senza nome","en":"the narrator, a poet without a name"}},"work":{"title":"Beowulf (English translation by Francis B. Gummere)","author":"Anonymous","year":"1910"},"iconId":"art-icon-poet","note":{"it":"«Woe» è una parola antica: dolore, sventura.","en":"«Woe» is an old word: grief, misfortune."},"sourceId":"beowulf-gummere"},{"type":"exercise","ex":{"id":"d2-gap-svegliato","kind":"vocab","mode":"gap","sentence":"Quando il drago si è ___, era furioso. (svegliarsi)","en":"When the dragon woke up, it was furious.","answer":"svegliato","tags":["grammar:g12","story:part2"],"hint":"-are → -ato.","explain":"Si è svegliato: reflexive verbs take essere."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un quadro",
     "title":"Il cavaliere e il drago",
     "titleEn":"The knight and the dragon",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"In Europa i pittori hanno dipinto tanti draghi.","en":"In Europe painters painted lots of dragons."},{"id":"c2","it":"Questo quadro è del pittore fiorentino Paolo Uccello.","en":"This painting is by the Florentine painter Paolo Uccello."},{"id":"c3","it":"Guardalo bene: chi c'è?","en":"Look at it closely: who's there?"}]},{"type":"findit","id":"d2-find","imageId":"san-giorgio","title":{"it":"Chi c'è nel quadro?","en":"Who's in the painting?"},"intro":[{"it":"Il cavaliere è San Giorgio.","en":"The knight is Saint George."},{"it":"Il drago è verde e ha le ali.","en":"The dragon is green and has wings."},{"it":"Una principessa guarda la scena.","en":"A princess watches the scene."}],"prompt":"Tocca la persona o l'animale giusto, o trascina il nome sul quadro.","en":"Tap the right person or animal, or drag the name onto the painting.","targets":[{"id":"giorgio","it":"il cavaliere","en":"the knight","clue":"Look for the armour and the lance.","success":{"it":"Esatto! Il cavaliere colpisce il drago con la lancia.","en":"Right! The knight strikes the dragon with his lance."},"box":[62,22,30,50]},{"id":"drago","it":"il drago","en":"the dragon","clue":"Look for the wings.","success":{"it":"Esatto! Ha le ali verdi con dei cerchi neri.","en":"Right! It has green wings with black circles."},"box":[26,25,34,70]},{"id":"principessa","it":"la principessa","en":"the princess","clue":"Look for the long red dress.","success":{"it":"Esatto! Ha un lungo vestito rosso.","en":"Right! She has a long red dress."},"box":[2,38,17,60]},{"id":"castello","it":"il castello","en":"the castle","clue":"Look high up, at the back.","success":{"it":"Esatto! Il castello è lontano, in alto.","en":"Right! The castle is far away, high up."},"box":[10,0,34,12]}]},{"type":"truefalse","id":"d2-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"Krak ha ucciso il drago con una spada.","en":"Krak killed the dragon with a sword.","answer":false,"why":{"it":"No: con una pecora piena di zolfo!","en":"No: with a sheep full of sulphur!"},"sourceId":"usc-wawel"},{"it":"Nel «Beowulf» il drago si sveglia perché qualcuno prende una coppa.","en":"In «Beowulf» the dragon wakes up because someone takes a cup.","answer":true,"why":{"it":"Sì, una coppa d'oro del suo tesoro.","en":"Yes, a gold cup from its treasure."},"sourceId":"beowulf-gummere"},{"it":"Secondo la leggenda, Cracovia ha preso il nome da Krak.","en":"According to the legend, Kraków took its name from Krak.","answer":true,"why":{"it":"Sì: è diventato re e ha costruito un castello.","en":"Yes: he became king and built a castle."},"sourceId":"usc-wawel"}]},{"type":"exercise","ex":{"id":"d2-recall-cavaliere","kind":"vocab","mode":"recall","en":"knight","answer":"cavaliere","alt":["il cavaliere"],"tags":["vocab:cavaliere"],"hint":"San Giorgio è un ___.","explain":"Il cavaliere (from «cavallo», horse)."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "c'era":{
     "lemma":"esserci",
     "en":"there was",
     "pos":"verb",
     "infl":"imperfetto"
    },
    "una volta":{
     "lemma":"una volta",
     "en":"once",
     "pos":"phrase",
     "role":"«c'era una volta» = once upon a time"
    },
    "volta":{
     "lemma":"volta",
     "en":"time (occasion)",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ai":{
     "lemma":"a + i",
     "en":"at the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "piedi":{
     "lemma":"piede",
     "en":"feet",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«ai piedi di» = at the foot of"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "collina":{
     "lemma":"collina",
     "en":"hill",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "wawel":{
     "lemma":"Wawel",
     "en":"Wawel",
     "pos":"proper noun",
     "role":"the hill in Kraków"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "cavalieri":{
     "lemma":"cavaliere",
     "en":"knights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sono partiti":{
     "lemma":"partire",
     "en":"set off",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine plural"
    },
    "partiti":{
     "lemma":"partire",
     "en":"set off",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "per":{
     "lemma":"per",
     "en":"(in order) to",
     "pos":"preposition"
    },
    "ucciderlo":{
     "lemma":"uccidere + lo",
     "en":"to kill it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"lo sticks to the infinitive"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"nobody",
     "pos":"pronoun"
    },
    "ce l'ha fatta":{
     "lemma":"farcela",
     "en":"managed",
     "pos":"verb",
     "infl":"passato prossimo",
     "role":"«ce l'ha fatta» = he/she managed"
    },
    "ce":{
     "lemma":"ce",
     "en":"(part of «farcela»)",
     "pos":"particle"
    },
    "l'ha":{
     "lemma":"lo + ha",
     "en":"has (it)",
     "pos":"pronoun + verb"
    },
    "fatta":{
     "lemma":"fare",
     "en":"done, made",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "è arrivato":{
     "lemma":"arrivare",
     "en":"arrived, came along",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "arrivato":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle"
    },
    "krak":{
     "lemma":"Krak",
     "en":"Krak",
     "pos":"proper noun"
    },
    "povero":{
     "lemma":"povero",
     "en":"poor",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "apprendista":{
     "lemma":"apprendista",
     "en":"apprentice",
     "pos":"noun",
     "infl":"singular"
    },
    "calzolaio":{
     "lemma":"calzolaio",
     "en":"shoemaker",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "spada":{
     "lemma":"spada",
     "en":"sword",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cavallo":{
     "lemma":"cavallo",
     "en":"horse",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "un'idea":{
     "lemma":"una + idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "che cosa":{
     "lemma":"che cosa",
     "en":"what",
     "pos":"pronoun"
    },
    "ha fatto":{
     "lemma":"fare",
     "en":"did",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "cantato":{
     "lemma":"cantare",
     "en":"sung",
     "pos":"verb",
     "infl":"past participle"
    },
    "canzone":{
     "lemma":"canzone",
     "en":"song",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "riempito":{
     "lemma":"riempire",
     "en":"filled, stuffed",
     "pos":"verb",
     "infl":"past participle"
    },
    "pecora":{
     "lemma":"pecora",
     "en":"sheep",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "zolfo":{
     "lemma":"zolfo",
     "en":"sulphur",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "costruito":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"past participle"
    },
    "trappola":{
     "lemma":"trappola",
     "en":"trap",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"huge",
     "pos":"adjective",
     "infl":"singular"
    },
    "cucita":{
     "lemma":"cucire",
     "en":"sewn",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "mangiata":{
     "lemma":"mangiare",
     "en":"eaten",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"agrees with «la» (the sheep)"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started",
     "pos":"verb",
     "infl":"past participle"
    },
    "bruciare":{
     "lemma":"bruciare",
     "en":"burn",
     "pos":"verb",
     "infl":"infinitive"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "ha bevuto":{
     "lemma":"bere",
     "en":"drank",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "bevuto":{
     "lemma":"bere",
     "en":"drunk",
     "pos":"verb",
     "infl":"past participle"
    },
    "tanta":{
     "lemma":"tanto",
     "en":"so much",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«tanta … che» = so much … that"
    },
    "acqua":{
     "lemma":"acqua",
     "en":"water",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "che":{
     "lemma":"che",
     "en":"that",
     "pos":"conjunction"
    },
    "è esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"past participle"
    },
    "sposato":{
     "lemma":"sposare",
     "en":"married",
     "pos":"verb",
     "infl":"past participle"
    },
    "principessa":{
     "lemma":"principessa",
     "en":"princess",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ed":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction",
     "role":"«e» before a vowel"
    },
    "è diventato":{
     "lemma":"diventare",
     "en":"became",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "diventato":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle"
    },
    "re":{
     "lemma":"re",
     "en":"king",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "sulla":{
     "lemma":"su + la",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "è diventata":{
     "lemma":"diventare",
     "en":"became",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person feminine singular",
     "role":"-a: la città is feminine"
    },
    "diventata":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "cracovia":{
     "lemma":"Cracovia",
     "en":"Kraków",
     "pos":"proper noun"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "dal":{
     "lemma":"da + il",
     "en":"at the (place of)",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«dal calzolaio» = at the shoemaker's"
    },
    "si dice":{
     "lemma":"dire",
     "en":"you say",
     "pos":"verb",
     "infl":"impersonal"
    },
    "buongiorno":{
     "lemma":"buongiorno",
     "en":"good morning",
     "pos":"interjection"
    },
    "può":{
     "lemma":"potere",
     "en":"can (you, formal)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "riparare":{
     "lemma":"riparare",
     "en":"fix, repair",
     "pos":"verb",
     "infl":"infinitive"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "scarpe":{
     "lemma":"scarpa",
     "en":"shoes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"adverb"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "pronte":{
     "lemma":"pronto",
     "en":"ready",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "beowulf":{
     "lemma":"Beowulf",
     "en":"Beowulf",
     "pos":"proper noun"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "poema":{
     "lemma":"poema",
     "en":"poem",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"-a but masculine: il poema"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb"
    },
    "antico":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "inglese":{
     "lemma":"inglese",
     "en":"English",
     "pos":"noun / adjective",
     "infl":"singular"
    },
    "verso":{
     "lemma":"verso",
     "en":"towards",
     "pos":"preposition"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"sleeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"under",
     "pos":"preposition"
    },
    "terra":{
     "lemma":"terra",
     "en":"ground, earth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top of, above",
     "pos":"preposition"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qualcuno":{
     "lemma":"qualcuno",
     "en":"someone",
     "pos":"pronoun"
    },
    "entra":{
     "lemma":"entrare",
     "en":"comes in",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "prende":{
     "lemma":"prendere",
     "en":"takes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "coppa":{
     "lemma":"coppa",
     "en":"cup",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "d'oro":{
     "lemma":"di + oro",
     "en":"(made) of gold",
     "pos":"preposition + noun"
    },
    "si è svegliato":{
     "lemma":"svegliarsi",
     "en":"woke up",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "svegliato":{
     "lemma":"svegliarsi",
     "en":"woken up",
     "pos":"verb",
     "infl":"past participle"
    },
    "si":{
     "lemma":"si",
     "en":"(himself / itself)",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "furioso":{
     "lemma":"furioso",
     "en":"furious",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nuovo":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dolore":{
     "lemma":"dolore",
     "en":"pain, grief",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "è cominciato":{
     "lemma":"cominciare",
     "en":"began",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "pittori":{
     "lemma":"pittore",
     "en":"painters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "hanno dipinto":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "dipinto":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "quadro":{
     "lemma":"quadro",
     "en":"painting, picture",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"by the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "pittore":{
     "lemma":"pittore",
     "en":"painter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fiorentino":{
     "lemma":"fiorentino",
     "en":"Florentine, from Florence",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "paolo":{
     "lemma":"Paolo",
     "en":"Paolo",
     "pos":"proper noun"
    },
    "uccello":{
     "lemma":"Uccello",
     "en":"Uccello",
     "pos":"proper noun",
     "role":"also a word: «uccello» = bird"
    },
    "guardalo":{
     "lemma":"guardare + lo",
     "en":"look at it",
     "pos":"verb + pronoun",
     "infl":"imperative, tu"
    },
    "bene":{
     "lemma":"bene",
     "en":"well, closely",
     "pos":"adverb"
    },
    "chi":{
     "lemma":"chi",
     "en":"who",
     "pos":"pronoun"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "cavaliere":{
     "lemma":"cavaliere",
     "en":"knight",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "san":{
     "lemma":"santo",
     "en":"Saint",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«San» before a name: San Giorgio"
    },
    "giorgio":{
     "lemma":"Giorgio",
     "en":"George",
     "pos":"proper noun"
    },
    "verde":{
     "lemma":"verde",
     "en":"green",
     "pos":"adjective",
     "infl":"singular"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "ali":{
     "lemma":"ala",
     "en":"wings",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'ala, le ali"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"watches, looks at",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "scena":{
     "lemma":"scena",
     "en":"scene",
     "pos":"noun",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"c'era una volta",
     "en":"once upon a time"
    },
    {
     "it":"ai piedi della collina",
     "en":"at the foot of the hill"
    },
    {
     "it":"ce l'ha fatta",
     "en":"he managed it"
    },
    {
     "it":"tanta acqua che",
     "en":"so much water that"
    },
    {
     "it":"può riparare…?",
     "en":"can you fix…?"
    },
    {
     "it":"quando sono pronte?",
     "en":"when will they be ready?"
    },
    {
     "it":"verso la fine",
     "en":"towards the end"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È arrivato, è esploso: passato prossimo con essere",
    "titleEn":"He arrived, it exploded: passato prossimo with essere",
    "slides":[
     {"tab":"Essere + -ato","title":"Movement and change: essere","sub":"Verbs of movement and change (arrivare, partire, diventare, esplodere, nascere, morire) take essere. The participle agrees like an adjective: -o, -a, -i, -e.","columns":[{"head":"lui","rows":[{"it":"è {arrivato}"},{"it":"è {diventato} re"}]},{"head":"lei","accent":true,"rows":[{"it":"è {arrivata}"},{"it":"è {diventata} Cracovia"}]},{"head":"loro","rows":[{"it":"sono {partiti}"},{"it":"sono {partite}"}]}],"examples":[{"it":"Poi {è arrivato} Krak.","en":"Then along came Krak."},{"it":"Molti cavalieri {sono partiti}.","en":"Many knights set off."},{"it":"La città {è diventata} Cracovia.","en":"The town became Kraków."}]},
     {"tab":"Mi sono svegliato","title":"Reflexive verbs: always essere","sub":"Svegliarsi, alzarsi, divertirsi: mi sono svegliato/a, ti sei alzato/a, si è svegliato/a.","examples":[{"it":"Il drago {si è svegliato}.","en":"The dragon woke up."},{"it":"Stamattina {mi sono alzata} tardi.","en":"This morning I got up late (a woman speaking)."}],"fox":"Ask yourself: did someone move, change or do it to themselves? Then it's essere."}
    ],
    "more":["Mangiare, bere, costruire take avere: ha mangiato, ha bevuto, ha costruito. Krak used both!"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g16","title":"Ucciderlo, l'ha mangiata: pronomi diretti","titleEn":"To kill it, it ate it: direct object pronouns","slides":[{"tab":"Lo, la, li, le","title":"It, him, her, them","sub":"Lo, la, li, le replace the object and go before the verb. In the passato prossimo, l'ha + participle agrees: l'ha mangiata (la pecora).","examples":[{"it":"I cavalieri sono partiti per uccider{lo}.","en":"The knights set off to kill it."},{"it":"Il drago {l'ha mangiata}.","en":"The dragon ate it (the sheep)."},{"it":"Il quadro? Guarda{lo} bene!","en":"The painting? Look at it closely!"}]}],"more":["With an infinitive or a tu-command the pronoun sticks to the end: ucciderlo, guardalo."]},
     "exercises":[{"id":"d2-pk16-la","kind":"vocab","mode":"gap","sentence":"La pecora? Il drago ___ mangia.","en":"The sheep? The dragon eats it.","answer":"la","tags":["grammar:g16"],"hint":"La pecora: feminine.","explain":"La mangia."},{"id":"d2-pk16-lo","kind":"vocab","mode":"gap","sentence":"Il quadro? ___ guardo ogni giorno.","en":"The painting? I look at it every day.","answer":"Lo","alt":["lo"],"tags":["grammar:g16"],"hint":"Il quadro: masculine.","explain":"Lo guardo."},{"id":"d2-pk16-li","kind":"build","en":"The tickets? I've got them.","tiles":["I","biglietti?","Li","ho","io"],"extra":["Le","Lo"],"tags":["grammar:g16","vocab:biglietto"],"hint":"Biglietti: masculine plural.","explain":"Li ho io."}]
    },
    {
     "grammar":{"stepId":"g14","title":"C'era, aveva, era: l'imperfetto","titleEn":"There was, he had, it was: the imperfect","slides":[{"tab":"La scena","title":"Setting the scene","sub":"Fairy tales start with the imperfetto: c'era una volta… It describes how things were: aveva, era, dormiva.","examples":[{"it":"{C'era} una volta un drago terribile.","en":"Once upon a time there was a terrible dragon."},{"it":"Krak non {aveva} una spada.","en":"Krak had no sword."},{"it":"Il drago {era} furioso.","en":"The dragon was furious."}],"fox":"Essere is irregular: ero, eri, era, eravamo, eravate, erano."}],"more":["Then something happens, in the passato prossimo: c'era un drago… poi è arrivato Krak."]},
     "exercises":[{"id":"d2-pk14-aveva","kind":"vocab","mode":"gap","sentence":"Krak non ___ un cavallo. (avere)","en":"Krak had no horse.","answer":"aveva","tags":["grammar:g14"],"hint":"-ere → -eva.","explain":"Aveva."},{"id":"d2-pk14-cera","kind":"vocab","mode":"gap","sentence":"___ una volta un re.","en":"Once upon a time there was a king.","answer":"C'era","alt":["c'era","C’era"],"tags":["grammar:g14"],"hint":"There was.","explain":"C'era una volta."},{"id":"d2-pk14-ero","kind":"sounds","a":"Da piccolo ero molto timido.","b":"Da piccolo era molto timido io.","correct":0,"en":"As a child I was very shy.","tags":["grammar:g14"],"hint":"Io: ero.","why":"Io ero.","explain":"Ero."}]
    }
   ],
   "practice1":[
    {
     "id":"d2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d2-gap-arrivato",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Poi è ___ Krak. (arrivare)",
     "en":"Then along came Krak.",
     "answer":"arrivato",
     "tags":["grammar:g12"],
     "hint":"Krak: masculine.",
     "explain":"Arrivato."
    },
    {
     "id":"d2-gap-diventata",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La città è ___ Cracovia. (diventare)",
     "en":"The town became Kraków.",
     "answer":"diventata",
     "tags":["grammar:g12"],
     "hint":"La città: feminine.",
     "explain":"Diventata."
    },
    {
     "id":"d2-sounds-partiti",
     "kind":"sounds",
     "a":"I cavalieri hanno partiti.",
     "b":"I cavalieri sono partiti.",
     "correct":1,
     "en":"The knights set off.",
     "tags":["grammar:g12"],
     "hint":"Movement: essere.",
     "why":"Partire takes essere.",
     "explain":"Sono partiti."
    },
    {
     "id":"d2-build-alzata",
     "kind":"build",
     "en":"I got up late (a woman speaking).",
     "tiles":["Mi","sono","alzata","tardi"],
     "extra":["ho","alzato"],
     "tags":["grammar:g12"],
     "hint":"Reflexive: essere, and she agrees.",
     "explain":"Mi sono alzata tardi."
    },
    {
     "id":"d2-gap-riparare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Può ___ queste scarpe?",
     "en":"Can you fix these shoes?",
     "answer":"riparare",
     "tags":["phrase:repair"],
     "hint":"To fix.",
     "explain":"Riparare."
    }
   ],
   "practice2":[
    {
     "id":"d2-listen-esploso",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a5",
     "gapped":"Il drago ha bevuto tanta acqua che è ___!",
     "answer":"esploso",
     "tags":["grammar:g12","story:part1"],
     "hint":"Boom!",
     "explain":"È esploso."
    },
    {
     "id":"d2-recall-acqua",
     "kind":"vocab",
     "mode":"recall",
     "en":"water",
     "answer":"acqua",
     "alt":["l'acqua"],
     "tags":["vocab:acqua"],
     "hint":"Ha bevuto tanta ___.",
     "explain":"L'acqua."
    },
    {
     "id":"d2-recall-scarpe",
     "kind":"vocab",
     "mode":"recall",
     "en":"shoes",
     "answer":"scarpe",
     "alt":["le scarpe"],
     "tags":["vocab:scarpa"],
     "hint":"Il calzolaio ripara le ___.",
     "explain":"La scarpa, le scarpe."
    },
    {
     "id":"d2-recall-re",
     "kind":"vocab",
     "mode":"recall",
     "en":"king",
     "answer":"re",
     "alt":["il re"],
     "tags":["vocab:re"],
     "hint":"Krak è diventato ___.",
     "explain":"Il re, i re."
    }
   ],
   "makeItYours":{
    "prompt":"Scrivi una fiaba con un drago: c'era una volta…",
    "en":"Write a fairy tale with a dragon: once upon a time…",
    "hints":["Set the scene with the imperfetto (c'era, aveva), then tell what happened with the passato prossimo (è arrivato, è diventato, ha mangiato).","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi","it":"un povero pastore","en":"a poor shepherd"},
     {"group":"Chi","it":"una principessa coraggiosa","en":"a brave princess"},
     {"group":"Chi","it":"un cavaliere pigro","en":"a lazy knight"},
     {"group":"Che cosa è successo","it":"è arrivato","en":"arrived"},
     {"group":"Che cosa è successo","it":"è scappato","en":"ran away"},
     {"group":"Che cosa è successo","it":"è diventato re","en":"became king"},
     {"group":"La fine","it":"e vissero felici e contenti","en":"and they lived happily ever after"},
     {"group":"La fine","it":"il drago è tornato a dormire","en":"the dragon went back to sleep"}
    ],
    "starter":"C'era una volta…",
    "minWords":30,
    "lessonWords":["c'era","era","aveva","è arrivato","è diventato","sono partiti","drago","re","castello"],
    "example":"C'era una volta un drago che dormiva sopra un tesoro. Un giorno è arrivata una principessa coraggiosa. Non aveva una spada, ma aveva una chitarra. Ha suonato una canzone e il drago si è addormentato. La principessa è tornata a casa con una coppa d'oro ed è diventata regina.",
    "speaking":{
     "prompt":"Racconta la tua fiaba a voce, come a un bambino prima di dormire.",
     "en":"Tell your fairy tale out loud, like to a child at bedtime."
    },
    "blocks":[
     {"type":"words","id":"draghi/europei@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il professore e il drago",
    "titleEn":"The professor and the dragon",
    "fact":"Tolkien studiava il «Beowulf» e leggeva l'antico inglese e l'islandese. Nel «Beowulf» e nello «Hobbit» succede la stessa cosa: un ladro prende una coppa d'oro dal tesoro, e il drago si sveglia. Smaug è nato così!",
    "factEn":"Tolkien was a Beowulf scholar who read Old English and Icelandic. In both Beowulf and The Hobbit the same thing happens: a thief takes a gold cup from the hoard, and the dragon wakes up. That's how Smaug was born!",
    "imageId":"beowulf",
    "sourceIds":["smith-smaug"],
    "kind":"fact",
    "tags":["dragons","books"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Cracovia, Inghilterra, Firenze",
    "era":"Medioevo"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"draghi/europei@A1",
   "lessonKey":"draghi/europei",
   "level":"A1",
   "minutes":15,
   "title":"I draghi europei",
   "titleEn":"European Dragons",
   "labels":{
    "hook":"Cracovia, Inghilterra, Firenze",
    "practice1":"C'era una volta…",
    "practice2":"Ripasso: i draghi d'Europa"
   },
   "hook":{
    "question":"Non hai una spada. Come uccidi un drago?",
    "en":"You haven't got a sword. How do you kill a dragon?",
    "imageId":"wawel",
    "prediction":{
     "options":[{"it":"Con l'astuzia","en":"With cunning"},{"it":"Con la musica","en":"With music"},{"it":"Non si può","en":"You can't"}],
     "answer":"With cunning: in Kraków a shoemaker's apprentice did it with a sheep full of sulphur."
    },
    "warmup":[
     {"it":"il cavaliere","en":"knight"},
     {"it":"la principessa","en":"princess"},
     {"it":"il castello","en":"castle"},
     {"it":"è arrivato","en":"he arrived"},
     {"it":"è diventato","en":"he became"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Look for è or ha next to a word ending in -to: that's the past."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build your own fairy tale, line by line."
    },
    "end":{
     "expression":"wink",
     "text":"Moral of the story: never eat a sheep you didn't cook yourself."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Cracovia",
     "title":"Il drago e il calzolaio",
     "titleEn":"The dragon and the shoemaker",
     "blocks":[{"type":"image","imageId":"wawel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"{C'era una volta} un drago.","en":"Once upon a time there was a dragon."},{"id":"a2","it":"Il drago abita sotto una collina, a Cracovia.","en":"The dragon lives under a hill, in Kraków."},{"id":"e1","it":"Molti cavalieri provano a ucciderlo, ma nessuno ci riesce. Poi arriva Krak, il povero aiutante di un calzolaio.","en":"Many knights try to kill it, but nobody manages. Then along comes Krak, a poor shoemaker's apprentice."},{"id":"a3","it":"Krak non ha una spada. Ha un'idea!","en":"Krak hasn't got a sword. He has an idea!"}]},{"type":"reveal","id":"d2-reveal-krak","q":"Che cosa ha fatto Krak?","en":"What did Krak do?","options":[{"it":"Ha cantato una canzone al drago","en":"He sang the dragon a song"},{"it":"Ha riempito una pecora di zolfo","en":"He stuffed a sheep with sulphur","correct":true},{"it":"Ha costruito una trappola enorme","en":"He built a huge trap"}],"reveal":{"it":"Ha riempito una pecora di zolfo e l'ha cucita. Il drago l'ha mangiata e ha cominciato a bruciare dentro!","en":"He stuffed a sheep with sulphur and sewed it up. The dragon ate it and started to burn inside!","sourceId":"usc-wawel"}},{"type":"p","sentences":[{"id":"a4","it":"Il drago mangia la pecora e beve tanta acqua.","en":"The dragon eats the sheep and drinks lots of water."},{"id":"a5","it":"Poi il drago {è esploso}!","en":"Then the dragon exploded!"},{"id":"e2","it":"Krak sposa la principessa e diventa re. Costruisce un castello sulla collina, e la città diventa Cracovia.","en":"Krak marries the princess and becomes king. He builds a castle on the hill, and the town becomes Kraków."}]},{"type":"useful","id":"d2-useful-scarpe","lead":{"it":"Krak è un calzolaio.","en":"Krak is a shoemaker."},"it":"Può riparare queste scarpe?","en":"Can you fix these shoes?","when":"At any repair shop: shoes, a bike, a phone."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Beowulf",
     "title":"La coppa rubata",
     "titleEn":"The stolen cup",
     "blocks":[{"type":"image","imageId":"beowulf","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e3","it":"«Beowulf» è un poema molto antico, scritto in inglese antico. Verso la fine, un drago dorme sotto terra.","en":"«Beowulf» is a very old poem, written in Old English. Towards the end, a dragon sleeps under the ground."},{"id":"b1","it":"Il drago dorme sopra un tesoro.","en":"The dragon sleeps on top of a treasure."},{"id":"b2","it":"Un uomo prende una coppa d'oro.","en":"A man takes a gold cup."},{"id":"b3","it":"Il drago si sveglia ed è arrabbiato!","en":"The dragon wakes up and it's angry!"}]},{"type":"quote","id":"d2-quote-beowulf","original":"When the dragon awoke, new woe was kindled.","it":"Quando il drago si è svegliato, è cominciato un nuovo dolore.","who":{"name":"Il poeta di Beowulf","role":{"it":"il narratore, un poeta senza nome","en":"the narrator, a poet without a name"}},"work":{"title":"Beowulf (English translation by Francis B. Gummere)","author":"Anonymous","year":"1910"},"iconId":"art-icon-poet","note":{"it":"«Woe» è una parola antica: dolore, sventura.","en":"«Woe» is an old word: grief, misfortune."},"sourceId":"beowulf-gummere"},{"type":"exercise","ex":{"id":"d2a-gap-dorme","kind":"vocab","mode":"gap","sentence":"Il drago ___ sopra un tesoro. (dormire)","en":"The dragon sleeps on top of a treasure.","answer":"dorme","tags":["grammar:g04","story:part2"],"hint":"Lui: -e.","explain":"Dorme."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un quadro",
     "title":"Il cavaliere e il drago",
     "titleEn":"The knight and the dragon",
     "blocks":[{"type":"p","sentences":[{"id":"e4","it":"In Europa i pittori dipingono tanti draghi. Questo quadro è del pittore fiorentino Paolo Uccello.","en":"In Europe painters painted lots of dragons. This painting is by the Florentine painter Paolo Uccello."},{"id":"c1","it":"Guarda il quadro!","en":"Look at the painting!"},{"id":"c2","it":"C'è un cavaliere, un drago e una principessa.","en":"There's a knight, a dragon and a princess."}]},{"type":"findit","id":"d2-find","imageId":"san-giorgio","title":{"it":"Chi c'è nel quadro?","en":"Who's in the painting?"},"intro":[{"it":"Il cavaliere è San Giorgio.","en":"The knight is Saint George."},{"it":"Il drago è verde e ha le ali.","en":"The dragon is green and has wings."},{"it":"Una principessa guarda la scena.","en":"A princess watches the scene."}],"prompt":"Tocca la persona o l'animale giusto, o trascina il nome sul quadro.","en":"Tap the right person or animal, or drag the name onto the painting.","targets":[{"id":"giorgio","it":"il cavaliere","en":"the knight","clue":"Look for the armour and the lance.","success":{"it":"Esatto! Il cavaliere colpisce il drago con la lancia.","en":"Right! The knight strikes the dragon with his lance."},"box":[62,22,30,50]},{"id":"drago","it":"il drago","en":"the dragon","clue":"Look for the wings.","success":{"it":"Esatto! Ha le ali verdi con dei cerchi neri.","en":"Right! It has green wings with black circles."},"box":[26,25,34,70]},{"id":"principessa","it":"la principessa","en":"the princess","clue":"Look for the long red dress.","success":{"it":"Esatto! Ha un lungo vestito rosso.","en":"Right! She has a long red dress."},"box":[2,38,17,60]},{"id":"castello","it":"il castello","en":"the castle","clue":"Look high up, at the back.","success":{"it":"Esatto! Il castello è lontano, in alto.","en":"Right! The castle is far away, high up."},"box":[10,0,34,12]}]},{"type":"truefalse","id":"d2-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Krak ha una spada.","en":"Krak has a sword.","answer":false,"why":{"it":"Falso! Ha un'idea.","en":"False! He has an idea: a sheep full of sulphur."},"sourceId":"usc-wawel"},{"it":"Il drago di Beowulf dorme sopra un tesoro.","en":"Beowulf's dragon sleeps on a treasure.","answer":true,"why":{"it":"Vero!","en":"True: until someone takes a gold cup."},"sourceId":"beowulf-gummere"},{"it":"Il drago di Cracovia è esploso.","en":"The dragon of Kraków exploded.","answer":true,"why":{"it":"Vero!","en":"True: it drank too much water."},"sourceId":"usc-wawel"}]},{"type":"exercise","ex":{"id":"d2a-recall-cavaliere","kind":"vocab","mode":"recall","en":"knight","answer":"cavaliere","alt":["il cavaliere"],"tags":["vocab:cavaliere"],"hint":"C'è un ___.","explain":"Il cavaliere."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "c'era":{
     "lemma":"esserci",
     "en":"there was",
     "pos":"verb",
     "infl":"imperfetto"
    },
    "una volta":{
     "lemma":"una volta",
     "en":"once",
     "pos":"phrase",
     "role":"«c'era una volta» = once upon a time"
    },
    "volta":{
     "lemma":"volta",
     "en":"time (occasion)",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ai":{
     "lemma":"a + i",
     "en":"at the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "piedi":{
     "lemma":"piede",
     "en":"feet",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«ai piedi di» = at the foot of"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "collina":{
     "lemma":"collina",
     "en":"hill",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "wawel":{
     "lemma":"Wawel",
     "en":"Wawel",
     "pos":"proper noun",
     "role":"the hill in Kraków"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "cavalieri":{
     "lemma":"cavaliere",
     "en":"knights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sono partiti":{
     "lemma":"partire",
     "en":"set off",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine plural"
    },
    "partiti":{
     "lemma":"partire",
     "en":"set off",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "per":{
     "lemma":"per",
     "en":"(in order) to",
     "pos":"preposition"
    },
    "ucciderlo":{
     "lemma":"uccidere + lo",
     "en":"to kill it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"lo sticks to the infinitive"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"nobody",
     "pos":"pronoun"
    },
    "ce l'ha fatta":{
     "lemma":"farcela",
     "en":"managed",
     "pos":"verb",
     "infl":"passato prossimo",
     "role":"«ce l'ha fatta» = he/she managed"
    },
    "ce":{
     "lemma":"ce",
     "en":"(part of «farcela»)",
     "pos":"particle"
    },
    "l'ha":{
     "lemma":"lo + ha",
     "en":"has (it)",
     "pos":"pronoun + verb"
    },
    "fatta":{
     "lemma":"fare",
     "en":"done, made",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "è arrivato":{
     "lemma":"arrivare",
     "en":"arrived, came along",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "arrivato":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle"
    },
    "krak":{
     "lemma":"Krak",
     "en":"Krak",
     "pos":"proper noun"
    },
    "povero":{
     "lemma":"povero",
     "en":"poor",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "apprendista":{
     "lemma":"apprendista",
     "en":"apprentice",
     "pos":"noun",
     "infl":"singular"
    },
    "calzolaio":{
     "lemma":"calzolaio",
     "en":"shoemaker",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "spada":{
     "lemma":"spada",
     "en":"sword",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cavallo":{
     "lemma":"cavallo",
     "en":"horse",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "un'idea":{
     "lemma":"una + idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "che cosa":{
     "lemma":"che cosa",
     "en":"what",
     "pos":"pronoun"
    },
    "ha fatto":{
     "lemma":"fare",
     "en":"did",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "cantato":{
     "lemma":"cantare",
     "en":"sung",
     "pos":"verb",
     "infl":"past participle"
    },
    "canzone":{
     "lemma":"canzone",
     "en":"song",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "riempito":{
     "lemma":"riempire",
     "en":"filled, stuffed",
     "pos":"verb",
     "infl":"past participle"
    },
    "pecora":{
     "lemma":"pecora",
     "en":"sheep",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "zolfo":{
     "lemma":"zolfo",
     "en":"sulphur",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "costruito":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"past participle"
    },
    "trappola":{
     "lemma":"trappola",
     "en":"trap",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"huge",
     "pos":"adjective",
     "infl":"singular"
    },
    "cucita":{
     "lemma":"cucire",
     "en":"sewn",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "mangiata":{
     "lemma":"mangiare",
     "en":"eaten",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"agrees with «la» (the sheep)"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started",
     "pos":"verb",
     "infl":"past participle"
    },
    "bruciare":{
     "lemma":"bruciare",
     "en":"burn",
     "pos":"verb",
     "infl":"infinitive"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "ha bevuto":{
     "lemma":"bere",
     "en":"drank",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "bevuto":{
     "lemma":"bere",
     "en":"drunk",
     "pos":"verb",
     "infl":"past participle"
    },
    "tanta":{
     "lemma":"tanto",
     "en":"so much",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«tanta … che» = so much … that"
    },
    "acqua":{
     "lemma":"acqua",
     "en":"water",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "che":{
     "lemma":"che",
     "en":"that",
     "pos":"conjunction"
    },
    "è esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"past participle"
    },
    "sposato":{
     "lemma":"sposare",
     "en":"married",
     "pos":"verb",
     "infl":"past participle"
    },
    "principessa":{
     "lemma":"principessa",
     "en":"princess",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ed":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction",
     "role":"«e» before a vowel"
    },
    "è diventato":{
     "lemma":"diventare",
     "en":"became",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "diventato":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle"
    },
    "re":{
     "lemma":"re",
     "en":"king",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "sulla":{
     "lemma":"su + la",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "è diventata":{
     "lemma":"diventare",
     "en":"became",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person feminine singular",
     "role":"-a: la città is feminine"
    },
    "diventata":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "cracovia":{
     "lemma":"Cracovia",
     "en":"Kraków",
     "pos":"proper noun"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "dal":{
     "lemma":"da + il",
     "en":"at the (place of)",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«dal calzolaio» = at the shoemaker's"
    },
    "si dice":{
     "lemma":"dire",
     "en":"you say",
     "pos":"verb",
     "infl":"impersonal"
    },
    "buongiorno":{
     "lemma":"buongiorno",
     "en":"good morning",
     "pos":"interjection"
    },
    "può":{
     "lemma":"potere",
     "en":"can (you, formal)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "riparare":{
     "lemma":"riparare",
     "en":"fix, repair",
     "pos":"verb",
     "infl":"infinitive"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "scarpe":{
     "lemma":"scarpa",
     "en":"shoes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"adverb"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "pronte":{
     "lemma":"pronto",
     "en":"ready",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "beowulf":{
     "lemma":"Beowulf",
     "en":"Beowulf",
     "pos":"proper noun"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "poema":{
     "lemma":"poema",
     "en":"poem",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"-a but masculine: il poema"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb"
    },
    "antico":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "inglese":{
     "lemma":"inglese",
     "en":"English",
     "pos":"noun / adjective",
     "infl":"singular"
    },
    "verso":{
     "lemma":"verso",
     "en":"towards",
     "pos":"preposition"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"sleeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"under",
     "pos":"preposition"
    },
    "terra":{
     "lemma":"terra",
     "en":"ground, earth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top of, above",
     "pos":"preposition"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qualcuno":{
     "lemma":"qualcuno",
     "en":"someone",
     "pos":"pronoun"
    },
    "entra":{
     "lemma":"entrare",
     "en":"comes in",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "prende":{
     "lemma":"prendere",
     "en":"takes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "coppa":{
     "lemma":"coppa",
     "en":"cup",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "d'oro":{
     "lemma":"di + oro",
     "en":"(made) of gold",
     "pos":"preposition + noun"
    },
    "si è svegliato":{
     "lemma":"svegliarsi",
     "en":"woke up",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "svegliato":{
     "lemma":"svegliarsi",
     "en":"woken up",
     "pos":"verb",
     "infl":"past participle"
    },
    "si":{
     "lemma":"si",
     "en":"(himself / itself)",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "furioso":{
     "lemma":"furioso",
     "en":"furious",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nuovo":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dolore":{
     "lemma":"dolore",
     "en":"pain, grief",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "è cominciato":{
     "lemma":"cominciare",
     "en":"began",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "pittori":{
     "lemma":"pittore",
     "en":"painters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "hanno dipinto":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural"
    },
    "dipinto":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "quadro":{
     "lemma":"quadro",
     "en":"painting, picture",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"by the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "pittore":{
     "lemma":"pittore",
     "en":"painter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fiorentino":{
     "lemma":"fiorentino",
     "en":"Florentine, from Florence",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "paolo":{
     "lemma":"Paolo",
     "en":"Paolo",
     "pos":"proper noun"
    },
    "uccello":{
     "lemma":"Uccello",
     "en":"Uccello",
     "pos":"proper noun",
     "role":"also a word: «uccello» = bird"
    },
    "guardalo":{
     "lemma":"guardare + lo",
     "en":"look at it",
     "pos":"verb + pronoun",
     "infl":"imperative, tu"
    },
    "bene":{
     "lemma":"bene",
     "en":"well, closely",
     "pos":"adverb"
    },
    "chi":{
     "lemma":"chi",
     "en":"who",
     "pos":"pronoun"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "cavaliere":{
     "lemma":"cavaliere",
     "en":"knight",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "san":{
     "lemma":"santo",
     "en":"Saint",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«San» before a name: San Giorgio"
    },
    "giorgio":{
     "lemma":"Giorgio",
     "en":"George",
     "pos":"proper noun"
    },
    "verde":{
     "lemma":"verde",
     "en":"green",
     "pos":"adjective",
     "infl":"singular"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "ali":{
     "lemma":"ala",
     "en":"wings",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'ala, le ali"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"look (at)",
     "pos":"verb",
     "infl":"imperative, tu"
    },
    "scena":{
     "lemma":"scena",
     "en":"scene",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "c'era una volta":{
     "lemma":"esserci",
     "en":"once upon a time there was",
     "pos":"phrase",
     "infl":"imperfetto"
    },
    "abita":{
     "lemma":"abitare",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mangia":{
     "lemma":"mangiare",
     "en":"eats",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "beve":{
     "lemma":"bere",
     "en":"drinks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "arrabbiato":{
     "lemma":"arrabbiato",
     "en":"angry",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "uomo":{
     "lemma":"uomo",
     "en":"man",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: gli uomini"
    },
    "sveglia":{
     "lemma":"svegliarsi",
     "en":"wakes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si sveglia»"
    }
   },
   "phrases":[
    {
     "it":"c'era una volta",
     "en":"once upon a time"
    },
    {
     "it":"ai piedi della collina",
     "en":"at the foot of the hill"
    },
    {
     "it":"ce l'ha fatta",
     "en":"he managed it"
    },
    {
     "it":"tanta acqua che",
     "en":"so much water that"
    },
    {
     "it":"può riparare…?",
     "en":"can you fix…?"
    },
    {
     "it":"quando sono pronte?",
     "en":"when will they be ready?"
    },
    {
     "it":"verso la fine",
     "en":"towards the end"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g47",
    "title":"C'era una volta, è esploso: il passato da riconoscere",
    "titleEn":"Once upon a time, it exploded: past forms to recognise",
    "slides":[
     {"tab":"C'era, era","title":"Story openers","sub":"Stories about the past use a few forms again and again. You don't need to build them yet: just recognise them. C'era = there was. Era = was.","examples":[{"it":"{C'era una volta} un drago.","en":"Once upon a time there was a dragon."},{"it":"Il drago {era} furioso.","en":"The dragon was furious."}]},
     {"tab":"È esploso, ha fatto","title":"What happened","sub":"Two words: a form of essere or avere + a past form in -ato, -uto, -ito (or irregular). È esploso, è nato, ha fatto, ha mangiato.","examples":[{"it":"Il drago {è esploso}!","en":"The dragon exploded!"},{"it":"Krak {ha avuto} un'idea.","en":"Krak had an idea."},{"it":"Che cosa {ha fatto} Krak?","en":"What did Krak do?"}],"fox":"Spot the pair: è / ha + a word ending in -to. That's the past!"}
    ],
    "more":["Ho mangiato = I ate. Sono andato = I went. You'll build these properly at A2."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g03","title":"Abita, mangia, guarda: i verbi in -are","titleEn":"Lives, eats, looks: -are verbs","slides":[{"tab":"-o, -i, -a","title":"Present of -are verbs","sub":"Abitare: abito, abiti, abita, abitiamo, abitate, abitano. The ending tells you who: no need for io, tu, lui.","examples":[{"it":"Il drago {abita} sotto una collina.","en":"The dragon lives under a hill."},{"it":"Il drago {mangia} la pecora.","en":"The dragon eats the sheep."},{"it":"Io {abito} a Milano.","en":"I live in Milan."}]}],"more":["Mangiare: io mangio, tu mangi (one i)."]},
     "exercises":[{"id":"d2a-pk3-abita","kind":"vocab","mode":"gap","sentence":"Il drago ___ sotto una collina. (abitare)","en":"The dragon lives under a hill.","answer":"abita","tags":["grammar:g03"],"hint":"Lui: -a.","explain":"Abita."},{"id":"d2a-pk3-abito","kind":"vocab","mode":"gap","sentence":"Io ___ a Roma. (abitare)","en":"I live in Rome.","answer":"abito","tags":["grammar:g03"],"hint":"Io: -o.","explain":"Abito."},{"id":"d2a-pk3-mangiamo","kind":"sounds","a":"Noi mangiamo la pizza.","b":"Noi mangia la pizza.","correct":0,"en":"We eat pizza.","tags":["grammar:g03","vocab:pizza"],"hint":"Noi: -iamo.","why":"Noi mangiamo.","explain":"Mangiamo."}]
    },
    {
     "grammar":{"stepId":"g02","title":"Ha un'idea, è arrabbiato: essere e avere","titleEn":"He has an idea, it's angry: essere and avere","slides":[{"tab":"Sono, ho","title":"To be and to have","sub":"Essere: sono, sei, è, siamo, siete, sono. Avere: ho, hai, ha, abbiamo, avete, hanno.","examples":[{"it":"Krak {ha} un'idea.","en":"Krak has an idea."},{"it":"Il drago {è} arrabbiato.","en":"The dragon is angry."},{"it":"{Ho} fame!","en":"I'm hungry! (literally: I have hunger)"}]}],"more":["Avere for age: ho vent'anni = I'm twenty."]},
     "exercises":[{"id":"d2a-pk2-ha","kind":"vocab","mode":"gap","sentence":"Krak non ___ una spada. (avere)","en":"Krak hasn't got a sword.","answer":"ha","tags":["grammar:g02"],"hint":"Lui.","explain":"Ha."},{"id":"d2a-pk2-e","kind":"vocab","mode":"gap","sentence":"Il drago ___ arrabbiato. (essere)","en":"The dragon is angry.","answer":"è","alt":["e'"],"tags":["grammar:g02"],"hint":"Lui.","explain":"È."},{"id":"d2a-pk2-fame","kind":"build","en":"I'm hungry!","tiles":["Ho","fame!"],"extra":["Sono","È"],"tags":["grammar:g02","phrase:food"],"hint":"Avere.","explain":"Ho fame!"}]
    }
   ],
   "practice1":[
    {
     "id":"d2a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g47"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d2a-gap-cera",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ una volta un re.",
     "en":"Once upon a time there was a king.",
     "answer":"C'era",
     "alt":["c'era","C’era"],
     "tags":["grammar:g47"],
     "hint":"There was.",
     "explain":"C'era una volta."
    },
    {
     "id":"d2a-gap-esploso",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il drago è ___!",
     "en":"The dragon exploded!",
     "answer":"esploso",
     "tags":["grammar:g47"],
     "hint":"Boom!",
     "explain":"È esploso."
    },
    {
     "id":"d2a-sounds-fatto",
     "kind":"sounds",
     "a":"Che cosa ha fatto Krak?",
     "b":"Che cosa è fatto Krak?",
     "correct":0,
     "en":"What did Krak do?",
     "tags":["grammar:g47"],
     "hint":"Fare: ha fatto.",
     "why":"Ha fatto.",
     "explain":"Ha fatto."
    },
    {
     "id":"d2a-gap-riparare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Può ___ queste scarpe?",
     "en":"Can you fix these shoes?",
     "answer":"riparare",
     "tags":["phrase:repair"],
     "hint":"To fix.",
     "explain":"Riparare."
    }
   ],
   "practice2":[
    {
     "id":"d2a-listen-esploso",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a5",
     "gapped":"Poi il drago è ___!",
     "answer":"esploso",
     "tags":["grammar:g47","story:part1"],
     "hint":"Boom!",
     "explain":"È esploso."
    },
    {
     "id":"d2a-recall-acqua",
     "kind":"vocab",
     "mode":"recall",
     "en":"water",
     "answer":"acqua",
     "alt":["l'acqua"],
     "tags":["vocab:acqua"],
     "hint":"Beve tanta ___.",
     "explain":"L'acqua."
    },
    {
     "id":"d2a-recall-scarpe",
     "kind":"vocab",
     "mode":"recall",
     "en":"shoes",
     "answer":"scarpe",
     "alt":["le scarpe"],
     "tags":["vocab:scarpa"],
     "hint":"Può riparare queste ___?",
     "explain":"Le scarpe."
    }
   ],
   "makeItYours":{
    "prompt":"La mia fiaba",
    "en":"My fairy tale",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Chi","it":"un povero pastore","en":"a poor shepherd"},
     {"group":"Chi","it":"una principessa coraggiosa","en":"a brave princess"},
     {"group":"Chi","it":"un cavaliere pigro","en":"a lazy knight"},
     {"group":"Che cosa è successo","it":"è arrivato","en":"arrived"},
     {"group":"Che cosa è successo","it":"è scappato","en":"ran away"},
     {"group":"Che cosa è successo","it":"è diventato re","en":"became king"},
     {"group":"La fine","it":"e vissero felici e contenti","en":"and they lived happily ever after"},
     {"group":"La fine","it":"il drago è tornato a dormire","en":"the dragon went back to sleep"}
    ],
    "starter":"C'era una volta…",
    "minWords":10,
    "lessonWords":["c'era","una volta","è esploso","abita","drago"],
    "example":"C'era una volta una principessa. Abita in un castello. Un giorno arriva un drago. Il drago ha mangiato una pizza. Alla fine tutti sono felici.",
    "speaking":{
     "prompt":"Racconta la tua fiaba a voce.",
     "en":"Tell your fairy tale out loud."
    },
    "frames":[
     {"it":"C'era una volta ___.","en":"Once upon a time there was ….","options":[["un drago|a dragon","una principessa|a princess","un calzolaio|a shoemaker"]]},
     {"it":"Abita ___.","en":"He or she lives ….","options":[["in un castello|in a castle","sotto una collina|under a hill","a Cracovia|in Kraków"]]},
     {"it":"Un giorno ___ un drago.","en":"One day a dragon ….","options":[["!arriva|arrives","arrivano|arrive","arrivo|arrive"]],"ask":["arrivare"],"why":["one dragon = lui: arriva."]},
     {"it":"Il cavaliere ___ una spada.","en":"The knight … a sword.","options":[["!ha|has","è|is","hanno|have"]],"ask":["avere"],"why":["il cavaliere = lui: ha."]},
     {"it":"Il drago ___!","en":"The dragon …!","options":[["!è scappato|ran away","ha scappato|ran away","è scappata|ran away"]],"why":["scappare goes with essere, and il drago is masculine: è scappato."]},
     {"it":"Alla fine ___.","en":"In the end ….","options":[["tutti sono felici|everyone is happy","il drago dorme|the dragon sleeps"]]}
    ],
    "blocks":[
     {"type":"words","id":"draghi/europei@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il professore e il drago",
    "titleEn":"The professor and the dragon",
    "fact":"Tolkien studiava il «Beowulf». Nel «Beowulf» e nello «Hobbit» un ladro prende una coppa d'oro, e il drago si sveglia!",
    "factEn":"Tolkien was a Beowulf scholar who read Old English and Icelandic. In both Beowulf and The Hobbit the same thing happens: a thief takes a gold cup from the hoard, and the dragon wakes up. That's how Smaug was born!",
    "imageId":"beowulf",
    "sourceIds":["smith-smaug"],
    "kind":"fact",
    "tags":["dragons","books"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Cracovia, Inghilterra, Firenze",
    "era":"Medioevo"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  }
 },
 "asiatici":{
  "journey":{
   "id":"draghi/asiatici@A2",
   "lessonKey":"draghi/asiatici",
   "level":"A2",
   "minutes":20,
   "title":"I draghi asiatici",
   "titleEn":"Asian Dragons",
   "labels":{
    "hook":"La Cina dei draghi",
    "practice1":"L'imperfetto",
    "practice2":"Ripasso: i draghi della Cina"
   },
   "hook":{
    "question":"In Cina un drago bussa alla tua porta. È una buona o una cattiva notizia?",
    "en":"In China a dragon knocks on your door. Is it good news or bad news?",
    "imageId":"long",
    "prediction":{
     "options":[{"it":"Buona: porta fortuna","en":"Good: it brings luck"},{"it":"Cattiva: sputa fuoco","en":"Bad: it breathes fire"},{"it":"Dipende dal tempo","en":"It depends on the weather"}],
     "answer":"Mostly good: in China the dragon is a symbol of power and luck, and it brings the rain (though also floods and storms)."
    },
    "warmup":[
     {"it":"la pioggia","en":"rain"},
     {"it":"il cielo","en":"sky"},
     {"it":"l'imperatore","en":"emperor"},
     {"it":"la barca","en":"boat"},
     {"it":"pensava","en":"he/she thought"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Here the dragon is not the villain. It's the one who waters your rice."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Take the infinitive, drop -re, add -va (or -vano): pensare → pensava."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what did people believe when you were a child?"
    },
    "end":{
     "expression":"wink",
     "text":"Nine dragon sons, each with a job. Even dragons have a family business."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'acqua e il cielo",
     "title":"Il drago della pioggia",
     "titleEn":"The rain dragon",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"In Cina il drago non {era} un mostro: {era} un signore dell'acqua e del cielo.","en":"In China the dragon wasn't a monster: it was a lord of water and sky."},{"id":"a2","it":"La gente {pensava} che i draghi controllavano il tempo.","en":"People thought dragons controlled the weather."},{"id":"a3","it":"Portavano la pioggia, ma anche le alluvioni e le tempeste.","en":"They brought rain, but also floods and storms.","gap":{"id":"gp-draghi-asiatici-A2","answer":"la","options":["la","il","lo"]}},{"id":"a4","it":"Per questo la gente {costruiva} templi per i draghi, come il tempio Qinglong, vicino a Xi'an.","en":"That's why people built temples for dragons, like the Qinglong Temple, near Xi'an."}]},{"type":"reveal","id":"d3-reveal-tianlong","q":"Il Tianlong era un drago speciale. Dove viveva?","en":"The Tianlong was a special dragon. Where did it live?","options":[{"it":"In fondo al mare","en":"At the bottom of the sea"},{"it":"Tra le nuvole","en":"Among the clouds","correct":true},{"it":"In una grotta","en":"In a cave"}],"reveal":{"it":"Tra le nuvole: è il «drago celeste», e proteggeva il cielo.","en":"Among the clouds: it's the «celestial dragon», and it guarded heaven.","sourceId":"ifl-cultures"}},{"type":"useful","id":"d3-useful-tempo","lead":{"it":"Il drago portava la pioggia. Oggi c'è l'app del meteo!","en":"The dragon brought the rain. Today there's the weather app!"},"it":"Che tempo fa domani? Dicono che piove.","en":"What's the weather like tomorrow? They say it's going to rain.","when":"Planning a trip or a day out.","note":"Fa bel tempo = the weather's nice. Fa brutto tempo = the weather's bad."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'imperatore",
     "title":"Figli del drago",
     "titleEn":"Sons of the dragon",
     "blocks":[{"type":"image","imageId":"dragon-robe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Gli imperatori cinesi {dicevano} di discendere dai draghi.","en":"Chinese emperors claimed to descend from dragons."},{"id":"b2","it":"Fu Xi, un antico sovrano del mito, {aveva} la testa di un uomo e il corpo di un drago.","en":"Fu Xi, an ancient ruler from myth, had the head of a man and the body of a dragon."},{"id":"b3","it":"Solo l'imperatore e la sua famiglia {potevano} portare i colori del drago.","en":"Only the emperor and his family could wear the dragon's colours."}]},{"type":"quote","id":"d3-quote-lao","original":"Today I have seen Lao-tzu. He is like a Dragon!","it":"Oggi ho visto Laozi. È come un drago!","who":{"name":"Confucio","role":{"it":"filosofo cinese, dopo un incontro con Laozi","en":"Chinese philosopher, after meeting Lao-tzu"}},"work":{"title":"Sima Qian, biography of Lao-tzu (English in John Minford's «Tao Te Ching»)","author":"Sima Qian","year":"English translation 2018"},"iconId":"art-icon-sage","note":{"it":"Per Confucio, «come un drago» era un grande complimento: forte, profondo, misterioso.","en":"For Confucius, «like a dragon» was high praise: strong, deep, mysterious."},"sourceId":"lithub-lao"},{"type":"exercise","ex":{"id":"d3-gap-aveva","kind":"vocab","mode":"gap","sentence":"Fu Xi ___ il corpo di un drago. (avere)","en":"Fu Xi had the body of a dragon.","answer":"aveva","tags":["grammar:g14","story:part2"],"hint":"-ere → -eva.","explain":"Aveva."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · feste e calendario",
     "title":"L'anno del drago",
     "titleEn":"The Year of the Dragon",
     "blocks":[{"type":"image","imageId":"dragon-boat","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel calendario cinese l'anno del drago torna ogni dodici anni.","en":"In the Chinese calendar the Year of the Dragon comes back every twelve years."},{"id":"c2","it":"Il 2012, per esempio, {era} un anno del drago.","en":"2012, for example, was a Year of the Dragon."},{"id":"c3","it":"Molte famiglie {volevano} un bambino nato in quell'anno: è il segno di un futuro leader.","en":"Many families wanted a child born in that year: it's the sign of a future leader."},{"id":"c4","it":"E durante la Festa delle Barche del Drago, barche con la testa e la coda di drago fanno le gare sui fiumi.","en":"And during the Dragon Boat Festival, boats with a dragon's head and tail race on the rivers."}]},{"type":"truefalse","id":"d3-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"In Cina il drago controllava il tempo.","en":"In China the dragon controlled the weather.","answer":true,"why":{"it":"Sì: la pioggia, le alluvioni, le tempeste.","en":"Yes: rain, floods, storms."},"sourceId":"ch-facts"},{"it":"Tutti potevano portare i colori del drago.","en":"Everyone could wear the dragon's colours.","answer":false,"why":{"it":"No: solo l'imperatore e la sua famiglia.","en":"No: only the emperor and his family."},"sourceId":"ch-facts"},{"it":"L'anno del drago torna ogni dodici anni.","en":"The Year of the Dragon comes back every twelve years.","answer":true,"why":{"it":"Sì: il 2012 era un anno del drago.","en":"Yes: 2012 was one."},"sourceId":"ch-facts"}]},{"type":"exercise","ex":{"id":"d3-recall-pioggia","kind":"vocab","mode":"recall","en":"rain","answer":"pioggia","alt":["la pioggia"],"tags":["vocab:pioggia"],"hint":"Il drago portava la ___.","explain":"La pioggia. «Piove» = it's raining."}}]
    }
   ],
   "annotations":{
    "2012":{
     "lemma":"2012",
     "en":"2012",
     "pos":"number",
     "role":"«il duemiladodici»"
    },
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "signore":{
     "lemma":"signore",
     "en":"lord, master",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"also «sir», «gentleman»"
    },
    "dell'acqua":{
     "lemma":"di + l' + acqua",
     "en":"of the water",
     "pos":"preposition + article + noun"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "cielo":{
     "lemma":"cielo",
     "en":"sky, heaven",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular"
    },
    "pensava":{
     "lemma":"pensare",
     "en":"thought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "che":{
     "lemma":"che",
     "en":"that",
     "pos":"conjunction"
    },
    "i":{
     "lemma":"i",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "controllavano":{
     "lemma":"controllare",
     "en":"controlled",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"weather; time",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "portavano":{
     "lemma":"portare",
     "en":"brought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pioggia":{
     "lemma":"pioggia",
     "en":"rain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "anche":{
     "lemma":"anche",
     "en":"also",
     "pos":"adverb"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "alluvioni":{
     "lemma":"alluvione",
     "en":"floods",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "tempeste":{
     "lemma":"tempesta",
     "en":"storms",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "per questo":{
     "lemma":"per questo",
     "en":"that's why",
     "pos":"phrase"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"pronoun",
     "infl":"masculine singular"
    },
    "costruiva":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "templi":{
     "lemma":"tempio",
     "en":"temples",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"irregular: il tempio, i templi"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"adverb"
    },
    "tempio":{
     "lemma":"tempio",
     "en":"temple",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qinglong":{
     "lemma":"Qinglong",
     "en":"Qinglong",
     "pos":"proper noun",
     "role":"«green dragon»"
    },
    "vicino":{
     "lemma":"vicino",
     "en":"near",
     "pos":"adverb",
     "role":"«vicino a» = near"
    },
    "a":{
     "lemma":"a",
     "en":"to, at",
     "pos":"preposition"
    },
    "xi'":{
     "lemma":"Xi'an",
     "en":"Xi'an",
     "pos":"proper noun",
     "role":"a city in China"
    },
    "an":{
     "lemma":"Xi'an",
     "en":"(Xi')an",
     "pos":"proper noun",
     "role":"«Xi'an», a city in China"
    },
    "quell'":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular, before a vowel"
    },
    "tianlong":{
     "lemma":"Tianlong",
     "en":"Tianlong",
     "pos":"proper noun",
     "role":"«celestial dragon»"
    },
    "speciale":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"singular"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "viveva":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "fondo":{
     "lemma":"fondo",
     "en":"bottom",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in fondo a» = at the bottom of"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "mare":{
     "lemma":"mare",
     "en":"sea",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tra":{
     "lemma":"tra",
     "en":"among, between",
     "pos":"preposition"
    },
    "nuvole":{
     "lemma":"nuvola",
     "en":"clouds",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "grotta":{
     "lemma":"grotta",
     "en":"cave",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "celeste":{
     "lemma":"celeste",
     "en":"celestial, heavenly",
     "pos":"adjective",
     "infl":"singular",
     "role":"also «sky blue»"
    },
    "proteggeva":{
     "lemma":"proteggere",
     "en":"protected, guarded",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "app":{
     "lemma":"app",
     "en":"app",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "meteo":{
     "lemma":"meteo",
     "en":"weather forecast",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "che tempo fa":{
     "lemma":"fare",
     "en":"what's the weather like",
     "pos":"phrase"
    },
    "fa":{
     "lemma":"fare",
     "en":"makes, does",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«fa bel tempo» = the weather's nice"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "dicono":{
     "lemma":"dire",
     "en":"they say",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "piove":{
     "lemma":"piovere",
     "en":"it rains, it's raining",
     "pos":"verb",
     "infl":"presente, impersonal"
    },
    "gli":{
     "lemma":"gli",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "imperatori":{
     "lemma":"imperatore",
     "en":"emperors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinesi":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"plural"
    },
    "dicevano":{
     "lemma":"dire",
     "en":"said, claimed",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "di":{
     "lemma":"di",
     "en":"to; of",
     "pos":"preposition"
    },
    "discendere":{
     "lemma":"discendere",
     "en":"descend",
     "pos":"verb",
     "infl":"infinitive"
    },
    "dai":{
     "lemma":"da + i",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fu xi":{
     "lemma":"Fu Xi",
     "en":"Fu Xi",
     "pos":"proper noun",
     "role":"a ruler from Chinese myth"
    },
    "fu":{
     "lemma":"Fu",
     "en":"Fu",
     "pos":"proper noun",
     "role":"«Fu Xi»"
    },
    "xi":{
     "lemma":"Xi",
     "en":"Xi",
     "pos":"proper noun",
     "role":"«Fu Xi»"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "sovrano":{
     "lemma":"sovrano",
     "en":"ruler, sovereign",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mito":{
     "lemma":"mito",
     "en":"myth",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "testa":{
     "lemma":"testa",
     "en":"head",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "uomo":{
     "lemma":"uomo",
     "en":"man",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "corpo":{
     "lemma":"corpo",
     "en":"body",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "l'imperatore":{
     "lemma":"lo + imperatore",
     "en":"the emperor",
     "pos":"article + noun",
     "infl":"masculine singular"
    },
    "imperatore":{
     "lemma":"imperatore",
     "en":"emperor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sua":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "portare":{
     "lemma":"portare",
     "en":"wear; bring",
     "pos":"verb",
     "infl":"infinitive"
    },
    "colori":{
     "lemma":"colore",
     "en":"colours",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "ho visto":{
     "lemma":"vedere",
     "en":"I have seen",
     "pos":"verb",
     "infl":"passato prossimo, 1st person singular"
    },
    "visto":{
     "lemma":"vedere",
     "en":"seen",
     "pos":"verb",
     "infl":"past participle"
    },
    "laozi":{
     "lemma":"Laozi",
     "en":"Lao-tzu",
     "pos":"proper noun",
     "role":"Chinese thinker"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "confucio":{
     "lemma":"Confucio",
     "en":"Confucius",
     "pos":"proper noun"
    },
    "filosofo":{
     "lemma":"filosofo",
     "en":"philosopher",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "calendario":{
     "lemma":"calendario",
     "en":"calendar",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cinese":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"singular"
    },
    "torna":{
     "lemma":"tornare",
     "en":"comes back",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"every",
     "pos":"adjective",
     "infl":"invariable"
    },
    "dodici":{
     "lemma":"dodici",
     "en":"twelve",
     "pos":"number"
    },
    "esempio":{
     "lemma":"esempio",
     "en":"example",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«per esempio» = for example"
    },
    "molte":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "famiglie":{
     "lemma":"famiglia",
     "en":"families",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child, baby",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle"
    },
    "quell'anno":{
     "lemma":"quello + anno",
     "en":"that year",
     "pos":"adjective + noun",
     "infl":"masculine singular"
    },
    "segno":{
     "lemma":"segno",
     "en":"sign",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "futuro":{
     "lemma":"futuro",
     "en":"future",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "leader":{
     "lemma":"leader",
     "en":"leader",
     "pos":"noun",
     "infl":"English word, invariable"
    },
    "durante":{
     "lemma":"durante",
     "en":"during",
     "pos":"preposition"
    },
    "festa":{
     "lemma":"festa",
     "en":"festival, party",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "barche":{
     "lemma":"barca",
     "en":"boats",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "coda":{
     "lemma":"coda",
     "en":"tail",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fanno":{
     "lemma":"fare",
     "en":"do, make",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«fanno le gare» = they race"
    },
    "gare":{
     "lemma":"gara",
     "en":"races",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sui":{
     "lemma":"su + i",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fiumi":{
     "lemma":"fiume",
     "en":"rivers",
     "pos":"noun",
     "infl":"masculine plural"
    }
   },
   "phrases":[
    {
     "it":"per questo",
     "en":"that's why"
    },
    {
     "it":"vicino a",
     "en":"near"
    },
    {
     "it":"che tempo fa?",
     "en":"what's the weather like?"
    },
    {
     "it":"per esempio",
     "en":"for example"
    },
    {
     "it":"ogni dodici anni",
     "en":"every twelve years"
    },
    {
     "it":"fare una gara",
     "en":"to race"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g14",
    "title":"Pensava, portavano, viveva: l'imperfetto",
    "titleEn":"Thought, brought, lived: the imperfect",
    "slides":[
     {"tab":"Com'era","title":"How things were, what people used to believe","sub":"The imperfetto describes situations, beliefs and habits in the past. -are → -avo, -ere → -evo, -ire → -ivo. Third person: pensava, viveva; plural: pensavano, vivevano.","columns":[{"head":"-are","rows":[{"left":"lui/lei","it":"pens{ava}"},{"left":"loro","it":"port{avano}"}]},{"head":"-ere","accent":true,"rows":[{"left":"lui/lei","it":"viv{eva}"},{"left":"loro","it":"vol{evano}"}]},{"head":"-ire","rows":[{"left":"lui/lei","it":"dorm{iva}"},{"left":"loro","it":"dorm{ivano}"}]}],"examples":[{"it":"La gente {pensava} che i draghi controllavano il tempo.","en":"People thought dragons controlled the weather."},{"it":"Il Tianlong {viveva} tra le nuvole.","en":"The Tianlong lived among the clouds."}]},
     {"tab":"Irregolari","title":"Essere, dire, fare","sub":"Essere: ero, eri, era… Dire: dicevo, dicevi, diceva… Fare: facevo, facevi, faceva…","examples":[{"it":"Il drago {era} un signore dell'acqua.","en":"The dragon was a lord of water."},{"it":"Gli imperatori {dicevano} di discendere dai draghi.","en":"Emperors claimed to descend from dragons."}],"fox":"Childhood memories love the imperfetto: da piccolo giocavo, mangiavo, dormivo…"}
    ],
    "more":["Avere is regular: avevo, avevi, aveva, avevamo, avevate, avevano."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g15","title":"Era, ho visto: passato prossimo o imperfetto?","titleEn":"It was, I have seen: passato prossimo or imperfect?","slides":[{"tab":"Scena o evento?","title":"Scene or event","sub":"Imperfetto for the background, passato prossimo for what happened once.","examples":[{"it":"Il 2012 {era} un anno del drago.","en":"2012 was a Year of the Dragon. (a description)"},{"it":"Oggi {ho visto} Laozi.","en":"Today I have seen Lao-tzu. (an event)"},{"it":"Mentre {pioveva}, {è arrivato} un drago.","en":"While it was raining, a dragon arrived."}]}],"more":["Mentre + imperfetto: mentre dormivo, mentre pioveva."]},
     "exercises":[{"id":"d3-pk15-pioveva","kind":"vocab","mode":"gap","sentence":"Mentre ___, è arrivato un drago. (piovere)","en":"While it was raining, a dragon arrived.","answer":"pioveva","tags":["grammar:g15"],"hint":"Background: imperfetto.","explain":"Pioveva."},{"id":"d3-pk15-visto","kind":"vocab","mode":"gap","sentence":"Oggi ho ___ Laozi. (vedere)","en":"Today I have seen Lao-tzu.","answer":"visto","tags":["grammar:g15"],"hint":"Event: passato prossimo.","explain":"Ho visto."},{"id":"d3-pk15-dormivo","kind":"sounds","a":"Dormivo quando è suonato il telefono.","b":"Ho dormito quando suonava il telefono.","correct":0,"en":"I was sleeping when the phone rang.","tags":["grammar:g15"],"hint":"Background: dormivo.","why":"Dormivo (scene) + è suonato (event).","explain":"Dormivo… è suonato."}]
    },
    {
     "grammar":{"stepId":"g48","title":"Delle barche, del tè: il partitivo","titleEn":"Some boats, some tea: the partitive","slides":[{"tab":"Del, della, dei","title":"Some, any","sub":"Di + article = some: del tè, della pioggia, dei draghi, delle barche. For things you can't count: un po' di (un po' di pioggia).","examples":[{"it":"Ci sono {delle} barche con la testa di drago.","en":"There are some boats with a dragon's head."},{"it":"Vorrei {del} tè verde, per favore.","en":"I'd like some green tea, please."},{"it":"Domani c'è {un po' di} pioggia.","en":"Tomorrow there's a bit of rain."}]}],"more":["In negatives you drop it: non ho tè."]},
     "exercises":[{"id":"d3-pk48-del","kind":"vocab","mode":"gap","sentence":"Vorrei ___ tè verde, per favore.","en":"I'd like some green tea, please.","answer":"del","tags":["grammar:g48","phrase:cafe"],"hint":"Il tè.","explain":"Del tè."},{"id":"d3-pk48-delle","kind":"vocab","mode":"gap","sentence":"Ci sono ___ barche sul fiume.","en":"There are some boats on the river.","answer":"delle","tags":["grammar:g48"],"hint":"Le barche.","explain":"Delle barche."},{"id":"d3-pk48-po","kind":"build","en":"A bit of water, please.","tiles":["Un","po'","di","acqua,","per","favore"],"extra":["della","del"],"tags":["grammar:g48","vocab:acqua"],"hint":"Un po' di…","explain":"Un po' di acqua."}]
    }
   ],
   "practice1":[
    {
     "id":"d3-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d3-gap-pensava",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La gente ___ che i draghi portavano la pioggia. (pensare)",
     "en":"People thought dragons brought the rain.",
     "answer":"pensava",
     "tags":["grammar:g14"],
     "hint":"La gente: singular.",
     "explain":"Pensava."
    },
    {
     "id":"d3-gap-viveva",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il Tianlong ___ tra le nuvole. (vivere)",
     "en":"The Tianlong lived among the clouds.",
     "answer":"viveva",
     "tags":["grammar:g14"],
     "hint":"-ere → -eva.",
     "explain":"Viveva."
    },
    {
     "id":"d3-sounds-ero",
     "kind":"sounds",
     "a":"Da piccola ero molto curiosa.",
     "b":"Da piccola sono stata molto curiosa sempre.",
     "correct":0,
     "en":"As a little girl I was very curious.",
     "tags":["grammar:g14"],
     "hint":"A description: imperfetto.",
     "why":"Ero.",
     "explain":"Ero."
    },
    {
     "id":"d3-build-potevano",
     "kind":"build",
     "en":"Only the emperor could wear those colours.",
     "tiles":["Solo","l'imperatore","poteva","portare","quei","colori"],
     "extra":["potevano","può"],
     "tags":["grammar:g14","story:part2"],
     "hint":"One person: poteva.",
     "explain":"Poteva."
    },
    {
     "id":"d3-gap-tempo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che ___ fa domani?",
     "en":"What's the weather like tomorrow?",
     "answer":"tempo",
     "tags":["phrase:weather"],
     "hint":"Weather.",
     "explain":"Che tempo fa?"
    }
   ],
   "practice2":[
    {
     "id":"d3-listen-pensava",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a2",
     "gapped":"La gente ___ che i draghi controllavano il tempo.",
     "answer":"pensava",
     "tags":["grammar:g14","story:part1"],
     "hint":"Thought.",
     "explain":"Pensava."
    },
    {
     "id":"d3-recall-cielo",
     "kind":"vocab",
     "mode":"recall",
     "en":"sky",
     "answer":"cielo",
     "alt":["il cielo"],
     "tags":["vocab:cielo"],
     "hint":"Il drago dell'acqua e del ___.",
     "explain":"Il cielo."
    },
    {
     "id":"d3-recall-domani",
     "kind":"vocab",
     "mode":"recall",
     "en":"tomorrow",
     "answer":"domani",
     "tags":["vocab:domani"],
     "hint":"Che tempo fa ___?",
     "explain":"Domani."
    },
    {
     "id":"d3-recall-famiglia",
     "kind":"vocab",
     "mode":"recall",
     "en":"family",
     "answer":"famiglia",
     "alt":["la famiglia"],
     "tags":["vocab:famiglia"],
     "hint":"L'imperatore e la sua ___.",
     "explain":"La famiglia."
    }
   ],
   "makeItYours":{
    "prompt":"Quando eri piccolo o piccola, che cosa pensavi? Che cosa facevi?",
    "en":"When you were little, what did you believe? What did you do?",
    "hints":["Use the imperfetto: pensavo, credevo, avevo paura di, giocavo…","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Pensavo","it":"pensavo che","en":"I thought that"},
     {"group":"Pensavo","it":"credevo nei draghi","en":"I believed in dragons"},
     {"group":"Pensavo","it":"avevo paura del buio","en":"I was afraid of the dark"},
     {"group":"Facevo","it":"giocavo in giardino","en":"I played in the garden"},
     {"group":"Facevo","it":"guardavo i cartoni","en":"I watched cartoons"},
     {"group":"Facevo","it":"leggevo le fiabe","en":"I read fairy tales"},
     {"group":"Quando","it":"ogni estate","en":"every summer"},
     {"group":"Quando","it":"la sera","en":"in the evening"}
    ],
    "starter":"Quando ero piccolo…",
    "minWords":25,
    "lessonWords":["ero","pensavo","avevo","giocavo","credevo","era","c'era"],
    "example":"Quando ero piccola pensavo che sotto il mio letto c'era un drago. Avevo paura del buio, ma la sera leggevo le fiabe con mia nonna. Ogni estate andavamo al mare e io cercavo le pietre a forma di drago.",
    "speaking":{
     "prompt":"Racconta a voce un ricordo di quando eri piccolo.",
     "en":"Tell a childhood memory out loud."
    },
    "blocks":[
     {"type":"words","id":"draghi/asiatici@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il drago nāga",
    "titleEn":"Nāga dragon",
    "fact":"I nāga sono esseri divini o semi-divini: metà umani e metà serpenti, draghi o cobra giganti. Si trovano in tutta l'Asia del Sud e del Sud-Est. Questo nāga viene da Giava, in Indonesia.",
    "factEn":"Nāgas are divine or semi-divine hybrid beings: typically half-human and half-serpent, dragons or giant cobras. They are found across South and Southeast Asia. This nāga is from Java, in Indonesia.",
    "imageId":"naga-java",
    "sourceIds":[],
    "kind":"artifact",
    "tags":["dragons"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Yogyakarta, Giava (Indonesia)",
    "era":"Dai miti a oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"draghi/asiatici@A1",
   "lessonKey":"draghi/asiatici",
   "level":"A1",
   "minutes":15,
   "title":"I draghi asiatici",
   "titleEn":"Asian Dragons",
   "labels":{
    "hook":"La Cina dei draghi",
    "practice1":"Numeri e date",
    "practice2":"Ripasso: i draghi della Cina"
   },
   "hook":{
    "question":"In Cina il drago è buono o cattivo?",
    "en":"In China, is the dragon good or bad?",
    "imageId":"long",
    "prediction":{
     "options":[{"it":"Buona: porta fortuna","en":"Good: it brings luck"},{"it":"Cattiva: sputa fuoco","en":"Bad: it breathes fire"},{"it":"Dipende dal tempo","en":"It depends on the weather"}],
     "answer":"Mostly good: in China the dragon is a symbol of power and luck, and it brings the rain (though also floods and storms)."
    },
    "warmup":[
     {"it":"la pioggia","en":"rain"},
     {"it":"il cielo","en":"sky"},
     {"it":"l'imperatore","en":"emperor"},
     {"it":"la barca","en":"boat"},
     {"it":"pensava","en":"he/she thought"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"In + the year: nel 2012. Every year has «nel» in front."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build a little card about your birthday year!"
    },
    "end":{
     "expression":"wink",
     "text":"Nine dragon sons, each with a job. Even dragons have a family business."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'acqua e il cielo",
     "title":"Il drago della pioggia",
     "titleEn":"The rain dragon",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"In Cina il drago è buono.","en":"In China the dragon is good."},{"id":"a2","it":"Il drago porta la pioggia.","en":"The dragon brings the rain.","gap":{"id":"gp-draghi-asiatici-A1","answer":"porta","options":["porta","portano","portiamo"]}},{"id":"e1","it":"Per la gente, i draghi controllano il tempo: la pioggia, ma anche le alluvioni e le tempeste. Così costruisce templi per loro, come il Tempio Qinglong vicino a Xi'an.","en":"People thought dragons controlled the weather: rain, but also floods and storms. So they built temples for them, like the Qinglong Temple near Xi'an."},{"id":"a3","it":"Il drago vive nell'acqua e nel cielo.","en":"The dragon lives in the water and in the sky."}]},{"type":"reveal","id":"d3-reveal-tianlong","q":"Il Tianlong era un drago speciale. Dove viveva?","en":"The Tianlong was a special dragon. Where did it live?","options":[{"it":"In fondo al mare","en":"At the bottom of the sea"},{"it":"Tra le nuvole","en":"Among the clouds","correct":true},{"it":"In una grotta","en":"In a cave"}],"reveal":{"it":"Tra le nuvole: è il «drago celeste», e proteggeva il cielo.","en":"Among the clouds: it's the «celestial dragon», and it guarded heaven.","sourceId":"ifl-cultures"}},{"type":"useful","id":"d3-useful-tempo","lead":{"it":"Il drago porta la pioggia…","en":"The dragon brings the rain…"},"it":"Che tempo fa oggi?","en":"What's the weather like today?","when":"Planning a trip or a day out.","note":"Fa bel tempo = it's nice. Piove = it's raining."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'imperatore",
     "title":"Figli del drago",
     "titleEn":"Sons of the dragon",
     "blocks":[{"type":"image","imageId":"dragon-robe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Gli imperatori cinesi dicono di discendere dai draghi. Fu Xi, un sovrano del mito, ha la testa di uomo e il corpo di drago.","en":"Chinese emperors claimed to descend from dragons. Fu Xi, a ruler from myth, had the head of a man and the body of a dragon."},{"id":"b1","it":"L'imperatore è il figlio del drago.","en":"The emperor is the son of the dragon."},{"id":"b2","it":"Solo lui porta i colori del drago.","en":"Only he wears the dragon's colours."}]},{"type":"quote","id":"d3-quote-lao","original":"Today I have seen Lao-tzu. He is like a Dragon!","it":"Oggi ho visto Laozi. È come un drago!","who":{"name":"Confucio","role":{"it":"filosofo cinese, dopo un incontro con Laozi","en":"Chinese philosopher, after meeting Lao-tzu"}},"work":{"title":"Sima Qian, biography of Lao-tzu (English in John Minford's «Tao Te Ching»)","author":"Sima Qian","year":"English translation 2018"},"iconId":"art-icon-sage","note":{"it":"Per Confucio, «come un drago» era un grande complimento: forte, profondo, misterioso.","en":"For Confucius, «like a dragon» was high praise: strong, deep, mysterious."},"sourceId":"lithub-lao"},{"type":"exercise","ex":{"id":"d3a-gap-figlio","kind":"vocab","mode":"gap","sentence":"L'imperatore è il ___ del drago.","en":"The emperor is the son of the dragon.","answer":"figlio","alt":["il figlio"],"tags":["vocab:figlio","story:part2"],"hint":"Son.","explain":"Il figlio, la figlia."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · feste e calendario",
     "title":"L'anno del drago",
     "titleEn":"The Year of the Dragon",
     "blocks":[{"type":"image","imageId":"dragon-boat","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"L'anno del drago torna ogni {dodici} anni.","en":"The Year of the Dragon comes back every twelve years."},{"id":"c2","it":"{Nel 2012} c'è un anno del drago.","en":"In 2012 there's a Year of the Dragon."},{"id":"e3","it":"Molte famiglie vogliono un bambino nato in quell'anno: è il segno di un futuro capo.","en":"Many families want a child born in that year: it's the sign of a future leader."},{"id":"c3","it":"Alla festa ci sono le barche del drago.","en":"At the festival there are dragon boats."},{"id":"e4","it":"Le barche hanno la testa e la coda di drago, e fanno gare sui fiumi.","en":"The boats have a dragon's head and tail, and they race on the rivers."}]},{"type":"truefalse","id":"d3-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"In Cina il drago porta la pioggia.","en":"In China the dragon brings the rain.","answer":true,"why":{"it":"Vero!","en":"True: it controlled the weather."},"sourceId":"ch-facts"},{"it":"L'anno del drago torna ogni dieci anni.","en":"The Year of the Dragon comes back every ten years.","answer":false,"why":{"it":"Falso: ogni dodici anni.","en":"False: every twelve years."},"sourceId":"ch-facts"},{"it":"Le barche del drago fanno le gare.","en":"The dragon boats race.","answer":true,"why":{"it":"Vero!","en":"True: on the rivers, during the Dragon Boat Festival."},"sourceId":"ch-facts"}]},{"type":"exercise","ex":{"id":"d3a-recall-pioggia","kind":"vocab","mode":"recall","en":"rain","answer":"pioggia","alt":["la pioggia"],"tags":["vocab:pioggia"],"hint":"Il drago porta la ___.","explain":"La pioggia."}}]
    }
   ],
   "annotations":{
    "2012":{
     "lemma":"2012",
     "en":"2012",
     "pos":"number",
     "role":"«il duemiladodici»"
    },
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "signore":{
     "lemma":"signore",
     "en":"lord, master",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"also «sir», «gentleman»"
    },
    "dell'acqua":{
     "lemma":"di + l' + acqua",
     "en":"of the water",
     "pos":"preposition + article + noun"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "cielo":{
     "lemma":"cielo",
     "en":"sky, heaven",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular"
    },
    "pensava":{
     "lemma":"pensare",
     "en":"thought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "che":{
     "lemma":"che",
     "en":"that",
     "pos":"conjunction"
    },
    "i":{
     "lemma":"i",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "controllavano":{
     "lemma":"controllare",
     "en":"controlled",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"weather; time",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "portavano":{
     "lemma":"portare",
     "en":"brought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pioggia":{
     "lemma":"pioggia",
     "en":"rain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "anche":{
     "lemma":"anche",
     "en":"also",
     "pos":"adverb"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "alluvioni":{
     "lemma":"alluvione",
     "en":"floods",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "tempeste":{
     "lemma":"tempesta",
     "en":"storms",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "per questo":{
     "lemma":"per questo",
     "en":"that's why",
     "pos":"phrase"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"pronoun",
     "infl":"masculine singular"
    },
    "costruiva":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "templi":{
     "lemma":"tempio",
     "en":"temples",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"irregular: il tempio, i templi"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"adverb"
    },
    "tempio":{
     "lemma":"tempio",
     "en":"temple",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qinglong":{
     "lemma":"Qinglong",
     "en":"Qinglong",
     "pos":"proper noun",
     "role":"«green dragon»"
    },
    "vicino":{
     "lemma":"vicino",
     "en":"near",
     "pos":"adverb",
     "role":"«vicino a» = near"
    },
    "a":{
     "lemma":"a",
     "en":"to, at",
     "pos":"preposition"
    },
    "xi'":{
     "lemma":"Xi'an",
     "en":"Xi'an",
     "pos":"proper noun",
     "role":"a city in China"
    },
    "an":{
     "lemma":"Xi'an",
     "en":"(Xi')an",
     "pos":"proper noun",
     "role":"«Xi'an», a city in China"
    },
    "quell'":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular, before a vowel"
    },
    "tianlong":{
     "lemma":"Tianlong",
     "en":"Tianlong",
     "pos":"proper noun",
     "role":"«celestial dragon»"
    },
    "speciale":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"singular"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "viveva":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "fondo":{
     "lemma":"fondo",
     "en":"bottom",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in fondo a» = at the bottom of"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the, of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "mare":{
     "lemma":"mare",
     "en":"sea",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tra":{
     "lemma":"tra",
     "en":"among, between",
     "pos":"preposition"
    },
    "nuvole":{
     "lemma":"nuvola",
     "en":"clouds",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "grotta":{
     "lemma":"grotta",
     "en":"cave",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "celeste":{
     "lemma":"celeste",
     "en":"celestial, heavenly",
     "pos":"adjective",
     "infl":"singular",
     "role":"also «sky blue»"
    },
    "proteggeva":{
     "lemma":"proteggere",
     "en":"protected, guarded",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "app":{
     "lemma":"app",
     "en":"app",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "meteo":{
     "lemma":"meteo",
     "en":"weather forecast",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "che tempo fa":{
     "lemma":"fare",
     "en":"what's the weather like",
     "pos":"phrase"
    },
    "fa":{
     "lemma":"fare",
     "en":"makes, does",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«fa bel tempo» = the weather's nice"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "dicono":{
     "lemma":"dire",
     "en":"they say",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "piove":{
     "lemma":"piovere",
     "en":"it rains, it's raining",
     "pos":"verb",
     "infl":"presente, impersonal"
    },
    "gli":{
     "lemma":"gli",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "imperatori":{
     "lemma":"imperatore",
     "en":"emperors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinesi":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"plural"
    },
    "dicevano":{
     "lemma":"dire",
     "en":"said, claimed",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "di":{
     "lemma":"di",
     "en":"to; of",
     "pos":"preposition"
    },
    "discendere":{
     "lemma":"discendere",
     "en":"descend",
     "pos":"verb",
     "infl":"infinitive"
    },
    "dai":{
     "lemma":"da + i",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fu xi":{
     "lemma":"Fu Xi",
     "en":"Fu Xi",
     "pos":"proper noun",
     "role":"a ruler from Chinese myth"
    },
    "fu":{
     "lemma":"Fu",
     "en":"Fu",
     "pos":"proper noun",
     "role":"«Fu Xi»"
    },
    "xi":{
     "lemma":"Xi",
     "en":"Xi",
     "pos":"proper noun",
     "role":"«Fu Xi»"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "sovrano":{
     "lemma":"sovrano",
     "en":"ruler, sovereign",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mito":{
     "lemma":"mito",
     "en":"myth",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "testa":{
     "lemma":"testa",
     "en":"head",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "uomo":{
     "lemma":"uomo",
     "en":"man",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "corpo":{
     "lemma":"corpo",
     "en":"body",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "l'imperatore":{
     "lemma":"lo + imperatore",
     "en":"the emperor",
     "pos":"article + noun",
     "infl":"masculine singular"
    },
    "imperatore":{
     "lemma":"imperatore",
     "en":"emperor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sua":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "portare":{
     "lemma":"portare",
     "en":"wear; bring",
     "pos":"verb",
     "infl":"infinitive"
    },
    "colori":{
     "lemma":"colore",
     "en":"colours",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "ho visto":{
     "lemma":"vedere",
     "en":"I have seen",
     "pos":"verb",
     "infl":"passato prossimo, 1st person singular"
    },
    "visto":{
     "lemma":"vedere",
     "en":"seen",
     "pos":"verb",
     "infl":"past participle"
    },
    "laozi":{
     "lemma":"Laozi",
     "en":"Lao-tzu",
     "pos":"proper noun",
     "role":"Chinese thinker"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "confucio":{
     "lemma":"Confucio",
     "en":"Confucius",
     "pos":"proper noun"
    },
    "filosofo":{
     "lemma":"filosofo",
     "en":"philosopher",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "calendario":{
     "lemma":"calendario",
     "en":"calendar",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cinese":{
     "lemma":"cinese",
     "en":"Chinese",
     "pos":"adjective",
     "infl":"singular"
    },
    "torna":{
     "lemma":"tornare",
     "en":"comes back",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"every",
     "pos":"adjective",
     "infl":"invariable"
    },
    "dodici":{
     "lemma":"dodici",
     "en":"twelve",
     "pos":"number"
    },
    "esempio":{
     "lemma":"esempio",
     "en":"example",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«per esempio» = for example"
    },
    "molte":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "famiglie":{
     "lemma":"famiglia",
     "en":"families",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child, baby",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle"
    },
    "quell'anno":{
     "lemma":"quello + anno",
     "en":"that year",
     "pos":"adjective + noun",
     "infl":"masculine singular"
    },
    "segno":{
     "lemma":"segno",
     "en":"sign",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "futuro":{
     "lemma":"futuro",
     "en":"future",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "leader":{
     "lemma":"leader",
     "en":"leader",
     "pos":"noun",
     "infl":"English word, invariable"
    },
    "durante":{
     "lemma":"durante",
     "en":"during",
     "pos":"preposition"
    },
    "festa":{
     "lemma":"festa",
     "en":"festival, party",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "barche":{
     "lemma":"barca",
     "en":"boats",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "coda":{
     "lemma":"coda",
     "en":"tail",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fanno":{
     "lemma":"fare",
     "en":"do, make",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«fanno le gare» = they race"
    },
    "gare":{
     "lemma":"gara",
     "en":"races",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sui":{
     "lemma":"su + i",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fiumi":{
     "lemma":"fiume",
     "en":"rivers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "buono":{
     "lemma":"buono",
     "en":"good",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "porta":{
     "lemma":"portare",
     "en":"brings; wears",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vive":{
     "lemma":"vivere",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "nell'acqua":{
     "lemma":"in + l' + acqua",
     "en":"in the water",
     "pos":"preposition + article + noun"
    },
    "figlio":{
     "lemma":"figlio",
     "en":"son",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "lui":{
     "lemma":"lui",
     "en":"he, him",
     "pos":"pronoun"
    },
    "alla":{
     "lemma":"a + la",
     "en":"at the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "ci sono":{
     "lemma":"esserci",
     "en":"there are",
     "pos":"verb",
     "infl":"presente, plural"
    }
   },
   "phrases":[
    {
     "it":"per questo",
     "en":"that's why"
    },
    {
     "it":"vicino a",
     "en":"near"
    },
    {
     "it":"che tempo fa?",
     "en":"what's the weather like?"
    },
    {
     "it":"per esempio",
     "en":"for example"
    },
    {
     "it":"ogni dodici anni",
     "en":"every twelve years"
    },
    {
     "it":"fare una gara",
     "en":"to race"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g42",
    "title":"Ogni dodici anni, nel 2012: numeri e date",
    "titleEn":"Every twelve years, in 2012: numbers and dates",
    "slides":[
     {"tab":"Numeri","title":"Numbers","sub":"1 uno, 2 due, 3 tre, 4 quattro, 5 cinque, 6 sei, 7 sette, 8 otto, 9 nove, 10 dieci, 11 undici, 12 dodici… 20 venti, 100 cento, 1000 mille, 2000 duemila.","examples":[{"it":"Ogni {dodici} anni.","en":"Every twelve years."},{"it":"Il drago ha {nove} figli.","en":"The dragon has nine sons."}]},
     {"tab":"Date e ore","title":"Years and times","sub":"In + the year = nel: nel 2012 (nel duemiladodici). Times: Che ore sono? Sono le tre. È l'una.","examples":[{"it":"{Nel 2012} c'è un anno del drago.","en":"In 2012 there's a Year of the Dragon."},{"it":"Che ore sono? {Sono le otto}.","en":"What time is it? It's eight o'clock."}],"fox":"Dates: il 5 maggio, but the first of the month is «il primo»: il primo gennaio."}
    ],
    "more":["Years are read as one word: 1937 = millenovecentotrentasette."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g43","title":"Dove vive? Non sputa fuoco: domande e negazione","titleEn":"Where does it live? It doesn't breathe fire: questions and negation","slides":[{"tab":"Chi, dove, quando","title":"Asking and saying no","sub":"Question words: chi, che cosa, dove, quando, come, perché, quanto. To say no: non before the verb.","examples":[{"it":"{Dove} vive il drago?","en":"Where does the dragon live?"},{"it":"Il drago cinese {non} sputa fuoco.","en":"The Chinese dragon doesn't breathe fire."},{"it":"{Quanto} costa?","en":"How much is it?"}]}],"more":["Non… mai = never: non piove mai."]},
     "exercises":[{"id":"d3a-pk43-dove","kind":"vocab","mode":"gap","sentence":"___ vive il drago? Nel cielo.","en":"Where does the dragon live? In the sky.","answer":"Dove","alt":["dove"],"tags":["grammar:g43"],"hint":"Where.","explain":"Dove."},{"id":"d3a-pk43-non","kind":"vocab","mode":"gap","sentence":"Il drago cinese ___ sputa fuoco.","en":"The Chinese dragon doesn't breathe fire.","answer":"non","tags":["grammar:g43"],"hint":"No.","explain":"Non."},{"id":"d3a-pk43-quanto","kind":"build","en":"How much is it?","tiles":["Quanto","costa?"],"extra":["Dove","Chi"],"tags":["grammar:g43","phrase:shop"],"hint":"How much.","explain":"Quanto costa?"}]
    },
    {
     "grammar":{"stepId":"g06","title":"In Cina, a Xi'an, con la testa: preposizioni semplici","titleEn":"In China, in Xi'an, with the head: simple prepositions","slides":[{"tab":"A, in, di, con","title":"Little words for where and with","sub":"In + countries (in Cina), a + cities (a Xi'an), di = of, con = with.","examples":[{"it":"{In} Cina il drago è buono.","en":"In China the dragon is good."},{"it":"Un tempio {a} Xi'an.","en":"A temple in Xi'an."},{"it":"Barche {con} la testa {di} drago.","en":"Boats with a dragon's head."}]}],"more":["Da + a person: vado da Marco = I'm going to Marco's."]},
     "exercises":[{"id":"d3a-pk6-in","kind":"vocab","mode":"gap","sentence":"Vivo ___ Italia.","en":"I live in Italy.","answer":"in","tags":["grammar:g06"],"hint":"A country.","explain":"In Italia."},{"id":"d3a-pk6-a","kind":"vocab","mode":"gap","sentence":"Vivo ___ Roma.","en":"I live in Rome.","answer":"a","tags":["grammar:g06"],"hint":"A city.","explain":"A Roma."},{"id":"d3a-pk6-con","kind":"sounds","a":"Un caffè con latte, per favore.","b":"Un caffè di latte, per favore.","correct":0,"en":"A coffee with milk, please.","tags":["grammar:g06","phrase:cafe"],"hint":"With.","why":"Con = with.","explain":"Con."}]
    }
   ],
   "practice1":[
    {
     "id":"d3a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g42"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d3a-gap-dodici",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Ogni ___ anni. (12)",
     "en":"Every twelve years.",
     "answer":"dodici",
     "tags":["grammar:g42"],
     "hint":"12.",
     "explain":"Dodici."
    },
    {
     "id":"d3a-gap-nel",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ 2012 c'è un anno del drago.",
     "en":"In 2012 there's a Year of the Dragon.",
     "answer":"Nel",
     "alt":["nel"],
     "tags":["grammar:g42"],
     "hint":"In + il.",
     "explain":"Nel 2012."
    },
    {
     "id":"d3a-build-ore",
     "kind":"build",
     "en":"It's eight o'clock.",
     "tiles":["Sono","le","otto"],
     "extra":["È","l'"],
     "tags":["grammar:g42","phrase:time"],
     "hint":"Sono le…",
     "explain":"Sono le otto."
    },
    {
     "id":"d3a-sounds-una",
     "kind":"sounds",
     "a":"È l'una.",
     "b":"Sono le una.",
     "correct":0,
     "en":"It's one o'clock.",
     "tags":["grammar:g42","phrase:time"],
     "hint":"One is singular.",
     "why":"È l'una.",
     "explain":"È l'una."
    }
   ],
   "practice2":[
    {
     "id":"d3a-listen-pioggia",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a2",
     "gapped":"Il drago porta la ___.",
     "answer":"pioggia",
     "tags":["story:part1"],
     "hint":"Rain.",
     "explain":"La pioggia."
    },
    {
     "id":"d3a-recall-cielo",
     "kind":"vocab",
     "mode":"recall",
     "en":"sky",
     "answer":"cielo",
     "alt":["il cielo"],
     "tags":["vocab:cielo"],
     "hint":"Nell'acqua e nel ___.",
     "explain":"Il cielo."
    },
    {
     "id":"d3a-recall-nove",
     "kind":"vocab",
     "mode":"recall",
     "en":"nine",
     "answer":"nove",
     "tags":["vocab:nove","grammar:g42"],
     "hint":"Il drago ha ___ figli.",
     "explain":"Nove."
    }
   ],
   "makeItYours":{
    "prompt":"La mia carta d'identità",
    "en":"My ID card",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Pensavo","it":"pensavo che","en":"I thought that"},
     {"group":"Pensavo","it":"credevo nei draghi","en":"I believed in dragons"},
     {"group":"Pensavo","it":"avevo paura del buio","en":"I was afraid of the dark"},
     {"group":"Facevo","it":"giocavo in giardino","en":"I played in the garden"},
     {"group":"Facevo","it":"guardavo i cartoni","en":"I watched cartoons"},
     {"group":"Facevo","it":"leggevo le fiabe","en":"I read fairy tales"},
     {"group":"Quando","it":"ogni estate","en":"every summer"},
     {"group":"Quando","it":"la sera","en":"in the evening"}
    ],
    "starter":"Sono nato nel…",
    "minWords":10,
    "lessonWords":["nel","dodici","oggi","piove","drago"],
    "example":"Sono nata nel 2000. Il mio compleanno è il primo maggio. Oggi fa bel tempo. Il mio animale preferito è il drago.",
    "speaking":{
     "prompt":"Dì a voce la data di oggi e il tuo compleanno.",
     "en":"Say today's date and your birthday out loud."
    },
    "frames":[
     {"it":"Sono nato o nata ___ ___.","en":"I was born … ….","options":[["!nel|in","nella|in","al|in"],["1988|1988","2000|2000","2012|2012"]],"ask":["in + il"],"why":["years take «nel»: nel 1988."]},
     {"it":"Il mio compleanno è ___ ___.","en":"My birthday is … ….","options":[["!il|on the","la|on the","lo|on the"],["primo maggio|first of May","dieci giugno|tenth of June","venti dicembre|twentieth of December"]],"why":["dates take «il»: il dieci giugno."]},
     {"it":"Oggi ___.","en":"Today ….","options":[["piove|it's raining","fa bel tempo|it's nice weather","fa freddo|it's cold"]]},
     {"it":"Che ore sono? ___ le cinque.","en":"What time is it? … five o'clock.","options":[["!Sono|It's","È|It's","Ci sono|It's"]],"why":["from two o'clock on, the hour is plural: sono le cinque."]},
     {"it":"Il mio animale preferito è ___.","en":"My favourite animal is ….","options":[["il drago|the dragon","il gatto|the cat","il cavallo|the horse"]]}
    ],
    "blocks":[
     {"type":"words","id":"draghi/asiatici@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il drago nāga",
    "titleEn":"Nāga dragon",
    "fact":"I nāga sono metà umani e metà serpenti, o draghi, o cobra giganti. Sono in tutta l'Asia del Sud e del Sud-Est. Questo nāga è di Giava.",
    "factEn":"Nāgas are divine or semi-divine hybrid beings: typically half-human and half-serpent, dragons or giant cobras. They are found across South and Southeast Asia. This nāga is from Java, in Indonesia.",
    "imageId":"naga-java",
    "sourceIds":[],
    "kind":"artifact",
    "tags":["dragons"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"Yogyakarta, Giava (Indonesia)",
    "era":"Dai miti a oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  }
 },
 "famosi":{
  "journey":{
   "id":"draghi/famosi@A2",
   "lessonKey":"draghi/famosi",
   "level":"A2",
   "minutes":20,
   "title":"Smaug, Drogon e Sdentato",
   "titleEn":"Smaug, Drogon and Toothless",
   "labels":{
    "hook":"Libri e serie",
    "practice1":"Mi piace, mi piacciono",
    "practice2":"Ripasso: i draghi famosi"
   },
   "hook":{
    "question":"Smaug, Drogon o Sdentato: chi è il drago più pericoloso?",
    "en":"Smaug, Drogon or Toothless: who's the most dangerous dragon?",
    "imageId":"dragon-ai",
    "prediction":{
     "options":[{"it":"Smaug","en":"Smaug"},{"it":"Drogon","en":"Drogon"},{"it":"Sdentato","en":"Toothless"}],
     "answer":"Probably Smaug, with teeth like swords. In the book, Toothless is hardly bigger than a rat!"
    },
    "warmup":[
     {"it":"il libro","en":"book"},
     {"it":"il tesoro","en":"treasure"},
     {"it":"l'uovo, le uova","en":"egg, eggs"},
     {"it":"i denti","en":"teeth"},
     {"it":"mi piace","en":"I like"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Three dragons from three bookshelves. I've read them all, naturally."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Look at what you like, not who likes it: i draghi → piacciono."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell us about a book or a series you love."
    },
    "end":{
     "expression":"wink",
     "text":"Never leave a live dragon out of your calculations. Or a fox."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Lo Hobbit",
     "title":"Il drago sul tesoro",
     "titleEn":"The dragon on the treasure",
     "blocks":[{"type":"image","imageId":"smaug-demaret","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nel 1937 lo scrittore inglese Tolkien ha pubblicato «Lo Hobbit».","en":"In 1937 the English writer Tolkien published «The Hobbit»."},{"id":"a2","it":"Dentro c'è Smaug, un drago gigantesco che dorme sopra un tesoro enorme.","en":"Inside there's Smaug, a gigantic dragon that sleeps on an enormous treasure."},{"id":"a3","it":"A Tolkien i draghi {piacevano} moltissimo.","en":"Tolkien liked dragons enormously."},{"id":"a4","it":"Da bambino, diceva, li desiderava «con un desiderio profondo».","en":"As a child, he said, he desired them «with a profound desire»."}]},{"type":"quote","id":"d4-quote-smaug","original":"My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…","it":"La mia armatura è come dieci scudi, i miei denti sono spade, i miei artigli lance, il colpo della mia coda un fulmine…","who":{"name":"Smaug","role":{"it":"il drago dello Hobbit, mentre parla con Bilbo","en":"the dragon of The Hobbit, talking to Bilbo"}},"work":{"title":"The Hobbit","author":"J.R.R. Tolkien","year":"1937"},"iconId":"art-icon-smaug","note":{"it":"Smaug parla, e parla bene: è vanitoso e pericoloso.","en":"Smaug talks, and talks well: he's vain and dangerous."},"sourceId":"hobbit-12"},{"type":"useful","id":"d4-useful-libro","lead":{"it":"Ti piacciono le storie di draghi? In libreria si dice:","en":"Do you like dragon stories? In a bookshop you say:"},"it":"Mi consiglia un bel libro fantasy?","en":"Can you recommend a good fantasy book?","when":"In a bookshop or a library, to the person who works there.","note":"To a friend: «Mi consigli un bel libro?»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Il Trono di Spade",
     "title":"Il drago nato dal fuoco",
     "titleEn":"The dragon born from fire",
     "blocks":[{"type":"image","imageId":"wawel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Nel «Trono di Spade», Daenerys Targaryen riceve tre uova di drago per il suo matrimonio.","en":"In «Game of Thrones», Daenerys Targaryen receives three dragon eggs for her wedding."},{"id":"b2","it":"Sono uova di pietra: tutti pensano che sono solo belle.","en":"They're stone eggs: everyone thinks they're just beautiful."},{"id":"b3","it":"Ma Daenerys entra nel fuoco del funerale di suo marito, Khal Drogo, e le uova si aprono!","en":"But Daenerys walks into the fire of her husband Khal Drogo's funeral, and the eggs hatch!"},{"id":"b4","it":"Al drago più grande e più forte {gli} dà il nome del marito: Drogon.","en":"To the biggest and strongest dragon she gives her husband's name: Drogon."}]},{"type":"reveal","id":"d4-reveal-nomi","q":"Gli altri due draghi si chiamano Rhaegal e Viserion. Da dove vengono i nomi?","en":"The other two dragons are called Rhaegal and Viserion. Where do the names come from?","options":[{"it":"Da due dei antichi","en":"From two ancient gods"},{"it":"Dai fratelli di Daenerys","en":"From Daenerys's brothers","correct":true},{"it":"Da due città","en":"From two cities"}],"reveal":{"it":"Dai suoi fratelli! Daenerys dà a ogni drago il nome di una persona della sua famiglia.","en":"From her brothers! Daenerys gives each dragon the name of someone from her family.","sourceId":"gma-got"}},{"type":"exercise","ex":{"id":"d4-gap-gli","kind":"vocab","mode":"gap","sentence":"Al drago più grande ___ dà il nome del marito.","en":"To the biggest dragon she gives her husband's name.","answer":"gli","tags":["grammar:g17","story:part2"],"hint":"To him.","explain":"Gli = a lui."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · Come addestrare un drago",
     "title":"Il drago più piccolo",
     "titleEn":"The smallest dragon",
     "blocks":[{"type":"image","imageId":"sdentato","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel 2003 Cressida Cowell ha pubblicato «Come addestrare un drago».","en":"In 2003 Cressida Cowell published «How to Train Your Dragon»."},{"id":"c2","it":"Il protagonista è Hiccup, un ragazzo vichingo di dieci anni e mezzo.","en":"The hero is Hiccup, a Viking boy of ten and a half."},{"id":"c3","it":"Il suo drago si chiama Sdentato, perché non ha denti.","en":"His dragon is called Toothless, because he has no teeth."},{"id":"c4","it":"Nel libro è piccolissimo, poco più grande di un topo, ma ha un ego gigantesco.","en":"In the book he's tiny, hardly bigger than a rat, but he has a gigantic ego."}]},{"type":"quote","id":"d4-quote-sdentato","original":"Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!","it":"Bulli! Vigliacchi! Avvicinatevi, e Sdentato vi riduce in cenere!","who":{"name":"Sdentato (Toothless)","role":{"it":"il drago di Hiccup, piccolo e coraggioso","en":"Hiccup's dragon, small and brave"}},"work":{"title":"How to Train Your Dragon","author":"Cressida Cowell","year":"2003"},"iconId":"art-icon-toothless","note":{"it":"«Avvicinatevi!» è un imperativo: un ordine a più persone.","en":"«Come closer!» is an imperative: an order to several people."},"sourceId":"gr-httyd"},{"type":"truefalse","id":"d4-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"«Lo Hobbit» è uscito nel 1937.","en":"«The Hobbit» came out in 1937.","answer":true,"why":{"it":"Sì.","en":"Yes."},"sourceId":"smith-smaug"},{"it":"Drogon ha il nome del fratello di Daenerys.","en":"Drogon is named after Daenerys's brother.","answer":false,"why":{"it":"No: di suo marito, Khal Drogo.","en":"No: after her husband, Khal Drogo."},"sourceId":"gma-got"},{"it":"Nel libro, Sdentato è piccolissimo.","en":"In the book, Toothless is tiny.","answer":true,"why":{"it":"Sì: poco più grande di un topo.","en":"Yes: hardly bigger than a rat."},"sourceId":"hcpl-httyd"}]},{"type":"exercise","ex":{"id":"d4-recall-denti","kind":"vocab","mode":"recall","en":"teeth","answer":"denti","alt":["i denti"],"tags":["vocab:dente"],"hint":"Sdentato non ha ___.","explain":"Il dente, i denti. «Sdentato» = without teeth."}}]
    }
   ],
   "annotations":{
    "1937":{
     "lemma":"1937",
     "en":"1937",
     "pos":"number",
     "role":"«millenovecentotrentasette»"
    },
    "2003":{
     "lemma":"2003",
     "en":"2003",
     "pos":"number",
     "role":"«duemilatré»"
    },
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"into the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "lo":{
     "lemma":"lo",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular",
     "role":"before h- in «Lo Hobbit»"
    },
    "scrittore":{
     "lemma":"scrittore",
     "en":"writer",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "inglese":{
     "lemma":"inglese",
     "en":"English",
     "pos":"adjective",
     "infl":"singular"
    },
    "tolkien":{
     "lemma":"Tolkien",
     "en":"Tolkien",
     "pos":"proper noun"
    },
    "ha pubblicato":{
     "lemma":"pubblicare",
     "en":"published",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "pubblicato":{
     "lemma":"pubblicare",
     "en":"published",
     "pos":"verb",
     "infl":"past participle"
    },
    "hobbit":{
     "lemma":"hobbit",
     "en":"hobbit",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "smaug":{
     "lemma":"Smaug",
     "en":"Smaug",
     "pos":"proper noun"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "gigantesco":{
     "lemma":"gigantesco",
     "en":"gigantic",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "che":{
     "lemma":"che",
     "en":"that, which",
     "pos":"pronoun"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"sleeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top of",
     "pos":"preposition"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "a":{
     "lemma":"a",
     "en":"to",
     "pos":"preposition",
     "role":"«a Tolkien piacevano» = Tolkien liked"
    },
    "i":{
     "lemma":"i",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "piacevano":{
     "lemma":"piacere",
     "en":"were pleasing (to)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«a Tolkien piacevano i draghi» = Tolkien liked dragons"
    },
    "moltissimo":{
     "lemma":"moltissimo",
     "en":"enormously, very much",
     "pos":"adverb"
    },
    "da bambino":{
     "lemma":"da bambino",
     "en":"as a child",
     "pos":"phrase"
    },
    "da":{
     "lemma":"da",
     "en":"as; from",
     "pos":"preposition"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "diceva":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "li":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural"
    },
    "desiderava":{
     "lemma":"desiderare",
     "en":"desired",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "desiderio":{
     "lemma":"desiderio",
     "en":"desire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "profondo":{
     "lemma":"profondo",
     "en":"profound, deep",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "mia":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "armatura":{
     "lemma":"armatura",
     "en":"armour",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"adverb"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "scudi":{
     "lemma":"scudo",
     "en":"shields",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "miei":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"masculine plural"
    },
    "denti":{
     "lemma":"dente",
     "en":"teeth",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "spade":{
     "lemma":"spada",
     "en":"swords",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«Il Trono di Spade» = Game of Thrones"
    },
    "artigli":{
     "lemma":"artiglio",
     "en":"claws",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lance":{
     "lemma":"lancia",
     "en":"spears",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "colpo":{
     "lemma":"colpo",
     "en":"blow, strike",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "coda":{
     "lemma":"coda",
     "en":"tail",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fulmine":{
     "lemma":"fulmine",
     "en":"thunderbolt, lightning",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mi consiglia":{
     "lemma":"consigliare",
     "en":"can you recommend me (formal)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mi":{
     "lemma":"mi",
     "en":"(to) me",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "consiglia":{
     "lemma":"consigliare",
     "en":"recommend (formal you)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "bel":{
     "lemma":"bello",
     "en":"good, nice",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"before a consonant"
    },
    "libro":{
     "lemma":"libro",
     "en":"book",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fantasy":{
     "lemma":"fantasy",
     "en":"fantasy",
     "pos":"adjective",
     "infl":"invariable, English word"
    },
    "trono":{
     "lemma":"trono",
     "en":"throne",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "daenerys":{
     "lemma":"Daenerys",
     "en":"Daenerys",
     "pos":"proper noun"
    },
    "targaryen":{
     "lemma":"Targaryen",
     "en":"Targaryen",
     "pos":"proper noun"
    },
    "riceve":{
     "lemma":"ricevere",
     "en":"receives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tre":{
     "lemma":"tre",
     "en":"three",
     "pos":"number"
    },
    "uova":{
     "lemma":"uovo",
     "en":"eggs",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'uovo, le uova"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition"
    },
    "suo":{
     "lemma":"suo",
     "en":"her, his",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "matrimonio":{
     "lemma":"matrimonio",
     "en":"wedding, marriage",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "pensano":{
     "lemma":"pensare",
     "en":"think",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "solo":{
     "lemma":"solo",
     "en":"just, only",
     "pos":"adverb"
    },
    "belle":{
     "lemma":"bello",
     "en":"beautiful",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "entra":{
     "lemma":"entrare",
     "en":"goes in",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "funerale":{
     "lemma":"funerale",
     "en":"funeral",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "marito":{
     "lemma":"marito",
     "en":"husband",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "khal":{
     "lemma":"Khal",
     "en":"Khal",
     "pos":"proper noun",
     "role":"a title: chief"
    },
    "drogo":{
     "lemma":"Drogo",
     "en":"Drogo",
     "pos":"proper noun"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "si aprono":{
     "lemma":"aprirsi",
     "en":"open, hatch",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "aprono":{
     "lemma":"aprirsi",
     "en":"open",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si aprono»"
    },
    "si":{
     "lemma":"si",
     "en":"(themselves)",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "più":{
     "lemma":"più",
     "en":"more, most",
     "pos":"adverb"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "forte":{
     "lemma":"forte",
     "en":"strong",
     "pos":"adjective",
     "infl":"singular"
    },
    "gli":{
     "lemma":"gli",
     "en":"to him",
     "pos":"pronoun",
     "infl":"indirect object",
     "role":"«gli dà» = gives (to) him"
    },
    "dà":{
     "lemma":"dare",
     "en":"gives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "drogon":{
     "lemma":"Drogon",
     "en":"Drogon",
     "pos":"proper noun"
    },
    "altri":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "si chiamano":{
     "lemma":"chiamarsi",
     "en":"are called",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "chiamano":{
     "lemma":"chiamarsi",
     "en":"are called",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si chiamano»"
    },
    "rhaegal":{
     "lemma":"Rhaegal",
     "en":"Rhaegal",
     "pos":"proper noun"
    },
    "viserion":{
     "lemma":"Viserion",
     "en":"Viserion",
     "pos":"proper noun"
    },
    "da dove":{
     "lemma":"da dove",
     "en":"where from",
     "pos":"phrase"
    },
    "vengono":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dei":{
     "lemma":"dio",
     "en":"gods",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"irregular: il dio, gli dei"
    },
    "antichi":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dai":{
     "lemma":"da + i",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fratelli":{
     "lemma":"fratello",
     "en":"brothers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "città":{
     "lemma":"città",
     "en":"cities",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "suoi":{
     "lemma":"suo",
     "en":"her, his",
     "pos":"possessive",
     "infl":"masculine plural"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"each, every",
     "pos":"adjective",
     "infl":"invariable"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sua":{
     "lemma":"suo",
     "en":"her, his",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cressida":{
     "lemma":"Cressida",
     "en":"Cressida",
     "pos":"proper noun"
    },
    "cowell":{
     "lemma":"Cowell",
     "en":"Cowell",
     "pos":"proper noun"
    },
    "addestrare":{
     "lemma":"addestrare",
     "en":"train (an animal)",
     "pos":"verb",
     "infl":"infinitive"
    },
    "protagonista":{
     "lemma":"protagonista",
     "en":"hero, main character",
     "pos":"noun",
     "infl":"singular"
    },
    "hiccup":{
     "lemma":"Hiccup",
     "en":"Hiccup",
     "pos":"proper noun"
    },
    "ragazzo":{
     "lemma":"ragazzo",
     "en":"boy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vichingo":{
     "lemma":"vichingo",
     "en":"Viking",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"half",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«dieci anni e mezzo» = ten and a half"
    },
    "si chiama":{
     "lemma":"chiamarsi",
     "en":"is called",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "chiama":{
     "lemma":"chiamarsi",
     "en":"is called",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si chiama»"
    },
    "sdentato":{
     "lemma":"Sdentato",
     "en":"Toothless",
     "pos":"proper noun",
     "role":"«sdentato» = without teeth"
    },
    "perché":{
     "lemma":"perché",
     "en":"because",
     "pos":"conjunction"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "piccolissimo":{
     "lemma":"piccolo",
     "en":"tiny",
     "pos":"adjective",
     "infl":"masculine singular, superlative"
    },
    "poco":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "role":"«poco più grande di» = hardly bigger than"
    },
    "topo":{
     "lemma":"topo",
     "en":"mouse, rat",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ego":{
     "lemma":"ego",
     "en":"ego",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "bulli":{
     "lemma":"bullo",
     "en":"bullies",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "vigliacchi":{
     "lemma":"vigliacco",
     "en":"cowards",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avvicinatevi":{
     "lemma":"avvicinarsi",
     "en":"come closer",
     "pos":"verb",
     "infl":"imperative, voi"
    },
    "vi":{
     "lemma":"vi",
     "en":"you (plural)",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "riduce":{
     "lemma":"ridurre",
     "en":"reduces, turns",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«ridurre in cenere» = burn to ashes"
    },
    "cenere":{
     "lemma":"cenere",
     "en":"ash",
     "pos":"noun",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"da bambino",
     "en":"as a child"
    },
    {
     "it":"mi consiglia…?",
     "en":"can you recommend…? (formal)"
    },
    {
     "it":"un bel libro",
     "en":"a good book"
    },
    {
     "it":"che cosa ti piace?",
     "en":"what do you like?"
    },
    {
     "it":"dieci anni e mezzo",
     "en":"ten and a half"
    },
    {
     "it":"poco più grande di",
     "en":"hardly bigger than"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g50",
    "title":"A Tolkien piacevano i draghi: il verbo piacere",
    "titleEn":"Tolkien liked dragons: the verb piacere",
    "slides":[
     {"tab":"Mi piace","title":"«It pleases me»","sub":"In Italian the thing you like is the subject: mi piace il drago (one thing), mi piacciono i draghi (more than one). Who likes it goes in front: mi, ti, gli, le, ci, vi, gli.","columns":[{"head":"una cosa","rows":[{"it":"mi {piace} Smaug"},{"it":"ti {piace} il libro?"}]},{"head":"più cose","accent":true,"rows":[{"it":"mi {piacciono} i draghi"},{"it":"ti {piacciono} i film?"}]}],"examples":[{"it":"Mi {piace} Sdentato: è piccolo ma coraggioso.","en":"I like Toothless: he's small but brave."},{"it":"Ti {piacciono} le storie di draghi?","en":"Do you like dragon stories?"}],"fox":"Doing something: mi piace leggere (always piace with a verb)."},
     {"tab":"A Tolkien piaceva","title":"With a name, and in the past","sub":"With a name use a: a Tolkien piace(va), a Daenerys piacciono. In the past: piaceva / piacevano (imperfetto), è piaciuto / sono piaciuti (an event).","examples":[{"it":"A Tolkien i draghi {piacevano} moltissimo.","en":"Tolkien liked dragons enormously."},{"it":"Ti {è piaciuto} il film?","en":"Did you like the film?"}]}
    ],
    "more":["Same pattern: mi manca (I miss), mi serve (I need), mi interessa (I'm interested in)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g17","title":"Gli dà un nome: pronomi indiretti","titleEn":"She gives him a name: indirect object pronouns","slides":[{"tab":"Gli, le","title":"To him, to her, to you","sub":"Gli = to him (and to them), le = to her, Le = to you (formal), mi, ti, ci, vi. They replace «a + person».","examples":[{"it":"Al drago {gli} dà il nome del marito.","en":"To the dragon she gives her husband's name."},{"it":"{Mi} consiglia un bel libro?","en":"Can you recommend me a good book?"},{"it":"{Le} scrivo domani.","en":"I'll write to her tomorrow."}]}],"more":["Formal: «Le consiglio questo» = I recommend this to you."]},
     "exercises":[{"id":"d4-pk17-gli","kind":"vocab","mode":"gap","sentence":"A Hiccup? ___ do un libro. (to him)","en":"To Hiccup? I'll give him a book.","answer":"Gli","alt":["gli"],"tags":["grammar:g17"],"hint":"To him.","explain":"Gli do."},{"id":"d4-pk17-le","kind":"vocab","mode":"gap","sentence":"A Daenerys? ___ scrivo una lettera. (to her)","en":"To Daenerys? I'm writing her a letter.","answer":"Le","alt":["le"],"tags":["grammar:g17"],"hint":"To her.","explain":"Le scrivo."},{"id":"d4-pk17-mi","kind":"build","en":"Can you recommend a good book (to me)?","tiles":["Mi","consiglia","un","bel","libro?"],"extra":["Gli","Le"],"tags":["grammar:g17","phrase:shop"],"hint":"To me.","explain":"Mi consiglia…?"}]
    },
    {
     "grammar":{"stepId":"g24","title":"Avvicinatevi! L'imperativo","titleEn":"Come closer! The imperative","slides":[{"tab":"Tu, voi, Lei","title":"Giving orders","sub":"Tu: guarda, prendi, senti. Voi: guardate, prendete, sentite. Lei (formal): guardi, prenda, senta. Pronouns stick to tu/voi: avvicinatevi!","examples":[{"it":"{Avvicinatevi}!","en":"Come closer! (to several people)"},{"it":"{Guarda} questo drago!","en":"Look at this dragon!"},{"it":"{Scusi}, {senta}…","en":"Excuse me… (formal, to get attention)"}]}],"more":["Negative tu: non + infinitive: non toccare! = don't touch!"]},
     "exercises":[{"id":"d4-pk24-guarda","kind":"vocab","mode":"gap","sentence":"___ questo drago! (guardare, tu)","en":"Look at this dragon!","answer":"Guarda","alt":["guarda"],"tags":["grammar:g24"],"hint":"Tu: -a.","explain":"Guarda!"},{"id":"d4-pk24-toccare","kind":"vocab","mode":"gap","sentence":"Non ___ le uova! (toccare, tu)","en":"Don't touch the eggs!","answer":"toccare","tags":["grammar:g24"],"hint":"Non + infinitive.","explain":"Non toccare!"},{"id":"d4-pk24-senta","kind":"sounds","a":"Scusi, senta, dov'è la libreria?","b":"Scusi, senti tu, dov'è la libreria?","correct":0,"en":"Excuse me, where's the bookshop?","tags":["grammar:g24","phrase:directions"],"hint":"Formal: senta.","why":"To a stranger: Lei → senta.","explain":"Senta."}]
    }
   ],
   "practice1":[
    {
     "id":"d4-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g50"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d4-gap-piace",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mi ___ Sdentato.",
     "en":"I like Toothless.",
     "answer":"piace",
     "tags":["grammar:g50"],
     "hint":"One thing.",
     "explain":"Mi piace."
    },
    {
     "id":"d4-gap-piacciono",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Ti ___ i draghi?",
     "en":"Do you like dragons?",
     "answer":"piacciono",
     "tags":["grammar:g50"],
     "hint":"More than one.",
     "explain":"Piacciono."
    },
    {
     "id":"d4-sounds-leggere",
     "kind":"sounds",
     "a":"Mi piacciono leggere.",
     "b":"Mi piace leggere.",
     "correct":1,
     "en":"I like reading.",
     "tags":["grammar:g50"],
     "hint":"With a verb: piace.",
     "why":"A verb is always «piace».",
     "explain":"Mi piace leggere."
    },
    {
     "id":"d4-build-tolkien",
     "kind":"build",
     "en":"Tolkien liked dragons.",
     "tiles":["A","Tolkien","piacevano","i","draghi"],
     "extra":["piaceva","Tolkien"],
     "tags":["grammar:g50","story:part1"],
     "hint":"A + name, plural thing.",
     "explain":"A Tolkien piacevano i draghi."
    },
    {
     "id":"d4-gap-consiglia",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mi ___ un bel libro? (consigliare, formal)",
     "en":"Can you recommend a good book?",
     "answer":"consiglia",
     "tags":["phrase:shop"],
     "hint":"Lei form.",
     "explain":"Mi consiglia…?"
    }
   ],
   "practice2":[
    {
     "id":"d4-listen-piacevano",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a3",
     "gapped":"A Tolkien i draghi ___ moltissimo.",
     "answer":"piacevano",
     "tags":["grammar:g50","story:part1"],
     "hint":"Liked (plural).",
     "explain":"Piacevano."
    },
    {
     "id":"d4-recall-uova",
     "kind":"vocab",
     "mode":"recall",
     "en":"eggs",
     "answer":"uova",
     "alt":["le uova"],
     "tags":["vocab:uovo"],
     "hint":"Tre ___ di drago.",
     "explain":"L'uovo, le uova (irregular)."
    },
    {
     "id":"d4-recall-libro",
     "kind":"vocab",
     "mode":"recall",
     "en":"book",
     "answer":"libro",
     "alt":["il libro"],
     "tags":["vocab:libro"],
     "hint":"Un bel ___.",
     "explain":"Il libro; la libreria = bookshop."
    },
    {
     "id":"d4-recall-marito",
     "kind":"vocab",
     "mode":"recall",
     "en":"husband",
     "answer":"marito",
     "alt":["il marito"],
     "tags":["vocab:marito"],
     "hint":"Khal Drogo è il ___ di Daenerys.",
     "explain":"Il marito, la moglie (wife)."
    }
   ],
   "makeItYours":{
    "prompt":"Racconta un libro, un film o una serie che ti piace. Perché ti piace?",
    "en":"Tell us about a book, film or series you like. Why do you like it?",
    "hints":["Use mi piace / mi piacciono, and say who your favourite character is.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"il libro","en":"the book"},
     {"group":"Che cosa","it":"la serie","en":"the series"},
     {"group":"Che cosa","it":"il film","en":"the film"},
     {"group":"Chi","it":"il mio personaggio preferito","en":"my favourite character"},
     {"group":"Chi","it":"il cattivo","en":"the villain"},
     {"group":"Perché","it":"mi fa ridere","en":"it makes me laugh"},
     {"group":"Perché","it":"mi piacciono i colpi di scena","en":"I like the plot twists"},
     {"group":"Perché","it":"è pieno di avventure","en":"it's full of adventures"}
    ],
    "starter":"Mi piace molto…",
    "minWords":25,
    "lessonWords":["mi piace","mi piacciono","piaceva","libro","drago","personaggio"],
    "example":"Mi piace molto «Lo Hobbit». Il mio personaggio preferito è Bilbo, perché è piccolo ma coraggioso. Mi piacciono anche i draghi, ma Smaug mi fa un po' paura! Da bambina mi piaceva leggere la sera, prima di dormire.",
    "speaking":{
     "prompt":"Consiglia a voce il tuo libro preferito a un amico.",
     "en":"Recommend your favourite book to a friend out loud."
    },
    "blocks":[
     {"type":"words","id":"draghi/famosi@A2-words"}
    ]
   },
   "funFact":{
    "title":"Se abiti vicino a un drago…",
    "titleEn":"If You Live Near a Dragon…",
    "fact":"Nello «Hobbit», Tolkien dà una regola d'oro a chi vive vicino a un drago: «Non conviene lasciare un drago vivo fuori dai tuoi calcoli, se abiti vicino a lui.» In altre parole: un drago non si dimentica mai. Smaug lo sa bene.",
    "factEn":"In The Hobbit, Tolkien gives a golden rule to anyone who lives near a dragon: «It does not do to leave a live dragon out of your calculations, if you live near him.» In other words: you never forget a dragon. Smaug knows it well.",
    "imageId":"smaug-demaret",
    "sourceIds":["hobbit-calc"],
    "kind":"quote",
    "tags":["dragons","books"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"La Terra di Mezzo, Westeros, Berk",
    "era":"1937 – oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"draghi/famosi@A1",
   "lessonKey":"draghi/famosi",
   "level":"A1",
   "minutes":15,
   "title":"Smaug, Drogon e Sdentato",
   "titleEn":"Smaug, Drogon and Toothless",
   "labels":{
    "hook":"Libri e serie",
    "practice1":"Il mio, il suo",
    "practice2":"Ripasso: i draghi famosi"
   },
   "hook":{
    "question":"Smaug, Drogon o Sdentato: chi è il più piccolo?",
    "en":"Smaug, Drogon or Toothless: who's the smallest?",
    "imageId":"dragon-ai",
    "prediction":{
     "options":[{"it":"Smaug","en":"Smaug"},{"it":"Drogon","en":"Drogon"},{"it":"Sdentato","en":"Toothless"}],
     "answer":"Probably Smaug, with teeth like swords. In the book, Toothless is hardly bigger than a rat!"
    },
    "warmup":[
     {"it":"il libro","en":"book"},
     {"it":"il tesoro","en":"treasure"},
     {"it":"l'uovo, le uova","en":"egg, eggs"},
     {"it":"i denti","en":"teeth"},
     {"it":"mi piace","en":"I like"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Look at the thing owned: tesoro → il suo, denti → i suoi."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build a card about your favourite dragon!"
    },
    "end":{
     "expression":"wink",
     "text":"Never leave a live dragon out of your calculations. Or a fox."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Lo Hobbit",
     "title":"Il drago sul tesoro",
     "titleEn":"The dragon on the treasure",
     "blocks":[{"type":"image","imageId":"smaug-demaret","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Nel 1937 J.R.R. Tolkien pubblica «Lo Hobbit». Tolkien ama i draghi: da bambino li desiderava «con un desiderio profondo».","en":"In 1937 J.R.R. Tolkien published «The Hobbit». Tolkien loved dragons: as a child he desired them «with a profound desire»."},{"id":"a1","it":"Smaug è un drago gigantesco.","en":"Smaug is a gigantic dragon."},{"id":"a2","it":"Dorme sopra {il suo} tesoro.","en":"He sleeps on top of his treasure."},{"id":"a3","it":"{I suoi} denti sono come spade!","en":"His teeth are like swords!"}]},{"type":"quote","id":"d4-quote-smaug","original":"My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…","it":"La mia armatura è come dieci scudi, i miei denti sono spade, i miei artigli lance, il colpo della mia coda un fulmine…","who":{"name":"Smaug","role":{"it":"il drago dello Hobbit, mentre parla con Bilbo","en":"the dragon of The Hobbit, talking to Bilbo"}},"work":{"title":"The Hobbit","author":"J.R.R. Tolkien","year":"1937"},"iconId":"art-icon-smaug","note":{"it":"Smaug parla, e parla bene: è vanitoso e pericoloso.","en":"Smaug talks, and talks well: he's vain and dangerous."},"sourceId":"hobbit-12"},{"type":"useful","id":"d4-useful-libro","lead":{"it":"In libreria:","en":"In a bookshop:"},"it":"Mi consiglia un libro?","en":"Can you recommend a book?","when":"In a bookshop or a library."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Il Trono di Spade",
     "title":"Il drago nato dal fuoco",
     "titleEn":"The dragon born from fire",
     "blocks":[{"type":"image","imageId":"wawel","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"In «Il Trono di Spade», Daenerys Targaryen riceve tre uova di drago, diventate di pietra, per il suo matrimonio.","en":"In «Game of Thrones», Daenerys Targaryen receives three dragon eggs, turned to stone, for her wedding."},{"id":"b1","it":"Daenerys entra nel fuoco.","en":"Daenerys walks into the fire."},{"id":"b2","it":"Le uova si aprono: ci sono tre draghi!","en":"The eggs hatch: there are three dragons!"},{"id":"b3","it":"Il drago più grande {si chiama} Drogon, come {suo} marito, Khal Drogo.","en":"The biggest dragon is called Drogon, like her husband, Khal Drogo."}]},{"type":"reveal","id":"d4-reveal-nomi","q":"Gli altri due draghi si chiamano Rhaegal e Viserion. Da dove vengono i nomi?","en":"The other two dragons are called Rhaegal and Viserion. Where do the names come from?","options":[{"it":"Da due dei antichi","en":"From two ancient gods"},{"it":"Dai fratelli di Daenerys","en":"From Daenerys's brothers","correct":true},{"it":"Da due città","en":"From two cities"}],"reveal":{"it":"Dai suoi fratelli! Daenerys dà a ogni drago il nome di una persona della sua famiglia.","en":"From her brothers! Daenerys gives each dragon the name of someone from her family.","sourceId":"gma-got"}},{"type":"exercise","ex":{"id":"d4a-gap-suo","kind":"vocab","mode":"gap","sentence":"Drogon ha il nome di ___ marito. (her)","en":"Drogon has her husband's name.","answer":"suo","tags":["grammar:g09","story:part2"],"hint":"Marito: family, singular.","explain":"Suo marito (no article with family)."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · Come addestrare un drago",
     "title":"Il drago più piccolo",
     "titleEn":"The smallest dragon",
     "blocks":[{"type":"image","imageId":"sdentato","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e3","it":"Nel 2003 Cressida Cowell pubblica «Dragon Trainer». L'eroe è Hiccup, un ragazzo vichingo di dieci anni e mezzo.","en":"In 2003 Cressida Cowell published «How to Train Your Dragon». The hero is Hiccup, a Viking boy of ten and a half."},{"id":"c1","it":"{Il suo} drago {si chiama} Sdentato.","en":"His dragon is called Toothless."},{"id":"c2","it":"Non ha denti ed è piccolissimo.","en":"He has no teeth and he's tiny."},{"id":"c3","it":"Ma è molto coraggioso!","en":"But he's very brave!"}]},{"type":"quote","id":"d4-quote-sdentato","original":"Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!","it":"Bulli! Vigliacchi! Avvicinatevi, e Sdentato vi riduce in cenere!","who":{"name":"Sdentato (Toothless)","role":{"it":"il drago di Hiccup, piccolo e coraggioso","en":"Hiccup's dragon, small and brave"}},"work":{"title":"How to Train Your Dragon","author":"Cressida Cowell","year":"2003"},"iconId":"art-icon-toothless","note":{"it":"«Avvicinatevi!» è un imperativo: un ordine a più persone.","en":"«Come closer!» is an imperative: an order to several people."},"sourceId":"gr-httyd"},{"type":"truefalse","id":"d4-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Smaug dorme sopra il suo tesoro.","en":"Smaug sleeps on his treasure.","answer":true,"why":{"it":"Vero!","en":"True!"},"sourceId":"smith-smaug"},{"it":"Drogon è piccolo.","en":"Drogon is small.","answer":false,"why":{"it":"Falso: è il più grande.","en":"False: he's the biggest and strongest."},"sourceId":"gma-got"},{"it":"Sdentato non ha denti.","en":"Toothless has no teeth.","answer":true,"why":{"it":"Vero!","en":"True: that's his name!"},"sourceId":"hcpl-httyd"}]},{"type":"exercise","ex":{"id":"d4a-recall-denti","kind":"vocab","mode":"recall","en":"teeth","answer":"denti","alt":["i denti"],"tags":["vocab:dente"],"hint":"Sdentato non ha ___.","explain":"I denti."}}]
    }
   ],
   "annotations":{
    "1937":{
     "lemma":"1937",
     "en":"1937",
     "pos":"number",
     "role":"«millenovecentotrentasette»"
    },
    "2003":{
     "lemma":"2003",
     "en":"2003",
     "pos":"number",
     "role":"«duemilatré»"
    },
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"into the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "lo":{
     "lemma":"lo",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular",
     "role":"before h- in «Lo Hobbit»"
    },
    "scrittore":{
     "lemma":"scrittore",
     "en":"writer",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "inglese":{
     "lemma":"inglese",
     "en":"English",
     "pos":"adjective",
     "infl":"singular"
    },
    "tolkien":{
     "lemma":"Tolkien",
     "en":"Tolkien",
     "pos":"proper noun"
    },
    "ha pubblicato":{
     "lemma":"pubblicare",
     "en":"published",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "pubblicato":{
     "lemma":"pubblicare",
     "en":"published",
     "pos":"verb",
     "infl":"past participle"
    },
    "hobbit":{
     "lemma":"hobbit",
     "en":"hobbit",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "smaug":{
     "lemma":"Smaug",
     "en":"Smaug",
     "pos":"proper noun"
    },
    "un":{
     "lemma":"un",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "gigantesco":{
     "lemma":"gigantesco",
     "en":"gigantic",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "che":{
     "lemma":"che",
     "en":"that, which",
     "pos":"pronoun"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"sleeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top of",
     "pos":"preposition"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "a":{
     "lemma":"a",
     "en":"to",
     "pos":"preposition",
     "role":"«a Tolkien piacevano» = Tolkien liked"
    },
    "i":{
     "lemma":"i",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "piacevano":{
     "lemma":"piacere",
     "en":"were pleasing (to)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«a Tolkien piacevano i draghi» = Tolkien liked dragons"
    },
    "moltissimo":{
     "lemma":"moltissimo",
     "en":"enormously, very much",
     "pos":"adverb"
    },
    "da bambino":{
     "lemma":"da bambino",
     "en":"as a child",
     "pos":"phrase"
    },
    "da":{
     "lemma":"da",
     "en":"as; from",
     "pos":"preposition"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "diceva":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "li":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural"
    },
    "desiderava":{
     "lemma":"desiderare",
     "en":"desired",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "desiderio":{
     "lemma":"desiderio",
     "en":"desire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "profondo":{
     "lemma":"profondo",
     "en":"profound, deep",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "mia":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "armatura":{
     "lemma":"armatura",
     "en":"armour",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"adverb"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "scudi":{
     "lemma":"scudo",
     "en":"shields",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "miei":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"masculine plural"
    },
    "denti":{
     "lemma":"dente",
     "en":"teeth",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "spade":{
     "lemma":"spada",
     "en":"swords",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«Il Trono di Spade» = Game of Thrones"
    },
    "artigli":{
     "lemma":"artiglio",
     "en":"claws",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lance":{
     "lemma":"lancia",
     "en":"spears",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "colpo":{
     "lemma":"colpo",
     "en":"blow, strike",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "coda":{
     "lemma":"coda",
     "en":"tail",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fulmine":{
     "lemma":"fulmine",
     "en":"thunderbolt, lightning",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mi consiglia":{
     "lemma":"consigliare",
     "en":"can you recommend me (formal)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mi":{
     "lemma":"mi",
     "en":"(to) me",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "consiglia":{
     "lemma":"consigliare",
     "en":"recommend (formal you)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "bel":{
     "lemma":"bello",
     "en":"good, nice",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"before a consonant"
    },
    "libro":{
     "lemma":"libro",
     "en":"book",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fantasy":{
     "lemma":"fantasy",
     "en":"fantasy",
     "pos":"adjective",
     "infl":"invariable, English word"
    },
    "trono":{
     "lemma":"trono",
     "en":"throne",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "daenerys":{
     "lemma":"Daenerys",
     "en":"Daenerys",
     "pos":"proper noun"
    },
    "targaryen":{
     "lemma":"Targaryen",
     "en":"Targaryen",
     "pos":"proper noun"
    },
    "riceve":{
     "lemma":"ricevere",
     "en":"receives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tre":{
     "lemma":"tre",
     "en":"three",
     "pos":"number"
    },
    "uova":{
     "lemma":"uovo",
     "en":"eggs",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'uovo, le uova"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition"
    },
    "suo":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "matrimonio":{
     "lemma":"matrimonio",
     "en":"wedding, marriage",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "pensano":{
     "lemma":"pensare",
     "en":"think",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "solo":{
     "lemma":"solo",
     "en":"just, only",
     "pos":"adverb"
    },
    "belle":{
     "lemma":"bello",
     "en":"beautiful",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "entra":{
     "lemma":"entrare",
     "en":"goes in",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "funerale":{
     "lemma":"funerale",
     "en":"funeral",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "marito":{
     "lemma":"marito",
     "en":"husband",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "khal":{
     "lemma":"Khal",
     "en":"Khal",
     "pos":"proper noun",
     "role":"a title: chief"
    },
    "drogo":{
     "lemma":"Drogo",
     "en":"Drogo",
     "pos":"proper noun"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "le":{
     "lemma":"le",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "si aprono":{
     "lemma":"aprirsi",
     "en":"open, hatch",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "aprono":{
     "lemma":"aprirsi",
     "en":"open",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si aprono»"
    },
    "si":{
     "lemma":"si",
     "en":"(themselves)",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "più":{
     "lemma":"più",
     "en":"more, most",
     "pos":"adverb"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "forte":{
     "lemma":"forte",
     "en":"strong",
     "pos":"adjective",
     "infl":"singular"
    },
    "gli":{
     "lemma":"gli",
     "en":"to him",
     "pos":"pronoun",
     "infl":"indirect object",
     "role":"«gli dà» = gives (to) him"
    },
    "dà":{
     "lemma":"dare",
     "en":"gives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "drogon":{
     "lemma":"Drogon",
     "en":"Drogon",
     "pos":"proper noun"
    },
    "altri":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "si chiamano":{
     "lemma":"chiamarsi",
     "en":"are called",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "chiamano":{
     "lemma":"chiamarsi",
     "en":"are called",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si chiamano»"
    },
    "rhaegal":{
     "lemma":"Rhaegal",
     "en":"Rhaegal",
     "pos":"proper noun"
    },
    "viserion":{
     "lemma":"Viserion",
     "en":"Viserion",
     "pos":"proper noun"
    },
    "da dove":{
     "lemma":"da dove",
     "en":"where from",
     "pos":"phrase"
    },
    "vengono":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dei":{
     "lemma":"dio",
     "en":"gods",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"irregular: il dio, gli dei"
    },
    "antichi":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dai":{
     "lemma":"da + i",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fratelli":{
     "lemma":"fratello",
     "en":"brothers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "città":{
     "lemma":"città",
     "en":"cities",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "suoi":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"masculine plural"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"each, every",
     "pos":"adjective",
     "infl":"invariable"
    },
    "una":{
     "lemma":"una",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sua":{
     "lemma":"suo",
     "en":"her, his",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cressida":{
     "lemma":"Cressida",
     "en":"Cressida",
     "pos":"proper noun"
    },
    "cowell":{
     "lemma":"Cowell",
     "en":"Cowell",
     "pos":"proper noun"
    },
    "addestrare":{
     "lemma":"addestrare",
     "en":"train (an animal)",
     "pos":"verb",
     "infl":"infinitive"
    },
    "protagonista":{
     "lemma":"protagonista",
     "en":"hero, main character",
     "pos":"noun",
     "infl":"singular"
    },
    "hiccup":{
     "lemma":"Hiccup",
     "en":"Hiccup",
     "pos":"proper noun"
    },
    "ragazzo":{
     "lemma":"ragazzo",
     "en":"boy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vichingo":{
     "lemma":"vichingo",
     "en":"Viking",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"half",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«dieci anni e mezzo» = ten and a half"
    },
    "si chiama":{
     "lemma":"chiamarsi",
     "en":"is called",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "chiama":{
     "lemma":"chiamarsi",
     "en":"is called",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si chiama»"
    },
    "sdentato":{
     "lemma":"Sdentato",
     "en":"Toothless",
     "pos":"proper noun",
     "role":"«sdentato» = without teeth"
    },
    "perché":{
     "lemma":"perché",
     "en":"because",
     "pos":"conjunction"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "piccolissimo":{
     "lemma":"piccolo",
     "en":"tiny",
     "pos":"adjective",
     "infl":"masculine singular, superlative"
    },
    "poco":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "role":"«poco più grande di» = hardly bigger than"
    },
    "topo":{
     "lemma":"topo",
     "en":"mouse, rat",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ego":{
     "lemma":"ego",
     "en":"ego",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "bulli":{
     "lemma":"bullo",
     "en":"bullies",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "vigliacchi":{
     "lemma":"vigliacco",
     "en":"cowards",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avvicinatevi":{
     "lemma":"avvicinarsi",
     "en":"come closer",
     "pos":"verb",
     "infl":"imperative, voi"
    },
    "vi":{
     "lemma":"vi",
     "en":"you (plural)",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "riduce":{
     "lemma":"ridurre",
     "en":"reduces, turns",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«ridurre in cenere» = burn to ashes"
    },
    "cenere":{
     "lemma":"cenere",
     "en":"ash",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "il suo":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"article + possessive",
     "infl":"masculine singular"
    },
    "i suoi":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"article + possessive",
     "infl":"masculine plural"
    },
    "coraggioso":{
     "lemma":"coraggioso",
     "en":"brave",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb"
    },
    "ed":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction",
     "role":"before a vowel"
    },
    "ci sono":{
     "lemma":"esserci",
     "en":"there are",
     "pos":"verb",
     "infl":"presente, plural"
    }
   },
   "phrases":[
    {
     "it":"da bambino",
     "en":"as a child"
    },
    {
     "it":"mi consiglia…?",
     "en":"can you recommend…? (formal)"
    },
    {
     "it":"un bel libro",
     "en":"a good book"
    },
    {
     "it":"che cosa ti piace?",
     "en":"what do you like?"
    },
    {
     "it":"dieci anni e mezzo",
     "en":"ten and a half"
    },
    {
     "it":"poco più grande di",
     "en":"hardly bigger than"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g09",
    "title":"Il suo tesoro, i suoi denti: i possessivi",
    "titleEn":"His treasure, his teeth: possessives",
    "slides":[
     {"tab":"Il mio, il suo","title":"My, your, his, her","sub":"The possessive agrees with the thing owned, and usually takes the article: il mio libro, la mia casa, i miei amici, le mie scarpe. Suo = his and her.","columns":[{"head":"il / la","rows":[{"it":"{il suo} tesoro"},{"it":"{la sua} coda"}]},{"head":"i / le","accent":true,"rows":[{"it":"{i suoi} denti"},{"it":"{le sue} ali"}]}],"examples":[{"it":"Smaug dorme sopra {il suo} tesoro.","en":"Smaug sleeps on his treasure."},{"it":"{I suoi} denti sono come spade.","en":"His teeth are like swords."}]},
     {"tab":"Mia madre","title":"Family: no article","sub":"With one family member, drop the article: mia madre, suo marito, tuo fratello. With more than one, it comes back: i miei fratelli.","examples":[{"it":"Come {suo} marito, Khal Drogo.","en":"Like her husband, Khal Drogo."},{"it":"{Mia} sorella ama i draghi.","en":"My sister loves dragons."}],"fox":"Suo is his AND her: it agrees with the thing, not the owner. Il suo drago = his dragon or her dragon."}
    ],
    "more":["Formal «your»: il Suo (with a capital letter in writing)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g13","title":"Si chiama Drogon: i verbi riflessivi","titleEn":"He's called Drogon: reflexive verbs","slides":[{"tab":"Mi chiamo","title":"Verbs with mi, ti, si","sub":"Chiamarsi: mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano.","examples":[{"it":"Il drago {si chiama} Drogon.","en":"The dragon is called Drogon."},{"it":"Le uova {si aprono}.","en":"The eggs open (hatch)."},{"it":"Come {ti chiami}?","en":"What's your name?"}]}],"more":["Everyday ones: mi sveglio, mi alzo, mi lavo, mi vesto."]},
     "exercises":[{"id":"d4a-pk13-si","kind":"vocab","mode":"gap","sentence":"Il drago ___ chiama Sdentato.","en":"The dragon is called Toothless.","answer":"si","tags":["grammar:g13"],"hint":"Lui.","explain":"Si chiama."},{"id":"d4a-pk13-mi","kind":"vocab","mode":"gap","sentence":"___ chiamo Luca.","en":"My name is Luca.","answer":"Mi","alt":["mi"],"tags":["grammar:g13","phrase:greetings"],"hint":"Io.","explain":"Mi chiamo."},{"id":"d4a-pk13-ti","kind":"build","en":"What's your name?","tiles":["Come","ti","chiami?"],"extra":["si","mi"],"tags":["grammar:g13","phrase:greetings"],"hint":"Tu.","explain":"Come ti chiami?"}]
    },
    {
     "grammar":{"stepId":"g04","title":"Dorme, si aprono: verbi in -ere e -ire","titleEn":"He sleeps, they open: -ere and -ire verbs","slides":[{"tab":"-ere, -ire","title":"Present of -ere and -ire verbs","sub":"Dormire: dormo, dormi, dorme, dormiamo, dormite, dormono. Leggere: leggo, leggi, legge…","examples":[{"it":"Smaug {dorme} sopra il suo tesoro.","en":"Smaug sleeps on his treasure."},{"it":"Io {leggo} un libro di draghi.","en":"I'm reading a book about dragons."}]}],"more":["Some -ire verbs add -isc-: capisco, preferisco."]},
     "exercises":[{"id":"d4a-pk4-dorme","kind":"vocab","mode":"gap","sentence":"Smaug ___ sopra il tesoro. (dormire)","en":"Smaug sleeps on the treasure.","answer":"dorme","tags":["grammar:g04"],"hint":"Lui: -e.","explain":"Dorme."},{"id":"d4a-pk4-leggo","kind":"vocab","mode":"gap","sentence":"Io ___ un libro. (leggere)","en":"I'm reading a book.","answer":"leggo","tags":["grammar:g04"],"hint":"Io: -o.","explain":"Leggo."},{"id":"d4a-pk4-capisco","kind":"sounds","a":"Non capisco.","b":"Non capo.","correct":0,"en":"I don't understand.","tags":["grammar:g04","phrase:help"],"hint":"-isc-.","why":"Capire → capisco.","explain":"Capisco."}]
    }
   ],
   "practice1":[
    {
     "id":"d4a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g09"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d4a-gap-suoi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ denti sono come spade. (his)",
     "en":"His teeth are like swords.",
     "answer":"I suoi",
     "alt":["i suoi"],
     "tags":["grammar:g09"],
     "hint":"Denti: masculine plural.",
     "explain":"I suoi denti."
    },
    {
     "id":"d4a-gap-mio",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Questo è ___ libro. (my)",
     "en":"This is my book.",
     "answer":"il mio",
     "alt":["Il mio"],
     "tags":["grammar:g09"],
     "hint":"Il libro.",
     "explain":"Il mio libro."
    },
    {
     "id":"d4a-sounds-madre",
     "kind":"sounds",
     "a":"Mia madre legge molto.",
     "b":"La mia madre legge molto.",
     "correct":0,
     "en":"My mother reads a lot.",
     "tags":["grammar:g09"],
     "hint":"Family: no article.",
     "why":"Mia madre.",
     "explain":"Mia madre."
    },
    {
     "id":"d4a-build-sua",
     "kind":"build",
     "en":"Her dragon is big.",
     "tiles":["Il","suo","drago","è","grande"],
     "extra":["sua","la"],
     "tags":["grammar:g09"],
     "hint":"Il drago → il suo.",
     "explain":"Il suo drago."
    }
   ],
   "practice2":[
    {
     "id":"d4a-listen-suoi",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a3",
     "gapped":"I ___ denti sono come spade!",
     "answer":"suoi",
     "tags":["grammar:g09","story:part1"],
     "hint":"His.",
     "explain":"I suoi."
    },
    {
     "id":"d4a-recall-libro",
     "kind":"vocab",
     "mode":"recall",
     "en":"book",
     "answer":"libro",
     "alt":["il libro"],
     "tags":["vocab:libro"],
     "hint":"Mi consiglia un ___?",
     "explain":"Il libro."
    },
    {
     "id":"d4a-recall-uova",
     "kind":"vocab",
     "mode":"recall",
     "en":"eggs",
     "answer":"uova",
     "alt":["le uova"],
     "tags":["vocab:uovo"],
     "hint":"Tre ___ di drago.",
     "explain":"Le uova."
    }
   ],
   "makeItYours":{
    "prompt":"Il mio drago preferito",
    "en":"My favourite dragon",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Che cosa","it":"il libro","en":"the book"},
     {"group":"Che cosa","it":"la serie","en":"the series"},
     {"group":"Che cosa","it":"il film","en":"the film"},
     {"group":"Chi","it":"il mio personaggio preferito","en":"my favourite character"},
     {"group":"Chi","it":"il cattivo","en":"the villain"},
     {"group":"Perché","it":"mi fa ridere","en":"it makes me laugh"},
     {"group":"Perché","it":"mi piacciono i colpi di scena","en":"I like the plot twists"},
     {"group":"Perché","it":"è pieno di avventure","en":"it's full of adventures"}
    ],
    "starter":"Il mio drago preferito è…",
    "minWords":10,
    "lessonWords":["il mio","il suo","i suoi","si chiama","drago"],
    "example":"Il mio drago preferito è Sdentato. È piccolo. I suoi denti sono invisibili. Il suo tesoro è un amico.",
    "speaking":{
     "prompt":"Presenta il tuo drago preferito a voce.",
     "en":"Present your favourite dragon out loud."
    },
    "frames":[
     {"it":"Il mio drago preferito è ___.","en":"My favourite dragon is ….","options":[["Smaug|Smaug","Drogon|Drogon","Sdentato|Toothless"]]},
     {"it":"È ___.","en":"He is ….","options":[["grande|big","piccolo|small","coraggioso|brave"]]},
     {"it":"___ denti sono come spade.","en":"… teeth are like swords.","options":[["!I suoi|His","Il suo|His","Le sue|His"]],"why":["denti is masculine plural: i suoi."]},
     {"it":"Il suo tesoro è ___.","en":"His treasure is ….","options":[["l'oro|gold","un amico|a friend","il pesce|fish"]]},
     {"it":"Il drago ___ chiama Sdentato.","en":"The dragon … called Toothless.","options":[["!si|is","mi|is","ti|is"]],"ask":["chiamarsi"],"why":["il drago = lui: si chiama."]},
     {"it":"Smaug ___ sopra il tesoro.","en":"Smaug … on the treasure.","options":[["!dorme|sleeps","dormo|sleeps","dormono|sleeps"]],"ask":["dormire"],"why":["lui: dorme."]}
    ],
    "blocks":[
     {"type":"words","id":"draghi/famosi@A1-words"}
    ]
   },
   "funFact":{
    "title":"Se abiti vicino a un drago…",
    "titleEn":"If You Live Near a Dragon…",
    "fact":"Nello «Hobbit», Tolkien ha una regola d'oro: se abiti vicino a un drago, non dimenticarlo mai!",
    "factEn":"In The Hobbit, Tolkien has a golden rule: if you live near a dragon, never forget it!",
    "imageId":"smaug-demaret",
    "sourceIds":["hobbit-calc"],
    "kind":"quote",
    "tags":["dragons","books"]
   },
   "atlas":{
    "topic":"Fantasy",
    "place":"La Terra di Mezzo, Westeros, Berk",
    "era":"1937 – oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  }
 },
 "se-esistessero":{
  "journey":{
   "id":"draghi/se-esistessero@A2",
   "lessonKey":"draghi/se-esistessero",
   "level":"A2",
   "minutes":20,
   "title":"E se i draghi esistessero?",
   "titleEn":"What If Dragons Existed?",
   "labels":{
    "hook":"Draghi veri?",
    "practice1":"Vorrei, sarebbe",
    "practice2":"Ripasso: i draghi veri"
   },
   "hook":{
    "question":"Esistono draghi veri, oggi?",
    "en":"Are there real dragons today?",
    "imageId":"komodo-walk",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, mai esistiti","en":"No, never"},{"it":"Solo nei libri","en":"Only in books"}],
     "answer":"Yes, sort of: the Komodo dragon is a real giant lizard, up to three metres long. It just doesn't fly or breathe fire."
    },
    "warmup":[
     {"it":"la lucertola","en":"lizard"},
     {"it":"l'ala, le ali","en":"wing, wings"},
     {"it":"il morso","en":"bite"},
     {"it":"vorrei","en":"I'd like"},
     {"it":"sarebbe","en":"it would be"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Real dragons? One still walks around Indonesia. I'd keep my distance."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Future stem, then -ei, -esti, -ebbe: sar- → sarei, sarebbe."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what would you do with a dragon?"
    },
    "end":{
     "expression":"wink",
     "text":"If dragons existed, I'd want a small one. Foxes are practical."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Indonesia",
     "title":"Un drago vero",
     "titleEn":"A real dragon",
     "blocks":[{"type":"imagerow","imageIds":["komodo-mouth","komodo-walk"]},{"type":"p","sentences":[{"id":"a1","it":"Su alcune isole dell'Indonesia vive un drago vero: il drago di Komodo.","en":"On a few islands of Indonesia lives a real dragon: the Komodo dragon.","gap":{"id":"gp-draghi-se-esistessero-A2","answer":"alcune","options":["alcune","alcuni","alcuno"]}},{"id":"a2","it":"Non vola e non sputa fuoco: è una lucertola gigante.","en":"It doesn't fly and it doesn't breathe fire: it's a giant lizard."},{"id":"a3","it":"Può essere lungo fino a tre metri e pesare circa centotrentacinque chili.","en":"It can be up to three metres long and weigh about a hundred and thirty-five kilos."},{"id":"a4","it":"Il suo morso è velenoso: il sangue della preda non si ferma più.","en":"Its bite is venomous: the prey's blood doesn't stop any more."}]},{"type":"reveal","id":"d5-reveal-mangia","q":"Che cosa mangia di solito un drago di Komodo?","en":"What does a Komodo dragon usually eat?","options":[{"it":"Frutta e foglie","en":"Fruit and leaves"},{"it":"Soprattutto animali già morti","en":"Mostly animals that are already dead","correct":true},{"it":"Solo pesce","en":"Only fish"}],"reveal":{"it":"Soprattutto carcasse, cioè animali già morti. Ma sa anche aspettare nascosto e attaccare maiali, cervi e mucche.","en":"Mostly carrion, that is, animals already dead. But it can also wait in hiding and attack pigs, deer and cattle.","sourceId":"brit-komodo"}},{"type":"useful","id":"d5-useful-biglietto","lead":{"it":"Vuoi vedere un drago di Komodo allo zoo? Alla cassa si dice:","en":"Want to see a Komodo dragon at the zoo? At the ticket desk you say:"},"it":"Vorrei due biglietti, per favore.","en":"I'd like two tickets, please.","when":"At any ticket desk: a zoo, a museum, a train station.","note":"And then: «Quanto costa?» = How much is it?"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Texas",
     "title":"Un drago che volava",
     "titleEn":"A dragon that flew",
     "blocks":[{"type":"image","imageId":"quetzalcoatlus","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Più di sessantasette milioni di anni fa, dove oggi c'è il Texas, volava un rettile enorme: il Quetzalcoatlus.","en":"Over sixty-seven million years ago, where Texas is today, an enormous reptile flew: Quetzalcoatlus."},{"id":"b2","it":"Le sue ali erano lunghe undici metri, come quelle di un piccolo aereo.","en":"Its wings were eleven metres long, like those of a small plane."},{"id":"b3","it":"Mangiava pesci e piccoli animali, come un airone gigante.","en":"It ate fish and small animals, like a giant heron."},{"id":"b4","it":"Non sputava fuoco, ma {sarebbe} un drago perfetto!","en":"It didn't breathe fire, but it would make a perfect dragon!"}]},{"type":"reveal","id":"d5-reveal-volo","q":"Con ali così grandi, come partiva in volo?","en":"With such big wings, how did it take off?","options":[{"it":"Correndo, come un aereo","en":"By running, like a plane"},{"it":"Saltando in alto","en":"By jumping high","correct":true},{"it":"Cadendo da un albero","en":"By dropping from a tree"}],"reveal":{"it":"Saltando! Faceva un salto fino a due metri e mezzo, poi batteva forte le ali. Con ali così lunghe, non poteva correre.","en":"By jumping! It leapt up to two and a half metres, then flapped its wings hard. With wings that long, it couldn't take a running start.","sourceId":"phys-quetz"}},{"type":"exercise","ex":{"id":"d5-gap-sarebbe","kind":"vocab","mode":"gap","sentence":"Non sputava fuoco, ma ___ un drago perfetto. (essere)","en":"It didn't breathe fire, but it would make a perfect dragon.","answer":"sarebbe","tags":["grammar:g23","story:part2"],"hint":"Would be: lui.","explain":"Essere → sarebbe."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · Immaginiamo",
     "title":"E se esistessero davvero?",
     "titleEn":"And if they really existed?",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Adesso immaginiamo: se i draghi esistessero davvero, come {sarebbe} la nostra vita?","en":"Now let's imagine: if dragons really existed, what would our life be like?"},{"id":"c2","it":"Forse {andremmo} a scuola in drago, invece che in autobus.","en":"Maybe we'd go to school by dragon, instead of by bus."},{"id":"c3","it":"Ma un drago grande come Smaug {avrebbe} sempre fame.","en":"But a dragon as big as Smaug would always be hungry."},{"id":"c4","it":"Io {vorrei} un drago piccolo, come Sdentato.","en":"I'd like a small dragon, like Toothless."},{"id":"c5","it":"E tu? Quale drago {vorresti}?","en":"And you? Which dragon would you like?"}]},{"type":"truefalse","id":"d5-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"Il drago di Komodo sputa fuoco.","en":"The Komodo dragon breathes fire.","answer":false,"why":{"it":"No: è una lucertola, ma il suo morso è velenoso.","en":"No: it's a lizard, but its bite is venomous."},"sourceId":"brit-komodo"},{"it":"Il drago di Komodo vive in Indonesia.","en":"The Komodo dragon lives in Indonesia.","answer":true,"why":{"it":"Sì: su Komodo e su alcune isole vicine.","en":"Yes: on Komodo and a few nearby islands."},"sourceId":"brit-komodo"},{"it":"Le ali del Quetzalcoatlus erano lunghe undici metri.","en":"Quetzalcoatlus's wings were eleven metres long.","answer":true,"why":{"it":"Sì: come un piccolo aereo.","en":"Yes: like a small plane."},"sourceId":"phys-quetz"}]},{"type":"exercise","ex":{"id":"d5-recall-ali","kind":"vocab","mode":"recall","en":"wings","answer":"ali","alt":["le ali"],"tags":["vocab:ala"],"hint":"Il Quetzalcoatlus aveva ___ enormi.","explain":"L'ala, le ali (irregular plural)."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "su":{
     "lemma":"su",
     "en":"on",
     "pos":"preposition"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"a few, some",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "isole":{
     "lemma":"isola",
     "en":"islands",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "dell'indonesia":{
     "lemma":"di + l' + Indonesia",
     "en":"of Indonesia",
     "pos":"preposition + article + proper noun"
    },
    "dell'":{
     "lemma":"di + l'",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"before a vowel"
    },
    "indonesia":{
     "lemma":"Indonesia",
     "en":"Indonesia",
     "pos":"proper noun"
    },
    "vive":{
     "lemma":"vivere",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vero":{
     "lemma":"vero",
     "en":"real",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "komodo":{
     "lemma":"Komodo",
     "en":"Komodo",
     "pos":"proper noun",
     "role":"an island of Indonesia"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "vola":{
     "lemma":"volare",
     "en":"flies",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sputa":{
     "lemma":"sputare",
     "en":"spits, breathes (fire)",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«sputare fuoco» = breathe fire"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "una":{
     "lemma":"uno",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "lucertola":{
     "lemma":"lucertola",
     "en":"lizard",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "gigante":{
     "lemma":"gigante",
     "en":"giant",
     "pos":"adjective",
     "infl":"singular"
    },
    "può":{
     "lemma":"potere",
     "en":"can",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "essere":{
     "lemma":"essere",
     "en":"be",
     "pos":"verb",
     "infl":"infinitive"
    },
    "lungo":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "fino a":{
     "lemma":"fino a",
     "en":"up to",
     "pos":"preposition"
    },
    "tre":{
     "lemma":"tre",
     "en":"three",
     "pos":"number"
    },
    "metri":{
     "lemma":"metro",
     "en":"metres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pesare":{
     "lemma":"pesare",
     "en":"weigh",
     "pos":"verb",
     "infl":"infinitive"
    },
    "circa":{
     "lemma":"circa",
     "en":"about",
     "pos":"adverb"
    },
    "centotrentacinque":{
     "lemma":"centotrentacinque",
     "en":"a hundred and thirty-five",
     "pos":"number",
     "role":"135"
    },
    "chili":{
     "lemma":"chilo",
     "en":"kilos",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "il suo":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"article + possessive",
     "infl":"masculine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "morso":{
     "lemma":"morso",
     "en":"bite",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "velenoso":{
     "lemma":"velenoso",
     "en":"venomous",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "sangue":{
     "lemma":"sangue",
     "en":"blood",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "preda":{
     "lemma":"preda",
     "en":"prey",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "si ferma":{
     "lemma":"fermarsi",
     "en":"stops",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ferma":{
     "lemma":"fermarsi",
     "en":"stops",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si ferma»"
    },
    "si":{
     "lemma":"si",
     "en":"itself",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "più":{
     "lemma":"più",
     "en":"any more",
     "pos":"adverb",
     "role":"«non… più» = not any more"
    },
    "più di":{
     "lemma":"più di",
     "en":"more than",
     "pos":"adverb + preposition"
    },
    "sessantasette":{
     "lemma":"sessantasette",
     "en":"sixty-seven",
     "pos":"number",
     "role":"67"
    },
    "milioni":{
     "lemma":"milione",
     "en":"millions",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fa":{
     "lemma":"fa",
     "en":"ago",
     "pos":"adverb",
     "role":"«tre anni fa» = three years ago"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente, singular"
    },
    "texas":{
     "lemma":"Texas",
     "en":"Texas",
     "pos":"proper noun"
    },
    "volava":{
     "lemma":"volare",
     "en":"flew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "un":{
     "lemma":"uno",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "rettile":{
     "lemma":"rettile",
     "en":"reptile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "quetzalcoatlus":{
     "lemma":"Quetzalcoatlus",
     "en":"Quetzalcoatlus",
     "pos":"proper noun",
     "role":"a flying reptile, a pterosaur"
    },
    "le sue":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"article + possessive",
     "infl":"feminine plural"
    },
    "sue":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"possessive",
     "infl":"feminine plural"
    },
    "ali":{
     "lemma":"ala",
     "en":"wings",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "lunghe":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "undici":{
     "lemma":"undici",
     "en":"eleven",
     "pos":"number"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"preposition"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "piccolo":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "aereo":{
     "lemma":"aereo",
     "en":"plane",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mangiava":{
     "lemma":"mangiare",
     "en":"ate",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "pesci":{
     "lemma":"pesce",
     "en":"fish",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "airone":{
     "lemma":"airone",
     "en":"heron",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sputava":{
     "lemma":"sputare",
     "en":"breathed (fire)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "sarebbe":{
     "lemma":"essere",
     "en":"would be",
     "pos":"verb",
     "infl":"condizionale presente, 3rd person singular"
    },
    "perfetto":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "adesso":{
     "lemma":"adesso",
     "en":"now",
     "pos":"adverb"
    },
    "immaginiamo":{
     "lemma":"immaginare",
     "en":"let's imagine",
     "pos":"verb",
     "infl":"imperative, noi"
    },
    "se":{
     "lemma":"se",
     "en":"if",
     "pos":"conjunction"
    },
    "i":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "esistessero":{
     "lemma":"esistere",
     "en":"existed",
     "pos":"verb",
     "infl":"congiuntivo imperfetto, 3rd person plural",
     "role":"after «se»: you'll meet it at B1"
    },
    "davvero":{
     "lemma":"davvero",
     "en":"really",
     "pos":"adverb"
    },
    "la nostra":{
     "lemma":"nostro",
     "en":"our",
     "pos":"article + possessive",
     "infl":"feminine singular"
    },
    "nostra":{
     "lemma":"nostro",
     "en":"our",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "vita":{
     "lemma":"vita",
     "en":"life",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"maybe",
     "pos":"adverb"
    },
    "andremmo":{
     "lemma":"andare",
     "en":"we would go",
     "pos":"verb",
     "infl":"condizionale presente, 1st person plural"
    },
    "a":{
     "lemma":"a",
     "en":"to",
     "pos":"preposition"
    },
    "scuola":{
     "lemma":"scuola",
     "en":"school",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "in":{
     "lemma":"in",
     "en":"by, in",
     "pos":"preposition",
     "role":"«in autobus, in drago» = by bus, by dragon"
    },
    "invece che":{
     "lemma":"invece che",
     "en":"instead of",
     "pos":"conjunction"
    },
    "autobus":{
     "lemma":"autobus",
     "en":"bus",
     "pos":"noun",
     "infl":"masculine"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "smaug":{
     "lemma":"Smaug",
     "en":"Smaug",
     "pos":"proper noun",
     "role":"the dragon of «The Hobbit»"
    },
    "avrebbe":{
     "lemma":"avere",
     "en":"would have",
     "pos":"verb",
     "infl":"condizionale presente, 3rd person singular"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb"
    },
    "fame":{
     "lemma":"fame",
     "en":"hunger",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«avere fame» = be hungry"
    },
    "io":{
     "lemma":"io",
     "en":"I",
     "pos":"pronoun",
     "infl":"subject"
    },
    "vorrei":{
     "lemma":"volere",
     "en":"I would like",
     "pos":"verb",
     "infl":"condizionale presente, 1st person singular"
    },
    "sdentato":{
     "lemma":"Sdentato",
     "en":"Toothless",
     "pos":"proper noun",
     "role":"the dragon of «How to Train Your Dragon»"
    },
    "tu":{
     "lemma":"tu",
     "en":"you",
     "pos":"pronoun",
     "infl":"subject"
    },
    "quale":{
     "lemma":"quale",
     "en":"which",
     "pos":"adjective",
     "infl":"singular"
    },
    "vorresti":{
     "lemma":"volere",
     "en":"you would like",
     "pos":"verb",
     "infl":"condizionale presente, 2nd person singular"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "biglietti":{
     "lemma":"biglietto",
     "en":"tickets",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "per favore":{
     "lemma":"per favore",
     "en":"please",
     "pos":"phrase"
    }
   },
   "phrases":[
    {
     "it":"fino a tre metri",
     "en":"up to three metres"
    },
    {
     "it":"non si ferma più",
     "en":"doesn't stop any more"
    },
    {
     "it":"milioni di anni fa",
     "en":"millions of years ago"
    },
    {
     "it":"come un airone gigante",
     "en":"like a giant heron"
    },
    {
     "it":"se i draghi esistessero",
     "en":"if dragons existed"
    },
    {
     "it":"invece che in autobus",
     "en":"instead of by bus"
    },
    {
     "it":"avrebbe sempre fame",
     "en":"would always be hungry"
    },
    {
     "it":"vorrei due biglietti",
     "en":"I'd like two tickets"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g23",
    "title":"Sarebbe un drago perfetto: il condizionale",
    "titleEn":"It would make a perfect dragon: the conditional",
    "slides":[
     {"tab":"Vorrei","title":"«Would»","sub":"Take the future stem and add -ei, -esti, -ebbe, -emmo, -este, -ebbero: andrei, avrei, sarei, vorrei. The most useful one is vorrei: the polite «I'd like».","columns":[{"head":"io, tu","rows":[{"it":"{vorrei}, {vorresti}"},{"it":"{sarei}, {saresti}"}]},{"head":"lui, noi","accent":true,"rows":[{"it":"{avrebbe}, {avremmo}"},{"it":"{sarebbe}, {andremmo}"}]}],"examples":[{"it":"{Vorrei} due biglietti, per favore.","en":"I'd like two tickets, please."},{"it":"Un drago grande {avrebbe} sempre fame.","en":"A big dragon would always be hungry."}],"fox":"Vorrei is softer than voglio. In a shop, always vorrei."},
     {"tab":"Potrebbe?","title":"Polite requests and dreams","sub":"Potrebbe…? (could you…?, formal), mi piacerebbe (I'd love to), dovresti (you should).","examples":[{"it":"{Potrebbe} aiutarmi?","en":"Could you help me?"},{"it":"Mi {piacerebbe} vedere un drago di Komodo.","en":"I'd love to see a Komodo dragon."},{"it":"{Dovresti} leggere «Lo Hobbit».","en":"You should read «The Hobbit»."}]}
    ],
    "more":["«Se esistessero…, sarebbe…»: the «se» half uses the imperfect subjunctive, which comes at B1. For now, learn it as a block."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g18","title":"Domani andremo allo zoo: il futuro","titleEn":"Tomorrow we'll go to the zoo: the future","slides":[{"tab":"-rò, -rà","title":"Will","sub":"Endings: -rò, -rai, -rà, -remo, -rete, -ranno (visiterò, vedrai). Same stems as the conditional: andrò / andrei, sarò / sarei, avrò / avrei.","examples":[{"it":"Domani {andremo} allo zoo.","en":"Tomorrow we'll go to the zoo."},{"it":"{Vedrai} un drago di Komodo!","en":"You'll see a Komodo dragon!"},{"it":"Il biglietto {costerà} dieci euro.","en":"The ticket will cost ten euros."}]}],"more":["Future = will (andrò); conditional = would (andrei). Listen for the «-rei» / «-rò»."]},
     "exercises":[{"id":"d5-pk18-andremo","kind":"vocab","mode":"gap","sentence":"Domani ___ allo zoo. (andare, noi)","en":"Tomorrow we'll go to the zoo.","answer":"andremo","tags":["grammar:g18"],"hint":"Noi: -remo.","explain":"Andremo."},{"id":"d5-pk18-vedrai","kind":"vocab","mode":"gap","sentence":"___ un drago vero! (vedere, tu)","en":"You'll see a real dragon!","answer":"Vedrai","alt":["vedrai"],"tags":["grammar:g18"],"hint":"Short stem: vedr-.","explain":"Vedrai."},{"id":"d5-pk18-sounds","kind":"sounds","a":"Andrò in Indonesia.","b":"Andrei in Indonesia.","correct":0,"en":"I will go to Indonesia.","tags":["grammar:g18","grammar:g23"],"hint":"Will, not would.","why":"Andrò = I will go; andrei = I would go.","explain":"Andrò."}]
    },
    {
     "grammar":{"stepId":"g49","title":"Questo drago, quel rettile: questo e quello","titleEn":"This dragon, that reptile: questo and quello","slides":[{"tab":"Questo, quello","title":"This and that","sub":"Questo (this, near) agrees like an adjective: questo, questa, questi, queste. Quello (that, far) changes like the article: quel drago, quello zoo, quell'animale, quella, quei, quegli, quelle.","examples":[{"it":"{Questo} drago non vola.","en":"This dragon doesn't fly."},{"it":"Come {quelle} di un piccolo aereo.","en":"Like those of a small plane."},{"it":"Quanto costa {quel} biglietto?","en":"How much is that ticket?"}]}],"more":["In a shop, point and say: «Questo, per favore» = This one, please."]},
     "exercises":[{"id":"d5-pk49-quel","kind":"vocab","mode":"gap","sentence":"Guarda ___ drago laggiù! (that)","en":"Look at that dragon over there!","answer":"quel","tags":["grammar:g49"],"hint":"Like «il».","explain":"Il drago → quel drago."},{"id":"d5-pk49-queste","kind":"vocab","mode":"gap","sentence":"___ ali sono enormi. (these)","en":"These wings are enormous.","answer":"Queste","alt":["queste"],"tags":["grammar:g49"],"hint":"Ali: feminine plural.","explain":"Queste ali."},{"id":"d5-pk49-build","kind":"build","en":"This one, please.","tiles":["Questo,","per","favore."],"extra":["Quello","Quel"],"tags":["grammar:g49","phrase:shop"],"hint":"Near you.","explain":"Questo, per favore."}]
    }
   ],
   "practice1":[
    {
     "id":"d5-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g23"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d5-gap-vorrei",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ due biglietti, per favore. (volere, io)",
     "en":"I'd like two tickets, please.",
     "answer":"Vorrei",
     "alt":["vorrei"],
     "tags":["grammar:g23","phrase:shop"],
     "hint":"Polite: would like.",
     "explain":"Vorrei."
    },
    {
     "id":"d5-gap-avrebbe",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Un drago grande ___ sempre fame. (avere)",
     "en":"A big dragon would always be hungry.",
     "answer":"avrebbe",
     "tags":["grammar:g23","story:part3"],
     "hint":"Lui: -ebbe.",
     "explain":"Avrebbe."
    },
    {
     "id":"d5-sounds-potrebbe",
     "kind":"sounds",
     "a":"Potrebbe aiutarmi?",
     "b":"Può aiutarmi o no?",
     "correct":0,
     "en":"Could you help me? (polite)",
     "tags":["grammar:g23","phrase:help"],
     "hint":"Softer.",
     "why":"The conditional makes a request polite.",
     "explain":"Potrebbe aiutarmi?"
    },
    {
     "id":"d5-build-piacerebbe",
     "kind":"build",
     "en":"I'd love to see a dragon.",
     "tiles":["Mi","piacerebbe","vedere","un","drago"],
     "extra":["piace","vorrebbe"],
     "tags":["grammar:g23"],
     "hint":"Mi piacerebbe + verb.",
     "explain":"Mi piacerebbe vedere un drago."
    },
    {
     "id":"d5-gap-quanto",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Quanto ___ il biglietto? (costare)",
     "en":"How much is the ticket?",
     "answer":"costa",
     "tags":["phrase:shop"],
     "hint":"Lui: -a.",
     "explain":"Quanto costa?"
    }
   ],
   "practice2":[
    {
     "id":"d5-listen-sarebbe",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b4",
     "gapped":"Non sputava fuoco, ma ___ un drago perfetto!",
     "answer":"sarebbe",
     "tags":["grammar:g23","story:part2"],
     "hint":"Would be.",
     "explain":"Sarebbe."
    },
    {
     "id":"d5-recall-lucertola",
     "kind":"vocab",
     "mode":"recall",
     "en":"lizard",
     "answer":"lucertola",
     "alt":["la lucertola"],
     "tags":["vocab:lucertola"],
     "hint":"Il drago di Komodo è una ___ gigante.",
     "explain":"La lucertola."
    },
    {
     "id":"d5-recall-biglietto",
     "kind":"vocab",
     "mode":"recall",
     "en":"ticket",
     "answer":"biglietto",
     "alt":["il biglietto"],
     "tags":["vocab:biglietto"],
     "hint":"Vorrei un ___, per favore.",
     "explain":"Il biglietto, i biglietti."
    },
    {
     "id":"d5-recall-autobus",
     "kind":"vocab",
     "mode":"recall",
     "en":"bus",
     "answer":"autobus",
     "alt":["l'autobus"],
     "tags":["vocab:autobus"],
     "hint":"Vado a scuola in ___.",
     "explain":"L'autobus (same in the plural)."
    }
   ],
   "makeItYours":{
    "prompt":"Se avessi un drago, che cosa faresti?",
    "en":"If you had a dragon, what would you do?",
    "hints":["Use the conditional: andrei, vorrei, sarebbe, avrebbe.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"andrei al mare","en":"I'd go to the sea"},
     {"group":"Dove","it":"volerei sopra le montagne","en":"I'd fly over the mountains"},
     {"group":"Il drago","it":"sarebbe piccolo","en":"it would be small"},
     {"group":"Il drago","it":"avrebbe le ali","en":"it would have wings"},
     {"group":"Il drago","it":"mangerebbe pesce","en":"it would eat fish"},
     {"group":"Io","it":"vorrei","en":"I'd like"},
     {"group":"Io","it":"mi piacerebbe","en":"I'd love to"},
     {"group":"Io","it":"non andrei più in autobus","en":"I wouldn't take the bus any more"}
    ],
    "starter":"Se avessi un drago…",
    "minWords":25,
    "lessonWords":["vorrei","sarebbe","avrebbe","andrei","drago","ali"],
    "example":"Se avessi un drago, vorrei un drago piccolo, come Sdentato. Sarebbe verde e avrebbe le ali grandi. La mattina non andrei più in autobus: andrei a lavoro in drago! Il fine settimana voleremmo insieme sopra le montagne.",
    "speaking":{
     "prompt":"Racconta a voce che cosa faresti con un drago.",
     "en":"Say out loud what you'd do with a dragon."
    },
    "blocks":[
     {"type":"words","id":"draghi/se-esistessero@A2-words"}
    ]
   },
   "funFact":{
    "title":"Un morso pericoloso",
    "titleEn":"A dangerous bite",
    "fact":"Il drago di Komodo non sputa fuoco, ma il suo morso è velenoso: il veleno impedisce al sangue della preda di coagularsi.",
    "factEn":"The Komodo dragon doesn't breathe fire, but its bite is venomous: the venom stops the prey's blood from clotting.",
    "imageId":"komodo-mouth",
    "sourceIds":["brit-komodo"],
    "kind":"specimen",
    "tags":["dragons","animals"]
   },
   "atlas":{
    "topic":"Scienza",
    "place":"Komodo (Indonesia), Texas",
    "era":"67 milioni di anni fa – oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"draghi/se-esistessero@A1",
   "lessonKey":"draghi/se-esistessero",
   "level":"A1",
   "minutes":15,
   "title":"E se i draghi esistessero?",
   "titleEn":"What If Dragons Existed?",
   "labels":{
    "hook":"Draghi veri?",
    "practice1":"Posso, voglio, devo",
    "practice2":"Ripasso: i draghi veri"
   },
   "hook":{
    "question":"Esistono draghi veri, oggi?",
    "en":"Are there real dragons today?",
    "imageId":"komodo-walk",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, mai esistiti","en":"No, never"},{"it":"Solo nei libri","en":"Only in books"}],
     "answer":"Yes, sort of: the Komodo dragon is a real giant lizard, up to three metres long. It just doesn't fly or breathe fire."
    },
    "warmup":[
     {"it":"la lucertola","en":"lizard"},
     {"it":"l'ala, le ali","en":"wing, wings"},
     {"it":"il morso","en":"bite"},
     {"it":"vorrei","en":"I'd like"},
     {"it":"sarebbe","en":"it would be"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"After posso, voglio, devo the next verb stays as it is: volare, saltare."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build a card about your own dragon!"
    },
    "end":{
     "expression":"wink",
     "text":"If dragons existed, I'd want a small one. Foxes are practical."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Indonesia",
     "title":"Un drago vero",
     "titleEn":"A real dragon",
     "blocks":[{"type":"imagerow","imageIds":["komodo-mouth","komodo-walk"]},{"type":"p","sentences":[{"id":"e1","it":"A Komodo e in poche isole vicine dell'Indonesia vive un vero drago: il drago di Komodo.","en":"On Komodo and a few nearby islands of Indonesia lives a real dragon: the Komodo dragon."},{"id":"a1","it":"Il drago di Komodo è una lucertola gigante.","en":"The Komodo dragon is a giant lizard.","gap":{"id":"gp-draghi-se-esistessero-A1","answer":"una","options":["una","un","uno"]}},{"id":"a2","it":"Non {può} volare.","en":"It can't fly."},{"id":"a3","it":"È lungo fino a tre metri!","en":"It's up to three metres long!"},{"id":"a4","it":"Il suo morso è velenoso.","en":"Its bite is venomous."}]},{"type":"reveal","id":"d5-reveal-mangia","q":"Che cosa mangia di solito un drago di Komodo?","en":"What does a Komodo dragon usually eat?","options":[{"it":"Frutta e foglie","en":"Fruit and leaves"},{"it":"Soprattutto animali già morti","en":"Mostly animals that are already dead","correct":true},{"it":"Solo pesce","en":"Only fish"}],"reveal":{"it":"Soprattutto carcasse, cioè animali già morti. Ma sa anche aspettare nascosto e attaccare maiali, cervi e mucche.","en":"Mostly carrion, that is, animals already dead. But it can also wait in hiding and attack pigs, deer and cattle.","sourceId":"brit-komodo"}},{"type":"useful","id":"d5-useful-biglietto","lead":{"it":"Allo zoo:","en":"At the zoo:"},"it":"Posso avere due biglietti, per favore?","en":"Can I have two tickets, please?","when":"At any ticket desk: a zoo, a museum, a station.","note":"Then: «Quanto costa?» = How much is it?"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Texas",
     "title":"Un drago che volava",
     "titleEn":"A dragon that flew",
     "blocks":[{"type":"image","imageId":"quetzalcoatlus","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Più di 67 milioni di anni fa, dove oggi c'è il Texas, viveva un enorme rettile volante: il Quetzalcoatlus. Mangiava pesci e piccoli animali, come un airone gigante.","en":"Over 67 million years ago, where Texas is today, an enormous flying reptile lived: Quetzalcoatlus. It ate fish and small animals, like a giant heron."},{"id":"b1","it":"Le sue ali sono lunghe undici metri.","en":"Its wings are eleven metres long."},{"id":"b2","it":"Sono come le ali di un piccolo aereo!","en":"They're like the wings of a small plane!"},{"id":"b3","it":"Per volare {deve} saltare in alto.","en":"To fly, it has to jump high."}]},{"type":"reveal","id":"d5-reveal-volo","q":"Con ali così grandi, come partiva in volo?","en":"With such big wings, how did it take off?","options":[{"it":"Correndo, come un aereo","en":"By running, like a plane"},{"it":"Saltando in alto","en":"By jumping high","correct":true},{"it":"Cadendo da un albero","en":"By dropping from a tree"}],"reveal":{"it":"Saltando! Faceva un salto fino a due metri e mezzo, poi batteva forte le ali. Con ali così lunghe, non poteva correre.","en":"By jumping! It leapt up to two and a half metres, then flapped its wings hard. With wings that long, it couldn't take a running start.","sourceId":"phys-quetz"}},{"type":"exercise","ex":{"id":"d5a-gap-deve","kind":"vocab","mode":"gap","sentence":"Per volare ___ saltare. (dovere)","en":"To fly, it has to jump.","answer":"deve","tags":["grammar:g44","story:part2"],"hint":"Lui: dev-.","explain":"Deve saltare."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · Immaginiamo",
     "title":"E se esistessero davvero?",
     "titleEn":"And if they really existed?",
     "blocks":[{"type":"image","imageId":"long","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e3","it":"Ora immaginiamo: e se i draghi esistono davvero?","en":"Now let's imagine: what if dragons really existed?"},{"id":"c1","it":"Io {voglio} un drago piccolo.","en":"I want a small dragon."},{"id":"c2","it":"Con il mio drago {posso} volare a scuola!","en":"With my dragon I can fly to school!"},{"id":"c3","it":"Ma un drago grande ha sempre fame.","en":"But a big dragon is always hungry."},{"id":"c4","it":"E tu? Quale drago {vuoi}?","en":"And you? Which dragon do you want?"}]},{"type":"truefalse","id":"d5-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il drago di Komodo può volare.","en":"The Komodo dragon can fly.","answer":false,"why":{"it":"Falso!","en":"False: it's a lizard."},"sourceId":"brit-komodo"},{"it":"Il drago di Komodo vive in Indonesia.","en":"The Komodo dragon lives in Indonesia.","answer":true,"why":{"it":"Vero!","en":"True: on Komodo and nearby islands."},"sourceId":"brit-komodo"},{"it":"Le ali del Quetzalcoatlus sono piccole.","en":"Quetzalcoatlus's wings are small.","answer":false,"why":{"it":"Falso: undici metri!","en":"False: eleven metres!"},"sourceId":"phys-quetz"}]},{"type":"exercise","ex":{"id":"d5a-recall-ali","kind":"vocab","mode":"recall","en":"wings","answer":"ali","alt":["le ali"],"tags":["vocab:ala"],"hint":"Le ___ del drago.","explain":"L'ala, le ali."}}]
    }
   ],
   "annotations":{
    "drago":{
     "lemma":"drago",
     "en":"dragon",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "draghi":{
     "lemma":"drago",
     "en":"dragons",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-go → -ghi"
    },
    "mostro":{
     "lemma":"mostro",
     "en":"monster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fuoco":{
     "lemma":"fuoco",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oro":{
     "lemma":"oro",
     "en":"gold",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tesoro":{
     "lemma":"tesoro",
     "en":"treasure",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story, history",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "su":{
     "lemma":"su",
     "en":"on",
     "pos":"preposition"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"a few, some",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "isole":{
     "lemma":"isola",
     "en":"islands",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "dell'indonesia":{
     "lemma":"di + l' + Indonesia",
     "en":"of Indonesia",
     "pos":"preposition + article + proper noun"
    },
    "dell'":{
     "lemma":"di + l'",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"before a vowel"
    },
    "indonesia":{
     "lemma":"Indonesia",
     "en":"Indonesia",
     "pos":"proper noun"
    },
    "vive":{
     "lemma":"vivere",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vero":{
     "lemma":"vero",
     "en":"real",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "di":{
     "lemma":"di",
     "en":"of",
     "pos":"preposition"
    },
    "komodo":{
     "lemma":"Komodo",
     "en":"Komodo",
     "pos":"proper noun",
     "role":"an island of Indonesia"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "vola":{
     "lemma":"volare",
     "en":"flies",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sputa":{
     "lemma":"sputare",
     "en":"spits, breathes (fire)",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«sputare fuoco» = breathe fire"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "una":{
     "lemma":"uno",
     "en":"a",
     "pos":"article",
     "infl":"feminine singular"
    },
    "lucertola":{
     "lemma":"lucertola",
     "en":"lizard",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "gigante":{
     "lemma":"gigante",
     "en":"giant",
     "pos":"adjective",
     "infl":"singular"
    },
    "può":{
     "lemma":"potere",
     "en":"can",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "essere":{
     "lemma":"essere",
     "en":"be",
     "pos":"verb",
     "infl":"infinitive"
    },
    "lungo":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "fino a":{
     "lemma":"fino a",
     "en":"up to",
     "pos":"preposition"
    },
    "tre":{
     "lemma":"tre",
     "en":"three",
     "pos":"number"
    },
    "metri":{
     "lemma":"metro",
     "en":"metres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pesare":{
     "lemma":"pesare",
     "en":"weigh",
     "pos":"verb",
     "infl":"infinitive"
    },
    "circa":{
     "lemma":"circa",
     "en":"about",
     "pos":"adverb"
    },
    "centotrentacinque":{
     "lemma":"centotrentacinque",
     "en":"a hundred and thirty-five",
     "pos":"number",
     "role":"135"
    },
    "chili":{
     "lemma":"chilo",
     "en":"kilos",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "il suo":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"article + possessive",
     "infl":"masculine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "morso":{
     "lemma":"morso",
     "en":"bite",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "velenoso":{
     "lemma":"velenoso",
     "en":"venomous",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "sangue":{
     "lemma":"sangue",
     "en":"blood",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "preda":{
     "lemma":"preda",
     "en":"prey",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "si ferma":{
     "lemma":"fermarsi",
     "en":"stops",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ferma":{
     "lemma":"fermarsi",
     "en":"stops",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si ferma»"
    },
    "si":{
     "lemma":"si",
     "en":"itself",
     "pos":"pronoun",
     "infl":"reflexive"
    },
    "più":{
     "lemma":"più",
     "en":"any more",
     "pos":"adverb",
     "role":"«non… più» = not any more"
    },
    "più di":{
     "lemma":"più di",
     "en":"more than",
     "pos":"adverb + preposition"
    },
    "sessantasette":{
     "lemma":"sessantasette",
     "en":"sixty-seven",
     "pos":"number",
     "role":"67"
    },
    "milioni":{
     "lemma":"milione",
     "en":"millions",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fa":{
     "lemma":"fa",
     "en":"ago",
     "pos":"adverb",
     "role":"«tre anni fa» = three years ago"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente, singular"
    },
    "texas":{
     "lemma":"Texas",
     "en":"Texas",
     "pos":"proper noun"
    },
    "volava":{
     "lemma":"volare",
     "en":"flew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "un":{
     "lemma":"uno",
     "en":"a",
     "pos":"article",
     "infl":"masculine singular"
    },
    "rettile":{
     "lemma":"rettile",
     "en":"reptile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "quetzalcoatlus":{
     "lemma":"Quetzalcoatlus",
     "en":"Quetzalcoatlus",
     "pos":"proper noun",
     "role":"a flying reptile, a pterosaur"
    },
    "le sue":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"article + possessive",
     "infl":"feminine plural"
    },
    "sue":{
     "lemma":"suo",
     "en":"its, his, her",
     "pos":"possessive",
     "infl":"feminine plural"
    },
    "ali":{
     "lemma":"ala",
     "en":"wings",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "lunghe":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "undici":{
     "lemma":"undici",
     "en":"eleven",
     "pos":"number"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"preposition"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "piccolo":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "aereo":{
     "lemma":"aereo",
     "en":"plane",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mangiava":{
     "lemma":"mangiare",
     "en":"ate",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "pesci":{
     "lemma":"pesce",
     "en":"fish",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "airone":{
     "lemma":"airone",
     "en":"heron",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sputava":{
     "lemma":"sputare",
     "en":"breathed (fire)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "sarebbe":{
     "lemma":"essere",
     "en":"would be",
     "pos":"verb",
     "infl":"condizionale presente, 3rd person singular"
    },
    "perfetto":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "adesso":{
     "lemma":"adesso",
     "en":"now",
     "pos":"adverb"
    },
    "immaginiamo":{
     "lemma":"immaginare",
     "en":"let's imagine",
     "pos":"verb",
     "infl":"imperative, noi"
    },
    "se":{
     "lemma":"se",
     "en":"if",
     "pos":"conjunction"
    },
    "i":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "esistessero":{
     "lemma":"esistere",
     "en":"existed",
     "pos":"verb",
     "infl":"congiuntivo imperfetto, 3rd person plural",
     "role":"after «se»: you'll meet it at B1"
    },
    "davvero":{
     "lemma":"davvero",
     "en":"really",
     "pos":"adverb"
    },
    "la nostra":{
     "lemma":"nostro",
     "en":"our",
     "pos":"article + possessive",
     "infl":"feminine singular"
    },
    "nostra":{
     "lemma":"nostro",
     "en":"our",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "vita":{
     "lemma":"vita",
     "en":"life",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"maybe",
     "pos":"adverb"
    },
    "andremmo":{
     "lemma":"andare",
     "en":"we would go",
     "pos":"verb",
     "infl":"condizionale presente, 1st person plural"
    },
    "a":{
     "lemma":"a",
     "en":"to",
     "pos":"preposition"
    },
    "scuola":{
     "lemma":"scuola",
     "en":"school",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "in":{
     "lemma":"in",
     "en":"by, in",
     "pos":"preposition",
     "role":"«in autobus, in drago» = by bus, by dragon"
    },
    "invece che":{
     "lemma":"invece che",
     "en":"instead of",
     "pos":"conjunction"
    },
    "autobus":{
     "lemma":"autobus",
     "en":"bus",
     "pos":"noun",
     "infl":"masculine"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "smaug":{
     "lemma":"Smaug",
     "en":"Smaug",
     "pos":"proper noun",
     "role":"the dragon of «The Hobbit»"
    },
    "avrebbe":{
     "lemma":"avere",
     "en":"would have",
     "pos":"verb",
     "infl":"condizionale presente, 3rd person singular"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb"
    },
    "fame":{
     "lemma":"fame",
     "en":"hunger",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«avere fame» = be hungry"
    },
    "io":{
     "lemma":"io",
     "en":"I",
     "pos":"pronoun",
     "infl":"subject"
    },
    "vorrei":{
     "lemma":"volere",
     "en":"I would like",
     "pos":"verb",
     "infl":"condizionale presente, 1st person singular"
    },
    "sdentato":{
     "lemma":"Sdentato",
     "en":"Toothless",
     "pos":"proper noun",
     "role":"the dragon of «How to Train Your Dragon»"
    },
    "tu":{
     "lemma":"tu",
     "en":"you",
     "pos":"pronoun",
     "infl":"subject"
    },
    "quale":{
     "lemma":"quale",
     "en":"which",
     "pos":"adjective",
     "infl":"singular"
    },
    "vorresti":{
     "lemma":"volere",
     "en":"you would like",
     "pos":"verb",
     "infl":"condizionale presente, 2nd person singular"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "biglietti":{
     "lemma":"biglietto",
     "en":"tickets",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "per favore":{
     "lemma":"per favore",
     "en":"please",
     "pos":"phrase"
    },
    "volare":{
     "lemma":"volare",
     "en":"fly",
     "pos":"verb",
     "infl":"infinitive"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "le":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "per":{
     "lemma":"per",
     "en":"to, in order to",
     "pos":"preposition"
    },
    "deve":{
     "lemma":"dovere",
     "en":"has to",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "saltare":{
     "lemma":"saltare",
     "en":"jump",
     "pos":"verb",
     "infl":"infinitive"
    },
    "in alto":{
     "lemma":"in alto",
     "en":"high, up",
     "pos":"adverb"
    },
    "voglio":{
     "lemma":"volere",
     "en":"I want",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "il mio":{
     "lemma":"mio",
     "en":"my",
     "pos":"article + possessive",
     "infl":"masculine singular"
    },
    "mio":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "posso":{
     "lemma":"potere",
     "en":"I can",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«avere fame» = be hungry"
    },
    "vuoi":{
     "lemma":"volere",
     "en":"you want",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine plural"
    }
   },
   "phrases":[
    {
     "it":"fino a tre metri",
     "en":"up to three metres"
    },
    {
     "it":"non si ferma più",
     "en":"doesn't stop any more"
    },
    {
     "it":"milioni di anni fa",
     "en":"millions of years ago"
    },
    {
     "it":"come un airone gigante",
     "en":"like a giant heron"
    },
    {
     "it":"se i draghi esistessero",
     "en":"if dragons existed"
    },
    {
     "it":"invece che in autobus",
     "en":"instead of by bus"
    },
    {
     "it":"avrebbe sempre fame",
     "en":"would always be hungry"
    },
    {
     "it":"vorrei due biglietti",
     "en":"I'd like two tickets"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g44",
    "title":"Non può volare: potere, volere, dovere",
    "titleEn":"It can't fly: potere, volere, dovere",
    "slides":[
     {"tab":"Posso, voglio","title":"Can, want, must + infinitive","sub":"Potere (can), volere (want), dovere (must, have to), then a verb in the infinitive: posso volare, voglio vedere, deve saltare.","columns":[{"head":"io","rows":[{"it":"{posso}"},{"it":"{voglio}"},{"it":"{devo}"}]},{"head":"tu","rows":[{"it":"{puoi}"},{"it":"{vuoi}"},{"it":"{devi}"}]},{"head":"lui, lei","accent":true,"rows":[{"it":"{può}"},{"it":"{vuole}"},{"it":"{deve}"}]}],"examples":[{"it":"Il drago di Komodo non {può} volare.","en":"The Komodo dragon can't fly."},{"it":"Per volare {deve} saltare.","en":"To fly, it has to jump."}]},
     {"tab":"Posso avere…?","title":"Polite requests","sub":"«Posso avere…?» is the easiest polite request in a shop, a bar or at a ticket desk.","examples":[{"it":"{Posso} avere due biglietti, per favore?","en":"Can I have two tickets, please?"},{"it":"{Posso} entrare?","en":"May I come in?"}],"fox":"Voglio is a bit strong for a request. In a shop say posso avere… or vorrei."}
    ],
    "more":["Plural: possiamo, vogliamo, dobbiamo; potete, volete, dovete; possono, vogliono, devono."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g10","title":"Vado allo zoo: verbi irregolari","titleEn":"I'm going to the zoo: irregular verbs","slides":[{"tab":"Andare, fare","title":"Learn these by heart","sub":"Andare: vado, vai, va, andiamo, andate, vanno. Fare: faccio, fai, fa, facciamo, fate, fanno.","examples":[{"it":"Domani {vado} allo zoo.","en":"Tomorrow I'm going to the zoo."},{"it":"Il drago {fa} un salto.","en":"The dragon makes a jump."}]}],"more":["Also: vengo (I come), sto (I am, I stay), dico (I say), esco (I go out)."]},
     "exercises":[{"id":"d5a-pk10-vado","kind":"vocab","mode":"gap","sentence":"Domani ___ allo zoo. (andare, io)","en":"Tomorrow I'm going to the zoo.","answer":"vado","tags":["grammar:g10"],"hint":"Irregular: v-.","explain":"Vado."},{"id":"d5a-pk10-fa","kind":"vocab","mode":"gap","sentence":"Il Quetzalcoatlus ___ un salto. (fare)","en":"Quetzalcoatlus makes a jump.","answer":"fa","tags":["grammar:g10"],"hint":"Lui.","explain":"Fa."},{"id":"d5a-pk10-vanno","kind":"sounds","a":"I bambini vanno a scuola.","b":"I bambini andano a scuola.","correct":0,"en":"The children go to school.","tags":["grammar:g10"],"hint":"Irregular.","why":"Andare → vanno.","explain":"Vanno."}]
    },
    {
     "grammar":{"stepId":"g45","title":"Ha sempre fame: sempre, spesso, mai","titleEn":"It's always hungry: sempre, spesso, mai","slides":[{"tab":"Sempre, mai","title":"How often?","sub":"Sempre (always), spesso (often), a volte (sometimes), mai (never: non… mai).","examples":[{"it":"Un drago grande ha {sempre} fame.","en":"A big dragon is always hungry."},{"it":"Il drago di Komodo {non} vola {mai}.","en":"The Komodo dragon never flies."},{"it":"Vado {spesso} allo zoo.","en":"I often go to the zoo."}]}],"more":["Present + da: studio l'italiano da un mese = I've been studying Italian for a month."]},
     "exercises":[{"id":"d5a-pk45-sempre","kind":"vocab","mode":"gap","sentence":"Un drago grande ha ___ fame. (always)","en":"A big dragon is always hungry.","answer":"sempre","tags":["grammar:g45","story:part3"],"hint":"Always.","explain":"Sempre."},{"id":"d5a-pk45-mai","kind":"build","en":"It never flies.","tiles":["Non","vola","mai"],"extra":["sempre","spesso"],"tags":["grammar:g45"],"hint":"Non… mai.","explain":"Non vola mai."},{"id":"d5a-pk45-spesso","kind":"vocab","mode":"gap","sentence":"Vado ___ allo zoo. (often)","en":"I often go to the zoo.","answer":"spesso","tags":["grammar:g45"],"hint":"Often.","explain":"Spesso."}]
    }
   ],
   "practice1":[
    {
     "id":"d5a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g44"],
     "hint":"",
     "explain":""
    },
    {
     "id":"d5a-gap-puo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il drago di Komodo non ___ volare. (potere)",
     "en":"The Komodo dragon can't fly.",
     "answer":"può",
     "alt":["puo"],
     "tags":["grammar:g44","story:part1"],
     "hint":"Lui.",
     "explain":"Può."
    },
    {
     "id":"d5a-gap-voglio",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Io ___ un drago piccolo. (volere)",
     "en":"I want a small dragon.",
     "answer":"voglio",
     "tags":["grammar:g44","story:part3"],
     "hint":"Io: vogl-.",
     "explain":"Voglio."
    },
    {
     "id":"d5a-sounds-posso",
     "kind":"sounds",
     "a":"Posso avere un biglietto, per favore?",
     "b":"Posso ho un biglietto, per favore?",
     "correct":0,
     "en":"Can I have a ticket, please?",
     "tags":["grammar:g44","phrase:shop"],
     "hint":"Posso + infinitive.",
     "why":"After posso: avere, not ho.",
     "explain":"Posso avere…?"
    },
    {
     "id":"d5a-build-devo",
     "kind":"build",
     "en":"I have to go to school.",
     "tiles":["Devo","andare","a","scuola"],
     "extra":["vado","deve"],
     "tags":["grammar:g44"],
     "hint":"Devo + infinitive.",
     "explain":"Devo andare a scuola."
    }
   ],
   "practice2":[
    {
     "id":"d5a-listen-deve",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b3",
     "gapped":"Per volare ___ saltare in alto.",
     "answer":"deve",
     "tags":["grammar:g44","story:part2"],
     "hint":"Has to.",
     "explain":"Deve."
    },
    {
     "id":"d5a-recall-lucertola",
     "kind":"vocab",
     "mode":"recall",
     "en":"lizard",
     "answer":"lucertola",
     "alt":["la lucertola"],
     "tags":["vocab:lucertola"],
     "hint":"Una ___ gigante.",
     "explain":"La lucertola."
    },
    {
     "id":"d5a-recall-biglietto",
     "kind":"vocab",
     "mode":"recall",
     "en":"ticket",
     "answer":"biglietto",
     "alt":["il biglietto"],
     "tags":["vocab:biglietto"],
     "hint":"Posso avere un ___?",
     "explain":"Il biglietto."
    }
   ],
   "makeItYours":{
    "prompt":"Il mio drago",
    "en":"My dragon",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Dove","it":"andrei al mare","en":"I'd go to the sea"},
     {"group":"Dove","it":"volerei sopra le montagne","en":"I'd fly over the mountains"},
     {"group":"Il drago","it":"sarebbe piccolo","en":"it would be small"},
     {"group":"Il drago","it":"avrebbe le ali","en":"it would have wings"},
     {"group":"Il drago","it":"mangerebbe pesce","en":"it would eat fish"},
     {"group":"Io","it":"vorrei","en":"I'd like"},
     {"group":"Io","it":"mi piacerebbe","en":"I'd love to"},
     {"group":"Io","it":"non andrei più in autobus","en":"I wouldn't take the bus any more"}
    ],
    "starter":"Voglio un drago…",
    "minWords":10,
    "lessonWords":["posso","voglio","può","deve","drago"],
    "example":"Voglio un drago piccolo. Il mio drago può volare. Con il mio drago posso andare al mare. Il mio drago mangia pesce.",
    "speaking":{
     "prompt":"Presenta il tuo drago a voce.",
     "en":"Present your dragon out loud."
    },
    "frames":[
     {"it":"Voglio un drago ___.","en":"I want a … dragon.","options":[["piccolo|small","grande|big","verde|green"]]},
     {"it":"Il mio drago ___ volare.","en":"My dragon … fly.","options":[["!può|can","posso|can","puoi|can"]],"ask":["potere"],"why":["il mio drago = lui: può."]},
     {"it":"Con il mio drago posso ___.","en":"With my dragon I can ….","options":[["andare a scuola|go to school","andare al mare|go to the sea","visitare l'Indonesia|visit Indonesia"]]},
     {"it":"Ogni mattina ___ a scuola in drago.","en":"Every morning I … to school by dragon.","options":[["!vado|go","ando|go","va|go"]],"ask":["andare, io"],"why":["andare is irregular: io vado."]},
     {"it":"Il mio drago ___ mangia ___.","en":"My dragon … eats ….","options":[["sempre|always","spesso|often","a volte|sometimes"],["pesce|fish","la pizza|pizza","frutta|fruit"]]},
     {"it":"Per volare il drago ___ saltare.","en":"To fly, the dragon … jump.","options":[["!deve|has to","devo|has to","dobbiamo|has to"]],"ask":["dovere"],"why":["il drago = lui: deve."]}
    ],
    "blocks":[
     {"type":"words","id":"draghi/se-esistessero@A1-words"}
    ]
   },
   "funFact":{
    "title":"Un morso pericoloso",
    "titleEn":"A dangerous bite",
    "fact":"Il drago di Komodo non sputa fuoco, ma il suo morso è velenoso!",
    "factEn":"The Komodo dragon doesn't breathe fire, but its bite is venomous: the venom stops the prey's blood from clotting.",
    "imageId":"komodo-mouth",
    "sourceIds":["brit-komodo"],
    "kind":"specimen",
    "tags":["dragons","animals"]
   },
   "atlas":{
    "topic":"Scienza",
    "place":"Komodo (Indonesia), Texas",
    "era":"67 milioni di anni fa – oggi"
   },
   "images":[
    {
     "id":"sdentato",
     "src":"images/d1297e973a8b.png",
     "title":"Flying Toothless Download HD",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":false,
     "alt":"Toothless, a black dragon with green eyes and a wide grin, flying towards the viewer with his wings spread",
     "caption":"Toothless in the films.",
     "ratio":1.378494623655914
    },
    {
     "id":"quetzalcoatlus",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Quetzalcoatlus skeleton or life-size model, with its very long wings",
     "caption":"Quetzalcoatlus.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-robe",
     "src":"",
     "title":"",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "placeholder":true,
     "alt":"A Chinese emperor's yellow silk robe embroidered with dragons",
     "caption":"A robe with dragons.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-boat",
     "src":"images/9e92da958dda.jpg",
     "title":"Chinese dragon boat head",
     "creator":"Shankar S. from Dubai, United Arab Emirates",
     "sourceUrl":"",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":false,
     "alt":"The carved, brightly painted head of a dragon boat, with big teeth, a round eye and a rooster on top",
     "caption":"A dragon boat.",
     "ratio":1.509433962264151
    },
    {
     "id":"wawel",
     "src":"images/0b91e253b245.avif",
     "title":"The Wawel dragon statue, Kraków",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A metal dragon statue on a rock at night, with real flames coming out of its mouth",
     "caption":"The Wawel dragon, Kraków.",
     "ratio":0.6629834254143646
    },
    {
     "id":"long",
     "src":"images/6d6cf0d2ac09.jpg",
     "title":"Dragon on a Nine-Dragon Wall",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long yellow Chinese dragon in glazed tiles, with five-clawed feet, over green waves",
     "caption":"A Chinese dragon in tiles.",
     "ratio":1.4285714285714286
    },
    {
     "id":"serpent-temple",
     "src":"images/08645e6725f6.avif",
     "title":"Feathered serpent, Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone serpent head with big teeth, surrounded by a collar of stone feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"serpent-head",
     "src":"images/26eec9c7dc76.avif",
     "title":"Feathered-serpent head from Teotihuacan",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painted stone serpent head with a spiral eye, open jaws and a ring of feathers",
     "caption":"A feathered serpent, Teotihuacan.",
     "ratio":1.3333333333333333
    },
    {
     "id":"dragon-ai",
     "src":"images/91d11f87dbd9.avif",
     "title":"A dragon imagined (AI image)",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "generated":true,
     "alt":"A huge red and gold winged dragon on a rock at sunset, with a castle and a waterfall in the distance",
     "caption":"AI-generated image.",
     "ratio":1.7768331562167907
    },
    {
     "id":"beowulf",
     "src":"images/9fe9ef6b93a7.avif",
     "title":"The first page of Beowulf",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old parchment page with large letters at the top: HWÆT WE GARDE",
     "caption":"The Beowulf manuscript.",
     "ratio":1.566068515497553
    },
    {
     "id":"san-giorgio",
     "src":"images/868ae8c9e424.avif",
     "title":"Saint George and the Dragon, Paolo Uccello",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A painting of a knight on a white horse spearing a green winged dragon, while a princess watches",
     "caption":"«San Giorgio e il drago», Paolo Uccello.",
     "ratio":1.7744916820702403
    },
    {
     "id":"komodo-mouth",
     "src":"images/eb703933e2f0.jpg",
     "title":"Komodo dragon, open mouth",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard lying on the sand with its pink mouth wide open",
     "caption":"A Komodo dragon.",
     "ratio":1.497659906396256
    },
    {
     "id":"komodo-walk",
     "src":"images/dece8e4b1368.jpg",
     "title":"Komodo dragon walking",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge grey lizard walking on dry leaves, flicking out its long forked tongue",
     "caption":"A Komodo dragon hunting.",
     "ratio":1.5559157212317667
    },
    {
     "id":"world-map",
     "src":"images/1e83c9688922.png",
     "title":"Equal Earth physical map of the world",
     "creator":"Tom Patterson, Equal Earth (https://equal-earth.com)",
     "sourceUrl":"https://commons.wikimedia.org/w/index.php?curid=172756017",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A physical map of the world in the Equal Earth projection, with green lowlands, deserts and blue oceans",
     "caption":"The world.",
     "ratio":2.0533880903490758
    },
    {
     "id":"art-icon-smaug",
     "src":"images/9162723f7abc.png",
     "title":"Smaug (detail, cut into a circle)",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":true,
     "alt":"The head of Smaug, a red-gold dragon, in a round portrait",
     "caption":"Smaug.",
     "ratio":1
    },
    {
     "id":"art-icon-fafnir",
     "src":"images/f1e32c850471.svg",
     "title":"icon-fafnir (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a green serpent-dragon coiled on a pile of gold",
     "caption":"Illustration: a dragon on its gold.",
     "ratio":1
    },
    {
     "id":"art-icon-poet",
     "src":"images/cacaa912e40e.svg",
     "title":"icon-poet (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old scroll and a quill pen",
     "caption":"Illustration: a scroll and a quill.",
     "ratio":1
    },
    {
     "id":"art-icon-sage",
     "src":"images/01953bf24bc8.svg",
     "title":"icon-sage (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of an old Chinese scholar with a white beard and a black cap",
     "caption":"Illustration: a Chinese scholar.",
     "ratio":1
    },
    {
     "id":"art-icon-toothless",
     "src":"images/1e79f15a632a.png",
     "title":"Flying Toothless (detail, cut into a circle)",
     "creator":"Gordon Scott (freepngimg.com)",
     "sourceUrl":"https://freepngimg.com/png/167588-flying-toothless-download-hd",
     "sourceLabel":"freepngimg.com",
     "license":"CC BY-NC 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-nc/4.0/",
     "modified":true,
     "alt":"Toothless grinning, in a round portrait",
     "caption":"Toothless.",
     "ratio":1
    },
    {
     "id":"art-icon-sigil",
     "src":"images/edec1368740c.svg",
     "title":"icon-sigil (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red three-headed dragon on a black banner",
     "caption":"Illustration: a three-headed dragon banner.",
     "ratio":1
    },
    {
     "id":"smaug-demaret",
     "src":"images/3cda834bbcee.avif",
     "title":"Smaug par David Demaret",
     "creator":"David Demaret",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"Smaug, a huge red-gold dragon, lying on a heap of gold coins in a hall full of light",
     "caption":"Smaug on his treasure.",
     "ratio":1.5538290788013318
    },
    {
     "id":"naga-java",
     "src":"images/e803fc315801.avif",
     "title":"Yogyakarta Indonesia Kraton-the-Sultans-Palace-03",
     "creator":"Photo by CEphoto, Uwe Aranas",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"share-alike licence (details on the Commons page)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Kraton-the-Sultans-Palace-03.jpg",
     "modified":false,
     "alt":"A golden carved nāga, a serpent-dragon with a crown and an open mouth, on a wooden rail in the Sultan's palace in Yogyakarta",
     "caption":"A nāga, Yogyakarta.",
     "ratio":1.5005359056806002
    }
   ],
   "sources":[
    {
     "id":"ifl-cultures",
     "label":"IFLScience, «Why Do So Many Cultures Have Dragons In Them?» (2023)",
     "url":"https://www.iflscience.com/why-do-so-many-cultures-have-dragons-in-them-69227",
     "note":"Medieval European dragons are mostly fire-breathing, evil, lizard-like beasts; East Asian dragons are symbols of power, strength and good luck; Quetzalcóatl, a Mesoamerican god whose name means «feathered serpent», helped create humankind; these cultures had very little contact. Theories: Adrienne Mayor (misread fossils) and David E. Jones, «An Instinct for Dragons» (the dragon fuses a crocodile, a snake, a bird of prey and a big cat)."
    },
    {
     "id":"usc-wawel",
     "label":"USC Digital Folklore Archives, «The Dragon of Wawel»",
     "url":"https://folklore.usc.edu/the-dragon-of-wawel/",
     "note":"A dragon lived at the bottom of Wawel Hill; knights failed; Krak, a poor shoemaker's apprentice, stuffed a sheep with sulphur; the dragon ate it, burned inside, drank so much water that it exploded; Krak married the princess, became king, built a castle on Wawel Hill, and the town became Kraków."
    },
    {
     "id":"beowulf-gummere",
     "label":"«Beowulf», chapter 30, translated by Francis B. Gummere (1910), Lit2Go",
     "url":"https://etc.usf.edu/lit2go/89/beowulf/1598/chapter-30/",
     "note":"A dragon guards a hoard in the earth; someone takes a cup from the treasure; «When the dragon awoke, new woe was kindled.»"
    },
    {
     "id":"smith-smaug",
     "label":"Smithsonian Magazine, «Smaug the Dragon Has Deep Roots in Real Mythology»",
     "url":"https://www.smithsonianmag.com/smart-news/smaug-dragons-deep-roots-real-mythology-180964935/",
     "note":"«The Hobbit» was published in 1937; Smaug's predecessors are Fafnir (Norse) and the dragon of Beowulf; in both Beowulf and The Hobbit the theft of a gold cup starts the trouble; Fafnir: «That same gold which I have owned shall be thy bane too»; Tolkien: «I desired dragons with a profound desire»."
    },
    {
     "id":"hobbit-12",
     "label":"J.R.R. Tolkien, «The Hobbit», chapter 12 (American Literature)",
     "url":"https://americanliterature.com/story-so-far/the-hobbit/chapter-12/",
     "note":"Smaug: «My armour is like tenfold shields, my teeth are swords, my claws spears, the shock of my tail a thunderbolt…»"
    },
    {
     "id":"hobbit-calc",
     "label":"Goodreads, quote from «The Hobbit»",
     "url":"https://www.goodreads.com/quotes/5699-it-does-not-do-to-leave-a-live-dragon-out",
     "note":"«It does not do to leave a live dragon out of your calculations, if you live near him.» (Goodreads quotes are added by users.)"
    },
    {
     "id":"lithub-lao",
     "label":"Literary Hub, «Did Lao-Tzu and Confucius Know Each Other?» (2018), from John Minford's «Tao Te Ching»",
     "url":"https://lithub.com/did-lao-tzu-and-confucius-know-each-other/",
     "note":"In Sima Qian's biography of Lao-tzu, Confucius says: «Today I have seen Lao-tzu. He is like a Dragon!»"
    },
    {
     "id":"ch-facts",
     "label":"China Highlights, «Chinese Dragon Facts»",
     "url":"https://www.chinahighlights.com/travelguide/chinese-dragon-facts.htm",
     "note":"Dragons control the weather (rain, floods, storms); emperors were believed to descend from dragons and only the imperial family wore the dragon's colours; the Dragon Boat Festival races boats with dragon heads; the Year of the Dragon comes every 12 years (2012, 2024) and many families want a child born in it."
    },
    {
     "id":"gma-got",
     "label":"Good Morning America, «A history of the fire-breathing dragons on Game of Thrones»",
     "url":"https://goodmorningamerica.com/culture/story/history-fire-breathing-crazy-cool-dragons-game-thrones-61982803",
     "note":"Daenerys got three dragon eggs, turned to stone, at her wedding; they hatched when she walked into Khal Drogo's funeral pyre; she named Drogon after Khal Drogo and Rhaegal and Viserion after her brothers; Drogon is her largest and most powerful dragon."
    },
    {
     "id":"hcpl-httyd",
     "label":"Harris County Public Library, «Twenty Years of How to Train Your Dragon»",
     "url":"https://hcpl.net/blogs/post/twenty-years-of-how-to-train-your-dragon/",
     "note":"Cressida Cowell's book was published in 2003; Hiccup is ten and a half; Toothless is «a tiny little animal, hardly bigger than a rat», with a huge ego and no teeth."
    },
    {
     "id":"gr-httyd",
     "label":"Goodreads, quotes from «How to Train Your Dragon»",
     "url":"https://www.goodreads.com/work/quotes/19089153",
     "note":"Toothless: «Bullies! Yellowbellies! Come closer and Toothless'll fry you to a frazzle!» (Goodreads quotes are added by users.)"
    },
    {
     "id":"brit-komodo",
     "label":"Encyclopaedia Britannica, «Komodo dragon»",
     "url":"https://www.britannica.com/animal/Komodo-dragon",
     "note":"Up to 3 metres long and about 135 kg; lives on Komodo and a few nearby islands of Indonesia; a venomous bite that stops blood clotting; eats mostly carrion, and ambushes pigs, deer and cattle."
    },
    {
     "id":"phys-quetz",
     "label":"Phys.org, «Largest-ever flying animal…» (2021)",
     "url":"https://phys.org/news/2021-12-largest-ever-animal-giant-heron.html",
     "note":"A giant flying reptile with 11-metre wings, the wingspan of a small plane; it jumped up to 2.5 metres to take off; it lived in what is now Texas over 67 million years ago, and probably fed like a giant heron, plucking fish and small animals out of the water."
    }
   ],
   "next":{
    "href":"/courses/draghi",
    "label":"Back to the Dragons course"
   },
   "patterns":true
  }
 }
});
