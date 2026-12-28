/* LinguaLecta: the list of courses. This is the ONE place where a course is added.
   The app (course card, Home, Library, search, Discoveries) and the lessons (locks, chest, find) all read this list.
   The order is the order in which Home suggests the courses.

   id        name of the course in the app. Never change it.
   dir       folder in lessons/
   key       where the learner's progress is saved; the same as COURSE.key in course.js. Never change it.
   topic     id of the topic page (luoghi, storia, scienza, business, cultura, natura, filosofia, miti, letteratura, fantasy)
   short     short Italian name, for the lists of a fox look
   motif, hue  drawing and colour when there is no photo
   lessons   [id, Italian title, English title, picture]: the same ids as in course.js. One lesson = one lock.
   question  optional: a question on the lock sheet [Italian, English]
   find      the reward in the chest: id = images/find-<id>.svg, pool = its collection, item = its id there, c = card colour.
             pool is one of: museum, cookbook, laboratorium, bestiary, madeinitaly, gallery, herbarium, halloffame.
             "more" is optional: small texts of that collection, e.g. more:{ years:"1452–1519" } (halloffame), lat (bestiary, herbarium),
             sub (gallery), year and col (madeinitaly), sym and cat: bio, min or tec (laboratorium).
             "old" is only for courses from before 28 Dec 2026. Leave it out for a new course.
   Fox looks for a set of courses are in ll-finds.js (SETS). Check everything with: python3 tools/check.py */
window.LLCourses = [
{ id:"animali-glaciali", dir:"animali-era-glaciale", key:"lingualecta:iceage:course", topic:"natura",
  titleIt:"Gli animali dell'era glaciale", title:"Ice Age Animals", short:"Gli animali dell'era glaciale",
  tagline:"Four Ice Age giants in four short stories, five minutes each.",
  description:"Four Ice Age giants in four short stories, five minutes each.",
  motif:"snow", hue:"lapis",
  photo:{"src": "images/ig-lyuba-7d1a2c.avif", "alt": "A life-size cast of Lyuba, the baby mammoth, lying on her side with her trunk curled", "position": "center 50%", "credit": "Thomas Quine, Wikimedia Commons", "license": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Baby_Mammoth_Lyuba.jpg"},
  lessons:[
    ["mammut", "Il mammut lanoso", "The woolly mammoth", "images/ig-mammut-909a3b.avif"],
    ["smilodonte", "La tigre dai denti a sciabola", "The sabre-toothed cat", "images/ig-smilo-model-nhm.avif"],
    ["bradipo", "Il bradipo gigante", "The giant ground sloth", "images/ig-megatherium-model.avif"],
    ["metalupo", "Il metalupo", "The dire wolf", "images/ig-direwolf-restoration.avif"] ],
  question:["Secondo te, quanti chili di piante mangiava un mammut ogni giorno?", "How many kilos of plants do you think a mammoth ate every day?"],
  find:{ id:"zanna", pool:"museum", item:"zanna", c:"#3f9fd6", it:"La zanna di mammut", en:"The mammoth tusk", old:"mammut", fact:"Una zanna poteva essere lunga quattro metri.", factEn:"A tusk could be four metres long." } },
{ id:"pasta-pizza", dir:"pasta", key:"lingualecta:pasta:course", topic:"cultura",
  titleIt:"I segreti della pasta", title:"Secrets of Italian Pasta", short:"I segreti della pasta",
  tagline:"Marco Polo, the macaroni-eaters of Naples, 300 shapes and a carbonara, in four short stories.",
  description:"Did Marco Polo really bring pasta from China? Why did the people of Naples eat it with their fingers, and why does every shape have its own sauce? Learn the stories behind Italy's favourite food, and cook a real carbonara.",
  motif:"amphora", hue:"gold",
  photo:{"src": "images/c473c6dd433e.avif", "alt": "An old hand-coloured photo of a street in Naples: long curtains of pasta hang to dry on wooden frames in front of a workshop, with workers and passers-by", "position": "center 50%", "credit": "Giorgio Sommer, Wikimedia Commons", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Sommer,_Giorgio_(1834-1914)_-_n._6204_-_Napoli_-_Fabbrica_di_maccheroni.jpg"},
  lessons:[
    ["marcopolo", "Chi ha inventato la pasta?", "Who invented pasta?", "images/1be14b3af268.avif"],
    ["napoli", "I mangiamaccheroni", "The macaroni-eaters of Naples", "images/c473c6dd433e.avif"],
    ["forme", "Perché tante forme?", "Why so many shapes?", "images/78b057793c90.avif"],
    ["carbonara", "La carbonara", "Let's cook a carbonara", "images/4783cecb1a94.avif"] ],
  find:{ id:"carbonara", pool:"cookbook", item:"carbonara", c:"#e0a02a", it:"La carbonara", en:"The carbonara", old:"always", fact:"Cinque ingredienti e niente panna: la crema la fanno le uova.", factEn:"Five ingredients and no cream: the eggs make it creamy." } },
{ id:"pizza", dir:"pizza", key:"lingualecta:pizza:course", topic:"cultura",
  titleIt:"La pizza", title:"Pizza: From the Street to the Oven", short:"La pizza",
  tagline:"Street pizza in old Naples, the tomato's journey, a queen's legend and a wood-fired oven, in four short stories.",
  description:"How did a cheap street snack from Naples become the world's favourite food? Fold a pizza like a wallet, follow the tomato from Mexico, find out whether the Margherita was really made for a queen, and bake a real Neapolitan pizza in ninety seconds.",
  motif:"volcano", hue:"terracotta",
  photo:{"src": "images/pizza-margherita.avif", "alt": "A Margherita pizza with tomato, mozzarella and basil leaves", "position": "center 50%", "credit": "Stu Spivack, Wikimedia Commons", "license": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg"},
  lessons:[
    ["portafoglio", "Pizza a portafoglio", "Street pizza in old Naples", "images/pizza-venditore-1858.avif"],
    ["pomodoro", "Il pomodoro arriva dall'America", "The tomato comes from America", "images/pizza-sanmarzano.avif"],
    ["margherita", "La Margherita", "A pizza for the queen?", "images/pizza-margherita.avif"],
    ["forno", "Facciamo la pizza", "Let's make a pizza", "images/pizza-forno.avif"] ],
  find:{ id:"pizza", pool:"cookbook", item:"pizza-napoletana", c:"#e2553f", it:"La pizza napoletana", en:"The Neapolitan pizza", old:"always", fact:"Quattro ingredienti per l'impasto e novanta secondi nel forno a legna.", factEn:"Four ingredients for the dough and ninety seconds in the wood-fired oven." } },
{ id:"dna", dir:"dna", key:"lingualecta:dna:course", topic:"scienza",
  titleIt:"Il libro della vita", title:"How DNA Works", short:"Il libro della vita",
  tagline:"A castle laboratory, four letters, a famous photo and one wrong letter, in five short stories.",
  description:"Zoom into your body until you reach the letters of life. Find DNA in a castle kitchen with Friedrich Miescher, learn its four-letter alphabet, see how Rosalind Franklin's Photo 51 revealed the double helix, read your genes like recipes, and find out how one wrong letter causes sickle cell disease. The first step before the CRISPR courses.",
  motif:"dna", hue:"olive",
  photo:{"src": "images/066d314705ca.jpg", "alt": "An old black and white portrait of Friedrich Miescher, a man with a beard", "position": "center 25%", "credit": "Unknown photographer, Wikimedia Commons", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg"},
  lessons:[
    ["castello", "Il DNA in un castello", "DNA in a castle", "images/066d314705ca.jpg"],
    ["lettere", "Quattro lettere", "Four letters", "images/470e322e5a02.avif"],
    ["elica", "La scala a chiocciola", "The spiral staircase", "images/4a5134abd119.avif"],
    ["ricetta", "Il libro di ricette", "The recipe book", "images/c1b26b89792f.avif"],
    ["errore", "Un errore di stampa", "A misprint", "images/cfce5591d6c3.avif"] ],
  find:{ id:"elica", pool:"laboratorium", item:1, c:"#2fae8c", it:"La doppia elica", en:"The double helix", old:"elica", fact:"Nel 1952 Rosalind Franklin fotografa il DNA con i raggi X. La sua Foto 51 mostra la doppia elica.", factEn:"In 1952 Rosalind Franklin photographs DNA with X-rays. Her Photo 51 shows the double helix." } },
{ id:"crispr1", dir:"crispr", key:"lingualecta:crispr:course", topic:"scienza",
  titleIt:"CRISPR: le forbici del DNA", title:"CRISPR: From Bacteria to Medicine", short:"CRISPR: le forbici del DNA",
  tagline:"A war in the yogurt, scissors with GPS, the first CRISPR medicine and a tomato from Japan.",
  description:"Where does CRISPR come from, and what can it do today? Watch viruses attack the bacteria in yogurt, travel to the salt pans of Alicante, discover how bacteria remember their enemies and how Charpentier and Doudna turned that memory into scissors for DNA. Then see how a cell repairs a cut, meet Victoria Gray and the first CRISPR medicine, follow baby KJ, and visit a market in Japan for the first CRISPR tomato. Best after Il libro della vita.",
  motif:"crispr", hue:"blue",
  photo:{"src": "images/971d735c0dce.avif", "alt": "Two portraits side by side: Emmanuelle Charpentier and Jennifer Doudna", "position": "center 30%", "credit": "Hallbauer & Fioretti; Duncan.Hull / The Royal Society, Wikimedia Commons", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg"},
  lessons:[
    ["yogurt", "Una guerra nello yogurt", "A war in the yogurt", "images/a255b5beaa98.avif"],
    ["saline", "Le saline di Alicante", "The salt pans of Alicante", "images/a029546bf65a.jpg"],
    ["memoria", "La memoria dei batteri", "The bacteria's memory", "images/be344de0795a.avif"],
    ["forbici", "Le forbici con il GPS", "Scissors with GPS", "images/971d735c0dce.avif"],
    ["taglio", "Taglia, cuci, correggi", "Cut, stitch, correct", "images/470e322e5a02.avif"],
    ["victoria", "La cura di Victoria", "Victoria's cure", "images/cr2-sangue.svg"],
    ["kj", "Il piccolo KJ", "Little KJ", "images/cr2-kj.svg"],
    ["piatto", "CRISPR nel piatto", "CRISPR on your plate", "images/pizza-sanmarzano.avif"] ],
  find:{ id:"fago", pool:"bestiary", item:"fago", c:"#7a56ea", it:"Il fago", en:"The phage", old:"yogurt", fact:"I fagi sono virus che attaccano solo i batteri. Sulla Terra ci sono più fagi che stelle nell'universo.", factEn:"Phages are viruses that attack only bacteria. There are more phages on Earth than stars in the universe." } },
{ id:"crispr2", dir:"crispr-chi", key:"lingualecta:crispr-chi:course", topic:"scienza",
  titleIt:"CRISPR: chi decide?", title:"CRISPR 2: Who Decides?", short:"CRISPR: chi decide?",
  tagline:"A pig that never gets ill, mosquitoes in Terni, white wolves in Texas and the babies that shocked the world.",
  description:"CRISPR can change almost any DNA. But what should it change, and who decides? Meet the PRRS-proof pigs approved in 2025, visit the gene-drive mosquitoes in cages in Terni, judge the dire wolves of Colossal, follow the story of He Jiankui and the first gene-edited babies, and weigh the rules around the world. Best after the CRISPR course.",
  motif:"crispr", hue:"violet",
  photo:{"src": "images/ph-piglet.avif", "alt": "A piglet standing in a meadow at sunset", "position": "center", "credit": "Basile Morin", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Standing_piglet_at_golden_hour_in_Don_Det_Laos.jpg"},
  lessons:[
    ["maiali", "Il maiale che non si ammala", "The pig that doesn't get ill", "images/ph-piglet.avif"],
    ["zanzare", "Le zanzare di Terni", "The mosquitoes of Terni", "images/ph-mosquito.avif"],
    ["lupi", "Il ritorno del metalupo", "The return of the dire wolf", "images/ig-direwolf-restoration.avif"],
    ["gemelle", "Due gemelle in Cina", "Twin girls in China", "images/cc-embrione.svg"],
    ["decide", "Chi decide?", "Who decides?", "images/2c742f916d27.avif"] ],
  find:{ id:"metalupo", pool:"laboratorium", item:27, c:"#6f93d6", it:"Il metalupo", en:"The dire wolf", old:"lupi", fact:"Nel 2025 Colossal presenta tre lupi grigi con venti modifiche in quattordici geni, per renderli simili al metalupo.", factEn:"In 2025 Colossal presents three grey wolves with twenty changes in fourteen genes, to make them like the dire wolf." } },
{ id:"marchi-italiani", dir:"marchi", key:"lingualecta:marchi:course", topic:"business",
  titleIt:"I marchi italiani che hanno conquistato il mondo", title:"Italian Brands that Conquered the World", short:"I marchi italiani",
  tagline:"A hazelnut spread, a coffee pot, a scooter, a tiny car, a red racer, a typewriter and a pair of glasses.",
  description:"A chocolate spread, a pair of sunglasses, a cup of espresso: some of the world's best-known products started in small Italian workshops. Follow the families, the risks and the ideas that turned them into global brands.",
  motif:"bag", hue:"gold",
  photo:{"src": "images/ph-vespa2.avif", "alt": "A red Vespa parked on a stone street in Todi", "position": "center", "credit": "Livioandronico2013", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Vespa_a_Todi.JPG"},
  lessons:[
    ["nutella", "Nutella", "Nutella", "images/ph-nut1.avif"],
    ["moka", "La moka Bialetti", "The Bialetti moka pot", "images/ph-moka1.avif"],
    ["barilla", "Barilla", "Barilla", "images/ph-spaghetti.avif"],
    ["vespa", "Vespa", "Vespa", "images/ph-vespa2.avif"],
    ["cinquecento", "Fiat 500", "Fiat 500", "images/ph-fiat2.avif"],
    ["ferrari", "Ferrari", "Ferrari", "images/mk-ferrari.svg"],
    ["olivetti", "Olivetti", "Olivetti", "images/ph-lettera.avif"],
    ["occhiali", "Luxottica", "Luxottica", "images/ph-agordo.avif"] ],
  find:{ id:"vespa", pool:"madeinitaly", item:"vespa", c:"#e2553f", it:"La Vespa", en:"The Vespa", old:"started", fact:"Nel 1946 la Piaggio di Pontedera presenta la Vespa. Il nome viene da Enrico Piaggio: «Sembra una vespa!»", factEn:"In 1946 Piaggio of Pontedera presented the Vespa. The name came from Enrico Piaggio: 'It looks like a wasp!'" } },
{ id:"pompei", dir:"pompei", key:"lingualecta:pompei:course", topic:"storia",
  titleIt:"Pompei", title:"Pompeii", short:"Pompei",
  tagline:"Bread before dawn, walls that talk, gladiators, the day of Vesuvius and the shapes in the ash.",
  description:"Travel back to ancient Pompeii, a thriving Roman city whose story was dramatically changed by the eruption of Mount Vesuvius in AD 79. Discover its fascinating secrets, from gladiators and mysterious graffiti to the devastating eruption and the extraordinary rediscovery of a city buried for centuries.",
  motif:"volcano", hue:"terracotta",
  photo:{"src": "images/921ad5b3be9a.avif", "alt": "Aerial view of the ruins of Pompeii, with the amphitheatre, the modern town around them and Mount Vesuvius behind", "position": "center 60%", "credit": "source not recorded yet", "license": "", "source": ""},
  lessons:[
    ["mattina", "Una mattina a Pompei", "A morning in Pompeii", "images/15e5f99bb491.avif"],
    ["muri", "I muri parlano", "The walls talk", "images/a9393a364074.avif"],
    ["anfiteatro", "Gladiatori all'anfiteatro", "Gladiators at the amphitheatre", "images/78061279c3a5.avif"],
    ["vesuvio", "Il giorno del Vesuvio", "The day of Vesuvius", "images/bb00af548d4a.avif"],
    ["calchi", "Le forme nella cenere", "The shapes in the ash", "images/5b87f77d8fda.avif"],
    ["scavi", "Pompei ritrovata", "Pompeii rediscovered", "images/c03378667f17.avif"] ],
  question:["Secondo te, perché a Pompei c'è ancora del pane di 2.000 anni fa?", "Why is there still 2,000-year-old bread in Pompeii?"],
  find:{ id:"elmo", pool:"museum", item:"elmo", c:"#d18a2c", it:"L'elmo del gladiatore", en:"The gladiator's helmet", old:"started", fact:"L'anfiteatro di Pompei, del 70 avanti Cristo, è il più antico anfiteatro romano in pietra che conosciamo. Ci entrano circa ventimila persone.", factEn:"Pompeii's amphitheatre, from 70 BC, is the oldest stone Roman amphitheatre we know. About twenty thousand people fit inside." } }
];
