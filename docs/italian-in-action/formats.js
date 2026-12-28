/* The exercise formats, and the miniscene: one exercise per screen, and the next one comes by itself. */

/* ---------- checking what somebody typed or said ---------- */
const nw = s => norm(String(s).replace(/['’]/g, "")).split(" ").filter(Boolean);
const lev = (a, b) => { let r = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { let p = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const k = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = k; } } return r[b.length]; };
/* one small typing slip in a long word is fine, but never in the ending: that is grammar */
const near = (a, b) => a === b || (b.length >= 6 && a.slice(-1) === b.slice(-1) && lev(a, b) <= 1);
/* which words of the answer are there, in the right order; x = how many words too many */
const hits = (v, it) => { const a = nw(v), T = it.split(" "), b = T.map(w => nw(w).join("")), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = near(a[i], b[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const h = Array(m).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (near(a[i], b[j])) { h[j] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  return { T, h, x: n - D[0][0], all: h.every(Boolean) }; };
const fits = (v, A) => A.some(it => { const r = hits(v, it); return r.all && !r.x; });
const said = (g, A) => A.some(it => score(g, it) >= .75);
/* the answer with the missing words left open */
const holes = (v, A) => { const r = A.map(it => hits(v, it)).sort((p, q) => q.h.filter(Boolean).length / q.h.length - p.h.filter(Boolean).length / p.h.length)[0];
  return `${r.all ? "One word too many:" : "Almost. What is missing?"} <b lang="it">${r.T.map((w, k) => r.h[k] ? esc(w) : `<i>${"_".repeat(Math.min(8, Math.max(3, w.length)))}</i>`).join(" ")}</b>`; };

/* ---------- the parts every format is made of ---------- */
const head = (p, t, old) => p.add(el(`<div class="xh"><b>${t}</b>${p.again ? "<span>Once more</span>" : old ? `<span>${old}</span>` : ""}</div>`));
const cue = (p, en) => p.add(el(`<p class="cue">${esc(en)}</p>`));
const good2 = async (p, it, en, who) => { const t = p.t; p.add(el(`<div class="gd"><b lang="it">${esc(it)}</b><span>${esc(en)}</span></div>`)); await speak(it, who); p.chk(t); };
/* the big sound button */
const sound = (p, it, who, slow) => { const n = p.add(el(`<div class="sndr"><button class="snd" aria-label="Listen">${ic(I.sound, 34)}</button>${slow ? '<button class="slw">Slower</button>' : ""}</div>`)), b = $(".snd", n);
  n.play = async s => { b.classList.add("speaking"); await speak(it, who, s); b.classList.remove("speaking"); }; b.onclick = () => n.play(); if (slow) $(".slw", n).onclick = () => n.play(1); if (p.live) n.play(); return n; };
const deaf = (p, fn) => { const b = p.add(el(`<button class="sbtn">I can't listen right now</button>`)); b.onclick = () => { fn(); b.remove(); }; return b; };
const FIELD = 'autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" lang="it"';

/* type the answer. Wrong: a hint, then the answer, and you write it yourself. That is why there is no "Continue" */
function typed(p, o) {
  const t = p.t, f = el(`<form class="tf"></form>`); if (o.lead) f.append(o.lead);
  const inp = o.lead ? $("input", o.lead) : f.appendChild(el(o.area ? `<textarea rows="2" ${FIELD} aria-label="Your answer"></textarea>` : `<input type="text" ${FIELD} aria-label="Your answer">`));
  const fb = f.appendChild(el('<div class="fb" role="status"></div>')), ck = f.appendChild(el(`<button class="next chk" type="submit">${o.label || "Check"}</button>`)), sh = f.appendChild(el('<button class="sbtn" type="button">Show the answer</button>'));
  o.into ? o.into.append(f) : p.add(f); if (p.live) setTimeout(() => inp.focus({ preventScroll: true }), 80);
  if (o.area) inp.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
  const ans = `The answer is <b lang="it">${esc(o.answer)}</b> Now you write it.`;
  return new Promise(res => { let first = true, n = 0;
    f.onsubmit = e => { e.preventDefault(); if (!p.ok(t) || !inp.value.trim()) return;
      if (o.check(inp.value)) { inp.disabled = true; inp.classList.remove("no"); inp.classList.add("ok"); fb.remove(); ck.remove(); sh.remove(); res(first); return; }
      first = false; n++; inp.classList.remove("no"); void inp.offsetWidth; inp.classList.add("no"); fb.innerHTML = n === 1 ? (o.hint ? o.hint(inp.value) : "Not yet. Try once more.") : ans; if (o.rule) fb.innerHTML += o.rule; p.down(); };
    sh.onclick = () => { if (!p.ok(t)) return; first = false; n = 2; fb.innerHTML = ans; sh.remove(); inp.focus({ preventScroll: true }); p.down(); }; });
}
/* say the answer, or type it. o.heard and o.wrote check, o.answer is shown when it does not work */
function sayOrType(p, o) {
  const t = p.t, d = p.add(el('<div class="sot"></div>')), type = r => { d.innerHTML = ""; return typed(p, { into: d, area: 1, check: o.wrote, hint: o.hint, answer: o.answer }).then(x => x && r); };
  return new Promise(res => { let first = true, n = 0; if (p.mute || root.classList.contains("nomic")) return type(true).then(res);
    const mic = d.appendChild(el(`<button class="mic" aria-label="Speak">${ic(I.mic, 32)}</button>`)), lab = d.appendChild(el('<p class="mn" role="status">Tap and say it</p>')), row = d.appendChild(el('<div class="lks"><button class="sbtn">I can\'t speak right now</button><button class="sbtn">Show the answer</button></div>')), [ty, sh] = $$("button", row);
    const show = () => { lab.innerHTML = `Say: <b lang="it">${esc(o.answer)}</b>`; };
    ty.onclick = () => { p.mute = true; type(first).then(res); }; sh.onclick = () => { first = false; show(); sh.remove(); };
    mic.onclick = async () => { if (!p.ok(t) || mic.classList.contains("rec")) return; mic.classList.add("rec"); lab.textContent = "Listening…"; const g = await hear(() => {}); mic.classList.remove("rec"); if (!p.ok(t) || !d.contains(mic)) return;
      if (g === null) return type(first).then(res); if (!g) { lab.textContent = "I heard nothing. Tap and try again."; return; }
      if (o.heard(g)) { d.innerHTML = ""; return res(first); }
      if (++n > 1) { first = false; show(); } else lab.textContent = "I didn't catch that. Say it once more."; }; });
}
const GAP = (a, b, w = 7) => el(`<p class="gap" lang="it">${a ? esc(a) + " " : ""}<input type="text" size="${w}" ${FIELD} aria-label="The missing word">${b ? (/^[.,!?]/.test(b) ? "" : " ") + esc(b) : ""}</p>`);

/* ---------- the formats ---------- */
const F = {
  match: pairs => async p => { head(p, "Hear a word. Tap what it means."); const N = pairs.map((_, i) => i);
    const g = p.add(el(`<div class="mt"><div>${shuffle(N).map(i => `<button class="ms" data-i="${i}" aria-label="Sound">${ic(I.sound, 24)}<span lang="it">${esc(pairs[i][0])}</span></button>`).join("")}</div><div>${shuffle(N).map(i => `<button class="mw" data-i="${i}">${esc(pairs[i][1])}</button>`).join("")}</div></div>`)), S = $$(".ms", g);
    let cur = null, first = true; const pick = b => { S.forEach(x => x.classList.remove("on")); cur = b; if (!b) return; b.classList.add("on"); speak(pairs[b.dataset.i][0]); }, next = () => pick(S.find(x => !x.disabled));
    const cb = deaf(p, () => g.classList.add("txt")); S.forEach(b => b.onclick = () => pick(b)); if (p.live) next();
    await new Promise(res => $$(".mw", g).forEach(b => b.onclick = () => { if (!cur) return next();
      if (b.dataset.i === cur.dataset.i) { [b, cur].forEach(x => { x.classList.remove("on"); x.classList.add("ok"); x.disabled = true; }); cur = null; if (S.every(x => x.disabled)) res(); else setTimeout(next, 380); }
      else { first = false; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 800); speak(pairs[cur.dataset.i][0]); } })); cb.remove(); return first; },

  order: (it, en, traps, old, re) => async p => { const t = p.t; head(p, "Tap the words in the right order.", old); cue(p, en);
    const W = it.split(" "), all = [...W, ...traps], L = p.add(el('<div class="lineb" aria-label="Your sentence"></div>')), C = p.add(el(`<div class="chips">${shuffle(all.map((_, i) => i)).map(k => `<button data-k="${k}" lang="it">${esc(all[k])}</button>`).join("")}</div>`)), h = p.add(el('<div class="fb" role="status"></div>')); let o = [], first = true, n = 0, busy = false;
    await new Promise(res => { const draw = () => { L.innerHTML = ""; o.forEach(k => { const b = el(`<button lang="it">${esc(all[k])}</button>`); b.onclick = () => { if (busy) return; o = o.filter(x => x !== k); draw(); }; L.append(b); }); $$("button", C).forEach(c => { const u = o.includes(+c.dataset.k); c.disabled = u; c.classList.toggle("used", u); }); };
      $$("button", C).forEach(c => c.onclick = () => { if (busy || !p.ok(t)) return; o.push(+c.dataset.k); speak(all[+c.dataset.k]); draw(); if (o.length < W.length) return;
        const k = o.findIndex((x, i) => all[x] !== W[i]); if (k < 0) return res();
        busy = true; first = false; n++; $$("button", L).slice(k).forEach(b => b.classList.add("no")); setTimeout(() => { busy = false; o = o.slice(0, k); draw(); h.innerHTML = n > 1 ? `The answer is <b lang="it">${esc(it)}</b> Now you build it.` : "The start is right. Look again at the rest."; if (!k && n < 2) h.textContent = "Not yet. How does it start?"; }, 850); }); });
    C.remove(); h.remove(); L.remove(); if (!re) await good2(p, it, en); else { p.me(it, en); await speak(it); p.chk(t); await p.them(re[0], re[1], re[2]); } return first; },

  gap: (a, w, b, en, o = {}) => async p => { head(p, "Write the missing word.", o.old); const s = [a, w].filter(Boolean).join(" ") + (b ? (/^[.,!?]/.test(b) ? "" : " ") + b : "");
    const W = [w, ...(o.alts || [])], box = el(o.who ? `<div class="th wide">${av(o.who)}<div class="bub"><span class="nm">${P[o.who].n}</span></div></div>` : `<div></div>`); (o.who ? $(".bub", box) : box).append(GAP(a, b, w.length + 1), el(`<p class="cu2">${esc(en)}</p>`));
    const r = await typed(p, { lead: box, answer: w, check: v => W.some(x => near(nw(v).join(""), nw(x).join(""))), hint: () => `Not yet. It starts with <b class="in" lang="it">${esc(w.slice(0, 2))}</b>` }); await speak(s, o.who); return r; },

  choose: (it, en, opts, who) => async p => { const t = p.t; head(p, "Which sentence do you hear?"); const s = sound(p, it, who), g = p.add(el(`<div class="chs">${opts.map(x => `<button lang="it">${esc(x)}</button>`).join("")}</div>`)); let first = true;
    await new Promise(res => $$("button", g).forEach((b, i) => b.onclick = () => { if (!p.ok(t)) return; if (opts[i] === it) { $$("button", g).forEach(x => x.onclick = null); b.classList.add("ok"); res(); } else { first = false; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 900); s.play(1); } })); s.remove(); await good2(p, it, en, who); return first; },

  fix: (it, bad, right, en) => async p => { const t = p.t, T = it.split(" "); head(p, "One word is wrong. Tap it."); const g = p.add(el(`<p class="gap toks" lang="it">${T.map(w => `<button>${esc(w)}</button>`).join(" ")}</p>`)), c = cue(p, en); let first = true;
    await new Promise(res => $$("button", g).forEach((b, i) => b.onclick = () => { if (!p.ok(t)) return; if (i === bad) res(); else { first = false; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 800); } })); g.remove(); c.remove();
    const end = (T[bad].match(/[.,!?]+$/) || [""])[0], box = el("<div></div>"); box.append(GAP(T.slice(0, bad).join(" "), (end + " " + T.slice(bad + 1).join(" ")).trim(), right.length + 1), el(`<p class="cu2">${esc(en)}</p>`)); $(".xh b", p.box).textContent = "Now write it right.";
    const r = await typed(p, { lead: box, answer: right, check: v => nw(v).join("") === nw(right).join("") }); await speak([...T.slice(0, bad), right + end, ...T.slice(bad + 1)].join(" ")); return r && first; },

  repeat: (it, en, who) => async p => { const t = p.t; head(p, "Listen. Then say it without the text."); const n = p.add(el(`<div class="rep"><p class="gap" lang="it">${esc(it)}</p><p class="cu2">${esc(en)}</p></div>`)), s = sound(p, it, who, 1);
    const hide = () => n.classList.add("gone"); if (p.live) { await wait(1600 + it.length * 60); p.chk(t); } hide();
    const r = await sayOrType(p, { answer: it, heard: g => said(g, [it]), wrote: v => fits(v, [it]), hint: v => holes(v, [it]) }); n.classList.remove("gone"); s.remove(); await speak(it, who); return r; },

  dict: (it, en, who, old) => async p => { head(p, "Write what you hear.", old); const s = sound(p, it, who, 1);
    const r = await typed(p, { area: 1, answer: it, check: v => fits(v, [it]), hint: v => holes(v, [it]) }); s.remove(); $(".tf", p.box).remove(); await good2(p, it, en, who); return r; },

  say: (en, it, o = {}) => async p => { const A = [it, ...(o.alts || [])]; head(p, "Say it in Italian.", o.old); cue(p, en);
    const r = await sayOrType(p, { answer: it, heard: g => said(g, A), wrote: v => fits(v, A), hint: v => holes(v, A) }); $$(".sot", p.box).forEach(x => x.remove()); p.me(it); await speak(it); if (o.re) { const t = p.t; p.chk(t); await p.them(o.who, o.re[0], o.re[1]); } return r; },

  /* o.has = what must be in the answer; the rest is free */
  answer: (who, q, qEn, o) => async p => { const t = p.t; head(p, o.title || "Listen and answer.", o.old); p.them(who, q, qEn, { hidden: 1 }).catch(() => {}); const n = p.last; if (o.cue) p.add(el(`<div class="card2">${o.cue}</div>`));
    const okk = v => o.has.every(r => r.test(norm(v))), r = await sayOrType(p, { answer: o.it, heard: okk, wrote: okk, hint: () => o.help || "Not yet. Listen once more." }); n.show(); $$(".sot,.card2", p.box).forEach(x => x.remove());
    p.me(o.it, o.en); await speak(o.it); p.chk(t); if (o.re) await p.them(who, o.re[0], o.re[1]); return r; },

  price: (it, en, num, who, old) => async p => { head(p, "Listen. How much is it?", old); const s = sound(p, it, who, 1), box = el(`<div><p class="gap prc"><input type="text" inputmode="decimal" size="6" autocomplete="off" aria-label="The price"> €</p></div>`), show = String(num.toFixed(2)).replace(".", ",");
    const r = await typed(p, { lead: box, answer: show, check: v => Math.abs(parseFloat(v.replace(",", ".").replace(/[^0-9.]/g, "")) - num) < .001, hint: () => "Not that one. Listen again, slower." }); s.remove(); await good2(p, it, en, who); return r; },

  msg: (who, q, qEn, ticks, it, en, re) => async p => { const t = p.t; head(p, "Write back."); p.them(who, q, qEn).catch(() => {});
    const L = p.add(el(`<ul class="tks">${ticks.map(x => `<li>${x[0]}</li>`).join("")}</ul>`)), li = $$("li", L), test = v => ticks.map((x, i) => { const y = x[1].test(norm(v)); li[i].classList.toggle("on", y); return y; }).every(Boolean);
    const w = typed(p, { area: 1, label: "Send", answer: it, check: test, hint: () => "Not everything is ticked yet." }), a = $("textarea", p.box); a.oninput = () => test(a.value); const r = await w; const v = a.value.trim(); $(".tf", p.box).remove(); L.remove(); p.add(el(`<div class="me" lang="it">${esc(v)}</div>`)); await wait(500); p.chk(t); await p.them(who, re[0], re[1]); return r; },

  /* the fox wants something: here sits the grammar step of this learner */
  gram: g => async p => { const t = p.t; head(p, "The fox wants something. Write the missing word."); p.them("volpe", g.f[0], g.f[1]).catch(() => {}); const [a, w, b] = g.gap, s = [a, w].filter(Boolean).join(" ") + (/^[.,!?]/.test(b) ? "" : " ") + b, box = el("<div></div>"); box.append(GAP(a, b, w.length + 1), el(`<p class="cu2">${esc(g.en)}</p>`));
    const r = await typed(p, { lead: box, answer: w, check: v => [w, ...(g.alts || [])].some(x => nw(v).join("") === nw(x).join("")), hint: () => "", rule: `<div class="spot"><b>Grammar Spotlight: Refresher</b>${g.r}</div>` }); $(".tf", p.box).remove(); p.me(s, g.en); await speak(s); p.chk(t); await p.them(g.who, g.re[0], g.re[1]); return r; }
};

/* ---------- the miniscene: one exercise per screen ---------- */
class Mini extends Phone {
  idle() { if (!this.woke) { this.woke = 1; this.r.addEventListener("click", () => { if (ACTIVE !== this && !this.over) this.take(); }, true); } this.over = false; this.stopAll(); if (this.sc.start) { this.r.classList.add("startp"); this.sc.start(this); } else this.loop(); }
  stopAll() { this.t = ++this.tok; this.again = false; this.mute = false; this.r.classList.add("mini"); this.r.classList.remove("startp"); this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.bar(0); this.card = this.talk; }
  play() { this.take(); this.over = false; this.stopAll(); return this.loop(); }
  /* the answers come right under the question */
  place() { const d = el('<div class="dock inl"></div>'); this.card.append(d); return d; }
  screen() { this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.card = this.talk.appendChild(el('<div class="mx"></div>')); return this.card; }
  async loop() {
    const t = this.t, L = this.sc.steps, miss = []; let done = 0;
    try { for (let i = 0; i < L.length; i++) { this.bar(done / L.length); this.screen(); if (!i && this.sc.from) this.card.append(el(this.sc.from)); this.wrong = false; if (await L[i](this) === false || this.wrong) miss.push(L[i]); else done++; this.chk(t); if (L.length > 1) { this.bar(done / L.length); await wait(800); this.chk(t); } }
      if (L.length > 1) { this.again = true; for (let i = 0; i < miss.length; i++) { this.screen(); await miss[i](this); this.chk(t); this.bar(++done / L.length); await wait(800); this.chk(t); } this.again = false; }
      this.bar(1); if (this.sc.end) { this.screen(); this.sc.end(this); } ACTIVE = null; this.over = true; if (this.sc.won) this.btn("Done", this.sc.won); else this.btn("Play again", () => this.sc.start ? this.idle() : this.play(), "gh");
    } catch (e) { if (e !== "stop") throw e; }
  }
}

/* ---------- the example: after lesson 3 of the pizza course ---------- */
const FOXQ = "Ready to use the Italian you learned in this lesson in action?";
const foxCard = (t, s) => `<div class="end"><div class="scn foxa"><div class="fxq"><img src="fox.svg" alt=""><div class="bub">${FOXQ}</div></div><h4 lang="it">${t}</h4><p class="sm">${s}</p><button class="vb">Yes, let's go!</button><button class="vb gh">No, thanks →</button></div></div>`;
const GPICC = 5; /* the step "Describing words" */
const MINI = {
  img: "fox.svg", place: "",
  start: p => { const n = el(foxCard("Verde, bianco, rosso", "About 3 min")); p.talk.append(n); const [y, x] = $$("button", n); y.onclick = () => p.play(); x.onclick = () => { x.textContent = "Goes to the next lesson →"; setTimeout(() => x.textContent = "No, thanks →", 1700); }; },
  steps: [
    F.match([["la regina", "the queen"], ["la bandiera", "the flag"], ["il re", "the king"], ["il basilico", "basil"], ["il pomodoro", "the tomato"]]),
    F.answer("cameriere", "Buonasera! Che pizza prendi?", "Good evening! Which pizza will you have?", { cue: "You want a Margherita.", it: "Prendo una Margherita, per favore.", en: "I'll have a Margherita, please.", has: [/margherita/], help: "Say the name of the pizza too.", re: ["Ah, la pizza della regina!", "Ah, the queen's pizza!"] }),
    /* a word that you type in "Write the missing word" has been in two exercises before: la bandiera in the first one and here */
    F.repeat("La bandiera è verde, bianca e rossa.", "The flag is green, white and red.", "giulia"),
    p => F.gram(G[GPICC])(p),
    F.gap("Guarda! La pizza ha i colori della", "bandiera", "!", "Look! The pizza has the colours of the flag!", { who: "giulia" }),
    F.say("A little more basil, please.", "Ancora un po' di basilico, per favore.", { alts: ["Un altro po' di basilico, per favore."], who: "cameriere", re: ["Subito!", "Right away!"] }),
    F.price("Sono tredici euro e cinquanta.", "That's thirteen euros fifty.", 13.5, "cameriere"),
    F.order("Dov'è il mio portafoglio?", "Where is my wallet?", ["la", "mia", "sono"], "From lesson 1", ["volpe", "Eccolo! È qui da me.", "Here it is! I have it."])
  ],
  end: p => { confetti(p); p.add(el(`<div class="mend"><img src="fox.svg" alt=""><h4 lang="it">Ben fatto!</h4><p>The fox had your wallet all evening.</p><div class="pbox"><small>Save a phrase</small>${["Ancora un po' di basilico, per favore.", "Dov'è il mio portafoglio?"].map(x => pline(x, PHR[x])).join("")}</div><div class="card2"><small>Back from earlier lessons</small>il pomodoro, il portafoglio</div></div>`)); }
};

/* the message to a friend, also used in the big scene */
const FMSG = F.msg("luca", "Ciao! Dove sei? Io ho fame!", "Hi! Where are you? I'm hungry!", [["Say you're in a pizzeria", /pizzeria/], ["Ask him to come too", /\bvieni|vuoi venire|ti aspett|raggiung|perche non vien/]], "Sono in pizzeria. Vieni anche tu!", "I'm in a pizzeria. Come too!", ["Arrivo!", "I'm on my way!"]);
