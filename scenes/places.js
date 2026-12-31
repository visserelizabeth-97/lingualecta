/* LinguaLecta: Italian in Action. The collection of places.
   A scene plays in a KIND of place. The lines of that place are here once, so a new scene in a known kind of place needs no new lines:
   GR   one line for each grammar step that can be asked in a scene (RULE in play.js)
   PHR  everyday phrases that fit there, each at its own moment: "start" (you come in), "middle", "end" (you pay, or you say goodbye)
   A scene says { at:"dinner", kind:"restaurant" }. Lines for "dinner" (the flavour of that story, in scenes/<course>.js) go first, then the lines of the kind.
   A scene without lines of its own just says { at:"restaurant" }. A name of its own ("dinner") is never the name of a kind.

   Every line here fits EVERY story in that kind of place. So: no price, no number above two, no time, no name, no dish, nothing that a story can contradict.
   Somebody speaks to you (never the fox), and the first line does not give the answer. For a new kind of place: 8 grammar lines and at least 6 phrases,
   from at least 2 situations, for all three moments. tools/check.py says what is missing. How to write them: skills/new-scene/. */

/* ---------- the meaning of the words in these lines and in the phrases. A word that ll-words.js has already keeps its meaning ---------- */
{ const add = (w, en) => { if (!Object.prototype.hasOwnProperty.call(GLOSS, w)) GLOSS[w] = en; };
  Object.entries({ fontana: "fountain", fontane: "fountains", farmacia: "pharmacy", piazza: "square", bellissime: "very beautiful", bellissimi: "very beautiful", abito: "I live", abiti: "you live", visita: "visit", stazione: "station", giornata: "day",
    dritto: "straight on", parli: "you speak", parlo: "I speak", complimenti: "well done", lingua: "language", prego: "you're welcome", torno: "I go back, I come back", dimmi: "tell me", arance: "oranges", arancia: "orange", buonissime: "delicious", borsa: "bag", borse: "bags",
    cucino: "I cook", cucini: "you cook", verdure: "vegetables", sorella: "sister", aiutarti: "help you", gelato: "ice cream", gelati: "ice creams", menù: "menu", bere: "to drink", desideri: "you would like", giacca: "jacket", specchio: "mirror", biglietti: "tickets",
    treni: "trains", ritardo: "delay", valigia: "suitcase", parto: "I leave", capisci: "you understand", capisco: "I understand", binario: "platform", mappe: "maps", eccole: "here they are", statua: "statue", quadro: "painting", quadri: "paintings", donna: "woman",
    aperto: "open", significa: "it means", finisce: "it ends", chiude: "it closes", coperte: "blankets", camera: "room", riposo: "rest", riposa: "rest, he rests", devi: "you have to", dormi: "you sleep", dormo: "I sleep", gamba: "leg", molta: "a lot of", dottoressa: "doctor (a woman)",
    abbastanza: "enough", biscotto: "biscuit", biscotti: "biscuits", eccoli: "here they are", bicchiere: "glass", aiuti: "you help", cerco: "I look for, I'm looking for", sedia: "chair", vederti: "to see you", gondole: "gondolas (Venetian boats)", guanti: "gloves", apri: "open, you open", aaaah: "aaah", belli: "beautiful", curo: "I treat",
    amica: "friend (a woman)", andato: "gone", foglio: "sheet of paper", mangiate: "you eat (you all)", siete: "you are (you all)", brutta: "ugly", ehi: "hey", farfalla: "butterfly", poverino: "poor thing", uscita: "exit", preferito: "favourite", russo: "Russian", torre: "tower", "quell'": "that", invito: "invitation", lasagne: "lasagne", piacciono: "(mi) piacciono = I like (them)", "sessant'": "sixty", avevo: "I was, I had (avere)", "vent'": "twenty", biologia: "biology", tue: "your", esperimento: "experiment", cuoca: "cook (a woman)", fermi: "you stop (fermarsi: ti fermi)", attivo: "active", vecchie: "old (more than one)", saluta: "greets, says hello", testo: "text", pausa: "break", frigorifero: "fridge", pure: "go ahead (prendi pure = please take it)", rara: "rare", ripetiamo: "we repeat", ripeto: "I repeat", spegni: "you switch off", precisa: "precise", prendete: "you take, you have (you all)", sembrano: "they look like, they seem", cani: "dogs", ammalano: "(si) ammalano = they get ill", parlate: "you talk (you all)", hmm: "hmm", voi: "you (you all)", pagano: "they pay", lavorato: "worked", luca: "Luca (a name)", attraversi: "you cross", ascoltano: "they listen", giornalista: "journalist", gridano: "they shout", interessante: "interesting", microfono: "microphone", "neanch'": "not even, neither", perfetti: "perfect", radio: "radio", sani: "healthy", mie: "my", respirare: "to breathe", galline: "hens", lasciato: "left", tornate: "you go back (you all)", buonissimi: "delicious", gola: "throat", matite: "pencils", pazienti: "patients", spero: "I hope", trovi: "you find", vinci: "you win", vinco: "I win", calzino: "sock", palla: "ball", riconosci: "you recognise", riconosco: "I recognise", camerieri: "waiters", miele: "honey", provata: "tried", salvo: "I save", vendiamo: "we sell", linguine: "linguine (long flat pasta)", bevete: "you drink (you all)", casco: "helmet", caschi: "helmets", commessa: "shop assistant (a woman)", promesso: "promised", regali: "presents", sessantasette: "sixty-seven", suona: "it rings", andate: "you go (you all)", aspettate: "wait (you all)", girare: "to turn", forza: "come on", vince: "he wins, she wins", tazze: "cups", insalata: "salad", poca: "little, not much", spalmo: "I spread", signore: "man, gentleman", cavalli: "horses", copertina: "cover", grossa: "big, thick", emme: "the letter M", esse: "the letter S", aspetta: "wait", stamattina: "this morning", mulo: "mule", votiamo: "we vote", votate: "vote (all of you)", volpi: "foxes",
    tranquilli: "calm, don't worry", scappo: "I run away", sapevo: "I knew", sali: "you go up, go up", portiere: "porter", leggete: "you read (you all)", malattie: "illnesses", dormito: "slept", fragole: "strawberries", dispiace: "it makes sorry", grandissimo: "very big", zuppa: "soup",
    vicini: "near, next to each other", corri: "run", pomeriggio: "afternoon", avete: "you have (you all)", giri: "you turn", guardate: "you look (you all)", guide: "guides", gratis: "free", sorridi: "smile", finito: "finished", so: "I know", vendo: "I sell", piegano: "they fold", piccante: "spicy", ortolana: "with vegetables" }).forEach(([w, en]) => add(w, en));
  Object.entries({ vendo: "vendere", piegano: "piegare", torno: "tornare", parlo: "parlare", parli: "parlare", cucino: "cucinare", cucini: "cucinare", parto: "partire", dormi: "dormire", dormo: "dormire", riposa: "riposare", devi: "dovere" }).forEach(([w, v]) => { if (!LEMMA[w]) LEMMA[w] = v; });
  Object.values(LLCore.P).forEach(p => p.w.forEach(([t, en]) => add(t.toLowerCase().replace(/[.,!?…]/g, ""), en))); }

/* ---------- in the street: somebody who passes by ---------- */
GR("street", [
  ["g01.1", "C'è una fontana qui vicino?", "Is there a fountain near here?", "signora", "Sì, ci sono due", "fontane", "!", "Yes, there are two fountains!", "Due? Che bello!", "Two? How lovely!"],
  ["g41.1", "Cerchi qualcosa?", "Are you looking for something?", "signora", "Sì, dov'è", "il", "museo?", "Yes, where is the museum?", "È in fondo alla strada.", "It's at the end of the street."],
  ["g41.2", "Questa città è bella, vero?", "This city is beautiful, isn't it?", "signora", "Sì! E", "le", "strade sono bellissime.", "Yes! And the streets are very beautiful.", "Grazie! Io abito qui.", "Thank you! I live here."],
  ["g08.1", "Tutto bene?", "Is everything all right?", "signora", "Scusi,", "c'è", "una farmacia qui vicino?", "Excuse me, is there a pharmacy near here?", "Sì, è dopo il bar.", "Yes, it's after the café."],
  ["g43.1", "Scusa, dov'è la farmacia?", "Excuse me, where is the pharmacy?", "signora", "Non lo so. Io", "non", "abito qui.", "I don't know. I don't live here.", "Va bene, grazie!", "All right, thank you!"],
  ["g05.1", "Ti piace questa piazza?", "Do you like this square?", "signora", "Sì, è molto", "bella", "!", "Yes, it's very beautiful! (bello)", "Piace molto anche a me.", "I like it a lot too."],
  ["g03.2", "Dove abiti?", "Where do you live?", "signora", "Io", "abito", "in un'altra città.", "I live in another city. (abitare)", "Allora buona visita!", "Then enjoy your visit!"],
  ["g43.2", "Tutto bene?", "Is everything all right?", "signora", "Scusi,", "dov'è", "la stazione?", "Excuse me, where is the station?", "È lì, a destra.", "It's there, on the right."]
]);
PHR("street", "start", [
  ["Scusi, dov'è la stazione?", "signora", "Buongiorno! Cerchi qualcosa?", "Good morning! Are you looking for something?", "È lì, dopo il ponte.", "It's there, after the bridge."],
  ["Buongiorno!", "signora", "Ciao! Che bella giornata!", "Hi! What a beautiful day!", "Buongiorno! Come va?", "Good morning! How's it going?"]
]);
PHR("street", "middle", [
  ["È lontano?", "signora", "Il museo è dopo la piazza.", "The museum is after the square.", "No, è qui vicino!", "No, it's near here!"],
  ["Puoi ripetere?", "signora", "Vai a destra, poi a sinistra, poi sempre dritto!", "Go right, then left, then straight on!", "Certo! A destra, a sinistra e poi dritto.", "Of course! Right, left and then straight on."],
  ["Sto imparando l'italiano.", "signora", "Parli molto bene!", "You speak very well!", "Complimenti! È una bella lingua.", "Well done! It's a beautiful language."]
]);
PHR("street", "end", [
  ["Grazie mille!", "signora", "Ecco, è questa la strada.", "Here it is, this is the street.", "Prego! Buona giornata!", "You're welcome! Have a nice day!"],
  ["Buona giornata!", "signora", "Io torno al lavoro. Ciao!", "I'm going back to work. Bye!", "Grazie, anche a te!", "Thanks, you too!"]
]);

/* ---------- at a market stall ---------- */
GR("market", [
  ["g01.1", "Vuoi una mela?", "Would you like an apple?", "venditore", "Sì, due", "mele", ", per favore.", "Yes, two apples, please.", "Ecco le mele!", "Here are the apples!"],
  ["g41.1", "Che cosa cerchi?", "What are you looking for?", "venditore", "Dov'è", "il", "formaggio?", "Where is the cheese?", "È qui, vicino al pane.", "It's here, near the bread."],
  ["g41.2", "Buongiorno! Dimmi!", "Good morning! Tell me!", "venditore", "Quanto costano", "le", "arance?", "How much are the oranges?", "Costano poco, e sono buonissime!", "They cost little, and they're delicious!"],
  ["g08.1", "Oggi la frutta è bellissima!", "Today the fruit is very beautiful!", "venditore", "", "C'è", "anche il pane?", "Is there any bread too?", "Sì, è qui dietro.", "Yes, it's back here."],
  ["g43.1", "Vuoi un po' di pesce?", "Would you like some fish?", "venditore", "No, grazie. Io", "non", "mangio il pesce.", "No, thanks. I don't eat fish.", "Allora prendi la frutta!", "Then have some fruit!"],
  ["g05.1", "Vuoi una borsa per la frutta?", "Would you like a bag for the fruit?", "venditore", "Sì, una borsa", "piccola", ", per favore.", "Yes, a small bag, please. (piccolo)", "Eccola!", "Here it is!"],
  ["g03.2", "Che cosa cucini oggi?", "What are you cooking today?", "venditore", "Oggi", "cucino", "le verdure.", "Today I'm cooking vegetables. (cucinare)", "Buona idea!", "Good idea!"],
  ["g43.2", "Tutto bene?", "Is everything all right?", "venditore", "Sì, grazie.", "Chi", "vende il pane?", "Yes, thanks. Who sells bread?", "Mia sorella, lì a sinistra.", "My sister, there on the left."]
]);
PHR("market", "start", [
  ["Sto solo guardando, grazie.", "venditore", "Ciao! Posso aiutarti?", "Hi! Can I help you?", "Va bene! Io sono qui.", "All right! I'm here."],
  ["Quanto costa?", "venditore", "Guarda che bella pianta!", "Look, what a beautiful plant!", "Costa poco!", "It costs little!"]
]);
PHR("market", "middle", [
  ["Che cosa mi consigli?", "venditore", "Oggi c'è tutto!", "Today we have everything!", "Le arance! Sono buonissime.", "The oranges! They're delicious."],
  ["È buonissimo!", "venditore", "Com'è il mio formaggio?", "How is my cheese?", "Lo fa mia sorella!", "My sister makes it!"]
]);
PHR("market", "end", [
  ["Basta così, grazie.", "venditore", "Altro?", "Anything else?", "Va bene. Buona giornata!", "All right. Have a nice day!"],
  ["Posso pagare con la carta?", "venditore", "Paghi adesso?", "Are you paying now?", "Certo!", "Of course!"],
  ["Grazie mille!", "venditore", "Ecco la tua borsa!", "Here's your bag!", "Prego! Torna presto!", "You're welcome! Come back soon!"]
]);

/* ---------- at a restaurant. start = you read the menu, middle = you have ordered, end = you have eaten ---------- */
GR("restaurant", [
  ["g01.1", "Vuoi un gelato?", "Would you like an ice cream?", "cameriere", "Sì, due", "gelati", ", per favore!", "Yes, two ice creams, please!", "Due? Arrivano subito!", "Two? Coming right away!"],
  ["g41.1", "Tutto bene qui?", "Is everything all right here?", "cameriere", "Sì, ma dov'è", "il", "menù?", "Yes, but where is the menu?", "Ecco il menù!", "Here's the menu!"],
  ["g41.2", "Ecco l'acqua!", "Here's the water!", "cameriere", "Grazie! E dove sono", "i", "bicchieri?", "Thank you! And where are the glasses?", "Arrivano subito!", "They're coming right away!"],
  ["g08.1", "Hai ancora fame?", "Are you still hungry?", "cameriere", "Sì!", "C'è", "un dolce?", "Yes! Is there a dessert?", "Certo! Oggi c'è la torta.", "Of course! Today there's cake."],
  ["g43.1", "Ecco il vino!", "Here's the wine!", "cameriere", "Scusi, io", "non", "bevo il vino.", "Sorry, I don't drink wine.", "Allora porto l'acqua!", "Then I'll bring water!"],
  ["g05.1", "Vuoi ancora acqua?", "Would you like more water?", "cameriere", "Sì, una bottiglia", "piccola", ", per favore.", "Yes, a small bottle, please. (piccolo)", "Subito!", "Right away!"],
  ["g03.2", "Allora, che cosa mangi?", "So, what are you eating?", "cameriere", "Io", "mangio", "il pesce.", "I'm eating the fish. (mangiare)", "Ottima scelta!", "Excellent choice!"],
  ["g43.2", "Cerchi qualcosa?", "Are you looking for something?", "cameriere", "Sì,", "dov'è", "il bagno?", "Yes, where is the bathroom?", "In fondo, a sinistra.", "At the back, on the left."]
]);
PHR("restaurant", "start", [
  ["Che cosa mi consigli?", "cameriere", "Ecco il menù!", "Here's the menu!", "Qui è tutto buono!", "Everything is good here!"],
  ["Un attimo!", "cameriere", "Allora, che cosa prendi?", "So, what will you have?", "Va bene, torno dopo.", "All right, I'll come back later."]
]);
PHR("restaurant", "middle", [
  ["Un'acqua naturale, per favore.", "cameriere", "E da bere?", "And to drink?", "Subito!", "Right away!"],
  ["Dov'è il bagno?", "cameriere", "Cerchi qualcosa?", "Are you looking for something?", "In fondo, a destra.", "At the back, on the right."]
]);
PHR("restaurant", "end", [
  ["Il conto, per favore.", "cameriere", "Desideri altro?", "Would you like anything else?", "Subito!", "Right away!"],
  ["Posso pagare con la carta?", "cameriere", "Ecco il conto!", "Here's the bill!", "Certo!", "Of course!"],
  ["Grazie mille!", "cameriere", "Ecco il tuo resto.", "Here's your change.", "Grazie a te! Buona serata!", "Thank you! Have a nice evening!"]
]);

/* ---------- in a shop with clothes and bags ---------- */
GR("shop", [
  ["g01.1", "Prendi una borsa?", "Will you take a bag?", "commessa", "No, prendo due", "borse", "!", "No, I'll take two bags!", "Due? Benissimo!", "Two? Very good!"],
  ["g41.1", "Che cosa cerchi?", "What are you looking for?", "commessa", "Dov'è", "la", "giacca rossa?", "Where is the red jacket?", "Eccola!", "Here it is!"],
  ["g41.2", "Buongiorno! Dimmi!", "Good morning! Tell me!", "commessa", "Quanto costano", "le", "scarpe?", "How much are the shoes?", "Costano poco!", "They cost little!"],
  ["g08.1", "Questa giacca è bellissima!", "This jacket is very beautiful!", "commessa", "Vediamo!", "C'è", "uno specchio?", "Let's see! Is there a mirror?", "Sì, è lì in fondo.", "Yes, it's there at the back."],
  ["g43.1", "Vuoi questo cappello?", "Do you want this hat?", "commessa", "No, grazie. Io", "non", "porto il cappello.", "No, thanks. I don't wear hats.", "Peccato! È molto bello.", "What a pity! It's very beautiful."],
  ["g05.1", "Com'è la giacca?", "How is the jacket?", "commessa", "È troppo", "piccola", "!", "It's too small! (piccolo)", "Allora prova questa.", "Then try this one."],
  ["g03.2", "Che cosa compri?", "What are you buying?", "commessa", "Io", "compro", "questa borsa.", "I'm buying this bag. (comprare)", "Perfetto!", "Perfect!"],
  ["g43.2", "Hai tutto?", "Do you have everything?", "commessa", "Sì,", "dov'è", "la cassa?", "Yes, where is the till?", "È lì, vicino alla porta.", "It's there, near the door."]
]);
PHR("shop", "start", [
  ["Sto solo guardando, grazie.", "commessa", "Buongiorno! Posso aiutarti?", "Good morning! Can I help you?", "Certo, guarda!", "Of course, have a look!"],
  ["Quanto costa?", "commessa", "Ti piace questa borsa?", "Do you like this bag?", "Costa poco!", "It costs little!"]
]);
PHR("shop", "middle", [
  ["Posso provarlo?", "commessa", "Questo cappello è bellissimo!", "This hat is very beautiful!", "Certo! Lo specchio è lì.", "Of course! The mirror is there."],
  ["Non mi piace.", "commessa", "E questo, giallo e verde?", "And this one, yellow and green?", "Allora guarda questo!", "Then look at this one!"]
]);
PHR("shop", "end", [
  ["Basta così, grazie.", "commessa", "Altro?", "Anything else?", "Perfetto! La cassa è qui.", "Perfect! The till is here."],
  ["Posso pagare con la carta?", "commessa", "Paghi adesso?", "Are you paying now?", "Certo!", "Of course!"],
  ["Arrivederci!", "commessa", "Grazie, torna presto!", "Thank you, come back soon!", "Ciao! Buona giornata!", "Bye! Have a nice day!"]
]);

/* ---------- at a station: the ticket office ---------- */
GR("station", [
  ["g01.1", "Vuoi un biglietto?", "Would you like a ticket?", "cassiera", "Due", "biglietti", ", per favore.", "Two tickets, please.", "Ecco i biglietti!", "Here are the tickets!"],
  ["g41.1", "Cerchi qualcosa?", "Are you looking for something?", "cassiera", "Sì, dov'è", "il", "treno per il mare?", "Yes, where is the train to the seaside?", "È lì, a destra.", "It's there, on the right."],
  ["g41.2", "Buongiorno! Dimmi!", "Good morning! Tell me!", "cassiera", "Dove sono", "i", "treni?", "Where are the trains?", "Sono lì, in fondo.", "They're there, at the back."],
  ["g08.1", "Il treno è in ritardo!", "The train is late!", "cassiera", "Oh no!", "C'è", "un bar qui?", "Oh no! Is there a café here?", "Sì, vicino ai treni.", "Yes, near the trains."],
  ["g43.1", "È questo il tuo treno?", "Is this your train?", "cassiera", "No,", "non", "è questo.", "No, it isn't this one.", "Allora è l'altro!", "Then it's the other one!"],
  ["g05.1", "Com'è la tua valigia?", "What is your suitcase like?", "cassiera", "È piccola e", "rossa", ".", "It's small and red. (rosso)", "Ah, eccola!", "Ah, here it is!"],
  ["g03.2", "Parti oggi?", "Are you leaving today?", "cassiera", "Sì,", "parto", "adesso!", "Yes, I'm leaving now! (partire)", "Allora buon viaggio!", "Then have a good trip!"],
  ["g43.2", "Ecco il tuo biglietto!", "Here's your ticket!", "cassiera", "Grazie!", "Dov'è", "il treno?", "Thank you! Where is the train?", "Lì, a sinistra.", "There, on the left."]
]);
PHR("station", "start", [
  ["Un biglietto per Roma, per favore.", "cassiera", "Dove vuoi andare?", "Where do you want to go?", "Ecco il biglietto!", "Here's the ticket!"],
  ["Parli inglese?", "cassiera", "Non capisci l'italiano?", "Don't you understand Italian?", "Sì, un po'!", "Yes, a little!"]
]);
PHR("station", "middle", [
  ["Più lentamente, per favore.", "cassiera", "Il-treno-parte-dal-binario-in-fondo-a-destra!", "The train leaves from the platform at the back on the right!", "Certo! In fondo… a destra.", "Of course! At the back… on the right."],
  ["È lontano?", "cassiera", "Il treno è in fondo.", "The train is at the back.", "No, è qui vicino!", "No, it's near here!"],
  ["Dov'è il bagno?", "cassiera", "Cerchi qualcosa?", "Are you looking for something?", "È vicino al bar.", "It's near the café."]
]);
PHR("station", "end", [
  ["Grazie mille!", "cassiera", "Il tuo treno è lì, a destra.", "Your train is there, on the right.", "Buon viaggio!", "Have a good trip!"],
  ["Arrivederci!", "cassiera", "Il treno parte! Buon viaggio!", "The train is leaving! Have a good trip!", "Ciao!", "Bye!"]
]);

/* ---------- at a museum: the desk and the guide ---------- */
GR("museum", [
  ["g01.1", "Vuoi una mappa?", "Would you like a map?", "cassiera", "Sì, due", "mappe", ", per favore.", "Yes, two maps, please.", "Eccole!", "Here they are!"],
  ["g41.1", "Che cosa vuoi vedere?", "What do you want to see?", "guida", "Dov'è", "la", "statua?", "Where is the statue?", "È qui, a destra.", "It's here, on the right."],
  ["g41.2", "Allora, ti piace il museo?", "So, do you like the museum?", "guida", "Sì,", "i", "quadri sono bellissimi!", "Yes, the paintings are very beautiful!", "Sono d'accordo!", "I agree!"],
  ["g08.1", "Il museo è molto grande!", "The museum is very big!", "guida", "", "C'è", "una mappa?", "Is there a map?", "Sì, eccola!", "Yes, here it is!"],
  ["g43.1", "Fai una foto?", "Are you taking a photo?", "guida", "No, qui", "non", "faccio foto.", "No, I don't take photos here.", "Benissimo, grazie!", "Very good, thank you!"],
  ["g05.1", "Com'è la statua?", "What is the statue like?", "guida", "È molto", "antica", "!", "It's very old! (antico)", "Sì, e molto famosa!", "Yes, and very famous!"],
  ["g03.2", "Che cosa guardi?", "What are you looking at?", "guida", "Io", "guardo", "il quadro.", "I'm looking at the painting. (guardare)", "È bello, vero?", "It's beautiful, isn't it?"],
  ["g43.2", "Guarda questo quadro!", "Look at this painting!", "guida", "Che bello!", "Chi", "è la donna?", "How lovely! Who is the woman?", "Nessuno lo sa!", "Nobody knows!"]
]);
PHR("museum", "start", [
  ["Buongiorno!", "cassiera", "Entra! Il museo è aperto.", "Come in! The museum is open.", "Buongiorno!", "Good morning!"],
  ["Posso pagare con la carta?", "cassiera", "Il biglietto si paga qui.", "You pay for the ticket here.", "Certo!", "Of course!"]
]);
PHR("museum", "middle", [
  ["Che bello!", "guida", "Guarda questo quadro!", "Look at this painting!", "Sì, è molto famoso.", "Yes, it's very famous."],
  ["Dov'è il bagno?", "guida", "Cerchi qualcosa?", "Are you looking for something?", "In fondo, a sinistra.", "At the back, on the left."],
  ["Che cosa significa?", "guida", "Leggi questa parola antica!", "Read this ancient word!", "Significa «casa».", "It means “house”."]
]);
PHR("museum", "end", [
  ["Grazie mille!", "guida", "La visita finisce qui.", "The visit ends here.", "Prego! Torna presto!", "You're welcome! Come back soon!"],
  ["Arrivederci!", "guida", "Adesso il museo chiude.", "The museum is closing now.", "Ciao, a presto!", "Bye, see you soon!"]
]);

/* ---------- in a hotel: the desk ---------- */
GR("hotel", [
  ["g01.1", "Vuoi una coperta?", "Would you like a blanket?", "portiere", "Sì, due", "coperte", ", per favore.", "Yes, two blankets, please.", "Arrivano subito!", "They're coming right away!"],
  ["g41.1", "Tutto bene?", "Is everything all right?", "portiere", "Sì, ma dov'è", "la", "camera?", "Yes, but where is the room?", "In fondo, a destra.", "At the end, on the right."],
  ["g41.2", "Cerchi qualcosa?", "Are you looking for something?", "portiere", "Sì, dove sono", "le", "scale?", "Yes, where are the stairs?", "Sono lì, a sinistra.", "They're there, on the left."],
  ["g08.1", "Questa è la tua camera!", "This is your room!", "portiere", "Bella!", "C'è", "anche il bagno?", "Nice! Is there a bathroom too?", "Certo, è dietro la porta.", "Of course, it's behind the door."],
  ["g43.1", "Hai la valigia?", "Do you have your suitcase?", "portiere", "No,", "non", "ho la valigia.", "No, I don't have my suitcase.", "Allora è ancora in strada!", "Then it's still in the street!"],
  ["g05.1", "Com'è la camera?", "How is the room?", "portiere", "È molto", "bella", "!", "It's very nice! (bello)", "Grazie! Buon riposo!", "Thank you! Have a good rest!"],
  ["g03.2", "Parti oggi?", "Are you leaving today?", "portiere", "No, io", "resto", "ancora qui.", "No, I'm staying here. (restare)", "Benissimo!", "Very good!"],
  ["g43.2", "Una persona ti cerca!", "Somebody is looking for you!", "portiere", "", "Chi", "è?", "Who is it?", "Una donna con un cappello!", "A woman with a hat!"]
]);
PHR("hotel", "start", [
  ["Posso pagare con la carta?", "portiere", "La camera si paga adesso.", "You pay for the room now.", "Certo!", "Of course!"],
  ["Di dove sei?", "portiere", "Io non sono di qui.", "I'm not from here.", "Sono di un paese vicino al mare.", "I'm from a village near the sea."]
]);
PHR("hotel", "middle", [
  ["Puoi aiutarmi?", "portiere", "C'è un problema?", "Is there a problem?", "Certo, arrivo subito!", "Of course, I'm coming right away!"],
  ["Non capisco.", "portiere", "Il-bar-è-giù-la-camera-è-su-la-chiave-è-qui!", "The bar is down, the room is up, the key is here!", "Scusa! Adesso parlo piano.", "Sorry! Now I'll speak slowly."]
]);
PHR("hotel", "end", [
  ["Grazie mille!", "portiere", "Ecco la chiave!", "Here's the key!", "Prego! Buon riposo!", "You're welcome! Have a good rest!"],
  ["A domani!", "portiere", "Ci vediamo domani?", "See you tomorrow?", "Sì, a domani!", "Yes, see you tomorrow!"]
]);

/* ---------- at the doctor ---------- */
GR("doctor", [
  ["g01.1", "Hai un bambino?", "Do you have a child?", "dottoressa", "Due", "bambini", "!", "Two children!", "Che bella famiglia!", "What a lovely family!"],
  ["g41.1", "Che cosa hai?", "What's the matter?", "dottoressa", "Mi fa male", "la", "testa.", "My head hurts.", "Capisco. Devi riposare.", "I see. You have to rest."],
  ["g41.2", "Che cosa hai?", "What's the matter?", "dottoressa", "Mi fanno male", "le", "gambe.", "My legs hurt.", "Tu cammini troppo!", "You walk too much!"],
  ["g08.1", "Ecco la medicina per te.", "This is the medicine for you.", "dottoressa", "Grazie.", "C'è", "una farmacia qui vicino?", "Thank you. Is there a pharmacy near here?", "Sì, è in questa strada.", "Yes, it's in this street."],
  ["g43.1", "Dormi bene?", "Do you sleep well?", "dottoressa", "No, io", "non", "dormo bene.", "No, I don't sleep well.", "Allora niente caffè la sera!", "Then no coffee in the evening!"],
  ["g05.1", "Com'è la gamba?", "How is the leg?", "dottoressa", "È un po'", "rossa", ".", "It's a bit red. (rosso)", "Va bene, guardiamo.", "All right, let's have a look."],
  ["g03.2", "Mangi la frutta?", "Do you eat fruit?", "dottoressa", "Sì, io", "mangio", "molta frutta.", "Yes, I eat a lot of fruit. (mangiare)", "Perfetto!", "Perfect!"],
  ["g43.2", "Avanti!", "Come in!", "dottoressa", "Buongiorno!", "Chi", "è la dottoressa?", "Good morning! Who is the doctor?", "Sono io!", "That's me!"]
]);
PHR("doctor", "start", [
  ["Buongiorno!", "dottoressa", "Avanti!", "Come in!", "Buongiorno! Che cosa hai?", "Good morning! What's the matter?"],
  ["Puoi aiutarmi?", "dottoressa", "C'è un problema?", "Is there a problem?", "Certo! Sono qui per questo.", "Of course! That's what I'm here for."]
]);
PHR("doctor", "middle", [
  ["Ho tanto sonno.", "dottoressa", "Dormi abbastanza?", "Do you sleep enough?", "Allora devi riposare.", "Then you have to rest."],
  ["Meno male!", "dottoressa", "Va tutto bene!", "Everything is fine!", "Sì, puoi tornare a casa!", "Yes, you can go home!"]
]);
PHR("doctor", "end", [
  ["Grazie mille!", "dottoressa", "Ecco la medicina.", "Here's the medicine.", "Prego! Adesso riposa.", "You're welcome! Now rest."],
  ["Arrivederci!", "dottoressa", "Abbiamo finito.", "We're done.", "Ciao, buona giornata!", "Bye, have a nice day!"]
]);

/* ---------- at work, with colleagues you call tu. start = you arrive, middle = the day, end = the day is over ---------- */
GR("work", [
  ["g01.1", "Ti serve un libro?", "Do you need a book?", "anna", "Sì, due", "libri", ", per favore!", "Yes, two books, please!", "Eccoli!", "Here they are!"],
  ["g41.1", "Cerchi qualcosa?", "Are you looking for something?", "anna", "Sì, dov'è", "il", "telefono?", "Yes, where is the phone?", "È lì, sul tavolo.", "It's there, on the table."],
  ["g41.2", "Ti serve qualcosa?", "Do you need something?", "anna", "Sì, dove sono", "i", "libri?", "Yes, where are the books?", "Sono sul mio tavolo.", "They're on my table."],
  ["g08.1", "Tutto bene?", "Is everything all right?", "luca", "Sì!", "C'è", "un bagno qui?", "Yes! Is there a bathroom here?", "Certo! In fondo, a destra.", "Of course! At the back, on the right."],
  ["g43.1", "Vieni al bar?", "Are you coming to the bar?", "luca", "No, grazie. Oggi", "non", "bevo il caffè.", "No, thanks. I'm not drinking coffee today.", "Va bene! A dopo.", "All right! See you later."],
  ["g05.1", "Tutto bene?", "Is everything all right?", "anna", "Sì, ma la mia sedia è", "piccola", ".", "Yes, but my chair is small. (piccolo)", "Allora prendi la mia!", "Then take mine!"],
  ["g03.2", "Che cosa cerchi?", "What are you looking for?", "luca", "Io", "cerco", "il mio telefono.", "I'm looking for my phone. (cercare)", "È lì, vicino al libro!", "It's there, near the book!"],
  ["g43.2", "Domani arriva una nuova collega.", "A new colleague is coming tomorrow.", "anna", "Ah sì?", "Chi", "è?", "Oh yes? Who is it?", "È la sorella di Luca!", "It's Luca's sister!"]
]);
PHR("work", "start", [
  ["Piacere!", "luca", "Ciao, io sono Luca!", "Hi, I'm Luca!", "Piacere mio!", "Nice to meet you too!"],
  ["Puoi aiutarmi?", "anna", "Tutto bene?", "Is everything all right?", "Certo! Arrivo.", "Of course! I'm coming."]
]);
PHR("work", "middle", [
  ["Non c'è problema.", "luca", "Scusa, arrivo tardi!", "Sorry, I'm late!", "Grazie! Che gentile.", "Thank you! How kind."],
  ["Un attimo!", "anna", "Andiamo a mangiare?", "Shall we go and eat?", "Va bene, ti aspetto.", "All right, I'll wait for you."]
]);
PHR("work", "end", [
  ["Grazie mille!", "anna", "Hai lavorato molto bene!", "You worked very well!", "Grazie a te!", "Thank you!"],
  ["Ho tanto sonno.", "luca", "Tutto bene?", "Is everything all right?", "Anch'io! Che giornata!", "Me too! What a day!"]
]);

/* ---------- at a friend's home. start = you come in, middle = you eat, end = you go home ---------- */
GR("home", [
  ["g01.1", "Vuoi un biscotto?", "Would you like a biscuit?", "giulia", "Sì, due", "biscotti", ", per favore!", "Yes, two biscuits, please!", "Eccoli!", "Here they are!"],
  ["g41.1", "Ti serve qualcosa?", "Do you need something?", "giulia", "Sì, dov'è", "il", "bicchiere?", "Yes, where is the glass?", "È lì, vicino all'acqua.", "It's there, near the water."],
  ["g41.2", "Mi aiuti in cucina?", "Will you help me in the kitchen?", "giulia", "Certo! Dove sono", "i", "piatti?", "Of course! Where are the plates?", "Sono lì, a sinistra.", "They're there, on the left."],
  ["g08.1", "Ti serve qualcosa?", "Do you need something?", "giulia", "", "C'è", "ancora un po' di pane?", "Is there any bread left?", "Certo! È qui.", "Of course! It's here."],
  ["g43.1", "Vuoi un caffè?", "Would you like a coffee?", "giulia", "No, grazie. La sera", "non", "bevo il caffè.", "No, thanks. I don't drink coffee in the evening.", "Hai ragione! È tardi.", "You're right! It's late."],
  ["g05.1", "Ti piace la mia cucina?", "Do you like my kitchen?", "giulia", "Sì, è molto", "bella", "!", "Yes, it's very beautiful! (bello)", "Grazie! Ma è un po' piccola.", "Thank you! But it's a bit small."],
  ["g03.2", "Che cosa cerchi?", "What are you looking for?", "giulia", "Io", "cerco", "la mia borsa.", "I'm looking for my bag. (cercare)", "È sulla sedia!", "It's on the chair!"],
  ["g43.2", "Guarda questa vecchia foto!", "Look at this old photo!", "giulia", "Che bella!", "Chi", "è questa donna?", "How lovely! Who is this woman?", "È mia madre!", "It's my mother!"]
]);
PHR("home", "start", [
  ["Come stai?", "giulia", "Ciao, che bello vederti!", "Hi, how nice to see you!", "Bene, grazie! Entra!", "Fine, thanks! Come in!"],
  ["Che bello!", "giulia", "Ecco, questa è casa mia!", "Here, this is my home!", "Grazie! Vieni, entra.", "Thank you! Come on in."]
]);
PHR("home", "middle", [
  ["È buonissimo!", "giulia", "Ti piace?", "Do you like it?", "Grazie! È facile, sai?", "Thank you! It's easy, you know?"],
  ["Buon appetito!", "giulia", "Ecco, è tutto pronto!", "There, everything is ready!", "Grazie, anche a te!", "Thank you, you too!"]
]);
PHR("home", "end", [
  ["Grazie mille!", "giulia", "Questo è per te!", "This is for you!", "Figurati! Torna presto!", "You're welcome! Come back soon!"],
  ["A presto!", "giulia", "Vai già a casa?", "Are you going home already?", "A presto! Buon ritorno!", "See you soon! Have a safe trip home!"]
]);
