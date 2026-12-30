/* LinguaLecta: which 10 questions a round of Practise has (app/round.js).
   Only the choosing: the memory is lessons/shared/ll-know.js, the look of the questions is in app.js (PQ…).

   LLRound.build(kind, { hard })   kind = all · words · phrases · grammar · mistakes · gstep:<id>. hard = the learner starts at A2 or higher
   LLRound.answer(items, item, ok, detail)   sends an answer to the memory

   What comes first: mistakes (at most 3) → a few new common words and phrases → what is due → started ones that were not asked today → mastered longest ago → the same things once more in another question.
   Never too much that is new (NEW, FRESH below): a round that is not full repeats, it does not add more new things.
   Words, phrases and grammar each have their own queue: many story words waiting do not stop the phrases.
   What a question looks like follows from the stage:
     words     0 what it means · 1 in a sentence (read or heard) · 2 write it
     phrases   new: what it means, later in the round the reply · 0 the reply · 1 put it in order, or only hear it (one or two words: when do you say it) · 2 write it from the English
     grammar   always two questions of a step, both must be right (a whole round about one step: three right for every mistake) · 0 choose · 1 find the mistake, put in order · 2 fill it in yourself
   An item: { id, fmt, type: w | p | g, ids, what the format needs }. The formats are described above each PQ… in app.js. */
(function(){
"use strict";
var K = window.LLKnow, C = window.LLCore, G = window.LLGrammar;
var TEN = 10;
/* new common words and phrases. round = at most in one round · day = at most on one day (words of a lesson count too) · room = more only when fewer than this many of that kind are due.
   One a day always comes, also with a long queue, so that everybody gets through the lists. first = somebody who knows almost nothing yet; only = a round of only words or only phrases */
var NEW = { w:{ round:2, first:3, only:3, day:4, dayOnly:6, room:12 }, p:{ round:1, first:2, only:2, day:2, dayOnly:4, room:8 } };
var FRESH = 5;                    /* at most so many things in a round that were never right before: new ones and the ones a lesson just showed */
var SLIPS = 8;                    /* so many mistakes waiting in the common words (or in the phrases): first those, no new ones */
var STORY = 2;                    /* so many words from lessons come in every round, also when many common words are due */
var WAY = 8;                      /* at most so many phrases are on their way at once */
var SHARE = { w:5, p:3, g:2 };    /* how the ten are divided in "Everything" */
var HEAR = 8, READ = 12, BUILD = 7;   /* the longest sentence to listen to, to read, and to build by ear */

function mix(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function norm(t){ return String(t || "").toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,;:«»"()…]/g, "").replace(/\s+/g, " ").trim(); }
function size(t){ return String(t || "").trim().split(/\s+/).length; }
function stripEnd(t){ return String(t).replace(/[!?.,;:…]+$/, ""); }

/* ---- wrong tiles that look right (another form of a word in the sentence). They keep the capital and the . ! ? of the word, so the first and the last tile do not give the answer away ---- */
var TRAP = {il:["la","lo"],la:["il","le"],lo:["il","la"],i:["le","gli"],le:["i","la"],gli:["i","le"],un:["una","uno"],una:["un","uno"],uno:["un","una"],al:["alla","allo"],alla:["al","alle"],del:["della","dei"],della:["del","delle"],nel:["nella","nei"],nella:["nel","nelle"],sul:["sulla"],in:["nel","a"],a:["al","in"],di:["da","del"],da:["di","dal"],per:["di","da"],con:["col","come"],non:["no","né"],no:["non"],"è":["e","sono"],e:["è","ed"],"c'è":["ci","c'era"],ci:["mi","ti"],mi:["me","ti"],ti:["te","mi"],me:["mi"],che:["chi","cosa"],chi:["che"],come:["con","cosa"],sono:["è","siamo"],ho:["ha","hai"],ha:["ho","hanno"],hai:["ha","ho"],va:["vai","vado"],fa:["fai","faccio"],sei:["è","siete"],siamo:["sono","siete"],molto:["molta","molti"],tutto:["tutti","tutta"],buon:["buono","buona"],buono:["buona","buon"],bello:["bella","bel"],grazie:["grazia"],prego:["prega"],quanto:["quanta","quanti"],questo:["questa","questi"],quello:["quella","quel"]};
function trapOf(w){
  var m = w.match(/^(.*?)([.!?,;:»]*)$/), core = m[1], low = core.toLowerCase(), out = [], cap = /^[A-ZÀ-Ý]/.test(core), end = low.slice(-1), stem = low.slice(0, -1);
  if(TRAP[low]) out = TRAP[low].slice();
  else if(low.length > 2 && /^[a-zà-ù']+$/.test(low)){
    if(/iamo$/.test(low)) out = mix([low.replace(/iamo$/, "ate"), low.replace(/iamo$/, "ete")]);
    else if(!/[aeiou]i$/.test(low) && { o:1, a:1, e:1, i:1 }[end]) out = { o:["a", "i"], a:["e", "o"], e:["i", "a"], i:["e", "o"] }[end].map(function(x){ return stem + x; });
  }
  return out.map(function(t){ return (cap ? t.charAt(0).toUpperCase() + t.slice(1) : t) + m[2]; });
}
function traps(words, n, have){
  var seen = {}, out = [], used = {}, last = words.length - 1; words.concat(have || []).forEach(function(w){ seen[norm(w)] = 1; });
  var cand = mix([].concat.apply([], words.map(function(w, i){ return trapOf(w).map(function(t, j){ return { t:t, i:i, j:j, edge:i === 0 || i === last }; }); }))).sort(function(a, b){ return a.j - b.j || b.edge - a.edge; });
  [0, 1].forEach(function(again){ cand.forEach(function(c){ var k = norm(c.t); if(out.length >= n || !k || seen[k] || !again && used[c.i]) return; seen[k] = used[c.i] = 1; out.push(c.t); }); });
  return out;
}

/* ---- only by ear: the sentence is not on the page. pool = other sentences [it, en] ---- */
/* what you hear, and three meanings. The wrong ones belong to sentences that look most like this one, so one word is not enough */
function hear(line, en, pool, type, id){
  var mine = norm(line).split(" "), q = /\?$/.test(line), seen = [norm(en)], out = [];
  pool.map(function(s){ var w = norm(s[0]).split(" "), both = w.filter(function(t){ return mine.indexOf(t) >= 0; }).length;
      return { it:s[0], en:s[1], n:2 * both + (w[0] === mine[0] ? 1 : 0) - .5 * Math.abs(w.length - mine.length) - (/\?$/.test(s[0]) === q ? 0 : 6) + 1.5 * Math.random() }; })
    .sort(function(a, b){ return b.n - a.n; })
    .forEach(function(s){ if(out.length < 2 && s.en && norm(s.it) !== norm(line) && seen.indexOf(norm(s.en)) < 0){ seen.push(norm(s.en)); out.push(s.en); } });
  return out.length < 2 ? null : item({ fmt:"senti", line:line, options:mix([en].concat(out)), answer:en }, type, [id]);
}
/* build what you hear, with two wrong tiles */
function rebuild(line, en, type, id){ var t = line.trim().split(/\s+/), w = traps(t, 2);
  return w.length < 2 || !en ? null : item({ fmt:"componi", tiles:mix(t.concat(w)), target:t.join(" "), line:line, say:line, en:en }, type, [id]); }

/* ---- words ---- */
var KIND = { 0:"v", 1:"v", 5:"v", 4:"a", 9:"a" };   /* the groups of LLCore with verbs, and with describing and small words. The others are things */
function kindOf(x){ return /^to /.test(x.en || "") ? "v" : x.group === undefined ? "n" : KIND[x.group] || "n"; }
function plain(en){ return String(en || "").replace(/^(the|an?) /, ""); }
function senses(en){ return plain(en).toLowerCase().replace(/\([^)]*\)/g, "").split(/[;,\/]/).map(function(t){ return t.replace(/^\s*to /, "").trim(); }).filter(Boolean); }
function same(a, b){ return senses(a.en).some(function(s){ return senses(b.en).indexOf(s) >= 0; }) || K.bare(a.it) === K.bare(b.it); }
/* n other words of the same kind: words the learner has met first, then common words of the same group */
function others(x, n, ok){
  var k = kindOf(x), met = mix(K.list("w").filter(function(y){ return y.en; })), out = [];
  var near = mix(C.WORDS.filter(function(y){ return y.group === x.group; })), far = mix(C.WORDS);
  met.slice(0, 40).concat(near, far).forEach(function(y){
    if(out.length >= n || y.id === x.id || kindOf(y) !== k || same(x, y) || out.some(function(z){ return same(z, y); }) || ok && !ok(y)) return; out.push(y); });
  return out;
}
/* the sentence of a word, cut at the word */
function cut(x){
  if(!x.ex || !x.form || size(x.ex) > READ) return null;
  var toks = x.ex.split(/\s+/), n = size(x.form), f = norm(x.form), hit = [];
  for(var i = 0; i + n <= toks.length; i++) if(norm(toks.slice(i, i + n).join(" ")) === f) hit.push(i);
  if(hit.length !== 1 || toks.length < 3) return null;
  var k = hit[0], word = toks.slice(k, k + n).join(" "), core = stripEnd(word).replace(/^[«"]/, "");
  return { toks:toks, k:k, n:n, before:toks.slice(0, k).join(" "), word:core, after:(word.slice(word.indexOf(core) + core.length) + " " + toks.slice(k + n).join(" ")).trim() };
}
function item(o, type, ids){ o.type = type; o.ids = ids; o.id = [o.fmt, ids.join("|"), o.part || ""].join(":"); return o; }
function meaning(x){ var en = plain(x.en); return item({ fmt:"scegli", term:x.it, options:mix([en].concat(others(x, 2).map(function(y){ return plain(y.en); }))), answer:en, say:x.it, note:x.ex ? [x.ex, x.exEn] : null }, "w", [x.id]); }
function wordItem(x, stage){
  var s = cut(x), cue = plain(x.cue || x.en);
  if(stage < 1) return meaning(x);
  if(stage === 3) stage = Math.random() < .5 ? 1 : 2;
  if(stage === 1){
    if(!s) return item({ fmt:"scegli", part:"en", term:plain(x.en), tk:"en", options:mix([x.it].concat(others(x, 2).map(function(y){ return y.it; }))), answer:x.it, say:x.it }, "w", [x.id]);
    var can = ["completa"]; if(s.n === 1 && s.toks.length >= 4) can.push("tocca"); if(s.toks.length <= HEAR) can.push("ascolta");
    if(s.toks.length <= HEAR && x.exEn) can.push("senti"); if(s.toks.length <= BUILD && x.exEn) can.push("componi");
    var f = mix(can)[0], has = " " + norm(s.word) + " ";
    if(f === "senti" || f === "componi"){
      var e = f === "componi" ? rebuild(x.ex, x.exEn, "w", x.id) : hear(x.ex, x.exEn, C.WORDS.concat(K.list("w")).filter(function(y){ return y.ex && y.exEn && size(y.ex) <= HEAR && (" " + norm(y.ex) + " ").indexOf(has) < 0; }).map(function(y){ return [y.ex, y.exEn]; }), "w", x.id);
      if(e) return e; f = "completa"; }
    if(f === "tocca") return item({ fmt:f, toks:s.toks, ok:s.k, ask:cue, say:x.ex, en:x.exEn }, "w", [x.id]);
    var cap = /^[A-ZÀ-Ý]/.test(s.word), opts = [s.word].concat(others(x, 2, function(y){ return norm(x.ex).indexOf(norm(y.it)) < 0; }).map(function(y){ var w = y.form && !/\s/.test(y.form) ? y.form.toLowerCase() : K.bare(y.it); return cap ? w.charAt(0).toUpperCase() + w.slice(1) : w; }));
    return item(f === "ascolta" ? { fmt:f, line:x.ex, before:s.before, after:s.after, answer:s.word, options:mix(opts), en:x.exEn } : { fmt:f, before:s.before, after:s.after, answer:s.word, options:mix(opts), cue:cue, say:x.ex, en:x.exEn }, "w", [x.id]);
  }
  return item(s ? { fmt:"scrivi", before:s.before, after:s.after, answer:s.word, alt:[x.it, K.bare(x.it)], cue:cue, say:x.ex, en:x.exEn } : { fmt:"scrivi", before:"", after:"", answer:x.it, alt:[K.bare(x.it)], cue:plain(x.en), say:x.it }, "w", [x.id]);
}
/* four words and their meanings */
function pairs(xs){ return item({ fmt:"abbina", pairs:xs.map(function(x){ return [x.it, plain(x.en), x.id]; }), order:mix(xs.map(function(_, i){ return i; })) }, "w", xs.map(function(x){ return x.id; })); }

/* ---- phrases ---- */
function noClash(p, q){ return q.id !== p.id && q.en !== p.en && (p.clash || []).indexOf(q.id) < 0 && (q.clash || []).indexOf(p.id) < 0; }
/* n other phrases that can never be a good answer too */
function wrongs(p, n, ok){ var out = [], met = mix(K.list("p")).filter(function(q){ return q.sit !== "day"; }), all = mix(Object.keys(C.P).map(function(i){ return C.P[i]; }).filter(function(q){ return q.sit !== "scene"; })).filter(function(q){ return q.sit !== "day"; });
  met.concat(all).forEach(function(q){ if(out.length < n && q.it && noClash(p, q) && out.every(function(z){ return z.id !== q.id && z.en !== q.en; }) && (!ok || ok(q))) out.push(q); }); return out; }
function about(p, part){ return item({ fmt:"scegli", part:part, term:p.it, options:mix([p.en].concat(wrongs(p, 2).map(function(q){ return q.en; }))), answer:p.en, say:p.it }, "p", [p.id]); }
function reply(p){ return item({ fmt:"scegli", line:p.cue[0], lineEn:p.cue[1], options:mix([p.it].concat(wrongs(p, 2).map(function(q){ return q.it; }))), answer:p.it, say:p.it, en:p.en }, "p", [p.id]); }
function when(p){ return item({ fmt:"scegli", term:p.it, tk:"when", options:mix([p.cue].concat(wrongs(p, 2, function(q){ return !!q.cue; }).map(function(q){ return q.cue; })).map(function(c){ return c[0]; })), answer:p.cue[0], en:p.cue[1], say:p.it }, "p", [p.id]); }
function order(p){ var t = p.it.split(/\s+/); return item({ fmt:"ordina", tiles:mix(t.concat(traps(t, t.length > 3 ? 3 : 2))), target:p.it, head:p.en, answer:p.it, say:p.it }, "p", [p.id]); }
/* the whole phrase, or in a long one the two words that matter most */
function write(p){
  var t = p.it.split(/\s+/), k = 0, best = 0;
  if(t.length <= 4) return item({ fmt:"scrivi", before:"", after:"", ask:p.en, answer:stripEnd(p.it), say:p.it }, "p", [p.id]);
  for(var i = 0; i + 1 < t.length; i++){ var n = stripEnd(t[i]).length + stripEnd(t[i + 1]).length; if(!/[.,!?]$/.test(t[i]) && n > best){ best = n; k = i; } }
  var last = t[k + 1], tail = last.slice(stripEnd(last).length);
  return item({ fmt:"scrivi", before:t.slice(0, k).join(" "), answer:stripEnd(t[k] + " " + last), after:(tail + " " + t.slice(k + 2).join(" ")).trim(), ask:p.en, say:p.it }, "p", [p.id]);
}
function chat(ps){ var s = C.SITS.find(function(x){ return x.id === ps[0].sit; });
  return item({ fmt:"chat", turns:ps.map(function(p){ return { fox:{ it:p.cue[0], en:p.cue[1] }, opts:mix([{ it:p.it, en:p.en, ok:true }].concat(wrongs(p, 2).map(function(q){ return { it:q.it, en:q.en }; }))) }; }), end:s.end }, "p", ps.map(function(p){ return p.id; })); }
function phraseItem(p, stage){
  if(stage === 3) stage = Math.random() < .5 ? 1 : 2;
  if(stage < 1) return p.cue ? reply(p) : about(p);
  if(stage === 1){ var n = size(p.it), can = [n > 2 ? order(p) : p.cue ? when(p) : about(p)];
    if(n <= HEAR) can.push(hear(p.it, p.en, wrongs(p, 40).map(function(q){ return [q.it, q.en]; }), "p", p.id));
    if(n > 2 && n <= BUILD) can.push(rebuild(p.it, p.en, "p", p.id));
    return mix(can.filter(Boolean))[0]; }
  return write(p);
}

/* ---- grammar ---- */
function join(a, w, b){ return [a, w, b].join(" ").replace(/\s+/g, " ").replace(/\s+([.,!?;:])/g, "$1").trim(); }
var lastWrong = [];               /* the wrong words of the last questions "Trova l'errore": the next one is another word */
function gItems(s){
  var i = "g:" + s.id, o = s.order;
  var err = mix(s.wrong).sort(function(a, b){ return lastWrong.indexOf(norm(b.toks[b.ok])) < 0 ? 1 : lastWrong.indexOf(norm(a.toks[a.ok])) < 0 ? -1 : 0; });
  return {
    choose:s.rows.map(function(r, k){ return item({ fmt:"completa", part:"c" + k, before:r.a, after:r.b, answer:r.ok, options:mix(s.choices), en:r.en, say:join(r.a, r.ok, r.b) }, "g", [i]); }),
    error:err.map(function(w, k){ return item({ fmt:"errore", part:"e" + norm(w.fix), toks:w.toks, ok:w.ok, fix:w.fix, en:w.en }, "g", [i]); }),
    order:[item({ fmt:"ordina", tiles:mix(o.words.concat([o.trap], traps(o.words, 1, [o.trap]))), target:o.words.join(" "), head:o.head, answer:o.words.join(" "), say:o.words.join(" ") }, "g", [i])],
    write:mix(s.write).map(function(r){ return item({ fmt:"scrivi", part:"w" + norm(r.say), before:r.a, after:r.b, answer:r.ok, cue:r.cue, say:r.say, en:r.en, showEn:true }, "g", [i]); }),
    chat:[item({ fmt:"chat", turns:s.chat.map(function(t){ return { fox:t.fox, opts:mix(t.opts) }; }), end:{ it:"Perfetto! Te lo ricordi bene.", en:"Perfect! You remember it well." } }, "g", [i])]
  };
}
/* the two questions for today; more = the other questions of this step too */
function gramPair(id, stage, more){
  var s = G.BY[id], a = gItems(s), two = stage < 1 ? a.choose.slice(0, 2) : stage === 1 ? [a.error[0], a.order[0]] : stage === 2 ? a.write.slice(0, 2) : [a.error[0], a.write[0]];
  two.forEach(function(x){ x.two = true; if(x.fmt === "errore") lastWrong = [norm(x.toks[x.ok])].concat(lastWrong).slice(0, 6); });
  return more ? two.concat(a.choose.concat(a.chat, a.error, a.order, a.write).filter(function(x){ return !two.some(function(t){ return t.id === x.id; }); })) : two;
}

/* ---- choosing ---- */
/* everything that can be asked, in order of need: [step, thing]. step: 0 mistake · 1 due · 2 new · 4 started, not asked today · 5 mastered, longest ago · 5.5 done today already · 6 more new: only when a round can not be filled in any other way */
function line(type, o){
  var t = K.day(), due = K.due(type), rank = {}, out = [], allow = 0;
  if(NEW[type]){
    var L = NEW[type], today = K.list(type).filter(function(x){ return x.common && x.m === t && x.sit !== "day" && x.sit !== "scene"; }).length, start = K.list("w").length + K.list("p").length < 8;
    var slips = K.list(type).filter(function(x){ return x.x && (type !== "w" || x.common); }).length, most = o.only ? L.only : start ? L.first : L.round;
    allow = slips >= SLIPS ? 0 : Math.min(most, Math.max(0, (o.only ? L.dayOnly : L.day) - today)); if(due.length >= L.room) allow = Math.min(allow, today ? 0 : 1); }
  due.forEach(function(x){ rank[x.id] = 1; out.push([x.x ? 0 : 1, x]); });
  var known = K.list(type).filter(function(x){ return !rank[x.id] && x.d !== t; });
  function add(step, list){ list.forEach(function(x){ out.push([step, x]); }); }
  if(type === "w"){
    var fresh = C.WORDS.filter(function(w){ return K.stage(w.id) < 0; }); if(o.hard) fresh = fresh.filter(function(w){ return w.level !== "A1"; }).concat(fresh.filter(function(w){ return w.level === "A1"; }));
    add(2, fresh.slice(0, allow)); add(6, fresh.slice(allow));
  } else if(type === "p"){
    var way = K.list("p").filter(function(x){ return x.n < 3; }).length, sit = C.SITS.find(function(s){ return s.ph.some(function(p){ return K.stage(p.id) < 0; }); });
    var next = sit ? sit.ph.filter(function(p){ return K.stage(p.id) < 0; }) : [];
    var free = Math.max(0, Math.min(allow, WAY - way)); add(2, next.slice(0, free)); add(6, next.slice(free, Math.max(0, WAY - way)));
  }
  add(4, mix(known.filter(function(x){ return x.n < 3; })));
  add(5, known.filter(function(x){ return x.n > 2; }).sort(function(a, b){ return (a.d || "") < (b.d || "") ? -1 : 1; }));
  add(o.today ? 5 : 5.5, mix(K.list(type).filter(function(x){ return !rank[x.id] && x.d === t; })));   /* what you did today, once more: better than ever more new things. Only grammar: sooner than words and phrases */
  return out.sort(function(a, b){ return a[0] - b[0]; });
}
/* the questions for one thing */
function unit(type, x, step){
  var n = K.stage(x.id);
  if(type === "g") return gramPair(x.id.slice(2), n);
  if(type === "w") return [wordItem(x, n)];
  if(n < 0 && x.cue){ var a = about(x, "new"), b = reply(x); a.first = true; b.needs = [a.id]; return [a, b]; }
  return [phraseItem(x, n)];
}
function build(kind, o){
  o = o || {}; kind = kind || "all";
  if(kind.indexOf("gstep:") === 0){ var id = kind.slice(6), step = gramPair(id, K.stage("g:" + id), true); return arrange(step.slice(0, TEN), true); }
  var only = { words:"w", phrases:"p", grammar:"g" }[kind], Q = { w:line("w", { hard:o.hard, only:only === "w" }), p:line("p", { hard:o.hard, only:only === "p" }), g:line("g", { hard:o.hard, today:only === "g" }) }, used = {}, units = [], n = { w:0, p:0, g:0, all:0 }, bad = 0, easy = 0, fresh = 0, typed = 0, typing = 4;
  /* take from one line: only the steps up to `max`, at most `share` questions of this kind */
  function take(type, min, max, share, worst){
    Q[type].forEach(function(q){
      var x = q[1]; if(used[x.id] || q[0] < min || q[0] > max || n.all >= TEN || n[type] >= share) return;
      if(q[0] === 0 && bad >= worst) return;
      var raw = K.stage(x.id) < 1; if(raw && fresh >= FRESH && kind !== "mistakes" && max < 6) return;
      var first = K.stage(x.id) < 1 && type === "w" && easy < 4;       /* four easy words are one question: Abbina */
      var u = unit(type, x, q[0]), add = first && easy ? 0 : u.length;
      if(n.all + add > TEN) return;
      var t = u.filter(function(i){ return i.fmt === "scrivi"; }).length; if(t && typed + t > typing) return; typed += t;      /* four times typing in one round is enough; what is left waits for the next one */
      used[x.id] = 1; if(raw) fresh++; if(q[0] === 0) bad++; if(first) easy++;
      units.push({ type:type, x:x, items:u, easy:first }); n[type] += add; n.all += add; });
  }
  /* fewer than four easy words are single questions after all: then there may be one or two too many */
  function each(f){ ["w", "p", "g"].forEach(function(t){ if(!only || t === only) f(t); }); }
  function all(max){ var s = only ? { w:TEN, p:TEN, g:TEN } : SHARE;
    if(kind === "mistakes") ["w", "p", "g"].forEach(function(t){ take(t, 0, 0, TEN, TEN); });
    var worst = kind === "mistakes" ? TEN : only ? TEN : 3;
    if(kind !== "mistakes" && !only){ take("w", 0, 0, 1, 1); take("p", 0, 0, s.p, 2); }   /* the mistakes are not all words */
    each(function(t){ take(t, 0, 0, s[t], worst); }); each(function(t){ take(t, 2, 2, s[t], worst); }); if(!only || only === "w") story(); each(function(t){ take(t, 0, 1, s[t], worst); });
    each(function(t){ take(t, 0, 2, TEN, worst); }); if(only) again();
    each(function(t){ take(t, 0, 4, TEN, worst); }); each(function(t){ take(t, 0, 5, TEN, TEN); }); more(2); more(3); each(function(t){ take(t, 5, 5.5, TEN, TEN); }); more(4); typing = TEN; each(function(t){ take(t, 0, 5.5, TEN, TEN); }); if(only !== "g") each(function(t){ take(t, 6, 6, TEN, TEN); }); }
  /* words of the lessons: one that a lesson just showed, and one that is on its way */
  function story(){ var L = Q.w; [function(x){ return x.n < 1; }, function(x){ return x.n > 0; }].forEach(function(f){
    Q.w = L.filter(function(q){ return q[0] === 1 && !q[1].common && f(q[1]); }).slice(0, STORY / 2); take("w", 1, 1, TEN, 3); }); Q.w = L; }
  /* not full? Then the same things once more, each time another question: at most `most` for one thing. What you have just met stays easy */
  function more(most){ units.slice().forEach(function(u){ if(n.all >= TEN || u.type === "g" || u.items.length >= most) return;
    var have = u.items.map(function(x){ return x.id; }), s = K.stage(u.x.id), it = null;
    for(var i = 0; i < 12 && !it; i++){ it = u.type === "w" ? wordItem(u.x, s < 1 || i % 2 ? 1 : 2) : phraseItem(u.x, s < 1 || i % 2 ? 1 : 2); if(have.indexOf(it.id) >= 0 || it.fmt === "scrivi" && typed >= typing) it = null; }
    if(it){ it.again = true; if(it.fmt === "scrivi") typed++; u.items.push(it); n.all++; n[u.type]++; } }); }
  /* only words: a new word comes back in its sentence, instead of ever more new words */
  function again(){ if(only !== "w") return; units.slice().forEach(function(u){ if(n.all >= TEN || K.stage(u.x.id) > 0 || u.items.length > 1) return; u.items.push(Object.assign(wordItem(u.x, 1), { again:true })); n.all++; }); }
  all();
  if(only === "g") while(n.all < TEN && units.length){ var before = n.all; units.forEach(function(u){ if(n.all >= TEN) return; var a = gramPair(u.x.id.slice(2), K.stage(u.x.id), true).filter(function(x){ return !u.items.some(function(y){ return y.id === x.id; }); }); if(a.length){ u.items.push(a[0]); n.all++; } }); if(n.all === before) break; }
  if(n.all < TEN){ only = null; all(); }                              /* always ten: the rest comes from everything */
  return arrange(pack(units));
}
/* four easy words become one Abbina; phrases of one situation become one talk with the fox when there are too many questions */
function pack(units){
  var easy = units.filter(function(u){ return u.easy; }), out = [], four = easy.length === 4 && pairs(easy.map(function(u){ return u.x; }));
  if(four) out.push(four);
  units.forEach(function(u){ var one = four && u.easy ? four : u.items[0]; u.items.forEach(function(x, k){ if(k === 0 && one === four) return; if(x.again) x.needs = [one.id]; out.push(x); }); });
  while(out.length > TEN){
    var r = out.filter(function(x){ return x.lineEn && !x.again; }), s = r.find(function(x){ return r.some(function(y){ return y !== x && C.P[y.ids[0]].sit === C.P[x.ids[0]].sit; }); });
    if(s){ var t = r.find(function(y){ return y !== s && C.P[y.ids[0]].sit === C.P[s.ids[0]].sit; }), c = chat([C.P[s.ids[0]], C.P[t.ids[0]]]); c.needs = (s.needs || []).concat(t.needs || []); out = out.filter(function(x){ return x !== s && x !== t; }).concat([c]);
      out.forEach(function(x){ if(x.needs && x !== c) x.needs = x.needs.map(function(i){ return i === s.id || i === t.id ? c.id : i; }); }); }
    else { var k = out.map(function(x){ return !x.two && !x.first && (!x.needs || x.again) && x.fmt !== "abbina" && !out.some(function(y){ return (y.needs || []).indexOf(x.id) >= 0; }); }).lastIndexOf(true); out.splice(k < 0 ? out.length - 1 : k, 1); }
  }
  return out;
}
/* the order: never three of one kind after each other, seldom the same format twice, the reply some time after the phrase, writing towards the end */
function arrange(list, ladder){
  var out = [], rest = ladder ? list.slice() : mix(list), kinds = {}; list.forEach(function(x){ kinds[x.type] = 1; });
  var mono = Object.keys(kinds).length < 2;
  while(rest.length){
    var at = out.length, a = out[at - 1], b = out[at - 2], best = null, low = 1e9;
    rest.forEach(function(x){
      var where = (x.needs || []).map(function(i){ return out.findIndex(function(y){ return y.id === i; }); });
      if(where.some(function(i){ return i < 0; })) return;
      var cost = Math.random(), of = function(t){ return rest.filter(function(y){ return y.type === t; }).length; };
      if(a && a.fmt === x.fmt) cost += a.fmt === "scegli" ? 4 : 7;
      if(!mono && a && b && a.type === x.type && b.type === x.type) cost += 40;
      if(a && a.ids[0] === x.ids[0]) cost += 12;
      if(where.some(function(i){ return at - i < 3; })) cost += 9;
      if(x.fmt === "scrivi") cost += Math.max(0, 6 - at);
      if(x.first) cost -= 5; if(x.fmt === "abbina") cost += at < 2 ? -3 : 2;
      if(ladder) cost += 3 * Math.abs(list.indexOf(x) - at);               /* one step: from easy to hard */
      if(!mono) Object.keys(kinds).forEach(function(t){ if(t !== x.type && of(t) > 2 * (rest.length - of(t))) cost += 30; });   /* keep something else for between them */
      cost -= mono ? 0 : of(x.type) * 1.5;
      if(cost < low){ low = cost; best = x; } });
    if(!best) best = rest[0];
    out.push(best); rest.splice(rest.indexOf(best), 1);
  }
  return out;
}

/* ---- an answer goes to the memory. detail = per pair or per turn: was it right at once? ---- */
function answer(items, x, ok, detail){
  if(x.fmt === "abbina") return x.ids.forEach(function(i, k){ K.answer(i, !!(detail && detail[k]), true); });
  if(x.fmt === "chat" && x.type === "p") return x.ids.forEach(function(i, k){ K.answer(i, detail ? !!detail[k] : ok, true); });
  if(x.first){ K.met(x.ids[0]); return; }                              /* a new phrase: this was only to get to know it */
  x.done = ok ? 1 : -1;
  if(x.type === "g" && ok){                                           /* a step needs two right answers, and three for every mistake. Nearly mastered: only what you wrote yourself counts */
    var own = K.stage(x.ids[0]) === 2, mine = items.filter(function(y){ return y.type === "g" && y.ids[0] === x.ids[0] && (!own || y.fmt === "scrivi"); });
    var n = function(d){ return mine.filter(function(y){ return y.done === d; }).length; };
    if(own && x.fmt !== "scrivi" || n(1) < 2 || n(1) < 3 * n(-1)) return; }
  K.answer(x.ids[0], ok, x.fmt !== "scrivi");
}

window.LLRound = { build:build, answer:answer, norm:norm, mix:mix, traps:traps };
})();
