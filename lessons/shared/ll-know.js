/* LinguaLecta: the one memory of what a learner knows (lessons/shared/ll-know.js).
   Lessons, scenes, Practise and the Italian page all read it and all write to it. NO other file may keep a score.

   An id says what it is:  w:pala  a word, without its article · p:Basta così, grazie.  a phrase · g:g41.1  a grammar step
   Stages:  0 New (met) · 1 Started (right on 1 day) · 2 Learning (2 days) · 3 Mastered (3 days, the last time without help)
   - One thing counts once a day, wherever it was asked. More on the same day is fine.
   - Mastered comes back after a week and after a month. After that only in a story.
   - A mistake never takes a stage away. It only brings the thing back sooner.
   The numbers below are sensible choices, not proven ones: change them here and they change everywhere.

   LLKnow.id("la pala")                 → "w:pala"
   LLKnow.met(id, x)                    the learner has seen it. x = { it, en, ex: a short sentence, exEn, form: the word in that sentence, cue: English of that form, c: course }
   LLKnow.answer(id, ok, helped, x)     an answer. helped = there was something to choose or to tap. Gives { was, now }: the stage before and after
   LLKnow.mixed(id, other)              these two were mixed up · fast(n) the score of Veloce!, gives the one before
   LLKnow.due(type, { among, course })  what should be asked today, the most urgent first. among = only these ids (the words of a story)
   LLKnow.save(id, x) / drop(id)        the learner saves it, or takes it away · LLKnow.saved(type) = the saved ones, newest first
   LLKnow.unasked(id)                   a phrase the learner added that was never asked yet
   LLKnow.get(id) · stage(id) · list(type) · counts(type) · waiting() · snap() · today()                                                                                      */
(function(){
"use strict";
var KEY = "lingualecta:know";
var NEXT = [0, 1, 3, 7], MONTH = 30;   /* days until it is asked again, after 1, 2 and 3 good days; and after the first return */
var REST = 40;                         /* more than this waiting: rare story words rest until a story uses them */
/* one form, two words: the second meaning gets an id of its own. macchina is "car" (a common word) and "machine" (in the pasta course) */
var TWO = { macchina:["machine"] };

function day(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function later(n){ var d = new Date(); d.setDate(d.getDate() + n); return day(d); }
var raw = null, S = { v:{}, r:{} };
function load(){ var t = null; try{ t = localStorage.getItem(KEY); }catch(e){}
  if(t !== raw || !t){ raw = t; try{ S = JSON.parse(t) || {}; }catch(e){ S = {}; } S.v = S.v || {}; S.r = S.r || {}; } return S; }
function keep(){ try{ raw = JSON.stringify(S); localStorage.setItem(KEY, raw); }catch(e){} }

function bare(it){ return String(it).toLowerCase().replace(/’/g, "'").replace(/^(?:(?:il|lo|la|i|gli|le|un|uno|una)\s+|(?:l|un)'\s*)(?=\S)/, "").trim(); }
function id(it, en){ var b = bare(it), two = (TWO[b] || []).find(function(m){ return String(en || "").toLowerCase().indexOf(m) >= 0; }); return "w:" + b + (two ? "#" + two : ""); }
function core(i){ var C = window.LLCore; return C ? C.W[i] || C.P[i] : null; }
/* rare = a word from a story that is not one of the common words and that the learner did not save */
function rare(i, r){ return i[0] === "w" && !core(i) && !r.s; }

function make(i, x){ var r = S.v[i]; if(!r) r = S.v[i] = { n:0, m:day(), t:day() };
  if(x) Object.keys(x).forEach(function(k){ if(x[k] && (!r[k] || (k === "it" && bare(r.it) === r.it && x.it !== r.it && i[0] === "w"))) r[k] = x[k]; }); return r; }
/* a new sentence comes with everything that belongs to it, or not at all */
function met(i, x){ load(); var r = make(i, x); keep(); return r; }

function answer(i, ok, helped, x){
  load(); var r = make(i, x), was = r.n, t = day(), slip = r.w === t;
  if(!ok){ if(!slip) r.f = (r.f || 0) + 1; r.x = 1; r.w = t; r.t = t; }                    /* f = on how many days it went wrong: from three on it comes in another way (ll-make.js) */
  else { var wrong = r.x; r.k = (r.k || 0) + 1; delete r.x;
    if(r.n < 3){
      if(r.d === t){ if(wrong) r.t = later(1); }                                      /* counted today already */
      else if(r.n > 0 && slip) r.t = later(1);                                       /* went wrong today: it comes back tomorrow */
      else if(r.n === 2 && helped){}                                                 /* the last step is without help: it stays on the list */
      else { r.n++; r.d = t; r.t = later(NEXT[r.n]); if(r.f) r.f--; } }
    else if(wrong){ r.t = later(NEXT[2]); }
    else if(r.t && r.t <= t){ r.g = (r.g || 0) + 1; r.d = t; r.t = r.g > 1 ? "" : later(MONTH); } }
  keep(); return { was:was, now:r.n };
}

/* i was mixed up with j: next time j is one of the answers again */
function mixed(i, j){ load(); if(S.v[i] && i !== j){ S.v[i].q = j; keep(); } }
/* Veloce: how many were right the last time. Gives the score of the time before */
function fast(n){ load(); var was = S.r.fast; S.r.fast = n; S.r.fastDay = day(); keep(); return was === undefined ? null : was; }
/* one thing with all that is known about it */
function view(i){ var r = S.v[i], c = core(i); return r || c ? Object.assign({ id:i, n:0 }, c, r, { id:i, met:!!r, common:!!c, coreEx:c && c.ex ? c : null }) : null; }
function get(i){ load(); return view(i); }
function stage(i){ load(); return S.v[i] ? S.v[i].n : -1; }
function list(type){ load(); return Object.keys(S.v).filter(function(i){ return i[0] === type; }).map(view); }
function counts(type){ var o = { all:0, fresh:0, started:0, learning:0, mastered:0 }; load();
  Object.keys(S.v).forEach(function(i){ if(i[0] !== type) return; o.all++; o[["fresh", "started", "learning", "mastered"][S.v[i].n]]++; }); return o; }

function isDue(r){ return !!r.t && r.t <= day(); }
/* a phrase the learner added that was never asked yet. However many there are, they come two at a time (app/round.js), so at most two count as waiting */
function unasked(i){ load(); var r = S.v[i]; return !!r && i[0] === "p" && !!r.s && !r.n && !r.k && !r.x; }
function waiting(){ load(); var n = 0, p = 0; Object.keys(S.v).forEach(function(i){ if(isDue(S.v[i])) unasked(i) ? p++ : n++; }); return n + Math.min(2, p); }
/* mistakes first, then common before rare, then what waits longest. Story words that were never right yet: those of the last lesson first, so the oldest are the ones that rest */
function young(a, b, x, y){ return !rare(a, x) || !rare(b, y) ? 0 : !!y.n - !!x.n || (x.n ? 0 : x.m > y.m ? -1 : x.m < y.m ? 1 : 0); }
function due(type, o){ o = o || {}; load(); var full = waiting(), t = day();
  var L = Object.keys(S.v).filter(function(i){ var r = S.v[i]; return i[0] === type && isDue(r) && (!o.among || o.among.indexOf(i) >= 0) && (!o.course || r.c === o.course || core(i)); })
    .sort(function(a, b){ var x = S.v[a], y = S.v[b]; return (y.x || 0) - (x.x || 0) || rare(a, x) - rare(b, y) || young(a, b, x, y) || (x.t < y.t ? -1 : x.t > y.t ? 1 : 0); });
  if(!o.among && full > REST){ var over = full - REST; L = L.reverse().filter(function(i){ return !(over > 0 && rare(i, S.v[i]) && !S.v[i].x && over--); }).reverse(); }
  return L.map(view); }

/* saved by the learner */
function save(i, x){ load(); var r = make(i, x); r.s = Date.now(); keep(); }
/* taken away: what is not one of the common words or everyday phrases goes away completely, also when it was asked already */
function drop(i){ load(); var r = S.v[i], c = core(i); if(!r) return; if(!c || /^(scene|story|day)$/.test(c.sit) || !r.k && !r.x) delete S.v[i]; else delete r.s; keep(); }
function has(i){ load(); return !!(S.v[i] && S.v[i].s); }
function saved(type){ return list(type).filter(function(r){ return r.s; }).sort(function(a, b){ return b.s - a.s; }); }

/* { id: stage } of everything: to see afterwards what grew in a round or a scene */
function snap(){ load(); var o = {}; Object.keys(S.v).forEach(function(i){ o[i] = S.v[i].n; }); return o; }
/* rounds of Practise done today */
function round(done){ load(); var t = day(); if(S.r.d !== t){ S.r.d = t; S.r.n = 0; } if(done){ S.r.n++; keep(); } return S.r.n; }
/* today counts for the streak: after a lesson, a scene or a round of Practise */
function today(){ try{ var L = JSON.parse(localStorage.getItem("lingualecta:days") || "[]"), t = day(); if(L.indexOf(t) < 0){ L.push(t); localStorage.setItem("lingualecta:days", JSON.stringify(L.slice(-400))); } }catch(e){} }
function reset(){ raw = null; S = { v:{}, r:{} }; try{ localStorage.removeItem(KEY); }catch(e){} }

window.LLKnow = { TWO:TWO, mixed:mixed, fast:fast, day:day, bare:bare, id:id, met:met, answer:answer, due:due, waiting:waiting, unasked:unasked, get:get, stage:stage, list:list, counts:counts, save:save, drop:drop, has:has, saved:saved, snap:snap, round:round, today:today, reset:reset };
})();
