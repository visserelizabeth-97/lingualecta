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
const GLOVES = ANS("Dove sono i guanti?", "(|sì! |sì, |scusi, |scusa, |certo! |certo, |ma )dove (sono|trovo|posso trovare|prendo) i guanti");
const WHOSE = ANS("Di chi è questo yogurt?", "(|sì! |sì, |scusa, |un po'. |ma )di chi è (questo |lo |quello |)yogurt", "(|sì! |sì, |scusa, )(questo |lo )yogurt(|,) di chi è");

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

/* ---------- the big scene: you are a new researcher, on your first day in a lab. An ordinary working day: your desk, the gloves, the microscope, a mistake in a text, somebody else's yogurt, the news.
   What comes back: the bacterium, the virus and the enemy (3), the scissors and precise (4), the patients and to get better (5, 8), yogurt (7), the treatment and the child (8), to repeat (9).
   The surprise: the yogurt in the fridge belongs to somebody (7). Playful: your first day (0), what you like about the work (10) ---------- */
SCENES["crispr1/big"] = { at: "firstday", kind: "work", cover: { ph: ["../images/cover-dna-modello.avif", "A model of the DNA double helix made of little red, white and blue balls", ["Ude, public domain", "https://commons.wikimedia.org/wiki/File:DNA_Helix_CPK.jpg"], "50% 50%"], line: "You're a researcher. Today is your first day at a DNA lab in Milan." }, story: {
  0: { title: "Il primo giorno", it: "Sono le nove. Entri nel laboratorio, e una collega ti saluta.", en: "It's nine o'clock. You go into the lab, and a colleague says hello." },
  2: { label: "Prima di cominciare", it: "Anna ti mostra tutto. Il primo lavoro è con i batteri.", en: "Anna shows you everything. The first job is with bacteria." },
  3: { title: "Il microscopio", ph: ["../images/a029546bf65a.avif", "A rod-shaped bacterium under the electron microscope", ["CDC / Evangeline Sowers, Janice Carr, public domain", "https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg"], "50% 15%"], it: "Adesso hai i guanti. Guardi un batterio al microscopio.", en: "Now you have the gloves. You look at a bacterium under the microscope.", fact: ["Nello yogurt ci sono miliardi di batteri buoni!", "There are billions of good bacteria in yogurt!"] },
  4: { label: "Un collega", ph: ["../images/cover-crispr-forbici.avif", "Old iron scissors on a light cloth", ["Haeferl, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Haslach_an_der_M%C3%BChl_-_Textiles_Zentrum_Haslach_-_23_-_Scheren.jpg"], "50% 50%"], it: "Luca scrive un testo per la scuola. Vuole spiegare CRISPR ai bambini.", en: "Luca is writing a text for a school. He wants to explain CRISPR to children." },
  7: { title: "La pausa", ph: ["../images/a255b5beaa98.avif", "A small glass bowl of white yogurt with a piece of fruit", ["Susan Slater, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg"], "50% 55%"], it: "È l'una. Hai fame, e nel frigorifero c'è uno yogurt.", en: "It's one o'clock. You're hungry, and there's a yogurt in the fridge." },
  8: { title: "La notizia", ph: ["../images/cover-crispr-kj.avif", "A newborn baby sleeps peacefully on a white blanket", ["Elizabeth, CC0", "https://commons.wikimedia.org/wiki/File:Newborn_baby_sleeps_in_a_basket.jpg"], "50% 50%"], it: "Anna legge una notizia. Un bambino molto piccolo ha una malattia rara, e i dottori fanno una medicina solo per lui.", en: "Anna is reading the news. A very young child has a rare illness, and the doctors make a medicine just for him." },
  9: { label: "La sera", it: "Sono le sei. Il primo giorno è finito.", en: "It's six o'clock. The first day is over." }
}, steps: [
  { fmt: "rispondi", head: "You don’t know anybody yet. Answer her.", speak: 1, who: "anna", line: "Buongiorno! Posso aiutarti?", lineEn: "Good morning! Can I help you?", options: [
    { t: "Sì, è il mio primo giorno.", en: "Yes, it's my first day." },
    { t: "Sì, è il mio primo virus.", en: "Yes, it's my first virus.", re: ["Un virus? Allora torna a letto!", "A virus? Then go back to bed!"] },
    { t: "Sì, è il mio primo caffè.", en: "Yes, it's my first coffee.", re: ["Il bar è qui vicino. Questo è un laboratorio!", "The bar is near here. This is a laboratory!"] }],
    re: ["Che bello! Io sono Anna. Vieni!", "How nice! I'm Anna. Come with me!"] },
  { fmt: "situa", head: "Anna shows you your desk. What’s on it?", line: "Sul tuo tavolo ci sono le chiavi, gli occhiali e un libro.", en: "On your table there are the keys, the glasses and a book.", cards: [{ pics: ["chiavi", "occhiali", "libro"] }, { pics: ["chiavi", "guanti", "libro"] }, { pics: ["telefono", "occhiali", "libro"] }, { pics: ["chiavi", "occhiali", "tazza"] }] },
  { fmt: "dillo", who: "anna", line: "Allora, cominciamo?", lineEn: "So, shall we start?", ask: "Where are the gloves?", ...SAID(GLOVES), re: ["Sono lì, vicino alla porta.", "They're there, near the door."] },
  { fmt: "senti", head: "Anna explains what they study here. What does she say?", line: "Il batterio riconosce il virus e lo taglia.", options: ["The bacterium recognises the virus and cuts it.", "The virus recognises the bacterium and cuts it.", "The bacterium recognises the virus and copies it."] },
  { fmt: "ordina", head: "Help him. Put the words in order.", who: "luca", line: "Allora scrivo: CRISPR è come le forbici.", lineEn: "So I'm writing: CRISPR is like scissors.", ask: "Yes, but it's very precise!", target: "Sì, ma è molto preciso!", extra: ["precisa", "e"], word: ["preciso", "precise"], re: ["Giusto! Lo scrivo subito.", "Right! I'll write that down now."] },
  { fmt: "errore", head: "Luca shows you his next sentence. One word is wrong. Tap it.", text: "Con questa medicina i pazienti sta meglio.", ok: 5, fix: "Con questa medicina i pazienti stanno meglio.", en: "With this medicine the patients feel better.", why: "One patient: <i lang=\"it\">sta</i>. Many patients: <i lang=\"it\">stanno</i>." },
  GRAMMAR("g41.1"),
  { fmt: "dillo", who: "luca", line: "Hai fame?", lineEn: "Are you hungry?", ask: "Whose yogurt is this?", ...SAID(WHOSE), re: ["È mio! Ma ne ho due, prendi pure.", "It's mine! But I have two, go ahead."] },
  { fmt: "completa", who: "luca", line: "E adesso come sta il bambino?", lineEn: "And how is the child now?", before: "Meglio! La", options: ["cura", "copia", "guerra"], after: "funziona, e lui torna a casa.", en: "Better! The treatment works, and he's going home.", word: ["la cura", "the cure, the treatment"], re: ["Che bella notizia!", "What good news!"] },
  PHRASE("end", { fmt: "componi", head: "Anna tells you the plan for tomorrow. Listen, and build the sentence.", line: "Domani ripetiamo tutto alle nove.", en: "Tomorrow we'll repeat everything at nine.", target: "Domani ripetiamo tutto alle nove.", extra: ["ripeto", "dalle"], sayWho: "anna" }),
  { fmt: "libero", speak: 1, head: "Say what you like. Every answer is good.", who: "anna", line: "Allora, che cosa ti piace di più qui?", lineEn: "So, what do you like most here?",
    example: "Mi piace il laboratorio.", good: ["laboratorio", "lavoro", "batteri", "batterio", "microscopio", "colleghi", "persone", "yogurt", "caffè", "pausa", "DNA", "CRISPR", "scienza", "libro", "forbici", "tutto", "Luca", "Anna", "frigorifero"], also: ["La pausa!", "Tutto!"], re: f => f.includes("yogurt") || f.includes("caffè") || f.includes("pausa") || f.includes("frigorifero") ? "Anche a me! La pausa è importante." : f.includes("tutto") ? "Tutto? Che bello! Allora a domani." : "Anche a me! Allora a domani." }
], last: () => `${LAST("the lab in the evening. A microscope, glass bottles and a cup of yogurt stand on the table, and the sun goes down behind the city.", `<defs><linearGradient id="lbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8fc0"/><stop offset=".55" stop-color="#f0a878"/><stop offset="1" stop-color="#fddc9c"/></linearGradient><linearGradient id="lbW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6dfd2"/><stop offset="1" stop-color="#c9c3bd"/></linearGradient></defs><path d="M0 0h400v270H0z" fill="url(#lbW)"/>
<path d="M22 16h208v138H22z" fill="#f7f3ea"/><path d="M30 24h192v122H30z" fill="url(#lbS)"/><circle cx="84" cy="108" r="30" fill="#fff0b8" opacity=".35"/><circle cx="84" cy="108" r="13" fill="#fff3c4"/>
<path d="M30 122h16v-14h14v8h18v-20h12v26h20v-12h16v6h22V98h14v18h20v-10h16v12h24v32H30z" fill="#8c7a98"/><path d="M130 146V92l5-7 5 7v-9l4-16 4 16v9l5-7 5 7v54z" fill="#6f5d80"/><path d="M30 134h34v-8h22v10h40v-6h44v8h52v8H30z" fill="#5a4b6c"/><g fill="#ffe19a"><path d="M36 128h3v3h-3zM70 130h3v3h-3zM100 126h3v3h-3zM176 124h3v3h-3zM188 134h3v3h-3zM210 128h3v3h-3z"/></g>
<path d="M126 24v122M30 84h192" stroke="#f7f3ea" stroke-width="5"/><path d="M30 24h192v5H30zM30 24h5v122h-5z" fill="#2b2417" opacity=".13"/><path d="M16 152h220v9H16z" fill="#fffaf0"/><path d="M16 159h220v4H16z" fill="#b7aea3"/>
<path d="M262 62h122v7H262z" fill="#a97a4f"/><path d="M262 67h122v4H262z" fill="#7b5535"/><path d="M262 71h122v7H262z" fill="#2b2417" opacity=".1"/>
<path d="M270 28h11v34h-11z" fill="#c8513a"/><path d="M282 22h13v40h-13z" fill="#3a6ea8"/><path d="M296 32h9v30h-9z" fill="#e0a93c"/><path d="M306 62l8-34 10 2-7 32z" fill="#2f8060"/><path d="M272 34h7M284 29h9M284 33h9" stroke="#fff" stroke-width="1.600" opacity=".7"/>
<path d="M340 62q-6 0-6-8V36h26v18q0 8-6 8z" fill="#c98a55"/><path d="M352 36h8v18q0 8-6 8h-5q3-10 3-26z" fill="#a0683a"/><path d="M347 36q-2-16-14-18 2 12 13 18M347 36q0-20 10-26 5 14-9 26M348 36q8-12 20-10-5 11-19 11" fill="#5b9854"/><path d="M347 36q0-14 7-20" stroke="#3f7343" stroke-width="1.500" fill="none"/>
<path d="M270 96h88v50h-88z" fill="#fff"/><path d="M270 96h88v50h-88z" fill="none" stroke="#b7aea3" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = 280 + i * 11, a = Math.sin(i * .95) * 14; return `<path d="M${x} ${121 - a}V${121 + a}" stroke="${["#e0a93c", "#5b9854", "#c8513a"][i % 3]}" stroke-width="2.600"/><circle cx="${x}" cy="${121 - a}" r="3.400" fill="#3a6ea8"/><circle cx="${x}" cy="${121 + a}" r="3.400" fill="#c8513a"/>`; }).join("")}
<path d="M0 206h400v64H0z" fill="#8f6a4a"/><path d="M0 194h400v16H0z" fill="#f0e8da"/><path d="M0 206h400v7H0z" fill="#b9ab96"/><path d="M0 194h210l-60 12H0z" fill="#ffd9a0" opacity=".5"/><path d="M20 226h104v44H20zM148 226h104v44H148zM276 226h104v44H276z" fill="#7a5839"/><path d="M62 236h20M190 236h20M318 236h20" stroke="#e0cfae" stroke-width="3.500" stroke-linecap="round"/>
<ellipse cx="122" cy="204" rx="44" ry="5" fill="#2b2417" opacity=".25"/><path d="M84 196q0-8 9-8h46q9 0 9 8v6H84z" fill="#33476b"/><path d="M126 188h13q9 0 9 8v6h-16z" fill="#243450"/><path d="M130 190q18-20 8-46-4-10-16-12l-3 9q9 2 11 9 5 20-11 40z" fill="#e8e4dc"/><path d="M130 190q18-20 8-46-3-7-9-10 10 30-10 56z" fill="#b8b2a8"/><path d="M86 172h44v5H86z" fill="#4a5a78"/><path d="M96 168h20v3.500H96z" fill="#bfe0ea"/><path d="M103 166.500h6v3h-6z" fill="#c8513a"/><g transform="rotate(-24 112 136)"><path d="M104 108h15v40h-15z" fill="#f4f1ea"/><path d="M114 108h5v40h-5z" fill="#bdb6ab"/><path d="M106 96h11v13h-11z" fill="#2b2f3a"/><path d="M103 93h17v5h-17z" fill="#444b5c"/><path d="M106 148h4v13h-4zM112 148h5v9h-5z" fill="#8b93a3"/></g><circle cx="139" cy="164" r="6.500" fill="#4a5a78"/><circle cx="137.500" cy="162.500" r="2.500" fill="#8b9ab8"/>
<ellipse cx="206" cy="204" rx="20" ry="4" fill="#2b2417" opacity=".2"/><path d="M199 154h12v18l14 26q2 5-4 5h-32q-6 0-4-5l14-26z" fill="#dcecf0" opacity=".85"/><path d="M193 184h24l8 14q2 5-4 5h-32q-6 0-4-5z" fill="#5aa3b8"/><path d="M211 184h6l8 14q2 5-4 5h-9q6-6-1-19z" fill="#3a7f95"/><path d="M196 152h18v4h-18z" fill="#c3d6dc"/><path d="M200 172l-9 17" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/><circle cx="202" cy="192" r="1.800" fill="#c9e8ef"/><circle cx="208" cy="188" r="1.300" fill="#c9e8ef"/>
<path d="M244 182h52v4h-52zM248 186h3v17h-3zM289 186h3v17h-3z" fill="#a97a4f"/>${[["#e0a93c", 252], ["#c8513a", 264], ["#5b9854", 276], ["#8a5aa0", 288]].map(([c, x]) => `<path d="M${x - 4} 166h8v30q0 5-4 5t-4-5z" fill="#e6f1f4" opacity=".9"/><path d="M${x - 4} 182h8v14q0 5-4 5t-4-5z" fill="${c}"/><path d="M${x - 2} 170v22" stroke="#fff" stroke-width="1.400" opacity=".8"/>`).join("")}
<ellipse cx="338" cy="204" rx="24" ry="4" fill="#2b2417" opacity=".22"/><path d="M318 170h38l-5 32h-28z" fill="#fff"/><path d="M345 170h11l-5 32h-10z" fill="#d8d2c8"/><path d="M319.500 178h35l-2.500 15h-30z" fill="#d95f7c"/><path d="M344 178h10.500l-2.500 15h-9z" fill="#b4425f"/><path d="M315 166h44v5h-44z" fill="#ece6dc"/><circle cx="332" cy="186" r="4" fill="#fff"/><path d="M340 166l12-26" stroke="#aab2bb" stroke-width="3" stroke-linecap="round"/><ellipse cx="353" cy="137" rx="4" ry="6" transform="rotate(25 353 137)" fill="#c3ccd3"/><path d="M0 0h400v270H0z" fill="#e58f5c" opacity=".06"/>`)}${PARA("Spegni la luce. A domani, laboratorio!", "You turn off the light. See you tomorrow, lab!")}`,
  end: { can: "manage your first day at work", p: ["Dove sono i guanti?", "Di chi è questo yogurt?"] } };
}
