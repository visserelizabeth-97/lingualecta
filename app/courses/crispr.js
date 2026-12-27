/* The lessons of the old course "CRISPR: Editing Human DNA". Loaded when one of them is opened. */
LLAPP.course("crispr",{
 "dna":{
  "journey":{
   "id":"crispr/dna@A2",
   "lessonKey":"crispr/dna",
   "level":"A2",
   "minutes":20,
   "title":"Il libro della vita",
   "titleEn":"The Book of Life",
   "plainKickers":true,
   "labels":{
    "hook":"Dentro il tuo corpo",
    "practice1":"Pattern",
    "practice2":"Ripasso: il libro della vita"
   },
   "hook":{
    "question":"Quasi ogni cellula del tuo corpo ha una copia del DNA. Secondo te, quante lettere contiene?",
    "en":"Almost every cell in your body has a copy of your DNA. How many letters do you think it holds?",
    "prediction":{
     "options":[{"it":"Circa tremila","en":"About three thousand"},{"it":"Circa tre milioni","en":"About three million"},{"it":"Circa tre miliardi","en":"About three billion"}],
     "answer":"About three billion letter pairs. Every cell holds a copy, and the order of the letters is the set of instructions for your body."
    },
    "imageId":"helix-ai",
    "imageIds":[],
    "intro":{
     "it":"Ciao! Oggi facciamo un viaggio nel tuo corpo, fino al DNA: il libro della vita.",
     "en":"Hi! Today we're taking a journey into your body, all the way to DNA: the book of life."
    },
    "warmup":[
     {"it":"il corpo","en":"body"},
     {"it":"la cellula","en":"cell"},
     {"it":"la lettera","en":"letter (of the alphabet)"},
     {"it":"la ricetta","en":"recipe"},
     {"it":"il sangue","en":"blood"}
    ]
   },
   "fox":{
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"No worries about the slips: I saved them so you can have another go right here."
    },
    "end":{
     "expression":"wink",
     "text":"One last thing for your Discoveries!"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · un viaggio",
     "title":"Viaggio nel tuo corpo",
     "titleEn":"A journey into your body",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"In questa lezione scopri CRISPR e come si può modificare il DNA.","en":"In this lesson you'll learn about CRISPR and how DNA can be edited."},{"id":"a2","it":"Ma per capire CRISPR, prima devi capire il DNA.","en":"But to understand CRISPR, you first need to understand DNA."},{"id":"a3","it":"Allora facciamo un viaggio {nel} tuo corpo. Facciamo zoom!","en":"So let's take a journey into your body. Let's zoom in!"}]},{"type":"zoom","id":"z-body","title":{"it":"Viaggio dentro il corpo","en":"A journey into the body"},"prompt":"Zoom in, un passo alla volta.","en":"Zoom in, one step at a time","levels":[{"label":"il corpo","labelEn":"the body","art":"body","it":"Il tuo corpo è fatto di pezzi piccolissimi: le cellule. Sono migliaia di miliardi!","en":"Your body is made of tiny pieces called cells. There are thousands of billions of them."},{"label":"la cellula","labelEn":"the cell","art":"cell","it":"Una cellula è troppo piccola: non la vedi a occhio nudo.","en":"One cell is too small to see."},{"label":"il nucleo","labelEn":"the nucleus","art":"nucleus","it":"Al centro della cellula c'è una piccola stanza: il nucleo. È la sala di controllo della cellula.","en":"In the middle of the cell there's a small room, the nucleus. It's the cell's control room."},{"label":"i cromosomi","labelEn":"the chromosomes","art":"chromosome","it":"Nel nucleo ci sono 46 piccoli pacchetti: i cromosomi. Ognuno è un lungo filo di DNA, arrotolato stretto come un gomitolo di lana.","en":"Inside the nucleus there are 46 small packets, the chromosomes. Each one is a long thread of DNA, wound up tightly, like wool on a ball."},{"label":"il DNA","labelEn":"DNA","art":"helix","it":"Da vicino, il filo sembra una scala attorcigliata.","en":"Up close, the thread looks like a twisted ladder."},{"label":"le lettere","labelEn":"the letters","art":"letters","it":"E su ogni gradino ci sono delle lettere.","en":"On each rung there are letters."}]},{"type":"p","sentences":[{"id":"a4","it":"Il DNA è come un libro di istruzioni per il tuo corpo.","en":"DNA is like a book of instructions for your body."},{"id":"a5","it":"E quasi ogni cellula {del} tuo corpo ha una copia {dello} stesso libro.","en":"And almost every cell in your body has a copy of the same book."},{"id":"a6","it":"Questo libro è molto piccolo, ma è anche molto lungo.","en":"This book is very small, but it's also very long.","gap":{"id":"gp-crispr-dna-A2","answer":"ma","options":["ma","perché","quindi"]}}]},{"type":"reveal","id":"r-length","q":"Se srotoli il DNA di una sola cellula, quanto è lungo?","en":"If you unroll the DNA of one cell, how long is it?","options":[{"it":"Due millimetri","en":"Two millimetres"},{"it":"Due centimetri","en":"Two centimetres"},{"it":"Due metri","en":"Two metres","correct":true}],"reveal":{"it":"Circa due metri, piegati dentro una cosa che non puoi neanche vedere!","en":"About two metres, folded into something you can't even see!","sourceId":"imascientist-length"}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'alfabeto",
     "title":"Quattro lettere",
     "titleEn":"Four letters",
     "blocks":[{"type":"image","imageId":"dna-helix","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b1","it":"Il libro {del} DNA ha un alfabeto molto semplice: solo quattro lettere, A, T, C e G.","en":"The book of DNA has a very simple alphabet: only four letters, A, T, C and G."},{"id":"b2","it":"Le lettere sono sempre in coppia: la A con la T, e la C con la G.","en":"The letters always come in pairs: A with T, and C with G."},{"id":"b3","it":"Per questo su ogni gradino {della} scala ci sono due lettere.","en":"That's why each rung of the ladder has two letters."}]},{"type":"basepair","id":"bp-strand","prompt":"Completa il secondo filamento: tocca le lettere giuste.","en":"Complete the second strand: tap the right letters.","strand":"ATGC","explain":{"it":"Esatto: A con T, C con G.","en":"A with T, C with G."}},{"type":"p","sentences":[{"id":"b4","it":"Il tuo DNA ha circa tre miliardi di coppie di queste lettere, e il loro ordine è molto importante.","en":"Your DNA contains about three billion pairs of these letters, and their order is very important."},{"id":"b5","it":"Pensa alle parole inglesi DOG e GOD.","en":"Think about the English words DOG and GOD."},{"id":"b6","it":"Le lettere sono le stesse, ma l'ordine cambia il significato.","en":"They use the same letters, but the order changes the meaning."}]},{"type":"exercise","ex":{"id":"d-choose-lettere","kind":"vocab","mode":"gap","sentence":"Il libro del DNA ha solo quattro ___: A, T, C e G.","en":"The book of DNA has only four letters: A, T, C and G.","answer":"lettere","choices":["ricette","lettere","cellule"],"tags":["vocab:lettera"],"hint":"A, T, C and G are…","explain":""}},{"type":"p","sentences":[{"id":"b7","it":"Il DNA funziona in modo simile: l'ordine {delle} lettere dà istruzioni {al} tuo corpo.","en":"DNA works in a similar way: the order of its letters gives instructions to your body."},{"id":"b8","it":"A volte un piccolo cambiamento {nelle} lettere ha un grande effetto.","en":"A small change in the letters can sometimes have a big effect."}]},{"type":"p","sentences":[{"id":"b9","it":"Ogni volta che una cellula si divide, copia tutte le lettere.","en":"Every time a cell divides, it copies all the letters."},{"id":"b10","it":"La copia è quasi perfetta, ma ogni tanto una lettera è sbagliata.","en":"The copy is almost perfect, but now and then one letter is wrong."}]},{"type":"fox","line":{"expression":"thinking","text":"DOG, GOD: three letters, two very different meanings. Now imagine three billion of them."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le ricette",
     "title":"I geni: le ricette del libro",
     "titleEn":"Genes: the recipes",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Allora, che cosa dicono le lettere? Il libro è diviso in ricette, e ogni ricetta si chiama gene.","en":"So what do the letters say? The book is divided into recipes, and each recipe is called a gene."},{"id":"c2","it":"Un gene spiega alla cellula come fare una piccola macchina: una proteina.","en":"A gene tells the cell how to make one small machine, a protein."},{"id":"c3","it":"Alcune proteine portano l'ossigeno {nel} sangue, altre ti aiutano a digerire il cibo, altre danno il colore {agli} occhi e {ai} capelli.","en":"Some proteins carry oxygen in your blood, some help you digest food, and some give colour to your eyes and hair."},{"id":"c4","it":"Hai circa ventimila geni.","en":"You have about twenty thousand genes."}]},{"type":"match","id":"m-share","prompt":"Quanto sei simile a…?","en":"How similar are you to…?","pairs":[{"pic":"🧑","a":"un'altra persona","aEn":"another person","b":"99,6%"},{"pic":"🐒","a":"uno scimpanzé","aEn":"a chimpanzee","b":"98,8%"},{"pic":"🐭","a":"un topo","aEn":"a mouse","b":"85%"}],"done":{"it":"Siamo tutti molto simili!","en":"We are all very similar!","sourceId":"genome-variation"}},{"type":"p","sentences":[{"id":"c5","it":"I tuoi geni arrivano dai tuoi genitori: metà {dalla} mamma e metà {dal} papà.","en":"Your genes come from your parents, half from your mum and half from your dad."},{"id":"c6","it":"Per questo puoi avere gli occhi {della} mamma e il sorriso {del} papà.","en":"That's why you can have your mum's eyes and your dad's smile."}]},{"type":"useful","id":"u-somigli","it":"Somigli molto a tua madre!","en":"You look a lot like your mother!","when":"Looking at a friend's family photos."},{"type":"p","sentences":[{"id":"c7","it":"A volte un gene ha una lettera sbagliata, e la ricetta non funziona bene.","en":"Sometimes a gene has a wrong letter, and the recipe doesn't work well."},{"id":"c8","it":"Una sola lettera sbagliata può causare una malattia.","en":"One single wrong letter can be enough to cause a disease."}]},{"type":"p","sentences":[{"id":"c9","it":"Ecco la grande domanda: possiamo trovare una lettera sbagliata tra tre miliardi, e correggerla?","en":"So here's the big question: can we find one wrong letter among three billion and correct it?"},{"id":"c10","it":"Sì, con CRISPR: delle forbici piccolissime che trovano un punto preciso {nel} DNA e lo cambiano.","en":"Yes, with CRISPR: a pair of tiny scissors that can find an exact spot in DNA and change it."},{"id":"c11","it":"Lo scopri {nella} prossima lezione!","en":"That's what you'll discover in the next lesson!"}]},{"type":"fox","line":{"expression":"curious","text":"Twenty thousand recipes, and one typo can spoil the dish!"}}]
    }
   ],
   "annotations":{
    "mostrare":{
     "lemma":"mostrare",
     "en":"to show",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per mostrare» = to show"
    },
    "attorcigliata":{
     "lemma":"attorcigliato",
     "en":"twisted",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una scala attorcigliata» = a twisted ladder"
    },
    "ricostruzione":{
     "lemma":"ricostruzione",
     "en":"reconstruction",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cambiato":{
     "lemma":"cambiare",
     "en":"changed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha cambiato» = (it) changed"
    },
    "scoprono":{
     "lemma":"scoprire",
     "en":"they discover",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tuo":{
     "lemma":"tuo",
     "en":"your",
     "pos":"possessive",
     "infl":"masculine singular",
     "role":"«il tuo corpo» = your body"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billions",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«migliaia di miliardi» = thousands of billions, i.e. trillions"
    },
    "cellula":{
     "lemma":"cellula",
     "en":"cell",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le cellule"
    },
    "cellule":{
     "lemma":"cellula",
     "en":"cells",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "nucleo":{
     "lemma":"nucleo",
     "en":"nucleus",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"the control centre of the cell"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine, an abbreviation",
     "role":"say it «di-enne-a»"
    },
    "istruzioni":{
     "lemma":"istruzione",
     "en":"instructions",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«un libro di istruzioni» = an instruction book"
    },
    "alfabeto":{
     "lemma":"alfabeto",
     "en":"alphabet",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "c":{
     "lemma":"C",
     "en":"C",
     "pos":"letter",
     "role":"in DNA: citosina (cytosine)"
    },
    "g":{
     "lemma":"G",
     "en":"G",
     "pos":"letter",
     "role":"in DNA: guanina (guanine)"
    },
    "t":{
     "lemma":"T",
     "en":"T",
     "pos":"letter",
     "role":"in DNA: timina (thymine)"
    },
    "x":{
     "lemma":"X",
     "en":"X",
     "pos":"letter",
     "role":"say it «ics»: «i raggi X» = X-rays"
    },
    "molecola":{
     "lemma":"molecola",
     "en":"molecule",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "filamenti":{
     "lemma":"filamento",
     "en":"strands",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«due filamenti» = two strands"
    },
    "coppie":{
     "lemma":"coppia",
     "en":"pairs",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«in coppia» = in pairs"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scienziata":{
     "lemma":"scienziato",
     "en":"scientist (woman)",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "contato":{
     "lemma":"contare",
     "en":"counted",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno contato» = they have counted (passato prossimo with avere)"
    },
    "srotoli":{
     "lemma":"srotolare",
     "en":"unroll",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«se srotoli» = if you unroll"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola cellula» = a single cell"
    },
    "abbiamo":{
     "lemma":"avere",
     "en":"we have",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"here the auxiliary: «abbiamo scoperto» = we discovered"
    },
    "scoperto":{
     "lemma":"scoprire",
     "en":"discovered",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«abbiamo scoperto» = we discovered"
    },
    "medico":{
     "lemma":"medico",
     "en":"doctor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "svizzero":{
     "lemma":"svizzero",
     "en":"Swiss",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "friedrich":{
     "lemma":"Friedrich",
     "en":"Friedrich",
     "pos":"proper noun"
    },
    "miescher":{
     "lemma":"Miescher",
     "en":"Miescher",
     "pos":"proper noun",
     "role":"Friedrich Miescher, Swiss doctor and biologist (1844–1895)"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tubinga":{
     "lemma":"Tubinga",
     "en":"Tübingen",
     "pos":"proper noun",
     "role":"a university town in south-west Germany"
    },
    "sostanza":{
     "lemma":"sostanza",
     "en":"substance",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "nucleina":{
     "lemma":"nucleina",
     "en":"nuclein",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"Miescher's name for what we now call DNA, from «nucleo»"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "rosalind":{
     "lemma":"Rosalind",
     "en":"Rosalind",
     "pos":"proper noun"
    },
    "franklin":{
     "lemma":"Franklin",
     "en":"Franklin",
     "pos":"proper noun",
     "role":"Rosalind Franklin, British chemist (1920–1958)"
    },
    "studente":{
     "lemma":"studente",
     "en":"student",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"feminine: la studentessa"
    },
    "raymond":{
     "lemma":"Raymond",
     "en":"Raymond",
     "pos":"proper noun"
    },
    "gosling":{
     "lemma":"Gosling",
     "en":"Gosling",
     "pos":"proper noun",
     "role":"Raymond Gosling, Franklin's PhD student"
    },
    "raggi":{
     "lemma":"raggio",
     "en":"rays",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«i raggi X» = X-rays"
    },
    "rivelato":{
     "lemma":"rivelare",
     "en":"revealed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha rivelato» = it revealed"
    },
    "segreto":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il segreto della vita» = the secret of life"
    },
    "scala":{
     "lemma":"scala",
     "en":"staircase, ladder",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«una scala a chiocciola» = a spiral staircase"
    },
    "chiocciola":{
     "lemma":"chiocciola",
     "en":"snail",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a chiocciola» = spiral (like a snail's shell). It's also the name of the @ sign!"
    },
    "collega":{
     "lemma":"collega",
     "en":"colleague",
     "pos":"noun",
     "infl":"masculine or feminine singular",
     "role":"il collega, la collega"
    },
    "maurice":{
     "lemma":"Maurice",
     "en":"Maurice",
     "pos":"proper noun",
     "role":"Maurice Wilkins, physicist, born in New Zealand, who worked in London"
    },
    "wilkins":{
     "lemma":"Wilkins",
     "en":"Wilkins",
     "pos":"proper noun"
    },
    "mostrato":{
     "lemma":"mostrare",
     "en":"showed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha mostrato la foto a Watson» = he showed the photo to Watson"
    },
    "james":{
     "lemma":"James",
     "en":"James",
     "pos":"proper noun",
     "role":"James Watson, American biologist"
    },
    "watson":{
     "lemma":"Watson",
     "en":"Watson",
     "pos":"proper noun"
    },
    "francis":{
     "lemma":"Francis",
     "en":"Francis",
     "pos":"proper noun",
     "role":"Francis Crick, British biologist (1916–2004)"
    },
    "crick":{
     "lemma":"Crick",
     "en":"Crick",
     "pos":"proper noun"
    },
    "modello":{
     "lemma":"modello",
     "en":"model",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "metallo":{
     "lemma":"metallo",
     "en":"metal",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di metallo» = made of metal"
    },
    "elica":{
     "lemma":"elica",
     "en":"helix, spiral; also propeller",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la doppia elica» = the double helix"
    },
    "rivista":{
     "lemma":"rivista",
     "en":"magazine, journal",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "nature":{
     "lemma":"Nature",
     "en":"Nature",
     "pos":"proper noun",
     "role":"a British science journal, founded in 1869"
    },
    "cambridge":{
     "lemma":"Cambridge",
     "en":"Cambridge",
     "pos":"proper noun"
    },
    "pub":{
     "lemma":"pub",
     "en":"pub",
     "pos":"noun",
     "infl":"masculine, borrowed from English"
    },
    "conoscere":{
     "lemma":"conoscere",
     "en":"to know (be familiar with)",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«conoscere la forma» = knowing the shape"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"determiner",
     "infl":"feminine plural",
     "role":"«tutte le lettere» = all the letters"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è cominciato» = it began. Cominciare takes essere here: the project began by itself"
    },
    "genoma":{
     "lemma":"genoma",
     "en":"genome",
     "pos":"noun",
     "infl":"masculine singular (despite the -a)",
     "role":"all the DNA of a living thing"
    },
    "paesi":{
     "lemma":"paese",
     "en":"countries",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "tredici":{
     "lemma":"tredici",
     "en":"thirteen",
     "pos":"number"
    },
    "speso":{
     "lemma":"spendere",
     "en":"spent",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«hanno speso» = they spent"
    },
    "dollari":{
     "lemma":"dollaro",
     "en":"dollars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "costa":{
     "lemma":"costare",
     "en":"costs",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "veloce":{
     "lemma":"veloce",
     "en":"fast",
     "pos":"adjective",
     "infl":"singular"
    },
    "imparato":{
     "lemma":"imparare",
     "en":"learned",
     "pos":"verb",
     "infl":"past participle",
     "role":"«abbiamo imparato» = we have learned"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular, also for men"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«due persone qualsiasi» = any two people"
    },
    "uguale":{
     "lemma":"uguale",
     "en":"the same, equal",
     "pos":"adjective",
     "infl":"singular",
     "role":"plural: uguali"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "differenze":{
     "lemma":"differenza",
     "en":"differences",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "rendere":{
     "lemma":"rendere",
     "en":"to make (+ adjective)",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«rendere unica ogni persona» = to make every person unique"
    },
    "adesso":{
     "lemma":"adesso",
     "en":"now",
     "pos":"adverb"
    },
    "correggere":{
     "lemma":"correggere",
     "en":"to correct",
     "pos":"verb",
     "infl":"infinitive"
    },
    "crispr":{
     "lemma":"CRISPR",
     "en":"CRISPR",
     "pos":"proper noun",
     "role":"a gene-editing tool: the subject of this course. Italians say it «crisper», as in English"
    },
    "lezione":{
     "lemma":"lezione",
     "en":"lesson",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scopri":{
     "lemma":"scoprire",
     "en":"you discover",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«in questa lezione scopri…» = in this lesson you'll discover…"
    },
    "modificare":{
     "lemma":"modificare",
     "en":"to change, to edit",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«modificare il DNA» = to edit DNA"
    },
    "capire":{
     "lemma":"capire",
     "en":"to understand",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per capire» = to understand, in order to understand"
    },
    "devi":{
     "lemma":"dovere",
     "en":"you must, you need to",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«devi capire» = you need to understand"
    },
    "facciamo":{
     "lemma":"fare",
     "en":"let's do, we do",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"«facciamo un viaggio» = let's take a journey"
    },
    "zoom":{
     "lemma":"zoom",
     "en":"zoom",
     "pos":"noun",
     "infl":"masculine, from English",
     "role":"«facciamo zoom» = let's zoom in"
    },
    "copia@a5":{
     "lemma":"copia",
     "en":"copy",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«una copia dello stesso libro» = a copy of the same book"
    },
    "copia":{
     "lemma":"copiare",
     "en":"copies",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "gradino":{
     "lemma":"gradino",
     "en":"step, rung",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a step of a staircase, a rung of a ladder"
    },
    "ordine":{
     "lemma":"ordine",
     "en":"order",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il loro ordine» = their order"
    },
    "inglesi":{
     "lemma":"inglese",
     "en":"English",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«le parole inglesi» = the English words"
    },
    "dog":{
     "lemma":"DOG",
     "en":"dog",
     "pos":"English word",
     "role":"in English, «cane»"
    },
    "god":{
     "lemma":"GOD",
     "en":"god",
     "pos":"English word",
     "role":"in English, «dio»"
    },
    "stesse":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«le stesse lettere» = the same letters"
    },
    "cambia":{
     "lemma":"cambiare",
     "en":"changes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "cambiano":{
     "lemma":"cambiare",
     "en":"change",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "significato":{
     "lemma":"significato",
     "en":"meaning",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "funziona":{
     "lemma":"funzionare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non funziona bene» = it doesn't work well"
    },
    "modo":{
     "lemma":"modo",
     "en":"way",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in modo simile» = in a similar way"
    },
    "simile":{
     "lemma":"simile",
     "en":"similar",
     "pos":"adjective",
     "infl":"singular"
    },
    "cambiamento":{
     "lemma":"cambiamento",
     "en":"change",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "effetto":{
     "lemma":"effetto",
     "en":"effect",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "divide":{
     "lemma":"dividere",
     "en":"divides",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si divide» = it divides (itself)"
    },
    "perfetta":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"so much",
     "pos":"adverb",
     "role":"«ogni tanto» = now and then"
    },
    "sbagliata":{
     "lemma":"sbagliato",
     "en":"wrong",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una lettera sbagliata» = a wrong letter"
    },
    "dicono":{
     "lemma":"dire",
     "en":"say",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "diviso":{
     "lemma":"dividere",
     "en":"divided",
     "pos":"participle",
     "infl":"masculine singular",
     "role":"«è diviso in ricette» = it's divided into recipes"
    },
    "ricetta":{
     "lemma":"ricetta",
     "en":"recipe",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le ricette"
    },
    "ricette":{
     "lemma":"ricetta",
     "en":"recipes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gene":{
     "lemma":"gene",
     "en":"gene",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i geni"
    },
    "geni":{
     "lemma":"gene",
     "en":"genes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "proteina":{
     "lemma":"proteina",
     "en":"protein",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "proteine":{
     "lemma":"proteina",
     "en":"proteins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "ossigeno":{
     "lemma":"ossigeno",
     "en":"oxygen",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sangue":{
     "lemma":"sangue",
     "en":"blood",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "aiutano":{
     "lemma":"aiutare",
     "en":"help",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«ti aiutano a digerire» = they help you digest"
    },
    "digerire":{
     "lemma":"digerire",
     "en":"to digest",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "danno":{
     "lemma":"dare",
     "en":"give",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "hai":{
     "lemma":"avere",
     "en":"you have",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number",
     "role":"venti + mila"
    },
    "genitori":{
     "lemma":"genitore",
     "en":"parents",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mamma":{
     "lemma":"mamma",
     "en":"mum",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "papà":{
     "lemma":"papà",
     "en":"dad",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "malattia":{
     "lemma":"malattia",
     "en":"disease, illness",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "causare":{
     "lemma":"causare",
     "en":"to cause",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here's",
     "pos":"adverb"
    },
    "trovare":{
     "lemma":"trovare",
     "en":"to find",
     "pos":"verb",
     "infl":"infinitive"
    },
    "correggerla":{
     "lemma":"correggere + la",
     "en":"to correct it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"la = la lettera"
    },
    "sì":{
     "lemma":"sì",
     "en":"yes",
     "pos":"adverb"
    },
    "forbici":{
     "lemma":"forbice",
     "en":"scissors",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always plural, like English"
    },
    "piccolissime":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"feminine plural, -issimo = very"
    },
    "preciso":{
     "lemma":"preciso",
     "en":"exact, precise",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + il"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + la"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + le"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + il",
     "role":"«del tuo corpo» = of your body"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + lo",
     "role":"before s + consonant: «dello stesso libro»"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + la"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + le"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the, at the",
     "pos":"preposition + article",
     "infl":"a + il"
    },
    "agli":{
     "lemma":"a + gli",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"a + gli"
    },
    "ai":{
     "lemma":"a + i",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"a + i"
    },
    "dal":{
     "lemma":"da + il",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"da + il"
    },
    "dalla":{
     "lemma":"da + la",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"da + la"
    }
   },
   "phrases":[
    {
     "it":"migliaia di miliardi",
     "en":"thousands of billions (trillions)"
    },
    {
     "it":"ogni tanto",
     "en":"now and then"
    },
    {
     "it":"in modo simile",
     "en":"in a similar way"
    },
    {
     "it":"ogni volta che",
     "en":"every time"
    },
    {
     "it":"si chiama",
     "en":"is called"
    },
    {
     "it":"a occhio nudo",
     "en":"with the naked eye"
    },
    {
     "it":"in coppia",
     "en":"in pairs"
    },
    {
     "it":"un libro di istruzioni",
     "en":"an instruction book"
    },
    {
     "it":"che cosa deve fare",
     "en":"what it has to do"
    },
    {
     "it":"giorno e notte",
     "en":"day and night"
    },
    {
     "it":"una scala a chiocciola",
     "en":"a spiral staircase"
    },
    {
     "it":"la doppia elica",
     "en":"the double helix"
    },
    {
     "it":"i raggi X",
     "en":"X-rays"
    },
    {
     "it":"per molti anni",
     "en":"for many years"
    },
    {
     "it":"all'inizio del 1953",
     "en":"at the beginning of 1953"
    },
    {
     "it":"il segreto della vita",
     "en":"the secret of life"
    },
    {
     "it":"dopo tredici anni di lavoro",
     "en":"after thirteen years of work"
    },
    {
     "it":"quasi tutto",
     "en":"almost all"
    },
    {
     "it":"due persone qualsiasi",
     "en":"any two people"
    },
    {
     "it":"sono proprio queste",
     "en":"it's exactly these"
    },
    {
     "it":"ancora più grande",
     "en":"even bigger"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g07",
    "title":"Nel, della, dal: le preposizioni articolate",
    "titleEn":"Nel, della, dal: small words + the",
    "slides":[
     {"tab":"1","title":"Small word + the = one word","sub":"In, di, a, da and su join the article that follows: in + il = nel, di + la = della, da + il = dal.","columns":[{"head":"in","rows":[{"it":"in + il = {nel}"},{"it":"in + la = {nella}"},{"it":"in + le = {nelle}"}]},{"head":"di","rows":[{"it":"di + il = {del}"},{"it":"di + la = {della}"},{"it":"di + le = {delle}"}]},{"head":"a","rows":[{"it":"a + il = {al}"},{"it":"a + gli = {agli}"},{"it":"a + i = {ai}"}]},{"head":"da","rows":[{"it":"da + il = {dal}"},{"it":"da + la = {dalla}"}]}]},
     {"tab":"2","title":"In the story","examples":[{"it":"Facciamo un viaggio {nel} tuo corpo.","en":"Let's take a journey into your body.","note":"in + il"},{"it":"Su ogni gradino {della} scala ci sono due lettere.","en":"Each rung of the ladder has two letters.","note":"di + la"},{"it":"Metà {dalla} mamma e metà {dal} papà.","en":"Half from your mum and half from your dad.","note":"da + la, da + il"}],"fox":"You'll use them all day: «al bar», «nel centro», «il conto del tavolo», «vengo dal lavoro»."}
    ],
    "more":["Con usually stays apart: con il, con la.","Lo and l' join too: dello, nello, dell', nell'."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g41","title":"Il DNA, una cellula: gli articoli","titleEn":"The DNA, a cell: articles","slides":[{"tab":"Le forme","columns":[{"head":"maschile","rows":[{"it":"{il} libro → {i} libri"},{"it":"{l'}occhio → {gli} occhi"}]},{"head":"femminile","rows":[{"it":"{la} cellula → {le} cellule"},{"it":"{l'}elica → {le} eliche"}]},{"head":"un · una","rows":[{"it":"{un} gene"},{"it":"{una} ricetta"}]}]},{"tab":"Nella storia","examples":[{"it":"{Il} DNA è come {un} libro.","en":"DNA is like a book."},{"it":"Puoi avere {gli} occhi della mamma.","en":"You can have your mum's eyes."},{"it":"{Una} sola lettera sbagliata può causare {una} malattia.","en":"One single wrong letter can cause a disease."}]}]},
     "exercises":[{"id":"dk41-occhi","kind":"vocab","mode":"gap","sentence":"Hai ___ occhi della mamma.","en":"You have your mum's eyes.","answer":"gli","tags":["grammar:g41"],"hint":"Masculine plural, before a vowel.","explain":"Gli occhi."},{"id":"dk41-nucleo","kind":"build","en":"Every cell has a nucleus.","tiles":["Ogni","cellula","ha","un","nucleo"],"extra":["una","uno"],"tags":["grammar:g41"],"hint":"Nucleo is masculine.","explain":"Un nucleo."},{"id":"dk41-lettere","kind":"vocab","mode":"gap","sentence":"___ lettere sono sempre in coppia.","en":"The letters are always in pairs.","answer":"Le","tags":["grammar:g41"],"hint":"Feminine plural.","explain":"Le lettere."},{"id":"dk41-gene","kind":"vocab","mode":"gap","sentence":"Ogni ricetta si chiama ___ gene.","en":"Each recipe is called a gene.","answer":"un","tags":["grammar:g41"],"hint":"A, masculine.","explain":"Un gene."}]
    },
    {
     "grammar":{"stepId":"g02","title":"Il DNA è, la cellula ha: essere e avere","titleEn":"DNA is, the cell has: essere and avere","slides":[{"tab":"Le forme","title":"The two most useful verbs","sub":"Essere (to be) and avere (to have) are irregular: learn them by heart.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]},{"tab":"Nella storia","examples":[{"it":"Il DNA {è} come un libro di istruzioni.","en":"DNA is like a book of instructions."},{"it":"Il tuo DNA {ha} circa tre miliardi di coppie di lettere.","en":"Your DNA has about three billion pairs of letters."},{"it":"{Hai} circa ventimila geni.","en":"You have about twenty thousand genes."}],"fox":"Italian uses avere for hunger, thirst and age: ho fame, ho sete, ho vent'anni."}],"more":["È (is) has an accent; e (and) doesn't.","Ho, hai, ha, hanno start with a silent h."]},
     "exercises":[{"id":"dk2-geni","kind":"vocab","mode":"gap","sentence":"Tu ___ circa ventimila geni.","en":"You have about twenty thousand genes.","answer":"hai","tags":["grammar:g02"],"hint":"Avere, tu.","explain":"Tu hai."},{"id":"dk2-libro","kind":"vocab","mode":"gap","sentence":"Il DNA ___ come un libro di istruzioni.","en":"DNA is like a book of instructions.","answer":"è","alt":["e'"],"tags":["grammar:g02"],"hint":"Essere, lui/lei.","explain":"Il DNA è."},{"id":"dk2-lettere","kind":"build","en":"The letters are always in pairs.","tiles":["Le","lettere","sono","sempre","in","coppia"],"extra":["hanno","è"],"tags":["grammar:g02"],"hint":"Essere, loro.","explain":"Le lettere sono."},{"id":"dk2-fame","kind":"sounds","a":"Ho fame, andiamo a mangiare?","b":"Sono fame, andiamo a mangiare?","correct":0,"en":"I'm hungry, shall we go and eat?","tags":["grammar:g02"],"hint":"Hunger: essere or avere?","why":"In Italian you «have» hunger: ho fame.","explain":"Avere fame."}]
    },
    {
     "grammar":{"stepId":"g42","title":"Due metri, tre miliardi: i numeri","titleEn":"Two metres, three billion: numbers","slides":[{"tab":"I numeri","title":"Numbers you'll need","sub":"Numeri: uno, due, tre… venti, trenta, cento, mille (plural: duemila), un milione, un miliardo.","columns":[{"head":"1–10","rows":[{"it":"uno, due, tre, quattro, cinque"},{"it":"sei, sette, otto, nove, dieci"}]},{"head":"big","rows":[{"it":"cento · mille · {duemila}"},{"it":"un milione · tre {miliardi}"}]}],"examples":[{"it":"Solo {quattro} lettere: A, T, C e G.","en":"Only four letters: A, T, C and G."}]},{"tab":"Nella storia","title":"Big numbers in the story","sub":"Mille, but duemila, ventimila. Un miliardo, but tre miliardi. And the time: alle otto, sono le tre.","examples":[{"it":"Nel nucleo ci sono {46} piccoli pacchetti.","en":"In the nucleus there are 46 small packets.","note":"quarantasei"},{"it":"Hai circa {ventimila} geni.","en":"You have about twenty thousand genes."},{"it":"A che ora apre la farmacia? {Alle nove}.","en":"What time does the pharmacy open? At nine."}],"fox":"Italian writes 20.000 with a dot and 2,5 with a comma: the opposite of English."}],"more":["Months have no capital letter: aprile, maggio.","«Il primo maggio» for the first; the other days use the plain number."]},
     "exercises":[{"id":"dk42-geni","kind":"vocab","mode":"gap","sentence":"Hai circa ___ geni. (20.000)","en":"You have about twenty thousand genes.","answer":"ventimila","tags":["grammar:g42"],"hint":"Venti + mila.","explain":"Ventimila."},{"id":"dk42-lettere","kind":"vocab","mode":"recall","en":"four (A, T, C, G)","answer":"quattro","tags":["grammar:g42"],"hint":"Tre, ___, cinque.","explain":"Quattro."},{"id":"dk42-metri","kind":"build","en":"The DNA of one cell is two metres long.","tiles":["Il","DNA","di","una","cellula","è","lungo","due","metri"],"extra":["metro"],"tags":["grammar:g42"],"hint":"Two, so plural.","explain":"Due metri."},{"id":"dk42-ora","kind":"vocab","mode":"gap","sentence":"Il laboratorio apre ___ otto.","en":"The laboratory opens at eight.","answer":"alle","tags":["grammar:g42"],"hint":"At + a time.","explain":"Alle otto."}]
    },
    {
     "grammar":{"stepId":"g03","title":"Copia, porta: il presente dei verbi in -are","titleEn":"Copies, carries: the present of -are verbs","slides":[{"tab":"Le forme","title":"Drop -are and add the endings","sub":"Presente dei verbi in -are: -o, -i, -a, -iamo, -ate, -ano.","columns":[{"head":"parlare","rows":[{"left":"io","it":"parl{o}"},{"left":"tu","it":"parl{i}"},{"left":"lui/lei","it":"parl{a}"},{"left":"noi","it":"parl{iamo}"},{"left":"voi","it":"parl{ate}"},{"left":"loro","it":"parl{ano}"}]},{"head":"lavorare","rows":[{"left":"io","it":"lavor{o}"},{"left":"tu","it":"lavor{i}"},{"left":"lui/lei","it":"lavor{a}"},{"left":"noi","it":"lavor{iamo}"},{"left":"voi","it":"lavor{ate}"},{"left":"loro","it":"lavor{ano}"}]}]},{"tab":"Nella storia","examples":[{"it":"Ogni volta che una cellula si divide, {copia} tutte le lettere.","en":"Every time a cell divides, it copies all the letters."},{"it":"Alcune proteine {portano} l'ossigeno nel sangue.","en":"Some proteins carry oxygen in the blood."},{"it":"Quanto {costa}, per favore?","en":"How much does it cost, please?","note":"at the shop"}],"fox":"Cercare and pagare add an h before i: cerchi, paghiamo."}],"more":["Mangiare and cominciare don't double the i: mangi, cominci.","The loro form keeps the stress early: parlano, lavorano."]},
     "exercises":[{"id":"dk3-copia","kind":"vocab","mode":"gap","sentence":"La cellula ___ (copiare) tutte le lettere.","en":"The cell copies all the letters.","answer":"copia","tags":["grammar:g03"],"hint":"Lei form: -a.","explain":"Copia."},{"id":"dk3-portano","kind":"vocab","mode":"gap","sentence":"Alcune proteine ___ (portare) l'ossigeno nel sangue.","en":"Some proteins carry oxygen in the blood.","answer":"portano","tags":["grammar:g03"],"hint":"Loro form: -ano.","explain":"Portano."},{"id":"dk3-quanto","kind":"build","en":"How much does it cost, please?","tiles":["Quanto","costa,","per","favore?"],"extra":["costano"],"tags":["grammar:g03"],"hint":"One thing.","explain":"Quanto costa?"},{"id":"dk3-studiamo","kind":"vocab","mode":"gap","sentence":"Noi ___ (studiare) il libro della vita.","en":"We're studying the book of life.","answer":"studiamo","tags":["grammar:g03"],"hint":"Noi form: -iamo, with one i.","explain":"Studiamo."}]
    }
   ],
   "patterns":true,
   "practice1":[
    {
     "id":"d-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g07"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"d-listen-dalla",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"c5",
     "gapped":"I tuoi geni arrivano dai tuoi genitori: metà ___ mamma e metà dal papà.",
     "answer":"dalla",
     "tags":["grammar:g07","story:part3"],
     "hint":"Da + la.",
     "explain":"Dalla mamma."
    },
    {
     "id":"d-order",
     "kind":"order",
     "prompt":"Il viaggio nel corpo: metti in ordine, dal più grande al più piccolo.",
     "en":"The journey into the body: put it in order, from the biggest to the smallest.",
     "items":["il corpo","la cellula","il nucleo","i cromosomi","le lettere"],
     "tags":["story:part1"],
     "hint":"Remember the zoom.",
     "explain":""
    },
    {
     "id":"d-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"📝","en":"the recipe","answer":"la ricetta","alt":["ricetta","una ricetta"]},{"pic":"👀","en":"the eyes","answer":"gli occhi","alt":["occhi"]}],
     "tags":["vocab:ricetta","vocab:occhi"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr1a2-pat",
     "kind":"build",
     "en":"Say it: The DNA is in the nucleus of the cell.",
     "tiles":["Il","DNA","è","nel","nucleo","della","cellula"],
     "extra":["nella","del"],
     "tags":["grammar:g07"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa hai imparato di nuovo, di recente?",
    "en":"What have you learned that's new, recently?",
    "hints":["Tell us about something you learned or discovered recently: a fact, a skill, a recipe, a word. Say when, how (a book, a video, a friend) and what you thought of it. Use the passato prossimo with avere, like the scientists in the story: ho imparato, ho letto, ho scoperto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Quando","it":"di recente","en":"recently"},
     {"group":"Quando","it":"ieri","en":"yesterday"},
     {"group":"Quando","it":"la settimana scorsa","en":"last week"},
     {"group":"Quando","it":"il mese scorso","en":"last month"},
     {"group":"Quando","it":"quest'anno","en":"this year"},
     {"group":"Quando","it":"per la prima volta","en":"for the first time"},
     {"group":"Che cosa hai fatto","it":"ho imparato","en":"I learned"},
     {"group":"Che cosa hai fatto","it":"ho scoperto","en":"I discovered"},
     {"group":"Che cosa hai fatto","it":"ho letto","en":"I read"},
     {"group":"Che cosa hai fatto","it":"ho visto","en":"I saw, watched"},
     {"group":"Che cosa hai fatto","it":"ho capito","en":"I understood"},
     {"group":"Che cosa hai fatto","it":"ho provato","en":"I tried"},
     {"group":"Che cosa hai fatto","it":"ho fatto","en":"I did, made"},
     {"group":"Come","it":"un libro","en":"a book"},
     {"group":"Come","it":"un articolo","en":"an article"},
     {"group":"Come","it":"un documentario","en":"a documentary"},
     {"group":"Come","it":"un video","en":"a video"},
     {"group":"Come","it":"un corso","en":"a course"},
     {"group":"Come","it":"un amico, un'amica","en":"a friend"},
     {"group":"Com'è stato","it":"interessante","en":"interesting"},
     {"group":"Com'è stato","it":"divertente","en":"fun"},
     {"group":"Com'è stato","it":"difficile","en":"difficult"},
     {"group":"Com'è stato","it":"utile","en":"useful"},
     {"group":"Com'è stato","it":"incredibile","en":"incredible"}
    ],
    "frames":[
     {"it":"Di recente ho imparato ___.","en":"Recently I learned …","options":[["una ricetta nuova","una parola italiana","a suonare una canzone","una cosa sul DNA"]]},
     {"it":"L'ho imparato da ___.","en":"I learned it from …","options":[["un libro","un video","un amico","un'amica","un corso","un documentario"]]},
     {"it":"___ ho letto un articolo su ___.","en":"… I read an article about …","options":[["Ieri","La settimana scorsa","Il mese scorso"],["la scienza","la storia","l'Italia","il corpo umano"]]},
     {"it":"Per la prima volta ho ___.","en":"For the first time I …","options":[["fatto il pane","visto un'eclissi","provato lo yoga","scritto in italiano"]]},
     {"it":"È stato ___.","en":"It was …","options":[["interessante","divertente","difficile","utile","incredibile"]]},
     {"it":"Ho capito che ___.","en":"I understood that …","options":[["imparare è bello","il DNA è lungo due metri","posso farlo anche io"]]},
     {"it":"Ho raccontato la scoperta a ___.","en":"I told … about the discovery.","options":[["un amico","un'amica","mia madre","mio padre","un collega"]]},
     {"it":"Adesso voglio imparare ___.","en":"Now I want to learn …","options":[["di più","un'altra lingua","a cucinare","a disegnare"]]}
    ],
    "starter":"Di recente ho imparato…",
    "blocks":[
     {"type":"words","id":"d-yours-words"},
     {"type":"exercise","ex":{"id":"d-yours-order","kind":"build","en":"DNA is like an instruction book.","tiles":["Il","DNA","è","come","un","libro","di","istruzioni"],"extra":["sono"],"tags":["vocab:libro"],"hint":"Il DNA è…","explain":""}},
     {"type":"exercise","ex":{"id":"d-yours-gene","kind":"vocab","mode":"gap","sentence":"Un gene è come una ___: spiega alla cellula come fare una proteina.","en":"A gene is like a recipe: it tells the cell how to make a protein.","answer":"ricetta","choices":["ricetta","lettera","cellula"],"tags":["vocab:ricetta"],"hint":"","explain":""}}
    ],
    "minWords":20,
    "lessonWords":["imparato","scoperto","letto","visto","capito","provato","fatto","libro","articolo","video","corso","amico","amica","prima","volta","interessante","scoperta"],
    "example":"Di recente ho imparato una cosa incredibile: il DNA di una sola cellula è lungo circa due metri! L'ho letto in un articolo la settimana scorsa. Poi ho visto un documentario su Rosalind Franklin e ho capito quanto è stato importante il suo lavoro. È stato molto interessante, e adesso voglio imparare di più.",
    "speaking":{
     "prompt":"Racconta a voce: che cosa hai imparato di nuovo, di recente?",
     "en":"Say it out loud: what have you learned that's new, recently?"
    }
   },
   "funFact":{
    "title":"Il modello del DNA",
    "titleEn":"The DNA Model",
    "fact":"Nel 1953 due scienziati, James Watson e Francis Crick, hanno scoperto la forma del DNA: una doppia elica. Hanno usato anche il lavoro importante di altri scienziati. Poi hanno costruito un modello per mostrare che il DNA è come una scala attorcigliata. Questa è una ricostruzione del loro famoso modello, che ha cambiato il nostro modo di capire la vita.",
    "factEn":"In 1953 two scientists, James Watson and Francis Crick, discovered the shape of DNA: a double helix. They also built on important work by other scientists. Then they built a model to show that DNA is like a twisted ladder. This is a reconstruction of their famous model, which changed the way we understand life.",
    "imageId":"dna-model-photo",
    "sourceIds":["nobel-1962","kcl-photo51"],
    "kind":"artifact",
    "tags":["science"]
   },
   "atlas":{
    "topic":"Scienza e scoperte",
    "place":"Dentro ogni cellula",
    "era":"1953"
   },
   "images":[
    {
     "id":"rosalind-franklin",
     "src":"images/4a5134abd119.avif",
     "title":"File:Rosalind Franklin.jpg",
     "creator":"MRC Laboratory of Molecular Biology",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Black and white photo of Rosalind Franklin, a young woman with short dark hair, looking down into a microscope",
     "caption":"Rosalind Franklin, 1955.",
     "ratio":0.8322683706070287
    },
    {
     "id":"miescher",
     "src":"images/066d314705ca.jpg",
     "title":"File:Friedrich Miescher.jpg",
     "creator":"Unknown photographer (Commons credit: copied from PBS NOVA)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Old black and white portrait of Friedrich Miescher, a man with a beard and a dark jacket",
     "caption":"Friedrich Miescher.",
     "ratio":0.7309833024118738
    },
    {
     "id":"crick-sketch",
     "src":"images/60d1030afee2.avif",
     "title":"File:Pencil sketch of the DNA double helix by Francis Crick Wellcome L0051225.jpg",
     "creator":"Wellcome Collection",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Pencil_sketch_of_the_DNA_double_helix_by_Francis_Crick_Wellcome_L0051225.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A pencil drawing of two spiral strands twisting around each other, with small labels and arrows",
     "caption":"Crick's sketch of the helix.",
     "ratio":0.7836734693877551
    },
    {
     "id":"strawberry-dna",
     "src":"images/c1b26b89792f.avif",
     "title":"File:DNA of a strawberry.jpg",
     "creator":"Lexonthewolf",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A hand holding a dropper lifts a pink, sticky strand of strawberry mash out of a metal kitchen strainer",
     "caption":"Strawberry DNA.",
     "ratio":0.75
    },
    {
     "id":"dna-base",
     "src":"images/cfce5591d6c3.avif",
     "title":"File:Template from Crick and Watson’s DNA molecular model, 1953. (9660573227).jpg",
     "creator":"Science Museum, London / Science and Society Picture Library",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A flat metal plate cut into the shape of a molecule, with a big handwritten «A» and small numbers, attached to thin brass rods",
     "caption":"A base «A» from the 1953 model.",
     "ratio":1.2873326467559216
    },
    {
     "id":"helix-ai",
     "src":"images/470e322e5a02.avif",
     "title":"DNA double helix (illustration)",
     "creator":"Luca, made with AI",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A glowing pink and blue double helix, shiny like glass, floating on a dark background with soft points of light",
     "caption":"Illustration: the double helix (AI).",
     "ratio":0.7840909090909091
    },
    {
     "id":"dna-helix",
     "src":"images/492090f2b3d7.avif",
     "title":"A blue DNA double helix",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A blue DNA double helix: two twisted strands joined by rungs",
     "caption":"La doppia elica del DNA.",
     "ratio":1.6
    },
    {
     "id":"dna-model-photo",
     "src":"images/a019f0e37e7a.avif",
     "title":"A DNA model in a museum case",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A tall ball-and-stick model of the DNA double helix in a glass museum case",
     "caption":"Un modello del DNA.",
     "ratio":0.8269018743109151
    }
   ],
   "sources":[
    {
     "id":"medline-gene",
     "label":"MedlinePlus Genetics (U.S. National Library of Medicine), «What is a gene?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/gene/",
     "note":"Genes are made of DNA and act as instructions to make proteins; humans have between 20,000 and 25,000 genes; every person has two copies of each gene, one from each parent."
    },
    {
     "id":"medline-dna",
     "label":"MedlinePlus Genetics (U.S. National Library of Medicine), «What is DNA?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/dna/",
     "note":"DNA is mostly in the cell nucleus; four bases, A, G, C and T; A pairs with T and C with G; about 3 billion bases; the double helix is like a ladder."
    },
    {
     "id":"medline-chromosomes",
     "label":"MedlinePlus Genetics, «How many chromosomes do people have?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/howmanychromosomes/",
     "note":"Humans normally have 23 pairs of chromosomes, 46 in total."
    },
    {
     "id":"bianconi",
     "label":"E. Bianconi et al., «An estimation of the number of cells in the human body», Annals of Human Biology (2013)",
     "url":"https://pubmed.ncbi.nlm.nih.gov/23829164/",
     "note":"About 3.72 × 10¹³ cells, that is, tens of thousands of billions."
    },
    {
     "id":"genome-variation",
     "label":"National Human Genome Research Institute (genome.gov), «Human Genomic Variation»",
     "url":"https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genomic-variation",
     "note":"Any two people's genomes are, on average, about 99.6% identical."
    },
    {
     "id":"amnh-chimp",
     "label":"American Museum of Natural History, «DNA: Comparing Humans and Chimps»",
     "url":"https://www.amnh.org/exhibitions/permanent/human-origins/understanding-our-past/dna-comparing-humans-and-chimps",
     "note":"Humans and chimps share 98.8 percent of their DNA."
    },
    {
     "id":"genome-mouse",
     "label":"National Human Genome Research Institute (genome.gov), «Why Mouse Matters»",
     "url":"https://www.genome.gov/10001345/importance-of-mouse-genome",
     "note":"On average, the protein-coding regions of the mouse and human genomes are 85 percent identical."
    },
    {
     "id":"imascientist-length",
     "label":"I'm a Scientist, «How long is DNA?»",
     "url":"https://archive.imascientist.org.uk/genetics21-zone/question/how-long-is-dna/index.html",
     "note":"Scientists answer that the DNA of one cell, stretched out, measures about two metres."
    },
    {
     "id":"scientist-miescher",
     "label":"The Scientist, «The discovery of DNA, circa 1869»",
     "url":"https://www.the-scientist.com/the-discovery-of-dna-circa-1869-44591",
     "note":"The young Swiss doctor Friedrich Miescher worked in a medieval castle in Tübingen owned by the university; he isolated white blood cells from pus on surgical bandages."
    },
    {
     "id":"tuebingen-museum",
     "official":true,
     "label":"Museum der Universität Tübingen, «The discovery of nucleic acid»",
     "url":"https://www.unimuseum.uni-tuebingen.de/en/exhibitions/visit-the-mut-exhibitions/castle-laboratory/the-discovery-of-nucleic-acid",
     "note":"In 1869, in the castle laboratory, Miescher found a new substance in white blood cells from used bandages collected at the Tübingen hospital, and named it after the nucleus."
    },
    {
     "id":"kcl-photo51",
     "official":true,
     "label":"King's College London, «The story behind Photograph 51»",
     "url":"https://www.kcl.ac.uk/the-story-behind-photograph-51",
     "note":"Taken in May 1952 by Rosalind Franklin and her PhD student Raymond Gosling; a helix produces a cross-shaped pattern; Wilkins showed it to Watson in January 1953 and Franklin was unaware; papers in Nature on 25 April 1953."
    },
    {
     "id":"yourgenome-franklin",
     "label":"YourGenome (Wellcome Connecting Science), «Giants in genomics: Rosalind Franklin»",
     "url":"https://yourgenome.org/theme/giants-in-genomics-rosalind-franklin",
     "note":"Franklin died in April 1958, aged 37; the 1962 Nobel Prize went to Watson, Crick and Wilkins and could not be awarded posthumously."
    },
    {
     "id":"nobel-1962",
     "official":true,
     "label":"NobelPrize.org, «The Nobel Prize in Physiology or Medicine 1962»",
     "url":"https://www.nobelprize.org/prizes/medicine/1962/summary",
     "note":"Awarded to Francis Crick, James Watson and Maurice Wilkins for their discoveries concerning the molecular structure of nucleic acids."
    },
    {
     "id":"wiki-eagle",
     "label":"Wikipedia, «The Eagle, Cambridge»",
     "url":"https://en.wikipedia.org/wiki/The_Eagle,_Cambridge",
     "note":"On 28 February 1953 Crick announced in the pub that he and Watson had «discovered the secret of life», according to Watson's book The Double Helix; a plaque by the entrance commemorates it."
    },
    {
     "id":"nhgri-2003",
     "official":true,
     "label":"National Human Genome Research Institute, «International Consortium Completes Human Genome Project» (14 April 2003)",
     "url":"https://www.genome.gov/11006929/2003-release-international-consortium-completes-hgp",
     "note":"Launched in 1990, completed in April 2003; 20 centres in six countries; about 3 billion DNA letters; cost $2.7 billion (FY 1991 dollars)."
    },
    {
     "id":"nhgri-diversity",
     "official":true,
     "label":"National Human Genome Research Institute, «Diversity in Genomic Research»",
     "url":"https://www.genome.gov/about-genomics/fact-sheets/Diversity-in-Genomic-Research",
     "note":"Human genomes are more than 99.9% identical among people."
    },
    {
     "id":"fyr-strawberry",
     "label":"FYR Classroom, «Activity Six: Extract DNA from Strawberries»",
     "url":"https://fyrclassroom.org/fyr-at-home/activity-6-strawberry-dna.html",
     "note":"Strawberries have eight copies of each chromosome; dish soap breaks the cell membranes, salt helps the DNA clump, and cold alcohol makes it rise as cloudy clumps."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/dna@A1",
   "lessonKey":"crispr/dna",
   "level":"A1",
   "minutes":15,
   "title":"Il libro della vita",
   "titleEn":"The Book of Life",
   "plainKickers":true,
   "labels":{
    "hook":"Dentro le tue cellule",
    "practice1":"Pattern",
    "practice2":"Ripasso: il libro della vita"
   },
   "hook":{
    "question":"Quante lettere ha l'alfabeto del DNA?",
    "en":"How many letters are in the DNA alphabet?",
    "prediction":{
     "options":[{"it":"Quattro","en":"Four"},{"it":"Ventuno","en":"Twenty-one"},{"it":"Mille","en":"A thousand"}],
     "answer":"Four: A, T, C and G. Everything in your body is written with just those four letters."
    },
    "imageId":"helix-ai",
    "imageIds":[],
    "intro":{
     "it":"Ciao! Oggi andiamo dentro il corpo, fino al DNA.",
     "en":"Hi! Today we're going inside the body, all the way to DNA."
    },
    "warmup":[
     {"it":"il corpo","en":"body"},
     {"it":"la cellula","en":"cell"},
     {"it":"il libro","en":"book"},
     {"it":"la lettera","en":"letter"},
     {"it":"la ricetta","en":"recipe"}
    ]
   },
   "fox":{
    "practice":{
     "expression":"thinking",
     "text":"This story hides patterns everywhere. Here's one to catch!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"No worries about the slips: I saved them so you can have another go right here."
    },
    "end":{
     "expression":"wink",
     "text":"One last thing for your Discoveries!"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · un viaggio",
     "title":"Viaggio nel corpo",
     "titleEn":"A journey into your body",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"In questa lezione scopri CRISPR e come si cambia il DNA. Ma per capire CRISPR, prima devi capire il DNA.","en":"In this lesson you'll learn about CRISPR and DNA editing. But to understand CRISPR, you first need to understand DNA."},{"id":"a1","it":"Facciamo un viaggio nel corpo!","en":"Let's take a journey into the body!"},{"id":"a1b","it":"Andiamo dentro!","en":"Let's go inside!"},{"id":"e2","it":"Guardiamo più da vicino.","en":"Let's zoom in."}]},{"type":"zoom","id":"z-body","title":{"it":"Viaggio dentro il corpo","en":"A journey into the body"},"prompt":"Zoom in, un passo alla volta.","en":"Zoom in, one step at a time","levels":[{"label":"il corpo","labelEn":"the body","art":"body","it":"Il corpo ha tante cellule.","en":"Your body is made of tiny pieces called cells: thousands of billions of them."},{"label":"la cellula","labelEn":"the cell","art":"cell","it":"Una cellula è molto piccola.","en":"One cell is too small to see."},{"label":"il nucleo","labelEn":"the nucleus","art":"nucleus","it":"Al centro c'è il nucleo.","en":"In the middle of the cell there's a small room, the nucleus. It's the cell's control room."},{"label":"i cromosomi","labelEn":"the chromosomes","art":"chromosome","it":"Nel nucleo ci sono 46 cromosomi.","en":"Inside the nucleus there are 46 small packets, the chromosomes: long threads of DNA, wound up tightly like wool on a ball."},{"label":"il DNA","labelEn":"DNA","art":"helix","it":"Il DNA è come una scala.","en":"Up close, the thread looks like a twisted ladder."},{"label":"le lettere","labelEn":"the letters","art":"letters","it":"Ecco le lettere!","en":"On each rung there are letters."}]},{"type":"p","sentences":[{"id":"a2","it":"Il DNA {è} come un libro.","en":"DNA is like a book."},{"id":"e3","it":"È un libro di istruzioni per il tuo corpo.","en":"It's a book of instructions for your body."},{"id":"a3","it":"Quasi ogni cellula {ha} una copia del libro.","en":"Almost every cell has a copy of the book."},{"id":"a4","it":"Il libro {è} molto piccolo, ma è molto lungo.","en":"The book is very small, but it's very long."}]},{"type":"reveal","id":"r-length","q":"Il DNA di una cellula: quanto è lungo?","en":"If you unroll the DNA of one cell, how long is it?","options":[{"it":"Due millimetri","en":"Two millimetres"},{"it":"Due centimetri","en":"Two centimetres"},{"it":"Due metri","en":"Two metres","correct":true}],"reveal":{"it":"Due metri!","en":"About two metres, folded into something you can't even see!","sourceId":"imascientist-length"}},{"type":"useful","id":"u-lungo","lead":{"it":"Due metri? Davvero?","en":"Two metres? Really?"},"it":"Davvero? Non ci credo!","en":"Really? I don't believe it!","when":"When a friend tells you something surprising."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'alfabeto",
     "title":"Quattro lettere",
     "titleEn":"Four letters",
     "blocks":[{"type":"image","imageId":"dna-helix","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b0","it":"Il DNA ha un alfabeto molto semplice.","en":"DNA has a very simple alphabet."},{"id":"b1","it":"Il libro {ha} solo quattro lettere: A, T, C e G.","en":"The book has only four letters: A, T, C and G."},{"id":"b1b","it":"Le lettere sono sempre in coppia:","en":"The letters always come in pairs:"},{"id":"b2","it":"A va con T. C va con G.","en":"A goes with T. C goes with G."}]},{"type":"basepair","id":"bp-strand","prompt":"Completa il secondo filamento.","en":"Complete the second strand: tap the right letters.","strand":"ATGC","explain":{"it":"Sì! A con T, C con G.","en":"A with T, C with G."}},{"type":"p","sentences":[{"id":"e6","it":"Il tuo DNA ha circa tre miliardi di coppie di queste lettere.","en":"Your DNA contains about three billion pairs of these letters."},{"id":"b3","it":"L'ordine {è} molto importante.","en":"The order is very important."},{"id":"e7","it":"Pensa alle parole inglesi DOG e GOD.","en":"Think about the English words DOG and GOD.","gap":{"id":"gp-crispr-dna-A1","answer":"alle","options":["alle","agli","ai"]}},{"id":"b4","it":"Le lettere {sono} le stesse.","en":"The letters are the same."},{"id":"b5","it":"Ma il significato {è} diverso!","en":"But the meaning is different!"}]},{"type":"exercise","ex":{"id":"d-choose-lettere","kind":"vocab","mode":"gap","sentence":"Il libro ha solo quattro ___: A, T, C e G.","en":"The book has only four letters: A, T, C and G.","answer":"lettere","choices":["ricette","lettere","cellule"],"tags":["vocab:lettera"],"hint":"A, T, C and G are…","explain":""}},{"type":"p","sentences":[{"id":"e8","it":"Il DNA funziona in modo simile: l'ordine delle lettere dà istruzioni al tuo corpo.","en":"DNA works in a similar way: the order of its letters gives instructions to your body."},{"id":"b6","it":"Una piccola differenza {è} importante.","en":"A small difference is important."},{"id":"e9","it":"Ogni volta che una cellula si divide, copia tutte le lettere. Ogni tanto una lettera è sbagliata.","en":"Every time a cell divides, it copies all the letters. Now and then, one letter is wrong."}]},{"type":"fox","line":{"expression":"thinking","text":"DOG, GOD: three letters, two very different meanings. Now imagine three billion of them."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le ricette",
     "title":"I geni: le ricette",
     "titleEn":"Genes: the recipes",
     "blocks":[{"type":"p","sentences":[{"id":"c0","it":"Che cosa dicono le lettere?","en":"What do the letters say?"},{"id":"e10","it":"Il libro è diviso in ricette.","en":"The book is divided into recipes."},{"id":"c1","it":"Ogni ricetta {è} un gene.","en":"Each recipe is a gene."},{"id":"e11","it":"Un gene dice alla cellula come fare una piccola macchina: una proteina. Alcune proteine portano l'ossigeno nel sangue, altre danno il colore agli occhi e ai capelli.","en":"A gene tells the cell how to make a small machine, a protein. Some proteins carry oxygen in your blood, others give colour to your eyes and hair."},{"id":"c2","it":"Tu {hai} circa ventimila geni!","en":"You have about twenty thousand genes!"}]},{"type":"match","id":"m-share","prompt":"Quanto sei simile a…?","en":"How similar are you to…?","pairs":[{"pic":"🧑","a":"un'altra persona","aEn":"another person","b":"99,6%"},{"pic":"🐒","a":"uno scimpanzé","aEn":"a chimpanzee","b":"98,8%"},{"pic":"🐭","a":"un topo","aEn":"a mouse","b":"85%"}],"done":{"it":"Siamo tutti molto simili!","en":"We are all very similar!","sourceId":"genome-variation"}},{"type":"p","sentences":[{"id":"c2b","it":"I geni arrivano dai genitori.","en":"Genes come from your parents."},{"id":"e12","it":"Metà dalla mamma e metà dal papà.","en":"Half from your mum and half from your dad."},{"id":"c3","it":"Hai gli occhi della mamma?","en":"Do you have your mum's eyes?"},{"id":"c4","it":"O il sorriso del papà?","en":"Or your dad's smile?"}]},{"type":"useful","id":"u-somigli","it":"Somigli molto a tua madre!","en":"You look a lot like your mother!","when":"Looking at a friend's family photos."},{"type":"p","sentences":[{"id":"e13","it":"A volte un gene ha una lettera sbagliata, e la ricetta non funziona bene. Una sola lettera sbagliata può causare una malattia.","en":"Sometimes a gene has a wrong letter, and the recipe doesn't work well. One wrong letter can cause a disease."},{"id":"c5","it":"Possiamo correggere la lettera?","en":"Can we correct the letter?"},{"id":"e14","it":"Sì, con CRISPR: delle forbici piccolissime che trovano un punto preciso nel DNA e lo cambiano.","en":"Yes, with CRISPR: a pair of tiny scissors that can find an exact spot in DNA and change it."},{"id":"c6","it":"Lo scopri nella prossima lezione!","en":"You'll find out in the next lesson!"}]},{"type":"fox","line":{"expression":"curious","text":"Twenty thousand recipes, and one typo can spoil the dish!"}}]
    }
   ],
   "annotations":{
    "diverso":{
     "lemma":"diverso",
     "en":"different",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "differenza":{
     "lemma":"differenza",
     "en":"difference",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "arrivano":{
     "lemma":"arrivare",
     "en":"come, arrive",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«arrivano dai genitori» = they come from your parents"
    },
    "andiamo":{
     "lemma":"andare",
     "en":"let's go",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "dentro":{
     "lemma":"dentro",
     "en":"inside",
     "pos":"adverb"
    },
    "sempre":{
     "lemma":"sempre",
     "en":"always",
     "pos":"adverb"
    },
    "corpo":{
     "lemma":"corpo",
     "en":"body",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "cellule":{
     "lemma":"cellula",
     "en":"cells",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "cellula":{
     "lemma":"cellula",
     "en":"cell",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "piccola":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine",
     "role":"said «di-enne-a»"
    },
    "libro":{
     "lemma":"libro",
     "en":"book",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "lettere":{
     "lemma":"lettera",
     "en":"letters",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billion",
     "pos":"number",
     "infl":"masculine plural",
     "role":"«tre miliardi» = three billion"
    },
    "lungo":{
     "lemma":"lungo",
     "en":"long",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "metri":{
     "lemma":"metro",
     "en":"metres",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "davvero":{
     "lemma":"davvero",
     "en":"really",
     "pos":"adverb"
    },
    "credo":{
     "lemma":"credere",
     "en":"believe",
     "pos":"verb",
     "infl":"presente, 1st person singular",
     "role":"«non ci credo» = I don't believe it"
    },
    "friedrich":{
     "lemma":"Friedrich",
     "en":"Friedrich",
     "pos":"proper noun"
    },
    "miescher":{
     "lemma":"Miescher",
     "en":"Miescher",
     "pos":"proper noun"
    },
    "medico":{
     "lemma":"medico",
     "en":"doctor",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "svizzero":{
     "lemma":"svizzero",
     "en":"Swiss",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nome":{
     "lemma":"nome",
     "en":"name",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "nucleina":{
     "lemma":"nucleina",
     "en":"nuclein",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"from «nucleo», the nucleus"
    },
    "rosalind":{
     "lemma":"Rosalind",
     "en":"Rosalind",
     "pos":"proper noun"
    },
    "franklin":{
     "lemma":"Franklin",
     "en":"Franklin",
     "pos":"proper noun"
    },
    "scienziata":{
     "lemma":"scienziato",
     "en":"scientist",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "foto":{
     "lemma":"foto",
     "en":"photo",
     "pos":"noun",
     "infl":"feminine, does not change in the plural"
    },
    "x":{
     "lemma":"x",
     "en":"X",
     "pos":"noun",
     "role":"the letter X, said «ics»"
    },
    "watson":{
     "lemma":"Watson",
     "en":"Watson",
     "pos":"proper noun"
    },
    "crick":{
     "lemma":"Crick",
     "en":"Crick",
     "pos":"proper noun"
    },
    "modello":{
     "lemma":"modello",
     "en":"model",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "alto":{
     "lemma":"alto",
     "en":"tall, high",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "vogliono":{
     "lemma":"volere",
     "en":"want",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "finito":{
     "lemma":"finire",
     "en":"finished",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "unica":{
     "lemma":"unico",
     "en":"unique",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "scala":{
     "lemma":"scala",
     "en":"staircase, ladder",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "londra":{
     "lemma":"Londra",
     "en":"London",
     "pos":"proper noun"
    },
    "siamo":{
     "lemma":"essere",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"«siamo a Londra» = we are in London"
    },
    "comincia":{
     "lemma":"cominciare",
     "en":"begins",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "dice":{
     "lemma":"dire",
     "en":"says, tells",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "nucleo":{
     "lemma":"nucleo",
     "en":"nucleus",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piccole":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "veloce":{
     "lemma":"veloce",
     "en":"fast",
     "pos":"adjective",
     "infl":"singular"
    },
    "costa":{
     "lemma":"costare",
     "en":"costs",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "persone":{
     "lemma":"persona",
     "en":"people",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "stesso":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«lo stesso DNA» = the same DNA"
    },
    "differenze":{
     "lemma":"differenza",
     "en":"differences",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "importanti":{
     "lemma":"importante",
     "en":"important",
     "pos":"adjective",
     "infl":"plural"
    },
    "possiamo":{
     "lemma":"potere",
     "en":"can",
     "pos":"verb",
     "infl":"presente, 1st person plural"
    },
    "correggere":{
     "lemma":"correggere",
     "en":"to correct",
     "pos":"verb",
     "infl":"infinitive"
    },
    "mostrare":{
     "lemma":"mostrare",
     "en":"to show",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per mostrare» = to show"
    },
    "attorcigliata":{
     "lemma":"attorcigliato",
     "en":"twisted",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una scala attorcigliata» = a twisted ladder"
    },
    "ricostruzione":{
     "lemma":"ricostruzione",
     "en":"reconstruction",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "cambiato":{
     "lemma":"cambiare",
     "en":"changed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha cambiato» = (it) changed"
    },
    "scoprono":{
     "lemma":"scoprire",
     "en":"they discover",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tuo":{
     "lemma":"tuo",
     "en":"your",
     "pos":"possessive",
     "infl":"masculine singular",
     "role":"«il tuo corpo» = your body"
    },
    "istruzioni":{
     "lemma":"istruzione",
     "en":"instructions",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«un libro di istruzioni» = an instruction book"
    },
    "alfabeto":{
     "lemma":"alfabeto",
     "en":"alphabet",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "c":{
     "lemma":"C",
     "en":"C",
     "pos":"letter",
     "role":"in DNA: citosina (cytosine)"
    },
    "g":{
     "lemma":"G",
     "en":"G",
     "pos":"letter",
     "role":"in DNA: guanina (guanine)"
    },
    "t":{
     "lemma":"T",
     "en":"T",
     "pos":"letter",
     "role":"in DNA: timina (thymine)"
    },
    "molecola":{
     "lemma":"molecola",
     "en":"molecule",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "filamenti":{
     "lemma":"filamento",
     "en":"strands",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«due filamenti» = two strands"
    },
    "coppie":{
     "lemma":"coppia",
     "en":"pairs",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«in coppia» = in pairs"
    },
    "contato":{
     "lemma":"contare",
     "en":"counted",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno contato» = they have counted (passato prossimo with avere)"
    },
    "srotoli":{
     "lemma":"srotolare",
     "en":"unroll",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«se srotoli» = if you unroll"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola cellula» = a single cell"
    },
    "abbiamo":{
     "lemma":"avere",
     "en":"we have",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"here the auxiliary: «abbiamo scoperto» = we discovered"
    },
    "scoperto":{
     "lemma":"scoprire",
     "en":"discovered",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«abbiamo scoperto» = we discovered"
    },
    "castello":{
     "lemma":"castello",
     "en":"castle",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "tubinga":{
     "lemma":"Tubinga",
     "en":"Tübingen",
     "pos":"proper noun",
     "role":"a university town in south-west Germany"
    },
    "sostanza":{
     "lemma":"sostanza",
     "en":"substance",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "forma":{
     "lemma":"forma",
     "en":"shape",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "studente":{
     "lemma":"studente",
     "en":"student",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"feminine: la studentessa"
    },
    "raymond":{
     "lemma":"Raymond",
     "en":"Raymond",
     "pos":"proper noun"
    },
    "gosling":{
     "lemma":"Gosling",
     "en":"Gosling",
     "pos":"proper noun",
     "role":"Raymond Gosling, Franklin's PhD student"
    },
    "raggi":{
     "lemma":"raggio",
     "en":"rays",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«i raggi X» = X-rays"
    },
    "rivelato":{
     "lemma":"rivelare",
     "en":"revealed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha rivelato» = it revealed"
    },
    "segreto":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il segreto della vita» = the secret of life"
    },
    "chiocciola":{
     "lemma":"chiocciola",
     "en":"snail",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«a chiocciola» = spiral (like a snail's shell). It's also the name of the @ sign!"
    },
    "collega":{
     "lemma":"collega",
     "en":"colleague",
     "pos":"noun",
     "infl":"masculine or feminine singular",
     "role":"il collega, la collega"
    },
    "maurice":{
     "lemma":"Maurice",
     "en":"Maurice",
     "pos":"proper noun",
     "role":"Maurice Wilkins, physicist, born in New Zealand, who worked in London"
    },
    "wilkins":{
     "lemma":"Wilkins",
     "en":"Wilkins",
     "pos":"proper noun"
    },
    "mostrato":{
     "lemma":"mostrare",
     "en":"showed",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha mostrato la foto a Watson» = he showed the photo to Watson"
    },
    "james":{
     "lemma":"James",
     "en":"James",
     "pos":"proper noun",
     "role":"James Watson, American biologist"
    },
    "francis":{
     "lemma":"Francis",
     "en":"Francis",
     "pos":"proper noun",
     "role":"Francis Crick, British biologist (1916–2004)"
    },
    "metallo":{
     "lemma":"metallo",
     "en":"metal",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«di metallo» = made of metal"
    },
    "elica":{
     "lemma":"elica",
     "en":"helix, spiral; also propeller",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«la doppia elica» = the double helix"
    },
    "rivista":{
     "lemma":"rivista",
     "en":"magazine, journal",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "nature":{
     "lemma":"Nature",
     "en":"Nature",
     "pos":"proper noun",
     "role":"a British science journal, founded in 1869"
    },
    "cambridge":{
     "lemma":"Cambridge",
     "en":"Cambridge",
     "pos":"proper noun"
    },
    "pub":{
     "lemma":"pub",
     "en":"pub",
     "pos":"noun",
     "infl":"masculine, borrowed from English"
    },
    "conoscere":{
     "lemma":"conoscere",
     "en":"to know (be familiar with)",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«conoscere la forma» = knowing the shape"
    },
    "volevano":{
     "lemma":"volere",
     "en":"wanted",
     "pos":"verb",
     "infl":"imperfetto, 3rd person plural"
    },
    "tutte":{
     "lemma":"tutto",
     "en":"all",
     "pos":"determiner",
     "infl":"feminine plural",
     "role":"«tutte le lettere» = all the letters"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è cominciato» = it began. Cominciare takes essere here: the project began by itself"
    },
    "genoma":{
     "lemma":"genoma",
     "en":"genome",
     "pos":"noun",
     "infl":"masculine singular (despite the -a)",
     "role":"all the DNA of a living thing"
    },
    "paesi":{
     "lemma":"paese",
     "en":"countries",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "tredici":{
     "lemma":"tredici",
     "en":"thirteen",
     "pos":"number"
    },
    "speso":{
     "lemma":"spendere",
     "en":"spent",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«hanno speso» = they spent"
    },
    "dollari":{
     "lemma":"dollaro",
     "en":"dollars",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "imparato":{
     "lemma":"imparare",
     "en":"learned",
     "pos":"verb",
     "infl":"past participle",
     "role":"«abbiamo imparato» = we have learned"
    },
    "persona":{
     "lemma":"persona",
     "en":"person",
     "pos":"noun",
     "infl":"feminine singular, also for men"
    },
    "qualsiasi":{
     "lemma":"qualsiasi",
     "en":"any",
     "pos":"adjective",
     "infl":"invariable",
     "role":"«due persone qualsiasi» = any two people"
    },
    "uguale":{
     "lemma":"uguale",
     "en":"the same, equal",
     "pos":"adjective",
     "infl":"singular",
     "role":"plural: uguali"
    },
    "rendere":{
     "lemma":"rendere",
     "en":"to make (+ adjective)",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«rendere unica ogni persona» = to make every person unique"
    },
    "adesso":{
     "lemma":"adesso",
     "en":"now",
     "pos":"adverb"
    },
    "crispr":{
     "lemma":"CRISPR",
     "en":"CRISPR",
     "pos":"proper noun",
     "role":"a gene-editing tool: the subject of this course. Italians say it «crisper», as in English"
    },
    "lezione":{
     "lemma":"lezione",
     "en":"lesson",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scopri":{
     "lemma":"scoprire",
     "en":"you discover",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«in questa lezione scopri…» = in this lesson you'll discover…"
    },
    "modificare":{
     "lemma":"modificare",
     "en":"to change, to edit",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«modificare il DNA» = to edit DNA"
    },
    "capire":{
     "lemma":"capire",
     "en":"to understand",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«per capire» = to understand, in order to understand"
    },
    "devi":{
     "lemma":"dovere",
     "en":"you must, you need to",
     "pos":"verb",
     "infl":"presente, 2nd person singular",
     "role":"«devi capire» = you need to understand"
    },
    "facciamo":{
     "lemma":"fare",
     "en":"let's do, we do",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"«facciamo un viaggio» = let's take a journey"
    },
    "zoom":{
     "lemma":"zoom",
     "en":"zoom",
     "pos":"noun",
     "infl":"masculine, from English",
     "role":"«facciamo zoom» = let's zoom in"
    },
    "copia":{
     "lemma":"copiare",
     "en":"copies",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "gradino":{
     "lemma":"gradino",
     "en":"step, rung",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"a step of a staircase, a rung of a ladder"
    },
    "ordine":{
     "lemma":"ordine",
     "en":"order",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il loro ordine» = their order"
    },
    "inglesi":{
     "lemma":"inglese",
     "en":"English",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«le parole inglesi» = the English words"
    },
    "dog":{
     "lemma":"DOG",
     "en":"dog",
     "pos":"English word",
     "role":"in English, «cane»"
    },
    "god":{
     "lemma":"GOD",
     "en":"god",
     "pos":"English word",
     "role":"in English, «dio»"
    },
    "stesse":{
     "lemma":"stesso",
     "en":"same",
     "pos":"adjective",
     "infl":"feminine plural",
     "role":"«le stesse lettere» = the same letters"
    },
    "cambia":{
     "lemma":"cambiare",
     "en":"changes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "cambiano":{
     "lemma":"cambiare",
     "en":"change",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "significato":{
     "lemma":"significato",
     "en":"meaning",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "funziona":{
     "lemma":"funzionare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«non funziona bene» = it doesn't work well"
    },
    "modo":{
     "lemma":"modo",
     "en":"way",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«in modo simile» = in a similar way"
    },
    "simile":{
     "lemma":"simile",
     "en":"similar",
     "pos":"adjective",
     "infl":"singular"
    },
    "cambiamento":{
     "lemma":"cambiamento",
     "en":"change",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "effetto":{
     "lemma":"effetto",
     "en":"effect",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "divide":{
     "lemma":"dividere",
     "en":"divides",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«si divide» = it divides (itself)"
    },
    "perfetta":{
     "lemma":"perfetto",
     "en":"perfect",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "tanto":{
     "lemma":"tanto",
     "en":"so much",
     "pos":"adverb",
     "role":"«ogni tanto» = now and then"
    },
    "sbagliata":{
     "lemma":"sbagliato",
     "en":"wrong",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una lettera sbagliata» = a wrong letter"
    },
    "dicono":{
     "lemma":"dire",
     "en":"say",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "diviso":{
     "lemma":"dividere",
     "en":"divided",
     "pos":"participle",
     "infl":"masculine singular",
     "role":"«è diviso in ricette» = it's divided into recipes"
    },
    "ricetta":{
     "lemma":"ricetta",
     "en":"recipe",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le ricette"
    },
    "ricette":{
     "lemma":"ricetta",
     "en":"recipes",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "gene":{
     "lemma":"gene",
     "en":"gene",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i geni"
    },
    "geni":{
     "lemma":"gene",
     "en":"genes",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "macchina":{
     "lemma":"macchina",
     "en":"machine",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"also: car"
    },
    "proteina":{
     "lemma":"proteina",
     "en":"protein",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "proteine":{
     "lemma":"proteina",
     "en":"proteins",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "ossigeno":{
     "lemma":"ossigeno",
     "en":"oxygen",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sangue":{
     "lemma":"sangue",
     "en":"blood",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "aiutano":{
     "lemma":"aiutare",
     "en":"help",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«ti aiutano a digerire» = they help you digest"
    },
    "digerire":{
     "lemma":"digerire",
     "en":"to digest",
     "pos":"verb",
     "infl":"infinitive"
    },
    "cibo":{
     "lemma":"cibo",
     "en":"food",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "danno":{
     "lemma":"dare",
     "en":"give",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "colore":{
     "lemma":"colore",
     "en":"colour",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "hai":{
     "lemma":"avere",
     "en":"you have",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "ventimila":{
     "lemma":"ventimila",
     "en":"twenty thousand",
     "pos":"number",
     "role":"venti + mila"
    },
    "genitori":{
     "lemma":"genitore",
     "en":"parents",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "mamma":{
     "lemma":"mamma",
     "en":"mum",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "papà":{
     "lemma":"papà",
     "en":"dad",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "malattia":{
     "lemma":"malattia",
     "en":"disease, illness",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "causare":{
     "lemma":"causare",
     "en":"to cause",
     "pos":"verb",
     "infl":"infinitive"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here's",
     "pos":"adverb"
    },
    "trovare":{
     "lemma":"trovare",
     "en":"to find",
     "pos":"verb",
     "infl":"infinitive"
    },
    "correggerla":{
     "lemma":"correggere + la",
     "en":"to correct it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"la = la lettera"
    },
    "sì":{
     "lemma":"sì",
     "en":"yes",
     "pos":"adverb"
    },
    "forbici":{
     "lemma":"forbice",
     "en":"scissors",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always plural, like English"
    },
    "piccolissime":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"feminine plural, -issimo = very"
    },
    "preciso":{
     "lemma":"preciso",
     "en":"exact, precise",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "nel":{
     "lemma":"in + il",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + il"
    },
    "nella":{
     "lemma":"in + la",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + la"
    },
    "nelle":{
     "lemma":"in + le",
     "en":"in the",
     "pos":"preposition + article",
     "infl":"in + le"
    },
    "del":{
     "lemma":"di + il",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + il",
     "role":"«del tuo corpo» = of your body"
    },
    "dello":{
     "lemma":"di + lo",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + lo",
     "role":"before s + consonant: «dello stesso libro»"
    },
    "della":{
     "lemma":"di + la",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + la"
    },
    "delle":{
     "lemma":"di + le",
     "en":"of the",
     "pos":"preposition + article",
     "infl":"di + le"
    },
    "al":{
     "lemma":"a + il",
     "en":"to the, at the",
     "pos":"preposition + article",
     "infl":"a + il"
    },
    "agli":{
     "lemma":"a + gli",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"a + gli"
    },
    "ai":{
     "lemma":"a + i",
     "en":"to the",
     "pos":"preposition + article",
     "infl":"a + i"
    },
    "dal":{
     "lemma":"da + il",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"da + il"
    },
    "dalla":{
     "lemma":"da + la",
     "en":"from the",
     "pos":"preposition + article",
     "infl":"da + la"
    }
   },
   "phrases":[
    {
     "it":"come un libro",
     "en":"like a book"
    },
    {
     "it":"le stesse",
     "en":"the same"
    },
    {
     "it":"non ci credo",
     "en":"I don't believe it"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g02",
    "title":"Il DNA è, il libro ha: essere e avere",
    "titleEn":"DNA is, the book has: essere and avere",
    "slides":[
     {"tab":"1","title":"The two most useful verbs","sub":"Essere = to be. Avere = to have. Learn them by heart.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]},
     {"tab":"2","title":"In the story","examples":[{"it":"Il DNA {è} come un libro.","en":"DNA is like a book."},{"it":"Il libro {ha} solo quattro lettere.","en":"The book has only four letters."},{"it":"Tu {hai} circa ventimila geni!","en":"You have about twenty thousand genes!"}],"fox":"Introduce yourself: «Sono Marco, ho trent'anni.» In Italian you «have» your age."}
    ],
    "more":["È (is) has an accent; e (and) doesn't.","The h in ho, hai, ha, hanno is silent."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g41","title":"Il DNA, una cellula: gli articoli","titleEn":"The DNA, a cell: articles","slides":[{"tab":"Le forme","columns":[{"head":"maschile","rows":[{"it":"{il} libro → {i} libri"},{"it":"{l'}occhio → {gli} occhi"}]},{"head":"femminile","rows":[{"it":"{la} cellula → {le} cellule"},{"it":"{l'}elica → {le} eliche"}]},{"head":"un · una","rows":[{"it":"{un} gene"},{"it":"{una} ricetta"}]}]},{"tab":"Nella storia","examples":[{"it":"{Il} DNA è come {un} libro.","en":"DNA is like a book."},{"it":"Hai {gli} occhi della mamma?","en":"Do you have your mum's eyes?"},{"it":"{Una} cellula è molto piccola.","en":"A cell is very small."}]}]},
     "exercises":[{"id":"dk-libro","kind":"vocab","mode":"gap","sentence":"Il DNA è come ___ libro.","en":"DNA is like a book.","answer":"un","tags":["grammar:g41"],"hint":"A, masculine.","explain":"Un libro."},{"id":"dk-cellula","kind":"vocab","mode":"gap","sentence":"___ cellula è molto piccola.","en":"A cell is very small.","answer":"Una","tags":["grammar:g41"],"hint":"A, feminine.","explain":"Una cellula."},{"id":"dk-occhi","kind":"vocab","mode":"gap","sentence":"Hai ___ occhi della mamma?","en":"Do you have your mum's eyes?","answer":"gli","tags":["grammar:g41"],"hint":"Plural, before a vowel.","explain":"Gli occhi."}]
    },
    {
     "grammar":{"stepId":"g42","title":"Quattro lettere, due metri: i numeri","titleEn":"Four letters, two metres: numbers","slides":[{"title":"Numbers","tab":"1","sub":"uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci… cento, mille, un milione, un miliardo.","columns":[{"head":"1–5","rows":[{"it":"uno · due · tre"},{"it":"quattro · cinque"}]},{"head":"6–10","rows":[{"it":"sei · sette · otto"},{"it":"nove · dieci"}]},{"head":"big","rows":[{"it":"cento · mille"},{"it":"tre {miliardi}"}]}]},{"title":"In the story","tab":"2","examples":[{"it":"Il libro ha solo {quattro} lettere.","en":"The book has only four letters."},{"it":"Il DNA di una cellula è lungo {due} metri.","en":"The DNA of one cell is two metres long."},{"it":"Tu hai circa {ventimila} geni!","en":"You have about twenty thousand genes!","note":"venti + mila"}],"fox":"In a shop: «Quanto costa?» «Due euro.»"}],"more":["Mille → duemila (one thousand → two thousand).","Un milione, due milioni; un miliardo, tre miliardi."]},
     "exercises":[{"id":"dk-quattro","kind":"vocab","mode":"recall","en":"four","answer":"quattro","tags":["grammar:g42"],"hint":"A, T, C, G: how many letters?","explain":"Quattro."},{"id":"dk-due","kind":"vocab","mode":"gap","sentence":"Il DNA di una cellula è lungo ___ metri. (2)","en":"The DNA of one cell is two metres long.","answer":"due","tags":["grammar:g42"],"hint":"Uno, ___, tre.","explain":"Due."},{"id":"dk-geni","kind":"vocab","mode":"gap","sentence":"Tu hai circa ___ geni! (20.000)","en":"You have about twenty thousand genes!","answer":"ventimila","tags":["grammar:g42"],"hint":"Venti + mila.","explain":"Ventimila."}]
    },
    {
     "grammar":{"stepId":"g08","title":"Nel nucleo c'è il DNA: c'è e ci sono","titleEn":"In the nucleus there's DNA: there is, there are","slides":[{"title":"C'è + one thing, ci sono + many","tab":"1","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"two or more","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Al centro {c'è} il nucleo.","en":"In the middle there is the nucleus."},{"it":"Nella cellula {c'è} un nucleo.","en":"In the cell there is a nucleus."}]},{"title":"Many things","tab":"2","examples":[{"it":"Nel nucleo {ci sono} 46 cromosomi.","en":"In the nucleus there are 46 chromosomes."},{"it":"Nel DNA {ci sono} quattro lettere.","en":"In DNA there are four letters."}],"fox":"Lost? «C'è una farmacia qui vicino?» Is there a pharmacy near here?"}],"more":["Non c'è = there isn't.","C'è? = is there?"]},
     "exercises":[{"id":"dk8-dna","kind":"vocab","mode":"gap","sentence":"Al centro ___ il nucleo.","en":"In the middle there is the nucleus.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One thing.","explain":"C'è il nucleo."},{"id":"dk8-lettere","kind":"vocab","mode":"gap","sentence":"Nel nucleo ___ 46 cromosomi.","en":"In the nucleus there are 46 chromosomes.","answer":"ci sono","tags":["grammar:g08"],"hint":"Many things.","explain":"Ci sono."},{"id":"dk8-nucleo","kind":"build","en":"In the cell there is a nucleus.","tiles":["Nella","cellula","c'è","un","nucleo"],"extra":["ci sono"],"tags":["grammar:g08"],"hint":"One nucleus.","explain":"C'è un nucleo."}]
    }
   ],
   "patterns":true,
   "practice1":[
    {
     "id":"d-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g02"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"d-order",
     "kind":"order",
     "prompt":"Il viaggio nel corpo: dal grande al piccolo.",
     "en":"The journey into the body: from big to small.",
     "items":["il corpo","la cellula","il nucleo","il DNA","le lettere"],
     "tags":["story:part1"],
     "hint":"Remember the zoom: from big to small.",
     "explain":""
    },
    {
     "id":"d-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"📖","en":"the book","answer":"il libro","alt":["libro"]},{"pic":"📝","en":"the recipe","answer":"la ricetta","alt":["ricetta"]},{"pic":"✌️","en":"two","answer":"due"}],
     "tags":["vocab:libro","vocab:ricetta","vocab:due"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr1a1-pat",
     "kind":"build",
     "en":"Say it: The book has four letters.",
     "tiles":["Il","libro","ha","quattro","lettere"],
     "extra":["è"],
     "tags":["grammar:g02"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "blocks":[
     {"type":"words","id":"d1-yours-words"},
     {"type":"exercise","ex":{"id":"d1-yours-order","kind":"build","en":"DNA is like a book.","tiles":["Il","DNA","è","come","un","libro"],"extra":["sono"],"tags":["vocab:libro"],"hint":"Il DNA è…","explain":""}},
     {"type":"exercise","ex":{"id":"d1-yours-lettere","kind":"vocab","mode":"gap","sentence":"A, T, C e G sono le quattro ___ del DNA.","en":"A, T, C and G are the four letters of DNA.","answer":"lettere","choices":["lettere","ricette","cellule"],"tags":["vocab:lettere"],"hint":"","explain":""}}
    ],
    "prompt":"Chi sei?",
    "en":"Who are you?",
    "hints":["Introduce yourself in short sentences, with «sono» (I am) and «ho» (I have), like in the story: sono Anna, ho 25 anni, ho un cane.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi sono","it":"sono","en":"I am"},
     {"group":"Chi sono","it":"ho","en":"I have"},
     {"group":"Chi sono","it":"anni","en":"years (old)"},
     {"group":"Chi sono","it":"studente","en":"student (m)"},
     {"group":"Chi sono","it":"studentessa","en":"student (f)"},
     {"group":"Famiglia","it":"un fratello","en":"a brother"},
     {"group":"Famiglia","it":"una sorella","en":"a sister"},
     {"group":"Famiglia","it":"un cane","en":"a dog"},
     {"group":"Famiglia","it":"un gatto","en":"a cat"},
     {"group":"Com'è","it":"alto","en":"tall (m)"},
     {"group":"Com'è","it":"alta","en":"tall (f)"},
     {"group":"Com'è","it":"simpatico","en":"nice (m)"},
     {"group":"Com'è","it":"simpatica","en":"nice (f)"}
    ],
    "frames":[
     {"it":"Ciao! Sono ___.","en":"Hi! I'm …","options":[["Anna","Marco","Sara","Luca"]]},
     {"it":"___ ___ anni.","en":"… … years old.","options":[["!Ho|I'm","Sono|I'm","Ha|I'm"],["venti","trenta","quaranta","cinquanta"]],"why":["in Italian you «have» your years: ho venti anni."]},
     {"it":"Sono ___.","en":"I'm a …","options":[["studente","studentessa","medico","insegnante","ingegnere"]]},
     {"it":"Ho ___.","en":"I have …","options":[["un fratello","una sorella","un cane","un gatto"]]},
     {"it":"Mio fratello ___ gli occhi azzurri.","en":"My brother … blue eyes.","options":[["!ha|has","è|has","hanno|has"]],"ask":["avere"],"why":["lui: ha."]},
     {"it":"I miei genitori ___ di Roma.","en":"My parents … from Rome.","options":[["!sono|are","è|are","siamo|are"]],"ask":["essere"],"why":["loro: sono."]}
    ],
    "starter":"Ciao! Sono…",
    "minWords":12,
    "lessonWords":["sono","ho","anni","fratello","sorella","cane","gatto","corpo","libro"],
    "example":"Ciao! Sono Anna. Ho trent'anni e sono medico. Ho una sorella e un gatto. Il mio DNA è unico, come me!",
    "speaking":{
     "prompt":"Presentati a voce.",
     "en":"Introduce yourself out loud."
    }
   },
   "funFact":{
    "title":"Il modello del DNA",
    "titleEn":"The DNA Model",
    "fact":"Nel 1953 due scienziati, James Watson e Francis Crick, scoprono la forma del DNA: una doppia elica. È come una scala. Costruiscono un modello. Questa è una copia del loro modello famoso.",
    "factEn":"In 1953 two scientists, James Watson and Francis Crick, discover the shape of DNA: a double helix. It's like a ladder. They build a model. This is a copy of their famous model.",
    "imageId":"dna-model-photo",
    "sourceIds":["nobel-1962","kcl-photo51"],
    "kind":"artifact",
    "tags":["science"]
   },
   "atlas":{
    "topic":"Scienza e scoperte",
    "place":"Dentro ogni cellula",
    "era":"1953"
   },
   "images":[
    {
     "id":"rosalind-franklin",
     "src":"images/4a5134abd119.avif",
     "title":"File:Rosalind Franklin.jpg",
     "creator":"MRC Laboratory of Molecular Biology",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Black and white photo of Rosalind Franklin, a young woman with short dark hair, looking down into a microscope",
     "caption":"Rosalind Franklin, 1955.",
     "ratio":0.8322683706070287
    },
    {
     "id":"miescher",
     "src":"images/066d314705ca.jpg",
     "title":"File:Friedrich Miescher.jpg",
     "creator":"Unknown photographer (Commons credit: copied from PBS NOVA)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Old black and white portrait of Friedrich Miescher, a man with a beard and a dark jacket",
     "caption":"Friedrich Miescher.",
     "ratio":0.7309833024118738
    },
    {
     "id":"crick-sketch",
     "src":"images/60d1030afee2.avif",
     "title":"File:Pencil sketch of the DNA double helix by Francis Crick Wellcome L0051225.jpg",
     "creator":"Wellcome Collection",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Pencil_sketch_of_the_DNA_double_helix_by_Francis_Crick_Wellcome_L0051225.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A pencil drawing of two spiral strands twisting around each other, with small labels and arrows",
     "caption":"Crick's sketch of the helix.",
     "ratio":0.7836734693877551
    },
    {
     "id":"strawberry-dna",
     "src":"images/c1b26b89792f.avif",
     "title":"File:DNA of a strawberry.jpg",
     "creator":"Lexonthewolf",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg",
     "license":"CC BY 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by/4.0",
     "modified":false,
     "alt":"A hand holding a dropper lifts a pink, sticky strand of strawberry mash out of a metal kitchen strainer",
     "caption":"Strawberry DNA.",
     "ratio":0.75
    },
    {
     "id":"dna-base",
     "src":"images/cfce5591d6c3.avif",
     "title":"File:Template from Crick and Watson’s DNA molecular model, 1953. (9660573227).jpg",
     "creator":"Science Museum, London / Science and Society Picture Library",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":false,
     "alt":"A flat metal plate cut into the shape of a molecule, with a big handwritten «A» and small numbers, attached to thin brass rods",
     "caption":"A base «A» from the 1953 model.",
     "ratio":1.2873326467559216
    },
    {
     "id":"helix-ai",
     "src":"images/470e322e5a02.avif",
     "title":"DNA double helix (illustration)",
     "creator":"Luca, made with AI",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "illustration":true,
     "alt":"A glowing pink and blue double helix, shiny like glass, floating on a dark background with soft points of light",
     "caption":"Illustration: the double helix (AI).",
     "ratio":0.7840909090909091
    },
    {
     "id":"dna-helix",
     "src":"images/492090f2b3d7.avif",
     "title":"A blue DNA double helix",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A blue DNA double helix: two twisted strands joined by rungs",
     "caption":"La doppia elica del DNA.",
     "ratio":1.6
    },
    {
     "id":"dna-model-photo",
     "src":"images/a019f0e37e7a.avif",
     "title":"A DNA model in a museum case",
     "creator":"",
     "sourceUrl":"",
     "license":"",
     "licenseUrl":"",
     "modified":false,
     "sourcePending":true,
     "alt":"A tall ball-and-stick model of the DNA double helix in a glass museum case",
     "caption":"Un modello del DNA.",
     "ratio":0.8269018743109151
    }
   ],
   "sources":[
    {
     "id":"medline-gene",
     "label":"MedlinePlus Genetics (U.S. National Library of Medicine), «What is a gene?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/gene/",
     "note":"Genes are made of DNA and act as instructions to make proteins; humans have between 20,000 and 25,000 genes; every person has two copies of each gene, one from each parent."
    },
    {
     "id":"medline-dna",
     "label":"MedlinePlus Genetics (U.S. National Library of Medicine), «What is DNA?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/dna/",
     "note":"DNA is mostly in the cell nucleus; four bases, A, G, C and T; A pairs with T and C with G; about 3 billion bases; the double helix is like a ladder."
    },
    {
     "id":"medline-chromosomes",
     "label":"MedlinePlus Genetics, «How many chromosomes do people have?»",
     "url":"https://medlineplus.gov/genetics/understanding/basics/howmanychromosomes/",
     "note":"Humans normally have 23 pairs of chromosomes, 46 in total."
    },
    {
     "id":"bianconi",
     "label":"E. Bianconi et al., «An estimation of the number of cells in the human body», Annals of Human Biology (2013)",
     "url":"https://pubmed.ncbi.nlm.nih.gov/23829164/",
     "note":"About 3.72 × 10¹³ cells, that is, tens of thousands of billions."
    },
    {
     "id":"genome-variation",
     "label":"National Human Genome Research Institute (genome.gov), «Human Genomic Variation»",
     "url":"https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genomic-variation",
     "note":"Any two people's genomes are, on average, about 99.6% identical."
    },
    {
     "id":"amnh-chimp",
     "label":"American Museum of Natural History, «DNA: Comparing Humans and Chimps»",
     "url":"https://www.amnh.org/exhibitions/permanent/human-origins/understanding-our-past/dna-comparing-humans-and-chimps",
     "note":"Humans and chimps share 98.8 percent of their DNA."
    },
    {
     "id":"genome-mouse",
     "label":"National Human Genome Research Institute (genome.gov), «Why Mouse Matters»",
     "url":"https://www.genome.gov/10001345/importance-of-mouse-genome",
     "note":"On average, the protein-coding regions of the mouse and human genomes are 85 percent identical."
    },
    {
     "id":"imascientist-length",
     "label":"I'm a Scientist, «How long is DNA?»",
     "url":"https://archive.imascientist.org.uk/genetics21-zone/question/how-long-is-dna/index.html",
     "note":"Scientists answer that the DNA of one cell, stretched out, measures about two metres."
    },
    {
     "id":"scientist-miescher",
     "label":"The Scientist, «The discovery of DNA, circa 1869»",
     "url":"https://www.the-scientist.com/the-discovery-of-dna-circa-1869-44591",
     "note":"The young Swiss doctor Friedrich Miescher worked in a medieval castle in Tübingen owned by the university; he isolated white blood cells from pus on surgical bandages."
    },
    {
     "id":"tuebingen-museum",
     "official":true,
     "label":"Museum der Universität Tübingen, «The discovery of nucleic acid»",
     "url":"https://www.unimuseum.uni-tuebingen.de/en/exhibitions/visit-the-mut-exhibitions/castle-laboratory/the-discovery-of-nucleic-acid",
     "note":"In 1869, in the castle laboratory, Miescher found a new substance in white blood cells from used bandages collected at the Tübingen hospital, and named it after the nucleus."
    },
    {
     "id":"kcl-photo51",
     "official":true,
     "label":"King's College London, «The story behind Photograph 51»",
     "url":"https://www.kcl.ac.uk/the-story-behind-photograph-51",
     "note":"Taken in May 1952 by Rosalind Franklin and her PhD student Raymond Gosling; a helix produces a cross-shaped pattern; Wilkins showed it to Watson in January 1953 and Franklin was unaware; papers in Nature on 25 April 1953."
    },
    {
     "id":"yourgenome-franklin",
     "label":"YourGenome (Wellcome Connecting Science), «Giants in genomics: Rosalind Franklin»",
     "url":"https://yourgenome.org/theme/giants-in-genomics-rosalind-franklin",
     "note":"Franklin died in April 1958, aged 37; the 1962 Nobel Prize went to Watson, Crick and Wilkins and could not be awarded posthumously."
    },
    {
     "id":"nobel-1962",
     "official":true,
     "label":"NobelPrize.org, «The Nobel Prize in Physiology or Medicine 1962»",
     "url":"https://www.nobelprize.org/prizes/medicine/1962/summary",
     "note":"Awarded to Francis Crick, James Watson and Maurice Wilkins for their discoveries concerning the molecular structure of nucleic acids."
    },
    {
     "id":"wiki-eagle",
     "label":"Wikipedia, «The Eagle, Cambridge»",
     "url":"https://en.wikipedia.org/wiki/The_Eagle,_Cambridge",
     "note":"On 28 February 1953 Crick announced in the pub that he and Watson had «discovered the secret of life», according to Watson's book The Double Helix; a plaque by the entrance commemorates it."
    },
    {
     "id":"nhgri-2003",
     "official":true,
     "label":"National Human Genome Research Institute, «International Consortium Completes Human Genome Project» (14 April 2003)",
     "url":"https://www.genome.gov/11006929/2003-release-international-consortium-completes-hgp",
     "note":"Launched in 1990, completed in April 2003; 20 centres in six countries; about 3 billion DNA letters; cost $2.7 billion (FY 1991 dollars)."
    },
    {
     "id":"nhgri-diversity",
     "official":true,
     "label":"National Human Genome Research Institute, «Diversity in Genomic Research»",
     "url":"https://www.genome.gov/about-genomics/fact-sheets/Diversity-in-Genomic-Research",
     "note":"Human genomes are more than 99.9% identical among people."
    },
    {
     "id":"fyr-strawberry",
     "label":"FYR Classroom, «Activity Six: Extract DNA from Strawberries»",
     "url":"https://fyrclassroom.org/fyr-at-home/activity-6-strawberry-dna.html",
     "note":"Strawberries have eight copies of each chromosome; dish soap breaks the cell membranes, salt helps the DNA clump, and cold alcohol makes it rise as cloudy clumps."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "batteri":{
  "journey":{
   "id":"crispr/batteri@A2",
   "lessonKey":"crispr/batteri",
   "level":"A2",
   "minutes":20,
   "title":"Le forbici dei batteri",
   "titleEn":"The Bacteria's Scissors",
   "plainKickers":true,
   "labels":{
    "hook":"Una guerra nello yogurt",
    "practice1":"Pattern",
    "practice2":"Ripasso: le forbici dei batteri"
   },
   "hook":{
    "question":"Un virus attacca un batterio. Come fa il batterio a difendersi?",
    "en":"A virus attacks a bacterium. How does the bacterium defend itself?",
    "prediction":{
     "options":[{"it":"Ha una memoria: tiene un pezzo del DNA del virus","en":"It has a memory: it keeps a piece of the virus's DNA"},{"it":"Mangia il virus","en":"It eats the virus"},{"it":"Si nasconde sottoterra","en":"It hides underground"}],
     "answer":"With a memory: it keeps a piece of the virus's DNA, like a wanted poster, and cuts the virus up if it comes back. This trick is where CRISPR comes from."
    },
    "imageId":"batteri-yogurt",
    "imageIds":["batteri-yogurt","batteri-sem"],
    "intro":{
     "it":"Psst! Nello yogurt c'è una guerra segreta. Da questa guerra arriva CRISPR.",
     "en":"Psst! There's a secret war going on in yogurt. CRISPR comes from this war."
    },
    "warmup":[
     {"it":"la guerra","en":"war"},
     {"it":"il nemico","en":"enemy"},
     {"it":"il muro","en":"wall"},
     {"it":"la foto","en":"photo, poster"},
     {"it":"le forbici","en":"scissors"}
    ]
   },
   "fox":{
    "practice":{
     "expression":"thinking",
     "text":"A new pattern for your wall!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Your misses are up on the wall. Try them again here."
    },
    "end":{
     "expression":"wink",
     "text":"One last find for your Discoveries: a word with teeth."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Nello yogurt",
     "title":"Una guerra invisibile",
     "titleEn":"An invisible war",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"CRISPR è nato in un posto sorprendente: dentro i batteri.","en":"CRISPR was born in a surprising place: inside bacteria."},{"id":"a2","it":"I batteri sono esseri viventi piccolissimi, fatti di una sola cellula.","en":"Bacteria are tiny living things, made of just one cell."},{"id":"a3","it":"Alcuni batteri ci fanno ammalare, ma molti ci aiutano.","en":"Some bacteria make us ill, but many help us."},{"id":"a4","it":"Vivono nel nostro intestino, e trasformano il latte in yogurt.","en":"They live in our gut, and they turn milk into yogurt."}]},{"type":"fox","line":{"expression":"wink","text":"Next time you eat a yogurt, say grazie."}},{"type":"p","sentences":[{"id":"a5","it":"Ma anche i batteri hanno un nemico: i virus.","en":"But bacteria have an enemy too: viruses."},{"id":"a6","it":"Guarda questa foto vera, fatta con un microscopio.","en":"Look at this real photo, taken with a microscope."}]},{"type":"findit","id":"f-phages","imageId":"batteri-phages","prompt":"Tocca la foto.","en":"Tap the photo.","targets":[{"id":"batterio","it":"il batterio","en":"the bacterium","clue":"It's the big shape on the right.","success":{"it":"Ecco il batterio!","en":"Here's the bacterium!"},"box":[44,6,56,92]},{"id":"virus","it":"un virus","en":"a virus","clue":"Look for a round head with a thin tail, on the left.","success":{"it":"Ecco il nemico!","en":"Here's the enemy!"},"box":[11,2,33,94]}]},{"type":"p","sentences":[{"id":"a7","it":"Un virus entra in un batterio e lo trasforma in una fabbrica di virus.","en":"A virus gets inside a bacterium and turns it into a virus factory."},{"id":"a8","it":"Il batterio fa tante copie del virus, e alla fine scoppia.","en":"The bacterium makes lots of copies of the virus, and in the end it bursts."}]},{"type":"truefalse","id":"tf-war","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Quando un batterio scoppia, escono tre virus.","en":"When a bacterium bursts, three viruses come out.","answer":false,"why":{"it":"Fino a trecento!","en":"Up to three hundred!"},"sourceId":"britannica-lytic"},{"it":"Sulla Terra ci sono più virus che stelle in tutto l'universo.","en":"There are more viruses on Earth than stars in the whole universe.","answer":true,"why":{"it":"E di molto!","en":"By far!"},"sourceId":"scientist-ocean-viruses"}]},{"type":"useful","id":"u-paura","it":"Che paura!","en":"How scary!","when":"When something frightens you, or almost did."},{"type":"p","sentences":[{"id":"a9","it":"Questa guerra dura da miliardi di anni.","en":"This war has been going on for billions of years."},{"id":"a10","it":"Ma alcuni batteri {hanno imparato} a difendersi.","en":"But some bacteria have learned to fight back."}]}]
    },
    {
     "id":"part2",
     "kicker":"Sul muro",
     "title":"Le foto segnaletiche",
     "titleEn":"Wanted posters",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"L'arma segreta dei batteri è una specie di memoria.","en":"The bacteria's secret weapon is a kind of memory."},{"id":"b2","it":"Per capirla, gli scienziati {hanno lavorato} circa vent'anni.","en":"Scientists worked for about twenty years to understand it."}]},{"type":"p","sentences":[{"id":"b3","it":"Un giorno un virus {ha attaccato} un batterio, ma il batterio {ha vinto}.","en":"One day a virus attacked a bacterium, but the bacterium won."},{"id":"b4","it":"{Ha tenuto} un piccolo pezzo del DNA del virus dentro il suo DNA.","en":"It kept a little piece of the virus's DNA inside its own DNA."},{"id":"b5","it":"È come la foto segnaletica di un ricercato, sul muro della polizia.","en":"It's like a wanted man's mugshot, on the police station wall."}]},{"type":"exercise","ex":{"id":"b-choose-muro","kind":"vocab","mode":"gap","sentence":"Il batterio mette la foto del virus sul ___.","en":"The bacterium puts the virus's photo on the wall.","answer":"muro","choices":["muro","latte","nemico"],"tags":["vocab:muro"],"hint":"","explain":""}},{"type":"p","sentences":[{"id":"b6","it":"Se il virus torna, il batterio lo riconosce subito.","en":"If the virus comes back, the bacterium recognises it right away."},{"id":"b7","it":"Poi dà una copia di ogni foto a una proteina speciale, che funziona come delle forbici.","en":"Then it gives a copy of each poster to a special protein that works like scissors."},{"id":"b8","it":"Le forbici cercano in tutta la cellula e tagliano i virus delle foto.","en":"The scissors search the whole cell and cut the viruses on the posters."},{"id":"b9","it":"Così il virus non può fare male al batterio.","en":"So the virus can't harm the bacterium."}]},{"type":"posters","id":"p-ricercati","wall":["red","blue"],"viruses":["gold","red","green","blue","gold","red"],"done":{"it":"Il batterio è salvo!","en":"The bacterium is safe!","sourceId":"barrangou-2007"}},{"type":"p","sentences":[{"id":"b10","it":"Questo trucco piace molto a chi fa lo yogurt, perché i virus possono rovinare lo yogurt.","en":"Yogurt makers love this trick, because viruses can ruin yogurt."}]},{"type":"decide","id":"dc-yogurt","title":{"it":"Tu fai lo yogurt","en":"You make yogurt"},"prompt":"Tu fai lo yogurt. Che cosa fai?","en":"You make yogurt. What do you do?","rounds":[{"q":"Quali batteri scegli?","en":"Which bacteria do you choose?","options":[{"it":"Batteri con poche foto","en":"Bacteria with few posters"},{"it":"Batteri con tante foto","en":"Bacteria with lots of posters","real":true}],"real":{"it":"Dal 2007 alcuni produttori di yogurt e formaggio scelgono batteri con tante foto.","en":"Since 2007 some yogurt and cheese makers have chosen bacteria with lots of posters.","sourceId":"scientist-yogurt-crispr"}},{"q":"Come trovano questi batteri?","en":"How do they find these bacteria?","options":[{"it":"Cambiano il loro DNA in laboratorio.","en":"They change their DNA in a lab."},{"it":"Danno i virus ai batteri e tengono quelli che vincono.","en":"They give viruses to the bacteria and keep the ones that win.","real":true}],"real":{"it":"Nessuno cambia il DNA: i batteri imparano da soli.","en":"Nobody changes the DNA: the bacteria learn on their own.","sourceId":"soci-gene-genius"}}]}]
    },
    {
     "id":"part3",
     "kicker":"In laboratorio",
     "title":"Gli scienziati prendono le forbici",
     "titleEn":"Scientists borrow the scissors",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Gli scienziati hanno guardato le forbici dei batteri e hanno avuto un'idea.","en":"Scientists looked at the bacteria's scissors and had an idea."},{"id":"c2","it":"Nel 2012 due scienziate, Jennifer Doudna ed Emmanuelle Charpentier, {hanno trovato} il modo.","en":"In 2012 two scientists, Jennifer Doudna and Emmanuelle Charpentier, found the way."},{"id":"c3","it":"{Hanno dato} alle forbici una foto nuova: non un virus, ma un pezzo di DNA scelto da loro.","en":"They gave the scissors a new poster: not a virus, but a piece of DNA they chose."}]},{"type":"p","sentences":[{"id":"c4","it":"Oggi gli scienziati usano queste forbici per cambiare il DNA di piante, animali e cellule umane.","en":"Today scientists use these scissors to change the DNA of plants, animals and human cells."},{"id":"c5","it":"E i medici le stanno provando contro alcune malattie.","en":"And doctors are testing them against some illnesses."},{"id":"c6","it":"Nel 2020 le due scienziate {hanno vinto} il Premio Nobel per la chimica.","en":"In 2020 the two scientists won the Nobel Prize in Chemistry."},{"id":"c7","it":"E tutto è cominciato con una passeggiata a Porto Rico, nel 2011.","en":"And it all began with a walk in Puerto Rico, in 2011."}]},{"type":"useful","id":"u-passi","it":"Facciamo due passi?","en":"Shall we go for a little walk?","when":"Inviting a friend for a short walk."},{"type":"fox","line":{"expression":"curious","text":"So, CRISPR? Tiny, smart scissors, copied from bacteria, that edit DNA."}},{"type":"p","sentences":[{"id":"c8","it":"Non male, per degli esseri così piccoli!","en":"Not bad, for such tiny living things!"},{"id":"c9","it":"Nella prossima lezione scopri come funzionano queste forbici, passo dopo passo.","en":"In the next lesson you'll find out how these scissors work, step by step."}]},{"type":"more","id":"more-scienziate","label":"Vuoi saperne di più? Le due scienziate","en":"Want to know more? The two scientists","blocks":[{"type":"image","imageId":"batteri-scienziate","float":"right","size":"small"},{"type":"p","sentences":[{"id":"d1","it":"Emmanuelle Charpentier è francese. {Ha studiato} un batterio che può causare infezioni alla gola.","en":"Emmanuelle Charpentier is French. She studied a bacterium that can cause throat infections."},{"id":"d2","it":"Jennifer Doudna è americana. {Ha studiato} l'RNA, un cugino stretto del DNA.","en":"Jennifer Doudna is American. She studied RNA, a close cousin of DNA."},{"id":"d3","it":"Si sono conosciute per caso a un congresso a San Juan, Porto Rico, nel 2011.","en":"They met by chance at a conference in San Juan, Puerto Rico, in 2011."},{"id":"d4","it":"Il giorno dopo {hanno fatto} una passeggiata per le vecchie strade della città, e {hanno deciso} di lavorare insieme.","en":"The next day they walked through the old streets of the city and decided to work together."},{"id":"d5","it":"Un anno dopo {hanno presentato} le forbici nuove.","en":"A year later they presented the new scissors."},{"id":"d6","it":"Nel 2020 sono diventate le prime due donne a vincere insieme il Premio Nobel per la chimica.","en":"In 2020 they became the first two women to win the Nobel Prize in Chemistry together, with no men in the group."}]}]}]
    }
   ],
   "annotations":{
    "crispr":{
     "lemma":"CRISPR",
     "en":"CRISPR",
     "pos":"proper noun",
     "role":"a gene-editing tool: the subject of this course. Italians say it «crisper», as in English"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«è nato» = it was born (nascere takes essere)"
    },
    "posto":{
     "lemma":"posto",
     "en":"place",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sorprendente":{
     "lemma":"sorprendente",
     "en":"surprising",
     "pos":"adjective",
     "infl":"singular"
    },
    "batteri":{
     "lemma":"batterio",
     "en":"bacteria",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "batterio":{
     "lemma":"batterio",
     "en":"bacterium",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i batteri"
    },
    "virus":{
     "lemma":"virus",
     "en":"virus, viruses",
     "pos":"noun",
     "infl":"masculine, does not change in the plural",
     "role":"«il virus, i virus»"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine, an abbreviation",
     "role":"say it «di-enne-a»"
    },
    "forbici":{
     "lemma":"forbice",
     "en":"scissors",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always plural, like English"
    },
    "esseri":{
     "lemma":"essere",
     "en":"beings",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«esseri viventi» = living things"
    },
    "viventi":{
     "lemma":"vivente",
     "en":"living",
     "pos":"adjective",
     "infl":"plural",
     "role":"«esseri viventi» = living things"
    },
    "piccolissimi":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"masculine plural, -issimo = very"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«così piccoli» = so small"
    },
    "fatti":{
     "lemma":"fatto",
     "en":"made",
     "pos":"participle",
     "infl":"masculine plural",
     "role":"«fatti di una sola cellula» = made of just one cell"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola cellula» = just one cell"
    },
    "cellula":{
     "lemma":"cellula",
     "en":"cell",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le cellule"
    },
    "cellule":{
     "lemma":"cellula",
     "en":"cells",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "ammalare":{
     "lemma":"ammalare",
     "en":"to make ill",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«ci fanno ammalare» = they make us ill"
    },
    "aiutano":{
     "lemma":"aiutare",
     "en":"help",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "intestino":{
     "lemma":"intestino",
     "en":"gut, intestine",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "trasformano":{
     "lemma":"trasformare",
     "en":"turn, transform",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«trasformano il latte in yogurt» = they turn milk into yogurt"
    },
    "trasforma":{
     "lemma":"trasformare",
     "en":"turns, transforms",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«lo trasforma in una fabbrica» = it turns it into a factory"
    },
    "latte":{
     "lemma":"latte",
     "en":"milk",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "yogurt":{
     "lemma":"yogurt",
     "en":"yogurt",
     "pos":"noun",
     "infl":"masculine, does not change in the plural",
     "role":"«lo yogurt»: lo before y"
    },
    "nemico":{
     "lemma":"nemico",
     "en":"enemy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i nemici"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"look (at)",
     "pos":"verb",
     "infl":"imperative, tu",
     "role":"«guarda!» = look!"
    },
    "foto":{
     "lemma":"foto",
     "en":"photo; here also a wanted poster",
     "pos":"noun",
     "infl":"feminine, does not change in the plural",
     "role":"short for «la fotografia»"
    },
    "vera":{
     "lemma":"vero",
     "en":"real, true",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una foto vera» = a real photo"
    },
    "fatta":{
     "lemma":"fatto",
     "en":"taken, made",
     "pos":"participle",
     "infl":"feminine singular",
     "role":"«fatta con un microscopio» = taken with a microscope"
    },
    "microscopio":{
     "lemma":"microscopio",
     "en":"microscope",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "entra":{
     "lemma":"entrare",
     "en":"goes in, gets into",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "lo@a7":{
     "lemma":"lo",
     "en":"it",
     "pos":"pronoun",
     "infl":"masculine singular, direct object",
     "role":"lo = il batterio"
    },
    "fabbrica":{
     "lemma":"fabbrica",
     "en":"factory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "copie":{
     "lemma":"copia",
     "en":"copies",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«alla fine» = in the end"
    },
    "scoppia":{
     "lemma":"scoppiare",
     "en":"bursts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guerra":{
     "lemma":"guerra",
     "en":"war",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "dura":{
     "lemma":"durare",
     "en":"lasts, goes on",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«dura da miliardi di anni» = it has been going on for billions of years"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billions",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«miliardi di anni» = billions of years"
    },
    "imparato":{
     "lemma":"imparare",
     "en":"learned",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno imparato» = they have learned"
    },
    "difendersi":{
     "lemma":"difendere + si",
     "en":"to defend themselves, fight back",
     "pos":"verb",
     "infl":"infinitive + si",
     "role":"«hanno imparato a difendersi» = they have learned to fight back"
    },
    "arma":{
     "lemma":"arma",
     "en":"weapon",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le armi"
    },
    "segreta":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«l'arma segreta» = the secret weapon"
    },
    "specie":{
     "lemma":"specie",
     "en":"kind, sort",
     "pos":"noun",
     "infl":"feminine, does not change in the plural",
     "role":"«una specie di» = a kind of"
    },
    "memoria":{
     "lemma":"memoria",
     "en":"memory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "capirla":{
     "lemma":"capire + la",
     "en":"to understand it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"«per capirla» = to understand it (la = la memoria)"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "scienziate":{
     "lemma":"scienziato",
     "en":"scientists (women)",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "lavorato":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno lavorato» = they worked"
    },
    "vent'anni":{
     "lemma":"venti + anni",
     "en":"twenty years",
     "pos":"number + noun",
     "role":"«circa vent'anni» = about twenty years"
    },
    "attaccano":{
     "lemma":"attaccare",
     "en":"attack",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "attaccato":{
     "lemma":"attaccare",
     "en":"attacked",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha attaccato» = it attacked"
    },
    "vinto":{
     "lemma":"vincere",
     "en":"won",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«ha vinto, hanno vinto» = it won, they won"
    },
    "tenuto":{
     "lemma":"tenere",
     "en":"kept",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«ha tenuto» = it kept"
    },
    "pezzo":{
     "lemma":"pezzo",
     "en":"piece",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"its",
     "pos":"possessive",
     "infl":"masculine singular",
     "role":"«il suo DNA» = its own DNA"
    },
    "segnaletica":{
     "lemma":"segnaletico",
     "en":"identification",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la foto segnaletica» = the mugshot"
    },
    "ricercato":{
     "lemma":"ricercato",
     "en":"wanted man",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«la foto di un ricercato» = a wanted poster"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "polizia":{
     "lemma":"polizia",
     "en":"police",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«il muro della polizia» = the police station wall"
    },
    "torna":{
     "lemma":"tornare",
     "en":"comes back",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "riconosce":{
     "lemma":"riconoscere",
     "en":"recognises",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«lo riconosce» = it recognises it"
    },
    "lo@b6":{
     "lemma":"lo",
     "en":"it",
     "pos":"pronoun",
     "infl":"masculine singular, direct object",
     "role":"lo = il virus"
    },
    "subito":{
     "lemma":"subito",
     "en":"right away",
     "pos":"adverb"
    },
    "dà":{
     "lemma":"dare",
     "en":"gives",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"with an accent, to tell it from «da» (from)"
    },
    "copia":{
     "lemma":"copia",
     "en":"copy",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "proteina":{
     "lemma":"proteina",
     "en":"protein",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "speciale":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"singular"
    },
    "funziona":{
     "lemma":"funzionare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«funziona come delle forbici» = it works like scissors"
    },
    "funzionano":{
     "lemma":"funzionare",
     "en":"work",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«come funzionano» = how they work"
    },
    "cercano":{
     "lemma":"cercare",
     "en":"search, look for",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«cercano in tutta la cellula» = they search the whole cell"
    },
    "tagliano":{
     "lemma":"tagliare",
     "en":"cut",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "male":{
     "lemma":"male",
     "en":"harm, hurt",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«fare male a» = to harm"
    },
    "male@c8":{
     "lemma":"male",
     "en":"bad",
     "pos":"adverb",
     "role":"«non male» = not bad"
    },
    "trucco":{
     "lemma":"trucco",
     "en":"trick",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "piace":{
     "lemma":"piacere",
     "en":"pleases, is liked",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«piace molto a chi fa lo yogurt» = yogurt makers love it"
    },
    "chi@b10":{
     "lemma":"chi",
     "en":"those who, people who",
     "pos":"pronoun",
     "role":"«chi fa lo yogurt» = people who make yogurt"
    },
    "rovinare":{
     "lemma":"rovinare",
     "en":"to ruin, to spoil",
     "pos":"verb",
     "infl":"infinitive"
    },
    "guardato":{
     "lemma":"guardare",
     "en":"looked at",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno guardato» = they looked at"
    },
    "avuto":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno avuto un'idea» = they had an idea"
    },
    "un'idea":{
     "lemma":"una + idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "jennifer":{
     "lemma":"Jennifer",
     "en":"Jennifer",
     "pos":"proper noun",
     "role":"Jennifer Doudna, American biochemist (born 1964)"
    },
    "doudna":{
     "lemma":"Doudna",
     "en":"Doudna",
     "pos":"proper noun"
    },
    "emmanuelle":{
     "lemma":"Emmanuelle",
     "en":"Emmanuelle",
     "pos":"proper noun",
     "role":"Emmanuelle Charpentier, French microbiologist (born 1968)"
    },
    "charpentier":{
     "lemma":"Charpentier",
     "en":"Charpentier",
     "pos":"proper noun"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno trovato il modo» = they found the way"
    },
    "modo":{
     "lemma":"modo",
     "en":"way",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il modo» = the way"
    },
    "dato":{
     "lemma":"dare",
     "en":"given",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno dato» = they gave"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "scelto":{
     "lemma":"scegliere",
     "en":"chosen",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«scelto da loro» = chosen by them"
    },
    "usano":{
     "lemma":"usare",
     "en":"use",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "cambiare":{
     "lemma":"cambiare",
     "en":"to change",
     "pos":"verb",
     "infl":"infinitive"
    },
    "piante":{
     "lemma":"pianta",
     "en":"plants",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "umane":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "medici@c5":{
     "lemma":"medico",
     "en":"doctors",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«il medico» = the doctor"
    },
    "le@c5":{
     "lemma":"le",
     "en":"them",
     "pos":"pronoun",
     "infl":"feminine plural, direct object",
     "role":"le = le forbici"
    },
    "stanno":{
     "lemma":"stare",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«stanno provando» = they are testing (stare + gerund)"
    },
    "provando":{
     "lemma":"provare",
     "en":"testing, trying",
     "pos":"verb",
     "infl":"gerund",
     "role":"«le stanno provando» = they are testing them"
    },
    "malattie":{
     "lemma":"malattia",
     "en":"illnesses, diseases",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "premio":{
     "lemma":"premio",
     "en":"prize",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il Premio Nobel» = the Nobel Prize"
    },
    "nobel":{
     "lemma":"Nobel",
     "en":"Nobel",
     "pos":"proper noun",
     "role":"the Nobel Prize, named after Alfred Nobel"
    },
    "chimica":{
     "lemma":"chimica",
     "en":"chemistry",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«il Premio Nobel per la chimica» = the Nobel Prize in Chemistry"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun, started",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è cominciato» = it began (cominciare takes essere here)"
    },
    "passeggiata":{
     "lemma":"passeggiata",
     "en":"walk, stroll",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«fare una passeggiata» = to go for a walk"
    },
    "porto":{
     "lemma":"Porto",
     "en":"Puerto",
     "pos":"proper noun",
     "role":"«Porto Rico» = Puerto Rico"
    },
    "rico":{
     "lemma":"Rico",
     "en":"Rico",
     "pos":"proper noun",
     "role":"«Porto Rico» = Puerto Rico"
    },
    "facciamo":{
     "lemma":"fare",
     "en":"shall we do, let's do",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"«facciamo due passi?» = shall we go for a little walk?"
    },
    "passi":{
     "lemma":"passo",
     "en":"steps",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«fare due passi» = to go for a little walk"
    },
    "passo":{
     "lemma":"passo",
     "en":"step",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«passo dopo passo» = step by step"
    },
    "prossima":{
     "lemma":"prossimo",
     "en":"next",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la prossima lezione» = the next lesson"
    },
    "lezione":{
     "lemma":"lezione",
     "en":"lesson",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scopri":{
     "lemma":"scoprire",
     "en":"you discover, find out",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "studiato":{
     "lemma":"studiare",
     "en":"studied",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha studiato» = she studied"
    },
    "causare":{
     "lemma":"causare",
     "en":"to cause",
     "pos":"verb",
     "infl":"infinitive"
    },
    "infezioni":{
     "lemma":"infezione",
     "en":"infections",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«infezioni alla gola» = throat infections"
    },
    "gola":{
     "lemma":"gola",
     "en":"throat",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "francese":{
     "lemma":"francese",
     "en":"French",
     "pos":"adjective",
     "infl":"singular"
    },
    "americana":{
     "lemma":"americano",
     "en":"American",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "rna":{
     "lemma":"RNA",
     "en":"RNA",
     "pos":"noun",
     "infl":"masculine, an abbreviation",
     "role":"say it «erre-enne-a»: a molecule very like DNA"
    },
    "cugino":{
     "lemma":"cugino",
     "en":"cousin",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "stretto":{
     "lemma":"stretto",
     "en":"close",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«un cugino stretto» = a close cousin"
    },
    "conosciute":{
     "lemma":"conoscere",
     "en":"met",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«si sono conosciute per caso» = they met by chance"
    },
    "congresso":{
     "lemma":"congresso",
     "en":"conference",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "juan":{
     "lemma":"Juan",
     "en":"Juan",
     "pos":"proper noun",
     "role":"«San Juan» = the capital of Puerto Rico"
    },
    "fatto@d4":{
     "lemma":"fare",
     "en":"made, done",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«hanno fatto una passeggiata» = they went for a walk"
    },
    "vecchie":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "deciso":{
     "lemma":"decidere",
     "en":"decided",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«hanno deciso» = they decided"
    },
    "presentato":{
     "lemma":"presentare",
     "en":"presented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno presentato» = they presented"
    },
    "diventate":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono diventate» = they became (diventare takes essere)"
    },
    "vincere":{
     "lemma":"vincere",
     "en":"to win",
     "pos":"verb",
     "infl":"infinitive"
    },
    "insieme":{
     "lemma":"insieme",
     "en":"together",
     "pos":"adverb"
    },
    "ci@a3":{
     "lemma":"ci",
     "en":"us",
     "pos":"pronoun",
     "infl":"1st person plural, direct object",
     "role":"«ci fanno ammalare» = they make us ill"
    },
    "da@a9":{
     "lemma":"da",
     "en":"for (with time)",
     "pos":"preposition",
     "role":"«dura da miliardi di anni» = it has been going on for billions of years"
    },
    "si@d3":{
     "lemma":"si",
     "en":"each other",
     "pos":"pronoun",
     "infl":"reciprocal",
     "role":"«si sono conosciute» = they met (each other)"
    },
    "vuol":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular (short form)",
     "role":"«vuol dire» = it means"
    },
    "dire":{
     "lemma":"dire",
     "en":"to say",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«vuol dire» = it means"
    },
    "d'@fact":{
     "lemma":"de",
     "en":"of (in a surname)",
     "pos":"particle",
     "role":"«d'Hérelle», like «de» in French names"
    },
    "batteriofagi":{
     "lemma":"batteriofago",
     "en":"bacteriophages",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"viruses that attack bacteria; often just «fagi»"
    },
    "mangiatori":{
     "lemma":"mangiatore",
     "en":"eaters",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«mangiatori di batteri» = bacteria eaters"
    },
    "phagein":{
     "lemma":"phagein",
     "en":"to eat (ancient Greek)",
     "pos":"foreign word",
     "role":"Greek φαγεῖν: the «-fago» in «batteriofago»"
    },
    "mangiare":{
     "lemma":"mangiare",
     "en":"to eat",
     "pos":"verb",
     "infl":"infinitive"
    },
    "greco":{
     "lemma":"greco",
     "en":"Greek",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il greco antico» = ancient Greek"
    },
    "félix":{
     "lemma":"Félix",
     "en":"Félix",
     "pos":"proper noun",
     "role":"Félix d'Hérelle, the scientist who named the bacteriophage in 1917"
    },
    "hérelle":{
     "lemma":"Hérelle",
     "en":"Hérelle",
     "pos":"proper noun",
     "role":"«d'Hérelle», a surname"
    },
    "inventato":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha inventato» = he invented"
    },
    "inventa":{
     "lemma":"inventare",
     "en":"invents",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"esseri viventi",
     "en":"living things"
    },
    {
     "it":"una sola cellula",
     "en":"just one cell"
    },
    {
     "it":"ci fanno ammalare",
     "en":"make us ill"
    },
    {
     "it":"alla fine",
     "en":"in the end"
    },
    {
     "it":"da miliardi di anni",
     "en":"for billions of years"
    },
    {
     "it":"una specie di",
     "en":"a kind of"
    },
    {
     "it":"la foto segnaletica",
     "en":"the mugshot"
    },
    {
     "it":"fare male a",
     "en":"to harm, to hurt"
    },
    {
     "it":"chi fa lo yogurt",
     "en":"yogurt makers"
    },
    {
     "it":"avere un'idea",
     "en":"to have an idea"
    },
    {
     "it":"trovare il modo",
     "en":"to find the way"
    },
    {
     "it":"il Premio Nobel per la chimica",
     "en":"the Nobel Prize in Chemistry"
    },
    {
     "it":"fare due passi",
     "en":"to go for a little walk"
    },
    {
     "it":"non male",
     "en":"not bad"
    },
    {
     "it":"passo dopo passo",
     "en":"step by step"
    },
    {
     "it":"per caso",
     "en":"by chance"
    },
    {
     "it":"il giorno dopo",
     "en":"the next day"
    },
    {
     "it":"un anno dopo",
     "en":"a year later"
    },
    {
     "it":"che paura",
     "en":"how scary"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g11",
    "title":"Ha vinto, hanno dato: il passato prossimo con avere",
    "titleEn":"It won, they gave: the past with avere",
    "slides":[
     {"tab":"Le forme","title":"Avere + the past participle","formula":[{"it":"ha","label":"avere","accent":true},{"it":"vinto","label":"past participle"}],"formulaEn":"it won","columns":[{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]},{"head":"participio","rows":[{"it":"attaccare → attaccat{o}"},{"it":"dare → dat{o}"},{"it":"vincere → {vinto}"},{"it":"fare → {fatto}"}]}]},
     {"tab":"Nella storia","examples":[{"it":"Un virus {ha attaccato} un batterio, ma il batterio {ha vinto}.","en":"A virus attacked a bacterium, but the bacterium won.","note":"vincere → vinto"},{"it":"{Hanno dato} alle forbici una foto nuova.","en":"They gave the scissors a new poster."},{"it":"Nel 2020 {hanno vinto} il Premio Nobel.","en":"In 2020 they won the Nobel Prize."}],"fox":"After a match: «Abbiamo vinto!» We won!"}
    ],
    "more":["Many participles are irregular: fatto, visto, scoperto, vinto.","Some verbs take essere instead: è nato, sono diventate."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g41","title":"Il batterio, un virus: gli articoli","titleEn":"The bacterium, a virus: articles","slides":[{"tab":"Le forme","columns":[{"head":"maschile","rows":[{"it":"{il} batterio → {i} batteri"},{"it":"{lo} yogurt"},{"it":"{il} virus → {i} virus"}]},{"head":"femminile","rows":[{"it":"{la} foto → {le} foto"},{"it":"{la} cellula → {le} cellule"}]},{"head":"un · una","rows":[{"it":"{un} nemico"},{"it":"{una} foto"}]}]},{"tab":"Nella storia","examples":[{"it":"Ma anche i batteri hanno {un} nemico: i virus.","en":"But bacteria have an enemy too: viruses."},{"it":"{Le} forbici cercano in tutta {la} cellula.","en":"The scissors search the whole cell."},{"it":"Trasformano {il} latte in yogurt.","en":"They turn milk into yogurt."}]}]},
     "exercises":[{"id":"bk41-nemico","kind":"vocab","mode":"gap","sentence":"I batteri hanno ___ nemico.","en":"Bacteria have an enemy.","answer":"un","tags":["grammar:g41"],"hint":"A, masculine.","explain":"Un nemico."},{"id":"bk41-forbici","kind":"vocab","mode":"gap","sentence":"___ forbici tagliano il DNA.","en":"The scissors cut the DNA.","answer":"Le","tags":["grammar:g41"],"hint":"Feminine plural.","explain":"Le forbici."},{"id":"bk41-foto","kind":"build","en":"The bacterium keeps a photo of the virus.","tiles":["Il","batterio","tiene","una","foto","del","virus"],"extra":["un"],"tags":["grammar:g41"],"hint":"Foto is feminine.","explain":"Una foto."}]
    },
    {
     "grammar":{"stepId":"g08","title":"Nello yogurt ci sono batteri: c'è e ci sono","titleEn":"In yogurt there are bacteria: there is, there are","slides":[{"title":"C'è + one thing, ci sono + many","tab":"1","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"two or more","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Sul muro {c'è} una foto.","en":"On the wall there is a poster."},{"it":"Nel batterio {c'è} un virus.","en":"In the bacterium there is a virus."}]},{"title":"In the story","tab":"2","examples":[{"it":"Nello yogurt {ci sono} tanti batteri.","en":"In yogurt there are lots of bacteria."},{"it":"Sulla Terra {ci sono} più virus che stelle.","en":"On Earth there are more viruses than stars."}],"fox":"At the bar: «C'è lo yogurt?» Is there any yogurt?"}],"more":["Non c'è = there isn't.","C'è? = is there?"]},
     "exercises":[{"id":"bk8-foto","kind":"vocab","mode":"gap","sentence":"Sul muro ___ una foto.","en":"On the wall there is a poster.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One thing.","explain":"C'è una foto."},{"id":"bk8-batteri","kind":"vocab","mode":"gap","sentence":"Nello yogurt ___ tanti batteri.","en":"In yogurt there are lots of bacteria.","answer":"ci sono","tags":["grammar:g08"],"hint":"Many things.","explain":"Ci sono."},{"id":"bk8-virus","kind":"build","en":"In the cell there is a virus.","tiles":["Nella","cellula","c'è","un","virus"],"extra":["ci sono"],"tags":["grammar:g08"],"hint":"One virus.","explain":"C'è un virus."}]
    },
    {
     "grammar":{"stepId":"g07","title":"Nel, del, sul: le preposizioni articolate","titleEn":"Nel, del, sul: small words + the","slides":[{"tab":"1","title":"Small word + the = one word","sub":"In, di, a, da and su join the article that follows: in + il = nel, di + i = dei, su + il = sul.","columns":[{"head":"in","rows":[{"it":"in + il = {nel}"},{"it":"in + la = {nella}"}]},{"head":"di","rows":[{"it":"di + il = {del}"},{"it":"di + i = {dei}"},{"it":"di + la = {della}"}]},{"head":"a","rows":[{"it":"a + il = {al}"}]},{"head":"su","rows":[{"it":"su + il = {sul}"},{"it":"su + la = {sulla}"}]}]},{"tab":"2","title":"In the story","examples":[{"it":"Vivono {nel} nostro intestino.","en":"They live in our gut.","note":"in + il"},{"it":"L'arma segreta {dei} batteri è una specie di memoria.","en":"The bacteria's secret weapon is a kind of memory.","note":"di + i"},{"it":"Il virus non può fare male {al} batterio.","en":"The virus can't harm the bacterium.","note":"a + il"},{"it":"La foto è {sul} muro {della} polizia.","en":"The mugshot is on the police station wall.","note":"su + il, di + la"}],"fox":"You'll use them all day: «al bar», «nel frigo», «sul tavolo», «il conto del bar»."}],"more":["Con usually stays apart: con il, con la.","Lo and l' join too: dello, nello, dell', nell'."]},
     "exercises":[{"id":"bk7-intestino","kind":"vocab","mode":"gap","sentence":"I batteri vivono ___ nostro intestino.","en":"Bacteria live in our gut.","answer":"nel","tags":["grammar:g07"],"hint":"In + il.","explain":"Nel."},{"id":"bk7-muro","kind":"vocab","mode":"gap","sentence":"C'è una foto ___ muro.","en":"There's a poster on the wall.","answer":"sul","tags":["grammar:g07"],"hint":"Su + il.","explain":"Sul muro."},{"id":"bk7-virus","kind":"build","en":"The scissors cut the virus's DNA.","tiles":["Le","forbici","tagliano","il","DNA","del","virus"],"extra":["dal"],"tags":["grammar:g07"],"hint":"Di + il.","explain":"Del virus."}]
    }
   ],
   "patterns":true,
   "practice1":[
    {
     "id":"b-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g11"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"b-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🧱","en":"the wall","answer":"il muro","alt":["muro"]},{"pic":"📷","en":"the photo","answer":"la foto","alt":["foto"]}],
     "tags":["vocab:muro","vocab:foto"],
     "hint":"",
     "explain":""
    },
    {
     "id":"b-sounds-vinto",
     "kind":"sounds",
     "a":"Hanno vinto il Premio Nobel.",
     "b":"Hanno vincuto il Premio Nobel.",
     "correct":0,
     "en":"They won the Nobel Prize.",
     "tags":["grammar:g11","story:part3"],
     "hint":"",
     "why":"Vinto.",
     "explain":"Vinto."
    },
    {
     "id":"b-gap-ha",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Un giorno un virus ha attaccato un batterio, ma il batterio ___ vinto.",
     "en":"One day a virus attacked a bacterium, but the bacterium won.",
     "answer":"ha",
     "choices":["ha","è","hanno"],
     "tags":["grammar:g11","story:part2"],
     "hint":"Avere, lui.",
     "explain":"Ha vinto."
    },
    {
     "id":"cr2a2-pat",
     "kind":"build",
     "en":"Say it in the past: The bacteria used the scissors.",
     "tiles":["I","batteri","hanno","usato","le","forbici"],
     "extra":["ha","usate"],
     "tags":["grammar:g11"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa ti fa paura? E che cosa fai quando hai paura?",
    "en":"What scares you? And what do you do when you're scared?",
    "hints":["Like the bacteria and their enemy: say what scares you (a little or a lot) and what helps you. Short sentences are fine.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"il buio","en":"the dark"},
     {"group":"Che cosa","it":"i ragni","en":"spiders"},
     {"group":"Che cosa","it":"l'aereo","en":"flying, planes"},
     {"group":"Che cosa","it":"il dentista","en":"the dentist"},
     {"group":"Che cosa","it":"gli esami","en":"exams"},
     {"group":"Che cosa faccio","it":"chiamo un amico","en":"I call a friend"},
     {"group":"Che cosa faccio","it":"faccio due passi","en":"I go for a little walk"},
     {"group":"Che cosa faccio","it":"respiro piano","en":"I breathe slowly"},
     {"group":"Quanto","it":"un po'","en":"a little"},
     {"group":"Quanto","it":"tantissimo","en":"a lot"}
    ],
    "frames":[
     {"it":"Mi fa paura ___.","en":"… scares me.","options":[["il buio","l'aereo","il dentista"]]},
     {"it":"Mi fanno paura ___.","en":"… scare me.","options":[["i ragni","gli esami","i cani grandi"]]},
     {"it":"Quando ho paura, ___.","en":"When I'm scared, …","options":[["chiamo un amico","faccio due passi","respiro piano"]]},
     {"it":"Non ho paura ___.","en":"I'm not scared …","options":[["dei virus","del buio","di niente"]]}
    ],
    "starter":"Mi fa paura…",
    "blocks":[
     {"type":"match","id":"b-yours-match","prompt":"Ricordi le parole dell'inizio?","en":"Remember the words from the start?","pairs":[{"pic":"⚔️","a":"war","b":"la guerra"},{"pic":"🦹","a":"enemy","b":"il nemico"},{"pic":"🧱","a":"wall","b":"il muro"},{"pic":"📷","a":"photo, poster","b":"la foto"},{"pic":"✂️","a":"scissors","b":"le forbici"}]},
     {"type":"words","id":"b-yours-words"},
     {"type":"exercise","ex":{"id":"b-yours-listen","kind":"listen","mode":"meaning","sentenceId":"b8","options":["The scissors search the cell and cut the viruses on the posters.","The scissors take photos of the viruses in the cell.","The viruses search the cell and cut the scissors."],"answer":0,"tags":["story:part2"],"hint":"","explain":""}}
    ],
    "minWords":20,
    "lessonWords":["guerra","nemico","muro","foto","forbici","paura"],
    "example":"Mi fa paura il buio, ma solo un po'. Mi fanno paura anche i ragni grandi! Quando ho paura, chiamo un'amica o faccio due passi. Non ho paura dei virus: ho tanti batteri buoni.",
    "speaking":{
     "prompt":"Racconta a voce: che cosa ti fa paura?",
     "en":"Say it out loud: what scares you?"
    }
   },
   "funFact":{
    "title":"Il mangiatore di batteri",
    "titleEn":"The Bacteria Eater",
    "fact":"I virus che attaccano i batteri hanno un nome greco: batteriofagi. Vuol dire «mangiatori di batteri»: in greco antico «phagein» vuol dire mangiare. Lo scienziato Félix d'Hérelle ha inventato questo nome nel 1917.",
    "factEn":"The viruses that attack bacteria have a Greek name: bacteriophages. It means «bacteria eaters»: in ancient Greek «phagein» means to eat. The scientist Félix d'Hérelle invented this name in 1917.",
    "imageId":"batteri-phages",
    "sourceIds":["aai-phage-name"],
    "kind":"letter",
    "tags":["science","words"],
    "original":{
     "text":"φαγεῖν (phagein)",
     "lang":"grc",
     "langName":"Greco antico · ancient Greek",
     "ref":"mangiare · to eat"
    }
   },
   "atlas":{
    "topic":"Le parole della scienza",
    "place":"Ovunque sulla Terra",
    "era":"1917"
   },
   "images":[
    {
     "id":"batteri-phages",
     "src":"images/be344de0795a.avif",
     "title":"Phage.jpg",
     "creator":"Professor Graham Beards",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Phage.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"Electron microscope photo: many tiny viruses with round heads and thin tails, attached to the wall of a bacterium",
     "caption":"Virus su un batterio.",
     "ratio":0.8544444444444445
    },
    {
     "id":"batteri-sem",
     "src":"images/a029546bf65a.jpg",
     "title":"A rod-shaped bacterium under the scanning electron microscope",
     "creator":"CDC / Evangeline Sowers, Janice Carr",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"Scanning electron microscope photo of one rod-shaped bacterium on a filter full of round holes, with a 2 micrometre scale bar",
     "caption":"Un batterio al microscopio.",
     "ratio":1.4705882352941178
    },
    {
     "id":"batteri-yogurt",
     "src":"images/a255b5beaa98.avif",
     "title":"Yoghurt in bowl 011715.jpg",
     "creator":"Susan Slater",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A small glass bowl of white yogurt with a piece of fruit, on a wooden table",
     "caption":"Lo yogurt.",
     "ratio":1.146131805157593
    },
    {
     "id":"batteri-scienziate",
     "src":"images/971d735c0dce.avif",
     "title":"Emmanuelle Charpentier and Jennifer Doudna.jpg",
     "creator":"Bianca Fioretti, Hallbauer & Fioretti (Charpentier); Duncan.Hull and The Royal Society (Doudna)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"Two portraits side by side: Emmanuelle Charpentier, with dark curly hair, and Jennifer Doudna, with fair hair",
     "caption":"Charpentier e Doudna.",
     "ratio":2.109704641350211
    }
   ],
   "sources":[
    {
     "id":"yogurt-cfr",
     "official":true,
     "label":"U.S. Code of Federal Regulations, 21 CFR § 131.200 «Yogurt»",
     "url":"https://www.law.cornell.edu/cfr/text/21/131.200",
     "note":"Yogurt is made with the bacteria Lactobacillus delbrueckii subsp. bulgaricus and Streptococcus thermophilus."
    },
    {
     "id":"britannica-lytic",
     "label":"Encyclopaedia Britannica, «Study how bacteriophages replicate by injecting nucleic acid into a bacteria cell to create virions»",
     "url":"https://www.britannica.com/video/72951/cycle-infection-results-host-cell-death-release",
     "note":"A phage injects its nucleic acid; the host makes new viruses and bursts, releasing up to 300 new virions."
    },
    {
     "id":"nature-microbio-numbers",
     "label":"Nature Reviews Microbiology, «Microbiology by numbers» (2011)",
     "url":"https://www.nature.com/articles/nrmicro2644",
     "note":"About 1 × 10³¹ viruses on Earth, a rough estimate."
    },
    {
     "id":"scientist-ocean-viruses",
     "label":"J. S. Weitz and S. W. Wilhelm, «An Ocean of Viruses», The Scientist (2013)",
     "url":"https://www.the-scientist.com/an-ocean-of-viruses-39112",
     "note":"An estimated 10³¹ viruses on Earth, a hundred million times more than the stars in the universe; most viruses infect microbes."
    },
    {
     "id":"esa-stars",
     "official":true,
     "label":"European Space Agency, «How many stars are there in the Universe»",
     "url":"https://www.esa.int/Science_Exploration/Space_Science/Herschel/How_many_stars_are_there_in_the_Universe",
     "note":"Something like 10²² to 10²⁴ stars in the Universe, a rough number."
    },
    {
     "id":"quanta-ancient-war",
     "label":"Quanta Magazine, V. Callier, «The Ancient Weapons Active in Your Immune System Today» (2026)",
     "url":"https://www.quantamagazine.org/the-ancient-weapons-active-in-your-immune-system-today-20260415/",
     "note":"Bacteria and the viruses that infect them have fought for billions of years."
    },
    {
     "id":"kinesis-crispr",
     "label":"Kinesis Magazine, «From Bacterial Mystery to Nobel-Winning Tool»",
     "url":"https://kinesismagazine.com/2021/01/28/the-crispr-chronology/",
     "note":"1987: Ishino's team in Osaka finds odd repeated DNA in E. coli; 2007: Danisco scientists with yogurt bacteria show CRISPR is adaptive immunity; 2012: the system is repurposed."
    },
    {
     "id":"broad-crispr-timeline",
     "official":true,
     "label":"Broad Institute, «CRISPR Timeline»",
     "url":"https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/crispr-timeline",
     "note":"In 2005 Mojica reported that the repeat spacers matched phage DNA; another group found similar results independently; Horvath and colleagues showed in 2007 that new phage DNA is added to the CRISPR array."
    },
    {
     "id":"barrangou-2007",
     "label":"R. Barrangou et al., «CRISPR provides acquired resistance against viruses in prokaryotes», Science 315 (23 March 2007)",
     "url":"https://pure.psu.edu/en/publications/crispr-provides-acquired-resistance-against-viruses-in-prokaryote/",
     "note":"In Streptococcus thermophilus, bacteria that survive a phage add new spacers from its genome, and resistance depends on the spacer."
    },
    {
     "id":"jinek-2012",
     "label":"M. Jinek, K. Chylinski, I. Fonfara, M. Hauer, J. Doudna, E. Charpentier, «A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity», Science 337 (2012)",
     "url":"https://agris.fao.org/search/en/records/65df80914c5aef494fe315e4",
     "note":"Two RNAs direct the Cas9 protein to cut invading DNA; engineered RNA can program Cas9 to cut chosen DNA sequences (published online 28 June 2012)."
    },
    {
     "id":"nobel-2020-popular",
     "official":true,
     "label":"NobelPrize.org, «Popular information: The Nobel Prize in Chemistry 2020»",
     "url":"https://www.nobelprize.org/prizes/chemistry/2020/popular-information/",
     "note":"Charpentier (born in Juvisy-sur-Orge, France) and Doudna (born in Washington, D.C.) won «for the development of a method for genome editing»; Charpentier studied Streptococcus pyogenes; a surviving bacterium adds a piece of virus code as a memory; in 2012 they joined two RNAs into one guide RNA and changed it to cut chosen DNA."
    },
    {
     "id":"scientist-yogurt-crispr",
     "label":"The Scientist, K. Grens, «There's CRISPR in Your Yogurt» (1 January 2015)",
     "url":"https://www.gwern.net/docs/www/www.the-scientist.com/679a6db50d4cb23fb7f66678d4ebfe4b2de526f1.html",
     "note":"DuPont (owner of Danisco) began «vaccinating» bacterial strains in 2007, launched its first CRISPR-enhanced cheese culture in 2012, and by 2015 said all its S. thermophilus cultures were optimised this way."
    },
    {
     "id":"soci-gene-genius",
     "label":"Chemistry & Industry (SCI), «Gene genius» (2015)",
     "url":"https://www.soci.org/chemistry-and-industry/cni-data/2015/10/gene-genius",
     "note":"Phage-resistant starter cultures are valued by dairy makers; they come from repeated phage exposure, not direct genetic modification; CRISPR-Cas9 edited mouse and human cells by 2013."
    },
    {
     "id":"chemworld-niche-nobel",
     "label":"Chemistry World, «How CRISPR went from niche to Nobel»",
     "url":"https://www.chemistryworld.com/features/how-crispr-went-from-niche-to-nobel/4012604.article",
     "note":"The collaboration began in a café in San Juan, Puerto Rico, in 2011, at a microbiology conference."
    },
    {
     "id":"hackaday-meeting",
     "label":"Hackaday, «Emmanuelle Charpentier and Jennifer Doudna sharpened Mother Nature's genetic scissors and won the Nobel for it»",
     "url":"https://hackaday.com/2020/11/03/emmanuelle-charpentier-and-jennifer-doudna-sharpened-mother-natures-genetic-scissors-and-won-the-nobel-for-it",
     "note":"They met by chance in a café at a 2011 conference in Puerto Rico; the next day, on a stroll through the old streets, they decided to work together."
    },
    {
     "id":"the-first-two-women",
     "label":"Times Higher Education, «History made as two female scientists take Nobel Prize in Chemistry»",
     "url":"https://www.timeshighereducation.com/news/history-made-two-female-scientists-take-nobel-prize-chemistry",
     "note":"The first time in history that two women have shared a Nobel Prize for chemistry; the sixth and seventh women to win it."
    },
    {
     "id":"aai-phage-name",
     "label":"American Association of Immunologists, «Bacteria Eaters: The “Twort-d’Herelle Phenomenon”»",
     "url":"https://www.aai.org/About/History/History-Articles-Keep-for-Hierarchy/Bacteria-Eaters-The-Twort-d%E2%80%99Herelle-Phenomenon%E2%80%9D",
     "note":"Bacteriophage means «bacteria eater» (Greek phagein, to devour); Félix d'Hérelle coined it in 1917."
    },
    {
     "id":"common-2019",
     "label":"J. Common et al., «CRISPR-Cas immunity leads to a coevolutionary arms race between Streptococcus thermophilus and lytic phage», Phil. Trans. R. Soc. B (2019)",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6452269",
     "note":"CRISPR-Cas is found in about 50% of bacteria and 90% of archaea."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/batteri@A1",
   "lessonKey":"crispr/batteri",
   "level":"A1",
   "minutes":15,
   "title":"Le forbici dei batteri",
   "titleEn":"The Bacteria's Scissors",
   "plainKickers":true,
   "labels":{
    "hook":"Una guerra nello yogurt",
    "practice1":"Pattern",
    "practice2":"Ripasso: le forbici dei batteri"
   },
   "hook":{
    "question":"Un virus attacca un batterio. Come si difende il batterio?",
    "en":"A virus attacks a bacterium. How does the bacterium defend itself?",
    "prediction":{
     "options":[{"it":"Con una foto del virus","en":"With a photo of the virus"},{"it":"Mangia il virus","en":"It eats the virus"},{"it":"Scappa lontano","en":"It runs far away"}],
     "answer":"With a photo of the virus. If the virus comes back, the bacterium recognises it and cuts it up."
    },
    "imageId":"batteri-yogurt",
    "imageIds":["batteri-yogurt","batteri-sem"],
    "intro":{
     "it":"Psst! Nello yogurt c'è una guerra.",
     "en":"Psst! There's a war going on in yogurt."
    },
    "warmup":[
     {"it":"il latte","en":"milk"},
     {"it":"il nemico","en":"enemy"},
     {"it":"il muro","en":"wall"},
     {"it":"la foto","en":"photo"},
     {"it":"le forbici","en":"scissors"}
    ]
   },
   "fox":{
    "practice":{
     "expression":"thinking",
     "text":"A new pattern for your wall!"
    },
    "afterHard":{
     "expression":"thinking",
     "text":"Your misses are up on the wall. Try them again here."
    },
    "end":{
     "expression":"wink",
     "text":"One last find for your Discoveries: a word with teeth."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Nello yogurt",
     "title":"Una guerra invisibile",
     "titleEn":"An invisible war",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"CRISPR nasce in un posto sorprendente: dentro i batteri.","en":"CRISPR was born in a surprising place: inside bacteria."},{"id":"a1","it":"I batteri {sono} piccolissimi.","en":"Bacteria are tiny."},{"id":"a1b","it":"Un batterio {è} una sola cellula.","en":"A bacterium is just one cell."},{"id":"e2","it":"Alcuni batteri ci fanno ammalare, ma molti ci aiutano. Molti vivono nella nostra pancia.","en":"Some bacteria make us ill, but many help us. Many live in our gut."},{"id":"a2","it":"I batteri {fanno} lo yogurt con il latte.","en":"Bacteria make yogurt from milk."}]},{"type":"fox","line":{"expression":"wink","text":"Next time you eat a yogurt, say grazie."}},{"type":"p","sentences":[{"id":"a3","it":"Ma i batteri {hanno} un nemico: il virus.","en":"But bacteria have an enemy: the virus."},{"id":"a4","it":"Ecco una foto vera.","en":"Here's a real photo."}]},{"type":"findit","id":"f-phages","imageId":"batteri-phages","prompt":"Tocca la foto.","en":"Tap the photo.","targets":[{"id":"batterio","it":"il batterio","en":"the bacterium","clue":"It's the big shape on the right.","success":{"it":"Ecco il batterio!","en":"Here's the bacterium!"},"box":[44,6,56,92]},{"id":"virus","it":"il virus","en":"the virus","clue":"Look for a round head with a thin tail, on the left.","success":{"it":"Ecco il nemico!","en":"Here's the enemy!"},"box":[11,2,33,94]}]},{"type":"p","sentences":[{"id":"a5","it":"Il virus {entra} nel batterio.","en":"The virus gets into the bacterium."},{"id":"a6","it":"Il virus {fa} tante copie.","en":"The virus makes lots of copies."},{"id":"e4","it":"Il batterio diventa una fabbrica di virus, finché scoppia.","en":"The bacterium becomes a virus factory, until it bursts."}]},{"type":"truefalse","id":"tf-war","prompt":"Vero o falso?","en":"True or false?","items":[{"it":"Il batterio scoppia: escono tre virus.","en":"The bacterium bursts: three viruses come out.","answer":false,"why":{"it":"Fino a trecento!","en":"Up to three hundred!"},"sourceId":"britannica-lytic"},{"it":"Ci sono più virus che stelle.","en":"There are more viruses on Earth than stars in the whole universe.","answer":true,"why":{"it":"E di molto!","en":"By far!"},"sourceId":"scientist-ocean-viruses"}]},{"type":"useful","id":"u-paura","it":"Che paura!","en":"How scary!","when":"When something frightens you, or almost did."},{"type":"p","sentences":[{"id":"e5","it":"Questa guerra continua da miliardi di anni.","en":"This war has been going on for billions of years."},{"id":"a7","it":"Ma alcuni batteri {imparano} a difendersi.","en":"But some bacteria learn to fight back."}]}]
    },
    {
     "id":"part2",
     "kicker":"Sul muro",
     "title":"Le foto segnaletiche",
     "titleEn":"Wanted posters",
     "blocks":[{"type":"p","sentences":[{"id":"e6","it":"Gli scienziati lavorano circa vent'anni per trovare l'arma segreta dei batteri: una specie di memoria.","en":"Scientists needed about twenty years to find the bacteria's secret weapon: a kind of memory."},{"id":"b1","it":"Il virus {attacca}. Ma il batterio {vince}!","en":"The virus attacks. But the bacterium wins!"},{"id":"b2","it":"Il batterio {tiene} una foto del virus.","en":"The bacterium keeps a photo of the virus."},{"id":"e7","it":"Il batterio tiene un pezzetto del DNA del virus nel suo DNA, come la foto di un ricercato sul muro della polizia.","en":"It keeps a little piece of the virus's DNA inside its own DNA, like a wanted poster on a police station wall."}]},{"type":"exercise","ex":{"id":"b-choose-muro","kind":"vocab","mode":"gap","sentence":"La foto è sul ___.","en":"The photo is on the wall.","answer":"muro","choices":["muro","latte","nemico"],"tags":["vocab:muro"],"hint":"","explain":""}},{"type":"p","sentences":[{"id":"b3","it":"Il virus {torna}? Il batterio {guarda} il muro e lo {riconosce}!","en":"The virus comes back? The bacterium looks at the wall and recognises it!"},{"id":"e8","it":"Dà una copia di ogni foto a una proteina speciale che funziona come delle forbici.","en":"It gives a copy of each poster to a special protein that works like scissors."},{"id":"b4","it":"Le forbici {cercano} il virus.","en":"The scissors look for the virus."},{"id":"b5","it":"Le forbici {tagliano} il virus.","en":"The scissors cut the virus."}]},{"type":"posters","id":"p-ricercati","wall":["red","blue"],"viruses":["gold","red","green","blue","gold","red"],"done":{"it":"Il batterio è salvo!","en":"The bacterium is safe!","sourceId":"barrangou-2007"}},{"type":"p","sentences":[{"id":"b6","it":"Chi fa lo yogurt {ama} questo trucco.","en":"Yogurt makers love this trick."},{"id":"e9","it":"I virus possono rovinare il loro yogurt.","en":"Viruses can ruin their yogurt."}]},{"type":"decide","id":"dc-yogurt","title":{"it":"Tu fai lo yogurt","en":"You make yogurt"},"prompt":"Tu fai lo yogurt.","en":"You make yogurt.","rounds":[{"q":"Quali batteri scegli?","en":"Which bacteria do you choose?","options":[{"it":"Poche foto","en":"Few posters"},{"it":"Tante foto","en":"Lots of posters","real":true}],"real":{"it":"Dal 2007 alcuni produttori scelgono batteri con tante foto.","en":"Since 2007 some yogurt and cheese makers have chosen bacteria with lots of posters.","sourceId":"scientist-yogurt-crispr"}}]}]
    },
    {
     "id":"part3",
     "kicker":"In laboratorio",
     "title":"Gli scienziati prendono le forbici",
     "titleEn":"Scientists borrow the scissors",
     "blocks":[{"type":"p","sentences":[{"id":"e10","it":"Gli scienziati guardano le forbici dei batteri e hanno un'idea. Nel 2012 due scienziate, Jennifer Doudna ed Emmanuelle Charpentier, trovano il modo.","en":"Scientists looked at the bacteria's scissors and had an idea. In 2012 two scientists, Jennifer Doudna and Emmanuelle Charpentier, found the way."},{"id":"c1","it":"Due scienziate {prendono} le forbici.","en":"Two scientists take the scissors."},{"id":"c2","it":"{Danno} alle forbici una foto nuova.","en":"They give the scissors a new photo."},{"id":"e11","it":"Non un virus, ma un pezzo di DNA che scelgono loro.","en":"Not a virus, but a piece of DNA they choose."}]},{"type":"p","sentences":[{"id":"e12","it":"Oggi gli scienziati le usano in piante, animali e cellule umane. I medici le provano contro alcune malattie.","en":"Today scientists use them in plants, animals and human cells. Doctors are testing them against some illnesses."},{"id":"c3","it":"Nel 2020 le due scienziate {vincono} il Premio Nobel.","en":"In 2020 the two scientists win the Nobel Prize."},{"id":"c3b","it":"Ma tutto {comincia} nel 2011.","en":"But it all begins in 2011."},{"id":"c4","it":"Le due scienziate {fanno} una passeggiata a Porto Rico.","en":"The two scientists go for a walk in Puerto Rico."}]},{"type":"useful","id":"u-passi","it":"Facciamo due passi?","en":"Shall we go for a little walk?","when":"Inviting a friend for a short walk."},{"type":"fox","line":{"expression":"curious","text":"So, CRISPR? Tiny, smart scissors, copied from bacteria, that edit DNA."}},{"type":"p","sentences":[{"id":"c5","it":"Non male, per dei batteri!","en":"Not bad, for bacteria!"},{"id":"c6","it":"Nella prossima lezione: come {funzionano} le forbici?","en":"In the next lesson: how do the scissors work?"}]},{"type":"more","id":"more-scienziate","label":"Vuoi saperne di più? Le due scienziate","en":"Want to know more? The two scientists","blocks":[{"type":"image","imageId":"batteri-scienziate","float":"right","size":"small"},{"type":"p","sentences":[{"id":"d1","it":"Emmanuelle Charpentier {è} francese.","en":"Emmanuelle Charpentier is French."},{"id":"e14","it":"Lei studia un batterio che può causare il mal di gola.","en":"She studied a bacterium that can cause throat infections."},{"id":"d2","it":"Jennifer Doudna {è} americana.","en":"Jennifer Doudna is American."},{"id":"e15","it":"Lei studia l'RNA, un cugino del DNA. Si incontrano per caso a un congresso a San Juan, in Porto Rico, nel 2011. Il giorno dopo, durante una passeggiata, decidono di lavorare insieme.","en":"She studied RNA, a close cousin of DNA. They met by chance at a conference in San Juan, Puerto Rico, in 2011. On a walk the next day, they decided to work together."},{"id":"d3","it":"Nel 2020 {vincono} il Nobel insieme.","en":"In 2020 they win the Nobel together."},{"id":"e16","it":"Sono le prime due donne a vincere insieme il Premio Nobel per la Chimica, senza uomini nel gruppo.","en":"The first two women to win the Nobel Prize in Chemistry together, with no men in the group."}]}]}]
    }
   ],
   "annotations":{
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
    },
    "piccolissimi":{
     "lemma":"piccolo",
     "en":"tiny, very small",
     "pos":"adjective",
     "infl":"masculine plural, -issimo = very"
    },
    "fanno":{
     "lemma":"fare",
     "en":"make",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«fanno lo yogurt» = they make yogurt"
    },
    "fanno@c4":{
     "lemma":"fare",
     "en":"go for, do",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«fanno una passeggiata» = they go for a walk"
    },
    "fa":{
     "lemma":"fare",
     "en":"makes",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "hanno":{
     "lemma":"avere",
     "en":"have",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "latte":{
     "lemma":"latte",
     "en":"milk",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "yogurt":{
     "lemma":"yogurt",
     "en":"yogurt",
     "pos":"noun",
     "infl":"masculine, from Turkish",
     "role":"«lo yogurt»: lo before y"
    },
    "nemico":{
     "lemma":"nemico",
     "en":"enemy",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i nemici"
    },
    "ecco":{
     "lemma":"ecco",
     "en":"here is, here's",
     "pos":"adverb"
    },
    "foto":{
     "lemma":"foto",
     "en":"photo; here, a wanted poster",
     "pos":"noun",
     "infl":"feminine, does not change in the plural",
     "role":"short for «la fotografia»"
    },
    "vera":{
     "lemma":"vero",
     "en":"real, true",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una foto vera» = a real photo"
    },
    "entra":{
     "lemma":"entrare",
     "en":"goes in, gets into",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«entra nel batterio» = gets into the bacterium"
    },
    "copie":{
     "lemma":"copia",
     "en":"copies",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "imparano":{
     "lemma":"imparare",
     "en":"learn",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«imparano a difendersi» = they learn to fight back"
    },
    "difendersi":{
     "lemma":"difendere + si",
     "en":"to defend themselves, fight back",
     "pos":"verb",
     "infl":"infinitive + si"
    },
    "attacca":{
     "lemma":"attaccare",
     "en":"attacks",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "vince":{
     "lemma":"vincere",
     "en":"wins",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "tiene":{
     "lemma":"tenere",
     "en":"keeps",
     "pos":"verb",
     "infl":"presente, 3rd person singular (irregular)"
    },
    "torna":{
     "lemma":"tornare",
     "en":"comes back",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guarda":{
     "lemma":"guardare",
     "en":"looks at",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "muro":{
     "lemma":"muro",
     "en":"wall",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "riconosce":{
     "lemma":"riconoscere",
     "en":"recognises",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«lo riconosce» = it recognises it"
    },
    "lo@b3":{
     "lemma":"lo",
     "en":"it",
     "pos":"pronoun",
     "infl":"masculine singular, direct object",
     "role":"lo = il virus"
    },
    "cercano":{
     "lemma":"cercare",
     "en":"look for, search",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "tagliano":{
     "lemma":"tagliare",
     "en":"cut",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "chi@b6":{
     "lemma":"chi",
     "en":"people who",
     "pos":"pronoun",
     "role":"«chi fa lo yogurt» = people who make yogurt, yogurt makers"
    },
    "ama":{
     "lemma":"amare",
     "en":"loves",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "trucco":{
     "lemma":"trucco",
     "en":"trick",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "scienziate":{
     "lemma":"scienziato",
     "en":"scientists (women)",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "prendono":{
     "lemma":"prendere",
     "en":"take",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "danno":{
     "lemma":"dare",
     "en":"give",
     "pos":"verb",
     "infl":"presente, 3rd person plural (irregular)"
    },
    "nuova":{
     "lemma":"nuovo",
     "en":"new",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "passeggiata":{
     "lemma":"passeggiata",
     "en":"walk, stroll",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«fare una passeggiata» = to go for a walk"
    },
    "porto":{
     "lemma":"Porto",
     "en":"Puerto",
     "pos":"proper noun",
     "role":"«Porto Rico» = Puerto Rico"
    },
    "rico":{
     "lemma":"Rico",
     "en":"Rico",
     "pos":"proper noun",
     "role":"«Porto Rico» = Puerto Rico"
    },
    "comincia":{
     "lemma":"cominciare",
     "en":"begins, starts",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«tutto comincia» = it all begins"
    },
    "tutto":{
     "lemma":"tutto",
     "en":"everything, it all",
     "pos":"pronoun"
    },
    "vincono":{
     "lemma":"vincere",
     "en":"win",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "premio":{
     "lemma":"premio",
     "en":"prize",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il Premio Nobel» = the Nobel Prize"
    },
    "nobel":{
     "lemma":"Nobel",
     "en":"Nobel",
     "pos":"proper noun",
     "role":"the Nobel Prize, named after Alfred Nobel"
    },
    "male":{
     "lemma":"male",
     "en":"bad",
     "pos":"adverb",
     "role":"«non male» = not bad"
    },
    "prossima":{
     "lemma":"prossimo",
     "en":"next",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la prossima lezione» = the next lesson"
    },
    "funzionano":{
     "lemma":"funzionare",
     "en":"work",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«come funzionano?» = how do they work?"
    },
    "francese":{
     "lemma":"francese",
     "en":"French",
     "pos":"adjective",
     "infl":"singular"
    },
    "americana":{
     "lemma":"americano",
     "en":"American",
     "pos":"adjective",
     "infl":"feminine singular"
    },
    "insieme":{
     "lemma":"insieme",
     "en":"together",
     "pos":"adverb"
    },
    "crispr":{
     "lemma":"CRISPR",
     "en":"CRISPR",
     "pos":"proper noun",
     "role":"a gene-editing tool: the subject of this course. Italians say it «crisper», as in English"
    },
    "nato":{
     "lemma":"nascere",
     "en":"born",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«è nato» = it was born (nascere takes essere)"
    },
    "posto":{
     "lemma":"posto",
     "en":"place",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "sorprendente":{
     "lemma":"sorprendente",
     "en":"surprising",
     "pos":"adjective",
     "infl":"singular"
    },
    "batteri":{
     "lemma":"batterio",
     "en":"bacteria",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "batterio":{
     "lemma":"batterio",
     "en":"bacterium",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"plural: i batteri"
    },
    "virus":{
     "lemma":"virus",
     "en":"virus, viruses",
     "pos":"noun",
     "infl":"masculine, does not change in the plural",
     "role":"«il virus, i virus»"
    },
    "dna":{
     "lemma":"DNA",
     "en":"DNA",
     "pos":"noun",
     "infl":"masculine, an abbreviation",
     "role":"say it «di-enne-a»"
    },
    "forbici":{
     "lemma":"forbice",
     "en":"scissors",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"always plural, like English"
    },
    "esseri":{
     "lemma":"essere",
     "en":"beings",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«esseri viventi» = living things"
    },
    "viventi":{
     "lemma":"vivente",
     "en":"living",
     "pos":"adjective",
     "infl":"plural",
     "role":"«esseri viventi» = living things"
    },
    "piccoli":{
     "lemma":"piccolo",
     "en":"small",
     "pos":"adjective",
     "infl":"masculine plural",
     "role":"«così piccoli» = so small"
    },
    "fatti":{
     "lemma":"fatto",
     "en":"made",
     "pos":"participle",
     "infl":"masculine plural",
     "role":"«fatti di una sola cellula» = made of just one cell"
    },
    "sola":{
     "lemma":"solo",
     "en":"single, only one",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«una sola cellula» = just one cell"
    },
    "cellula":{
     "lemma":"cellula",
     "en":"cell",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le cellule"
    },
    "cellule":{
     "lemma":"cellula",
     "en":"cells",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "ammalare":{
     "lemma":"ammalare",
     "en":"to make ill",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«ci fanno ammalare» = they make us ill"
    },
    "aiutano":{
     "lemma":"aiutare",
     "en":"help",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "intestino":{
     "lemma":"intestino",
     "en":"gut, intestine",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "trasformano":{
     "lemma":"trasformare",
     "en":"turn, transform",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«trasformano il latte in yogurt» = they turn milk into yogurt"
    },
    "trasforma":{
     "lemma":"trasformare",
     "en":"turns, transforms",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«lo trasforma in una fabbrica» = it turns it into a factory"
    },
    "fatta":{
     "lemma":"fatto",
     "en":"taken, made",
     "pos":"participle",
     "infl":"feminine singular",
     "role":"«fatta con un microscopio» = taken with a microscope"
    },
    "microscopio":{
     "lemma":"microscopio",
     "en":"microscope",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "fabbrica":{
     "lemma":"fabbrica",
     "en":"factory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "fine":{
     "lemma":"fine",
     "en":"end",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«alla fine» = in the end"
    },
    "scoppia":{
     "lemma":"scoppiare",
     "en":"bursts",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    },
    "guerra":{
     "lemma":"guerra",
     "en":"war",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "dura":{
     "lemma":"durare",
     "en":"lasts, goes on",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«dura da miliardi di anni» = it has been going on for billions of years"
    },
    "miliardi":{
     "lemma":"miliardo",
     "en":"billions",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«miliardi di anni» = billions of years"
    },
    "imparato":{
     "lemma":"imparare",
     "en":"learned",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno imparato» = they have learned"
    },
    "arma":{
     "lemma":"arma",
     "en":"weapon",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"plural: le armi"
    },
    "segreta":{
     "lemma":"segreto",
     "en":"secret",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«l'arma segreta» = the secret weapon"
    },
    "specie":{
     "lemma":"specie",
     "en":"kind, sort",
     "pos":"noun",
     "infl":"feminine, does not change in the plural",
     "role":"«una specie di» = a kind of"
    },
    "memoria":{
     "lemma":"memoria",
     "en":"memory",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "capirla":{
     "lemma":"capire + la",
     "en":"to understand it",
     "pos":"verb + pronoun",
     "infl":"infinitive",
     "role":"«per capirla» = to understand it (la = la memoria)"
    },
    "scienziati":{
     "lemma":"scienziato",
     "en":"scientists",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "lavorato":{
     "lemma":"lavorare",
     "en":"worked",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno lavorato» = they worked"
    },
    "vent'anni":{
     "lemma":"venti + anni",
     "en":"twenty years",
     "pos":"number + noun",
     "role":"«circa vent'anni» = about twenty years"
    },
    "attaccano":{
     "lemma":"attaccare",
     "en":"attack",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "attaccato":{
     "lemma":"attaccare",
     "en":"attacked",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha attaccato» = it attacked"
    },
    "vinto":{
     "lemma":"vincere",
     "en":"won",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«ha vinto, hanno vinto» = it won, they won"
    },
    "tenuto":{
     "lemma":"tenere",
     "en":"kept",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«ha tenuto» = it kept"
    },
    "pezzo":{
     "lemma":"pezzo",
     "en":"piece",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "suo":{
     "lemma":"suo",
     "en":"its",
     "pos":"possessive",
     "infl":"masculine singular",
     "role":"«il suo DNA» = its own DNA"
    },
    "segnaletica":{
     "lemma":"segnaletico",
     "en":"identification",
     "pos":"adjective",
     "infl":"feminine singular",
     "role":"«la foto segnaletica» = the mugshot"
    },
    "ricercato":{
     "lemma":"ricercato",
     "en":"wanted man",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«la foto di un ricercato» = a wanted poster"
    },
    "polizia":{
     "lemma":"polizia",
     "en":"police",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«il muro della polizia» = the police station wall"
    },
    "subito":{
     "lemma":"subito",
     "en":"right away",
     "pos":"adverb"
    },
    "dà":{
     "lemma":"dare",
     "en":"gives",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"with an accent, to tell it from «da» (from)"
    },
    "copia":{
     "lemma":"copia",
     "en":"copy",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "proteina":{
     "lemma":"proteina",
     "en":"protein",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "speciale":{
     "lemma":"speciale",
     "en":"special",
     "pos":"adjective",
     "infl":"singular"
    },
    "funziona":{
     "lemma":"funzionare",
     "en":"works",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«funziona come delle forbici» = it works like scissors"
    },
    "piace":{
     "lemma":"piacere",
     "en":"pleases, is liked",
     "pos":"verb",
     "infl":"presente, 3rd person singular",
     "role":"«piace molto a chi fa lo yogurt» = yogurt makers love it"
    },
    "rovinare":{
     "lemma":"rovinare",
     "en":"to ruin, to spoil",
     "pos":"verb",
     "infl":"infinitive"
    },
    "guardato":{
     "lemma":"guardare",
     "en":"looked at",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno guardato» = they looked at"
    },
    "avuto":{
     "lemma":"avere",
     "en":"had",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno avuto un'idea» = they had an idea"
    },
    "un'idea":{
     "lemma":"una + idea",
     "en":"an idea",
     "pos":"article + noun",
     "infl":"feminine singular"
    },
    "jennifer":{
     "lemma":"Jennifer",
     "en":"Jennifer",
     "pos":"proper noun",
     "role":"Jennifer Doudna, American biochemist (born 1964)"
    },
    "doudna":{
     "lemma":"Doudna",
     "en":"Doudna",
     "pos":"proper noun"
    },
    "emmanuelle":{
     "lemma":"Emmanuelle",
     "en":"Emmanuelle",
     "pos":"proper noun",
     "role":"Emmanuelle Charpentier, French microbiologist (born 1968)"
    },
    "charpentier":{
     "lemma":"Charpentier",
     "en":"Charpentier",
     "pos":"proper noun"
    },
    "trovato":{
     "lemma":"trovare",
     "en":"found",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno trovato il modo» = they found the way"
    },
    "modo":{
     "lemma":"modo",
     "en":"way",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«il modo» = the way"
    },
    "dato":{
     "lemma":"dare",
     "en":"given",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno dato» = they gave"
    },
    "scelto":{
     "lemma":"scegliere",
     "en":"chosen",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«scelto da loro» = chosen by them"
    },
    "usano":{
     "lemma":"usare",
     "en":"use",
     "pos":"verb",
     "infl":"presente, 3rd person plural"
    },
    "cambiare":{
     "lemma":"cambiare",
     "en":"to change",
     "pos":"verb",
     "infl":"infinitive"
    },
    "piante":{
     "lemma":"pianta",
     "en":"plants",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "animali":{
     "lemma":"animale",
     "en":"animals",
     "pos":"noun",
     "infl":"masculine plural"
    },
    "umane":{
     "lemma":"umano",
     "en":"human",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "stanno":{
     "lemma":"stare",
     "en":"are",
     "pos":"verb",
     "infl":"presente, 3rd person plural",
     "role":"«stanno provando» = they are testing (stare + gerund)"
    },
    "provando":{
     "lemma":"provare",
     "en":"testing, trying",
     "pos":"verb",
     "infl":"gerund",
     "role":"«le stanno provando» = they are testing them"
    },
    "malattie":{
     "lemma":"malattia",
     "en":"illnesses, diseases",
     "pos":"noun",
     "infl":"feminine plural"
    },
    "chimica":{
     "lemma":"chimica",
     "en":"chemistry",
     "pos":"noun",
     "infl":"feminine singular",
     "role":"«il Premio Nobel per la chimica» = the Nobel Prize in Chemistry"
    },
    "cominciato":{
     "lemma":"cominciare",
     "en":"begun, started",
     "pos":"verb",
     "infl":"past participle",
     "role":"«è cominciato» = it began (cominciare takes essere here)"
    },
    "facciamo":{
     "lemma":"fare",
     "en":"shall we do, let's do",
     "pos":"verb",
     "infl":"presente, 1st person plural",
     "role":"«facciamo due passi?» = shall we go for a little walk?"
    },
    "passi":{
     "lemma":"passo",
     "en":"steps",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«fare due passi» = to go for a little walk"
    },
    "passo":{
     "lemma":"passo",
     "en":"step",
     "pos":"noun",
     "infl":"masculine singular",
     "role":"«passo dopo passo» = step by step"
    },
    "lezione":{
     "lemma":"lezione",
     "en":"lesson",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "scopri":{
     "lemma":"scoprire",
     "en":"you discover, find out",
     "pos":"verb",
     "infl":"presente, 2nd person singular"
    },
    "studiato":{
     "lemma":"studiare",
     "en":"studied",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha studiato» = she studied"
    },
    "causare":{
     "lemma":"causare",
     "en":"to cause",
     "pos":"verb",
     "infl":"infinitive"
    },
    "infezioni":{
     "lemma":"infezione",
     "en":"infections",
     "pos":"noun",
     "infl":"feminine plural",
     "role":"«infezioni alla gola» = throat infections"
    },
    "gola":{
     "lemma":"gola",
     "en":"throat",
     "pos":"noun",
     "infl":"feminine singular"
    },
    "rna":{
     "lemma":"RNA",
     "en":"RNA",
     "pos":"noun",
     "infl":"masculine, an abbreviation",
     "role":"say it «erre-enne-a»: a molecule very like DNA"
    },
    "cugino":{
     "lemma":"cugino",
     "en":"cousin",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "stretto":{
     "lemma":"stretto",
     "en":"close",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«un cugino stretto» = a close cousin"
    },
    "conosciute":{
     "lemma":"conoscere",
     "en":"met",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«si sono conosciute per caso» = they met by chance"
    },
    "congresso":{
     "lemma":"congresso",
     "en":"conference",
     "pos":"noun",
     "infl":"masculine singular"
    },
    "juan":{
     "lemma":"Juan",
     "en":"Juan",
     "pos":"proper noun",
     "role":"«San Juan» = the capital of Puerto Rico"
    },
    "vecchie":{
     "lemma":"vecchio",
     "en":"old",
     "pos":"adjective",
     "infl":"feminine plural"
    },
    "deciso":{
     "lemma":"decidere",
     "en":"decided",
     "pos":"verb",
     "infl":"past participle (irregular)",
     "role":"«hanno deciso» = they decided"
    },
    "presentato":{
     "lemma":"presentare",
     "en":"presented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«hanno presentato» = they presented"
    },
    "diventate":{
     "lemma":"diventare",
     "en":"become",
     "pos":"verb",
     "infl":"past participle, feminine plural",
     "role":"«sono diventate» = they became (diventare takes essere)"
    },
    "vincere":{
     "lemma":"vincere",
     "en":"to win",
     "pos":"verb",
     "infl":"infinitive"
    },
    "vuol":{
     "lemma":"volere",
     "en":"wants",
     "pos":"verb",
     "infl":"presente, 3rd person singular (short form)",
     "role":"«vuol dire» = it means"
    },
    "dire":{
     "lemma":"dire",
     "en":"to say",
     "pos":"verb",
     "infl":"infinitive",
     "role":"«vuol dire» = it means"
    },
    "batteriofagi":{
     "lemma":"batteriofago",
     "en":"bacteriophages",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"viruses that attack bacteria; often just «fagi»"
    },
    "mangiatori":{
     "lemma":"mangiatore",
     "en":"eaters",
     "pos":"noun",
     "infl":"masculine plural",
     "role":"«mangiatori di batteri» = bacteria eaters"
    },
    "phagein":{
     "lemma":"phagein",
     "en":"to eat (ancient Greek)",
     "pos":"foreign word",
     "role":"Greek φαγεῖν: the «-fago» in «batteriofago»"
    },
    "mangiare":{
     "lemma":"mangiare",
     "en":"to eat",
     "pos":"verb",
     "infl":"infinitive"
    },
    "greco":{
     "lemma":"greco",
     "en":"Greek",
     "pos":"adjective",
     "infl":"masculine singular"
    },
    "antico":{
     "lemma":"antico",
     "en":"ancient",
     "pos":"adjective",
     "infl":"masculine singular",
     "role":"«il greco antico» = ancient Greek"
    },
    "félix":{
     "lemma":"Félix",
     "en":"Félix",
     "pos":"proper noun",
     "role":"Félix d'Hérelle, the scientist who named the bacteriophage in 1917"
    },
    "hérelle":{
     "lemma":"Hérelle",
     "en":"Hérelle",
     "pos":"proper noun",
     "role":"«d'Hérelle», a surname"
    },
    "inventato":{
     "lemma":"inventare",
     "en":"invented",
     "pos":"verb",
     "infl":"past participle",
     "role":"«ha inventato» = he invented"
    },
    "inventa":{
     "lemma":"inventare",
     "en":"invents",
     "pos":"verb",
     "infl":"presente, 3rd person singular"
    }
   },
   "phrases":[
    {
     "it":"una sola cellula",
     "en":"just one cell"
    },
    {
     "it":"una passeggiata",
     "en":"a walk"
    },
    {
     "it":"che paura",
     "en":"how scary"
    },
    {
     "it":"non male",
     "en":"not bad"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice (text-to-speech). There are no studio recordings yet."
   },
   "grammar":{
    "stepId":"g03",
    "title":"Taglia, tagliano: il presente dei verbi in -are",
    "titleEn":"Cuts, they cut: the present of -are verbs",
    "slides":[
     {"tab":"Le forme","title":"Drop -are and add the endings","sub":"-o, -i, -a, -iamo, -ate, -ano.","columns":[{"head":"tagliare","rows":[{"left":"io","it":"tagl{io}"},{"left":"tu","it":"tagl{i}"},{"left":"lui/lei","it":"tagl{ia}"},{"left":"noi","it":"tagl{iamo}"},{"left":"voi","it":"tagl{iate}"},{"left":"loro","it":"tagl{iano}"}]},{"head":"tornare","rows":[{"left":"io","it":"torn{o}"},{"left":"tu","it":"torn{i}"},{"left":"lui/lei","it":"torn{a}"},{"left":"noi","it":"torn{iamo}"},{"left":"voi","it":"torn{ate}"},{"left":"loro","it":"torn{ano}"}]}]},
     {"tab":"Nella storia","examples":[{"it":"Le forbici {tagliano} il virus.","en":"The scissors cut the virus."},{"it":"Il virus {torna}?","en":"The virus comes back?"},{"it":"Le forbici {cercano} il virus.","en":"The scissors look for the virus.","note":"cercare"}],"fox":"Cercare adds an h before i: tu cerchi, noi cerchiamo."}
    ],
    "more":["The loro form keeps the stress early: tagliano, cercano."]
   },
   "packs":[
    {
     "grammar":{"stepId":"g41","title":"Il batterio, una foto: gli articoli","titleEn":"The bacterium, a photo: articles","slides":[{"tab":"Le forme","columns":[{"head":"maschile","rows":[{"it":"{il} batterio → {i} batteri"},{"it":"{lo} yogurt"}]},{"head":"femminile","rows":[{"it":"{la} foto → {le} foto"},{"it":"{la} cellula"}]},{"head":"un · una","rows":[{"it":"{un} virus"},{"it":"{una} foto"}]}]},{"tab":"Nella storia","examples":[{"it":"Il batterio tiene {una} foto del virus.","en":"The bacterium keeps a photo of the virus."},{"it":"{Le} forbici cercano {il} virus.","en":"The scissors look for the virus."},{"it":"I batteri fanno {lo} yogurt con {il} latte.","en":"Bacteria make yogurt from milk."}]}]},
     "exercises":[{"id":"bk1-foto","kind":"vocab","mode":"gap","sentence":"Il batterio tiene ___ foto del virus.","en":"The bacterium keeps a photo of the virus.","answer":"una","tags":["grammar:g41"],"hint":"A, feminine.","explain":"Una foto."},{"id":"bk1-yogurt","kind":"vocab","mode":"gap","sentence":"I batteri fanno ___ yogurt.","en":"Bacteria make yogurt.","answer":"lo","tags":["grammar:g41"],"hint":"The, before y.","explain":"Lo yogurt."},{"id":"bk1-forbici","kind":"vocab","mode":"gap","sentence":"___ forbici tagliano il DNA.","en":"The scissors cut the DNA.","answer":"Le","tags":["grammar:g41"],"hint":"Feminine plural.","explain":"Le forbici."}]
    },
    {
     "grammar":{"stepId":"g02","title":"Il batterio è, il batterio ha: essere e avere","titleEn":"The bacterium is, the bacterium has: essere and avere","slides":[{"tab":"1","title":"The two most useful verbs","sub":"Essere = to be. Avere = to have.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]},{"tab":"2","title":"In the story","examples":[{"it":"I batteri {sono} piccolissimi.","en":"Bacteria are tiny."},{"it":"Ma i batteri {hanno} un nemico.","en":"But bacteria have an enemy."},{"it":"Jennifer Doudna {è} americana.","en":"Jennifer Doudna is American."}]}]},
     "exercises":[{"id":"bk2-sono","kind":"vocab","mode":"gap","sentence":"I batteri ___ piccolissimi.","en":"Bacteria are tiny.","answer":"sono","tags":["grammar:g02"],"hint":"Essere, loro.","explain":"Sono."},{"id":"bk2-hanno","kind":"vocab","mode":"gap","sentence":"I batteri ___ un nemico.","en":"Bacteria have an enemy.","answer":"hanno","tags":["grammar:g02"],"hint":"Avere, loro.","explain":"Hanno."},{"id":"bk2-cellula","kind":"build","en":"A bacterium is just one cell.","tiles":["Un","batterio","è","una","sola","cellula"],"extra":["sono"],"tags":["grammar:g02"],"hint":"Essere, lui.","explain":"È."}]
    },
    {
     "grammar":{"stepId":"g08","title":"Nello yogurt ci sono batteri: c'è e ci sono","titleEn":"In yogurt there are bacteria: there is, there are","slides":[{"title":"C'è + one thing, ci sono + many","tab":"1","formula":[{"it":"c'è","label":"one thing","accent":true},{"it":"ci sono","label":"two or more","accent":true}],"formulaEn":"there is / there are","examples":[{"it":"Sul muro {c'è} una foto.","en":"On the wall there is a photo."}]},{"title":"Many things","tab":"2","examples":[{"it":"Nello yogurt {ci sono} tanti batteri.","en":"In yogurt there are lots of bacteria."}],"fox":"At the bar: «C'è lo yogurt?» Is there any yogurt?"}],"more":["Non c'è = there isn't.","C'è? = is there?"]},
     "exercises":[{"id":"bk18-foto","kind":"vocab","mode":"gap","sentence":"Sul muro ___ una foto.","en":"On the wall there is a photo.","answer":"c'è","alt":["c'e"],"tags":["grammar:g08"],"hint":"One thing.","explain":"C'è."},{"id":"bk18-batteri","kind":"vocab","mode":"gap","sentence":"Nello yogurt ___ tanti batteri.","en":"In yogurt there are lots of bacteria.","answer":"ci sono","tags":["grammar:g08"],"hint":"Many things.","explain":"Ci sono."},{"id":"bk18-virus","kind":"build","en":"In the cell there is a virus.","tiles":["Nella","cellula","c'è","un","virus"],"extra":["ci sono"],"tags":["grammar:g08"],"hint":"One virus.","explain":"C'è un virus."}]
    }
   ],
   "patterns":true,
   "practice1":[
    {
     "id":"b-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"b-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🧱","en":"the wall","answer":"il muro","alt":["muro"]},{"pic":"🥛","en":"the milk","answer":"il latte","alt":["latte"]}],
     "tags":["vocab:muro","vocab:latte"],
     "hint":"",
     "explain":""
    },
    {
     "id":"b-sounds-cercano",
     "kind":"sounds",
     "a":"Le forbici cercano il virus.",
     "b":"Le forbici cerca il virus.",
     "correct":0,
     "en":"The scissors look for the virus.",
     "tags":["grammar:g03","story:part2"],
     "hint":"",
     "why":"Cercano.",
     "explain":"Cercano."
    },
    {
     "id":"cr2a1-pat",
     "kind":"build",
     "en":"Say it: The scissors cut the virus.",
     "tiles":["Le","forbici","tagliano","il","virus"],
     "extra":["taglia"],
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "blocks":[
     {"type":"match","id":"b1-yours-match","prompt":"Ricordi le parole dell'inizio?","en":"Remember the words from the start?","pairs":[{"pic":"🥛","a":"milk","b":"il latte"},{"pic":"🦹","a":"enemy","b":"il nemico"},{"pic":"🧱","a":"wall","b":"il muro"},{"pic":"📷","a":"photo","b":"la foto"},{"pic":"✂️","a":"scissors","b":"le forbici"}]},
     {"type":"words","id":"b1-yours-words"},
     {"type":"exercise","ex":{"id":"b1-yours-listen","kind":"listen","mode":"meaning","sentenceId":"b5","options":["The scissors cut the virus.","The scissors look for the milk.","The virus cuts the scissors."],"answer":0,"tags":["story:part2"],"hint":"","explain":""}}
    ],
    "prompt":"Di che cosa hai paura?",
    "en":"What are you afraid of?",
    "hints":["Say what scares you and what you do then, in short sentences: ho paura del buio, faccio due passi.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"ho paura","en":"I'm afraid"},
     {"group":"Verbi","it":"faccio due passi","en":"I go for a little walk"},
     {"group":"Verbi","it":"chiamo","en":"I call"},
     {"group":"Cose","it":"il buio","en":"the dark"},
     {"group":"Cose","it":"i ragni","en":"spiders"},
     {"group":"Cose","it":"i cani","en":"dogs"},
     {"group":"Cose","it":"un amico","en":"a friend"}
    ],
    "frames":[
     {"it":"___ paura del buio.","en":"I … afraid of the dark.","options":[["!Ho|am","Hai|am","Ha|am"]],"ask":["avere"],"why":["io: ho."]},
     {"it":"Il mio amico ___ paura dei ragni.","en":"My friend … afraid of spiders.","options":[["!ha|is","ho|is","hanno|is"]],"ask":["avere"],"why":["lui: ha."]},
     {"it":"Quando ho paura, ___ due passi.","en":"When I'm afraid, I … a little walk.","options":[["!faccio|go for","fa|go for","fanno|go for"]],"ask":["fare"],"why":["io: faccio."]},
     {"it":"Non ho paura ___.","en":"I'm not afraid …","options":[["dei virus|of viruses","dei cani|of dogs","di niente|of anything"]]}
    ],
    "starter":"Ho paura…",
    "minWords":12,
    "lessonWords":["latte","nemico","muro","foto","forbici","paura"],
    "example":"Ho paura del buio, ma solo un po'. Il mio amico ha paura dei ragni. Quando ho paura, faccio due passi. Non ho paura dei virus!",
    "speaking":{
     "prompt":"Di che cosa hai paura? Dillo a voce.",
     "en":"What are you afraid of? Say it out loud."
    }
   },
   "funFact":{
    "title":"Il mangiatore di batteri",
    "titleEn":"The Bacteria Eater",
    "fact":"I virus dei batteri hanno un nome greco: batteriofagi. Vuol dire «mangiatori di batteri». Lo scienziato Félix d'Hérelle inventa questo nome nel 1917.",
    "factEn":"The viruses of bacteria have a Greek name: bacteriophages. It means «bacteria eaters». The scientist Félix d'Hérelle invents this name in 1917.",
    "imageId":"batteri-phages",
    "sourceIds":["aai-phage-name"],
    "kind":"letter",
    "tags":["science","words"],
    "original":{
     "text":"φαγεῖν (phagein)",
     "lang":"grc",
     "langName":"Greco antico · ancient Greek",
     "ref":"mangiare · to eat"
    }
   },
   "atlas":{
    "topic":"Le parole della scienza",
    "place":"Ovunque sulla Terra",
    "era":"1917"
   },
   "images":[
    {
     "id":"batteri-phages",
     "src":"images/be344de0795a.avif",
     "title":"Phage.jpg",
     "creator":"Professor Graham Beards",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Phage.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"Electron microscope photo: many tiny viruses with round heads and thin tails, attached to the wall of a bacterium",
     "caption":"Virus su un batterio.",
     "ratio":0.8544444444444445
    },
    {
     "id":"batteri-sem",
     "src":"images/a029546bf65a.jpg",
     "title":"A rod-shaped bacterium under the scanning electron microscope",
     "creator":"CDC / Evangeline Sowers, Janice Carr",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"Scanning electron microscope photo of one rod-shaped bacterium on a filter full of round holes, with a 2 micrometre scale bar",
     "caption":"Un batterio al microscopio.",
     "ratio":1.4705882352941178
    },
    {
     "id":"batteri-yogurt",
     "src":"images/a255b5beaa98.avif",
     "title":"Yoghurt in bowl 011715.jpg",
     "creator":"Susan Slater",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A small glass bowl of white yogurt with a piece of fruit, on a wooden table",
     "caption":"Lo yogurt.",
     "ratio":1.146131805157593
    },
    {
     "id":"batteri-scienziate",
     "src":"images/971d735c0dce.avif",
     "title":"Emmanuelle Charpentier and Jennifer Doudna.jpg",
     "creator":"Bianca Fioretti, Hallbauer & Fioretti (Charpentier); Duncan.Hull and The Royal Society (Doudna)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"Two portraits side by side: Emmanuelle Charpentier, with dark curly hair, and Jennifer Doudna, with fair hair",
     "caption":"Charpentier e Doudna.",
     "ratio":2.109704641350211
    }
   ],
   "sources":[
    {
     "id":"yogurt-cfr",
     "official":true,
     "label":"U.S. Code of Federal Regulations, 21 CFR § 131.200 «Yogurt»",
     "url":"https://www.law.cornell.edu/cfr/text/21/131.200",
     "note":"Yogurt is made with the bacteria Lactobacillus delbrueckii subsp. bulgaricus and Streptococcus thermophilus."
    },
    {
     "id":"britannica-lytic",
     "label":"Encyclopaedia Britannica, «Study how bacteriophages replicate by injecting nucleic acid into a bacteria cell to create virions»",
     "url":"https://www.britannica.com/video/72951/cycle-infection-results-host-cell-death-release",
     "note":"A phage injects its nucleic acid; the host makes new viruses and bursts, releasing up to 300 new virions."
    },
    {
     "id":"nature-microbio-numbers",
     "label":"Nature Reviews Microbiology, «Microbiology by numbers» (2011)",
     "url":"https://www.nature.com/articles/nrmicro2644",
     "note":"About 1 × 10³¹ viruses on Earth, a rough estimate."
    },
    {
     "id":"scientist-ocean-viruses",
     "label":"J. S. Weitz and S. W. Wilhelm, «An Ocean of Viruses», The Scientist (2013)",
     "url":"https://www.the-scientist.com/an-ocean-of-viruses-39112",
     "note":"An estimated 10³¹ viruses on Earth, a hundred million times more than the stars in the universe; most viruses infect microbes."
    },
    {
     "id":"esa-stars",
     "official":true,
     "label":"European Space Agency, «How many stars are there in the Universe»",
     "url":"https://www.esa.int/Science_Exploration/Space_Science/Herschel/How_many_stars_are_there_in_the_Universe",
     "note":"Something like 10²² to 10²⁴ stars in the Universe, a rough number."
    },
    {
     "id":"quanta-ancient-war",
     "label":"Quanta Magazine, V. Callier, «The Ancient Weapons Active in Your Immune System Today» (2026)",
     "url":"https://www.quantamagazine.org/the-ancient-weapons-active-in-your-immune-system-today-20260415/",
     "note":"Bacteria and the viruses that infect them have fought for billions of years."
    },
    {
     "id":"kinesis-crispr",
     "label":"Kinesis Magazine, «From Bacterial Mystery to Nobel-Winning Tool»",
     "url":"https://kinesismagazine.com/2021/01/28/the-crispr-chronology/",
     "note":"1987: Ishino's team in Osaka finds odd repeated DNA in E. coli; 2007: Danisco scientists with yogurt bacteria show CRISPR is adaptive immunity; 2012: the system is repurposed."
    },
    {
     "id":"broad-crispr-timeline",
     "official":true,
     "label":"Broad Institute, «CRISPR Timeline»",
     "url":"https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/crispr-timeline",
     "note":"In 2005 Mojica reported that the repeat spacers matched phage DNA; another group found similar results independently; Horvath and colleagues showed in 2007 that new phage DNA is added to the CRISPR array."
    },
    {
     "id":"barrangou-2007",
     "label":"R. Barrangou et al., «CRISPR provides acquired resistance against viruses in prokaryotes», Science 315 (23 March 2007)",
     "url":"https://pure.psu.edu/en/publications/crispr-provides-acquired-resistance-against-viruses-in-prokaryote/",
     "note":"In Streptococcus thermophilus, bacteria that survive a phage add new spacers from its genome, and resistance depends on the spacer."
    },
    {
     "id":"jinek-2012",
     "label":"M. Jinek, K. Chylinski, I. Fonfara, M. Hauer, J. Doudna, E. Charpentier, «A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity», Science 337 (2012)",
     "url":"https://agris.fao.org/search/en/records/65df80914c5aef494fe315e4",
     "note":"Two RNAs direct the Cas9 protein to cut invading DNA; engineered RNA can program Cas9 to cut chosen DNA sequences (published online 28 June 2012)."
    },
    {
     "id":"nobel-2020-popular",
     "official":true,
     "label":"NobelPrize.org, «Popular information: The Nobel Prize in Chemistry 2020»",
     "url":"https://www.nobelprize.org/prizes/chemistry/2020/popular-information/",
     "note":"Charpentier (born in Juvisy-sur-Orge, France) and Doudna (born in Washington, D.C.) won «for the development of a method for genome editing»; Charpentier studied Streptococcus pyogenes; a surviving bacterium adds a piece of virus code as a memory; in 2012 they joined two RNAs into one guide RNA and changed it to cut chosen DNA."
    },
    {
     "id":"scientist-yogurt-crispr",
     "label":"The Scientist, K. Grens, «There's CRISPR in Your Yogurt» (1 January 2015)",
     "url":"https://www.gwern.net/docs/www/www.the-scientist.com/679a6db50d4cb23fb7f66678d4ebfe4b2de526f1.html",
     "note":"DuPont (owner of Danisco) began «vaccinating» bacterial strains in 2007, launched its first CRISPR-enhanced cheese culture in 2012, and by 2015 said all its S. thermophilus cultures were optimised this way."
    },
    {
     "id":"soci-gene-genius",
     "label":"Chemistry & Industry (SCI), «Gene genius» (2015)",
     "url":"https://www.soci.org/chemistry-and-industry/cni-data/2015/10/gene-genius",
     "note":"Phage-resistant starter cultures are valued by dairy makers; they come from repeated phage exposure, not direct genetic modification; CRISPR-Cas9 edited mouse and human cells by 2013."
    },
    {
     "id":"chemworld-niche-nobel",
     "label":"Chemistry World, «How CRISPR went from niche to Nobel»",
     "url":"https://www.chemistryworld.com/features/how-crispr-went-from-niche-to-nobel/4012604.article",
     "note":"The collaboration began in a café in San Juan, Puerto Rico, in 2011, at a microbiology conference."
    },
    {
     "id":"hackaday-meeting",
     "label":"Hackaday, «Emmanuelle Charpentier and Jennifer Doudna sharpened Mother Nature's genetic scissors and won the Nobel for it»",
     "url":"https://hackaday.com/2020/11/03/emmanuelle-charpentier-and-jennifer-doudna-sharpened-mother-natures-genetic-scissors-and-won-the-nobel-for-it",
     "note":"They met by chance in a café at a 2011 conference in Puerto Rico; the next day, on a stroll through the old streets, they decided to work together."
    },
    {
     "id":"the-first-two-women",
     "label":"Times Higher Education, «History made as two female scientists take Nobel Prize in Chemistry»",
     "url":"https://www.timeshighereducation.com/news/history-made-two-female-scientists-take-nobel-prize-chemistry",
     "note":"The first time in history that two women have shared a Nobel Prize for chemistry; the sixth and seventh women to win it."
    },
    {
     "id":"aai-phage-name",
     "label":"American Association of Immunologists, «Bacteria Eaters: The “Twort-d’Herelle Phenomenon”»",
     "url":"https://www.aai.org/About/History/History-Articles-Keep-for-Hierarchy/Bacteria-Eaters-The-Twort-d%E2%80%99Herelle-Phenomenon%E2%80%9D",
     "note":"Bacteriophage means «bacteria eater» (Greek phagein, to devour); Félix d'Hérelle coined it in 1917."
    },
    {
     "id":"common-2019",
     "label":"J. Common et al., «CRISPR-Cas immunity leads to a coevolutionary arms race between Streptococcus thermophilus and lytic phage», Phil. Trans. R. Soc. B (2019)",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6452269",
     "note":"CRISPR-Cas is found in about 50% of bacteria and 90% of archaea."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "come-funziona":{
  "journey":{
   "id":"crispr/come-funziona@A2",
   "lessonKey":"crispr/come-funziona",
   "level":"A2",
   "minutes":20,
   "title":"Come funziona CRISPR",
   "titleEn":"How CRISPR Works",
   "plainKickers":true,
   "labels":{
    "hook":"Le forbici e la guida",
    "practice1":"Pattern",
    "practice2":"Ripasso: come funziona CRISPR"
   },
   "hook":{
    "imageId":"cr3-cas9",
    "imageIds":[],
    "question":"Nel DNA ci sono tre miliardi di lettere. Come fanno le forbici di CRISPR a trovare il punto giusto?",
    "en":"DNA has three billion letters. How do the CRISPR scissors find the right spot?",
    "prediction":{
     "options":[{"it":"Cercano una guida di circa venti lettere","en":"They look for a guide of about twenty letters"},{"it":"Guardano il DNA con un microscopio","en":"They look at the DNA with a microscope"},{"it":"Tagliano in un punto a caso","en":"They cut at a random spot"}],
     "answer":"With a guide: a short text of about twenty letters. The scissors move along the DNA and cut only where the letters match."
    },
    "intro":{
     "it":"Ciao! Oggi scopriamo come funzionano le forbici di CRISPR, passo dopo passo.",
     "en":"Hi! Today we find out how the CRISPR scissors work, step by step."
    },
    "warmup":[
     {"it":"la guida","en":"guide"},
     {"it":"cercare","en":"to look for"},
     {"it":"il taglio","en":"cut"},
     {"it":"riparare","en":"to repair"},
     {"it":"la matita","en":"pencil"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you keep losing, and how you find it again."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: what CRISPR actually stands for. It's a mouthful."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la ricerca",
     "title":"Le forbici e la guida",
     "titleEn":"The scissors and the guide",
     "blocks":[{"type":"image","imageId":"cr3-cas9","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"CRISPR ha due parti.","en":"CRISPR has two parts."},{"id":"a2","it":"La prima sono le forbici: una proteina che si chiama Cas9.","en":"The first is the scissors: a protein called Cas9."},{"id":"a3","it":"La seconda è la foto del ricercato: un piccolo testo genetico di circa venti lettere, che si chiama guida.","en":"The second is the wanted poster: a short piece of genetic text, about twenty letters long, called the guide."},{"id":"a4","it":"La guida dice alle forbici che cosa cercare.","en":"The guide tells the scissors what to look for."},{"id":"a5","it":"Le forbici portano la guida con sé e si muovono lungo il DNA, lettera per lettera.","en":"The scissors carry the guide with them and move along the DNA, letter by letter."}]},{"type":"guide","id":"cr3-guide","prompt":"Muovi le forbici: dove sono uguali le lettere?","en":"Move the scissors: where do the letters match?","guide":"GATTC","strand":"CGATAGCCTGATTCAAGT","done":{"it":"Trovato! Le lettere sono tutte uguali: le forbici tagliano.","en":"Found it! All the letters match: the scissors cut."}},{"type":"p","sentences":[{"id":"a6","it":"Quando le lettere sono tutte uguali, le forbici tagliano i due filamenti della scala del DNA.","en":"When all the letters match, the scissors cut both strands of the DNA ladder."},{"id":"a7","it":"Venti lettere sembrano poche, ma bastano per trovare un solo punto tra tre miliardi.","en":"Twenty letters sound like very few, but they are enough to find one spot among three billion."}]},{"type":"fox","line":{"expression":"wink","text":"You found the answer to my first question! Twenty letters are all the scissors need to find one spot among three billion."}},{"type":"useful","id":"cr3a2-u-cerchi","it":"Che cosa stai cercando?","en":"What are you looking for?","when":"When a friend is digging through their bag.","note":"«Stai cercando» = you are looking for (now)."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la riparazione",
     "title":"Il taglio si ripara",
     "titleEn":"The cut gets repaired",
     "blocks":[{"type":"image","imageId":"cr3-recipe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Un taglio nel DNA è un'emergenza, quindi la cellula lo ripara subito.","en":"A cut in DNA is an emergency, so the cell repairs it straight away."},{"id":"b2","it":"Ci sono due modi per ripararlo.","en":"There are two ways to repair it."},{"id":"b3","it":"Il modo veloce è attaccare di nuovo le due parti.","en":"The fast way is to stick the two ends back together."},{"id":"b4","it":"È rapido, ma spesso si perdono o si aggiungono alcune lettere.","en":"It's quick, but often a few letters get lost or added."},{"id":"b5","it":"Allora la ricetta non ha più senso e il gene si spegne.","en":"Then the recipe stops making sense and the gene switches off."},{"id":"b6","it":"È come strappare una pagina da un libro di cucina.","en":"It's like tearing a page out of a cookbook."}]},{"type":"match","id":"cr3a2-match","prompt":"Abbina: che cosa succede?","en":"Match: what happens?","pairs":[{"pic":"⚡","a":"il modo veloce","aEn":"the fast way","b":"si perdono delle lettere"},{"pic":"📄","a":"una pagina strappata","aEn":"a torn-out page","b":"il gene si spegne"},{"pic":"🔍","a":"il modo attento","aEn":"the careful way","b":"si copia un modello"}],"done":{"it":"Esatto: veloce, ma con qualche errore.","en":"Exactly: fast, but with a few mistakes."}},{"type":"p","sentences":[{"id":"b7","it":"Il modo attento è copiare il testo che manca da un modello.","en":"The careful way is to copy the missing text from a model."},{"id":"b8","it":"Se gli scienziati danno alla cellula un modello con un testo nuovo, la cellula lo copia.","en":"If scientists give the cell a model with new text, the cell copies it in."},{"id":"b9","it":"Così si può scrivere qualcosa di nuovo.","en":"That way you can write something new.","gap":{"id":"cr3a2-gap-puo","answer":"può","options":["puoi","può","possono"]}}]},{"type":"fox","line":{"expression":"thinking","text":"Tear a page out of a cookbook and dinner gets… creative."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · gli strumenti",
     "title":"Una cassetta degli attrezzi",
     "titleEn":"A toolbox, not just scissors",
     "blocks":[{"type":"image","imageId":"cr3-toolbox","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Le forbici sono forti, ma tagliare tutti e due i filamenti è un po' rischioso.","en":"Scissors are strong, but cutting both strands is a bit risky."},{"id":"c2","it":"Per questo gli scienziati hanno inventato strumenti nuovi.","en":"So scientists have invented new tools."},{"id":"c3","it":"La matita cambia una sola lettera, per esempio una C in una T, senza tagliare la scala.","en":"The pencil changes one single letter, for example a C into a T, without cutting the ladder."},{"id":"c4","it":"Trova e sostituisci cerca un pezzetto di testo e lo riscrive, come sul computer.","en":"Find-and-replace looks for a short piece of text and rewrites it, like on a computer."},{"id":"c5","it":"L'interruttore usa delle forbici senza lama: non possono tagliare.","en":"The light switch uses blunt scissors: they can't cut."},{"id":"c6","it":"Stanno sopra un gene e lo accendono o lo spengono, senza cambiare nemmeno una lettera.","en":"They sit on a gene and switch it on or off, without changing a single letter."}]},{"type":"sort","id":"cr3a2-sort","title":{"it":"Quale strumento?","en":"Which tool?"},"prompt":"Che cosa devi fare? Scegli lo strumento giusto.","en":"What do you need to do? Choose the right tool.","bins":[{"id":"forbici","it":"Le forbici","en":"The scissors"},{"id":"matita","it":"La matita","en":"The pencil"},{"id":"trova","it":"Trova e sostituisci","en":"Find-and-replace"},{"id":"interruttore","it":"L'interruttore","en":"The light switch"}],"items":[{"it":"Correggere una sola lettera.","en":"Fix one single letter.","bin":"matita","why":{"it":"La matita cambia una lettera senza tagliare.","en":"The pencil changes one letter without cutting."}},{"it":"Spegnere un gene.","en":"Switch a gene off.","bin":"interruttore","why":{"it":"L'interruttore non cambia nessuna lettera.","en":"The light switch changes no letters."}},{"it":"Riscrivere un pezzetto di testo.","en":"Rewrite a short piece of text.","bin":"trova","why":{"it":"Trova e sostituisci riscrive il testo.","en":"Find-and-replace rewrites the text."}},{"it":"Tagliare il DNA in un punto preciso.","en":"Cut the DNA at an exact spot.","bin":"forbici","why":{"it":"Le forbici tagliano i due filamenti.","en":"The scissors cut both strands."}}],"done":{"it":"Ora conosci gli strumenti.","en":"Now you know the tools."}},{"type":"p","sentences":[{"id":"c7","it":"Nella prossima lezione vediamo dove si usano ogni giorno: nel cibo.","en":"In the next lesson we'll see where they're used every day: in our food."}]},{"type":"fox","line":{"expression":"neutral","text":"Scissors, pencil, find-and-replace, light switch. It's basically a stationery shop."}}]
    }
   ],
   "annotations":{
    "foto":{
     "lemma":"foto",
     "en":"photo (here: the wanted poster)",
     "pos":"noun, feminine"
    },
    "scala":{
     "lemma":"scala",
     "en":"ladder (the twisted ladder of DNA); also staircase",
     "pos":"noun, feminine"
    },
    "lama":{
     "lemma":"lama",
     "en":"blade",
     "pos":"noun, feminine"
    },
    "guida":{
     "lemma":"guida",
     "en":"guide (a short piece of genetic text)",
     "pos":"noun, feminine"
    },
    "matita":{
     "lemma":"matita",
     "en":"pencil",
     "pos":"noun, feminine"
    },
    "interruttore":{
     "lemma":"interruttore",
     "en":"light switch",
     "pos":"noun, masculine"
    }
   },
   "phrases":[
    {
     "it":"lettera per lettera",
     "en":"letter by letter"
    },
    {
     "it":"senza lama",
     "en":"blunt (without a blade)"
    },
    {
     "it":"un po' rischioso",
     "en":"a bit risky"
    },
    {
     "it":"libro di cucina",
     "en":"cookbook"
    },
    {
     "it":"passo dopo passo",
     "en":"step by step"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g44",
    "title":"Le forbici possono tagliare: potere, volere, dovere",
    "titleEn":"The scissors can cut: potere, volere, dovere",
    "slides":[
     {"tab":"Le forme","title":"Can, want, must + infinitive","sub":"Potere, volere and dovere are followed by the infinitive.","columns":[{"head":"potere","accent":true,"rows":[{"left":"io","it":"{posso}"},{"left":"tu","it":"{puoi}"},{"left":"lui/lei","it":"{può}"},{"left":"noi","it":"{possiamo}"},{"left":"voi","it":"{potete}"},{"left":"loro","it":"{possono}"}]},{"head":"volere","accent":true,"rows":[{"left":"io","it":"{voglio}"},{"left":"tu","it":"{vuoi}"},{"left":"lui/lei","it":"{vuole}"},{"left":"noi","it":"{vogliamo}"},{"left":"voi","it":"{volete}"},{"left":"loro","it":"{vogliono}"}]},{"head":"dovere","accent":true,"rows":[{"left":"io","it":"{devo}"},{"left":"tu","it":"{devi}"},{"left":"lui/lei","it":"{deve}"},{"left":"noi","it":"{dobbiamo}"},{"left":"voi","it":"{dovete}"},{"left":"loro","it":"{devono}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Così si {può} scrivere qualcosa di nuovo.","en":"That way you can write something new.","note":"si può = one can"},{"it":"L'interruttore usa delle forbici senza lama: non {possono} tagliare.","en":"The light switch uses blunt scissors: they can't cut.","note":"loro: possono"}],"fox":"At the bar: «Posso avere un caffè?» May I have a coffee?"}
    ],
    "more":["The verb after potere, volere and dovere stays in the infinitive: possono tagliare.","Si può = one can: «Qui si può fumare?» Can you smoke here?"]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr3a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g44"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr3a2-order",
     "kind":"order",
     "tags":["story:part1","story:part2"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["La guida dice alle forbici che cosa cercare.","Le forbici si muovono lungo il DNA.","Le lettere sono uguali: le forbici tagliano.","La cellula ripara il taglio."],
     "hint":"First the guide, then the search, then the cut, then the repair.",
     "explain":"Guide, search, cut, repair."
    },
    {
     "id":"cr3a2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"✂️","en":"the scissors","answer":"le forbici","alt":["forbici"]},{"pic":"✏️","en":"the pencil","answer":"la matita","alt":["matita"]}],
     "tags":["vocab:forbici","vocab:matita"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr3a2-gap-possono",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Le forbici senza lama non ___ tagliare.",
     "en":"Blunt scissors can't cut.",
     "answer":"possono",
     "choices":["possono","può","puoi"],
     "tags":["grammar:g44","story:part3"],
     "hint":"Loro.",
     "explain":"Possono tagliare."
    },
    {
     "id":"cr3a2-odd",
     "kind":"odd",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è uno strumento?",
     "en":"Which word is not a tool?",
     "odd":3,
     "items":[{"it":"le forbici","en":"the scissors","pic":"✂️"},{"it":"la matita","en":"the pencil","pic":"✏️"},{"it":"l'interruttore","en":"the light switch","pic":"💡"},{"it":"la ricetta","en":"the recipe","pic":"📖"}],
     "why":{"it":"La ricetta è un gene, non uno strumento: gli altri tre sì.","en":"The recipe is a gene, not a tool: the other three are."}
    },
    {
     "id":"cr3a2-gaps",
     "kind":"gaps",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"La ___ dice alle forbici che cosa cercare. Quando le lettere sono uguali, le forbici ___ il DNA. Venti lettere ___ per trovare un solo punto.",
     "answers":[["guida"],["tagliano"],["bastano"]],
     "extra":["matita","cercano"],
     "done":{"it":"Perfetto: la guida è la mappa delle forbici.","en":"Perfect: the guide is the scissors' map."}
    },
    {
     "id":"cr3a2-chat",
     "kind":"chat",
     "tags":["story:part3","grammar:g44"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cr3a2-chat","turns":[{"fox":{"it":"Ciao! Voglio cambiare una sola lettera del DNA. Quale strumento devo usare?","en":"Hi! I want to change one single letter of DNA. Which tool should I use?"},"pick":{"before":"Puoi usare la ","after":": non taglia la scala.","words":[{"it":"matita"},{"it":"ricetta","why":"A recipe is a gene, not a tool."},{"it":"guida","why":"The guide points the scissors, but doesn't change letters."}],"en":"You can use the pencil: it doesn't cut the ladder."}},{"fox":{"it":"Perfetto! E se voglio solo spegnere un gene, senza cambiare lettere?","en":"Perfect! And if I only want to switch a gene off, without changing letters?"},"pick":{"before":"Allora usi l'","after":".","words":[{"it":"interruttore"},{"it":"interrompere","why":"That's a verb; we need the tool."},{"it":"inventore","why":"An inventor is a person."}],"en":"Then you use the light switch."}},{"fox":{"it":"Ma perché non usiamo sempre le forbici?","en":"But why don't we always use the scissors?"},"pick":{"before":"Perché tagliare è un po' ","after":".","words":[{"it":"rischioso"},{"it":"rapido","why":"Rapido = quick."},{"it":"rosso","why":"Rosso = red."}],"en":"Because cutting is a bit risky."}}],"end":{"it":"Ottimo: la matita per una lettera, l'interruttore per un gene.","en":"Great: the pencil for a letter, the light switch for a gene."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa cerchi spesso? E come fai a trovarlo?",
    "en":"What do you often look for? And how do you find it?",
    "hints":["Tell us about something you often lose and look for: your keys, your phone, your glasses. Use potere, volere and dovere with an infinitive: devo cercare, posso chiamare, voglio trovare.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"le chiavi","en":"the keys"},
     {"group":"Che cosa","it":"il telefono","en":"the phone"},
     {"group":"Che cosa","it":"gli occhiali","en":"the glasses"},
     {"group":"Che cosa","it":"il portafoglio","en":"the wallet"},
     {"group":"Dove","it":"in tasca","en":"in my pocket"},
     {"group":"Dove","it":"nella borsa","en":"in the bag"},
     {"group":"Dove","it":"sul tavolo","en":"on the table"},
     {"group":"Dove","it":"sotto il letto","en":"under the bed"},
     {"group":"Che cosa faccio","it":"devo guardare dappertutto","en":"I have to look everywhere"},
     {"group":"Che cosa faccio","it":"posso chiedere aiuto","en":"I can ask for help"},
     {"group":"Che cosa faccio","it":"voglio trovarlo subito","en":"I want to find it right away"}
    ],
    "frames":[
     {"it":"Cerco spesso ___.","en":"I often look for …","options":[["le chiavi","il telefono","gli occhiali","il portafoglio"]]},
     {"it":"Quando cerco qualcosa, devo ___.","en":"When I look for something, I have to …","options":[["guardare dappertutto","stare calmo","stare calma","pensare"]]},
     {"it":"Per fortuna posso ___.","en":"Luckily I can …","options":[["chiedere aiuto a un amico","chiamare il telefono","guardare nella borsa","usare una mappa"]]},
     {"it":"Alla fine ___.","en":"In the end …","options":[["lo trovo in tasca","lo trovo sul tavolo","chiedo aiuto","ne compro uno nuovo"]]}
    ],
    "starter":"Cerco spesso…",
    "minWords":20,
    "lessonWords":["cerco","cercare","posso","devo","voglio","trovare","chiavi","telefono","occhiali","tasca","aiuto","guardare"],
    "example":"Cerco spesso gli occhiali. Quando cerco qualcosa, devo guardare dappertutto. Per fortuna posso chiedere aiuto a un amico. Alla fine li trovo sul tavolo!",
    "speaking":{
     "prompt":"Racconta a voce: che cosa cerchi spesso?",
     "en":"Say it out loud: what do you often look for?"
    },
    "blocks":[
     {"type":"words","id":"cr3a2-words"},
     {"type":"exercise","ex":{"id":"cr3a2-y-build","kind":"build","en":"The guide has about twenty letters.","tiles":["La","guida","ha","circa","venti","lettere"],"extra":["ventimila"],"tags":["vocab:guida"],"hint":"La guida ha…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr3-cas9",
    "title":"Un nome lunghissimo",
    "titleEn":"A very long name",
    "fact":"CRISPR è una sigla inglese: vuol dire «brevi ripetizioni palindromiche raggruppate e separate a intervalli regolari». Una parola palindroma si legge uguale in tutti e due i sensi, come «anna» o «osso».",
    "factEn":"CRISPR is an English acronym: it stands for «clustered regularly interspaced short palindromic repeats». A palindromic word reads the same in both directions, like «anna» or «osso».",
    "sourceIds":["crispr-name"],
    "kind":"artifact",
    "tags":["science","words"]
   },
   "atlas":{
    "topic":"Le parole della scienza",
    "place":"Nel nucleo della cellula",
    "era":"2012"
   },
   "images":[
    {
     "id":"cr3-cas9",
     "src":"images/c218e2d72a1f.avif",
     "title":"Crystal Structure of Cas9 in Complex with Guide RNA and Target DNA.jpg",
     "creator":"Hiroshi Nishimasu, F. Ann Ran, Patrick D. Hsu, Silvana Konermann, Soraya I. Shehata, Naoshi Dohmae, Ryuichiro Ishitani, Feng Zhang, and Osamu Nureki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Crystal_Structure_of_Cas9_in_Complex_with_Guide_RNA_and_Target_DNA.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"A computer rendering of the Cas9 protein in dark blue, holding a glowing blue twisted ladder of DNA",
     "caption":"Cas9 con il DNA.",
     "ratio":0.6198
    },
    {
     "id":"cr3-toolbox",
     "src":"images/f0a6697e9d72.avif",
     "title":"Toolbox (49985663631).jpg",
     "creator":"Jim Griffin",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Toolbox_(49985663631).jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"An old wooden toolbox full of hand tools",
     "caption":"Una cassetta degli attrezzi.",
     "ratio":1.1901
    },
    {
     "id":"cr3-recipe",
     "src":"images/9e3d7e5dbccf.avif",
     "title":"Recipe for Aquavite.jpg",
     "creator":"A.-K. D.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Recipe_for_Aquavite.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"An old handwritten recipe book, open at a double page of recipes",
     "caption":"Una pagina di ricette.",
     "ratio":1.4876
    }
   ],
   "sources":[
    {
     "id":"jinek-2012",
     "label":"M. Jinek, K. Chylinski, I. Fonfara, M. Hauer, J. Doudna, E. Charpentier, «A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity», Science 337 (2012)",
     "url":"https://doi.org/10.1126/science.1225829",
     "note":"Cas9, guided by an RNA of about 20 letters that matches the target, cuts both strands of the DNA at that spot; the guide can be changed to aim the cut at a chosen sequence."
    },
    {
     "id":"ran-2013",
     "label":"F. A. Ran et al., «Genome engineering using the CRISPR-Cas9 system», Nature Protocols 8 (2013)",
     "url":"https://doi.org/10.1038/nprot.2013.143",
     "note":"After a double-strand break the cell repairs it either by non-homologous end joining (fast, often adds or deletes letters and can switch a gene off) or by homology-directed repair (copies a supplied template, so new text can be written in)."
    },
    {
     "id":"nobel-2020-advanced",
     "official":true,
     "label":"NobelPrize.org, «Scientific Background: The Nobel Prize in Chemistry 2020»",
     "url":"https://www.nobelprize.org/prizes/chemistry/2020/advanced-information/",
     "note":"A guide RNA directs Cas9 to a matching DNA sequence; Cas9 then cuts both strands. The cell repairs the break, which can disable a gene or, with a template, introduce a change."
    },
    {
     "id":"komor-2016",
     "label":"A. C. Komor, Y. B. Kim, M. S. Packer, J. A. Zuris, D. R. Liu, «Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage», Nature 533 (2016)",
     "url":"https://doi.org/10.1038/nature17946",
     "note":"Base editors change one DNA letter (for example C to T) without cutting both strands."
    },
    {
     "id":"anzalone-2019",
     "label":"A. V. Anzalone et al., «Search-and-replace genome editing without double-strand breaks or donor DNA», Nature 576 (2019)",
     "url":"https://doi.org/10.1038/s41586-019-1711-4",
     "note":"Prime editing searches for a target and rewrites a short stretch of DNA without a double-strand break."
    },
    {
     "id":"qi-2013",
     "label":"L. S. Qi et al., «Repurposing CRISPR as an RNA-guided platform for sequence-specific control of gene expression», Cell 152 (2013)",
     "url":"https://doi.org/10.1016/j.cell.2013.02.022",
     "note":"A Cas9 that cannot cut (dCas9) can still be aimed at a gene to switch its activity down; fused to activators it can turn genes up."
    },
    {
     "id":"crispr-name",
     "label":"R. Jansen et al., «Identification of genes that are associated with DNA repeats in prokaryotes», Molecular Microbiology 43 (2002)",
     "url":"https://doi.org/10.1046/j.1365-2958.2002.02839.x",
     "note":"The acronym CRISPR (clustered regularly interspaced short palindromic repeats) was proposed in this paper."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/come-funziona@A1",
   "lessonKey":"crispr/come-funziona",
   "level":"A1",
   "minutes":15,
   "title":"Come funziona CRISPR",
   "titleEn":"How CRISPR Works",
   "plainKickers":true,
   "labels":{
    "hook":"Le forbici e la guida",
    "practice1":"Pattern",
    "practice2":"Ripasso: come funziona CRISPR"
   },
   "hook":{
    "imageId":"cr3-cas9",
    "imageIds":[],
    "question":"Come trovano le forbici di CRISPR il punto giusto nel DNA?",
    "en":"How do the CRISPR scissors find the right spot in the DNA?",
    "prediction":{
     "options":[{"it":"Con una guida: un piccolo testo","en":"With a guide: a short text"},{"it":"Con gli occhi","en":"With their eyes"},{"it":"A caso","en":"At random"}],
     "answer":"With a guide: a short text of about twenty letters. The scissors cut only where the letters match."
    },
    "intro":{
     "it":"Ciao! Oggi vediamo come lavorano le forbici di CRISPR.",
     "en":"Hi! Today we see how the CRISPR scissors work."
    },
    "warmup":[
     {"it":"la guida","en":"guide"},
     {"it":"cercare","en":"to look for"},
     {"it":"il taglio","en":"cut"},
     {"it":"riparare","en":"to repair"},
     {"it":"la matita","en":"pencil"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what do you often look for? Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: what CRISPR actually stands for. It's a mouthful."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la ricerca",
     "title":"Le forbici e la guida",
     "titleEn":"The scissors and the guide",
     "blocks":[{"type":"image","imageId":"cr3-cas9","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"CRISPR ha due parti.","en":"CRISPR has two parts."},{"id":"a2","it":"La prima parte sono le forbici. Si chiamano Cas9.","en":"The first part is the scissors. They are called Cas9."},{"id":"a3","it":"La seconda parte è la guida: un piccolo testo di venti lettere.","en":"The second part is the guide: a short text of twenty letters."}]},{"type":"fox","line":{"expression":"curious","text":"Think of the guide as a wanted poster. The scissors carry it along the DNA and check the letters one by one."}},{"type":"guide","id":"cr3-guide","prompt":"Muovi le forbici: dove sono uguali le lettere?","en":"Move the scissors: where do the letters match?","guide":"GATTC","strand":"CGATAGCCTGATTCAAGT","done":{"it":"Trovato! Le lettere sono tutte uguali.","en":"Found it! All the letters match."}},{"type":"p","sentences":[{"id":"a4","it":"Le lettere sono uguali? Allora le forbici tagliano!","en":"Do the letters match? Then the scissors cut!"},{"id":"a5","it":"Le forbici tagliano il DNA.","en":"The scissors cut the DNA.","gap":{"id":"cr3a1-gap-tagliano","answer":"tagliano","options":["taglia","tagliano","tagli"]}},{"id":"a6","it":"Venti lettere bastano per trovare un solo punto nel DNA.","en":"Twenty letters are enough to find one spot in the DNA."}]},{"type":"fox","line":{"expression":"wink","text":"You found the answer to my first question! The DNA has three billion letters, and twenty are enough to find the right spot."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la riparazione",
     "title":"Il taglio si ripara",
     "titleEn":"The cut gets repaired",
     "blocks":[{"type":"image","imageId":"cr3-recipe","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"C'è un taglio nel DNA. La cellula lo ripara subito.","en":"There's a cut in the DNA. The cell repairs it straight away."},{"id":"b2","it":"Primo modo: attacca le due parti. È veloce, ma si perdono delle lettere.","en":"First way: stick the two ends together. It's fast, but some letters get lost."},{"id":"b3","it":"Il gene si spegne: è come una pagina strappata.","en":"The gene switches off: it's like a torn-out page."}]},{"type":"fox","line":{"expression":"thinking","text":"Fast repair, missing letters: the recipe no longer works. Scientists use this when they want a gene switched off."}},{"type":"match","id":"cr3a1-match","prompt":"Abbina: che cosa succede?","en":"Match: what happens?","pairs":[{"pic":"⚡","a":"il modo veloce","aEn":"the fast way","b":"si perdono delle lettere"},{"pic":"📄","a":"una pagina strappata","aEn":"a torn-out page","b":"il gene si spegne"},{"pic":"🔍","a":"il modo attento","aEn":"the careful way","b":"si copia un modello"}],"done":{"it":"Esatto!","en":"Exactly!"}},{"type":"p","sentences":[{"id":"b4","it":"Secondo modo: copia un modello. È più lento, ma preciso.","en":"Second way: copy a model. It's slower, but precise."},{"id":"b5","it":"Gli scienziati danno alla cellula un testo nuovo. La cellula lo copia.","en":"Scientists give the cell new text. The cell copies it."}]},{"type":"fox","line":{"expression":"neutral","text":"That's how scientists can write something new into the DNA: the cell copies their model instead of the old text."}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · gli strumenti",
     "title":"Una cassetta degli attrezzi",
     "titleEn":"A toolbox, not just scissors",
     "blocks":[{"type":"image","imageId":"cr3-toolbox","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Le forbici sono forti, ma tagliare è un po' rischioso.","en":"Scissors are strong, but cutting is a bit risky."},{"id":"c2","it":"Per questo gli scienziati hanno altri strumenti.","en":"So scientists have other tools."},{"id":"c3","it":"La matita cambia una sola lettera.","en":"The pencil changes one single letter."},{"id":"c4","it":"Trova e sostituisci riscrive un pezzetto di testo.","en":"Find-and-replace rewrites a short piece of text."},{"id":"c5","it":"L'interruttore accende o spegne un gene.","en":"The light switch turns a gene on or off."}]},{"type":"fox","line":{"expression":"curious","text":"The pencil and the light switch don't cut anything. The light switch doesn't even change a letter: it just presses on the gene."}},{"type":"sort","id":"cr3a1-sort","title":{"it":"Quale strumento?","en":"Which tool?"},"prompt":"Che cosa devi fare? Scegli lo strumento giusto.","en":"What do you need to do? Choose the right tool.","bins":[{"id":"forbici","it":"Le forbici","en":"The scissors"},{"id":"matita","it":"La matita","en":"The pencil"},{"id":"trova","it":"Trova e sostituisci","en":"Find-and-replace"},{"id":"interruttore","it":"L'interruttore","en":"The light switch"}],"items":[{"it":"Correggere una sola lettera.","en":"Fix one single letter.","bin":"matita","why":{"it":"La matita cambia una lettera.","en":"The pencil changes one letter."}},{"it":"Spegnere un gene.","en":"Switch a gene off.","bin":"interruttore","why":{"it":"L'interruttore spegne un gene.","en":"The light switch turns a gene off."}},{"it":"Riscrivere un pezzetto di testo.","en":"Rewrite a short piece of text.","bin":"trova","why":{"it":"Trova e sostituisci riscrive il testo.","en":"Find-and-replace rewrites the text."}},{"it":"Tagliare il DNA in un punto preciso.","en":"Cut the DNA at an exact spot.","bin":"forbici","why":{"it":"Le forbici tagliano il DNA.","en":"The scissors cut the DNA."}}],"done":{"it":"Ora conosci gli strumenti.","en":"Now you know the tools."}},{"type":"p","sentences":[{"id":"c6","it":"Nella prossima lezione: CRISPR nel cibo!","en":"In the next lesson: CRISPR in food!"}]}]
    }
   ],
   "annotations":{
    "foto":{
     "lemma":"foto",
     "en":"photo (here: the wanted poster)",
     "pos":"noun, feminine"
    },
    "scala":{
     "lemma":"scala",
     "en":"ladder (the twisted ladder of DNA); also staircase",
     "pos":"noun, feminine"
    },
    "lama":{
     "lemma":"lama",
     "en":"blade",
     "pos":"noun, feminine"
    },
    "guida":{
     "lemma":"guida",
     "en":"guide (a short piece of genetic text)",
     "pos":"noun, feminine"
    },
    "matita":{
     "lemma":"matita",
     "en":"pencil",
     "pos":"noun, feminine"
    },
    "interruttore":{
     "lemma":"interruttore",
     "en":"light switch",
     "pos":"noun, masculine"
    }
   },
   "phrases":[
    {
     "it":"un po' rischioso",
     "en":"a bit risky"
    },
    {
     "it":"senza lama",
     "en":"blunt (without a blade)"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g03",
    "title":"Cerca, tagliano: il presente dei verbi in -are",
    "titleEn":"Looks for, they cut: the present of -are verbs",
    "slides":[
     {"tab":"Le forme","title":"-are verbs: change the ending","sub":"Tagliare → io taglio, tu tagli, lui/lei taglia, noi tagliamo, voi tagliate, loro tagliano.","columns":[{"head":"tagliare","accent":true,"rows":[{"left":"io","it":"{taglio}"},{"left":"tu","it":"{tagli}"},{"left":"lui/lei","it":"{taglia}"},{"left":"noi","it":"{tagliamo}"},{"left":"voi","it":"{tagliate}"},{"left":"loro","it":"{tagliano}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Le forbici {tagliano} il DNA.","en":"The scissors cut the DNA.","note":"loro: -ano"},{"it":"La matita {cambia} una sola lettera.","en":"The pencil changes one single letter.","note":"lui/lei: -a"}],"fox":"A friend asks if you're cooking: «Cucini tu?» Yes: «Cucino io!»"}
    ],
    "more":["Loro always ends in -ano: tagliano, cercano, cambiano.","Lui/lei ends in -a: taglia, cerca, cambia."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr3a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr3a1-order",
     "kind":"order",
     "tags":["story:part1","story:part2"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["La guida dice che cosa cercare.","Le forbici tagliano il DNA.","La cellula ripara il taglio."],
     "hint":"Guide, cut, repair.",
     "explain":"Guide, cut, repair."
    },
    {
     "id":"cr3a1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"✂️","en":"the scissors","answer":"le forbici","alt":["forbici"]},{"pic":"✏️","en":"the pencil","answer":"la matita","alt":["matita"]}],
     "tags":["vocab:forbici","vocab:matita"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr3a1-gap-taglia",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"La matita ___ una sola lettera.",
     "en":"The pencil changes one single letter.",
     "answer":"cambia",
     "choices":["cambia","cambiano","cambio"],
     "tags":["grammar:g03","story:part3"],
     "hint":"Lui/lei: -a.",
     "explain":"Cambia."
    },
    {
     "id":"cr3a1-odd",
     "kind":"odd",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è uno strumento?",
     "en":"Which word is not a tool?",
     "odd":3,
     "items":[{"it":"le forbici","en":"the scissors","pic":"✂️"},{"it":"la matita","en":"the pencil","pic":"✏️"},{"it":"l'interruttore","en":"the light switch","pic":"💡"},{"it":"la ricetta","en":"the recipe","pic":"📖"}],
     "why":{"it":"La ricetta è un gene, non uno strumento.","en":"The recipe is a gene, not a tool."}
    },
    {
     "id":"cr3a1-chat",
     "kind":"chat",
     "tags":["story:part3","grammar:g03"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cr3a1-chat","turns":[{"fox":{"it":"Ciao! Voglio cambiare una sola lettera. Che cosa uso?","en":"Hi! I want to change one single letter. What do I use?"},"pick":{"before":"Usi la ","after":".","words":[{"it":"matita"},{"it":"ricetta","why":"A recipe is a gene, not a tool."},{"it":"guida","why":"The guide doesn't change letters."}],"en":"You use the pencil."}},{"fox":{"it":"E per spegnere un gene?","en":"And to switch a gene off?"},"pick":{"before":"Usi l'","after":".","words":[{"it":"interruttore"},{"it":"interrompere","why":"That's a verb; we need the tool."},{"it":"inventore","why":"An inventor is a person."}],"en":"You use the light switch."}}],"end":{"it":"Bravo: la matita per una lettera, l'interruttore per un gene.","en":"Well done: the pencil for a letter, the light switch for a gene."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa cerchi spesso?",
    "en":"What do you often look for?",
    "hints":["Tell us about something you often look for: your keys, your phone, your glasses. Short sentences are perfect.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"le chiavi","en":"the keys"},
     {"group":"Che cosa","it":"il telefono","en":"the phone"},
     {"group":"Che cosa","it":"gli occhiali","en":"the glasses"},
     {"group":"Dove","it":"in tasca","en":"in my pocket"},
     {"group":"Dove","it":"nella borsa","en":"in the bag"},
     {"group":"Dove","it":"sul tavolo","en":"on the table"}
    ],
    "frames":[
     {"it":"Cerco spesso ___.","en":"I often look for …","options":[["le chiavi","il telefono","gli occhiali"]]},
     {"it":"Di solito sono ___.","en":"Usually they are …","options":[["in tasca","nella borsa","sul tavolo"]]}
    ],
    "starter":"Cerco spesso…",
    "minWords":10,
    "lessonWords":["cerco","cercare","chiavi","telefono","occhiali","tasca","borsa","tavolo"],
    "example":"Cerco spesso le chiavi. Di solito sono nella borsa, ma oggi sono in tasca!",
    "speaking":{
     "prompt":"Dillo a voce: che cosa cerchi spesso?",
     "en":"Say it out loud: what do you often look for?"
    },
    "blocks":[
     {"type":"words","id":"cr3a1-words"},
     {"type":"exercise","ex":{"id":"cr3a1-y-build","kind":"build","en":"The guide has twenty letters.","tiles":["La","guida","ha","venti","lettere"],"extra":["ventimila"],"tags":["vocab:guida"],"hint":"La guida ha…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr3-cas9",
    "title":"Un nome lunghissimo",
    "titleEn":"A very long name",
    "fact":"CRISPR è una sigla inglese. Vuol dire «brevi ripetizioni palindromiche raggruppate e separate a intervalli regolari». Una parola palindroma si legge uguale in tutti e due i sensi: «anna», «osso».",
    "factEn":"CRISPR is an English acronym. It stands for «clustered regularly interspaced short palindromic repeats». A palindromic word reads the same both ways: «anna», «osso».",
    "sourceIds":["crispr-name"],
    "kind":"artifact",
    "tags":["science","words"]
   },
   "atlas":{
    "topic":"Le parole della scienza",
    "place":"Nel nucleo della cellula",
    "era":"2012"
   },
   "images":[
    {
     "id":"cr3-cas9",
     "src":"images/c218e2d72a1f.avif",
     "title":"Crystal Structure of Cas9 in Complex with Guide RNA and Target DNA.jpg",
     "creator":"Hiroshi Nishimasu, F. Ann Ran, Patrick D. Hsu, Silvana Konermann, Soraya I. Shehata, Naoshi Dohmae, Ryuichiro Ishitani, Feng Zhang, and Osamu Nureki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Crystal_Structure_of_Cas9_in_Complex_with_Guide_RNA_and_Target_DNA.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"A computer rendering of the Cas9 protein in dark blue, holding a glowing blue twisted ladder of DNA",
     "caption":"Cas9 con il DNA.",
     "ratio":0.6198
    },
    {
     "id":"cr3-toolbox",
     "src":"images/f0a6697e9d72.avif",
     "title":"Toolbox (49985663631).jpg",
     "creator":"Jim Griffin",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Toolbox_(49985663631).jpg",
     "license":"CC0",
     "licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
     "modified":false,
     "alt":"An old wooden toolbox full of hand tools",
     "caption":"Una cassetta degli attrezzi.",
     "ratio":1.1901
    },
    {
     "id":"cr3-recipe",
     "src":"images/9e3d7e5dbccf.avif",
     "title":"Recipe for Aquavite.jpg",
     "creator":"A.-K. D.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Recipe_for_Aquavite.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"An old handwritten recipe book, open at a double page of recipes",
     "caption":"Una pagina di ricette.",
     "ratio":1.4876
    }
   ],
   "sources":[
    {
     "id":"jinek-2012",
     "label":"M. Jinek, K. Chylinski, I. Fonfara, M. Hauer, J. Doudna, E. Charpentier, «A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity», Science 337 (2012)",
     "url":"https://doi.org/10.1126/science.1225829",
     "note":"Cas9, guided by an RNA of about 20 letters that matches the target, cuts both strands of the DNA at that spot; the guide can be changed to aim the cut at a chosen sequence."
    },
    {
     "id":"ran-2013",
     "label":"F. A. Ran et al., «Genome engineering using the CRISPR-Cas9 system», Nature Protocols 8 (2013)",
     "url":"https://doi.org/10.1038/nprot.2013.143",
     "note":"After a double-strand break the cell repairs it either by non-homologous end joining (fast, often adds or deletes letters and can switch a gene off) or by homology-directed repair (copies a supplied template, so new text can be written in)."
    },
    {
     "id":"nobel-2020-advanced",
     "official":true,
     "label":"NobelPrize.org, «Scientific Background: The Nobel Prize in Chemistry 2020»",
     "url":"https://www.nobelprize.org/prizes/chemistry/2020/advanced-information/",
     "note":"A guide RNA directs Cas9 to a matching DNA sequence; Cas9 then cuts both strands. The cell repairs the break, which can disable a gene or, with a template, introduce a change."
    },
    {
     "id":"komor-2016",
     "label":"A. C. Komor, Y. B. Kim, M. S. Packer, J. A. Zuris, D. R. Liu, «Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage», Nature 533 (2016)",
     "url":"https://doi.org/10.1038/nature17946",
     "note":"Base editors change one DNA letter (for example C to T) without cutting both strands."
    },
    {
     "id":"anzalone-2019",
     "label":"A. V. Anzalone et al., «Search-and-replace genome editing without double-strand breaks or donor DNA», Nature 576 (2019)",
     "url":"https://doi.org/10.1038/s41586-019-1711-4",
     "note":"Prime editing searches for a target and rewrites a short stretch of DNA without a double-strand break."
    },
    {
     "id":"qi-2013",
     "label":"L. S. Qi et al., «Repurposing CRISPR as an RNA-guided platform for sequence-specific control of gene expression», Cell 152 (2013)",
     "url":"https://doi.org/10.1016/j.cell.2013.02.022",
     "note":"A Cas9 that cannot cut (dCas9) can still be aimed at a gene to switch its activity down; fused to activators it can turn genes up."
    },
    {
     "id":"crispr-name",
     "label":"R. Jansen et al., «Identification of genes that are associated with DNA repeats in prokaryotes», Molecular Microbiology 43 (2002)",
     "url":"https://doi.org/10.1046/j.1365-2958.2002.02839.x",
     "note":"The acronym CRISPR (clustered regularly interspaced short palindromic repeats) was proposed in this paper."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "piante":{
  "journey":{
   "id":"crispr/piante@A2",
   "lessonKey":"crispr/piante",
   "level":"A2",
   "minutes":20,
   "title":"CRISPR nel piatto",
   "titleEn":"CRISPR on Your Plate",
   "plainKickers":true,
   "labels":{
    "hook":"Dal campo al mercato",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR nel piatto"
   },
   "hook":{
    "question":"Si può già comprare cibo modificato con CRISPR? E dove?",
    "en":"Can you already buy food edited with CRISPR? And where?",
    "prediction":{
     "options":[{"it":"Sì, in Giappone: un pomodoro","en":"Yes, in Japan: a tomato"},{"it":"No, esiste solo nei laboratori","en":"No, it only exists in laboratories"},{"it":"Sì, ma solo in Italia","en":"Yes, but only in Italy"}],
     "answer":"Yes. Since 2021 you can buy a CRISPR-edited tomato in Japan: it has more of a natural substance called GABA."
    },
    "intro":{
     "it":"Ciao! Oggi andiamo al mercato e vediamo che cosa può fare CRISPR per il cibo.",
     "en":"Hi! Today we go to the market and see what CRISPR can do for our food."
    },
    "warmup":[
     {"it":"la pianta","en":"plant"},
     {"it":"il seme","en":"seed"},
     {"it":"il cibo","en":"food"},
     {"it":"modificare","en":"to edit; to modify"},
     {"it":"il mercato","en":"market"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you buy at the market, and what it costs."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the tomato from Japan, the first CRISPR food on sale."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il passato",
     "title":"Abbiamo sempre cambiato il cibo",
     "titleEn":"We've always changed our food",
     "blocks":[{"type":"image","imageId":"cr4-teosinte","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Gli esseri umani cambiano le piante da diecimila anni, senza sapere niente del DNA.","en":"Humans have changed plants for ten thousand years, without knowing anything about DNA."},{"id":"a2","it":"Gli agricoltori hanno semplicemente tenuto i semi delle piante migliori.","en":"Farmers simply kept the seeds of the best plants."},{"id":"a3","it":"Il mais selvatico aveva una pannocchia minuscola, con pochi semi duri.","en":"Wild corn had a tiny cob with only a few hard seeds."},{"id":"a4","it":"Le banane selvatiche sono piene di grandi semi.","en":"Wild bananas are full of big seeds."},{"id":"a5","it":"Le mandorle selvatiche sono amare, e molte sono perfino velenose.","en":"Wild almonds are bitter, and many are even poisonous."}]},{"type":"then","id":"cr4-then","prompt":"Muovi il cursore: com'era? E com'è oggi?","en":"Move the slider: what was it like? And today?","left":"selvatico","right":"di oggi","items":[{"id":"mais","it":"il mais","en":"corn","wild":"una pannocchia piccola, con pochi semi duri","now":"una pannocchia grande, piena di semi"},{"id":"banana","it":"la banana","en":"banana","wild":"tanti semi grandi e duri","now":"quasi nessun seme"},{"id":"mandorla","it":"la mandorla","en":"almond","wild":"amara, e a volte velenosa","now":"dolce"}],"done":{"it":"Diecimila anni di scelte, un seme alla volta.","en":"Ten thousand years of choices, one seed at a time."}},{"type":"fox","line":{"expression":"wink","text":"Sweet almonds come from one lucky tree with a single changed gene. Someone had to taste it first, though."}},{"type":"p","sentences":[{"id":"a6","it":"Ogni cambiamento in queste piante è un cambiamento nel loro DNA.","en":"Every change in these plants is a change in their DNA."},{"id":"a7","it":"È successo piano piano, in migliaia di anni.","en":"It happened little by little, over thousands of years."},{"id":"a8","it":"CRISPR può fare lo stesso in pochi mesi.","en":"CRISPR can do the same in a few months."}]},{"type":"useful","id":"cr4a2-u-costano","it":"Quanto costano i pomodori?","en":"How much are the tomatoes?","when":"At a market stall.","note":"«Costano» = they cost. For one thing: «Quanto costa?»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · oggi",
     "title":"Il cibo modificato esiste già",
     "titleEn":"Edited food already exists",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"In Giappone si può comprare un pomodoro modificato per avere più GABA, una sostanza naturale.","en":"In Japan you can buy a tomato edited to contain more GABA, a natural substance.","gap":{"id":"cr4a2-gap-piu","answer":"più","options":["meno","più","poco"]}},{"id":"b2","it":"È il primo cibo CRISPR venduto al pubblico: è in vendita dal 2021.","en":"It's the first CRISPR food sold to the public: it has been on sale since 2021."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes, you can already buy CRISPR food: a tomato in Japan, since 2021."}},{"type":"p","sentences":[{"id":"b3","it":"Nelle Filippine alcuni scienziati hanno fatto con CRISPR una banana che diventa marrone più lentamente.","en":"In the Philippines, some scientists have used CRISPR to make a banana that turns brown more slowly."},{"id":"b4","it":"Meno frutta marrone vuol dire meno frutta buttata via.","en":"Less brown fruit means less fruit thrown away."},{"id":"b5","it":"Altre piante sono modificate per resistere alle malattie, alla siccità o al caldo.","en":"Other plants are edited to resist diseases, dry weather or heat."},{"id":"b6","it":"Con il cambiamento climatico, questo può essere molto importante.","en":"With climate change, this could be very important."}]},{"type":"market","id":"cr4a2-market","prompt":"Al mercato: tocca la frutta e la verdura.","en":"At the market: tap the fruit and vegetables.","items":[{"pic":"🍅","it":"il pomodoro","en":"tomato"},{"pic":"🍌","it":"la banana","en":"banana"},{"pic":"🍎","it":"la mela","en":"apple"},{"pic":"🍊","it":"l'arancia","en":"orange"},{"pic":"🥕","it":"la carota","en":"carrot"},{"pic":"🥔","it":"la patata","en":"potato"},{"pic":"🌽","it":"il mais","en":"corn"},{"pic":"🍆","it":"la melanzana","en":"aubergine"}],"done":{"it":"Ora puoi fare la spesa!","en":"Now you can do the shopping!"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le regole",
     "title":"OGM o modificato?",
     "titleEn":"GMO or edited?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Forse hai già sentito parlare degli OGM.","en":"You may have heard of GMOs."},{"id":"c2","it":"Un OGM classico riceve spesso un gene di un'altra specie, per esempio un gene di un batterio nel mais.","en":"A classic GMO often gets a gene from another species, for example a bacterium gene in corn."}]},{"type":"fox","line":{"expression":"neutral","text":"OGM is how Italians write GMO. Handy to know when you read a label."}},{"type":"p","sentences":[{"id":"c3","it":"Con CRISPR, invece, gli scienziati spesso cambiano lettere che la pianta ha già.","en":"With CRISPR, on the other hand, scientists often change letters the plant already has."},{"id":"c4","it":"Il risultato può essere lo stesso cambiamento che può succedere in natura, solo più in fretta.","en":"The result can be the same change that can happen in nature, only faster."}]},{"type":"match","id":"cr4a2-match","prompt":"Abbina: che cosa fa?","en":"Match: what does it do?","pairs":[{"pic":"🧬","a":"un OGM classico","aEn":"a classic GMO","b":"riceve un gene di un'altra specie"},{"pic":"✂️","a":"CRISPR","aEn":"CRISPR","b":"cambia lettere che la pianta ha già"},{"pic":"🌍","a":"l'Europa","aEn":"Europe","b":"nel 2026 ha approvato nuove regole"}],"done":{"it":"Ora conosci la differenza.","en":"Now you know the difference."}},{"type":"image","imageId":"cr4-rice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"x1","it":"Anche l'Italia ha il suo riso speciale.","en":"Italy has its own special rice too."},{"id":"x2","it":"Nel 2024 l'Università di Milano ha piantato un piccolo campo vicino a Pavia.","en":"In 2024 the University of Milan planted a small field near Pavia."},{"id":"x3","it":"Il riso ha un piccolo cambiamento nel DNA e resiste meglio al brusone, un fungo che rovina le piante.","en":"The rice has a small change in its DNA and resists rice blast, a fungus that ruins the plants, better."}]},{"type":"voice","id":"cr4-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Vittoria Brambilla","role":{"it":"botanica, Università di Milano","en":"botanist, University of Milan"},"it":"Guida il progetto e dice che il giorno della semina è stato rivoluzionario per chi migliora le piante.","en":"She leads the project and says the day of planting was revolutionary for people who improve plants."},{"type":"p","sentences":[{"id":"c5","it":"Per questo i paesi hanno regole diverse.","en":"That's why countries have different rules."},{"id":"c6","it":"In alcuni paesi molte piante modificate sono trattate come piante normali.","en":"In some countries, many edited plants are treated like normal plants."},{"id":"c7","it":"L'Europa ha sempre avuto regole più severe, ma nel 2026 ha approvato nuove regole.","en":"Europe has always had stricter rules, but in 2026 it approved new ones."}]},{"type":"readmore","id":"cr4-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un campo distrutto","en":"A destroyed field"},"sentences":[{"id":"cr4-more-1","it":"A giugno 2024 qualcuno ha distrutto il campo di notte.","en":"In June 2024 someone destroyed the field at night."},{"id":"cr4-more-2","it":"I ricercatori erano molto tristi, ma hanno continuato il lavoro.","en":"The researchers were very sad, but they carried on with the work."},{"id":"cr4-more-3","it":"Nel 2025 hanno raccolto il primo riso della sperimentazione.","en":"In 2025 they harvested the first rice of the trial."}]},{"type":"p","sentences":[{"id":"c8","it":"Le piante sono solo l'inizio. Nella prossima lezione: gli animali.","en":"Plants are only the start. In the next lesson: animals."}]}]
    }
   ],
   "annotations":{
    "mais":{
     "lemma":"mais",
     "en":"corn (maize)",
     "pos":"noun, masculine"
    },
    "pannocchia":{
     "lemma":"pannocchia",
     "en":"cob (corn on the cob)",
     "pos":"noun, feminine"
    },
    "mandorla":{
     "lemma":"mandorla",
     "en":"almond",
     "pos":"noun, feminine"
    },
    "semi":{
     "lemma":"seme",
     "en":"seeds",
     "pos":"noun, masculine plural"
    }
   },
   "phrases":[
    {
     "it":"piano piano",
     "en":"little by little"
    },
    {
     "it":"buttare via",
     "en":"to throw away"
    },
    {
     "it":"fare la spesa",
     "en":"to do the shopping"
    },
    {
     "it":"in vendita",
     "en":"for sale; on sale"
    },
    {
     "it":"sentire parlare di",
     "en":"to hear about"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Più GABA, meno frutta: più e meno",
    "titleEn":"More GABA, less fruit: più and meno",
    "slides":[
     {"tab":"Le forme","title":"Più and meno","sub":"Put più (more) or meno (less) before a noun, an adjective or an adverb.","columns":[{"head":"più","accent":true,"rows":[{"left":"+ noun","it":"{più} GABA"},{"left":"+ adjective","it":"{più} grande"},{"left":"+ adverb","it":"{più} lentamente"}]},{"head":"meno","accent":true,"rows":[{"left":"+ noun","it":"{meno} frutta"},{"left":"+ adjective","it":"{meno} severa"},{"left":"+ adverb","it":"{meno} in fretta"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Un pomodoro con {più} GABA.","en":"A tomato with more GABA.","note":"più + noun"},{"it":"Una banana che diventa marrone {più} lentamente.","en":"A banana that turns brown more slowly.","note":"più + adverb"},{"it":"{Meno} frutta marrone vuol dire {meno} frutta buttata via.","en":"Less brown fruit means less fruit thrown away.","note":"meno + noun"}],"fox":"At the market: «Ha qualcosa di meno caro?» Do you have something cheaper?"}
    ],
    "more":["Più and meno never change, whatever follows: più banane, meno frutta.","To compare two things, add «di»: «La banana è più dolce della mela.»"]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr4a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr4a2-odd",
     "kind":"odd",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è un frutto o una verdura?",
     "en":"Which word is not a fruit or a vegetable?",
     "odd":2,
     "items":[{"it":"il pomodoro","en":"the tomato","pic":"🍅"},{"it":"la carota","en":"the carrot","pic":"🥕"},{"it":"il mercato","en":"the market","pic":"🏪"},{"it":"la banana","en":"the banana","pic":"🍌"}],
     "why":{"it":"Il mercato è un posto: gli altri tre si mangiano.","en":"The market is a place: you eat the other three."}
    },
    {
     "id":"cr4a2-pat",
     "kind":"build",
     "en":"Say it: The new tomato has more GABA.",
     "tiles":["Il","nuovo","pomodoro","ha","più","GABA"],
     "extra":["meno"],
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr4a2-listen",
     "kind":"listenq",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["In Giappone c'è un pomodoro speciale.","Ha più GABA di un pomodoro normale.","Dal 2021 si può comprare nei negozi."],
     "questions":[{"q":{"it":"Dove si può comprare questo pomodoro?","en":"Where can you buy this tomato?"},"opts":[{"it":"In Giappone","en":"In Japan","ok":true},{"it":"In Italia","en":"In Italy"},{"it":"In Francia","en":"In France"}]},{"q":{"it":"Da quando si può comprare?","en":"Since when can you buy it?"},"opts":[{"it":"Dal 2021","en":"Since 2021","ok":true},{"it":"Dal 1999","en":"Since 1999"},{"it":"Dal 2030","en":"Since 2030"}]}]
    },
    {
     "id":"cr4a2-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["Gli agricoltori tengono i semi delle piante migliori.","La pianta cambia piano piano, in migliaia di anni.","Oggi il mais ha una pannocchia grande.","CRISPR può fare lo stesso in pochi mesi."],
     "hint":"First the farmers, then time passes, then today, then CRISPR.",
     "explain":"Farmers, thousands of years, today, CRISPR."
    },
    {
     "id":"cr4a2-gap-piu",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Questa banana diventa marrone ___ lentamente.",
     "en":"This banana turns brown more slowly.",
     "answer":"più",
     "choices":["più","poco","tanto"],
     "tags":["grammar:g19","story:part2"],
     "hint":"More slowly.",
     "explain":"Più lentamente."
    },
    {
     "id":"cr4a2-gaps",
     "kind":"gaps",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Da diecimila anni gli ___ cambiano le piante. Un OGM riceve un ___ di un'altra specie. In Giappone si può comprare un ___ modificato.",
     "answers":[["agricoltori"],["gene"],["pomodoro"]],
     "extra":["batterio","mercato"],
     "done":{"it":"Perfetto: dal campo al mercato.","en":"Perfect: from the field to the market."}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa compri al mercato? E quanto costa?",
    "en":"What do you buy at the market? And how much does it cost?",
    "hints":["Tell us about your shopping: what you buy, how much it costs, what you prefer. Use più and meno: più dolce, meno cara.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"i pomodori","en":"the tomatoes"},
     {"group":"Che cosa","it":"le banane","en":"the bananas"},
     {"group":"Che cosa","it":"le mele","en":"the apples"},
     {"group":"Che cosa","it":"le patate","en":"the potatoes"},
     {"group":"Quanto","it":"costano poco","en":"they cost little"},
     {"group":"Quanto","it":"costano molto","en":"they cost a lot"},
     {"group":"Quanto","it":"due euro al chilo","en":"two euros a kilo"},
     {"group":"Come","it":"più dolce","en":"sweeter"},
     {"group":"Come","it":"più fresca","en":"fresher"},
     {"group":"Come","it":"meno cara","en":"less expensive"}
    ],
    "frames":[
     {"it":"Al mercato compro spesso ___.","en":"At the market I often buy …","options":[["i pomodori","le banane","le mele","le patate"]]},
     {"it":"Costano ___.","en":"They cost …","options":[["poco","molto","due euro al chilo"]]},
     {"it":"Preferisco la frutta perché è più ___.","en":"I prefer fruit because it's more …","options":[["dolce","fresca","buona","economica"]]},
     {"it":"La verdura costa ___ della frutta.","en":"Vegetables cost … than fruit.","options":[["meno","più"]]}
    ],
    "starter":"Al mercato compro spesso…",
    "minWords":20,
    "lessonWords":["compro","costano","poco","molto","più","meno","dolce","fresca","pomodori","mele","banane","euro"],
    "example":"Al mercato compro spesso i pomodori e le mele. Costano poco. Preferisco la frutta perché è più dolce. La verdura costa meno della frutta.",
    "speaking":{
     "prompt":"Racconta a voce: che cosa compri al mercato?",
     "en":"Say it out loud: what do you buy at the market?"
    },
    "blocks":[
     {"type":"match","id":"cr4a2-pics","prompt":"Abbina le immagini!","en":"Match the pictures!","pairs":[{"pic":"🍅","a":"tomato","b":"il pomodoro"},{"pic":"🍌","a":"banana","b":"la banana"},{"pic":"🌽","a":"corn","b":"il mais"},{"pic":"🥕","a":"carrot","b":"la carota"},{"pic":"🌾","a":"rice","b":"il riso"}],"done":{"it":"Che bel mercato!","en":"What a nice market!"}},
     {"type":"words","id":"cr4a2-words"},
     {"type":"exercise","ex":{"id":"cr4a2-y-build","kind":"build","en":"How much are the tomatoes?","tiles":["Quanto","costano","i","pomodori"],"extra":["costa"],"tags":["vocab:pomodoro"],"hint":"Quanto costano…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr4-banana",
    "title":"Una banana, mille banane",
    "titleEn":"One banana, a thousand bananas",
    "fact":"Le banane che compriamo al supermercato sono quasi tutte dello stesso tipo, la Cavendish. Sono cloni: non nascono da semi, ma da pezzi di pianta. Per questo una sola malattia può colpirle tutte.",
    "factEn":"The bananas we buy at the supermarket are almost all the same type, the Cavendish. They are clones: they don't grow from seeds, but from pieces of plant. That's why a single disease can hit them all.",
    "sourceIds":["ordonez-2015"],
    "kind":"artifact",
    "tags":["food","science"]
   },
   "atlas":{
    "topic":"CRISPR nel piatto",
    "place":"Giappone",
    "era":"2021"
   },
   "images":[
    {
     "id":"cr4-teosinte",
     "src":"images/37b154f19ea0.avif",
     "title":"Teosinte and Modern Corn Comparison (3745571067).jpg",
     "creator":"Nicolle Rager Fuller, National Science Foundation",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Teosinte_and_Modern_Corn_Comparison_(3745571067).jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Teosinte_and_Modern_Corn_Comparison_(3745571067).jpg#Licensing",
     "modified":false,
     "alt":"An illustration comparing wild teosinte, a thin grass with a tiny seed head next to a coin, with modern corn and its large golden ear",
     "caption":"Il mais selvatico e il mais di oggi.",
     "ratio":1.5385
    },
    {
     "id":"cr4-banana",
     "src":"images/100dc76c324d.avif",
     "title":"Starr-130120-1478-Musa acuminata-Cavendish Williams bunch-Hawea Pl Olinda-Maui (25086591122).jpg",
     "creator":"Forest & Kim Starr",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Starr-130120-1478-Musa_acuminata-Cavendish_Williams_bunch-Hawea_Pl_Olinda-Maui_(25086591122).jpg",
     "license":"CC BY 3.0 US",
     "licenseUrl":"https://creativecommons.org/licenses/by/3.0/us/",
     "modified":true,
     "alt":"A bunch of green bananas hanging on a banana plant",
     "caption":"Un casco di banane Cavendish.",
     "ratio":1.25
    },
    {
     "id":"cr4-rice",
     "src":"images/cae7d0aa9e19.avif",
     "title":"Campo di riso presso Pavia.jpg",
     "creator":"FabioRomanoni (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Campo_di_riso_presso_Pavia.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A golden rice field with ripe rice plants in the evening light, with trees along the horizon",
     "caption":"Un campo di riso vicino a Pavia.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"sanatech-2021",
     "label":"«GABA-enriched tomato is first CRISPR-edited food to enter market», Nature Biotechnology news, 14 December 2021",
     "url":"https://www.nature.com/articles/d41587-021-00026-2",
     "note":"Since September 2021 the Sicilian Rouge high-GABA tomato, edited with CRISPR-Cas9, has been sold directly to consumers in Japan by Sanatech Seed; it was the first CRISPR-edited food on the open market."
    },
    {
     "id":"banana-ph",
     "label":"ISAAA, «Philippines Clears Gene-edited Bananas Developed to Reduce Food Waste», 26 June 2024",
     "url":"https://www.isaaa.org/kc/cropbiotechupdate/article/default.asp?ID=20882",
     "note":"Reduced-browning bananas made by Tropic Biosciences with CRISPR-Cas9 were determined non-GMO by the Philippine Bureau of Plant Industry (first in 2023, again in 2024); they can be imported and grown there."
    },
    {
     "id":"almond-2019",
     "label":"R. Sánchez-Pérez, S. Pavan et al., «Mutation of a bHLH transcription factor allowed almond domestication», Science 364 (2019)",
     "url":"https://doi.org/10.1126/science.aav8197",
     "note":"Wild almonds make the bitter, toxic amygdalin; a single change in one gene (bHLH2) switched this off, which made sweet almonds possible."
    },
    {
     "id":"maize-2015",
     "label":"S. Hake, J. Ross-Ibarra, «The natural history of model organisms: genetic, evolutionary and plant breeding insights from the domestication of maize», eLife 4 (2015)",
     "url":"https://elifesciences.org/articles/5861",
     "note":"Maize was domesticated from the wild grass teosinte about nine thousand years ago; the cob grew in girth and the kernel rows went from 2 to 20 or more."
    },
    {
     "id":"ordonez-2015",
     "label":"N. Ordoñez et al., «Worse Comes to Worst: Bananas and Panama Disease — When Plant and Pathogen Clones Meet», PLoS Pathogens 11 (2015)",
     "url":"https://doi.org/10.1371/journal.ppat.1005197",
     "note":"Cavendish bananas are triploid, sterile clones propagated vegetatively; their very low genetic diversity makes them vulnerable to Panama disease."
    },
    {
     "id":"eu-ngt-2026",
     "official":true,
     "label":"European Commission, «New Genomic Techniques (NGTs)»",
     "url":"https://food.ec.europa.eu/plants/new-genomic-techniques_en",
     "note":"The new EU rules for plants obtained by NGTs, proposed in 2023, were adopted by the European Parliament and the Council on 17 June 2026; NGT-1 plants are treated like conventional plants once verified, NGT-2 plants remain under GMO rules."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/piante@A1",
   "lessonKey":"crispr/piante",
   "level":"A1",
   "minutes":15,
   "title":"CRISPR nel piatto",
   "titleEn":"CRISPR on Your Plate",
   "plainKickers":true,
   "labels":{
    "hook":"Dal campo al mercato",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR nel piatto"
   },
   "hook":{
    "question":"Puoi già comprare cibo CRISPR?",
    "en":"Can you already buy CRISPR food?",
    "prediction":{
     "options":[{"it":"Sì, in Giappone","en":"Yes, in Japan"},{"it":"No, mai","en":"No, never"},{"it":"Sì, ma solo in Italia","en":"Yes, but only in Italy"}],
     "answer":"Yes. Since 2021 you can buy a CRISPR tomato in Japan."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di cibo e di CRISPR.",
     "en":"Hi! Today we talk about food and CRISPR."
    },
    "warmup":[
     {"it":"la pianta","en":"plant"},
     {"it":"il seme","en":"seed"},
     {"it":"il cibo","en":"food"},
     {"it":"modificare","en":"to edit; to modify"},
     {"it":"il mercato","en":"market"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what do you buy at the market? Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the tomato from Japan, the first CRISPR food on sale."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il passato",
     "title":"Abbiamo sempre cambiato il cibo",
     "titleEn":"We've always changed our food",
     "blocks":[{"type":"image","imageId":"cr4-teosinte","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Da diecimila anni gli agricoltori cambiano le piante.","en":"For ten thousand years farmers have been changing plants."},{"id":"a2","it":"Tengono i semi delle piante migliori.","en":"They keep the seeds of the best plants."},{"id":"a3","it":"Il mais selvatico ha una pannocchia piccola.","en":"Wild corn has a small cob."},{"id":"a4","it":"La banana selvatica ha tanti semi duri.","en":"The wild banana has lots of hard seeds."},{"id":"a5","it":"La mandorla selvatica è amara, e a volte velenosa.","en":"The wild almond is bitter, and sometimes poisonous."}]},{"type":"fox","line":{"expression":"curious","text":"Farmers knew nothing about DNA. They just picked the best plant, year after year. Every pick changed the plant's DNA a little."}},{"type":"then","id":"cr4-then","prompt":"Muovi il cursore: com'era? E com'è oggi?","en":"Move the slider: what was it like? And today?","left":"selvatico","right":"di oggi","items":[{"id":"mais","it":"il mais","en":"corn","wild":"una pannocchia piccola","now":"una pannocchia grande"},{"id":"banana","it":"la banana","en":"banana","wild":"tanti semi duri","now":"quasi nessun seme"},{"id":"mandorla","it":"la mandorla","en":"almond","wild":"amara","now":"dolce"}],"done":{"it":"Diecimila anni di scelte.","en":"Ten thousand years of choices."}},{"type":"p","sentences":[{"id":"a6","it":"Oggi queste piante sono molto diverse.","en":"Today these plants are very different."},{"id":"a7","it":"Ogni cambiamento è un cambiamento nel DNA.","en":"Every change is a change in the DNA."},{"id":"a8","it":"Con CRISPR bastano pochi mesi.","en":"With CRISPR a few months are enough."}]},{"type":"useful","id":"cr4a1-u-costano","it":"Quanto costano i pomodori?","en":"How much are the tomatoes?","when":"At a market stall.","note":"«Costano» = they cost. For one thing: «Quanto costa?»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · oggi",
     "title":"Il cibo modificato esiste già",
     "titleEn":"Edited food already exists",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"In Giappone puoi comprare un pomodoro CRISPR.","en":"In Japan you can buy a CRISPR tomato."},{"id":"b2","it":"Ha più GABA, una sostanza naturale.","en":"It has more GABA, a natural substance.","gap":{"id":"cr4a1-gap-piu","answer":"più","options":["meno","più","poco"]}},{"id":"b3","it":"È il primo cibo CRISPR in vendita: dal 2021.","en":"It's the first CRISPR food on sale: since 2021."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes, you can already buy CRISPR food. It's a tomato, in Japan."}},{"type":"p","sentences":[{"id":"b4","it":"Nelle Filippine c'è una banana fatta con CRISPR.","en":"In the Philippines there's a banana made with CRISPR."},{"id":"b5","it":"Diventa marrone più lentamente.","en":"It turns brown more slowly."},{"id":"b6","it":"Così si butta meno frutta.","en":"So less fruit is thrown away."},{"id":"b7","it":"Altre piante resistono alla siccità e al caldo.","en":"Other plants can stand dry weather and heat."}]},{"type":"market","id":"cr4a1-market","prompt":"Al mercato: tocca la frutta e la verdura.","en":"At the market: tap the fruit and vegetables.","items":[{"pic":"🍅","it":"il pomodoro","en":"tomato"},{"pic":"🍌","it":"la banana","en":"banana"},{"pic":"🍎","it":"la mela","en":"apple"},{"pic":"🍊","it":"l'arancia","en":"orange"},{"pic":"🥕","it":"la carota","en":"carrot"},{"pic":"🥔","it":"la patata","en":"potato"}],"done":{"it":"Ora puoi fare la spesa!","en":"Now you can do the shopping!"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · le regole",
     "title":"OGM o modificato?",
     "titleEn":"GMO or edited?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Forse conosci gli OGM.","en":"Maybe you know GMOs."},{"id":"c2","it":"Un OGM riceve un gene di un'altra specie.","en":"A GMO gets a gene from another species."},{"id":"c3","it":"Con CRISPR gli scienziati cambiano spesso le lettere della pianta.","en":"With CRISPR scientists often change the plant's own letters."}]},{"type":"fox","line":{"expression":"curious","text":"OGM is how Italians write GMO. With CRISPR nothing new comes in from outside: the plant's own letters change, and it can look just like a change from nature."}},{"type":"match","id":"cr4a1-match","prompt":"Abbina: che cosa fa?","en":"Match: what does it do?","pairs":[{"pic":"🧬","a":"un OGM classico","aEn":"a classic GMO","b":"riceve un gene di un'altra specie"},{"pic":"✂️","a":"CRISPR","aEn":"CRISPR","b":"cambia lettere che la pianta ha già"},{"pic":"🌍","a":"l'Europa","aEn":"Europe","b":"ha approvato nuove regole"}],"done":{"it":"Ora conosci la differenza.","en":"Now you know the difference."}},{"type":"image","imageId":"cr4-rice","float":"right","size":"small"},{"type":"p","sentences":[{"id":"x1","it":"Anche in Italia c'è un riso speciale.","en":"There is a special rice in Italy too."},{"id":"x2","it":"Vicino a Pavia, dei ricercatori hanno piantato un piccolo campo.","en":"Near Pavia, researchers planted a small field."},{"id":"x3","it":"Il riso ha un piccolo cambiamento nel DNA. Così si ammala meno.","en":"The rice has a small change in its DNA. So it gets ill less."}]},{"type":"voice","id":"cr4-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Vittoria Brambilla","role":{"it":"botanica, Università di Milano","en":"botanist, University of Milan"},"it":"Guida il progetto. Dice che è stato un giorno molto importante per chi studia le piante.","en":"She leads the project. She says it was a very important day for people who study plants."},{"type":"p","sentences":[{"id":"c4","it":"Ogni paese ha regole diverse.","en":"Every country has different rules."},{"id":"c5","it":"L'Europa ha regole più severe, ma nel 2026 ha approvato nuove regole.","en":"Europe has stricter rules, but in 2026 it approved new ones."}]},{"type":"readmore","id":"cr4-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un campo distrutto","en":"A destroyed field"},"sentences":[{"id":"cr4-more-1","it":"Una notte di giugno 2024 qualcuno ha distrutto il campo.","en":"In June 2024 someone destroyed the field at night."},{"id":"cr4-more-2","it":"I ricercatori erano tristi, ma hanno continuato.","en":"The researchers were very sad, but they carried on with the work."},{"id":"cr4-more-3","it":"Nel 2025 hanno raccolto il primo riso della sperimentazione.","en":"In 2025 they harvested the first rice of the trial."}]},{"type":"p","sentences":[{"id":"c6","it":"Le piante sono solo l'inizio. Nella prossima lezione: gli animali.","en":"Plants are only the start. In the next lesson: animals."}]}]
    }
   ],
   "annotations":{
    "mais":{
     "lemma":"mais",
     "en":"corn (maize)",
     "pos":"noun, masculine"
    },
    "pannocchia":{
     "lemma":"pannocchia",
     "en":"cob (corn on the cob)",
     "pos":"noun, feminine"
    },
    "mandorla":{
     "lemma":"mandorla",
     "en":"almond",
     "pos":"noun, feminine"
    },
    "semi":{
     "lemma":"seme",
     "en":"seeds",
     "pos":"noun, masculine plural"
    }
   },
   "phrases":[
    {
     "it":"in vendita",
     "en":"for sale; on sale"
    },
    {
     "it":"fare la spesa",
     "en":"to do the shopping"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g01",
    "title":"Un pomodoro, tanti pomodori: il plurale",
    "titleEn":"One tomato, many tomatoes: the plural",
    "slides":[
     {"tab":"Le forme","title":"Plural: change the last letter","sub":"Most nouns follow one of three patterns.","columns":[{"head":"-o → -i","accent":true,"rows":[{"left":"il pomodoro","it":"i {pomodori}"},{"left":"l'agricoltore","it":"gli {agricoltori}"}]},{"head":"-a → -e","accent":true,"rows":[{"left":"la banana","it":"le {banane}"},{"left":"la pianta","it":"le {piante}"}]},{"head":"-e → -i","accent":true,"rows":[{"left":"il seme","it":"i {semi}"},{"left":"il paese","it":"i {paesi}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"La banana selvatica ha tanti {semi} duri.","en":"The wild banana has lots of hard seeds.","note":"il seme → i semi"},{"it":"Quanto costano i {pomodori}?","en":"How much are the tomatoes?","note":"-o → -i"}],"fox":"At the stall: «Due chili di pomodori, per favore!»"}
    ],
    "more":["«Quanto costa?» for one thing, «quanto costano?» for several: «Quanto costa il pane?» «Quanto costano le mele?»"]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr4a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g01"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr4a1-odd",
     "kind":"odd",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è un frutto o una verdura?",
     "en":"Which word is not a fruit or a vegetable?",
     "odd":2,
     "items":[{"it":"il pomodoro","en":"the tomato","pic":"🍅"},{"it":"la carota","en":"the carrot","pic":"🥕"},{"it":"il mercato","en":"the market","pic":"🏪"},{"it":"la banana","en":"the banana","pic":"🍌"}],
     "why":{"it":"Il mercato è un posto.","en":"The market is a place."}
    },
    {
     "id":"cr4a1-pat",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Al mercato ci sono tre ___.",
     "en":"At the market there are three tomatoes.",
     "answer":"pomodori",
     "choices":["pomodoro","pomodori","pomodore"],
     "tags":["grammar:g01"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr4a1-listen",
     "kind":"listenq",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["In Giappone c'è un pomodoro CRISPR.","Lo puoi comprare dal 2021."],
     "questions":[{"q":{"it":"Dove c'è questo pomodoro?","en":"Where is this tomato?"},"opts":[{"it":"In Giappone","en":"In Japan","ok":true},{"it":"In Italia","en":"In Italy"},{"it":"In Francia","en":"In France"}]},{"q":{"it":"Da quando lo puoi comprare?","en":"Since when can you buy it?"},"opts":[{"it":"Dal 2021","en":"Since 2021","ok":true},{"it":"Dal 1999","en":"Since 1999"},{"it":"Dal 2030","en":"Since 2030"}]}]
    },
    {
     "id":"cr4a1-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["Gli agricoltori tengono i semi migliori.","Le piante cambiano piano piano.","Oggi il mais ha una pannocchia grande."],
     "hint":"Farmers, then time, then today.",
     "explain":"Farmers, time, today."
    },
    {
     "id":"cr4a1-gap-costano",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Quanto ___ i pomodori?",
     "en":"How much are the tomatoes?",
     "answer":"costano",
     "choices":["costano","costa","costo"],
     "tags":["grammar:g01","story:part1"],
     "hint":"Pomodori: more than one.",
     "explain":"Costano."
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa compri al mercato?",
    "en":"What do you buy at the market?",
    "hints":["Tell us what you buy at the market. Short sentences are perfect.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"i pomodori","en":"the tomatoes"},
     {"group":"Che cosa","it":"le banane","en":"the bananas"},
     {"group":"Che cosa","it":"le mele","en":"the apples"},
     {"group":"Quanto","it":"costano poco","en":"they cost little"},
     {"group":"Quanto","it":"due euro","en":"two euros"}
    ],
    "frames":[
     {"it":"Compro ___.","en":"I buy …","options":[["i pomodori","le banane","le mele"]]},
     {"it":"Costano ___.","en":"They cost …","options":[["poco","due euro","molto"]]}
    ],
    "starter":"Compro…",
    "minWords":10,
    "lessonWords":["compro","costano","poco","euro","pomodori","mele","banane"],
    "example":"Compro i pomodori e le mele. Costano poco: due euro!",
    "speaking":{
     "prompt":"Dillo a voce: che cosa compri al mercato?",
     "en":"Say it out loud: what do you buy at the market?"
    },
    "blocks":[
     {"type":"match","id":"cr4a1-pics","prompt":"Abbina le immagini!","en":"Match the pictures!","pairs":[{"pic":"🍅","a":"tomato","b":"il pomodoro"},{"pic":"🍌","a":"banana","b":"la banana"},{"pic":"🌽","a":"corn","b":"il mais"},{"pic":"🥕","a":"carrot","b":"la carota"}],"done":{"it":"Che bel mercato!","en":"What a nice market!"}},
     {"type":"words","id":"cr4a1-words"},
     {"type":"exercise","ex":{"id":"cr4a1-y-build","kind":"build","en":"How much are the tomatoes?","tiles":["Quanto","costano","i","pomodori"],"extra":["costa"],"tags":["vocab:pomodoro"],"hint":"Quanto costano…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr4-banana",
    "title":"Una banana, mille banane",
    "titleEn":"One banana, a thousand bananas",
    "fact":"Le banane del supermercato sono quasi tutte dello stesso tipo. Sono cloni: non nascono da semi, ma da pezzi di pianta. Una sola malattia può colpirle tutte.",
    "factEn":"Supermarket bananas are almost all the same type. They are clones: they don't grow from seeds, but from pieces of plant. A single disease can hit them all.",
    "sourceIds":["ordonez-2015"],
    "kind":"artifact",
    "tags":["food","science"]
   },
   "atlas":{
    "topic":"CRISPR nel piatto",
    "place":"Giappone",
    "era":"2021"
   },
   "images":[
    {
     "id":"cr4-teosinte",
     "src":"images/37b154f19ea0.avif",
     "title":"Teosinte and Modern Corn Comparison (3745571067).jpg",
     "creator":"Nicolle Rager Fuller, National Science Foundation",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Teosinte_and_Modern_Corn_Comparison_(3745571067).jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Teosinte_and_Modern_Corn_Comparison_(3745571067).jpg#Licensing",
     "modified":false,
     "alt":"An illustration comparing wild teosinte, a thin grass with a tiny seed head next to a coin, with modern corn and its large golden ear",
     "caption":"Il mais selvatico e il mais di oggi.",
     "ratio":1.5385
    },
    {
     "id":"cr4-banana",
     "src":"images/100dc76c324d.avif",
     "title":"Starr-130120-1478-Musa acuminata-Cavendish Williams bunch-Hawea Pl Olinda-Maui (25086591122).jpg",
     "creator":"Forest & Kim Starr",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Starr-130120-1478-Musa_acuminata-Cavendish_Williams_bunch-Hawea_Pl_Olinda-Maui_(25086591122).jpg",
     "license":"CC BY 3.0 US",
     "licenseUrl":"https://creativecommons.org/licenses/by/3.0/us/",
     "modified":true,
     "alt":"A bunch of green bananas hanging on a banana plant",
     "caption":"Un casco di banane Cavendish.",
     "ratio":1.25
    },
    {
     "id":"cr4-rice",
     "src":"images/cae7d0aa9e19.avif",
     "title":"Campo di riso presso Pavia.jpg",
     "creator":"FabioRomanoni (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Campo_di_riso_presso_Pavia.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A golden rice field with ripe rice plants in the evening light, with trees along the horizon",
     "caption":"Un campo di riso vicino a Pavia.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"sanatech-2021",
     "label":"«GABA-enriched tomato is first CRISPR-edited food to enter market», Nature Biotechnology news, 14 December 2021",
     "url":"https://www.nature.com/articles/d41587-021-00026-2",
     "note":"Since September 2021 the Sicilian Rouge high-GABA tomato, edited with CRISPR-Cas9, has been sold directly to consumers in Japan by Sanatech Seed; it was the first CRISPR-edited food on the open market."
    },
    {
     "id":"banana-ph",
     "label":"ISAAA, «Philippines Clears Gene-edited Bananas Developed to Reduce Food Waste», 26 June 2024",
     "url":"https://www.isaaa.org/kc/cropbiotechupdate/article/default.asp?ID=20882",
     "note":"Reduced-browning bananas made by Tropic Biosciences with CRISPR-Cas9 were determined non-GMO by the Philippine Bureau of Plant Industry (first in 2023, again in 2024); they can be imported and grown there."
    },
    {
     "id":"almond-2019",
     "label":"R. Sánchez-Pérez, S. Pavan et al., «Mutation of a bHLH transcription factor allowed almond domestication», Science 364 (2019)",
     "url":"https://doi.org/10.1126/science.aav8197",
     "note":"Wild almonds make the bitter, toxic amygdalin; a single change in one gene (bHLH2) switched this off, which made sweet almonds possible."
    },
    {
     "id":"maize-2015",
     "label":"S. Hake, J. Ross-Ibarra, «The natural history of model organisms: genetic, evolutionary and plant breeding insights from the domestication of maize», eLife 4 (2015)",
     "url":"https://elifesciences.org/articles/5861",
     "note":"Maize was domesticated from the wild grass teosinte about nine thousand years ago; the cob grew in girth and the kernel rows went from 2 to 20 or more."
    },
    {
     "id":"ordonez-2015",
     "label":"N. Ordoñez et al., «Worse Comes to Worst: Bananas and Panama Disease — When Plant and Pathogen Clones Meet», PLoS Pathogens 11 (2015)",
     "url":"https://doi.org/10.1371/journal.ppat.1005197",
     "note":"Cavendish bananas are triploid, sterile clones propagated vegetatively; their very low genetic diversity makes them vulnerable to Panama disease."
    },
    {
     "id":"eu-ngt-2026",
     "official":true,
     "label":"European Commission, «New Genomic Techniques (NGTs)»",
     "url":"https://food.ec.europa.eu/plants/new-genomic-techniques_en",
     "note":"The new EU rules for plants obtained by NGTs, proposed in 2023, were adopted by the European Parliament and the Council on 17 June 2026; NGT-1 plants are treated like conventional plants once verified, NGT-2 plants remain under GMO rules."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "animali":{
  "journey":{
   "id":"crispr/animali@A2",
   "lessonKey":"crispr/animali",
   "level":"A2",
   "minutes":20,
   "title":"CRISPR negli animali",
   "titleEn":"CRISPR in Animals",
   "plainKickers":true,
   "labels":{
    "hook":"Dai maiali alle zanzare",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR negli animali"
   },
   "hook":{
    "question":"Qual è l'animale più pericoloso del mondo?",
    "en":"What is the most dangerous animal in the world?",
    "prediction":{
     "options":[{"it":"Lo squalo","en":"The shark"},{"it":"Il leone","en":"The lion"},{"it":"La zanzara","en":"The mosquito"}],
     "answer":"The mosquito: it carries malaria, which kills about 600,000 people a year."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di animali e di CRISPR, dai maiali alle zanzare.",
     "en":"Hi! Today we talk about animals and CRISPR, from pigs to mosquitoes."
    },
    "warmup":[
     {"it":"il maiale","en":"pig"},
     {"it":"la zanzara","en":"mosquito"},
     {"it":"il virus","en":"virus"},
     {"it":"la porta","en":"door"},
     {"it":"estinto","en":"extinct"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you did this weekend."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very old wolf that is not coming back."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · gli animali sani",
     "title":"Il maiale che non si ammala",
     "titleEn":"The pig that doesn't get sick",
     "blocks":[{"type":"image","imageId":"cr5-pig","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"In tutto il mondo i maiali prendono un virus che li fa stare molto male.","en":"Around the world, pigs catch a virus that makes them very ill."},{"id":"a2","it":"Costa agli allevatori miliardi di euro ogni anno.","en":"It costs farmers billions of euros every year."},{"id":"a3","it":"Il virus entra nelle cellule del maiale da una piccola «porta» sulla loro superficie.","en":"The virus enters the pig's cells through a small “door” on their surface."},{"id":"a4","it":"Gli scienziati hanno usato CRISPR per togliere un piccolo pezzo di quella porta.","en":"Scientists used CRISPR to remove a small piece of that door."},{"id":"a5","it":"Ora il virus non può entrare e il maiale resta sano.","en":"Now the virus can't get in, and the pig stays healthy."}]},{"type":"door","id":"cr5-door","prompt":"Il virus vuole entrare. Tocca il pezzo della porta.","en":"The virus wants to get in. Tap the piece of the door.","labels":{"virus":"il virus","door":"la porta","cell":"la cellula"},"before":{"it":"Il virus entra: il maiale sta male.","en":"The virus gets in: the pig is ill."},"after":{"it":"Il virus non può entrare: il maiale sta bene!","en":"The virus can't get in: the pig is well!"}},{"type":"p","sentences":[{"id":"a6","it":"Nel 2025 gli Stati Uniti hanno approvato questi maiali come cibo.","en":"In 2025 the United States approved these pigs for food."}]},{"type":"useful","id":"cr5a2-u-stai","it":"Come stai?","en":"How are you?","when":"Greeting a friend.","note":"«Sto bene» = I'm well. «Sto male» = I feel ill."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le zanzare",
     "title":"Il problema delle zanzare",
     "titleEn":"The mosquito problem",
     "blocks":[{"type":"image","imageId":"cr5-mosquito","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"L'animale più pericoloso del mondo non è lo squalo e non è il leone: è la zanzara.","en":"The most dangerous animal in the world isn't the shark or the lion. It's the mosquito."},{"id":"b2","it":"Le zanzare portano la malaria, che uccide circa seicentomila persone all'anno, soprattutto bambini.","en":"Mosquitoes carry malaria, which kills about 600,000 people a year, mostly children."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! The most dangerous animal is the mosquito, not the shark."}},{"type":"p","sentences":[{"id":"b3","it":"Di solito un genitore passa ogni gene a circa metà dei suoi figli.","en":"Normally, a parent passes each gene to about half of its children."},{"id":"b4","it":"Ma gli scienziati hanno costruito un «gene drive»: un cambiamento che si copia da solo, così quasi tutti i figli lo ricevono.","en":"But scientists have built a “gene drive”: a change that copies itself, so almost all the children get it.","gap":{"id":"cr5a2-gap-quasi","answer":"quasi","options":["mai","quasi","poco"]}}]},{"type":"drive","id":"cr5-drive","prompt":"Tocca il pulsante. Quale gene si diffonde?","en":"Tap the button. Which gene spreads?","normal":"gene normale","drive":"gene drive","next":"Avanti","done":{"it":"Il gene drive arriva quasi a tutte le zanzare.","en":"The gene drive reaches almost all the mosquitoes."}},{"type":"p","sentences":[{"id":"x1","it":"Un gene drive non conosce confini.","en":"A gene drive knows no borders."},{"id":"x2","it":"Se una zanzara modificata vola in un altro paese, il cambiamento viaggia con lei.","en":"If a modified mosquito flies to another country, the change travels with it."},{"id":"x3","it":"Per questo molti scienziati vogliono parlare con le persone prima di fare gli esperimenti.","en":"That's why many scientists want to talk to people before doing the experiments."}]},{"type":"voice","id":"cr5-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Kevin Esvelt","role":{"it":"biologo, MIT","en":"biologist, MIT"},"it":"È uno dei primi scienziati che hanno descritto il gene drive con CRISPR. Per lui, questa tecnologia deve essere guidata dalle comunità fin dall'inizio, non da pochi scienziati a porte chiuse.","en":"He is one of the first scientists to describe the CRISPR gene drive. For him, this technology must be guided by communities from the start, not by a few scientists behind closed doors."},{"type":"p","sentences":[{"id":"b5","it":"Un gene drive può rendere le zanzare incapaci di portare la malaria, oppure ridurre molto il loro numero.","en":"A gene drive could make mosquitoes unable to carry malaria, or reduce their number a lot."},{"id":"b6","it":"Per ora è provato solo in laboratorio.","en":"For now it's only tested in laboratories."},{"id":"b7","it":"Una volta libero in natura, non si può più richiamare.","en":"Once it's free in nature, it can't be called back."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il mammut",
     "title":"Riportiamo il mammut?",
     "titleEn":"Bring back the mammoth?",
     "blocks":[{"type":"image","imageId":"cr5-mammoth","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Alcuni scienziati sognano di riportare in vita animali estinti, come il mammut lanoso.","en":"Some scientists dream of bringing back extinct animals, like the woolly mammoth."},{"id":"c2","it":"Nel 2025 un'azienda ha modificato dei topi: hanno un pelo lungo, folto e dorato, come quello di un mammut.","en":"In 2025 a company edited mice so they have long, thick, golden hair, like a mammoth's."},{"id":"c3","it":"Lo stesso anno ha presentato dei lupi grigi modificati per assomigliare al lupo terribile, un lupo estinto.","en":"The same year it presented grey wolves edited to look like the dire wolf, an extinct wolf."},{"id":"c4","it":"Molti scienziati dicono che sono ancora lupi, con un mantello nuovo.","en":"Many scientists say these are still wolves, just with a new coat."}]},{"type":"fox","line":{"expression":"neutral","text":"Spoiler: the mice are still mice. Very fashionable mice, though."}},{"type":"reveal","id":"cr5a2-reveal","q":"Quante lettere di DNA separano un mammut da un elefante asiatico? Pochissime o milioni?","en":"How many letters of DNA separate a mammoth from an Asian elephant? Very few, or millions?","options":[{"it":"Pochissime","en":"Very few"},{"it":"Milioni","en":"Millions","correct":true}],"reveal":{"it":"Milioni. Un pelo lanoso non basta per fare un mammut.","en":"Millions. A woolly coat isn't enough to make a mammoth.","sourceId":"dire-wolf"}},{"type":"readmore","id":"cr5-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il topo lanoso","en":"The woolly mouse"},"sentences":[{"id":"cr5-more-1","it":"La scienziata capo dell'azienda dei topi lanosi si chiama Beth Shapiro.","en":"Beth Shapiro is the chief scientist of the company that made the woolly mice."},{"id":"cr5-more-2","it":"Per lei è un risultato molto importante.","en":"For her it is a very important result."},{"id":"cr5-more-3","it":"Ma riconosce che i topi non sono elefanti: per un animale come il mammut serve ancora molto lavoro.","en":"But she admits that mice are not elephants: for an animal like the mammoth, a lot of work is still needed."}]},{"type":"p","sentences":[{"id":"c5","it":"Gli animali si possono modificare. E gli esseri umani? Nella prossima lezione: la medicina.","en":"Animals can be edited. And humans? In the next lesson: medicine."}]}]
    }
   ],
   "annotations":{
    "maiale":{
     "lemma":"maiale",
     "en":"pig",
     "pos":"noun, masculine"
    },
    "maiali":{
     "lemma":"maiale",
     "en":"pigs",
     "pos":"noun, masculine plural"
    },
    "porta":{
     "lemma":"porta",
     "en":"door (here: the receptor on the cell)",
     "pos":"noun, feminine"
    },
    "topi":{
     "lemma":"topo",
     "en":"mice",
     "pos":"noun, masculine plural"
    }
   },
   "phrases":[
    {
     "it":"stare male",
     "en":"to feel ill"
    },
    {
     "it":"una volta",
     "en":"once"
    },
    {
     "it":"da solo",
     "en":"by itself"
    },
    {
     "it":"in vita",
     "en":"alive (riportare in vita = bring back to life)"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g11",
    "title":"Hanno usato, hanno costruito: il passato prossimo",
    "titleEn":"They used, they built: the passato prossimo",
    "slides":[
     {"tab":"Le forme","title":"Avere + participle","sub":"For actions that are finished: avere (ho, hai, ha, abbiamo, avete, hanno) + a participle.","columns":[{"head":"usare","accent":true,"rows":[{"left":"io","it":"ho {usato}"},{"left":"tu","it":"hai {usato}"},{"left":"lui/lei","it":"ha {usato}"},{"left":"noi","it":"abbiamo {usato}"},{"left":"voi","it":"avete {usato}"},{"left":"loro","it":"hanno {usato}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Gli scienziati {hanno usato} CRISPR.","en":"The scientists used CRISPR.","note":"loro: hanno + usato"},{"it":"Gli Stati Uniti {hanno approvato} questi maiali.","en":"The United States approved these pigs.","note":"-are → -ato"},{"it":"Gli scienziati {hanno costruito} un gene drive.","en":"Scientists built a gene drive.","note":"-ire → -ito"}],"fox":"At lunch: «Ho mangiato un panino.» I ate a sandwich."}
    ],
    "more":["Regular participles: -are → -ato (usato), -ere → -uto (venduto), -ire → -ito (costruito).","One company: «Un'azienda ha modificato dei topi.» (lui/lei: ha)"]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr5a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g11"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr5a2-sort",
     "kind":"sort",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"cr5a2-sort-b","title":{"it":"Quale animale?","en":"Which animal?"},"prompt":"Chi è? Scegli.","en":"Which one is it? Choose.","bins":[{"id":"pig","it":"il maiale","en":"the pig"},{"id":"mos","it":"la zanzara","en":"the mosquito"},{"id":"mouse","it":"il topo","en":"the mouse"}],"items":[{"it":"Il virus non può entrare.","en":"The virus can't get in.","bin":"pig","why":{"it":"Il maiale ha una porta con un pezzo in meno.","en":"The pig has a door with a piece missing."}},{"it":"Un gene si copia da solo.","en":"A gene copies itself.","bin":"mos","why":{"it":"È il gene drive: quasi tutti i figli lo ricevono.","en":"That's the gene drive: almost all the children get it."}},{"it":"Ha il pelo lungo e dorato.","en":"It has long golden fur.","bin":"mouse","why":{"it":"Il topo lanoso assomiglia a un mammut.","en":"The woolly mouse looks like a mammoth."}},{"it":"Può portare la malaria.","en":"It can carry malaria.","bin":"mos","why":{"it":"La zanzara porta la malaria.","en":"The mosquito carries malaria."}},{"it":"Resta sano.","en":"It stays healthy.","bin":"pig","why":{"it":"Il virus non entra, quindi il maiale non si ammala.","en":"The virus can't get in, so the pig doesn't get ill."}}],"done":{"it":"Ora conosci gli animali della lezione.","en":"Now you know the animals of the lesson."}}
    },
    {
     "id":"cr5a2-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["Il virus entra nelle cellule da una porta.","Gli scienziati tolgono un pezzo della porta.","Il virus non può entrare.","Il maiale resta sano."],
     "hint":"Door, edit, blocked, healthy.",
     "explain":"The virus uses the door; scientists remove a piece; it can't get in; the pig stays healthy."
    },
    {
     "id":"cr5a2-pat",
     "kind":"build",
     "en":"Say it in the past: The scientists edited the pig.",
     "tiles":["Gli","scienziati","hanno","modificato","il","maiale"],
     "extra":["ha","modificati"],
     "tags":["grammar:g11"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr5a2-gaps",
     "kind":"gaps",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"La ___ può portare la malaria. Un gene drive si copia da ___. Gli scienziati hanno modificato dei ___.",
     "answers":[["zanzara"],["solo"],["topi"]],
     "extra":["maiali","porta"],
     "done":{"it":"Perfetto: dalla zanzara al topo.","en":"Perfect: from the mosquito to the mouse."}
    },
    {
     "id":"cr5a2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🐖","en":"the pig","answer":"il maiale","alt":["maiale"]},{"pic":"🦟","en":"the mosquito","answer":"la zanzara","alt":["zanzara"]}],
     "tags":["vocab:maiale","vocab:zanzara"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr5a2-chat",
     "kind":"chat",
     "tags":["story:part1","grammar:g11"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cr5a2-chat","turns":[{"fox":{"it":"Ciao! Voglio un maiale che non si ammala. Che cosa cambio?","en":"Hi! I want a pig that doesn't get ill. What do I change?"},"pick":{"before":"Togli un piccolo pezzo della ","after":" sulla cellula.","words":[{"it":"porta"},{"it":"zanzara","why":"A mosquito is an animal, not part of a cell."},{"it":"malaria","why":"Malaria is a disease."}],"en":"You remove a small piece of the door on the cell."}},{"fox":{"it":"E poi, che cosa fa il virus?","en":"And then, what does the virus do?"},"pick":{"before":"Il virus non può ","after":".","words":[{"it":"entrare"},{"it":"uscire","why":"The point is that it can't get in."},{"it":"mangiare","why":"Viruses don't eat."}],"en":"The virus can't get in."}},{"fox":{"it":"Bene! E chi ha approvato questi maiali?","en":"Good! And who approved these pigs?"},"pick":{"before":"Gli ","after":" hanno approvato questi maiali.","words":[{"it":"Stati Uniti"},{"it":"scienziati","why":"Scientists made them; the approval came from a country."},{"it":"topi","why":"Mice? No!"}],"en":"The United States approved these pigs."}}],"end":{"it":"Esatto: una porta in meno, un maiale più sano.","en":"Exactly: one door less, a healthier pig."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa hai fatto questo fine settimana?",
    "en":"What did you do this weekend?",
    "hints":["Tell us about your weekend in the passato prossimo: ho mangiato, ho visto, ho incontrato. Add something you didn't do: non ho lavorato.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Sabato ho","it":"mangiato una pizza","en":"eaten a pizza"},
     {"group":"Sabato ho","it":"visto un film","en":"seen a film"},
     {"group":"Sabato ho","it":"incontrato un amico","en":"met a friend"},
     {"group":"Sabato ho","it":"camminato nel parco","en":"walked in the park"},
     {"group":"Poi ho","it":"cucinato la cena","en":"cooked dinner"},
     {"group":"Poi ho","it":"comprato un libro","en":"bought a book"},
     {"group":"Poi ho","it":"chiamato mia madre","en":"called my mother"},
     {"group":"Non ho","it":"lavorato","en":"worked"},
     {"group":"Non ho","it":"studiato","en":"studied"},
     {"group":"Non ho","it":"pulito la casa","en":"cleaned the house"}
    ],
    "frames":[
     {"it":"Sabato ho ___.","en":"On Saturday I …","options":[["mangiato una pizza","visto un film","incontrato un amico","camminato nel parco"]]},
     {"it":"Poi ho ___.","en":"Then I …","options":[["cucinato la cena","comprato un libro","chiamato mia madre"]]},
     {"it":"Non ho ___.","en":"I didn't …","options":[["lavorato","studiato","pulito la casa"]]},
     {"it":"Alla fine ho ___ bene.","en":"In the end I … well.","options":[["dormito","mangiato"]]}
    ],
    "starter":"Sabato ho…",
    "minWords":20,
    "lessonWords":["ho","mangiato","visto","incontrato","cucinato","comprato","lavorato","dormito","non","poi","sabato","amico"],
    "example":"Sabato ho incontrato un amico. Poi ho cucinato la cena. Non ho lavorato. Alla fine ho dormito bene!",
    "speaking":{
     "prompt":"Racconta a voce: che cosa hai fatto sabato?",
     "en":"Say it out loud: what did you do on Saturday?"
    },
    "blocks":[
     {"type":"words","id":"cr5a2-words"},
     {"type":"match","id":"cr5a2-pics","prompt":"Abbina gli animali!","en":"Match the animals!","pairs":[{"pic":"🐷","a":"pig","b":"il maiale"},{"pic":"🦟","a":"mosquito","b":"la zanzara"},{"pic":"🐭","a":"mouse","b":"il topo"},{"pic":"🐺","a":"wolf","b":"il lupo"},{"pic":"🦣","a":"mammoth","b":"il mammut"}],"done":{"it":"Che bello zoo!","en":"What a nice zoo!"}}
    ]
   },
   "funFact":{
    "imageId":"cr5-wolf",
    "title":"Un lupo molto antico",
    "titleEn":"A very ancient wolf",
    "fact":"Il lupo terribile è sparito circa dodicimila anni fa. Non era un lupo grigio: il suo DNA dice che veniva da una linea di cani selvatici molto più antica.",
    "factEn":"The dire wolf vanished about twelve thousand years ago. It wasn't a grey wolf: its DNA says it came from a much older line of wild dogs.",
    "sourceIds":["dire-wolf"],
    "kind":"artifact",
    "tags":["animals","science"]
   },
   "atlas":{
    "topic":"CRISPR negli animali",
    "place":"Il laboratorio",
    "era":"2025"
   },
   "images":[
    {
     "id":"cr5-pig",
     "src":"images/93599e3bac8e.avif",
     "title":"Cochon domestique (Sus scrofa domesticus) (2).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Cochon_domestique_(Sus_scrofa_domesticus)_(2).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A pink pig standing in dark soil on a farm",
     "caption":"Un maiale in una fattoria.",
     "ratio":1.5
    },
    {
     "id":"cr5-mosquito",
     "src":"images/dd475deeac62.avif",
     "title":"Anopheles gambiae mosquito feeding (CDC PHIL 1354).jpg",
     "creator":"CDC / James D. Gathany",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg#Licensing",
     "modified":false,
     "alt":"A mosquito standing on skin against a blue background",
     "caption":"Una zanzara Anopheles.",
     "ratio":1.5031
    },
    {
     "id":"cr5-mammoth",
     "src":"images/e04e937a173f.avif",
     "title":"Mammoth model.JPG",
     "creator":"HTO",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_model.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_model.JPG#Licensing",
     "modified":false,
     "alt":"A life-size model of a woolly mammoth with long tusks in a museum hall",
     "caption":"Un modello di mammut in un museo.",
     "ratio":1.3333
    },
    {
     "id":"cr5-wolf",
     "src":"images/26286d15425b.avif",
     "title":"Scandinavian grey wolf Canis lupus.jpg",
     "creator":"Malene Thyssen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Scandinavian_grey_wolf_Canis_lupus.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"A grey wolf standing on a grassy hill in profile",
     "caption":"Un lupo grigio di oggi.",
     "ratio":1.4938
    }
   ],
   "sources":[
    {
     "id":"pig-prrs",
     "label":"University of Edinburgh, «Gene-edited pigs approved for US market», 1 May 2025",
     "url":"https://www.ed.ac.uk/news/gene-edited-pigs-approved-for-us-market",
     "note":"The US FDA approved (30 April 2025) the gene edit, developed at the Roslin Institute and used by Genus/PIC, that makes pigs resistant to PRRS; the CD163 gene makes the cell-surface receptor the virus uses to infect cells."
    },
    {
     "id":"pig-cost",
     "label":"Genetic Literacy Project, «CRISPR pork: U.S. approves first gene-edited pigs for consumption», 9 September 2025",
     "url":"https://geneticliteracyproject.org/2025/09/09/crispr-pork-u-s-approves-first-gene-edited-pigs-for-consumption/",
     "note":"PRRS cost the US pork industry about US$1.2 billion a year (2016-2020); the Roslin/Genus team used CRISPR to remove the gene the virus needs to infect pigs."
    },
    {
     "id":"malaria-who",
     "official":true,
     "label":"WHO, «Malaria» fact sheet",
     "url":"https://www.who.int/news-room/fact-sheets/detail/malaria",
     "note":"Malaria is carried by Anopheles mosquitoes and kills hundreds of thousands of people each year, most of them children in Africa."
    },
    {
     "id":"gene-drive-2026",
     "label":"News-Medical, «African nations seek decision-making power over gene-drive malaria tools», 2 November 2026",
     "url":"https://news-medical.net/news/20261102/African-nations-seek-decision-making-power-over-gene-drive-malaria-tools.aspx",
     "note":"Gene-drive technology is so far confined to laboratories; no gene-drive mosquito has been released anywhere in the world; Target Malaria hopes for field trials by 2030."
    },
    {
     "id":"dire-wolf",
     "label":"Scientific American, «The dire wolf isn't back, but here's what de-extinction tech can actually do»",
     "url":"https://www.scientificamerican.com/article/the-dire-wolf-isnt-back-but-heres-what-de-extinction-tech-can-actually-do/",
     "note":"Colossal edited 20 sites in 14 genes of the gray wolf; many scientists say the animals are gene-edited gray wolves, not dire wolves; DNA evidence showed dire wolves belonged to a much older lineage."
    },
    {
     "id":"colossal-mice",
     "label":"Yahoo News / Telegraph, «Scientists dispute Game of Thrones wolves brought back from extinction»",
     "url":"https://www.yahoo.com/news/scientists-dispute-game-thrones-wolves-203052253.html",
     "note":"In March 2025 Colossal reported a «woolly mouse», with seven genes edited in mouse embryos to give long, thick, woolly hair."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/animali@A1",
   "lessonKey":"crispr/animali",
   "level":"A1",
   "minutes":15,
   "title":"CRISPR negli animali",
   "titleEn":"CRISPR in Animals",
   "plainKickers":true,
   "labels":{
    "hook":"Dai maiali alle zanzare",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR negli animali"
   },
   "hook":{
    "question":"Qual è l'animale più pericoloso del mondo?",
    "en":"What is the most dangerous animal in the world?",
    "prediction":{
     "options":[{"it":"Lo squalo","en":"The shark"},{"it":"Il leone","en":"The lion"},{"it":"La zanzara","en":"The mosquito"}],
     "answer":"The mosquito: it carries malaria, which kills about 600,000 people a year."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di animali e di CRISPR.",
     "en":"Hi! Today we talk about animals and CRISPR."
    },
    "warmup":[
     {"it":"il maiale","en":"pig"},
     {"it":"la zanzara","en":"mosquito"},
     {"it":"il virus","en":"virus"},
     {"it":"la porta","en":"door"},
     {"it":"estinto","en":"extinct"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: what don't you eat? Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very old wolf that is not coming back."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · gli animali sani",
     "title":"Il maiale che non si ammala",
     "titleEn":"The pig that doesn't get sick",
     "blocks":[{"type":"image","imageId":"cr5-pig","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"I maiali prendono un virus e stanno molto male.","en":"Pigs catch a virus and get very ill."},{"id":"a2","it":"Costa agli allevatori miliardi di euro.","en":"It costs farmers billions of euros."},{"id":"a3","it":"Il virus entra nelle cellule da una piccola porta.","en":"The virus enters the cells through a small door."},{"id":"a4","it":"Gli scienziati usano CRISPR e tolgono un pezzo della porta.","en":"Scientists use CRISPR and remove a piece of the door."}]},{"type":"fox","line":{"expression":"curious","text":"Think of the virus as a key and the door as a lock. Scientists changed the lock a little, so now the key doesn't fit."}},{"type":"door","id":"cr5-door","prompt":"Il virus vuole entrare. Tocca il pezzo della porta.","en":"The virus wants to get in. Tap the piece of the door.","labels":{"virus":"il virus","door":"la porta","cell":"la cellula"},"before":{"it":"Il virus entra: il maiale sta male.","en":"The virus gets in: the pig is ill."},"after":{"it":"Il virus non può entrare: il maiale sta bene!","en":"The virus can't get in: the pig is well!"}},{"type":"p","sentences":[{"id":"a5","it":"Ora il virus non può entrare. Il maiale sta bene.","en":"Now the virus can't get in. The pig is well."},{"id":"a6","it":"Nel 2025 gli Stati Uniti approvano questi maiali.","en":"In 2025 the United States approves these pigs."}]},{"type":"useful","id":"cr5a1-u-stai","it":"Come stai?","en":"How are you?","when":"Greeting a friend.","note":"«Sto bene» = I'm well. «Sto male» = I feel ill."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · le zanzare",
     "title":"Il problema delle zanzare",
     "titleEn":"The mosquito problem",
     "blocks":[{"type":"image","imageId":"cr5-mosquito","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"L'animale più pericoloso non è lo squalo. Non è il leone.","en":"The most dangerous animal isn't the shark. It isn't the lion."},{"id":"b2","it":"È la zanzara! La malaria uccide circa seicentomila persone all'anno.","en":"It's the mosquito! Malaria kills about 600,000 people a year."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! It's the mosquito, not the shark."}},{"type":"p","sentences":[{"id":"b3","it":"Di solito un genitore passa un gene a metà dei figli.","en":"Normally a parent passes a gene to half of the children."},{"id":"b4","it":"Un gene drive si copia da solo: quasi tutti i figli lo ricevono.","en":"A gene drive copies itself: almost all the children get it.","gap":{"id":"cr5a1-gap-quasi","answer":"quasi","options":["mai","quasi","poco"]}}]},{"type":"fox","line":{"expression":"curious","text":"A normal gene is like a coin toss for each child. A gene drive rigs the coin, so almost every child wins it."}},{"type":"drive","id":"cr5-drive","prompt":"Tocca il pulsante. Quale gene si diffonde?","en":"Tap the button. Which gene spreads?","normal":"gene normale","drive":"gene drive","next":"Avanti","done":{"it":"Il gene drive arriva quasi a tutte le zanzare.","en":"The gene drive reaches almost all the mosquitoes."}},{"type":"p","sentences":[{"id":"x1","it":"Una zanzara vola lontano.","en":"A mosquito flies far away."},{"id":"x2","it":"Il gene drive viaggia con lei.","en":"The gene drive travels with it."},{"id":"x3","it":"Per questo gli scienziati parlano con le persone prima.","en":"That's why scientists talk to people first."}]},{"type":"voice","id":"cr5-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Kevin Esvelt","role":{"it":"biologo, MIT","en":"biologist, MIT"},"it":"È uno dei primi scienziati che parlano di gene drive. Dice: le persone che vivono lì devono partecipare fin dall'inizio.","en":"He is one of the first scientists to talk about gene drives. He says: the people who live there must take part from the start."},{"type":"p","sentences":[{"id":"b5","it":"Può fermare la malaria. Per ora è solo nei laboratori.","en":"It could stop malaria. For now it's only in laboratories."},{"id":"b6","it":"Una volta fuori, non si può più richiamare.","en":"Once it's out, it can't be called back."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il mammut",
     "title":"Riportiamo il mammut?",
     "titleEn":"Bring back the mammoth?",
     "blocks":[{"type":"image","imageId":"cr5-mammoth","float":"right","size":"small"},{"type":"p","sentences":[{"id":"c1","it":"Alcuni scienziati sognano di riportare il mammut.","en":"Some scientists dream of bringing back the mammoth."},{"id":"c2","it":"Nel 2025 un'azienda ha fatto dei topi con il pelo lungo, come un mammut.","en":"In 2025 a company made mice with long hair, like a mammoth."},{"id":"c3","it":"Ha fatto anche dei lupi grigi simili al lupo terribile.","en":"It also made grey wolves similar to the dire wolf."},{"id":"c4","it":"Ma sono ancora lupi, con un mantello nuovo.","en":"But they are still wolves, with a new coat."}]},{"type":"fox","line":{"expression":"neutral","text":"The mice have a mammoth's coat, but they are still mice. A coat is not a whole animal."}},{"type":"reveal","id":"cr5a1-reveal","q":"Quante lettere di DNA separano un mammut da un elefante? Poche o milioni?","en":"How many letters of DNA separate a mammoth from an elephant? A few, or millions?","options":[{"it":"Poche","en":"A few"},{"it":"Milioni","en":"Millions","correct":true}],"reveal":{"it":"Milioni. Un pelo lanoso non basta.","en":"Millions. A woolly coat isn't enough.","sourceId":"dire-wolf"}},{"type":"readmore","id":"cr5-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il topo lanoso","en":"The woolly mouse"},"sentences":[{"id":"cr5-more-1","it":"La scienziata Beth Shapiro lavora per l'azienda dei topi lanosi.","en":"Beth Shapiro works for the company of the woolly mice."},{"id":"cr5-more-2","it":"Dice che è un buon primo passo.","en":"She says it is a good first step."},{"id":"cr5-more-3","it":"Ma un topo non è un elefante: c'è ancora molto da fare.","en":"But a mouse is not an elephant: there is still a lot to do."}]},{"type":"p","sentences":[{"id":"c5","it":"Gli animali si possono modificare. E gli esseri umani? Nella prossima lezione: la medicina.","en":"Animals can be edited. And humans? In the next lesson: medicine."}]}]
    }
   ],
   "annotations":{
    "maiale":{
     "lemma":"maiale",
     "en":"pig",
     "pos":"noun, masculine"
    },
    "maiali":{
     "lemma":"maiale",
     "en":"pigs",
     "pos":"noun, masculine plural"
    },
    "porta":{
     "lemma":"porta",
     "en":"door (here: the receptor on the cell)",
     "pos":"noun, feminine"
    },
    "topi":{
     "lemma":"topo",
     "en":"mice",
     "pos":"noun, masculine plural"
    }
   },
   "phrases":[
    {
     "it":"stare male",
     "en":"to feel ill"
    },
    {
     "it":"da solo",
     "en":"by itself"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g43",
    "title":"Non può entrare: dire «no» con non",
    "titleEn":"It can't get in: saying no with non",
    "slides":[
     {"tab":"Le forme","title":"Non + verb","sub":"To say no, put non before the verb.","columns":[{"head":"non + verb","accent":true,"rows":[{"left":"Entra.","it":"{Non} entra."},{"left":"Può entrare.","it":"{Non} può entrare."},{"left":"Sta bene.","it":"{Non} sta bene."}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Ora il virus {non} può entrare.","en":"Now the virus can't get in.","note":"non + può"},{"it":"L'animale più pericoloso {non} è lo squalo.","en":"The most dangerous animal isn't the shark.","note":"non + è"}],"fox":"At a restaurant: «Non mangio carne.» I don't eat meat."}
    ],
    "more":["Non goes right before the verb, even with pronouns: «Non lo so.» I don't know."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr5a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g43"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr5a1-sort",
     "kind":"sort",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"cr5a1-sort-b","title":{"it":"Quale animale?","en":"Which animal?"},"prompt":"Chi è? Scegli.","en":"Which one is it? Choose.","bins":[{"id":"pig","it":"il maiale","en":"the pig"},{"id":"mos","it":"la zanzara","en":"the mosquito"},{"id":"mouse","it":"il topo","en":"the mouse"}],"items":[{"it":"Il virus non può entrare.","en":"The virus can't get in.","bin":"pig","why":{"it":"Il maiale ha una porta con un pezzo in meno.","en":"The pig has a door with a piece missing."}},{"it":"Un gene si copia da solo.","en":"A gene copies itself.","bin":"mos","why":{"it":"È il gene drive: quasi tutti i figli lo ricevono.","en":"That's the gene drive: almost all the children get it."}},{"it":"Ha il pelo lungo e dorato.","en":"It has long golden fur.","bin":"mouse","why":{"it":"Il topo lanoso assomiglia a un mammut.","en":"The woolly mouse looks like a mammoth."}},{"it":"Resta sano.","en":"It stays healthy.","bin":"pig","why":{"it":"Il virus non entra, quindi il maiale non si ammala.","en":"The virus can't get in, so the pig doesn't get ill."}}],"done":{"it":"Ora conosci gli animali della lezione.","en":"Now you know the animals of the lesson."}}
    },
    {
     "id":"cr5a1-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["Il virus entra da una porta.","Gli scienziati tolgono un pezzo della porta.","Il maiale sta bene."],
     "hint":"Door, edit, healthy.",
     "explain":"Door, edit, healthy."
    },
    {
     "id":"cr5a1-pat",
     "kind":"build",
     "en":"Say it: The mosquito is not a mouse.",
     "tiles":["La","zanzara","non","è","un","topo"],
     "extra":["no"],
     "tags":["grammar:g43"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr5a1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🐖","en":"the pig","answer":"il maiale","alt":["maiale"]},{"pic":"🦟","en":"the mosquito","answer":"la zanzara","alt":["zanzara"]}],
     "tags":["vocab:maiale","vocab:zanzara"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr5a1-chat",
     "kind":"chat",
     "tags":["story:part1","grammar:g43"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cr5a1-chat","turns":[{"fox":{"it":"Ciao! Il maiale sta male. Che cosa ha preso?","en":"Hi! The pig is ill. What did it catch?"},"pick":{"before":"Ha preso un ","after":".","words":[{"it":"virus"},{"it":"mammut","why":"A mammoth is an extinct animal."},{"it":"topo","why":"A mouse is an animal."}],"en":"It caught a virus."}},{"fox":{"it":"E dopo CRISPR? Può entrare il virus?","en":"And after CRISPR? Can the virus get in?"},"pick":{"before":"No, il virus ","after":" può entrare.","words":[{"it":"non"},{"it":"mai","why":"«Mai» = never; here we need «non»."},{"it":"no","why":"We already said «no»; now we need «non»."}],"en":"No, the virus can't get in."}}],"end":{"it":"Bravo: il maiale sta bene!","en":"Well done: the pig is well!"}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa non mangi? Che cosa mangi?",
    "en":"What don't you eat? What do you eat?",
    "hints":["Tell us what you don't eat, and what you eat instead. Use non: non mangio carne.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Non mangio","it":"la carne","en":"meat"},
     {"group":"Non mangio","it":"il pesce","en":"fish"},
     {"group":"Non mangio","it":"i dolci","en":"sweets"},
     {"group":"Mangio","it":"la verdura","en":"vegetables"},
     {"group":"Mangio","it":"la frutta","en":"fruit"},
     {"group":"Mangio","it":"la pasta","en":"pasta"}
    ],
    "frames":[
     {"it":"Non mangio ___.","en":"I don't eat …","options":[["la carne","il pesce","i dolci"]]},
     {"it":"Ma mangio ___.","en":"But I eat …","options":[["la verdura","la frutta","la pasta"]]}
    ],
    "starter":"Non mangio…",
    "minWords":10,
    "lessonWords":["non","mangio","ma","carne","pesce","dolci","verdura","frutta","pasta"],
    "example":"Non mangio la carne. Ma mangio la verdura e la pasta!",
    "speaking":{
     "prompt":"Dillo a voce: che cosa non mangi?",
     "en":"Say it out loud: what don't you eat?"
    },
    "blocks":[
     {"type":"words","id":"cr5a1-words"},
     {"type":"match","id":"cr5a1-pics","prompt":"Abbina gli animali!","en":"Match the animals!","pairs":[{"pic":"🐷","a":"pig","b":"il maiale"},{"pic":"🦟","a":"mosquito","b":"la zanzara"},{"pic":"🐭","a":"mouse","b":"il topo"},{"pic":"🐺","a":"wolf","b":"il lupo"}],"done":{"it":"Che bello zoo!","en":"What a nice zoo!"}}
    ]
   },
   "funFact":{
    "imageId":"cr5-wolf",
    "title":"Un lupo molto antico",
    "titleEn":"A very ancient wolf",
    "fact":"Il lupo terribile è sparito circa dodicimila anni fa. Non era un lupo grigio: era di una linea più antica.",
    "factEn":"The dire wolf vanished about twelve thousand years ago. It wasn't a grey wolf: it came from an older line.",
    "sourceIds":["dire-wolf"],
    "kind":"artifact",
    "tags":["animals","science"]
   },
   "atlas":{
    "topic":"CRISPR negli animali",
    "place":"Il laboratorio",
    "era":"2025"
   },
   "images":[
    {
     "id":"cr5-pig",
     "src":"images/93599e3bac8e.avif",
     "title":"Cochon domestique (Sus scrofa domesticus) (2).jpg",
     "creator":"Gzen92",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Cochon_domestique_(Sus_scrofa_domesticus)_(2).jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"A pink pig standing in dark soil on a farm",
     "caption":"Un maiale in una fattoria.",
     "ratio":1.5
    },
    {
     "id":"cr5-mosquito",
     "src":"images/dd475deeac62.avif",
     "title":"Anopheles gambiae mosquito feeding (CDC PHIL 1354).jpg",
     "creator":"CDC / James D. Gathany",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg#Licensing",
     "modified":false,
     "alt":"A mosquito standing on skin against a blue background",
     "caption":"Una zanzara Anopheles.",
     "ratio":1.5031
    },
    {
     "id":"cr5-mammoth",
     "src":"images/e04e937a173f.avif",
     "title":"Mammoth model.JPG",
     "creator":"HTO",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_model.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Mammoth_model.JPG#Licensing",
     "modified":false,
     "alt":"A life-size model of a woolly mammoth with long tusks in a museum hall",
     "caption":"Un modello di mammut in un museo.",
     "ratio":1.3333
    },
    {
     "id":"cr5-wolf",
     "src":"images/26286d15425b.avif",
     "title":"Scandinavian grey wolf Canis lupus.jpg",
     "creator":"Malene Thyssen",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Scandinavian_grey_wolf_Canis_lupus.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/",
     "modified":false,
     "alt":"A grey wolf standing on a grassy hill in profile",
     "caption":"Un lupo grigio di oggi.",
     "ratio":1.4938
    }
   ],
   "sources":[
    {
     "id":"pig-prrs",
     "label":"University of Edinburgh, «Gene-edited pigs approved for US market», 1 May 2025",
     "url":"https://www.ed.ac.uk/news/gene-edited-pigs-approved-for-us-market",
     "note":"The US FDA approved (30 April 2025) the gene edit, developed at the Roslin Institute and used by Genus/PIC, that makes pigs resistant to PRRS; the CD163 gene makes the cell-surface receptor the virus uses to infect cells."
    },
    {
     "id":"pig-cost",
     "label":"Genetic Literacy Project, «CRISPR pork: U.S. approves first gene-edited pigs for consumption», 9 September 2025",
     "url":"https://geneticliteracyproject.org/2025/09/09/crispr-pork-u-s-approves-first-gene-edited-pigs-for-consumption/",
     "note":"PRRS cost the US pork industry about US$1.2 billion a year (2016-2020); the Roslin/Genus team used CRISPR to remove the gene the virus needs to infect pigs."
    },
    {
     "id":"malaria-who",
     "official":true,
     "label":"WHO, «Malaria» fact sheet",
     "url":"https://www.who.int/news-room/fact-sheets/detail/malaria",
     "note":"Malaria is carried by Anopheles mosquitoes and kills hundreds of thousands of people each year, most of them children in Africa."
    },
    {
     "id":"gene-drive-2026",
     "label":"News-Medical, «African nations seek decision-making power over gene-drive malaria tools», 2 November 2026",
     "url":"https://news-medical.net/news/20261102/African-nations-seek-decision-making-power-over-gene-drive-malaria-tools.aspx",
     "note":"Gene-drive technology is so far confined to laboratories; no gene-drive mosquito has been released anywhere in the world; Target Malaria hopes for field trials by 2030."
    },
    {
     "id":"dire-wolf",
     "label":"Scientific American, «The dire wolf isn't back, but here's what de-extinction tech can actually do»",
     "url":"https://www.scientificamerican.com/article/the-dire-wolf-isnt-back-but-heres-what-de-extinction-tech-can-actually-do/",
     "note":"Colossal edited 20 sites in 14 genes of the gray wolf; many scientists say the animals are gene-edited gray wolves, not dire wolves; DNA evidence showed dire wolves belonged to a much older lineage."
    },
    {
     "id":"colossal-mice",
     "label":"Yahoo News / Telegraph, «Scientists dispute Game of Thrones wolves brought back from extinction»",
     "url":"https://www.yahoo.com/news/scientists-dispute-game-thrones-wolves-203052253.html",
     "note":"In March 2025 Colossal reported a «woolly mouse», with seven genes edited in mouse embryos to give long, thick, woolly hair."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "anemia":{
  "journey":{
   "id":"crispr/anemia@A2",
   "lessonKey":"crispr/anemia",
   "level":"A2",
   "minutes":20,
   "title":"CRISPR in medicina",
   "titleEn":"CRISPR in Human Medicine",
   "plainKickers":true,
   "labels":{
    "hook":"Dal laboratorio al paziente",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR in medicina"
   },
   "hook":{
    "question":"Esiste già una medicina CRISPR per gli esseri umani?",
    "en":"Is there already a CRISPR medicine for humans?",
    "prediction":{
     "options":[{"it":"No, solo in laboratorio","en":"No, only in the lab"},{"it":"Sì, dal 2023","en":"Yes, since 2023"},{"it":"Solo per gli animali","en":"Only for animals"}],
     "answer":"Yes: since 2023 there is a CRISPR medicine for sickle cell disease."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di medicina: come cura CRISPR i pazienti.",
     "en":"Hi! Today we talk about medicine: how CRISPR treats patients."
    },
    "warmup":[
     {"it":"il paziente","en":"patient"},
     {"it":"il sangue","en":"blood"},
     {"it":"il fegato","en":"liver"},
     {"it":"curare","en":"to cure"},
     {"it":"la bolla","en":"bubble"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me where you went yesterday."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very curved reason for a name."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · due modi",
     "title":"Due modi per curare",
     "titleEn":"Two ways to cure",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"I medici possono usare CRISPR in due modi.","en":"Doctors can use CRISPR in two ways."},{"id":"a2","it":"Fuori dal corpo: prendono delle cellule del paziente, le modificano in laboratorio e le rimettono dentro.","en":"Outside the body: they take some of the patient's cells, edit them in the laboratory and put them back."},{"id":"a3","it":"Dentro il corpo: mettono le forbici in piccole bolle di grasso e le mandano nel sangue.","en":"Inside the body: they put the scissors in tiny bubbles of fat and send them through the blood.","gap":{"id":"cr6a2-gap-grasso","answer":"grasso","options":["grasso","acqua","pane"]}},{"id":"a4","it":"Le bolle viaggiano fino al fegato e lasciano lì le forbici.","en":"The bubbles travel to the liver and deliver the scissors there."}]},{"type":"match","id":"cr6a2-match","prompt":"Abbina: dove succede?","en":"Match: where does it happen?","pairs":[{"pic":"🧫","a":"fuori dal corpo","aEn":"outside the body","b":"si modificano le cellule in laboratorio"},{"pic":"🫧","a":"dentro il corpo","aEn":"inside the body","b":"le bolle viaggiano nel sangue"},{"pic":"✂️","a":"le forbici","aEn":"the scissors","b":"arrivano al fegato nelle bolle"}],"done":{"it":"Ora conosci i due modi.","en":"Now you know the two ways."}},{"type":"p","sentences":[{"id":"x1","it":"Il metodo «fuori dal corpo» funziona bene con il sangue.","en":"The “outside the body” method works well with blood."},{"id":"x2","it":"I medici possono prendere le cellule, modificarle e rimetterle dentro.","en":"Doctors can take the cells, edit them and put them back."},{"id":"x3","it":"Il fegato, invece, non si può prendere: per questo le bolle di grasso portano le forbici fino a lì.","en":"The liver, on the other hand, can't be taken out: that's why the fat bubbles carry the scissors all the way there."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la prima medicina",
     "title":"La prima medicina CRISPR",
     "titleEn":"The first CRISPR medicine",
     "blocks":[{"type":"image","imageId":"cr6-redcells","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Ricordi l'anemia falciforme? Per una sola lettera sbagliata, i globuli rossi diventano duri e curvi e causano un dolore terribile.","en":"Remember sickle cell disease? Because of one wrong letter, red blood cells become hard and curved, and they cause terrible pain."},{"id":"b2","it":"Prima della nascita, ogni bambino usa un'emoglobina diversa, una emoglobina «di riserva».","en":"Before birth, every baby uses a different haemoglobin, a “spare” one."},{"id":"b3","it":"Dopo la nascita, il corpo la spegne.","en":"After birth, the body switches it off."},{"id":"b4","it":"La medicina CRISPR la riaccende.","en":"The CRISPR medicine switches it back on."}]},{"type":"sickle","id":"cr6-sickle","kicker":"L'emoglobina di riserva","prompt":"Riaccendi l'emoglobina di riserva.","en":"Switch the spare haemoglobin back on.","switch":"emoglobina di riserva","off":"spenta","on":"accesa","before":{"it":"Le cellule sono dure e curve: fanno male.","en":"The cells are hard and curved: they hurt."},"after":{"it":"Le cellule sono morbide e rotonde!","en":"The cells are soft and round!"}},{"type":"p","sentences":[{"id":"b5","it":"L'emoglobina di riserva fa il lavoro, e i globuli rossi restano morbidi e rotondi.","en":"The spare haemoglobin does the job, and the red cells stay soft and round."},{"id":"b6","it":"Nel 2023 è diventata la prima medicina CRISPR approvata.","en":"In 2023 it became the first CRISPR medicine ever approved."},{"id":"b7","it":"Quasi tutti i pazienti degli studi non hanno più avuto crisi dolorose.","en":"Almost all the patients in the studies stopped having painful crises."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: since 2023 there's a CRISPR medicine, and it's for sickle cell disease."}},{"type":"p","sentences":[{"id":"b8","it":"Ma c'è un problema: costa più di due milioni di dollari.","en":"But there's a problem: it costs over two million dollars."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un solo bambino",
     "title":"Una medicina per un solo bambino",
     "titleEn":"A medicine for one baby",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 2024, negli Stati Uniti, è nato un bambino con una malattia molto rara.","en":"In 2024, in the United States, a baby was born with a very rare disease."},{"id":"c2","it":"Per una lettera sbagliata, il suo fegato non riusciva a pulire il sangue.","en":"Because of one wrong letter, his liver couldn't clean his blood."}]},{"type":"reveal","id":"cr6a2-reveal","q":"Quanto tempo hanno impiegato i medici per fare la sua medicina? Sei anni o sei mesi?","en":"How long did the doctors take to make his medicine? Six years or six months?","options":[{"it":"Sei anni","en":"Six years"},{"it":"Sei mesi","en":"Six months","correct":true}],"reveal":{"it":"Sei mesi. Di solito una medicina nuova ha bisogno di molti anni.","en":"Six months. Usually a new medicine needs many years.","sourceId":"kj-chop"}},{"type":"p","sentences":[{"id":"x4","it":"Il bambino si chiama KJ.","en":"The baby is called KJ."},{"id":"x5","it":"La sua malattia è così rara che colpisce circa un bambino su un milione.","en":"His disease is so rare that it affects about one baby in a million."},{"id":"x6","it":"I medici hanno preparato la medicina in circa sei mesi. Di solito ci vogliono molti anni.","en":"Doctors prepared the medicine in about six months. Usually it takes many years."}]},{"type":"p","sentences":[{"id":"c3","it":"I medici hanno disegnato una medicina CRISPR solo per lui, per la sua lettera esatta.","en":"Doctors designed a CRISPR medicine for him alone, for his exact letter."},{"id":"c4","it":"Hanno usato la «matita» della lezione 3.","en":"They used the “pencil” from lesson 3."},{"id":"c5","it":"Oggi il bambino cresce e sta bene.","en":"Today the baby is growing and doing well."}]},{"type":"fox","line":{"expression":"wink","text":"A medicine made for one baby. You can't get more tailored than that."}},{"type":"useful","id":"cr6a2-u-senti","it":"Come ti senti?","en":"How are you feeling?","when":"Asking a friend how they feel.","note":"«Mi sento bene» = I feel well. «Mi sento stanco» = I feel tired."},{"type":"voice","id":"cr6-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Kiran Musunuru","role":{"it":"medico, Università della Pennsylvania","en":"doctor, University of Pennsylvania"},"it":"Era nella squadra che ha curato KJ. Dice che ogni paziente merita una possibilità, qualunque sia la sua malattia.","en":"He was on the team that treated KJ. He says every patient deserves a chance, whatever their disease."},{"type":"p","sentences":[{"id":"c6","it":"È la prima medicina fatta per una sola persona.","en":"It was the first medicine made for one single person."},{"id":"c7","it":"Ma finora queste cure cambiano le cellule di un solo paziente.","en":"But so far, all these cures change the cells of one patient only."},{"id":"c8","it":"Che cosa succede se modifichiamo un embrione, all'inizio della vita?","en":"What happens if we edit an embryo, at the very start of life?"}]}]
    }
   ],
   "annotations":{
    "falciforme":{
     "lemma":"falciforme",
     "en":"sickle-shaped (anemia falciforme = sickle cell disease)",
     "pos":"adj"
    },
    "medici":{
     "lemma":"medico",
     "en":"doctors",
     "pos":"noun, masculine plural"
    },
    "sta":{
     "lemma":"stare",
     "en":"is (sta bene = is well)",
     "pos":"verb"
    },
    "senti":{
     "lemma":"sentirsi",
     "en":"you feel (come ti senti? = how are you feeling?)",
     "pos":"verb"
    },
    "sento":{
     "lemma":"sentirsi",
     "en":"I feel",
     "pos":"verb"
    },
    "sente":{
     "lemma":"sentirsi",
     "en":"he/she feels",
     "pos":"verb"
    }
   },
   "phrases":[
    {
     "it":"di riserva",
     "en":"spare"
    },
    {
     "it":"stare meglio",
     "en":"to feel better"
    },
    {
     "it":"più di",
     "en":"more than"
    },
    {
     "it":"per una sola persona",
     "en":"for one single person"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È nato, è diventata: il passato prossimo con essere",
    "titleEn":"He was born, it became: the passato prossimo with essere",
    "slides":[
     {"tab":"Le forme","title":"Essere + participle","sub":"For some verbs (born, went, became, arrived): essere (sono, sei, è, siamo, siete, sono) + a participle that matches the subject.","columns":[{"head":"nascere","accent":true,"rows":[{"left":"io","it":"sono {nato}"},{"left":"lui","it":"è {nato}"},{"left":"lei","it":"è {nata}"},{"left":"noi","it":"siamo {nati}"},{"left":"loro","it":"sono {nati}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Un bambino {è nato} con una malattia rara.","en":"A baby was born with a rare disease.","note":"lui: è + nato"},{"it":"La medicina {è diventata} la prima approvata.","en":"The medicine became the first approved.","note":"lei (la medicina): è + diventata"},{"it":"Gli studi {sono finiti} bene.","en":"The studies ended well.","note":"loro: sono + finiti"}],"fox":"At work: «Ieri sono andato al mercato.» Yesterday I went to the market."}
    ],
    "more":["The participle agrees like an adjective: nato / nata / nati / nate.","Many verbs of movement or change use essere: andare, arrivare, diventare, nascere, rimanere."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr6a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr6a2-pat",
     "kind":"build",
     "en":"Say it in the past: The patient arrived at the hospital.",
     "tiles":["La","paziente","è","arrivata","in","ospedale"],
     "extra":["ha","arrivato"],
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr6a2-gaps",
     "kind":"gaps",
     "tags":["story:part1","story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Le bolle di grasso viaggiano nel ___ e arrivano al ___. La medicina costa più di due milioni di ___.",
     "answers":[["sangue"],["fegato"],["dollari"]],
     "extra":["cuore","metri"],
     "done":{"it":"Perfetto: dal sangue al fegato.","en":"Perfect: from the blood to the liver."}
    },
    {
     "id":"cr6a2-odd",
     "kind":"odd",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è dentro il corpo?",
     "en":"Which word is not inside the body?",
     "odd":3,
     "items":[{"it":"il sangue","en":"the blood","pic":"🩸"},{"it":"la cellula","en":"the cell","pic":"🧬"},{"it":"il cuore","en":"the heart","pic":"🫀"},{"it":"il laboratorio","en":"the laboratory","pic":"🧪"}],
     "why":{"it":"Il laboratorio è un posto fuori dal corpo.","en":"The laboratory is a place outside the body."}
    },
    {
     "id":"cr6a2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🩸","en":"the blood","answer":"il sangue","alt":["sangue"]},{"pic":"💊","en":"the medicine","answer":"la medicina","alt":["medicina"]}],
     "tags":["vocab:sangue","vocab:medicina"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr6a2-gap-nato",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Nel 2024 è ___ un bambino con una malattia rara.",
     "en":"In 2024 a baby was born with a rare disease.",
     "answer":"nato",
     "choices":["nato","nata","nati"],
     "tags":["grammar:g12","story:part3"],
     "hint":"Un bambino: maschile.",
     "explain":"È nato."
    },
    {
     "id":"cr6a2-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["I medici prendono le cellule del paziente.","I medici le modificano in laboratorio.","I medici rimettono le cellule nel corpo.","Il paziente sta meglio."],
     "hint":"Take, edit, put back, better.",
     "explain":"Outside the body: take the cells, edit them, put them back; then the patient gets better."
    }
   ],
   "makeItYours":{
    "prompt":"Dove sei andato ieri?",
    "en":"Where did you go yesterday?",
    "hints":["Tell us about yesterday in the passato prossimo with essere: sono andato, sono arrivato, sono uscito. (Women: andata, arrivata, uscita.)","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Ieri sono","it":"andato al mercato","en":"gone to the market"},
     {"group":"Ieri sono","it":"andato al parco","en":"gone to the park"},
     {"group":"Ieri sono","it":"andato in farmacia","en":"gone to the pharmacy"},
     {"group":"Ieri sono","it":"rimasto a casa","en":"stayed at home"},
     {"group":"Poi sono","it":"uscito con un amico","en":"gone out with a friend"},
     {"group":"Poi sono","it":"tornato a casa","en":"come back home"},
     {"group":"Sono","it":"arrivato tardi","en":"arrived late"},
     {"group":"Sono","it":"arrivato presto","en":"arrived early"},
     {"group":"Mi sento","it":"bene","en":"well"}
    ],
    "frames":[
     {"it":"Ieri sono ___.","en":"Yesterday I …","options":[["andato al mercato","andato al parco","andato in farmacia","rimasto a casa"]]},
     {"it":"Poi sono ___.","en":"Then I …","options":[["uscito con un amico","tornato a casa"]]},
     {"it":"Sono ___.","en":"I …","options":[["arrivato tardi","arrivato presto"]]},
     {"it":"Oggi mi sento ___.","en":"Today I feel …","options":[["bene","stanco","felice"]]}
    ],
    "starter":"Ieri sono…",
    "minWords":20,
    "lessonWords":["sono","andato","arrivato","uscito","tornato","rimasto","poi","ieri","mi","sento","bene","amico"],
    "example":"Ieri sono andato al mercato. Poi sono uscito con un amico. Sono tornato a casa tardi. Oggi mi sento bene!",
    "speaking":{
     "prompt":"Racconta a voce: dove sei andato ieri?",
     "en":"Say it out loud: where did you go yesterday?"
    },
    "blocks":[
     {"type":"exercise","ex":{"id":"cr6a2-sort","kind":"sort","tags":["story:part1"],"hint":"","explain":"","block":{"type":"sort","id":"cr6a2-sort-b","title":{"it":"Due modi","en":"Two ways"},"prompt":"Dove succede? Scegli.","en":"Where does it happen? Choose.","bins":[{"id":"out","it":"fuori dal corpo","en":"outside the body"},{"id":"in","it":"dentro il corpo","en":"inside the body"}],"items":[{"it":"Si modificano le cellule in laboratorio.","en":"The cells are edited in the laboratory.","bin":"out","why":{"it":"Il laboratorio è fuori dal corpo.","en":"The laboratory is outside the body."}},{"it":"Le bolle di grasso viaggiano nel sangue.","en":"The fat bubbles travel through the blood.","bin":"in","why":{"it":"Il sangue è dentro il corpo.","en":"Blood is inside the body."}},{"it":"I medici prendono le cellule del paziente.","en":"Doctors take the patient's cells.","bin":"out","why":{"it":"Le cellule escono dal corpo.","en":"The cells leave the body."}},{"it":"Le forbici arrivano al fegato.","en":"The scissors reach the liver.","bin":"in","why":{"it":"Il fegato è dentro il corpo.","en":"The liver is inside the body."}}],"done":{"it":"Ora sai la differenza.","en":"Now you know the difference."}}}},
     {"type":"words","id":"cr6a2-words"}
    ]
   },
   "funFact":{
    "imageId":"cr6-sickle-tool",
    "title":"Una falce nel sangue",
    "titleEn":"A sickle in the blood",
    "fact":"L'anemia falciforme ha il nome di una falce, lo strumento dei contadini per tagliare l'erba. Al microscopio, i globuli rossi malati sono curvi come una piccola falce.",
    "factEn":"Sickle cell anaemia is named after a sickle, the farmers' tool for cutting grass. Under the microscope, the sick red cells are curved like a little sickle.",
    "sourceIds":["sickle-name"],
    "kind":"artifact",
    "tags":["medicine","science"]
   },
   "atlas":{
    "topic":"CRISPR in medicina",
    "place":"L'ospedale",
    "era":"2023"
   },
   "images":[
    {
     "id":"cr6-redcells",
     "src":"images/82dc9afb5b15.avif",
     "title":"Sicklecells.jpg",
     "creator":"NIDDK (US National Institutes of Health)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sicklecells.jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Sicklecells.jpg#Licensing",
     "modified":false,
     "alt":"A grey electron-microscope picture of curved sickle-shaped red blood cells next to round ones",
     "caption":"Globuli rossi curvi e rotondi.",
     "ratio":0.8571
    },
    {
     "id":"cr6-sickle-tool",
     "src":"images/4075da4bb063.avif",
     "title":"Sickle - কাস্তে - DSC00437.jpg",
     "creator":"ROCKY",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sickle_-_কাস্তে_-_DSC00437.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"An old curved sickle with a wooden handle",
     "caption":"Una falce.",
     "ratio":1
    }
   ],
   "sources":[
    {
     "id":"casgevy",
     "label":"BioPharma Dive, «FDA approves first CRISPR gene editing therapy for sickle cell», December 2023",
     "url":"https://www.biopharmadive.com/news/crispr-fda-approval-sickle-cell-geneediting-vertex-casgevy/701522/",
     "note":"Casgevy (Vertex / CRISPR Therapeutics), approved by the UK regulator weeks before the FDA (8 December 2023), is the first medicine built from CRISPR; patients' stem cells are edited so that, once put back, they make fetal haemoglobin; list price US$2.2 million."
    },
    {
     "id":"casgevy-price",
     "label":"NPR, «FDA approves first gene-editing treatments for human illness», 8 December 2023",
     "url":"https://www.npr.org/sections/health-shots/2023/12/08/1217123089/fda-approves-first-gene-editing-treatments-for-human-illness",
     "note":"Vertex said the wholesale price of Casgevy would be $2.2 million; it is designed as a one-time treatment."
    },
    {
     "id":"kj-chop",
     "label":"Children's Hospital of Philadelphia, «World's first patient treated with personalized CRISPR gene editing therapy»",
     "url":"https://chop.edu/news/worlds-first-patient-treated-personalized-crispr-gene-editing-therapy-childrens-hospital",
     "note":"Within six months the CHOP/Penn team designed and manufactured a base-editing therapy, delivered to the liver in lipid nanoparticles, to correct baby KJ's faulty enzyme (CPS1 deficiency); first dose February 2025."
    },
    {
     "id":"kj-update",
     "label":"CHOP, «One-year anniversary of the world's first personalized CRISPR therapy», February 2026",
     "url":"https://www.chop.edu/news/childrens-hospital-philadelphia-marks-one-year-anniversary-worlds-first-personalized-crispr",
     "note":"One year after treatment, KJ is doing well; his case is now being followed by a clinical trial of personalized base editing."
    },
    {
     "id":"sickle-name",
     "label":"Medical News Today, «Sickle cell disease: what to know»",
     "url":"https://www.medicalnewstoday.com/amp/articles/302841",
     "note":"Sickle cell is named after a C-shaped farming tool called a sickle, reflecting the shape of the affected cells."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/anemia@A1",
   "lessonKey":"crispr/anemia",
   "level":"A1",
   "minutes":15,
   "title":"CRISPR in medicina",
   "titleEn":"CRISPR in Human Medicine",
   "plainKickers":true,
   "labels":{
    "hook":"Dal laboratorio al paziente",
    "practice1":"Pattern",
    "practice2":"Ripasso: CRISPR in medicina"
   },
   "hook":{
    "question":"Esiste già una medicina CRISPR per gli esseri umani?",
    "en":"Is there already a CRISPR medicine for humans?",
    "prediction":{
     "options":[{"it":"No, solo in laboratorio","en":"No, only in the lab"},{"it":"Sì, dal 2023","en":"Yes, since 2023"},{"it":"Solo per gli animali","en":"Only for animals"}],
     "answer":"Yes: since 2023 there is a CRISPR medicine for sickle cell disease."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di medicina e di CRISPR.",
     "en":"Hi! Today we talk about medicine and CRISPR."
    },
    "warmup":[
     {"it":"il paziente","en":"patient"},
     {"it":"il sangue","en":"blood"},
     {"it":"il fegato","en":"liver"},
     {"it":"curare","en":"to cure"},
     {"it":"la bolla","en":"bubble"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: how are you feeling today? Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very curved reason for a name."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · due modi",
     "title":"Due modi per curare",
     "titleEn":"Two ways to cure",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"I medici usano CRISPR in due modi.","en":"Doctors use CRISPR in two ways."},{"id":"a2","it":"Fuori dal corpo: prendono le cellule del paziente, le modificano e le rimettono dentro.","en":"Outside the body: they take the patient's cells, edit them and put them back."},{"id":"a3","it":"Dentro il corpo: mandano le forbici nel sangue, dentro piccole bolle di grasso.","en":"Inside the body: they send the scissors through the blood, inside tiny bubbles of fat.","gap":{"id":"cr6a1-gap-grasso","answer":"grasso","options":["grasso","acqua","pane"]}},{"id":"a4","it":"Le bolle arrivano al fegato.","en":"The bubbles reach the liver."}]},{"type":"fox","line":{"expression":"curious","text":"Think of the bubbles as tiny delivery vans. Their cargo: the scissors."}},{"type":"match","id":"cr6a1-match","prompt":"Abbina: dove succede?","en":"Match: where does it happen?","pairs":[{"pic":"🧫","a":"fuori dal corpo","aEn":"outside the body","b":"si modificano le cellule"},{"pic":"🫧","a":"dentro il corpo","aEn":"inside the body","b":"le bolle viaggiano nel sangue"},{"pic":"✂️","a":"le forbici","aEn":"the scissors","b":"arrivano al fegato"}],"done":{"it":"Ora conosci i due modi.","en":"Now you know the two ways."}},{"type":"p","sentences":[{"id":"x1","it":"Il sangue è facile da prendere e da rimettere dentro.","en":"Blood is easy to take out and put back in."},{"id":"x2","it":"Il fegato, invece, no.","en":"The liver, though, isn't."},{"id":"x3","it":"Per questo le forbici viaggiano nel sangue.","en":"That's why the scissors travel in the blood."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la prima medicina",
     "title":"La prima medicina CRISPR",
     "titleEn":"The first CRISPR medicine",
     "blocks":[{"type":"image","imageId":"cr6-redcells","float":"right","size":"small"},{"type":"p","sentences":[{"id":"b1","it":"Ricordi l'anemia falciforme? Per una lettera sbagliata, i globuli rossi sono curvi e fanno male.","en":"Remember sickle cell disease? Because of one wrong letter, red blood cells are curved and hurt."},{"id":"b2","it":"Prima della nascita, il bambino ha un'emoglobina di riserva.","en":"Before birth, the baby has a spare haemoglobin."},{"id":"b3","it":"Dopo la nascita, il corpo la spegne.","en":"After birth, the body switches it off."},{"id":"b4","it":"La medicina CRISPR la riaccende.","en":"The CRISPR medicine switches it back on."}]},{"type":"sickle","id":"cr6-sickle","kicker":"L'emoglobina di riserva","prompt":"Riaccendi l'emoglobina di riserva.","en":"Switch the spare haemoglobin back on.","switch":"emoglobina di riserva","off":"spenta","on":"accesa","before":{"it":"Le cellule sono curve: fanno male.","en":"The cells are curved: they hurt."},"after":{"it":"Le cellule sono morbide e rotonde!","en":"The cells are soft and round!"}},{"type":"p","sentences":[{"id":"b5","it":"Ora i globuli rossi sono morbidi e rotondi.","en":"Now the red cells are soft and round."},{"id":"b6","it":"Nel 2023 è diventata la prima medicina CRISPR.","en":"In 2023 it became the first CRISPR medicine."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: since 2023 a CRISPR medicine exists."}},{"type":"p","sentences":[{"id":"b7","it":"Ma costa più di due milioni di dollari.","en":"But it costs over two million dollars."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un solo bambino",
     "title":"Una medicina per un solo bambino",
     "titleEn":"A medicine for one baby",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 2024 è nato un bambino con una malattia rara.","en":"In 2024 a baby was born with a rare disease."},{"id":"c2","it":"Il suo fegato non pulisce il sangue.","en":"His liver doesn't clean his blood."}]},{"type":"reveal","id":"cr6a1-reveal","q":"Quanto tempo hanno impiegato i medici per la sua medicina? Sei anni o sei mesi?","en":"How long did the doctors take for his medicine? Six years or six months?","options":[{"it":"Sei anni","en":"Six years"},{"it":"Sei mesi","en":"Six months","correct":true}],"reveal":{"it":"Sei mesi. Di solito ci vogliono molti anni.","en":"Six months. Usually it takes many years.","sourceId":"kj-chop"}},{"type":"p","sentences":[{"id":"x4","it":"Il bambino si chiama KJ.","en":"The baby is called KJ."},{"id":"x5","it":"La sua malattia è molto rara.","en":"His disease is very rare."},{"id":"x6","it":"I medici hanno preparato la medicina in sei mesi. È molto veloce.","en":"Doctors prepared the medicine in six months. That's very fast."}]},{"type":"p","sentences":[{"id":"c3","it":"I medici hanno fatto una medicina solo per lui.","en":"Doctors made a medicine for him alone."},{"id":"c4","it":"Oggi il bambino si sente bene.","en":"Today the baby feels well."}]},{"type":"useful","id":"cr6a1-u-senti","it":"Come ti senti?","en":"How are you feeling?","when":"Asking a friend how they feel.","note":"«Mi sento bene» = I feel well. «Mi sento stanco» = I feel tired."},{"type":"voice","id":"cr6-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Kiran Musunuru","role":{"it":"medico, Università della Pennsylvania","en":"doctor, University of Pennsylvania"},"it":"Fa parte dei medici di KJ. Dice: ogni paziente merita una possibilità.","en":"He is one of KJ's doctors. He says: every patient deserves a chance."},{"type":"p","sentences":[{"id":"c5","it":"È la prima medicina per una sola persona.","en":"It was the first medicine for one single person."},{"id":"c6","it":"E se modifichiamo un embrione?","en":"And what if we edit an embryo?"}]}]
    }
   ],
   "annotations":{
    "falciforme":{
     "lemma":"falciforme",
     "en":"sickle-shaped (anemia falciforme = sickle cell disease)",
     "pos":"adj"
    },
    "medici":{
     "lemma":"medico",
     "en":"doctors",
     "pos":"noun, masculine plural"
    },
    "sta":{
     "lemma":"stare",
     "en":"is (sta bene = is well)",
     "pos":"verb"
    },
    "senti":{
     "lemma":"sentirsi",
     "en":"you feel (come ti senti? = how are you feeling?)",
     "pos":"verb"
    },
    "sento":{
     "lemma":"sentirsi",
     "en":"I feel",
     "pos":"verb"
    },
    "sente":{
     "lemma":"sentirsi",
     "en":"he/she feels",
     "pos":"verb"
    }
   },
   "phrases":[
    {
     "it":"di riserva",
     "en":"spare"
    },
    {
     "it":"stare meglio",
     "en":"to feel better"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g13",
    "title":"Come ti senti? I verbi riflessivi",
    "titleEn":"How do you feel? Reflexive verbs",
    "slides":[
     {"tab":"Le forme","title":"Mi, ti, si","sub":"Some verbs carry a small pronoun that matches the subject: mi, ti, si, ci, vi, si.","columns":[{"head":"sentirsi","accent":true,"rows":[{"left":"io","it":"{mi} sento"},{"left":"tu","it":"{ti} senti"},{"left":"lui/lei","it":"{si} sente"},{"left":"noi","it":"{ci} sentiamo"},{"left":"voi","it":"{vi} sentite"},{"left":"loro","it":"{si} sentono"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Come {ti senti}?","en":"How are you feeling?","note":"tu: ti senti"},{"it":"Oggi il bambino {si sente} bene.","en":"Today the baby feels well.","note":"lui: si sente"}],"fox":"At the doctor: «Mi sento stanco.» I feel tired."}
    ],
    "more":["Same pattern with other verbs: mi chiamo (I'm called), ti chiami, si chiama."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr6a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g13"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr6a1-pat",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il bambino ___ sente meglio.",
     "en":"The child feels better.",
     "answer":"si",
     "choices":["si","ti","mi"],
     "tags":["grammar:g13"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr6a1-gaps",
     "kind":"gaps",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Le bolle viaggiano nel ___ e arrivano al ___.",
     "answers":[["sangue"],["fegato"]],
     "extra":["cuore"],
     "done":{"it":"Perfetto: dal sangue al fegato.","en":"Perfect: from the blood to the liver."}
    },
    {
     "id":"cr6a1-odd",
     "kind":"odd",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è dentro il corpo?",
     "en":"Which word is not inside the body?",
     "odd":2,
     "items":[{"it":"il sangue","en":"the blood","pic":"🩸"},{"it":"il cuore","en":"the heart","pic":"🫀"},{"it":"il laboratorio","en":"the laboratory","pic":"🧪"}],
     "why":{"it":"Il laboratorio è un posto fuori dal corpo.","en":"The laboratory is a place outside the body."}
    },
    {
     "id":"cr6a1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🩸","en":"the blood","answer":"il sangue","alt":["sangue"]},{"pic":"💊","en":"the medicine","answer":"la medicina","alt":["medicina"]}],
     "tags":["vocab:sangue","vocab:medicina"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr6a1-gap-senti",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Come ti ___?",
     "en":"How are you feeling?",
     "answer":"senti",
     "choices":["senti","sento","sente"],
     "tags":["grammar:g13","story:part3"],
     "hint":"Tu: ti senti.",
     "explain":"Come ti senti?"
    },
    {
     "id":"cr6a1-order",
     "kind":"order",
     "tags":["story:part1"],
     "prompt":"Metti i passi in ordine.",
     "en":"Put the steps in order.",
     "items":["I medici prendono le cellule.","I medici le modificano.","I medici rimettono le cellule nel corpo."],
     "hint":"Take, edit, put back.",
     "explain":"Take the cells, edit them, put them back."
    }
   ],
   "makeItYours":{
    "prompt":"Come ti senti oggi?",
    "en":"How are you feeling today?",
    "hints":["Use mi sento: mi sento bene, mi sento stanco. Add why: perché ho dormito poco.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Oggi mi sento","it":"bene","en":"well"},
     {"group":"Oggi mi sento","it":"stanco","en":"tired"},
     {"group":"Oggi mi sento","it":"felice","en":"happy"},
     {"group":"Oggi mi sento","it":"male","en":"ill"},
     {"group":"Perché","it":"ho dormito poco","en":"I slept little"},
     {"group":"Perché","it":"ho lavorato molto","en":"I worked a lot"}
    ],
    "frames":[
     {"it":"Oggi mi sento ___.","en":"Today I feel …","options":[["bene","stanco","felice","male"]]},
     {"it":"Perché ___.","en":"Because …","options":[["ho dormito poco","ho lavorato molto"]]},
     {"it":"E tu, come ti ___?","en":"And you, how are you feeling?","options":[["senti"]]}
    ],
    "starter":"Oggi mi sento…",
    "minWords":8,
    "lessonWords":["mi","sento","ti","senti","bene","stanco","felice","male","oggi","perché"],
    "example":"Oggi mi sento bene. Perché ho dormito molto. E tu, come ti senti?",
    "speaking":{
     "prompt":"Dillo a voce: come ti senti oggi?",
     "en":"Say it out loud: how are you feeling today?"
    },
    "blocks":[
     {"type":"exercise","ex":{"id":"cr6a1-sort","kind":"sort","tags":["story:part1"],"hint":"","explain":"","block":{"type":"sort","id":"cr6a1-sort-b","title":{"it":"Due modi","en":"Two ways"},"prompt":"Dove succede? Scegli.","en":"Where does it happen? Choose.","bins":[{"id":"out","it":"fuori dal corpo","en":"outside the body"},{"id":"in","it":"dentro il corpo","en":"inside the body"}],"items":[{"it":"Si modificano le cellule.","en":"The cells are edited.","bin":"out","why":{"it":"Le cellule sono fuori dal corpo.","en":"The cells are outside the body."}},{"it":"Le bolle viaggiano nel sangue.","en":"The bubbles travel through the blood.","bin":"in","why":{"it":"Il sangue è dentro il corpo.","en":"Blood is inside the body."}},{"it":"Le forbici arrivano al fegato.","en":"The scissors reach the liver.","bin":"in","why":{"it":"Il fegato è dentro il corpo.","en":"The liver is inside the body."}}],"done":{"it":"Ora sai la differenza.","en":"Now you know the difference."}}}},
     {"type":"words","id":"cr6a1-words"}
    ]
   },
   "funFact":{
    "imageId":"cr6-sickle-tool",
    "title":"Una falce nel sangue",
    "titleEn":"A sickle in the blood",
    "fact":"L'anemia falciforme ha il nome di una falce, lo strumento dei contadini. Al microscopio, i globuli rossi malati sono curvi come una falce.",
    "factEn":"Sickle cell anaemia is named after a sickle, the farmers' tool. Under the microscope, the sick red cells are curved like a sickle.",
    "sourceIds":["sickle-name"],
    "kind":"artifact",
    "tags":["medicine","science"]
   },
   "atlas":{
    "topic":"CRISPR in medicina",
    "place":"L'ospedale",
    "era":"2023"
   },
   "images":[
    {
     "id":"cr6-redcells",
     "src":"images/82dc9afb5b15.avif",
     "title":"Sicklecells.jpg",
     "creator":"NIDDK (US National Institutes of Health)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sicklecells.jpg",
     "license":"Public domain (US federal government work)",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Sicklecells.jpg#Licensing",
     "modified":false,
     "alt":"A grey electron-microscope picture of curved sickle-shaped red blood cells next to round ones",
     "caption":"Globuli rossi curvi e rotondi.",
     "ratio":0.8571
    },
    {
     "id":"cr6-sickle-tool",
     "src":"images/4075da4bb063.avif",
     "title":"Sickle - কাস্তে - DSC00437.jpg",
     "creator":"ROCKY",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Sickle_-_কাস্তে_-_DSC00437.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":false,
     "alt":"An old curved sickle with a wooden handle",
     "caption":"Una falce.",
     "ratio":1
    }
   ],
   "sources":[
    {
     "id":"casgevy",
     "label":"BioPharma Dive, «FDA approves first CRISPR gene editing therapy for sickle cell», December 2023",
     "url":"https://www.biopharmadive.com/news/crispr-fda-approval-sickle-cell-geneediting-vertex-casgevy/701522/",
     "note":"Casgevy (Vertex / CRISPR Therapeutics), approved by the UK regulator weeks before the FDA (8 December 2023), is the first medicine built from CRISPR; patients' stem cells are edited so that, once put back, they make fetal haemoglobin; list price US$2.2 million."
    },
    {
     "id":"casgevy-price",
     "label":"NPR, «FDA approves first gene-editing treatments for human illness», 8 December 2023",
     "url":"https://www.npr.org/sections/health-shots/2023/12/08/1217123089/fda-approves-first-gene-editing-treatments-for-human-illness",
     "note":"Vertex said the wholesale price of Casgevy would be $2.2 million; it is designed as a one-time treatment."
    },
    {
     "id":"kj-chop",
     "label":"Children's Hospital of Philadelphia, «World's first patient treated with personalized CRISPR gene editing therapy»",
     "url":"https://chop.edu/news/worlds-first-patient-treated-personalized-crispr-gene-editing-therapy-childrens-hospital",
     "note":"Within six months the CHOP/Penn team designed and manufactured a base-editing therapy, delivered to the liver in lipid nanoparticles, to correct baby KJ's faulty enzyme (CPS1 deficiency); first dose February 2025."
    },
    {
     "id":"kj-update",
     "label":"CHOP, «One-year anniversary of the world's first personalized CRISPR therapy», February 2026",
     "url":"https://www.chop.edu/news/childrens-hospital-philadelphia-marks-one-year-anniversary-worlds-first-personalized-crispr",
     "note":"One year after treatment, KJ is doing well; his case is now being followed by a clinical trial of personalized base editing."
    },
    {
     "id":"sickle-name",
     "label":"Medical News Today, «Sickle cell disease: what to know»",
     "url":"https://www.medicalnewstoday.com/amp/articles/302841",
     "note":"Sickle cell is named after a C-shaped farming tool called a sickle, reflecting the shape of the affected cells."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "embrioni":{
  "journey":{
   "id":"crispr/embrioni@A2",
   "lessonKey":"crispr/embrioni",
   "level":"A2",
   "minutes":20,
   "title":"Bambini su misura",
   "titleEn":"Designer Babies",
   "plainKickers":true,
   "labels":{
    "hook":"Una modifica per sempre",
    "practice1":"Pattern",
    "practice2":"Ripasso: Bambini su misura"
   },
   "hook":{
    "question":"Una modifica del DNA può passare ai figli?",
    "en":"Can a DNA edit be passed on to children?",
    "prediction":{
     "options":[{"it":"No, mai","en":"No, never"},{"it":"Sì, se modifichi un embrione","en":"Yes, if you edit an embryo"},{"it":"Solo alle figlie","en":"Only to daughters"}],
     "answer":"Yes: if you edit an embryo, the change can pass to children and grandchildren."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di embrioni: che cosa succede se modifichi un bambino all'inizio?",
     "en":"Hi! Today we talk about embryos: what happens if you edit a child at the very start?"
    },
    "warmup":[
     {"it":"l'embrione","en":"embryo"},
     {"it":"il figlio","en":"son; child"},
     {"it":"scegliere","en":"to choose"},
     {"it":"la gemella","en":"twin girl"},
     {"it":"la cellula","en":"cell"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you'll be doing in ten years."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very small beginning."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · due strade",
     "title":"Solo tu, o anche i tuoi figli?",
     "titleEn":"Only you, or your children too?",
     "blocks":[{"type":"image","imageId":"cr7-blast","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nel tuo corpo ci sono due tipi di cellule.","en":"There are two kinds of cells in your body."},{"id":"a2","it":"Quasi tutte sono cellule del corpo: la pelle, il sangue, il fegato.","en":"Almost all are body cells: skin, blood, liver."},{"id":"a3","it":"Se le modifichi, il cambiamento resta con te.","en":"If you edit them, the change stays with you.","gap":{"id":"cr7a2-gap-resta","answer":"resta","options":["resta","dorme","mangia"]}},{"id":"a4","it":"Ma l'uovo e lo spermatozoo sono diversi: passano il DNA ai figli.","en":"But the egg and the sperm are different: they pass DNA to the children."}]},{"type":"tree","id":"cr7-tree","kicker":"Due strade","prompt":"Che cosa modifichi?","en":"What do you edit?","labels":["tu","i figli","i nipoti"],"choices":[{"id":"body","it":"una cellula del corpo","en":"a body cell","after":{"it":"Cambia solo una persona.","en":"Only one person changes."}},{"id":"embryo","it":"un embrione","en":"an embryo","after":{"it":"Cambia tutta la famiglia.","en":"The whole family changes."}}]},{"type":"p","sentences":[{"id":"b1","it":"Un embrione, nei primi giorni, è solo poche cellule.","en":"An embryo, in its first days, is only a few cells."},{"id":"b2","it":"Se lo modifichi, il cambiamento sarà in ogni cellula della futura persona.","en":"If you edit it, the change will be in every cell of the future person."},{"id":"b3","it":"Passerà ai suoi figli, e poi ai figli dei suoi figli.","en":"It will pass to their children, and then to their children's children."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: a change in an embryo can pass to children and grandchildren. A change in a body cell can't."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il no del mondo",
     "title":"Il giorno in cui il mondo ha detto no",
     "titleEn":"The day the world said no",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 2018 uno scienziato cinese ha modificato due embrioni.","en":"In 2018 a Chinese scientist edited two embryos."},{"id":"c2","it":"Voleva proteggerli dal virus dell'HIV.","en":"He wanted to protect them from the HIV virus."},{"id":"c3","it":"Sono nate due gemelle.","en":"Two twin girls were born."}]},{"type":"fox","line":{"expression":"wink","text":"Good intentions, risky method. Science has rules for a reason."}},{"type":"p","sentences":[{"id":"c4","it":"Gli scienziati di tutto il mondo sono rimasti scioccati.","en":"Scientists all over the world were shocked."},{"id":"c5","it":"Il metodo non era sicuro, nessuno conosceva i rischi e i genitori non erano informati bene.","en":"The method wasn't safe, nobody knew the risks, and the parents weren't properly informed."},{"id":"c6","it":"Lo scienziato è andato in prigione.","en":"The scientist went to prison."}]},{"type":"p","sentences":[{"id":"x1","it":"Dopo la notizia, più di cento scienziati hanno chiesto regole più severe.","en":"After the news, more than a hundred scientists asked for stricter rules."},{"id":"x2","it":"Anche gli inventori di CRISPR hanno detto che l'esperimento era sbagliato.","en":"Even the inventors of CRISPR said the experiment was wrong."}]},{"type":"voice","id":"cr7-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Jennifer Doudna","role":{"it":"biochimica, premio Nobel 2020","en":"biochemist, 2020 Nobel Prize"},"it":"Ha detto che il metodo era inappropriato sotto molti aspetti. Per lei, lo scienziato è andato contro quello che gli scienziati di tutto il mondo avevano deciso.","en":"She said the method was inappropriate in many ways. For her, the scientist went against what scientists all over the world had decided."},{"type":"reveal","id":"cr7a2-reveal","q":"Oggi, quanti paesi permettono di modificare un embrione per fare un bambino?","en":"Today, how many countries allow editing an embryo to make a baby?","options":[{"it":"Quasi tutti","en":"Almost all"},{"it":"Molti","en":"Many"},{"it":"Quasi nessuno","en":"Almost none","correct":true}],"reveal":{"it":"Quasi nessuno. La maggior parte lo vieta.","en":"Almost none. Most forbid it.","sourceId":"policy"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un catalogo?",
     "title":"Si può scegliere davvero?",
     "titleEn":"Can you really choose?",
     "blocks":[{"type":"p","sentences":[{"id":"d1","it":"«Bambini su misura» sembra un catalogo: alto, intelligente, occhi azzurri.","en":"“Designer babies” sounds like a catalogue: tall, intelligent, blue eyes."},{"id":"d2","it":"Ma il DNA non funziona così.","en":"But DNA doesn't work like that."},{"id":"d3","it":"Poche malattie dipendono da una sola lettera.","en":"A few diseases depend on one letter."},{"id":"d4","it":"L'altezza, invece, dipende da migliaia di geni, e anche dal cibo, dal sonno e dallo sport.","en":"Height, instead, depends on thousands of genes, and also on food, sleep and sport."},{"id":"d5","it":"Anche l'intelligenza dipende da migliaia di geni, e dalla scuola, dalla famiglia e dai libri.","en":"Intelligence also depends on thousands of genes, and on school, family and books."}]},{"type":"useful","id":"cr7a2-u-dipende","it":"Dipende!","en":"It depends!","when":"Answering a question that has no simple answer.","note":"«Dipende da te» = it depends on you. «Dipende dal tempo» = it depends on the weather."},{"type":"sort","id":"cr7a2-sort","title":{"it":"Si può scegliere?","en":"Can you choose it?"},"prompt":"Può farlo CRISPR? Scegli.","en":"Can CRISPR do it? Choose.","bins":[{"id":"yes","it":"sì","en":"yes"},{"id":"part","it":"in parte","en":"partly"},{"id":"no","it":"no","en":"no"}],"items":[{"it":"una malattia di una sola lettera","en":"a disease caused by one letter","bin":"yes","why":{"it":"Una lettera: CRISPR può correggerla.","en":"One letter: CRISPR can fix it."}},{"it":"il colore degli occhi","en":"eye colour","bin":"part","why":{"it":"Più geni contano, non uno solo.","en":"Several genes matter, not just one."}},{"it":"l'altezza","en":"height","bin":"part","why":{"it":"I geni contano, ma anche il cibo e lo sport.","en":"Genes matter, but so do food and sport."}},{"it":"essere bravo in matematica","en":"being good at maths","bin":"no","why":{"it":"Dipende da migliaia di geni e dalla scuola.","en":"It depends on thousands of genes and on school."}},{"it":"essere gentile","en":"being kind","bin":"no","why":{"it":"Dipende dalla vita, non da una lettera.","en":"It depends on life, not on one letter."}}],"done":{"it":"Ora sai che cosa può scegliere CRISPR.","en":"Now you know what CRISPR can and cannot choose."}},{"type":"fox","line":{"expression":"curious","text":"A catalogue? It's more like a recipe with ten thousand ingredients."}},{"type":"p","sentences":[{"id":"d6","it":"Quindi un bambino «à la carte» è quasi fantascienza.","en":"So an “à la carte” baby is mostly science fiction."},{"id":"d7","it":"Ma un giorno sarà forse possibile curare una malattia grave.","en":"But one day it might be possible to cure a serious disease."},{"id":"d8","it":"Dobbiamo farlo? Nell'ultima lezione decidi tu.","en":"Should we do it? In the last lesson, you decide."}]}]
    }
   ],
   "annotations":{
    "gemelle":{
     "lemma":"gemella",
     "en":"twin girls",
     "pos":"noun, feminine plural"
    },
    "nipoti":{
     "lemma":"nipote",
     "en":"grandchildren",
     "pos":"noun, plural"
    },
    "sarà":{
     "lemma":"essere",
     "en":"will be",
     "pos":"verb, future"
    },
    "passerà":{
     "lemma":"passare",
     "en":"will pass",
     "pos":"verb, future"
    }
   },
   "phrases":[
    {
     "it":"ai figli",
     "en":"to the children"
    },
    {
     "it":"su misura",
     "en":"tailor-made"
    },
    {
     "it":"un giorno",
     "en":"one day"
    },
    {
     "it":"dipende da",
     "en":"it depends on"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g18",
    "title":"Passerà, sarà: il futuro",
    "titleEn":"It will pass, it will be: the future",
    "slides":[
     {"tab":"Le forme","title":"Will: -ò, -ai, -à, -emo, -ete, -anno","sub":"Take the infinitive, drop the final -e, and add the endings. -are verbs change a to e: passare → passerò.","columns":[{"head":"passare","accent":true,"rows":[{"left":"io","it":"{passerò}"},{"left":"tu","it":"{passerai}"},{"left":"lui/lei","it":"{passerà}"},{"left":"noi","it":"{passeremo}"},{"left":"voi","it":"{passerete}"},{"left":"loro","it":"{passeranno}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Il cambiamento {passerà} ai figli.","en":"The change will pass to the children.","note":"lui/lei: passerà"},{"it":"Il bambino {nascerà} sano.","en":"The baby will be born healthy.","note":"-ere verbs: nascerà"},{"it":"Un giorno {sarà} possibile.","en":"One day it will be possible.","note":"essere is irregular: sarà"}],"fox":"At work: «Domani parlerò con il medico.» Tomorrow I'll talk to the doctor."}
    ],
    "more":["Irregular: essere → sarò, sarà; avere → avrò, avrà; andare → andrò, andrà.","Often used with «un giorno» (one day) and «forse» (maybe)."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr7a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g18"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr7a2-hearnum",
     "kind":"hearnum",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":2018,"pre":"L'anno:","say":"duemiladiciotto"},{"n":2,"pre":"Le gemelle:","say":"due"},{"n":3,"pre":"Le generazioni:","say":"tre"},{"n":100,"pre":"Le cellule:","say":"cento"}]
    },
    {
     "id":"cr7a2-pickimg",
     "kind":"pickimg",
     "tags":["vocab:famiglia"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"Quale immagine è «la famiglia»?","en":"Which picture is “the family”?","options":[{"pic":"👨‍👩‍👧","ok":true,"label":"family"},{"pic":"🧪","label":"test tube"},{"pic":"🔒","label":"lock"}]},{"it":"Quale immagine è «la prigione»?","en":"Which picture is “the prison”?","options":[{"pic":"👶","label":"baby"},{"pic":"🔒","ok":true,"label":"lock"},{"pic":"🧬","label":"DNA"}]},{"it":"Quale immagine è «il bambino»?","en":"Which picture is “the baby”?","options":[{"pic":"🧬","label":"DNA"},{"pic":"🧪","label":"test tube"},{"pic":"👶","ok":true,"label":"baby"}]}]
    },
    {
     "id":"cr7a2-orderpics",
     "kind":"orderpics",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini in ordine.",
     "en":"Listen and put the pictures in order.",
     "lines":[{"it":"Uno scienziato modifica due embrioni.","pic":"🧪","label":"laboratory"},{"it":"Nascono due gemelle.","pic":"👶","label":"babies"},{"it":"Il mondo dice no.","pic":"🚫","label":"no"},{"it":"Lo scienziato va in prigione.","pic":"🔒","label":"prison"}]
    },
    {
     "id":"cr7a2-gap-passera",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il cambiamento ___ ai figli.",
     "en":"The change will pass to the children.",
     "answer":"passerà",
     "choices":["passerà","passerai","passerò"],
     "tags":["grammar:g18","story:part1"],
     "hint":"Lui/lei: -à.",
     "explain":"Passerà."
    },
    {
     "id":"cr7a2-pat",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Un giorno gli scienziati ___ questa malattia.",
     "en":"One day the scientists will cure this disease.",
     "answer":"cureranno",
     "choices":["curano","cureranno","curato"],
     "tags":["grammar:g18"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa farai tra dieci anni?",
    "en":"What will you be doing in ten years?",
    "hints":["Use the future: abiterò, avrò, lavorerò, sarò. Start with «Tra dieci anni…».","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Tra dieci anni","it":"abiterò in una grande città","en":"I'll live in a big city"},
     {"group":"Tra dieci anni","it":"avrò una famiglia","en":"I'll have a family"},
     {"group":"Tra dieci anni","it":"lavorerò con la scienza","en":"I'll work in science"},
     {"group":"Tra dieci anni","it":"viaggerò molto","en":"I'll travel a lot"},
     {"group":"Sarò","it":"felice","en":"happy"},
     {"group":"Sarò","it":"stanco","en":"tired"},
     {"group":"Sarò","it":"un medico","en":"a doctor"}
    ],
    "frames":[
     {"it":"Tra dieci anni ___.","en":"In ten years …","options":[["abiterò in una grande città","avrò una famiglia","lavorerò con la scienza","viaggerò molto"]]},
     {"it":"Forse ___.","en":"Maybe …","options":[["avrò una famiglia","viaggerò molto","lavorerò con la scienza"]]},
     {"it":"Sarò ___.","en":"I will be …","options":[["felice","stanco","un medico"]]}
    ],
    "starter":"Tra dieci anni…",
    "minWords":20,
    "lessonWords":["tra","anni","abiterò","avrò","lavorerò","viaggerò","sarò","forse","felice","famiglia"],
    "example":"Tra dieci anni abiterò in una grande città. Lavorerò con la scienza e viaggerò molto. Forse avrò una famiglia e sarò felice!",
    "speaking":{
     "prompt":"Racconta a voce: che cosa farai tra dieci anni?",
     "en":"Say it out loud: what will you be doing in ten years?"
    },
    "blocks":[
     {"type":"words","id":"cr7a2-words"},
     {"type":"exercise","ex":{"id":"cr7a2-transform","kind":"build","en":"Make it future: Oggi il bambino nasce.","tiles":["Domani","il","bambino","nascerà"],"extra":["nasce"],"tags":["grammar:g18"],"hint":"-erà","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr7-blast",
    "title":"Cento cellule",
    "titleEn":"A hundred cells",
    "fact":"Dopo cinque giorni un embrione umano è una piccola palla di circa cento cellule. È più piccolo di un granello di sale.",
    "factEn":"After five days a human embryo is a tiny ball of about a hundred cells. It is smaller than a grain of salt.",
    "sourceIds":["blastocyst"],
    "kind":"artifact",
    "tags":["embryo","science"]
   },
   "atlas":{
    "topic":"Bambini su misura",
    "place":"Il laboratorio",
    "era":"2018"
   },
   "images":[
    {
     "id":"cr7-blast",
     "src":"images/d3ffbbe2c7f8.avif",
     "title":"Blastocyst, day 5.JPG",
     "creator":"Ekem (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG#Licensing",
     "modified":false,
     "alt":"A grey microscope picture of a human embryo at day 5: a round ball of cells with a hollow centre",
     "caption":"Un embrione di cinque giorni.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"he-prison",
     "label":"NPR, «Chinese Researcher Who Created Gene-Edited Babies Sentenced To 3 Years In Prison», 30 December 2019",
     "url":"https://www.npr.org/2019/12/30/792340177/chinese-researcher-who-created-gene-edited-babies-sentenced-to-3-years-in-prison",
     "note":"In November 2018 He Jiankui announced twin girls born from CRISPR-edited embryos meant to resist HIV; a Shenzhen court sentenced him to three years in prison for illegal medical practice."
    },
    {
     "id":"policy",
     "label":"Baylis, Darnovsky, Hasson & Krahn, «Human Germline and Heritable Genome Editing: The Global Policy Landscape», The CRISPR Journal, 2020",
     "url":"https://geneticsandsociety.org/article/human-germ-line-and-heritable-genome-editing-global-policy-landscape",
     "note":"Survey of 106 countries: 75 prohibit heritable human genome editing (5 with exceptions) and no country explicitly permits it."
    },
    {
     "id":"height",
     "label":"Queen Mary University of London, «Study of over 5 million people's DNA reveals genetic links to height», 2022",
     "url":"https://www.qmul.ac.uk/whri/latest-news/2022/items/study-of-over-5-million-peoples-dna-reveals-genetic-links-to-height.php",
     "note":"More than 12,000 genetic variants influence height (Yengo et al., Nature 2022)."
    },
    {
     "id":"blastocyst",
     "label":"Wikipedia, «Blastocyst»; Taylor & Francis, «Blastocyst»",
     "url":"https://en.wikipedia.org/wiki/Blastocyst",
     "note":"A human blastocyst forms about five days after fertilisation, is about 0.1–0.2 mm across and has roughly 100 cells."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/embrioni@A1",
   "lessonKey":"crispr/embrioni",
   "level":"A1",
   "minutes":15,
   "title":"Bambini su misura",
   "titleEn":"Designer Babies",
   "plainKickers":true,
   "labels":{
    "hook":"Una modifica per sempre",
    "practice1":"Pattern",
    "practice2":"Ripasso: Bambini su misura"
   },
   "hook":{
    "question":"Una modifica del DNA può passare ai figli?",
    "en":"Can a DNA edit be passed on to children?",
    "prediction":{
     "options":[{"it":"No, mai","en":"No, never"},{"it":"Sì, se modifichi un embrione","en":"Yes, if you edit an embryo"},{"it":"Solo alle figlie","en":"Only to daughters"}],
     "answer":"Yes: if you edit an embryo, the change can pass to children and grandchildren."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di embrioni e di figli.",
     "en":"Hi! Today we talk about embryos and children."
    },
    "warmup":[
     {"it":"l'embrione","en":"embryo"},
     {"it":"il figlio","en":"son; child"},
     {"it":"scegliere","en":"to choose"},
     {"it":"la gemella","en":"twin girl"},
     {"it":"la cellula","en":"cell"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about your family. Short sentences are perfect."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a very small beginning."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · due strade",
     "title":"Solo tu, o anche i tuoi figli?",
     "titleEn":"Only you, or your children too?",
     "blocks":[{"type":"image","imageId":"cr7-blast","float":"right","size":"small"},{"type":"p","sentences":[{"id":"a1","it":"Nel tuo corpo ci sono due tipi di cellule.","en":"There are two kinds of cells in your body."},{"id":"a2","it":"Quasi tutte sono cellule del corpo: pelle, sangue, fegato.","en":"Almost all are body cells: skin, blood, liver."},{"id":"a3","it":"Se le modifichi, il cambiamento resta con te.","en":"If you edit them, the change stays with you.","gap":{"id":"cr7a1-gap-resta","answer":"resta","options":["resta","dorme","mangia"]}},{"id":"a4","it":"L'uovo e lo spermatozoo sono diversi: passano il DNA ai figli.","en":"The egg and the sperm are different: they pass DNA to the children."}]},{"type":"tree","id":"cr7-tree","kicker":"Due strade","prompt":"Che cosa modifichi?","en":"What do you edit?","labels":["tu","i figli","i nipoti"],"choices":[{"id":"body","it":"una cellula del corpo","en":"a body cell","after":{"it":"Cambia solo una persona.","en":"Only one person changes."}},{"id":"embryo","it":"un embrione","en":"an embryo","after":{"it":"Cambia tutta la famiglia.","en":"The whole family changes."}}]},{"type":"p","sentences":[{"id":"b1","it":"Un embrione, all'inizio, è solo poche cellule.","en":"An embryo, at the start, is only a few cells."},{"id":"b2","it":"Se lo modifichi, il cambiamento è in ogni cellula del futuro bambino.","en":"If you edit it, the change is in every cell of the future child."},{"id":"b3","it":"Va ai suoi figli, e ai figli dei suoi figli.","en":"It goes to his children, and to his children's children."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: an edit in an embryo can pass to the children."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · il no del mondo",
     "title":"Il giorno in cui il mondo ha detto no",
     "titleEn":"The day the world said no",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Nel 2018 uno scienziato cinese ha modificato due embrioni.","en":"In 2018 a Chinese scientist edited two embryos."},{"id":"c2","it":"Voleva proteggerli dal virus dell'HIV.","en":"He wanted to protect them from the HIV virus."},{"id":"c3","it":"Sono nate due gemelle.","en":"Two twin girls were born."}]},{"type":"fox","line":{"expression":"wink","text":"Good intentions, risky method."}},{"type":"p","sentences":[{"id":"c4","it":"Gli scienziati di tutto il mondo hanno detto: no!","en":"Scientists all over the world said: no!"},{"id":"c5","it":"Il metodo non era sicuro.","en":"The method wasn't safe."},{"id":"c6","it":"Lo scienziato è andato in prigione.","en":"The scientist went to prison."}]},{"type":"p","sentences":[{"id":"x1","it":"Dopo la notizia, più di cento scienziati hanno chiesto regole più severe.","en":"After the news, more than a hundred scientists asked for stricter rules."},{"id":"x2","it":"Anche gli inventori di CRISPR hanno detto no.","en":"Even the inventors of CRISPR said no."}]},{"type":"voice","id":"cr7-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Jennifer Doudna","role":{"it":"biochimica, premio Nobel 2020","en":"biochemist, 2020 Nobel Prize"},"it":"Ha inventato CRISPR con Emmanuelle Charpentier. Ha detto che l'esperimento era sbagliato.","en":"She invented CRISPR together with Emmanuelle Charpentier. She said the experiment was wrong."},{"type":"reveal","id":"cr7a1-reveal","q":"Oggi, quanti paesi permettono di modificare un embrione per fare un bambino?","en":"Today, how many countries allow editing an embryo to make a baby?","options":[{"it":"Quasi tutti","en":"Almost all"},{"it":"Molti","en":"Many"},{"it":"Quasi nessuno","en":"Almost none","correct":true}],"reveal":{"it":"Quasi nessuno. La maggior parte lo vieta.","en":"Almost none. Most forbid it.","sourceId":"policy"}}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · un catalogo?",
     "title":"Si può scegliere davvero?",
     "titleEn":"Can you really choose?",
     "blocks":[{"type":"p","sentences":[{"id":"d1","it":"«Bambini su misura» sembra un catalogo: alto, intelligente, occhi azzurri.","en":"“Designer babies” sounds like a catalogue: tall, intelligent, blue eyes."},{"id":"d2","it":"Ma il DNA non funziona così.","en":"But DNA doesn't work like that."},{"id":"d3","it":"Poche malattie dipendono da una sola lettera.","en":"A few diseases depend on one letter."},{"id":"d4","it":"L'altezza dipende da migliaia di geni, e anche dal cibo e dallo sport.","en":"Height depends on thousands of genes, and also on food and sport."}]},{"type":"useful","id":"cr7a1-u-dipende","it":"Dipende!","en":"It depends!","when":"Answering a question that has no simple answer.","note":"«Dipende da te» = it depends on you. «Dipende dal tempo» = it depends on the weather."},{"type":"sort","id":"cr7a1-sort","title":{"it":"Si può scegliere?","en":"Can you choose it?"},"prompt":"Può farlo CRISPR? Scegli.","en":"Can CRISPR do it? Choose.","bins":[{"id":"yes","it":"sì","en":"yes"},{"id":"part","it":"in parte","en":"partly"},{"id":"no","it":"no","en":"no"}],"items":[{"it":"una malattia di una sola lettera","en":"a disease caused by one letter","bin":"yes","why":{"it":"Una lettera: CRISPR può correggerla.","en":"One letter: CRISPR can fix it."}},{"it":"il colore degli occhi","en":"eye colour","bin":"part","why":{"it":"Più geni contano, non uno solo.","en":"Several genes matter, not just one."}},{"it":"l'altezza","en":"height","bin":"part","why":{"it":"I geni contano, ma anche il cibo e lo sport.","en":"Genes matter, but so do food and sport."}},{"it":"essere bravo in matematica","en":"being good at maths","bin":"no","why":{"it":"Dipende da migliaia di geni e dalla scuola.","en":"It depends on thousands of genes and on school."}},{"it":"essere gentile","en":"being kind","bin":"no","why":{"it":"Dipende dalla vita, non da una lettera.","en":"It depends on life, not on one letter."}}],"done":{"it":"Ora sai che cosa può scegliere CRISPR.","en":"Now you know what CRISPR can and cannot choose."}},{"type":"p","sentences":[{"id":"d5","it":"Un bambino «à la carte» è quasi fantascienza.","en":"An “à la carte” baby is mostly science fiction."},{"id":"d6","it":"Ma curare una malattia grave forse un giorno è possibile.","en":"But curing a serious disease might be possible one day."},{"id":"d7","it":"Dobbiamo farlo? Nell'ultima lezione decidi tu.","en":"Should we do it? In the last lesson, you decide."}]}]
    }
   ],
   "annotations":{
    "gemelle":{
     "lemma":"gemella",
     "en":"twin girls",
     "pos":"noun, feminine plural"
    },
    "nipoti":{
     "lemma":"nipote",
     "en":"grandchildren",
     "pos":"noun, plural"
    },
    "sarà":{
     "lemma":"essere",
     "en":"will be",
     "pos":"verb, future"
    },
    "passerà":{
     "lemma":"passare",
     "en":"will pass",
     "pos":"verb, future"
    }
   },
   "phrases":[
    {
     "it":"ai figli",
     "en":"to the children"
    },
    {
     "it":"su misura",
     "en":"tailor-made"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g09",
    "title":"I suoi figli, le sue cellule: i possessivi",
    "titleEn":"His children, her cells: possessives",
    "slides":[
     {"tab":"Mio, tuo, suo","title":"Possessives agree with the thing owned","sub":"Il mio, la mia, i miei, le mie. The ending follows the thing, not the owner.","columns":[{"head":"il DNA · i figli","accent":true,"rows":[{"left":"io","it":"{il mio} DNA, {i miei} figli"},{"left":"tu","it":"{il tuo} DNA, {i tuoi} figli"},{"left":"lui/lei","it":"{il suo} DNA, {i suoi} figli"},{"left":"noi","it":"{il nostro} DNA, {i nostri} figli"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Il cambiamento va ai {suoi} figli.","en":"The change goes to his children.","note":"figli: plural → suoi"},{"it":"Il DNA è in tutte le {sue} cellule.","en":"The DNA is in all his cells.","note":"cellule: feminine plural → sue"}],"fox":"In class: «Il mio DNA è nelle mie cellule.» My DNA is in my cells."}
    ],
    "more":["Family members in the singular drop the article: mia madre, mio fratello. In the plural they keep it: i miei fratelli."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr7a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g09"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr7a1-hearnum",
     "kind":"hearnum",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":2018,"pre":"L'anno:","say":"duemiladiciotto"},{"n":2,"pre":"Le gemelle:","say":"due"},{"n":100,"pre":"Le cellule:","say":"cento"}]
    },
    {
     "id":"cr7a1-pickimg",
     "kind":"pickimg",
     "tags":["vocab:famiglia"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"Quale immagine è «la famiglia»?","en":"Which picture is “the family”?","options":[{"pic":"👨‍👩‍👧","ok":true,"label":"family"},{"pic":"🧪","label":"test tube"},{"pic":"🔒","label":"lock"}]},{"it":"Quale immagine è «il bambino»?","en":"Which picture is “the baby”?","options":[{"pic":"🧬","label":"DNA"},{"pic":"👶","ok":true,"label":"baby"},{"pic":"🔒","label":"lock"}]}]
    },
    {
     "id":"cr7a1-orderpics",
     "kind":"orderpics",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e metti le immagini in ordine.",
     "en":"Listen and put the pictures in order.",
     "lines":[{"it":"Uno scienziato modifica due embrioni.","pic":"🧪","label":"laboratory"},{"it":"Nascono due gemelle.","pic":"👶","label":"babies"},{"it":"Lo scienziato va in prigione.","pic":"🔒","label":"prison"}]
    },
    {
     "id":"cr7a1-gap-suoi",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Il cambiamento va ai ___ figli.",
     "en":"The change goes to his children.",
     "answer":"suoi",
     "choices":["suoi","suo","sua"],
     "tags":["grammar:g09","story:part1"],
     "hint":"Figli: plural.",
     "explain":"I suoi figli."
    },
    {
     "id":"cr7a1-pat",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Anna ama i ___ figli.",
     "en":"Anna loves her children.",
     "answer":"suoi",
     "choices":["suo","suoi","sue"],
     "tags":["grammar:g09"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Parlami della tua famiglia.",
    "en":"Tell me about your family.",
    "hints":["Use mio, mia, miei, mie: la mia famiglia, il mio amico, i miei figli.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"La mia famiglia è","it":"grande","en":"big"},
     {"group":"La mia famiglia è","it":"piccola","en":"small"},
     {"group":"Ho","it":"un fratello","en":"a brother"},
     {"group":"Ho","it":"una sorella","en":"a sister"},
     {"group":"Ho","it":"due figli","en":"two children"}
    ],
    "frames":[
     {"it":"La mia famiglia è ___.","en":"My family is …","options":[["grande","piccola"]]},
     {"it":"Ho ___.","en":"I have …","options":[["un fratello","una sorella","due figli"]]},
     {"it":"I miei amici sono ___.","en":"My friends are …","options":[["simpatici","bravi"]]}
    ],
    "starter":"La mia famiglia…",
    "minWords":8,
    "lessonWords":["la","mia","famiglia","è","ho","un","fratello","una","sorella","miei","amici"],
    "example":"La mia famiglia è grande. Ho un fratello e una sorella. I miei amici sono simpatici.",
    "speaking":{
     "prompt":"Dillo a voce: com'è la tua famiglia?",
     "en":"Say it out loud: what's your family like?"
    },
    "blocks":[
     {"type":"words","id":"cr7a1-words"},
     {"type":"exercise","ex":{"id":"cr7a1-y-build","kind":"build","en":"The change goes to his children.","tiles":["Il","cambiamento","va","ai","suoi","figli"],"extra":["sua"],"tags":["grammar:g09"],"hint":"Il cambiamento va ai…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"cr7-blast",
    "title":"Cento cellule",
    "titleEn":"A hundred cells",
    "fact":"Dopo cinque giorni un embrione è una palla di circa cento cellule. È molto, molto piccolo.",
    "factEn":"After five days an embryo is a ball of about a hundred cells. It is very, very small.",
    "sourceIds":["blastocyst"],
    "kind":"artifact",
    "tags":["embryo","science"]
   },
   "atlas":{
    "topic":"Bambini su misura",
    "place":"Il laboratorio",
    "era":"2018"
   },
   "images":[
    {
     "id":"cr7-blast",
     "src":"images/d3ffbbe2c7f8.avif",
     "title":"Blastocyst, day 5.JPG",
     "creator":"Ekem (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG#Licensing",
     "modified":false,
     "alt":"A grey microscope picture of a human embryo at day 5: a round ball of cells with a hollow centre",
     "caption":"Un embrione di cinque giorni.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"he-prison",
     "label":"NPR, «Chinese Researcher Who Created Gene-Edited Babies Sentenced To 3 Years In Prison», 30 December 2019",
     "url":"https://www.npr.org/2019/12/30/792340177/chinese-researcher-who-created-gene-edited-babies-sentenced-to-3-years-in-prison",
     "note":"In November 2018 He Jiankui announced twin girls born from CRISPR-edited embryos meant to resist HIV; a Shenzhen court sentenced him to three years in prison for illegal medical practice."
    },
    {
     "id":"policy",
     "label":"Baylis, Darnovsky, Hasson & Krahn, «Human Germline and Heritable Genome Editing: The Global Policy Landscape», The CRISPR Journal, 2020",
     "url":"https://geneticsandsociety.org/article/human-germ-line-and-heritable-genome-editing-global-policy-landscape",
     "note":"Survey of 106 countries: 75 prohibit heritable human genome editing (5 with exceptions) and no country explicitly permits it."
    },
    {
     "id":"height",
     "label":"Queen Mary University of London, «Study of over 5 million people's DNA reveals genetic links to height», 2022",
     "url":"https://www.qmul.ac.uk/whri/latest-news/2022/items/study-of-over-5-million-peoples-dna-reveals-genetic-links-to-height.php",
     "note":"More than 12,000 genetic variants influence height (Yengo et al., Nature 2022)."
    },
    {
     "id":"blastocyst",
     "label":"Wikipedia, «Blastocyst»; Taylor & Francis, «Blastocyst»",
     "url":"https://en.wikipedia.org/wiki/Blastocyst",
     "note":"A human blastocyst forms about five days after fertilisation, is about 0.1–0.2 mm across and has roughly 100 cells."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 },
 "chi-decide":{
  "journey":{
   "id":"crispr/chi-decide@A2",
   "lessonKey":"crispr/chi-decide",
   "level":"A2",
   "minutes":20,
   "title":"Chi decide?",
   "titleEn":"Who Decides?",
   "plainKickers":true,
   "labels":{
    "hook":"Una scelta difficile",
    "practice1":"Pattern",
    "practice2":"Ripasso: Chi decide?"
   },
   "hook":{
    "question":"Per che cosa dicono molti scienziati «non ancora»?",
    "en":"What do many scientists say “not yet” about?",
    "prediction":{
     "options":[{"it":"Per gli embrioni","en":"For embryos"},{"it":"Per le piante","en":"For plants"},{"it":"Per i medicinali","en":"For medicines"}],
     "answer":"For embryos. For plants and medicines, many say: yes, carefully."
    },
    "intro":{
     "it":"Ciao! Oggi non c'è una risposta giusta: voti tu.",
     "en":"Hi! Today there's no right answer: you vote."
    },
    "warmup":[
     {"it":"decidere","en":"to decide"},
     {"it":"il rischio","en":"risk"},
     {"it":"votare","en":"to vote"},
     {"it":"ricco","en":"rich"},
     {"it":"il governo","en":"government"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you think we should do."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the first twins."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Anna e Marco",
     "title":"Il dilemma della famiglia",
     "titleEn":"The family's dilemma",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Anna e Marco hanno un problema.","en":"Anna and Marco have a problem."},{"id":"a2","it":"Tutti e due portano il gene di una malattia grave.","en":"They both carry the gene for a serious disease."},{"id":"a3","it":"Ogni figlio ha una possibilità su quattro di essere malato.","en":"Each child has a one in four chance of being ill."}]},{"type":"p","sentences":[{"id":"b1","it":"Una soluzione esiste già: con la fecondazione in vitro i medici possono analizzare gli embrioni e scegliere uno sano.","en":"One solution already exists: with IVF, doctors can test the embryos and choose a healthy one."},{"id":"b2","it":"Un giorno forse ci sarà un'altra strada: modificare l'embrione.","en":"One day there might be another way: editing the embryo."}]},{"type":"paths","id":"cr8-paths","kicker":"Tre strade","prompt":"Che strada scegli per Anna e Marco?","en":"Which road would you choose for Anna and Marco?","quarter":"1 su 4","pro":{"it":"Pro","en":"Pro"},"con":{"it":"Contro","en":"Con"},"roads":[{"id":"wait","it":"Aspettare e sperare","en":"Wait and hope","tag":{"it":"Senza medici","en":"No doctors","tone":"n"},"detail":{"it":"Il figlio ha una possibilità su quattro di essere malato.","en":"The child has a one in four chance of being ill."},"pro":{"it":"Nessun intervento.","en":"No intervention."},"con":{"it":"Il rischio resta.","en":"The risk stays."}},{"id":"test","it":"Scegliere un embrione sano","en":"Choose a healthy embryo","tag":{"it":"Oggi si può","en":"Possible today","tone":"y"},"detail":{"it":"I medici analizzano gli embrioni e scelgono uno sano.","en":"Doctors test the embryos and choose a healthy one."},"pro":{"it":"Il bambino nasce sano.","en":"The baby is born healthy."},"con":{"it":"Nessun gene cambia: si sceglie solo.","en":"No gene changes: you only choose."}},{"id":"edit","it":"Modificare l'embrione","en":"Edit the embryo","tag":{"it":"Non ancora","en":"Not yet","tone":"w"},"detail":{"it":"I medici correggono il gene prima della nascita.","en":"Doctors correct the gene before birth."},"pro":{"it":"Ogni famiglia deve essere libera di scegliere.","en":"Every family should be free to choose."},"con":{"it":"Non conosciamo ancora i rischi per i nipoti.","en":"We still don't know the risks for the grandchildren."}}],"after":{"it":"Ogni strada ha i suoi pro e i suoi contro. Per ora, la terza è ancora chiusa.","en":"Every road has its pros and cons. For now, the third is still closed."}},{"type":"fox","line":{"expression":"curious","text":"Three roads. Today only two are open."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · dove finisce la cura?",
     "title":"Cura o miglioramento?",
     "titleEn":"Cure or improvement?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Curare una malattia sembra giusto a quasi tutti.","en":"Curing a disease seems right to almost everyone."},{"id":"c2","it":"Ma dov'è il limite?","en":"But where is the line?"},{"id":"c3","it":"Essere molto bassi è una malattia? E un po' bassi? E avere una memoria migliore?","en":"Is being very short a disease? And a little short? What about a better memory?"}]},{"type":"line","id":"cr8-line","kicker":"La linea","prompt":"Fino a dove permetti? Tocca l'ultima cosa che va bene.","en":"How far would you allow it? Tap the last thing that's OK.","yes":{"it":"sì","en":"yes"},"no":{"it":"no","en":"no"},"mine":"la tua linea","steps":[{"it":"curare una malattia mortale","en":"curing a deadly disease"},{"it":"curare una malattia grave","en":"curing a serious disease"},{"it":"curare una malattia lieve","en":"curing a mild illness"},{"it":"essere un po' più alti","en":"being a little taller"},{"it":"avere una memoria migliore","en":"having a better memory"},{"it":"scegliere il colore degli occhi","en":"choosing eye colour"}],"after":{"it":"Ognuno mette la linea in un posto diverso.","en":"Everyone puts the line somewhere different."}},{"type":"fox","line":{"expression":"wink","text":"Spoiler: nobody draws it in exactly the same place. Not even a fox."}},{"type":"p","sentences":[{"id":"x1","it":"Anche gli esperti non sono d'accordo su dove mettere la linea.","en":"Even experts don't agree on where to put the line."},{"id":"x2","it":"Nel 2018 un comitato internazionale ha scritto che un giorno modificare l'embrione potrebbe essere accettabile.","en":"In 2018 an international committee wrote that one day editing the embryo might become acceptable."},{"id":"x3","it":"Ma solo con regole molto chiare e controlli seri.","en":"But only with very clear rules and serious checks."}]},{"type":"p","sentences":[{"id":"d1","it":"E se possono pagare solo i ricchi?","en":"And if only the rich can pay?"},{"id":"d2","it":"I ricchi possono diventare più sani, più alti e più forti di tutti gli altri.","en":"The rich could become healthier, taller and stronger than everyone else."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · tocca a te",
     "title":"Chi decide?",
     "titleEn":"Who decides?",
     "blocks":[{"type":"image","imageId":"cr8-urna","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Un gene drive nelle zanzare può salvare centinaia di migliaia di vite.","en":"A gene drive in mosquitoes could save hundreds of thousands of lives."},{"id":"e2","it":"Ma cambia la natura in molti paesi, per sempre.","en":"But it changes nature in many countries, forever."},{"id":"e3","it":"Chi decide? Gli scienziati, i governi o le persone che vivono lì?","en":"Who decides? The scientists, the governments or the people who live there?"}]},{"type":"p","sentences":[{"id":"e4","it":"Oggi molti scienziati dicono, per gli embrioni: «Non ancora».","en":"Today many scientists say, about embryos: “Not yet.”"},{"id":"e5","it":"Per le piante e per i medicinali dicono: «Sì, con attenzione».","en":"About plants and medicines they say: “Yes, carefully.”"}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Embryos: «Non ancora». Plants and medicines: «Sì, con attenzione»."}},{"type":"voice","id":"cr8-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Un comitato di esperti, 2015","role":{"it":"tra loro Jennifer Doudna e David Baltimore","en":"among them Jennifer Doudna and David Baltimore"},"it":"Ha scritto che sarebbe irresponsabile usare l'editing ereditario in clinica finché i rischi non sono chiari e la società non è d'accordo.","en":"It wrote that it would be irresponsible to use inheritable editing in the clinic until the risks are clear and society agrees.","whoEn":"An expert committee, 2015"},{"type":"useful","id":"cr8-u-secondoa2","it":"Secondo me…","en":"In my opinion…","when":"Giving your opinion in a debate or a chat.","note":"«Secondo te?» = in your opinion? «Secondo lei, dottore?» = in your opinion, doctor? (formal)"},{"type":"chat","id":"cr8a2-debate","turns":[{"fox":{"it":"E tu? Chi deve decidere sul gene drive?","en":"And you? Who should decide about the gene drive?"},"pick":{"before":"Devono decidere ","after":".","words":[{"it":"le persone che vivono lì","reply":{"it":"Giusto. Ma sono milioni: come decidono insieme?","en":"Fair. But there are millions: how do they decide together?"}},{"it":"i governi","reply":{"it":"I governi? Ma cambiano ogni pochi anni, e il gene drive è per sempre.","en":"Governments? They change every few years, and a gene drive is forever."}},{"it":"gli scienziati","reply":{"it":"Gli scienziati? Ma il cambiamento riguarda tutti, non solo loro.","en":"Scientists? But the change affects everyone, not just them."}}],"en":"The people who live there / governments / scientists must decide.","open":true}},{"fox":{"it":"E se gli scienziati dicono sì e il paese dice no?","en":"And if the scientists say yes and the country says no?"},"pick":{"before":"Allora ","after":" il paese.","words":[{"it":"decide"},{"it":"decidono","why":"«Il paese» is singular: decide."},{"it":"decidere","why":"We need a conjugated verb: decide."}],"en":"Then the country decides."}},{"fox":{"it":"Ultima domanda: dobbiamo usare CRISPR sugli embrioni?","en":"Last question: should we use CRISPR on embryos?"},"pick":{"before":"Secondo me, ","after":".","words":[{"it":"dovremmo aspettare","reply":{"it":"Molti scienziati dicono lo stesso: non ancora.","en":"Many scientists say the same: not yet."}},{"it":"dobbiamo farlo subito","reply":{"it":"Capisco: le famiglie aspettano. Ma i rischi per i nipoti? Per ora nessuno li conosce.","en":"I understand: families are waiting. But the risks for the grandchildren? For now nobody knows them."}},{"it":"dipende","reply":{"it":"Dipende da che cosa? È la domanda giusta.","en":"Depends on what? That's the right question."}}],"en":"In my opinion, we should wait / we must do it now / it depends.","open":true}}],"end":{"it":"Grazie! Un'opinione è sempre un buon inizio.","en":"Thanks! An opinion is always a good start."}},{"type":"readmore","id":"cr8-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Tre incontri, una risposta","en":"Three meetings, one answer"},"sentences":[{"id":"cr8-more-1","it":"Nel 2015 gli scienziati si sono incontrati a Washington per parlare di editing umano.","en":"In 2015 scientists met in Washington to talk about human editing."},{"id":"cr8-more-2","it":"Nel 2018 si sono incontrati a Hong Kong. Proprio lì uno scienziato cinese ha raccontato di aver modificato due embrioni, e molti colleghi si sono arrabbiati.","en":"In 2018 they met in Hong Kong. There a Chinese scientist said he had edited two embryos, and many colleagues were angry."},{"id":"cr8-more-3","it":"Nel 2023 il terzo incontro è stato a Londra. Più di quattrocento persone hanno discusso per tre giorni: scienziati, medici, pazienti ed esperti di etica.","en":"In 2023 the third meeting was in London. More than four hundred people debated for three days: scientists, doctors, patients and ethics experts."},{"id":"cr8-more-4","it":"La conclusione è stata chiara: modificare embrioni per fare bambini è inaccettabile, per ora.","en":"The conclusion was clear: editing embryos to have babies is unacceptable, for now."},{"id":"cr8-more-5","it":"I motivi sono due: la tecnica fa ancora troppi errori e non esistono regole per tutto il mondo.","en":"There are two reasons: the technique still makes too many mistakes and there are no rules for the whole world."},{"id":"cr8-more-6","it":"Ma le medicine CRISPR per le persone già nate vanno avanti, e il comitato chiede che costino meno e siano per tutti.","en":"But CRISPR medicines for people already born are moving ahead, and the committee asks that they cost less and be for everyone."},{"id":"cr8-more-7","it":"La domanda «chi decide?» non ha ancora una risposta: la discussione continua.","en":"The question 'who decides?' does not have an answer yet: the discussion goes on."}]},{"type":"p","sentences":[{"id":"f1","it":"Hai cominciato con un libro di quattro lettere.","en":"You started with a book of four letters."},{"id":"f2","it":"Ora sai leggerlo, tagliarlo e correggerlo.","en":"Now you know how to read it, cut it and correct it."},{"id":"f3","it":"La grande domanda non è più «possiamo?» ma «dobbiamo?».","en":"The big question is no longer “can we?” but “should we?”."}]}]
    }
   ],
   "annotations":{
    "decide":{
     "lemma":"decidere",
     "en":"decides",
     "pos":"verb, present"
    },
    "nipoti":{
     "lemma":"nipote",
     "en":"grandchildren",
     "pos":"noun, plural"
    }
   },
   "phrases":[
    {
     "it":"secondo me",
     "en":"in my opinion"
    },
    {
     "it":"per sempre",
     "en":"forever"
    },
    {
     "it":"non ancora",
     "en":"not yet"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g28",
    "title":"Dobbiamo, possiamo, dovremmo: dovere, potere, volere",
    "titleEn":"We must, we can, we should: must, can, want",
    "slides":[
     {"tab":"Le forme","title":"Dovere, potere, volere + infinitive","sub":"These three verbs are irregular. After them, the next verb stays in the infinitive: devo votare, posso decidere.","columns":[{"head":"dovere","accent":true,"rows":[{"left":"io","it":"{devo}"},{"left":"tu","it":"{devi}"},{"left":"lui/lei","it":"{deve}"},{"left":"noi","it":"{dobbiamo}"},{"left":"voi","it":"{dovete}"},{"left":"loro","it":"{devono}"}]},{"head":"potere","accent":false,"rows":[{"left":"io","it":"{posso}"},{"left":"tu","it":"{puoi}"},{"left":"lui/lei","it":"{può}"},{"left":"noi","it":"{possiamo}"},{"left":"voi","it":"{potete}"},{"left":"loro","it":"{possono}"}]},{"head":"volere","accent":false,"rows":[{"left":"io","it":"{voglio}"},{"left":"tu","it":"{vuoi}"},{"left":"lui/lei","it":"{vuole}"},{"left":"noi","it":"{vogliamo}"},{"left":"voi","it":"{volete}"},{"left":"loro","it":"{vogliono}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Chi {deve} decidere?","en":"Who has to decide?","note":"dovere + infinitive"},{"it":"{Possiamo} farlo?","en":"Can we do it?","note":"potere + infinitive"},{"it":"{Dovremmo} aspettare.","en":"We should wait.","note":"dovremmo = we should (polite advice)"}],"fox":"Dobbiamo = we must. Dovremmo = we should. One little ending, a much softer message."}
    ],
    "more":["Dovrei, dovresti, dovrebbe, dovremmo, dovreste, dovrebbero: «should», for advice and opinions.","Potrei? = could I? Vorrei = I would like: the polite way to ask."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr8a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g28"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr8a2-sounds",
     "kind":"sounds",
     "a":"Dobbiamo decidere insieme.",
     "b":"Dobbiamo decidere da soli.",
     "correct":0,
     "en":"We have to decide together.",
     "tags":["grammar:g28"],
     "hint":"Insieme or da soli?",
     "why":"«Insieme» = together: the story says countries decide together.",
     "explain":"Dobbiamo decidere insieme."
    },
    {
     "id":"cr8a2-listen",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Una zanzara con un gene drive può cambiare tutta la popolazione.","Può ridurre la malaria, ma cambia anche la natura.","Per questo i paesi devono decidere insieme."],
     "questions":[{"q":{"it":"Che cosa può ridurre?","en":"What can it reduce?"},"opts":[{"it":"La malaria","en":"Malaria","ok":true},{"it":"Il freddo","en":"The cold"},{"it":"Il pane","en":"Bread"}]},{"q":{"it":"Chi deve decidere?","en":"Who has to decide?"},"opts":[{"it":"I paesi insieme","en":"Countries together","ok":true},{"it":"Un solo scienziato","en":"A single scientist"},{"it":"Nessuno","en":"Nobody"}]}]
    },
    {
     "id":"cr8a2-pat",
     "kind":"build",
     "en":"Say it: The families must decide.",
     "tiles":["Le","famiglie","devono","decidere"],
     "extra":["deve","vogliono"],
     "tags":["grammar:g28"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr8a2-gap-puo",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Chi ___ decidere?",
     "en":"Who can decide?",
     "answer":"può",
     "choices":["può","puoi","posso"],
     "tags":["grammar:g28","story:part3"],
     "hint":"Lui/lei: può.",
     "explain":"Chi può decidere?"
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa dovremmo fare?",
    "en":"What should we do?",
    "hints":["Use «dovremmo» + infinitive for advice, and «secondo me» for your opinion.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dovremmo","it":"aspettare","en":"wait"},
     {"group":"Dovremmo","it":"parlare con tutti","en":"talk to everyone"},
     {"group":"Dovremmo","it":"fare più test","en":"do more tests"},
     {"group":"È","it":"giusto","en":"right"},
     {"group":"È","it":"pericoloso","en":"dangerous"},
     {"group":"È","it":"difficile","en":"difficult"}
    ],
    "frames":[
     {"it":"Secondo me, dovremmo ___.","en":"In my opinion, we should …","options":[["aspettare","parlare con tutti","fare più test"]]},
     {"it":"Secondo me, è ___.","en":"In my opinion, it is …","options":[["giusto","pericoloso","difficile"]]}
    ],
    "starter":"Secondo me,…",
    "minWords":20,
    "lessonWords":["secondo","me","dovremmo","aspettare","parlare","tutti","giusto","pericoloso","difficile"],
    "example":"Secondo me, dovremmo aspettare e fare più test. È difficile, ma dovremmo parlare con tutti. Il futuro è di tutti!",
    "speaking":{
     "prompt":"Dillo a voce: che cosa dovremmo fare?",
     "en":"Say it out loud: what should we do?"
    },
    "blocks":[
     {"type":"exercise","ex":{"id":"cr8a2-order","kind":"order","tags":["story:part1"],"hint":"Start with the problem, end with the future.","explain":"First the problem, then what exists now, then the possible future.","prompt":"Metti il dilemma in ordine.","en":"Put the dilemma in order.","items":["Anna e Marco portano il gene di una malattia.","Ogni figlio ha una possibilità su quattro di essere malato.","I medici possono scegliere un embrione sano.","Un giorno forse si potrà modificare l'embrione."]}},
     {"type":"words","id":"cr8a2-words"}
    ]
   },
   "funFact":{
    "imageId":"cr8-blast",
    "title":"Le prime gemelle",
    "titleEn":"The first twins",
    "fact":"Nel 1990 a Londra sono nate due gemelle dopo un test sugli embrioni: i medici hanno scelto embrioni senza il rischio di una malattia grave.",
    "factEn":"In 1990 in London twin girls were born after their embryos were tested: doctors chose embryos without the risk of a serious disease.",
    "sourceIds":["pgd-1990"],
    "kind":"artifact",
    "tags":["embryo","IVF"]
   },
   "atlas":{
    "topic":"Chi decide?",
    "place":"L'urna",
    "era":"Oggi"
   },
   "images":[
    {
     "id":"cr8-urna",
     "src":"images/25d46434d334.avif",
     "title":"Urna e schede - referendum costituzionale 2016.jpg",
     "creator":"MMassimiliano (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Urna_e_schede_-_referendum_costituzionale_2016.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":true,
     "alt":"A white Italian ballot box on a school desk, with a pink referendum ballot in front of it showing the boxes SÌ and NO",
     "caption":"Una scheda: sì o no?",
     "ratio":1.4417
    },
    {
     "id":"cr8-blast",
     "src":"images/d3ffbbe2c7f8.avif",
     "title":"Blastocyst, day 5.JPG",
     "creator":"Ekem (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG#Licensing",
     "modified":false,
     "alt":"A grey microscope picture of a human embryo at day 5: a round ball of cells with a hollow centre",
     "caption":"Un embrione di cinque giorni.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"pgd-1990",
     "label":"Roanoke Times, «Test-tube babies screened for genetic defects», 31 July 1990; Handyside et al., Nature 344, 768–770 (1990)",
     "url":"https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1990/rt9007/900731/07310130.htm",
     "note":"In July 1990 twin girls were born at Hammersmith Hospital, London, after embryos were tested for a serious inherited disease and healthy ones were chosen. Original paper: https://pubmed.ncbi.nlm.nih.gov/2330030/"
    },
    {
     "id":"ballot",
     "label":"Wikimedia Commons, «Urna e schede - referendum costituzionale 2016.jpg» (CC BY-SA 4.0)",
     "url":"https://commons.wikimedia.org/wiki/File:Urna_e_schede_-_referendum_costituzionale_2016.jpg",
     "note":"Photo used in story 3."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  },
  "journeyA1":{
   "id":"crispr/chi-decide@A1",
   "lessonKey":"crispr/chi-decide",
   "level":"A1",
   "minutes":15,
   "title":"Chi decide?",
   "titleEn":"Who Decides?",
   "plainKickers":true,
   "labels":{
    "hook":"Una scelta difficile",
    "practice1":"Pattern",
    "practice2":"Ripasso: Chi decide?"
   },
   "hook":{
    "question":"Per che cosa dicono molti scienziati «non ancora»?",
    "en":"What do many scientists say “not yet” about?",
    "prediction":{
     "options":[{"it":"Per gli embrioni","en":"For embryos"},{"it":"Per le piante","en":"For plants"},{"it":"Per i medicinali","en":"For medicines"}],
     "answer":"For embryos. For plants and medicines, many say: yes, carefully."
    },
    "intro":{
     "it":"Ciao! Oggi non c'è una risposta giusta: voti tu.",
     "en":"Hi! Today there's no right answer: you vote."
    },
    "warmup":[
     {"it":"decidere","en":"to decide"},
     {"it":"il rischio","en":"risk"},
     {"it":"votare","en":"to vote"},
     {"it":"ricco","en":"rich"},
     {"it":"il governo","en":"government"}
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
     "text":"No worries about the slips: I saved them so you can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me what you think we should do."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the first twins."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Anna e Marco",
     "title":"Il dilemma della famiglia",
     "titleEn":"The family's dilemma",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Anna e Marco hanno un problema.","en":"Anna and Marco have a problem."},{"id":"a2","it":"Tutti e due portano il gene di una malattia grave.","en":"They both carry the gene for a serious disease."},{"id":"a3","it":"Ogni figlio ha una possibilità su quattro di essere malato.","en":"Each child has a one in four chance of being ill."}]},{"type":"p","sentences":[{"id":"b1","it":"Una soluzione esiste già: con la fecondazione in vitro i medici analizzano gli embrioni e scelgono uno sano.","en":"One solution already exists: with IVF, doctors can test the embryos and choose a healthy one."},{"id":"b2","it":"Forse un giorno c'è un'altra strada: modificare l'embrione.","en":"One day there might be another way: editing the embryo."}]},{"type":"paths","id":"cr8-paths","kicker":"Tre strade","prompt":"Che strada scegli per Anna e Marco?","en":"Which road would you choose for Anna and Marco?","quarter":"1 su 4","pro":{"it":"Pro","en":"Pro"},"con":{"it":"Contro","en":"Con"},"roads":[{"id":"wait","it":"Aspettare e sperare","en":"Wait and hope","tag":{"it":"Senza medici","en":"No doctors","tone":"n"},"detail":{"it":"Il figlio ha una possibilità su quattro di essere malato.","en":"The child has a one in four chance of being ill."},"pro":{"it":"Nessun intervento.","en":"No intervention."},"con":{"it":"Il rischio resta.","en":"The risk stays."}},{"id":"test","it":"Scegliere un embrione sano","en":"Choose a healthy embryo","tag":{"it":"Oggi si può","en":"Possible today","tone":"y"},"detail":{"it":"I medici analizzano gli embrioni e ne scelgono uno sano.","en":"Doctors test the embryos and choose a healthy one."},"pro":{"it":"Il bambino nasce sano.","en":"The baby is born healthy."},"con":{"it":"Nessun gene cambia.","en":"No gene changes."}},{"id":"edit","it":"Modificare l'embrione","en":"Edit the embryo","tag":{"it":"Non ancora","en":"Not yet","tone":"w"},"detail":{"it":"I medici correggono il gene prima della nascita.","en":"Doctors correct the gene before birth."},"pro":{"it":"La famiglia sceglie.","en":"The family chooses."},"con":{"it":"Non conosciamo i rischi.","en":"We don't know the risks."}}],"after":{"it":"Ogni strada ha pro e contro. Per ora, la terza è chiusa.","en":"Every road has pros and cons. For now, the third is closed."}},{"type":"fox","line":{"expression":"curious","text":"Three roads. Today only two are open."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · dove finisce la cura?",
     "title":"Cura o miglioramento?",
     "titleEn":"Cure or improvement?",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Curare una malattia sembra giusto a quasi tutti.","en":"Curing a disease seems right to almost everyone."},{"id":"c2","it":"Ma dov'è il limite?","en":"But where is the line?"},{"id":"c3","it":"Essere molto bassi è una malattia? E un po' bassi? E avere una memoria migliore?","en":"Is being very short a disease? And a little short? What about a better memory?"}]},{"type":"line","id":"cr8-line","kicker":"La linea","prompt":"Fino a dove permetti? Tocca l'ultima cosa che va bene.","en":"How far would you allow it? Tap the last thing that's OK.","yes":{"it":"sì","en":"yes"},"no":{"it":"no","en":"no"},"mine":"la tua linea","steps":[{"it":"curare una malattia mortale","en":"curing a deadly disease"},{"it":"curare una malattia grave","en":"curing a serious disease"},{"it":"essere un po' più alti","en":"being a little taller"},{"it":"avere una memoria migliore","en":"having a better memory"},{"it":"scegliere il colore degli occhi","en":"choosing eye colour"}],"after":{"it":"Ognuno mette la linea in un posto diverso.","en":"Everyone puts the line somewhere different."}},{"type":"fox","line":{"expression":"wink","text":"Spoiler: nobody draws it in exactly the same place. Not even a fox."}},{"type":"p","sentences":[{"id":"x1","it":"Anche gli esperti hanno idee diverse.","en":"Even experts have different ideas."},{"id":"x2","it":"Nel 2018 un gruppo di esperti ha scritto: un giorno forse sì.","en":"In 2018 a group of experts wrote: maybe one day, yes."},{"id":"x3","it":"Ma con regole molto chiare.","en":"But with very clear rules."}]},{"type":"p","sentences":[{"id":"d1","it":"E se possono pagare solo i ricchi?","en":"And if only the rich can pay?"},{"id":"d2","it":"I ricchi diventano più sani e più forti.","en":"The rich become healthier and stronger."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · tocca a te",
     "title":"Chi decide?",
     "titleEn":"Who decides?",
     "blocks":[{"type":"image","imageId":"cr8-urna","float":"right","size":"small"},{"type":"p","sentences":[{"id":"e1","it":"Un gene drive nelle zanzare può salvare molte vite.","en":"A gene drive in mosquitoes could save many lives."},{"id":"e2","it":"Ma cambia la natura in molti paesi, per sempre.","en":"But it changes nature in many countries, forever."},{"id":"e3","it":"Chi decide? Gli scienziati, i governi o le persone che vivono lì?","en":"Who decides? The scientists, the governments or the people who live there?"}]},{"type":"p","sentences":[{"id":"e4","it":"Oggi molti scienziati dicono, per gli embrioni: «Non ancora».","en":"Today many scientists say, about embryos: “Not yet.”"},{"id":"e5","it":"Per le piante e per i medicinali dicono: «Sì, con attenzione».","en":"About plants and medicines they say: “Yes, carefully.”"}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Embryos: «Non ancora». Plants and medicines: «Sì, con attenzione»."}},{"type":"voice","id":"cr8-voice","kicker":{"it":"Secondo un esperto","en":"According to an expert"},"who":"Un comitato di esperti, 2015","role":{"it":"tra loro Jennifer Doudna e David Baltimore","en":"among them Jennifer Doudna and David Baltimore"},"it":"Ha scritto: per ora non dobbiamo usare CRISPR per far nascere bambini modificati. Prima servono sicurezza e un accordo di tutti.","en":"It wrote: for now we must not use CRISPR to have edited babies. First we need safety and an agreement among everyone.","whoEn":"An expert committee, 2015"},{"type":"useful","id":"cr8-u-secondoa1","it":"Secondo me…","en":"In my opinion…","when":"Giving your opinion in a debate or a chat.","note":"«Secondo te?» = in your opinion? «Secondo lei, dottore?» = in your opinion, doctor? (formal)"},{"type":"chat","id":"cr8a1-debate","turns":[{"fox":{"it":"E tu? Chi deve decidere sul gene drive?","en":"And you? Who should decide about the gene drive?"},"pick":{"before":"Devono decidere ","after":".","words":[{"it":"le persone che vivono lì","reply":{"it":"Giusto. Ma sono milioni: come decidono insieme?","en":"Fair. But there are millions: how do they decide together?"}},{"it":"i governi","reply":{"it":"I governi? Ma cambiano ogni pochi anni, e il gene drive è per sempre.","en":"Governments? They change every few years, and a gene drive is forever."}},{"it":"gli scienziati","reply":{"it":"Gli scienziati? Ma il cambiamento riguarda tutti, non solo loro.","en":"Scientists? But the change affects everyone, not just them."}}],"en":"The people who live there / governments / scientists must decide.","open":true}},{"fox":{"it":"E se gli scienziati dicono sì e il paese dice no?","en":"And if the scientists say yes and the country says no?"},"pick":{"before":"Allora ","after":" il paese.","words":[{"it":"decide"},{"it":"decidono","why":"«Il paese» is singular: decide."},{"it":"decidere","why":"We need a conjugated verb: decide."}],"en":"Then the country decides."}},{"fox":{"it":"Ultima domanda: dobbiamo usare CRISPR sugli embrioni?","en":"Last question: should we use CRISPR on embryos?"},"pick":{"before":"Secondo me, ","after":".","words":[{"it":"dovremmo aspettare","reply":{"it":"Molti scienziati dicono lo stesso: non ancora.","en":"Many scientists say the same: not yet."}},{"it":"dobbiamo farlo subito","reply":{"it":"Capisco: le famiglie aspettano. Ma i rischi per i nipoti? Per ora nessuno li conosce.","en":"I understand: families are waiting. But the risks for the grandchildren? For now nobody knows them."}},{"it":"dipende","reply":{"it":"Dipende da che cosa? È la domanda giusta.","en":"Depends on what? That's the right question."}}],"en":"In my opinion, we should wait / we must do it now / it depends.","open":true}}],"end":{"it":"Grazie! Un'opinione è sempre un buon inizio.","en":"Thanks! An opinion is always a good start."}},{"type":"readmore","id":"cr8-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Tre incontri, una risposta","en":"Three meetings, one answer"},"sentences":[{"id":"cr8-more-1","it":"Nel 2015, nel 2018 e nel 2023 gli scienziati si sono incontrati per parlare di embrioni.","en":"In 2015, 2018 and 2023 scientists met to talk about embryos."},{"id":"cr8-more-2","it":"Nel 2018 uno scienziato cinese ha detto di aver modificato due embrioni. Molti colleghi si sono arrabbiati.","en":"In 2018 a Chinese scientist said he had edited two embryos. Many colleagues were angry."},{"id":"cr8-more-3","it":"Nel 2023, a Londra, la risposta è stata: non ancora.","en":"In 2023, in London, the answer was: not yet."},{"id":"cr8-more-4","it":"Ci sono ancora troppi errori e mancano le regole.","en":"There are still too many mistakes and rules are missing."},{"id":"cr8-more-5","it":"Le medicine per le persone già nate vanno avanti. Devono costare meno.","en":"Medicines for people already born are moving ahead. They must cost less."},{"id":"cr8-more-6","it":"Chi decide? La discussione continua.","en":"Who decides? The discussion goes on."}]},{"type":"p","sentences":[{"id":"f1","it":"Hai cominciato con un libro di quattro lettere.","en":"You started with a book of four letters."},{"id":"f2","it":"Ora sai leggerlo, tagliarlo e correggerlo.","en":"Now you know how to read it, cut it and correct it."},{"id":"f3","it":"La grande domanda non è più «possiamo?» ma «dobbiamo?».","en":"The big question is no longer “can we?” but “should we?”."}]}]
    }
   ],
   "annotations":{
    "decide":{
     "lemma":"decidere",
     "en":"decides",
     "pos":"verb, present"
    },
    "nipoti":{
     "lemma":"nipote",
     "en":"grandchildren",
     "pos":"noun, plural"
    }
   },
   "phrases":[
    {
     "it":"secondo me",
     "en":"in my opinion"
    },
    {
     "it":"per sempre",
     "en":"forever"
    },
    {
     "it":"non ancora",
     "en":"not yet"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g06",
    "title":"Posso, devo, voglio + verbo",
    "titleEn":"I can, I must, I want + verb",
    "slides":[
     {"tab":"Le forme","title":"Can, must, want + infinitive","sub":"After potere, dovere, volere the second verb stays in the infinitive: posso votare, devo decidere.","columns":[{"head":"potere","accent":true,"rows":[{"left":"io","it":"{posso}"},{"left":"tu","it":"{puoi}"},{"left":"lui/lei","it":"{può}"},{"left":"noi","it":"{possiamo}"}]},{"head":"dovere","accent":false,"rows":[{"left":"io","it":"{devo}"},{"left":"tu","it":"{devi}"},{"left":"lui/lei","it":"{deve}"},{"left":"noi","it":"{dobbiamo}"}]},{"head":"volere","accent":false,"rows":[{"left":"io","it":"{voglio}"},{"left":"tu","it":"{vuoi}"},{"left":"lui/lei","it":"{vuole}"},{"left":"noi","it":"{vogliamo}"}]}]},
     {"tab":"Nella storia","title":"In the story","examples":[{"it":"Chi {deve} decidere?","en":"Who has to decide?","note":"dovere + infinitive"},{"it":"{Possiamo} farlo?","en":"Can we do it?","note":"potere + infinitive"}],"fox":"At the table: «Voglio mangiare la pizza.» I want to eat pizza."}
    ],
    "more":["Negative: put «non» before the first verb: «Non posso decidere»."]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cr8a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g06"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cr8a1-sounds",
     "kind":"sounds",
     "a":"Possiamo decidere insieme.",
     "b":"Possiamo decidere da soli.",
     "correct":0,
     "en":"We can decide together.",
     "tags":["grammar:g06"],
     "hint":"Insieme or da soli?",
     "why":"«Insieme» = together.",
     "explain":"Possiamo decidere insieme."
    },
    {
     "id":"cr8a1-listen",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta e rispondi.",
     "en":"Listen and answer.",
     "lines":["Una zanzara può portare la malaria.","Un gene drive può cambiare le zanzare."],
     "questions":[{"q":{"it":"Che cosa può portare la zanzara?","en":"What can the mosquito carry?"},"opts":[{"it":"La malaria","en":"Malaria","ok":true},{"it":"Il pane","en":"Bread"},{"it":"La pizza","en":"Pizza"}]},{"q":{"it":"Che cosa può cambiare un gene drive?","en":"What can a gene drive change?"},"opts":[{"it":"Le zanzare","en":"The mosquitoes","ok":true},{"it":"Le scarpe","en":"The shoes"},{"it":"Il sole","en":"The sun"}]}]
    },
    {
     "id":"cr8a1-pat",
     "kind":"build",
     "en":"Say it: I want to decide with the doctors.",
     "tiles":["Io","voglio","decidere","con","i","medici"],
     "extra":["posso"],
     "tags":["grammar:g06"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cr8a1-gap-voglio",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Io ___ votare.",
     "en":"I want to vote.",
     "answer":"voglio",
     "choices":["voglio","vuoi","vuole"],
     "tags":["grammar:g06"],
     "hint":"Io: voglio.",
     "explain":"Io voglio votare."
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa vuoi?",
    "en":"What do you want?",
    "hints":["Use «voglio» + infinitive: voglio votare, voglio sapere.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Voglio","it":"sapere di più","en":"know more"},
     {"group":"Voglio","it":"votare","en":"vote"},
     {"group":"Voglio","it":"aspettare","en":"wait"},
     {"group":"È","it":"giusto","en":"right"},
     {"group":"È","it":"pericoloso","en":"dangerous"}
    ],
    "frames":[
     {"it":"Voglio ___.","en":"I want to …","options":[["sapere di più","votare","aspettare"]]},
     {"it":"Secondo me, è ___.","en":"In my opinion, it is …","options":[["giusto","pericoloso"]]}
    ],
    "starter":"Voglio…",
    "minWords":8,
    "lessonWords":["voglio","sapere","votare","aspettare","secondo","giusto","pericoloso"],
    "example":"Voglio sapere di più. Voglio votare. Secondo me, è giusto.",
    "speaking":{
     "prompt":"Dillo a voce: che cosa vuoi?",
     "en":"Say it out loud: what do you want?"
    },
    "blocks":[
     {"type":"exercise","ex":{"id":"cr8a1-order","kind":"order","tags":["story:part1"],"hint":"Start with the problem.","explain":"First the problem, then the solution.","prompt":"Metti il dilemma in ordine.","en":"Put the dilemma in order.","items":["Anna e Marco hanno un problema.","Ogni figlio ha una possibilità su quattro.","I medici scelgono un embrione sano."]}},
     {"type":"words","id":"cr8a1-words"}
    ]
   },
   "funFact":{
    "imageId":"cr8-blast",
    "title":"Le prime gemelle",
    "titleEn":"The first twins",
    "fact":"Nel 1990 a Londra sono nate due gemelle. I medici hanno testato gli embrioni prima.",
    "factEn":"In 1990 in London twin girls were born after their embryos were tested: doctors chose embryos without the risk of a serious disease.",
    "sourceIds":["pgd-1990"],
    "kind":"artifact",
    "tags":["embryo","IVF"]
   },
   "atlas":{
    "topic":"Chi decide?",
    "place":"L'urna",
    "era":"Oggi"
   },
   "images":[
    {
     "id":"cr8-urna",
     "src":"images/25d46434d334.avif",
     "title":"Urna e schede - referendum costituzionale 2016.jpg",
     "creator":"MMassimiliano (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Urna_e_schede_-_referendum_costituzionale_2016.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/",
     "modified":true,
     "alt":"A white Italian ballot box on a school desk, with a pink referendum ballot in front of it showing the boxes SÌ and NO",
     "caption":"Una scheda: sì o no?",
     "ratio":1.4417
    },
    {
     "id":"cr8-blast",
     "src":"images/d3ffbbe2c7f8.avif",
     "title":"Blastocyst, day 5.JPG",
     "creator":"Ekem (Wikimedia Commons)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG",
     "license":"Public domain",
     "licenseUrl":"https://commons.wikimedia.org/wiki/File:Blastocyst,_day_5.JPG#Licensing",
     "modified":false,
     "alt":"A grey microscope picture of a human embryo at day 5: a round ball of cells with a hollow centre",
     "caption":"Un embrione di cinque giorni.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"pgd-1990",
     "label":"Roanoke Times, «Test-tube babies screened for genetic defects», 31 July 1990; Handyside et al., Nature 344, 768–770 (1990)",
     "url":"https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1990/rt9007/900731/07310130.htm",
     "note":"In July 1990 twin girls were born at Hammersmith Hospital, London, after embryos were tested for a serious inherited disease and healthy ones were chosen. Original paper: https://pubmed.ncbi.nlm.nih.gov/2330030/"
    },
    {
     "id":"ballot",
     "label":"Wikimedia Commons, «Urna e schede - referendum costituzionale 2016.jpg» (CC BY-SA 4.0)",
     "url":"https://commons.wikimedia.org/wiki/File:Urna_e_schede_-_referendum_costituzionale_2016.jpg",
     "note":"Photo used in story 3."
    }
   ],
   "next":{
    "href":"/courses/crispr",
    "label":"Back to the CRISPR course"
   }
  }
 }
});
