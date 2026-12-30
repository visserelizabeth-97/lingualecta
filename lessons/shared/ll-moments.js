/* LinguaLecta: the extra screens (lessons/shared/ll-moments.js, look: ll-moments.css): the streak screen, prizes, a new look, the goal, a surprise phrase, "a week ago".
   The rules (what appears when) are in docs/project/streak-and-popups-rules-2026-12.md. Change a rule there first, then here. tools/lib/moments.js tests them.

   LLMoments.spot(ctx, then)   the ONE free spot: after the last question, before the end page. Shows at most one screen a day, then goes on. ctx = { kind:"lesson" | "practise" | "scene", course, id (of a lesson), last: the last lesson of a course }
   LLMoments.only(place, kind) "Only … more until …!" when a prize is close, for the fox's bubble. place = "home" | "end" | "page"; once a day, in one place. Gives { en, pic, p, sub } or null
   LLMoments.newLook(name, then) the new fox look, right after the chest
   LLMoments.choose(group, then) choose an animal: grey silhouettes, the tap unveils one (also from Discoveries)
   LLMoments.comeback()        the challenge that brings a lost streak back, or null
   LLMoments.base              the way to images/ : set by the page
   Nobody else shows a screen by itself. The page of the streak is app/streak.js.                                                                                                           */
(function(){
"use strict";
var K = window.LLKnow, KEY = "lingualecta:moments", M = { base:"" };

/* ---------- the numbers ---------- */
/* the prizes for days in a row: [days, "Only 2 more days until …", group of animals] */
var DAYS = [[7, "your first streak freeze"], [10, "a new animal", "streak"], [15, "a new animal", "streak"], [30, "a legendary creature", "fantasy"], [60, "a legendary creature", "fantasy"], [90, "a legendary creature", "fantasy"], [100, "a purple flame"], [365, "a golden laurel"]];
/* the small streak screen: these days, and after that every 50 days. Never on the day of a prize */
var SCREEN = [2, 3, 4, 5, 6, 14, 20, 25, 40, 50, 70, 80];
function hasScreen(n){ return SCREEN.indexOf(n) >= 0 || (n > 100 && n % 50 === 0); }
var FIRST = 5, APART = 15;                 /* a surprise phrase: not in the first 5 lessons, and then at least 15 lessons apart */
var WEEK = 7, WORDS = 8, REST = 28;        /* "a week ago": words met at most 7 days ago, at least 8 of them, once every 28 days */
var BIG = 5, WITHIN = 3, AGAIN = 14;       /* coming back: a streak of 5 days or more, lost at most 3 days ago, offered once every 14 days */
var NEAR = { d:2, w:3 };                   /* close = 2 days or 3 words (and 1 lesson or 1 scene) */
/* the animals: [images/animals/<key>.svg, English, Italian]. How many days, words or scenes each group needs. The scene animals are in ll-scenes.js */
var GROUP = { first:[["arctic_fox", "Arctic Fox", "La volpe artica"]], streak:[["wolf", "Wolf", "Il lupo"], ["pug", "Pug", "Il carlino"]], scenes:window.LLScenes ? LLScenes.ANIMALS : [], fantasy:[["dragon", "Dragon", "Il drago"], ["kraken", "Kraken", "Il kraken"], ["griffin", "Griffin", "Il grifone"]] };
var NEED = { first:[20], streak:[10, 15], scenes:GROUP.scenes.map(function(a, i){ return (i + 1) * LLScenes.EVERY; }), fantasy:[30, 60, 90] };

/* ---------- what is remembered ----------
   d day of the last screen · s highest number of days celebrated · g goal (0 = "Not now") · w prizes shown · n lessons finished · p [n at the last surprise] · b day of the last look back
   o where the fox said "only" today · f the freeze day that was told · t what was finished today · wk this week · c the comeback · k missed days that were won back */
function read(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } }
function save(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} return s; }
function set(f){ var s = read(); f(s); return save(s); }
function back(n, from){ var d = from ? new Date(from + "T12:00:00") : new Date(); d.setDate(d.getDate() - n); return K.day(d); }
function apart(a, b){ return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); }
function monday(){ return back((new Date().getDay() + 6) % 7); }
function streak(now){ return LLProgress.streak(now); }
function lessons(){ return window.LLCourses.reduce(function(a, c){ return a + LLFinds.count(c.id); }, 0); }
function count(kind){ var k = { lesson:"l", practise:"p", scene:"s", chest:"c" }[kind], t = K.day(), m = monday();
  set(function(s){ if(!s.t || s.t.d !== t) s.t = { d:t }; if(!s.wk || s.wk.m !== m) s.wk = { m:m }; s.t[k] = (s.t[k] || 0) + 1; s.wk[k] = (s.wk[k] || 0) + 1; if(k === "l") s.n = (s.n || 0) + 1; }); }

/* ---------- animals ---------- */
function picked(){ try{ var a = JSON.parse(localStorage.getItem("lingualecta:animals") || "[]"); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function have(g){ return g === "first" ? K.counts("w").mastered : g === "scenes" ? LLScenes.count() : streak(true).best; }
function reached(g){ var n = have(g); return NEED[g].filter(function(x){ return n >= x; }).length; }
function left(g){ var h = picked(); return GROUP[g].filter(function(a){ return h.indexOf(a[0]) < 0; }); }
function picks(g){ return Math.max(0, reached(g) - (GROUP[g].length - left(g).length)); }
function take(k){ var h = picked(); if(h.indexOf(k) < 0) h.push(k); try{ localStorage.setItem("lingualecta:animals", JSON.stringify(h)); }catch(e){} }
function main(){ try{ return localStorage.getItem("lingualecta:animal") || "fox"; }catch(e){ return "fox"; } }
function animal(k){ for(var g in GROUP) for(var i = 0; i < GROUP[g].length; i++) if(GROUP[g][i][0] === k) return GROUP[g][i]; return null; }

/* ---------- small parts, the same everywhere ---------- */
function esc(t){ return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
var ICON = { snow:"M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3", check:"M5 12.5l4.5 4.5L19 7.5", go:"M5 12h14M13 6l6 6-6 6", x:"M6 6l12 12M18 6L6 18", plus:"M12 5v14M5 12h14", sound:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6", up:"M12 15V4M7.5 8.5L12 4l4.5 4.5M5 14v5h14v-5", back:"M15 5l-7 7 7 7", star:"m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9L6.7 20l1.1-6-4.4-4.2 6-.8z" };
function ic(k, s, w){ return '<svg class="mo-ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 2.4) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON[k] + '"/></svg>'; }
/* the flame: orange until day 30, then blue, from day 100 purple */
function kind(n){ return n <= 0 ? "grey" : n < 30 ? "orange" : n < 100 ? "blue" : "purple"; }
var FLAME = { grey:["#f3ede4", "#d9cdbb", "#b3a48f"], orange:["#ffb347", "#f2711c", "#c4401a"], blue:["#c9f2ff", "#5ad7ff", "#1b6bd8"], purple:["#f1d9ff", "#b77cff", "#6b3fb0"] };
function flame(k, s){ var c = FLAME[k], id = "mof" + k; return '<svg class="mo-fl" width="' + s + '" height="' + Math.round(s * 56 / 48) + '" viewBox="0 0 48 56" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs><path d="M24 2 C27 14 40 20 40 36 C40 47 33 54 24 54 C15 54 8 47 8 36 C8 27 13 22 16 16 C17 22 20 25 23 25 C21 16 21 8 24 2 Z" fill="url(#' + id + ')"/><path d="M24 30 C26 36 31 38 31 44 C31 49 28 52 24 52 C20 52 17 49 17 44 C17 40 19 38 21 35 C22 38 23 39 24 39 C23 36 23 33 24 30 Z" fill="' + c[0] + '" opacity=".85"/></svg>'; }
function photo(src){ return /^data:/.test(src) ? src : M.base + src; }
function pic(k){ return M.base + "images/animals/" + k + ".svg"; }
function art(k, cls){ return '<img class="mo-art ' + (cls || "") + '" src="' + pic(k) + '" alt="">'; }
function fox(w){ return '<span class="mo-fox" style="width:' + w + 'px">' + llFoxWhole(M.base + "images/") + "</span>"; }
function look(name, cls){ return '<span class="mo-look ' + (cls || "") + '">' + llFoxWhole(M.base + "images/", "", name) + "</span>"; }
/* Italian that turns into English when you tap it, and back */
function T(it, en){ return '<button type="button" class="mo-t" lang="it" data-it="' + esc(it) + '" data-en="' + esc(en) + '">' + esc(it) + "</button>"; }
/* the fox says something: [Italian, English], or a line in English */
function says(l, w, big){ var it = Array.isArray(l); return '<div class="mo-says">' + fox(w || 104) + (it ? '<button type="button" class="mo-bub' + (big ? " big" : "") + '" lang="it" data-it="' + esc(l[0]) + '" data-en="' + esc(l[1]) + '">' + esc(l[0]) + "</button>" : '<p class="mo-bub">' + esc(l) + "</p>") + "</div>"; }
function btn(t, cls, act){ return '<button type="button" class="mo-btn ' + (cls || "") + '" data-do="' + (act || "ok") + '">' + t + "</button>"; }
function plain(t, act){ return '<button type="button" class="mo-plain" data-do="' + (act || "no") + '">' + t + "</button>"; }
var CLOSE = '<button type="button" class="mo-x" data-do="x" aria-label="Close">' + ic("x", 20) + "</button>";
var GAP = '<span class="mo-gap"></span>';
function rays(){ return '<span class="mo-rays" aria-hidden="true"></span>'; }
function rain(cs){ var h = ""; for(var i = 0; i < 34; i++) h += '<i style="left:' + ((i * 83 + 17) % 384 / 3.9).toFixed(1) + "%;top:" + (i * 157 + 20) % 560 + "px;background:" + cs[i % cs.length] + ";--r:" + i * 47 % 180 + "deg;--t:" + (5 + i % 4) + "s;--w:-" + (i * 13) % 50 / 10 + 's"' + (i % 3 ? "" : ' class="o"') + "></i>"; return '<span class="mo-rain" aria-hidden="true">' + h + "</span>"; }
function pill(t){ return '<span class="mo-pill">' + t + "</span>"; }
var SNOWBOX = '<span class="mo-snow">' + ic("snow", 26, 2.2) + "</span>";

/* the week, Monday to Sunday. today = the day of today is still open */
function week(I, dark){ var m = monday(), t = K.day(), k = kind(I.n) === "grey" ? "orange" : kind(I.n);
  return '<ol class="mo-week' + (dark ? " dark" : "") + '">' + ["L", "M", "M", "G", "V", "S", "D"].map(function(l, i){ var d = back(-i, m), on = I.S.has(d), fr = I.frozen.has(d), now = d === t;
    return '<li class="' + (on ? "on" : fr ? "fr" : "") + (now ? " now" : "") + '"><span>' + (on ? flame(k, now ? 24 : 20) : fr ? ic("snow", 20, 2.2) : "") + "</span>" + l + "</li>"; }).join("") + "</ol>"; }

function wire(d){ d.querySelectorAll("[data-en]").forEach(function(b){ b.onclick = function(){ var en = b.getAttribute("lang") !== "en"; b.setAttribute("lang", en ? "en" : "it"); b.textContent = en ? b.dataset.en : b.dataset.it; }; }); return d; }
/* one full screen. on = { name of data-do: what it does }. Every button closes the screen, unless what it does gives false. esc = what Escape does */
var OPEN = [];
function show(cls, label, html, on, escape){
  var d = document.createElement("div"), was = document.activeElement; d.className = "mo " + cls; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", label);
  d.innerHTML = '<div class="mo-in">' + html + "</div>"; document.body.appendChild(d); document.documentElement.classList.add("mo-lock"); OPEN.push(d); wire(d);
  var over = false; function go(name){ if(over || !d.isConnected) return; var f = on[name]; if(f && f(d) === false) return; shut(); }
  function key(e){ if(e.key === "Escape" && OPEN[OPEN.length - 1] === d){ if(e.stopPropagation) e.stopPropagation(); go(escape || "x"); } }
  function shut(){ over = true; document.removeEventListener("keydown", key, true); d.remove(); OPEN.splice(OPEN.indexOf(d), 1); if(!OPEN.length) document.documentElement.classList.remove("mo-lock"); if(was && was.isConnected && was.focus) was.focus({ preventScroll:true }); if(on.end) on.end(); }
  d.__wire = function(){ wire(d); d.querySelectorAll("[data-do]").forEach(function(b){ b.onclick = function(){ go(b.dataset.do); }; }); };
  d.__shut = shut; d.__wire(); d.setAttribute("tabindex", "-1"); d.focus({ preventScroll:true }); return d; }
function sound(n){ try{ if(typeof SFX !== "undefined") SFX[n](); }catch(e){} }
/* the app draws itself again (Home, Discoveries), a lesson takes the new fox */
function changed(){ try{ window.dispatchEvent(new Event("storage")); }catch(e){} }

/* ---------- the screens ---------- */
var NUM = { 2:"Due", 3:"Tre", 4:"Quattro", 5:"Cinque", 6:"Sei", 7:"Sette", 14:"Quattordici", 20:"Venti", 25:"Venticinque", 40:"Quaranta", 50:"Cinquanta", 70:"Settanta", 80:"Ottanta" };
function num(n){ return NUM[n] || (n > 100 && n < 1000 && n % 50 === 0 ? ["", "Cento", "Duecento", "Trecento", "Quattrocento", "Cinquecento", "Seicento", "Settecento", "Ottocento", "Novecento"][Math.floor(n / 100)] + (n % 100 ? "cinquanta" : "") : String(n)); }
var CHEER = [["Che bravura!", "What talent!"], ["Avanti così!", "Keep it up!"], ["Che ritmo!", "What a pace!"], ["Grande!", "Great!"], ["Che bella abitudine!", "What a lovely habit!"]];
function days(k){ return k + " more " + (k === 1 ? "day" : "days"); }
function nextDay(I){ return DAYS.find(function(x){ return x[0] > I.best; }); }
function dayLine(I){ var x = nextDay(I), k = x && x[0] - I.n; return x && k <= NEAR.d ? "Only " + days(k) + " until " + x[1] + "!" : null; }

function streakScreen(I, then){ var l = dayLine(I); if(l) set(function(s){ s.o = { d:K.day(), at:"screen" }; }); sound("done");
  show("mo-streak", I.n + " days in a row", rain(["#ffd27a", "#fff", "#7a2a0c"]) + '<div class="mo-hero"><span class="mo-disc">' + flame(kind(I.n), 112) + '</span><b class="mo-n">' + I.n + '</b><h1 class="mo-h">' + T(num(I.n) + " giorni di fila!", I.n + " days in a row!") + "</h1></div>" + week(I, true) + GAP + says(l || CHEER[I.n % CHEER.length], 96, !l) + btn("Continue " + ic("go", 20), "white"), { end:then }); }
function backScreen(I, was, then){ var l = dayLine(I); sound("done");
  show("mo-streak", "Your streak is back", rain(["#ffd27a", "#fff", "#7a2a0c"]) + '<div class="mo-hero"><span class="mo-disc">' + flame(kind(I.n), 112) + '</span><b class="mo-n">' + I.n + '</b><h1 class="mo-h">' + T("La fiamma è tornata!", "The flame is back!") + "</h1><p>Your " + was + " days are safe,<br>and today counts too.</p></div>" + GAP + says(l || ["Che bravura!", "What talent!"], 96, !l) + btn("Continue " + ic("go", 20), "white"), { end:then }); }
/* a streak freeze: the first one after seven days, later ones for full scenes */
function freezeScreen(first, then){ sound("reveal");
  show("mo-freeze", "You won a streak freeze", rain(["#ad4c20", "#fff", "#2f6b3f", "#2f6aa8"]) + '<div class="mo-hero"><span class="mo-duo">' + (first ? flame("orange", 138) + "<i>" + ic("snow", 44, 2.2) + "</i>" : '<span class="mo-flake">' + ic("snow", 104, 2) + "</span>") + '</span><h1 class="mo-h">' + (first ? T("Una settimana intera!", "A whole week!") : T("Quante belle scene!", "So many great scenes!")) + '</h1></div><div class="mo-card mo-row">' + SNOWBOX + "<div><b>You won " + (first ? "your first" : "a") + " streak freeze</b><p>It saves your streak if you miss a day.</p></div></div>" + GAP + says(first ? ["Che settimana!", "What a week!"] : ["Che bello!", "How lovely!"], 96, true) + btn("Hooray!", "dark"), { end:then }); }
function laurelScreen(then){ sound("reveal"); var leaf = ""; for(var i = 0; i < 9; i++) [-1, 1].forEach(function(s){ var a = (28 + i * 15.5) * Math.PI / 180, x = 100 + s * 74 * Math.sin(a), y = 100 + 74 * Math.cos(a); leaf += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="8.5" ry="18" transform="rotate(' + (s * (62 - i * 15.5)).toFixed(1) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')" fill="' + (i % 2 ? "#f2c45c" : "#dba42f") + '"/>'; });
  show("mo-year", "A whole year", rays() + rain(["#ffd25e", "#fff", "#ff8a4c", "#8fd0ee"]) + '<div class="mo-hero"><span class="mo-laurel"><svg viewBox="0 0 200 200" aria-hidden="true">' + leaf + "</svg>" + flame("purple", 104) + '</span><b class="mo-n">365</b><h1 class="mo-h">' + T("Un anno intero!", "A whole year!") + "</h1><p>You won a golden laurel<br>for your profile.</p></div>" + GAP + says(["Che anno!", "What a year!"], 96, true) + btn("Hooray!", "yellow"), { end:then }); }

/* day 1: which prize do you want? */
var GOALS = { 3:["Three days", "Your first spark"], 7:["A whole week", "Your first streak freeze"], 14:["Two weeks", "A freeze and a new animal"] };
function goalScreen(then){ var g = 7;
  var d = show("mo-goal", "Choose your goal", says("Day 1 is done! Which prize do you want?", 108) + '<div class="mo-goals">' + [3, 7, 14].map(function(n){ return '<button type="button" data-g="' + n + '"><b>' + n + "</b><span><strong>" + GOALS[n][0] + "</strong>" + GOALS[n][1] + '</span><i class="g' + n + '">' + (n === 3 ? flame("orange", 56) : n === 7 ? ic("snow", 62, 2) : art("wolf", "mo-dim")) + "</i></button>"; }).join("") + '</div><div class="mo-prog"><p><b>Today already counts!</b><b class="l"></b></p><span class="mo-bar"><i></i></span></div>' + GAP + btn("That’s my goal") + plain("Not now"),
    { ok:function(){ set(function(s){ s.g = g; }); }, no:function(){ set(function(s){ s.g = 0; }); }, end:then }, "no");
  function draw(){ d.querySelectorAll("[data-g]").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.g === g)); }); d.querySelector(".l").textContent = "1 of " + g + " days"; d.querySelector(".mo-bar i").style.width = 100 / g + "%"; }
  d.querySelectorAll("[data-g]").forEach(function(b){ b.onclick = function(){ g = +b.dataset.g; draw(); }; }); draw(); }

/* a phrase that fits the lesson you just finished (SURPRISE in ll-core.js) */
function surpriseFor(ctx){ return ctx.kind === "lesson" && ((window.LLCore.SURPRISE || {})[ctx.course + "/" + ctx.id] || null); }
function surpriseScreen(x, ctx, then){ var c = window.LLCourses.find(function(c){ return c.id === ctx.course; }), l = c.lessons.find(function(l){ return l[0] === ctx.id; });
  var d = show("mo-sur", "A surprise phrase", '<div class="mo-top"><img src="' + photo(l[3]) + '" alt=""><div><p>You just finished</p><h1 class="mo-h">' + T(l[1], l[2]) + "</h1></div></div>" + GAP + '<div class="mo-sheet"><div class="mo-psst">' + fox(128) + '<p>Psst… something Italians really say:</p></div><div class="mo-phrase"><div>' + T(x.it, x.lit ? x.lit + " (" + x.en + ")" : x.en) + '<button type="button" class="mo-round" data-do="say" aria-label="Listen">' + ic("sound", 22, 2) + '</button></div><button type="button" class="mo-save" data-do="save">' + ic("plus", 17, 2.2) + "<span>Save phrase</span></button></div>" + btn("Continue " + ic("go", 20)) + "</div>",
    { say:function(){ speak(x.it); return false; }, save:function(){ var b = d.querySelector(".mo-save"), on = !K.has(x.id); if(on) K.save(x.id, { c:ctx.course }); else K.drop(x.id); b.classList.toggle("on", on); b.innerHTML = ic(on ? "check" : "plus", 17, 2.2) + "<span>" + (on ? "Saved" : "Save phrase") + "</span>"; if(on) sound("pick"); return false; }, end:then }); }
function speak(t){ try{ speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices(); u.lang = "it-IT"; u.rate = .88; u.voice = v.find(function(x){ return /^it/i.test(x.lang) && /google|alice|federica|luca|elsa/i.test(x.name); }) || v.find(function(x){ return /^it/i.test(x.lang); }) || null; speechSynthesis.speak(u); }catch(e){} }

/* words that were new a week ago and are mastered now */
function grown(){ var from = back(WEEK); return K.list("w").filter(function(x){ return x.n === 3 && x.m >= from && x.it && x.en; }); }
function weekScreen(L, then){ var more = L.length - 12, p = K.list("p").filter(function(x){ return x.n === 3; }).sort(function(a, b){ return b.it.length - a.it.length; }).find(function(x){ return x.it.length < 40; }); sound("done");
  show("mo-ago", "Look what you can do now", '<div class="mo-right">' + CLOSE + '</div><h1 class="mo-h">A week ago you didn’t know these ' + L.length + ' words</h1><p class="mo-sub">Now you’ve mastered them all!</p><div class="mo-chips">' + L.slice(0, 12).map(function(x){ return T(x.it, x.en); }).join("") + (more > 0 ? "<span>and " + more + " more</span>" : "") + "</div>" + (p ? '<div class="mo-rome"><p>And now you can say this in Rome:</p>' + T(p.it, p.en) + "</div>" : "") + GAP + says(["Che bravura!", "What talent!"], 100, true) + btn("Keep going", "dark"), { end:then }); }

/* an animal: only grey silhouettes, the tap unveils the chosen one. The others stay a silhouette */
var NUMS = { first:"words mastered", streak:"days in a row", scenes:"full scenes", fantasy:"days in a row" };
function choose(g, then){ var L = left(g).slice(0, 3), leg = g === "fantasy", at = NEED[g][GROUP[g].length - left(g).length], one = L.length === 1; if(!L.length) return then && then();
  var top = g === "fantasy" && at === 30 ? flame("blue", 24) + "30 days: a blue flame!" : (g === "first" ? ic("star", 20) : g === "scenes" ? "" : flame(kind(at), 22)) + at + " " + NUMS[g];
  var on = { x:function(){ mark(); }, end:then }; L.forEach(function(a){ on[a[0]] = function(d){ take(a[0]); mark(); unveil(d, a, leg); return false; }; });
  function mark(){ set(function(s){ s.w = s.w || {}; s.w[g] = picked().length && GROUP[g].length - left(g).length > (s.w[g] || 0) ? GROUP[g].length - left(g).length : reached(g); }); }
  on.mine = function(){ try{ localStorage.setItem("lingualecta:animal", on.k); }catch(e){} changed(); }; on.keep = changed;
  var d = show("mo-dark" + (leg ? " leg" : ""), "Choose your new animal", rays() + '<div class="mo-left">' + CLOSE + '</div><div class="mo-mid">' + pill(top) + '<h1 class="mo-h big">' + (one ? (leg ? "A legendary creature!" : "A new animal!") : leg ? "Choose your legendary creature" : "Choose your new animal") + "</h1></div>" + GAP + '<div class="mo-hid n' + L.length + '">' + L.map(function(a){ return '<button type="button" data-do="' + a[0] + '">' + art(a[0], "grey") + "<b>" + a[1] + "</b></button>"; }).join("") + "</div>" + GAP + '<p class="mo-tip">Tap ' + (one ? "it" : "one") + " to unveil it</p>", on);
  d.__on = on; }
function unveil(d, a, leg){ var f = a[2].indexOf("La ") === 0, bare = a[2].replace(/^(?:Il |Lo |La |L')/, ""), en = a[1].toLowerCase(), old = main() === "fox" ? "fox" : ((animal(main()) || ["", "fox"])[1]).toLowerCase(), pale = !leg || a[0] === "kraken"; d.__on.k = a[0]; sound("reveal");
  d.className = "mo mo-yours " + (a[0] === "kraken" ? "sea" : leg ? "leg" : a[0] === "arctic_fox" ? "ice" : "") + (pale ? "" : " night");
  d.querySelector(".mo-in").innerHTML = rays() + rain(leg ? (pale ? ["#241645", "#fff", "#7a48b8", "#ffd25e"] : ["#5ad7ff", "#fff", "#b77cff", "#ffd25e"]) : ["#17372a", "#fff", "#ad4c20", "#ffd25e"]) + '<h1 class="mo-h big">' + T(a[2] + (f ? " è tua!" : " è tuo!"), "The " + en + " is yours!") + '</h1><div class="mo-prize">' + art(a[0]) + "</div>" + GAP + says([(f ? "Benvenuta, " : "Benvenuto, ") + bare + "!", "Welcome, " + en + "!"], 84, true) + btn("Make it my animal", pale ? "dark" : "yellow", "mine") + plain("Keep my " + old, "keep");
  d.__wire(); }

/* a new look for the fox: nothing to choose */
var ROMAN = { cheer:["Avanti, legionari!", "Onward, legionaries!"] };
function lookScreen(name, then){ var S = LLFinds.SETS[name] || ROMAN, C = S.courses || [], len = name.length + 1;
  set(function(s){ s.w = s.w || {}; s.w[name] = 1; });
  var d = show("mo-red", "A new look", rays() + '<div class="mo-mid">' + (C.length ? "" : pill(flame("purple", 24) + "100 days: a purple flame!")) + '<h1 class="mo-h big">' + T("Un nuovo look!", "A new look!") + '</h1></div><div class="mo-q">' + look(name, "grey") + '<b aria-hidden="true">?</b></div>' + GAP + '<div class="mo-done">' + C.map(function(id){ var c = window.LLCourses.find(function(x){ return x.id === id; }); return "<p><i>" + ic("check", 18, 3) + "</i>" + T(c.short || c.titleIt, c.title) + "</p>"; }).join("") + "</div>" + btn("Show me!", "yellow", "see"),
    { see:function(){ sound("reveal"); d.className = "mo mo-red lit"; d.querySelector(".mo-in").innerHTML = rays() + rain(["#ffd25e", "#fff", "#2f6b3f", "#ffb08a"]) + '<h1 class="mo-name" style="font-size:min(122px,' + (150 / len).toFixed(1) + 'vw)">' + name + '!</h1><div class="mo-prize">' + look(name) + "</div>" + GAP + '<p class="mo-line">' + T(S.cheer[0], S.cheer[1]) + "</p>" + btn("Put it on", "white", "wear") + plain("Later"); d.__wire(); return false; },
      wear:function(){ try{ localStorage.setItem("lingualecta:foxlook", name); }catch(e){} sound("done"); changed(); }, end:then }, "no"); }
function hadLook(name){ return !!(read().w || {})[name]; }

/* ---------- coming back ---------- */
var BACK = ["l", "p", "s"], TASK = { l:[3, "lesson", "lessons"], p:[3, "round", "rounds"], s:[2, "scene", "scenes"] };
function can(k){ return k === "l" ? window.LLCourses.reduce(function(a, c){ return a + c.lessons.length; }, 0) - lessons() >= 3 : k === "s" ? LLScenes.recommended().length >= 2 : true; }
/* { n: the lost streak, kind, need, done, days: how many days are left to try, shown } */
function comeback(){ var s = read(), c = s.c, t = K.day(), L = streak(true).lost.filter(function(x){ return x.n >= BIG && apart(x.day, t) <= WITHIN; }).pop(); if(!L || !lessons()) return null;
  var o = { n:L.n, day:L.day, days:WITHIN + 1 - apart(L.day, t) };
  if(c && c.day === L.day){ if(c.no || c.done) return null; o.kind = c.kind; o.shown = true; }
  else { if(c && apart(c.at, t) < AGAIN) return null; var i = c ? BACK.indexOf(c.kind) + 1 : 0; o.kind = [0, 1, 2].map(function(j){ return BACK[(i + j) % 3]; }).find(can); }
  o.need = TASK[o.kind][0]; o.word = TASK[o.kind]; o.done = Math.min(o.need, s.t && s.t.d === t && s.t[o.kind] || 0); return o; }
function offered(c){ set(function(s){ s.c = { day:c.day, kind:c.kind, at:K.day() }; }); }
function refuse(){ set(function(s){ if(s.c) s.c.no = 1; }); }
/* enough done today? Then the missed days are saved, and the streak goes on */
function winBack(){ var c = comeback(); if(!c || !c.shown || c.done < c.need) return; var I = streak(true), k = [], d = c.day, t = K.day(); for(; d < t; d = back(-1, d)) if(!I.S.has(d) && !I.frozen.has(d)) k.push(d);
  set(function(s){ s.k = (s.k || []).concat(k); s.c.done = 1; s.c.tell = c.n; }); }

/* ---------- what is close? ---------- */
function near(want){ var L = [], I = streak(false), S = LLFinds.SETS;
  window.LLCourses.forEach(function(c){ var n = LLFinds.count(c.id), all = c.lessons.length; if(all - n !== 1) return; var name = LLFinds.setOf(c.id), set = name ? S[name].courses : [], miss = 0, sum = 0; set.forEach(function(id){ var x = LLFinds.COURSES[id].n; sum += x; miss += x - LLFinds.count(id); });
    if(name && miss === 1) L.push({ k:"lesson", r:1, en:"Only 1 more lesson until " + S[name].thing + "!", pic:look(name, "mo-dim"), p:100 * (sum - 1) / sum, sub:sum - 1 + " of " + sum + " lessons done" });
    else L.push({ k:"lesson", r:1.1, c:c.id, en:"Only 1 more lesson until the chest opens!", pic:CHEST, p:100 * n / all, sub:n + " of " + all + " lessons done" }); });
  var n = LLScenes.count(), E = LLScenes.EVERY, an = left("scenes")[0], sc = n % E === E - 1 && LLScenes.recommended().length;
  if(sc) L.push({ k:"scene", r:1.2, en:"Only 1 more scene until a " + (an ? "new animal!" : "streak freeze!"), pic:an ? art(an[0], "mo-dim") : ic("snow", 92, 2), seg:[E - 1, E], p:80, sub:E - 1 + " of " + E + " scenes" });
  var x = nextDay(I), k = x && x[0] - I.n; if(x && I.n && k <= NEAR.d) L.push({ k:"day", r:k + .500, en:"Only " + days(k) + " until " + x[1] + "!", pic:prize(x), p:100 * I.n / x[0], sub:I.n + " of " + x[0] + " days" });
  var w = 20 - K.counts("w").mastered; if(w > 0 && w <= NEAR.w) L.push({ k:"word", r:w, en:"Only " + w + " more " + (w === 1 ? "word" : "words") + " until the Arctic Fox!", pic:art("arctic_fox", "mo-dim"), p:5 * (20 - w), sub:20 - w + " of 20 words mastered" });
  return L.sort(function(a, b){ return (b.k === want) - (a.k === want) || a.r - b.r; })[0] || null; }
var CHEST = '<svg class="mo-chest" viewBox="0 0 120 100" aria-hidden="true"><path d="M14 48V38c0-16 12-26 26-26h40c14 0 26 10 26 26v10z" fill="#a5612c"/><path d="M14 48h92v36a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#8a4a1e"/><path d="M30 13v77M90 13v77" stroke="#f2c45c" stroke-width="7"/><path d="M14 48h92" stroke="#5e3a1e" stroke-width="4"/><rect x="49" y="40" width="22" height="24" rx="5" fill="#f2c45c"/><circle cx="60" cy="50" r="3.5" fill="#5e3a1e"/><path d="M60 51v7" stroke="#5e3a1e" stroke-width="3" stroke-linecap="round"/></svg>';
/* the picture of a prize for days: grey while it is not won */
function prize(x){ var L = x[2] ? left(x[2]) : []; return L.length ? L.slice(0, x[2] === "streak" ? 2 : 1).map(function(a){ return art(a[0], "mo-dim"); }).join("") : x[0] === 7 ? SNOWBOX : x[0] === 365 ? '<span class="mo-snow gold">' + ic("star", 26, 2) + "</span>" : flame(kind(x[0]), 38); }
/* the fox says it once a day, in the first place that asks. A challenge that you took on is always named */
function only(place, want){ if(!lessons()) return null; var c = comeback(), s = read(), t = K.day();
  if(c && c.shown && c.done) { var m = c.need - c.done; return { en:"Only " + m + " more " + c.word[m === 1 ? 1 : 2] + " until your streak is back!", pic:flame("orange", 64), p:100 * c.done / c.need, sub:c.done + " of " + c.need + " done today" }; }
  if(s.o && s.o.d === t && s.o.at !== place) return null; var x = near(want); if(x && !(s.o && s.o.d === t)) set(function(s){ s.o = { d:t, at:place }; }); return x; }
/* a freeze saved the streak: the fox tells it on Home, once. Gives [Italian, English] or null */
function saved(){ var I = streak(false), y = back(1); if(!I.n || I.today || !I.frozen.has(y) || (read().k || []).indexOf(y) >= 0) return null; return read().f === y || !set(function(s){ s.f = y; }) ? null : ["Un giorno di pausa? La tua fiamma è salva!", "A day off? A freeze saved your streak!"]; }

/* ---------- the free spot ---------- */
/* a prize that was won and not shown yet. The first one that is found comes today, the others wait */
function due(){ var s = read(), w = s.w || {}, I = streak(true);
  if(I.best >= 7 && !w.freeze) return function(then){ set(function(s){ s.w = s.w || {}; s.w.freeze = 1; }); freezeScreen(true, then); };
  for(var i = 0, G = ["streak", "first", "scenes", "fantasy"]; i < 4; i++) if(picks(G[i]) && reached(G[i]) > (w[G[i]] || 0)) return choose.bind(null, G[i]);
  var z = LLScenes.state().freezes.length; if(z > (w.sf || 0)) return function(then){ set(function(s){ s.w = s.w || {}; s.w.sf = (s.w.sf || 0) + 1; }); freezeScreen(false, then); };
  if(I.best >= 100 && !w.Centurion) return lookScreen.bind(null, "Centurion");
  var n = Object.keys(LLFinds.SETS).find(function(n){ return LLFinds.lookOpen(n) && !w[n]; }); if(n) return lookScreen.bind(null, n);
  if(I.best >= 365 && !w.laurel) return function(then){ set(function(s){ s.w = s.w || {}; s.w.laurel = 1; }); laurelScreen(then); };
  return null; }
/* which screen? Gives [name, a function that shows it] or null */
function which(ctx){ var s = read(), I = streak(true), t = K.day(), x;
  if(!lessons() || ctx.last) return null;                                                   /* before the first lesson nothing, and the last lesson of a course has its own party */
  if(s.c && s.c.tell) return ["back", function(then){ set(function(s){ delete s.c.tell; }); backScreen(I, s.c.tell, then); }];
  if(s.d === t) return null;                                                                /* one a day */
  if((x = due())) return ["prize", x];                                                      /* a prize wins from a small screen */
  if(ctx.kind === "lesson" && lessons() === 1 && s.g === undefined && I.n === 1) return ["goal", goalScreen];
  if(I.n === I.best && I.n > (s.s || 0) && hasScreen(I.n)) return ["streak", function(then){ set(function(s){ s.s = I.n; }); streakScreen(I, then); }];
  var first = Array.from(I.S).sort()[0]; if(first <= back(WEEK) && (!s.b || apart(s.b, t) >= REST) && (x = grown()).length >= WORDS) return ["ago", function(then){ set(function(s){ s.b = t; }); weekScreen(x, then); }];
  if((x = surpriseFor(ctx)) && (s.n || 0) > FIRST && (s.p === undefined || s.n - s.p >= APART) && !K.has(x.id)) return ["surprise", function(then){ set(function(s){ s.p = s.n; }); surpriseScreen(x, ctx, then); }];
  return null; }
function spot(ctx, then){ var x = null; try{ count(ctx.kind); winBack(); x = which(ctx); if(x){ set(function(s){ s.d = K.day(); }); x[1](then); } }catch(e){ x = null; if(window.console) console.error("moments " + e); } if(!x) then(); }
function newLook(name, then){ if(name && LLFinds.lookOpen(name) && !hadLook(name)) lookScreen(name, then); else then(); }
/* the small flame of the end page: one more than yesterday */
function badge(){ var n = streak(true).n; return n ? '<span class="mo-badge" role="img" aria-label="' + n + (n === 1 ? " day" : " days") + ' in a row">' + flame(kind(n), 20) + "<b>" + n + "</b></span>" : ""; }

Object.assign(M, { DAYS:DAYS, NEED:NEED, GROUP:GROUP, GOALS:GOALS, spot:spot, which:which, only:only, near:near, saved:saved, newLook:newLook, hadLook:hadLook, lookScreen:lookScreen, choose:choose, comeback:comeback, offered:offered, refuse:refuse, count:count, badge:badge,
  picked:picked, picks:picks, left:left, main:main, have:have, reached:reached, kind:kind, flame:flame, nextDay:nextDay, prize:prize, days:days, read:read, set:set, monday:monday, back:back,
  ui:{ esc:esc, ic:ic, T:T, says:says, btn:btn, plain:plain, fox:fox, look:look, art:art, week:week, show:show, rain:rain, pill:pill, CLOSE:CLOSE, GAP:GAP, SNOW:SNOWBOX } });
window.LLMoments = M;
})();
