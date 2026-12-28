/* Italian in Action: the scenes of "La pizza". Three miniscenes and the big scene.
   The formats (F) and the grammar steps are explained in play.js, the rules in skills/new-scene/. */
{
/* ---------- drawings ---------- */
const pizza = k => { const bits = k === "margherita" ? '<g fill="#fffdf4"><ellipse cx="36" cy="38" rx="9" ry="7"/><ellipse cx="62" cy="34" rx="8" ry="7"/><ellipse cx="66" cy="60" rx="9" ry="7"/><ellipse cx="40" cy="65" rx="9" ry="7"/></g><g fill="#3c8a45"><path d="M50 50q-12-3-12-11 11 1 12 11zM52 51q3-11 12-11-1 11-12 11zM51 53q5 8-1 15-7-7 1-15z"/></g>'
  : '<g fill="#fff3d6"><path d="M34 34q6-3 9 1-4 3-9-1zM60 32q7 0 7 5-5 1-7-5zM64 62q6-3 8 2-5 3-8-2zM36 62q6-2 8 3-6 2-8-3zM50 48q6-2 7 3-5 2-7-3z"/></g><g fill="#4d6b2c"><circle cx="46" cy="30" r="1.600"/><circle cx="72" cy="47" r="1.600"/><circle cx="54" cy="68" r="1.600"/><circle cx="30" cy="50" r="1.600"/><circle cx="58" cy="42" r="1.600"/><circle cx="44" cy="55" r="1.600"/><circle cx="66" cy="54" r="1.600"/></g>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#dc9f55"/><circle cx="50" cy="50" r="37" fill="#d9442b"/>${bits}</svg>`; };
const puff = (x, y, c = "") => `<g class="puff ${c}"><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#fff"/></g>`;
const cloth = (x, y, c, d) => `<g class="cloth" style="animation-delay:${d}s;transform-origin:${x + 9}px ${y}px"><path d="M${x} ${y}h18l1 24q-10 4-20 0z" fill="${c}"/></g>`;
const win = (x, y, c = "#6b4a3a") => `<rect x="${x}" y="${y}" width="15" height="23" rx="2" fill="#4c6b7a"/><path d="M${x - 6} ${y}h6v23h-6zM${x + 15} ${y}h6v23h-6z" fill="${c}"/>`;
/* a street in Naples today: you walk in it, with the fox in your backpack */
const STREET = `<div class="lfig"><svg viewBox="0 0 400 270" role="img" aria-label="A drawing: you walk through a narrow street in Naples with the fox in your backpack. A Vespa passes and Vesuvius is behind.">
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
<g class="walk"><g transform="translate(208 252)"><rect class="lg1" x="-13" y="-36" width="11" height="36" rx="5" fill="#33476b"/><rect class="lg2" x="2" y="-36" width="11" height="36" rx="5" fill="#2b3c5c"/><path d="M-22-82q22-12 44 0l3 50q-25 8-50 0z" fill="#e8dccb"/><path d="M-22-80q-9 20-6 38M22-80q9 20 6 38" fill="none" stroke="#e8dccb" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-101" r="15" fill="#4a2c1d"/><path d="M-15-101q-1 22 15 22t15-22z" fill="#4a2c1d"/><rect x="-18" y="-76" width="36" height="42" rx="10" fill="var(--v)"/><rect x="-12" y="-56" width="24" height="15" rx="5" fill="var(--v2)"/><g class="peek"><image href="${FOX}" x="-2" y="-106" width="36" height="36"/></g><path d="M-18-68h36" stroke="var(--vd)" stroke-width="3"/></g></g>
</svg></div>`;
const HOT = `<div class="lfig hot"><svg viewBox="0 0 220 150" role="img" aria-label="A drawing: a hot folded pizza in paper, with steam"><path d="M60 78l100-10-34 74q-16 8-32 0z" fill="#fff" stroke="#ddd0b8" stroke-width="2"/><path d="M66 74q44-34 90-8l-16 26q-30 12-60 4z" fill="#e3b06b"/><path d="M74 78q36-20 74-9l-8 13q-28 9-56 4z" fill="#d9442b"/><g fill="#fffdf4"><ellipse cx="98" cy="77" rx="8" ry="4"/><ellipse cx="126" cy="73" rx="8" ry="4"/></g><path d="M110 80q-8-4-7-9 8 2 7 9z" fill="#3c8a45"/><g class="steam" fill="none" stroke="#b9a68c" stroke-width="5" stroke-linecap="round"><path d="M84 50q-9-10 0-19t0-19"/><path d="M110 44q-9-10 0-19t0-19"/><path d="M136 48q-9-10 0-19t0-19"/></g></svg></div>`;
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
  { id: "g43.2", at: ["market"], f: ["Non vedo il basilico!", "I can't see the basil!"], who: "venditore", gap: ["Scusi,", "dov'è", "il basilico?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the basil?", re: ["Qui, a sinistra.", "Here, on the left."] }
);

/* ---------- after lesson 1: you buy a folded pizza in the street ---------- */
SCENES["pizza/portafoglio"] = { at: "street", steps: [
  F.match([["la pizza", "pizza"], ["il venditore", "the seller"], ["la strada", "the street"], ["il portafoglio", "the wallet"], ["il coltello", "the knife"]]),
  F.choose("La pizza costa poco.", "Pizza costs little.", ["La pasta costa poco.", "La pizza costa poco.", "La pizza costa molto."], "giulia"),
  F.reply("venditore", "Ciao! Che cosa prendi?", "Hi! What are you having?", [
    { it: "Una pizza a portafoglio, per favore.", en: "A folded pizza, please.", re: "Subito! È caldissima.", reEn: "Right away! It's very hot." },
    { it: "Sono un portafoglio.", en: "I am a wallet.", no: 1, re: "Un portafoglio? Piacere! Io sono un venditore.", reEn: "A wallet? Nice to meet you! I'm a seller." },
    { it: "Un coltello, per favore.", en: "A knife, please.", no: 1, re: "Il coltello è mio! Vuoi una pizza?", reEn: "The knife is mine! Would you like a pizza?" }], "Order a folded pizza."),
  F.gram("g41.1"),
  F.repeat("Il venditore piega la pizza.", "The seller folds the pizza.", "giulia"),
  F.price("Sono due euro e cinquanta.", "That's two euros fifty.", 2.5, "venditore"),
  F.gap("Paga tu! Io non ho il", "portafoglio", ".", "You pay! I don't have a wallet.", { who: "volpe" }),
  F.order("Che buon profumo!", "What a good smell!", ["buona", "bene"], "", ["volpe", "Sì! E metà è per me.", "Yes! And half is for me."])
], end: { t: "You paid, and the fox ate half.", p: ["Una pizza a portafoglio, per favore.", "Che buon profumo!"] } };

/* ---------- after lesson 2: at the market, for your grandmother's sauce ---------- */
SCENES["pizza/pomodoro"] = { at: "market", steps: [
  F.match([["il pomodoro", "the tomato"], ["la pianta", "the plant"], ["la salsa", "the sauce"], ["la patata", "the potato"], ["la foglia", "the leaf"]]),
  F.list("nonna", "Ciao tesoro! Per la salsa mi servono sei pomodori e una pianta di basilico. L'olio c'è già!", "Hello darling! For the sauce I need six tomatoes and a basil plant. We already have oil!", "What does your grandmother need?",
    [["pomodori", "i pomodori", 1], ["patate", "le patate"], ["olio", "l'olio"], ["pianta", "la pianta di basilico", 1], ["latte", "il latte"], ["uova", "le uova"]], ["Perfetto! A dopo!", "Perfect! See you later!"]),
  F.repeat("Quanto costano i pomodori?", "How much are the tomatoes?", "giulia"),
  F.price("Costano tre euro e venti al chilo.", "They're three euros twenty a kilo.", 3.2, "venditore"),
  F.gram("g01.1"),
  F.fix("I pomodori è rossi.", 2, "sono", "The tomatoes are red."),
  F.gap("Sono d'oro, questi", "pomodori", "?", "Are these tomatoes made of gold?", { who: "volpe" }),
  F.say("Six tomatoes, please.", "Sei pomodori, per favore.", { alts: ["6 pomodori, per favore.", "Vorrei sei pomodori, per favore."], who: "venditore", re: ["Ecco! E la pianta è un regalo.", "Here you are! And the plant is a present."] })
], end: { t: "Your grandmother can make her sauce.", p: ["Quanto costano i pomodori?", "Sei pomodori, per favore."] } };

/* ---------- after lesson 3: a Margherita with Giulia ---------- */
SCENES["pizza/margherita"] = { at: "pizzeria", steps: [
  F.match([["la regina", "the queen"], ["la bandiera", "the flag"], ["il re", "the king"], ["il basilico", "basil"], ["il pomodoro", "the tomato"]]),
  F.answer("cameriere", "Buonasera! Che pizza prendi?", "Good evening! Which pizza will you have?", { cue: "You want a Margherita.", it: "Prendo una Margherita, per favore.", en: "I'll have a Margherita, please.", has: [/margherita/], help: "Say the name of the pizza too.", re: ["Ah, la pizza della regina!", "Ah, the queen's pizza!"] }),
  F.repeat("La bandiera è verde, bianca e rossa.", "The flag is green, white and red.", "giulia"),
  F.gram("g05.1"),
  F.gap("Guarda! La pizza ha i colori della", "bandiera", "!", "Look! The pizza has the colours of the flag!", { who: "giulia" }),
  F.say("A little more basil, please.", "Ancora un po' di basilico, per favore.", { alts: ["Un altro po' di basilico, per favore."], who: "cameriere", re: ["Subito!", "Right away!"] }),
  F.price("Sono tredici euro e cinquanta.", "That's thirteen euros fifty.", 13.5, "cameriere"),
  F.order("Dov'è il mio portafoglio?", "Where is my wallet?", ["la", "mia", "sono"], "From lesson 1", ["volpe", "Eccolo! È qui da me.", "Here it is! I have it."])
], end: { t: "The fox had your wallet all evening.", p: ["Ancora un po' di basilico, per favore.", "Dov'è il mio portafoglio?"], back: ["Back from earlier lessons", "il pomodoro, il portafoglio"] } };

/* ---------- after the last lesson: an evening at the pizzeria ---------- */
SCENES["pizza/big"] = { at: "pizzeria", steps: [
  async p => { p.html(`<div class="ltop"><img src="../images/pizza-da-michele.avif" alt="A Neapolitan pizza with tomato, mozzarella and basil">${CRED(["Leandro Neumann Ciuffo, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:La_vera_pizza_Napolitana_(319020748).jpg"])}<h4 lang="it">Una serata in pizzeria</h4></div>${p.sc.from || ""}`);
    await F.reply("cameriere", "Buonasera! Avete prenotato?", "Good evening! Have you booked?", [
      { it: "Sì, un tavolo per due.", en: "Yes, a table for two.", re: "Perfetto! Il tavolo è vicino al forno.", reEn: "Perfect! The table is near the oven." },
      { it: "No, siamo in due.", en: "No, there are two of us.", re: "Nessun problema. C'è un tavolo vicino al forno.", reEn: "No problem. There's a table near the oven." },
      { it: "Sì, il conto, per favore.", en: "Yes, the bill, please.", no: 1, re: "Il conto? Ma prima la pizza!", reEn: "The bill? But pizza first!" }], "Answer the waiter.")(p); },
  async p => { p.html(`${PHO("../images/pizza-pizzaiolo.avif", "A pizza maker at a wood-fired oven", ["Dimitri Neyt, public domain", "https://commons.wikimedia.org/wiki/File:Pizza_in_oven.jpg"])}${PARA("Il pizzaiolo lavora vicino a voi.", "The pizza maker works near you.")}`); return F.dict("Metto la pizza nel forno con la pala.", "I put the pizza in the oven with the peel.", "venditore")(p); },
  async p => { p.html(`<div class="hungry"><img src="${FOX}" alt="The fox"></div>`); return F.gram("g41.2")(p); },
  async p => { p.html(PARA("Al tavolo vicino parlano Anna e Luca.", "At the next table, Anna and Luca are talking."));
    await F.whose([["anna", "Luca, che cosa prendi?", "Luca, what are you having?"], ["luca", "Io prendo la Margherita. E tu?", "I'm having the Margherita. And you?"], ["anna", "Io non mangio il formaggio. Prendo la Marinara.", "I don't eat cheese. I'm having the Marinara."]],
      "Whose pizza is it?", ["Anna", "Luca"], [{ pic: pizza("marinara"), label: "Senza formaggio", who: 0 }, { pic: pizza("margherita"), label: "Con la mozzarella", who: 1 }])(p); },
  F.menu("volpe", "Non mangio il formaggio e ho solo sei euro.", "I don't eat cheese and I only have six euros.", "What can the fox order? Tap it.", { title: "Le pizze", ok: 2,
    lines: [["Margherita", "6 €", "pomodoro, mozzarella, basilico"], ["Diavola", "7 €", "pomodoro, mozzarella, salame piccante"], ["Marinara", "5 €", "pomodoro, aglio, origano, olio"], ["Ortolana", "8 €", "pomodoro, verdure, olio"]],
    then: "Now order it for the fox.", it: "Una Marinara per la volpe, per favore.", en: "A Marinara for the fox, please.", test: v => /marinara/.test(v), help: "Ask for one Marinara.", re: ["Grazie! Ho una fame da lupo.", "Thank you! I'm starving. (I have a wolf's hunger.)"] }),
  F.gram("g43.1"),
  async p => { p.html(PARA("Il cameriere ripete l'ordine.", "The waiter repeats the order."));
    await F.slip("cameriere", "Allora: una Margherita, una Marinara e due bottiglie d'acqua. Giusto?", "So: a Margherita, a Marinara and two bottles of water. Right?", { title: "Your order", lines: ["1 pizza Margherita", "1 pizza Marinara", "1 bottiglia d'acqua"], bad: 2,
      it: "No, una bottiglia d'acqua.", en: "No, one bottle of water.", test: v => /\buna\b|\b1\b/.test(v) && /bottiglia/.test(v) && !/\bdue\b/.test(v), help: "Say how many bottles you want.", re: ["Ah, scusi! Una bottiglia. Arrivo subito!", "Oh, sorry! One bottle. I'll be right there!"] })(p); },
  async p => { const t = p.t, w = p.html(`${HOT}${PARA("Attenzione, è caldissima!", "Careful, it's very hot!")}`), st = $(".steam", w); speak("Attenzione, è caldissima!", "cameriere");
    for (let k = 1; k <= 3; k++) { await new Promise(r => p.btn("Soffia!", r, "chk")); p.chk(t); st.style.opacity = 1 - k / 3; st.classList.add("fly"); setTimeout(() => st.classList.remove("fly"), 420); } p.dock.innerHTML = "";
    await F.opinion("giulia", "Allora, com'è la pizza?", "So, how is the pizza?", [["buonissima", "delicious"], ["caldissima", "very hot"], ["strana", "strange"], ["troppo piccola", "too small"]], [["costa poco", "it costs little"], ["ne voglio un'altra", "I want another one"], ["non la finisco", "I can't finish it"]],
      (a, b) => `Secondo me è ${a} e ${b}.`, (a, b) => `I think it's ${a} and ${b}.`, a => a < 2 ? ["Anche la mia!", "Mine too!"] : ["Davvero? Io la adoro!", "Really? I love it!"])(p); },
  F.answer("giulia", "Perché si chiama Margherita?", "Why is it called Margherita?", { it: "È il nome della regina.", en: "It's the queen's name.", has: [/regina/], help: "Think of lesson 3. Who is Margherita?", re: ["Ah, che bella storia!", "Oh, what a lovely story!"] }),
  F.quick([
    ["cameriere", "Buon appetito!", "Enjoy your meal!", [["Grazie mille!", "Thank you very much!", 1], ["Piacere!", "Nice to meet you!"], ["Prego, si accomodi!", "Please, take a seat!"]]],
    ["signora", "Permesso!", "Excuse me, may I pass?", [["Buonanotte!", "Good night!"], ["Prego!", "Go ahead!", 1], ["Per favore!", "Please!"]]],
    ["luca", "Ciao! Come va?", "Hi! How's it going?", [["Sono le tre.", "It's three o'clock."], ["Mi chiamo Anna.", "My name is Anna."], ["Bene, grazie! E tu?", "Fine, thanks! And you?", 1]]],
    ["venditore", "Arrivederci!", "Goodbye!", [["Buongiorno!", "Good morning!"], ["Buona serata!", "Have a nice evening!", 1], ["Scusi!", "Excuse me!"]]]]),
  F.msg("luca", "Ciao! Dove sei? Io ho fame!", "Hi! Where are you? I'm hungry!", [["Say you're in a pizzeria", /pizzeria/], ["Ask him to come too", /\bvieni|vuoi venire|ti aspett|raggiung|perche non vien/]], "Sono in pizzeria. Vieni anche tu!", "I'm in a pizzeria. Come too!", ["Arrivo!", "I'm on my way!"])
], last: () => `${STREET}${PARA("Torni a casa con la volpe. Buonanotte, Napoli!", "You walk home with the fox. Good night, Naples!")}`,
  end: { p: ["Un tavolo vicino al forno, per favore.", "La volpe non mangia il formaggio.", "No, una bottiglia d'acqua."], back: ["Back from all 4 lessons", "la pizza, il pomodoro, la regina, il basilico, il forno, la pala"] } };
}
