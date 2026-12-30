/* Is the mix of exercises in a scene good? For tools/lib/scenes.js. The rules in words: docs/exercises.md, "How to choose".
   MIX(scene, big) gives a list of [problem]. An open step (PRACTISE, GRAMMAR, PHRASE) keeps itself to the rules when it is filled (fill() in scenes/play.js). */
var MIX = function (sc, big) {
  var out = [], say = x => out.push("mix: " + x), S = sc.steps, n = S.length, X = window.LLEx;
  var open = s => s.spot && !(s.spot === "p" && s.other), it = s => s.spot === "p" && s.other ? s.other : s, fmt = s => open(s) ? "" : it(s).fmt;
  var star = s => open(s) ? 0 : it(s).star || X.STAR[fmt(s)] || 2, typed = s => X.TYPES.includes(fmt(s)) && !(fmt(s) === "libero" && it(s).speak), ear = s => X.EARS.includes(fmt(s)) || !!it(s).hear, own = s => typed(s) || ["dillo", "libero"].includes(fmt(s));
  var PLAY = ["lista", "crea", "menu", "dichi", "sbaglia", "chi", "storia", "situa", "figure", "libero", "chat"], funny = s => PLAY.includes(fmt(s)) || (it(s).options || []).some(o => o && o.re);
  S.forEach((s, i) => { if (!open(s) && !X.FORM[fmt(s)]) say("unknown exercise in step " + (i + 1) + ": " + fmt(s)); });
  if (sc.steps.some((s, i) => typed(s) && i < Math.floor(n / 2))) say("typing in the first half (only in the second half)");
  S.forEach((s, i) => { if (i && star(s) === 3 && star(S[i - 1]) === 3) say("two exercises with three stars in a row: step " + i + " and " + (i + 1)); });
  if (!S.slice(-2).some(s => star(s) === 3 || open(s))) say("the last two steps have no exercise with three stars");
  if (star(S[0]) > (big ? 1 : 2)) say("the first exercise is too hard: " + fmt(S[0]));
  if (!S.some(ear)) say("nothing to listen to"); if (!S.some(own)) say("nothing to say or write yourself"); if (!S.some(funny)) say("nothing playful (a choice where people react, a list, a menu, whose is it …)");
  if (!S.some(s => it(s).re || (it(s).options || []).some(o => o && o.re))) say("nobody reacts to what you say (re)");
  var count = {}; S.map(fmt).filter(Boolean).forEach(f => count[f] = (count[f] || 0) + 1);
  if (!big) {
    if (n !== 6) say(n + " steps (a miniscene has 6: 4 of the story and 2 times PRACTISE)"); if (S.filter(s => s.spot === "any").length !== 2) say("a miniscene has 2 times PRACTISE");
    if (S.some((s, i) => i && s.spot && S[i - 1].spot)) say("two open steps next to each other"); if (S[0].spot) say("a miniscene starts with the story, not with PRACTISE");
    Object.keys(count).forEach(f => { if (count[f] > 1) say("the same exercise twice: " + f); });
  } else {
    if (n < 9 || n > 11) say(n + " steps (a big scene has 9 to 11)"); if (S.slice(0, 3).some(typed)) say("typing in the first three exercises");
    if (S.filter(own).length > 5) say("more than 5 exercises where you say or write something"); if (S.filter(s => star(s) === 3).length > 5) say("more than 5 exercises with three stars");
    if (!S.slice(Math.floor(n / 2)).some(s => star(s) === 1)) say("nothing easy in the second half (one exercise with one star)");
    if (S.filter(s => s.spot === "g").length !== 1 || S.filter(s => s.spot === "p").length !== 1) say("a big scene has 1 GRAMMAR and 1 PHRASE"); if (S.filter(s => s.spot === "p" && !s.other).length) say("PHRASE in a big scene needs an exercise for everybody else");
    if (S.some(s => s.spot === "any")) say("PRACTISE does not belong in a big scene");
    if (S.filter(s => ["abbina", "suoni", "tocca", "bene"].includes(fmt(s))).length > 2) say("more than 2 loose exercises (match, find the word, right form)"); if (S.filter(ear).length < 2) say("a big scene has at least 2 exercises to listen to");
    if (Object.keys(count).length < 6) say("only " + Object.keys(count).length + " different exercises (6 at least)"); Object.keys(count).forEach(f => { if (count[f] > 3) say(f + " is used " + count[f] + " times (3 at most)"); });
  }
  /* an answer that gives itself away */
  S.map(it).forEach((x, i) => { if (!x || !x.options) return; var T = x.options.map(o => o.t || o); if (T.length < 3 && x.fmt !== "bene") say("step " + (i + 1) + ": fewer than 3 answers"); var L = T.map(t => t.length); if (L[0] > 1.5 * Math.max(...L.slice(1)) && L[0] > 14) say("step " + (i + 1) + ": the right answer is much longer than the others: " + T[0]); });
  return out;
};
