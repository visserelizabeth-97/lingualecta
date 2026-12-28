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
/* the rhythm for a new learner: new, the same again, an older one; new steps come in the order of PATH */
var kinds = [], news = [], filled = 0;
for(var i = 0; i < 100; i++){ var q = G.fill({}, { lesson:"test" + i, index:0, paras:[] }); if(q){ filled++; kinds.push(q.slot.kind); if(q.slot.kind === "new") news.push(q.slot.step); G.complete(q.slot, 1, 1); } }
var N = G.PATH.length;
if(kinds.slice(0, 3 * N).some(function(k, n){ return k !== ["new","repeat","older"][n % 3]; })) no("rhythm", "is not new, repeat, older: " + kinds.slice(0, 9).join(" "));
if(news.join() !== G.PATH.slice(0, news.length).join()) no("rhythm", "new steps do not follow PATH: " + news.join(" "));
if(filled < 65 || filled > 75) no("rhythm", filled + " of 100 lessons get grammar (65 to 75 is the rule)");
print("JSON" + JSON.stringify({ steps:N, bad:bad }));
