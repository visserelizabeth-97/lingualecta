/* LinguaLecta: the progress of the learner in three bars (lessons/shared/ll-progress.js, look: ll-progress.css).
   Used on the last page of a round of Practise, on the last page of a scene, and for the numbers of the Italian page. The numbers come from ll-know.js.

   LLProgress.sum("w")   → { mastered, started, goal, all, fresh, a: width of the mastered part, b: width of the started part }. started = Started and Learning together
   LLProgress.page(o)    → the last page, an element. o = {
        was: LLKnow.snap() from before the round, kind: the small line on top ("Practise"), say: what the fox says (html),
        scene: true for a scene (blue), look: the outfit when the learner has not chosen one, base: the way to images/,
        main: [text, what it does], other: [text, what it does], close: what the cross does } */
(function(){
"use strict";
var K = window.LLKnow;
/* the next goal is always near: 300 words are far away, 10 are not */
var GOALS = { w:[5, 10, 25, 50, 100, 150, 200, 300], p:[3, 6, 12, 24, 48, 72], g:[3, 6, 10, 15, 22] };
var ICON = {
  w:'<rect x="5" y="4" width="12" height="15" rx="2"/><path d="M8 4V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2"/><path d="M8 9h6M8 12h4"/>',
  p:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  g:'<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M8 8h6M8 11h4"/>',
  flag:'<path d="M6 21V4h11l-2.5 4L17 12H6"/>', sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>' };
var STAGE = ["New", "Started", "Learning", "Mastered"], NAME = { w:"Words", p:"Phrases", g:"Grammar" }, COLOR = { w:"#c4561f", p:"#2f7a4a", g:"#7a5cae" }, ALL = { w:300, p:48, g:22 }, UNIT = { w:"words", p:"phrases", g:"steps" };
function esc(t){ return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
ICON.scene = window.LLScenes ? LLScenes.CIAK : "";
function ic(k, s){ return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + "</svg>"; }

/* snap = { id: stage }, now if left out. The started part of the bar: a thing that was right on two days counts for more than one that was right once */
function sum(t, snap, goal){
  snap = snap || K.snap(); var n = [0, 0, 0, 0]; Object.keys(snap).forEach(function(i){ if(i[0] === t) n[snap[i]]++; });
  var next = goal || GOALS[t].find(function(g){ return g > n[3]; }) || n[3], a = Math.min(100, 100 * n[3] / next);
  return { mastered:n[3], started:n[1] + n[2], fresh:n[0], goal:next, all:ALL[t], unit:UNIT[t], a:a, b:Math.min(100 - a, 100 * (n[2] * .55 + n[1] * .3) / next) };
}
function flag(g){ return '<span class="lpg-goal" role="img" aria-label="Next goal: ' + g + '">' + ic("flag", 13) + g + "</span>"; }

/* what a thing is called in the list: words and phrases in Italian, a grammar step by its name */
function nameOf(i){ if(i[0] !== "g"){ var x = K.get(i); return [x.it, x.en, "it"]; } var s = window.LLGrammar && LLGrammar.BY[i.slice(2)]; return s ? [s.name, (s.hl || []).join(" · "), "en"] : null; }
/* three at most: what came furthest first, and different kinds after each other */
function pick(ids, now){ var by = { p:[], w:[], g:[] }, out = []; ids.sort(function(a, b){ return now[b] - now[a]; }).forEach(function(i){ by[i[0]].push(i); });
  while(out.length < 3 && ids.length > out.length) ["w", "p", "g"].forEach(function(t){ if(out.length < 3 && by[t].length) out.push(by[t].shift()); });
  return out.sort(function(a, b){ return now[b] - now[a]; }); }

function page(o){
  var was = o.was || {}, now = K.snap(), up = Object.keys(now).filter(function(i){ return now[i] > (was[i] || 0); });
  /* one list with one title, after Practise and after a scene. Every line says itself how far it is: the same dots as on the Words, Phrases and Grammar pages, with the word next to them */
  var list = pick(up, now);
  var rows = ["w", "p", "g"].map(function(t){
    var B = sum(t, now), A = sum(t, was, B.goal), n = up.filter(function(i){ return i[0] === t; }).length;
    var say = B.mastered ? "<b data-n=\"" + B.mastered + "\">" + A.mastered + "</b> mastered" : B.started ? "<b data-n=\"" + B.started + "\">" + A.started + "</b> started" : B.all + " to learn";
    return '<div style="--c:' + COLOR[t] + '"><span class="lpg-ic">' + ic(t, 20) + "</span><p><b>" + NAME[t] + "</b>" + (n ? '<em aria-label="' + n + ' stronger">+' + n + "</em>" : "") + "<span>" + say + '</span></p><span class="lpg-line"><span class="lpg-bar"><i style="--w:' + (B.a + B.b).toFixed(1) + "%;--o:" + (A.a + A.b).toFixed(1) + '%"></i><i style="--w:' + B.a.toFixed(1) + "%;--o:" + A.a.toFixed(1) + '%"></i></span>' + flag(B.goal) + "</span></div>"; }).join("");
  var els = list.map(function(i){ var x = nameOf(i), it = x && x[2] === "it", n = now[i]; return x ? '<li style="--c:' + COLOR[i[0]] + '"><button type="button" ' + (it ? 'data-say="' + esc(x[0]) + '"' : "disabled") + "><i>" + ic(it ? "sound" : "g", 16) + "</i><span><b" + (it ? ' lang="it"' : "") + ">" + esc(x[0]) + "</b><small>" + esc(x[1]) + '</small></span><em><span aria-hidden="true">' + [1, 2, 3].map(function(k){ return "<i" + (k <= n ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" + STAGE[n] + "</em></button></li>" : ""; }).join("");
  var d = document.createElement("div"); d.className = "lpg" + (o.scene ? " scene" : "");
  d.innerHTML = (o.close ? '<button type="button" class="lpg-x" aria-label="Close">×</button>' : "") + '<div class="lpg-in"><p class="lpg-k">' + (o.scene ? ic("scene", 15) : "") + esc(o.kind) + '</p><div class="lpg-fox"><span>' + llFoxWhole(o.base, o.look) + "</span><h2>" + o.say + '</h2></div><div class="lpg-three">' + rows + "</div>" + (els ? '<h3>Today’s progress</h3><ul class="lpg-list">' + els + "</ul>" : "") + "</div>" +
    (o.main ? '<div class="lpg-foot"><button type="button" class="lpg-main">' + o.main[0] + "</button>" + (o.other ? '<button type="button" class="lpg-other">' + o.other[0] + "</button>" : "") + "</div>" : "");
  function on(c, f){ var b = d.querySelector(c); if(b && f) b.onclick = f; }
  on(".lpg-x", o.close); on(".lpg-main", o.main && o.main[1]); on(".lpg-other", o.other && o.other[1]);
  d.querySelectorAll("[data-say]").forEach(function(b){ b.onclick = function(){ if(o.speak) o.speak(b.dataset.say); }; });
  setTimeout(function(){ d.classList.add("go"); setTimeout(function(){ d.querySelectorAll("[data-n]").forEach(function(x){ x.textContent = x.dataset.n; }); }, 500); }, 450);
  return d;
}
window.LLProgress = { GOALS:GOALS, ICON:ICON, COLOR:COLOR, sum:sum, page:page };
})();
