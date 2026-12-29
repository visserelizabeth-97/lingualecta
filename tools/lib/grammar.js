/* checks the grammar path in lessons/shared/ll-grammar.js; run by tools/check.py */
var G = window.LLGrammar, bad = [], ids = G.STEPS.map(function(s){ return s.id; });
function no(w, m){ bad.push([w, m]); }
G.PATH.forEach(function(id, n){ if(ids.indexOf(id) < 0) no(id, "is in PATH but has no step"); if(G.PATH.indexOf(id) !== n) no(id, "is in PATH twice"); });
ids.forEach(function(id, n){ if(G.PATH.indexOf(id) < 0) no(id, "is missing in PATH"); if(ids.indexOf(id) !== n) no(id, "two steps have this id"); });
G.STEPS.forEach(function(s){
  ["g","name","title","rule","ruleEn"].forEach(function(k){ if(!s[k]) no(s.id, "has no " + k); });
  if(!s.more) no(s.id, "has no text for More about this rule (MORE)");
  if((s.pairs || []).length < 2) no(s.id, "needs at least 2 pairs");
  if((s.rows || []).length !== 2) no(s.id, "needs 2 rows");
  (s.rows || []).forEach(function(r){ if(s.choices.indexOf(r.ok) < 0) no(s.id, "the right answer is not a choice: " + r.ok); });
  if(!s.order || s.order.words.indexOf(s.order.trap) >= 0) no(s.id, "the wrong tile of Metti in ordine is missing or also a right tile");
  if((s.chat || []).length !== 2) no(s.id, "the fox chat needs 2 turns");
  (s.chat || []).forEach(function(t){ if(t.opts.length !== 3 || t.opts.filter(function(o){ return o.ok; }).length !== 1) no(s.id, "a fox question needs 3 replies, 1 of them right"); });
});
/* the third day: two sentences to write, and the answer is not in the hint */
G.STEPS.forEach(function(s){ if(s.write.length < 2) no(s.id, "needs 2 sentences to write the word in (WRONG and WRITE)"); s.write.forEach(function(w){ if(w.cue === w.ok) no(s.id, "the hint is the answer: " + w.ok); if((w.a + " " + w.ok + " " + w.b).replace(/ ([.,!?])/g, "$1").trim() !== w.say) no(s.id, "the sentence to write in is broken: " + w.a + " [" + w.ok + "] " + w.b); }); });
/* the rhythm for a learner who does one lesson a day and nothing else: a new step, the same again, an older one when it is due. New steps come in the order of PATH */
var K = window.LLKnow, RealDate = Date, NOW = 0; Date = class extends RealDate { constructor(){ if(arguments.length) super(...arguments); else super(NOW); } static now(){ return NOW; } };
function learner(n, extra){ var o = { kinds:[], news:[], filled:0 }; K.reset(); localStorage.removeItem("lingualecta:gpath");
  for(var i = 0; i < n; i++){ NOW = new RealDate(2026, 0, 5 + i, 12).getTime(); var q = G.fill({}, { lesson:"test" + i, index:0, paras:[] }); if(q){ o.filled++; o.kinds.push(q.slot.kind); if(q.slot.kind === "new") o.news.push(q.slot.step); G.complete(q.slot, 1, 1); } if(extra) extra(); }
  if(o.news.join() !== G.PATH.slice(0, o.news.length).join()) no("rhythm", "new steps do not follow PATH: " + o.news.join(" "));
  return o; }
var N = G.PATH.length, a = learner(100), b = learner(44), c = learner(44, function(){ K.due("g").forEach(function(x){ K.answer(x.id, true, x.n < 2); }); });
if(a.filled < 65 || a.filled > 75) no("rhythm", a.filled + " of 100 lessons get grammar (65 to 75 is the rule)");
if(a.news.length !== N) no("rhythm", "after 100 lessons a learner has met " + a.news.length + " of the " + N + " steps");
if(a.kinds.slice(0, 2).join() !== "new,repeat" || !b.kinds.includes("older")) no("rhythm", "should start with new, repeat: " + b.kinds.slice(0, 9).join(" "));
if(c.news.length <= b.news.length) no("rhythm", "who also does Practise should meet more steps in 44 lessons: " + c.news.length + " and " + b.news.length);
print("JSON" + JSON.stringify({ steps:N, bad:bad, news:[b.news.length, c.news.length], kinds:b.kinds.join(" ") }));
