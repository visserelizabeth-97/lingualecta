---
name: new-reward
description: Design and draw LinguaLecta rewards - the find in a course's treasure chest and the fox looks for sets of courses - and connect them. Use when the user wants a new discovery, find, reward, collectible, fox look or outfit, wants to change one, or when a new course needs its reward.
---

# Rewards

## The rules

- One find per course. Each finished lesson opens one lock; the last lock opens the chest.
- A fox look is for a whole set of courses (2 or more that belong together). Not every course needs one.
- A look or find without a course says "placeholder". Never name a course that does not exist.
- There are no real learners yet, so finds, looks and sets can be changed, renamed or deleted freely. Delete the old drawing and entry too.

## Choosing a find

Choose one great idea yourself and make it. Do not offer a list to choose from; the user will say if they want something else. A great find:

- is one thing you can recognise in a second, also small and in grey;
- comes from the best moment of the course, not from its title;
- has a fact that makes you want to tell somebody;
- is in another collection than the finds of the last courses.

Collections: `museum`, `cookbook`, `laboratorium`, `bestiary`, `madeinitaly`, `gallery`, `herbarium`, `halloffame`. No logos of brands.

## Drawing a find

`images/find-<id>.svg`, viewBox `0 0 400 400`, no background, no text, no outside files. Best examples: `find-vespa.svg` (small and clear), `find-fago.svg` (glow, light, material), `find-elmo.svg` (metal).

- It has to look like a treasure: one light source (top left), 3–5 tones per material with gradients, a bright edge, a few sharp highlights, a soft shadow or glow under it. Not a flat icon.
- The thing fills about 80% of the square and is centred. Strong outline shape; the details come after it.
- Rich colours that stand out on the gold card and on cream. `c` in the list is the glow colour of the card.
- Give every gradient `id` its own short prefix (`ph…`, `vs…`), otherwise drawings on one page take each other's colours.
- Under about 50 KB.
- The right number of legs, wheels, petals. Look at a real photo first.

## Connecting it

In the course's entry in `lessons/shared/ll-courses.js`:

```js
find:{ id:"fago", pool:"bestiary", item:"fago", c:"#7a56ea", it:"Il fago", en:"The phage", fact:"…", factEn:"…" }
```

`id` is the drawing, `item` its name in the collection (new and unique there), `fact` one A2 sentence. Small texts for some collections go in `more` (see the top of that file). Nothing else is needed: the app puts it in the collection.

## Drawing a fox look

- In `lessons/shared/ll-look.js`: `LOOKS["Name"] = { d, b, c, h }`: definitions, behind the fox, on the body, in front of the head. Start from `LOOKS["Chef"]` or `LOOKS["Scientist"]` for size and place.
- A whole outfit, not one hat: body, something on the head, one small detail that makes you smile. Face, eyes and white cheeks stay free; the ears stay visible.
- All animals wear the looks. Check the fox, the pug, the elephant and the dragon.
- Connect it in `SETS` in `lessons/shared/ll-finds.js`: `courses`, `thing` ("my chef's hat", for "Only 1 more lesson until my chef's hat!"), `cheer` (one short Italian line with its English, for the screen where the look appears) and `wear`. Is the name new? Then also in `LLLOOKS` in `app/app.js`.

A new animal: `GROUP` in `lessons/shared/ll-moments.js` and its drawing in `images/animals/`. Winning it is shown by the same screens as the others; make no pop-up of your own.

## Before you say it is done

1. Look at the drawing yourself: large, small, in grey as a locked one, and on the gold card. Improve it until it looks like a treasure. Show the result to the user when it is finished.
2. `python3 tools/check.py <course>`: this finishes the course and opens the chest.
3. `python3 tools/preview.py app <course>=all`: look at the collection, the opened card, and without `=all` at the locked place.
