/* Italian in Action: the scenes of "Il libro della vita". Four miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const CLOSE = ANS("A che ora chiude il castello?", "(|scusi, |scusa, )(a che ora|quando) chiude (|il castello)", "(|scusi, |scusa, )il castello (a che ora|quando) chiude", "(|scusi, |scusa, )(a che ora|quando) chiudete");
const PHOTO = ANS("Mi fai una foto?", "(|scusa, |per favore, )(mi fai|mi puoi fare|puoi farmi|puoi fare|mi faresti|potresti farmi|mi scatti) (una foto|una fotografia)" + PF);
const RECIPE = ANS("Mi dai la ricetta?", "(|nonna, )(mi dai|mi puoi dare|puoi darmi|posso avere|vorrei|mi daresti|potresti darmi) (la|questa|la tua) ricetta" + PF);
const HERRECIPE = ANS("Posso avere la ricetta?", "(|sì! |sì, |mmm! )(posso avere|mi dai|mi può dare|puoi darmi|vorrei) la (|tua |sua )ricetta(| delle lasagne)" + PF, "(|sì! |sì, )(qual è|com'è) la (|tua |sua )ricetta");

/* ---------- after lesson 1: a visit to a castle ---------- */
SCENES["dna/castello"] = { at: "castle", kind: "museum", steps: [
  { fmt: "rispondi", head: "You’re at the desk of the castle. Say what you want to see.", speak: 1, who: "cassiera", line: "Buongiorno! Che cosa vuoi vedere?", lineEn: "Good morning! What do you want to see?", options: [
    { t: "Vorrei vedere la vecchia cucina.", en: "I'd like to see the old kitchen." },
    { t: "Vorrei vedere la vecchia cuoca.", en: "I'd like to see the old cook.", re: ["La cuoca? È in vacanza!", "The cook? She's on holiday!"] },
    { t: "Vorrei vedere la vecchia pizza.", en: "I'd like to see the old pizza.", re: ["Vecchia? Qui la pizza è nuova!", "Old? The pizza here is new!"] }],
    re: ["Certo! La cucina è aperta.", "Of course! The kitchen is open."] },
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

/* ---------- the big scene: dinner with Giulia's family. A dinner as it could happen: you bring strawberries, grandmother's recipe has a mistake, an old photo falls out of the book, everybody talks about who looks like whom.
   What comes back: the recipe (2, 3, 7), the mistake and to correct (3), the letters and the photo (4, 5), similar (5, 9, 10), the shape and the staircase (7), the scientist (8).
   The surprise: the woman in the old photo is grandmother herself (4). Playful: a kilo of salt (3), who you look like (10) ---------- */
GR("familydinner", [["g43.2", "Senti? È il telefono!", "Do you hear that? It's the phone!", "giulia", "", "Chi", "è?", "Who is it?", "È mia madre. Arriva tra poco!", "It's my mother. She'll be here soon!"]]);
SCENES["dna/big"] = { at: "familydinner", kind: "home", cover: { ph: ["../images/cover-dna-ricetta.avif", "Two hands full of red strawberries", ["Marc-Lautenbacher, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Organic-strawberries_Canada.jpg"], "50% 50%"], line: "You're having dinner with Giulia's family. Who has whose eyes?" }, story: {
  0: { title: "La porta", it: "Arrivi a casa di Giulia. Sua nonna apre la porta.", en: "You arrive at Giulia's home. Her grandmother opens the door." },
  2: { title: "A tavola", it: "Mangiate le lasagne della nonna. Sono buonissime!", en: "You eat grandmother's lasagne. It's delicious!" },
  4: { title: "La foto", it: "La nonna corregge la ricetta. Poi dal libro cade una vecchia foto.", en: "Grandmother corrects the recipe. Then an old photo falls out of the book." },
  5: { label: "Gli occhi", ph: ["../images/dna-occhio.avif", "A grey and green eye, from very close", ["Petr Novák, Wikipedia, CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Eye_iris.jpg"], "50% 50%"], it: "Tutti guardano la foto. Poi guardano Giulia.", en: "Everybody looks at the photo. Then they look at Giulia." },
  7: { title: "Le fragole", ph: ["../images/c1b26b89792f.avif", "A pink, sticky thread is pulled out of a strawberry mixture", ["Lexonthewolf, CC BY 4.0", "https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg"], "50% 50%"], it: "Giulia studia biologia. Con le tue fragole fa un esperimento: questo filo rosa è il DNA!", en: "Giulia studies biology. She does an experiment with your strawberries: this pink thread is DNA!", fact: ["In ogni cellula ci sono due metri di DNA!", "There are two metres of DNA in every cell!"] },
  8: { label: "La scienziata", ph: ["../images/dna-franklin.avif", "A black and white photo of Rosalind Franklin, a young woman with dark hair", ["CSHL, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rosalind-franklin-in-paris.jpg"], "45% 40%"], it: "Giulia ha anche un libro su Rosalind Franklin.", en: "Giulia also has a book about Rosalind Franklin." },
  9: { title: "Il caffè", it: "La nonna porta il caffè. Tutti parlano della famiglia.", en: "Grandmother brings the coffee. Everybody is talking about the family." }
}, steps: [
  { fmt: "completa", who: "nonna", line: "Buonasera! Entra, la cena è pronta.", lineEn: "Good evening! Come in, dinner is ready.", before: "Grazie per", options: ["l'invito", "l'errore", "la lettera"], after: "!", en: "Thank you for the invitation!", re: ["Figurati! Che belle fragole!", "You're welcome! What lovely strawberries!"] },
  { fmt: "senti", head: "Listen. Who does Giulia introduce?", line: "Lui è mio fratello Luca, e questo è il nonno.", options: ["He's my brother Luca, and this is grandfather.", "He's my friend Luca, and this is grandfather.", "He's my brother Luca, and this is my father."] },
  { fmt: "dillo", who: "nonna", line: "Allora, ti piacciono le mie lasagne?", lineEn: "So, do you like my lasagne?", ask: "Can I have the recipe?", ...SAID(HERRECIPE), word: ["la ricetta", "the recipe"], re: ["Certo! È in questo vecchio libro.", "Of course! It's in this old book."] },
  { fmt: "rispondi", head: "Grandmother reads her old recipe. What do you say?", speak: 1, who: "nonna", line: "Aspetta. Qui c'è scritto: un chilo di sale!", lineEn: "Wait. It says here: a kilo of salt!", options: [
    { t: "Un chilo? Forse è un errore!", en: "A kilo? Maybe it's a mistake!" },
    { t: "Un chilo? Forse è poco!", en: "A kilo? Maybe it's not much!", re: ["Poco? Allora ti porto anche l'acqua!", "Not much? Then I'll bring you some water too!"] },
    { t: "Un chilo? Forse è zucchero!", en: "A kilo? Maybe it's sugar!", re: ["Le lasagne dolci? No, grazie!", "Sweet lasagne? No, thank you!"] }], word: ["l'errore", "the mistake"],
    re: ["Hai ragione! Devo correggere la ricetta.", "You're right! I have to correct the recipe."] },
  { fmt: "ordina", head: "Ask her. Put the words in order.", who: "nonna", line: "Oh, guarda! Questa foto ha sessant'anni.", lineEn: "Oh, look! This photo is sixty years old.", ask: "Who is this woman?", target: "Chi è questa donna?", extra: ["questo", "dove"], re: ["Sono io! Avevo vent'anni.", "It's me! I was twenty."] },
  { fmt: "componi", head: "Luca says what everybody is thinking. Listen, and build the sentence.", line: "Giulia e la nonna sono molto simili!", en: "Giulia and grandmother are very similar!", target: "Giulia e la nonna sono molto simili!", extra: ["simile", "è"], word: ["simile", "similar"] },
  GRAMMAR("g05.1"),
  { fmt: "completa", who: "giulia", line: "Il DNA è come un libro di ricette.", lineEn: "DNA is like a recipe book.", before: "E che", options: ["forma", "lettera", "foto"], after: "ha?", en: "And what shape does it have?", word: ["la forma", "the shape"], re: ["È come una scala a chiocciola!", "It's like a spiral staircase!"] },
  { fmt: "scrivi", who: "luca", line: "Chi era Rosalind Franklin?", lineEn: "Who was Rosalind Franklin?", before: "Era una grande", answer: "scienziata", after: ". La foto del DNA è famosa!", cue: "scientist", en: "She was a great scientist. The photo of DNA is famous!", word: ["la scienziata", "the scientist"], re: ["Ah, sì! Adesso ricordo.", "Ah, yes! Now I remember."] },
  PHRASE("middle", { fmt: "detta", head: "Grandfather joins in. Write what you hear.", line: "Luca ha il mio naso!", en: "Luca has my nose!", sayWho: "nonno" }),
  { fmt: "libero", speak: 1, head: "Say what’s true for you.", who: "nonna", line: "E tu? A chi sei simile nella tua famiglia?", lineEn: "And you? Who are you like in your family?",
    example: "Sono simile a mia madre.", good: ["madre", "mamma", "padre", "papà", "babbo", "nonna", "nonno", "nonni", "genitori", "sorella", "fratello", "zio", "zia", "cugino", "cugina", "figlio", "figlia", "cane", "gatto", "nessuno", "tutti"], also: ["A mio padre!", "A nessuno!"], re: f => f.includes("nessuno") ? "A nessuno? Allora sei unico al mondo!" : f.includes("cane") || f.includes("gatto") ? "Che ridere! Hai una foto?" : "Che bello! Hai una foto?" }
], last: () => `${LAST("you walk away from a small house at night. Giulia and her grandmother stand in the bright doorway.", `${SKY("#17233f", "#4a4d78", 326, 48, "#fdf3d0")}<circle cx="321" cy="43" r="3.600" fill="#dccf9f" opacity=".7"/><circle cx="332" cy="52" r="4.600" fill="#dccf9f" opacity=".7"/><circle cx="332" cy="40" r="2.200" fill="#dccf9f" opacity=".7"/><g fill="#fff6d8"><circle cx="38" cy="34" r="1.300"/><circle cx="92" cy="18" r="1"/><circle cx="150" cy="30" r="1.400"/><circle cx="246" cy="22" r="1.100"/><circle cx="376" cy="96" r="1.200"/><circle cx="18" cy="82" r="1"/><circle cx="272" cy="62" r="1"/></g>
<path d="M0 158q70-34 150-18t130-12 120 18v60H0z" fill="#2f3b5c"/><path d="M0 176q90-24 190-8t210-10v50H0z" fill="#26324e"/><path d="M0 194h400v76H0z" fill="#34472f"/><path d="M0 194q120-9 210-2t190-3v12H0z" fill="#435a3a"/>
<path d="M150 200h34q-4 38-46 70H40q92-36 110-70z" fill="#a08a68"/><path d="M150 200h12q-18 42-88 70H40q92-36 110-70z" fill="#c0a87f"/><path d="M146 200h42l10 26q-34 10-66 0z" fill="#ffd98a" opacity=".45"/>
<ellipse cx="172" cy="201" rx="112" ry="6" fill="#10172a" opacity=".45"/><path d="M76 96h188v104H76z" fill="#d9a873"/><path d="M212 96h52v104h-52z" fill="#b5845a"/><path d="M76 96h188v9H76z" fill="#7d5538" opacity=".45"/>
<path d="M226 40h18v34h-18z" fill="#a4704c"/><path d="M238 40h6v34h-6z" fill="#7f5238"/><path d="M222 36h26v6h-26z" fill="#8c5a3d"/><path d="M234 32q-9-9 0-16t2-12" fill="none" stroke="#c9cbe0" stroke-width="4" stroke-linecap="round" opacity=".35"/>
<path d="M62 98l34-44h148l34 44z" fill="#a9492f"/><path d="M212 98l12-44h20l34 44z" fill="#85351f"/><g fill="none" stroke="#d1714f" stroke-width="2" opacity=".7"><path d="M88 65h140M79 76h142M71 87h146"/></g><path d="M62 98h216v4H62z" fill="#6b2b1b"/>
${[[92, 122], [212, 122]].map(([x, y]) => `<path d="M${x - 4} ${y - 4}h44v44h-44z" fill="#7a4f33"/><path d="M${x} ${y}h36v36h-36z" fill="#ffd77c"/><path d="M${x} ${y}h36v13q-18 7-36 0z" fill="#fff0bd"/><path d="M${x + 18} ${y}v36M${x} ${y + 19}h36" stroke="#7a4f33" stroke-width="2.600"/><path d="M${x - 15} ${y - 3}h11v42h-11zM${x + 40} ${y - 3}h11v42h-11z" fill="#3f6b52"/><path d="M${x - 15} ${y + 7}h11M${x - 15} ${y + 17}h11M${x - 15} ${y + 27}h11M${x + 40} ${y + 7}h11M${x + 40} ${y + 17}h11M${x + 40} ${y + 27}h11" stroke="#2c5039" stroke-width="1.800"/><path d="M${x - 3} ${y + 40}h42v7h-42z" fill="#8c4a2f"/><g fill="#c8433a"><circle cx="${x + 4}" cy="${y + 38}" r="3.600"/><circle cx="${x + 18}" cy="${y + 37}" r="4"/><circle cx="${x + 32}" cy="${y + 38}" r="3.600"/></g><path d="M${x + 9} ${y + 40}q2-6 4-6M${x + 24} ${y + 40}q2-6 4-6" stroke="#5f9156" stroke-width="2.400" fill="none"/>`).join("")}
<path d="M144 118h48v82h-48z" fill="#6b4329"/><path d="M149 123h38v77h-38z" fill="#ffe19a"/><path d="M149 123h38v18h-38z" fill="#fff3cb"/><path d="M187 123l13 6v76l-13-5z" fill="#8a5a38"/><circle cx="196" cy="166" r="1.800" fill="#f2c14e"/>
<g><path d="M153 200v-22q0-11 9-11t9 11v22z" fill="#a3477a"/><path d="M165 168q6 2 6 10v22h-5z" fill="#7d3159"/><path d="M157 182h9v18h-9z" fill="#fff4e4"/><circle cx="162" cy="159" r="7" fill="#efc7a6"/><path d="M154.500 159q0-9 7.500-9t7.500 9q-3-5-7.500-5t-7.500 5z" fill="#dcd8d3"/><circle cx="162" cy="149" r="3.400" fill="#dcd8d3"/><path d="M159.500 161.500q2.500 2.200 5 0" stroke="#8c4a35" stroke-width="1.100" fill="none"/></g>
<g><path d="M171 200v-28q0-11 8-11t8 11v28z" fill="#2f8060"/><path d="M182 162q5 2 5 10v28h-4z" fill="#1f5f45"/><path d="M172.500 158q-1-14 6.500-14t6.500 14z" fill="#5a3220"/><circle cx="179" cy="153" r="6.600" fill="#e9b994"/><path d="M172 152q1-8 7-8t7 8q-3-4-7-4t-7 4z" fill="#5a3220"/><path d="M176.500 155.500q2.500 2.200 5 0" stroke="#8c4a35" stroke-width="1.100" fill="none"/><path d="M186 171l9-13" stroke="#2f8060" stroke-width="4.600" stroke-linecap="round"/><circle cx="196" cy="156" r="2.900" fill="#e9b994"/></g>
${CYPRESS(40, 206, 1.25)}${TREE(322, 212, 1.35)}${GRASS([[20, 240], [212, 238], [262, 252], [306, 236], [352, 254], [384, 236], [232, 262]], "#6f945c")}<path d="M0 0h400v270H0z" fill="#17233f" opacity=".1"/>${WALKER(104, 262, .66)}`)}${PARA("È tardi. Grazie per la cena, e buonanotte!", "It's late. Thank you for dinner, and good night!")}`,
  end: { can: "talk about your family at dinner", p: ["Posso avere la ricetta?", "Chi è questa donna?"] } };
}
