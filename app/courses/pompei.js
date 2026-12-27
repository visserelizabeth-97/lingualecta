/* The lessons of the old course "Pompeii". Loaded when one of them is opened. */
LLAPP.course("pompei",{
 "mattina":{
  "journey":{
   "id":"pompei/mattina@A2",
   "lessonKey":"pompei/mattina",
   "level":"A2",
   "minutes":20,
   "title":"Una mattina a Pompei",
   "titleEn":"A Morning in Pompeii",
   "labels":{
    "hook":"Pompei, prima del 79 d.C.",
    "practice1":"Il pane, le strade e l'imperfetto",
    "practice2":"Ripasso: una giornata a Pompei"
   },
   "hook":{
    "question":"Che cosa si mangiava nei fast food dell'antica Pompei?",
    "en":"What did people eat in ancient Pompeii's fast-food shops?",
    "imageId":"thermopolium",
    "imageIds":["forum-vesuvius","forum-reconstruction"],
    "prediction":{
     "options":[{"it":"Carne, pesce, lumache e legumi","en":"Meat, fish, snails and legumes"},{"it":"Solo pane e acqua","en":"Just bread and water"},{"it":"Pizza e pasta","en":"Pizza and pasta"}],
     "answer":"Meat, fish, snails and legumes, and more: thermopolia sold legumes, nuts, bread, cakes and hot food, and bones of duck, pig, goat and fish and land snails have been found in their jars. Pizza and pasta as we know them came much later."
    },
    "warmup":[
     {"it":"il pane","en":"bread"},
     {"it":"il forno","en":"oven"},
     {"it":"la strada","en":"street, road"},
     {"it":"la fontana","en":"fountain"},
     {"it":"il bancone","en":"counter"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"neutral",
     "text":"Tip: tap any word to see what it means here. Tap the speaker to hear a sentence."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"That one had a trap or two. Your misses are saved: you can try them again right here."
    },
    "yours":{
     "expression":"pleased",
     "text":"Enough about Pompeii: now tell me about your morning. Short on ideas? Use the ready-made sentences."
    },
    "end":{
     "expression":"wink",
     "text":"One last thing before you go. It's a bit fishy."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la città e il pane",
     "title":"Benvenuti a Pompei",
     "titleEn":"Welcome to Pompeii",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Pompei {era} una città romana nel sud dell'Italia.","en":"Pompeii was a Roman town in the south of Italy."}]},{"type":"mapquiz","id":"m-where","imageId":"italy-map","prompt":"Dove si trovava Pompei? Tocca A, B o C sulla mappa.","en":"Where was Pompeii? Tap A, B or C on the map.","spots":[{"id":"palermo","label":"A","x":56,"y":76.5,"it":"in Sicilia, vicino a Palermo","en":"in Sicily, near Palermo"},{"id":"venezia","label":"B","x":48,"y":16.3,"it":"vicino a Venezia","en":"near Venice"},{"id":"pompei","label":"C","x":64.8,"y":54.8,"it":"Pompei, vicino a Napoli","en":"Pompeii, near Naples","correct":true}],"reveal":{"it":"Esatto: Pompei era in Campania, vicino a Napoli e al vulcano Vesuvio.","en":"Right: Pompeii was in Campania, near Naples and the volcano Vesuvius.","sourceId":"wiki-pompeii"}},{"type":"p","sentences":[{"id":"a2","it":"{Era} una città ricca: quando è stata distrutta, nel 79 d.C., {aveva} tra 10.000 e 20.000 abitanti.","en":"It was a wealthy town: when it was destroyed, in AD 79, it had between 10,000 and 20,000 residents."},{"id":"a3","it":"Ora scopriamo come {poteva} essere una giornata tipica a Pompei, prima dell'eruzione del vulcano.","en":"Now let's discover what a typical day in Pompeii might have been like, before the volcano erupted."}]},{"type":"image","imageId":"bakery","float":"right"},{"type":"p","sentences":[{"id":"a4","it":"La giornata {cominciava} nelle panetterie, prima dell'alba: ogni giorno i fornai {accendevano} i forni.","en":"The day began in the bakeries, before dawn: every day the bakers lit the ovens."},{"id":"a5","it":"In città c'{erano} circa trentacinque panetterie.","en":"There were about thirty-five bakeries in the town."},{"id":"a7","it":"Gli asini {giravano} le macine di pietra e {camminavano} in cerchio per ore.","en":"Donkeys turned the stone millstones and walked in circles for hours."}]},{"type":"p","sentences":[{"id":"a8","it":"Il pane {era} rotondo e diviso in spicchi, come una torta.","en":"The bread was round and divided into segments, like a cake."},{"id":"a9","it":"Lo {vendevano} nelle botteghe o su banchi di legno.","en":"They sold it in shops or at wooden stalls."}]},{"type":"hotspots","id":"h-bread","imageId":"bread-fresco","prompt":"Tocca i numeri per scoprire i dettagli del dipinto.","en":"Tap the numbers to discover the details of the painting.","spots":[{"id":"pane","x":62,"y":46,"it":"il pane","en":"the bread","note":"Round loaves, scored into segments so they were easy to break and share."},{"id":"banco","x":70,"y":75,"it":"il banco di legno","en":"the wooden stall","note":"Bread was sold in shops or from simple wooden stalls like this one."},{"id":"uomo","x":53,"y":24,"it":"l'uomo in bianco","en":"the man in white","note":"Selling, or giving it away? Experts think he may be an official handing out free bread."},{"id":"cesto","x":26,"y":30,"it":"il cesto","en":"the basket","note":"A woven basket with more bread in it."},{"id":"gente","x":17,"y":58,"it":"la gente","en":"the people","note":"Two men and a boy reach out for their loaves."}]},{"type":"p","sentences":[{"id":"a10","it":"Nella panetteria di Modesto gli archeologi hanno trovato circa ottanta pani, ancora nel forno.","en":"In the bakery of Modestus, archaeologists found about eighty loaves, still in the oven."}]},{"type":"tiles","id":"t-forno","en":"The bread was still in the oven.","tiles":["Il","pane","era","ancora","nel","forno"],"extra":["è"],"note":"«Era» is the imperfetto of essere: it describes a situation in the past."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · per strada",
     "title":"La città si sveglia",
     "titleEn":"The town wakes up",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Poi la città si {svegliava}.","en":"Then the town woke up."},{"id":"b2","it":"Le strade si {riempivano} di persone, carri e animali.","en":"The streets filled with people, carts and animals."},{"id":"b3","it":"{Erano} strette: la maggior parte {aveva} una sola corsia.","en":"They were narrow: most of them had a single lane."}]},{"type":"p","sentences":[{"id":"b4","it":"Sotto le strade non c'{erano} fogne, e spesso l'acqua {scorreva} sulla pietra.","en":"There were no sewers under the streets, and water often flowed over the stone."},{"id":"b5","it":"Per attraversare, la gente {camminava} su grandi pietre in mezzo alla strada.","en":"To cross, people walked on big stones in the middle of the road."}]},{"type":"hotspots","id":"h-street","imageId":"stepping-stones","prompt":"Esplora la strada: tocca i punti luminosi.","en":"Explore the street: tap the glowing points.","spots":[{"id":"pietre","x":50,"y":43,"it":"le pietre per attraversare","en":"the stepping stones","note":"Pedestrians crossed on them and kept their feet dry. Pompeii has 316."},{"id":"solchi","x":39,"y":54,"it":"i solchi delle ruote","en":"the wheel ruts","note":"Cart wheels passed between the stones and slowly wore grooves into the paving."},{"id":"marciapiede","x":84,"y":22,"it":"il marciapiede","en":"the pavement","note":"Pavements were high: some kerbs are over 30 cm."},{"id":"selciato","x":52,"y":85,"it":"le pietre della strada","en":"the paving stones","note":"Big blocks of lava stone. Water and rubbish often ran over them."}]},{"type":"p","sentences":[{"id":"b6","it":"A Pompei ci sono 316 pietre come queste, molte più che in qualsiasi altra città romana.","en":"In Pompeii there are 316 stones like these, far more than in any other Roman town."},{"id":"b7","it":"Con il tempo, le ruote dei carri hanno scavato solchi nella pietra.","en":"Over time, the wheels of the carts wore ruts into the stone."}]},{"type":"p","sentences":[{"id":"b8","it":"In città c'{erano} anche circa trentasei fontane pubbliche.","en":"In the town there were also about thirty-six public fountains."},{"id":"b9","it":"Lì molte persone {prendevano} l'acqua per la casa.","en":"There, many people fetched water for the house."}]},{"type":"exercise","ex":{"id":"x-recall-forno","kind":"vocab","mode":"recall","en":"the oven","answer":"il forno","alt":["forno"],"tags":["vocab:forno"],"hint":"It's in the warm-up words. It starts with f.","explain":"«Il forno»: the bakers lit the ovens every morning."}},{"type":"exercise","ex":{"id":"x-recall-fornaio","kind":"vocab","mode":"recall","en":"the baker","answer":"il fornaio","alt":["fornaio","i fornai"],"tags":["vocab:fornaio"],"hint":"Someone who works at the «forno»…","explain":"«Il fornaio» works at the «forno». Plural: i fornai."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · a mezzogiorno",
     "title":"Fast food di 2.000 anni fa",
     "titleEn":"2,000-year-old fast food shops",
     "blocks":[{"type":"imagerow","imageIds":["thermopolium-counter","thermopolium-reconstruction"]},{"type":"p","sentences":[{"id":"c1","it":"A mezzogiorno molti {avevano} fame e poco tempo.","en":"At midday many people were hungry and short of time."},{"id":"c2","it":"Allora {andavano} in un termopolio, una specie di osteria o di snack bar.","en":"So they went to a thermopolium, a kind of inn or snack bar."},{"id":"c2b","it":"{Erano} taverne antiche: lì si {potevano} comprare cibo e bevande già pronti.","en":"They were ancient taverns: there you could buy ready-made food and drink."},{"id":"c3","it":"A Pompei gli archeologi ne hanno trovati circa ottanta.","en":"In Pompeii archaeologists have found about eighty of them.","gap":{"id":"gp-pompei-mattina-A2","answer":"hanno","options":["hanno","sono","ha"]}},{"id":"c4","it":"Non {erano} posti per i ricchi: lì {mangiava} la gente comune.","en":"They weren't places for the rich: ordinary people ate there."}]},{"type":"reveal","id":"r-food","q":"Torniamo alla domanda dell'inizio: che cosa si mangiava in un termopolio?","en":"Back to the opening question: what did people eat at a thermopolium?","options":[{"it":"Pizza e patatine","en":"Pizza and chips"},{"it":"Legumi, carne, pesce e lumache","en":"Legumes, meat, fish and snails","correct":true},{"it":"Solo pane e acqua","en":"Just bread and water"}],"reveal":{"it":"Un po' di tutto: legumi, frutta secca, pane e dolci, cibi caldi, carne di anatra, maiale e capra, pesce e lumache. Niente pizza e niente patatine: i pomodori e le patate sono arrivati dall'America molti secoli dopo.","en":"A bit of everything: legumes, nuts, bread and cakes, hot food, duck, pork and goat, fish and snails. No pizza and no chips: tomatoes and potatoes came from the Americas many centuries later.","sourceId":"collector"}},{"type":"p","sentences":[{"id":"c9","it":"Da bere c'{era} vino, caldo o freddo.","en":"To drink there was wine, hot or cold."}]},{"type":"p","sentences":[{"id":"c5","it":"Molti termopoli {avevano} una struttura tipica: una grande porta aperta sulla strada e un bancone con dei buchi.","en":"Many thermopolia had a typical layout: a wide doorway open to the street and a counter with holes."},{"id":"c6","it":"Nei buchi {mettevano} grandi vasi di terracotta, i dolia, per il cibo o il vino.","en":"In the holes they set big terracotta jars, the dolia, for food or wine."},{"id":"c7","it":"In alcuni, come il termopolio di Asellina, al piano di sopra c'{erano} anche camere per gli ospiti: forse {erano} anche locande.","en":"In some, like the thermopolium of Asellina, there were guest rooms upstairs too: perhaps they were also inns."}]},{"type":"fox","line":{"expression":"wink","text":"A counter on the street and hot food in a minute. The Romans invented the drive-through, minus the car."}},{"type":"tiles","id":"t-gente","en":"Ordinary people ate on the street.","tiles":["La","gente","comune","mangiava","per","strada"],"extra":["mangiavano"],"note":"«La gente» is singular in Italian, so the verb is singular too: mangiava."},{"type":"p","sentences":[{"id":"c10","it":"Quindi duemila anni fa, a Pompei, molte persone {compravano} il pranzo per strada, proprio come oggi.","en":"So two thousand years ago, in Pompeii, many people bought their lunch on the street, just like today."}]},{"type":"more","id":"more-painting","label":"Vuoi saperne di più? Il dipinto dietro il bancone","en":"Want to know more? The painting behind the counter.","blocks":[{"type":"p","sentences":[{"id":"c8","it":"Dietro il bancone del termopolio di Vetutius Placidus c'è ancora un bel dipinto: un piccolo altare per gli dèi della casa.","en":"Behind the counter of the thermopolium of Vetutius Placidus there is still a beautiful painting: a small shrine for the gods of the house."}]},{"type":"findit","id":"f-gods","imageId":"thermopolium","title":{"it":"Incontra gli dèi di Pompei","en":"Meet the Gods of Pompeii"},"intro":[{"it":"Cerchiamo di capire meglio questo dipinto.","en":"Let's understand this painting a little better."},{"it":"Ci sono due dèi romani.","en":"Two Roman gods appear in it."},{"it":"Mercurio è il dio del commercio e dei mercanti: tiene in mano una borsa piena di soldi.","en":"Mercury is the god of trade and merchants: he is holding a bag full of money."},{"it":"Bacco è il dio del vino e della festa: accanto a lui c'è una pantera che beve da una coppa.","en":"Bacchus is the god of wine and celebration: next to him, a panther is drinking from a cup."},{"it":"Riesci a trovarli tutti e due?","en":"Can you find them both?"}],"prompt":"Tocca il dio giusto, o trascina il suo nome sul dipinto.","en":"Tap the right god, or drag his name onto the painting.","sourceId":"park-placidus","targets":[{"id":"mercurio","it":"Mercurio","en":"Mercury","clue":"Look for a bag of money.","success":{"it":"Esatto! Qui vedi Mercurio con una borsa di soldi.","en":"Correct! Here you see Mercury carrying a bag of money."},"box":[26,34,9,25]},{"id":"bacco","it":"Bacco","en":"Bacchus","clue":"Look for an animal at his feet.","success":{"it":"Esatto! Qui vedi Bacco e, accanto a lui, una pantera che beve da una coppa. La pantera era uno dei suoi animali sacri.","en":"Correct! Here you see Bacchus with, next to him, a panther drinking from a cup. The panther was one of his sacred animals."},"box":[64,33,11,28]}]}]}]
    }
   ],
   "annotations":{
    "sud":{
     "lemma":"sud",
     "en":"south",
     "pos":"noun",
     "infl":"masculine",
     "role":"«nel sud dell'Italia» = in the south of Italy"
    },
    "distrutta":{
     "lemma":"distruggere",
     "en":"destroyed",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è stata distrutta» = it was destroyed (passive)"
    },
    "scopriamo":{
     "lemma":"scoprire",
     "en":"let's discover",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"here an invitation: «ora scopriamo» = now let's discover"
    },
    "tipica":{
     "lemma":"tipico",
     "en":"typical",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "cominciava":{
     "lemma":"cominciare",
     "en":"began, used to begin",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"a daily routine, so imperfetto"
    },
    "snack":{
     "lemma":"snack bar",
     "en":"snack bar",
     "pos":"noun",
     "infl":"masculine, borrowed from English",
     "role":"«snack bar» = snack bar"
    },
    "taverne":{
     "lemma":"taverna",
     "en":"taverns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«si potevano comprare» = you could buy"
    },
    "comprare":{
     "lemma":"comprare",
     "en":"to buy",
     "pos":"verb",
     "infl":"infinitive"
    },
    "bevande":{
     "lemma":"bevanda",
     "en":"drinks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "bere":{
     "lemma":"bere",
     "en":"to drink",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«da bere» = to drink, as a drink"
    },
    "termopoli":{
     "lemma":"termopolio",
     "en":"thermopolia, snack bars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "aperta":{
     "lemma":"aprire",
     "en":"open",
     "pos":"adjective",
     "infl":"feminine singular (from the participle of aprire)",
     "role":"«aperta sulla strada» = open to the street"
    },
    "buchi":{
     "lemma":"buco",
     "en":"holes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mettevano":{
     "lemma":"mettere",
     "en":"put, used to put",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a repeated action, so imperfetto"
    },
    "asellina":{
     "lemma":"Asellina",
     "en":"Asellina",
     "pos":"proper noun",
     "role":"a woman's name: her thermopolium is on Via dell'Abbondanza"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above, upstairs",
     "pos":"adverb",
     "role":"«al piano di sopra» = upstairs"
    },
    "camere":{
     "lemma":"camera",
     "en":"rooms, bedrooms",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "locande":{
     "lemma":"locanda",
     "en":"inns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "vetutius":{
     "lemma":"Vetutius",
     "en":"Vetutius",
     "pos":"proper noun",
     "role":"part of the owner's name, Vetutius Placidus"
    },
    "placidus":{
     "lemma":"Placidus",
     "en":"Placidus",
     "pos":"proper noun"
    },
    "bel":{
     "lemma":"bello",
     "en":"beautiful",
     "pos":"adjective",
     "infl":"masculine singular, short form before a consonant"
    },
    "dèi":{
     "lemma":"dio",
     "en":"gods",
     "pos":"noun",
     "infl":"masculine plural (irregular: il dio, gli dèi)"
    },
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "qualche":{
     "lemma":"qualche",
     "en":"a few, some",
     "pos":"determiner",
     "infl":"always followed by a singular noun",
     "role":"«qualche anno» = a few years"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "prima":{
     "lemma":"prima",
     "en":"before",
     "pos":"adverb",
     "role":"«prima dell'eruzione» = before the eruption"
    },
    "dell'":{
     "lemma":"di + l'",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + la, shortened before a vowel"
    },
    "eruzione":{
     "lemma":"eruzione",
     "en":"eruption",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "d.c.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"after a year: 79 d.C. = AD 79"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"present, 3rd person singular",
     "role":"in «è cominciato» it is the auxiliary of the passato prossimo"
    },
    "mattina":{
     "lemma":"mattina",
     "en":"morning",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«è mattina presto» = it's early morning"
    },
    "presto":{
     "lemma":"presto",
     "en":"early",
     "pos":"adverb"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same form in the plural",
     "role":"subject of «dorme»"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"is sleeping, sleeps",
     "pos":"verb",
     "infl":"present, 3rd person singular"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb",
     "role":"«ancora nel forno» = still in the oven"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "panetterie":{
     "lemma":"panetteria",
     "en":"bakeries",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "lavoro":{
     "lemma":"lavoro",
     "en":"work",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"subject of «è cominciato»"
    },
    "già":{
     "lemma":"già",
     "en":"already",
     "pos":"adverb"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started, begun",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with essere",
     "role":"«è già cominciato» = has already started"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"every",
     "pos":"determiner",
     "infl":"invariable, with a singular noun",
     "role":"«ogni giorno» = every day: a signal for the imperfetto"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "i":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "fornai":{
     "lemma":"fornaio",
     "en":"bakers",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"subject of «accendevano»"
    },
    "accendevano":{
     "lemma":"accendere",
     "en":"lit, used to light",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a daily habit, so imperfetto"
    },
    "forni":{
     "lemma":"forno",
     "en":"ovens",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"object of «accendevano»"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb",
     "role":"«molto presto» = very early"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "c'":{
     "lemma":"ci",
     "en":"there",
     "pos":"particle",
     "role":"«c'erano» = there were"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«c'erano» = there were; «erano strette» = they were narrow"
    },
    "circa":{
     "lemma":"circa",
     "en":"about, roughly",
     "pos":"adverb"
    },
    "trentacinque":{
     "lemma":"trentacinque",
     "en":"thirty-five",
     "pos":"number"
    },
    "molte":{
     "lemma":"molto",
     "en":"many (of them)",
     "pos":"pronoun",
     "infl":"feminine plural, refers to «panetterie»",
     "role":"subject of «avevano»"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"describes how things were"
    },
    "anche":{
     "lemma":"anche",
     "en":"also, too",
     "pos":"adverb"
    },
    "un":{
     "lemma":"uno",
     "en":"a, an",
     "pos":"article",
     "infl":"masculine singular"
    },
    "mulino":{
     "lemma":"mulino",
     "en":"mill",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "grandi":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"plural",
     "role":"describes «macine»"
    },
    "macine":{
     "lemma":"macina",
     "en":"millstones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "di":{
     "lemma":"di",
     "en":"of, made of",
     "pos":"preposition",
     "role":"«di pietra» = made of stone"
    },
    "pietra":{
     "lemma":"pietra",
     "en":"stone",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lavica":{
     "lemma":"lavico",
     "en":"lava (adjective)",
     "pos":"adjective",
     "infl":"feminine singular, agrees with «pietra»",
     "role":"«pietra lavica» = lava stone"
    },
    "gli":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural (before a vowel, s + consonant, z)"
    },
    "asini":{
     "lemma":"asino",
     "en":"donkeys",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"subject of «giravano»"
    },
    "giravano":{
     "lemma":"girare",
     "en":"turned",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"repeated action in the past"
    },
    "le":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "camminavano":{
     "lemma":"camminare",
     "en":"walked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "cerchio":{
     "lemma":"cerchio",
     "en":"circle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in cerchio» = in a circle"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition",
     "role":"«per ore» = for hours"
    },
    "ore":{
     "lemma":"ora",
     "en":"hours",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pane":{
     "lemma":"pane",
     "en":"bread",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"a description of the past"
    },
    "rotondo":{
     "lemma":"rotondo",
     "en":"round",
     "pos":"adjective",
     "infl":"masculine singular, agrees with «pane»"
    },
    "diviso":{
     "lemma":"dividere",
     "en":"divided",
     "pos":"verb (past participle)",
     "infl":"masculine singular, used as an adjective",
     "role":"«diviso in spicchi» = divided into segments"
    },
    "spicchi":{
     "lemma":"spicchio",
     "en":"segments, wedges (like an orange)",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "come":{
     "lemma":"come",
     "en":"like, as",
     "pos":"preposition / adverb",
     "role":"«come una torta» = like a cake"
    },
    "una":{
     "lemma":"uno",
     "en":"a, an",
     "pos":"article",
     "infl":"feminine singular"
    },
    "torta":{
     "lemma":"torta",
     "en":"cake",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lo":{
     "lemma":"lo",
     "en":"it",
     "pos":"pronoun (direct object)",
     "infl":"masculine singular",
     "role":"refers back to «il pane»"
    },
    "vendevano":{
     "lemma":"vendere",
     "en":"sold, used to sell",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"subject: people in general"
    },
    "botteghe":{
     "lemma":"bottega",
     "en":"shops",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "o":{
     "lemma":"o",
     "en":"or",
     "pos":"conjunction"
    },
    "su":{
     "lemma":"su",
     "en":"on, at",
     "pos":"preposition"
    },
    "banchi":{
     "lemma":"banco",
     "en":"stalls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "legno":{
     "lemma":"legno",
     "en":"wood",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di legno» = wooden"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "panetteria":{
     "lemma":"panetteria",
     "en":"bakery",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "modesto":{
     "lemma":"Modesto",
     "en":"Modestus",
     "pos":"proper noun",
     "role":"the owner's name, from an inscription"
    },
    "archeologi":{
     "lemma":"archeologo",
     "en":"archaeologists",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"subject"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb (auxiliary)",
     "infl":"present, 3rd person plural",
     "role":"auxiliary of the passato prossimo"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with avere",
     "role":"«hanno trovato» = found, have found: one finished event"
    },
    "ottanta":{
     "lemma":"ottanta",
     "en":"eighty",
     "pos":"number"
    },
    "pani":{
     "lemma":"pane",
     "en":"loaves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "forno":{
     "lemma":"forno",
     "en":"oven",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "lì":{
     "lemma":"lì",
     "en":"there",
     "pos":"adverb"
    },
    "dal":{
     "lemma":"da + il",
     "en":"since the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«dal giorno» = since the day"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "si":{
     "lemma":"si",
     "en":"itself, themselves",
     "pos":"pronoun (reflexive)",
     "role":"part of «svegliarsi» (to wake up) and «riempirsi» (to fill up)"
    },
    "svegliava":{
     "lemma":"svegliarsi",
     "en":"woke up",
     "pos":"verb (reflexive)",
     "infl":"imperfetto, 3rd person singular",
     "role":"«si svegliava» = woke up (every morning)"
    },
    "strade":{
     "lemma":"strada",
     "en":"streets",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "riempivano":{
     "lemma":"riempirsi",
     "en":"filled up",
     "pos":"verb (reflexive)",
     "infl":"imperfetto, 3rd person plural",
     "role":"«si riempivano di» = filled with"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "carri":{
     "lemma":"carro",
     "en":"carts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "strette":{
     "lemma":"stretto",
     "en":"narrow",
     "pos":"adjective",
     "infl":"feminine plural, agrees with «strade»"
    },
    "maggior":{
     "lemma":"maggiore",
     "en":"greater",
     "pos":"adjective",
     "infl":"shortened before «parte»",
     "role":"«la maggior parte» = most of them"
    },
    "parte":{
     "lemma":"parte",
     "en":"part",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la maggior parte» = most"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la maggior parte» is singular"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola corsia» = a single lane"
    },
    "corsia":{
     "lemma":"corsia",
     "en":"lane",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"under",
     "pos":"preposition"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "fogne":{
     "lemma":"fogna",
     "en":"sewers",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "spesso":{
     "lemma":"spesso",
     "en":"often",
     "pos":"adverb",
     "role":"a signal for the imperfetto"
    },
    "l'":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"before a vowel"
    },
    "acqua":{
     "lemma":"acqua",
     "en":"water",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"subject of «scorreva»"
    },
    "scorreva":{
     "lemma":"scorrere",
     "en":"flowed, ran",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "sulla":{
     "lemma":"su + la",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "attraversare":{
     "lemma":"attraversare",
     "en":"to cross",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per attraversare» = (in order) to cross"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular (it takes a singular verb)",
     "role":"subject of «camminava»"
    },
    "camminava":{
     "lemma":"camminare",
     "en":"walked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la gente» is singular"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"middle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in mezzo a» = in the middle of"
    },
    "alla":{
     "lemma":"a + la",
     "en":"to the, of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "strada":{
     "lemma":"strada",
     "en":"street, road",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "a":{
     "lemma":"a",
     "en":"in, at, to",
     "pos":"preposition",
     "role":"«a Pompei» = in Pompeii"
    },
    "ci":{
     "lemma":"ci",
     "en":"there",
     "pos":"particle",
     "role":"«ci sono» = there are"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"present, 3rd person plural",
     "role":"«ci sono» = there are (today)"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"demonstrative",
     "infl":"feminine plural"
    },
    "più":{
     "lemma":"più",
     "en":"more",
     "pos":"adverb",
     "role":"«molte più che» = many more than"
    },
    "che":{
     "lemma":"che",
     "en":"than",
     "pos":"conjunction"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«qualsiasi altra città» = any other town"
    },
    "altra":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"time",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«con il tempo» = over time"
    },
    "ruote":{
     "lemma":"ruota",
     "en":"wheels",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"subject of «hanno scavato»"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug, worn",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with avere",
     "role":"«hanno scavato» = wore, dug"
    },
    "solchi":{
     "lemma":"solco",
     "en":"ruts, grooves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "trentasei":{
     "lemma":"trentasei",
     "en":"thirty-six",
     "pos":"number"
    },
    "fontane":{
     "lemma":"fontana",
     "en":"fountains",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "pubbliche":{
     "lemma":"pubblico",
     "en":"public",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "prendevano":{
     "lemma":"prendere",
     "en":"fetched, used to take",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a habit"
    },
    "casa":{
     "lemma":"casa",
     "en":"house, home",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lavanderie":{
     "lemma":"lavanderia",
     "en":"laundries",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "fulloniche":{
     "lemma":"fullonica",
     "en":"fullonicae, Roman laundries",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"the Latin name, used in Italian too"
    },
    "lavoratori":{
     "lemma":"lavoratore",
     "en":"workers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pulivano":{
     "lemma":"pulire",
     "en":"cleaned",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vestiti":{
     "lemma":"vestito",
     "en":"clothes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piedi":{
     "lemma":"piede",
     "en":"feet",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«con i piedi» = with their feet"
    },
    "quasi":{
     "lemma":"quasi",
     "en":"almost",
     "pos":"adverb"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"all (of them)",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "schiavi":{
     "lemma":"schiavo",
     "en":"slaves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lavoravano":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vasche":{
     "lemma":"vasca",
     "en":"tubs, basins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nell'":{
     "lemma":"in + l'",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"before a vowel"
    },
    "urina":{
     "lemma":"urina",
     "en":"urine",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "umana":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "animale":{
     "lemma":"animale",
     "en":"animal",
     "pos":"adjective",
     "infl":"singular",
     "role":"«urina umana e animale» = human and animal urine"
    },
    "raccoglievano":{
     "lemma":"raccogliere",
     "en":"collected",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vasi":{
     "lemma":"vaso",
     "en":"jars, pots",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lungo":{
     "lemma":"lungo",
     "en":"along",
     "pos":"preposition"
    },
    "marciapiedi":{
     "lemma":"marciapiede",
     "en":"pavements, sidewalks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "alti":{
     "lemma":"alto",
     "en":"high",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "media":{
     "lemma":"media",
     "en":"average",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in media» = on average"
    },
    "trenta":{
     "lemma":"trenta",
     "en":"thirty",
     "pos":"number"
    },
    "centimetri":{
     "lemma":"centimetro",
     "en":"centimetres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sulle":{
     "lemma":"su + le",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "seicento":{
     "lemma":"seicento",
     "en":"six hundred",
     "pos":"number"
    },
    "segni":{
     "lemma":"segno",
     "en":"marks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lasciati":{
     "lemma":"lasciare",
     "en":"left",
     "pos":"verb (past participle)",
     "infl":"masculine plural, agrees with «segni»",
     "role":"«lasciati dalle ruote» = left by the wheels"
    },
    "dalle":{
     "lemma":"da + le",
     "en":"by the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "studiando":{
     "lemma":"studiare",
     "en":"by studying",
     "pos":"verb",
     "infl":"gerund"
    },
    "questi":{
     "lemma":"questo",
     "en":"these",
     "pos":"demonstrative",
     "infl":"masculine plural"
    },
    "capiscono":{
     "lemma":"capire",
     "en":"understand, work out",
     "pos":"verb",
     "infl":"present, 3rd person plural"
    },
    "direzione":{
     "lemma":"direzione",
     "en":"direction",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "andavano":{
     "lemma":"andare",
     "en":"went, used to go",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "metà":{
     "lemma":"metà",
     "en":"half, middle",
     "pos":"noun",
     "infl":"feminine",
     "role":"«a metà giornata» = in the middle of the day"
    },
    "giornata":{
     "lemma":"giornata",
     "en":"day (its length)",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "molti":{
     "lemma":"molto",
     "en":"many people",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "fame":{
     "lemma":"fame",
     "en":"hunger",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«avere fame» = to be hungry"
    },
    "poco":{
     "lemma":"poco",
     "en":"little",
     "pos":"determiner",
     "infl":"masculine singular",
     "role":"«poco tempo» = little time"
    },
    "allora":{
     "lemma":"allora",
     "en":"so, then",
     "pos":"adverb"
    },
    "termopolio":{
     "lemma":"termopolio",
     "en":"thermopolium: a Roman street-food bar",
     "pos":"noun",
     "infl":"masculine singular (plural: termopoli)"
    },
    "piccolo":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "bar":{
     "lemma":"bar",
     "en":"bar",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "bancone":{
     "lemma":"bancone",
     "en":"counter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ne":{
     "lemma":"ne",
     "en":"of them",
     "pos":"pronoun (particle)",
     "role":"refers to the thermopolia: «ne hanno trovati circa ottanta» = they found about eighty of them"
    },
    "trovati":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb (past participle)",
     "infl":"masculine plural, agrees with «ne»"
    },
    "posti":{
     "lemma":"posto",
     "en":"places",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "ricchi":{
     "lemma":"ricco",
     "en":"the rich",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mangiava":{
     "lemma":"mangiare",
     "en":"ate",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la gente» is singular"
    },
    "comune":{
     "lemma":"comune",
     "en":"ordinary, common",
     "pos":"adjective",
     "infl":"singular",
     "role":"«la gente comune» = ordinary people"
    },
    "terracotta":{
     "lemma":"terracotta",
     "en":"terracotta",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di terracotta» = made of terracotta"
    },
    "dolia":{
     "lemma":"dolium",
     "en":"dolia, big storage jars (Latin word)",
     "pos":"noun",
     "infl":"plural"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vino":{
     "lemma":"vino",
     "en":"wine",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sul":{
     "lemma":"su + il",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "dipinti":{
     "lemma":"dipinto",
     "en":"paintings",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "colorati":{
     "lemma":"colorato",
     "en":"colourful",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "anatre":{
     "lemma":"anatra",
     "en":"ducks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gallo":{
     "lemma":"gallo",
     "en":"rooster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cane":{
     "lemma":"cane",
     "en":"dog",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "al":{
     "lemma":"a + il",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«al guinzaglio» = on a lead"
    },
    "guinzaglio":{
     "lemma":"guinzaglio",
     "en":"lead, leash",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "pubblicità":{
     "lemma":"pubblicità",
     "en":"advert, advertising",
     "pos":"noun",
     "infl":"feminine, invariable"
    },
    "mostravano":{
     "lemma":"mostrare",
     "en":"showed",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vendita":{
     "lemma":"vendita",
     "en":"sale",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in vendita» = on sale"
    },
    "vaso":{
     "lemma":"vaso",
     "en":"jar",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fave":{
     "lemma":"fava",
     "en":"fava beans",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "macinate":{
     "lemma":"macinare",
     "en":"ground",
     "pos":"verb (past participle)",
     "infl":"feminine plural, agrees with «fave»"
    },
    "servivano":{
     "lemma":"servire",
     "en":"were used (to), served (to)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«servivano a cambiare» = were used to change"
    },
    "cambiare":{
     "lemma":"cambiare",
     "en":"to change",
     "pos":"verb",
     "infl":"infinitive"
    },
    "sapore":{
     "lemma":"sapore",
     "en":"taste, flavour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quindi":{
     "lemma":"quindi",
     "en":"so",
     "pos":"conjunction"
    },
    "sì":{
     "lemma":"sì",
     "en":"yes",
     "pos":"adverb"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fa":{
     "lemma":"fa",
     "en":"ago",
     "pos":"adverb",
     "role":"«duemila anni fa» = two thousand years ago"
    },
    "compravano":{
     "lemma":"comprare",
     "en":"bought, used to buy",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pranzo":{
     "lemma":"pranzo",
     "en":"lunch",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "proprio":{
     "lemma":"proprio",
     "en":"just, exactly",
     "pos":"adverb",
     "role":"«proprio come oggi» = just like today"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    }
   },
   "phrases":[
    {
     "it":"è mattina presto",
     "en":"it's early morning"
    },
    {
     "it":"ogni giorno",
     "en":"every day",
     "note":"a signal for the imperfetto"
    },
    {
     "it":"molto presto",
     "en":"very early"
    },
    {
     "it":"pietra lavica",
     "en":"lava stone"
    },
    {
     "it":"in cerchio",
     "en":"in a circle"
    },
    {
     "it":"per ore",
     "en":"for hours"
    },
    {
     "it":"di legno",
     "en":"wooden"
    },
    {
     "it":"ancora nel forno",
     "en":"still in the oven"
    },
    {
     "it":"la maggior parte",
     "en":"most (of them)"
    },
    {
     "it":"una sola corsia",
     "en":"a single lane"
    },
    {
     "it":"in mezzo alla strada",
     "en":"in the middle of the road"
    },
    {
     "it":"con il tempo",
     "en":"over time"
    },
    {
     "it":"in media",
     "en":"on average"
    },
    {
     "it":"a metà giornata",
     "en":"in the middle of the day"
    },
    {
     "it":"avevano fame",
     "en":"were hungry",
     "note":"avere fame = to be hungry"
    },
    {
     "it":"la gente comune",
     "en":"ordinary people"
    },
    {
     "it":"al guinzaglio",
     "en":"on a lead"
    },
    {
     "it":"in vendita",
     "en":"on sale"
    },
    {
     "it":"duemila anni fa",
     "en":"two thousand years ago"
    },
    {
     "it":"proprio come oggi",
     "en":"just like today"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g14",
    "title":"L'imperfetto: com'era la vita",
    "titleEn":"The imperfect: what life was like",
    "slides":[
     {"tab":"Quando si usa","text":"Use the imperfetto to describe how things were and what people used to do again and again: habits, descriptions, the background of a story.","signals":["ogni giorno","di solito","sempre","spesso","mentre"],"examples":[{"it":"Ogni giorno i fornai {accendevano} i forni.","en":"Every day the bakers lit the ovens.","note":"a habit"},{"it":"Le strade {erano} strette.","en":"The streets were narrow.","note":"a description"},{"it":"Molti {avevano} fame e poco tempo.","en":"Many people were hungry and short of time.","note":"a situation"}],"fox":"A handy test: if you could add «ogni giorno» or «di solito» to the sentence, you probably want the imperfetto."},
     {"tab":"Le forme","title":"How to form the imperfetto","sub":"Come si forma l'imperfetto: take the verb, drop -re, and add the endings. Essere is irregular.","columns":[{"head":"girare","rows":[{"left":"io","it":"gir{avo}"},{"left":"tu","it":"gir{avi}"},{"left":"lui/lei","it":"gir{ava}"},{"left":"noi","it":"gir{avamo}"},{"left":"voi","it":"gir{avate}"},{"left":"loro","it":"gir{avano}"}]},{"head":"accendere","rows":[{"left":"io","it":"accend{evo}"},{"left":"tu","it":"accend{evi}"},{"left":"lui/lei","it":"accend{eva}"},{"left":"noi","it":"accend{evamo}"},{"left":"voi","it":"accend{evate}"},{"left":"loro","it":"accend{evano}"}]},{"head":"pulire","rows":[{"left":"io","it":"pul{ivo}"},{"left":"tu","it":"pul{ivi}"},{"left":"lui/lei","it":"pul{iva}"},{"left":"noi","it":"pul{ivamo}"},{"left":"voi","it":"pul{ivate}"},{"left":"loro","it":"pul{ivano}"}]},{"head":"essere","tag":"irregular","accent":true,"rows":[{"left":"io","it":"{ero}"},{"left":"tu","it":"{eri}"},{"left":"lui/lei","it":"{era}"},{"left":"noi","it":"{eravamo}"},{"left":"voi","it":"{eravate}"},{"left":"loro","it":"{erano}"}]}]}
    ],
    "more":["The endings are the same for every person in all three groups: -avo, -evo, -ivo for «io», and so on.","Essere is the main irregular verb. Fare and dire use their old Latin stems: facevo, dicevo.","Use the passato prossimo for single, finished events, often with a date: «Nel 2020 hanno scavato un termopolio».","In a story, the imperfetto sets the scene and the passato prossimo moves the action forward."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g01","title":"Una strada, tante strade: il plurale","titleEn":"One street, many streets: plurals","slides":[{"tab":"Le regole","title":"Nouns change their last vowel","sub":"Il plurale dei nomi: -o → -i, -a → -e, -e → -i.","columns":[{"head":"-o → -i","rows":[{"it":"il forn{o} → i forn{i}"},{"it":"il vas{o} → i vas{i}"}]},{"head":"-a → -e","rows":[{"it":"la strad{a} → le strad{e}"},{"it":"la pietr{a} → le pietr{e}"}]},{"head":"-e → -i","rows":[{"it":"il pan{e} → i pan{i}"},{"it":"l'animal{e} → gli animal{i}"}]}]},{"tab":"Nella storia","examples":[{"it":"Ogni giorno i fornai accendevano i {forni}.","en":"Every day the bakers lit the ovens.","note":"forno → forni"},{"it":"Le {strade} si riempivano di persone, carri e animali.","en":"The streets filled with people, carts and animals.","note":"strada → strade"},{"it":"Gli archeologi hanno trovato circa ottanta {pani}.","en":"The archaeologists found about eighty loaves.","note":"pane → pani"}],"fox":"Words ending in an accent or a consonant don't change: un caffè, due caffè; un bar, due bar."}],"more":["Most -ca and -ga words add an h: la panca → le panche, il lago → i laghi.","Uomo is irregular: un uomo, due uomini."]},
     "exercises":[{"id":"pk1-forno","kind":"vocab","mode":"gap","sentence":"I fornai accendevano i ___ (forno).","en":"The bakers lit the ovens.","answer":"forni","tags":["grammar:g01"],"hint":"-o → -i.","explain":"Forno → forni."},{"id":"pk1-fontana","kind":"vocab","mode":"gap","sentence":"In città c'erano circa trentasei ___ (fontana) pubbliche.","en":"In the town there were about thirty-six public fountains.","answer":"fontane","tags":["grammar:g01"],"hint":"-a → -e.","explain":"Fontana → fontane."},{"id":"pk1-carro","kind":"build","en":"The wheels of the carts dug grooves.","tiles":["Le","ruote","dei","carri","hanno","scavato","solchi"],"extra":["carro"],"tags":["grammar:g01"],"hint":"Many carts: carro → ?","explain":"Carro → carri, ruota → ruote."},{"id":"pk1-pane","kind":"vocab","mode":"gap","sentence":"Hanno trovato ottanta ___ (pane) nel forno.","en":"They found eighty loaves in the oven.","answer":"pani","tags":["grammar:g01"],"hint":"-e → -i.","explain":"Pane → pani."}]
    },
    {
     "grammar":{"stepId":"g08","title":"C'è e ci sono: che cosa c'è a Pompei?","titleEn":"There is and there are: what's in Pompeii?","slides":[{"tab":"Le forme","title":"C'è + one thing, ci sono + many","sub":"C'è e ci sono: say what exists or what you find in a place.","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"more than one","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Dietro il bancone {c'è} ancora un bel dipinto.","en":"Behind the counter there's still a beautiful painting."},{"it":"A Pompei {ci sono} 316 pietre come queste.","en":"In Pompeii there are 316 stones like these."}]},{"tab":"Ieri e oggi","title":"In the past: c'era, c'erano","sub":"The story describes the past, so it uses the imperfetto: c'era, c'erano.","examples":[{"it":"In città {c'erano} circa trentacinque panetterie.","en":"In the town there were about thirty-five bakeries."},{"it":"Da bere {c'era} vino, caldo o freddo.","en":"To drink there was wine, hot or cold."}],"fox":"At a bar: «C'è un tavolo libero?» Is there a free table? A question you'll use all the time."}],"more":["Questions: «C'è un bagno?» «Ci sono posti liberi?»","Negative: «Non c'è pane», «Non ci sono fogne»."]},
     "exercises":[{"id":"pk8-pietre","kind":"vocab","mode":"gap","sentence":"A Pompei ___ 316 pietre per attraversare.","en":"In Pompeii there are 316 stepping stones.","answer":"ci sono","tags":["grammar:g08"],"hint":"Many stones: plural.","explain":"Plural: ci sono."},{"id":"pk8-dipinto","kind":"vocab","mode":"gap","sentence":"Dietro il bancone ___ ancora un bel dipinto.","en":"Behind the counter there's still a beautiful painting.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One painting: singular.","explain":"Singular: c'è."},{"id":"pk8-tavolo","kind":"build","en":"Is there a free table?","tiles":["C'è","un","tavolo","libero?"],"extra":["ci sono"],"tags":["grammar:g08"],"hint":"One table.","explain":"One table: c'è."},{"id":"pk8-sounds","kind":"sounds","a":"In città c'erano circa trentasei fontane.","b":"In città c'era circa trentasei fontane.","correct":0,"en":"In the town there were about thirty-six fountains.","tags":["grammar:g08"],"hint":"Thirty-six fountains: one or many?","why":"Many fountains, so the plural «c'erano».","explain":"Plural: c'erano."}]
    },
    {
     "grammar":{"stepId":"g07","title":"Nel forno, sulla pietra: le preposizioni articolate","titleEn":"In the oven, on the stone: prepositions + the","slides":[{"tab":"Le forme","title":"A preposition joins the article","sub":"Le preposizioni articolate: a, da, di, in, su + il, la, le… become one word.","columns":[{"head":"+ il","rows":[{"it":"in → {nel}"},{"it":"su → {sul}"},{"it":"di → {del}"}]},{"head":"+ la","rows":[{"it":"in → {nella}"},{"it":"su → {sulla}"},{"it":"di → {della}"}]},{"head":"+ le / i","rows":[{"it":"in → {nelle}"},{"it":"di → {dei}"},{"it":"a → {ai}"}]}]},{"tab":"Nella storia","examples":[{"it":"La giornata cominciava {nelle} panetterie.","en":"The day began in the bakeries.","note":"in + le"},{"it":"Spesso l'acqua scorreva {sulla} pietra.","en":"Water often ran over the stone.","note":"su + la"},{"it":"Le ruote {dei} carri hanno scavato solchi.","en":"The wheels of the carts dug grooves.","note":"di + i"}],"fox":"Con and per usually stay apart: con il pane, per la casa."}],"more":["Before a vowel: nell'acqua, all'alba, dell'Italia.","Before s + consonant or z: nello, dello, allo, sullo."]},
     "exercises":[{"id":"pk7-forno","kind":"vocab","mode":"gap","sentence":"Ottanta pani erano ancora ___ forno. (in + il)","en":"Eighty loaves were still in the oven.","answer":"nel","tags":["grammar:g07"],"hint":"In + il.","explain":"In + il = nel."},{"id":"pk7-pietra","kind":"vocab","mode":"gap","sentence":"L'acqua scorreva ___ pietra. (su + la)","en":"The water ran over the stone.","answer":"sulla","tags":["grammar:g07"],"hint":"Su + la.","explain":"Su + la = sulla."},{"id":"pk7-carri","kind":"build","en":"The wheels of the carts","tiles":["Le","ruote","dei","carri"],"extra":["di","i"],"tags":["grammar:g07"],"hint":"Di + i becomes one word.","explain":"Di + i = dei."},{"id":"pk7-panetterie","kind":"vocab","mode":"gap","sentence":"La giornata cominciava ___ panetterie. (in + le)","en":"The day began in the bakeries.","answer":"nelle","tags":["grammar:g07"],"hint":"In + le.","explain":"In + le = nelle."}]
    },
    {
     "grammar":{"stepId":"g48","title":"Dei vasi, del vino: some","titleEn":"Some jars, some wine: the partitive","slides":[{"tab":"Le forme","title":"Di + the article means «some»","sub":"Il partitivo: del, della, dello, dell' for things you can't count; dei, degli, delle for plurals.","columns":[{"head":"uncountable","rows":[{"it":"{del} pane"},{"it":"{del} vino"},{"it":"{dell'}acqua"}]},{"head":"plural","rows":[{"it":"{dei} buchi"},{"it":"{degli} ospiti"},{"it":"{delle} camere"}]}]},{"tab":"Nella storia","examples":[{"it":"Un bancone con {dei} buchi.","en":"A counter with some holes."},{"it":"Posso avere {del} pane, per favore?","en":"Can I have some bread, please?","note":"at the bakery"}],"fox":"In a negative sentence, drop it: «Non ho pane». And «un po' di» works too: un po' di vino."}],"more":["Del vino = some wine; dei vasi = some jars.","Questions: «C'è del pane?» «Avete dei panini?»"]},
     "exercises":[{"id":"pk48-buchi","kind":"vocab","mode":"gap","sentence":"Il bancone aveva ___ buchi per i vasi.","en":"The counter had some holes for the jars.","answer":"dei","tags":["grammar:g48"],"hint":"Buchi: masculine plural.","explain":"Di + i = dei."},{"id":"pk48-pane","kind":"build","en":"Can I have some bread, please?","tiles":["Posso","avere","del","pane,","per","favore?"],"extra":["della"],"tags":["grammar:g48"],"hint":"Pane is masculine.","explain":"Di + il = del pane."},{"id":"pk48-acqua","kind":"vocab","mode":"gap","sentence":"Alla fontana prendevano ___ acqua.","en":"At the fountain they took some water.","answer":"dell'","tags":["grammar:g48"],"hint":"Acqua starts with a vowel.","explain":"Di + l' = dell'acqua."},{"id":"pk48-vasi","kind":"vocab","mode":"gap","sentence":"Nei buchi mettevano ___ vasi di terracotta.","en":"In the holes they put some terracotta jars.","answer":"dei","tags":["grammar:g48"],"hint":"Vasi: masculine plural.","explain":"Dei vasi."}]
    }
   ],
   "practice1":[
    {
     "id":"x-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":""
    },
    {
     "id":"x-build-forni",
     "kind":"build",
     "en":"Every day the bakers lit the ovens.",
     "tiles":["Ogni","giorno","i","fornai","accendevano","i","forni"],
     "extra":["hanno acceso"],
     "tags":["grammar:g14"],
     "hint":"A daily habit: which form fits, imperfetto or passato prossimo?",
     "explain":"«Ogni giorno» describes a habit, so the verb is in the imperfetto: accendevano."
    },
    {
     "id":"x-form-andare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Da bambino, ogni estate ___ (andare) al mare con i miei nonni.",
     "en":"As a child, every summer I used to go to the seaside with my grandparents.",
     "answer":"andavo",
     "tags":["grammar:g14"],
     "hint":"Io + imperfetto of andare: and- + -avo.",
     "explain":"«Ogni estate» is a habit, so: andavo."
    },
    {
     "id":"x-form-essere",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A Pompei le strade ___ (essere) strette e piene di gente.",
     "en":"In Pompeii the streets were narrow and full of people.",
     "answer":"erano",
     "tags":["grammar:g14"],
     "hint":"Essere is irregular: ero, eri, era… and for «loro»?",
     "explain":"A description in the past: le strade erano strette."
    },
    {
     "id":"x-form-lavorare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"I fornai ___ (lavorare) di notte, quando tutti dormivano.",
     "en":"The bakers worked at night, while everyone was asleep.",
     "answer":"lavoravano",
     "tags":["grammar:g14"],
     "hint":"Loro + imperfetto: lavor- + -avano.",
     "explain":"A repeated action in the past: lavoravano."
    }
   ],
   "practice2":[
    {
     "id":"x-sounds-1",
     "kind":"sounds",
     "a":"Ogni giorno la gente comprava il pane in panetteria.",
     "b":"Ogni giorno la gente ha comprato il pane in panetteria.",
     "correct":0,
     "en":"Every day people bought bread at the bakery.",
     "tags":["grammar:g14"],
     "hint":"«Ogni giorno»: once, or again and again?",
     "why":"«Ogni giorno» describes a habit, so the imperfetto «comprava» sounds right.",
     "explain":"Habits take the imperfetto."
    },
    {
     "id":"x-sounds-2",
     "kind":"sounds",
     "a":"Nel 2020 gli archeologi scavavano un termopolio intero.",
     "b":"Nel 2020 gli archeologi hanno scavato un termopolio intero.",
     "correct":1,
     "en":"In 2020 archaeologists excavated a whole thermopolium.",
     "tags":["grammar:g14","grammar:g15"],
     "hint":"A single event with a date…",
     "why":"This happened once, in 2020, and it's finished: that's the passato prossimo, «hanno scavato».",
     "explain":"Single finished events take the passato prossimo."
    },
    {
     "id":"x-build-bambino",
     "kind":"build",
     "en":"When I was a child, I played in the street.",
     "tiles":["Quando","ero","bambino,","giocavo","per","strada"],
     "extra":["ho giocato"],
     "tags":["grammar:g14"],
     "hint":"Childhood habits and descriptions: imperfetto for both verbs.",
     "explain":"«Ero bambino» describes, «giocavo» is a habit: both imperfetto."
    },
    {
     "id":"x-form-girare",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mentre gli asini ___ (girare) le macine, il fornaio preparava il pane.",
     "en":"While the donkeys turned the millstones, the baker prepared the bread.",
     "answer":"giravano",
     "tags":["grammar:g14"],
     "hint":"«Mentre» + an action in progress: loro form of girare.",
     "explain":"«Mentre» introduces an ongoing action: giravano."
    },
    {
     "id":"x-explore-thermo",
     "kind":"explore",
     "imageId":"thermopolium-counter",
     "prompt":"Trascina ogni parola sul dettaglio giusto, o tocca una parola e poi un numero.",
     "en":"Drag each word onto the right detail, or tap a word and then a number.",
     "spots":[{"id":"bancone","x":24,"y":70,"it":"il bancone"},{"id":"vaso","x":58,"y":82,"it":"il vaso"},{"id":"dipinto","x":16,"y":40,"it":"il dipinto"}],
     "tags":["vocab:bancone","vocab:vaso"],
     "hint":"The jars are set into the counter, so you only see round openings.",
     "explain":"The counter is the long marble block, the round openings are the tops of the jars set into it, and the painting on the wall is the bar's household shrine."
    },
    {
     "id":"x-chat",
     "kind":"chat",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"x-chat","turns":[{"fox":{"it":"Ciao! Dimmi: che cosa facevano i fornai ogni giorno a Pompei?","en":"Hi! Tell me: what did the bakers do every day in Pompeii?"},"pick":{"before":"Ogni giorno ","after":" i forni.","words":[{"it":"accendevano"},{"it":"hanno acceso","why":"«Ogni giorno» is a habit: use the imperfetto."},{"it":"accendono","why":"That's the present; the story is in the past."}],"en":"Every day they lit the ovens."}},{"fox":{"it":"E com'erano le strade?","en":"And what were the streets like?"},"pick":{"before":"Le strade ","after":" strette e piene di gente.","words":[{"it":"erano"},{"it":"sono","why":"That's the present; the story is in the past."},{"it":"hanno","why":"We describe with «essere»: erano."}],"en":"The streets were narrow and full of people."}},{"fox":{"it":"Mentre gli asini giravano le macine, che cosa faceva il fornaio?","en":"While the donkeys turned the millstones, what was the baker doing?"},"pick":{"before":"Il fornaio ","after":" il pane.","words":[{"it":"preparava"},{"it":"preparò","why":"«Mentre» sets an ongoing background: imperfetto."},{"it":"prepara","why":"That's the present; the story is in the past."}],"en":"The baker was preparing the bread."}}],"end":{"it":"Esatto: così si descrive la vita di ogni giorno.","en":"Exactly: that's how you describe everyday life."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa hai fatto stamattina?",
    "en":"What did you do this morning?",
    "hints":["Tell your morning step by step: when you woke up, what you had for breakfast, where you went and how. For finished actions use the passato prossimo (ho mangiato, sono andato/a); to describe how things were, use the imperfetto, like in the story (ero stanco/a, c'era il sole).","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Quando","it":"stamattina","en":"this morning"},
     {"group":"Quando","it":"presto","en":"early"},
     {"group":"Quando","it":"tardi","en":"late"},
     {"group":"Quando","it":"prima","en":"first, before"},
     {"group":"Quando","it":"poi","en":"then"},
     {"group":"Quando","it":"dopo","en":"afterwards"},
     {"group":"Quando","it":"alle otto","en":"at eight o'clock"},
     {"group":"Quando","it":"a mezzogiorno","en":"at midday"},
     {"group":"Che cosa hai fatto","it":"mi sono svegliato/a","en":"I woke up"},
     {"group":"Che cosa hai fatto","it":"mi sono alzato/a","en":"I got up"},
     {"group":"Che cosa hai fatto","it":"ho fatto la doccia","en":"I had a shower"},
     {"group":"Che cosa hai fatto","it":"ho fatto colazione","en":"I had breakfast"},
     {"group":"Che cosa hai fatto","it":"ho bevuto","en":"I drank"},
     {"group":"Che cosa hai fatto","it":"ho mangiato","en":"I ate"},
     {"group":"Che cosa hai fatto","it":"sono uscito/a di casa","en":"I left the house"},
     {"group":"Che cosa hai fatto","it":"sono andato/a","en":"I went"},
     {"group":"Che cosa hai fatto","it":"ho preso l'autobus","en":"I took the bus"},
     {"group":"Che cosa hai fatto","it":"ho lavorato","en":"I worked"},
     {"group":"Che cosa hai fatto","it":"ho studiato","en":"I studied"},
     {"group":"Com'era","it":"ero stanco/a","en":"I was tired"},
     {"group":"Com'era","it":"avevo fame","en":"I was hungry"},
     {"group":"Com'era","it":"c'era il sole","en":"it was sunny"},
     {"group":"Com'era","it":"faceva freddo","en":"it was cold"},
     {"group":"Cibo","it":"un caffè","en":"a coffee"},
     {"group":"Cibo","it":"un cappuccino","en":"a cappuccino"},
     {"group":"Cibo","it":"un cornetto","en":"a croissant"},
     {"group":"Cibo","it":"pane e marmellata","en":"bread and jam"},
     {"group":"Cibo","it":"uno yogurt","en":"a yoghurt"},
     {"group":"Cibo","it":"un panino","en":"a sandwich"}
    ],
    "frames":[
     {"it":"Stamattina mi sono ___ alle ___.","en":"This morning I woke up at …","options":[["svegliato","svegliata"],["sei","sette","otto","nove","dieci"]]},
     {"it":"Ero ___ e avevo ___.","en":"I was … and I was … (hungry, sleepy…)","options":[["stanco","stanca","contento","contenta","di buon umore"],["fame","sonno","freddo","fretta"]]},
     {"it":"Ho fatto colazione con ___ e ___.","en":"I had breakfast with … and …","options":[["un caffè","un cappuccino","un tè","un succo d'arancia"],["un cornetto","pane e marmellata","uno yogurt","dei biscotti"]]},
     {"it":"Poi ho fatto ___.","en":"Then I had / did …","options":[["la doccia","una passeggiata","ginnastica","i compiti"]]},
     {"it":"Alle ___ sono ___ di casa.","en":"At … I left the house.","options":[["sette","otto","nove","dieci"],["uscito","uscita"]]},
     {"it":"Sono ___ ___ ___.","en":"I went … (where) … (how).","options":[["andato","andata"],["al lavoro","a scuola","all'università","al mercato"],["in autobus","in bicicletta","in macchina","in treno","a piedi"]]},
     {"it":"Fuori c'era ___.","en":"Outside there was …","options":[["il sole","molto traffico","tanta gente","un bel silenzio"]]},
     {"it":"A mezzogiorno ho mangiato ___, proprio come a Pompei!","en":"At midday I ate …, just like in Pompeii!","options":[["un panino","una pizza al taglio","un'insalata","della pasta"]]}
    ],
    "starter":"Stamattina mi sono svegliato/a alle…",
    "minWords":20,
    "lessonWords":["colazione","caffè","cappuccino","cornetto","pane","marmellata","latte","yogurt","panino","doccia","casa","lavoro","scuola","autobus","bicicletta","strada","fame","sole","mattina","mezzogiorno"],
    "example":"Stamattina mi sono svegliato alle sette. Ero ancora stanco, ma ho fatto la doccia e poi ho fatto colazione con un caffè e un cornetto. Alle otto sono uscito di casa: fuori c'era il sole, quindi sono andato al lavoro in bicicletta. A mezzogiorno ho mangiato un panino per strada, proprio come a Pompei!",
    "speaking":{
     "prompt":"Racconta a voce la tua mattina: che cosa hai fatto e che cosa hai mangiato?",
     "en":"Tell your morning out loud: what did you do and what did you eat?"
    },
    "blocks":[
     {"type":"words","id":"pompei/mattina@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il ketchup dei Romani",
    "titleEn":"The Romans' ketchup",
    "fact":"I Romani amavano il garum, una salsa di pesce fermentato. A Pompei il produttore più famoso era Aulo Umbricio Scauro. Sul pavimento di casa sua c'era un mosaico con quattro vasi e scritte come «il miglior liquamen, dalla bottega di Scauro»: una pubblicità all'ingresso! Il suo nome è su quasi un terzo dei vasi di salsa di pesce trovati a Pompei ed Ercolano.",
    "factEn":"The Romans loved garum, a fermented fish sauce. Pompeii's best-known maker was Aulus Umbricius Scaurus. The floor of his house had a mosaic of four jars with labels such as “the best liquamen, from the shop of Scaurus”: an advert right in the entrance! His name appears on almost a third of the fish-sauce jars found in Pompeii and Herculaneum.",
    "imageId":"garum-mosaic",
    "sourceIds":["scaurus"],
    "kind":"fact",
    "tags":["pompeii","food"]
   },
   "atlas":{
    "topic":"Cibo e vita quotidiana",
    "place":"Pompei, casa di Aulo Umbricio Scauro",
    "era":"I secolo d.C., prima del 79"
   },
   "images":[
    {
     "id":"italy-map",
     "src":"images/6f62a348ff29.avif",
     "title":"File:Italy relief location map.jpg",
     "creator":"Eric Gaba (Sting) and NordNordWest",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Italy_relief_location_map.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Relief map of Italy with the seas around it, the islands of Sicily and Sardinia, and lines of latitude and longitude",
     "caption":"Italy.",
     "ratio":0.7959969207082371
    },
    {
     "id":"thermopolium-counter",
     "src":"images/290e08a3ca1a.avif",
     "title":"File:Thermopolium of Vetutius Placidus opening directly onto the south side of the Via dell'Abbondanza, Pompeii (15042641332).jpg",
     "creator":"Carole Raddato",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Thermopolium_of_Vetutius_Placidus_opening_directly_onto_the_south_side_of_the_Via_dell%27Abbondanza,_Pompeii_(15042641332).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"An L-shaped marble counter with round holes for jars, and a painted shrine on the wall behind it",
     "caption":"A thermopolium counter.",
     "ratio":1.509433962264151
    },
    {
     "id":"forum-vesuvius",
     "src":"images/15e5f99bb491.avif",
     "title":"View of Pompeii and Mount Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruined forum of Pompeii, with broken columns, brick arches and the steps of a temple, and Mount Vesuvius rising behind under a clear sky",
     "caption":"Pompeii and Vesuvius.",
     "ratio":1.5005861664712778
    },
    {
     "id":"forum-reconstruction",
     "src":"images/f6e03406e84f.avif",
     "title":"Reconstruction of Pompeii",
     "creator":"Luca, made with AI",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"An imagined view of the same forum in Roman times: a busy square with market stalls, people in tunics and togas, a painted temple and Vesuvius behind with a thin plume of smoke",
     "caption":"Illustration: Pompeii before 79 AD (AI).",
     "ratio":1.5005861664712778
    },
    {
     "id":"thermopolium-reconstruction",
     "src":"images/fdc3d919d599.avif",
     "title":"Historical reconstruction at the thermopolium of Vetutius Placidus",
     "creator":"Giuseppe Ciaramella",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "permission":"Photo courtesy of Giuseppe Ciaramella. Historical reconstruction.",
     "alt":"Two men in Roman tunics stand behind the same marble counter, laid out with vegetables, figs, artichokes, onions and small bowls of spices",
     "caption":"The counter, reconstructed.",
     "ratio":1.3333333333333333
    },
    {
     "id":"thermopolium",
     "src":"images/ab2327542884.avif",
     "title":"File:Thermopolium Lucius Vetutius Placidus Pompeii.jpg",
     "creator":"Jebulon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Thermopolium_Lucius_Vetutius_Placidus_Pompeii.jpg",
     "license":"CC0 1.0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A white counter with a round opening for a jar, in front of a wall painted with a small temple front, figures with offerings and two snakes",
     "caption":"A thermopolium.",
     "ratio":1.5023474178403755
    },
    {
     "id":"bakery",
     "src":"images/d2b663eb0e18.avif",
     "title":"File:The Pistrinum (bakery) on Vicolo Storto (Reg VII, Ins 2, 22) belonging to N. Popidius Priscus, Pompeii (14856682197).jpg",
     "creator":"Carole Raddato",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:The_Pistrinum_(bakery)_on_Vicolo_Storto_(Reg_VII,_Ins_2,_22)_belonging_to_N._Popidius_Priscus,_Pompeii_(14856682197).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Ruins of a bakery in Pompeii: a brick oven with an arched mouth and several hourglass-shaped millstones of dark lava stone",
     "caption":"A bakery: oven and millstones.",
     "ratio":1.509433962264151
    },
    {
     "id":"bread-fresco",
     "src":"images/3d037c88ded2.avif",
     "title":"File:Sale bread MAN Napoli Inv9071 n01.jpg",
     "creator":"Marie-Lan Nguyen (photo, 2011)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sale_bread_MAN_Napoli_Inv9071_n01.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Roman wall painting: a man in a white toga behind a wooden stall piled with round loaves hands bread to two men and a boy",
     "caption":"Bread stall, fresco.",
     "ratio":0.90703125
    },
    {
     "id":"stepping-stones",
     "src":"images/6714bfe97fd8.avif",
     "title":"File:Wheel ruts Pompeii.JPG",
     "creator":"Dvortygirl",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Wheel_ruts_Pompeii.JPG",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A Pompeii street paved with big lava blocks, three raised stepping stones across it, deep wheel ruts between them and high kerbs on both sides",
     "caption":"A street with stepping stones.",
     "ratio":1.3333333333333333
    },
    {
     "id":"garum-mosaic",
     "src":"images/595cf969987c.jpg",
     "title":"File:Garum Mosaik Pompeji.JPG",
     "creator":"Claus Ableiter",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Garum_Mosaik_Pompeji.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Mosaic of a white one-handled jar on a dark background, with a black Latin label on its body",
     "caption":"A garum jar, mosaic.",
     "ratio":0.75
    }
   ],
   "sources":[
    {
     "id":"wiki-pompeii",
     "label":"Wikipedia, «Pompeii»",
     "url":"https://en.wikipedia.org/wiki/Pompeii",
     "note":"A wealthy town of 10,000 to 20,000 residents when it was destroyed in AD 79; near Naples, in Campania, about 8 km from Vesuvius."
    },
    {
     "id":"park-placidus",
     "official":true,
     "label":"Pompeii Archaeological Park: House and Thermopolium of Vetutius Placidus",
     "url":"https://pompeiisites.org/en/?p=3266",
     "note":"The counter with large jars; the lararium with the Lares, the owner's Genius, Mercury and Dionysus (Bacchus); drinks and hot food were served."
    },
    {
     "id":"wiki-thermopolia",
     "label":"Wikipedia, «Thermopolium»",
     "url":"https://en.wikipedia.org/wiki/Thermopolia",
     "note":"Typical layout: a wide doorway open to the street and a counter with jars (dolia) set into it. The thermopolium of Asellina had guest rooms upstairs, so it may also have been an inn."
    },
    {
     "id":"collector",
     "label":"TheCollector, «Were There Fast-Food Restaurants in Ancient Pompeii?»",
     "url":"https://www.thecollector.com/ancient-pompeii-origins-fast-food/",
     "note":"Counter jars held fruit, nuts, legumes, bread, cakes, hot food and wine (served hot or cold); remains of goat, pig, duck, fish and snails were found in a thermopolium's pots."
    },
    {
     "id":"park-thermopolium",
     "official":true,
     "label":"Parco Archeologico di Pompei, «The thermopolium of Regio V» (26 December 2020)",
     "url":"https://pompeiisites.org/en/?p=26830",
     "note":"The fully excavated thermopolium: the paintings of two mallard ducks, a rooster and a dog on a lead; bones of duck, pig, goat, fish and land snails in the jars; ground fava beans in the wine jar; about eighty thermopolia in Pompeii."
    },
    {
     "id":"park-bakery",
     "official":true,
     "label":"Parco Archeologico di Pompei, «Pompeii: prison bakery emerges» (8 December 2023)",
     "url":"https://pompeiisites.org/en/?p=50244",
     "note":"The bakery-prison in Regio IX: enslaved people and donkeys shut inside, small high windows with iron bars, millstones turned by animals walking in circles for hours."
    },
    {
     "id":"park-fullonica",
     "official":true,
     "label":"Parco Archeologico di Pompei, «Fullonica di Stephanus»",
     "url":"https://pompeiisites.org/en/?p=3262",
     "note":"Fullers, almost all slaves, trod fabrics for hours in liquid containing human and animal urine, collected in pots along the streets."
    },
    {
     "id":"ap-thermopolium",
     "label":"Associated Press via MPR News, «Pompeii excavations reveal fast-food preferences» (26 December 2020)",
     "url":"https://mprnews.org/story/2020/12/26/pompeii-excavations-reveal-fastfood-preferences-of-ancient-citys-residents",
     "note":"Street-food places served ordinary people, not the elite (Massimo Osanna); the painted ducks and rooster probably advertised the menu (Valeria Amoretti)."
    },
    {
     "id":"wa-streets",
     "label":"E. Poehler, «Crosstown traffic: driving the streets of Pompeii», Current World Archaeology",
     "url":"https://www.world-archaeology.com/features/crosstown-traffic-driving-streets-pompeii/",
     "note":"316 stepping stones, about 20 times more than in any other Roman city; no sewers under the streets; ruts worn by vehicles; kerbs over 30 cm high on average; 80% of streets a single lane; about three dozen public fountains; over 600 wear marks showing direction."
    },
    {
     "id":"bakeries",
     "label":"History and Archaeology Online, «Baking and bakeries in Pompeii»",
     "url":"https://historyandarchaeologyonline.com/baking-and-bakeries-in-pompeii",
     "note":"About 35 bakeries; up to four lava-stone millstones driven by donkeys; around 80 loaves found in an oven in the bakery of Modestus."
    },
    {
     "id":"scaurus",
     "label":"Wikipedia, «Aulus Umbricius Scaurus» (citing R. Curtis on Roman fish sauce)",
     "url":"https://en.wikipedia.org/wiki/Aulus_Umbricius_Scaurus",
     "note":"The garum maker's floor mosaic with four labelled jars («liquamen optimum ex officina Scauri»); his name on almost a third of fish-sauce jars found in Pompeii and Herculaneum."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/mattina@A1",
   "lessonKey":"pompei/mattina",
   "level":"A1",
   "minutes":15,
   "title":"Una mattina a Pompei",
   "titleEn":"A Morning in Pompeii",
   "labels":{
    "hook":"Pompei, quasi 2.000 anni fa",
    "practice1":"C'è, ci sono: che cosa c'è a Pompei?",
    "practice2":"Ripasso: una giornata a Pompei"
   },
   "hook":{
    "question":"Che cosa mangiano i Romani per strada?",
    "en":"What do the Romans eat on the street?",
    "imageId":"thermopolium",
    "imageIds":["forum-vesuvius","forum-reconstruction"],
    "prediction":{
     "options":[{"it":"Carne, pesce e lumache","en":"Meat, fish and snails"},{"it":"Solo pane e acqua","en":"Just bread and water"},{"it":"Pizza e pasta","en":"Pizza and pasta"}],
     "answer":"Meat, fish and snails, and more: Roman snack bars sold legumes, nuts, bread and hot food. Pizza and pasta as we know them came much later."
    },
    "warmup":[
     {"it":"il pane","en":"bread"},
     {"it":"la strada","en":"street"},
     {"it":"l'acqua","en":"water"},
     {"it":"la città","en":"town, city"},
     {"it":"mangiare","en":"to eat"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"neutral",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"That one had a trap or two. Your misses are saved: you can try them again right here."
    },
    "yours":{
     "expression":"pleased",
     "text":"Now tell me about your town. Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One last thing before you go. It's a bit fishy."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la città e il pane",
     "title":"Benvenuti a Pompei",
     "titleEn":"Welcome to Pompeii",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"Immagina una mattina di quasi duemila anni fa. Sei in una città romana piena di gente…","en":"Imagine a morning almost two thousand years ago. You are standing in a busy Roman town…"},{"id":"a1","it":"Pompei è una città romana.","en":"Pompeii is a Roman town."}]},{"type":"mapquiz","id":"m-where","imageId":"italy-map","prompt":"Dov'è Pompei? Tocca A, B o C.","en":"Where is Pompeii? Tap A, B or C.","spots":[{"id":"palermo","label":"A","x":56,"y":76.5,"it":"in Sicilia, vicino a Palermo","en":"in Sicily, near Palermo"},{"id":"venezia","label":"B","x":48,"y":16.3,"it":"vicino a Venezia","en":"near Venice"},{"id":"pompei","label":"C","x":64.8,"y":54.8,"it":"Pompei, vicino a Napoli","en":"Pompeii, near Naples","correct":true}],"reveal":{"it":"Sì! Pompei è vicino a Napoli.","en":"Yes! Pompeii is near Naples, in the south of Italy.","sourceId":"wiki-pompeii"}},{"type":"p","sentences":[{"id":"a1b","it":"È una città ricca.","en":"It's a rich town."},{"id":"e2","it":"Qui vivono tra 10.000 e 20.000 persone.","en":"Between 10,000 and 20,000 people live here."},{"id":"a2","it":"Vicino a Pompei {c'è} un vulcano: il Vesuvio.","en":"Near Pompeii there is a volcano: Vesuvius."},{"id":"e3","it":"Nel 79 d.C. il Vesuvio erutta e copre la città di cenere. Per questo oggi possiamo ancora camminare nelle sue strade.","en":"In AD 79 it will erupt and bury the town under ash. That's why we can still walk its streets today."},{"id":"a2b","it":"Ma oggi è un giorno normale.","en":"But today is a normal day."}]},{"type":"image","imageId":"bakery","float":"right"},{"type":"p","sentences":[{"id":"a3","it":"È mattina presto.","en":"It's early morning."},{"id":"e4","it":"La giornata comincia nelle panetterie, prima dell'alba.","en":"The day begins in the bakeries, before sunrise."},{"id":"a4","it":"In città {ci sono} trentacinque panetterie.","en":"In the town there are thirty-five bakeries."},{"id":"a5","it":"Il fornaio accende il forno.","en":"The baker lights the oven."}]},{"type":"p","sentences":[{"id":"e5","it":"Per fare la farina, gli asini girano grandi macine di pietra lavica.","en":"To make flour, donkeys turn big millstones made of lava stone."},{"id":"a6","it":"Gli asini camminano in cerchio per ore.","en":"The donkeys walk in circles for hours."},{"id":"a7","it":"Il pane è rotondo, come una torta.","en":"The bread is round, like a cake."}]},{"type":"hotspots","id":"h-bread","imageId":"bread-fresco","prompt":"Tocca i numeri: che cosa vedi?","en":"Tap the numbers: what can you see?","spots":[{"id":"pane","x":62,"y":46,"it":"il pane","en":"the bread","note":"Round loaves, scored into segments so they were easy to break and share."},{"id":"banco","x":70,"y":75,"it":"il banco di legno","en":"the wooden stall","note":"Bread was sold in shops or from simple wooden stalls like this one."},{"id":"uomo","x":53,"y":24,"it":"l'uomo in bianco","en":"the man in white","note":"Selling, or giving it away? Experts think he may be an official handing out free bread."},{"id":"cesto","x":26,"y":30,"it":"il cesto","en":"the basket","note":"A woven basket with more bread in it."},{"id":"gente","x":17,"y":58,"it":"la gente","en":"the people","note":"Two men and a boy reach out for their loaves."}]},{"type":"p","sentences":[{"id":"e6","it":"Nel forno di Modesto, gli archeologi hanno trovato circa ottanta pani.","en":"In the bakery of Modestus, archaeologists found about eighty loaves."},{"id":"a8","it":"Ottanta pani, ancora nel forno!","en":"Eighty loaves, still in the oven!"}]},{"type":"useful","id":"u-pane","lead":{"it":"In panetteria…","en":"At the bakery…"},"it":"Buongiorno! Vorrei del pane, per favore.","en":"Good morning! I'd like some bread, please.","when":"In any shop or bakery, when you ask for something.","note":"«Vorrei» means «I would like»: it is the polite way to ask for anything."},{"type":"tiles","id":"t-forno","en":"The bread is in the oven.","tiles":["Il","pane","è","nel","forno"],"extra":["sono"],"note":"One loaf of bread, so the verb is singular: è."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · per strada",
     "title":"La città si sveglia",
     "titleEn":"The town wakes up",
     "blocks":[{"type":"p","sentences":[{"id":"b0","it":"Poi la città si sveglia.","en":"Then the town wakes up."},{"id":"b1","it":"Le strade sono strette.","en":"The streets are narrow."},{"id":"b2","it":"{Ci sono} tante persone, carri e animali.","en":"There are lots of people, carts and animals."}]},{"type":"p","sentences":[{"id":"e8","it":"Non ci sono fogne, così l'acqua corre spesso lungo la strada.","en":"There are no sewers, so water often runs along the street."},{"id":"b2b","it":"Spesso c'è acqua sulla strada.","en":"There's often water on the street."},{"id":"e8b","it":"Come attraversi senza bagnare i piedi?","en":"How do you cross without wet feet?"},{"id":"b3","it":"{Ci sono} grandi pietre in mezzo alla strada.","en":"There are big stones in the middle of the street."},{"id":"b4","it":"Le persone camminano sulle pietre.","en":"People walk on the stones."}]},{"type":"hotspots","id":"h-street","imageId":"stepping-stones","prompt":"Esplora la strada: tocca i punti.","en":"Explore the street: tap the points.","spots":[{"id":"pietre","x":50,"y":43,"it":"le pietre per attraversare","en":"the stepping stones","note":"Pedestrians crossed on them and kept their feet dry. Pompeii has 316."},{"id":"solchi","x":39,"y":54,"it":"i solchi delle ruote","en":"the wheel ruts","note":"Cart wheels passed between the stones and slowly wore grooves into the paving."},{"id":"marciapiede","x":84,"y":22,"it":"il marciapiede","en":"the pavement","note":"Pavements were high: some kerbs are over 30 cm."},{"id":"selciato","x":52,"y":85,"it":"le pietre della strada","en":"the paving stones","note":"Big blocks of lava stone. Water and rubbish often ran over them."}]},{"type":"p","sentences":[{"id":"e9","it":"Pompei ha 316 di queste pietre: molte più di ogni altra città romana.","en":"Pompeii has 316 of these stepping stones, far more than any other Roman town."},{"id":"b4b","it":"Ci sono anche trentasei fontane.","en":"There are also thirty-six fountains."},{"id":"b5","it":"Alla fontana le persone prendono l'acqua.","en":"At the fountain people get water."}]},{"type":"useful","id":"u-dove","lead":{"it":"In una città nuova…","en":"In a new town…"},"it":"Scusi, dov'è la stazione?","en":"Excuse me, where is the station?","when":"When you ask a stranger for directions.","note":"Change the place: dov'è il bagno? dov'è il museo? «Scusi» is the polite «excuse me»."},{"type":"exercise","ex":{"id":"x-recall-forno","kind":"vocab","mode":"recall","en":"the oven","answer":"il forno","alt":["forno"],"tags":["vocab:forno"],"hint":"Il fornaio accende il ___. It starts with f.","explain":"«Il forno» is the oven, «il fornaio» is the baker."}},{"type":"exercise","ex":{"id":"x-recall-strada","kind":"vocab","mode":"recall","en":"the street","answer":"la strada","alt":["strada"],"tags":["vocab:strada"],"hint":"Le ___ sono strette. It starts with s.","explain":"«La strada», plural «le strade»."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · a mezzogiorno",
     "title":"Fast food di 2.000 anni fa",
     "titleEn":"2,000-year-old fast food",
     "blocks":[{"type":"imagerow","imageIds":["thermopolium-counter","thermopolium-reconstruction"]},{"type":"p","sentences":[{"id":"c1","it":"A mezzogiorno tante persone hanno fame.","en":"At midday lots of people are hungry."},{"id":"c1e","it":"Ma hanno poco tempo. Così vanno in un thermopolium: un piccolo bar romano.","en":"But they have little time. So they go to a thermopolium: a Roman snack bar."},{"id":"c2","it":"Il termopolio è un bar per strada.","en":"The thermopolium is a bar on the street.","gap":{"id":"gp-pompei-mattina-A1","answer":"è","options":["è","ha","sono"]}}]},{"type":"p","sentences":[{"id":"e11","it":"Gli archeologi ne hanno trovati circa ottanta a Pompei.","en":"Archaeologists have found about eighty of them in Pompeii."},{"id":"c2b","it":"Il termopolio ha una porta grande e un bancone.","en":"The thermopolium has a big door and a counter."},{"id":"c3","it":"Nel bancone {ci sono} grandi vasi.","en":"In the counter there are big jars."}]},{"type":"reveal","id":"r-food","q":"Che cosa mangiano le persone al termopolio?","en":"What do people eat at the thermopolium?","options":[{"it":"Pizza e patatine","en":"Pizza and chips"},{"it":"Legumi, carne, pesce e lumache","en":"Legumes, meat, fish and snails","correct":true},{"it":"Solo pane e acqua","en":"Just bread and water"}],"reveal":{"it":"Un po' di tutto: legumi, pane, carne, pesce e lumache. Niente pizza!","en":"A bit of everything: legumes, nuts, bread, hot food, duck, pork, goat, fish and snails. No pizza and no chips: tomatoes and potatoes arrived from the Americas many centuries later.","sourceId":"collector"}},{"type":"p","sentences":[{"id":"c4","it":"Da bere {c'è} il vino, caldo o freddo.","en":"To drink there is wine, hot or cold."},{"id":"c4b","it":"Qui mangiano le persone normali, non i ricchi.","en":"Ordinary people eat here, not the rich."}]},{"type":"fox","line":{"expression":"wink","text":"A counter on the street and hot food in a minute. The Romans invented the drive-through, minus the car."}},{"type":"useful","id":"u-conto","lead":{"it":"Alla fine del pranzo…","en":"At the end of lunch…"},"it":"Il conto, per favore.","en":"The bill, please.","when":"When you have finished eating at a bar or a restaurant."},{"type":"p","sentences":[{"id":"c5","it":"Duemila anni fa, a Pompei, le persone mangiano per strada, come oggi!","en":"Two thousand years ago, in Pompeii, people eat on the street, just like today!"}]},{"type":"more","id":"more-painting","label":"Vuoi saperne di più? Il dipinto dietro il bancone","en":"Want to know more? The painting behind the counter.","blocks":[{"type":"p","sentences":[{"id":"e12","it":"Dietro il bancone del thermopolium di Vetuzio Placido c'è ancora una pittura: un piccolo altare per gli dei della casa.","en":"Behind the counter of the thermopolium of Vetutius Placidus there is still a painting: a small shrine for the gods of the house."},{"id":"c6","it":"Nel dipinto {ci sono} due dèi romani.","en":"In the painting there are two Roman gods."}]},{"type":"findit","id":"f-gods","imageId":"thermopolium","title":{"it":"Incontra gli dèi di Pompei","en":"Meet the Gods of Pompeii"},"intro":[{"it":"Mercurio è il dio dei soldi: ha una borsa.","en":"Mercury is the god of trade and money: he has a bag full of coins."},{"it":"Bacco è il dio del vino.","en":"Bacchus is the god of wine: next to him a panther drinks from a cup."},{"it":"Dove sono?","en":"Where are they?"}],"prompt":"Tocca il dio giusto, o trascina il nome sul dipinto.","en":"Tap the right god, or drag his name onto the painting.","sourceId":"park-placidus","targets":[{"id":"mercurio","it":"Mercurio","en":"Mercury","clue":"Look for a bag of money.","success":{"it":"Sì! Ecco Mercurio, con la borsa.","en":"Yes! Here is Mercury, with his bag of money."},"box":[26,34,9,25]},{"id":"bacco","it":"Bacco","en":"Bacchus","clue":"Look for an animal at his feet.","success":{"it":"Sì! Ecco Bacco, con una pantera.","en":"Yes! Here is Bacchus, with a panther drinking from a cup: one of his sacred animals."},"box":[64,33,11,28]}]}]}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun",
     "infl":"feminine"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "infl":"masculine",
     "role":"the volcano near Naples"
    },
    "vulcano":{
     "lemma":"vulcano",
     "en":"volcano",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"c'è + one thing"
    },
    "ci":{
     "lemma":"ci",
     "en":"there",
     "pos":"particle",
     "role":"«ci sono» = there are"
    },
    "panetterie":{
     "lemma":"panetteria",
     "en":"bakeries",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "trentacinque":{
     "lemma":"trentacinque",
     "en":"thirty-five",
     "pos":"number"
    },
    "fornaio":{
     "lemma":"fornaio",
     "en":"baker",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"someone who works at the forno"
    },
    "accende":{
     "lemma":"accendere",
     "en":"lights",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "forno":{
     "lemma":"forno",
     "en":"oven",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "asini":{
     "lemma":"asino",
     "en":"donkeys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "rotondo":{
     "lemma":"rotondo",
     "en":"round",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "torta":{
     "lemma":"torta",
     "en":"cake",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "pani":{
     "lemma":"pane",
     "en":"loaves of bread",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«il pane» → «i pani» (loaves)"
    },
    "strette":{
     "lemma":"stretto",
     "en":"narrow",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "carri":{
     "lemma":"carro",
     "en":"carts",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"middle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in mezzo a» = in the middle of"
    },
    "camminano":{
     "lemma":"camminare",
     "en":"walk",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "sulle":{
     "lemma":"su + le",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "sulla":{
     "lemma":"su + la",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "cerchio":{
     "lemma":"cerchio",
     "en":"circle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in cerchio» = in a circle"
    },
    "ore":{
     "lemma":"ora",
     "en":"hours",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«per ore» = for hours"
    },
    "ricca":{
     "lemma":"ricco",
     "en":"rich",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "ricchi":{
     "lemma":"ricco",
     "en":"rich people",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sveglia":{
     "lemma":"svegliarsi",
     "en":"wakes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si sveglia» = wakes up"
    },
    "trentasei":{
     "lemma":"trentasei",
     "en":"thirty-six",
     "pos":"number"
    },
    "fontane":{
     "lemma":"fontana",
     "en":"fountains",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "normali":{
     "lemma":"normale",
     "en":"ordinary",
     "pos":"adjective",
     "infl":"plural"
    },
    "normale":{
     "lemma":"normale",
     "en":"normal, ordinary",
     "pos":"adjective",
     "infl":"singular"
    },
    "fontana":{
     "lemma":"fontana",
     "en":"fountain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "prendono":{
     "lemma":"prendere",
     "en":"take, get",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "mezzogiorno":{
     "lemma":"mezzogiorno",
     "en":"midday",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fame":{
     "lemma":"fame",
     "en":"hunger",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«avere fame» = to be hungry"
    },
    "termopolio":{
     "lemma":"termopolio",
     "en":"thermopolium, Roman snack bar",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "bancone":{
     "lemma":"bancone",
     "en":"counter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vasi":{
     "lemma":"vaso",
     "en":"jars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "vino":{
     "lemma":"vino",
     "en":"wine",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "caldo":{
     "lemma":"caldo",
     "en":"hot",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "freddo":{
     "lemma":"freddo",
     "en":"cold",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "mangiano":{
     "lemma":"mangiare",
     "en":"eat",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number"
    },
    "fa":{
     "lemma":"fa",
     "en":"ago",
     "pos":"adverb",
     "role":"«duemila anni fa» = two thousand years ago"
    },
    "dipinto":{
     "lemma":"dipinto",
     "en":"painting",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dèi":{
     "lemma":"dio",
     "en":"gods",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"irregular plural: il dio → gli dèi"
    },
    "romani":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sud":{
     "lemma":"sud",
     "en":"south",
     "pos":"noun",
     "infl":"masculine",
     "role":"«nel sud dell'Italia» = in the south of Italy"
    },
    "distrutta":{
     "lemma":"distruggere",
     "en":"destroyed",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è stata distrutta» = it was destroyed (passive)"
    },
    "scopriamo":{
     "lemma":"scoprire",
     "en":"let's discover",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"here an invitation: «ora scopriamo» = now let's discover"
    },
    "tipica":{
     "lemma":"tipico",
     "en":"typical",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "cominciava":{
     "lemma":"cominciare",
     "en":"began, used to begin",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"a daily routine, so imperfetto"
    },
    "snack":{
     "lemma":"snack bar",
     "en":"snack bar",
     "pos":"noun",
     "infl":"masculine, borrowed from English",
     "role":"«snack bar» = snack bar"
    },
    "taverne":{
     "lemma":"taverna",
     "en":"taverns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«si potevano comprare» = you could buy"
    },
    "comprare":{
     "lemma":"comprare",
     "en":"to buy",
     "pos":"verb",
     "infl":"infinitive"
    },
    "bevande":{
     "lemma":"bevanda",
     "en":"drinks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "bere":{
     "lemma":"bere",
     "en":"to drink",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«da bere» = to drink, as a drink"
    },
    "termopoli":{
     "lemma":"termopolio",
     "en":"thermopolia, snack bars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "aperta":{
     "lemma":"aprire",
     "en":"open",
     "pos":"adjective",
     "infl":"feminine singular (from the participle of aprire)",
     "role":"«aperta sulla strada» = open to the street"
    },
    "buchi":{
     "lemma":"buco",
     "en":"holes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mettevano":{
     "lemma":"mettere",
     "en":"put, used to put",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a repeated action, so imperfetto"
    },
    "asellina":{
     "lemma":"Asellina",
     "en":"Asellina",
     "pos":"proper noun",
     "role":"a woman's name: her thermopolium is on Via dell'Abbondanza"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above, upstairs",
     "pos":"adverb",
     "role":"«al piano di sopra» = upstairs"
    },
    "camere":{
     "lemma":"camera",
     "en":"rooms, bedrooms",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "locande":{
     "lemma":"locanda",
     "en":"inns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "vetutius":{
     "lemma":"Vetutius",
     "en":"Vetutius",
     "pos":"proper noun",
     "role":"part of the owner's name, Vetutius Placidus"
    },
    "placidus":{
     "lemma":"Placidus",
     "en":"Placidus",
     "pos":"proper noun"
    },
    "bel":{
     "lemma":"bello",
     "en":"beautiful",
     "pos":"adjective",
     "infl":"masculine singular, short form before a consonant"
    },
    "qualche":{
     "lemma":"qualche",
     "en":"a few, some",
     "pos":"determiner",
     "infl":"always followed by a singular noun",
     "role":"«qualche anno» = a few years"
    },
    "anno":{
     "lemma":"anno",
     "en":"year",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "prima":{
     "lemma":"prima",
     "en":"before",
     "pos":"adverb",
     "role":"«prima dell'eruzione» = before the eruption"
    },
    "dell'":{
     "lemma":"di + l'",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + la, shortened before a vowel"
    },
    "eruzione":{
     "lemma":"eruzione",
     "en":"eruption",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "d.c.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"after a year: 79 d.C. = AD 79"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"present, 3rd person singular",
     "role":"in «è cominciato» it is the auxiliary of the passato prossimo"
    },
    "mattina":{
     "lemma":"mattina",
     "en":"morning",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«è mattina presto» = it's early morning"
    },
    "presto":{
     "lemma":"presto",
     "en":"early",
     "pos":"adverb"
    },
    "e":{
     "lemma":"e",
     "en":"and",
     "pos":"conjunction"
    },
    "la":{
     "lemma":"la",
     "en":"the",
     "pos":"article",
     "infl":"feminine singular"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same form in the plural",
     "role":"subject of «dorme»"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"is sleeping, sleeps",
     "pos":"verb",
     "infl":"present, 3rd person singular"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb",
     "role":"«ancora nel forno» = still in the oven"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "il":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine singular"
    },
    "lavoro":{
     "lemma":"lavoro",
     "en":"work",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"subject of «è cominciato»"
    },
    "già":{
     "lemma":"già",
     "en":"already",
     "pos":"adverb"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"started, begun",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with essere",
     "role":"«è già cominciato» = has already started"
    },
    "ogni":{
     "lemma":"ogni",
     "en":"every",
     "pos":"determiner",
     "infl":"invariable, with a singular noun",
     "role":"«ogni giorno» = every day: a signal for the imperfetto"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "i":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "fornai":{
     "lemma":"fornaio",
     "en":"bakers",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"subject of «accendevano»"
    },
    "accendevano":{
     "lemma":"accendere",
     "en":"lit, used to light",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a daily habit, so imperfetto"
    },
    "forni":{
     "lemma":"forno",
     "en":"ovens",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"object of «accendevano»"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb",
     "role":"«molto presto» = very early"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "c'":{
     "lemma":"ci",
     "en":"there",
     "pos":"particle",
     "role":"«c'erano» = there were"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«c'erano» = there were; «erano strette» = they were narrow"
    },
    "circa":{
     "lemma":"circa",
     "en":"about, roughly",
     "pos":"adverb"
    },
    "molte":{
     "lemma":"molto",
     "en":"many (of them)",
     "pos":"pronoun",
     "infl":"feminine plural, refers to «panetterie»",
     "role":"subject of «avevano»"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"describes how things were"
    },
    "anche":{
     "lemma":"anche",
     "en":"also, too",
     "pos":"adverb"
    },
    "un":{
     "lemma":"uno",
     "en":"a, an",
     "pos":"article",
     "infl":"masculine singular"
    },
    "mulino":{
     "lemma":"mulino",
     "en":"mill",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "grandi":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"plural",
     "role":"describes «macine»"
    },
    "macine":{
     "lemma":"macina",
     "en":"millstones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "di":{
     "lemma":"di",
     "en":"of, made of",
     "pos":"preposition",
     "role":"«di pietra» = made of stone"
    },
    "pietra":{
     "lemma":"pietra",
     "en":"stone",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lavica":{
     "lemma":"lavico",
     "en":"lava (adjective)",
     "pos":"adjective",
     "infl":"feminine singular, agrees with «pietra»",
     "role":"«pietra lavica» = lava stone"
    },
    "gli":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural (before a vowel, s + consonant, z)"
    },
    "giravano":{
     "lemma":"girare",
     "en":"turned",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"repeated action in the past"
    },
    "le":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"feminine plural"
    },
    "camminavano":{
     "lemma":"camminare",
     "en":"walked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "per":{
     "lemma":"per",
     "en":"for",
     "pos":"preposition",
     "role":"«per ore» = for hours"
    },
    "pane":{
     "lemma":"pane",
     "en":"bread",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"a description of the past"
    },
    "diviso":{
     "lemma":"dividere",
     "en":"divided",
     "pos":"verb (past participle)",
     "infl":"masculine singular, used as an adjective",
     "role":"«diviso in spicchi» = divided into segments"
    },
    "spicchi":{
     "lemma":"spicchio",
     "en":"segments, wedges (like an orange)",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "come":{
     "lemma":"come",
     "en":"like, as",
     "pos":"preposition / adverb",
     "role":"«come una torta» = like a cake"
    },
    "una":{
     "lemma":"uno",
     "en":"a, an",
     "pos":"article",
     "infl":"feminine singular"
    },
    "lo":{
     "lemma":"lo",
     "en":"it",
     "pos":"pronoun (direct object)",
     "infl":"masculine singular",
     "role":"refers back to «il pane»"
    },
    "vendevano":{
     "lemma":"vendere",
     "en":"sold, used to sell",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"subject: people in general"
    },
    "botteghe":{
     "lemma":"bottega",
     "en":"shops",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "o":{
     "lemma":"o",
     "en":"or",
     "pos":"conjunction"
    },
    "su":{
     "lemma":"su",
     "en":"on, at",
     "pos":"preposition"
    },
    "banchi":{
     "lemma":"banco",
     "en":"stalls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "legno":{
     "lemma":"legno",
     "en":"wood",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di legno» = wooden"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "panetteria":{
     "lemma":"panetteria",
     "en":"bakery",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "modesto":{
     "lemma":"Modesto",
     "en":"Modestus",
     "pos":"proper noun",
     "role":"the owner's name, from an inscription"
    },
    "archeologi":{
     "lemma":"archeologo",
     "en":"archaeologists",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"subject"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb (auxiliary)",
     "infl":"present, 3rd person plural",
     "role":"auxiliary of the passato prossimo"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with avere",
     "role":"«hanno trovato» = found, have found: one finished event"
    },
    "ottanta":{
     "lemma":"ottanta",
     "en":"eighty",
     "pos":"number"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "lì":{
     "lemma":"lì",
     "en":"there",
     "pos":"adverb"
    },
    "dal":{
     "lemma":"da + il",
     "en":"since the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«dal giorno» = since the day"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "si":{
     "lemma":"si",
     "en":"itself, themselves",
     "pos":"pronoun (reflexive)",
     "role":"part of «svegliarsi» (to wake up) and «riempirsi» (to fill up)"
    },
    "svegliava":{
     "lemma":"svegliarsi",
     "en":"woke up",
     "pos":"verb (reflexive)",
     "infl":"imperfetto, 3rd person singular",
     "role":"«si svegliava» = woke up (every morning)"
    },
    "strade":{
     "lemma":"strada",
     "en":"streets",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "riempivano":{
     "lemma":"riempirsi",
     "en":"filled up",
     "pos":"verb (reflexive)",
     "infl":"imperfetto, 3rd person plural",
     "role":"«si riempivano di» = filled with"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "maggior":{
     "lemma":"maggiore",
     "en":"greater",
     "pos":"adjective",
     "infl":"shortened before «parte»",
     "role":"«la maggior parte» = most of them"
    },
    "parte":{
     "lemma":"parte",
     "en":"part",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la maggior parte» = most"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la maggior parte» is singular"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola corsia» = a single lane"
    },
    "corsia":{
     "lemma":"corsia",
     "en":"lane",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sotto":{
     "lemma":"sotto",
     "en":"under",
     "pos":"preposition"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "fogne":{
     "lemma":"fogna",
     "en":"sewers",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "spesso":{
     "lemma":"spesso",
     "en":"often",
     "pos":"adverb",
     "role":"a signal for the imperfetto"
    },
    "l'":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"before a vowel"
    },
    "acqua":{
     "lemma":"acqua",
     "en":"water",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"subject of «scorreva»"
    },
    "scorreva":{
     "lemma":"scorrere",
     "en":"flowed, ran",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "attraversare":{
     "lemma":"attraversare",
     "en":"to cross",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per attraversare» = (in order) to cross"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular (it takes a singular verb)",
     "role":"subject of «camminava»"
    },
    "camminava":{
     "lemma":"camminare",
     "en":"walked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la gente» is singular"
    },
    "alla":{
     "lemma":"a + la",
     "en":"to the, of the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "strada":{
     "lemma":"strada",
     "en":"street, road",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "a":{
     "lemma":"a",
     "en":"in, at, to",
     "pos":"preposition",
     "role":"«a Pompei» = in Pompeii"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"present, 3rd person plural",
     "role":"«ci sono» = there are (today)"
    },
    "queste":{
     "lemma":"questo",
     "en":"these",
     "pos":"demonstrative",
     "infl":"feminine plural"
    },
    "più":{
     "lemma":"più",
     "en":"more",
     "pos":"adverb",
     "role":"«molte più che» = many more than"
    },
    "che":{
     "lemma":"che",
     "en":"than",
     "pos":"conjunction"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«qualsiasi altra città» = any other town"
    },
    "altra":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"time",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«con il tempo» = over time"
    },
    "ruote":{
     "lemma":"ruota",
     "en":"wheels",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"subject of «hanno scavato»"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug, worn",
     "pos":"verb (past participle)",
     "infl":"passato prossimo with avere",
     "role":"«hanno scavato» = wore, dug"
    },
    "solchi":{
     "lemma":"solco",
     "en":"ruts, grooves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pubbliche":{
     "lemma":"pubblico",
     "en":"public",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "prendevano":{
     "lemma":"prendere",
     "en":"fetched, used to take",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"a habit"
    },
    "casa":{
     "lemma":"casa",
     "en":"house, home",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lavanderie":{
     "lemma":"lavanderia",
     "en":"laundries",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "fulloniche":{
     "lemma":"fullonica",
     "en":"fullonicae, Roman laundries",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"the Latin name, used in Italian too"
    },
    "lavoratori":{
     "lemma":"lavoratore",
     "en":"workers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pulivano":{
     "lemma":"pulire",
     "en":"cleaned",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vestiti":{
     "lemma":"vestito",
     "en":"clothes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piedi":{
     "lemma":"piede",
     "en":"feet",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«con i piedi» = with their feet"
    },
    "quasi":{
     "lemma":"quasi",
     "en":"almost",
     "pos":"adverb"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"all (of them)",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "schiavi":{
     "lemma":"schiavo",
     "en":"slaves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lavoravano":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vasche":{
     "lemma":"vasca",
     "en":"tubs, basins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nell'":{
     "lemma":"in + l'",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"before a vowel"
    },
    "urina":{
     "lemma":"urina",
     "en":"urine",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "umana":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "animale":{
     "lemma":"animale",
     "en":"animal",
     "pos":"adjective",
     "infl":"singular",
     "role":"«urina umana e animale» = human and animal urine"
    },
    "raccoglievano":{
     "lemma":"raccogliere",
     "en":"collected",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "lungo":{
     "lemma":"lungo",
     "en":"along",
     "pos":"preposition"
    },
    "marciapiedi":{
     "lemma":"marciapiede",
     "en":"pavements, sidewalks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "alti":{
     "lemma":"alto",
     "en":"high",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "media":{
     "lemma":"media",
     "en":"average",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in media» = on average"
    },
    "trenta":{
     "lemma":"trenta",
     "en":"thirty",
     "pos":"number"
    },
    "centimetri":{
     "lemma":"centimetro",
     "en":"centimetres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "seicento":{
     "lemma":"seicento",
     "en":"six hundred",
     "pos":"number"
    },
    "segni":{
     "lemma":"segno",
     "en":"marks",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lasciati":{
     "lemma":"lasciare",
     "en":"left",
     "pos":"verb (past participle)",
     "infl":"masculine plural, agrees with «segni»",
     "role":"«lasciati dalle ruote» = left by the wheels"
    },
    "dalle":{
     "lemma":"da + le",
     "en":"by the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "studiando":{
     "lemma":"studiare",
     "en":"by studying",
     "pos":"verb",
     "infl":"gerund"
    },
    "questi":{
     "lemma":"questo",
     "en":"these",
     "pos":"demonstrative",
     "infl":"masculine plural"
    },
    "capiscono":{
     "lemma":"capire",
     "en":"understand, work out",
     "pos":"verb",
     "infl":"present, 3rd person plural"
    },
    "direzione":{
     "lemma":"direzione",
     "en":"direction",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "andavano":{
     "lemma":"andare",
     "en":"went, used to go",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "metà":{
     "lemma":"metà",
     "en":"half, middle",
     "pos":"noun",
     "infl":"feminine",
     "role":"«a metà giornata» = in the middle of the day"
    },
    "giornata":{
     "lemma":"giornata",
     "en":"day (its length)",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "molti":{
     "lemma":"molto",
     "en":"many people",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "poco":{
     "lemma":"poco",
     "en":"little",
     "pos":"determiner",
     "infl":"masculine singular",
     "role":"«poco tempo» = little time"
    },
    "allora":{
     "lemma":"allora",
     "en":"so, then",
     "pos":"adverb"
    },
    "piccolo":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "bar":{
     "lemma":"bar",
     "en":"bar",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "ne":{
     "lemma":"ne",
     "en":"of them",
     "pos":"pronoun (particle)",
     "role":"refers to the thermopolia: «ne hanno trovati circa ottanta» = they found about eighty of them"
    },
    "trovati":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb (past participle)",
     "infl":"masculine plural, agrees with «ne»"
    },
    "posti":{
     "lemma":"posto",
     "en":"places",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mangiava":{
     "lemma":"mangiare",
     "en":"ate",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"singular because «la gente» is singular"
    },
    "comune":{
     "lemma":"comune",
     "en":"ordinary, common",
     "pos":"adjective",
     "infl":"singular",
     "role":"«la gente comune» = ordinary people"
    },
    "terracotta":{
     "lemma":"terracotta",
     "en":"terracotta",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«di terracotta» = made of terracotta"
    },
    "dolia":{
     "lemma":"dolium",
     "en":"dolia, big storage jars (Latin word)",
     "pos":"noun",
     "infl":"plural"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sul":{
     "lemma":"su + il",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "dipinti":{
     "lemma":"dipinto",
     "en":"paintings",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "colorati":{
     "lemma":"colorato",
     "en":"colourful",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "anatre":{
     "lemma":"anatra",
     "en":"ducks",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gallo":{
     "lemma":"gallo",
     "en":"rooster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cane":{
     "lemma":"cane",
     "en":"dog",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "al":{
     "lemma":"a + il",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«al guinzaglio» = on a lead"
    },
    "guinzaglio":{
     "lemma":"guinzaglio",
     "en":"lead, leash",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "pubblicità":{
     "lemma":"pubblicità",
     "en":"advert, advertising",
     "pos":"noun",
     "infl":"feminine, invariable"
    },
    "mostravano":{
     "lemma":"mostrare",
     "en":"showed",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vendita":{
     "lemma":"vendita",
     "en":"sale",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in vendita» = on sale"
    },
    "vaso":{
     "lemma":"vaso",
     "en":"jar",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fave":{
     "lemma":"fava",
     "en":"fava beans",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "macinate":{
     "lemma":"macinare",
     "en":"ground",
     "pos":"verb (past participle)",
     "infl":"feminine plural, agrees with «fave»"
    },
    "servivano":{
     "lemma":"servire",
     "en":"were used (to), served (to)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural",
     "role":"«servivano a cambiare» = were used to change"
    },
    "cambiare":{
     "lemma":"cambiare",
     "en":"to change",
     "pos":"verb",
     "infl":"infinitive"
    },
    "sapore":{
     "lemma":"sapore",
     "en":"taste, flavour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quindi":{
     "lemma":"quindi",
     "en":"so",
     "pos":"conjunction"
    },
    "sì":{
     "lemma":"sì",
     "en":"yes",
     "pos":"adverb"
    },
    "anni":{
     "lemma":"anno",
     "en":"years",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "compravano":{
     "lemma":"comprare",
     "en":"bought, used to buy",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pranzo":{
     "lemma":"pranzo",
     "en":"lunch",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "proprio":{
     "lemma":"proprio",
     "en":"just, exactly",
     "pos":"adverb",
     "role":"«proprio come oggi» = just like today"
    },
    "oggi":{
     "lemma":"oggi",
     "en":"today",
     "pos":"adverb"
    }
   },
   "phrases":[
    {
     "it":"è mattina presto",
     "en":"it's early morning"
    },
    {
     "it":"in mezzo alla strada",
     "en":"in the middle of the street"
    },
    {
     "it":"hanno fame",
     "en":"are hungry",
     "note":"avere fame = to be hungry"
    },
    {
     "it":"da bere",
     "en":"to drink"
    },
    {
     "it":"duemila anni fa",
     "en":"two thousand years ago"
    },
    {
     "it":"per strada",
     "en":"on the street"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g08",
    "title":"C'è e ci sono: che cosa c'è a Pompei?",
    "titleEn":"There is and there are: what's in Pompeii?",
    "slides":[
     {"tab":"Le forme","title":"C'è + one thing, ci sono + many","sub":"C'è e ci sono: say what there is in a place.","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"two or more","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Vicino a Pompei {c'è} un vulcano.","en":"Near Pompeii there is a volcano."},{"it":"In città {ci sono} trentacinque panetterie.","en":"In the town there are thirty-five bakeries."}]},
     {"tab":"Domande","title":"Questions and «no»","sub":"Add a question mark for a question. Put non in front for «there isn't».","examples":[{"it":"{C'è} un bagno?","en":"Is there a toilet?"},{"it":"{Ci sono} posti liberi?","en":"Are there any free seats?"},{"it":"Non {c'è} pane.","en":"There's no bread."}],"fox":"In a café, «C'è un tavolo libero?» will get you a seat. Very useful."}
    ],
    "more":["C'è = ci + è. Ci sono never shortens.","Dov'è? asks where one thing is: Dov'è il bagno?"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g01","title":"Una strada, tante strade: il plurale","titleEn":"One street, many streets: plurals","slides":[{"tab":"Le regole","title":"Nouns change their last letter","sub":"Il plurale: -o → -i, -a → -e, -e → -i.","columns":[{"head":"-o → -i","rows":[{"it":"il carr{o} → i carr{i}"},{"it":"il vas{o} → i vas{i}"}]},{"head":"-a → -e","rows":[{"it":"la strad{a} → le strad{e}"},{"it":"la pietr{a} → le pietr{e}"}]},{"head":"-e → -i","rows":[{"it":"il pan{e} → i pan{i}"},{"it":"l'animal{e} → gli animal{i}"}]}]},{"tab":"Nella storia","examples":[{"it":"Le {strade} sono strette.","en":"The streets are narrow.","note":"strada → strade"},{"it":"Ottanta {pani}, ancora nel forno!","en":"Eighty loaves, still in the oven!","note":"pane → pani"},{"it":"Nel bancone ci sono grandi {vasi}.","en":"In the counter there are big jars.","note":"vaso → vasi"}],"fox":"The article changes too: il → i, la → le. Le strade, i vasi."}],"more":["Words ending in an accent don't change: un caffè, due caffè.","Il dio → gli dèi is irregular."]},
     "exercises":[{"id":"k1-strada","kind":"vocab","mode":"gap","sentence":"Le ___ sono strette. (strada)","en":"The streets are narrow.","answer":"strade","tags":["grammar:g01"],"hint":"-a → -e.","explain":"Strada → strade."},{"id":"k1-vaso","kind":"vocab","mode":"gap","sentence":"Ci sono grandi ___. (vaso)","en":"There are big jars.","answer":"vasi","tags":["grammar:g01"],"hint":"-o → -i.","explain":"Vaso → vasi."},{"id":"k1-pane","kind":"vocab","mode":"gap","sentence":"Ottanta ___ nel forno! (pane)","en":"Eighty loaves in the oven!","answer":"pani","tags":["grammar:g01"],"hint":"-e → -i.","explain":"Pane → pani."}]
    },
    {
     "grammar":{"stepId":"g02","title":"Pompei è, le persone hanno: essere e avere","titleEn":"Pompeii is, people have: essere and avere","slides":[{"tab":"Le forme","title":"Two verbs you need every day","sub":"Essere = to be. Avere = to have.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]},{"tab":"Nella storia","examples":[{"it":"Pompei {è} una città romana.","en":"Pompeii is a Roman town."},{"it":"Le strade {sono} strette.","en":"The streets are narrow."},{"it":"Tante persone {hanno} fame.","en":"Lots of people are hungry.","note":"avere fame"}],"fox":"Hungry? In Italian you «have» hunger: ho fame. Same for thirst: ho sete."}],"more":["È (is) has an accent; e (and) doesn't.","The h in ho, hai, ha, hanno is silent."]},
     "exercises":[{"id":"k2-citta","kind":"vocab","mode":"gap","sentence":"Pompei ___ una città romana.","en":"Pompeii is a Roman town.","answer":"è","alt":["e'"],"tags":["grammar:g02"],"hint":"Essere, lei.","explain":"Pompei è."},{"id":"k2-fame","kind":"vocab","mode":"gap","sentence":"A mezzogiorno le persone ___ fame.","en":"At midday people are hungry.","answer":"hanno","tags":["grammar:g02"],"hint":"Avere, loro.","explain":"Avere fame: hanno fame."},{"id":"k2-strade","kind":"build","en":"The streets are narrow.","tiles":["Le","strade","sono","strette"],"extra":["è","hanno"],"tags":["grammar:g02"],"hint":"Essere, loro.","explain":"Le strade sono strette."},{"id":"k2-io","kind":"sounds","a":"Ho fame!","b":"Sono fame!","correct":0,"en":"I'm hungry!","tags":["grammar:g02"],"hint":"Hungry: essere or avere?","why":"In Italian you have hunger: ho fame.","explain":"Avere fame."}]
    },
    {
     "grammar":{"stepId":"g05","title":"Strade strette, pane rotondo: gli aggettivi","titleEn":"Narrow streets, round bread: adjectives","slides":[{"tab":"Le forme","title":"Adjectives match the noun","sub":"The adjective usually comes after the noun and takes its ending.","columns":[{"head":"maschile","rows":[{"it":"il pane rotond{o}"},{"it":"i vasi grand{i}"}]},{"head":"femminile","rows":[{"it":"la città roman{a}"},{"it":"le strade strett{e}"}]}]},{"tab":"Nella storia","examples":[{"it":"Pompei è una città {romana}.","en":"Pompeii is a Roman town."},{"it":"Le strade sono {strette}.","en":"The streets are narrow."},{"it":"Il vino è {caldo} o {freddo}.","en":"The wine is hot or cold."}],"fox":"Grande ends in -e: it's the same for masculine and feminine. Un vaso grande, una pietra grande."}],"more":["Plural of -e adjectives: grande → grandi.","A few adjectives go before the noun: una bella città."]},
     "exercises":[{"id":"k5-strette","kind":"vocab","mode":"gap","sentence":"Le strade sono ___. (stretto)","en":"The streets are narrow.","answer":"strette","tags":["grammar:g05"],"hint":"Strade: feminine plural.","explain":"Strette."},{"id":"k5-romana","kind":"vocab","mode":"gap","sentence":"Pompei è una città ___. (romano)","en":"Pompeii is a Roman town.","answer":"romana","tags":["grammar:g05"],"hint":"Città: feminine singular.","explain":"Romana."},{"id":"k5-rotondo","kind":"build","en":"The bread is round.","tiles":["Il","pane","è","rotondo"],"extra":["rotonda"],"tags":["grammar:g05"],"hint":"Pane is masculine.","explain":"Il pane è rotondo."}]
    }
   ],
   "practice1":[
    {
     "id":"x-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":""
    },
    {
     "id":"a-vulcano",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Vicino a Pompei ___ un vulcano.",
     "en":"Near Pompeii there is a volcano.",
     "answer":"c'è",
     "alt":["c'e"],
     "tags":["grammar:g08"],
     "hint":"One volcano.",
     "explain":"One thing: c'è."
    },
    {
     "id":"a-panetterie",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"In città ___ trentacinque panetterie.",
     "en":"In the town there are thirty-five bakeries.",
     "answer":"ci sono",
     "tags":["grammar:g08"],
     "hint":"Many bakeries.",
     "explain":"Many things: ci sono."
    },
    {
     "id":"a-build-vasi",
     "kind":"build",
     "en":"In the counter there are big jars.",
     "tiles":["Nel","bancone","ci","sono","grandi","vasi"],
     "extra":["c'è"],
     "tags":["grammar:g08"],
     "hint":"Vasi is plural.",
     "explain":"Ci sono grandi vasi."
    },
    {
     "id":"a-vino",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Da bere ___ il vino.",
     "en":"To drink there is wine.",
     "answer":"c'è",
     "alt":["c'e"],
     "tags":["grammar:g08"],
     "hint":"Il vino: one thing.",
     "explain":"C'è il vino."
    },
    {
     "id":"a-sounds",
     "kind":"sounds",
     "a":"Ci sono tante persone.",
     "b":"C'è tante persone.",
     "correct":0,
     "en":"There are lots of people.",
     "tags":["grammar:g08"],
     "hint":"Persone: one or many?",
     "why":"Persone is plural: ci sono.",
     "explain":"Ci sono tante persone."
    }
   ],
   "practice2":[
    {
     "id":"x-order",
     "kind":"order",
     "prompt":"Metti la giornata in ordine.",
     "en":"Put the day in order.",
     "items":["Il fornaio accende il forno.","Le persone camminano per strada.","A mezzogiorno le persone mangiano al termopolio."],
     "tags":["story:all"],
     "hint":"Morning, then the street, then lunch.",
     "explain":"Early morning in the bakery, then the town wakes up, then lunch at midday."
    },
    {
     "id":"x-recall-pane",
     "kind":"vocab",
     "mode":"recall",
     "en":"bread",
     "answer":"il pane",
     "alt":["pane"],
     "tags":["vocab:pane"],
     "hint":"Vorrei del ___, per favore.",
     "explain":"«Il pane»."
    },
    {
     "id":"x-recall-acqua",
     "kind":"vocab",
     "mode":"recall",
     "en":"water",
     "answer":"l'acqua",
     "alt":["acqua"],
     "tags":["vocab:acqua"],
     "hint":"Alla fontana le persone prendono l'___.",
     "explain":"«L'acqua»: feminine, with l' before the vowel."
    },
    {
     "id":"x-conto",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il ___, per favore.",
     "en":"The bill, please.",
     "answer":"conto",
     "tags":["vocab:conto"],
     "hint":"What you ask for after lunch.",
     "explain":"«Il conto» = the bill."
    },
    {
     "id":"x-explore-thermo",
     "kind":"explore",
     "imageId":"thermopolium-counter",
     "prompt":"Trascina ogni parola sul posto giusto.",
     "en":"Drag each word onto the right place.",
     "spots":[{"id":"bancone","x":24,"y":70,"it":"il bancone"},{"id":"vaso","x":58,"y":82,"it":"il vaso"},{"id":"dipinto","x":16,"y":40,"it":"il dipinto"}],
     "tags":["vocab:bancone","vocab:vaso"],
     "hint":"The jars are set into the counter: you only see round openings.",
     "explain":"The counter is the long block; the round openings are the tops of the jars."
    },
    {
     "id":"x-chat",
     "kind":"chat",
     "tags":["grammar:g08"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"x-chat","turns":[{"fox":{"it":"Ciao! Che cosa c'è in un termopolio?","en":"Hi! What is there in a thermopolium?"},"pick":{"before":"C'è un grande ","after":".","words":[{"it":"bancone"},{"it":"vulcano","why":"The volcano is outside, not in the shop."},{"it":"treno","why":"There were no trains in ancient Rome."}],"en":"There is a big counter."}},{"fox":{"it":"E nella strada? Che cosa c'è?","en":"And in the street? What is there?"},"pick":{"before":"Ci sono tante ","after":".","words":[{"it":"persone"},{"it":"persona","why":"«Tante» goes with a plural: persone."},{"it":"forno","why":"«Ci sono» needs a plural: forni, not forno."}],"en":"There are lots of people."}}],"end":{"it":"Bravo: ora conosci un termopolio.","en":"Well done: now you know a thermopolium."}}
    }
   ],
   "makeItYours":{
    "prompt":"Com'è la tua città?",
    "en":"What is your town like?",
    "hints":["Describe your town or your street in short sentences. Use «c'è» for one thing and «ci sono» for many, like in Pompeii: c'è un parco, ci sono tre bar.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Posti","it":"un bar","en":"a café"},
     {"group":"Posti","it":"un parco","en":"a park"},
     {"group":"Posti","it":"un supermercato","en":"a supermarket"},
     {"group":"Posti","it":"una panetteria","en":"a bakery"},
     {"group":"Posti","it":"una stazione","en":"a station"},
     {"group":"Posti","it":"un museo","en":"a museum"},
     {"group":"Posti","it":"una piazza","en":"a square"},
     {"group":"Posti","it":"una chiesa","en":"a church"},
     {"group":"Com'è","it":"grande","en":"big"},
     {"group":"Com'è","it":"piccola","en":"small"},
     {"group":"Com'è","it":"bella","en":"beautiful"},
     {"group":"Com'è","it":"tranquilla","en":"quiet"},
     {"group":"Com'è","it":"antica","en":"old, ancient"},
     {"group":"Persone","it":"tante persone","en":"lots of people"},
     {"group":"Persone","it":"turisti","en":"tourists"}
    ],
    "frames":[
     {"it":"La mia città è ___.","en":"My town is …","options":[["grande","piccola","bella","tranquilla","antica"]]},
     {"it":"Nella mia città ___ ___.","en":"In my town … …","options":[["!c'è|there is","ci sono|there is"],["un parco","un museo","una stazione","una piazza","un fiume"]],"why":["one thing: c'è."]},
     {"it":"___ tanti ___.","en":"… lots of …","options":[["!Ci sono|There are","C'è|There are"],["bar","negozi","turisti","ristoranti"]],"why":["more than one thing: ci sono."]},
     {"it":"Vicino a casa mia c'è ___.","en":"Near my home there is …","options":[["una panetteria","un supermercato","un bar","una fermata dell'autobus"]]},
     {"it":"Non ___ ___.","en":"There … …","options":[["!c'è|isn't","ci sono|isn't"],["il mare","un vulcano","una metropolitana"]],"why":["one thing: non c'è."]}
    ],
    "starter":"La mia città è…",
    "minWords":12,
    "lessonWords":["città","strada","pane","bar","parco","piazza","stazione","persone","grande","piccola","bella"],
    "example":"La mia città è piccola ma bella. Nella mia città c'è una piazza e ci sono tanti bar. Vicino a casa mia c'è una panetteria: il pane è buono! Non c'è un vulcano, per fortuna.",
    "speaking":{
     "prompt":"Descrivi la tua città a voce.",
     "en":"Describe your town out loud."
    },
    "blocks":[
     {"type":"words","id":"pompei/mattina@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il ketchup dei Romani",
    "titleEn":"The Romans' ketchup",
    "fact":"I Romani amano il garum, una salsa di pesce. A Pompei c'è un uomo famoso per il garum: Aulo Umbricio Scauro. Nella sua casa c'è un mosaico con quattro vasi di salsa: una pubblicità!",
    "factEn":"The Romans loved garum, a fermented fish sauce. Pompeii's best-known maker was Aulus Umbricius Scaurus. The floor of his house had a mosaic of four jars with labels such as “the best liquamen, from the shop of Scaurus”: an advert right in the entrance! His name appears on almost a third of the fish-sauce jars found in Pompeii and Herculaneum.",
    "imageId":"garum-mosaic",
    "sourceIds":["scaurus"],
    "kind":"fact",
    "tags":["pompeii","food"]
   },
   "atlas":{
    "topic":"Cibo e vita quotidiana",
    "place":"Pompei, casa di Aulo Umbricio Scauro",
    "era":"I secolo d.C., prima del 79"
   },
   "images":[
    {
     "id":"italy-map",
     "src":"images/6f62a348ff29.avif",
     "title":"File:Italy relief location map.jpg",
     "creator":"Eric Gaba (Sting) and NordNordWest",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Italy_relief_location_map.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Relief map of Italy with the seas around it, the islands of Sicily and Sardinia, and lines of latitude and longitude",
     "caption":"Italy.",
     "ratio":0.7959969207082371
    },
    {
     "id":"thermopolium-counter",
     "src":"images/290e08a3ca1a.avif",
     "title":"File:Thermopolium of Vetutius Placidus opening directly onto the south side of the Via dell'Abbondanza, Pompeii (15042641332).jpg",
     "creator":"Carole Raddato",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Thermopolium_of_Vetutius_Placidus_opening_directly_onto_the_south_side_of_the_Via_dell%27Abbondanza,_Pompeii_(15042641332).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"An L-shaped marble counter with round holes for jars, and a painted shrine on the wall behind it",
     "caption":"A thermopolium counter.",
     "ratio":1.509433962264151
    },
    {
     "id":"forum-vesuvius",
     "src":"images/15e5f99bb491.avif",
     "title":"View of Pompeii and Mount Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruined forum of Pompeii, with broken columns, brick arches and the steps of a temple, and Mount Vesuvius rising behind under a clear sky",
     "caption":"Pompeii and Vesuvius.",
     "ratio":1.5005861664712778
    },
    {
     "id":"forum-reconstruction",
     "src":"images/f6e03406e84f.avif",
     "title":"Reconstruction of Pompeii",
     "creator":"Luca, made with AI",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"An imagined view of the same forum in Roman times: a busy square with market stalls, people in tunics and togas, a painted temple and Vesuvius behind with a thin plume of smoke",
     "caption":"Illustration: Pompeii before 79 AD (AI).",
     "ratio":1.5005861664712778
    },
    {
     "id":"thermopolium-reconstruction",
     "src":"images/fdc3d919d599.avif",
     "title":"Historical reconstruction at the thermopolium of Vetutius Placidus",
     "creator":"Giuseppe Ciaramella",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "permission":"Photo courtesy of Giuseppe Ciaramella. Historical reconstruction.",
     "alt":"Two men in Roman tunics stand behind the same marble counter, laid out with vegetables, figs, artichokes, onions and small bowls of spices",
     "caption":"The counter, reconstructed.",
     "ratio":1.3333333333333333
    },
    {
     "id":"thermopolium",
     "src":"images/ab2327542884.avif",
     "title":"File:Thermopolium Lucius Vetutius Placidus Pompeii.jpg",
     "creator":"Jebulon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Thermopolium_Lucius_Vetutius_Placidus_Pompeii.jpg",
     "license":"CC0 1.0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"A white counter with a round opening for a jar, in front of a wall painted with a small temple front, figures with offerings and two snakes",
     "caption":"A thermopolium.",
     "ratio":1.5023474178403755
    },
    {
     "id":"bakery",
     "src":"images/d2b663eb0e18.avif",
     "title":"File:The Pistrinum (bakery) on Vicolo Storto (Reg VII, Ins 2, 22) belonging to N. Popidius Priscus, Pompeii (14856682197).jpg",
     "creator":"Carole Raddato",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:The_Pistrinum_(bakery)_on_Vicolo_Storto_(Reg_VII,_Ins_2,_22)_belonging_to_N._Popidius_Priscus,_Pompeii_(14856682197).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"Ruins of a bakery in Pompeii: a brick oven with an arched mouth and several hourglass-shaped millstones of dark lava stone",
     "caption":"A bakery: oven and millstones.",
     "ratio":1.509433962264151
    },
    {
     "id":"bread-fresco",
     "src":"images/3d037c88ded2.avif",
     "title":"File:Sale bread MAN Napoli Inv9071 n01.jpg",
     "creator":"Marie-Lan Nguyen (photo, 2011)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sale_bread_MAN_Napoli_Inv9071_n01.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Roman wall painting: a man in a white toga behind a wooden stall piled with round loaves hands bread to two men and a boy",
     "caption":"Bread stall, fresco.",
     "ratio":0.90703125
    },
    {
     "id":"stepping-stones",
     "src":"images/6714bfe97fd8.avif",
     "title":"File:Wheel ruts Pompeii.JPG",
     "creator":"Dvortygirl",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Wheel_ruts_Pompeii.JPG",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A Pompeii street paved with big lava blocks, three raised stepping stones across it, deep wheel ruts between them and high kerbs on both sides",
     "caption":"A street with stepping stones.",
     "ratio":1.3333333333333333
    },
    {
     "id":"garum-mosaic",
     "src":"images/595cf969987c.jpg",
     "title":"File:Garum Mosaik Pompeji.JPG",
     "creator":"Claus Ableiter",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Garum_Mosaik_Pompeji.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Mosaic of a white one-handled jar on a dark background, with a black Latin label on its body",
     "caption":"A garum jar, mosaic.",
     "ratio":0.75
    }
   ],
   "sources":[
    {
     "id":"wiki-pompeii",
     "label":"Wikipedia, «Pompeii»",
     "url":"https://en.wikipedia.org/wiki/Pompeii",
     "note":"A wealthy town of 10,000 to 20,000 residents when it was destroyed in AD 79; near Naples, in Campania, about 8 km from Vesuvius."
    },
    {
     "id":"park-placidus",
     "official":true,
     "label":"Pompeii Archaeological Park: House and Thermopolium of Vetutius Placidus",
     "url":"https://pompeiisites.org/en/?p=3266",
     "note":"The counter with large jars; the lararium with the Lares, the owner's Genius, Mercury and Dionysus (Bacchus); drinks and hot food were served."
    },
    {
     "id":"wiki-thermopolia",
     "label":"Wikipedia, «Thermopolium»",
     "url":"https://en.wikipedia.org/wiki/Thermopolia",
     "note":"Typical layout: a wide doorway open to the street and a counter with jars (dolia) set into it. The thermopolium of Asellina had guest rooms upstairs, so it may also have been an inn."
    },
    {
     "id":"collector",
     "label":"TheCollector, «Were There Fast-Food Restaurants in Ancient Pompeii?»",
     "url":"https://www.thecollector.com/ancient-pompeii-origins-fast-food/",
     "note":"Counter jars held fruit, nuts, legumes, bread, cakes, hot food and wine (served hot or cold); remains of goat, pig, duck, fish and snails were found in a thermopolium's pots."
    },
    {
     "id":"park-thermopolium",
     "official":true,
     "label":"Parco Archeologico di Pompei, «The thermopolium of Regio V» (26 December 2020)",
     "url":"https://pompeiisites.org/en/?p=26830",
     "note":"The fully excavated thermopolium: the paintings of two mallard ducks, a rooster and a dog on a lead; bones of duck, pig, goat, fish and land snails in the jars; ground fava beans in the wine jar; about eighty thermopolia in Pompeii."
    },
    {
     "id":"park-bakery",
     "official":true,
     "label":"Parco Archeologico di Pompei, «Pompeii: prison bakery emerges» (8 December 2023)",
     "url":"https://pompeiisites.org/en/?p=50244",
     "note":"The bakery-prison in Regio IX: enslaved people and donkeys shut inside, small high windows with iron bars, millstones turned by animals walking in circles for hours."
    },
    {
     "id":"park-fullonica",
     "official":true,
     "label":"Parco Archeologico di Pompei, «Fullonica di Stephanus»",
     "url":"https://pompeiisites.org/en/?p=3262",
     "note":"Fullers, almost all slaves, trod fabrics for hours in liquid containing human and animal urine, collected in pots along the streets."
    },
    {
     "id":"ap-thermopolium",
     "label":"Associated Press via MPR News, «Pompeii excavations reveal fast-food preferences» (26 December 2020)",
     "url":"https://mprnews.org/story/2020/12/26/pompeii-excavations-reveal-fastfood-preferences-of-ancient-citys-residents",
     "note":"Street-food places served ordinary people, not the elite (Massimo Osanna); the painted ducks and rooster probably advertised the menu (Valeria Amoretti)."
    },
    {
     "id":"wa-streets",
     "label":"E. Poehler, «Crosstown traffic: driving the streets of Pompeii», Current World Archaeology",
     "url":"https://www.world-archaeology.com/features/crosstown-traffic-driving-streets-pompeii/",
     "note":"316 stepping stones, about 20 times more than in any other Roman city; no sewers under the streets; ruts worn by vehicles; kerbs over 30 cm high on average; 80% of streets a single lane; about three dozen public fountains; over 600 wear marks showing direction."
    },
    {
     "id":"bakeries",
     "label":"History and Archaeology Online, «Baking and bakeries in Pompeii»",
     "url":"https://historyandarchaeologyonline.com/baking-and-bakeries-in-pompeii",
     "note":"About 35 bakeries; up to four lava-stone millstones driven by donkeys; around 80 loaves found in an oven in the bakery of Modestus."
    },
    {
     "id":"scaurus",
     "label":"Wikipedia, «Aulus Umbricius Scaurus» (citing R. Curtis on Roman fish sauce)",
     "url":"https://en.wikipedia.org/wiki/Aulus_Umbricius_Scaurus",
     "note":"The garum maker's floor mosaic with four labelled jars («liquamen optimum ex officina Scauri»); his name on almost a third of fish-sauce jars found in Pompeii and Herculaneum."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 },
 "graffiti":{
  "journey":{
   "id":"pompei/graffiti@A2",
   "lessonKey":"pompei/graffiti",
   "level":"A2",
   "minutes":20,
   "title":"I graffiti di Pompei",
   "titleEn":"Graffiti in Pompeii",
   "labels":{
    "hook":"Pompei, prima del 79 d.C.",
    "practice1":"Lo, la, li, le",
    "practice2":"Ripasso: i muri di Pompei"
   },
   "hook":{
    "question":"Duemila anni fa, a Pompei, che cosa scrivevano le persone sui muri?",
    "en":"Two thousand years ago, in Pompeii, what did people write on the walls?",
    "imageId":"graffiti-wall",
    "prediction":{
     "options":[{"it":"Solo leggi e avvisi ufficiali","en":"Only laws and official notices"},{"it":"Di tutto: amori, insulti, politica","en":"Everything: love, insults, politics"},{"it":"Niente: era vietato","en":"Nothing: it was forbidden"}],
     "answer":"Everything: love notes, election slogans, complaints and drawings. More than 11,000 inscriptions have been recorded."
    },
    "warmup":[
     {"it":"il muro","en":"wall"},
     {"it":"la scritta","en":"piece of writing"},
     {"it":"il disegno","en":"drawing"},
     {"it":"lo, la, li, le","en":"him/it, her/it, them"},
     {"it":"per fortuna","en":"luckily"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Watch for «le vedi», «la ama», «li leggeva»: little words that stand for a noun."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Pick the pronoun by the noun: il muro → lo, la casa → la, i graffiti → li, le scritte → le."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: write your own message for a wall in Pompeii."
    },
    "end":{
     "expression":"wink",
     "text":"One wall even complained about all the writing on it…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i muri parlano",
     "title":"Una città piena di parole",
     "titleEn":"A town full of words",
     "blocks":[{"type":"image","imageId":"crossroads","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Cammini per una strada di Pompei e guardi i muri delle case.","en":"You walk down a street in Pompeii and look at the walls of the houses."},{"id":"a2","it":"Ci sono lettere rosse, nomi, piccoli disegni.","en":"There are red letters, names, little drawings."},{"id":"a3","it":"Le scritte? {Le} vedi dappertutto: sui muri delle case, dei negozi, delle osterie.","en":"The writing? You see it everywhere: on the walls of houses, shops, taverns."},{"id":"a3b","it":"In mezzo alla strada ci sono grandi pietre: servono per attraversare senza toccare il fango.","en":"In the middle of the street there are big stones: they're for crossing without touching the mud."}]},{"type":"image","imageId":"red-letters","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Gli archeologi hanno registrato più di undicimila scritte.","en":"Archaeologists have recorded more than eleven thousand inscriptions."},{"id":"a5","it":"Alcune sono dipinte con il colore rosso, altre sono graffiate con una punta di metallo.","en":"Some are painted in red, others are scratched with a metal point."},{"id":"a5b","it":"Guarda queste lettere rosse: qualcuno {le} ha dipinte con un pennello, una per una.","en":"Look at these red letters: someone painted them with a brush, one by one."},{"id":"a5c","it":"Sono ancora qui, dopo quasi duemila anni!","en":"They're still here, after almost two thousand years!"}]},{"type":"reveal","id":"p2-reveal-who","q":"Secondo te, chi scriveva sui muri di Pompei?","en":"Who do you think wrote on the walls of Pompeii?","options":[{"it":"Solo i ragazzi, come oggi","en":"Only young people, like today"},{"it":"Un po' tutti: innamorati, tifosi, clienti, politici, bambini","en":"More or less everyone: lovers, fans, customers, politicians, children","correct":true},{"it":"Solo gli schiavi","en":"Only slaves"}],"reveal":{"it":"Un po' tutti! Sui muri ci sono messaggi d'amore, nomi di candidati, lamentele contro un oste e disegni di bambini.","en":"More or less everyone! On the walls there are love messages, candidates' names, complaints about an innkeeper and children's drawings.","sourceId":"whe-graffiti"}},{"type":"useful","id":"p2-useful-foto","lead":{"it":"Davanti a un muro così, vuoi una foto.","en":"In front of a wall like this, you want a photo."},"it":"Scusi, ci può fare una foto, per favore?","en":"Excuse me, could you take a photo of us, please?","when":"To a stranger, at a monument or on holiday.","note":"Just you: «mi può fare una foto?»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il muro dei messaggi",
     "title":"Amore, politica e lamentele",
     "titleEn":"Love, politics and complaints",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Leggiamo qualche messaggio, tradotto in italiano.","en":"Let's read a few messages, translated into Italian."},{"id":"b2","it":"Successo è un tessitore e ama Iris, una ragazza che lavora in un'osteria.","en":"Successus is a weaver and he loves Iris, a girl who works in a tavern."},{"id":"b3","it":"Lui {la} ama, ma lei non {lo} considera.","en":"He loves her, but she doesn't care about him."}]},{"type":"sort","id":"p2-sort-wall","look":"wall","title":{"it":"Il muro dei messaggi","en":"The wall of messages"},"prompt":"Leggi ogni scritta e mettila nel gruppo giusto.","en":"Read each piece of writing and put it in the right group.","bins":[{"id":"amore","it":"Amore","en":"Love"},{"id":"politica","it":"Politica","en":"Politics"},{"id":"lamentele","it":"Lamentele","en":"Complaints"},{"id":"disegni","it":"Disegni","en":"Drawings"}],"items":[{"it":"Successo il tessitore ama Iris, ma lei non lo considera.","en":"Successus the weaver loves Iris, but she doesn't care about him.","bin":"amore","why":{"it":"Un amore senza risposta, scritto su un muro.","en":"A love with no answer, written on a wall.","sourceId":"whe-graffiti"}},{"it":"Tutti i devoti di Iside vogliono Gneo Elvio Sabino.","en":"All the worshippers of Isis want Gnaeus Helvius Sabinus.","bin":"politica","why":{"it":"È un manifesto elettorale: un gruppo sostiene un candidato.","en":"It's an election notice: a group supports a candidate.","sourceId":"whe-graffiti"}},{"it":"I bevitori della notte vi chiedono di votare Marco Cerrinio Vatia.","en":"The late-night drinkers ask you to vote for Marcus Cerrinius Vatia.","bin":"politica","why":{"it":"Anche questo è politica. Un sostegno serio, o uno scherzo?","en":"This is politics too. Serious support, or a joke?","sourceId":"whe-graffiti"}},{"it":"Oste, vendi acqua ai clienti e tu bevi vino puro!","en":"Innkeeper, you sell water to your customers and drink pure wine yourself!","bin":"lamentele","why":{"it":"Un cliente arrabbiato: il vino era troppo annacquato.","en":"An angry customer: the wine was too watered down.","sourceId":"whe-graffiti"}},{"it":"Una barca, un pavone e un cervo.","en":"A boat, a peacock and a deer.","bin":"disegni","why":{"it":"Non tutti scrivevano: molti disegnavano.","en":"Not everyone wrote: many people drew.","sourceId":"smith-graffiti"}}],"done":{"it":"Come i social di oggi: amore, politica, lamentele e immagini.","en":"Like today's social media: love, politics, complaints and pictures."}},{"type":"image","imageId":"electoral","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b4","it":"I manifesti elettorali erano dipinti in rosso, con lettere grandi.","en":"Election notices were painted in red, with big letters."},{"id":"b5","it":"Chi passava {li} leggeva e, forse, votava quel nome.","en":"Whoever walked past read them and, perhaps, voted for that name."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le scritte che spariscono",
     "title":"Leggere prima che sparisca",
     "titleEn":"Reading before it disappears",
     "blocks":[{"type":"image","imageId":"basilica","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Quando hanno scavato Pompei, gli archeologi hanno trovato i graffiti e {li} hanno copiati.","en":"When they dug Pompeii, archaeologists found the graffiti and copied them."},{"id":"c2","it":"Per fortuna! Oggi più del novanta per cento di quelle scritte non c'è più.","en":"Luckily! Today more than ninety per cent of that writing is gone."},{"id":"c3","it":"Il sole e la pioggia {le} hanno cancellate.","en":"The sun and the rain have wiped it out."}]},{"type":"p","sentences":[{"id":"c4","it":"Ma si trovano ancora sorprese.","en":"But surprises are still being found."},{"id":"c5","it":"In una sola casa, la studiosa Rebecca Benefiel ha trovato ottantacinque graffiti.","en":"In a single house, the scholar Rebecca Benefiel found eighty-five graffiti."},{"id":"c6","it":"Nel 2024, in un'altra casa, sono comparsi disegni di gladiatori fatti con il carbone.","en":"In 2024, in another house, drawings of gladiators made with charcoal came to light."},{"id":"c7","it":"Chi {li} ha fatti? Bambini di cinque, sei o sette anni.","en":"Who made them? Children of five, six or seven."}]},{"type":"truefalse","id":"p2-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"A Pompei ci sono più di undicimila scritte registrate.","en":"In Pompeii more than eleven thousand inscriptions have been recorded.","answer":true,"why":{"it":"Sì, più di undicimila.","en":"Yes, more than eleven thousand."},"sourceId":"hoi-inscriptions"},{"it":"Quasi tutti i graffiti trovati sono ancora sui muri.","en":"Almost all the graffiti found are still on the walls.","answer":false,"why":{"it":"No: più del novanta per cento non c'è più.","en":"No: more than ninety per cent is gone."},"sourceId":"smith-graffiti"},{"it":"Anche i bambini disegnavano sui muri.","en":"Children drew on the walls too.","answer":true,"why":{"it":"Sì: gladiatori disegnati con il carbone.","en":"Yes: gladiators drawn in charcoal."},"sourceId":"tan-children"}]},{"type":"exercise","ex":{"id":"p2-recall-muro","kind":"vocab","mode":"recall","en":"wall","answer":"muro","alt":["il muro"],"tags":["vocab:muro"],"hint":"Le scritte sono sul ___.","explain":"Il muro, i muri."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"middle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in mezzo a» = in the middle of"
    },
    "servono":{
     "lemma":"servire",
     "en":"are for, are used for",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«servono per» = they're for"
    },
    "attraversare":{
     "lemma":"attraversare",
     "en":"cross",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cammini":{
     "lemma":"camminare",
     "en":"you walk",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "per":{
     "lemma":"per",
     "en":"along, through",
     "pos":"preposition",
     "role":"«per una strada» = along a street"
    },
    "strada":{
     "lemma":"strada",
     "en":"street, road",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "guardi":{
     "lemma":"guardare",
     "en":"you look at",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "case":{
     "lemma":"casa",
     "en":"houses",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "lettere":{
     "lemma":"lettera",
     "en":"letters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "rosse":{
     "lemma":"rosso",
     "en":"red",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "nomi":{
     "lemma":"nome",
     "en":"names",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small, little",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "disegni":{
     "lemma":"disegno",
     "en":"drawings",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "le@a3":{
     "lemma":"le",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, feminine plural",
     "role":"stands for «le scritte»"
    },
    "vedi":{
     "lemma":"vedere",
     "en":"you see",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "dappertutto":{
     "lemma":"dappertutto",
     "en":"everywhere",
     "pos":"adverb"
    },
    "sui":{
     "lemma":"su + i",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "negozi":{
     "lemma":"negozio",
     "en":"shops",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "osterie":{
     "lemma":"osteria",
     "en":"taverns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "archeologi":{
     "lemma":"archeologo",
     "en":"archaeologists",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-logo → -logi"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "registrato":{
     "lemma":"registrare",
     "en":"recorded",
     "pos":"verb",
     "infl":"past participle"
    },
    "più":{
     "lemma":"più",
     "en":"more",
     "pos":"adverb",
     "role":"«più di» = more than"
    },
    "undicimila":{
     "lemma":"undicimila",
     "en":"eleven thousand",
     "pos":"number"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"some",
     "pos":"adjective / pronoun",
     "infl":"feminine plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dipinte":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "dipinti":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour, paint",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "rosso":{
     "lemma":"rosso",
     "en":"red",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "altre":{
     "lemma":"altro",
     "en":"others",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "graffiate":{
     "lemma":"graffiare",
     "en":"scratched",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "punta":{
     "lemma":"punta",
     "en":"point, tip",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "metallo":{
     "lemma":"metallo",
     "en":"metal",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di metallo» = (made of) metal"
    },
    "leggiamo":{
     "lemma":"leggere",
     "en":"let's read",
     "pos":"verb",
     "infl":"presente / imperativo, 1st person plural"
    },
    "qualche":{
     "lemma":"qualche",
     "en":"a few, some",
     "pos":"adjective",
     "infl":"always singular",
     "role":"«qualche messaggio» = a few messages"
    },
    "messaggio":{
     "lemma":"messaggio",
     "en":"message",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tradotto":{
     "lemma":"tradurre",
     "en":"translated",
     "pos":"verb",
     "infl":"past participle"
    },
    "in":{
     "lemma":"in",
     "en":"into",
     "pos":"preposition"
    },
    "italiano":{
     "lemma":"italiano",
     "en":"Italian",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "successo":{
     "lemma":"Successo",
     "en":"Successus",
     "pos":"proper noun",
     "role":"a weaver of Pompeii (also: «successo» = success)"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tessitore":{
     "lemma":"tessitore",
     "en":"weaver",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ama":{
     "lemma":"amare",
     "en":"loves",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "iris":{
     "lemma":"Iris",
     "en":"Iris",
     "pos":"proper noun"
    },
    "ragazza":{
     "lemma":"ragazza",
     "en":"girl, young woman",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "che":{
     "lemma":"che",
     "en":"who, that",
     "pos":"pronoun",
     "infl":"relative"
    },
    "lavora":{
     "lemma":"lavorare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "osteria":{
     "lemma":"osteria",
     "en":"tavern, inn",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lui":{
     "lemma":"lui",
     "en":"he",
     "pos":"pronoun",
     "infl":"subject"
    },
    "la@b3":{
     "lemma":"la",
     "en":"her",
     "pos":"pronoun",
     "infl":"direct object, feminine singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "lei":{
     "lemma":"lei",
     "en":"she",
     "pos":"pronoun",
     "infl":"subject"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "lo@b3":{
     "lemma":"lo",
     "en":"him",
     "pos":"pronoun",
     "infl":"direct object, masculine singular"
    },
    "considera":{
     "lemma":"considerare",
     "en":"takes notice of, cares about",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non lo considera» = she ignores him"
    },
    "manifesti":{
     "lemma":"manifesto",
     "en":"posters, notices",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "elettorali":{
     "lemma":"elettorale",
     "en":"election",
     "pos":"adjective",
     "infl":"plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "grandi":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"plural"
    },
    "chi":{
     "lemma":"chi",
     "en":"whoever, who",
     "pos":"pronoun"
    },
    "passava":{
     "lemma":"passare",
     "en":"walked past",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "li@b5":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i manifesti»"
    },
    "leggeva":{
     "lemma":"leggere",
     "en":"read, used to read",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "votava":{
     "lemma":"votare",
     "en":"voted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "quel":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"conjunction"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug, excavated",
     "pos":"verb",
     "infl":"past participle"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "li@c1":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i graffiti»"
    },
    "copiati":{
     "lemma":"copiare",
     "en":"copied",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"agrees with «li»"
    },
    "fortuna":{
     "lemma":"fortuna",
     "en":"luck",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«per fortuna» = luckily"
    },
    "novanta":{
     "lemma":"novanta",
     "en":"ninety",
     "pos":"number"
    },
    "cento":{
     "lemma":"cento",
     "en":"hundred",
     "pos":"number",
     "role":"«per cento» = per cent"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente",
     "role":"«non c'è più» = it's not there any more, it's gone"
    },
    "sole":{
     "lemma":"sole",
     "en":"sun",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pioggia":{
     "lemma":"pioggia",
     "en":"rain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "le@c3":{
     "lemma":"le",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, feminine plural",
     "role":"stands for «le scritte»"
    },
    "cancellate":{
     "lemma":"cancellare",
     "en":"wiped out, erased",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"agrees with «le»"
    },
    "si":{
     "lemma":"si",
     "en":"(one, people)",
     "pos":"pronoun",
     "infl":"impersonal",
     "role":"«si trovano» = are found"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"find, are found",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "sorprese":{
     "lemma":"sorpresa",
     "en":"surprises",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "una":{
     "lemma":"uno",
     "en":"one, a",
     "pos":"article / number",
     "infl":"feminine singular"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola casa» = a single house"
    },
    "casa":{
     "lemma":"casa",
     "en":"house",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "studiosa":{
     "lemma":"studioso",
     "en":"scholar",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "rebecca":{
     "lemma":"Rebecca",
     "en":"Rebecca",
     "pos":"proper noun",
     "role":"Rebecca Benefiel, an American expert on Pompeii's graffiti"
    },
    "benefiel":{
     "lemma":"Benefiel",
     "en":"Benefiel",
     "pos":"proper noun"
    },
    "ottantacinque":{
     "lemma":"ottantacinque",
     "en":"eighty-five",
     "pos":"number"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in (the)",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«nel 2024» = in 2024"
    },
    "un'altra":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "comparsi":{
     "lemma":"comparire",
     "en":"appeared",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono comparsi» = came to light"
    },
    "gladiatori":{
     "lemma":"gladiatore",
     "en":"gladiators",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fatti":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "carbone":{
     "lemma":"carbone",
     "en":"charcoal, coal",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "li@c7":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i disegni»"
    },
    "bambini":{
     "lemma":"bambino",
     "en":"children",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinque":{
     "lemma":"cinque",
     "en":"five",
     "pos":"number"
    },
    "sei":{
     "lemma":"sei",
     "en":"six",
     "pos":"number"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "o":{
     "lemma":"o",
     "en":"or",
     "pos":"conjunction"
    }
   },
   "phrases":[
    {
     "it":"più di",
     "en":"more than"
    },
    {
     "it":"per fortuna",
     "en":"luckily"
    },
    {
     "it":"non c'è più",
     "en":"it's gone, it's not there any more"
    },
    {
     "it":"per cento",
     "en":"per cent"
    },
    {
     "it":"una sola casa",
     "en":"a single house"
    },
    {
     "it":"fatto con il carbone",
     "en":"made with charcoal"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g16",
    "title":"Le scritte? Le vedi dappertutto! Lo, la, li, le",
    "titleEn":"The writing? You see it everywhere! Lo, la, li, le",
    "slides":[
     {"tab":"Lo, la, li, le","title":"Not repeating the noun","sub":"A direct object pronoun replaces the thing or person: lo (him, it, masculine), la (her, it, feminine), li (them, masculine), le (them, feminine). It goes before the verb.","columns":[{"head":"singolare","rows":[{"left":"il muro","it":"{lo} guardi"},{"left":"Iris","it":"{la} ama"}]},{"head":"plurale","accent":true,"rows":[{"left":"i graffiti","it":"{li} copiano"},{"left":"le scritte","it":"{le} vedi"}]}],"examples":[{"it":"Le scritte? {Le} vedi dappertutto.","en":"The writing? You see it everywhere."},{"it":"Lui {la} ama, ma lei non {lo} considera.","en":"He loves her, but she doesn't care about him."}],"fox":"Non comes before the pronoun: non lo considera."},
     {"tab":"Al passato","title":"In the past: l'ho visto, li ho copiati","sub":"In the passato prossimo the pronoun goes before avere, and the participle agrees with it: lo → -o, la → -a, li → -i, le → -e. Lo and la become l' before ho, hai, ha, hanno.","examples":[{"it":"Gli archeologi hanno trovato i graffiti e {li} hanno {copiati}.","en":"The archaeologists found the graffiti and copied them."},{"it":"Il sole e la pioggia {le} hanno {cancellate}.","en":"The sun and the rain wiped it out."},{"it":"La cartolina? {L'}ho {comprata} ieri.","en":"The postcard? I bought it yesterday."}]}
    ],
    "more":["With an infinitive the pronoun can join it: posso leggerlo / lo posso leggere.","Ecco + pronoun: eccolo! eccola! (here he/she is)."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g24","title":"Votate Sabino! L'imperativo sui muri","titleEn":"Vote for Sabinus! The imperative on the walls","slides":[{"tab":"Ordini","title":"Slogans are orders","sub":"Tu: -are → -a (vota!), -ere/-ire → -i (leggi! scrivi!). Voi: like the present (votate! leggete!). Negative tu: non + infinitive (non scrivere!).","examples":[{"it":"{Votate} Vatia!","en":"Vote for Vatia!"},{"it":"{Leggi} questo muro!","en":"Read this wall!"},{"it":"{Non scrivere} sui muri!","en":"Don't write on the walls!"}],"fox":"The modern sign you'll see in Pompeii: «Vietato toccare» (no touching)."}],"more":["To a stranger (Lei): scusi, guardi, legga."]},
     "exercises":[{"id":"p2-pk24-votate","kind":"vocab","mode":"gap","sentence":"___ Sabino! (votare, voi)","en":"Vote for Sabinus!","answer":"Votate","alt":["votate"],"tags":["grammar:g24"],"hint":"Voi: like the present.","explain":"Votate!"},{"id":"p2-pk24-leggi","kind":"vocab","mode":"gap","sentence":"___ questo messaggio! (leggere, tu)","en":"Read this message!","answer":"Leggi","alt":["leggi"],"tags":["grammar:g24"],"hint":"-ere → -i.","explain":"Leggi!"},{"id":"p2-pk24-non","kind":"sounds","a":"Non scrivi sui muri!","b":"Non scrivere sui muri!","correct":1,"en":"Don't write on the walls!","tags":["grammar:g24"],"hint":"Negative tu.","why":"Non + infinitive.","explain":"Non scrivere!"}]
    },
    {
     "grammar":{"stepId":"g06","title":"Con il carbone, per Vatia: le preposizioni","titleEn":"With charcoal, for Vatia: prepositions","slides":[{"tab":"Di, con, per, in","title":"Little words, big jobs","sub":"di (of), con (with), per (for, along), in (in). They join an article when one follows: sui muri, dei negozi, nel 2024.","examples":[{"it":"Disegni fatti {con} il carbone.","en":"Drawings made with charcoal."},{"it":"Cammini {per} una strada {di} Pompei.","en":"You walk along a street in Pompeii."},{"it":"{In} una sola casa, ottantacinque graffiti.","en":"In a single house, eighty-five graffiti."}]}],"more":["A with cities (a Pompei), in with countries (in Italia)."]},
     "exercises":[{"id":"p2-pk6-con","kind":"vocab","mode":"gap","sentence":"Disegni fatti ___ il carbone. (with)","en":"Drawings made with charcoal.","answer":"con","tags":["grammar:g06"],"hint":"With.","explain":"Con."},{"id":"p2-pk6-a","kind":"sounds","a":"Vado a Pompei domani.","b":"Vado in Pompei domani.","correct":0,"en":"I'm going to Pompeii tomorrow.","tags":["grammar:g06"],"hint":"A town.","why":"A + city.","explain":"A Pompei."},{"id":"p2-pk6-di","kind":"vocab","mode":"gap","sentence":"Una strada ___ Pompei. (of / in)","en":"A street in Pompeii.","answer":"di","tags":["grammar:g06"],"hint":"Of.","explain":"Di."}]
    }
   ],
   "practice1":[
    {
     "id":"p2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g16"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p2-gap-le",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Le scritte? ___ vedi dappertutto.",
     "en":"The writing? You see it everywhere.",
     "answer":"Le",
     "alt":["le"],
     "tags":["grammar:g16"],
     "hint":"Le scritte: feminine plural.",
     "explain":"Le scritte → le."
    },
    {
     "id":"p2-gap-lo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il caffè? ___ prendo sempre al bar.",
     "en":"Coffee? I always have it at the café.",
     "answer":"Lo",
     "alt":["lo"],
     "tags":["grammar:g16","phrase:bar"],
     "hint":"Il caffè: masculine singular.",
     "explain":"Il caffè → lo."
    },
    {
     "id":"p2-build-la",
     "kind":"build",
     "en":"He loves her, but she doesn't care about him.",
     "tiles":["Lui","la","ama,","ma","lei","non","lo","considera"],
     "extra":["li","le"],
     "tags":["grammar:g16"],
     "hint":"Her = la, him = lo.",
     "explain":"«Lui la ama, ma lei non lo considera»."
    },
    {
     "id":"p2-sounds-li",
     "kind":"sounds",
     "a":"I graffiti? Gli archeologi li hanno copiati.",
     "b":"I graffiti? Gli archeologi le hanno copiate.",
     "correct":0,
     "en":"The graffiti? The archaeologists copied them.",
     "tags":["grammar:g16"],
     "hint":"I graffiti: masculine plural.",
     "why":"Li + participle in -i.",
     "explain":"Li hanno copiati."
    },
    {
     "id":"p2-gap-biglietti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"I biglietti? ___ compri all'ingresso.",
     "en":"The tickets? You buy them at the entrance.",
     "answer":"Li",
     "alt":["li"],
     "tags":["grammar:g16","phrase:tickets"],
     "hint":"I biglietti: masculine plural.",
     "explain":"Li compri all'ingresso."
    },
    {
     "id":"p2-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["A Pompei la gente scrive sui muri.","Il Vesuvio copre la città.","Gli archeologi trovano i graffiti e li copiano.","Il sole e la pioggia cancellano molte scritte.","Nel 2024 si trovano disegni di bambini."],
     "tags":["story:part1","story:part3"],
     "hint":"First the life of the town, then the eruption, then the digs.",
     "explain":"Writing, eruption, excavation, erosion, the 2024 find."
    }
   ],
   "practice2":[
    {
     "id":"p2-listen-le",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c3",
     "gapped":"Il sole e la pioggia ___ hanno cancellate.",
     "answer":"le",
     "tags":["grammar:g16","story:part3"],
     "hint":"Le scritte.",
     "explain":"Le hanno cancellate."
    },
    {
     "id":"p2-recall-strada",
     "kind":"vocab",
     "mode":"recall",
     "en":"street, road",
     "answer":"strada",
     "alt":["la strada"],
     "tags":["vocab:strada"],
     "hint":"Cammini per una ___ di Pompei.",
     "explain":"La strada, le strade."
    },
    {
     "id":"p2-gap-foto",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, ci può fare una ___, per favore?",
     "en":"Excuse me, could you take a photo of us, please?",
     "answer":"foto",
     "tags":["vocab:foto","phrase:photo"],
     "hint":"Photo.",
     "explain":"La foto, le foto: it doesn't change in the plural."
    },
    {
     "id":"p2-recall-ancora",
     "kind":"vocab",
     "mode":"recall",
     "en":"still",
     "answer":"ancora",
     "tags":["vocab:ancora"],
     "hint":"Si trovano ___ sorprese.",
     "explain":"Ancora = still, again."
    }
   ],
   "makeItYours":{
    "prompt":"Scrivi un messaggio per un muro di Pompei.",
    "en":"Write a message for a wall in Pompeii.",
    "hints":["You're in Pompeii in AD 79. Write a few lines for a wall: a love note, an election slogan, a complaint about the tavern. Use at least one lo, la, li or le.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi","it":"l'oste","en":"the innkeeper"},
     {"group":"Chi","it":"il candidato","en":"the candidate"},
     {"group":"Chi","it":"il vicino","en":"the neighbour"},
     {"group":"Verbi","it":"amo","en":"I love"},
     {"group":"Verbi","it":"votate","en":"vote (all of you)"},
     {"group":"Verbi","it":"non bevete","en":"don't drink"},
     {"group":"Pronomi","it":"lo","en":"him, it"},
     {"group":"Pronomi","it":"la","en":"her, it"},
     {"group":"Pronomi","it":"li","en":"them"},
     {"group":"Pronomi","it":"le","en":"them (f.)"}
    ],
    "starter":"Cari vicini,",
    "minWords":20,
    "lessonWords":["lo","la","li","le","muro","vino","votate","amo","oste","scritte"],
    "example":"Cari vicini, votate Marco! Lo conosco da anni: è onesto. E non andate all'osteria di Primo: il vino? Lo vende con troppa acqua! Io amo Giulia, ma lei non mi guarda. La aspetto ogni sera.",
    "speaking":{
     "prompt":"Leggi ad alta voce il tuo messaggio, come un politico in piazza!",
     "en":"Read your message aloud, like a politician in the square!"
    },
    "blocks":[
     {"type":"words","id":"pompei/graffiti@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il muro stanco",
    "titleEn":"The tired wall",
    "fact":"Su un muro di Pompei qualcuno ha scritto: «Mi meraviglio, o muro, che tu non sei ancora crollato: porti le noiose scritte di tante persone!» Un graffito contro i graffiti!",
    "factEn":"On a wall in Pompeii someone wrote: «I'm amazed, O wall, that you haven't collapsed yet: you carry the boring writings of so many people!» A graffito against graffiti!",
    "imageId":"notice-door",
    "sourceIds":["smith-graffiti"],
    "kind":"quote",
    "tags":["pompeii","writing"],
    "original":{
     "text":"Admiror, o paries, te non cecidisse ruinis, qui tot scriptorum taedia sustineas.",
     "lang":"la",
     "langName":"Latino · the original graffito",
     "ref":"Pompei, I secolo d.C."
    }
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"I secolo d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/graffiti@A1",
   "lessonKey":"pompei/graffiti",
   "level":"A1",
   "minutes":15,
   "title":"I graffiti di Pompei",
   "titleEn":"Graffiti in Pompeii",
   "labels":{
    "hook":"Pompei, prima del 79 d.C.",
    "practice1":"A, in, su, di, con",
    "practice2":"Ripasso: i muri di Pompei"
   },
   "hook":{
    "question":"Che cosa scrivono le persone sui muri di Pompei?",
    "en":"What do people write on the walls of Pompeii?",
    "imageId":"graffiti-wall",
    "prediction":{
     "options":[{"it":"Solo leggi e avvisi ufficiali","en":"Only laws and official notices"},{"it":"Di tutto: amori, insulti, politica","en":"Everything: love, insults, politics"},{"it":"Niente: era vietato","en":"Nothing: it was forbidden"}],
     "answer":"Everything: love notes, election slogans, complaints and drawings. More than 11,000 inscriptions have been recorded."
    },
    "warmup":[
     {"it":"il muro","en":"wall"},
     {"it":"la scritta","en":"piece of writing"},
     {"it":"il disegno","en":"drawing"},
     {"it":"lo, la, li, le","en":"him/it, her/it, them"},
     {"it":"per fortuna","en":"luckily"}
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
     "text":"A + town, in + country or inside a place, su = on."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build your own message for a wall in Pompeii."
    },
    "end":{
     "expression":"wink",
     "text":"One wall even complained about all the writing on it…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i muri parlano",
     "title":"Una città piena di parole",
     "titleEn":"A town full of words",
     "blocks":[{"type":"image","imageId":"crossroads","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Siamo {a} Pompei, {in} una strada.","en":"We're in Pompeii, in a street."},{"id":"a2","it":"Guarda i muri {delle} case!","en":"Look at the walls of the houses!"},{"id":"a3","it":"Ci sono lettere rosse e piccoli disegni.","en":"There are red letters and little drawings."},{"id":"a3b","it":"{In} mezzo {alla} strada ci sono grandi pietre.","en":"In the middle of the street there are big stones."}]},{"type":"image","imageId":"red-letters","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Gli archeologi hanno contato più di undicimila scritte a Pompei. Alcune sono dipinte in rosso, altre sono graffiate sull'intonaco con una punta di metallo.","en":"Archaeologists have recorded more than eleven thousand inscriptions in Pompeii. Some are painted in red, others are scratched into the plaster with a metal point."},{"id":"a4","it":"Le persone scrivono {sui} muri.","en":"People write on the walls."},{"id":"a4b","it":"Guarda queste lettere rosse!","en":"Look at these red letters!"},{"id":"a4c","it":"Sono ancora qui, {dopo} duemila anni.","en":"They're still here, after two thousand years."}]},{"type":"reveal","id":"p2-reveal-who","q":"Chi scrive sui muri?","en":"Who writes on the walls?","options":[{"it":"Solo i ragazzi","en":"Only young people"},{"it":"Tutti!","en":"Everyone!","correct":true},{"it":"Solo gli schiavi","en":"Only slaves"}],"reveal":{"it":"Tutti: innamorati, clienti, politici, bambini.","en":"More or less everyone: lovers, customers, politicians, children. There are love notes, candidates' names, complaints and drawings.","sourceId":"whe-graffiti"}},{"type":"useful","id":"p2-useful-foto","lead":{"it":"Un muro bellissimo! Una foto?","en":"A beautiful wall! A photo?"},"it":"Scusi, ci può fare una foto, per favore?","en":"Excuse me, could you take a photo of us, please?","when":"To a stranger, at a monument or on holiday."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il muro dei messaggi",
     "title":"Amore, politica e lamentele",
     "titleEn":"Love, politics and complaints",
     "blocks":[{"type":"p","sentences":[{"id":"e2","it":"Leggiamo alcuni messaggi, tradotti in italiano semplice.","en":"Let's read some messages, translated into simple Italian."}]},{"type":"p","sentences":[{"id":"b1","it":"Successo ama Iris.","en":"Successus loves Iris."},{"id":"b2","it":"Iris lavora {in} un'osteria.","en":"Iris works in a tavern."},{"id":"e3","it":"Ma a Iris non importa niente di lui. Un amore senza risposta, scritto su un muro per tutti.","en":"But Iris doesn't care about him. A love with no answer, written on a wall for everyone to read."}]},{"type":"sort","id":"p2-sort-wall","look":"wall","title":{"it":"Il muro dei messaggi","en":"The wall of messages"},"prompt":"Leggi e scegli il gruppo.","en":"Read and choose the group.","bins":[{"id":"amore","it":"Amore","en":"Love"},{"id":"politica","it":"Politica","en":"Politics"},{"id":"lamentele","it":"Lamentele","en":"Complaints"},{"id":"disegni","it":"Disegni","en":"Drawings"}],"items":[{"it":"Successo ama Iris.","en":"Successus loves Iris.","bin":"amore","why":{"it":"Un messaggio d'amore.","en":"A love message: but she doesn't care about him.","sourceId":"whe-graffiti"}},{"it":"Votate Sabino!","en":"Vote for Sabinus!","bin":"politica","why":{"it":"Un candidato.","en":"An election notice: the worshippers of Isis support Gnaeus Helvius Sabinus.","sourceId":"whe-graffiti"}},{"it":"Oste, il tuo vino ha troppa acqua!","en":"Innkeeper, your wine has too much water!","bin":"lamentele","why":{"it":"Un cliente arrabbiato.","en":"An angry customer: the innkeeper sells water and drinks pure wine himself.","sourceId":"whe-graffiti"}},{"it":"Una barca, un pavone e un cervo.","en":"A boat, a peacock and a deer.","bin":"disegni","why":{"it":"Tre disegni.","en":"Not everyone wrote: many people drew.","sourceId":"smith-graffiti"}}],"done":{"it":"Come i social di oggi!","en":"Like today's social media: love, politics, complaints and pictures."}},{"type":"image","imageId":"electoral","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e4","it":"Gli annunci per le elezioni sono dipinti con grandi lettere rosse. Chi passa li legge.","en":"Election notices were painted in big red letters. Whoever walked past read them."},{"id":"b3","it":"Il nome {del} candidato è grande e rosso.","en":"The candidate's name is big and red."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le scritte che spariscono",
     "title":"Leggere prima che sparisca",
     "titleEn":"Reading before it disappears",
     "blocks":[{"type":"image","imageId":"basilica","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e5","it":"Quando scavano Pompei, gli archeologi copiano i graffiti. Per fortuna!","en":"When Pompeii was dug up, archaeologists copied the graffiti. Luckily!"},{"id":"c0","it":"Oggi molte scritte non ci sono più.","en":"Today a lot of the writing is gone."},{"id":"c1","it":"Il sole e la pioggia cancellano le scritte.","en":"The sun and the rain wipe out the writing."}]},{"type":"p","sentences":[{"id":"c2","it":"Ma ci sono ancora sorprese.","en":"But there are still surprises."},{"id":"e6","it":"Nel 2024, in una casa, gli archeologi hanno trovato disegni di gladiatori.","en":"In 2024, in a house, archaeologists found drawings of gladiators."},{"id":"c5","it":"Sono disegni {con} il carbone.","en":"They're drawings in charcoal."},{"id":"c3","it":"Chi disegna i gladiatori? I bambini!","en":"Who draws the gladiators? Children!"},{"id":"c4","it":"Hanno cinque, sei o sette anni.","en":"They are five, six or seven years old."}]},{"type":"truefalse","id":"p2-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"A Pompei ci sono tante scritte.","en":"In Pompeii there is lots of writing.","answer":true,"why":{"it":"Vero!","en":"More than eleven thousand inscriptions."},"sourceId":"hoi-inscriptions"},{"it":"Tutte le scritte sono ancora sui muri.","en":"All the writing is still on the walls.","answer":false,"why":{"it":"Falso!","en":"More than ninety per cent is gone."},"sourceId":"smith-graffiti"},{"it":"I bambini disegnano i gladiatori.","en":"Children draw the gladiators.","answer":true,"why":{"it":"Vero!","en":"Charcoal drawings by children aged five to seven."},"sourceId":"tan-children"}]},{"type":"exercise","ex":{"id":"p2a-recall-muro","kind":"vocab","mode":"recall","en":"wall","answer":"muro","alt":["il muro"],"tags":["vocab:muro"],"hint":"Le scritte sono sul ___.","explain":"Il muro, i muri."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "mezzo":{
     "lemma":"mezzo",
     "en":"middle",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in mezzo a» = in the middle of"
    },
    "servono":{
     "lemma":"servire",
     "en":"are for, are used for",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«servono per» = they're for"
    },
    "attraversare":{
     "lemma":"attraversare",
     "en":"cross",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cammini":{
     "lemma":"camminare",
     "en":"you walk",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "per":{
     "lemma":"per",
     "en":"along, through",
     "pos":"preposition",
     "role":"«per una strada» = along a street"
    },
    "strada":{
     "lemma":"strada",
     "en":"street, road",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "guardi":{
     "lemma":"guardare",
     "en":"you look at",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "case":{
     "lemma":"casa",
     "en":"houses",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "lettere":{
     "lemma":"lettera",
     "en":"letters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "rosse":{
     "lemma":"rosso",
     "en":"red",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "nomi":{
     "lemma":"nome",
     "en":"names",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small, little",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "disegni":{
     "lemma":"disegno",
     "en":"drawings",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "le@a3":{
     "lemma":"le",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, feminine plural",
     "role":"stands for «le scritte»"
    },
    "vedi":{
     "lemma":"vedere",
     "en":"you see",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "dappertutto":{
     "lemma":"dappertutto",
     "en":"everywhere",
     "pos":"adverb"
    },
    "sui":{
     "lemma":"su + i",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "dei":{
     "lemma":"di + i",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "negozi":{
     "lemma":"negozio",
     "en":"shops",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "osterie":{
     "lemma":"osteria",
     "en":"taverns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "archeologi":{
     "lemma":"archeologo",
     "en":"archaeologists",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-logo → -logi"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«hanno sette anni» = they are seven"
    },
    "registrato":{
     "lemma":"registrare",
     "en":"recorded",
     "pos":"verb",
     "infl":"past participle"
    },
    "più":{
     "lemma":"più",
     "en":"more",
     "pos":"adverb",
     "role":"«più di» = more than"
    },
    "undicimila":{
     "lemma":"undicimila",
     "en":"eleven thousand",
     "pos":"number"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"some",
     "pos":"adjective / pronoun",
     "infl":"feminine plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dipinte":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "dipinti":{
     "lemma":"dipingere",
     "en":"painted",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "con":{
     "lemma":"con",
     "en":"with",
     "pos":"preposition"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour, paint",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "rosso":{
     "lemma":"rosso",
     "en":"red",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "altre":{
     "lemma":"altro",
     "en":"others",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "graffiate":{
     "lemma":"graffiare",
     "en":"scratched",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "punta":{
     "lemma":"punta",
     "en":"point, tip",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "metallo":{
     "lemma":"metallo",
     "en":"metal",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di metallo» = (made of) metal"
    },
    "leggiamo":{
     "lemma":"leggere",
     "en":"let's read",
     "pos":"verb",
     "infl":"presente / imperativo, 1st person plural"
    },
    "qualche":{
     "lemma":"qualche",
     "en":"a few, some",
     "pos":"adjective",
     "infl":"always singular",
     "role":"«qualche messaggio» = a few messages"
    },
    "messaggio":{
     "lemma":"messaggio",
     "en":"message",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tradotto":{
     "lemma":"tradurre",
     "en":"translated",
     "pos":"verb",
     "infl":"past participle"
    },
    "in":{
     "lemma":"in",
     "en":"into",
     "pos":"preposition"
    },
    "italiano":{
     "lemma":"italiano",
     "en":"Italian",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "successo":{
     "lemma":"Successo",
     "en":"Successus",
     "pos":"proper noun",
     "role":"a weaver of Pompeii (also: «successo» = success)"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tessitore":{
     "lemma":"tessitore",
     "en":"weaver",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ama":{
     "lemma":"amare",
     "en":"loves",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "iris":{
     "lemma":"Iris",
     "en":"Iris",
     "pos":"proper noun"
    },
    "ragazza":{
     "lemma":"ragazza",
     "en":"girl, young woman",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "che":{
     "lemma":"che",
     "en":"who, that",
     "pos":"pronoun",
     "infl":"relative"
    },
    "lavora":{
     "lemma":"lavorare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "osteria":{
     "lemma":"osteria",
     "en":"tavern, inn",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "lui":{
     "lemma":"lui",
     "en":"he",
     "pos":"pronoun",
     "infl":"subject"
    },
    "la@b3":{
     "lemma":"la",
     "en":"her",
     "pos":"pronoun",
     "infl":"direct object, feminine singular"
    },
    "ma":{
     "lemma":"ma",
     "en":"but",
     "pos":"conjunction"
    },
    "lei":{
     "lemma":"lei",
     "en":"she",
     "pos":"pronoun",
     "infl":"subject"
    },
    "non":{
     "lemma":"non",
     "en":"not",
     "pos":"adverb"
    },
    "lo@b3":{
     "lemma":"lo",
     "en":"him",
     "pos":"pronoun",
     "infl":"direct object, masculine singular"
    },
    "considera":{
     "lemma":"considerare",
     "en":"takes notice of, cares about",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non lo considera» = she ignores him"
    },
    "manifesti":{
     "lemma":"manifesto",
     "en":"posters, notices",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "elettorali":{
     "lemma":"elettorale",
     "en":"election",
     "pos":"adjective",
     "infl":"plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "grandi":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"plural"
    },
    "chi":{
     "lemma":"chi",
     "en":"whoever, who",
     "pos":"pronoun"
    },
    "passava":{
     "lemma":"passare",
     "en":"walked past",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "li@b5":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i manifesti»"
    },
    "leggeva":{
     "lemma":"leggere",
     "en":"read, used to read",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "votava":{
     "lemma":"votare",
     "en":"voted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "quel":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quando":{
     "lemma":"quando",
     "en":"when",
     "pos":"conjunction"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug, excavated",
     "pos":"verb",
     "infl":"past participle"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "li@c1":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i graffiti»"
    },
    "copiati":{
     "lemma":"copiare",
     "en":"copied",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"agrees with «li»"
    },
    "fortuna":{
     "lemma":"fortuna",
     "en":"luck",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«per fortuna» = luckily"
    },
    "novanta":{
     "lemma":"novanta",
     "en":"ninety",
     "pos":"number"
    },
    "cento":{
     "lemma":"cento",
     "en":"hundred",
     "pos":"number",
     "role":"«per cento» = per cent"
    },
    "quelle":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente",
     "role":"«non c'è più» = it's not there any more, it's gone"
    },
    "sole":{
     "lemma":"sole",
     "en":"sun",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pioggia":{
     "lemma":"pioggia",
     "en":"rain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "le@c3":{
     "lemma":"le",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, feminine plural",
     "role":"stands for «le scritte»"
    },
    "cancellate":{
     "lemma":"cancellare",
     "en":"wiped out, erased",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"agrees with «le»"
    },
    "si":{
     "lemma":"si",
     "en":"(one, people)",
     "pos":"pronoun",
     "infl":"impersonal",
     "role":"«si trovano» = are found"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"find, are found",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "ancora":{
     "lemma":"ancora",
     "en":"still",
     "pos":"adverb"
    },
    "sorprese":{
     "lemma":"sorpresa",
     "en":"surprises",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "una":{
     "lemma":"uno",
     "en":"one, a",
     "pos":"article / number",
     "infl":"feminine singular"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola casa» = a single house"
    },
    "casa":{
     "lemma":"casa",
     "en":"house",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "studiosa":{
     "lemma":"studioso",
     "en":"scholar",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "rebecca":{
     "lemma":"Rebecca",
     "en":"Rebecca",
     "pos":"proper noun",
     "role":"Rebecca Benefiel, an American expert on Pompeii's graffiti"
    },
    "benefiel":{
     "lemma":"Benefiel",
     "en":"Benefiel",
     "pos":"proper noun"
    },
    "ottantacinque":{
     "lemma":"ottantacinque",
     "en":"eighty-five",
     "pos":"number"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in (the)",
     "pos":"preposition + article",
     "infl":"masculine singular",
     "role":"«nel 2024» = in 2024"
    },
    "un'altra":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "comparsi":{
     "lemma":"comparire",
     "en":"appeared",
     "pos":"verb",
     "infl":"past participle, masculine plural",
     "role":"«sono comparsi» = came to light"
    },
    "gladiatori":{
     "lemma":"gladiatore",
     "en":"gladiators",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fatti":{
     "lemma":"fare",
     "en":"made",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "carbone":{
     "lemma":"carbone",
     "en":"charcoal, coal",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "li@c7":{
     "lemma":"li",
     "en":"them",
     "pos":"pronoun",
     "infl":"direct object, masculine plural",
     "role":"stands for «i disegni»"
    },
    "bambini":{
     "lemma":"bambino",
     "en":"children",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cinque":{
     "lemma":"cinque",
     "en":"five",
     "pos":"number"
    },
    "sei":{
     "lemma":"sei",
     "en":"six",
     "pos":"number"
    },
    "sette":{
     "lemma":"sette",
     "en":"seven",
     "pos":"number"
    },
    "o":{
     "lemma":"o",
     "en":"or",
     "pos":"conjunction"
    },
    "siamo":{
     "lemma":"essere",
     "en":"we are",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "a":{
     "lemma":"a",
     "en":"in, at, to",
     "pos":"preposition",
     "role":"with towns: a Pompei, a Roma"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"look",
     "pos":"verb",
     "infl":"imperativo, tu"
    },
    "scrivono":{
     "lemma":"scrivere",
     "en":"write",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"everyone",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "solo":{
     "lemma":"solo",
     "en":"only",
     "pos":"adverb"
    },
    "ragazzi":{
     "lemma":"ragazzo",
     "en":"young people, boys",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "schiavi":{
     "lemma":"schiavo",
     "en":"slaves",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "innamorati":{
     "lemma":"innamorato",
     "en":"people in love",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "clienti":{
     "lemma":"cliente",
     "en":"customers",
     "pos":"noun",
     "infl":"plural"
    },
    "politici":{
     "lemma":"politico",
     "en":"politicians",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "un'osteria":{
     "lemma":"osteria",
     "en":"a tavern",
     "pos":"article + noun",
     "infl":"feminine singular",
     "role":"un' before a vowel"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "candidato":{
     "lemma":"candidato",
     "en":"candidate",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "cancellano":{
     "lemma":"cancellare",
     "en":"wipe out",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "disegna":{
     "lemma":"disegnare",
     "en":"draws",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "i":{
     "lemma":"il",
     "en":"the",
     "pos":"article",
     "infl":"masculine plural"
    },
    "molte":{
     "lemma":"molto",
     "en":"a lot of, many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ci":{
     "lemma":"ci",
     "en":"there",
     "pos":"adverb",
     "role":"«non ci sono più» = they're not there any more"
    }
   },
   "phrases":[
    {
     "it":"più di",
     "en":"more than"
    },
    {
     "it":"per fortuna",
     "en":"luckily"
    },
    {
     "it":"non c'è più",
     "en":"it's gone, it's not there any more"
    },
    {
     "it":"per cento",
     "en":"per cent"
    },
    {
     "it":"una sola casa",
     "en":"a single house"
    },
    {
     "it":"fatto con il carbone",
     "en":"made with charcoal"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g06",
    "title":"A Pompei, in una strada: le preposizioni",
    "titleEn":"In Pompeii, in a street: prepositions",
    "slides":[
     {"tab":"Dove?","title":"Where? a, in, su","sub":"A with towns (a Pompei, a Roma), in with countries and inside places (in Italia, in un'osteria), su for on (su un muro).","columns":[{"head":"a","rows":[{"it":"{a} Pompei"},{"it":"{a} Napoli"}]},{"head":"in","rows":[{"it":"{in} Italia"},{"it":"{in} una strada"}]},{"head":"su","accent":true,"rows":[{"it":"{su} un muro"},{"it":"{sui} muri"}]}],"examples":[{"it":"Siamo {a} Pompei, {in} una strada.","en":"We're in Pompeii, in a street."},{"it":"Iris lavora {in} un'osteria.","en":"Iris works in a tavern."}]},
     {"tab":"Di, con","title":"Of and with: di, con","sub":"Di = of (il nome di Iris). Con = with (con il carbone). Di and su join the article: di + il = del, su + i = sui.","examples":[{"it":"Il nome {del} candidato.","en":"The candidate's name."},{"it":"Le persone scrivono {sui} muri.","en":"People write on the walls."},{"it":"Un caffè {con} il latte, per favore.","en":"A coffee with milk, please."}],"fox":"English «Iris's name» is Italian «il nome di Iris»: no 's!"}
    ],
    "more":["Da = from: vengo da Londra.","Per = for: un messaggio per te."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g03","title":"Ama, lavora, disegna: i verbi in -are","titleEn":"Loves, works, draws: -are verbs","slides":[{"tab":"-are","title":"Present of -are verbs","sub":"Drop -are, add -o, -i, -a, -iamo, -ate, -ano.","columns":[{"head":"amare","rows":[{"left":"io","it":"am{o}"},{"left":"tu","it":"am{i}"},{"left":"lui/lei","it":"am{a}"},{"left":"noi","it":"am{iamo}"},{"left":"voi","it":"am{ate}"},{"left":"loro","it":"am{ano}"}]}],"examples":[{"it":"Successo {ama} Iris. Iris {lavora} in un'osteria.","en":"Successus loves Iris. Iris works in a tavern."}]}],"more":["Most Italian verbs end in -are: parlare, mangiare, guardare."]},
     "exercises":[{"id":"p2a-pk3-lavora","kind":"vocab","mode":"gap","sentence":"Iris ___ in un'osteria. (lavorare)","en":"Iris works in a tavern.","answer":"lavora","tags":["grammar:g03"],"hint":"Lei: -a.","explain":"Lavora."},{"id":"p2a-pk3-disegnano","kind":"vocab","mode":"gap","sentence":"I bambini ___ i gladiatori. (disegnare)","en":"The children draw the gladiators.","answer":"disegnano","tags":["grammar:g03"],"hint":"Loro: -ano.","explain":"Disegnano."},{"id":"p2a-pk3-parlo","kind":"sounds","a":"Io parla italiano.","b":"Io parlo italiano.","correct":1,"en":"I speak Italian.","tags":["grammar:g03"],"hint":"Io: -o.","why":"Io parlo.","explain":"Parlo."}]
    },
    {
     "grammar":{"stepId":"g41","title":"Il muro, la casa, i disegni: gli articoli","titleEn":"The wall, the house, the drawings: articles","slides":[{"tab":"Il, la, i, le","title":"The","sub":"il (masculine), la (feminine), i (masculine plural), le (feminine plural). Before a vowel: l'. A/an: un, una, un'.","examples":[{"it":"{Il} sole e {la} pioggia cancellano {le} scritte.","en":"The sun and the rain wipe out the writing."},{"it":"{Una} barca, {un} pavone e {un} cervo.","en":"A boat, a peacock and a deer."}]}],"more":["Lo, gli, uno before s + consonant and z: lo studente, gli zaini."]},
     "exercises":[{"id":"p2a-pk41-il","kind":"vocab","mode":"gap","sentence":"___ sole e la pioggia. (the)","en":"The sun and the rain.","answer":"Il","alt":["il"],"tags":["grammar:g41"],"hint":"Sole: masculine.","explain":"Il sole."},{"id":"p2a-pk41-le","kind":"vocab","mode":"gap","sentence":"Guarda ___ case! (the)","en":"Look at the houses!","answer":"le","tags":["grammar:g41"],"hint":"Case: feminine plural.","explain":"Le case."},{"id":"p2a-pk41-un","kind":"sounds","a":"una pavone","b":"un pavone","correct":1,"en":"a peacock","tags":["grammar:g41"],"hint":"Pavone: masculine.","why":"Un + masculine.","explain":"Un pavone."}]
    }
   ],
   "practice1":[
    {
     "id":"p2a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g06"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p2a-gap-a",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Siamo ___ Pompei. (in)",
     "en":"We're in Pompeii.",
     "answer":"a",
     "tags":["grammar:g06"],
     "hint":"A town.",
     "explain":"A Pompei."
    },
    {
     "id":"p2a-gap-in",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Iris lavora ___ un'osteria.",
     "en":"Iris works in a tavern.",
     "answer":"in",
     "tags":["grammar:g06"],
     "hint":"Inside a place.",
     "explain":"In un'osteria."
    },
    {
     "id":"p2a-build-latte",
     "kind":"build",
     "en":"A coffee with milk, please.",
     "tiles":["Un","caffè","con","il","latte,","per","favore"],
     "extra":["di","su"],
     "tags":["grammar:g06","phrase:bar"],
     "hint":"With = con.",
     "explain":"Un caffè con il latte, per favore."
    },
    {
     "id":"p2a-sounds-italia",
     "kind":"sounds",
     "a":"Abito a Italia.",
     "b":"Abito in Italia.",
     "correct":1,
     "en":"I live in Italy.",
     "tags":["grammar:g06"],
     "hint":"A country.",
     "why":"In + country.",
     "explain":"In Italia."
    },
    {
     "id":"p2a-gap-foto",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, ci può fare una ___, per favore?",
     "en":"Excuse me, could you take a photo of us, please?",
     "answer":"foto",
     "tags":["vocab:foto","phrase:photo"],
     "hint":"Photo.",
     "explain":"Una foto."
    }
   ],
   "practice2":[
    {
     "id":"p2a-listen-sui",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a4",
     "gapped":"Le persone scrivono ___ muri.",
     "answer":"sui",
     "tags":["grammar:g06","story:part1"],
     "hint":"On the.",
     "explain":"Su + i = sui."
    },
    {
     "id":"p2a-recall-strada",
     "kind":"vocab",
     "mode":"recall",
     "en":"street",
     "answer":"strada",
     "alt":["la strada"],
     "tags":["vocab:strada"],
     "hint":"Siamo in una ___.",
     "explain":"La strada."
    },
    {
     "id":"p2a-recall-casa",
     "kind":"vocab",
     "mode":"recall",
     "en":"house",
     "answer":"casa",
     "alt":["la casa"],
     "tags":["vocab:casa"],
     "hint":"I muri delle ___.",
     "explain":"La casa, le case."
    }
   ],
   "makeItYours":{
    "prompt":"Il tuo messaggio per un muro di Pompei",
    "en":"Your message for a wall in Pompeii",
    "hints":["Pick the words for each line: your message appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Chi","it":"l'oste","en":"the innkeeper"},
     {"group":"Chi","it":"il candidato","en":"the candidate"},
     {"group":"Chi","it":"il vicino","en":"the neighbour"},
     {"group":"Verbi","it":"amo","en":"I love"},
     {"group":"Verbi","it":"votate","en":"vote (all of you)"},
     {"group":"Verbi","it":"non bevete","en":"don't drink"},
     {"group":"Pronomi","it":"lo","en":"him, it"},
     {"group":"Pronomi","it":"la","en":"her, it"},
     {"group":"Pronomi","it":"li","en":"them"},
     {"group":"Pronomi","it":"le","en":"them (f.)"}
    ],
    "starter":"Io amo…",
    "minWords":10,
    "lessonWords":["amo","votate","vino","muro","a","in","su","di","con"],
    "example":"Io amo Giulia! Votate Sabino! Oste, il tuo vino è pieno d'acqua! Ciao da Pompei!",
    "speaking":{
     "prompt":"Leggi il tuo messaggio ad alta voce.",
     "en":"Read your message out loud."
    },
    "frames":[
     {"it":"Io amo ___!","en":"I love …!","options":[["Iris|Iris","Giulia|Giulia","Marco|Marco","il vino|wine"]]},
     {"it":"Votate ___!","en":"Vote for …!","options":[["Sabino|Sabinus","Vatia|Vatia","il mio amico|my friend"]]},
     {"it":"Oste, il tuo vino è ___!","en":"Innkeeper, your wine is …!","options":[["buono|good","cattivo|bad","caro|expensive","pieno d'acqua|full of water"]]},
     {"it":"Scrivo ___ un pennello.","en":"I write … a brush.","options":[["!con|with","per|with","tra|with"]],"why":["with = con."]},
     {"it":"Il mio disegno: ___.","en":"My drawing: ….","options":[["una barca|a boat","un pavone|a peacock","un gladiatore|a gladiator","un cane|a dog"]]},
     {"it":"Abito ___ Pompei.","en":"I live … Pompeii.","options":[["!a|in","in|in","da|in"]],"why":["with a town, use a: abito a Pompei."]},
     {"it":"Ciao ___ ___!","en":"Hello … …!","options":[["!da|from","di|from","in|from"],["Pompei|Pompeii","Roma|Rome","Napoli|Naples"]],"why":["greetings from a place: ciao da…"]}
    ],
    "blocks":[
     {"type":"words","id":"pompei/graffiti@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il muro stanco",
    "titleEn":"The tired wall",
    "fact":"Su un muro qualcuno scrive: «O muro, tante persone scrivono su di te. Perché non cadi?» Un graffito contro i graffiti!",
    "factEn":"On a wall in Pompeii someone wrote: «I'm amazed, O wall, that you haven't collapsed yet: you carry the boring writings of so many people!» A graffito against graffiti!",
    "imageId":"notice-door",
    "sourceIds":["smith-graffiti"],
    "kind":"quote",
    "tags":["pompeii","writing"],
    "original":{
     "text":"Admiror, o paries, te non cecidisse ruinis, qui tot scriptorum taedia sustineas.",
     "lang":"la",
     "langName":"Latino · the original graffito",
     "ref":"Pompei, I secolo d.C."
    }
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"I secolo d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 },
 "gladiatori":{
  "journey":{
   "id":"pompei/gladiatori@A2",
   "lessonKey":"pompei/gladiatori",
   "level":"A2",
   "minutes":20,
   "title":"I gladiatori di Pompei",
   "titleEn":"The Gladiators of Pompeii",
   "labels":{
    "hook":"All'anfiteatro",
    "practice1":"Questo e quello",
    "practice2":"Ripasso: i gladiatori"
   },
   "hook":{
    "question":"Nei film i gladiatori combattono sempre fino alla morte. Secondo te, era così?",
    "en":"In films gladiators always fight to the death. Do you think it was like that?",
    "imageId":"amphitheatre",
    "prediction":{
     "options":[{"it":"Sì, sempre","en":"Yes, always"},{"it":"No, non spesso","en":"No, not often"},{"it":"Mai: era tutto finto","en":"Never: it was all fake"}],
     "answer":"Not often: in the 1st century AD about one fight in five ended in a death."
    },
    "warmup":[
     {"it":"l'anfiteatro","en":"amphitheatre"},
     {"it":"il gladiatore","en":"gladiator"},
     {"it":"il tifoso","en":"fan"},
     {"it":"questo / quello","en":"this / that"},
     {"it":"il biglietto","en":"ticket"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Questo, quel, quei: watch how Italian points at things near and far."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Ask yourself which article the noun takes: il giorno → quel giorno, gli elmi → quegli elmi."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell us about a match, a concert or a show you remember."
    },
    "end":{
     "expression":"wink",
     "text":"The stars of the arena ate mostly barley and beans…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'anfiteatro",
     "title":"Il più antico del mondo",
     "titleEn":"The oldest in the world",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"In fondo alla città, vicino alle mura, c'è un grande edificio ovale.","en":"At the far end of the town, near the walls, there's a big oval building."},{"id":"a2","it":"{Questo} è l'anfiteatro di Pompei.","en":"This is the amphitheatre of Pompeii."},{"id":"a3","it":"Due magistrati, Quinzio Valgo e Marco Porcio, lo hanno costruito nel 70 a.C.","en":"Two magistrates, Quinctius Valgus and Marcus Porcius, built it in 70 BC."}]},{"type":"image","imageId":"amphitheatre","float":"right","size":"small"},{"type":"reveal","id":"p3-reveal-posti","q":"Quante persone potevano entrare in questo anfiteatro?","en":"How many people could get into this amphitheatre?","options":[{"it":"Circa duemila","en":"About two thousand"},{"it":"Circa ventimila","en":"About twenty thousand","correct":true},{"it":"Circa duecentomila","en":"About two hundred thousand"}],"reveal":{"it":"Circa ventimila: forse tutta la città! Ed è l'anfiteatro più antico che conosciamo.","en":"About twenty thousand: perhaps the whole town! And it's the oldest amphitheatre we know of.","sourceId":"pp-amphitheatre"}},{"type":"p","sentences":[{"id":"a4","it":"Il giorno dei giochi la gente arrivava presto e cercava un posto.","en":"On the day of the games people arrived early and looked for a seat."},{"id":"a5","it":"Tutti volevano vedere {quei} combattimenti.","en":"Everyone wanted to see those fights."}]},{"type":"useful","id":"p3-useful-biglietti","lead":{"it":"Oggi, per entrare negli scavi, ci vuole un biglietto.","en":"Today, to get into the excavations, you need a ticket."},"it":"Due biglietti, per favore. Quanto costano?","en":"Two tickets, please. How much are they?","when":"At any ticket office: museums, trains, the cinema.","note":"One ticket: «Un biglietto, per favore. Quanto costa?»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i gladiatori",
     "title":"Le star dell'arena",
     "titleEn":"The stars of the arena",
     "blocks":[{"type":"image","imageId":"barracks","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Dietro i teatri c'era un grande cortile con le colonne.","en":"Behind the theatres there was a big courtyard with columns."},{"id":"b2","it":"Lì vivevano e si allenavano i gladiatori.","en":"That's where the gladiators lived and trained."},{"id":"b3","it":"In {quel} cortile gli archeologi hanno trovato elmi e altre armi.","en":"In that courtyard archaeologists found helmets and other weapons."}]},{"type":"image","imageId":"helmet","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b4","it":"Sulle colonne qualcuno ha scritto: «Celado il trace, l'idolo delle ragazze».","en":"On the columns someone wrote: «Celadus the Thracian, the girls' idol»."},{"id":"b5","it":"I gladiatori erano come i calciatori di oggi: avevano tanti fan.","en":"Gladiators were like today's footballers: they had lots of fans.","gap":{"id":"gp-pompei-gladiatori-A2","answer":"erano","options":["erano","era","eravamo"]}}]},{"type":"decide","id":"p3-myth","title":{"it":"Mito o realtà?","en":"Myth or reality?"},"rightLead":"Esatto, è la realtà!","prompt":"Nei film i gladiatori muoiono sempre. Ma com'era davvero?","en":"In films gladiators always die. But what was it really like?","rounds":[{"q":"Quanti combattimenti finivano con la morte di un gladiatore?","en":"How many fights ended with a gladiator's death?","options":[{"it":"Quasi tutti","en":"Almost all of them"},{"it":"Circa uno su cinque","en":"About one in five","real":true},{"it":"Nessuno: era solo uno spettacolo","en":"None: it was just a show"}],"real":{"it":"Nel primo secolo d.C., circa un combattimento su cinque finiva con un morto.","en":"In the 1st century AD about one fight in five ended in a death.","sourceId":"ls-gladiators"}},{"q":"Un gladiatore non ce la fa più. Che cosa fa?","en":"A gladiator can't go on. What does he do?","options":[{"it":"Scappa dall'arena","en":"He runs out of the arena"},{"it":"Alza un dito per chiedere di fermarsi","en":"He raises a finger to ask to stop","real":true},{"it":"Butta l'elmo per terra","en":"He throws his helmet on the ground"}],"real":{"it":"Alzava un dito. C'era anche un arbitro, che controllava il combattimento.","en":"He raised a finger. There was also a referee, who watched over the fight.","sourceId":"ls-gladiators"}},{"q":"Che cosa mangiavano i gladiatori?","en":"What did gladiators eat?","options":[{"it":"Tanta carne","en":"Lots of meat"},{"it":"Soprattutto orzo e fagioli","en":"Mostly barley and beans","real":true},{"it":"Pesce e frutta","en":"Fish and fruit"}],"real":{"it":"Le ossa dei gladiatori di Efeso, in Turchia, raccontano una dieta quasi vegetariana. Li chiamavano «mangiatori d'orzo».","en":"The bones of gladiators from Ephesus, in Turkey, show an almost vegetarian diet. They were called «barley eaters».","sourceId":"nm-diet"}}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la rissa del 59",
     "title":"Pompei contro Nocera",
     "titleEn":"Pompeii against Nuceria",
     "blocks":[{"type":"image","imageId":"riot","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nel 59 d.C. all'anfiteatro arrivano anche molti tifosi di Nocera, una città vicina.","en":"In AD 59 lots of fans from Nuceria, a nearby town, also come to the amphitheatre."},{"id":"c2","it":"Prima volano gli insulti, poi le pietre, poi le spade.","en":"First insults fly, then stones, then swords."},{"id":"c3","it":"È una rissa terribile, e ci sono molti morti.","en":"It's a terrible brawl, and many people die."}]},{"type":"p","sentences":[{"id":"c4","it":"{Questa} pittura racconta {quel} giorno: si vedono l'anfiteatro e la gente che combatte.","en":"This painting tells the story of that day: you can see the amphitheatre and people fighting."},{"id":"c5","it":"A Roma il Senato decide: niente giochi a Pompei per dieci anni!","en":"In Rome the Senate decides: no games in Pompeii for ten years!"},{"id":"c6","it":"Ma dopo il terremoto del 62 d.C. il divieto finisce.","en":"But after the earthquake of AD 62 the ban ends."}]},{"type":"truefalse","id":"p3-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"L'anfiteatro di Pompei è il più antico che conosciamo.","en":"Pompeii's amphitheatre is the oldest we know of.","answer":true,"why":{"it":"Sì, è del 70 a.C.","en":"Yes, it's from 70 BC."},"sourceId":"pp-amphitheatre"},{"it":"Quasi tutti i combattimenti finivano con un morto.","en":"Almost all fights ended in a death.","answer":false,"why":{"it":"No: circa uno su cinque.","en":"No: about one in five."},"sourceId":"ls-gladiators"},{"it":"Dopo la rissa, il Senato ha chiuso l'anfiteatro.","en":"After the brawl the Senate closed the amphitheatre.","answer":true,"why":{"it":"Sì, per dieci anni, ma il divieto è finito prima.","en":"Yes, for ten years, but the ban ended sooner."},"sourceId":"pp-amphitheatre"}]},{"type":"exercise","ex":{"id":"p3-recall-tifosi","kind":"vocab","mode":"recall","en":"fans (of a team)","answer":"tifosi","alt":["i tifosi"],"tags":["vocab:tifosi"],"hint":"I ___ di Nocera.","explain":"Il tifoso, i tifosi: a word from football."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "fondo":{
     "lemma":"fondo",
     "en":"bottom, far end",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in fondo a» = at the far end of"
    },
    "alle":{
     "lemma":"a + le",
     "en":"to the, at the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "vicino":{
     "lemma":"vicino",
     "en":"near",
     "pos":"adverb",
     "role":"«vicino a» = near"
    },
    "mura":{
     "lemma":"mura",
     "en":"city walls",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"the plural of «muro» for city walls"
    },
    "edificio":{
     "lemma":"edificio",
     "en":"building",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ovale":{
     "lemma":"ovale",
     "en":"oval",
     "pos":"adjective",
     "infl":"singular"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective / pronoun",
     "infl":"masculine singular"
    },
    "anfiteatro":{
     "lemma":"anfiteatro",
     "en":"amphitheatre",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "magistrati":{
     "lemma":"magistrato",
     "en":"magistrates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "quinzio":{
     "lemma":"Quinzio",
     "en":"Quinctius",
     "pos":"proper noun"
    },
    "valgo":{
     "lemma":"Valgo",
     "en":"Valgus",
     "pos":"proper noun"
    },
    "marco":{
     "lemma":"Marco",
     "en":"Marcus",
     "pos":"proper noun"
    },
    "porcio":{
     "lemma":"Porcio",
     "en":"Porcius",
     "pos":"proper noun"
    },
    "costruito":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"past participle"
    },
    "a.c.":{
     "lemma":"avanti Cristo",
     "en":"BC",
     "pos":"abbreviation",
     "role":"«avanti Cristo» = before Christ"
    },
    "quante":{
     "lemma":"quanto",
     "en":"how many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "entrare":{
     "lemma":"entrare",
     "en":"get in, enter",
     "pos":"verb",
     "infl":"infinitive"
    },
    "circa":{
     "lemma":"circa",
     "en":"about",
     "pos":"adverb"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number"
    },
    "duecentomila":{
     "lemma":"duecentomila",
     "en":"two hundred thousand",
     "pos":"number"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "tutta":{
     "lemma":"tutto",
     "en":"the whole",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "conosciamo":{
     "lemma":"conoscere",
     "en":"we know",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giochi":{
     "lemma":"gioco",
     "en":"games",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "arrivava":{
     "lemma":"arrivare",
     "en":"arrived, used to arrive",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "presto":{
     "lemma":"presto",
     "en":"early",
     "pos":"adverb"
    },
    "cercava":{
     "lemma":"cercare",
     "en":"looked for",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "posto":{
     "lemma":"posto",
     "en":"seat, place",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vedere":{
     "lemma":"vedere",
     "en":"see",
     "pos":"verb",
     "infl":"infinitive"
    },
    "quei":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"before a consonant"
    },
    "combattimenti":{
     "lemma":"combattimento",
     "en":"fights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dietro":{
     "lemma":"dietro",
     "en":"behind",
     "pos":"preposition"
    },
    "teatri":{
     "lemma":"teatro",
     "en":"theatres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "c'era":{
     "lemma":"esserci",
     "en":"there was",
     "pos":"verb",
     "infl":"imperfetto"
    },
    "cortile":{
     "lemma":"cortile",
     "en":"courtyard",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "colonne":{
     "lemma":"colonna",
     "en":"columns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "lì":{
     "lemma":"lì",
     "en":"there",
     "pos":"adverb"
    },
    "vivevano":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "si":{
     "lemma":"si",
     "en":"(themselves)",
     "pos":"pronoun",
     "infl":"reflexive",
     "role":"«si allenavano» = they trained"
    },
    "allenavano":{
     "lemma":"allenarsi",
     "en":"trained",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "quel":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"before a consonant"
    },
    "elmi":{
     "lemma":"elmo",
     "en":"helmets",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "armi":{
     "lemma":"arma",
     "en":"weapons",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sulle":{
     "lemma":"su + le",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "qualcuno":{
     "lemma":"qualcuno",
     "en":"someone",
     "pos":"pronoun"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "celado":{
     "lemma":"Celado",
     "en":"Celadus",
     "pos":"proper noun",
     "role":"a gladiator of Pompeii"
    },
    "trace":{
     "lemma":"trace",
     "en":"Thracian",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a type of gladiator, armed like a warrior from Thrace"
    },
    "idolo":{
     "lemma":"idolo",
     "en":"idol",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ragazze":{
     "lemma":"ragazza",
     "en":"girls",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "calciatori":{
     "lemma":"calciatore",
     "en":"footballers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "arrivano":{
     "lemma":"arrivare",
     "en":"arrive",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tifosi":{
     "lemma":"tifoso",
     "en":"fans",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"the word for sports fans"
    },
    "nocera":{
     "lemma":"Nocera",
     "en":"Nuceria",
     "pos":"proper noun",
     "role":"a town near Pompeii (today Nocera)"
    },
    "vicina":{
     "lemma":"vicino",
     "en":"nearby",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "volano":{
     "lemma":"volare",
     "en":"fly",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "insulti":{
     "lemma":"insulto",
     "en":"insults",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "spade":{
     "lemma":"spada",
     "en":"swords",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "rissa":{
     "lemma":"rissa",
     "en":"brawl",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "morti":{
     "lemma":"morto",
     "en":"dead (people)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«ci sono molti morti» = many people die"
    },
    "questa":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "pittura":{
     "lemma":"pittura",
     "en":"painting",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "racconta":{
     "lemma":"raccontare",
     "en":"tells (the story of)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vedono":{
     "lemma":"vedere",
     "en":"see",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si vedono» = you can see"
    },
    "combatte":{
     "lemma":"combattere",
     "en":"fights",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "roma":{
     "lemma":"Roma",
     "en":"Rome",
     "pos":"proper noun"
    },
    "senato":{
     "lemma":"Senato",
     "en":"Senate",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "decide":{
     "lemma":"decidere",
     "en":"decides",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "niente":{
     "lemma":"niente",
     "en":"no, nothing",
     "pos":"pronoun",
     "role":"«niente giochi» = no games"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"after",
     "pos":"preposition"
    },
    "terremoto":{
     "lemma":"terremoto",
     "en":"earthquake",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "divieto":{
     "lemma":"divieto",
     "en":"ban",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "finisce":{
     "lemma":"finire",
     "en":"ends",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"in fondo a",
     "en":"at the far end of"
    },
    {
     "it":"vicino a",
     "en":"near"
    },
    {
     "it":"il giorno dei giochi",
     "en":"the day of the games"
    },
    {
     "it":"cercare un posto",
     "en":"to look for a seat"
    },
    {
     "it":"come i calciatori di oggi",
     "en":"like today's footballers"
    },
    {
     "it":"non ce la fa più",
     "en":"he can't go on"
    },
    {
     "it":"ci sono molti morti",
     "en":"many people die"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g49",
    "title":"Questo anfiteatro, quel giorno: questo e quello",
    "titleEn":"This amphitheatre, that day: questo and quello",
    "slides":[
     {"tab":"Questo","title":"This: questo, questa, questi, queste","sub":"Questo (this, close to you) agrees like an adjective in -o. Before a vowel: quest'anfiteatro.","columns":[{"head":"singolare","rows":[{"it":"{questo} elmo"},{"it":"{questa} pittura"}]},{"head":"plurale","accent":true,"rows":[{"it":"{questi} gladiatori"},{"it":"{queste} colonne"}]}],"examples":[{"it":"{Questo} è l'anfiteatro di Pompei.","en":"This is the amphitheatre of Pompeii."},{"it":"{Questa} pittura racconta quel giorno.","en":"This painting tells the story of that day."}],"fox":"Pointing in a shop: «Vorrei questo, per favore.»"},
     {"tab":"Quello","title":"That: quello changes like the article","sub":"Quello (that, far away) takes the endings of il, lo, l', i, gli, la, le: quel giorno, quello stadio, quell'elmo, quei combattimenti, quegli elmi, quella rissa, quelle spade.","columns":[{"head":"il / i","rows":[{"it":"{quel} giorno"},{"it":"{quei} combattimenti"}]},{"head":"l' / gli","rows":[{"it":"{quell'}elmo"},{"it":"{quegli} elmi"}]},{"head":"la / le","accent":true,"rows":[{"it":"{quella} rissa"},{"it":"{quelle} spade"}]}],"examples":[{"it":"In {quel} cortile gli archeologi hanno trovato elmi.","en":"In that courtyard archaeologists found helmets."}]}
    ],
    "more":["Alone, as a pronoun, quello has regular forms: quello, quella, quelli, quelle. «Quale vuoi? Quello!»"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g14","title":"Vivevano, si allenavano: l'imperfetto","titleEn":"They lived, they trained: the imperfect","slides":[{"tab":"Abitudini","title":"How things used to be","sub":"The imperfetto describes habits and situations in the past: -avo, -evo, -ivo… Third person plural: -avano, -evano, -ivano.","examples":[{"it":"Lì {vivevano} e si {allenavano} i gladiatori.","en":"That's where the gladiators lived and trained."},{"it":"La gente {arrivava} presto e {cercava} un posto.","en":"People arrived early and looked for a seat."},{"it":"I gladiatori {erano} come i calciatori di oggi.","en":"Gladiators were like today's footballers."}],"fox":"Essere is irregular: ero, eri, era, eravamo, eravate, erano."}],"more":["Da bambino giocavo a calcio = as a child I used to play football."]},
     "exercises":[{"id":"p3-pk14-vivevano","kind":"vocab","mode":"gap","sentence":"I gladiatori ___ dietro i teatri. (vivere)","en":"The gladiators lived behind the theatres.","answer":"vivevano","tags":["grammar:g14"],"hint":"-ere → -evano.","explain":"Vivevano."},{"id":"p3-pk14-erano","kind":"vocab","mode":"gap","sentence":"I gladiatori ___ famosi. (essere)","en":"Gladiators were famous.","answer":"erano","tags":["grammar:g14"],"hint":"Irregular.","explain":"Erano."},{"id":"p3-pk14-giocavo","kind":"sounds","a":"Da bambino giocavo a calcio.","b":"Da bambino giocava a calcio io.","correct":0,"en":"As a child I used to play football.","tags":["grammar:g14"],"hint":"Io: -avo.","why":"Io giocavo.","explain":"Giocavo."}]
    },
    {
     "grammar":{"stepId":"g07","title":"All'anfiteatro, sulle colonne: preposizioni articolate","titleEn":"At the amphitheatre, on the columns: articulated prepositions","slides":[{"tab":"A + il = al","title":"Preposition + article = one word","sub":"a + l' = all', su + le = sulle, di + le = delle, in + il = nel, da + il = dal.","examples":[{"it":"{All'}anfiteatro arrivano molti tifosi.","en":"Lots of fans arrive at the amphitheatre."},{"it":"{Sulle} colonne qualcuno ha scritto un nome.","en":"Someone wrote a name on the columns."},{"it":"L'idolo {delle} ragazze.","en":"The girls' idol."}]}],"more":["Con and per usually stay separate: con il, per la."]},
     "exercises":[{"id":"p3-pk7-sulle","kind":"vocab","mode":"gap","sentence":"___ colonne c'è un nome. (su + le)","en":"On the columns there's a name.","answer":"Sulle","alt":["sulle"],"tags":["grammar:g07"],"hint":"Su + le.","explain":"Sulle."},{"id":"p3-pk7-delle","kind":"vocab","mode":"gap","sentence":"L'idolo ___ ragazze. (di + le)","en":"The girls' idol.","answer":"delle","tags":["grammar:g07"],"hint":"Di + le.","explain":"Delle."},{"id":"p3-pk7-al","kind":"build","en":"I'm going to the stadium.","tiles":["Vado","allo","stadio"],"extra":["al","a"],"tags":["grammar:g07"],"hint":"Stadio: lo stadio.","explain":"A + lo = allo stadio."}]
    }
   ],
   "practice1":[
    {
     "id":"p3-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g49"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p3-gap-questa",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ pittura racconta quel giorno. (this)",
     "en":"This painting tells the story of that day.",
     "answer":"Questa",
     "alt":["questa"],
     "tags":["grammar:g49"],
     "hint":"La pittura: feminine.",
     "explain":"Questa pittura."
    },
    {
     "id":"p3-gap-quel",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"In ___ cortile vivevano i gladiatori. (that)",
     "en":"The gladiators lived in that courtyard.",
     "answer":"quel",
     "tags":["grammar:g49"],
     "hint":"Il cortile → ?",
     "explain":"Il → quel."
    },
    {
     "id":"p3-sounds-quegli",
     "kind":"sounds",
     "a":"quei elmi",
     "b":"quegli elmi",
     "correct":1,
     "en":"those helmets",
     "tags":["grammar:g49"],
     "hint":"Gli elmi.",
     "why":"Gli → quegli.",
     "explain":"Quegli elmi."
    },
    {
     "id":"p3-build-vorrei",
     "kind":"build",
     "en":"I'd like that one, please.",
     "tiles":["Vorrei","quello,","per","favore"],
     "extra":["quel","questi"],
     "tags":["grammar:g49","phrase:shop"],
     "hint":"On its own: quello.",
     "explain":"«Vorrei quello, per favore.»"
    },
    {
     "id":"p3-gap-biglietti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Due ___, per favore. Quanto costano?",
     "en":"Two tickets, please. How much are they?",
     "answer":"biglietti",
     "tags":["vocab:biglietto","phrase:tickets"],
     "hint":"Il biglietto, i …",
     "explain":"Biglietti."
    },
    {
     "id":"p3-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Due magistrati costruiscono l'anfiteatro.","I tifosi di Pompei e di Nocera fanno una rissa.","Il Senato vieta i giochi per dieci anni.","Un terremoto colpisce Pompei e il divieto finisce."],
     "tags":["story:part1","story:part3"],
     "hint":"70 BC, AD 59, then the ban, then AD 62.",
     "explain":"70 BC, the brawl of 59, the ban, the earthquake of 62."
    }
   ],
   "practice2":[
    {
     "id":"p3-listen-questo",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a2",
     "gapped":"___ è l'anfiteatro di Pompei.",
     "answer":"Questo",
     "tags":["grammar:g49","story:part1"],
     "hint":"This.",
     "explain":"Questo."
    },
    {
     "id":"p3-recall-posto",
     "kind":"vocab",
     "mode":"recall",
     "en":"seat, place",
     "answer":"posto",
     "alt":["il posto"],
     "tags":["vocab:posto"],
     "hint":"Scusi, questo ___ è libero?",
     "explain":"«Questo posto è libero?» = is this seat free? Useful on trains!"
    },
    {
     "id":"p3-gap-libero",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Scusi, questo posto è ___? (free)",
     "en":"Excuse me, is this seat free?",
     "answer":"libero",
     "tags":["vocab:libero","phrase:train"],
     "hint":"Free, not taken.",
     "explain":"Libero = free (not taken)."
    },
    {
     "id":"p3-recall-presto",
     "kind":"vocab",
     "mode":"recall",
     "en":"early",
     "answer":"presto",
     "tags":["vocab:presto"],
     "hint":"La gente arrivava ___.",
     "explain":"Presto ↔ tardi (late)."
    }
   ],
   "makeItYours":{
    "prompt":"Racconta uno spettacolo che ricordi: una partita, un concerto, una festa.",
    "en":"Tell us about a show you remember: a match, a concert, a party.",
    "hints":["Describe the day with the imperfetto (c'era, la gente cantava…) and point at things with questo and quello.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"lo stadio","en":"the stadium"},
     {"group":"Dove","it":"il teatro","en":"the theatre"},
     {"group":"Dove","it":"la piazza","en":"the square"},
     {"group":"Com'era","it":"c'era tanta gente","en":"there were lots of people"},
     {"group":"Com'era","it":"faceva caldo","en":"it was hot"},
     {"group":"Com'era","it":"i tifosi cantavano","en":"the fans were singing"},
     {"group":"Indicare","it":"quel giorno","en":"that day"},
     {"group":"Indicare","it":"quella sera","en":"that evening"},
     {"group":"Indicare","it":"questo ricordo","en":"this memory"}
    ],
    "starter":"Quel giorno…",
    "minWords":25,
    "lessonWords":["quel","quella","questo","questa","quei","c'era","era","tifosi","gente","posto"],
    "example":"Quel giorno c'era una partita importante allo stadio. Faceva caldo e c'era tanta gente. Quei tifosi cantavano sempre! Il nostro posto era in alto, ma vedevamo tutto. Questo è uno dei miei ricordi più belli.",
    "speaking":{
     "prompt":"Racconta a voce quello spettacolo, come un cronista sportivo.",
     "en":"Tell the story of that show out loud, like a sports commentator."
    },
    "blocks":[
     {"type":"words","id":"pompei/gladiatori@A2-words"}
    ]
   },
   "funFact":{
    "title":"L'elmo del mirmillone",
    "titleEn":"The murmillo's helmet",
    "fact":"Questo è un elmo di bronzo da gladiatore, del tipo del mirmillone: ha una tesa larga e una visiera con una griglia davanti agli occhi, che si apre come una porta. Nella caserma dei gladiatori di Pompei gli archeologi hanno trovato elmi e altre armi. Un elmo così pesa quasi quattro chili, e lo lucidavano fino a farlo brillare come l'oro!",
    "factEn":"This is a bronze gladiator's helmet of the murmillo type: a wide brim, and a visor with a grille over the eyes that opens like a door. In the gladiators' barracks in Pompeii archaeologists found helmets and other armour. A helmet like this weighs almost eight pounds (about 3.6 kg), and it was polished until it shone like gold!",
    "imageId":"helmet",
    "sourceIds":["er-murmillo","romana-quad"],
    "kind":"artifact",
    "tags":["pompeii"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"70 a.C. – 79 d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/gladiatori@A1",
   "lessonKey":"pompei/gladiatori",
   "level":"A1",
   "minutes":15,
   "title":"I gladiatori di Pompei",
   "titleEn":"The Gladiators of Pompeii",
   "labels":{
    "hook":"All'anfiteatro",
    "practice1":"Mi sveglio, si allenano",
    "practice2":"Ripasso: i gladiatori"
   },
   "hook":{
    "question":"Nei film i gladiatori muoiono sempre. È vero?",
    "en":"In films gladiators always die. Is it true?",
    "imageId":"amphitheatre",
    "prediction":{
     "options":[{"it":"Sì, sempre","en":"Yes, always"},{"it":"No, non spesso","en":"No, not often"},{"it":"Mai: era tutto finto","en":"Never: it was all fake"}],
     "answer":"Not often: in the 1st century AD about one fight in five ended in a death."
    },
    "warmup":[
     {"it":"l'anfiteatro","en":"amphitheatre"},
     {"it":"il gladiatore","en":"gladiator"},
     {"it":"il tifoso","en":"fan"},
     {"it":"questo / quello","en":"this / that"},
     {"it":"il biglietto","en":"ticket"}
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
     "text":"Mi, ti, si, ci, vi, si: the pronoun matches the person."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build the day of a gladiator, or your own day!"
    },
    "end":{
     "expression":"wink",
     "text":"The stars of the arena ate mostly barley and beans…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'anfiteatro",
     "title":"Il più antico del mondo",
     "titleEn":"The oldest in the world",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Questo è l'anfiteatro di Pompei.","en":"This is the amphitheatre of Pompeii."},{"id":"a2","it":"È grande e ovale.","en":"It's big and oval."},{"id":"e1","it":"Due magistrati lo costruiscono nel 70 a.C. È l'anfiteatro più antico che conosciamo.","en":"Two magistrates built it in 70 BC. It's the oldest amphitheatre we know of."}]},{"type":"image","imageId":"amphitheatre","float":"right","size":"small"},{"type":"reveal","id":"p3-reveal-posti","q":"Quante persone entrano?","en":"How many people fit inside?","options":[{"it":"Duemila","en":"Two thousand"},{"it":"Ventimila","en":"Twenty thousand","correct":true},{"it":"Duecentomila","en":"Two hundred thousand"}],"reveal":{"it":"Circa ventimila!","en":"About twenty thousand: perhaps the whole town!","sourceId":"pp-amphitheatre"}},{"type":"p","sentences":[{"id":"a3","it":"Il giorno dei giochi la gente {si sveglia} presto.","en":"On the day of the games people wake up early."},{"id":"a4","it":"Tutti {vanno} all'anfiteatro.","en":"Everyone goes to the amphitheatre."}]},{"type":"useful","id":"p3-useful-biglietti","lead":{"it":"Oggi ci vuole un biglietto.","en":"Today you need a ticket."},"it":"Due biglietti, per favore. Quanto costano?","en":"Two tickets, please. How much are they?","when":"At any ticket office: museums, trains, the cinema."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i gladiatori",
     "title":"Le star dell'arena",
     "titleEn":"The stars of the arena",
     "blocks":[{"type":"image","imageId":"barracks","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Dietro i teatri c'è un grande cortile con le colonne. Lì gli archeologi hanno trovato elmi e armi.","en":"Behind the theatres there was a big courtyard with columns. Archaeologists found helmets and weapons there."},{"id":"b1","it":"Qui i gladiatori vivono e {si allenano}.","en":"Here the gladiators live and train."}]},{"type":"image","imageId":"helmet","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e3","it":"Su una colonna qualcuno ha graffiato il nome di un gladiatore: «Celado il Trace, l'idolo delle ragazze».","en":"On a column someone scratched the name of a gladiator: «Celadus the Thracian, the girls' idol»."},{"id":"b2","it":"Celado è famoso.","en":"Celadus is famous."},{"id":"b4","it":"È l'idolo delle ragazze!","en":"He's the girls' idol!"},{"id":"b3","it":"I gladiatori hanno tanti fan, come i calciatori di oggi.","en":"Gladiators have lots of fans, like today's footballers.","gap":{"id":"gp-pompei-gladiatori-A1","answer":"hanno","options":["hanno","ha","abbiamo"]}}]},{"type":"decide","id":"p3-myth","title":{"it":"Mito o realtà?","en":"Myth or reality?"},"rightLead":"Esatto!","prompt":"Nei film i gladiatori muoiono sempre. È vero?","en":"In films gladiators always die. Is it true?","rounds":[{"q":"Quanti gladiatori muoiono?","en":"How many gladiators die?","options":[{"it":"Quasi tutti","en":"Almost all of them"},{"it":"Uno su cinque","en":"About one fight in five ends in a death","real":true},{"it":"Nessuno","en":"None"}],"real":{"it":"Circa uno su cinque.","en":"In the 1st century AD about one fight in five ended in a death.","sourceId":"ls-gladiators"}},{"q":"Un gladiatore è stanco. Che cosa fa?","en":"A gladiator is exhausted. What does he do?","options":[{"it":"Scappa","en":"He runs away"},{"it":"Alza un dito","en":"He raises a finger to ask to stop","real":true},{"it":"Dorme","en":"He sleeps"}],"real":{"it":"Alza un dito.","en":"He raises a finger. A referee watched over the fight.","sourceId":"ls-gladiators"}},{"q":"Che cosa mangiano i gladiatori?","en":"What do gladiators eat?","options":[{"it":"Carne","en":"Meat"},{"it":"Orzo e fagioli","en":"Barley and beans","real":true},{"it":"Pesce","en":"Fish"}],"real":{"it":"Orzo e fagioli!","en":"The bones of gladiators from Ephesus show an almost vegetarian diet: they were called «barley eaters».","sourceId":"nm-diet"}}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la rissa del 59",
     "title":"Pompei contro Nocera",
     "titleEn":"Pompeii against Nuceria",
     "blocks":[{"type":"image","imageId":"riot","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e4","it":"Nel 59 d.C. tanti tifosi di Nuceria, una città vicina, vengono ai giochi.","en":"In AD 59 lots of fans from Nuceria, a nearby town, come to the games."},{"id":"c1","it":"I tifosi {si arrabbiano}.","en":"The fans get angry."},{"id":"c2","it":"C'è una rissa terribile.","en":"There's a terrible brawl."},{"id":"e5","it":"Prima volano gli insulti, poi le pietre, poi le spade. Molte persone muoiono.","en":"First insults fly, then stones, then swords. Many people die."}]},{"type":"p","sentences":[{"id":"c3","it":"Questa pittura racconta quel giorno.","en":"This painting tells the story of that day."},{"id":"e6","it":"A Roma il Senato decide: niente giochi a Pompei per dieci anni! Ma dopo il terremoto del 62 d.C. il divieto finisce.","en":"In Rome the Senate decides: no games in Pompeii for ten years! But after the earthquake of AD 62 the ban ends."},{"id":"c4","it":"Il Senato dice: niente giochi!","en":"The Senate says: no games!"}]},{"type":"truefalse","id":"p3-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"L'anfiteatro è molto antico.","en":"The amphitheatre is very old.","answer":true,"why":{"it":"Vero: del 70 a.C.","en":"True: from 70 BC, the oldest we know of."},"sourceId":"pp-amphitheatre"},{"it":"Tutti i gladiatori muoiono.","en":"All gladiators die.","answer":false,"why":{"it":"Falso!","en":"False: about one fight in five ended in a death."},"sourceId":"ls-gladiators"},{"it":"Dopo la rissa non ci sono giochi.","en":"After the brawl there are no games.","answer":true,"why":{"it":"Vero!","en":"True: the Senate banned them, until after the earthquake of AD 62."},"sourceId":"pp-amphitheatre"}]},{"type":"exercise","ex":{"id":"p3a-recall-tifosi","kind":"vocab","mode":"recall","en":"fans (of a team)","answer":"tifosi","alt":["i tifosi"],"tags":["vocab:tifosi"],"hint":"I ___ si arrabbiano.","explain":"Il tifoso, i tifosi."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "fondo":{
     "lemma":"fondo",
     "en":"bottom, far end",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in fondo a» = at the far end of"
    },
    "alle":{
     "lemma":"a + le",
     "en":"to the, at the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "vicino":{
     "lemma":"vicino",
     "en":"near",
     "pos":"adverb",
     "role":"«vicino a» = near"
    },
    "mura":{
     "lemma":"mura",
     "en":"city walls",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"the plural of «muro» for city walls"
    },
    "edificio":{
     "lemma":"edificio",
     "en":"building",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ovale":{
     "lemma":"ovale",
     "en":"oval",
     "pos":"adjective",
     "infl":"singular"
    },
    "questo":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective / pronoun",
     "infl":"masculine singular"
    },
    "anfiteatro":{
     "lemma":"anfiteatro",
     "en":"amphitheatre",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "magistrati":{
     "lemma":"magistrato",
     "en":"magistrates",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "quinzio":{
     "lemma":"Quinzio",
     "en":"Quinctius",
     "pos":"proper noun"
    },
    "valgo":{
     "lemma":"Valgo",
     "en":"Valgus",
     "pos":"proper noun"
    },
    "marco":{
     "lemma":"Marco",
     "en":"Marcus",
     "pos":"proper noun"
    },
    "porcio":{
     "lemma":"Porcio",
     "en":"Porcius",
     "pos":"proper noun"
    },
    "costruito":{
     "lemma":"costruire",
     "en":"built",
     "pos":"verb",
     "infl":"past participle"
    },
    "a.c.":{
     "lemma":"avanti Cristo",
     "en":"BC",
     "pos":"abbreviation",
     "role":"«avanti Cristo» = before Christ"
    },
    "quante":{
     "lemma":"quanto",
     "en":"how many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "potevano":{
     "lemma":"potere",
     "en":"could",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "entrare":{
     "lemma":"entrare",
     "en":"get in, enter",
     "pos":"verb",
     "infl":"infinitive"
    },
    "circa":{
     "lemma":"circa",
     "en":"about",
     "pos":"adverb"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number"
    },
    "duemila":{
     "lemma":"duemila",
     "en":"two thousand",
     "pos":"number"
    },
    "duecentomila":{
     "lemma":"duecentomila",
     "en":"two hundred thousand",
     "pos":"number"
    },
    "forse":{
     "lemma":"forse",
     "en":"perhaps",
     "pos":"adverb"
    },
    "tutta":{
     "lemma":"tutto",
     "en":"the whole",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "conosciamo":{
     "lemma":"conoscere",
     "en":"we know",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "giorno":{
     "lemma":"giorno",
     "en":"day",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giochi":{
     "lemma":"gioco",
     "en":"games",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "arrivava":{
     "lemma":"arrivare",
     "en":"arrived, used to arrive",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "presto":{
     "lemma":"presto",
     "en":"early",
     "pos":"adverb"
    },
    "cercava":{
     "lemma":"cercare",
     "en":"looked for",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "posto":{
     "lemma":"posto",
     "en":"seat, place",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vedere":{
     "lemma":"vedere",
     "en":"see",
     "pos":"verb",
     "infl":"infinitive"
    },
    "quei":{
     "lemma":"quello",
     "en":"those",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"before a consonant"
    },
    "combattimenti":{
     "lemma":"combattimento",
     "en":"fights",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dietro":{
     "lemma":"dietro",
     "en":"behind",
     "pos":"preposition"
    },
    "teatri":{
     "lemma":"teatro",
     "en":"theatres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "c'era":{
     "lemma":"esserci",
     "en":"there was",
     "pos":"verb",
     "infl":"imperfetto"
    },
    "cortile":{
     "lemma":"cortile",
     "en":"courtyard",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "colonne":{
     "lemma":"colonna",
     "en":"columns",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "lì":{
     "lemma":"lì",
     "en":"there",
     "pos":"adverb"
    },
    "vivevano":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "si":{
     "lemma":"si",
     "en":"(themselves)",
     "pos":"pronoun",
     "infl":"reflexive",
     "role":"«si allenavano» = they trained"
    },
    "allenavano":{
     "lemma":"allenarsi",
     "en":"trained",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "quel":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"before a consonant"
    },
    "elmi":{
     "lemma":"elmo",
     "en":"helmets",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "armi":{
     "lemma":"arma",
     "en":"weapons",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sulle":{
     "lemma":"su + le",
     "en":"on the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "qualcuno":{
     "lemma":"qualcuno",
     "en":"someone",
     "pos":"pronoun"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "celado":{
     "lemma":"Celado",
     "en":"Celadus",
     "pos":"proper noun",
     "role":"a gladiator of Pompeii"
    },
    "trace":{
     "lemma":"trace",
     "en":"Thracian",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a type of gladiator, armed like a warrior from Thrace"
    },
    "idolo":{
     "lemma":"idolo",
     "en":"idol",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ragazze":{
     "lemma":"ragazza",
     "en":"girls",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "erano":{
     "lemma":"essere",
     "en":"were",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "calciatori":{
     "lemma":"calciatore",
     "en":"footballers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "avevano":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "arrivano":{
     "lemma":"arrivare",
     "en":"arrive",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tifosi":{
     "lemma":"tifoso",
     "en":"fans",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"the word for sports fans"
    },
    "nocera":{
     "lemma":"Nocera",
     "en":"Nuceria",
     "pos":"proper noun",
     "role":"a town near Pompeii (today Nocera)"
    },
    "vicina":{
     "lemma":"vicino",
     "en":"nearby",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "volano":{
     "lemma":"volare",
     "en":"fly",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "insulti":{
     "lemma":"insulto",
     "en":"insults",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "spade":{
     "lemma":"spada",
     "en":"swords",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "rissa":{
     "lemma":"rissa",
     "en":"brawl",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "terribile":{
     "lemma":"terribile",
     "en":"terrible",
     "pos":"adjective",
     "infl":"singular"
    },
    "morti":{
     "lemma":"morto",
     "en":"dead (people)",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«ci sono molti morti» = many people die"
    },
    "questa":{
     "lemma":"questo",
     "en":"this",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "pittura":{
     "lemma":"pittura",
     "en":"painting",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "racconta":{
     "lemma":"raccontare",
     "en":"tells (the story of)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vedono":{
     "lemma":"vedere",
     "en":"see",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si vedono» = you can see"
    },
    "combatte":{
     "lemma":"combattere",
     "en":"fights",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "roma":{
     "lemma":"Roma",
     "en":"Rome",
     "pos":"proper noun"
    },
    "senato":{
     "lemma":"Senato",
     "en":"Senate",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "decide":{
     "lemma":"decidere",
     "en":"decides",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "niente":{
     "lemma":"niente",
     "en":"no, nothing",
     "pos":"pronoun",
     "role":"«niente giochi» = no games"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"after",
     "pos":"preposition"
    },
    "terremoto":{
     "lemma":"terremoto",
     "en":"earthquake",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "divieto":{
     "lemma":"divieto",
     "en":"ban",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "finisce":{
     "lemma":"finire",
     "en":"ends",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "qui":{
     "lemma":"qui",
     "en":"here",
     "pos":"adverb"
    },
    "vivono":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "si sveglia":{
     "lemma":"svegliarsi",
     "en":"wakes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"reflexive: si + verb"
    },
    "sveglia":{
     "lemma":"svegliarsi",
     "en":"wakes up",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si sveglia»"
    },
    "allenano":{
     "lemma":"allenarsi",
     "en":"train",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si allenano»"
    },
    "arrabbiano":{
     "lemma":"arrabbiarsi",
     "en":"get angry",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«si arrabbiano»"
    },
    "vanno":{
     "lemma":"andare",
     "en":"go",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"irregular"
    },
    "all'anfiteatro":{
     "lemma":"a + l' + anfiteatro",
     "en":"to the amphitheatre",
     "pos":"preposition + article + noun"
    },
    "entrano":{
     "lemma":"entrare",
     "en":"go in, fit",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "famoso":{
     "lemma":"famoso",
     "en":"famous",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dice":{
     "lemma":"dire",
     "en":"says",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"irregular"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "muoiono":{
     "lemma":"morire",
     "en":"die",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"irregular"
    },
    "stanco":{
     "lemma":"stanco",
     "en":"tired, exhausted",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "fa":{
     "lemma":"fare",
     "en":"does",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "scappa":{
     "lemma":"scappare",
     "en":"runs away",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "alza":{
     "lemma":"alzare",
     "en":"raises",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "dito":{
     "lemma":"dito",
     "en":"finger",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: le dita"
    },
    "dorme":{
     "lemma":"dormire",
     "en":"sleeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mangiano":{
     "lemma":"mangiare",
     "en":"eat",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "carne":{
     "lemma":"carne",
     "en":"meat",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "orzo":{
     "lemma":"orzo",
     "en":"barley",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fagioli":{
     "lemma":"fagiolo",
     "en":"beans",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "pesce":{
     "lemma":"pesce",
     "en":"fish",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"none, nobody",
     "pos":"pronoun"
    },
    "molto":{
     "lemma":"molto",
     "en":"very",
     "pos":"adverb"
    }
   },
   "phrases":[
    {
     "it":"in fondo a",
     "en":"at the far end of"
    },
    {
     "it":"vicino a",
     "en":"near"
    },
    {
     "it":"il giorno dei giochi",
     "en":"the day of the games"
    },
    {
     "it":"cercare un posto",
     "en":"to look for a seat"
    },
    {
     "it":"come i calciatori di oggi",
     "en":"like today's footballers"
    },
    {
     "it":"non ce la fa più",
     "en":"he can't go on"
    },
    {
     "it":"ci sono molti morti",
     "en":"many people die"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g13",
    "title":"Si sveglia, si allenano: i verbi riflessivi",
    "titleEn":"Wakes up, they train: reflexive verbs",
    "slides":[
     {"tab":"Mi, ti, si","title":"Verbs with a little pronoun","sub":"Reflexive verbs have a pronoun before the verb: mi, ti, si, ci, vi, si. The infinitive ends in -si: svegliarsi, allenarsi, arrabbiarsi.","columns":[{"head":"svegliarsi","rows":[{"left":"io","it":"{mi} sveglio"},{"left":"tu","it":"{ti} svegli"},{"left":"lui/lei","it":"{si} sveglia"},{"left":"noi","it":"{ci} svegliamo"},{"left":"voi","it":"{vi} svegliate"},{"left":"loro","it":"{si} svegliano"}]}],"examples":[{"it":"La gente {si sveglia} presto.","en":"People wake up early."},{"it":"I gladiatori {si allenano}.","en":"The gladiators train."}]},
     {"tab":"Ogni giorno","title":"Your day","sub":"Many daily-routine verbs are reflexive: mi sveglio, mi alzo, mi lavo, mi vesto, mi chiamo.","examples":[{"it":"{Mi chiamo} Luca.","en":"My name is Luca."},{"it":"La mattina {mi alzo} alle sette.","en":"In the morning I get up at seven."},{"it":"I tifosi {si arrabbiano}.","en":"The fans get angry."}],"fox":"«Come ti chiami?» is the first reflexive verb everybody learns!"}
    ],
    "more":["With volere/potere/dovere: mi voglio alzare or voglio alzarmi."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g04","title":"Vivono, dormono: i verbi in -ere e -ire","titleEn":"They live, they sleep: -ere and -ire verbs","slides":[{"tab":"-ere, -ire","title":"Present of -ere and -ire verbs","sub":"-ere: vivo, vivi, vive, viviamo, vivete, vivono. -ire: dormo, dormi, dorme, dormiamo, dormite, dormono.","examples":[{"it":"I gladiatori {vivono} qui.","en":"The gladiators live here."},{"it":"Il gladiatore {dorme}.","en":"The gladiator sleeps."}]}],"more":["Some -ire verbs add -isc-: capisco, finisci, preferisce."]},
     "exercises":[{"id":"p3a-pk4-vivono","kind":"vocab","mode":"gap","sentence":"I gladiatori ___ qui. (vivere)","en":"The gladiators live here.","answer":"vivono","tags":["grammar:g04"],"hint":"Loro: -ono.","explain":"Vivono."},{"id":"p3a-pk4-dorme","kind":"vocab","mode":"gap","sentence":"Il gladiatore ___. (dormire)","en":"The gladiator sleeps.","answer":"dorme","tags":["grammar:g04"],"hint":"Lui: -e.","explain":"Dorme."},{"id":"p3a-pk4-leggo","kind":"sounds","a":"Io legge un libro.","b":"Io leggo un libro.","correct":1,"en":"I read a book.","tags":["grammar:g04"],"hint":"Io: -o.","why":"Io leggo.","explain":"Leggo."}]
    },
    {
     "grammar":{"stepId":"g10","title":"Vanno, fa, dice: verbi irregolari","titleEn":"They go, he does, it says: irregular verbs","slides":[{"tab":"Andare, fare, dire","title":"Three verbs to learn by heart","sub":"Andare: vado, vai, va, andiamo, andate, vanno. Fare: faccio, fai, fa… Dire: dico, dici, dice…","examples":[{"it":"Tutti {vanno} all'anfiteatro.","en":"Everyone goes to the amphitheatre."},{"it":"Che cosa {fa}? Alza un dito.","en":"What does he do? He raises a finger."},{"it":"Il Senato {dice}: niente giochi!","en":"The Senate says: no games!"}]}],"more":["«Come va?» = how's it going? «Va bene!» = fine!"]},
     "exercises":[{"id":"p3a-pk10-vanno","kind":"vocab","mode":"gap","sentence":"Tutti ___ all'anfiteatro. (andare)","en":"Everyone goes to the amphitheatre.","answer":"vanno","tags":["grammar:g10"],"hint":"Loro.","explain":"Vanno."},{"id":"p3a-pk10-vado","kind":"vocab","mode":"gap","sentence":"Domani ___ a Pompei. (andare, io)","en":"Tomorrow I'm going to Pompeii.","answer":"vado","tags":["grammar:g10"],"hint":"Io.","explain":"Vado."},{"id":"p3a-pk10-va","kind":"build","en":"How's it going? Fine!","tiles":["Come","va?","Va","bene!"],"extra":["vado","fa"],"tags":["grammar:g10","phrase:greetings"],"hint":"Va.","explain":"Come va? Va bene!"}]
    }
   ],
   "practice1":[
    {
     "id":"p3a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g13"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p3a-gap-si",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"I gladiatori ___ allenano.",
     "en":"The gladiators train.",
     "answer":"si",
     "tags":["grammar:g13"],
     "hint":"Loro.",
     "explain":"Si allenano."
    },
    {
     "id":"p3a-gap-mi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ chiamo Anna.",
     "en":"My name is Anna.",
     "answer":"Mi",
     "alt":["mi"],
     "tags":["grammar:g13","phrase:greetings"],
     "hint":"Io.",
     "explain":"Mi chiamo."
    },
    {
     "id":"p3a-build-ti",
     "kind":"build",
     "en":"What's your name?",
     "tiles":["Come","ti","chiami?"],
     "extra":["si","chiamo"],
     "tags":["grammar:g13","phrase:greetings"],
     "hint":"Tu: ti … -i.",
     "explain":"Come ti chiami?"
    },
    {
     "id":"p3a-sounds-alzo",
     "kind":"sounds",
     "a":"La mattina mi alzo alle sette.",
     "b":"La mattina si alzo alle sette.",
     "correct":0,
     "en":"In the morning I get up at seven.",
     "tags":["grammar:g13"],
     "hint":"Io → mi.",
     "why":"Mi alzo.",
     "explain":"Mi alzo."
    },
    {
     "id":"p3a-gap-biglietti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Due ___, per favore.",
     "en":"Two tickets, please.",
     "answer":"biglietti",
     "tags":["vocab:biglietto","phrase:tickets"],
     "hint":"Il biglietto, i …",
     "explain":"Biglietti."
    }
   ],
   "practice2":[
    {
     "id":"p3a-listen-vanno",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a4",
     "gapped":"Tutti ___ all'anfiteatro.",
     "answer":"vanno",
     "tags":["grammar:g10","story:part1"],
     "hint":"They go.",
     "explain":"Vanno."
    },
    {
     "id":"p3a-recall-presto",
     "kind":"vocab",
     "mode":"recall",
     "en":"early",
     "answer":"presto",
     "tags":["vocab:presto"],
     "hint":"Si sveglia ___.",
     "explain":"Presto."
    },
    {
     "id":"p3a-recall-carne",
     "kind":"vocab",
     "mode":"recall",
     "en":"meat",
     "answer":"carne",
     "alt":["la carne"],
     "tags":["vocab:carne"],
     "hint":"Non mangiano tanta ___.",
     "explain":"La carne."
    }
   ],
   "makeItYours":{
    "prompt":"La giornata di un gladiatore",
    "en":"A gladiator's day",
    "hints":["Pick the words for each line: your story appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Dove","it":"lo stadio","en":"the stadium"},
     {"group":"Dove","it":"il teatro","en":"the theatre"},
     {"group":"Dove","it":"la piazza","en":"the square"},
     {"group":"Com'era","it":"c'era tanta gente","en":"there were lots of people"},
     {"group":"Com'era","it":"faceva caldo","en":"it was hot"},
     {"group":"Com'era","it":"i tifosi cantavano","en":"the fans were singing"},
     {"group":"Indicare","it":"quel giorno","en":"that day"},
     {"group":"Indicare","it":"quella sera","en":"that evening"},
     {"group":"Indicare","it":"questo ricordo","en":"this memory"}
    ],
    "starter":"Mi chiamo…",
    "minWords":10,
    "lessonWords":["mi","si","sveglio","alleno","vado","mangio"],
    "example":"Mi chiamo Celado. Mi sveglio presto. Mangio orzo. Mi alleno con la spada. Oggi vado all'anfiteatro!",
    "speaking":{
     "prompt":"Racconta la tua giornata a voce: mi sveglio, mi alzo…",
     "en":"Tell us your day out loud: I wake up, I get up…"
    },
    "frames":[
     {"it":"Mi chiamo ___.","en":"My name is ….","options":[["Celado|Celadus","Cresce|Crescens","Marco|Marco"]]},
     {"it":"___ sveglio ___.","en":"… wake up ….","options":[["!Mi|I","Si|I","Ti|I"],["presto|early","alle sei|at six","tardi|late"]],"ask":["svegliarsi, io"],"why":["io: mi sveglio."]},
     {"it":"Mangio ___.","en":"I eat ….","options":[["orzo|barley","fagioli|beans","pane|bread"]]},
     {"it":"Mi alleno ___.","en":"I train ….","options":[["tutto il giorno|all day","con la spada|with the sword","nel cortile|in the courtyard"]]},
     {"it":"La sera i gladiatori ___.","en":"In the evening the gladiators ….","options":[["!si riposano|rest","ci riposano|rest","si riposa|rest"]],"ask":["riposarsi, loro"],"why":["loro: si riposano."]},
     {"it":"Come ___ chiami?","en":"What's … name?","options":[["!ti|your","si|your","mi|your"]],"why":["tu: ti chiami."]},
     {"it":"Oggi vado ___.","en":"Today I go ….","options":[["all'anfiteatro|to the amphitheatre","a casa|home","al mercato|to the market"]]}
    ],
    "blocks":[
     {"type":"words","id":"pompei/gladiatori@A1-words"}
    ]
   },
   "funFact":{
    "title":"L'elmo del mirmillone",
    "titleEn":"The murmillo's helmet",
    "fact":"Questo è l'elmo di un gladiatore: è di bronzo, ha una griglia davanti agli occhi e pesa quasi quattro chili!",
    "factEn":"This is a bronze gladiator's helmet of the murmillo type: a wide brim, and a visor with a grille over the eyes that opens like a door. In the gladiators' barracks in Pompeii archaeologists found helmets and other armour. A helmet like this weighs almost eight pounds (about 3.6 kg), and it was polished until it shone like gold!",
    "imageId":"helmet",
    "sourceIds":["er-murmillo","romana-quad"],
    "kind":"artifact",
    "tags":["pompeii"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"70 a.C. – 79 d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 },
 "eruzione":{
  "journey":{
   "id":"pompei/eruzione@A2",
   "lessonKey":"pompei/eruzione",
   "level":"A2",
   "minutes":20,
   "title":"L'eruzione del Vesuvio",
   "titleEn":"The Eruption of Vesuvius",
   "labels":{
    "hook":"Il golfo di Napoli, 79 d.C.",
    "practice1":"Imperfetto o passato prossimo?",
    "practice2":"Ripasso: l'eruzione"
   },
   "hook":{
    "question":"Come sappiamo che cosa è successo a Pompei nel 79 d.C.?",
    "en":"How do we know what happened in Pompeii in AD 79?",
    "imageId":"vesuvius",
    "prediction":{
     "options":[{"it":"Da un testimone che l'ha raccontato","en":"From a witness who told the story"},{"it":"Solo dalle rovine","en":"Only from the ruins"},{"it":"Da un dipinto dell'epoca","en":"From a painting of the time"}],
     "answer":"Both from the ruins and from a witness: Pliny the Younger, who watched from across the bay and described it in two letters."
    },
    "warmup":[
     {"it":"il vulcano","en":"volcano"},
     {"it":"la nuvola","en":"cloud"},
     {"it":"la cenere","en":"ash"},
     {"it":"il buio","en":"darkness"},
     {"it":"scappare","en":"to flee"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Era, giocavano… then è esploso! Notice how the story switches tense when something happens."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Background, habits, descriptions: imperfetto. The thing that happened: passato prossimo."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell us about a day when something unexpected happened."
    },
    "end":{
     "expression":"wink",
     "text":"Was it really August? A charcoal scribble says maybe not…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la nuvola",
     "title":"Una nuvola come un pino",
     "titleEn":"A cloud like a pine tree",
     "blocks":[{"type":"image","imageId":"bakery","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Era l'anno 79 d.C. e a Pompei la vita {era} normale.","en":"It was the year AD 79 and in Pompeii life was normal."},{"id":"a2","it":"I fornai {cuocevano} il pane, i bambini {giocavano} nelle strade.","en":"The bakers were baking bread, the children were playing in the streets."},{"id":"a3","it":"Poi, all'improvviso, il Vesuvio {è esploso}.","en":"Then, all of a sudden, Vesuvius exploded."}]},{"type":"image","imageId":"crater","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"A Miseno, dall'altra parte del golfo, c'era un ragazzo di diciassette anni: Plinio il Giovane.","en":"At Misenum, across the bay, there was a seventeen-year-old boy: Pliny the Younger."},{"id":"a5","it":"Molti anni dopo, {ha scritto} due lettere allo storico Tacito e {ha raccontato} tutto.","en":"Many years later, he wrote two letters to the historian Tacitus and told him everything."}]},{"type":"reveal","id":"p4-reveal-cloud","q":"Plinio ha visto una nuvola enorme sopra il vulcano. A che cosa somigliava, secondo lui?","en":"Pliny saw an enormous cloud above the volcano. What did it look like, according to him?","options":[{"it":"A un fungo","en":"A mushroom"},{"it":"A un pino","en":"A pine tree","correct":true},{"it":"A una montagna","en":"A mountain"}],"reveal":{"it":"A un pino! Un tronco alto e dritto, e in cima tanti rami larghi, come i pini di Roma.","en":"A pine tree! A tall, straight trunk, and at the top lots of wide branches, like the umbrella pines of Rome.","sourceId":"pliny-letters"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · due Plinio",
     "title":"Lo zio parte, il nipote resta",
     "titleEn":"The uncle leaves, the nephew stays",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Lo zio di Plinio, Plinio il Vecchio, comandava le navi romane a Miseno.","en":"Pliny's uncle, Pliny the Elder, commanded the Roman ships at Misenum."},{"id":"b2","it":"Era anche uno scienziato, e quella nuvola lo incuriosiva.","en":"He was also a scientist, and that cloud made him curious."}]},{"type":"decide","id":"p4-decide","title":{"it":"Tu sei Plinio il Giovane","en":"You are Pliny the Younger"},"rightLead":"Come il vero Plinio!","prompt":"Hai diciassette anni. Che cosa fai?","en":"You're seventeen. What do you do?","rounds":[{"q":"Lo zio prepara una nave e ti chiede: «Vieni con me?»","en":"Your uncle gets a ship ready and asks you: «Are you coming with me?»","options":[{"it":"Sì, parto con lui!","en":"Yes, I'm going with him!"},{"it":"No, resto a casa a studiare.","en":"No, I'm staying at home to study.","real":true}],"real":{"it":"Plinio è rimasto a casa. Ha scritto: «Ho preso un libro di Livio e ho continuato a leggere.»","en":"Pliny stayed at home. He wrote: «I called for a volume of Livy and went on reading.»","sourceId":"pliny-letters"}},{"q":"Lo zio arriva sulla costa. Il mare è pericoloso. Che cosa dice?","en":"The uncle reaches the coast. The sea is dangerous. What does he say?","options":[{"it":"«Torniamo indietro!»","en":"«Let's turn back!»"},{"it":"«La fortuna aiuta i coraggiosi!»","en":"«Fortune helps the brave!»","real":true}],"real":{"it":"«La fortuna aiuta i coraggiosi.» È andato a Stabia, dal suo amico Pomponiano. Lì è morto.","en":"«Fortune stands by the brave.» He went to Stabiae, to his friend Pomponianus. He died there.","sourceId":"pliny-letters"}},{"q":"La mattina dopo, a Miseno, la terra trema. Che cosa fai con tua madre?","en":"The next morning, at Misenum, the ground shakes. What do you do with your mother?","options":[{"it":"Restiamo in casa.","en":"We stay in the house."},{"it":"Usciamo e scappiamo dalla città.","en":"We go out and flee the town.","real":true}],"real":{"it":"Sono scappati con la folla. Poi è arrivato un buio «come quando si spegne la lampada in una stanza chiusa».","en":"They fled with the crowd. Then a darkness came «as if the lamp had been put out in a closed room».","sourceId":"pliny-letters"}}]},{"type":"image","imageId":"pliny","float":"right","size":"small"},{"type":"useful","id":"p4-useful-aiuto","lead":{"it":"In un'emergenza, oggi:","en":"In an emergency, today:"},"it":"Aiuto! Chiamate un'ambulanza!","en":"Help! Call an ambulance!","when":"In an emergency. In Italy and across Europe the emergency number is 112.","note":"To ask a person directly: «Mi può aiutare?»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la fine di Pompei",
     "title":"Pietre, cenere e buio",
     "titleEn":"Stones, ash and darkness",
     "blocks":[{"type":"image","imageId":"pumice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Su Pompei {è caduta} la pomice: piccole pietre leggere, per ore e ore.","en":"Pumice fell on Pompeii: small, light stones, for hours and hours."},{"id":"c2","it":"Mentre le pietre {cadevano}, molte persone {sono scappate}.","en":"While the stones were falling, many people fled."},{"id":"c3","it":"Altre {sono rimaste} nelle case e {aspettavano}.","en":"Others stayed in their houses and waited."}]},{"type":"image","imageId":"bryullov","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c4","it":"La mattina dopo {sono arrivate} le correnti piroclastiche: nuvole di gas e cenere caldissime.","en":"The next morning the pyroclastic currents arrived: burning-hot clouds of gas and ash."},{"id":"c5","it":"Per Pompei è stata la fine.","en":"For Pompeii it was the end."},{"id":"c6","it":"Plinio ricorda le voci nel buio: c'era chi chiamava i genitori, chi i figli.","en":"Pliny remembers the voices in the dark: some were calling their parents, others their children."}]},{"type":"truefalse","id":"p4-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"Plinio il Giovane ha scritto due lettere sull'eruzione.","en":"Pliny the Younger wrote two letters about the eruption.","answer":true,"why":{"it":"Sì, allo storico Tacito, molti anni dopo.","en":"Yes, to the historian Tacitus, many years later."},"sourceId":"ng-eruption"},{"it":"Lo zio di Plinio è rimasto a Miseno.","en":"Pliny's uncle stayed at Misenum.","answer":false,"why":{"it":"No: è partito con le navi ed è morto a Stabia.","en":"No: he sailed out and died at Stabiae."},"sourceId":"pliny-letters"},{"it":"Siamo sicuri che l'eruzione è stata il 24 agosto.","en":"We're sure the eruption was on 24 August.","answer":false,"why":{"it":"No: una scritta trovata nel 2018 fa pensare a ottobre.","en":"No: an inscription found in 2018 points to October."},"sourceId":"ng-eruption"}]},{"type":"exercise","ex":{"id":"p4-recall-buio","kind":"vocab","mode":"recall","en":"darkness, dark","answer":"buio","alt":["il buio"],"tags":["vocab:buio"],"hint":"Le voci nel ___.","explain":"Il buio = the dark. «È buio» = it's dark."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "vita":{
     "lemma":"vita",
     "en":"life",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "normale":{
     "lemma":"normale",
     "en":"normal",
     "pos":"adjective",
     "infl":"singular"
    },
    "fornai":{
     "lemma":"fornaio",
     "en":"bakers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cuocevano":{
     "lemma":"cuocere",
     "en":"were baking",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pane":{
     "lemma":"pane",
     "en":"bread",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giocavano":{
     "lemma":"giocare",
     "en":"were playing",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "strade":{
     "lemma":"strada",
     "en":"streets",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "improvviso":{
     "lemma":"improvviso",
     "en":"sudden",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«all'improvviso» = all of a sudden"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "è esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"past participle"
    },
    "miseno":{
     "lemma":"Miseno",
     "en":"Misenum",
     "pos":"proper noun",
     "role":"a Roman naval base across the bay of Naples"
    },
    "dall'altra":{
     "lemma":"da + l' + altro",
     "en":"from the other",
     "pos":"preposition + article + adjective",
     "role":"«dall'altra parte» = on the other side"
    },
    "parte":{
     "lemma":"parte",
     "en":"side, part",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "golfo":{
     "lemma":"golfo",
     "en":"bay, gulf",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ragazzo":{
     "lemma":"ragazzo",
     "en":"boy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "diciassette":{
     "lemma":"diciassette",
     "en":"seventeen",
     "pos":"number"
    },
    "plinio":{
     "lemma":"Plinio",
     "en":"Pliny",
     "pos":"proper noun"
    },
    "giovane":{
     "lemma":"giovane",
     "en":"young",
     "pos":"adjective",
     "infl":"singular",
     "role":"«il Giovane» = the Younger"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"later, after",
     "pos":"adverb"
    },
    "ha scritto":{
     "lemma":"scrivere",
     "en":"wrote",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "lettere":{
     "lemma":"lettera",
     "en":"letters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "allo":{
     "lemma":"a + lo",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "storico":{
     "lemma":"storico",
     "en":"historian",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tacito":{
     "lemma":"Tacito",
     "en":"Tacitus",
     "pos":"proper noun",
     "role":"Roman historian"
    },
    "ha raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"past participle"
    },
    "tutto":{
     "lemma":"tutto",
     "en":"everything",
     "pos":"pronoun"
    },
    "visto":{
     "lemma":"vedere",
     "en":"seen",
     "pos":"verb",
     "infl":"past participle"
    },
    "nuvola":{
     "lemma":"nuvola",
     "en":"cloud",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above",
     "pos":"preposition"
    },
    "vulcano":{
     "lemma":"vulcano",
     "en":"volcano",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "somigliava":{
     "lemma":"somigliare",
     "en":"looked like",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«somigliare a» = to look like"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"according to",
     "pos":"preposition",
     "role":"«secondo lui» = according to him"
    },
    "fungo":{
     "lemma":"fungo",
     "en":"mushroom",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pino":{
     "lemma":"pino",
     "en":"pine tree",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "montagna":{
     "lemma":"montagna",
     "en":"mountain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "tronco":{
     "lemma":"tronco",
     "en":"trunk",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "alto":{
     "lemma":"alto",
     "en":"tall",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dritto":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "cima":{
     "lemma":"cima",
     "en":"top",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in cima» = at the top"
    },
    "rami":{
     "lemma":"ramo",
     "en":"branches",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "larghi":{
     "lemma":"largo",
     "en":"wide",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pini":{
     "lemma":"pino",
     "en":"pine trees",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "zio":{
     "lemma":"zio",
     "en":"uncle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vecchio":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il Vecchio» = the Elder"
    },
    "comandava":{
     "lemma":"comandare",
     "en":"commanded",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "navi":{
     "lemma":"nave",
     "en":"ships",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "anche":{
     "lemma":"anche",
     "en":"also",
     "pos":"adverb"
    },
    "scienziato":{
     "lemma":"scienziato",
     "en":"scientist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quella":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "lo@b2":{
     "lemma":"lo",
     "en":"him",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "incuriosiva":{
     "lemma":"incuriosire",
     "en":"made curious",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "è caduta":{
     "lemma":"cadere",
     "en":"fell",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular feminine"
    },
    "caduta":{
     "lemma":"cadere",
     "en":"fallen",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "pomice":{
     "lemma":"pomice",
     "en":"pumice",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"a light volcanic stone full of holes"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "leggere":{
     "lemma":"leggero",
     "en":"light",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ore":{
     "lemma":"ora",
     "en":"hours",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mentre":{
     "lemma":"mentre",
     "en":"while",
     "pos":"conjunction"
    },
    "cadevano":{
     "lemma":"cadere",
     "en":"were falling",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "molte":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "sono scappate":{
     "lemma":"scappare",
     "en":"fled",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "scappate":{
     "lemma":"scappare",
     "en":"fled",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "altre":{
     "lemma":"altro",
     "en":"others",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "sono rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "aspettavano":{
     "lemma":"aspettare",
     "en":"were waiting",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "mattina":{
     "lemma":"mattina",
     "en":"morning",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sono arrivate":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "arrivate":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "correnti":{
     "lemma":"corrente",
     "en":"currents",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "piroclastiche":{
     "lemma":"piroclastico",
     "en":"pyroclastic",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"made of hot gas, ash and rock"
    },
    "nuvole":{
     "lemma":"nuvola",
     "en":"clouds",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gas":{
     "lemma":"gas",
     "en":"gas",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "cenere":{
     "lemma":"cenere",
     "en":"ash",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "caldissime":{
     "lemma":"caldo",
     "en":"very hot",
     "pos":"adjective",
     "infl":"feminine plural, -issimo"
    },
    "stata":{
     "lemma":"essere",
     "en":"been",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è stata» = it was"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ricorda":{
     "lemma":"ricordare",
     "en":"remembers",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "voci":{
     "lemma":"voce",
     "en":"voices",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "buio":{
     "lemma":"buio",
     "en":"darkness, dark",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "chiamava":{
     "lemma":"chiamare",
     "en":"was calling",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«c'era chi chiamava» = some were calling"
    },
    "genitori":{
     "lemma":"genitore",
     "en":"parents",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "figli":{
     "lemma":"figlio",
     "en":"children (sons and daughters)",
     "pos":"noun",
     "infl":"masculine plural"
    }
   },
   "phrases":[
    {
     "it":"all'improvviso",
     "en":"all of a sudden"
    },
    {
     "it":"dall'altra parte",
     "en":"on the other side"
    },
    {
     "it":"molti anni dopo",
     "en":"many years later"
    },
    {
     "it":"secondo lui",
     "en":"according to him"
    },
    {
     "it":"in cima",
     "en":"at the top"
    },
    {
     "it":"per ore e ore",
     "en":"for hours and hours"
    },
    {
     "it":"la mattina dopo",
     "en":"the next morning"
    },
    {
     "it":"c'era chi",
     "en":"there were those who"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g15",
    "title":"Era normale, poi è esploso: imperfetto o passato prossimo?",
    "titleEn":"It was normal, then it exploded: imperfetto or passato prossimo?",
    "slides":[
     {"tab":"Scena ed evento","title":"The scene and the event","sub":"The imperfetto paints the scene: what was going on, how things were. The passato prossimo tells what happened: a finished event that moves the story on.","columns":[{"head":"imperfetto · la scena","rows":[{"it":"la vita {era} normale"},{"it":"i bambini {giocavano}"}]},{"head":"passato prossimo · l'evento","accent":true,"rows":[{"it":"il Vesuvio {è esploso}"},{"it":"Plinio {ha scritto}"}]}],"examples":[{"it":"La vita {era} normale. Poi il Vesuvio {è esploso}.","en":"Life was normal. Then Vesuvius exploded."},{"it":"I fornai {cuocevano} il pane quando {è arrivata} la nuvola.","en":"The bakers were baking bread when the cloud came."}],"fox":"Ask: is it the background (imperfetto) or the thing that happened (passato prossimo)?"},
     {"tab":"Mentre, quando","title":"Mentre + imperfetto, quando + passato prossimo","sub":"Mentre (while) usually introduces the ongoing action; quando (when) often introduces the event that breaks in.","examples":[{"it":"{Mentre} le pietre {cadevano}, molte persone {sono scappate}.","en":"While the stones were falling, many people fled."},{"it":"{Mentre} leggevo, {ho sentito} un rumore.","en":"While I was reading, I heard a noise."}]}
    ],
    "more":["Habits use the imperfetto too: ogni mattina i fornai cuocevano il pane."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g11","title":"Ha scritto, ha visto: il passato prossimo con avere","titleEn":"Wrote, saw: the passato prossimo with avere","slides":[{"tab":"Avere + participio","title":"Most verbs use avere","sub":"Present of avere + participle: -are → -ato, -ere → -uto, -ire → -ito. Many common participles are irregular: scritto, visto, preso, fatto, letto.","examples":[{"it":"Plinio {ha scritto} due lettere.","en":"Pliny wrote two letters."},{"it":"{Ha visto} una nuvola enorme.","en":"He saw an enormous cloud."},{"it":"{Ho preso} un libro e {ho continuato} a leggere.","en":"I took a book and went on reading."}]}],"more":["Ieri ho mangiato una pizza: ieri = yesterday."]},
     "exercises":[{"id":"p4-pk11-scritto","kind":"vocab","mode":"gap","sentence":"Plinio ha ___ due lettere. (scrivere)","en":"Pliny wrote two letters.","answer":"scritto","tags":["grammar:g11"],"hint":"Irregular participle.","explain":"Scritto."},{"id":"p4-pk11-visto","kind":"vocab","mode":"gap","sentence":"Ha ___ una nuvola enorme. (vedere)","en":"He saw an enormous cloud.","answer":"visto","tags":["grammar:g11"],"hint":"Irregular participle.","explain":"Visto."},{"id":"p4-pk11-mangiato","kind":"build","en":"Yesterday I ate a pizza.","tiles":["Ieri","ho","mangiato","una","pizza"],"extra":["sono","mangiata"],"tags":["grammar:g11"],"hint":"Avere + -ato.","explain":"Ieri ho mangiato una pizza."}]
    },
    {
     "grammar":{"stepId":"g12","title":"È partito, sono scappate: il passato prossimo con essere","titleEn":"He left, they fled: the passato prossimo with essere","slides":[{"tab":"Essere + participio","title":"Movement and change take essere","sub":"Andare, partire, arrivare, cadere, scappare, rimanere, morire… use essere, and the participle agrees with the subject: è partito, è partita, sono partiti, sono partite.","examples":[{"it":"Lo zio {è partito} con le navi.","en":"The uncle left with the ships."},{"it":"Molte persone {sono scappate}.","en":"Many people fled."},{"it":"Su Pompei {è caduta} la pomice.","en":"Pumice fell on Pompeii."}]}],"more":["Sono arrivato/arrivata: a man or a woman speaking."]},
     "exercises":[{"id":"p4-pk12-partito","kind":"vocab","mode":"gap","sentence":"Lo zio ___ partito. (essere)","en":"The uncle left.","answer":"è","alt":["e'"],"tags":["grammar:g12"],"hint":"Partire takes essere.","explain":"È partito."},{"id":"p4-pk12-scappate","kind":"sounds","a":"Molte persone sono scappato.","b":"Molte persone sono scappate.","correct":1,"en":"Many people fled.","tags":["grammar:g12"],"hint":"Persone: feminine plural.","why":"The participle agrees: scappate.","explain":"Sono scappate."},{"id":"p4-pk12-arrivata","kind":"vocab","mode":"gap","sentence":"Anna è ___ ieri. (arrivare)","en":"Anna arrived yesterday.","answer":"arrivata","tags":["grammar:g12"],"hint":"Anna: feminine.","explain":"Arrivata."}]
    }
   ],
   "practice1":[
    {
     "id":"p4-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g15"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p4-gap-era",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La vita ___ normale. (essere: the scene)",
     "en":"Life was normal.",
     "answer":"era",
     "tags":["grammar:g15"],
     "hint":"Scene: imperfetto.",
     "explain":"Era."
    },
    {
     "id":"p4-gap-esploso",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Poi il Vesuvio è ___. (esplodere: the event)",
     "en":"Then Vesuvius exploded.",
     "answer":"esploso",
     "tags":["grammar:g15"],
     "hint":"Event: passato prossimo.",
     "explain":"È esploso."
    },
    {
     "id":"p4-sounds-mentre",
     "kind":"sounds",
     "a":"Mentre leggevo, ho sentito un rumore.",
     "b":"Mentre ho letto, sentivo un rumore.",
     "correct":0,
     "en":"While I was reading, I heard a noise.",
     "tags":["grammar:g15"],
     "hint":"Ongoing action + event.",
     "why":"Mentre + imperfetto, then the event.",
     "explain":"Mentre leggevo, ho sentito."
    },
    {
     "id":"p4-build-quando",
     "kind":"build",
     "en":"I was sleeping when the phone rang.",
     "tiles":["Dormivo","quando","è","suonato","il","telefono"],
     "extra":["ho","dormito"],
     "tags":["grammar:g15"],
     "hint":"Scene: dormivo. Event: è suonato.",
     "explain":"Dormivo quando è suonato il telefono."
    },
    {
     "id":"p4-gap-ambulanza",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Aiuto! Chiamate un'___!",
     "en":"Help! Call an ambulance!",
     "answer":"ambulanza",
     "tags":["vocab:ambulanza","phrase:emergency"],
     "hint":"Ambulance.",
     "explain":"Un'ambulanza. Emergency number: 112."
    },
    {
     "id":"p4-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Il Vesuvio esplode.","Una nuvola come un pino sale sopra il vulcano.","Lo zio di Plinio parte con le navi.","La pomice cade su Pompei per ore.","La mattina dopo arrivano le correnti piroclastiche."],
     "tags":["story:part1","story:part2","story:part3"],
     "hint":"The explosion, the cloud, the uncle, the pumice, the next morning.",
     "explain":"Explosion, cloud, rescue voyage, pumice, pyroclastic currents."
    }
   ],
   "practice2":[
    {
     "id":"p4-listen-cadevano",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c2",
     "gapped":"Mentre le pietre ___, molte persone sono scappate.",
     "answer":"cadevano",
     "tags":["grammar:g15","story:part3"],
     "hint":"Ongoing.",
     "explain":"Cadevano."
    },
    {
     "id":"p4-recall-nuvola",
     "kind":"vocab",
     "mode":"recall",
     "en":"cloud",
     "answer":"nuvola",
     "alt":["la nuvola"],
     "tags":["vocab:nuvola"],
     "hint":"Una ___ come un pino.",
     "explain":"La nuvola, le nuvole. «È nuvoloso» = it's cloudy."
    },
    {
     "id":"p4-recall-zio",
     "kind":"vocab",
     "mode":"recall",
     "en":"uncle",
     "answer":"zio",
     "alt":["lo zio"],
     "tags":["vocab:zio"],
     "hint":"Lo ___ di Plinio.",
     "explain":"Lo zio, la zia."
    },
    {
     "id":"p4-gap-mattina",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La ___ dopo sono arrivate le correnti piroclastiche.",
     "en":"The next morning the pyroclastic currents arrived.",
     "answer":"mattina",
     "tags":["vocab:mattina"],
     "hint":"Morning.",
     "explain":"La mattina."
    }
   ],
   "makeItYours":{
    "prompt":"Racconta un giorno in cui è successo qualcosa di inaspettato.",
    "en":"Tell us about a day when something unexpected happened.",
    "hints":["Set the scene with the imperfetto (era, c'era, facevo…), then tell what happened with the passato prossimo (è arrivato, ho visto…).","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La scena","it":"era una giornata normale","en":"it was a normal day"},
     {"group":"La scena","it":"faceva caldo","en":"it was hot"},
     {"group":"La scena","it":"stavo a casa","en":"I was at home"},
     {"group":"L'evento","it":"all'improvviso","en":"all of a sudden"},
     {"group":"L'evento","it":"è andata via la luce","en":"the power went out"},
     {"group":"L'evento","it":"ho sentito","en":"I heard"},
     {"group":"L'evento","it":"sono uscito / uscita","en":"I went out"},
     {"group":"Legare","it":"mentre","en":"while"},
     {"group":"Legare","it":"quando","en":"when"},
     {"group":"Legare","it":"alla fine","en":"in the end"}
    ],
    "starter":"Era una giornata normale.",
    "minWords":30,
    "lessonWords":["era","c'era","mentre","quando","all'improvviso","poi","ho","sono","è"],
    "example":"Era una giornata normale. Faceva caldo e io leggevo un libro in giardino. All'improvviso è andata via la luce e c'era un silenzio strano. Mentre cercavo il telefono, ho sentito un rumore. Era il mio gatto! Alla fine abbiamo riso tutti.",
    "speaking":{
     "prompt":"Racconta a voce quel giorno: prima la scena, poi l'evento.",
     "en":"Tell the story of that day out loud: first the scene, then the event."
    },
    "blocks":[
     {"type":"words","id":"pompei/eruzione@A2-words"}
    ]
   },
   "funFact":{
    "title":"La lettera di Plinio",
    "titleEn":"Pliny's letter",
    "fact":"Plinio il Giovane aveva diciassette anni nel 79. Anni dopo, lo storico Tacito gli ha chiesto: com'è morto tuo zio? Plinio ha risposto con due lettere. Sono l'unico racconto di un testimone che abbiamo. Ha visto una nuvola «come un pino» sopra il Vesuvio, e per questo oggi i vulcanologi chiamano «pliniane» le eruzioni come questa.",
    "factEn":"Pliny the Younger was seventeen in 79. Years later the historian Tacitus asked him: how did your uncle die? Pliny answered with two letters. They are the only eyewitness account we have. He saw a cloud «like a pine tree» above Vesuvius, and that is why volcanologists today call eruptions like this one «Plinian».",
    "imageId":"pliny",
    "sourceIds":["pliny-letters","ng-eruption"],
    "kind":"letter",
    "tags":["pompeii","writing","volcano"],
    "original":{
     "text":"Nubes … oriebatur, cuius similitudinem et formam non alia magis arbor quam pinus expresserit.",
     "lang":"la",
     "langName":"Latino · from the letter",
     "ref":"Plinio il Giovane, Epistulae VI, 16"
    }
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei e il golfo di Napoli",
    "era":"79 d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/eruzione@A1",
   "lessonKey":"pompei/eruzione",
   "level":"A1",
   "minutes":15,
   "title":"L'eruzione del Vesuvio",
   "titleEn":"The Eruption of Vesuvius",
   "labels":{
    "hook":"Il golfo di Napoli, 79 d.C.",
    "practice1":"Sta cuocendo, stanno giocando",
    "practice2":"Ripasso: l'eruzione"
   },
   "hook":{
    "question":"Chi racconta l'eruzione del Vesuvio?",
    "en":"Who tells the story of the eruption of Vesuvius?",
    "imageId":"vesuvius",
    "prediction":{
     "options":[{"it":"Da un testimone che l'ha raccontato","en":"From a witness who told the story"},{"it":"Solo dalle rovine","en":"Only from the ruins"},{"it":"Da un dipinto dell'epoca","en":"From a painting of the time"}],
     "answer":"Both from the ruins and from a witness: Pliny the Younger, who watched from across the bay and described it in two letters."
    },
    "warmup":[
     {"it":"il vulcano","en":"volcano"},
     {"it":"la nuvola","en":"cloud"},
     {"it":"la cenere","en":"ash"},
     {"it":"il buio","en":"darkness"},
     {"it":"scappare","en":"to flee"}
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
     "text":"Stare + -ando / -endo: sto mangiando, sta dormendo."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build a little scene of what everyone is doing."
    },
    "end":{
     "expression":"wink",
     "text":"Was it really August? A charcoal scribble says maybe not…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la nuvola",
     "title":"Una nuvola come un pino",
     "titleEn":"A cloud like a pine tree",
     "blocks":[{"type":"image","imageId":"bakery","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"79 d.C. A Pompei è un giorno normale.","en":"AD 79. In Pompeii it's a normal day."},{"id":"a1","it":"Il fornaio {sta cuocendo} il pane.","en":"The baker is baking bread."},{"id":"a2","it":"I bambini {stanno giocando} in strada.","en":"The children are playing in the street."},{"id":"a3","it":"Ma il Vesuvio {sta per} esplodere.","en":"But Vesuvius is about to explode."}]},{"type":"image","imageId":"crater","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Dall'altra parte del golfo, a Miseno, guarda un ragazzo di diciassette anni: Plinio il Giovane.","en":"Across the bay, at Misenum, a boy of seventeen is watching: Pliny the Younger."},{"id":"a4","it":"Plinio guarda il vulcano.","en":"Pliny looks at the volcano."},{"id":"a5","it":"Molti anni dopo, Plinio scrive due lettere.","en":"Many years later, Pliny writes two letters."}]},{"type":"reveal","id":"p4-reveal-cloud","q":"Sopra il vulcano c'è una nuvola. Com'è?","en":"Above the volcano there's a cloud. What's it like?","options":[{"it":"Come un fungo","en":"Like a mushroom"},{"it":"Come un pino","en":"Like a pine tree","correct":true},{"it":"Come una montagna","en":"Like a mountain"}],"reveal":{"it":"Come un pino!","en":"Like a pine tree: a tall trunk, and at the top wide branches, like the umbrella pines of Rome.","sourceId":"pliny-letters"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · due Plinio",
     "title":"Lo zio parte, il nipote resta",
     "titleEn":"The uncle leaves, the nephew stays",
     "blocks":[{"type":"p","sentences":[{"id":"e3","it":"Lo zio di Plinio, Plinio il Vecchio, comanda la flotta romana. È anche uno scienziato, e vuole vedere la nuvola da vicino.","en":"Pliny's uncle, Pliny the Elder, commands the Roman fleet. He's also a scientist, and he wants to see the cloud up close."},{"id":"b1","it":"Lo zio prepara una nave.","en":"The uncle gets a ship ready."},{"id":"b2","it":"Vuole vedere la nuvola.","en":"He wants to see the cloud."}]},{"type":"decide","id":"p4-decide","title":{"it":"Tu sei Plinio il Giovane","en":"You are Pliny the Younger"},"rightLead":"Come il vero Plinio!","prompt":"Hai diciassette anni. Che cosa fai?","en":"You're seventeen. What do you do?","rounds":[{"q":"Lo zio dice: «Vieni con me?»","en":"Your uncle says: «Are you coming with me?»","options":[{"it":"Sì, vengo!","en":"Yes, I'm coming!"},{"it":"No, sto studiando.","en":"No, I'm studying.","real":true}],"real":{"it":"Plinio resta a casa e legge un libro.","en":"Pliny stays at home: «I called for a volume of Livy and went on reading.»","sourceId":"pliny-letters"}},{"q":"Il mare è pericoloso. Lo zio che cosa dice?","en":"The sea is dangerous. What does the uncle say?","options":[{"it":"«Torniamo a casa!»","en":"«Let's go home!»"},{"it":"«La fortuna aiuta i coraggiosi!»","en":"«Fortune helps the brave!»","real":true}],"real":{"it":"Lo zio va avanti.","en":"He sails on to his friend Pomponianus at Stabiae. He dies there.","sourceId":"pliny-letters"}},{"q":"La terra trema. Che cosa fai?","en":"The ground is shaking. What do you do?","options":[{"it":"Resto in casa.","en":"I stay in the house."},{"it":"Scappo con la mamma.","en":"I run away with my mother.","real":true}],"real":{"it":"Plinio scappa con la mamma.","en":"Pliny and his mother flee with the crowd. Then darkness comes, «as if the lamp had been put out in a closed room».","sourceId":"pliny-letters"}}]},{"type":"image","imageId":"pliny","float":"right","size":"small"},{"type":"useful","id":"p4-useful-aiuto","lead":{"it":"Un'emergenza?","en":"An emergency?"},"it":"Aiuto! Chiamate un'ambulanza!","en":"Help! Call an ambulance!","when":"In an emergency. In Italy and across Europe the emergency number is 112."}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · la fine di Pompei",
     "title":"Pietre, cenere e buio",
     "titleEn":"Stones, ash and darkness",
     "blocks":[{"type":"image","imageId":"pumice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Su Pompei cadono piccole pietre.","en":"Small stones are falling on Pompeii."},{"id":"e4","it":"È pomice, una pietra vulcanica leggera. Cade per ore e ore.","en":"It's pumice, a light volcanic stone. It falls for hours and hours."},{"id":"c2","it":"Molte persone {stanno scappando}.","en":"Many people are fleeing."},{"id":"c3","it":"Altre restano a casa.","en":"Others stay at home."}]},{"type":"image","imageId":"bryullov","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e5","it":"La mattina dopo, nuvole bollenti di gas e cenere arrivano in città. Per Pompei è la fine.","en":"The next morning, burning clouds of gas and ash reach the town. For Pompeii it's the end."},{"id":"c4","it":"È buio.","en":"It's dark."},{"id":"c5","it":"Le persone chiamano i genitori e i figli.","en":"People are calling their parents and their children."}]},{"type":"truefalse","id":"p4-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Plinio scrive due lettere.","en":"Pliny writes two letters.","answer":true,"why":{"it":"Vero!","en":"True: to the historian Tacitus, years later."},"sourceId":"ng-eruption"},{"it":"Lo zio resta a casa.","en":"The uncle stays at home.","answer":false,"why":{"it":"Falso!","en":"False: he sails out and dies at Stabiae."},"sourceId":"pliny-letters"},{"it":"Sopra il vulcano c'è una nuvola.","en":"Above the volcano there's a cloud.","answer":true,"why":{"it":"Vero: come un pino.","en":"True: shaped like a pine tree."},"sourceId":"pliny-letters"}]},{"type":"exercise","ex":{"id":"p4a-recall-buio","kind":"vocab","mode":"recall","en":"dark, darkness","answer":"buio","alt":["il buio"],"tags":["vocab:buio"],"hint":"È ___.","explain":"È buio = it's dark."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "vita":{
     "lemma":"vita",
     "en":"life",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "normale":{
     "lemma":"normale",
     "en":"normal",
     "pos":"adjective",
     "infl":"singular"
    },
    "fornai":{
     "lemma":"fornaio",
     "en":"bakers",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "cuocevano":{
     "lemma":"cuocere",
     "en":"were baking",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "pane":{
     "lemma":"pane",
     "en":"bread",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giocavano":{
     "lemma":"giocare",
     "en":"were playing",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine plural"
    },
    "strade":{
     "lemma":"strada",
     "en":"streets",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "poi":{
     "lemma":"poi",
     "en":"then",
     "pos":"adverb"
    },
    "improvviso":{
     "lemma":"improvviso",
     "en":"sudden",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«all'improvviso» = all of a sudden"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "è esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "esploso":{
     "lemma":"esplodere",
     "en":"exploded",
     "pos":"verb",
     "infl":"past participle"
    },
    "miseno":{
     "lemma":"Miseno",
     "en":"Misenum",
     "pos":"proper noun",
     "role":"a Roman naval base across the bay of Naples"
    },
    "dall'altra":{
     "lemma":"da + l' + altro",
     "en":"from the other",
     "pos":"preposition + article + adjective",
     "role":"«dall'altra parte» = on the other side"
    },
    "parte":{
     "lemma":"parte",
     "en":"side, part",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "golfo":{
     "lemma":"golfo",
     "en":"bay, gulf",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ragazzo":{
     "lemma":"ragazzo",
     "en":"boy",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "diciassette":{
     "lemma":"diciassette",
     "en":"seventeen",
     "pos":"number"
    },
    "plinio":{
     "lemma":"Plinio",
     "en":"Pliny",
     "pos":"proper noun"
    },
    "giovane":{
     "lemma":"giovane",
     "en":"young",
     "pos":"adjective",
     "infl":"singular",
     "role":"«il Giovane» = the Younger"
    },
    "molti":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "dopo":{
     "lemma":"dopo",
     "en":"later, after",
     "pos":"adverb"
    },
    "ha scritto":{
     "lemma":"scrivere",
     "en":"wrote",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "scritto":{
     "lemma":"scrivere",
     "en":"written",
     "pos":"verb",
     "infl":"past participle"
    },
    "lettere":{
     "lemma":"lettera",
     "en":"letters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "allo":{
     "lemma":"a + lo",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "storico":{
     "lemma":"storico",
     "en":"historian",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tacito":{
     "lemma":"Tacito",
     "en":"Tacitus",
     "pos":"proper noun",
     "role":"Roman historian"
    },
    "ha raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"past participle"
    },
    "tutto":{
     "lemma":"tutto",
     "en":"everything",
     "pos":"pronoun"
    },
    "visto":{
     "lemma":"vedere",
     "en":"seen",
     "pos":"verb",
     "infl":"past participle"
    },
    "nuvola":{
     "lemma":"nuvola",
     "en":"cloud",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "enorme":{
     "lemma":"enorme",
     "en":"enormous",
     "pos":"adjective",
     "infl":"singular"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above",
     "pos":"preposition"
    },
    "vulcano":{
     "lemma":"vulcano",
     "en":"volcano",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "somigliava":{
     "lemma":"somigliare",
     "en":"looked like",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«somigliare a» = to look like"
    },
    "secondo":{
     "lemma":"secondo",
     "en":"according to",
     "pos":"preposition",
     "role":"«secondo lui» = according to him"
    },
    "fungo":{
     "lemma":"fungo",
     "en":"mushroom",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pino":{
     "lemma":"pino",
     "en":"pine tree",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "montagna":{
     "lemma":"montagna",
     "en":"mountain",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "tronco":{
     "lemma":"tronco",
     "en":"trunk",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "alto":{
     "lemma":"alto",
     "en":"tall",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "dritto":{
     "lemma":"dritto",
     "en":"straight",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "cima":{
     "lemma":"cima",
     "en":"top",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«in cima» = at the top"
    },
    "rami":{
     "lemma":"ramo",
     "en":"branches",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "larghi":{
     "lemma":"largo",
     "en":"wide",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "pini":{
     "lemma":"pino",
     "en":"pine trees",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "zio":{
     "lemma":"zio",
     "en":"uncle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "vecchio":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il Vecchio» = the Elder"
    },
    "comandava":{
     "lemma":"comandare",
     "en":"commanded",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "navi":{
     "lemma":"nave",
     "en":"ships",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "anche":{
     "lemma":"anche",
     "en":"also",
     "pos":"adverb"
    },
    "scienziato":{
     "lemma":"scienziato",
     "en":"scientist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "quella":{
     "lemma":"quello",
     "en":"that",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "lo@b2":{
     "lemma":"lo",
     "en":"him",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "incuriosiva":{
     "lemma":"incuriosire",
     "en":"made curious",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "è caduta":{
     "lemma":"cadere",
     "en":"fell",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular feminine"
    },
    "caduta":{
     "lemma":"cadere",
     "en":"fallen",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "pomice":{
     "lemma":"pomice",
     "en":"pumice",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"a light volcanic stone full of holes"
    },
    "pietre":{
     "lemma":"pietra",
     "en":"stones",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "leggere":{
     "lemma":"leggero",
     "en":"light",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "ore":{
     "lemma":"ora",
     "en":"hours",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mentre":{
     "lemma":"mentre",
     "en":"while",
     "pos":"conjunction"
    },
    "cadevano":{
     "lemma":"cadere",
     "en":"were falling",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "molte":{
     "lemma":"molto",
     "en":"many",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "sono scappate":{
     "lemma":"scappare",
     "en":"fled",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "scappate":{
     "lemma":"scappare",
     "en":"fled",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "altre":{
     "lemma":"altro",
     "en":"others",
     "pos":"pronoun",
     "infl":"feminine plural"
    },
    "sono rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "rimaste":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "aspettavano":{
     "lemma":"aspettare",
     "en":"were waiting",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "mattina":{
     "lemma":"mattina",
     "en":"morning",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "sono arrivate":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "arrivate":{
     "lemma":"arrivare",
     "en":"arrived",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "correnti":{
     "lemma":"corrente",
     "en":"currents",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "piroclastiche":{
     "lemma":"piroclastico",
     "en":"pyroclastic",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"made of hot gas, ash and rock"
    },
    "nuvole":{
     "lemma":"nuvola",
     "en":"clouds",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gas":{
     "lemma":"gas",
     "en":"gas",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "cenere":{
     "lemma":"cenere",
     "en":"ash",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "caldissime":{
     "lemma":"caldo",
     "en":"very hot",
     "pos":"adjective",
     "infl":"feminine plural, -issimo"
    },
    "stata":{
     "lemma":"essere",
     "en":"been",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è stata» = it was"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "ricorda":{
     "lemma":"ricordare",
     "en":"remembers",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "voci":{
     "lemma":"voce",
     "en":"voices",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "buio":{
     "lemma":"buio",
     "en":"darkness, dark",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "chiamava":{
     "lemma":"chiamare",
     "en":"was calling",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"«c'era chi chiamava» = some were calling"
    },
    "genitori":{
     "lemma":"genitore",
     "en":"parents",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "figli":{
     "lemma":"figlio",
     "en":"children (sons and daughters)",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "fornaio":{
     "lemma":"fornaio",
     "en":"baker",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sta":{
     "lemma":"stare",
     "en":"is (doing)",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"stare + gerund = an action going on now"
    },
    "cuocendo":{
     "lemma":"cuocere",
     "en":"baking",
     "pos":"verb",
     "infl":"gerund"
    },
    "stanno":{
     "lemma":"stare",
     "en":"are (doing)",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "giocando":{
     "lemma":"giocare",
     "en":"playing",
     "pos":"verb",
     "infl":"gerund",
     "role":"-are → -ando"
    },
    "in":{
     "lemma":"in",
     "en":"in",
     "pos":"preposition"
    },
    "strada":{
     "lemma":"strada",
     "en":"street",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "per":{
     "lemma":"per",
     "en":"about to",
     "pos":"preposition",
     "role":"«stare per» + infinitive = to be about to"
    },
    "esplodere":{
     "lemma":"esplodere",
     "en":"explode",
     "pos":"verb",
     "infl":"infinitive"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"looks at",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "com'è":{
     "lemma":"come + è",
     "en":"what's it like",
     "pos":"question"
    },
    "come":{
     "lemma":"come",
     "en":"like",
     "pos":"preposition"
    },
    "prepara":{
     "lemma":"preparare",
     "en":"gets ready",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "nave":{
     "lemma":"nave",
     "en":"ship",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "dice":{
     "lemma":"dire",
     "en":"says",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vieni":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "vengo":{
     "lemma":"venire",
     "en":"I'm coming",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "studiando":{
     "lemma":"studiare",
     "en":"studying",
     "pos":"verb",
     "infl":"gerund"
    },
    "resta":{
     "lemma":"restare",
     "en":"stays",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "legge":{
     "lemma":"leggere",
     "en":"reads",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "libro":{
     "lemma":"libro",
     "en":"book",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "mare":{
     "lemma":"mare",
     "en":"sea",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pericoloso":{
     "lemma":"pericoloso",
     "en":"dangerous",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "torniamo":{
     "lemma":"tornare",
     "en":"let's go back",
     "pos":"verb",
     "infl":"presente / imperativo, 1st person plural"
    },
    "fortuna":{
     "lemma":"fortuna",
     "en":"fortune, luck",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "aiuta":{
     "lemma":"aiutare",
     "en":"helps",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "coraggiosi":{
     "lemma":"coraggioso",
     "en":"the brave",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "va":{
     "lemma":"andare",
     "en":"goes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "avanti":{
     "lemma":"avanti",
     "en":"forward, on",
     "pos":"adverb",
     "role":"«andare avanti» = to go on"
    },
    "terra":{
     "lemma":"terra",
     "en":"ground, earth",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "trema":{
     "lemma":"tremare",
     "en":"shakes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "resto":{
     "lemma":"restare",
     "en":"I stay",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "scappo":{
     "lemma":"scappare",
     "en":"I run away",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "scappa":{
     "lemma":"scappare",
     "en":"runs away",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mamma":{
     "lemma":"mamma",
     "en":"mum",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cadono":{
     "lemma":"cadere",
     "en":"fall",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "scappando":{
     "lemma":"scappare",
     "en":"fleeing",
     "pos":"verb",
     "infl":"gerund"
    },
    "restano":{
     "lemma":"restare",
     "en":"stay",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "chiamano":{
     "lemma":"chiamare",
     "en":"call",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "scrive":{
     "lemma":"scrivere",
     "en":"writes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vuole":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"all'improvviso",
     "en":"all of a sudden"
    },
    {
     "it":"dall'altra parte",
     "en":"on the other side"
    },
    {
     "it":"molti anni dopo",
     "en":"many years later"
    },
    {
     "it":"secondo lui",
     "en":"according to him"
    },
    {
     "it":"in cima",
     "en":"at the top"
    },
    {
     "it":"per ore e ore",
     "en":"for hours and hours"
    },
    {
     "it":"la mattina dopo",
     "en":"the next morning"
    },
    {
     "it":"c'era chi",
     "en":"there were those who"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g46",
    "title":"Sta cuocendo, stanno giocando: stare + gerundio",
    "titleEn":"Is baking, are playing: stare + gerund",
    "slides":[
     {"tab":"Adesso","title":"Happening right now","sub":"Stare + gerund describes an action in progress. Gerund: -are → -ando, -ere and -ire → -endo.","columns":[{"head":"stare","rows":[{"left":"io","it":"sto"},{"left":"tu","it":"stai"},{"left":"lui/lei","it":"{sta}"},{"left":"noi","it":"stiamo"},{"left":"voi","it":"state"},{"left":"loro","it":"{stanno}"}]},{"head":"gerundio","accent":true,"rows":[{"left":"giocare","it":"gioc{ando}"},{"left":"cuocere","it":"cuoc{endo}"},{"left":"dormire","it":"dorm{endo}"}]}],"examples":[{"it":"Il fornaio {sta cuocendo} il pane.","en":"The baker is baking bread."},{"it":"I bambini {stanno giocando} in strada.","en":"The children are playing in the street."}]},
     {"tab":"Che fai?","title":"Everyday: «Cosa stai facendo?»","sub":"Irregular gerunds: fare → facendo, dire → dicendo, bere → bevendo. And stare per + infinitive = to be about to.","examples":[{"it":"Cosa {stai facendo}? {Sto studiando}.","en":"What are you doing? I'm studying."},{"it":"Il Vesuvio {sta per} esplodere.","en":"Vesuvius is about to explode."},{"it":"Il treno {sta per} partire!","en":"The train is about to leave!"}],"fox":"On the phone you'll hear «Sto arrivando!» = I'm on my way!"}
    ],
    "more":["The simple present often works too: «Cosa fai?» «Studio.»"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g42","title":"Nel 79, alle sette: numeri e date","titleEn":"In 79, at seven: numbers and dates","slides":[{"tab":"Date e ore","title":"Years, dates and times","sub":"Nel + year: nel 79, nel 2018. Il + day + month: il 24 agosto. Times: alle sette (at seven), è l'una (it's one o'clock).","examples":[{"it":"{Nel} 79 d.C. il Vesuvio esplode.","en":"In AD 79 Vesuvius erupts."},{"it":"Plinio ha {diciassette} anni.","en":"Pliny is seventeen."},{"it":"Il treno parte {alle sette}.","en":"The train leaves at seven."}]}],"more":["Che ore sono? Sono le tre. È mezzogiorno."]},
     "exercises":[{"id":"p4a-pk42-nel","kind":"vocab","mode":"gap","sentence":"___ 79 d.C. il Vesuvio esplode.","en":"In AD 79 Vesuvius erupts.","answer":"Nel","alt":["nel"],"tags":["grammar:g42"],"hint":"In + il.","explain":"Nel 79."},{"id":"p4a-pk42-diciassette","kind":"vocab","mode":"recall","en":"seventeen","answer":"diciassette","tags":["grammar:g42"],"hint":"Plinio ha ___ anni.","explain":"Diciassette = 17."},{"id":"p4a-pk42-alle","kind":"build","en":"The train leaves at seven.","tiles":["Il","treno","parte","alle","sette"],"extra":["nel","a"],"tags":["grammar:g42","phrase:train"],"hint":"At + time: alle.","explain":"Alle sette."}]
    },
    {
     "grammar":{"stepId":"g45","title":"Sempre, spesso, mai","titleEn":"Always, often, never","slides":[{"tab":"Quanto spesso?","title":"How often?","sub":"Sempre (always), spesso (often), a volte (sometimes), mai (never: non… mai).","examples":[{"it":"Il Vesuvio {non} è {sempre} tranquillo.","en":"Vesuvius isn't always quiet."},{"it":"A Napoli prendo {spesso} il caffè al bar.","en":"In Naples I often have coffee at the café."},{"it":"{Non} bevo {mai} il caffè la sera.","en":"I never drink coffee in the evening."}]}],"more":["Present + da: abito qui da due anni = I've lived here for two years."]},
     "exercises":[{"id":"p4a-pk45-mai","kind":"vocab","mode":"gap","sentence":"Non bevo ___ il caffè la sera. (never)","en":"I never drink coffee in the evening.","answer":"mai","tags":["grammar:g45"],"hint":"Non … ___.","explain":"Non … mai."},{"id":"p4a-pk45-spesso","kind":"vocab","mode":"recall","en":"often","answer":"spesso","tags":["grammar:g45"],"hint":"Prendo ___ il caffè.","explain":"Spesso."},{"id":"p4a-pk45-sempre","kind":"sounds","a":"Io sempre non mangio.","b":"Io mangio sempre a casa.","correct":1,"en":"I always eat at home.","tags":["grammar:g45"],"hint":"Sempre after the verb.","why":"Mangio sempre.","explain":"Mangio sempre."}]
    }
   ],
   "practice1":[
    {
     "id":"p4a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g46"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p4a-gap-sta",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il fornaio ___ cuocendo il pane.",
     "en":"The baker is baking bread.",
     "answer":"sta",
     "tags":["grammar:g46"],
     "hint":"Lui: stare.",
     "explain":"Sta cuocendo."
    },
    {
     "id":"p4a-gap-giocando",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"I bambini stanno ___. (giocare)",
     "en":"The children are playing.",
     "answer":"giocando",
     "tags":["grammar:g46"],
     "hint":"-are → -ando.",
     "explain":"Giocando."
    },
    {
     "id":"p4a-build-facendo",
     "kind":"build",
     "en":"What are you doing?",
     "tiles":["Cosa","stai","facendo?"],
     "extra":["sto","fando"],
     "tags":["grammar:g46"],
     "hint":"Fare → facendo.",
     "explain":"Cosa stai facendo?"
    },
    {
     "id":"p4a-sounds-arrivando",
     "kind":"sounds",
     "a":"Sto arrivando!",
     "b":"Sto arrivendo!",
     "correct":0,
     "en":"I'm on my way!",
     "tags":["grammar:g46","phrase:phone"],
     "hint":"-are → -ando.",
     "why":"Arrivare → arrivando.",
     "explain":"Sto arrivando!"
    },
    {
     "id":"p4a-gap-ambulanza",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Aiuto! Chiamate un'___!",
     "en":"Help! Call an ambulance!",
     "answer":"ambulanza",
     "tags":["vocab:ambulanza","phrase:emergency"],
     "hint":"Ambulance.",
     "explain":"Un'ambulanza. Emergency number: 112."
    }
   ],
   "practice2":[
    {
     "id":"p4a-listen-scappando",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c2",
     "gapped":"Molte persone stanno ___.",
     "answer":"scappando",
     "tags":["grammar:g46","story:part3"],
     "hint":"Fleeing.",
     "explain":"Scappando."
    },
    {
     "id":"p4a-recall-mare",
     "kind":"vocab",
     "mode":"recall",
     "en":"sea",
     "answer":"mare",
     "alt":["il mare"],
     "tags":["vocab:mare"],
     "hint":"Il ___ è pericoloso.",
     "explain":"Il mare."
    },
    {
     "id":"p4a-recall-libro",
     "kind":"vocab",
     "mode":"recall",
     "en":"book",
     "answer":"libro",
     "alt":["il libro"],
     "tags":["vocab:libro"],
     "hint":"Plinio legge un ___.",
     "explain":"Il libro, i libri."
    }
   ],
   "makeItYours":{
    "prompt":"Una mattina a Pompei: che cosa stanno facendo tutti?",
    "en":"A morning in Pompeii: what is everyone doing?",
    "hints":["Pick the words for each line: your scene appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"La scena","it":"era una giornata normale","en":"it was a normal day"},
     {"group":"La scena","it":"faceva caldo","en":"it was hot"},
     {"group":"La scena","it":"stavo a casa","en":"I was at home"},
     {"group":"L'evento","it":"all'improvviso","en":"all of a sudden"},
     {"group":"L'evento","it":"è andata via la luce","en":"the power went out"},
     {"group":"L'evento","it":"ho sentito","en":"I heard"},
     {"group":"L'evento","it":"sono uscito / uscita","en":"I went out"},
     {"group":"Legare","it":"mentre","en":"while"},
     {"group":"Legare","it":"quando","en":"when"},
     {"group":"Legare","it":"alla fine","en":"in the end"}
    ],
    "starter":"Il fornaio sta…",
    "minWords":10,
    "lessonWords":["sta","stanno","sto","giocando","cuocendo","leggendo"],
    "example":"Il fornaio sta cuocendo il pane. I bambini stanno giocando. Io sto guardando il mare. Sopra il Vesuvio c'è una nuvola. Il Vesuvio sta per esplodere!",
    "speaking":{
     "prompt":"Di' a voce che cosa stai facendo adesso.",
     "en":"Say out loud what you're doing right now."
    },
    "frames":[
     {"it":"Il fornaio ___ ___.","en":"The baker … ….","options":[["!sta|is","stanno|is","sto|is"],["cuocendo il pane|baking bread","dormendo|sleeping","parlando|talking"]],"ask":["stare"],"why":["il fornaio = lui: sta."]},
     {"it":"I bambini stanno ___.","en":"The children are ….","options":[["!giocando|playing","giocano|playing","giocare|playing"]],"ask":["giocare"],"why":["stare + gerund: giocando."]},
     {"it":"Io sto ___.","en":"I am ….","options":[["leggendo un libro|reading a book","guardando il mare|looking at the sea","bevendo un caffè|drinking a coffee"]]},
     {"it":"Noi ___ guardando il cielo.","en":"We … looking at the sky.","options":[["!stiamo|are","stanno|are","state|are"]],"ask":["stare, noi"],"why":["noi: stiamo."]},
     {"it":"Sopra il Vesuvio c'è ___.","en":"Above Vesuvius there is ….","options":[["una nuvola|a cloud","il sole|the sun","un uccello|a bird"]]},
     {"it":"Il Vesuvio sta per ___!","en":"Vesuvius is about to …!","options":[["esplodere|explode","tremare|shake"]]}
    ],
    "blocks":[
     {"type":"words","id":"pompei/eruzione@A1-words"}
    ]
   },
   "funFact":{
    "title":"La lettera di Plinio",
    "titleEn":"Pliny's letter",
    "fact":"Plinio ha diciassette anni nel 79. Più tardi scrive due lettere allo storico Tacito: racconta la nuvola «come un pino» e la morte dello zio. Sono l'unico racconto di un testimone. Oggi queste eruzioni si chiamano «pliniane»!",
    "factEn":"Pliny the Younger was seventeen in 79. Years later the historian Tacitus asked him: how did your uncle die? Pliny answered with two letters. They are the only eyewitness account we have. He saw a cloud «like a pine tree» above Vesuvius, and that is why volcanologists today call eruptions like this one «Plinian».",
    "imageId":"pliny",
    "sourceIds":["pliny-letters","ng-eruption"],
    "kind":"letter",
    "tags":["pompeii","writing","volcano"],
    "original":{
     "text":"Nubes … oriebatur, cuius similitudinem et formam non alia magis arbor quam pinus expresserit.",
     "lang":"la",
     "langName":"Latino · from the letter",
     "ref":"Plinio il Giovane, Epistulae VI, 16"
    }
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei e il golfo di Napoli",
    "era":"79 d.C."
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 },
 "persone":{
  "journey":{
   "id":"pompei/persone@A2",
   "lessonKey":"pompei/persone",
   "level":"A2",
   "minutes":20,
   "title":"Le persone rimaste",
   "titleEn":"The People Left Behind",
   "labels":{
    "hook":"Pompei, dopo il 79 d.C.",
    "practice1":"Mi, ti, gli, le, ci",
    "practice2":"Ripasso: le persone di Pompei"
   },
   "hook":{
    "question":"Le forme bianche di Pompei: sono statue, corpi o calchi?",
    "en":"The white figures of Pompeii: are they statues, bodies or casts?",
    "imageId":"casts",
    "prediction":{
     "options":[{"it":"Statue scolpite dai Romani","en":"Statues carved by the Romans"},{"it":"Calchi di gesso fatti nell'Ottocento","en":"Plaster casts made in the 1800s"},{"it":"Corpi pietrificati","en":"Bodies turned to stone"}],
     "answer":"Plaster casts: in the 1860s Giuseppe Fiorelli poured plaster into the hollows the bodies had left in the ash."
    },
    "warmup":[
     {"it":"il calco","en":"cast"},
     {"it":"il gesso","en":"plaster"},
     {"it":"la vittima","en":"victim"},
     {"it":"tornare","en":"to come back"},
     {"it":"ci dice","en":"tells us"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"«Gli viene un'idea», «ci dice»: little words for «to him», «to us». Watch for them."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Ask «a chi?» (to whom?): a lui → gli, a lei → le, a noi → ci."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell the story of someone in your family who came from somewhere else."
    },
    "end":{
     "expression":"wink",
     "text":"Science is good at correcting our stories…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i vuoti nella cenere",
     "title":"L'idea di Fiorelli",
     "titleEn":"Fiorelli's idea",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Pompei aveva forse ventimila abitanti.","en":"Pompeii had perhaps twenty thousand inhabitants."},{"id":"a2","it":"Molti sono scappati in tempo, ma non tutti.","en":"Many escaped in time, but not all.","gap":{"id":"gp-pompei-persone-A2","answer":"sono","options":["sono","hanno","è"]}},{"id":"a3","it":"Fino a oggi gli archeologi hanno trovato circa milletrecento vittime.","en":"So far archaeologists have found about one thousand three hundred victims."}]},{"type":"bigger","id":"p5-bigger","prompt":"Quale numero è più grande? Tocca e scopri.","en":"Which number is bigger? Tap and find out.","unit":{"it":"persone","en":"people"},"pairs":[{"a":{"it":"Gli abitanti di Pompei","en":"Pompeii's inhabitants","n":20000},"b":{"it":"Le vittime trovate","en":"The victims found","n":1300},"note":{"it":"La maggior parte delle persone è scappata, o non l'abbiamo ancora trovata.","en":"Most people fled, or haven't been found yet."}},{"a":{"it":"I calchi di gesso","en":"The plaster casts","n":104},"b":{"it":"I calchi studiati con il DNA","en":"The casts studied with DNA","n":14}}],"sourceId":"smith-dna"},{"type":"image","imageId":"fiorelli","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Nell'Ottocento l'archeologo Giuseppe Fiorelli nota una cosa strana: nella cenere dura ci sono dei vuoti.","en":"In the 1800s the archaeologist Giuseppe Fiorelli notices something strange: in the hardened ash there are hollows."},{"id":"b2","it":"Sono le forme dei corpi, spariti dopo tanti secoli.","en":"They're the shapes of bodies that disappeared over many centuries."},{"id":"b3","it":"{Gli} viene un'idea: versa il gesso nei vuoti.","en":"He has an idea: he pours plaster into the hollows."}]},{"type":"image","imageId":"casts","float":"right","size":"small"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · storie inventate",
     "title":"La madre e il bambino?",
     "titleEn":"The mother and the child?",
     "blocks":[{"type":"image","imageId":"bracelet","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Per più di cento anni, i calchi {ci} hanno raccontato storie.","en":"For more than a hundred years, the casts told us stories."},{"id":"c2","it":"Nella Casa del Bracciale d'Oro c'erano un adulto con un bracciale d'oro e un bambino.","en":"In the House of the Golden Bracelet there was an adult with a gold bracelet and a child."},{"id":"c3","it":"Tutti pensavano: è una madre con il suo bambino.","en":"Everyone thought: it's a mother with her child."}]},{"type":"reveal","id":"p5-reveal-dna","q":"Nel 2024 gli scienziati hanno studiato il DNA. Che cosa {ci} dice?","en":"In 2024 scientists studied the DNA. What does it tell us?","options":[{"it":"È davvero una madre con suo figlio.","en":"It really is a mother with her son."},{"it":"È un uomo, e il bambino non è suo parente.","en":"It's a man, and the child isn't related to him.","correct":true},{"it":"Sono due sorelle.","en":"They're two sisters."}],"reveal":{"it":"È un uomo, e il bambino non è suo parente! La storia della madre era un'idea nostra, non della scienza.","en":"It's a man, and the child isn't related to him! The mother's story was our idea, not science's.","sourceId":"smith-dna"}},{"type":"p","sentences":[{"id":"c4","it":"Il DNA {ci} dice anche un'altra cosa: molte famiglie di Pompei avevano origini nel Mediterraneo orientale.","en":"The DNA tells us something else too: many families in Pompeii had roots in the eastern Mediterranean."},{"id":"c5","it":"Pompei era una città di persone venute da lontano.","en":"Pompeii was a town of people who had come from far away."}]},{"type":"useful","id":"p5-useful-origini","lead":{"it":"E tu, di dove sei? Ecco come chiederlo:","en":"And where are you from? Here's how to ask:"},"it":"Di dove sei? Sono di Londra, ma vivo a Milano.","en":"Where are you from? I'm from London, but I live in Milan.","when":"Meeting someone new. To a stranger (Lei): «Di dov'è?»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · dopo l'eruzione",
     "title":"Chi è tornato",
     "titleEn":"Those who came back",
     "blocks":[{"type":"image","imageId":"via-abbondanza","float":"right","size":"small"},{"type":"p","sentences":[{"id":"d1","it":"E i sopravvissuti? Che cosa hanno fatto?","en":"And the survivors? What did they do?"},{"id":"d3","it":"Ma gli archeologi hanno scoperto che alcune persone sono tornate a Pompei.","en":"But archaeologists have discovered that some people came back to Pompeii."},{"id":"d4","it":"Vivevano tra le rovine, nei piani alti delle case, sopra la cenere.","en":"They lived among the ruins, on the upper floors of the houses, above the ash."}]},{"type":"truefalse","id":"p5-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"I calchi sono fatti con il gesso.","en":"The casts are made of plaster.","answer":true,"why":{"it":"Sì: Fiorelli versava il gesso nei vuoti della cenere.","en":"Yes: Fiorelli poured plaster into the hollows in the ash."},"sourceId":"smith-dna"},{"it":"Il DNA ha confermato la storia della madre e del bambino.","en":"The DNA confirmed the story of the mother and child.","answer":false,"why":{"it":"No: era un uomo, non parente del bambino.","en":"No: it was a man, not related to the child."},"sourceId":"smith-dna"},{"it":"Dopo l'eruzione nessuno è più tornato a Pompei.","en":"After the eruption nobody ever came back to Pompeii.","answer":false,"why":{"it":"No: alcune persone sono tornate a vivere tra le rovine.","en":"No: some people came back to live among the ruins."},"sourceId":"tan-survivors"}]},{"type":"exercise","ex":{"id":"p5-recall-tornare","kind":"vocab","mode":"recall","en":"to come back, to return","answer":"tornare","tags":["vocab:tornare"],"hint":"Alcune persone sono ___ate a Pompei.","explain":"Tornare, with essere in the past: sono tornato/tornata."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "abitanti":{
     "lemma":"abitante",
     "en":"inhabitants",
     "pos":"noun",
     "infl":"plural"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine",
     "role":"said «di-enne-a»"
    },
    "scappati":{
     "lemma":"scappare",
     "en":"escaped",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"time",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in tempo» = in time"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"all",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "fino":{
     "lemma":"fino",
     "en":"until",
     "pos":"adverb",
     "role":"«fino a oggi» = until today, so far"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "milletrecento":{
     "lemma":"milletrecento",
     "en":"one thousand three hundred",
     "pos":"number"
    },
    "vittime":{
     "lemma":"vittima",
     "en":"victims",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always feminine, even for men"
    },
    "archeologo":{
     "lemma":"archeologo",
     "en":"archaeologist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giuseppe":{
     "lemma":"Giuseppe",
     "en":"Giuseppe",
     "pos":"proper noun"
    },
    "fiorelli":{
     "lemma":"Fiorelli",
     "en":"Fiorelli",
     "pos":"proper noun",
     "role":"director of the Pompeii excavations from 1860"
    },
    "nota":{
     "lemma":"notare",
     "en":"notices",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "strana":{
     "lemma":"strano",
     "en":"strange",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "dura":{
     "lemma":"duro",
     "en":"hard",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "dei":{
     "lemma":"di + i",
     "en":"some",
     "pos":"partitive",
     "infl":"masculine plural",
     "role":"«dei vuoti» = some hollows"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollows, empty spaces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "forme":{
     "lemma":"forma",
     "en":"shapes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "corpi":{
     "lemma":"corpo",
     "en":"bodies",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "spariti":{
     "lemma":"sparire",
     "en":"disappeared",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "secoli":{
     "lemma":"secolo",
     "en":"centuries",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "gli@b3":{
     "lemma":"gli",
     "en":"to him",
     "pos":"pronoun",
     "infl":"indirect object",
     "role":"«gli viene un'idea» = an idea comes to him"
    },
    "viene":{
     "lemma":"venire",
     "en":"comes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "un'idea":{
     "lemma":"idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "versa":{
     "lemma":"versare",
     "en":"pours",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "gesso":{
     "lemma":"gesso",
     "en":"plaster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nei":{
     "lemma":"in + i",
     "en":"into the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "cento":{
     "lemma":"cento",
     "en":"hundred",
     "pos":"number"
    },
    "calchi":{
     "lemma":"calco",
     "en":"casts",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-co → -chi"
    },
    "ci@c1":{
     "lemma":"ci",
     "en":"(to) us",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"past participle"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "bracciale":{
     "lemma":"bracciale",
     "en":"bracelet",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "d'oro":{
     "lemma":"di + oro",
     "en":"(made of) gold",
     "pos":"preposition + noun"
    },
    "c'erano":{
     "lemma":"esserci",
     "en":"there were",
     "pos":"verb",
     "infl":"imperfetto, plural"
    },
    "adulto":{
     "lemma":"adulto",
     "en":"adult",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pensavano":{
     "lemma":"pensare",
     "en":"thought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "madre":{
     "lemma":"madre",
     "en":"mother",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in (the)",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "nell'ottocento":{
     "lemma":"in + l' + Ottocento",
     "en":"in the 1800s",
     "pos":"preposition + noun",
     "role":"«l'Ottocento» = the nineteenth century"
    },
    "ottocento":{
     "lemma":"Ottocento",
     "en":"the 1800s",
     "pos":"noun"
    },
    "fatto":{
     "lemma":"fare",
     "en":"done",
     "pos":"verb",
     "infl":"past participle"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "studiato":{
     "lemma":"studiare",
     "en":"studied",
     "pos":"verb",
     "infl":"past participle"
    },
    "ci@c4":{
     "lemma":"ci",
     "en":"(to) us",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "dice":{
     "lemma":"dire",
     "en":"tells, says",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "anche":{
     "lemma":"anche",
     "en":"also, too",
     "pos":"adverb"
    },
    "un'altra":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "famiglie":{
     "lemma":"famiglia",
     "en":"families",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "origini":{
     "lemma":"origine",
     "en":"origins, roots",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mediterraneo":{
     "lemma":"Mediterraneo",
     "en":"Mediterranean",
     "pos":"proper noun"
    },
    "orientale":{
     "lemma":"orientale",
     "en":"eastern",
     "pos":"adjective",
     "infl":"singular"
    },
    "venute":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "lontano":{
     "lemma":"lontano",
     "en":"far away",
     "pos":"adverb",
     "role":"«da lontano» = from far away"
    },
    "sopravvissuti":{
     "lemma":"sopravvissuto",
     "en":"survivors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "andati":{
     "lemma":"andare",
     "en":"gone",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "napoli":{
     "lemma":"Napoli",
     "en":"Naples",
     "pos":"proper noun"
    },
    "altre":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "vicine":{
     "lemma":"vicino",
     "en":"nearby",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "scoperto":{
     "lemma":"scoprire",
     "en":"discovered",
     "pos":"verb",
     "infl":"past participle"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"some",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "tornate":{
     "lemma":"tornare",
     "en":"come back",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "vivevano":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tra":{
     "lemma":"tra",
     "en":"among, between",
     "pos":"preposition"
    },
    "rovine":{
     "lemma":"rovina",
     "en":"ruins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "piani":{
     "lemma":"piano",
     "en":"floors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "alti":{
     "lemma":"alto",
     "en":"upper, high",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above",
     "pos":"preposition"
    }
   },
   "phrases":[
    {
     "it":"in tempo",
     "en":"in time"
    },
    {
     "it":"fino a oggi",
     "en":"so far, until today"
    },
    {
     "it":"gli viene un'idea",
     "en":"he has an idea"
    },
    {
     "it":"da lontano",
     "en":"from far away"
    },
    {
     "it":"di dove sei?",
     "en":"where are you from?"
    },
    {
     "it":"tra le rovine",
     "en":"among the ruins"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g17",
    "title":"Il DNA ci dice: mi, ti, gli, le, ci",
    "titleEn":"The DNA tells us: mi, ti, gli, le, ci",
    "slides":[
     {"tab":"A chi?","title":"To whom? Indirect object pronouns","sub":"They replace a + person: mi (to me), ti (to you), gli (to him / to them), le (to her), Le (to you, polite), ci (to us), vi (to you all). They go before the verb.","columns":[{"head":"a + persona","rows":[{"it":"a me"},{"it":"a te"},{"it":"a lui"},{"it":"a lei"},{"it":"a noi"}]},{"head":"pronome","accent":true,"rows":[{"it":"{mi}"},{"it":"{ti}"},{"it":"{gli}"},{"it":"{le}"},{"it":"{ci}"}]}],"examples":[{"it":"Il DNA {ci} dice un'altra cosa.","en":"The DNA tells us something else."},{"it":"{Gli} viene un'idea.","en":"An idea comes to him (he has an idea)."}]},
     {"tab":"Ogni giorno","title":"Verbs that take them","sub":"Dire, dare, raccontare, scrivere, telefonare, consigliare, portare… And in shops and restaurants, the polite Le: Le porto il menù.","examples":[{"it":"Che cosa {mi} consiglia?","en":"What do you recommend (to me)?"},{"it":"{Le} porto il conto, signora.","en":"I'll bring you the bill, madam."},{"it":"{Ti} scrivo stasera!","en":"I'll write to you tonight!"}],"fox":"Gli also means «to them» in everyday Italian: gli telefono = I'll call them."}
    ],
    "more":["Mi piace literally means «it pleases me»: the same mi!"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g14","title":"Pensavano, vivevano: l'imperfetto","titleEn":"They thought, they lived: the imperfect","slides":[{"tab":"Com'era","title":"What things were like","sub":"The imperfetto describes situations and beliefs in the past: -ava, -eva, -iva; -avano, -evano, -ivano.","examples":[{"it":"Tutti {pensavano}: è una madre.","en":"Everyone thought: it's a mother."},{"it":"{Vivevano} tra le rovine.","en":"They lived among the ruins."},{"it":"Pompei {aveva} forse ventimila abitanti.","en":"Pompeii had perhaps twenty thousand inhabitants."}]}],"more":["Era, erano: the imperfect of essere."]},
     "exercises":[{"id":"p5-pk14-pensavano","kind":"vocab","mode":"gap","sentence":"Tutti ___ che era una madre. (pensare)","en":"Everyone thought it was a mother.","answer":"pensavano","tags":["grammar:g14"],"hint":"Loro: -avano.","explain":"Pensavano."},{"id":"p5-pk14-aveva","kind":"vocab","mode":"gap","sentence":"Pompei ___ ventimila abitanti. (avere)","en":"Pompeii had twenty thousand inhabitants.","answer":"aveva","tags":["grammar:g14"],"hint":"-ere → -eva.","explain":"Aveva."},{"id":"p5-pk14-ero","kind":"sounds","a":"Quando ero piccolo, vivevo a Roma.","b":"Quando sono piccolo, vivevo a Roma.","correct":0,"en":"When I was little, I lived in Rome.","tags":["grammar:g14"],"hint":"Both in the past.","why":"Ero piccolo: imperfetto.","explain":"Ero piccolo."}]
    },
    {
     "grammar":{"stepId":"g09","title":"Suo figlio, la nostra idea: i possessivi","titleEn":"Her son, our idea: possessives","slides":[{"tab":"Mio, suo, nostro","title":"Whose?","sub":"Possessives agree with the thing owned, not the owner: suo figlio (his or her son), sua madre. They usually take the article, except with one family member: il suo bambino, but suo figlio.","examples":[{"it":"Una madre con {il suo} bambino.","en":"A mother with her child."},{"it":"Il bambino non è {suo} parente.","en":"The child isn't related to him (isn't his relative)."},{"it":"Era un'idea {nostra}.","en":"It was our idea."}]}],"more":["Mia madre, mio padre: no article. I miei genitori: plural takes it."]},
     "exercises":[{"id":"p5-pk9-suo","kind":"vocab","mode":"gap","sentence":"Una madre con il ___ bambino. (her)","en":"A mother with her child.","answer":"suo","tags":["grammar:g09"],"hint":"Bambino: masculine.","explain":"Il suo bambino."},{"id":"p5-pk9-mia","kind":"sounds","a":"La mia madre è di Napoli.","b":"Mia madre è di Napoli.","correct":1,"en":"My mother is from Naples.","tags":["grammar:g09"],"hint":"One family member.","why":"No article: mia madre.","explain":"Mia madre."},{"id":"p5-pk9-genitori","kind":"vocab","mode":"gap","sentence":"___ miei genitori vivono a Roma.","en":"My parents live in Rome.","answer":"I","alt":["i"],"tags":["grammar:g09"],"hint":"Plural family words take the article.","explain":"I miei genitori."}]
    }
   ],
   "practice1":[
    {
     "id":"p5-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g17"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p5-gap-ci",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il DNA ___ dice un'altra cosa. (to us)",
     "en":"The DNA tells us something else.",
     "answer":"ci",
     "tags":["grammar:g17"],
     "hint":"A noi.",
     "explain":"Ci dice."
    },
    {
     "id":"p5-gap-gli",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A Fiorelli viene un'idea → ___ viene un'idea.",
     "en":"He has an idea.",
     "answer":"Gli",
     "alt":["gli"],
     "tags":["grammar:g17"],
     "hint":"A lui.",
     "explain":"Gli viene un'idea."
    },
    {
     "id":"p5-build-consiglia",
     "kind":"build",
     "en":"What do you recommend?",
     "tiles":["Che","cosa","mi","consiglia?"],
     "extra":["gli","ci"],
     "tags":["grammar:g17","phrase:restaurant"],
     "hint":"To me.",
     "explain":"Che cosa mi consiglia?"
    },
    {
     "id":"p5-sounds-le",
     "kind":"sounds",
     "a":"Le porto il conto, signora.",
     "b":"La porto il conto, signora.",
     "correct":0,
     "en":"I'll bring you the bill, madam.",
     "tags":["grammar:g17","phrase:restaurant"],
     "hint":"To you (polite).",
     "why":"Portare a qualcuno: Le.",
     "explain":"Le porto il conto."
    },
    {
     "id":"p5-gap-dove",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Di ___ sei? Sono di Londra.",
     "en":"Where are you from? I'm from London.",
     "answer":"dove",
     "tags":["vocab:dove","phrase:origin"],
     "hint":"Where.",
     "explain":"Di dove sei?"
    },
    {
     "id":"p5-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Il Vesuvio copre Pompei di cenere.","Alcuni sopravvissuti tornano a vivere tra le rovine.","Fiorelli versa il gesso nei vuoti.","Gli scienziati studiano il DNA dei calchi."],
     "tags":["story:part1","story:part2","story:part3"],
     "hint":"AD 79, soon after, the 1800s, 2024.",
     "explain":"Eruption, return, casts, DNA."
    }
   ],
   "practice2":[
    {
     "id":"p5-listen-gli",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b3",
     "gapped":"___ viene un'idea: versa il gesso nei vuoti.",
     "answer":"Gli",
     "tags":["grammar:g17","story:part1"],
     "hint":"To him.",
     "explain":"Gli."
    },
    {
     "id":"p5-recall-madre",
     "kind":"vocab",
     "mode":"recall",
     "en":"mother",
     "answer":"madre",
     "alt":["la madre"],
     "tags":["vocab:madre"],
     "hint":"Una ___ con il suo bambino.",
     "explain":"La madre, il padre."
    },
    {
     "id":"p5-recall-famiglia",
     "kind":"vocab",
     "mode":"recall",
     "en":"family",
     "answer":"famiglia",
     "alt":["la famiglia"],
     "tags":["vocab:famiglia"],
     "hint":"Le ___ di Pompei.",
     "explain":"La famiglia, le famiglie."
    },
    {
     "id":"p5-gap-lontano",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Persone venute da ___. (far away)",
     "en":"People who came from far away.",
     "answer":"lontano",
     "tags":["vocab:lontano"],
     "hint":"Far.",
     "explain":"Lontano ↔ vicino."
    }
   ],
   "makeItYours":{
    "prompt":"Racconta la storia di una persona della tua famiglia venuta da lontano, o che è partita.",
    "en":"Tell the story of someone in your family who came from far away, or who left.",
    "hints":["Who was it? Where did they come from? What did they tell you? Use at least one mi, ci, gli or le.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi","it":"mia nonna","en":"my grandmother"},
     {"group":"Chi","it":"mio nonno","en":"my grandfather"},
     {"group":"Chi","it":"i miei genitori","en":"my parents"},
     {"group":"Che cosa","it":"è venuto/venuta da","en":"came from"},
     {"group":"Che cosa","it":"è partito/partita per","en":"left for"},
     {"group":"Che cosa","it":"mi raccontava","en":"used to tell me"},
     {"group":"Che cosa","it":"ci diceva","en":"used to tell us"},
     {"group":"Che cosa","it":"gli mancava","en":"he missed"}
    ],
    "starter":"Mia nonna è venuta da…",
    "minWords":25,
    "lessonWords":["mi","ci","gli","le","mia","mio","suo","sua","tornare","lontano"],
    "example":"Mia nonna è venuta dalla Sicilia a Milano nel 1960. Mi raccontava sempre del mare e del pane di suo padre. Quando ero piccolo, mi preparava gli arancini e ci diceva: «Un giorno torniamo in Sicilia!» Le mancava molto la sua isola.",
    "speaking":{
     "prompt":"Racconta a voce la storia di quella persona.",
     "en":"Tell that person's story out loud."
    },
    "blocks":[
     {"type":"words","id":"pompei/persone@A2-words"}
    ]
   },
   "funFact":{
    "title":"Una città di viaggiatori",
    "titleEn":"A town of travellers",
    "fact":"Lo studio del DNA del 2024 ha analizzato quattordici calchi. Molte persone avevano antenati nel Mediterraneo orientale: Pompei era una città aperta, piena di gente arrivata da lontano, come le città di oggi.",
    "factEn":"The 2024 DNA study analysed fourteen casts. Many people had ancestors in the eastern Mediterranean: Pompeii was an open town, full of people who had come from far away, like today's cities.",
    "imageId":"crossroads",
    "sourceIds":["smith-dna"],
    "kind":"map",
    "tags":["pompeii","travel"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"79 d.C. – oggi"
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/persone@A1",
   "lessonKey":"pompei/persone",
   "level":"A1",
   "minutes":15,
   "title":"Le persone rimaste",
   "titleEn":"The People Left Behind",
   "labels":{
    "hook":"Pompei, dopo il 79 d.C.",
    "practice1":"Era, ha avuto, sono tornate",
    "practice2":"Ripasso: le persone di Pompei"
   },
   "hook":{
    "question":"Le forme bianche di Pompei: che cosa sono?",
    "en":"The white figures of Pompeii: what are they?",
    "imageId":"casts",
    "prediction":{
     "options":[{"it":"Statue scolpite dai Romani","en":"Statues carved by the Romans"},{"it":"Calchi di gesso fatti nell'Ottocento","en":"Plaster casts made in the 1800s"},{"it":"Corpi pietrificati","en":"Bodies turned to stone"}],
     "answer":"Plaster casts: in the 1860s Giuseppe Fiorelli poured plaster into the hollows the bodies had left in the ash."
    },
    "warmup":[
     {"it":"il calco","en":"cast"},
     {"it":"il gesso","en":"plaster"},
     {"it":"la vittima","en":"victim"},
     {"it":"tornare","en":"to come back"},
     {"it":"ci dice","en":"tells us"}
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
     "text":"Era = was. È / sono / ha + -ato, -uto, -ito = something happened."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build a little portrait of a person from Pompeii."
    },
    "end":{
     "expression":"wink",
     "text":"Science is good at correcting our stories…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i vuoti nella cenere",
     "title":"L'idea di Fiorelli",
     "titleEn":"Fiorelli's idea",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Pompei {era} una città grande.","en":"Pompeii was a big town."},{"id":"a3","it":"Ha forse ventimila abitanti.","en":"It has perhaps twenty thousand inhabitants."},{"id":"e1","it":"Molti scappano in tempo, ma non tutti. Finora gli archeologi hanno trovato circa 1.300 vittime.","en":"Many escaped in time, but not all. So far, archaeologists have found about 1,300 victims."},{"id":"a2","it":"Molte persone {sono scappate}.","en":"Many people escaped."}]},{"type":"bigger","id":"p5-bigger","prompt":"Quale numero è più grande?","en":"Which number is bigger?","unit":{"it":"persone","en":"people"},"pairs":[{"a":{"it":"Gli abitanti","en":"Pompeii's inhabitants","n":20000},"b":{"it":"Le vittime trovate","en":"The victims found","n":1300},"note":{"it":"Molti sono scappati.","en":"Most people fled, or haven't been found yet."}},{"a":{"it":"I calchi","en":"The plaster casts","n":104},"b":{"it":"I calchi con il DNA","en":"The casts studied with DNA","n":14}}],"sourceId":"smith-dna"},{"type":"image","imageId":"fiorelli","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e2","it":"Nell'Ottocento l'archeologo Giuseppe Fiorelli nota dei buchi nella cenere dura: le forme di corpi scomparsi.","en":"In the 1800s the archaeologist Giuseppe Fiorelli noticed hollows in the hardened ash: the shapes of bodies that had disappeared."},{"id":"b1","it":"Fiorelli {ha avuto} un'idea.","en":"Fiorelli had an idea."},{"id":"b2","it":"Mette il gesso nei vuoti.","en":"He puts plaster into the hollows.","gap":{"id":"gp-pompei-persone-A1","answer":"Mette","options":["Mette","Metto","Metti"]}},{"id":"b3","it":"Ecco i calchi!","en":"Here are the casts!"}]},{"type":"image","imageId":"casts","float":"right","size":"small"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · storie inventate",
     "title":"La madre e il bambino?",
     "titleEn":"The mother and the child?",
     "blocks":[{"type":"image","imageId":"bracelet","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e3","it":"Nella Casa del Bracciale d'Oro c'erano un adulto con un bracciale d'oro e un bambino.","en":"In the House of the Golden Bracelet there was an adult wearing a gold bracelet, and a child."},{"id":"c1","it":"Tutti dicono: è una madre con {suo} figlio.","en":"Everyone says: it's a mother with her son."},{"id":"c3","it":"Ma è vero?","en":"But is it true?"}]},{"type":"reveal","id":"p5-reveal-dna","q":"Il DNA dice la verità. Chi è?","en":"The DNA tells the truth. Who is it?","options":[{"it":"Una madre e suo figlio","en":"A mother and her son"},{"it":"Un uomo e un bambino","en":"A man and a child who isn't related to him","correct":true},{"it":"Due sorelle","en":"Two sisters"}],"reveal":{"it":"Un uomo! E il bambino non è suo figlio.","en":"A man, and the child isn't related to him! The mother story was our idea, not science's.","sourceId":"smith-dna"}},{"type":"p","sentences":[{"id":"e4","it":"Il DNA dice anche un'altra cosa: molte famiglie di Pompei avevano radici nel Mediterraneo orientale.","en":"The DNA says something else too: many families in Pompeii had roots in the eastern Mediterranean."},{"id":"c2","it":"Pompei {era} una città di persone venute da lontano.","en":"Pompeii was a town of people who had come from far away."}]},{"type":"useful","id":"p5-useful-origini","lead":{"it":"E tu, di dove sei?","en":"And where are you from?"},"it":"Di dove sei? Sono di Londra, ma vivo a Milano.","en":"Where are you from? I'm from London, but I live in Milan.","when":"Meeting someone new. To a stranger (Lei): «Di dov'è?»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · dopo l'eruzione",
     "title":"Chi è tornato",
     "titleEn":"Those who came back",
     "blocks":[{"type":"image","imageId":"via-abbondanza","float":"right","size":"small"},{"type":"p","sentences":[{"id":"d1","it":"E dopo l'eruzione?","en":"And after the eruption?"},{"id":"e5","it":"Gli archeologi hanno scoperto che alcuni sopravvissuti sono tornati a Pompei.","en":"Archaeologists have discovered that some survivors came back to Pompeii."},{"id":"d2","it":"Alcune persone {sono tornate}.","en":"Some people came back."},{"id":"d3","it":"Vivono tra le rovine.","en":"They live among the ruins."}]},{"type":"truefalse","id":"p5-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"I calchi sono di gesso.","en":"The casts are made of plaster.","answer":true,"why":{"it":"Vero!","en":"True: plaster poured into the hollows."},"sourceId":"smith-dna"},{"it":"È una madre con suo figlio.","en":"It's a mother with her son.","answer":false,"why":{"it":"Falso: è un uomo.","en":"False: it's a man, not related to the child."},"sourceId":"smith-dna"},{"it":"Alcune persone sono tornate a Pompei.","en":"Some people came back to Pompeii.","answer":true,"why":{"it":"Vero!","en":"True: they lived among the ruins."},"sourceId":"tan-survivors"}]},{"type":"exercise","ex":{"id":"p5a-recall-madre","kind":"vocab","mode":"recall","en":"mother","answer":"madre","alt":["la madre"],"tags":["vocab:madre"],"hint":"Una ___ e suo figlio.","explain":"La madre, il padre."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "aveva":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "abitanti":{
     "lemma":"abitante",
     "en":"inhabitants",
     "pos":"noun",
     "infl":"plural"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine",
     "role":"said «di-enne-a»"
    },
    "scappati":{
     "lemma":"scappare",
     "en":"escaped",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "tempo":{
     "lemma":"tempo",
     "en":"time",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in tempo» = in time"
    },
    "tutti":{
     "lemma":"tutto",
     "en":"all",
     "pos":"pronoun",
     "infl":"masculine plural"
    },
    "fino":{
     "lemma":"fino",
     "en":"until",
     "pos":"adverb",
     "role":"«fino a oggi» = until today, so far"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "milletrecento":{
     "lemma":"milletrecento",
     "en":"one thousand three hundred",
     "pos":"number"
    },
    "vittime":{
     "lemma":"vittima",
     "en":"victims",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always feminine, even for men"
    },
    "archeologo":{
     "lemma":"archeologo",
     "en":"archaeologist",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "giuseppe":{
     "lemma":"Giuseppe",
     "en":"Giuseppe",
     "pos":"proper noun"
    },
    "fiorelli":{
     "lemma":"Fiorelli",
     "en":"Fiorelli",
     "pos":"proper noun",
     "role":"director of the Pompeii excavations from 1860"
    },
    "nota":{
     "lemma":"notare",
     "en":"notices",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "cosa":{
     "lemma":"cosa",
     "en":"thing",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "strana":{
     "lemma":"strano",
     "en":"strange",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "dura":{
     "lemma":"duro",
     "en":"hard",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "dei":{
     "lemma":"di + i",
     "en":"some",
     "pos":"partitive",
     "infl":"masculine plural",
     "role":"«dei vuoti» = some hollows"
    },
    "vuoti":{
     "lemma":"vuoto",
     "en":"hollows, empty spaces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "forme":{
     "lemma":"forma",
     "en":"shapes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "corpi":{
     "lemma":"corpo",
     "en":"bodies",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "spariti":{
     "lemma":"sparire",
     "en":"disappeared",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "secoli":{
     "lemma":"secolo",
     "en":"centuries",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "gli@b3":{
     "lemma":"gli",
     "en":"to him",
     "pos":"pronoun",
     "infl":"indirect object",
     "role":"«gli viene un'idea» = an idea comes to him"
    },
    "viene":{
     "lemma":"venire",
     "en":"comes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "un'idea":{
     "lemma":"idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "versa":{
     "lemma":"versare",
     "en":"pours",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "gesso":{
     "lemma":"gesso",
     "en":"plaster",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nei":{
     "lemma":"in + i",
     "en":"into the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "cento":{
     "lemma":"cento",
     "en":"hundred",
     "pos":"number"
    },
    "calchi":{
     "lemma":"calco",
     "en":"casts",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"-co → -chi"
    },
    "ci@c1":{
     "lemma":"ci",
     "en":"(to) us",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "raccontato":{
     "lemma":"raccontare",
     "en":"told",
     "pos":"verb",
     "infl":"past participle"
    },
    "storie":{
     "lemma":"storia",
     "en":"stories",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "bracciale":{
     "lemma":"bracciale",
     "en":"bracelet",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "d'oro":{
     "lemma":"di + oro",
     "en":"(made of) gold",
     "pos":"preposition + noun"
    },
    "c'erano":{
     "lemma":"esserci",
     "en":"there were",
     "pos":"verb",
     "infl":"imperfetto, plural"
    },
    "adulto":{
     "lemma":"adulto",
     "en":"adult",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "bambino":{
     "lemma":"bambino",
     "en":"child",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "pensavano":{
     "lemma":"pensare",
     "en":"thought",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "madre":{
     "lemma":"madre",
     "en":"mother",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"his, her",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in (the)",
     "pos":"preposition + article",
     "infl":"masculine singular"
    },
    "nell'ottocento":{
     "lemma":"in + l' + Ottocento",
     "en":"in the 1800s",
     "pos":"preposition + noun",
     "role":"«l'Ottocento» = the nineteenth century"
    },
    "ottocento":{
     "lemma":"Ottocento",
     "en":"the 1800s",
     "pos":"noun"
    },
    "fatto":{
     "lemma":"fare",
     "en":"done",
     "pos":"verb",
     "infl":"past participle"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "studiato":{
     "lemma":"studiare",
     "en":"studied",
     "pos":"verb",
     "infl":"past participle"
    },
    "ci@c4":{
     "lemma":"ci",
     "en":"(to) us",
     "pos":"pronoun",
     "infl":"indirect object"
    },
    "dice":{
     "lemma":"dire",
     "en":"tells, says",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "anche":{
     "lemma":"anche",
     "en":"also, too",
     "pos":"adverb"
    },
    "un'altra":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "famiglie":{
     "lemma":"famiglia",
     "en":"families",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "origini":{
     "lemma":"origine",
     "en":"origins, roots",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "mediterraneo":{
     "lemma":"Mediterraneo",
     "en":"Mediterranean",
     "pos":"proper noun"
    },
    "orientale":{
     "lemma":"orientale",
     "en":"eastern",
     "pos":"adjective",
     "infl":"singular"
    },
    "venute":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "lontano":{
     "lemma":"lontano",
     "en":"far away",
     "pos":"adverb",
     "role":"«da lontano» = from far away"
    },
    "sopravvissuti":{
     "lemma":"sopravvissuto",
     "en":"survivors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "dove":{
     "lemma":"dove",
     "en":"where",
     "pos":"adverb"
    },
    "andati":{
     "lemma":"andare",
     "en":"gone",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "napoli":{
     "lemma":"Napoli",
     "en":"Naples",
     "pos":"proper noun"
    },
    "altre":{
     "lemma":"altro",
     "en":"other",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "vicine":{
     "lemma":"vicino",
     "en":"nearby",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "scoperto":{
     "lemma":"scoprire",
     "en":"discovered",
     "pos":"verb",
     "infl":"past participle"
    },
    "alcune":{
     "lemma":"alcuno",
     "en":"some",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "tornate":{
     "lemma":"tornare",
     "en":"come back",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "vivevano":{
     "lemma":"vivere",
     "en":"lived",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tra":{
     "lemma":"tra",
     "en":"among, between",
     "pos":"preposition"
    },
    "rovine":{
     "lemma":"rovina",
     "en":"ruins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "piani":{
     "lemma":"piano",
     "en":"floors",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "alti":{
     "lemma":"alto",
     "en":"upper, high",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above",
     "pos":"preposition"
    },
    "era":{
     "lemma":"essere",
     "en":"was",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular",
     "role":"recognise it: «era» = was"
    },
    "grande":{
     "lemma":"grande",
     "en":"big",
     "pos":"adjective",
     "infl":"singular"
    },
    "sono scappate":{
     "lemma":"scappare",
     "en":"escaped",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "scappate":{
     "lemma":"scappare",
     "en":"escaped",
     "pos":"verb",
     "infl":"past participle, feminine plural"
    },
    "ha avuto":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person singular"
    },
    "avuto":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"past participle"
    },
    "mette":{
     "lemma":"mettere",
     "en":"puts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here are",
     "pos":"adverb"
    },
    "dicono":{
     "lemma":"dire",
     "en":"say",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "figlio":{
     "lemma":"figlio",
     "en":"son",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "ha":{
     "lemma":"avere",
     "en":"has",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vero":{
     "lemma":"vero",
     "en":"true",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "verità":{
     "lemma":"verità",
     "en":"truth",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "chi":{
     "lemma":"chi",
     "en":"who",
     "pos":"pronoun",
     "infl":"question"
    },
    "uomo":{
     "lemma":"uomo",
     "en":"man",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: uomini"
    },
    "sorelle":{
     "lemma":"sorella",
     "en":"sisters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "sono tornate":{
     "lemma":"tornare",
     "en":"came back",
     "pos":"verb",
     "infl":"passato prossimo, 3rd person plural feminine"
    },
    "vivono":{
     "lemma":"vivere",
     "en":"live",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "sono":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "è":{
     "lemma":"essere",
     "en":"is",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"in tempo",
     "en":"in time"
    },
    {
     "it":"fino a oggi",
     "en":"so far, until today"
    },
    {
     "it":"gli viene un'idea",
     "en":"he has an idea"
    },
    {
     "it":"da lontano",
     "en":"from far away"
    },
    {
     "it":"di dove sei?",
     "en":"where are you from?"
    },
    {
     "it":"tra le rovine",
     "en":"among the ruins"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g47",
    "title":"Era, ha avuto, sono tornate: il passato da riconoscere",
    "titleEn":"Was, had, came back: past forms to recognise",
    "slides":[
     {"tab":"Era, c'era","title":"Was, there was","sub":"Stories about the past use a few forms all the time. You don't need to build them yet: just recognise them.","columns":[{"head":"presente","rows":[{"it":"è"},{"it":"c'è"},{"it":"ha"}]},{"head":"passato","accent":true,"rows":[{"it":"{era}"},{"it":"{c'era}"},{"it":"{aveva}"}]}],"examples":[{"it":"Pompei {era} una città grande.","en":"Pompeii was a big town."},{"it":"{C'era} un bambino.","en":"There was a child."}]},
     {"tab":"È tornato, ha avuto","title":"Something that happened","sub":"è/sono + a form in -ato/-ata/-ati/-ate, or ha + -ato: è tornato, sono scappate, ha avuto, ha scoperto.","examples":[{"it":"Fiorelli {ha avuto} un'idea.","en":"Fiorelli had an idea."},{"it":"Alcune persone {sono tornate}.","en":"Some people came back."},{"it":"Dante {è nato} a Firenze.","en":"Dante was born in Florence."}],"fox":"Spot the pattern: è / sono / ha + a word ending in -ato, -uto, -ito… = it happened!"}
    ],
    "more":["You'll learn to make these at A2: passato prossimo and imperfetto."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g09","title":"Suo figlio, mia madre: i possessivi","titleEn":"Her son, my mother: possessives","slides":[{"tab":"Mio, tuo, suo","title":"Whose?","sub":"mio/mia (my), tuo/tua (your), suo/sua (his, her). With one family member, no article: mia madre, suo figlio.","examples":[{"it":"Una madre con {suo} figlio.","en":"A mother with her son."},{"it":"{Mia} madre è di Napoli.","en":"My mother is from Naples."}]}],"more":["Il mio libro, la mia casa: things take the article."]},
     "exercises":[{"id":"p5a-pk9-mia","kind":"vocab","mode":"gap","sentence":"___ madre è di Roma. (my)","en":"My mother is from Rome.","answer":"Mia","alt":["mia"],"tags":["grammar:g09"],"hint":"Madre: feminine.","explain":"Mia madre."},{"id":"p5a-pk9-suo","kind":"vocab","mode":"gap","sentence":"Una madre con ___ figlio. (her)","en":"A mother with her son.","answer":"suo","tags":["grammar:g09"],"hint":"Figlio: masculine.","explain":"Suo figlio."},{"id":"p5a-pk9-tuo","kind":"build","en":"Is this your book?","tiles":["È","il","tuo","libro?"],"extra":["tua","mio"],"tags":["grammar:g09"],"hint":"Libro: masculine.","explain":"È il tuo libro?"}]
    },
    {
     "grammar":{"stepId":"g02","title":"È un uomo, ha un bracciale: essere e avere","titleEn":"He's a man, he has a bracelet: essere and avere","slides":[{"tab":"Essere, avere","title":"To be and to have","sub":"Essere: sono, sei, è, siamo, siete, sono. Avere: ho, hai, ha, abbiamo, avete, hanno.","examples":[{"it":"{È} un uomo.","en":"It's a man."},{"it":"{Ha} un bracciale d'oro.","en":"He has a gold bracelet."},{"it":"{Sono} di Londra.","en":"I'm from London."}]}],"more":["Avere for age: ho trent'anni = I'm thirty."]},
     "exercises":[{"id":"p5a-pk2-ha","kind":"vocab","mode":"gap","sentence":"L'uomo ___ un bracciale d'oro. (avere)","en":"The man has a gold bracelet.","answer":"ha","tags":["grammar:g02"],"hint":"Lui.","explain":"Ha."},{"id":"p5a-pk2-sono","kind":"vocab","mode":"gap","sentence":"Io ___ di Londra. (essere)","en":"I'm from London.","answer":"sono","tags":["grammar:g02","phrase:origin"],"hint":"Io.","explain":"Sono."},{"id":"p5a-pk2-anni","kind":"sounds","a":"Sono trent'anni.","b":"Ho trent'anni.","correct":1,"en":"I'm thirty.","tags":["grammar:g02"],"hint":"Age: avere.","why":"Italian uses avere for age.","explain":"Ho trent'anni."}]
    }
   ],
   "practice1":[
    {
     "id":"p5a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g47"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p5a-gap-era",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Pompei ___ una città grande. (was)",
     "en":"Pompeii was a big town.",
     "answer":"era",
     "tags":["grammar:g47"],
     "hint":"È → ?",
     "explain":"Era."
    },
    {
     "id":"p5a-gap-cera",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"___ un bambino. (there was)",
     "en":"There was a child.",
     "answer":"C'era",
     "alt":["c'era"],
     "tags":["grammar:g47"],
     "hint":"C'è → ?",
     "explain":"C'era."
    },
    {
     "id":"p5a-sounds-tornate",
     "kind":"sounds",
     "a":"Alcune persone sono tornate.",
     "b":"Alcune persone tornano domani.",
     "correct":0,
     "en":"Some people came back.",
     "tags":["grammar:g47"],
     "hint":"In the past.",
     "why":"Sono + -ate: it happened.",
     "explain":"Sono tornate."
    },
    {
     "id":"p5a-build-nato",
     "kind":"build",
     "en":"I was born in London.",
     "tiles":["Sono","nato","a","Londra"],
     "extra":["ho","in"],
     "tags":["grammar:g47","phrase:origin"],
     "hint":"Essere + nato.",
     "explain":"Sono nato (nata) a Londra."
    },
    {
     "id":"p5a-gap-dove",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Di ___ sei?",
     "en":"Where are you from?",
     "answer":"dove",
     "tags":["vocab:dove","phrase:origin"],
     "hint":"Where.",
     "explain":"Di dove sei?"
    }
   ],
   "practice2":[
    {
     "id":"p5a-listen-tornate",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"d2",
     "gapped":"Alcune persone sono ___.",
     "answer":"tornate",
     "tags":["grammar:g47","story:part3"],
     "hint":"Came back.",
     "explain":"Tornate."
    },
    {
     "id":"p5a-recall-figlio",
     "kind":"vocab",
     "mode":"recall",
     "en":"son",
     "answer":"figlio",
     "alt":["il figlio"],
     "tags":["vocab:figlio"],
     "hint":"Una madre con suo ___.",
     "explain":"Il figlio, la figlia."
    },
    {
     "id":"p5a-recall-uomo",
     "kind":"vocab",
     "mode":"recall",
     "en":"man",
     "answer":"uomo",
     "alt":["l'uomo"],
     "tags":["vocab:uomo"],
     "hint":"È un ___.",
     "explain":"L'uomo, gli uomini."
    }
   ],
   "makeItYours":{
    "prompt":"Una persona di Pompei",
    "en":"A person from Pompeii",
    "hints":["Pick the words for each line: your portrait appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Chi","it":"mia nonna","en":"my grandmother"},
     {"group":"Chi","it":"mio nonno","en":"my grandfather"},
     {"group":"Chi","it":"i miei genitori","en":"my parents"},
     {"group":"Che cosa","it":"è venuto/venuta da","en":"came from"},
     {"group":"Che cosa","it":"è partito/partita per","en":"left for"},
     {"group":"Che cosa","it":"mi raccontava","en":"used to tell me"},
     {"group":"Che cosa","it":"ci diceva","en":"used to tell us"},
     {"group":"Che cosa","it":"gli mancava","en":"he missed"}
    ],
    "starter":"Si chiama…",
    "minWords":10,
    "lessonWords":["è","ha","sua","suo","era","tornato"],
    "example":"Si chiama Giulia. È una cuoca. Sua madre è di Alessandria. Ha un cane. Dopo l'eruzione è tornata a Pompei.",
    "speaking":{
     "prompt":"Presenta la tua persona a voce: si chiama…, è…",
     "en":"Introduce your person out loud: his/her name is…, he/she is…"
    },
    "frames":[
     {"it":"Si chiama ___.","en":"His or her name is ….","options":[["Giulia|Giulia","Marco|Marco","Iris|Iris"]]},
     {"it":"È ___.","en":"He or she is a ….","options":[["un fornaio|baker","una cuoca|cook","un gladiatore|gladiator","una studentessa|student"]]},
     {"it":"Nel 79 d.C. ___ a Pompei.","en":"In 79 AD he or she … in Pompeii.","options":[["!abitava|lived","abitavo|lived","abitano|lived"]],"ask":["abitare, lui o lei"],"why":["lui or lei: abitava."]},
     {"it":"___ madre è di ___.","en":"… mother is from ….","options":[["!Sua|His or her","La sua|His or her","Suo|His or her"],["Pompei|Pompeii","Alessandria|Alexandria","Atene|Athens"]],"why":["one family member, no article; madre is feminine: sua madre."]},
     {"it":"___ casa è vicino al foro.","en":"… house is near the forum.","options":[["!La sua|His or her","Il suo|His or her","Sua|His or her"]],"why":["casa is feminine and not family: la sua casa."]},
     {"it":"Dopo l'eruzione è ___.","en":"After the eruption he or she ….","options":[["scappato a Napoli|fled to Naples","tornato a Pompei|came back to Pompeii"]]}
    ],
    "blocks":[
     {"type":"words","id":"pompei/persone@A1-words"}
    ]
   },
   "funFact":{
    "title":"Una città di viaggiatori",
    "titleEn":"A town of travellers",
    "fact":"Il DNA di quattordici calchi dice: molte persone di Pompei avevano famiglie nel Mediterraneo orientale. Pompei era una città aperta!",
    "factEn":"The 2024 DNA study analysed fourteen casts. Many people had ancestors in the eastern Mediterranean: Pompeii was an open town, full of people who had come from far away, like today's cities.",
    "imageId":"crossroads",
    "sourceIds":["smith-dna"],
    "kind":"map",
    "tags":["pompeii","travel"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"79 d.C. – oggi"
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 },
 "riscoperta":{
  "journey":{
   "id":"pompei/riscoperta@A2",
   "lessonKey":"pompei/riscoperta",
   "level":"A2",
   "minutes":20,
   "title":"La riscoperta",
   "titleEn":"The Rediscovery",
   "labels":{
    "hook":"Sotto i campi della Campania",
    "practice1":"Il futuro",
    "practice2":"Ripasso: la riscoperta di Pompei"
   },
   "hook":{
    "question":"Per quanti anni Pompei è rimasta nascosta sotto la terra?",
    "en":"For how many years did Pompeii stay hidden underground?",
    "imageId":"excavation-old",
    "prediction":{
     "options":[{"it":"Circa cento anni","en":"About a hundred years"},{"it":"Circa cinquecento anni","en":"About five hundred years"},{"it":"Più di mille e cinquecento anni","en":"More than one thousand five hundred years"}],
     "answer":"More than 1,500 years: from AD 79 until the excavations began in 1748."
    },
    "warmup":[
     {"it":"scavare","en":"to dig"},
     {"it":"gli scavi","en":"the excavations"},
     {"it":"sepolto","en":"buried"},
     {"it":"troverò","en":"I will find"},
     {"it":"domani","en":"tomorrow"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"This story ends in the future: watch for troveranno, sorprenderà."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Infinitive minus -e, then -ò, -ai, -à, -emo, -ete, -anno. -are verbs change a to e: trovare → troverò."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: plan your visit to Pompeii, in the future."
    },
    "end":{
     "expression":"wink",
     "text":"A third of Pompeii is still underground. What will be found there?"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la città dimenticata",
     "title":"Sotto i piedi di tutti",
     "titleEn":"Under everyone's feet",
     "blocks":[{"type":"image","imageId":"vesuvius","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Dopo l'eruzione, Pompei è rimasta sotto la terra per più di mille e cinquecento anni.","en":"After the eruption, Pompeii stayed under the ground for more than one thousand five hundred years."},{"id":"a2","it":"Sopra, la gente coltivava i campi e non sapeva niente.","en":"Above, people farmed the fields and knew nothing."},{"id":"a3","it":"Alla fine del Cinquecento l'architetto Domenico Fontana ha scavato un canale proprio sopra la città.","en":"At the end of the 1500s the architect Domenico Fontana dug a canal right over the town."}]},{"type":"reveal","id":"p6-reveal-fontana","q":"Fontana ha trovato muri e scritte. Che cosa ha fatto?","en":"Fontana found walls and inscriptions. What did he do?","options":[{"it":"Ha capito subito: è Pompei!","en":"He understood at once: it's Pompeii!"},{"it":"Ha continuato il canale e non ha capito niente.","en":"He carried on with the canal and didn't realise anything.","correct":true},{"it":"Ha chiamato il papa.","en":"He called the pope."}],"reveal":{"it":"Ha continuato il suo canale: non ha riconosciuto la città sepolta.","en":"He carried on with his canal: he didn't recognise the buried town.","sourceId":"brit-excavations"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · un nome su una pietra",
     "title":"È Pompei!",
     "titleEn":"It's Pompeii!",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Nel 1738 i Borbone, re di Napoli, hanno cominciato a scavare a Ercolano.","en":"In 1738 the Bourbons, kings of Naples, began digging at Herculaneum."},{"id":"b2","it":"Dieci anni dopo, nel 1748, hanno cominciato anche a Pompei.","en":"Ten years later, in 1748, they began at Pompeii too."},{"id":"b3","it":"Ma solo nel 1763 una scritta ha detto il nome: «res publica Pompeianorum», la città dei Pompeiani.","en":"But only in 1763 did an inscription give the name: «res publica Pompeianorum», the town of the Pompeians."}]},{"type":"decide","id":"p6-decide","title":{"it":"Tu dirigi gli scavi","en":"You're in charge of the dig"},"rightLead":"Come Fiorelli!","prompt":"È il 1860 e il nuovo direttore sei tu. Come lavori?","en":"It's 1860 and you're the new director. How do you work?","rounds":[{"q":"Prima di te gli scavatori cercavano soprattutto tesori e statue. E tu?","en":"Before you, diggers mostly looked for treasure and statues. And you?","options":[{"it":"Cerco anch'io i tesori più belli.","en":"I look for the finest treasures too."},{"it":"Scavo con un metodo, casa per casa, e scrivo tutto.","en":"I dig with a method, house by house, and write everything down.","real":true}],"real":{"it":"Giuseppe Fiorelli, direttore dal 1860, ha portato un metodo: ordine, registri, quartieri numerati.","en":"Giuseppe Fiorelli, director from 1860, brought a method: order, records, numbered districts.","sourceId":"brit-excavations"}},{"q":"Nella cenere trovi dei vuoti strani. Che cosa fai?","en":"In the ash you find strange hollows. What do you do?","options":[{"it":"Li riempio di gesso.","en":"I fill them with plaster.","real":true},{"it":"Li ignoro e vado avanti.","en":"I ignore them and carry on."}],"real":{"it":"È nata così la tecnica dei calchi di gesso.","en":"That's how the plaster-cast technique was born.","sourceId":"smith-dna"}}]},{"type":"imagerow","imageIds":["fiorelli","excavation-old"]},{"type":"useful","id":"p6-useful-orari","lead":{"it":"Prima di andare agli scavi, una domanda utile:","en":"Before you go to the excavations, a useful question:"},"it":"A che ora apre? E a che ora chiude?","en":"What time does it open? And what time does it close?","when":"For museums, shops, sites, pharmacies. Answer: «Apre alle nove e chiude alle sette.»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il futuro di Pompei",
     "title":"Che cosa troveremo?",
     "titleEn":"What will we find?",
     "blocks":[{"type":"image","imageId":"crossroads","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Oggi gli archeologi hanno scavato circa due terzi della città.","en":"Today archaeologists have excavated about two-thirds of the town."},{"id":"c2","it":"Un terzo è ancora sotto terra.","en":"A third is still underground."},{"id":"c3","it":"Dal 2018, nella Regio V, sono venute fuori case, pitture, scritte e un banco per il cibo di strada.","en":"Since 2018, in Regio V, houses, paintings, inscriptions and a street-food counter have come to light."}]},{"type":"bigger","id":"p6-bigger","prompt":"Pompei oggi: che cosa è più grande?","en":"Pompeii today: which is bigger?","unit":{"it":"per cento della città","en":"per cent of the town"},"pairs":[{"a":{"it":"La parte scavata","en":"The excavated part","n":66},"b":{"it":"La parte ancora sepolta","en":"The part still buried","n":33},"note":{"it":"Circa due terzi e un terzo.","en":"About two-thirds and one-third."}}],"sourceId":"smith-graffiti"},{"type":"p","sentences":[{"id":"c4","it":"Che cosa {troveranno} domani?","en":"What will they find tomorrow?"},{"id":"c5","it":"Forse una nuova casa, forse un altro messaggio d'amore.","en":"Perhaps a new house, perhaps another love message."},{"id":"c6","it":"Una cosa è sicura: Pompei ci {sorprenderà} ancora.","en":"One thing is certain: Pompeii will surprise us again."}]},{"type":"truefalse","id":"p6-tf","prompt":"Che cosa ricordi? Vero o falso?","en":"What do you remember? True or false?","items":[{"it":"Domenico Fontana ha riconosciuto Pompei.","en":"Domenico Fontana recognised Pompeii.","answer":false,"why":{"it":"No: ha scavato un canale sopra la città, senza capire.","en":"No: he dug a canal over the town without realising."},"sourceId":"brit-excavations"},{"it":"Gli scavi a Pompei sono cominciati nel 1748.","en":"Excavations at Pompeii began in 1748.","answer":true,"why":{"it":"Sì, dieci anni dopo Ercolano.","en":"Yes, ten years after Herculaneum."},"sourceId":"brit-excavations"},{"it":"Oggi tutta la città è scavata.","en":"Today the whole town has been excavated.","answer":false,"why":{"it":"No: circa un terzo è ancora sotto terra.","en":"No: about a third is still underground."},"sourceId":"smith-graffiti"}]},{"type":"exercise","ex":{"id":"p6-recall-scavare","kind":"vocab","mode":"recall","en":"to dig, to excavate","answer":"scavare","tags":["vocab:scavare"],"hint":"Gli archeologi continueranno a ___.","explain":"Scavare → gli scavi (the excavations)."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town, city",
     "pos":"noun",
     "infl":"feminine, same in the plural"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above, on top",
     "pos":"adverb / preposition"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "rimasta":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è rimasta» = it stayed"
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
     "infl":"feminine singular",
     "role":"«sotto terra» = underground"
    },
    "mille":{
     "lemma":"mille",
     "en":"thousand",
     "pos":"number"
    },
    "cinquecento":{
     "lemma":"cinquecento",
     "en":"five hundred",
     "pos":"number"
    },
    "coltivava":{
     "lemma":"coltivare",
     "en":"farmed, grew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "campi":{
     "lemma":"campo",
     "en":"fields",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sapeva":{
     "lemma":"sapere",
     "en":"knew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "niente":{
     "lemma":"niente",
     "en":"nothing",
     "pos":"pronoun"
    },
    "alla":{
     "lemma":"a + la",
     "en":"at the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cinquecento@a3":{
     "lemma":"Cinquecento",
     "en":"the 1500s",
     "pos":"noun",
     "role":"with a capital: the sixteenth century"
    },
    "architetto":{
     "lemma":"architetto",
     "en":"architect",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "domenico":{
     "lemma":"Domenico",
     "en":"Domenico",
     "pos":"proper noun"
    },
    "fontana":{
     "lemma":"Fontana",
     "en":"Fontana",
     "pos":"proper noun",
     "role":"Domenico Fontana, architect (also: «fontana» = fountain)"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug",
     "pos":"verb",
     "infl":"past participle"
    },
    "canale":{
     "lemma":"canale",
     "en":"canal",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "proprio":{
     "lemma":"proprio",
     "en":"right, exactly",
     "pos":"adverb"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "fatto":{
     "lemma":"fare",
     "en":"done",
     "pos":"verb",
     "infl":"past participle"
    },
    "capito":{
     "lemma":"capire",
     "en":"understood",
     "pos":"verb",
     "infl":"past participle"
    },
    "subito":{
     "lemma":"subito",
     "en":"at once",
     "pos":"adverb"
    },
    "continuato":{
     "lemma":"continuare",
     "en":"carried on",
     "pos":"verb",
     "infl":"past participle"
    },
    "chiamato":{
     "lemma":"chiamare",
     "en":"called",
     "pos":"verb",
     "infl":"past participle"
    },
    "papa":{
     "lemma":"papa",
     "en":"pope",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "riconosciuto":{
     "lemma":"riconoscere",
     "en":"recognised",
     "pos":"verb",
     "infl":"past participle"
    },
    "sepolta":{
     "lemma":"sepolto",
     "en":"buried",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "borbone":{
     "lemma":"Borbone",
     "en":"Bourbons",
     "pos":"proper noun",
     "role":"the royal family of Naples"
    },
    "re":{
     "lemma":"re",
     "en":"king(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun",
     "pos":"verb",
     "infl":"past participle"
    },
    "scavare":{
     "lemma":"scavare",
     "en":"dig",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ercolano":{
     "lemma":"Ercolano",
     "en":"Herculaneum",
     "pos":"proper noun",
     "role":"a Roman town near Pompeii, also buried in 79"
    },
    "detto":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"past participle"
    },
    "res":{
     "lemma":"res",
     "en":"(Latin) thing, affairs",
     "pos":"noun",
     "infl":"Latin",
     "role":"«res publica» = the state, the community"
    },
    "publica":{
     "lemma":"publica",
     "en":"(Latin) public",
     "pos":"adjective",
     "infl":"Latin"
    },
    "pompeianorum":{
     "lemma":"pompeianorum",
     "en":"(Latin) of the Pompeians",
     "pos":"noun",
     "infl":"Latin genitive plural"
    },
    "pompeiani":{
     "lemma":"pompeiano",
     "en":"Pompeians",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "terzi":{
     "lemma":"terzo",
     "en":"thirds",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«due terzi» = two-thirds"
    },
    "terzo":{
     "lemma":"terzo",
     "en":"third",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dal":{
     "lemma":"da + il",
     "en":"since",
     "pos":"preposition + article",
     "role":"«dal 2018» = since 2018"
    },
    "regio":{
     "lemma":"regio",
     "en":"(Latin) district",
     "pos":"noun",
     "infl":"Latin",
     "role":"the districts of Pompeii are numbered: Regio I … Regio IX"
    },
    "v":{
     "lemma":"v",
     "en":"five (V)",
     "pos":"number",
     "infl":"Roman numeral"
    },
    "venute":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«venire fuori» = to come to light"
    },
    "fuori":{
     "lemma":"fuori",
     "en":"out",
     "pos":"adverb"
    },
    "pitture":{
     "lemma":"pittura",
     "en":"paintings",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "banco":{
     "lemma":"banco",
     "en":"counter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«cibo di strada» = street food"
    },
    "troveranno":{
     "lemma":"trovare",
     "en":"will find",
     "pos":"verb",
     "infl":"futuro, 3rd person plural"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "altro":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "amore":{
     "lemma":"amore",
     "en":"love",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sicura":{
     "lemma":"sicuro",
     "en":"certain, sure",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "ci":{
     "lemma":"ci",
     "en":"us",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "sorprenderà":{
     "lemma":"sorprendere",
     "en":"will surprise",
     "pos":"verb",
     "infl":"futuro, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"sotto terra",
     "en":"underground"
    },
    {
     "it":"alla fine del Cinquecento",
     "en":"at the end of the 1500s"
    },
    {
     "it":"proprio sopra",
     "en":"right above"
    },
    {
     "it":"dieci anni dopo",
     "en":"ten years later"
    },
    {
     "it":"venire fuori",
     "en":"to come to light"
    },
    {
     "it":"cibo di strada",
     "en":"street food"
    },
    {
     "it":"una cosa è sicura",
     "en":"one thing is certain"
    },
    {
     "it":"a che ora apre?",
     "en":"what time does it open?"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g18",
    "title":"Che cosa troveranno? Il futuro",
    "titleEn":"What will they find? The future",
    "slides":[
     {"tab":"-rò, -rà","title":"Will: the simple future","sub":"Take the infinitive, drop the final -e (and -are → -er-): troverò, troverai, troverà, troveremo, troverete, troveranno.","columns":[{"head":"trovare","rows":[{"left":"io","it":"trover{ò}"},{"left":"tu","it":"trover{ai}"},{"left":"lui/lei","it":"trover{à}"},{"left":"noi","it":"trover{emo}"},{"left":"voi","it":"trover{ete}"},{"left":"loro","it":"trover{anno}"}]}],"examples":[{"it":"Che cosa {troveranno} domani?","en":"What will they find tomorrow?"},{"it":"Pompei ci {sorprenderà} ancora.","en":"Pompeii will surprise us again."}]},
     {"tab":"Sarò, andrò","title":"Short irregular stems","sub":"Essere → sarò, avere → avrò, andare → andrò, potere → potrò, vedere → vedrò, venire → verrò, fare → farò.","examples":[{"it":"L'anno prossimo {andrò} a Pompei.","en":"Next year I'll go to Pompeii."},{"it":"{Sarà} una giornata bellissima.","en":"It'll be a wonderful day."},{"it":"Domani {farà} caldo.","en":"Tomorrow it'll be hot."}],"fox":"Italians often use the present for the near future: domani vado a Pompei."}
    ],
    "more":["The future also makes guesses: «Che ore sono?» «Saranno le tre.» (It must be about three.)"]
   },
   "packs":[
    {
     "grammar":{"stepId":"g11","title":"Ha scavato, non ha capito: passato prossimo con avere","titleEn":"He dug, he didn't understand: passato prossimo with avere","slides":[{"tab":"Ha + -ato","title":"Finished actions","sub":"Avere + participle: scavare → ha scavato, capire → ha capito, riconoscere → ha riconosciuto. Non goes before avere.","examples":[{"it":"Fontana {ha scavato} un canale.","en":"Fontana dug a canal."},{"it":"{Non ha riconosciuto} la città.","en":"He didn't recognise the town."}]}],"more":["Irregular: fare → fatto, dire → detto, scrivere → scritto."]},
     "exercises":[{"id":"p6-pk11-scavato","kind":"vocab","mode":"gap","sentence":"Fontana ha ___ un canale. (scavare)","en":"Fontana dug a canal.","answer":"scavato","tags":["grammar:g11"],"hint":"-are → -ato.","explain":"Scavato."},{"id":"p6-pk11-capito","kind":"vocab","mode":"gap","sentence":"Non ha ___ niente. (capire)","en":"He didn't understand anything.","answer":"capito","tags":["grammar:g11"],"hint":"-ire → -ito.","explain":"Capito."},{"id":"p6-pk11-detto","kind":"sounds","a":"Una scritta ha diceto il nome.","b":"Una scritta ha detto il nome.","correct":1,"en":"An inscription gave the name.","tags":["grammar:g11"],"hint":"Dire: irregular.","why":"Dire → detto.","explain":"Detto."}]
    },
    {
     "grammar":{"stepId":"g19","title":"Più grande, più antica: i comparativi","titleEn":"Bigger, older: comparatives","slides":[{"tab":"Più … di","title":"Comparing","sub":"più / meno + adjective + di. Di joins the article: del, della, dei.","examples":[{"it":"La parte scavata è {più grande} della parte sepolta.","en":"The excavated part is bigger than the buried part."},{"it":"Gli scavi di Ercolano sono {più antichi di} quelli di Pompei.","en":"The excavations at Herculaneum are older than those at Pompeii."}]}],"more":["Buono → migliore, cattivo → peggiore."]},
     "exercises":[{"id":"p6-pk19-grande","kind":"vocab","mode":"gap","sentence":"La parte scavata è più ___ della parte sepolta. (big)","en":"The excavated part is bigger than the buried part.","answer":"grande","tags":["grammar:g19"],"hint":"Big.","explain":"Più grande."},{"id":"p6-pk19-della","kind":"vocab","mode":"gap","sentence":"Pompei è più famosa ___ città vicine. (di + le)","en":"Pompeii is more famous than the nearby towns.","answer":"delle","tags":["grammar:g19"],"hint":"Di + le.","explain":"Delle."},{"id":"p6-pk19-migliore","kind":"sounds","a":"Questa pizza è più buona di quella.","b":"Questa pizza è migliore di quella.","correct":1,"en":"This pizza is better than that one.","tags":["grammar:g19"],"hint":"Both are heard; one is the classic form.","why":"Migliore is the standard comparative of buono.","explain":"Migliore."}]
    }
   ],
   "practice1":[
    {
     "id":"p6-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g18"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p6-gap-troveranno",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Che cosa ___ domani gli archeologi? (trovare)",
     "en":"What will the archaeologists find tomorrow?",
     "answer":"troveranno",
     "tags":["grammar:g18"],
     "hint":"Loro: -eranno.",
     "explain":"Troveranno."
    },
    {
     "id":"p6-gap-andro",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"L'anno prossimo ___ a Pompei. (andare, io)",
     "en":"Next year I'll go to Pompeii.",
     "answer":"andrò",
     "alt":["andro"],
     "tags":["grammar:g18"],
     "hint":"Short stem: andr-.",
     "explain":"Andrò."
    },
    {
     "id":"p6-build-sara",
     "kind":"build",
     "en":"It will be a wonderful day.",
     "tiles":["Sarà","una","giornata","bellissima"],
     "extra":["Era","è"],
     "tags":["grammar:g18"],
     "hint":"Essere → sar-.",
     "explain":"Sarà una giornata bellissima."
    },
    {
     "id":"p6-sounds-fara",
     "kind":"sounds",
     "a":"Domani farà caldo.",
     "b":"Domani facerà caldo.",
     "correct":0,
     "en":"Tomorrow it'll be hot.",
     "tags":["grammar:g18","phrase:weather"],
     "hint":"Fare: short stem.",
     "why":"Fare → farà.",
     "explain":"Farà caldo."
    },
    {
     "id":"p6-gap-apre",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A che ora ___? (aprire)",
     "en":"What time does it open?",
     "answer":"apre",
     "tags":["vocab:aprire","phrase:times"],
     "hint":"Lui/lei: -e.",
     "explain":"A che ora apre?"
    },
    {
     "id":"p6-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Fontana scava un canale sopra la città.","Cominciano gli scavi a Ercolano.","Cominciano gli scavi a Pompei.","Una scritta dice il nome della città.","Fiorelli diventa direttore degli scavi."],
     "tags":["story:part1","story:part2"],
     "hint":"Late 1500s, 1738, 1748, 1763, 1860.",
     "explain":"Fontana, Herculaneum, Pompeii, the inscription, Fiorelli."
    }
   ],
   "practice2":[
    {
     "id":"p6-listen-sorprendera",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c6",
     "gapped":"Una cosa è sicura: Pompei ci ___ ancora.",
     "answer":"sorprenderà",
     "tags":["grammar:g18","story:part3"],
     "hint":"Will surprise.",
     "explain":"Sorprenderà."
    },
    {
     "id":"p6-recall-domani",
     "kind":"vocab",
     "mode":"recall",
     "en":"tomorrow",
     "answer":"domani",
     "tags":["vocab:domani"],
     "hint":"Ieri, oggi, ___.",
     "explain":"Ieri, oggi, domani."
    },
    {
     "id":"p6-recall-cibo",
     "kind":"vocab",
     "mode":"recall",
     "en":"food",
     "answer":"cibo",
     "alt":["il cibo"],
     "tags":["vocab:cibo"],
     "hint":"Il ___ di strada.",
     "explain":"Il cibo."
    },
    {
     "id":"p6-gap-chiude",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il museo apre alle nove e ___ alle sette. (chiudere)",
     "en":"The museum opens at nine and closes at seven.",
     "answer":"chiude",
     "tags":["vocab:chiudere","phrase:times"],
     "hint":"Lui/lei: -e.",
     "explain":"Chiude."
    }
   ],
   "makeItYours":{
    "prompt":"Organizza la tua visita a Pompei: che cosa farai?",
    "en":"Plan your visit to Pompeii: what will you do?",
    "hints":["When will you go? With whom? What will you see first? What will you eat? Use the future: andrò, vedrò, mangerò…","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Quando","it":"l'anno prossimo","en":"next year"},
     {"group":"Quando","it":"in primavera","en":"in spring"},
     {"group":"Quando","it":"la mattina presto","en":"early in the morning"},
     {"group":"Verbi","it":"andrò","en":"I'll go"},
     {"group":"Verbi","it":"vedrò","en":"I'll see"},
     {"group":"Verbi","it":"visiterò","en":"I'll visit"},
     {"group":"Verbi","it":"mangerò","en":"I'll eat"},
     {"group":"Verbi","it":"comprerò","en":"I'll buy"},
     {"group":"Posti","it":"l'anfiteatro","en":"the amphitheatre"},
     {"group":"Posti","it":"il foro","en":"the forum"},
     {"group":"Posti","it":"le terme","en":"the baths"}
    ],
    "starter":"L'anno prossimo andrò a Pompei.",
    "minWords":25,
    "lessonWords":["andrò","vedrò","visiterò","sarà","farò","domani","prossimo","biglietto","apre"],
    "example":"L'anno prossimo andrò a Pompei con mia sorella. Arriveremo la mattina presto, quando apre il sito. Prima vedremo il foro, poi visiteremo l'anfiteatro. A pranzo mangeremo una pizza a Napoli. Sarà una giornata bellissima!",
    "speaking":{
     "prompt":"Racconta a voce il tuo piano per Pompei.",
     "en":"Tell us your plan for Pompeii out loud."
    },
    "blocks":[
     {"type":"words","id":"pompei/riscoperta@A2-words"}
    ]
   },
   "funFact":{
    "title":"Il nome sulla pietra",
    "titleEn":"The name on the stone",
    "fact":"Per quindici anni gli scavatori del re non sapevano dove erano. Pensavano di essere a Stabia, un'altra città! Solo nel 1763 una scritta con le parole «res publica Pompeianorum» ha detto il nome: era Pompei.",
    "factEn":"For fifteen years the king's diggers didn't know where they were. They thought they were in Stabiae, another town! Only in 1763 did an inscription with the words «res publica Pompeianorum» give the name: it was Pompeii.",
    "imageId":"via-abbondanza",
    "sourceIds":["brit-excavations"],
    "kind":"fact",
    "tags":["pompeii","writing"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"Cinquecento – oggi"
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pompei/riscoperta@A1",
   "lessonKey":"pompei/riscoperta",
   "level":"A1",
   "minutes":15,
   "title":"La riscoperta",
   "titleEn":"The Rediscovery",
   "labels":{
    "hook":"Sotto i campi della Campania",
    "practice1":"I verbi in -are",
    "practice2":"Ripasso: la riscoperta di Pompei"
   },
   "hook":{
    "question":"Per quanti anni Pompei resta sotto la terra?",
    "en":"For how many years does Pompeii stay underground?",
    "imageId":"excavation-old",
    "prediction":{
     "options":[{"it":"Circa cento anni","en":"About a hundred years"},{"it":"Circa cinquecento anni","en":"About five hundred years"},{"it":"Più di mille e cinquecento anni","en":"More than one thousand five hundred years"}],
     "answer":"More than 1,500 years: from AD 79 until the excavations began in 1748."
    },
    "warmup":[
     {"it":"scavare","en":"to dig"},
     {"it":"gli scavi","en":"the excavations"},
     {"it":"sepolto","en":"buried"},
     {"it":"troverò","en":"I will find"},
     {"it":"domani","en":"tomorrow"}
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
     "text":"-o, -i, -a, -iamo, -ate, -ano. And cercare → cerchi."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: build your own day at the excavations."
    },
    "end":{
     "expression":"wink",
     "text":"A third of Pompeii is still underground…"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la città dimenticata",
     "title":"Sotto i piedi di tutti",
     "titleEn":"Under everyone's feet",
     "blocks":[{"type":"image","imageId":"vesuvius","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Dopo l'eruzione, Pompei resta sotto terra per più di 1.500 anni.","en":"After the eruption, Pompeii stays under the ground for more than 1,500 years."},{"id":"a0","it":"Pompei è sotto la terra.","en":"Pompeii is under the ground."},{"id":"a1","it":"Sopra, le persone {lavorano} nei campi.","en":"Above, people work in the fields."},{"id":"a2","it":"Nessuno {pensa} a Pompei.","en":"Nobody thinks about Pompeii."}]},{"type":"p","sentences":[{"id":"e2","it":"Alla fine del Cinquecento l'architetto Domenico Fontana scava un canale proprio sopra la città.","en":"At the end of the 1500s the architect Domenico Fontana digs a canal right over the town."},{"id":"a3","it":"Fontana {trova} muri e scritte.","en":"Fontana finds walls and inscriptions."},{"id":"a4","it":"Ma non {capisce}.","en":"But he doesn't realise."}]},{"type":"reveal","id":"p6-reveal-fontana","q":"Fontana capisce: è Pompei?","en":"Does Fontana realise: it's Pompeii?","options":[{"it":"Sì, subito!","en":"Yes, at once!"},{"it":"No, non capisce.","en":"No, he doesn't realise.","correct":true}],"reveal":{"it":"No! Continua il suo canale.","en":"No! He carries on with his canal: he doesn't recognise the buried town.","sourceId":"brit-excavations"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · un nome su una pietra",
     "title":"È Pompei!",
     "titleEn":"It's Pompeii!",
     "blocks":[{"type":"p","sentences":[{"id":"e3","it":"Nel 1748 i re di Napoli cominciano a scavare a Pompei. Ma solo nel 1763 una scritta dà il nome della città.","en":"In 1748 the kings of Naples start to dig at Pompeii. But only in 1763 does an inscription give the name of the town."},{"id":"b1","it":"Gli archeologi {scavano} e {cercano}.","en":"The archaeologists dig and search."},{"id":"b2","it":"Una scritta dice: è Pompei!","en":"An inscription says: it's Pompeii!"}]},{"type":"decide","id":"p6-decide","title":{"it":"Tu dirigi gli scavi","en":"You're in charge of the dig"},"rightLead":"Come Fiorelli!","prompt":"È il 1860. Come lavori?","en":"It's 1860 and you're the new director. How do you work?","rounds":[{"q":"Cerchi tesori o studi le case?","en":"Do you look for treasure or study the houses?","options":[{"it":"Cerco tesori.","en":"I look for treasure."},{"it":"Studio le case, una per una.","en":"I study the houses, one by one, and write everything down.","real":true}],"real":{"it":"Fiorelli studia le case con un metodo.","en":"Giuseppe Fiorelli, director from 1860, brought a method: order, records, numbered districts.","sourceId":"brit-excavations"}},{"q":"Nella cenere ci sono dei vuoti. Che cosa fai?","en":"In the ash there are hollows. What do you do?","options":[{"it":"Metto il gesso.","en":"I fill them with plaster.","real":true},{"it":"Non guardo.","en":"I don't look."}],"real":{"it":"Ecco i calchi di gesso!","en":"That's how the plaster casts were born.","sourceId":"smith-dna"}}]},{"type":"imagerow","imageIds":["fiorelli","excavation-old"]},{"type":"useful","id":"p6-useful-orari","lead":{"it":"Una domanda utile:","en":"A useful question:"},"it":"A che ora apre? E a che ora chiude?","en":"What time does it open? And what time does it close?","when":"For museums, shops, sites, pharmacies. Answer: «Apre alle nove e chiude alle sette.»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il futuro di Pompei",
     "title":"Che cosa troveremo?",
     "titleEn":"What will we find?",
     "blocks":[{"type":"image","imageId":"crossroads","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e4","it":"Oggi gli archeologi hanno scavato circa due terzi della città.","en":"Today archaeologists have excavated about two-thirds of the town."},{"id":"c1","it":"Un terzo della città è ancora sotto terra.","en":"A third of the town is still underground."},{"id":"c4","it":"Che cosa c'è sotto?","en":"What's underneath?"},{"id":"e5","it":"Dal 2018, nella Regio V, sono venuti alla luce case, pitture, scritte e un banco di cibo da strada.","en":"Since 2018, in Regio V, houses, paintings, inscriptions and a street-food counter have come to light."},{"id":"c2","it":"Gli archeologi {trovano} spesso cose nuove.","en":"Archaeologists often find new things."}]},{"type":"bigger","id":"p6-bigger","prompt":"Che cosa è più grande?","en":"Which is bigger?","unit":{"it":"per cento","en":"per cent of the town"},"pairs":[{"a":{"it":"La parte scavata","en":"The excavated part","n":66},"b":{"it":"La parte sotto terra","en":"The part still buried","n":33}}],"sourceId":"smith-graffiti"},{"type":"p","sentences":[{"id":"c3","it":"Pompei ci sorprende sempre!","en":"Pompeii always surprises us!"}]},{"type":"truefalse","id":"p6-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Fontana capisce: è Pompei.","en":"Fontana realises it's Pompeii.","answer":false,"why":{"it":"Falso!","en":"False: he digs a canal without realising."},"sourceId":"brit-excavations"},{"it":"Una scritta dice il nome della città.","en":"An inscription gives the town's name.","answer":true,"why":{"it":"Vero: nel 1763.","en":"True: in 1763."},"sourceId":"brit-excavations"},{"it":"Tutta la città è scavata.","en":"The whole town has been excavated.","answer":false,"why":{"it":"Falso: un terzo è sotto terra.","en":"False: a third is still underground."},"sourceId":"smith-graffiti"}]},{"type":"exercise","ex":{"id":"p6a-recall-oggi","kind":"vocab","mode":"recall","en":"today","answer":"oggi","tags":["vocab:oggi"],"hint":"Ieri, ___, domani.","explain":"Oggi."}}]
    }
   ],
   "annotations":{
    "pompei":{
     "lemma":"Pompei",
     "en":"Pompeii",
     "pos":"proper noun"
    },
    "città":{
     "lemma":"città",
     "en":"town",
     "pos":"noun",
     "infl":"feminine"
    },
    "romani":{
     "lemma":"romano",
     "en":"Romans, Roman",
     "pos":"noun / adjective",
     "infl":"masculine plural"
    },
    "romana":{
     "lemma":"romano",
     "en":"Roman",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i muri (but «le mura» = city walls)"
    },
    "muri":{
     "lemma":"muro",
     "en":"walls",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scritte":{
     "lemma":"scritta",
     "en":"writings, inscriptions",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "scritta":{
     "lemma":"scritta",
     "en":"piece of writing",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «scrivere», to write"
    },
    "graffiti":{
     "lemma":"graffito",
     "en":"graffiti",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"an Italian word: «graffiare» = to scratch"
    },
    "graffito":{
     "lemma":"graffito",
     "en":"graffito, scratched writing",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gente":{
     "lemma":"gente",
     "en":"people",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la gente» is singular: la gente scrive"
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
    "d.C.":{
     "lemma":"dopo Cristo",
     "en":"AD",
     "pos":"abbreviation",
     "role":"«dopo Cristo» = after Christ; a.C. = BC"
    },
    "vesuvio":{
     "lemma":"Vesuvio",
     "en":"Vesuvius",
     "pos":"proper noun",
     "role":"the volcano above Naples"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"lots of, many",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "fan":{
     "lemma":"fan",
     "en":"fan(s)",
     "pos":"noun",
     "infl":"same in the plural, English word"
    },
    "sopra":{
     "lemma":"sopra",
     "en":"above, on top",
     "pos":"adverb / preposition"
    },
    "dieci":{
     "lemma":"dieci",
     "en":"ten",
     "pos":"number"
    },
    "rimasta":{
     "lemma":"rimanere",
     "en":"stayed",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è rimasta» = it stayed"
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
     "infl":"feminine singular",
     "role":"«sotto terra» = underground"
    },
    "mille":{
     "lemma":"mille",
     "en":"thousand",
     "pos":"number"
    },
    "cinquecento":{
     "lemma":"cinquecento",
     "en":"five hundred",
     "pos":"number"
    },
    "coltivava":{
     "lemma":"coltivare",
     "en":"farmed, grew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "campi":{
     "lemma":"campo",
     "en":"fields",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "sapeva":{
     "lemma":"sapere",
     "en":"knew",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    },
    "niente":{
     "lemma":"niente",
     "en":"nothing",
     "pos":"pronoun"
    },
    "alla":{
     "lemma":"a + la",
     "en":"at the",
     "pos":"preposition + article",
     "infl":"feminine singular"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cinquecento@a3":{
     "lemma":"Cinquecento",
     "en":"the 1500s",
     "pos":"noun",
     "role":"with a capital: the sixteenth century"
    },
    "architetto":{
     "lemma":"architetto",
     "en":"architect",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "domenico":{
     "lemma":"Domenico",
     "en":"Domenico",
     "pos":"proper noun"
    },
    "fontana":{
     "lemma":"Fontana",
     "en":"Fontana",
     "pos":"proper noun",
     "role":"Domenico Fontana, architect (also: «fontana» = fountain)"
    },
    "scavato":{
     "lemma":"scavare",
     "en":"dug",
     "pos":"verb",
     "infl":"past participle"
    },
    "canale":{
     "lemma":"canale",
     "en":"canal",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "proprio":{
     "lemma":"proprio",
     "en":"right, exactly",
     "pos":"adverb"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle"
    },
    "fatto":{
     "lemma":"fare",
     "en":"done",
     "pos":"verb",
     "infl":"past participle"
    },
    "capito":{
     "lemma":"capire",
     "en":"understood",
     "pos":"verb",
     "infl":"past participle"
    },
    "subito":{
     "lemma":"subito",
     "en":"at once",
     "pos":"adverb"
    },
    "continuato":{
     "lemma":"continuare",
     "en":"carried on",
     "pos":"verb",
     "infl":"past participle"
    },
    "chiamato":{
     "lemma":"chiamare",
     "en":"called",
     "pos":"verb",
     "infl":"past participle"
    },
    "papa":{
     "lemma":"papa",
     "en":"pope",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "riconosciuto":{
     "lemma":"riconoscere",
     "en":"recognised",
     "pos":"verb",
     "infl":"past participle"
    },
    "sepolta":{
     "lemma":"sepolto",
     "en":"buried",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "borbone":{
     "lemma":"Borbone",
     "en":"Bourbons",
     "pos":"proper noun",
     "role":"the royal family of Naples"
    },
    "re":{
     "lemma":"re",
     "en":"king(s)",
     "pos":"noun",
     "infl":"masculine, same in the plural"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun",
     "pos":"verb",
     "infl":"past participle"
    },
    "scavare":{
     "lemma":"scavare",
     "en":"dig",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ercolano":{
     "lemma":"Ercolano",
     "en":"Herculaneum",
     "pos":"proper noun",
     "role":"a Roman town near Pompeii, also buried in 79"
    },
    "detto":{
     "lemma":"dire",
     "en":"said",
     "pos":"verb",
     "infl":"past participle"
    },
    "res":{
     "lemma":"res",
     "en":"(Latin) thing, affairs",
     "pos":"noun",
     "infl":"Latin",
     "role":"«res publica» = the state, the community"
    },
    "publica":{
     "lemma":"publica",
     "en":"(Latin) public",
     "pos":"adjective",
     "infl":"Latin"
    },
    "pompeianorum":{
     "lemma":"pompeianorum",
     "en":"(Latin) of the Pompeians",
     "pos":"noun",
     "infl":"Latin genitive plural"
    },
    "pompeiani":{
     "lemma":"pompeiano",
     "en":"Pompeians",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "due":{
     "lemma":"due",
     "en":"two",
     "pos":"number"
    },
    "terzi":{
     "lemma":"terzo",
     "en":"thirds",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«due terzi» = two-thirds"
    },
    "terzo":{
     "lemma":"terzo",
     "en":"third",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "dal":{
     "lemma":"da + il",
     "en":"since",
     "pos":"preposition + article",
     "role":"«dal 2018» = since 2018"
    },
    "regio":{
     "lemma":"regio",
     "en":"(Latin) district",
     "pos":"noun",
     "infl":"Latin",
     "role":"the districts of Pompeii are numbered: Regio I … Regio IX"
    },
    "v":{
     "lemma":"v",
     "en":"five (V)",
     "pos":"number",
     "infl":"Roman numeral"
    },
    "venute":{
     "lemma":"venire",
     "en":"come",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«venire fuori» = to come to light"
    },
    "fuori":{
     "lemma":"fuori",
     "en":"out",
     "pos":"adverb"
    },
    "pitture":{
     "lemma":"pittura",
     "en":"paintings",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "banco":{
     "lemma":"banco",
     "en":"counter",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«cibo di strada» = street food"
    },
    "troveranno":{
     "lemma":"trovare",
     "en":"will find",
     "pos":"verb",
     "infl":"futuro, 3rd person plural"
    },
    "domani":{
     "lemma":"domani",
     "en":"tomorrow",
     "pos":"adverb"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "altro":{
     "lemma":"altro",
     "en":"another",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "amore":{
     "lemma":"amore",
     "en":"love",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sicura":{
     "lemma":"sicuro",
     "en":"certain, sure",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "ci":{
     "lemma":"ci",
     "en":"us",
     "pos":"pronoun",
     "infl":"direct object"
    },
    "sorprenderà":{
     "lemma":"sorprendere",
     "en":"will surprise",
     "pos":"verb",
     "infl":"futuro, 3rd person singular"
    },
    "lavorano":{
     "lemma":"lavorare",
     "en":"work",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "nei":{
     "lemma":"in + i",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"masculine plural"
    },
    "nessuno":{
     "lemma":"nessuno",
     "en":"nobody",
     "pos":"pronoun"
    },
    "pensa":{
     "lemma":"pensare",
     "en":"thinks",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«pensare a» = to think about"
    },
    "trova":{
     "lemma":"trovare",
     "en":"finds",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "capisce":{
     "lemma":"capire",
     "en":"understands, realises",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"-isc- verb"
    },
    "continua":{
     "lemma":"continuare",
     "en":"carries on with",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"his",
     "pos":"possessive",
     "infl":"masculine singular"
    },
    "scavano":{
     "lemma":"scavare",
     "en":"dig",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "cercano":{
     "lemma":"cercare",
     "en":"search, look for",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "dice":{
     "lemma":"dire",
     "en":"says",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "dirigi":{
     "lemma":"dirigere",
     "en":"you direct",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "lavori":{
     "lemma":"lavorare",
     "en":"you work",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "cerchi":{
     "lemma":"cercare",
     "en":"you look for",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"cercare → cerchi (h keeps the hard sound)"
    },
    "tesori":{
     "lemma":"tesoro",
     "en":"treasures",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "studi":{
     "lemma":"studiare",
     "en":"you study",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "cerco":{
     "lemma":"cercare",
     "en":"I look for",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "studio":{
     "lemma":"studiare",
     "en":"I study",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "per":{
     "lemma":"per",
     "en":"by",
     "pos":"preposition",
     "role":"«una per una» = one by one"
    },
    "fai":{
     "lemma":"fare",
     "en":"you do",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "metto":{
     "lemma":"mettere",
     "en":"I put",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "guardo":{
     "lemma":"guardare",
     "en":"I look",
     "pos":"verb",
     "infl":"presente, 1st person singular"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"find",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "spesso":{
     "lemma":"spesso",
     "en":"often",
     "pos":"adverb"
    },
    "cose":{
     "lemma":"cosa",
     "en":"things",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nuove":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "c'è":{
     "lemma":"esserci",
     "en":"there is",
     "pos":"verb",
     "infl":"presente"
    },
    "sorprende":{
     "lemma":"sorprendere",
     "en":"surprises",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb"
    },
    "scavata":{
     "lemma":"scavare",
     "en":"excavated",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    }
   },
   "phrases":[
    {
     "it":"sotto terra",
     "en":"underground"
    },
    {
     "it":"alla fine del Cinquecento",
     "en":"at the end of the 1500s"
    },
    {
     "it":"proprio sopra",
     "en":"right above"
    },
    {
     "it":"dieci anni dopo",
     "en":"ten years later"
    },
    {
     "it":"venire fuori",
     "en":"to come to light"
    },
    {
     "it":"cibo di strada",
     "en":"street food"
    },
    {
     "it":"una cosa è sicura",
     "en":"one thing is certain"
    },
    {
     "it":"a che ora apre?",
     "en":"what time does it open?"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g03",
    "title":"Lavorano, scavano, cercano: i verbi in -are",
    "titleEn":"They work, dig, search: -are verbs",
    "slides":[
     {"tab":"-o, -i, -a","title":"Present of -are verbs","sub":"Drop -are and add -o, -i, -a, -iamo, -ate, -ano.","columns":[{"head":"scavare","rows":[{"left":"io","it":"scav{o}"},{"left":"tu","it":"scav{i}"},{"left":"lui/lei","it":"scav{a}"},{"left":"noi","it":"scav{iamo}"},{"left":"voi","it":"scav{ate}"},{"left":"loro","it":"scav{ano}"}]}],"examples":[{"it":"Le persone {lavorano} nei campi.","en":"People work in the fields."},{"it":"Fontana {trova} muri e scritte.","en":"Fontana finds walls and inscriptions."}]},
     {"tab":"cercare, mangiare","title":"Two spelling tricks","sub":"Verbs in -care and -gare add h before -i: cerchi, paghi. Verbs in -iare keep one i: mangi, studi.","examples":[{"it":"{Cerchi} tesori?","en":"Are you looking for treasure?"},{"it":"{Studi} le case?","en":"Do you study the houses?"},{"it":"{Paghi} tu o pago io?","en":"Are you paying or am I?"}],"fox":"«Pago io!» = it's on me! A very useful phrase at the bar."}
    ],
    "more":["Most new verbs in Italian are -are verbs: postare, chattare, scannerizzare."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g45","title":"Sempre, spesso, mai","titleEn":"Always, often, never","slides":[{"tab":"Quanto spesso?","title":"How often?","sub":"sempre (always), spesso (often), a volte (sometimes), mai (never: non… mai). They usually go after the verb.","examples":[{"it":"Gli archeologi trovano {spesso} cose nuove.","en":"Archaeologists often find new things."},{"it":"Pompei ci sorprende {sempre}!","en":"Pompeii always surprises us!"}]}],"more":["Non vado mai in palestra = I never go to the gym."]},
     "exercises":[{"id":"p6a-pk45-spesso","kind":"vocab","mode":"gap","sentence":"Trovano ___ cose nuove. (often)","en":"They often find new things.","answer":"spesso","tags":["grammar:g45"],"hint":"Often.","explain":"Spesso."},{"id":"p6a-pk45-sempre","kind":"vocab","mode":"recall","en":"always","answer":"sempre","tags":["grammar:g45"],"hint":"Pompei ci sorprende ___.","explain":"Sempre."},{"id":"p6a-pk45-mai","kind":"build","en":"I never drink coffee.","tiles":["Non","bevo","mai","il","caffè"],"extra":["sempre","spesso"],"tags":["grammar:g45"],"hint":"Non … mai.","explain":"Non bevo mai il caffè."}]
    },
    {
     "grammar":{"stepId":"g44","title":"Posso entrare? Potere, volere, dovere","titleEn":"Can I go in? Potere, volere, dovere","slides":[{"tab":"Agli scavi","title":"At the site","sub":"Posso (can I), voglio (I want), devo (I must) + infinitive.","examples":[{"it":"{Posso} entrare con lo zaino?","en":"Can I go in with my backpack?"},{"it":"{Voglio} vedere l'anfiteatro.","en":"I want to see the amphitheatre."},{"it":"{Devo} comprare il biglietto?","en":"Do I have to buy a ticket?"}]}],"more":["Vorrei (I'd like) is more polite than voglio."]},
     "exercises":[{"id":"p6a-pk44-posso","kind":"vocab","mode":"gap","sentence":"___ entrare con lo zaino? (can I)","en":"Can I go in with my backpack?","answer":"Posso","alt":["posso"],"tags":["grammar:g44"],"hint":"Potere, io.","explain":"Posso."},{"id":"p6a-pk44-devo","kind":"vocab","mode":"gap","sentence":"___ comprare il biglietto? (must I)","en":"Do I have to buy a ticket?","answer":"Devo","alt":["devo"],"tags":["grammar:g44"],"hint":"Dovere, io.","explain":"Devo."},{"id":"p6a-pk44-voglio","kind":"sounds","a":"Voglio vedere il foro.","b":"Voglio vedo il foro.","correct":0,"en":"I want to see the forum.","tags":["grammar:g44"],"hint":"Modal + infinitive.","why":"Voglio + vedere.","explain":"Voglio vedere."}]
    }
   ],
   "practice1":[
    {
     "id":"p6a-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p6a-gap-scavano",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Gli archeologi ___. (scavare)",
     "en":"The archaeologists dig.",
     "answer":"scavano",
     "tags":["grammar:g03"],
     "hint":"Loro: -ano.",
     "explain":"Scavano."
    },
    {
     "id":"p6a-gap-trova",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Fontana ___ muri e scritte. (trovare)",
     "en":"Fontana finds walls and inscriptions.",
     "answer":"trova",
     "tags":["grammar:g03"],
     "hint":"Lui: -a.",
     "explain":"Trova."
    },
    {
     "id":"p6a-sounds-cerchi",
     "kind":"sounds",
     "a":"Cerci tesori?",
     "b":"Cerchi tesori?",
     "correct":1,
     "en":"Are you looking for treasure?",
     "tags":["grammar:g03"],
     "hint":"Keep the hard c sound.",
     "why":"-care → -chi.",
     "explain":"Cerchi."
    },
    {
     "id":"p6a-build-pago",
     "kind":"build",
     "en":"It's on me! (I'm paying)",
     "tiles":["Pago","io!"],
     "extra":["Paghi","Paga"],
     "tags":["grammar:g03","phrase:bar"],
     "hint":"Io: -o.",
     "explain":"Pago io!"
    },
    {
     "id":"p6a-gap-apre",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"A che ora ___? (open)",
     "en":"What time does it open?",
     "answer":"apre",
     "tags":["vocab:aprire","phrase:times"],
     "hint":"Aprire, lui/lei.",
     "explain":"A che ora apre?"
    }
   ],
   "practice2":[
    {
     "id":"p6a-listen-lavorano",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"a1",
     "gapped":"Sopra, le persone ___ nei campi.",
     "answer":"lavorano",
     "tags":["grammar:g03","story:part1"],
     "hint":"Work.",
     "explain":"Lavorano."
    },
    {
     "id":"p6a-recall-sempre",
     "kind":"vocab",
     "mode":"recall",
     "en":"always",
     "answer":"sempre",
     "tags":["vocab:sempre"],
     "hint":"Pompei ci sorprende ___.",
     "explain":"Sempre."
    },
    {
     "id":"p6a-recall-nuovo",
     "kind":"vocab",
     "mode":"recall",
     "en":"new",
     "answer":"nuovo",
     "alt":["nuove","nuova","nuovi"],
     "tags":["vocab:nuovo"],
     "hint":"Cose ___.",
     "explain":"Nuovo, nuova, nuovi, nuove."
    }
   ],
   "makeItYours":{
    "prompt":"Una giornata agli scavi",
    "en":"A day at the excavations",
    "hints":["Pick the words for each line: your day appears in Italian and English.","Start like this:"],
    "vocab":[
     {"group":"Quando","it":"l'anno prossimo","en":"next year"},
     {"group":"Quando","it":"in primavera","en":"in spring"},
     {"group":"Quando","it":"la mattina presto","en":"early in the morning"},
     {"group":"Verbi","it":"andrò","en":"I'll go"},
     {"group":"Verbi","it":"vedrò","en":"I'll see"},
     {"group":"Verbi","it":"visiterò","en":"I'll visit"},
     {"group":"Verbi","it":"mangerò","en":"I'll eat"},
     {"group":"Verbi","it":"comprerò","en":"I'll buy"},
     {"group":"Posti","it":"l'anfiteatro","en":"the amphitheatre"},
     {"group":"Posti","it":"il foro","en":"the forum"},
     {"group":"Posti","it":"le terme","en":"the baths"}
    ],
    "starter":"Oggi visito…",
    "minWords":10,
    "lessonWords":["visito","compro","guardo","mangio","spesso","sempre"],
    "example":"Oggi visito Pompei. Compro un biglietto. Guardo le scritte. Mangio una pizza. Pompei è incredibile!",
    "speaking":{
     "prompt":"Racconta a voce la tua giornata agli scavi.",
     "en":"Tell us about your day at the excavations, out loud."
    },
    "frames":[
     {"it":"Oggi ___ ___.","en":"Today I … ….","options":[["!visito|visit","visita|visit","visitare|visit"],["Pompei|Pompeii","Ercolano|Herculaneum","il museo di Napoli|the Naples museum"]],"ask":["visitare, io"],"why":["io: -o, visito."]},
     {"it":"Compro ___.","en":"I buy ….","options":[["un biglietto|a ticket","una guida|a guidebook","una cartolina|a postcard"]]},
     {"it":"Noi ___ ___.","en":"We … ….","options":[["!guardiamo|look at","guardano|look at","guardate|look at"],["le case|the houses","le scritte|the inscriptions","l'anfiteatro|the amphitheatre"]],"ask":["guardare, noi"],"why":["noi: -iamo, guardiamo."]},
     {"it":"I turisti ___ tante foto.","en":"The tourists … lots of photos.","options":[["!scattano|take","scatta|take","scattiamo|take"]],"ask":["scattare, loro"],"why":["loro: -ano, scattano."]},
     {"it":"Mangio ___.","en":"I eat ….","options":[["una pizza|a pizza","un panino|a sandwich","un gelato|an ice cream"]]},
     {"it":"Pompei è ___!","en":"Pompeii is …!","options":[["bellissima|beautiful","enorme|huge","incredibile|incredible"]]}
    ],
    "blocks":[
     {"type":"words","id":"pompei/riscoperta@A1-words"}
    ]
   },
   "funFact":{
    "title":"Il nome sulla pietra",
    "titleEn":"The name on the stone",
    "fact":"Per quindici anni gli archeologi pensano di essere a Stabia, un'altra città. Poi, nel 1763, una scritta dice: è Pompei!",
    "factEn":"For fifteen years the king's diggers didn't know where they were. They thought they were in Stabiae, another town! Only in 1763 did an inscription with the words «res publica Pompeianorum» give the name: it was Pompeii.",
    "imageId":"via-abbondanza",
    "sourceIds":["brit-excavations"],
    "kind":"fact",
    "tags":["pompeii","writing"]
   },
   "atlas":{
    "topic":"Storia",
    "place":"Pompei, Campania",
    "era":"Cinquecento – oggi"
   },
   "images":[
    {
     "id":"red-letters",
     "src":"images/b7d1e87bebd4.avif",
     "title":"Painted red letters, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Close-up of red Latin letters painted on an old plaster wall",
     "caption":"Red letters on a wall.",
     "ratio":1.5
    },
    {
     "id":"graffiti-wall",
     "src":"images/a9393a364074.avif",
     "title":"Electoral Notices, Pompeii",
     "creator":"Katharine Sykes (uploaded to World History Encyclopedia by Mark Cartwright)",
     "sourceUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "license":"CC BY-SA",
     "licenseUrl":"https://www.worldhistory.org/image/962/electoral-notices-pompeii/",
     "modified":true,
     "alt":"Big red Latin letters painted across an old plastered wall",
     "caption":"Election notices.",
     "ratio":3.4347826086956523
    },
    {
     "id":"electoral",
     "src":"images/101ef148b38b.avif",
     "title":"Election notice in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big red painted letters across a long wall",
     "caption":"An election notice.",
     "ratio":3.00531914893617
    },
    {
     "id":"notice-door",
     "src":"images/18cb88db45dd.avif",
     "title":"Painted notices by a doorway in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Faded red Latin letters painted on the plaster beside a doorway",
     "caption":"Election notices by a door.",
     "ratio":0.4860759493670886
    },
    {
     "id":"basilica",
     "src":"images/58645b8fe39a.avif",
     "title":"The Basilica of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Rows of brick columns in a large ruined hall, with modern bronze statues",
     "caption":"The Basilica of Pompeii.",
     "ratio":1.374496644295302
    },
    {
     "id":"crossroads",
     "src":"images/3472da345098.jpg",
     "title":"A crossroads in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman street corner with big stepping stones across the road and brick houses",
     "caption":"Stepping stones at a crossroads.",
     "ratio":1.5
    },
    {
     "id":"via-abbondanza",
     "src":"images/c03378667f17.avif",
     "title":"A street in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A long straight Roman street with stepping stones and ruined houses on both sides",
     "caption":"A street in Pompeii.",
     "ratio":1.5
    },
    {
     "id":"amphitheatre",
     "src":"images/78061279c3a5.avif",
     "title":"The amphitheatre of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The outside of an oval stone amphitheatre with arches and stairs",
     "caption":"The amphitheatre.",
     "ratio":1.5023474178403755
    },
    {
     "id":"riot",
     "src":"images/bf24049cec07.avif",
     "title":"Fresco of the riot of AD 59",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A Roman wall painting of an amphitheatre with small figures fighting inside and around it",
     "caption":"The riot of AD 59.",
     "ratio":1.0946408209806158
    },
    {
     "id":"helmet",
     "src":"images/7413684858fb.avif",
     "title":"Gladiator helmet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A decorated bronze helmet with a wide brim and a face grille",
     "caption":"A gladiator's helmet.",
     "ratio":0.7267221801665406
    },
    {
     "id":"barracks",
     "src":"images/6982586ecb99.jpg",
     "title":"The courtyard behind the theatres",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A large square courtyard surrounded by columns, with hills behind",
     "caption":"The gladiators' courtyard.",
     "ratio":1.7777777777777777
    },
    {
     "id":"vesuvius",
     "src":"images/bb00af548d4a.avif",
     "title":"The forum of Pompeii and Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The ruins of the forum of Pompeii with Mount Vesuvius behind",
     "caption":"The forum and Vesuvius.",
     "ratio":1.5141955835962144
    },
    {
     "id":"bakery",
     "src":"images/ca234f8e363b.jpg",
     "title":"A bakery in Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"Big stone mills standing among brick ruins",
     "caption":"A bakery with its mills.",
     "ratio":2.064516129032258
    },
    {
     "id":"pumice",
     "src":"images/e367e0da67a4.avif",
     "title":"Pumice",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A light grey stone full of tiny holes",
     "caption":"Pumice.",
     "ratio":1.3540197461212975
    },
    {
     "id":"bryullov",
     "src":"images/3d0d7a936424.avif",
     "title":"The Last Day of Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A huge dramatic painting of people fleeing as buildings fall",
     "caption":"«The Last Day of Pompeii», Bryullov.",
     "ratio":1.331484049930652
    },
    {
     "id":"pliny",
     "src":"images/90b1b2eb8130.avif",
     "title":"Relief of Pliny the Younger, Como",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A stone relief of a Roman writer seated at a desk, with a Latin inscription",
     "caption":"Pliny the Younger, Como.",
     "ratio":1.3333333333333333
    },
    {
     "id":"crater",
     "src":"images/272b42ce61d4.avif",
     "title":"The crater of Vesuvius",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"The huge round crater of Vesuvius seen from above",
     "caption":"The crater of Vesuvius.",
     "ratio":1.443609022556391
    },
    {
     "id":"casts",
     "src":"images/efb1130aa6f9.jpg",
     "title":"Plaster casts of victims, Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"White plaster figures of people lying on the ground",
     "caption":"Plaster casts of victims.",
     "ratio":0.6808510638297872
    },
    {
     "id":"fiorelli",
     "src":"images/bddc71c8a8ea.avif",
     "title":"Giuseppe Fiorelli",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old portrait of a man with a beard",
     "caption":"Giuseppe Fiorelli.",
     "ratio":0.732824427480916
    },
    {
     "id":"bracelet",
     "src":"images/b717fbaf5b69.avif",
     "title":"Gold snake bracelet from Pompeii",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A gold bracelet shaped like a coiled snake, with letters inside",
     "caption":"A snake bracelet in gold.",
     "ratio":1.5
    },
    {
     "id":"excavation-old",
     "src":"images/5b87f77d8fda.avif",
     "title":"Excavations in Pompeii, old photograph",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"An old photograph of a Roman garden with a marble basin, and workers on a mound of earth behind",
     "caption":"Excavations, 1800s.",
     "ratio":1.2598425196850394
    }
   ],
   "sources":[
    {
     "id":"whe-graffiti",
     "label":"World History Encyclopedia, «Pompeii Graffiti, Signs & Electoral Notices»",
     "url":"https://www.worldhistory.org/article/467/pompeii-graffiti-signs--electoral-notices/",
     "note":"Graffiti of love («Successus the weaver loves the innkeeper's slave girl, Iris, who doesn't care about him»), electoral notices painted on walls («the late drinkers ask you to elect Marcus Cerrinius Vatia aedile», «all the worshippers of Isis call for Cn. Helvius Sabinus»), the gladiator Celadus «the girls' idol», and a complaint that an innkeeper sells water and drinks unmixed wine himself."
    },
    {
     "id":"smith-graffiti",
     "label":"Smithsonian Magazine, «Reading the Writing on Pompeii's Walls»",
     "url":"https://www.smithsonianmag.com/history/reading-the-writing-on-pompeiis-walls-1969367/",
     "note":"More than 90% of the graffiti recorded since the 1700s has disappeared; Rebecca Benefiel found 85 graffiti in the House of Maius Castricius; drawings of a boat, a peacock and a deer; «I'm amazed, O wall, that you have not fallen in ruins, since you hold up the boring writings of so many»; about two-thirds of the city has been excavated."
    },
    {
     "id":"hoi-inscriptions",
     "label":"History of Information, «The Graffiti of Pompeii»",
     "url":"https://www.historyofinformation.com/detail.php?id=2114",
     "note":"More than 11,000 inscriptions from Pompeii have been recorded."
    },
    {
     "id":"tan-children",
     "label":"The Art Newspaper, «Newly discovered drawings in Pompeii indicate children saw bloody gladiators in action» (2024)",
     "url":"https://www.theartnewspaper.com/2024/05/29/newly-discovered-drawings-in-pompeii-indicate-children-saw-bloody-gladiators-in-action",
     "note":"Charcoal drawings of gladiators, made by children about 5–7 years old, found in a house in the Insula of the Chaste Lovers; the director Gabriel Zuchtriegel says children saw the fights."
    },
    {
     "id":"pp-amphitheatre",
     "label":"Archaeological Park of Pompeii, «Amphitheatre»",
     "url":"https://pompeiisites.org/en/archaeological-site/amphitheater/",
     "note":"Built in 70 BC by the magistrates Quinctius Valgus and Marcus Porcius; held about 20,000 spectators; the oldest known amphitheatre; after the brawl with the people of Nuceria in AD 59 the Senate closed it for ten years, a ban lifted after the earthquake of AD 62."
    },
    {
     "id":"romana-quad",
     "label":"Encyclopaedia Romana (University of Chicago), «Quadriporticus»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/quad.html",
     "note":"The quadriporticus behind the theatres was used as gladiator barracks; armour found there (helmets, greaves, a shoulder guard); graffiti of the gladiators Celadus and Cresces on its columns."
    },
    {
     "id":"ls-gladiators",
     "label":"Live Science, «Did Roman gladiators really fight to the death?»",
     "url":"https://www.livescience.com/archaeology/romans/did-roman-gladiators-really-fight-to-the-death",
     "note":"In the 1st century AD about one fight in five ended in a death; a gladiator could surrender by raising a finger; a referee (summa rudis) watched the fight; many gladiators were slaves, some were volunteers."
    },
    {
     "id":"er-murmillo",
     "label":"Encyclopaedia Romana (University of Chicago), «Murmillo helmet»",
     "url":"https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/murmillohelmet.html",
     "note":"The murmillo's bronze helmet: a wide brim, a visor with eye gratings that is hinged and opens at the front, embossed decoration; polished to a golden sheen; almost eight pounds. One elaborate example is in the National Archaeological Museum in Naples."
    },
    {
     "id":"nm-diet",
     "label":"News-Medical, «Anthropological study sheds light on the eating habits of Roman gladiators» (2014)",
     "url":"https://www.news-medical.net/news/20141021/Anthropological-study-sheds-light-on-the-eating-habits-of-Roman-gladiators.aspx",
     "note":"Bones of gladiators from Ephesus show a mostly vegetarian diet of grains and beans; they were called «hordearii», barley eaters; they drank a drink made with plant ash."
    },
    {
     "id":"ng-eruption",
     "label":"National Geographic, «Mount Vesuvius eruption: Pompeii»",
     "url":"https://www.nationalgeographic.com/history/article/mount-vesuvius-eruption-pompeii",
     "note":"The date: 24 August, or perhaps October, AD 79 (a charcoal inscription found in 2018 points to October); Pliny the Younger, then a teenager, wrote two letters to the historian Tacitus about it years later; his uncle Pliny the Elder sailed towards the eruption and died; pumice fell for hours, and the next morning pyroclastic currents reached the town."
    },
    {
     "id":"pliny-letters",
     "label":"Pliny the Younger, Letters 6.16 and 6.20 (translated by Betty Radice), Cambridge School Classics Project",
     "url":"https://www.na4.cambridgescp.com/weblink/2182",
     "note":"Pliny the Younger was seventeen; his uncle Pliny the Elder, commander of the fleet at Misenum and a man of science, set out to look closer and then to help; the cloud was shaped «like an umbrella pine»; «Fortune stands by the brave», said Pliny the Elder; at Stabiae with Pomponianus; the nephew stayed behind reading Livy; darkness «as if the lamp had been put out in a closed room»; people «calling their parents, others their children»; the next morning, after earthquakes, Pliny and his mother left the town with a frightened crowd."
    },
    {
     "id":"smith-dna",
     "label":"Smithsonian Magazine, «DNA evidence is rewriting the stories of victims who perished in Pompeii» (2024)",
     "url":"https://www.smithsonianmag.com/smart-news/dna-evidence-is-rewriting-the-stories-of-victims-who-perished-in-pompeii-nearly-2000-years-ago-180985426/",
     "note":"Giuseppe Fiorelli began making casts in the 1860s by pouring plaster into the hollows left by the bodies; 104 casts; a study in Current Biology analysed 14 casts; in the House of the Golden Bracelet the adult wearing the bracelet and the child, long thought to be mother and child, were an unrelated man and child; many victims had roots in the eastern Mediterranean."
    },
    {
     "id":"tan-survivors",
     "label":"The Art Newspaper, «Survivors resettled in Pompeii after volcanic eruption, archaeologists reveal» (2025)",
     "url":"https://www.theartnewspaper.com/2025/08/08/survivors-resettled-in-pompeii-after-volcanic-eruption-archaeologists-reveal",
     "note":"Pompeii had perhaps 20,000 inhabitants; about 1,300 victims have been found; after the eruption some people came back and lived in the ruins, using the upper floors of the buried houses."
    },
    {
     "id":"brit-excavations",
     "label":"Encyclopaedia Britannica, «Pompeii: History of excavations»",
     "url":"https://www.britannica.com/place/Pompeii/History-of-excavations",
     "note":"Domenico Fontana dug a canal through the site in the late 16th century without recognising it; excavations began at Herculaneum in 1738 and at Pompeii in 1748; in 1763 an inscription naming the «res publica Pompeianorum» identified the town; the early Bourbon diggers mostly hunted for treasure and works of art, and at first thought the site was Stabiae; Giuseppe Fiorelli directed the excavations from 1860, introduced systematic methods and divided the town into numbered regions and blocks."
    },
    {
     "id":"pp-regio5",
     "label":"Archaeological Park of Pompeii, «Discoveries continue at the Regio V site»",
     "url":"https://pompeiisites.org/en/press-kit-en/discoveries-continue-at-the-regio-v-site/",
     "note":"New excavations in Regio V (from 2018) brought to light houses, frescoes, a street-food counter and inscriptions."
    }
   ],
   "next":{
    "href":"/courses/pompei",
    "label":"Back to the Pompeii course"
   },
   "patterns":true
  }
 }
});
