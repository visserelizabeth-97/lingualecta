/* LinguaLecta: the mistakes once more, at the end of Practise and of every scene (lessons/shared/ll-again.js). Not in lessons: there they come back in the miniscene and in Practise.
   The fox asks, then every word, phrase or grammar step that went wrong comes in a new question with a new sentence, never with fewer stars (LLMake.back). Wrong again? One more round, or Skip. Then it is enough: Practise brings the rest back.
   LLAgain.run({ place, here, wrong:[{ id, star, fmt }], used, step, session, base, track, none(), end({ asked, left }) })
     place = an empty element for the questions, or a function that makes it · here = what is on the screen now: the fox comes in below it, never on an empty screen of its own
     wrong = in the order it happened · used = Set of sentences that were there already · session = LLMake.session() of this round · base = the folder of the pictures
     track = the progress bar. It stays full, and gets a yellow piece at its end: one part per question. It never starts again
   No mistakes: none() (or else end()) at once, without the fox. */
(function(){
"use strict";
/* every line says that this is the last bit: "before you go" */
const LINES = ["Before you go, let's repeat the ones you got wrong!", "One more thing before we finish: a second try at your mistakes!", "Let's fix what went wrong before we say ciao!", "Before you run off: I saved your mistakes for last. Ready?", "Mistakes help you learn. Let's try yours again before you leave!"];
const SINGLE = ["Before you go, let's repeat the one you got wrong!", "One more thing before we finish: a second try at your mistake!", "Let's fix what went wrong before we say ciao!", "Before you run off: I saved your mistake for last. Ready?", "Mistakes help you learn. Let's try yours again before you leave!"];
const MORE = ["Still some mistakes! Do you want to get them right?", "Still one mistake! Do you want to get it right?"], KEY = "lingualecta:again";
let last = -1; try{ last = +(localStorage.getItem(KEY) || -1); }catch(e){}
/* never the same line twice in a row */
function line(one){ let n; do n = Math.random() * LINES.length | 0; while(n === last); last = n; try{ localStorage.setItem(KEY, n); }catch(e){} return (one ? SINGLE : LINES)[n]; }
/* a small fox below what is already there */
function fox(o, here, text, small, go, skip){ here.querySelectorAll(".x-cont").forEach(b => b.remove()); const n = document.createElement("div"); n.className = "xx x-pop x-end";
  n.innerHTML = `<div class="x-fox"><span>${llFoxWhole(o.base, "Adventurer")}</span><p>${text}${small ? `<small>${small}</small>` : ""}</p></div><button type="button" class="x-cont">Continue</button>${skip ? '<button type="button" class="x-skip">Skip</button>' : ""}`;
  here.append(n); n.querySelector(".x-cont").onclick = go; if(skip) n.querySelector(".x-skip").onclick = skip; if(o.moved) o.moved(); }
/* the yellow piece of the bar: n parts, of which some are done */
function parts(t, n, done){ if(!t) return; t.classList.add("x-bar"); let P = [...t.querySelectorAll("b")]; while(P.length < n){ const b = document.createElement("b"); t.append(b); P.push(b); } t.style.setProperty("--n", P.length); P.forEach((b, i) => b.classList.toggle("on", i < done)); t.setAttribute("aria-valuetext", `${done} of ${P.length} mistakes done`); return P.length; }
function run(o){ const M = window.LLMake, S = o.session || M.session(), used = o.used || new Set(); let asked = 0, box = typeof o.place === "function" ? null : o.place, all = 0;
  const end = left => { if(box) box.innerHTML = ""; o.end({ asked, left }); };
  const round = (wrong, second) => { const Q = M.back(wrong, { used, step: o.step }); if(!Q.length) return !second && o.none ? o.none() : end(wrong.length); const n = Q.length, from = Math.max(0, all - n); all = Math.max(all, n); parts(o.track, all, from);
    const go = () => { if(!box) box = o.place(); const bad = []; let i = 0; const next = () => { if(i === n) return !bad.length ? end(0) : second ? end(bad.length) : round(bad, true); box.innerHTML = "";
        const x = Q[i++]; asked++; window.LLEx.open(box, x, { again: true, moved: o.moved, next, done(res){ parts(o.track, all, from + i); S.answer(x, res).forEach(id => { if(!bad.some(b => b.id === id)) bad.push({ id, star: x.star, fmt: x.fmt }); }); } }); if(o.moved) o.moved(true); }; next(); };
    if(second) fox(o, box, MORE[n === 1 ? 1 : 0], "", go, () => end(wrong.length)); else fox(o, o.here || box, line(new Set(wrong.map(w => w.id)).size === 1), `${n} ${n === 1 ? "question" : "questions"}`, go); };
  if(o.wrong.length) round(o.wrong, false); else (o.none || (() => end(0)))(); }
window.LLAgain = { run, LINES, SINGLE, MORE };
})();
