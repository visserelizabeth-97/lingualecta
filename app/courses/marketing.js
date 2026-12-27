/* The lessons of the old course "The Marketing That Changed the World". Loaded when one of them is opened. */
LLAPP.course("marketing",{
 "diamanti":{
  "journey":{
   "id":"marketing/diamanti@A2",
   "lessonKey":"marketing/diamanti",
   "level":"A2",
   "minutes":20,
   "title":"Un diamante è per sempre",
   "titleEn":"A Diamond Is Forever",
   "plainKickers":true,
   "labels":{
    "hook":"Una pietra speciale",
    "practice1":"Pattern",
    "practice2":"Ripasso: il diamante"
   },
   "hook":{
    "imageId":"mk-ring",
    "question":"Secondo te, un diamante è una pietra rara?",
    "en":"Do you think a diamond is a rare stone?",
    "prediction":{
     "options":[{"it":"Sì, rarissima","en":"Yes, extremely rare"},{"it":"No: ce ne sono molti","en":"No: there are plenty"},{"it":"Dipende dal colore","en":"It depends on the colour"}],
     "answer":"Diamonds are not that rare. They became expensive because one company controlled the supply, and because an advertising slogan turned them into a symbol of love."
    },
    "intro":{
     "it":"Ciao! Oggi scopriamo come una pubblicità ha cambiato quello che compriamo per amore.",
     "en":"Hi! Today we find out how an advert changed what we buy for love."
    },
    "warmup":[
     {"it":"il diamante","en":"diamond"},
     {"it":"l'anello di fidanzamento","en":"engagement ring"},
     {"it":"la pubblicità","en":"advertising"},
     {"it":"lo stipendio","en":"salary"},
     {"it":"la cassaforte","en":"safe"}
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
     "text":"Your turn to be the sneaky copywriter: invent a product and a slogan that sells it!"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a slogan from 1947 that people still know. Not bad for four words!"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la pietra",
     "title":"Una pietra non così rara",
     "titleEn":"A not-so-rare stone",
     "blocks":[{"type":"image","imageId":"mk-rough","float":"right"},{"type":"p","sentences":[{"id":"a1","it":"Un diamante è una pietra bellissima e costosa.","en":"A diamond is a very beautiful, expensive stone."},{"id":"a2","it":"Molte persone pensano: è una pietra rarissima.","en":"Many people think: it's an extremely rare stone."},{"id":"a3","it":"In realtà non è così: nel mondo ci sono molti diamanti.","en":"In reality it isn't like that: there are plenty of diamonds in the world."},{"id":"a4","it":"Allora perché costano tanto? La risposta è una storia di marketing.","en":"So why do they cost so much? The answer is a marketing story."}]},{"type":"fox","line":{"expression":"wink","text":"You found the answer to my first question! Diamonds aren't that rare: there are plenty of them in the world."}},{"type":"p","sentences":[{"id":"b1","it":"Nel 1888 la De Beers aveva già quasi tutte le miniere di diamanti del Sudafrica.","en":"By 1888 De Beers already owned almost all the diamond mines of South Africa."},{"id":"b2","it":"Più tardi ha controllato circa il novanta per cento dei diamanti del mondo.","en":"Later it controlled about ninety percent of the world's diamonds."},{"id":"b3","it":"Ma non vendeva tutti i diamanti insieme: ne teneva molti in una cassaforte.","en":"But it didn't sell all the diamonds at once: it kept many of them in a safe."}]},{"type":"image","imageId":"mk-vault","float":"right"},{"type":"vault","id":"mka2-vault","prompt":"Più diamanti: che cosa succede al prezzo?","en":"More diamonds: what happens to the price?","high":"alto","low":"basso","closedMsg":{"it":"Pochi diamanti nei negozi: il prezzo è alto.","en":"Few diamonds in the shops: the price is high."},"openMsg":{"it":"Tanti diamanti nei negozi: il prezzo è basso.","en":"Lots of diamonds in the shops: the price is low."},"done":{"it":"Ecco il trucco: la De Beers tiene la cassaforte chiusa.","en":"Here's the trick: De Beers keeps the safe closed.","sourceId":"aljazeera"}},{"type":"p","sentences":[{"id":"b4","it":"Così i diamanti sembravano rari e il prezzo restava alto.","en":"That way the diamonds seemed rare and the price stayed high."}]},{"type":"reveal","id":"mka2-r90","q":"Quanti diamanti del mondo controlla la De Beers, più o meno?","en":"How much of the world's diamond supply does De Beers control, roughly?","options":[{"it":"Il dieci per cento","en":"Ten percent"},{"it":"Il novanta per cento","en":"Ninety percent","correct":true},{"it":"Il cinquanta per cento","en":"Fifty percent"}],"reveal":{"it":"Per molti anni circa il novanta per cento. Quasi tutti!","en":"For many years about ninety percent. Almost all of them!","sourceId":"aljazeera"}},{"type":"p","sentences":[{"id":"c1","it":"Negli anni Trenta, però, è arrivata una grande crisi economica.","en":"In the 1930s, however, a great economic crisis arrived."},{"id":"c2","it":"La gente aveva pochi soldi e non comprava più diamanti.","en":"People had little money and no longer bought diamonds."},{"id":"c3","it":"Anche dopo la Seconda guerra mondiale le vendite andavano male.","en":"Even after the Second World War sales were going badly."},{"id":"c4","it":"Allora la De Beers ha chiesto aiuto a un'agenzia di pubblicità americana.","en":"So De Beers asked an American advertising agency for help."}]},{"type":"fox","line":{"expression":"curious","text":"A hidden stash, a money crisis, a sneaky ad agency… and then four little words that changed everything."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · lo slogan",
     "title":"Quattro parole",
     "titleEn":"Four words",
     "blocks":[{"type":"p","sentences":[{"id":"d1","it":"L'agenzia si chiamava N. W. Ayer e aveva sede a Filadelfia.","en":"The agency was called N. W. Ayer and was based in Philadelphia."},{"id":"d2","it":"Qui lavorava Frances Gerety, una copywriter: scriveva i testi delle pubblicità.","en":"Frances Gerety, a copywriter, worked here: she wrote the texts of the adverts."},{"id":"d3","it":"Il suo compito era difficile: un diamante non serve a niente, non si mangia e non si usa.","en":"Her job was difficult: a diamond is of no use, you can't eat it and you can't use it."},{"id":"d4","it":"Così Frances ha pensato all'amore: l'amore dura per sempre, e anche un diamante dura per sempre.","en":"So Frances thought about love: love lasts forever, and a diamond lasts forever too."},{"id":"d5","it":"Nel 1947 ha scritto lo slogan:","en":"In 1947 she wrote the slogan:"}]},{"type":"billboard","id":"mka2-bill","prompt":"Scrivi lo slogan: scegli una parola per ogni riga.","en":"Write the slogan: choose one word for each line.","say":"Un diamante è per sempre","slots":[{"opts":[{"it":"diamante","ok":true},{"it":"caffè"},{"it":"giorno"}]},{"opts":[{"it":"per sempre","ok":true},{"it":"per caso"},{"it":"per un'ora"}]}],"wrong":{"it":"Mmm, non è questo. Pensa all'amore: dura…","en":"Hmm, that's not it. Think about love: it lasts…"},"done":{"it":"Esatto! Questo è lo slogan di Frances Gerety, del 1947: A diamond is forever.","en":"Exactly! This is Frances Gerety's slogan from 1947: A diamond is forever.","sourceId":"sothebys"}},{"type":"p","sentences":[{"id":"e1","it":"Il messaggio era semplice: se ami qualcuno, regala un diamante.","en":"The message was simple: if you love someone, give a diamond."},{"id":"e2","it":"Lo slogan è apparso sui giornali, sulle riviste e al cinema.","en":"The slogan appeared in newspapers, in magazines and in cinemas.","gap":{"id":"gp-marketing-diamanti-A2","answer":"sulle","options":["sulle","sui","sulla"]}},{"id":"e3","it":"Anche le attrici famose portavano diamanti ai grandi eventi, e tutti le guardavano.","en":"Famous actresses also wore diamonds at big events, and everyone looked at them."}]},{"type":"useful","id":"mka2-u-720","it":"Che bel regalo! Grazie mille!","en":"What a lovely gift! Thanks so much!","when":"When someone gives you a present.","note":"«Che bel…!» = what a lovely…! «Grazie mille» = thanks a million."},{"type":"p","sentences":[{"id":"e4","it":"Nel 1999 la rivista Advertising Age l'ha scelto come slogan numero uno del Novecento.","en":"In 1999 Advertising Age magazine chose it as the number one slogan of the twentieth century."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'anello",
     "title":"L'anello di fidanzamento",
     "titleEn":"The engagement ring",
     "blocks":[{"type":"p","sentences":[{"id":"f1","it":"Prima della campagna molti anelli di fidanzamento avevano pietre colorate, perle o piccoli diamanti.","en":"Before the campaign many engagement rings had coloured stones, pearls or tiny diamonds."},{"id":"f2","it":"Negli anni Quaranta solo un anello su dieci aveva un diamante.","en":"In the 1940s only one ring in ten had a diamond."},{"id":"f3","it":"Negli anni Ottanta, invece, otto anelli su dieci avevano un diamante.","en":"In the 1980s, however, eight rings in ten had a diamond."}]},{"type":"bars","id":"mka2-bars","prompt":"Quanti anelli di fidanzamento hanno un diamante? Tocca i due periodi.","en":"How many engagement rings have a diamond? Tap the two periods.","rows":[{"label":"anni Quaranta","total":10,"n":1,"cap":"1 su 10"},{"label":"anni Ottanta","total":10,"n":8,"cap":"8 su 10"}],"done":{"it":"Da uno a otto su dieci: la pubblicità funziona!","en":"From one to eight in ten: the advertising works!","sourceId":"aljazeera"}},{"type":"p","sentences":[{"id":"f4","it":"La pubblicità ha dato anche una regola sul prezzo.","en":"The advertising also gave a rule about the price."},{"id":"f5","it":"Negli anni Settanta consigliava di spendere un mese di stipendio per l'anello.","en":"In the 1970s it advised spending one month's salary on the ring."},{"id":"f6","it":"Negli anni Ottanta la domanda era: come puoi far durare per sempre due mesi di stipendio?","en":"In the 1980s the question was: how can you make two months' salary last forever?"}]},{"type":"useful","id":"mka2-u-916","it":"Mi può dire quanto costa questo anello, per favore?","en":"Could you tell me how much this ring costs, please?","when":"A polite way to ask in a shop.","note":"«Mi può dire…?» is the polite «could you tell me…?»."},{"type":"exercise","ex":{"id":"mka2-hear","kind":"hearnum","prompt":"Ascolta e scrivi gli anni.","en":"Listen and type the years.","items":[{"n":1888,"pre":"📅"},{"n":1947,"pre":"📅"},{"n":1999,"pre":"📅"}],"tags":["story:part3","vocab:numeri"],"hint":"","explain":""}},{"type":"p","sentences":[{"id":"g1","it":"Un diamante è solo una pietra, ma la pubblicità ha raccontato una storia.","en":"A diamond is only a stone, but advertising told a story."},{"id":"g2","it":"La storia diceva: l'amore è per sempre, quindi il regalo deve durare per sempre.","en":"The story said: love is forever, so the gift must last forever."},{"id":"g3","it":"Per questo lo slogan è rimasto famoso in tutto il mondo.","en":"That's why the slogan has stayed famous all over the world."}]},{"type":"fox","line":{"expression":"wink","text":"Funny how four little words can empty so many wallets. Now let's practise!"}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"per sempre",
     "en":"forever"
    },
    {
     "it":"una storia d'amore",
     "en":"a love story"
    },
    {
     "it":"due mesi di stipendio",
     "en":"two months' salary"
    },
    {
     "it":"tutto il mondo",
     "en":"the whole world"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g02",
    "title":"Il diamante è, la De Beers ha: essere e avere",
    "titleEn":"The diamond is, De Beers has: essere and avere",
    "slides":[
     {"tab":"1","title":"The two most useful verbs","sub":"Essere = to be. Avere = to have.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"mk1a2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g02"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"mka2-order",
     "kind":"order",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["La De Beers compra le miniere del Sudafrica.","Arriva una grande crisi economica.","Frances Gerety scrive lo slogan.","Otto anelli su dieci hanno un diamante."],
     "hint":"1888, the 1930s, 1947, the 1980s.",
     "explain":"1888 mines, 1930s crisis, 1947 slogan, 1980s eight rings in ten."
    },
    {
     "id":"mka2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Prima della campagna molti anelli di ___ avevano pietre colorate o ___. Negli anni Quaranta solo un anello su ___ aveva un diamante. Negli anni Ottanta, ___, ne avevano otto su dieci.",
     "answers":[["fidanzamento"],["perle"],["dieci"],["invece"]],
     "extra":["scarpe","cento"],
     "done":{"it":"Ottimo: la pubblicità ha cambiato le abitudini.","en":"Excellent: advertising changed habits."}
    },
    {
     "id":"mka2-odd",
     "kind":"odd",
     "tags":["vocab:pubblicita"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non c'entra con la pubblicità?",
     "en":"Which word has nothing to do with advertising?",
     "odd":2,
     "items":[{"it":"lo slogan","en":"the slogan","pic":"📣"},{"it":"il cartellone","en":"the billboard","pic":"🪧"},{"it":"la cassaforte","en":"the safe","pic":"🔒"},{"it":"la rivista","en":"the magazine","pic":"📰"}],
     "why":{"it":"La cassaforte è per i diamanti, non per la pubblicità: gli altri tre sì.","en":"The safe is for the diamonds, not for advertising: the other three are."}
    },
    {
     "id":"mka2-sort",
     "kind":"sort",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"mka2-sort","title":{"it":"Fatto o idea?","en":"Fact or idea?"},"prompt":"Che cos'è reale e che cos'è pubblicità?","en":"What is real and what is advertising?","bins":[{"id":"fatto","it":"Un fatto","en":"A fact"},{"id":"idea","it":"Un'idea della pubblicità","en":"An idea from the advertising"}],"items":[{"it":"Nel mondo ci sono molti diamanti.","en":"There are plenty of diamonds in the world.","bin":"fatto","why":{"it":"Non sono rarissimi.","en":"They're not extremely rare."}},{"it":"Un diamante è il regalo perfetto per l'amore.","en":"A diamond is the perfect gift for love.","bin":"idea","why":{"it":"È l'idea dello slogan.","en":"That's the idea of the slogan."}},{"it":"La De Beers teneva molti diamanti in una cassaforte.","en":"De Beers kept many diamonds in a safe.","bin":"fatto","why":{"it":"È una strategia di mercato.","en":"It was a market strategy."}},{"it":"Due mesi di stipendio sono il prezzo giusto.","en":"Two months' salary is the right price.","bin":"idea","why":{"it":"È una regola della pubblicità, non una legge.","en":"It's an advertising rule, not a law."}}]}
    },
    {
     "id":"mka2-op",
     "kind":"orderpics",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Prima c'è la crisi e nessuno compra diamanti.","pic":"📉","label":"crisis"},{"it":"Poi la De Beers chiede aiuto a un'agenzia.","pic":"🏢","label":"agency"},{"it":"Frances scrive lo slogan sul cartellone.","pic":"🪧","label":"billboard"},{"it":"Alla fine tutti comprano un anello con il diamante.","pic":"💍","label":"ring"}],
     "done":{"it":"Esatto: crisi, agenzia, slogan, anello.","en":"Exactly: crisis, agency, slogan, ring."}
    },
    {
     "id":"mka2-lq",
     "kind":"listenq",
     "tags":["story:part3","vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Giulia e rispondi alle domande.",
     "en":"Listen to Giulia and answer the questions.",
     "lines":["Mi chiamo Giulia e lavoro in un negozio di gioielli.","Ieri un cliente ha comprato un anello da quattromila euro.","Mi ha detto: «Ho speso due mesi di stipendio, ma è per sempre!»"],
     "questions":[{"q":{"it":"Dove lavora Giulia?","en":"Where does Giulia work?"},"opts":[{"it":"in una banca","en":"in a bank"},{"it":"in un negozio di gioielli","en":"in a jewellery shop","ok":true},{"it":"in un'agenzia","en":"in an agency"}]},{"q":{"it":"Quanto ha speso il cliente?","en":"How much did the customer spend?"},"opts":[{"it":"duemila euro","en":"2,000 euros"},{"it":"quattromila euro","en":"4,000 euros","ok":true},{"it":"quarantamila euro","en":"40,000 euros"}]},{"q":{"it":"Che cosa ha pensato il cliente?","en":"What did the customer think?"},"opts":[{"it":"Il prezzo è troppo alto.","en":"The price is too high."},{"it":"Il regalo è per sempre.","en":"The gift is forever.","ok":true}]}],
     "done":{"it":"Ottimo ascolto!","en":"Great listening!"}
    },
    {
     "id":"mka2-chat",
     "kind":"chat",
     "tags":["story:part2","vocab:slogan"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"mka2-chat","turns":[{"fox":{"it":"Immagina: sei Frances Gerety nel 1947. Che cosa hai capito del diamante?","en":"Imagine: you're Frances Gerety in 1947. What have you understood about the diamond?"},"pick":{"before":"Ho capito che un diamante non serve a niente: dobbiamo vendere ","after":".","words":[{"it":"una storia d'amore"},{"it":"una scarpa"},{"it":"un panino"}],"en":"I understood a diamond is of no use: we have to sell a love story."}},{"fox":{"it":"Ottima idea! E quale parola ti serve nello slogan?","en":"Great idea! And which word do you need in the slogan?"},"gap":{"before":"Una parola semplice: ","after":"!","answer":"sempre","alt":["per sempre"],"en":"A simple word: forever!"}},{"fox":{"it":"Perfetto. Dove hai messo lo slogan?","en":"Perfect. Where did you put the slogan?"},"pick":{"before":"L'ho messo ","after":" giornali e al cinema.","words":[{"it":"sui"},{"it":"nei"},{"it":"dai"}],"en":"I put it in the newspapers and at the cinema."}}],"end":{"it":"Complimenti, copywriter!","en":"Congratulations, copywriter!"}}
    }
   ],
   "makeItYours":{
    "prompt":"Hai mai comprato qualcosa per colpa di una pubblicità? Raccontalo.",
    "en":"Have you ever bought something because of an advert? Tell us.",
    "hints":["Tell us about a product you bought after seeing an advert. Use the passato prossimo for what you did and the imperfetto for what the ad said or how things were.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Che cosa","it":"un telefono","en":"a phone"},
     {"group":"Che cosa","it":"un paio di scarpe","en":"a pair of shoes"},
     {"group":"Che cosa","it":"un profumo","en":"a perfume"},
     {"group":"Che cosa","it":"una bibita","en":"a drink"},
     {"group":"Dove l'hai visto","it":"in televisione","en":"on television"},
     {"group":"Dove l'hai visto","it":"su internet","en":"online"},
     {"group":"Dove l'hai visto","it":"su un cartellone","en":"on a billboard"},
     {"group":"Dove l'hai visto","it":"al cinema","en":"at the cinema"},
     {"group":"Che cosa diceva","it":"lo slogan","en":"the slogan"},
     {"group":"Che cosa diceva","it":"un prezzo speciale","en":"a special price"},
     {"group":"Com'è andata","it":"sono stato contento","en":"I was happy (m)"},
     {"group":"Com'è andata","it":"sono stata contenta","en":"I was happy (f)"},
     {"group":"Com'è andata","it":"non ne avevo bisogno","en":"I didn't need it"}
    ],
    "frames":[
     {"it":"Ho comprato ___ dopo una pubblicità.","en":"I bought … after an advert.","options":[["un telefono","un paio di scarpe","un profumo","una bibita"]]},
     {"it":"L'ho visto ___.","en":"I saw it …","options":[["in televisione","su internet","su un cartellone","al cinema"]]},
     {"it":"Lo slogan diceva: «___».","en":"The slogan said: \"…\"","options":[["Solo per te","Il migliore del mondo","Un prezzo speciale","Pensa in grande"]]},
     {"it":"Il prodotto era ___.","en":"The product was …","options":[["bello","utile","inutile","caro","economico"]]},
     {"it":"Alla fine ___.","en":"In the end …","options":[["sono stato contento","sono stata contenta","non ne avevo bisogno","l'ho regalato a un amico"]]}
    ],
    "starter":"Ho comprato…",
    "minWords":20,
    "lessonWords":["comprato","pubblicità","slogan","visto","televisione","prezzo","prodotto","regalato","diceva","era"],
    "example":"Ho comprato un paio di scarpe dopo una pubblicità. L'ho vista su internet. Lo slogan diceva: «Solo per te». Le scarpe erano belle, ma non ne avevo bisogno…",
    "speaking":{
     "prompt":"Racconta a voce: che cosa hai comprato per colpa di una pubblicità?",
     "en":"Say it out loud: what did you buy because of an advert?"
    },
    "blocks":[
     {"type":"words","id":"mk1a2-words"},
     {"type":"exercise","ex":{"id":"mk1a2-y-build","kind":"build","en":"A diamond is forever.","tiles":["Un","diamante","è","per","sempre"],"extra":["sono"],"tags":["vocab:diamante"],"hint":"Un diamante è…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"mk-gem",
    "title":"Il diamante Hope",
    "titleEn":"The Hope Diamond",
    "fact":"Il diamante Hope è blu e pesa più di 45 carati. Oggi è in un museo di Washington: nel 1958 il gioielliere Harry Winston lo ha regalato al museo e lo ha spedito… con la posta!",
    "factEn":"The Hope Diamond is blue and weighs more than 45 carats. Today it's in a museum in Washington: in 1958 the jeweller Harry Winston gave it to the museum and sent it… by post!",
    "sourceIds":[],
    "kind":"artifact",
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Filadelfia",
    "era":"1947"
   },
   "images":[
    {
     "id":"mk-rough",
     "src":"images/92632f4708ec.avif",
     "title":"Uncut-diamond.jpg",
     "creator":"Shieldforyoureyes Dave Fischer",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Uncut-diamond.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A rough, uncut diamond",
     "caption":"An uncut diamond.",
     "ratio":1.5037593984962405
    },
    {
     "id":"mk-vault",
     "src":"images/87cf6e5d9794.avif",
     "title":"WinonaSavingsBankVault.JPG",
     "creator":"Jonathunder",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:WinonaSavingsBankVault.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"An open bank vault with a huge round steel door",
     "caption":"A bank vault.",
     "ratio":1.6021361815754338
    },
    {
     "id":"mk-gem",
     "src":"images/mk-gem-3f2a1c.avif",
     "title":"Vintage diamond engagement ring.jpg",
     "creator":"CatherineLewis1976",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Vintage_diamond_engagement_ring.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"Close-up of a sparkling cut diamond",
     "caption":"A cut diamond.",
     "ratio":1
    },
    {
     "id":"mk-ring",
     "src":"images/90288ece3d23.avif",
     "title":"Vintage diamond engagement ring.jpg",
     "creator":"CatherineLewis1976",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Vintage_diamond_engagement_ring.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A diamond engagement ring with two small side stones",
     "caption":"A diamond engagement ring.",
     "ratio":2.197802197802198
    }
   ],
   "sources":[
    {
     "id":"sothebys",
     "label":"Sotheby's, «How De Beers Changed the Diamond Market with One Simple Tagline»",
     "url":"https://www.sothebys.com/en/articles/how-de-beers-changed-the-diamond-market-with-one-simple-tagline",
     "note":"The slogan 'A Diamond Is Forever' dates to 1947 and was written by copywriter Frances Gerety for the agency N. W. Ayer. Advertising Age named it the number one slogan of the 20th century in 1999. Before it, betrothal rings often had coloured gems, tiny diamonds or pearls; in the 1970s and 80s men were encouraged to spend one month's salary on a ring."
    },
    {
     "id":"aljazeera",
     "label":"Al Jazeera, «How the diamond engagement ring was invented – and sold around the world» (2025)",
     "url":"https://www.aljazeera.com/features/2025/9/14/how-the-diamond-engagement-ring-was-invented-and-sold-around-the-world",
     "note":"By 1888 De Beers had a near-monopoly of South African mines and later controlled about 90% of the world's diamond supply. It hired the Philadelphia agency N. W. Ayer in 1946; a year later came the slogan. The share of US brides with a diamond ring rose from 10% in 1940 to about 80% in 1980. By the 1980s the ads asked: 'How can you make two months' salary last forever?'"
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/diamanti@A1",
   "lessonKey":"marketing/diamanti",
   "level":"A1",
   "minutes":15,
   "title":"Un diamante è per sempre",
   "titleEn":"A Diamond Is Forever",
   "plainKickers":true,
   "labels":{
    "hook":"Una pietra speciale",
    "practice1":"Pattern",
    "practice2":"Ripasso: il diamante"
   },
   "hook":{
    "imageId":"mk-ring",
    "question":"Un diamante è raro?",
    "en":"Is a diamond rare?",
    "prediction":{
     "options":[{"it":"Sì, è molto raro","en":"Yes, it's very rare"},{"it":"No, non è raro","en":"No, it isn't rare"},{"it":"C'è un solo diamante","en":"There's only one diamond"}],
     "answer":"Not really rare: there are lots of diamonds. They cost a lot because one company kept most of them in a safe, and because of a very clever slogan."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di una pietra, di una pubblicità e di poche parole che cambiano il mondo.",
     "en":"Hi! Today we talk about a stone, an advert and a few words that change the world."
    },
    "warmup":[
     {"it":"il diamante","en":"diamond"},
     {"it":"l'anello","en":"ring"},
     {"it":"la pietra","en":"stone"},
     {"it":"il prezzo","en":"price"},
     {"it":"la cassaforte","en":"safe"}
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
     "text":"Your turn to be the sneaky copywriter: invent a product and a slogan that sells it!"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: a slogan from 1947 that people still know. Not bad for four words!"
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la pietra",
     "title":"Un diamante è raro?",
     "titleEn":"Is a diamond rare?",
     "blocks":[{"type":"image","imageId":"mk-rough","float":"right"},{"type":"p","sentences":[{"id":"a1","it":"Un diamante è una pietra molto bella.","en":"A diamond is a very beautiful stone."},{"id":"a2","it":"Costa tanto, e la gente pensa: è una pietra rara.","en":"It costs a lot, and people think: it's a rare stone."},{"id":"a3","it":"Ma non è vero! Nel mondo ci sono tanti diamanti.","en":"But it isn't true! There are lots of diamonds in the world."},{"id":"a4","it":"Allora perché un diamante costa così tanto?","en":"So why does a diamond cost so much?"}]},{"type":"fox","line":{"expression":"thinking","text":"You found the answer to my first question! Diamonds aren't rare at all: there are lots of them in the world."}},{"type":"p","sentences":[{"id":"b1","it":"Nel 1888 una grande azienda, la De Beers, ha quasi tutte le miniere di diamanti del Sudafrica.","en":"In 1888 a big company, De Beers, has almost all the diamond mines in South Africa."},{"id":"b2","it":"Così la De Beers ha quasi tutti i diamanti del mondo.","en":"So De Beers has almost all of the world's diamonds."},{"id":"b3","it":"E sai che cosa fa? Non vende tutti i diamanti.","en":"And do you know what it does? It doesn't sell all the diamonds."},{"id":"b4","it":"Tiene molti diamanti in una cassaforte.","en":"It keeps many diamonds in a safe."}]},{"type":"fox","line":{"expression":"pleased","text":"Sneaky, right? De Beers keeps most diamonds locked up and drips a few into the shops. Few diamonds, high price."}},{"type":"image","imageId":"mk-vault","float":"right"},{"type":"vault","id":"mka1-vault","prompt":"Più diamanti: che cosa succede al prezzo?","en":"More diamonds: what happens to the price?","high":"alto","low":"basso","closedMsg":{"it":"Pochi diamanti nei negozi: il prezzo è alto.","en":"Few diamonds in the shops: the price is high."},"openMsg":{"it":"Tanti diamanti nei negozi: il prezzo è basso.","en":"Lots of diamonds in the shops: the price is low."},"done":{"it":"Ecco il trucco: la De Beers tiene la cassaforte chiusa.","en":"Here's the trick: De Beers keeps the safe closed.","sourceId":"aljazeera"}},{"type":"p","sentences":[{"id":"b5","it":"Pochi diamanti nel negozio: il prezzo è alto.","en":"Few diamonds in the shop: the price is high."},{"id":"b6","it":"Tanti diamanti nel negozio: il prezzo è basso.","en":"Lots of diamonds in the shop: the price is low."}]},{"type":"reveal","id":"mka1-r90","q":"Quanti diamanti del mondo controlla la De Beers, più o meno?","en":"How much of the world's diamond supply does De Beers control, roughly?","options":[{"it":"Il dieci per cento","en":"Ten percent"},{"it":"Il novanta per cento","en":"Ninety percent","correct":true},{"it":"Il cinquanta per cento","en":"Fifty percent"}],"reveal":{"it":"Per molti anni circa il novanta per cento. Quasi tutti!","en":"For many years about ninety percent. Almost all of them!","sourceId":"aljazeera"}},{"type":"p","sentences":[{"id":"c1","it":"Poi, negli anni Trenta, arriva una grande crisi economica.","en":"Then, in the 1930s, a great economic crisis arrives."},{"id":"c2","it":"La gente non ha soldi e non compra diamanti.","en":"People have no money and don't buy diamonds."},{"id":"c3","it":"La De Beers ha un problema grande.","en":"De Beers has a big problem."},{"id":"c4","it":"Ma ha anche un'idea: chiede aiuto a un'agenzia di pubblicità.","en":"But it also has an idea: it asks an advertising agency for help."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · lo slogan",
     "title":"Poche parole",
     "titleEn":"A few words",
     "blocks":[{"type":"p","sentences":[{"id":"d1","it":"L'agenzia si chiama N. W. Ayer.","en":"The agency is called N. W. Ayer."},{"id":"d2","it":"Lì lavora una donna molto brava: Frances Gerety.","en":"A very talented woman works there: Frances Gerety."},{"id":"d3","it":"Il suo compito: vendere diamanti a tutti.","en":"Her job: to sell diamonds to everyone."},{"id":"d4","it":"Ma come? Un diamante non serve a niente: non è una scarpa e non è pane.","en":"But how? A diamond isn't useful: it isn't a shoe and it isn't bread."},{"id":"d5","it":"Allora Frances pensa all'amore.","en":"So Frances thinks about love."}]},{"type":"fox","line":{"expression":"thinking","text":"Here's the catch: you can't eat a diamond or wear it as a shoe. So Frances sells something far more tempting: love."}},{"type":"p","sentences":[{"id":"d6","it":"L'amore è per sempre. E un diamante? Dura per sempre!","en":"Love is forever. And a diamond? It lasts forever!"},{"id":"d7","it":"Nel 1947 Frances scrive uno slogan.","en":"In 1947 Frances writes a slogan."}]},{"type":"billboard","id":"mka1-bill","prompt":"Scrivi lo slogan: scegli una parola per ogni riga.","en":"Write the slogan: choose one word for each line.","say":"Un diamante è per sempre","slots":[{"opts":[{"it":"diamante","ok":true},{"it":"caffè"},{"it":"giorno"}]},{"opts":[{"it":"per sempre","ok":true},{"it":"per caso"},{"it":"per un'ora"}]}],"wrong":{"it":"Mmm, non è questo. Pensa all'amore: dura…","en":"Hmm, that's not it. Think about love: it lasts…"},"done":{"it":"Esatto! Questo è lo slogan di Frances Gerety, del 1947: A diamond is forever.","en":"Exactly! This is Frances Gerety's slogan from 1947: A diamond is forever.","sourceId":"sothebys"}},{"type":"p","sentences":[{"id":"e1","it":"Il messaggio è semplice: se ami una persona, compri un diamante.","en":"The message is simple: if you love someone, you buy a diamond."},{"id":"e2","it":"Lo slogan è sui giornali, sulle riviste e al cinema.","en":"The slogan is in newspapers, in magazines and at the cinema.","gap":{"id":"gp-marketing-diamanti-A1","answer":"sulle","options":["sulle","sui","sulla"]}},{"id":"e3","it":"Anche le attrici famose portano diamanti ai grandi eventi.","en":"Famous actresses wear diamonds at big events too."}]},{"type":"useful","id":"mka1-u-395","it":"Ti voglio bene per sempre!","en":"I'll love you forever!","when":"To someone you care about.","note":"«Per sempre» = forever. «Voler bene» is warm love for family and friends; «ti amo» is romantic."},{"type":"p","sentences":[{"id":"e4","it":"Nel 1999 una rivista di pubblicità dice: è lo slogan numero uno del Novecento!","en":"In 1999 an advertising magazine says: it's the number one slogan of the twentieth century!"}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'anello",
     "title":"Un anello per tutti",
     "titleEn":"A ring for everyone",
     "blocks":[{"type":"p","sentences":[{"id":"f1","it":"Prima di Frances, pochi uomini regalano un anello con un diamante.","en":"Before Frances, few men give a ring with a diamond."},{"id":"f2","it":"Negli anni Quaranta solo un anello su dieci ha un diamante.","en":"In the 1940s only one ring in ten has a diamond."},{"id":"f3","it":"Poi la pubblicità funziona! Negli anni Ottanta otto anelli su dieci hanno un diamante.","en":"Then the advertising works! In the 1980s eight rings in ten have a diamond."}]},{"type":"bars","id":"mka1-bars","prompt":"Quanti anelli di fidanzamento hanno un diamante? Tocca i due periodi.","en":"How many engagement rings have a diamond? Tap the two periods.","rows":[{"label":"anni Quaranta","total":10,"n":1,"cap":"1 su 10"},{"label":"anni Ottanta","total":10,"n":8,"cap":"8 su 10"}],"done":{"it":"Da uno a otto su dieci: la pubblicità funziona!","en":"From one to eight in ten: the advertising works!","sourceId":"aljazeera"}},{"type":"fox","line":{"expression":"curious","text":"One ring in ten before the ads, eight in ten after. Wow, those ads really worked!"}},{"type":"p","sentences":[{"id":"f4","it":"L'anello con il diamante è l'anello di fidanzamento.","en":"The ring with the diamond is the engagement ring."},{"id":"f5","it":"L'uomo regala l'anello e chiede: «Vuoi sposarmi?»","en":"The man gives the ring and asks: \"Will you marry me?\""},{"id":"f6","it":"Ma quanto costa l'anello?","en":"But how much does the ring cost?"},{"id":"f7","it":"Negli anni Settanta la pubblicità dice: un mese di stipendio.","en":"In the 1970s the advertising says: one month's salary."},{"id":"f8","it":"Negli anni Ottanta dice: due mesi di stipendio!","en":"In the 1980s it says: two months' salary!"}]},{"type":"useful","id":"mka1-u-637","it":"Quanto costa questo anello?","en":"How much is this ring?","when":"In any shop: point at something and ask.","note":"«Quanto costano?» if there are several."},{"type":"exercise","ex":{"id":"mka1-hear","kind":"hearnum","prompt":"Ascolta e scrivi i numeri.","en":"Listen and type the numbers.","items":[{"n":12,"unit":"euro","unit_show":"€"},{"n":45,"unit":"euro","unit_show":"€"},{"n":80,"unit":"euro","unit_show":"€"}],"tags":["story:part3","vocab:numeri"],"hint":"","explain":""}},{"type":"p","sentences":[{"id":"g1","it":"Un diamante è una pietra, ma la pubblicità racconta una storia.","en":"A diamond is a stone, but advertising tells a story."},{"id":"g2","it":"La storia dice: l'amore è per sempre.","en":"The story says: love is forever."},{"id":"g3","it":"Per questo lo slogan è ancora famoso in tutto il mondo.","en":"That's why the slogan is still famous all over the world."}]},{"type":"fox","line":{"expression":"wink","text":"Funny how four little words can empty so many wallets. Now let's practise!"}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"per sempre",
     "en":"forever"
    },
    {
     "it":"una storia d'amore",
     "en":"a love story"
    },
    {
     "it":"due mesi di stipendio",
     "en":"two months' salary"
    },
    {
     "it":"tutto il mondo",
     "en":"the whole world"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g02",
    "title":"Il diamante è, la De Beers ha: essere e avere",
    "titleEn":"The diamond is, De Beers has: essere and avere",
    "slides":[
     {"tab":"1","title":"The two most useful verbs","sub":"Essere = to be. Avere = to have.","columns":[{"head":"essere","accent":true,"rows":[{"left":"io","it":"{sono}"},{"left":"tu","it":"{sei}"},{"left":"lui/lei","it":"{è}"},{"left":"noi","it":"{siamo}"},{"left":"voi","it":"{siete}"},{"left":"loro","it":"{sono}"}]},{"head":"avere","accent":true,"rows":[{"left":"io","it":"{ho}"},{"left":"tu","it":"{hai}"},{"left":"lui/lei","it":"{ha}"},{"left":"noi","it":"{abbiamo}"},{"left":"voi","it":"{avete}"},{"left":"loro","it":"{hanno}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"mk1a1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g02"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"mka1-pic",
     "kind":"pickimg",
     "tags":["vocab:anello","vocab:cassaforte"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"l'anello","en":"the ring","options":[{"pic":"💍","ok":true,"label":"ring"},{"pic":"🥖","label":"bread"},{"pic":"👟","label":"shoe"},{"pic":"📱","label":"phone"}]},{"it":"la cassaforte","en":"the safe","options":[{"pic":"🔒","ok":true,"label":"safe/lock"},{"pic":"🎂","label":"cake"},{"pic":"🚗","label":"car"},{"pic":"🌳","label":"tree"}]},{"it":"la pietra","en":"the stone","options":[{"pic":"💎","ok":true,"label":"gem"},{"pic":"🧀","label":"cheese"},{"pic":"📚","label":"books"},{"pic":"🐱","label":"cat"}]}]
    },
    {
     "id":"mka1-odd",
     "kind":"odd",
     "tags":["vocab:anello"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non va con le altre?",
     "en":"Which word doesn't belong?",
     "odd":3,
     "items":[{"it":"l'anello","en":"the ring","pic":"💍"},{"it":"il diamante","en":"the diamond","pic":"💎"},{"it":"la perla","en":"the pearl","pic":"⚪"},{"it":"la scarpa","en":"the shoe","pic":"👟"}],
     "why":{"it":"La scarpa non è un gioiello: gli altri sì.","en":"A shoe isn't jewellery: the others are."}
    },
    {
     "id":"mka1-gaps",
     "kind":"gaps",
     "tags":["story:part1","vocab:cassaforte"],
     "hint":"",
     "explain":"",
     "prompt":"Completa la storia della De Beers.",
     "en":"Complete the story of De Beers.",
     "text":"La De Beers ha quasi tutti i ___ del mondo. Non li vende subito: li tiene in una ___. Così i diamanti sono ___ e il prezzo è ___.",
     "answers":[["diamanti"],["cassaforte"],["pochi"],["alto"]],
     "extra":["scarpe","basso"],
     "done":{"it":"Perfetto: pochi diamanti, prezzo alto.","en":"Perfect: few diamonds, high price."}
    },
    {
     "id":"mka1-sort",
     "kind":"sort",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"mka1-sort","title":{"it":"Prima o dopo?","en":"Before or after?"},"prompt":"Metti ogni frase nel gruppo giusto.","en":"Put each sentence in the right group.","bins":[{"id":"prima","it":"Prima di Frances","en":"Before Frances"},{"id":"dopo","it":"Dopo lo slogan","en":"After the slogan"}],"items":[{"it":"Un anello su dieci ha un diamante.","en":"One ring in ten has a diamond.","bin":"prima","why":{"it":"Negli anni Quaranta: pochi diamanti.","en":"In the 1940s: few diamonds."}},{"it":"Otto anelli su dieci hanno un diamante.","en":"Eight rings in ten have a diamond.","bin":"dopo","why":{"it":"Negli anni Ottanta: tanti diamanti.","en":"In the 1980s: lots of diamonds."}},{"it":"La gente non compra diamanti.","en":"People don't buy diamonds.","bin":"prima","why":{"it":"Dopo la crisi: nessuno compra.","en":"After the crisis: nobody buys."}},{"it":"Un diamante è per sempre!","en":"A diamond is forever!","bin":"dopo","why":{"it":"È proprio lo slogan.","en":"It is the slogan itself."}}]}
    },
    {
     "id":"mka1-lq",
     "kind":"listenq",
     "tags":["story:part3","vocab:numeri"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Marco e rispondi alle domande.",
     "en":"Listen to Marco and answer the questions.",
     "lines":["Mi chiamo Marco. Guadagno duemila euro al mese.","Voglio comprare un anello per la mia ragazza.","L'anello costa due mesi di stipendio."],
     "questions":[{"q":{"it":"Quanto guadagna Marco al mese?","en":"How much does Marco earn a month?"},"opts":[{"it":"mille euro","en":"1,000 euros"},{"it":"duemila euro","en":"2,000 euros","ok":true},{"it":"quattromila euro","en":"4,000 euros"}]},{"q":{"it":"Che cosa compra?","en":"What does he buy?"},"opts":[{"it":"un anello","en":"a ring","ok":true},{"it":"una scarpa","en":"a shoe"},{"it":"una cassaforte","en":"a safe"}]}],
     "done":{"it":"Bravo!","en":"Well done!"}
    },
    {
     "id":"mka1-chat",
     "kind":"chat",
     "tags":["story:part3","vocab:anello"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"mka1-chat","turns":[{"fox":{"it":"Buongiorno! Cerchi un anello con un diamante?","en":"Good morning! Are you looking for a ring with a diamond?"},"pick":{"before":"Sì, cerco un ","after":" per la mia ragazza.","words":[{"it":"anello"},{"it":"pane"},{"it":"gelato"}],"en":"Yes, I'm looking for a ring for my girlfriend."}},{"fox":{"it":"Bene! La regola dice: l'anello costa due mesi di stipendio.","en":"Good! The rule says: the ring costs two months' salary."},"gap":{"before":"Ma io non ho molti ","after":".","answer":"soldi","en":"But I don't have a lot of money."}},{"fox":{"it":"Non c'è problema! Un diamante è per sempre, ma anche un anello piccolo è bello.","en":"No problem! A diamond is forever, but a small ring is lovely too."},"pick":{"before":"Hai ragione: l'amore è più importante ","after":" diamante!","words":[{"it":"del"},{"it":"della"},{"it":"dei"}],"en":"You're right: love is more important than the diamond!"}}],"end":{"it":"Grazie, e auguri!","en":"Thank you, and congratulations!"}}
    }
   ],
   "makeItYours":{
    "prompt":"Sei un copywriter! Presenta un prodotto e scrivi il suo slogan.",
    "en":"You're a copywriter! Present a product and write its slogan.",
    "hints":["Choose a product (a ring, an ice cream, a phone…), say what it's like and how much it costs.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il prodotto","it":"un anello","en":"a ring"},
     {"group":"Il prodotto","it":"un gelato","en":"an ice cream"},
     {"group":"Il prodotto","it":"un telefono","en":"a phone"},
     {"group":"Il prodotto","it":"una scarpa","en":"a shoe"},
     {"group":"Com'è","it":"bello","en":"beautiful"},
     {"group":"Com'è","it":"speciale","en":"special"},
     {"group":"Com'è","it":"famoso","en":"famous"},
     {"group":"Com'è","it":"economico","en":"cheap"},
     {"group":"Il prezzo","it":"costa","en":"it costs"},
     {"group":"Il prezzo","it":"euro","en":"euros"},
     {"group":"Lo slogan","it":"per sempre","en":"forever"},
     {"group":"Lo slogan","it":"per tutti","en":"for everyone"}
    ],
    "frames":[
     {"it":"Il mio prodotto è ___.","en":"My product is …","options":[["un gelato","un anello","un telefono","una scarpa"]]},
     {"it":"È un prodotto ___.","en":"It's a … product.","options":[["bello","speciale","famoso","economico"]]},
     {"it":"Costa ___ euro.","en":"It costs … euros.","options":[["due","dieci","venti","cinquanta","cento"]]},
     {"it":"Lo compra ___.","en":"… buys it.","options":[["la gente","un amico","mia madre","una persona famosa"]]},
     {"it":"Lo slogan è: «___ è ___!»","en":"The slogan is: \"… is …!\"","options":[["Un gelato","Un anello","Il mio prodotto"],["per tutti","per sempre","il migliore"]]}
    ],
    "starter":"Il mio prodotto è…",
    "minWords":12,
    "lessonWords":["prodotto","costa","euro","slogan","sempre","anello","gelato","bello","speciale","famoso"],
    "example":"Il mio prodotto è un gelato. È un gelato speciale. Costa due euro. Lo slogan è: «Un gelato è per tutti!»",
    "speaking":{
     "prompt":"Presenta il tuo prodotto a voce.",
     "en":"Present your product out loud."
    },
    "blocks":[
     {"type":"words","id":"mk1a1-words"},
     {"type":"exercise","ex":{"id":"mk1a1-y-build","kind":"build","en":"A diamond is forever.","tiles":["Un","diamante","è","per","sempre"],"extra":["sono"],"tags":["vocab:diamante"],"hint":"Un diamante è…","explain":""}}
    ]
   },
   "funFact":{
    "imageId":"mk-gem",
    "title":"Il diamante Hope",
    "titleEn":"The Hope Diamond",
    "fact":"Il diamante Hope è blu e pesa più di 45 carati. Oggi è in un museo di Washington: nel 1958 il gioielliere Harry Winston lo ha regalato al museo e lo ha spedito… con la posta!",
    "factEn":"The Hope Diamond is blue and weighs more than 45 carats. Today it's in a museum in Washington: in 1958 the jeweller Harry Winston gave it to the museum and sent it… by post!",
    "sourceIds":[],
    "kind":"artifact",
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Filadelfia",
    "era":"1947"
   },
   "images":[
    {
     "id":"mk-rough",
     "src":"images/92632f4708ec.avif",
     "title":"Uncut-diamond.jpg",
     "creator":"Shieldforyoureyes Dave Fischer",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Uncut-diamond.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"A rough, uncut diamond",
     "caption":"An uncut diamond.",
     "ratio":1.5037593984962405
    },
    {
     "id":"mk-vault",
     "src":"images/87cf6e5d9794.avif",
     "title":"WinonaSavingsBankVault.JPG",
     "creator":"Jonathunder",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:WinonaSavingsBankVault.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":false,
     "alt":"An open bank vault with a huge round steel door",
     "caption":"A bank vault.",
     "ratio":1.6021361815754338
    },
    {
     "id":"mk-gem",
     "src":"images/mk-gem-3f2a1c.avif",
     "title":"Vintage diamond engagement ring.jpg",
     "creator":"CatherineLewis1976",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Vintage_diamond_engagement_ring.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"Close-up of a sparkling cut diamond",
     "caption":"A cut diamond.",
     "ratio":1
    },
    {
     "id":"mk-ring",
     "src":"images/90288ece3d23.avif",
     "title":"Vintage diamond engagement ring.jpg",
     "creator":"CatherineLewis1976",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Vintage_diamond_engagement_ring.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"A diamond engagement ring with two small side stones",
     "caption":"A diamond engagement ring.",
     "ratio":2.197802197802198
    }
   ],
   "sources":[
    {
     "id":"sothebys",
     "label":"Sotheby's, «How De Beers Changed the Diamond Market with One Simple Tagline»",
     "url":"https://www.sothebys.com/en/articles/how-de-beers-changed-the-diamond-market-with-one-simple-tagline",
     "note":"The slogan 'A Diamond Is Forever' dates to 1947 and was written by copywriter Frances Gerety for the agency N. W. Ayer. Advertising Age named it the number one slogan of the 20th century in 1999. Before it, betrothal rings often had coloured gems, tiny diamonds or pearls; in the 1970s and 80s men were encouraged to spend one month's salary on a ring."
    },
    {
     "id":"aljazeera",
     "label":"Al Jazeera, «How the diamond engagement ring was invented – and sold around the world» (2025)",
     "url":"https://www.aljazeera.com/features/2025/9/14/how-the-diamond-engagement-ring-was-invented-and-sold-around-the-world",
     "note":"By 1888 De Beers had a near-monopoly of South African mines and later controlled about 90% of the world's diamond supply. It hired the Philadelphia agency N. W. Ayer in 1946; a year later came the slogan. The share of US brides with a diamond ring rose from 10% in 1940 to about 80% in 1980. By the 1980s the ads asked: 'How can you make two months' salary last forever?'"
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "sigarette":{
  "journey":{
   "id":"marketing/sigarette@A2",
   "lessonKey":"marketing/sigarette",
   "level":"A2",
   "minutes":20,
   "title":"Le sigarette e la pubblicità",
   "titleEn":"Cigarettes and Advertising",
   "plainKickers":true,
   "labels":{
    "hook":"Fumo e pubblicità",
    "practice1":"Pattern",
    "practice2":"Ripasso: il fumo"
   },
   "hook":{
    "imageId":"mc-main",
    "question":"Secondo te, negli anni Quaranta i medici facevano pubblicità alle sigarette?",
    "en":"Do you think doctors advertised cigarettes in the 1940s?",
    "prediction":{
     "options":[{"it":"Sì, certo","en":"Yes, of course"},{"it":"No, mai","en":"No, never"},{"it":"Solo in Europa","en":"Only in Europe"}],
     "answer":"Yes: in 1946 Camel's adverts said that more doctors smoked Camels than any other cigarette."
    },
    "intro":{
     "it":"Ciao! Oggi scopriamo come la pubblicità ha venduto il fumo: con un medico, una sfilata e un cowboy.",
     "en":"Hi! Today we find out how advertising sold smoking: with a doctor, a parade and a cowboy."
    },
    "warmup":[
     {"it":"la sigaretta","en":"cigarette"},
     {"it":"il fumo","en":"smoke, smoking"},
     {"it":"la marca","en":"brand"},
     {"it":"la salute","en":"health"},
     {"it":"vietare","en":"to ban"}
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
     "text":"Your turn: this time the advert works for health, not for smoke."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the advert slogan from our first question, and the trick behind it."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il medico",
     "title":"Il medico fuma",
     "titleEn":"The doctor smokes",
     "blocks":[{"type":"image","imageId":"mc-ad","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"Oggi tutti sanno che il fumo fa male alla salute.","en":"Today everyone knows that smoking is bad for your health."},{"id":"a2","it":"Ma nella prima metà del Novecento fumare era normale: si fumava al bar, in treno, perfino in ospedale.","en":"But in the first half of the twentieth century smoking was normal: people smoked in bars, on trains, even in hospitals."},{"id":"a3","it":"E la pubblicità presentava la sigaretta come un piacere moderno ed elegante.","en":"And advertising presented the cigarette as a modern, elegant pleasure."}]},{"type":"p","sentences":[{"id":"b1","it":"Nel 1946 la marca Camel ha lanciato uno slogan sorprendente: «Più medici fumano Camel di qualsiasi altra sigaretta».","en":"In 1946 the Camel brand launched a surprising slogan: \"More doctors smoke Camels than any other cigarette\"."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: in the 1940s doctors really appeared in cigarette adverts."}},{"type":"p","sentences":[{"id":"b2","it":"Come lo sapevano?","en":"How did they know?"}]},{"type":"finish","id":"mca2-f1","before":"L'azienda ha ","after":" ai medici una stecca di Camel, e poi ha chiesto quale marca fumavano.","en":"The company gave the doctors a carton of Camels, and then asked which brand they smoked.","options":["regalato","venduto","nascosto"],"answer":"regalato"},{"type":"p","sentences":[{"id":"b3","it":"Un medico in camice bianco ispirava fiducia: se fuma lui, pensava la gente, non può essere pericoloso.","en":"A doctor in a white coat inspired trust: if he smokes, people thought, it can't be dangerous."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la sfilata",
     "title":"Le fiaccole della libertà",
     "titleEn":"Torches of freedom",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Facciamo un passo indietro, al 1929.","en":"Let's take a step back, to 1929."},{"id":"c2","it":"A quell'epoca, per una donna, fumare per strada era quasi uno scandalo.","en":"At that time, for a woman, smoking in the street was almost a scandal."},{"id":"c3","it":"Un'azienda americana di sigarette voleva vendere anche alle donne e ha chiesto aiuto a Edward Bernays, un pioniere delle relazioni pubbliche.","en":"An American cigarette company wanted to sell to women too, and asked Edward Bernays, a pioneer of public relations, for help."}]},{"type":"p","sentences":[{"id":"d1","it":"Il giorno di Pasqua, durante la sfilata sulla Quinta Strada di New York, dieci ragazze hanno acceso una sigaretta davanti a tutti.","en":"On Easter Sunday, during the parade on New York's Fifth Avenue, ten young women lit a cigarette in front of everyone."}]},{"type":"finish","id":"mca2-f2","before":"I giornali le hanno chiamate «fiaccole della ","after":"».","en":"The newspapers called them \"torches of freedom\".","options":["libertà","pace","notte"],"answer":"libertà"},{"type":"p","sentences":[{"id":"d3","it":"Nessuno sapeva che dietro c'era un'azienda di sigarette.","en":"Nobody knew there was a cigarette company behind it."}]},{"type":"fox","line":{"expression":"curious","text":"Ten young women, one parade, and the newspapers did the advertising for free."}},{"type":"useful","id":"mca2-u1","it":"Ti dispiace se apro la finestra?","en":"Do you mind if I open the window?","when":"When a room is stuffy, or full of smoke.","note":"«Ti dispiace se…?» works for any polite request; with a stranger: «Le dispiace se…?»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il cowboy",
     "title":"Il cowboy",
     "titleEn":"The cowboy",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"Marlboro è nata nel 1924 come sigaretta per signore, con lo slogan «Delicata come maggio».","en":"Marlboro was born in 1924 as a ladies' cigarette, with the slogan \"Mild as May\"."},{"id":"e2","it":"Nel 1954 l'agenzia di Leo Burnett ha deciso di trasformarla in una sigaretta per uomini.","en":"In 1954 Leo Burnett's agency decided to turn it into a cigarette for men."}]},{"type":"p","sentences":[{"id":"e3","it":"È nato così il cowboy di Marlboro, e le vendite sono cresciute in modo incredibile.","en":"That's how the Marlboro Man was born, and sales grew incredibly."}]},{"type":"hotspots","id":"mca1-west","imageId":"mc-cowboy","prompt":"Questo è il West del cowboy. Tocca 1, 2 e 3.","en":"This is the cowboy's West. Tap 1, 2 and 3.","spots":[{"id":"cielo","x":72,"y":14,"it":"il cielo","en":"the sky"},{"id":"rocce","x":24,"y":30,"it":"le rocce","en":"the rocks"},{"id":"cavallo","x":52,"y":64,"it":"il cavallo","en":"the horse"}]},{"type":"p","sentences":[{"id":"f1","it":"Ma la realtà era diversa: alcuni uomini che interpretavano il cowboy si sono ammalati per colpa del fumo.","en":"But reality was different: some of the men who played the cowboy fell ill because of smoking."},{"id":"f2","it":"Nel 1964 un rapporto del governo americano ha confermato che il fumo provoca il cancro ai polmoni.","en":"In 1964 a US government report confirmed that smoking causes lung cancer."}]},{"type":"finish","id":"mca2-f3","before":"L'Italia è stata più veloce: già nel ","after":" una legge ha vietato la pubblicità delle sigarette.","en":"Italy was quicker: as early as 1962 a law banned cigarette advertising.","options":["1962","1999","2020"],"answer":"1962"},{"type":"image","imageId":"mc-sign","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"f4","it":"Oggi in Europa la pubblicità del tabacco è vietata quasi ovunque.","en":"Today in Europe tobacco advertising is banned almost everywhere."}]},{"type":"fox","line":{"expression":"wink","text":"A white coat, a parade and a cowboy: three tricks to sell the same smoke."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"fa male",
     "en":"is bad for you"
    },
    {
     "it":"per colpa del fumo",
     "en":"because of smoking"
    },
    {
     "it":"davanti a tutti",
     "en":"in front of everyone"
    },
    {
     "it":"non si può fumare",
     "en":"you can't smoke"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g11",
    "title":"Ha lanciato, hanno acceso: il passato prossimo",
    "titleEn":"Launched, lit: the passato prossimo",
    "slides":[
     {"tab":"1","title":"Avere + past participle","sub":"ha lanciato, ha regalato, hanno acceso","columns":[{"head":"-are → -ato","accent":true,"rows":[{"left":"lanciare","it":"ha lanci{ato}"},{"left":"regalare","it":"ha regal{ato}"},{"left":"chiamare","it":"hanno chiam{ato}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"mca2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g11"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"mca2-pic",
     "kind":"pickimg",
     "tags":["vocab:sigaretta","vocab:medico"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la sigaretta","en":"the cigarette","options":[{"pic":"🚬","ok":true,"label":"cigarette"},{"pic":"🍕","label":"pizza"},{"pic":"✏️","label":"pencil"},{"pic":"🔑","label":"key"}]},{"it":"il cavallo","en":"the horse","options":[{"pic":"🐎","ok":true,"label":"horse"},{"pic":"🐄","label":"cow"},{"pic":"🐕","label":"dog"},{"pic":"🐑","label":"sheep"}]},{"it":"il giornale","en":"the newspaper","options":[{"pic":"📰","ok":true,"label":"newspaper"},{"pic":"📺","label":"television"},{"pic":"📻","label":"radio"},{"pic":"✉️","label":"letter"}]}]
    },
    {
     "id":"mca2-odd",
     "kind":"odd",
     "tags":["vocab:fumo"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non va con le altre?",
     "en":"Which word doesn't belong?",
     "odd":3,
     "items":[{"it":"la sigaretta","en":"the cigarette","pic":"🚬"},{"it":"il fumo","en":"the smoke","pic":"💨"},{"it":"l'accendino","en":"the lighter","pic":"🔥"},{"it":"la mela","en":"the apple","pic":"🍎"}],
     "why":{"it":"La mela non c'entra con il fumo: le altre parole sì.","en":"The apple has nothing to do with smoking: the other words do."}
    },
    {
     "id":"mca2-gaps",
     "kind":"gaps",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa la storia.",
     "en":"Complete the story.",
     "text":"Nel 1946 la Camel ha ___ le sigarette ai medici. Nel 1929 dieci ragazze hanno ___ una sigaretta sulla Quinta Strada. Nel 1954 è ___ il cowboy di Marlboro. In Italia una legge ha ___ la pubblicità delle sigarette nel 1962.",
     "answers":[["regalato"],["acceso"],["nato"],["vietato"]],
     "extra":["venduto","spento"],
     "done":{"it":"Perfetto: tre trucchi e una legge.","en":"Perfect: three tricks and a law."}
    },
    {
     "id":"mca2-sort",
     "kind":"sort",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"mca2-sort","title":{"it":"Pubblicità o verità?","en":"Advert or truth?"},"prompt":"Metti ogni frase nel gruppo giusto.","en":"Put each sentence in the right group.","bins":[{"id":"pub","it":"La pubblicità dice","en":"The advert says"},{"id":"ver","it":"La verità","en":"The truth"}],"items":[{"it":"Fumare è moderno.","en":"Smoking is modern.","bin":"pub","why":{"it":"È un'idea della pubblicità.","en":"It's an idea from advertising."}},{"it":"Il fumo causa il cancro.","en":"Smoking causes cancer.","bin":"ver","why":{"it":"Lo dice lo studio del 1964.","en":"The 1964 study says so."}},{"it":"Più medici fumano Camel.","en":"More doctors smoke Camels.","bin":"pub","why":{"it":"È lo slogan del 1946.","en":"It's the 1946 slogan."}},{"it":"La Camel regala le sigarette ai medici.","en":"Camel gives cigarettes to the doctors.","bin":"ver","why":{"it":"È il trucco dietro lo slogan.","en":"It's the trick behind the slogan."}},{"it":"Il cowboy è forte e libero.","en":"The cowboy is strong and free.","bin":"pub","why":{"it":"È l'immagine della pubblicità.","en":"It's the advert's image."}},{"it":"Alcuni attori si ammalano.","en":"Some actors fall ill.","bin":"ver","why":{"it":"Per colpa del fumo.","en":"Because of smoking."}}]}
    },
    {
     "id":"mca2-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Giulia e rispondi alle domande.",
     "en":"Listen to Giulia and answer the questions.",
     "lines":["Mi chiamo Giulia. Mio nonno ha fumato per cinquant'anni.","Da giovane vedeva il cowboy di Marlboro in tutte le riviste.","L'anno scorso il medico gli ha detto: basta! E lui ha smesso."],
     "questions":[{"q":{"it":"Per quanto tempo ha fumato il nonno?","en":"How long did the grandfather smoke?"},"opts":[{"it":"per cinquant'anni","en":"for fifty years","ok":true},{"it":"per cinque anni","en":"for five years"},{"it":"per un anno","en":"for one year"}]},{"q":{"it":"Che cosa vedeva nelle riviste?","en":"What did he see in magazines?"},"opts":[{"it":"il cowboy di Marlboro","en":"the Marlboro Man","ok":true},{"it":"un medico","en":"a doctor"},{"it":"dieci ragazze","en":"ten young women"}]}],
     "done":{"it":"Bravo!","en":"Well done!"}
    },
    {
     "id":"mca2-chat",
     "kind":"chat",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"mca2-chat","turns":[{"fox":{"it":"Ciao! Andiamo al bar? Lì posso fumare?","en":"Hi! Shall we go to the café? Can I smoke there?"},"pick":{"before":"No, al bar non si ","after":" fumare.","words":[{"it":"può"},{"it":"puoi","why":"With «si» we use può."},{"it":"possono","why":"With «si» we use può."}],"en":"No, you can't smoke in a café."}},{"fox":{"it":"Peccato! Il mio amico cowboy fuma sempre.","en":"Shame! My cowboy friend always smokes."},"pick":{"before":"Ma il fumo fa ","after":" alla salute!","words":[{"it":"male"},{"it":"bene","why":"Smoking isn't good for you!"},{"it":"bello","why":"Bello = beautiful."}],"en":"But smoking is bad for your health!"}},{"fox":{"it":"Hai ragione. Allora, che cosa prendiamo al bar?","en":"You're right. So, what shall we have at the café?"},"pick":{"before":"Due ","after":", per favore!","words":[{"it":"caffè"},{"it":"sigarette","why":"No smoking at the café!"},{"it":"cavalli","why":"Cavalli = horses."}],"en":"Two coffees, please!"}}],"end":{"it":"Due caffè, niente fumo. Perfetto!","en":"Two coffees, no smoke. Perfect!"}}
    }
   ],
   "makeItYours":{
    "prompt":"Secondo te, la pubblicità di oggi usa ancora trucchi? Racconta un esempio.",
    "en":"Do you think today's advertising still uses tricks? Give an example.",
    "hints":["Describe an advert or an influencer you have seen. Use the passato prossimo for what happened and the imperfetto for what it showed.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Dove","it":"su Instagram","en":"on Instagram"},
     {"group":"Dove","it":"in televisione","en":"on television"},
     {"group":"Dove","it":"su un cartellone","en":"on a billboard"},
     {"group":"Chi","it":"un influencer","en":"an influencer"},
     {"group":"Chi","it":"un attore famoso","en":"a famous actor"},
     {"group":"Il trucco","it":"sembrava","en":"it seemed"},
     {"group":"Il trucco","it":"prometteva","en":"it promised"},
     {"group":"Il trucco","it":"in realtà","en":"actually"}
    ],
    "frames":[
     {"it":"Ho visto una pubblicità ___.","en":"I saw an advert …","options":[["su Instagram","in televisione","su un cartellone"]]},
     {"it":"C'era ___.","en":"There was …","options":[["un influencer","un attore famoso","una famiglia felice"]]},
     {"it":"La pubblicità prometteva ___.","en":"The advert promised …","options":[["la felicità","la bellezza","la libertà"]]},
     {"it":"In realtà ___.","en":"Actually …","options":[["era solo un prodotto","costava troppo","non funzionava"]]}
    ],
    "starter":"Ho visto una pubblicità…",
    "minWords":20,
    "lessonWords":["pubblicità","trucco","prometteva","sembrava","influencer","realtà","prodotto","visto"],
    "example":"Ho visto una pubblicità su Instagram. C'era un influencer in una bella casa. La pubblicità prometteva la felicità. In realtà era solo un prodotto per i capelli.",
    "speaking":{
     "prompt":"Racconta la pubblicità a voce.",
     "en":"Tell us about the advert out loud."
    },
    "blocks":[
     {"type":"words","id":"mca2-words"},
     {"type":"exercise","ex":{"id":"mca2-y-build","kind":"build","en":"Advertising sold a story.","tiles":["La","pubblicità","ha","venduto","una","storia"],"extra":["è"],"tags":["vocab:pubblicità"],"hint":"La pubblicità…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Il sondaggio dei medici",
    "titleEn":"The doctors' survey",
    "fact":"«Più medici fumano Camel di qualsiasi altra sigaretta.» Lo slogan citava un sondaggio tra 113.597 medici. Ma, secondo gli storici, molti medici erano stati intervistati subito dopo aver ricevuto sigarette Camel in regalo.",
    "factEn":"'More doctors smoke Camels than any other cigarette.' The slogan cited a survey of 113,597 doctors. But, according to historians, many doctors had been interviewed right after being given free Camel cigarettes.",
    "imageId":"mc-camel",
    "sourceIds":["gardner-brandt"],
    "kind":"quote",
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"New York",
    "era":"1929 – 1964"
   },
   "images":[
    {
     "id":"mc-main",
     "src":"images/mc-luckystrike-1929.avif",
     "title":"Lucky Strike 'prejudice' ad from Theatre Magazine, December 1929.png",
     "creator":"The American Tobacco Co. (Theatre Magazine, 1929)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lucky_Strike_%27prejudice%27_ad_from_Theatre_Magazine,_December_1929.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1929 Lucky Strike advert: a fist breaking a chain, with the words 'An ancient prejudice has been removed'",
     "caption":"A Lucky Strike advert, 1929.",
     "ratio":1.5262321144674087
    },
    {
     "id":"mc-ad",
     "src":"images/mc-chesterfield-1923.avif",
     "title":"Chesterfield ad 1923-03.png",
     "creator":"Liggett & Myers Tobacco Co.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Chesterfield_ad_1923-03.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1923 Chesterfield advert: a smiling man with a cigarette",
     "caption":"A Chesterfield advert, 1923.",
     "ratio":0.81125
    },
    {
     "id":"mc-cowboy",
     "src":"images/mc-monument-valley.avif",
     "title":"00 5891 Monument Valley. - Navajo Indian Reservation.jpg",
     "creator":"W. Bulach",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:00_5891_Monument_Valley._-_Navajo_Indian_Reservation.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Red rocks of Monument Valley with horses in a corral",
     "caption":"Monument Valley: the West of the cowboy adverts.",
     "ratio":1.500682128240109
    },
    {
     "id":"mc-sign",
     "src":"images/mc-vietato-fumare.avif",
     "title":"Monza-vietato-fumare-in-stazione.jpg",
     "creator":"Albertomos",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Monza-vietato-fumare-in-stazione.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"A round sign: Vietato fumare nella stazione",
     "caption":"«Vietato fumare»: Monza station.",
     "ratio":1.1648590021691974
    },
    {
     "id":"mc-camel",
     "src":"images/mc-camel-doctors.avif",
     "title":"More Doctors Smoke Camels.jpg",
     "creator":"Internet Archive Book Images (Ladies' Home Journal, 1948)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:More_Doctors_Smoke_Camels.jpg",
     "license":"No known copyright restrictions",
     "licenseUrl":"https://www.flickr.com/commons/usage/",
     "modified":false,
     "alt":"A 1948 Camel advert: a smiling man in a green circle, a pack of Camels, and the slogan 'More doctors smoke Camels than any other cigarette'",
     "caption":"A Camel advert, 1948.",
     "ratio":2.1792
    }
   ],
   "sources":[
    {
     "id":"history-doctors",
     "label":"History.com, «When Cigarette Companies Used Doctors to Push Smoking»",
     "url":"https://www.history.com/articles/cigarette-ads-doctors-smoking-endorsement",
     "note":"R.J. Reynolds launched 'More doctors smoke Camels than any other cigarette' in 1946; doctors were given free cartons of Camels and then asked which brand they smoked. The 1964 Surgeon General's report concluded that smoking causes lung cancer."
    },
    {
     "id":"historytoday-bernays",
     "label":"History Today, «Edward Bernays: The Original Influencer»",
     "url":"https://www.historytoday.com/miscellanies/original-influencer",
     "note":"31 March 1929, Easter Sunday, Fifth Avenue, New York: ten young women smoked during the Easter Parade, organised through Edward Bernays for the American Tobacco Company; newspapers called the cigarettes 'torches of freedom'."
    },
    {
     "id":"wiki-marlboro",
     "label":"Wikipedia, «Marlboro Man»",
     "url":"https://en.wikipedia.org/wiki/Marlboro_Man",
     "note":"Marlboro was introduced by Philip Morris in 1924 as a women's cigarette ('Mild as May'); Leo Burnett conceived the Marlboro Man in 1954; several men who appeared in the ads died of smoking-related diseases."
    },
    {
     "id":"tcl-italy-1962",
     "label":"Tobacco Control Laws, «Italy: Law No. 165 of April 10, 1962»",
     "url":"https://www.tobaccocontrollaws.org/laws/law-165-of-1962-italy",
     "note":"Italian Law 165 of 10 April 1962 prohibits advertising of tobacco products."
    },
    {
     "id":"gardner-brandt",
     "label":"Gardner & Brandt, «The Doctors' Choice Is America's Choice», American Journal of Public Health, 2006",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC1470496"
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/sigarette@A1",
   "lessonKey":"marketing/sigarette",
   "level":"A1",
   "minutes":15,
   "title":"Le sigarette e la pubblicità",
   "titleEn":"Cigarettes and Advertising",
   "plainKickers":true,
   "labels":{
    "hook":"Fumo e pubblicità",
    "practice1":"Pattern",
    "practice2":"Ripasso: il fumo"
   },
   "hook":{
    "imageId":"mc-main",
    "question":"Una volta, i medici fanno pubblicità alle sigarette?",
    "en":"Once upon a time, did doctors advertise cigarettes?",
    "prediction":{
     "options":[{"it":"Sì, è vero","en":"Yes, it's true"},{"it":"No, mai","en":"No, never"},{"it":"Solo in Italia","en":"Only in Italy"}],
     "answer":"Yes: in the 1940s doctors appeared in cigarette adverts in the United States."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di fumo, di pubblicità e di tre trucchi molto furbi.",
     "en":"Hi! Today we talk about smoking, advertising and three very clever tricks."
    },
    "warmup":[
     {"it":"la sigaretta","en":"cigarette"},
     {"it":"il fumo","en":"smoke, smoking"},
     {"it":"il medico","en":"doctor"},
     {"it":"la marca","en":"brand"},
     {"it":"vietato","en":"forbidden"}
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
     "text":"Your turn: this time the advert works for health, not for smoke."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the advert slogan from our first question, and the trick behind it."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il medico",
     "title":"Il medico fuma",
     "titleEn":"The doctor smokes",
     "blocks":[{"type":"image","imageId":"mc-ad","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"Oggi sappiamo che fumare fa male.","en":"Today we know that smoking is bad for you."},{"id":"a2","it":"Ma cento anni fa tante persone fumano: al bar, in treno, anche in ospedale!","en":"But a hundred years ago lots of people smoke: in bars, on trains, even in hospital!"},{"id":"a3","it":"E la pubblicità dice: la sigaretta è bella e moderna.","en":"And advertising says: the cigarette is beautiful and modern."}]},{"type":"p","sentences":[{"id":"b1","it":"Nel 1946 una marca di sigarette, Camel, ha un'idea.","en":"In 1946 a cigarette brand, Camel, has an idea."},{"id":"b2","it":"Lo slogan dice: «Più medici fumano Camel».","en":"The slogan says: \"More doctors smoke Camels\"."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes: in the 1940s doctors really appeared in cigarette adverts."}},{"type":"p","sentences":[{"id":"b3","it":"Ma come lo sa?","en":"But how does it know?"}]},{"type":"finish","id":"mca1-f1","before":"Prima la Camel ","after":" le sigarette ai medici. Poi chiede: che sigarette fumate?","en":"First Camel gives the cigarettes to the doctors. Then it asks: which cigarettes do you smoke?","options":["regala","vende","mangia"],"answer":"regala"},{"type":"p","sentences":[{"id":"b4","it":"Il medico ha il camice bianco. La gente pensa: se fuma il medico, non è pericoloso.","en":"The doctor wears a white coat. People think: if the doctor smokes, it isn't dangerous."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la sfilata",
     "title":"Le fiaccole della libertà",
     "titleEn":"Torches of freedom",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Ora andiamo a New York, nel 1929.","en":"Now let's go to New York, in 1929."},{"id":"c2","it":"In quegli anni le donne fumano poco, e per strada quasi mai.","en":"In those years women smoke little, and almost never in the street."},{"id":"c3","it":"Un'azienda di sigarette vuole vendere anche alle donne. Chiede aiuto a un esperto, Edward Bernays.","en":"A cigarette company wants to sell to women too. It asks an expert, Edward Bernays, for help."}]},{"type":"p","sentences":[{"id":"d1","it":"Il giorno di Pasqua c'è una grande sfilata per strada.","en":"On Easter Sunday there's a big parade in the street."},{"id":"d2","it":"Dieci ragazze camminano e fumano davanti a tutti!","en":"Ten young women walk and smoke in front of everyone!"}]},{"type":"finish","id":"mca1-f2","before":"I giornali scrivono: sono «fiaccole della ","after":"».","en":"The newspapers write: they are \"torches of freedom\".","options":["libertà","pizza","scuola"],"answer":"libertà"},{"type":"p","sentences":[{"id":"d4","it":"Ma nessuno sa una cosa: è una pubblicità!","en":"But nobody knows one thing: it's an advert!"}]},{"type":"fox","line":{"expression":"curious","text":"Ten young women, one parade, and the newspapers did the advertising for free."}},{"type":"useful","id":"mca1-u1","it":"Qui non si può fumare.","en":"You can't smoke here.","when":"On signs, or when someone lights up indoors.","note":"«Si può…?» = Is it allowed to…? «Si può fumare qui?»"}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il cowboy",
     "title":"Il cowboy",
     "titleEn":"The cowboy",
     "blocks":[{"type":"p","sentences":[{"id":"e1","it":"Nel 1924 nasce Marlboro: è una sigaretta per le donne.","en":"In 1924 Marlboro is born: it's a cigarette for women."},{"id":"e2","it":"Lo slogan dice: «Delicata come maggio».","en":"The slogan says: \"Mild as May\"."},{"id":"e3","it":"Ma nel 1954 la marca vuole vendere agli uomini. Che cosa cambia?","en":"But in 1954 the brand wants to sell to men. What changes?"}]},{"type":"p","sentences":[{"id":"e4","it":"Arriva il cowboy di Marlboro: forte, libero, a cavallo. Le vendite crescono tantissimo!","en":"The Marlboro Man arrives: strong, free, on horseback. Sales grow enormously!"}]},{"type":"hotspots","id":"mca2-west","imageId":"mc-cowboy","prompt":"Questo è il West del cowboy. Tocca 1, 2 e 3.","en":"This is the cowboy's West. Tap 1, 2 and 3.","spots":[{"id":"cielo","x":72,"y":14,"it":"il cielo","en":"the sky"},{"id":"rocce","x":24,"y":30,"it":"le rocce","en":"the rocks"},{"id":"cavallo","x":52,"y":64,"it":"il cavallo","en":"the horse"}]},{"type":"p","sentences":[{"id":"f1","it":"Ma la verità è diversa. Alcuni attori del cowboy si ammalano per colpa del fumo.","en":"But the truth is different. Some of the cowboy actors fall ill because of smoking."},{"id":"f2","it":"Nel 1964 un grande studio americano dice: il fumo causa il cancro.","en":"In 1964 a big American study says: smoking causes cancer."},{"id":"f3","it":"E l'Italia?","en":"And Italy?"}]},{"type":"finish","id":"mca1-f3","before":"Qui una legge vieta la pubblicità delle sigarette già nel ","after":"!","en":"Here a law bans cigarette advertising as early as 1962!","options":["1962","1999","2020"],"answer":"1962"},{"type":"image","imageId":"mc-sign","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"f4","it":"Oggi in Europa non vedi più pubblicità di sigarette.","en":"Today in Europe you don't see cigarette adverts any more."}]},{"type":"fox","line":{"expression":"wink","text":"A white coat, a parade and a cowboy: three tricks to sell the same smoke."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"fa male",
     "en":"is bad for you"
    },
    {
     "it":"per colpa del fumo",
     "en":"because of smoking"
    },
    {
     "it":"davanti a tutti",
     "en":"in front of everyone"
    },
    {
     "it":"non si può fumare",
     "en":"you can't smoke"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g03",
    "title":"Fumo, fumi, fuma: i verbi in -are",
    "titleEn":"I smoke, you smoke: -are verbs",
    "slides":[
     {"tab":"1","title":"Verbs in -are","sub":"fumare = to smoke","columns":[{"head":"fumare","accent":true,"rows":[{"left":"io","it":"fum{o}"},{"left":"tu","it":"fum{i}"},{"left":"lui/lei","it":"fum{a}"},{"left":"noi","it":"fum{iamo}"},{"left":"voi","it":"fum{ate}"},{"left":"loro","it":"fum{ano}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"mca1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g03"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"mca1-pic",
     "kind":"pickimg",
     "tags":["vocab:sigaretta","vocab:medico"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la sigaretta","en":"the cigarette","options":[{"pic":"🚬","ok":true,"label":"cigarette"},{"pic":"🍕","label":"pizza"},{"pic":"✏️","label":"pencil"},{"pic":"🔑","label":"key"}]},{"it":"il cavallo","en":"the horse","options":[{"pic":"🐎","ok":true,"label":"horse"},{"pic":"🐄","label":"cow"},{"pic":"🐕","label":"dog"},{"pic":"🐑","label":"sheep"}]},{"it":"il giornale","en":"the newspaper","options":[{"pic":"📰","ok":true,"label":"newspaper"},{"pic":"📺","label":"television"},{"pic":"📻","label":"radio"},{"pic":"✉️","label":"letter"}]}]
    },
    {
     "id":"mca1-odd",
     "kind":"odd",
     "tags":["vocab:fumo"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non va con le altre?",
     "en":"Which word doesn't belong?",
     "odd":3,
     "items":[{"it":"la sigaretta","en":"the cigarette","pic":"🚬"},{"it":"il fumo","en":"the smoke","pic":"💨"},{"it":"l'accendino","en":"the lighter","pic":"🔥"},{"it":"la mela","en":"the apple","pic":"🍎"}],
     "why":{"it":"La mela non c'entra con il fumo: le altre parole sì.","en":"The apple has nothing to do with smoking: the other words do."}
    },
    {
     "id":"mca1-gaps",
     "kind":"gaps",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa la storia.",
     "en":"Complete the story.",
     "text":"Nel 1946 la Camel ___ le sigarette ai medici. Nel 1929 dieci ___ fumano per strada. Nel 1954 arriva il ___. In Italia la pubblicità delle sigarette è ___ dal 1962.",
     "answers":[["regala"],["ragazze"],["cowboy"],["vietata"]],
     "extra":["vende","medici"],
     "done":{"it":"Perfetto: tre trucchi e una legge.","en":"Perfect: three tricks and a law."}
    },
    {
     "id":"mca1-sort",
     "kind":"sort",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"mca1-sort","title":{"it":"Pubblicità o verità?","en":"Advert or truth?"},"prompt":"Metti ogni frase nel gruppo giusto.","en":"Put each sentence in the right group.","bins":[{"id":"pub","it":"La pubblicità dice","en":"The advert says"},{"id":"ver","it":"La verità","en":"The truth"}],"items":[{"it":"Fumare è moderno.","en":"Smoking is modern.","bin":"pub","why":{"it":"È un'idea della pubblicità.","en":"It's an idea from advertising."}},{"it":"Il fumo causa il cancro.","en":"Smoking causes cancer.","bin":"ver","why":{"it":"Lo dice lo studio del 1964.","en":"The 1964 study says so."}},{"it":"Più medici fumano Camel.","en":"More doctors smoke Camels.","bin":"pub","why":{"it":"È lo slogan del 1946.","en":"It's the 1946 slogan."}},{"it":"La Camel regala le sigarette ai medici.","en":"Camel gives cigarettes to the doctors.","bin":"ver","why":{"it":"È il trucco dietro lo slogan.","en":"It's the trick behind the slogan."}},{"it":"Il cowboy è forte e libero.","en":"The cowboy is strong and free.","bin":"pub","why":{"it":"È l'immagine della pubblicità.","en":"It's the advert's image."}},{"it":"Alcuni attori si ammalano.","en":"Some actors fall ill.","bin":"ver","why":{"it":"Per colpa del fumo.","en":"Because of smoking."}}]}
    },
    {
     "id":"mca1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Giulia e rispondi alle domande.",
     "en":"Listen to Giulia and answer the questions.",
     "lines":["Mi chiamo Giulia. Mio nonno fuma da cinquant'anni.","Oggi va dal medico.","Il medico dice: basta sigarette! E il nonno smette."],
     "questions":[{"q":{"it":"Chi fuma?","en":"Who smokes?"},"opts":[{"it":"il nonno","en":"the grandfather","ok":true},{"it":"la nonna","en":"the grandmother"},{"it":"Giulia","en":"Giulia"}]},{"q":{"it":"Dove va oggi il nonno?","en":"Where does the grandfather go today?"},"opts":[{"it":"dal medico","en":"to the doctor","ok":true},{"it":"al bar","en":"to the bar"},{"it":"al cinema","en":"to the cinema"}]}],
     "done":{"it":"Bravo!","en":"Well done!"}
    },
    {
     "id":"mca1-chat",
     "kind":"chat",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"mca1-chat","turns":[{"fox":{"it":"Ciao! Andiamo al bar? Lì posso fumare?","en":"Hi! Shall we go to the café? Can I smoke there?"},"pick":{"before":"No, al bar non si ","after":" fumare.","words":[{"it":"può"},{"it":"puoi","why":"With «si» we use può."},{"it":"possono","why":"With «si» we use può."}],"en":"No, you can't smoke in a café."}},{"fox":{"it":"Peccato! Il mio amico cowboy fuma sempre.","en":"Shame! My cowboy friend always smokes."},"pick":{"before":"Ma il fumo fa ","after":" alla salute!","words":[{"it":"male"},{"it":"bene","why":"Smoking isn't good for you!"},{"it":"bello","why":"Bello = beautiful."}],"en":"But smoking is bad for your health!"}},{"fox":{"it":"Hai ragione. Allora, che cosa prendiamo al bar?","en":"You're right. So, what shall we have at the café?"},"pick":{"before":"Due ","after":", per favore!","words":[{"it":"caffè"},{"it":"sigarette","why":"No smoking at the café!"},{"it":"cavalli","why":"Cavalli = horses."}],"en":"Two coffees, please!"}}],"end":{"it":"Due caffè, niente fumo. Perfetto!","en":"Two coffees, no smoke. Perfect!"}}
    }
   ],
   "makeItYours":{
    "prompt":"Crea una pubblicità contro il fumo!",
    "en":"Create an anti-smoking advert!",
    "hints":["Say what smoking does, how you feel without it, and write a slogan.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Il fumo","it":"fa male","en":"is bad for you"},
     {"group":"Il fumo","it":"costa tanto","en":"costs a lot"},
     {"group":"Il fumo","it":"puzza","en":"stinks"},
     {"group":"Senza sigarette","it":"libero","en":"free"},
     {"group":"Senza sigarette","it":"forte","en":"strong"},
     {"group":"Senza sigarette","it":"felice","en":"happy"},
     {"group":"Lo slogan","it":"respira","en":"breathe"},
     {"group":"Lo slogan","it":"la salute","en":"health"}
    ],
    "frames":[
     {"it":"Il fumo ___.","en":"Smoking …","options":[["fa male","costa tanto","puzza"]]},
     {"it":"Senza sigarette sei ___.","en":"Without cigarettes you are …","options":[["libero","forte","felice"]]},
     {"it":"Lo slogan è: «___»","en":"The slogan is: \"…\"","options":[["Respira libero!","La salute è bella!","Più forte senza fumo!"]]}
    ],
    "starter":"Il fumo fa male…",
    "minWords":10,
    "lessonWords":["fumo","sigarette","male","libero","forte","salute","slogan","pubblicità"],
    "example":"Il fumo fa male e costa tanto. Senza sigarette sei libero e forte. Lo slogan è: «Respira libero!»",
    "speaking":{
     "prompt":"Presenta la tua pubblicità a voce.",
     "en":"Present your advert out loud."
    },
    "blocks":[
     {"type":"words","id":"mca1-words"},
     {"type":"exercise","ex":{"id":"mca1-y-build","kind":"build","en":"Smoking is bad for you.","tiles":["Il","fumo","fa","male"],"extra":["bene"],"tags":["vocab:fumo"],"hint":"Il fumo…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Il sondaggio dei medici",
    "titleEn":"The doctors' survey",
    "fact":"«Più medici fumano Camel di qualsiasi altra sigaretta.» Ma, secondo gli storici, molti medici hanno ricevuto sigarette Camel in regalo prima di rispondere.",
    "factEn":"'More doctors smoke Camels than any other cigarette.' But, according to historians, many doctors were given free Camel cigarettes before they answered.",
    "imageId":"mc-camel",
    "sourceIds":["gardner-brandt"],
    "kind":"quote",
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"New York",
    "era":"1929 – 1964"
   },
   "images":[
    {
     "id":"mc-main",
     "src":"images/mc-luckystrike-1929.avif",
     "title":"Lucky Strike 'prejudice' ad from Theatre Magazine, December 1929.png",
     "creator":"The American Tobacco Co. (Theatre Magazine, 1929)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Lucky_Strike_%27prejudice%27_ad_from_Theatre_Magazine,_December_1929.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1929 Lucky Strike advert: a fist breaking a chain, with the words 'An ancient prejudice has been removed'",
     "caption":"A Lucky Strike advert, 1929.",
     "ratio":1.5262321144674087
    },
    {
     "id":"mc-ad",
     "src":"images/mc-chesterfield-1923.avif",
     "title":"Chesterfield ad 1923-03.png",
     "creator":"Liggett & Myers Tobacco Co.",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Chesterfield_ad_1923-03.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1923 Chesterfield advert: a smiling man with a cigarette",
     "caption":"A Chesterfield advert, 1923.",
     "ratio":0.81125
    },
    {
     "id":"mc-cowboy",
     "src":"images/mc-monument-valley.avif",
     "title":"00 5891 Monument Valley. - Navajo Indian Reservation.jpg",
     "creator":"W. Bulach",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:00_5891_Monument_Valley._-_Navajo_Indian_Reservation.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Red rocks of Monument Valley with horses in a corral",
     "caption":"Monument Valley: the West of the cowboy adverts.",
     "ratio":1.500682128240109
    },
    {
     "id":"mc-sign",
     "src":"images/mc-vietato-fumare.avif",
     "title":"Monza-vietato-fumare-in-stazione.jpg",
     "creator":"Albertomos",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Monza-vietato-fumare-in-stazione.jpg",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"A round sign: Vietato fumare nella stazione",
     "caption":"«Vietato fumare»: Monza station.",
     "ratio":1.1648590021691974
    },
    {
     "id":"mc-camel",
     "src":"images/mc-camel-doctors.avif",
     "title":"More Doctors Smoke Camels.jpg",
     "creator":"Internet Archive Book Images (Ladies' Home Journal, 1948)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:More_Doctors_Smoke_Camels.jpg",
     "license":"No known copyright restrictions",
     "licenseUrl":"https://www.flickr.com/commons/usage/",
     "modified":false,
     "alt":"A 1948 Camel advert: a smiling man in a green circle, a pack of Camels, and the slogan 'More doctors smoke Camels than any other cigarette'",
     "caption":"A Camel advert, 1948.",
     "ratio":2.1792
    }
   ],
   "sources":[
    {
     "id":"history-doctors",
     "label":"History.com, «When Cigarette Companies Used Doctors to Push Smoking»",
     "url":"https://www.history.com/articles/cigarette-ads-doctors-smoking-endorsement",
     "note":"R.J. Reynolds launched 'More doctors smoke Camels than any other cigarette' in 1946; doctors were given free cartons of Camels and then asked which brand they smoked. The 1964 Surgeon General's report concluded that smoking causes lung cancer."
    },
    {
     "id":"historytoday-bernays",
     "label":"History Today, «Edward Bernays: The Original Influencer»",
     "url":"https://www.historytoday.com/miscellanies/original-influencer",
     "note":"31 March 1929, Easter Sunday, Fifth Avenue, New York: ten young women smoked during the Easter Parade, organised through Edward Bernays for the American Tobacco Company; newspapers called the cigarettes 'torches of freedom'."
    },
    {
     "id":"wiki-marlboro",
     "label":"Wikipedia, «Marlboro Man»",
     "url":"https://en.wikipedia.org/wiki/Marlboro_Man",
     "note":"Marlboro was introduced by Philip Morris in 1924 as a women's cigarette ('Mild as May'); Leo Burnett conceived the Marlboro Man in 1954; several men who appeared in the ads died of smoking-related diseases."
    },
    {
     "id":"tcl-italy-1962",
     "label":"Tobacco Control Laws, «Italy: Law No. 165 of April 10, 1962»",
     "url":"https://www.tobaccocontrollaws.org/laws/law-165-of-1962-italy",
     "note":"Italian Law 165 of 10 April 1962 prohibits advertising of tobacco products."
    },
    {
     "id":"gardner-brandt",
     "label":"Gardner & Brandt, «The Doctors' Choice Is America's Choice», American Journal of Public Health, 2006",
     "url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC1470496"
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "coca-cola":{
  "journey":{
   "id":"marketing/coca-cola@A2",
   "lessonKey":"marketing/coca-cola",
   "level":"A2",
   "minutes":20,
   "title":"Coca-Cola e il Babbo Natale moderno",
   "titleEn":"Coca-Cola and the Modern Father Christmas",
   "plainKickers":true,
   "labels":{
    "hook":"Babbo Natale e la Coca-Cola",
    "practice1":"Pattern",
    "practice2":"Ripasso: Babbo Natale"
   },
   "hook":{
    "imageId":"cc-bottle",
    "question":"Secondo te, Babbo Natale era già vestito di rosso prima della Coca-Cola?",
    "en":"Do you think Father Christmas was already dressed in red before Coca-Cola?",
    "prediction":{
     "options":[{"it":"Sì, già prima","en":"Yes, already before"},{"it":"No, era sempre verde","en":"No, he was always green"},{"it":"Solo in Italia","en":"Only in Italy"}],
     "answer":"Yes: Father Christmas wore red decades before the Coca-Cola ads, in Thomas Nast's colour drawings and on many postcards."
    },
    "intro":{
     "it":"Ciao! Oggi scopriamo come una bibita estiva ha trovato un amico per l'inverno: un signore con la barba bianca.",
     "en":"Hi! Today we find out how a summer drink found a friend for winter: a gentleman with a white beard."
    },
    "warmup":[
     {"it":"la bibita","en":"soft drink"},
     {"it":"l'inverno","en":"winter"},
     {"it":"la barba","en":"beard"},
     {"it":"il regalo","en":"present"},
     {"it":"la bottiglia","en":"bottle"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Father Christmas left a pattern in the story. Let's unwrap it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: describe your own Father Christmas."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the painter who looked in the mirror."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'inverno",
     "title":"Una bibita per l'estate",
     "titleEn":"A Drink for Summer",
     "blocks":[{"type":"image","imageId":"cc-bottle","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"Negli anni Venti la Coca-Cola era già famosa in tutti gli Stati Uniti.","en":"In the 1920s Coca-Cola was already famous all over the United States."},{"id":"a2","it":"La gente la beveva al bar, al cinema e allo stadio, e d'estate le bottiglie sparivano in un attimo.","en":"People drank it at the bar, at the cinema and at the stadium, and in summer the bottles vanished in a flash."},{"id":"a3","it":"Ma c'era un problema che preoccupava molto l'azienda di Atlanta: d'inverno le vendite crollavano.","en":"But there was a problem that really worried the Atlanta company: in winter sales collapsed."}]},{"type":"seasons","id":"cca2-seasons","prompt":"Quando si beve più Coca-Cola? Tocca le stagioni.","en":"When do people drink more Coca-Cola? Tap the seasons.","seasons":[{"key":"primavera","it":"la primavera","en":"spring","pic":"🌸","n":5,"say":{"it":"In primavera la gente beve un po' di Coca-Cola.","en":"In spring people drink a bit of Coca-Cola."}},{"key":"estate","it":"l'estate","en":"summer","pic":"☀️","n":10,"say":{"it":"D'estate la gente beve tanta Coca-Cola.","en":"In summer people drink lots of Coca-Cola."}},{"key":"autunno","it":"l'autunno","en":"autumn","pic":"🍂","n":4,"say":{"it":"In autunno la gente beve meno Coca-Cola.","en":"In autumn people drink less Coca-Cola."}},{"key":"inverno","it":"l'inverno","en":"winter","pic":"❄️","n":1,"say":{"it":"D'inverno la gente beve poca Coca-Cola.","en":"In winter people drink very little Coca-Cola."}}],"done":{"it":"D'estate tante bottiglie, d'inverno quasi niente.","en":"Lots of bottles in summer, almost nothing in winter."}},{"type":"p","sentences":[{"id":"a4","it":"Del resto, chi ha voglia di una bibita ghiacciata quando fuori nevica?","en":"After all, who feels like an ice-cold drink when it's snowing outside?"},{"id":"a5","it":"Per molti americani la Coca-Cola era una cosa da giornate calde, come il gelato o la spiaggia.","en":"For many Americans Coca-Cola was a thing for hot days, like ice cream or the beach."},{"id":"a6","it":"A dicembre si beveva caffè, tè o cioccolata calda.","en":"In December people drank coffee, tea or hot chocolate."}]},{"type":"p","sentences":[{"id":"a7","it":"Nel 1922 l'azienda ha provato a far cambiare idea alla gente con uno slogan: «La sete non ha stagione».","en":"In 1922 the company tried to change people's minds with a slogan: 'Thirst knows no season'."},{"id":"a8","it":"Nelle pubblicità c'erano sciatori sorridenti, con una bottiglia in mano in mezzo alla neve.","en":"In the adverts there were smiling skiers, with a bottle in their hand in the middle of the snow."},{"id":"a9","it":"Ma uno slogan da solo non bastava.","en":"But a slogan on its own wasn't enough."},{"id":"a10","it":"Serviva un amico per l'inverno: un personaggio che tutti conoscevano, che tutti amavano e che arrivava proprio nella stagione fredda.","en":"It needed a friend for winter: a character everyone knew, everyone loved, and who arrived right in the cold season."}]},{"type":"p","sentences":[{"id":"a11","it":"I pubblicitari non hanno dovuto cercare a lungo.","en":"The ad men didn't have to search for long."},{"id":"a12","it":"Chi arriva quando fa più freddo, con la barba bianca e un sacco pieno di regali?","en":"Who arrives when it's coldest, with a white beard and a sack full of presents?"},{"id":"a13","it":"Babbo Natale, naturalmente.","en":"Father Christmas, of course."},{"id":"a14","it":"Alla fine degli anni Venti era già comparso in qualche pubblicità della Coca-Cola, ma era un Babbo Natale serio, quasi severo.","en":"By the end of the 1920s he had already appeared in a few Coca-Cola adverts, but he was a serious, almost stern Father Christmas."},{"id":"a15","it":"E poi, com'era davvero Babbo Natale in quegli anni?","en":"And anyway, what was Father Christmas really like in those years?"},{"id":"a16","it":"Non sempre come lo immaginiamo noi.","en":"Not always the way we picture him."}]},{"type":"useful","id":"cca2-u-sete","it":"Che sete! Prendiamo qualcosa da bere?","en":"I'm so thirsty! Shall we get something to drink?","when":"When you're thirsty and out with friends.","note":"«Che sete!» = I'm so thirsty! «Prendiamo…?» = shall we get…?"},{"type":"fox","line":{"expression":"wink","text":"A cold drink in a snowstorm is a hard sell. Unless someone with a white beard does the selling."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · prima della Coca-Cola",
     "title":"Tanti Babbi Natale",
     "titleEn":"Lots of Father Christmases",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Per scoprirlo, facciamo un salto indietro nell'Ottocento.","en":"To find out, let's jump back to the nineteenth century."},{"id":"b2","it":"Allora non c'era un solo Babbo Natale, ma tanti.","en":"Back then there wasn't just one Father Christmas, but lots."},{"id":"b3","it":"Alcuni erano alti e magri, con una faccia seria; altri erano piccoli come un elfo, perfetti per scendere dal camino.","en":"Some were tall and thin, with a serious face; others were as small as an elf, perfect for coming down the chimney."},{"id":"b4","it":"Portavano giacche marroni, verdi o blu, a volte perfino a stelle e strisce.","en":"They wore brown, green or blue jackets, sometimes even stars and stripes."}]},{"type":"p","sentences":[{"id":"b5","it":"Molte idee venivano da una poesia americana del 1822, «Una visita di San Nicola».","en":"Many ideas came from an American poem of 1822, 'A Visit from St. Nicholas'."},{"id":"b6","it":"Lì il santo è un vecchietto allegro e grassottello, che arriva di notte su una slitta tirata da otto piccole renne e lascia i regali ai bambini.","en":"There the saint is a cheerful, chubby little old man, who arrives at night on a sleigh pulled by eight tiny reindeer and leaves presents for the children."}]},{"type":"p","sentences":[{"id":"b7","it":"Poi è arrivato Thomas Nast, un disegnatore di un famoso giornale americano.","en":"Then along came Thomas Nast, an illustrator for a famous American magazine."},{"id":"b8","it":"Per più di vent'anni ha disegnato Babbo Natale ogni dicembre, e gli ha dato tante cose che conosciamo ancora oggi: il laboratorio dei giocattoli, il libro dei bambini buoni e cattivi, la casa al Polo Nord.","en":"For more than twenty years he drew Father Christmas every December, and gave him lots of things we still know today: the toy workshop, the book of good and naughty children, the home at the North Pole."},{"id":"b9","it":"Nel suo disegno più famoso, del 1881, Babbo Natale è grasso e allegro, con la pipa e un sacco di giocattoli.","en":"In his most famous drawing, from 1881, Father Christmas is fat and jolly, with a pipe and a sack of toys."},{"id":"b10","it":"Nei disegni a colori di Nast porta già un vestito rosso, e all'inizio del Novecento il rosso con il bordo bianco era ormai su cartoline, riviste e vetrine.","en":"In Nast's colour drawings he already wears a red suit, and by the early twentieth century red with a white trim was on postcards, magazines and shop windows."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Santa was wearing red decades before the Coca-Cola ads."}},{"type":"hotspots","id":"cca2-nast","imageId":"cc-nast","prompt":"Ecco il Babbo Natale di Nast. Tocca 1, 2, 3 e 4.","en":"Here is Nast's Father Christmas. Tap 1, 2, 3 and 4.","spots":[{"id":"barba","x":50,"y":37,"it":"la barba","en":"the beard"},{"id":"pipa","x":15,"y":42,"it":"la pipa","en":"the pipe"},{"id":"cappello","x":62,"y":12,"it":"il cappello","en":"the hat"},{"id":"bambola","x":52,"y":58,"it":"la bambola","en":"the doll"}]},{"type":"p","sentences":[{"id":"b11","it":"Quindi il rosso non è un'invenzione della Coca-Cola.","en":"So red isn't a Coca-Cola invention."},{"id":"b12","it":"Però ogni artista disegnava Babbo Natale a modo suo, e l'azienda voleva un Babbo Natale solo, sempre uguale: il suo.","en":"But every artist drew Father Christmas in his own way, and the company wanted just one Father Christmas, always the same: its own."},{"id":"b13","it":"Nel 1931 l'agenzia pubblicitaria della Coca-Cola ha chiamato un pittore di Chicago, Haddon Sundblom.","en":"In 1931 Coca-Cola's advertising agency called a painter from Chicago, Haddon Sundblom."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il pittore",
     "title":"Il modello allegro",
     "titleEn":"The Cheerful Model",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Sundblom ha riletto la poesia del 1822 e ha deciso: il suo Babbo Natale doveva essere proprio così, grassottello, simpatico, uno che ride con tutta la pancia.","en":"Sundblom reread the 1822 poem and decided: his Father Christmas had to be exactly like that, chubby, friendly, someone who laughs with his whole belly."},{"id":"c2","it":"Non un uomo vestito da Babbo Natale, ma Babbo Natale in persona.","en":"Not a man dressed up as Father Christmas, but Father Christmas himself."},{"id":"c3","it":"Per dipingerlo, però, serviva una faccia vera.","en":"To paint him, though, he needed a real face."}]},{"type":"p","sentences":[{"id":"c4","it":"Così il pittore ha chiesto aiuto a un amico, Lou Prentiss, un venditore in pensione.","en":"So the painter asked a friend for help, Lou Prentiss, a retired salesman."},{"id":"c5","it":"Lou aveva le guance rosse, gli occhi allegri e tante piccole rughe intorno agli occhi: quelle di chi ride spesso.","en":"Lou had red cheeks, cheerful eyes and lots of little wrinkles around his eyes: the ones you get from laughing often."}]},{"type":"portrait","id":"cca2-portrait","prompt":"Completa il ritratto del modello.","en":"Complete the portrait of the model.","pic":"🎅","lines":[{"before":"Lou ","after":" le guance rosse","options":["aveva","avevano","avevi"],"answer":"aveva","en":"Lou had red cheeks"},{"before":"e gli occhi ","after":".","options":["allegri","allegro","allegra"],"answer":"allegri","en":"and cheerful eyes."},{"before":"Babbo Natale ","after":" con tutta la pancia.","options":["rideva","ridevano","ridevi"],"answer":"rideva","en":"Father Christmas laughed with his whole belly."}],"done":{"it":"Lou aveva le guance rosse e gli occhi allegri. Babbo Natale rideva con tutta la pancia.","en":"Lou had red cheeks and cheerful eyes. Father Christmas laughed with his whole belly."}},{"type":"p","sentences":[{"id":"c6","it":"Dal 1931 al 1964 Sundblom ha dipinto un nuovo Babbo Natale per la Coca-Cola quasi ogni anno; in certi anni ne ha dipinti anche due o tre, per le riviste, i cartelloni e le vetrine dei negozi.","en":"From 1931 to 1964 Sundblom painted a new Father Christmas for Coca-Cola almost every year; in some years he painted two or three, for magazines, billboards and shop windows."},{"id":"c7","it":"Nei suoi quadri Babbo Natale gioca con i bambini, legge le lettere, svuota il frigorifero, si riposa davanti al camino… e beve sempre una Coca-Cola, naturalmente.","en":"In his paintings Father Christmas plays with the children, reads the letters, raids the fridge, rests in front of the fireplace… and always drinks a Coca-Cola, of course."},{"id":"c8","it":"Le immagini sono arrivate in mezzo mondo e sono diventate parte del Natale di milioni di famiglie.","en":"The pictures reached half the world and became part of Christmas for millions of families."}]},{"type":"p","sentences":[{"id":"c9","it":"Il vestito rosso c'era già, ma il Babbo Natale caldo e umano che conosciamo oggi deve molto a quei quadri.","en":"The red suit was already there, but the warm, human Father Christmas we know today owes a lot to those paintings."},{"id":"c10","it":"Per tante persone, quello di Sundblom è semplicemente Babbo Natale.","en":"For lots of people, Sundblom's is simply Father Christmas."},{"id":"c11","it":"La Coca-Cola non ha inventato Babbo Natale: l'ha solo fatto lavorare per sé, ogni dicembre, per più di trent'anni.","en":"Coca-Cola didn't invent Father Christmas: it just put him to work for itself, every December, for more than thirty years."}]},{"type":"readmore","id":"cca2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Lo specchio del pittore","en":"The painter's mirror"},"sentences":[{"id":"cca2-more-1","it":"I lettori guardavano i quadri di Sundblom con grande attenzione, anno dopo anno, e scrivevano all'azienda quando qualcosa non tornava.","en":"Readers looked at Sundblom's paintings very closely, year after year, and wrote to the company when something didn't add up."},{"id":"cca2-more-2","it":"Quando Lou Prentiss è morto, il pittore ha dovuto trovare un nuovo modello, e ha scelto la persona più vicina: se stesso.","en":"When Lou Prentiss died, the painter had to find a new model, and he chose the nearest person: himself."},{"id":"cca2-more-3","it":"Si metteva davanti allo specchio, si guardava e dipingeva la propria faccia, con qualche ruga e qualche chilo in più.","en":"He stood in front of the mirror, looked at himself and painted his own face, with a few more wrinkles and a few more kilos."},{"id":"cca2-more-4","it":"Più tardi ha cominciato a usare anche le fotografie.","en":"Later he also started using photographs."},{"id":"cca2-more-5","it":"Lo specchio, però, ha fatto qualche scherzo.","en":"The mirror, though, played a few tricks."},{"id":"cca2-more-6","it":"Un anno la grande cintura di Babbo Natale era al contrario, con la fibbia girata dalla parte sbagliata: forse proprio perché il pittore copiava un'immagine riflessa.","en":"One year Father Christmas's big belt was the wrong way round, with the buckle turned to the wrong side: perhaps precisely because the painter was copying a reflected image."},{"id":"cca2-more-7","it":"Un'altra volta Babbo Natale non aveva la fede al dito.","en":"Another time Father Christmas had no wedding ring on his finger."},{"id":"cca2-more-8","it":"Molti lettori si sono preoccupati e hanno scritto alla Coca-Cola: che cosa è successo alla signora Natale?","en":"Many readers got worried and wrote to Coca-Cola: what had happened to Mrs Christmas?"},{"id":"cca2-more-9","it":"La signora Natale, comunque, stava benissimo.","en":"Mrs Christmas, anyway, was perfectly fine."},{"id":"cca2-more-10","it":"Per dipingerla, Sundblom aveva usato come modello sua moglie.","en":"To paint her, Sundblom had used his wife as the model."},{"id":"cca2-more-11","it":"Così, per tanti anni, la coppia più famosa del Natale è stata, in fondo, la coppia del pittore.","en":"So, for many years, the most famous couple of Christmas was, deep down, the painter's own couple."}]},{"type":"fox","line":{"expression":"wink","text":"The suit came from Nast, the laugh from a retired salesman, the bottle from Coca-Cola. Teamwork."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"per colpa di",
     "en":"because of, blame on"
    },
    {
     "it":"non basta",
     "en":"it's not enough"
    },
    {
     "it":"a modo suo",
     "en":"in his own way"
    },
    {
     "it":"in persona",
     "en":"in person, himself"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g14",
    "title":"Era, aveva, beveva: l'imperfetto",
    "titleEn":"Was, had, drank: the imperfetto",
    "slides":[
     {"tab":"1","title":"How things used to be","sub":"era rosso, aveva le guance rosse, la gente beveva caffè","columns":[{"head":"-are → -ava","accent":true,"rows":[{"left":"portare","it":"port{ava}"},{"left":"preoccupare","it":"preoccup{ava}"}]},{"head":"-ere → -eva","rows":[{"left":"avere","it":"av{eva}"},{"left":"bere","it":"bev{eva}"}]},{"head":"essere","rows":[{"left":"lui / lei","it":"{era}"},{"left":"loro","it":"{erano}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cca2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g14"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cca2-transform",
     "kind":"transform",
     "prompt":"Dal presente al passato: scegli la forma dell'imperfetto.",
     "en":"From present to past: choose the imperfetto form.",
     "items":[{"from":{"it":"Oggi Babbo Natale è rosso.","en":"Today Father Christmas is red."},"before":"Nel 1850 Babbo Natale ","after":" marrone.","options":["era","è","erano"],"answer":"era","en":"In 1850 Father Christmas was brown."},{"from":{"it":"Lou ha le guance rosse.","en":"Lou has red cheeks."},"before":"Lou ","after":" le guance rosse.","options":["aveva","ha avuto","avevo"],"answer":"aveva","en":"Lou had red cheeks."},{"from":{"it":"D'inverno la gente beve caffè.","en":"In winter people drink coffee."},"before":"Nel 1920, d'inverno, la gente ","after":" caffè.","options":["beveva","bevevano","beve"],"answer":"beveva","en":"In 1920, in winter, people drank coffee."}],
     "tags":["grammar:g14"],
     "hint":"The imperfetto describes how things used to be: -ava, -eva, -iva.",
     "explain":"era, aveva, beveva: the imperfetto."
    },
    {
     "id":"cca2-pic",
     "kind":"pickimg",
     "tags":["vocab:barba","vocab:regalo"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la barba","en":"the beard","options":[{"pic":"🧔","ok":true,"label":"beard"},{"pic":"👟","label":"shoe"},{"pic":"🍝","label":"pasta"},{"pic":"🚲","label":"bike"}]},{"it":"il regalo","en":"the present","options":[{"pic":"🎁","ok":true,"label":"present"},{"pic":"📞","label":"phone"},{"pic":"🌳","label":"tree"},{"pic":"🐟","label":"fish"}]},{"it":"la bottiglia","en":"the bottle","options":[{"pic":"🍾","ok":true,"label":"bottle"},{"pic":"🧦","label":"sock"},{"pic":"🔑","label":"key"},{"pic":"🐄","label":"cow"}]},{"it":"la neve","en":"the snow","options":[{"pic":"❄️","ok":true,"label":"snow"},{"pic":"☀️","label":"sun"},{"pic":"🍋","label":"lemon"},{"pic":"📚","label":"books"}]}]
    },
    {
     "id":"cca2-lines",
     "kind":"lines",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la sete","en":"thirst"},{"it":"la pancia","en":"belly"},{"it":"il pittore","en":"painter"},{"it":"la barba","en":"beard"},{"it":"il regalo","en":"present"}],
     "tags":["vocab:sete","vocab:pancia"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cca2-op",
     "kind":"orderpics",
     "tags":["story:part2","story:part3"],
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Prima c'è una poesia sulle renne di San Nicola.","pic":"📜","label":"poem"},{"it":"Poi Nast disegna Babbo Natale con la pipa.","pic":"✏️","label":"drawing"},{"it":"Sundblom dipinge Babbo Natale per la Coca-Cola.","pic":"🎨","label":"painting"},{"it":"Alla fine Babbo Natale beve una bibita.","pic":"🥤","label":"drink"}],
     "done":{"it":"Esatto: poesia, disegno, quadro, bibita.","en":"Exactly: poem, drawing, painting, drink."}
    },
    {
     "id":"cca2-odd",
     "kind":"odd",
     "tags":["vocab:stagioni"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è una stagione?",
     "en":"Which word isn't a season?",
     "odd":3,
     "items":[{"it":"l'estate","en":"summer","pic":"☀️"},{"it":"l'inverno","en":"winter","pic":"❄️"},{"it":"la primavera","en":"spring","pic":"🌸"},{"it":"la pipa","en":"the pipe","pic":"🪈"}],
     "why":{"it":"La pipa è di Babbo Natale, non è una stagione.","en":"The pipe belongs to Father Christmas, it isn't a season."}
    },
    {
     "id":"cca2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Nel 1931 la Coca-Cola ha chiamato un ___ di Chicago. Il suo modello era Lou, un venditore in ___. Lou aveva le guance ___ e rideva spesso. Nei quadri Babbo Natale beveva sempre una ___.",
     "answers":[["pittore"],["pensione"],["rosse"],["Coca-Cola","coca-cola"]],
     "extra":["neve","pipa"],
     "done":{"it":"Perfetto: ecco il Babbo Natale di Sundblom.","en":"Perfect: here's Sundblom's Father Christmas."}
    },
    {
     "id":"cca2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🧔","en":"the beard","answer":"la barba","alt":["barba"]},{"pic":"🎁","en":"the present","answer":"il regalo","alt":["regalo"]}],
     "tags":["vocab:barba","vocab:regalo"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Com'era il Natale quando eri piccolo?",
    "en":"What was Christmas like when you were little?",
    "hints":["Describe how Christmas used to be: who came, what you ate, what Father Christmas (or the Befana) was like. Use the imperfetto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Chi","it":"i nonni","en":"grandparents"},
     {"group":"Chi","it":"Babbo Natale","en":"Father Christmas"},
     {"group":"Chi","it":"la Befana","en":"the Befana"},
     {"group":"Che cosa","it":"i regali","en":"the presents"},
     {"group":"Che cosa","it":"il panettone","en":"panettone"},
     {"group":"Com'era","it":"c'era","en":"there was"},
     {"group":"Com'era","it":"aveva","en":"he/she had"}
    ],
    "frames":[
     {"it":"Quando ero piccolo, a Natale ___.","en":"When I was little, at Christmas …","options":[["venivano i nonni","andavamo in montagna","c'era la neve"]]},
     {"it":"Babbo Natale ___.","en":"Father Christmas …","options":[["aveva la barba bianca","portava tanti regali","era molto grasso"]]},
     {"it":"Io ___.","en":"I …","options":[["scrivevo una lettera","mangiavo il panettone","aspettavo tutta la notte"]]}
    ],
    "starter":"Quando ero piccolo, a Natale…",
    "minWords":20,
    "lessonWords":["era","aveva","regali","barba","natale","bianca"],
    "example":"Quando ero piccola, a Natale venivano i nonni. Babbo Natale aveva la barba bianca e portava tanti regali. Io scrivevo una lettera e aspettavo tutta la notte.",
    "speaking":{
     "it":"Racconta il tuo Natale a voce.",
     "en":"Tell us about your Christmas out loud."
    },
    "blocks":[
     {"type":"words","id":"cca2-words"},
     {"type":"exercise","ex":{"id":"cca2-y-build","kind":"build","en":"Father Christmas had a white beard.","tiles":["Babbo","Natale","aveva","la","barba","bianca"],"extra":["ha"],"tags":["grammar:g14"],"hint":"Babbo Natale…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Una casa al Polo Nord",
    "titleEn":"A home at the North Pole",
    "fact":"È stato Thomas Nast, nei suoi disegni per un giornale americano, a mettere la casa di Babbo Natale al Polo Nord.",
    "factEn":"It was Thomas Nast, in his drawings for an American magazine, who put Father Christmas's home at the North Pole.",
    "sourceIds":["smithsonian-nast"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Chicago",
    "era":"1931 – 1964"
   },
   "images":[
    {
     "id":"cc-nast",
     "src":"images/cc-nast-1881.avif",
     "title":"MerryOldSanta.jpg",
     "creator":"Thomas Nast (Harper's Weekly, 1881)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:MerryOldSanta.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Thomas Nast's 1881 drawing of a plump, jolly Father Christmas with a pipe, a holly hat and an armful of toys",
     "caption":"Thomas Nast, «Merry Old Santa Claus», 1881.",
     "ratio":0.7238
    },
    {
     "id":"cc-bottle",
     "src":"images/cc-ad-1924.avif",
     "title":"Coca-Cola ad 1924-04.png",
     "creator":"The Coca-Cola Company (1924)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Coca-Cola_ad_1924-04.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1924 Coca-Cola advert: a smiling policeman raises a glass under the words 'Stop! Refresh yourself'",
     "caption":"A Coca-Cola advert, 1924.",
     "ratio":0.8824
    }
   ],
   "sources":[
    {
     "id":"coke-santa",
     "label":"The Coca-Cola Company, «Coke and Santa Claus»",
     "url":"https://www.coca-colacompany.com/about-us/history/coke-and-santa",
     "note":"Sundblom painted Santa for Coca-Cola from 1931 to 1964; Santa wore red before Sundblom; model Lou Prentiss, later Sundblom himself; belt-backwards and missing-ring letters; Mrs Claus modelled on his wife."
    },
    {
     "id":"smithsonian-nast",
     "label":"Smithsonian Magazine, «How Thomas Nast Created Santa Claus»",
     "url":"https://www.smithsonianmag.com/history/thomas-nast-created-santa-claus-180967566/",
     "note":"Nast drew Santa for Harper's Weekly from 1863 to 1886; 1881 «Merry Old Santa Claus»; North Pole, workshop, book of good and bad children."
    },
    {
     "id":"thirst",
     "label":"Coca-Cola, «Thirst Knows No Season» (1922)",
     "url":"https://www.coca-colacompany.com/about-us/history",
     "note":"1922 slogan aimed at winter sales."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/coca-cola@A1",
   "lessonKey":"marketing/coca-cola",
   "level":"A1",
   "minutes":15,
   "title":"Coca-Cola e il Babbo Natale moderno",
   "titleEn":"Coca-Cola and the Modern Father Christmas",
   "plainKickers":true,
   "labels":{
    "hook":"Babbo Natale e la Coca-Cola",
    "practice1":"Pattern",
    "practice2":"Ripasso: Babbo Natale"
   },
   "hook":{
    "imageId":"cc-bottle",
    "question":"Babbo Natale è rosso per colpa della Coca-Cola?",
    "en":"Is Father Christmas red because of Coca-Cola?",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, è rosso già prima","en":"No, he's red already before"},{"it":"Solo in America","en":"Only in America"}],
     "answer":"No: Father Christmas was already red long before the Coca-Cola ads."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di una bibita, dell'inverno e di un signore con la barba bianca.",
     "en":"Hi! Today we talk about a drink, winter and a gentleman with a white beard."
    },
    "warmup":[
     {"it":"la bibita","en":"soft drink"},
     {"it":"l'inverno","en":"winter"},
     {"it":"la barba","en":"beard"},
     {"it":"il regalo","en":"present"},
     {"it":"la bottiglia","en":"bottle"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Father Christmas left a pattern in the story. Let's unwrap it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: describe your own Father Christmas."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the painter who looked in the mirror."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'inverno",
     "title":"Una bibita per l'estate",
     "titleEn":"A Drink for Summer",
     "blocks":[{"type":"image","imageId":"cc-bottle","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a1","it":"Cento anni fa la Coca-Cola è già molto famosa in America.","en":"A hundred years ago Coca-Cola is already very famous in America."},{"id":"a2","it":"La gente la beve al bar, al cinema e allo stadio.","en":"People drink it at the bar, at the cinema and at the stadium."},{"id":"a3","it":"D'estate fa caldo e tutti hanno sete: le bottiglie finiscono subito.","en":"In summer it's hot and everyone is thirsty: the bottles run out straight away."},{"id":"a4","it":"Ma d'inverno?","en":"But in winter?"},{"id":"a5","it":"Fa freddo, e la gente compra poca Coca-Cola.","en":"It's cold, and people buy very little Coca-Cola."}]},{"type":"seasons","id":"cca1-seasons","prompt":"Quando si beve più Coca-Cola? Tocca le stagioni.","en":"When do people drink more Coca-Cola? Tap the seasons.","seasons":[{"key":"primavera","it":"la primavera","en":"spring","pic":"🌸","n":5,"say":{"it":"In primavera la gente beve un po' di Coca-Cola.","en":"In spring people drink a bit of Coca-Cola."}},{"key":"estate","it":"l'estate","en":"summer","pic":"☀️","n":10,"say":{"it":"D'estate la gente beve tanta Coca-Cola.","en":"In summer people drink lots of Coca-Cola."}},{"key":"autunno","it":"l'autunno","en":"autumn","pic":"🍂","n":4,"say":{"it":"In autunno la gente beve meno Coca-Cola.","en":"In autumn people drink less Coca-Cola."}},{"key":"inverno","it":"l'inverno","en":"winter","pic":"❄️","n":1,"say":{"it":"D'inverno la gente beve poca Coca-Cola.","en":"In winter people drink very little Coca-Cola."}}],"done":{"it":"D'estate tante bottiglie, d'inverno quasi niente.","en":"Lots of bottles in summer, almost nothing in winter."}},{"type":"p","sentences":[{"id":"a6","it":"A dicembre gli americani bevono caffè, tè e cioccolata calda.","en":"In December Americans drink coffee, tea and hot chocolate."},{"id":"a7","it":"La Coca-Cola è fredda, e nessuno ha voglia di una bibita fredda sotto la neve.","en":"Coca-Cola is cold, and nobody wants a cold drink in the snow."},{"id":"a8","it":"L'azienda ha un problema: d'inverno vende poco.","en":"The company has a problem: in winter it sells little."}]},{"type":"p","sentences":[{"id":"a9","it":"Nel 1922 l'azienda prova con uno slogan: «La sete non ha stagione».","en":"In 1922 the company tries a slogan: 'Thirst knows no season'."},{"id":"a10","it":"Nella pubblicità ci sono persone sugli sci, con una bottiglia in mano.","en":"In the advert there are people on skis, with a bottle in their hand."},{"id":"a11","it":"Ma uno slogan non basta.","en":"But a slogan isn't enough."},{"id":"a12","it":"Serve un amico per l'inverno: un amico famoso e simpatico, che tutti amano.","en":"It needs a friend for winter: a famous, nice friend that everyone loves."}]},{"type":"p","sentences":[{"id":"a13","it":"Chi arriva a dicembre, quando fa freddo, con la barba bianca e tanti regali?","en":"Who comes in December, when it's cold, with a white beard and lots of presents?"},{"id":"a14","it":"Babbo Natale!","en":"Father Christmas!"},{"id":"a15","it":"È perfetto.","en":"He's perfect."},{"id":"a16","it":"Ma com'è Babbo Natale in quegli anni?","en":"But what is Father Christmas like in those years?"},{"id":"a17","it":"Non è sempre come oggi.","en":"He isn't always like today."}]},{"type":"useful","id":"cca1-u-sete","it":"Ho sete. Mi dai un bicchiere d'acqua?","en":"I'm thirsty. Can you give me a glass of water?","when":"When you're thirsty at a friend's house.","note":"«Ho sete» = I'm thirsty (literally: I have thirst)."},{"type":"fox","line":{"expression":"wink","text":"A cold drink in a snowstorm is a hard sell. Unless someone with a white beard does the selling."}}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · prima della Coca-Cola",
     "title":"Tanti Babbi Natale",
     "titleEn":"Lots of Father Christmases",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Prima, Babbo Natale non è sempre uguale.","en":"Before, Father Christmas isn't always the same."},{"id":"b2","it":"A volte è alto e magro, a volte è piccolo come un elfo.","en":"Sometimes he's tall and thin, sometimes he's as small as an elf."},{"id":"b3","it":"Ha la giacca marrone, verde o blu.","en":"He has a brown, green or blue jacket."},{"id":"b4","it":"Ogni artista lo disegna in un modo diverso.","en":"Every artist draws him in a different way."}]},{"type":"p","sentences":[{"id":"b5","it":"Nel 1822 un poeta americano scrive una poesia famosa.","en":"In 1822 an American poet writes a famous poem."},{"id":"b6","it":"Nella poesia San Nicola è un vecchio signore allegro.","en":"In the poem Saint Nicholas is a cheerful old gentleman."},{"id":"b7","it":"Arriva di notte con otto piccole renne e porta i regali ai bambini.","en":"He arrives at night with eight little reindeer and brings presents to the children."}]},{"type":"p","sentences":[{"id":"b8","it":"Poi arriva Thomas Nast, un disegnatore americano.","en":"Then along comes Thomas Nast, an American illustrator."},{"id":"b9","it":"Per tanti anni Nast disegna Babbo Natale ogni dicembre.","en":"For many years Nast draws Father Christmas every December."},{"id":"b10","it":"Nei suoi disegni Babbo Natale abita al Polo Nord e fa i giocattoli.","en":"In his drawings Father Christmas lives at the North Pole and makes toys."},{"id":"b11","it":"Nel 1881 Nast disegna un Babbo Natale grasso e allegro, con la barba bianca, la pipa e un grande sacco.","en":"In 1881 Nast draws a fat, jolly Father Christmas, with a white beard, a pipe and a big sack."},{"id":"b12","it":"Nei disegni a colori di Nast, il vestito è già rosso.","en":"In Nast's colour drawings, the suit is already red."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Santa was already red long before the Coca-Cola ads."}},{"type":"hotspots","id":"cca1-nast","imageId":"cc-nast","prompt":"Ecco il Babbo Natale di Nast. Tocca 1, 2, 3 e 4.","en":"Here is Nast's Father Christmas. Tap 1, 2, 3 and 4.","spots":[{"id":"barba","x":50,"y":37,"it":"la barba","en":"the beard"},{"id":"pipa","x":15,"y":42,"it":"la pipa","en":"the pipe"},{"id":"cappello","x":62,"y":12,"it":"il cappello","en":"the hat"},{"id":"bambola","x":52,"y":58,"it":"la bambola","en":"the doll"}]},{"type":"p","sentences":[{"id":"b13","it":"Dopo, il vestito rosso è su tante cartoline e riviste.","en":"Afterwards, the red suit is on lots of postcards and magazines."},{"id":"b14","it":"Quindi il rosso non è un'idea della Coca-Cola!","en":"So red isn't Coca-Cola's idea!"},{"id":"b15","it":"Ma c'è ancora un problema: ogni artista disegna un Babbo Natale diverso.","en":"But there's still a problem: every artist draws a different Father Christmas."},{"id":"b16","it":"L'azienda vuole un Babbo Natale solo, sempre uguale.","en":"The company wants just one Father Christmas, always the same."},{"id":"b17","it":"Nel 1931 chiama un pittore di Chicago: Haddon Sundblom.","en":"In 1931 it calls a painter from Chicago: Haddon Sundblom."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il pittore",
     "title":"Il modello allegro",
     "titleEn":"The Cheerful Model",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Sundblom legge la poesia del 1822.","en":"Sundblom reads the 1822 poem."},{"id":"c2","it":"Il suo Babbo Natale è come nella poesia: grasso, simpatico e sempre allegro.","en":"His Father Christmas is like in the poem: fat, friendly and always cheerful."},{"id":"c3","it":"Ride con tutta la pancia!","en":"He laughs with his whole belly!"},{"id":"c4","it":"Ma il pittore cerca una faccia vera.","en":"But the painter is looking for a real face."}]},{"type":"p","sentences":[{"id":"c5","it":"Allora chiede aiuto a un amico, Lou Prentiss.","en":"So he asks a friend for help, Lou Prentiss."},{"id":"c6","it":"Lou è anziano, grasso e molto simpatico.","en":"Lou is old, fat and very nice."},{"id":"c7","it":"Ha le guance rosse e gli occhi allegri.","en":"He has red cheeks and cheerful eyes."},{"id":"c8","it":"È perfetto!","en":"He's perfect!"}]},{"type":"portrait","id":"cca1-portrait","prompt":"Completa il ritratto di Babbo Natale.","en":"Complete Father Christmas's portrait.","pic":"🎅","lines":[{"before":"Babbo Natale è ","after":".","options":["grasso","grassa","grassi"],"answer":"grasso","en":"Father Christmas is fat."},{"before":"Ha la barba ","after":".","options":["bianca","bianco","bianchi"],"answer":"bianca","en":"He has a white beard."},{"before":"Ha gli occhi ","after":".","options":["allegri","allegro","allegra"],"answer":"allegri","en":"He has cheerful eyes."}],"done":{"it":"Babbo Natale è grasso, ha la barba bianca e gli occhi allegri.","en":"Father Christmas is fat, has a white beard and cheerful eyes."}},{"type":"p","sentences":[{"id":"c9","it":"Sundblom dipinge Babbo Natale per la Coca-Cola dal 1931 al 1964: più di trent'anni!","en":"Sundblom paints Father Christmas for Coca-Cola from 1931 to 1964: more than thirty years!"},{"id":"c10","it":"Nei quadri Babbo Natale gioca con i bambini, legge le lettere, apre il frigorifero… e beve una Coca-Cola.","en":"In the paintings Father Christmas plays with the children, reads the letters, opens the fridge… and drinks a Coca-Cola."},{"id":"c11","it":"Le immagini sono sulle riviste, sui cartelloni e nei negozi di tutto il mondo.","en":"The pictures are in magazines, on billboards and in shops all over the world."}]},{"type":"p","sentences":[{"id":"c12","it":"Ogni anno, a Natale, le persone vedono questo Babbo Natale.","en":"Every year, at Christmas, people see this Father Christmas."},{"id":"c13","it":"Piano piano, per tutti, Babbo Natale è così: grasso, allegro, vestito di rosso.","en":"Little by little, for everyone, Father Christmas is like this: fat, jolly, dressed in red."}]},{"type":"p","sentences":[{"id":"c14","it":"Il rosso c'è già prima.","en":"The red is already there before."},{"id":"c15","it":"Ma il Babbo Natale simpatico di oggi è soprattutto il Babbo Natale di Sundblom.","en":"But today's friendly Father Christmas is above all Sundblom's Father Christmas."},{"id":"c16","it":"La Coca-Cola non inventa Babbo Natale: lo fa lavorare per lei!","en":"Coca-Cola doesn't invent Father Christmas: it makes him work for it!"}]},{"type":"readmore","id":"cca1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Lo specchio","en":"The mirror"},"sentences":[{"id":"cca1-more-1","it":"Le persone guardano i quadri di Sundblom con molta attenzione.","en":"People look at Sundblom's paintings very carefully."},{"id":"cca1-more-2","it":"E se c'è un errore, scrivono alla Coca-Cola!","en":"And if there's a mistake, they write to Coca-Cola!"},{"id":"cca1-more-3","it":"Un giorno Lou muore.","en":"One day Lou dies."},{"id":"cca1-more-4","it":"Il pittore ha bisogno di un nuovo modello.","en":"The painter needs a new model."},{"id":"cca1-more-5","it":"Chi?","en":"Who?"},{"id":"cca1-more-6","it":"Lui!","en":"Himself!"},{"id":"cca1-more-7","it":"Sundblom si mette davanti allo specchio, guarda la sua faccia e la dipinge.","en":"Sundblom stands in front of the mirror, looks at his face and paints it."},{"id":"cca1-more-8","it":"Ma lo specchio fa uno scherzo.","en":"But the mirror plays a trick."},{"id":"cca1-more-9","it":"Un anno la cintura di Babbo Natale è al contrario: forse è colpa dello specchio!","en":"One year Father Christmas's belt is the wrong way round: maybe it's the mirror's fault!"},{"id":"cca1-more-10","it":"Un'altra volta Babbo Natale non ha la fede al dito.","en":"Another time Father Christmas has no wedding ring on his finger."},{"id":"cca1-more-11","it":"Tante persone scrivono alla Coca-Cola: «Dov'è la signora Natale? Che cosa succede?»","en":"Lots of people write to Coca-Cola: 'Where's Mrs Christmas? What's going on?'"},{"id":"cca1-more-12","it":"Ma la signora Natale sta bene.","en":"But Mrs Christmas is fine."},{"id":"cca1-more-13","it":"Per dipingerla, Sundblom usa come modello sua moglie.","en":"To paint her, Sundblom uses his wife as the model."},{"id":"cca1-more-14","it":"Allora la famiglia Natale è, un po', la famiglia del pittore!","en":"So the Christmas family is, a bit, the painter's family!"}]},{"type":"fox","line":{"expression":"wink","text":"The suit came from Nast, the laugh from a retired salesman, the bottle from Coca-Cola. Teamwork."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"per colpa di",
     "en":"because of, blame on"
    },
    {
     "it":"non basta",
     "en":"it's not enough"
    },
    {
     "it":"a modo suo",
     "en":"in his own way"
    },
    {
     "it":"in persona",
     "en":"in person, himself"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g05",
    "title":"Grasso, allegra, bianchi: gli aggettivi",
    "titleEn":"Fat, cheerful, white: adjectives",
    "slides":[
     {"tab":"1","title":"The adjective matches the noun","sub":"Babbo Natale è grasso, la barba è bianca","columns":[{"head":"maschile","accent":true,"rows":[{"left":"il signore","it":"grass{o}"},{"left":"gli occhi","it":"allegr{i}"}]},{"head":"femminile","rows":[{"left":"la barba","it":"bianc{a}"},{"left":"le guance","it":"ross{e}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cca1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g05"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cca1-sounds1",
     "kind":"sounds",
     "a":"Babbo Natale è allegro.",
     "b":"Babbo Natale è allegra.",
     "correct":0,
     "en":"Father Christmas is cheerful.",
     "tags":["grammar:g05"],
     "hint":"Babbo Natale is a man.",
     "why":"Masculine singular: allegro.",
     "explain":"allegro"
    },
    {
     "id":"cca1-sounds2",
     "kind":"sounds",
     "a":"Ha la barba bianco.",
     "b":"Ha la barba bianca.",
     "correct":1,
     "en":"He has a white beard.",
     "tags":["grammar:g05"],
     "hint":"La barba: feminine.",
     "why":"La barba is feminine: bianca.",
     "explain":"bianca"
    },
    {
     "id":"cca1-sounds3",
     "kind":"sounds",
     "a":"Ha gli occhi allegri.",
     "b":"Ha gli occhi allegro.",
     "correct":0,
     "en":"He has cheerful eyes.",
     "tags":["grammar:g05"],
     "hint":"Gli occhi: masculine plural.",
     "why":"Gli occhi is masculine plural: allegri.",
     "explain":"allegri"
    },
    {
     "id":"cca1-pic",
     "kind":"pickimg",
     "tags":["vocab:barba","vocab:regalo"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la barba","en":"the beard","options":[{"pic":"🧔","ok":true,"label":"beard"},{"pic":"👟","label":"shoe"},{"pic":"🍝","label":"pasta"},{"pic":"🚲","label":"bike"}]},{"it":"il regalo","en":"the present","options":[{"pic":"🎁","ok":true,"label":"present"},{"pic":"📞","label":"phone"},{"pic":"🌳","label":"tree"},{"pic":"🐟","label":"fish"}]},{"it":"la bottiglia","en":"the bottle","options":[{"pic":"🍾","ok":true,"label":"bottle"},{"pic":"🧦","label":"sock"},{"pic":"🔑","label":"key"},{"pic":"🐄","label":"cow"}]},{"it":"la neve","en":"the snow","options":[{"pic":"❄️","ok":true,"label":"snow"},{"pic":"☀️","label":"sun"},{"pic":"🍋","label":"lemon"},{"pic":"📚","label":"books"}]}]
    },
    {
     "id":"cca1-lines",
     "kind":"lines",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"la sete","en":"thirst"},{"it":"la pancia","en":"belly"},{"it":"il pittore","en":"painter"},{"it":"la barba","en":"beard"},{"it":"il regalo","en":"present"}],
     "tags":["vocab:sete","vocab:pancia"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cca1-op",
     "kind":"orderpics",
     "tags":["story:part2","story:part3"],
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Prima c'è una poesia sulle renne di San Nicola.","pic":"📜","label":"poem"},{"it":"Poi Nast disegna Babbo Natale con la pipa.","pic":"✏️","label":"drawing"},{"it":"Sundblom dipinge Babbo Natale per la Coca-Cola.","pic":"🎨","label":"painting"},{"it":"Alla fine Babbo Natale beve una bibita.","pic":"🥤","label":"drink"}],
     "done":{"it":"Esatto: poesia, disegno, quadro, bibita.","en":"Exactly: poem, drawing, painting, drink."}
    },
    {
     "id":"cca1-odd",
     "kind":"odd",
     "tags":["vocab:stagioni"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è una stagione?",
     "en":"Which word isn't a season?",
     "odd":3,
     "items":[{"it":"l'estate","en":"summer","pic":"☀️"},{"it":"l'inverno","en":"winter","pic":"❄️"},{"it":"la primavera","en":"spring","pic":"🌸"},{"it":"la pipa","en":"the pipe","pic":"🪈"}],
     "why":{"it":"La pipa è di Babbo Natale, non è una stagione.","en":"The pipe belongs to Father Christmas, it isn't a season."}
    },
    {
     "id":"cca1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Giulia e rispondi.",
     "en":"Listen to Giulia and answer.",
     "lines":["Mi chiamo Giulia e ho otto anni.","Mio nonno è grasso e ha la barba bianca.","A Natale si veste di rosso e porta i regali.","Ma beve solo acqua, non la Coca-Cola!"],
     "questions":[{"q":{"it":"Com'è il nonno di Giulia?","en":"What is Giulia's grandad like?"},"opts":[{"it":"magro","en":"thin"},{"it":"grasso","en":"fat","ok":true},{"it":"piccolo come un elfo","en":"small as an elf"}]},{"q":{"it":"Che cosa fa a Natale?","en":"What does he do at Christmas?"},"opts":[{"it":"porta i regali","en":"brings presents","ok":true},{"it":"va al cinema","en":"goes to the cinema"},{"it":"dipinge un quadro","en":"paints a picture"}]},{"q":{"it":"Che cosa beve?","en":"What does he drink?"},"opts":[{"it":"la Coca-Cola","en":"Coca-Cola"},{"it":"l'acqua","en":"water","ok":true}]}],
     "done":{"it":"Bravo! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"cca1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🧔","en":"the beard","answer":"la barba","alt":["barba"]},{"pic":"🎁","en":"the present","answer":"il regalo","alt":["regalo"]}],
     "tags":["vocab:barba","vocab:regalo"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Com'è il tuo Babbo Natale (o la tua Befana)?",
    "en":"What is your Father Christmas (or your Befana) like?",
    "hints":["Describe him or her: big or small, what colours, what they bring. Make the adjectives match.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Com'è","it":"grasso","en":"fat"},
     {"group":"Com'è","it":"allegro","en":"cheerful"},
     {"group":"Com'è","it":"simpatico","en":"nice"},
     {"group":"Che cosa ha","it":"la barba bianca","en":"a white beard"},
     {"group":"Che cosa ha","it":"un sacco","en":"a sack"},
     {"group":"Che cosa porta","it":"i regali","en":"presents"}
    ],
    "frames":[
     {"it":"Il mio Babbo Natale è ___.","en":"My Father Christmas is …","options":[["grasso","allegro","simpatico"]]},
     {"it":"Ha ___.","en":"He has …","options":[["la barba bianca","un vestito rosso","un grande sacco"]]},
     {"it":"Porta ___.","en":"He brings …","options":[["tanti regali","dolci","giocattoli"]]}
    ],
    "starter":"Il mio Babbo Natale è…",
    "minWords":12,
    "lessonWords":["grasso","allegro","barba","bianca","regali","rosso"],
    "example":"Il mio Babbo Natale è grasso e allegro. Ha la barba bianca e un vestito rosso. Porta tanti regali ai bambini.",
    "speaking":{
     "it":"Descrivi il tuo Babbo Natale a voce.",
     "en":"Describe your Father Christmas out loud."
    },
    "blocks":[
     {"type":"words","id":"cca1-words"},
     {"type":"exercise","ex":{"id":"cca1-y-build","kind":"build","en":"Father Christmas is fat and cheerful.","tiles":["Babbo","Natale","è","grasso","e","allegro"],"extra":["grassa"],"tags":["grammar:g05"],"hint":"Babbo Natale è…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Una casa al Polo Nord",
    "titleEn":"A home at the North Pole",
    "fact":"È stato Thomas Nast, nei suoi disegni per un giornale americano, a mettere la casa di Babbo Natale al Polo Nord.",
    "factEn":"It was Thomas Nast, in his drawings for an American magazine, who put Father Christmas's home at the North Pole.",
    "sourceIds":["smithsonian-nast"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Chicago",
    "era":"1931 – 1964"
   },
   "images":[
    {
     "id":"cc-nast",
     "src":"images/cc-nast-1881.avif",
     "title":"MerryOldSanta.jpg",
     "creator":"Thomas Nast (Harper's Weekly, 1881)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:MerryOldSanta.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Thomas Nast's 1881 drawing of a plump, jolly Father Christmas with a pipe, a holly hat and an armful of toys",
     "caption":"Thomas Nast, «Merry Old Santa Claus», 1881.",
     "ratio":0.7238
    },
    {
     "id":"cc-bottle",
     "src":"images/cc-ad-1924.avif",
     "title":"Coca-Cola ad 1924-04.png",
     "creator":"The Coca-Cola Company (1924)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Coca-Cola_ad_1924-04.png",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":true,
     "alt":"A 1924 Coca-Cola advert: a smiling policeman raises a glass under the words 'Stop! Refresh yourself'",
     "caption":"A Coca-Cola advert, 1924.",
     "ratio":0.8824
    }
   ],
   "sources":[
    {
     "id":"coke-santa",
     "label":"The Coca-Cola Company, «Coke and Santa Claus»",
     "url":"https://www.coca-colacompany.com/about-us/history/coke-and-santa",
     "note":"Sundblom painted Santa for Coca-Cola from 1931 to 1964; Santa wore red before Sundblom; model Lou Prentiss, later Sundblom himself; belt-backwards and missing-ring letters; Mrs Claus modelled on his wife."
    },
    {
     "id":"smithsonian-nast",
     "label":"Smithsonian Magazine, «How Thomas Nast Created Santa Claus»",
     "url":"https://www.smithsonianmag.com/history/thomas-nast-created-santa-claus-180967566/",
     "note":"Nast drew Santa for Harper's Weekly from 1863 to 1886; 1881 «Merry Old Santa Claus»; North Pole, workshop, book of good and bad children."
    },
    {
     "id":"thirst",
     "label":"Coca-Cola, «Thirst Knows No Season» (1922)",
     "url":"https://www.coca-colacompany.com/about-us/history",
     "note":"1922 slogan aimed at winter sales."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "cereali":{
  "journey":{
   "id":"marketing/cereali@A2",
   "lessonKey":"marketing/cereali",
   "level":"A2",
   "minutes":20,
   "title":"I cereali a colazione",
   "titleEn":"Breakfast Cereal",
   "plainKickers":true,
   "labels":{
    "hook":"La colazione",
    "practice1":"Pattern",
    "practice2":"Ripasso: la colazione"
   },
   "hook":{
    "imageId":"ce-flakes",
    "question":"Secondo te, per chi sono nati i corn flakes?",
    "en":"Who do you think corn flakes were first made for?",
    "prediction":{
     "options":[{"it":"Per i malati di una clinica","en":"For the patients of a clinic"},{"it":"Per i bambini golosi","en":"For children with a sweet tooth"},{"it":"Per i soldati in guerra","en":"For soldiers at war"}],
     "answer":"For patients: in 1894 the Kellogg brothers made the first flakes for the patients of a clinic in Battle Creek."
    },
    "intro":{
     "it":"Buongiorno! Oggi scopriamo come una scatola di fiocchi è arrivata su milioni di tavole.",
     "en":"Good morning! Today we find out how a box of flakes reached millions of tables."
    },
    "warmup":[
     {"it":"la colazione","en":"breakfast"},
     {"it":"i fiocchi","en":"flakes"},
     {"it":"il latte","en":"milk"},
     {"it":"lo zucchero","en":"sugar"},
     {"it":"sano","en":"healthy"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"There's a pattern hiding in the cereal box. Let's shake it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about your breakfast."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: Cereal City, where breakfast was invented."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la clinica",
     "title":"Una colazione da clinica",
     "titleEn":"A Breakfast from a Clinic",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"In Italia la colazione è dolce e veloce: un cappuccino e un cornetto al bar, in piedi, in cinque minuti.","en":"In Italy breakfast is sweet and quick: a cappuccino and a croissant at the bar, standing up, in five minutes."},{"id":"a2","it":"Nell'America dell'Ottocento, invece, la colazione era una cosa seria e pesante: carne, uova, patate fritte, pane con il burro.","en":"In nineteenth-century America, on the other hand, breakfast was a serious, heavy affair: meat, eggs, fried potatoes, bread and butter."},{"id":"a3","it":"Molte persone mangiavano troppo e avevano mal di stomaco.","en":"Many people ate too much and had stomach ache."}]},{"type":"image","imageId":"ce-san","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a4","it":"A Battle Creek, una piccola città del Michigan, c'era una clinica famosissima, una specie di grande albergo della salute.","en":"In Battle Creek, a small town in Michigan, there was a very famous clinic, a sort of big hotel for health."},{"id":"a5","it":"La dirigeva il dottor John Harvey Kellogg, un medico con idee molto rigide: niente carne, niente alcol, niente caffè, tanta acqua, tanta ginnastica e solo cibi semplici e leggeri.","en":"It was run by Doctor John Harvey Kellogg, a doctor with very strict ideas: no meat, no alcohol, no coffee, lots of water, lots of exercise and only simple, light food."},{"id":"a6","it":"I pazienti arrivavano da tutto il paese.","en":"Patients came from all over the country."}]},{"type":"p","sentences":[{"id":"a7","it":"Nel 1894 il dottore e suo fratello minore, Will, cercavano un pane facile da digerire per i malati.","en":"In 1894 the doctor and his younger brother, Will, were looking for a bread that was easy to digest for the patients."},{"id":"a8","it":"Una sera hanno lasciato del grano cotto in cucina più a lungo del solito.","en":"One evening they left some cooked wheat in the kitchen longer than usual."},{"id":"a9","it":"Quando l'hanno passato sotto un rullo, invece di un'unica sfoglia sono usciti tanti piccoli fiocchi.","en":"When they put it through a roller, instead of a single sheet out came lots of little flakes."},{"id":"a10","it":"Li hanno tostati in forno e li hanno serviti ai pazienti, che li hanno trovati buonissimi.","en":"They toasted them in the oven and served them to the patients, who found them delicious."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! The first flakes were hospital food, for the patients of a clinic."}},{"type":"steps","id":"cea2-steps","prompt":"Dal grano al fiocco: tocca i passi nell'ordine giusto.","en":"From wheat to flake: tap the steps in the right order.","steps":[{"it":"cuocere il grano","en":"cook the wheat","pic":"🌾"},{"it":"lasciarlo riposare","en":"let it rest","pic":"⏳"},{"it":"passarlo sotto il rullo","en":"put it through the roller","pic":"⚙️"},{"it":"tostare i fiocchi","en":"toast the flakes","pic":"🔥"}],"done":{"it":"Ecco i primi fiocchi della storia!","en":"Here are the first flakes in history!","pic":"🥣"}},{"type":"p","sentences":[{"id":"a11","it":"Poi Will ha provato con altri cereali e alla fine con il mais: i fiocchi di mais erano ancora più leggeri e croccanti.","en":"Then Will tried other cereals and finally corn: the corn flakes were even lighter and crunchier."},{"id":"a12","it":"Ma Will aveva un'idea che al fratello non piaceva per niente: voleva venderli a tutti, non solo ai malati.","en":"But Will had an idea his brother didn't like at all: he wanted to sell them to everyone, not just to the sick."}]},{"type":"useful","id":"cea2-u-colazione","it":"Che cosa prendi a colazione?","en":"What do you have for breakfast?","when":"At the bar, or chatting about habits.","note":"At the bar Italians «prendono» (have, take) a coffee; «fare colazione» = to have breakfast."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la pubblicità",
     "title":"Il giorno dell'occhiolino",
     "titleEn":"Wink Day",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Will ha aspettato a lungo la sua occasione.","en":"Will waited a long time for his chance."},{"id":"b2","it":"Per anni aveva lavorato per il fratello, sempre all'ombra del famoso dottore.","en":"For years he had worked for his brother, always in the famous doctor's shadow."},{"id":"b3","it":"Nel 1906, finalmente, ha fondato un'azienda tutta sua e ha aggiunto un po' di zucchero ai fiocchi, per renderli più buoni.","en":"In 1906, at last, he founded a company of his own and added a little sugar to the flakes, to make them tastier."},{"id":"b4","it":"John era furioso: per lui lo zucchero era un nemico della salute.","en":"John was furious: for him sugar was an enemy of health."},{"id":"b5","it":"I due fratelli hanno litigato per anni, anche in tribunale, per il diritto di usare il nome Kellogg sulle scatole.","en":"The two brothers fought for years, even in court, over the right to use the Kellogg name on the boxes."},{"id":"b6","it":"Alla fine ha vinto Will.","en":"In the end Will won."}]},{"type":"p","sentences":[{"id":"b7","it":"Will credeva nella pubblicità più di qualsiasi altra cosa.","en":"Will believed in advertising more than anything else."},{"id":"b8","it":"Nel 1907 a New York ha inventato una campagna curiosa: il mercoledì era «il giorno dell'occhiolino».","en":"In 1907 in New York he came up with a curious campaign: Wednesday was 'Wink Day'."},{"id":"b9","it":"Una signora entrava dal droghiere, gli faceva l'occhiolino e riceveva una scatola di corn flakes in regalo.","en":"A lady went into the grocer's, winked at him and got a box of corn flakes for free."}]},{"type":"weekday","id":"cea2-wink","prompt":"Che giorno fai l'occhiolino al droghiere?","en":"Which day do you wink at the grocer?","days":["lunedì","martedì","mercoledì","giovedì","venerdì","sabato","domenica"],"answer":"mercoledì","wrong":{"it":"Oggi no, signora!","en":"Not today, madam!"},"done":{"it":"Mercoledì! Ecco la sua scatola di corn flakes.","en":"Wednesday! Here's your box of corn flakes."}},{"type":"p","sentences":[{"id":"b10","it":"Era un modo furbo, e per l'epoca anche un po' sfacciato, per far assaggiare il prodotto.","en":"It was a clever way, and a slightly cheeky one for the time, to get people to taste the product."},{"id":"b11","it":"Sui giornali e sulle scatole c'era anche una ragazza sorridente con un fascio di mais in braccio.","en":"In the newspapers and on the boxes there was also a smiling girl with a sheaf of corn in her arms."},{"id":"b12","it":"Il primo anno Will ha venduto 175.000 casse di fiocchi.","en":"In the first year Will sold 175,000 cases of flakes."}]},{"type":"p","sentences":[{"id":"b13","it":"Intanto a Battle Creek erano nate decine di altre aziende di cereali, e la città aveva un soprannome: «la città dei cereali».","en":"Meanwhile dozens of other cereal companies had sprung up in Battle Creek, and the town had a nickname: 'Cereal City'."},{"id":"b14","it":"Tutti volevano vendere la colazione del futuro.","en":"Everyone wanted to sell the breakfast of the future."},{"id":"b15","it":"Ma il cliente più importante doveva ancora arrivare.","en":"But the most important customer was yet to come."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i bambini",
     "title":"La tigre e lo zucchero",
     "titleEn":"The Tiger and the Sugar",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Negli anni Cinquanta, in tante case americane, c'era una novità: la televisione.","en":"In the 1950s, in lots of American homes, there was something new: television."},{"id":"c2","it":"E davanti alla televisione, il sabato mattina, c'erano i bambini.","en":"And in front of the television, on Saturday mornings, there were the children."},{"id":"c3","it":"Le aziende di cereali l'hanno capito subito: il nuovo cliente da conquistare era piccolo, aveva sette anni e guardava i cartoni animati.","en":"The cereal companies understood straight away: the new customer to win over was small, seven years old and watched cartoons."}]},{"type":"p","sentences":[{"id":"c4","it":"Nel 1952 Kellogg ha lanciato i «Sugar Frosted Flakes», cioè fiocchi glassati con lo zucchero.","en":"In 1952 Kellogg launched 'Sugar Frosted Flakes', that is, flakes glazed with sugar."},{"id":"c5","it":"Per la scatola l'azienda ha fatto una gara tra quattro mascotte: un canguro, un elefante, uno gnu e una tigre.","en":"For the box the company held a contest between four mascots: a kangaroo, an elephant, a gnu and a tiger."},{"id":"c6","it":"Ha vinto la tigre, Tony, che ruggiva: «Sono fantastici!»","en":"The tiger won, Tony, who roared: 'They're great!'"},{"id":"c7","it":"L'aveva creata un'agenzia di Chicago, la stessa che due anni dopo ha inventato il cowboy di Marlboro.","en":"It had been created by a Chicago agency, the same one that two years later invented the Marlboro cowboy."}]},{"type":"p","sentences":[{"id":"c8","it":"Le scatole erano piene di colori, giochi e personaggi, e a volte dentro c'era anche una sorpresa.","en":"The boxes were full of colours, games and characters, and sometimes there was even a surprise inside."},{"id":"c9","it":"Al supermercato molti bambini sceglievano la scatola, non i cereali, e i genitori la compravano per accontentarli.","en":"At the supermarket many children chose the box, not the cereal, and their parents bought it to keep them happy."}]},{"type":"p","sentences":[{"id":"c10","it":"Nel 1983 l'azienda ha tolto una parola dal nome: «Sugar», zucchero.","en":"In 1983 the company removed one word from the name: 'Sugar'."},{"id":"c11","it":"Il nome è diventato più leggero, ma i fiocchi sono rimasti dolci come prima.","en":"The name became lighter, but the flakes stayed as sweet as before."}]},{"type":"cerealbox","id":"cea2-box","prompt":"Il nome sulla scatola: togli una parola.","en":"The name on the box: take one word away.","name":["SUGAR","FROSTED","FLAKES"],"remove":0,"mascot":"🐯","button":{"it":"Togli una parola","en":"Take a word away"},"q":{"it":"E lo zucchero dentro la scatola?","en":"And the sugar inside the box?"},"options":[{"it":"È ancora lì.","en":"It's still there.","ok":true},{"it":"Non c'è più.","en":"It's gone."}],"done":{"it":"Esatto: cambia il nome, non la ricetta.","en":"Exactly: the name changes, not the recipe."}},{"type":"p","sentences":[{"id":"c12","it":"Oggi in Italia molti fanno ancora colazione con cappuccino e cornetto.","en":"Today in Italy many people still have a cappuccino and a croissant for breakfast."},{"id":"c13","it":"Ma al supermercato c'è un corridoio intero di cereali, con tigri, scimmie e api sulle scatole.","en":"But at the supermarket there's a whole aisle of cereal, with tigers, monkeys and bees on the boxes."},{"id":"c14","it":"E tutto è cominciato in una clinica, con un piatto di grano dimenticato in cucina.","en":"And it all started in a clinic, with a plate of wheat forgotten in the kitchen."}]},{"type":"fox","line":{"expression":"wink","text":"Hospital food, a wink and a tiger. Breakfast never stood a chance."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"mal di stomaco",
     "en":"stomach ache"
    },
    {
     "it":"fare l'occhiolino",
     "en":"to wink"
    },
    {
     "it":"in regalo",
     "en":"as a gift, for free"
    },
    {
     "it":"per niente",
     "en":"not at all"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g19",
    "title":"Più croccanti, meno sani: i comparativi",
    "titleEn":"Crunchier, less healthy: comparatives",
    "slides":[
     {"tab":"1","title":"più / meno + adjective + di","sub":"i fiocchi di mais sono più croccanti dei fiocchi di grano","columns":[{"head":"più","accent":true,"rows":[{"left":"croccante","it":"{più} croccanti {dei} fiocchi di grano"},{"left":"leggero","it":"{più} leggeri"}]},{"head":"meno","rows":[{"left":"sano","it":"{meno} sani {della} colazione italiana"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cea2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g19"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cea2-build",
     "kind":"build",
     "en":"Corn flakes are crunchier than wheat flakes.",
     "tiles":["I","fiocchi","di","mais","sono","più","croccanti","dei","fiocchi","di","grano"],
     "extra":["che"],
     "tags":["grammar:g19"],
     "hint":"I fiocchi di mais sono più…",
     "explain":"più + adjective + di (dei): more … than."
    },
    {
     "id":"cea2-gap",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Per il dottor Kellogg, il pane semplice era ___ sano dello zucchero.",
     "en":"For Doctor Kellogg, plain bread was healthier than sugar.",
     "answer":"più",
     "choices":["più","meno","tanto"],
     "tags":["grammar:g19"],
     "hint":"Healthier = more healthy.",
     "explain":"più sano di"
    },
    {
     "id":"cea2-order",
     "kind":"order",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Il grano resta in cucina tutta la sera.","I fratelli passano il grano sotto il rullo.","Will apre la sua azienda.","Arriva la tigre Tony."],
     "hint":"1894, 1894, 1906, 1952.",
     "explain":"Grano, rullo, azienda, tigre."
    },
    {
     "id":"cea2-sort",
     "kind":"sort",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"cea2-sort","title":{"it":"Per il dottor Kellogg","en":"For Doctor Kellogg"},"prompt":"Il dottore dice sì o no?","en":"Does the doctor say yes or no?","bins":[{"id":"si","it":"Sì","en":"Yes"},{"id":"no","it":"No","en":"No"}],"items":[{"it":"la carne","en":"meat","bin":"no","why":{"it":"Niente carne!","en":"No meat!"}},{"it":"il caffè","en":"coffee","bin":"no","why":{"it":"Niente caffè!","en":"No coffee!"}},{"it":"i fiocchi","en":"flakes","bin":"si","why":{"it":"Sono leggeri.","en":"They're light."}},{"it":"lo zucchero","en":"sugar","bin":"no","why":{"it":"Per lui è un nemico.","en":"For him it's an enemy."}},{"it":"l'acqua","en":"water","bin":"si","why":{"it":"Tanta acqua!","en":"Lots of water!"}},{"it":"l'alcol","en":"alcohol","bin":"no","why":{"it":"Niente alcol!","en":"No alcohol!"}}]}
    },
    {
     "id":"cea2-odd",
     "kind":"odd",
     "tags":["vocab:colazione"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non c'entra con la colazione?",
     "en":"Which word has nothing to do with breakfast?",
     "odd":3,
     "items":[{"it":"il cornetto","en":"the croissant","pic":"🥐"},{"it":"il cappuccino","en":"the cappuccino","pic":"☕"},{"it":"i fiocchi","en":"the flakes","pic":"🥣"},{"it":"il giudice","en":"the judge","pic":"⚖️"}],
     "why":{"it":"Il giudice è in tribunale, non a colazione.","en":"The judge is in court, not at breakfast."}
    },
    {
     "id":"cea2-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi gli anni.",
     "en":"Listen and type the years.",
     "items":[{"n":1894,"pre":"🌾"},{"n":1906,"pre":"🏭"},{"n":1952,"pre":"🐯"},{"n":1983,"pre":"📦"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"cea2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Nel 1906 Will ha fondato la sua ___. Ha aggiunto un po' di ___ ai fiocchi. Il mercoledì le signore facevano l'___ al droghiere e ricevevano una ___ gratis.",
     "answers":[["azienda"],["zucchero"],["occhiolino"],["scatola"]],
     "extra":["clinica","tigre"],
     "done":{"it":"Ottimo: ecco il marketing di Will.","en":"Excellent: that's Will's marketing."}
    },
    {
     "id":"cea2-chat",
     "kind":"chat",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cea2-chat","turns":[{"fox":{"it":"Buongiorno! Che cosa prendi a colazione?","en":"Good morning! What are you having for breakfast?"},"pick":{"before":"Un cappuccino e un ","after":", grazie.","words":[{"it":"cornetto"},{"it":"rullo","reply":{"it":"Un rullo? È per i fiocchi, non per la colazione!","en":"A roller? That's for flakes, not for breakfast!"}},{"it":"giudice","reply":{"it":"Un giudice al bar? No, grazie.","en":"A judge at the bar? No thanks."}}],"en":"A cappuccino and a croissant, please."}},{"fox":{"it":"Io invece prendo i fiocchi della tigre. Sono sani, vero?","en":"I'm having the tiger's flakes instead. They're healthy, right?"},"pick":{"before":"Insomma… hanno tanto ","after":".","words":[{"it":"zucchero"},{"it":"mercoledì","reply":{"it":"Mercoledì è il giorno dell'occhiolino, non un ingrediente!","en":"Wednesday is Wink Day, not an ingredient!"}},{"it":"inverno","reply":{"it":"L'inverno? Nei fiocchi? Ripensaci.","en":"Winter? In flakes? Think again."}}],"en":"Well… they have lots of sugar."}},{"fox":{"it":"Uffa. Allora domani prendo anch'io il cornetto. Ci vediamo qui alle otto?","en":"Oh well. Then tomorrow I'll have a croissant too. See you here at eight?"},"pick":{"before":"Va bene, a ","after":"!","words":[{"it":"domani"},{"it":"ieri","reply":{"it":"Ieri è già passato, purtroppo.","en":"Yesterday has already gone, sadly."}},{"it":"sempre","reply":{"it":"«A sempre»? Così è un po' troppo.","en":"'See you always'? That's a bit much."}}],"en":"OK, see you tomorrow!"}}],"end":{"it":"A domani. Il cornetto lo pago io.","en":"See you tomorrow. I'm paying for the croissant."}}
    }
   ],
   "makeItYours":{
    "prompt":"La tua colazione è più dolce o meno dolce di una colazione italiana?",
    "en":"Is your breakfast sweeter or less sweet than an Italian one?",
    "hints":["Compare your breakfast with cappuccino and cornetto: sweeter, healthier, faster? Use più … di and meno … di.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Cibo","it":"il pane","en":"bread"},
     {"group":"Cibo","it":"i cereali","en":"cereal"},
     {"group":"Cibo","it":"le uova","en":"eggs"},
     {"group":"Com'è","it":"più dolce","en":"sweeter"},
     {"group":"Com'è","it":"meno sano","en":"less healthy"},
     {"group":"Com'è","it":"più veloce","en":"faster"}
    ],
    "frames":[
     {"it":"A colazione mangio ___.","en":"For breakfast I eat …","options":[["pane e marmellata","i cereali","le uova"]]},
     {"it":"La mia colazione è ___ di una colazione italiana.","en":"My breakfast is … than an Italian breakfast.","options":[["più dolce","meno dolce","più lunga"]]},
     {"it":"Secondo me è ___.","en":"In my opinion it's …","options":[["più sana","meno sana","più buona"]]}
    ],
    "starter":"A colazione mangio…",
    "minWords":20,
    "lessonWords":["colazione","più","meno","dolce","sano","cornetto"],
    "example":"A colazione mangio pane e marmellata. La mia colazione è meno dolce di una colazione italiana, ma è più lunga. Secondo me è più sana.",
    "speaking":{
     "it":"Racconta la tua colazione a voce.",
     "en":"Tell us about your breakfast out loud."
    },
    "blocks":[
     {"type":"words","id":"cea2-words"},
     {"type":"exercise","ex":{"id":"cea2-y-build","kind":"build","en":"My breakfast is less sweet.","tiles":["La","mia","colazione","è","meno","dolce"],"extra":["più"],"tags":["grammar:g19"],"hint":"La mia colazione…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La prima sorpresa",
    "titleEn":"The first surprise",
    "fact":"Nel 1952 Tony non era solo: sulla scatola c'era anche un canguro, Katy. Alla fine i bambini hanno scelto la tigre.",
    "factEn":"In 1952 Tony wasn't alone: there was also a kangaroo, Katy, on the box. In the end the children chose the tiger.",
    "sourceIds":["tony-contest"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Battle Creek",
    "era":"1894 – 1983"
   },
   "images":[
    {
     "id":"ce-san",
     "src":"images/ce-sanitarium.avif",
     "title":"Battle Creek Sanitarium with tower.jpg",
     "creator":"The Willard Library (postcard)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Battle_Creek_Sanitarium_with_tower.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old coloured postcard of the Battle Creek Sanitarium: long yellow buildings and a tall tower with flags",
     "caption":"The Battle Creek Sanitarium on an old postcard.",
     "ratio":1.6215
    },
    {
     "id":"ce-flakes",
     "src":"images/ce-cornflakes.avif",
     "title":"Corn flakes in a bowl.jpg",
     "creator":"JIP",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Corn_flakes_in_a_bowl.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A white bowl of corn flakes with milk and a spoon",
     "caption":"Corn flakes with milk.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"lemelson",
     "label":"Lemelson Center (Smithsonian), «The Kellogg Brothers and the Corn Flake»",
     "url":"https://invention.si.edu/",
     "note":"1894 accidental flakes at the Battle Creek Sanitarium; W.K. Kellogg founded his company in 1906 and added sugar; 175,000 cases the first year; Wink Day 1907 in New York."
    },
    {
     "id":"wttw-tony",
     "label":"WTTW Chicago, «Ten Advertising Campaigns That Were Born in Chicago»",
     "url":"https://www.wttw.com/chicago-stories/real-mad-men/ten-advertising-campaigns-that-were-born-in-chicago",
     "note":"Leo Burnett created Tony the Tiger (1952) and, from 1954, the Marlboro Man."
    },
    {
     "id":"tony-contest",
     "label":"Tony the Tiger history",
     "url":"https://fafnir.phyast.pitt.edu/tony/history.html",
     "note":"In 1952 Tony shared the box with Katy the Kangaroo; other candidates Elmo the Elephant and Newt the Gnu. 'Sugar' dropped from the name in 1983."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/cereali@A1",
   "lessonKey":"marketing/cereali",
   "level":"A1",
   "minutes":15,
   "title":"I cereali a colazione",
   "titleEn":"Breakfast Cereal",
   "plainKickers":true,
   "labels":{
    "hook":"La colazione",
    "practice1":"Pattern",
    "practice2":"Ripasso: la colazione"
   },
   "hook":{
    "imageId":"ce-flakes",
    "question":"I corn flakes sono nati per i bambini?",
    "en":"Were corn flakes first made for children?",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, per i malati","en":"No, for the sick"},{"it":"No, per gli sportivi","en":"No, for athletes"}],
     "answer":"No: the first flakes were made in 1894 for the patients of a clinic."
    },
    "intro":{
     "it":"Buongiorno! Oggi parliamo di colazione: di fiocchi, di zucchero e di una tigre.",
     "en":"Good morning! Today we talk about breakfast: flakes, sugar and a tiger."
    },
    "warmup":[
     {"it":"la colazione","en":"breakfast"},
     {"it":"i fiocchi","en":"flakes"},
     {"it":"il latte","en":"milk"},
     {"it":"lo zucchero","en":"sugar"},
     {"it":"sano","en":"healthy"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"There's a pattern hiding in the cereal box. Let's shake it out."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about your breakfast."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: Cereal City, where breakfast was invented."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · la clinica",
     "title":"Una colazione da clinica",
     "titleEn":"A Breakfast from a Clinic",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"In Italia la colazione è dolce e veloce: un cappuccino e un cornetto al bar.","en":"In Italy breakfast is sweet and quick: a cappuccino and a croissant at the bar."},{"id":"a2","it":"Centotrent'anni fa, in America, la colazione è diversa.","en":"A hundred and thirty years ago, in America, breakfast is different."},{"id":"a3","it":"È una colazione pesante: carne, uova, patate e pane con il burro.","en":"It's a heavy breakfast: meat, eggs, potatoes and bread and butter."},{"id":"a4","it":"Tante persone mangiano troppo e hanno mal di pancia.","en":"Lots of people eat too much and have tummy ache."}]},{"type":"image","imageId":"ce-san","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a5","it":"A Battle Creek, una piccola città americana, c'è una clinica famosa.","en":"In Battle Creek, a small American town, there's a famous clinic."},{"id":"a6","it":"È come un grande albergo per la salute.","en":"It's like a big hotel for health."},{"id":"a7","it":"Il direttore è un medico, John Harvey Kellogg.","en":"The director is a doctor, John Harvey Kellogg."},{"id":"a8","it":"Per lui il cibo giusto è semplice: niente carne, niente caffè, niente alcol.","en":"For him the right food is simple: no meat, no coffee, no alcohol."},{"id":"a9","it":"E tanta acqua!","en":"And lots of water!"}]},{"type":"p","sentences":[{"id":"a10","it":"Nel 1894 il dottore e suo fratello Will cercano un pane leggero per i malati.","en":"In 1894 the doctor and his brother Will are looking for a light bread for the sick."},{"id":"a11","it":"Una sera dimenticano del grano cotto in cucina.","en":"One evening they forget some cooked wheat in the kitchen."},{"id":"a12","it":"Poi lo passano sotto un rullo… e il grano diventa tanti piccoli fiocchi!","en":"Then they put it through a roller… and the wheat becomes lots of little flakes!"}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! The first flakes were made for the sick, not for children."}},{"type":"steps","id":"cea1-steps","prompt":"Dal grano al fiocco: tocca i passi nell'ordine giusto.","en":"From wheat to flake: tap the steps in the right order.","steps":[{"it":"cuocere il grano","en":"cook the wheat","pic":"🌾"},{"it":"lasciarlo riposare","en":"let it rest","pic":"⏳"},{"it":"passarlo sotto il rullo","en":"put it through the roller","pic":"⚙️"},{"it":"tostare i fiocchi","en":"toast the flakes","pic":"🔥"}],"done":{"it":"Ecco i primi fiocchi della storia!","en":"Here are the first flakes in history!","pic":"🥣"}},{"type":"p","sentences":[{"id":"a13","it":"I fratelli tostano i fiocchi e li danno ai malati.","en":"The brothers toast the flakes and give them to the sick."},{"id":"a14","it":"Ai malati piacciono molto!","en":"The sick like them a lot!"},{"id":"a15","it":"Poi Will prova con il mais: i fiocchi di mais sono ancora più buoni e croccanti.","en":"Then Will tries corn: the corn flakes are even tastier and crunchier."},{"id":"a16","it":"E Will ha un'idea: vuole vendere i fiocchi a tutti, non solo ai malati.","en":"And Will has an idea: he wants to sell the flakes to everyone, not only to the sick."},{"id":"a17","it":"Ma al fratello l'idea non piace.","en":"But his brother doesn't like the idea."}]},{"type":"useful","id":"cea1-u-colazione","it":"Che cosa mangi a colazione?","en":"What do you eat for breakfast?","when":"When you chat about your day.","note":"«A colazione» = for breakfast. Answer: «Mangio…» (I eat…)."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · la pubblicità",
     "title":"Il giorno dell'occhiolino",
     "titleEn":"Wink Day",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Will lavora per tanti anni con il fratello.","en":"Will works with his brother for many years."},{"id":"b2","it":"Ma nel 1906 apre un'azienda tutta sua.","en":"But in 1906 he opens a company of his own."},{"id":"b3","it":"Mette un po' di zucchero nei fiocchi: così sono più buoni.","en":"He puts a little sugar in the flakes: that way they taste better."},{"id":"b4","it":"Il fratello John è arrabbiato: per lui lo zucchero fa male!","en":"His brother John is angry: for him sugar is bad for you!"},{"id":"b5","it":"I due fratelli litigano per tanti anni, anche davanti a un giudice.","en":"The two brothers argue for many years, even in front of a judge."}]},{"type":"p","sentences":[{"id":"b6","it":"Will ama la pubblicità.","en":"Will loves advertising."},{"id":"b7","it":"Nel 1907 a New York ha un'idea strana: il mercoledì è «il giorno dell'occhiolino».","en":"In 1907 in New York he has a strange idea: Wednesday is 'Wink Day'."},{"id":"b8","it":"Una signora va dal droghiere e gli fa l'occhiolino.","en":"A lady goes to the grocer's and winks at him."},{"id":"b9","it":"E il droghiere le regala una scatola di corn flakes!","en":"And the grocer gives her a box of corn flakes!"}]},{"type":"weekday","id":"cea1-wink","prompt":"Che giorno fai l'occhiolino al droghiere?","en":"Which day do you wink at the grocer?","days":["lunedì","martedì","mercoledì","giovedì","venerdì","sabato","domenica"],"answer":"mercoledì","wrong":{"it":"Oggi no, signora!","en":"Not today, madam!"},"done":{"it":"Mercoledì! Ecco la sua scatola di corn flakes.","en":"Wednesday! Here's your box of corn flakes."}},{"type":"p","sentences":[{"id":"b10","it":"È un'idea furba: la gente assaggia i fiocchi gratis, e poi li compra.","en":"It's a clever idea: people taste the flakes for free, and then they buy them."},{"id":"b11","it":"Sulle scatole c'è una ragazza sorridente con il mais in mano.","en":"On the boxes there's a smiling girl with corn in her hand."},{"id":"b12","it":"Le vendite crescono molto: il primo anno Will vende 175.000 casse di fiocchi!","en":"Sales grow a lot: in the first year Will sells 175,000 cases of flakes!"}]},{"type":"p","sentences":[{"id":"b13","it":"Anche altre persone vogliono vendere cereali.","en":"Other people want to sell cereal too."},{"id":"b14","it":"A Battle Creek nascono tante aziende, e la città ha un nuovo nome: «la città dei cereali».","en":"In Battle Creek lots of companies spring up, and the town gets a new name: 'Cereal City'."},{"id":"b15","it":"Ma presto arriva un cliente nuovo e molto importante: il bambino.","en":"But soon a new and very important customer arrives: the child."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · i bambini",
     "title":"La tigre e lo zucchero",
     "titleEn":"The Tiger and the Sugar",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Negli anni Cinquanta tante famiglie americane hanno la televisione.","en":"In the 1950s lots of American families have a television."},{"id":"c2","it":"Il sabato mattina, davanti alla televisione, ci sono i bambini.","en":"On Saturday mornings, in front of the television, there are the children."},{"id":"c3","it":"Guardano i cartoni animati… e la pubblicità.","en":"They watch cartoons… and the adverts."}]},{"type":"p","sentences":[{"id":"c4","it":"Nel 1952 Kellogg fa nuovi fiocchi, con lo zucchero sopra.","en":"In 1952 Kellogg makes new flakes, with sugar on top."},{"id":"c5","it":"Per la scatola cerca un animale simpatico.","en":"For the box it looks for a nice animal."},{"id":"c6","it":"Ci sono quattro animali: un canguro, un elefante, uno gnu e una tigre.","en":"There are four animals: a kangaroo, an elephant, a gnu and a tiger."},{"id":"c7","it":"Vince la tigre!","en":"The tiger wins!"},{"id":"c8","it":"Si chiama Tony.","en":"It's called Tony."}]},{"type":"p","sentences":[{"id":"c9","it":"Le scatole sono colorate, con giochi e personaggi.","en":"The boxes are colourful, with games and characters."},{"id":"c10","it":"A volte dentro c'è anche una sorpresa.","en":"Sometimes there's even a surprise inside."},{"id":"c11","it":"Ai bambini piacciono tanto!","en":"Children like them so much!"},{"id":"c12","it":"Al supermercato chiedono a mamma e papà proprio quella scatola.","en":"At the supermarket they ask mum and dad for that very box."}]},{"type":"p","sentences":[{"id":"c13","it":"Nel 1983 l'azienda toglie una parola dal nome: «Sugar», cioè zucchero.","en":"In 1983 the company takes one word out of the name: 'Sugar', that is, zucchero."},{"id":"c14","it":"Il nome cambia.","en":"The name changes."},{"id":"c15","it":"Ma lo zucchero nei fiocchi resta!","en":"But the sugar in the flakes stays!"}]},{"type":"cerealbox","id":"cea1-box","prompt":"Il nome sulla scatola: togli una parola.","en":"The name on the box: take one word away.","name":["SUGAR","FROSTED","FLAKES"],"remove":0,"mascot":"🐯","button":{"it":"Togli una parola","en":"Take a word away"},"q":{"it":"E lo zucchero dentro la scatola?","en":"And the sugar inside the box?"},"options":[{"it":"È ancora lì.","en":"It's still there.","ok":true},{"it":"Non c'è più.","en":"It's gone."}],"done":{"it":"Esatto: cambia il nome, non la ricetta.","en":"Exactly: the name changes, not the recipe."}},{"type":"p","sentences":[{"id":"c16","it":"Oggi in Italia tante persone mangiano ancora cappuccino e cornetto.","en":"Today in Italy lots of people still have a cappuccino and a croissant."},{"id":"c17","it":"Ma al supermercato ci sono tantissimi cereali, con tigri, scimmie e api sulle scatole.","en":"But at the supermarket there are loads of cereals, with tigers, monkeys and bees on the boxes."},{"id":"c18","it":"E tutto comincia in una clinica, con un po' di grano dimenticato.","en":"And it all starts in a clinic, with a bit of forgotten wheat."}]},{"type":"fox","line":{"expression":"wink","text":"Hospital food, a wink and a tiger. Breakfast never stood a chance."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"mal di stomaco",
     "en":"stomach ache"
    },
    {
     "it":"fare l'occhiolino",
     "en":"to wink"
    },
    {
     "it":"in regalo",
     "en":"as a gift, for free"
    },
    {
     "it":"per niente",
     "en":"not at all"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g50",
    "title":"Mi piace, ti piacciono: piacere",
    "titleEn":"I like, you like: piacere",
    "slides":[
     {"tab":"1","title":"Who likes? The thing is the subject","sub":"ai malati piacciono i fiocchi, al fratello l'idea non piace","columns":[{"head":"one thing","accent":true,"rows":[{"left":"l'idea","it":"al fratello non {piace}"},{"left":"il cornetto","it":"mi {piace}"}]},{"head":"many things","rows":[{"left":"i fiocchi","it":"ai malati {piacciono}"},{"left":"le scatole","it":"ai bambini {piacciono}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"cea1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g50"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"cea1-build",
     "kind":"build",
     "en":"Children like the colourful boxes.",
     "tiles":["Ai","bambini","piacciono","le","scatole","colorate"],
     "extra":["piace"],
     "tags":["grammar:g50"],
     "hint":"Ai bambini…",
     "explain":"Le scatole (plural) → piacciono."
    },
    {
     "id":"cea1-gap",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Ai malati ___ i fiocchi.",
     "en":"The sick like the flakes.",
     "answer":"piacciono",
     "choices":["piacciono","piace","piaci"],
     "tags":["grammar:g50"],
     "hint":"I fiocchi: plural.",
     "explain":"piacciono i fiocchi"
    },
    {
     "id":"cea1-order",
     "kind":"order",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Metti la storia in ordine.",
     "en":"Put the story in order.",
     "items":["Il grano resta in cucina tutta la sera.","I fratelli passano il grano sotto il rullo.","Will apre la sua azienda.","Arriva la tigre Tony."],
     "hint":"1894, 1894, 1906, 1952.",
     "explain":"Grano, rullo, azienda, tigre."
    },
    {
     "id":"cea1-sort",
     "kind":"sort",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"cea1-sort","title":{"it":"Per il dottor Kellogg","en":"For Doctor Kellogg"},"prompt":"Il dottore dice sì o no?","en":"Does the doctor say yes or no?","bins":[{"id":"si","it":"Sì","en":"Yes"},{"id":"no","it":"No","en":"No"}],"items":[{"it":"la carne","en":"meat","bin":"no","why":{"it":"Niente carne!","en":"No meat!"}},{"it":"il caffè","en":"coffee","bin":"no","why":{"it":"Niente caffè!","en":"No coffee!"}},{"it":"i fiocchi","en":"flakes","bin":"si","why":{"it":"Sono leggeri.","en":"They're light."}},{"it":"lo zucchero","en":"sugar","bin":"no","why":{"it":"Per lui è un nemico.","en":"For him it's an enemy."}},{"it":"l'acqua","en":"water","bin":"si","why":{"it":"Tanta acqua!","en":"Lots of water!"}},{"it":"l'alcol","en":"alcohol","bin":"no","why":{"it":"Niente alcol!","en":"No alcohol!"}}]}
    },
    {
     "id":"cea1-odd",
     "kind":"odd",
     "tags":["vocab:colazione"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non c'entra con la colazione?",
     "en":"Which word has nothing to do with breakfast?",
     "odd":3,
     "items":[{"it":"il cornetto","en":"the croissant","pic":"🥐"},{"it":"il cappuccino","en":"the cappuccino","pic":"☕"},{"it":"i fiocchi","en":"the flakes","pic":"🥣"},{"it":"il giudice","en":"the judge","pic":"⚖️"}],
     "why":{"it":"Il giudice è in tribunale, non a colazione.","en":"The judge is in court, not at breakfast."}
    },
    {
     "id":"cea1-lq",
     "kind":"listenq",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Luca e rispondi.",
     "en":"Listen to Luca and answer.",
     "lines":["Mi chiamo Luca e abito a Roma.","A colazione prendo un cappuccino e un cornetto al bar.","Il sabato mangio i cereali a casa, con il latte."],
     "questions":[{"q":{"it":"Dove abita Luca?","en":"Where does Luca live?"},"opts":[{"it":"a Roma","en":"in Rome","ok":true},{"it":"a Battle Creek","en":"in Battle Creek"},{"it":"a Milano","en":"in Milan"}]},{"q":{"it":"Che cosa prende al bar?","en":"What does he have at the bar?"},"opts":[{"it":"un cappuccino e un cornetto","en":"a cappuccino and a croissant","ok":true},{"it":"carne e uova","en":"meat and eggs"}]},{"q":{"it":"Quando mangia i cereali?","en":"When does he eat cereal?"},"opts":[{"it":"il lunedì","en":"on Mondays"},{"it":"il sabato","en":"on Saturdays","ok":true},{"it":"mai","en":"never"}]}],
     "done":{"it":"Bravo! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"cea1-chat",
     "kind":"chat",
     "tags":["story:part1","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"cea1-chat","turns":[{"fox":{"it":"Buongiorno! Che cosa prendi a colazione?","en":"Good morning! What are you having for breakfast?"},"pick":{"before":"Un cappuccino e un ","after":", grazie.","words":[{"it":"cornetto"},{"it":"rullo","reply":{"it":"Un rullo? È per i fiocchi, non per la colazione!","en":"A roller? That's for flakes, not for breakfast!"}},{"it":"giudice","reply":{"it":"Un giudice al bar? No, grazie.","en":"A judge at the bar? No thanks."}}],"en":"A cappuccino and a croissant, please."}},{"fox":{"it":"Io invece prendo i fiocchi della tigre. Sono sani, vero?","en":"I'm having the tiger's flakes instead. They're healthy, right?"},"pick":{"before":"Insomma… hanno tanto ","after":".","words":[{"it":"zucchero"},{"it":"mercoledì","reply":{"it":"Mercoledì è il giorno dell'occhiolino, non un ingrediente!","en":"Wednesday is Wink Day, not an ingredient!"}},{"it":"inverno","reply":{"it":"L'inverno? Nei fiocchi? Ripensaci.","en":"Winter? In flakes? Think again."}}],"en":"Well… they have lots of sugar."}},{"fox":{"it":"Uffa. Allora domani prendo anch'io il cornetto. Ci vediamo qui alle otto?","en":"Oh well. Then tomorrow I'll have a croissant too. See you here at eight?"},"pick":{"before":"Va bene, a ","after":"!","words":[{"it":"domani"},{"it":"ieri","reply":{"it":"Ieri è già passato, purtroppo.","en":"Yesterday has already gone, sadly."}},{"it":"sempre","reply":{"it":"«A sempre»? Così è un po' troppo.","en":"'See you always'? That's a bit much."}}],"en":"OK, see you tomorrow!"}}],"end":{"it":"A domani. Il cornetto lo pago io.","en":"See you tomorrow. I'm paying for the croissant."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa ti piace a colazione?",
    "en":"What do you like for breakfast?",
    "hints":["Say what you like and don't like for breakfast. Remember: mi piace + one thing, mi piacciono + many things.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Una cosa","it":"il caffè","en":"coffee"},
     {"group":"Una cosa","it":"il latte","en":"milk"},
     {"group":"Tante cose","it":"i cereali","en":"cereal"},
     {"group":"Tante cose","it":"le uova","en":"eggs"}
    ],
    "frames":[
     {"it":"A colazione mi piace ___.","en":"For breakfast I like …","options":[["il caffè","il latte","il cornetto"]]},
     {"it":"Mi piacciono ___.","en":"I like …","options":[["i cereali","le uova","i biscotti"]]},
     {"it":"Non mi piace ___.","en":"I don't like …","options":[["lo zucchero","il tè","la carne"]]}
    ],
    "starter":"A colazione mi piace…",
    "minWords":12,
    "lessonWords":["colazione","piace","piacciono","cornetto","latte"],
    "example":"A colazione mi piace il cappuccino. Mi piacciono anche i biscotti. Non mi piace la carne!",
    "speaking":{
     "it":"Racconta la tua colazione a voce.",
     "en":"Tell us about your breakfast out loud."
    },
    "blocks":[
     {"type":"words","id":"cea1-words"},
     {"type":"exercise","ex":{"id":"cea1-y-build","kind":"build","en":"I like cereal.","tiles":["Mi","piacciono","i","cereali"],"extra":["piace"],"tags":["grammar:g50"],"hint":"Mi…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La prima sorpresa",
    "titleEn":"The first surprise",
    "fact":"Nel 1952 Tony non era solo: sulla scatola c'era anche un canguro, Katy. Alla fine i bambini hanno scelto la tigre.",
    "factEn":"In 1952 Tony wasn't alone: there was also a kangaroo, Katy, on the box. In the end the children chose the tiger.",
    "sourceIds":["tony-contest"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Battle Creek",
    "era":"1894 – 1983"
   },
   "images":[
    {
     "id":"ce-san",
     "src":"images/ce-sanitarium.avif",
     "title":"Battle Creek Sanitarium with tower.jpg",
     "creator":"The Willard Library (postcard)",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Battle_Creek_Sanitarium_with_tower.jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"An old coloured postcard of the Battle Creek Sanitarium: long yellow buildings and a tall tower with flags",
     "caption":"The Battle Creek Sanitarium on an old postcard.",
     "ratio":1.6215
    },
    {
     "id":"ce-flakes",
     "src":"images/ce-cornflakes.avif",
     "title":"Corn flakes in a bowl.jpg",
     "creator":"JIP",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Corn_flakes_in_a_bowl.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A white bowl of corn flakes with milk and a spoon",
     "caption":"Corn flakes with milk.",
     "ratio":1.3333
    }
   ],
   "sources":[
    {
     "id":"lemelson",
     "label":"Lemelson Center (Smithsonian), «The Kellogg Brothers and the Corn Flake»",
     "url":"https://invention.si.edu/",
     "note":"1894 accidental flakes at the Battle Creek Sanitarium; W.K. Kellogg founded his company in 1906 and added sugar; 175,000 cases the first year; Wink Day 1907 in New York."
    },
    {
     "id":"wttw-tony",
     "label":"WTTW Chicago, «Ten Advertising Campaigns That Were Born in Chicago»",
     "url":"https://www.wttw.com/chicago-stories/real-mad-men/ten-advertising-campaigns-that-were-born-in-chicago",
     "note":"Leo Burnett created Tony the Tiger (1952) and, from 1954, the Marlboro Man."
    },
    {
     "id":"tony-contest",
     "label":"Tony the Tiger history",
     "url":"https://fafnir.phyast.pitt.edu/tony/history.html",
     "note":"In 1952 Tony shared the box with Katy the Kangaroo; other candidates Elmo the Elephant and Newt the Gnu. 'Sugar' dropped from the name in 1983."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "borse":{
  "journey":{
   "id":"marketing/borse@A2",
   "lessonKey":"marketing/borse",
   "level":"A2",
   "minutes":20,
   "title":"Le borse di lusso",
   "titleEn":"Luxury Handbags",
   "plainKickers":true,
   "labels":{
    "hook":"Le borse",
    "practice1":"Pattern",
    "practice2":"Ripasso: la borsa"
   },
   "hook":{
    "imageId":"bo-basket",
    "question":"Secondo te, una borsa può costare più di una casa?",
    "en":"Do you think a bag can cost more than a house?",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, mai","en":"No, never"},{"it":"Solo se è d'oro","en":"Only if it's made of gold"}],
     "answer":"Yes: in July 2025 the very first Birkin bag sold at auction in Paris for about €8.6 million."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di borse: perché una borsa può costare come un palazzo?",
     "en":"Hi! Today we talk about bags: why can a bag cost as much as a building?"
    },
    "warmup":[
     {"it":"la borsa","en":"bag"},
     {"it":"il lusso","en":"luxury"},
     {"it":"l'asta","en":"auction"},
     {"it":"il manico","en":"handle"},
     {"it":"la pelle","en":"leather"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This bag has a pattern stitched into it. Let's look closer."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: go shopping, at least in Italian."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the bag sketched on a sick bag."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'asta",
     "title":"Otto milioni per una borsa",
     "titleEn":"Eight Million for a Bag",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Parigi, 10 luglio 2025.","en":"Paris, 10 July 2025."},{"id":"a2","it":"Nella sala di una famosa casa d'aste ci sono collezionisti, giornalisti e telefoni pronti a squillare.","en":"In the room of a famous auction house there are collectors, journalists and telephones ready to ring."},{"id":"a3","it":"Tutti guardano la stessa cosa: una vecchia borsa di pelle nera.","en":"Everyone is looking at the same thing: an old black leather bag."},{"id":"a4","it":"Non è nuova e non è perfetta.","en":"It isn't new and it isn't perfect."},{"id":"a5","it":"È consumata e un po' rovinata, perché la sua prima proprietaria la usava tutti i giorni.","en":"It's worn and a bit damaged, because its first owner used it every day."},{"id":"a6","it":"Alla borsa è ancora attaccato un piccolo tagliaunghie.","en":"A small nail clipper is still attached to the bag."}]},{"type":"p","sentences":[{"id":"a7","it":"L'asta comincia da un milione di euro, e nella sala qualcuno trattiene il fiato.","en":"The auction starts at one million euros, and in the room someone holds their breath."}]},{"type":"auction","id":"boa2-auction","prompt":"L'asta: tocca «Offro di più!» e guarda il prezzo.","en":"The auction: tap 'I bid more!' and watch the price.","bids":[{"n":1,"it":"un milione di euro"},{"n":2,"it":"due milioni di euro"},{"n":4,"it":"quattro milioni di euro"},{"n":6,"it":"sei milioni di euro"},{"n":7,"it":"sette milioni di euro"}],"button":{"it":"Offro di più!","en":"I bid more!"},"hammer":{"it":"Aggiudicata!","en":"Sold!"},"done":{"it":"Sette milioni, più le commissioni: circa 8,6 milioni di euro.","en":"Seven million, plus fees: about 8.6 million euros."}},{"type":"p","sentences":[{"id":"a8","it":"Nove collezionisti fanno offerte: in sala, online e al telefono.","en":"Nine collectors make bids: in the room, online and on the phone."},{"id":"a9","it":"Il prezzo sale e sale, e dopo più di dieci minuti un collezionista giapponese vince con sette milioni.","en":"The price goes up and up, and after more than ten minutes a Japanese collector wins with seven million."},{"id":"a10","it":"Con le commissioni, il prezzo finale arriva a circa 8,6 milioni di euro.","en":"With the fees, the final price comes to about 8.6 million euros."},{"id":"a11","it":"Il record precedente per una borsa era di circa mezzo milione: questa volta il prezzo è più di quindici volte tanto.","en":"The previous record for a bag was about half a million: this time the price is more than fifteen times as much."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! A bag can cost more than a house: this one went for €8.6 million."}},{"type":"p","sentences":[{"id":"a12","it":"Con quei soldi si possono comprare diversi appartamenti, anche nel centro di Parigi.","en":"With that money you could buy several flats, even in the centre of Paris."},{"id":"a13","it":"Allora perché questa borsa vale così tanto?","en":"So why is this bag worth so much?"},{"id":"a14","it":"Non è d'oro e non ha diamanti.","en":"It isn't made of gold and it has no diamonds."},{"id":"a15","it":"Ma non è una borsa qualunque: è la prima Birkin di Hermès, la borsa più desiderata del mondo.","en":"But it isn't just any bag: it's the first Hermès Birkin, the most wanted bag in the world."},{"id":"a16","it":"E la sua storia comincia su un aereo.","en":"And its story begins on a plane."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'aereo",
     "title":"Un disegno sul sacchetto",
     "titleEn":"A Drawing on the Sick Bag",
     "blocks":[{"type":"image","imageId":"bo-basket","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b1","it":"Torniamo indietro di circa quarant'anni.","en":"Let's go back about forty years."},{"id":"b2","it":"Jane Birkin è un'attrice e cantante inglese che vive in Francia, e ha uno stile tutto suo.","en":"Jane Birkin is an English actress and singer who lives in France, and she has a style all of her own."},{"id":"b3","it":"Al posto della borsa porta sempre un semplice cesto di paglia, pieno di cose: quaderni, chiavi, biberon.","en":"Instead of a handbag she always carries a simple straw basket, full of things: notebooks, keys, baby bottles."},{"id":"b4","it":"Un giorno vola da Parigi a Londra.","en":"One day she flies from Paris to London."},{"id":"b5","it":"Mentre mette il cesto nella cappelliera, il cesto si apre e le sue cose cadono dappertutto.","en":"As she puts the basket in the overhead locker, it opens and her things fall everywhere."}]},{"type":"p","sentences":[{"id":"b6","it":"Accanto a lei è seduto un signore elegante, che la aiuta a raccogliere tutto: è Jean-Louis Dumas, il capo di Hermès.","en":"Next to her sits an elegant gentleman, who helps her pick everything up: it's Jean-Louis Dumas, the head of Hermès."},{"id":"b7","it":"Hermès è nata a Parigi nel 1837 come laboratorio di selle e finimenti per cavalli, e ancora oggi lavora la pelle a mano.","en":"Hermès was born in Paris in 1837 as a workshop making saddles and harnesses for horses, and it still works leather by hand today."},{"id":"b8","it":"Jane si lamenta: è una giovane mamma e non trova una borsa grande, pratica e bella.","en":"Jane complains: she's a young mother and can't find a bag that's big, practical and beautiful."},{"id":"b9","it":"Le borse eleganti sono tutte troppo piccole.","en":"Elegant bags are all too small."},{"id":"b10","it":"«Allora me la disegni», le dice lui.","en":"'Then draw it for me,' he tells her."},{"id":"b11","it":"E lei la disegna sull'unica carta che ha: il sacchetto per il mal d'aria.","en":"And she draws it on the only paper she has: the airsickness bag."}]},{"type":"sketch","id":"boa2-sketch","prompt":"Disegna la borsa sul sacchetto: tocca le parti.","en":"Draw the bag on the sick bag: tap the parts.","parts":[{"key":"handles","it":"i due manici","en":"the two handles"},{"key":"flap","it":"la patta","en":"the flap"},{"key":"lock","it":"il lucchetto","en":"the padlock"}],"done":{"it":"Ecco la Birkin!","en":"Here's the Birkin!"}},{"type":"p","sentences":[{"id":"b12","it":"Nel 1984 Hermès crea la borsa e le dà il nome dell'attrice: Birkin.","en":"In 1984 Hermès makes the bag and gives it the actress's name: Birkin."},{"id":"b13","it":"È grande e morbida, con due manici e un posto anche per i biberon.","en":"It's big and soft, with two handles and room for baby bottles too."},{"id":"b14","it":"La prima è per lei, con le sue iniziali, J.B.","en":"The first one is for her, with her initials, J.B."},{"id":"b15","it":"Ma il vero trucco del marketing arriva dopo: comprarne una diventa difficilissimo.","en":"But the real marketing trick comes later: buying one becomes extremely difficult."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'attesa",
     "title":"Non basta avere i soldi",
     "titleEn":"Money Isn't Enough",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Ogni Birkin è fatta a mano in Francia da un solo artigiano, dall'inizio alla fine.","en":"Every Birkin is made by hand in France by a single craftsman, from start to finish."},{"id":"c2","it":"L'artigiano sceglie la pelle, taglia i pezzi, li cuce con un punto speciale e lucida i bordi: ci vogliono almeno diciotto ore.","en":"The craftsman chooses the leather, cuts the pieces, sews them with a special stitch and polishes the edges: it takes at least eighteen hours."},{"id":"c3","it":"Alla fine mette il suo timbro sulla borsa.","en":"At the end he puts his stamp on the bag."},{"id":"c4","it":"Quante Birkin si fanno ogni anno?","en":"How many Birkins are made each year?"},{"id":"c5","it":"Hermès non lo dice.","en":"Hermès doesn't say."}]},{"type":"p","sentences":[{"id":"c6","it":"Ancora più strano: spesso non basta entrare in negozio con i soldi.","en":"Stranger still: often it isn't enough to walk into the shop with the money."},{"id":"c7","it":"Nelle vetrine le Birkin quasi non si vedono.","en":"You hardly ever see Birkins in the shop windows."},{"id":"c8","it":"Di solito prima bisogna diventare un buon cliente e comprare altre cose: foulard, scarpe, piatti, gioielli.","en":"Usually you first have to become a good customer and buy other things: scarves, shoes, plates, jewellery."},{"id":"c9","it":"Solo dopo, forse, il commesso offre una Birkin.","en":"Only afterwards, perhaps, does the sales assistant offer a Birkin."},{"id":"c10","it":"Per anni si è parlato di liste d'attesa lunghissime, di cinque o sei anni.","en":"For years people talked about very long waiting lists, of five or six years."}]},{"type":"shop","id":"boa2-shop","prompt":"In negozio: chiedi la borsa con gentilezza.","en":"In the shop: ask for the bag politely.","turns":[{"who":"them","it":"Buongiorno, desidera?","en":"Good morning, can I help you?"},{"who":"you","before":"","after":" una Birkin nera.","options":["Vorrei","Vorresti","Vorrebbe"],"answer":"Vorrei","en":"I'd like a black Birkin."},{"who":"them","it":"Mi dispiace, oggi non ne abbiamo. Ma potrebbe guardare i nostri foulard…","en":"I'm sorry, we haven't got any today. But you could look at our scarves…"},{"who":"you","before":"Allora ","after":" un foulard, grazie.","options":["prenderei","prenderebbe","prenderesti"],"answer":"prenderei","en":"Then I'd take a scarf, thank you."}],"done":{"it":"Ecco il trucco: prima il foulard, poi, forse, la Birkin.","en":"That's the trick: first the scarf, then, maybe, the Birkin."}},{"type":"p","sentences":[{"id":"c11","it":"È uno dei trucchi più vecchi del marketing: se una cosa è difficile da avere, la desideriamo ancora di più.","en":"It's one of the oldest tricks in marketing: if something is hard to get, we want it even more."},{"id":"c12","it":"Chi riesce a comprarla, poi, la mostra con orgoglio, come un premio.","en":"And whoever manages to buy one shows it off proudly, like a prize."},{"id":"c13","it":"Infatti una Birkin usata spesso costa più di una nuova, e c'è chi la considera un investimento, come l'oro o una casa.","en":"In fact a second-hand Birkin often costs more than a new one, and some people see it as an investment, like gold or a house."},{"id":"c14","it":"E la prima, quella del sacchetto, oggi vale otto milioni e mezzo.","en":"And the first one, the sick-bag one, is now worth eight and a half million."}]},{"type":"readmore","id":"boa2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un manico di bambù","en":"A bamboo handle"},"sentences":[{"id":"boa2-more-1","it":"Anche l'Italia ha una borsa famosa nata da un problema.","en":"Italy too has a famous bag born from a problem."},{"id":"boa2-more-2","it":"Firenze, 1947.","en":"Florence, 1947."},{"id":"boa2-more-3","it":"La guerra è finita da due anni e nel paese manca quasi tutto: il cibo, la benzina, i materiali.","en":"The war ended two years ago and the country is short of almost everything: food, petrol, materials."},{"id":"boa2-more-4","it":"Anche il cuoio è poco e costa tantissimo.","en":"Leather too is scarce and very expensive."},{"id":"boa2-more-5","it":"Gucci, un'azienda fiorentina nata nel 1921 come piccolo negozio di articoli in pelle, deve trovare una soluzione.","en":"Gucci, a Florentine company founded in 1921 as a small leather-goods shop, has to find a solution."},{"id":"boa2-more-6","it":"Gli artigiani provano allora con un materiale strano per una borsa: il bambù.","en":"So the craftsmen try a strange material for a bag: bamboo."},{"id":"boa2-more-7","it":"È leggero, resistente e non costa molto.","en":"It's light, strong and doesn't cost much."},{"id":"boa2-more-8","it":"Lo scaldano sul fuoco e, quando diventa morbido, lo piegano a mano fino a farlo diventare un semicerchio.","en":"They heat it over a flame and, when it goes soft, bend it by hand until it becomes a half circle."},{"id":"boa2-more-9","it":"Poi lo lucidano.","en":"Then they polish it."},{"id":"boa2-more-10","it":"Il risultato è un manico diverso da tutti gli altri.","en":"The result is a handle unlike any other."},{"id":"boa2-more-11","it":"Nasce così la borsa «Bamboo».","en":"That's how the 'Bamboo' bag was born."},{"id":"boa2-more-12","it":"All'inizio non ha nemmeno un nome, solo un numero: 0633.","en":"At first it doesn't even have a name, just a number: 0633."},{"id":"boa2-more-13","it":"Ma piace subito alle attrici e alle signore eleganti.","en":"But actresses and elegant ladies love it straight away."},{"id":"boa2-more-14","it":"Nel 1954 la porta Ingrid Bergman in un film girato tra le rovine di Pompei, «Viaggio in Italia».","en":"In 1954 Ingrid Bergman carries it in a film shot among the ruins of Pompeii, 'Journey to Italy'."},{"id":"boa2-more-15","it":"Ancora oggi gli artigiani di Gucci scaldano e piegano il bambù a mano, come nel 1947.","en":"Even today Gucci's craftsmen heat and bend the bamboo by hand, as in 1947."},{"id":"boa2-more-16","it":"Una mancanza è diventata un simbolo di lusso.","en":"A shortage became a symbol of luxury."}]},{"type":"fox","line":{"expression":"wink","text":"A basket, a sick bag and a lot of 'not today, madam'. That's luxury."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"una borsa qualunque",
     "en":"just any bag"
    },
    {
     "it":"trattenere il fiato",
     "en":"to hold your breath"
    },
    {
     "it":"mi dispiace",
     "en":"I'm sorry"
    },
    {
     "it":"con orgoglio",
     "en":"proudly"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g23",
    "title":"Vorrei, prenderei: il condizionale",
    "titleEn":"I'd like, I'd take: the conditional",
    "slides":[
     {"tab":"1","title":"The polite way to ask","sub":"vorrei una Birkin, potrebbe guardare i foulard","columns":[{"head":"volere","accent":true,"rows":[{"left":"io","it":"vorr{ei}"},{"left":"lui / lei","it":"vorr{ebbe}"}]},{"head":"prendere","rows":[{"left":"io","it":"prender{ei}"},{"left":"tu","it":"prender{esti}"}]},{"head":"potere","rows":[{"left":"lei (formal)","it":"potr{ebbe}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"boa2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g23"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"boa2-conj",
     "kind":"conj",
     "prompt":"Il condizionale di volere: completa la tabella.",
     "en":"The conditional of volere: complete the table.",
     "verb":{"it":"volere","en":"to want → would like"},
     "rows":[{"p":"io","a":"vorrei"},{"p":"tu","a":"vorresti"},{"p":"lui / lei","a":"vorrebbe"},{"p":"noi","a":"vorremmo"},{"p":"voi","a":"vorreste"},{"p":"loro","a":"vorrebbero"}],
     "tags":["grammar:g23"],
     "hint":"All forms start with vorr-.",
     "explain":"vorrei, vorresti, vorrebbe, vorremmo, vorreste, vorrebbero"
    },
    {
     "id":"boa2-pic",
     "kind":"pickimg",
     "tags":["vocab:borsa","vocab:cesto"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la borsa","en":"the bag","options":[{"pic":"👜","ok":true,"label":"bag"},{"pic":"🧳","label":"suitcase"},{"pic":"🎩","label":"hat"},{"pic":"🧤","label":"gloves"}]},{"it":"il cesto","en":"the basket","options":[{"pic":"🧺","ok":true,"label":"basket"},{"pic":"📦","label":"box"},{"pic":"🪣","label":"bucket"},{"pic":"🛒","label":"trolley"}]},{"it":"l'aereo","en":"the plane","options":[{"pic":"✈️","ok":true,"label":"plane"},{"pic":"🚂","label":"train"},{"pic":"🚗","label":"car"},{"pic":"⛵","label":"boat"}]},{"it":"la valigia","en":"the suitcase","options":[{"pic":"🧳","ok":true,"label":"suitcase"},{"pic":"👜","label":"bag"},{"pic":"🎒","label":"rucksack"},{"pic":"💼","label":"briefcase"}]}]
    },
    {
     "id":"boa2-lines",
     "kind":"lines",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"l'asta","en":"auction"},{"it":"il cesto","en":"basket"},{"it":"il manico","en":"handle"},{"it":"l'artigiano","en":"craftsman"},{"it":"il commesso","en":"sales assistant"}],
     "tags":["vocab:asta","vocab:manico"],
     "hint":"",
     "explain":""
    },
    {
     "id":"boa2-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":18,"pre":"⏱️"},{"n":1947,"pre":"🎋"},{"n":1984,"pre":"👜"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"boa2-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Sara e rispondi.",
     "en":"Listen to Sara and answer.",
     "lines":["Ieri sono entrata in un negozio di lusso a Parigi.","Ho chiesto una Birkin, ma il commesso ha detto: «Mi dispiace, oggi non ne abbiamo.»","Allora ho comprato un foulard. Forse l'anno prossimo!"],
     "questions":[{"q":{"it":"Dov'è Sara?","en":"Where is Sara?"},"opts":[{"it":"a Parigi","en":"in Paris","ok":true},{"it":"a Firenze","en":"in Florence"},{"it":"a Londra","en":"in London"}]},{"q":{"it":"Che cosa vuole?","en":"What does she want?"},"opts":[{"it":"una Birkin","en":"a Birkin","ok":true},{"it":"un cesto","en":"a basket"}]},{"q":{"it":"Che cosa compra alla fine?","en":"What does she buy in the end?"},"opts":[{"it":"un foulard","en":"a scarf","ok":true},{"it":"una Birkin","en":"a Birkin"},{"it":"niente","en":"nothing"}]}],
     "done":{"it":"Brava! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"boa2-odd",
     "kind":"odd",
     "tags":["vocab:borsa"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è una parte della borsa?",
     "en":"Which word isn't part of the bag?",
     "odd":3,
     "items":[{"it":"il manico","en":"the handle","pic":"🪢"},{"it":"la patta","en":"the flap","pic":"👜"},{"it":"il lucchetto","en":"the padlock","pic":"🔒"},{"it":"il commesso","en":"the sales assistant","pic":"🧑‍💼"}],
     "why":{"it":"Il commesso lavora nel negozio: non è una parte della borsa.","en":"The sales assistant works in the shop: he isn't part of the bag."}
    },
    {
     "id":"boa2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"👜","en":"the bag","answer":"la borsa","alt":["borsa"]},{"pic":"🧺","en":"the basket","answer":"il cesto","alt":["cesto"]}],
     "tags":["vocab:borsa","vocab:cesto"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa compreresti con otto milioni di euro?",
    "en":"What would you buy with eight million euros?",
    "hints":["Dream a little: what would you buy, where would you live, who would you help? Use the conditional: comprerei, vorrei, andrei.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"comprerei","en":"I'd buy"},
     {"group":"Verbi","it":"vorrei","en":"I'd like"},
     {"group":"Verbi","it":"regalerei","en":"I'd give"},
     {"group":"Cose","it":"una casa al mare","en":"a house by the sea"},
     {"group":"Cose","it":"un viaggio","en":"a trip"},
     {"group":"Cose","it":"una borsa","en":"a bag"}
    ],
    "frames":[
     {"it":"Con otto milioni comprerei ___.","en":"With eight million I'd buy …","options":[["una casa al mare","un'isola","una Birkin"]]},
     {"it":"Vorrei anche ___.","en":"I'd also like …","options":[["fare un viaggio","aiutare la mia famiglia","aprire un negozio"]]},
     {"it":"Ma non comprerei mai ___.","en":"But I'd never buy …","options":[["una borsa da otto milioni","un aereo","un castello"]]}
    ],
    "starter":"Con otto milioni comprerei…",
    "minWords":20,
    "lessonWords":["vorrei","comprerei","borsa","milioni","lusso"],
    "example":"Con otto milioni comprerei una casa al mare. Vorrei anche fare un viaggio con la mia famiglia. Ma non comprerei mai una borsa da otto milioni!",
    "speaking":{
     "it":"Racconta il tuo sogno a voce.",
     "en":"Tell us your dream out loud."
    },
    "blocks":[
     {"type":"words","id":"boa2-words"},
     {"type":"exercise","ex":{"id":"boa2-y-build","kind":"build","en":"I'd like a black bag.","tiles":["Vorrei","una","borsa","nera"],"extra":["voglio"],"tags":["grammar:g23"],"hint":"Vorrei…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Una borsa per beneficenza",
    "titleEn":"A bag for charity",
    "fact":"Nel 1994 Jane Birkin ha venduto la sua prima Birkin a un'asta di beneficenza. Trent'anni dopo, la stessa borsa è diventata la più cara del mondo.",
    "factEn":"In 1994 Jane Birkin sold her first Birkin at a charity auction. Thirty years later, the same bag became the most expensive in the world.",
    "sourceIds":["sothebys-birkin"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Parigi",
    "era":"1947 – 2025"
   },
   "images":[
    {
     "id":"bo-basket",
     "src":"images/bo-basket.avif",
     "title":"Locally made hand bag in Ghana.jpg",
     "creator":"Hasslaebetch",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Locally_made_hand_bag_in_Ghana.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A woven straw basket bag with two long leather handles",
     "caption":"A straw basket bag, like the one Jane Birkin carried.",
     "ratio":0.75
    }
   ],
   "sources":[
    {
     "id":"sothebys-birkin",
     "label":"Sotheby's, «The Original Birkin» (Paris, 10 July 2025)",
     "url":"https://www.sothebys.com/",
     "note":"Hammer price €7 million, about €8.6 million with fees; bidding opened at €1 million; nine collectors; sold to a Japanese private collector; nail clipper attached; previous handbag record about $513,000."
    },
    {
     "id":"hermes-birkin",
     "label":"Hermès and press histories of the Birkin",
     "url":"https://www.hermes.com/",
     "note":"1984 flight Paris–London, Jean-Louis Dumas, sketch on an airline sick bag; Hermès founded in Paris in 1837 as a harness workshop; each Birkin made by one artisan in about 18 hours; long waiting lists reported."
    },
    {
     "id":"gucci-bamboo",
     "label":"Gucci, «Gucci Bamboo 1947»",
     "url":"https://www.gucci.com/",
     "note":"Florence 1947: leather scarce after the war, handle of heated, hand-bent bamboo; product number 0633; Ingrid Bergman carried it in 'Viaggio in Italia' (1954)."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/borse@A1",
   "lessonKey":"marketing/borse",
   "level":"A1",
   "minutes":15,
   "title":"Le borse di lusso",
   "titleEn":"Luxury Handbags",
   "plainKickers":true,
   "labels":{
    "hook":"Le borse",
    "practice1":"Pattern",
    "practice2":"Ripasso: la borsa"
   },
   "hook":{
    "imageId":"bo-basket",
    "question":"Una borsa può costare più di una casa?",
    "en":"Can a bag cost more than a house?",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No","en":"No"},{"it":"Solo in America","en":"Only in America"}],
     "answer":"Yes: in July 2025 the very first Birkin bag sold at auction in Paris for about €8.6 million."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di una borsa molto, molto cara.",
     "en":"Hi! Today we talk about a very, very expensive bag."
    },
    "warmup":[
     {"it":"la borsa","en":"bag"},
     {"it":"il lusso","en":"luxury"},
     {"it":"l'asta","en":"auction"},
     {"it":"il manico","en":"handle"},
     {"it":"la pelle","en":"leather"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"This bag has a pattern stitched into it. Let's look closer."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: go shopping, at least in Italian."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the bag sketched on a sick bag."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · l'asta",
     "title":"Otto milioni per una borsa",
     "titleEn":"Eight Million for a Bag",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Parigi, luglio 2025.","en":"Paris, July 2025."},{"id":"a2","it":"Oggi c'è un'asta.","en":"Today there's an auction."},{"id":"a3","it":"Che cos'è un'asta?","en":"What's an auction?"},{"id":"a4","it":"Le persone vogliono comprare un oggetto speciale e fanno un'offerta.","en":"People want to buy a special object and make an offer."},{"id":"a5","it":"Chi offre di più vince.","en":"Whoever offers the most wins."}]},{"type":"p","sentences":[{"id":"a6","it":"Nella sala ci sono tante persone e tanti telefoni.","en":"In the room there are lots of people and lots of phones."},{"id":"a7","it":"Oggi l'oggetto speciale è una borsa nera.","en":"Today the special object is a black bag."},{"id":"a8","it":"Non è nuova: è vecchia e un po' rovinata.","en":"It isn't new: it's old and a bit damaged."},{"id":"a9","it":"Sulla borsa c'è anche un piccolo tagliaunghie.","en":"On the bag there's even a small nail clipper."},{"id":"a10","it":"Ma tutti la guardano.","en":"But everyone is looking at it."},{"id":"a11","it":"Il prezzo di partenza è un milione di euro!","en":"The starting price is one million euros!"}]},{"type":"auction","id":"boa1-auction","prompt":"L'asta: tocca «Offro di più!» e guarda il prezzo.","en":"The auction: tap 'I bid more!' and watch the price.","bids":[{"n":1,"it":"un milione di euro"},{"n":2,"it":"due milioni di euro"},{"n":4,"it":"quattro milioni di euro"},{"n":6,"it":"sei milioni di euro"},{"n":7,"it":"sette milioni di euro"}],"button":{"it":"Offro di più!","en":"I bid more!"},"hammer":{"it":"Aggiudicata!","en":"Sold!"},"done":{"it":"Sette milioni, più le commissioni: circa 8,6 milioni di euro.","en":"Seven million, plus fees: about 8.6 million euros."}},{"type":"p","sentences":[{"id":"a12","it":"Nove persone vogliono la borsa.","en":"Nine people want the bag."},{"id":"a13","it":"Fanno offerte nella sala, al computer e al telefono.","en":"They make offers in the room, on the computer and on the phone."},{"id":"a14","it":"Il prezzo sale e sale.","en":"The price goes up and up."},{"id":"a15","it":"Alla fine un collezionista giapponese compra la borsa.","en":"In the end a Japanese collector buys the bag."},{"id":"a16","it":"Il prezzo?","en":"The price?"},{"id":"a17","it":"Più di otto milioni di euro!","en":"More than eight million euros!"},{"id":"a18","it":"È la borsa più cara del mondo.","en":"It's the most expensive bag in the world."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Yes, a bag can cost more than a house."}},{"type":"p","sentences":[{"id":"a19","it":"Con questi soldi puoi comprare tante case.","en":"With this money you can buy lots of houses."},{"id":"a20","it":"Ma perché questa borsa costa così tanto?","en":"But why does this bag cost so much?"},{"id":"a21","it":"Non è d'oro.","en":"It isn't made of gold."},{"id":"a22","it":"Non ha diamanti.","en":"It has no diamonds."},{"id":"a23","it":"Ma è una borsa speciale: è la prima borsa Birkin di Hermès.","en":"But it's a special bag: it's the first Hermès Birkin bag."},{"id":"a24","it":"E la sua storia comincia su un aereo.","en":"And its story begins on a plane."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · l'aereo",
     "title":"Un disegno sul sacchetto",
     "titleEn":"A Drawing on the Sick Bag",
     "blocks":[{"type":"image","imageId":"bo-basket","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b1","it":"Sono gli anni Ottanta.","en":"It's the 1980s."},{"id":"b2","it":"Jane Birkin è un'attrice e una cantante inglese.","en":"Jane Birkin is an English actress and singer."},{"id":"b3","it":"Abita in Francia.","en":"She lives in France."},{"id":"b4","it":"Non ha una borsa: porta sempre un cesto di paglia, pieno di cose.","en":"She doesn't have a handbag: she always carries a straw basket, full of things."},{"id":"b5","it":"Un giorno vola da Parigi a Londra.","en":"One day she flies from Paris to London."},{"id":"b6","it":"Sull'aereo il cesto si apre, e tutte le sue cose cadono!","en":"On the plane the basket opens, and all her things fall out!"}]},{"type":"p","sentences":[{"id":"b7","it":"Vicino a lei c'è un signore gentile.","en":"Next to her there's a kind gentleman."},{"id":"b8","it":"Il signore la aiuta.","en":"The gentleman helps her."},{"id":"b9","it":"Si chiama Jean-Louis Dumas ed è il capo di Hermès, un'azienda francese molto famosa.","en":"His name is Jean-Louis Dumas and he's the head of Hermès, a very famous French company."},{"id":"b10","it":"Hermès fa borse e altri oggetti di pelle, tutti a mano.","en":"Hermès makes bags and other leather things, all by hand."}]},{"type":"p","sentences":[{"id":"b11","it":"Jane dice: «Ho un bambino piccolo e porto tante cose.","en":"Jane says: 'I have a small child and I carry lots of things."},{"id":"b12","it":"Ma non trovo una borsa grande e comoda.»","en":"But I can't find a big, comfortable bag.'"},{"id":"b13","it":"Lui risponde: «Allora la disegni!»","en":"He answers: 'Then draw it!'"},{"id":"b14","it":"Jane non ha un foglio.","en":"Jane doesn't have a sheet of paper."},{"id":"b15","it":"Allora disegna una borsa sul sacchetto dell'aereo.","en":"So she draws a bag on the plane's sick bag."}]},{"type":"sketch","id":"boa1-sketch","prompt":"Disegna la borsa sul sacchetto: tocca le parti.","en":"Draw the bag on the sick bag: tap the parts.","parts":[{"key":"handles","it":"i due manici","en":"the two handles"},{"key":"flap","it":"la patta","en":"the flap"},{"key":"lock","it":"il lucchetto","en":"the padlock"}],"done":{"it":"Ecco la Birkin!","en":"Here's the Birkin!"}},{"type":"p","sentences":[{"id":"b16","it":"Nel 1984 Hermès fa la borsa.","en":"In 1984 Hermès makes the bag."},{"id":"b17","it":"È grande e morbida, con due manici.","en":"It's big and soft, with two handles."},{"id":"b18","it":"Il nome?","en":"The name?"},{"id":"b19","it":"Birkin, come Jane!","en":"Birkin, like Jane!"},{"id":"b20","it":"La prima borsa è per lei.","en":"The first bag is for her."},{"id":"b21","it":"Ma per le altre persone, comprare una Birkin non è facile…","en":"But for other people, buying a Birkin isn't easy…"}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · l'attesa",
     "title":"Non basta avere i soldi",
     "titleEn":"Money Isn't Enough",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Una Birkin è fatta a mano in Francia, da una sola persona: un artigiano.","en":"A Birkin is made by hand in France, by one single person: a craftsman."},{"id":"c2","it":"L'artigiano taglia la pelle, cuce e pulisce la borsa.","en":"The craftsman cuts the leather, sews and cleans the bag."},{"id":"c3","it":"Per una borsa servono almeno diciotto ore di lavoro.","en":"One bag needs at least eighteen hours of work."},{"id":"c4","it":"Alla fine l'artigiano mette il suo timbro sulla borsa.","en":"At the end the craftsman puts his stamp on the bag."},{"id":"c5","it":"Ogni anno ci sono poche Birkin, e una Birkin nuova costa più di diecimila euro.","en":"Every year there are few Birkins, and a new Birkin costs more than ten thousand euros."}]},{"type":"p","sentences":[{"id":"c6","it":"E non puoi entrare in un negozio e comprarla subito.","en":"And you can't walk into a shop and buy one straight away."},{"id":"c7","it":"Nei negozi le Birkin non ci sono quasi mai.","en":"In the shops there are almost never any Birkins."},{"id":"c8","it":"Prima devi comprare altre cose: foulard, scarpe, gioielli.","en":"First you have to buy other things: scarves, shoes, jewellery."},{"id":"c9","it":"Poi, forse, il commesso ti offre una Birkin.","en":"Then, maybe, the sales assistant offers you a Birkin."},{"id":"c10","it":"Tante persone aspettano per anni!","en":"Lots of people wait for years!"}]},{"type":"shop","id":"boa1-shop","prompt":"In negozio: posso comprare una Birkin?","en":"In the shop: can I buy a Birkin?","turns":[{"who":"them","it":"Buongiorno!","en":"Good morning!"},{"who":"you","before":"","after":" comprare una Birkin?","options":["Posso","Puoi","Possono"],"answer":"Posso","en":"Can I buy a Birkin?"},{"who":"them","it":"Mi dispiace. Prima deve comprare altre cose.","en":"I'm sorry. First you have to buy other things."},{"who":"you","before":"Va bene. Allora ","after":" comprare un foulard.","options":["devo","deve","devi"],"answer":"devo","en":"All right. Then I have to buy a scarf."}],"done":{"it":"Ecco il trucco: prima il foulard, poi, forse, la Birkin.","en":"That's the trick: first the scarf, then, maybe, the Birkin."}},{"type":"p","sentences":[{"id":"c11","it":"È un trucco del marketing: se una cosa è difficile da avere, la vogliamo ancora di più.","en":"It's a marketing trick: if something is hard to get, we want it even more."},{"id":"c12","it":"Le persone con una Birkin sono contente e orgogliose: la mostrano a tutti.","en":"People with a Birkin are happy and proud: they show it to everyone."},{"id":"c13","it":"Per questo una Birkin usata a volte costa più di una nuova!","en":"That's why a second-hand Birkin sometimes costs more than a new one!"},{"id":"c14","it":"E la prima Birkin, la borsa di Jane, oggi vale più di otto milioni.","en":"And the first Birkin, Jane's bag, is now worth more than eight million."}]},{"type":"readmore","id":"boa1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Un manico di bambù","en":"A bamboo handle"},"sentences":[{"id":"boa1-more-1","it":"Anche l'Italia ha una borsa famosa.","en":"Italy has a famous bag too."},{"id":"boa1-more-2","it":"È nata a Firenze nel 1947.","en":"It was born in Florence in 1947."},{"id":"boa1-more-3","it":"La guerra è finita, e in Italia manca tutto.","en":"The war is over, and Italy is short of everything."},{"id":"boa1-more-4","it":"C'è poco cuoio, e costa tanto.","en":"There's little leather, and it costs a lot."},{"id":"boa1-more-5","it":"Gucci è un negozio di borse e oggetti di pelle.","en":"Gucci is a shop for bags and leather things."},{"id":"boa1-more-6","it":"Ma senza cuoio, come fa una borsa?","en":"But without leather, how does it make a bag?"},{"id":"boa1-more-7","it":"Gli artigiani di Gucci hanno un'idea: usano il bambù per il manico.","en":"Gucci's craftsmen have an idea: they use bamboo for the handle."},{"id":"boa1-more-8","it":"Il bambù è leggero, forte ed economico.","en":"Bamboo is light, strong and cheap."},{"id":"boa1-more-9","it":"Scaldano il bambù sul fuoco.","en":"They heat the bamboo over a flame."},{"id":"boa1-more-10","it":"Il bambù diventa morbido, e loro lo piegano a mano.","en":"The bamboo goes soft, and they bend it by hand."},{"id":"boa1-more-11","it":"Così il manico è un mezzo cerchio.","en":"So the handle is a half circle."},{"id":"boa1-more-12","it":"Nasce la borsa «Bamboo».","en":"The 'Bamboo' bag is born."},{"id":"boa1-more-13","it":"La borsa piace subito.","en":"People like the bag straight away."},{"id":"boa1-more-14","it":"Nel 1954 un'attrice famosa, Ingrid Bergman, porta la borsa in un film.","en":"In 1954 a famous actress, Ingrid Bergman, carries the bag in a film."},{"id":"boa1-more-15","it":"Il film è a Pompei!","en":"The film is set in Pompeii!"},{"id":"boa1-more-16","it":"Ancora oggi gli artigiani di Gucci piegano il bambù a mano, come nel 1947.","en":"Even today Gucci's craftsmen bend the bamboo by hand, as in 1947."}]},{"type":"fox","line":{"expression":"wink","text":"A basket, a sick bag and a lot of 'not today, madam'. That's luxury."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"una borsa qualunque",
     "en":"just any bag"
    },
    {
     "it":"trattenere il fiato",
     "en":"to hold your breath"
    },
    {
     "it":"mi dispiace",
     "en":"I'm sorry"
    },
    {
     "it":"con orgoglio",
     "en":"proudly"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g44",
    "title":"Posso, devo, voglio",
    "titleEn":"I can, I must, I want",
    "slides":[
     {"tab":"1","title":"potere, dovere, volere + infinitive","sub":"posso comprare, devo aspettare, vogliamo una Birkin","columns":[{"head":"potere","accent":true,"rows":[{"left":"io","it":"{posso} comprare"},{"left":"tu","it":"non {puoi} entrare"}]},{"head":"dovere","rows":[{"left":"io","it":"{devo} aspettare"},{"left":"tu","it":"{devi} comprare"}]},{"head":"volere","rows":[{"left":"noi","it":"la {vogliamo}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"boa1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g44"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"boa1-conj",
     "kind":"conj",
     "prompt":"Il verbo potere: completa la tabella.",
     "en":"The verb potere (can): complete the table.",
     "verb":{"it":"potere","en":"can, to be able to"},
     "rows":[{"p":"io","a":"posso"},{"p":"tu","a":"puoi"},{"p":"lui / lei","a":"può"},{"p":"noi","a":"possiamo"},{"p":"voi","a":"potete"},{"p":"loro","a":"possono"}],
     "tags":["grammar:g44"],
     "hint":"Io posso, tu puoi…",
     "explain":"posso, puoi, può, possiamo, potete, possono"
    },
    {
     "id":"boa1-pic",
     "kind":"pickimg",
     "tags":["vocab:borsa","vocab:cesto"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la borsa","en":"the bag","options":[{"pic":"👜","ok":true,"label":"bag"},{"pic":"🧳","label":"suitcase"},{"pic":"🎩","label":"hat"},{"pic":"🧤","label":"gloves"}]},{"it":"il cesto","en":"the basket","options":[{"pic":"🧺","ok":true,"label":"basket"},{"pic":"📦","label":"box"},{"pic":"🪣","label":"bucket"},{"pic":"🛒","label":"trolley"}]},{"it":"l'aereo","en":"the plane","options":[{"pic":"✈️","ok":true,"label":"plane"},{"pic":"🚂","label":"train"},{"pic":"🚗","label":"car"},{"pic":"⛵","label":"boat"}]},{"it":"la valigia","en":"the suitcase","options":[{"pic":"🧳","ok":true,"label":"suitcase"},{"pic":"👜","label":"bag"},{"pic":"🎒","label":"rucksack"},{"pic":"💼","label":"briefcase"}]}]
    },
    {
     "id":"boa1-lines",
     "kind":"lines",
     "prompt":"Collega la parola al significato.",
     "en":"Match each word with its meaning.",
     "pairs":[{"it":"l'asta","en":"auction"},{"it":"il cesto","en":"basket"},{"it":"il manico","en":"handle"},{"it":"l'artigiano","en":"craftsman"},{"it":"il commesso","en":"sales assistant"}],
     "tags":["vocab:asta","vocab:manico"],
     "hint":"",
     "explain":""
    },
    {
     "id":"boa1-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":18,"pre":"⏱️"},{"n":1947,"pre":"🎋"},{"n":1984,"pre":"👜"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"boa1-lq",
     "kind":"listenq",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Sara e rispondi.",
     "en":"Listen to Sara and answer.",
     "lines":["Mi chiamo Sara e sono a Parigi.","Voglio una Birkin, ma il commesso dice: «Oggi non c'è.»","Allora compro un foulard."],
     "questions":[{"q":{"it":"Dov'è Sara?","en":"Where is Sara?"},"opts":[{"it":"a Parigi","en":"in Paris","ok":true},{"it":"a Firenze","en":"in Florence"},{"it":"a Londra","en":"in London"}]},{"q":{"it":"Che cosa vuole?","en":"What does she want?"},"opts":[{"it":"una Birkin","en":"a Birkin","ok":true},{"it":"un cesto","en":"a basket"}]},{"q":{"it":"Che cosa compra alla fine?","en":"What does she buy in the end?"},"opts":[{"it":"un foulard","en":"a scarf","ok":true},{"it":"una Birkin","en":"a Birkin"},{"it":"niente","en":"nothing"}]}],
     "done":{"it":"Brava! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"boa1-odd",
     "kind":"odd",
     "tags":["vocab:borsa"],
     "hint":"",
     "explain":"",
     "prompt":"Quale parola non è una parte della borsa?",
     "en":"Which word isn't part of the bag?",
     "odd":3,
     "items":[{"it":"il manico","en":"the handle","pic":"🪢"},{"it":"la patta","en":"the flap","pic":"👜"},{"it":"il lucchetto","en":"the padlock","pic":"🔒"},{"it":"il commesso","en":"the sales assistant","pic":"🧑‍💼"}],
     "why":{"it":"Il commesso lavora nel negozio: non è una parte della borsa.","en":"The sales assistant works in the shop: he isn't part of the bag."}
    },
    {
     "id":"boa1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"👜","en":"the bag","answer":"la borsa","alt":["borsa"]},{"pic":"🧺","en":"the basket","answer":"il cesto","alt":["cesto"]}],
     "tags":["vocab:borsa","vocab:cesto"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa vuoi comprare? Che cosa puoi comprare?",
    "en":"What do you want to buy? What can you buy?",
    "hints":["Say what you want, what you can buy, and what you have to do first. Use voglio, posso, devo + infinitive.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"voglio","en":"I want"},
     {"group":"Verbi","it":"posso","en":"I can"},
     {"group":"Verbi","it":"devo","en":"I must"},
     {"group":"Cose","it":"una borsa","en":"a bag"},
     {"group":"Cose","it":"le scarpe","en":"shoes"},
     {"group":"Cose","it":"un foulard","en":"a scarf"}
    ],
    "frames":[
     {"it":"Voglio comprare ___.","en":"I want to buy …","options":[["una borsa","le scarpe","un foulard"]]},
     {"it":"Posso spendere ___.","en":"I can spend …","options":[["cento euro","poco","tanto"]]},
     {"it":"Prima devo ___.","en":"First I have to …","options":[["lavorare","risparmiare","aspettare"]]}
    ],
    "starter":"Voglio comprare…",
    "minWords":12,
    "lessonWords":["voglio","posso","devo","borsa","comprare"],
    "example":"Voglio comprare una borsa. Posso spendere cento euro. Prima devo risparmiare!",
    "speaking":{
     "it":"Dillo a voce.",
     "en":"Say it out loud."
    },
    "blocks":[
     {"type":"words","id":"boa1-words"},
     {"type":"exercise","ex":{"id":"boa1-y-build","kind":"build","en":"I can buy a bag.","tiles":["Posso","comprare","una","borsa"],"extra":["puoi"],"tags":["grammar:g44"],"hint":"Posso…","explain":""}}
    ]
   },
   "funFact":{
    "title":"Una borsa per beneficenza",
    "titleEn":"A bag for charity",
    "fact":"Nel 1994 Jane Birkin ha venduto la sua prima Birkin a un'asta di beneficenza. Trent'anni dopo, la stessa borsa è diventata la più cara del mondo.",
    "factEn":"In 1994 Jane Birkin sold her first Birkin at a charity auction. Thirty years later, the same bag became the most expensive in the world.",
    "sourceIds":["sothebys-birkin"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Parigi",
    "era":"1947 – 2025"
   },
   "images":[
    {
     "id":"bo-basket",
     "src":"images/bo-basket.avif",
     "title":"Locally made hand bag in Ghana.jpg",
     "creator":"Hasslaebetch",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Locally_made_hand_bag_in_Ghana.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":true,
     "alt":"A woven straw basket bag with two long leather handles",
     "caption":"A straw basket bag, like the one Jane Birkin carried.",
     "ratio":0.75
    }
   ],
   "sources":[
    {
     "id":"sothebys-birkin",
     "label":"Sotheby's, «The Original Birkin» (Paris, 10 July 2025)",
     "url":"https://www.sothebys.com/",
     "note":"Hammer price €7 million, about €8.6 million with fees; bidding opened at €1 million; nine collectors; sold to a Japanese private collector; nail clipper attached; previous handbag record about $513,000."
    },
    {
     "id":"hermes-birkin",
     "label":"Hermès and press histories of the Birkin",
     "url":"https://www.hermes.com/",
     "note":"1984 flight Paris–London, Jean-Louis Dumas, sketch on an airline sick bag; Hermès founded in Paris in 1837 as a harness workshop; each Birkin made by one artisan in about 18 hours; long waiting lists reported."
    },
    {
     "id":"gucci-bamboo",
     "label":"Gucci, «Gucci Bamboo 1947»",
     "url":"https://www.gucci.com/",
     "note":"Florence 1947: leather scarce after the war, handle of heated, hand-bent bamboo; product number 0633; Ingrid Bergman carried it in 'Viaggio in Italia' (1954)."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "red-bull":{
  "journey":{
   "id":"marketing/red-bull@A2",
   "lessonKey":"marketing/red-bull",
   "level":"A2",
   "minutes":20,
   "title":"Red Bull ti mette le ali",
   "titleEn":"Red Bull Gives You Wings",
   "plainKickers":true,
   "labels":{
    "hook":"Il toro rosso",
    "practice1":"Pattern",
    "practice2":"Ripasso: le ali"
   },
   "hook":{
    "imageId":"rb-capsule",
    "question":"Secondo te, da dove viene la ricetta della Red Bull?",
    "en":"Where do you think the Red Bull recipe comes from?",
    "prediction":{
     "options":[{"it":"Dall'Austria","en":"From Austria"},{"it":"Dalla Thailandia","en":"From Thailand"},{"it":"Dagli Stati Uniti","en":"From the United States"}],
     "answer":"From Thailand: Red Bull is based on Krating Daeng, a Thai drink invented in 1976."
    },
    "intro":{
     "it":"Ciao! Oggi seguiamo una lattina dalla Thailandia fino al cielo.",
     "en":"Hi! Today we follow a can from Thailand all the way up to the sky."
    },
    "warmup":[
     {"it":"la lattina","en":"can"},
     {"it":"le ali","en":"wings"},
     {"it":"stanco","en":"tired"},
     {"it":"l'energia","en":"energy"},
     {"it":"il volo","en":"flight"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"A pattern fell out of the sky. Let's catch it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about a trip. No parachute needed."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the jump from the edge of space."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Bangkok",
     "title":"Il toro rosso",
     "titleEn":"The Red Bull",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Nel 1982 un manager austriaco, Dietrich Mateschitz, è partito per un viaggio di lavoro in Asia.","en":"In 1982 an Austrian manager, Dietrich Mateschitz, set off on a business trip to Asia."},{"id":"a2","it":"Lavorava per un'azienda tedesca di dentifrici e passava la vita tra aeroporti, alberghi e riunioni.","en":"He worked for a German toothpaste company and spent his life between airports, hotels and meetings."},{"id":"a3","it":"Il fuso orario lo distruggeva: dormiva male, ed era sempre stanco morto.","en":"The time difference was destroying him: he slept badly, and he was always dead tired."}]},{"type":"clock","id":"rba2-clock","prompt":"Il fuso orario: che ore sono a Bangkok?","en":"The time difference: what time is it in Bangkok?","a":{"city":"Vienna","h":8},"b":{"city":"Bangkok","h":14},"q":{"it":"A Vienna sono le otto di mattina. A Bangkok sono sei ore più avanti.","en":"In Vienna it's eight in the morning. Bangkok is six hours ahead."},"options":[{"it":"Sono le due del pomeriggio.","en":"It's two in the afternoon."},{"it":"Sono le due di notte.","en":"It's two at night."},{"it":"Sono le otto di sera.","en":"It's eight in the evening."}],"answer":0,"done":{"it":"Le due del pomeriggio: Mateschitz ha sonno, ma è ora di lavorare.","en":"Two in the afternoon: Mateschitz is sleepy, but it's time to work."}},{"type":"image","imageId":"rb-krating","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a4","it":"A Bangkok ha assaggiato una bibita locale, dolcissima, venduta in piccole bottiglie di vetro marrone: si chiamava Krating Daeng, cioè «toro rosso».","en":"In Bangkok he tried a local drink, very sweet, sold in small brown glass bottles: it was called Krating Daeng, meaning 'red bull'."},{"id":"a5","it":"L'aveva inventata nel 1976 un farmacista thailandese, Chaleo Yoovidhya.","en":"A Thai pharmacist, Chaleo Yoovidhya, had invented it in 1976."},{"id":"a6","it":"La bevevano soprattutto camionisti e operai che lavoravano di notte, per restare svegli.","en":"It was drunk mostly by truck drivers and workers on night shifts, to stay awake."},{"id":"a7","it":"Mateschitz l'ha provata e si è sentito subito meglio.","en":"Mateschitz tried it and felt better straight away."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! The recipe comes from Thailand: Krating Daeng, 'red bull'."}},{"type":"p","sentences":[{"id":"a8","it":"Mateschitz ha capito che in Europa una bibita così non esisteva.","en":"Mateschitz realised that a drink like that didn't exist in Europe."},{"id":"a9","it":"Nel 1984 è tornato da Chaleo Yoovidhya e gli ha proposto un affare: fondare un'azienda insieme e portare la bibita in Europa.","en":"In 1984 he went back to Chaleo Yoovidhya and offered him a deal: to start a company together and bring the drink to Europe."},{"id":"a10","it":"Ognuno ha messo mezzo milione di dollari.","en":"Each of them put in half a million dollars."},{"id":"a11","it":"Prima, però, bisognava cambiare la ricetta per i gusti europei: meno dolce, con le bollicine, in una lattina alta e sottile, blu e argento.","en":"First, though, the recipe had to be changed for European tastes: less sweet, fizzy, in a tall thin can, blue and silver."},{"id":"a12","it":"Ci sono voluti tre anni di prove e di permessi.","en":"It took three years of tests and permits."},{"id":"a13","it":"E il nome?","en":"And the name?"},{"id":"a14","it":"È bastato tradurlo: Red Bull.","en":"Translating it was enough: Red Bull."}]},{"type":"useful","id":"rba2-u-stanco","it":"Sono stanco morto!","en":"I'm dead tired!","when":"After a long day or a long trip.","note":"A woman says «Sono stanca morta!» The adjectives match."}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · lo slogan",
     "title":"Le ali",
     "titleEn":"The Wings",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Il 1° aprile 1987, proprio il giorno dei pesci d'aprile, Red Bull è arrivata nei negozi austriaci.","en":"On 1 April 1987, April Fools' Day of all days, Red Bull arrived in Austrian shops."},{"id":"b2","it":"Costava molto più di una bibita normale e aveva un sapore strano, un po' da medicina.","en":"It cost much more than a normal soft drink and had a strange taste, a bit like medicine."},{"id":"b3","it":"Molti esperti dicevano: «Non funzionerà mai.»","en":"Many experts said: 'It'll never work.'"},{"id":"b4","it":"Ma Mateschitz non voleva una bibita normale: voleva una bibita diversa da tutte le altre.","en":"But Mateschitz didn't want a normal soft drink: he wanted a drink unlike all the others."}]},{"type":"p","sentences":[{"id":"b5","it":"E aveva uno slogan semplice e fortissimo:","en":"And he had a simple, very strong slogan:"}]},{"type":"tiles","id":"rba2-slogan","en":"Red Bull gives you wings.","tiles":["Red","Bull","ti","mette","le","ali"],"extra":["mi"],"note":"«Ti mette le ali» = it puts wings on you: ti = to you."},{"type":"p","sentences":[{"id":"b6","it":"Presto sono arrivati anche gli spot a cartoni animati, disegnati in modo semplice e un po' ironico.","en":"Soon came the cartoon adverts too, drawn simply and a little ironically."},{"id":"b7","it":"Ma l'idea più forte è stata un'altra: non solo pubblicità, ma esperienze.","en":"But the strongest idea was another one: not just advertising, but experiences."},{"id":"b8","it":"Red Bull regalava lattine agli studenti nelle università, organizzava feste e sponsorizzava gli sport più pericolosi: il paracadutismo, il deltaplano, lo snowboard e più tardi la Formula 1.","en":"Red Bull gave cans away to students at universities, organised parties and sponsored the most dangerous sports: skydiving, hang-gliding, snowboarding and later Formula 1."},{"id":"b9","it":"Dove c'era adrenalina, c'era una lattina blu e argento.","en":"Wherever there was adrenaline, there was a blue and silver can."}]},{"type":"p","sentences":[{"id":"b10","it":"All'inizio degli anni Novanta, a Vienna, è nato anche il «Flugtag», il giorno del volo.","en":"In the early 1990s, in Vienna, the 'Flugtag' was born too, the flying day."},{"id":"b11","it":"Squadre di persone normali costruiscono macchine volanti fatte in casa, a forma di animali, di panini giganti o di pianoforti, e si lanciano da una pedana alta sei metri sopra il fiume.","en":"Teams of ordinary people build home-made flying machines, shaped like animals, giant sandwiches or pianos, and launch themselves off a six-metre ramp above the river."},{"id":"b12","it":"Quasi tutte finiscono in acqua dopo pochi metri, tra le risate del pubblico.","en":"Almost all of them end up in the water after a few metres, to laughter from the crowd."},{"id":"b13","it":"Il volo più alto di Red Bull, però, doveva ancora arrivare.","en":"Red Bull's highest flight, though, was still to come."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il salto",
     "title":"Il salto",
     "titleEn":"The Jump",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Il 14 ottobre 2012, nel deserto del New Mexico, un enorme pallone pieno di elio è salito in cielo con una piccola capsula.","en":"On 14 October 2012, in the New Mexico desert, a huge helium balloon rose into the sky with a small capsule."},{"id":"c2","it":"Dentro c'era il paracadutista austriaco Felix Baumgartner, con una tuta speciale, quasi da astronauta.","en":"Inside was the Austrian skydiver Felix Baumgartner, in a special suit, almost an astronaut's."},{"id":"c3","it":"Il progetto si chiamava Red Bull Stratos, e la preparazione era durata cinque anni.","en":"The project was called Red Bull Stratos, and the preparation had taken five years."},{"id":"c4","it":"Dopo più di due ore il pallone è arrivato a 39 chilometri di altezza, quasi ai confini dello spazio.","en":"After more than two hours the balloon reached a height of 39 kilometres, almost at the edge of space."}]},{"type":"altitude","id":"rba2-alt","prompt":"Quanto in alto? Tocca i tre segni.","en":"How high? Tap the three markers.","max":40,"marks":[{"km":9,"pic":"🏔️","it":"l'Everest: nove chilometri","en":"Everest: nine kilometres"},{"km":11,"pic":"✈️","it":"un aereo: undici chilometri","en":"a plane: eleven kilometres"},{"km":39,"pic":"🎈","it":"il pallone di Felix: trentanove chilometri","en":"Felix's balloon: thirty-nine kilometres"}],"done":{"it":"Quattro volte più in alto dell'Everest!","en":"Four times higher than Everest!"}},{"type":"image","imageId":"rb-capsule","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"c5","it":"Felix è uscito dalla capsula, ha salutato e si è lanciato nel vuoto.","en":"Felix stepped out of the capsule, waved and threw himself into the void."},{"id":"c6","it":"È caduto per più di quattro minuti, più veloce del suono: nessuno l'aveva mai fatto senza un aereo o un razzo.","en":"He fell for more than four minutes, faster than sound: nobody had ever done it without a plane or a rocket."},{"id":"c7","it":"Poi ha aperto il paracadute ed è atterrato in piedi nel deserto.","en":"Then he opened his parachute and landed on his feet in the desert."}]},{"type":"p","sentences":[{"id":"c8","it":"Più di otto milioni di persone hanno seguito il salto in diretta su YouTube: era un record.","en":"More than eight million people followed the jump live on YouTube: it was a record."},{"id":"c9","it":"Sulla tuta, sulla capsula e sul pallone c'era sempre lo stesso logo.","en":"On the suit, on the capsule and on the balloon there was always the same logo."},{"id":"c10","it":"Nessuno lo chiamava pubblicità, ma l'ha guardato mezzo mondo.","en":"Nobody called it advertising, but half the world watched it."}]},{"type":"p","sentences":[{"id":"c11","it":"E le ali?","en":"And the wings?"},{"id":"c12","it":"Negli Stati Uniti un cliente ha fatto causa a Red Bull: secondo lui la bibita non dava più energia di un caffè, anche se la pubblicità prometteva di più.","en":"In the United States a customer sued Red Bull: in his view the drink gave no more energy than a coffee, even though the advertising promised more."},{"id":"c13","it":"L'azienda non ha ammesso nessuna colpa, ma nel 2014 ha accettato di pagare 13 milioni di dollari: a ogni cliente americano spettavano 10 dollari, oppure 15 dollari di Red Bull.","en":"The company admitted no fault, but in 2014 it agreed to pay 13 million dollars: each American customer was entitled to 10 dollars, or 15 dollars' worth of Red Bull."}]},{"type":"fox","line":{"expression":"wink","text":"Ten dollars each, and still nobody grew wings. Gravity: undefeated."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"stanco morto",
     "en":"dead tired"
    },
    {
     "it":"in diretta",
     "en":"live"
    },
    {
     "it":"fare causa",
     "en":"to sue"
    },
    {
     "it":"in piedi",
     "en":"on your feet"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g12",
    "title":"È salito, è caduta: il passato prossimo con essere",
    "titleEn":"Rose, fell: the passato prossimo with essere",
    "slides":[
     {"tab":"1","title":"Movement verbs take essere","sub":"il pallone è salito, Red Bull è arrivata, Felix è caduto","columns":[{"head":"maschile","accent":true,"rows":[{"left":"salire","it":"è salit{o}"},{"left":"cadere","it":"è cadut{o}"}]},{"head":"femminile","rows":[{"left":"arrivare","it":"è arrivat{a}"},{"left":"nascere","it":"è nat{a}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"rba2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g12"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"rba2-transform",
     "kind":"transform",
     "prompt":"Dal presente al passato prossimo: scegli la forma giusta.",
     "en":"From present to passato prossimo: choose the right form.",
     "items":[{"from":{"it":"Il pallone sale a 39 chilometri.","en":"The balloon rises to 39 kilometres."},"before":"Il pallone ","after":" a 39 chilometri.","options":["è salito","ha salito","è salita"],"answer":"è salito","en":"The balloon rose to 39 kilometres."},{"from":{"it":"Felix cade per quattro minuti.","en":"Felix falls for four minutes."},"before":"Felix ","after":" per quattro minuti.","options":["è caduto","ha caduto","sono caduto"],"answer":"è caduto","en":"Felix fell for four minutes."},{"from":{"it":"Red Bull arriva nei negozi.","en":"Red Bull arrives in the shops."},"before":"Red Bull ","after":" nei negozi.","options":["è arrivata","ha arrivato","è arrivato"],"answer":"è arrivata","en":"Red Bull arrived in the shops."}],
     "tags":["grammar:g12"],
     "hint":"Movement verbs take essere, and the participle agrees.",
     "explain":"è salito, è caduto, è arrivata (la bibita)."
    },
    {
     "id":"rba2-pic",
     "kind":"pickimg",
     "tags":["vocab:lattina","vocab:ali"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la lattina","en":"the can","options":[{"pic":"🥫","ok":true,"label":"can"},{"pic":"🍷","label":"glass"},{"pic":"🧸","label":"teddy"},{"pic":"🔨","label":"hammer"}]},{"it":"le ali","en":"the wings","options":[{"pic":"🪽","ok":true,"label":"wings"},{"pic":"🦶","label":"foot"},{"pic":"🌵","label":"cactus"},{"pic":"🎸","label":"guitar"}]},{"it":"il pallone","en":"the balloon","options":[{"pic":"🎈","ok":true,"label":"balloon"},{"pic":"🚲","label":"bike"},{"pic":"🍕","label":"pizza"},{"pic":"📺","label":"TV"}]},{"it":"il paracadute","en":"the parachute","options":[{"pic":"🪂","ok":true,"label":"parachute"},{"pic":"⛺","label":"tent"},{"pic":"☂️","label":"umbrella"},{"pic":"🏓","label":"ping pong"}]}]
    },
    {
     "id":"rba2-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":1982,"pre":"✈️"},{"n":1987,"pre":"🥫"},{"n":39,"pre":"🎈"},{"n":2012,"pre":"🪂"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"rba2-op",
     "kind":"orderpics",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Prima Mateschitz vola in Thailandia.","pic":"✈️","label":"plane"},{"it":"Poi beve il toro rosso.","pic":"🐂","label":"bull"},{"it":"Red Bull arriva nei negozi in Austria.","pic":"🥫","label":"can"},{"it":"Alla fine Felix salta dal pallone.","pic":"🎈","label":"balloon"}],
     "done":{"it":"Esatto: aereo, toro, lattina, pallone.","en":"Exactly: plane, bull, can, balloon."}
    },
    {
     "id":"rba2-odd",
     "kind":"odd",
     "tags":["vocab:sport"],
     "hint":"",
     "explain":"",
     "prompt":"Quale non è uno sport?",
     "en":"Which one isn't a sport?",
     "odd":3,
     "items":[{"it":"il paracadute","en":"parachuting","pic":"🪂"},{"it":"lo snowboard","en":"snowboarding","pic":"🏂"},{"it":"la Formula 1","en":"Formula 1","pic":"🏎️"},{"it":"il divano","en":"the sofa","pic":"🛋️"}],
     "why":{"it":"Sul divano non c'è adrenalina!","en":"There's no adrenaline on the sofa!"}
    },
    {
     "id":"rba2-gaps",
     "kind":"gaps",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Il pallone è salito a 39 ___ di altezza. Felix è uscito dalla ___ e si è lanciato. È caduto più veloce del ___. Poi ha aperto il ___ ed è atterrato in piedi.",
     "answers":[["chilometri"],["capsula"],["suono"],["paracadute"]],
     "extra":["lattina","fiume"],
     "done":{"it":"Perfetto: atterraggio riuscito.","en":"Perfect: landing successful."}
    },
    {
     "id":"rba2-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🥫","en":"the can","answer":"la lattina","alt":["lattina"]},{"pic":"🪽","en":"the wings","answer":"le ali","alt":["ali"]}],
     "tags":["vocab:lattina","vocab:ali"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Racconta un viaggio: dove sei andato e che cosa è successo?",
    "en":"Tell us about a trip: where did you go and what happened?",
    "hints":["Tell a trip in the past: when you left, where you arrived, what happened. Movement verbs take essere: sono partito/a, sono arrivato/a.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"sono partito","en":"I left"},
     {"group":"Verbi","it":"sono arrivata","en":"I arrived (f)"},
     {"group":"Verbi","it":"sono tornato","en":"I came back"},
     {"group":"Dove","it":"in aereo","en":"by plane"},
     {"group":"Dove","it":"in treno","en":"by train"},
     {"group":"Com'ero","it":"stanco morto","en":"dead tired"}
    ],
    "frames":[
     {"it":"L'anno scorso sono partito per ___.","en":"Last year I left for …","options":[["la Thailandia","Vienna","la Sicilia"]]},
     {"it":"Sono arrivato ___.","en":"I arrived …","options":[["di notte","in ritardo","stanco morto"]]},
     {"it":"Poi ___.","en":"Then …","options":[["sono andato al mare","sono salito in montagna","sono tornato a casa"]]}
    ],
    "starter":"L'anno scorso sono partito…",
    "minWords":20,
    "lessonWords":["partito","arrivato","andato","stanco","volo"],
    "example":"L'anno scorso sono partita per Vienna in aereo. Sono arrivata di notte, stanca morta. Il giorno dopo sono andata al museo e poi sono tornata a casa.",
    "speaking":{
     "it":"Racconta il viaggio a voce.",
     "en":"Tell us about the trip out loud."
    },
    "blocks":[
     {"type":"words","id":"rba2-words"},
     {"type":"exercise","ex":{"id":"rba2-y-build","kind":"build","en":"The balloon rose into the sky.","tiles":["Il","pallone","è","salito","in","cielo"],"extra":["ha"],"tags":["grammar:g12"],"hint":"Il pallone…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La capsula al museo",
    "titleEn":"The capsule in the museum",
    "fact":"La capsula di Felix Baumgartner oggi è in un museo dell'aria e dello spazio vicino a Washington, insieme alla sua tuta e al paracadute.",
    "factEn":"Felix Baumgartner's capsule is now in an air and space museum near Washington, together with his suit and parachute.",
    "imageId":"rb-capsule",
    "sourceIds":["smithsonian-stratos"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Salisburgo",
    "era":"1982 – 2012"
   },
   "images":[
    {
     "id":"rb-krating",
     "src":"images/rb-krating.avif",
     "title":"Red Gaur(Bull) can back.JPG",
     "creator":"Htra0497~commonswiki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Red_Gaur(Bull)_can_back.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"The back of a gold can of Krating Daeng, with a label that says Product of Thailand",
     "caption":"Krating Daeng, the Thai «red bull».",
     "ratio":0.75
    },
    {
     "id":"rb-capsule",
     "src":"images/rb-capsule.avif",
     "title":"Capsule from Sage Cheshire CAP1 'N502FB Red Bull Stratos' (51263864727).jpg",
     "creator":"Alan Wilson from Peterborough, Cambs, UK",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Capsule_from_Sage_Cheshire_CAP1_%E2%80%98N502FB_Red_Bull_Stratos%E2%80%99_(51263864727).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":true,
     "alt":"The silver Red Bull Stratos capsule on display in an aviation museum",
     "caption":"The Stratos capsule, now in a museum near Washington.",
     "ratio":0.6667
    }
   ],
   "sources":[
    {
     "id":"scmp-redbull",
     "label":"South China Morning Post, «The Red Bull story»",
     "url":"https://amp.scmp.com/lifestyle/food-drink/article/2156996/red-bull-story-how-worlds-top-energy-drink-began-thailand-it",
     "note":"Krating Daeng by Chaleo Yoovidhya (1976), small amber bottles, drunk by truck drivers; Mateschitz's 1984 deal; each invested $500,000; launch in Austria on 1 April 1987."
    },
    {
     "id":"smithsonian-stratos",
     "label":"National Air and Space Museum, «Red Bull Stratos»",
     "url":"https://www.airandspace.si.edu/stories/editorial/decade-since-red-bull-stratos",
     "note":"14 October 2012, Roswell, New Mexico; helium balloon to about 39 km; capsule now at the Udvar-Hazy Center."
    },
    {
     "id":"snopes-wings",
     "label":"Snopes, «Red Bull Gives You Wings» lawsuit",
     "url":"https://www.snopes.com/legal/redbullwings.asp",
     "note":"The 2014 $13 million settlement concerned claims of extra energy beyond caffeine, not literal wings; $10 cash or $15 of product per claimant; no admission of wrongdoing."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/red-bull@A1",
   "lessonKey":"marketing/red-bull",
   "level":"A1",
   "minutes":15,
   "title":"Red Bull ti mette le ali",
   "titleEn":"Red Bull Gives You Wings",
   "plainKickers":true,
   "labels":{
    "hook":"Il toro rosso",
    "practice1":"Pattern",
    "practice2":"Ripasso: le ali"
   },
   "hook":{
    "imageId":"rb-capsule",
    "question":"Red Bull è nata in Austria?",
    "en":"Was Red Bull born in Austria?",
    "prediction":{
     "options":[{"it":"Sì","en":"Yes"},{"it":"No, in Thailandia","en":"No, in Thailand"},{"it":"No, in America","en":"No, in America"}],
     "answer":"No: the recipe comes from Thailand, from a drink called Krating Daeng."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di una bibita, di un toro e di un salto dal cielo.",
     "en":"Hi! Today we talk about a drink, a bull and a jump from the sky."
    },
    "warmup":[
     {"it":"la lattina","en":"can"},
     {"it":"le ali","en":"wings"},
     {"it":"stanco","en":"tired"},
     {"it":"l'energia","en":"energy"},
     {"it":"il volo","en":"flight"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"A pattern fell out of the sky. Let's catch it."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: tell me about a trip. No parachute needed."
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the jump from the edge of space."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · Bangkok",
     "title":"Il toro rosso",
     "titleEn":"The Red Bull",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Nel 1982 un uomo austriaco, Dietrich Mateschitz, va in Thailandia per lavoro.","en":"In 1982 an Austrian man, Dietrich Mateschitz, goes to Thailand for work."},{"id":"a2","it":"Vende dentifrici.","en":"He sells toothpaste."},{"id":"a3","it":"Viaggia sempre in aereo: oggi è a Vienna, domani è a Bangkok.","en":"He always travels by plane: today he's in Vienna, tomorrow he's in Bangkok."},{"id":"a4","it":"Da Vienna a Bangkok ci sono più di dieci ore di volo!","en":"From Vienna to Bangkok it's more than ten hours' flight!"},{"id":"a5","it":"Dorme poco ed è sempre stanco.","en":"He sleeps little and he's always tired."}]},{"type":"clock","id":"rba1-clock","prompt":"Il fuso orario: che ore sono a Bangkok?","en":"The time difference: what time is it in Bangkok?","a":{"city":"Vienna","h":8},"b":{"city":"Bangkok","h":14},"q":{"it":"A Vienna sono le otto. A Bangkok sono sei ore di più.","en":"In Vienna it's eight o'clock. In Bangkok it's six hours more."},"options":[{"it":"Sono le due.","en":"It's two o'clock."},{"it":"Sono le sei.","en":"It's six o'clock."},{"it":"Sono le dieci.","en":"It's ten o'clock."}],"answer":0,"done":{"it":"Le due del pomeriggio: Mateschitz ha sonno, ma è ora di lavorare.","en":"Two in the afternoon: Mateschitz is sleepy, but it's time to work."}},{"type":"image","imageId":"rb-krating","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"a6","it":"A Bangkok beve una bibita thailandese.","en":"In Bangkok he drinks a Thai drink."},{"id":"a7","it":"Si chiama Krating Daeng: vuol dire «toro rosso».","en":"It's called Krating Daeng: it means 'red bull'."},{"id":"a8","it":"È in una piccola bottiglia di vetro.","en":"It comes in a small glass bottle."},{"id":"a9","it":"È molto dolce e dà energia.","en":"It's very sweet and gives you energy."},{"id":"a10","it":"La bevono i camionisti, la notte, per non dormire.","en":"Truck drivers drink it at night, so they don't fall asleep."},{"id":"a11","it":"Mateschitz la beve… e sta subito meglio!","en":"Mateschitz drinks it… and feels better straight away!"}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! Red Bull wasn't born in Austria: the recipe comes from Thailand."}},{"type":"p","sentences":[{"id":"a12","it":"Mateschitz ha un'idea: in Europa questa bibita non c'è!","en":"Mateschitz has an idea: this drink doesn't exist in Europe!"},{"id":"a13","it":"Va dall'inventore della bibita, Chaleo Yoovidhya.","en":"He goes to the drink's inventor, Chaleo Yoovidhya."},{"id":"a14","it":"Insieme fanno un'azienda.","en":"Together they start a company."},{"id":"a15","it":"Ma la bibita thailandese è troppo dolce per gli europei.","en":"But the Thai drink is too sweet for Europeans."},{"id":"a16","it":"Allora la cambiano: meno dolce, con le bollicine e in una lattina blu e argento.","en":"So they change it: less sweet, fizzy and in a blue and silver can."},{"id":"a17","it":"Il lavoro è lungo: ci vogliono tre anni.","en":"The work is long: it takes three years."},{"id":"a18","it":"E il nome?","en":"And the name?"},{"id":"a19","it":"È in inglese: Red Bull, cioè «toro rosso».","en":"It's in English: Red Bull, that is, 'toro rosso'."}]},{"type":"useful","id":"rba1-u-stanco","it":"Sono stanco morto!","en":"I'm dead tired!","when":"After a long day.","note":"A woman says «Sono stanca morta!»"}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · lo slogan",
     "title":"Le ali",
     "titleEn":"The Wings",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Il 1° aprile 1987 Red Bull arriva nei negozi in Austria.","en":"On 1 April 1987 Red Bull arrives in the shops in Austria."},{"id":"b2","it":"Costa tanto, più di una bibita normale.","en":"It costs a lot, more than a normal soft drink."},{"id":"b3","it":"E ha un sapore strano!","en":"And it has a strange taste!"},{"id":"b4","it":"Tanti dicono: non funziona!","en":"Lots of people say: it won't work!"},{"id":"b5","it":"Ma Mateschitz non vuole una bibita normale.","en":"But Mateschitz doesn't want a normal drink."},{"id":"b6","it":"Vuole una bibita speciale.","en":"He wants a special drink."},{"id":"b7","it":"E ha uno slogan facile, ma molto forte.","en":"And he has an easy but very strong slogan."},{"id":"b8","it":"Tutti lo ricordano:","en":"Everyone remembers it:"}]},{"type":"tiles","id":"rba1-slogan","en":"Red Bull gives you wings.","tiles":["Red","Bull","ti","mette","le","ali"],"extra":["mi"],"note":"«Ti mette le ali» = it puts wings on you: ti = to you."},{"type":"p","sentences":[{"id":"b9","it":"Red Bull non fa solo pubblicità.","en":"Red Bull doesn't just do advertising."},{"id":"b10","it":"Regala lattine agli studenti all'università e fa feste.","en":"It gives cans to students at university and throws parties."},{"id":"b11","it":"Paga gli sport pericolosi: il paracadute, lo snowboard e poi la Formula 1.","en":"It pays for dangerous sports: parachuting, snowboarding and then Formula 1."},{"id":"b12","it":"Dove c'è adrenalina, c'è Red Bull.","en":"Where there's adrenaline, there's Red Bull."}]},{"type":"p","sentences":[{"id":"b13","it":"A Vienna Red Bull fa anche il «Flugtag», il giorno del volo.","en":"In Vienna Red Bull also holds the 'Flugtag', the flying day."},{"id":"b14","it":"Le persone costruiscono una macchina volante a casa.","en":"People build a flying machine at home."},{"id":"b15","it":"A volte la macchina ha la forma di un animale, di un panino o di un pianoforte!","en":"Sometimes the machine is shaped like an animal, a sandwich or a piano!"},{"id":"b16","it":"Poi saltano da una pedana alta sei metri sul fiume.","en":"Then they jump off a six-metre ramp over the river."},{"id":"b17","it":"Quasi tutti cadono in acqua dopo pochi metri!","en":"Almost everyone falls into the water after a few metres!"},{"id":"b18","it":"Il pubblico ride e applaude.","en":"The crowd laughs and claps."},{"id":"b19","it":"Ma il volo più alto arriva dopo…","en":"But the highest flight comes later…"}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il salto",
     "title":"Il salto",
     "titleEn":"The Jump",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"È il 14 ottobre 2012.","en":"It's 14 October 2012."},{"id":"c2","it":"Nel deserto, in America, un grande pallone va in cielo.","en":"In the desert, in America, a big balloon goes up into the sky."},{"id":"c3","it":"Sotto il pallone c'è una piccola capsula, e dentro c'è un uomo: Felix Baumgartner.","en":"Under the balloon there's a small capsule, and inside there's a man: Felix Baumgartner."},{"id":"c4","it":"Felix è austriaco, come Red Bull.","en":"Felix is Austrian, like Red Bull."},{"id":"c5","it":"Porta una tuta speciale, come un astronauta.","en":"He wears a special suit, like an astronaut."},{"id":"c6","it":"Il pallone sale per più di due ore, fino a 39 chilometri!","en":"The balloon goes up for more than two hours, to 39 kilometres!"}]},{"type":"altitude","id":"rba1-alt","prompt":"Quanto in alto? Tocca i tre segni.","en":"How high? Tap the three markers.","max":40,"marks":[{"km":9,"pic":"🏔️","it":"l'Everest: nove chilometri","en":"Everest: nine kilometres"},{"km":11,"pic":"✈️","it":"un aereo: undici chilometri","en":"a plane: eleven kilometres"},{"km":39,"pic":"🎈","it":"il pallone di Felix: trentanove chilometri","en":"Felix's balloon: thirty-nine kilometres"}],"done":{"it":"Quattro volte più in alto dell'Everest!","en":"Four times higher than Everest!"}},{"type":"image","imageId":"rb-capsule","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"c7","it":"Felix apre la porta.","en":"Felix opens the door."},{"id":"c8","it":"Guarda giù: la Terra è lontanissima.","en":"He looks down: the Earth is very, very far away."},{"id":"c9","it":"Poi saluta e salta!","en":"Then he waves and jumps!"},{"id":"c10","it":"Cade per più di quattro minuti, più veloce del suono!","en":"He falls for more than four minutes, faster than sound!"},{"id":"c11","it":"Poi apre il paracadute e arriva a terra in piedi.","en":"Then he opens his parachute and lands on his feet."}]},{"type":"p","sentences":[{"id":"c12","it":"Otto milioni di persone guardano il salto su YouTube, nello stesso momento.","en":"Eight million people watch the jump on YouTube, at the same time."},{"id":"c13","it":"È un record!","en":"It's a record!"},{"id":"c14","it":"E dappertutto c'è il logo di Red Bull: sulla tuta, sulla capsula, sul pallone.","en":"And the Red Bull logo is everywhere: on the suit, on the capsule, on the balloon."},{"id":"c15","it":"È sport?","en":"Is it sport?"},{"id":"c16","it":"È pubblicità?","en":"Is it advertising?"},{"id":"c17","it":"È tutte e due le cose.","en":"It's both."}]},{"type":"p","sentences":[{"id":"c18","it":"E le ali?","en":"And the wings?"},{"id":"c19","it":"Un cliente americano dice: Red Bull non dà più energia di un caffè.","en":"An American customer says: Red Bull doesn't give you more energy than a coffee."},{"id":"c20","it":"Nel 2014 Red Bull paga 13 milioni di dollari, e ogni cliente americano può avere 10 dollari.","en":"In 2014 Red Bull pays 13 million dollars, and every American customer can get 10 dollars."},{"id":"c21","it":"Ma le ali, no: quelle non arrivano.","en":"But the wings, no: they don't arrive."}]},{"type":"fox","line":{"expression":"wink","text":"Ten dollars each, and still nobody grew wings. Gravity: undefeated."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"stanco morto",
     "en":"dead tired"
    },
    {
     "it":"in diretta",
     "en":"live"
    },
    {
     "it":"fare causa",
     "en":"to sue"
    },
    {
     "it":"in piedi",
     "en":"on your feet"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g10",
    "title":"Va, fa, dà, sta: verbi irregolari",
    "titleEn":"Goes, does, gives, is: irregular verbs",
    "slides":[
     {"tab":"1","title":"Four short, irregular verbs","sub":"va in Thailandia, fa feste, dà energia, sta meglio","columns":[{"head":"lui / lei","accent":true,"rows":[{"left":"andare","it":"{va}"},{"left":"fare","it":"{fa}"},{"left":"dare","it":"{dà}"},{"left":"stare","it":"{sta}"}]},{"head":"io","rows":[{"left":"andare","it":"{vado}"},{"left":"fare","it":"{faccio}"},{"left":"dare","it":"{do}"},{"left":"stare","it":"{sto}"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"rba1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g10"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"rba1-build",
     "kind":"build",
     "en":"Red Bull gives you energy.",
     "tiles":["Red","Bull","ti","dà","energia"],
     "extra":["da"],
     "tags":["grammar:g10"],
     "hint":"Red Bull ti…",
     "explain":"dà (with an accent) = gives."
    },
    {
     "id":"rba1-gap",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Mateschitz ___ in Thailandia per lavoro.",
     "en":"Mateschitz goes to Thailand for work.",
     "answer":"va",
     "choices":["va","vado","vanno"],
     "tags":["grammar:g10"],
     "hint":"Lui: andare → ?",
     "explain":"lui va"
    },
    {
     "id":"rba1-pic",
     "kind":"pickimg",
     "tags":["vocab:lattina","vocab:ali"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"la lattina","en":"the can","options":[{"pic":"🥫","ok":true,"label":"can"},{"pic":"🍷","label":"glass"},{"pic":"🧸","label":"teddy"},{"pic":"🔨","label":"hammer"}]},{"it":"le ali","en":"the wings","options":[{"pic":"🪽","ok":true,"label":"wings"},{"pic":"🦶","label":"foot"},{"pic":"🌵","label":"cactus"},{"pic":"🎸","label":"guitar"}]},{"it":"il pallone","en":"the balloon","options":[{"pic":"🎈","ok":true,"label":"balloon"},{"pic":"🚲","label":"bike"},{"pic":"🍕","label":"pizza"},{"pic":"📺","label":"TV"}]},{"it":"il paracadute","en":"the parachute","options":[{"pic":"🪂","ok":true,"label":"parachute"},{"pic":"⛺","label":"tent"},{"pic":"☂️","label":"umbrella"},{"pic":"🏓","label":"ping pong"}]}]
    },
    {
     "id":"rba1-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi i numeri.",
     "en":"Listen and type the numbers.",
     "items":[{"n":1982,"pre":"✈️"},{"n":1987,"pre":"🥫"},{"n":39,"pre":"🎈"},{"n":2012,"pre":"🪂"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"rba1-op",
     "kind":"orderpics",
     "tags":["story:part1","story:part2","story:part3"],
     "prompt":"Ascolta e metti le immagini nell'ordine giusto.",
     "en":"Listen and put the pictures in the right order.",
     "lines":[{"it":"Prima Mateschitz vola in Thailandia.","pic":"✈️","label":"plane"},{"it":"Poi beve il toro rosso.","pic":"🐂","label":"bull"},{"it":"Red Bull arriva nei negozi in Austria.","pic":"🥫","label":"can"},{"it":"Alla fine Felix salta dal pallone.","pic":"🎈","label":"balloon"}],
     "done":{"it":"Esatto: aereo, toro, lattina, pallone.","en":"Exactly: plane, bull, can, balloon."}
    },
    {
     "id":"rba1-odd",
     "kind":"odd",
     "tags":["vocab:sport"],
     "hint":"",
     "explain":"",
     "prompt":"Quale non è uno sport?",
     "en":"Which one isn't a sport?",
     "odd":3,
     "items":[{"it":"il paracadute","en":"parachuting","pic":"🪂"},{"it":"lo snowboard","en":"snowboarding","pic":"🏂"},{"it":"la Formula 1","en":"Formula 1","pic":"🏎️"},{"it":"il divano","en":"the sofa","pic":"🛋️"}],
     "why":{"it":"Sul divano non c'è adrenalina!","en":"There's no adrenaline on the sofa!"}
    },
    {
     "id":"rba1-lq",
     "kind":"listenq",
     "tags":["story:part1"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Marco e rispondi.",
     "en":"Listen to Marco and answer.",
     "lines":["Mi chiamo Marco e sono uno studente.","Domani ho un esame e stasera studio fino a tardi.","Non bevo Red Bull: bevo un caffè e poi vado a dormire."],
     "questions":[{"q":{"it":"Chi è Marco?","en":"Who is Marco?"},"opts":[{"it":"uno studente","en":"a student","ok":true},{"it":"un camionista","en":"a truck driver"},{"it":"un paracadutista","en":"a skydiver"}]},{"q":{"it":"Che cosa ha domani?","en":"What does he have tomorrow?"},"opts":[{"it":"un esame","en":"an exam","ok":true},{"it":"un volo","en":"a flight"}]},{"q":{"it":"Che cosa beve?","en":"What does he drink?"},"opts":[{"it":"Red Bull","en":"Red Bull"},{"it":"un caffè","en":"a coffee","ok":true},{"it":"acqua","en":"water"}]}],
     "done":{"it":"Bravo! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"rba1-translate",
     "kind":"vocab",
     "mode":"translate",
     "items":[{"pic":"🥫","en":"the can","answer":"la lattina","alt":["lattina"]},{"pic":"🪽","en":"the wings","answer":"le ali","alt":["ali"]}],
     "tags":["vocab:lattina","vocab:ali"],
     "hint":"",
     "explain":""
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa fai quando sei stanco?",
    "en":"What do you do when you're tired?",
    "hints":["Say what you do when you're tired: do you go somewhere, do you drink something, how are you after? Use vado, faccio, sto.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Verbi","it":"vado","en":"I go"},
     {"group":"Verbi","it":"faccio","en":"I do, I make"},
     {"group":"Verbi","it":"sto meglio","en":"I feel better"},
     {"group":"Cose","it":"un caffè","en":"a coffee"},
     {"group":"Cose","it":"una passeggiata","en":"a walk"}
    ],
    "frames":[
     {"it":"Quando sono stanco, vado ___.","en":"When I'm tired, I go …","options":[["a letto","al bar","in giardino"]]},
     {"it":"Faccio ___.","en":"I do/make …","options":[["una passeggiata","un caffè","una doccia"]]},
     {"it":"Poi sto ___.","en":"Then I feel …","options":[["meglio","bene","benissimo"]]}
    ],
    "starter":"Quando sono stanco…",
    "minWords":12,
    "lessonWords":["stanco","vado","faccio","sto"],
    "example":"Quando sono stanca, vado al bar. Faccio una pausa e bevo un caffè. Poi sto meglio!",
    "speaking":{
     "it":"Dillo a voce.",
     "en":"Say it out loud."
    },
    "blocks":[
     {"type":"words","id":"rba1-words"},
     {"type":"exercise","ex":{"id":"rba1-y-build","kind":"build","en":"Then I feel better.","tiles":["Poi","sto","meglio"],"extra":["sta"],"tags":["grammar:g10"],"hint":"Poi…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La capsula al museo",
    "titleEn":"The capsule in the museum",
    "fact":"La capsula di Felix Baumgartner oggi è in un museo dell'aria e dello spazio vicino a Washington, insieme alla sua tuta e al paracadute.",
    "factEn":"Felix Baumgartner's capsule is now in an air and space museum near Washington, together with his suit and parachute.",
    "imageId":"rb-capsule",
    "sourceIds":["smithsonian-stratos"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Salisburgo",
    "era":"1982 – 2012"
   },
   "images":[
    {
     "id":"rb-krating",
     "src":"images/rb-krating.avif",
     "title":"Red Gaur(Bull) can back.JPG",
     "creator":"Htra0497~commonswiki",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Red_Gaur(Bull)_can_back.JPG",
     "license":"CC BY-SA 3.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0",
     "modified":true,
     "alt":"The back of a gold can of Krating Daeng, with a label that says Product of Thailand",
     "caption":"Krating Daeng, the Thai «red bull».",
     "ratio":0.75
    },
    {
     "id":"rb-capsule",
     "src":"images/rb-capsule.avif",
     "title":"Capsule from Sage Cheshire CAP1 'N502FB Red Bull Stratos' (51263864727).jpg",
     "creator":"Alan Wilson from Peterborough, Cambs, UK",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Capsule_from_Sage_Cheshire_CAP1_%E2%80%98N502FB_Red_Bull_Stratos%E2%80%99_(51263864727).jpg",
     "license":"CC BY-SA 2.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/2.0",
     "modified":true,
     "alt":"The silver Red Bull Stratos capsule on display in an aviation museum",
     "caption":"The Stratos capsule, now in a museum near Washington.",
     "ratio":0.6667
    }
   ],
   "sources":[
    {
     "id":"scmp-redbull",
     "label":"South China Morning Post, «The Red Bull story»",
     "url":"https://amp.scmp.com/lifestyle/food-drink/article/2156996/red-bull-story-how-worlds-top-energy-drink-began-thailand-it",
     "note":"Krating Daeng by Chaleo Yoovidhya (1976), small amber bottles, drunk by truck drivers; Mateschitz's 1984 deal; each invested $500,000; launch in Austria on 1 April 1987."
    },
    {
     "id":"smithsonian-stratos",
     "label":"National Air and Space Museum, «Red Bull Stratos»",
     "url":"https://www.airandspace.si.edu/stories/editorial/decade-since-red-bull-stratos",
     "note":"14 October 2012, Roswell, New Mexico; helium balloon to about 39 km; capsule now at the Udvar-Hazy Center."
    },
    {
     "id":"snopes-wings",
     "label":"Snopes, «Red Bull Gives You Wings» lawsuit",
     "url":"https://www.snopes.com/legal/redbullwings.asp",
     "note":"The 2014 $13 million settlement concerned claims of extra energy beyond caffeine, not literal wings; $10 cash or $15 of product per claimant; no admission of wrongdoing."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 },
 "san-valentino":{
  "journey":{
   "id":"marketing/san-valentino@A2",
   "lessonKey":"marketing/san-valentino",
   "level":"A2",
   "minutes":20,
   "title":"San Valentino",
   "titleEn":"Valentine's Day",
   "plainKickers":true,
   "labels":{
    "hook":"La festa degli innamorati",
    "practice1":"Pattern",
    "practice2":"Ripasso: San Valentino"
   },
   "hook":{
    "imageId":"sv-hayez",
    "question":"Secondo te, chi ha legato per primo San Valentino all'amore?",
    "en":"Who do you think first linked Saint Valentine with love?",
    "prediction":{
     "options":[{"it":"Un poeta","en":"A poet"},{"it":"Un'azienda di cioccolato","en":"A chocolate company"},{"it":"Un papa","en":"A pope"}],
     "answer":"A poet: around 1382 Geoffrey Chaucer wrote that on Saint Valentine's Day the birds choose their partners."
    },
    "intro":{
     "it":"Ciao! Oggi scopriamo come la festa di un santo è diventata la festa dei cuori… e dei cioccolatini.",
     "en":"Hi! Today we find out how a saint's day became the day of hearts… and chocolates."
    },
    "warmup":[
     {"it":"l'amore","en":"love"},
     {"it":"il cuore","en":"heart"},
     {"it":"il bigliettino","en":"little note"},
     {"it":"il cioccolatino","en":"chocolate"},
     {"it":"innamorato","en":"in love"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Every love story has a pattern. This one is grammatical."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: who gets a note from you?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the chocolate that was almost called «punch»."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il poeta",
     "title":"Gli uccelli di San Valentino",
     "titleEn":"Saint Valentine's Birds",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Il 14 febbraio è la festa di San Valentino.","en":"14 February is Saint Valentine's Day."},{"id":"a2","it":"Ma chi era Valentino?","en":"But who was Valentine?"},{"id":"a3","it":"Nei primi secoli del cristianesimo ci sono stati diversi santi con questo nome.","en":"In the first centuries of Christianity there were several saints with this name."},{"id":"a4","it":"Secondo la tradizione, il nostro Valentino era vescovo di Terni, in Umbria, ed è morto martire nel terzo secolo.","en":"According to tradition, our Valentine was bishop of Terni, in Umbria, and died a martyr in the third century."},{"id":"a5","it":"Ancora oggi a Terni c'è una basilica a lui dedicata.","en":"Even today in Terni there's a basilica dedicated to him."},{"id":"a6","it":"Nelle storie antiche sulla sua vita, però, di innamorati non si parla mai: si parla di malati guariti e di miracoli.","en":"In the old stories about his life, though, lovers are never mentioned: they talk about the sick being healed and about miracles."}]},{"type":"p","sentences":[{"id":"a7","it":"L'amore è arrivato molto più tardi, con un poeta inglese, Geoffrey Chaucer, il padre della letteratura inglese.","en":"Love arrived much later, with an English poet, Geoffrey Chaucer, the father of English literature."},{"id":"a8","it":"Verso il 1382 ha scritto una poesia in cui la Natura chiama a raccolta tutti gli uccelli proprio nel giorno di San Valentino.","en":"Around 1382 he wrote a poem in which Nature gathers all the birds together on Saint Valentine's Day itself."},{"id":"a9","it":"Ognuno deve scegliere il suo compagno: c'è chi canta, chi discute e chi non sa decidere.","en":"Each one has to choose its partner: some sing, some argue and some can't decide."}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! It was a poet: Chaucer, around 1382, with a sky full of birds choosing partners."}},{"type":"pairs","id":"sva2-birds","prompt":"Ognuno con il suo compagno: collega l'uccello alla parola.","en":"Everyone with their partner: match each bird with its word.","items":[{"pic":"🕊️","it":"la colomba","en":"the dove"},{"pic":"🦆","it":"l'anatra","en":"the duck"},{"pic":"🦉","it":"il gufo","en":"the owl"},{"pic":"🦢","it":"il cigno","en":"the swan"}],"done":{"it":"Tutti hanno trovato il compagno. Buon San Valentino, uccellini!","en":"Everyone has found a partner. Happy Valentine's Day, little birds!"}},{"type":"p","sentences":[{"id":"a10","it":"Nessuno sa se Chaucer ha inventato questa idea o se l'ha solo raccolta.","en":"Nobody knows whether Chaucer invented this idea or just picked it up."},{"id":"a11","it":"Ma dopo di lui altri poeti hanno scritto versi d'amore per il 14 febbraio, e gli innamorati hanno cominciato a scambiarsi bigliettini.","en":"But after him other poets wrote love verses for 14 February, and lovers began exchanging little notes."},{"id":"a12","it":"Per secoli, però, li hanno scritti a mano, uno per uno.","en":"For centuries, though, they wrote them by hand, one by one."},{"id":"a13","it":"Poi sono arrivate le macchine da stampa… e i negozi.","en":"Then came the printing presses… and the shops."}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Perugia",
     "title":"Biglietti e Baci",
     "titleEn":"Cards and Kisses",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Nell'Ottocento, in America, il biglietto di San Valentino è diventato un prodotto.","en":"In the nineteenth century, in America, the Valentine's card became a product."},{"id":"b2","it":"Nel 1847 Esther Howland, una ragazza di diciannove anni di Worcester, nel Massachusetts, ha ricevuto un biglietto inglese pieno di pizzi e fiori di carta.","en":"In 1847 Esther Howland, a nineteen-year-old girl from Worcester, Massachusetts, received an English card full of lace and paper flowers."},{"id":"b3","it":"Ha pensato: posso farlo anch'io.","en":"She thought: I can do that too."},{"id":"b4","it":"Ha convinto il padre, che aveva una cartoleria, a ordinare carta pizzo dall'Inghilterra, ha chiamato le amiche ad aiutarla e ha cominciato a venderli a migliaia.","en":"She persuaded her father, who had a stationery shop, to order lace paper from England, got her friends to help her and started selling them by the thousand."},{"id":"b5","it":"Poi sono arrivate le cartoline stampate, le scatole di cioccolatini a forma di cuore e i mazzi di rose rosse.","en":"Then came printed cards, heart-shaped boxes of chocolates and bunches of red roses."}]},{"type":"image","imageId":"sv-baci","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b6","it":"E in Italia?","en":"And in Italy?"},{"id":"b7","it":"Nel 1922, a Perugia, Luisa Spagnoli lavorava nella fabbrica di cioccolato Perugina, che aveva fondato con il marito e alcuni soci.","en":"In 1922, in Perugia, Luisa Spagnoli worked in the Perugina chocolate factory, which she had founded with her husband and some partners."},{"id":"b8","it":"Ha notato che ogni giorno si buttavano via tanti pezzetti di nocciola avanzati.","en":"She noticed that every day lots of leftover bits of hazelnut were thrown away."},{"id":"b9","it":"Allora li ha mescolati con il cioccolato e ci ha messo sopra una nocciola intera.","en":"So she mixed them with chocolate and put a whole hazelnut on top."},{"id":"b10","it":"È nato così un cioccolatino nuovo, dalla forma un po' irregolare.","en":"That's how a new chocolate was born, with a slightly irregular shape."}]},{"type":"p","sentences":[{"id":"b11","it":"Poi il grafico Federico Seneca gli ha dato la carta argentata con le stelle blu e una scatola blu con due innamorati, ispirata a un quadro famoso, «Il bacio» di Hayez.","en":"Then the graphic designer Federico Seneca gave it the silver paper with blue stars and a blue box with two lovers, inspired by a famous painting, Hayez's 'The Kiss'."},{"id":"b12","it":"E ha avuto un'idea geniale: dentro ogni cioccolatino, un bigliettino con una frase d'amore.","en":"And he had a brilliant idea: inside every chocolate, a little note with a love message."},{"id":"b13","it":"Il nome del cioccolatino?","en":"The chocolate's name?"},{"id":"b14","it":"Bacio.","en":"Bacio (kiss)."}]},{"type":"bacio","id":"sva2-bacio","prompt":"Apri i Baci e leggi i bigliettini.","en":"Open the Baci and read the notes.","notes":[{"it":"Mi manchi.","en":"I miss you."},{"it":"Ti penso sempre.","en":"I think of you all the time."},{"it":"Sei la mia persona preferita.","en":"You're my favourite person."}],"done":{"it":"Tre frasi da usare: a San Valentino, e anche negli altri giorni.","en":"Three phrases to use: on Valentine's Day, and on other days too."}},{"type":"readmore","id":"sva2-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Doveva chiamarsi Cazzotto","en":"It was going to be called 'Punch'"},"sentences":[{"id":"sva2-more-1","it":"Oggi il Bacio Perugina è il cioccolatino degli innamorati.","en":"Today the Bacio Perugina is the lovers' chocolate."},{"id":"sva2-more-2","it":"Ma il suo primo nome era molto meno romantico.","en":"But its first name was much less romantic."},{"id":"sva2-more-3","it":"Con la sua forma irregolare, il cioccolatino ricordava una mano chiusa, con le nocche in fuori: un pugno.","en":"With its irregular shape, the chocolate looked like a closed hand, knuckles out: a fist."},{"id":"sva2-more-4","it":"Per questo, all'inizio, lo chiamavano «Cazzotto».","en":"That's why, at first, they called it 'Cazzotto' (punch)."},{"id":"sva2-more-5","it":"Secondo la storia, è stato Giovanni Buitoni, uno dei soci dell'azienda, a cambiare tutto.","en":"According to the story, it was Giovanni Buitoni, one of the company's partners, who changed everything."},{"id":"sva2-more-6","it":"Ha detto più o meno così: «Chi entra in un negozio a chiedere un cazzotto?»","en":"He said something like: 'Who walks into a shop to ask for a punch?'"},{"id":"sva2-more-7","it":"Aveva ragione: meglio un bacio.","en":"He was right: a kiss is better."},{"id":"sva2-more-8","it":"E poi c'è una leggenda.","en":"And then there's a legend."},{"id":"sva2-more-9","it":"Si racconta che Luisa e Giovanni erano innamorati in segreto, e che si scambiavano bigliettini d'amore nascosti tra i cioccolatini.","en":"People say Luisa and Giovanni were secretly in love, and that they exchanged love notes hidden among the chocolates."},{"id":"sva2-more-10","it":"Forse proprio da questi messaggi segreti è nata l'idea dei cartigli.","en":"Perhaps the idea of the notes came from these very secret messages."},{"id":"sva2-more-11","it":"Nessuno sa se è vero, ma è una bella storia, e anche un ottimo marketing.","en":"Nobody knows if it's true, but it's a lovely story, and excellent marketing too."},{"id":"sva2-more-12","it":"Il primo bigliettino, però, non era molto romantico: «Meglio un bacio oggi che una gallina domani».","en":"The first note, though, wasn't very romantic: 'Better a kiss today than a hen tomorrow'."},{"id":"sva2-more-13","it":"È un gioco di parole sul proverbio «Meglio un uovo oggi che una gallina domani».","en":"It's a play on the proverb 'Better an egg today than a hen tomorrow'."},{"id":"sva2-more-14","it":"Oggi i cartigli sono scritti in tante lingue, e c'è chi li colleziona.","en":"Today the notes are written in lots of languages, and some people collect them."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il Giappone",
     "title":"Il giorno bianco",
     "titleEn":"White Day",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"Ma il marketing più furbo di San Valentino si trova in Giappone.","en":"But the cleverest Valentine's marketing is found in Japan."},{"id":"c2","it":"Nel 1936 una pasticceria di Kobe, Morozoff, ha pubblicato un annuncio su un giornale in inglese per gli stranieri: per San Valentino, regalate i nostri cioccolatini.","en":"In 1936 a Kobe confectioner, Morozoff, placed an advert in an English-language newspaper for foreigners: for Valentine's Day, give our chocolates."},{"id":"c3","it":"In quegli anni i giapponesi mangiavano pochissimo cioccolato, e la festa quasi non esisteva.","en":"In those years the Japanese ate very little chocolate, and the holiday barely existed."}]},{"type":"p","sentences":[{"id":"c4","it":"Negli anni Cinquanta e Sessanta i grandi magazzini e le aziende di dolci hanno ripreso l'idea, ma con una regola speciale: sono le donne a regalare il cioccolato agli uomini.","en":"In the 1950s and 60s department stores and sweet companies took up the idea, but with a special rule: it's women who give chocolate to men."},{"id":"c5","it":"E non solo al fidanzato o al marito.","en":"And not just to their boyfriend or husband."},{"id":"c6","it":"Molte donne lo regalano anche ai colleghi, al capo e agli amici: è il «cioccolato di cortesia», che si dà per gentilezza, non per amore.","en":"Many women also give it to colleagues, the boss and friends: it's 'courtesy chocolate', given out of politeness, not love."},{"id":"c7","it":"Il cioccolato per la persona amata, invece, spesso è fatto in casa.","en":"Chocolate for the person you love, on the other hand, is often home-made."}]},{"type":"p","sentences":[{"id":"c8","it":"E gli uomini?","en":"And the men?"},{"id":"c9","it":"Nel 1978 l'industria dei dolci giapponese ha inventato una seconda festa: il White Day, il «giorno bianco», il 14 marzo.","en":"In 1978 the Japanese confectionery industry invented a second holiday: White Day, on 14 March."},{"id":"c10","it":"Quel giorno gli uomini ricambiano, spesso con dolci bianchi: cioccolato bianco, biscotti o marshmallow.","en":"That day men return the favour, often with white sweets: white chocolate, biscuits or marshmallows."},{"id":"c11","it":"E secondo molti, il regalo di marzo deve valere il doppio, o anche il triplo.","en":"And according to many, the March present should be worth double, or even triple."}]},{"type":"giftcal","id":"sva2-gift","prompt":"Chi regala a chi? Scegli il pronome.","en":"Who gives to whom? Choose the pronoun.","days":[{"date":{"it":"14 febbraio","en":"14 February"},"from":"👩","to":"👨","gift":"🍫","before":"Yumi ","after":" regala il cioccolato.","options":["gli","le","lo"],"answer":"gli","en":"Yumi gives him chocolate."},{"date":{"it":"14 marzo","en":"14 March"},"from":"👨","to":"👩","gift":"🍬","before":"Kenji ","after":" regala dolci bianchi.","options":["le","gli","la"],"answer":"le","en":"Kenji gives her white sweets."}],"done":{"it":"Febbraio per le donne, marzo per gli uomini: due feste, due volte i dolci.","en":"February for women, March for men: two holidays, twice the sweets."}},{"type":"p","sentences":[{"id":"c12","it":"Così, invece di una festa dei cioccolatini, ce ne sono due.","en":"So, instead of one chocolate holiday, there are two."},{"id":"c13","it":"Un santo, un poeta, una fabbrica di Perugia e una pasticceria di Kobe: ecco come è nata la festa degli innamorati che conosciamo oggi.","en":"A saint, a poet, a factory in Perugia and a confectioner in Kobe: that's how the lovers' holiday we know today was born."}]},{"type":"fox","line":{"expression":"wink","text":"One saint, two holidays, a lot of chocolate. Romance is very good for business."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"che peccato",
     "en":"what a shame"
    },
    {
     "it":"a forma di cuore",
     "en":"heart-shaped"
    },
    {
     "it":"per gentilezza",
     "en":"out of politeness"
    },
    {
     "it":"ti penso sempre",
     "en":"I think of you all the time"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g17",
    "title":"Gli regala, le regala: i pronomi indiretti",
    "titleEn":"Gives him, gives her: indirect pronouns",
    "slides":[
     {"tab":"1","title":"To him, to her","sub":"Yumi gli regala il cioccolato, Kenji le regala dolci bianchi","columns":[{"head":"a lui","accent":true,"rows":[{"left":"Yumi → Kenji","it":"{gli} regala il cioccolato"}]},{"head":"a lei","rows":[{"left":"Kenji → Yumi","it":"{le} regala dolci bianchi"},{"left":"Dumas → Jane","it":"{le} dice"}]},{"head":"a te / a me","rows":[{"left":"Red Bull","it":"{ti} mette le ali"},{"left":"il Bacio","it":"{mi} manchi"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"sva2-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g17"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"sva2-build",
     "kind":"build",
     "en":"On 14 March Kenji gives her white sweets.",
     "tiles":["Il","14","marzo","Kenji","le","regala","dolci","bianchi"],
     "extra":["la"],
     "tags":["grammar:g17"],
     "hint":"Il 14 marzo Kenji le…",
     "explain":"le = a lei (to her)."
    },
    {
     "id":"sva2-gap",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Yumi vede il collega e ___ regala il cioccolato.",
     "en":"Yumi sees her colleague and gives him chocolate.",
     "answer":"gli",
     "choices":["gli","le","lo"],
     "tags":["grammar:g17"],
     "hint":"A lui = ?",
     "explain":"gli = a lui"
    },
    {
     "id":"sva2-pic",
     "kind":"pickimg",
     "tags":["vocab:cuore","vocab:bigliettino"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il cuore","en":"the heart","options":[{"pic":"❤️","ok":true,"label":"heart"},{"pic":"⭐","label":"star"},{"pic":"🍋","label":"lemon"},{"pic":"🚌","label":"bus"}]},{"it":"la rosa","en":"the rose","options":[{"pic":"🌹","ok":true,"label":"rose"},{"pic":"🌵","label":"cactus"},{"pic":"🍄","label":"mushroom"},{"pic":"🌽","label":"corn"}]},{"it":"il cioccolatino","en":"the chocolate","options":[{"pic":"🍫","ok":true,"label":"chocolate"},{"pic":"🧀","label":"cheese"},{"pic":"🥕","label":"carrot"},{"pic":"🍞","label":"bread"}]},{"it":"il bigliettino","en":"the little note","options":[{"pic":"💌","ok":true,"label":"note"},{"pic":"📦","label":"box"},{"pic":"📷","label":"camera"},{"pic":"🔑","label":"key"}]}]
    },
    {
     "id":"sva2-sort",
     "kind":"sort",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"sva2-sort","title":{"it":"Febbraio o marzo?","en":"February or March?"},"prompt":"In Giappone: quando succede?","en":"In Japan: when does it happen?","bins":[{"id":"feb","it":"14 febbraio","en":"14 February"},{"id":"mar","it":"14 marzo","en":"14 March"}],"items":[{"it":"Le donne regalano il cioccolato.","en":"Women give chocolate.","bin":"feb","why":{"it":"È San Valentino.","en":"It's Valentine's Day."}},{"it":"Gli uomini regalano dolci bianchi.","en":"Men give white sweets.","bin":"mar","why":{"it":"È il White Day.","en":"It's White Day."}},{"it":"il cioccolato di cortesia","en":"courtesy chocolate","bin":"feb","why":{"it":"Le donne lo regalano ai colleghi.","en":"Women give it to colleagues."}},{"it":"i marshmallow","en":"marshmallows","bin":"mar","why":{"it":"Sono bianchi.","en":"They're white."}},{"it":"il White Day","en":"White Day","bin":"mar","why":{"it":"Il giorno bianco.","en":"The white day."}}]}
    },
    {
     "id":"sva2-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi gli anni.",
     "en":"Listen and type the years.",
     "items":[{"n":1382,"pre":"🐦"},{"n":1922,"pre":"🍫"},{"n":1936,"pre":"🇯🇵"},{"n":1978,"pre":"🤍"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"sva2-gaps",
     "kind":"gaps",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Completa il testo con le parole giuste.",
     "en":"Complete the text with the right words.",
     "text":"Nel 1922 Luisa Spagnoli ha mescolato pezzetti di ___ con il cioccolato. Sopra ha messo una nocciola ___. Dentro ogni Bacio c'è un ___ con una frase d'amore. Il primo nome era «Cazzotto», cioè ___.",
     "answers":[["nocciola"],["intera"],["bigliettino"],["pugno"]],
     "extra":["rosa","marzo"],
     "done":{"it":"Perfetto: ecco la storia del Bacio.","en":"Perfect: that's the story of the Bacio."}
    },
    {
     "id":"sva2-listen",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b12",
     "gapped":"E ha avuto un'idea geniale: dentro ogni cioccolatino, un ___ con una frase d'amore.",
     "answer":"bigliettino",
     "tags":["vocab:bigliettino","story:part2"],
     "hint":"💌",
     "explain":"il bigliettino = the little note"
    },
    {
     "id":"sva2-chat",
     "kind":"chat",
     "tags":["story:part2","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"sva2-chat","turns":[{"fox":{"it":"Domani è San Valentino. Che cosa regalo alla mia volpe?","en":"Tomorrow is Valentine's Day. What shall I give my vixen?"},"pick":{"before":"Un ","after":" Perugina, con un bigliettino!","words":[{"it":"Bacio"},{"it":"Cazzotto","reply":{"it":"Un cazzotto? Così finisce subito la storia d'amore.","en":"A punch? That would end the love story right away."}},{"it":"calendario","reply":{"it":"Un calendario Perugina? Non è molto romantico.","en":"A Perugina calendar? Not very romantic."}}],"en":"A Bacio Perugina, with a little note!"}},{"fox":{"it":"Buona idea! E che cosa scrivo nel bigliettino?","en":"Good idea! And what do I write in the note?"},"pick":{"before":"Scrivi: «Ti ","after":"!»","words":[{"it":"amo"},{"it":"ami","reply":{"it":"«Ti ami»? Così parli di te stesso.","en":"'You love yourself'? Then you're talking about you."}},{"it":"amano","reply":{"it":"«Ti amano»? Chi? Tutti?","en":"'They love you'? Who? Everyone?"}}],"en":"Write: 'I love you!'"}},{"fox":{"it":"Perfetto. E se lei mi regala il cioccolato, io che cosa faccio?","en":"Perfect. And if she gives me chocolate, what do I do?"},"pick":{"before":"Ricambi il 14 ","after":", come in Giappone!","words":[{"it":"marzo"},{"it":"febbraio","reply":{"it":"Il 14 febbraio è già domani!","en":"14 February is already tomorrow!"}},{"it":"agosto","reply":{"it":"Ad agosto il cioccolato si scioglie.","en":"In August the chocolate melts."}}],"en":"You give one back on 14 March, like in Japan!"}}],"end":{"it":"Il 14 marzo: me lo segno sul calendario.","en":"14 March: I'm writing it on the calendar."}}
    }
   ],
   "makeItYours":{
    "prompt":"Che cosa regali a San Valentino, e a chi?",
    "en":"What do you give on Valentine's Day, and to whom?",
    "hints":["Say who you give presents to and what: gli regalo (to him), le regalo (to her). It doesn't have to be romantic: friends count too.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"A chi","it":"al mio ragazzo","en":"to my boyfriend"},
     {"group":"A chi","it":"alla mia amica","en":"to my friend (f)"},
     {"group":"A chi","it":"a mia madre","en":"to my mother"},
     {"group":"Che cosa","it":"i Baci","en":"Baci chocolates"},
     {"group":"Che cosa","it":"una rosa","en":"a rose"},
     {"group":"Che cosa","it":"un bigliettino","en":"a little note"}
    ],
    "frames":[
     {"it":"A San Valentino ___.","en":"On Valentine's Day …","options":[["non regalo niente","regalo i Baci","scrivo un bigliettino"]]},
     {"it":"Alla mia amica ___ regalo un fiore.","en":"To my friend I give a flower.","options":[["le","gli","la"]]},
     {"it":"Al mio ragazzo ___ scrivo un messaggio.","en":"To my boyfriend I write a message.","options":[["gli","le","lo"]]}
    ],
    "starter":"A San Valentino…",
    "minWords":20,
    "lessonWords":["regalo","gli","le","bigliettino","cioccolato"],
    "example":"A San Valentino regalo i Baci alla mia amica: le piacciono tanto. Al mio ragazzo scrivo un bigliettino e gli regalo una rosa.",
    "speaking":{
     "it":"Dillo a voce.",
     "en":"Say it out loud."
    },
    "blocks":[
     {"type":"words","id":"sva2-words"},
     {"type":"exercise","ex":{"id":"sva2-y-build","kind":"build","en":"I give her a rose.","tiles":["Le","regalo","una","rosa"],"extra":["gli"],"tags":["grammar:g17"],"hint":"Le…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La madre dei biglietti",
    "titleEn":"The mother of the cards",
    "fact":"Esther Howland vendeva così tanti biglietti che in America la chiamano «la madre del San Valentino americano».",
    "factEn":"Esther Howland sold so many cards that in America she's called 'the Mother of the American Valentine'.",
    "sourceIds":["loc-howland"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Perugia",
    "era":"1382 – 1978"
   },
   "images":[
    {
     "id":"sv-hayez",
     "src":"images/sv-hayez.avif",
     "title":"El Beso (Pinacoteca de Brera, Milán, 1859).jpg",
     "creator":"Francesco Hayez",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:El_Beso_(Pinacoteca_de_Brera,_Mil%C3%A1n,_1859).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Hayez's painting The Kiss: a man in a brown cloak and hat kisses a woman in a pale blue silk dress",
     "caption":"Francesco Hayez, «Il bacio», 1859.",
     "ratio":0.8029
    },
    {
     "id":"sv-baci",
     "src":"images/sv-baci.avif",
     "title":"Baci perugina.jpg",
     "creator":"Fabuio",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Baci_perugina.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Three Baci Perugina chocolates in starry wrappers: dark, silver and white",
     "caption":"Baci Perugina, in their starry wrappers.",
     "ratio":1.7647
    }
   ],
   "sources":[
    {
     "id":"chaucer",
     "label":"Geoffrey Chaucer, «The Parliament of Fowls» (c. 1380–82)",
     "url":"https://en.wikipedia.org/wiki/Parlement_of_Foules",
     "note":"Earliest known link between St Valentine's Day and romantic love: birds choose their mates on Saint Valentine's day."
    },
    {
     "id":"loc-howland",
     "label":"Library of Congress, «Esther Howland and the Business of Love»",
     "url":"https://blogs.loc.gov/inside_adams/2016/03/esther-howland-and-the-business-of-love/",
     "note":"1847, English valentine; father ordered lace paper; friends assembled cards on the third floor of the family home in Worcester."
    },
    {
     "id":"baci-history",
     "label":"Baci Perugina, «Our story» and «Facts and figures»",
     "url":"https://www.baciperugina.com/intl/world/blog/news/facts-and-figures",
     "note":"1922, Luisa Spagnoli; Federico Seneca, box inspired by Hayez's 1859 painting; first name 'Cazzotto', changed on Giovanni Buitoni's advice; first note 'Meglio un bacio oggi che una gallina domani'."
    },
    {
     "id":"japan-valentine",
     "label":"Morozoff and the history of Valentine's Day in Japan",
     "url":"https://www.morozoff.co.jp/",
     "note":"1936 advert by Morozoff in the English-language Japan Advertiser; 1950s–60s popularity, women give chocolate; giri choco; White Day created by the confectionery industry in 1978."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  },
  "journeyA1":{
   "id":"marketing/san-valentino@A1",
   "lessonKey":"marketing/san-valentino",
   "level":"A1",
   "minutes":15,
   "title":"San Valentino",
   "titleEn":"Valentine's Day",
   "plainKickers":true,
   "labels":{
    "hook":"La festa degli innamorati",
    "practice1":"Pattern",
    "practice2":"Ripasso: San Valentino"
   },
   "hook":{
    "imageId":"sv-hayez",
    "question":"Chi unisce per primo San Valentino e l'amore?",
    "en":"Who first put Saint Valentine and love together?",
    "prediction":{
     "options":[{"it":"Un poeta","en":"A poet"},{"it":"Un cioccolatiere","en":"A chocolate maker"},{"it":"Un re","en":"A king"}],
     "answer":"A poet: around 1382 Geoffrey Chaucer wrote that on Saint Valentine's Day the birds choose their partners."
    },
    "intro":{
     "it":"Ciao! Oggi parliamo di amore, di uccelli e di cioccolato.",
     "en":"Hi! Today we talk about love, birds and chocolate."
    },
    "warmup":[
     {"it":"l'amore","en":"love"},
     {"it":"il cuore","en":"heart"},
     {"it":"il bigliettino","en":"little note"},
     {"it":"il cioccolatino","en":"chocolate"},
     {"it":"innamorato","en":"in love"}
    ]
   },
   "fox":{
    "part1":{
     "expression":"curious",
     "text":"Tip: tap any word to see what it means here."
    },
    "practice":{
     "expression":"thinking",
     "text":"Every love story has a pattern. This one is grammatical."
    },
    "afterHard":{
     "expression":"thinking",
     "text":"The slips are saved. You can have another go later."
    },
    "yours":{
     "expression":"pleased",
     "text":"Your turn: who gets a note from you?"
    },
    "end":{
     "expression":"wink",
     "text":"One for your Discoveries: the chocolate that was almost called «punch»."
    }
   },
   "parts":[
    {
     "id":"part1",
     "kicker":"Prima parte · il poeta",
     "title":"Gli uccelli di San Valentino",
     "titleEn":"Saint Valentine's Birds",
     "blocks":[{"type":"p","sentences":[{"id":"a1","it":"Il 14 febbraio è San Valentino, la festa degli innamorati.","en":"14 February is Saint Valentine's Day, the lovers' holiday."},{"id":"a2","it":"Ma chi è Valentino?","en":"But who is Valentine?"},{"id":"a3","it":"È un santo di tanti secoli fa.","en":"He's a saint from many centuries ago."},{"id":"a4","it":"Secondo la tradizione, è il vescovo di Terni, una città in Umbria.","en":"According to tradition, he's the bishop of Terni, a town in Umbria."},{"id":"a5","it":"Ancora oggi a Terni c'è una grande chiesa per San Valentino.","en":"Even today in Terni there's a big church for Saint Valentine."},{"id":"a6","it":"Ma nella sua storia non c'è l'amore: ci sono i malati e i miracoli.","en":"But there's no love in his story: there are the sick and miracles."}]},{"type":"p","sentences":[{"id":"a7","it":"L'amore arriva dopo, con un poeta inglese: Geoffrey Chaucer.","en":"Love comes later, with an English poet: Geoffrey Chaucer."},{"id":"a8","it":"Verso il 1382 scrive una poesia.","en":"Around 1382 he writes a poem."},{"id":"a9","it":"Nella poesia la Natura chiama tutti gli uccelli.","en":"In the poem Nature calls all the birds."},{"id":"a10","it":"È il giorno di San Valentino, e ogni uccello sceglie il suo compagno.","en":"It's Saint Valentine's Day, and every bird chooses its partner."},{"id":"a11","it":"Gli uccelli cantano, parlano e discutono.","en":"The birds sing, talk and argue."},{"id":"a12","it":"Alcuni sono contenti, altri no!","en":"Some are happy, others aren't!"}]},{"type":"fox","line":{"expression":"pleased","text":"You found the answer to my first question! A poet put Valentine and love together: Chaucer."}},{"type":"pairs","id":"sva1-birds","prompt":"Ognuno con il suo compagno: collega l'uccello alla parola.","en":"Everyone with their partner: match each bird with its word.","items":[{"pic":"🕊️","it":"la colomba","en":"the dove"},{"pic":"🦆","it":"l'anatra","en":"the duck"},{"pic":"🦉","it":"il gufo","en":"the owl"},{"pic":"🦢","it":"il cigno","en":"the swan"}],"done":{"it":"Tutti hanno trovato il compagno. Buon San Valentino, uccellini!","en":"Everyone has found a partner. Happy Valentine's Day, little birds!"}},{"type":"p","sentences":[{"id":"a13","it":"Dopo Chaucer, tanti poeti scrivono poesie d'amore per il 14 febbraio.","en":"After Chaucer, lots of poets write love poems for 14 February."},{"id":"a14","it":"Gli innamorati si scrivono bigliettini.","en":"Lovers write each other little notes."},{"id":"a15","it":"Ma per tanti anni li scrivono a mano, uno per uno.","en":"But for many years they write them by hand, one by one."},{"id":"a16","it":"Così, piano piano, San Valentino diventa la festa degli innamorati.","en":"So, little by little, Saint Valentine's Day becomes the lovers' holiday."},{"id":"a17","it":"Poi arrivano le macchine e i negozi…","en":"Then come the machines and the shops…"}]}]
    },
    {
     "id":"part2",
     "kicker":"Seconda parte · Perugia",
     "title":"Biglietti e Baci",
     "titleEn":"Cards and Kisses",
     "blocks":[{"type":"p","sentences":[{"id":"b1","it":"Nell'Ottocento, in America, una ragazza, Esther Howland, riceve un biglietto di San Valentino dall'Inghilterra.","en":"In the nineteenth century, in America, a girl, Esther Howland, receives a Valentine's card from England."},{"id":"b2","it":"Esther ha diciannove anni, e suo padre ha una cartoleria.","en":"Esther is nineteen, and her father has a stationery shop."},{"id":"b3","it":"Il biglietto le piace molto, e pensa: «Posso fare biglietti così anch'io!»","en":"She likes the card a lot, and thinks: 'I can make cards like this too!'"},{"id":"b4","it":"Allora fa biglietti bellissimi, con il pizzo di carta.","en":"So she makes beautiful cards, with paper lace."},{"id":"b5","it":"Le sue amiche la aiutano.","en":"Her friends help her."},{"id":"b6","it":"Ed Esther li vende!","en":"And Esther sells them!"},{"id":"b7","it":"Poi arrivano le cartoline, i cioccolatini a forma di cuore e le rose rosse.","en":"Then come postcards, heart-shaped chocolates and red roses."}]},{"type":"image","imageId":"sv-baci","float":"right","size":"tiny"},{"type":"p","sentences":[{"id":"b8","it":"E in Italia?","en":"And in Italy?"},{"id":"b9","it":"Nel 1922 a Perugia c'è una fabbrica di cioccolato e caramelle: la Perugina.","en":"In 1922 in Perugia there's a chocolate and sweet factory: Perugina."},{"id":"b10","it":"Luisa Spagnoli lavora lì, con il marito.","en":"Luisa Spagnoli works there, with her husband."},{"id":"b11","it":"Ogni giorno vede tanti pezzetti di nocciola nella spazzatura.","en":"Every day she sees lots of bits of hazelnut in the rubbish."},{"id":"b12","it":"Che peccato!","en":"What a shame!"},{"id":"b13","it":"Allora ha un'idea: mette i pezzetti nel cioccolato, e sopra una nocciola intera.","en":"So she has an idea: she puts the bits in the chocolate, with a whole hazelnut on top."}]},{"type":"p","sentences":[{"id":"b14","it":"Nasce un cioccolatino nuovo.","en":"A new chocolate is born."},{"id":"b15","it":"Ha la carta d'argento con le stelle blu.","en":"It has silver paper with blue stars."},{"id":"b16","it":"La scatola è blu, con due innamorati.","en":"The box is blue, with two lovers."},{"id":"b17","it":"E dentro ogni cioccolatino c'è un bigliettino con una frase d'amore.","en":"And inside every chocolate there's a little note with a love message."},{"id":"b18","it":"Il suo nome?","en":"Its name?"},{"id":"b19","it":"Bacio!","en":"Bacio (kiss)!"}]},{"type":"bacio","id":"sva1-bacio","prompt":"Apri i Baci e leggi i bigliettini.","en":"Open the Baci and read the notes.","notes":[{"it":"Mi manchi.","en":"I miss you."},{"it":"Ti penso sempre.","en":"I think of you all the time."},{"it":"Sei la mia persona preferita.","en":"You're my favourite person."}],"done":{"it":"Tre frasi da usare: a San Valentino, e anche negli altri giorni.","en":"Three phrases to use: on Valentine's Day, and on other days too."}},{"type":"readmore","id":"sva1-more","label":{"it":"Vuoi sapere di più?","en":"Want to know more?"},"title":{"it":"Il primo nome","en":"The first name"},"sentences":[{"id":"sva1-more-1","it":"Il Bacio ha una forma un po' strana.","en":"The Bacio has a slightly strange shape."},{"id":"sva1-more-2","it":"Sembra una mano chiusa: un pugno.","en":"It looks like a closed hand: a fist."},{"id":"sva1-more-3","it":"Per questo il primo nome è «Cazzotto», cioè pugno!","en":"That's why its first name is 'Cazzotto', meaning punch!"},{"id":"sva1-more-4","it":"Ma un socio della Perugina, Giovanni Buitoni, dice: «Chi va in un negozio e chiede un cazzotto?»","en":"But a Perugina partner, Giovanni Buitoni, says: 'Who goes into a shop and asks for a punch?'"},{"id":"sva1-more-5","it":"Ha ragione!","en":"He's right!"},{"id":"sva1-more-6","it":"Allora il nome diventa «Bacio».","en":"So the name becomes 'Bacio'."},{"id":"sva1-more-7","it":"Molto meglio!","en":"Much better!"},{"id":"sva1-more-8","it":"C'è anche una storia segreta.","en":"There's a secret story too."},{"id":"sva1-more-9","it":"Forse Luisa e Giovanni sono innamorati.","en":"Maybe Luisa and Giovanni are in love."},{"id":"sva1-more-10","it":"Si scrivono bigliettini d'amore e li nascondono tra i cioccolatini.","en":"They write each other love notes and hide them among the chocolates."},{"id":"sva1-more-11","it":"Forse l'idea dei bigliettini nei Baci viene da qui.","en":"Maybe the idea of the notes in Baci comes from here."},{"id":"sva1-more-12","it":"È vero?","en":"Is it true?"},{"id":"sva1-more-13","it":"Nessuno lo sa.","en":"Nobody knows."},{"id":"sva1-more-14","it":"E il primo bigliettino?","en":"And the first note?"},{"id":"sva1-more-15","it":"Non è molto romantico: «Meglio un bacio oggi che una gallina domani».","en":"It isn't very romantic: 'Better a kiss today than a hen tomorrow'."},{"id":"sva1-more-16","it":"È un gioco: in italiano diciamo «Meglio un uovo oggi che una gallina domani».","en":"It's a joke: in Italian we say 'Better an egg today than a hen tomorrow'."},{"id":"sva1-more-17","it":"Oggi i bigliettini sono in tante lingue.","en":"Today the notes are in lots of languages."}]}]
    },
    {
     "id":"part3",
     "kicker":"Terza parte · il Giappone",
     "title":"Il giorno bianco",
     "titleEn":"White Day",
     "blocks":[{"type":"p","sentences":[{"id":"c1","it":"In Giappone San Valentino è diverso.","en":"In Japan Valentine's Day is different."},{"id":"c2","it":"Nel 1936 un negozio di dolci di Kobe fa una pubblicità: a San Valentino, regalate cioccolatini!","en":"In 1936 a sweet shop in Kobe makes an advert: on Valentine's Day, give chocolates!"},{"id":"c3","it":"Ma in quegli anni i giapponesi mangiano poco cioccolato.","en":"But in those years the Japanese eat little chocolate."},{"id":"c4","it":"Dopo, negli anni Cinquanta e Sessanta, la festa diventa molto famosa.","en":"Later, in the 1950s and 60s, the holiday becomes very popular."},{"id":"c5","it":"E c'è una regola speciale: sono le donne a regalare il cioccolato agli uomini.","en":"And there's a special rule: it's women who give chocolate to men."}]},{"type":"p","sentences":[{"id":"c6","it":"Le donne regalano il cioccolato al fidanzato, ma anche ai colleghi, al capo e agli amici.","en":"Women give chocolate to their boyfriend, but also to colleagues, the boss and friends."},{"id":"c7","it":"Non è sempre amore: a volte è solo gentilezza.","en":"It isn't always love: sometimes it's just politeness."},{"id":"c8","it":"Per il fidanzato, spesso il cioccolato è fatto in casa.","en":"For the boyfriend, the chocolate is often home-made."}]},{"type":"p","sentences":[{"id":"c9","it":"E gli uomini?","en":"And the men?"},{"id":"c10","it":"Nel 1978 le aziende di dolci inventano un'altra festa: il «White Day», il giorno bianco.","en":"In 1978 the sweet companies invent another holiday: 'White Day'."},{"id":"c11","it":"È il 14 marzo, un mese dopo San Valentino.","en":"It's 14 March, a month after Valentine's Day."},{"id":"c12","it":"Quel giorno gli uomini regalano dolci bianchi alle donne: cioccolato bianco, biscotti, marshmallow.","en":"That day men give white sweets to women: white chocolate, biscuits, marshmallows."}]},{"type":"giftcal","id":"sva1-gift","prompt":"Chi regala a chi? Scegli la parola giusta.","en":"Who gives to whom? Choose the right word.","days":[{"date":{"it":"14 febbraio","en":"14 February"},"from":"👩","to":"👨","gift":"🍫","before":"Yumi regala il cioccolato al ","after":" collega.","options":["suo","sua","suoi"],"answer":"suo","en":"Yumi gives chocolate to her colleague."},{"date":{"it":"14 marzo","en":"14 March"},"from":"👨","to":"👩","gift":"🍬","before":"Kenji regala dolci bianchi alla ","after":" amica.","options":["sua","suo","sue"],"answer":"sua","en":"Kenji gives white sweets to his friend."}],"done":{"it":"Febbraio per le donne, marzo per gli uomini: due feste, due volte i dolci.","en":"February for women, March for men: two holidays, twice the sweets."}},{"type":"p","sentences":[{"id":"c13","it":"Così in Giappone ci sono due feste del cioccolato!","en":"So in Japan there are two chocolate holidays!"},{"id":"c14","it":"Un santo, un poeta, una fabbrica di Perugia e un negozio di Kobe: ecco la storia di San Valentino!","en":"A saint, a poet, a factory in Perugia and a shop in Kobe: that's the story of Saint Valentine's Day!"}]},{"type":"fox","line":{"expression":"wink","text":"One saint, two holidays, a lot of chocolate. Romance is very good for business."}}]
    }
   ],
   "annotations":{},
   "phrases":[
    {
     "it":"che peccato",
     "en":"what a shame"
    },
    {
     "it":"a forma di cuore",
     "en":"heart-shaped"
    },
    {
     "it":"per gentilezza",
     "en":"out of politeness"
    },
    {
     "it":"ti penso sempre",
     "en":"I think of you all the time"
    }
   ],
   "audio":{
    "kind":"tts",
    "lang":"it-IT",
    "note":"Audio is read by your browser's Italian voice."
   },
   "grammar":{
    "stepId":"g09",
    "title":"Il suo compagno, la sua amica: i possessivi",
    "titleEn":"His partner, her friend: possessives",
    "slides":[
     {"tab":"1","title":"The possessive matches the thing","sub":"il suo compagno, la sua amica, i suoi biglietti","columns":[{"head":"maschile","accent":true,"rows":[{"left":"il compagno","it":"il {suo} compagno"},{"left":"i biglietti","it":"i {suoi} biglietti"}]},{"head":"femminile","rows":[{"left":"l'amica","it":"la {sua} amica"},{"left":"la storia","it":"la {sua} storia"}]}]}
    ],
    "more":[]
   },
   "packs":[],
   "patterns":true,
   "practice1":[
    {
     "id":"sva1-spotlight",
     "kind":"spotlight",
     "tags":["grammar:g09"],
     "hint":"",
     "explain":""
    }
   ],
   "practice2":[
    {
     "id":"sva1-build",
     "kind":"build",
     "en":"Every bird chooses its partner.",
     "tiles":["Ogni","uccello","sceglie","il","suo","compagno"],
     "extra":["sua"],
     "tags":["grammar:g09"],
     "hint":"Ogni uccello…",
     "explain":"il compagno → il suo."
    },
    {
     "id":"sva1-gap",
     "kind":"vocab",
     "mode":"gap",
     "sentence":"Esther vende i ___ biglietti.",
     "en":"Esther sells her cards.",
     "answer":"suoi",
     "choices":["suoi","sue","suo"],
     "tags":["grammar:g09"],
     "hint":"I biglietti: masculine plural.",
     "explain":"i suoi biglietti"
    },
    {
     "id":"sva1-pic",
     "kind":"pickimg",
     "tags":["vocab:cuore","vocab:bigliettino"],
     "hint":"",
     "explain":"",
     "rounds":[{"it":"il cuore","en":"the heart","options":[{"pic":"❤️","ok":true,"label":"heart"},{"pic":"⭐","label":"star"},{"pic":"🍋","label":"lemon"},{"pic":"🚌","label":"bus"}]},{"it":"la rosa","en":"the rose","options":[{"pic":"🌹","ok":true,"label":"rose"},{"pic":"🌵","label":"cactus"},{"pic":"🍄","label":"mushroom"},{"pic":"🌽","label":"corn"}]},{"it":"il cioccolatino","en":"the chocolate","options":[{"pic":"🍫","ok":true,"label":"chocolate"},{"pic":"🧀","label":"cheese"},{"pic":"🥕","label":"carrot"},{"pic":"🍞","label":"bread"}]},{"it":"il bigliettino","en":"the little note","options":[{"pic":"💌","ok":true,"label":"note"},{"pic":"📦","label":"box"},{"pic":"📷","label":"camera"},{"pic":"🔑","label":"key"}]}]
    },
    {
     "id":"sva1-sort",
     "kind":"sort",
     "tags":["story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"sort","id":"sva1-sort","title":{"it":"Febbraio o marzo?","en":"February or March?"},"prompt":"In Giappone: quando succede?","en":"In Japan: when does it happen?","bins":[{"id":"feb","it":"14 febbraio","en":"14 February"},{"id":"mar","it":"14 marzo","en":"14 March"}],"items":[{"it":"Le donne regalano il cioccolato.","en":"Women give chocolate.","bin":"feb","why":{"it":"È San Valentino.","en":"It's Valentine's Day."}},{"it":"Gli uomini regalano dolci bianchi.","en":"Men give white sweets.","bin":"mar","why":{"it":"È il White Day.","en":"It's White Day."}},{"it":"il cioccolato di cortesia","en":"courtesy chocolate","bin":"feb","why":{"it":"Le donne lo regalano ai colleghi.","en":"Women give it to colleagues."}},{"it":"i marshmallow","en":"marshmallows","bin":"mar","why":{"it":"Sono bianchi.","en":"They're white."}},{"it":"il White Day","en":"White Day","bin":"mar","why":{"it":"Il giorno bianco.","en":"The white day."}}]}
    },
    {
     "id":"sva1-hear",
     "kind":"hearnum",
     "prompt":"Ascolta e scrivi gli anni.",
     "en":"Listen and type the years.",
     "items":[{"n":1382,"pre":"🐦"},{"n":1922,"pre":"🍫"},{"n":1936,"pre":"🇯🇵"},{"n":1978,"pre":"🤍"}],
     "tags":["vocab:numeri"],
     "hint":"",
     "explain":""
    },
    {
     "id":"sva1-lq",
     "kind":"listenq",
     "tags":["story:part2"],
     "hint":"",
     "explain":"",
     "prompt":"Ascolta Anna e rispondi.",
     "en":"Listen to Anna and answer.",
     "lines":["Mi chiamo Anna e abito a Perugia.","A San Valentino regalo al mio ragazzo una scatola di Baci.","Lui mi regala una rosa rossa."],
     "questions":[{"q":{"it":"Dove abita Anna?","en":"Where does Anna live?"},"opts":[{"it":"a Perugia","en":"in Perugia","ok":true},{"it":"a Kobe","en":"in Kobe"},{"it":"a Terni","en":"in Terni"}]},{"q":{"it":"Che cosa regala Anna?","en":"What does Anna give?"},"opts":[{"it":"una scatola di Baci","en":"a box of Baci","ok":true},{"it":"un biglietto","en":"a card"}]},{"q":{"it":"Che cosa riceve?","en":"What does she get?"},"opts":[{"it":"una rosa rossa","en":"a red rose","ok":true},{"it":"dolci bianchi","en":"white sweets"},{"it":"niente","en":"nothing"}]}],
     "done":{"it":"Brava! Hai capito tutto.","en":"Well done! You understood everything."}
    },
    {
     "id":"sva1-listen",
     "kind":"listen",
     "mode":"gap",
     "sentenceId":"b17",
     "gapped":"E dentro ogni cioccolatino c'è un ___ con una frase d'amore.",
     "answer":"bigliettino",
     "tags":["vocab:bigliettino","story:part2"],
     "hint":"💌",
     "explain":"il bigliettino = the little note"
    },
    {
     "id":"sva1-chat",
     "kind":"chat",
     "tags":["story:part2","story:part3"],
     "hint":"",
     "explain":"",
     "block":{"type":"chat","id":"sva1-chat","turns":[{"fox":{"it":"Domani è San Valentino. Che cosa regalo alla mia volpe?","en":"Tomorrow is Valentine's Day. What shall I give my vixen?"},"pick":{"before":"Un ","after":" Perugina, con un bigliettino!","words":[{"it":"Bacio"},{"it":"Cazzotto","reply":{"it":"Un cazzotto? Così finisce subito la storia d'amore.","en":"A punch? That would end the love story right away."}},{"it":"calendario","reply":{"it":"Un calendario Perugina? Non è molto romantico.","en":"A Perugina calendar? Not very romantic."}}],"en":"A Bacio Perugina, with a little note!"}},{"fox":{"it":"Buona idea! E che cosa scrivo nel bigliettino?","en":"Good idea! And what do I write in the note?"},"pick":{"before":"Scrivi: «Ti ","after":"!»","words":[{"it":"amo"},{"it":"ami","reply":{"it":"«Ti ami»? Così parli di te stesso.","en":"'You love yourself'? Then you're talking about you."}},{"it":"amano","reply":{"it":"«Ti amano»? Chi? Tutti?","en":"'They love you'? Who? Everyone?"}}],"en":"Write: 'I love you!'"}},{"fox":{"it":"Perfetto. E se lei mi regala il cioccolato, io che cosa faccio?","en":"Perfect. And if she gives me chocolate, what do I do?"},"pick":{"before":"Ricambi il 14 ","after":", come in Giappone!","words":[{"it":"marzo"},{"it":"febbraio","reply":{"it":"Il 14 febbraio è già domani!","en":"14 February is already tomorrow!"}},{"it":"agosto","reply":{"it":"Ad agosto il cioccolato si scioglie.","en":"In August the chocolate melts."}}],"en":"You give one back on 14 March, like in Japan!"}}],"end":{"it":"Il 14 marzo: me lo segno sul calendario.","en":"14 March: I'm writing it on the calendar."}}
    }
   ],
   "makeItYours":{
    "prompt":"Scrivi un bigliettino per una persona speciale.",
    "en":"Write a little note for someone special.",
    "hints":["Write a short note: who it's for, and a nice sentence. Use il mio / la mia: il mio amico, la mia mamma.","Start like this, and carry on in your own words:"],
    "vocab":[
     {"group":"Per chi","it":"la mia mamma","en":"my mum"},
     {"group":"Per chi","it":"il mio amico","en":"my friend"},
     {"group":"Per chi","it":"il mio amore","en":"my love"},
     {"group":"Frasi","it":"mi manchi","en":"I miss you"},
     {"group":"Frasi","it":"ti penso sempre","en":"I think of you all the time"}
    ],
    "frames":[
     {"it":"Per ___.","en":"For …","options":[["la mia mamma","il mio amico","il mio amore"]]},
     {"it":"Sei ___.","en":"You are …","options":[["la mia persona preferita","molto speciale","il mio sole"]]},
     {"it":"___!","en":"…!","options":[["Ti penso sempre","Mi manchi","Grazie di tutto"]]}
    ],
    "starter":"Per…",
    "minWords":10,
    "lessonWords":["mio","mia","bigliettino","amore"],
    "example":"Per la mia mamma. Sei la mia persona preferita. Ti penso sempre!",
    "speaking":{
     "it":"Leggi il bigliettino a voce.",
     "en":"Read the note out loud."
    },
    "blocks":[
     {"type":"words","id":"sva1-words"},
     {"type":"exercise","ex":{"id":"sva1-y-build","kind":"build","en":"You are my favourite person.","tiles":["Sei","la","mia","persona","preferita"],"extra":["mio"],"tags":["grammar:g09"],"hint":"Sei la…","explain":""}}
    ]
   },
   "funFact":{
    "title":"La madre dei biglietti",
    "titleEn":"The mother of the cards",
    "fact":"Esther Howland vendeva così tanti biglietti che in America la chiamano «la madre del San Valentino americano».",
    "factEn":"Esther Howland sold so many cards that in America she's called 'the Mother of the American Valentine'.",
    "sourceIds":["loc-howland"],
    "tags":["marketing"]
   },
   "atlas":{
    "topic":"Marketing e società",
    "place":"Perugia",
    "era":"1382 – 1978"
   },
   "images":[
    {
     "id":"sv-hayez",
     "src":"images/sv-hayez.avif",
     "title":"El Beso (Pinacoteca de Brera, Milán, 1859).jpg",
     "creator":"Francesco Hayez",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:El_Beso_(Pinacoteca_de_Brera,_Mil%C3%A1n,_1859).jpg",
     "license":"Public domain",
     "licenseUrl":"",
     "modified":false,
     "alt":"Hayez's painting The Kiss: a man in a brown cloak and hat kisses a woman in a pale blue silk dress",
     "caption":"Francesco Hayez, «Il bacio», 1859.",
     "ratio":0.8029
    },
    {
     "id":"sv-baci",
     "src":"images/sv-baci.avif",
     "title":"Baci perugina.jpg",
     "creator":"Fabuio",
     "sourceUrl":"https://commons.wikimedia.org/wiki/File:Baci_perugina.jpg",
     "license":"CC BY-SA 4.0",
     "licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0",
     "modified":false,
     "alt":"Three Baci Perugina chocolates in starry wrappers: dark, silver and white",
     "caption":"Baci Perugina, in their starry wrappers.",
     "ratio":1.7647
    }
   ],
   "sources":[
    {
     "id":"chaucer",
     "label":"Geoffrey Chaucer, «The Parliament of Fowls» (c. 1380–82)",
     "url":"https://en.wikipedia.org/wiki/Parlement_of_Foules",
     "note":"Earliest known link between St Valentine's Day and romantic love: birds choose their mates on Saint Valentine's day."
    },
    {
     "id":"loc-howland",
     "label":"Library of Congress, «Esther Howland and the Business of Love»",
     "url":"https://blogs.loc.gov/inside_adams/2016/03/esther-howland-and-the-business-of-love/",
     "note":"1847, English valentine; father ordered lace paper; friends assembled cards on the third floor of the family home in Worcester."
    },
    {
     "id":"baci-history",
     "label":"Baci Perugina, «Our story» and «Facts and figures»",
     "url":"https://www.baciperugina.com/intl/world/blog/news/facts-and-figures",
     "note":"1922, Luisa Spagnoli; Federico Seneca, box inspired by Hayez's 1859 painting; first name 'Cazzotto', changed on Giovanni Buitoni's advice; first note 'Meglio un bacio oggi che una gallina domani'."
    },
    {
     "id":"japan-valentine",
     "label":"Morozoff and the history of Valentine's Day in Japan",
     "url":"https://www.morozoff.co.jp/",
     "note":"1936 advert by Morozoff in the English-language Japan Advertiser; 1950s–60s popularity, women give chocolate; giri choco; White Day created by the confectionery industry in 1978."
    }
   ],
   "next":{
    "href":"/courses/marketing",
    "label":"Back to the marketing course"
   }
  }
 }
});
