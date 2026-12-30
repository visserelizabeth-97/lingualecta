/* checks the rounds of Practise (app/round.js, ll-make.js, ll-fun.js, ll-again.js) with learners who know nothing, a little, half, everything, or make many mistakes; run by tools/check.py */
(function(){
var K = window.LLKnow, R = window.LLRound, M = window.LLMake, X = window.LLEx, bad = [], RealDate = Date, NOW = new RealDate(2026, 0, 5, 12).getTime(), seen = {}, kinds = ["all", "words", "phrases", "grammar", "mistakes"], all12 = 0, made = {};
Date = class extends RealDate { constructor(){ if(arguments.length) super(...arguments); else super(NOW); } static now(){ return NOW; } };
function err(who, what, x){ var k = who + ": " + what; if(!seen[k]){ seen[k] = 1; bad.push([k, JSON.stringify(x === undefined ? "" : x).slice(0, 300)]); } }
var text = function(o){ return typeof o === "string" ? o : o.t; }, uniq = function(a){ return new Set(a.map(M.norm)).size === a.length; }, fmts = function(L){ return L.map(function(x){ return x.star + x.fmt; }); };
/* one question: can it be answered, and only in one way? */
function one(who, x){ made[x.fmt] = 1;
  if(!X.FORM[x.fmt]) return err(who, "no such exercise", x.fmt); if(!(x.star >= 1 && x.star <= 3)) err(who, "no stars", x.fmt);
  var o = x.options && x.options.map(text), w = x.fmt + " " + (x.ids || [])[0];
  if(o && (!uniq(o) || o.indexOf(x.answer) < 0)) err(who, "wrong answers in the choice", x); if(o && !x.mix && x.type !== "g" && o.length !== 3) err(who, "three answers", x);
  if(/^(completa|bene|scrivi)$/.test(x.fmt)){ if(!x.answer || /[.,!?]$/.test(x.answer)) err(who, "the answer", x); if(!x.cue && !x.ask && !x.en) err(who, "nothing says which word it is", x); if(!x.mix && x.say && M.norm([x.before, x.answer, x.after].join(" ").replace(/' /g, "'")) !== M.norm(x.say.replace(/' /g, "'"))) err(who, "the parts are not the sentence", x); }
  if(/^(ascolta|senti|quale|componi|detta)$/.test(x.fmt) && (!x.line || !x.en && x.fmt !== "senti" || x.line.split(/\s+/).length > 12)) err(who, "something to listen to", x);
  if(x.fmt === "tocca" && (!x.toks[x.ok] || x.toks.length < 3 || !x.ask)) err(who, "tocca", x); if(x.fmt === "errore" && (!x.toks[x.ok] || !x.fix && !(x.s && x.s.it))) err(who, "errore", x);
  if(x.tiles){ var t = x.tiles.slice(); (x.need || x.target.split(/\s+/)).forEach(function(q){ var k = t.findIndex(function(y){ return M.norm(y) === M.norm(q); }); if(k < 0) err(who, "a tile is missing", x); else t.splice(k, 1); }); if(!t.length) err(who, "no wrong tile", x); }
  if(x.pairs && (x.pairs.length < 3 || !uniq(x.pairs.map(function(p){ return p[0]; })) || !uniq(x.pairs.map(function(p){ return p[1]; })))) err(who, "pairs", x);
  if(x.cards && (x.cards.length !== 3 || !x.cards[x.ok])) err(who, "pictures", x); if(x.people && (x.people.length < 3 || !x.people[x.ok])) err(who, "people", x);
  if(/lingualecta|undefined|null|NaN/.test([x.line, x.term, x.ask, x.before, x.after, x.answer].join(" "))) err(who, "a hole in the text", x); }
function check(who, kind, L){ who = who + ", " + kind; all12++;
  if(L.length !== R.N) return err(who, "a round has " + R.N + " questions, not " + L.length, fmts(L));
  L.forEach(function(x){ one(who, x); }); if(new Set(L.map(function(x){ return x.key; })).size !== L.length) err(who, "the same question twice", L.map(function(x){ return x.key; }));
  L.forEach(function(x, i){ if(i && L[i - 1].fmt === x.fmt && x.fmt !== "errore") err(who, "the same exercise twice after each other", x.fmt); });
  if(L[0].star > 1 || L[1].star > 1) err(who, "the first two are easy", fmts(L)); if(L.slice(0, 4).some(function(x){ return x.star > 2; })) err(who, "three stars too early", fmts(L));
  if(L.filter(M.typed).length > 5) err(who, "too much typing", fmts(L));
  var g = {}, no = {}; L.forEach(function(x){ (x.first ? x.ids : x.asks).forEach(function(i){ if(i[0] === "g" && K.stage(i) < 1) g[i] = 1; if(K.stage(i) < 0) no[i] = 1; }); });
  if(Object.keys(g).length > 1) err(who, "two new grammar rules", g); if(Object.keys(no).length > 5) err(who, "too much that is new", no);
  if((kind === "all" || kind === "words" || kind === "phrases") && !L.some(function(x){ return x.fun || x.fmt === "libero" || x.fmt === "veloce"; })) err(who, "nothing playful", fmts(L)); }
/* play a round: right = the part of the answers that is right. Gives the mistakes, as the page does */
function play(L, right, S){ S = S || M.session(); var wrong = []; L.forEach(function(x){ var n = x.pairs ? x.pairs.length : x.list ? x.list.length : 0, d = []; for(var i = 0; i < n; i++) d.push(Math.random() < right); var ok = n && !x.list ? d.every(Boolean) : Math.random() < right, at = x.options ? x.options.map(text).indexOf(x.answer) : 0, given = x.options ? ok ? at : (at + 1) % x.options.length : ok ? x.answer || x.target || x.line : x.things ? x.things.map(function(){ return false; }) : x.cards ? (x.ok + 1) % 3 : "x";
    if(x.mix && x.fmt === "errore") given = ok ? x.ok : x.ok ? 0 : 1; S.answer(x, { ok:ok, first:true, given:given, detail:n ? d : undefined, free:x.fmt === "libero" || x.fmt === "veloce" }).forEach(function(id){ wrong.push({ id:id, star:x.star, fmt:x.fmt }); }); }); return wrong; }
function day(){ NOW += 864e5; }
function all(who){ for(var i = 0; i < 12; i++) kinds.forEach(function(k){ check(who, k, R.build(k)); }); LLGrammar.STEPS.forEach(function(s){ check(who, "gstep:" + s.id, R.build("gstep:" + s.id)); }); }
function know(n, stage){ LLCore.WORDS.slice(0, n).forEach(put(stage)); Object.keys(LLCore.P).slice(0, Math.round(n / 4)).map(function(i){ return { id:i }; }).forEach(put(stage)); LLGrammar.STEPS.slice(0, Math.round(n / 14)).map(function(s){ return { id:"g:" + s.id }; }).forEach(put(stage)); }
function put(stage){ return function(x, i){ K.met(x.id); for(var s = 0; s < (stage < 0 ? i % 4 : stage); s++){ K.answer(x.id, true, false); K.get(x.id); var v = JSON.parse(localStorage.getItem("lingualecta:know")); v.v[x.id].d = "2025-12-0" + (s + 1); localStorage.setItem("lingualecta:know", JSON.stringify(v)); } }; }
var story = [["la pala", "the peel", "Il pizzaiolo usa la pala.", "The pizza maker uses the peel.", "pala"], ["il forno", "the oven", "Il forno è molto caldo.", "The oven is very hot.", "forno"], ["infornare", "to put in the oven", "", "", ""], ["goloso", "greedy", "La volpe è golosa.", "The fox is greedy.", "golosa"]];
K.reset(); all("new learner");
K.reset(); story.forEach(function(w){ K.met(K.id(w[0]), { it:w[0], en:w[1], ex:w[2], exEn:w[3], form:w[4], c:"pizza" }); }); K.met("g:g01.1"); K.answer("g:g01.1", true, true); all("one lesson");
for(var s0 = 0; s0 < 20; s0++) R.build("all").forEach(function(x){ if(/pizzaiolo|golosa/.test([x.line, x.say, x.before, x.after].join(" "))) err("one lesson", "a sentence from a story in Practise", x); });
day(); all("one lesson, a day later");
K.reset(); know(80, -1); day(); all("halfway");
LLCore.WORDS.slice(0, 40).forEach(function(w, i){ if(i % 2) K.answer(w.id, false); }); LLGrammar.STEPS.slice(0, 3).forEach(function(s){ K.answer("g:" + s.id, false); }); all("many mistakes");
K.reset(); know(400, 3); all("knows everything"); day();
/* the mistakes that come back: every one, in another sentence, never easier */
K.reset(); know(120, -1); for(var b = 0; b < 40; b++){ var B = R.build("all"), used = new Set(B.map(function(x){ return x.sent; }).filter(Boolean)), S = M.session(), W = play(B, .5, S), top = {}; W.forEach(function(w){ top[w.id] = Math.max(top[w.id] || 0, w.star); });
  var Q = M.back(W, { used:used, step:(B.find(function(x){ return x.type === "g"; }) || { ids:[""] }).ids[0] }), back = {}; Q.forEach(function(x){ one("mistakes that come back", x); x.asks.forEach(function(i){ back[i] = Math.max(back[i] || 0, x.star); }); }); Object.keys(top).forEach(function(i){ if(!back[i]) err("mistakes that come back", "one does not", i); else if(back[i] < top[i]) err("mistakes that come back", "easier than before", [i, top[i], back[i], fmts(Q)]); }); play(Q, .8, S); day(); }
/* somebody who practises a round a day: things get mastered, and every phrase is there */
var ear = 0; K.reset(); for(var d = 0; d < 21; d++){ var L = R.build("all"); check("a round a day", "all", L); if(L.some(function(x){ return X.EARS.indexOf(x.fmt) >= 0; })) ear++; play(L, .9); K.round(1); day(); }
var w = K.counts("w"), p = K.counts("p"); if(w.mastered + p.mastered < 6) err("a round a day", "too little gets mastered in three weeks", [w, p]); if(p.all - p.mastered > 9) err("a round a day", "too many phrases on their way", p); if(ear < 20) err("a round a day", "rounds without listening", ear);
/* somebody who practises only grammar (or only words, only phrases) day after day, with one, two or six steps; once also right after a round of everything */
["grammar", "words", "phrases"].forEach(function(kind){ [1, 2, 6].forEach(function(many){ for(var i = 0; i < 4; i++){ var who = "only " + kind + ", " + many + " grammar steps"; K.reset(); LLGrammar.STEPS.slice(0, many).forEach(function(s){ K.met("g:" + s.id); });
  try { for(var d = 0; d < 8; d++){ if(i % 2) play(R.build("all"), .85); var L = R.build(kind), own = L.filter(function(x){ return (x.asks || []).concat(x.first ? x.ids : []).some(function(a){ return a[0] === kind.charAt(0); }); }).length; check(who, kind, L); if(own < 5) err(who, "a round of " + kind + " is mostly something else", [own, fmts(L)]); play(L, .85); day(); } }
  catch(e){ err(who, "the round crashes", String(e) + " " + (e.stack || "").split("\n")[0]); } } }); });
/* a lesson (four new words) and a round every day, 60 days: the common words, the phrases and the grammar all get their turn, and never too much new on one day */
K.reset(); var most = 0, things = 0, often = 0; for(var d = 0; d < 60; d++){ for(var i = 0; i < 4; i++) K.met("w:storia" + d + "x" + i, { it:"storia" + d + "x" + i, en:"story " + d + " " + i, c:"pizza" }); if(d % 4 === 0 && LLGrammar.STEPS[d / 4]) K.met("g:" + LLGrammar.STEPS[d / 4].id);
  var b4 = K.snap(), L = R.build("all"); check("a lesson and a round a day", "all", L); var c = {}; L.forEach(function(x){ if(x.list || x.fun) return; (x.first ? x.ids : x.asks).forEach(function(i){ c[i] = (c[i] || 0) + 1; }); }); things += Object.keys(c).length; often += Object.keys(c).filter(function(i){ return c[i] > 1; }).length; play(L, .85); most = Math.max(most, Object.keys(K.snap()).filter(function(i){ return !(i in b4); }).length); day(); }
var cw = K.list("w").filter(function(x){ return x.common && x.n > 0; }).length, cp = K.counts("p"), cg = K.counts("g"); if(cw < 30 || cp.all < 14 || cp.mastered < 8 || cg.started + cg.learning + cg.mastered < 7) err("a lesson and a round a day", "the lists do not get their turn", [cw, cp, cg]); if(most > 6) err("a lesson and a round a day", "too much new in a round", most);
if(things / 60 > 10) err("a lesson and a round a day", "too many different things in a round", things / 60); if(often / 60 < 3.5) err("a lesson and a round a day", "things do not come back in the round", often / 60);
/* somebody adds many phrases at once: at most two of them are new in a round, all of them get their turn, and new everyday phrases still come now and then */
K.reset(); know(60, -1); day(); var OWN = [].concat.apply([], Object.keys(LLCore.STORY).map(function(c){ return LLCore.STORY[c]; })).slice(0, 12); OWN.forEach(function(p){ K.save(p.id, { c:"pizza" }); }); if(K.waiting() > K.list("w").concat(K.list("p"), K.list("g")).filter(function(x){ return !K.unasked(x.id) && x.t && x.t <= K.day(); }).length + 2) err("many added phrases", "all of them count as waiting");
for(var o = 0; o < 45; o++){ var L = R.build("all"), un = {}; check("many added phrases", "all", L); L.forEach(function(x){ (x.asks || []).forEach(function(i){ if(K.unasked(i)) un[i] = 1; }); }); if(Object.keys(un).length > 2) err("many added phrases", "more than two new ones in a round", Object.keys(un)); play(L, .9); day(); if(o < 8){ un = {}; R.build("phrases").forEach(function(x){ (x.asks || []).forEach(function(i){ if(K.unasked(i)) un[i] = 1; }); }); if(Object.keys(un).length > 2) err("many added phrases", "more than two new ones in a round of only phrases, while there is enough to repeat", Object.keys(un)); } }
var idle = OWN.filter(function(p){ return K.unasked(p.id); }).length; if(idle) err("many added phrases", "after 45 days some were never asked", idle);
/* and when nothing else is due: still two, and the rest of the round repeats what is known */
for(var o2 = 0; o2 < 10; o2++){ K.reset(); LLCore.SITS.slice(0, 2).forEach(function(s){ s.ph.forEach(function(p){ put(1)(p, 0); var v = JSON.parse(localStorage.getItem("lingualecta:know")); v.v[p.id].t = "2099-01-01"; v.v[p.id].n = 3; localStorage.setItem("lingualecta:know", JSON.stringify(v)); }); }); OWN.forEach(function(p){ K.save(p.id, { c:"pizza" }); });
  var nu = R.choose("phrases", {}).filter(function(t){ return K.unasked(t.id); }).length; if(nu !== 2) err("many added phrases", "two new ones in a round of phrases, not " + nu, ""); }
/* taken away = really gone, also after it was asked */
K.save(OWN[0].id); K.answer(OWN[0].id, true, true); K.drop(OWN[0].id); if(K.stage(OWN[0].id) !== -1) err("many added phrases", "a phrase that was taken away is still there");
/* a grammar step counts after two right answers, three for every mistake */
function g1(oks){ K.reset(); K.met("g:g41.1"); var S = M.session(), x = { fmt:"bene", star:1, ids:["g:g41.1"], asks:["g:g41.1"], options:["il", "la"], answer:"il" }; oks.forEach(function(ok){ S.answer(x, { ok:ok, first:true, given:ok ? 0 : 1 }); }); return K.stage("g:g41.1"); }
if(g1([true]) !== 0) err("grammar", "one right answer is not enough"); if(g1([true, true]) !== 1) err("grammar", "two right answers are a step"); if(g1([false, true, true]) !== 0) err("grammar", "two right and one wrong is too early"); if(g1([false, true, true, true]) !== 1) err("grammar", "a round with one mistake is still a step");
print("JSON" + JSON.stringify({ bad:bad, rounds:all12, made:Object.keys(made).length, things:+(things / 60).toFixed(1), often:+(often / 60).toFixed(1) }));
})();
