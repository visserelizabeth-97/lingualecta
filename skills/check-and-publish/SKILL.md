---
name: check-and-publish
description: Test LinguaLecta and put it live - play all lessons, compare the old and new app for the same learner, commit, and push and merge when the user asks. Use before saying a change is done, and when the user says "make it live", "push it", "publish" or asks whether something is live.
---

# Check

1. `python3 tools/check.py` (all courses, a minute; one course: add its folder). It starts the app itself and opens every page as three learners, and checks the code, the course list, the photos and drawings, the question rules and the mix of exercises (learning and fun, not too hard too early, no answer that gives itself away), plays every lesson four times, opens every chest, plays every scene of Italian in Action, tests the shared memory with a made-up calendar, plays rounds of Practise, asks every question of the word spots, and counts whether the words of a new course come back often enough. **0 errors.** Notes: fix them in what you made; leave them in old courses unless asked, but mention new ones.
2. Look at it. `python3 tools/preview.py app pasta=all pizza=2 know=60` makes `_preview_<branch>_app.html` (`know=60`: a learner who met 60 common words, in all stages); open it with the browser pane at 375 px (`file://` + full path). `__go("/atlas")` opens a page. `python3 tools/preview.py scenes pizza=2` makes the Italian in Action page. Read the console: no errors.
3. Did you touch `app/` or `lessons/shared/`? Make the same learner in the live version: add `--old origin/main`. Compare Home, the topic pages, every collection and the number of finished courses. Every difference has to be one you wanted. Do it for a new learner and one halfway.
4. Clean up: delete the preview pages you made (they carry the name of your branch; another chat may be using the others), close the browser tabs you opened, put the window size back.

If something fails, say what and show it. Do not say "done" about something you did not see working.

# Save

- On a branch from the newest `main`, never on `main`. A branch that was merged is finished: start a new one.
- Commit per piece. The message says what changes for the learner. Look at `git status` first: no preview pages, no private files.

# Make it live

**Only when the user asks.** "Looks good" is about the change, not about publishing: then ask, in one line.

1. Check again if anything changed since the last check.
2. Push the branch, open a pull request to `main`, merge it with a normal merge. No force push, no other branches, nothing deleted on GitHub.
   The user gave Claude access to push, pull, and make and merge pull requests with `gh` (28 December 2026). The sandbox blocks its sign-in, so run `git push`, `git pull` and `gh pr …` in the app's Terminal panel, and use that panel for nothing else. Push with `git -c http.postBuffer=20000000 push …`: without it GitHub answers 401 when there are new photos. If the panel is not there, give the user the command.
3. GitHub needs a minute or two. Then check the live site: open one changed file with `?v=<something new>` and see that it is the new version.
4. Tell the user: it is live, what they will see, and that a phone may need one refresh.
