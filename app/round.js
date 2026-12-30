/* LinguaLecta: which 12 questions a round of Practise has (app/round.js).
   Only the choosing. The questions themselves: lessons/shared/ll-make.js and ll-fun.js. The look: ll-ex.js. The memory: ll-know.js.

   LLRound.build(kind, { hard })   kind = all · words · phrases · grammar · mistakes · gstep:<id>. hard = the learner starts at A2 or higher

   1  Few things, often: about 4 to 7 things in one round, each 2 to 5 times, every time in another exercise. At most one grammar rule. What fills the rest is known already.
   2  Which things: mistakes (at most 3) → a few new common words and phrases → what is due → started ones → mastered longest ago. Never too much that is new (NEW, FRESH).
      Words, phrases and grammar each have their own queue: many story words waiting do not stop the phrases.
   3  Each thing gets harder: choose → build → write. The first two questions are easy, ★★★ comes mostly in the second half and one stands at the end. A round with mostly new things has little ★★★.
   4  First a thing alone, then together with others in one sentence (ll-mix.js). Now and then both ways: what you wrote by ear comes back from the English.
   5  Something playful in every round, "say what you like" now and then, Veloce! in one of three rounds.
   Never the same exercise twice in a row, at most four times typing. The mistakes that come back at the end are not here: ll-again.js */
(function(){
"use strict";
var K = window.LLKnow, C = window.LLCore, G = window.LLGrammar, MK = window.LLMake, FUN = window.LLFun;
var N = 12, TYPING = 4;
/* new common words and phrases. round = at most in one round · day = at most on one day (words of a lesson count too) · room = more only when fewer than this many of that kind are due.
   One a day always comes, also with a long queue, so that everybody gets through the lists. first = somebody who knows almost nothing yet; only = a round of only words or only phrases */
var NEW = { w:{ round:2, first:3, only:3, day:4, dayOnly:6, room:12 }, p:{ round:1, first:2, only:2, day:2, dayOnly:4, room:8 } };
var FRESH = 4;                    /* at most so many things in a round that were never right before: new ones and the ones a lesson just showed */
var SLIPS = 8;                    /* so many mistakes waiting in the common words (or in the phrases): first those, no new ones */
var OWN = 2;                      /* phrases the learner added that were never asked: at most so many in a round, the oldest first. They go before new everyday phrases */
var WAY = 8;                      /* at most so many phrases are on their way at once */
var SHARE = { all:{ w:2, p:1, g:1 }, words:{ w:6 }, phrases:{ p:5 }, grammar:{ g:1, w:3 }, mistakes:{ w:6, p:6, g:1 } };
var mix = MK.mix;

/* everything that can be asked, in order of need: [step, thing]. step: 0 mistake · 1 due · 2 new · 4 started, not asked today · 5 mastered, longest ago · 5.2 added phrases that still wait · 5.5 done today already · 6 more new: only when there is nothing else */
function line(type, o){
  var t = K.day(), due = K.due(type), rank = {}, out = [], allow = 0;
  /* the phrases the learner added: two at a time (one when many are on their way). The rest waits, and comes sooner only when there is nothing else to ask */
  var mine = type === "p" ? due.filter(function(x){ return K.unasked(x.id); }).sort(function(a, b){ return a.s - b.s; }) : [], going = type === "p" ? K.list("p").filter(function(x){ return x.n < 3 && !K.unasked(x.id); }).length : 0, late = mine.splice(going >= WAY ? 1 : OWN);
  late.forEach(function(x){ rank[x.id] = 1; out.push([5.2, x]); }); due = due.filter(function(x){ return !rank[x.id]; });
  if(NEW[type]){
    var L = NEW[type], today = K.list(type).filter(function(x){ return x.common && x.m === t && x.sit !== "day" && x.sit !== "scene" && !K.unasked(x.id); }).length, start = K.list("w").length + K.list("p").length < 8;
    var slips = K.list(type).filter(function(x){ return x.x && (type !== "w" || x.common); }).length, most = o.only ? L.only : start ? L.first : L.round;
    allow = slips >= SLIPS ? 0 : Math.min(most, Math.max(0, (o.only ? L.dayOnly : L.day) - today)); if(due.length >= L.room) allow = Math.min(allow, today ? 0 : 1); if(mine.length) allow = Math.random() < .7 ? 0 : Math.min(allow, 1); }
  due.forEach(function(x){ rank[x.id] = 1; out.push([x.x ? 0 : 1, x]); });
  var known = K.list(type).filter(function(x){ return !rank[x.id] && x.d !== t; });
  function add(step, list){ list.forEach(function(x){ out.push([step, x]); }); }
  if(type === "w"){
    var fresh = C.WORDS.filter(function(w){ return K.stage(w.id) < 0; }); if(o.hard) fresh = fresh.filter(function(w){ return w.level !== "A1"; }).concat(fresh.filter(function(w){ return w.level === "A1"; }));
    add(2, fresh.slice(0, allow)); add(6, fresh.slice(allow));
  } else if(type === "p"){
    var way = going + mine.length, sit = C.SITS.find(function(s){ return s.ph.some(function(p){ return K.stage(p.id) < 0; }); });
    var next = sit ? sit.ph.filter(function(p){ return K.stage(p.id) < 0; }) : [];
    var free = Math.max(0, Math.min(allow, WAY - way)); add(2, next.slice(0, free)); add(6, next.slice(free, Math.max(0, WAY - way)));
  }
  add(4, mix(known.filter(function(x){ return x.n < 3; })));
  add(5, known.filter(function(x){ return x.n > 2; }).sort(function(a, b){ return (a.d || "") < (b.d || "") ? -1 : 1; }));
  add(o.today ? 5 : 5.5, mix(K.list(type).filter(function(x){ return !rank[x.id] && x.d === t; })));
  return out.sort(function(a, b){ return a[0] - b[0]; });
}

/* the 4 to 7 things of this round: [{ id, type, x, step }] */
function choose(kind, o){
  var only = { words:"w", phrases:"p", grammar:"g" }[kind], share = Object.assign({ w:0, p:0, g:0 }, SHARE[kind]), used = {}, out = [], fresh = 0, bad = 0, n = { w:0, p:0, g:0 };
  var Q = { w:line("w", { hard:o.hard, only:only === "w" }), p:line("p", { hard:o.hard, only:only === "p" }), g:line("g", { today:only === "g" }) };
  function take(type, min, max, most, worst, f){ Q[type].forEach(function(q){ var x = q[1]; if(used[x.id] || q[0] < min || q[0] > max || n[type] >= most || out.length >= 7 || f && !f(x)) return; if(q[0] === 0 && bad >= worst) return;
    var raw = K.stage(x.id) < 1; if(raw && fresh >= FRESH && max < 6) return; if(!MK.about(x.id, { cost:function(){ return 0; } })) return;
    used[x.id] = 1; if(raw) fresh++; if(q[0] === 0) bad++; n[type]++; out.push({ id:x.id, type:type, step:q[0] }); }); }
  if(kind.indexOf("gstep:") === 0){ out.push({ id:"g:" + kind.slice(6), type:"g", step:1 }); n.g = 1; share = { w:3, p:0, g:1 }; }
  var T = ["g", "w", "p"], worst = kind === "mistakes" ? 7 : only ? 6 : 3;
  if(kind === "mistakes"){ take("g", 0, 0, 1, 7); take("p", 0, 0, 2, 7); take("w", 0, 0, 6, 7); take("p", 0, 0, 6, 7); share = { w:3, p:2, g:1 }; }
  else if(!only){ take("w", 0, 0, 1, 1); take("p", 0, 0, 1, 2); }                          /* the mistakes are not all words */
  if(kind === "all") share[Math.random() < .55 ? "w" : "p"]++;                                 /* 4 to 6 things: then each comes back two to four times */
  T.forEach(function(t){ take(t, 0, 0, share[t], worst); }); T.forEach(function(t){ if(t !== "g") take(t, 2, 2, share[t], worst); });
  if(share.w && kind !== "grammar") take("w", 1, 1, Math.min(n.w + 1, share.w + 1), worst, function(x){ return !x.common; });      /* a word of a lesson comes in every round, also when many common words are due */
  T.forEach(function(t){ take(t, 0, 1, share[t], worst); }); T.forEach(function(t){ take(t, 4, 5.5, share[t], worst); });
  /* too few things: a little more of what is there, and only then more that is new */
  if(out.length < 4) ["w", "p"].forEach(function(t){ take(t, 0, 5.5, 4, 7); }); if(out.length < 4 && K.list("w").length + K.list("p").length < 4) ["w", "p"].forEach(function(t){ take(t, 6, 6, t === "w" ? 4 : 2, 7); });
  if(out.length < 3) take("w", 6, 6, 3, 7);
  return out;
}

function build(kind, o){
  o = o || {}; kind = kind || "all";
  var T = choose(kind, o), ids = T.map(function(t){ return t.id; }), step = (T.find(function(t){ return t.type === "g"; }) || {}).id || "", used = new Set(), keys = {}, out = [], count = {}, fmts = {}, typing = 0, back = null, bothAt = 0;
  var one = kind === "grammar" || kind.indexOf("gstep:") === 0, raw = T.filter(function(t){ return K.stage(t.id) < 1; }).length > T.length / 2, known = K.list("w").filter(function(x){ return x.n > 0; });
  /* places for something else than the things of this round */
  var plan = {}, seen = K.list("w").length; if(!one && (seen > 5 || T.length)) plan[3 + Math.floor(Math.random() * 5)] = "fun";
  if(!one && known.length > 7 && Math.random() < .6) put(8, 2, "free"); if(known.length > 9 && Math.random() < .34) put(4, 5, "veloce"); if(T.filter(function(t){ return t.type === "w"; }).length > 1 && !one) put(raw ? 2 : 0, 4, "group");
  function put(from, many, what){ for(var i = 0; i < 9; i++){ var p = from + Math.floor(Math.random() * many); if(!plan[p] && !plan[p - 1] && !plan[p + 1]){ plan[p] = what; return; } } }
  function cost(f){ var last = out[out.length - 1]; return (last && last.fmt === f ? 40 : 0) + 3 * (fmts[f] || 0) + (f === "dillo" && window.LLEx.quiet.mouth ? 50 : 0); }
  function push(x){ if(!x || keys[x.key]) return false; if(out.length && out[out.length - 1].fmt === x.fmt && x.fmt !== "errore") return false; keys[x.key] = 1; fmts[x.fmt] = (fmts[x.fmt] || 0) + 1; if(MK.typed(x)) typing++; (x.asks || []).forEach(function(i){ count[i] = (count[i] || 0) + 1; }); x.id = out.length + ":" + x.key; out.push(x); return true; }
  function group(){ var w = T.filter(function(t){ return t.type === "w"; }).map(function(t){ return t.id; }), brand = 0, L = mix(w).filter(function(i){ return K.stage(i) >= 0 || count[i] || brand++ < 2; }).slice(0, 3);
    mix(known.concat(K.list("w"))).forEach(function(x){ if(L.length < 4 && L.indexOf(x.id) < 0 && x.en) L.push(x.id); }); return L.length < 3 ? null : MK.group(L, { cost:cost }); }
  function most(t){ var s = K.stage(t.id), n = t.n || 0; return s < 0 ? [1, 1, 2, 2, 3][Math.min(4, n)] : s < 1 ? [1, 2, 2, 3][Math.min(3, n)] : s < 2 ? [2, 2, 3][Math.min(2, n)] : 3; }
  /* the next thing: the one that had the fewest questions, never the one that was just there. Mistakes and new ones a little more often */
  function next(){ var last = out[out.length - 1], prev = out[out.length - 2]; return T.map(function(t){ var had = (count[t.id] || 0), w = t.step === 0 ? 1.4 : t.step === 2 ? 1.3 : one && t.type === "g" ? 7 : 1; return [had / w + (last && last.asks.indexOf(t.id) >= 0 ? (T.length < 2 ? 0 : one && t.type === "g" ? .7 : 9) : 0) + (prev && prev.asks.indexOf(t.id) >= 0 && T.length > 2 ? .6 : 0) + (had > 4 && !one ? 5 : 0) + (out.length === 0 && t.step === 0 ? 2 : 0) + Math.random() * .5 - (one && t.type === "g" && !(last && last.asks.indexOf(t.id) >= 0) ? 5 : 0), t]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(x){ return x[1]; }); }
  var guard = 0;
  while(out.length < N && guard++ < 80){
    var at = out.length, what = plan[at], left = N - at; delete plan[at];
    if(what === "fun" && push(FUN.make({ ids:ids }))) continue; if(what === "veloce" && push(FUN.veloce())) continue; if(what === "free" && typing < TYPING && push(FUN.free())) continue; if(what === "group" && push(group())) continue;
    /* both ways: what you wrote by ear comes back from the English */
    if(back && at - back.at > 2 && (at - back.at > 4 || left < 3 || Math.random() < .5)){ var b = back; back = null; if(push(way(b.x))) continue; }
    var top = at < 2 ? 1 : at < 5 ? 2 : 3, hard = out.filter(function(x){ return x.star > 2; }).length, need = left < 3 && !out.slice(9).some(function(x){ return x.star > 2; }), ok = false;
    var L = next(); for(var j = 0; j < L.length && !ok; j++){ var t = L[j], cap = Math.min(most(t), top); if(cap > 2 && raw && hard > 1) cap = 2;
      if(at < 2 && K.stage(t.id) < 0 && t.type === "p"){ ok = push(Object.assign(first(t.id), {})); if(ok){ t.n = (t.n || 0) + 1; continue; } }
      if(K.stage(t.id) < 0 && t.type === "p" && !t.n){ ok = push(first(t.id)); if(ok) t.n = 1; continue; }
      var want = need ? 3 : at < 2 ? 1 : Math.min(cap, at < 5 ? 1.7 : at < 8 ? 2.2 : 2.7), x = null;
      for(var k = 0; k < 4 && !ok; k++){ x = K.stage(t.id) < 0 && !t.n ? MK.about(t.id, { max:1, cost:function(f){ return cost(f) + (f === "significa" || f === "tocca" ? 0 : k < 2 ? 50 : 6); }, used:used }) : MK.about(t.id, { min:need && cap > 2 && k < 2 ? 3 : 1, max:Math.max(cap, 1), want:want, used:used, cost:cost, step:step, typing:typing < TYPING, both:at > 6 && Math.random() < .5 ? ids.find(function(i){ return i !== t.id && i !== step; }) : "", together:at < 3 ? 0 : undefined }); ok = push(x); }
      if(ok){ t.n = (t.n || 0) + 1; if(x.fmt === "detta" && !back && !bothAt && at < 8 && K.stage(t.id) > 0 && (x.mix || x.type === "p")){ back = { x:x, at:at }; bothAt = 1; } } }
    if(!ok && !push(group()) && !push(FUN.make({ ids:ids }))) spare(cost);
  }
  /* nothing left to ask about these things: known words, or common ones */
  function spare(){ var L = mix(known).concat(mix(C.WORDS)).slice(0, 12); for(var i = 0; i < L.length; i++) if(push(MK.about(L[i].id, { max:known.length > 5 ? 2 : 1, cost:cost, used:used, typing:false, strict:true }))) return true; return false; }
  function first(id){ var p = MK.about(id, { min:1, max:1, cost:function(f){ return f === "significa" ? 0 : 50; } }); if(p){ p.first = true; p.asks = []; p.key = "first:" + id; count[id] = 1; } return p || {}; }
  function way(x){ if(x.mix){ var y = window.LLMix.make("traduci", x.s, { step:step }); if(y){ y.hard = 3; y = MK.shape(y); y.key = "way:" + x.sent; } return y; } var z = MK.about(x.ids[0], { min:3, max:3, cost:function(f){ return f === "traduci" ? 0 : 50; } }); if(z) z.key = "way:" + x.ids[0]; return z; }
  return out;
}

window.LLRound = { build:build, choose:choose, N:N };
})();
