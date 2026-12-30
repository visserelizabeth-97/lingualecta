/* The rules of the extra screens (lessons/shared/ll-moments.js), with a made-up calendar and made-up learners, for check.py. The rules: docs/project/streak-and-popups-rules-2026-12.md */
(function(){
var bad = [], D0 = Date, day0 = new D0("2027-03-01T10:00:00").getTime(), now = day0, M = LLMoments, out = {};
Date = class extends D0 { constructor(){ if(arguments.length) super(...arguments); else super(now); } static now(){ return now; } };
function no(w, x){ if(bad.length < 12) bad.push([w, x]); }
function is(w, a, b){ if(JSON.stringify(a) !== JSON.stringify(b)) no(w, "is " + JSON.stringify(a) + ", should be " + JSON.stringify(b)); }
function fresh(){ for(var k in _s) delete _s[k]; LLKnow.reset(); now = day0; }
function on(d){ now = day0 + d * 864e5; }
/* finish the next lesson. Gives [course, lesson, is it the last one] */
function lesson(){ for(var i = 0; i < LLCourses.length; i++){ var c = LLCourses[i], n = LLFinds.count(c.id); if(n === c.lessons.length) continue; var s = JSON.parse(_s[c.key] || "{}"); s.lessons = s.lessons || {}; s.lessons[c.lessons[n][0]] = { done:true, step:12, total:13 }; _s[c.key] = JSON.stringify(s); LLKnow.today(); return { kind:"lesson", course:c.id, id:c.lessons[n][0], last:n + 1 === c.lessons.length }; } LLKnow.today(); return null; }
/* the free spot without drawing: which screen would come? It is marked as shown, the way the screen itself does it */
var shown = [];
function spot(ctx, d){ var had = document.querySelectorAll(".mo").length, went = 0; M.spot(ctx, function(){ went++; }); var L = [...document.querySelectorAll(".mo")]; if(L.length - had > 1) no("two screens", "on day " + d);
  if(!L.length){ if(went !== 1) no("the free spot", "does not go on by itself, day " + d); return ""; } if(went) no("the free spot", "goes on under a screen, day " + d);
  var m = L[0], name = m.className.replace(/^mo mo-/, "").split(" ")[0]; if(name === "streak" && /tornata/.test(m.textContent)) name = "back"; var label = name + (name === "streak" ? +m.querySelector(".mo-n").textContent : ""); shown.push([d, label]); used(m);
  var b = m.querySelector(".mo-hid button") || m.querySelector("[data-do=see]"); if(b){ b.click(); m = document.querySelector(".mo"); used(m); } var ok = [...m.querySelectorAll("[data-do]")].find(function(b){ return /^(ok|mine|wear)$/.test(b.dataset.do); }); if(!ok) no(label, "has no button to go on"); else ok.click();
  if(document.querySelector(".mo") || went !== 1) no(label, "does not close, or does not go on"); return label; }
/* every Italian line can be tapped and has English */
function used(m){ m.querySelectorAll("[lang=it]").forEach(function(b){ var it = b.textContent; if(!b.dataset.en || b.localName !== "button") return no(it, "Italian that cannot be tapped"); b.click(); if(b.textContent !== b.dataset.en) no(it, "a tap does not show the English"); b.click(); if(b.textContent !== it) no(it, "a second tap does not bring the Italian back"); }); }

/* made-up learners, 120 days: never two on one day, every number of days once, prizes always come */
[[1, 0], [2, 0], [3, 0], [1, 5], [2, 9]].forEach(function(p){ fresh(); shown = []; var seen = {}, W = LLCore.WORDS;
  for(var d = 0; d < 120; d++){ on(d); if(p[1] && d % p[1] === p[1] - 1 && d % 2) continue; W.slice(d * 2, d * 2 + 2).forEach(function(w){ LLKnow.met(w.id, { it:w.it, en:w.en }); }); LLKnow.list("w").forEach(function(w){ if(w.t && w.t <= LLKnow.day()) LLKnow.answer(w.id, true); });
    for(var k = 0; k < p[0]; k++){ var c = lesson(), was = shown.length; if(c){ var x = spot(c, d); if(c.last && x) no(x, "after the last lesson of a course"); } else spot({ kind:"practise" }, d); } spot({ kind:"practise" }, d); }
  shown.forEach(function(x, i){ if(i && shown[i - 1][0] === x[0]) no(x[1], "a second screen on day " + x[0]); if(/^(streak|goal|freeze|ago)/.test(x[1]) && x[1] !== "ago"){ if(seen[x[1]]) no(x[1], "twice"); seen[x[1]] = 1; } });
  if(shown[0][1] !== "goal") no("first day", "no goal but " + shown[0][1]);
  if(!p[1]) ["streak2", "freeze", "streak20", "dark"].forEach(function(n){ if(!shown.some(function(x){ return x[1] === n; })) no(n, "never came"); });
  is("animals of a learner who comes every day", p[1] ? 0 : M.picked().filter(function(k){ return k !== "arctic_fox"; }).length, p[1] ? 0 : 5);
  var S = shown.filter(function(x){ return x[1] === "sur"; }); S.forEach(function(x, i){ if(p[0] === 1 && (x[0] < 5 || i && x[0] - S[i - 1][0] < 15)) no("surprise", "too early or too soon, day " + x[0]); });
  out[p.join("/")] = shown.length; });

/* nothing before the first lesson; no prize is lost */
fresh(); LLKnow.today(); is("before the first lesson", M.which({ kind:"practise" }), null); is("the fox, before the first lesson", M.only("home"), null);
fresh(); for(var d = 0; d < 7; d++){ on(d); LLKnow.today(); } lesson(); lesson(); is("day 7, last lesson", M.which({ kind:"lesson", last:true }), null); is("day 7", spot({ kind:"practise" }, 6), "freeze"); is("day 7, again", M.which({ kind:"practise" }), null);
/* a closed choice does not ask again, but Discoveries still has it */
fresh(); for(d = 0; d < 10; d++){ on(d); LLKnow.today(); } lesson(); M.set(function(s){ s.w = { freeze:1 }; }); M.spot({ kind:"practise" }, function(){}); document.querySelector(".mo-dark [data-do=x]").click(); on(10); LLKnow.today(); is("closed", [M.which({ kind:"practise" }), M.picks("streak")], [null, 1]);
/* the flame: orange until day 30 */
is("flame", [0, 1, 7, 29, 30, 99, 100].map(M.kind), ["grey", "orange", "orange", "orange", "blue", "blue", "purple"]);
/* "only": the closest one, once a day, in one place */
fresh(); lesson(); lesson(); lesson(); is("only", [M.only("home").en, M.only("end"), M.only("home").en], ["Only 1 more lesson until the chest opens!", null, "Only 1 more lesson until the chest opens!"]);

/* coming back: 12 days, two days missed, three lessons on one day */
function lose(n, miss){ fresh(); lesson(); for(var i = 0; i < n; i++){ on(i); LLKnow.today(); } on(n - 1 + miss + 1); }
_s["lingualecta:days"] = ""; lose(5, 1); is("a freeze is not needed yet", [M.comeback().n, M.comeback().kind, M.comeback().days], [5, "l", 3]);
lose(5, 3); is("last day", M.comeback().days, 1); lose(5, 4); is("too late", M.comeback(), null); lose(4, 1); is("a short streak", M.comeback(), null); lose(8, 1); is("a freeze saved it", [M.comeback(), LLProgress.streak(true).n], [null, 9]);
lose(6, 2); var c = M.comeback(); M.offered(c); var L = lesson(); is("one lesson", [spot(L, 8), M.comeback().done, LLProgress.streak().n, M.only("end").en], ["", 1, 1, "Only 2 more lessons until your streak is back!"]);
spot(lesson(), 8); var x = lesson(); is("the third is the last of a course: it waits", [spot({ kind:"lesson", last:true }, 8), LLProgress.streak().n, M.comeback()], ["", 7, null]); is("then the flame is back", spot({ kind:"practise" }, 8), "back"); on(9); LLKnow.today(); is("and goes on", LLProgress.streak().n, 8);
lose(6, 1); M.offered(M.comeback()); M.refuse(); is("no is no", M.comeback(), null);
lose(6, 1); M.offered(M.comeback()); on(8); var from = 8; for(d = from; d < from + 6; d++){ on(d); LLKnow.today(); } on(from + 7); is("not again within two weeks", M.comeback(), null); M.set(function(s){ s.c.at = "2027-01-01"; }); is("the next time something else", M.comeback().kind, "p");

/* the surprise phrases: a lesson that exists, never the last one, a meaning for every word */
Object.keys(LLCore.SURPRISE).forEach(function(k){ var p = k.split("/"), c = LLCourses.find(function(c){ return c.id === p[0]; }), i = c ? c.lessons.findIndex(function(l){ return l[0] === p[1]; }) : -1, x = LLCore.SURPRISE[k]; if(i < 0) no(k, "a surprise phrase for an unknown lesson"); else if(i === c.lessons.length - 1) no(k, "a surprise phrase never comes after the last lesson of a course"); if(!x.en || x.w.some(function(w){ return !w[1]; })) no(x.it, "a word of a surprise phrase has no meaning"); });
Object.keys(LLFinds.SETS).forEach(function(n){ var s = LLFinds.SETS[n]; if(!s.thing || !s.cheer || !s.cheer[1] || !s.wear) no("look " + n, "needs thing, cheer and wear"); });
print("JSON" + JSON.stringify({ bad:bad, screens:out }));
})();
