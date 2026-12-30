# Tools

They need only a Mac: nothing to install.

- `python3 tools/check.py`: tests all courses (add a folder name for one course). Every option is at the top of the file.
- `python3 tools/answers.py`: tests that good answers count, typos are forgiven and other words are not.
- `python3 tools/mix.py`: tests the questions that combine words, phrases and grammar.
- `python3 tools/new.py`: an empty form for a new course: its folder, its scenes, its lines in the lists. What is still open is marked `___`.
- `python3 tools/needs.py`: what the courses still lack: common words in no lesson, formats, topics and places used least.
- `python3 tools/italian.py pizza`: a page with all Italian of a course and its English, for a native speaker.
- `python3 tools/preview.py app pasta=all know=60`: makes a page to look at, with a made-up learner (`know=60`: met 60 common words). The file has the name of the branch. `--old origin/main` makes the same page of the live version.
- `bash tools/photos.sh images/new.jpg`: makes a small copy of a new photo, always with an even width and height (Chrome shows an odd size as an empty box; `check.py` finds those).
- `bash tools/small.sh`: makes the light copies in `images/small/` for the small cards on Home, Library and topic pages.
- `lib/`: a small pretend browser (`dom.js`) and the scripts that `check.py` runs in it. `lib/mix.js` checks if the mix of exercises in a scene is good; for lessons that is `mixture` in `check.py`.
