/* Italian in Action: the scenes of "CRISPR", the first course. Seven miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const FEVER = ANS("Vorrei qualcosa per la febbre.", "(|scusi, |scusa, )(vorrei|voglio|cerco|mi serve|ho bisogno di|prendo|avete|ha|hai|posso avere|mi dà|mi dai) (qualcosa|una medicina|qualche cosa) (per|contro) la febbre" + PF);
const SALTY = ANS("C'è troppo sale!", "(|no, |no! |scusi, |scusa, |sì, ma |mi dispiace, |ma )c'è troppo sale(| nella zuppa| qui)", "(|no, |sì, ma |scusi, |scusa, )(|la zuppa )(è troppo salata|ha troppo sale)", "(|no, )troppo sale");
const KEYS = ANS("Ho perso le chiavi.", "(|sì, |sì! |scusi, |scusa, |io )ho perso (le chiavi|le mie chiavi|le chiavi di casa)", "(|sì, )(non trovo|non riesco a trovare) (più |)(le chiavi|le mie chiavi)");
const ONMAP = ANS("Puoi mostrarmelo sulla mappa?", "(|scusi, |scusa, |no! |no, |ma )(puoi|può|potresti|potrebbe) (mostrarmelo|mostrarmela|farmelo vedere|farmela vedere|indicarmelo|mostrarmi|farmi vedere|indicarmi) (|la strada |la casa |dov'è )(sulla|nella) (mappa|cartina|piantina)" + PF, "(|scusi, |scusa, |no! |no, )me (lo|la) (puoi|può) (mostrare|far vedere|indicare) sulla (mappa|cartina)", "(|scusi, |scusa, )(me lo|me la|mi) (mostri|fai vedere|fa vedere|indichi) (|la strada )sulla (mappa|cartina)");
const THREEDAYS = ANS("Da tre giorni.", "(|ho questo dolore |ho male |mi fa male |sto male |è così )da (tre|3) giorni", "(sono|sono già) (tre|3) giorni");
const WRAP = ANS("Puoi fare un pacchetto regalo?", "(|no, |no, grazie. |sì, |scusi, |scusa, |basta così. )(puoi|può|potresti|potrebbe|mi puoi|mi può) (fare|farmi|farlo|incartare) (un |il |come |)(pacchetto regalo|pacco regalo|pacchetto|pacco|regalo)" + PF, "(|no, |sì, |scusi, |scusa, )(mi fai|mi fa|fai|fa|fate) un (pacchetto regalo|pacco regalo|pacchetto|pacco)" + PF, "(|sì, )(puoi|può) (incartarlo|impacchettarlo)(| come regalo)", "un (pacchetto|pacco) regalo" + PF);
const SMALLYOG = ANS("Uno yogurt piccolo, per favore.", "(|vorrei |prendo |posso avere |voglio |per me |sì, |mi dai )(uno |lo |un )yogurt piccolo" + PF, "(|lo voglio |lo prendo |quello |uno )piccolo" + PF, "(uno|un) piccolo yogurt" + PF);
const NOTOM = ANS("Niente pomodori, grazie!", "(|no, |no! |oggi )(niente|senza|no) (|i )pomodori(|,) (|grazie|per favore|oggi)", "(|no, |no! |oggi )non (voglio|prendo|compro|mangio) (|i |più )pomodori(|,) (|grazie)");

/* ---------- after lesson 1: at the chemist's ---------- */
SCENES["crispr1/yogurt"] = { at: "pharmacy", kind: "doctor", steps: [
  { fmt: "senti", line: "Nello yogurt ci sono tanti batteri buoni.", options: ["There are many good bacteria in yogurt.", "There are many bad bacteria in yogurt.", "There are many good bacteria in milk."] },
  PRACTISE,
  { fmt: "rispondi", head: "You feel ill. Answer the chemist.", speak: 1, who: "farmacista", line: "Buongiorno! Che cosa hai?", lineEn: "Good morning! What's the matter?", options: [
    { t: "Forse ho un virus.", en: "Maybe I have a virus." },
    { t: "Forse ho una guerra.", en: "Maybe I have a war.", re: ["Una guerra? Qui vendiamo solo medicine!", "A war? We only sell medicine here!"] },
    { t: "Forse ho un nemico.", en: "Maybe I have an enemy.", re: ["Un nemico? Allora chiama la polizia!", "An enemy? Then call the police!"] }],
    re: ["Oh, mi dispiace! Vediamo.", "Oh, I'm sorry! Let's see."] },
  { fmt: "dillo", who: "farmacista", line: "Allora, che cosa ti serve?", lineEn: "So, what do you need?", ask: "I'd like something for a fever.", ...SAID(FEVER), re: ["Ecco! E mangia un po' di yogurt.", "Here you are! And eat some yogurt."] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Perché il batterio ha paura?", lineEn: "Why is the bacterium scared?", before: "Perché arriva il suo", answer: "nemico", after: ": il virus!", cue: "enemy", en: "Because its enemy is coming: the virus!", word: ["il nemico", "the enemy"], re: ["Presto! Mangio lo yogurt e lo salvo!", "Quick! I'll eat the yogurt and save it!"] }
], end: { can: "ask for medicine at the chemist's", t: "I saved a billion bacteria. They tasted of strawberry.", p: ["Vorrei qualcosa per la febbre."] } };

/* ---------- after lesson 2: soup by the pink water ---------- */
SCENES["crispr1/saline"] = { at: "saltysoup", kind: "restaurant", steps: [
  { fmt: "situa", head: "Listen. What does the fox order?", line: "Per me il pesce con il limone. Niente sale!", en: "Fish with lemon for me. No salt!", cards: [{ pics: ["pesce", "limone"] }, { pics: ["pesce", "sale"] }, { pics: ["uova", "limone"] }, { pics: ["zuppa", "sale"] }] },
  { fmt: "rispondi", head: "You know the story of the water. Answer.", speak: 1, who: "cameriere", line: "Che strano! Perché l'acqua qui è rosa?", lineEn: "How strange! Why is the water here pink?", options: [
    { t: "Ci sono piccolissimi esseri viventi.", en: "There are very tiny living things." },
    { t: "Ci sono piccolissimi camerieri.", en: "There are very tiny waiters.", re: ["Camerieri nell'acqua? Io resto qui!", "Waiters in the water? I'm staying here!"] },
    { t: "C'è una bottiglia di vino rosso.", en: "There's a bottle of red wine.", re: ["Che peccato! Quello era vino buono!", "What a pity! That was good wine!"] }],
    re: ["Davvero? E amano il sale, come il nostro cuoco!", "Really? And they love salt, like our cook!"] },
  PRACTISE,
  { fmt: "dillo", who: "cameriere", line: "Ti piace la zuppa?", lineEn: "Do you like the soup?", ask: "There's too much salt!", ...SAID(SALTY), re: ["Scusa! Ne porto subito un'altra.", "Sorry! I'll bring another one right away."] },
  PRACTISE,
  { fmt: "componi", line: "Questo piatto rosa ha un nome strano.", en: "This pink dish has a strange name.", target: "Questo piatto rosa ha un nome strano.", extra: ["rosso", "strana"] }
], end: { can: "say what's wrong with your food", t: "I drank the sea. It needed less salt.", p: ["C'è troppo sale!"] } };

/* ---------- after lesson 3: with a policeman ---------- */
SCENES["crispr1/memoria"] = { at: "lostkeys", kind: "street", steps: [
  { fmt: "crea", head: "A policeman is looking for someone. Listen, and make the picture.", line: "Cerco un uomo con i capelli neri, gli occhiali e la barba.", en: "I'm looking for a man with black hair, glasses and a beard.", parts: [["i capelli neri", { hair: "neri" }], ["i capelli biondi", { hair: "biondi" }], ["gli occhiali", { specs: 1 }], ["la barba", { beard: 1 }], ["il cappello", { hat: 1 }]], want: [0, 2, 3] },
  PRACTISE,
  { fmt: "rispondi", head: "You’ve never seen this man.", speak: 1, who: "poliziotto", line: "Guarda bene la foto. Lo riconosci?", lineEn: "Look at the photo carefully. Do you recognise him?", options: [
    { t: "No, non lo riconosco.", en: "No, I don't recognise him." },
    { t: "Sì, è il mio batterio!", en: "Yes, it's my bacterium!", re: ["Un batterio con gli occhiali?", "A bacterium with glasses?"] },
    { t: "Sì, è la mia copia!", en: "Yes, it's my copy!", re: ["La tua copia? Allora vieni con me!", "Your copy? Then come with me!"] }],
    re: ["Va bene, grazie lo stesso.", "All right, thanks anyway."] },
  PRACTISE,
  { fmt: "dillo", who: "poliziotto", line: "E tu? Hai un problema?", lineEn: "And you? Do you have a problem?", ask: "I've lost my keys.", ...SAID(KEYS), re: ["Le chiavi? Sono nella tua mano!", "Your keys? They're in your hand!"] },
  { fmt: "detta", head: "The fox can’t find her glasses. They’re on her head. Write what you hear.", line: "La volpe ha una brutta memoria!", en: "The fox has a bad memory!", word: ["la memoria", "the memory"] }
], end: { can: "say that you've lost something", t: "I found the man. He was behind the glasses.", p: ["Ho perso le chiavi."] } };

/* ---------- after lesson 4: finding the way without GPS ---------- */
SCENES["crispr1/forbici"] = { at: "directions", kind: "street", steps: [
  { fmt: "storia", head: "Your phone is dead. Listen to the way, and put the pictures in order.", parts: [["Prima trovi un ponte.", { pics: ["ponte"] }], ["Poi vedi una chiesa.", { pics: ["chiesa"] }], ["Alla fine c'è una casa rosa.", { pics: ["casa"] }]], en: "First you find a bridge. Then you see a church. At the end there's a pink house." },
  PRACTISE,
  { fmt: "dillo", who: "signora", line: "È facile, vero?", lineEn: "It's easy, isn't it?", ask: "Can you show me on the map?", ...SAID(ONMAP), re: ["Certo! Noi siamo qui, e la casa è lì.", "Of course! We're here, and the house is there."] },
  { fmt: "suoni", pairs: [["la guida", "the guide"], ["il premio", "the prize"], ["le forbici", "the scissors"], ["la scoperta", "the discovery"]] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Ho trovato la strada! Che cosa vinco?", lineEn: "I found the way! What do I win?", before: "Vinci il primo", answer: "premio", after: "!", cue: "prize", en: "You win first prize!", word: ["il premio", "the prize"], re: ["Un panino, spero!", "A sandwich, I hope!"] }
], end: { can: "find your way without your phone", t: "I'm as precise as a GPS. We went to the bakery.", p: ["Puoi mostrarmelo sulla mappa?"] } };

/* ---------- after lesson 5: a hole in a jacket ---------- */
SCENES["crispr1/taglio"] = { at: "tailor", kind: "shop", steps: [
  { fmt: "rispondi", head: "Tell the tailor what’s wrong.", speak: 1, who: "sarto", line: "Buongiorno! Qual è il problema?", lineEn: "Good morning! What's the problem?", options: [
    { t: "La mia giacca ha un buco.", en: "My jacket has a hole." },
    { t: "La mia matita ha un buco.", en: "My pencil has a hole.", re: ["Una matita? Io sono un sarto!", "A pencil? I'm a tailor!"] },
    { t: "La mia gomma ha freddo.", en: "My eraser is cold.", re: ["Una gomma con la giacca? Che strano!", "An eraser with a jacket? How strange!"] }],
    re: ["Vedo. È stata la volpe?", "I see. Was it the fox?"] },
  { fmt: "ordina", head: "Ask him. Put the words in order.", ask: "Can you repair this jacket?", target: "Puoi riparare questa giacca?", extra: ["questo", "tagliare"], re: ["Certo! Ago, filo e dieci minuti.", "Of course! Needle, thread and ten minutes.", "sarto"] },
  PRACTISE,
  { fmt: "abbina", pairs: [["la matita", "the pencil"], ["la gomma", "the eraser"], ["lo strumento", "the tool"], ["le forbici", "the scissors"]] },
  PRACTISE,
  { fmt: "prezzo", head: "Listen. How much is it?", line: "Sono quindici euro.", en: "That's fifteen euros.", num: 15, sayWho: "sarto" }
], end: { can: "have your clothes repaired", t: "The hole was me. There was a biscuit in the pocket.", p: ["Puoi riparare questa giacca?"] } };

/* ---------- after lesson 6: with the doctor ---------- */
SCENES["crispr1/victoria"] = { at: "painvisit", kind: "doctor", steps: [
  { fmt: "suoni", pairs: [["la cura", "the treatment"], ["il paziente", "the patient"], ["il dolore", "the pain"], ["la cellula", "the cell"]] },
  { fmt: "rispondi", head: "You can hardly speak. Answer the doctor.", speak: 1, who: "dottoressa", line: "Buongiorno! Dove hai dolore?", lineEn: "Good morning! Where does it hurt?", options: [
    { t: "Ho un dolore alla gola.", en: "I have a pain in my throat." },
    { t: "Ho un dolore alla sedia.", en: "I have a pain in my chair.", re: ["Alla sedia? Io curo le persone!", "In your chair? I treat people!"] },
    { t: "Ho un dolore alla porta.", en: "I have a pain in my door.", re: ["Alla porta? Allora chiama un altro dottore!", "In your door? Then call another doctor!"] }],
    re: ["Vediamo! Apri la bocca.", "Let's see! Open your mouth."] },
  PRACTISE,
  { fmt: "dillo", who: "dottoressa", line: "Da quanto tempo hai questo dolore?", lineEn: "How long have you had this pain?", ask: "For three days.", ...SAID(THREEDAYS), re: ["Niente paura! Ecco la cura: tè e miele.", "Don't worry! Here's the treatment: tea and honey."] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Sei a letto? Ti porto una zuppa!", lineEn: "Are you in bed? I'll bring you some soup!", before: "Grazie! Così posso", answer: "guarire", after: "presto.", cue: "to get better", en: "Thank you! Then I can get better soon.", word: ["guarire", "to get better, to heal"], re: ["L'ho provata io. Era buonissima!", "I tried it myself. It was delicious!"] }
], end: { can: "tell a doctor how long it has hurt", t: "The soup is finished. I feel much better.", p: ["Da tre giorni."] } };

/* ---------- after lesson 7: presents for a baby ---------- */
SCENES["crispr1/kj"] = { at: "babyshop", kind: "shop", steps: [
  { fmt: "dichi", head: "Listen. Who buys what for the baby?", talk: [["nonna", "Per il bambino prendo il cappello e la palla.", "I'll take the hat and the ball for the baby."], ["nonno", "Io prendo i guanti, e un libro per dormire.", "I'll take the gloves, and a book for bedtime."]],
    names: ["La nonna", "Il nonno"], things: [{ it: "il cappello", pic: "cappello", who: 0 }, { it: "la palla", pic: "palla", who: 0 }, { it: "i guanti", pic: "guanti", who: 1 }, { it: "il libro", pic: "libro", who: 1 }] },
  PRACTISE,
  { fmt: "rispondi", head: "The baby is very young.", speak: 1, who: "commessa", line: "Che bello! Quanto è grande il bambino?", lineEn: "How lovely! How big is the baby?", options: [
    { t: "È piccolo: ha solo tre mesi.", en: "He's small: he's only three months old." },
    { t: "È raro: ha solo tre genitori.", en: "He's rare: he only has three parents.", re: ["Tre genitori? Di solito sono due!", "Three parents? Usually there are two!"] },
    { t: "È grande: ha già tre medicine.", en: "He's big: he already has three medicines.", re: ["Le medicine? Questo non è un ospedale!", "Medicines? This isn't a hospital!"] }],
    re: ["Allora prendi questo: è piccolo piccolo!", "Then take this one: it's teeny tiny!"] },
  { fmt: "scrivi", who: "volpe", line: "Guarda! Ho fatto un cappello per il bambino!", lineEn: "Look! I made a hat for the baby!", before: "È perfetto! È proprio su", answer: "misura", after: "!", cue: "made to measure", en: "It's perfect! It's really made to measure!", word: ["su misura", "made to measure"], re: ["Era un calzino. Non dire niente!", "It was a sock. Don't say anything!"] },
  PRACTISE,
  { fmt: "dillo", who: "commessa", line: "Perfetto! Vuoi altro?", lineEn: "Perfect! Would you like anything else?", ask: "Can you gift-wrap it?", ...SAID(WRAP), re: ["Certo! Carta blu o carta gialla?", "Of course! Blue paper or yellow paper?"] }
], end: { can: "buy a present and have it wrapped", t: "I'm the best present. I even wrapped myself.", p: ["Puoi fare un pacchetto regalo?"] } };

/* ---------- after the last lesson: a stomach ache after the market. Just you, without the fox. Four chapters, 10 exercises.
   What comes back: the yogurt, its bacteria and pink (0, 2, 4, 5), the tomatoes, the market and buying (1, 4, 9), the law (1), pain and the patient (3, 4), the enemy (5), the treatment (8).
   The surprise: it was not the pink yogurt at all (4, 5) ---------- */
SCENES["crispr1/big"] = { at: "tummy", kind: "doctor", cover: { ph: ["../images/cover-crispr-yogurt.avif", "A bowl of yogurt with blueberries and almonds", ["Sannidhishetty, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Blueberry_Almond_Yogurt_Bowl.jpg"], "50% 50%"], line: "You're at the market in Rome. You haven't had breakfast yet." }, story: {
  0: { title: "Il mercato", it: "Compri dieci pomodori. Poi un venditore ti chiama.", en: "You buy ten tomatoes. Then a seller calls you." },
  1: { label: "Lo yogurt", ph: ["../images/a255b5beaa98.avif", "A small glass bowl of white yogurt with a piece of fruit", ["Susan Slater, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg"], "50% 55%"], it: "Aspetti. Vicino a te una signora parla di una nuova legge.", en: "You wait. Near you a lady is talking about a new law.", fact: ["Nello yogurt ci sono miliardi di batteri buoni!", "There are billions of good bacteria in yogurt!"] },
  3: { title: "L'ospedale", ph: ["../images/cr-chop.avif", "A big modern hospital with many windows", ["ajay_suresh, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Children%27s_Hospital_of_Philadelphia_(CHOP)_(53590379823).jpg"], "50% 50%"], it: "Mangi lo yogurt, e la sera tutti i pomodori. Ma la notte stai male, e la mattina vai in ospedale.", en: "You eat the yogurt, and in the evening all the tomatoes. But at night you feel ill, and in the morning you go to the hospital." },
  8: { title: "La farmacia", it: "La cura è facile: una medicina. In farmacia ce ne sono quattro.", en: "The treatment is easy: a medicine. There are four at the chemist's." },
  9: { title: "Di nuovo al mercato", ph: ["../images/pizza-sanmarzano.avif", "Long tomatoes on a plant, some red and some still green", ["Goldlocki, GFDL", "https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg"], "50% 60%"], it: "Dopo due giorni stai bene. Hai fame, e torni al mercato.", en: "After two days you're fine. You're hungry, and you go back to the market." }
}, steps: [
  { fmt: "ascolta", head: "The seller asks you something. Which word do you hear?", line: "Vuoi provare lo yogurt rosa?", before: "Vuoi provare lo yogurt", options: ["rosa", "rosso", "russo"], after: "?", en: "Would you like to try the pink yogurt?", why: "<i lang=\"it\">Rosa</i> is pink, <i lang=\"it\">rosso</i> is red and <i lang=\"it\">russo</i> is Russian." },
  { fmt: "senti", line: "Con la nuova legge compro più pomodori!", options: ["With the new law I'll buy more tomatoes!", "With the new law I'll buy fewer tomatoes!", "With the new law I'll sell more tomatoes!"] },
  { fmt: "dillo", who: "venditore", line: "Allora, lo yogurt! Piccolo o grande?", lineEn: "So, the yogurt! Small or big?", ask: "A small yogurt, please.", ...SAID(SMALLYOG), re: ["Eccolo! Buon appetito!", "Here it is! Enjoy!"] },
  { fmt: "ordina", head: "Tell her. Put the words in order.", who: "dottoressa", line: "Buongiorno! Hai dolore?", lineEn: "Good morning! Are you in pain?", ask: "My stomach hurts.", target: "Mi fa male la pancia.", extra: ["il", "fai"], re: ["Mi dispiace! Vediamo.", "I'm sorry! Let's see."] },
  { fmt: "rispondi", head: "Tell the doctor the truth.", speak: 1, who: "dottoressa", line: "Che cosa hai mangiato ieri?", lineEn: "What did you eat yesterday?", options: [
    { t: "Uno yogurt e dieci pomodori.", en: "A yogurt and ten tomatoes." },
    { t: "Uno yogurt e dieci matite.", en: "A yogurt and ten pencils.", re: ["Dieci matite? Allora serve una gomma!", "Ten pencils? Then we need an eraser!"] },
    { t: "Uno yogurt e dieci pazienti.", en: "A yogurt and ten patients.", re: ["I miei pazienti? Ecco dove sono!", "My patients? So that's where they are!"] }],
    re: ["Dieci pomodori? Ecco il problema!", "Ten tomatoes? There's the problem!"] },
  { fmt: "completa", who: "dottoressa", line: "I batteri dello yogurt sono buoni!", lineEn: "The bacteria in yogurt are good!", before: "Meno male! Lo yogurt non è un", options: ["nemico", "paziente", "premio"], after: ".", en: "Thank goodness! Yogurt isn't an enemy.", word: ["il nemico", "the enemy"] },
  GRAMMAR("g03.2"),
  PHRASE("end", { fmt: "detta", head: "The doctor gives you advice. Write what you hear.", line: "Oggi devi bere molta acqua.", en: "Today you have to drink a lot of water.", sayWho: "dottoressa" }),
  { fmt: "menu", head: "It’s for your stomach, and you want to take it only once a day. Tap the right one.", title: "Le medicine", ok: 1,
    lines: [["La medicina rossa", "3 volte al giorno", "per la pancia"], ["La medicina blu", "1 volta al giorno", "per la pancia"], ["La medicina verde", "1 volta al giorno", "per la febbre"], ["La medicina gialla", "2 volte al giorno", "per la gola"]], why: "<i lang=\"it\">La pancia</i> is your stomach. Two medicines are for that, and only the blue one is once a day." },
  { fmt: "dillo", who: "venditore", line: "Ciao! Altri dieci pomodori?", lineEn: "Hi! Ten more tomatoes?", ask: "No tomatoes, thanks!", ...SAID(NOTOM), word: ["il pomodoro", "the tomato"], re: ["Niente pomodori? Ma sono buonissimi!", "No tomatoes? But they're delicious!"] }
], last: () => `${LAST("you walk away from a market stall full of tomatoes.", `<rect width="400" height="270" fill="#a9d3ea"/><circle cx="52" cy="44" r="18" fill="#f2c14e"/><path d="M0 176h400v94H0z" fill="#d9c7a3"/><path d="M0 96h70v80H0zM336 82h64v94h-64z" fill="#e3b58c"/><g fill="#7d9bb0"><path d="M18 114h18v24H18zM356 102h20v26h-20z"/></g><path d="M112 84h8v104h-8zM288 84h8v104h-8z" fill="#8a5530"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${100 + i * 26} 58h26v32q-13 14-26 0z" fill="${i % 2 ? "#fff8ea" : "#d9442b"}"/>`).join("")}<path d="M104 146h200v44H104z" fill="#a56a3a"/><path d="M104 146h200v7H104z" fill="#c98f55"/><g fill="#d9442b">${Array.from({ length: 9 }, (_, i) => `<circle cx="${122 + i * 20.5}" cy="138" r="10"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<circle cx="${152 + i * 21}" cy="123" r="10"/>`).join("")}</g><g fill="#4f8a4c">${Array.from({ length: 6 }, (_, i) => `<path d="M${147 + i * 21} 114h10l-5 5z"/>`).join("")}</g>${WALKER(330, 254, 1)}`)}${PARA("Mangi lo yogurt al sole. Ciao, pomodori!", "You eat the yogurt in the sun. Bye, tomatoes!")}`,
  end: { can: "tell a doctor what's wrong", p: ["Uno yogurt piccolo, per favore.", "Mi fa male la pancia."] } };
}
