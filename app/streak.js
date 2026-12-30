/* LinguaLecta: the page of the streak (tap the flame on Home), "Your path", "My week" and "Bring back your streak". The look: lessons/shared/ll-moments.css.
   The numbers, the rules and the small parts come from lessons/shared/ll-moments.js; what appears when: docs/project/streak-and-popups-rules-2026-12.md.
   LLStreak.open(go)      the page. go = { l, p, s }: what starts a lesson, a round of Practise, a scene
   LLStreak.comeback(go)  on Home: opens the challenge that brings a lost streak back, once                                                                     */
(function(){
"use strict";
var M = window.LLMoments, U = M.ui, T = U.T, K = window.LLKnow;
/* what the fox says. One line a day, so it does not change while you look */
var TODO = [["Ciao! Facciamo una lezione?", "Hi! Shall we do a lesson?"], ["Pronti? Si comincia!", "Ready? Let's begin!"], ["Che cosa leggiamo oggi?", "What shall we read today?"], ["Hai cinque minuti?", "Do you have five minutes?"]];
var DONE = [["Fatto! A domani!", "Done! See you tomorrow!"], ["Ben fatto! Ci vediamo domani!", "Well done! See you tomorrow!"], ["Che bravura! A domani!", "What talent! See you tomorrow!"], ["Per oggi basta così!", "That's enough for today!"]];
var NEW = [["Si comincia!", "Let's begin!"], ["Oggi è un buon giorno!", "Today is a good day!"]];
function ofDay(L){ return L[Math.floor(Date.now() / 864e5) % L.length]; }
var COLOR = { l:["", "#ad4c20", "#f6e2d6"], p:["green", "#2f6b3f", "#dcebdd"], s:["blue", "#2f6aa8", "#dfeaf6"] };
var TO = { l:"Do 3 lessons today", p:"Do 3 rounds of Practise today", s:"Play 2 scenes today" }, START = { l:"Start lesson ", p:"Start round ", s:"Play scene " };
function bar(p){ return '<span class="mo-bar"><i style="width:' + Math.min(100, Math.max(4, Math.round(p))) + '%"></i></span>'; }
function many(n, a, b){ return n + " " + (n === 1 ? a : b); }

/* the next prize; the goal of day 1 stands here until it is reached */
var WHAT = { 7:"It saves your streak if you miss a day", 100:"And the Centurion look for your fox", 365:"For your profile" };
function sub(x){ var n = x[2] ? M.left(x[2]).length : 0; return x[2] ? (n > 1 ? "You choose 1 of " + n : "The one that is left") : WHAT[x[0]]; }
function next(I){ var g = M.read().g, goal = g && I.best < g, x = goal ? [g, { 3:"your first spark", 7:"your first streak freeze", 14:"your goal" }[g]] : M.nextDay(I); if(!x) return "";
  var k = x[0] - I.n, pic = goal && g === 3 ? M.flame("orange", 38) : goal && g === 14 ? M.prize([10, "", "streak"]) : M.prize(x);
  return '<div class="mo-card">' + (goal ? '<p class="mo-kick">Your goal: ' + g + " days in a row</p>" : "") + '<div class="mo-row"><span class="mo-pics">' + pic + "</span><div><b>" + (k <= 2 ? "Only " : "") + M.days(k) + " until " + x[1] + "</b><p>" + (goal ? M.GOALS[g][1] : sub(x)) + "</p></div></div>" + bar(100 * I.n / x[0]) + "</div>"; }
function freezes(I){ var n = Math.min(I.fr, Math.max(2, I.fr)), h = ""; for(var i = 0; i < Math.max(2, Math.min(4, n)); i++) h += "<i" + (i < n ? ' class="on"' : "") + ">" + U.ic("snow", 22, 2.2) + "</i>";
  return '<div class="mo-card mo-row"><div><b>Streak freezes</b><p>' + (n ? "It saves your streak if you miss a day." : "None yet. Every 7 days in a row gives you one.") + '</p></div><span class="mo-fz">' + h + "</span></div>"; }
function dots(c){ var h = ""; for(var i = 0; i < c.need; i++) h += i < c.done ? '<i class="on">' + M.flame("orange", 24) + "</i>" : "<i>" + (i + 1) + "</i>"; return '<div class="mo-dots">' + h + "</div>"; }
function vars(d, c){ d.style.setProperty("--t1", COLOR[c.kind][1]); d.style.setProperty("--t2", COLOR[c.kind][2]); }
function days(c){ return c.days > 1 ? "You have " + c.days + " days" + (c.days < 3 ? " left" : "") + " to try." : "Today is the last day to try."; }

function open(go){
  var I = LLProgress.streak(false), c = M.comeback(), n = M.read(), only = I.today ? null : M.only("page"), W = week();
  var line = c && c.shown ? ["Che bello rivederti!", "How nice to see you again!"] : I.today ? ofDay(DONE) : only ? only.en : ofDay(I.n ? TODO : NEW), d;
  var h = '<div class="mo-head">' + U.CLOSE + "<b>Your streak</b><span></span></div>" +
    '<div class="mo-big">' + M.flame(M.kind(I.n), 76) + "<div><b>" + I.n + "</b>" + T(I.n === 1 ? "giorno di fila" : "giorni di fila", I.n === 1 ? "day in a row" : "days in a row") + "</div></div>" + U.says(line, 108, Array.isArray(line)) +
    (I.today || c && c.shown ? "" : U.btn((I.n || I.best ? "Start today’s lesson " : "Start your first lesson ") + U.ic("go", 20), "", "l")) + '<div class="mo-list">' +
    (c && c.shown ? '<div class="mo-card mo-task2"><b>Bring back your ' + c.n + "-day streak</b><p>" + TO[c.kind] + ". " + days(c) + "</p>" + dots(c) + U.btn(START[c.kind] + (c.done + 1) + " " + U.ic("go", 20), COLOR[c.kind][0], "back") + "</div>" : "") +
    '<div class="mo-card">' + U.week(I) + "</div>" + (W ? U.btn("Your week on one card", "line", "week") : "") + next(I) + freezes(I) + "</div>" + U.GAP +
    (I.today && !(c && c.shown) ? U.btn("One more, just for fun", "line", "l") : "") + '<button type="button" class="mo-link" data-do="path">Your path ' + U.ic("go", 18) + "</button>";
  d = U.show("mo-page", "Your streak", h, { l:function(){ go.l(); }, back:function(){ go[c.kind](); }, path:function(){ path(I); return false; }, week:function(){ card(W, I); return false; } }); if(c) vars(d, c); return d; }

/* the path: what is won in colour, what is not a grey shape without a name */
function path(I){ var R = [[3, T("Prima scintilla", "First spark"), "Three days in a row"], [7, T("Una settimana", "One week"), "Your first streak freeze"], [10, "A new animal", "Choose 1 of 2", "streak", 0], [15, "The other animal", "The one that is left", "streak", 1], [30, "A legendary creature", "And a blue flame", "fantasy", 0], [60, "A legendary creature", "Choose 1 of 2", "fantasy", 1], [90, "A legendary creature", "The one that is left", "fantasy", 2], [100, T("Fiamma viola", "Purple flame"), "And the Centurion look"], [365, T("Un anno intero", "A whole year"), "A golden laurel on your profile"]];
  var nx = R.find(function(r){ return r[0] > I.best; });
  function pic(r, ok){ var g = r[3]; if(g){ var mine = M.picked().filter(function(k){ return M.GROUP[g].some(function(a){ return a[0] === k; }); }), k = mine[r[4]], l = M.left(g); return k ? U.art(k) : l.length ? U.art((l[r[4] - mine.length] || l[0])[0], "mo-dim") : ""; }
    return r[0] === 7 ? U.SNOW : r[0] === 365 ? '<span class="mo-snow gold">' + U.ic("star", 26, 2) + "</span>" : M.flame(ok || r === nx ? M.kind(r[0]) : "grey", 38); }
  U.show("mo-page", "Your path", '<div class="mo-head"><button type="button" class="mo-x" data-do="x" aria-label="Back">' + U.ic("back", 20) + '</button><b>Your path</b><span></span></div><ol class="mo-path">' + R.map(function(r){ var ok = I.best >= r[0], k = r[0] - I.n;
    return '<li class="' + (ok ? "ok" : r === nx ? "nx" : "") + '"><i>' + (ok ? U.ic("check", 20, 3) : r[0]) + '</i><div class="mo-card mo-row"><div><b>' + r[1] + "</b><p>" + (r === nx ? (k <= 2 ? "Only " : "") + M.days(k) + "!" : ok ? r[2] : "Day " + r[0] + " · " + r[2]) + '</p></div><span class="mo-pics">' + pic(r, ok) + "</span></div></li>"; }).join("") + "</ol>", {}); }

/* the week on one card: only on Sunday, after three active days or more. Never by itself */
function week(){ var m = M.monday(), t = K.day(), I = LLProgress.streak(false), s = M.read().wk || {}, on = 0; for(var i = 0; i < 7; i++) if(I.S.has(M.back(-i, m))) on++; if(new Date().getDay() || on < 3) return null; if(s.m !== m) s = {};
  var L = K.list("w").filter(function(w){ return w.m >= m && w.it; }), day = new Date(m + "T00:00:00").getTime(), fav = K.saved("w").find(function(w){ return w.s >= day && w.it && w.en; });
  return { days:on, fav:fav, L:[[s.l, "lesson", "lessons"], [L.length, "new word", "new words"], [s.s, "scene", "scenes"], [s.c, "chest opened", "chests opened"], [s.p, "round of Practise", "rounds of Practise"]].filter(function(x){ return x[0]; }).slice(0, 4) }; }
function card(W, I){ var d = U.show("mo-page", "My week", '<div class="mo-right">' + U.CLOSE + '</div><div class="mo-wk"><h1 class="mo-h">' + T("La mia settimana", "My week") + "</h1>" + U.week(I, true) + '<div class="mo-stats">' + W.L.map(function(x){ return "<p><b>" + x[0] + "</b>" + (x[0] === 1 ? x[1] : x[2]) + "</p>"; }).join("") + '</div><div class="mo-row mo-fav">' + U.fox(92) + "<div>" + (W.fav ? "<p>My new favourite word:</p>" + T(W.fav.it, W.fav.en) : T("Che bella settimana!", "What a lovely week!")) + "<p><b>LinguaLecta</b></p></div></div></div>" + U.GAP + U.btn(U.ic("up", 22) + "<span>Share my week</span>", "", "share") + U.plain("See you on Monday"),
  { share:function(){ var t = "My week of Italian: " + W.days + " days" + W.L.map(function(x){ return ", " + many(x[0], x[1], x[2]); }).join("") + "." + (W.fav ? " My new favourite word: " + W.fav.it + " (" + W.fav.en + ")." : ""), u = "https://visserelizabeth-97.github.io/lingualecta/", b = d.querySelector("[data-do=share] span");
    if(navigator.share) navigator.share({ title:"LinguaLecta", text:t, url:u }).catch(function(){}); else if(navigator.clipboard) navigator.clipboard.writeText(t + " " + u).then(function(){ b.textContent = "Copied! Paste it anywhere"; }, function(){}); return false; } }, "no"); }

/* on Home: a streak of 5 days or more that was lost at most 3 days ago. Opens once; after that it waits on the page of the streak */
function comeback(go){ var c = M.comeback(); if(!c || c.shown) return false; M.offered(c);
  var d = U.show("mo-back", "Bring back your streak", '<div class="mo-right">' + U.CLOSE + '</div><div class="mo-hero">' + U.fox(156) + '<h1 class="mo-h">' + T("Che bello rivederti!", "How nice to see you again!") + "</h1><p>You can still bring back your <span style='white-space:nowrap'>" + c.n + '-day streak!</span></p></div><div class="mo-task"><b>' + TO[c.kind] + "</b>" + dots(c) + "<p>" + (c.done ? c.done + " of " + c.need + " done" : "All on the same day") + '</p></div><p class="mo-left2">' + days(c) + "</p>" + U.GAP + U.btn(START[c.kind] + (c.done + 1) + " " + U.ic("go", 20), COLOR[c.kind][0], "go") + U.plain("No, start fresh"),
    { go:function(){ go[c.kind](); }, no:M.refuse }); vars(d, c); return true; }
window.LLStreak = { open:open, comeback:comeback, path:path };
})();
