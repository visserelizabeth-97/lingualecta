/* LinguaLecta: the progress of the learner (lessons/shared/ll-progress.js, look: ll-progress.css).
   The last page of a round of Practise and of a scene, and the numbers of the Italian page. The numbers come from ll-know.js.

   LLProgress.sum("w")   → { mastered, started, goal, all, fresh, a: width of the mastered part, b: width of the started part }. started = Started and Learning together
   LLProgress.scenes(n)  → how full the bar of all big scenes ever played is, in %. It never starts again: 20 scenes (the four animals), then 40, 60 …
   LLProgress.streak()   → { n: days in a row, best, fr: freezes, frozen, S: all days, today }
   LLProgress.page(o)    → the last page, an element: the fox, the bar of the scenes (big scenes), what grew in this round, what you mastered, the next reward. o = {
        was: LLKnow.snap() from before the round, kind: the small line on top ("Practise"), say: what the fox says (html),
        scene: true for a scene (blue), big: { n: big scenes played with this one, first: true when it is new }, look: the outfit when the learner has not chosen one, base: the way to images/,
        main: [text, what it does], other: [text, what it does], close: what the cross does } */
(function(){
"use strict";
var K = window.LLKnow;
/* the next goal is always near: 300 words are far away, 10 are not */
var GOALS = { w:[5, 10, 25, 50, 100, 150, 200, 300], p:[3, 6, 12, 24, 48, 72, 100, 150, 200, 300], g:[3, 6, 10, 15, 22] };
var ICON = {
  w:'<rect x="5" y="4" width="12" height="15" rx="2"/><path d="M8 4V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2"/><path d="M8 9h6M8 12h4"/>',
  p:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  g:'<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M8 8h6M8 11h4"/>',
  star:'<path fill="currentColor" d="m12 3.500 2.600 5.500 6 .8-4.400 4.200 1.100 6-5.300-2.900L6.700 20l1.100-6-4.400-4.200 6-.8z"/>',
  freeze:'<path d="M12 2.600v18.800M3.900 7.300l16.200 9.400M20.100 7.300 3.900 16.700M9.400 4.600 12 7.200l2.600-2.600M9.400 19.400l2.600-2.600 2.600 2.600"/>' };
var STAGE = ["new", "started", "learning", "mastered"], NAME = { w:"Words", p:"Phrases", g:"Grammar" }, ONE = { w:"Word", p:"Phrase", g:"Grammar" }, COLOR = { w:"#c4561f", p:"#2f7a4a", g:"#7a5cae" }, ALL = { w:300, p:48, g:22 }, UNIT = { w:"words", p:"phrases", g:"steps" };
function esc(t){ return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
ICON.scene = window.LLScenes ? LLScenes.CIAK : "";
function ic(k, s){ return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + "</svg>"; }

/* snap = { id: stage }, now if left out. The started part of the bar: a thing that was right on two days counts for more than one that was right once */
function sum(t, snap, goal){
  snap = snap || K.snap(); var n = [0, 0, 0, 0]; Object.keys(snap).forEach(function(i){ if(i[0] === t) n[snap[i]]++; });
  var next = goal || GOALS[t].find(function(g){ return g > n[3]; }) || n[3], a = Math.min(100, 100 * n[3] / next);
  return { mastered:n[3], started:n[1] + n[2], fresh:n[0], goal:next, all:ALL[t], unit:UNIT[t], a:a, b:Math.min(100 - a, 100 * (n[2] * .55 + n[1] * .3) / next) };
}
function scenes(n){ return n ? Math.max(4, 100 * n / (20 * Math.ceil(n / 20))) : 0; }

/* the days in a row. A missed day is saved by a freeze: one for every seven days (two at most), and the ones won with scenes.
   A day that was won back (LLMoments) costs nothing. now = today counts, also when it is not written down yet. lost = the streaks that ended: { n, day: the first missed day } */
function streak(now){
  var S = new Set(), t = new Date(), won = window.LLScenes ? LLScenes.state().freezes : [], frozen = new Set(), kept = window.LLMoments ? LLMoments.read().k || [] : [], lost = [], run = 0, best = 0, fr = 0, ex = 0; t.setHours(12, 0, 0, 0);
  try{ JSON.parse(localStorage.getItem("lingualecta:days") || "[]").forEach(function(k){ S.add(k); }); }catch(e){}
  if(now) S.add(K.day(t));
  var a = Array.from(S).sort(); if(!a.length) return { n:0, best:0, fr:0, frozen:frozen, S:S, today:false, lost:lost };
  function hit(){ run++; best = Math.max(best, run); if(run % 7 === 0) fr = Math.min(2, fr + 1); }
  function add(k){ ex += won.filter(function(x){ return x === k; }).length; }
  var d = new Date(a[0] + "T12:00:00"), end = new Date(t); end.setDate(end.getDate() - 1);
  for(var i = 0; d <= end && i < 4000; i++){ var k = K.day(d); add(k); if(S.has(k)) hit(); else if(run > 0 && kept.indexOf(k) >= 0) frozen.add(k); else if(run > 0 && fr + ex > 0){ if(fr > 0) fr--; else ex--; frozen.add(k); } else { if(run) lost.push({ n:run, day:k }); run = 0; } d.setDate(d.getDate() + 1); }
  var dt = S.has(K.day(t)); if(dt) hit(); add(K.day(t));
  return { n:run, best:best, fr:fr + ex, frozen:frozen, S:S, today:dt, lost:lost };
}

/* the next reward that is really there to win: [picture, text]. After a big scene its animals or a streak freeze; otherwise the Arctic Fox (20 mastered words), then the days in a row (the numbers are in ll-moments.js) */
function reward(big){ var M = window.LLMoments;
  if(big){ var E = LLScenes.EVERY, left = E - big.n % E, won = big.first && left === E, at = won ? big.n : big.n + left, an = LLScenes.rewardAt(at) === "animal", A = M.left("scenes")[0];
    return [an ? A && A[0] : "freeze", won ? "You won a " + (an ? "new animal!" : "streak freeze!") : left + " more for a " + (an ? "new animal!" : "streak freeze!")]; }
  var m = 20 - K.counts("w").mastered; if(m > 0) return ["arctic_fox", m + " more mastered " + (m === 1 ? "word" : "words") + " for the Arctic Fox!"];
  var s = streak(true), g = M.nextDay(s); if(!g) return null; var a = g[2] && M.left(g[2])[0];
  return [a ? a[0] : g[0] === 7 ? "freeze" : "", M.days(g[0] - s.n) + " in a row for " + g[1] + "!"];
}
/* the same, but close: a big box with a grey picture */
function near(x){ return '<div class="lpg-near n-' + x.k + '"><span>' + x.pic + "</span><p>" + x.en + "</p>" + (x.seg ? '<span class="lpg-seg">' + Array(x.seg[1]).fill(0).map(function(_, i){ return "<i" + (i < x.seg[0] ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" : '<span class="lpg-bar"><i style="--w:' + x.p + '%;--o:0%"></i></span>') + "<small>" + x.sub + "</small></div>"; }
function next(r, base){ return r ? '<p class="lpg-next">' + (r[0] === "freeze" ? ic("freeze", 26) : r[0] ? '<img src="' + (base || "") + "animals/" + r[0] + '.svg" alt="">' : "") + "<span>" + r[1] + "</span></p>" : ""; }

/* what a thing is called: words and phrases in Italian, a grammar step by its name */
function nameOf(i){ if(i[0] !== "g"){ var x = K.get(i); return [x.it, x.en, "it"]; } var s = window.LLGrammar && LLGrammar.BY[i.slice(2)]; return s ? [s.name, "grammar", "en"] : null; }

function page(o){
  var was = o.was || {}, now = K.snap(), up = Object.keys(now).filter(function(i){ return now[i] > (was[i] || 0); });
  /* one tile for every kind that grew, and only for those. A thing counts once, with the stage it has now */
  var kinds = ["w", "p", "g"].map(function(t){ var n = [0, 0, 0, 0]; up.forEach(function(i){ if(i[0] === t) n[now[i]]++; }); return { t:t, n:n, all:n[1] + n[2] + n[3] }; }).filter(function(x){ return x.all; });
  var tiles = kinds.map(function(x){ return '<div style="--c:' + COLOR[x.t] + '"><p><b>' + x.all + "</b> " + (x.all === 1 ? ONE : NAME)[x.t] + "</p><ul>" + [1, 2, 3].map(function(k){ return x.n[k] ? '<li class="s' + k + '">' + x.n[k] + " " + STAGE[k] + "</li>" : ""; }).join("") + "</ul></div>"; }).join("");
  /* which ones are mastered now: three at most, one of every kind first */
  var nth = { w:0, p:0, g:0 }, top = up.filter(function(i){ return now[i] === 3 && i[0] in nth; }).map(function(i){ return [nth[i[0]]++, "wpg".indexOf(i[0]), i]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }).map(function(x){ return x[2]; }).map(function(i){ return [i[0], nameOf(i)]; }).filter(function(x){ return x[1]; });
  var got = top.slice(0, 3).map(function(x){ var n = x[1], it = n[2] === "it", tag = it && o.speak ? "button" : "div"; return "<li><" + tag + (tag === "button" ? ' type="button" data-say="' + esc(n[0]) + '"' : "") + ' class="' + (n[0].length + n[1].length > 28 ? "long" : "") + '" style="--c:' + COLOR[x[0]] + '">' + ic("star", 18) + "<b" + (it ? ' lang="it"' : "") + ">" + esc(n[0]) + "</b><small>" + esc(n[1]) + "</small></" + tag + "></li>"; }).join("");
  var B = o.big, M = window.LLMoments, x = M.only("end", o.scene ? "scene" : "word"), r = x ? near(x) : next(reward(B), o.base), box = x && x.k === "scene";
  var d = document.createElement("div"); d.className = "lpg" + (o.scene ? " scene" : "");
  d.innerHTML = (o.close ? '<button type="button" class="lpg-x" aria-label="Close">×</button>' : "") + '<div class="lpg-in"><p class="lpg-k">' + (o.scene ? ic("scene", 15) : "") + esc(o.kind) + M.badge() + '</p><div class="lpg-fox"><span>' + llFoxWhole(o.base, o.look) + "</span><h2>" + o.say + "</h2></div>" +
    (box ? r : "") + (B && !box ? '<div class="lpg-sc"><p><b>' + B.n + "</b> " + (B.n === 1 ? "scene" : "scenes") + ' played</p><span class="lpg-bar"><i style="--w:' + scenes(B.n).toFixed(1) + "%;--o:" + scenes(B.n - (B.first ? 1 : 0)).toFixed(1) + '%"></i></span>' + (x ? "" : r) + "</div>" : "") +
    (tiles ? '<div class="lpg-tiles n' + kinds.length + '">' + tiles + "</div>" : "") +
    (got ? '<div class="lpg-got"><h3>You mastered' + (top.length > 3 ? "<small>and " + (top.length - 3) + " more</small>" : "") + "</h3><ul>" + got + "</ul></div>" : "") + (box || B && !x ? "" : r) + "</div>" +
    (o.main ? '<div class="lpg-foot"><button type="button" class="lpg-main">' + o.main[0] + "</button>" + (o.other ? '<button type="button" class="lpg-other">' + o.other[0] + "</button>" : "") + "</div>" : "");
  function on(c, f){ var b = d.querySelector(c); if(b && f) b.onclick = f; }
  on(".lpg-x", o.close); on(".lpg-main", o.main && o.main[1]); on(".lpg-other", o.other && o.other[1]);
  d.querySelectorAll("[data-say]").forEach(function(b){ b.onclick = function(){ o.speak(b.dataset.say); }; });
  setTimeout(function(){ d.classList.add("go"); }, 450);
  return d;
}
window.LLProgress = { GOALS:GOALS, ICON:ICON, COLOR:COLOR, sum:sum, scenes:scenes, streak:streak, page:page };
})();
