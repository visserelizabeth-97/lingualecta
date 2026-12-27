/* The lessons of the old course "Islands Where Evolution Went Wild". Loaded when one of them is opened. */
LLAPP.course("isole-evoluzione",{
 "galapagos":{
  "journey":{
   "id":"isole-evoluzione/galapagos@A2",
   "lessonKey":"isole-evoluzione/galapagos",
   "level":"A2",
   "minutes":20,
   "title":"Le Galápagos",
   "titleEn":"The Galápagos",
   "plainKickers":true,
   "labels":{
    "hook":"Le Galápagos",
    "practice1":"Pattern",
    "practice2":"Ripasso: le Galápagos"
   },
   "hook":{
    "imageId":"ie-tartaruga",
    "question":"Secondo te, quanto tempo è rimasto Darwin alle Galápagos?",
    "en":"How long do you think Darwin stayed in the Galápagos?",
    "prediction":{
     "options":[{"it":"Cinque settimane","en":"Five weeks"},{"it":"Cinque mesi","en":"Five months"},{"it":"Cinque anni","en":"Five years"}],
     "answer":"Only five weeks: from 15 September to 20 October 1835."
    },
    "intro":{
     "it":"Ciao! Oggi saliamo sul Beagle e andiamo dall'altra parte del mondo.",
     "en":"Hi! Today we board the Beagle and sail to the other side of the world."
    },
    "warmup":[
     {"it":"l'isola","en":"island"},
     {"it":"il vulcano","en":"volcano"},
     {"it":"la tartaruga","en":"tortoise"},
     {"it":"l'uccello","en":"bird"},
     {"it":"il becco","en":"beak"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Darwin left a pattern on these islands. Let's catch it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about a trip, and how you got there."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a lizard that shrinks when times are hard."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il viaggio",
     "title":"Isole nate dal fuoco",
     "titleEn":"Islands Born of Fire",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Il 15 settembre 1835 una nave inglese, il Beagle, è arrivata alle isole Galápagos, nell'oceano Pacifico.","en":"On 15 September 1835 an English ship, the Beagle, reached the Galápagos Islands, in the Pacific Ocean."},{"id":"a2","it":"A bordo c'era un giovane naturalista di ventisei anni: Charles Darwin.","en":"On board was a twenty-six-year-old naturalist: Charles Darwin."},{"id":"a3","it":"È rimasto sulle isole solo cinque settimane, ma quello che ha visto ha cambiato la scienza.","en":"He stayed on the islands for only five weeks, but what he saw changed science."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: five weeks. Some people take longer to choose a sofa."}},{"type":"p","sentences":[{"id":"a4","it":"Le Galápagos sono isole vulcaniche, a circa mille chilometri dalla costa dell'Ecuador.","en":"The Galápagos are volcanic islands, about a thousand kilometres from the coast of Ecuador."},{"id":"a5","it":"Sono nate dal fondo del mare e non sono mai state unite al continente.","en":"They rose from the sea floor and have never been joined to the mainland."},{"id":"a6","it":"Allora come sono arrivati gli animali che ci vivono?","en":"So how did the animals that live there arrive?"},{"id":"a7","it":"I primi sono arrivati da soli: volando, nuotando o galleggiando su tronchi e rami.","en":"The first ones came on their own: flying, swimming or floating on logs and branches."}]},{"type":"crossing","id":"ie1a2-cross","prompt":"Mille chilometri di mare: come ha attraversato l'oceano ogni animale?","en":"A thousand kilometres of sea. How does each animal get across?","from":{"it":"America del Sud","en":"South America"},"to":{"it":"Galápagos","en":"Galápagos"},"km":"1000 km","ways":[{"id":"vola","it":"vola","en":"flies","pic":"🪽"},{"id":"nuota","it":"nuota","en":"swims","pic":"🌊"},{"id":"galleggia","it":"galleggia","en":"floats","pic":"🪵"},{"id":"no","it":"non ce la fa","en":"doesn't make it","pic":"✋"}],"animals":[{"it":"il fringuello","en":"the finch","pic":"🐦","way":"vola","say":{"it":"Il fringuello arriva volando.","en":"The finch arrives by flying."}},{"it":"la tartaruga","en":"the tortoise","pic":"🐢","way":"galleggia","say":{"it":"La tartaruga galleggia e può stare settimane senza mangiare.","en":"The tortoise floats and can go weeks without eating."}},{"it":"la rana","en":"the frog","pic":"🐸","way":"no","say":{"it":"La rana non ce la fa: l'acqua salata è un problema per la sua pelle.","en":"The frog doesn't make it: salt water is a problem for its skin."}},{"it":"il leone marino","en":"the sea lion","pic":"🦭","way":"nuota","say":{"it":"Il leone marino arriva nuotando.","en":"The sea lion arrives by swimming."}},{"it":"l'iguana","en":"the iguana","pic":"🦎","way":"galleggia","say":{"it":"L'iguana arriva sopra un tronco, come su una zattera.","en":"The iguana arrives on a log, as if on a raft."}}],"wrong":{"it":"Mmm, non proprio. Prova un altro modo.","en":"Hmm, not quite. Try another way."},"done":{"it":"Uccelli, rettili, leoni marini: sì. Rane: no.","en":"Birds, reptiles, sea lions: yes. Frogs: no."}},{"type":"p","sentences":[{"id":"a8","it":"Il viaggio era lungo e difficile, e non tutti ce l'hanno fatta.","en":"The journey was long and hard, and not everyone made it."},{"id":"a9","it":"Gli uccelli e i rettili sono arrivati, ma i grandi mammiferi no, e nemmeno le rane, che non sopportano l'acqua salata.","en":"Birds and reptiles arrived, but large mammals didn't, and neither did frogs, which can't stand salt water."}]},{"type":"image","imageId":"ie-cormorano","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a10","it":"Uno di questi uccelli è arrivato volando, ma oggi non vola più: è il cormorano delle Galápagos.","en":"One of these birds arrived by flying, but today it no longer flies: it's the Galápagos cormorant.","gap":{"id":"gp-isole-galapagos-A2","answer":"arrivato","options":["arrivato","arrivata","arrivati"]}},{"id":"a11","it":"Sulle isole non c'erano predatori da cui scappare, e il cibo era nel mare.","en":"On the islands there were no predators to escape from, and the food was in the sea."},{"id":"a12","it":"Così, generazione dopo generazione, le sue ali sono diventate piccole, e oggi è l'unico cormorano al mondo che non sa volare.","en":"So, generation after generation, its wings became small, and today it's the only cormorant in the world that can't fly."},{"id":"a13","it":"In compenso nuota benissimo.","en":"On the other hand, it swims superbly."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le tartarughe",
     "title":"Giganti lenti",
     "titleEn":"Slow Giants",
     "blocks":[{"type":"image","imageId":"ie-tartaruga","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Le isole devono il loro nome agli animali più famosi: in spagnolo «galápago» vuol dire tartaruga.","en":"The islands owe their name to their most famous animals: in Spanish «galápago» means tortoise."},{"id":"b2","it":"Le tartarughe giganti possono pesare più di quattrocento chili e vivere più di cento anni.","en":"Giant tortoises can weigh more than four hundred kilos and live more than a hundred years."},{"id":"b3","it":"Il giovane Darwin ne ha viste tantissime, e qualche volta ci è anche salito sopra, ma restare in equilibrio era difficile.","en":"Darwin saw lots of them, and sometimes he even climbed on top, but keeping his balance was hard."}]},{"type":"p","sentences":[{"id":"b4","it":"Un giorno il vicegovernatore delle isole gli ha detto una cosa curiosa: guardando il guscio, lui capiva subito da quale isola veniva una tartaruga.","en":"One day the islands' vice-governor told him something curious: by looking at the shell, he could tell at once which island a tortoise came from."},{"id":"b5","it":"Sulle isole più umide, dove l'erba cresce bassa, il guscio è a cupola.","en":"On the more humid islands, where the grass grows low, the shell is dome-shaped."},{"id":"b6","it":"Sulle isole più secche, invece, il guscio è alzato davanti, come una sella, e la tartaruga può allungare il collo verso l'alto.","en":"On the drier islands, though, the shell is raised at the front, like a saddle, and the tortoise can stretch its neck upwards."}]},{"type":"shell","id":"ie1a2-shell","prompt":"Due isole, due tartarughe. Scegli il guscio giusto per ogni isola.","en":"Two islands, two tortoises. Choose the right shell for each island.","shells":[{"id":"cupola","it":"a cupola","en":"dome"},{"id":"sella","it":"a sella","en":"saddle"}],"islands":[{"id":"umida","it":"Un'isola umida","en":"A humid island","food":"grass","foodIt":{"it":"tanta erba bassa","en":"lots of short grass"},"answer":"cupola","right":{"it":"Il guscio a cupola: l'erba è vicina, e il guscio protegge bene.","en":"The dome shell: the grass is close by, and the shell protects well."},"wrong":{"it":"Qui il collo lungo non serve: l'erba è in basso.","en":"A long neck isn't needed here: the grass is low down."}},{"id":"secca","it":"Un'isola secca","en":"A dry island","food":"cactus","foodIt":{"it":"poca erba, cactus alti","en":"little grass, tall cacti"},"answer":"sella","right":{"it":"Il guscio a sella: il collo va in alto e arriva al cactus.","en":"The saddle shell: the neck goes up and reaches the cactus."},"wrong":{"it":"Con questo guscio il collo non va su: il cactus è troppo alto.","en":"With this shell the neck can't go up: the cactus is too high."}}],"done":{"it":"Ogni isola, il suo guscio.","en":"Every island, its own shell."}},{"type":"p","sentences":[{"id":"b7","it":"Il giovane naturalista ha ascoltato, ma all'inizio non ci ha pensato molto.","en":"Darwin listened, but at first he didn't think much about it."},{"id":"b8","it":"Ci ha ripensato solo più tardi, e si è fatto una domanda: perché ogni isola ha la sua tartaruga?","en":"He thought about it again only later, and asked himself a question: why does each island have its own tortoise?"}]},{"type":"image","imageId":"ie-iguana","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b9","it":"Sulle rocce nere della costa vive un altro animale strano: l'iguana marina.","en":"On the black rocks of the coast lives another strange animal: the marine iguana."},{"id":"b10","it":"È l'unica lucertola al mondo che cerca il cibo in mare: si tuffa e mangia le alghe.","en":"It's the only lizard in the world that looks for food in the sea: it dives and eats seaweed."},{"id":"b11","it":"Con le alghe ingoia anche tanta acqua salata, e poi butta fuori il sale con uno starnuto.","en":"Along with the seaweed it also swallows lots of salt water, and then it gets rid of the salt with a sneeze."}]},{"type":"useful","id":"ie1a2-u-pazienza","it":"Ci vuole pazienza!","en":"You need patience!","when":"When the queue at the post office isn't moving.","note":"Works for tortoises too."},{"type":"fox","line":{"expression":"wink","text":"A lizard that sneezes salt. Bless you."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i fringuelli",
     "title":"Tanti becchi",
     "titleEn":"So Many Beaks",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Sulle isole Darwin ha raccolto anche tanti uccellini grigi e marroni, senza segnare bene da quale isola venivano.","en":"Darwin also collected lots of little grey and brown birds, without carefully noting which island they came from."},{"id":"c2","it":"A Londra, nel 1837, un esperto di uccelli, John Gould, li ha studiati e ha capito che erano tutti fringuelli, ma di specie diverse.","en":"In London, in 1837, a bird expert, John Gould, studied them and realised that they were all finches, but of different species."},{"id":"c3","it":"Oggi li chiamiamo «fringuelli di Darwin», e la cosa più interessante è il becco.","en":"Today we call them «Darwin's finches», and the most interesting thing is the beak."}]},{"type":"p","sentences":[{"id":"c4","it":"Ogni specie ha un becco diverso, adatto a un cibo diverso.","en":"Each species has a different beak, suited to a different food."},{"id":"c5","it":"Un becco grosso rompe i semi duri, un becco sottile cattura gli insetti, un becco lungo entra nei fiori dei cactus.","en":"A thick beak cracks hard seeds, a thin beak catches insects, a long beak gets into cactus flowers."},{"id":"c6","it":"Un fringuello usa perfino una spina di cactus come attrezzo, per tirare fuori le larve dal legno.","en":"One finch even uses a cactus spine as a tool, to pull grubs out of the wood."}]},{"type":"beaks","id":"ie1a2-beaks","prompt":"Ecco il pranzo: quale becco serve?","en":"Here's lunch: which beak does the job?","beaks":[{"id":"grosso","it":"becco grosso","en":"thick beak"},{"id":"sottile","it":"becco sottile","en":"thin beak"},{"id":"lungo","it":"becco lungo","en":"long beak"},{"id":"spina","it":"becco con la spina","en":"beak with a spine"}],"rounds":[{"it":"un seme grande e duro","en":"a big hard seed","pic":"🌰","beak":"grosso","say":{"it":"Il becco grosso rompe il seme.","en":"The thick beak cracks the seed."}},{"it":"un insetto su una foglia","en":"an insect on a leaf","pic":"🐞","beak":"sottile","say":{"it":"Il becco sottile prende l'insetto.","en":"The thin beak picks up the insect."}},{"it":"un fiore di cactus","en":"a cactus flower","pic":"🌼","beak":"lungo","say":{"it":"Il becco lungo entra nel fiore.","en":"The long beak goes into the flower."}},{"it":"una larva dentro il legno","en":"a grub inside the wood","pic":"🪵","beak":"spina","say":{"it":"Con una spina di cactus, il fringuello tira fuori la larva.","en":"With a cactus spine, the finch pulls out the grub."}}],"wrong":{"it":"Con questo becco è difficile. Prova un altro.","en":"With this beak it's hard. Try another."},"done":{"it":"Quattro cibi, quattro becchi.","en":"Four foods, four beaks."}},{"type":"p","sentences":[{"id":"c7","it":"Più tardi Darwin ha avuto un'idea: forse tutti questi fringuelli venivano da un solo antenato, arrivato tanto tempo fa dal continente.","en":"Later Darwin had an idea: perhaps all these finches came from a single ancestor, which had arrived from the mainland long ago."}]},{"type":"voice","id":"ie1a2-darwin","kicker":{"it":"Le parole di Darwin","en":"Darwin's own words"},"who":"Charles Darwin","role":{"it":"Viaggio di un naturalista intorno al mondo, 1845","en":"Journal of Researches, 1845"},"it":"Vedendo tanta varietà in un piccolo gruppo di uccelli così vicini, si potrebbe davvero pensare che una sola specie sia stata presa e cambiata per scopi diversi.","en":"Seeing this gradation and diversity of structure in one small, intimately related group of birds, one might really fancy that … one species had been taken and modified for different ends."},{"type":"p","sentences":[{"id":"c8","it":"Più di un secolo dopo, due biologi, Peter e Rosemary Grant, hanno visto l'evoluzione con i loro occhi, su un'isoletta chiamata Daphne Major.","en":"More than a century later, two biologists, Peter and Rosemary Grant, saw evolution with their own eyes, on a small island called Daphne Major."},{"id":"c9","it":"Nel 1977 non ha piovuto per mesi e i semi piccoli sono finiti.","en":"In 1977 it didn't rain for months and the small seeds ran out."},{"id":"c10","it":"Sono sopravvissuti soprattutto i fringuelli con il becco più grande, capaci di rompere i semi duri.","en":"It was mostly the finches with bigger beaks, able to crack the hard seeds, that survived."}]},{"type":"drought","id":"ie1a2-drought","prompt":"Daphne Major, 1977: guarda che cosa succede ai becchi.","en":"Daphne Major, 1977: watch what happens to the beaks.","beaks":[6,7,7,8,8,8,9,9,9,10,10,11],"next":[8,9,9,9,10,10,10,10,11,11,11,12],"cut":10,"steps":[{"btn":{"it":"Arriva la siccità","en":"The drought comes"},"it":"Niente pioggia: i semi piccoli finiscono. Restano solo i semi grandi e duri.","en":"No rain: the small seeds run out. Only the big hard seeds are left."},{"btn":{"it":"Chi sopravvive?","en":"Who survives?"},"it":"Sopravvivono soprattutto i fringuelli con il becco più grande.","en":"It's mostly the finches with bigger beaks that survive."},{"btn":{"it":"Nasce la generazione nuova","en":"The new generation hatches"},"it":"I figli hanno il becco dei genitori: in media, un po' più grande di prima.","en":"The chicks have their parents' beaks: on average, a little bigger than before."}],"meter":{"it":"becco medio","en":"average beak"},"done":{"it":"L'evoluzione, vista in due anni.","en":"Evolution, seen in two years."}},{"type":"p","sentences":[{"id":"c11","it":"Non sempre servono milioni di anni: a volte l'evoluzione si vede in due anni.","en":"You don't always need millions of years: sometimes you can see evolution in two years."},{"id":"c12","it":"Quanto a Darwin, ha pubblicato la sua teoria solo nel 1859, ventiquattro anni dopo il viaggio.","en":"Darwin, on the other hand, only published his theory in 1859, twenty-four years after the voyage."}]},{"type":"image","imageId":"ie-sula","float":"right","size":"small"},{"type":"readmore","id":"ie1a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il ballo dei piedi azzurri","en":"The blue-footed dance"},"sentences":[{"id":"ie1a2-more-1","it":"Sulle Galápagos vive anche la sula dai piedi azzurri, un uccello marino che si tuffa da trenta metri d'altezza per prendere i pesci.","en":"The Galápagos are also home to the blue-footed booby, a seabird that dives from thirty metres up to catch fish."},{"id":"ie1a2-more-2","it":"Il suo nome inglese, «booby», viene forse dallo spagnolo «bobo», sciocco: a terra sembra goffa e non ha paura delle persone.","en":"Its English name, «booby», probably comes from the Spanish «bobo», silly: on land it looks clumsy and isn't afraid of people."},{"id":"ie1a2-more-3","it":"Ma quando corteggia una femmina, il maschio fa un vero balletto.","en":"But when he courts a female, the male does a proper little ballet."},{"id":"ie1a2-more-4","it":"Alza un piede, poi l'altro, piano piano, per mostrare bene il colore.","en":"He lifts one foot, then the other, slowly, to show off the colour."},{"id":"ie1a2-more-5","it":"Poi punta il becco verso il cielo, fischia, e le porta un rametto per il nido.","en":"Then he points his beak at the sky, whistles, and brings her a twig for the nest."},{"id":"ie1a2-more-6","it":"Il colore dei piedi non è un dettaglio: l'azzurro viene dai pigmenti dei pesci che mangia.","en":"The colour of the feet isn't a detail: the blue comes from pigments in the fish he eats."},{"id":"ie1a2-more-7","it":"Un maschio con i piedi di un azzurro vivo è un maschio sano e ben nutrito.","en":"A male with bright blue feet is a healthy, well-fed male."},{"id":"ie1a2-more-8","it":"Le femmine lo sanno, e scelgono i piedi più belli.","en":"The females know it, and choose the finest feet."}]},{"type":"fox","line":{"expression":"thinking","text":"Twenty-four years to write it up. And I complain about my homework."}}]
    }
   ],
   "annotations":{
    "costa":{
     "lemma":"costa",
     "en":"coast",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "corte":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "venivano":{
     "lemma":"venire",
     "en":"came (from)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "alzato":{
     "lemma":"alzare",
     "en":"raised",
     "pos":"verb",
     "infl":"past participle"
    },
    "bordo":{
     "lemma":"bordo",
     "en":"board (a bordo = on board)",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fatta":{
     "lemma":"fare",
     "en":"done (farcela = to make it)",
     "pos":"verb",
     "infl":"past participle, feminine singular"
    },
    "capiva":{
     "lemma":"capire",
     "en":"could tell, understood",
     "pos":"verb",
     "infl":"imperfetto, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"ce l'hanno fatta",
     "en":"they made it"
    },
    {
     "it":"in compenso",
     "en":"on the other hand"
    },
    {
     "it":"ci vuole pazienza",
     "en":"you need patience"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È arrivato, sono arrivate: il passato prossimo con essere",
    "titleEn":"It arrived, they arrived: the passato prossimo with essere",
    "slides":[
     {"tab":"1","title":"Verbs of movement and change take essere","sub":"arrivare, partire, restare, diventare: the participle agrees","columns":[{"head":"maschile","accent":true,"rows":[{"left":"il cormorano","it":"è arrivat{o}"},{"left":"i fringuelli","it":"sono arrivat{i}"}]},{"head":"femminile","rows":[{"left":"l'iguana","it":"è arrivat{a}"},{"left":"le tartarughe","it":"sono arrivat{e}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie1a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie1a2-pic",
     "kind":"pickimg",
     "tags":["vocab:tartaruga","vocab:vulcano"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la tartaruga","en":"the tortoise","options":[{"pic":"🐢","ok":true,"label":"tortoise"},{"pic":"🐇","label":"rabbit"},{"pic":"🚂","label":"train"},{"pic":"🍉","label":"watermelon"}]},{"it":"il vulcano","en":"the volcano","options":[{"pic":"🌋","ok":true,"label":"volcano"},{"pic":"🏰","label":"castle"},{"pic":"🧀","label":"cheese"},{"pic":"⛄","label":"snowman"}]},{"it":"l'isola","en":"the island","options":[{"pic":"🏝️","ok":true,"label":"island"},{"pic":"🏙️","label":"city"},{"pic":"🎒","label":"rucksack"},{"pic":"🥾","label":"boot"}]},{"it":"il seme","en":"the seed","options":[{"pic":"🌰","ok":true,"label":"seed"},{"pic":"🧲","label":"magnet"},{"pic":"🎺","label":"trumpet"},{"pic":"🧤","label":"glove"}]}]
    },
    {
     "id":"ie1a2-lines",
     "kind":"lines",
     "tags":["vocab:guscio","vocab:becco"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il guscio","en":"shell"},{"it":"il becco","en":"beak"},{"it":"le alghe","en":"seaweed"},{"it":"la spina","en":"spine, thorn"},{"it":"il fringuello","en":"finch"}]
    },
    {
     "id":"ie1a2-tr",
     "kind":"transform",
     "tags":["grammar:g12"],
     "hint":"With essere the participle agrees: -o, -a, -i, -e.",
     "explain":"è arrivato, sono arrivate, è diventato.",
     "prompt":"Racconta il passato: scegli la forma giusta.",
     "en":"Tell it in the past: choose the right form.",
     "items":[{"from":{"it":"Darwin arriva alle isole.","en":"Darwin arrives at the islands."},"before":"Nel 1835 Darwin ","after":" alle isole.","options":["è arrivato","ha arrivato","è arrivata"],"answer":"è arrivato","en":"In 1835 Darwin arrived at the islands."},{"from":{"it":"Le tartarughe arrivano galleggiando.","en":"The tortoises arrive floating."},"before":"Le tartarughe ","after":" galleggiando.","options":["sono arrivate","sono arrivati","hanno arrivato"],"answer":"sono arrivate","en":"The tortoises arrived floating."},{"from":{"it":"Il cormorano diventa un grande nuotatore.","en":"The cormorant becomes a great swimmer."},"before":"Il cormorano ","after":" un grande nuotatore.","options":["è diventato","ha diventato","è diventata"],"answer":"è diventato","en":"The cormorant became a great swimmer."}]
    },
    {
     "id":"ie1a2-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non è arrivato da solo alle Galápagos?",
     "en":"Which animal didn't reach the Galápagos on its own?",
     "odd":3,
     "items":[{"it":"la tartaruga","en":"the tortoise","pic":"🐢"},{"it":"l'iguana","en":"the iguana","pic":"🦎"},{"it":"il fringuello","en":"the finch","pic":"🐦"},{"it":"la rana","en":"the frog","pic":"🐸"}],
     "why":{"it":"Le rane non sopportano l'acqua salata.","en":"Frogs can't stand salt water."}
    },
    {
     "id":"ie1a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Una tartaruga gigante può pesare più di quattrocento chili.","Può vivere più di cento anni.","Darwin è rimasto sulle isole cinque settimane."],
     "questions":[{"q":{"it":"Quanto può pesare una tartaruga gigante?","en":"How much can a giant tortoise weigh?"},"opts":[{"it":"più di quattrocento chili","en":"more than 400 kilos","ok":true},{"it":"quaranta chili","en":"forty kilos"},{"it":"quattro chili","en":"four kilos"}]},{"q":{"it":"Quanto può vivere?","en":"How long can it live?"},"opts":[{"it":"più di cento anni","en":"more than 100 years","ok":true},{"it":"dieci anni","en":"ten years"},{"it":"mille anni","en":"a thousand years"}]},{"q":{"it":"Quanto tempo è rimasto Darwin?","en":"How long did Darwin stay?"},"opts":[{"it":"cinque settimane","en":"five weeks","ok":true},{"it":"cinque giorni","en":"five days"},{"it":"cinque anni","en":"five years"}]}]
    },
    {
     "id":"ie1a2-op",
     "kind":"orderpics",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Il Beagle è arrivato alle isole.","pic":"⛵","label":"ship"},{"it":"Darwin ha raccolto tanti uccellini.","pic":"🐦","label":"birds"},{"it":"John Gould li ha studiati a Londra.","pic":"🔍","label":"magnifying glass"},{"it":"Darwin ha pubblicato il suo libro.","pic":"📖","label":"book"}],
     "done":{"it":"Esatto: la nave, gli uccelli, Londra, il libro.","en":"Exactly: the ship, the birds, London, the book."}
    },
    {
     "id":"ie1a2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"L'iguana marina si ___ in mare e mangia le ___. Poi butta fuori il ___ con uno starnuto.",
     "answers":[["tuffa"],["alghe"],["sale"]],
     "extra":["sole","pesce"],
     "done":{"it":"Salute, iguana!","en":"Bless you, iguana!"}
    },
    {
     "id":"ie1a2-translate",
     "kind":"vocab",
     "tags":["vocab:tartaruga","vocab:becco"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🐢","en":"the tortoise","answer":"la tartaruga","alt":["tartaruga"]},{"pic":"🐦","en":"the beak","answer":"il becco","alt":["becco"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Racconta un viaggio: dove sei andato e come sei arrivato?",
    "en":"Tell me about a trip: where did you go and how did you get there?",
    "hints":["Use the passato prossimo with essere: sono andato/andata, sono partito/partita, sono arrivato/arrivata, sono rimasto/rimasta.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il viaggio","it":"sono partito / partita","en":"I left"},
     {"group":"Il viaggio","it":"sono arrivato / arrivata","en":"I arrived"},
     {"group":"Il viaggio","it":"sono rimasto / rimasta","en":"I stayed"},
     {"group":"Come","it":"in nave","en":"by ship"},
     {"group":"Come","it":"in treno","en":"by train"},
     {"group":"Come","it":"in aereo","en":"by plane"}
    ],
    "frames":[
     {"it":"L'anno scorso sono ___.","en":"Last year I …","options":[["andato al mare","andata in montagna","partito per un'isola"]]},
     {"it":"Sono arrivato ___.","en":"I arrived …","options":[["in treno","in nave","in aereo"]]},
     {"it":"Sono rimasto ___.","en":"I stayed …","options":[["una settimana","cinque giorni","un mese"]]}
    ],
    "starter":"L'anno scorso sono andato…",
    "minWords":15,
    "lessonWords":["sono","arrivato","partito","rimasto","isola","nave"],
    "example":"L'anno scorso sono andata in Sicilia. Sono partita in treno e sono arrivata a Palermo dopo dodici ore. Sono rimasta lì una settimana.",
    "speaking":{
     "it":"Racconta il tuo viaggio a voce.",
     "en":"Tell the story of your trip out loud."
    },
    "blocks":[
     {"type":"words","id":"ie1a2-words"},
     {"type":"exercise","ex":{"id":"ie1a2-y-build","kind":"build","tags":["grammar:g12"],"hint":"Le tartarughe…","explain":"","en":"The tortoises arrived floating.","tiles":["Le","tartarughe","sono","arrivate","galleggiando"],"extra":["hanno"]}}
    ]
   },
   "funFact":{
    "title":"Le iguane che si accorciano",
    "titleEn":"The iguanas that shrink",
    "fact":"Quando il cibo scarseggia, le iguane marine possono diventare più corte fino al venti per cento, e poi ricrescere.",
    "factEn":"When food runs short, marine iguanas can get up to twenty per cent shorter, and then grow back.",
    "sourceIds":["wikelski-2000"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-iguana"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Isole Galápagos (Ecuador)",
    "era":"1835"
   },
   "images":[
    {
     "id":"ie-tartaruga",
     "src":"images/ie-tartaruga-03db22.avif",
     "title":"Santa Cruz giant tortoise 05.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Santa_Cruz_giant_tortoise_05.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant tortoise on Santa Cruz island eating grass, its domed shell behind its head",
     "caption":"A giant tortoise on Santa Cruz, Galápagos.",
     "ratio":1.4989
    },
    {
     "id":"ie-cormorano",
     "src":"images/ie-cormorano-813896.avif",
     "title":"Flightless cormorant (Phalacrocorax harrisi) drying wings.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Flightless_cormorant_(Phalacrocorax_harrisi)_drying_wings.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A flightless cormorant on black lava, holding out its small ragged wings to dry",
     "caption":"A flightless cormorant drying its little wings, Fernandina.",
     "ratio":1.1915
    },
    {
     "id":"ie-iguana",
     "src":"images/ie-iguana-d26635.avif",
     "title":"Marine iguana 01.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Marine_iguana_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A black marine iguana lying on pale coastal rock",
     "caption":"A marine iguana on South Plaza, Galápagos.",
     "ratio":1.4989
    },
    {
     "id":"ie-sula",
     "src":"images/ie-sula-97c877.avif",
     "title":"Blue-footed booby 02.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blue-footed_booby_02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A blue-footed booby standing on red volcanic rock, its bright blue feet visible",
     "caption":"A blue-footed booby on North Seymour, Galápagos.",
     "ratio":1.4973
    }
   ],
   "sources":[
    {
     "id":"darwin-online",
     "label":"Darwin Online, «Darwin's field notes on the Galapagos» (Chancellor & Keynes)",
     "url":"https://darwin-online.org.uk/EditorialIntroductions/Chancellor_Keynes_Galapagos.html",
     "note":"The Beagle was in the Galápagos from 15 September to 20 October 1835; Darwin visited four islands."
    },
    {
     "id":"darwin-1845",
     "label":"Charles Darwin, Journal of Researches, 2nd ed. (1845), ch. XVII",
     "url":"https://darwin-online.org.uk/",
     "note":"Riding tortoises; Lawson could tell a tortoise's island from its shell; the finch 'gradation and diversity of structure' passage."
    },
    {
     "id":"nhm-iguana",
     "label":"Natural History Museum, «Shrinking Galápagos marine iguanas»",
     "url":"https://www.nhm.ac.uk/discover/shrinking-galapagos-marine-iguanas.html",
     "note":"Only lizards that forage in the sea; salt glands, sneezing salt; shrink in El Niño years."
    },
    {
     "id":"wikelski-2000",
     "label":"Wikelski & Thom, Nature 403 (2000) via ScienceNews",
     "url":"https://www.sciencenews.org/article/famine-reveals-incredible-shrinking-iguanas",
     "note":"Marine iguanas shrank by up to 20 per cent of body length during El Niño food shortages, then regrew."
    },
    {
     "id":"natgeo-tortoise",
     "label":"National Geographic, Galápagos tortoise",
     "url":"https://www.nationalgeographic.com/animals/reptiles/facts/galapagos-tortoise",
     "note":"Saddleback shells let the neck reach tall cacti; over 100 years; islands named after the tortoises."
    },
    {
     "id":"galapagos-cormorant",
     "label":"Galápagos Conservancy, flightless cormorant",
     "url":"https://www.galapagos.org/?p=11061",
     "note":"Only flightless cormorant; Fernandina and Isabela only."
    },
    {
     "id":"grant-finches",
     "label":"OpenLearn, Grant & Grant on Daphne Major",
     "url":"https://www.open.edu/openlearn/science-maths-technology/migration/content-section-3.4",
     "note":"1977 drought; medium ground finch population crashed; afterwards average beak size larger."
    },
    {
     "id":"pbs-booby",
     "label":"PBS Nature, Blue-footed booby",
     "url":"https://www.pbs.org/wnet/nature/group/birds/blue-footed-booby-birds",
     "note":"Blue from carotenoids in the fish diet; bluer feet, more mating success; plunge-dives from about 30 m."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  },
  "journeyA1":{
   "id":"isole-evoluzione/galapagos@A1",
   "lessonKey":"isole-evoluzione/galapagos",
   "level":"A1",
   "minutes":15,
   "title":"Le Galápagos",
   "titleEn":"The Galápagos",
   "plainKickers":true,
   "labels":{
    "hook":"Le Galápagos",
    "practice1":"Pattern",
    "practice2":"Ripasso: le Galápagos"
   },
   "hook":{
    "imageId":"ie-tartaruga",
    "question":"Quanto tempo resta Darwin alle Galápagos?",
    "en":"How long does Darwin stay in the Galápagos?",
    "prediction":{
     "options":[{"it":"Cinque settimane","en":"Five weeks"},{"it":"Cinque mesi","en":"Five months"},{"it":"Cinque anni","en":"Five years"}],
     "answer":"Only five weeks, in 1835."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo su isole lontane, nell'oceano Pacifico.",
     "en":"Hi! Today we're going to faraway islands, in the Pacific Ocean."
    },
    "warmup":[
     {"it":"l'isola","en":"island"},
     {"it":"il mare","en":"sea"},
     {"it":"la tartaruga","en":"tortoise"},
     {"it":"l'uccello","en":"bird"},
     {"it":"il becco","en":"beak"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"These islands hide a pattern. Let's find it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: describe an island you know, or one you'd like to see."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a lizard that shrinks when times are hard."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il viaggio",
     "title":"Isole nate dal fuoco",
     "titleEn":"Islands Born of Fire",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"È il 1835. Una nave inglese, il Beagle, arriva alle isole Galápagos, nell'oceano Pacifico.","en":"It's 1835. An English ship, the Beagle, arrives at the Galápagos Islands, in the Pacific Ocean."},{"id":"a2","it":"Sulla nave c'è un giovane scienziato: si chiama Charles Darwin.","en":"On the ship there is a young scientist: his name is Charles Darwin."},{"id":"a3","it":"Sulle isole Darwin resta solo cinque settimane.","en":"Darwin stays on the islands for only five weeks."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: five weeks. Short trip, big idea."}},{"type":"p","sentences":[{"id":"a4","it":"Le Galápagos sono isole di vulcani, a mille chilometri dall'America del Sud.","en":"The Galápagos are volcano islands, a thousand kilometres from South America."},{"id":"a5","it":"Non sono attaccate al continente: intorno c'è solo il mare.","en":"They aren't joined to the mainland: all around there is only sea."},{"id":"a6","it":"Allora come arrivano gli animali?","en":"So how do the animals get there?"},{"id":"a7","it":"Volano, nuotano o galleggiano sul mare, a volte sopra un tronco.","en":"They fly, swim or float on the sea, sometimes on top of a log."}]},{"type":"crossing","id":"ie1a1-cross","prompt":"Mille chilometri di mare. Come arriva ogni animale?","en":"A thousand kilometres of sea. How does each animal get across?","from":{"it":"America del Sud","en":"South America"},"to":{"it":"Galápagos","en":"Galápagos"},"km":"1000 km","ways":[{"id":"vola","it":"vola","en":"flies","pic":"🪽"},{"id":"nuota","it":"nuota","en":"swims","pic":"🌊"},{"id":"galleggia","it":"galleggia","en":"floats","pic":"🪵"},{"id":"no","it":"non ce la fa","en":"doesn't make it","pic":"✋"}],"animals":[{"it":"il fringuello","en":"the finch","pic":"🐦","way":"vola","say":{"it":"Il fringuello arriva volando.","en":"The finch arrives by flying."}},{"it":"la tartaruga","en":"the tortoise","pic":"🐢","way":"galleggia","say":{"it":"La tartaruga galleggia e può stare settimane senza mangiare.","en":"The tortoise floats and can go weeks without eating."}},{"it":"la rana","en":"the frog","pic":"🐸","way":"no","say":{"it":"La rana non ce la fa: l'acqua salata è un problema per la sua pelle.","en":"The frog doesn't make it: salt water is a problem for its skin."}},{"it":"il leone marino","en":"the sea lion","pic":"🦭","way":"nuota","say":{"it":"Il leone marino arriva nuotando.","en":"The sea lion arrives by swimming."}}],"wrong":{"it":"Mmm, non proprio. Prova un altro modo.","en":"Hmm, not quite. Try another way."},"done":{"it":"Uccelli, rettili, leoni marini: sì. Rane: no.","en":"Birds, reptiles, sea lions: yes. Frogs: no."}},{"type":"p","sentences":[{"id":"a8","it":"Gli uccelli arrivano dal continente volando.","en":"Birds arrive from the mainland by flying.","gap":{"id":"gp-isole-galapagos-A1","answer":"dal","options":["dal","nel","sul"]}},{"id":"a9","it":"Le tartarughe e le iguane arrivano galleggiando.","en":"Tortoises and iguanas arrive by floating."},{"id":"a10","it":"Le rane, invece, non arrivano: l'acqua salata è un problema per loro.","en":"Frogs, though, don't arrive: salt water is a problem for them."}]},{"type":"image","imageId":"ie-cormorano","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a11","it":"Il cormorano delle Galápagos è un uccello speciale.","en":"The Galápagos cormorant is a special bird."},{"id":"a12","it":"I suoi antenati arrivano volando, ma lui oggi non vola: ha le ali piccole.","en":"Its ancestors arrive by flying, but today it doesn't fly: it has small wings."},{"id":"a13","it":"Sulle isole non ci sono predatori e il cibo è nel mare.","en":"On the islands there are no predators and the food is in the sea."},{"id":"a14","it":"Così il cormorano nuota, e nuota benissimo.","en":"So the cormorant swims, and it swims superbly."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le tartarughe",
     "title":"Giganti lenti",
     "titleEn":"Slow Giants",
     "blocks":[{"type":"image","imageId":"ie-tartaruga","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Il nome «Galápagos» viene da un animale: in spagnolo, «galápago» vuol dire tartaruga.","en":"The name «Galápagos» comes from an animal: in Spanish, «galápago» means tortoise."},{"id":"b2","it":"Le tartarughe delle Galápagos sono enormi.","en":"The Galápagos tortoises are huge."},{"id":"b3","it":"Pesano anche più di quattrocento chili e vivono più di cento anni!","en":"They can weigh more than four hundred kilos and live more than a hundred years!"},{"id":"b4","it":"A volte Darwin sale sopra una tartaruga, ma è difficile restare in equilibrio.","en":"Sometimes Darwin climbs on a tortoise, but it's hard to keep your balance."}]},{"type":"p","sentences":[{"id":"b5","it":"Su ogni isola le tartarughe sono un po' diverse.","en":"On each island the tortoises are a bit different."},{"id":"b6","it":"Dove c'è tanta erba, il guscio è a cupola.","en":"Where there's lots of grass, the shell is dome-shaped."},{"id":"b7","it":"Dove l'erba è poca e i cactus sono alti, il guscio è a sella: così la tartaruga alza il collo e mangia.","en":"Where there's little grass and the cacti are tall, the shell is saddle-shaped: that way the tortoise lifts its neck and eats."}]},{"type":"shell","id":"ie1a1-shell","prompt":"Due isole, due tartarughe. Scegli il guscio giusto per ogni isola.","en":"Two islands, two tortoises. Choose the right shell for each island.","shells":[{"id":"cupola","it":"a cupola","en":"dome"},{"id":"sella","it":"a sella","en":"saddle"}],"islands":[{"id":"umida","it":"Un'isola umida","en":"A humid island","food":"grass","foodIt":{"it":"tanta erba bassa","en":"lots of short grass"},"answer":"cupola","right":{"it":"Il guscio a cupola: l'erba è vicina, e il guscio protegge bene.","en":"The dome shell: the grass is close by, and the shell protects well."},"wrong":{"it":"Qui il collo lungo non serve: l'erba è in basso.","en":"A long neck isn't needed here: the grass is low down."}},{"id":"secca","it":"Un'isola secca","en":"A dry island","food":"cactus","foodIt":{"it":"poca erba, cactus alti","en":"little grass, tall cacti"},"answer":"sella","right":{"it":"Il guscio a sella: il collo va in alto e arriva al cactus.","en":"The saddle shell: the neck goes up and reaches the cactus."},"wrong":{"it":"Con questo guscio il collo non va su: il cactus è troppo alto.","en":"With this shell the neck can't go up: the cactus is too high."}}],"done":{"it":"Ogni isola, il suo guscio.","en":"Every island, its own shell."}},{"type":"p","sentences":[{"id":"b8","it":"Un uomo delle isole dice a Darwin: «Guardo il guscio e so da quale isola viene la tartaruga.»","en":"A man from the islands tells Darwin: «I look at the shell and I know which island the tortoise comes from.»"}]},{"type":"image","imageId":"ie-iguana","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b9","it":"Sulle rocce nere vive l'iguana marina.","en":"The marine iguana lives on the black rocks."},{"id":"b10","it":"È una lucertola, ma nuota nel mare e mangia le alghe.","en":"It's a lizard, but it swims in the sea and eats seaweed."},{"id":"b11","it":"Poi sale sulle rocce e sta al sole per scaldarsi.","en":"Then it climbs onto the rocks and stays in the sun to warm up."},{"id":"b12","it":"E il sale del mare? L'iguana lo butta fuori dal naso, con uno starnuto!","en":"And the salt from the sea? The iguana gets it out through its nose, with a sneeze!"}]},{"type":"useful","id":"ie1a1-u-pazienza","it":"Ci vuole pazienza!","en":"You need patience!","when":"When the queue at the post office isn't moving.","note":"Works for tortoises too."},{"type":"fox","line":{"expression":"wink","text":"A lizard that sneezes salt. Bless you."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i fringuelli",
     "title":"Tanti becchi",
     "titleEn":"So Many Beaks",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"A casa Darwin porta tanti piccoli uccelli grigi e marroni.","en":"Darwin takes home lots of little grey and brown birds."},{"id":"c2","it":"A Londra un esperto li studia e dice: sono tutti fringuelli, ma di specie diverse.","en":"In London an expert studies them and says: they're all finches, but of different species."},{"id":"c3","it":"I fringuelli sono simili, ma il becco è diverso.","en":"The finches are similar, but the beak is different."}]},{"type":"p","sentences":[{"id":"c4","it":"Il becco grosso rompe i semi duri.","en":"The thick beak cracks hard seeds."},{"id":"c5","it":"Il becco sottile prende gli insetti.","en":"The thin beak picks up insects."},{"id":"c6","it":"Il becco lungo entra nei fiori del cactus.","en":"The long beak goes into cactus flowers."},{"id":"c7","it":"E un fringuello usa una spina di cactus per prendere le larve nel legno!","en":"And one finch uses a cactus spine to get grubs out of the wood!"}]},{"type":"beaks","id":"ie1a1-beaks","prompt":"Che cosa mangia oggi il fringuello? Scegli il becco giusto.","en":"What is the finch eating today? Choose the right beak.","beaks":[{"id":"grosso","it":"becco grosso","en":"thick beak"},{"id":"sottile","it":"becco sottile","en":"thin beak"},{"id":"lungo","it":"becco lungo","en":"long beak"},{"id":"spina","it":"becco con la spina","en":"beak with a spine"}],"rounds":[{"it":"un seme grande e duro","en":"a big hard seed","pic":"🌰","beak":"grosso","say":{"it":"Il becco grosso rompe il seme.","en":"The thick beak cracks the seed."}},{"it":"un insetto su una foglia","en":"an insect on a leaf","pic":"🐞","beak":"sottile","say":{"it":"Il becco sottile prende l'insetto.","en":"The thin beak picks up the insect."}},{"it":"un fiore di cactus","en":"a cactus flower","pic":"🌼","beak":"lungo","say":{"it":"Il becco lungo entra nel fiore.","en":"The long beak goes into the flower."}},{"it":"una larva dentro il legno","en":"a grub inside the wood","pic":"🪵","beak":"spina","say":{"it":"Con una spina di cactus, il fringuello tira fuori la larva.","en":"With a cactus spine, the finch pulls out the grub."}}],"wrong":{"it":"Con questo becco è difficile. Prova un altro.","en":"With this beak it's hard. Try another."},"done":{"it":"Quattro cibi, quattro becchi.","en":"Four foods, four beaks."}},{"type":"p","sentences":[{"id":"c8","it":"Perché tanti becchi? Ogni fringuello mangia un cibo diverso, e ogni becco è perfetto per il suo cibo.","en":"Why so many beaks? Each finch eats a different food, and each beak is perfect for its food."},{"id":"c9","it":"Allora Darwin pensa: forse questi uccelli hanno un solo antenato, arrivato dal continente tanto tempo fa.","en":"Darwin thinks: maybe these birds have a single ancestor, which came from the mainland long ago."},{"id":"c10","it":"Questa idea diventa la sua teoria dell'evoluzione.","en":"This idea becomes his theory of evolution."},{"id":"c11","it":"Nel 1859 Darwin la pubblica in un libro famoso.","en":"Darwin publishes it in 1859, in a famous book."},{"id":"c12","it":"Oggi questi uccelli si chiamano «fringuelli di Darwin».","en":"Today these birds are called «Darwin's finches»."}]},{"type":"image","imageId":"ie-sula","float":"right","size":"small"},{"type":"readmore","id":"ie1a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il ballo dei piedi azzurri","en":"The blue-footed dance"},"sentences":[{"id":"ie1a1-more-1","it":"Sulle Galápagos vive anche la sula dai piedi azzurri.","en":"The blue-footed booby also lives on the Galápagos."},{"id":"ie1a1-more-2","it":"È un uccello di mare: si tuffa in acqua e prende i pesci.","en":"It's a seabird: it dives into the water and catches fish."},{"id":"ie1a1-more-3","it":"Il maschio fa un ballo per la femmina.","en":"The male does a dance for the female."},{"id":"ie1a1-more-4","it":"Alza un piede, poi l'altro piede, piano piano.","en":"He lifts one foot, then the other foot, slowly."},{"id":"ie1a1-more-5","it":"Perché? Vuole mostrare i suoi piedi azzurri.","en":"Why? He wants to show off his blue feet."},{"id":"ie1a1-more-6","it":"L'azzurro viene dai pesci che mangia.","en":"The blue comes from the fish he eats."},{"id":"ie1a1-more-7","it":"Piedi molto azzurri vogliono dire: «Sto bene e mangio bene!»","en":"Very blue feet mean: «I'm healthy and I eat well!»"},{"id":"ie1a1-more-8","it":"La femmina guarda i piedi e sceglie il maschio.","en":"The female looks at the feet and chooses the male."}]},{"type":"fox","line":{"expression":"thinking","text":"Blue feet as a dating profile. Honest, at least."}}]
    }
   ],
   "annotations":{
    "alza":{
     "lemma":"alzare",
     "en":"lifts, raises",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "pubblica":{
     "lemma":"pubblicare",
     "en":"publishes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "corte":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine plural"
    }
   },
   "phrases":[
    {
     "it":"vuol dire",
     "en":"means"
    },
    {
     "it":"a volte",
     "en":"sometimes"
    },
    {
     "it":"ci vuole pazienza",
     "en":"you need patience"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g06",
    "title":"Dal continente, sull'isola: le preposizioni",
    "titleEn":"From the mainland, on the island: prepositions",
    "slides":[
     {"tab":"1","title":"Where from, where to, where","sub":"da = from, a = to, in = in, su = on; with the article: dal, sul, nel","columns":[{"head":"preposizione","accent":true,"rows":[{"left":"from","it":"{da}"},{"left":"to, at","it":"{a}"},{"left":"in","it":"{in}"},{"left":"on","it":"{su}"}]},{"head":"esempio","rows":[{"left":"","it":"{dal} continente"},{"left":"","it":"{alle} Galápagos"},{"left":"","it":"{nel} mare"},{"left":"","it":"{sulle} rocce"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie1a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g06"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie1a1-pic",
     "kind":"pickimg",
     "tags":["vocab:tartaruga","vocab:mare"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la tartaruga","en":"the tortoise","options":[{"pic":"🐢","ok":true,"label":"tortoise"},{"pic":"🐇","label":"rabbit"},{"pic":"🚂","label":"train"},{"pic":"🍉","label":"watermelon"}]},{"it":"il mare","en":"the sea","options":[{"pic":"🌊","ok":true,"label":"sea"},{"pic":"🏔️","label":"mountain"},{"pic":"🔑","label":"key"},{"pic":"🧦","label":"sock"}]},{"it":"l'isola","en":"the island","options":[{"pic":"🏝️","ok":true,"label":"island"},{"pic":"🏙️","label":"city"},{"pic":"🎒","label":"rucksack"},{"pic":"🥾","label":"boot"}]},{"it":"l'uccello","en":"the bird","options":[{"pic":"🐦","ok":true,"label":"bird"},{"pic":"🐟","label":"fish"},{"pic":"🚲","label":"bike"},{"pic":"🍋","label":"lemon"}]}]
    },
    {
     "id":"ie1a1-lines",
     "kind":"lines",
     "tags":["vocab:guscio","vocab:becco"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"il guscio","en":"shell"},{"it":"il becco","en":"beak"},{"it":"le alghe","en":"seaweed"},{"it":"il vulcano","en":"volcano"},{"it":"la nave","en":"ship"}]
    },
    {
     "id":"ie1a1-tf",
     "kind":"truefalse",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"ie1a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Le Galápagos sono vicine all'Europa.","en":"The Galápagos are close to Europe.","answer":false,"why":{"it":"No: sono nell'oceano Pacifico.","en":"No: they're in the Pacific Ocean."}},{"it":"Le rane arrivano alle Galápagos nuotando.","en":"Frogs reach the Galápagos by swimming.","answer":false,"why":{"it":"No: l'acqua salata è un problema per le rane.","en":"No: salt water is a problem for frogs."}},{"it":"Il cormorano delle Galápagos non vola.","en":"The Galápagos cormorant doesn't fly.","answer":true,"why":{"it":"Sì: ha le ali piccole, ma nuota benissimo.","en":"Yes: its wings are small, but it swims superbly."}},{"it":"L'iguana marina mangia le alghe.","en":"The marine iguana eats seaweed.","answer":true,"why":{"it":"Sì: si tuffa e mangia sott'acqua.","en":"Yes: it dives and eats underwater."}}]}
    },
    {
     "id":"ie1a1-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non arriva alle Galápagos?",
     "en":"Which animal doesn't reach the Galápagos?",
     "odd":3,
     "items":[{"it":"la tartaruga","en":"the tortoise","pic":"🐢"},{"it":"l'iguana","en":"the iguana","pic":"🦎"},{"it":"il fringuello","en":"the finch","pic":"🐦"},{"it":"la rana","en":"the frog","pic":"🐸"}],
     "why":{"it":"La rana non arriva: l'acqua salata è un problema.","en":"The frog doesn't arrive: salt water is a problem."}
    },
    {
     "id":"ie1a1-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["La tartaruga pesa più di quattrocento chili.","Vive più di cento anni.","Darwin resta sulle isole cinque settimane."],
     "questions":[{"q":{"it":"Quanto pesa la tartaruga?","en":"How much does the tortoise weigh?"},"opts":[{"it":"più di quattrocento chili","en":"more than 400 kilos","ok":true},{"it":"quaranta chili","en":"forty kilos"},{"it":"quattro chili","en":"four kilos"}]},{"q":{"it":"Quanti anni vive?","en":"How many years does it live?"},"opts":[{"it":"più di cento","en":"more than 100","ok":true},{"it":"dieci","en":"ten"},{"it":"mille","en":"a thousand"}]},{"q":{"it":"Quanto tempo resta Darwin?","en":"How long does Darwin stay?"},"opts":[{"it":"cinque settimane","en":"five weeks","ok":true},{"it":"cinque giorni","en":"five days"},{"it":"cinque anni","en":"five years"}]}]
    },
    {
     "id":"ie1a1-build",
     "kind":"build",
     "tags":["grammar:g06"],
     "hint":"Gli uccelli…",
     "explain":"",
     "en":"The birds arrive from the mainland.",
     "tiles":["Gli","uccelli","arrivano","dal","continente"],
     "extra":["sul"]
    },
    {
     "id":"ie1a1-translate",
     "kind":"vocab",
     "tags":["vocab:tartaruga","vocab:becco"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🐢","en":"the tortoise","answer":"la tartaruga","alt":["tartaruga"]},{"pic":"🏝️","en":"the island","answer":"l'isola","alt":["isola"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Descrivi un'isola che conosci o che vuoi vedere.",
    "en":"Describe an island you know or would like to see.",
    "hints":["Say where it is and what's on it: in, nel, sul, vicino a.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"nel mare","en":"in the sea"},
     {"group":"Dove","it":"vicino a","en":"near"},
     {"group":"Che cosa c'è","it":"le spiagge","en":"beaches"},
     {"group":"Che cosa c'è","it":"un vulcano","en":"a volcano"},
     {"group":"Gli animali","it":"gli uccelli","en":"birds"},
     {"group":"Gli animali","it":"le tartarughe","en":"tortoises"}
    ],
    "frames":[
     {"it":"La mia isola è ___.","en":"My island is …","options":[["la Sardegna","l'Elba","Capri"]]},
     {"it":"È ___.","en":"It's …","options":[["nel mare Mediterraneo","vicino all'Italia","lontano da casa mia"]]},
     {"it":"Sull'isola ci sono ___.","en":"On the island there are …","options":[["tante spiagge","montagne","tanti uccelli"]]}
    ],
    "starter":"La mia isola è…",
    "minWords":12,
    "lessonWords":["isola","mare","sull'","nel","uccelli","vulcano"],
    "example":"La mia isola è la Sardegna. È nel mare Mediterraneo. Sull'isola ci sono spiagge bellissime e montagne.",
    "speaking":{
     "it":"Descrivi la tua isola a voce.",
     "en":"Describe your island out loud."
    },
    "blocks":[
     {"type":"words","id":"ie1a1-words"},
     {"type":"exercise","ex":{"id":"ie1a1-y-build","kind":"build","tags":["grammar:g06"],"hint":"Le iguane…","explain":"","en":"The iguanas live on the rocks.","tiles":["Le","iguane","vivono","sulle","rocce"],"extra":["nelle"]}}
    ]
   },
   "funFact":{
    "title":"Le iguane che si accorciano",
    "titleEn":"The iguanas that shrink",
    "fact":"Quando c'è poco cibo, le iguane marine diventano più corte: fino al venti per cento! Poi ricrescono.",
    "factEn":"When there's little food, marine iguanas get shorter: by up to twenty per cent! Then they grow back.",
    "sourceIds":["wikelski-2000"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-iguana"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Isole Galápagos (Ecuador)",
    "era":"1835"
   },
   "images":[
    {
     "id":"ie-tartaruga",
     "src":"images/ie-tartaruga-03db22.avif",
     "title":"Santa Cruz giant tortoise 05.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Santa_Cruz_giant_tortoise_05.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A giant tortoise on Santa Cruz island eating grass, its domed shell behind its head",
     "caption":"A giant tortoise on Santa Cruz, Galápagos.",
     "ratio":1.4989
    },
    {
     "id":"ie-cormorano",
     "src":"images/ie-cormorano-813896.avif",
     "title":"Flightless cormorant (Phalacrocorax harrisi) drying wings.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Flightless_cormorant_(Phalacrocorax_harrisi)_drying_wings.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A flightless cormorant on black lava, holding out its small ragged wings to dry",
     "caption":"A flightless cormorant drying its little wings, Fernandina.",
     "ratio":1.1915
    },
    {
     "id":"ie-iguana",
     "src":"images/ie-iguana-d26635.avif",
     "title":"Marine iguana 01.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Marine_iguana_01.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A black marine iguana lying on pale coastal rock",
     "caption":"A marine iguana on South Plaza, Galápagos.",
     "ratio":1.4989
    },
    {
     "id":"ie-sula",
     "src":"images/ie-sula-97c877.avif",
     "title":"Blue-footed booby 02.jpg",
     "creator":"Bernard Gagnon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blue-footed_booby_02.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A blue-footed booby standing on red volcanic rock, its bright blue feet visible",
     "caption":"A blue-footed booby on North Seymour, Galápagos.",
     "ratio":1.4973
    }
   ],
   "sources":[
    {
     "id":"darwin-online",
     "label":"Darwin Online, «Darwin's field notes on the Galapagos» (Chancellor & Keynes)",
     "url":"https://darwin-online.org.uk/EditorialIntroductions/Chancellor_Keynes_Galapagos.html",
     "note":"The Beagle was in the Galápagos from 15 September to 20 October 1835; Darwin visited four islands."
    },
    {
     "id":"darwin-1845",
     "label":"Charles Darwin, Journal of Researches, 2nd ed. (1845), ch. XVII",
     "url":"https://darwin-online.org.uk/",
     "note":"Riding tortoises; Lawson could tell a tortoise's island from its shell; the finch 'gradation and diversity of structure' passage."
    },
    {
     "id":"nhm-iguana",
     "label":"Natural History Museum, «Shrinking Galápagos marine iguanas»",
     "url":"https://www.nhm.ac.uk/discover/shrinking-galapagos-marine-iguanas.html",
     "note":"Only lizards that forage in the sea; salt glands, sneezing salt; shrink in El Niño years."
    },
    {
     "id":"wikelski-2000",
     "label":"Wikelski & Thom, Nature 403 (2000) via ScienceNews",
     "url":"https://www.sciencenews.org/article/famine-reveals-incredible-shrinking-iguanas",
     "note":"Marine iguanas shrank by up to 20 per cent of body length during El Niño food shortages, then regrew."
    },
    {
     "id":"natgeo-tortoise",
     "label":"National Geographic, Galápagos tortoise",
     "url":"https://www.nationalgeographic.com/animals/reptiles/facts/galapagos-tortoise",
     "note":"Saddleback shells let the neck reach tall cacti; over 100 years; islands named after the tortoises."
    },
    {
     "id":"galapagos-cormorant",
     "label":"Galápagos Conservancy, flightless cormorant",
     "url":"https://www.galapagos.org/?p=11061",
     "note":"Only flightless cormorant; Fernandina and Isabela only."
    },
    {
     "id":"grant-finches",
     "label":"OpenLearn, Grant & Grant on Daphne Major",
     "url":"https://www.open.edu/openlearn/science-maths-technology/migration/content-section-3.4",
     "note":"1977 drought; medium ground finch population crashed; afterwards average beak size larger."
    },
    {
     "id":"pbs-booby",
     "label":"PBS Nature, Blue-footed booby",
     "url":"https://www.pbs.org/wnet/nature/group/birds/blue-footed-booby-birds",
     "note":"Blue from carotenoids in the fish diet; bluer feet, more mating success; plunge-dives from about 30 m."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  }
 },
 "madagascar":{
  "journey":{
   "id":"isole-evoluzione/madagascar@A2",
   "lessonKey":"isole-evoluzione/madagascar",
   "level":"A2",
   "minutes":20,
   "title":"Madagascar",
   "titleEn":"Madagascar",
   "plainKickers":true,
   "labels":{
    "hook":"Madagascar",
    "practice1":"Pattern",
    "practice2":"Ripasso: il Madagascar"
   },
   "hook":{
    "imageId":"ie-lemure",
    "question":"Secondo te, chi è il parente più stretto dell'uccello elefante, un gigante estinto del Madagascar?",
    "en":"Who do you think is the closest relative of the elephant bird, an extinct giant from Madagascar?",
    "prediction":{
     "options":[{"it":"Lo struzzo dell'Africa","en":"The African ostrich"},{"it":"Il kiwi della Nuova Zelanda","en":"The New Zealand kiwi"},{"it":"Il pinguino","en":"The penguin"}],
     "answer":"The kiwi, from the other side of the Indian Ocean."
    },
    "intro":{
     "it":"Ciao! Oggi visitiamo un'isola che si è staccata da un continente ed è andata per la sua strada.",
     "en":"Hi! Today we visit an island that broke off from a continent and went its own way."
    },
    "warmup":[
     {"it":"l'albero","en":"tree"},
     {"it":"la coda","en":"tail"},
     {"it":"il dito","en":"finger"},
     {"it":"l'uovo","en":"egg"},
     {"it":"la foresta","en":"forest"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This island drifted off with a pattern on board. Let's grab it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what life was like when you were little."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a chameleon the size of a sunflower seed."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il viaggio dell'isola",
     "title":"Un'isola alla deriva",
     "titleEn":"An Island Adrift",
     "blocks":[{"type":"image","imageId":"ie-baobab","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Il Madagascar è la quarta isola più grande del mondo, al largo dell'Africa orientale.","en":"Madagascar is the fourth-largest island in the world, off the coast of East Africa."},{"id":"a2","it":"Chi ci arriva oggi trova un mondo a parte: circa il novanta per cento delle sue piante e dei suoi animali non vive in nessun altro posto.","en":"Anyone who goes there today finds a world apart: about ninety per cent of its plants and animals live nowhere else."},{"id":"a3","it":"Per capire perché, dobbiamo tornare indietro di più di centocinquanta milioni di anni.","en":"To understand why, we have to go back more than a hundred and fifty million years."},{"id":"a4","it":"Allora il Madagascar non era un'isola: era attaccato all'Africa, insieme all'India, dentro un enorme continente chiamato Gondwana.","en":"Back then Madagascar wasn't an island: it was joined to Africa, together with India, inside a huge continent called Gondwana.","gap":{"id":"gp-isole-madagascar-A2","answer":"era","options":["era","è stato","è"]}}]},{"type":"drift","id":"ie2a2-drift","prompt":"Muovi il cursore e guarda il viaggio del Madagascar.","en":"Move the slider and watch Madagascar's journey.","unit":{"it":"milioni di anni fa","en":"million years ago"},"today":{"it":"oggi","en":"today"},"labels":{"africa":"Africa","mad":"Madagascar","india":"India"},"stops":[{"mya":180,"it":"Il Madagascar e l'India sono attaccati all'Africa: un solo grande continente.","en":"Madagascar and India are joined to Africa: one big continent."},{"mya":160,"it":"Il Madagascar e l'India si staccano dall'Africa.","en":"Madagascar and India break away from Africa."},{"mya":88,"it":"L'India parte verso nord. Il Madagascar resta solo.","en":"India heads north. Madagascar is left alone."},{"mya":55,"it":"Una zattera di rami porta i primi lemuri dall'Africa.","en":"A raft of branches brings the first lemurs from Africa."},{"mya":0,"it":"Oggi: un'isola con animali che non vivono in nessun altro posto.","en":"Today: an island with animals that live nowhere else."}],"done":{"it":"Ottantotto milioni di anni da sola: ecco perché è così diversa.","en":"Eighty-eight million years on its own: that's why it's so different."}},{"type":"p","sentences":[{"id":"a5","it":"Circa centosessanta milioni di anni fa il Madagascar e l'India si sono staccati dall'Africa.","en":"About a hundred and sixty million years ago Madagascar and India broke away from Africa."},{"id":"a6","it":"Poi, circa ottantotto milioni di anni fa, anche l'India è partita verso nord, e il Madagascar è rimasto solo in mezzo all'oceano.","en":"Then, about eighty-eight million years ago, India too set off northwards, and Madagascar was left alone in the middle of the ocean."},{"id":"a7","it":"Da allora le piante e gli animali dell'isola hanno seguito una strada tutta loro.","en":"Since then the island's plants and animals have followed a path all of their own."}]},{"type":"p","sentences":[{"id":"a8","it":"Ma i lemuri, gli animali più famosi del Madagascar, sono arrivati più tardi.","en":"But lemurs, Madagascar's most famous animals, arrived later."},{"id":"a9","it":"Probabilmente i loro antenati sono partiti dall'Africa circa cinquanta milioni di anni fa, sopra zattere di alberi e rami che i fiumi portavano fino al mare.","en":"Their ancestors probably set out from Africa around fifty million years ago, on rafts of trees and branches that rivers carried down to the sea."},{"id":"a10","it":"Era un viaggio di centinaia di chilometri, forse di settimane.","en":"It was a journey of hundreds of kilometres, perhaps weeks long."},{"id":"a11","it":"Chi è arrivato vivo ha trovato un'isola senza scimmie e quasi senza rivali.","en":"Those that arrived alive found an island with no monkeys and almost no rivals."}]},{"type":"fox","line":{"expression":"wink","text":"Four hundred kilometres of sea on a pile of branches. I get seasick on a pedalo."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i lemuri",
     "title":"Il regno dei lemuri",
     "titleEn":"The Kingdom of the Lemurs",
     "blocks":[{"type":"image","imageId":"ie-lemure","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Oggi in Madagascar ci sono più di cento specie di lemuri, e vivono solo lì.","en":"Today there are more than a hundred species of lemur in Madagascar, and they live only there."},{"id":"b2","it":"Il più famoso è il lemure dalla coda ad anelli: la sua coda bianca e nera è più lunga del corpo.","en":"The most famous is the ring-tailed lemur: its black and white tail is longer than its body."},{"id":"b3","it":"La mattina questi lemuri si siedono al sole con le braccia aperte, per scaldarsi.","en":"In the morning these lemurs sit in the sun with their arms open, to warm up."},{"id":"b4","it":"E quando due maschi litigano, si sfidano a colpi di puzza: strofinano la coda sulle loro ghiandole e poi la agitano verso il rivale.","en":"And when two males quarrel, they fight with smells: they rub their tails on their scent glands and then wave them at their rival."}]},{"type":"p","sentences":[{"id":"b5","it":"Nelle foreste dell'est vive l'indri, uno dei lemuri più grandi.","en":"In the eastern forests lives the indri, one of the largest lemurs."},{"id":"b6","it":"Non ha quasi coda, e la mattina canta: un canto lungo e triste, che si sente da molto lontano.","en":"It has almost no tail, and in the morning it sings: a long, sad song that can be heard from far away."}]},{"type":"useful","id":"ie2a2-u-pelle","it":"Mi viene la pelle d'oca.","en":"It gives me goosebumps.","when":"When a song really gets to you.","note":"Literally «I get goose skin»."},{"type":"image","imageId":"ie-ayeaye","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b7","it":"Ma il lemure più strano è l'aye-aye, un animale notturno con occhi enormi, orecchie grandi e un dito molto lungo e sottile.","en":"But the strangest lemur is the aye-aye, a nocturnal animal with huge eyes, big ears and a very long, thin finger."},{"id":"b8","it":"Con quel dito bussa sul legno degli alberi e ascolta: dove il legno suona vuoto, forse c'è una larva.","en":"With that finger it knocks on the wood of the trees and listens: where the wood sounds hollow, there might be a grub."},{"id":"b9","it":"Allora rosicchia il legno con i denti e tira fuori la larva con il dito.","en":"Then it gnaws the wood with its teeth and pulls out the grub with its finger."}]},{"type":"tapwood","id":"ie2a2-tap","prompt":"Sei un aye-aye. Bussa sul ramo e ascolta: dove suona vuoto?","en":"You're an aye-aye. Knock on the branch and listen: where does it sound hollow?","spots":6,"full":{"it":"Toc. Pieno.","en":"Knock. Solid."},"empty":{"it":"Toc toc… vuoto! Qui c'è qualcosa.","en":"Knock knock… hollow! There's something here."},"steps":[{"btn":{"it":"Rosicchia il legno","en":"Gnaw the wood"},"it":"Con i denti apri un piccolo buco.","en":"With your teeth you open a little hole."},{"btn":{"it":"Infila il dito","en":"Put your finger in"},"it":"Il dito lungo entra nel buco e prende la larva.","en":"The long finger goes into the hole and grabs the grub."}],"done":{"it":"Una larva! Bussare, ascoltare, rosicchiare: il lavoro del picchio.","en":"A grub! Knock, listen, gnaw: the woodpecker's job."}},{"type":"p","sentences":[{"id":"b10","it":"In Madagascar non ci sono picchi, e l'aye-aye fa il loro lavoro.","en":"There are no woodpeckers in Madagascar, and the aye-aye does their job."},{"id":"b11","it":"I lemuri, però, devono stare attenti al fossa, un predatore che sembra un gatto ma è parente della mangusta.","en":"Lemurs, though, have to watch out for the fossa, a predator that looks like a cat but is related to the mongoose."}]},{"type":"fox","line":{"expression":"wink","text":"Knock knock. Who's there? A primate with a very long finger. Don't open."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'uccello elefante",
     "title":"Giganti e minuscoli",
     "titleEn":"Giants and Tiny Things",
     "blocks":[{"type":"image","imageId":"ie-camaleonte","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Il Madagascar è anche l'isola dei camaleonti: qui vive quasi la metà delle specie del mondo.","en":"Madagascar is also the island of chameleons: almost half the world's species live here."},{"id":"c2","it":"Alcuni sono lunghi come un gatto, altri sono così piccoli che stanno sulla punta di un dito.","en":"Some are as long as a cat, others are so small they fit on a fingertip."},{"id":"c3","it":"Anche gli alberi sono speciali: delle otto specie di baobab, sei crescono solo qui, e conservano l'acqua dentro il tronco.","en":"The trees are special too: of the eight species of baobab, six grow only here, and they store water inside their trunks."}]},{"type":"p","sentences":[{"id":"c4","it":"Fino a circa mille anni fa, però, nelle foreste camminava un gigante: l'uccello elefante.","en":"Until about a thousand years ago, though, a giant walked in the forests: the elephant bird."},{"id":"c5","it":"Era alto fino a tre metri e poteva pesare più di seicento chili: è il più grande uccello mai esistito.","en":"It was up to three metres tall and could weigh more than six hundred kilos: it's the biggest bird that ever lived."},{"id":"c6","it":"Non volava, e deponeva uova enormi, lunghe più di trenta centimetri.","en":"It couldn't fly, and it laid enormous eggs, more than thirty centimetres long."}]},{"type":"scale","id":"ie2a2-scale","prompt":"Quante uova di gallina ci vogliono per fare un uovo di uccello elefante? Metti le uova sulla bilancia.","en":"How many hen's eggs does it take to make one elephant-bird egg? Put the eggs on the scales.","target":150,"tol":12,"ostrich":21,"big":{"it":"un uovo di uccello elefante","en":"one elephant-bird egg"},"hen":{"it":"uova di gallina","en":"hen's eggs","one":"uovo di gallina"},"ost":{"it":"uova di struzzo","en":"ostrich eggs","one":"uovo di struzzo"},"btns":{"hen":{"it":"+10 uova di gallina","en":"+10 hen's eggs"},"ost":{"it":"+1 uovo di struzzo","en":"+1 ostrich egg"},"less":{"it":"Togli","en":"Take some off"},"reset":{"it":"Ricomincia","en":"Start again"}},"low":{"it":"Ancora troppo leggero.","en":"Still too light."},"high":{"it":"Troppe! Togli qualche uovo.","en":"Too many! Take some eggs off."},"done":{"it":"In equilibrio! Circa centocinquanta uova di gallina, o sette di struzzo.","en":"Balanced! About a hundred and fifty hen's eggs, or seven ostrich eggs."}},{"type":"image","imageId":"ie-uovo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c7","it":"Nei musei di oggi ci sono ancora alcune di queste uova, intere.","en":"Some of these eggs are still in museums today, whole."},{"id":"c8","it":"E il parente più stretto dell'uccello elefante?","en":"And the elephant bird's closest relative?"},{"id":"c9","it":"Non è lo struzzo dell'Africa, come pensavano tutti, ma il piccolo kiwi della Nuova Zelanda, dall'altra parte dell'oceano.","en":"It isn't the African ostrich, as everyone thought, but the little kiwi of New Zealand, on the other side of the ocean."},{"id":"c10","it":"Come è possibile? Forse i loro antenati volavano, e hanno perso le ali solo dopo, ognuno sulla sua isola.","en":"How is that possible? Perhaps their ancestors could fly, and lost their wings only later, each on its own island."}]},{"type":"p","sentences":[{"id":"c11","it":"E perché l'uccello elefante è scomparso?","en":"And why did the elephant bird disappear?"},{"id":"c12","it":"Probabilmente per colpa di più cose insieme: il clima cambiava, le foreste diminuivano, e gli esseri umani, arrivati sull'isola, cacciavano questi uccelli e raccoglievano le loro uova.","en":"Probably because of several things together: the climate was changing, the forests were shrinking, and humans, who had reached the island, hunted these birds and collected their eggs."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: the kiwi. Same family, very different hat size."}}]
    }
   ],
   "annotations":{
    "ascolta":{
     "lemma":"ascoltare",
     "en":"listens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "suona":{
     "lemma":"suonare",
     "en":"sounds",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "puzza":{
     "lemma":"puzza",
     "en":"stink, bad smell (a colpi di puzza = with stink attacks)",
     "pos":"noun",
     "infl":"feminine singular"
    }
   },
   "phrases":[
    {
     "it":"un mondo a parte",
     "en":"a world apart"
    },
    {
     "it":"a colpi di",
     "en":"by means of, with blows of"
    },
    {
     "it":"la pelle d'oca",
     "en":"goosebumps"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g14",
    "title":"Era attaccato, camminava: l'imperfetto",
    "titleEn":"It was joined, it walked: the imperfetto",
    "slides":[
     {"tab":"1","title":"How things were, long ago","sub":"era un'isola, camminava nelle foreste, deponeva uova enormi","columns":[{"head":"-are → -ava","accent":true,"rows":[{"left":"camminare","it":"cammin{ava}"},{"left":"volare","it":"vol{ava}"}]},{"head":"-ere → -eva","rows":[{"left":"deporre","it":"depon{eva}"},{"left":"potere","it":"pot{eva}"}]},{"head":"essere","rows":[{"left":"lui / lei","it":"{era}"},{"left":"loro","it":"{erano}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie2a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie2a2-pic",
     "kind":"pickimg",
     "tags":["vocab:uovo","vocab:albero"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'uovo","en":"the egg","options":[{"pic":"🥚","ok":true,"label":"egg"},{"pic":"🎈","label":"balloon"},{"pic":"🧱","label":"brick"},{"pic":"🍕","label":"pizza"}]},{"it":"l'albero","en":"the tree","options":[{"pic":"🌳","ok":true,"label":"tree"},{"pic":"🚗","label":"car"},{"pic":"🐟","label":"fish"},{"pic":"🎸","label":"guitar"}]},{"it":"il dito","en":"the finger","options":[{"pic":"☝️","ok":true,"label":"finger"},{"pic":"👂","label":"ear"},{"pic":"👟","label":"shoe"},{"pic":"🌽","label":"corn"}]},{"it":"la larva","en":"the grub","options":[{"pic":"🐛","ok":true,"label":"grub"},{"pic":"🦋","label":"butterfly"},{"pic":"🔑","label":"key"},{"pic":"🕯️","label":"candle"}]}]
    },
    {
     "id":"ie2a2-lines",
     "kind":"lines",
     "tags":["vocab:zattera","vocab:larva"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la zattera","en":"raft"},{"it":"il tronco","en":"trunk"},{"it":"la ghiandola","en":"gland"},{"it":"il predatore","en":"predator"},{"it":"deporre","en":"to lay (an egg)"}]
    },
    {
     "id":"ie2a2-tr",
     "kind":"transform",
     "tags":["grammar:g14"],
     "hint":"For how things were: -ava, -eva; essere → era.",
     "explain":"era, camminava, deponeva: the imperfetto.",
     "prompt":"Da oggi a tanto tempo fa: scegli l'imperfetto.",
     "en":"From today to long ago: choose the imperfetto.",
     "items":[{"from":{"it":"Oggi il Madagascar è un'isola.","en":"Today Madagascar is an island."},"before":"Duecento milioni di anni fa il Madagascar ","after":" attaccato all'Africa.","options":["era","è","erano"],"answer":"era","en":"Two hundred million years ago Madagascar was joined to Africa."},{"from":{"it":"Oggi l'uccello elefante non c'è più.","en":"Today the elephant bird is gone."},"before":"Mille anni fa l'uccello elefante ","after":" nelle foreste.","options":["camminava","cammina","camminavano"],"answer":"camminava","en":"A thousand years ago the elephant bird walked in the forests."},{"from":{"it":"Oggi non ci sono uova di uccello elefante nelle foreste.","en":"Today there are no elephant-bird eggs in the forests."},"before":"Allora le femmine ","after":" uova enormi.","options":["deponevano","deponeva","depongono"],"answer":"deponevano","en":"Back then the females laid enormous eggs."}]
    },
    {
     "id":"ie2a2-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non vive in Madagascar?",
     "en":"Which animal doesn't live in Madagascar?",
     "odd":2,
     "items":[{"it":"il lemure","en":"the lemur","pic":"🌳"},{"it":"il camaleonte","en":"the chameleon","pic":"🦎"},{"it":"il picchio","en":"the woodpecker","pic":"🪶"},{"it":"il fossa","en":"the fossa","pic":"🐾"}],
     "why":{"it":"In Madagascar non ci sono picchi: c'è l'aye-aye.","en":"There are no woodpeckers in Madagascar: there's the aye-aye."}
    },
    {
     "id":"ie2a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Il Madagascar è rimasto solo circa ottantotto milioni di anni fa.","In Madagascar ci sono più di cento specie di lemuri.","Delle otto specie di baobab, sei crescono solo lì."],
     "questions":[{"q":{"it":"Quando è rimasto solo il Madagascar?","en":"When was Madagascar left alone?"},"opts":[{"it":"circa ottantotto milioni di anni fa","en":"about 88 million years ago","ok":true},{"it":"circa ottomila anni fa","en":"about 8,000 years ago"},{"it":"circa ottocento anni fa","en":"about 800 years ago"}]},{"q":{"it":"Quante specie di lemuri ci sono?","en":"How many lemur species are there?"},"opts":[{"it":"più di cento","en":"more than 100","ok":true},{"it":"dieci","en":"ten"},{"it":"due","en":"two"}]},{"q":{"it":"Quante specie di baobab crescono solo in Madagascar?","en":"How many baobab species grow only in Madagascar?"},"opts":[{"it":"sei","en":"six","ok":true},{"it":"otto","en":"eight"},{"it":"una","en":"one"}]}]
    },
    {
     "id":"ie2a2-chat",
     "kind":"chat",
     "tags":["grammar:g14","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ie2a2-chat","turns":[{"fox":{"it":"Guarda quest'uovo! Com'era l'uccello elefante?","en":"Look at this egg! What was the elephant bird like?"},"pick":{"before":"","after":" alto fino a tre metri.","words":[{"it":"Era"},{"it":"È","reply":{"it":"È? Ma non esiste più da mille anni!","en":"Is? But it hasn't existed for a thousand years!"}},{"it":"Erano","reply":{"it":"Un uccello solo: era.","en":"Just one bird: era."}}],"en":"It was up to three metres tall."}},{"fox":{"it":"E volava?","en":"And did it fly?"},"pick":{"before":"No, non ","after":": camminava nelle foreste.","words":[{"it":"volava"},{"it":"vola","reply":{"it":"Oggi non vola di sicuro: è estinto.","en":"It certainly doesn't fly today: it's extinct."}},{"it":"volavano","reply":{"it":"Parliamo di un solo uccello: volava.","en":"We're talking about one bird: volava."}}],"en":"No, it didn't fly: it walked in the forests."}},{"fox":{"it":"Ultima domanda: sai chi è suo cugino?","en":"Last question: do you know who its cousin is?"},"pick":{"before":"È ","after":".","words":[{"it":"il kiwi"},{"it":"lo struzzo","reply":{"it":"Lo pensavano tutti. Ma il DNA dice un'altra cosa.","en":"Everyone thought so. But the DNA says something else."}},{"it":"il pinguino","reply":{"it":"Il pinguino? Quello nuota, non cammina nelle foreste.","en":"The penguin? That one swims, it doesn't walk in forests."}}],"en":"It's the kiwi."}}],"end":{"it":"Un uovo come centocinquanta uova di gallina. Che frittata!","en":"An egg like a hundred and fifty hen's eggs. What an omelette!"}}
    },
    {
     "id":"ie2a2-build",
     "kind":"build",
     "tags":["grammar:g14"],
     "hint":"L'aye-aye…",
     "explain":"",
     "en":"The aye-aye knocked on the wood and listened.",
     "tiles":["L'aye-aye","bussava","sul","legno","e","ascoltava"],
     "extra":["bussa"]
    },
    {
     "id":"ie2a2-translate",
     "kind":"vocab",
     "tags":["vocab:uovo","vocab:dito"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🥚","en":"the egg","answer":"l'uovo","alt":["uovo"]},{"pic":"☝️","en":"the finger","answer":"il dito","alt":["dito"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Com'era la tua vita quando eri piccolo o piccola?",
    "en":"What was your life like when you were little?",
    "hints":["Describe how things were: dove abitavi, che cosa facevi, che cosa c'era. Use the imperfetto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"abitavo","en":"I lived"},
     {"group":"Dove","it":"c'era","en":"there was"},
     {"group":"Che cosa facevo","it":"giocavo","en":"I played"},
     {"group":"Che cosa facevo","it":"andavo a scuola","en":"I went to school"},
     {"group":"Com'era","it":"era grande","en":"it was big"},
     {"group":"Com'era","it":"avevo paura di","en":"I was afraid of"}
    ],
    "frames":[
     {"it":"Quando ero piccolo, abitavo ___.","en":"When I was little, I lived …","options":[["in campagna","in città","vicino al mare"]]},
     {"it":"Vicino a casa c'era ___.","en":"Near home there was …","options":[["un grande albero","un parco","un fiume"]]},
     {"it":"La mattina ___.","en":"In the morning …","options":[["andavo a scuola a piedi","giocavo in giardino","dormivo fino a tardi"]]}
    ],
    "starter":"Quando ero piccolo…",
    "minWords":15,
    "lessonWords":["era","c'era","abitavo","andavo","albero","piccolo"],
    "example":"Quando ero piccola abitavo in campagna. Vicino a casa c'era un grande albero, e la mattina andavo a scuola in bici.",
    "speaking":{
     "it":"Racconta la tua infanzia a voce.",
     "en":"Talk about your childhood out loud."
    },
    "blocks":[
     {"type":"words","id":"ie2a2-words"},
     {"type":"exercise","ex":{"id":"ie2a2-y-build","kind":"build","tags":["grammar:g14"],"hint":"L'uccello elefante…","explain":"","en":"The elephant bird was three metres tall.","tiles":["L'uccello","elefante","era","alto","tre","metri"],"extra":["è"]}}
    ]
   },
   "funFact":{
    "title":"Un camaleonte come un seme",
    "titleEn":"A chameleon like a seed",
    "fact":"Nel nord del Madagascar vive Brookesia nana: il maschio è lungo tredici millimetri e mezzo, senza la coda. Forse è il rettile più piccolo del mondo.",
    "factEn":"Brookesia nana lives in northern Madagascar: the male is thirteen and a half millimetres long, not counting the tail. It may be the smallest reptile in the world.",
    "sourceIds":["glaw-2021"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-camaleonte"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Madagascar",
    "era":"160 milioni di anni fa – oggi"
   },
   "images":[
    {
     "id":"ie-lemure",
     "src":"images/ie-lemure-e7c861.avif",
     "title":"Ring-tailed lemur (Lemur catta) in tree.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ring-tailed_lemur_(Lemur_catta)_in_tree.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A ring-tailed lemur with orange eyes peering round a tree trunk",
     "caption":"A ring-tailed lemur in southern Madagascar.",
     "ratio":1.2017
    },
    {
     "id":"ie-baobab",
     "src":"images/ie-baobab-7d56d7.avif",
     "title":"Avenue of the Baobabs, central axis.jpg",
     "creator":"NP023",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Avenue_of_the_Baobabs,_central_axis.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A red dirt road lined with tall Grandidier's baobabs under a blue sky",
     "caption":"The Avenue of the Baobabs near Morondava.",
     "ratio":1.4989
    },
    {
     "id":"ie-ayeaye",
     "src":"images/ie-ayeaye-8057e4.avif",
     "title":"Wild aye aye.jpg",
     "creator":"nomis-simon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Wild_aye_aye.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"An aye-aye with huge eyes and large ears clinging to a branch at night",
     "caption":"An aye-aye in the forest at night.",
     "ratio":1.4989
    },
    {
     "id":"ie-camaleonte",
     "src":"images/ie-camaleonte-353a8d.avif",
     "title":"Panther chameleon (Furcifer pardalis) male Nosy Be.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A bright green panther chameleon walking along a thin branch",
     "caption":"A panther chameleon on Nosy Be, Madagascar.",
     "ratio":1.4989
    },
    {
     "id":"ie-uovo",
     "src":"images/ie-uovo-1ef0c8.avif",
     "title":"Mus Nat Hist Nat 25022013 Aepyornis egg.jpg",
     "creator":"Vassil",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mus_Nat_Hist_Nat_25022013_Aepyornis_egg.jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A huge pale elephant-bird egg on a stand against a black background",
     "caption":"An elephant-bird egg in the Paris natural history museum.",
     "ratio":1.2153
    }
   ],
   "sources":[
    {
     "id":"berkeley-madagascar",
     "label":"UC Berkeley, Understanding Evolution: Madagascar",
     "url":"https://evolution.berkeley.edu/evolibrary/news/091001_madagascar",
     "note":"Madagascar split with India from Africa, then from India; on its own for about 88 million years."
    },
    {
     "id":"wiki-fauna",
     "label":"Wildlife of Madagascar (overview)",
     "url":"https://en.wikipedia.org/wiki/Wildlife_of_Madagascar",
     "note":"About 90% of species endemic; isolated about 88 million years; fourth-largest island."
    },
    {
     "id":"duke-lemurs",
     "label":"Duke Lemur Center, aye-aye and lemur facts",
     "url":"https://lemur.duke.edu/discover/meet-the-lemurs/aye-aye",
     "note":"More than 100 lemur species; aye-aye's thin middle finger, percussive foraging."
    },
    {
     "id":"pbs-lemur",
     "label":"PBS Nature, Lemurs",
     "url":"https://www.pbs.org/wnet/nature/group/mammals/lemur",
     "note":"Ancestors rafted from Africa across the Mozambique Channel about 50 million years ago."
    },
    {
     "id":"pbs-ayeaye",
     "label":"PBS Nature, Aye-aye",
     "url":"https://www.pbs.org/wnet/nature/blog/inside-nature-featured-creature-aye-aye",
     "note":"No woodpeckers in Madagascar; the aye-aye fills that niche."
    },
    {
     "id":"guinness-vorombe",
     "label":"Guinness World Records, largest bird ever (Vorombe titan)",
     "url":"https://guinnessworldrecords.com/world-records/largest-bird-ever",
     "note":"Up to 3 m tall and up to 860 kg; extinct about 1,000 years ago."
    },
    {
     "id":"guinness-egg",
     "label":"Guinness World Records, largest bird egg ever",
     "url":"https://www.guinnessworldrecords.com/world-records/70945-largest-egg-from-a-bird",
     "note":"Up to 33 cm long, 8.5 litres: about seven ostrich eggs or 150–180 hen's eggs."
    },
    {
     "id":"mitchell-2014",
     "label":"Mitchell et al., Science (2014): elephant birds and kiwi",
     "url":"https://www.science.org/doi/10.1126/science.1251981",
     "note":"Ancient DNA shows the elephant birds' closest relatives are the kiwi of New Zealand."
    },
    {
     "id":"baobab-2024",
     "label":"CNN on Wan et al., Nature (2024): baobab origins",
     "url":"https://amp.cnn.com/cnn/2024/06/24/science/baobab-tree-origin-study-scn-spc",
     "note":"Eight baobab species; six in Madagascar."
    },
    {
     "id":"glaw-2021",
     "label":"Glaw et al., Scientific Reports (2021): Brookesia nana",
     "url":"https://www.nature.com/articles/s41598-020-80955-1",
     "note":"Male snout–vent length 13.5 mm; possibly the smallest reptile."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  },
  "journeyA1":{
   "id":"isole-evoluzione/madagascar@A1",
   "lessonKey":"isole-evoluzione/madagascar",
   "level":"A1",
   "minutes":15,
   "title":"Madagascar",
   "titleEn":"Madagascar",
   "plainKickers":true,
   "labels":{
    "hook":"Madagascar",
    "practice1":"Pattern",
    "practice2":"Ripasso: il Madagascar"
   },
   "hook":{
    "imageId":"ie-lemure",
    "question":"Chi è il parente più vicino dell'uccello elefante del Madagascar?",
    "en":"Who is the closest relative of Madagascar's elephant bird?",
    "prediction":{
     "options":[{"it":"Lo struzzo","en":"The ostrich"},{"it":"Il kiwi","en":"The kiwi"},{"it":"La gallina","en":"The hen"}],
     "answer":"The kiwi, a little bird from New Zealand."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo in Madagascar, un'isola vicino all'Africa.",
     "en":"Hi! Today we're going to Madagascar, an island near Africa."
    },
    "warmup":[
     {"it":"l'albero","en":"tree"},
     {"it":"la coda","en":"tail"},
     {"it":"il dito","en":"finger"},
     {"it":"l'uovo","en":"egg"},
     {"it":"il legno","en":"wood"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This island floated off with a pattern on board. Let's grab it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you do in the evening, and at night."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a chameleon the size of a sunflower seed."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il viaggio dell'isola",
     "title":"Un'isola alla deriva",
     "titleEn":"An Island Adrift",
     "blocks":[{"type":"image","imageId":"ie-baobab","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Il Madagascar è un'isola molto grande, vicino all'Africa.","en":"Madagascar is a very big island, near Africa."},{"id":"a2","it":"È più grande dell'Italia, e ha foreste, deserti e montagne.","en":"It's bigger than Italy, and it has forests, deserts and mountains."},{"id":"a3","it":"Qui ci sono piante e animali speciali: quasi tutti vivono solo qui.","en":"Here there are special plants and animals: almost all of them live only here.","gap":{"id":"gp-isole-madagascar-A1","answer":"vivono","options":["vivono","vive","vivete"]}},{"id":"a4","it":"Perché? La storia comincia tanti milioni di anni fa.","en":"Why? The story begins many millions of years ago."},{"id":"a5","it":"Allora il Madagascar è attaccato all'Africa e all'India.","en":"Back then Madagascar is joined to Africa and India."}]},{"type":"drift","id":"ie2a1-drift","prompt":"Muovi il cursore e guarda il viaggio del Madagascar.","en":"Move the slider and watch Madagascar's journey.","unit":{"it":"milioni di anni fa","en":"million years ago"},"today":{"it":"oggi","en":"today"},"labels":{"africa":"Africa","mad":"Madagascar","india":"India"},"stops":[{"mya":180,"it":"Il Madagascar e l'India sono attaccati all'Africa.","en":"Madagascar and India are joined to Africa."},{"mya":160,"it":"Il Madagascar e l'India si staccano dall'Africa.","en":"Madagascar and India break away from Africa."},{"mya":88,"it":"L'India parte verso nord. Il Madagascar resta solo.","en":"India heads north. Madagascar is left alone."},{"mya":55,"it":"Una zattera di rami porta i primi lemuri dall'Africa.","en":"A raft of branches brings the first lemurs from Africa."},{"mya":0,"it":"Oggi: un'isola con animali che non vivono in nessun altro posto.","en":"Today: an island with animals that live nowhere else."}],"done":{"it":"Ottantotto milioni di anni da sola: ecco perché è così diversa.","en":"Eighty-eight million years on its own: that's why it's so different."}},{"type":"p","sentences":[{"id":"a6","it":"Poi il Madagascar e l'India si staccano dall'Africa.","en":"Then Madagascar and India break away from Africa."},{"id":"a7","it":"Dopo tanto tempo anche l'India va via, verso nord.","en":"After a long time India leaves too, heading north."},{"id":"a8","it":"Il Madagascar resta solo, in mezzo al mare, per ottantotto milioni di anni.","en":"Madagascar stays alone, in the middle of the sea, for eighty-eight million years."}]},{"type":"p","sentences":[{"id":"a9","it":"I lemuri arrivano dopo, dall'Africa.","en":"The lemurs arrive later, from Africa."},{"id":"a10","it":"Come? Forse sopra una zattera di alberi e rami, nel mare.","en":"How? Maybe on a raft of trees and branches, at sea."},{"id":"a11","it":"È un viaggio lungo e pericoloso!","en":"It's a long and dangerous journey!"},{"id":"a12","it":"Sull'isola non ci sono scimmie, e i lemuri trovano tanto spazio.","en":"There are no monkeys on the island, and the lemurs find lots of room."}]},{"type":"fox","line":{"expression":"wink","text":"Crossing the sea on a pile of branches. Brave, or just very lost."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · i lemuri",
     "title":"Il regno dei lemuri",
     "titleEn":"The Kingdom of the Lemurs",
     "blocks":[{"type":"image","imageId":"ie-lemure","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Oggi in Madagascar ci sono più di cento specie di lemuri.","en":"Today there are more than a hundred species of lemur in Madagascar."},{"id":"b2","it":"Il lemure più famoso ha una coda lunga, bianca e nera.","en":"The most famous lemur has a long black and white tail."},{"id":"b3","it":"La mattina i lemuri prendono il sole, con le braccia aperte.","en":"In the morning the lemurs sunbathe, with their arms open."},{"id":"b4","it":"L'indri è un lemure grande. La mattina canta, e il suo canto si sente da lontano.","en":"The indri is a big lemur. In the morning it sings, and its song can be heard from far away."}]},{"type":"useful","id":"ie2a1-u-pelle","it":"Mi viene la pelle d'oca.","en":"It gives me goosebumps.","when":"When a song really gets to you.","note":"Literally «I get goose skin»."},{"type":"image","imageId":"ie-ayeaye","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b5","it":"L'aye-aye è un lemure strano. Dorme di giorno e la notte cerca il cibo.","en":"The aye-aye is a strange lemur. It sleeps by day and looks for food at night."},{"id":"b6","it":"Ha occhi grandi, orecchie grandi e un dito lungo e sottile.","en":"It has big eyes, big ears and a long, thin finger."},{"id":"b7","it":"Con il dito bussa sul legno: toc, toc. Poi ascolta.","en":"With its finger it knocks on the wood: knock, knock. Then it listens."},{"id":"b8","it":"Dove il legno suona vuoto, c'è una larva.","en":"Where the wood sounds hollow, there's a grub."}]},{"type":"tapwood","id":"ie2a1-tap","prompt":"Sei un aye-aye. Bussa sul ramo e ascolta: dove suona vuoto?","en":"You're an aye-aye. Knock on the branch and listen: where does it sound hollow?","spots":6,"full":{"it":"Toc. Pieno.","en":"Knock. Solid."},"empty":{"it":"Toc toc… vuoto! Qui c'è qualcosa.","en":"Knock knock… hollow! There's something here."},"steps":[{"btn":{"it":"Rosicchia il legno","en":"Gnaw the wood"},"it":"Con i denti apri un piccolo buco.","en":"With your teeth you open a little hole."},{"btn":{"it":"Infila il dito","en":"Put your finger in"},"it":"Il dito lungo entra nel buco e prende la larva.","en":"The long finger goes into the hole and grabs the grub."}],"done":{"it":"Una larva! Bussare, ascoltare, rosicchiare: il lavoro del picchio.","en":"A grub! Knock, listen, gnaw: the woodpecker's job."}},{"type":"p","sentences":[{"id":"b9","it":"L'aye-aye apre il legno con i denti e prende la larva con il dito.","en":"The aye-aye opens the wood with its teeth and takes the grub with its finger."},{"id":"b10","it":"In Madagascar non ci sono i picchi: l'aye-aye fa il loro lavoro.","en":"There are no woodpeckers in Madagascar: the aye-aye does their job."}]},{"type":"fox","line":{"expression":"wink","text":"Knock knock. Who's there? An aye-aye. Don't open."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'uccello elefante",
     "title":"Giganti e minuscoli",
     "titleEn":"Giants and Tiny Things",
     "blocks":[{"type":"image","imageId":"ie-camaleonte","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"In Madagascar vivono tanti camaleonti: quasi la metà dei camaleonti del mondo!","en":"Lots of chameleons live in Madagascar: almost half the chameleons in the world!"},{"id":"c2","it":"Cambiano colore e hanno una lingua lunghissima. Alcuni sono piccolissimi: stanno sulla punta di un dito!","en":"They change colour and have a very long tongue. Some are tiny: they fit on a fingertip!"},{"id":"c3","it":"Ci sono anche alberi strani, i baobab. Il tronco è grosso e dentro c'è l'acqua.","en":"There are strange trees too, the baobabs. The trunk is thick and there's water inside."}]},{"type":"p","sentences":[{"id":"c4","it":"Tanto tempo fa, qui vive anche un uccello enorme: l'uccello elefante.","en":"Long ago, an enormous bird lives here too: the elephant bird."},{"id":"c5","it":"È alto tre metri e pesa più di seicento chili. Non vola.","en":"It's three metres tall and weighs more than six hundred kilos. It doesn't fly."},{"id":"c6","it":"Le sue uova sono lunghe più di trenta centimetri: sono le uova più grandi del mondo!","en":"Its eggs are more than thirty centimetres long: they're the biggest eggs in the world!"}]},{"type":"scale","id":"ie2a1-scale","prompt":"Quante uova di gallina ci vogliono per fare un uovo di uccello elefante? Metti le uova sulla bilancia.","en":"How many hen's eggs does it take to make one elephant-bird egg? Put the eggs on the scales.","target":150,"tol":12,"ostrich":21,"big":{"it":"un uovo di uccello elefante","en":"one elephant-bird egg"},"hen":{"it":"uova di gallina","en":"hen's eggs","one":"uovo di gallina"},"ost":{"it":"uova di struzzo","en":"ostrich eggs","one":"uovo di struzzo"},"btns":{"hen":{"it":"+10 uova di gallina","en":"+10 hen's eggs"},"ost":{"it":"+1 uovo di struzzo","en":"+1 ostrich egg"},"less":{"it":"Togli","en":"Take some off"},"reset":{"it":"Ricomincia","en":"Start again"}},"low":{"it":"Ancora troppo leggero.","en":"Still too light."},"high":{"it":"Troppe! Togli qualche uovo.","en":"Too many! Take some eggs off."},"done":{"it":"In equilibrio! Circa centocinquanta uova di gallina, o sette di struzzo.","en":"Balanced! About a hundred and fifty hen's eggs, or seven ostrich eggs."}},{"type":"image","imageId":"ie-uovo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c7","it":"L'uccello elefante non c'è più da circa mille anni.","en":"The elephant bird has been gone for about a thousand years."},{"id":"c8","it":"Perché? Forse cambia il clima. Forse le persone cacciano gli uccelli e prendono le uova.","en":"Why? Maybe the climate changes. Maybe people hunt the birds and take the eggs."},{"id":"c9","it":"Il suo parente più vicino non è lo struzzo.","en":"Its closest relative isn't the ostrich."},{"id":"c10","it":"È il kiwi, un piccolo uccello della Nuova Zelanda!","en":"It's the kiwi, a little bird from New Zealand!"}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: the kiwi. Same family, very different hat size."}}]
    }
   ],
   "annotations":{
    "ascolta":{
     "lemma":"ascoltare",
     "en":"listens",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "suona":{
     "lemma":"suonare",
     "en":"sounds",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"they find",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    }
   },
   "phrases":[
    {
     "it":"in mezzo al mare",
     "en":"in the middle of the sea"
    },
    {
     "it":"da lontano",
     "en":"from far away"
    },
    {
     "it":"la pelle d'oca",
     "en":"goosebumps"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g04",
    "title":"Vive, dorme, sente: i verbi in -ere e -ire",
    "titleEn":"Lives, sleeps, hears: -ere and -ire verbs",
    "slides":[
     {"tab":"1","title":"Present tense endings","sub":"-ere: -o, -i, -e, -iamo, -ete, -ono. -ire: -o, -i, -e, -iamo, -ite, -ono.","columns":[{"head":"vivere","accent":true,"rows":[{"left":"io","it":"viv{o}"},{"left":"lui / lei","it":"viv{e}"},{"left":"loro","it":"viv{ono}"}]},{"head":"dormire","rows":[{"left":"io","it":"dorm{o}"},{"left":"lui / lei","it":"dorm{e}"},{"left":"loro","it":"dorm{ono}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie2a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g04"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie2a1-pic",
     "kind":"pickimg",
     "tags":["vocab:uovo","vocab:albero"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'uovo","en":"the egg","options":[{"pic":"🥚","ok":true,"label":"egg"},{"pic":"🎈","label":"balloon"},{"pic":"🧱","label":"brick"},{"pic":"🍕","label":"pizza"}]},{"it":"l'albero","en":"the tree","options":[{"pic":"🌳","ok":true,"label":"tree"},{"pic":"🚗","label":"car"},{"pic":"🐟","label":"fish"},{"pic":"🎸","label":"guitar"}]},{"it":"il dito","en":"the finger","options":[{"pic":"☝️","ok":true,"label":"finger"},{"pic":"👂","label":"ear"},{"pic":"👟","label":"shoe"},{"pic":"🌽","label":"corn"}]},{"it":"gli occhi","en":"the eyes","options":[{"pic":"👀","ok":true,"label":"eyes"},{"pic":"👃","label":"nose"},{"pic":"🧢","label":"cap"},{"pic":"📚","label":"books"}]}]
    },
    {
     "id":"ie2a1-lines",
     "kind":"lines",
     "tags":["vocab:coda","vocab:legno"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la coda","en":"tail"},{"it":"il legno","en":"wood"},{"it":"la larva","en":"grub"},{"it":"il canto","en":"song"},{"it":"la zattera","en":"raft"}]
    },
    {
     "id":"ie2a1-conj",
     "kind":"conj",
     "tags":["grammar:g04"],
     "hint":"-ere: -o, -i, -e. -ire: -o, -i, -e.",
     "explain":"vivo, vivi, vive; dormo, dormi, dorme",
     "prompt":"Completa i verbi.",
     "en":"Complete the verbs.",
     "verb":{"it":"verbi in -ere e -ire","en":"-ere and -ire verbs"},
     "rows":[{"p":"io (vivere)","a":"vivo"},{"p":"lui (dormire)","a":"dorme"},{"p":"tu (sentire)","a":"senti"},{"p":"loro (vivere)","a":"vivono"}]
    },
    {
     "id":"ie2a1-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non vive in Madagascar?",
     "en":"Which animal doesn't live in Madagascar?",
     "odd":2,
     "items":[{"it":"il lemure","en":"the lemur","pic":"🌳"},{"it":"il camaleonte","en":"the chameleon","pic":"🦎"},{"it":"il picchio","en":"the woodpecker","pic":"🪶"},{"it":"l'aye-aye","en":"the aye-aye","pic":"🌙"}],
     "why":{"it":"In Madagascar non ci sono picchi.","en":"There are no woodpeckers in Madagascar."}
    },
    {
     "id":"ie2a1-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["L'uccello elefante è alto tre metri.","Pesa più di seicento chili.","Le sue uova sono lunghe più di trenta centimetri."],
     "questions":[{"q":{"it":"Quanto è alto?","en":"How tall is it?"},"opts":[{"it":"tre metri","en":"three metres","ok":true},{"it":"tre centimetri","en":"three centimetres"},{"it":"trenta metri","en":"thirty metres"}]},{"q":{"it":"Quanto pesa?","en":"How much does it weigh?"},"opts":[{"it":"più di seicento chili","en":"more than 600 kilos","ok":true},{"it":"sei chili","en":"six kilos"},{"it":"sessanta chili","en":"sixty kilos"}]},{"q":{"it":"Quanto sono lunghe le uova?","en":"How long are the eggs?"},"opts":[{"it":"più di trenta centimetri","en":"more than 30 cm","ok":true},{"it":"tre centimetri","en":"three centimetres"},{"it":"tre metri","en":"three metres"}]}]
    },
    {
     "id":"ie2a1-chat",
     "kind":"chat",
     "tags":["grammar:g04","story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ie2a1-chat","turns":[{"fox":{"it":"Ciao! Di giorno l'aye-aye che cosa fa?","en":"Hi! What does the aye-aye do during the day?"},"pick":{"before":"","after":" su un albero.","words":[{"it":"Dorme"},{"it":"Dormo","reply":{"it":"Dormo io? No, parliamo dell'aye-aye: dorme.","en":"I sleep? No, we're talking about the aye-aye: dorme."}},{"it":"Dormono","reply":{"it":"Un aye-aye solo: dorme.","en":"Just one aye-aye: dorme."}}],"en":"It sleeps in a tree."}},{"fox":{"it":"E di notte?","en":"And at night?"},"pick":{"before":"Bussa sul legno e ","after":" un rumore.","words":[{"it":"sente"},{"it":"senti","reply":{"it":"Senti tu? No, sente lui.","en":"You hear? No, he hears: sente."}},{"it":"sentono","reply":{"it":"Uno solo: sente.","en":"Just one: sente."}}],"en":"It knocks on the wood and hears a noise."}},{"fox":{"it":"Guarda quell'albero! Che cosa vedi?","en":"Look at that tree! What do you see?"},"pick":{"before":"","after":" un lemure con la coda lunga.","words":[{"it":"Vedo"},{"it":"Vede","reply":{"it":"Vede lui? Ma io chiedo a te: vedo.","en":"He sees? But I'm asking you: vedo."}},{"it":"Vedi","reply":{"it":"Vedi tu… quindi: io vedo!","en":"You see… so: I see, vedo!"}}],"en":"I see a lemur with a long tail."}}],"end":{"it":"Dorme, sente, vedo: tre verbi in -ere e -ire. Ottimo!","en":"Sleeps, hears, I see: three -ere and -ire verbs. Excellent!"}}
    },
    {
     "id":"ie2a1-translate",
     "kind":"vocab",
     "tags":["vocab:uovo","vocab:coda"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🥚","en":"the egg","answer":"l'uovo","alt":["uovo"]},{"pic":"🌳","en":"the tree","answer":"l'albero","alt":["albero"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa fai la sera? E la notte?",
    "en":"What do you do in the evening? And at night?",
    "hints":["Use -ere and -ire verbs: leggo, scrivo, dormo, sento.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La sera","it":"leggo","en":"I read"},
     {"group":"La sera","it":"scrivo","en":"I write"},
     {"group":"La sera","it":"vedo un film","en":"I watch a film"},
     {"group":"La notte","it":"dormo","en":"I sleep"},
     {"group":"La notte","it":"sento un rumore","en":"I hear a noise"},
     {"group":"La notte","it":"apro la finestra","en":"I open the window"}
    ],
    "frames":[
     {"it":"La sera io ___.","en":"In the evening I …","options":[["leggo un libro","scrivo ai miei amici","vedo un film"]]},
     {"it":"La notte ___.","en":"At night …","options":[["dormo otto ore","dormo poco","sento i gatti"]]},
     {"it":"La mattina ___.","en":"In the morning …","options":[["apro la finestra","prendo il sole","bevo un caffè"]]}
    ],
    "starter":"La sera io…",
    "minWords":12,
    "lessonWords":["dormo","leggo","sento","vedo","notte","sera"],
    "example":"La sera leggo un libro e scrivo ai miei amici. La notte dormo otto ore. Non sento niente!",
    "speaking":{
     "it":"Racconta la tua sera a voce.",
     "en":"Describe your evening out loud."
    },
    "blocks":[
     {"type":"words","id":"ie2a1-words"},
     {"type":"exercise","ex":{"id":"ie2a1-y-build","kind":"build","tags":["grammar:g04"],"hint":"L'aye-aye…","explain":"","en":"The aye-aye sleeps during the day.","tiles":["L'aye-aye","dorme","di","giorno"],"extra":["dormo"]}}
    ]
   },
   "funFact":{
    "title":"Un camaleonte come un seme",
    "titleEn":"A chameleon like a seed",
    "fact":"In Madagascar vive un camaleonte piccolissimo, Brookesia nana: è grande come un seme di girasole!",
    "factEn":"A tiny chameleon lives in Madagascar, Brookesia nana: it's the size of a sunflower seed!",
    "sourceIds":["glaw-2021"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-camaleonte"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Madagascar",
    "era":"160 milioni di anni fa – oggi"
   },
   "images":[
    {
     "id":"ie-lemure",
     "src":"images/ie-lemure-e7c861.avif",
     "title":"Ring-tailed lemur (Lemur catta) in tree.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Ring-tailed_lemur_(Lemur_catta)_in_tree.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A ring-tailed lemur with orange eyes peering round a tree trunk",
     "caption":"A ring-tailed lemur in southern Madagascar.",
     "ratio":1.2017
    },
    {
     "id":"ie-baobab",
     "src":"images/ie-baobab-7d56d7.avif",
     "title":"Avenue of the Baobabs, central axis.jpg",
     "creator":"NP023",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Avenue_of_the_Baobabs,_central_axis.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A red dirt road lined with tall Grandidier's baobabs under a blue sky",
     "caption":"The Avenue of the Baobabs near Morondava.",
     "ratio":1.4989
    },
    {
     "id":"ie-ayeaye",
     "src":"images/ie-ayeaye-8057e4.avif",
     "title":"Wild aye aye.jpg",
     "creator":"nomis-simon",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Wild_aye_aye.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"An aye-aye with huge eyes and large ears clinging to a branch at night",
     "caption":"An aye-aye in the forest at night.",
     "ratio":1.4989
    },
    {
     "id":"ie-camaleonte",
     "src":"images/ie-camaleonte-353a8d.avif",
     "title":"Panther chameleon (Furcifer pardalis) male Nosy Be.jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A bright green panther chameleon walking along a thin branch",
     "caption":"A panther chameleon on Nosy Be, Madagascar.",
     "ratio":1.4989
    },
    {
     "id":"ie-uovo",
     "src":"images/ie-uovo-1ef0c8.avif",
     "title":"Mus Nat Hist Nat 25022013 Aepyornis egg.jpg",
     "creator":"Vassil",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mus_Nat_Hist_Nat_25022013_Aepyornis_egg.jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A huge pale elephant-bird egg on a stand against a black background",
     "caption":"An elephant-bird egg in the Paris natural history museum.",
     "ratio":1.2153
    }
   ],
   "sources":[
    {
     "id":"berkeley-madagascar",
     "label":"UC Berkeley, Understanding Evolution: Madagascar",
     "url":"https://evolution.berkeley.edu/evolibrary/news/091001_madagascar",
     "note":"Madagascar split with India from Africa, then from India; on its own for about 88 million years."
    },
    {
     "id":"wiki-fauna",
     "label":"Wildlife of Madagascar (overview)",
     "url":"https://en.wikipedia.org/wiki/Wildlife_of_Madagascar",
     "note":"About 90% of species endemic; isolated about 88 million years; fourth-largest island."
    },
    {
     "id":"duke-lemurs",
     "label":"Duke Lemur Center, aye-aye and lemur facts",
     "url":"https://lemur.duke.edu/discover/meet-the-lemurs/aye-aye",
     "note":"More than 100 lemur species; aye-aye's thin middle finger, percussive foraging."
    },
    {
     "id":"pbs-lemur",
     "label":"PBS Nature, Lemurs",
     "url":"https://www.pbs.org/wnet/nature/group/mammals/lemur",
     "note":"Ancestors rafted from Africa across the Mozambique Channel about 50 million years ago."
    },
    {
     "id":"pbs-ayeaye",
     "label":"PBS Nature, Aye-aye",
     "url":"https://www.pbs.org/wnet/nature/blog/inside-nature-featured-creature-aye-aye",
     "note":"No woodpeckers in Madagascar; the aye-aye fills that niche."
    },
    {
     "id":"guinness-vorombe",
     "label":"Guinness World Records, largest bird ever (Vorombe titan)",
     "url":"https://guinnessworldrecords.com/world-records/largest-bird-ever",
     "note":"Up to 3 m tall and up to 860 kg; extinct about 1,000 years ago."
    },
    {
     "id":"guinness-egg",
     "label":"Guinness World Records, largest bird egg ever",
     "url":"https://www.guinnessworldrecords.com/world-records/70945-largest-egg-from-a-bird",
     "note":"Up to 33 cm long, 8.5 litres: about seven ostrich eggs or 150–180 hen's eggs."
    },
    {
     "id":"mitchell-2014",
     "label":"Mitchell et al., Science (2014): elephant birds and kiwi",
     "url":"https://www.science.org/doi/10.1126/science.1251981",
     "note":"Ancient DNA shows the elephant birds' closest relatives are the kiwi of New Zealand."
    },
    {
     "id":"baobab-2024",
     "label":"CNN on Wan et al., Nature (2024): baobab origins",
     "url":"https://amp.cnn.com/cnn/2024/06/24/science/baobab-tree-origin-study-scn-spc",
     "note":"Eight baobab species; six in Madagascar."
    },
    {
     "id":"glaw-2021",
     "label":"Glaw et al., Scientific Reports (2021): Brookesia nana",
     "url":"https://www.nature.com/articles/s41598-020-80955-1",
     "note":"Male snout–vent length 13.5 mm; possibly the smallest reptile."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  }
 },
 "nuova-zelanda":{
  "journey":{
   "id":"isole-evoluzione/nuova-zelanda@A2",
   "lessonKey":"isole-evoluzione/nuova-zelanda",
   "level":"A2",
   "minutes":20,
   "title":"La Nuova Zelanda",
   "titleEn":"New Zealand",
   "plainKickers":true,
   "labels":{
    "hook":"La Nuova Zelanda",
    "practice1":"Pattern",
    "practice2":"Ripasso: la Nuova Zelanda"
   },
   "hook":{
    "imageId":"ie-kakapo",
    "question":"Prima dell'arrivo degli esseri umani, quali mammiferi di terra vivevano in Nuova Zelanda?",
    "en":"Before humans arrived, which land mammals lived in New Zealand?",
    "prediction":{
     "options":[{"it":"Solo alcuni pipistrelli","en":"Only a few bats"},{"it":"Tanti, come in Europa","en":"Lots, like in Europe"},{"it":"Pecore e cervi","en":"Sheep and deer"}],
     "answer":"Only a few species of bat. Birds did everything else."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo in un paese dove gli uccelli facevano il lavoro di tutti.",
     "en":"Hi! Today we're going to a country where birds did everyone's job."
    },
    "warmup":[
     {"it":"l'uccello","en":"bird"},
     {"it":"le ali","en":"wings"},
     {"it":"il becco","en":"beak"},
     {"it":"l'uovo","en":"egg"},
     {"it":"il pappagallo","en":"parrot"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"A pattern's hiding in the ferns. Let's sniff it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: compare your country with New Zealand."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a father at a hundred and eleven."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i posti vuoti",
     "title":"Un paese di uccelli",
     "titleEn":"A Country of Birds",
     "blocks":[{"type":"image","imageId":"ie-takahe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Quando i primi esseri umani sono arrivati in Nuova Zelanda, circa settecento anni fa, hanno trovato un paese molto strano.","en":"When the first humans reached New Zealand, about seven hundred years ago, they found a very strange country."},{"id":"a2","it":"Non c'erano cervi, né lupi, né topi: gli unici mammiferi di terra erano alcuni pipistrelli.","en":"There were no deer, no wolves, no mice: the only land mammals were a few bats."},{"id":"a3","it":"La Nuova Zelanda si è staccata dagli altri continenti circa ottanta milioni di anni fa, e quasi nessun mammifero è riuscito ad arrivare.","en":"New Zealand split away from the other continents about eighty million years ago, and almost no mammals managed to get there."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: only bats. A country run by birds. Sounds noisy."}},{"type":"p","sentences":[{"id":"a4","it":"Ma la natura non lascia posti vuoti.","en":"But nature doesn't leave empty places."},{"id":"a5","it":"I lavori che altrove fanno i mammiferi, qui li facevano gli uccelli.","en":"The jobs that mammals do elsewhere were done here by birds."}]},{"type":"jobs","id":"ie3a2-jobs","prompt":"Mancano i mammiferi. Chi fa il lavoro? Leggi l'annuncio e scegli l'uccello.","en":"The mammals are missing. Who does the job? Read the ad and choose the bird.","head":{"it":"Cercasi","en":"Wanted"},"missing":{"it":"non c'è","en":"isn't here"},"stamp":{"it":"Assunto!","en":"Hired!"},"ads":[{"id":"foglie","pic":"🦌","gone":{"it":"il cervo","en":"the deer"},"answer":"moa","it":"un animale grande che mangia le foglie degli alberi.","en":"a big animal to eat tree leaves.","say":{"it":"Assunto: il moa mangia le foglie, come un cervo.","en":"Hired: the moa eats leaves, like a deer."}},{"id":"caccia","pic":"🐅","gone":{"it":"la tigre","en":"the tiger"},"answer":"aquila","it":"un cacciatore forte, con artigli grandi.","en":"a strong hunter with big claws.","say":{"it":"Assunta: l'aquila di Haast caccia i moa, come una tigre.","en":"Hired: Haast's eagle hunts moa, like a tiger."}},{"id":"vermi","pic":"🦔","gone":{"it":"il riccio","en":"the hedgehog"},"answer":"kiwi","it":"un animale notturno che trova i vermi con il naso.","en":"a night animal that finds worms with its nose.","say":{"it":"Assunto: il kiwi cerca i vermi di notte, come un riccio.","en":"Hired: the kiwi hunts worms at night, like a hedgehog."}},{"id":"erba","pic":"🐑","gone":{"it":"la pecora","en":"the sheep"},"answer":"takahe","it":"un animale che mangia l'erba dei prati.","en":"an animal to eat meadow grass.","say":{"it":"Assunto: il takahē mangia l'erba, come una pecora.","en":"Hired: the takahē eats grass, like a sheep."}}],"birds":[{"id":"moa","it":"il moa","en":"the moa"},{"id":"aquila","it":"l'aquila di Haast","en":"Haast's eagle"},{"id":"kiwi","it":"il kiwi","en":"the kiwi"},{"id":"takahe","it":"il takahē","en":"the takahē"}],"wrong":{"it":"Mmm, non è il lavoro giusto per questo uccello.","en":"Hmm, that's not the right job for this bird."},"done":{"it":"Tutti i posti sono occupati. Dagli uccelli.","en":"Every job is filled. By birds."}},{"type":"p","sentences":[{"id":"a6","it":"I moa, uccelli enormi senza ali, mangiavano le foglie degli alberi, come i cervi.","en":"The moa, huge birds without wings, ate the leaves of trees, like deer."},{"id":"a7","it":"Il più grande poteva arrivare a tre metri e sessanta, con il collo allungato.","en":"The biggest could reach three metres sixty, with its neck stretched out."},{"id":"a8","it":"E i moa avevano un nemico: l'aquila di Haast, la più grande aquila mai esistita, con ali larghe fino a tre metri e artigli grandi come quelli di una tigre.","en":"And the moa had an enemy: Haast's eagle, the biggest eagle that ever lived, with a wingspan of up to three metres and talons as big as a tiger's claws."}]},{"type":"p","sentences":[{"id":"a9","it":"Poi sono arrivati gli esseri umani, con i cani e i ratti.","en":"Then humans arrived, with dogs and rats."},{"id":"a10","it":"In meno di due secoli i moa sono scomparsi, e con loro anche l'aquila, che non aveva più niente da cacciare.","en":"In less than two centuries the moa disappeared, and with them the eagle too, which had nothing left to hunt."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il kiwi",
     "title":"Il naso sul becco",
     "titleEn":"A Nose on the Beak",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Il simbolo della Nuova Zelanda è il kiwi, un uccello grande come una gallina, senza coda e quasi senza ali.","en":"New Zealand's symbol is the kiwi, a bird the size of a hen, with no tail and almost no wings."},{"id":"b2","it":"È così famoso che i neozelandesi chiamano «kiwi» anche sé stessi.","en":"It's so famous that New Zealanders call themselves «kiwis» too."},{"id":"b3","it":"Di giorno dorme in una tana; di notte esce a cercare vermi e insetti nel terreno.","en":"By day it sleeps in a burrow; at night it comes out to look for worms and insects in the soil."}]},{"type":"hotspots","id":"ie3a2-kiwi","imageId":"ie-kiwi","prompt":"Ecco un kiwi. Tocca 1, 2, 3 e 4.","en":"Here's a kiwi. Tap 1, 2, 3 and 4.","spots":[{"id":"piume","x":42,"y":30,"it":"le piume","en":"the feathers"},{"id":"occhio","x":76,"y":42,"it":"l'occhio","en":"the eye"},{"id":"zampa","x":40,"y":86,"it":"la zampa","en":"the foot"},{"id":"narici","x":83,"y":85,"it":"le narici","en":"the nostrils"}]},{"type":"p","sentences":[{"id":"b4","it":"Le sue piume sono morbide e sottili, e sembrano peli.","en":"Its feathers are soft and thin, and look like hair."},{"id":"b5","it":"Ma la cosa più strana è il becco: il kiwi è l'unico uccello al mondo con le narici sulla punta del becco.","en":"But the strangest thing is the beak: the kiwi is the only bird in the world with its nostrils at the tip of its beak."},{"id":"b6","it":"Così infila il becco nella terra e sente l'odore dei vermi prima di vederli.","en":"So it pushes its beak into the earth and smells the worms before it sees them."},{"id":"b7","it":"Per questo qualcuno lo chiama «un mammifero onorario».","en":"That's why some people call it «an honorary mammal»."},{"id":"b8","it":"Vede male, ma con l'olfatto e con la punta del becco sente tutto quello che si muove sotto terra.","en":"It sees poorly, but with its sense of smell and the tip of its beak it senses everything that moves underground."},{"id":"b9","it":"Le zampe sono corte e forti: servono per correre e per scavare.","en":"Its legs are short and strong: they're for running and digging."}]},{"type":"p","sentences":[{"id":"b10","it":"E poi c'è l'uovo.","en":"And then there's the egg."}]},{"type":"eggguess","id":"ie3a2-egg","prompt":"Secondo te, quanto è grande l'uovo del kiwi rispetto alla mamma? Muovi il cursore.","en":"How big do you think the kiwi's egg is compared with the mother? Move the slider.","min":2,"max":30,"start":5,"real":20,"label":{"it":"del peso della mamma","en":"of the mother's weight"},"check":{"it":"Controlla","en":"Check"},"bigger":{"it":"Più grande! L'uovo vero è più grande della tua idea.","en":"Bigger! The real egg is bigger than your guess."},"smaller":{"it":"Più piccolo! L'uovo vero è più piccolo della tua idea.","en":"Smaller! The real egg is smaller than your guess."},"close":{"it":"Quasi perfetto!","en":"Almost perfect!"},"reveal":{"it":"Circa un quinto del peso della mamma: sei volte più grande del normale per un uccello così.","en":"About a fifth of the mother's weight: six times bigger than normal for a bird like this."},"bars":[{"it":"il kiwi","en":"the kiwi","v":20},{"it":"un uccello normale di questa taglia","en":"a normal bird this size","v":3.3}],"done":{"it":"Un uovo enorme per un uccello piccolo.","en":"A huge egg for a small bird."}},{"type":"p","sentences":[{"id":"b11","it":"La femmina depone un uovo enorme: pesa circa un quinto del suo corpo.","en":"The female lays an enormous egg: it weighs about a fifth of her body."},{"id":"b12","it":"Per un uccello di quella taglia, è un uovo sei volte più grande del normale.","en":"For a bird of that size, it's an egg six times bigger than normal.","gap":{"id":"gp-isole-nuova-zelanda-A2","answer":"più","options":["più","meno","tanto"]}},{"id":"b13","it":"La femmina è più grande del maschio, e in molte specie è il papà che cova l'uovo.","en":"The female is bigger than the male, and in many species it's the father who sits on the egg."}]},{"type":"fox","line":{"expression":"thinking","text":"One fifth of her body weight. I'd need a lie-down too."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il kākāpō",
     "title":"Il pappagallo della notte",
     "titleEn":"The Night Parrot",
     "blocks":[{"type":"image","imageId":"ie-kakapo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Nelle foreste della Nuova Zelanda vive anche il kākāpō, un pappagallo verde come il muschio.","en":"The forests of New Zealand are also home to the kākāpō, a parrot as green as moss."},{"id":"c2","it":"È il pappagallo più pesante del mondo, fino a quattro chili, e l'unico che non sa volare.","en":"It's the heaviest parrot in the world, up to four kilos, and the only one that can't fly."},{"id":"c3","it":"Esce di notte, ha un odore dolce, e quando ha paura resta immobile.","en":"It comes out at night, it has a sweet smell, and when it's frightened it stays completely still."},{"id":"c4","it":"Contro l'aquila funzionava benissimo; contro i gatti e gli ermellini portati dagli europei, no.","en":"Against the eagle that worked perfectly; against the cats and stoats brought by Europeans, it didn't."},{"id":"c5","it":"Nella stagione degli amori il maschio scava una piccola conca nel terreno e di notte fa un suono profondo, un «bum», che si sente fino a cinque chilometri.","en":"In the mating season the male digs a small bowl in the ground and at night makes a deep sound, a «boom», that can be heard up to five kilometres away."},{"id":"c6","it":"È anche uno degli uccelli che vivono più a lungo: forse fino a novant'anni.","en":"It's also one of the longest-living birds: perhaps up to ninety years."}]},{"type":"p","sentences":[{"id":"c7","it":"Nel 1995 restavano solo cinquantun kākāpō.","en":"In 1995 there were only fifty-one kākāpō left."},{"id":"c8","it":"Da allora ogni uccello ha un nome, una piccola radio sulla schiena e un gruppo di persone che lo segue.","en":"Since then every bird has a name, a little radio on its back and a team of people looking after it."},{"id":"c9","it":"Vivono su piccole isole senza predatori, e fanno i piccoli solo quando l'albero di rimu produce tanti frutti, ogni due o quattro anni.","en":"They live on small predator-free islands, and only raise chicks when the rimu tree produces lots of fruit, every two to four years."}]},{"type":"counter","id":"ie3a2-count","prompt":"Conta i kākāpō: tocca gli anni, dal più vecchio.","en":"Count the kākāpō: tap the years, oldest first.","per":5,"dot":{"it":"ogni pallino = 5 kākāpō","en":"each dot = 5 kākāpō"},"years":[{"y":1995,"n":51,"it":"Restano solo cinquantun kākāpō.","en":"Only fifty-one kākāpō are left."},{"y":2016,"n":124,"it":"Piano piano, i kākāpō crescono.","en":"Little by little, the kākāpō increase."},{"y":2022,"n":252,"it":"Una buona stagione: duecentocinquantadue.","en":"A good season: two hundred and fifty-two."},{"y":2026,"n":325,"it":"La stagione migliore di sempre!","en":"The best season ever!"}],"wrong":{"it":"Prima l'anno più vecchio.","en":"The oldest year first."},"done":{"it":"Da cinquantuno a trecentoventicinque.","en":"From fifty-one to three hundred and twenty-five."}},{"type":"p","sentences":[{"id":"c10","it":"Nel 2026 c'è stata la stagione migliore di sempre, e a settembre i kākāpō erano trecentoventicinque.","en":"In 2026 there was the best season ever, and by September there were three hundred and twenty-five kākāpō."}]},{"type":"useful","id":"ie3a2-u-tardi","it":"Meglio tardi che mai!","en":"Better late than never!","when":"When a friend finally answers your message from last week.","note":"Also when a parrot finally gets the hang of it."},{"type":"readmore","id":"ie3a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"L'uccello tornato dal nulla","en":"The bird that came back from nowhere"},"sentences":[{"id":"ie3a2-more-1","it":"Un altro uccello neozelandese ha fatto una sorpresa ancora più grande: il takahē, un grosso uccello blu e verde con il becco rosso, che non vola.","en":"Another New Zealand bird gave an even bigger surprise: the takahē, a large blue and green bird with a red beak, which can't fly."},{"id":"ie3a2-more-2","it":"Dopo il 1898 nessuno l'aveva più visto, e tutti pensavano che fosse estinto.","en":"After 1898 nobody had seen it again, and everyone thought it was extinct."},{"id":"ie3a2-more-3","it":"Ma un medico di Invercargill, Geoffrey Orbell, non ci credeva.","en":"But a doctor from Invercargill, Geoffrey Orbell, didn't believe it."},{"id":"ie3a2-more-4","it":"Per anni ha studiato le mappe e i racconti di chi diceva di averlo visto.","en":"For years he studied maps and the stories of people who said they had seen it."},{"id":"ie3a2-more-5","it":"Nell'aprile del 1948, in una valle sperduta delle montagne, ha trovato delle impronte strane sulla sabbia.","en":"In April 1948, in a remote mountain valley, he found strange footprints in the sand."},{"id":"ie3a2-more-6","it":"Ha misurato un'impronta con la sua pipa, e a novembre è tornato.","en":"He measured a footprint with his pipe, and in November he went back."},{"id":"ie3a2-more-7","it":"Il 20 novembre 1948 eccoli lì: takahē vivi, nell'erba alta.","en":"On 20 November 1948, there they were: live takahē, in the tall grass."},{"id":"ie3a2-more-8","it":"Oggi sono più di cinquecento, e alcuni sono tornati a vivere liberi in montagna.","en":"Today there are more than five hundred, and some have gone back to living free in the mountains."}]},{"type":"fox","line":{"expression":"pleased","text":"From fifty-one to three hundred and twenty-five. Slow parrots, fast comeback."}}]
    }
   ],
   "annotations":{
    "suono":{
     "lemma":"suono",
     "en":"sound",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "corte":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "settecento":{
     "lemma":"settecento",
     "en":"seven hundred",
     "pos":"number"
    },
    "lavori":{
     "lemma":"lavoro",
     "en":"jobs",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "stessi":{
     "lemma":"stesso",
     "en":"selves (sé stessi = themselves)",
     "pos":"pronoun",
     "infl":"masculine plural"
    }
   },
   "phrases":[
    {
     "it":"posti vuoti",
     "en":"empty places"
    },
    {
     "it":"sé stessi",
     "en":"themselves"
    },
    {
     "it":"meglio tardi che mai",
     "en":"better late than never"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Il più pesante, sei volte più grande: i comparativi",
    "titleEn":"The heaviest, six times bigger: comparatives",
    "slides":[
     {"tab":"1","title":"More than, less than, the most","sub":"più grande del normale, il pappagallo più pesante del mondo","columns":[{"head":"comparativo","accent":true,"rows":[{"left":"bigger than","it":"{più} grande {del}"},{"left":"smaller than","it":"{meno} grande {di}"}]},{"head":"superlativo","rows":[{"left":"the heaviest","it":"{il più} pesante"},{"left":"the biggest ever","it":"{la più} grande mai esistita"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie3a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie3a2-pic",
     "kind":"pickimg",
     "tags":["vocab:pappagallo","vocab:pipistrello"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il pappagallo","en":"the parrot","options":[{"pic":"🦜","ok":true,"label":"parrot"},{"pic":"🐧","label":"penguin"},{"pic":"🚜","label":"tractor"},{"pic":"🍩","label":"doughnut"}]},{"it":"il pipistrello","en":"the bat","options":[{"pic":"🦇","ok":true,"label":"bat"},{"pic":"🦉","label":"owl"},{"pic":"🎩","label":"hat"},{"pic":"🍐","label":"pear"}]},{"it":"l'aquila","en":"the eagle","options":[{"pic":"🦅","ok":true,"label":"eagle"},{"pic":"🦆","label":"duck"},{"pic":"🧸","label":"teddy"},{"pic":"🛶","label":"canoe"}]},{"it":"il verme","en":"the worm","options":[{"pic":"🪱","ok":true,"label":"worm"},{"pic":"🐍","label":"snake"},{"pic":"🧵","label":"thread"},{"pic":"🥖","label":"baguette"}]}]
    },
    {
     "id":"ie3a2-lines",
     "kind":"lines",
     "tags":["vocab:tana","vocab:narici"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la tana","en":"burrow"},{"it":"le narici","en":"nostrils"},{"it":"le piume","en":"feathers"},{"it":"gli artigli","en":"talons, claws"},{"it":"l'impronta","en":"footprint"}]
    },
    {
     "id":"ie3a2-gap1",
     "kind":"vocab",
     "tags":["grammar:g19"],
     "hint":"The heaviest = the most heavy.",
     "explain":"il più pesante",
     "mode":"gap",
     "sentence":"Il kākāpō è il pappagallo ___ pesante del mondo.",
     "en":"The kākāpō is the heaviest parrot in the world.",
     "answer":"più",
     "choices":["più","meno","molto"]
    },
    {
     "id":"ie3a2-gap2",
     "kind":"vocab",
     "tags":["grammar:g19"],
     "hint":"più … di + article: di + il = del",
     "explain":"più alto del cervo",
     "mode":"gap",
     "sentence":"Il moa era più alto ___ cervo.",
     "en":"The moa was taller than the deer.",
     "answer":"del",
     "choices":["del","che","come"]
    },
    {
     "id":"ie3a2-odd",
     "kind":"odd",
     "tags":["vocab:uccelli"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non è un uccello?",
     "en":"Which animal isn't a bird?",
     "odd":3,
     "items":[{"it":"il kiwi","en":"the kiwi","pic":"🥚"},{"it":"il moa","en":"the moa","pic":"🦴"},{"it":"il takahē","en":"the takahē","pic":"🪶"},{"it":"il pipistrello","en":"the bat","pic":"🦇"}],
     "why":{"it":"Il pipistrello vola, ma è un mammifero.","en":"The bat flies, but it's a mammal."}
    },
    {
     "id":"ie3a2-hear",
     "kind":"hearnum",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":1948,"pre":"🪶"},{"n":1995,"pre":"🦜"},{"n":51,"pre":"🔢"},{"n":325,"pre":"🎉"}]
    },
    {
     "id":"ie3a2-op",
     "kind":"orderpics",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Tutti pensavano che il takahē fosse estinto.","pic":"❌","label":"cross"},{"it":"Orbell ha studiato le mappe.","pic":"🗺️","label":"map"},{"it":"Ha trovato delle impronte sulla sabbia.","pic":"👣","label":"footprints"},{"it":"A novembre ha visto i takahē vivi.","pic":"🪶","label":"feather"}],
     "done":{"it":"Esatto: estinto, le mappe, le impronte, i takahē!","en":"Exactly: extinct, the maps, the footprints, the takahē!"}
    },
    {
     "id":"ie3a2-translate",
     "kind":"vocab",
     "tags":["vocab:pappagallo","vocab:uovo"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦜","en":"the parrot","answer":"il pappagallo","alt":["pappagallo"]},{"pic":"🥚","en":"the egg","answer":"l'uovo","alt":["uovo"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Confronta il tuo paese con la Nuova Zelanda.",
    "en":"Compare your country with New Zealand.",
    "hints":["Use più … di, meno … di, il più … : più grande, meno abitanti, più mammiferi.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Confronti","it":"più grande di","en":"bigger than"},
     {"group":"Confronti","it":"più piccolo di","en":"smaller than"},
     {"group":"Confronti","it":"meno abitanti","en":"fewer inhabitants"},
     {"group":"La natura","it":"i mammiferi","en":"mammals"},
     {"group":"La natura","it":"gli uccelli","en":"birds"},
     {"group":"La natura","it":"le montagne","en":"mountains"}
    ],
    "frames":[
     {"it":"Il mio paese è ___ della Nuova Zelanda.","en":"My country is … than New Zealand.","options":[["più grande","più piccolo","più caldo"]]},
     {"it":"Nel mio paese ci sono ___.","en":"In my country there are …","options":[["più mammiferi","meno uccelli strani","più abitanti"]]},
     {"it":"L'animale più strano del mio paese è ___.","en":"The strangest animal in my country is …","options":[["il riccio","lo stambecco","il gufo"]]}
    ],
    "starter":"Il mio paese è più…",
    "minWords":15,
    "lessonWords":["più","meno","di","grande","uccelli","mammiferi"],
    "example":"L'Italia è un po' più grande della Nuova Zelanda, ma ha molti più abitanti. In Italia ci sono più mammiferi e meno pappagalli.",
    "speaking":{
     "it":"Confronta i due paesi a voce.",
     "en":"Compare the two countries out loud."
    },
    "blocks":[
     {"type":"words","id":"ie3a2-words"},
     {"type":"exercise","ex":{"id":"ie3a2-y-build","kind":"build","tags":["grammar:g19"],"hint":"Il kākāpō…","explain":"","en":"The kākāpō is the heaviest parrot in the world.","tiles":["Il","kākāpō","è","il","pappagallo","più","pesante","del","mondo"],"extra":["di"]}}
    ]
   },
   "funFact":{
    "title":"Papà a centoundici anni",
    "titleEn":"A father at a hundred and eleven",
    "fact":"Nel 2009 Henry, un tuatara di un museo neozelandese, è diventato papà per la prima volta: aveva centoundici anni.",
    "factEn":"In 2009 Henry, a tuatara at a New Zealand museum, became a father for the first time: he was a hundred and eleven years old.",
    "sourceIds":["henry-tuatara"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-tuatara"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Nuova Zelanda",
    "era":"1300 – 2026"
   },
   "images":[
    {
     "id":"ie-kakapo",
     "src":"images/ie-kakapo-e1589e.avif",
     "title":"Kakapo Sirocco 1.jpg",
     "creator":"Department of Conservation",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Kakapo_Sirocco_1.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A moss-green kākāpō sitting among large leaves on the forest floor",
     "caption":"Sirocco the kākāpō on Maud Island.",
     "ratio":1.7766
    },
    {
     "id":"ie-takahe",
     "src":"images/ie-takahe-6c1bed.avif",
     "title":"South Island Takahe. (Porphyrio hochstetteri) (8177479445).jpg",
     "creator":"Bernard Spragg. NZ from Christchurch, New Zealand",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:South_Island_Takahe._(Porphyrio_hochstetteri)_(8177479445).jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A takahē with blue and green feathers and a big red beak walking on grass",
     "caption":"A takahē, the bird that came back.",
     "ratio":1.3605
    },
    {
     "id":"ie-kiwi",
     "src":"images/ie-kiwi-48f860.avif",
     "title":"Apteryx mantelli -Rotorua, North Island, New Zealand-8a.jpg",
     "creator":"The.Rohit",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Apteryx_mantelli_-Rotorua,_North_Island,_New_Zealand-8a.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A brown kiwi with shaggy, hair-like feathers probing the soil with its long beak",
     "caption":"A North Island brown kiwi.",
     "ratio":1.3333
    },
    {
     "id":"ie-tuatara",
     "src":"images/ie-tuatara-584f7b.avif",
     "title":"Tuatara at Zealandia EcoSanctuary.jpg",
     "creator":"Judi Lapsley Miller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Tuatara_at_Zealandia_EcoSanctuary.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A tuatara with a spiny crest resting among leaves and stones",
     "caption":"A tuatara at Zealandia, Wellington.",
     "ratio":1.4989
    }
   ],
   "sources":[
    {
     "id":"teara-kiwi",
     "label":"Te Ara – the Encyclopedia of New Zealand, «Kiwi»",
     "url":"https://teara.govt.nz/mi/kiwi/print",
     "note":"No land mammals except bats for millions of years; 'honorary mammal'; nostrils at the beak tip; egg about one-fifth of the female's weight."
    },
    {
     "id":"pfnz-kiwi",
     "label":"Predator Free NZ, «How well do we really know our kiwi?»",
     "url":"https://predatorfreenz.org/research/how-well-do-you-really-know-our-kiwi/",
     "note":"Only birds with external nostrils at the beak tip; egg about 20% of body weight, six times the normal size for a bird of its size."
    },
    {
     "id":"nzbirds-haast",
     "label":"NZ Birds Online, Haast's eagle",
     "url":"https://nzbirdsonline.org.nz/species/haasts-eagle",
     "note":"Largest eagle known, wingspan up to 3 m; hunted moa up to 3.6 m tall; extinct 500–600 years ago with the moa."
    },
    {
     "id":"tepapa-haast",
     "label":"Te Papa, Haast's eagle",
     "url":"https://collections.tepapa.govt.nz/topic/1360",
     "note":"Talons as big as a tiger's claws."
    },
    {
     "id":"teara-kakapo",
     "label":"Te Ara, «Large forest birds – kākāpō»",
     "url":"https://teara.govt.nz/en/large-forest-birds/page-5",
     "note":"Heaviest parrot, up to 4 kg; long-lived; breeds only in mast years."
    },
    {
     "id":"doc-kakapo-325",
     "label":"Department of Conservation, «Kākāpō population reaches new milestone» (1 September 2026)",
     "url":"https://www.doc.govt.nz/news/media-releases/2026-media-releases/kakapo-population-reaches-new-milestone/",
     "note":"Population 325 after the 2026 season; recovery began in 1995 with 51 birds."
    },
    {
     "id":"doc-kakapo-2016",
     "label":"Department of Conservation, Meridian partnership (2026)",
     "url":"https://www.doc.govt.nz/news/media-releases/2026-media-releases/doc-and-meridian-energy-celebrate-10-years-of-powering-kakapo-recovery/",
     "note":"Population 124 in 2016."
    },
    {
     "id":"rnz-kakapo",
     "label":"RNZ, «Bumper season for kākāpō breeding» (6 January 2026)",
     "url":"https://www.rnz.co.nz/news/top/583329/always-exciting-bumper-season-for-kakapo-breeding",
     "note":"Population peaked at 252 in 2022."
    },
    {
     "id":"doc-takahe",
     "label":"Department of Conservation, «The takahē story»",
     "url":"https://doc.govt.nz/our-work/takahe-recovery-programme/the-takahe-story",
     "note":"Thought extinct after 1898; Orbell found tracks in April 1948, measured a footprint with his pipe; rediscovered 20 November 1948."
    },
    {
     "id":"rnz-takahe",
     "label":"RNZ, «Backcountry takahē make a comeback» (2025)",
     "url":"https://www.rnz.co.nz/news/national/571735/our-changing-world-backcountry-takahe-make-a-comeback",
     "note":"Population reached 500 in 2023; releases into the wild."
    },
    {
     "id":"henry-tuatara",
     "label":"NZ Herald, «Tuatara becomes a father for the first time aged 111» (2009)",
     "url":"https://nzherald.co.nz/nz/tuatara-becomes-a-father-for-the-first-time-aged-111/KPPBTWEA5WBUDGUUXMTTUZG4IY",
     "note":"Henry, at Southland Museum, father of 11 hatchlings at 111."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  },
  "journeyA1":{
   "id":"isole-evoluzione/nuova-zelanda@A1",
   "lessonKey":"isole-evoluzione/nuova-zelanda",
   "level":"A1",
   "minutes":15,
   "title":"La Nuova Zelanda",
   "titleEn":"New Zealand",
   "plainKickers":true,
   "labels":{
    "hook":"La Nuova Zelanda",
    "practice1":"Pattern",
    "practice2":"Ripasso: la Nuova Zelanda"
   },
   "hook":{
    "imageId":"ie-kakapo",
    "question":"Prima delle persone, in Nuova Zelanda ci sono mammiferi di terra?",
    "en":"Before people, are there land mammals in New Zealand?",
    "prediction":{
     "options":[{"it":"Solo i pipistrelli","en":"Only bats"},{"it":"Sì, tanti","en":"Yes, lots"},{"it":"Solo pecore","en":"Only sheep"}],
     "answer":"Only a few bats. Birds do everything else."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo in Nuova Zelanda, il paese degli uccelli.",
     "en":"Hi! Today we're going to New Zealand, the land of birds."
    },
    "warmup":[
     {"it":"l'uccello","en":"bird"},
     {"it":"le ali","en":"wings"},
     {"it":"il naso","en":"nose"},
     {"it":"l'uovo","en":"egg"},
     {"it":"il pappagallo","en":"parrot"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"A pattern's hiding in the ferns. Let's sniff it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what isn't there in your town? What is?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a father at a hundred and eleven."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · i posti vuoti",
     "title":"Un paese di uccelli",
     "titleEn":"A Country of Birds",
     "blocks":[{"type":"image","imageId":"ie-takahe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"La Nuova Zelanda è un paese di isole, lontano da tutti.","en":"New Zealand is a country of islands, far away from everyone."},{"id":"a2","it":"Tanto tempo fa, qui non ci sono mammiferi: non ci sono cervi, non ci sono lupi, non ci sono topi.","en":"Long ago, there are no mammals here: there are no deer, no wolves, no mice."},{"id":"a3","it":"Ci sono solo alcuni pipistrelli.","en":"There are only a few bats."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: only bats. A country run by birds."}},{"type":"p","sentences":[{"id":"a4","it":"Allora chi fa il lavoro dei mammiferi? Gli uccelli!","en":"So who does the mammals' job? The birds!"}]},{"type":"jobs","id":"ie3a1-jobs","prompt":"Mancano i mammiferi. Chi fa il lavoro? Leggi l'annuncio e scegli l'uccello.","en":"The mammals are missing. Who does the job? Read the ad and choose the bird.","head":{"it":"Cercasi","en":"Wanted"},"missing":{"it":"non c'è","en":"isn't here"},"stamp":{"it":"Assunto!","en":"Hired!"},"ads":[{"id":"foglie","pic":"🦌","gone":{"it":"il cervo","en":"the deer"},"answer":"moa","it":"un animale grande che mangia le foglie degli alberi.","en":"a big animal to eat tree leaves.","say":{"it":"Assunto: il moa mangia le foglie, come un cervo.","en":"Hired: the moa eats leaves, like a deer."}},{"id":"caccia","pic":"🐅","gone":{"it":"la tigre","en":"the tiger"},"answer":"aquila","it":"un cacciatore forte, con artigli grandi.","en":"a strong hunter with big claws.","say":{"it":"Assunta: l'aquila di Haast caccia i moa, come una tigre.","en":"Hired: Haast's eagle hunts moa, like a tiger."}},{"id":"vermi","pic":"🦔","gone":{"it":"il riccio","en":"the hedgehog"},"answer":"kiwi","it":"un animale notturno che trova i vermi con il naso.","en":"a night animal that finds worms with its nose.","say":{"it":"Assunto: il kiwi cerca i vermi di notte, come un riccio.","en":"Hired: the kiwi hunts worms at night, like a hedgehog."}}],"birds":[{"id":"moa","it":"il moa","en":"the moa"},{"id":"aquila","it":"l'aquila di Haast","en":"Haast's eagle"},{"id":"kiwi","it":"il kiwi","en":"the kiwi"}],"wrong":{"it":"Mmm, non è il lavoro giusto per questo uccello.","en":"Hmm, that's not the right job for this bird."},"done":{"it":"Tutti i posti sono occupati. Dagli uccelli.","en":"Every job is filled. By birds."}},{"type":"p","sentences":[{"id":"a5","it":"Il moa è un uccello enorme. Non ha le ali e mangia le foglie degli alberi, come un cervo.","en":"The moa is an enormous bird. It has no wings and eats the leaves of trees, like a deer.","gap":{"id":"gp-isole-nuova-zelanda-A1","answer":"Non","options":["Non","No","Nessuno"]}},{"id":"a6","it":"L'aquila di Haast è grandissima. Caccia i moa, come una tigre.","en":"Haast's eagle is huge. It hunts the moa, like a tiger."},{"id":"a7","it":"Il kiwi cerca i vermi di notte, con il naso.","en":"The kiwi looks for worms at night, with its nose."}]},{"type":"p","sentences":[{"id":"a8","it":"Circa settecento anni fa arrivano le persone, con i cani e i ratti.","en":"About seven hundred years ago people arrive, with dogs and rats."},{"id":"a9","it":"Dopo poco tempo i moa non ci sono più, e non c'è più l'aquila.","en":"Soon after, the moa are gone, and the eagle is gone too."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il kiwi",
     "title":"Il naso sul becco",
     "titleEn":"A Nose on the Beak",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Il simbolo della Nuova Zelanda è il kiwi.","en":"The symbol of New Zealand is the kiwi."},{"id":"b2","it":"È grande come una gallina. Non ha la coda e ha ali piccolissime: non vola.","en":"It's the size of a hen. It has no tail and tiny wings: it doesn't fly."},{"id":"b3","it":"Di giorno dorme in una tana. Di notte cerca il cibo.","en":"By day it sleeps in a burrow. At night it looks for food."}]},{"type":"hotspots","id":"ie3a1-kiwi","imageId":"ie-kiwi","prompt":"Ecco un kiwi. Tocca 1, 2, 3 e 4.","en":"Here's a kiwi. Tap 1, 2, 3 and 4.","spots":[{"id":"piume","x":42,"y":30,"it":"le piume","en":"the feathers"},{"id":"occhio","x":76,"y":42,"it":"l'occhio","en":"the eye"},{"id":"zampa","x":40,"y":86,"it":"la zampa","en":"the foot"},{"id":"narici","x":83,"y":85,"it":"le narici","en":"the nostrils"}]},{"type":"p","sentences":[{"id":"b4","it":"Le sue piume sembrano peli.","en":"Its feathers look like hair."},{"id":"b5","it":"Il kiwi ha il naso sulla punta del becco!","en":"The kiwi has its nose at the tip of its beak!"},{"id":"b6","it":"Mette il becco nella terra e sente l'odore dei vermi.","en":"It puts its beak into the earth and smells the worms."},{"id":"b7","it":"Nessun altro uccello ha il naso lì.","en":"No other bird has its nose there."},{"id":"b8","it":"Il kiwi vede male, ma sente benissimo gli odori.","en":"The kiwi sees poorly, but it has an excellent sense of smell."},{"id":"b9","it":"Ha zampe corte e forti: corre veloce e scava la terra.","en":"It has short, strong legs: it runs fast and digs in the earth."}]},{"type":"p","sentences":[{"id":"b10","it":"E l'uovo del kiwi? È enorme.","en":"And the kiwi's egg? It's enormous."}]},{"type":"eggguess","id":"ie3a1-egg","prompt":"Quanto è grande l'uovo del kiwi? Muovi il cursore.","en":"How big do you think the kiwi's egg is compared with the mother? Move the slider.","min":2,"max":30,"start":5,"real":20,"label":{"it":"del peso della mamma","en":"of the mother's weight"},"check":{"it":"Controlla","en":"Check"},"bigger":{"it":"Più grande! L'uovo vero è più grande della tua idea.","en":"Bigger! The real egg is bigger than your guess."},"smaller":{"it":"Più piccolo! L'uovo vero è più piccolo della tua idea.","en":"Smaller! The real egg is smaller than your guess."},"close":{"it":"Quasi perfetto!","en":"Almost perfect!"},"reveal":{"it":"Circa un quinto del peso della mamma: sei volte più grande del normale per un uccello così.","en":"About a fifth of the mother's weight: six times bigger than normal for a bird like this."},"bars":[{"it":"il kiwi","en":"the kiwi","v":20},{"it":"un uccello normale di questa taglia","en":"a normal bird this size","v":3.3}],"done":{"it":"Un uovo enorme per un uccello piccolo.","en":"A huge egg for a small bird."}},{"type":"p","sentences":[{"id":"b11","it":"Pesa circa un quinto della mamma.","en":"It weighs about a fifth of the mother."},{"id":"b12","it":"Per un uccello piccolo, è un uovo gigante!","en":"For a small bird, it's a giant egg!"},{"id":"b13","it":"E chi sta sull'uovo? In molte specie, il papà.","en":"And who sits on the egg? In many species, the father."}]},{"type":"fox","line":{"expression":"thinking","text":"One fifth of her weight. Poor mum."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il kākāpō",
     "title":"Il pappagallo della notte",
     "titleEn":"The Night Parrot",
     "blocks":[{"type":"image","imageId":"ie-kakapo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Il kākāpō è un pappagallo verde. Non vola, ma cammina e sale sugli alberi.","en":"The kākāpō is a green parrot. It doesn't fly, but it walks and climbs trees."},{"id":"c2","it":"È il pappagallo più pesante del mondo: pesa fino a quattro chili.","en":"It's the heaviest parrot in the world: it weighs up to four kilos."},{"id":"c3","it":"Esce di notte. Quando ha paura, non scappa: resta fermo.","en":"It comes out at night. When it's frightened, it doesn't run away: it keeps still."},{"id":"c4","it":"Con l'aquila va bene. Ma poi arrivano i gatti e gli ermellini, e il kākāpō è in pericolo.","en":"With the eagle that works. But then cats and stoats arrive, and the kākāpō is in danger."},{"id":"c5","it":"Di notte il maschio fa un suono profondo: «bum, bum». Si sente da cinque chilometri!","en":"At night the male makes a deep sound: «boom, boom». You can hear it five kilometres away!"},{"id":"c6","it":"Il kākāpō vive tanti anni: forse novanta!","en":"The kākāpō lives for many years: maybe ninety!"}]},{"type":"p","sentences":[{"id":"c7","it":"Nel 1995 ci sono solo cinquantun kākāpō.","en":"In 1995 there are only fifty-one kākāpō."},{"id":"c8","it":"Oggi ogni kākāpō ha un nome, e tante persone lavorano per aiutarli.","en":"Today every kākāpō has a name, and lots of people work to help them."}]},{"type":"counter","id":"ie3a1-count","prompt":"Conta i kākāpō: tocca gli anni, dal più vecchio.","en":"Count the kākāpō: tap the years, oldest first.","per":5,"dot":{"it":"ogni pallino = 5 kākāpō","en":"each dot = 5 kākāpō"},"years":[{"y":1995,"n":51,"it":"Restano solo cinquantun kākāpō.","en":"Only fifty-one kākāpō are left."},{"y":2016,"n":124,"it":"Piano piano, i kākāpō crescono.","en":"Little by little, the kākāpō increase."},{"y":2022,"n":252,"it":"Una buona stagione: duecentocinquantadue.","en":"A good season: two hundred and fifty-two."},{"y":2026,"n":325,"it":"La stagione migliore di sempre!","en":"The best season ever!"}],"wrong":{"it":"Prima l'anno più vecchio.","en":"The oldest year first."},"done":{"it":"Da cinquantuno a trecentoventicinque.","en":"From fifty-one to three hundred and twenty-five."}},{"type":"p","sentences":[{"id":"c9","it":"Nel 2026 nascono tanti piccoli. A settembre i kākāpō sono trecentoventicinque!","en":"In 2026 lots of chicks are born. In September there are three hundred and twenty-five kākāpō!"}]},{"type":"useful","id":"ie3a1-u-tardi","it":"Meglio tardi che mai!","en":"Better late than never!","when":"When a friend finally answers your message from last week.","note":"Also when a parrot finally gets the hang of it."},{"type":"readmore","id":"ie3a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"L'uccello tornato dal nulla","en":"The bird that came back from nowhere"},"sentences":[{"id":"ie3a1-more-1","it":"Il takahē è un uccello blu e verde, con il becco rosso. Non vola.","en":"The takahē is a blue and green bird, with a red beak. It doesn't fly."},{"id":"ie3a1-more-2","it":"Dopo il 1898 nessuno lo vede più. Tutti dicono: «È estinto.»","en":"After 1898 nobody sees it any more. Everyone says: «It's extinct.»"},{"id":"ie3a1-more-3","it":"Ma un medico, Geoffrey Orbell, non ci crede.","en":"But a doctor, Geoffrey Orbell, doesn't believe it."},{"id":"ie3a1-more-4","it":"Studia le mappe e cerca, cerca, cerca.","en":"He studies the maps and searches, and searches, and searches."},{"id":"ie3a1-more-5","it":"Nel 1948, in una valle lontana, trova delle impronte sulla sabbia.","en":"In 1948, in a faraway valley, he finds footprints in the sand."},{"id":"ie3a1-more-6","it":"A novembre torna nella valle. E lì ci sono i takahē, vivi!","en":"In November he goes back to the valley. And there are the takahē, alive!"},{"id":"ie3a1-more-7","it":"Oggi i takahē sono più di cinquecento.","en":"Today there are more than five hundred takahē."}]},{"type":"fox","line":{"expression":"pleased","text":"From fifty-one to three hundred and twenty-five. Slow parrots, fast comeback."}}]
    }
   ],
   "annotations":{
    "cammina":{
     "lemma":"camminare",
     "en":"walks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "suono":{
     "lemma":"suono",
     "en":"sound",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "corte":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "settecento":{
     "lemma":"settecento",
     "en":"seven hundred",
     "pos":"number"
    },
    "nascono":{
     "lemma":"nascere",
     "en":"are born",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    }
   },
   "phrases":[
    {
     "it":"di notte",
     "en":"at night"
    },
    {
     "it":"in pericolo",
     "en":"in danger"
    },
    {
     "it":"meglio tardi che mai",
     "en":"better late than never"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g43",
    "title":"Non vola, non ci sono: la negazione",
    "titleEn":"It doesn't fly, there aren't any: negation",
    "slides":[
     {"tab":"1","title":"Non goes before the verb","sub":"non vola, non ci sono mammiferi, nessun altro uccello","columns":[{"head":"sì","accent":true,"rows":[{"left":"","it":"il kiwi cammina"},{"left":"","it":"ci sono uccelli"}]},{"head":"no","rows":[{"left":"","it":"il kiwi {non} vola"},{"left":"","it":"{non} ci sono mammiferi"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie3a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g43"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie3a1-pic",
     "kind":"pickimg",
     "tags":["vocab:pappagallo","vocab:pipistrello"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il pappagallo","en":"the parrot","options":[{"pic":"🦜","ok":true,"label":"parrot"},{"pic":"🐧","label":"penguin"},{"pic":"🚜","label":"tractor"},{"pic":"🍩","label":"doughnut"}]},{"it":"il pipistrello","en":"the bat","options":[{"pic":"🦇","ok":true,"label":"bat"},{"pic":"🦉","label":"owl"},{"pic":"🎩","label":"hat"},{"pic":"🍐","label":"pear"}]},{"it":"il verme","en":"the worm","options":[{"pic":"🪱","ok":true,"label":"worm"},{"pic":"🐍","label":"snake"},{"pic":"🧵","label":"thread"},{"pic":"🥖","label":"baguette"}]},{"it":"il naso","en":"the nose","options":[{"pic":"👃","ok":true,"label":"nose"},{"pic":"👂","label":"ear"},{"pic":"🦶","label":"foot"},{"pic":"🍋","label":"lemon"}]}]
    },
    {
     "id":"ie3a1-lines",
     "kind":"lines",
     "tags":["vocab:tana","vocab:piume"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la tana","en":"burrow"},{"it":"le piume","en":"feathers"},{"it":"le ali","en":"wings"},{"it":"la gallina","en":"hen"},{"it":"il verme","en":"worm"}]
    },
    {
     "id":"ie3a1-sort",
     "kind":"sort",
     "tags":["grammar:g43"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ie3a1-sort","title":{"it":"C'è o non c'è?","en":"Is it there or not?"},"prompt":"Nuova Zelanda, tanto tempo fa: c'è o non c'è?","en":"New Zealand, long ago: is it there or not?","bins":[{"id":"si","it":"c'è","en":"it's there"},{"id":"no","it":"non c'è","en":"it isn't there"}],"items":[{"it":"il kiwi","en":"the kiwi","bin":"si","why":{"it":"Il kiwi c'è.","en":"The kiwi is there."}},{"it":"il cervo","en":"the deer","bin":"no","why":{"it":"Il cervo non c'è.","en":"The deer isn't there."}},{"it":"il pipistrello","en":"the bat","bin":"si","why":{"it":"Il pipistrello c'è.","en":"The bat is there."}},{"it":"il topo","en":"the mouse","bin":"no","why":{"it":"Il topo non c'è.","en":"The mouse isn't there."}},{"it":"il moa","en":"the moa","bin":"si","why":{"it":"Il moa c'è.","en":"The moa is there."}},{"it":"il lupo","en":"the wolf","bin":"no","why":{"it":"Il lupo non c'è.","en":"The wolf isn't there."}}]}
    },
    {
     "id":"ie3a1-tf",
     "kind":"truefalse",
     "tags":["story:part2","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"ie3a1-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il kiwi vola.","en":"The kiwi flies.","answer":false,"why":{"it":"No: il kiwi non vola.","en":"No: the kiwi doesn't fly."}},{"it":"Il kiwi ha il naso sulla punta del becco.","en":"The kiwi has its nose at the tip of its beak.","answer":true,"why":{"it":"Sì: è l'unico uccello così.","en":"Yes: it's the only bird like that."}},{"it":"Il kākāpō è un pappagallo leggero.","en":"The kākāpō is a light parrot.","answer":false,"why":{"it":"No: è il pappagallo più pesante del mondo.","en":"No: it's the heaviest parrot in the world."}},{"it":"Il kākāpō esce di notte.","en":"The kākāpō comes out at night.","answer":true,"why":{"it":"Sì: è il pappagallo della notte.","en":"Yes: it's the night parrot."}}]}
    },
    {
     "id":"ie3a1-odd",
     "kind":"odd",
     "tags":["vocab:uccelli"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale non è un uccello?",
     "en":"Which animal isn't a bird?",
     "odd":3,
     "items":[{"it":"il kiwi","en":"the kiwi","pic":"🥚"},{"it":"il moa","en":"the moa","pic":"🦴"},{"it":"il kākāpō","en":"the kākāpō","pic":"🦜"},{"it":"il pipistrello","en":"the bat","pic":"🦇"}],
     "why":{"it":"Il pipistrello vola, ma non è un uccello.","en":"The bat flies, but it isn't a bird."}
    },
    {
     "id":"ie3a1-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Nel 1995 ci sono cinquantun kākāpō.","Il kākāpō pesa fino a quattro chili.","Nel 2026 i kākāpō sono trecentoventicinque."],
     "questions":[{"q":{"it":"Quanti kākāpō ci sono nel 1995?","en":"How many kākāpō are there in 1995?"},"opts":[{"it":"cinquantuno","en":"fifty-one","ok":true},{"it":"cinquecento","en":"five hundred"},{"it":"quindici","en":"fifteen"}]},{"q":{"it":"Quanto pesa?","en":"How much does it weigh?"},"opts":[{"it":"fino a quattro chili","en":"up to four kilos","ok":true},{"it":"quaranta chili","en":"forty kilos"},{"it":"quattro grammi","en":"four grams"}]},{"q":{"it":"Quanti sono nel 2026?","en":"How many are there in 2026?"},"opts":[{"it":"trecentoventicinque","en":"325","ok":true},{"it":"trentadue","en":"32"},{"it":"tremila","en":"3,000"}]}]
    },
    {
     "id":"ie3a1-translate",
     "kind":"vocab",
     "tags":["vocab:pappagallo","vocab:ali"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦜","en":"the parrot","answer":"il pappagallo","alt":["pappagallo"]},{"pic":"🥚","en":"the egg","answer":"l'uovo","alt":["uovo"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa non c'è nella tua città? Che cosa c'è?",
    "en":"What isn't there in your town? What is?",
    "hints":["Use non c'è, non ci sono, and c'è, ci sono.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"C'è","it":"c'è un fiume","en":"there's a river"},
     {"group":"C'è","it":"ci sono parchi","en":"there are parks"},
     {"group":"Non c'è","it":"non c'è il mare","en":"there's no sea"},
     {"group":"Non c'è","it":"non ci sono montagne","en":"there are no mountains"},
     {"group":"Gli animali","it":"gli uccelli","en":"birds"},
     {"group":"Gli animali","it":"i gatti","en":"cats"}
    ],
    "frames":[
     {"it":"Nella mia città non c'è ___.","en":"In my town there isn't …","options":[["il mare","un aeroporto","un fiume"]]},
     {"it":"Ma c'è ___.","en":"But there is …","options":[["un parco","un fiume","una stazione"]]},
     {"it":"Non ci sono ___.","en":"There aren't any …","options":[["montagne","pappagalli","cervi"]]}
    ],
    "starter":"Nella mia città non c'è…",
    "minWords":12,
    "lessonWords":["non","c'è","ci","sono","uccelli","città"],
    "example":"Nella mia città non c'è il mare, ma c'è un fiume. Non ci sono montagne. Ci sono tanti parchi e tanti uccelli.",
    "speaking":{
     "it":"Descrivi la tua città a voce.",
     "en":"Describe your town out loud."
    },
    "blocks":[
     {"type":"words","id":"ie3a1-words"},
     {"type":"exercise","ex":{"id":"ie3a1-y-build","kind":"build","tags":["grammar:g43"],"hint":"Il kiwi…","explain":"","en":"The kiwi doesn't fly.","tiles":["Il","kiwi","non","vola"],"extra":["no"]}}
    ]
   },
   "funFact":{
    "title":"Papà a centoundici anni",
    "titleEn":"A father at a hundred and eleven",
    "fact":"Il tuatara Henry vive in un museo della Nuova Zelanda. Nel 2009 diventa papà per la prima volta: ha centoundici anni!",
    "factEn":"Henry the tuatara lives in a New Zealand museum. In 2009 he becomes a father for the first time: he's a hundred and eleven!",
    "sourceIds":["henry-tuatara"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-tuatara"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Nuova Zelanda",
    "era":"1300 – 2026"
   },
   "images":[
    {
     "id":"ie-kakapo",
     "src":"images/ie-kakapo-e1589e.avif",
     "title":"Kakapo Sirocco 1.jpg",
     "creator":"Department of Conservation",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Kakapo_Sirocco_1.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A moss-green kākāpō sitting among large leaves on the forest floor",
     "caption":"Sirocco the kākāpō on Maud Island.",
     "ratio":1.7766
    },
    {
     "id":"ie-takahe",
     "src":"images/ie-takahe-6c1bed.avif",
     "title":"South Island Takahe. (Porphyrio hochstetteri) (8177479445).jpg",
     "creator":"Bernard Spragg. NZ from Christchurch, New Zealand",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:South_Island_Takahe._(Porphyrio_hochstetteri)_(8177479445).jpg",
     "license":"CC0",
     "licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/",
     "modified":false,
     "alt":"A takahē with blue and green feathers and a big red beak walking on grass",
     "caption":"A takahē, the bird that came back.",
     "ratio":1.3605
    },
    {
     "id":"ie-kiwi",
     "src":"images/ie-kiwi-48f860.avif",
     "title":"Apteryx mantelli -Rotorua, North Island, New Zealand-8a.jpg",
     "creator":"The.Rohit",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Apteryx_mantelli_-Rotorua,_North_Island,_New_Zealand-8a.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A brown kiwi with shaggy, hair-like feathers probing the soil with its long beak",
     "caption":"A North Island brown kiwi.",
     "ratio":1.3333
    },
    {
     "id":"ie-tuatara",
     "src":"images/ie-tuatara-584f7b.avif",
     "title":"Tuatara at Zealandia EcoSanctuary.jpg",
     "creator":"Judi Lapsley Miller",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Tuatara_at_Zealandia_EcoSanctuary.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A tuatara with a spiny crest resting among leaves and stones",
     "caption":"A tuatara at Zealandia, Wellington.",
     "ratio":1.4989
    }
   ],
   "sources":[
    {
     "id":"teara-kiwi",
     "label":"Te Ara – the Encyclopedia of New Zealand, «Kiwi»",
     "url":"https://teara.govt.nz/mi/kiwi/print",
     "note":"No land mammals except bats for millions of years; 'honorary mammal'; nostrils at the beak tip; egg about one-fifth of the female's weight."
    },
    {
     "id":"pfnz-kiwi",
     "label":"Predator Free NZ, «How well do we really know our kiwi?»",
     "url":"https://predatorfreenz.org/research/how-well-do-you-really-know-our-kiwi/",
     "note":"Only birds with external nostrils at the beak tip; egg about 20% of body weight, six times the normal size for a bird of its size."
    },
    {
     "id":"nzbirds-haast",
     "label":"NZ Birds Online, Haast's eagle",
     "url":"https://nzbirdsonline.org.nz/species/haasts-eagle",
     "note":"Largest eagle known, wingspan up to 3 m; hunted moa up to 3.6 m tall; extinct 500–600 years ago with the moa."
    },
    {
     "id":"tepapa-haast",
     "label":"Te Papa, Haast's eagle",
     "url":"https://collections.tepapa.govt.nz/topic/1360",
     "note":"Talons as big as a tiger's claws."
    },
    {
     "id":"teara-kakapo",
     "label":"Te Ara, «Large forest birds – kākāpō»",
     "url":"https://teara.govt.nz/en/large-forest-birds/page-5",
     "note":"Heaviest parrot, up to 4 kg; long-lived; breeds only in mast years."
    },
    {
     "id":"doc-kakapo-325",
     "label":"Department of Conservation, «Kākāpō population reaches new milestone» (1 September 2026)",
     "url":"https://www.doc.govt.nz/news/media-releases/2026-media-releases/kakapo-population-reaches-new-milestone/",
     "note":"Population 325 after the 2026 season; recovery began in 1995 with 51 birds."
    },
    {
     "id":"doc-kakapo-2016",
     "label":"Department of Conservation, Meridian partnership (2026)",
     "url":"https://www.doc.govt.nz/news/media-releases/2026-media-releases/doc-and-meridian-energy-celebrate-10-years-of-powering-kakapo-recovery/",
     "note":"Population 124 in 2016."
    },
    {
     "id":"rnz-kakapo",
     "label":"RNZ, «Bumper season for kākāpō breeding» (6 January 2026)",
     "url":"https://www.rnz.co.nz/news/top/583329/always-exciting-bumper-season-for-kakapo-breeding",
     "note":"Population peaked at 252 in 2022."
    },
    {
     "id":"doc-takahe",
     "label":"Department of Conservation, «The takahē story»",
     "url":"https://doc.govt.nz/our-work/takahe-recovery-programme/the-takahe-story",
     "note":"Thought extinct after 1898; Orbell found tracks in April 1948, measured a footprint with his pipe; rediscovered 20 November 1948."
    },
    {
     "id":"rnz-takahe",
     "label":"RNZ, «Backcountry takahē make a comeback» (2025)",
     "url":"https://www.rnz.co.nz/news/national/571735/our-changing-world-backcountry-takahe-make-a-comeback",
     "note":"Population reached 500 in 2023; releases into the wild."
    },
    {
     "id":"henry-tuatara",
     "label":"NZ Herald, «Tuatara becomes a father for the first time aged 111» (2009)",
     "url":"https://nzherald.co.nz/nz/tuatara-becomes-a-father-for-the-first-time-aged-111/KPPBTWEA5WBUDGUUXMTTUZG4IY",
     "note":"Henry, at Southland Museum, father of 11 hatchlings at 111."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  }
 },
 "flores":{
  "journey":{
   "id":"isole-evoluzione/flores@A2",
   "lessonKey":"isole-evoluzione/flores",
   "level":"A2",
   "minutes":20,
   "title":"Flores: l'isola degli hobbit",
   "titleEn":"Flores: the Hobbit Island",
   "plainKickers":true,
   "labels":{
    "hook":"Flores: l'isola degli hobbit",
    "practice1":"Pattern",
    "practice2":"Ripasso: Flores"
   },
   "hook":{
    "imageId":"ie-grotta",
    "question":"Nel 2003, in questa grotta, gli archeologi hanno trovato lo scheletro di una donna adulta. Quanto era alta?",
    "en":"In 2003, in this cave, archaeologists found the skeleton of an adult woman. How tall was she?",
    "prediction":{
     "options":[{"it":"Circa un metro","en":"About one metre"},{"it":"Circa un metro e mezzo","en":"About one and a half metres"},{"it":"Circa due metri","en":"About two metres"}],
     "answer":"About one metre six, like a three- or four-year-old child today."
    },
    "intro":{
     "it":"Ciao! Oggi scendiamo in una grotta dell'Indonesia. Porta una torcia.",
     "en":"Hi! Today we're going down into a cave in Indonesia. Bring a torch."
    },
    "warmup":[
     {"it":"la grotta","en":"cave"},
     {"it":"lo scheletro","en":"skeleton"},
     {"it":"l'osso","en":"bone"},
     {"it":"alto","en":"tall"},
     {"it":"piccolo","en":"small"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This cave has layers. So does this pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about something you found when you weren't looking."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a stork that looked down on the hobbits."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la scoperta",
     "title":"La donna di Liang Bua",
     "titleEn":"The Woman of Liang Bua",
     "blocks":[{"type":"image","imageId":"ie-grotta","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nel 2003 un gruppo di archeologi australiani e indonesiani scavava in una grande grotta dell'isola di Flores, in Indonesia: Liang Bua.","en":"In 2003 a group of Australian and Indonesian archaeologists were digging in a large cave on the island of Flores, in Indonesia: Liang Bua.","gap":{"id":"gp-isole-flores-A2","answer":"scavava","options":["scavava","ha scavato","scava"]}},{"id":"a2","it":"Cercavano tracce dei primi esseri umani moderni passati di lì verso l'Australia.","en":"They were looking for traces of the first modern humans who had passed through on their way to Australia."},{"id":"a3","it":"A settembre, a quasi sei metri di profondità, hanno trovato uno scheletro.","en":"In September, almost six metres down, they found a skeleton."}]},{"type":"p","sentences":[{"id":"a4","it":"Era di una donna adulta, ma era piccolissima: alta circa un metro e sei, come un bambino di tre o quattro anni di oggi.","en":"It belonged to an adult woman, but she was tiny: about one metre six tall, like a three- or four-year-old child today."},{"id":"a5","it":"Il suo cervello era grande più o meno come quello di uno scimpanzé.","en":"Her brain was more or less the size of a chimpanzee's."},{"id":"a6","it":"Non era una persona come noi: era un'altra specie umana, e gli scienziati l'hanno chiamata Homo floresiensis.","en":"She wasn't a person like us: she was another human species, and the scientists named it Homo floresiensis."},{"id":"a7","it":"Le ossa non erano fossilizzate ed erano molto fragili, così gli archeologi hanno lavorato piano, con pennelli e piccoli attrezzi.","en":"The bones weren't fossilised and were very fragile, so the archaeologists worked slowly, with brushes and small tools."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: about a metre. Shorter than most fridges."}},{"type":"height","id":"ie4a2-height","prompt":"Quanto sei alto? Muovi il cursore e mettiti accanto a lei.","en":"How tall are you? Move the slider and stand next to her.","min":140,"max":205,"start":170,"her":106,"you":{"it":"tu","en":"you"},"she":{"it":"lei","en":"her"},"levels":[{"max":0.57,"it":"Ti arriva ai fianchi.","en":"She comes up to your hips."},{"max":0.67,"it":"Ti arriva alla vita.","en":"She comes up to your waist."},{"max":0.77,"it":"Ti arriva al petto.","en":"She comes up to your chest."},{"max":9,"it":"Ti arriva alle spalle.","en":"She comes up to your shoulders."}],"done":{"it":"Un metro e sei: come un bambino di tre o quattro anni di oggi.","en":"One metre six: like a three- or four-year-old child today."}},{"type":"p","sentences":[{"id":"a8","it":"I giornali le hanno dato subito un soprannome: «hobbit», come i piccoli personaggi di Tolkien.","en":"The newspapers immediately gave her a nickname: «hobbit», like Tolkien's little characters."},{"id":"a9","it":"Negli anni successivi, nella grotta sono stati trovati i resti di altri individui, tutti piccoli.","en":"In the following years, the remains of other individuals were found in the cave, all of them small."},{"id":"a10","it":"Avevano i piedi lunghi, le braccia lunghe e niente mento, e usavano semplici attrezzi di pietra.","en":"They had long feet, long arms and no chin, and they used simple stone tools."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le date",
     "title":"Quanti anni hanno?",
     "titleEn":"How Old Are They?",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"All'inizio la notizia era ancora più incredibile.","en":"At first the news was even more incredible."},{"id":"b2","it":"Secondo le prime analisi, lo scheletro aveva solo diciottomila anni, e gli hobbit erano vissuti fino a circa dodicimila anni fa.","en":"According to the first analyses, the skeleton was only eighteen thousand years old, and the hobbits had lived until about twelve thousand years ago."},{"id":"b3","it":"Questo voleva dire che avevano vissuto per decine di migliaia di anni accanto ai nostri antenati.","en":"That meant they had lived alongside our ancestors for tens of thousands of years."}]},{"type":"layers","id":"ie4a2-layers","prompt":"Leggi la grotta come un libro: quanti anni hanno le ossa?","en":"Read the cave like a book: how old are the bones?","labels":{"young":{"it":"terra giovane","en":"young earth"},"old":{"it":"terra antica","en":"old earth"},"bones":{"it":"le ossa","en":"the bones"},"tools":{"it":"gli attrezzi","en":"the tools"}},"dates":["18.000?","100.000 – 60.000","50.000","700.000"],"steps":[{"btn":{"it":"2004: la prima data","en":"2004: the first date"},"it":"La terra sopra le ossa ha circa diciottomila anni. Allora anche le ossa sono giovani?","en":"The earth above the bones is about eighteen thousand years old. So are the bones young too?","q":{"it":"Secondo te, le ossa sono più giovani o più vecchie?","en":"Do you think the bones are younger or older?","options":[{"it":"più vecchie","en":"older","ok":true},{"it":"più giovani","en":"younger"},{"it":"uguali","en":"the same"}],"why":{"it":"Più vecchie! Guarda la terra intorno.","en":"Older! Look at the earth around them."}}},{"btn":{"it":"Scaviamo ancora","en":"Let's dig further"},"it":"Gli strati non sono piatti: l'acqua ha portato via la terra antica e terra giovane ha riempito il buco.","en":"The layers aren't flat: water carried away the old earth and young earth filled the hole."},{"btn":{"it":"2016: le date giuste","en":"2016: the right dates"},"it":"Le ossa hanno tra centomila e sessantamila anni. Gli attrezzi di pietra arrivano fino a cinquantamila anni fa.","en":"The bones are between a hundred thousand and sixty thousand years old. The stone tools go up to fifty thousand years ago."},{"btn":{"it":"2024: Mata Menge","en":"2024: Mata Menge"},"it":"In un altro sito: un osso del braccio di settecentomila anni fa, ancora più piccolo.","en":"At another site: an arm bone from seven hundred thousand years ago, even smaller."}],"done":{"it":"La grotta ha cambiato la storia: gli hobbit sono molto più antichi.","en":"The cave changed the story: the hobbits are much older."}},{"type":"p","sentences":[{"id":"b4","it":"Ma gli scavi sono continuati, e la grotta ha mostrato un segreto.","en":"But the digging went on, and the cave revealed a secret."},{"id":"b5","it":"Gli strati di terra non erano tutti piatti: in un punto l'acqua aveva portato via la terra antica, e terra più giovane aveva riempito il buco.","en":"The layers of earth weren't all flat: in one spot water had carried away the old earth, and younger earth had filled the hole."},{"id":"b6","it":"Le prime date venivano proprio da quella terra giovane.","en":"The first dates came from exactly that young earth."},{"id":"b7","it":"Nel 2016 un nuovo studio ha corretto tutto: le ossa hanno tra centomila e sessantamila anni, e gli attrezzi di pietra arrivano fino a cinquantamila anni fa.","en":"In 2016 a new study corrected everything: the bones are between a hundred thousand and sixty thousand years old, and the stone tools go up to fifty thousand years ago."}]},{"type":"p","sentences":[{"id":"b8","it":"E non è finita.","en":"And that's not all."},{"id":"b9","it":"In un altro sito di Flores, Mata Menge, gli scienziati hanno trovato denti e un pezzo di braccio di circa settecentomila anni fa.","en":"At another site on Flores, Mata Menge, scientists found teeth and a piece of arm bone from about seven hundred thousand years ago."},{"id":"b10","it":"Erano di individui ancora più piccoli degli hobbit di Liang Bua.","en":"They belonged to individuals even smaller than the hobbits of Liang Bua."},{"id":"b11","it":"Forse i loro antenati erano Homo erectus, arrivati sull'isola e diventati piccoli piano piano.","en":"Perhaps their ancestors were Homo erectus, who reached the island and slowly became small."}]},{"type":"useful","id":"ie4a2-u-detto","it":"Chi l'avrebbe mai detto?","en":"Who would have thought?","when":"When the quiet colleague turns out to play the drums.","note":"Also when a cave changes its mind."},{"type":"fox","line":{"expression":"thinking","text":"Science changing its mind isn't a failure. It's the job."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · giganti e nani",
     "title":"La regola delle isole",
     "titleEn":"The Island Rule",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Gli hobbit non erano gli unici abitanti strani di Flores.","en":"The hobbits weren't the only strange inhabitants of Flores."},{"id":"c2","it":"Sull'isola vivevano stegodonti nani, parenti degli elefanti, molto più piccoli dei loro antenati.","en":"Dwarf stegodons lived on the island, relatives of elephants, much smaller than their ancestors."},{"id":"c3","it":"Viveva anche un ratto gigante, grande come un coniglio, e una cicogna alta un metro e ottanta.","en":"There was also a giant rat, as big as a rabbit, and a stork one metre eighty tall."},{"id":"c4","it":"Gli scienziati la chiamano «la regola delle isole»: sulle isole gli animali grandi spesso diventano più piccoli, e quelli piccoli più grandi.","en":"Scientists call it «the island rule»: on islands, big animals often get smaller, and small ones get bigger."}]},{"type":"islandrule","id":"ie4a2-rule","prompt":"Prima indovina: sull'isola, ogni animale diventa più piccolo, più grande o resta uguale? Poi muovi il cursore.","en":"First guess: on the island, does each animal get smaller, bigger or stay the same? Then move the slider.","choices":[{"id":"piccolo","it":"più piccolo","en":"smaller"},{"id":"grande","it":"più grande","en":"bigger"},{"id":"uguale","it":"uguale","en":"the same"}],"slider":{"it":"migliaia di anni sull'isola","en":"thousands of years on the island"},"animals":[{"id":"stego","it":"l'elefante (stegodonte)","en":"the elephant (stegodon)","pic":"🐘","ans":"piccolo","f":0.45,"say":{"it":"Lo stegodonte diventa nano.","en":"The stegodon becomes a dwarf."}},{"id":"homo","it":"l'antenato umano","en":"the human ancestor","pic":"🧍","ans":"piccolo","f":0.65,"say":{"it":"L'antenato umano diventa piccolo: ecco gli hobbit.","en":"The human ancestor becomes small: here are the hobbits."}},{"id":"ratto","it":"il ratto","en":"the rat","pic":"🐀","ans":"grande","f":2,"say":{"it":"Il ratto diventa grande come un coniglio.","en":"The rat becomes as big as a rabbit."}},{"id":"cicogna","it":"la cicogna","en":"the stork","pic":"🐦","ans":"grande","f":1.5,"say":{"it":"La cicogna diventa alta un metro e ottanta.","en":"The stork grows to one metre eighty."}},{"id":"drago","it":"il drago di Komodo","en":"the Komodo dragon","pic":"🦎","ans":"uguale","f":1,"say":{"it":"Il drago resta uguale: era già grande quando è arrivato.","en":"The dragon stays the same: it was already big when it arrived."}}],"done":{"it":"I grandi diventano piccoli, i piccoli diventano grandi. Quasi sempre.","en":"The big get small, the small get big. Almost always."}},{"type":"p","sentences":[{"id":"c5","it":"Perché? Su un'isola il cibo è poco, e un corpo piccolo ha bisogno di meno cibo.","en":"Why? On an island food is scarce, and a small body needs less food."},{"id":"c6","it":"Gli animali piccoli, invece, hanno meno predatori e possono crescere.","en":"Small animals, on the other hand, have fewer predators and can grow."},{"id":"c7","it":"Anche in Sicilia, tanto tempo fa, vivevano elefanti nani, più o meno alti come un tavolo.","en":"In Sicily too, long ago, there were dwarf elephants, about as tall as a table."},{"id":"c8","it":"Ma la regola non vale sempre.","en":"But the rule doesn't always apply."}]},{"type":"image","imageId":"ie-komodo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c9","it":"Il drago di Komodo, la lucertola più grande del mondo, vive ancora oggi su Flores e sulle isole vicine.","en":"The Komodo dragon, the biggest lizard in the world, still lives today on Flores and the nearby islands."},{"id":"c10","it":"Per anni si è pensato che fosse diventato gigante sull'isola, ma i fossili dicono un'altra cosa: era già grande quando è arrivato dall'Australia.","en":"For years people thought it had become a giant on the island, but the fossils say something else: it was already big when it arrived from Australia."}]},{"type":"readmore","id":"ie4a2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Dove sono finiti?","en":"Where did they go?"},"sentences":[{"id":"ie4a2-more-1","it":"Gli hobbit sono scomparsi circa cinquantamila anni fa.","en":"The hobbits disappeared about fifty thousand years ago."},{"id":"ie4a2-more-2","it":"Più o meno nello stesso periodo, nella regione passavano gli esseri umani moderni, diretti verso l'Australia.","en":"At roughly the same time, modern humans were passing through the region, heading for Australia."},{"id":"ie4a2-more-3","it":"Si sono incontrati? Non lo sappiamo.","en":"Did they meet? We don't know."},{"id":"ie4a2-more-4","it":"Nello stesso periodo spariscono da Liang Bua anche gli stegodonti nani, la cicogna gigante e gli avvoltoi dell'isola.","en":"At the same time the dwarf stegodons, the giant stork and the island's vultures also vanish from Liang Bua."},{"id":"ie4a2-more-5","it":"Forse è stato un cambiamento del clima, forse un vulcano, forse l'arrivo di un nuovo predatore: noi.","en":"Maybe it was a change in the climate, maybe a volcano, maybe the arrival of a new predator: us."},{"id":"ie4a2-more-6","it":"Il ratto gigante, invece, ce l'ha fatta: vive ancora oggi nelle foreste di Flores.","en":"The giant rat, though, made it: it still lives in the forests of Flores today."},{"id":"ie4a2-more-7","it":"E il drago di Komodo, arrivato prima di tutti, è ancora lì.","en":"And the Komodo dragon, which arrived before everyone else, is still there."}]},{"type":"fox","line":{"expression":"wink","text":"The dragon broke the rule. Dragons usually do."}}]
    }
   ],
   "annotations":{
    "resti":{
     "lemma":"resto",
     "en":"remains",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "stati":{
     "lemma":"essere",
     "en":"been (sono stati trovati = were found)",
     "pos":"verb",
     "infl":"past participle, masculine plural"
    },
    "piatti":{
     "lemma":"piatto",
     "en":"flat",
     "pos":"adjective",
     "infl":"masculine plural"
    },
    "sito":{
     "lemma":"sito",
     "en":"site",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "hobbit":{
     "lemma":"hobbit",
     "en":"hobbit (the nickname of Homo floresiensis)",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "usavano":{
     "lemma":"usare",
     "en":"used",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "venivano":{
     "lemma":"venire",
     "en":"came (from)",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "vale":{
     "lemma":"valere",
     "en":"applies, holds (true)",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"più o meno",
     "en":"more or less"
    },
    {
     "it":"piano piano",
     "en":"slowly, little by little"
    },
    {
     "it":"chi l'avrebbe mai detto",
     "en":"who would have thought"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g15",
    "title":"Scavavano, hanno trovato: imperfetto o passato prossimo?",
    "titleEn":"They were digging, they found: imperfetto or passato prossimo?",
    "slides":[
     {"tab":"1","title":"The scene and the event","sub":"scavavano (what was going on) + hanno trovato (what happened)","columns":[{"head":"imperfetto","accent":true,"rows":[{"left":"the scene","it":"scav{avano}"},{"left":"a description","it":"{era} piccolissima"}]},{"head":"passato prossimo","rows":[{"left":"the event","it":"{hanno trovato}"},{"left":"a change","it":"{ha corretto}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie4a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g15"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie4a2-pic",
     "kind":"pickimg",
     "tags":["vocab:osso","vocab:pietra"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🥕","label":"carrot"},{"pic":"🔦","label":"torch"},{"pic":"🧦","label":"sock"}]},{"it":"la pietra","en":"the stone","options":[{"pic":"🪨","ok":true,"label":"stone"},{"pic":"🧁","label":"cupcake"},{"pic":"🎈","label":"balloon"},{"pic":"🪁","label":"kite"}]},{"it":"il ratto","en":"the rat","options":[{"pic":"🐀","ok":true,"label":"rat"},{"pic":"🐈","label":"cat"},{"pic":"🐄","label":"cow"},{"pic":"🦒","label":"giraffe"}]},{"it":"l'elefante","en":"the elephant","options":[{"pic":"🐘","ok":true,"label":"elephant"},{"pic":"🐖","label":"pig"},{"pic":"🦏","label":"rhino"},{"pic":"🐪","label":"camel"}]}]
    },
    {
     "id":"ie4a2-lines",
     "kind":"lines",
     "tags":["vocab:grotta","vocab:strato"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la grotta","en":"cave"},{"it":"lo strato","en":"layer"},{"it":"lo scavo","en":"dig, excavation"},{"it":"il mento","en":"chin"},{"it":"l'attrezzo","en":"tool"}]
    },
    {
     "id":"ie4a2-sort",
     "kind":"sort",
     "tags":["grammar:g15"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"ie4a2-sort","title":{"it":"La scena o il fatto?","en":"The scene or the event?"},"prompt":"Imperfetto o passato prossimo? Metti ogni frase al suo posto.","en":"Imperfetto or passato prossimo? Put each sentence in its place.","bins":[{"id":"impf","it":"la scena (imperfetto)","en":"the scene"},{"id":"pp","it":"il fatto (passato prossimo)","en":"the event"}],"items":[{"it":"La grotta era buia.","en":"The cave was dark.","bin":"impf","why":{"it":"Una descrizione: era.","en":"A description: era."}},{"it":"Hanno trovato uno scheletro.","en":"They found a skeleton.","bin":"pp","why":{"it":"Un fatto preciso.","en":"A precise event."}},{"it":"Gli hobbit erano piccoli.","en":"The hobbits were small.","bin":"impf","why":{"it":"Com'erano: imperfetto.","en":"What they were like: imperfetto."}},{"it":"Nel 2016 hanno corretto le date.","en":"In 2016 they corrected the dates.","bin":"pp","why":{"it":"Un fatto, con una data.","en":"An event, with a date."}},{"it":"Vivevano su un'isola.","en":"They lived on an island.","bin":"impf","why":{"it":"Una situazione lunga.","en":"A long-lasting situation."}},{"it":"Gli scienziati sono tornati a Flores.","en":"The scientists went back to Flores.","bin":"pp","why":{"it":"Un fatto: sono tornati.","en":"An event: sono tornati."}}]}
    },
    {
     "id":"ie4a2-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Lo scheletro è stato trovato nel 2003.","Le ossa hanno tra centomila e sessantamila anni.","A Mata Menge ci sono resti di settecentomila anni fa."],
     "questions":[{"q":{"it":"Quando hanno trovato lo scheletro?","en":"When did they find the skeleton?"},"opts":[{"it":"nel 2003","en":"in 2003","ok":true},{"it":"nel 1903","en":"in 1903"},{"it":"nel 2016","en":"in 2016"}]},{"q":{"it":"Quanti anni hanno le ossa?","en":"How old are the bones?"},"opts":[{"it":"tra centomila e sessantamila","en":"between 100,000 and 60,000","ok":true},{"it":"diciottomila","en":"18,000"},{"it":"mille","en":"a thousand"}]},{"q":{"it":"Quanto sono antichi i resti di Mata Menge?","en":"How old are the Mata Menge remains?"},"opts":[{"it":"settecentomila anni","en":"700,000 years","ok":true},{"it":"settemila anni","en":"7,000 years"},{"it":"settanta anni","en":"seventy years"}]}]
    },
    {
     "id":"ie4a2-chat",
     "kind":"chat",
     "tags":["grammar:g15","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ie4a2-chat","turns":[{"fox":{"it":"Allora, che cosa facevano gli archeologi nel 2003?","en":"So, what were the archaeologists doing in 2003?"},"pick":{"before":"","after":" in una grotta di Flores.","words":[{"it":"Scavavano"},{"it":"Hanno scavato","reply":{"it":"Ti chiedo che cosa facevano: un'azione in corso, la scena. Scavavano.","en":"I'm asking what they were doing: an action in progress, the scene. Scavavano."}},{"it":"Scavano","reply":{"it":"Nel 2003, non oggi: scavavano.","en":"In 2003, not today: scavavano."}}],"en":"They were digging in a cave on Flores."}},{"fox":{"it":"E un giorno di settembre?","en":"And one day in September?"},"pick":{"before":"Un giorno ","after":" uno scheletro piccolissimo.","words":[{"it":"hanno trovato"},{"it":"trovavano","reply":{"it":"Un giorno preciso, un fatto: hanno trovato.","en":"One precise day, an event: hanno trovato."}},{"it":"trovano","reply":{"it":"Siamo nel passato: hanno trovato.","en":"We're in the past: hanno trovato."}}],"en":"One day they found a tiny skeleton."}},{"fox":{"it":"Com'era la donna di Liang Bua?","en":"What was the woman of Liang Bua like?"},"pick":{"before":"","after":" alta circa un metro.","words":[{"it":"Era"},{"it":"È stata","reply":{"it":"Descriviamo com'era: era.","en":"We're describing what she was like: era."}},{"it":"Sono","reply":{"it":"Sono io? No, lei: era.","en":"Me? No, her: era."}}],"en":"She was about a metre tall."}}],"end":{"it":"Scena, fatto, descrizione: perfetto. Anzi, imperfetto!","en":"Scene, event, description: perfect. Or rather, imperfetto!"}}
    },
    {
     "id":"ie4a2-tf",
     "kind":"truefalse",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"truefalse","id":"ie4a2-tf","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Sulle isole gli animali grandi spesso diventano più piccoli.","en":"On islands big animals often get smaller.","answer":true,"why":{"it":"Sì: è la regola delle isole.","en":"Yes: it's the island rule."}},{"it":"Il drago di Komodo è diventato grande su Flores.","en":"The Komodo dragon became big on Flores.","answer":false,"why":{"it":"No: era già grande quando è arrivato.","en":"No: it was already big when it arrived."}},{"it":"Il ratto gigante vive ancora oggi su Flores.","en":"The giant rat still lives on Flores today.","answer":true,"why":{"it":"Sì: ce l'ha fatta.","en":"Yes: it made it."}}]}
    },
    {
     "id":"ie4a2-translate",
     "kind":"vocab",
     "tags":["vocab:grotta","vocab:osso"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦴","en":"the bone","answer":"l'osso","alt":["osso"]},{"pic":"🪨","en":"the stone","answer":"la pietra","alt":["pietra"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Racconta una scoperta: che cosa facevi quando hai trovato qualcosa di inaspettato?",
    "en":"Tell me about a discovery: what were you doing when you found something unexpected?",
    "hints":["Set the scene with the imperfetto (ero, cercavo), then the event with the passato prossimo (ho trovato).","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La scena","it":"ero in soffitta","en":"I was in the attic"},
     {"group":"La scena","it":"cercavo","en":"I was looking for"},
     {"group":"La scena","it":"pioveva","en":"it was raining"},
     {"group":"Il fatto","it":"ho trovato","en":"I found"},
     {"group":"Il fatto","it":"ho aperto","en":"I opened"},
     {"group":"Il fatto","it":"ho visto","en":"I saw"}
    ],
    "frames":[
     {"it":"Ero ___.","en":"I was …","options":[["in soffitta","in giardino","al mare"]]},
     {"it":"Cercavo ___.","en":"I was looking for …","options":[["una coperta","le chiavi","un libro"]]},
     {"it":"All'improvviso ho trovato ___.","en":"Suddenly I found …","options":[["una scatola di foto","una moneta antica","una lettera"]]}
    ],
    "starter":"Ero…, quando ho trovato…",
    "minWords":15,
    "lessonWords":["ero","cercavo","ho","trovato","quando","c'era"],
    "example":"Ero in soffitta e cercavo una coperta, quando ho trovato una scatola di foto vecchie. Dentro c'era una foto di mia nonna da bambina.",
    "speaking":{
     "it":"Racconta la tua scoperta a voce.",
     "en":"Tell your discovery out loud."
    },
    "blocks":[
     {"type":"words","id":"ie4a2-words"},
     {"type":"exercise","ex":{"id":"ie4a2-y-build","kind":"build","tags":["grammar:g15"],"hint":"Scavavano…","explain":"","en":"They were digging when they found the skeleton.","tiles":["Scavavano","quando","hanno","trovato","lo","scheletro"],"extra":["trovavano"]}}
    ]
   },
   "funFact":{
    "title":"Una cicogna più alta degli hobbit",
    "titleEn":"A stork taller than the hobbits",
    "fact":"Nella stessa grotta di Liang Bua ci sono le ossa di una cicogna gigante: era alta circa un metro e ottanta, molto più degli hobbit.",
    "factEn":"The same cave at Liang Bua holds the bones of a giant stork: it stood about one metre eighty tall, far taller than the hobbits.",
    "sourceIds":["meijer-2010"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-grotta"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Liang Bua, isola di Flores (Indonesia)",
    "era":"700.000 – 50.000 anni fa"
   },
   "images":[
    {
     "id":"ie-grotta",
     "src":"images/ie-grotta-b99643.avif",
     "title":"20160328122708 - The inside of the Liang Bua hobbit cave (homo floresiensis) (26066080056).jpg",
     "creator":"Felix Dance",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:20160328122708_-_The_inside_of_the_Liang_Bua_hobbit_cave_(homo_floresiensis)_(26066080056).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":true,
     "alt":"The wide mouth of Liang Bua cave, with hanging rock formations and green forest outside",
     "caption":"Liang Bua cave on Flores.",
     "ratio":1.5855
    },
    {
     "id":"ie-komodo",
     "src":"images/ie-komodo-c3b529.avif",
     "title":"Komodo dragon (Varanus komodoensis).jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Komodo_dragon_(Varanus_komodoensis).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A Komodo dragon walking on sand, flicking out its forked tongue",
     "caption":"A Komodo dragon in Komodo National Park.",
     "ratio":1.2681
    }
   ],
   "sources":[
    {
     "id":"nature-2016-news",
     "label":"Nature News, «Hobbits much older than thought» (2016)",
     "url":"https://www.nature.com/doifinder/10.1038/nature.2016.19651",
     "note":"First dated as young as 11,000 years; new excavations show the hobbits were gone from the cave by 50,000 years ago."
    },
    {
     "id":"sutikna-2016",
     "label":"Sutikna et al., Nature 532 (2016), «Revised stratigraphy and chronology for Homo floresiensis at Liang Bua»",
     "url":"https://doi.org/10.1038/nature17179",
     "note":"Earlier ages (~18 ka for LB1, last appearance ~17 or 13–11 ka) not supported; skeletal remains about 100–60 ka; stone artefacts about 190–50 ka."
    },
    {
     "id":"australian-museum",
     "label":"Australian Museum, Homo floresiensis",
     "url":"https://australianmuseum.net.au/Homo-floresiensis",
     "note":"Remains 100,000–60,000 years old; tools 190,000–50,000; LB1 discovered September 2003; modern humans moving through the region about 50,000 years ago."
    },
    {
     "id":"scitable-flores",
     "label":"Nature Scitable, «Homo floresiensis: making sense of the small-bodied hominin fossils»",
     "url":"https://www.nature.com/scitable/knowledge/library/homo-floresiensis-making-sense-of-the-small-91387735",
     "note":"LB1 about 1.06 m, like a 3–4-year-old child today; dwarf Stegodon florensis insularis."
    },
    {
     "id":"si-lb1",
     "label":"Smithsonian, Homo floresiensis LB1 cranium",
     "url":"https://si.edu/object/3d/homo-floresiensis-cranium:425a517b-8308-4ac9-8f3b-08f74e4ff9e5",
     "note":"Adult female, about 30, a little over 1 m tall; brain about 400 cc, as small as a chimpanzee's."
    },
    {
     "id":"kaifu-2024",
     "label":"Kaifu et al., Nature Communications (2024), «Early evolution of small body size in Homo floresiensis»",
     "url":"https://doi.org/10.1038/s41467-024-50649-7",
     "note":"Mata Menge humerus and teeth about 700,000 years old; even smaller than Liang Bua; likely descended from early Asian Homo erectus."
    },
    {
     "id":"meijer-2010",
     "label":"Meijer et al. (2010); NHM (2022) on Leptoptilos robustus",
     "url":"https://www.nhm.ac.uk/discover/news/2022/july/prehistoric-giant-stork-competed-hobbit-human-relative-for-food.html",
     "note":"Giant marabou stork at Liang Bua, about 1.8 m tall."
    },
    {
     "id":"hocknull-2009",
     "label":"Hocknull et al., PLoS ONE (2009), «Dragon's paradise lost»",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC2748693",
     "note":"Komodo dragon arrived on Flores already large, about 900,000 years ago; did not become a giant through island evolution."
    },
    {
     "id":"pbs-island-rule",
     "label":"NOVA, «Gigantism and dwarfism on islands»",
     "url":"https://www.pbs.org/wgbh/nova/article/gigantism-and-dwarfism-islands/",
     "note":"Foster (1964): big mammals tend to shrink on islands, small ones to grow; the 'island rule'."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  },
  "journeyA1":{
   "id":"isole-evoluzione/flores@A1",
   "lessonKey":"isole-evoluzione/flores",
   "level":"A1",
   "minutes":15,
   "title":"Flores: l'isola degli hobbit",
   "titleEn":"Flores: the Hobbit Island",
   "plainKickers":true,
   "labels":{
    "hook":"Flores: l'isola degli hobbit",
    "practice1":"Pattern",
    "practice2":"Ripasso: Flores"
   },
   "hook":{
    "imageId":"ie-grotta",
    "question":"In questa grotta c'è lo scheletro di una donna adulta. Quanto è alta?",
    "en":"In this cave there's the skeleton of an adult woman. How tall is she?",
    "prediction":{
     "options":[{"it":"Circa un metro","en":"About one metre"},{"it":"Circa un metro e mezzo","en":"About one and a half metres"},{"it":"Circa due metri","en":"About two metres"}],
     "answer":"About one metre six."
    },
    "intro":{
     "it":"Ciao! Oggi entriamo in una grotta, su un'isola dell'Indonesia.",
     "en":"Hi! Today we're going into a cave, on an island in Indonesia."
    },
    "warmup":[
     {"it":"la grotta","en":"cave"},
     {"it":"lo scheletro","en":"skeleton"},
     {"it":"l'osso","en":"bone"},
     {"it":"alto","en":"tall"},
     {"it":"piccolo","en":"small"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This cave has layers. So does this pattern."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: describe yourself in numbers."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a stork that looked down on the hobbits."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la scoperta",
     "title":"La donna di Liang Bua",
     "titleEn":"The Woman of Liang Bua",
     "blocks":[{"type":"image","imageId":"ie-grotta","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nel 2003 alcuni archeologi scavano in una grotta sull'isola di Flores, in Indonesia.","en":"In 2003 some archaeologists are digging in a cave on the island of Flores, in Indonesia."},{"id":"a2","it":"La grotta si chiama Liang Bua.","en":"The cave is called Liang Bua."},{"id":"a3","it":"A quasi sei metri sotto terra trovano uno scheletro.","en":"Almost six metres underground they find a skeleton."}]},{"type":"p","sentences":[{"id":"a4","it":"È lo scheletro di una donna adulta, ma è piccolissima: è alta circa un metro e sei centimetri.","en":"It's the skeleton of an adult woman, but she's tiny: she's about one metre six centimetres tall."},{"id":"a5","it":"Il suo cervello è piccolo, come il cervello di uno scimpanzé.","en":"Her brain is small, like a chimpanzee's brain."},{"id":"a6","it":"Ha piedi lunghi e braccia lunghe.","en":"She has long feet and long arms."},{"id":"a7","it":"Le ossa sono molto fragili. Gli archeologi lavorano piano, con i pennelli.","en":"The bones are very fragile. The archaeologists work slowly, with brushes."}]},{"type":"fox","line":{"expression":"pleased","text":"There's the answer to my first question: about a metre. Shorter than most fridges."}},{"type":"height","id":"ie4a1-height","prompt":"Quanto sei alto? Muovi il cursore e mettiti accanto a lei.","en":"How tall are you? Move the slider and stand next to her.","min":140,"max":205,"start":170,"her":106,"you":{"it":"tu","en":"you"},"she":{"it":"lei","en":"her"},"levels":[{"max":0.57,"it":"Ti arriva ai fianchi.","en":"She comes up to your hips."},{"max":0.67,"it":"Ti arriva alla vita.","en":"She comes up to your waist."},{"max":0.77,"it":"Ti arriva al petto.","en":"She comes up to your chest."},{"max":9,"it":"Ti arriva alle spalle.","en":"She comes up to your shoulders."}],"done":{"it":"Un metro e sei: come un bambino di tre o quattro anni di oggi.","en":"One metre six: like a three- or four-year-old child today."}},{"type":"p","sentences":[{"id":"a8","it":"Non è una persona come noi: è un'altra specie umana.","en":"She isn't a person like us: she's another human species."},{"id":"a9","it":"Il suo nome scientifico è Homo floresiensis.","en":"Its scientific name is Homo floresiensis."},{"id":"a10","it":"I giornali la chiamano «hobbit», come i personaggi di un libro famoso.","en":"The newspapers call her «hobbit», like the characters in a famous book."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le date",
     "title":"Quanti anni hanno?",
     "titleEn":"How Old Are They?",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Quanti anni ha lo scheletro?","en":"How old is the skeleton?"},{"id":"b2","it":"All'inizio gli scienziati dicono: diciottomila anni.","en":"At first the scientists say: eighteen thousand years."},{"id":"b3","it":"Ma la grotta è difficile da leggere.","en":"But the cave is hard to read."},{"id":"b4","it":"Gli archeologi continuano a scavare per tanti anni.","en":"The archaeologists go on digging for many years."}]},{"type":"layers","id":"ie4a1-layers","prompt":"Leggi la grotta come un libro: quanti anni hanno le ossa?","en":"Read the cave like a book: how old are the bones?","labels":{"young":{"it":"terra giovane","en":"young earth"},"old":{"it":"terra antica","en":"old earth"},"bones":{"it":"le ossa","en":"the bones"},"tools":{"it":"gli attrezzi","en":"the tools"}},"dates":["18.000?","100.000 – 60.000","50.000","700.000"],"steps":[{"btn":{"it":"2004: la prima data","en":"2004: the first date"},"it":"La terra sopra le ossa ha circa diciottomila anni. Allora anche le ossa sono giovani?","en":"The earth above the bones is about eighteen thousand years old. So are the bones young too?","q":{"it":"Secondo te, le ossa sono più giovani o più vecchie?","en":"Do you think the bones are younger or older?","options":[{"it":"più vecchie","en":"older","ok":true},{"it":"più giovani","en":"younger"},{"it":"uguali","en":"the same"}],"why":{"it":"Più vecchie! Guarda la terra intorno.","en":"Older! Look at the earth around them."}}},{"btn":{"it":"Scaviamo ancora","en":"Let's dig further"},"it":"Gli strati non sono piatti: l'acqua ha portato via la terra antica e terra giovane ha riempito il buco.","en":"The layers aren't flat: water carried away the old earth and young earth filled the hole."},{"btn":{"it":"2016: le date giuste","en":"2016: the right dates"},"it":"Le ossa hanno tra centomila e sessantamila anni. Gli attrezzi di pietra arrivano fino a cinquantamila anni fa.","en":"The bones are between a hundred thousand and sixty thousand years old. The stone tools go up to fifty thousand years ago."}],"done":{"it":"La grotta ha cambiato la storia: gli hobbit sono molto più antichi.","en":"The cave changed the story: the hobbits are much older."}},{"type":"p","sentences":[{"id":"b5","it":"Gli strati di terra non sono tutti uguali: in un punto c'è terra giovane vicino a terra antica.","en":"The layers of earth aren't all the same: in one spot there's young earth next to old earth."},{"id":"b6","it":"Nel 2016 arrivano le date giuste: le ossa hanno tra sessantamila e centomila anni.","en":"In 2016 the right dates arrive: the bones are between sixty thousand and a hundred thousand years old.","gap":{"id":"gp-isole-flores-A1","answer":"centomila","options":["centomila","cento","mille"]}},{"id":"b7","it":"Gli attrezzi di pietra sono ancora più vecchi: alcuni hanno centonovantamila anni!","en":"The stone tools are even older: some are a hundred and ninety thousand years old!"}]},{"type":"p","sentences":[{"id":"b8","it":"Poi, in un'altra parte dell'isola, gli scienziati trovano denti e un piccolo osso di settecentomila anni fa.","en":"Then, in another part of the island, the scientists find teeth and a small bone from seven hundred thousand years ago."},{"id":"b9","it":"Sono di antenati degli hobbit, ancora più piccoli!","en":"They belong to ancestors of the hobbits, even smaller!"},{"id":"b10","it":"Le date cambiano, ma lo scheletro è lo stesso: la scienza è così.","en":"The dates change, but the skeleton is the same: that's science."}]},{"type":"useful","id":"ie4a1-u-detto","it":"Chi l'avrebbe mai detto?","en":"Who would have thought?","when":"When the quiet colleague turns out to play the drums.","note":"Also when a cave changes its mind."},{"type":"fox","line":{"expression":"thinking","text":"Science changing its mind isn't a failure. It's the job."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · giganti e nani",
     "title":"La regola delle isole",
     "titleEn":"The Island Rule",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Su Flores vivono anche animali strani.","en":"Strange animals live on Flores too."},{"id":"c2","it":"C'è un elefante piccolo, lo stegodonte nano.","en":"There's a small elephant, the dwarf stegodon."},{"id":"c3","it":"C'è un ratto gigante, grande come un coniglio.","en":"There's a giant rat, as big as a rabbit."},{"id":"c4","it":"E c'è una cicogna altissima: un metro e ottanta!","en":"And there's a very tall stork: one metre eighty!"},{"id":"c5","it":"Sulle isole gli animali grandi spesso diventano piccoli, e gli animali piccoli diventano grandi. È la «regola delle isole».","en":"On islands big animals often become small, and small animals become big. It's the «island rule»."}]},{"type":"islandrule","id":"ie4a1-rule","prompt":"Prima indovina: sull'isola, ogni animale diventa più piccolo, più grande o resta uguale? Poi muovi il cursore.","en":"First guess: on the island, does each animal get smaller, bigger or stay the same? Then move the slider.","choices":[{"id":"piccolo","it":"più piccolo","en":"smaller"},{"id":"grande","it":"più grande","en":"bigger"},{"id":"uguale","it":"uguale","en":"the same"}],"slider":{"it":"migliaia di anni sull'isola","en":"thousands of years on the island"},"animals":[{"id":"stego","it":"l'elefante (stegodonte)","en":"the elephant (stegodon)","pic":"🐘","ans":"piccolo","f":0.45,"say":{"it":"Lo stegodonte diventa nano.","en":"The stegodon becomes a dwarf."}},{"id":"homo","it":"l'antenato umano","en":"the human ancestor","pic":"🧍","ans":"piccolo","f":0.65,"say":{"it":"L'antenato umano diventa piccolo: ecco gli hobbit.","en":"The human ancestor becomes small: here are the hobbits."}},{"id":"ratto","it":"il ratto","en":"the rat","pic":"🐀","ans":"grande","f":2,"say":{"it":"Il ratto diventa grande come un coniglio.","en":"The rat becomes as big as a rabbit."}},{"id":"drago","it":"il drago di Komodo","en":"the Komodo dragon","pic":"🦎","ans":"uguale","f":1,"say":{"it":"Il drago resta uguale: arriva già grande.","en":"The dragon stays the same: it arrives already big."}}],"done":{"it":"I grandi diventano piccoli, i piccoli diventano grandi. Quasi sempre.","en":"The big get small, the small get big. Almost always."}},{"type":"p","sentences":[{"id":"c6","it":"Perché? Sull'isola c'è poco cibo, e un animale piccolo mangia meno.","en":"Why? On the island there's little food, and a small animal eats less."},{"id":"c7","it":"Anche in Sicilia, tanto tempo fa, vivono elefanti nani: sono alti come un tavolo!","en":"In Sicily too, long ago, there are dwarf elephants: they're as tall as a table!"}]},{"type":"image","imageId":"ie-komodo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c8","it":"Ma c'è un'eccezione: il drago di Komodo.","en":"But there's an exception: the Komodo dragon."},{"id":"c9","it":"È una lucertola enorme, lunga fino a tre metri.","en":"It's an enormous lizard, up to three metres long."},{"id":"c10","it":"Il drago arriva sull'isola dall'Australia, ed è già grande!","en":"The dragon arrives on the island from Australia, and it's already big!"},{"id":"c11","it":"Mangia anche animali grandi, come i cervi.","en":"It eats big animals too, like deer."}]},{"type":"readmore","id":"ie4a1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Dove sono finiti?","en":"Where did they go?"},"sentences":[{"id":"ie4a1-more-1","it":"Dove sono gli hobbit oggi? Non ci sono più.","en":"Where are the hobbits today? They're gone."},{"id":"ie4a1-more-2","it":"Gli ultimi vivono circa cinquantamila anni fa.","en":"The last ones live about fifty thousand years ago."},{"id":"ie4a1-more-3","it":"In quel periodo spariscono anche gli stegodonti nani e la cicogna gigante.","en":"At that time the dwarf stegodons and the giant stork vanish too."},{"id":"ie4a1-more-4","it":"Perché? Forse cambia il clima. Forse arriva un nuovo animale: l'essere umano moderno. Non lo sappiamo.","en":"Why? Maybe the climate changes. Maybe a new animal arrives: the modern human. We don't know."},{"id":"ie4a1-more-5","it":"Il ratto gigante, invece, vive ancora oggi su Flores.","en":"The giant rat, though, still lives on Flores today."},{"id":"ie4a1-more-6","it":"E il drago di Komodo? È ancora lì!","en":"And the Komodo dragon? It's still there!"}]},{"type":"fox","line":{"expression":"wink","text":"The dragon broke the rule. Dragons usually do."}}]
    }
   ],
   "annotations":{
    "hobbit":{
     "lemma":"hobbit",
     "en":"hobbit (the nickname of Homo floresiensis)",
     "pos":"noun",
     "infl":"masculine, invariable"
    },
    "trovano":{
     "lemma":"trovare",
     "en":"they find",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    }
   },
   "phrases":[
    {
     "it":"sotto terra",
     "en":"underground"
    },
    {
     "it":"ancora più",
     "en":"even more"
    },
    {
     "it":"chi l'avrebbe mai detto",
     "en":"who would have thought"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g42",
    "title":"Un metro e sei, centomila anni: i numeri",
    "titleEn":"One metre six, a hundred thousand years: numbers",
    "slides":[
     {"tab":"1","title":"Big numbers in one word","sub":"cento, mille, mila: diciottomila, centomila, settecentomila","columns":[{"head":"numero","accent":true,"rows":[{"left":"100","it":"{cento}"},{"left":"1.000","it":"{mille}"},{"left":"18.000","it":"diciotto{mila}"}]},{"head":"numero","rows":[{"left":"60.000","it":"sessanta{mila}"},{"left":"100.000","it":"cento{mila}"},{"left":"700.000","it":"settecento{mila}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"ie4a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g42"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"ie4a1-pic",
     "kind":"pickimg",
     "tags":["vocab:osso","vocab:pietra"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'osso","en":"the bone","options":[{"pic":"🦴","ok":true,"label":"bone"},{"pic":"🥕","label":"carrot"},{"pic":"🔦","label":"torch"},{"pic":"🧦","label":"sock"}]},{"it":"la pietra","en":"the stone","options":[{"pic":"🪨","ok":true,"label":"stone"},{"pic":"🧁","label":"cupcake"},{"pic":"🎈","label":"balloon"},{"pic":"🪁","label":"kite"}]},{"it":"il ratto","en":"the rat","options":[{"pic":"🐀","ok":true,"label":"rat"},{"pic":"🐈","label":"cat"},{"pic":"🐄","label":"cow"},{"pic":"🦒","label":"giraffe"}]},{"it":"l'elefante","en":"the elephant","options":[{"pic":"🐘","ok":true,"label":"elephant"},{"pic":"🐖","label":"pig"},{"pic":"🦏","label":"rhino"},{"pic":"🐪","label":"camel"}]}]
    },
    {
     "id":"ie4a1-hear",
     "kind":"hearnum",
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":2003,"pre":"🦴"},{"n":2016,"pre":"📅"},{"n":106,"pre":"📏"}]
    },
    {
     "id":"ie4a1-lines",
     "kind":"lines",
     "tags":["vocab:grotta","vocab:scheletro"],
     "hint":"",
     "explain":"",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la grotta","en":"cave"},{"it":"lo scheletro","en":"skeleton"},{"it":"il cervello","en":"brain"},{"it":"la cicogna","en":"stork"},{"it":"il ratto","en":"rat"}]
    },
    {
     "id":"ie4a1-odd",
     "kind":"odd",
     "tags":["vocab:animali"],
     "hint":"",
     "explain":"",
     "prompt":"Quale animale diventa più grande sull'isola?",
     "en":"Which animal gets bigger on the island?",
     "odd":2,
     "items":[{"it":"l'elefante","en":"the elephant","pic":"🐘"},{"it":"l'antenato umano","en":"the human ancestor","pic":"🧍"},{"it":"il ratto","en":"the rat","pic":"🐀"},{"it":"lo stegodonte","en":"the stegodon","pic":"🦣"}],
     "why":{"it":"Il ratto diventa grande come un coniglio. Gli altri diventano piccoli.","en":"The rat grows as big as a rabbit. The others get small."}
    },
    {
     "id":"ie4a1-lq",
     "kind":"listenq",
     "tags":["vocab:numeri","story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["La grotta si chiama Liang Bua.","Lo scheletro è a quasi sei metri sotto terra.","La donna è alta circa un metro e sei."],
     "questions":[{"q":{"it":"Come si chiama la grotta?","en":"What's the cave called?"},"opts":[{"it":"Liang Bua","en":"Liang Bua","ok":true},{"it":"Mata Menge","en":"Mata Menge"},{"it":"Komodo","en":"Komodo"}]},{"q":{"it":"A quanti metri sotto terra è lo scheletro?","en":"How many metres underground is the skeleton?"},"opts":[{"it":"quasi sei","en":"almost six","ok":true},{"it":"sedici","en":"sixteen"},{"it":"sessanta","en":"sixty"}]},{"q":{"it":"Quanto è alta la donna?","en":"How tall is the woman?"},"opts":[{"it":"circa un metro e sei","en":"about 1.06 m","ok":true},{"it":"circa un metro e sessanta","en":"about 1.60 m"},{"it":"circa due metri","en":"about 2 m"}]}]
    },
    {
     "id":"ie4a1-chat",
     "kind":"chat",
     "tags":["grammar:g42","story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"ie4a1-chat","turns":[{"fox":{"it":"Quando trovano lo scheletro?","en":"When do they find the skeleton?"},"pick":{"before":"Nel ","after":".","words":[{"it":"duemilatré"},{"it":"milleottocentotrentacinque","reply":{"it":"Quello è Darwin alle Galápagos!","en":"That's Darwin in the Galápagos!"}},{"it":"duemilasedici","reply":{"it":"Nel 2016 arrivano le date nuove. Lo scheletro arriva prima.","en":"In 2016 the new dates arrive. The skeleton comes first."}}],"en":"In 2003."}},{"fox":{"it":"E quanto è alta la donna?","en":"And how tall is the woman?"},"pick":{"before":"È alta un metro e ","after":" centimetri.","words":[{"it":"sei"},{"it":"sessanta","reply":{"it":"Un metro e sessanta? È alta come tante persone di oggi!","en":"One metre sixty? That's as tall as lots of people today!"}},{"it":"sedici","reply":{"it":"Un metro e sedici? Un po' meno!","en":"One metre sixteen? A bit less!"}}],"en":"She's one metre six centimetres tall."}},{"fox":{"it":"E il drago di Komodo, quanto è lungo?","en":"And the Komodo dragon, how long is it?"},"pick":{"before":"È lungo fino a ","after":" metri.","words":[{"it":"tre"},{"it":"trenta","reply":{"it":"Trenta metri? È un drago, sì, ma non così!","en":"Thirty metres? It's a dragon, yes, but not like that!"}},{"it":"tredici","reply":{"it":"Tredici? Troppi!","en":"Thirteen? Too many!"}}],"en":"It's up to three metres long."}}],"end":{"it":"Numeri perfetti!","en":"Perfect numbers!"}}
    },
    {
     "id":"ie4a1-translate",
     "kind":"vocab",
     "tags":["vocab:grotta","vocab:osso"],
     "hint":"",
     "explain":"",
     "mode":"translate",
     "items":[{"pic":"🦴","en":"the bone","answer":"l'osso","alt":["osso"]},{"pic":"🐀","en":"the rat","answer":"il ratto","alt":["ratto"]}]
    }
   ],
   "makeItYours":{
    "prompt":"Descriviti con i numeri: quanto sei alto, quanti anni hai, dove abiti?",
    "en":"Describe yourself with numbers: how tall are you, how old are you, where do you live?",
    "hints":["Use numbers in words: un metro e settanta, trentadue anni, numero quattordici.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Quanto","it":"sono alto / alta","en":"I'm … tall"},
     {"group":"Quanto","it":"un metro e …","en":"one metre …"},
     {"group":"Gli anni","it":"ho … anni","en":"I'm … years old"},
     {"group":"Dove","it":"abito al numero …","en":"I live at number …"},
     {"group":"Numeri","it":"cento","en":"a hundred"},
     {"group":"Numeri","it":"mille","en":"a thousand"}
    ],
    "frames":[
     {"it":"Sono alto un metro e ___.","en":"I'm one metre … tall.","options":[["sessanta","settanta","ottanta"]]},
     {"it":"Ho ___ anni.","en":"I'm … years old.","options":[["venticinque","trentadue","quarantotto"]]},
     {"it":"Abito al numero ___.","en":"I live at number …","options":[["quattordici","tre","cento"]]}
    ],
    "starter":"Sono alto un metro e…",
    "minWords":12,
    "lessonWords":["metro","anni","numero","cento","alto","sei"],
    "example":"Sono alta un metro e sessantotto. Ho trentadue anni. Abito al numero quattordici di via Roma.",
    "speaking":{
     "it":"Descriviti a voce, con i numeri.",
     "en":"Describe yourself out loud, with numbers."
    },
    "blocks":[
     {"type":"words","id":"ie4a1-words"},
     {"type":"exercise","ex":{"id":"ie4a1-y-build","kind":"build","tags":["grammar:g42"],"hint":"La donna di Flores…","explain":"","en":"The woman of Flores is one metre tall.","tiles":["La","donna","di","Flores","è","alta","un","metro"],"extra":["uno"]}}
    ]
   },
   "funFact":{
    "title":"Una cicogna più alta degli hobbit",
    "titleEn":"A stork taller than the hobbits",
    "fact":"Nella grotta di Liang Bua ci sono anche le ossa di una cicogna gigante: è alta un metro e ottanta!",
    "factEn":"The Liang Bua cave also holds the bones of a giant stork: it's one metre eighty tall!",
    "sourceIds":["meijer-2010"],
    "tags":["isole-evoluzione"],
    "imageId":"ie-grotta"
   },
   "atlas":{
    "topic":"Natura ed evoluzione",
    "place":"Liang Bua, isola di Flores (Indonesia)",
    "era":"700.000 – 50.000 anni fa"
   },
   "images":[
    {
     "id":"ie-grotta",
     "src":"images/ie-grotta-b99643.avif",
     "title":"20160328122708 - The inside of the Liang Bua hobbit cave (homo floresiensis) (26066080056).jpg",
     "creator":"Felix Dance",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:20160328122708_-_The_inside_of_the_Liang_Bua_hobbit_cave_(homo_floresiensis)_(26066080056).jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":true,
     "alt":"The wide mouth of Liang Bua cave, with hanging rock formations and green forest outside",
     "caption":"Liang Bua cave on Flores.",
     "ratio":1.5855
    },
    {
     "id":"ie-komodo",
     "src":"images/ie-komodo-c3b529.avif",
     "title":"Komodo dragon (Varanus komodoensis).jpg",
     "creator":"Charles J. Sharp",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Komodo_dragon_(Varanus_komodoensis).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A Komodo dragon walking on sand, flicking out its forked tongue",
     "caption":"A Komodo dragon in Komodo National Park.",
     "ratio":1.2681
    }
   ],
   "sources":[
    {
     "id":"nature-2016-news",
     "label":"Nature News, «Hobbits much older than thought» (2016)",
     "url":"https://www.nature.com/doifinder/10.1038/nature.2016.19651",
     "note":"First dated as young as 11,000 years; new excavations show the hobbits were gone from the cave by 50,000 years ago."
    },
    {
     "id":"sutikna-2016",
     "label":"Sutikna et al., Nature 532 (2016), «Revised stratigraphy and chronology for Homo floresiensis at Liang Bua»",
     "url":"https://doi.org/10.1038/nature17179",
     "note":"Earlier ages (~18 ka for LB1, last appearance ~17 or 13–11 ka) not supported; skeletal remains about 100–60 ka; stone artefacts about 190–50 ka."
    },
    {
     "id":"australian-museum",
     "label":"Australian Museum, Homo floresiensis",
     "url":"https://australianmuseum.net.au/Homo-floresiensis",
     "note":"Remains 100,000–60,000 years old; tools 190,000–50,000; LB1 discovered September 2003; modern humans moving through the region about 50,000 years ago."
    },
    {
     "id":"scitable-flores",
     "label":"Nature Scitable, «Homo floresiensis: making sense of the small-bodied hominin fossils»",
     "url":"https://www.nature.com/scitable/knowledge/library/homo-floresiensis-making-sense-of-the-small-91387735",
     "note":"LB1 about 1.06 m, like a 3–4-year-old child today; dwarf Stegodon florensis insularis."
    },
    {
     "id":"si-lb1",
     "label":"Smithsonian, Homo floresiensis LB1 cranium",
     "url":"https://si.edu/object/3d/homo-floresiensis-cranium:425a517b-8308-4ac9-8f3b-08f74e4ff9e5",
     "note":"Adult female, about 30, a little over 1 m tall; brain about 400 cc, as small as a chimpanzee's."
    },
    {
     "id":"kaifu-2024",
     "label":"Kaifu et al., Nature Communications (2024), «Early evolution of small body size in Homo floresiensis»",
     "url":"https://doi.org/10.1038/s41467-024-50649-7",
     "note":"Mata Menge humerus and teeth about 700,000 years old; even smaller than Liang Bua; likely descended from early Asian Homo erectus."
    },
    {
     "id":"meijer-2010",
     "label":"Meijer et al. (2010); NHM (2022) on Leptoptilos robustus",
     "url":"https://www.nhm.ac.uk/discover/news/2022/july/prehistoric-giant-stork-competed-hobbit-human-relative-for-food.html",
     "note":"Giant marabou stork at Liang Bua, about 1.8 m tall."
    },
    {
     "id":"hocknull-2009",
     "label":"Hocknull et al., PLoS ONE (2009), «Dragon's paradise lost»",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC2748693",
     "note":"Komodo dragon arrived on Flores already large, about 900,000 years ago; did not become a giant through island evolution."
    },
    {
     "id":"pbs-island-rule",
     "label":"NOVA, «Gigantism and dwarfism on islands»",
     "url":"https://www.pbs.org/wgbh/nova/article/gigantism-and-dwarfism-islands/",
     "note":"Foster (1964): big mammals tend to shrink on islands, small ones to grow; the 'island rule'."
    }
   ],
   "next":{
    "href":"/courses/isole-evoluzione",
    "label":"Back to the islands course"
   }
  }
 }
});
