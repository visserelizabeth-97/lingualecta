/* Italian in Action: the scenes of "Pompei". Five miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const WARM = ANS("È ancora caldo?", "(|scusi, |scusa, |ma )(|il pane |questo pane )è (ancora |)caldo", "(|scusi, |scusa, )è (ancora |)caldo (il|questo) pane");
const SOON = ANS("Arrivo tra cinque minuti!", "(|io )(arrivo|sono lì|sono da te|ci sono|vengo|sarò lì) (tra|fra|in) (cinque|5) minuti", "(tra|fra) (cinque|5) minuti (arrivo|sono lì|sono da te|ci sono)", "cinque minuti e (arrivo|sono lì)");
const START = ANS("A che ora comincia?", "(|scusi, |scusa, |e )(a che ora|quando) (comincia|inizia|cominciano|iniziano|combattono)", "(|scusi, |scusa, )(a che ora|quando) (comincia|inizia) lo spettacolo");
const DANGER = ANS("È pericoloso?", "(|ma |scusi, |scusa, )(|il vulcano |il Vesuvio )è pericoloso", "(|ma )è pericoloso (il vulcano|il Vesuvio|andare sul vulcano|salire)");
const HURT = ANS("Ti fa male?", "(|ma )ti fa (|molto |tanto |ancora )male", "ti fa male (il piede|molto|tanto)", "(hai|senti) (male|dolore)");
const GUIDE = ANS("Scusi, dov'è la mia guida?", "(|scusi, |mi scusi, |scusa, )(dov'è|dove si trova) la mia guida", "(|scusi, |mi scusi, |scusa, )(ha visto|hai visto) la mia guida", "(|scusi, |mi scusi, |scusa, )la mia guida(,|) dov'è");

/* ---------- after lesson 1: at the baker's ---------- */
SCENES["pompei/mattina"] = { at: "bakery", kind: "market", steps: [
  { fmt: "rispondi", head: "You want bread like in Pompeii.", speak: 1, who: "fornaio", line: "Buongiorno! Che pane vuoi?", lineEn: "Good morning! Which bread would you like?", options: [
    { t: "Un pane rotondo, per favore.", en: "A round loaf, please." },
    { t: "Un pane di pietra, per favore.", en: "A stone loaf, please.", re: ["Di pietra? E i tuoi denti?", "Stone? What about your teeth?"] },
    { t: "Un pane molto antico, per favore.", en: "A very old loaf, please.", re: ["Antico? Il mio pane è di stamattina!", "Old? My bread is from this morning!"] }],
    re: ["Eccolo! Ha otto pezzi, come una torta.", "Here it is! It has eight pieces, like a cake."] },
  PRACTISE,
  { fmt: "abbina", pairs: [["il pane", "the bread"], ["il fornaio", "the baker"], ["la strada", "the street"], ["la pietra", "the stone"]] },
  { fmt: "dillo", who: "fornaio", line: "È un pane buonissimo!", lineEn: "It's a delicious bread!", ask: "Is it still warm?", ...SAID(WARM), re: ["Caldissimo! Esce adesso dal forno.", "Very hot! It's just coming out of the oven."] },
  PRACTISE,
  { fmt: "prezzo", head: "Listen. How much is it?", line: "Sono due euro e dieci.", en: "That's two euros ten.", num: 2.1, sayWho: "fornaio" }
], end: { can: "buy bread from the baker", t: "Eight pieces: seven for me, one for you.", p: ["È ancora caldo?"] } };

/* ---------- after lesson 2: messages on walls and phones ---------- */
SCENES["pompei/muri"] = { at: "wall", kind: "street", steps: [
  { fmt: "quale", line: "C'è un messaggio sul muro.", en: "There's a message on the wall.", options: ["C'è un messaggio sul muro.", "C'è un messaggio sul mulo.", "C'è un messaggio sul mare."], why: "<i lang=\"it\">Muro</i> is a wall, <i lang=\"it\">mulo</i> is a mule and <i lang=\"it\">mare</i> is the sea." },
  PRACTISE,
  { fmt: "rispondi", head: "You love bread. Who gets your vote?", who: "volpe", line: "Una scritta rossa! Per chi votiamo?", lineEn: "Red writing! Who shall we vote for?", options: [
    { t: "Votiamo per il fornaio!", en: "Let's vote for the baker!" },
    { t: "Votiamo per il gladiatore!", en: "Let's vote for the gladiator!", re: ["Lui combatte bene, ma non fa il pane!", "He fights well, but he doesn't make bread!"] },
    { t: "Votiamo per il messaggio!", en: "Let's vote for the message!", re: ["Un messaggio non può fare il re!", "A message can't be king!"] }],
    re: ["Sì! Pane per tutte le volpi!", "Yes! Bread for all foxes!"] },
  { fmt: "traduci", head: "Luca sends you a message. Write back in Italian.", who: "luca", line: "Io sono qui! Dove sei?", lineEn: "I'm here! Where are you?", ask: "I'll be there in five minutes!", ...SAID(SOON), re: ["Cinque minuti italiani o cinque minuti veri?", "Five Italian minutes, or five real minutes?"] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Perché Luca non è qui?", lineEn: "Why isn't Luca here?", before: "Non lo so. Gli scrivo un", answer: "messaggio", after: ".", cue: "message", en: "I don't know. I'll write him a message.", word: ["il messaggio", "the message"], re: ["Scrivi sul muro! Dura duemila anni.", "Write it on the wall! It lasts two thousand years."] }
], end: { can: "text a friend that you're on your way", t: "Vote for the fox!", p: ["Arrivo tra cinque minuti!"] } };

/* ---------- after lesson 3: a show at the amphitheatre ---------- */
SCENES["pompei/anfiteatro"] = { at: "arena", kind: "museum", steps: [
  { fmt: "sbaglia", mine: "Due biglietti per le tre, per favore. Due posti vicini!", mineEn: "Two tickets for three o'clock, please. Two seats together!", who: "cassiera", line: "Ecco qui! Due biglietti per le sei, due posti vicini.", lineEn: "Here you are! Two tickets for six o'clock, two seats together.", title: "I biglietti", things: ["due biglietti", "alle tre", "due posti vicini"], ok: 1 },
  PRACTISE,
  { fmt: "suoni", pairs: [["il gladiatore", "the gladiator"], ["l'anfiteatro", "the amphitheatre"], ["la rissa", "the brawl, the riot"], ["combattere", "to fight"]] },
  { fmt: "dillo", who: "cassiera", line: "Oggi combattono i gladiatori!", lineEn: "Today the gladiators are fighting!", ask: "What time does it start?", ...SAID(START), re: ["Tra dieci minuti. Corri!", "In ten minutes. Run!"] },
  PRACTISE,
  { fmt: "ordina", who: "signore", line: "Ehi! Quello è il mio posto!", lineEn: "Hey! That's my seat!", ask: "No, this is my seat.", target: "No, questo è il mio posto.", extra: ["la", "questa"], re: ["Ah, scusa! Niente rissa oggi.", "Ah, sorry! No brawl today."] }
], end: { can: "go to a show", t: "I was ready to fight. The man was very big, so I sat down.", p: ["A che ora comincia?", "No, questo è il mio posto."] } };

/* ---------- after lesson 4: a walk on the volcano ---------- */
SCENES["pompei/vesuvio"] = { at: "volcano", kind: "street", steps: [
  { fmt: "situa", line: "Oggi c'è il sole. Prendi il cappello, non l'ombrello!", en: "It's sunny today. Take your hat, not your umbrella!", cards: [{ pics: ["sole", "cappello"] }, { pics: ["sole", "ombrello"] }, { pics: ["pioggia", "ombrello"] }, { pics: ["pioggia", "cappello"] }] },
  PRACTISE,
  { fmt: "abbina", pairs: [["il vulcano", "the volcano"], ["la cenere", "the ash"], ["la nuvola", "the cloud"], ["scappare", "to run away, to escape"]] },
  { fmt: "dillo", who: "guida", line: "Andiamo su, sul vulcano!", lineEn: "Let's go up the volcano!", ask: "Is it dangerous?", ...SAID(DANGER), re: ["No, tranquilli! Oggi il vulcano dorme.", "No, don't worry! Today the volcano is asleep."] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Aiuto! C'è la cenere nel cielo! Io scappo!", lineEn: "Help! There's ash in the sky! I'm running away!", before: "Ma no! È solo una", answer: "nuvola", after: ".", cue: "cloud", en: "Not at all! It's only a cloud.", word: ["la nuvola", "the cloud"], re: ["Una nuvola? Lo sapevo, naturalmente.", "A cloud? I knew that, of course."] }
], end: { can: "ask if something is dangerous", t: "I wasn't scared. I like running down mountains.", p: ["È pericoloso?"] } };

/* ---------- after lesson 5: il gesso is also the plaster on a broken foot ---------- */
SCENES["pompei/calchi"] = { at: "plaster", kind: "doctor", steps: [
  { fmt: "senti", line: "La volpe è caduta in un buco.", options: ["The fox fell into a hole.", "The fox fell off a wall.", "The fox jumped over a hole."] },
  PRACTISE,
  { fmt: "rispondi", head: "Tell the doctor where it hurts.", speak: 1, who: "dottoressa", line: "Buongiorno! Che cosa fa male alla volpe?", lineEn: "Good morning! What hurts the fox?", options: [
    { t: "Le fa male un piede.", en: "Her foot hurts." },
    { t: "Le fa male un buco.", en: "Her hole hurts.", re: ["Un buco non fa male!", "A hole can't hurt!"] },
    { t: "Le fa male un archeologo.", en: "Her archaeologist hurts.", re: ["Un archeologo? E dov'è?", "An archaeologist? Where is he?"] }],
    re: ["Vedo. Qui serve il gesso!", "I see. We need plaster here!"] },
  { fmt: "suoni", pairs: [["il gesso", "the plaster"], ["il buco", "the hole"], ["la forma", "the shape"], ["l'archeologo", "the archaeologist"]] },
  PRACTISE,
  { fmt: "dillo", who: "volpe", line: "Guarda! Il mio gesso ha la forma di un pane!", lineEn: "Look! My plaster has the shape of a loaf!", ask: "Does it hurt?", ...SAID(HURT), re: ["Solo un po'. Con un gelato passa!", "Only a bit. An ice cream would help!"] }
], end: { can: "ask if something hurts", t: "One day an archaeologist will find my plaster.", p: ["Ti fa male?"] } };

/* ---------- after the last lesson: an afternoon in the ruins of Pompeii. Just you, without the fox. Four chapters, 10 exercises.
   What comes back: tickets and visitors (0, 9), the walls and the baker (2, 3), the amphitheatre and the gladiators (2, 4, 5), the cloud and the volcano (7), the king (0, 3), the dig (9).
   The surprise: your guide is gone (4), and you find her with a description (5). Playful: 5 and what you like best (8) ---------- */
SCENES["pompei/big"] = { at: "ruins", kind: "museum", cover: { ph: ["../images/bb00af548d4a.avif", "The ruins of the forum of Pompeii with Mount Vesuvius behind", ["Commonists, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg"], "50% 50%"], line: "It's two in the afternoon. Pompeii is waiting for you." }, story: {
  0: { title: "L'ingresso", ph: ["../images/pm-abbondanza.avif", "A long straight Roman street in Pompeii with big stepping stones across it", ["© Ad Meskens / Wikimedia Commons, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pompeii_Via_dell%27_Abbondanza_01.jpg"], "50% 60%"], it: "Arrivi agli scavi di Pompei. Fa caldo e ci sono molti visitatori.", en: "You arrive at the excavations of Pompeii. It's hot and there are many visitors." },
  2: { title: "Le strade", ph: ["../images/6714bfe97fd8.avif", "A Pompeii street paved with big stone blocks and three raised stepping stones", ["Dvortygirl, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Wheel_ruts_Pompeii.JPG"], "50% 50%"], it: "Cammini sulle grandi pietre con la guida. Avete una mappa.", en: "You walk on the big stones with the guide. You have a map." },
  3: { label: "Il muro", ph: ["../images/cover-pompei-muri.avif", "Big red letters painted on an old wall in Pompeii", ["Tyler Bell, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg"], "50% 50%"], it: "Su un muro c'è una scritta rossa. La guida la legge per te.", en: "There's red writing on a wall. The guide reads it for you.", fact: ["Sui muri di Pompei ci sono migliaia di scritte!", "There are thousands of pieces of writing on the walls of Pompeii!"] },
  4: { title: "L'anfiteatro", ph: ["../images/78061279c3a5.avif", "The outside of the oval stone amphitheatre of Pompeii, with arches and stairs", ["Marco Ober, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Amphitheatre_of_Pompeii,_Exterior,_Sunset.jpg"], "50% 50%"], it: "Guardi l'anfiteatro e pensi ai gladiatori. Poi ti giri… e la guida non c'è più!", en: "You look at the amphitheatre and think of the gladiators. Then you turn round… and the guide is gone!" },
  7: { title: "La nuvola", ph: ["../images/272b42ce61d4.avif", "The huge round crater of Vesuvius seen from above", ["Pastorius, CC BY 2.5", "https://commons.wikimedia.org/wiki/File:Vesuvius_from_plane.jpg"], "50% 50%"], it: "Ecco la guida! Adesso guardate il vulcano. Sopra c'è una nuvola grande, e una signora ha paura.", en: "There's the guide! Now you look at the volcano. There's a big cloud above it, and a lady is scared." },
  9: { label: "L'uscita", it: "La visita agli scavi è finita. Torni all'ingresso.", en: "The visit to the excavations is over. You go back to the entrance." }
}, steps: [
  { fmt: "rispondi", head: "You would like someone to show you around.", who: "cassiera", line: "Buongiorno! Con il biglietto vuoi anche una guida?", lineEn: "Good morning! Would you like a guide with your ticket?", options: [
    { t: "Sì, vorrei una guida.", en: "Yes, I'd like a guide." },
    { t: "Sì, vorrei un re.", en: "Yes, I'd like a king.", re: ["Il re non c'è più! Abbiamo solo guide.", "The king is gone! We only have guides."] },
    { t: "Sì, vorrei un vulcano.", en: "Yes, I'd like a volcano.", re: ["Il vulcano è gratis. È lì, dietro!", "The volcano is free. It's there, at the back!"] }],
    re: ["Perfetto! In inglese o in italiano?", "Perfect! In English or in Italian?"], flow: 1 },
  { fmt: "ordina", head: "Tell her. Put the words in order.", ask: "A guide in Italian, please.", target: "Una guida in italiano, per favore.", extra: ["un", "alla"], re: ["Complimenti! Ecco il tuo biglietto.", "Well done! Here's your ticket.", "cassiera"] },
  { fmt: "menu", head: "It's three o'clock now. What can you still visit? Tap it.", who: "guida", line: "Oggi la casa del fornaio è chiusa.", lineEn: "Today the baker's house is closed.", title: "Gli scavi", ok: 2,
    lines: [["La casa del fornaio", "9–17", "il forno e il pane"], ["Le forme di gesso", "9–13", "persone e animali"], ["L'anfiteatro", "9–17", "i gladiatori"], ["Il palazzo", "9–14", "statue e quadri"]], why: "The baker's house is open until five on other days, but not today: <i lang=\"it\">è chiusa</i>." },
  { fmt: "senti", line: "Votate per il fornaio: fa un pane buonissimo!", options: ["Vote for the baker: he makes delicious bread!", "Vote for the baker: he makes delicious wine!", "Vote for the king: he makes delicious bread!"] },
  { fmt: "dillo", who: "signore", line: "Buongiorno! Tutto bene?", lineEn: "Good morning! Is everything all right?", ask: "Excuse me, where is my guide?", ...SAID(GUIDE), re: ["Non lo so. Com'è la sua guida?", "I don't know. What does your guide look like?"] },
  { fmt: "chi", head: "Another visitor has seen her. Listen. Which one is your guide?", clues: ["Ha i capelli neri e lunghi.", "Ha un cappello, ma non ha gli occhiali."], en: "She has long black hair. She has a hat, but she doesn't have glasses.", people: [{ hair: "neri", long: 1, hat: 1 }, { hair: "neri", long: 1, hat: 1, specs: 1 }, { hair: "neri", long: 1 }, { hair: "biondi", long: 1, hat: 1 }] },
  GRAMMAR("g41.2"),
  { fmt: "rispondi", head: "There's no danger. Calm her down.", who: "signora", line: "Oh no! È cenere? Dobbiamo scappare?", lineEn: "Oh no! Is it ash? Do we have to run away?", options: [
    { t: "No, è solo una nuvola.", en: "No, it's only a cloud." },
    { t: "Sì, è solo una pizza.", en: "Yes, it's only a pizza.", re: ["Una pizza nel cielo?", "A pizza in the sky?"] },
    { t: "No, è solo una rissa.", en: "No, it's only a brawl.", re: ["Una rissa? Allora scappo davvero!", "A brawl? Then I really am running away!"] }],
    re: ["Meno male! Domani piove, allora.", "Thank goodness! It'll rain tomorrow, then."] },
  PHRASE("end", { fmt: "libero", star: 2, speak: 1, head: "Say what’s true for you.", who: "guida", line: "Che cosa ti piace di più a Pompei?", lineEn: "What do you like most in Pompeii?",
    example: "Mi piace di più l'anfiteatro.", good: ["anfiteatro", "strade", "strada", "muri", "muro", "scritte", "scritta", "pane", "forno", "fornaio", "gladiatori", "gladiatore", "vulcano", "Vesuvio", "case", "casa", "storia", "pietre", "gesso", "forme", "calchi", "guida", "statue", "quadri", "mosaico", "messaggi", "tutto"], also: ["Mi piace l'anfiteatro", "L'anfiteatro!"], re: f => f.includes("tutto") ? "Tutto? Allora torna domani!" : f.includes("guida") ? "Oh, grazie! Che gentile!" : "Anche a me! È bellissimo." }),
  { fmt: "scrivi", who: "cassiera", line: "Allora, com'è Pompei?", lineEn: "So, how is Pompeii?", before: "Bellissima! Domani torno agli", answer: "scavi", after: "!", cue: "excavations", en: "Very beautiful! Tomorrow I'm coming back to the excavations!", word: ["lo scavo", "the excavation, the dig"], re: ["Tutti i visitatori dicono così!", "All visitors say that!"] }
], last: () => `${LAST("you walk down a street of big stones. Mount Vesuvius is behind the old columns, in the evening light.", `<rect width="400" height="270" fill="#f3c993"/><circle cx="310" cy="64" r="22" fill="#fbe3a0"/><path d="M40 168l92-88q12-10 24 4l10 8q10-8 20 0l100 76z" fill="#8d7a94"/><path d="M0 166h400v104H0z" fill="#b7a980"/>${[24, 76, 306, 358].map((x, i) => `<path d="M${x} ${i % 3 ? 84 : 112}h22v${i % 3 ? 98 : 70}h-22z" fill="#eadfc6"/><path d="M${x - 4} ${i % 3 ? 78 : 106}h30v8h-30zM${x - 4} 180h30v8h-30z" fill="#d8c9a6"/><path d="M${x + 7} ${i % 3 ? 90 : 118}v${i % 3 ? 88 : 60}M${x + 14} ${i % 3 ? 90 : 118}v${i % 3 ? 88 : 60}" stroke="#d8c9a6" stroke-width="2"/>`).join("")}<path d="M160 170h80l74 100H86z" fill="#9a917f"/><g fill="#857c6b"><ellipse cx="184" cy="196" rx="15" ry="5"/><ellipse cx="224" cy="196" rx="15" ry="5"/><ellipse cx="160" cy="222" rx="21" ry="7"/><ellipse cx="246" cy="222" rx="21" ry="7"/></g>${WALKER(204, 250, .95)}`)}${PARA("Prendi il treno. Ciao, Pompei!", "You take the train. Bye, Pompeii!")}`,
  end: { can: "visit Pompeii in Italian", p: ["Una guida in italiano, per favore.", "Scusi, dov'è la mia guida?"] } };
}
