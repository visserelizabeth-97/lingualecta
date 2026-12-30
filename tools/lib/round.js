/* checks the rounds of Practise (app/round.js) with learners who know nothing, a little, half, everything, or make many mistakes; run by tools/check.py */
var K = window.LLKnow, R = window.LLRound, bad = [], RealDate = Date, NOW = new RealDate(2026, 0, 5, 12).getTime(), seen = {}, kinds = ["all", "words", "phrases", "grammar", "mistakes"];
Date = class extends RealDate { constructor(){ if(arguments.length) super(...arguments); else super(NOW); } static now(){ return NOW; } };
function err(who, what, x){ var k = who + ": " + what; if(!seen[k]){ seen[k] = 1; bad.push([k, JSON.stringify(x || "").slice(0, 300)]); } }
function uniq(a){ return new Set(a.map(R.norm)).size === a.length; }
function check(who, kind, L){
  if(L.length !== 10) err(who + ", " + kind, "a round has 10 questions, not " + L.length, L.map(function(x){ return x.id; }));
  if(new Set(L.map(function(x){ return x.id; })).size !== L.length) err(who + ", " + kind, "the same question twice", L.map(function(x){ return x.id; }));
  if(L.filter(function(x){ return x.fmt === "abbina"; }).length > 1) err(who + ", " + kind, "more than one Abbina");
  var types = new Set(L.map(function(x){ return x.type; })).size, words = {};
  /* not too much that is new */
  var fresh = {}, unseen = {}; L.forEach(function(x){ x.ids.forEach(function(i){ var s = K.stage(i); if(s < 1) fresh[i] = 1; if(s < 0) unseen[i] = 1; }); });
  if(["all", "words", "phrases"].indexOf(kind) >= 0 && (Object.keys(fresh).length > 5 || Object.keys(unseen).length > 5)) err(who + ", " + kind, "too much that is new", Object.keys(fresh));
  L.forEach(function(x, i){
    if(kind === "all" && i > 1 && x.type === L[i - 1].type && x.type === L[i - 2].type && L.filter(function(y){ return y.type === x.type; }).length < 7) err(who + ", " + kind, "three of one kind after each other", L.map(function(y){ return y.type + "/" + y.fmt; }));
    if(x.type === "w" && kind !== "words") x.ids.forEach(function(w){ if(words[w] && !x.again) err(who + ", " + kind, "the same word twice", w); words[w] = 1; });
    (x.needs || []).forEach(function(a){ var at = L.findIndex(function(y){ return y.id === a; }); if(at < 0 || at >= i) err(who, "the second question comes before the first", x.id); });
    var o = x.options, w = x.fmt + " " + x.ids[0];
    if(o && (o.length < 2 || !uniq(o) || o.indexOf(x.answer) < 0)) err(who, "wrong options", x);
    if(o && x.type !== "g" && o.length !== 3) err(who, "three options", x);
    if(x.fmt === "completa" || x.fmt === "ascolta" || x.fmt === "scrivi") if(!x.answer || /[.,!?]$/.test(x.answer)) err(who, "the answer", x);
    if(x.fmt === "ascolta" && x.line.split(/\s+/).length > 8) err(who, "too long to listen to", x);
    if(x.fmt === "senti" && (!x.line || x.line.split(/\s+/).length > 8)) err(who, "too long to listen to", x);
    if(x.fmt === "componi" && (!x.en || x.line.split(/\s+/).length > 7 || R.norm(x.line) !== R.norm(x.target))) err(who, "build what you hear", x);
    if(x.fmt === "tocca" && (!x.toks[x.ok] || x.toks.length < 3)) err(who, "tocca", x);
    if(x.fmt === "errore" && !x.toks[x.ok]) err(who, "errore", x);
    if(x.fmt === "ordina" || x.fmt === "componi"){ var t = x.tiles.slice(); x.target.split(/\s+/).forEach(function(q){ var k = t.indexOf(q); if(k < 0) err(who, "a tile is missing", x); t.splice(k, 1); }); if(!t.length || t.length > 3 || !uniq(t)) err(who, "wrong tiles", x); }
    if(x.fmt === "abbina" && (x.pairs.length !== 4 || !uniq(x.pairs.map(function(p){ return p[1]; })) || x.order.slice().sort().join() !== "0,1,2,3")) err(who, "abbina", x);
    if(x.fmt === "chat") x.turns.forEach(function(t){ if(t.opts.length !== 3 || t.opts.filter(function(q){ return q.ok; }).length !== 1 || !uniq(t.opts.map(function(q){ return q.it; }))) err(who, "chat", t); });
    if((x.fmt === "scrivi" || x.fmt === "completa") && x.say && R.norm([x.before, x.answer, x.after].join(" ").replace(/' /g, "'")) !== R.norm(x.say.replace(/' /g, "'")) && x.before + x.after) err(who, "the parts are not the sentence", x);
    if(x.fmt === "scrivi" && x.type === "w" && !x.cue) err(who, "nothing says which word to write", x);
  });
}
/* play a round: right = the part of the answers that is right */
function play(L, right){ L.forEach(function(x){ var n = x.pairs ? 4 : x.turns ? x.turns.length : 0, d = []; for(var i = 0; i < n; i++) d.push(Math.random() < right); R.answer(L, x, n ? d.every(Boolean) : Math.random() < right, n ? d : null); }); }
function day(){ NOW += 864e5; }
function all(who){ for(var i = 0; i < 25; i++) kinds.forEach(function(k){ check(who, k, R.build(k)); }); LLGrammar.STEPS.forEach(function(s){ check(who, "gstep:" + s.id, R.build("gstep:" + s.id)); }); }
function know(n, stage){ LLCore.WORDS.slice(0, n).forEach(put(stage)); Object.keys(LLCore.P).slice(0, Math.round(n / 4)).map(function(i){ return { id:i }; }).forEach(put(stage)); LLGrammar.STEPS.slice(0, Math.round(n / 14)).map(function(s){ return { id:"g:" + s.id }; }).forEach(put(stage)); }
function put(stage){ return function(x, i){ K.met(x.id); for(var s = 0; s < (stage < 0 ? i % 4 : stage); s++){ K.answer(x.id, true, false); K.get(x.id); var v = JSON.parse(localStorage.getItem("lingualecta:know")); v.v[x.id].d = "2025-12-0" + (s + 1); localStorage.setItem("lingualecta:know", JSON.stringify(v)); } }; }
var story = [["la pala", "the peel", "Il pizzaiolo usa la pala.", "The pizza maker uses the peel.", "pala"], ["il forno", "the oven", "Il forno è molto caldo.", "The oven is very hot.", "forno"], ["infornare", "to put in the oven", "", "", ""], ["goloso", "greedy", "La volpe è golosa.", "The fox is greedy.", "golosa"]];
K.reset(); all("new learner");
K.reset(); story.forEach(function(w){ K.met(K.id(w[0]), { it:w[0], en:w[1], ex:w[2], exEn:w[3], form:w[4], c:"pizza" }); }); K.met("g:g01.1"); K.answer("g:g01.1", true, true); all("one lesson");
day(); all("one lesson, a day later");
K.reset(); know(80, -1); day(); all("halfway");
LLCore.WORDS.slice(0, 40).forEach(function(w, i){ if(i % 2) K.answer(w.id, false); }); LLGrammar.STEPS.slice(0, 3).forEach(function(s){ K.answer("g:" + s.id, false); }); all("many mistakes");
K.reset(); know(400, 3); all("knows everything"); day();
/* somebody who practises a round a day: things get mastered, and every phrase is there */
var ear = 0; K.reset(); for(var d = 0; d < 14; d++){ var L = R.build("all"); check("a round a day", "all", L); if(L.some(function(x){ return x.fmt === "senti" || x.fmt === "componi" || x.fmt === "ascolta"; })) ear++; play(L, .9); K.round(1); day(); }
var w = K.counts("w"), p = K.counts("p"); if(w.mastered < 8 || p.mastered < 3) err("a round a day", "too little gets mastered in two weeks", [w, p]); if(p.all - p.mastered > 8) err("a round a day", "too many phrases on their way", p);
/* somebody who practises only grammar (or only words, only phrases) day after day, with one, two or six steps; once also right after a round of everything */
["grammar", "words", "phrases"].forEach(function(kind){ [1, 2, 6].forEach(function(many){ for(var i = 0; i < 6; i++){
  var who = "only " + kind + ", " + many + " grammar steps"; K.reset(); LLGrammar.STEPS.slice(0, many).forEach(function(s){ K.met("g:" + s.id); });
  try { for(var d = 0; d < 8; d++){
    if(i % 2) play(R.build("all"), .85);
    var L = R.build(kind), own = L.filter(function(x){ return x.type === kind.charAt(0); }).length; check(who, kind, L);
    if(kind === "grammar" && own < 8) err(who, "a grammar round is mostly something else", own);
    play(L, .85); day(); } }
  catch(e){ err(who, "the round crashes", String(e)); }
} }); });
/* a lesson (four new words) and a round every day, 60 days: the common words, the phrases and the grammar all get their turn, and never too much new on one day */
K.reset(); var most = 0; for(var d = 0; d < 60; d++){ for(var i = 0; i < 4; i++) K.met("w:storia" + d + "x" + i, { it:"storia" + d + "x" + i, en:"story " + d + " " + i, c:"pizza" }); if(d % 4 === 0 && LLGrammar.STEPS[d / 4]) K.met("g:" + LLGrammar.STEPS[d / 4].id);
  var b4 = K.snap(), L = R.build("all"); check("a lesson and a round a day", "all", L); play(L, .85); most = Math.max(most, Object.keys(K.snap()).filter(function(i){ return !(i in b4); }).length); day(); }
var cw = K.list("w").filter(function(x){ return x.common && x.n > 0; }).length, cp = K.counts("p"), cg = K.counts("g"); if(cw < 40 || cp.all < 20 || cp.mastered < 10 || cg.started + cg.learning + cg.mastered < 8) err("a lesson and a round a day", "the lists do not get their turn", [cw, cp, cg]); if(most > 5) err("a lesson and a round a day", "too much new in a round", most);
if(ear < 7) err("a round a day", "too few rounds with something to listen to", ear);
/* both grammar questions must be right */
K.reset(); K.met("g:g41.1"); var g = R.build("gstep:g41.1"), two = g.filter(function(x){ return x.two; }); if(two.length !== 2) err("grammar", "two questions count", two); R.answer(g, two[0], true); if(K.stage("g:g41.1") !== 0) err("grammar", "one right answer is not enough"); R.answer(g, two[1], true); if(K.stage("g:g41.1") !== 1) err("grammar", "two right answers are a step");
K.reset(); K.met("g:g41.1"); g = R.build("gstep:g41.1"); R.answer(g, g[0], false); R.answer(g, g[1], true); R.answer(g, g[2], true); if(K.stage("g:g41.1") !== 0) err("grammar", "two right and one wrong is too early"); R.answer(g, g[3], true); if(K.stage("g:g41.1") !== 1) err("grammar", "a round with one mistake is still a step");
print("JSON" + JSON.stringify({ bad:bad, two:[w, p] }));
