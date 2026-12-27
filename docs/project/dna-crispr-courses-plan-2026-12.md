# DNA and CRISPR courses: plan (24 Dec 2026)

## UPDATE 26 Dec 2026 (commit 96721c6): two CRISPR courses instead of three
- User: "change crispr 1 and 2 to just 1 course. And create the second crispr course too."
- **CRISPR: le forbici del DNA** = old parts 1+2 merged, `lessons/crispr/` (8 lessons: yogurt, saline, memoria, forbici, taglio, victoria, kj, piatto). Build: /home/claude/build/crispr (merge.py reads the crispr1 + crispr2 sources, then build.py). App card keeps id `crispr1` (id `crispr` is the archived old course), summary `lingualecta:crispr:course` (filled from the old crispr1/crispr2 summaries), lab 17–24, look Virus Hunter. `lessons/crispr1` and `lessons/crispr2` forward to `lessons/crispr`.
- **CRISPR: chi decide?** (CRISPR 2) = the planned part 3, `lessons/crispr-chi/` (5 lessons: maiali · zanzare · lupi · gemelle · decide). App card id `crispr2`, summary `lingualecta:crispr-chi:course`, lab 25 Pr · 26 Gd · 27 Dw · 28 Em · 29 Rg, look Doctor. Mix: H·slot·A·4 / 2·slot·D·6 / I·slot·B·7 / 1·slot·C·9 / E·slot·3·G (J unused → Pompeii starts with J).
- Fox pop-up: CRISPR needs DNA; CRISPR 2 needs DNA + CRISPR.
- The sections below describe the earlier three-part plan and builds.

Full plan doc: https://claude.ai/artifact/6fBMVnnhXT7q6dREJWCpFA

## BUILT 24 Dec 2026 (commit 8738c69): course 0 "Il libro della vita"
- `lessons/dna/index.html?l=castello|lettere|elica|ricetta|errore`; build sources in /home/claude/build/dna (content.js, figs.js, symbols.svg, look.json, practice.json, gloss_add.json, build.py copies the pizza page and swaps content; app_patch.py wires the app). Not in the repo.
- Changes from the plan: lesson 1 has no Miescher photo in the story (it's the hero); lesson 3 Quale foto = "which photo is Crick's pencil drawing?" (no free Photo 51, drawn instead); lesson 4 is "Il libro di ricette"; lesson 5 ends with the CRISPR teaser.
- User rule (24 Dec): every lesson ends with something for the Laboratorium (or another discovery folder). DNA: 13 Nu La nucleina · 14 Ba Le quattro basi · 1 Dn Il DNA (reassigned from old crispr) · 15 Ge Il gene · 16 Fa La cellula a falce; unlock = that lesson's find collected (`llDnaFound`, reads lingualecta:dna:course lessons[id].found).
- App: course card id `dna` (scienza, Miescher photo), `LLDNA`/`llDnaSum`/`llDnaDone`, Home continue, For you, courses done, llCStarted/llCFull/llPct; look "Scientist" in LLLOOKS/LLLOOKC/LLLOOK.
- 25 Dec: DNA lesson 1 zoom is driven by the bottom button ("Zoom in +", small "−" beside it); no slider, hint or step chips (user).

## BUILT 25 Dec 2026 (commit 8679c2f): CRISPR part 1 "Le forbici dei batteri"
- `lessons/crispr1/index.html?l=yogurt|saline|memoria|forbici`; build sources /home/claude/build/crispr1 (same files as DNA + xq.js with the new formats; app_patch.py).
- User rule (25 Dec): always use the board "Question formats for LinguaLecta lessons" (https://claude.ai/artifact/EXrptsmoTGMR1BY1TCENua) and a real mix; formats a course didn't use start the next one.
- New lesson formats built in xq.js: H tessere, J toccafoto, B confronto, 9 scrivi, G ripeti (speech recognition or "L'ho detto"). Mix: L1 H · slot(1) · B · 9; L2 2 · slot(3) · C · G; L3 7 · slot(4) · E · 6; L4 J · slot(2) · A · 3. D and I unused → start CRISPR part 2.
- Lab 17 Fg Il fago · 18 Hf Il microbo del sale · 19 Cr L'album CRISPR · 20 C9 Le forbici Cas9. Look: Virus Hunter. App id `crispr1`, `LLCR1`/`llCr1Sum`/`llCr1Found`.

## BUILT 25 Dec 2026 (commit 738fc9b): CRISPR part 2 "Correggere una lettera"
- `lessons/crispr2/index.html?l=taglio|victoria|kj|piatto`; build sources /home/claude/build/crispr2.
- Mix: L1 2 · slot(3) · C · 6; L2 7 · slot(2) · D · 9; L3 A · slot(4) · B · G; L4 I · slot(1) · E · J. H unused → start part 3 with it.
- Lab 21 Be La matita del DNA · 22 Cv La prima medicina CRISPR · 23 Np La bolla di grasso · 24 Po Il pomodoro GABA. Look: Doctor. App id `crispr2`, `LLCR2`/`llCr2Sum`/`llCr2Found`. Heroes for L2/L3 are drawings (images/cr2-*.svg).
- Next: CRISPR part 3 (Chi decide?); lab elements 25+. (Done 26 Dec as CRISPR 2, see the update at the top.)

User asked: make the CRISPR course in the modern (Ice Age) format, split into parts 1–3, with a course on how DNA works first.

- 0 Il libro della vita (how DNA works), 5 lessons: Miescher's castle 1869 · four letters (3 billion, ~95 years to read) · Photo 51 / double helix · genes as recipes (99.9% same between people) · one wrong letter (sickle cell) → teaser "can we correct a letter?". Prize: lab coat + goggles.
- 1 Le forbici dei batteri, 4 lessons: yogurt war (Barrangou/Horvath 2007) · Alicante salt pans (Mojica, CRISPR name 2002, spacers 2005) · bacterial memory ("wanted" photos) · Charpentier & Doudna 2012, 20-letter guide, Nobel 2020. Prize: virus hunter.
- 2 Correggere una lettera, 4 lessons: cut / glue / base editing · Victoria Gray and Casgevy (UK 16 Nov 2023) · baby KJ (personalised base editing, 2025) · CRISPR food (GABA tomato 2021, EU NGT rules adopted 17 Jun 2026, apply mostly from Jul 2028). Prize: doctor.
- 3 Chi decide?, 4 lessons: PRRS pigs (FDA Apr 2025) and gene-drive mosquitoes · Colossal "dire wolves" (Apr 2025; links Ice Age L4) · He Jiankui 2018 (twins' names not used) · who decides (opinion fox chat, not scored). Prize: future scientist.
- User (24 Dec): keep the old episode's zoom interactive ("Viaggio dentro il corpo", `{type:"zoom",id:"z-body"}` in index.html: slider + step chips, 6 levels body → cell → nucleus → 46 chromosomes → helix → letters, CSS `.zoom-*`, `.z-*`). It opens DNA course lesson 1. The old base-pair builder (`.bp-ladder`) goes in lesson 2. Both are story cards, not counted as questions; rebuilt in the lesson-page look, reusing the old drawings and texts.
- Every lesson: 4 warm-up words, 4 questions incl. one grammar slot with a fallback (formats per lesson in the doc, checked against claude/lesson-question-rules-2026-12.md), chest find. Grammar follows the learner (ll-grammar.js), no fixed grammar per course.
- Open: prize looks; numbers to check (seawater viruses, Casgevy trial size, 2023 summit wording); photos; native-speaker check. (Course count settled 26 Dec: parts 1+2 merged, part 3 became CRISPR 2.)
