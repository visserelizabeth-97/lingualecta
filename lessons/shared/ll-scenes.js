/* LinguaLecta: Italian in Action. The list of scenes, and what the learner did with them.
   This is the ONE place where a scene is added. The app (Home, Library search, Italian page, streak, animals),
   the lessons (the question after a lesson, the card on the course page) and the scenes page all read this list.
   What happens in a scene is in scenes/<folder of the course>.js.

   LIST     a miniscene: [key, Italian title, English title], key = "<course id>/<lesson id>". It is only shown after that lesson.
            the big scene: [key, Italian title, English title, topic, photo, what you do, more words for the search], key = "<course id>/big".
            Only big scenes are on the Italian in Action page, on Home, on the Italian page and in the Library search.
            photo = a file in images/, or "" when there is no fitting one yet (then the drawing of the topic is shown).
            Every course has its scenes here: tools/check.py wants the complete set.
   TOPICS   practical topics, each big scene has one. A topic without scenes is not shown.
   PHRASES  what a learner says in the scenes and takes home (added by themselves, at the moment they are said: plus() in scenes/play.js): [Italian, English, the meaning of each word]. They also work on the Phrases page */
(function(){
var LIST = [
  ["pizza/portafoglio", "In fila per la pizza", "In line for pizza"],
  ["pizza/pomodoro", "Al mercato", "At the market"],
  ["pizza/margherita", "Verde, bianco, rosso", "Green, white, red"],
  ["pizza/big", "Una serata in pizzeria", "An evening at the pizzeria", "eat", "cover-pizza-forno.avif", "Order a pizza, make it yourself, and pay the bill.", "table book menu bill pay message wallet flag queen oven tavolo conto portafoglio bandiera regina forno"],
  ["animali-glaciali/mammut", "Che freddo!", "It's so cold!"],
  ["animali-glaciali/smilodonte", "Mal di denti", "Toothache"],
  ["animali-glaciali/bradipo", "Piano, piano…", "Slowly, slowly…"],
  ["animali-glaciali/big", "Al museo di storia naturale", "At the natural history museum", "nature", "ig-lyuba-7d1a2c.avif", "Ask the way to the Ice Age room, and help find a lost boy.", "museum natural history ticket ice age wolf mammoth sloth cat teeth skull drawing museo biglietto era glaciale lupo mammut bradipo gatto denti disegno"],
  ["pasta-pizza/marcopolo", "Un biglietto per Venezia", "A ticket to Venice"],
  ["pasta-pizza/napoli", "Con le mani", "With your hands"],
  ["pasta-pizza/forme", "Piccole orecchie", "Little ears"],
  ["pasta-pizza/big", "Una cena tra amici", "Dinner with friends", "friends", "cover-pasta-carbonara.avif", "Cook a carbonara with friends in Rome, without cream.", "cook recipe kitchen eggs cheese pepper pan grandmother cucina ricetta uova formaggio pepe padella nonna carbonara"],
  ["dna/castello", "La visita al castello", "The castle visit"],
  ["dna/lettere", "In libreria", "In the bookshop"],
  ["dna/elica", "Una foto sulla scala", "A photo on the stairs"],
  ["dna/ricetta", "La torta della nonna", "Grandmother's cake"],
  ["dna/big", "Una notte al castello", "A night at the castle", "travel", "cover-dna-modello.avif", "Check in at a castle hotel, and find out who is in your room.", "castle hotel room night stairs book photo letter bill mistake scientist castello albergo camera notte scala libro foto lettera errore conto"],
  ["pompei/mattina", "Dal fornaio", "At the baker's"],
  ["pompei/muri", "Un messaggio per Luca", "A message for Luca"],
  ["pompei/anfiteatro", "Due posti vicini", "Two seats together"],
  ["pompei/vesuvio", "Su, sul vulcano!", "Up the volcano!"],
  ["pompei/calchi", "Il piede della volpe", "The fox's foot"],
  ["pompei/big", "Un pomeriggio a Pompei", "An afternoon in Pompeii", "museum", "921ad5b3be9a.avif", "Walk through the ruins, and find your guide again.", "guide ticket ruins volcano cloud amphitheatre gladiator wall street visitor guida biglietto scavi vulcano nuvola anfiteatro gladiatore muro strada"],
  ["marchi-italiani/nutella", "Colazione dolce", "A sweet breakfast"],
  ["marchi-italiani/moka", "Il caffè del nonno", "Grandfather's coffee"],
  ["marchi-italiani/barilla", "La scatola giusta", "The right box"],
  ["marchi-italiani/vespa", "Due caschi bianchi", "Two white helmets"],
  ["marchi-italiani/cinquecento", "Tutti in macchina!", "Everybody in the car!"],
  ["marchi-italiani/ferrari", "Alla corsa", "At the race"],
  ["marchi-italiani/olivetti", "Una lettera alla nonna", "A letter to grandmother"],
  ["marchi-italiani/big", "Regali italiani", "Italian presents", "shop", "ph-vespa2.avif", "Buy presents for your family, and get your bag back.", "present shop coffee moka glasses vespa scooter bag price family sister mother train regalo negozio caffè occhiali borsa prezzo famiglia sorella madre treno"],
  ["crispr1/yogurt", "In farmacia", "At the chemist's"],
  ["crispr1/saline", "Una zuppa salata", "A salty soup"],
  ["crispr1/memoria", "Dove sono le chiavi?", "Where are the keys?"],
  ["crispr1/forbici", "Senza GPS", "Without GPS"],
  ["crispr1/taglio", "Un buco nella giacca", "A hole in the jacket"],
  ["crispr1/victoria", "Dalla dottoressa", "At the doctor's"],
  ["crispr1/kj", "Un regalo per il bambino", "A present for the baby"],
  ["crispr1/big", "Dieci pomodori", "Ten tomatoes", "health", "cover-crispr-forbici.avif", "Tell a doctor what hurts, and find out what made you ill.", "doctor hospital stomach pain medicine chemist pharmacy yogurt tomatoes market dottoressa ospedale pancia dolore medicina farmacia pomodori mercato"],
  ["crispr2/maiali", "Colazione in fattoria", "Breakfast on the farm"],
  ["crispr2/zanzare", "Una brutta notte", "A bad night"],
  ["crispr2/lupi", "Il cucciolo bianco", "The white puppy"],
  ["crispr2/gemelle", "Due gemelle", "Twin girls"],
  ["crispr2/big", "Un lupo alla radio", "A wolf on the radio", "work", "ph-piglet.avif", "Give your opinion on the radio, and find out who the white wolf is.", "radio interview opinion agree journalist news wolf dog puppy pig mosquito rules decide square giornalista intervista opinione lupo cane cucciolo maiale zanzara regola piazza"]
];
var TOPICS = [
  ["eat", "Mangiare e bere", "Eating and drinking", '<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6"/><path d="M17 21v-7h-2.500V8c0-3 1-5 2.500-5z"/>', "restaurant ristorante bar menu order waiter food eat drink hungry coffee"],
  ["shop", "Negozi e servizi", "Shops and services", '<path d="M5 8h14l1 13H4z"/><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>', "shop buy pay price money clothes repair bread"],
  ["travel", "In viaggio", "Travel", '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 5v3M9 8v12M15 8v12"/>', "hotel car scooter rent drive trip holiday"],
  ["museum", "Musei e visite", "Museums and sights", '<path d="M3.500 9 12 4l8.500 5zM5 20h14M4 17h16M7 9v8M12 9v8M17 9v8"/>', "museum ticket tickets guide tour gladiators theatre ruins"],
  ["friends", "Amici e famiglia", "Friends and family", '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M16 5.300a3.400 3.400 0 0 1 0 6.400M18.500 14.600c2 .9 3 2.700 3 5.400"/>', "friend friends family dinner lunch grandmother neighbour"],
  ["health", "Salute", "Health", '<path d="M12 20.500S3.500 15.500 3.500 9.300A4.500 4.500 0 0 1 12 7.200a4.500 4.500 0 0 1 8.500 2.100c0 6.200-8.500 11.200-8.500 11.200z"/><path d="M12 10v5M9.500 12.500h5"/>', "doctor dentist pharmacy pain ill sick medicine hospital"],
  ["phone", "Telefono e messaggi", "Phone and messages", '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>', "phone call text message spell photo write"],
  ["nature", "Tempo e natura", "Weather and nature", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', "weather rain snow cold sun animal animals park farm"],
  ["work", "Lavoro e notizie", "Work and news", '<rect x="3.500" y="8" width="17" height="12" rx="2"/><path d="M9 8V5.500h6V8M3.500 13h17"/>', "work job office radio interview opinion news sport race"]
].map(function(t){ return { id:t[0], it:t[1], en:t[2], d:t[3], kw:t[4] }; });
var PHRASES = {}, GLOSSES = {};
[
  ["A che ora è la colazione?", "What time is breakfast?", "at|what|hour|is|the|breakfast"],
  ["Posso cambiare camera?", "Can I change rooms?", "I can|to change|room"],
  ["Come si chiama?", "What's his name? What's her name?", "how|himself, herself|he calls, she calls"],
  ["Quando sono nate?", "When were they born? (girls)", "when|they are|born"],
  ["Sono d'accordo con la signora.", "I agree with the lady.", "I am|in agreement|with|the|lady"],
  ["Come si chiama questo cucciolo?", "What's this puppy called?", "how|himself|he calls|this|puppy"],
  ["Una pizza a portafoglio, per favore.", "A folded pizza, please.", "a|pizza|in the style of|wallet|for|favour"],
  ["Quanto costano i pomodori?", "How much are the tomatoes?", "how much|they cost|the|tomatoes"],
  ["Ancora un po' di basilico, per favore.", "A little more basil, please.", "more, still|a|bit|of|basil|for|favour"],
  ["Dov'è il mio portafoglio?", "Where is my wallet?", "where is|the|my|wallet"],
  ["Un tavolo vicino al forno, per favore.", "A table near the oven, please.", "a|table|near|to the|oven|for|favour"],
  ["Scusi, è la mia pizza!", "Excuse me, it's my pizza!", "excuse me|is|the|my|pizza"],
  ["Una Margherita e una bottiglia d'acqua, per favore.", "A Margherita and a bottle of water, please.", "a|Margherita|and|a|bottle|of water|for|favour"],
  ["Cerco un cappello caldo, per favore.", "I'm looking for a warm hat, please.", "I look for|a|hat|warm|for|favour"],
  ["Ho mal di denti.", "I have toothache.", "I have|pain|of|teeth"],
  ["Posso fare una foto?", "Can I take a photo?", "can I|to make|a|photo"],
  ["Scusi, dov'è la sala dell'era glaciale?", "Excuse me, where is the Ice Age room?", "excuse me|where is|the|room, hall|of the age|glacial"],
  ["È vicino ai lupi!", "He's near the wolves!", "he is|near|to the|wolves"],
  ["Quanto dura il viaggio?", "How long is the journey?", "how much|it lasts|the|journey"],
  ["Una forchetta, per favore.", "A fork, please.", "a|fork|for|favour"],
  ["Mezzo chilo di orecchiette, per favore.", "Half a kilo of orecchiette, please.", "half|kilo|of|orecchiette (little ears)|for|favour"],
  ["Voglio cucinare con te!", "I want to cook with you!", "I want|to cook|with|you"],
  ["Niente panna, per favore!", "No cream, please!", "nothing, no|cream|for|favour"],
  ["A che ora chiude il castello?", "What time does the castle close?", "at|what|hour|it closes|the|castle"],
  ["Come si scrive?", "How do you spell it?", "how|one|writes"],
  ["Mi fai una foto?", "Can you take a photo of me?", "to me|you make|a|photo"],
  ["Mi dai la ricetta?", "Can you give me the recipe?", "to me|you give|the|recipe"],
  ["Una camera nella torre, per favore.", "A room in the tower, please.", "a|room|in the|tower|for|favour"],
  ["Scusi, c'è un errore!", "Sorry, there's a mistake!", "excuse me, sorry|there is|a|mistake"],
  ["È ancora caldo?", "Is it still warm?", "it is|still|warm, hot"],
  ["Arrivo tra cinque minuti!", "I'll be there in five minutes!", "I arrive|in, within|five|minutes"],
  ["A che ora comincia?", "What time does it start?", "at|what|hour|it starts"],
  ["No, questo è il mio posto.", "No, this is my seat.", "no|this|is|the|my|seat, place"],
  ["È pericoloso?", "Is it dangerous?", "is it|dangerous"],
  ["Ti fa male?", "Does it hurt?", "to you|it does|bad"],
  ["Una guida in italiano, per favore.", "A guide in Italian, please.", "a|guide|in|Italian|for|favour"],
  ["Scusi, dov'è la mia guida?", "Excuse me, where is my guide?", "excuse me|where is|the|my|guide"],
  ["Un'altra fetta di pane, per favore.", "Another slice of bread, please.", "another|slice|of|bread|for|favour"],
  ["Senza zucchero, grazie.", "No sugar, thanks.", "without|sugar|thanks"],
  ["A che ora aprite domani?", "What time do you open tomorrow?", "at|what|hour|you open (you all)|tomorrow"],
  ["Quanto costa al giorno?", "How much is it per day?", "how much|it costs|per, to the|day"],
  ["È libero questo posto?", "Is this seat free?", "is it|free|this|seat, place"],
  ["Vai più piano, per favore!", "Go slower, please!", "you go, go|more|slowly|for|favour"],
  ["Come si usa?", "How do you use it?", "how|one|uses"],
  ["Mia madre ama il caffè.", "My mother loves coffee.", "my|mother|loves|the|coffee"],
  ["Li avete in rosso?", "Do you have them in red?", "them|you have (you all)|in|red"],
  ["Vorrei qualcosa per la febbre.", "I'd like something for a fever.", "I would like|something|for|the|fever"],
  ["C'è troppo sale!", "There's too much salt!", "there is|too much|salt"],
  ["Ho perso le chiavi.", "I've lost my keys.", "I have|lost|the|keys"],
  ["Puoi mostrarmelo sulla mappa?", "Can you show me on the map?", "you can|show it to me|on the|map"],
  ["Puoi riparare questa giacca?", "Can you repair this jacket?", "you can|to repair|this|jacket"],
  ["Da tre giorni.", "For three days.", "since, for|three|days"],
  ["Puoi fare un pacchetto regalo?", "Can you gift-wrap it?", "you can|to make|a|little parcel|present"],
  ["Uno yogurt piccolo, per favore.", "A small yogurt, please.", "a|yogurt|small|for|favour"],
  ["Mi fa male la pancia.", "My stomach hurts.", "to me|it does|bad|the|stomach, belly"],
].forEach(function(p){ PHRASES[p[0]] = p[1]; GLOSSES[p[0]] = p[2].split("|"); });

/* ---------- the scenes ---------- */
var MIN = 2, MINBIG = 6, C = {}, BY = {};
window.LLCourses.forEach(function(c){ C[c.id] = c; });
var ALL = LIST.map(function(a){ var p = a[0].split("/"), c = C[p[0]], big = p[1] === "big", l = c.lessons.find(function(x){ return x[0] === p[1]; });
  return BY[a[0]] = { k:a[0], c:c, big:big, lesson:big ? "" : p[1], n:big ? 0 : c.lessons.indexOf(l) + 1, lessonIt:l ? l[1] : "", it:a[1], en:a[2], topic:TOPICS.find(function(t){ return t.id === a[3]; }), img:a[4] ? "images/" + a[4] : "", what:a[5], kw:a[6] || "", min:big ? MINBIG : MIN }; });
var BIG = ALL.filter(function(s){ return s.big; });
TOPICS.forEach(function(t){ t.list = BIG.filter(function(s){ return s.topic === t; }); });
function of(course){ return ALL.filter(function(s){ return s.c.id === course; }); }

/* ---------- what the learner did ----------
   lingualecta:action = { played:{ key: day }, freezes:[day…], topic:"eat" } */
var KEY = "lingualecta:action";
function read(k){ try{ return JSON.parse(localStorage.getItem(k)) || {}; }catch(e){ return {}; } }
function state(){ var s = read(KEY); s.played = s.played || {}; s.freezes = s.freezes || []; return s; }
function save(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
function day(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function played(s){ return !!state().played[s.k]; }
/* full scenes only: they are what the Italian in Action page shows and what earns the animals. The miniscene belongs to its lesson */
function count(){ var p = state().played; return BIG.filter(function(s){ return p[s.k]; }).length; }
function did(c){ return window.LLFinds.count(c.id); }
function full(c){ return window.LLFinds.full(c.id); }
function known(c){ return did(c) * 3 >= c.lessons.length; }   /* at least one third done */
/* big scenes to play next: first those of finished courses, then those of courses you are in */
function recommended(){
  var p = state().played, a = BIG.filter(function(s){ return !p[s.k] && known(s.c); });
  function r(s){ return full(s.c) ? 0 : 1; }
  return a.map(function(s, i){ return [r(s), i, s]; }).sort(function(x, y){ return x[0] - y[0] || x[1] - y[1]; }).map(function(x){ return x[2]; });
}
/* every fifth full scene gives a reward: one of these animals (the user's own drawings) as long as there are any, after that a streak freeze.
   These animals are won nowhere else. ll-moments.js shows the prize and Discoveries reads this list too: [images/animals/<key>.svg, English, Italian]. A scene counts once */
var EVERY = 5, ANIMALS = [["rhino", "Rhino", "Il rinoceronte"], ["elephant", "Elephant", "L'elefante"], ["tiger", "Tiger", "La tigre"], ["jaguar", "Jaguar", "Il giaguaro"]];
function rewardAt(n){ return n <= EVERY * ANIMALS.length ? "animal" : "freeze"; }
function finish(s){
  var x = state(), first = !x.played[s.k]; x.played[s.k] = day(); save(x);
  LLKnow.today();
  var n = count(); if(first && s.big && n % EVERY === 0 && rewardAt(n) === "freeze"){ x.freezes.push(day()); save(x); }
}

/* ---------- the phrases of the scenes are in the shared memory (ll-know.js), like every word and grammar step.  A scene counts them itself (scenes/play.js) ---------- */
Object.keys(PHRASES).forEach(function(it){ var g = GLOSSES[it], i = "p:" + it; if(!window.LLCore.P[i]) window.LLCore.P[i] = { id:i, it:it, en:PHRASES[it], sit:"scene", clash:[], w:it.split(" ").map(function(t, n){ return [t, g[n]]; }) }; });

/* ---------- search: Italian and English words of the title, the course, what you do, and the topic ---------- */
function norm(s){ return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
var IDX = null;
function find(q){
  var T = norm(q).split(" ").filter(function(x){ return x.length > 1; }); if(!T.length) return [];
  IDX = IDX || BIG.map(function(s){ return { s:s, f:[[3, s.it + " " + s.en], [1.8, s.c.titleIt + " " + s.c.title], [1.5, s.what + " " + s.kw], [1, s.topic.it + " " + s.topic.en + " " + s.topic.kw]].map(function(x){ return [x[0], norm(x[1]).split(" ")]; }) }; });
  function hit(w, t){ return w === t ? 1 : w.indexOf(t) === 0 || (t.length > 4 && w.indexOf(t.slice(0, -1)) === 0) ? .8 : 0; }
  return IDX.map(function(x){ var n = 0; for(var i = 0; i < T.length; i++){ var b = Math.max.apply(null, x.f.map(function(f){ return f[0] * Math.max.apply(null, f[1].map(function(w){ return hit(w, T[i]); })); })); if(!b) return null; n += b; } return [n, x.s]; })
    .filter(Boolean).sort(function(a, b){ return b[0] - a[0]; }).map(function(x){ return x[1]; });
}
window.LLScenes = { ALL:ALL, BIG:BIG, BY:BY, TOPICS:TOPICS, PHRASES:PHRASES, GLOSSES:GLOSSES, CIAK:'<path d="M4 10.5h16V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M4 10.5 3.2 7 18.8 3.4l.8 3.5z"/><path d="m8.2 5.9 2.3 3M13 4.8l2.3 3"/>',
  of:of, state:state, save:save, day:day, played:played, count:count, did:did, full:full, known:known, recommended:recommended, EVERY:EVERY, ANIMALS:ANIMALS, rewardAt:rewardAt, finish:finish,
  find:find };
})();
