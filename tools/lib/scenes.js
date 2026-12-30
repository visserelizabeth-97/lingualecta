/* Plays one scene of Italian in Action to the end, for check.py. args: key seed saved-progress(JSON or "")
   The robot sometimes answers wrong, so the mistakes at the end are played too. Prints !! for every problem, JSON {…} at the end.
   Whether the mix of exercises is good (stars, order, listening, speaking, play) is checked in tools/lib/mix.js. */
(function () {   /* inside a function: the page has its own names */
var A = __ARGS, KEY_ = A[0], rs = +A[1] || 1, rnd = n => { rs = (rs * 48271) % 2147483647; return rs % n; };
globalThis.queueMicrotask = f => { Promise.resolve().then(f); };
globalThis.__store = A[2] ? JSON.parse(A[2]) : {}; __seed(rs * 77);
location.pathname = "/scenes/"; location.search = "?s=" + KEY_ + "&from=lesson"; __parsePage(__read("index.html"));
var bad = [], say = x => bad.push(x), tick = ms => { for (var i = 0; i < ms; i += 40) { __advance(40); drainMicrotasks(); } };
var flush = () => { LOG.forEach(x => { if (/^(ERR|console)/.test(x)) say(x); }); LOG = []; };
if (typeof setUnhandledRejectionCallback === "function") setUnhandledRejectionCallback((p, e) => say("REJECTED " + e + " line " + (e && e.line)));
Object.getPrototypeOf(document.body).scrollTo = () => {};
var make = document.createElement; document.createElement = t => { var e = make(t); if (t === "template") e.content = e; return e; };
document.head.append = s => { try { __loadString(__read(s.src)); s.onload(); } catch (e) { say(s.src + " " + e + " line " + e.line); s.onerror && s.onerror(); } };
document.querySelectorAll("script").forEach(s => { try { __loadString(__read(s.getAttribute("src"))); } catch (e) { say("LOADERR " + s.getAttribute("src") + " " + e + " line " + e.line); } });
/* the robot looks at the exercise itself: it knows the item, so it can answer right or wrong on purpose */
var cur = null, open = LLEx.open, HAD = LLKnow.snap(), PLUS = {}, DAYP = LLCore.DAY.lively.concat(LLCore.DAY.funny, Object.values(LLCore.SURPRISE)).map(x => x.it), heads = [], asked = [], again = 0, spots = []; LLEx.open = (p, it, o) => { if (p.querySelector(".lp")) say("story text and an exercise in one part: its sound would play while the learner still reads. First the story, then Continue"); if (p.parentNode && p.parentNode.matches && p.parentNode.matches(".lcard") && p.parentNode.querySelector(".tl1") && (o.live !== false || heads.length)) say("story text and an exercise together: only at the start of a scene, and without a voice that starts by itself"); cur = open(p, it, o); if (o.again) again++; else { heads.push(it.fmt); if (p.dataset.spot) spots.push(it); } asked.push(...(it.ids || [])); (it.options || []).forEach(x => { if (DAYP.includes(x.t || x) && !(it.ids || []).includes("p:" + (x.t || x))) say("a phrase of the day is one of the answers: " + (x.t || x)); }); return cur; };
__advance(50); drainMicrotasks(); tick(400); flush();
var qa = (s, r) => [...(r || document).querySelectorAll(s)], q = (s, r) => qa(s, r)[0], fire = (b, t) => { __fire(b, t || "click"); drainMicrotasks(); }, n = 0, wrong = () => rnd(4) === 0;
var acts = ROBOT(rnd, say);
while (n++ < 900) {
  tick(120); flush(); qa(".plus1").forEach(b => { if (!b.__n) { b.__n = 1; PLUS[b.dataset.ph] = (PLUS[b.dataset.ph] || 0) + 1; if (!LLKnow.has("p:" + b.dataset.ph)) say("the label says added, but the phrase is not saved: " + b.dataset.ph); } }); if (!q(".scin")) { say("the scene is gone"); break; }
  var done = qa(".dock .next").find(b => b.textContent === "Done"); if (done) { if (!/Now you can/.test(q(".scin").textContent)) say("the last page does not say what you can do now");
    SCENES[KEY_].end.p.forEach(p => { if (!LLKnow.list("p").some(x => x.id === "p:" + p)) say("the phrase did not get into the memory (nobody asks it): " + p);
      var isNew = HAD["p:" + p] === undefined; if (isNew && PLUS[p] !== 1) say("«Added to your phrases» must come once, right under the phrase: " + p + " " + JSON.stringify(PLUS)); if (!isNew && PLUS[p]) say("the learner has this phrase already, but the scene says it is added: " + p); });
    if (/Added to your phrases/.test(q(".scin").textContent)) say("«Added to your phrases» stands on the last page: only at the moment itself"); fire(done); tick(500); flush(); break; }
  var go = q(".hero .next"); if (go) { fire(go); continue; }
  if (cur && !cur.over && cur.box.isConnected) { acts(cur); continue; }
  var c = qa(".x-cont").filter(b => !b.disabled).pop(); if (c) { fire(c); continue; }
}
if (n >= 900) say("not finished, stuck at " + heads[heads.length - 1] + (cur ? " " + cur.box.textContent.slice(0, 160) : ""));
if (!(JSON.parse(__store["lingualecta:action"] || "{}").played || {})[KEY_]) say("the scene does not count as played");
var sc = typeof SCENES === "undefined" ? null : SCENES[KEY_], fills = []; if (sc) MIX(sc, !!LS.BY[KEY_].big).forEach(say); if (!sc) say("no scene with this name in the course file"); else {
  if (!sc.end.can || /^(you|now|to) |[.!]$/i.test(sc.end.can)) say("end.can is missing: what can you do now? (\"order a pizza\")"); var np = sc.end.p.length, lim = LS.BY[KEY_].big ? [2, 3] : [1, 2]; if (np < lim[0] || np > lim[1]) say("end.p has " + np + " new phrases, it must be " + lim.join(" or ")); sc.end.p.forEach(p => { if (!LS.PHRASES[p]) say("phrase without English in ll-scenes.js: " + p); });
  var x = Object.assign({ kind: sc.at }, sc), plain = sc.steps.map(s => s.spot ? s.other : s).filter(Boolean); fills = fillings(x, (sc.steps.find(s => s.spot === "p") || {}).when).map(f => f.it);
  sc.steps.forEach((s, i) => { var y = sc.steps[i + 1]; if (s.flow && (!y || y.spot || y.line || y.talk || y.fmt !== "ordina" || (sc.story || {})[i + 1])) say("flow (no Continue) is only for a question whose answer comes next as «ordina», without sound or story text of its own: step " + i); });
  sc.steps.forEach(s => { if (s.spot === "p" && fillings(x, s.when).length < 2) say("fewer than 2 phrases fit at " + sc.at + ", " + s.when); if (s.spot === "g" && !gramLines(x, s.step).length) say("no line for " + s.step + " at " + sc.at); });
  /* every good answer is accepted, also without accents, and every Italian word has a meaning */
  plain.forEach(f => { (f.alt || []).concat(f.answer && /dillo|traduci/.test(f.fmt) ? f.answer : []).forEach(a => { if (!LLAnswer.check(a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), [a]).ok) say("its own answer is not accepted: " + a); });
    var T = [f.line, f.target, f.before !== undefined ? LLEx.join(f.before, f.answer || (f.options || [])[0], f.after) : f.answer, f.title].concat((f.re && f.re[0]) || [], f.extra || [], (f.talk || []).map(t => t[1]), (f.menu || []).map(m => m[0]), (f.lines || []).flatMap(l => [l[0], l[2]]), (f.things || []).map(t => typeof t === "string" ? t : t[0] || t.it), (/senti|significa/.test(f.fmt) ? [] : f.options || []).flatMap(o => [o.t || o, o.re && o.re[0]]), (f.pairs || []).map(p => p[0]), (f.clues || []), (f.parts || []).map(p => p[0]));
    T.forEach(t => { if (typeof t === "string" && !/^[«]?\d/.test(t)) wd(t); }); if (f.line && f.who && !f.lineEn) say("a line without English: " + f.line); });
  Object.values(sc.story || {}).forEach(s => [s.it, s.title, s.label].concat(s.fact ? s.fact[0] : []).forEach(t => t && wd(t)));
  Object.keys(RULE).forEach(r => { if (!LLGrammar.STEPS.some(x => x.id === r)) say("RULE: unknown grammar step " + r); });
  GRAM.filter(g => g.at.includes(sc.at)).forEach(g => [g.f[0], ...g.gap, g.re[0]].forEach(t => wd(t || "")));
  if (LS.BY[KEY_].big) { if (!sc.cover || !sc.story || !sc.story[0]) say("a big scene needs a cover and a first story line (story[0])"); if (Object.values(sc.story || {}).filter(x => x.fact).length !== 1) say("a big scene has one fact from the course: fact: [it, en] in one of the story parts"); if (Object.values(sc.story || {}).filter(x => x.title).length < 4) say("a big scene has 4 or 5 chapters: title in the story parts"); if (!sc.last) say("a big scene ends with a last picture: last"); }
}
if (typeof NOMEAN !== "undefined") [...NOMEAN].filter(w => !/^(luca|leo|anna|paolo|firenze)$/.test(w)).forEach(w => say("word without a meaning in ll-words.js: " + w));
[...new Set(bad)].forEach(x => __print("!! " + x));
__print("JSON" + JSON.stringify({ heads, again, asked, spots: spots.map(x => [x.fmt, x.star, (x.ids || [])[0]]), fills, store: __store }));
})();
