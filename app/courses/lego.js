/* The lessons of the old course "LEGO: The Billion-Dollar Brick". Loaded when one of them is opened. */
LLAPP.course("lego",{
 "anatra":{
  "journey":{
   "id":"lego/anatra@A2",
   "lessonKey":"lego/anatra",
   "level":"A2",
   "minutes":20,
   "title":"Da un'anatra di legno a un impero",
   "titleEn":"From a Wooden Duck to a Global Empire",
   "labels":{
    "hook":"In falegnameria",
    "practice1":"È nato, sono rimasti: il passato con essere",
    "practice2":"Ripasso: dal legno alla plastica"
   },
   "hook":{
    "question":"Secondo te, LEGO è nata come fabbrica di giocattoli?",
    "en":"Do you think LEGO started out as a toy factory?",
    "imageId":"wooden-1940s",
    "prediction":{
     "options":[{"it":"Sì, fin dall'inizio","en":"Yes, from the start"},{"it":"No, all'inizio faceva oggetti per la casa","en":"No, at first it made things for the home"},{"it":"No, all'inizio faceva vestiti","en":"No, at first it made clothes"}],
     "answer":"No: at first it made ladders, stools and ironing boards. Toys came in the 1930s, plastic bricks only in 1949."
    },
    "warmup":[
     {"it":"il legno","en":"wood"},
     {"it":"il giocattolo","en":"toy"},
     {"it":"la fabbrica","en":"factory"},
     {"it":"la plastica","en":"plastic"},
     {"it":"il mattoncino","en":"toy brick"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here. Watch for «è nato», «è andato»: some verbs use essere in the past."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"With essere, the participle agrees: lui è nato, la crisi è arrivata, i mattoncini sono nati."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn! Tell the story of your favourite toy. Short on ideas? Use the ready-made sentences."
    },
    "end":{
     "expression":"wink",
     "text":"One more thing: the first fire at the workshop wasn't caused by a short circuit…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il falegname",
     "title":"Un falegname a Billund",
     "titleEn":"A carpenter in Billund",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Ole Kirk Christiansen {è nato} in Danimarca nel 1891.","en":"Ole Kirk Christiansen was born in Denmark in 1891."},{"id":"a2","it":"Da grande {è diventato} falegname: lavorava il legno.","en":"When he grew up he became a carpenter: he worked with wood."},{"id":"a3","it":"Nel 1916 {è andato} a vivere a Billund, un piccolo paese, e ha comprato una falegnameria.","en":"In 1916 he went to live in Billund, a small village, and bought a carpentry workshop."}]},{"type":"image","imageId":"ole-kirk","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Faceva oggetti per le case della zona: scale, sgabelli, assi da stiro.","en":"He made things for the homes of the area: ladders, stools, ironing boards."},{"id":"a5","it":"Poi, negli anni Trenta, {è arrivata} una grande crisi economica.","en":"Then, in the 1930s, a great economic crisis arrived."},{"id":"a6","it":"Le persone non avevano soldi e nel 1932 Ole Kirk ha dovuto licenziare quasi tutti i suoi operai.","en":"People had no money, and in 1932 Ole Kirk had to lay off almost all of his workers."},{"id":"a7","it":"Gli {sono rimasti} solo sette dipendenti.","en":"Only seven employees were left."}]},{"type":"pickimage","id":"l1-pick-idea","q":"Per vendere qualcosa, Ole Kirk fa piccoli oggetti di legno che costano poco. Quale di questi diventerà il suo grande successo?","en":"To sell something, Ole Kirk makes small, cheap wooden things. Which of these will become his big hit?","options":[{"imageId":"art-ladder","it":"una scala","en":"a ladder"},{"imageId":"art-ironing","it":"un asse da stiro","en":"an ironing board"},{"imageId":"art-duck","it":"un'anatra con le ruote","en":"a duck on wheels","correct":true}],"reveal":{"it":"Faceva anche scale e assi da stiro, ma il successo è stato un giocattolo: un'anatra di legno da tirare con uno spago.","en":"He also made ladders and ironing boards, but the hit was a toy: a wooden duck you pull along on a string.","sourceId":"historyhit"}},{"type":"p","sentences":[{"id":"a8","it":"I giocattoli costavano poco e i bambini li adoravano.","en":"The toys were cheap and children loved them.","gap":{"id":"gp-lego-anatra-A2","answer":"li","options":["li","le","gli"]}},{"id":"a9","it":"Così Ole Kirk ha deciso: da oggi faccio giocattoli!","en":"So Ole Kirk decided: from today, I make toys!"}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · un nome",
     "title":"Lo yo-yo e la parola magica",
     "titleEn":"The yo-yo and the magic word",
     "blocks":[{"type":"image","imageId":"wooden-trains"},{"type":"p","sentences":[{"id":"b1","it":"Nella falegnameria {sono nati} tanti giocattoli: animali, treni, camion, salvadanai.","en":"In the workshop lots of toys were born: animals, trains, trucks, piggy banks."},{"id":"b2","it":"Per un po' Ole Kirk ha fatto anche gli yo-yo.","en":"For a while Ole Kirk also made yo-yos."},{"id":"b3","it":"Ma molti pezzi di yo-yo {sono rimasti} in magazzino.","en":"But many yo-yo parts were left in the storeroom."}]},{"type":"pickimage","id":"l1-pick-yoyo","q":"Che cosa ha fatto Ole Kirk con i vecchi yo-yo?","en":"What did Ole Kirk do with the old yo-yos?","options":[{"imageId":"art-truck","it":"le ruote di un camion","en":"the wheels of a truck","correct":true},{"imageId":"art-top","it":"una trottola","en":"a spinning top"},{"imageId":"art-necklace","it":"una collana","en":"a necklace"}],"reveal":{"it":"Niente si butta via: ha usato i pezzi degli yo-yo come ruote per i suoi camion giocattolo!","en":"Nothing gets thrown away: he used the leftover yo-yo parts as wheels for his toy trucks!","sourceId":"wiki-history"}},{"type":"p","sentences":[{"id":"b4","it":"Nel 1934 la piccola fabbrica aveva bisogno di un nome.","en":"In 1934 the little factory needed a name."},{"id":"b5","it":"Ole Kirk ha fatto una gara tra i suoi dipendenti: chi trova il nome più bello?","en":"Ole Kirk held a competition among his employees: who can find the best name?"},{"id":"b6","it":"Alla fine {è arrivata} la parola giusta, da due parole danesi.","en":"In the end the right word came, from two Danish words."}]},{"type":"lettergame","id":"l1-letters","prompt":"Prendi le prime due lettere di ogni parola e scopri il nome.","en":"Take the first two letters of each word and discover the name.","words":[{"it":"leg","en":"play (in Danish)"},{"it":"godt","en":"well (in Danish)"}],"target":"LEGO","reveal":{"it":"LEG + GOdt = LEGO. In danese «leg godt» vuol dire «gioca bene».","en":"LEG + GOdt = LEGO. In Danish «leg godt» means «play well».","sourceId":"lego-history"}},{"type":"p","sentences":[{"id":"lx-anatra-a2-m1-1","it":"Il nome è piaciuto a tutti. Un paio d'anni dopo Ole Kirk ha scelto anche un motto per i suoi dipendenti.","en":"Everyone liked the name. A couple of years later Ole Kirk also chose a motto for his employees."},{"id":"lx-anatra-a2-m1-2","it":"Voleva che nessuno facesse mai le cose in fretta o con poca qualità.","en":"He wanted nobody to ever do things in a hurry or with poor quality."}]},{"type":"voice","id":"lx-anatra-a2-v","kicker":{"it":"Il motto di Ole Kirk","en":"Ole Kirk's motto"},"who":"Ole Kirk Christiansen, 1936","role":{"it":"il fondatore di LEGO","en":"the founder of LEGO"},"it":"«Solo il meglio è abbastanza buono.»","en":"'Only the best is good enough.'"},{"type":"p","sentences":[{"id":"lx-anatra-a2-m2-1","it":"Il motto è ancora in uso oggi.","en":"The motto is still in use today."}]},{"type":"useful","id":"l1-useful-costa","lead":{"it":"In un negozio di giocattoli, oggi come nel 1934:","en":"In a toy shop, today as in 1934:"},"it":"Scusi, quanto costa questo giocattolo?","en":"Excuse me, how much is this toy?","when":"In any shop: point at the thing and ask. «Quanto costano?» if there are several.","note":"Scusi is the polite way to get someone's attention."},{"type":"exercise","ex":{"id":"l1-recall-giocattolo","kind":"vocab","mode":"recall","en":"the toy","answer":"il giocattolo","alt":["giocattolo","un giocattolo"],"tags":["vocab:giocattolo"],"hint":"It's in the useful phrase: «Quanto costa questo ___?»","explain":"«Il giocattolo», plural «i giocattoli». Giocare = to play."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il rischio",
     "title":"Fuoco, plastica e coraggio",
     "titleEn":"Fire, plastic and courage",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 1942 un corto circuito ha provocato un incendio.","en":"In 1942 a short circuit caused a fire."},{"id":"c2","it":"La fabbrica, i giocattoli e i disegni {sono bruciati}.","en":"The factory, the toys and the drawings burned."},{"id":"c3","it":"Ma Ole Kirk non si è fermato: ha ricostruito tutto.","en":"But Ole Kirk didn't stop: he rebuilt everything."}]},{"type":"useful","id":"l1-useful-peccato","lead":{"it":"Quando senti una brutta notizia, come l'incendio:","en":"When you hear bad news, like the fire:"},"it":"Che peccato! Mi dispiace.","en":"What a shame! I'm sorry.","when":"When a friend tells you something went wrong: a lost phone, a cancelled trip."},{"type":"p","sentences":[{"id":"c4","it":"Dopo la guerra {è arrivato} un materiale nuovo: la plastica.","en":"After the war a new material arrived: plastic."},{"id":"c5","it":"Nel 1947 Ole Kirk ha comprato una macchina per fare giocattoli di plastica.","en":"In 1947 Ole Kirk bought a machine to make plastic toys."},{"id":"c6","it":"Costava 30.000 corone, più del doppio del guadagno dell'anno prima!","en":"It cost 30,000 crowns, more than double the previous year's profit!"}]},{"type":"image","imageId":"wooden-1940s"},{"type":"p","sentences":[{"id":"c7","it":"Nel 1949 {sono nati} i primi mattoncini di plastica.","en":"In 1949 the first plastic bricks were born."},{"id":"c8","it":"All'inizio non tenevano bene, ma l'idea era giusta.","en":"At first they didn't hold well, but the idea was right."},{"id":"c9","it":"Ole Kirk {è morto} nel 1958, pochi mesi prima del grande successo del mattoncino.","en":"Ole Kirk died in 1958, a few months before the brick's great success."}]},{"type":"fox","line":{"expression":"curious","text":"Why didn't those first bricks hold together? The answer is the secret of Modulo 2…"}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"little brick, toy brick",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"little bricks, toy bricks",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"mattone (brick) + -cino (small)"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"a Danish first name"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces, parts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"a small town in Denmark, home of LEGO"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "christiansen":{
     "lemma":"Christiansen",
     "en":"Christiansen",
     "pos":"proper noun",
     "role":"the family name of the LEGO founders"
    },
    "danimarca":{
     "lemma":"Danimarca",
     "en":"Denmark",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"«in Danimarca» = in Denmark"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è nato» = he was born: nascere takes essere"
    },
    "diventato":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è diventato» = he became: diventare takes essere"
    },
    "falegname":{
     "lemma":"falegname",
     "en":"carpenter",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"someone who makes things from wood"
    },
    "lavorava":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«lavorava il legno» = he worked (with) wood"
    },
    "legno":{
     "lemma":"legno",
     "en":"wood",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di legno» = (made of) wood"
    },
    "andato":{
     "lemma":"andare",
     "en":"gone",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è andato» = he went: andare takes essere"
    },
    "paese":{
     "lemma":"paese",
     "en":"village, small town",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"also: country"
    },
    "comprato":{
     "lemma":"comprare",
     "en":"bought",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha comprato» = he bought: comprare takes avere"
    },
    "falegnameria":{
     "lemma":"falegnameria",
     "en":"carpentry workshop",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"falegname + -eria = the place where a carpenter works"
    },
    "faceva":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "oggetti":{
     "lemma":"oggetto",
     "en":"things, objects",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "zona":{
     "lemma":"zona",
     "en":"area",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scale":{
     "lemma":"scala",
     "en":"ladders",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: stairs"
    },
    "sgabelli":{
     "lemma":"sgabello",
     "en":"stools",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "assi":{
     "lemma":"asse",
     "en":"boards",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«l'asse da stiro» = the ironing board"
    },
    "stiro":{
     "lemma":"stiro",
     "en":"ironing",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«da stiro» = for ironing (stirare = to iron)"
    },
    "trenta":{
     "lemma":"trenta",
     "en":"thirty",
     "pos":"number",
     "role":"«gli anni Trenta» = the 1930s"
    },
    "arrivata":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è arrivata la crisi»: the participle agrees with la crisi"
    },
    "crisi":{
     "lemma":"crisi",
     "en":"crisis",
     "pos":"noun",
     "infl":"feminine, same in the plural",
     "role":"«la crisi economica» = the economic crisis, the Depression"
    },
    "economica":{
     "lemma":"economico",
     "en":"economic",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: cheap"
    },
    "soldi":{
     "lemma":"soldo",
     "en":"money",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"Italian uses the plural: i soldi"
    },
    "dovuto":{
     "lemma":"dovere",
     "en":"had to",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha dovuto licenziare» = he had to lay off"
    },
    "licenziare":{
     "lemma":"licenziare",
     "en":"lay off, fire",
     "pos":"verb",
     "infl":"infinitive"
    },
    "operai":{
     "lemma":"operaio",
     "en":"workers",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"factory or workshop workers"
    },
    "rimasti":{
     "lemma":"rimanere",
     "en":"remained, were left",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono rimasti» = they were left: rimanere takes essere"
    },
    "dipendenti":{
     "lemma":"dipendente",
     "en":"employees",
     "pos":"noun",
     "infl":"plural"
    },
    "costavano":{
     "lemma":"costare",
     "en":"cost",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«costavano poco» = they were cheap"
    },
    "adoravano":{
     "lemma":"adorare",
     "en":"loved",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "deciso":{
     "lemma":"decidere",
     "en":"decided",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha deciso» = he decided"
    },
    "nati":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono nati i giocattoli» = the toys were born"
    },
    "treni":{
     "lemma":"treno",
     "en":"trains",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "camion":{
     "lemma":"camion",
     "en":"truck(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "salvadanai":{
     "lemma":"salvadanaio",
     "en":"piggy banks",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"salva (save) + danaio (money)"
    },
    "yo-yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "magazzino":{
     "lemma":"magazzino",
     "en":"storeroom, warehouse",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fabbrica":{
     "lemma":"fabbrica",
     "en":"factory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "bisogno":{
     "lemma":"bisogno",
     "en":"need",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«avere bisogno di» = to need"
    },
    "gara":{
     "lemma":"gara",
     "en":"competition",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "trova":{
     "lemma":"trovare",
     "en":"finds",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "giusta":{
     "lemma":"giusto",
     "en":"right",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la parola giusta» = the right word"
    },
    "danesi":{
     "lemma":"danese",
     "en":"Danish",
     "pos":"adjective",
     "infl":"plural"
    },
    "corto":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il corto circuito» = the short circuit"
    },
    "circuito":{
     "lemma":"circuito",
     "en":"circuit",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "provocato":{
     "lemma":"provocare",
     "en":"caused",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha provocato» = it caused"
    },
    "incendio":{
     "lemma":"incendio",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a fire that destroys things (il fuoco = fire in general)"
    },
    "disegni":{
     "lemma":"disegno",
     "en":"drawings, designs",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "bruciati":{
     "lemma":"bruciare",
     "en":"burned",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono bruciati» = they burned (by themselves): essere"
    },
    "fermato":{
     "lemma":"fermarsi",
     "en":"stopped",
     "pos":"verb",
     "infl":"past participle",
     "role":"«non si è fermato» = he didn't stop: reflexive verbs take essere"
    },
    "ricostruito":{
     "lemma":"ricostruire",
     "en":"rebuilt",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha ricostruito» = he rebuilt"
    },
    "guerra":{
     "lemma":"guerra",
     "en":"war",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"here, the Second World War"
    },
    "arrivato":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è arrivato un materiale»: agrees with il materiale"
    },
    "materiale":{
     "lemma":"materiale",
     "en":"material",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "costava":{
     "lemma":"costare",
     "en":"cost",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "corone":{
     "lemma":"corona",
     "en":"crowns (Danish money)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: crown, as on a king's head"
    },
    "doppio":{
     "lemma":"doppio",
     "en":"double",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il doppio» = twice as much"
    },
    "guadagno":{
     "lemma":"guadagno",
     "en":"profit, earnings",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "inizio":{
     "lemma":"inizio",
     "en":"beginning",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«all'inizio» = at first"
    },
    "tenevano":{
     "lemma":"tenere",
     "en":"held",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«non tenevano bene» = they didn't hold well"
    },
    "idea":{
     "lemma":"idea",
     "en":"idea",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "morto":{
     "lemma":"morire",
     "en":"died",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è morto» = he died: morire takes essere"
    },
    "mesi":{
     "lemma":"mese",
     "en":"months",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "successo":{
     "lemma":"successo",
     "en":"success",
     "pos":"noun",
     "infl":"masculine singular"
    }
   },
   "phrases":[
    {
     "it":"da grande",
     "en":"when he grew up"
    },
    {
     "it":"lavorava il legno",
     "en":"he worked wood"
    },
    {
     "it":"negli anni trenta",
     "en":"in the 1930s"
    },
    {
     "it":"una grande crisi economica",
     "en":"a great economic crisis"
    },
    {
     "it":"quasi tutti",
     "en":"almost all"
    },
    {
     "it":"costavano poco",
     "en":"they were cheap"
    },
    {
     "it":"da oggi",
     "en":"from today"
    },
    {
     "it":"per un po'",
     "en":"for a while"
    },
    {
     "it":"aveva bisogno di",
     "en":"needed"
    },
    {
     "it":"alla fine",
     "en":"in the end"
    },
    {
     "it":"non si è fermato",
     "en":"he didn't stop"
    },
    {
     "it":"più del doppio",
     "en":"more than double"
    },
    {
     "it":"l'anno prima",
     "en":"the year before"
    },
    {
     "it":"all'inizio",
     "en":"at first"
    },
    {
     "it":"pochi mesi prima",
     "en":"a few months before"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È nato, sono rimasti: il passato prossimo con essere",
    "titleEn":"He was born, they were left: the past with essere",
    "slides":[
     {"tab":"Quando","title":"Which verbs take essere?","sub":"Verbs of movement and change: andare, venire, arrivare, partire, tornare, nascere, morire, diventare, rimanere, and every reflexive verb.","formula":[{"it":"è","label":"essere, present"},{"it":"nato","label":"past participle","accent":true}],"formulaEn":"he was born","examples":[{"it":"Ole Kirk {è nato} in Danimarca nel 1891.","en":"Ole Kirk was born in Denmark in 1891.","note":"nascere"},{"it":"Nel 1916 {è andato} a vivere a Billund.","en":"In 1916 he went to live in Billund.","note":"andare"}],"fox":"Ask: does the subject move or change? Then it's probably essere. Comprare, fare, decidere take avere."},
     {"tab":"L'accordo","title":"The participle agrees with the subject","sub":"With essere, the ending changes like an adjective: -o, -a, -i, -e.","columns":[{"head":"lui","rows":[{"it":"è arrivat{o}"},{"it":"è nat{o}"}]},{"head":"lei","rows":[{"it":"è arrivat{a}"},{"it":"è nat{a}"}]},{"head":"loro (m.)","rows":[{"it":"sono rimast{i}"},{"it":"sono nat{i}"}]},{"head":"loro (f.)","accent":true,"rows":[{"it":"sono rimast{e}"},{"it":"sono nat{e}"}]}],"examples":[{"it":"Negli anni Trenta {è arrivata} una grande crisi.","en":"In the 1930s a great crisis arrived.","note":"la crisi → arrivata"},{"it":"Nel 1949 {sono nati} i primi mattoncini.","en":"In 1949 the first bricks were born.","note":"i mattoncini → nati"}]}
    ],
    "more":["With avere the participle doesn't change: «ha comprato», «hanno comprato».","Reflexive verbs always take essere: «non si è fermato», «ci siamo divertiti».","Some verbs take either, with a different meaning: «la lezione è finita» (the lesson ended), «ho finito la lezione» (I finished the lesson)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g11","title":"Ha comprato, ha deciso: il passato prossimo con avere","titleEn":"He bought, he decided: the past with avere","slides":[{"tab":"Avere + participio","title":"Most verbs take avere","sub":"Present of avere + past participle. Regular: -are → -ato, -ere → -uto, -ire → -ito. Many common ones are irregular.","columns":[{"head":"regolari","rows":[{"it":"compr{ato}"},{"it":"us{ato}"},{"it":"dov{uto}"}]},{"head":"irregolari","accent":true,"rows":[{"it":"{fatto} (fare)"},{"it":"{deciso} (decidere)"},{"it":"{ricostruito} (ricostruire)"}]}],"examples":[{"it":"Nel 1947 Ole Kirk {ha comprato} una macchina.","en":"In 1947 Ole Kirk bought a machine."},{"it":"Così Ole Kirk {ha deciso}: da oggi faccio giocattoli!","en":"So Ole Kirk decided: from today, I make toys!"},{"it":"Ole Kirk {ha fatto} una gara tra i suoi dipendenti.","en":"Ole Kirk held a competition among his employees."}],"fox":"With avere the participle stays the same: ha comprato, hanno comprato."}],"more":["Ieri, la settimana scorsa, nel 1947: time words that often go with the passato prossimo."]},
     "exercises":[{"id":"l1-pk11-comprato","kind":"vocab","mode":"gap","sentence":"Nel 1947 Ole Kirk ha ___ una macchina. (comprare)","en":"In 1947 Ole Kirk bought a machine.","answer":"comprato","tags":["grammar:g11"],"hint":"-are → -ato.","explain":"Comprare → comprato."},{"id":"l1-pk11-fatto","kind":"vocab","mode":"gap","sentence":"Ole Kirk ha ___ una gara. (fare)","en":"Ole Kirk held a competition.","answer":"fatto","tags":["grammar:g11"],"hint":"Fare has an irregular participle.","explain":"Fare → fatto."},{"id":"l1-pk11-build","kind":"build","en":"He decided to make toys.","tiles":["Ha","deciso","di","fare","giocattoli"],"extra":["è","decidato"],"tags":["grammar:g11"],"hint":"Decidere takes avere; its participle is irregular.","explain":"«Ha deciso di fare giocattoli»."},{"id":"l1-pk11-sounds","kind":"sounds","a":"Ole Kirk è comprato una macchina.","b":"Ole Kirk ha comprato una macchina.","correct":1,"en":"Ole Kirk bought a machine.","tags":["grammar:g11"],"hint":"Does buying move or change the subject?","why":"Comprare has an object (una macchina): it takes avere.","explain":"Ha comprato."}]
    },
    {
     "grammar":{"stepId":"g42","title":"Nel 1916, 30.000 corone: numeri e date","titleEn":"In 1916, 30,000 crowns: numbers and dates","slides":[{"tab":"Anni e numeri","title":"Years and big numbers","sub":"In + the year = nel: nel 1932. Say years like a number: millenovecentotrentadue. Thousands use a point: 30.000.","examples":[{"it":"{Nel 1916} è andato a vivere a Billund.","en":"In 1916 he went to live in Billund.","note":"millenovecentosedici"},{"it":"Costava {30.000} corone.","en":"It cost 30,000 crowns.","note":"trentamila"},{"it":"Gli sono rimasti solo {sette} dipendenti.","en":"Only seven employees were left."},{"it":"Negli {anni Trenta} è arrivata una grande crisi.","en":"In the 1930s a great crisis arrived."}],"fox":"Mille, but duemila, tremila: the plural of mille is -mila."}],"more":["Decades: gli anni Trenta (the 30s), negli anni Cinquanta (in the 50s).","Dates: il 7 giugno 1968; the first of the month is il primo."]},
     "exercises":[{"id":"l1-pk42-nel","kind":"vocab","mode":"gap","sentence":"___ 1934 la fabbrica ha avuto un nome. (in + il)","en":"In 1934 the factory got a name.","answer":"Nel","alt":["nel"],"tags":["grammar:g42"],"hint":"In + il = ?","explain":"Nel 1934."},{"id":"l1-pk42-mila","kind":"vocab","mode":"recall","en":"thirty thousand (one word)","answer":"trentamila","tags":["grammar:g42"],"hint":"trenta + -mila.","explain":"Trentamila: 30.000."},{"id":"l1-pk42-sette","kind":"vocab","mode":"recall","en":"seven","answer":"sette","tags":["grammar:g42"],"hint":"Gli sono rimasti solo ___ dipendenti.","explain":"Sette = 7."},{"id":"l1-pk42-anni","kind":"build","en":"In the 1930s a crisis arrived.","tiles":["Negli","anni","Trenta","è","arrivata","una","crisi"],"extra":["Nel","trentesimi"],"tags":["grammar:g42"],"hint":"Gli anni → negli anni.","explain":"«Negli anni Trenta»: in + gli = negli."}]
    }
   ],
   "practice1":[
    {
     "id":"l1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l1-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Ole Kirk è nato in Danimarca.","È andato a vivere a Billund.","È arrivata la crisi economica.","La fabbrica ha avuto il nome LEGO.","Sono nati i primi mattoncini di plastica."],
     "tags":["story:part1","story:part2","story:part3"],
     "hint":"1891, 1916, the 1930s, 1934, 1949.",
     "explain":"Born 1891, Billund 1916, the crisis in the 1930s, the name in 1934, the bricks in 1949."
    },
    {
     "id":"l1-gap-arrivata",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Negli anni Trenta è ___ una grande crisi. (arrivare)",
     "en":"In the 1930s a great crisis arrived.",
     "answer":"arrivata",
     "tags":["grammar:g12"],
     "hint":"La crisi is feminine singular.",
     "explain":"Arrivare takes essere, so it agrees: la crisi è arrivata."
    },
    {
     "id":"l1-build-nato",
     "kind":"build",
     "en":"Ole Kirk was born in Denmark.",
     "tiles":["Ole","Kirk","è","nato","in","Danimarca"],
     "extra":["ha","nata"],
     "tags":["grammar:g12"],
     "hint":"Nascere takes essere; Ole Kirk is a man.",
     "explain":"«È nato»: essere + nato."
    },
    {
     "id":"l1-sounds-andato",
     "kind":"sounds",
     "a":"Nel 1916 ha andato a Billund.",
     "b":"Nel 1916 è andato a Billund.",
     "correct":1,
     "en":"In 1916 he went to Billund.",
     "tags":["grammar:g12"],
     "hint":"Andare is a verb of movement.",
     "why":"Andare takes essere: è andato.",
     "explain":"È andato."
    },
    {
     "id":"l1-gap-costa",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, quanto ___ questo giocattolo?",
     "en":"Excuse me, how much is this toy?",
     "answer":"costa",
     "tags":["vocab:costare","phrase:shop"],
     "hint":"Costare, 3rd person singular.",
     "explain":"«Quanto costa?» = how much is it? «Quanto costano?» for more than one thing."
    },
    {
     "id":"l1-gap-rimasti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Gli sono ___ solo sette dipendenti. (rimanere)",
     "en":"Only seven employees were left.",
     "answer":"rimasti",
     "tags":["grammar:g12"],
     "hint":"Rimanere → rimasto; dipendenti is plural.",
     "explain":"Sono rimasti: plural, so -i."
    }
   ],
   "practice2":[
    {
     "id":"l1-listen-nati",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c7",
     "gapped":"Nel 1949 ___ i primi mattoncini di plastica.",
     "answer":"sono nati",
     "tags":["grammar:g12","story:part3"],
     "hint":"Two words: essere + nascere, plural.",
     "explain":"«Sono nati»: the bricks were born."
    },
    {
     "id":"l1-sounds-nate",
     "kind":"sounds",
     "a":"Le idee sono nati in falegnameria.",
     "b":"Le idee sono nate in falegnameria.",
     "correct":1,
     "en":"The ideas were born in the workshop.",
     "tags":["grammar:g12"],
     "hint":"Le idee: feminine plural.",
     "why":"With essere the participle agrees: le idee sono nate.",
     "explain":"Nate."
    },
    {
     "id":"l1-gap-peccato",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il museo è chiuso oggi? Che ___!",
     "en":"The museum is closed today? What a shame!",
     "answer":"peccato",
     "tags":["vocab:peccato","phrase:reactions"],
     "hint":"The useful phrase after the fire.",
     "explain":"«Che peccato!» = what a shame!"
    },
    {
     "id":"l1-recall-legno",
     "kind":"vocab",
     "mode":"recall",
     "en":"wood",
     "answer":"il legno",
     "alt":["legno"],
     "tags":["vocab:legno"],
     "hint":"Giocattoli di ___.",
     "explain":"«Il legno»: una scala di legno, un giocattolo di legno."
    },
    {
     "id":"l1-gap-negozio",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Compro i giocattoli in un ___ di giocattoli.",
     "en":"I buy toys in a toy shop.",
     "answer":"negozio",
     "tags":["vocab:negozio"],
     "hint":"A shop. It starts with n.",
     "explain":"«Il negozio» = shop: il negozio di giocattoli, di vestiti, di scarpe."
    }
   ],
   "makeItYours":{
    "prompt":"Racconta la storia del tuo giocattolo preferito.",
    "en":"Tell the story of your favourite toy.",
    "hints":["What was your favourite toy as a child? When did it arrive, who gave it to you, where did it end up? Use the passato prossimo with essere for arriving and ending up: «è arrivato a Natale», «è finito in cantina».","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il giocattolo","it":"un orsacchiotto","en":"a teddy bear"},
     {"group":"Il giocattolo","it":"una bambola","en":"a doll"},
     {"group":"Il giocattolo","it":"una macchinina","en":"a toy car"},
     {"group":"Il giocattolo","it":"un treno","en":"a train"},
     {"group":"Il giocattolo","it":"i mattoncini","en":"toy bricks"},
     {"group":"Il giocattolo","it":"una palla","en":"a ball"},
     {"group":"Di che cosa","it":"di legno","en":"wooden"},
     {"group":"Di che cosa","it":"di plastica","en":"plastic"},
     {"group":"Quando","it":"per il mio compleanno","en":"for my birthday"},
     {"group":"Quando","it":"a Natale","en":"at Christmas"},
     {"group":"Quando","it":"da bambino","en":"as a child (m.)"},
     {"group":"Quando","it":"da bambina","en":"as a child (f.)"},
     {"group":"Che cosa è successo","it":"è arrivato","en":"it arrived"},
     {"group":"Che cosa è successo","it":"è finito in cantina","en":"it ended up in the cellar"},
     {"group":"Che cosa è successo","it":"è rimasto con me","en":"it stayed with me"},
     {"group":"Che cosa è successo","it":"si è rotto","en":"it broke"}
    ],
    "frames":[
     {"it":"Da bambino il mio giocattolo preferito era ___.","en":"As a child my favourite toy was …","options":[["un orsacchiotto","una bambola","una macchinina","un treno di legno","una scatola di mattoncini"]]},
     {"it":"È arrivato ___.","en":"It arrived …","options":[["per il mio compleanno","a Natale","da mia nonna","da un amico"]]},
     {"it":"Era ___.","en":"It was …","options":[["di legno","di plastica","piccolo","grande","rosso","bellissimo"]]},
     {"it":"Ci giocavo ___.","en":"I played with it …","options":[["tutti i giorni","con mio fratello","con mia sorella","da solo","in giardino"]]},
     {"it":"Poi ___.","en":"Then …","options":[["è finito in cantina","si è rotto","è rimasto con me","è andato a mio cugino"]]},
     {"it":"Oggi ___.","en":"Today …","options":[["ce l'ho ancora","non ce l'ho più","è di mio figlio","è di mia figlia"]]}
    ],
    "starter":"Da bambino il mio giocattolo preferito era…",
    "minWords":20,
    "lessonWords":["giocattolo","legno","plastica","è","nato","arrivato","arrivata","andato","rimasto","finito","mattoncini","treno","bambino","bambina"],
    "example":"Da bambina il mio giocattolo preferito era un treno di legno. È arrivato a Natale, da mia nonna. Era rosso e piccolo. Ci giocavo tutti i giorni con mio fratello. Poi siamo cresciuti e il treno è finito in cantina. Ma è rimasto in famiglia: oggi è di mia figlia!",
    "speaking":{
     "prompt":"Racconta a voce: qual era il tuo giocattolo preferito?",
     "en":"Say it out loud: what was your favourite toy?"
    },
    "blocks":[
     {"type":"words","id":"lego/anatra@A2-words"}
    ]
   },
   "funFact":{
    "title":"I giocattoli di legno",
    "titleEn":"The wooden toys",
    "fact":"Prima della plastica, LEGO faceva giocattoli di legno: salvadanai, animali da tirare, camion e treni. Le ruote dei camion? Erano pezzi di yo-yo avanzati! Nel 1960, dopo un altro incendio, LEGO ha smesso per sempre di fare giocattoli di legno.",
    "factEn":"Before plastic, LEGO made wooden toys: piggy banks, pull-along animals, trucks and trains. The trucks' wheels? Leftover yo-yo parts! In 1960, after another fire, LEGO stopped making wooden toys for good.",
    "imageId":"wooden-1940s",
    "sourceIds":["wiki-history","ccgb"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1916 – 1960"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"lego/anatra@A1",
   "lessonKey":"lego/anatra",
   "level":"A1",
   "minutes":15,
   "title":"Da un'anatra di legno a un impero",
   "titleEn":"From a Wooden Duck to a Global Empire",
   "labels":{
    "hook":"In falegnameria",
    "practice1":"Numeri e anni",
    "practice2":"Ripasso: dal legno alla plastica"
   },
   "hook":{
    "question":"LEGO nasce come fabbrica di giocattoli?",
    "en":"Did LEGO start out as a toy factory?",
    "imageId":"wooden-1940s",
    "prediction":{
     "options":[{"it":"Sì, subito","en":"Yes, right away"},{"it":"No, prima fa oggetti per la casa","en":"No, first it makes things for the home"},{"it":"No, prima fa vestiti","en":"No, first it makes clothes"}],
     "answer":"No: first it makes ladders, stools and ironing boards. Toys come later."
    },
    "warmup":[
     {"it":"il legno","en":"wood"},
     {"it":"il giocattolo","en":"toy"},
     {"it":"la fabbrica","en":"factory"},
     {"it":"la plastica","en":"plastic"},
     {"it":"il mattoncino","en":"toy brick"}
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
     "text":"Nel + year: nel 1934. And sette = 7."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn! Tell me about your favourite toy. Use the ready-made sentences."
    },
    "end":{
     "expression":"wink",
     "text":"One more thing: the first fire at the workshop wasn't a short circuit…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il falegname",
     "title":"Un falegname a Billund",
     "titleEn":"A carpenter in Billund",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Questo è Ole Kirk Christiansen.","en":"This is Ole Kirk Christiansen."},{"id":"e1","it":"Nasce in Danimarca nel 1891 e da grande fa il falegname.","en":"He was born in Denmark in 1891, and he grew up to be a carpenter."},{"id":"a2","it":"Ole Kirk è un falegname: lavora il legno.","en":"Ole Kirk is a carpenter: he works with wood."}]},{"type":"image","imageId":"ole-kirk","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a3","it":"Nel {1916} Ole Kirk compra una falegnameria a Billund.","en":"In 1916 Ole Kirk buys a carpentry workshop in Billund."},{"id":"a4","it":"Billund è un paese piccolo.","en":"Billund is a small village.","gap":{"id":"gp-lego-anatra-A1","answer":"un","options":["un","una","uno"]}},{"id":"a5","it":"Ole Kirk fa scale, sgabelli e assi da stiro.","en":"Ole Kirk makes ladders, stools and ironing boards."},{"id":"e2","it":"Poi, negli anni Trenta, una terribile crisi economica colpisce il mondo. Nessuno ha soldi per scale nuove.","en":"Then, in the 1930s, a terrible economic crisis hits the world. Nobody has money for new ladders."},{"id":"a6","it":"Nel {1932} Ole Kirk ha solo {sette} operai.","en":"In 1932 Ole Kirk has only seven workers."}]},{"type":"pickimage","id":"l1-pick-idea","q":"Ole Kirk ha un'idea. Che cosa fa?","en":"Ole Kirk has an idea. What does he make?","options":[{"imageId":"art-ladder","it":"una scala","en":"a ladder"},{"imageId":"art-ironing","it":"un asse da stiro","en":"an ironing board"},{"imageId":"art-duck","it":"un'anatra con le ruote","en":"a duck on wheels","correct":true}],"reveal":{"it":"Un giocattolo! Un'anatra di legno con le ruote.","en":"A toy! A wooden duck on wheels, pulled along on a string. It becomes a best seller.","sourceId":"historyhit"}},{"type":"p","sentences":[{"id":"a7","it":"I giocattoli costano poco.","en":"The toys are cheap."},{"id":"a8","it":"I bambini sono felici.","en":"The children are happy."},{"id":"a9","it":"Ole Kirk decide: da oggi faccio giocattoli!","en":"Ole Kirk decides: from today, I make toys!"}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · un nome",
     "title":"Lo yo-yo e la parola magica",
     "titleEn":"The yo-yo and the magic word",
     "blocks":[{"type":"image","imageId":"wooden-trains"},{"type":"p","sentences":[{"id":"b1","it":"Ole Kirk fa tanti giocattoli: treni, camion e animali.","en":"Ole Kirk makes lots of toys: trains, trucks and animals."},{"id":"b2","it":"Fa anche gli yo-yo.","en":"He also makes yo-yos."},{"id":"b2e","it":"Ma in magazzino ci sono ancora tanti pezzi di yo-yo.","en":"But lots of yo-yo parts are left over in the storeroom."}]},{"type":"pickimage","id":"l1-pick-yoyo","q":"Che cosa fa Ole Kirk con i vecchi yo-yo?","en":"What does Ole Kirk do with the old yo-yos?","options":[{"imageId":"art-truck","it":"le ruote di un camion","en":"the wheels of a truck","correct":true},{"imageId":"art-top","it":"una trottola","en":"a spinning top"},{"imageId":"art-necklace","it":"una collana","en":"a necklace"}],"reveal":{"it":"Le ruote! Gli yo-yo diventano ruote per i camion.","en":"Wheels! He uses the leftover yo-yo parts as wheels for his toy trucks.","sourceId":"wiki-history"}},{"type":"p","sentences":[{"id":"b3","it":"Nel {1934} la fabbrica non ha un nome.","en":"In 1934 the factory has no name."},{"id":"b4","it":"Ole Kirk fa una gara tra i suoi operai per trovarne uno. Il nome vincente viene da due parole danesi.","en":"Ole Kirk holds a competition among his workers to find one. The winner comes from two Danish words."}]},{"type":"lettergame","id":"l1-letters","prompt":"Prendi due lettere da ogni parola.","en":"Take the first two letters of each word.","words":[{"it":"leg","en":"play (in Danish)"},{"it":"godt","en":"well (in Danish)"}],"target":"LEGO","reveal":{"it":"LEG + GOdt = LEGO: «gioca bene».","en":"LEG + GOdt = LEGO. In Danish «leg godt» means «play well».","sourceId":"lego-history"}},{"type":"p","sentences":[{"id":"lx-anatra-a1-m1-1","it":"Il nome è piaciuto a tutti. Nel 1936 Ole Kirk ha scelto anche un motto.","en":"Everyone liked the name. In 1936 Ole Kirk also chose a motto."},{"id":"lx-anatra-a1-m1-2","it":"Voleva solo cose fatte bene.","en":"He only wanted things done well."}]},{"type":"voice","id":"lx-anatra-a1-v","kicker":{"it":"Il motto di Ole Kirk","en":"Ole Kirk's motto"},"who":"Ole Kirk Christiansen, 1936","role":{"it":"il fondatore di LEGO","en":"the founder of LEGO"},"it":"«Solo il meglio è abbastanza buono.»","en":"'Only the best is good enough.'"},{"type":"p","sentences":[{"id":"lx-anatra-a1-m2-1","it":"Oggi l'azienda usa ancora questo motto.","en":"Today the company still uses this motto."}]},{"type":"useful","id":"l1-useful-costa","lead":{"it":"In un negozio di giocattoli:","en":"In a toy shop:"},"it":"Scusi, quanto costa?","en":"Excuse me, how much is it?","when":"In any shop: point at the thing and ask.","note":"Scusi is the polite way to get someone's attention."},{"type":"exercise","ex":{"id":"l1-recall-giocattolo","kind":"vocab","mode":"recall","en":"the toy","answer":"il giocattolo","alt":["giocattolo","un giocattolo"],"tags":["vocab:giocattolo"],"hint":"I giocattoli costano poco. One toy: il …","explain":"«Il giocattolo», plural «i giocattoli»."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il rischio",
     "title":"Fuoco, plastica e coraggio",
     "titleEn":"Fire, plastic and courage",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 1942 un corto circuito causa un incendio. La fabbrica, i giocattoli e tutti i disegni bruciano.","en":"In 1942 a short circuit starts a fire. The factory, the toys and all the drawings burn."},{"id":"c2","it":"Ole Kirk è triste, ma non si ferma.","en":"Ole Kirk is sad, but he doesn't stop."}]},{"type":"useful","id":"l1-useful-peccato","lead":{"it":"Una brutta notizia?","en":"Bad news?"},"it":"Che peccato! Mi dispiace.","en":"What a shame! I'm sorry.","when":"When a friend tells you something went wrong."},{"type":"p","sentences":[{"id":"c3","it":"Dopo la guerra c'è un materiale nuovo: la plastica.","en":"After the war there is a new material: plastic."},{"id":"c4","it":"Nel {1947} Ole Kirk compra una macchina per la plastica.","en":"In 1947 Ole Kirk buys a machine for plastic."},{"id":"c5","it":"La macchina costa {30.000} corone.","en":"The machine costs 30,000 crowns."},{"id":"c6","it":"È più del doppio del guadagno dell'anno prima. Un rischio enorme!","en":"That is more than double the profit of the year before. A huge risk!"}]},{"type":"image","imageId":"wooden-1940s"},{"type":"p","sentences":[{"id":"c7","it":"Nel {1949} ci sono i primi mattoncini di plastica.","en":"In 1949 there are the first plastic bricks."},{"id":"c8b","it":"Ma i mattoncini non tengono bene.","en":"But the bricks don't hold well."},{"id":"c8","it":"Ole Kirk muore nel 1958, pochi mesi prima del grande successo del mattoncino.","en":"Ole Kirk dies in 1958, a few months before the brick becomes a hit."}]},{"type":"fox","line":{"expression":"curious","text":"Why didn't those first bricks hold? That's the secret of Modulo 2…"}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"little brick, toy brick",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"little bricks, toy bricks",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"mattone (brick) + -cino (small)"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"a Danish first name"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces, parts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"a small town in Denmark, home of LEGO"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "christiansen":{
     "lemma":"Christiansen",
     "en":"Christiansen",
     "pos":"proper noun",
     "role":"the family name of the LEGO founders"
    },
    "danimarca":{
     "lemma":"Danimarca",
     "en":"Denmark",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"«in Danimarca» = in Denmark"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è nato» = he was born: nascere takes essere"
    },
    "diventato":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è diventato» = he became: diventare takes essere"
    },
    "falegname":{
     "lemma":"falegname",
     "en":"carpenter",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"someone who makes things from wood"
    },
    "lavorava":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«lavorava il legno» = he worked (with) wood"
    },
    "legno":{
     "lemma":"legno",
     "en":"wood",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di legno» = (made of) wood"
    },
    "andato":{
     "lemma":"andare",
     "en":"gone",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è andato» = he went: andare takes essere"
    },
    "paese":{
     "lemma":"paese",
     "en":"village, small town",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"also: country"
    },
    "comprato":{
     "lemma":"comprare",
     "en":"bought",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha comprato» = he bought: comprare takes avere"
    },
    "falegnameria":{
     "lemma":"falegnameria",
     "en":"carpentry workshop",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"falegname + -eria = the place where a carpenter works"
    },
    "faceva":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "oggetti":{
     "lemma":"oggetto",
     "en":"things, objects",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "zona":{
     "lemma":"zona",
     "en":"area",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scale":{
     "lemma":"scala",
     "en":"ladders",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: stairs"
    },
    "sgabelli":{
     "lemma":"sgabello",
     "en":"stools",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "assi":{
     "lemma":"asse",
     "en":"boards",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«l'asse da stiro» = the ironing board"
    },
    "stiro":{
     "lemma":"stiro",
     "en":"ironing",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«da stiro» = for ironing (stirare = to iron)"
    },
    "trenta":{
     "lemma":"trenta",
     "en":"thirty",
     "pos":"number",
     "role":"«gli anni Trenta» = the 1930s"
    },
    "arrivata":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è arrivata la crisi»: the participle agrees with la crisi"
    },
    "crisi":{
     "lemma":"crisi",
     "en":"crisis",
     "pos":"noun",
     "infl":"feminine, same in the plural",
     "role":"«la crisi economica» = the economic crisis, the Depression"
    },
    "economica":{
     "lemma":"economico",
     "en":"economic",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: cheap"
    },
    "soldi":{
     "lemma":"soldo",
     "en":"money",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"Italian uses the plural: i soldi"
    },
    "dovuto":{
     "lemma":"dovere",
     "en":"had to",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha dovuto licenziare» = he had to lay off"
    },
    "licenziare":{
     "lemma":"licenziare",
     "en":"lay off, fire",
     "pos":"verb",
     "infl":"infinitive"
    },
    "operai":{
     "lemma":"operaio",
     "en":"workers",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"factory or workshop workers"
    },
    "rimasti":{
     "lemma":"rimanere",
     "en":"remained, were left",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono rimasti» = they were left: rimanere takes essere"
    },
    "dipendenti":{
     "lemma":"dipendente",
     "en":"employees",
     "pos":"noun",
     "infl":"plural"
    },
    "costavano":{
     "lemma":"costare",
     "en":"cost",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«costavano poco» = they were cheap"
    },
    "adoravano":{
     "lemma":"adorare",
     "en":"loved",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "deciso":{
     "lemma":"decidere",
     "en":"decided",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha deciso» = he decided"
    },
    "nati":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono nati i giocattoli» = the toys were born"
    },
    "treni":{
     "lemma":"treno",
     "en":"trains",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "camion":{
     "lemma":"camion",
     "en":"truck(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "salvadanai":{
     "lemma":"salvadanaio",
     "en":"piggy banks",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"salva (save) + danaio (money)"
    },
    "yo-yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "magazzino":{
     "lemma":"magazzino",
     "en":"storeroom, warehouse",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fabbrica":{
     "lemma":"fabbrica",
     "en":"factory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "bisogno":{
     "lemma":"bisogno",
     "en":"need",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«avere bisogno di» = to need"
    },
    "gara":{
     "lemma":"gara",
     "en":"competition",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "trova":{
     "lemma":"trovare",
     "en":"finds",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "giusta":{
     "lemma":"giusto",
     "en":"right",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la parola giusta» = the right word"
    },
    "danesi":{
     "lemma":"danese",
     "en":"Danish",
     "pos":"adjective",
     "infl":"plural"
    },
    "corto":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il corto circuito» = the short circuit"
    },
    "circuito":{
     "lemma":"circuito",
     "en":"circuit",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "provocato":{
     "lemma":"provocare",
     "en":"caused",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha provocato» = it caused"
    },
    "incendio":{
     "lemma":"incendio",
     "en":"fire",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a fire that destroys things (il fuoco = fire in general)"
    },
    "disegni":{
     "lemma":"disegno",
     "en":"drawings, designs",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "bruciati":{
     "lemma":"bruciare",
     "en":"burned",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono bruciati» = they burned (by themselves): essere"
    },
    "fermato":{
     "lemma":"fermarsi",
     "en":"stopped",
     "pos":"verb",
     "infl":"past participle",
     "role":"«non si è fermato» = he didn't stop: reflexive verbs take essere"
    },
    "ricostruito":{
     "lemma":"ricostruire",
     "en":"rebuilt",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha ricostruito» = he rebuilt"
    },
    "guerra":{
     "lemma":"guerra",
     "en":"war",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"here, the Second World War"
    },
    "arrivato":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è arrivato un materiale»: agrees with il materiale"
    },
    "materiale":{
     "lemma":"materiale",
     "en":"material",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "costava":{
     "lemma":"costare",
     "en":"cost",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "corone":{
     "lemma":"corona",
     "en":"crowns (Danish money)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: crown, as on a king's head"
    },
    "doppio":{
     "lemma":"doppio",
     "en":"double",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il doppio» = twice as much"
    },
    "guadagno":{
     "lemma":"guadagno",
     "en":"profit, earnings",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "inizio":{
     "lemma":"inizio",
     "en":"beginning",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«all'inizio» = at first"
    },
    "tenevano":{
     "lemma":"tenere",
     "en":"held",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«non tenevano bene» = they didn't hold well"
    },
    "idea":{
     "lemma":"idea",
     "en":"idea",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "morto":{
     "lemma":"morire",
     "en":"died",
     "pos":"verb",
     "infl":"past participle, masculine singular",
     "role":"«è morto» = he died: morire takes essere"
    },
    "mesi":{
     "lemma":"mese",
     "en":"months",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "successo":{
     "lemma":"successo",
     "en":"success",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"pronoun",
     "infl":"masculine singular",
     "role":"«questo è…» = this is…"
    },
    "lavora":{
     "lemma":"lavorare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«lavora il legno» = he works with wood"
    },
    "compra":{
     "lemma":"comprare",
     "en":"buys",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "fa":{
     "lemma":"fare",
     "en":"makes",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"fare = to make, to do"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "un'idea":{
     "lemma":"idea",
     "en":"an idea",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"un' before a vowel: un'idea"
    },
    "costano":{
     "lemma":"costare",
     "en":"cost",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«costano poco» = they're cheap"
    },
    "felici":{
     "lemma":"felice",
     "en":"happy",
     "pos":"adjective",
     "infl":"plural"
    },
    "triste":{
     "lemma":"triste",
     "en":"sad",
     "pos":"adjective",
     "infl":"singular"
    },
    "ferma":{
     "lemma":"fermarsi",
     "en":"stops",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non si ferma» = he doesn't stop"
    },
    "decide":{
     "lemma":"decidere",
     "en":"decides",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tengono":{
     "lemma":"tenere",
     "en":"hold",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«non tengono bene» = they don't hold well"
    },
    "costa":{
     "lemma":"costare",
     "en":"costs",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«quanto costa?» = how much is it?"
    }
   },
   "phrases":[
    {
     "it":"da grande",
     "en":"when he grew up"
    },
    {
     "it":"lavorava il legno",
     "en":"he worked wood"
    },
    {
     "it":"negli anni trenta",
     "en":"in the 1930s"
    },
    {
     "it":"una grande crisi economica",
     "en":"a great economic crisis"
    },
    {
     "it":"quasi tutti",
     "en":"almost all"
    },
    {
     "it":"costavano poco",
     "en":"they were cheap"
    },
    {
     "it":"da oggi",
     "en":"from today"
    },
    {
     "it":"per un po'",
     "en":"for a while"
    },
    {
     "it":"aveva bisogno di",
     "en":"needed"
    },
    {
     "it":"alla fine",
     "en":"in the end"
    },
    {
     "it":"non si è fermato",
     "en":"he didn't stop"
    },
    {
     "it":"più del doppio",
     "en":"more than double"
    },
    {
     "it":"l'anno prima",
     "en":"the year before"
    },
    {
     "it":"all'inizio",
     "en":"at first"
    },
    {
     "it":"pochi mesi prima",
     "en":"a few months before"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g42",
    "title":"Nel 1916, 30.000 corone: numeri e date",
    "titleEn":"In 1916, 30,000 crowns: numbers and dates",
    "slides":[
     {"tab":"I numeri","title":"Numbers you meet in the story","sub":"1–10: uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci. Then cento (100), mille (1,000), duemila (2,000).","columns":[{"head":"1–10","rows":[{"it":"uno, due, tre"},{"it":"quattro, cinque, sei"},{"it":"{sette}, otto, nove, dieci"}]},{"head":"grandi","accent":true,"rows":[{"it":"cento · 100"},{"it":"mille · 1.000"},{"it":"{trentamila} · 30.000"}]}],"examples":[{"it":"Nel 1932 Ole Kirk ha solo {sette} operai.","en":"In 1932 Ole Kirk has only seven workers."}],"fox":"Italian writes 30.000 with a point and 1,5 with a comma: the opposite of English."},
     {"tab":"Gli anni","title":"In + year = nel","sub":"Nel + the year. Say the year as one long number: 1916 = millenovecentosedici.","formula":[{"it":"nel","label":"in + il"},{"it":"1934","label":"the year","accent":true}],"formulaEn":"in 1934","examples":[{"it":"{Nel 1916} Ole Kirk compra una falegnameria.","en":"In 1916 Ole Kirk buys a workshop."},{"it":"{Nel 1947} Ole Kirk compra una macchina.","en":"In 1947 Ole Kirk buys a machine."}]}
    ],
    "more":["Mille, but duemila: the plural of mille is -mila.","Gli anni Trenta = the 1930s."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g02","title":"È un falegname, ha un'idea: essere e avere","titleEn":"He is a carpenter, he has an idea: essere and avere","slides":[{"tab":"Essere e avere","title":"To be and to have","sub":"Essere: sono, sei, è, siamo, siete, sono. Avere: ho, hai, ha, abbiamo, avete, hanno.","examples":[{"it":"Ole Kirk {è} un falegname.","en":"Ole Kirk is a carpenter."},{"it":"I bambini {sono} felici.","en":"The children are happy."},{"it":"Ole Kirk {ha} un'idea.","en":"Ole Kirk has an idea."},{"it":"La fabbrica non {ha} un nome.","en":"The factory has no name."}],"fox":"È (is) has an accent; e (and) doesn't. Ha (has) has a silent h."}],"more":["Avere for age: ho trent'anni = I'm thirty."]},
     "exercises":[{"id":"l1a-pk2-e","kind":"vocab","mode":"gap","sentence":"Billund ___ un paese piccolo.","en":"Billund is a small village.","answer":"è","tags":["grammar:g02"],"hint":"Essere, 3rd person singular.","explain":"Billund è…"},{"id":"l1a-pk2-sono","kind":"vocab","mode":"gap","sentence":"I bambini ___ felici.","en":"The children are happy.","answer":"sono","tags":["grammar:g02"],"hint":"Essere, plural.","explain":"Sono felici."},{"id":"l1a-pk2-ha","kind":"sounds","a":"Ole Kirk è un'idea.","b":"Ole Kirk ha un'idea.","correct":1,"en":"Ole Kirk has an idea.","tags":["grammar:g02"],"hint":"To have.","why":"Ha = has.","explain":"Ha un'idea."}]
    },
    {
     "grammar":{"stepId":"g41","title":"Il legno, la plastica, un'idea: gli articoli","titleEn":"The wood, the plastic, an idea: articles","slides":[{"tab":"Il, la, un, una","title":"The and a","sub":"Masculine: il / un (lo / uno before s + consonant, z). Feminine: la / una. Before a vowel: l', un'.","columns":[{"head":"maschile","rows":[{"it":"{il} legno"},{"it":"{un} falegname"},{"it":"{i} giocattoli"},{"it":"{gli} yo-yo"}]},{"head":"femminile","accent":true,"rows":[{"it":"{la} plastica"},{"it":"{una} scala"},{"it":"{un'}anatra"},{"it":"{le} ruote"}]}],"examples":[{"it":"Ole Kirk compra {una} macchina per {la} plastica.","en":"Ole Kirk buys a machine for plastic."}]}],"more":["Gli before a vowel, s + consonant, z, y: gli yo-yo, gli sgabelli."]},
     "exercises":[{"id":"l1a-pk41-una","kind":"vocab","mode":"gap","sentence":"Ole Kirk compra ___ macchina.","en":"Ole Kirk buys a machine.","answer":"una","tags":["grammar:g41"],"hint":"Macchina is feminine.","explain":"Una macchina."},{"id":"l1a-pk41-il","kind":"vocab","mode":"gap","sentence":"Ole Kirk lavora ___ legno.","en":"Ole Kirk works wood.","answer":"il","tags":["grammar:g41"],"hint":"Legno is masculine.","explain":"Il legno."},{"id":"l1a-pk41-anatra","kind":"sounds","a":"una anatra","b":"un'anatra","correct":1,"en":"a duck","tags":["grammar:g41"],"hint":"Anatra starts with a vowel.","why":"Una + a vowel → un'.","explain":"Un'anatra."}]
    }
   ],
   "practice1":[
    {
     "id":"l1a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g42"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l1a-sette",
     "kind":"vocab",
     "mode":"recall",
     "en":"seven",
     "answer":"sette",
     "tags":["grammar:g42"],
     "hint":"Ole Kirk ha solo ___ operai.",
     "explain":"Sette = 7."
    },
    {
     "id":"l1a-nel",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ 1934 la fabbrica ha un nome.",
     "en":"In 1934 the factory gets a name.",
     "answer":"Nel",
     "alt":["nel"],
     "tags":["grammar:g42"],
     "hint":"In + il.",
     "explain":"Nel 1934."
    },
    {
     "id":"l1a-build-1947",
     "kind":"build",
     "en":"In 1947 Ole Kirk buys a machine.",
     "tiles":["Nel","1947","Ole","Kirk","compra","una","macchina"],
     "extra":["In","un"],
     "tags":["grammar:g42"],
     "hint":"Nel + year; macchina is feminine.",
     "explain":"Nel 1947… una macchina."
    },
    {
     "id":"l1a-costa",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, quanto ___?",
     "en":"Excuse me, how much is it?",
     "answer":"costa",
     "tags":["vocab:costare","phrase:shop"],
     "hint":"Costare.",
     "explain":"Quanto costa?"
    },
    {
     "id":"l1a-mila",
     "kind":"sounds",
     "a":"trentamille",
     "b":"trentamila",
     "correct":1,
     "en":"thirty thousand",
     "tags":["grammar:g42"],
     "hint":"Mille → plural?",
     "why":"Mille has the plural -mila: duemila, trentamila.",
     "explain":"Trentamila."
    }
   ],
   "practice2":[
    {
     "id":"l1a-listen-1916",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a3",
     "gapped":"Nel ___ Ole Kirk compra una falegnameria a Billund.",
     "answer":"1916",
     "alt":["millenovecentosedici"],
     "tags":["grammar:g42","story:part1"],
     "hint":"A year: nineteen sixteen.",
     "explain":"1916: millenovecentosedici."
    },
    {
     "id":"l1a-legno",
     "kind":"vocab",
     "mode":"recall",
     "en":"wood",
     "answer":"il legno",
     "alt":["legno"],
     "tags":["vocab:legno"],
     "hint":"Ole Kirk lavora il ___.",
     "explain":"Il legno."
    },
    {
     "id":"l1a-peccato",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che ___! Mi dispiace.",
     "en":"What a shame! I'm sorry.",
     "answer":"peccato",
     "tags":["vocab:peccato","phrase:reactions"],
     "hint":"The useful phrase after the fire.",
     "explain":"Che peccato!"
    },
    {
     "id":"l1a-negozio",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il ___ di giocattoli è chiuso.",
     "en":"The toy shop is closed.",
     "answer":"negozio",
     "tags":["vocab:negozio"],
     "hint":"Shop, starts with n.",
     "explain":"Il negozio."
    }
   ],
   "makeItYours":{
    "prompt":"Il tuo giocattolo preferito: com'è?",
    "en":"Your favourite toy: what is it like?",
    "hints":["Write 3–4 short sentences about a toy you love (or loved): what it is, what it's made of, its colour.","Start like this:"],
    "vocab":[
     {"group":"Il giocattolo","it":"un orsacchiotto","en":"a teddy bear"},
     {"group":"Il giocattolo","it":"una bambola","en":"a doll"},
     {"group":"Il giocattolo","it":"una macchinina","en":"a toy car"},
     {"group":"Il giocattolo","it":"un treno","en":"a train"},
     {"group":"Il giocattolo","it":"i mattoncini","en":"toy bricks"},
     {"group":"Il giocattolo","it":"una palla","en":"a ball"},
     {"group":"Di che cosa","it":"di legno","en":"wooden"},
     {"group":"Di che cosa","it":"di plastica","en":"plastic"},
     {"group":"Quando","it":"per il mio compleanno","en":"for my birthday"},
     {"group":"Quando","it":"a Natale","en":"at Christmas"},
     {"group":"Quando","it":"da bambino","en":"as a child (m.)"},
     {"group":"Quando","it":"da bambina","en":"as a child (f.)"},
     {"group":"Che cosa è successo","it":"è arrivato","en":"it arrived"},
     {"group":"Che cosa è successo","it":"è finito in cantina","en":"it ended up in the cellar"},
     {"group":"Che cosa è successo","it":"è rimasto con me","en":"it stayed with me"},
     {"group":"Che cosa è successo","it":"si è rotto","en":"it broke"}
    ],
    "frames":[
     {"it":"Il mio giocattolo preferito è ___.","en":"My favourite toy is …","options":[["un orsacchiotto","una bambola","una macchinina","un treno","una palla"]]},
     {"it":"Il mio giocattolo ___ ___.","en":"My toy … …","options":[["!è|is","ha|is","sono|is"],["di legno","di plastica","piccolo","grande","rosso","blu"]],"why":["one toy: è."]},
     {"it":"___ ___ anni.","en":"… … years old.","options":[["!Ho|I'm","Sono|I'm","Ha|I'm"],["sette","dieci","venti","trenta","quaranta"]],"why":["in Italian you «have» your years: ho dieci anni."]},
     {"it":"Il mio compleanno è ___ tre maggio.","en":"My birthday is … third of May.","options":[["!il|on the","la|on the","al|on the"]],"why":["dates take «il»: il tre maggio."]},
     {"it":"Quanto costa? Costa ___ euro.","en":"How much is it? It costs … euros.","options":[["cinque","dieci","venti","cento"]]}
    ],
    "starter":"Il mio giocattolo preferito è…",
    "minWords":12,
    "lessonWords":["giocattolo","legno","plastica","è","ha","costa","nel","sette","piccolo","grande"],
    "example":"Il mio giocattolo preferito è un treno. È di legno ed è rosso. È piccolo. Costa dieci euro. È bellissimo!",
    "speaking":{
     "prompt":"Di' a voce: qual è il tuo giocattolo preferito?",
     "en":"Say it out loud: what's your favourite toy?"
    },
    "blocks":[
     {"type":"words","id":"lego/anatra@A1-words"}
    ]
   },
   "funFact":{
    "title":"I giocattoli di legno",
    "titleEn":"The wooden toys",
    "fact":"Prima della plastica, LEGO fa giocattoli di legno: animali, camion e treni. Le ruote dei camion? Sono pezzi di yo-yo! Nel 1960 LEGO smette di fare giocattoli di legno.",
    "factEn":"Before plastic, LEGO made wooden toys: piggy banks, pull-along animals, trucks and trains. The trucks' wheels? Leftover yo-yo parts! In 1960, after another fire, LEGO stopped making wooden toys for good.",
    "imageId":"wooden-1940s",
    "sourceIds":["wiki-history","ccgb"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1916 – 1960"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  }
 },
 "mattoncino":{
  "journey":{
   "id":"lego/mattoncino@A2",
   "lessonKey":"lego/mattoncino",
   "level":"A2",
   "minutes":20,
   "title":"Il segreto del mattoncino LEGO",
   "titleEn":"The Secret Behind the LEGO Brick",
   "labels":{
    "hook":"In laboratorio",
    "practice1":"Prendi, metti, attacca: l'imperativo",
    "practice2":"Ripasso: il segreto del mattoncino"
   },
   "hook":{
    "question":"Due mattoncini restano attaccati, ma puoi staccarli. Secondo te, dov'è il segreto?",
    "en":"Two bricks stay together, but you can pull them apart. Where do you think the secret is?",
    "imageId":"brick-2x4",
    "prediction":{
     "options":[{"it":"Nei bottoncini sopra","en":"In the studs on top"},{"it":"Nei tubi sotto","en":"In the tubes underneath"},{"it":"In una colla speciale","en":"In a special glue"}],
     "answer":"In the tubes underneath, added in 1958. The studs alone weren't enough."
    },
    "warmup":[
     {"it":"sopra","en":"on top"},
     {"it":"sotto","en":"underneath"},
     {"it":"il bottoncino","en":"stud (little button)"},
     {"it":"il tubo","en":"tube"},
     {"it":"prendi! metti!","en":"take! put!"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Notice «guarda», «prendi», «metti»: the story sometimes gives you orders. That's the imperative."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Tu: guarda, prendi. To a stranger: scusi, senta, mi dica."
    },
    "yours":{
     "expression":"pleased",
     "text":"Now you give the instructions! Explain how to make something you know well."
    },
    "end":{
     "expression":"wink",
     "text":"Six bricks: 915 million builds. Half a million bricks? Something very, very tall…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il problema",
     "title":"Mattoncini che non tengono",
     "titleEn":"Bricks that don't hold",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"{Guarda} un mattoncino LEGO: sopra ha otto bottoncini, sotto è vuoto.","en":"Look at a LEGO brick: on top it has eight studs, underneath it's hollow."},{"id":"a2","it":"Sembra semplice, vero?","en":"It looks simple, doesn't it?"},{"id":"a3","it":"Ma per arrivare a questa forma ci sono voluti quasi dieci anni.","en":"But it took almost ten years to get to this shape."}]},{"type":"image","imageId":"brick-2x4","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Nel 1949 LEGO vende i primi mattoncini di plastica.","en":"In 1949 LEGO sells its first plastic bricks."},{"id":"a5","it":"Hanno già i bottoncini sopra e sono già vuoti sotto.","en":"They already have the studs on top and they're already hollow underneath."},{"id":"a6","it":"Ma c'è un problema: non stanno bene insieme.","en":"But there's a problem: they don't stick together well."},{"id":"a7","it":"Costruisci una torre, la sposti e… crolla!","en":"You build a tower, you move it and… it collapses!"},{"id":"a8","it":"Molti negozi rimandano indietro i mattoncini.","en":"Many shops send the bricks back."}]},{"type":"p","sentences":[{"id":"lx-matt-a2-a-1","it":"I primi mattoncini si chiamavano «Automatic Binding Bricks», cioè mattoncini che si legano da soli.","en":"The first bricks were called 'Automatic Binding Bricks', that is, bricks that bind by themselves."},{"id":"lx-matt-a2-a-2","it":"Ma erano vuoti dentro, e i clienti si lamentavano: le costruzioni erano poco stabili.","en":"But they were hollow inside, and customers complained: the models were not stable enough."},{"id":"lx-matt-a2-a-3","it":"Intanto altre aziende cominciavano a copiare l'idea.","en":"Meanwhile other companies were starting to copy the idea."},{"id":"lx-matt-a2-a-4","it":"Serviva un'idea nuova, e presto.","en":"A new idea was needed, and soon."}]},{"type":"reveal","id":"l2-reveal-why","q":"Secondo te, perché i primi mattoncini non tengono?","en":"Why do you think the first bricks don't hold?","options":[{"it":"La plastica è troppo morbida.","en":"The plastic is too soft."},{"it":"Sotto, i bottoncini non hanno niente da stringere.","en":"Underneath, the studs have nothing to grip.","correct":true},{"it":"I bottoncini sono troppo piccoli.","en":"The studs are too small."}],"reveal":{"it":"Il mattoncino sopra appoggia sui bottoncini, ma dentro è vuoto: niente lo tiene fermo.","en":"The upper brick sits over the studs, but it's empty inside: nothing holds it in place.","sourceId":"wiki-history"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'invenzione",
     "title":"L'idea di Godtfred",
     "titleEn":"Godtfred's idea",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Godtfred, il figlio di Ole Kirk, lavora nell'azienda di famiglia.","en":"Godtfred, Ole Kirk's son, works in the family company."},{"id":"b2","it":"Nel 1955 ha un sogno: un «sistema di gioco», dove tutti i pezzi vanno bene insieme.","en":"In 1955 he has a dream: a «system of play», where all the pieces fit together."},{"id":"b3","it":"Ma prima deve risolvere il problema dei mattoncini.","en":"But first he has to solve the problem of the bricks."}]},{"type":"brick","id":"l2-brick","prompt":"Tocca a te! Costruisci il mattoncino, passo dopo passo, e prova la presa.","en":"Your turn! Build the brick step by step, and test the grip.","steps":[{"part":"studs","it":"Aggiungi i bottoncini sopra","en":"Add studs on top"},{"part":"hollow","it":"Svuota il mattoncino sotto","en":"Make it hollow underneath"},{"part":"tubes","it":"Metti tre tubi dentro","en":"Put three tubes inside"}],"test":{"it":"Prova! Attacca i due mattoncini","en":"Try it! Join the two bricks"},"results":[{"part":"none","it":"Due blocchi lisci: quello sopra scivola via.","en":"Two smooth blocks: the top one slides off."},{"part":"studs","it":"Il mattoncino sopra appoggia sui bottoncini, ma non sta fermo e cade.","en":"The top brick rests on the studs, but it doesn't stay put and falls."},{"part":"hollow","it":"I bottoncini entrano sotto, ma c'è troppo spazio: il mattoncino si muove e si stacca. È il problema del 1949!","en":"The studs go in underneath, but there's too much room: the brick wobbles and comes off. That's the 1949 problem!"}],"done":{"it":"Click! I tubi premono contro i bottoncini e i mattoncini restano attaccati. Ma tira forte e si staccano: puoi costruire e ricostruire.","en":"Click! The tubes press against the studs and the bricks stay together. But pull hard and they come apart: you can build and rebuild.","sourceId":"wiki-history"}},{"type":"p","sentences":[{"id":"b4","it":"Ecco il segreto: i tubi sotto il mattoncino.","en":"Here's the secret: the tubes under the brick."},{"id":"b5","it":"I tubi stringono i bottoncini del mattoncino sotto, e la torre non crolla più.","en":"The tubes grip the studs of the brick below, and the tower doesn't collapse any more."},{"id":"b6","it":"Nel gennaio del 1958 LEGO registra il brevetto.","en":"In January 1958 LEGO registers the patent."}]},{"type":"p","sentences":[{"id":"lx-matt-a2-b-1","it":"Il 23 gennaio 1958 Godtfred parla del problema con Axel Thomsen, che lavora all'ufficio vendite in Germania.","en":"On 23 January 1958 Godtfred talks about the problem with Axel Thomsen, who works in the sales office in Germany."},{"id":"lx-matt-a2-b-2","it":"Su un foglio disegna alcune idee, e una è il tubo.","en":"On a sheet of paper he draws some ideas, and one of them is the tube."},{"id":"lx-matt-a2-b-3","it":"Cinque giorni dopo, il 28 gennaio, alle 13:58, LEGO presenta il brevetto.","en":"Five days later, on 28 January, at 1:58 pm, LEGO files the patent."}]},{"type":"image","imageId":"patent"},{"type":"useful","id":"l2-useful-aiutare","lead":{"it":"E tu, quando le istruzioni sono difficili?","en":"And you, when the instructions are hard?"},"it":"Scusi, mi può aiutare, per favore?","en":"Excuse me, could you help me, please?","when":"In a shop, at the station, with a ticket machine: polite, to someone you don't know.","note":"With a friend: «Mi aiuti?» or «Aiutami!»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la magia dei numeri",
     "title":"Sei mattoncini, quante costruzioni?",
     "titleEn":"Six bricks, how many builds?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"{Prendi} due mattoncini 2×4 dello stesso colore.","en":"Take two 2×4 bricks of the same colour."},{"id":"c2","it":"{Metti} il primo sul tavolo e {attacca} il secondo sopra: dritto, storto, a destra, a sinistra.","en":"Put the first on the table and attach the second on top: straight, crooked, to the right, to the left."},{"id":"c3","it":"Ci sono già tanti modi diversi!","en":"There are already lots of different ways!"}]},{"type":"reveal","id":"l2-reveal-six","q":"E con sei mattoncini? Quante costruzioni diverse puoi fare?","en":"And with six bricks? How many different builds can you make?","options":[{"it":"Circa mille","en":"About a thousand"},{"it":"Circa centomila","en":"About a hundred thousand"},{"it":"Più di novecento milioni","en":"More than nine hundred million","correct":true}],"reveal":{"it":"915.103.765! Un matematico danese, Søren Eilers, le ha contate con un computer nel 2004.","en":"915,103,765! A Danish mathematician, Søren Eilers, counted them with a computer in 2004.","sourceId":"eilers"}},{"type":"image","imageId":"color-bricks"},{"type":"p","sentences":[{"id":"c4","it":"Il vecchio numero, centodue milioni, era sbagliato: il numero vero è nove volte più grande.","en":"The old number, a hundred and two million, was wrong: the real number is nine times bigger."},{"id":"c5","it":"E un mattoncino del 1958 va ancora bene con un mattoncino di oggi.","en":"And a brick from 1958 still fits a brick from today."},{"id":"c6","it":"{Prova}: è vero!","en":"Try it: it's true!"}]},{"type":"p","sentences":[{"id":"lx-matt-a2-c-1","it":"Da quel giorno il disegno del mattoncino è rimasto lo stesso.","en":"Since that day the design of the brick has stayed the same."},{"id":"lx-matt-a2-c-2","it":"Per questo i pezzi di nonni, genitori e figli possono stare insieme nella stessa costruzione.","en":"That's why pieces of grandparents, parents and children can sit together in the same model."},{"id":"lx-matt-a2-c-3","it":"Ole Kirk diceva: solo il meglio è abbastanza buono. Per un mattoncino vuol dire stampi precisissimi.","en":"Ole Kirk used to say: only the best is good enough. For a brick that means extremely precise moulds."}]},{"type":"readmore","id":"lx-matt-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Più sottile di un capello","en":"Thinner than a hair"},"sentences":[{"id":"lx-matt-more-1","it":"Per fare un mattoncino si scalda la plastica fino a renderla morbida come una pasta.","en":"To make a brick, the plastic is heated until it is soft like dough."},{"id":"lx-matt-more-2","it":"Poi la plastica entra negli stampi e resta lì per cinque o dieci secondi.","en":"Then the plastic goes into the moulds and stays there for five to ten seconds."},{"id":"lx-matt-more-3","it":"Gli stampi sono precisi fino a pochi millesimi di millimetro: meno dello spessore di un capello.","en":"The moulds are accurate to a few thousandths of a millimetre: less than the width of a hair."},{"id":"lx-matt-more-4","it":"Per questo solo circa diciotto pezzi ogni milione non rispettano lo standard.","en":"That's why only about eighteen pieces in every million fail to meet the standard."},{"id":"lx-matt-more-5","it":"Dal 1963 il materiale è sempre lo stesso: l'ABS, una plastica dura.","en":"Since 1963 the material has always been the same: ABS, a hard plastic."},{"id":"lx-matt-more-6","it":"Per trovare il materiale giusto ci sono voluti circa cinque anni di prove.","en":"It took about five years of tests to find the right material."}]},{"type":"exercise","ex":{"id":"l2-recall-sotto","kind":"vocab","mode":"recall","en":"underneath, below","answer":"sotto","tags":["vocab:sotto"],"hint":"Sopra ha otto bottoncini, ___ è vuoto.","explain":"Sopra = on top, sotto = underneath. «Sotto il tavolo» = under the table."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"look",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"«guarda!» = look!"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top, above",
     "pos":"adverb"
    },
    "otto":{
     "lemma":"otto",
     "en":"eight",
     "pos":"number"
    },
    "bottoncini":{
     "lemma":"bottoncino",
     "en":"studs (little buttons)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"bottone (button) + -cino (small): what LEGO calls «studs»"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"underneath, below",
     "pos":"adverb"
    },
    "vuoto":{
     "lemma":"vuoto",
     "en":"empty, hollow",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "sembra":{
     "lemma":"sembrare",
     "en":"seems, looks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "semplice":{
     "lemma":"semplice",
     "en":"simple",
     "pos":"adjective",
     "infl":"singular"
    },
    "voluti":{
     "lemma":"volerci",
     "en":"taken (time)",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ci sono voluti dieci anni» = it took ten years"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "vende":{
     "lemma":"vendere",
     "en":"sells",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "stanno":{
     "lemma":"stare",
     "en":"stay",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«stare insieme» = to stay together"
    },
    "costruisci":{
     "lemma":"costruire",
     "en":"you build",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"here, «you» in general"
    },
    "torre":{
     "lemma":"torre",
     "en":"tower",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sposti":{
     "lemma":"spostare",
     "en":"you move",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "crolla":{
     "lemma":"crollare",
     "en":"collapses",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "rimandano":{
     "lemma":"rimandare",
     "en":"send back",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«rimandare indietro» = to send back"
    },
    "indietro":{
     "lemma":"indietro",
     "en":"back",
     "pos":"adverb"
    },
    "figlio":{
     "lemma":"figlio",
     "en":"son",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "azienda":{
     "lemma":"azienda",
     "en":"company",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«l'azienda di famiglia» = the family company"
    },
    "sogno":{
     "lemma":"sogno",
     "en":"dream",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sistema":{
     "lemma":"sistema",
     "en":"system",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"masculine, even though it ends in -a"
    },
    "gioco":{
     "lemma":"gioco",
     "en":"play, game",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vanno":{
     "lemma":"andare",
     "en":"go",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«vanno bene insieme» = they fit together"
    },
    "deve":{
     "lemma":"dovere",
     "en":"has to",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "risolvere":{
     "lemma":"risolvere",
     "en":"solve",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here's",
     "pos":"adverb"
    },
    "segreto":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tubi":{
     "lemma":"tubo",
     "en":"tubes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "stringono":{
     "lemma":"stringere",
     "en":"grip, squeeze",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "gennaio":{
     "lemma":"gennaio",
     "en":"January",
     "pos":"noun",
     "infl":"masculine",
     "role":"months have no capital letter in Italian"
    },
    "registra":{
     "lemma":"registrare",
     "en":"registers",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "brevetto":{
     "lemma":"brevetto",
     "en":"patent",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "prendi":{
     "lemma":"prendere",
     "en":"take",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"-ere → -i: prendi!"
    },
    "stesso":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«dello stesso colore» = of the same colour"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "metti":{
     "lemma":"mettere",
     "en":"put",
     "pos":"verb",
     "infl":"imperativo, tu"
    },
    "primo":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "tavolo":{
     "lemma":"tavolo",
     "en":"table",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "attacca":{
     "lemma":"attaccare",
     "en":"attach, stick",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"-are → -a: attacca!"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"second",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dritto":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "storto":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "destra":{
     "lemma":"destra",
     "en":"right",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a destra» = to the right"
    },
    "sinistra":{
     "lemma":"sinistra",
     "en":"left",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a sinistra» = to the left"
    },
    "modi":{
     "lemma":"modo",
     "en":"ways",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "diversi":{
     "lemma":"diverso",
     "en":"different",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "vecchio":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "centodue":{
     "lemma":"centodue",
     "en":"a hundred and two",
     "pos":"number"
    },
    "milioni":{
     "lemma":"milione",
     "en":"million(s)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«centodue milioni» = 102 million"
    },
    "sbagliato":{
     "lemma":"sbagliato",
     "en":"wrong",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "vero":{
     "lemma":"vero",
     "en":"real, true",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«è vero» = it's true"
    },
    "nove":{
     "lemma":"nove",
     "en":"nine",
     "pos":"number"
    },
    "volte":{
     "lemma":"volta",
     "en":"times",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«nove volte più grande» = nine times bigger"
    },
    "prova":{
     "lemma":"provare",
     "en":"try",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"«prova!» = try it!"
    }
   },
   "phrases":[
    {
     "it":"per arrivare a",
     "en":"to get to"
    },
    {
     "it":"ci sono voluti",
     "en":"it took"
    },
    {
     "it":"stanno bene insieme",
     "en":"they fit together well"
    },
    {
     "it":"rimandano indietro",
     "en":"they send back"
    },
    {
     "it":"passo dopo passo",
     "en":"step by step"
    },
    {
     "it":"non crolla più",
     "en":"doesn't collapse any more"
    },
    {
     "it":"dello stesso colore",
     "en":"of the same colour"
    },
    {
     "it":"a destra",
     "en":"to the right"
    },
    {
     "it":"a sinistra",
     "en":"to the left"
    },
    {
     "it":"nove volte più grande",
     "en":"nine times bigger"
    },
    {
     "it":"va ancora bene con",
     "en":"still fits"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g24",
    "title":"Prendi, metti, attacca! L'imperativo",
    "titleEn":"Take, put, attach! The imperative",
    "slides":[
     {"tab":"Tu","title":"Instructions to a friend","sub":"Tu: -are verbs end in -a, -ere and -ire verbs in -i. Negative: non + the infinitive.","columns":[{"head":"-are","rows":[{"it":"guard{a}!"},{"it":"attacc{a}!"},{"it":"prov{a}!"}]},{"head":"-ere / -ire","rows":[{"it":"prend{i}!"},{"it":"mett{i}!"},{"it":"costruisc{i}!"}]},{"head":"non …","accent":true,"rows":[{"it":"non {premere}!"},{"it":"non {toccare}!"}]}],"examples":[{"it":"{Prendi} due mattoncini dello stesso colore.","en":"Take two bricks of the same colour."},{"it":"{Metti} il primo sul tavolo e {attacca} il secondo sopra.","en":"Put the first on the table and attach the second on top."}],"fox":"Voi (to a group) is like the present: guardate! prendete! mettete!"},
     {"tab":"Lei","title":"Polite requests: scusi, senta, mi dica","sub":"To a stranger (Lei) the endings swap: -are → -i, -ere/-ire → -a. You hear these every day in Italy.","columns":[{"head":"tu","rows":[{"it":"scusa"},{"it":"senti"},{"it":"prendi"}]},{"head":"Lei","accent":true,"rows":[{"it":"scus{i}"},{"it":"sent{a}"},{"it":"prend{a}"}]}],"examples":[{"it":"{Scusi}, mi può aiutare, per favore?","en":"Excuse me, could you help me, please?"},{"it":"{Senta}, quanto costa questo?","en":"Excuse me (listen), how much is this?"},{"it":"Mi {dica}!","en":"Tell me! / How can I help?","note":"what a shop assistant says"}]}
    ],
    "more":["Irregular tu forms: fa' (fare), va' (andare), di' (dire), sta' (stare), da' (dare).","Pronouns join the tu form: guardalo! prendili! But with Lei they go before: lo guardi."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g19","title":"Più grande, più forte: i comparativi","titleEn":"Bigger, stronger: comparatives","slides":[{"tab":"Più … di","title":"Comparing two things","sub":"Più (more) or meno (less) + adjective, then di. Times: due volte, nove volte più grande.","examples":[{"it":"Il numero vero è nove volte {più grande}.","en":"The real number is nine times bigger."},{"it":"Con i tubi il mattoncino è {più forte} del mattoncino del 1949.","en":"With tubes the brick is stronger than the 1949 brick."},{"it":"La torre di Milano è {più alta} della torre di Budapest.","en":"The Milan tower is taller than the Budapest tower."}],"fox":"Di + il = del: più forte del mattoncino."}],"more":["Molto + adjective = -issimo: molto semplice = semplicissimo."]},
     "exercises":[{"id":"l2-pk19-grande","kind":"vocab","mode":"gap","sentence":"Il numero vero è nove volte più ___. (big)","en":"The real number is nine times bigger.","answer":"grande","tags":["grammar:g19"],"hint":"Big = grande.","explain":"Più grande."},{"id":"l2-pk19-del","kind":"vocab","mode":"gap","sentence":"Il mattoncino del 1958 è più forte ___ mattoncino del 1949.","en":"The 1958 brick is stronger than the 1949 brick.","answer":"del","tags":["grammar:g19"],"hint":"Di + il.","explain":"Del."},{"id":"l2-pk19-build","kind":"build","en":"The tower is taller than the table.","tiles":["La","torre","è","più","alta","del","tavolo"],"extra":["che","alto"],"tags":["grammar:g19"],"hint":"La torre: feminine. Than + il = del.","explain":"Più alta del tavolo."}]
    },
    {
     "grammar":{"stepId":"g42","title":"Otto bottoncini, 915 milioni: i numeri","titleEn":"Eight studs, 915 million: numbers","slides":[{"tab":"Numeri grandi","title":"From eight to millions","sub":"Cento (100), mille (1.000), un milione (1.000.000), due milioni. A million takes di before a noun: un milione di mattoncini.","examples":[{"it":"Sopra ha {otto} bottoncini.","en":"On top it has eight studs."},{"it":"Ci sono voluti quasi {dieci} anni.","en":"It took almost ten years."},{"it":"Il vecchio numero, {centodue milioni}, era sbagliato.","en":"The old number, 102 million, was wrong."}],"fox":"Italian writes 915.103.765 with points, not commas."}],"more":["Nel gennaio del 1958: month + del + year."]},
     "exercises":[{"id":"l2-pk42-otto","kind":"vocab","mode":"recall","en":"eight","answer":"otto","tags":["grammar:g42"],"hint":"Sopra ha ___ bottoncini.","explain":"Otto = 8."},{"id":"l2-pk42-milioni","kind":"sounds","a":"nove milione","b":"nove milioni","correct":1,"en":"nine million","tags":["grammar:g42"],"hint":"More than one million.","why":"Milione → milioni in the plural.","explain":"Nove milioni."},{"id":"l2-pk42-dieci","kind":"vocab","mode":"gap","sentence":"Ci sono voluti quasi ___ anni. (10)","en":"It took almost ten years.","answer":"dieci","tags":["grammar:g42"],"hint":"10.","explain":"Dieci."}]
    }
   ],
   "practice1":[
    {
     "id":"l2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g24"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l2-gap-prendi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ due mattoncini! (prendere, tu)",
     "en":"Take two bricks!",
     "answer":"Prendi",
     "alt":["prendi"],
     "tags":["grammar:g24"],
     "hint":"-ere → -i.",
     "explain":"Prendere → prendi!"
    },
    {
     "id":"l2-build-metti",
     "kind":"build",
     "en":"Put the brick on the table.",
     "tiles":["Metti","il","mattoncino","sul","tavolo"],
     "extra":["Metta","sotto"],
     "tags":["grammar:g24"],
     "hint":"Tu form of mettere.",
     "explain":"«Metti il mattoncino sul tavolo»."
    },
    {
     "id":"l2-sounds-non",
     "kind":"sounds",
     "a":"Non tocca la torre!",
     "b":"Non toccare la torre!",
     "correct":1,
     "en":"Don't touch the tower!",
     "tags":["grammar:g24"],
     "hint":"Negative tu: non + ?",
     "why":"Negative tu imperative = non + infinitive.",
     "explain":"Non toccare!"
    },
    {
     "id":"l2-gap-aiutare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, mi può ___, per favore?",
     "en":"Excuse me, could you help me, please?",
     "answer":"aiutare",
     "tags":["vocab:aiutare","phrase:help"],
     "hint":"To help, infinitive.",
     "explain":"«Mi può aiutare?» = could you help me?"
    },
    {
     "id":"l2-sounds-scusi",
     "kind":"sounds",
     "a":"Scusi, signora, che ore sono?",
     "b":"Scusa, signora, che ore sono?",
     "correct":0,
     "en":"Excuse me, madam, what time is it?",
     "tags":["grammar:g24","phrase:polite"],
     "hint":"Signora: someone you don't know.",
     "why":"To a stranger use the Lei form: scusi.",
     "explain":"Scusi (Lei), scusa (tu)."
    },
    {
     "id":"l2-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["LEGO vende i primi mattoncini di plastica.","I negozi rimandano indietro i mattoncini.","Godtfred sogna un sistema di gioco.","LEGO registra il brevetto con i tubi.","Un matematico conta le costruzioni con sei mattoncini."],
     "tags":["story:part1","story:part2","story:part3"],
     "hint":"1949, then the returns, 1955, 1958, 2004.",
     "explain":"1949 bricks, returns, the 1955 dream, the 1958 patent, the 2004 count."
    }
   ],
   "practice2":[
    {
     "id":"l2-listen-prendi",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c1",
     "gapped":"___ due mattoncini 2×4 dello stesso colore.",
     "answer":"Prendi",
     "tags":["grammar:g24","story:part3"],
     "hint":"Take!",
     "explain":"Prendi."
    },
    {
     "id":"l2-recall-sopra",
     "kind":"vocab",
     "mode":"recall",
     "en":"on top, above",
     "answer":"sopra",
     "tags":["vocab:sopra"],
     "hint":"The opposite of sotto.",
     "explain":"Sopra ↔ sotto."
    },
    {
     "id":"l2-gap-destra",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, dov'è il bagno? Vada dritto e poi giri a ___. (right)",
     "en":"Excuse me, where's the toilet? Go straight on and then turn right.",
     "answer":"destra",
     "tags":["vocab:destra","phrase:directions"],
     "hint":"A destra / a sinistra.",
     "explain":"«Giri a destra» = turn right (Lei). Vada dritto = go straight on."
    },
    {
     "id":"l2-gap-senta",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Al bar: «___, scusi, un caffè per favore!» (sentire, Lei)",
     "en":"At the café: «Excuse me, a coffee please!»",
     "answer":"Senta",
     "alt":["senta"],
     "tags":["grammar:g24","phrase:polite"],
     "hint":"Sentire, Lei form: -ire → -a.",
     "explain":"«Senta!» is how you call a waiter."
    }
   ],
   "makeItYours":{
    "prompt":"Dai le istruzioni: come si fa una cosa che sai fare bene?",
    "en":"Give the instructions: how do you do something you're good at?",
    "hints":["Pick something you know well: a coffee, a sandwich, a paper plane, a LEGO tower. Give a friend 4–5 instructions with the tu imperative: prendi, metti, aggiungi, aspetta, non toccare!","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"prendi","en":"take"},
     {"group":"Verbi","it":"metti","en":"put"},
     {"group":"Verbi","it":"aggiungi","en":"add"},
     {"group":"Verbi","it":"aspetta","en":"wait"},
     {"group":"Verbi","it":"gira","en":"turn"},
     {"group":"Verbi","it":"non toccare","en":"don't touch"},
     {"group":"Dove","it":"sopra","en":"on top"},
     {"group":"Dove","it":"sotto","en":"underneath"},
     {"group":"Dove","it":"dentro","en":"inside"},
     {"group":"Dove","it":"a destra","en":"to the right"},
     {"group":"Dove","it":"a sinistra","en":"to the left"},
     {"group":"Quando","it":"prima","en":"first"},
     {"group":"Quando","it":"poi","en":"then"},
     {"group":"Quando","it":"alla fine","en":"at the end"}
    ],
    "frames":[
     {"it":"Ecco come si fa ___.","en":"Here's how to make …","options":[["un caffè","un panino","un aereo di carta","una torre di mattoncini"]]},
     {"it":"Prima prendi ___.","en":"First take …","options":[["la moka","il pane","un foglio","due mattoncini"]]},
     {"it":"Poi metti ___ sopra.","en":"Then put … on top.","options":[["il formaggio","il caffè","il secondo mattoncino"]]},
     {"it":"Aspetta ___.","en":"Wait …","options":[["due minuti","un momento","cinque minuti"]]},
     {"it":"Non ___!","en":"Don't …!","options":[["toccare","correre","aprire"]]},
     {"it":"Alla fine, ___!","en":"At the end, …!","options":[["mangia","bevi","gioca","prova"]]}
    ],
    "starter":"Ecco come si fa…",
    "minWords":20,
    "lessonWords":["prendi","metti","attacca","prova","guarda","aggiungi","sopra","sotto","prima","poi","non"],
    "example":"Ecco come si fa un caffè con la moka. Prima prendi la moka e metti l'acqua sotto. Poi metti il caffè sopra, ma non premere! Chiudi bene e metti la moka sul fuoco. Aspetta due o tre minuti. Alla fine, bevi il caffè!",
    "speaking":{
     "prompt":"Spiega a voce: come si fa una cosa che sai fare bene?",
     "en":"Explain out loud: how do you do something you're good at?"
    },
    "blocks":[
     {"type":"words","id":"lego/mattoncino@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il mattoncino del 1958",
    "titleEn":"The 1958 brick",
    "fact":"Ecco i primi mattoncini brevettati, del gennaio 1958. Il segreto è sotto: i tubi vuoti, che li tengono insieme. E un numero incredibile: con sei mattoncini 2×4 dello stesso colore puoi fare 915.103.765 costruzioni diverse!",
    "factEn":"Here are the first patented bricks, from January 1958. The secret is underneath: the hollow tubes that hold them together. And an incredible number: with six 2×4 bricks of the same colour you can make 915,103,765 different builds!",
    "imageId":"brick-1958",
    "sourceIds":["historyhit","wiki-history","eilers"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1949 – 1958"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"lego/mattoncino@A1",
   "lessonKey":"lego/mattoncino",
   "level":"A1",
   "minutes":15,
   "title":"Il segreto del mattoncino LEGO",
   "titleEn":"The Secret Behind the LEGO Brick",
   "labels":{
    "hook":"In laboratorio",
    "practice1":"Vuole, deve, può",
    "practice2":"Ripasso: il segreto del mattoncino"
   },
   "hook":{
    "question":"Dov'è il segreto del mattoncino?",
    "en":"Where is the brick's secret?",
    "imageId":"brick-2x4",
    "prediction":{
     "options":[{"it":"Nei bottoncini sopra","en":"In the studs on top"},{"it":"Nei tubi sotto","en":"In the tubes underneath"},{"it":"In una colla speciale","en":"In a special glue"}],
     "answer":"In the tubes underneath, added in 1958. The studs alone weren't enough."
    },
    "warmup":[
     {"it":"sopra","en":"on top"},
     {"it":"sotto","en":"underneath"},
     {"it":"il bottoncino","en":"stud (little button)"},
     {"it":"il tubo","en":"tube"},
     {"it":"prendi! metti!","en":"take! put!"}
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
     "text":"Volere / dovere / potere + infinitive: vuole fare, deve risolvere, può aiutare."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what do you want to build, and what do you have to do first?"
    },
    "end":{
     "expression":"wink",
     "text":"Half a million bricks in one place? Something very tall…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il problema",
     "title":"Mattoncini che non tengono",
     "titleEn":"Bricks that don't hold",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Guarda: questo è un mattoncino.","en":"Look: this is a brick."},{"id":"a2","it":"Sopra ci sono otto bottoncini.","en":"On top there are eight studs."},{"id":"a3","it":"Sotto è vuoto.","en":"Underneath it's hollow."}]},{"type":"image","imageId":"brick-2x4","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Nel 1949 LEGO vende i primi mattoncini di plastica. Hanno già i bottoncini sopra e sono vuoti sotto.","en":"In 1949 LEGO sells its first plastic bricks. They already have studs on top, and they're hollow underneath."},{"id":"a4","it":"Ma c'è un problema.","en":"But there's a problem."},{"id":"a5","it":"I mattoncini non stanno insieme.","en":"The bricks don't stay together."},{"id":"a6","it":"Un bambino {vuole} fare una torre, ma la torre cade!","en":"A child wants to build a tower, but the tower falls!"},{"id":"e2","it":"Molti negozi rimandano indietro i mattoncini.","en":"Many shops send the bricks back."}]},{"type":"p","sentences":[{"id":"lx-matt-a1-a-1","it":"I primi mattoncini sono vuoti dentro.","en":"The first bricks are hollow inside."},{"id":"lx-matt-a1-a-2","it":"Le costruzioni non stanno bene in piedi.","en":"The models don't stand up well."},{"id":"lx-matt-a1-a-3","it":"Altre aziende copiano l'idea.","en":"Other companies copy the idea."}]},{"type":"reveal","id":"l2-reveal-why","q":"Perché i mattoncini non stanno insieme?","en":"Why don't the bricks stay together?","options":[{"it":"La plastica è morbida.","en":"The plastic is soft."},{"it":"Sotto non c'è niente.","en":"There's nothing underneath.","correct":true},{"it":"I bottoncini sono piccoli.","en":"The studs are small."}],"reveal":{"it":"Sotto non c'è niente: il mattoncino è vuoto.","en":"The brick on top sits over the studs, but it's empty inside: nothing holds it in place.","sourceId":"wiki-history"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'invenzione",
     "title":"L'idea di Godtfred",
     "titleEn":"Godtfred's idea",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Godtfred è il figlio di Ole Kirk.","en":"Godtfred is Ole Kirk's son."},{"id":"e3","it":"Nel 1955 sogna un «sistema di gioco»: ogni pezzo va bene con ogni altro pezzo.","en":"In 1955 he dreams of a «system of play»: every piece fits with every other piece."},{"id":"b2","it":"Ma prima Godtfred {deve} risolvere il problema.","en":"But first Godtfred has to solve the problem."}]},{"type":"brick","id":"l2-brick","prompt":"Costruisci il mattoncino e prova!","en":"Build the brick, then test it!","steps":[{"part":"studs","it":"Aggiungi i bottoncini","en":"Add studs on top"},{"part":"hollow","it":"Il mattoncino è vuoto sotto","en":"Make it hollow underneath"},{"part":"tubes","it":"Metti tre tubi","en":"Put three tubes inside"}],"test":{"it":"Prova!","en":"Try it! Join the two bricks"},"results":[{"part":"none","it":"Il mattoncino cade.","en":"Two smooth blocks: the top one slides off."},{"part":"studs","it":"Il mattoncino cade.","en":"The top brick rests on the studs, but it falls off."},{"part":"hollow","it":"Il mattoncino non sta fermo.","en":"The studs go in, but there's too much room: it wobbles and comes off. That's the 1949 problem!"}],"done":{"it":"Click! Ora i mattoncini stanno insieme.","en":"Click! The tubes press against the studs, so the bricks stay together, but you can still pull them apart.","sourceId":"wiki-history"}},{"type":"p","sentences":[{"id":"b3","it":"Ecco il segreto: sotto ci sono tre tubi.","en":"Here's the secret: underneath there are three tubes."},{"id":"e4","it":"I tubi stringono i bottoncini del mattoncino sotto. Nel gennaio 1958 LEGO brevetta il nuovo mattoncino.","en":"The tubes grip the studs of the brick below. In January 1958 LEGO patents the new brick."},{"id":"b4","it":"Ora un bambino {può} fare una torre alta!","en":"Now a child can build a tall tower!"}]},{"type":"p","sentences":[{"id":"lx-matt-a1-b-1","it":"Godtfred disegna un'idea su un foglio: il tubo.","en":"Godtfred draws an idea on a sheet of paper: the tube."},{"id":"lx-matt-a1-b-2","it":"Il 28 gennaio 1958, alle 13:58, LEGO presenta il brevetto.","en":"On 28 January 1958, at 1:58 pm, LEGO files the patent."}]},{"type":"image","imageId":"patent"},{"type":"useful","id":"l2-useful-aiutare","lead":{"it":"Le istruzioni sono difficili?","en":"Are the instructions hard?"},"it":"Scusi, può aiutarmi, per favore?","en":"Excuse me, can you help me, please?","when":"In a shop, at the station: polite, to someone you don't know."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la magia dei numeri",
     "title":"Sei mattoncini, quante costruzioni?",
     "titleEn":"Six bricks, how many builds?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Hai due mattoncini.","en":"You have two bricks."},{"id":"c2","it":"{Puoi} metterli dritti, storti, a destra o a sinistra.","en":"You can put them straight, crooked, to the right or to the left."},{"id":"c3","it":"Anche con due mattoncini ci sono tanti modi. Ora prova con sei…","en":"Even with two bricks, there are lots of ways. Now try six…"}]},{"type":"reveal","id":"l2-reveal-six","q":"Sei mattoncini: quante costruzioni?","en":"Six bricks: how many builds?","options":[{"it":"Mille","en":"A thousand"},{"it":"Centomila","en":"A hundred thousand"},{"it":"Più di novecento milioni","en":"More than nine hundred million","correct":true}],"reveal":{"it":"915.103.765!","en":"915,103,765! A Danish mathematician, Søren Eilers, counted them with a computer in 2004.","sourceId":"eilers"}},{"type":"image","imageId":"color-bricks"},{"type":"p","sentences":[{"id":"c4","it":"E c'è un'altra sorpresa: un mattoncino del 1958 va ancora bene con un mattoncino di oggi.","en":"And here's another surprise: a brick from 1958 still fits a brick from today."},{"id":"c5","it":"Vuoi provare?","en":"Do you want to try?"}]},{"type":"p","sentences":[{"id":"lx-matt-a1-c-1","it":"Da quel giorno il mattoncino è uguale.","en":"Since that day the brick is the same."},{"id":"lx-matt-a1-c-2","it":"I mattoncini di nonni e nipoti stanno insieme.","en":"Bricks of grandparents and grandchildren fit together."}]},{"type":"readmore","id":"lx-matt-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Più sottile di un capello","en":"Thinner than a hair"},"sentences":[{"id":"lx-matt-more-1","it":"La plastica entra in uno stampo molto preciso.","en":"The plastic goes into a very precise mould."},{"id":"lx-matt-more-2","it":"Lo stampo è più sottile di un capello.","en":"The mould is thinner than a hair."},{"id":"lx-matt-more-3","it":"Solo diciotto pezzi su un milione non sono perfetti.","en":"Only eighteen pieces in a million are not perfect."},{"id":"lx-matt-more-4","it":"Dal 1963 il materiale è l'ABS, una plastica dura.","en":"Since 1963 the material is ABS, a hard plastic."}]},{"type":"exercise","ex":{"id":"l2a-recall-sotto","kind":"vocab","mode":"recall","en":"underneath","answer":"sotto","tags":["vocab:sotto"],"hint":"Sopra ↔ ___.","explain":"Sopra = on top, sotto = underneath."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"look",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"«guarda!» = look!"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"on top, above",
     "pos":"adverb"
    },
    "otto":{
     "lemma":"otto",
     "en":"eight",
     "pos":"number"
    },
    "bottoncini":{
     "lemma":"bottoncino",
     "en":"studs (little buttons)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"bottone (button) + -cino (small): what LEGO calls «studs»"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"underneath, below",
     "pos":"adverb"
    },
    "vuoto":{
     "lemma":"vuoto",
     "en":"empty, hollow",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "sembra":{
     "lemma":"sembrare",
     "en":"seems, looks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "semplice":{
     "lemma":"semplice",
     "en":"simple",
     "pos":"adjective",
     "infl":"singular"
    },
    "voluti":{
     "lemma":"volerci",
     "en":"taken (time)",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ci sono voluti dieci anni» = it took ten years"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "vende":{
     "lemma":"vendere",
     "en":"sells",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "stanno":{
     "lemma":"stare",
     "en":"stay",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«stare insieme» = to stay together"
    },
    "costruisci":{
     "lemma":"costruire",
     "en":"you build",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"here, «you» in general"
    },
    "torre":{
     "lemma":"torre",
     "en":"tower",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sposti":{
     "lemma":"spostare",
     "en":"you move",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "crolla":{
     "lemma":"crollare",
     "en":"collapses",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "rimandano":{
     "lemma":"rimandare",
     "en":"send back",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«rimandare indietro» = to send back"
    },
    "indietro":{
     "lemma":"indietro",
     "en":"back",
     "pos":"adverb"
    },
    "figlio":{
     "lemma":"figlio",
     "en":"son",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "azienda":{
     "lemma":"azienda",
     "en":"company",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«l'azienda di famiglia» = the family company"
    },
    "sogno":{
     "lemma":"sogno",
     "en":"dream",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sistema":{
     "lemma":"sistema",
     "en":"system",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"masculine, even though it ends in -a"
    },
    "gioco":{
     "lemma":"gioco",
     "en":"play, game",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vanno":{
     "lemma":"andare",
     "en":"go",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«vanno bene insieme» = they fit together"
    },
    "deve":{
     "lemma":"dovere",
     "en":"has to",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "risolvere":{
     "lemma":"risolvere",
     "en":"solve",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here's",
     "pos":"adverb"
    },
    "segreto":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tubi":{
     "lemma":"tubo",
     "en":"tubes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "stringono":{
     "lemma":"stringere",
     "en":"grip, squeeze",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "gennaio":{
     "lemma":"gennaio",
     "en":"January",
     "pos":"noun",
     "infl":"masculine",
     "role":"months have no capital letter in Italian"
    },
    "registra":{
     "lemma":"registrare",
     "en":"registers",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "brevetto":{
     "lemma":"brevetto",
     "en":"patent",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "prendi":{
     "lemma":"prendere",
     "en":"take",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"-ere → -i: prendi!"
    },
    "stesso":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«dello stesso colore» = of the same colour"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "metti":{
     "lemma":"mettere",
     "en":"put",
     "pos":"verb",
     "infl":"imperativo, tu"
    },
    "primo":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "tavolo":{
     "lemma":"tavolo",
     "en":"table",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "attacca":{
     "lemma":"attaccare",
     "en":"attach, stick",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"-are → -a: attacca!"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"second",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dritto":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "storto":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "destra":{
     "lemma":"destra",
     "en":"right",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a destra» = to the right"
    },
    "sinistra":{
     "lemma":"sinistra",
     "en":"left",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a sinistra» = to the left"
    },
    "modi":{
     "lemma":"modo",
     "en":"ways",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "diversi":{
     "lemma":"diverso",
     "en":"different",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "vecchio":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "centodue":{
     "lemma":"centodue",
     "en":"a hundred and two",
     "pos":"number"
    },
    "milioni":{
     "lemma":"milione",
     "en":"million(s)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«centodue milioni» = 102 million"
    },
    "sbagliato":{
     "lemma":"sbagliato",
     "en":"wrong",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "vero":{
     "lemma":"vero",
     "en":"real, true",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«è vero» = it's true"
    },
    "nove":{
     "lemma":"nove",
     "en":"nine",
     "pos":"number"
    },
    "volte":{
     "lemma":"volta",
     "en":"times",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«nove volte più grande» = nine times bigger"
    },
    "prova":{
     "lemma":"provare",
     "en":"try",
     "pos":"verb",
     "infl":"imperativo, tu",
     "role":"«prova!» = try it!"
    },
    "ci":{
     "lemma":"ci",
     "en":"there",
     "pos":"adverb",
     "infl":"in «c'è / ci sono»",
     "role":"«ci sono» = there are"
    },
    "cade":{
     "lemma":"cadere",
     "en":"falls",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vuole":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"volere + infinitive: vuole fare"
    },
    "fare":{
     "lemma":"fare",
     "en":"make, do",
     "pos":"verb",
     "infl":"infinitive"
    },
    "può":{
     "lemma":"potere",
     "en":"can",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"potere + infinitive: può fare"
    },
    "alta":{
     "lemma":"alto",
     "en":"tall",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una torre alta»"
    },
    "puoi":{
     "lemma":"potere",
     "en":"you can",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "metterli":{
     "lemma":"mettere",
     "en":"put them",
     "pos":"verb",
     "infl":"infinitive + li",
     "role":"mettere + li (them)"
    },
    "vuoi":{
     "lemma":"volere",
     "en":"you want",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«vuoi provare?» = do you want to try?"
    },
    "provare":{
     "lemma":"provare",
     "en":"try",
     "pos":"verb",
     "infl":"infinitive"
    },
    "morbida":{
     "lemma":"morbido",
     "en":"soft",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "niente":{
     "lemma":"niente",
     "en":"nothing",
     "pos":"pronoun",
     "role":"«non c'è niente» = there's nothing"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fermo":{
     "lemma":"fermo",
     "en":"still, in place",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«stare fermo» = to stay still"
    },
    "hai":{
     "lemma":"avere",
     "en":"you have",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "aiutarmi":{
     "lemma":"aiutare",
     "en":"help me",
     "pos":"verb",
     "infl":"infinitive + mi",
     "role":"aiutare + mi (me)"
    }
   },
   "phrases":[
    {
     "it":"per arrivare a",
     "en":"to get to"
    },
    {
     "it":"ci sono voluti",
     "en":"it took"
    },
    {
     "it":"stanno bene insieme",
     "en":"they fit together well"
    },
    {
     "it":"rimandano indietro",
     "en":"they send back"
    },
    {
     "it":"passo dopo passo",
     "en":"step by step"
    },
    {
     "it":"non crolla più",
     "en":"doesn't collapse any more"
    },
    {
     "it":"dello stesso colore",
     "en":"of the same colour"
    },
    {
     "it":"a destra",
     "en":"to the right"
    },
    {
     "it":"a sinistra",
     "en":"to the left"
    },
    {
     "it":"nove volte più grande",
     "en":"nine times bigger"
    },
    {
     "it":"va ancora bene con",
     "en":"still fits"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g44",
    "title":"Vuole, deve, può: potere, volere, dovere",
    "titleEn":"Wants, has to, can: potere, volere, dovere",
    "slides":[
     {"tab":"Le forme","title":"Three useful verbs","sub":"Volere (want), dovere (must, have to), potere (can). They're followed by a verb in the infinitive.","columns":[{"head":"volere","rows":[{"left":"io","it":"voglio"},{"left":"tu","it":"{vuoi}"},{"left":"lui/lei","it":"{vuole}"}]},{"head":"dovere","rows":[{"left":"io","it":"devo"},{"left":"tu","it":"devi"},{"left":"lui/lei","it":"{deve}"}]},{"head":"potere","accent":true,"rows":[{"left":"io","it":"posso"},{"left":"tu","it":"{puoi}"},{"left":"lui/lei","it":"{può}"}]}]},
     {"tab":"+ infinito","title":"Modal + infinitive","formula":[{"it":"vuole","label":"wants"},{"it":"fare","label":"infinitive","accent":true},{"it":"una torre","label":"the rest"}],"formulaEn":"wants to build a tower","examples":[{"it":"Un bambino {vuole} fare una torre.","en":"A child wants to build a tower."},{"it":"Godtfred {deve} risolvere il problema.","en":"Godtfred has to solve the problem."},{"it":"Scusi, {può} aiutarmi, per favore?","en":"Excuse me, can you help me, please?"}],"fox":"«Posso…?» is the easiest polite question: Posso entrare? Posso pagare con la carta?"}
    ],
    "more":["Vorrei (I'd like) is the polite form of voglio.","Plural: vogliamo, dobbiamo, possiamo."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g01","title":"Un mattoncino, due mattoncini: i plurali","titleEn":"One brick, two bricks: plurals","slides":[{"tab":"Uno, tanti","title":"From one to many","sub":"-o → -i, -a → -e, -e → -i.","columns":[{"head":"-o → -i","rows":[{"it":"il mattoncin{o} → i mattoncin{i}"},{"it":"il tub{o} → i tub{i}"}]},{"head":"-a → -e","rows":[{"it":"la torr{e} → le torr{i}"},{"it":"la cos{a} → le cos{e}"}]}],"examples":[{"it":"Sopra ci sono otto {bottoncini}.","en":"On top there are eight studs."}]}],"more":["Words ending in an accent don't change: la città → le città."]},
     "exercises":[{"id":"l2a-pk1-tubi","kind":"vocab","mode":"gap","sentence":"Sotto ci sono tre ___. (tubo)","en":"Underneath there are three tubes.","answer":"tubi","tags":["grammar:g01"],"hint":"-o → -i.","explain":"Tubi."},{"id":"l2a-pk1-torri","kind":"vocab","mode":"gap","sentence":"Due ___ alte. (torre)","en":"Two tall towers.","answer":"torri","tags":["grammar:g01"],"hint":"-e → -i.","explain":"Torri."},{"id":"l2a-pk1-case","kind":"sounds","a":"due casi","b":"due case","correct":1,"en":"two houses","tags":["grammar:g01"],"hint":"La casa: -a → ?","why":"-a → -e: le case.","explain":"Case."}]
    },
    {
     "grammar":{"stepId":"g08","title":"C'è un problema, ci sono tre tubi","titleEn":"There's a problem, there are three tubes","slides":[{"tab":"C'è, ci sono","title":"There is, there are","sub":"C'è + one thing; ci sono + more than one.","examples":[{"it":"Ma {c'è} un problema.","en":"But there's a problem."},{"it":"Sopra {ci sono} otto bottoncini.","en":"On top there are eight studs."},{"it":"Sotto {non c'è} niente.","en":"There's nothing underneath."}]}],"more":["A question: C'è un bagno? Ci sono tavoli liberi?"]},
     "exercises":[{"id":"l2a-pk8-ce","kind":"vocab","mode":"gap","sentence":"___ un problema. (there is)","en":"There's a problem.","answer":"C'è","alt":["c'è","c'e"],"tags":["grammar:g08"],"hint":"One thing.","explain":"C'è."},{"id":"l2a-pk8-sono","kind":"vocab","mode":"gap","sentence":"Sotto ci ___ tre tubi.","en":"Underneath there are three tubes.","answer":"sono","tags":["grammar:g08"],"hint":"More than one.","explain":"Ci sono."},{"id":"l2a-pk8-bagno","kind":"build","en":"Excuse me, is there a toilet?","tiles":["Scusi,","c'è","un","bagno?"],"extra":["ci","sono"],"tags":["grammar:g08"],"hint":"One toilet.","explain":"C'è un bagno?"}]
    }
   ],
   "practice1":[
    {
     "id":"l2a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g44"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l2a-vuole",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Un bambino ___ fare una torre. (volere)",
     "en":"A child wants to build a tower.",
     "answer":"vuole",
     "tags":["grammar:g44"],
     "hint":"Lui/lei form of volere.",
     "explain":"Vuole."
    },
    {
     "id":"l2a-deve",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Godtfred ___ risolvere il problema. (dovere)",
     "en":"Godtfred has to solve the problem.",
     "answer":"deve",
     "tags":["grammar:g44"],
     "hint":"Lui form of dovere.",
     "explain":"Deve."
    },
    {
     "id":"l2a-build-posso",
     "kind":"build",
     "en":"Can I pay by card?",
     "tiles":["Posso","pagare","con","la","carta?"],
     "extra":["Può","pago"],
     "tags":["grammar:g44","phrase:shop"],
     "hint":"Potere (io) + infinitive.",
     "explain":"«Posso pagare con la carta?»"
    },
    {
     "id":"l2a-aiutarmi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, può ___, per favore? (help me)",
     "en":"Excuse me, can you help me, please?",
     "answer":"aiutarmi",
     "tags":["vocab:aiutare","phrase:help"],
     "hint":"aiutare + mi.",
     "explain":"Aiutarmi."
    },
    {
     "id":"l2a-sounds-puoi",
     "kind":"sounds",
     "a":"Tu puoi provare.",
     "b":"Tu può provare.",
     "correct":0,
     "en":"You can try.",
     "tags":["grammar:g44"],
     "hint":"Tu form.",
     "why":"Tu puoi, lui/lei può.",
     "explain":"Puoi."
    }
   ],
   "practice2":[
    {
     "id":"l2a-listen-puoi",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c2",
     "gapped":"___ metterli dritti, storti, a destra o a sinistra.",
     "answer":"Puoi",
     "tags":["grammar:g44","story:part3"],
     "hint":"You can.",
     "explain":"Puoi."
    },
    {
     "id":"l2a-sopra",
     "kind":"vocab",
     "mode":"recall",
     "en":"on top",
     "answer":"sopra",
     "tags":["vocab:sopra"],
     "hint":"Sopra ↔ sotto.",
     "explain":"Sopra."
    },
    {
     "id":"l2a-destra",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il bagno è a ___. (right)",
     "en":"The toilet is on the right.",
     "answer":"destra",
     "tags":["vocab:destra","phrase:directions"],
     "hint":"A destra / a sinistra.",
     "explain":"A destra."
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa vuoi costruire?",
    "en":"What do you want to build?",
    "hints":["Write 3–4 short sentences: what you want to build, what you have to do, what you can do.","Start like this:"],
    "vocab":[
     {"group":"Verbi","it":"prendi","en":"take"},
     {"group":"Verbi","it":"metti","en":"put"},
     {"group":"Verbi","it":"aggiungi","en":"add"},
     {"group":"Verbi","it":"aspetta","en":"wait"},
     {"group":"Verbi","it":"gira","en":"turn"},
     {"group":"Verbi","it":"non toccare","en":"don't touch"},
     {"group":"Dove","it":"sopra","en":"on top"},
     {"group":"Dove","it":"sotto","en":"underneath"},
     {"group":"Dove","it":"dentro","en":"inside"},
     {"group":"Dove","it":"a destra","en":"to the right"},
     {"group":"Dove","it":"a sinistra","en":"to the left"},
     {"group":"Quando","it":"prima","en":"first"},
     {"group":"Quando","it":"poi","en":"then"},
     {"group":"Quando","it":"alla fine","en":"at the end"}
    ],
    "frames":[
     {"it":"___ costruire ___.","en":"I … build …","options":[["!Voglio|want to","Vuole|want to","Volere|want to"],["una torre","una casa","una macchina","un castello"]],"ask":["volere, io"],"why":["io: voglio."]},
     {"it":"___ prendere ___.","en":"I … take …","options":[["!Devo|have to","Deve|have to","Dovere|have to"],["tanti mattoncini","dieci mattoncini","i mattoncini rossi"]],"ask":["dovere, io"],"why":["io: devo."]},
     {"it":"Posso fare ___.","en":"I can make …","options":[["una torre alta","una casa piccola","una macchina rossa"]]},
     {"it":"Sopra c'è ___.","en":"On top there is …","options":[["un tetto","una bandiera","una finestra"]]},
     {"it":"Mamma, ___ giocare ancora?","en":"Mum, … play a bit longer?","options":[["!posso|can I","può|can I","potere|can I"]],"ask":["potere, io"],"why":["io: posso."]}
    ],
    "starter":"Voglio costruire…",
    "minWords":12,
    "lessonWords":["voglio","devo","posso","mattoncini","torre","sopra","sotto","c'è","ci","sono"],
    "example":"Voglio costruire una torre. Devo prendere tanti mattoncini. Sotto ci sono i mattoncini blu, sopra c'è una bandiera. Posso fare una torre alta!",
    "speaking":{
     "prompt":"Di' a voce: che cosa vuoi costruire?",
     "en":"Say it out loud: what do you want to build?"
    },
    "blocks":[
     {"type":"words","id":"lego/mattoncino@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il mattoncino del 1958",
    "titleEn":"The 1958 brick",
    "fact":"Ecco i primi mattoncini del 1958. Il segreto è sotto: i tubi. Con sei mattoncini 2×4 fai più di 915 milioni di costruzioni diverse!",
    "factEn":"Here are the first patented bricks, from January 1958. The secret is underneath: the hollow tubes that hold them together. And an incredible number: with six 2×4 bricks of the same colour you can make 915,103,765 different builds!",
    "imageId":"brick-1958",
    "sourceIds":["historyhit","wiki-history","eilers"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1949 – 1958"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  }
 },
 "minifigure":{
  "journey":{
   "id":"lego/minifigure@A2",
   "lessonKey":"lego/minifigure",
   "level":"A2",
   "minutes":20,
   "title":"Le piccole figure che cambiarono tutto",
   "titleEn":"The Tiny Figures That Changed Everything",
   "labels":{
    "hook":"Nel laboratorio di design",
    "practice1":"Mi piace, mi piacciono",
    "practice2":"Ripasso: le piccole figure"
   },
   "hook":{
    "question":"Secondo te, quante minifigure diverse esistono oggi?",
    "en":"How many different minifigure characters do you think exist today?",
    "imageId":"minifig-parts",
    "prediction":{
     "options":[{"it":"Circa 80","en":"About 80"},{"it":"Circa 800","en":"About 800"},{"it":"Più di 8.000","en":"More than 8,000"}],
     "answer":"More than 8,000 characters, and about 15 figures come out of the factories every second."
    },
    "warmup":[
     {"it":"la faccia","en":"face"},
     {"it":"il sorriso","en":"smile"},
     {"it":"le braccia, le gambe","en":"arms, legs"},
     {"it":"giallo","en":"yellow"},
     {"it":"mi piace","en":"I like it"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Watch «ai bambini piace» and «a te quale piace?»: that's how Italian says «to like»."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"One thing: mi piace. Several things: mi piacciono. A person: a Jens piace."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about your favourite character, and what you like about it."
    },
    "end":{
     "expression":"wink",
     "text":"One last secret: the sad faces are hiding something…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · figure senza faccia",
     "title":"Chi abita nelle case?",
     "titleEn":"Who lives in the houses?",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Con i mattoncini puoi costruire case, macchine, città intere.","en":"With bricks you can build houses, cars, whole towns."},{"id":"a2","it":"Ma chi abita nelle case? Chi guida le macchine?","en":"But who lives in the houses? Who drives the cars?"},{"id":"a3","it":"Negli anni Settanta LEGO prova a rispondere.","en":"In the 1970s LEGO tries to answer."}]},{"type":"image","imageId":"minifig-parts","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Nel 1974 arriva una figura grande, fatta di mattoncini, con una testa gialla e le braccia che si muovono.","en":"In 1974 a big figure arrives, made of bricks, with a yellow head and arms that move."},{"id":"a5","it":"{Ai bambini piace} tanto: il set si vende benissimo.","en":"Children like it a lot: the set sells very well."},{"id":"a6","it":"Nel 1975 arriva una figura più piccola, alta quattro mattoncini.","en":"In 1975 a smaller figure arrives, four bricks tall.","gap":{"id":"gp-lego-minifigure-A2","answer":"una","options":["una","un","uno"]}}]},{"type":"p","sentences":[{"id":"lx-mini-a2-a-1","it":"Le figure di prima erano rigide e si potevano muovere poco.","en":"The earlier figures were stiff and could hardly be moved."},{"id":"lx-mini-a2-a-2","it":"Ai designer non bastava: nel mondo dei mattoncini mancava ancora un vero personaggio.","en":"That wasn't enough for the designers: the brick world still lacked a real character."}]},{"type":"reveal","id":"l3-reveal-1975","q":"La figura del 1975 è piccola e gialla. Ma che cosa le manca?","en":"The 1975 figure is small and yellow. But what is it missing?","options":[{"it":"La testa","en":"The head"},{"it":"La faccia","en":"The face","correct":true},{"it":"Le gambe","en":"The legs"}],"reveal":{"it":"Non ha la faccia: niente occhi, niente bocca. E non si muove.","en":"It has no face: no eyes, no mouth. And it can't move.","sourceId":"lego-roleplay"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il sorriso",
     "title":"Un sorriso giallo",
     "titleEn":"A yellow smile",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Un designer di LEGO, Jens Nygaard Knudsen, vuole una figura migliore.","en":"A LEGO designer, Jens Nygaard Knudsen, wants a better figure."},{"id":"b2","it":"La sua figura ha le braccia e le gambe che si muovono, e le mani per tenere le cose.","en":"His figure has arms and legs that move, and hands to hold things."},{"id":"b3","it":"Ha due occhi neri e un piccolo sorriso.","en":"It has two black eyes and a little smile."},{"id":"b4","it":"Ed è gialla: così può essere una persona di qualsiasi parte del mondo.","en":"And it's yellow: that way it can be a person from anywhere in the world."}]},{"type":"voice","id":"lx-mini-a2-v","kicker":{"it":"Il designer","en":"The designer"},"who":"Jens Nygaard Knudsen","role":{"it":"designer LEGO, inventore della minifigure","en":"LEGO designer, inventor of the minifigure"},"it":"Pensava che nel mondo dei mattoncini mancasse qualcuno con cui giocare a immaginare storie.","en":"He thought the brick world was missing someone to play make-believe stories with."},{"type":"image","imageId":"giant-minifig"},{"type":"p","sentences":[{"id":"b5","it":"Nel 1978 le prime minifigure arrivano nei set: un castello, lo spazio e la città.","en":"In 1978 the first minifigures arrive in the sets: a castle, space and the town."}]},{"type":"p","sentences":[{"id":"lx-mini-a2-b-1","it":"Per trovare la forma giusta ci sono voluti molti prototipi.","en":"It took many prototypes to find the right shape."},{"id":"lx-mini-a2-b-2","it":"Anche il giallo non è un caso: negli anni Settanta LEGO ha chiesto a bambini e genitori, e il giallo piaceva più del bianco.","en":"The yellow is not an accident either: in the 1970s LEGO asked children and parents, and they liked yellow better than white."}]},{"type":"match","id":"l3-match-themes","title":{"it":"Chi abita dove?","en":"Who lives where?"},"prompt":"Abbina ogni figura al suo mondo.","en":"Match each figure to its world.","pairs":[{"a":"l'astronauta","b":"lo spazio","bEn":"space"},{"a":"il cavaliere","b":"il castello","bEn":"the castle"},{"a":"il poliziotto","b":"la città","bEn":"the town"},{"a":"il pirata","b":"la nave","bEn":"the ship"}],"done":{"it":"Nel 1978: Castello, Spazio e Città. I pirati arrivano più tardi.","en":"In 1978: Castle, Space and Town. The pirates come later.","sourceId":"lego-minifigs"}},{"type":"useful","id":"l3-useful-piace","lead":{"it":"In un negozio, quando trovi la cosa giusta:","en":"In a shop, when you find the right thing:"},"it":"Questo mi piace. Lo prendo!","en":"I like this one. I'll take it!","when":"Shopping for clothes, souvenirs, a toy: you've decided.","note":"For a feminine thing: «Questa mi piace. La prendo!»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · tocca a te",
     "title":"Disegna la tua figura",
     "titleEn":"Design your own figure",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Oggi ci sono più di 8.000 personaggi diversi.","en":"Today there are more than 8,000 different characters."},{"id":"c2","it":"Ogni secondo nascono circa quindici minifigure!","en":"Every second about fifteen minifigures are made!"},{"id":"c3","it":"Astronauti, pirati, cavalieri, cuochi: {a te quale piace}?","en":"Astronauts, pirates, knights, chefs: which one do you like?"}]},{"type":"minifig","id":"l3-fig","prompt":"Disegna la tua figura: scegli una cosa per ogni gruppo.","en":"Design your figure: choose one thing from each group.","groups":[{"key":"face","it":"La faccia","en":"Face","options":[{"art":"sorriso","it":"un sorriso","en":"a smile"},{"art":"occhiolino","it":"un occhiolino","en":"a wink"},{"art":"sorpresa","it":"la bocca aperta","en":"an open mouth"},{"art":"barba","it":"la barba","en":"a beard"},{"art":"occhiali","it":"gli occhiali","en":"glasses"}]},{"key":"hat","it":"In testa","en":"On its head","options":[{"art":"capelli","it":"i capelli castani","en":"brown hair"},{"art":"pirata","it":"un cappello da pirata","en":"a pirate hat"},{"art":"casco","it":"un casco da astronauta","en":"a space helmet"},{"art":"elmo","it":"un elmo da cavaliere","en":"a knight's helmet"},{"art":"cuoco","it":"un cappello da cuoco","en":"a chef's hat"},{"art":"corona","it":"una corona","en":"a crown"}]},{"key":"body","it":"I vestiti","en":"Clothes","options":[{"art":"astronauta","it":"una tuta bianca","en":"a white spacesuit"},{"art":"pirata","it":"una maglia a righe","en":"a striped shirt"},{"art":"cavaliere","it":"un'armatura grigia","en":"grey armour"},{"art":"cuoco","it":"una giacca da cuoco","en":"a chef's jacket"},{"art":"poliziotto","it":"una divisa blu","en":"a blue uniform"},{"art":"esploratore","it":"una giacca da esploratore","en":"an explorer's jacket"}]},{"key":"item","it":"In mano","en":"In its hand","options":[{"art":"bandiera","it":"una bandiera","en":"a flag"},{"art":"spada","it":"una spada","en":"a sword"},{"art":"pizza","it":"una pizza","en":"a slice of pizza"},{"art":"mappa","it":"una mappa","en":"a map"},{"art":"chiave","it":"una chiave inglese","en":"a spanner"},{"art":"libro","it":"un libro","en":"a book"}]}],"template":{"it":"La mia figura ha {face} e {hat}. Porta {body} e in mano tiene {item}.","en":"My figure has {face} and {hat}. It's wearing {body} and holding {item}."}},{"type":"image","imageId":"classic-space"},{"type":"p","sentences":[{"id":"c4","it":"Fino al 1989 tutte le figure avevano la stessa faccia: due occhi e un sorriso.","en":"Until 1989 all the figures had the same face: two eyes and a smile."},{"id":"c5","it":"Oggi ci sono anche facce tristi o arrabbiate.","en":"Today there are sad or angry faces too."},{"id":"c6","it":"Ma il sorriso {piace} ancora a tutti.","en":"But everyone still likes the smile."}]},{"type":"p","sentences":[{"id":"lx-mini-a2-c-1","it":"Il designer ha avuto un'altra idea: la testa, il corpo e le gambe si possono cambiare.","en":"The designer had another idea: the head, body and legs can be swapped."},{"id":"lx-mini-a2-c-2","it":"Così con pochi pezzi puoi creare tantissimi personaggi.","en":"So with just a few pieces you can create loads of characters."}]},{"type":"readmore","id":"lx-mini-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Le facce delle minifigure","en":"The faces of the minifigures"},"sentences":[{"id":"lx-mini-more-1","it":"Per undici anni le minifigure hanno avuto quasi sempre la stessa faccia sorridente.","en":"For eleven years minifigures almost always had the same smiling face."},{"id":"lx-mini-more-2","it":"Dal 1989 le facce sono diventate più varie: la faccia racconta chi è buono e chi è cattivo.","en":"From 1989 the faces became more varied: the face tells you who is good and who is bad."},{"id":"lx-mini-more-3","it":"Nel 2003 sono arrivati i primi colori della pelle come nella realtà, nei set di basket.","en":"In 2003 the first real skin tones arrived, in the basketball sets."},{"id":"lx-mini-more-4","it":"Nel 2004 anche i personaggi di Harry Potter e di Star Wars hanno avuto un colore della pelle più vicino a quello degli attori.","en":"In 2004 the Harry Potter and Star Wars characters also got skin tones closer to those of the actors."},{"id":"lx-mini-more-5","it":"Nel 2018 c'erano già più di 650 facce diverse.","en":"By 2018 there were already more than 650 different faces."}]},{"type":"exercise","ex":{"id":"l3-recall-faccia","kind":"vocab","mode":"recall","en":"the face","answer":"la faccia","alt":["faccia"],"tags":["vocab:faccia"],"hint":"La figura del 1975 non ha la ___.","explain":"«La faccia»: gli occhi, il naso, la bocca."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "puoi":{
     "lemma":"potere",
     "en":"you can",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"here «you» in general"
    },
    "costruire":{
     "lemma":"costruire",
     "en":"build",
     "pos":"verb",
     "infl":"infinitive"
    },
    "case":{
     "lemma":"casa",
     "en":"houses",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "macchine":{
     "lemma":"macchina",
     "en":"cars",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: machines"
    },
    "città":{
     "lemma":"città",
     "en":"town(s), city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "intere":{
     "lemma":"intero",
     "en":"whole",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "abita":{
     "lemma":"abitare",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guida":{
     "lemma":"guidare",
     "en":"drives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "settanta":{
     "lemma":"settanta",
     "en":"seventy",
     "pos":"number",
     "role":"«gli anni Settanta» = the 1970s"
    },
    "prova":{
     "lemma":"provare",
     "en":"tries",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "rispondere":{
     "lemma":"rispondere",
     "en":"answer",
     "pos":"verb",
     "infl":"infinitive"
    },
    "arriva":{
     "lemma":"arrivare",
     "en":"arrives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "figura":{
     "lemma":"figura",
     "en":"figure",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fatta":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«fatta di mattoncini» = made of bricks"
    },
    "testa":{
     "lemma":"testa",
     "en":"head",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "gialla":{
     "lemma":"giallo",
     "en":"yellow",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "braccia":{
     "lemma":"braccio",
     "en":"arms",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: il braccio, le braccia"
    },
    "muovono":{
     "lemma":"muovere",
     "en":"move",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si muovono» = they move"
    },
    "piace":{
     "lemma":"piacere",
     "en":"is pleasing",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«ai bambini piace» = children like it"
    },
    "vende":{
     "lemma":"vendere",
     "en":"sells",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si vende» = it sells"
    },
    "benissimo":{
     "lemma":"bene",
     "en":"very well",
     "pos":"adverb",
     "infl":"superlative"
    },
    "piccola":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«più piccola» = smaller"
    },
    "alta":{
     "lemma":"alto",
     "en":"tall",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "quattro":{
     "lemma":"quattro",
     "en":"four",
     "pos":"number"
    },
    "manca":{
     "lemma":"mancare",
     "en":"is missing",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«che cosa le manca?» = what is it missing?"
    },
    "le@a7":{
     "lemma":"le",
     "en":"to it, to her",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "faccia":{
     "lemma":"faccia",
     "en":"face",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "occhi":{
     "lemma":"occhio",
     "en":"eyes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "bocca":{
     "lemma":"bocca",
     "en":"mouth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "muove":{
     "lemma":"muovere",
     "en":"moves",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non si muove» = it doesn't move"
    },
    "designer":{
     "lemma":"designer",
     "en":"designer",
     "pos":"noun",
     "infl":"masculine, English word"
    },
    "jens":{
     "lemma":"Jens",
     "en":"Jens",
     "pos":"proper noun"
    },
    "nygaard":{
     "lemma":"Nygaard",
     "en":"Nygaard",
     "pos":"proper noun"
    },
    "knudsen":{
     "lemma":"Knudsen",
     "en":"Knudsen",
     "pos":"proper noun",
     "role":"Jens Nygaard Knudsen, the designer of the minifigure"
    },
    "vuole":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "migliore":{
     "lemma":"buono",
     "en":"better",
     "pos":"adjective",
     "infl":"comparative, singular",
     "role":"buono → migliore"
    },
    "gambe":{
     "lemma":"gamba",
     "en":"legs",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mani":{
     "lemma":"mano",
     "en":"hands",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: la mano, le mani"
    },
    "tenere":{
     "lemma":"tenere",
     "en":"hold",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cose":{
     "lemma":"cosa",
     "en":"things",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "neri":{
     "lemma":"nero",
     "en":"black",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sorriso":{
     "lemma":"sorriso",
     "en":"smile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«di qualsiasi parte del mondo» = from anywhere in the world"
    },
    "parte":{
     "lemma":"parte",
     "en":"part",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "spazio":{
     "lemma":"spazio",
     "en":"space",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "personaggi":{
     "lemma":"personaggio",
     "en":"characters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"second",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«ogni secondo» = every second"
    },
    "nascono":{
     "lemma":"nascere",
     "en":"are born",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "quindici":{
     "lemma":"quindici",
     "en":"fifteen",
     "pos":"number"
    },
    "astronauti":{
     "lemma":"astronauta",
     "en":"astronauts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pirati":{
     "lemma":"pirata",
     "en":"pirates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cavalieri":{
     "lemma":"cavaliere",
     "en":"knights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cuochi":{
     "lemma":"cuoco",
     "en":"chefs, cooks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "te":{
     "lemma":"te",
     "en":"you",
     "pos":"pronoun",
     "infl":"stressed form",
     "role":"«a te» = to you"
    },
    "quale":{
     "lemma":"quale",
     "en":"which (one)",
     "pos":"pronoun",
     "infl":"singular"
    },
    "fino":{
     "lemma":"fino",
     "en":"until",
     "pos":"preposition",
     "infl":"«fino al 1989» = until 1989"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "stessa":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tristi":{
     "lemma":"triste",
     "en":"sad",
     "pos":"adjective",
     "infl":"plural"
    },
    "arrabbiate":{
     "lemma":"arrabbiato",
     "en":"angry",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    }
   },
   "phrases":[
    {
     "it":"città intere",
     "en":"whole towns"
    },
    {
     "it":"negli anni settanta",
     "en":"in the 1970s"
    },
    {
     "it":"si muovono",
     "en":"they move"
    },
    {
     "it":"si vende benissimo",
     "en":"it sells very well"
    },
    {
     "it":"alta quattro mattoncini",
     "en":"four bricks tall"
    },
    {
     "it":"che cosa le manca",
     "en":"what is it missing"
    },
    {
     "it":"di qualsiasi parte del mondo",
     "en":"from anywhere in the world"
    },
    {
     "it":"ogni secondo",
     "en":"every second"
    },
    {
     "it":"a te quale piace",
     "en":"which one do you like"
    },
    {
     "it":"fino al 1989",
     "en":"until 1989"
    },
    {
     "it":"piace ancora a tutti",
     "en":"everyone still likes it"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g50",
    "title":"Ai bambini piace: il verbo piacere",
    "titleEn":"Children like it: the verb piacere",
    "slides":[
     {"tab":"Mi piace","title":"«It pleases me»","sub":"In Italian the thing you like is the subject. One thing: piace. More than one: piacciono.","columns":[{"head":"una cosa","rows":[{"it":"mi {piace} la figura"},{"it":"mi {piace} costruire"}]},{"head":"più cose","accent":true,"rows":[{"it":"mi {piacciono} i pirati"},{"it":"mi {piacciono} i castelli"}]}],"examples":[{"it":"Questo mi {piace}. Lo prendo!","en":"I like this one. I'll take it!"},{"it":"Il sorriso {piace} ancora a tutti.","en":"Everyone still likes the smile."}],"fox":"A verb after it? Always piace: mi piace costruire, mi piace giocare."},
     {"tab":"A chi?","title":"Who likes it?","sub":"mi (me), ti (you), gli (him, them), le (her), ci (us), vi (you all). With a name or a noun: a + person.","columns":[{"head":"pronome","rows":[{"it":"{mi} piace"},{"it":"{ti} piace?"},{"it":"{gli} piace"},{"it":"{le} piace"}]},{"head":"a + …","accent":true,"rows":[{"it":"{a Jens} piace"},{"it":"{ai bambini} piace"},{"it":"{a te} quale piace?"}]}],"examples":[{"it":"{Ai bambini piace} tanto.","en":"Children like it a lot.","note":"a + i bambini = ai bambini"}]}
    ],
    "more":["Non mi piace = I don't like it.","Past: mi è piaciuto, mi sono piaciuti (with essere).","Like piacere: mi manca (I miss it), mi serve (I need it)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g14","title":"Avevano la stessa faccia: l'imperfetto","titleEn":"They had the same face: the imperfect","slides":[{"tab":"Com'era","title":"Describing how things used to be","sub":"The imperfetto describes the past: -avo, -evo, -ivo. Essere: ero, eri, era, eravamo, eravate, erano.","columns":[{"head":"avere","rows":[{"left":"io","it":"av{evo}"},{"left":"tu","it":"av{evi}"},{"left":"lui/lei","it":"av{eva}"},{"left":"noi","it":"av{evamo}"},{"left":"voi","it":"av{evate}"},{"left":"loro","it":"av{evano}"}]}],"examples":[{"it":"Fino al 1989 tutte le figure {avevano} la stessa faccia.","en":"Until 1989 all the figures had the same face."},{"it":"La figura del 1975 non {aveva} la faccia.","en":"The 1975 figure didn't have a face."}],"fox":"Descriptions in the past (what it was like, what it had) → imperfetto."}],"more":["Events (what happened) use the passato prossimo: nel 1978 sono arrivate le minifigure."]},
     "exercises":[{"id":"l3-pk14-avevano","kind":"vocab","mode":"gap","sentence":"Fino al 1989 le figure ___ la stessa faccia. (avere)","en":"Until 1989 the figures had the same face.","answer":"avevano","tags":["grammar:g14"],"hint":"Loro, imperfetto.","explain":"Avevano."},{"id":"l3-pk14-era","kind":"vocab","mode":"gap","sentence":"La figura del 1975 ___ piccola. (essere)","en":"The 1975 figure was small.","answer":"era","tags":["grammar:g14"],"hint":"Lei, imperfetto of essere.","explain":"Era."},{"id":"l3-pk14-sounds","kind":"sounds","a":"Da bambino giocavo con i mattoncini.","b":"Da bambino giocato con i mattoncini.","correct":0,"en":"As a child I used to play with bricks.","tags":["grammar:g14"],"hint":"A habit in the past.","why":"A habit in the past: imperfetto, giocavo.","explain":"Giocavo."}]
    },
    {
     "grammar":{"stepId":"g09","title":"La mia figura, la sua figura: i possessivi","titleEn":"My figure, his figure: possessives","slides":[{"tab":"Mio, tuo, suo","title":"Possessives agree with the thing","sub":"Mio, mia, miei, mie · tuo, tua · suo, sua (his, her, its). Usually with the article: la mia figura.","examples":[{"it":"{La sua} figura ha le braccia e le gambe che si muovono.","en":"His figure has arms and legs that move."},{"it":"{La mia} figura ha un sorriso.","en":"My figure has a smile."},{"it":"Abbina ogni figura al {suo} mondo.","en":"Match each figure to its world."}],"fox":"Suo/sua agrees with the thing, not the owner: la sua figura = his figure or her figure."}],"more":["Family: mia madre, mio fratello (no article), but i miei fratelli."]},
     "exercises":[{"id":"l3-pk9-mia","kind":"vocab","mode":"gap","sentence":"La ___ figura ha un cappello da pirata. (my)","en":"My figure has a pirate hat.","answer":"mia","tags":["grammar:g09"],"hint":"Figura is feminine.","explain":"La mia figura."},{"id":"l3-pk9-sua","kind":"vocab","mode":"gap","sentence":"Jens disegna la ___ figura. (his)","en":"Jens designs his figure.","answer":"sua","tags":["grammar:g09"],"hint":"Agrees with figura.","explain":"La sua figura."},{"id":"l3-pk9-tuo","kind":"build","en":"What is your favourite character?","tiles":["Qual","è","il","tuo","personaggio","preferito?"],"extra":["tua","mio"],"tags":["grammar:g09"],"hint":"Personaggio is masculine; your = tuo.","explain":"Il tuo personaggio preferito."}]
    }
   ],
   "practice1":[
    {
     "id":"l3-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g50"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l3-gap-piacciono",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mi ___ i pirati. (piacere)",
     "en":"I like pirates.",
     "answer":"piacciono",
     "tags":["grammar:g50"],
     "hint":"I pirati: more than one.",
     "explain":"Mi piacciono i pirati."
    },
    {
     "id":"l3-gap-piace",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Ti ___ questa figura?",
     "en":"Do you like this figure?",
     "answer":"piace",
     "tags":["grammar:g50"],
     "hint":"One figure.",
     "explain":"Ti piace?"
    },
    {
     "id":"l3-build-prendo",
     "kind":"build",
     "en":"I like this one. I'll take it!",
     "tiles":["Questo","mi","piace.","Lo","prendo!"],
     "extra":["piaccio","io"],
     "tags":["grammar:g50","phrase:shop"],
     "hint":"The useful phrase from Storia 2.",
     "explain":"«Questo mi piace. Lo prendo!»"
    },
    {
     "id":"l3-sounds-ai",
     "kind":"sounds",
     "a":"I bambini piacciono la figura.",
     "b":"Ai bambini piace la figura.",
     "correct":1,
     "en":"Children like the figure.",
     "tags":["grammar:g50"],
     "hint":"Who is pleased? A + person.",
     "why":"The figure is the subject (piace); the people get a: ai bambini.",
     "explain":"Ai bambini piace."
    },
    {
     "id":"l3-gap-gambe",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La figura ha due braccia e due ___.",
     "en":"The figure has two arms and two legs.",
     "answer":"gambe",
     "tags":["vocab:gamba"],
     "hint":"La gamba, le…",
     "explain":"Le gambe. Il braccio → le braccia is irregular."
    },
    {
     "id":"l3-match-body",
     "kind":"vocab",
     "mode":"recall",
     "en":"the hands",
     "answer":"le mani",
     "alt":["mani"],
     "tags":["vocab:mano"],
     "hint":"La mano, le …",
     "explain":"La mano → le mani: feminine, even though it ends in -o."
    }
   ],
   "practice2":[
    {
     "id":"l3-listen-piace",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c6",
     "gapped":"Ma il sorriso ___ ancora a tutti.",
     "answer":"piace",
     "tags":["grammar:g50","story:part3"],
     "hint":"Il sorriso: one thing.",
     "explain":"Piace."
    },
    {
     "id":"l3-recall-sorriso",
     "kind":"vocab",
     "mode":"recall",
     "en":"smile",
     "answer":"il sorriso",
     "alt":["sorriso"],
     "tags":["vocab:sorriso"],
     "hint":"Two eyes and a little ___.",
     "explain":"Il sorriso; sorridere = to smile."
    },
    {
     "id":"l3-gap-occhi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La figura ha due ___ neri.",
     "en":"The figure has two black eyes.",
     "answer":"occhi",
     "tags":["vocab:occhio"],
     "hint":"L'occhio, gli…",
     "explain":"Gli occhi."
    },
    {
     "id":"l3-sounds-mi",
     "kind":"sounds",
     "a":"Io piace la pizza.",
     "b":"Mi piace la pizza.",
     "correct":1,
     "en":"I like pizza.",
     "tags":["grammar:g50"],
     "hint":"«It pleases me».",
     "why":"Mi piace, never «io piace».",
     "explain":"Mi piace la pizza."
    }
   ],
   "makeItYours":{
    "prompt":"Il tuo personaggio preferito: com'è e perché ti piace?",
    "en":"Your favourite character: what's it like and why do you like it?",
    "hints":["A toy figure, a cartoon, a film or a book character: describe it (face, clothes, what it holds) and say what you like about it with mi piace / mi piacciono.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi è","it":"un pirata","en":"a pirate"},
     {"group":"Chi è","it":"un'astronauta","en":"an astronaut (f.)"},
     {"group":"Chi è","it":"un cavaliere","en":"a knight"},
     {"group":"Chi è","it":"un supereroe","en":"a superhero"},
     {"group":"Com'è","it":"simpatico","en":"nice, fun"},
     {"group":"Com'è","it":"coraggioso","en":"brave"},
     {"group":"Com'è","it":"divertente","en":"funny"},
     {"group":"Com'è","it":"intelligente","en":"clever"},
     {"group":"Mi piace","it":"mi piace","en":"I like (one thing)"},
     {"group":"Mi piace","it":"mi piacciono","en":"I like (several things)"},
     {"group":"Mi piace","it":"non mi piace","en":"I don't like"}
    ],
    "frames":[
     {"it":"Il mio personaggio preferito è ___.","en":"My favourite character is …","options":[["un pirata","un'astronauta","un cavaliere","un supereroe","un cuoco"]]},
     {"it":"Ha ___.","en":"It has …","options":[["un grande sorriso","la barba","gli occhiali","un cappello","una corona"]]},
     {"it":"Mi piace perché è ___.","en":"I like it because it's …","options":[["simpatico","coraggioso","divertente","intelligente"]]},
     {"it":"Mi piacciono ___.","en":"I like its …","options":[["i suoi vestiti","le sue avventure","i suoi amici"]]},
     {"it":"Non mi piace ___.","en":"I don't like …","options":[["il cattivo","la fine della storia","il suo cappello"]]}
    ],
    "starter":"Il mio personaggio preferito è…",
    "minWords":20,
    "lessonWords":["piace","piacciono","faccia","sorriso","braccia","gambe","mani","figura","personaggio","preferito","mio","suo"],
    "example":"Il mio personaggio preferito è un pirata. Ha la barba, un cappello nero e una maglia a righe. In mano ha una mappa. Mi piace perché è coraggioso e divertente. Mi piacciono le sue avventure sulla nave, ma non mi piace il suo pappagallo!",
    "speaking":{
     "prompt":"Racconta a voce: chi è il tuo personaggio preferito?",
     "en":"Say it out loud: who's your favourite character?"
    },
    "blocks":[
     {"type":"words","id":"lego/minifigure@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il minifigure squalo",
    "titleEn":"The shark minifigure",
    "fact":"Un minifigure gigante, tutto di mattoncini, con il costume da squalo: la sua faccia sorride dentro la bocca dello squalo! Il minifigure è nato nel 1978 e oggi ne nascono circa quindici ogni secondo. E se una faccia è triste? Gira la testa: dall'altra parte spesso c'è una faccia felice.",
    "factEn":"A giant minifigure, all made of bricks, in a shark costume: its face smiles from inside the shark's mouth! The minifigure was born in 1978 and today about fifteen are made every second. And if a face is sad? Turn the head: on the other side there's often a happy face.",
    "imageId":"shark-minifig",
    "sourceIds":["lego-minifigs"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1974 – oggi"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"lego/minifigure@A1",
   "lessonKey":"lego/minifigure",
   "level":"A1",
   "minutes":15,
   "title":"Le piccole figure che cambiarono tutto",
   "titleEn":"The Tiny Figures That Changed Everything",
   "labels":{
    "hook":"Nel laboratorio di design",
    "practice1":"Piccola e gialla: gli aggettivi",
    "practice2":"Ripasso: le piccole figure"
   },
   "hook":{
    "question":"Quante minifigure diverse ci sono oggi?",
    "en":"How many different minifigure characters are there today?",
    "imageId":"minifig-parts",
    "prediction":{
     "options":[{"it":"Circa 80","en":"About 80"},{"it":"Circa 800","en":"About 800"},{"it":"Più di 8.000","en":"More than 8,000"}],
     "answer":"More than 8,000 characters, and about 15 figures come out of the factories every second."
    },
    "warmup":[
     {"it":"la faccia","en":"face"},
     {"it":"il sorriso","en":"smile"},
     {"it":"le braccia, le gambe","en":"arms, legs"},
     {"it":"giallo","en":"yellow"},
     {"it":"mi piace","en":"I like it"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Watch the describing words: piccola, gialla, rotonda."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"-o adjectives: -o, -a, -i, -e. -e adjectives: -e, -i."
    },
    "yours":{
     "expression":"pleased",
     "text":"Describe a figure or a character you like. The ready-made sentences help."
    },
    "end":{
     "expression":"wink",
     "text":"The sad faces hide a secret…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · figure senza faccia",
     "title":"Chi abita nelle case?",
     "titleEn":"Who lives in the houses?",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Con i mattoncini fai case e macchine.","en":"With bricks you make houses and cars."},{"id":"a2","it":"Ma chi abita nelle case?","en":"But who lives in the houses?","gap":{"id":"gp-lego-minifigure-A1","answer":"nelle","options":["nelle","nei","nella"]}},{"id":"e1","it":"Nel 1974 LEGO fa una grande figura di mattoncini. Ha la testa gialla e le braccia che si muovono, e la scatola vende molto bene.","en":"In 1974 LEGO makes a big figure out of bricks. It has a yellow head and arms that move, and the set sells very well."}]},{"type":"image","imageId":"minifig-parts","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a3","it":"Nel 1975 c'è una figura {piccola} e {gialla}.","en":"In 1975 there's a small, yellow figure."},{"id":"a4","it":"La testa è {rotonda}.","en":"The head is round."}]},{"type":"p","sentences":[{"id":"lx-mini-a1-a-1","it":"Le figure di prima sono rigide.","en":"The earlier figures are stiff."},{"id":"lx-mini-a1-a-2","it":"Nei set manca un vero personaggio.","en":"The sets lack a real character."}]},{"type":"reveal","id":"l3-reveal-1975","q":"Che cosa manca alla figura?","en":"What is the figure missing?","options":[{"it":"La testa","en":"The head"},{"it":"La faccia","en":"The face","correct":true},{"it":"Le gambe","en":"The legs"}],"reveal":{"it":"La faccia! Non ha occhi e non ha bocca.","en":"The face! No eyes, no mouth. And it can't move.","sourceId":"lego-roleplay"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il sorriso",
     "title":"Un sorriso giallo",
     "titleEn":"A yellow smile",
     "blocks":[{"type":"p","sentences":[{"id":"e2","it":"Un designer di LEGO, Jens Nygaard Knudsen, vuole una figura migliore.","en":"A LEGO designer, Jens Nygaard Knudsen, wants a better figure."},{"id":"b1","it":"La sua figura è {piccola}, ma ha le braccia e le gambe.","en":"His figure is small, but it has arms and legs."},{"id":"b2","it":"Ha due occhi {neri} e un sorriso.","en":"It has two black eyes and a smile."},{"id":"b3","it":"È {gialla}.","en":"It's yellow."},{"id":"e3","it":"Perché gialla? Così può essere una persona di qualsiasi parte del mondo.","en":"Why yellow? So it can be a person from anywhere in the world."}]},{"type":"voice","id":"lx-mini-a1-v","kicker":{"it":"Il designer","en":"The designer"},"who":"Jens Nygaard Knudsen","role":{"it":"designer LEGO","en":"LEGO designer"},"it":"Pensava che nel mondo dei mattoncini mancasse un personaggio.","en":"He thought the brick world was missing a character."},{"type":"image","imageId":"giant-minifig"},{"type":"p","sentences":[{"id":"e4","it":"Nel 1978 arrivano le prime minifigure nelle scatole: un castello, lo spazio e la città.","en":"In 1978 the first minifigures arrive in the sets: a castle, space and the town."}]},{"type":"p","sentences":[{"id":"lx-mini-a1-b-1","it":"Servono molti prototipi per trovare la forma giusta.","en":"It takes many prototypes to find the right shape."},{"id":"lx-mini-a1-b-2","it":"Il giallo piace a bambini e genitori più del bianco.","en":"Children and parents like yellow better than white."}]},{"type":"match","id":"l3-match-themes","title":{"it":"Chi abita dove?","en":"Who lives where?"},"prompt":"Abbina.","en":"Match each figure to its world.","pairs":[{"a":"l'astronauta","b":"lo spazio","bEn":"space"},{"a":"il cavaliere","b":"il castello","bEn":"the castle"},{"a":"il poliziotto","b":"la città","bEn":"the town"},{"a":"il pirata","b":"la nave","bEn":"the ship"}],"done":{"it":"Bravo! Castello, spazio e città: le prime minifigure.","en":"In 1978: Castle, Space and Town. The pirates come later.","sourceId":"lego-minifigs"}},{"type":"useful","id":"l3-useful-piace","lead":{"it":"In un negozio:","en":"In a shop:"},"it":"Mi piace. Lo prendo!","en":"I like it. I'll take it!","when":"Shopping: you've decided."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · tocca a te",
     "title":"Disegna la tua figura",
     "titleEn":"Design your own figure",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Oggi ci sono più di 8.000 personaggi.","en":"Today there are more than 8,000 characters."},{"id":"c2","it":"Ogni secondo nascono circa quindici minifigure.","en":"Every second, about fifteen minifigures are made."},{"id":"c3","it":"Ci sono astronauti, pirati e cavalieri.","en":"There are astronauts, pirates and knights."},{"id":"c3b","it":"E la tua figura? Com'è?","en":"And your figure? What's it like?"}]},{"type":"minifig","id":"l3-fig","prompt":"Scegli!","en":"Design your figure: choose one thing from each group.","groups":[{"key":"face","it":"La faccia","en":"Face","options":[{"art":"sorriso","it":"un sorriso","en":"a smile"},{"art":"occhiolino","it":"un occhiolino","en":"a wink"},{"art":"sorpresa","it":"la bocca aperta","en":"an open mouth"},{"art":"barba","it":"la barba","en":"a beard"},{"art":"occhiali","it":"gli occhiali","en":"glasses"}]},{"key":"hat","it":"In testa","en":"On its head","options":[{"art":"capelli","it":"i capelli castani","en":"brown hair"},{"art":"pirata","it":"un cappello da pirata","en":"a pirate hat"},{"art":"casco","it":"un casco da astronauta","en":"a space helmet"},{"art":"elmo","it":"un elmo da cavaliere","en":"a knight's helmet"},{"art":"cuoco","it":"un cappello da cuoco","en":"a chef's hat"},{"art":"corona","it":"una corona","en":"a crown"}]},{"key":"body","it":"I vestiti","en":"Clothes","options":[{"art":"astronauta","it":"una tuta bianca","en":"a white spacesuit"},{"art":"pirata","it":"una maglia a righe","en":"a striped shirt"},{"art":"cavaliere","it":"un'armatura grigia","en":"grey armour"},{"art":"cuoco","it":"una giacca da cuoco","en":"a chef's jacket"},{"art":"poliziotto","it":"una divisa blu","en":"a blue uniform"},{"art":"esploratore","it":"una giacca da esploratore","en":"an explorer's jacket"}]},{"key":"item","it":"In mano","en":"In its hand","options":[{"art":"bandiera","it":"una bandiera","en":"a flag"},{"art":"spada","it":"una spada","en":"a sword"},{"art":"pizza","it":"una pizza","en":"a slice of pizza"},{"art":"mappa","it":"una mappa","en":"a map"},{"art":"chiave","it":"una chiave inglese","en":"a spanner"},{"art":"libro","it":"un libro","en":"a book"}]}],"template":{"it":"La mia figura ha {face} e {hat}. Ha {body} e {item}.","en":"My figure has {face} and {hat}. It has {body} and {item}."}},{"type":"image","imageId":"classic-space"},{"type":"p","sentences":[{"id":"c4","it":"Fino al 1989 tutte le figure hanno la stessa faccia: due occhi e un sorriso.","en":"Until 1989 every figure had the same face: two eyes and a smile."},{"id":"c5","it":"Oggi ci sono facce {tristi} e facce {felici}.","en":"Today there are sad faces and happy faces."}]},{"type":"p","sentences":[{"id":"lx-mini-a1-c-1","it":"La testa, il corpo e le gambe si possono cambiare.","en":"The head, body and legs can be swapped."}]},{"type":"readmore","id":"lx-mini-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Le facce delle minifigure","en":"The faces of the minifigures"},"sentences":[{"id":"lx-mini-more-1","it":"Per undici anni le minifigure hanno la stessa faccia sorridente.","en":"For eleven years minifigures have the same smiling face."},{"id":"lx-mini-more-2","it":"Dal 1989 ci sono facce diverse: buone e cattive.","en":"From 1989 there are different faces: good ones and bad ones."},{"id":"lx-mini-more-3","it":"Nel 2003 arrivano i primi colori della pelle come nella realtà.","en":"In 2003 the first real skin tones arrive."},{"id":"lx-mini-more-4","it":"Nel 2018 ci sono più di 650 facce diverse.","en":"In 2018 there are more than 650 different faces."}]},{"type":"exercise","ex":{"id":"l3a-recall-faccia","kind":"vocab","mode":"recall","en":"the face","answer":"la faccia","alt":["faccia"],"tags":["vocab:faccia"],"hint":"Two eyes and a smile: la …","explain":"La faccia."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "puoi":{
     "lemma":"potere",
     "en":"you can",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"here «you» in general"
    },
    "costruire":{
     "lemma":"costruire",
     "en":"build",
     "pos":"verb",
     "infl":"infinitive"
    },
    "case":{
     "lemma":"casa",
     "en":"houses",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "macchine":{
     "lemma":"macchina",
     "en":"cars",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"also: machines"
    },
    "città":{
     "lemma":"città",
     "en":"town(s), city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "intere":{
     "lemma":"intero",
     "en":"whole",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "abita":{
     "lemma":"abitare",
     "en":"lives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guida":{
     "lemma":"guidare",
     "en":"drives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "settanta":{
     "lemma":"settanta",
     "en":"seventy",
     "pos":"number",
     "role":"«gli anni Settanta» = the 1970s"
    },
    "prova":{
     "lemma":"provare",
     "en":"tries",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "rispondere":{
     "lemma":"rispondere",
     "en":"answer",
     "pos":"verb",
     "infl":"infinitive"
    },
    "arriva":{
     "lemma":"arrivare",
     "en":"arrives",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "figura":{
     "lemma":"figura",
     "en":"figure",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fatta":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«fatta di mattoncini» = made of bricks"
    },
    "testa":{
     "lemma":"testa",
     "en":"head",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "gialla":{
     "lemma":"giallo",
     "en":"yellow",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "braccia":{
     "lemma":"braccio",
     "en":"arms",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: il braccio, le braccia"
    },
    "muovono":{
     "lemma":"muovere",
     "en":"move",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si muovono» = they move"
    },
    "piace":{
     "lemma":"piacere",
     "en":"is pleasing",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«ai bambini piace» = children like it"
    },
    "vende":{
     "lemma":"vendere",
     "en":"sells",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si vende» = it sells"
    },
    "benissimo":{
     "lemma":"bene",
     "en":"very well",
     "pos":"adverb",
     "infl":"superlative"
    },
    "piccola":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«più piccola» = smaller"
    },
    "alta":{
     "lemma":"alto",
     "en":"tall",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "quattro":{
     "lemma":"quattro",
     "en":"four",
     "pos":"number"
    },
    "manca":{
     "lemma":"mancare",
     "en":"is missing",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«che cosa le manca?» = what is it missing?"
    },
    "le@a7":{
     "lemma":"le",
     "en":"to it, to her",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "faccia":{
     "lemma":"faccia",
     "en":"face",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "occhi":{
     "lemma":"occhio",
     "en":"eyes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "bocca":{
     "lemma":"bocca",
     "en":"mouth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "muove":{
     "lemma":"muovere",
     "en":"moves",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non si muove» = it doesn't move"
    },
    "designer":{
     "lemma":"designer",
     "en":"designer",
     "pos":"noun",
     "infl":"masculine, English word"
    },
    "jens":{
     "lemma":"Jens",
     "en":"Jens",
     "pos":"proper noun"
    },
    "nygaard":{
     "lemma":"Nygaard",
     "en":"Nygaard",
     "pos":"proper noun"
    },
    "knudsen":{
     "lemma":"Knudsen",
     "en":"Knudsen",
     "pos":"proper noun",
     "role":"Jens Nygaard Knudsen, the designer of the minifigure"
    },
    "vuole":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "migliore":{
     "lemma":"buono",
     "en":"better",
     "pos":"adjective",
     "infl":"comparative, singular",
     "role":"buono → migliore"
    },
    "gambe":{
     "lemma":"gamba",
     "en":"legs",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mani":{
     "lemma":"mano",
     "en":"hands",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: la mano, le mani"
    },
    "tenere":{
     "lemma":"tenere",
     "en":"hold",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cose":{
     "lemma":"cosa",
     "en":"things",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "neri":{
     "lemma":"nero",
     "en":"black",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sorriso":{
     "lemma":"sorriso",
     "en":"smile",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«di qualsiasi parte del mondo» = from anywhere in the world"
    },
    "parte":{
     "lemma":"parte",
     "en":"part",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "mondo":{
     "lemma":"mondo",
     "en":"world",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "spazio":{
     "lemma":"spazio",
     "en":"space",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "personaggi":{
     "lemma":"personaggio",
     "en":"characters",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"second",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«ogni secondo» = every second"
    },
    "nascono":{
     "lemma":"nascere",
     "en":"are born",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "quindici":{
     "lemma":"quindici",
     "en":"fifteen",
     "pos":"number"
    },
    "astronauti":{
     "lemma":"astronauta",
     "en":"astronauts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pirati":{
     "lemma":"pirata",
     "en":"pirates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cavalieri":{
     "lemma":"cavaliere",
     "en":"knights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cuochi":{
     "lemma":"cuoco",
     "en":"chefs, cooks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "te":{
     "lemma":"te",
     "en":"you",
     "pos":"pronoun",
     "infl":"stressed form",
     "role":"«a te» = to you"
    },
    "quale":{
     "lemma":"quale",
     "en":"which (one)",
     "pos":"pronoun",
     "infl":"singular"
    },
    "fino":{
     "lemma":"fino",
     "en":"until",
     "pos":"preposition",
     "infl":"«fino al 1989» = until 1989"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "stessa":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tristi":{
     "lemma":"triste",
     "en":"sad",
     "pos":"adjective",
     "infl":"plural"
    },
    "arrabbiate":{
     "lemma":"arrabbiato",
     "en":"angry",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "fai":{
     "lemma":"fare",
     "en":"you make",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "rotonda":{
     "lemma":"rotondo",
     "en":"round",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "alla":{
     "lemma":"a + la",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"feminine singular",
     "role":"«manca alla figura» = the figure is missing"
    },
    "felici":{
     "lemma":"felice",
     "en":"happy",
     "pos":"adjective",
     "infl":"plural"
    },
    "tua":{
     "lemma":"tuo",
     "en":"your",
     "pos":"possessive",
     "infl":"feminine singular",
     "role":"«la tua figura»"
    },
    "com'è":{
     "lemma":"come + è",
     "en":"what is it like",
     "pos":"question"
    },
    "mia":{
     "lemma":"mio",
     "en":"my",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "sua":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"feminine singular"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"città intere",
     "en":"whole towns"
    },
    {
     "it":"negli anni settanta",
     "en":"in the 1970s"
    },
    {
     "it":"si muovono",
     "en":"they move"
    },
    {
     "it":"si vende benissimo",
     "en":"it sells very well"
    },
    {
     "it":"alta quattro mattoncini",
     "en":"four bricks tall"
    },
    {
     "it":"che cosa le manca",
     "en":"what is it missing"
    },
    {
     "it":"di qualsiasi parte del mondo",
     "en":"from anywhere in the world"
    },
    {
     "it":"ogni secondo",
     "en":"every second"
    },
    {
     "it":"a te quale piace",
     "en":"which one do you like"
    },
    {
     "it":"fino al 1989",
     "en":"until 1989"
    },
    {
     "it":"piace ancora a tutti",
     "en":"everyone still likes it"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g05",
    "title":"Piccola e gialla: gli aggettivi",
    "titleEn":"Small and yellow: adjectives",
    "slides":[
     {"tab":"Quattro forme","title":"Adjectives agree with the noun","sub":"Adjectives in -o have four forms; adjectives in -e have two. They usually go after the noun.","columns":[{"head":"giallo","rows":[{"it":"il casco giall{o}"},{"it":"la testa giall{a}"},{"it":"i caschi giall{i}"},{"it":"le teste giall{e}"}]},{"head":"triste","accent":true,"rows":[{"it":"il pirata trist{e}"},{"it":"la faccia trist{e}"},{"it":"i pirati trist{i}"},{"it":"le facce trist{i}"}]}]},
     {"tab":"Nella figura","examples":[{"it":"Nel 1975 c'è una figura {piccola} e {gialla}.","en":"In 1975 there's a small, yellow figure."},{"it":"Ha due occhi {neri} e un sorriso.","en":"It has two black eyes and a smile."},{"it":"Oggi ci sono facce {tristi} e facce {felici}.","en":"Today there are sad faces and happy faces."}],"fox":"Colours: rosso, giallo, nero, bianco change; blu, rosa, viola never change."}
    ],
    "more":["Some adjectives often go before: un piccolo sorriso, una bella figura."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g09","title":"La mia figura, la sua figura","titleEn":"My figure, his figure","slides":[{"tab":"Mio, tuo, suo","title":"My, your, his/her","sub":"la mia, la tua, la sua (feminine) · il mio, il tuo, il suo (masculine).","examples":[{"it":"{La sua} figura è piccola.","en":"His figure is small."},{"it":"E {la tua} figura? Com'è?","en":"And your figure? What's it like?"},{"it":"{La mia} figura ha un sorriso.","en":"My figure has a smile."}]}],"more":["Suo = his or her: it agrees with the thing."]},
     "exercises":[{"id":"l3a-pk9-mia","kind":"vocab","mode":"gap","sentence":"La ___ figura ha una corona. (my)","en":"My figure has a crown.","answer":"mia","tags":["grammar:g09"],"hint":"Figura: feminine.","explain":"La mia."},{"id":"l3a-pk9-tuo","kind":"vocab","mode":"gap","sentence":"Il ___ personaggio è simpatico. (your)","en":"Your character is nice.","answer":"tuo","tags":["grammar:g09"],"hint":"Personaggio: masculine.","explain":"Il tuo."},{"id":"l3a-pk9-sua","kind":"sounds","a":"La suo figura è gialla.","b":"La sua figura è gialla.","correct":1,"en":"His figure is yellow.","tags":["grammar:g09"],"hint":"Figura is feminine.","why":"Sua agrees with figura.","explain":"La sua figura."}]
    },
    {
     "grammar":{"stepId":"g02","title":"È gialla, ha un sorriso: essere e avere","titleEn":"It's yellow, it has a smile: essere and avere","slides":[{"tab":"È, ha","title":"Is and has","sub":"Essere: sono, sei, è… Avere: ho, hai, ha…","examples":[{"it":"{È} gialla.","en":"It's yellow."},{"it":"{Ha} due occhi neri e un sorriso.","en":"It has two black eyes and a smile."},{"it":"La testa {è} rotonda.","en":"The head is round."}]}],"more":["Avere for age: ho venti anni."]},
     "exercises":[{"id":"l3a-pk2-ha","kind":"vocab","mode":"gap","sentence":"La figura ___ un sorriso.","en":"The figure has a smile.","answer":"ha","tags":["grammar:g02"],"hint":"To have.","explain":"Ha."},{"id":"l3a-pk2-e","kind":"vocab","mode":"gap","sentence":"La testa ___ rotonda.","en":"The head is round.","answer":"è","tags":["grammar:g02"],"hint":"To be.","explain":"È."},{"id":"l3a-pk2-ho","kind":"build","en":"I have a yellow figure.","tiles":["Ho","una","figura","gialla"],"extra":["Sono","giallo"],"tags":["grammar:g02"],"hint":"Io + avere = ho.","explain":"Ho una figura gialla."}]
    }
   ],
   "practice1":[
    {
     "id":"l3a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l3a-gialla",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La testa è ___. (giallo)",
     "en":"The head is yellow.",
     "answer":"gialla",
     "tags":["grammar:g05"],
     "hint":"Testa: feminine.",
     "explain":"Gialla."
    },
    {
     "id":"l3a-neri",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Due occhi ___. (nero)",
     "en":"Two black eyes.",
     "answer":"neri",
     "tags":["grammar:g05"],
     "hint":"Occhi: masculine plural.",
     "explain":"Neri."
    },
    {
     "id":"l3a-build",
     "kind":"build",
     "en":"The figure is small and yellow.",
     "tiles":["La","figura","è","piccola","e","gialla"],
     "extra":["piccolo","giallo"],
     "tags":["grammar:g05"],
     "hint":"Feminine.",
     "explain":"Piccola e gialla."
    },
    {
     "id":"l3a-tristi",
     "kind":"sounds",
     "a":"facce triste",
     "b":"facce tristi",
     "correct":1,
     "en":"sad faces",
     "tags":["grammar:g05"],
     "hint":"Triste: plural?",
     "why":"-e adjectives: -e singular, -i plural.",
     "explain":"Tristi."
    },
    {
     "id":"l3a-piace",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mi ___. Lo prendo!",
     "en":"I like it. I'll take it!",
     "answer":"piace",
     "tags":["vocab:piacere","phrase:shop"],
     "hint":"The useful phrase.",
     "explain":"Mi piace."
    }
   ],
   "practice2":[
    {
     "id":"l3a-listen-occhi",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b2",
     "gapped":"Ha due occhi ___ e un sorriso.",
     "answer":"neri",
     "tags":["grammar:g05","story:part2"],
     "hint":"Black, plural.",
     "explain":"Neri."
    },
    {
     "id":"l3a-gambe",
     "kind":"vocab",
     "mode":"recall",
     "en":"legs",
     "answer":"le gambe",
     "alt":["gambe"],
     "tags":["vocab:gamba"],
     "hint":"Le braccia e le …",
     "explain":"Le gambe."
    },
    {
     "id":"l3a-sorriso",
     "kind":"vocab",
     "mode":"recall",
     "en":"smile",
     "answer":"il sorriso",
     "alt":["sorriso"],
     "tags":["vocab:sorriso"],
     "hint":"Two eyes and a …",
     "explain":"Il sorriso."
    }
   ],
   "makeItYours":{
    "prompt":"Com'è il tuo personaggio preferito?",
    "en":"What's your favourite character like?",
    "hints":["Write 3–4 short sentences: who it is, what it has, what it's like.","Start like this:"],
    "vocab":[
     {"group":"Chi è","it":"un pirata","en":"a pirate"},
     {"group":"Chi è","it":"un'astronauta","en":"an astronaut (f.)"},
     {"group":"Chi è","it":"un cavaliere","en":"a knight"},
     {"group":"Chi è","it":"un supereroe","en":"a superhero"},
     {"group":"Com'è","it":"simpatico","en":"nice, fun"},
     {"group":"Com'è","it":"coraggioso","en":"brave"},
     {"group":"Com'è","it":"divertente","en":"funny"},
     {"group":"Com'è","it":"intelligente","en":"clever"},
     {"group":"Mi piace","it":"mi piace","en":"I like (one thing)"},
     {"group":"Mi piace","it":"mi piacciono","en":"I like (several things)"},
     {"group":"Mi piace","it":"non mi piace","en":"I don't like"}
    ],
    "frames":[
     {"it":"Il mio personaggio preferito è ___.","en":"My favourite character is …","options":[["un pirata","un'astronauta","un cavaliere","un cuoco"]]},
     {"it":"Ha ___.","en":"It has …","options":[["un sorriso","la barba","gli occhiali","una corona"]]},
     {"it":"Il pirata è ___.","en":"The pirate is …","options":[["!piccolo|small","piccola|small","piccoli|small"]],"why":["il pirata is masculine singular: piccolo."]},
     {"it":"Le minifigure sono ___.","en":"The minifigures are …","options":[["!gialle|yellow","gialli|yellow","gialla|yellow"]],"why":["le minifigure is feminine plural: gialle."]},
     {"it":"Ha gli occhi ___.","en":"It has … eyes.","options":[["!neri|black","nera|black","nere|black"]],"why":["gli occhi is masculine plural: neri."]},
     {"it":"Mi piace perché è ___.","en":"I like it because it's …","options":[["bello","coraggioso","simpatico"]]}
    ],
    "starter":"Il mio personaggio preferito è…",
    "minWords":12,
    "lessonWords":["mio","mia","è","ha","piccolo","piccola","giallo","gialla","sorriso","faccia","piace"],
    "example":"Il mio personaggio preferito è un pirata. Ha la barba e un cappello nero. È simpatico e divertente. Mi piace!",
    "speaking":{
     "prompt":"Di' a voce: com'è il tuo personaggio preferito?",
     "en":"Say it out loud: what's your favourite character like?"
    },
    "blocks":[
     {"type":"words","id":"lego/minifigure@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il minifigure squalo",
    "titleEn":"The shark minifigure",
    "fact":"Un minifigure gigante con il costume da squalo! La faccia sorride dentro la bocca dello squalo. Il minifigure nasce nel 1978. Oggi nascono circa quindici minifigure ogni secondo.",
    "factEn":"A giant minifigure, all made of bricks, in a shark costume: its face smiles from inside the shark's mouth! The minifigure was born in 1978 and today about fifteen are made every second. And if a face is sad? Turn the head: on the other side there's often a happy face.",
    "imageId":"shark-minifig",
    "sourceIds":["lego-minifigs"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1974 – oggi"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  }
 },
 "crisi":{
  "journey":{
   "id":"lego/crisi@A2",
   "lessonKey":"lego/crisi",
   "level":"A2",
   "minutes":20,
   "title":"Quando LEGO rischiò di fallire",
   "titleEn":"When LEGO Almost Went Bankrupt",
   "labels":{
    "hook":"In ufficio",
    "practice1":"Che cosa faresti? Il condizionale",
    "practice2":"Ripasso: la crisi"
   },
   "hook":{
    "question":"Nel 2004 LEGO era quasi fallita. Secondo te, perché?",
    "en":"In 2004 LEGO almost went bust. Why do you think?",
    "imageId":"lego-hq",
    "prediction":{
     "options":[{"it":"I bambini non giocavano più","en":"Children didn't play any more"},{"it":"Faceva troppe cose diverse","en":"It was doing too many different things"},{"it":"Un incendio","en":"A fire"}],
     "answer":"It was doing too many things: clothes, jewellery, video games, parks, and thousands of special pieces."
    },
    "warmup":[
     {"it":"il capo","en":"boss"},
     {"it":"le vendite","en":"sales"},
     {"it":"perdere","en":"to lose"},
     {"it":"vendere","en":"to sell"},
     {"it":"farei","en":"I would do"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"This story mixes «andava» (how things were) and «ha voluto» (what happened). And later you'll be the boss!"
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Future stem + -rei: venderei, farei, vorrei. -are verbs: a → e, taglierei."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn in the boss's chair: what would you change in a company, or a shop, you know?"
    },
    "end":{
     "expression":"wink",
     "text":"One fan's idea became the very first fan-designed set. Can you guess what it was?"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · troppe idee",
     "title":"Un impero che cresce",
     "titleEn":"An empire that grows",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Il 7 giugno 1968 apre il primo LEGOLAND, a Billund.","en":"On 7 June 1968 the first LEGOLAND opens, in Billund."},{"id":"a2","it":"È un parco pieno di costruzioni fatte di mattoncini.","en":"It's a park full of models made of bricks."}]},{"type":"image","imageId":"legoland-1977"},{"type":"p","sentences":[{"id":"a3","it":"Per anni tutto andava bene.","en":"For years everything was going well."},{"id":"a4","it":"Poi, negli anni Novanta e Duemila, LEGO ha voluto fare tutto: vestiti, gioielli, videogiochi, altri parchi.","en":"Then, in the 1990s and 2000s, LEGO wanted to do everything: clothes, jewellery, video games, more parks."},{"id":"a5","it":"I set avevano sempre più pezzi speciali, e i colori erano più di cinquanta.","en":"The sets had more and more special pieces, and there were more than fifty colours."}]},{"type":"p","sentences":[{"id":"lx-crisi-a2-a-1","it":"In quegli anni i bambini giocavano sempre di più con i videogiochi.","en":"In those years children were playing more and more video games."},{"id":"lx-crisi-a2-a-2","it":"Nel 2003 LEGO perdeva più di mezzo milione di euro al giorno.","en":"In 2003 LEGO was losing more than half a million euros a day."}]},{"type":"reveal","id":"l4-reveal-2003","q":"Secondo te, che cosa è successo nel 2003?","en":"What do you think happened in 2003?","options":[{"it":"Le vendite sono cresciute del 30%.","en":"Sales grew by 30%."},{"it":"Le vendite sono scese del 30%.","en":"Sales fell by 30%.","correct":true},{"it":"Le vendite sono rimaste uguali.","en":"Sales stayed the same."}],"reveal":{"it":"Sono scese del 30%, e LEGO aveva 800 milioni di dollari di debiti.","en":"They fell by 30%, and LEGO had $800 million of debt.","sourceId":"seriousplay"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la crisi",
     "title":"Il 2004: quasi fallita",
     "titleEn":"2004: almost bust",
     "blocks":[{"type":"p","sentences":[{"id":"lx-crisi-a2-b-1","it":"Nel 2004 LEGO aveva troppi prodotti, troppi pezzi speciali e troppi debiti.","en":"In 2004 LEGO had too many products, too many special pieces and too much debt."}]},{"type":"p","sentences":[{"id":"b1","it":"Nel 2004 LEGO ha perso 174 milioni di sterline.","en":"In 2004 LEGO lost 174 million pounds."},{"id":"b2","it":"Il nipote di Ole Kirk, Kjeld Kirk Kristiansen, ha lasciato il posto di CEO.","en":"Ole Kirk's grandson, Kjeld Kirk Kristiansen, stepped down as CEO."},{"id":"b3","it":"Il nuovo capo era Jørgen Vig Knudstorp: aveva solo 36 anni ed era il primo CEO fuori dalla famiglia.","en":"The new boss was Jørgen Vig Knudstorp: he was only 36 and he was the first CEO from outside the family."},{"id":"b4","it":"{Che cosa faresti} al suo posto?","en":"What would you do in his place?"}]},{"type":"image","imageId":"lego-house","float":"right","size":"small"},{"type":"decide","id":"l4-ceo","title":{"it":"Sei il CEO","en":"You're the CEO"},"prompt":"È il 2004. LEGO perde milioni. Tu che cosa faresti?","en":"It's 2004. LEGO is losing millions. What would you do?","rounds":[{"q":"Ci sono troppi pezzi diversi. Che cosa faresti?","en":"There are too many different pieces. What would you do?","options":[{"it":"Farei ancora più pezzi nuovi.","en":"I'd make even more new pieces."},{"it":"Taglierei i pezzi: meno pezzi, più semplici.","en":"I'd cut the pieces: fewer, simpler ones.","real":true},{"it":"Venderei solo mattoncini rossi.","en":"I'd only sell red bricks."}],"real":{"it":"LEGO ha tagliato i pezzi diversi della metà.","en":"LEGO cut the number of different pieces by half.","sourceId":"seriousplay"}},{"q":"I parchi LEGOLAND costano tantissimo. Che cosa faresti?","en":"The LEGOLAND parks cost a fortune. What would you do?","options":[{"it":"Aprirei altri dieci parchi.","en":"I'd open ten more parks."},{"it":"Chiuderei tutti i parchi.","en":"I'd close all the parks."},{"it":"Venderei i parchi a un'altra azienda.","en":"I'd sell the parks to another company.","real":true}],"real":{"it":"LEGO ha venduto i parchi a Merlin Entertainments. I parchi sono ancora aperti, ma non sono più di LEGO.","en":"LEGO sold the parks to Merlin Entertainments. They're still open, but LEGO no longer owns them.","sourceId":"wiki-history"}},{"q":"Tanti fan adulti hanno idee bellissime per nuovi set. Che cosa faresti?","en":"Lots of adult fans have great ideas for new sets. What would you do?","options":[{"it":"Li ignorerei: i set sono per bambini.","en":"I'd ignore them: sets are for children."},{"it":"Li ascolterei, e pagherei le idee migliori.","en":"I'd listen to them, and pay for the best ideas.","real":true}],"real":{"it":"LEGO ha ascoltato i fan. Oggi, se l'idea di un fan diventa un set, il fan prende l'1% delle vendite.","en":"LEGO listened to the fans. Today, if a fan's idea becomes a set, the fan gets 1% of the sales.","sourceId":"wiki-ideas"}},{"q":"E il futuro: vestiti, gioielli, videogiochi… o il mattoncino?","en":"And the future: clothes, jewellery, video games… or the brick?","options":[{"it":"Farei anche profumi e orologi!","en":"I'd make perfume and watches too!"},{"it":"Tornerei al mattoncino.","en":"I'd go back to the brick.","real":true}],"real":{"it":"LEGO è tornata al mattoncino. Nel 2015 il guadagno era di 660 milioni di sterline.","en":"LEGO went back to the brick. In 2015 its profit was £660 million.","sourceId":"seriousplay"}}]},{"type":"voice","id":"lx-crisi-a2-v","kicker":{"it":"Il nuovo capo","en":"The new boss"},"who":"Jørgen Vig Knudstorp","role":{"it":"capo di LEGO dal 2004","en":"head of LEGO from 2004"},"it":"Ha detto che LEGO era su una piattaforma in fiamme: perdeva soldi e rischiava di non riuscire a pagare i debiti.","en":"He said that LEGO was on a burning platform: it was losing money and risked being unable to pay its debts."},{"type":"useful","id":"l4-useful-consiglia","lead":{"it":"Decisioni difficili anche al ristorante? Chiedi un consiglio:","en":"Hard decisions at the restaurant too? Ask for advice:"},"it":"Che cosa mi consiglia?","en":"What do you recommend?","when":"To a waiter or a shop assistant. The answer often starts with «Le consiglio…».","note":"With a friend: «Che cosa mi consigli?»"},{"type":"p","sentences":[{"id":"lx-crisi-a2-c-1","it":"Alla fine ha fatto una scelta semplice, ma non facile: tornare a ciò che LEGO sapeva fare meglio.","en":"In the end he made a choice that was simple, but not easy: to go back to what LEGO did best."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la rinascita",
     "title":"Ritorno al mattoncino",
     "titleEn":"Back to the brick",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Knudstorp ha detto: torniamo al mattoncino.","en":"Knudstorp said: let's go back to the brick."},{"id":"c2","it":"LEGO ha tagliato i pezzi diversi della metà e ha venduto i parchi.","en":"LEGO cut the different pieces by half and sold the parks."},{"id":"c3","it":"E ha cominciato ad ascoltare i fan: {gli} ha chiesto idee per nuovi set.","en":"And it started listening to the fans: it asked them for ideas for new sets."}]},{"type":"voice","id":"lx-crisi-a2-v2","kicker":{"it":"Secondo uno studioso","en":"According to a researcher"},"who":"David Robertson","role":{"it":"autore di un libro sulla storia di LEGO","en":"author of a book about LEGO's history"},"it":"Dice che Knudstorp non voleva rompere le regole: voleva tornare alle regole di base.","en":"He says that Knudstorp did not want to break the rules: he wanted to go back to the basic rules."},{"type":"image","imageId":"lego-hq"},{"type":"p","sentences":[{"id":"c4","it":"Dieci anni dopo, nel 2015, LEGO guadagnava 660 milioni di sterline.","en":"Ten years later, in 2015, LEGO was earning 660 million pounds."},{"id":"c5","it":"Senza quelle decisioni, oggi {potremmo} non avere più i mattoncini!","en":"Without those decisions, today we might not have the bricks any more!"}]},{"type":"p","sentences":[{"id":"lx-crisi-a2-d-1","it":"Nel 2013 LEGO è diventata l'azienda di giocattoli con i guadagni più alti del mondo, davanti a Mattel, la marca di Barbie.","en":"In 2013 LEGO became the toy company with the highest profits in the world, ahead of Mattel, the maker of Barbie."}]},{"type":"readmore","id":"lx-crisi-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un bambino tedesco di sette anni","en":"A seven-year-old German boy"},"sentences":[{"id":"lx-crisi-more-1","it":"Un dirigente del marketing, Mads Nipper, ha detto che LEGO doveva pensare soprattutto a un bambino: un tedesco di sette anni.","en":"A marketing manager, Mads Nipper, said that LEGO had to think above all of one child: a seven-year-old German boy."},{"id":"lx-crisi-more-2","it":"Per lui era quello l'obiettivo di tutta l'azienda.","en":"For him that was the goal of the whole company."},{"id":"lx-crisi-more-3","it":"Prima LEGO voleva piacere a tutti e faceva di tutto: vestiti, gioielli, videogiochi.","en":"Before, LEGO wanted to please everyone and made everything: clothes, jewellery, video games."},{"id":"lx-crisi-more-4","it":"Dopo la crisi ha scelto: meno cose, ma pensate bene.","en":"After the crisis it chose: fewer things, but well thought out."}]},{"type":"exercise","ex":{"id":"l4-recall-vendite","kind":"vocab","mode":"recall","en":"sales","answer":"le vendite","alt":["vendite"],"tags":["vocab:vendita"],"hint":"Nel 2003 le ___ sono scese del 30%.","explain":"«Le vendite», from vendere (to sell). Comprare = to buy."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "giugno":{
     "lemma":"giugno",
     "en":"June",
     "pos":"noun",
     "infl":"masculine"
    },
    "apre":{
     "lemma":"aprire",
     "en":"opens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "legoland":{
     "lemma":"LEGOLAND",
     "en":"LEGOLAND",
     "pos":"proper noun",
     "role":"the LEGO theme park"
    },
    "parco":{
     "lemma":"parco",
     "en":"park",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pieno":{
     "lemma":"pieno",
     "en":"full",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "costruzioni":{
     "lemma":"costruzione",
     "en":"models, buildings",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "fatte":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«fatte di mattoncini» = made of bricks"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fatti":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«fatti di mattoncini» = made of bricks"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "andava":{
     "lemma":"andare",
     "en":"was going",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«tutto andava bene» = everything was going well"
    },
    "novanta":{
     "lemma":"novanta",
     "en":"ninety",
     "pos":"number",
     "role":"«gli anni Novanta» = the 1990s"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number",
     "role":"«gli anni Duemila» = the 2000s"
    },
    "voluto":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha voluto fare» = it wanted to do"
    },
    "vestiti":{
     "lemma":"vestito",
     "en":"clothes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "gioielli":{
     "lemma":"gioiello",
     "en":"jewellery",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "videogiochi":{
     "lemma":"videogioco",
     "en":"video games",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "altri":{
     "lemma":"altro",
     "en":"other, more",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "parchi":{
     "lemma":"parco",
     "en":"parks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb",
     "infl":"«sempre più» = more and more"
    },
    "speciali":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"plural"
    },
    "colori":{
     "lemma":"colore",
     "en":"colours",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "cinquanta":{
     "lemma":"cinquanta",
     "en":"fifty",
     "pos":"number"
    },
    "successo":{
     "lemma":"succedere",
     "en":"happened",
     "pos":"verb",
     "infl":"past participle",
     "role":"«che cosa è successo?» = what happened?"
    },
    "vendite":{
     "lemma":"vendita",
     "en":"sales",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "cresciute":{
     "lemma":"crescere",
     "en":"grown",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "scese":{
     "lemma":"scendere",
     "en":"gone down",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono scese» = they fell"
    },
    "rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "uguali":{
     "lemma":"uguale",
     "en":"the same",
     "pos":"adjective",
     "infl":"plural"
    },
    "perso":{
     "lemma":"perdere",
     "en":"lost",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha perso» = it lost"
    },
    "sterline":{
     "lemma":"sterlina",
     "en":"pounds (money)",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nipote":{
     "lemma":"nipote",
     "en":"grandson; nephew",
     "pos":"noun",
     "infl":"masculine or feminine"
    },
    "kjeld":{
     "lemma":"Kjeld",
     "en":"Kjeld",
     "pos":"proper noun",
     "role":"Kjeld Kirk Kristiansen, Ole Kirk's grandson"
    },
    "kristiansen":{
     "lemma":"Kristiansen",
     "en":"Kristiansen",
     "pos":"proper noun"
    },
    "lasciato":{
     "lemma":"lasciare",
     "en":"left",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha lasciato il posto» = he stepped down"
    },
    "posto":{
     "lemma":"posto",
     "en":"place, post",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«al suo posto» = in his place"
    },
    "ceo":{
     "lemma":"CEO",
     "en":"CEO",
     "pos":"noun",
     "infl":"English abbreviation",
     "role":"the head of a company: l'amministratore delegato"
    },
    "nuovo":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "capo":{
     "lemma":"capo",
     "en":"boss",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "jørgen":{
     "lemma":"Jørgen",
     "en":"Jørgen",
     "pos":"proper noun"
    },
    "vig":{
     "lemma":"Vig",
     "en":"Vig",
     "pos":"proper noun"
    },
    "knudstorp":{
     "lemma":"Knudstorp",
     "en":"Knudstorp",
     "pos":"proper noun",
     "role":"Jørgen Vig Knudstorp, CEO of LEGO from 2004"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«aveva 36 anni» = he was 36"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "fuori":{
     "lemma":"fuori",
     "en":"outside",
     "pos":"adverb",
     "infl":"«fuori dalla famiglia» = from outside the family"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "faresti":{
     "lemma":"fare",
     "en":"would you do",
     "pos":"verb",
     "infl":"condizionale, 2nd person singular"
    },
    "consiglia":{
     "lemma":"consigliare",
     "en":"recommend",
     "pos":"verb",
     "infl":"presente, Lei form",
     "role":"«che cosa mi consiglia?» = what do you recommend?"
    },
    "detto":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"past participle"
    },
    "torniamo":{
     "lemma":"tornare",
     "en":"let's go back",
     "pos":"verb",
     "infl":"imperativo, noi"
    },
    "tagliato":{
     "lemma":"tagliare",
     "en":"cut",
     "pos":"verb",
     "infl":"past participle"
    },
    "metà":{
     "lemma":"metà",
     "en":"half",
     "pos":"noun",
     "infl":"feminine",
     "role":"«della metà» = by half"
    },
    "venduto":{
     "lemma":"vendere",
     "en":"sold",
     "pos":"verb",
     "infl":"past participle"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha cominciato ad ascoltare» = it started listening"
    },
    "ascoltare":{
     "lemma":"ascoltare",
     "en":"listen to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "gli@c3":{
     "lemma":"gli",
     "en":"to them",
     "pos":"pronoun",
     "infl":"indirect object, plural",
     "role":"«gli ha chiesto» = it asked them"
    },
    "chiesto":{
     "lemma":"chiedere",
     "en":"asked",
     "pos":"verb",
     "infl":"past participle"
    },
    "idee":{
     "lemma":"idea",
     "en":"ideas",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nuovi":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"later, after",
     "pos":"adverb",
     "infl":"«dieci anni dopo» = ten years later"
    },
    "guadagnava":{
     "lemma":"guadagnare",
     "en":"was earning",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "senza":{
     "lemma":"senza",
     "en":"without",
     "pos":"preposition"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "decisioni":{
     "lemma":"decisione",
     "en":"decisions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "potremmo":{
     "lemma":"potere",
     "en":"we could, we might",
     "pos":"verb",
     "infl":"condizionale, 1st person plural"
    },
    "avere":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"infinitive"
    },
    "più@c5":{
     "lemma":"più",
     "en":"any more",
     "pos":"adverb",
     "infl":"«non… più» = not any more"
    }
   },
   "phrases":[
    {
     "it":"per anni",
     "en":"for years"
    },
    {
     "it":"tutto andava bene",
     "en":"everything was going well"
    },
    {
     "it":"sempre più",
     "en":"more and more"
    },
    {
     "it":"più di cinquanta",
     "en":"more than fifty"
    },
    {
     "it":"che cosa è successo",
     "en":"what happened"
    },
    {
     "it":"del 30%",
     "en":"by 30%"
    },
    {
     "it":"al suo posto",
     "en":"in his place"
    },
    {
     "it":"fuori dalla famiglia",
     "en":"from outside the family"
    },
    {
     "it":"della metà",
     "en":"by half"
    },
    {
     "it":"dieci anni dopo",
     "en":"ten years later"
    },
    {
     "it":"non avere più",
     "en":"not have any more"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g23",
    "title":"Che cosa faresti? Il condizionale",
    "titleEn":"What would you do? The conditional",
    "slides":[
     {"tab":"Le forme","title":"Would: -rei, -resti, -rebbe…","sub":"Same stem as the future, then -rei, -resti, -rebbe, -remmo, -reste, -rebbero. -are verbs change a to e: tagliare → taglierei.","columns":[{"head":"vendere","rows":[{"left":"io","it":"vende{rei}"},{"left":"tu","it":"vende{resti}"},{"left":"lui/lei","it":"vende{rebbe}"},{"left":"noi","it":"vende{remmo}"},{"left":"voi","it":"vende{reste}"},{"left":"loro","it":"vende{rebbero}"}]},{"head":"irregolari","accent":true,"rows":[{"it":"fare → {farei}"},{"it":"potere → {potrei}"},{"it":"volere → {vorrei}"},{"it":"essere → {sarei}"}]}]},
     {"tab":"Quando","title":"Choices, wishes and polite requests","sub":"What you would do, what you'd like, and the polite way to ask.","examples":[{"it":"{Che cosa faresti} al suo posto?","en":"What would you do in his place?"},{"it":"{Taglierei} i pezzi: meno pezzi, più semplici.","en":"I'd cut the pieces: fewer, simpler ones."},{"it":"Senza quelle decisioni, oggi {potremmo} non avere più i mattoncini!","en":"Without those decisions, today we might not have the bricks any more!"},{"it":"{Vorrei} un caffè, per favore.","en":"I'd like a coffee, please.","note":"at the bar"}],"fox":"Vorrei is the magic word in shops and bars: much politer than voglio."}
    ],
    "more":["Advice: dovresti (you should): «Dovresti provare la pizza».","Wishes: mi piacerebbe (I'd love to): «Mi piacerebbe visitare Billund»."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g15","title":"Tutto andava bene, poi ha perso: imperfetto o passato prossimo?","titleEn":"All was going well, then it lost: imperfect or perfect?","slides":[{"tab":"Scena e fatto","title":"Scene and event","sub":"Imperfetto = the background: how things were, ages, descriptions. Passato prossimo = what happened.","cards":[{"it":"Per anni tutto andava bene.","en":"For years everything was going well.","label":"imperfetto: la scena","visual":"repeat"},{"it":"Nel 2004 LEGO ha perso 174 milioni.","en":"In 2004 LEGO lost 174 million.","label":"passato prossimo: il fatto","visual":"once"}],"examples":[{"it":"Knudstorp {aveva} solo 36 anni.","en":"Knudstorp was only 36.","note":"age → imperfetto"}],"fox":"Ages and descriptions in the past are always imperfetto: aveva 36 anni, era giovane."}],"more":["Mentre + imperfetto, quando + passato prossimo: mentre LEGO cresceva, è arrivata la crisi."]},
     "exercises":[{"id":"l4-pk15-aveva","kind":"vocab","mode":"gap","sentence":"Knudstorp ___ solo 36 anni. (avere)","en":"Knudstorp was only 36.","answer":"aveva","tags":["grammar:g15"],"hint":"Age in the past.","explain":"Aveva."},{"id":"l4-pk15-perso","kind":"vocab","mode":"gap","sentence":"Nel 2004 LEGO ha ___ 174 milioni di sterline. (perdere)","en":"In 2004 LEGO lost £174 million.","answer":"perso","tags":["grammar:g15"],"hint":"A single event: passato prossimo. Irregular participle.","explain":"Ha perso."},{"id":"l4-pk15-sounds","kind":"sounds","a":"Per anni tutto è andato bene.","b":"Per anni tutto andava bene.","correct":1,"en":"For years everything was going well.","tags":["grammar:g15"],"hint":"A long background situation.","why":"A situation over years: imperfetto.","explain":"Andava."}]
    },
    {
     "grammar":{"stepId":"g17","title":"Gli ha chiesto idee: i pronomi indiretti","titleEn":"It asked them for ideas: indirect object pronouns","slides":[{"tab":"Mi, ti, gli, le","title":"To me, to you, to him, to them","sub":"They replace a + person and go before the verb: mi, ti, gli (to him, to them), le (to her), Le (to you, formal), ci, vi.","examples":[{"it":"LEGO ha ascoltato i fan: {gli} ha chiesto idee.","en":"LEGO listened to the fans: it asked them for ideas.","note":"gli = ai fan"},{"it":"Che cosa {mi} consiglia?","en":"What do you recommend (to me)?"},{"it":"{Le} consiglio la pizza.","en":"I recommend the pizza (to you).","note":"Le = formal you"}],"fox":"Chiedere, dare, dire, consigliare, telefonare: verbs with a + person often take these pronouns."}],"more":["Gli is used for «to them» in everyday Italian: gli ho scritto = I wrote to him / to them."]},
     "exercises":[{"id":"l4-pk17-mi","kind":"vocab","mode":"gap","sentence":"Che cosa ___ consiglia? (to me)","en":"What do you recommend?","answer":"mi","tags":["grammar:g17"],"hint":"To me.","explain":"Mi consiglia."},{"id":"l4-pk17-gli","kind":"vocab","mode":"gap","sentence":"Ho visto Marco e ___ ho dato il libro. (to him)","en":"I saw Marco and gave him the book.","answer":"gli","tags":["grammar:g17"],"hint":"To him.","explain":"Gli ho dato."},{"id":"l4-pk17-le","kind":"build","en":"I recommend the pasta to you (formal).","tiles":["Le","consiglio","la","pasta"],"extra":["La","gli"],"tags":["grammar:g17"],"hint":"Formal «to you».","explain":"Le consiglio la pasta."}]
    }
   ],
   "practice1":[
    {
     "id":"l4-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g23"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l4-gap-venderei",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Io ___ i parchi. (vendere)",
     "en":"I'd sell the parks.",
     "answer":"venderei",
     "tags":["grammar:g23"],
     "hint":"Vende- + -rei.",
     "explain":"Venderei."
    },
    {
     "id":"l4-gap-faresti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che cosa ___ al suo posto? (fare, tu)",
     "en":"What would you do in his place?",
     "answer":"faresti",
     "tags":["grammar:g23"],
     "hint":"Fa- + -resti.",
     "explain":"Faresti."
    },
    {
     "id":"l4-build-vorrei",
     "kind":"build",
     "en":"I'd like a coffee, please.",
     "tiles":["Vorrei","un","caffè,","per","favore"],
     "extra":["Voglio","volerei"],
     "tags":["grammar:g23","phrase:bar"],
     "hint":"The polite «I'd like».",
     "explain":"«Vorrei un caffè, per favore»."
    },
    {
     "id":"l4-sounds-taglierei",
     "kind":"sounds",
     "a":"Taglierei i pezzi.",
     "b":"Taglarei i pezzi.",
     "correct":0,
     "en":"I'd cut the pieces.",
     "tags":["grammar:g23"],
     "hint":"-are verbs: a → ?",
     "why":"In the conditional -are verbs change a to e: tagliare → taglierei.",
     "explain":"Taglierei."
    },
    {
     "id":"l4-gap-consiglia",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Al ristorante: «Che cosa mi ___?»",
     "en":"At the restaurant: «What do you recommend?»",
     "answer":"consiglia",
     "tags":["vocab:consigliare","phrase:restaurant"],
     "hint":"The useful phrase from Storia 2.",
     "explain":"«Che cosa mi consiglia?»"
    },
    {
     "id":"l4-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Apre il primo LEGOLAND.","LEGO fa vestiti, gioielli e videogiochi.","Le vendite scendono del 30%.","Knudstorp diventa CEO.","LEGO guadagna 660 milioni di sterline."],
     "tags":["story:part1","story:part2","story:part3"],
     "hint":"1968, the 1990s–2000s, 2003, 2004, 2015.",
     "explain":"1968 the park, then the many products, 2003 the fall, 2004 Knudstorp, 2015 the profits."
    }
   ],
   "practice2":[
    {
     "id":"l4-listen-potremmo",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c5",
     "gapped":"Senza quelle decisioni, oggi ___ non avere più i mattoncini!",
     "answer":"potremmo",
     "tags":["grammar:g23","story:part3"],
     "hint":"We could / might.",
     "explain":"Potremmo."
    },
    {
     "id":"l4-recall-capo",
     "kind":"vocab",
     "mode":"recall",
     "en":"the boss",
     "answer":"il capo",
     "alt":["capo"],
     "tags":["vocab:capo"],
     "hint":"Il nuovo ___ era Knudstorp.",
     "explain":"Il capo. At work: il mio capo = my boss."
    },
    {
     "id":"l4-gap-vorrei",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ due biglietti per LEGOLAND, per favore. (volere, io)",
     "en":"I'd like two tickets for LEGOLAND, please.",
     "answer":"Vorrei",
     "alt":["vorrei"],
     "tags":["grammar:g23","phrase:tickets"],
     "hint":"The polite «I'd like».",
     "explain":"Vorrei due biglietti."
    },
    {
     "id":"l4-recall-vestiti",
     "kind":"vocab",
     "mode":"recall",
     "en":"clothes",
     "answer":"i vestiti",
     "alt":["vestiti"],
     "tags":["vocab:vestito"],
     "hint":"LEGO ha voluto fare tutto: ___, gioielli, videogiochi.",
     "explain":"I vestiti. Un vestito = also a dress."
    }
   ],
   "makeItYours":{
    "prompt":"Sei il capo: che cosa cambieresti?",
    "en":"You're the boss: what would you change?",
    "hints":["Pick a company, a shop, a school or a café you know. You're the new boss: what would you change, keep, sell or open? Use the conditional: cambierei, venderei, aprirei, ascolterei.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"cambierei","en":"I'd change"},
     {"group":"Verbi","it":"aprirei","en":"I'd open"},
     {"group":"Verbi","it":"chiuderei","en":"I'd close"},
     {"group":"Verbi","it":"venderei","en":"I'd sell"},
     {"group":"Verbi","it":"ascolterei","en":"I'd listen to"},
     {"group":"Verbi","it":"terrei","en":"I'd keep"},
     {"group":"Chi","it":"i clienti","en":"the customers"},
     {"group":"Chi","it":"i dipendenti","en":"the employees"},
     {"group":"Chi","it":"i fan","en":"the fans"},
     {"group":"Che cosa","it":"i prezzi","en":"the prices"},
     {"group":"Che cosa","it":"il menù","en":"the menu"},
     {"group":"Che cosa","it":"gli orari","en":"the opening hours"}
    ],
    "frames":[
     {"it":"Se fossi il capo di ___, …","en":"If I were the boss of …","options":[["questo bar","questa scuola","LEGO","un negozio di giocattoli"]]},
     {"it":"Prima di tutto ascolterei ___.","en":"First of all I'd listen to …","options":[["i clienti","i dipendenti","i fan","i bambini"]]},
     {"it":"Cambierei ___.","en":"I'd change …","options":[["i prezzi","il menù","gli orari","il nome"]]},
     {"it":"Aprirei ___.","en":"I'd open …","options":[["un nuovo negozio","un parco","un sito internet"]]},
     {"it":"Non venderei mai ___.","en":"I'd never sell …","options":[["la mia idea migliore","il mattoncino","il negozio"]]}
    ],
    "starter":"Se fossi il capo di…",
    "minWords":20,
    "lessonWords":["farei","venderei","cambierei","aprirei","ascolterei","vorrei","potrei","capo","clienti","vendite"],
    "example":"Se fossi il capo del bar sotto casa mia, prima di tutto ascolterei i clienti. Cambierei il menù: venderei meno dolci e più panini. Aprirei anche la domenica mattina. Non cambierei il caffè, perché è buonissimo!",
    "speaking":{
     "prompt":"Racconta a voce: che cosa faresti al posto del capo?",
     "en":"Say it out loud: what would you do in the boss's place?"
    },
    "blocks":[
     {"type":"words","id":"lego/crisi@A2-words"}
    ]
   },
   "funFact":{
    "title":"La casa sull'albero dei fan",
    "titleEn":"The fans' treehouse",
    "fact":"Nel 2008 LEGO ha aperto un sito dove i fan possono proporre i loro progetti. Se un progetto ha 10.000 sostenitori, LEGO lo esamina. Il primo set nato così, nel 2011, era un sottomarino giapponese: lo Shinkai 6500. Oggi ci sono anche una casa sull'albero e tanti altri set disegnati dai fan.",
    "factEn":"In 2008 LEGO opened a website where fans can put forward their own designs. If a design gets 10,000 supporters, LEGO reviews it. The first set born this way, in 2011, was a Japanese submarine: the Shinkai 6500. Today there's also a treehouse and many other fan-designed sets.",
    "imageId":"ideas-treehouse",
    "sourceIds":["wiki-ideas"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1968 – 2015"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"lego/crisi@A1",
   "lessonKey":"lego/crisi",
   "level":"A1",
   "minutes":15,
   "title":"Quando LEGO rischiò di fallire",
   "titleEn":"When LEGO Almost Went Bankrupt",
   "labels":{
    "hook":"In ufficio",
    "practice1":"Domande e «non»",
    "practice2":"Ripasso: la crisi"
   },
   "hook":{
    "question":"Nel 2004 LEGO ha un grande problema. Perché?",
    "en":"In 2004 LEGO has a big problem. Why?",
    "imageId":"lego-hq",
    "prediction":{
     "options":[{"it":"I bambini non giocavano più","en":"Children didn't play any more"},{"it":"Faceva troppe cose diverse","en":"It was doing too many different things"},{"it":"Un incendio","en":"A fire"}],
     "answer":"It was doing too many things: clothes, jewellery, video games, parks, and thousands of special pieces."
    },
    "warmup":[
     {"it":"il capo","en":"boss"},
     {"it":"le vendite","en":"sales"},
     {"it":"perdere","en":"to lose"},
     {"it":"vendere","en":"to sell"},
     {"it":"farei","en":"I would do"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Look for the questions: «È un problema?», «Che cosa fa?»"
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Questions: raise your voice. Negation: non before the verb."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: you're the boss. What do you do? What don't you do?"
    },
    "end":{
     "expression":"wink",
     "text":"The first set designed by a fan was… a submarine!"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · troppe idee",
     "title":"Un impero che cresce",
     "titleEn":"An empire that grows",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"Il 7 giugno 1968 apre a Billund il primo parco LEGOLAND, pieno di modellini di mattoncini.","en":"On 7 June 1968 the first LEGOLAND park opens in Billund, full of models made of bricks."},{"id":"a1","it":"LEGO è famosa. Tutto va bene.","en":"LEGO is famous. Everything is going well."}]},{"type":"image","imageId":"legoland-1977"},{"type":"p","sentences":[{"id":"e2","it":"Poi, negli anni Novanta e Duemila, LEGO vuole fare tutto.","en":"Then, in the 1990s and 2000s, LEGO wants to do everything."},{"id":"a2","it":"LEGO fa vestiti, gioielli e videogiochi.","en":"LEGO makes clothes, jewellery and video games."},{"id":"a3","it":"Ci sono tanti pezzi e più di cinquanta colori.","en":"There are lots of pieces and more than fifty colours."},{"id":"a4","it":"{È un problema?}","en":"Is it a problem?"}]},{"type":"p","sentences":[{"id":"lx-crisi-a1-a-1","it":"Ora i bambini giocano con i videogiochi.","en":"Now children play with video games."},{"id":"lx-crisi-a1-a-2","it":"Nel 2003 LEGO perde più di mezzo milione di euro al giorno.","en":"In 2003 LEGO loses more than half a million euros a day."}]},{"type":"reveal","id":"l4-reveal-2003","q":"Che cosa succede nel 2003?","en":"What happens in 2003?","options":[{"it":"LEGO vende di più.","en":"LEGO sells more."},{"it":"LEGO vende di meno.","en":"LEGO sells less.","correct":true}],"reveal":{"it":"LEGO vende di meno: meno 30%!","en":"Sales fall by 30%, and LEGO has $800 million of debt.","sourceId":"seriousplay"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la crisi",
     "title":"Il 2004: quasi fallita",
     "titleEn":"2004: almost bust",
     "blocks":[{"type":"p","sentences":[{"id":"e3","it":"Nel 2004 LEGO perde 174 milioni di sterline. Kjeld, il nipote di Ole Kirk, lascia il posto di capo.","en":"In 2004 LEGO loses 174 million pounds. Ole Kirk's grandson, Kjeld, steps down as boss."},{"id":"b1","it":"Il nuovo capo è Jørgen Vig Knudstorp.","en":"The new boss is Jørgen Vig Knudstorp."},{"id":"b2","it":"Ha trentasei anni.","en":"He's thirty-six."},{"id":"b3","it":"{Non è} della famiglia.","en":"He isn't from the family."},{"id":"b4","it":"{Che cosa fa?} E tu, che cosa fai?","en":"What does he do? And you, what do you do?"}]},{"type":"image","imageId":"lego-house","float":"right","size":"small"},{"type":"decide","id":"l4-ceo","title":{"it":"Sei il CEO","en":"You're the CEO"},"prompt":"È il 2004. Sei il capo!","en":"It's 2004. LEGO is losing millions, and you're the boss. Choose, then see what really happened.","rounds":[{"q":"Ci sono troppi pezzi. Che cosa fai?","en":"There are too many different pieces. What would you do?","options":[{"it":"Faccio più pezzi.","en":"I'd make even more new pieces."},{"it":"Faccio meno pezzi.","en":"I'd cut the pieces: fewer, simpler ones.","real":true},{"it":"Faccio solo mattoncini rossi.","en":"I'd only sell red bricks."}],"real":{"it":"LEGO ha tagliato i pezzi diversi della metà.","en":"LEGO cut the number of different pieces by half.","sourceId":"seriousplay"}},{"q":"I parchi costano tanto. Che cosa fai?","en":"The LEGOLAND parks cost a fortune. What would you do?","options":[{"it":"Apro dieci parchi.","en":"I'd open ten more parks."},{"it":"Chiudo i parchi.","en":"I'd close all the parks."},{"it":"Vendo i parchi.","en":"I'd sell the parks to another company.","real":true}],"real":{"it":"LEGO ha venduto i parchi a Merlin Entertainments. I parchi sono ancora aperti, ma non sono più di LEGO.","en":"LEGO sold the parks to Merlin Entertainments. They're still open, but LEGO no longer owns them.","sourceId":"wiki-history"}},{"q":"I fan hanno tante idee. Che cosa fai?","en":"Lots of adult fans have great ideas for new sets. What would you do?","options":[{"it":"Non ascolto i fan.","en":"I'd ignore them: sets are for children."},{"it":"Ascolto i fan.","en":"I'd listen to them, and pay for the best ideas.","real":true}],"real":{"it":"LEGO ha ascoltato i fan. Oggi, se l'idea di un fan diventa un set, il fan prende l'1% delle vendite.","en":"LEGO listened to the fans. Today, if a fan's idea becomes a set, the fan gets 1% of the sales.","sourceId":"wiki-ideas"}},{"q":"Vestiti o mattoncini?","en":"And the future: clothes, jewellery, video games… or the brick?","options":[{"it":"Faccio anche profumi!","en":"I'd make perfume and watches too!"},{"it":"Torno ai mattoncini.","en":"I'd go back to the brick.","real":true}],"real":{"it":"LEGO è tornata al mattoncino. Nel 2015 il guadagno era di 660 milioni di sterline.","en":"LEGO went back to the brick. In 2015 its profit was £660 million.","sourceId":"seriousplay"}}]},{"type":"voice","id":"lx-crisi-a1-v","kicker":{"it":"Il nuovo capo","en":"The new boss"},"who":"Jørgen Vig Knudstorp","role":{"it":"capo di LEGO dal 2004","en":"head of LEGO from 2004"},"it":"Ha detto che LEGO era in grave pericolo: perdeva soldi e aveva troppi debiti.","en":"He said that LEGO was in great danger: it was losing money and had too much debt."},{"type":"useful","id":"l4-useful-consiglia","lead":{"it":"Al ristorante:","en":"At the restaurant:"},"it":"Che cosa mi consiglia?","en":"What do you recommend?","when":"To a waiter or a shop assistant."},{"type":"p","sentences":[{"id":"lx-crisi-a1-c-1","it":"Ha scelto di tornare a ciò che LEGO sa fare meglio.","en":"He chose to go back to what LEGO does best."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la rinascita",
     "title":"Ritorno al mattoncino",
     "titleEn":"Back to the brick",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Knudstorp dice: torniamo al mattoncino!","en":"Knudstorp says: let's go back to the brick!"},{"id":"c2","it":"LEGO dimezza il numero dei pezzi diversi e vende i parchi.","en":"LEGO cuts the number of different pieces by half and sells the parks."},{"id":"c3","it":"LEGO ascolta i fan.","en":"LEGO listens to the fans."}]},{"type":"voice","id":"lx-crisi-a1-v2","kicker":{"it":"Secondo uno studioso","en":"According to a researcher"},"who":"David Robertson","role":{"it":"autore di un libro su LEGO","en":"author of a book about LEGO"},"it":"Dice che Knudstorp voleva tornare alle regole di base.","en":"He says that Knudstorp wanted to go back to the basic rules."},{"type":"image","imageId":"lego-hq"},{"type":"p","sentences":[{"id":"c4","it":"Dieci anni dopo, nel 2015, LEGO guadagna 660 milioni di sterline.","en":"Ten years later, in 2015, LEGO earns 660 million pounds."},{"id":"c5","it":"LEGO non è più in crisi!","en":"LEGO isn't in crisis any more!"}]},{"type":"p","sentences":[{"id":"lx-crisi-a1-d-1","it":"Nel 2013 LEGO è l'azienda di giocattoli con i guadagni più alti del mondo.","en":"In 2013 LEGO is the toy company with the highest profits in the world."}]},{"type":"readmore","id":"lx-crisi-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un bambino tedesco di sette anni","en":"A seven-year-old German boy"},"sentences":[{"id":"lx-crisi-more-1","it":"Un dirigente di LEGO dice: pensiamo a un bambino tedesco di sette anni.","en":"A LEGO manager says: let's think of a seven-year-old German boy."},{"id":"lx-crisi-more-2","it":"Prima LEGO vuole piacere a tutti.","en":"Before, LEGO wants to please everyone."},{"id":"lx-crisi-more-3","it":"Dopo la crisi sceglie: meno cose, ma pensate bene.","en":"After the crisis it chooses: fewer things, but well thought out."}]},{"type":"exercise","ex":{"id":"l4a-recall-capo","kind":"vocab","mode":"recall","en":"the boss","answer":"il capo","alt":["capo"],"tags":["vocab:capo"],"hint":"Il nuovo ___ è Knudstorp.","explain":"Il capo."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "giugno":{
     "lemma":"giugno",
     "en":"June",
     "pos":"noun",
     "infl":"masculine"
    },
    "apre":{
     "lemma":"aprire",
     "en":"opens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "legoland":{
     "lemma":"LEGOLAND",
     "en":"LEGOLAND",
     "pos":"proper noun",
     "role":"the LEGO theme park"
    },
    "parco":{
     "lemma":"parco",
     "en":"park",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pieno":{
     "lemma":"pieno",
     "en":"full",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "costruzioni":{
     "lemma":"costruzione",
     "en":"models, buildings",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "fatte":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«fatte di mattoncini» = made of bricks"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fatti":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«fatti di mattoncini» = made of bricks"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "andava":{
     "lemma":"andare",
     "en":"was going",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«tutto andava bene» = everything was going well"
    },
    "novanta":{
     "lemma":"novanta",
     "en":"ninety",
     "pos":"number",
     "role":"«gli anni Novanta» = the 1990s"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number",
     "role":"«gli anni Duemila» = the 2000s"
    },
    "voluto":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha voluto fare» = it wanted to do"
    },
    "vestiti":{
     "lemma":"vestito",
     "en":"clothes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "gioielli":{
     "lemma":"gioiello",
     "en":"jewellery",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "videogiochi":{
     "lemma":"videogioco",
     "en":"video games",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "altri":{
     "lemma":"altro",
     "en":"other, more",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "parchi":{
     "lemma":"parco",
     "en":"parks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb",
     "infl":"«sempre più» = more and more"
    },
    "speciali":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"plural"
    },
    "colori":{
     "lemma":"colore",
     "en":"colours",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "cinquanta":{
     "lemma":"cinquanta",
     "en":"fifty",
     "pos":"number"
    },
    "successo":{
     "lemma":"succedere",
     "en":"happened",
     "pos":"verb",
     "infl":"past participle",
     "role":"«che cosa è successo?» = what happened?"
    },
    "vendite":{
     "lemma":"vendita",
     "en":"sales",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "cresciute":{
     "lemma":"crescere",
     "en":"grown",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "scese":{
     "lemma":"scendere",
     "en":"gone down",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono scese» = they fell"
    },
    "rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "uguali":{
     "lemma":"uguale",
     "en":"the same",
     "pos":"adjective",
     "infl":"plural"
    },
    "perso":{
     "lemma":"perdere",
     "en":"lost",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha perso» = it lost"
    },
    "sterline":{
     "lemma":"sterlina",
     "en":"pounds (money)",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nipote":{
     "lemma":"nipote",
     "en":"grandson; nephew",
     "pos":"noun",
     "infl":"masculine or feminine"
    },
    "kjeld":{
     "lemma":"Kjeld",
     "en":"Kjeld",
     "pos":"proper noun",
     "role":"Kjeld Kirk Kristiansen, Ole Kirk's grandson"
    },
    "kristiansen":{
     "lemma":"Kristiansen",
     "en":"Kristiansen",
     "pos":"proper noun"
    },
    "lasciato":{
     "lemma":"lasciare",
     "en":"left",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha lasciato il posto» = he stepped down"
    },
    "posto":{
     "lemma":"posto",
     "en":"place, post",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«al suo posto» = in his place"
    },
    "ceo":{
     "lemma":"CEO",
     "en":"CEO",
     "pos":"noun",
     "infl":"English abbreviation",
     "role":"the head of a company: l'amministratore delegato"
    },
    "nuovo":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "capo":{
     "lemma":"capo",
     "en":"boss",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "jørgen":{
     "lemma":"Jørgen",
     "en":"Jørgen",
     "pos":"proper noun"
    },
    "vig":{
     "lemma":"Vig",
     "en":"Vig",
     "pos":"proper noun"
    },
    "knudstorp":{
     "lemma":"Knudstorp",
     "en":"Knudstorp",
     "pos":"proper noun",
     "role":"Jørgen Vig Knudstorp, CEO of LEGO from 2004"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«aveva 36 anni» = he was 36"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "fuori":{
     "lemma":"fuori",
     "en":"outside",
     "pos":"adverb",
     "infl":"«fuori dalla famiglia» = from outside the family"
    },
    "famiglia":{
     "lemma":"famiglia",
     "en":"family",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "faresti":{
     "lemma":"fare",
     "en":"would you do",
     "pos":"verb",
     "infl":"condizionale, 2nd person singular"
    },
    "consiglia":{
     "lemma":"consigliare",
     "en":"recommend",
     "pos":"verb",
     "infl":"presente, Lei form",
     "role":"«che cosa mi consiglia?» = what do you recommend?"
    },
    "detto":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"past participle"
    },
    "torniamo":{
     "lemma":"tornare",
     "en":"let's go back",
     "pos":"verb",
     "infl":"imperativo, noi"
    },
    "tagliato":{
     "lemma":"tagliare",
     "en":"cut",
     "pos":"verb",
     "infl":"past participle"
    },
    "metà":{
     "lemma":"metà",
     "en":"half",
     "pos":"noun",
     "infl":"feminine",
     "role":"«della metà» = by half"
    },
    "venduto":{
     "lemma":"vendere",
     "en":"sold",
     "pos":"verb",
     "infl":"past participle"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha cominciato ad ascoltare» = it started listening"
    },
    "ascoltare":{
     "lemma":"ascoltare",
     "en":"listen to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "gli@c3":{
     "lemma":"gli",
     "en":"to them",
     "pos":"pronoun",
     "infl":"indirect object, plural",
     "role":"«gli ha chiesto» = it asked them"
    },
    "chiesto":{
     "lemma":"chiedere",
     "en":"asked",
     "pos":"verb",
     "infl":"past participle"
    },
    "idee":{
     "lemma":"idea",
     "en":"ideas",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nuovi":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"later, after",
     "pos":"adverb",
     "infl":"«dieci anni dopo» = ten years later"
    },
    "guadagnava":{
     "lemma":"guadagnare",
     "en":"was earning",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "senza":{
     "lemma":"senza",
     "en":"without",
     "pos":"preposition"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "decisioni":{
     "lemma":"decisione",
     "en":"decisions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "potremmo":{
     "lemma":"potere",
     "en":"we could, we might",
     "pos":"verb",
     "infl":"condizionale, 1st person plural"
    },
    "avere":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"infinitive"
    },
    "più@c5":{
     "lemma":"più",
     "en":"any more",
     "pos":"adverb",
     "infl":"«non… più» = not any more"
    },
    "famosa":{
     "lemma":"famoso",
     "en":"famous",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "va":{
     "lemma":"andare",
     "en":"goes",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«tutto va bene» = everything's going well"
    },
    "fa":{
     "lemma":"fare",
     "en":"does, makes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "fai":{
     "lemma":"fare",
     "en":"you do",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "succede":{
     "lemma":"succedere",
     "en":"happens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vende":{
     "lemma":"vendere",
     "en":"sells",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "trentasei":{
     "lemma":"trentasei",
     "en":"thirty-six",
     "pos":"number"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the, from the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "dice":{
     "lemma":"dire",
     "en":"says",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ascolta":{
     "lemma":"ascoltare",
     "en":"listens to",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "crisi":{
     "lemma":"crisi",
     "en":"crisis",
     "pos":"noun",
     "infl":"feminine"
    },
    "problema":{
     "lemma":"problema",
     "en":"problem",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"masculine, even though it ends in -a"
    }
   },
   "phrases":[
    {
     "it":"per anni",
     "en":"for years"
    },
    {
     "it":"tutto andava bene",
     "en":"everything was going well"
    },
    {
     "it":"sempre più",
     "en":"more and more"
    },
    {
     "it":"più di cinquanta",
     "en":"more than fifty"
    },
    {
     "it":"che cosa è successo",
     "en":"what happened"
    },
    {
     "it":"del 30%",
     "en":"by 30%"
    },
    {
     "it":"al suo posto",
     "en":"in his place"
    },
    {
     "it":"fuori dalla famiglia",
     "en":"from outside the family"
    },
    {
     "it":"della metà",
     "en":"by half"
    },
    {
     "it":"dieci anni dopo",
     "en":"ten years later"
    },
    {
     "it":"non avere più",
     "en":"not have any more"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g43",
    "title":"Che cosa fa? Non è della famiglia: domande e negazione",
    "titleEn":"What does he do? He isn't from the family: questions and negation",
    "slides":[
     {"tab":"Domande","title":"Asking questions","sub":"A yes/no question is a sentence with a rising voice. Question words: che cosa (what), chi (who), dove (where), quando (when), perché (why), quanto (how much).","examples":[{"it":"{È un problema?}","en":"Is it a problem?","note":"voice goes up"},{"it":"{Che cosa} succede nel 2003?","en":"What happens in 2003?"},{"it":"{Che cosa} mi consiglia?","en":"What do you recommend?"}]},
     {"tab":"Non","title":"Non goes before the verb","sub":"To say no, put non right before the verb. Non… più = not any more.","examples":[{"it":"Knudstorp {non è} della famiglia.","en":"Knudstorp isn't from the family."},{"it":"LEGO {non è più} in crisi!","en":"LEGO isn't in crisis any more!"},{"it":"{Non ascolto} i fan.","en":"I don't listen to the fans."}],"fox":"Perché means both «why?» and «because»."}
    ],
    "more":["Non… mai = never: non mangio mai la carne."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g10","title":"Faccio, vado: verbi irregolari","titleEn":"I make, I go: irregular verbs","slides":[{"tab":"Fare e andare","title":"Two verbs to learn by heart","columns":[{"head":"fare","rows":[{"left":"io","it":"faccio"},{"left":"tu","it":"fai"},{"left":"lui/lei","it":"fa"},{"left":"noi","it":"facciamo"},{"left":"voi","it":"fate"},{"left":"loro","it":"fanno"}]},{"head":"andare","accent":true,"rows":[{"left":"io","it":"vado"},{"left":"tu","it":"vai"},{"left":"lui/lei","it":"va"},{"left":"noi","it":"andiamo"},{"left":"voi","it":"andate"},{"left":"loro","it":"vanno"}]}],"examples":[{"it":"LEGO {fa} vestiti, gioielli e videogiochi.","en":"LEGO makes clothes, jewellery and video games."},{"it":"Tutto {va} bene.","en":"Everything is going well."}]}],"more":["Venire: vengo, vieni, viene… Stare: sto, stai, sta…"]},
     "exercises":[{"id":"l4a-pk10-faccio","kind":"vocab","mode":"gap","sentence":"Io ___ meno pezzi. (fare)","en":"I make fewer pieces.","answer":"faccio","tags":["grammar:g10"],"hint":"Fare, io.","explain":"Faccio."},{"id":"l4a-pk10-va","kind":"vocab","mode":"gap","sentence":"Tutto ___ bene. (andare)","en":"Everything is going well.","answer":"va","tags":["grammar:g10"],"hint":"Andare, lui/lei.","explain":"Va."},{"id":"l4a-pk10-fai","kind":"sounds","a":"Che cosa fai?","b":"Che cosa fi?","correct":0,"en":"What do you do?","tags":["grammar:g10"],"hint":"Fare, tu.","why":"Fare: faccio, fai, fa.","explain":"Fai."}]
    },
    {
     "grammar":{"stepId":"g44","title":"LEGO vuole fare tutto: volere, potere, dovere","titleEn":"LEGO wants to do everything: modal verbs","slides":[{"tab":"+ infinito","title":"Want, can, must + infinitive","sub":"voglio, vuoi, vuole · posso, puoi, può · devo, devi, deve + infinitive.","examples":[{"it":"LEGO {vuole fare} tutto.","en":"LEGO wants to do everything."},{"it":"Il capo {deve decidere}.","en":"The boss has to decide."},{"it":"{Posso avere} il menù, per favore?","en":"Can I have the menu, please?"}]}],"more":["Vorrei = I'd like: the polite form of voglio."]},
     "exercises":[{"id":"l4a-pk44-vuole","kind":"vocab","mode":"gap","sentence":"LEGO ___ fare tutto. (volere)","en":"LEGO wants to do everything.","answer":"vuole","tags":["grammar:g44"],"hint":"Volere, lui/lei.","explain":"Vuole."},{"id":"l4a-pk44-deve","kind":"vocab","mode":"gap","sentence":"Il capo ___ decidere. (dovere)","en":"The boss has to decide.","answer":"deve","tags":["grammar:g44"],"hint":"Dovere, lui/lei.","explain":"Deve."},{"id":"l4a-pk44-posso","kind":"build","en":"Can I have the menu, please?","tiles":["Posso","avere","il","menù,","per","favore?"],"extra":["Può","ho"],"tags":["grammar:g44"],"hint":"Potere, io + infinitive.","explain":"Posso avere il menù?"}]
    }
   ],
   "practice1":[
    {
     "id":"l4a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g43"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l4a-non",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Knudstorp ___ è della famiglia.",
     "en":"Knudstorp isn't from the family.",
     "answer":"non",
     "tags":["grammar:g43"],
     "hint":"No, before the verb.",
     "explain":"Non è."
    },
    {
     "id":"l4a-checosa",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che ___ succede nel 2003?",
     "en":"What happens in 2003?",
     "answer":"cosa",
     "tags":["grammar:g43"],
     "hint":"Che ___ = what.",
     "explain":"Che cosa."
    },
    {
     "id":"l4a-build-non",
     "kind":"build",
     "en":"LEGO isn't in crisis any more.",
     "tiles":["LEGO","non","è","più","in","crisi"],
     "extra":["no","mai"],
     "tags":["grammar:g43"],
     "hint":"Non… più.",
     "explain":"Non è più in crisi."
    },
    {
     "id":"l4a-consiglia",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che cosa mi ___?",
     "en":"What do you recommend?",
     "answer":"consiglia",
     "tags":["vocab:consigliare","phrase:restaurant"],
     "hint":"The useful phrase.",
     "explain":"Che cosa mi consiglia?"
    },
    {
     "id":"l4a-sounds-no",
     "kind":"sounds",
     "a":"Io no ascolto i fan.",
     "b":"Io non ascolto i fan.",
     "correct":1,
     "en":"I don't listen to the fans.",
     "tags":["grammar:g43"],
     "hint":"Before a verb: no or non?",
     "why":"Before a verb use non. «No» is the answer word.",
     "explain":"Non ascolto."
    }
   ],
   "practice2":[
    {
     "id":"l4a-listen-36",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b2",
     "gapped":"Ha ___ anni.",
     "answer":"trentasei",
     "alt":["36"],
     "tags":["grammar:g42","story:part2"],
     "hint":"36.",
     "explain":"Trentasei."
    },
    {
     "id":"l4a-vestiti",
     "kind":"vocab",
     "mode":"recall",
     "en":"clothes",
     "answer":"i vestiti",
     "alt":["vestiti"],
     "tags":["vocab:vestito"],
     "hint":"LEGO fa ___, gioielli e videogiochi.",
     "explain":"I vestiti."
    },
    {
     "id":"l4a-dove",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, ___ è il bagno?",
     "en":"Excuse me, where is the toilet?",
     "answer":"dove",
     "tags":["grammar:g43","phrase:directions"],
     "hint":"Where?",
     "explain":"Dove = where. Often: dov'è?"
    }
   ],
   "makeItYours":{
    "prompt":"Sei il capo! Che cosa fai?",
    "en":"You're the boss! What do you do?",
    "hints":["Write 3–4 short sentences: what you do and what you don't do as the boss of a shop, a café or LEGO.","Start like this:"],
    "vocab":[
     {"group":"Verbi","it":"cambierei","en":"I'd change"},
     {"group":"Verbi","it":"aprirei","en":"I'd open"},
     {"group":"Verbi","it":"chiuderei","en":"I'd close"},
     {"group":"Verbi","it":"venderei","en":"I'd sell"},
     {"group":"Verbi","it":"ascolterei","en":"I'd listen to"},
     {"group":"Verbi","it":"terrei","en":"I'd keep"},
     {"group":"Chi","it":"i clienti","en":"the customers"},
     {"group":"Chi","it":"i dipendenti","en":"the employees"},
     {"group":"Chi","it":"i fan","en":"the fans"},
     {"group":"Che cosa","it":"i prezzi","en":"the prices"},
     {"group":"Che cosa","it":"il menù","en":"the menu"},
     {"group":"Che cosa","it":"gli orari","en":"the opening hours"}
    ],
    "frames":[
     {"it":"Sono il capo di ___.","en":"I'm the boss of …","options":[["un bar","un negozio","LEGO","una scuola"]]},
     {"it":"Faccio ___.","en":"I make …","options":[["più pizze","meno pezzi","un nuovo menù"]]},
     {"it":"Ascolto ___.","en":"I listen to …","options":[["i clienti","i fan","i bambini"]]},
     {"it":"___ vendo ___.","en":"I … sell …","options":[["!Non|don't","No|don't","Né|don't"],["i vestiti","i parchi","il caffè"]],"why":["«not» before a verb is non: non vendo."]},
     {"it":"___ costa questo set?","en":"… does this set cost?","options":[["!Quanto|How much","Come|How much","Dove|How much"]],"why":["how much = quanto."]},
     {"it":"___ sono i clienti? Sono in negozio.","en":"… are the customers? They're in the shop.","options":[["!Dove|Where","Quando|Where","Chi|Where"]],"why":["where = dove."]}
    ],
    "starter":"Sono il capo di…",
    "minWords":12,
    "lessonWords":["capo","faccio","non","vendo","ascolto","che","cosa","perché"],
    "example":"Sono il capo di un bar. Faccio un nuovo menù. Ascolto i clienti. Non vendo i dolci, perché non sono buoni!",
    "speaking":{
     "prompt":"Di' a voce: sei il capo, che cosa fai?",
     "en":"Say it out loud: you're the boss, what do you do?"
    },
    "blocks":[
     {"type":"words","id":"lego/crisi@A1-words"}
    ]
   },
   "funFact":{
    "title":"La casa sull'albero dei fan",
    "titleEn":"The fans' treehouse",
    "fact":"Nel 2008 LEGO apre un sito per i fan. I fan mandano le loro idee. Il primo set dei fan arriva nel 2011: è un sottomarino giapponese!",
    "factEn":"In 2008 LEGO opened a website where fans can put forward their own designs. If a design gets 10,000 supporters, LEGO reviews it. The first set born this way, in 2011, was a Japanese submarine: the Shinkai 6500. Today there's also a treehouse and many other fan-designed sets.",
    "imageId":"ideas-treehouse",
    "sourceIds":["wiki-ideas"],
    "kind":"artifact",
    "tags":["lego"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund, Danimarca",
    "era":"1968 – 2015"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  }
 },
 "mondo":{
  "journey":{
   "id":"lego/mondo@A2",
   "lessonKey":"lego/mondo",
   "level":"A2",
   "minutes":20,
   "title":"Come LEGO ha conquistato il mondo",
   "titleEn":"How LEGO Conquered the World",
   "labels":{
    "hook":"Al cinema",
    "practice1":"Che cosa costruiranno? Il futuro",
    "practice2":"Ripasso: un mondo di mattoncini"
   },
   "hook":{
    "question":"Secondo te, quante minifigure esistono oggi nel mondo?",
    "en":"How many minifigures do you think exist in the world today?",
    "imageId":"giant-minifig",
    "prediction":{
     "options":[{"it":"Circa 9 milioni","en":"About 9 million"},{"it":"Circa 900 milioni","en":"About 900 million"},{"it":"Più di 9 miliardi","en":"More than 9 billion"}],
     "answer":"More than 9 billion: more minifigures than people on Earth."
    },
    "warmup":[
     {"it":"il film","en":"film"},
     {"it":"il biglietto","en":"ticket"},
     {"it":"il fan","en":"fan"},
     {"it":"enorme","en":"huge"},
     {"it":"costruirà","en":"will build"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"The last story! Watch for the future at the end: «costruiranno», «andrà»."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Infinitive minus -e + -ò, -ai, -à: costruirò. -are: a → e, comprerò."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what will you build, visit or watch next? Make some plans in Italian!"
    },
    "end":{
     "expression":"wink",
     "text":"A final record: a building made of bricks, in Billund…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · una galassia lontana",
     "title":"Star Wars, 1999",
     "titleEn":"Star Wars, 1999",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Per molti anni LEGO ha fatto solo i suoi mondi: città, castelli, pirati, spazio.","en":"For many years LEGO made only its own worlds: towns, castles, pirates, space."},{"id":"a2","it":"Nel 1999 ha fatto una cosa nuova.","en":"In 1999 it did something new."}]},{"type":"reveal","id":"l5-reveal-1999","q":"Che cosa è arrivato nei negozi nel 1999?","en":"What arrived in the shops in 1999?","options":[{"it":"Mattoncini di legno","en":"Wooden bricks"},{"it":"I primi set di un film famoso","en":"The first sets from a famous film","correct":true},{"it":"Un videogioco","en":"A video game"}],"reveal":{"it":"I primi set LEGO Star Wars: per la prima volta, i mattoncini raccontavano la storia di un film.","en":"The first LEGO Star Wars sets: for the first time, the bricks told the story of a film.","sourceId":"wiki-history"}},{"type":"image","imageId":"snowspeeder","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a3","it":"Era l'inizio di una nuova strada.","en":"It was the start of a new road."},{"id":"a4","it":"Dopo Star Wars sono arrivati tanti altri mondi dei film e dei libri.","en":"After Star Wars came lots of other worlds from films and books.","gap":{"id":"gp-lego-mondo-A2","answer":"tanti","options":["tanti","tante","tanto"]}},{"id":"a5","it":"Oggi molti set hanno un film dietro.","en":"Today many sets have a film behind them."}]},{"type":"p","sentences":[{"id":"lx-mondo-a2-a-1","it":"All'inizio non tutti in azienda erano d'accordo: Star Wars parla di guerre, e LEGO non voleva giocattoli di guerra.","en":"At first not everyone in the company agreed: Star Wars is about wars, and LEGO did not want war toys."},{"id":"lx-mondo-a2-a-2","it":"Alla fine ha deciso il proprietario, Kjeld Kirk Kristiansen.","en":"In the end the owner, Kjeld Kirk Kristiansen, decided."}]},{"type":"voice","id":"lx-mondo-a2-v","kicker":{"it":"Il proprietario","en":"The owner"},"who":"Kjeld Kirk Kristiansen, 2000","role":{"it":"nipote di Ole Kirk","en":"Ole Kirk's grandson"},"it":"Disse che le storie di Lucas e i prodotti creativi di LEGO stavano bene insieme.","en":"He said that Lucas's storytelling and LEGO's creative products fitted together."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · al cinema",
     "title":"Il film dei mattoncini",
     "titleEn":"The brick film",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Il 7 febbraio 2014 è uscito «The LEGO Movie», un film di animazione tutto fatto di mattoncini.","en":"On 7 February 2014 «The LEGO Movie» came out, an animated film made entirely of bricks."},{"id":"b2","it":"In meno di due mesi ha incassato più di 400 milioni di dollari in tutto il mondo.","en":"In less than two months it took more than 400 million dollars around the world."}]},{"type":"image","imageId":"movie-bus"},{"type":"useful","id":"l5-useful-biglietti","lead":{"it":"E tu, al cinema in Italia:","en":"And you, at the cinema in Italy:"},"it":"Due biglietti per lo spettacolo delle otto, per favore.","en":"Two tickets for the eight o'clock showing, please.","when":"At the cinema or theatre box office. «Lo spettacolo delle nove e mezza» = the 9.30 showing.","note":"Un biglietto = one ticket; also for the bus, the train and museums."},{"type":"p","sentences":[{"id":"b3","it":"Le minifigure erano dappertutto, anche sugli autobus di Londra.","en":"Minifigures were everywhere, even on London buses."},{"id":"b4","it":"Oggi ci sono più di nove miliardi di minifigure: più delle persone sulla Terra!","en":"Today there are more than nine billion minifigures: more than the people on Earth!"}]},{"type":"p","sentences":[{"id":"lx-mondo-a2-b-1","it":"Quel film ha dato a LEGO un successo mai visto prima.","en":"That film gave LEGO a success never seen before."},{"id":"lx-mondo-a2-b-2","it":"Ha aiutato l'azienda a superare Mattel come più grande azienda di giocattoli del mondo.","en":"It helped the company overtake Mattel as the biggest toy company in the world."},{"id":"lx-mondo-a2-b-3","it":"Dopo il primo film sono arrivati altri film e giochi con le minifigure.","en":"After the first film came more films and games with minifigures."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · giganti e fan",
     "title":"Set giganti e nuove idee",
     "titleEn":"Giant sets and new ideas",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Anche gli adulti costruiscono: oggi ci sono set enormi, con migliaia di pezzi.","en":"Adults build too: today there are huge sets, with thousands of pieces."},{"id":"c2","it":"Ci vogliono giorni, a volte settimane, per finirli.","en":"It takes days, sometimes weeks, to finish them."}]},{"type":"bigger","id":"l5-bigger","prompt":"Quale set ha più pezzi?","en":"Which set has more pieces?","unit":{"it":"pezzi","en":"pieces"},"pairs":[{"a":{"it":"il Colosseo","en":"the Colosseum","n":9036},"b":{"it":"il Titanic","en":"the Titanic","n":9090},"note":{"it":"Per poco! Il Titanic ha solo 54 pezzi in più.","en":"Close! The Titanic has just 54 more pieces."}},{"a":{"it":"il Millennium Falcon","en":"the Millennium Falcon","n":7541},"b":{"it":"la Torre Eiffel","en":"the Eiffel Tower","n":10001},"note":{"it":"La Torre Eiffel vince: più di diecimila pezzi!","en":"The Eiffel Tower wins: more than ten thousand pieces!"}},{"a":{"it":"la Torre Eiffel","en":"the Eiffel Tower","n":10001},"b":{"it":"la Sagrada Família","en":"the Sagrada Família","n":12060},"note":{"it":"La Sagrada Família è uno dei set più grandi di sempre.","en":"The Sagrada Família is one of the biggest sets ever."}}],"sourceId":"lego-biggest"},{"type":"image","imageId":"falcon"},{"type":"p","sentences":[{"id":"lx-mondo-a2-c-1","it":"Il set più grande di Star Wars è il Millennium Falcon: ha 7.541 pezzi.","en":"The biggest Star Wars set is the Millennium Falcon: it has 7,541 pieces."},{"id":"lx-mondo-a2-c-2","it":"È uno dei set più grandi che LEGO abbia mai venduto.","en":"It is one of the biggest sets LEGO has ever sold."}]},{"type":"p","sentences":[{"id":"c3","it":"E i fan non costruiscono solo: inventano.","en":"And the fans don't just build: they invent."},{"id":"c4","it":"Su LEGO Ideas un fan propone un progetto; se piace a 10.000 persone, LEGO lo esamina.","en":"On LEGO Ideas a fan puts forward a design; if 10,000 people like it, LEGO reviews it."},{"id":"c5","it":"Che cosa {costruiranno} i fan domani? Nessuno lo sa.","en":"What will the fans build tomorrow? Nobody knows."},{"id":"c6","it":"Ma una cosa è sicura: il mattoncino del 1958 {andrà} ancora bene!","en":"But one thing is certain: the 1958 brick will still fit!"}]},{"type":"readmore","id":"lx-mondo-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Dal Giappone ai fan","en":"From Japan to the fans"},"sentences":[{"id":"lx-mondo-more-1","it":"LEGO Ideas è nata in Giappone nel 2008: LEGO ha provato una piattaforma giapponese, CUUSOO, dove i fan proponevano nuovi set.","en":"LEGO Ideas began in Japan in 2008: LEGO tried a Japanese platform, CUUSOO, where fans suggested new sets."},{"id":"lx-mondo-more-2","it":"Il primo set è uscito nel 2011: un sottomarino di ricerca, lo Shinkai 6500.","en":"The first set came out in 2011: a research submarine, the Shinkai 6500."},{"id":"lx-mondo-more-3","it":"Nel 2011 il sito è diventato mondiale, e nel 2014 ha preso il nome LEGO Ideas.","en":"In 2011 the site became worldwide, and in 2014 it took the name LEGO Ideas."},{"id":"lx-mondo-more-4","it":"Dopo dieci anni più di un milione di membri avevano proposto 26.000 idee.","en":"After ten years more than a million members had proposed 26,000 ideas."},{"id":"lx-mondo-more-5","it":"Solo 166 sono arrivate a 10.000 voti, e 23 sono diventate set veri.","en":"Only 166 reached 10,000 votes, and 23 became real sets."}]},{"type":"exercise","ex":{"id":"l5-recall-biglietto","kind":"vocab","mode":"recall","en":"ticket","answer":"il biglietto","alt":["biglietto","un biglietto"],"tags":["vocab:biglietto"],"hint":"Due ___ per lo spettacolo delle otto. One: il …","explain":"Il biglietto, i biglietti: cinema, bus, train, museum."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fatto":{
     "lemma":"fare",
     "en":"made, done",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha fatto» = it made / did"
    },
    "suoi":{
     "lemma":"suo",
     "en":"its",
     "pos":"possessive",
     "infl":"masculine plural",
     "role":"«i suoi mondi» = its own worlds"
    },
    "mondi":{
     "lemma":"mondo",
     "en":"worlds",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "castelli":{
     "lemma":"castello",
     "en":"castles",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pirati":{
     "lemma":"pirata",
     "en":"pirates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "spazio":{
     "lemma":"spazio",
     "en":"space",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«una cosa nuova» = something new"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "star":{
     "lemma":"Star Wars",
     "en":"Star Wars",
     "pos":"proper noun",
     "infl":"film title"
    },
    "wars":{
     "lemma":"Star Wars",
     "en":"Star Wars",
     "pos":"proper noun",
     "infl":"film title"
    },
    "arrivati":{
     "lemma":"arrivare",
     "en":"arrived, came",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "altri":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "film":{
     "lemma":"film",
     "en":"film(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "libri":{
     "lemma":"libro",
     "en":"books",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dietro":{
     "lemma":"dietro",
     "en":"behind",
     "pos":"adverb"
    },
    "febbraio":{
     "lemma":"febbraio",
     "en":"February",
     "pos":"noun",
     "infl":"masculine"
    },
    "uscito":{
     "lemma":"uscire",
     "en":"come out",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è uscito» = it came out (a film, a book)"
    },
    "the":{
     "lemma":"The LEGO Movie",
     "en":"The LEGO Movie",
     "pos":"proper noun",
     "infl":"film title"
    },
    "movie":{
     "lemma":"The LEGO Movie",
     "en":"The LEGO Movie",
     "pos":"proper noun",
     "infl":"film title"
    },
    "animazione":{
     "lemma":"animazione",
     "en":"animation",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«un film di animazione» = an animated film"
    },
    "meno":{
     "lemma":"meno",
     "en":"less",
     "pos":"adverb",
     "infl":"«meno di» = less than"
    },
    "mesi":{
     "lemma":"mese",
     "en":"months",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "incassato":{
     "lemma":"incassare",
     "en":"taken (at the box office)",
     "pos":"verb",
     "infl":"past participle"
    },
    "dollari":{
     "lemma":"dollaro",
     "en":"dollars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "dappertutto":{
     "lemma":"dappertutto",
     "en":"everywhere",
     "pos":"adverb"
    },
    "negozi":{
     "lemma":"negozio",
     "en":"shops",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "autobus":{
     "lemma":"autobus",
     "en":"bus(es)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "londra":{
     "lemma":"Londra",
     "en":"London",
     "pos":"proper noun",
     "infl":"feminine"
    },
    "inizio":{
     "lemma":"inizio",
     "en":"beginning, start",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "strada":{
     "lemma":"strada",
     "en":"road, way",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "nove":{
     "lemma":"nove",
     "en":"nine",
     "pos":"number"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billion(s)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«un miliardo» = a billion"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "terra":{
     "lemma":"terra",
     "en":"Earth",
     "pos":"noun",
     "infl":"feminine",
     "role":"«sulla Terra» = on Earth"
    },
    "adulti":{
     "lemma":"adulto",
     "en":"adults",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "costruiscono":{
     "lemma":"costruire",
     "en":"build",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"-isc- verb"
    },
    "enormi":{
     "lemma":"enorme",
     "en":"huge",
     "pos":"adjective",
     "infl":"plural"
    },
    "migliaia":{
     "lemma":"migliaio",
     "en":"thousands",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«migliaia di pezzi» = thousands of pieces"
    },
    "vogliono":{
     "lemma":"volerci",
     "en":"take (time)",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«ci vogliono giorni» = it takes days"
    },
    "giorni":{
     "lemma":"giorno",
     "en":"days",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "volte":{
     "lemma":"volta",
     "en":"times",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«a volte» = sometimes"
    },
    "settimane":{
     "lemma":"settimana",
     "en":"weeks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "finirli":{
     "lemma":"finire",
     "en":"finish them",
     "pos":"verb",
     "infl":"infinitive + li"
    },
    "inventano":{
     "lemma":"inventare",
     "en":"invent",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ideas":{
     "lemma":"LEGO Ideas",
     "en":"LEGO Ideas",
     "pos":"proper noun",
     "infl":"the website for fans' designs"
    },
    "propone":{
     "lemma":"proporre",
     "en":"puts forward",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "progetto":{
     "lemma":"progetto",
     "en":"design, project",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piace":{
     "lemma":"piacere",
     "en":"pleases",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«se piace a 10.000 persone» = if 10,000 people like it"
    },
    "esamina":{
     "lemma":"esaminare",
     "en":"examines, reviews",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "costruiranno":{
     "lemma":"costruire",
     "en":"will build",
     "pos":"verb",
     "infl":"futuro, 3rd person plural"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"nobody",
     "pos":"pronoun"
    },
    "sa":{
     "lemma":"sapere",
     "en":"knows",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«nessuno lo sa» = nobody knows"
    },
    "sicura":{
     "lemma":"sicuro",
     "en":"certain, sure",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "andrà":{
     "lemma":"andare",
     "en":"will go",
     "pos":"verb",
     "infl":"futuro, 3rd person singular",
     "role":"«andrà bene» = will fit, will be fine"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    }
   },
   "phrases":[
    {
     "it":"per molti anni",
     "en":"for many years"
    },
    {
     "it":"una cosa nuova",
     "en":"something new"
    },
    {
     "it":"per la prima volta",
     "en":"for the first time"
    },
    {
     "it":"è uscito",
     "en":"it came out"
    },
    {
     "it":"un film di animazione",
     "en":"an animated film"
    },
    {
     "it":"in tutto il mondo",
     "en":"all over the world"
    },
    {
     "it":"sulla terra",
     "en":"on Earth"
    },
    {
     "it":"ci vogliono giorni",
     "en":"it takes days"
    },
    {
     "it":"a volte",
     "en":"sometimes"
    },
    {
     "it":"nessuno lo sa",
     "en":"nobody knows"
    },
    {
     "it":"andrà ancora bene",
     "en":"it will still fit"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g18",
    "title":"Che cosa costruiranno? Il futuro",
    "titleEn":"What will they build? The future",
    "slides":[
     {"tab":"Le forme","title":"Will: -rò, -rai, -rà…","sub":"Infinitive minus the final -e, then -ò, -ai, -à, -emo, -ete, -anno. -are verbs change a to e: comprare → comprerò.","columns":[{"head":"costruire","rows":[{"left":"io","it":"costrui{rò}"},{"left":"tu","it":"costrui{rai}"},{"left":"lui/lei","it":"costrui{rà}"},{"left":"noi","it":"costrui{remo}"},{"left":"voi","it":"costrui{rete}"},{"left":"loro","it":"costrui{ranno}"}]},{"head":"irregolari","accent":true,"rows":[{"it":"andare → {andrò}"},{"it":"essere → {sarò}"},{"it":"avere → {avrò}"},{"it":"vedere → {vedrò}"}]}]},
     {"tab":"Quando","title":"Plans, predictions, promises","examples":[{"it":"Che cosa {costruiranno} i fan domani?","en":"What will the fans build tomorrow?"},{"it":"Il mattoncino del 1958 {andrà} ancora bene!","en":"The 1958 brick will still fit!"},{"it":"Domani {andremo} al cinema.","en":"Tomorrow we'll go to the cinema."}],"fox":"Italians often use the present for near plans: «Domani vado al cinema». The future sounds more like a prediction or a promise."}
    ],
    "more":["Guesses: «Saranno le otto» = it must be about eight.","Se + future: «Se andrai a Billund, vedrai la LEGO House»."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g19","title":"Più pezzi del Colosseo: i comparativi","titleEn":"More pieces than the Colosseum: comparatives","slides":[{"tab":"Più … di","title":"Comparing sets and numbers","sub":"Più / meno + noun or adjective + di. Before a number: più di, meno di.","examples":[{"it":"Il Titanic ha {più} pezzi {del} Colosseo.","en":"The Titanic has more pieces than the Colosseum."},{"it":"Ci sono {più} minifigure {delle} persone sulla Terra.","en":"There are more minifigures than people on Earth."},{"it":"In {meno di} due mesi ha incassato {più di} 400 milioni.","en":"In less than two months it took more than 400 million."}],"fox":"Di + article: del Colosseo, delle persone, dei libri."}],"more":["Il più grande = the biggest: «uno dei set più grandi di sempre»."]},
     "exercises":[{"id":"l5-pk19-piu","kind":"vocab","mode":"gap","sentence":"Il Titanic ha ___ pezzi del Colosseo.","en":"The Titanic has more pieces than the Colosseum.","answer":"più","tags":["grammar:g19"],"hint":"More.","explain":"Più pezzi."},{"id":"l5-pk19-meno","kind":"vocab","mode":"gap","sentence":"Il Falcon ha ___ pezzi della Torre Eiffel.","en":"The Falcon has fewer pieces than the Eiffel Tower.","answer":"meno","tags":["grammar:g19"],"hint":"7.541 < 10.001.","explain":"Meno pezzi."},{"id":"l5-pk19-di","kind":"sounds","a":"più che 400 milioni","b":"più di 400 milioni","correct":1,"en":"more than 400 million","tags":["grammar:g19"],"hint":"Before a number.","why":"Before a number: più di.","explain":"Più di."}]
    },
    {
     "grammar":{"stepId":"g50","title":"Sono piaciuti subito: piacere","titleEn":"They liked them straight away: piacere","slides":[{"tab":"Piace, piacciono","title":"The thing you like is the subject","sub":"Piace + one thing, piacciono + several. In the past: è piaciuto / sono piaciuti (with essere).","examples":[{"it":"Ti {sono piaciuti} i primi set di Star Wars?","en":"Did you like the first Star Wars sets?","note":"i set → piaciuti"},{"it":"Se {piace} a 10.000 persone, LEGO lo esamina.","en":"If 10,000 people like it, LEGO reviews it."},{"it":"Ti {piacciono} i film di animazione?","en":"Do you like animated films?"}]}],"more":["Mi è piaciuto il film = I liked the film."]},
     "exercises":[{"id":"l5-pk50-piacciono","kind":"vocab","mode":"gap","sentence":"Mi ___ i set grandi. (piacere)","en":"I like big sets.","answer":"piacciono","tags":["grammar:g50"],"hint":"Several things.","explain":"Piacciono."},{"id":"l5-pk50-piaciuto","kind":"vocab","mode":"gap","sentence":"Ti è ___ il film? (piacere)","en":"Did you like the film?","answer":"piaciuto","tags":["grammar:g50"],"hint":"Past participle, il film: masculine singular.","explain":"Ti è piaciuto?"},{"id":"l5-pk50-sounds","kind":"sounds","a":"Ai bambini piace i set.","b":"Ai bambini piacciono i set.","correct":1,"en":"Children like the sets.","tags":["grammar:g50"],"hint":"I set: plural.","why":"Plural subject → piacciono.","explain":"Piacciono."}]
    }
   ],
   "practice1":[
    {
     "id":"l5-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g18"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l5-gap-costruirò",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Domani ___ una torre. (costruire, io)",
     "en":"Tomorrow I'll build a tower.",
     "answer":"costruirò",
     "tags":["grammar:g18"],
     "hint":"Costruir- + -ò.",
     "explain":"Costruirò."
    },
    {
     "id":"l5-gap-andremo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Sabato ___ al cinema. (andare, noi)",
     "en":"On Saturday we'll go to the cinema.",
     "answer":"andremo",
     "tags":["grammar:g18"],
     "hint":"Andare has a short stem: andr-.",
     "explain":"Andremo."
    },
    {
     "id":"l5-build-vedrai",
     "kind":"build",
     "en":"If you go to Billund, you'll see LEGO House.",
     "tiles":["Se","andrai","a","Billund,","vedrai","la","LEGO","House"],
     "extra":["vederai","andarai"],
     "tags":["grammar:g18"],
     "hint":"Irregular stems: andr-, vedr-.",
     "explain":"Andrai, vedrai."
    },
    {
     "id":"l5-sounds-comprero",
     "kind":"sounds",
     "a":"Comprarò due biglietti.",
     "b":"Comprerò due biglietti.",
     "correct":1,
     "en":"I'll buy two tickets.",
     "tags":["grammar:g18"],
     "hint":"-are verbs: a → ?",
     "why":"In the future -are verbs change a to e: comprerò.",
     "explain":"Comprerò."
    },
    {
     "id":"l5-gap-biglietti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Due ___ per lo spettacolo delle otto, per favore.",
     "en":"Two tickets for the eight o'clock showing, please.",
     "answer":"biglietti",
     "tags":["vocab:biglietto","phrase:cinema"],
     "hint":"Il biglietto, plural.",
     "explain":"Due biglietti."
    },
    {
     "id":"l5-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Arrivano i primi set di Star Wars.","Esce «The LEGO Movie».","Il film incassa più di 400 milioni di dollari."],
     "tags":["story:part1","story:part2"],
     "hint":"1999, February 2014, by spring 2014.",
     "explain":"1999 Star Wars, 7 February 2014 the film, by the end of March over $400 million."
    }
   ],
   "practice2":[
    {
     "id":"l5-listen-andra",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c6",
     "gapped":"Ma una cosa è sicura: il mattoncino del 1958 ___ ancora bene!",
     "answer":"andrà",
     "tags":["grammar:g18","story:part3"],
     "hint":"Will go.",
     "explain":"Andrà."
    },
    {
     "id":"l5-recall-settimana",
     "kind":"vocab",
     "mode":"recall",
     "en":"week",
     "answer":"la settimana",
     "alt":["settimana"],
     "tags":["vocab:settimana"],
     "hint":"Ci vogliono giorni, a volte ___.",
     "explain":"La settimana; il fine settimana = the weekend."
    },
    {
     "id":"l5-gap-orario",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A che ___ comincia il film?",
     "en":"What time does the film start?",
     "answer":"ora",
     "tags":["vocab:ora","phrase:cinema"],
     "hint":"A che ___? = at what time?",
     "explain":"«A che ora comincia?» = what time does it start?"
    },
    {
     "id":"l5-recall-dappertutto",
     "kind":"vocab",
     "mode":"recall",
     "en":"everywhere",
     "answer":"dappertutto",
     "tags":["vocab:dappertutto"],
     "hint":"Le minifigure erano ___, anche sugli autobus.",
     "explain":"Dappertutto = everywhere."
    }
   ],
   "makeItYours":{
    "prompt":"I tuoi progetti: che cosa farai il prossimo fine settimana?",
    "en":"Your plans: what will you do next weekend?",
    "hints":["Write your plans for next weekend (or your next holiday): where you'll go, what you'll see or build, who you'll be with. Use the future: andrò, vedrò, costruirò, sarò.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"andrò","en":"I'll go"},
     {"group":"Verbi","it":"vedrò","en":"I'll see"},
     {"group":"Verbi","it":"costruirò","en":"I'll build"},
     {"group":"Verbi","it":"comprerò","en":"I'll buy"},
     {"group":"Verbi","it":"sarò","en":"I'll be"},
     {"group":"Verbi","it":"avrò","en":"I'll have"},
     {"group":"Dove","it":"al cinema","en":"to the cinema"},
     {"group":"Dove","it":"al mare","en":"to the seaside"},
     {"group":"Dove","it":"in montagna","en":"to the mountains"},
     {"group":"Dove","it":"a casa","en":"at home"},
     {"group":"Quando","it":"sabato","en":"on Saturday"},
     {"group":"Quando","it":"domenica","en":"on Sunday"},
     {"group":"Quando","it":"la prossima settimana","en":"next week"}
    ],
    "frames":[
     {"it":"Sabato andrò ___.","en":"On Saturday I'll go …","options":[["al cinema","al mare","in montagna","da mia madre"]]},
     {"it":"Vedrò ___.","en":"I'll see …","options":[["un film","i miei amici","una mostra","la partita"]]},
     {"it":"Domenica sarò ___.","en":"On Sunday I'll be …","options":[["a casa","in giro","stanco","con la famiglia"]]},
     {"it":"Costruirò ___.","en":"I'll build …","options":[["una torre di mattoncini","un set nuovo","una casa sull'albero"]]},
     {"it":"Comprerò ___.","en":"I'll buy …","options":[["due biglietti","un regalo","un set LEGO"]]}
    ],
    "starter":"Il prossimo fine settimana…",
    "minWords":20,
    "lessonWords":["andrò","vedrò","costruirò","comprerò","sarò","avrò","biglietti","film","domani","sabato","domenica"],
    "example":"Il prossimo fine settimana andrò al cinema con mia sorella. Compreremo due biglietti per lo spettacolo delle otto e vedremo un film di animazione. Domenica sarò a casa: costruirò il set nuovo che mi ha regalato mio fratello. Ci vorranno ore!",
    "speaking":{
     "prompt":"Racconta a voce: che cosa farai il prossimo fine settimana?",
     "en":"Say it out loud: what will you do next weekend?"
    },
    "blocks":[
     {"type":"words","id":"lego/mondo@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il Millennium Falcon",
    "titleEn":"The Millennium Falcon",
    "fact":"Il Millennium Falcon dell'Ultimate Collector Series, il set 75192, ha 7.541 pezzi. Dentro ci sono le stanze della nave: apri il tetto e le vedi tutte! Ma non è il set più grande: la Morte Nera ne ha 9.023 e la Torre Eiffel 10.001.",
    "factEn":"The Ultimate Collector Series Millennium Falcon, set 75192, has 7,541 pieces. Inside are the ship's rooms: open the roof and you see them all! But it isn't the biggest set: the Death Star has 9,023 pieces and the Eiffel Tower 10,001.",
    "imageId":"falcon",
    "sourceIds":["lego-biggest"],
    "kind":"artifact",
    "tags":["lego","star wars"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund e il mondo",
    "era":"1999 – oggi"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"lego/mondo@A1",
   "lessonKey":"lego/mondo",
   "level":"A1",
   "minutes":15,
   "title":"Come LEGO ha conquistato il mondo",
   "titleEn":"How LEGO Conquered the World",
   "labels":{
    "hook":"Al cinema",
    "practice1":"Vede, legge, costruisce",
    "practice2":"Ripasso: un mondo di mattoncini"
   },
   "hook":{
    "question":"Quante minifigure ci sono nel mondo?",
    "en":"How many minifigures are there in the world?",
    "imageId":"giant-minifig",
    "prediction":{
     "options":[{"it":"Circa 9 milioni","en":"About 9 million"},{"it":"Circa 900 milioni","en":"About 900 million"},{"it":"Più di 9 miliardi","en":"More than 9 billion"}],
     "answer":"More than 9 billion: more minifigures than people on Earth."
    },
    "warmup":[
     {"it":"il film","en":"film"},
     {"it":"il biglietto","en":"ticket"},
     {"it":"il fan","en":"fan"},
     {"it":"enorme","en":"huge"},
     {"it":"costruirà","en":"will build"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"The last story! Watch the verbs: apre, vede, legge, costruisce."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"-ere and -ire: io -o, tu -i, lui/lei -e. And costruire adds -isc-."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what do you read, watch or build at the weekend?"
    },
    "end":{
     "expression":"wink",
     "text":"More minifigures than people? Let's count…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · una galassia lontana",
     "title":"Star Wars, 1999",
     "titleEn":"Star Wars, 1999",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"Per molti anni LEGO fa solo i suoi mondi: città, castelli, pirati, spazio.","en":"For many years LEGO makes only its own worlds: towns, castles, pirates, space."},{"id":"a1","it":"Nel 1999 c'è una novità.","en":"In 1999 there's something new."}]},{"type":"reveal","id":"l5-reveal-1999","q":"Che cosa c'è nei negozi nel 1999?","en":"What's in the shops in 1999?","options":[{"it":"Mattoncini di legno","en":"Wooden bricks"},{"it":"I set di un film","en":"Sets from a film","correct":true},{"it":"Un videogioco","en":"A video game"}],"reveal":{"it":"I set di Star Wars!","en":"The first LEGO Star Wars sets: for the first time, the bricks tell the story of a film.","sourceId":"wiki-history"}},{"type":"image","imageId":"snowspeeder","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a2","it":"Il bambino {apre} la scatola.","en":"The child opens the box."},{"id":"a3","it":"{Vede} una nave spaziale.","en":"He sees a spaceship."},{"id":"a4","it":"{Costruisce} la nave e {legge} la storia del film.","en":"He builds the ship and reads the film's story."},{"id":"e2","it":"Dopo Star Wars arrivano tanti altri mondi da film e libri.","en":"After Star Wars come lots of other worlds from films and books.","gap":{"id":"gp-lego-mondo-A1","answer":"arrivano","options":["arrivano","arriva","arrivo"]}}]},{"type":"p","sentences":[{"id":"lx-mondo-a1-a-1","it":"All'inizio l'idea non piace a tutti: Star Wars parla di guerre.","en":"At first not everyone likes the idea: Star Wars is about wars."},{"id":"lx-mondo-a1-a-2","it":"Alla fine decide il capo, Kjeld Kirk Kristiansen.","en":"In the end the boss, Kjeld Kirk Kristiansen, decides."}]},{"type":"voice","id":"lx-mondo-a1-v","kicker":{"it":"Il proprietario","en":"The owner"},"who":"Kjeld Kirk Kristiansen, 2000","role":{"it":"nipote di Ole Kirk","en":"Ole Kirk's grandson"},"it":"Disse che Lucas e LEGO stavano bene insieme.","en":"He said that Lucas and LEGO fitted together."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · al cinema",
     "title":"Il film dei mattoncini",
     "titleEn":"The brick film",
     "blocks":[{"type":"p","sentences":[{"id":"e3","it":"Il 7 febbraio 2014 esce «The LEGO Movie»: un film d'animazione fatto tutto di mattoncini.","en":"On 7 February 2014 «The LEGO Movie» comes out: an animated film made entirely of bricks."},{"id":"b1","it":"Tante persone {vedono} il film.","en":"Lots of people see the film."},{"id":"e4","it":"In meno di due mesi incassa più di 400 milioni di dollari in tutto il mondo.","en":"In less than two months it takes more than 400 million dollars around the world."}]},{"type":"image","imageId":"movie-bus"},{"type":"useful","id":"l5-useful-biglietti","lead":{"it":"Al cinema:","en":"At the cinema:"},"it":"Due biglietti, per favore.","en":"Two tickets, please.","when":"At the cinema, a museum, the station."},{"type":"p","sentences":[{"id":"b2","it":"Le minifigure sono dappertutto, anche sugli autobus di Londra.","en":"Minifigures are everywhere, even on London buses."},{"id":"b3","it":"Oggi ci sono più di nove miliardi di minifigure!","en":"Today there are more than nine billion minifigures!"}]},{"type":"p","sentences":[{"id":"lx-mondo-a1-b-1","it":"Il film dà a LEGO un grande successo.","en":"The film gives LEGO a great success."},{"id":"lx-mondo-a1-b-2","it":"Aiuta LEGO a superare Mattel come più grande azienda di giocattoli.","en":"It helps LEGO overtake Mattel as the biggest toy company."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · giganti e fan",
     "title":"Set giganti e nuove idee",
     "titleEn":"Giant sets and new ideas",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Anche gli adulti {costruiscono}.","en":"Adults build too."},{"id":"c2","it":"Ci sono set enormi, con migliaia di pezzi.","en":"There are huge sets, with thousands of pieces."}]},{"type":"bigger","id":"l5-bigger","prompt":"Quale set ha più pezzi?","en":"Which set has more pieces?","unit":{"it":"pezzi","en":"pieces"},"pairs":[{"a":{"it":"il Colosseo","en":"the Colosseum","n":9036},"b":{"it":"il Titanic","en":"the Titanic","n":9090},"note":{"it":"Per poco! Il Titanic ha solo 54 pezzi in più.","en":"Close! The Titanic has just 54 more pieces."}},{"a":{"it":"il Millennium Falcon","en":"the Millennium Falcon","n":7541},"b":{"it":"la Torre Eiffel","en":"the Eiffel Tower","n":10001},"note":{"it":"La Torre Eiffel vince: più di diecimila pezzi!","en":"The Eiffel Tower wins: more than ten thousand pieces!"}},{"a":{"it":"la Torre Eiffel","en":"the Eiffel Tower","n":10001},"b":{"it":"la Sagrada Família","en":"the Sagrada Família","n":12060},"note":{"it":"La Sagrada Família è uno dei set più grandi di sempre.","en":"The Sagrada Família is one of the biggest sets ever."}}],"sourceId":"lego-biggest"},{"type":"image","imageId":"falcon"},{"type":"p","sentences":[{"id":"lx-mondo-a1-c-1","it":"Il Millennium Falcon di Star Wars ha 7.541 pezzi.","en":"The Star Wars Millennium Falcon has 7,541 pieces."}]},{"type":"p","sentences":[{"id":"c3","it":"E i fan non costruiscono soltanto: inventano. Su LEGO Ideas un fan condivide un progetto; se 10.000 persone lo sostengono, LEGO lo valuta.","en":"And fans don't just build: they invent. On LEGO Ideas a fan shares a design; if 10,000 people support it, LEGO reviews it."},{"id":"c4","it":"E tu? Che cosa {costruisci}?","en":"And you? What do you build?"}]},{"type":"readmore","id":"lx-mondo-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Dal Giappone ai fan","en":"From Japan to the fans"},"sentences":[{"id":"lx-mondo-more-1","it":"LEGO Ideas nasce in Giappone nel 2008.","en":"LEGO Ideas begins in Japan in 2008."},{"id":"lx-mondo-more-2","it":"I fan propongono nuovi set.","en":"Fans suggest new sets."},{"id":"lx-mondo-more-3","it":"Il primo set è un sottomarino, nel 2011.","en":"The first set is a submarine, in 2011."},{"id":"lx-mondo-more-4","it":"Dopo dieci anni ci sono 23 set veri.","en":"After ten years there are 23 real sets."}]},{"type":"exercise","ex":{"id":"l5a-recall-biglietto","kind":"vocab","mode":"recall","en":"ticket","answer":"il biglietto","alt":["biglietto","un biglietto"],"tags":["vocab:biglietto"],"hint":"Due ___, per favore. One: il …","explain":"Il biglietto, i biglietti."}}]
    }
   ],
   "annotations":{
    "giocattoli":{
     "lemma":"giocattolo",
     "en":"toys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "giocattolo":{
     "lemma":"giocattolo",
     "en":"toy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"giocare = to play"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "tante":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "primi":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i primi mattoncini» = the first bricks"
    },
    "prima":{
     "lemma":"primo",
     "en":"first",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"also: before"
    },
    "vivere":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«andare a vivere» = to move to (go and live)"
    },
    "faccio":{
     "lemma":"fare",
     "en":"I make, I do",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "po'":{
     "lemma":"poco",
     "en":"a little",
     "pos":"adverb",
     "infl":"short for «poco»",
     "role":"«un po'» = a little, a bit; «per un po'» = for a while"
    },
    "yo":{
     "lemma":"yo-yo",
     "en":"yo-yo",
     "pos":"noun",
     "role":"«lo yo-yo», plural «gli yo-yo»"
    },
    "lego":{
     "lemma":"LEGO",
     "en":"LEGO",
     "pos":"proper noun",
     "infl":"the name of the company",
     "role":"from the Danish «leg godt», play well"
    },
    "mattoncino":{
     "lemma":"mattoncino",
     "en":"toy brick",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"mattone (brick) + -cino (small)"
    },
    "mattoncini":{
     "lemma":"mattoncino",
     "en":"toy bricks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "plastica":{
     "lemma":"plastica",
     "en":"plastic",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di plastica» = (made of) plastic"
    },
    "ole":{
     "lemma":"Ole",
     "en":"Ole",
     "pos":"proper noun",
     "role":"Ole Kirk Christiansen, the founder of LEGO"
    },
    "kirk":{
     "lemma":"Kirk",
     "en":"Kirk",
     "pos":"proper noun"
    },
    "godtfred":{
     "lemma":"Godtfred",
     "en":"Godtfred",
     "pos":"proper noun",
     "role":"Godtfred Kirk Christiansen, Ole Kirk's son"
    },
    "arrivare":{
     "lemma":"arrivare",
     "en":"arrive, get to",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollow, empty",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pezzi":{
     "lemma":"pezzo",
     "en":"pieces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"di + lo = dello: «dello stesso colore»"
    },
    "numero":{
     "lemma":"numero",
     "en":"number",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dritti":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "storti":{
     "lemma":"storto",
     "en":"crooked",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "billund":{
     "lemma":"Billund",
     "en":"Billund",
     "pos":"proper noun",
     "role":"the small Danish town where LEGO began"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot",
     "pos":"adverb"
    },
    "set":{
     "lemma":"set",
     "en":"set(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural",
     "role":"an English word: un set LEGO = a LEGO set"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "minifigure":{
     "lemma":"minifigura",
     "en":"minifigures",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"LEGO's name for its little figures"
    },
    "sugli":{
     "lemma":"su + gli",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"always feminine, even for a man"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«tutte le figure» = all the figures"
    },
    "facce":{
     "lemma":"faccia",
     "en":"faces",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"-cia → -ce"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fatto":{
     "lemma":"fare",
     "en":"made, done",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha fatto» = it made / did"
    },
    "suoi":{
     "lemma":"suo",
     "en":"its",
     "pos":"possessive",
     "infl":"masculine plural",
     "role":"«i suoi mondi» = its own worlds"
    },
    "mondi":{
     "lemma":"mondo",
     "en":"worlds",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "castelli":{
     "lemma":"castello",
     "en":"castles",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pirati":{
     "lemma":"pirata",
     "en":"pirates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "spazio":{
     "lemma":"spazio",
     "en":"space",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«una cosa nuova» = something new"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "star":{
     "lemma":"Star Wars",
     "en":"Star Wars",
     "pos":"proper noun",
     "infl":"film title"
    },
    "wars":{
     "lemma":"Star Wars",
     "en":"Star Wars",
     "pos":"proper noun",
     "infl":"film title"
    },
    "arrivati":{
     "lemma":"arrivare",
     "en":"arrived, came",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "altri":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "film":{
     "lemma":"film",
     "en":"film(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "libri":{
     "lemma":"libro",
     "en":"books",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dietro":{
     "lemma":"dietro",
     "en":"behind",
     "pos":"adverb"
    },
    "febbraio":{
     "lemma":"febbraio",
     "en":"February",
     "pos":"noun",
     "infl":"masculine"
    },
    "uscito":{
     "lemma":"uscire",
     "en":"come out",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è uscito» = it came out (a film, a book)"
    },
    "the":{
     "lemma":"The LEGO Movie",
     "en":"The LEGO Movie",
     "pos":"proper noun",
     "infl":"film title"
    },
    "movie":{
     "lemma":"The LEGO Movie",
     "en":"The LEGO Movie",
     "pos":"proper noun",
     "infl":"film title"
    },
    "animazione":{
     "lemma":"animazione",
     "en":"animation",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«un film di animazione» = an animated film"
    },
    "meno":{
     "lemma":"meno",
     "en":"less",
     "pos":"adverb",
     "infl":"«meno di» = less than"
    },
    "mesi":{
     "lemma":"mese",
     "en":"months",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "incassato":{
     "lemma":"incassare",
     "en":"taken (at the box office)",
     "pos":"verb",
     "infl":"past participle"
    },
    "dollari":{
     "lemma":"dollaro",
     "en":"dollars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "dappertutto":{
     "lemma":"dappertutto",
     "en":"everywhere",
     "pos":"adverb"
    },
    "negozi":{
     "lemma":"negozio",
     "en":"shops",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "autobus":{
     "lemma":"autobus",
     "en":"bus(es)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "londra":{
     "lemma":"Londra",
     "en":"London",
     "pos":"proper noun",
     "infl":"feminine"
    },
    "inizio":{
     "lemma":"inizio",
     "en":"beginning, start",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "strada":{
     "lemma":"strada",
     "en":"road, way",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "nove":{
     "lemma":"nove",
     "en":"nine",
     "pos":"number"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billion(s)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«un miliardo» = a billion"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "terra":{
     "lemma":"terra",
     "en":"Earth",
     "pos":"noun",
     "infl":"feminine",
     "role":"«sulla Terra» = on Earth"
    },
    "adulti":{
     "lemma":"adulto",
     "en":"adults",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "costruiscono":{
     "lemma":"costruire",
     "en":"build",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"-isc- verb"
    },
    "enormi":{
     "lemma":"enorme",
     "en":"huge",
     "pos":"adjective",
     "infl":"plural"
    },
    "migliaia":{
     "lemma":"migliaio",
     "en":"thousands",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«migliaia di pezzi» = thousands of pieces"
    },
    "vogliono":{
     "lemma":"volerci",
     "en":"take (time)",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«ci vogliono giorni» = it takes days"
    },
    "giorni":{
     "lemma":"giorno",
     "en":"days",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "volte":{
     "lemma":"volta",
     "en":"times",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«a volte» = sometimes"
    },
    "settimane":{
     "lemma":"settimana",
     "en":"weeks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "finirli":{
     "lemma":"finire",
     "en":"finish them",
     "pos":"verb",
     "infl":"infinitive + li"
    },
    "inventano":{
     "lemma":"inventare",
     "en":"invent",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ideas":{
     "lemma":"LEGO Ideas",
     "en":"LEGO Ideas",
     "pos":"proper noun",
     "infl":"the website for fans' designs"
    },
    "propone":{
     "lemma":"proporre",
     "en":"puts forward",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "progetto":{
     "lemma":"progetto",
     "en":"design, project",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piace":{
     "lemma":"piacere",
     "en":"pleases",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«se piace a 10.000 persone» = if 10,000 people like it"
    },
    "esamina":{
     "lemma":"esaminare",
     "en":"examines, reviews",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "costruiranno":{
     "lemma":"costruire",
     "en":"will build",
     "pos":"verb",
     "infl":"futuro, 3rd person plural"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"nobody",
     "pos":"pronoun"
    },
    "sa":{
     "lemma":"sapere",
     "en":"knows",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«nessuno lo sa» = nobody knows"
    },
    "sicura":{
     "lemma":"sicuro",
     "en":"certain, sure",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "andrà":{
     "lemma":"andare",
     "en":"will go",
     "pos":"verb",
     "infl":"futuro, 3rd person singular",
     "role":"«andrà bene» = will fit, will be fine"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "novità":{
     "lemma":"novità",
     "en":"something new",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb"
    },
    "apre":{
     "lemma":"aprire",
     "en":"opens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "scatola":{
     "lemma":"scatola",
     "en":"box",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "vede":{
     "lemma":"vedere",
     "en":"sees",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "nave":{
     "lemma":"nave",
     "en":"ship",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "spaziale":{
     "lemma":"spaziale",
     "en":"space (adjective)",
     "pos":"adjective",
     "infl":"singular",
     "role":"«una nave spaziale» = a spaceship"
    },
    "costruisce":{
     "lemma":"costruire",
     "en":"builds",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"-isc- verb"
    },
    "legge":{
     "lemma":"leggere",
     "en":"reads",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "storia":{
     "lemma":"storia",
     "en":"story",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "vedono":{
     "lemma":"vedere",
     "en":"see",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "costruisci":{
     "lemma":"costruire",
     "en":"you build",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    }
   },
   "phrases":[
    {
     "it":"per molti anni",
     "en":"for many years"
    },
    {
     "it":"una cosa nuova",
     "en":"something new"
    },
    {
     "it":"per la prima volta",
     "en":"for the first time"
    },
    {
     "it":"è uscito",
     "en":"it came out"
    },
    {
     "it":"un film di animazione",
     "en":"an animated film"
    },
    {
     "it":"in tutto il mondo",
     "en":"all over the world"
    },
    {
     "it":"sulla terra",
     "en":"on Earth"
    },
    {
     "it":"ci vogliono giorni",
     "en":"it takes days"
    },
    {
     "it":"a volte",
     "en":"sometimes"
    },
    {
     "it":"nessuno lo sa",
     "en":"nobody knows"
    },
    {
     "it":"andrà ancora bene",
     "en":"it will still fit"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g04",
    "title":"Vede, legge, costruisce: i verbi in -ere e -ire",
    "titleEn":"Sees, reads, builds: -ere and -ire verbs",
    "slides":[
     {"tab":"-ere, -ire","title":"Present tense endings","sub":"-ere: -o, -i, -e, -iamo, -ete, -ono. -ire: -o, -i, -e, -iamo, -ite, -ono.","columns":[{"head":"vedere","rows":[{"left":"io","it":"ved{o}"},{"left":"tu","it":"ved{i}"},{"left":"lui/lei","it":"ved{e}"},{"left":"noi","it":"ved{iamo}"},{"left":"voi","it":"ved{ete}"},{"left":"loro","it":"ved{ono}"}]},{"head":"aprire","rows":[{"left":"io","it":"apr{o}"},{"left":"tu","it":"apr{i}"},{"left":"lui/lei","it":"apr{e}"},{"left":"noi","it":"apr{iamo}"},{"left":"voi","it":"apr{ite}"},{"left":"loro","it":"apr{ono}"}]}]},
     {"tab":"-isc-","title":"Costruire: the -isc- verbs","sub":"Many -ire verbs add -isc-: costruisco, costruisci, costruisce, costruiamo, costruite, costruiscono. Also: capire, finire, preferire.","examples":[{"it":"Il bambino {apre} la scatola.","en":"The child opens the box."},{"it":"{Costruisce} la nave e {legge} la storia del film.","en":"He builds the ship and reads the film's story."},{"it":"E tu? Che cosa {costruisci}?","en":"And you? What do you build?"}],"fox":"Capisci? Capisco! The -isc- verbs are everywhere."}
    ],
    "more":["Leggere: leggo, leggi: the sound changes (hard g, soft g)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g08","title":"C'è una novità, ci sono set enormi","titleEn":"There's something new, there are huge sets","slides":[{"tab":"C'è, ci sono","title":"There is, there are","examples":[{"it":"Nel 1999 {c'è} una novità.","en":"In 1999 there's something new."},{"it":"{Ci sono} set enormi, con migliaia di pezzi.","en":"There are huge sets, with thousands of pieces."},{"it":"Oggi {ci sono} più di nove miliardi di minifigure!","en":"Today there are more than nine billion minifigures!"}]}],"more":["C'è un cinema qui vicino? = Is there a cinema near here?"]},
     "exercises":[{"id":"l5a-pk8-ce","kind":"vocab","mode":"gap","sentence":"Nel 1999 ___ una novità.","en":"In 1999 there's something new.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One thing.","explain":"C'è."},{"id":"l5a-pk8-sono","kind":"vocab","mode":"gap","sentence":"Ci ___ set enormi.","en":"There are huge sets.","answer":"sono","tags":["grammar:g08"],"hint":"Plural.","explain":"Ci sono."},{"id":"l5a-pk8-cinema","kind":"build","en":"Is there a cinema near here?","tiles":["C'è","un","cinema","qui","vicino?"],"extra":["Ci","sono"],"tags":["grammar:g08"],"hint":"One cinema.","explain":"C'è un cinema qui vicino?"}]
    },
    {
     "grammar":{"stepId":"g42","title":"Nove miliardi, 9.090 pezzi: i numeri","titleEn":"Nine billion, 9,090 pieces: numbers","slides":[{"tab":"Numeri grandi","title":"Thousands, millions, billions","sub":"mille (1.000), un milione (1.000.000), un miliardo (1.000.000.000). Plural: duemila, due milioni, due miliardi.","examples":[{"it":"Oggi ci sono più di {nove miliardi} di minifigure!","en":"Today there are more than nine billion minifigures!"},{"it":"Il Titanic ha {9.090} pezzi.","en":"The Titanic has 9,090 pieces.","note":"novemilanovanta"},{"it":"Nel {1999} c'è una novità.","en":"In 1999 there's something new."}]}],"more":["Milione and miliardo take di before a noun: un milione di persone."]},
     "exercises":[{"id":"l5a-pk42-miliardi","kind":"sounds","a":"nove miliardo","b":"nove miliardi","correct":1,"en":"nine billion","tags":["grammar:g42"],"hint":"Plural.","why":"Miliardo → miliardi.","explain":"Nove miliardi."},{"id":"l5a-pk42-mille","kind":"vocab","mode":"recall","en":"a thousand","answer":"mille","tags":["grammar:g42"],"hint":"1.000.","explain":"Mille."},{"id":"l5a-pk42-nel","kind":"vocab","mode":"gap","sentence":"___ 2014 esce il film.","en":"In 2014 the film comes out.","answer":"Nel","alt":["nel"],"tags":["grammar:g42"],"hint":"In + il.","explain":"Nel 2014."}]
    }
   ],
   "practice1":[
    {
     "id":"l5a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g04"],
     "hint":"",
     "explain":""
    },
    {
     "id":"l5a-vede",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il bambino ___ una nave. (vedere)",
     "en":"The child sees a ship.",
     "answer":"vede",
     "tags":["grammar:g04"],
     "hint":"Lui: -e.",
     "explain":"Vede."
    },
    {
     "id":"l5a-leggo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Io ___ un libro. (leggere)",
     "en":"I read a book.",
     "answer":"leggo",
     "tags":["grammar:g04"],
     "hint":"Io: -o.",
     "explain":"Leggo."
    },
    {
     "id":"l5a-costruisci",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che cosa ___ tu? (costruire)",
     "en":"What do you build?",
     "answer":"costruisci",
     "tags":["grammar:g04"],
     "hint":"-isc- + -i.",
     "explain":"Costruisci."
    },
    {
     "id":"l5a-build-apre",
     "kind":"build",
     "en":"The child opens the box.",
     "tiles":["Il","bambino","apre","la","scatola"],
     "extra":["apra","apri"],
     "tags":["grammar:g04"],
     "hint":"Lui: -e.",
     "explain":"Apre."
    },
    {
     "id":"l5a-biglietti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Due ___, per favore.",
     "en":"Two tickets, please.",
     "answer":"biglietti",
     "tags":["vocab:biglietto","phrase:cinema"],
     "hint":"Il biglietto, plural.",
     "explain":"Due biglietti."
    }
   ],
   "practice2":[
    {
     "id":"l5a-listen-vedono",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b1",
     "gapped":"Tante persone ___ il film.",
     "answer":"vedono",
     "tags":["grammar:g04","story:part2"],
     "hint":"Loro: -ono.",
     "explain":"Vedono."
    },
    {
     "id":"l5a-scatola",
     "kind":"vocab",
     "mode":"recall",
     "en":"box",
     "answer":"la scatola",
     "alt":["scatola"],
     "tags":["vocab:scatola"],
     "hint":"Il bambino apre la ___.",
     "explain":"La scatola."
    },
    {
     "id":"l5a-ora",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A che ___ comincia il film?",
     "en":"What time does the film start?",
     "answer":"ora",
     "tags":["vocab:ora","phrase:cinema"],
     "hint":"Time.",
     "explain":"A che ora?"
    }
   ],
   "makeItYours":{
    "prompt":"Il tuo fine settimana: che cosa fai?",
    "en":"Your weekend: what do you do?",
    "hints":["Write 3–4 short sentences about your weekend: what you read, watch, build or eat.","Start like this:"],
    "vocab":[
     {"group":"Verbi","it":"andrò","en":"I'll go"},
     {"group":"Verbi","it":"vedrò","en":"I'll see"},
     {"group":"Verbi","it":"costruirò","en":"I'll build"},
     {"group":"Verbi","it":"comprerò","en":"I'll buy"},
     {"group":"Verbi","it":"sarò","en":"I'll be"},
     {"group":"Verbi","it":"avrò","en":"I'll have"},
     {"group":"Dove","it":"al cinema","en":"to the cinema"},
     {"group":"Dove","it":"al mare","en":"to the seaside"},
     {"group":"Dove","it":"in montagna","en":"to the mountains"},
     {"group":"Dove","it":"a casa","en":"at home"},
     {"group":"Quando","it":"sabato","en":"on Saturday"},
     {"group":"Quando","it":"domenica","en":"on Sunday"},
     {"group":"Quando","it":"la prossima settimana","en":"next week"}
    ],
    "frames":[
     {"it":"Il sabato ___ ___.","en":"On Saturdays I … …","options":[["!leggo|read","legge|read","leggere|read"],["un libro","il giornale","un fumetto"]],"ask":["leggere, io"],"why":["io: -o, leggo."]},
     {"it":"Vedo ___.","en":"I watch …","options":[["un film","la TV","i miei amici"]]},
     {"it":"Costruisco ___.","en":"I build …","options":[["un set LEGO","una torre","una nave"]]},
     {"it":"La domenica ___ ___.","en":"On Sundays I … …","options":[["!dormo|sleep","dorme|sleep","dormono|sleep"],["tanto","poco","fino alle dieci"]],"ask":["dormire, io"],"why":["io: dormo."]},
     {"it":"I miei amici ___ a casa mia.","en":"My friends … to my place.","options":[["!vengono|come","viene|come","venite|come"]],"ask":["venire, loro"],"why":["loro: vengono."]}
    ],
    "starter":"Il sabato…",
    "minWords":12,
    "lessonWords":["leggo","vedo","costruisco","apro","dormo","film","libro","sabato","domenica"],
    "example":"Il sabato leggo un libro. La sera vedo un film con i miei amici. La domenica dormo tanto e costruisco un set LEGO!",
    "speaking":{
     "prompt":"Di' a voce: che cosa fai il fine settimana?",
     "en":"Say it out loud: what do you do at the weekend?"
    },
    "blocks":[
     {"type":"words","id":"lego/mondo@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il Millennium Falcon",
    "titleEn":"The Millennium Falcon",
    "fact":"Il Millennium Falcon, il set 75192, ha 7.541 pezzi. Dentro ci sono le stanze della nave. Ma la Torre Eiffel ha più pezzi: 10.001!",
    "factEn":"The Ultimate Collector Series Millennium Falcon, set 75192, has 7,541 pieces. Inside are the ship's rooms: open the roof and you see them all! But it isn't the biggest set: the Death Star has 9,023 pieces and the Eiffel Tower 10,001.",
    "imageId":"falcon",
    "sourceIds":["lego-biggest"],
    "kind":"artifact",
    "tags":["lego","star wars"]
   },
   "atlas":{
    "topic":"Economia e business",
    "place":"Billund e il mondo",
    "era":"1999 – oggi"
   },
   "images":[
    {
     "id":"ole-kirk",
     "src":"images/1d94c7bdba33.avif",
     "title":"Ole Kirk Christiansen, 1957.jpg",
     "creator":"LEGO History: Kristiansen or Christiansen at the Wayback Machine (archived 7 September 2015)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ole_Kirk_Christiansen,_1957.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Ole Kirk Christiansen at his desk",
     "caption":"Ole Kirk Christiansen, 1957.",
     "ratio":1.2516666666666667
    },
    {
     "id":"wooden-1940s",
     "src":"images/d657e21729ec.avif",
     "title":"History Collection of Lego House 04.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A shelf of old wooden toys: animals, vehicles and figures",
     "caption":"Wooden LEGO toys, 1940s.",
     "ratio":1.5005861664712778
    },
    {
     "id":"wooden-trains",
     "src":"images/ebb2880de4b5.avif",
     "title":"History Collection of Lego House 03.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_03.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Small wooden toy trains painted in bright colours",
     "caption":"Wooden toy trains, 1930s.",
     "ratio":1.4988290398126465
    },
    {
     "id":"wooden-bus",
     "src":"images/06a51a349881.avif",
     "title":"History Collection of Lego House 07.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_07.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A wooden toy bus, tram and train",
     "caption":"Wooden bus, tram and train, 1957.",
     "ratio":1.5005861664712778
    },
    {
     "id":"brick-1958",
     "src":"images/3ada5a2ea07c.avif",
     "title":"Danmarks Tekniske Museum - Lego bricks.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Danmarks_Tekniske_Museum_-_Lego_bricks.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Old plastic bricks in a museum display case",
     "caption":"The first bricks, 1958.",
     "ratio":1.3333333333333333
    },
    {
     "id":"patent",
     "src":"images/70c01889d0e1.avif",
     "title":"US3005282A Toy building brick (1958 filed, 1961 published) by Christiansen Godtfred Kirk - Lego brick, p.1, Fig. 1~6.png",
     "creator":"Christiansen, Godtfred Kirk",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:US3005282A_Toy_building_brick_(1958_filed,_1961_published)_by_Christiansen_Godtfred_Kirk_-_Lego_brick,_p.1,_Fig._1~6.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Patent drawings of a toy brick, seen from above, below and in section",
     "caption":"The 1958 patent.",
     "ratio":0.68046875
    },
    {
     "id":"brick-2x4",
     "src":"images/aa22feede6a9.avif",
     "title":"Lego 2x4 brick.jpg",
     "creator":"Ziongarage",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_2x4_brick.jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A single black brick with eight studs, two rows of four",
     "caption":"The classic 2×4 brick.",
     "ratio":1.191806331471136
    },
    {
     "id":"color-bricks",
     "src":"images/37acdfd2875d.avif",
     "title":"Lego Color Bricks.jpg",
     "creator":"Alan Chia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Color_Bricks.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A heap of plastic bricks in many colours and sizes",
     "caption":"Bricks of every colour.",
     "ratio":1.4935822637106184
    },
    {
     "id":"minifig-parts",
     "src":"images/225ba060b08d.avif",
     "title":"Lego minifigure legs.jpg",
     "creator":"Achim Raschka",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_minifigure_legs.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Toy figure parts laid out: heads, bodies and many different legs",
     "caption":"A figure in parts.",
     "ratio":1.833810888252149
    },
    {
     "id":"classic-space",
     "src":"images/5d5db95fd9e1.avif",
     "title":"Lego Classic Space diorama 06.jpg",
     "creator":"Joris",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Classic_Space_diorama_06.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A model space base with small astronaut figures, built from bricks",
     "caption":"A space diorama.",
     "ratio":1.4935822637106184
    },
    {
     "id":"giant-minifig",
     "src":"images/d581ef8c00bf.avif",
     "title":"Legoland Billund - Minifigure Speedway 04.jpg",
     "creator":"Kigsz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund_-_Minifigure_Speedway_04.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant toy figure in a racing outfit at a theme park",
     "caption":"A giant figure, Legoland.",
     "ratio":1.3763440860215055
    },
    {
     "id":"lego-hq",
     "src":"images/75fab7239efc.avif",
     "title":"Lego corporate headquarters 2024-08-02.jpg",
     "creator":"Quinntropy",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_corporate_headquarters_2024-08-02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A modern office building with large windows",
     "caption":"LEGO headquarters, Billund.",
     "ratio":1.7777777777777777
    },
    {
     "id":"lego-house",
     "src":"images/3791cbf6e429.avif",
     "title":"Lego House Billund.jpg",
     "creator":"MPhernambucq",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_House_Billund.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A building made of white blocks stacked like giant bricks",
     "caption":"LEGO House, Billund.",
     "ratio":1.3333333333333333
    },
    {
     "id":"snowspeeder",
     "src":"images/4b8b87f9e8c5.avif",
     "title":"LEGO Star Wars 7130 Snowspeeder (41080116380).jpg",
     "creator":"Jinko Cruz",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:LEGO_Star_Wars_7130_Snowspeeder_(41080116380).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A small spaceship set built from bricks",
     "caption":"A Star Wars set, 1999.",
     "ratio":0.75
    },
    {
     "id":"falcon",
     "src":"images/3b7adee29349.avif",
     "title":"75192 Millennium Falcon",
     "creator":"Brickset",
     "sourceUrl":"https://www.flickr.com/photos/brickset/37047098536",
     "sourceLabel":"Flickr",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0/",
     "modified":true,
     "alt":"The huge grey Millennium Falcon set from above, with its top panels open to show the rooms inside",
     "caption":"The Millennium Falcon: 7,541 pieces.",
     "ratio":1.7879948914431674
    },
    {
     "id":"movie-bus",
     "src":"images/34b01b834ef5.avif",
     "title":"London Bus with Lego Movie advert.JPG",
     "creator":"TheIntrepidTraveller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:London_Bus_with_Lego_Movie_advert.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A red London bus with a big advertisement for The LEGO Movie",
     "caption":"The LEGO Movie bus, 2014.",
     "ratio":1.3333333333333333
    },
    {
     "id":"ideas-treehouse",
     "src":"images/5f87ea658adc.avif",
     "title":"Lego ideas 21318-treehouse building 01.jpg",
     "creator":"SpiritedMichelle",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_ideas_21318-treehouse_building_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A big model treehouse half built, with loose pieces around it",
     "caption":"A fan-designed treehouse.",
     "ratio":0.75
    },
    {
     "id":"tower-munich",
     "src":"images/fd973fb8192c.avif",
     "title":"Höchster Legoturm der Welt in München 2009.JPG",
     "creator":"User:Mattes",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:H%C3%B6chster_Legoturm_der_Welt_in_M%C3%BCnchen_2009.JPG",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A very tall tower of coloured bricks in a shopping centre",
     "caption":"A record tower, Munich.",
     "ratio":0.75
    },
    {
     "id":"miniland",
     "src":"images/9f187ab1e6e9.avif",
     "title":"Miniland - Venise (Legoland).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Miniland_-_Venise_(Legoland).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Venice in miniature: canals, gondolas and palaces built from bricks",
     "caption":"Venice in bricks.",
     "ratio":1.5005861664712778
    },
    {
     "id":"legoland-1977",
     "src":"images/4dc471ac0396.avif",
     "title":"Legoland Billund, 1977 (09).jpg",
     "creator":"Bahnfrend",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Legoland_Billund,_1977_(09).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"An old photo of a small park train passing brick buildings",
     "caption":"Legoland, 1977.",
     "ratio":1.1732355637030247
    },
    {
     "id":"sets-1980s",
     "src":"images/d19769c914c3.avif",
     "title":"Lego Town Set 588 and Lego Space Set 483 (8042568664).jpg",
     "creator":"InSapphoWeTrust from Los Angeles, California, USA",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Town_Set_588_and_Lego_Space_Set_483_(8042568664).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Two boxed sets from the 1980s: a town building and a spaceship",
     "caption":"Two sets from the 1980s.",
     "ratio":1.641025641025641
    },
    {
     "id":"duplo-proto",
     "src":"images/1b29ff17f34d.avif",
     "title":"History Collection of Lego House 10.jpg",
     "creator":"Leif Jørgensen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:History_Collection_of_Lego_House_10.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Big chunky bricks, early versions of toddler bricks",
     "caption":"Big brick prototypes, 1960s.",
     "ratio":1.3305613305613306
    },
    {
     "id":"art-yoyo",
     "src":"images/1e25b0ea435f.svg",
     "title":"yoyo (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a red wooden yo-yo on a string",
     "caption":"Illustration: a yo-yo.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-truck",
     "src":"images/f58f904abe8c.svg",
     "title":"truck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden toy truck with red wheels",
     "caption":"Illustration: a toy truck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-top",
     "src":"images/b078f0c5e1ae.svg",
     "title":"top (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden spinning top",
     "caption":"Illustration: a spinning top.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-necklace",
     "src":"images/076276b9dfe8.svg",
     "title":"necklace (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a necklace of red wooden beads",
     "caption":"Illustration: wooden beads.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-duck",
     "src":"images/6ae47a03728c.svg",
     "title":"duck (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden duck on wheels, with a pull string",
     "caption":"Illustration: a wooden duck.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ladder",
     "src":"images/628816f28a21.svg",
     "title":"ladder (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a small wooden stepladder",
     "caption":"Illustration: a stepladder.",
     "ratio":1.3333333333333333
    },
    {
     "id":"art-ironing",
     "src":"images/a75e9a2dc9eb.svg",
     "title":"ironing (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of a wooden ironing board",
     "caption":"Illustration: an ironing board.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shark-minifig",
     "src":"images/b48c999e3d21.avif",
     "title":"Lego Shark 4.jpg",
     "creator":"Sahaib3005",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lego_Shark_4.jpg",
     "sourceLabel":"Wikimedia Commons",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A giant minifigure built from blue bricks, wearing a shark costume with the shark's open mouth around its smiling face, in a shop",
     "caption":"A giant minifigure.",
     "ratio":0.7501875468867217
    }
   ],
   "sources":[
    {
     "id":"historyhit",
     "label":"History Hit, «Ole Kirk Christiansen: the Danish carpenter who invented LEGO»",
     "url":"https://www.historyhit.com/ole-kirk-christiansen-the-danish-carpenter-who-invented-lego/",
     "note":"Born 1891; carpentry business in Billund from 1916; in the Depression (1932) he turned to cheap wooden goods and toys; the pull-along duck was a best seller; the name LEGO from «leg godt» (1934), chosen in a staff competition; a fire in 1942, rebuilt by 1944; in 1947 the first Danish toy maker with a plastic injection-moulding machine, which cost 30,000 kroner, more than double the previous year's profit; Automatic Binding Bricks 1949; the brick patented in January 1958."
    },
    {
     "id":"lego-history",
     "label":"The LEGO Group, «LEGO history»",
     "url":"https://www.lego.com/en-us/aboutus/lego-history",
     "note":"Founded in 1932 by Ole Kirk Christiansen in Billund; «leg godt» means «play well»; the brick in its present form launched in 1958; the company is still owned by the family."
    },
    {
     "id":"wiki-history",
     "label":"Wikipedia, «History of Lego»",
     "url":"https://en.wikipedia.org/wiki/History_of_Lego",
     "note":"Wooden piggy banks, pull toys and vehicles; leftover yo-yo parts became wheels for toy trucks; tiny stepladders and ironing boards inspired the toys; plastic injection-moulding machine 1947; Automatic Binding Bricks 1949; early bricks did not stick together well and many shipments were returned; hollow tubes added underneath in 1958 and patented; Legoland Billund opened 7 June 1968; minifigure August 1978, yellow with a smiling face until 1989; loss of £174 million in 2004; Knudstorp the first non-family CEO in 2004; the Legoland parks sold to Merlin; first licensed sets 1999 (Star Wars); The Lego Movie 2014."
    },
    {
     "id":"ccgb",
     "label":"Collectors Club of Great Britain, «Legendary LEGO reaches 65»",
     "url":"https://collectors-club-of-great-britain.co.uk/Articles/legendary-lego-reaches-65",
     "note":"Early bricks didn't lock well and shops returned them; Godtfred Kirk Christiansen added the hollow tubes; System of Play 1955; after a fire in 1960 the company stopped making wooden toys; licensing began with Star Wars in 1999."
    },
    {
     "id":"eilers",
     "label":"Søren Eilers, University of Copenhagen, «A LEGO counting problem»",
     "url":"https://web.math.ku.dk/~eilers/lego.html",
     "note":"Six 2×4 bricks of the same colour can be put together in 915,103,765 ways (computed in 2004); the older figure of 102,981,500 was wrong."
    },
    {
     "id":"lego-roleplay",
     "label":"The LEGO Group, «The history of role play» (minifigure history)",
     "url":"https://lego.com/en-gb/history/articles/f-role-play",
     "note":"1974 building figures; 1975 figures without a face; the minifigure launched in 1978, designed by Jens Nygaard Knudsen, with movable arms and legs."
    },
    {
     "id":"bricknerd",
     "label":"BrickNerd, «Behind the design: the iconic LEGO minifigure smile»",
     "url":"https://bricknerd.com/home/behind-the-design-the-iconic-lego-minifigure-smile-4-6-23",
     "note":"Jens Nygaard Knudsen designed the minifigure; an icon since 1978; the simple smile."
    },
    {
     "id":"seriousplay",
     "label":"Serious Play Pro, «How LEGO clicked: the super brand that reinvented itself»",
     "url":"https://seriousplaypro.com/2017/06/04/how-lego-clicked-the-super-brand-that-reinvented-itself/",
     "note":"In 2003 sales fell 30% and debt reached $800 million; the company had moved into clothes, jewellery, video games and theme parks; the number of pieces was cut by half, colours had grown to over 50; fans' designs get 1% of net sales; the parks were sold to Merlin; Knudstorp became CEO at 36; profits of £660 million in 2015."
    },
    {
     "id":"wiki-ideas",
     "label":"Wikipedia, «Lego Ideas»",
     "url":"https://en.wikipedia.org/wiki/Lego_Ideas",
     "note":"Began in 2008 in Japan as LEGO CUUSOO; a fan design with 10,000 supporters is reviewed by LEGO; the designer gets 1% of net sales; the first set, the Shinkai 6500 submarine, in 2011."
    },
    {
     "id":"lego-biggest",
     "label":"The LEGO Group, «The biggest LEGO sets ever made»",
     "url":"https://www.lego.com/categories/adults-welcome/article/biggest-lego-sets-ever-made",
     "note":"Piece counts: Sagrada Família 12,060; World Map over 11,000; Eiffel Tower 10,001; Titanic 9,090; Colosseum 9,036; Death Star 9,023; Millennium Falcon (Ultimate Collector Series) 7,541."
    },
    {
     "id":"ksl-movie",
     "label":"KSL / Associated Press, «The Lego Movie box office still stacking up past $400 million»",
     "url":"https://www.ksl.com/article/29271737/the-lego-movie-box-office-still-stacking-up-past-400-million-and-counting",
     "note":"The Lego Movie opened on 7 February 2014 and passed $400 million worldwide by the end of March 2014."
    },
    {
     "id":"lego-minifigs",
     "label":"The LEGO Group, «The history of LEGO minifigures»",
     "url":"https://www.lego.com/uk-ua/categories/adults-welcome/article/history-of-lego-minifigures",
     "note":"Designed by Jens Nygaard Knudsen; the first modern minifigures came in Castle, Space and Town sets (1978); yellow to represent people from anywhere in the world; the little smile and dot eyes; about 15 minifigures produced every second; more than 8,000 characters; sad or scared faces have a happy face on the other side; until 1983 only two haircuts, pigtails and a side parting."
    },
    {
     "id":"gwr-milan",
     "label":"Guinness World Records, «LEGO Italia's colossal plastic brick structure towers over previous record» (2015)",
     "url":"https://guinnessworldrecords.com/news/2015/7/lego-italia-builds-colossal-plastic-brick-structure-that-towers-past-previous-rec-386883",
     "note":"In Milan, over five days in 2015, about 18,000 builders, many of them children, built a tower of about 550,000 bricks, 35.05 m tall, beating the 34.76 m tower built in Budapest the year before."
    }
   ],
   "next":{
    "href":"/courses/lego",
    "label":"Back to the LEGO course"
   },
   "patterns":true
  }
 }
});
