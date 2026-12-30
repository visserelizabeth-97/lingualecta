/* LinguaLecta: makes the questions (lessons/shared/ll-make.js). Practise, the open spots of the scenes and the mistakes that come back all ask here.
   What a question looks like: ll-ex.js. Several things in one question: ll-mix.js. The sentences: ll-sentences.js. Playful ones: ll-fun.js. What the learner knows: ll-know.js.

   LLMake.about(id, o)      one question about a word, a phrase or a grammar step. o = { min, max: how many stars, want: the best number, used: Set of sentences that were there already,
                            cost(fmt): what we would rather not have (50 = never), step: the grammar step of this round, typing:false, free: also harder than the stage, both: another id to put in the same sentence, loose:false = never alone, only with other things }
   LLMake.group(ids, o)     one question about three or four words: abbina, suoni or figure
   LLMake.score(item, res)  [{ id, ok, helped }]: each part of the question by itself. res = what LLEx gives back
   LLMake.session()         .answer(item, res) writes the score to the memory and gives the ids that went wrong. One session for a round or a scene (a grammar step counts after two right answers, three for every mistake)
   LLMake.back(wrong, o)    the mistakes once more. wrong = [{ id, star, fmt }]. Each one in a new question with a new sentence, never with fewer stars
   LLMake.typed(item)       is it typing?

   The rules in here: only neutral sentences · the wrong answers are close (same kind, same ending) and what you mixed up last time is one of them · something that went wrong on three days comes in another way (picture, sound, a short question) */
(function(){
"use strict";
const K = window.LLKnow, C = window.LLCore, G = window.LLGrammar, M = window.LLMix, P = window.LLPics, S = window.LLSentences, STAR = window.LLEx.STAR;
const mix = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = t => String(t || "").toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,;:«»"()…]/g, "").replace(/\s+/g, " ").trim();
const size = t => String(t).trim().split(/\s+/).length, cap = t => t.charAt(0).toUpperCase() + t.slice(1), end = t => String(t).replace(/[!?.,;:…]+$/, "");
const plain = en => String(en || "").replace(/^(the|an?) /, ""), HEAR = 9, BUILD = 7;
const senses = en => plain(en).toLowerCase().replace(/\([^)]*\)/g, "").split(/[;,\/]/).map(t => t.replace(/^\s*to /, "").trim()).filter(Boolean);
const same = (a, b) => K.bare(a.it) === K.bare(b.it) || senses(a.en).some(s => senses(b.en).includes(s));
const thing = id => id[0] === "g" ? { id } : Object.assign({}, K.get(id), C.W[id] || C.P[id] || {}, { id });
const item = (fmt, id, x) => Object.assign({ fmt, ids: [id], asks: [id], type: id[0], star: STAR[fmt] }, x);

/* ---------- the sentences ---------- */
let BANK = null;
/* { it, en, at:{ id:[where, how long] } }: of the common words, and the neutral one of a word from a lesson (nt) */
function bank(){ if(!BANK) BANK = S.ALL.concat(C.WORDS.map(w => ({ it: w.ex, en: w.exEn, at: { [w.id]: [w.ex.indexOf(w.form), w.form.length] } }))); return BANK; }
function sentences(x){ const L = bank().filter(s => s.at[x.id]); if(!C.W[x.id] && x.nt && x.ex) L.push({ it: x.ex, en: x.exEn, at: { [x.id]: [x.ex.indexOf(x.form), x.form.length] } }); return L; }
function cut(s, x){ const [p, l] = s.at[x.id], form = s.it.substr(p, l), low = norm(form); return { form, before: s.it.slice(0, p).trim(), after: s.it.slice(p + l).trim(), toks: s.it.split(/\s+/), k: s.it.slice(0, p).split(/\s+/).length - 1, cue: low === norm(x.form) ? plain(x.cue) : low === K.bare(x.it) ? plain(x.en).split(/[;(]/)[0].trim() : "" }; }

/* ---------- wrong answers that are close ---------- */
const KIND = { 0: "v", 1: "v", 5: "v", 4: "a", 9: "a", 14: "a", 3: "t" };
const kind = x => /^to /.test(x.en || "") ? "v" : x.group === undefined ? "n" : KIND[x.group] || "n";
const tail = t => /[aeiou]re$/.test(t) ? "re" : t.slice(-1), start = t => /^[aeiouh]/.test(t) ? "v" : /^(s[^aeiou]|z|ps|gn)/.test(t) ? "z" : "c";
const alike = (a, b) => { a = K.bare(a); b = K.bare(b); let n = 0; while(n < 3 && a[n] && a[n] === b[n]) n++; return n + (Math.abs(a.length - b.length) < 2 ? 1 : 0); };
/* n words that could stand there too: the one you mixed it up with first, then the same kind and ending, words you have met before others */
function others(x, n, ok){ const k = kind(x), b = K.bare(x.it), r = K.get(x.id) || {}, out = [], seen = {};
  mix(K.list("w").filter(y => y.en)).concat(mix(C.WORDS)).filter(y => !seen[y.id] && (seen[y.id] = 1) && y.id !== x.id && kind(y) === k && !same(x, y) && (!ok || ok(y)))
    .map(y => [(y.id === r.q ? 20 : 0) + (tail(K.bare(y.it)) === tail(b) ? 3 : 0) + (K.stage(y.id) >= 0 ? 2.5 : 0) + (y.group !== undefined && y.group === x.group ? 1.5 : 0) + alike(y.it, x.it) + Math.random() * 2, y]).sort((p, q) => q[0] - p[0])
    .forEach(([, y]) => { if(out.length < n && !out.some(z => same(z, y))) out.push(y); }); return out; }
/* the answers of a choice, with the id behind every wrong one: so we know what was mixed up */
function opts(right, L){ const o = mix([{ t: right, id: "" }].concat(L)); return { options: o.map(y => y.t), from: o.map(y => y.id), answer: right }; }
/* fill the hole: words that fit there in form. null when there are not two of them */
function holes(x, c, s){ const low = norm(c.form), L = others(x, 2, y => { const w = K.bare(y.it); return tail(w) === tail(low) && start(w) === start(low) && !/ /.test(w) && !norm(s.it).includes(w); }); if(low !== K.bare(x.it) && low !== norm(x.form)) return null;
  /* another form (posso, voglio): then the others are forms too */
  const F = low === K.bare(x.it) ? L.map(y => ({ t: K.bare(y.it), id: y.id })) : mix(C.WORDS.filter(y => y.id !== x.id && kind(y) === kind(x) && norm(y.form) !== K.bare(y.it) && tail(norm(y.form)) === tail(low))).slice(0, 2).map(y => ({ t: y.form.toLowerCase(), id: y.id }));
  return F.length < 2 ? null : F.map(y => /^[A-ZÀ-Ý]/.test(c.form) ? { t: cap(y.t), id: y.id } : y); }
/* three meanings for what you hear. The wrong ones look like it as much as possible */
function meanings(it, en, pool){ const mine = norm(it).split(" "), q = /\?$/.test(it), out = [], seen = [norm(en)];
  pool.map(s => { const w = norm(s.it).split(" "); return [2 * w.filter(t => mine.includes(t)).length + (w[0] === mine[0] ? 1 : 0) - .5 * Math.abs(w.length - mine.length) - (/\?$/.test(s.it) === q ? 0 : 6) + 1.5 * Math.random(), s]; }).sort((a, b) => b[0] - a[0])
    .forEach(([, s]) => { if(out.length < 2 && s.en && norm(s.it) !== norm(it) && !seen.includes(norm(s.en))){ seen.push(norm(s.en)); out.push({ t: s.en, id: "" }); } }); return out.length < 2 ? null : opts(en, out); }
/* wrong tiles: another form of a word in the sentence. They keep the capital and the . ! ? */
const TRAP = { il:["la","lo"],la:["il","le"],lo:["il","la"],i:["le","gli"],le:["i","la"],gli:["i","le"],un:["una","uno"],una:["un","uno"],al:["alla","allo"],alla:["al","alle"],del:["della","dei"],della:["del","delle"],nel:["nella","nei"],nella:["nel","nelle"],sul:["sulla"],in:["nel","a"],a:["al","in"],di:["da","del"],da:["di","dal"],per:["di","da"],con:["come"],non:["no"],no:["non"],"è":["e","sono"],e:["è"],"c'è":["ci"],ci:["mi","ti"],mi:["ti"],ti:["mi"],che:["chi"],chi:["che"],come:["con"],sono:["è","siamo"],ho:["ha","hai"],ha:["ho","hanno"],hai:["ha","ho"],va:["vai","vado"],fa:["fai","faccio"],sei:["è"],molto:["molta","molti"],tutto:["tutti","tutta"],buon:["buono","buona"],buono:["buona","buon"],bello:["bella","bel"],grazie:["grazia"],quanto:["quanta","quanti"],questo:["questa","questi"],quello:["quella","quel"] };
function trap(w){ const m = w.match(/^(.*?)([.!?,;:»]*)$/), core = m[1], low = core.toLowerCase(), last = low.slice(-1), stem = low.slice(0, -1); let out = [];
  if(TRAP[low]) out = TRAP[low].slice(); else if(low.length > 2 && /^[a-zà-ù']+$/.test(low)){ if(/iamo$/.test(low)) out = [low.replace(/iamo$/, "ate"), low.replace(/iamo$/, "ete")]; else if(!/[aeiou]i$/.test(low)) out = ({ o:["a","i"], a:["e","o"], e:["i","a"], i:["e","o"] }[last] || []).map(x => stem + x); }
  return out.map(t => (/^[A-ZÀ-Ý]/.test(core) ? cap(t) : t) + m[2]); }
function traps(words, n, have){ const seen = {}, out = [], used = {}, last = words.length - 1; words.concat(have || []).forEach(w => seen[norm(w)] = 1);
  const L = mix([].concat(...words.map((w, i) => trap(w).map((t, j) => ({ t, i, j, edge: i === 0 || i === last }))))).sort((a, b) => a.j - b.j || b.edge - a.edge);
  [0, 1].forEach(again => L.forEach(c => { const k = norm(c.t); if(out.length >= n || !k || seen[k] || !again && used[c.i]) return; seen[k] = used[c.i] = 1; out.push(c.t); })); return out; }

/* ---------- words: every maker gets the word, a sentence of it, and gives an item or null. s = needs a sentence ---------- */
const W = {
  significa: { f: x => item("significa", x.id, Object.assign({ term: x.it, say: x.it }, opts(plain(x.en), others(x, 2).map(y => ({ t: plain(y.en), id: y.id }))))) },
  italiano: { f: x => item("italiano", x.id, Object.assign({ term: plain(x.en), say: x.it }, opts(x.it, others(x, 2).map(y => ({ t: y.it, id: y.id }))))) },
  completa: { s: 1, f(x, s, c){ const L = c.cue && holes(x, c, s); return L && item("completa", x.id, Object.assign({ before: c.before, after: c.after, cue: c.cue, say: s.it, en: s.en }, opts(c.form, L))); } },
  ascolta: { s: 1, f(x, s, c){ const L = size(s.it) <= HEAR && holes(x, c, s); return L && item("ascolta", x.id, Object.assign({ line: s.it, before: c.before, after: c.after, en: s.en }, opts(c.form, L))); } },
  tocca: { s: 1, f(x, s, c){ const p = P.ofWord(x.id); if(!c.cue || / /.test(c.form) || c.toks.length < 4) return null; return item("tocca", x.id, { toks: c.toks, ok: c.k, ask: c.cue, pic: p && Math.random() < .6 ? p.pic : "", say: s.it, en: s.en }); } },
  quale: { s: 1, f(x, s, c){ if(kind(x) !== "n") return null; const L = size(s.it) <= HEAR && size(s.it) > 2 && holes(x, c, s); return L && item("quale", x.id, Object.assign({ line: s.it, en: s.en }, opts(s.it, L.map(y => { const [p, l] = s.at[x.id]; return { t: s.it.slice(0, p) + y.t + s.it.slice(p + l), id: y.id }; })))); } },
  senti: { s: 1, f(x, s){ const L = size(s.it) <= HEAR && meanings(s.it, s.en, bank().filter(y => !y.at[x.id] && size(y.it) <= HEAR)); return L && item("senti", x.id, Object.assign({ line: s.it }, L)); } },
  componi: { s: 1, f(x, s, c){ const t = c.toks, w = traps(t, 2); return t.length < 3 || t.length > BUILD || w.length < 2 ? null : item("componi", x.id, { tiles: mix(t.concat(w)), target: s.it, line: s.it, en: s.en }); } },
  inglese: { f: x => item("inglese", x.id, { term: x.it, answer: plain(x.en).split(/[;,]/)[0].trim(), alt: senses(x.en).concat(plain(x.en)) }) },
  detta: { s: 1, f: (x, s) => size(s.it) > BUILD ? null : item("detta", x.id, { line: s.it, en: s.en }) },
  scrivi: { s: 1, f: (x, s, c) => c.cue ? item("scrivi", x.id, { before: c.before, after: c.after, cue: c.cue, answer: c.form, say: s.it, en: s.en }) : null },
  cosa: { f(x){ const p = P.ofWord(x.id); return p && item("cosa", x.id, { pic: p.pic, answer: p.it, say: p.it }); } },
  traduci: { f: x => size(x.it) > 3 || C.W[x.id] && kind(x) === "a" ? null : item("traduci", x.id, { ask: C.W[x.id] ? plain(x.en).split(";")[0] : x.en, answer: x.it, say: x.it }) }
};
/* ---------- phrases ---------- */
const clash = (p, q) => q.id === p.id || q.en === p.en || (p.clash || []).includes(q.id) || (q.clash || []).includes(p.id);
function wrongs(p, n, ok){ const out = [], r = K.get(p.id) || {}, L = mix(K.list("p").map(q => C.P[q.id] || q).filter(q => !/^(day|story|scene)$/.test(q.sit))).concat(mix(Object.values(C.P).filter(q => !/^(day|story|scene)$/.test(q.sit))));
  L.sort((a, b) => (b.id === r.q) - (a.id === r.q) || (b.sit === p.sit) - (a.sit === p.sit)).forEach(q => { if(out.length < n && q.it && !clash(p, q) && out.every(z => z.id !== q.id && z.en !== q.en) && (!ok || ok(q))) out.push(q); }); return out; }
const pt = (p, L, f) => L.map(q => ({ t: f(q), id: q.id }));
/* the word of a phrase that says most, with its meaning */
function core(p){ const t = p.it.split(/\s+/); return (p.w || []).map((w, i) => [end(t[i] || "").length + (/^(per|favore|grazie|non|sono|questo)$/i.test(end(t[i] || "")) ? -5 : 0), i, w[1]]).filter(x => t[x[1]] && x[2]).sort((a, b) => b[0] - a[0])[0]; }
function around(p, i){ const t = p.it.split(/\s+/), w = end(t[i]); return { before: t.slice(0, i).join(" "), after: (t[i].slice(w.length) + " " + t.slice(i + 1).join(" ")).trim(), word: w }; }
const F = {
  significa: p => item("significa", p.id, Object.assign({ term: p.it, say: p.it }, opts(p.en, pt(p, wrongs(p, 2), q => q.en)))),
  rispondi: p => p.cue && item("rispondi", p.id, Object.assign({ who: "volpe", line: p.cue[0], lineEn: p.cue[1], say: p.it, en: p.en }, opts(p.it, pt(p, wrongs(p, 2), q => q.it)))),
  quando: p => p.cue && item("quando", p.id, Object.assign({ term: p.it, say: p.it }, opts(p.cue[0], pt(p, wrongs(p, 2, q => q.cue && q.cue[0] !== p.cue[0]), q => q.cue[0])))),
  quale: p => size(p.it) > 1 && item("quale", p.id, Object.assign({ line: p.it, en: p.en }, opts(p.it, pt(p, wrongs(p, 40).sort((a, b) => alike(b.it, p.it) - alike(a.it, p.it) || Math.abs(size(a.it) - size(p.it)) - Math.abs(size(b.it) - size(p.it))).slice(0, 2), q => q.it)))),
  completa(p){ const b = size(p.it) > 1 && core(p); if(!b) return null; const a = around(p, b[1]), low = norm(a.word), L = [], t = p.it.split(/\s+/); wrongs(p, 60).forEach(q => { const c = q.w && core(q), w = c && norm(q.it.split(/\s+/)[c[1]]); if(w && L.length < 6 && w !== low && !/'/.test(w) && w.length > 3 && !t.some(y => norm(y) === w) && !L.some(y => norm(y.t) === w)) L.push({ t: /^[A-ZÀ-Ý]/.test(a.word) ? cap(w) : w, id: q.id }); });
    L.sort((y, z) => (tail(norm(z.t)) === tail(low)) - (tail(norm(y.t)) === tail(low))); return L.length < 2 ? null : item("completa", p.id, Object.assign({ before: a.before, after: a.after, cue: b[2], say: p.it, en: p.en }, opts(a.word, L.slice(0, 2)))); },
  senti(p){ const L = size(p.it) <= HEAR && size(p.it) > 1 && meanings(p.it, p.en, wrongs(p, 40)); return L && item("senti", p.id, Object.assign({ line: p.it }, L)); },
  ordina(p){ const t = p.it.split(/\s+/), w = traps(t, t.length > 3 ? 3 : 2); return t.length < 3 || !w.length ? null : item("ordina", p.id, { tiles: mix(t.concat(w)), target: p.it, alt: LLAnswer.of(p.it), ask: p.en, say: p.it }); },
  componi(p){ const t = p.it.split(/\s+/), w = traps(t, 2); return t.length < 3 || t.length > BUILD || w.length < 2 ? null : item("componi", p.id, { tiles: mix(t.concat(w)), target: p.it, line: p.it, en: p.en }); },
  inglese: p => item("inglese", p.id, { term: p.it, answer: p.en }),
  detta: p => size(p.it) > BUILD ? null : item("detta", p.id, { line: p.it, en: p.en }),
  scrivi(p){ const b = size(p.it) > 2 && core(p); if(!b) return null; const a = around(p, b[1]); return item("scrivi", p.id, { before: a.before, after: a.after, cue: b[2], answer: a.word, say: p.it, en: p.en }); },
  traduci: p => item("traduci", p.id, { ask: p.en, answer: p.it, say: p.it }),
  dillo: p => item("dillo", p.id, { ask: p.en, answer: p.it, say: p.it })
};
/* ---------- grammar: everything comes from the neutral sentences of a step (wrong and write in ll-grammar.js) ---------- */
function gram(s){ return s.wrong.map(w => { const t = w.fix.split(/\s+/); if(t.length !== w.toks.length) return null; const r = end(t[w.ok]), b = end(w.toks[w.ok]), wr = s.write.find(y => norm(y.say) === norm(w.fix)); return { it: w.fix, en: w.en, toks: w.toks, t, k: w.ok, right: r, bad: b, cue: wr && wr.cue || "", tail: t[w.ok].slice(r.length) }; }).filter(Boolean); }
const NUMB = /^g42\.[12356]$/;
const GR = {
  bene(s, w, o){ const more = NUMB.test(s.id) ? mix(gram(s).map(y => y.right).filter(y => norm(y) !== norm(w.right) && norm(y) !== norm(w.bad))).slice(0, 1) : []; const L = [w.bad].concat(more).map(t => ({ t: /^[A-ZÀ-Ý]/.test(w.right) ? cap(t) : t, id: "" })); return item("bene", o.id, Object.assign({ head: NUMB.test(s.id) ? "Choose the missing word." : "", before: w.t.slice(0, w.k).join(" "), after: (w.tail + " " + w.t.slice(w.k + 1).join(" ")).trim(), cue: w.cue, say: w.it, en: w.en }, opts(w.right, L))); },
  errore: (s, w, o) => item("errore", o.id, { toks: w.toks, ok: w.k, fix: w.it, en: w.en }),
  componi: (s, w, o) => { if(w.t.length > 8) return null; const b = w.toks[w.k], extra = traps(w.t, 1, [b]); return item("componi", o.id, { tiles: mix(w.t.concat([b], extra)), target: w.it, line: w.it, en: w.en }); },
  detta: (s, w, o) => w.t.length > BUILD ? null : item("detta", o.id, { line: w.it, en: w.en }),
  scrivi: (s, w, o) => { const y = s.write.find(z => norm(z.say) === norm(w.it)); return y ? item("scrivi", o.id, { before: y.a, after: y.b, cue: y.cue, answer: y.ok, say: w.it, en: w.en, ask: s.id === "g42.4" ? w.en : "" }) : null; },
  correggi: (s, w, o) => Object.assign(item("errore", o.id, { toks: w.toks, ok: w.k, fix: w.it, en: w.en, write: w.right, head: "One word is wrong. Tap it, then write it right." }), { star: 3 })
};
STAR.correggi = 3;

/* ---------- from ll-mix to ll-ex ---------- */
function shape(x){ const s = x.s; x.star = x.hard; x.type = x.asks[0][0]; x.mix = true; x.ids = x.asks.slice(); x.sent = s.it;
  if(x.options){ x.from = x.options.map(o => o.miss.find(i => i[0] !== "g") || ""); x.answer = x.options[x.ok].t; }
  if(x.tiles){ x.need = s.toks.map(t => t.t); x.target = s.it; x.alt = s.also; if(x.head) x.ask = x.head; x.head = ""; }
  if(/^(completa|scrivi|ascolta)$/.test(x.fmt)){ if(x.en && x.fmt === "completa") x.ask = x.en; x.en = s.en; }
  if(/^(cambia|traduci|dillo)$/.test(x.fmt)){ x.answer = s.it; x.alt = s.also; } if(x.line) x.en = s.en; x.say = s.it; return x; }

/* ---------- one question about one thing ---------- */
const typed = x => /^(scrivi|inglese|traduci|detta|prezzo|cosa|cambia|libero)$/.test(x.fmt) || !!x.write;
/* wrong on three different days: then in another way */
const OTHER = { w: ["cosa", "tocca", "ascolta", "figure", "significa", "italiano"], p: ["quando", "quale", "significa", "componi"], g: ["bene", "componi", "errore"] };
function about(id, o){ o = Object.assign({ min: 1, max: 3, used: new Set(), cost: () => 0, typing: true }, o); if(o.want === undefined) o.want = (o.min + o.max) / 2;
  const t = id[0], x = thing(id), r = K.get(id) || {}, st = t === "g" ? G.BY[id.slice(2)] : null, T = t === "w" ? W : t === "p" ? F : GR, tough = (r.f || 0) >= 3; if(t === "g" ? !st : !x.it || !x.en) return null;
  const price = f => { if(!o.typing && typed({ fmt: f }) || f === "correggi" && !o.typing) return 99; return o.cost(f === "correggi" ? "errore" : f) + 3 * Math.abs((STAR[f] || 2) - o.want) + (tough && !OTHER[t].includes(f) ? 4 : 0) + Math.random() * 2.5; };
  const alone = () => { const L = Object.keys(T).filter(f => STAR[f] >= o.min && STAR[f] <= o.max).map(f => [price(f), f]).filter(p => p[0] < 50).sort((a, b) => a[0] - b[0]);
    const sents = t === "w" ? mix(sentences(x)) : t === "g" ? mix(gram(st)) : [], fresh = sents.filter(s => !o.used.has(s.it));
    for(const [, f] of L){ if(t === "p"){ const y = F[f](x); if(y) return y; continue; }
      if(t === "w" && !W[f].s){ const y = W[f].f(x); if(y) return y; continue; }
      for(const s of fresh){ const y = t === "w" ? W[f].f(x, s, cut(s, x)) : GR[f](st, s, { id }); if(y){ y.sent = s.it; return y; } } }
    /* no other sentence left: then the same one in another question */
    if(!o.strict) for(const [, f] of L) for(const s of sents){ const y = t === "w" ? W[f].s && W[f].f(x, s, cut(s, x)) : t === "g" && GR[f](st, s, { id }); if(y){ y.sent = s.it; return y; } }
    return null; };
  const together = () => { if(K.stage(id) < 0) return null; const y = M.about(id, { min: o.min, max: o.max, step: o.step, used: o.used, also: o.both, free: o.free, speak: true, cost: f => price(f) }); return y && shape(y); };
  /* first alone, then together with other things: from the second day on it is mostly together */
  const both = o.both || Math.random() < (o.together !== undefined ? o.together : K.stage(id) > 1 ? .7 : K.stage(id) > 0 ? .5 : .15), y = both ? together() || alone() : alone() || together();
  if(y && y.sent) o.used.add(y.sent); if(y) y.key = [y.fmt, y.sent || y.term || y.ask || id].join(":"); return y; }

/* ---------- three or four words at once ---------- */
function group(ids, o){ o = o || {}; const X = ids.map(thing).filter(x => x.it && x.en), cost = o.cost || (() => 0), pics = X.map(x => P.ofWord(x.id)), can = []; if(X.length < 3 || X.some((x, i) => X.some((y, j) => j > i && same(x, y)))) return null;
  const mk = (fmt, pairs) => ({ fmt, ids, asks: ids, type: "w", star: 1, pairs, key: fmt + ":" + ids.join("|") });
  can.push([cost("abbina") + Math.random(), () => mk("abbina", X.map(x => [x.it, plain(x.en)]))], [cost("suoni") + Math.random(), () => mk("suoni", X.map(x => [x.it, plain(x.en)]))]);
  if(pics.every(Boolean)) can.push([cost("figure") + Math.random() - 1, () => mk("figure", pics.map(p => [p.it, p.pic]))]); return can.sort((a, b) => a[0] - b[0])[0][1](); }

/* ---------- the score ---------- */
function score(x, res){ const helped = !res.first || x.star < 3, asks = x.asks || []; if(res.free || !asks.length) return x.fmt === "veloce" ? (res.detail || []).map((ok, k) => ok === null || !x.ids[k] ? null : { id: x.ids[k], ok, helped: true }).filter(Boolean) : [];
  if(x.mix && res.given !== undefined){ const g = M.grade(x, res.given); if(res.ok) return asks.map(id => ({ id, ok: true, helped })); return g.parts.length ? g.parts.map(p => ({ id: p.id, ok: p.ok, helped: true })) : asks.map(id => ({ id, ok: false, helped: true })); }
  if(x.pairs || x.turns) return asks.map((id, k) => id ? { id, ok: res.detail ? !!res.detail[k] : res.ok, helped: true } : null).filter(Boolean);
  if(x.missed && !res.ok){ const bad = x.missed(res.given); return asks.filter(id => bad.includes(id)).map(id => ({ id, ok: false, helped: true })); }
  if(!res.ok && x.from && typeof res.given === "number" && x.from[res.given]) K.mixed(asks[0], x.from[res.given]);
  return asks.map(id => ({ id, ok: res.ok, helped })); }
/* need = right answers before a grammar step counts: 2 in a round of Practise, 1 in a scene */
function session(need){ need = need || 2; const T = {}; return { answer(x, res){ const wrong = []; if(x.first){ K.met(x.ids[0]); return wrong; }
  score(x, res).forEach(p => { if(!p.ok && !wrong.includes(p.id)) wrong.push(p.id); if(p.id[0] !== "g") return K.answer(p.id, p.ok, p.helped, x.info && x.info[p.id]); const t = T[p.id] = T[p.id] || { y: 0, n: 0 }; if(!p.ok){ t.n++; return K.answer(p.id, false, true); } t.y++; if(t.y >= need && t.y >= 3 * t.n) K.answer(p.id, true, p.helped); }); return wrong; } }; }

/* ---------- the mistakes once more ---------- */
function back(wrong, o){ o = Object.assign({ used: new Set() }, o); const out = [], done = {}, seen = {}; wrong.forEach(w => { const s = seen[w.id]; if(!s) seen[w.id] = Object.assign({}, w); else s.star = Math.max(s.star, w.star); });
  const L = Object.values(seen); L.forEach((w, i) => { if(done[w.id]) return; const last = out[out.length - 1], cost = f => (f === w.fmt ? 6 : 0) + (last && last.fmt === f ? 5 : 0) + (f === "dillo" && window.LLEx.quiet.mouth ? 50 : 0); let x = null;
    const base = { min: w.star, max: 3, want: w.star, cost, used: o.used, step: o.step, free: true };
    /* two mistakes in one question when a sentence has both */
    const pair = L.find((v, j) => j > i && !done[v.id] && v.star <= w.star); if(pair && L.length > 2){ const y = about(w.id, Object.assign({ both: pair.id }, base)); if(y && y.asks.includes(pair.id)){ x = y; done[pair.id] = 1; } }
    x = x || about(w.id, Object.assign({ strict: true }, base)) || about(w.id, base) || about(w.id, Object.assign({}, base, { min: 1, want: 3 })); if(x){ done[w.id] = 1; x.back = true; out.push(x); } });
  return out; }

window.LLMake = { wrongs, about, group, score, session, back, typed, thing, others, sentences, traps, shape, mix, norm, plain, reset(){ BANK = null; } };
})();
