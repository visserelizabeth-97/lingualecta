/* checks the shared memory (lessons/shared/ll-know.js) with a made-up calendar; run by tools/check.py */
var K = window.LLKnow, bad = [], RealDate = Date, NOW = new RealDate(2026, 0, 5, 12).getTime();
Date = class extends RealDate { constructor(){ if(arguments.length) super(...arguments); else super(NOW); } static now(){ return NOW; } };
function on(n){ NOW = new RealDate(2026, 0, 5 + n, 12).getTime(); }
function is(what, a, b){ if(JSON.stringify(a) !== JSON.stringify(b)) bad.push([what, JSON.stringify(a) + " instead of " + JSON.stringify(b)]); }
var ids = function(t, o){ return K.due(t, o).map(function(x){ return x.id; }); };
is("id", [K.id("la pala"), K.id("l'acqua"), K.id("Un'isola"), K.id("le"), K.id("il dente a sciabola"), K.id("lavorare")], ["w:pala", "w:acqua", "w:isola", "w:le", "w:dente a sciabola", "w:lavorare"]);
is("two meanings", [K.id("la macchina", "the machine"), K.id("macchina", "car")], ["w:macchina#machine", "w:macchina"]);
/* three days, the last one without help */
K.met("w:pala", { it:"la pala", en:"the peel" }); is("met", [K.stage("w:pala"), ids("w")], [0, ["w:pala"]]);
K.answer("w:pala", true, true); is("day 1", [K.stage("w:pala"), ids("w")], [1, []]);
K.answer("w:pala", true, false); is("the same day counts once", K.stage("w:pala"), 1);
on(1); is("back the next day", ids("w"), ["w:pala"]); K.answer("w:pala", true, true); is("day 2", K.stage("w:pala"), 2);
on(4); is("back after three days", ids("w"), ["w:pala"]); K.answer("w:pala", true, true); is("with help is not mastered", [K.stage("w:pala"), ids("w")], [2, ["w:pala"]]);
K.answer("w:pala", true, false); is("without help is mastered", [K.stage("w:pala"), ids("w")], [3, []]);
on(10); is("not within a week", ids("w"), []); on(11); is("back after a week", ids("w"), ["w:pala"]);
K.answer("w:pala", false); is("a mistake takes nothing away", [K.stage("w:pala"), ids("w")], [3, ["w:pala"]]);
K.answer("w:pala", true, true); is("a mistake comes back sooner", ids("w"), []); on(14); is("a mistake comes back sooner", ids("w"), ["w:pala"]);
K.answer("w:pala", true, true); on(43); is("not within a month", ids("w"), []); on(44); is("back after a month", ids("w"), ["w:pala"]);
K.answer("w:pala", true, true); on(400); is("then only in a story", ids("w"), []);
/* a mistake on the day of the last step: not mastered yet */
K.met("g:g41.1"); K.answer("g:g41.1", true); on(401); K.answer("g:g41.1", true); on(404); K.answer("g:g41.1", false); K.answer("g:g41.1", true, false); is("wrong first, then right", [K.stage("g:g41.1"), K.counts("g")], [2, { all:1, fresh:0, started:0, learning:1, mastered:0 }]);
on(405); K.answer("g:g41.1", true, false); is("the next day", K.stage("g:g41.1"), 3);
/* order, saved things, too many waiting */
K.reset(); K.met("w:zanna", { it:"la zanna", en:"the tusk", c:"ice" }); K.met("w:pane"); K.save("p:Che bello!"); K.save("w:fossile", { it:"il fossile", en:"the fossil" });
is("common words first", ids("w"), ["w:pane", "w:fossile", "w:zanna"]); K.answer("w:zanna", false); is("mistakes first", ids("w")[0], "w:zanna");
is("only of a story", ids("w", { among:["w:pane", "w:x"] }), ["w:pane"]); is("of a course", ids("w", { course:"pizza" }), ["w:pane"]);
is("saved", [K.saved("p").map(function(x){ return x.en; }), K.has("w:fossile"), K.has("w:pane")], [["How lovely!"], true, false]);
K.drop("w:fossile"); K.drop("p:Che bello!"); is("taken away", [K.stage("w:fossile"), K.stage("p:Che bello!")], [-1, -1]);
K.reset(); for(var i = 0; i < 60; i++) K.met("w:raro" + i, { it:"raro" + i, en:"x" }); window.LLCore.WORDS.slice(0, 10).forEach(function(w){ K.met(w.id); });
is("rare words rest", [K.waiting(), ids("w").length, ids("w").slice(0, 10).every(function(x){ return LLCore.W[x]; }), ids("w", { among:["w:raro59"] })], [70, 40, true, ["w:raro59"]]);
is("the article is kept", (K.met("w:strada"), K.met("w:strada", { it:"la strada" }), K.get("w:strada").it), "la strada");
is("rounds", [K.round(), K.round(1), K.round(1), (on(406), K.round())], [0, 1, 2, 0]);
/* the lists */
LLCore.WORDS.forEach(function(w){ if(w.ex.split(/\s+/).length > 8) bad.push([w.it, "the sentence has more than 8 words"]); if(!w.en || !w.exEn) bad.push([w.it, "has no English"]); if(K.id(w.it) !== w.id) bad.push([w.it, "is not the word without its article"]); });
if(new Set(LLCore.WORDS.map(function(w){ return w.id; })).size !== LLCore.WORDS.length) bad.push(["words", "a common word is in the list twice"]);
LLCore.SITS.forEach(function(s){ if(!s.extra && s.ph.length !== 8) bad.push([s.id, "a situation has 8 phrases"]); s.ph.forEach(function(p){ if(p.w.some(function(w){ return !w[1]; }) || !p.cue[1]) bad.push([p.it, "a word has no meaning, or there is no question before it"]); }); });
/* the phrases of the day: their own list, two lively ones for every funny one, every third day funny */
var D = LLCore.DAY, dayAll = D.lively.concat(D.funny), flat = function(t){ return t.toLowerCase().replace(/[^a-zà-ÿ ]/g, "").trim(); }, learn = {}, seen = {};
LLCore.SITS.forEach(function(s){ s.ph.forEach(function(p){ learn[flat(p.it)] = learn[p.en] = 1; }); }); Object.keys(LLCore.STORY).forEach(function(c){ LLCore.STORY[c].forEach(function(p){ if(learn[p.en]) bad.push([p.it, "another phrase has the same English"]); learn[flat(p.it)] = learn[p.en] = 1; if(p.w.some(function(w){ return !w[1]; })) bad.push([p.it, "a word of a useful phrase has no meaning"]); }); });
Object.keys(LLScenes.PHRASES).forEach(function(t){ learn[flat(t)] = 1; });
if(D.lively.length !== 2 * D.funny.length) bad.push(["phrases of the day", D.lively.length + " lively and " + D.funny.length + " funny: it has to be two to one"]);
dayAll.forEach(function(p){ var k = flat(p.it); if(learn[k] || learn[p.en]) bad.push([p.it, "a phrase of the day is never one of the phrases to learn or of a scene, also not with the same English"]); if(seen[k] || seen[p.en]) bad.push([p.it, "twice in the phrases of the day"]); seen[k] = seen[p.en] = 1;
  if(!p.en || p.w.some(function(w){ return !w[1]; })) bad.push([p.it, "a word of a phrase of the day has no meaning"]); });
for(var n = 20000, had = {}; n < 20000 + dayAll.length; n++){ var q = LLCore.ofDay(n); if(had[q.id]) bad.push([q.it, "comes back before all phrases of the day have been there"]); had[q.id] = 1; if((D.funny.indexOf(q) >= 0) !== (n % 3 === 2)) bad.push([q.it, "every third day is funny, the others are not"]); }
print("JSON" + JSON.stringify({ bad:bad, words:LLCore.WORDS.length, phrases:LLCore.SITS.reduce(function(a, s){ return a + s.ph.length; }, 0), day:dayAll.length }));
