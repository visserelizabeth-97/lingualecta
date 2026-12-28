# Tools

They need only a Mac: nothing to install.

- `python3 tools/check.py`: tests all courses (add a folder name for one course). Every option is at the top of the file.
- `python3 tools/preview.py app pasta=all`: makes a page to look at, with a made-up learner. `--old origin/main` makes the same page of the live version.
- `bash tools/photos.sh images/new.jpg`: makes a small copy of a new photo, always with an even width and height (Chrome shows an odd size as an empty box; `check.py` finds those).
- `bash tools/small.sh`: makes the light copies in `images/small/` for the small cards on Home, Library and topic pages.
- `lib/`: a small pretend browser (`dom.js`) and the scripts that `check.py` runs in it.
