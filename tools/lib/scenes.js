/* Plays one scene of Italian in Action to the end, for check.py. args: key seed saved-progress(JSON or "")
   The robot sometimes answers wrong first, then uses "Show the answer". Prints !! for every problem, JSON {…} at the end. */
(function () {   /* inside a function: the page has its own names */
var A = __ARGS, KEY_ = A[0], rs = +A[1] || 1, rnd = n => { rs = (rs * 48271) % 2147483647; return rs % n; };
globalThis.__store = A[2] ? JSON.parse(A[2]) : {}; __seed(rs * 77);
location.pathname = "/scenes/"; location.search = "?s=" + KEY_ + "&from=lesson"; __parsePage(__read("index.html"));
var fills = [], bad = [], say = x => bad.push(x), tick = ms => { for (var i = 0; i < ms; i += 40) { __advance(40); drainMicrotasks(); } };
var flush = () => { LOG.forEach(x => { if (/^(ERR|console)/.test(x) && !/ stop$/.test(x)) say(x); }); LOG = LOG.filter(x => /^say /.test(x)); };
if (typeof setUnhandledRejectionCallback === "function") setUnhandledRejectionCallback((p, e) => { if (e !== "stop") say("REJECTED " + e + " line " + (e && e.line)); });
Object.getPrototypeOf(document.body).scrollTo = () => {};
var make = document.createElement; document.createElement = t => { var e = make(t); if (t === "template") e.content = e; return e; };
document.head.append = s => { try { __loadString(__read(s.src)); s.onload(); } catch (e) { say(s.src + " " + e + " line " + e.line); s.onerror && s.onerror(); } };
document.querySelectorAll("script").forEach(s => { try { __loadString(__read(s.getAttribute("src"))); } catch (e) { say("LOADERR " + s.getAttribute("src") + " " + e + " line " + e.line); } });
__advance(50); drainMicrotasks(); tick(400);
var q = (s, r) => (r || document).querySelector(s), qa = (s, r) => [...(r || document).querySelectorAll(s)], vis = e => e && !e.disabled && !e.hidden;
var scr = () => { var c = qa(".lcard"); return c.length ? c[c.length - 1] : q(".mx"); };
var seen = [], cur = null, heads = [], n = 0;
function type(f) { var i = q("input,textarea", f), b = q(".fb b[lang]", f);
  if (!b) { if (rnd(3) === 0) { i.value = "xyz"; __fire(f, "submit"); tick(80); } var s = qa(".sbtn", f).find(x => /Show the answer/.test(x.textContent)); if (s) __fire(s, "click"); tick(40); if (!q("button[type=submit]", f)) return;   /* a price: the answer is just given */ b = q(".fb b[lang]", f); if (!b) return say("no answer shown: " + f.textContent.slice(0, 80)); }
  if (!b) return; i.value = b.textContent; if (i.oninput) i.oninput({}); __fire(f, "submit"); tick(40);
  if (f.isConnected && q("button[type=submit]", f)) say("its own answer is not accepted: " + b.textContent); }
var last = "", same = 0;
while (n++ < 900) {
  tick(200); flush(); var o = q(".scin"); if (!o) { say("the scene is gone"); break; }
  var s = scr(); if (!s) { var go = q(".hero .next", o); if (go) __fire(go, "click"); continue; }
  if (s !== cur) { if (cur) seen.push(cur.__t); cur = s; s.__t = ""; }
  var h = q(".xh b", s), ht = h ? h.textContent : ""; if (heads[heads.length - 1] !== ht && ht) heads.push(ht);
  LOG.forEach(x => { s.__t += " " + x.slice(4).replace(/@.*$/, ""); }); LOG = []; s.__t += " " + s.textContent.replace(/\s+/g, " ").slice(0, 900);
  var sig = o.outerHTML.length + ht + s.__k; if (sig === last) { if (++same > 60) { say("stuck at: " + ht + " | " + s.textContent.slice(-120)); break; } } else { same = 0; last = sig; }
  var done = qa(".next").find(b => b.textContent === "Done"); if (done) { if (cur) seen.push(cur.__t); SCENES[KEY_].end.p.forEach(p => { if (!LLKnow.list("p").some(x => x.id === "p:" + p)) say("the phrase did not get into the memory: " + p); }); __fire(done, "click"); tick(500); flush(); break; }
  var f = q(".tf", s); if (f && q("button[type=submit]", f)) {
    if (/^Write the missing word/.test(ht) && !f.__c && !q(".xh span", s)) { f.__c = 1; type(f); var w = norm(q("input", f).value), k = seen.filter(t => norm(t).split(" ").includes(w)).length; if (k < 2) say("«" + w + "» must be typed, but was only in " + k + " exercises before"); continue; }
    type(f); continue; }
  var sp = qa(".sbtn", s).find(x => /can't speak/.test(x.textContent)); if (sp && !q(".op", s)) { __fire(sp, "click"); continue; }
  var sg = qa(".shop button", s); if (sg.length && q(".next.chk", o)) { var no = sg.filter(b => b.classList.contains("no")); if (!s.__l) { s.__l = 1; sg.forEach(b => __fire(b, "click")); } else no.forEach(b => __fire(b, "click")); __fire(q(".next.chk", o), "click"); continue; }
  /* the words in order, after two mistakes: the answer is on the screen */
  var bh = q(".fb b[lang]", s), ch = qa(".chips button[data-k]", s); if (bh && ch.length) { var want = bh.textContent.split(" ")[qa(".lineb button", s).length], hit = ch.find(b => !b.disabled && b.textContent === want); if (hit) { __fire(hit, "click"); continue; } }
  var C = [...qa(".op", s), ...qa(".abb .abbt", s), ...qa(".chs button", s), ...qa(".toks button", s), ...qa(".slip button", s), ...qa(".seg button", s), ...qa(".chips button", s), ...qa(".dock .next", o)].filter(b => vis(b) && !b.classList.contains("ok") && (b.style.pointerEvents !== "none"));
  if (C.length) __fire(C[rnd(C.length)], "click");
}
if (n >= 900) say("not finished after " + n + " steps at " + heads[heads.length - 1]);
var won = (JSON.parse(__store["lingualecta:action"] || "{}").played || {}); if (!won[KEY_]) say("the scene does not count as played");
var sc = typeof SCENES === "undefined" ? null : SCENES[KEY_]; if (!sc) say("no scene with this name in the course file"); else { if (!sc.end.can || /^(you|now|to) |[.!]$/i.test(sc.end.can)) say("end.can is missing: what can you do now? (\"order a pizza\")"); if (!/Now you can/.test(seen.join(" "))) say("the last page does not say what you can do now"); sc.end.p.forEach(p => { if (!LS.PHRASES[p]) say("phrase without English in ll-scenes.js: " + p); });
  var plain = sc.steps.map(f => f.spot ? f.other : f).filter(Boolean), spots = sc.steps.filter(f => f.spot);
  if (!LS.BY[KEY_].big && plain.length !== 5) say(plain.length + " exercises (a miniscene has 5: 1 to 2 minutes, and a phrase spot)");
  if (LS.BY[KEY_].big) { var mt = plain.map((f, i) => f.words ? i : -1).filter(i => i >= 0); if (mt.length > 1) say(mt.length + " times «Ascolta e abbina»: one at most in a big scene"); if (mt.length && mt[0] < 2) say("«Ascolta e abbina» comes after at least two other exercises"); } else if (plain[0].words) say("a scene does not start with «Ascolta e abbina»: first something happens");
  /* every good answer is accepted, also without accents, and has a meaning for every word */
  plain.forEach(f => (f.all || []).forEach(a => { wd(a); if (!fits(a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), [a])) say("its own answer is not accepted: " + a); }));
  plain.forEach(f => { if (f.words && f.words !== 4) say("F.match has " + f.words + " words, it must be 4"); });
  if (LS.BY[KEY_].big) { if (plain.length > 11) say(plain.length + " exercises (a big scene has 9 to 11: 6 minutes)"); if (!sc.cover || !sc.story || !sc.story[0]) say("a big scene needs a cover and a first story line (story[0])"); if (Object.values(sc.story || {}).filter(x => x.fact).length !== 1) say("a big scene has one fact from the course: fact: [it, en] in one of the story parts"); if (Object.values(sc.story || {}).filter(x => x.title).length < 4) say("a big scene has 4 or 5 chapters: title in the story parts"); if (!plain[0].simple) say("the first exercise of a big scene is simple: F.reply(who, question, English, two answers, title, 1)"); }
  plain.forEach(f => { if (f.hear && f.hear.split(" ").length > 8) say("F.choose: " + f.hear.split(" ").length + " words is too long to hear at once (8 at most): " + f.hear); });
  var fx = Object.values(SCENES).flatMap(x => x.steps.map(f => f.spot ? f.other : f)).filter(f => f && f.bad).map(f => f.bad); fx.forEach((b, i) => { if (fx.findIndex(x => x[0] === b[0] || x[2] === b[2]) !== i) say("F.fix: «" + b[0] + "» is wrong in two scenes of this course, take another word"); }); if (fx.length > 2 && new Set(fx.map(b => b[1])).size === 1) say("F.fix: the wrong word is always word " + (fx[0][1] + 1) + " of the sentence");
  var ty = plain.findIndex(f => f.types); if (ty >= 0 && ty < plain.length / 2) say("exercise " + (ty + 1) + " asks to type; typing comes in the second half, with words the learner has met");
  Object.keys(RULE).forEach(r => { if (!LLGrammar.STEPS.some(x => x.id === r)) say("RULE: unknown grammar step " + r); if (!GRAM.some(g => g.id === r && (g.at.includes(sc.at) || g.at.includes(sc.kind)))) say("no line for grammar step " + r + " at " + sc.at); });
  /* the phrase spot: one per scene, at least 3 phrases fit there, and none of them is asked elsewhere in the scene */
  if (spots.length !== 1) say(spots.length + " phrase spots: every scene has one, F.phrase(\"start\" | \"middle\" | \"end\")");
  spots.forEach(s => { var L = fillings({ at: sc.at, kind: sc.kind || sc.at }, s.when); fills = L.map(x => x.it); if (LS.BY[KEY_].big && !s.other) say("the phrase spot of a big scene needs an exercise for everybody else: F.phrase(\"" + s.when + "\", F.…)"); if (L.length < 2) say("only " + L.length + " phrases fit at " + sc.at + ", " + s.when + ": at least 2");
    var asked = plain.flatMap(f => (f.all || []).slice(0, 1).map(norm)); L.forEach(x => { if (!LLCore.P[x.id]) say("PHR: unknown phrase " + x.it); if (asked.includes(norm(x.it))) say("«" + x.it + "» is already asked in this scene"); [x.q, x.re[0], x.it].forEach(wd); }); }); }
if (typeof GRAM !== "undefined") GRAM.filter(g => sc && g.at.includes(sc.at)).forEach(g => [g.f[0], ...g.gap, g.re[0]].forEach(x => wd(x || "")));
if (typeof NOMEAN !== "undefined") NOMEAN.forEach(w => say("word without a meaning in ll-words.js: " + w));
[...new Set(bad)].forEach(x => __print("!! " + x));
__print("JSON" + JSON.stringify({ heads, reward: !!q(".rwd"), fills, store: __store }));
})();
