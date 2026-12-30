/* Italian in Action: the scenes of "Il libro della vita". Four miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const CLOSE = ANS("A che ora chiude il castello?", "(|scusi, |scusa, )(a che ora|quando) chiude (|il castello)", "(|scusi, |scusa, )il castello (a che ora|quando) chiude", "(|scusi, |scusa, )(a che ora|quando) chiudete");
const PHOTO = ANS("Mi fai una foto?", "(|scusa, |per favore, )(mi fai|mi puoi fare|puoi farmi|puoi fare|mi faresti|potresti farmi|mi scatti) (una foto|una fotografia)" + PF);
const RECIPE = ANS("Mi dai la ricetta?", "(|nonna, )(mi dai|mi puoi dare|puoi darmi|posso avere|vorrei|mi daresti|potresti darmi) (la|questa|la tua) ricetta" + PF);
const TOWER = ANS("Una camera nella torre, per favore.", "(|vorrei |prendo |preferisco |voglio |voglio dormire in |vorrei dormire in )(|una |la )(camera|stanza) (nella|in) torre" + PF, "(|vorrei dormire |voglio dormire )nella torre" + PF);
const ONENIGHT = ANS("No, solo una notte!", "(|no, |no! |scusi, )(|è |era |sono |per )(solo|soltanto|solamente) (una|1) notte(| sola)", "(|no, |no! )una (sola notte|notte sola|notte)", "(|no, |no! )(|è |era |per )una notte (sola|soltanto|solamente|solo)");

/* ---------- after lesson 1: a visit to a castle ---------- */
SCENES["dna/castello"] = { at: "castle", kind: "museum", steps: [
  { fmt: "menu", head: "It's four in the afternoon. You want to go inside, for at most five euros. Tap the right line.", title: "Il castello", ok: 1,
    lines: [["La torre", "5 €", "aperta fino alle 14:00"], ["La vecchia cucina", "4 €", "aperta fino alle 18:00"], ["Il laboratorio", "8 €", "aperto fino alle 18:00"], ["Il giardino", "2 €", "chiuso oggi"]], why: "The tower closes at two, the laboratory is too expensive, and the garden is closed." },
  PRACTISE,
  { fmt: "ordina", head: "Ask the guide. Put the words in order.", ask: "Where is the old kitchen?", target: "Dov'è la vecchia cucina?", extra: ["il", "vecchio"], re: ["È qui! Ma non si mangia: è un laboratorio.", "It's here! But there's no eating: it's a laboratory.", "guida"] },
  PRACTISE,
  { fmt: "suoni", pairs: [["il corpo", "the body"], ["la cellula", "the cell"], ["il castello", "the castle"], ["la scoperta", "the discovery"]] },
  { fmt: "dillo", who: "guida", line: "Il castello è molto grande. Hai tempo?", lineEn: "The castle is very big. Do you have time?", ask: "What time does the castle close?", ...SAID(CLOSE), re: ["Alle sei. Dopo, resta solo il fantasma!", "At six. After that, only the ghost stays!"] }
], end: { can: "ask when a place closes", t: "I looked for food in the kitchen. I only found science.", p: ["A che ora chiude il castello?"] } };

/* ---------- after lesson 2: in a bookshop ---------- */
SCENES["dna/lettere"] = { at: "bookshop", kind: "shop", steps: [
  { fmt: "rispondi", head: "You want to read about DNA.", speak: 1, who: "commessa", line: "Ciao! Che cosa cerchi?", lineEn: "Hi! What are you looking for?", options: [
    { t: "Cerco un libro sul corpo.", en: "I'm looking for a book about the body." },
    { t: "Cerco una lettera d'amore.", en: "I'm looking for a love letter.", re: ["Che bello! Ma io vendo solo libri.", "How lovely! But I only sell books."] },
    { t: "Cerco un miliardo di libri.", en: "I'm looking for a billion books.", re: ["Un miliardo? Il negozio è piccolo!", "A billion? The shop is small!"] }],
    re: ["Ecco: «Il libro della vita», di Friedrich Miescher.", "Here: “The book of life”, by Friedrich Miescher."] },
  { fmt: "quale", line: "Il libro ha una copertina rossa.", en: "The book has a red cover.", options: ["Il libro ha una copertina rossa.", "Il libro ha una copertina rosa.", "Il libro ha una copertina grossa."] },
  PRACTISE,
  { fmt: "ordina", head: "You want to write down “Miescher”. Ask her.", ask: "How do you spell it?", target: "Come si scrive?", extra: ["scrivo", "chi", "sei"], re: ["Emme, i, e, esse… Aspetta, lo scrivo io!", "M, I, E, S… Wait, I'll write it down!", "commessa"] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Il DNA ha ventuno lettere, come l'italiano!", lineEn: "DNA has twenty-one letters, like Italian!", before: "No! Ha solo quattro", answer: "lettere", after: "!", cue: "letters", en: "No! It only has four letters!", word: ["la lettera", "the letter"], re: ["Quattro? Allora lo leggo in un minuto.", "Four? Then I'll read it in a minute."] }
], end: { can: "ask how to spell a word", t: "I bought a book too. It has pictures.", p: ["Come si scrive?"] } };

/* ---------- after lesson 3: photos on a spiral staircase ---------- */
SCENES["dna/elica"] = { at: "stairs", kind: "street", steps: [
  { fmt: "chi", head: "You're looking for the scientist. Listen. Who is it?", clues: ["La scienziata ha i capelli neri.", "Ha anche gli occhiali."], en: "The scientist has black hair. She also has glasses.", people: [{ hair: "neri", long: 1, specs: 1 }, { hair: "neri", long: 1 }, { hair: "biondi", long: 1, specs: 1 }, { hair: "rossi", long: 1 }] },
  PRACTISE,
  { fmt: "abbina", pairs: [["la scala", "the staircase, the ladder"], ["la foto", "the photo"], ["la forma", "the shape"], ["la scienziata", "the scientist (woman)"]] },
  PRACTISE,
  { fmt: "dillo", who: "anna", line: "Che bella scala! Sembra il DNA!", lineEn: "What a beautiful staircase! It looks like DNA!", ask: "Can you take a photo of me?", ...SAID(PHOTO), re: ["Certo! Sali e sorridi!", "Of course! Go up and smile!"] },
  { fmt: "componi", line: "La volpe è in tutte le foto!", en: "The fox is in all the photos!", target: "La volpe è in tutte le foto!", extra: ["la", "tutta"] }
], end: { can: "ask someone to take your photo", t: "I look good from every side. Like a double helix.", p: ["Mi fai una foto?"] } };

/* ---------- after lesson 4: grandmother's recipe ---------- */
SCENES["dna/ricetta"] = { at: "granny", kind: "home", steps: [
  { fmt: "lista", head: "Listen. What goes into grandmother's cake?", who: "nonna", line: "Per la torta prendo le uova, la farina e lo zucchero. Il latte non serve!", lineEn: "For the cake I take eggs, flour and sugar. You don't need milk!",
    things: [["le uova", 1, "uova"], ["la farina", 1, "farina"], ["lo zucchero", 1, "zucchero"], ["il latte", 0, "latte"], ["il sale", 0, "sale"], ["il limone", 0, "limone"]], re: ["È una ricetta facile!", "It's an easy recipe!"] },
  PRACTISE,
  { fmt: "rispondi", head: "Your mother makes this cake too. Answer.", who: "nonna", line: "Allora, com'è la mia torta?", lineEn: "So, how is my cake?", options: [
    { t: "È simile alla torta di mia madre!", en: "It's similar to my mother's cake!" },
    { t: "È simile alla borsa di mia madre!", en: "It's similar to my mother's bag!", re: ["Una borsa? Tua madre cucina male!", "A bag? Your mother is a bad cook!"] },
    { t: "È simile alla macchina di mia madre!", en: "It's similar to my mother's car!", re: ["Una macchina? Ti servono gli occhiali!", "A car? You need glasses!"] }],
    re: ["Davvero? Allora tua madre cucina bene.", "Really? Then your mother is a good cook."] },
  { fmt: "errore", text: "La ricetta della nonna è molto semplici.", ok: 6, fix: "La ricetta della nonna è molto semplice.", en: "Grandmother's recipe is very simple.", why: "One recipe is <i lang=\"it\">semplice</i>, two recipes are <i lang=\"it\">semplici</i>." },
  PRACTISE,
  { fmt: "dillo", who: "nonna", line: "Vuoi un'altra fetta?", lineEn: "Would you like another slice?", ask: "Can you give me the recipe?", ...SAID(RECIPE), re: ["La ricetta? È un segreto di famiglia!", "The recipe? It's a family secret!"] }
], end: { can: "ask for a recipe", t: "The secret is butter. You didn't hear it from me.", p: ["Mi dai la ricetta?"] } };

/* ---------- after the last lesson: a night in a castle that is a hotel now. Just you, without the fox. Four chapters, 10 exercises.
   What comes back: one night (0, 9), the staircase (3, 5), the mistake (3, 9), the book, blood and illness (4), the shape (5), the scientist and the photo (6), similar (8), to correct (4, 9).
   The surprise: there is somebody in your room already (3) ---------- */
SCENES["dna/big"] = { at: "castlehotel", kind: "hotel", cover: { ph: ["../images/cover-dna-castello.avif", "A round stone tower of an old castle, between the trees", ["Dktue, CC0", "https://commons.wikimedia.org/wiki/File:Nordostturm_in_T%C3%BCbingen_von_Norden_aus_gesehen.jpg"], "50% 50%"], line: "Tonight you're sleeping in an old castle." }, story: {
  0: { title: "L'arrivo", it: "È sera e piove. Entri in un vecchio castello: oggi è un albergo.", en: "It's evening and it's raining. You go into an old castle: today it's a hotel." },
  3: { title: "La scala", ph: ["../images/cover-dna-scala.avif", "A big spiral staircase, seen from above", ["Colin, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Vatican_Museums_Spiral_Staircase_2012.jpg"], "50% 50%"], it: "Sali una lunga scala a chiocciola e apri la porta. Ma nella camera c'è già una dottoressa!", en: "You go up a long spiral staircase and open the door. But there's already a doctor in the room!" },
  4: { title: "Il libro", ph: ["../images/cover-dna-lettere.avif", "Many old wooden letters for printing", ["Michellecornelison, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Wood_letterpres_type_at_Washington_University_in_St._Louis.jpg"], "50% 50%"], it: "La dottoressa ride. Ha un vecchio libro, e deve correggere le pagine. Leggete insieme.", en: "The doctor laughs. She has an old book, and she has to correct the pages. You read it together.", fact: ["Le lettere del tuo DNA sono circa tre miliardi!", "The letters of your DNA are about three billion!"] },
  5: { label: "La foto", ph: ["../images/cover-dna-modello.avif", "A model of the DNA double helix made of red, white and blue balls", ["Ude, public domain", "https://commons.wikimedia.org/wiki/File:DNA_Helix_CPK.jpg"], "50% 50%"], it: "Nel libro c'è anche una foto strana.", en: "There's a strange photo in the book too." },
  8: { label: "Un'altra camera", it: "È tardi. Il portiere ti porta la chiave di un'altra camera.", en: "It's late. The porter brings you the key to another room." },
  9: { title: "La mattina", ph: ["../images/cover-dna-ricetta.avif", "Two hands full of red strawberries", ["Marc-Lautenbacher, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Organic-strawberries_Canada.jpg"], "50% 50%"], it: "Hai dormito bene. Per colazione ci sono le fragole. Poi il portiere ti dà il conto.", en: "You slept well. There are strawberries for breakfast. Then the porter gives you the bill." }
}, steps: [
  { fmt: "rispondi", head: "You're staying one night. Answer the porter.", who: "portiere", line: "Buonasera! Per quante notti?", lineEn: "Good evening! For how many nights?", options: [
    { t: "Per una notte, per favore.", en: "For one night, please." },
    { t: "Per un miliardo di notti.", en: "For a billion nights.", re: ["Un miliardo? Che lunga vacanza!", "A billion? What a long holiday!"] },
    { t: "Per una lettera, per favore.", en: "For a letter, please.", re: ["Una lettera? Questo è un albergo!", "A letter? This is a hotel!"] }],
    re: ["Perfetto! E la mattina c'è la colazione.", "Perfect! And in the morning there's breakfast."] },
  { fmt: "situa", head: "Listen to the porter. What’s for breakfast?", line: "Per colazione ci sono le uova, il pane e il caffè.", en: "For breakfast there are eggs, bread and coffee.", cards: [{ pics: ["uova", "pane", "tazza"] }, { pics: ["uova", "torta", "tazza"] }, { pics: ["uova", "pane", "latte"] }, { pics: ["mela", "pane", "tazza"] }] },
  { fmt: "dillo", who: "portiere", line: "Allora, dove vuoi dormire?", lineEn: "So, where would you like to sleep?", ask: "A room in the tower, please.", ...SAID(TOWER), re: ["Va bene! Ma la scala è molto lunga.", "All right! But the staircase is very long."] },
  { fmt: "ordina", who: "dottoressa", line: "Buonasera! Questa è la mia camera!", lineEn: "Good evening! This is my room!", ask: "Sorry, there's a mistake!", target: "Scusi, c'è un errore!", extra: ["sono", "una"], re: ["Non c'è problema! Entra, fuori piove.", "No problem! Come in, it's raining outside."] },
  { fmt: "menu", head: "You want to read about blood, but not about an illness. Tap the right chapter.", title: "Il libro", ok: 1,
    lines: [["Le malattie", "p. 12", "la febbre, il sangue"], ["Il corpo", "p. 40", "la cellula, il sangue"], ["Le ricette", "p. 65", "il gene, la proteina"], ["Le scoperte", "p. 90", "il castello, la nucleina"]], why: "The first chapter has <i lang=\"it\">il sangue</i> too, but it's about illnesses: <i lang=\"it\">le malattie</i>." },
  { fmt: "completa", who: "dottoressa", line: "Che cos'è, secondo te? Una scala?", lineEn: "What is it, do you think? A staircase?", before: "No, è la", options: ["forma", "copia", "malattia"], after: "del DNA!", en: "No, it's the shape of DNA!", word: ["la forma", "the shape"], re: ["Sì! È una doppia elica.", "Yes! It's a double helix."] },
  { fmt: "componi", line: "Questa foto è di una scienziata famosa.", en: "This photo is by a famous scientist.", target: "Questa foto è di una scienziata famosa.", extra: ["scienziato", "questo"] },
  GRAMMAR("g08.1"),
  PHRASE("end", { fmt: "rispondi", speak: 1, head: "You like the new room. Answer.", who: "portiere", line: "Ecco! Com'è questa camera?", lineEn: "Here! How is this room?", options: [
    { t: "È simile alla mia camera. Che bella!", en: "It's similar to my own room. How lovely!" },
    { t: "È simile a una prigione. Che brutta!", en: "It's similar to a prison. How ugly!", re: ["Ehi! Ma ha un letto grandissimo!", "Hey! But it has a huge bed!"] },
    { t: "È simile a una zuppa. Che buona!", en: "It's similar to a soup. How tasty!", re: ["Una zuppa? Forse hai fame!", "A soup? Maybe you're hungry!"] }],
    re: ["Bene! Allora, buonanotte.", "Good! Good night, then."] }),
  { fmt: "traduci", who: "portiere", line: "Ecco il conto. Tre notti, vero?", lineEn: "Here's the bill. Three nights, right?", ask: "No, only one night!", ...SAID(ONENIGHT), re: ["Mi dispiace! Devo correggere il conto.", "I'm sorry! I have to correct the bill."] }
], last: () => `${LAST("you walk away from a castle with a round tower. The sun is shining again.", `<rect width="400" height="270" fill="#a9d3ea"/><circle cx="70" cy="50" r="20" fill="#f2c14e"/><path d="M0 170q90-60 200-20t200-26v146H0z" fill="#8fb37a"/><path d="M150 84h130v92H150z" fill="#cbb994"/><path d="M150 84v-12h16v12h18v-12h18v12h18v-12h18v12h18v-12h24v12z" fill="#cbb994"/><path d="M262 60h56v116h-56z" fill="#b9a57e"/><path d="M254 62l36-46 36 46z" fill="#b5532e"/><path d="M290 16V4l16 5-16 5" fill="#d9442b"/><path d="M196 176v-34q18-24 36 0v34z" fill="#6b4327"/><g fill="#4c6b7a"><rect x="166" y="102" width="12" height="20" rx="6"/><rect x="244" y="102" width="12" height="20" rx="6"/><rect x="284" y="78" width="12" height="22" rx="6"/><rect x="284" y="126" width="12" height="22" rx="6"/></g><path d="M196 176h36q-10 40-50 94H92q80-44 104-94z" fill="#e2d2b2"/>${WALKER(140, 254, 1)}`)}${PARA("Esci dal castello. Che notte strana!", "You leave the castle. What a strange night!")}`,
  end: { can: "stay in an Italian hotel", p: ["Una camera nella torre, per favore.", "Scusi, c'è un errore!"] } };
}
