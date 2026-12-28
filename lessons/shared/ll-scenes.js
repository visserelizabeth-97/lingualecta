/* LinguaLecta: Italian in Action. The list of scenes, and what the learner did with them.
   This is the ONE place where a scene is added. The app (Home, Library search, Italian page, streak, animals),
   the lessons (the question after a lesson, the card on the course page) and the scenes page all read this list.
   What happens in a scene is in scenes/<folder of the course>.js.

   LIST     one line per scene: [key, Italian title, English title, topic, photo, what you do, more words for the search]
            key = "<course id>/<lesson id>" for the miniscene after that lesson, "<course id>/big" for the big scene after the last lesson.
            photo = a file in images/, or "" when there is no fitting one yet (then the drawing of the topic is shown).
            A course without scenes in this list keeps its old practice ("Practise this lesson", "Ripassa il corso").
   TOPICS   practical topics, each scene has one. A topic without scenes is not shown.
   PHRASES  what a learner can save from the scenes: [Italian, English, the meaning of each word]. They also work on the Phrases page */
(function(){
var LIST = [
  ["pizza/portafoglio", "In fila per la pizza", "In line for pizza", "eat", "cover-pizza-portafoglio.avif", "Buy a folded pizza in the street, and pay for it.", "seller wallet street venditore strada"],
  ["pizza/pomodoro", "Al mercato", "At the market", "shop", "cover-pizza-pomodoro.avif", "Buy tomatoes and a small basil plant for your grandmother.", "tomato market vegetables nonna pomodori pianta"],
  ["pizza/margherita", "Verde, bianco, rosso", "Green, white, red", "eat", "cover-pizza-margherita.avif", "Order a Margherita with Giulia and look for your wallet.", "queen flag basil waiter regina bandiera basilico"],
  ["pizza/big", "Una serata in pizzeria", "An evening at the pizzeria", "eat", "pizza-da-michele.avif", "Order for you and the fox, notice the waiter's mistake, and tell the story of the queen.", "table book menu bill message tavolo forno"]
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
  ["Una pizza a portafoglio, per favore.", "A folded pizza, please.", "a|pizza|in the style of|wallet|for|favour"],
  ["Che buon profumo!", "What a good smell!", "what|good|smell"],
  ["Quanto costano i pomodori?", "How much are the tomatoes?", "how much|they cost|the|tomatoes"],
  ["Sei pomodori, per favore.", "Six tomatoes, please.", "six|tomatoes|for|favour"],
  ["Ancora un po' di basilico, per favore.", "A little more basil, please.", "more, still|a|bit|of|basil|for|favour"],
  ["Dov'è il mio portafoglio?", "Where is my wallet?", "where is|the|my|wallet"],
  ["Un tavolo vicino al forno, per favore.", "A table near the oven, please.", "a|table|near|to the|oven|for|favour"],
  ["La volpe non mangia il formaggio.", "The fox doesn't eat cheese.", "the|fox|not|eats|the|cheese"],
  ["No, una bottiglia d'acqua.", "No, one bottle of water.", "no|one, a|bottle|of water"]
].forEach(function(p){ PHRASES[p[0]] = p[1]; GLOSSES[p[0]] = p[2].split("|"); });

/* ---------- the scenes ---------- */
var MIN = 3, MINBIG = 7, C = {}, BY = {};
window.LLCourses.forEach(function(c){ C[c.id] = c; });
var ALL = LIST.map(function(a){ var p = a[0].split("/"), c = C[p[0]], big = p[1] === "big", l = c.lessons.find(function(x){ return x[0] === p[1]; });
  return BY[a[0]] = { k:a[0], c:c, big:big, lesson:big ? "" : p[1], n:big ? 0 : c.lessons.indexOf(l) + 1, lessonIt:l ? l[1] : "", it:a[1], en:a[2], topic:TOPICS.find(function(t){ return t.id === a[3]; }), img:a[4] ? "images/" + a[4] : "", what:a[5], kw:a[6] || "", min:big ? MINBIG : MIN }; });
TOPICS.forEach(function(t){ t.list = ALL.filter(function(s){ return s.topic === t; }); });
function of(course){ return ALL.filter(function(s){ return s.c.id === course; }); }

/* ---------- what the learner did ----------
   lingualecta:action = { played:{ key: day }, won:[10,20…], freezes:[day…], animals:[…], mem:{ … }, topic:"eat" } */
var KEY = "lingualecta:action";
function read(k){ try{ return JSON.parse(localStorage.getItem(k)) || {}; }catch(e){ return {}; } }
function state(){ var s = read(KEY); s.played = s.played || {}; s.won = s.won || []; s.freezes = s.freezes || []; s.animals = s.animals || []; s.mem = s.mem || {}; return s; }
function save(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
function day(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function played(s){ return !!state().played[s.k]; }
function count(){ var p = state().played; return ALL.filter(function(s){ return p[s.k]; }).length; }
function lessonDone(c, id){ var L = window.LLFinds.lessonsOf(c.id); return !!(L[id] && L[id].done); }
function did(c){ return window.LLFinds.count(c.id); }
function full(c){ return window.LLFinds.full(c.id); }
function known(c){ return did(c) * 3 >= c.lessons.length; }   /* at least one third done */
/* scenes to play next: the big scene of a finished course, miniscenes of lessons done, the big scene of a started course, the other miniscenes */
function recommended(){
  var p = state().played, a = ALL.filter(function(s){ return !p[s.k] && known(s.c); });
  function r(s){ return s.big ? (full(s.c) ? 0 : 2) : lessonDone(s.c, s.lesson) ? 1 : 3; }
  return a.map(function(s, i){ return [r(s), i, s]; }).sort(function(x, y){ return x[0] - y[0] || x[1] - y[1]; }).map(function(x){ return x[2]; });
}
/* a scene counts once. Every tenth one gives a reward: in turn a streak freeze (10, 30…) and an animal (20, 40…) */
function rewardAt(n){ return n % 20 === 10 ? "freeze" : "animal"; }
function finish(s){
  var x = state(), first = !x.played[s.k]; x.played[s.k] = day(); save(x);
  try{ var L = JSON.parse(localStorage.getItem("lingualecta:days") || "[]"), t = day(); if(!L.includes(t)){ L.push(t); localStorage.setItem("lingualecta:days", JSON.stringify(L.slice(-400))); } }catch(e){}
  var n = count(); if(!first || n % 10 || x.won.includes(n)) return null;
  x.won.push(n); if(rewardAt(n) === "freeze") x.freezes.push(day()); save(x);
  return { n:n, kind:rewardAt(n) };
}
/* the animals you can win here: the user's own drawings that the learner does not have yet, three at a time */
var ANIMALS = [["pug", "Pug"], ["wolf", "Wolf"], ["elephant", "Elephant"], ["tiger", "Tiger"], ["jaguar", "Jaguar"], ["rhino", "Rhino"]];
function have(){ try{ var a = JSON.parse(localStorage.getItem("lingualecta:animals") || "[]"); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function animals(){ var h = have(); return ANIMALS.filter(function(a){ return !h.includes(a[0]); }).slice(0, 3); }
function takeAnimal(k){ var h = have(), x = state(); if(!h.includes(k)) h.push(k); localStorage.setItem("lingualecta:animals", JSON.stringify(h)); if(!x.animals.includes(k)) x.animals.push(k); save(x); }

/* ---------- what comes back later ----------
   mem[id] = { d:the day it comes back, g:how often it went well }. ids: "w:<Italian>" a word, "x:<scene>#<nr>" an exercise, "p:<Italian>" a saved phrase */
var GAPS = [1, 3, 7, 21];
function later(n){ var d = new Date(); d.setDate(d.getDate() + n); return day(d); }
function remember(id, ok, extra){
  var x = state(), m = x.mem[id]; if(!m && ok && id[0] === "x") return;   /* an exercise only comes back when it went wrong */
  var g = ok ? (m ? m.g + 1 : 1) : 0; if(m && ok && m.d > day()) g = m.g;   /* twice on one day counts once */
  if(g > GAPS.length) delete x.mem[id]; else x.mem[id] = Object.assign({}, m, extra, { d:m && ok && m.d > day() ? m.d : later(ok ? GAPS[Math.max(0, g - 1)] : 1), g:g });
  save(x);
}
function due(type){ var m = state().mem, t = day(); return Object.keys(m).filter(function(k){ return k[0] === type && m[k].d <= t; }).sort(function(a, b){ return m[a].g - m[b].g || (m[a].d < m[b].d ? -1 : 1); }).map(function(k){ return Object.assign({ id:k, v:k.slice(2) }, m[k]); }); }

/* ---------- saved phrases: the same list as the Phrases page ---------- */
function phrases(){ try{ var a = JSON.parse(localStorage.getItem("lingualecta:phrases") || "[]"); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function togglePhrase(it){ var a = phrases(), on = !a.includes(it), x = state(); a = on ? [it].concat(a) : a.filter(function(p){ return p !== it; });
  try{ localStorage.setItem("lingualecta:phrases", JSON.stringify(a)); }catch(e){} if(on) x.mem["p:" + it] = { d:later(1), g:0 }; else delete x.mem["p:" + it]; save(x); return on; }

/* ---------- search: Italian and English words of the title, the course, what you do, and the topic ---------- */
function norm(s){ return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
var IDX = null;
function find(q){
  var T = norm(q).split(" ").filter(function(x){ return x.length > 1; }); if(!T.length) return [];
  IDX = IDX || ALL.map(function(s){ return { s:s, f:[[3, s.it + " " + s.en], [1.8, s.c.titleIt + " " + s.c.title], [1.5, s.what + " " + s.kw], [1, s.topic.it + " " + s.topic.en + " " + s.topic.kw]].map(function(x){ return [x[0], norm(x[1]).split(" ")]; }) }; });
  function hit(w, t){ return w === t ? 1 : w.indexOf(t) === 0 || (t.length > 4 && w.indexOf(t.slice(0, -1)) === 0) ? .8 : 0; }
  return IDX.map(function(x){ var n = 0; for(var i = 0; i < T.length; i++){ var b = Math.max.apply(null, x.f.map(function(f){ return f[0] * Math.max.apply(null, f[1].map(function(w){ return hit(w, T[i]); })); })); if(!b) return null; n += b; } return [n, x.s]; })
    .filter(Boolean).sort(function(a, b){ return b[0] - a[0]; }).map(function(x){ return x[1]; });
}
window.LLScenes = { ALL:ALL, BY:BY, TOPICS:TOPICS, PHRASES:PHRASES, GLOSSES:GLOSSES, CIAK:'<path d="M4 10.5h16V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M4 10.5 3.2 7 18.8 3.4l.8 3.5z"/><path d="m8.2 5.9 2.3 3M13 4.8l2.3 3"/>',
  of:of, state:state, save:save, day:day, played:played, count:count, did:did, full:full, known:known, recommended:recommended, rewardAt:rewardAt, finish:finish, animals:animals, takeAnimal:takeAnimal,
  remember:remember, due:due, phrases:phrases, togglePhrase:togglePhrase, find:find };
})();
