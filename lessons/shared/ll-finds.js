/* LinguaLecta: the rewards of the courses (used by the lessons and by the main app).
   - Every course has one find. Each finished lesson opens one lock of the treasure chest; the chest opens when all are open.
   - A fox look is for finishing a whole set of courses (SETS).
   - Learners from before the locks (27 Dec 2026) keep what they had: see "before" below.
   A new course: add it to COURSES and FINDS, and put its drawing in images/find-<id>.svg. */
(function(){
/* the courses, by their id in the app: n = number of lessons, dir = folder in lessons/, key = where progress is saved */
var COURSES = {
  "animali-glaciali": { n:4, dir:"animali-era-glaciale", it:"Gli animali dell'era glaciale", key:"lingualecta:iceage:course" },
  "pasta-pizza":      { n:4, dir:"pasta",                it:"I segreti della pasta",         key:"lingualecta:pasta:course" },
  "pizza":            { n:4, dir:"pizza",                it:"La pizza",                      key:"lingualecta:pizza:course" },
  "dna":              { n:5, dir:"dna",                  it:"Il libro della vita",           key:"lingualecta:dna:course" },
  "crispr1":          { n:8, dir:"crispr",               it:"CRISPR: le forbici del DNA",    key:"lingualecta:crispr:course" },
  "crispr2":          { n:5, dir:"crispr-chi",           it:"CRISPR: chi decide?",           key:"lingualecta:crispr-chi:course" },
  "marchi-italiani":  { n:8, dir:"marchi",               it:"I marchi italiani",             key:"lingualecta:marchi:course" },
  "pompei":           { n:6, dir:"pompei",               it:"Pompei",                        key:"lingualecta:pompei:course" }
};
/* the find of each course: pool = its collection in Discoveries, item = its id there, c = the colour of its card,
   old = how learners got it before the locks (a lesson, just starting the course, or always) */
var FINDS = {
  "animali-glaciali": { id:"zanna", pool:"museum", item:"zanna", c:"#3f9fd6", it:"La zanna di mammut", en:"The mammoth tusk", old:"mammut",
    fact:"Una zanna poteva essere lunga quattro metri.", factEn:"A tusk could be four metres long." },
  "pasta-pizza": { id:"carbonara", pool:"cookbook", item:"carbonara", c:"#e0a02a", it:"La carbonara", en:"The carbonara", old:"always",
    fact:"Cinque ingredienti e niente panna: la crema la fanno le uova.", factEn:"Five ingredients and no cream: the eggs make it creamy." },
  "pizza": { id:"pizza", pool:"cookbook", item:"pizza-napoletana", c:"#e2553f", it:"La pizza napoletana", en:"The Neapolitan pizza", old:"always",
    fact:"Quattro ingredienti per l'impasto e novanta secondi nel forno a legna.", factEn:"Four ingredients for the dough and ninety seconds in the wood-fired oven." },
  "dna": { id:"elica", pool:"laboratorium", item:1, c:"#2fae8c", it:"La doppia elica", en:"The double helix", old:"elica",
    fact:"Nel 1952 Rosalind Franklin fotografa il DNA con i raggi X. La sua Foto 51 mostra la doppia elica.", factEn:"In 1952 Rosalind Franklin photographs DNA with X-rays. Her Photo 51 shows the double helix." },
  "crispr1": { id:"fago", pool:"bestiary", item:"fago", c:"#7a56ea", it:"Il fago", en:"The phage", old:"yogurt",
    fact:"I fagi sono virus che attaccano solo i batteri. Sulla Terra ci sono più fagi che stelle nell'universo.", factEn:"Phages are viruses that attack only bacteria. There are more phages on Earth than stars in the universe." },
  "crispr2": { id:"metalupo", pool:"laboratorium", item:27, c:"#6f93d6", it:"Il metalupo", en:"The dire wolf", old:"lupi",
    fact:"Nel 2025 Colossal presenta tre lupi grigi con venti modifiche in quattordici geni, per renderli simili al metalupo.", factEn:"In 2025 Colossal presents three grey wolves with twenty changes in fourteen genes, to make them like the dire wolf." },
  "marchi-italiani": { id:"vespa", pool:"madeinitaly", item:"vespa", c:"#e2553f", it:"La Vespa", en:"The Vespa", old:"started",
    fact:"Nel 1946 la Piaggio di Pontedera presenta la Vespa. Il nome viene da Enrico Piaggio: «Sembra una vespa!»", factEn:"In 1946 Piaggio of Pontedera presented the Vespa. The name came from Enrico Piaggio: 'It looks like a wasp!'" },
  "pompei": { id:"elmo", pool:"museum", item:"elmo", c:"#d18a2c", it:"L'elmo del gladiatore", en:"The gladiator's helmet", old:"started",
    fact:"L'anfiteatro di Pompei, del 70 avanti Cristo, è il più antico anfiteatro romano in pietra che conosciamo. Ci entrano circa ventimila persone.", factEn:"Pompeii's amphitheatre, from 70 BC, is the oldest stone Roman amphitheatre we know. About twenty thousand people fit inside." }
};
var POOLS = { museum:"Museum", cookbook:"Cookbook", laboratorium:"Laboratorium", bestiary:"Bestiary", madeinitaly:"Made in Italy" };
/* a fox look for a whole set of courses. Looks without a set wait until there are enough courses for one */
var SETS = {
  "Chef": { courses:["pasta-pizza","pizza"], say:"Chef!", wear:"Che bello! Ora hai il cappello da chef!",
    it:"Giacca bianca, fazzoletto rosso e cappello da cuoco: pronto per la cucina!", en:"A white jacket, a red neckerchief and a chef's hat: ready for the kitchen!" },
  "Scientist": { courses:["dna","crispr1","crispr2"], say:"Scienziata!", wear:"Che bello! Ora hai il camice da laboratorio!",
    it:"Camice bianco, penne nel taschino e occhiali da laboratorio: pronta per la scienza!", en:"A white lab coat, pens in the pocket and safety goggles: ready for science!" }
};
/* before the locks, one course gave one look */
var OLD_LOOKS = { "Ice Explorer":"animali-glaciali", "Chef":"pasta-pizza", "Pizzaiolo":"pizza", "Scientist":"dna", "Virus Hunter":"crispr1", "Doctor":"crispr2", "Racer":"marchi-italiani", "Captain":"pompei" };

function read(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
/* what the learner did in a course: { lesson: { done, step } } */
function lessonsOf(id){
  var c = read(COURSES[id].key), L = Object.assign({}, c && c.lessons);
  if(id==="animali-glaciali" && !L.mammut){ var m = read("lingualecta:iceage:v4") || read("lingualecta:iceage:v3"); if(m) L.mammut = m; }
  if(id==="crispr1" && !c){ var a = read("lingualecta:crispr1:course"), b = read("lingualecta:crispr2:course"); Object.assign(L, a && a.lessons, b && b.lessons); }
  return L;
}
function doneIn(id){ var L = lessonsOf(id); return Object.keys(L).filter(function(k){ return L[k] && L[k].done; }); }
function count(id){ return COURSES[id] ? Math.min(COURSES[id].n, doneIn(id).length) : 0; }
function full(id){ return !!COURSES[id] && count(id) >= COURSES[id].n; }

/* the one-time picture of a learner's progress when the locks arrived */
var KEY = "lingualecta:before-locks", before = read(KEY);
if(!before){
  before = { any:0, done:{}, started:[] };
  try{ before.any = localStorage.getItem("linguaviva:v1") ? 1 : 0; }catch(e){}
  Object.keys(COURSES).forEach(function(id){
    var L = lessonsOf(id), d = doneIn(id);
    if(d.length) before.done[id] = d;
    if(d.length || Object.keys(L).some(function(k){ return L[k] && L[k].step > 0; })){ before.started.push(id); before.any = 1; }
  });
  try{ localStorage.setItem(KEY, JSON.stringify(before)); }catch(e){}
}
function had(id, lesson){ return (before.done[id] || []).indexOf(lesson) >= 0; }
function hadStart(id){ return before.started.indexOf(id) >= 0; }
function hadCourse(id){ return !!COURSES[id] && (before.done[id] || []).length >= COURSES[id].n; }
function got(id){
  var f = FINDS[id]; if(!f) return false;
  return full(id) || (f.old==="always" ? !!before.any : f.old==="started" ? hadStart(id) : had(id, f.old));
}
function lookOpen(name){ var s = SETS[name]; return !!s && s.courses.every(full) || hadCourse(OLD_LOOKS[name]) || (before.looks || []).indexOf(name) >= 0; }
/* the main app calls this once with the looks a learner already has from the old courses */
function keepLooks(list){ if(before.looks) return; before.looks = list(); try{ localStorage.setItem(KEY, JSON.stringify(before)); }catch(e){} }
function setOf(id){ return Object.keys(SETS).find(function(n){ return SETS[n].courses.indexOf(id) >= 0; }) || ""; }
function img(id, base){ return (base || "") + "images/find-" + FINDS[id].id + ".svg"; }
/* the gold card of a find: o.base = path to the main folder, o.fact = html to show instead of the plain Italian sentence, o.en = false: no English sentence, o.play = with the reveal */
function card(id, o){
  var f = FINDS[id]; o = o || {};
  return '<div class="findcard' + (o.play ? " play" : "") + '" style="--c:' + f.c + '"><span class="fc-stage"><span class="fc-rays"></span><span class="fc-q" aria-hidden="true">?</span>'
    + '<img class="fc-art" src="' + img(id, o.base) + '" alt="' + f.en + '"><span class="fc-flash"></span></span><span class="fc-pool">' + POOLS[f.pool] + '</span>'
    + '<b class="fc-name">' + f.it + '</b><i class="fc-en">' + f.en + '</i>'
    + '<div class="fc-fact">' + (o.fact || f.fact) + '</div>' + (o.en === false ? "" : '<div class="fc-facten">' + f.factEn + '</div>') + '</div>';
}
window.LLFinds = { COURSES:COURSES, FINDS:FINDS, POOLS:POOLS, SETS:SETS, OLD_LOOKS:OLD_LOOKS, count:count, full:full, had:had, hadStart:hadStart, got:got, lookOpen:lookOpen, keepLooks:keepLooks, setOf:setOf, img:img, card:card,
  byKey:function(key){ return Object.keys(COURSES).find(function(id){ return COURSES[id].key===key; }); } };
})();
