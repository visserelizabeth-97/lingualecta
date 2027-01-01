/* LinguaLecta: Italian in Action. The player of a scene.
   The exercises are the same ones as everywhere: lessons/shared/ll-ex.js. A scene only says what is in them.
   The list of scenes: lessons/shared/ll-scenes.js. What happens in the scenes of a course: scenes/<course>.js.
   How to write a scene: skills/new-scene/. The rules: docs/exercises.md. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const el = h => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const root = document.documentElement, LS = window.LLScenes;
/* the drawings and the people: lessons/shared/ll-pics.js */
const { ING, PEOPLE: P } = LLPics;

/* every Italian word can be tapped for its meaning: wd() in ll-parts.js */
/* the card that opens is the one of the lessons (wordSheet in ll-parts.js). Only the word: the sentence stays as it is. These lines are what that file needs from this page */
const canSpeak = !!window.speechSynthesis, say = t => { speak(t); };
const FUNC = new Set("il lo la i gli le l' un uno una un' napoli italia america margherita marinara diavola ortolana giulia anna luca leo paolo firenze londra milano roma".split(" "));
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('div[role="button"]')) { e.preventDefault(); e.target.click(); } });

/* ---------- icons ---------- */
const ic = (d, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PLAY = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor"/></svg>';

/* ---------- voice ---------- */
const SS = window.speechSynthesis;
let itV = [], ACTIVE = null;
const loadV = () => { itV = SS ? SS.getVoices().filter(v => /^it/i.test(v.lang)) : []; if (itV.length) root.classList.remove("novoice"); };
if (SS) { loadV(); SS.onvoiceschanged = loadV; }
setTimeout(() => { if (!itV.length) root.classList.add("novoice"); }, 2500);
const good = () => itV.find(v => /premium|enhanced|natural|google/i.test(v.name)) || itV.find(v => /alice|federica|emma|elsa|luca/i.test(v.name)) || itV[0];
/* speak = now, and stops what is being said */
let VOICE = Promise.resolve();
const hush = () => { if (ACTIVE) ACTIVE.quiet(); VOICE = Promise.resolve(); if (SS) SS.cancel(); };
const speak = (t, who, slow) => { if (ACTIVE) ACTIVE.quiet(); return VOICE = utter(t, who, slow); };
function utter(t, who = "tu", slow) {
  return new Promise(res => {
    let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
    if (!SS) { setTimeout(end, 500 + t.length * 55); return; }
    SS.cancel();
    const p = P[who] || P.tu, u = new SpeechSynthesisUtterance(t);
    u.lang = p.en ? "en-GB" : "it-IT"; if (!p.en && good()) u.voice = good();
    u.pitch = p.v[0]; u.rate = p.v[1] * (slow ? .62 : .93); u.onend = end; u.onerror = end;
    setTimeout(() => { try { SS.speak(u); } catch (e) { end(); } }, 90);
    setTimeout(end, 1800 + t.length * (slow ? 190 : 125));
  });
}

const norm = s => LLAnswer.plain(s);
LLEx.voice = { say: (t, slow, who) => speak(t, who, slow), stop: hush };

/* ---------- movement: nothing jumps ---------- */
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(.22,.8,.26,1)";
const move = (n, frames, ms, o = {}) => { if (n && n.animate && !calm()) return n.animate(frames, { duration: ms, easing: EASE, ...o }); };
/* ============================================================
   WHAT IS IN A SCENE
   SCENES["course/scene"] = { at, kind, steps, end }. A step is an exercise of ll-ex.js: { fmt: "ordina", target, extra, ask, … }.
   Write the right answer first: LLEx.ready() mixes the answers, the pictures and the words.
   Every exercise may have re: [what somebody says back, English, who]. In "rispondi" each wrong answer has its own re: they react to what you really said, and you try again.
   made(x) = something happens on the screen after the answer (a pizza is made).
   Three steps are open. The app fills them for this learner:
     PRACTISE          miniscene: a word, a phrase or grammar, in turns. What went wrong in the lesson comes first
     GRAMMAR("g41.2")  the grammar step they are learning, in a line that fits this place. The name = what is asked when nothing is learned yet
     PHRASE("end", x)  an everyday phrase that fits this place and this moment. x = the exercise for everybody else
   ============================================================ */
const SCENES = {};
const PRACTISE = { spot: "any" }, GRAMMAR = step => ({ spot: "g", step }), PHRASE = (when, other) => ({ spot: "p", when, other });
/* all good answers to one sentence. SAID(LLAnswer.all("Una Margherita, per favore.", "(una|la) margherita" + PF)) = { answer, alt } */
const PF = LLAnswer.PF, ANS = LLAnswer.all, SAID = A => ({ answer: A[0], alt: A.slice(1) });

/* ---------- the grammar step of the learner ----------
   RULE = the short reminder after a mistake, per step of the grammar path (ll-grammar.js). A step without a rule here is never asked in a line of the place.
   Each course file adds its own lines to GRAM: { id, at:["street", …], f:[what the fox says (at a place of a big scene: what "who" says to you), English], who, gap:[before, word, after], en, re:[answer, English] } */
const RULE = {
  "g01.1": "Words ending in -o change to -i, words ending in -a change to -e.",
  "g41.1": "Il for a masculine word, la for a feminine word.",
  "g41.2": "For many: il becomes i, la becomes le.",
  "g08.1": "C'è means there is, for one thing. Ci sono means there are, for many.",
  "g43.1": "Non means not and goes before the verb. No is an answer, as in English.",
  "g05.1": "A describing word matches its noun: piccolo for a masculine word, piccola for a feminine word.",
  "g03.2": "For I the verb ends in -o, for you it ends in -i.",
  "g43.2": "Chi asks who, for a person. Dove asks where, for a place."
};
const GRAM = [];
/* a short way to write those lines: GR("place" or ["place", "place"], [[step, first line, English, who, before, word, after, English, answer, English], …]) */
const GR = (at, L) => L.forEach(([id, f, fEn, who, a, w, b, en, r, rEn]) => GRAM.push({ id, at: [].concat(at), f: [f, fEn], who, gap: [a, w, b], en, re: [r, rEn] }));
/* the lines of this scene (sc.at) go first, then those of the kind of place (sc.kind, places.js) */
const gramLines = (sc, id) => { const L = GRAM.filter(g => g.id === id && g.at.includes(sc.at)); return L.length ? L : GRAM.filter(g => g.id === id && g.at.includes(sc.kind)).map(g => ({ ...g, kind: 1 })); };
/* forms that learners really mix up. The other ones come from LLMake.traps */
const MIXED = { "dov'è": ["dove", "com'è"], "c'è": ["ci sono", "è"], chi: ["che", "dove"], non: ["no", "niente"], antica: ["antico", "antiche"], mangio: ["mangi", "mangia"], cerco: ["cerchi", "cerca"] };
const forms = w => { const L = (MIXED[w.toLowerCase()] || LLMake.traps([w], 2)).slice(0, 2); return /^[A-ZÀ-Ý]/.test(w) ? L.map(t => t[0].toUpperCase() + t.slice(1)) : L; };
/* it grows with the learner: choose the form, build the sentence, write the word */
function gramItem(g, sc, star) {
  const [a, w, b] = g.gap, who = sc.big || g.kind ? g.who : "volpe", en = g.en.replace(/\s*\([^)]*\)/g, ""), base = (g.en.match(/\(([^)]+)\)/) || [])[1] || "", said = LLEx.join(a, w, b), id = "g:" + g.id;
  const x = { who, line: g.f[0], lineEn: g.f[1], say: said, sent: said, why: RULE[g.id], re: [g.re[0], g.re[1], g.who], ids: [id], asks: LLKnow.stage(id) >= 0 ? [id] : [], type: "g" };
  if (star === 3) return { ...x, fmt: "scrivi", head: who === "volpe" ? "Help the fox. Write the missing word." : "", ask: en, before: a, after: b, answer: w, cue: base };
  if (star === 2) return { ...x, fmt: "ordina", ask: en, target: said, extra: forms(w).concat(LLMake.traps(said.split(" "), 1, forms(w).concat(w))) };
  return { ...x, fmt: "bene", before: a, after: b, en, options: [w, ...forms(w)], cue: base };
}

/* ---------- everyday phrases ----------
   PHR("place", "start" | "middle" | "end", [[phrase, who, what they say, English, what they say back, English], …]): the lines of a place are in places.js, those with the flavour of one story in its course file */
const PHRL = []; function PHR(at, when, L) { L.forEach(([it, who, q, qEn, re, reEn]) => PHRL.push({ at, when, id: "p:" + it, it, who, q, qEn, re: [re, reEn] })); }
const fillings = (sc, when) => { const ok = x => !when || x.when === when, own = PHRL.filter(x => x.at === sc.at && ok(x)); return [...own, ...PHRL.filter(x => x.at === sc.kind && ok(x) && !own.some(o => o.id === x.id))]; };
/* choose the answer, put the words in order, say it */
function phraseItem(x, star) {
  const c = LLCore.P[x.id], n = x.it.split(" ").length, b = { who: x.who, line: x.q, lineEn: x.qEn, say: x.it, re: [...x.re, x.who], ids: [x.id], asks: [x.id], type: "p" };
  if (star === 3) return { ...b, fmt: "dillo", ask: c.en, answer: x.it };
  if (star === 2 && n > 2) return { ...b, fmt: "ordina", ask: c.en, target: x.it, extra: LLMake.traps(x.it.split(" "), 2) };
  const L = LLMake.wrongs(c, 2); return { ...b, fmt: "rispondi", speak: 1, options: [{ t: x.it, en: c.en }, ...L.map(p => ({ t: p.it, en: p.en }))], from: ["", ...L.map(p => p.id)] };
}

/* ---------- filling an open step ---------- */
const starOf = x => !x || x.spot ? 0 : x.star || LLEx.STAR[x.fmt] || 2;
/* the best number of stars for what they know, within what this place in the scene allows: typing only in the second half, never two ★★★ in a row, one ★★★ in the last two */
function fill(step, i, p) {
  const S = p.sc.steps, late = i >= S.length / 2, max = p.was === 3 || starOf(S[i + 1]) === 3 || p.sc.big ? 2 : 3, want = n => Math.min(max, n > 1 ? 3 : n > 0 ? 2 : 1);
  const cost = f => (p.fmts[f] || 0) * 8 + (!late && LLMake.typed({ fmt: f }) ? 60 : 0) + (f === "dillo" && LLEx.quiet.mouth && !late ? 60 : 0), free = L => L.filter(x => !p.ids.has(x.id));
  const g = id => { const L = gramLines(p.sc, id.slice(2)); let n = want(LLKnow.stage(id)); if (n === 3 && !late) n = 2; return L.length ? gramItem(L[(p.sc.n || 0) % L.length], p.sc, n) : LLMake.about(id, { max, want: n, cost, typing: late, used: p.used }); };
  const f = id => { const L = fillings(p.sc, step.when).find(x => x.id === id); let n = want(LLKnow.stage(id)); if (n === 3 && !late && LLEx.quiet.mouth) n = 2; return L ? phraseItem(L, n) : LLMake.about(id, { max, want: n, cost, typing: late, used: p.used }); };
  const w = id => LLMake.about(id, { max, want: want(LLKnow.stage(id)), cost, typing: late, step: p.gram, used: p.used });
  const lines = Object.keys(RULE).filter(r => gramLines(p.sc, r).length).map(r => "g:" + r), weak = L => L.sort((a, b) => a.n - b.n || (a.d < b.d ? -1 : 1));
  if (step.spot === "g") { const d = free(LLKnow.due("g", { among: lines }))[0] || weak(free(LLKnow.list("g").filter(x => lines.includes(x.id))))[0]; return g(d ? d.id : "g:" + step.step); }
  if (step.spot === "p") { const d = LLKnow.due("p", { among: fillings(p.sc, step.when).map(x => x.id) }).filter(x => !p.ids.has(x.id))[0]; return d ? f(d.id) : step.other; }
  const MAKE = { w, g, p: f }, due = { w: free(LLKnow.due("w", { course: p.sc.course })), g: free(LLKnow.due("g")), p: free(LLKnow.due("p")) }, T = ["w", "g", "p"], from = (p.sc.n || 1) - 1 + p.spots++, turn = [0, 1, 2].map(k => T[(from + k) % 3]).filter(t => t !== p.lastSpot);
  const bad = turn.map(t => due[t].find(x => x.x)).filter(Boolean), next = turn.map(t => due[t][0]).filter(Boolean), old = turn.map(t => weak(free(LLKnow.list(t)))[0]).filter(Boolean);
  for (const d of [...bad, ...next, ...old]) { const x = MAKE[d.id[0]](d.id); if (x) { p.lastSpot = d.id[0]; return x; } }
  /* nothing learned yet: a line of this place, and after that something playful */
  if (p.spots === 1) return g(lines[(p.sc.n || 0) % lines.length] || "g:g41.1"); return LLFun.make({ ids: [], not: Object.keys(p.fmts) });
}
/* what an exercise of the story asks: words the learner has met, and the phrases of the last page. They count, and they come back when they go wrong. word: ["il portafoglio", "the wallet"] = the word it is about, when the learner may not have met it yet */
function about(x, sc) {
  if (x.asks) return x; const info = {}, P = sc.phrases || [];
  if (x.pairs) { const ids = x.pairs.map(([it, en]) => { const e = x.fmt === "figure" ? (LLPics.WORDS[it] || {}).en || "" : en, id = LLKnow.id(it, e); info[id] = { it, en: e, c: sc.course }; return id; }); return { ...x, ids, asks: ids, info, type: "w" }; }
  const right = x.fmt === "detta" ? x.line : x.target || (x.options ? (x.options[0].t || x.options[0]) : x.answer) || "", whole = x.before !== undefined ? LLEx.join(x.before, right, x.after) : right, ph = P.find(t => norm(t) === norm(whole)), met = x.before !== undefined ? wordOf(right) : "", word = x.word ? LLKnow.id(...x.word) : met && LLKnow.stage(met) >= 0 ? met : "";
  if (x.word) info[word] = { it: x.word[0], en: x.word[1], c: sc.course };
  if (ph) info["p:" + ph] = { c: sc.course };
  const asks = [ph && "p:" + ph, word].filter(Boolean); return { ...x, ids: asks, asks, info, type: (asks[0] || "w")[0], sent: x.sent || whole };
}
/* a mistake in a sentence of the story: then the word in it that they know least comes back at the end */
const weakWord = (x, used) => String(x.sent || x.line || "").split(/\s+/).map(t => wordOf(t)).filter(id => id && id.length > 5 && !/^w:(essere|avere|fare|andare|stare|questo|quello)$/.test(id) && LLKnow.stage(id) >= 0 && !used.has(id)).sort((a, b) => LLKnow.stage(a) - LLKnow.stage(b))[0];

/* ---------- pieces of a big scene ----------
   It opens the way a lesson opens: the photo fills the screen, and "Azione!" scrolls down to the first part. Then story lines, photos and exercises on one long page.
   scene.cover = { ph, line }, with steam: 1 when there is hot food in the photo; scene.story = { number of the exercise: { title, label, ph, it, en } }: the story before that exercise. title = a new chapter, with a big title as in a lesson; label = a small line above a photo in the same chapter.
   One of them has fact: [it, en], a surprising fact from the course ("Lo sapevi?").
   ph = [address, what you see, [name + licence, address], which part of the photo] */
const PARA = (it, en) => `<div class="lp" role="button" tabindex="0" data-it="${esc(it)}" data-say="${esc(it)}">${wd(it)}<span class="en">${esc(en)}</span></div>`;
/* a photo always has its credit: [name, address] */
const CRED = c => `<a class="cred" href="${c[1]}" target="_blank" rel="noopener">Photo: ${esc(c[0])}</a>`;
const PHO = (src, alt, c, pos) => `<figure class="lph"><div><img src="${src}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ""}></div>${c && c[0] ? CRED(c) : ""}</figure>`;

/* ---------- the player: a miniscene shows one exercise at a time, a big scene is one long page ----------
   scene = { steps, big, end(player, then), won } · shut = what the close button does · live = false: nothing makes a sound before the first tap (a new page may not) */
class Player {
  constructor(box, scene, shut, live) {
    this.sc = scene; this.used = new Set(); this.ids = new Set(); this.fmts = {}; this.wrong = []; this.spots = 0; this.was = 0; this.S = LLMake.session(1);
    this.r = el(`<div class="ph pp ${scene.big ? "les" : "mini"}"><div class="top"><button class="x" aria-label="Close">×</button><div class="bar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100"><i></i></div>${scene.big ? `<div class="rtools"><span class="rc"></span><button type="button" class="tbtn ent" aria-label="Show English">EN</button></div>` : ""}</div><div class="talk" aria-live="polite"></div><div class="dock"></div></div>`);
    box.append(this.r); this.talk = $(".talk", this.r); this.dock = $(".dock", this.r);
    $(".x", this.r).onclick = () => { this.stop(); shut(); };
    if (scene.big) this.tools();
    if (live) this.take(); else this.r.addEventListener("click", () => { if (ACTIVE !== this && !this.over) this.take(); }, true);
    ["touchstart", "wheel"].forEach(e => this.talk.addEventListener(e, () => { this.gy = null; }, { passive: true }));   /* the learner scrolls: stop pulling */
    this.bar(0); scene.cover ? this.hero(scene.cover) : this.run(0);
  }
  /* read aloud and EN at the top of a big scene, the same as in a lesson (ll-lesson.js). Only for the lines of the story: an exercise keeps its own sound and never shows its English by itself.
     Read aloud starts at the first line of the story on the screen, or at the last one when there is none, and goes on down */
  tools() {
    this.rd = { list: [], i: 0, state: "idle", run: 0 }; this.en = false; try { this.en = localStorage.getItem("ll-en-all") === "1"; } catch (e) {}
    const b = $(".ent", this.r), draw = () => { b.classList.toggle("on", this.en); b.setAttribute("aria-pressed", this.en); }; draw(); this.readDraw();
    b.onclick = () => { this.en = !this.en; try { localStorage.setItem("ll-en-all", this.en ? "1" : "0"); } catch (e) {} draw(); $$(".lp", this.talk).forEach(p => p.classList.toggle("on", this.en)); SFX.tap(); };
  }
  readDraw() {
    if (!SS) return; const c = $(".rc", this.r), s = this.rd.state, B = (k, name) => `<button type="button" class="tbtn${s === "idle" ? "" : " live"}" data-r="${k}" aria-label="${name}">${RICON[k]}</button>`;
    c.innerHTML = s === "idle" ? B("listen", "Read aloud") : (s === "paused" ? B("play", "Resume") : B("pause", "Pause")) + B("stop", "Stop");
    const go = { listen: () => this.read(), play: () => this.readOn(), stop: hush, pause: () => { this.rd.run++; this.rd.state = "paused"; SS.cancel(); this.unlit(); this.readDraw(); } };
    $$("button", c).forEach(b => { b.onclick = go[b.dataset.r]; });
  }
  unlit() { $$(".lp.said", this.talk).forEach(p => p.classList.remove("said")); }
  read() {
    const L = $$(".lp[data-say]", this.talk), T = this.talk.getBoundingClientRect(), k = L.findIndex(p => { const r = p.getBoundingClientRect(); return r.top >= T.top + this.head - 6 && r.top < T.bottom - 20; });
    if (!L.length) return; hush(); this.rd.list = k < 0 ? L.slice(-1) : L.slice(k); this.rd.i = 0; this.readOn();
  }
  async readOn() {
    const R = this.rd, run = ++R.run; R.state = "playing"; this.readDraw();
    for (; R.i < R.list.length; R.i++) {
      const p = R.list[R.i], T = this.talk.getBoundingClientRect(), r = p.getBoundingClientRect(); this.unlit(); p.classList.add("said");
      if (r.top < T.top + this.head || r.bottom > T.bottom) this.glide(this.talk.scrollTop + r.top - T.top - this.head - 24);
      await utter(p.dataset.say); if (run !== R.run) return;
    }
    this.quiet();
  }
  /* any other sound stops the reading */
  quiet() { const R = this.rd; if (!R || R.state === "idle") return; R.run++; R.state = "idle"; this.unlit(); this.readDraw(); }
  stop() { this.quiet(); this.over = true; if (ACTIVE === this) ACTIVE = null; hush(); closePop(); this.talk.innerHTML = ""; }
  bar(p) { $(".bar i", this.r).style.width = Math.max(3, p * 100) + "%"; $(".bar", this.r).setAttribute("aria-valuenow", Math.round(p * 100)); }
  take() { ACTIVE = this; }
  get live() { return ACTIVE === this; }
  /* the bar at the top lies over the page of a big scene */
  get head() { return this.sc.big ? $(".top", this.r).offsetHeight : 0; }
  /* one soft scroll. A new goal on the way only bends it, so two movements never pull at the same time */
  glide(y) { const T = this.talk; if (calm()) { T.scrollTop = y; return; } const run = this.gy == null; this.gy = Math.max(0, y); if (!run) return; let at = T.scrollTop, was = 0;
    const f = now => { if (this.gy == null) return; const dt = was ? Math.min(50, now - was) : 16, d = this.gy - at; was = now; at += d * (1 - Math.exp(-dt / 95)); if (Math.abs(d) < 1) { T.scrollTop = this.gy; this.gy = null; return; } T.scrollTop = at; requestAnimationFrame(f); }; requestAnimationFrame(f); }
  /* a little too high for the screen? Then the photo gives up exactly that much, down to 112 px. What is still longer scrolls */
  fit() { const c = this.card, d = c && $(".tl1 .lph div", c); if (!d) return; const now = d.offsetHeight, goal = this.ph && this.ph.d === d ? this.ph.h : now, over = Math.ceil(c.offsetHeight - now + goal - (this.talk.clientHeight - this.head));
    const h = Math.min(goal, Math.max(112, goal - over)); if (over > 0 && h < goal) { this.ph = { d, h }; d.style.height = h + "px"; } }
  /* hold: the page stays at the start of this part until the learner touches it */
  down() { const c = this.card; if (!c) return; requestAnimationFrame(() => { this.fit(); const T = this.talk, h = this.head, end = T.scrollHeight - T.clientHeight, a = this.asked && this.asked.isConnected ? c.getBoundingClientRect().top - this.asked.getBoundingClientRect().top : 0, top = Math.max(0, c.offsetTop - a - h); this.glide(Math.min(end, this.hold || this.done || c.offsetHeight + a <= T.clientHeight - h ? top : end)); }); }
  /* an empty place for the next exercise: a miniscene clears the screen, a big scene goes on below, until the story has ended */
  part() { this.gy = null; this.hold = true; if (!this.sc.big || this.ended) { this.talk.innerHTML = ""; this.talk.scrollTop = 0; } else $$(".x-cont", this.talk).forEach(b => b.remove());
    this.card = el(`<div class="${this.sc.big && !this.ended ? "lcard" : "mx"}"></div>`); this.card.addEventListener("pointerdown", () => { this.hold = false; }, { once: true }); this.talk.append(this.card); return this.card; }
  html(h) { const w = el(`<div>${h}</div>`); this.card.append(w); $$(".lp", w).forEach(b => { if (this.en) b.classList.add("on"); b.onclick = e => { if (e.target.closest(".w")) return; b.classList.toggle("on"); speak(b.dataset.it); }; }); return w; }
  add(n) { this.card.append(n); this.down(); return n; }
  /* a photo and one line of the story, then Continue (not at the start of the scene: see run). The exercise comes after that tap, so its sound never plays while the learner still reads */
  tale(s) { this.html(`${s.title ? `<h2 class="lh" lang="it">${wd(s.title)}</h2>` : s.label ? `<p class="lab" lang="it">${wd(s.label)}</p>` : ""}${s.ph ? PHO(...s.ph) : ""}${PARA(s.it, s.en)}${s.fact ? `<div class="fact"><p class="lab" lang="it">Lo sapevi?</p>${PARA(...s.fact)}</div>` : ""}`).classList.add("tl1"); }
  /* the same opening as a lesson */
  hero({ ph: [src, alt, c, pos], line, steam }) {
    const T = this.talk, h = el(`<div class="hero"><img class="himg" src="${src}" alt="${esc(alt)}" style="object-position:${pos || "50% 50%"}">${steam ? '<div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>' : ""}${CRED(c)}<div class="herotext"><p class="kicker">${ic(LS.CIAK, 17)}Italian in Action</p><h1 lang="it">${wd(this.sc.title)}</h1><p class="titleen">${esc(this.sc.titleEn)}</p><p class="hlede">${esc(line)}</p></div><button class="next ice" lang="it">Azione!</button></div>`), R = this.r.classList; T.append(h); R.add("onhero", "dark");
    const see = () => R.toggle("dark", h.offsetHeight - T.scrollTop > this.head); T.addEventListener("scroll", see, { passive: true });
    $(".next", h).onclick = e => { this.take(); h.style.height = h.offsetHeight + "px"; e.currentTarget.remove(); R.remove("onhero"); this.run(0); };
  }
  run(i, told) {
    if (this.over) return; const L = this.sc.steps; if (i === L.length) return this.last();
    const t = (this.sc.story || {})[i]; if (t && i && !told) { this.asked = null; this.part(); this.tale(t); const b = el('<button type="button" class="x-cont">Continue</button>'); b.onclick = () => { b.disabled = true; hush(); this.run(i, true); }; this.add(b); return; }
    const s = L[i], x = about(s.spot ? fill(s, i, this) : s, this.sc), fmt = x.fmt; x.star = starOf(x); this.was = x.star; this.fmts[fmt] = (this.fmts[fmt] || 0) + 1; (x.ids || []).forEach(id => this.ids.add(id)); if (x.sent) this.used.add(x.sent); if (x.type === "g" && x.ids[0]) this.gram = x.ids[0];
    /* flow: 1 on the exercise before = its last line is a question and this exercise is the answer. No Continue in between, and the question stays on the screen */
    const q = this.sc.big && i && L[i - 1].flow ? $$(".x-why,.x-who", this.card) : []; this.asked = [...q].find(n => n.matches(".x-why")) || q[q.length - 1];
    /* the very first line of the story stands above the first exercise, without Continue. The voice then waits for a tap: the learner is still reading */
    let c = this.part(); const start = !i && t; if (start) { this.tale(t); c = el("<div></div>"); this.card.append(c); } c.dataset.spot = s.spot || "";
    LLEx.open(c, LLEx.ready(x), { live: this.live && !start, moved: () => this.down(), next: () => this.run(i + 1), done: res => { this.hold = false; this.bar((i + 1) / L.length);
      const fresh = (x.asks || []).filter(id => id[0] === "p" && (this.sc.phrases || []).includes(id.slice(2)) && LLKnow.stage(id) < 0), ids = this.S.answer(x, res); fresh.forEach(id => this.plus(id, c)); if (!res.ok && !res.free && !ids.length) { const w = weakWord(x, new Set(this.wrong.map(y => y.id))); if (w) ids.push(w); } ids.forEach(id => this.wrong.push({ id, star: x.star, fmt })); } }); this.down();
  }
  /* a phrase of the scene (end.p) that the learner just said, built or wrote, for the first time ever: it is saved now, and a green label right under it says so. Nowhere else, also not on the last page.
     On the screen stands something else than the phrase (another good answer)? Then the phrase stands in the label. A tap opens its card */
  plus(id, c) {
    const it = id.slice(2), all = [...c.querySelectorAll(".x-mine,.x-line,.x-in,.x-why")], n = all[all.length - 1]; LLKnow.save(id, { c: this.sc.course }); if (!n) return;
    const same = all.some(m => norm(m.value || (m.matches(".x-line") ? [...m.children].map(t => t.textContent).join(" ") : m.textContent)).includes(norm(it)));
    if (same && n.matches(".x-mine")) { const u = el(`<span class="uph" role="button" tabindex="0" data-ph="${esc(it)}"></span>`); u.append(...n.childNodes); n.append(u); }
    const b = el(`<button type="button" class="plus1" data-ph="${esc(it)}">${ic('<path d="m5 12.500 4.500 4.500L19 7.500"/>', 15)}<span>Added to your phrases${same ? "" : `<i lang="it">${esc(it)}</i>`}</span></button>`); b.onclick = () => phraseSheet(it); (n.closest(".x-form") || n).after(b); this.down();
  }
  /* the end of the story: the last picture and Continue. After that tap the fox asks about the mistakes, right below it (ll-again.js), and the questions go on below on the same page. Then the last page.
     A miniscene has no last picture: there the fox comes after the Continue of the last exercise, and the questions take turns on the screen, like its exercises */
  last() { this.asked = null; const L = this.sc.last, end = () => { if (!this.over) this.finish(); };
    const go = () => LLAgain.run({ here: this.card, page: this.sc.big, place: () => { if (!this.sc.big) this.ended = true; return this.part(); }, wrong: this.wrong.filter(y => LLKnow.stage(y.id) >= 0), used: this.used, session: this.S, step: this.gram, base: "../images/", track: $(".bar", this.r), moved: first => { this.hold = !!first; this.down(); }, end, none: end });
    if (!L) return go(); this.part(); this.html(L()); const b = el('<button type="button" class="x-cont">Continue</button>'); b.onclick = () => { b.remove(); go(); }; this.add(b); }
  finish() { hush(); if (this.rd) $(".rtools", this.r).hidden = true; this.bar(1); this.ended = true; this.part(); this.done = true; this.over = true; ACTIVE = null; this.dock.innerHTML = ""; this.sc.end(this, () => { const b = el('<button class="next">Done</button>'); b.onclick = this.sc.won; this.dock.append(b); this.down(); }); }
}
const confetti = p => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const c = el(`<div class="conf" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 29) % 100}%;background:${["#2f6aa8", "#f2c14e", "#2f8060", "#d9442b", "#8fc3dd"][i % 5]};animation-delay:${(i % 9) * .09}s;transform:rotate(${i * 40}deg)"></i>`).join("")}</div>`); p.r.append(c); setTimeout(() => c.remove(), 3200); };

/* made: APPEAR(drawing) = when everything is right, this drawing appears under the answers (the mammoth that Leo draws) */
const APPEAR = svg => x => { const g = x.$(".x-g"), p = el(`<div class="pie">${svg}</div>`); $$(".dim,.noo", g).forEach(b => b.remove()); g.after(p); move(p, [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], 420); x.o.moved && x.o.moved(); };
/* ---------- the kit for the last picture of a big scene. The standard: "Drawings" in docs/visuals.md. y = the ground under it ---------- */
/* the air: from top to bottom, with a soft light at (x, y). First thing in the drawing */
const SKY = (top, low, x, y, sun = "#fff3c4") => `<defs><linearGradient id="skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient><radialGradient id="skB"><stop offset="0" stop-color="${sun}"/><stop offset=".22" stop-color="${sun}" stop-opacity=".75"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="270" fill="url(#skA)"/><circle cx="${x}" cy="${y}" r="80" fill="url(#skB)"/><circle cx="${x}" cy="${y}" r="17" fill="${sun}"/>`;
const CLOUD = (x, y, s = 1, c = "#fff", o = .85) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-34 8q-12 0-12-8t11-8q2-11 14-11 8 0 12 6 5-4 12-1 6 2 6 7 13-1 14 7 0 8-10 8z" fill="${c}"/><path d="M-34 8q-12 0-12-8 10 4 28 2t60-2q2 8-9 8z" fill="#7f94a8" opacity=".22"/></g>`;
const CYPRESS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="0" rx="15" ry="3" fill="#2b2417" opacity=".2"/><path d="M-2-8h4v9h-4z" fill="#6b4a2c"/><path d="M0-78q13 34 10 60-2 12-10 12t-10-12q-3-26 10-60z" fill="#3f6b45"/><path d="M0-78q13 34 10 60-2 12-10 12 8-34 0-72z" fill="#2c5035"/><path d="M-5-28q-1-16 3-30M-2-16q0-8 2-14" stroke="#6f9a63" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
const TREE = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="0" rx="22" ry="4" fill="#2b2417" opacity=".2"/><path d="M-3 0q2-14 0-26h7q-2 12 1 26z" fill="#7a5230"/><circle cx="-11" cy="-31" r="13" fill="#4f8a4c"/><circle cx="12" cy="-32" r="14" fill="#3f7343"/><circle cx="0" cy="-44" r="16" fill="#5b9854"/><path d="M-10-50q5-7 12-7M-20-34q1-6 6-8" stroke="#a3cc8c" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`;
/* tufts of grass and small flowers: [[x, y], …] */
const GRASS = (L, c = "#5d8a4e") => L.map(([x, y], i) => `<path d="M${x} ${y}q-2-5-5-7M${x} ${y}q0-6 1-9M${x} ${y}q2-5 5-6" stroke="${c}" stroke-width="1.600" fill="none" stroke-linecap="round"/>${i % 3 ? "" : `<circle cx="${x + 7}" cy="${y - 5}" r="2.200" fill="${i % 2 ? "#f2c14e" : "#fff"}"/>`}`).join("");
const SHADOW = (x, y, rx, ry = 6) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2b2417" opacity=".2"/>`;
/* you, seen from behind, walking home. (x, y) is between the feet */
const WALKER = (x, y, s = 1) => `<g class="walk"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="0" rx="30" ry="5" fill="#2b2417" opacity=".22"/><rect class="lg1" x="-13" y="-36" width="11" height="36" rx="5" fill="#33476b"/><rect class="lg2" x="2" y="-36" width="11" height="36" rx="5" fill="#2b3c5c"/><path d="M-22-82q22-12 44 0l3 50q-25 8-50 0z" fill="#e8dccb"/><path d="M12-86q6 1 10 4l3 50q-7 2.500-14 3.500 7-28 1-57.500z" fill="#c9b99f"/><path d="M-22-80q-9 20-6 38M22-80q9 20 6 38" fill="none" stroke="#e8dccb" stroke-width="9" stroke-linecap="round"/><path d="M26-72q5 16 2 30" fill="none" stroke="#c9b99f" stroke-width="3" stroke-linecap="round"/><circle cx="-28" cy="-39" r="4.600" fill="#d79f77"/><circle cx="28" cy="-39" r="4.600" fill="#c68d63"/><path d="M-13-88q13 7 26 0l2 6q-15 8-30 0z" fill="#c8513a"/><circle cx="0" cy="-101" r="15" fill="#4a2c1d"/><path d="M-15-101q-1 22 15 22t15-22z" fill="#4a2c1d"/><path d="M-9-109q4-5 10-5M-10-100q0 9 3 15M-3-101q0 10 1 17M5-101q1 9-1 17" fill="none" stroke="#7d5236" stroke-width="1.700" stroke-linecap="round"/><rect x="-18" y="-76" width="36" height="42" rx="10" fill="var(--v)"/><path d="M8-76q10 0 10 10v22q0 10-10 10 5-20 0-42z" fill="var(--vd)" opacity=".7"/><path d="M-5-76q0-5 5-5t5 5" fill="none" stroke="var(--vd)" stroke-width="2.400"/><rect x="-12" y="-56" width="24" height="15" rx="5" fill="var(--v2)"/><path d="M-9-52h18" stroke="var(--vd)" stroke-width="1.200"/><circle cx="4" cy="-50.500" r="1.300" fill="#f2c14e"/><path d="M-18-66h36" stroke="var(--vd)" stroke-width="2.400"/><path d="M-13-70q1-3 5-3" stroke="#fff" stroke-width="1.800" opacity=".5" fill="none" stroke-linecap="round"/></g></g>`;
/* the drawing of the last page: 400 x 270 */
const LAST = (alt, d) => `<div class="lfig"><svg viewBox="0 0 400 270" role="img" aria-label="A drawing: ${alt}">${d}</svg></div>`;
