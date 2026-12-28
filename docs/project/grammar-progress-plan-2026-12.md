# Grammar plan (14–20 Dec 2026)

Board: https://claude.ai/artifact/Pdq8ab71rm7j9yUQUoKGRs (LinguaLecta artifacts folder). Grammar row updated 20 Dec to match what's built: "Grammar follows the learner" (Main), "The path · 15 steps" (PathA1), "Next steps to write" (PathA2, 25 topics), and the "Grammar in the app" phone mockups.

## User decisions
- Forget the archived courses; all future courses use the new Ice Age lesson format.
- 20 Dec: 65–75% of lessons have grammar. Built as 70%.
- 20 Dec: grammar follows the LEARNER, not the course. Courses are chosen only for the story (no recommending courses for their grammar). The app looks up the learner's step and fills the lesson's grammar slot.
- Rhythm per learner: new step → repeat once → some older step → new step → repeat once → older step → …
- A step counts as done ONLY when every question under it is answered; if the learner skips one, the same step comes back at the next slot.
- Numbers, weekdays and dates get more steps (8 steps).
- Every practice round (words, grammar, phrases, anything) has 10 exercises (`llTen`).
- Story magic: no per-step writing per lesson. Each step lists its words; the app takes sentences from the lesson's own story that use them; otherwise the step's own sentences.

## BUILT in lessons (commits 4b6f127, 97338cd): lessons/shared/ll-grammar.js
- EVERY lesson marks one slot: `{ type:"quiz", q:"slot", cta:"Continua", fallback:{ …an ordinary mix question… } }`. At load the lesson page calls `LLGrammar.fill(slot, {lesson, index, paras})` (`resolveSlots`, again on restart). Filled when filled < round(0.7 × lessons decided), else the fallback question (a pending step always fills).
- new: full Grammar Spotlight (`noteHTML(st.note)`) + "Quale va bene?" rows (story sentences with the step's words blanked; else the step's rows). repeat: fox with "Ricordi?" above a folded card "Grammar Spotlight: Refresher" (`foldHTML`, since 28 Dec) + Metti in ordine with a trap tile. older: folded line + fox chat (after Continua, `noteShut`). Older = weakest done step, ties → longest ago (`olderAt`).
- Done when quizDone → `slotCheck` → `LLGrammar.complete(slot, right, total)`; answers also go to the app's `linguaviva:v1.grammar[gXX]`.
- State `lingualecta:gpath` = {seq, done{}, lastNew, pending, assign{}, score{}, times{}, olderAt{}, lessons, filled}.
- Path (22 steps since 28 Dec 2026, order in `PATH`): g01.1 one/many · g41.1 il/la · g41.2 i/le · g02.1 è/ha · **g08.1 c'è/ci sono** · g02.2 sono/hanno · **g43.1 non** · **g05.1 describing words -o/-a** · g03.1 mangia/mangiano · **g05.2 describing words -i/-e** · g42.1 numbers 1–10 · g04.1 vive/vivono · **g03.2 I and you -o/-i** · **g06.1 in/a** · **g43.2 chi/dove** · g42.2 11–20 · g42.5 days · g42.3 tens 20–100 · g42.6 months · g42.4 big numbers · g42.7 dates and years · g42.8 telling the time. Bold = new: everyday basics moved ahead of the numbers (user, 28 Dec). All 44 lessons of today give about 11 new steps.
- Ice Age slots and fallbacks: L1 after "Dove viveva?" (vf "Il mammut viveva solo in Europa.") · L2 after "I denti" (vf "Lo smilodonte apriva la bocca meno di un leone.") · L3 after "Gli artigli" (scegli "Come camminava il bradipo gigante?") · L4 after "Due nemici" (completa "… lo stesso pranzo").

## BUILT in the app (commit 7ceb42b, 20 Dec)
- index.html loads `lessons/shared/ll-grammar.js` in <head>; `LLGrammar.overview()` lists every step with met/started/score/learned; `LLGrammar.practice(step, ok)` records practice answers (score = 0.75·old + 0.25·answer; also the app's grammar answers).
- /grammar → `LGrammar` (replaces the old Pattern page `kh`): blue "Practise grammar" button (10 questions on met steps, weakest first; a new learner practises step 1) · "Your grammar" (met steps: name, words, %, ✓ learned when score ≥ 80 and 3+ answers, "New" when just started) · "Next on your path" + "See the whole path" (numbered list). Tap a step → sheet with its Grammar Spotlight (`LGSpot`: rule, two tiles, listen, EN) + "Practise this" (session kind `gstep:<id>`: that step first, then other met steps).
- Practice items per step (`llGItems`): Completa per row, Trova l'errore per row (the other choice put in), Metti in ordine with trap, fox chat. Italian page Practise › Grammar and Everything use them; Home/Italian tile says "N steps".

## Spotlights in English + "More about this rule" (24 Dec, commit 9203b17)
- User decision: grammar in Grammar Spotlights is explained in English, not Italian (Italian forms highlighted inside the English line). Applies to Ice Age, Pasta and Pizza (all spotlights come from ll-grammar.js slots).
- Every Spotlight has a "More about this rule" button → pop-up with intro, explained points, a table where useful, 6 more examples (tap to hear) and a tip. Content: `MORE` map in ll-grammar.js (one entry per step); clearer one-liners in `RULE_EN`. Every new step needs a MORE entry.
- The app's Grammar page (`LGSpot`) shows the same English rule and the More button.

## NEXT
- Write the next steps: g10 common irregular verbs (andare, fare, sono/sei), g47 era/aveva, then the rest of the board's "Next steps to write". How: `skills/new-course/exercise-formats.md`, "A new grammar step".
