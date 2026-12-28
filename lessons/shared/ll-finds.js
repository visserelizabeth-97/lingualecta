/* LinguaLecta: the rewards of the courses (used by the lessons and by the main app).
   - Every course has one find. Each finished lesson opens one lock of the treasure chest; the chest opens when all are open.
   - A fox look is for finishing a whole set of courses (SETS).
   A new course goes in ll-courses.js, with its drawing in images/find-<id>.svg. */
(function(){
/* the courses and their finds come from ll-courses.js; n = number of lessons = number of locks */
var COURSES = {}, FINDS = {};
window.LLCourses.forEach(function(c){ COURSES[c.id] = { n:c.lessons.length, dir:c.dir, it:c.short || c.titleIt, key:c.key }; FINDS[c.id] = c.find; });
var POOLS = { museum:"Museum", cookbook:"Cookbook", laboratorium:"Laboratorium", bestiary:"Bestiary", madeinitaly:"Made in Italy", gallery:"Gallery", herbarium:"Herbarium", halloffame:"Hall of Fame" };
/* a fox look for a whole set of courses. Looks without a set wait until there are enough courses for one */
var SETS = {
  "Chef": { courses:["pasta-pizza","pizza"], say:"Chef!", wear:"Che bello! Ora hai il cappello da chef!",
    it:"Giacca bianca, fazzoletto rosso e cappello da cuoco: pronto per la cucina!", en:"A white jacket, a red neckerchief and a chef's hat: ready for the kitchen!" },
  "Scientist": { courses:["dna","crispr1","crispr2"], say:"Scienziata!", wear:"Che bello! Ora hai il camice da laboratorio!",
    it:"Camice bianco, penne nel taschino e occhiali da laboratorio: pronta per la scienza!", en:"A white lab coat, pens in the pocket and safety goggles: ready for science!" }
};
function read(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
/* what the learner did in a course: { lesson: { done, step } } */
function lessonsOf(id){
  var c = read(COURSES[id].key); return Object.assign({}, c && c.lessons);
}
function doneIn(id){ var L = lessonsOf(id); return Object.keys(L).filter(function(k){ return L[k] && L[k].done; }); }
function count(id){ return COURSES[id] ? Math.min(COURSES[id].n, doneIn(id).length) : 0; }
function full(id){ return !!COURSES[id] && count(id) >= COURSES[id].n; }

function got(id){ return !!FINDS[id] && full(id); }
function lookOpen(name){ var s = SETS[name]; return !!s && s.courses.every(full); }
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
window.LLFinds = { COURSES:COURSES, FINDS:FINDS, POOLS:POOLS, SETS:SETS, lessonsOf:lessonsOf, doneIn:doneIn, count:count, full:full, got:got, lookOpen:lookOpen, setOf:setOf, img:img, card:card,
  byKey:function(key){ return Object.keys(COURSES).find(function(id){ return COURSES[id].key===key; }); } };
})();
