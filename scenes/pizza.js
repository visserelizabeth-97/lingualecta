/* Italian in Action: the scenes of "La pizza". Three miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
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
  { id: "g01.1", at: ["stall"], f: ["Anch'io ho fame! Voglio una pizza.", "I'm hungry too! I want a pizza."], who: "venditore", gap: ["Due", "pizze", ", per favore."], en: "Two pizzas, please.", re: ["Ecco due pizze!", "Here are two pizzas!"] },
  { id: "g01.1", at: ["pizzeria"], f: ["Anch'io ho fame! Voglio una pizza.", "I'm hungry too! I want a pizza."], who: "cameriere", gap: ["Due", "pizze", ", per favore."], en: "Two pizzas, please.", re: ["Due pizze, benissimo!", "Two pizzas, very good!"] },
  { id: "g01.1", at: ["sauce"], f: ["Una patata? Io ne voglio due!", "One potato? I want two!"], who: "venditore", gap: ["Due", "patate", ", per favore."], en: "Two potatoes, please.", re: ["Ecco due patate!", "Here are two potatoes!"] },
  { id: "g41.1", at: ["stall", "pizzeria"], f: ["Mi piace il fuoco! Dove fanno la pizza?", "I like the fire! Where do they make the pizza?"], who: "venditore", gap: ["Scusi, dov'è", "il", "forno?"], en: "Excuse me, where is the oven?", re: ["Qui dietro!", "Back here!"] },
  { id: "g41.1", at: ["sauce"], f: ["Che buon profumo di basilico!", "What a good smell of basil!"], who: "venditore", gap: ["Quanto costa", "la", "pianta?"], en: "How much is the plant?", re: ["Costa poco!", "It costs little!"] },
  { id: "g41.2", at: ["stall"], f: ["Ho fame! Che cosa aspettiamo?", "I'm hungry! What are we waiting for?"], who: "venditore", gap: ["Scusi,", "le", "pizze sono pronte?"], en: "Excuse me, are the pizzas ready?", re: ["Un minuto!", "One minute!"] },
  { id: "g41.2", at: ["pizzeria"], f: ["Ho sete, ma non ci sono bicchieri.", "I'm thirsty, but there are no glasses."], who: "cameriere", gap: ["Dove sono", "i", "bicchieri?"], en: "Where are the glasses?", re: ["I bicchieri? Arrivano subito!", "The glasses? Coming right away!"] },
  { id: "g41.2", at: ["sauce"], f: ["Ho fame! Compriamo anche una patata?", "I'm hungry! Shall we buy a potato too?"], who: "venditore", gap: ["Quanto costano", "le", "patate?"], en: "How much are the potatoes?", re: ["Costano poco!", "They cost little!"] },
  { id: "g08.1", at: ["stall"], f: ["Ho sete! Chiedi tu.", "I'm thirsty! You ask."], who: "venditore", gap: ["", "C'è", "una bottiglia d'acqua?"], en: "Is there a bottle of water?", re: ["Sì, certo!", "Yes, of course!"] },
  { id: "g08.1", at: ["pizzeria"], f: ["Sono stanca. Voglio un tavolo!", "I'm tired. I want a table!"], who: "cameriere", gap: ["", "C'è", "un tavolo libero?"], en: "Is there a free table?", re: ["Sì, c'è un tavolo per due.", "Yes, there's a table for two."] },
  { id: "g08.1", at: ["sauce"], f: ["Non vedo il basilico!", "I can't see the basil!"], who: "venditore", gap: ["", "C'è", "il basilico?"], en: "Is there any basil?", re: ["Sì, è qui!", "Yes, it's here!"] },
  { id: "g43.1", at: ["stall"], f: ["Bleah, il formaggio! Diglielo tu.", "Yuck, cheese! You tell him."], who: "venditore", gap: ["La volpe", "non", "mangia il formaggio."], en: "The fox doesn't eat cheese.", re: ["Allora niente formaggio!", "No cheese, then!"] },
  { id: "g43.1", at: ["pizzeria"], f: ["Bleah, il formaggio! Diglielo tu.", "Yuck, cheese! You tell him."], who: "cameriere", gap: ["La volpe", "non", "mangia il formaggio."], en: "The fox doesn't eat cheese.", re: ["Allora niente formaggio!", "No cheese, then!"] },
  { id: "g43.1", at: ["sauce"], f: ["Bleah, le patate! Diglielo tu.", "Yuck, potatoes! You tell him."], who: "venditore", gap: ["La volpe", "non", "mangia le patate."], en: "The fox doesn't eat potatoes.", re: ["Allora niente patate!", "No potatoes, then!"] },
  { id: "g05.1", at: ["stall"], f: ["Una pizza grande? È troppo per me!", "A big pizza? It's too much for me!"], who: "venditore", gap: ["Una pizza", "piccola", "per la volpe, per favore."], en: "A small pizza for the fox, please.", re: ["Una piccola per la volpe!", "A small one for the fox!"] },
  { id: "g05.1", at: ["pizzeria"], f: ["Una pizza grande? È troppo per me!", "A big pizza? It's too much for me!"], who: "cameriere", gap: ["Una pizza", "piccola", "per la volpe, per favore."], en: "A small pizza for the fox, please.", re: ["Una piccola per la volpe!", "A small one for the fox!"] },
  { id: "g05.1", at: ["sauce"], f: ["Una pianta grande? È troppo per me!", "A big plant? It's too much for me!"], who: "venditore", gap: ["Una pianta", "piccola", ", per favore."], en: "A small plant, please.", re: ["Ecco una pianta piccola!", "Here's a small plant!"] },
  { id: "g03.2", at: ["stall"], f: ["Tu che cosa mangi?", "What are you eating?"], who: "volpe", gap: ["Io", "mangio", "la pizza a portafoglio."], en: "I'm eating the folded pizza. (mangiare)", re: ["Buona! Me ne dai un po'?", "Nice! Will you give me a bit?"] },
  { id: "g03.2", at: ["pizzeria"], f: ["Tu che cosa mangi?", "What are you eating?"], who: "volpe", gap: ["Io", "mangio", "la Margherita."], en: "I'm eating the Margherita. (mangiare)", re: ["Buona! Me ne dai un po'?", "Nice! Will you give me a bit?"] },
  { id: "g03.2", at: ["sauce"], f: ["Tu che cosa compri?", "What are you buying?"], who: "volpe", gap: ["Io", "compro", "una pianta."], en: "I'm buying a plant. (comprare)", re: ["Una pianta? Non si mangia!", "A plant? You can't eat that!"] },
  { id: "g43.2", at: ["stall"], f: ["Devo andare in bagno!", "I need the bathroom!"], who: "venditore", gap: ["Scusi,", "dov'è", "il bagno?"], en: "Excuse me, where is the bathroom?", re: ["Lì, in quel bar.", "There, in that café."] },
  { id: "g43.2", at: ["pizzeria"], f: ["Devo andare in bagno!", "I need the bathroom!"], who: "cameriere", gap: ["Scusi,", "dov'è", "il bagno?"], en: "Excuse me, where is the bathroom?", re: ["In fondo, a sinistra.", "At the back, on the left."] },
  { id: "g43.2", at: ["sauce"], f: ["Non vedo il basilico!", "I can't see the basil!"], who: "venditore", gap: ["Scusi,", "dov'è", "il basilico?"], en: "Excuse me, where is the basil?", re: ["Qui, a sinistra.", "Here, on the left."] },
  /* the big scene: no fox. The waiter says something, you answer, the waiter reacts */
  { id: "g01.1", at: ["dinner"], f: ["Vuoi ancora un po' di pizza?", "Would you like some more pizza?"], who: "cameriere", gap: ["Sì, altre due", "pizze", ", per favore."], en: "Yes, two more pizzas, please.", re: ["Altre due? Benissimo!", "Two more? Very good!"] },
  { id: "g41.1", at: ["dinner"], f: ["Qui facciamo la pizza nel forno a legna!", "Here we make the pizza in a wood-fired oven!"], who: "cameriere", gap: ["Che bello! Dov'è", "il", "forno?"], en: "How nice! Where is the oven?", re: ["Lì, in fondo!", "There, at the back!"] },
  { id: "g41.2", at: ["dinner"], f: ["Ecco l'acqua!", "Here's the water!"], who: "cameriere", gap: ["Grazie! Dove sono", "i", "bicchieri?"], en: "Thank you! Where are the glasses?", re: ["I bicchieri? Arrivano subito!", "The glasses? Coming right away!"] },
  { id: "g08.1", at: ["dinner"], f: ["Hai ancora fame?", "Are you still hungry?"], who: "cameriere", gap: ["Sì!", "C'è", "un dolce?"], en: "Yes! Is there a dessert?", re: ["Sì, c'è il tiramisù!", "Yes, there's tiramisù!"] },
  { id: "g43.1", at: ["dinner"], f: ["Ecco la tua birra!", "Here's your beer!"], who: "cameriere", gap: ["Scusi, io", "non", "bevo la birra."], en: "Sorry, I don't drink beer.", re: ["Allora niente birra!", "No beer, then!"] },
  { id: "g05.1", at: ["dinner"], f: ["Vuoi un'altra pizza?", "Would you like another pizza?"], who: "cameriere", gap: ["Sì, una pizza", "piccola", ", per favore."], en: "Yes, a small pizza, please.", re: ["Una piccola? Subito!", "A small one? Right away!"] },
  { id: "g03.2", at: ["dinner"], f: ["Ciao! Che cosa mangi?", "Hi! What are you eating?"], who: "giulia", gap: ["Io", "mangio", "la Margherita."], en: "I'm eating the Margherita. (mangiare)", re: ["Che fame! Buon appetito!", "Now I'm hungry! Enjoy your meal!"] },
  { id: "g43.2", at: ["dinner"], f: ["Cerchi qualcosa?", "Are you looking for something?"], who: "cameriere", gap: ["Scusi,", "dov'è", "il bagno?"], en: "Excuse me, where is the bathroom?", re: ["In fondo, a sinistra.", "At the back, on the left."] }
);

/* ---------- phrases that fit in these scenes, with the flavour of the story. The other ones come from the kind of place (places.js) ---------- */
PHR("stall", "end", [   /* you have just paid for the pizza */
  ["Grazie mille!", "venditore", "Ecco il tuo resto.", "Here's your change.", "Prego! Buona giornata!", "You're welcome! Have a nice day!"],
  ["Basta così, grazie.", "venditore", "Altro?", "Anything else?", "Va bene. La volpe ha ancora fame?", "All right. Is the fox still hungry?"],
  ["Arrivederci!", "venditore", "Ciao, e torna presto!", "Bye, and come back soon!", "Arrivederci! E la prossima volta paga la volpe!", "Goodbye! And next time the fox pays!"]
]);
PHR("dinner", "end", [
  ["Il conto, per favore.", "cameriere", "Desideri altro?", "Would you like anything else?", "Subito! Sono otto euro e cinquanta.", "Right away! That's eight euros fifty."]
]);

/* ---------- the pizza you make yourself (made, in the big scene): the dough, the bowls, and what lands on the pizza ---------- */
const DOUGH = `<svg viewBox="0 0 240 240" role="img" aria-label="Your pizza"><defs><radialGradient id="pieA" cx=".45" cy=".4" r=".62"><stop offset=".7" stop-color="#f3dcae"/><stop offset="1" stop-color="#d9a862"/></radialGradient></defs><ellipse cx="122" cy="224" rx="92" ry="9" fill="#000" opacity=".07"/><path d="M120 12c34-2 66 14 86 42s26 66 11 98-46 60-84 66-76-8-99-36S6 116 18 81 66 15 120 12z" fill="url(#pieA)"/><path d="M121 34c27-2 52 11 67 33s19 51 7 75-35 45-64 48-58-6-75-28-20-52-10-78 34-48 75-50z" fill="#f8e8c6"/><g fill="#b97a3b" opacity=".45"><ellipse cx="62" cy="38" rx="8" ry="4" transform="rotate(-40 62 38)"/><ellipse cx="212" cy="104" rx="4" ry="8"/><ellipse cx="168" cy="205" rx="8" ry="4" transform="rotate(-22 168 205)"/><ellipse cx="24" cy="138" rx="4" ry="7"/></g><g transform="translate(-19 -18) scale(1.155)"><g class="top0"></g></g></svg>`;
const LEAF = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="t"><path d="M0-19C13-14 15 6 0 19-15 6-13-14 0-19z" fill="#3f8a3c"/><path d="M0-15V15M0-6l6-4M0-6l-6-4M0 4l6-4M0 4l-6-4" fill="none" stroke="#8cc27c" stroke-width="1.300" stroke-linecap="round"/></g></g>`;
const TOP = {
  salsa: ['<path class="t" d="M120 42c25-2 47 10 61 30s17 46 6 68-32 40-58 43-52-6-67-26-18-46-9-70 30-43 67-45z" fill="#cf3f2a"/>', '<path class="t" style="animation-delay:.08s" d="M84 78q34-28 74-6M70 122q46 30 102 2M94 164q30 12 58-6" fill="none" stroke="#e4614a" stroke-width="7" stroke-linecap="round" opacity=".75"/>'],
  mozzarella: [[92, 80, 17], [146, 72, 14], [172, 112, 16], [120, 116, 18], [74, 124, 14], [100, 160, 16], [150, 156, 15]].map(([x, y, r], i) => `<g class="t" style="animation-delay:${i * 50}ms"><path d="M${x - r} ${y}q-1-${r * .9} ${r}-${r * .8}t${r} ${r * .7}q1 ${r * .8}-${r * .9} ${r * .8}T${x - r} ${y}z" fill="#fffaf0"/><path d="M${x - r * .5} ${y - r * .2}q${r * .5}-${r * .4} ${r} 0" fill="none" stroke="#eadcc2" stroke-width="2" stroke-linecap="round"/></g>`),
  basilico: [LEAF(112, 92, -35), LEAF(154, 128, 50), LEAF(98, 142, 15)],
  olio: ['<path class="t" d="M88 100q26-26 52-8t34 22M80 146q30 22 62 8t30-30" fill="none" stroke="#e8c33c" stroke-width="4" stroke-linecap="round" opacity=".85"/>', '<g class="t" style="animation-delay:.12s" fill="#f0d25a" opacity=".9"><circle cx="134" cy="176" r="4"/><circle cx="66" cy="100" r="3.500"/><circle cx="182" cy="90" r="3"/></g>'] };
const BOWL = {
  salsa: ["la salsa", '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M10 26h60q-2 28-30 28T10 26z" fill="#8fb3c9"/><ellipse cx="40" cy="26" rx="30" ry="9" fill="#cf3f2a"/><path d="M26 25q12-5 26 0" stroke="#e4614a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'],
  mozzarella: ["la mozzarella", '<svg viewBox="0 0 80 60" aria-hidden="true"><ellipse cx="40" cy="52" rx="28" ry="4" fill="#000" opacity=".07"/><path d="M14 36q0-24 26-24t26 24q0 16-26 16T14 36z" fill="#fffdf6" stroke="#dccfb6" stroke-width="1.500"/><path d="M26 26q7-8 17-7" stroke="#e6dac3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'],
  basilico: ["il basilico", '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M40 56q0-14 0-22" stroke="#3f7a35" stroke-width="3" stroke-linecap="round"/><path d="M40 38Q16 40 12 18q24-2 28 20zM40 38q24 2 28-20-24-2-28 20z" fill="#3f8a3c"/><path d="M40 34q-12-14 0-30 12 16 0 30z" fill="#5aa650"/></svg>'],
  olio: ["l'olio"], patate: ["le patate"], latte: ["il latte"], uova: ["le uova"], burro: ["il burro"], zucchero: ["lo zucchero"] };   /* no drawing here: the one in ING */
/* when everything is right, the pizza is made: one thing after the other lands on it */
const baked = keys => async x => { const g = x.$(".x-g"), pie = el(`<div class="pie">${DOUGH}</div>`), top = $(".top0", pie); g.classList.add("row"); $$(".dim,.noo", g).forEach(b => b.remove()); g.after(pie); move(pie, [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], 380); x.o.moved && x.o.moved(); await wait(calm() ? 0 : 550);
  for (const k of keys) { for (const t of TOP[k]) { top.insertAdjacentHTML("beforeend", t); if (!calm()) await wait(k === "basilico" ? 200 : 20); } if (!calm()) await wait(480); } };

/* ---------- all good answers to the English sentences (ANS and PF: LLAnswer.all) ---------- */
const WANT = "(|io prendo |prendo |vorrei |io vorrei |per me |posso avere |mi porti |mi porta |mi dai |mi dà )", ONE = "(una |una pizza |la |la pizza )Margherita", WATER = "una (bottiglia|bottiglietta) (d'acqua|di acqua)";
const ORDER = ANS("Una Margherita e una bottiglia d'acqua, per favore.", WANT + ONE + " e " + WATER + PF, WANT + WATER + " e " + ONE + PF, "per favore, " + WANT + ONE + " e " + WATER);
const MINE = ANS("Scusi, è la mia pizza!", "(|scusi, |scusa, |mi scusi, |)(|ma |no, )(è|questa è|quella è) la mia pizza", "(|scusi, |scusa, |mi scusi, )(la|questa|quella) pizza è (mia|la mia|per me)", "(scusi, |scusa, |mi scusi, )è mia");
const MORE = "(ancora un po' di basilico|ancora un poco di basilico|ancora basilico|un altro po' di basilico|un po' più di basilico|un po' di basilico in più|più basilico|dell'altro basilico)", MAY = "(|vorrei |posso avere |mi porti |mi porta |mi dai |mi dà )";
const BASIL = ANS("Ancora un po' di basilico, per favore.", MAY + MORE + PF, "per favore, " + MAY + MORE);
const HOWMUCH = ANS("Quanto costano i pomodori?", "quanto (costano|vengono|sono|fanno) i pomodori", "i pomodori(,|) quanto (costano|vengono|sono|fanno)", "quanto costa un chilo di pomodori");

/* ---------- after lesson 1: you buy a folded pizza in the street ---------- */
SCENES["pizza/portafoglio"] = { at: "stall", kind: "market", steps: [
  { fmt: "rispondi", head: "Order a folded pizza.", speak: 1, who: "venditore", line: "Ciao! Che cosa prendi?", lineEn: "Hi! What are you having?", options: [
    { t: "Una pizza a portafoglio, per favore.", en: "A folded pizza, please." },
    { t: "Una pizza al pomodoro, per favore.", en: "A pizza with tomato, please.", re: ["Al pomodoro? Sono tutte al pomodoro! Quale vuoi?", "With tomato? They're all with tomato! Which one do you want?"] },
    { t: "Un portafoglio, per favore.", en: "A wallet, please.", re: ["Un portafoglio? Io vendo la pizza!", "A wallet? I sell pizza!"] }],
    re: ["Subito! È caldissima.", "Right away! It's very hot."] },
  { fmt: "suoni", pairs: [["il venditore", "the seller"], ["la strada", "the street"], ["il portafoglio", "the wallet"], ["il coltello", "the knife"]] },
  PRACTISE,
  { fmt: "ordina", ask: "The seller folds the pizza.", target: "Il venditore piega la pizza.", extra: ["lo", "piegano"] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", in: 1, before: "Paga tu! Io non ho il", answer: "portafoglio", after: ".", cue: "wallet", en: "You pay! I don't have a wallet.", word: ["il portafoglio", "the wallet"] }
], end: { can: "buy a street pizza", t: "You paid. I forgot my wallet.", p: ["Una pizza a portafoglio, per favore."] } };

/* ---------- after lesson 2: at the market, for your grandmother's sauce ---------- */
SCENES["pizza/pomodoro"] = { at: "sauce", kind: "market", steps: [
  { fmt: "lista", head: "Listen. What does your grandmother need?", who: "nonna", line: "Ciao tesoro! Per la salsa mi servono sei pomodori e una pianta di basilico. L'olio c'è già!", lineEn: "Hello darling! For the sauce I need six tomatoes and a basil plant. We already have oil!",
    things: [["i pomodori", 1, "pomodori"], ["la pianta di basilico", 1, "pianta"], ["l'olio", 0, "olio"], ["le patate", 0, "patate"], ["il latte", 0, "latte"], ["le uova", 0, "uova"]], why: "There's still oil at home: <i lang=\"it\">c'è già</i>.", re: ["Perfetto! A dopo!", "Perfect! See you later!"] },
  PRACTISE,
  { fmt: "abbina", pairs: [["il pomodoro", "the tomato"], ["la pianta", "the plant"], ["la salsa", "the sauce"], ["la patata", "the potato"]] },
  PRACTISE,
  { fmt: "dillo", who: "venditore", line: "Buongiorno! Dimmi!", lineEn: "Good morning! Tell me!", ask: "How much are the tomatoes?", ...SAID(HOWMUCH) },
  { fmt: "prezzo", head: "Listen. How much are they?", line: "Costano tre euro e venti al chilo.", en: "They're three euros twenty a kilo.", num: 3.2, sayWho: "venditore" }
], end: { can: "shop at the market", t: "Your grandmother can make her sauce.", p: ["Quanto costano i pomodori?"] } };

/* ---------- after lesson 3: a Margherita with Giulia ---------- */
SCENES["pizza/margherita"] = { at: "pizzeria", kind: "restaurant", steps: [
  { fmt: "rispondi", head: "Order the queen's pizza.", speak: 1, who: "cameriere", line: "Buonasera! Che pizza prendi?", lineEn: "Good evening! Which pizza will you have?", options: [
    { t: "Prendo una Margherita, per favore.", en: "I'll have a Margherita, please." },
    { t: "Prendo una Marinara, per favore.", en: "I'll have a Marinara, please.", re: ["La Marinara è buona, ma la regina vuole la mozzarella!", "The Marinara is good, but the queen wants mozzarella!"] },
    { t: "Prendo una pizza a portafoglio, per favore.", en: "I'll have a folded pizza, please.", re: ["Una regina non mangia in strada!", "A queen doesn't eat in the street!"] }],
    re: ["Ah, la pizza della regina!", "Ah, the queen's pizza!"] },
  PRACTISE,
  { fmt: "suoni", pairs: [["la regina", "the queen"], ["la bandiera", "the flag"], ["il basilico", "basil"], ["il pomodoro", "the tomato"]] },
  { fmt: "ordina", ask: "Where is my wallet?", target: "Dov'è il mio portafoglio?", extra: ["la", "mia"], re: ["Eccolo! È qui da me.", "Here it is! I have it.", "volpe"] },
  PRACTISE,
  { fmt: "dillo", who: "cameriere", line: "Va bene così?", lineEn: "Is everything all right like this?", ask: "A little more basil, please.", ...SAID(BASIL), re: ["Subito!", "Right away!"] }
], end: { can: "talk to a waiter", t: "I had your wallet all evening.", p: ["Ancora un po' di basilico, per favore.", "Dov'è il mio portafoglio?"] } };

/* ---------- after the last lesson: an evening at the pizzeria. It is just you, without the fox. Five chapters, 11 exercises, about 6 minutes.
   What comes back: the oven (0, 1, 2, 5), the Margherita (2 to 7), the wallet (5, 9, 10). The man and the lady at the next table (5) come back too: he gets your pizza (6, the surprise), she brings your wallet (10).
   Playful: the pizza you make (4) and the dessert you choose yourself (9) ---------- */
const FORNO = "https://commons.wikimedia.org/wiki/File:Wood-fired_Pizza_Oven_at_Baronessa_Italian_Restaurant.jpg", bowl = (k, ok) => [BOWL[k][0], ok, BOWL[k][1] || k];
SCENES["pizza/big"] = { at: "dinner", kind: "restaurant", cover: { ph: ["../images/cover-pizza-forno.avif", "A wood-fired pizza oven", ["Zacatillo1, CC BY-SA 4.0", FORNO], "50% 62%"], line: "It's evening in Naples. You're hungry.", steam: 1 }, story: {
  0: { title: "Il tavolo", ph: ["../images/pizza-vicolo.avif", "People eat at small tables in an old street in Naples, under coloured lights", ["Dudva, CC0", "https://commons.wikimedia.org/wiki/File:Restaurant_in_Naples.jpg"], "50% 60%"], it: "Arrivi in una piccola pizzeria a Napoli.", en: "You arrive at a small pizzeria in Naples." },
  2: { title: "L'ordine", ph: ["../images/pizza-pizzaiolo.avif", "A pizza maker puts a pizza in the oven", ["Dimitri Neyt, public domain", "https://commons.wikimedia.org/wiki/File:Pizza_in_oven.jpg"], "50% 38%"], it: "Entri e ti siedi vicino al forno. Il pizzaiolo lavora, e tu hai fame!", en: "You go in and sit down near the oven. The pizza maker is working, and you're hungry!" },
  4: { label: "Sorpresa!", it: "Il pizzaiolo ti chiama: «Vieni! Oggi fai tu la pizza!»", en: "The pizza maker calls you: “Come here! Today you make the pizza!”" },
  5: { title: "La pizza", ph: ["../images/pizza-nel-forno.avif", "A pizza bakes in a wood-fired oven, next to the flames", ["Lotus Head, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Pizza-oven.jpg"], "50% 72%"], it: "La pizza è nel forno. Tu aspetti e ascolti le persone al tavolo vicino.", en: "The pizza is in the oven. You wait and listen to the people at the next table." },
  6: { label: "Oh no!", it: "La tua pizza è pronta. Ma il cameriere la porta al tavolo sbagliato!", en: "Your pizza is ready. But the waiter takes it to the wrong table!" },
  7: { ph: ["../images/pizza-da-michele.avif", "A Neapolitan pizza with tomato, mozzarella and basil", ["Leandro Neumann Ciuffo, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:La_vera_pizza_Napolitana_(319020748).jpg"]], it: "Finalmente! Ecco la tua pizza.", en: "At last! Here's your pizza.",
    fact: ["Nel forno a legna la pizza è pronta in circa novanta secondi!", "In the wood-fired oven the pizza is ready in about ninety seconds!"] },
  9: { title: "Il conto", it: "È tardi. Metti il portafoglio sul tavolo, ma il cameriere torna.", en: "It's late. You put your wallet on the table, but the waiter comes back." },
  10: { title: "In strada", ph: ["../images/cover-pizza-portafoglio.avif", "A small Neapolitan pizza", ["Gatorfan252525, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Neapolitan_pizza_in_Fort_Lauderdale,_Florida.jpg"]], it: "Esci in strada e pensi ancora alla pizza. La signora del tavolo vicino corre da te!", en: "You go out into the street, still thinking about the pizza. The lady from the next table runs up to you!" }
}, steps: [
  { fmt: "rispondi", head: "You're alone. Answer the waiter.", who: "cameriere", line: "Buonasera! Un tavolo per quante persone?", lineEn: "Good evening! A table for how many people?", options: [
    { t: "Per una persona.", en: "For one person." },
    { t: "Per una pizza.", en: "For one pizza.", re: ["Il tavolo è per te, non per la pizza!", "The table is for you, not for the pizza!"] },
    { t: "Per due persone.", en: "For two people.", re: ["Due? Ma tu sei solo una persona!", "Two? But you're only one person!"] }],
    re: ["Perfetto! Un tavolo in strada o vicino al forno?", "Perfect! A table in the street or near the oven?"], flow: 1 },
  { fmt: "ordina", head: "Tell the waiter. Put the words in order.", ask: "A table near the oven, please.", target: "Un tavolo vicino al forno, per favore.", extra: ["una", "alla"], re: ["Va bene! Il forno è caldissimo stasera.", "All right! The oven is very hot tonight.", "cameriere"] },
  { fmt: "menu", head: "You want a pizza with mozzarella. Tap it.", who: "cameriere", line: "Oggi la Diavola e la Marinara sono finite.", lineEn: "Today the Diavola and the Marinara are sold out.", title: "Le pizze", ok: 0,
    lines: [["Margherita", "6 €", "pomodoro, mozzarella, basilico"], ["Diavola", "7 €", "pomodoro, mozzarella, salame piccante"], ["Marinara", "5 €", "pomodoro, aglio, origano, olio"], ["Ortolana", "8 €", "pomodoro, verdure, olio"]],
    why: "The Diavola has mozzarella too, but it's sold out: <i lang=\"it\">finita</i>." },
  { fmt: "dillo", who: "cameriere", line: "Allora, che cosa prendi?", lineEn: "So, what will you have?", ask: "A Margherita and a bottle of water, please.", ...SAID(ORDER), re: ["La pizza della regina! Subito.", "The queen's pizza! Right away."] },
  { fmt: "lista", head: "Listen. What goes on your pizza?", kind: "crea", who: "pizzaiolo", line: "Per la Margherita prendi la salsa, la mozzarella, tre foglie di basilico e un po' d'olio. Niente patate!", lineEn: "For the Margherita, take the sauce, the mozzarella, three basil leaves and a little oil. No potatoes!",
    things: [bowl("salsa", 1), bowl("mozzarella", 1), bowl("basilico", 1), bowl("olio", 1), bowl("patate", 0), bowl("latte", 0), bowl("uova", 0), bowl("zucchero", 0), bowl("burro", 0)], made: baked(["salsa", "mozzarella", "basilico", "olio"]),
    re: ["Bellissima! Rossa, bianca e verde, come la bandiera.", "Beautiful! Red, white and green, like the flag."] },
  { fmt: "dichi", talk: [["signore", "Che fame! Io voglio una Margherita, grande e caldissima.", "I'm so hungry! I want a Margherita, big and very hot."],
      ["signora", "Io non ho fame, prendo solo un caffè. Dov'è il mio portafoglio? Eccolo, sul tavolo!", "I'm not hungry, I'll just have a coffee. Where's my wallet? Here it is, on the table!"]],
    names: ["il signore", "la signora"], things: [{ it: "il caffè", pic: "caffe", who: 1 }, { it: "la Margherita", pic: "pizza", who: 0 }, { it: "il portafoglio", pic: "portafoglio", who: 1 }] },
  { fmt: "dillo", who: "signore", line: "Mmm, una Margherita! Che fortuna!", lineEn: "Mmm, a Margherita! How lucky!", ask: "Excuse me, it's my pizza!", ...SAID(MINE), re: ["La tua pizza? Peccato! Eccola.", "Your pizza? What a pity! Here it is."] },
  { fmt: "rispondi", who: "cameriere", line: "Allora, com'è la pizza?", lineEn: "So, how is the pizza?", options: ["È buonissima!", "È buonissimo!", "Sono buonissime!"], why: "<i lang=\"it\">Pizza</i> ends in -a, so the word that describes it does too.", re: ["Grazie! Lo dico al pizzaiolo.", "Thank you! I'll tell the pizza maker."] },
  GRAMMAR("g41.2"),
  PHRASE("end", { fmt: "libero", star: 2, speak: 1, head: "Order what you like.", who: "cameriere", line: "Vuoi un dolce?", lineEn: "Would you like a dessert?", title: "I dolci", menu: [["il tiramisù", "5 €"], ["il gelato", "3 €"], ["la torta di mele", "4 €"], ["il caffè", "1 €"]],
    example: "Prendo un gelato, per favore.", good: ["tiramisù", "gelato", "torta", "caffè", "niente", "conto"], also: ["Per me un gelato", "Vorrei un gelato"], re: f => f.includes("niente") || f.includes("conto") ? "Va bene! Ecco il conto." : "Ottima scelta!" }),
  { fmt: "scrivi", who: "signora", line: "Scusa! È tuo questo?", lineEn: "Excuse me! Is this yours?", before: "Sì, è il mio", answer: "portafoglio", after: "! Grazie!", cue: "wallet", en: "Yes, it's my wallet! Thank you!", word: ["il portafoglio", "the wallet"] }
], last: () => `${STREET}${PARA("Torni a casa. Buonanotte, Napoli!", "You walk home. Good night, Naples!")}`,
  end: { can: "order a pizza", p: ["Un tavolo vicino al forno, per favore.", "Scusi, è la mia pizza!", "Una Margherita e una bottiglia d'acqua, per favore."] } };
}
