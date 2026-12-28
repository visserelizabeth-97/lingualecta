# The main app

`index.html` in the main folder is only a small frame. The app itself is here. There is no build step: these files are what the site runs, so edit them directly.

| File | What is in it | When it loads |
|---|---|---|
| `app.css` | All styles of the main app | first |
| `catalog.js` | The planned courses ("coming soon"). The courses in `lessons/` come from `lessons/shared/ll-courses.js` | first |
| `react.js` | React (not ours, do not edit) | first |
| `grammar.js` | Grammar steps and exercises | first |
| `pictures.js` | Drawings: icons, covers, badges, map scenes | first |
| `app.js` | All pages: Home, Library, Discoveries, Italian, and the reader for the classics (Pinocchio) | first |
| `dictionary.js` | The dictionary and the Pinocchio glossary | just after the first page, or when a page needs it |
| `practice.js` | Example sentences for practice questions | the same |

New courses do not go in here: they have their own page in `lessons/` (see `lessons/README.md`). To list a new course in the app, add it to `lessons/shared/ll-courses.js`.

## Good to know

- Italian in Action has its own page, `scenes/`. The app only has the blue button on Home (`LAction`), the card on the Italian page (`LActionCard`) and the scenes in the Library search (`mI`). They read `lessons/shared/ll-scenes.js`.
- A streak freeze won with scenes comes on top of the two of the streak (`llStreakInfo`). An animal won with scenes does not use up a choice in Discoveries (`llAniOwn`).
- The finds and fox looks of the courses in `lessons/` come from `lessons/shared/ll-courses.js` (finds) and `ll-finds.js` (looks).
- A locked find or look whose course does not exist yet says "placeholder". That word is `LLSOONTXT` in `app.js`. It goes away by itself when the course is added to `ll-courses.js`.
- The files share their names through one object, `LLAPP`. The first lines of `app.js` say what it takes from each file, and the last line of each file says what it gives.
- The old courses and the old reader are gone (28 Dec 2026). A course is always a folder in `lessons/`.
- A page that needs a file that is not there yet is wrapped in `LLWait` in `app.js`. It shows "Loading…", and a "Try again" button if the file cannot be loaded.
- `practice.js` still has the example sentences of the deleted old courses, because grammar practice uses them.
- Old notes and the `patch_*.py` / `app_patch.py` scripts in `build/` were written for the old single `index.html`. They do not work on these files.
- Accounts (Supabase) were never switched on, so that code is gone. Progress is saved in the browser.
