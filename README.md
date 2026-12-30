# LinguaLecta

Static site: open `index.html` or serve this folder. Images live in `images/`.

Lessons: one folder per course in `lessons/`, with everything they have in common in `lessons/shared/`. See [lessons/README.md](lessons/README.md).

Main app (Home, Library, Discoveries, Italian): `index.html` is a small frame, the code is in `app/`. See [app/README.md](app/README.md).

## Design pages

- [Streak page, fox lines and prizes](https://claude.ai/artifact/4rF2TtW3Y3gTyMnUun7GEs): how all these screens look (private: sign in to Claude to see it). When each one appears: [the rules](docs/project/streak-and-popups-rules-2026-12.md).

## Photos

Most photos in `images/` are there twice: `photo.avif` (about half the size, this is what the pages use) and `photo.jpg` (for older phones, see `lessons/shared/ll-photos.js`). Keep both.

A new photo can simply be a `.jpg`, used by that name. To make a smaller copy on a Mac:

    sips -s format avif -s formatOptions 50 images/photo.jpg --out images/photo.avif

Then open the `.avif` in Chrome before using it. `sips` makes files Chrome cannot open for some large photos with an odd width or height (such as 1280 x 853). Cropping to an even size usually fixes that: add `-c 852 1280` (height, then width).
