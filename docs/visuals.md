# The visuals of a lesson: all of them, and when to use which

**The rule (user, 30 December 2026): before you write a lesson, go through this whole list and see if any of them fits the story.** Every lesson, every time, also when you rebuild an old one. A visual that fits goes in; none is forced in.

**Read more: in at least 1 lesson of every course, and in at most half of its lessons.** `python3 tools/check.py` gives an error when a course has too few or too many. One exception, asked for by the user: Ice Age animals has it in 3 of its 4 lessons.

The options the user chose from are in `design/lesson-visuals/` (open `index.html`). Code: `lessons/shared/ll-visuals.js` (the fields of each one stand above it), look: `ll-visuals.css`, maps: `ll-maps.js`. All courses share them, so never build a second map, timeline or quote in a course.

## How to choose

For each lesson, ask these questions of the story:

| Does the story have… | Visual | In code | Used in |
|---|---|---|---|
| words that somebody really said or wrote, one strong sentence | **Portrait quote, medallion** | `quote`, `look:"medallion"` | dna/elica |
| the same, but it sounds like talking or a letter | **Portrait quote, speaking** | `quote`, `look:"speaking"` | pompei/vesuvio |
| an old and a new picture from the same place, same view | **Then and now, drag** | `compare` | pompei/scavi |
| an old and a new picture whose views do not match | **Then and now, two prints** | `prints` | pompei/calchi |
| an old photo, print or document to look at | **From the archives, on the desk** | `desk` | pasta/napoli |
| old writing that you can read (a wall, a letter, a menu) | **From the archives, read the original** | `original` | pompei/muri |
| an animal or thing of up to about 5 metres | **Scale, next to you** | `nextto` | animali-era-glaciale/mammut |
| something very high or deep | **Scale, how high?** | `high` | pompei/vesuvio |
| something very long | **Scale, how many fit?** | `fit` | marchi/cinquecento |
| places that matter, or where something lived | **Map** (with `tour`: a town at a time) | `map` | marchi/nutella, animali-era-glaciale |
| a trip of one person or thing, stop by stop | **Living map, the journey** | `journey` | pasta/marcopolo |
| something that spreads over the world in time | **Living map, the spread** | `spread` | pizza/pomodoro, pizza/margherita |
| 3 to 8 dates | **Timeline** | `time` | pasta/marcopolo, marchi/occhiali, crispr/piatto, animali-era-glaciale/mammut |
| one thing that changes shape through time | **Stages, the parade** | `stages`, `look:"parade"` | marchi/olivetti |
| periods that were very different in length | **Stages, how long?** | `stages`, `look:"long"` | pompei/scavi |
| a person who deserves more than one sentence | **Meet: …** | `meet` | pizza/portafoglio, pompei/calchi |
| a surprising side story that would slow the lesson down | **Read more** | `more` | one lesson or more per course |

## How to write them

- **At most two of these in a lesson, besides Read more**, and not next to each other. A visual replaces a photo or a paragraph; it does not come on top of everything.
- Italian as in the story: A1 to A2, short, mostly present tense, English only after a tap on EN. Every word can be tapped, so it needs a meaning in `ll-words.js`.
- No text that explains a button.
- **Quotes:** only words that were really said or written, checked in two sources, with the place (a letter, a speech). The face is really that person; no known portrait: a drawing of what the words were written on (`art`). Translated words are a faithful translation. No quote you can prove: no quote.
- **Then and now:** drag only when the two views really match; otherwise the two prints.
- **Read the original:** the photo must show exactly those words. The fox does not repeat the translation.
- **Scale:** really drawn to scale. Never give the answer to a question that still comes.
- **Maps:** the light paper look, for every map. The sentence "Mappa approssimativa" stays when a route or an area is not exact.
- **How many fit, the journey and a map with `tour` are worked by the big button** (`label`, in English: "Add a car"), so they stand alone in their step, with at most a label or title above.
- **How long?** `n` is the real number of years, also for today ("Più di 270 anni").
- **Meet:** the name, and one text of about 35 words. No list, no icons.
- **Read more:** 80 to 110 Italian words in 2 or 3 paragraphs; the title in English, one that makes you curious. The photo grows when it opens. The lesson is complete without it, and no question asks about it. Never two visuals that fold open in the same step.
- Portraits, old prints and photos: free licences only, credit in `PHOTOS`. The credit appears by itself.

## Drawings: the standard

(User, 31 Dec 2026: more detail, higher quality, and replace older drawings that are less good.) For every drawing: lessons, exercises, the last picture of a scene. The learner should want to look at it a second longer.

**Always**
- **One light, from the top left.** Every material has at least 3 tones: light, normal, dark. Glass, metal and fruit also get a small bright spot.
- **It stands somewhere.** A soft shadow under everything that stands; nothing floats.
- **The real shape.** Look at a photo first, and count: legs, wheels, fingers, columns. No bare circles, rectangles or flat ovals for something that has a shape.
- **Two or three details that belong to this thing**: the holes of a salt shaker, the valve of a moka, the cuts in a loaf. Not decoration.
- The same soft colours as the rest of the site. Outlines thin and in a darker tone of the thing itself, never black.
- **Clear at its real size.** Look at it at 375 px. What becomes a grey smudge goes out.

**Small drawing for an exercise** (`ING` in `ll-pics.js`, 80 x 60)
- You know what it is in one second, and it can only be that one word. It fills most of the frame. No text.
- It has to look different from the others of its kind (glass and water, bread and cake): put them next to each other.

**Last picture of a big scene** (`last`, 400 x 270)
- Three layers: far (sky, hills), the place, and close by (you, grass, an object). Light that fits the hour of the story.
- The place of the story is recognisable, with something in it that happened to you (the tomatoes, the plates, the Vespa).
- Use the kit in `scenes/play.js`: `SKY`, `CLOUD`, `CYPRESS`, `TREE`, `GRASS`, `SHADOW`, `WALKER`. Each place gets its own light and its own composition.
- `WALKER` is seen from behind, so the text and the description say that you look back at the place.

Drawings of finds: the skill `new-reward`. The fox and the reward animals are made by the user: never redraw them. Diagrams may stay simple, but neat. You see an old drawing that does not reach this? Redraw it, and delete the old one.
