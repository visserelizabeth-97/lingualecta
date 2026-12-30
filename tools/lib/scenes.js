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
var cur = null, open = LLEx.open, heads = [], asked = [], again = 0, spots = []; LLEx.open = (p, it, o) => { cur = open(p, it, o); if (o.again) again++; else { heads.push(it.fmt); if (p.dataset.spot) spots.push(it); } asked.push(...(it.ids || [])); return cur; };
__advance(50); drainMicrotasks(); tick(400); flush();
var qa = (s, r) => [...(r || document).querySelectorAll(s)], q = (s, r) => qa(s, r)[0], fire = (b, t) => { __fire(b, t || "click"); drainMicrotasks(); }, n = 0, wrong = () => rnd(4) === 0;
function type(x, v) { var f = q("form", x.box); if (!f) return; q(".x-in", f).value = v; fire(f, "submit"); }
var ACT = {
  build(x, it) { var T = it.need || it.target.split(/\s+/), bs = qa(".x-bank button", x.box), o = wrong() ? bs.slice().reverse() : T.map(t => bs.find((b, k) => !b.__u && it.tiles[k] === t && (b.__u = 1))); bs.forEach(b => { b.__u = 0; }); o.slice(0, T.length).forEach(b => b && fire(b)); },
  type(x, it) { var v = it.fmt === "detta" ? it.line : it.fmt === "prezzo" ? String(it.num) : it.example || it.answer; if (wrong()) { type(x, "xyz"); tick(60); if (x.over) return; if (wrong()) { type(x, "xyz"); return; } } type(x, v); tick(40); if (!x.over && !(it.write && !q("form", x.box))) say("its own answer is not accepted: " + v + " (" + it.fmt + ")"); else if (!x.result.ok) say("its own answer is wrong: " + v); },
  choose(x, it) { var bs = qa(".x-o", x.box), L = it.options.map(o => o.t || o), k = L.indexOf(it.answer); if (k < 0) say("no right answer: " + it.fmt + " " + L); fire((wrong() ? bs[rnd(bs.length)] : bs.find(b => b.textContent === L[k])) || bs[0]); },
  match(x) { var bs = qa(".x-m .x-o", x.box).filter(b => !b.disabled); if (bs.length) { fire(bs[rnd(bs.length)]); } },
  any(x) { var bs = qa("button", x.box).filter(b => !b.disabled && !b.classList.contains("x-sm") && !b.classList.contains("x-big") && !b.classList.contains("x-slow") && !b.classList.contains("x-sb")); if (bs.length) fire(bs[rnd(bs.length)]); },
  several(x, it) { var on = b => b.getAttribute("aria-pressed") === "true", bs = qa(".x-g button", x.box); bs.forEach((b, i) => { if (!!it.things[i][1] !== on(b) && !wrong()) fire(b); }); fire(q(".x-chk", x.box)); }
};
var KIND = { ordina: "build", componi: "build", abbina: "match", suoni: "match", figure: "match", lista: "several" };
var acts = x => { var it = x.it, k = KIND[it.fmt]; if (!k && it.fmt === "rispondi" && q(".x-form .x-o", x.box) && it.options) k = "choose"; if (!k) k = q("form", x.box) ? "type" : it.options ? "choose" : "any"; ACT[k](x, it); };
while (n++ < 900) {
  tick(120); flush(); if (!q(".scin")) { say("the scene is gone"); break; }
  var done = qa(".dock .next").find(b => b.textContent === "Done"); if (done) { if (!/Now you can/.test(q(".scin").textContent)) say("the last page does not say what you can do now");
    SCENES[KEY_].end.p.forEach(p => { if (!LLKnow.list("p").some(x => x.id === "p:" + p)) say("the phrase did not get into the memory (nobody asks it): " + p); }); fire(done); tick(500); flush(); break; }
  var go = q(".hero .next"); if (go) { fire(go); continue; }
  if (cur && !cur.over && cur.box.isConnected) { acts(cur); continue; }
  var c = qa(".x-cont").filter(b => !b.disabled).pop(); if (c) { fire(c); continue; }
}
if (n >= 900) say("not finished, stuck at " + heads[heads.length - 1] + (cur ? " " + cur.box.textContent.slice(0, 160) : ""));
if (!(JSON.parse(__store["lingualecta:action"] || "{}").played || {})[KEY_]) say("the scene does not count as played");
var sc = typeof SCENES === "undefined" ? null : SCENES[KEY_], fills = []; if (!sc) say("no scene with this name in the course file"); else {
  if (!sc.end.can || /^(you|now|to) |[.!]$/i.test(sc.end.can)) say("end.can is missing: what can you do now? (\"order a pizza\")"); sc.end.p.forEach(p => { if (!LS.PHRASES[p]) say("phrase without English in ll-scenes.js: " + p); });
  var x = Object.assign({ kind: sc.at }, sc), plain = sc.steps.map(s => s.spot ? s.other : s).filter(Boolean); fills = fillings(x, (sc.steps.find(s => s.spot === "p") || {}).when).map(f => f.it);
  sc.steps.forEach(s => { if (s.spot === "p" && fillings(x, s.when).length < 2) say("fewer than 2 phrases fit at " + sc.at + ", " + s.when); if (s.spot === "g" && !gramLines(x, s.step).length) say("no line for " + s.step + " at " + sc.at); });
  /* every good answer is accepted, also without accents, and every Italian word has a meaning */
  plain.forEach(f => { (f.alt || []).concat(f.answer && /dillo|traduci/.test(f.fmt) ? f.answer : []).forEach(a => { if (!LLAnswer.check(a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), [a]).ok) say("its own answer is not accepted: " + a); });
    var T = [f.line, f.target, f.before !== undefined ? LLEx.join(f.before, f.answer || (f.options || [])[0], f.after) : f.answer, f.title].concat((f.re && f.re[0]) || [], f.extra || [], (f.talk || []).map(t => t[1]), (f.menu || []).map(m => m[0]), (f.lines || []).flatMap(l => [l[0], l[2]]), (f.things || []).map(t => t[0] || t.it), (f.options || []).flatMap(o => [o.t || o, o.re && o.re[0]]), (f.pairs || []).map(p => p[0]), (f.clues || []), (f.parts || []).map(p => p[0]));
    T.forEach(t => { if (typeof t === "string" && !/^[«]?\d/.test(t)) wd(t); }); if (f.line && f.who && !f.lineEn) say("a line without English: " + f.line); });
  Object.values(sc.story || {}).forEach(s => [s.it, s.title, s.label].concat(s.fact ? s.fact[0] : []).forEach(t => t && wd(t)));
  Object.keys(RULE).forEach(r => { if (!LLGrammar.STEPS.some(x => x.id === r)) say("RULE: unknown grammar step " + r); });
  GRAM.filter(g => g.at.includes(sc.at)).forEach(g => [g.f[0], ...g.gap, g.re[0]].forEach(t => wd(t || "")));
  if (LS.BY[KEY_].big) { if (!sc.cover || !sc.story || !sc.story[0]) say("a big scene needs a cover and a first story line (story[0])"); if (Object.values(sc.story || {}).filter(x => x.fact).length !== 1) say("a big scene has one fact from the course: fact: [it, en] in one of the story parts"); if (Object.values(sc.story || {}).filter(x => x.title).length < 4) say("a big scene has 4 or 5 chapters: title in the story parts"); if (!sc.last) say("a big scene ends with a last picture: last"); }
}
if (typeof NOMEAN !== "undefined") [...NOMEAN].filter(w => !/^(luca|anna|paolo|firenze)$/.test(w)).forEach(w => say("word without a meaning in ll-words.js: " + w));
[...new Set(bad)].forEach(x => __print("!! " + x));
__print("JSON" + JSON.stringify({ heads, again, asked, spots: spots.map(x => [x.fmt, x.star, (x.ids || [])[0]]), fills, store: __store }));
})();
