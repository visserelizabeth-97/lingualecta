/* The lessons of the old course "Secrets of Italian Pasta". Loaded when one of them is opened. */
LLAPP.course("pasta-pizza",{
 "origini":{
  "journey":{
   "id":"pasta-pizza/origini@A2",
   "lessonKey":"pasta-pizza/origini",
   "level":"A2",
   "minutes":20,
   "title":"Chi ha inventato la pasta? E perché tante forme?",
   "titleEn":"Who Invented Pasta, and Why Are There So Many Shapes?",
   "labels":{
    "hook":"In cucina",
    "practice1":"Più lunghi, più corti: i comparativi",
    "practice2":"Ripasso: la pasta e le sue forme"
   },
   "hook":{
    "question":"Secondo te, quanti tipi di pasta ci sono in Italia?",
    "en":"What do you think: how many kinds of pasta are there in Italy?",
    "imageId":"pasta-shapes",
    "prediction":{
     "options":[{"it":"Circa 35","en":"About 35"},{"it":"Più di 350","en":"More than 350"},{"it":"Più di 3500","en":"More than 3,500"}],
     "answer":"More than 350, by the usual count, and every region has its own."
    },
    "warmup":[
     {"it":"il piatto","en":"dish, plate"},
     {"it":"la forma","en":"shape"},
     {"it":"il sugo","en":"sauce"},
     {"it":"la forchetta","en":"fork"},
     {"it":"più … di","en":"more … than"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here. And look out for the green cards: phrases you can use at a real Italian table."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Più + adjective + di: and the adjective agrees, so «la pasta è più buona», «gli spaghetti sono più lunghi». Your misses are saved for later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn in the kitchen! First cook a real carbonara: find the ingredients, then put the steps in order. Then tell me about your favourite pasta dish."
    },
    "end":{
     "expression":"wink",
     "text":"In 1930 the Futurists tried to ban pasta in Italy. They lost. Your carbonara is proof."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il mistero",
     "title":"Marco Polo e la pasta",
     "titleEn":"Marco Polo and pasta",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Tutti conoscono la pasta: è uno dei piatti {più famosi} del mondo.","en":"Everyone knows pasta: it's one of the most famous dishes in the world."},{"id":"a2","it":"Ma chi l'ha inventata?","en":"But who invented it?"},{"id":"a3","it":"Molte persone raccontano questa storia: Marco Polo ha portato la pasta dalla Cina.","en":"Many people tell this story: Marco Polo brought pasta from China."}]},{"type":"image","imageId":"marco-polo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Marco Polo era un mercante di Venezia.","en":"Marco Polo was a merchant from Venice."},{"id":"a5","it":"Nel 1295 è tornato in Italia, dopo un viaggio lunghissimo in Asia.","en":"In 1295 he came back to Italy, after a very long journey in Asia."}]},{"type":"truefalse","id":"tf-polo","prompt":"Che cosa sai già? Vero o falso?","en":"What do you already know? True or false?","items":[{"it":"Marco Polo ha portato la pasta in Italia.","en":"Marco Polo brought pasta to Italy.","answer":false,"why":{"it":"È una leggenda: in Italia la pasta c'era già prima del suo ritorno.","en":"It's a legend: there was already pasta in Italy before he came back."},"sourceId":"natgeo-pasta"},{"it":"In Cina c'erano già i noodles, molto tempo fa.","en":"There were already noodles in China, a long time ago.","answer":true,"why":{"it":"Gli archeologi hanno trovato dei noodles di circa 4000 anni fa.","en":"Archaeologists have found noodles from about 4,000 years ago."},"sourceId":"nature-lajia"},{"it":"La storia di Marco Polo e della pasta è nata in America.","en":"The story of Marco Polo and pasta was born in America.","answer":true,"why":{"it":"Nel 1929, in una rivista americana sulla pasta.","en":"In 1929, in an American magazine about pasta."},"sourceId":"ckbk-polo"}]},{"type":"p","sentences":[{"id":"a6","it":"La storia di Marco Polo è una leggenda.","en":"The Marco Polo story is a legend."},{"id":"a7","it":"È nata nel 1929, in una rivista americana sulla pasta.","en":"It was born in 1929, in an American magazine about pasta."},{"id":"a8","it":"In realtà, la pasta italiana è {più antica} del suo viaggio.","en":"In reality, Italian pasta is older than his journey."},{"id":"a9","it":"Prima del suo ritorno, a Genova, un soldato aveva già un cesto di «maccheroni».","en":"Before his return, in Genoa, a soldier already had a basket of «macaroni»."}]},{"type":"mapquiz","id":"m-idrisi","imageId":"italy-map","prompt":"Circa cento anni prima, un geografo arabo, al-Idrisi, ha visto fare la pasta in Italia. Dove? Tocca A, B o C.","en":"About a hundred years earlier, an Arab geographer, al-Idrisi, saw pasta being made in Italy. Where? Tap A, B or C.","spots":[{"id":"venezia","label":"A","x":48,"y":16.3,"it":"a Venezia","en":"in Venice"},{"id":"napoli","label":"B","x":62.9,"y":54.3,"it":"a Napoli","en":"in Naples"},{"id":"sicilia","label":"C","x":56,"y":76.5,"it":"in Sicilia","en":"in Sicily","correct":true}],"reveal":{"it":"Esatto: in Sicilia! Al-Idrisi ha scritto che lì facevano la pasta, molto prima di Marco Polo.","en":"Right: in Sicily! Al-Idrisi wrote that they made pasta there, long before Marco Polo.","sourceId":"natgeo-pasta"}},{"type":"p","sentences":[{"id":"a10","it":"E in Cina? Lì gli archeologi hanno trovato una ciotola di noodles: hanno circa 4000 anni!","en":"And in China? There archaeologists found a bowl of noodles: they're about 4,000 years old!"},{"id":"a11","it":"Allora la pasta non ha un solo inventore.","en":"So pasta doesn't have just one inventor."}]},{"type":"fox","line":{"expression":"curious","text":"In his book, Marco Polo describes a tree that gives a kind of flour. Historians think it was probably the sago palm, not pasta at all!"}},{"type":"useful","id":"u-cose","lead":{"it":"Davanti a un cibo nuovo, come Marco Polo in Asia…","en":"In front of a new food, like Marco Polo in Asia…"},"it":"Scusi, che cos'è questo?","en":"Excuse me, what is this?","when":"At a market, a bakery or a restaurant, when you see something you don't know.","note":"«Scusi» is polite, for a stranger. With a friend, say «scusa»."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Napoli",
     "title":"I mangiamaccheroni",
     "titleEn":"The macaroni-eaters",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Nel Cinquecento i napoletani avevano un soprannome: «mangiafoglia».","en":"In the 1500s the people of Naples had a nickname: «leaf-eaters»."},{"id":"b2","it":"Vuol dire: persone che mangiano foglie, cioè verdura.","en":"It means: people who eat leaves, that is, vegetables."},{"id":"b3","it":"Poi, nel Seicento, è arrivata una macchina nuova: il torchio.","en":"Then, in the 1600s, a new machine arrived: the press."},{"id":"b4","it":"Con il torchio, fare la pasta era {più facile} e {più veloce}.","en":"With the press, making pasta was easier and faster."}]},{"type":"image","imageId":"pasta-factory"},{"type":"image","imageId":"spaghetti","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b5","it":"La pasta secca è {più pratica} della pasta fresca: puoi conservarla per tanto tempo.","en":"Dried pasta is more practical than fresh pasta: you can keep it for a long time."},{"id":"b6","it":"Così, dal Settecento, i napoletani sono diventati i «mangiamaccheroni».","en":"So, from the 1700s, the people of Naples became the «macaroni-eaters»."}]},{"type":"tiles","id":"t-torchio","en":"The press is faster than hands.","tiles":["Il","torchio","è","più","veloce","delle","mani"],"extra":["che"],"note":"più + adjective + di: «delle mani» = di + le mani."},{"type":"image","imageId":"boys-spaghetti","float":"right"},{"type":"p","sentences":[{"id":"b7","it":"A Napoli la gente mangiava la pasta per strada, con le mani!","en":"In Naples people ate pasta in the street, with their hands!"},{"id":"b8","it":"Anche il re, Ferdinando IV, mangiava la pasta con le dita.","en":"Even the king, Ferdinand IV, ate pasta with his fingers.","gap":{"id":"gp-pasta-pizza-origini-A2","answer":"con","options":["con","di","in"]}},{"id":"b9","it":"Oggi, per fortuna, usiamo la forchetta.","en":"Today, luckily, we use a fork."}]},{"type":"useful","id":"u-forchetta","lead":{"it":"Al ristorante non c'è la forchetta? Niente mani: chiedila!","en":"No fork on your table at the restaurant? No hands: ask for one!"},"it":"Posso avere una forchetta, per favore?","en":"Could I have a fork, please?","when":"At a restaurant or a bar. Swap the last word: «un po' di pane», «un bicchiere d'acqua», «il sale»."},{"type":"fox","line":{"expression":"wink","text":"Table tip: Italians roll spaghetti on the fork. Cutting them with a knife? Please don't!"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le forme",
     "title":"Perché così tante forme?",
     "titleEn":"Why so many shapes?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Oggi in Italia ci sono più di 350 tipi di pasta.","en":"Today in Italy there are more than 350 kinds of pasta."},{"id":"c2","it":"Spesso ogni forma ha un nome divertente.","en":"Often every shape has a funny name."}]},{"type":"imagerow","imageIds":["orecchiette","fusilli"]},{"type":"p","sentences":[{"id":"c3","it":"Le orecchiette, per esempio, sono «piccole orecchie».","en":"Orecchiette, for example, are «little ears»."},{"id":"c4","it":"Le farfalle sembrano farfalle, e le linguine sono «piccole lingue».","en":"Farfalle look like butterflies, and linguine are «little tongues»."}]},{"type":"match","id":"mt-nomi","title":{"it":"i nomi","en":"the names"},"prompt":"Ogni forma nasconde una parola di tutti i giorni. Abbina la pasta alla parola.","en":"Every shape hides an everyday word. Match the pasta to the word.","pairs":[{"a":"orecchiette","b":"l'orecchio","bEn":"the ear"},{"a":"linguine","b":"la lingua","bEn":"the tongue"},{"a":"farfalle","b":"la farfalla","bEn":"the butterfly"},{"a":"penne","b":"la penna","bEn":"the pen"}],"done":{"it":"Bravo! E i paccheri? Il nome vuol dire «schiaffi»!","en":"Well done! And paccheri? The name means «slaps»!","sourceId":"scmp-names"}},{"type":"image","imageId":"paccheri","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c5","it":"Ma le forme non sono solo belle: servono anche al sugo.","en":"But the shapes aren't just pretty: they're also there for the sauce."},{"id":"c6","it":"La pasta corta va bene con i sughi {più densi}, come il ragù.","en":"Short pasta goes well with thicker sauces, like ragù."},{"id":"c7","it":"La pasta lunga va bene con i sughi {più leggeri}, come olio e pomodoro.","en":"Long pasta goes well with lighter sauces, like oil and tomato."},{"id":"c8","it":"La pasta piccola, invece, è perfetta nel brodo.","en":"Small pasta, on the other hand, is perfect in broth."}]},{"type":"match","id":"mt-sughi","title":{"it":"che sugo?","en":"which sauce?"},"prompt":"Sei lo chef. Che cosa metti con questa pasta?","en":"You're the chef. What do you put with this pasta?","pairs":[{"a":"gli spaghetti","b":"olio, aglio e pomodoro","bEn":"oil, garlic and tomato"},{"a":"i rigatoni","b":"il ragù","bEn":"meat sauce"},{"a":"la pastina","b":"il brodo","bEn":"broth"}],"done":{"it":"Perfetto: un sugo leggero per la pasta lunga, un sugo denso per la pasta corta, il brodo per la pasta piccola.","en":"Perfect: a light sauce for long pasta, a thick sauce for short pasta, broth for small pasta.","sourceId":"thelocal-350"}},{"type":"useful","id":"u-consiglia","lead":{"it":"Troppe forme sul menù? Chiedi al cameriere.","en":"Too many shapes on the menu? Ask the waiter."},"it":"Che cosa mi consiglia?","en":"What do you recommend?","when":"At a restaurant, when you can't choose."},{"type":"p","sentences":[{"id":"c9","it":"I paccheri sono {grandissimi}, le stelline sono {piccolissime}.","en":"Paccheri are huge, stelline are tiny."},{"id":"c10","it":"Allora, chi ha inventato la pasta? Nessuno da solo: tante persone, in tanti posti.","en":"So, who invented pasta? No one alone: many people, in many places."}]},{"type":"fox","line":{"expression":"pleased","text":"Spot «grandissimi» and «piccolissime»? -issimo means «very»: you met it in the Grammar Spotlight."}},{"type":"useful","id":"u-buonissimo","lead":{"it":"E quando arriva il piatto…","en":"And when the dish arrives…"},"it":"È buonissimo!","en":"It's delicious!","when":"To compliment the cook: at a restaurant, or at a friend's house.","note":"For a feminine word, like la pasta or la pizza: «È buonissima!»"},{"type":"exercise","ex":{"id":"p-recall-piatto","kind":"vocab","mode":"recall","en":"the dish, the plate","answer":"il piatto","alt":["piatto","un piatto"],"tags":["vocab:piatto"],"hint":"La pasta è uno dei ___ più famosi del mondo. It starts with p.","explain":"«Il piatto» is both the plate and the dish you cook: un piatto di spaghetti."}}]
    }
   ],
   "annotations":{
    "conoscono":{
     "lemma":"conoscere",
     "en":"know",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«tutti conoscono» = everyone knows (tutti takes a plural verb)"
    },
    "pasta":{
     "lemma":"pasta",
     "en":"pasta",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la pasta»: always feminine and singular"
    },
    "famosi":{
     "lemma":"famoso",
     "en":"famous",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i piatti più famosi» = the most famous dishes"
    },
    "inventata":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«l'ha inventata» = invented it: it agrees with «l'» (la pasta)"
    },
    "polo":{
     "lemma":"Polo",
     "en":"Polo",
     "pos":"proper noun",
     "role":"Marco Polo, the Venetian merchant and traveller"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"«dalla Cina» = from China"
    },
    "mercante":{
     "lemma":"mercante",
     "en":"merchant",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"someone who buys and sells goods"
    },
    "lunghissimo":{
     "lemma":"lungo",
     "en":"very long",
     "pos":"adjective",
     "infl":"masculine singular, superlative",
     "role":"lungo → lunghissimo: -issimo = very"
    },
    "asia":{
     "lemma":"Asia",
     "en":"Asia",
     "pos":"proper noun",
     "infl":"feminine"
    },
    "nata":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è nata» = it was born: nascere takes essere"
    },
    "rivista":{
     "lemma":"rivista",
     "en":"magazine",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "americana":{
     "lemma":"americano",
     "en":"American",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "antica":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«più antica di» = older than"
    },
    "italiana":{
     "lemma":"italiano",
     "en":"Italian",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "genova":{
     "lemma":"Genova",
     "en":"Genoa",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"a port city in the north-west of Italy"
    },
    "soldato":{
     "lemma":"soldato",
     "en":"soldier",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cesto":{
     "lemma":"cesto",
     "en":"basket",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "maccheroni":{
     "lemma":"maccherone",
     "en":"macaroni",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"in old texts, a general word for pasta"
    },
    "ciotola":{
     "lemma":"ciotola",
     "en":"bowl",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "noodles":{
     "lemma":"noodles",
     "en":"noodles",
     "pos":"noun",
     "infl":"plural, an English word",
     "role":"Italians use the English word for Asian noodles"
    },
    "inventore":{
     "lemma":"inventore",
     "en":"inventor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "napoletani":{
     "lemma":"napoletano",
     "en":"people of Naples",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mangiafoglia":{
     "lemma":"mangiafoglia",
     "en":"leaf-eaters",
     "pos":"noun",
     "infl":"nickname",
     "role":"mangia (eats) + foglia (leaf)"
    },
    "foglie":{
     "lemma":"foglia",
     "en":"leaves",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "verdura":{
     "lemma":"verdura",
     "en":"vegetables",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"used in the singular for vegetables in general"
    },
    "seicento":{
     "lemma":"Seicento",
     "en":"the 1600s",
     "pos":"noun",
     "infl":"masculine",
     "role":"il Seicento = the 17th century"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "torchio":{
     "lemma":"torchio",
     "en":"press",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a machine that pushes the dough through holes"
    },
    "facile":{
     "lemma":"facile",
     "en":"easy",
     "pos":"adjective",
     "infl":"singular",
     "role":"«più facile» = easier"
    },
    "veloce":{
     "lemma":"veloce",
     "en":"fast",
     "pos":"adjective",
     "infl":"singular",
     "role":"«più veloce» = faster"
    },
    "secca":{
     "lemma":"secco",
     "en":"dried, dry",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la pasta secca» = dried pasta"
    },
    "pratica":{
     "lemma":"pratico",
     "en":"practical",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«più pratica di» = more practical than"
    },
    "conservarla":{
     "lemma":"conservare",
     "en":"keep it",
     "pos":"verb",
     "infl":"infinitive + la",
     "role":"conservare + la (it = la pasta)"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot of, much",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«per tanto tempo» = for a long time"
    },
    "mangiamaccheroni":{
     "lemma":"mangiamaccheroni",
     "en":"macaroni-eaters",
     "pos":"noun",
     "infl":"nickname",
     "role":"mangia (eats) + maccheroni"
    },
    "ferdinando":{
     "lemma":"Ferdinando",
     "en":"Ferdinand",
     "pos":"proper noun",
     "role":"Ferdinando IV, king of Naples"
    },
    "iv":{
     "lemma":"IV",
     "en":"the Fourth",
     "pos":"numeral",
     "infl":"Roman numeral",
     "role":"say it «quarto»"
    },
    "usiamo":{
     "lemma":"usare",
     "en":"we use",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "forchetta":{
     "lemma":"forchetta",
     "en":"fork",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"il coltello = knife, il cucchiaio = spoon"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forme":{
     "lemma":"forma",
     "en":"shapes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "divertente":{
     "lemma":"divertente",
     "en":"funny, fun",
     "pos":"adjective",
     "infl":"singular"
    },
    "orecchiette":{
     "lemma":"orecchietta",
     "en":"orecchiette («little ears»)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"orecchia/orecchio (ear) + -etta (small)"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"little, small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "orecchie":{
     "lemma":"orecchia",
     "en":"ears",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"the singular is usually «l'orecchio»"
    },
    "farfalle":{
     "lemma":"farfalla",
     "en":"butterflies; farfalle pasta",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "linguine":{
     "lemma":"linguina",
     "en":"linguine («little tongues»)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"lingua (tongue) + -ina (small)"
    },
    "servono":{
     "lemma":"servire",
     "en":"they are useful, they serve",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«servono a…» = they are there for…"
    },
    "sugo":{
     "lemma":"sugo",
     "en":"sauce",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"the sauce you put on pasta"
    },
    "sughi":{
     "lemma":"sugo",
     "en":"sauces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "corta":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "densi":{
     "lemma":"denso",
     "en":"thick",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«più densi» = thicker"
    },
    "ragù":{
     "lemma":"ragù",
     "en":"ragù, meat sauce",
     "pos":"noun",
     "infl":"masculine",
     "role":"a slow-cooked meat sauce"
    },
    "leggeri":{
     "lemma":"leggero",
     "en":"light",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«più leggeri» = lighter"
    },
    "olio":{
     "lemma":"olio",
     "en":"oil",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«l'olio d'oliva» = olive oil"
    },
    "pomodoro":{
     "lemma":"pomodoro",
     "en":"tomato",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "perfetta":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "brodo":{
     "lemma":"brodo",
     "en":"broth",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«la pasta in brodo» = pasta in broth, a soup"
    },
    "paccheri":{
     "lemma":"pacchero",
     "en":"paccheri, big pasta tubes",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"from a Neapolitan word for a slap"
    },
    "grandissimi":{
     "lemma":"grande",
     "en":"huge, very big",
     "pos":"adjective",
     "infl":"masculine plural, superlative",
     "role":"grande → grandissimo: -issimo = very"
    },
    "stelline":{
     "lemma":"stellina",
     "en":"little stars (tiny pasta)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"stella (star) + -ina (small)"
    },
    "piccolissime":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"feminine plural, superlative",
     "role":"piccolo → piccolissimo"
    },
    "inventato":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«chi ha inventato?» = who invented?"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«tanti posti» = many places"
    }
   },
   "phrases":[
    {
     "it":"uno dei piatti più famosi",
     "en":"one of the most famous dishes"
    },
    {
     "it":"dalla cina",
     "en":"from China"
    },
    {
     "it":"un viaggio lunghissimo",
     "en":"a very long journey"
    },
    {
     "it":"in realtà",
     "en":"in reality, actually"
    },
    {
     "it":"prima del suo ritorno",
     "en":"before his return"
    },
    {
     "it":"un cesto di",
     "en":"a basket of"
    },
    {
     "it":"una ciotola di",
     "en":"a bowl of"
    },
    {
     "it":"un solo inventore",
     "en":"just one inventor"
    },
    {
     "it":"vuol dire",
     "en":"it means"
    },
    {
     "it":"cioè",
     "en":"that is"
    },
    {
     "it":"più facile",
     "en":"easier"
    },
    {
     "it":"più veloce",
     "en":"faster"
    },
    {
     "it":"per tanto tempo",
     "en":"for a long time"
    },
    {
     "it":"per strada",
     "en":"in the street"
    },
    {
     "it":"con le mani",
     "en":"with your hands"
    },
    {
     "it":"con le dita",
     "en":"with your fingers"
    },
    {
     "it":"per fortuna",
     "en":"luckily"
    },
    {
     "it":"per esempio",
     "en":"for example"
    },
    {
     "it":"va bene con",
     "en":"goes well with"
    },
    {
     "it":"olio e pomodoro",
     "en":"oil and tomato"
    },
    {
     "it":"nel brodo",
     "en":"in broth"
    },
    {
     "it":"nessuno da solo",
     "en":"no one alone"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Comparativi e superlativi: più lunghi, buonissimo",
    "titleEn":"Comparatives and superlatives: longer, delicious",
    "slides":[
     {"tab":"Più … di","title":"Comparing two things","sub":"Il comparativo: più (more) or meno (less) + adjective, then di before the second thing.","formula":[{"it":"più","label":"more"},{"it":"lunghi","label":"adjective","accent":true},{"it":"delle penne","label":"di + the thing you compare"}],"formulaEn":"longer than penne","examples":[{"it":"Gli spaghetti sono {più lunghi} delle penne.","en":"Spaghetti are longer than penne.","note":"più … di"},{"it":"La pasta italiana è {più antica} di Marco Polo.","en":"Italian pasta is older than Marco Polo.","note":"di + a name"},{"it":"Il pane è {meno caro} della pizza.","en":"Bread is cheaper (less expensive) than pizza.","note":"meno … di"}],"fox":"Di joins the article: di + il = del, di + la = della, di + le = delle. «Più veloce delle mani»."},
     {"tab":"Il più … e -issimo","title":"The most … of all, and very: -issimo","sub":"Il superlativo: the article + più + adjective («of» or «in» is di). Or drop the last vowel and add -issimo, which agrees like any adjective.","columns":[{"head":"il più …","rows":[{"it":"il piatto {più famoso}"},{"it":"il sugo {più leggero}"}]},{"head":"la più …","rows":[{"it":"la pasta {più lunga}"},{"it":"la forma {più strana}"}]},{"head":"-issimo","accent":true,"rows":[{"it":"buon{issimo}"},{"it":"lungh{issima}"}]}],"examples":[{"it":"La pasta è uno dei piatti {più famosi} del mondo.","en":"Pasta is one of the most famous dishes in the world."},{"it":"È {buonissimo}!","en":"It's delicious!","note":"buono → buonissimo"}],"fox":"Lungo → lunghissimo, ricco → ricchissimo: add an h to keep the hard sound."}
    ],
    "more":["Before a verb or a number, use «più … che» or «più di»: «Mangiare è più bello che cucinare», «più di 350 tipi».","«Più buono» is fine in speech; you'll also hear «migliore» (better) and «il migliore» (the best).","To say «as … as», use «come» or «quanto»: «Le penne sono buone come i rigatoni».","Molto + adjective means the same as -issimo: molto buono = buonissimo."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g05","title":"Pasta corta, sughi densi: gli aggettivi","titleEn":"Short pasta, thick sauces: adjectives","slides":[{"tab":"Le forme","title":"Adjectives agree with the noun","sub":"Aggettivi: they usually come after the noun and change like it. -o adjectives have four forms, -e adjectives two.","columns":[{"head":"corto","rows":[{"it":"il formato cort{o}"},{"it":"la pasta cort{a}"},{"it":"i formati cort{i}"},{"it":"le paste cort{e}"}]},{"head":"veloce","rows":[{"it":"il torchio veloc{e}"},{"it":"la macchina veloc{e}"},{"it":"i torchi veloc{i}"},{"it":"le macchine veloc{i}"}]}]},{"tab":"Nella storia","examples":[{"it":"La pasta {corta} va bene con i sughi {densi}.","en":"Short pasta goes well with thick sauces."},{"it":"La pasta {secca} è più pratica della pasta {fresca}.","en":"Dried pasta is more practical than fresh pasta."},{"it":"Spesso ogni forma ha un nome {divertente}.","en":"Each shape often has a funny name."}],"fox":"A few common adjectives go before the noun: una bella giornata, un buon caffè, un grande piatto."}],"more":["Fresco → freschi, fresca → fresche; lungo → lunghi: add an h to keep the hard sound.","A mixed group takes the masculine: la pasta e il sugo sono buoni."]},
     "exercises":[{"id":"pk5-densi","kind":"vocab","mode":"gap","sentence":"La pasta corta va bene con i sughi ___ (denso).","en":"Short pasta goes well with thick sauces.","answer":"densi","tags":["grammar:g05"],"hint":"Sughi: masculine plural.","explain":"Densi."},{"id":"pk5-fresca","kind":"vocab","mode":"gap","sentence":"La pasta ___ (fresco) non dura molto.","en":"Fresh pasta doesn't last long.","answer":"fresca","tags":["grammar:g05"],"hint":"Pasta: feminine singular.","explain":"Fresca."},{"id":"pk5-lunga","kind":"build","en":"Long pasta goes well with light sauces.","tiles":["La","pasta","lunga","va","bene","con","i","sughi","leggeri"],"extra":["lungo","leggere"],"tags":["grammar:g05"],"hint":"Pasta is feminine, sughi masculine plural.","explain":"La pasta lunga, i sughi leggeri."},{"id":"pk5-piccole","kind":"vocab","mode":"gap","sentence":"Le orecchiette sono «___ orecchie». (piccolo)","en":"Orecchiette are «little ears».","answer":"piccole","tags":["grammar:g05"],"hint":"Orecchie: feminine plural.","explain":"Piccole orecchie."}]
    },
    {
     "grammar":{"stepId":"g43","title":"Chi l'ha inventata? Domande e negazione","titleEn":"Who invented it? Questions and negation","slides":[{"tab":"Le domande","title":"Question words","sub":"Domande: chi (who), che cosa (what), dove (where), quando (when), come (how), perché (why), quanto (how much).","examples":[{"it":"Ma {chi} l'ha inventata?","en":"But who invented it?"},{"it":"{Che cosa} vuol dire «mangiafoglia»?","en":"What does «mangiafoglia» mean?"},{"it":"{Quanto} costa un piatto di spaghetti?","en":"How much is a plate of spaghetti?","note":"at the restaurant"}],"fox":"A yes/no question is just a statement with a rising voice: «La pasta è buona?»"},{"tab":"Non","title":"Non goes before the verb","sub":"La negazione: put non right before the verb. Non… mai = never, non… niente = nothing.","examples":[{"it":"La pasta {non} ha un solo inventore.","en":"Pasta doesn't have just one inventor."},{"it":"Le forme {non} sono solo belle.","en":"The shapes aren't just pretty."},{"it":"{Non} mangio {mai} la pasta con le mani.","en":"I never eat pasta with my hands."}]}],"more":["Perché means both why and because: «Perché? Perché è buona!»","Before è, dove and come shorten: dov'è, com'è."]},
     "exercises":[{"id":"pk43-chi","kind":"vocab","mode":"gap","sentence":"___ ha inventato la pasta? Nessuno da solo.","en":"Who invented pasta? Nobody on their own.","answer":"Chi","tags":["grammar:g43"],"hint":"Who?","explain":"Chi = who."},{"id":"pk43-non","kind":"build","en":"Pasta doesn't have just one inventor.","tiles":["La","pasta","non","ha","un","solo","inventore"],"extra":["no"],"tags":["grammar:g43"],"hint":"Non goes right before the verb.","explain":"Non ha."},{"id":"pk43-dove","kind":"vocab","mode":"gap","sentence":"___ hanno trovato i noodles più antichi? In Cina.","en":"Where did they find the oldest noodles? In China.","answer":"Dove","tags":["grammar:g43"],"hint":"The answer is a place.","explain":"Dove = where."},{"id":"pk43-mai","kind":"sounds","a":"Non mangio mai la pasta con le mani.","b":"Mangio non mai la pasta con le mani.","correct":0,"en":"I never eat pasta with my hands.","tags":["grammar:g43"],"hint":"Where does non go?","why":"Non comes before the verb, mai after it.","explain":"Non… mai."}]
    },
    {
     "grammar":{"stepId":"g10","title":"Va bene, vuol dire: verbi irregolari","titleEn":"It goes well, it means: irregular verbs","slides":[{"tab":"Le forme","title":"Four verbs you use every day","sub":"Verbi irregolari nel presente: andare, fare, volere and dire don't follow the pattern.","columns":[{"head":"andare","accent":true,"rows":[{"left":"io","it":"{vado}"},{"left":"tu","it":"{vai}"},{"left":"lui/lei","it":"{va}"},{"left":"noi","it":"{andiamo}"},{"left":"voi","it":"{andate}"},{"left":"loro","it":"{vanno}"}]},{"head":"fare","accent":true,"rows":[{"left":"io","it":"{faccio}"},{"left":"tu","it":"{fai}"},{"left":"lui/lei","it":"{fa}"},{"left":"noi","it":"{facciamo}"},{"left":"voi","it":"{fate}"},{"left":"loro","it":"{fanno}"}]},{"head":"volere","accent":true,"rows":[{"left":"io","it":"{voglio}"},{"left":"tu","it":"{vuoi}"},{"left":"lui/lei","it":"{vuole}"},{"left":"noi","it":"{vogliamo}"},{"left":"voi","it":"{volete}"},{"left":"loro","it":"{vogliono}"}]}]},{"tab":"Nella storia","examples":[{"it":"La pasta corta {va} bene con il ragù.","en":"Short pasta goes well with ragù.","note":"andare bene = to suit"},{"it":"«Mangiafoglia» {vuol dire} persone che mangiano foglie.","en":"«Mangiafoglia» means people who eat leaves.","note":"voler dire = to mean"},{"it":"{Faccio} la pasta in casa la domenica.","en":"I make pasta at home on Sundays."}],"fox":"At a restaurant, «Vorrei…» (I'd like) is more polite than «Voglio…»."}],"more":["Dire: dico, dici, dice, diciamo, dite, dicono.","Vuol dire is the short form of vuole dire."]},
     "exercises":[{"id":"pk10-va","kind":"vocab","mode":"gap","sentence":"La pasta lunga ___ (andare) bene con olio e pomodoro.","en":"Long pasta goes well with oil and tomato.","answer":"va","tags":["grammar:g10"],"hint":"Andare, lei.","explain":"Va."},{"id":"pk10-faccio","kind":"vocab","mode":"gap","sentence":"Io ___ (fare) la pasta in casa.","en":"I make pasta at home.","answer":"faccio","tags":["grammar:g10"],"hint":"Fare, io.","explain":"Faccio."},{"id":"pk10-vuol","kind":"build","en":"What does «orecchiette» mean?","tiles":["Che","cosa","vuol","dire","«orecchiette»?"],"extra":["vogliono"],"tags":["grammar:g10"],"hint":"Voler dire = to mean.","explain":"Che cosa vuol dire?"},{"id":"pk10-vanno","kind":"vocab","mode":"gap","sentence":"I napoletani ___ (andare) in pizzeria il sabato.","en":"Neapolitans go to the pizzeria on Saturdays.","answer":"vanno","tags":["grammar:g10"],"hint":"Andare, loro.","explain":"Vanno."}]
    },
    {
     "grammar":{"stepId":"g08","title":"Ci sono più di 350 tipi: c'è e ci sono","titleEn":"There are over 350 kinds: there is, there are","slides":[{"tab":"Le forme","title":"C'è + one thing, ci sono + many","sub":"C'è e ci sono: say what exists or what you find somewhere.","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"more than one","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Oggi in Italia {ci sono} più di 350 tipi di pasta.","en":"Today in Italy there are more than 350 kinds of pasta."},{"it":"Nel brodo {c'è} la pasta piccola.","en":"In the broth there's small pasta."}]},{"tab":"Al ristorante","examples":[{"it":"{C'è} un tavolo per due?","en":"Is there a table for two?"},{"it":"Che sughi {ci sono} oggi?","en":"What sauces are there today?"},{"it":"Mi dispiace, non {c'è} più il ragù.","en":"Sorry, there's no ragù left."}],"fox":"«C'è» also means someone's in: «C'è Marco?» Is Marco there?"}],"more":["In the past: c'era, c'erano.","Ecco (here is) points at something: ecco il menù."]},
     "exercises":[{"id":"pk8-tipi","kind":"vocab","mode":"gap","sentence":"In Italia ___ più di 350 tipi di pasta.","en":"In Italy there are more than 350 kinds of pasta.","answer":"ci sono","tags":["grammar:g08"],"hint":"350 kinds: plural.","explain":"Ci sono."},{"id":"pk8-tavolo","kind":"build","en":"Is there a table for two?","tiles":["C'è","un","tavolo","per","due?"],"extra":["Ci sono"],"tags":["grammar:g08"],"hint":"One table.","explain":"C'è un tavolo?"},{"id":"pk8-ragu","kind":"vocab","mode":"gap","sentence":"Mi dispiace, non ___ più il ragù.","en":"Sorry, there's no ragù left.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One sauce.","explain":"Non c'è."},{"id":"pk8-sughi","kind":"sounds","a":"Che sughi ci sono oggi?","b":"Che sughi c'è oggi?","correct":0,"en":"What sauces are there today?","tags":["grammar:g08"],"hint":"Sughi: one or many?","why":"Sughi is plural: ci sono.","explain":"Ci sono."}]
    }
   ],
   "practice1":[
    {
     "id":"p-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    },
    {
     "id":"p-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine, dalla più antica alla più recente.",
     "en":"Put the story in order, from the oldest to the most recent.",
     "items":["Al-Idrisi ha visto fare la pasta in Sicilia.","A Genova un soldato aveva un cesto di maccheroni.","Marco Polo è tornato dal suo viaggio in Asia.","A Napoli è arrivato il torchio."],
     "tags":["story:part1","story:part2"],
     "hint":"Marco Polo came back in 1295. Al-Idrisi was about a hundred years before the soldier; the press came in the 1600s.",
     "explain":"Al-Idrisi in Sicily, then the soldier in Genoa, then Marco Polo's return in 1295, then the press in the 1600s."
    },
    {
     "id":"p-build-lunghi",
     "kind":"build",
     "en":"Bread is less expensive than pizza.",
     "tiles":["Il","pane","è","meno","caro","della","pizza"],
     "extra":["che","di"],
     "tags":["grammar:g19"],
     "hint":"Meno + adjective, then di + the article (la) before the second thing.",
     "explain":"«Meno caro della pizza»: di + la = della."
    },
    {
     "id":"p-shapes",
     "kind":"vocab",
     "mode":"images",
     "prompt":"Che pasta è? Abbina ogni disegno alla parola giusta.",
     "pairs":[{"it":"gli spaghetti","imageId":"shape-spaghetti"},{"it":"le penne","imageId":"shape-penne"},{"it":"le farfalle","imageId":"shape-farfalle"},{"it":"i fusilli","imageId":"shape-fusilli"},{"it":"le conchiglie","imageId":"shape-conchiglie"},{"it":"le orecchiette","imageId":"shape-orecchiette"}],
     "tags":["vocab:spaghetti","vocab:penne","vocab:farfalle","vocab:fusilli","vocab:conchiglie","vocab:orecchiette"],
     "hint":"Think of the everyday words inside the names: farfalla (butterfly), penna (pen), orecchio (ear), conchiglia (shell).",
     "explain":"Farfalle look like butterflies, penne like old pen nibs, orecchiette like little ears, conchiglie like shells; fusilli are spirals and spaghetti long strings."
    },
    {
     "id":"p-form-buonissima",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mmm, questa pizza è ___! (very good, one word)",
     "en":"Mmm, this pizza is delicious!",
     "answer":"buonissima",
     "tags":["grammar:g19","vocab:buono"],
     "hint":"buono → buon- + -issimo, and «la pizza» is feminine.",
     "explain":"Buono → buonissimo, and for la pizza: buonissima."
    },
    {
     "id":"p-sounds-delle",
     "kind":"sounds",
     "a":"Gli spaghetti sono più lunghi che le penne.",
     "b":"Gli spaghetti sono più lunghi delle penne.",
     "correct":1,
     "en":"Spaghetti are longer than penne.",
     "tags":["grammar:g19"],
     "hint":"Comparing two things (nouns): which little word comes before the second one?",
     "why":"Comparing two nouns, Italian uses di: di + le penne = delle penne.",
     "explain":"Più … di: delle penne."
    },
    {
     "id":"p-conto",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Alla fine della cena: «Il ___, per favore.»",
     "en":"At the end of dinner: «The bill, please.»",
     "answer":"conto",
     "alt":["il conto"],
     "tags":["vocab:conto","phrase:restaurant"],
     "hint":"What do you ask the waiter for before you pay? It starts with c.",
     "explain":"«Il conto, per favore»: the bill, please. Pagare = to pay."
    }
   ],
   "practice2":[
    {
     "id":"p-listen-pratica",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b5",
     "gapped":"La pasta secca è ___ della pasta fresca: puoi conservarla per tanto tempo.",
     "answer":"più pratica",
     "tags":["grammar:g19","story:part2"],
     "hint":"Two words: more + practical, feminine.",
     "explain":"«Più pratica»: la pasta secca is easy to keep for a long time."
    },
    {
     "id":"p-pane",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Posso avere un po' di ___, per favore?",
     "en":"Could I have some bread, please?",
     "answer":"pane",
     "alt":["il pane"],
     "tags":["vocab:pane","phrase:restaurant"],
     "hint":"It's on every Italian table, often in a little basket. It starts with p.",
     "explain":"«Un po' di pane»: some bread. The same frame works for anything: un po' di acqua, un po' di sale."
    },
    {
     "id":"p-sounds-pasta",
     "kind":"sounds",
     "a":"Il pasta è buonissimo.",
     "b":"La pasta è buonissima.",
     "correct":1,
     "en":"The pasta is delicious.",
     "tags":["grammar:g19","vocab:pasta"],
     "hint":"Is «pasta» masculine or feminine?",
     "why":"«Pasta» is feminine: la pasta, and the adjective agrees, buonissima.",
     "explain":"La pasta è buonissima."
    },
    {
     "id":"p-acqua",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Vorrei un bicchiere d'___, per favore.",
     "en":"I'd like a glass of water, please.",
     "answer":"acqua",
     "tags":["vocab:acqua","phrase:restaurant"],
     "hint":"Naturale or frizzante? It starts with a.",
     "explain":"«Un bicchiere d'acqua»: a glass of water. Naturale = still, frizzante = sparkling."
    },
    {
     "id":"p-images",
     "kind":"vocab",
     "mode":"images",
     "prompt":"Abbina ogni pasta alla foto giusta.",
     "pairs":[{"it":"le orecchiette","imageId":"orecchiette"},{"it":"i fusilli","imageId":"fusilli"},{"it":"i paccheri","imageId":"paccheri"}],
     "tags":["vocab:orecchiette","vocab:fusilli","vocab:paccheri"],
     "hint":"Orecchiette are «little ears». Fusilli are twisted like a spring. Paccheri are big, wide tubes.",
     "explain":"Le orecchiette: little ears. I fusilli: spirals. I paccheri: big tubes, here stuffed."
    }
   ],
   "makeItYours":{
    "creator":"recipe",
    "prompt":"Qual è il tuo piatto di pasta preferito?",
    "en":"What's your favourite pasta dish?",
    "hints":["Describe your favourite pasta dish: which shape, which sauce, when you eat it and who makes it. Then compare it with something else, using più … di or -issimo, like in the story: «più buona della pizza», «buonissima».","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La pasta","it":"gli spaghetti","en":"spaghetti"},
     {"group":"La pasta","it":"le penne","en":"penne"},
     {"group":"La pasta","it":"le lasagne","en":"lasagne"},
     {"group":"La pasta","it":"i ravioli","en":"ravioli"},
     {"group":"La pasta","it":"le orecchiette","en":"orecchiette"},
     {"group":"Il sugo","it":"il pomodoro","en":"tomato"},
     {"group":"Il sugo","it":"il ragù","en":"meat sauce"},
     {"group":"Il sugo","it":"il pesto","en":"pesto"},
     {"group":"Il sugo","it":"il formaggio","en":"cheese"},
     {"group":"Il sugo","it":"l'olio e l'aglio","en":"oil and garlic"},
     {"group":"Quando","it":"a pranzo","en":"at lunch"},
     {"group":"Quando","it":"a cena","en":"at dinner"},
     {"group":"Quando","it":"la domenica","en":"on Sundays"},
     {"group":"Quando","it":"con la famiglia","en":"with the family"},
     {"group":"Chi cucina","it":"mia madre","en":"my mother"},
     {"group":"Chi cucina","it":"mio padre","en":"my father"},
     {"group":"Chi cucina","it":"mia nonna","en":"my grandmother"},
     {"group":"Chi cucina","it":"io","en":"I"},
     {"group":"Com'è","it":"buonissimo","en":"delicious"},
     {"group":"Com'è","it":"più buono di","en":"better than"},
     {"group":"Com'è","it":"facilissimo","en":"very easy"},
     {"group":"Com'è","it":"caldo","en":"hot"},
     {"group":"Com'è","it":"al dente","en":"al dente, firm to the bite"}
    ],
    "frames":[
     {"it":"Il mio piatto preferito è ___.","en":"My favourite dish is …","options":[["la pasta al pomodoro","la pasta al pesto","le lasagne","la carbonara","la pasta e fagioli"]]},
     {"it":"Lo mangio ___.","en":"I eat it …","options":[["a pranzo","a cena","la domenica","con la famiglia","con gli amici"]]},
     {"it":"Lo cucina ___.","en":"… cooks it.","options":[["mia madre","mio padre","mia nonna","il mio ragazzo","la mia ragazza"]]},
     {"it":"Per me, la pasta corta è ___ della pasta lunga.","en":"For me, short pasta is … than long pasta.","options":[["più buona","meno buona","più facile da mangiare"]]},
     {"it":"Mi piace la pasta ___.","en":"I like my pasta …","options":[["al dente","molto calda","con tanto formaggio","con un po' di sale"]]},
     {"it":"Al ristorante ordino sempre ___.","en":"At the restaurant I always order …","options":[["gli spaghetti","le penne","i ravioli","una pizza"]]},
     {"it":"È ___!","en":"It's …!","options":[["buonissimo","facilissimo","il piatto più buono del mondo"]]},
     {"it":"Con la pasta bevo ___.","en":"With pasta I drink …","options":[["un bicchiere d'acqua","un bicchiere di vino","una birra"]]},
     {"it":"Il piatto più strano che ho mangiato è ___.","en":"The strangest dish I've eaten is …","options":[["la pasta con il pesce","la pizza con l'ananas","il gelato al formaggio"]]}
    ],
    "starter":"Il mio piatto di pasta preferito è…",
    "minWords":20,
    "lessonWords":["pasta","piatto","preferito","spaghetti","penne","sugo","pomodoro","più","buono","buona","buonissimo","buonissima","pranzo","cena","forchetta","formaggio","dente"],
    "example":"Il mio piatto di pasta preferito è la pasta al pomodoro. La cucina mia nonna, la domenica, per tutta la famiglia. Per me è più buona della pizza! Mi piacciono gli spaghetti al dente, con tanto formaggio. Il sugo di mia nonna è semplicissimo: pomodoro, olio e basilico. Ma è buonissimo!",
    "speaking":{
     "prompt":"Racconta a voce: qual è il tuo piatto di pasta preferito?",
     "en":"Say it out loud: what's your favourite pasta dish?"
    },
    "blocks":[
     {"type":"words","id":"pasta-pizza/origini@A2-words"}
    ]
   },
   "funFact":{
    "title":"Basta con la pastasciutta!",
    "titleEn":"Down with pasta!",
    "fact":"Nel 1930 un gruppo di artisti, i futuristi, ha scritto un manifesto contro la pastasciutta. Secondo il poeta Marinetti, la pasta rendeva gli italiani lenti e pesanti. Il sindaco di Napoli ha risposto: «Gli angeli in Paradiso mangiano solo vermicelli al pomodoro!» Marinetti ha detto che allora il Paradiso era molto noioso. Ma la pasta, come sai, ha vinto.",
    "factEn":"In 1930 a group of artists, the Futurists, wrote a manifesto against pasta. According to the poet Marinetti, pasta made Italians slow and heavy. The mayor of Naples replied: «The angels in Paradise eat nothing but vermicelli with tomato sauce!» Marinetti said that proved Paradise must be very boring. But pasta, as you know, won.",
    "imageId":"vongole",
    "sourceIds":["wiki-futurist"],
    "kind":"quote",
    "tags":["food","italy"]
   },
   "atlas":{
    "topic":"Cultura e cucina",
    "place":"Sicilia, Genova, Napoli",
    "era":"XII secolo – oggi"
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
     "id":"marco-polo",
     "src":"images/c1765d44412f.avif",
     "title":"File:Marco Polo Mosaic from Palazzo Tursi.jpg",
     "creator":"Salviati",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Marco_Polo_Mosaic_from_Palazzo_Tursi.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An oval mosaic portrait of Marco Polo: a bearded man in a red cap and a red robe with a fur collar, holding a book and a rolled-up map",
     "caption":"Marco Polo, mosaic.",
     "ratio":0.79609375
    },
    {
     "id":"pasta-factory",
     "src":"images/c473c6dd433e.avif",
     "title":"File:Sommer, Giorgio (1834-1914) - n. 6204 - Napoli - Fabbrica di maccheroni.jpg",
     "creator":"Giorgio Sommer",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sommer,_Giorgio_(1834-1914)_-_n._6204_-_Napoli_-_Fabbrica_di_maccheroni.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old hand-coloured photo of a street in Naples: long curtains of pasta hang to dry on wooden frames in front of a workshop, with workers and passers-by",
     "caption":"Macaroni makers, Naples.",
     "ratio":1.4627766599597585
    },
    {
     "id":"boys-spaghetti",
     "src":"images/35d2587b99c4.avif",
     "title":"File:Napoli - Mangiamaccheroni (Boys eating spaghetti).jpg",
     "creator":"Anonymous",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Napoli_-_Mangiamaccheroni_(Boys_eating_spaghetti).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old hand-coloured postcard: three boys sit on a table and lift long strands of spaghetti with tomato sauce into their mouths with their hands",
     "caption":"«Mangiamaccheroni», 1890s.",
     "ratio":0.6245059288537549
    },
    {
     "id":"pasta-shapes",
     "src":"images/3a26ff78fef7.avif",
     "title":"File:Formati di paste 01.JPG",
     "creator":"Viaggiatore",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Formati_di_paste_01.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Fresh handmade pasta on a wooden board: wide ribbons, round filled ravioli, long coiled strands and small twisted and cupped shapes",
     "caption":"Fresh pasta.",
     "ratio":1.3333333333333333
    },
    {
     "id":"paccheri",
     "src":"images/283e55e5dfe4.avif",
     "title":"File:Paccheri di Gragnano.jpg",
     "creator":"Franz Conde",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Paccheri_di_Gragnano.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"Three big tubes of pasta, stuffed with a filling, on a white plate with an orange sauce and small green leaves",
     "caption":"Paccheri.",
     "ratio":1.617693522906793
    },
    {
     "id":"orecchiette",
     "src":"images/25ef5818d158.avif",
     "title":"File:Orecchiette pugliesi.JPG",
     "creator":"Original uploader was Signorealex at it.wikipedia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Orecchiette_pugliesi.JPG",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Hands cutting small pieces of dough on a wooden table, next to a paper tray covered with rows of fresh orecchiette",
     "caption":"Orecchiette.",
     "ratio":1.336116910229645
    },
    {
     "id":"fusilli",
     "src":"images/78b057793c90.avif",
     "title":"File:Fusilli pasta.jpg",
     "creator":"Luigi Chiesa",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Fusilli_pasta.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"A close-up of a pile of yellow dried fusilli, short twisted spirals",
     "caption":"Fusilli.",
     "ratio":1.4935822637106184
    },
    {
     "id":"spaghetti",
     "src":"images/1be14b3af268.avif",
     "title":"File:Faella Spaghetti.jpg",
     "creator":"Italy's Best Foods : Pasta Faella",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A worker in a white coat at a big green machine in a pasta factory, with hundreds of long yellow spaghetti hanging from it",
     "caption":"Spaghetti drying, Gragnano.",
     "ratio":1.332436069986541
    },
    {
     "id":"vongole",
     "src":"images/9690873a7fc9.avif",
     "title":"File:Spaghetti alle vongole.jpg",
     "creator":"Flickr user: [2], retouched by AM",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Spaghetti_alle_vongole.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A plate of spaghetti with clams in their shells",
     "caption":"Spaghetti alle vongole.",
     "ratio":1.4128035320088301
    },
    {
     "id":"shape-spaghetti",
     "src":"images/220667a266ac.svg",
     "title":"spaghetti (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of long thin strands of spaghetti in a bundle, tied with a red band",
     "caption":"Illustration: spaghetti.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-penne",
     "src":"images/da20736d6c57.svg",
     "title":"penne (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two short tubes cut at an angle, with ridges",
     "caption":"Illustration: penne.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-farfalle",
     "src":"images/02b177fb2acb.svg",
     "title":"farfalle (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two bow-tie shapes with zigzag edges, pinched in the middle",
     "caption":"Illustration: farfalle.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-fusilli",
     "src":"images/039b1890cd0f.svg",
     "title":"fusilli (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two short pasta spirals",
     "caption":"Illustration: fusilli.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-conchiglie",
     "src":"images/289d2f8a8dcb.svg",
     "title":"conchiglie (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two little shells with ridges",
     "caption":"Illustration: conchiglie.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-orecchiette",
     "src":"images/494b7eeab5bc.svg",
     "title":"orecchiette (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of five small round cupped discs",
     "caption":"Illustration: orecchiette.",
     "ratio":1.3333333333333333
    }
   ],
   "sources":[
    {
     "id":"natgeo-pasta",
     "label":"National Geographic History, «How pasta became the food of Naples»",
     "url":"https://www.nationalgeographic.com/history/history-magazine/article/daily-life-pasta-italy-neapolitan-diet",
     "note":"The Marco Polo story is a long-held belief based on a misreading of his Travels (his «pasta tree» was probably the sago palm); in the 1270s a soldier in Genoa owned a basket of «macaronis»; a century earlier al-Idrisi wrote of pasta being made in Sicily; Neapolitans were «mangiafoglia» in the 1500s and «mangiamaccheroni» from the 1700s; the torchio press from the 1600s; pasta eaten by hand in the street, King Ferdinand IV with his fingers; pasta secca is dried to be stored."
    },
    {
     "id":"ckbk-polo",
     "label":"The Oxford Companion to Food (on ckbk), «Marco Polo's supposed introduction of pasta from China»",
     "url":"https://app.ckbk.com/reference/food77337c03s001e523e002/marco-polos-supposed-introduction-of-pasta-from-china-to-the-western-world",
     "note":"The legend goes back to a piece in the American Macaroni Journal in 1929, an advertisement-style tale; there are references to pasta in Italy from before Polo's return in 1295."
    },
    {
     "id":"nature-lajia",
     "label":"H. Lu et al., «Millet noodles in Late Neolithic China», Nature 437 (2005)",
     "url":"https://www.nature.com/articles/437967a",
     "note":"A bowl of noodles about 4,000 years old, made from millet, found at the Lajia site in north-west China."
    },
    {
     "id":"thelocal-350",
     "label":"The Local Italy, «How many different types of pasta are there in Italy?» (2024)",
     "url":"https://www.thelocal.it/20240209/how-many-different-types-of-pasta-are-there-in-italy",
     "note":"It's generally thought there are over 350 types; short shapes suit dense sauces, long shapes lighter sauces, small shapes soups."
    },
    {
     "id":"scmp-names",
     "label":"South China Morning Post, «Little tongues, monk chokers and a slap across the face: pasta's myriad names»",
     "url":"https://amp.scmp.com/lifestyle/food-drink/article/3150534/little-tongues-monk-chokers-and-slap-across-face-pastas-myriad",
     "note":"What the shape names mean: orecchiette «little ears», linguine «little tongues», farfalle «butterflies», penne «pens/quills», paccheri «slaps»."
    },
    {
     "id":"wiki-futurist",
     "label":"Wikipedia, «Futurist cooking»",
     "url":"https://en.wikipedia.org/wiki/Futurist_cooking",
     "note":"The Manifesto of Futurist Cooking by Marinetti and Fillìa appeared in Turin's Gazzetta del Popolo in late December 1930 and called for the abolition of pastasciutta; the mayor of Naples said the angels in Paradise eat only vermicelli al pomodoro, and Marinetti replied that this confirmed Paradise must be monotonous."
    }
   ],
   "next":{
    "href":"/courses/pasta-pizza",
    "label":"Back to the Pasta and Pizza course"
   },
   "patterns":true
  },
  "journeyA1":{
   "id":"pasta-pizza/origini@A1",
   "lessonKey":"pasta-pizza/origini",
   "level":"A1",
   "minutes":15,
   "title":"Chi ha inventato la pasta? E perché tante forme?",
   "titleEn":"Who Invented Pasta, and Why Are There So Many Shapes?",
   "labels":{
    "hook":"In cucina",
    "practice1":"Pasta lunga, sugo leggero: gli aggettivi",
    "practice2":"Ripasso: la pasta e le sue forme"
   },
   "hook":{
    "question":"Quanti tipi di pasta ci sono in Italia?",
    "en":"How many kinds of pasta are there in Italy?",
    "imageId":"pasta-shapes",
    "prediction":{
     "options":[{"it":"Circa 35","en":"About 35"},{"it":"Più di 350","en":"More than 350"},{"it":"Più di 3500","en":"More than 3,500"}],
     "answer":"More than 350, by the usual count, and every region has its own."
    },
    "warmup":[
     {"it":"il piatto","en":"dish, plate"},
     {"it":"la forma","en":"shape"},
     {"it":"il sugo","en":"sauce"},
     {"it":"la forchetta","en":"fork"},
     {"it":"buono","en":"good"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means. Green cards are phrases for a real Italian table."
    },
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Feminine noun, -a adjective; masculine noun, -o adjective. Your misses are saved for later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn in the kitchen! First cook a real carbonara: find the ingredients, then put the steps in order. Then tell me what you like to eat."
    },
    "end":{
     "expression":"wink",
     "text":"In 1930 the Futurists tried to ban pasta in Italy. They lost. Your carbonara is proof."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il mistero",
     "title":"Marco Polo e la pasta",
     "titleEn":"Marco Polo and pasta",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Tutti conoscono la pasta.","en":"Everyone knows pasta."},{"id":"a2","it":"È un piatto {famoso} in tutto il mondo.","en":"It's a famous dish all over the world."},{"id":"a3","it":"Ma chi ha inventato la pasta?","en":"But who invented pasta?"},{"id":"e1","it":"Molte persone raccontano la stessa storia: Marco Polo porta la pasta dalla Cina.","en":"Many people tell the same story: Marco Polo brought pasta back from China."}]},{"type":"image","imageId":"marco-polo","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a4","it":"Marco Polo è un mercante di Venezia.","en":"Marco Polo is a merchant from Venice."},{"id":"e2","it":"Nel 1295 torna in Italia, dopo un viaggio lunghissimo in Asia.","en":"In 1295 he comes home to Italy, after a very long journey in Asia."}]},{"type":"truefalse","id":"tf-polo","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Marco Polo porta la pasta in Italia.","en":"Marco Polo brings pasta to Italy.","answer":false,"why":{"it":"Falso! È una leggenda.","en":"It's a legend: there was already pasta in Italy before he came back."},"sourceId":"natgeo-pasta"},{"it":"In Cina ci sono i noodles da 4000 anni.","en":"There have been noodles in China for 4,000 years.","answer":true,"why":{"it":"Vero!","en":"Archaeologists have found noodles from about 4,000 years ago."},"sourceId":"nature-lajia"},{"it":"La storia di Marco Polo e la pasta è americana.","en":"The story of Marco Polo and pasta is American.","answer":true,"why":{"it":"Vero!","en":"It first appeared in 1929, in an American magazine about pasta."},"sourceId":"ckbk-polo"}]},{"type":"p","sentences":[{"id":"e3","it":"Quindi la storia di Marco Polo è una leggenda, nata nel 1929 in una rivista americana.","en":"So the Marco Polo story is a legend, born in 1929 in an American magazine."},{"id":"a5","it":"La pasta italiana è molto {antica}.","en":"Italian pasta is very old."}]},{"type":"mapquiz","id":"m-idrisi","imageId":"italy-map","prompt":"Un geografo arabo vede la pasta in Italia. Dove? Tocca A, B o C.","en":"About a hundred years before Marco Polo's return, an Arab geographer, al-Idrisi, saw pasta being made in Italy. Where? Tap A, B or C.","spots":[{"id":"venezia","label":"A","x":48,"y":16.3,"it":"a Venezia","en":"in Venice"},{"id":"napoli","label":"B","x":62.9,"y":54.3,"it":"a Napoli","en":"in Naples"},{"id":"sicilia","label":"C","x":56,"y":76.5,"it":"in Sicilia","en":"in Sicily","correct":true}],"reveal":{"it":"Sì, in Sicilia!","en":"Right: in Sicily! Al-Idrisi wrote that they made pasta there, long before Marco Polo.","sourceId":"natgeo-pasta"}},{"type":"p","sentences":[{"id":"e4","it":"E in Cina gli archeologi hanno trovato una ciotola di noodles di circa 4.000 anni fa.","en":"And in China, archaeologists found a bowl of noodles about 4,000 years old."},{"id":"a6","it":"Allora la pasta non ha un solo inventore.","en":"So pasta doesn't have just one inventor."}]},{"type":"useful","id":"u-cose","lead":{"it":"Un cibo nuovo?","en":"A food you don't know?"},"it":"Scusi, che cos'è questo?","en":"Excuse me, what is this?","when":"At a market, a bakery or a restaurant, when you see something you don't know.","note":"«Scusi» is polite, for a stranger. With a friend, say «scusa»."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Napoli",
     "title":"I mangiamaccheroni",
     "titleEn":"The macaroni-eaters",
     "blocks":[{"type":"p","sentences":[{"id":"e5","it":"Andiamo a Napoli. Nel Cinquecento i napoletani hanno un soprannome buffo: «mangiafoglia».","en":"Let's go to Naples. In the 1500s, people from Naples have a funny nickname: «mangiafoglia», the leaf-eaters."},{"id":"b1","it":"Mangiano tanta verdura.","en":"They eat lots of vegetables."}]},{"type":"image","imageId":"pasta-factory"},{"type":"p","sentences":[{"id":"e6","it":"Poi, nel Seicento, arriva una nuova macchina: il torchio.","en":"Then, in the 1600s, a new machine arrives: the press, il torchio."},{"id":"b2","it":"Con il torchio, fare la pasta è {facile} e {veloce}.","en":"With the press, making pasta is easy and fast."},{"id":"b3","it":"La pasta {secca} è {pratica}.","en":"Dry pasta is practical."},{"id":"e7","it":"Puoi conservarla per tanto tempo. Dal Settecento i napoletani hanno un nuovo soprannome.","en":"You can keep it for a long time. From the 1700s, the people of Naples get a new nickname."},{"id":"b3b","it":"Ora sono i «mangiamaccheroni».","en":"Now they are the «macaroni-eaters»."}]},{"type":"image","imageId":"spaghetti","float":"right","size":"small"},{"type":"tiles","id":"t-torchio","en":"Dry pasta is practical.","tiles":["La","pasta","secca","è","pratica"],"extra":["secco"],"note":"«Pasta» is feminine, so the adjectives end in -a: secca, pratica."},{"type":"image","imageId":"boys-spaghetti","float":"right"},{"type":"p","sentences":[{"id":"b4","it":"A Napoli le persone mangiano la pasta per strada, con le mani!","en":"In Naples people eat pasta on the street, with their hands!"},{"id":"b4b","it":"Anche il re mangia la pasta con le dita!","en":"Even the king eats pasta with his fingers!","gap":{"id":"gp-pasta-pizza-origini-A1","answer":"con","options":["con","di","in"]}},{"id":"e8","it":"È il re Ferdinando IV di Napoli.","en":"That's King Ferdinand IV of Naples."},{"id":"b5","it":"Oggi usiamo la forchetta.","en":"Today we use a fork."}]},{"type":"useful","id":"u-forchetta","lead":{"it":"Non c'è la forchetta?","en":"No fork on your table?"},"it":"Posso avere una forchetta, per favore?","en":"Could I have a fork, please?","when":"At a restaurant or a bar. Swap the last word: «un po' di pane», «un bicchiere d'acqua», «il sale»."},{"type":"fox","line":{"expression":"wink","text":"Table tip: Italians roll spaghetti on the fork. Cutting them with a knife? Please don't!"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le forme",
     "title":"Perché così tante forme?",
     "titleEn":"Why so many shapes?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"In Italia ci sono più di 350 tipi di pasta!","en":"In Italy there are more than 350 kinds of pasta!"},{"id":"e9","it":"E molte forme hanno nomi buffi, presi da parole di tutti i giorni.","en":"And many shapes have funny names, taken from everyday words."}]},{"type":"imagerow","imageIds":["orecchiette","fusilli"]},{"type":"p","sentences":[{"id":"c2","it":"Le orecchiette sono «piccole orecchie».","en":"Orecchiette are «little ears»."},{"id":"c3","it":"Le farfalle sono come farfalle.","en":"Farfalle are like butterflies."}]},{"type":"match","id":"mt-nomi","title":{"it":"i nomi","en":"the names"},"prompt":"Abbina la pasta alla parola.","en":"Every shape hides an everyday word. Match the pasta to the word.","pairs":[{"a":"orecchiette","b":"l'orecchio","bEn":"the ear"},{"a":"linguine","b":"la lingua","bEn":"the tongue"},{"a":"farfalle","b":"la farfalla","bEn":"the butterfly"},{"a":"penne","b":"la penna","bEn":"the pen"}],"done":{"it":"Bravo!","en":"Well done! And paccheri? The name means «slaps»!","sourceId":"scmp-names"}},{"type":"image","imageId":"paccheri","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e10","it":"Ma le forme non sono solo belle: tengono anche il sugo.","en":"But the shapes aren't just pretty: they also hold the sauce."},{"id":"c4","it":"La pasta {corta} va con il sugo {denso}.","en":"Short pasta goes with thick sauce."},{"id":"c5","it":"La pasta {lunga} va con il sugo {leggero}.","en":"Long pasta goes with light sauce."}]},{"type":"match","id":"mt-sughi","title":{"it":"che sugo?","en":"which sauce?"},"prompt":"Sei lo chef! Che cosa metti con questa pasta?","en":"You're the chef. What do you put with this pasta?","pairs":[{"a":"gli spaghetti","b":"olio, aglio e pomodoro","bEn":"oil, garlic and tomato"},{"a":"i rigatoni","b":"il ragù","bEn":"meat sauce"},{"a":"la pastina","b":"il brodo","bEn":"broth"}],"done":{"it":"Perfetto!","en":"Perfect: a light sauce for long pasta, a thick sauce for short pasta, broth for small pasta.","sourceId":"thelocal-350"}},{"type":"useful","id":"u-buonissimo","lead":{"it":"E quando arriva il piatto…","en":"And when the dish arrives…"},"it":"È buonissimo!","en":"It's delicious!","when":"To compliment the cook: at a restaurant, or at a friend's house.","note":"For la pasta or la pizza: «È buonissima!»"},{"type":"p","sentences":[{"id":"c5b","it":"Allora, chi ha inventato la pasta?","en":"So, who invented pasta?"},{"id":"e11","it":"Nessuno da solo: tante persone, in tanti posti.","en":"Nobody on their own: many people, in many places."},{"id":"c6","it":"E tu, che pasta preferisci?","en":"And you, which pasta do you prefer?"}]},{"type":"exercise","ex":{"id":"p-recall-piatto","kind":"vocab","mode":"recall","en":"the dish, the plate","answer":"il piatto","alt":["piatto","un piatto"],"tags":["vocab:piatto"],"hint":"La pasta è un ___ famoso. It starts with p.","explain":"«Il piatto» is both the plate and the dish: un piatto di spaghetti."}}]
    }
   ],
   "annotations":{
    "conoscono":{
     "lemma":"conoscere",
     "en":"know",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«tutti conoscono» = everyone knows"
    },
    "piatto":{
     "lemma":"piatto",
     "en":"dish, plate",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "famoso":{
     "lemma":"famoso",
     "en":"famous",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "inventato":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha inventato» = invented"
    },
    "polo":{
     "lemma":"Polo",
     "en":"Polo",
     "pos":"proper noun"
    },
    "mercante":{
     "lemma":"mercante",
     "en":"merchant",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "venezia":{
     "lemma":"Venezia",
     "en":"Venice",
     "pos":"proper noun"
    },
    "italiana":{
     "lemma":"italiano",
     "en":"Italian",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "antica":{
     "lemma":"antico",
     "en":"old, ancient",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "inventore":{
     "lemma":"inventore",
     "en":"inventor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tanta":{
     "lemma":"tanto",
     "en":"a lot of",
     "pos":"determiner",
     "infl":"feminine singular"
    },
    "ora":{
     "lemma":"ora",
     "en":"now",
     "pos":"adverb"
    },
    "mangia":{
     "lemma":"mangiare",
     "en":"eats",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "mangiamaccheroni":{
     "lemma":"mangiamaccheroni",
     "en":"macaroni-eaters",
     "pos":"noun",
     "infl":"nickname",
     "role":"mangia (eats) + maccheroni"
    },
    "re":{
     "lemma":"re",
     "en":"king",
     "pos":"noun",
     "infl":"masculine, does not change"
    },
    "dita":{
     "lemma":"dito",
     "en":"fingers",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: il dito → le dita"
    },
    "verdura":{
     "lemma":"verdura",
     "en":"vegetables",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la verdura» = vegetables (singular in Italian)"
    },
    "torchio":{
     "lemma":"torchio",
     "en":"press",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a machine that pushes dough through holes"
    },
    "facile":{
     "lemma":"facile",
     "en":"easy",
     "pos":"adjective",
     "infl":"singular"
    },
    "veloce":{
     "lemma":"veloce",
     "en":"fast",
     "pos":"adjective",
     "infl":"singular"
    },
    "secca":{
     "lemma":"secco",
     "en":"dry, dried",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "pratica":{
     "lemma":"pratico",
     "en":"practical",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "napoli":{
     "lemma":"Napoli",
     "en":"Naples",
     "pos":"proper noun"
    },
    "mani":{
     "lemma":"mano",
     "en":"hands",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: la mano → le mani"
    },
    "usiamo":{
     "lemma":"usare",
     "en":"use",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "forchetta":{
     "lemma":"forchetta",
     "en":"fork",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "tipi":{
     "lemma":"tipo",
     "en":"kinds, types",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "orecchiette":{
     "lemma":"orecchiette",
     "en":"orecchiette",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«little ears», a pasta shape"
    },
    "orecchie":{
     "lemma":"orecchio",
     "en":"ears",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"irregular: l'orecchio → le orecchie"
    },
    "farfalle":{
     "lemma":"farfalla",
     "en":"butterflies; farfalle pasta",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "corta":{
     "lemma":"corto",
     "en":"short",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "sugo":{
     "lemma":"sugo",
     "en":"sauce",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "denso":{
     "lemma":"denso",
     "en":"thick",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "lunga":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "leggero":{
     "lemma":"leggero",
     "en":"light",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "preferisci":{
     "lemma":"preferire",
     "en":"prefer",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "pasta":{
     "lemma":"pasta",
     "en":"pasta",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la pasta»: always feminine and singular"
    },
    "famosi":{
     "lemma":"famoso",
     "en":"famous",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«i piatti più famosi» = the most famous dishes"
    },
    "inventata":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«l'ha inventata» = invented it: it agrees with «l'» (la pasta)"
    },
    "cina":{
     "lemma":"Cina",
     "en":"China",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"«dalla Cina» = from China"
    },
    "lunghissimo":{
     "lemma":"lungo",
     "en":"very long",
     "pos":"adjective",
     "infl":"masculine singular, superlative",
     "role":"lungo → lunghissimo: -issimo = very"
    },
    "asia":{
     "lemma":"Asia",
     "en":"Asia",
     "pos":"proper noun",
     "infl":"feminine"
    },
    "nata":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle, feminine singular",
     "role":"«è nata» = it was born: nascere takes essere"
    },
    "rivista":{
     "lemma":"rivista",
     "en":"magazine",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "americana":{
     "lemma":"americano",
     "en":"American",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "genova":{
     "lemma":"Genova",
     "en":"Genoa",
     "pos":"proper noun",
     "infl":"feminine",
     "role":"a port city in the north-west of Italy"
    },
    "soldato":{
     "lemma":"soldato",
     "en":"soldier",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cesto":{
     "lemma":"cesto",
     "en":"basket",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "maccheroni":{
     "lemma":"maccherone",
     "en":"macaroni",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"in old texts, a general word for pasta"
    },
    "ciotola":{
     "lemma":"ciotola",
     "en":"bowl",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "noodles":{
     "lemma":"noodles",
     "en":"noodles",
     "pos":"noun",
     "infl":"plural, an English word",
     "role":"Italians use the English word for Asian noodles"
    },
    "napoletani":{
     "lemma":"napoletano",
     "en":"people of Naples",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mangiafoglia":{
     "lemma":"mangiafoglia",
     "en":"leaf-eaters",
     "pos":"noun",
     "infl":"nickname",
     "role":"mangia (eats) + foglia (leaf)"
    },
    "foglie":{
     "lemma":"foglia",
     "en":"leaves",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "seicento":{
     "lemma":"Seicento",
     "en":"the 1600s",
     "pos":"noun",
     "infl":"masculine",
     "role":"il Seicento = the 17th century"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "conservarla":{
     "lemma":"conservare",
     "en":"keep it",
     "pos":"verb",
     "infl":"infinitive + la",
     "role":"conservare + la (it = la pasta)"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"a lot of, much",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«per tanto tempo» = for a long time"
    },
    "ferdinando":{
     "lemma":"Ferdinando",
     "en":"Ferdinand",
     "pos":"proper noun",
     "role":"Ferdinando IV, king of Naples"
    },
    "iv":{
     "lemma":"IV",
     "en":"the Fourth",
     "pos":"numeral",
     "infl":"Roman numeral",
     "role":"say it «quarto»"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forme":{
     "lemma":"forma",
     "en":"shapes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "divertente":{
     "lemma":"divertente",
     "en":"funny, fun",
     "pos":"adjective",
     "infl":"singular"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"little, small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "linguine":{
     "lemma":"linguina",
     "en":"linguine («little tongues»)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"lingua (tongue) + -ina (small)"
    },
    "servono":{
     "lemma":"servire",
     "en":"they are useful, they serve",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«servono a…» = they are there for…"
    },
    "sughi":{
     "lemma":"sugo",
     "en":"sauces",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "densi":{
     "lemma":"denso",
     "en":"thick",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«più densi» = thicker"
    },
    "ragù":{
     "lemma":"ragù",
     "en":"ragù, meat sauce",
     "pos":"noun",
     "infl":"masculine",
     "role":"a slow-cooked meat sauce"
    },
    "leggeri":{
     "lemma":"leggero",
     "en":"light",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«più leggeri» = lighter"
    },
    "olio":{
     "lemma":"olio",
     "en":"oil",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«l'olio d'oliva» = olive oil"
    },
    "pomodoro":{
     "lemma":"pomodoro",
     "en":"tomato",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "perfetta":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "brodo":{
     "lemma":"brodo",
     "en":"broth",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«la pasta in brodo» = pasta in broth, a soup"
    },
    "paccheri":{
     "lemma":"pacchero",
     "en":"paccheri, big pasta tubes",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"from a Neapolitan word for a slap"
    },
    "grandissimi":{
     "lemma":"grande",
     "en":"huge, very big",
     "pos":"adjective",
     "infl":"masculine plural, superlative",
     "role":"grande → grandissimo: -issimo = very"
    },
    "stelline":{
     "lemma":"stellina",
     "en":"little stars (tiny pasta)",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"stella (star) + -ina (small)"
    },
    "piccolissime":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"feminine plural, superlative",
     "role":"piccolo → piccolissimo"
    },
    "tanti":{
     "lemma":"tanto",
     "en":"many",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«tanti posti» = many places"
    }
   },
   "phrases":[
    {
     "it":"in tutto il mondo",
     "en":"all over the world"
    },
    {
     "it":"per strada",
     "en":"on the street"
    },
    {
     "it":"per favore",
     "en":"please"
    },
    {
     "it":"che cos'è",
     "en":"what is it"
    },
    {
     "it":"va con",
     "en":"goes with"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g05",
    "title":"Pasta lunga, sugo leggero: gli aggettivi",
    "titleEn":"Long pasta, light sauce: adjectives",
    "slides":[
     {"tab":"1","title":"Adjectives match the noun","sub":"The adjective usually comes after the noun and takes its ending.","columns":[{"head":"maschile","rows":[{"it":"il sugo dens{o}"},{"it":"il sugo legger{o}"},{"it":"i piatti famos{i}"}]},{"head":"femminile","rows":[{"it":"la pasta cort{a}"},{"it":"la pasta lung{a}"},{"it":"le form{e} stran{e}"}]}]},
     {"tab":"2","title":"In the story","examples":[{"it":"La pasta {corta} va con il sugo {denso}.","en":"Short pasta goes with thick sauce."},{"it":"La pasta {secca} è {pratica}.","en":"Dry pasta is practical."},{"it":"È {buonissimo}!","en":"It's delicious!","note":"a phrase for real life"}],"fox":"Adjectives ending in -e, like veloce or facile, are the same for masculine and feminine."}
    ],
    "more":["Plural: -o → -i, -a → -e: piatti famosi, paste corte.","Buono goes before the noun: un buon piatto, una buona pasta."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g01","title":"Una farfalla, tante farfalle: il plurale","titleEn":"One butterfly, many butterflies: plurals","slides":[{"tab":"1","title":"Nouns change their last letter","sub":"-o → -i, -a → -e, -e → -i.","columns":[{"head":"-o → -i","rows":[{"it":"il piatt{o} → i piatt{i}"},{"it":"il tip{o} → i tip{i}"}]},{"head":"-a → -e","rows":[{"it":"la farfall{a} → le farfall{e}"},{"it":"la penn{a} → le penn{e}"}]},{"head":"-e → -i","rows":[{"it":"il mercant{e} → i mercant{i}"},{"it":"il pesc{e} → i pesc{i}"}]}]},{"tab":"2","title":"In the story","examples":[{"it":"In Italia ci sono 350 {tipi} di pasta.","en":"In Italy there are 350 kinds of pasta."},{"it":"Le {farfalle} sono come {farfalle}.","en":"Farfalle are like butterflies."}],"fox":"Pasta names are already plural: gli spaghetti, le penne, le orecchiette. One spaghetto is very lonely."}],"more":["La mano → le mani is irregular.","L'orecchio → le orecchie changes gender in the plural."]},
     "exercises":[{"id":"pa1-tipo","kind":"vocab","mode":"gap","sentence":"Ci sono 350 ___ di pasta. (tipo)","en":"There are 350 kinds of pasta.","answer":"tipi","tags":["grammar:g01"],"hint":"-o → -i.","explain":"Tipo → tipi."},{"id":"pa1-farfalla","kind":"vocab","mode":"gap","sentence":"Una farfalla, due ___.","en":"One butterfly, two butterflies.","answer":"farfalle","tags":["grammar:g01"],"hint":"-a → -e.","explain":"Farfalla → farfalle."},{"id":"pa1-piatto","kind":"vocab","mode":"gap","sentence":"Un piatto, tre ___.","en":"One plate, three plates.","answer":"piatti","tags":["grammar:g01"],"hint":"-o → -i.","explain":"Piatto → piatti."}]
    },
    {
     "grammar":{"stepId":"g43","title":"Chi? Che cosa? Domande e «non»","titleEn":"Who? What? Questions and «not»","slides":[{"tab":"1","title":"Question words","sub":"chi = who, che cosa = what, dove = where, quanto = how much.","examples":[{"it":"{Chi} ha inventato la pasta?","en":"Who invented pasta?"},{"it":"Scusi, {che cos'è} questo?","en":"Excuse me, what is this?"},{"it":"{Quanto} costa?","en":"How much is it?"}]},{"tab":"2","title":"«Non» goes before the verb","examples":[{"it":"La pasta {non} ha un solo inventore.","en":"Pasta doesn't have just one inventor."},{"it":"{Non} c'è la forchetta.","en":"There's no fork."}],"fox":"A yes/no question is just a sentence with a question mark: «È buona?» Is it good?"}],"more":["Che cosa + è = che cos'è.","Dove + è = dov'è."]},
     "exercises":[{"id":"pa43-chi","kind":"vocab","mode":"gap","sentence":"___ ha inventato la pasta?","en":"Who invented pasta?","answer":"Chi","tags":["grammar:g43"],"hint":"Who?","explain":"Chi = who."},{"id":"pa43-non","kind":"build","en":"Pasta doesn't have just one inventor.","tiles":["La","pasta","non","ha","un","solo","inventore"],"extra":["no"],"tags":["grammar:g43"],"hint":"Non before the verb.","explain":"Non ha."},{"id":"pa43-cose","kind":"vocab","mode":"gap","sentence":"Scusi, che ___ questo?","en":"Excuse me, what is this?","answer":"cos'è","alt":["cos'e","cosa è"],"tags":["grammar:g43"],"hint":"Che cosa + è.","explain":"Che cos'è?"}]
    },
    {
     "grammar":{"stepId":"g08","title":"Ci sono 350 tipi: c'è e ci sono","titleEn":"There are 350 kinds: there is, there are","slides":[{"tab":"1","title":"C'è + one thing, ci sono + many","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"two or more","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"In Italia {ci sono} più di 350 tipi di pasta.","en":"In Italy there are more than 350 kinds of pasta."},{"it":"Non {c'è} la forchetta.","en":"There's no fork."}]},{"tab":"2","title":"At the restaurant","examples":[{"it":"{C'è} un tavolo per due?","en":"Is there a table for two?"},{"it":"Che sughi {ci sono}?","en":"What sauces are there?"}],"fox":"«C'è un tavolo per due?» is the first sentence you'll need in any trattoria."}],"more":["C'è = ci + è.","Non c'è = there isn't."]},
     "exercises":[{"id":"pa8-tipi","kind":"vocab","mode":"gap","sentence":"In Italia ___ più di 350 tipi di pasta.","en":"In Italy there are more than 350 kinds of pasta.","answer":"ci sono","tags":["grammar:g08"],"hint":"350: many.","explain":"Ci sono."},{"id":"pa8-tavolo","kind":"build","en":"Is there a table for two?","tiles":["C'è","un","tavolo","per","due?"],"extra":["Ci sono"],"tags":["grammar:g08"],"hint":"One table.","explain":"C'è un tavolo?"},{"id":"pa8-forchetta","kind":"vocab","mode":"gap","sentence":"Non ___ la forchetta.","en":"There's no fork.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One fork.","explain":"Non c'è."}]
    }
   ],
   "practice1":[
    {
     "id":"p-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":""
    },
    {
     "id":"a-corta",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La pasta ___ va con il sugo denso. (corto)",
     "en":"Short pasta goes with thick sauce.",
     "answer":"corta",
     "tags":["grammar:g05"],
     "hint":"Pasta: feminine.",
     "explain":"Corta."
    },
    {
     "id":"a-leggero",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La pasta lunga va con il sugo ___. (leggero)",
     "en":"Long pasta goes with light sauce.",
     "answer":"leggero",
     "tags":["grammar:g05"],
     "hint":"Sugo: masculine.",
     "explain":"Leggero."
    },
    {
     "id":"a-famoso",
     "kind":"build",
     "en":"Pasta is a famous dish.",
     "tiles":["La","pasta","è","un","piatto","famoso"],
     "extra":["famosa"],
     "tags":["grammar:g05"],
     "hint":"The adjective goes with piatto.",
     "explain":"Un piatto famoso."
    },
    {
     "id":"a-buona",
     "kind":"sounds",
     "a":"La pizza è buona.",
     "b":"La pizza è buono.",
     "correct":0,
     "en":"The pizza is good.",
     "tags":["grammar:g05"],
     "hint":"Pizza: masculine or feminine?",
     "why":"La pizza is feminine: buona.",
     "explain":"Buona."
    },
    {
     "id":"p-shapes",
     "kind":"vocab",
     "mode":"images",
     "prompt":"Che pasta è? Abbina ogni disegno alla parola giusta.",
     "pairs":[{"it":"gli spaghetti","imageId":"shape-spaghetti"},{"it":"le penne","imageId":"shape-penne"},{"it":"le farfalle","imageId":"shape-farfalle"},{"it":"i fusilli","imageId":"shape-fusilli"},{"it":"le conchiglie","imageId":"shape-conchiglie"},{"it":"le orecchiette","imageId":"shape-orecchiette"}],
     "tags":["vocab:spaghetti","vocab:penne","vocab:farfalle","vocab:fusilli","vocab:conchiglie","vocab:orecchiette"],
     "hint":"Think of the everyday words inside the names: farfalla (butterfly), penna (pen), orecchio (ear), conchiglia (shell).",
     "explain":"Farfalle look like butterflies, penne like old pen nibs, orecchiette like little ears, conchiglie like shells; fusilli are spirals and spaghetti long strings."
    }
   ],
   "practice2":[
    {
     "id":"p-order",
     "kind":"order",
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["In Cina ci sono i noodles.","Al-Idrisi vede la pasta in Sicilia.","A Napoli arriva il torchio.","Oggi in Italia ci sono più di 350 tipi di pasta."],
     "tags":["story:all"],
     "hint":"4,000 years ago, the 1100s, the 1600s, today.",
     "explain":"Noodles in China 4,000 years ago, al-Idrisi in the 1100s, the press in the 1600s, and today 350 shapes."
    },
    {
     "id":"p-recall-acqua",
     "kind":"vocab",
     "mode":"recall",
     "en":"a glass of water",
     "answer":"un bicchiere d'acqua",
     "alt":["bicchiere d'acqua"],
     "tags":["vocab:bicchiere"],
     "hint":"un ___ d'acqua",
     "explain":"«Un bicchiere d'acqua»: very useful at the table."
    },
    {
     "id":"p-buonissimo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"È ___! (very good)",
     "en":"It's delicious!",
     "answer":"buonissimo",
     "alt":["buonissima"],
     "tags":["vocab:buono"],
     "hint":"buono + -issimo.",
     "explain":"Buonissimo."
    },
    {
     "id":"p-sale",
     "kind":"vocab",
     "mode":"recall",
     "en":"the salt",
     "answer":"il sale",
     "alt":["sale"],
     "tags":["vocab:sale"],
     "hint":"It starts with s.",
     "explain":"«Il sale», and «il pepe» is pepper."
    }
   ],
   "makeItYours":{
    "creator":"recipe",
    "prompt":"Che cosa ti piace mangiare?",
    "en":"What do you like to eat?",
    "hints":["Tell me about food you like, in short sentences: mi piace la pasta, la pizza è buona. Remember: the adjective goes after the noun and matches it.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Cibo","it":"la pasta","en":"pasta"},
     {"group":"Cibo","it":"la pizza","en":"pizza"},
     {"group":"Cibo","it":"il pane","en":"bread"},
     {"group":"Cibo","it":"il gelato","en":"ice cream"},
     {"group":"Cibo","it":"il formaggio","en":"cheese"},
     {"group":"Cibo","it":"la verdura","en":"vegetables"},
     {"group":"Com'è","it":"buono","en":"good (m)"},
     {"group":"Com'è","it":"buona","en":"good (f)"},
     {"group":"Com'è","it":"caldo","en":"hot"},
     {"group":"Com'è","it":"dolce","en":"sweet"},
     {"group":"Com'è","it":"piccante","en":"spicy"}
    ],
    "frames":[
     {"it":"Mi piace ___.","en":"I like …","options":[["la pasta","la pizza","il gelato","il formaggio"]]},
     {"it":"La mia pasta preferita sono ___.","en":"My favourite pasta is …","options":[["gli spaghetti","le penne","le farfalle","le orecchiette"]]},
     {"it":"Con il sugo ___.","en":"With … sauce.","options":[["di pomodoro","al ragù","al pesto"]]},
     {"it":"Vorrei ___ piatto di pasta.","en":"I'd like … plate of pasta.","options":[["!un|a","una|a","uno|a"]],"why":["piatto is masculine: un piatto."]},
     {"it":"___ penne sono buonissime.","en":"… penne are delicious.","options":[["!Le|The","I|The","Gli|The"]],"why":["penne is feminine plural: le penne."]},
     {"it":"La pizza è ___.","en":"Pizza is …","options":[["buona","buonissima","calda"]]},
     {"it":"___ conto, per favore!","en":"… bill, please!","options":[["!Il|The","La|The","Lo|The"]],"why":["conto is masculine: il conto."]}
    ],
    "starter":"Mi piace…",
    "minWords":10,
    "lessonWords":["pasta","pizza","piatto","sugo","buono","buona","forchetta","pane"],
    "example":"Mi piace la pasta! La mia pasta preferita sono le farfalle, con il sugo di pomodoro. È buonissima!",
    "speaking":{
     "prompt":"Racconta a voce che cosa ti piace mangiare.",
     "en":"Say out loud what you like to eat."
    },
    "blocks":[
     {"type":"words","id":"pasta-pizza/origini@A1-words"}
    ]
   },
   "funFact":{
    "title":"Basta con la pastasciutta!",
    "titleEn":"Down with pasta!",
    "fact":"Nel 1930 un gruppo di artisti, i futuristi, ha scritto un manifesto contro la pastasciutta. Secondo il poeta Marinetti, la pasta rendeva gli italiani lenti e pesanti. Il sindaco di Napoli ha risposto: «Gli angeli in Paradiso mangiano solo vermicelli al pomodoro!» Marinetti ha detto che allora il Paradiso era molto noioso. Ma la pasta, come sai, ha vinto.",
    "factEn":"In 1930 a group of artists, the Futurists, wrote a manifesto against pasta. According to the poet Marinetti, pasta made Italians slow and heavy. The mayor of Naples replied: «The angels in Paradise eat nothing but vermicelli with tomato sauce!» Marinetti said that proved Paradise must be very boring. But pasta, as you know, won.",
    "imageId":"vongole",
    "sourceIds":["wiki-futurist"],
    "kind":"quote",
    "tags":["food","italy"]
   },
   "atlas":{
    "topic":"Cultura e cucina",
    "place":"Sicilia, Genova, Napoli",
    "era":"XII secolo – oggi"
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
     "id":"marco-polo",
     "src":"images/c1765d44412f.avif",
     "title":"File:Marco Polo Mosaic from Palazzo Tursi.jpg",
     "creator":"Salviati",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Marco_Polo_Mosaic_from_Palazzo_Tursi.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An oval mosaic portrait of Marco Polo: a bearded man in a red cap and a red robe with a fur collar, holding a book and a rolled-up map",
     "caption":"Marco Polo, mosaic.",
     "ratio":0.79609375
    },
    {
     "id":"pasta-factory",
     "src":"images/c473c6dd433e.avif",
     "title":"File:Sommer, Giorgio (1834-1914) - n. 6204 - Napoli - Fabbrica di maccheroni.jpg",
     "creator":"Giorgio Sommer",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sommer,_Giorgio_(1834-1914)_-_n._6204_-_Napoli_-_Fabbrica_di_maccheroni.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old hand-coloured photo of a street in Naples: long curtains of pasta hang to dry on wooden frames in front of a workshop, with workers and passers-by",
     "caption":"Macaroni makers, Naples.",
     "ratio":1.4627766599597585
    },
    {
     "id":"boys-spaghetti",
     "src":"images/35d2587b99c4.avif",
     "title":"File:Napoli - Mangiamaccheroni (Boys eating spaghetti).jpg",
     "creator":"Anonymous",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Napoli_-_Mangiamaccheroni_(Boys_eating_spaghetti).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old hand-coloured postcard: three boys sit on a table and lift long strands of spaghetti with tomato sauce into their mouths with their hands",
     "caption":"«Mangiamaccheroni», 1890s.",
     "ratio":0.6245059288537549
    },
    {
     "id":"pasta-shapes",
     "src":"images/3a26ff78fef7.avif",
     "title":"File:Formati di paste 01.JPG",
     "creator":"Viaggiatore",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Formati_di_paste_01.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"Fresh handmade pasta on a wooden board: wide ribbons, round filled ravioli, long coiled strands and small twisted and cupped shapes",
     "caption":"Fresh pasta.",
     "ratio":1.3333333333333333
    },
    {
     "id":"paccheri",
     "src":"images/283e55e5dfe4.avif",
     "title":"File:Paccheri di Gragnano.jpg",
     "creator":"Franz Conde",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Paccheri_di_Gragnano.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"Three big tubes of pasta, stuffed with a filling, on a white plate with an orange sauce and small green leaves",
     "caption":"Paccheri.",
     "ratio":1.617693522906793
    },
    {
     "id":"orecchiette",
     "src":"images/25ef5818d158.avif",
     "title":"File:Orecchiette pugliesi.JPG",
     "creator":"Original uploader was Signorealex at it.wikipedia",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Orecchiette_pugliesi.JPG",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Hands cutting small pieces of dough on a wooden table, next to a paper tray covered with rows of fresh orecchiette",
     "caption":"Orecchiette.",
     "ratio":1.336116910229645
    },
    {
     "id":"fusilli",
     "src":"images/78b057793c90.avif",
     "title":"File:Fusilli pasta.jpg",
     "creator":"Luigi Chiesa",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Fusilli_pasta.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"A close-up of a pile of yellow dried fusilli, short twisted spirals",
     "caption":"Fusilli.",
     "ratio":1.4935822637106184
    },
    {
     "id":"spaghetti",
     "src":"images/1be14b3af268.avif",
     "title":"File:Faella Spaghetti.jpg",
     "creator":"Italy's Best Foods : Pasta Faella",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A worker in a white coat at a big green machine in a pasta factory, with hundreds of long yellow spaghetti hanging from it",
     "caption":"Spaghetti drying, Gragnano.",
     "ratio":1.332436069986541
    },
    {
     "id":"vongole",
     "src":"images/9690873a7fc9.avif",
     "title":"File:Spaghetti alle vongole.jpg",
     "creator":"Flickr user: [2], retouched by AM",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Spaghetti_alle_vongole.jpg",
     "license":"CC BY 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/2.0",
     "modified":false,
     "alt":"A plate of spaghetti with clams in their shells",
     "caption":"Spaghetti alle vongole.",
     "ratio":1.4128035320088301
    },
    {
     "id":"shape-spaghetti",
     "src":"images/220667a266ac.svg",
     "title":"spaghetti (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of long thin strands of spaghetti in a bundle, tied with a red band",
     "caption":"Illustration: spaghetti.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-penne",
     "src":"images/da20736d6c57.svg",
     "title":"penne (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two short tubes cut at an angle, with ridges",
     "caption":"Illustration: penne.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-farfalle",
     "src":"images/02b177fb2acb.svg",
     "title":"farfalle (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two bow-tie shapes with zigzag edges, pinched in the middle",
     "caption":"Illustration: farfalle.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-fusilli",
     "src":"images/039b1890cd0f.svg",
     "title":"fusilli (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two short pasta spirals",
     "caption":"Illustration: fusilli.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-conchiglie",
     "src":"images/289d2f8a8dcb.svg",
     "title":"conchiglie (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of two little shells with ridges",
     "caption":"Illustration: conchiglie.",
     "ratio":1.3333333333333333
    },
    {
     "id":"shape-orecchiette",
     "src":"images/494b7eeab5bc.svg",
     "title":"orecchiette (illustration)",
     "creator":"LinguaLecta",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A drawing of five small round cupped discs",
     "caption":"Illustration: orecchiette.",
     "ratio":1.3333333333333333
    }
   ],
   "sources":[
    {
     "id":"natgeo-pasta",
     "label":"National Geographic History, «How pasta became the food of Naples»",
     "url":"https://www.nationalgeographic.com/history/history-magazine/article/daily-life-pasta-italy-neapolitan-diet",
     "note":"The Marco Polo story is a long-held belief based on a misreading of his Travels (his «pasta tree» was probably the sago palm); in the 1270s a soldier in Genoa owned a basket of «macaronis»; a century earlier al-Idrisi wrote of pasta being made in Sicily; Neapolitans were «mangiafoglia» in the 1500s and «mangiamaccheroni» from the 1700s; the torchio press from the 1600s; pasta eaten by hand in the street, King Ferdinand IV with his fingers; pasta secca is dried to be stored."
    },
    {
     "id":"ckbk-polo",
     "label":"The Oxford Companion to Food (on ckbk), «Marco Polo's supposed introduction of pasta from China»",
     "url":"https://app.ckbk.com/reference/food77337c03s001e523e002/marco-polos-supposed-introduction-of-pasta-from-china-to-the-western-world",
     "note":"The legend goes back to a piece in the American Macaroni Journal in 1929, an advertisement-style tale; there are references to pasta in Italy from before Polo's return in 1295."
    },
    {
     "id":"nature-lajia",
     "label":"H. Lu et al., «Millet noodles in Late Neolithic China», Nature 437 (2005)",
     "url":"https://www.nature.com/articles/437967a",
     "note":"A bowl of noodles about 4,000 years old, made from millet, found at the Lajia site in north-west China."
    },
    {
     "id":"thelocal-350",
     "label":"The Local Italy, «How many different types of pasta are there in Italy?» (2024)",
     "url":"https://www.thelocal.it/20240209/how-many-different-types-of-pasta-are-there-in-italy",
     "note":"It's generally thought there are over 350 types; short shapes suit dense sauces, long shapes lighter sauces, small shapes soups."
    },
    {
     "id":"scmp-names",
     "label":"South China Morning Post, «Little tongues, monk chokers and a slap across the face: pasta's myriad names»",
     "url":"https://amp.scmp.com/lifestyle/food-drink/article/3150534/little-tongues-monk-chokers-and-slap-across-face-pastas-myriad",
     "note":"What the shape names mean: orecchiette «little ears», linguine «little tongues», farfalle «butterflies», penne «pens/quills», paccheri «slaps»."
    },
    {
     "id":"wiki-futurist",
     "label":"Wikipedia, «Futurist cooking»",
     "url":"https://en.wikipedia.org/wiki/Futurist_cooking",
     "note":"The Manifesto of Futurist Cooking by Marinetti and Fillìa appeared in Turin's Gazzetta del Popolo in late December 1930 and called for the abolition of pastasciutta; the mayor of Naples said the angels in Paradise eat only vermicelli al pomodoro, and Marinetti replied that this confirmed Paradise must be monotonous."
    }
   ],
   "next":{
    "href":"/courses/pasta-pizza",
    "label":"Back to the Pasta and Pizza course"
   },
   "patterns":true
  }
 }
});
