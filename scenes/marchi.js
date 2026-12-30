/* Italian in Action: the scenes of "I marchi italiani". Seven miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
/* ---------- all good answers to the English sentences ---------- */
const SLICE = ANS("Un'altra fetta di pane, per favore.", "(|sì, |scusi, |scusa, )(|vorrei |posso avere |prendo |mi dai |mi dà |voglio |per me )(un'altra|ancora una) fetta(| di pane)" + PF);
const NOSUGAR = ANS("Senza zucchero, grazie.", "(|no, |io lo prendo |lo prendo |lo bevo |il caffè |per me )(senza|niente|zero) (|lo )zucchero(|,) (|grazie|per favore)", "(|no, )non (prendo|voglio|metto|uso) (|lo )zucchero(|,) (|grazie)");
const OPEN = ANS("A che ora aprite domani?", "(|scusi, |scusa, |e )(a che ora|quando) (aprite|apre|apri|apre il negozio|aprite il negozio) domani", "(|scusi, |scusa, |e )domani (a che ora|quando) (aprite|apre|apri|apre il negozio)", "domani(,|) (a che ora|quando) (aprite|apre)");
const FREE = ANS("È libero questo posto?", "(|scusi, |scusa, |ma )(|questo posto |il posto )è libero", "(|scusi, |scusa, )è libero (questo|il) posto", "(|scusi, |scusa, )(questo posto|qui) è (libero|occupato)", "è occupato questo posto", "(|scusi, |scusa, )posso sedermi qui");
const SLOWER = ANS("Vai più piano, per favore!", "(|no, |no! |aiuto! )(|vai |vada |guida |guidi |puoi andare |può andare |andiamo )(più piano|più lentamente|più lento)" + PF);
const HOWUSE = ANS("Come si usa?", "(|scusi, |scusa, |ma |e )come (si usa|funziona|la uso|la si usa|si fa|si scrive)(| la macchina| questa macchina| la macchina per scrivere)", "(|scusi, |scusa, )come (uso|si usa) (la|questa) macchina");
const ALLFAMILY = ANS("Sono per tutta la famiglia!", "(|i regali |sono regali |ho regali |ho un regalo )(|sono )per (tutta la|la) (|nostra |mia )famiglia", "(|sono )per tutta la (|nostra |mia )famiglia", "(|sono )per tutti in famiglia");
const INRED = ANS("Li avete in rosso?", "(|scusi, |scusa, |belli! |ma )(|ce )(li avete|li ha|li hai|l'avete) (|anche )(in rosso|rossi)", "(|scusi, |scusa, )(avete|ha|hai|avete anche|ci sono) (questi occhiali|gli occhiali|gli stessi occhiali|quelli|questi) (|anche )(in rosso|rossi)", "(|scusi, |scusa, )(ci sono|esistono) (|anche )(in rosso|rossi)");

/* ---------- after lesson 1: a sweet breakfast ---------- */
SCENES["marchi-italiani/nutella"] = { at: "breakfast", kind: "home", steps: [
  { fmt: "rispondi", head: "You love hazelnuts. Answer grandmother.", speak: 1, who: "nonna", line: "Buongiorno! Che cosa vuoi sul pane?", lineEn: "Good morning! What would you like on your bread?", options: [
    { t: "La crema di nocciole, per favore.", en: "The hazelnut spread, please." },
    { t: "Una nocciola piccola, per favore.", en: "One small hazelnut, please.", re: ["Una sola? Hai poca fame!", "Just one? You're not very hungry!"] },
    { t: "Il cacao senza zucchero, per favore.", en: "Cocoa without sugar, please.", re: ["Solo cacao? Non è dolce!", "Only cocoa? It isn't sweet!"] }],
    re: ["Ecco! L'ho fatta io.", "Here you are! I made it myself."] },
  { fmt: "senti", line: "Spalmo la crema sul pane con il coltello.", options: ["I spread the cream on the bread with a knife.", "I spread the cream on the bread with a spoon.", "I spread the butter on the bread with a knife."] },
  PRACTISE,
  { fmt: "dillo", who: "nonna", line: "Hai già finito? Vuoi ancora qualcosa?", lineEn: "Have you finished already? Would you like anything else?", ask: "Another slice of bread, please.", ...SAID(SLICE), re: ["Certo! Mangia, mangia!", "Of course! Eat, eat!"] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Perché questa crema è così buona?", lineEn: "Why is this spread so good?", before: "Perché ci sono tante", answer: "nocciole", after: ".", cue: "hazelnuts", en: "Because there are lots of hazelnuts.", word: ["la nocciola", "the hazelnut"], re: ["Allora è quasi un'insalata!", "Then it's almost a salad!"] }
], end: { can: "ask for more at breakfast", t: "I don't need bread. I have a spoon.", p: ["Un'altra fetta di pane, per favore."] } };

/* ---------- after lesson 2: Sunday coffee with grandfather ---------- */
SCENES["marchi-italiani/moka"] = { at: "sundaycoffee", kind: "home", steps: [
  { fmt: "storia", head: "Grandfather makes coffee. Listen, and put the pictures in order.", parts: [["Prima metto l'acqua nella caldaia.", { pics: ["acqua"] }], ["Poi preparo le tazze.", { pics: ["tazza"] }], ["Alla fine metto la moka sul fuoco.", { pics: ["moka"] }]], en: "First I put the water in the boiler. Then I get the cups ready. At the end I put the moka pot on the heat." },
  PRACTISE,
  { fmt: "dillo", who: "nonno", line: "Ecco il tuo caffè! Quanto zucchero vuoi?", lineEn: "Here's your coffee! How much sugar do you want?", ask: "No sugar, thanks.", ...SAID(NOSUGAR), re: ["Perfetto! Anch'io lo bevo così.", "Perfect! I drink it like that too."] },
  { fmt: "suoni", pairs: [["il caffè", "the coffee"], ["la caldaia", "the boiler"], ["l'acqua", "the water"], ["il fuoco", "the heat, the flame"]] },
  PRACTISE,
  { fmt: "componi", line: "La moka è ancora sul fuoco!", en: "The moka pot is still on the heat!", target: "La moka è ancora sul fuoco!", extra: ["nel", "il"], re: ["Oh no! La mia moka!", "Oh no! My moka pot!", "nonno"] }
], end: { can: "say how you like your coffee", t: "I had one coffee. I've cleaned the house four times.", p: ["Senza zucchero, grazie."] } };

/* ---------- after lesson 3: boxes of pasta in a shop ---------- */
SCENES["marchi-italiani/barilla"] = { at: "grocery", kind: "shop", steps: [
  { fmt: "menu", head: "You want short pasta, and lunch is in ten minutes. Tap the right box.", title: "Le scatole di pasta", ok: 2,
    lines: [["Spaghetti", "8 min", "pasta lunga"], ["Penne", "12 min", "pasta corta"], ["Farfalle", "9 min", "pasta corta"], ["Linguine", "7 min", "pasta lunga"]], why: "Short is <i lang=\"it\">corta</i>, long is <i lang=\"it\">lunga</i>. The penne need twelve minutes: too long." },
  PRACTISE,
  { fmt: "abbina", pairs: [["il negozio", "the shop"], ["la fabbrica", "the factory"], ["il pranzo", "the lunch"], ["la scatola", "the box"]] },
  PRACTISE,
  { fmt: "dillo", who: "commessa", line: "Mi dispiace, adesso il negozio chiude!", lineEn: "I'm sorry, the shop is closing now!", ask: "What time do you open tomorrow?", ...SAID(OPEN), re: ["Presto! E il pane è ancora caldo.", "Early! And the bread is still warm."] },
  { fmt: "detta", head: "There's a message on the shop's phone. Write what you hear.", line: "Il negozio apre alle otto.", en: "The shop opens at eight." }
], end: { can: "ask when a shop opens", t: "Twenty-three kilos of pasta a year? I thought that was a week.", p: ["A che ora aprite domani?"] } };

/* ---------- after lesson 4: hiring a Vespa ---------- */
SCENES["marchi-italiani/vespa"] = { at: "vesparental", kind: "street", steps: [
  { fmt: "sbaglia", mine: "Vorrei una Vespa rossa e due caschi bianchi, per favore.", mineEn: "I'd like a red Vespa and two white helmets, please.", who: "meccanico", line: "Ecco qui! Una Vespa rossa e due caschi neri.", lineEn: "Here you are! A red Vespa and two black helmets.", title: "La Vespa", things: ["una Vespa rossa", "due caschi", "i caschi bianchi"], ok: 2 },
  { fmt: "ordina", head: "Ask him. Put the words in order.", who: "meccanico", line: "Scusa! Prendo subito i caschi bianchi.", lineEn: "Sorry! I'll get the white helmets right away.", ask: "How much is it per day?", target: "Quanto costa al giorno?", extra: ["il", "costano"], re: ["Cinquanta euro. I caschi sono gratis!", "Fifty euros. The helmets are free!"] },
  PRACTISE,
  { fmt: "suoni", pairs: [["la ruota", "the wheel"], ["il motore", "the engine"], ["il colore", "the colour"], ["la strada", "the street"]] },
  PRACTISE,
  { fmt: "scrivi", who: "volpe", line: "Ho il casco! Dammi le chiavi!", lineEn: "I've got my helmet! Give me the keys!", before: "No! Una volpe non può", answer: "guidare", after: "!", cue: "to drive, to ride", en: "No! A fox can't drive!", word: ["guidare", "to drive, to ride"], re: ["Perché no? Ho quattro piedi!", "Why not? I have four feet!"] }
], end: { can: "hire a scooter", t: "I sat at the back and screamed. That was the horn.", p: ["Quanto costa al giorno?"] } };

/* ---------- after lesson 5: the whole family in a Cinquecento ---------- */
SCENES["marchi-italiani/cinquecento"] = { at: "smallcar", kind: "street", steps: [
  { fmt: "situa", head: "Listen. Who and what is in the car?", line: "Nell'auto ci sono la nonna, il cane e una valigia.", en: "In the car there are grandmother, the dog and a suitcase.", cards: [{ who: "nonna", pics: ["cane", "valigia"] }, { who: "nonna", pics: ["gatto", "valigia"] }, { who: "nonno", pics: ["cane", "valigia"] }, { who: "nonna", pics: ["cane", "ombrello"] }] },
  PRACTISE,
  { fmt: "bene", before: "La Cinquecento è", options: ["piccola", "piccolo", "piccoli"], after: ", ma va al mare!", en: "The Cinquecento is small, but it goes to the seaside!", why: "<i lang=\"it\">La Cinquecento</i> is a feminine word, so <i lang=\"it\">piccola</i>." },
  { fmt: "dillo", who: "nonna", line: "Vieni al mare con la mia famiglia!", lineEn: "Come to the seaside with my family!", ask: "Is this seat free?", ...SAID(FREE), re: ["Sì! Ma attenzione alla torta!", "Yes! But watch out for the cake!"] },
  PRACTISE,
  { fmt: "rispondi", head: "The car is full. Answer grandfather.", speak: 1, who: "nonno", line: "Aspettate! Vengo anch'io!", lineEn: "Wait! I'm coming too!", options: [
    { t: "Mi dispiace, non c'è posto!", en: "I'm sorry, there's no room!" },
    { t: "Mi dispiace, non c'è il mare!", en: "I'm sorry, there's no sea!", re: ["Non c'è il mare? E dove andate?", "No sea? So where are you going?"] },
    { t: "Mi dispiace, non c'è la nonna!", en: "I'm sorry, grandmother isn't here!", re: ["Ma io la vedo! È lì, con il cane.", "But I can see her! She's there, with the dog."] }],
    re: ["Il posto si trova! Prendo io il cane.", "We'll find room! I'll take the dog."] }
], end: { can: "ask if a seat is free", t: "Five people, one dog, one cake. I sat on the cake.", p: ["È libero questo posto?"] } };

/* ---------- after lesson 6: a day at the races ---------- */
SCENES["marchi-italiani/ferrari"] = { at: "race", kind: "street", steps: [
  { fmt: "senti", line: "La macchina rossa è davanti alla macchina gialla!", options: ["The red car is ahead of the yellow car!", "The yellow car is ahead of the red car!", "The red car is next to the yellow car!"] },
  PRACTISE,
  { fmt: "rispondi", head: "You're a Ferrari fan. Answer.", speak: 1, who: "giornalista", line: "Chi vince la corsa, secondo te?", lineEn: "Who will win the race, do you think?", options: [
    { t: "Vince la macchina rossa!", en: "The red car will win!" },
    { t: "Vince la macchina di mia nonna!", en: "My grandmother's car will win!", re: ["Tua nonna è così veloce?", "Is your grandmother that fast?"] },
    { t: "Vince il cavallo di mia nonna!", en: "My grandmother's horse will win!", re: ["Un cavallo? Questa è una corsa di auto!", "A horse? This is a car race!"] }],
    re: ["Rossa come la tua faccia! Forza!", "Red like your face! Come on!"] },
  { fmt: "errore", text: "Questa macchina è veloce e rosso.", ok: 5, fix: "Questa macchina è veloce e rossa.", en: "This car is fast and red.", why: "<i lang=\"it\">Macchina</i> is a feminine word, so <i lang=\"it\">rossa</i>. <i lang=\"it\">Veloce</i> is the same for both." },
  PRACTISE,
  { fmt: "dillo", who: "meccanico", line: "Ti porto io in albergo, con questa macchina!", lineEn: "I'll take you to your hotel, in this car!", ask: "Go slower, please!", ...SAID(SLOWER), re: ["Piano? Questa macchina non sa andare piano!", "Slow? This car doesn't know how to go slowly!"] }
], end: { can: "ask a driver to slow down", t: "I like the horse on the car. It didn't want my apple.", p: ["Vai più piano, per favore!"] } };

/* ---------- after lesson 7: an old typewriter in a museum ---------- */
SCENES["marchi-italiani/olivetti"] = { at: "typewriter", kind: "museum", steps: [
  { fmt: "rispondi", head: "You want to try the typewriter.", speak: 1, who: "guida", line: "Ecco una vecchia Olivetti! Che cosa vuoi fare?", lineEn: "Here's an old Olivetti! What do you want to do?", options: [
    { t: "Voglio scrivere una lettera!", en: "I want to write a letter!" },
    { t: "Voglio mangiare una lettera!", en: "I want to eat a letter!", re: ["Il bar è lì. Le lettere non sono buone!", "The café is over there. Letters don't taste good!"] },
    { t: "Voglio comprare un lavoratore!", en: "I want to buy a worker!", re: ["I lavoratori non si comprano!", "You can't buy workers!"] }],
    re: ["Buona idea! La carta è qui.", "Good idea! The paper is here."] },
  { fmt: "dillo", who: "guida", line: "Prego, la macchina è tua!", lineEn: "Go ahead, the machine is yours!", ask: "How do you use it?", ...SAID(HOWUSE), re: ["È facile: metti la carta e scrivi!", "It's easy: put the paper in and write!"] },
  PRACTISE,
  { fmt: "abbina", pairs: [["la macchina per scrivere", "the typewriter"], ["il lavoratore", "the worker"], ["il computer", "the computer"], ["la fabbrica", "the factory"]] },
  PRACTISE,
  { fmt: "detta", line: "Scrivo una lettera alla nonna.", en: "I'm writing a letter to my grandmother." }
], end: { can: "ask how something works", t: "I typed VOLPW. There's no delete key.", p: ["Come si usa?"] } };

/* ---------- after the last lesson: an afternoon of buying presents. Just you, without the fox. Five chapters, 11 exercises.
   What comes back: the moka and coffee (1, 2, 7), the glasses (3, 4), the workshop, the mountains and famous (4), the box and small (5), the Vespa and going slowly (8), car, small, fast and red (4, 9), the family (10).
   The surprise: your bag with the presents is gone (7), and it comes back on a Vespa (8). Playful: your sister's list (3), your favourite (9) ---------- */
GR("gifts", [["g05.1", "Questa scatola va bene?", "Is this box all right?", "commessa", "No, è troppo", "piccola", "!", "No, it's too small! (piccolo)", "Allora prendo quella grande.", "Then I'll take the big one."]]);
SCENES["marchi-italiani/big"] = { at: "gifts", kind: "shop", cover: { ph: ["../images/ph-vespa1.avif", "A red Vespa in front of a castle in Italy", ["Marco Ober, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Red_Vespa_scooter_in_front_of_Rocca_Maggiore,_Assisi.jpg"], "50% 50%"], line: "It's your last afternoon in Italy. You need presents." }, story: {
  0: { title: "Il messaggio", it: "Stasera torni a casa. C'è un messaggio di Anna, tua sorella.", en: "You're going home tonight. There's a message from Anna, your sister." },
  1: { title: "Il negozio", ph: ["../images/mk-omino.avif", "A Bialetti moka pot with a drawing of a little man with a moustache", ["Matthew Bellemare, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Moka_Pot_(143327549).jpeg"], "50% 50%"], it: "Entri in un negozio. Sul tavolo ci sono quattro moka. A casa bevete il caffè in quattro.", en: "You go into a shop. There are four moka pots on the table. At home four of you drink coffee." },
  3: { label: "Un altro messaggio", it: "Compri la moka rossa. Ma Anna scrive ancora!", en: "You buy the red moka pot. But Anna writes again!" },
  4: { title: "Il laboratorio", ph: ["../images/ph-agordo.avif", "The Dolomite mountains above the clouds at sunset", ["Nico Ragazzo, CC0", "https://commons.wikimedia.org/wiki/File:El_Cor_Dolomites_(210498535).jpeg"], "50% 50%"], it: "Hai già il libro. Adesso entri in un laboratorio di occhiali. Sul muro c'è una foto delle montagne.", en: "You already have the book. Now you go into a glasses workshop. There's a photo of the mountains on the wall.", fact: ["La più grande azienda di occhiali del mondo è nata in montagna!", "The biggest glasses company in the world was born in the mountains!"] },
  7: { title: "La borsa", ph: ["../images/mk-fila500.avif", "A row of old Fiat 500 cars in many colours", ["böhringer friedrich, CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Fiat_Nuova_500_20.JPG"], "50% 50%"], it: "Esci e guardi le Cinquecento nella strada. Ma dov'è la tua borsa? Il telefono suona.", en: "You go out and look at the Cinquecentos in the street. But where is your bag? The phone rings." },
  8: { label: "La Vespa", it: "Dopo due minuti arriva una Vespa rossa. È la commessa, con la tua borsa!", en: "Two minutes later a red Vespa arrives. It's the shop assistant, with your bag!" },
  10: { title: "La stazione", it: "Sei sul treno con tutti i regali. Anna scrive ancora.", en: "You're on the train with all the presents. Anna writes again." }
}, steps: [
  { fmt: "quale", head: "Listen to Anna’s message. Which one do you hear?", line: "Compra un regalo per la mamma!", en: "Buy a present for mum!", options: ["Compra un regalo per la mamma!", "Compra un regalo per la nonna!", "Porta un regalo per la mamma!"], why: "<i lang=\"it\">La mamma</i> is mum, <i lang=\"it\">la nonna</i> is grandmother. <i lang=\"it\">Compra</i> means buy, <i lang=\"it\">porta</i> means bring." },
  { fmt: "menu", head: "It's for four people, and you have thirty-five euros. Tap the right one.", title: "Le moka", ok: 1,
    lines: [["La moka piccola", "22 €", "per una persona"], ["La moka rossa", "34 €", "per quattro persone"], ["La moka d'oro", "48 €", "per quattro persone"], ["La moka grande", "39 €", "per otto persone"]], why: "Two of them are for four people: <i lang=\"it\">per quattro persone</i>. The gold one is too expensive." },
  { fmt: "ordina", head: "Tell him. Put the words in order.", who: "venditore", line: "Ottima scelta! Perché una moka?", lineEn: "Excellent choice! Why a moka pot?", ask: "My mother loves coffee.", target: "Mia madre ama il caffè.", extra: ["mio", "amo"], re: ["Anche la mia! Tre al giorno.", "Mine too! Three a day."] },
  { fmt: "lista", head: "Listen to Anna. What does she want?", who: "anna", line: "Ciao! Per me un libro italiano, la pasta e gli occhiali da sole. Niente borsa, ne ho già dieci!", lineEn: "Hi! For me an Italian book, pasta and sunglasses. No bag, I already have ten!",
    things: [["il libro", 1, "libro"], ["la pasta", 1, "spaghetti"], ["gli occhiali", 1, "occhiali"], ["la borsa", 0, "borsa"], ["le scarpe", 0, "scarpe"], ["il cappello", 0, "cappello"]], re: ["Grazie! Sei un tesoro!", "Thank you! You're a treasure!"] },
  { fmt: "dillo", who: "commessa", line: "Questi occhiali neri sono famosi in tutto il mondo!", lineEn: "These black glasses are famous all over the world!", ask: "Do you have them in red?", ...SAID(INRED), re: ["Certo! Rossi come una Ferrari.", "Of course! As red as a Ferrari."] },
  GRAMMAR("g05.1"),
  PHRASE("end", { fmt: "prezzo", head: "Listen. How much are the glasses?", line: "Sono sessantasette euro.", en: "That's sixty-seven euros.", num: 67, sayWho: "commessa" }),
  { fmt: "situa", head: "Somebody has found a bag. Listen. What’s in it?", line: "Nella borsa ci sono una moka e un libro.", en: "In the bag there are a moka pot and a book.", cards: [{ pics: ["moka", "libro"] }, { pics: ["moka", "occhiali"] }, { pics: ["tazza", "libro"] }, { pics: ["moka", "spaghetti"] }] },
  { fmt: "rispondi", head: "Your train leaves soon, but you don’t like speed.", speak: 1, who: "commessa", line: "Ecco la borsa! Ti porto alla stazione?", lineEn: "Here's your bag! Shall I take you to the station?", options: [
    { t: "Sì, ma vai piano!", en: "Yes, but go slowly!" },
    { t: "No, aspetto una Ferrari!", en: "No, I'm waiting for a Ferrari!", re: ["Una Ferrari? Aspetti molto!", "A Ferrari? You'll wait a long time!"] },
    { t: "Sì, ma guida il cavallo!", en: "Yes, but the horse is driving!", re: ["Il cavallo? Questa è una Vespa!", "The horse? This is a Vespa!"] }],
    re: ["Piano piano, promesso! Ecco il casco.", "Nice and slowly, I promise! Here's the helmet."] },
  { fmt: "libero", star: 2, speak: 1, head: "Say what’s true for you.", who: "commessa", line: "La Vespa, la Cinquecento o la Ferrari: che cosa preferisci?", lineEn: "The Vespa, the Cinquecento or the Ferrari: which do you prefer?",
    example: "Preferisco la Cinquecento.", good: ["Vespa", "Cinquecento", "500", "Ferrari", "auto", "macchina", "bicicletta", "treno", "moto", "scooter", "autobus", "cavallo", "piedi", "tutte"], also: ["Mi piace la Vespa", "La Ferrari!"], re: f => f.includes("ferrari") ? "Anche a me piace! Ma costa troppo." : f.includes("vespa") ? "Lo sapevo! Anch'io." : f.includes("cinquecento") || f.includes("500") ? "È piccola, ma bellissima!" : "Buona idea!" },
  { fmt: "traduci", head: "Answer Anna in Italian.", who: "anna", line: "Allora, per chi sono i regali?", lineEn: "So, who are the presents for?", ask: "They're for the whole family!", ...SAID(ALLFAMILY), word: ["la famiglia", "the family"], re: ["Che bello! Ti aspettiamo!", "How lovely! We're waiting for you!"] }
], last: () => `${LAST("a train rides past the mountains. A red Vespa stands on the road.", `<rect width="400" height="270" fill="#f3c993"/><circle cx="318" cy="58" r="22" fill="#fbe3a0"/><path d="M0 150l70-84 46 50 58-80 70 88 44-44 112 70v40H0z" fill="#8d7a94"/><path d="M174 36l-22 30 14 6 10-8 12 10 10-12z" fill="#fff8ea"/><path d="M0 146h400v124H0z" fill="#9dbb84"/><path d="M0 186h400v8H0z" fill="#8a7a63"/><g fill="#2f6aa8"><rect x="28" y="136" width="104" height="48" rx="8"/><rect x="138" y="136" width="104" height="48" rx="8"/><path d="M248 136h66q34 6 42 48H248z"/></g><g fill="#f7f1e3">${[40, 70, 100, 150, 180, 210, 260, 290].map(x => `<rect x="${x}" y="146" width="20" height="17" rx="3"/>`).join("")}</g><g fill="#33302c">${[48, 112, 158, 222, 268, 330].map(x => `<circle cx="${x}" cy="186" r="7"/>`).join("")}</g><path d="M0 222h400v48H0z" fill="#cbb994"/><g><circle cx="150" cy="248" r="12" fill="#33302c"/><circle cx="222" cy="248" r="12" fill="#33302c"/><circle cx="150" cy="248" r="5" fill="#e9e2d4"/><circle cx="222" cy="248" r="5" fill="#e9e2d4"/><path d="M134 246q-2-26 24-28h22l4 20h16l10-36h9l8 42h-14q-8-10-14 2h-38q-10-14-27 0z" fill="#d9442b"/><path d="M148 212h34q4 6-2 7h-32z" fill="#4a2c1d"/><path d="M206 202l16-6" stroke="#33302c" stroke-width="4" stroke-linecap="round"/></g>`)}${PARA("Il treno parte. Ciao, Italia!", "The train leaves. Bye, Italy!")}`,
  end: { can: "buy presents in Italy", p: ["Mia madre ama il caffè.", "Li avete in rosso?"] } };
}
