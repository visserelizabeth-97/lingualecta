/* LinguaLecta: the mistakes once more, at the end of Practise and of every scene (lessons/shared/ll-again.js). Not in lessons: there they come back in the miniscene and in Practise.
   The fox asks, then every word, phrase or grammar step that went wrong comes in a new question with a new sentence, never with fewer stars (LLMake.back). Wrong again? One more round, or Skip. Then it is enough: Practise brings the rest back.
   LLAgain.run({ place, wrong:[{ id, star, fmt }], used, step, session, base, bar(part 0-1), end({ asked, left }) })
     place = an empty element · wrong = in the order it happened · used = Set of sentences that were there already · session = LLMake.session() of this round · base = the folder of the pictures
   No mistakes: end() at once, without a screen. */
(function(){
"use strict";
const LINES = ["Now let's repeat the ones you got wrong!", "Time for a second try at your mistakes!", "Let's fix what went wrong!", "I saved your mistakes for last. Ready?", "Mistakes help you learn. Let's try yours again!"];
const SINGLE = ["Now let's repeat the one you got wrong!", "Time for a second try at your mistake!", "Let's fix what went wrong!", "I saved your mistake for last. Ready?", "Mistakes help you learn. Let's try yours again!"];
const MORE = ["Still some mistakes! Do you want to get them right?", "Still one mistake! Do you want to get it right?"], KEY = "lingualecta:again";
let last = -1; try{ last = +(localStorage.getItem(KEY) || -1); }catch(e){}
/* never the same line twice in a row */
function line(one){ let n; do n = Math.random() * LINES.length | 0; while(n === last); last = n; try{ localStorage.setItem(KEY, n); }catch(e){} return (one ? SINGLE : LINES)[n]; }
function fox(o, text, small, go, skip){ o.place.innerHTML = `<div class="xx x-pop"><div class="x-fox"><div class="lpg-fox"><span>${llFoxWhole(o.base, "Adventurer")}</span><h2>${text}${small ? `<small>${small}</small>` : ""}</h2></div></div><button type="button" class="x-cont">Continue</button>${skip ? '<button type="button" class="x-skip">Skip</button>' : ""}</div>`;
  o.place.querySelector(".x-cont").onclick = go; if(skip) o.place.querySelector(".x-skip").onclick = skip; if(o.moved) o.moved(); }
function run(o){ const M = window.LLMake, S = o.session || M.session(), used = o.used || new Set(); let asked = 0;
  const end = left => { o.place.innerHTML = ""; o.end({ asked, left }); };
  const round = (wrong, second) => { const Q = M.back(wrong, { used, step: o.step }); if(!Q.length) return end(wrong.length); const n = Q.length;
    const go = () => { const bad = []; let i = 0; const next = () => { o.place.innerHTML = ""; if(o.bar) o.bar(i / n); if(i === n) return !bad.length ? end(0) : second ? end(bad.length) : round(bad, true);
        const x = Q[i++]; asked++; window.LLEx.open(o.place, x, { again: true, moved: o.moved, next, done(res){ if(o.bar) o.bar(i / n); S.answer(x, res).forEach(id => { if(!bad.some(b => b.id === id)) bad.push({ id, star: x.star, fmt: x.fmt }); }); } }); if(o.moved) o.moved(true); }; next(); };
    if(second) fox(o, MORE[n === 1 ? 1 : 0], "", go, () => end(wrong.length)); else fox(o, line(new Set(wrong.map(w => w.id)).size === 1), `${n} ${n === 1 ? "question" : "questions"}`, go); };
  if(o.wrong.length) round(o.wrong, false); else end(0); }
window.LLAgain = { run, LINES, SINGLE, MORE };
})();
