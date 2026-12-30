/* A robot that answers any exercise of lessons/shared/ll-ex.js, for scenes.js and play.js. It knows the item, so it can be right or wrong on purpose (one in four).
   ROBOT(rnd, say) gives a function: call it with the open exercise (what LLEx.open gives back) until x.over. say = tell a problem. A new exercise that is not a choice, typing or building? One line in ACT and KIND. */
var ROBOT = function (rnd, say) {
var qa = (s, r) => [...(r || document).querySelectorAll(s)], q = (s, r) => qa(s, r)[0], fire = (b, t) => { __fire(b, t || "click"); drainMicrotasks(); }, tick = ms => { for (var i = 0; i < ms; i += 40) { __advance(40); drainMicrotasks(); } }, wrong = () => rnd(4) === 0;
function type(x, v) { var f = q("form", x.box); if (!f) return; q(".x-in", f).value = v; fire(f, "submit"); }
var ACT = {
  build(x, it) { var T = it.need || it.target.split(/\s+/), bs = qa(".x-bank button", x.box), o = wrong() ? bs.slice().reverse() : T.map(t => bs.find((b, k) => !b.__u && it.tiles[k] === t && (b.__u = 1))); bs.forEach(b => { b.__u = 0; }); o.slice(0, T.length).forEach(b => b && fire(b)); },
  type(x, it) { var v = it.fmt === "detta" ? it.line : it.fmt === "prezzo" ? String(it.num) : it.example || it.write || it.answer; if (wrong()) { type(x, "xyz"); tick(60); if (x.over) return; if (wrong()) { type(x, "xyz"); return; } } type(x, v); tick(40); if (!x.over && !(it.write && !q("form", x.box))) say("its own answer is not accepted: " + v + " (" + it.fmt + ")"); else if (!x.result.ok) say("its own answer is wrong: " + v); },
  choose(x, it) { var bs = qa(".x-o", x.box), L = it.options.map(o => o.t || o), k = L.indexOf(it.answer); if (k < 0) say("no right answer: " + it.fmt + " " + L); fire((wrong() ? bs[rnd(bs.length)] : bs.find(b => b.textContent === L[k])) || bs[0]); },
  match(x) { var bs = qa(".x-m .x-o", x.box).filter(b => !b.disabled); if (bs.length) { fire(bs[rnd(bs.length)]); } },
  any(x) { var bs = qa("button", x.box).filter(b => !b.disabled && !b.classList.contains("x-sm") && !b.classList.contains("x-big") && !b.classList.contains("x-slow") && !b.classList.contains("x-sb")); if (bs.length) fire(bs[rnd(bs.length)]); },
  several(x, it) { var on = b => b.getAttribute("aria-pressed") === "true", bs = qa(".x-g button", x.box); bs.forEach((b, i) => { if (!!it.things[i][1] !== on(b) && !wrong()) fire(b); }); fire(q(".x-chk", x.box)); }
};
var KIND = { ordina: "build", componi: "build", abbina: "match", suoni: "match", figure: "match", lista: "several" };
return x => { var it = x.it, k = KIND[it.fmt]; if (!k && it.fmt === "rispondi" && q(".x-form .x-o", x.box) && it.options) k = "choose"; if (!k) k = q("form", x.box) ? "type" : it.options ? "choose" : "any"; ACT[k](x, it); };
};
