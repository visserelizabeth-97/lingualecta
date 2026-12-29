/* Italian in Action: the scenes of "La pizza". Three miniscenes and the big scene.
   The formats (F) and the grammar steps are explained in play.js, the rules in skills/new-scene/. */
{
/* ---------- drawings ---------- */
const puff = (x, y, c = "") => `<g class="puff ${c}"><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#fff"/></g>`;
const cloth = (x, y, c, d) => `<g class="cloth" style="animation-delay:${d}s;transform-origin:${x + 9}px ${y}px"><path d="M${x} ${y}h18l1 24q-10 4-20 0z" fill="${c}"/></g>`;
const win = (x, y, c = "#6b4a3a") => `<rect x="${x}" y="${y}" width="15" height="23" rx="2" fill="#4c6b7a"/><path d="M${x - 6} ${y}h6v23h-6zM${x + 15} ${y}h6v23h-6z" fill="${c}"/>`;
/* a street in Naples today: you walk in it */
const STREET = `<div class="lfig"><svg viewBox="0 0 400 270" role="img" aria-label="A drawing: you walk through a narrow street in Naples. A Vespa passes and Vesuvius is behind.">
<rect width="400" height="270" fill="#8fc3dd"/><circle cx="262" cy="42" r="17" fill="#fbe3a0"/>
<path d="M96 158l74-76q10-8 18 0l10 6q8-7 16 0l78 70z" fill="#7a86a6"/>${puff(194, 74)}${puff(203, 66, "b")}${puff(190, 60, "c")}
<path d="M120 158h170v20H120z" fill="#b9c9a8"/>
<path d="M0 0h104v214L0 250z" fill="#e0955c"/><path d="M104 30h30v170l-30 14z" fill="#d9b06a"/>
<path d="M400 0h-98v214l98 36z" fill="#e9c98b"/><path d="M302 34h-28v168l28 12z" fill="#c9785a"/>
${win(16, 28)}${win(62, 28)}${win(16, 84)}${win(62, 84)}${win(322, 28, "#4f7a5a")}${win(366, 28, "#4f7a5a")}${win(322, 84, "#4f7a5a")}${win(366, 84, "#4f7a5a")}
<path d="M104 62q96 26 198 0M104 112q96 24 198 0" fill="none" stroke="#fff" stroke-width="1.500"/>
${cloth(130, 69, "#fff", 0)}${cloth(158, 73, "#d9584a", .5)}${cloth(190, 75, "#fff", .9)}${cloth(222, 73, "#5b8fb8", .3)}${cloth(254, 68, "#f2c14e", .7)}
<path d="M0 250l134-50h140l126 50v20H0z" fill="#b9a68c"/><path d="M150 206h108M128 220h152M96 236h212" stroke="#a49277" stroke-width="2"/>
<g><path d="M8 150h80v76l-80 28z" fill="#5a2f1e"/><path d="M2 142h94v16q-8 9-16 0-8 9-16 0-8 9-16 0-8 9-16 0-8 9-16 0-7 9-14 0z" fill="#c8442f"/><text x="49" y="138" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#fff">PIZZA</text><circle cx="34" cy="196" r="15" fill="#dc9f55"/><circle cx="34" cy="196" r="11" fill="#d9442b"/><circle cx="66" cy="190" r="13" fill="#dc9f55"/><circle cx="66" cy="190" r="9.500" fill="#d9442b"/><path d="M8 212l80-12v8l-80 13z" fill="#e8c48f"/></g>
<g class="vespa"><g transform="translate(0 202)"><circle cx="8" cy="20" r="7" fill="#2b2622"/><circle cx="44" cy="20" r="7" fill="#2b2622"/><path d="M2 14q0-13 15-13h4v9h14l5-19h5l3 22q1 7-6 7H8q-6 0-6-6z" fill="#c8332b"/><path d="M8 0h15q3-4-2-4H9q-4 0-1 4z" fill="#3a2a22"/><path d="M36-11h11" stroke="#2b2622" stroke-width="3" stroke-linecap="round"/><path d="M10-3q0-17 9-17t8 13l-3 6z" fill="#2f5f86"/><path d="M21-15l17 5" stroke="#2f5f86" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="-27" r="7" fill="#f3efe6"/></g></g>
${WALKER(208, 252)}
</svg></div>`;
Object.assign(ING, {
  pomodori: '<svg viewBox="0 0 80 60"><circle cx="30" cy="36" r="16" fill="#d9442b"/><circle cx="53" cy="39" r="14" fill="#e2573c"/><path d="M30 22l-8-3 6-2 2-6 3 6 6 1-6 4z" fill="#3c8a45"/><path d="M53 27l-7-2 5-2 2-5 3 5 5 1-5 3z" fill="#4c9a53"/></svg>',
  patate: '<svg viewBox="0 0 80 60"><ellipse cx="29" cy="35" rx="19" ry="14" fill="#d9b06a"/><ellipse cx="54" cy="40" rx="16" ry="12" fill="#c99a52"/><g fill="#9b7336"><circle cx="22" cy="31" r="1.500"/><circle cx="33" cy="38" r="1.500"/><circle cx="50" cy="37" r="1.500"/><circle cx="60" cy="43" r="1.500"/></g></svg>',
  pianta: '<svg viewBox="0 0 80 60"><path d="M27 38h26l-4 19H31z" fill="#c9785a"/><rect x="25" y="34" width="30" height="7" rx="2" fill="#b5664a"/><g fill="#3c8a45"><path d="M40 34q-17-2-18-15 15 0 18 15zM40 34q17-2 18-15-15 0-18 15z"/><path d="M40 32q-8-13 0-27 8 14 0 27z" fill="#4c9a53"/></g></svg>',
  olio: '<svg viewBox="0 0 80 60"><path d="M35 5h10v11l7 9v29a3 3 0 0 1-3 3H31a3 3 0 0 1-3-3V25l7-9z" fill="#c9cf6a"/><rect x="34" y="3" width="12" height="6" rx="2" fill="#6b4a2a"/><rect x="28" y="32" width="24" height="14" fill="#fffdf4"/><ellipse cx="40" cy="39" rx="4" ry="5" fill="#6f7f35"/></svg>'
});

/* ---------- the fox wants something: one line per grammar step and per place ---------- */
GRAM.push(
  { id: "g01.1", at: ["street"], f: ["Anch'io ho fame! Voglio una pizza.", "I'm hungry too! I want a pizza."], who: "venditore", gap: ["Due", "pizze", ", per favore."], en: "Two pizzas, please.", re: ["Ecco due pizze!", "Here are two pizzas!"] },
  { id: "g01.1", at: ["pizzeria"], f: ["Anch'io ho fame! Voglio una pizza.", "I'm hungry too! I want a pizza."], who: "cameriere", gap: ["Due", "pizze", ", per favore."], en: "Two pizzas, please.", re: ["Due pizze, benissimo!", "Two pizzas, very good!"] },
  { id: "g01.1", at: ["market"], f: ["Una patata? Io ne voglio due!", "One potato? I want two!"], who: "venditore", gap: ["Due", "patate", ", per favore."], en: "Two potatoes, please.", re: ["Ecco due patate!", "Here are two potatoes!"] },
  { id: "g41.1", at: ["street", "pizzeria"], f: ["Mi piace il fuoco! Dove fanno la pizza?", "I like the fire! Where do they make the pizza?"], who: "venditore", gap: ["Scusi, dov'è", "il", "forno?"], en: "Excuse me, where is the oven?", re: ["Qui dietro!", "Back here!"] },
  { id: "g41.1", at: ["market"], f: ["Che buon profumo di basilico!", "What a good smell of basil!"], who: "venditore", gap: ["Quanto costa", "la", "pianta?"], en: "How much is the plant?", re: ["Costa poco!", "It costs little!"] },
  { id: "g41.2", at: ["street"], f: ["Ho fame! Che cosa aspettiamo?", "I'm hungry! What are we waiting for?"], who: "venditore", gap: ["Scusi,", "le", "pizze sono pronte?"], en: "Excuse me, are the pizzas ready?", re: ["Un minuto!", "One minute!"] },
  { id: "g41.2", at: ["pizzeria"], f: ["Ho sete, ma non ci sono bicchieri.", "I'm thirsty, but there are no glasses."], who: "cameriere", gap: ["Dove sono", "i", "bicchieri?"], en: "Where are the glasses?", re: ["I bicchieri? Arrivano subito!", "The glasses? Coming right away!"] },
  { id: "g41.2", at: ["market"], f: ["Ho fame! Compriamo anche una patata?", "I'm hungry! Shall we buy a potato too?"], who: "venditore", gap: ["Quanto costano", "le", "patate?"], en: "How much are the potatoes?", re: ["Costano poco!", "They cost little!"] },
  { id: "g08.1", at: ["street"], f: ["Ho sete! Chiedi tu.", "I'm thirsty! You ask."], who: "venditore", gap: ["", "C'è", "una bottiglia d'acqua?"], alts: ["c è"], en: "Is there a bottle of water?", re: ["Sì, certo!", "Yes, of course!"] },
  { id: "g08.1", at: ["pizzeria"], f: ["Sono stanca. Voglio un tavolo!", "I'm tired. I want a table!"], who: "cameriere", gap: ["", "C'è", "un tavolo libero?"], alts: ["c è"], en: "Is there a free table?", re: ["Sì, c'è un tavolo per due.", "Yes, there's a table for two."] },
  { id: "g08.1", at: ["market"], f: ["Non vedo il basilico!", "I can't see the basil!"], who: "venditore", gap: ["", "C'è", "il basilico?"], alts: ["c è"], en: "Is there any basil?", re: ["Sì, è qui!", "Yes, it's here!"] },
  { id: "g43.1", at: ["street"], f: ["Bleah, il formaggio! Diglielo tu.", "Yuck, cheese! You tell him."], who: "venditore", gap: ["La volpe", "non", "mangia il formaggio."], en: "The fox doesn't eat cheese.", re: ["Allora niente formaggio!", "No cheese, then!"] },
  { id: "g43.1", at: ["pizzeria"], f: ["Bleah, il formaggio! Diglielo tu.", "Yuck, cheese! You tell him."], who: "cameriere", gap: ["La volpe", "non", "mangia il formaggio."], en: "The fox doesn't eat cheese.", re: ["Allora niente formaggio!", "No cheese, then!"] },
  { id: "g43.1", at: ["market"], f: ["Bleah, le patate! Diglielo tu.", "Yuck, potatoes! You tell him."], who: "venditore", gap: ["La volpe", "non", "mangia le patate."], en: "The fox doesn't eat potatoes.", re: ["Allora niente patate!", "No potatoes, then!"] },
  { id: "g05.1", at: ["street"], f: ["Una pizza grande? È troppo per me!", "A big pizza? It's too much for me!"], who: "venditore", gap: ["Una pizza", "piccola", "per la volpe, per favore."], en: "A small pizza for the fox, please.", re: ["Una piccola per la volpe!", "A small one for the fox!"] },
  { id: "g05.1", at: ["pizzeria"], f: ["Una pizza grande? È troppo per me!", "A big pizza? It's too much for me!"], who: "cameriere", gap: ["Una pizza", "piccola", "per la volpe, per favore."], en: "A small pizza for the fox, please.", re: ["Una piccola per la volpe!", "A small one for the fox!"] },
  { id: "g05.1", at: ["market"], f: ["Una pianta grande? È troppo per me!", "A big plant? It's too much for me!"], who: "venditore", gap: ["Una pianta", "piccola", ", per favore."], en: "A small plant, please.", re: ["Ecco una pianta piccola!", "Here's a small plant!"] },
  { id: "g03.2", at: ["street"], f: ["Tu che cosa mangi?", "What are you eating?"], who: "volpe", gap: ["Io", "mangio", "la pizza a portafoglio."], en: "I'm eating the folded pizza. (mangiare)", re: ["Buona! Me ne dai un po'?", "Nice! Will you give me a bit?"] },
  { id: "g03.2", at: ["pizzeria"], f: ["Tu che cosa mangi?", "What are you eating?"], who: "volpe", gap: ["Io", "mangio", "la Margherita."], en: "I'm eating the Margherita. (mangiare)", re: ["Buona! Me ne dai un po'?", "Nice! Will you give me a bit?"] },
  { id: "g03.2", at: ["market"], f: ["Tu che cosa compri?", "What are you buying?"], who: "volpe", gap: ["Io", "compro", "una pianta."], en: "I'm buying a plant. (comprare)", re: ["Una pianta? Non si mangia!", "A plant? You can't eat that!"] },
  { id: "g43.2", at: ["street"], f: ["Devo andare in bagno!", "I need the bathroom!"], who: "venditore", gap: ["Scusi,", "dov'è", "il bagno?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the bathroom?", re: ["Lì, in quel bar.", "There, in that café."] },
  { id: "g43.2", at: ["pizzeria"], f: ["Devo andare in bagno!", "I need the bathroom!"], who: "cameriere", gap: ["Scusi,", "dov'è", "il bagno?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the bathroom?", re: ["In fondo, a sinistra.", "At the back, on the left."] },
  { id: "g43.2", at: ["market"], f: ["Non vedo il basilico!", "I can't see the basil!"], who: "venditore", gap: ["Scusi,", "dov'è", "il basilico?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the basil?", re: ["Qui, a sinistra.", "Here, on the left."] },
  /* the big scene: no fox. The waiter says something, you answer, the waiter reacts */
  { id: "g01.1", at: ["dinner"], f: ["Vuoi ancora un po' di pizza?", "Would you like some more pizza?"], who: "cameriere", gap: ["Sì, altre due", "pizze", ", per favore."], en: "Yes, two more pizzas, please.", re: ["Altre due? Benissimo!", "Two more? Very good!"] },
  { id: "g41.1", at: ["dinner"], f: ["Qui facciamo la pizza nel forno a legna!", "Here we make the pizza in a wood-fired oven!"], who: "cameriere", gap: ["Che bello! Dov'è", "il", "forno?"], en: "How nice! Where is the oven?", re: ["Lì, in fondo!", "There, at the back!"] },
  { id: "g41.2", at: ["dinner"], f: ["Ecco l'acqua!", "Here's the water!"], who: "cameriere", gap: ["Grazie! Dove sono", "i", "bicchieri?"], en: "Thank you! Where are the glasses?", re: ["I bicchieri? Arrivano subito!", "The glasses? Coming right away!"] },
  { id: "g08.1", at: ["dinner"], f: ["Hai ancora fame?", "Are you still hungry?"], who: "cameriere", gap: ["Sì!", "C'è", "un dolce?"], alts: ["c è"], en: "Yes! Is there a dessert?", re: ["Sì, c'è il tiramisù!", "Yes, there's tiramisù!"] },
  { id: "g43.1", at: ["dinner"], f: ["Ecco la tua birra!", "Here's your beer!"], who: "cameriere", gap: ["Scusi, io", "non", "bevo la birra."], en: "Sorry, I don't drink beer.", re: ["Allora niente birra!", "No beer, then!"] },
  { id: "g05.1", at: ["dinner"], f: ["Vuoi un'altra pizza?", "Would you like another pizza?"], who: "cameriere", gap: ["Sì, una pizza", "piccola", ", per favore."], en: "Yes, a small pizza, please.", re: ["Una piccola? Subito!", "A small one? Right away!"] },
  { id: "g03.2", at: ["dinner"], f: ["Ciao! Che cosa mangi?", "Hi! What are you eating?"], who: "giulia", gap: ["Io", "mangio", "la Margherita."], en: "I'm eating the Margherita. (mangiare)", re: ["Che fame! Buon appetito!", "Now I'm hungry! Enjoy your meal!"] },
  { id: "g43.2", at: ["dinner"], f: ["Cerchi qualcosa?", "Are you looking for something?"], who: "cameriere", gap: ["Scusi,", "dov'è", "il bagno?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the bathroom?", re: ["In fondo, a sinistra.", "At the back, on the left."] }
);

/* ---------- all good answers to the English sentences (ANS and PF: see play.js) ---------- */
const WANT = "(|io prendo |prendo |vorrei |io vorrei |per me |posso avere |mi porti |mi porta |mi dai |mi dà )", ONE = "(una |una pizza |la |la pizza )Margherita", WATER = "una (bottiglia|bottiglietta) (d'acqua|di acqua)";
const MARGHERITA = ANS("Prendo una Margherita, per favore.", WANT + ONE + PF, "per favore, " + WANT + ONE);
const ORDER = ANS("Una Margherita e una bottiglia d'acqua, per favore.", WANT + ONE + " e " + WATER + PF, WANT + WATER + " e " + ONE + PF, "per favore, " + WANT + ONE + " e " + WATER);
const BOTTLE = ANS("No, una bottiglia d'acqua.", "no, (|solo |soltanto |prendo |vorrei |ho ordinato )(una|una sola) (bottiglia|bottiglietta) (d'acqua|di acqua)", "no, (una|una sola) (bottiglia|bottiglietta) (d'acqua|di acqua), non due");
const MORE = "(ancora un po' di basilico|ancora un poco di basilico|ancora basilico|un altro po' di basilico|un po' più di basilico|un po' di basilico in più|più basilico|dell'altro basilico)", MAY = "(|vorrei |posso avere |mi porti |mi porta |mi dai |mi dà )";
const BASIL = ANS("Ancora un po' di basilico, per favore.", MAY + MORE + PF, "per favore, " + MAY + MORE);
const YESBASIL = ANS("Sì, ancora un po' di basilico, per favore.", "sì, " + MAY + MORE + PF, "sì(,|) (per favore|grazie), " + MAY + MORE);
const HOWMUCH = ANS("Quanto costano i pomodori?", "quanto (costano|vengono|sono|fanno) i pomodori", "i pomodori(,|) quanto (costano|vengono|sono|fanno)", "quanto costa un chilo di pomodori");

/* ---------- after lesson 1: you buy a folded pizza in the street ---------- */
SCENES["pizza/portafoglio"] = { at: "street", steps: [
  F.reply("venditore", "Ciao! Che cosa prendi?", "Hi! What are you having?", [
    { it: "Una pizza a portafoglio, per favore.", en: "A folded pizza, please.", re: "Subito! È caldissima.", reEn: "Right away! It's very hot." },
    { it: "Sono un portafoglio.", en: "I am a wallet.", no: 1, re: "Un portafoglio? Piacere! Io sono un venditore.", reEn: "A wallet? Nice to meet you! I'm a seller." },
    { it: "Un coltello, per favore.", en: "A knife, please.", no: 1, re: "Il coltello è mio! Vuoi una pizza?", reEn: "The knife is mine! Would you like a pizza?" }], "Order a folded pizza."),
  F.order("Il venditore piega la pizza.", "The seller folds the pizza.", ["mangia", "coltello", "strada"]),
  F.match([["il venditore", "the seller"], ["la strada", "the street"], ["il portafoglio", "the wallet"], ["il coltello", "the knife"]]),
  F.gram("g41.1"),
  F.gap("Paga tu! Io non ho il", "portafoglio", ".", "You pay! I don't have a wallet.", { who: "volpe" })
], end: { t: "You paid. The fox forgot the wallet.", p: ["Una pizza a portafoglio, per favore."] } };

/* ---------- after lesson 2: at the market, for your grandmother's sauce ---------- */
SCENES["pizza/pomodoro"] = { at: "market", steps: [
  F.list("nonna", "Ciao tesoro! Per la salsa mi servono sei pomodori e una pianta di basilico. L'olio c'è già!", "Hello darling! For the sauce I need six tomatoes and a basil plant. We already have oil!", "What does your grandmother need?",
    [["pomodori", "i pomodori", 1], ["patate", "le patate"], ["olio", "l'olio"], ["pianta", "la pianta di basilico", 1], ["latte", "il latte"], ["uova", "le uova"]], ["Perfetto! A dopo!", "Perfect! See you later!"]),
  F.match([["il pomodoro", "the tomato"], ["la pianta", "the plant"], ["la salsa", "the sauce"], ["la patata", "the potato"]]),
  F.say("How much are the tomatoes?", HOWMUCH),
  F.price("Costano tre euro e venti al chilo.", "They're three euros twenty a kilo.", 3.2, "venditore"),
  F.gram("g01.1")
], end: { t: "Your grandmother can make her sauce.", p: ["Quanto costano i pomodori?"] } };

/* ---------- after lesson 3: a Margherita with Giulia ---------- */
SCENES["pizza/margherita"] = { at: "pizzeria", steps: [
  F.answer("cameriere", "Buonasera! Che pizza prendi?", "Good evening! Which pizza will you have?", "I'll have a Margherita, please.", MARGHERITA, ["Ah, la pizza della regina!", "Ah, the queen's pizza!"]),
  F.say("A little more basil, please.", BASIL, { who: "cameriere", re: ["Subito!", "Right away!"] }),
  F.match([["la regina", "the queen"], ["la bandiera", "the flag"], ["il basilico", "basil"], ["il pomodoro", "the tomato"]]),
  F.gram("g05.1"),
  F.order("Dov'è il mio portafoglio?", "Where is my wallet?", ["la", "mia", "sono"], "From lesson 1", ["volpe", "Eccolo! È qui da me.", "Here it is! I have it."])
], end: { t: "The fox had your wallet all evening.", p: ["Ancora un po' di basilico, per favore.", "Dov'è il mio portafoglio?"], back: ["Back from earlier lessons", "il pomodoro, il portafoglio"] } };

/* ---------- after the last lesson: an evening at the pizzeria. It is just you, without the fox. 12 exercises, 6 minutes.
   Every exercise is the next thing that happens, and what happens before comes back later: the oven (0, 1, 2, 8), the bottle of water (2, 3, 7, 8), the Margherita (2, 3, 8, 9),
   basil (2, 4, 6), the queen, the flag, the tomato and the wallet (4) again in 10 and 11. No list of words to match here: the waiter's riddles test the words inside the story ---------- */
const FORNO = "https://commons.wikimedia.org/wiki/File:Wood-fired_Pizza_Oven_at_Baronessa_Italian_Restaurant.jpg";
SCENES["pizza/big"] = { at: "dinner", cover: { ph: ["../images/cover-pizza-forno.avif", "A wood-fired pizza oven", ["Zacatillo1, CC BY-SA 4.0", FORNO], "50% 62%"], line: "It's evening in Naples. You're hungry.", steam: 1 }, story: {
  0: { ph: ["../images/pizza-vicolo.avif", "People eat at small tables in an old street in Naples, under coloured lights", ["Dudva, CC0", "https://commons.wikimedia.org/wiki/File:Restaurant_in_Naples.jpg"], "50% 60%"], label: "Napoli, la sera", it: "Arrivi in una piccola pizzeria a Napoli.", en: "You arrive at a small pizzeria in Naples." },
  2: { ph: ["../images/pizza-pizzaiolo.avif", "A pizza maker puts a pizza in the oven", ["Dimitri Neyt, public domain", "https://commons.wikimedia.org/wiki/File:Pizza_in_oven.jpg"], "50% 38%"], label: "In pizzeria", it: "Entri e ti siedi vicino al forno.", en: "You go in and sit down near the oven." },
  4: { ph: ["../images/pizza-nel-forno.avif", "A pizza bakes in a wood-fired oven, next to the flames", ["Lotus Head, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Pizza-oven.jpg"], "50% 72%"], label: "Nel forno", it: "La pizza è nel forno. Il cameriere fa un gioco con te.", en: "The pizza is in the oven. The waiter plays a game with you." },
  5: { ph: ["../images/pizza-da-michele.avif", "A Neapolitan pizza with tomato, mozzarella and basil", ["Leandro Neumann Ciuffo, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:La_vera_pizza_Napolitana_(319020748).jpg"]], label: "Al tavolo", it: "Ecco la tua pizza!", en: "Here's your pizza!",
    fact: ["Nel forno a legna la pizza è pronta in circa novanta secondi!", "In the wood-fired oven the pizza is ready in about ninety seconds!"] },
  8: { ph: ["../images/pizza-forno.avif", "The oven of the pizzeria, with a fire in it", ["Zacatillo1, CC BY-SA 4.0", FORNO], "50% 55%"], label: "Dopo cena", it: "È tardi, ma il forno è ancora caldo. Prendi un caffè e chiedi il conto.", en: "It's late, but the oven is still hot. You have a coffee and ask for the bill." },
  10: { ph: ["../images/cover-pizza-portafoglio.avif", "A small Neapolitan pizza", ["Gatorfan252525, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Neapolitan_pizza_in_Fort_Lauderdale,_Florida.jpg"]], label: "In strada", it: "Esci in strada. C'è ancora pizza!", en: "You go out into the street. There's still pizza!" }
}, steps: [
  /* first half: listen, tap and speak */
  F.reply("cameriere", "Buonasera! Un tavolo per quante persone?", "Good evening! A table for how many people?", [
    { it: "Per una pizza.", en: "For one pizza.", no: 1, re: "Il tavolo è per te, non per la pizza!", reEn: "The table is for you, not for the pizza!" },
    { it: "Per una persona.", en: "For one person.", re: "Perfetto! Un tavolo in strada o vicino al forno?", reEn: "Perfect! A table in the street or near the oven?" }], "Answer the waiter.", 1),
  F.order("Un tavolo vicino al forno, per favore.", "A table near the oven, please.", ["strada", "alla"], "", ["cameriere", "Va bene! Il forno è caldissimo stasera.", "All right! The oven is very hot tonight."], "Tell him. Tap the words in the right order."),
  F.menu("cameriere", "Oggi la Diavola e la Marinara sono finite.", "Today the Diavola and the Marinara are sold out.", "You want a pizza with mozzarella. Tap it.", { title: "Le pizze", ok: 0,
    lines: [["Margherita", "6 €", "pomodoro, mozzarella, basilico"], ["Diavola", "7 €", "pomodoro, mozzarella, salame piccante"], ["Marinara", "5 €", "pomodoro, aglio, origano, olio"], ["Ortolana", "8 €", "pomodoro, verdure, olio"]],
    then: "Now order from the waiter. Say it in Italian.", en: "A Margherita and a bottle of water, please.", A: ORDER, re: ["La pizza della regina! Subito.", "The queen's pizza! Right away."] }),
  LINE("Il cameriere ripete l'ordine.", "The waiter repeats the order.",
    F.slip("cameriere", "Allora: una Margherita e due bottiglie d'acqua. Giusto?", "So: a Margherita and two bottles of water. Right?", { title: "Your order", lines: ["1 pizza Margherita", "1 bottiglia d'acqua"], bad: 1,
      ask: "Tell the waiter. Say it in Italian.", en: "No, one bottle of water.", A: BOTTLE, re: ["Ah, scusa! Una bottiglia. Arrivo subito!", "Oh, sorry! One bottle. I'll be right there!"] })),
  F.guess("cameriere", "What is it? Answer in Italian.", [
      ["È rosso e viene dall'America. Che cos'è?", "It's red and it comes from America. What is it?", ANS("il pomodoro", "(il|un|è il|è un) pomodoro", "pomodoro", "(i |)pomodori"), "The tomato!"],
      ["È verde, bianca e rossa, ma non è una pizza!", "It's green, white and red, but it isn't a pizza!", ANS("la bandiera", "(la|una|è la|è una) bandiera", "bandiera", "(la |è la |)bandiera (italiana|dell'Italia|d'Italia)"), "The flag!"],
      ["È piccolo, e dentro ci sono i soldi.", "It's small, and there is money in it.", ANS("il portafoglio", "(il|un|è il|è un) (portafoglio|portafogli)", "(portafoglio|portafogli)"), "The wallet!"]
    ], ["Perfetto! E adesso, la pizza!", "Perfect! And now, the pizza!"]),
  F.opinion("cameriere", "Allora, com'è la pizza?", "So, how is the pizza?", [["buonissima", "delicious"], ["caldissimo", "very hot", 1], ["semplice", "simple"], ["piccoli", "small", 1], ["perfetta", "perfect"], ["buono", "good", 1], ["caldissima", "very hot"]],
    (a, b) => `Secondo me è ${a} e ${b}.`, (a, b) => `I think it's ${a} and ${b}.`, () => ["Grazie! Lo dico al pizzaiolo.", "Thank you! I'll tell the pizza maker."], "That one doesn't go with “la pizza”. Look at the last letter."),
  /* second half: repeat, and type what you have heard and said before */
  F.answer("cameriere", "Tutto bene? Ti serve altro?", "Is everything all right? Do you need anything else?", "Yes, a little more basil, please.", YESBASIL, ["Certo! Subito.", "Of course! Right away."]),
  F.gram("g41.2"),
  F.price("La Margherita sei euro, l'acqua uno e cinquanta, il caffè un euro.", "The Margherita six euros, the water one fifty, the coffee one euro.", 8.5, "cameriere", "", "How much is it all together?"),
  LINE("Giulia ti scrive un messaggio.", "Giulia sends you a message.",
    F.msg("giulia", "Ciao! Dove sei? Com'è la pizza?", "Hi! Where are you? How is the pizza?", [
      ["I'm at the pizzeria.", ANS("Sono in pizzeria.", "(io |)(sono|sto) (in|alla) pizzeria", "(sono|sto) in una pizzeria")],
      ["The pizza is delicious!", ANS("La pizza è buonissima!", "la pizza è (buonissima|molto buona|deliziosa|squisita|ottima|eccellente|davvero buona)", "è (buonissima|molto buona|deliziosa|squisita|ottima|eccellente)")]
    ], ["Arrivo! Sono in strada, vicino alla pizzeria.", "I'm coming! I'm in the street, near the pizzeria."])),
  F.people([
    ["venditore", "Ciao! Una pizza a portafoglio?", "Hi! A folded pizza?", [["No, grazie. Basta pizza!", "No, thanks. No more pizza!", 1], ["Sì, sono un portafoglio.", "Yes, I am a wallet."], ["Costa tre euro.", "It costs three euros."]]],
    ["giulia", "Eccomi! Guarda la bandiera. È rossa e blu?", "Here I am! Look at the flag. Is it red and blue?", [["No, è buonissima.", "No, it's delicious."], ["No, è verde, bianca e rossa.", "No, it's green, white and red.", 1], ["No, è la regina.", "No, it's the queen."]]],
    ["giulia", "Giusto! E chi è la regina della pizza?", "Right! And who is the queen of pizza?", [["La Diavola!", "The Diavola!"], ["La Margherita!", "The Margherita!", 1], ["La bottiglia!", "The bottle!"]]]], "In the street. Listen and answer."),
  async p => { await p.them("signora", "Scusa! È tuo questo?", "Excuse me! Is this yours?"); return F.gap("Sì, è il mio", "portafoglio", "! Grazie!", "Yes, it's my wallet! Thank you!")(p); }
], last: () => `${STREET}${PARA("Torni a casa. Buonanotte, Napoli!", "You walk home. Good night, Naples!")}`,
  end: { p: ["Un tavolo vicino al forno, per favore.", "Ancora un po' di basilico, per favore.", "No, una bottiglia d'acqua."] } };
}
