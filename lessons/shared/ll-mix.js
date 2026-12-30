/* LinguaLecta: exercises that COMBINE words, phrases and grammar the learner has already met (lessons/shared/ll-mix.js).
   Used by ll-make.js, which makes the questions for Practise and the scenes. Test: python3 tools/mix.py

   How it works
   1  Sentences are BUILT, not cut up. A frame ("Quanto costa" + the thing) is filled with words from the lists below.
      So of every word in a sentence we know: which word it is, which grammar step it needs, which phrase it belongs to,
      and what somebody writes who does not know that step yet. That last one gives honest wrong answers AND tells afterwards what went wrong.
   2  Only what the learner has met is used, and at most ONE thing in a sentence is still new to them.
   3  A round follows one grammar step. Other steps only turn up when they are known already.
   4  Every part counts by itself: "borsa" for "borse" = the word is right, the ending is not.
   5  Listening too: in what you only hear, known words, phrases and grammar come back. Only what you had to understand is scored.

   LLMix.round({ n, kinds, step })   n exercises, from easy to hard. kinds = only these formats (LLMix.HEAR = only listening). step = the grammar step to follow
   LLMix.grade(item, given)          { ok, slip, parts:[{ id, ok }], fix, hint }. given = the text, or the number of the option or word that was tapped
   LLMix.session()                   .answer(item, given) grades AND writes to the memory (ll-know.js). One session per round
   LLMix.about(id, { min, max })     one exercise about this word, phrase or step, together with other things that are known
   LLMix.add([{ it, en }])           sentences of a course, only for listening
   LLMix.all() · eligible()          every sentence · the ones this learner can have now

   An item: { fmt, ids (everything in it), asks (what is scored), heard (only heard), helped, s (the sentence), and what the format needs }
     senti     hear it, choose the meaning           options:[{ t, miss }], ok
     completa  choose the missing word               before, after, options, ok, cue, en (only when it is needed)
     ascolta   hear it, choose the missing word      the same, with line
     ordina    build it from the English             tiles, head · componi = build what you hear: tiles, line
     errore    tap the wrong word                    toks, ok (its number), fix
     scrivi    type the missing word                 before, after, answer, cue
     cambia    now there are more (or just one)      from, answer, before, after
     detta     type what you hear                    line
     traduci   type the Italian                      ask
     dillo     say the Italian                       ask
   To add: a word = one line in NOUNS, ADJ or VERBS. A frame = one line in frames(). The test then checks every sentence. */
(function(){
"use strict";
const K = window.LLKnow, C = window.LLCore, G = window.LLGrammar;

/* ---------- the words. it|gender|many|English|many|kinds.  ~ = not one of the 300 words, but easy: it is never scored.  1 = only one, 2 = only many ---------- */
const NOUNS = `
borsa|f|borse|bag|bags|shop thing
vestito|m|vestiti|dress|dresses|shop
scarpa|f|scarpe|shoe|shoes|shop 2
macchina|f|macchine|car|cars|shop own
bicicletta|f|biciclette|bicycle|bicycles|shop own
telefono|m|telefoni|phone|phones|shop thing own
libro|m|libri|book|books|shop thing own
sedia|f|sedie|chair|chairs|shop
letto|m|letti|bed|beds|shop
tavolo|m|tavoli|table|tables|shop
chiave|f|chiavi|key|keys|thing
lettera|f|lettere|letter|letters|thing
regalo|m|regali|present|presents|thing
biglietto|m|biglietti|ticket|tickets|thing order
bicchiere|m|bicchieri|glass|glasses|thing
birra|f|birre|beer|beers|order drink
caffè|m|caffè|coffee|coffees|order drink
pizza~|f|pizze|pizza|pizzas|order food
gelato~|m|gelati|ice cream|ice creams|order food
vino|m||wine||drink 1
latte|m||milk||drink 1
pane|m||bread||food 1
formaggio|m||cheese||food 1
pasta|f||pasta||food 1
carne|f||meat||food 1
stazione|f|stazioni|station|stations|place
museo|m|musei|museum|museums|place nice
banca|f|banche|bank|banks|place town
farmacia|f|farmacie|pharmacy|pharmacies|place town
albergo|m|alberghi|hotel|hotels|place town nice
chiesa|f|chiese|church|churches|place town nice
negozio|m|negozi|shop|shops|place town
supermercato|m|supermercati|supermarket|supermarkets|place town
ospedale|m|ospedali|hospital|hospitals|place
spiaggia|f|spiagge|beach|beaches|place nice
bambino|m|bambini|boy|boys|person
donna|f|donne|woman|women|person
medico|m|medici|doctor|doctors|person
gatto~|m|gatti|cat|cats|animal
cane~|m|cani|dog|dogs|animal
lupo|m|lupi|wolf|wolves|animal
orso|m|orsi|bear|bears|animal
porta|f|porte|door|doors|open
finestra|f|finestre|window|windows|open`;
const ADJ = `
nuovo|new|shop place
vecchio|old|shop place
bello|beautiful|shop place
rosso|red|shop
nero|black|shop animal
bianco|white|shop animal
grande|big|place animal
piccolo|small|place animal
moderno|modern|place
stanco|tired|person
malato|ill|person
alto|tall|person
famoso|famous|person place`;
/* infinitive|I|you|he, she|they|English: I|you|he, she|they|the step of one and many|what comes after it */
const VERBS = `
mangiare|mangio|mangi|mangia|mangiano|am eating|are eating|is eating|are eating|g03.1|food
cercare|cerco|cerchi|cerca|cercano|am looking for|are looking for|is looking for|are looking for|g03.1|thing
aspettare|aspetto|aspetti|aspetta|aspettano|am waiting for|are waiting for|is waiting for|are waiting for|g03.1|person
bere|bevo|bevi|beve|bevono|am drinking|are drinking|is drinking|are drinking|g04.1|drink
vedere|vedo|vedi|vede|vedono|see|see|sees|see|g04.1|animal
aprire|apro|apri|apre|aprono|am opening|are opening|is opening|are opening|g04.1|open
chiudere|chiudo|chiudi|chiude|chiudono|am closing|are closing|is closing|are closing|g04.1|open`;

const lines = t => t.trim().split("\n").map(l => l.split("|"));
const N = lines(NOUNS).map(p => { const k = p[5].split(" "), it = p[0].replace("~", ""); return { it, id: /~/.test(p[0]) ? "" : "w:" + it, g: p[1], pl: p[2], en: p[3], ens: p[4], k: k.filter(x => !/\d/.test(x)), one: !k.includes("2"), many: !k.includes("1") }; });
const A = lines(ADJ).map(p => { const o = /o$/.test(p[0]), st = p[0].slice(0, -1), h = /[cg]$/.test(st) ? "h" : ""; return { it: p[0], id: "w:" + p[0], en: p[1], k: p[2].split(" "),
  f: o ? { m: p[0], f: st + "a", mm: p[0] === "vecchio" ? "vecchi" : st + h + "i", ff: st + h + "e" } : { m: p[0], f: p[0], mm: st + "i", ff: st + "i" } }; });
const V = lines(VERBS).map(p => ({ it: p[0], id: "w:" + p[0], io: p[1], tu: p[2], lui: p[3], loro: p[4], en: { io: p[5], tu: p[6], lui: p[7], loro: p[8] }, inf: "to " + p[5].replace(/^am /, "").replace(/^(\w+?)ing\b/, (_, a) => ({ clos: "close", eat: "eat" })[a] || a), step: p[9], k: p[10] }));
const of = k => N.filter(n => n.k.includes(k));

/* ---------- small tools ---------- */
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const plain = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").replace(/[.!?,;:«»"()…]/g, " ").replace(/'\s*/g, "' ").replace(/\s+/g, " ").trim();
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const kind = id => id[0];
/* one letter wrong, missing, extra or swapped */
function near(a, b) { if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2); }

/* ---------- words in a sentence. A word: { t, w: id of the word, p: id of the phrase, g: { step: [what you write without that step] }, cue, base, z: comma after it, j: stuck to the next word } ---------- */
const lo = w => /^(s[^aeiou]|z|ps|gn|x|y)/.test(w), vow = w => /^[aeiou]/.test(w);
function the(n, many) { const w = many ? n.pl : n.it;
  if (many) return n.g === "f" ? { t: "le", g: { "g41.2": ["i"] } } : lo(w) || vow(w) ? { t: "gli" } : { t: "i", g: { "g41.2": ["le"] } };
  return vow(w) ? { t: "l'", j: 1 } : n.g === "f" ? { t: "la", g: { "g41.1": ["il"] } } : lo(w) ? { t: "lo" } : { t: "il", g: { "g41.1": ["la"] } }; }
function a(n) { return n.g === "f" ? vow(n.it) ? { t: "un'", j: 1 } : { t: "una" } : { t: lo(n.it) ? "uno" : "un" }; }
function noun(n, many) { const t = many ? n.pl : n.it, o = many ? n.it : n.pl; return { t, w: n.id, n, many: !!many, g: o && o !== t ? { "g01.1": [o] } : {}, cue: many ? n.ens : n.en }; }
function adj(x, n, many) { const f = x.f, me = many ? (n.g === "f" ? "ff" : "mm") : n.g, t = f[me], st = many ? "g05.2" : "g05.1";
  const bad = uniq((many ? [n.g === "f" ? f.mm : f.ff, f[n.g]] : [n.g === "f" ? f.m : f.f]).filter(y => y !== t)); return { t, w: x.id, a: x, g: bad.length ? { [st]: bad } : {}, cue: x.en }; }
function verb(v, who) { const o = { io: "tu", tu: "io", lui: "loro", loro: "lui" }[who]; return { t: v[who], w: v.id, v, who, g: { [who === "io" || who === "tu" ? "g03.2" : v.step]: [v[o]] }, cue: v.inf }; }
const is = many => many ? { t: "sono", g: { "g02.2": ["hanno"] } } : { t: "è", g: { "g02.1": ["ha"] } };
const has = many => many ? { t: "hanno", g: { "g02.2": ["sono"] } } : { t: "ha", g: { "g02.1": ["è"] } };
const w = (t, x) => Object.assign({ t }, x);
const def = (n, m) => "the " + (m ? n.ens : n.en), ind = n => (/^[aeiou]/.test(n.en) ? "an " : "a ") + n.en;
const NUM = [["due", "two"], ["tre", "three"], ["quattro", "four"], ["cinque", "five"]];
const num = i => w(NUM[i][0], { g: { "g42.1": [NUM[(i + 1) % 4][0]] }, cue: NUM[i][1] });
/* "is opening" can also be: sta aprendo */
const now = (v, who) => ({ io: "sto", tu: "stai", lui: "sta", loro: "stanno" })[who] + " " + (v.it === "bere" ? "bevendo" : v.it.slice(0, -3) + (/are$/.test(v.it) ? "ando" : "endo"));
const also = (v, who, pre, post, end) => v.it === "vedere" ? [] : [text(pre.concat(w(now(v, who)), post), end)];
/* one and many of a noun, as far as people say it */
const each = (L, f) => L.forEach(n => { if (n.one) f(n, false); if (n.many) f(n, true); });

/* ---------- the frames. put(name, words, English, { what: value of everything that can change }, { p: phrase, end, also: other good answers }) ---------- */
let ALL = null, SAY = null, FORMS = null, extra = [];
function text(toks, end) { let o = ""; toks.forEach((x, i) => { o += x.t + (x.z || "") + (x.j || i === toks.length - 1 ? "" : " "); }); return cap(o) + (end === undefined ? "." : end); }
function frames(put) {
  each(of("shop"), (n, m) => {
    const p = "p:Quanto costa?", v = w(m ? "costano" : "costa", { p, g: { "g03.1": [m ? "costa" : "costano"] } });
    put("quanto", [w("quanto", { p }), v, the(n, m), noun(n, m)], `How much ${m ? "do" : "does"} ${def(n, m)} cost?`, { n: n.it, m }, { p, end: "?", also: [text([the(n, m), noun(n, m), w("quanto"), v], "?")] });
    const c = "p:È troppo caro.", f = { m: "caro", f: "cara", mm: "cari", ff: "care" }, me = m ? (n.g === "f" ? "ff" : "mm") : n.g;
    put("caro", [the(n, m), noun(n, m), is(m), w("troppo", { p: c }), w(f[me], { p: c, g: { [m ? "g05.2" : "g05.1"]: [m ? (n.g === "f" ? "cari" : "care") : (n.g === "f" ? "caro" : "cara")] } })], `${cap(def(n, m))} ${m ? "are" : "is"} too expensive.`, { n: n.it, m }, { p: c });
    if (!m) { const q = "p:Prendo questo."; put("questo", [w("prendo", { p: q }), w(n.g === "f" ? "questa" : "questo", { p: q }), noun(n)], `I'll have this ${n.en}.`, { n: n.it }, { p: q }); }
  });
  of("order").forEach(n => { const p = "p:Vorrei un caffè.";
    put("vorrei", [w("vorrei", { p }), a(n), noun(n)], `I'd like ${ind(n)}.`, { n: n.it, m: 1 }, { p });
    NUM.slice(0, 3).forEach((_, i) => put("vorrei", [w("vorrei", { p }), num(i), noun(n, true)], `I'd like ${NUM[i][1]} ${n.ens}.`, { n: n.it, m: i + 2 }, { p })); });
  each(N.filter(n => n.k.includes("thing") || n.k.includes("place")), (n, m) => { const p = "p:Dov'è il bagno?"; if (m && n.k.includes("place")) return;
    put("dove", m ? [w("dove", { p }), is(true), the(n, m), noun(n, m)] : [w("dov'è", { p }), the(n), noun(n)], `Where ${m ? "are" : "is"} ${def(n, m)}?`, { n: n.it, m }, { p, end: "?" }); });
  of("place").forEach(n => { const p = "p:È lontano?", f = n.g === "f", far = w(f ? "lontana" : "lontano", { p, g: { "g05.1": [f ? "lontano" : "lontana"] } });
    put("lontano", [the(n), noun(n), is(), far], `Is ${def(n)} far?`, { n: n.it }, { p, end: "?", also: [text([is(), far, the(n), noun(n)], "?")] });
    const q = "p:Come arrivo al museo?"; put("come", [w("come", { p: q }), w("arrivo", { p: q }), vow(n.it) ? w("all'", { j: 1 }) : w(f ? "alla" : "al"), noun(n)], `How do I get to ${def(n)}?`, { n: n.it }, { p: q, end: "?" }); });
  N.filter(n => n.one && ["food", "drink", "nice"].some(k => n.k.includes(k))).forEach(n => { const p = "p:Mi piace.", q = "p:Non mi piace.";
    put("piace", [w("mi", { p }), w("piace", { p }), the(n), noun(n)], `I like ${n.k.includes("place") ? def(n) : n.en}.`, { n: n.it }, { p });
    put("nonpiace", [w("non", { p: q }), w("mi", { p: q }), w("piace", { p: q }), the(n), noun(n)], `I don't like ${n.k.includes("place") ? def(n) : n.en}.`, { n: n.it }, { p: q }); });
  [["Roma", "Rome"], ["Milano", "Milan"], ["Napoli", "Naples"]].forEach(c => { const p = "p:Un biglietto per Roma, per favore.", b = N.find(n => n.it === "biglietto");
    NUM.slice(0, 2).forEach((_, i) => put("roma", [num(i), noun(b, true), w("per", { p }), w(c[0], { z: ",", name: 1 }), w("per", { p }), w("favore", { p })], `${cap(NUM[i][1])} tickets to ${c[1]}, please.`, { c: c[0], m: i }, { p })); });
  NUM.forEach((_, i) => { const p = "p:Un tavolo per due, per favore."; put("tavolo", [w("un", { p }), noun(N.find(n => n.it === "tavolo")), w("per", { p }), Object.assign(num(i), { z: "," }), w("per", { p }), w("favore", { p })], `A table for ${NUM[i][1]}, please.`, { m: i }, { p }); });
  [["Abito", "live", "p:Abito a Milano.", ""], ["Lavoro", "work", "", "w:lavorare"]].forEach(v => [["Milano", "Milan"], ["Roma", "Rome"], ["Londra", "London"], ["Italia", "Italy"], ["Francia", "France"], ["Spagna", "Spain"]].forEach((c, i) =>
    put("abito", [w(v[0].toLowerCase(), { p: v[2], w: v[3], cue: "to " + v[1] }), w(i > 2 ? "in" : "a", { g: { "g06.1": [i > 2 ? "a" : "in"] } }), w(c[0], { name: 1 })], `I ${v[1]} in ${c[1]}.`, { v: v[0], c: c[0] }, { p: v[2] })));
  /* words and grammar */
  each(N.filter(n => n.many), (n, m) => A.filter(x => x.k.some(k => n.k.includes(k))).forEach(x => put("adj", [the(n, m), noun(n, m), is(m), adj(x, n, m)], `${cap(def(n, m))} ${m ? "are" : "is"} ${x.en}.`, { n: n.it, m, a: x.it })));
  const spot = (n, where, en) => { put("ce", [w("c'è", { g: { "g08.1": ["ci sono"] } }), a(n), noun(n)].concat(where), `There's ${ind(n)} ${en}.`, { n: n.it, m: 1, x: en });
    NUM.slice(0, 2).forEach((_, i) => put("ce", [w("ci sono", { g: { "g08.1": ["c'è"] } }), num(i), noun(n, true)].concat(where), `There are ${NUM[i][1]} ${n.ens} ${en}.`, { n: n.it, m: i + 2, x: en })); };
  of("thing").forEach(n => spot(n, [w("sul"), w("tavolo", { w: "w:tavolo", cue: "table" })], "on the table"));
  of("town").forEach(n => spot(n, [w("in"), w("piazza", { w: "w:piazza", cue: "square" })], "in the square"));
  each(of("person"), (s, sm) => V.forEach(v => each(of(v.k), (n, m) => { if (n === s || v.k === "food" && m || v.k === "drink" && m) return;
    put("fa", [the(s, sm), noun(s, sm), verb(v, sm ? "loro" : "lui"), the(n, m), noun(n, m)], `${cap(def(s, sm))} ${v.en[sm ? "loro" : "lui"]} ${def(n, m)}.`, { s: s.it, sm, v: v.it, n: n.it, m }, { also: also(v, sm ? "loro" : "lui", [the(s, sm), noun(s, sm)], [the(n, m), noun(n, m)]) }); })));
  V.forEach(v => each(of(v.k), (n, m) => { if ((v.k === "food" || v.k === "drink") && m) return;
    put("io", [verb(v, "io"), the(n, m), noun(n, m)], `I ${v.en.io} ${def(n, m)}.`, { v: v.it, n: n.it, m, who: "io" }, { also: also(v, "io", [], [the(n, m), noun(n, m)]) });
    put("io", [verb(v, "tu"), the(n, m), noun(n, m)], v.it === "vedere" ? `Do you see ${def(n, m)}?` : `Are you ${v.en.tu.slice(4)} ${def(n, m)}?`, { v: v.it, n: n.it, m, who: "tu" }, { end: "?", also: also(v, "tu", [], [the(n, m), noun(n, m)], "?") });
    if (!m && (v.k === "food" || v.k === "drink")) put("non", [w("non", { g: { "g43.1": ["no"] } }), verb(v, "io"), the(n), noun(n)], `I'm not ${v.en.io.slice(3)} ${def(n)}.`, { v: v.it, n: n.it }, { also: also(v, "io", [w("non")], [the(n), noun(n)]) }); }));
  each(of("thing"), (n, m) => { put("chi", [w("chi", { g: { "g43.2": ["dove"] } }), has(), the(n, m), noun(n, m)], `Who has ${def(n, m)}?`, { n: n.it, m }, { end: "?" }); });
  each(of("person"), (s, sm) => of("own").forEach(n => ["nuovo", "vecchio", "rosso", "nero"].forEach(q => { const x = A.find(y => y.it === q);
    if (!sm) put("ha", [the(s), noun(s), has(), a(n), noun(n), adj(x, n)], `${cap(def(s))} has ${/^[aeiou]/.test(x.en) ? "an" : "a"} ${x.en} ${n.en}.`, { s: s.it, n: n.it, a: q }, { also: ["nuovo", "vecchio"].includes(q) ? [text([the(s), noun(s), has(), w(n.g === "f" ? "una" : "un"), adj(x, n), noun(n)])] : [] }); })));
}
/* what changes in a sentence → which part of it you missed when you take the other one */
function blame(s, o) { const out = []; Object.keys(s.is).forEach(k => { if (s.is[k] === o.is[k]) return; const find = f => s.toks.find(f) || {};
    if (k === "n") out.push(find(x => x.n && x.n.it === s.is.n).w); if (k === "s") out.push(find(x => x.n && x.n.it === s.is.s).w);
    if (k === "v") out.push(find(x => x.v || x.w === "w:lavorare").w); if (k === "a") out.push(find(x => x.a).w);
    if (k === "m" || k === "sm" || k === "who") { const it = s.is[k === "sm" ? "s" : "n"], g = (k === "who" ? find(x => x.v) : find(x => x.n && x.n.it === it)).g || {}; out.push(...Object.keys(g)); if (s.is.m > 1 && o.is.m > 1) out.splice(-1, 1, "g42.1"); } });
  return uniq(out.filter(Boolean)).map(i => /^g\d/.test(i) ? "g:" + i : i); }

function build() {
  if (ALL) return ALL; ALL = []; SAY = {}; FORMS = {};
  frames((f, toks, en, is, o) => { o = o || {}; const it = text(toks, o.end); if (SAY[plain(it)]) return;
    const s = { it, en, f, toks, is, end: o.end || ".", p: o.p || "", also: o.also || [], ids: uniq([].concat(...toks.map(tags))) }; [it].concat(s.also).forEach(x => SAY[plain(x)] = s); ALL.push(s); });
  N.forEach(n => [n.it, n.pl].forEach(x => { if (x) FORMS[plain(x)] = n.id || "~"; })); A.forEach(x => Object.values(x.f).forEach(y => FORMS[plain(y)] = x.id)); V.forEach(v => ["it", "io", "tu", "lui", "loro"].forEach(k => FORMS[plain(v[k])] = v.id));
  C.WORDS.forEach(x => [x.it, x.form].forEach(y => { const k = plain(y); if (!FORMS[k]) FORMS[k] = x.id; }));
  C.WORDS.forEach(x => story({ it: x.ex, en: x.exEn }, x.id)); if (window.LLSentences) window.LLSentences.ALL.forEach(x => story(x, Object.keys(x.at)[0])); extra.forEach(x => story(x)); return ALL; }
/* every id a word needs */
function tags(x) { return [x.w, x.p].filter(Boolean).concat(Object.keys(x.g || {}).map(i => "g:" + i)); }

/* sentences that somebody wrote (the 300 words, a course): only to listen to. Every word must be one we can name, or a small one everybody meets on day one */
const SMALL = " il lo la l' i gli le un uno una un' e o a in di da con su per al alla nel nella sul sulla del della dell' è sono ho ha hai non che chi dove dov' mi ti si ci c' io tu lui lei noi questo questa questi queste mio mia mie miei tuo tua molto qui no si ";
function story(x, head) { const ws = plain(x.it).split(" "), ids = []; if (ws.length > 9 || !x.en) return;
  for (const y of ws) { const id = FORMS[y]; if (id && id !== "~") ids.push(id); else if (!id && SMALL.indexOf(" " + y + " ") < 0) return; }
  G.STEPS.forEach(st => (st.groups || []).forEach(g => { if (/^g(02|08)/.test(st.id) && g.some(y => (" " + plain(x.it) + " ").indexOf(" " + plain(y) + " ") >= 0)) ids.push("g:" + st.id); }));
  if (uniq(ids).length > 1) ALL.push({ it: x.it, en: x.en, f: "story", head: head || ids[0], toks: x.it.replace(/[.!?]$/, "").split(" ").map(t => { const id = FORMS[plain(t).split(" ").pop()]; return { t, w: id && id !== "~" ? id : "" }; }), is: {}, end: x.it.slice(-1), also: [], p: "", ids: uniq(ids) }); }

/* ---------- what can this learner have now? ---------- */
/* at most one thing that is still new (stage 0), nothing that was never met, and grammar other than the step of the round only when it is known */
function fits(s, o) { let fresh = 0; for (const i of s.ids) { const n = o.stage(i); if (n < 0) return false; if (n < 1) fresh++; if (i[0] === "g" && o.step !== i && n < 1) return false; } return fresh < 2 && (s.ids.length > 1); }
function eligible(o) { o = Object.assign({ stage: K.stage }, o); return build().filter(s => fits(s, o)); }

/* ---------- the formats. Each gives an item, or null when this sentence is not good for it ---------- */
const STEPNAME = i => i.slice(2);
function base(fmt, s, asks, x) { return Object.assign({ fmt, type: "m", s, ids: s.ids, asks: uniq(asks), heard: s.ids.filter(i => asks.indexOf(i) < 0), helped: true, say: s.it }, x); }
const active = (s, o) => s.ids.filter(i => i[0] !== "g" || i === o.step || o.stage(i) > 0);
/* the sentence with one other word */
const swap = (s, k, t) => text(s.toks.map((x, i) => i === k ? Object.assign({}, x, { t, j: /'$/.test(t) }) : x), s.end);
const sides = (s, k) => { const L = s.toks, a = k ? text(L.slice(0, k), "") + (L[k - 1].j ? "" : " ") : "", b = k < L.length - 1 ? L.slice(k + 1).map((x, i, r) => x.t + (x.z || "") + (x.j || i === r.length - 1 ? "" : " ")).join("") : ""; return { before: a.trim(), after: (L[k].z || "") + (b ? " " + b : "") + s.end }; };
const show = (s, k, t) => k ? t : cap(t);
/* is this a good Italian sentence after all? Then it can not be "wrong" without the English */
const good = t => !!SAY[plain(t)];
/* with these steps the other form is good Italian too (two, three; I, you): only the English tells which one it is */
const SOFT = ["g42.1", "g03.2", "g43.2"];
/* other words that can stand in the same place: same kind, same form, and already met */
function rivals(s, k, o) { const x = s.toks[k]; if (x.n) { const first = N.filter(n => n !== x.n && n.id && o.stage(n.id) > 0 && n.k.some(q => x.n.k.includes(q)) && (x.many ? n.many : n.one)); return mix(first).map(n => ({ t: x.many ? n.pl : n.it, id: n.id, n })); }
  if (x.a) { const me = Object.keys(x.a.f).find(q => x.a.f[q] === x.t && (x.many === undefined)); return mix(A.filter(y => y !== x.a && o.stage(y.id) > 0 && y.k.some(q => x.a.k.includes(q)))).map(y => ({ t: y.f[me], id: y.id, a: y })); }
  if (x.v) return mix(V.filter(y => y !== x.v && o.stage(y.id) > 0)).map(y => ({ t: y[x.who], id: y.id, v: y })); return []; }
function gap(s, o, want) { const L = s.toks.map((x, k) => ({ x, k, t: tags(x).filter(i => want.indexOf(i) >= 0) })).filter(q => q.t.length && !q.x.name); return mix(L).sort((a, b) => o.need(b.t) - o.need(a.t))[0]; }

const MAKE = {
  /* the wrong meanings differ in one thing each: another word, one or many, another phrase about the same thing */
  senti(s, o) {
    if (s.f === "story") { const mine = plain(s.it).split(" "), L = ALL.filter(x => x.f === "story" && x !== s && x.en !== s.en && x.end === s.end).map(x => ({ t: x.en, miss: [s.head], n: plain(x.it).split(" ").filter(y => mine.includes(y)).length + Math.random() })).sort((a, b) => b.n - a.n).slice(0, 2);
      return L.length < 2 ? null : pickOne(base("senti", s, [s.head], { line: s.it }), s.en, L); }
    const act = active(s, o), L = [];
    for (const x of mix(ALL)) { if (x === s || x.en === s.en || x.f === "story") continue; let miss = null;
      if (x.f === s.f) { const d = Object.keys(s.is).filter(k => s.is[k] !== x.is[k]); if (d.length === 1) miss = blame(s, x); }
      else if (s.p && x.p && x.is.n === s.is.n && !!x.is.m === !!s.is.m) miss = [s.p];
      if (!miss || !miss.length || !miss.every(i => act.includes(i)) || L.some(y => y.t === x.en) || L.filter(y => y.miss[0] === miss[0]).length > (L.length > 1 ? 1 : 0)) continue;
      L.push({ t: x.en, miss }); if (L.length === 2) break; }
    return L.length < 2 ? null : pickOne(base("senti", s, [].concat(...L.map(x => x.miss)), { line: s.it }), s.en, L); },
  /* two words × two forms when that is possible: borse, borsa, scarpe, scarpa. You need the word AND the ending */
  completa(s, o, line) { const act = active(s, o), q = gap(s, o, act); if (!q || s.f === "story") return null; const x = q.x, k = q.k, L = []; let cue = "", en = "";
    const g = Object.keys(x.g || {}).filter(i => act.includes("g:" + i)), r = x.w && act.includes(x.w) ? rivals(s, k, o).filter(y => plain(y.t) !== plain(x.t))[0] : null;
    g.forEach(i => x.g[i].forEach(t => L.push({ t, miss: ["g:" + i] })));
    if (r) { L.push({ t: r.t, miss: [x.w] }); const o2 = r.n ? (x.many ? r.n.it : r.n.pl) : r.v ? r.v[{ io: "tu", tu: "io", lui: "loro", loro: "lui" }[x.who]] : ""; if (g.length && o2 && plain(o2) !== plain(r.t)) L.push({ t: o2, miss: [x.w].concat(g.map(i => "g:" + i)) }); cue = x.cue; }
    if (!L.length) return null;
    /* a wrong answer that makes a good sentence is only wrong when the English is there */
    if (!line && g.some(i => SOFT.includes(i))) en = s.en;
    else if (!line && L.some(y => good(swap(s, k, y.t)))) { if (!r || !cue || L.some(y => !y.miss.includes(x.w) && good(swap(s, k, y.t)))) en = s.en; }
    const c = base(line ? "ascolta" : "completa", s, [].concat(...L.map(y => y.miss)), Object.assign(sides(s, k), { k, cue: line || en ? "" : cue, en, line: line ? s.it : "" }));
    return pickOne(c, show(s, k, x.t), L.map(y => ({ t: show(s, k, y.t), miss: y.miss }))); },
  ascolta(s, o) { return MAKE.completa(s, o, true); },
  /* the extra tiles are the forms you mix up */
  ordina(s, o, line) { if (s.f === "story" || s.toks.length < 4) return null; const act = active(s, o), T = [];
    s.toks.forEach(x => Object.keys(x.g || {}).forEach(i => { if (act.includes("g:" + i)) x.g[i].forEach(t => { if (T.length < 3 && !T.some(y => y.t === t) && !s.toks.some(y => y.t === t)) T.push({ t, id: "g:" + i }); }); }));
    if (!T.length) return null; const flat = x => x.t.replace(/'$/, "’"); return base(line ? "componi" : "ordina", s, T.map(x => x.id).concat(s.p && act.includes(s.p) ? [s.p] : []), { tiles: mix(s.toks.map(flat).concat(T.map(x => x.t))), head: line ? "" : s.en, line: line ? s.it : "", type2: "build" }); },
  componi(s, o) { return MAKE.ordina(s, o, true); },
  /* one word gets the wrong form. Only when that is really wrong, and when changing another word would not repair it too */
  errore(s, o) { if (s.f === "story" || s.toks.length < 3) return null; const act = active(s, o), L = [];
    s.toks.forEach((x, k) => Object.keys(x.g || {}).forEach(i => { if (act.includes("g:" + i) && !SOFT.includes(i)) x.g[i].forEach(t => { if (good(swap(s, k, t))) return;
      const other = s.toks.some((y, j) => j !== k && [].concat(...Object.values(y.g || {})).concat(y.n ? [y.many ? y.n.it : y.n.pl] : [], ["il", "la", "i", "le"].includes(y.t) ? ["il", "la", "i", "le"] : []).some(u => u && good(text(s.toks.map((z, m) => Object.assign({}, z, m === k ? { t } : m === j ? { t: u } : {})), s.end)))); if (!other) L.push({ k, t, i: "g:" + i }); }); }));
    const e = mix(L).sort((x, y) => (y.i === o.step) - (x.i === o.step))[0]; return e ? base("errore", s, [e.i], { toks: s.toks.map((x, k) => show(s, k, k === e.k ? e.t : x.t) + (x.z || "") + (k === s.toks.length - 1 ? s.end : "")), ok: e.k, fix: s.it, en: s.en }) : null; },
  scrivi(s, o) { const act = active(s, o), q = s.f === "story" ? null : gap(s, o, act.filter(i => i[0] === "w")); return !q || !q.x.cue ? null : base("scrivi", s, tags(q.x).filter(i => act.includes(i)), Object.assign(sides(s, q.k), { k: q.k, answer: q.x.t, cue: q.x.cue, helped: false })); },
  /* La borsa è rossa. Now there are two or more: Le borse ... */
  cambia(s, o) { if (!["adj", "caro", "quanto", "dove"].includes(s.f)) return null; const t = ALL.find(x => x.f === s.f && x !== s && Object.keys(s.is).every(k => k === "m" ? x.is.m !== s.is.m : x.is[k] === s.is[k])); if (!t) return null;
    const act = active(s, o), asks = s.ids.filter(i => i[0] === "g" && act.includes(i)); return asks.length ? base("cambia", s, asks.concat(s.p && act.includes(s.p) ? [s.p] : []), { from: t.it, many: s.is.m, helped: false }) : null; },
  detta(s, o) { return s.toks.length > 7 ? null : base("detta", s, active(s, o).filter(i => s.toks.some(x => tags(x).includes(i))), { line: s.it }); },
  traduci(s, o) { return s.f === "story" || s.toks.length > 7 ? null : base("traduci", s, active(s, o), { ask: s.en, helped: false }); },
  dillo(s, o) { const x = MAKE.traduci(s, o); return x && Object.assign(x, { fmt: "dillo" }); }
};
function pickOne(x, right, wrong) { const L = mix([{ t: right, miss: [] }].concat(wrong)); x.options = L; x.ok = L.findIndex(y => !y.miss.length); return x; }
/* how hard: 1 choose · 2 build, or work it out by ear · 3 do it yourself */
const HARD = { completa: 1, ascolta: 1, senti: 2, errore: 2, ordina: 2, componi: 2, detta: 2, scrivi: 3, cambia: 3, traduci: 3, dillo: 3 };
const HEAR = ["senti", "ascolta", "componi", "detta"];

/* ---------- a round ---------- */
function setup(o, keep) { o = Object.assign({ n: 6, stage: K.stage, get: K.get }, o); const t = K.day(), memo = {};
  /* what needs it most: a mistake, then what is due, then what is on its way */
  o.want = i => i in memo ? memo[i] : memo[i] = (() => { const r = o.get(i), n = o.stage(i); return !r ? 0 : r.x ? 5 : r.t && r.t <= t ? 3 : n < 3 ? 1.2 : .3; })();
  o.need = L => L.reduce((a, i) => a + o.want(i), 0);
  if (o.step) o.step = "g:" + o.step.replace(/^g:/, "");
  else if (!keep) { const L = K.list("g").map(x => x.id).filter(i => build().some(s => s.ids.includes(i))); o.step = mix(L).sort((a, b) => o.want(b) - o.want(a))[0] || ""; }
  return o; }
function level(s, o) { return Math.min(...active(s, o).map(o.stage)); }
/* how hard this one may be: never typing something you have only just met */
const cap3 = (s, o) => { const L = active(s, o).map(o.stage), n = level(s, o); return n < 1 ? 1 : L.filter(x => x > 1).length * 2 >= L.length ? 3 : 2; };
/* one missing word: only that word has to be known a little better */
const ripe = (x, o) => x.fmt !== "scrivi" || x.asks.every(i => o.stage(i) > 0) && x.asks.some(i => o.stage(i) > 1);
function make(s, o, hard, avoid) { const top = cap3(s, o), F = mix(o.kinds || Object.keys(HARD)).filter(f => (HARD[f] <= top || f === "scrivi") && (f !== "dillo" || o.speak !== false)).sort((a, b) => avoid(a) - avoid(b) || Math.abs(HARD[a] - hard) - Math.abs(HARD[b] - hard));
  for (const f of F) { const x = MAKE[f](s, o); if (x && x.asks.length && ripe(x, o)) { x.hard = HARD[f]; return x; } } return null; }
function round(o) { o = setup(o); const L = eligible(o), out = [], seen = {}, frame = {}, used = {}, back = []; let typed = 0;
  while (out.length < o.n) { const at = out.length, left = o.n - at, last = out[at - 1];
    /* both ways: what you typed by ear comes back from the English */
    if (back.length && last.fmt !== "traduci" && (at - back[0].at > 2 || left <= back.length)) { const b = back.shift(), x = MAKE.traduci(b.s, o); if (x && at - b.at > 2) { x.hard = 3; x.back = true; out.push(x); typed++; continue; } }
    const hard = at < o.n / 3 ? 1 : at < o.n * 2 / 3 ? 2 : 3;
    const S = L.filter(s => !used[s.it]).map(s => { const kinds = uniq(s.ids.map(kind)).length; let v = (kinds - 1) * 2 - 2.5 * (frame[s.f] || 0) - (last && last.s.f === s.f ? 4 : 0) + 2 * Math.random() - (s.f === "story" ? 2 : 0);
      s.ids.forEach(i => { v += o.want(i) / (1 + (seen[i] || 0)); if (seen[i] && seen[i] < 3) v += .5; if (i === o.step) v += 1.5; }); return [v, s]; }).sort((a, b) => b[0] - a[0]);
    let x = null, spare = null; for (const [, s] of S.slice(0, 40)) { x = make(s, o, hard, f => (last && last.fmt === f ? 9 : 0) + out.filter(y => y.fmt === f).length * 1.5 + (f === "cambia" ? -1 : 0) +   /* few sentences can have it, so it goes first when it can */
      (HARD[f] > 2 && typed >= Math.ceil(o.n / 3) ? 9 : 0)); if (x && last && x.fmt === last.fmt) { spare = spare || x; x = null; } if (x) break; }
    x = x || spare; if (!x) break;
    if (x.fmt === "detta" && left > 3 && cap3(x.s, o) > 2 && x.s.f !== "story" && !o.kinds) back.push({ s: x.s, at });
    if (x.hard > 2) typed++; used[x.s.it] = 1; frame[x.s.f] = (frame[x.s.f] || 0) + 1; x.asks.forEach(i => seen[i] = (seen[i] || 0) + 1); out.push(x); }
  return out; }
/* one exercise about one thing, in a sentence with other things the learner knows. o = { min, max: how hard, step: the grammar of this round, used: Set of sentences that were there already,
   cost(fmt): what we would rather not have, also: another id that should be in it, free: a mistake comes back, so it may be as hard as it was } */
function about(id, o) { o = setup(Object.assign({ min: 1, max: 3, cost: () => 0, used: new Set() }, o, { step: id[0] === "g" ? id : o.step || "" }), true);
  const L = mix(eligible(o).filter(s => s.ids.includes(id) && !o.used.has(s.it))).slice(0, 60).sort((a, b) => (o.also ? b.ids.includes(o.also) - a.ids.includes(o.also) : 0) || o.need(b.ids) - o.need(a.ids)).slice(0, 14);
  const F = mix(Object.keys(HARD)).filter(f => HARD[f] >= o.min && HARD[f] <= o.max && o.cost(f) < 50).sort((a, b) => o.cost(a) - o.cost(b));
  for (const f of F) for (const s of L) { if (!o.free && HARD[f] > cap3(s, o) && f !== "scrivi") continue; const x = MAKE[f](s, o); if (x && x.asks.includes(id) && (o.free || ripe(x, o))) { x.hard = HARD[f]; return x; } }
  return null; }

/* ---------- looking at an answer ---------- */
const TIP = { "g01.1": m => m ? "Right word! Now change the ending: there's more than one." : "Right word! Now change the ending: there's only one.", "g05.1": () => "Right word! Now the ending: does it go with il or with la?", "g05.2": () => "Right word! Now the ending: there's more than one.",
  "g03.1": () => "Right verb! Now the ending: is it one, or more than one?", "g04.1": () => "Right verb! Now the ending: is it one, or more than one?", "g03.2": () => "Right verb! Now the ending: is it I or you?", "g41.1": () => "Il or la? Look at the word after it.", "g41.2": () => "I or le? Look at the word after it.", "g08.1": () => "One: c'è. More than one: ci sono.",
  "g02.1": () => "È means is. Ha means has.", "g02.2": () => "Sono means are. Hanno means have.", "g06.1": () => "A city: a. A country: in.", "g42.1": () => "Look at the number again.", "g43.1": () => "Before a verb it's non.", "g43.2": () => "Chi means who. Dove means where." };
/* the words of a target, each with its place in the sentence */
function flat(s, t) { const W = []; if (t === s.it) s.toks.forEach((x, k) => plain(x.t).split(" ").forEach(y => W.push({ y, k }))); else plain(t).split(" ").forEach(y => W.push({ y, k: s.toks.findIndex(x => plain(x.t).split(" ").includes(y)) })); return W; }
function align(A1, B) { const n = A1.length, m = B.length, D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i && j ? 0 : i + j));
  const cost = (a, b) => a === b ? 0 : near(a, b) ? .4 : 1; for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cost(A1[i - 1].y, B[j - 1]));
  const P = []; let i = n, j = m, more = 0; while (i || j) { if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - cost(A1[i - 1].y, B[j - 1])) < 1e-9) { P.push([A1[--i], B[--j]]); } else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) P.push([A1[--i], null]); else { j--; more++; } } return { cost: D[n][m], P: P.reverse(), more }; }
/* one word. Gives which parts are right and wrong. null = says nothing about it */
function word(x, given) { const T = plain(x.t), y = given === null ? null : plain(given), r = {}; const all = v => { tags(x).forEach(i => r[i] = v); return r; };
  if (y === T) return { r: all(true), ok: true };
  if (y !== null) for (const g of Object.keys(x.g || {})) if (x.g[g].some(t => plain(t) === y)) { all(true); r["g:" + g] = false; return { r, ok: false, g }; }
  if (y && !FORMS[y] && T.length > 3 && near(T, y) && T.slice(-1) === y.slice(-1)) return { r: all(true), ok: true, slip: true };
  /* another word: what did you know of it? Not the word. About the ending we can not say anything */
  if (x.w) { r[x.w] = false; if (x.p) r[x.p] = false; } else all(false); return { r, ok: false }; }
function grade(item, given) { build(); const s = item.s, out = { ok: false, slip: false, parts: [], fix: s.it, hint: "", at: [] };
  const put = r => { out.parts = item.asks.filter(i => r[i] === true || r[i] === false).map(id => ({ id, ok: r[id] })); return out; };
  if (item.options) { const o = item.options[given], r = {}; if (!o) return out; out.ok = !o.miss.length; item.asks.forEach(i => { r[i] = !o.miss.includes(i); }); return put(r); }
  if (item.fmt === "errore") { out.ok = given === item.ok; return put({ [item.asks[0]]: out.ok }); }
  const tip = (g, x) => { if (g && TIP[g]) out.hint = TIP[g](x.many); };
  if (item.fmt === "scrivi") { const x = s.toks[item.k], v = word(x, given); out.ok = v.ok; out.slip = !!v.slip; if (!v.ok) { out.at = [item.k]; tip(v.g, x); } return put(v.r); }
  /* "io" may be there, and so may "per favore" */
  let B = plain(given).split(" ").filter(Boolean).map(y => ({ 2: "due", 3: "tre", 4: "quattro", 5: "cinque" })[y] || y); if (!B.length) return out; const me = plain(s.it), v0 = s.toks.find(x => x.v);
  if (B[0] === "io" && !/^io /.test(me) && !(v0 && v0.who !== "io") || B[0] === "tu" && v0 && v0.who === "tu") B = B.slice(1);
  if (/ per favore$/.test(B.join(" ")) && !/ per favore$/.test(me)) B = B.slice(0, -2); if (B[B.length - 1] === "grazie") B = B.slice(0, -1);
  if (s.also.some(t => plain(t) === B.join(" "))) { out.ok = true; const r = {}; s.ids.forEach(i => r[i] = true); return put(r); }
  const best = [s.it].concat(s.also).map(t => align(flat(s, t), B)).sort((a, b) => a.cost - b.cost)[0];
  /* all the right words, another order: the words were fine */
  const sort = L => L.slice().sort().join(" "); if (best.cost && sort(B) === sort(plain(s.it).split(" "))) { out.order = true; out.hint = "All the right words! Now the order."; const r = {}; if (s.p) r[s.p] = false; return put(r); }
  const got = {}; best.P.forEach(([t, y]) => { if (t.k < 0) return; got[t.k] = got[t.k] || []; if (y !== null) got[t.k].push(y); });
  const r = {}; let ok = !best.more; Object.keys(got).forEach(k => { const x = s.toks[k], v = word(x, got[k].length ? got[k].join(" ") : null); if (!v.ok) { ok = false; out.at.push(+k); if (!out.hint) tip(v.g, x); } if (v.slip) out.slip = true;
    Object.keys(v.r).forEach(i => { r[i] = r[i] === false ? false : v.r[i]; }); });
  out.ok = ok; return put(r); }

/* a grammar step counts as right only after two right answers in one round (three for every mistake), as in Practise */
function session() { const T = {}; return { answer(item, given) { const r = grade(item, given); r.grew = []; const say = (id, ok) => { const a = K.answer(id, ok, item.helped); if (a.now > a.was) r.grew.push(id); };
  r.parts.forEach(p => { if (p.id[0] !== "g") return say(p.id, p.ok); const t = T[p.id] = T[p.id] || { y: 0, n: 0 }; if (!p.ok) { t.n++; return say(p.id, false); } t.y++; if (t.y > 1 && t.y >= 3 * t.n) say(p.id, true); }); return r; } }; }

function add(L) { extra = extra.concat(L); ALL = null; }
window.LLMix = { round, about, grade, session, add, all: build, eligible, make: (f, s, o) => MAKE[f](s, setup(o)), good: t => (build(), good(t)), HEAR, HARD, FORMATS: Object.keys(HARD), NOUNS: N, ADJ: A, VERBS: V };
})();
