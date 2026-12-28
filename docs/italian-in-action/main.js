/* The pages around the scenes, the list of formats, and the plan. */
{
const C = [
 { id: "pizza", t: "La pizza", e: "Pizza: From the Street to the Oven", img: "../../images/pizza-da-michele.jpg", b: "Una serata in pizzeria", be: "An evening at the pizzeria", w: "Order for you and the fox, notice the waiter's mistake, and tell the story of the queen.", s: "done",
   l: [["Pizza a portafoglio", "In fila per la pizza", "Buy *la pizza* from *il venditore* in *la strada*. Pay from *il portafoglio*."], ["Il pomodoro arriva dall'America", "Al mercato", "Buy *il pomodoro* and a small *pianta*. “Costano come *l'oro*!”"], ["La Margherita", "Verde, bianco, rosso", "Tell a friend about *la regina*, *il re* and *la bandiera*. Ask for more *basilico*."], ["Facciamo la pizza", "In cucina con la nonna", "Follow her voice: *la farina*, *l'impasto*, *la pala*, *il forno*."]] },
 { id: "pasta", t: "I segreti della pasta", e: "Secrets of Italian Pasta", img: "../../images/cover-pasta-carbonara.jpg", b: "Una cena tra amici", be: "Dinner with friends", w: "Bring something, cook a carbonara together, ask for things at the table, and make a toast.", s: "next",
   l: [["Chi ha inventato la pasta?", "Vero o leggenda?", "Somebody tells the story of *il mercante* and his *viaggio*. You say: “È una *leggenda*!”"], ["I mangiamaccheroni", "Si mangia con le mani?", "Street food in *la strada*. Can you eat it with *le mani*? And watch out for *la macchina*!"], ["Perché tante forme?", "Nel negozio di pasta", "Describe *la forma* you want: *la farfalla* or *l'orecchio*? Ask for the right *sugo*."], ["La carbonara", "Che cosa manca?", "A call from the supermarket: *l'uovo*, *il formaggio* or *il pepe*? And where is *la padella*?"]] },
 { id: "dna", t: "Il libro della vita", e: "How DNA Works", img: "../../images/cover-dna-castello.jpg", b: "Un pranzo in famiglia", be: "Sunday lunch with the family", w: "Who looks like whom? Talk about eyes and hair, and explain DNA to the grandmother.", s: "",
   l: [["Il DNA in un castello", "Visita al castello", "Follow a guide through *il castello*. Ask about *la scoperta* and *il corpo*."], ["Quattro lettere", "Come si scrive?", "Spell your name on the phone, *lettera* by *lettera*. Buy *il libro*, or *la coppia* of books."], ["La scala a chiocciola", "La foto giusta", "Describe *la foto* so that your friend finds it: *la scala*, *la forma*, *la scienziata*."], ["Il libro di ricette", "La ricetta segreta", "Ask the grandmother for *la ricetta*. Is it *simile* to yours? “È nei *geni*!”"], ["Un errore di stampa", "C'è un errore", "Your name is wrong at the doctor's: *l'errore*, *correggere*, *il sangue*."]] },
 { id: "crispr", t: "CRISPR: le forbici del DNA", e: "CRISPR: From Bacteria to Medicine", img: "../../images/cover-crispr-forbici.jpg", b: "Un'intervista alla radio", be: "A radio interview", w: "You are the guest. Understand the questions and explain CRISPR in simple words.", s: "",
   l: [["Una guerra nello yogurt", "Dal medico", "“È *un virus* o *un batterio*?” Say how you feel. Who is *il nemico* this time?"], ["Le saline di Alicante", "Un posto strano", "Tell a friend about a *rosa* lake full of *sale*. “Puoi *ripetere*?”"], ["La memoria dei batteri", "Una copia della chiave", "Get *una copia* of your key. They *tagliare* it while you wait. Can you *riconoscere* yours?"], ["Le forbici con il GPS", "Una visita guidata", "Follow *la guida* and *trovare* the right room. Who won *il premio*?"], ["Taglia, cuci, correggi", "Si può riparare?", "Can they *riparare* your bike? Hand over *lo strumento*, and write your number with *la matita*."], ["La cura di Victoria", "In farmacia", "Explain *il dolore*. What is *la cura*? When will you *guarire*?"], ["Il piccolo KJ", "Dal sarto", "Clothes *su misura* for *il bambino*, in a *raro* colour."], ["CRISPR nel piatto", "Che cosa compro?", "*Comprare* a *pomodoro* at *il mercato* and ask where it comes from."]] },
 { id: "crispr2", t: "CRISPR: chi decide?", e: "CRISPR 2: Who Decides?", img: "../../images/cover-chi-lupi.jpg", b: "Tu che cosa ne pensi?", be: "What do you think?", w: "A dinner with a discussion. Say what you think, agree, disagree and change your mind.", s: "",
   l: [["Il maiale che non si ammala", "Un giorno in fattoria", "Help at *la fattoria*, feed *il maiale* and close *la porta*."], ["Le zanzare di Terni", "Una zanzara in camera", "Call the hotel reception: there is *una zanzara*! Can they make it *scomparire*? And can you get *una malattia*?"], ["Il ritorno del metalupo", "Al parco naturale", "A ranger tells you about *il lupo* and a *bianco* *cucciolo*. Will it *tornare*?"], ["Due gemelle in Cina", "Le nuove vicine", "Meet *le gemelle* next door. “Dove siete *nate*?”"], ["Chi decide?", "Le regole di casa", "Make *la regola* with your flatmates. What is *giusto*? What do you *vietare*?"]] },
 { id: "marchi", t: "I marchi italiani", e: "Italian Brands that Conquered the World", img: "../../images/ph-vespa2.jpg", b: "Una domenica in Vespa", be: "A Sunday on a Vespa", w: "Rent a Vespa, stop for coffee, find sunglasses, and ask for help when it won't start.", s: "",
   l: [["Nutella", "A colazione", "*Spalmare* *la crema* on your bread. Is there *la nocciola* in it?"], ["La moka Bialetti", "Il primo caffè", "A friend explains by phone: first *l'acqua*, then *il caffè*, then *il fuoco*."], ["Barilla", "La pausa pranzo", "Get *il pranzo* at *il negozio*. How many in *la scatola*?"], ["Vespa", "A noleggio", "Rent one: which *colore*? Check *la ruota* and *il motore*. Can you *guidare*?"], ["Fiat 500", "C'è posto?", "Ask for a lift in a very *piccolo* *auto*. Is there *un posto*?"], ["Ferrari", "Chi vince?", "Follow *la corsa* on the radio. Is the *rosso* one *veloce*?"], ["Olivetti", "Il nuovo lavoro", "Your first day: meet *il lavoratore* beside you, start *il computer*, *scrivere* a message."], ["Luxottica", "Dall'ottico", "Choose *gli occhiali*. For *la montagna*, or like somebody *famoso*?"]] },
 { id: "pompei", t: "Pompei", e: "Pompeii", img: "../../images/cover-pompei-mattina.jpg", b: "Una mattina agli scavi", be: "A morning at the ruins", w: "Buy tickets, follow the audio guide, lose your friend and find each other again by phone.", s: "",
   l: [["Una mattina a Pompei", "Dal fornaio", "Buy *il pane* from *il fornaio*. Which *strada* goes to the ruins?"], ["I muri parlano", "Un messaggio per te", "Read *la scritta* on *il muro* and leave *un messaggio* back."], ["Gladiatori all'anfiteatro", "Allo spettacolo", "Find your seat in *l'anfiteatro*. Which *gladiatore* will *combattere*?"], ["Il giorno del Vesuvio", "Che tempo fa?", "Before you climb *il vulcano*: is that *una nuvola* or *la cenere*?"], ["Le forme nella cenere", "Un braccio nel gesso", "A friend has an arm in *il gesso*. There was *un buco* in the street. Say which *forma* you see in it: a mammoth?"], ["Pompei ritrovata", "Due biglietti, per favore", "Buy *il biglietto* and ask what *il visitatore* can see at *lo scavo*."]] },
 { id: "ice", t: "Gli animali dell'era glaciale", e: "Ice Age Animals", img: "../../images/ig-mammut-909a3b.jpg", b: "Una giornata al museo", be: "A day at the museum", w: "Follow the guide, answer a child's questions, and describe your favourite animal.", s: "",
   l: [["Il mammut lanoso", "Che freddo!", "Get dressed for *la neve*. You need a coat with *il pelo* of *un mammut*!"], ["La tigre dai denti a sciabola", "Dal dentista", "“Apra *la bocca*!” Say which one of *i denti* hurts. Even *il gatto* waits."], ["Il bradipo gigante", "Una passeggiata nel parco", "What is in *l'albero*? Look between *le foglie*. *Un bradipo*?"], ["Il metalupo", "Che animale è?", "Describe an animal with a big *testa* that lives in *un branco*. Your friend guesses: *il lupo*!"]] }
];
/* the last lesson of a course has no short scene: the big one follows it */
C.forEach(c => { c.all = c.l; c.l = c.l.slice(0, -1); });

/* one phrase to save per scene: the short scenes in order, then the big one */
const PH = {
  pizza: [["Una pizza a portafoglio, per favore.", "A folded pizza, please."], ["Quanto costano i pomodori?", "How much are the tomatoes?"], ["Ancora un po' di basilico, per favore.", "A little more basil, please."], ["Un tavolo vicino al forno, per favore.", "A table near the oven, please."]],
  pasta: [["È vero o è una leggenda?", "Is it true, or is it a legend?"], ["Si mangia con le mani?", "Do you eat it with your hands?"], ["Quale sugo va bene con questa pasta?", "Which sauce goes well with this pasta?"], ["Mi passi il formaggio, per favore?", "Can you pass me the cheese, please?"]],
  dna: [["A che ora chiude il castello?", "What time does the castle close?"], ["Lettera per lettera, per favore.", "Letter by letter, please."], ["Mi puoi mandare la foto?", "Can you send me the photo?"], ["Mi dai la ricetta?", "Will you give me the recipe?"], ["Siete molto simili!", "You two are very alike!"]],
  crispr: [["È un virus o un batterio?", "Is it a virus or a bacterium?"], ["Che posto strano!", "What a strange place!"], ["Vorrei una copia di questa chiave.", "I'd like a copy of this key."], ["Non trovo la mia guida.", "I can't find my guide."], ["Si può riparare?", "Can it be repaired?"], ["Ho un dolore qui.", "I have a pain here."], ["Vorrei una giacca su misura.", "I'd like a made-to-measure jacket."], ["Che cosa dice la legge?", "What does the law say?"]],
  crispr2: [["Chiudi la porta, per favore!", "Close the door, please!"], ["C'è una zanzara in camera!", "There's a mosquito in the room!"], ["Quando tornano i lupi?", "When do the wolves come back?"], ["Dove siete nate?", "Where were you born? (to two women)"], ["Secondo me non è giusto.", "I don't think it's fair."]],
  marchi: [["Ci sono nocciole dentro?", "Are there hazelnuts in it?"], ["Il caffè è pronto!", "The coffee is ready!"], ["A che ora è il pranzo?", "What time is lunch?"], ["Posso guidare io?", "Can I drive?"], ["C'è posto per me?", "Is there room for me?"], ["Com'è veloce!", "It's so fast!"], ["Il mio computer non funziona.", "My computer doesn't work."], ["Dove sono i miei occhiali?", "Where are my glasses?"]],
  pompei: [["Il pane è fresco?", "Is the bread fresh?"], ["C'è un messaggio per me?", "Is there a message for me?"], ["Dov'è l'anfiteatro?", "Where is the amphitheatre?"], ["C'è una nuvola sul vulcano.", "There's a cloud over the volcano."], ["Attenzione, c'è un buco!", "Watch out, there's a hole!"], ["Due biglietti, per favore.", "Two tickets, please."]],
  ice: [["Che freddo! C'è la neve!", "It's so cold! There's snow!"], ["Mi fanno male i denti.", "My teeth hurt."], ["Che cosa c'è sull'albero?", "What's in the tree?"], ["Che testa grande!", "What a big head!"]]
};
C.forEach(c => { c.p = PH[c.id]; c.bp = c.p[c.p.length - 1]; });

/* the learner in the pictures: pizza finished and three scenes played, pasta half done */
const DONE = { pizza: 4, pasta: 2 }, by = id => C.find(c => c.id === id);
const big = id => { const c = by(id); return { big: 1, c, t: c.b, en: c.be, img: c.img, ph: c.bp, min: 7 }; };
const short = (id, i, en, img, pos) => { const c = by(id); return { c, i, t: c.l[i][1], en, img, pos, ph: c.p[i], min: 3 }; };
const YOURS = [short("pizza", 2, "Tell a friend about the queen's pizza"), short("pizza", 1, "Buy tomatoes at the market"), short("pizza", 0, "Buy a pizza in the street")];
const TOP = big("pizza");
const REC = [short("pasta", 0, "Do you believe the story?", "../../images/cover-pasta-marcopolo.jpg", "30% 50%"), short("pasta", 1, "Eat in a street in Naples", "../../images/cover-pasta-napoli.jpg"), big("pasta")];
const MORE = ["marchi", "pompei", "dna", "ice", "crispr", "crispr2"].map(big);

const mk = s => esc(s).replace(/\*([^*]+)\*/g, "<i lang=\"it\">$1</i>");
const NAV = '<div class="nav"><span>Home</span><span>Library</span><span>Discoveries</span><b>Italian</b></div>';
const CHEV = ic('<path d="m9 6 6 6-6 6"/>', 16);
const bigb = (cls, i, t, s, tag = "div", at = "") => `<${tag} class="big ${cls}" ${at}><span class="ic">${ic(I[i], 23)}</span><span class="t"><b>${t}</b><span>${s}</span></span><span class="pl">${PLAY}</span></${tag}>`;
const ph = (b, nav = 1, scr) => `<div class="ph fix"><div class="bd${scr ? " scr" : ""}">${b}</div>${nav ? NAV : ""}</div>`;
const tile = (k, i, n, l, s) => `<div class="ti ${k}"><span class="ic">${ic(I[i], 20)}</span><b>${n}</b><strong>${l}</strong><span>${s}</span></div>`;
const T3 = tile("", "words", 48, "Words", "0 mastered") + tile("g", "grammar", 2, "Grammar", "patterns") + tile("p", "phrases", 3, "Phrases", "saved");
const top = `<div class="h1">Italian<span class="lvl">A1</span></div><div class="pod"><img src="fox.svg" alt=""><div><i>Phrase of the day</i><b>Come stai?</b><span>Tap to translate</span></div></div>`;
const rec = '<div class="rec"><h4>Recently saved</h4><div><b>il fungo</b><span>mushroom</span></div><div><b>la regina</b><span>queen</span></div></div>';
const H = '<div class="h1">Italian in Action</div>';
/* the big scene: built like "Ripassa il corso", with a small photo. The same on the course page and the Italian page */
const bsc = (s, lab, sub, btn, cls = "") => `<div class="bsc ${cls}"><img src="${s.img}" alt=""><div>${lab ? `<i>${lab}</i>` : ""}<b>${s.t}</b><span>${sub}</span></div><span class="bgo">${btn}</span></div>`;

/* ---------- the Italian in Action page, which you can tap ---------- */
const sub = s => `${s.c.t}`;
const nrow = (s, k) => `<button class="nrow" data-k="${k}"><img src="${s.img}" alt="" style="object-position:${s.pos || "50% 50%"}"><span><b>${s.t}</b><span>${sub(s)}</span></span>${CHEV}</button>`;
const ALL = { top: TOP }; YOURS.forEach((s, i) => ALL["y" + i] = s); REC.forEach((s, i) => ALL["r" + i] = s); MORE.forEach((s, i) => ALL["m" + i] = s);
/* what you see after a tap on a scene, before it starts */
const sheetHTML = s => { const n = s.c.all.length, d = DONE[s.c.id] || 0, full = d >= n;
  const state = full ? "✓ You finished this course" : d ? `${d} of ${n} lessons done` : `${n} lessons, not started yet`;
  const less = s.big ? "" : `<span>Lesson ${s.i + 1}: ${s.c.l[s.i][0]}</span>`, lessDone = !s.big && d > s.i;
  const second = full || lessDone ? "" : d ? "Finish the course first" : "Do the course first";
  return `<div class="sht"><button class="shx" aria-label="Close">×</button><h4>${s.t}</h4><p>${s.en ? s.en + " · " : ""}${s.big ? 7 : 3} min</p>
    <div class="cbox"><small>From the course</small><div><img src="${s.c.img}" alt=""><span><b>${s.c.t}</b>${less}<span class="${full ? "okk" : ""}">${state}</span></span></div>${d ? `<div class="cbar"><i style="width:${100 * d / n}%"></i></div>` : ""}</div>
    ${d ? "" : '<p class="why">This scene uses words from that course. It is easier if you do the course first, but you can also start now.</p>'}
    <button class="vb go1">Azione!</button>${second ? `<button class="vb gh go2">${second}</button>` : ""}</div>`; };
const openSheet = (p, h) => { $$(".shade", p).forEach(x => x.remove()); const s = el(`<div class="shade">${h}</div>`); p.append(s); const x = () => s.remove(); $(".shx", s).onclick = x; s.onclick = e => { if (e.target === s) x(); }; wireList(p, s);
  const say = (b, t) => { if (!b) return; const o = b.textContent; b.onclick = () => { b.textContent = t; setTimeout(() => b.textContent = o, 1700); }; };
  say($(".go1", s), "Not built yet"); say($(".go2", s), "Opens the course page"); };
const wireList = (p, r) => $$("[data-k]", r).forEach(b => b.onclick = () => (h => h && (openSheet(p, h), 1))(b.dataset.k === "all" ? allHTML() : b.dataset.k === "recm" ? recSheet() : b.dataset.k === "allc" ? coursesSheet() : /^co-/.test(b.dataset.k) ? courseSheet(by(b.dataset.k.slice(3))) : 0) || openScene(p, ALL[b.dataset.k]));
const isDone = c => (DONE[c.id] || 0) >= c.all.length;
const fromLine = s => `<div class="frm"><img src="${s.c.img}" alt=""><span>From <b>${s.c.t}</b>${s.big ? "" : `, lesson ${s.i + 1}`} · ${s.min} min</span>${isDone(s.c) ? "<i>✓ Finished</i>" : `<i class="nf">${DONE[s.c.id] || 0} of ${s.c.all.length} lessons</i>`}</div>`;
/* a scene from a finished course starts at once. The other scenes first show their card */
const openScene = (p, s) => {
  if (isDone(s.c)) return playScene(p, s);
  openSheet(p, sheetHTML(s)); $(".go1", p).onclick = () => playScene(p, s); };
const playScene = (p, s) => {
  $$(".shade,.scin", p).forEach(x => x.remove()); const o = el('<div class="scin"></div>'); p.append(o); let run = null;
  if (s === TOP || (s.big && s.c === TOP.c)) run = new Lesson(o, { img: "../../images/pizza-da-michele.jpg", place: "", steps: BIG, from: fromLine(s), won: () => count(s) });
  else if (s.c === TOP.c && s.i === 2) run = new Mini(o, { ...MINI, start: null, from: fromLine(s), won: () => count(s) });
  else o.append(el(`<div class="ph pp"><div class="top"><span class="x">×</span><div class="bar"><i style="width:3%"></i></div></div><div class="talk">${fromLine(s)}<h4 class="nyt" lang="it">${s.t}</h4><p class="nyp">The first exercise comes here. I have not written this scene yet.</p><button class="vb cntp">Pretend I played it</button></div></div>`));
  const cp = $(".cntp", o); if (cp) cp.onclick = () => count(s);
  const x = $(".top .x", o); x.removeAttribute("aria-hidden"); x.setAttribute("role", "button"); x.setAttribute("tabindex", "0"); x.setAttribute("aria-label", "Close");
  const shut = e => { e.stopPropagation(); if (run) { run.tok++; if (ACTIVE === run) ACTIVE = null; } if (SS) SS.cancel(); o.remove(); };
  x.addEventListener("click", shut, true); x.onkeydown = e => { if (e.key === "Enter") shut(e); }; };
/* ---------- three versions of the Italian in Action page, and its place on Home ---------- */
C.forEach(c => { c.l.forEach((x, i) => { ALL[`c-${c.id}-${i}`] = short(c.id, i, ""); }); ALL[`c-${c.id}-b`] = big(c.id); });
const PBTN = `<i class="rp">${PLAY}</i>`;
REC.concat(YOURS, [TOP]).forEach(s => { ALL[`c-${s.c.id}-${s.big ? "b" : s.i}`] = s; });
const MEN = { pizza: ["In line for pizza", "At the market", "Green, white, red"], pasta: ["True or legend?", "Do you eat it with your hands?", "In the pasta shop"], dna: ["A visit to the castle", "How do you spell it?", "The right photo", "The secret recipe"], crispr: ["At the doctor's", "A strange place", "A copy of the key", "A guided tour", "Can it be repaired?", "At the pharmacy", "At the tailor's"], crispr2: ["A day on the farm", "A mosquito in the room", "In the nature park", "The new neighbours"], marchi: ["At breakfast", "The first coffee", "The lunch break", "Renting a Vespa", "Is there room?", "Who's winning?", "The new job"], pompei: ["At the baker's", "A message for you", "At the show", "What's the weather like?", "An arm in plaster"], ice: ["It's so cold!", "At the dentist's", "A walk in the park"] };
const MIM = { "pizza-0": "../../images/cover-pizza-portafoglio.jpg", "pizza-1": "../../images/cover-pizza-pomodoro.jpg", "pizza-2": "../../images/cover-pizza-margherita.jpg", "pasta-0": "../../images/cover-pasta-marcopolo.jpg", "pasta-1": "../../images/cover-pasta-napoli.jpg", "dna-0": "../../images/cover-dna-castello.jpg", "dna-3": "../../images/cover-dna-ricetta.jpg", "marchi-3": "../../images/ph-vespa2.jpg", "crispr2-0": "../../images/ph-piglet.jpg", "crispr2-1": "../../images/ph-mosquito.jpg", "crispr2-2": "../../images/ch-lupo.jpg", "marchi-0": "../../images/cover-marchi-nutella.jpg", "marchi-1": "../../images/cover-marchi-moka.jpg", "marchi-4": "../../images/ph-fiat2.jpg", "marchi-5": "../../images/ph-ferrari.jpg", "marchi-6": "../../images/cover-marchi-olivetti.jpg", "pompei-0": "../../images/mk-pane.jpg", "ice-0": "../../images/ig-pelo-2f0d65.jpg" };
C.forEach(c => c.l.forEach((x, i) => { const s = ALL[`c-${c.id}-${i}`]; s.en = MEN[c.id][i]; s.own = MIM[`${c.id}-${i}`]; s.img = s.own || s.img || c.img; }));
const TOPICS = [
  ["Mangiare e bere", "Eating and drinking", '<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6"/><path d="M17 21v-7h-2.500V8c0-3 1-5 2.500-5z"/>', "pizza-0 pizza-2 pizza-b pasta-1 marchi-0 marchi-1", "restaurant ristorante bar menu order waiter food eat drink hungry"],
  ["Negozi e servizi", "Shops and services", '<path d="M5 8h14l1 13H4z"/><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>', "pizza-1 pasta-2 crispr-2 crispr-4 crispr-6 marchi-2 pompei-0", "shop buy pay price money clothes repair bread"],
  ["In viaggio", "Travel", '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 5v3M9 8v12M15 8v12"/>', "crispr2-1 marchi-3 marchi-4 marchi-b", "hotel car scooter rent drive trip holiday"],
  ["Musei e visite", "Museums and sights", '<path d="M3.500 9 12 4l8.500 5zM5 20h14M4 17h16M7 9v8M12 9v8M17 9v8"/>', "dna-0 crispr-3 pompei-2 pompei-b ice-b", "museum ticket tickets guide tour gladiators theatre ruins"],
  ["Amici e famiglia", "Friends and family", '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M16 5.300a3.400 3.400 0 0 1 0 6.400M18.500 14.600c2 .9 3 2.700 3 5.400"/>', "pasta-0 pasta-b dna-3 dna-b crispr-1 crispr2-3", "friend friends family dinner lunch grandmother neighbour"],
  ["Salute", "Health", '<path d="M12 20.500S3.500 15.500 3.500 9.300A4.500 4.500 0 0 1 12 7.200a4.500 4.500 0 0 1 8.500 2.100c0 6.200-8.500 11.200-8.500 11.200z"/><path d="M12 10v5M9.500 12.500h5"/>', "crispr-0 crispr-5 pompei-4 ice-1", "doctor dentist pharmacy pain ill sick medicine hospital"],
  ["Telefono e messaggi", "Phone and messages", '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>', "dna-1 dna-2 pompei-1", "phone call text message spell photo write"],
  ["Tempo e natura", "Weather and nature", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', "crispr2-0 crispr2-2 pompei-3 ice-0 ice-2", "weather rain snow cold sun animal animals park farm"],
  ["Lavoro e notizie", "Work and news", '<rect x="3.500" y="8" width="17" height="12" rx="2"/><path d="M9 8V5.500h6V8M3.500 13h17"/>', "crispr-b crispr2-b marchi-5 marchi-6", "work job office radio interview opinion news sport race"]
].map(([it, en, d, k, kw], i) => ({ i, it, en, d, kw, L: k.split(" ").map(x => ALL["c-" + x]) }));
TOPICS.forEach(t => t.L.forEach(s => { s.top = t; }));
const kof = s => `c-${s.c.id}-${s.big ? "b" : s.i}`;
const ORD = ["pizza", "pasta", "marchi", "pompei", "dna", "ice", "crispr", "crispr2"].map(by);
const scenesOf = c => c.l.map((x, i) => ALL[`c-${c.id}-${i}`]).concat(ALL[`c-${c.id}-b`]);
/* what the learner in the phone has played: the first n scenes, course by course */
const ST = { pl: new Set(), an: "" };
const setN = n => { ST.pl.clear(); Object.keys(DONE).forEach(k => delete DONE[k]); let left = n, prev = true;
  ORD.forEach(c => { const L = scenesOf(c), t = Math.min(left, L.length); left -= t; L.slice(0, t).forEach(s => ST.pl.add(kof(s))); const d = t >= L.length - 1 ? L.length : t ? Math.min(L.length, t + 2) : prev ? 2 : 0; prev = t >= L.length - 1; if (d) DONE[c.id] = d; });
  ST.an = n >= 20 ? "wolf" : ""; };
const isPl = s => ST.pl.has(kof(s)), third = c => (DONE[c.id] || 0) * 3 >= c.all.length;
const played = c => scenesOf(c).filter(isPl).length;
/* recommended: every scene you have not played, from courses that are at least one third done */
const recAll = () => { const a = ORD.filter(third).flatMap(scenesOf).filter(s => !isPl(s)), full = s => isDone(s.c), did = s => !s.big && s.i < DONE[s.c.id];
  return [...a.filter(s => s.big && full(s)), ...a.filter(did), ...a.filter(s => s.big && !full(s)), ...a.filter(s => !s.big && !did(s))]; };
const crow = c => { const n = c.all.length, p = played(c); return `<button class="crw" data-k="co-${c.id}"><img src="${c.img}" alt=""><span><b>${c.t}</b><span>${p ? `${p} of ${n} played` : `${n} scenes`}</span></span>${CHEV}</button>`; };
const courseSheet = c => `<div class="sht"><button class="shx" aria-label="Close">×</button><h4>${c.t}</h4><p>${played(c) ? `${played(c)} of ${c.all.length} played` : `${c.all.length} scenes`}</p>${scenesOf(c).map(s => `<button class="nrow noimg" data-k="${kof(s)}"><i class="${isPl(s) ? "" : "nt"}">${isPl(s) ? "✓" : ""}</i><span><b>${s.t}</b><span>${s.big ? "The big scene · 7 min" : "3 min"}</span></span>${CHEV}</button>`).join("")}</div>`;
const srow = s => `<button class="nrow" data-k="${kof(s)}"><img src="${s.img || s.c.img}" alt="" style="object-position:${s.pos || "50% 50%"}"><span><b>${s.t}</b><span>${sub(s)} · ${s.min} min</span></span>${CHEV}</button>`;
const topRow = s => `<button class="tr1" data-k="${kof(s)}"><img src="${s.img || s.c.img}" alt=""><span><b>${s.t}</b><span>${sub(s)} · ${s.min} min</span></span>${PBTN}</button>`;
const recSheet = () => `<div class="sht"><button class="shx" aria-label="Close">×</button><h4>Recommended scenes</h4>${recAll().map(srow).join("")}</div>`;

/* the reward: every 10 scenes, in turn a streak freeze and an animal */
const SNOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + [0, 60, 120].map(a => `<path transform="rotate(${a} 12 12)" d="M12 2.6v18.8M9.4 4.6 12 7.2l2.6-2.6M9.4 19.4l2.6-2.6 2.6 2.6"/>`).join("") + "</svg>";
const PAW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="6" cy="11" rx="2" ry="2.6"/><ellipse cx="9.7" cy="6.6" rx="2" ry="2.7"/><ellipse cx="14.3" cy="6.6" rx="2" ry="2.7"/><ellipse cx="18" cy="11" rx="2" ry="2.6"/><path d="M12 11.4c-2.6 0-5.2 3.1-5.2 5.4 0 1.7 1.2 2.6 2.6 2.6 1 0 1.700-.5 2.600-.5s1.600.5 2.600.5c1.400 0 2.600-.9 2.600-2.600 0-2.300-2.600-5.400-5.200-5.400z"/></svg>';
const isFr = n => n % 20 === 10, rwIc = n => `<i class="ri ${isFr(n) ? "fz" : "an"}">${isFr(n) ? SNOW : PAW}</i>`, rwT = n => isFr(n) ? "a streak freeze" : "a new animal";
const me = () => `<img src="../../images/animals/${ST.an}.svg" alt="">`, FOX1 = '<img src="fox.svg" alt="">';
const yours = () => { const n = ST.pl.size, k = n % 10, to = n - k + 10, left = 10 - k;
  return `<button class="ys" data-k="all"><span class="ys1"><span class="ysa">${ST.an ? me() : FOX1}</span><b>${n}</b><span class="yst">${n === 1 ? "scene" : "scenes"}<br>played</span>${CHEV}</span>
    <span class="ysd" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<i class="${i < k ? "on" : ""}">${i < k ? "✓" : ""}</i>`).join("")}${rwIc(to)}</span>
    <span class="ysl"><b>${left} more ${left === 1 ? "scene" : "scenes"}</b> for ${rwT(to)}!</span></button>`; };
const allHTML = () => { const n = ST.pl.size, L = ORD.flatMap(scenesOf).filter(isPl).reverse();
  return `<div class="sht"><button class="shx" aria-label="Close">×</button><h4>Your scenes</h4><p>${n} played</p><div class="lad">${[10, 20, 30, 40].map(x => `<span class="${n >= x ? "on" : ""}">${rwIc(x)}<b>${x}</b><small>${n >= x ? "✓ Won" : isFr(x) ? "Freeze" : "Animal"}</small></span>`).join("")}</div>${L.map(s => `<button class="nrow noimg" data-k="${kof(s)}"><i>✓</i><span><b>${s.t}</b><span>${sub(s)}</span></span>${CHEV}</button>`).join("")}</div>`; };
const tset = t => { const o = s => isPl(s) ? 2 : third(s.c) ? 0 : 1; return [...t.L].sort((a, b) => o(a) - o(b)); }, tnew = t => t.L.filter(s => !isPl(s)).length;
const tcnt = t => tnew(t) ? `${tnew(t)} new` : "✓ All played";
/* no fitting photo yet: the drawing of the topic */
const pic = s => s.big || s.own ? `<img src="${s.img}" alt="">` : `<i class="tpi">${ic(s.top.d, 24)}</i>`;
const brow = s => `<button class="nrow brow" data-k="${kof(s)}">${pic(s)}<span><b lang="it">${s.t}</b><span>${s.en} · ${s.min}&nbsp;min</span></span>${isPl(s) ? '<i class="bdone">✓</i>' : CHEV}</button>`;
/* three ways to browse the new scenes by topic */
const BW = {
  tiles: () => `<div class="bwt">${TOPICS.map(t => `<button data-t="${t.i}"><i>${ic(t.d, 25)}</i><b lang="it">${t.it}</b><span>${t.en}</span><small>${tcnt(t)}</small></button>`).join("")}</div>`,
  chips: (n = 0) => `<div class="bwc">${TOPICS.map(t => `<button data-c="${t.i}" aria-pressed="${t.i === n}">${ic(t.d, 19)}${t.en}</button>`).join("")}</div><div class="bwl">${tset(TOPICS[n]).map(brow).join("")}</div>`,
  rows: () => TOPICS.map(t => `<div class="bwr"><button class="bwh" data-t="${t.i}"><b>${t.en}</b><span>${tcnt(t)}${CHEV}</span></button><div class="bws">${tset(t).map(s => `<button data-k="${kof(s)}"><span class="bwi">${pic(s)}${isPl(s) ? '<i class="bk">✓</i>' : ""}</span><b lang="it">${s.t}</b><small>${s.en}</small></button>`).join("")}</div></div>`).join("")
};
const topicPage = t => `<div class="tpg"><div class="tph"><button class="tpb" aria-label="Back">${ic('<path d="m15 5-7 7 7 7"/>', 24)}</button><i>${ic(t.d, 25)}</i><div><b lang="it">${t.it}</b><span>${t.en}</span></div></div><div class="tpl"><div class="pan">${tset(t).map(brow).join("")}</div></div></div>`;
const pageA = (v = "tiles") => { const R = recAll();
  return `${H}${yours()}${R.length ? `<div class="pan rb"><h4>Recommended scenes${R.length > 4 ? `<button data-k="recm">More${CHEV}</button>` : ""}</h4>${topRow(R[0])}${R.slice(1, 4).map(srow).join("")}</div>` : ""}<div class="nws"><h4>New scenes</h4>${BW[v]()}</div>`; };
const wireT = (p, r) => { wireList(p, r);
  $$("[data-t]", r).forEach(b => b.onclick = () => { const n = el(topicPage(TOPICS[b.dataset.t])); p.append(n); $(".tpb", n).onclick = () => n.remove(); wireList(p, n); });
  $$("[data-c]", r).forEach(b => b.onclick = () => { const w = $(".nws", r), x = $(".bwc", w).scrollLeft; w.innerHTML = "<h4>New scenes</h4>" + BW.chips(+b.dataset.c); $(".bwc", w).scrollLeft = x; wireT(p, w.parentNode); }); };
setN(3);
const P1 = el(ph(pageA(), 1, 1)); $("#pageOpts").append(P1);
const OPTS = [];
const redraw = pop => { $$(".shade,.scin,.rwd,.tpg", P1).forEach(x => x.remove()); OPTS.forEach(f => f()); const b = $(".bd", P1); b.innerHTML = pageA(); b.scrollTop = 0; wireT(P1, P1); if (pop) { const d = $$(".ysd .on", P1).pop(); if (d) d.classList.add("pop"); $(".ys1 b", P1).classList.add("pop"); } };
/* a scene counts once. The tenth one gives the reward */
const count = s => { const sc = $(".scin"), host = sc ? sc.closest(".ph.fix") : P1; $$(".scin").forEach(x => x.remove()); const was = isPl(s); ST.pl.add(kof(s)); const n = ST.pl.size, win = !was && n % 10 === 0; redraw(!was); chips(); if (win) reward(n, host); };
const reward = (n, host = P1) => { const fr = isFr(n), A = (n % 40 === 20 ? ["pug", "wolf", "elephant"] : ["tiger", "jaguar", "rhino"]), o = el(`<div class="rwd" role="dialog" aria-label="Reward"><small>${n} scenes played</small><h4 lang="it">Complimenti!</h4>${fr ? `<span class="rbig">${SNOW}</span><b>You won a streak freeze</b><p>Miss a day? Your streak stays.</p>` : `<b>You won a new animal</b><p>Choose one.</p><div class="rch">${A.map(a => `<button data-a="${a}" aria-pressed="false"><img src="../../images/animals/${a}.svg" alt=""><span>${a[0].toUpperCase() + a.slice(1)}</span></button>`).join("")}</div>`}<button class="vb rok"${fr ? "" : " disabled"}>${fr ? "Great!" : "This one!"}</button></div>`);
  host.append(o); confetti({ r: o }); let a = ""; $$("[data-a]", o).forEach(b => b.onclick = () => { a = b.dataset.a; $$("[data-a]", o).forEach(x => x.setAttribute("aria-pressed", x === b)); $(".rok", o).disabled = false; }); $(".rok", o).onclick = () => { if (a) ST.an = a; o.remove(); redraw(); }; };
const CH = [["3 scenes", 3], ["9 scenes", 9], ["Win the freeze", 9, 10], ["19 scenes", 19], ["Win the animal", 19, 20], ["All 44", 44]];
const chips = cur => $$("#rchips button").forEach((b, i) => b.setAttribute("aria-pressed", i === cur));
const winNow = () => count(recAll()[0] || ORD.flatMap(scenesOf).find(s => !isPl(s)));
$("#rchips").innerHTML = CH.map(x => `<button aria-pressed="false">${x[0]}</button>`).join("");
$$("#rchips button").forEach((b, i) => b.onclick = () => { setN(CH[i][1]); redraw(); if (CH[i][2]) winNow(); chips(i); });
wireT(P1, P1); chips(0);
[["A · Topic tiles", 1, "The page stays short, also with 200 scenes. Tap a topic and you get a list with only those scenes.", "tiles"], ["B · Topic buttons", 0, "Push the buttons sideways and tap one. The list below changes, and you stay on the same page.", "chips"], ["C · A row per topic", 0, "You see photos of the scenes at once and push them sideways. The page gets long.", "rows"]].forEach(([t, f, d, v]) => {
  const n = el(`<div class="opt o3"><div class="oh"><h3>${t}</h3>${f ? '<span class="pick">My favourite</span>' : ""}</div><p class="ot">${d}</p>${ph(pageA(v), 1, 1)}</div>`), q = $(".ph", n), bd = $(".bd", q);
  const at = () => { bd.scrollTop = $(".nws", q).offsetTop - bd.offsetTop - 14; };
  $("#topicOpts").append(n); wireT(q, q); at(); OPTS.push(() => { const y = bd.scrollTop; $$(".shade,.scin,.tpg", q).forEach(x => x.remove()); bd.innerHTML = pageA(v); wireT(q, q); bd.scrollTop = y; }); });

/* ---------- the search bar in the Library: courses and scenes ---------- */
const CTOP = { pizza: "Culture & Cuisine", pasta: "Culture & Cuisine", marchi: "Business", pompei: "History", dna: "Science & Technology", ice: "Nature", crispr: "Science & Technology", crispr2: "Science & Technology" };
const wds = (...x) => norm(x.join(" ").replace(/'/g, " ")).split(" ");
const IDX = [...ORD.map(c => ({ c, f: [[3, wds(c.t, c.e)], [1.500, wds(CTOP[c.id], ...c.all.map(l => l[0]))]] })), ...ORD.flatMap(scenesOf).map(s => ({ s, f: [[3, wds(s.t, s.en)], [1.800, wds(s.c.t, s.c.e)], [1.500, wds(s.big ? s.c.w : s.c.l[s.i][2])], [1, wds(s.top.it, s.top.en, s.top.kw)]] }))];
const find = q => { const T = norm(q.replace(/'/g, " ")).split(" ").filter(x => x.length > 1); if (!T.length) return null;
  const hit = (w, t) => w === t ? 1 : w.startsWith(t) || (t.length > 4 && w.startsWith(t.slice(0, -1))) ? .8 : 0;
  const R = IDX.map(x => { let n = 0; for (const t of T) { const b = Math.max(...x.f.map(([k, W]) => k * Math.max(...W.map(w => hit(w, t))))); if (!b) return null; n += b; } return { ...x, n }; }).filter(Boolean).sort((a, b) => b.n - a.n);
  return { C: R.filter(x => x.c).slice(0, 3), S: R.filter(x => x.s) }; };
const LTOP = [["Luoghi e viaggi", "Places & Travel", "../../images/cover-dna-castello.jpg"], ["Storia", "History", "../../images/cover-pompei-mattina.jpg"], ["Scienza e tecnologia", "Science & Technology", "../../images/cover-crispr-forbici.jpg"], ["Economia e impresa", "Business", "../../images/cover-marchi-olivetti.jpg"], ["Cultura e cucina", "Culture & Cuisine", "../../images/pizza-da-michele.jpg"], ["Natura", "Nature", "../../images/ig-mammut-909a3b.jpg"]];
const LNAV = '<div class="nav"><span>Home</span><b>Library</b><span>Discoveries</span><span>Italian</span></div>';
{ const L = el(`<div class="ph fix"><div class="bd scr"><label class="lsb">${ic('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>', 21)}<input type="search" placeholder="Search a topic, e.g. gladiators" aria-label="Search the courses and scenes" autocomplete="off"></label><div class="lres" aria-live="polite"></div><div class="lgr">${LTOP.map(x => `<div><img src="${x[2]}" alt=""><b lang="it">${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div></div>${LNAV}</div>`), inp = $("input", L), out = $(".lres", L);
  $("#libPhone").append(L); let all = false;
  const show = () => { const r = find(inp.value); $(".lgr", L).hidden = !!r; $$("#lchips button").forEach(b => b.setAttribute("aria-pressed", b.textContent === inp.value));
    if (!r) { out.innerHTML = ""; return; }
    const S = all ? r.S : r.S.slice(0, 3);
    out.innerHTML = !r.C.length && !r.S.length ? `<p class="lno">Nothing about “${esc(inp.value.trim())}” yet. Try another word.</p>` :
      (r.C.length ? `<h5>Courses</h5><div class="lcs">${r.C.map(x => `<button class="lc"><img src="${x.c.img}" alt=""><span><b lang="it">${x.c.t}</b><span>${x.c.e.split(/: | — /)[0]} · ${CTOP[x.c.id]}</span></span><em>Course</em></button>`).join("")}</div>` : "") +
      (S.length ? `<h5>Scenes</h5><div class="lss">${S.map(x => `<button class="ls" data-k="${kof(x.s)}"><i>${ic(I.ciak, 24)}</i><span><b lang="it">${x.s.t}</b><span>${x.s.en} · ${x.s.min}&nbsp;min</span></span><em>Scene</em></button>`).join("")}</div>${r.S.length > S.length ? `<button class="lmore">Show all ${r.S.length} scenes</button>` : ""}` : "");
    wireList(L, out); $$(".lc", out).forEach(b => b.onclick = () => { const e = $("em", b); e.textContent = "Opens the course"; setTimeout(() => { e.textContent = "Course"; }, 1600); });
    const m = $(".lmore", out); if (m) m.onclick = () => { all = true; show(); }; };
  inp.oninput = () => { all = false; show(); };
  $("#lchips").innerHTML = ["pizza", "doctor", "coffee", "gladiators", "family"].map(x => `<button aria-pressed="false">${x}</button>`).join("");
  $$("#lchips button").forEach(b => b.onclick = () => { inp.value = b.textContent; all = false; show(); });
  OPTS.push(() => $$(".shade,.scin", L).forEach(x => x.remove())); inp.value = "pizza"; show(); }
/* Home, as it is in the app now, with one new part */
const HNAV = '<div class="nav"><b>Home</b><span>Library</span><span>Discoveries</span><span>Italian</span></div>';
const homeTop = `<div class="hmt"><span>🔥 4</span></div><div class="ll"><img src="fox.svg" alt=""><span lang="it">Dove eravamo?</span></div><div class="nx"><img src="../../images/cover-pasta-napoli.jpg" alt=""><span><b>Perché tante forme?</b><span>Why so many shapes?</span><em><i style="width:58%"></i></em></span>${PBTN}</div>`;
const trend = `<div class="hrow"><b>Trending</b><span class="o">All</span></div><div class="trl">${[["../../images/cover-pompei-mattina.jpg", "Pompei"], ["../../images/cover-crispr-forbici.jpg", "CRISPR"], ["../../images/cover-dna-castello.jpg", "DNA"]].map(x => `<div><img src="${x[0]}" alt=""><b>${x[1]}</b></div>`).join("")}</div>`;
const actb = `<button class="big act"><img src="${TOP.img}" alt=""><span class="t"><b>Italian in Action</b><span>Play your next scene</span></span><span class="pl">${PLAY}</span></button>`;
const prac = `<div class="hrow"><b>Practise Italian</b></div>${actb}${bigb("", "review", "Review", "7 to review")}<div class="tiles">${T3}</div>`;
$("#homeOpts").innerHTML = `<div class="opt o3"><div class="hold">${ph(homeTop + trend + prac, 0, 1).replace(/<\/div>$/, HNAV + "</div>")}</div></div>`;
{ const b = $("#homeOpts .act"); b.onclick = () => $("#page").scrollIntoView(); const s = b.closest(".bd"); s.scrollTop = s.scrollHeight; }

const coursesSheet = () => `<div class="sht"><button class="shx" aria-label="Close">×</button><h4>All scenes</h4>${ORD.map(crow).join("")}</div>`;
{
  $("#before").innerHTML = [["Course half done", REC[2], "You can start now, or finish the course first."], ["Course not started", MORE[0], "The course gets its own button, with one line that says why."]].map(([t, s, d]) => `<div class="opt o3"><div class="oh"><h3>${t}</h3></div><p class="ot">${d}</p><div class="ph fix still"><div class="bd">${pageA()}</div>${NAV}<div class="shade">${sheetHTML(s)}</div></div></div>`).join("");
  $$("#before .ph button:not(.psv)").forEach(b => { b.tabIndex = -1; });
  const n = el('<div class="opt o3"><div class="oh"><h3>Course finished</h3></div><p class="ot">No card. The scene opens straight away, and one small line on its first page says which course it is from.</p><div class="live1"></div></div>');
  $("#before").prepend(n); new Lesson($(".live1", n), { img: "../../images/pizza-da-michele.jpg", place: "", steps: BIG, from: fromLine(TOP) }); }

/* ---------- options that are still open ---------- */
const O = {
  tab: { name: "On the Italian page", o: [
    ["Its own card", 0, "The three tiles stay as they are. Under them stands the scene that is recommended for you, in the same card as on the course page. “See all” opens the Italian in Action page.", ph(top + bigb("", "review", "Practise", "11 to review") + `<div class="tiles">${T3}</div><div class="hrow"><b>Italian in Action</b><span>See all${CHEV}</span></div>` + bsc(TOP, "", "Recommended for you", "Azione!") + rec)],
  ] },
};


$$("[data-g]").forEach(box => { const g = box.dataset.g; O[g].o.forEach((o, i) => {
  const n = el(`<div class="opt o3"><div class="oh"><h3>${o[0]}</h3>${o[1] ? '<span class="pick">My favourite</span>' : ""}</div><p class="ot">${o[2]}</p><div class="hold">${o[3]}</div></div>`);
  box.append(n); }); });

/* the course page, as it is now, with the new card */
const LEN = ["Street pizza in old Naples", "The tomato comes from America", "A pizza for the queen?", "Let's make a pizza"];
const course = (d, cardx) => ph(`<div class="chd"><small>Cultura · 4 lezioni</small><b>La pizza</b><span>The story of pizza</span></div>${C[0].all.map((l, i) => `<div class="lr"><i class="${i < d ? "ok" : ""}">${i < d ? "✓" : i + 1}</i><span><b>${l[0]}</b><span>${LEN[i]}</span></span></div>`).join("")}${cardx}`, 0);
$("#courseCards").innerHTML = [
  ["Course half done", "Always open, but the card says when it works best.", 2, bsc(TOP, "Italian in Action", "Best after all 4 lessons", "Azione!", "soft")],
  ["Course finished", "Now it stands out, like “Ripassa il corso” does today.", 4, bsc(TOP, "Italian in Action", TOP.en + " · 7 min", "Azione!")],
  ["Scene played", "A ✓ and no score. You can always play it again.", 4, bsc(TOP, "✓ Done", TOP.en, "Again", "soft dn")]
].map(([t, d, n, c]) => `<div class="opt o3"><div class="oh"><h3>${t}</h3></div><p class="ot">${d}</p>${course(n, c)}</div>`).join("");

/* ---------- the two playable examples ---------- */
new Mini($("#heroPhone"), MINI);
new Lesson($("#bigPhone"), { img: "../../images/pizza-da-michele.jpg", place: "", steps: BIG, from: fromLine(TOP) });

/* ---------- the list of exercise formats: tap one and it opens in the phone ---------- */
const FL = [
  ["From your lessons, one step harder", [
    ["Match by ear", "Hear a word, tap what it means.", "Harder: you don't see the Italian. One word comes from an earlier lesson.", "L", "m", F.match([["la pizza", "pizza"], ["il venditore", "the seller"], ["il portafoglio", "the wallet"], ["la strada", "the street"], ["il forno", "the oven"]]), "Duolingo"],
    ["Put in order", "Build the sentence from words.", "Harder: three words don't belong in it.", "R", "mb", F.order("La Margherita ha i colori della bandiera.", "The Margherita has the colours of the flag.", ["hanno", "le", "del"]), ""],
    ["Write the missing word", "Type the word that is missing.", "You always do two other exercises with that word first. Harder: no words to choose from.", "W", "mb", [F.match([["il forno", "the oven"], ["la pala", "the peel"], ["il pizzaiolo", "the pizza maker"]]), F.order("Il forno è molto caldo.", "The oven is very hot.", ["molta", "la", "sono"]), F.gap("Il pizzaiolo mette la pizza nel", "forno", ".", "The pizza maker puts the pizza in the oven.")], "Duolingo"],
    ["Listen and choose", "Which sentence do you hear?", "Harder: whole sentences that sound alike.", "L", "m", F.choose("Sono tredici euro.", "That's thirteen euros.", ["Sono tre euro.", "Sono tredici euro.", "Sono trenta euro."], "venditore"), ""],
    ["Find the mistake", "Tap the wrong word.", "Harder: you also write the right one.", "RW", "m", F.fix("Il pomodoro è rossa.", 3, "rosso", "The tomato is red."), ""],
    ["Say it without the text", "Listen, then say it back.", "Harder: the text disappears before you speak.", "LS", "mb", F.repeat("La regina ama la pizza.", "The queen loves pizza.", "giulia"), "Busuu"]]],
  ["The ones you picked", [
    ["Answer the waiter", "Say one of the answers, or tap it.", "He reacts to what you say.", "LS", "mb", E.prenotato, ""],
    ["Quick answers", "Four people say something. What do you say back?", "Now three answers each. If you wait, they say it again.", "LS", "mb", E.botta, ""],
    ["The waiter gets it wrong", "Hear his mistake, tap it, and tell him.", "Your order now stands under the question. You make the sentence yourself.", "LSW", "mb", E.sbaglia, ""],
    ["Read the menu", "Find the fox's pizza and order it.", "The menu now stands under the fox's chat.", "RS", "b", E.menu, ""],
    ["The next table", "Listen to two people. Whose pizza is it?", "Sound first. The text appears when you have the answer.", "L", "mb", E.tavolo, "DuoRadio"],
    ["The grandmother's message", "Listen and take the right things.", "One of them is a trap: she already has it.", "L", "mb", E.spesa, ""],
    ["Send a message", "Write back to a friend.", "Now you type it yourself. The ticks show what to say.", "W", "mb", FMSG, ""],
    ["What do you think?", "Choose your opinion and say it.", "There is no wrong answer.", "S", "b", E.tua, ""]]],
  ["New, and I would add them", [
    ["Write what you hear", "Listen and type the whole sentence.", "After a mistake you see which word is missing.", "LW", "mb", F.dict("La pizza è pronta in un minuto.", "The pizza is ready in a minute.", "venditore"), "Duolingo"],
    ["Say it in Italian", "You see English. You say it in Italian.", "You think of the sentence before you hear it.", "S", "mb", F.say("A table near the oven, please.", "Un tavolo vicino al forno, per favore.", { alts: ["Vorrei un tavolo vicino al forno, per favore."], who: "cameriere", re: ["Certo! Venite con me.", "Of course! Come with me."] }), "Pimsleur"],
    ["Answer in your own words", "Somebody asks. You answer.", "There are no answers to choose from.", "LS", "mb", F.answer("giulia", "Perché si chiama Margherita?", "Why is it called Margherita?", { it: "È il nome della regina.", en: "It's the queen's name.", has: [/regina/], help: "Who is Margherita in the story?", re: ["Ah, che bella storia!", "Oh, what a lovely story!"] }), "Duolingo"],
    ["How much is it?", "Listen and write the price.", "Prices with commas are hard to hear, and you need them in every shop.", "LW", "mb", F.price("I pomodori costano due euro e ottanta.", "The tomatoes cost two euros eighty.", 2.8, "venditore"), ""],
    ["The fox wants something", "Write the missing word for the fox.", "Here sits the grammar step of each learner.", "W", "mb", p => F.gram(G[0])(p), ""]]]
];
const TG = { L: "Listen", S: "Speak", W: "Write", R: "Read" };
{ const box = $("#flist"), pb = $("#fphone"), narrow = matchMedia("(max-width:1020px)"); let cur = null, n = 0;
  const open = (b, x, go) => { $$(".fr", box).forEach(y => y.setAttribute("aria-pressed", y === b)); if (ACTIVE && pb.contains(ACTIVE.r)) { if (SS) SS.cancel(); ACTIVE.tok++; ACTIVE = null; } pb.innerHTML = ""; cur = b; put(); const m = new Mini(pb, { img: "fox.svg", place: "", steps: [].concat(x[5]) }); if (go) setTimeout(() => { if (m.r.isConnected) m.play(); }, 0); };
  const put = () => { if (narrow.matches) cur.after(pb); else $("#fcol").append(pb); }; narrow.onchange = put;
  FL.forEach(([t, L]) => { box.append(el(`<h3>${t}</h3>`)); L.forEach(x => { n++; const b = el(`<button class="fr" aria-pressed="false"><span class="nr">${n}</span><span class="fx"><b>${x[0]}</b><span>${x[1]}</span><small>${x[2]}${x[6] ? ` <em>Idea: ${x[6]}.</em>` : ""}</small></span><span class="tgs">${[...x[3]].map(k => `<i class="t${k}">${TG[k]}</i>`).join("")}<u>${x[4] === "mb" ? "Both" : x[4] === "m" ? "Miniscene" : "Big scene"}</u></span></button>`); b.onclick = () => open(b, x, 1); box.append(b); if (n === 1) open(b, x); }); });
  $("#fcount").textContent = n; }

/* ---------- how words come back ---------- */
const MIX = [
  ["After your very first lesson", "Nothing to repeat yet, so everything is from today.", [
    ["Match by ear", "la pizza, il venditore, il portafoglio, la strada", "Today"], ["Answer in your own words", "Che pizza prendi?", "Today"], ["Put in order", "Il venditore piega la pizza in quattro.", "Today"], ["Write the missing word", "Il ___ vende la pizza per strada.", "Today"], ["Write what you hear", "La strada è piena di gente.", "Today"], ["The fox wants something", "Due ___, per favore.", "Grammar"], ["Listen and choose", "Sono tre euro.", "Today"], ["Say it in Italian", "Una pizza a portafoglio, per favore.", "Today"]]],
  ["After pizza lesson 3", "This is the miniscene you can play at the top.", [
    ["Match by ear", "la regina, la bandiera, il re, il basilico, il pomodoro", "Today", "+ 1 from lesson 2"], ["Answer in your own words", "Che pizza prendi?", "Today"], ["Say it without the text", "La bandiera è verde, bianca e rossa.", "Today"], ["The fox wants something", "Una pizza ___ per la volpe, per favore.", "Grammar"], ["Write the missing word", "La pizza ha i colori della ___!", "Today"], ["Say it in Italian", "Ancora un po' di basilico, per favore.", "Today"], ["How much is it?", "Sono tredici euro e cinquanta.", "Today"], ["Put in order", "Dov'è il mio portafoglio?", "Before", "Pizza, lesson 1"]]],
  ["In your second course", "Pasta, lesson 2. The pizza words now come back too.", [
    ["Match by ear", "la foglia, la macchina, la strada, le mani, il forno", "Today", "+ 1 from pizza"], ["Answer in your own words", "Si mangia con le mani?", "Today"], ["Write the missing word", "Mangiano gli spaghetti con le ___.", "Today"], ["Write what you hear", "La macchina fa la pasta lunga.", "Today"], ["The fox wants something", "___ un tavolo libero?", "Grammar"], ["Say it in Italian", "Ancora un po' di basilico, per favore.", "Before", "Pizza, lesson 3: saved phrase"], ["Send a message", "Sono in strada. Mangio la pasta!", "Today"], ["Put in order", "È vero o è una leggenda?", "Before", "Pasta, lesson 1: wrong last time"]]]
];
{ const c = $("#mixc"), o = $("#mix"), show = i => { $$("button", c).forEach((b, k) => b.setAttribute("aria-pressed", k === i)); o.innerHTML = `<p class="ot">${MIX[i][1]}</p><ol class="mxl">${MIX[i][2].map(r => `<li><b>${r[0]}</b><span lang="it">${r[1]}</span><i class="${r[2] === "Today" ? "" : r[2] === "Grammar" ? "g" : "o"}">${r[2]}</i>${r[3] ? `<small>${r[3]}</small>` : "<small></small>"}</li>`).join("")}</ol>`; };
  c.innerHTML = MIX.map(m => `<button>${m[0]}</button>`).join(""); $$("button", c).forEach((b, i) => b.onclick = () => show(i)); show(1); }

/* ---------- grammar demo ---------- */
let gi = 0; const gshow = go => { const b = $("#gphone"); if (ACTIVE && b.contains(ACTIVE.r)) { if (SS) SS.cancel(); ACTIVE.tok++; ACTIVE = null; } b.innerHTML = ""; const m = new Mini(b, { img: "fox.svg", place: "", steps: [p => F.gram(G[gi])(p)] }); $$("#gchips button").forEach((x, i) => x.setAttribute("aria-pressed", i === gi)); if (go) setTimeout(() => { if (m.r.isConnected) m.play(); }, 0); };
$("#gchips").innerHTML = G.map(g => `<button>${g.n}</button>`).join(""); $$("#gchips button").forEach((b, i) => b.onclick = () => { gi = i; gshow(1); }); gshow();

const phr = p => `<span class="phr"><b lang="it">${p[0]}</b> ${p[1]}</span>`;
$("#crs").innerHTML = C.map(c => `<article><h3><span>${c.t}</span>${c.b}</h3><p>${c.w}</p>${phr(c.bp)}<ul>${c.l.map((l, i) => `<li><b>${l[1]}${/[?!]$/.test(l[1]) ? "" : "."}</b> ${mk(l[2])}${phr(c.p[i])}</li>`).join("")}</ul></article>`).join("");
}
