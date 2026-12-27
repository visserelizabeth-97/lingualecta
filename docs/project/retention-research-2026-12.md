# LinguaLecta retention research and plan (12 Dec 2026)

Full report, with copy-paste implementation prompts: https://claude.ai/artifact/RvG8h2pHwMh35tT6y5ch7J

## Decision
Build the daily habit loop first, prove people return, then add courses. Pause new courses until Day-7 data exists (~a dozen playable courses already).

## Phase 0: quick wins (no backend), in order, each with a prompt in the report
1. Honest scoring (skipped exercises currently save as 100%)
2. Progress that moves (home shows A1 · 0% after a full module)
3. Today card + one-tap Continue
4. Forgiving streak (freezes) + separate daily goal
5. "7 giorni di scoperte" first-week challenge
6. End-of-lesson recap + next-chapter teaser
7. Gallery cleanup + Follow/Vote (Places & Travel has no playable course)
8. Learner-friendly Sign in + progress backup (remove Supabase developer note)
9. Installable web app (manifest + service worker)
10. GoatCounter analytics
11. Today's Discovery (daily 2-min mini-story; reuses insult-of-the-day rotation)

## Later phases
1. Daily ritual: 30 discoveries, session lengths 2/5/15, fox personality, split the 4.3 MB page, short onboarding; start a 4-week beta with 30–50 learners
2. Accounts + reminders: Supabase sync, 1 opt-in reminder (needs a scheduled function; iOS needs Home Screen install), weekly email
3. Emotional investment: Atlas sets, explorer ranks, question-style chapter titles + cliffhangers, Sunday quiz, recommended path
4. Scale: new courses on a Friday rhythm guided by votes, friend streak, native wrapper, more languages, paid plan

Main metric: learners doing real learning on 3+ days a week. Avoid: hearts, gems, competitive leaderboards, locked chapters, guilt-tripping.

## Second report (pasted, 12 Dec) – overlap
Agrees on nearly everything. New from it: Today's Discovery, three loops (curiosity/mastery/collection), session lengths, Sunday quiz, recommended path, beta plan. Unverified claim: "43M Duolingo users on 7+ day streaks end 2025" (not in Q4 2025 letter).

## Third report: unlockables ideas (pasted, 12 Dec) + My Atlas review
- Agree: rewards = real content earned by learning, no currency/random rewards; preview the next reward; sets with counts; fox outfits tied to finished courses.
- Already built (per app code): corkboard collection with red thread (= cabinet of curiosities), cookbook, bookshelf, dragon specimen, Mondo build-a-world adventure, Leonardo + Cleopatra mysteries (= secret adventures).
- Push back: its top picks are the most expensive builds (miniature worlds, 9-room house, meta-mystery); conflicts with "habit loop first". Unlock bonus content only, never learning.
- My Atlas today: tabs "My Collection" (corkboard; new learner sees only cookbook + bookshelf) and "My Stories" (course progress). Lesson-end fact is saved in English (factEn).
- Proposed My Atlas changes: move course progress out (Home/Today/Courses); show undiscovered finds as silhouettes with "finish X to find"; group into sets/drawers with counts + set reward; Italian-first finds with English on tap + linked words; Today's Discovery lands here.
- Rename (open decision): suggested "Le mie scoperte / My Discoveries" (matches Today's Discovery, 7 giorni di scoperte). UI strings only; keep atlas_items table. Avoid "gabinetto delle curiosità" (gabinetto = toilet). Keep "Atlas" only if it becomes a real map (finds already store place + era).
