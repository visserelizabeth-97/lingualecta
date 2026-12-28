# The main app

`index.html` in the main folder is only a small frame. The app itself is here. There is no build step: these files are what the site runs, so edit them directly.

| File | What is in it | When it loads |
|---|---|---|
| `app.css` | All styles of the main app | first |
| `catalog.js` | Planned and old courses. The courses in `lessons/` come from `lessons/shared/ll-courses.js` | first |
| `react.js` | React (not ours, do not edit) | first |
| `grammar.js` | Grammar steps and exercises | first |
| `pictures.js` | Drawings: icons, covers, badges, map scenes | first |
| `app.js` | All pages: Home, Library, Discoveries, Italian, and the reader for old courses | first |
| `dictionary.js` | The dictionary and the Pinocchio glossary | just after the first page, or when a page needs it |
| `practice.js` | Example sentences from the old courses, for practice questions | the same |
| `courses/<id>.js` | The lessons of one old course, in the old reader | when that course is opened |

New courses do not go in here: they have their own page in `lessons/` (see `lessons/README.md`). To list a new course in the app, add it to `lessons/shared/ll-courses.js`.

## Good to know

- The finds and fox looks of the courses in `lessons/` come from `lessons/shared/ll-courses.js` (finds) and `ll-finds.js` (looks).
- A locked find or look whose course does not exist yet says "placeholder". That word is `LLSOONTXT` in `app.js`. It goes away by itself when the course is added to `ll-courses.js`.
- The files share their names through one object, `LLAPP`. The first lines of `app.js` say what it takes from each file, and the last line of each file says what it gives.
- In `catalog.js`, a lesson with `"later": true` is only a short entry. Its text comes from `courses/<id>.js`.
- A page that needs a file that is not there yet is wrapped in `LLWait` in `app.js`. It shows "Loading…", and a "Try again" button if the file cannot be loaded.
- If you change a sentence in `courses/<id>.js`, change it in `practice.js` too.
- Deleted on 28 December 2026: the fantasy world and the nine other Adventures, and the old versions of CRISPR, Pompeii, pasta and the Ice Age. Their example sentences are still in `practice.js`, because grammar practice uses them. Old links open the new course: see `LLMOVED` in `app.js`.
- Old notes and the `patch_*.py` / `app_patch.py` scripts in `build/` were written for the old single `index.html`. They do not work on these files.
- Accounts (Supabase) were never switched on, so that code is gone. Progress is saved in the browser.
