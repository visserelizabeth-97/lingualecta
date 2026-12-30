/* Italian in Action: the scenes of "I segreti della pasta". Three miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const FORK = ANS("Una forchetta, per favore.", "(|scusi, |scusa, )(|vorrei |posso avere |prendo |mi porti |mi porta |mi dai |mi dà |ci serve |serve )(una|un'altra) forchetta" + PF, "per favore, una forchetta");
const HALF = ANS("Mezzo chilo di orecchiette, per favore.", "(|vorrei |prendo |posso avere |mi dai |mi dà |per me )(mezzo chilo|un mezzo chilo|500 grammi|cinquecento grammi) (di|delle) orecchiette" + PF);
const NOCREAM = ANS("Niente panna, per favore!", "(|no, |no! )(niente|senza|no) (|la )panna" + PF, "(|no, )(non mettere|non voglio|non vogliamo|non ci va|non mettiamo) (|la )panna" + PF);

/* ---------- after lesson 1: a ticket to Venice ---------- */
SCENES["pasta-pizza/marcopolo"] = { at: "trip", kind: "station", steps: [
  { fmt: "lista", head: "Listen. What goes in the fox's suitcase?", who: "volpe", line: "Viaggio come un mercante! Prendo un libro, un cappello e gli spaghetti. Niente ombrello!", lineEn: "I travel like a merchant! I'm taking a book, a hat and the spaghetti. No umbrella!",
    things: [["il libro", 1, "libro"], ["il cappello", 1, "cappello"], ["gli spaghetti", 1, "spaghetti"], ["l'ombrello", 0, "ombrello"], ["l'orologio", 0, "orologio"], ["le scarpe", 0, "scarpe"]], re: ["La valigia è pronta. Andiamo!", "The suitcase is ready. Let's go!"] },
  PRACTISE,
  { fmt: "rispondi", head: "You want to go to Venice.", speak: 1, who: "cassiera", line: "Buongiorno! Dove vuoi andare?", lineEn: "Good morning! Where do you want to go?", options: [
    { t: "A Venezia, la città di Marco Polo.", en: "To Venice, Marco Polo's city." },
    { t: "In Cina, il paese dei noodles.", en: "To China, the country of noodles.", re: ["In Cina? Marco Polo torna dopo ventiquattro anni!", "To China? Marco Polo came back after twenty-four years!"] },
    { t: "A Napoli, la città dei maccheroni.", en: "To Naples, the city of macaroni.", re: ["Napoli è a sud. La volpe vuole le gondole!", "Naples is in the south. The fox wants gondolas!"] }],
    re: ["Bellissima! Ecco il biglietto.", "Beautiful! Here's the ticket."] },
  { fmt: "ordina", head: "Ask her. Put the words in order.", ask: "How long is the journey?", target: "Quanto dura il viaggio?", extra: ["la", "dove"], re: ["Tre ore. E sul treno c'è un bar!", "Three hours. And there's a café on the train!", "cassiera"] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Marco Polo ha portato la pasta dalla Cina, vero?", lineEn: "Marco Polo brought pasta from China, right?", before: "No, è solo una", answer: "leggenda", after: ".", cue: "legend", en: "No, it's only a legend.", word: ["la leggenda", "the legend"], re: ["Peccato! Era una bella storia.", "What a pity! It was a lovely story."] }
], end: { can: "ask about a journey", t: "I ate the spaghetti before the train left.", p: ["Quanto dura il viaggio?"] } };

/* ---------- after lesson 2: spaghetti in a street in Naples ---------- */
SCENES["pasta-pizza/napoli"] = { at: "maccheroni", kind: "restaurant", steps: [
  { fmt: "rispondi", head: "You both want pasta. Order it.", speak: 1, who: "cameriere", line: "Buongiorno! Che cosa mangiate?", lineEn: "Good morning! What are you two eating?", options: [
    { t: "Due piatti di spaghetti, per favore.", en: "Two plates of spaghetti, please." },
    { t: "Due piatti di foglie, per favore.", en: "Two plates of leaves, please.", re: ["Foglie? Siete due mangiafoglia!", "Leaves? You're two leaf-eaters!"] },
    { t: "Due piatti e una macchina, per favore.", en: "Two plates and a machine, please.", re: ["La macchina fa la pasta. Non si mangia!", "The machine makes the pasta. You can't eat it!"] }],
    re: ["Subito! Qui la pasta è buonissima.", "Right away! The pasta is delicious here."] },
  PRACTISE,
  { fmt: "suoni", pairs: [["la foglia", "the leaf"], ["la macchina", "the machine"], ["la strada", "the street"], ["le mani", "the hands"]] },
  { fmt: "sbaglia", mine: "E poi il pane, l'acqua e un gelato, per favore.", mineEn: "And then bread, water and an ice cream, please.", who: "cameriere", line: "Ecco qui! Il pane, il vino e un gelato.", lineEn: "Here you are! Bread, wine and an ice cream.", title: "Il tuo ordine", things: ["il pane", "l'acqua", "un gelato"], ok: 1 },
  PRACTISE,
  { fmt: "dillo", who: "cameriere", line: "Guarda! La volpe mangia con le mani!", lineEn: "Look! The fox is eating with her hands!", ask: "A fork, please.", ...SAID(FORK), re: ["Eccola! Ma anche il re mangiava con le mani.", "Here it is! But the king ate with his hands too."] }
], end: { can: "ask for what's missing on the table", t: "Kings eat with their hands. So do I.", p: ["Una forchetta, per favore."] } };

/* ---------- after lesson 3: fresh pasta at the market ---------- */
SCENES["pasta-pizza/forme"] = { at: "pastashop", kind: "market", steps: [
  { fmt: "situa", head: "Listen to the fox. Which pasta does she want?", line: "Non voglio la farfalla. Voglio il piccolo orecchio!", en: "I don't want the butterfly. I want the little ear!", cards: [{ pics: ["orecchiette"] }, { pics: ["farfalle"] }, { pics: ["conchiglie"] }, { pics: ["stelline"] }] },
  PRACTISE,
  { fmt: "completa", who: "venditore", line: "Che bella forma, vero? E con quale sugo?", lineEn: "What a lovely shape, isn't it? And with which sauce?", before: "Con un sugo di", options: ["pomodoro", "pesce", "verdure"], after: ".", en: "With a tomato sauce.", re: ["Perfetto! Il sugo entra nelle piccole orecchie.", "Perfect! The sauce goes into the little ears."], word: ["il sugo", "the sauce"] },
  { fmt: "dillo", who: "venditore", line: "Quanta pasta vuoi?", lineEn: "How much pasta do you want?", ask: "Half a kilo of orecchiette, please.", ...SAID(HALF), re: ["Ecco! Le ha fatte mia madre, a mano.", "Here you are! My mother made them by hand."] },
  PRACTISE,
  { fmt: "prezzo", head: "Listen. How much is it?", line: "Sono due euro e sessanta.", en: "That's two euros sixty.", num: 2.6, sayWho: "venditore" }
], end: { can: "buy fresh pasta", t: "I ate the little ears. They didn't hear me coming.", p: ["Mezzo chilo di orecchiette, per favore."] } };

/* ---------- after the last lesson: you cook a carbonara with friends in Rome. Just you, without the fox. Four chapters, 11 exercises.
   What comes back: eggs, cheese and pepper (2, 3, 5, 7), the cream (2, 3, 4), the pan (5, 10), the legend (8), the journey (0).
   The surprise: Luca comes home with cream (3), and at the end grandmother is at the door (10). Playful: whose is it (7), your favourite pasta (9) ---------- */
SCENES["pasta-pizza/big"] = { at: "carbonara", kind: "home", cover: { ph: ["../images/4783cecb1a94.avif", "A nest of spaghetti alla carbonara with black pepper on a plate", ["Luca Nebuloni, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Spaghetti_alla_carbonara_(32998643591).jpg"], "50% 55%"], line: "You're in Rome. Tonight you're cooking with friends.", steam: 1 }, story: {
  0: { title: "La porta", ph: ["../images/b8bd7f6a3b99.avif", "The Colosseum in Rome in the morning light", ["Paris Orlando, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"], "50% 40%"], it: "Sei a Roma. La tua amica Giulia apre la porta di casa.", en: "You're in Rome. Your friend Giulia opens her front door." },
  2: { title: "Gli ingredienti", it: "In cucina c'è un foglio con la ricetta. Giulia la legge.", en: "In the kitchen there's a sheet of paper with the recipe. Giulia reads it." },
  3: { label: "Luca torna", it: "Mancano tre cose. Luca va al supermercato e torna dopo dieci minuti.", en: "Three things are missing. Luca goes to the supermarket and comes back after ten minutes." },
  5: { title: "In cucina", ph: ["../images/1be14b3af268.avif", "Hundreds of long yellow spaghetti hang in a pasta factory", ["Pasta Faella, CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg"], "50% 40%"], it: "Il guanciale è già in padella. Adesso arriva la pasta!", en: "The guanciale is already in the pan. Now it's time for the pasta!", fact: ["In Italia ci sono più di trecento tipi di pasta!", "In Italy there are more than three hundred kinds of pasta!"] },
  7: { title: "A tavola", ph: ["../images/3a26ff78fef7.avif", "Fresh handmade pasta in many shapes on a wooden board", ["Viaggiatore, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Formati_di_paste_01.JPG"]], it: "La carbonara è quasi pronta. Arriva anche Anna, e tutti parlano di pasta.", en: "The carbonara is almost ready. Anna arrives too, and everyone is talking about pasta." },
  10: { label: "Sorpresa!", it: "Qualcuno apre la porta. È la nonna di Giulia!", en: "Somebody opens the door. It's Giulia's grandmother!" }
}, steps: [
  { fmt: "rispondi", head: "Say something nice.", who: "giulia", line: "Ciao, entra! Com'è andato il viaggio?", lineEn: "Hi, come in! How was the journey?", options: [
    { t: "Bene, grazie! Che bella casa!", en: "Fine, thanks! What a lovely house!" },
    { t: "Bene, grazie! Che brutta porta!", en: "Fine, thanks! What an ugly door!", re: ["Ehi! La porta è di mia nonna!", "Hey! The door is my grandmother's!"] },
    { t: "Bene, grazie! Buonanotte!", en: "Fine, thanks! Good night!", re: ["Buonanotte? Ma la cena comincia adesso!", "Good night? But dinner is starting now!"] }],
    re: ["Grazie! Vuoi riposare o vuoi cucinare con me?", "Thank you! Do you want to rest, or cook with me?"], flow: 1 },
  { fmt: "ordina", head: "Tell her. Put the words in order.", ask: "I want to cook with you!", target: "Voglio cucinare con te!", extra: ["cucino", "tu"], re: ["Benissimo! Facciamo la carbonara.", "Great! We're making carbonara.", "giulia"] },
  { fmt: "lista", head: "Listen. What goes into the carbonara?", who: "giulia", line: "Per la carbonara servono le uova, il pecorino, il guanciale e tanto pepe. Niente latte e niente burro!", lineEn: "For the carbonara we need eggs, pecorino cheese, guanciale and lots of pepper. No milk and no butter!",
    things: [["le uova", 1, "uova"], ["il pecorino", 1, "pecorino"], ["il guanciale", 1, "guanciale"], ["il pepe", 1, "pepe"], ["il latte", 0, "latte"], ["il burro", 0, "burro"]], re: ["Bene! Ora sai tutto.", "Good! Now you know everything."] },
  { fmt: "sbaglia", mine: "Luca, compri le uova, il pepe e il formaggio?", mineEn: "Luca, will you buy eggs, pepper and cheese?", who: "luca", line: "Eccomi! Ho le uova, il pepe e la panna.", lineEn: "Here I am! I have eggs, pepper and cream.", title: "La lista", things: ["le uova", "il pepe", "il formaggio"], ok: 2 },
  { fmt: "dillo", who: "luca", line: "Metto la panna nella carbonara?", lineEn: "Shall I put the cream in the carbonara?", ask: "No cream, please!", ...SAID(NOCREAM), re: ["Va bene! La panna la mangio io.", "All right! I'll eat the cream myself."] },
  { fmt: "storia", head: "Listen to Giulia. Put the pictures in order.", parts: [["Prima l'acqua bolle.", { pics: ["acqua"] }], ["Poi cuoci gli spaghetti.", { pics: ["spaghetti"] }], ["Alla fine aggiungi le uova.", { pics: ["uova"] }]], en: "First the water boils. Then you cook the spaghetti. At the end you add the eggs." },
  GRAMMAR("g41.1"),
  { fmt: "dichi", talk: [["anna", "Per me tanto formaggio, ma niente pepe! E un bicchiere d'acqua.", "Lots of cheese for me, but no pepper! And a glass of water."], ["luca", "Io prendo il vino e tutto il pepe, grazie!", "I'll have the wine and all the pepper, thanks!"]],
    names: ["Anna", "Luca"], things: [{ it: "il formaggio", pic: "formaggio", who: 0 }, { it: "il pepe", pic: "pepe", who: 1 }, { it: "l'acqua", pic: "acqua", who: 0 }, { it: "il vino", pic: "vino", who: 1 }] },
  { fmt: "completa", who: "luca", line: "Marco Polo mangiava la carbonara in Cina!", lineEn: "Marco Polo ate carbonara in China!", before: "Ma no! È solo una", options: ["leggenda", "ricetta", "padella"], after: "!", en: "No! It's only a legend!", word: ["la leggenda", "the legend"] },
  PHRASE("middle", { fmt: "libero", star: 2, speak: 1, head: "Say what’s true for you.", who: "giulia", line: "E tu, che pasta preferisci?", lineEn: "And you, which pasta do you prefer?",
    example: "Preferisco le orecchiette.", good: ["spaghetti", "penne", "farfalle", "orecchiette", "conchiglie", "paccheri", "stelline", "fusilli", "lasagne", "ravioli", "tortellini", "tagliatelle", "rigatoni", "maccheroni", "gnocchi", "linguine", "carbonara", "lunga", "corta", "piccola", "tutte"], also: ["Mi piacciono le orecchiette", "Le orecchiette"], re: f => f.includes("tutte") ? "Tutte? Sono più di trecento!" : "Buona idea! La facciamo domani." }),
  { fmt: "scrivi", who: "nonna", line: "Che profumo! C'è ancora un po' di pasta?", lineEn: "That smells good! Is there any pasta left?", before: "Sì! È ancora nella", answer: "padella", after: ".", cue: "pan", en: "Yes! It's still in the pan.", word: ["la padella", "the frying pan"], re: ["Mmm! Senza panna, vero?", "Mmm! No cream, right?"] }
], last: () => `${LAST("a table with four plates of spaghetti under a lamp.", `<rect width="400" height="270" fill="#5a3b2e"/><path d="M200 0v44" stroke="#2b2622" stroke-width="3"/><path d="M164 70q4-28 36-28t36 28z" fill="#d9442b"/><path d="M164 70h72l76 118H88z" fill="#f2c14e" opacity=".28"/><rect x="24" y="34" width="84" height="74" rx="4" fill="#2c3a5c" stroke="#8a5530" stroke-width="6"/><circle cx="84" cy="56" r="9" fill="#f4e27a"/><path d="M66 34v74M24 72h84" stroke="#8a5530" stroke-width="4"/><path d="M22 186h356l22 84H0z" fill="#fff"/><path d="M22 186h356l4 14H18z" fill="#d9442b" opacity=".75"/>${[[92, 218], [164, 238], [238, 218], [312, 238]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="12" fill="#e9e2d4"/><path d="M${x - 20} ${y - 2}q6-18 20-18t20 18q-20 8-40 0z" fill="#edc873"/><path d="M${x - 14} ${y - 5}q14-14 28 0M${x - 8} ${y - 10}q8-8 18 2" fill="none" stroke="#c99a3e" stroke-width="2"/>`).join("")}`)}${PARA("Mangiate tutti insieme. Anche la nonna!", "You all eat together. Grandmother too!")}`,
  end: { can: "cook with Italian friends", p: ["Voglio cucinare con te!", "Niente panna, per favore!"] } };
}
