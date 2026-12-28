/* The playable phones: voice, microphone, people, and every exercise. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const el = h => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const root = document.documentElement;

/* ---------- icons ---------- */
const ic = (d, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  ciak: '<path d="M4 10.5h16V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M4 10.5 3.2 7 18.8 3.4l.8 3.5z"/><path d="m8.2 5.9 2.3 3M13 4.8l2.3 3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  words: '<rect x="5" y="6" width="11" height="14" rx="2"/><path d="M8 3.500h9a2 2 0 0 1 2 2V17M8.500 11h4M8.500 14.500h4"/>',
  grammar: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M9 8.500h6M9 12h4"/>',
  phrases: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  review: '<path d="M20 12a8 8 0 1 1-2.300-5.600"/><path d="M20 4v5h-5"/>'
};
const PLAY = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor"/></svg>';

/* ---------- people (drawn, flat) ---------- */
const P = {
  cameriere: { n: "Il cameriere", s: "#e8b88f", h: "#2c211b", c: "#fff", x: '<path d="M33 63l7 4 7-4v9l-7-4-7 4z" fill="#2c211b"/><path d="M33.500 46q6.500-4 13 0-3 3-6.500 1.400-3.500 1.600-6.500-1.400z" fill="#2c211b"/>', v: [.82, .96] },
  venditore: { n: "Il venditore", s: "#dca578", h: "#3b2a20", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#f1ebe0"/><path d="M29 60q11 9 22 0l-3 8q-8 4-16 0z" fill="#c4412f"/>', v: [.72, 1.02] },
  nonna: { n: "La nonna", s: "#efc7a6", h: "#d6d2cd", c: "#a3477a", x: '<circle cx="40" cy="14" r="8" fill="#c9c4be"/><g fill="none" stroke="#6b4a2a" stroke-width="1.700"><circle cx="33.500" cy="39" r="5.400"/><circle cx="46.500" cy="39" r="5.400"/><path d="M38.900 39h2.200"/></g>', v: [1.18, .84] },
  giulia: { n: "Giulia", s: "#e9b994", h: "#5a3220", c: "#2f8060", long: 1, v: [1.2, .98] },
  anna: { n: "Anna", s: "#c98f66", h: "#241a17", c: "#d98a2b", long: 1, v: [1.28, .98] },
  luca: { n: "Luca", s: "#e3ae83", h: "#6a4325", c: "#3a6ea8", v: [.86, 1] },
  signora: { n: "Una signora", s: "#efc7a6", h: "#8b8178", c: "#3f6b8f", long: 1, v: [1.05, .95] },
  volpe: { n: "La volpe", fox: 1, v: [1.5, 1.04] },
  tu: { v: [1, .94] }
};
const av = k => { const p = P[k];
  if (p.fox) return `<span class="av" style="background:#fff3df"><img src="fox.svg" alt="" style="padding:3px"></span>`;
  return `<span class="av"><svg viewBox="0 0 80 80" aria-hidden="true">${p.long ? `<path d="M22 66q-4-46 18-46t18 46z" fill="${p.h}"/>` : ""}<path d="M10 82q1-23 30-23t30 23z" fill="${p.c}"/><path d="M34 50h12v11q-6 5-12 0z" fill="${p.s}"/><ellipse cx="40" cy="38" rx="15" ry="17" fill="${p.s}"/><path d="M24.500 36q-1-18 15.500-18t15.500 18q-4-9-11-10.500-12 1-20 10.500z" fill="${p.h}"/><circle cx="33.500" cy="39" r="1.900" fill="#2a1c14"/><circle cx="46.500" cy="39" r="1.900" fill="#2a1c14"/><path d="M35 ${k === "cameriere" ? 50 : 47.5}q5 4 10 0" fill="none" stroke="#8c4a35" stroke-width="1.900" stroke-linecap="round"/>${p.x || ""}</svg></span>`; };

/* ---------- voice ---------- */
const SS = window.speechSynthesis;
let itV = [], ACTIVE = null;
const loadV = () => { itV = SS ? SS.getVoices().filter(v => /^it/i.test(v.lang)) : []; if (itV.length) root.classList.remove("novoice"); };
if (SS) { loadV(); SS.onvoiceschanged = loadV; }
setTimeout(() => { if (!itV.length) root.classList.add("novoice"); }, 2500);
const good = () => itV.find(v => /premium|enhanced|natural|google/i.test(v.name)) || itV.find(v => /alice|federica|emma|elsa|luca/i.test(v.name)) || itV[0];
function speak(t, who = "tu", slow) {
  return new Promise(res => {
    let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
    if (!SS) { setTimeout(end, 500 + t.length * 55); return; }
    SS.cancel();
    const p = P[who] || P.tu, u = new SpeechSynthesisUtterance(t);
    u.lang = p.en ? "en-GB" : "it-IT"; if (!p.en && good()) u.voice = good();
    u.pitch = p.v[0]; u.rate = p.v[1] * (slow ? .62 : .93); u.onend = end; u.onerror = end;
    setTimeout(() => { try { SS.speak(u); } catch (e) { end(); } }, 90);
    setTimeout(end, 1800 + t.length * (slow ? 190 : 125));
  });
}

/* ---------- microphone ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const noMic = () => root.classList.add("nomic");
if (!SR) noMic();
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
let REC = null;
/* listens once; gives the words it heard, or null when the microphone cannot be used */
function hear(onPart) {
  return new Promise(res => {
    if (SS) SS.cancel(); try { REC && REC.abort(); } catch (e) {}
    const r = REC = new SR(); r.lang = "it-IT"; r.interimResults = true; r.maxAlternatives = 3; let got = "", dead = false;
    r.onresult = ev => { got = ""; for (const x of ev.results) for (const a of x) got += " " + a.transcript; onPart(norm(got)); };
    r.onerror = e => { if (/not-allowed|service|audio-capture|language/.test(e.error)) { dead = true; noMic(); } };
    r.onend = () => res(dead ? null : norm(got));
    try { r.start(); } catch (e) { noMic(); res(null); }
  });
}
const score = (got, it) => { const g = new Set(got.split(" ")), w = norm(it).split(" "); return w.filter(x => g.has(x)).length / w.length; };

/* ---------- phrases you can save ---------- */
const PHR = { "Una pizza a portafoglio, per favore.": "A folded pizza, please.", "Che buon profumo!": "What a good smell!", "No, siamo in due.": "No, there are two of us.", "Buonasera, vorrei prenotare un tavolo.": "Good evening, I'd like to book a table.", "No, una bottiglia d'acqua.": "No, one bottle of water.", "Che cosa c'è sulla pizza?": "What's on the pizza?", "Bene, grazie! E tu?": "Fine, thanks! And you?", "Ancora un po' di basilico, per favore.": "A little more basil, please.", "Dov'è il mio portafoglio?": "Where is my wallet?", "La volpe non mangia il formaggio.": "The fox doesn't eat cheese.", "Un tavolo vicino al forno, per favore.": "A table near the oven, please." };
const SAVED = new Set();
const psv = (it, long) => `<button class="psv${long ? " t" : ""}" data-p="${esc(it)}" aria-pressed="${SAVED.has(it)}" aria-label="Save this phrase"></button>`;
const pline = (it, en) => `<div class="pline"><span><b lang="it">${esc(it)}</b><span>${esc(en)}</span></span>${psv(it)}</div>`;
document.addEventListener("click", e => { const b = e.target.closest(".psv"); if (!b) return; e.stopPropagation(); const k = b.dataset.p; SAVED.has(k) ? SAVED.delete(k) : SAVED.add(k); $$(".psv").forEach(x => { if (x.dataset.p === k) x.setAttribute("aria-pressed", SAVED.has(k)); }); }, true);

/* ---------- one phone ---------- */
class Phone {
  constructor(box, scene) { this.sc = scene; this.en = false;
    this.r = el(`<div class="ph pp"><div class="top"><span class="x" aria-hidden="true">×</span><div class="bar"><i></i></div><button class="enb" aria-pressed="false" aria-label="Show the English">EN</button></div>
      <div class="pic"><img src="${scene.img}" alt="${esc(scene.alt || "")}" style="object-position:${scene.pos || "50% 50%"}"><span>${esc(scene.place)}</span></div><div class="talk" aria-live="polite"></div><div class="dock"></div></div>`);
    box.append(this.r); this.talk = $(".talk", this.r); this.dock = $(".dock", this.r); this.tok = 0;
    $(".enb", this.r).onclick = e => { this.en = !this.en; e.currentTarget.setAttribute("aria-pressed", this.en); this.r.classList.toggle("show-en", this.en); };
    this.idle(); }
  bar(p) { $(".bar i", this.r).style.width = Math.max(3, p * 100) + "%"; }
  idle() { this.tok++; this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.r.classList.remove("call"); this.r.classList.add("idle"); this.bar(0);
    const s = this.sc; if (s.intro) this.talk.append(el(`<div class="note">${s.intro}</div>`));
    this.btn("Azione!", () => this.play()); }
  /* stops when another phone starts, or this one starts again */
  take() { const o = ACTIVE; ACTIVE = this; if (o && o !== this) o.idle(); delete this.them; }
  ok(t) { return ACTIVE === this && this.tok === t; }
  /* false while a phone only shows its first exercise and waits for a tap */
  get live() { return ACTIVE === this; }
  async play() {
    this.take(); this.r.classList.remove("idle"); this.r.classList.toggle("nopic", !!this.sc.nopic); const t = ++this.tok; this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.bar(0);
    const L = this.sc.steps;
    try {
      for (let i = 0; i < L.length; i++) {
        this.t = t; this.bar((i + .3) / L.length); await L[i](this); this.chk(t); this.bar((i + 1) / L.length);
        if (i < L.length - 1) { await this.go("Continua"); this.talk.innerHTML = ""; }
      }
      ACTIVE = null; this.btn(this.sc.again || "Again", () => this.play(), "gh");
    } catch (e) { if (e !== "stop") throw e; }
  }
  chk(t) { if (!this.ok(t)) throw "stop"; }
  get box() { return this.card || this.talk; }
  /* where the answers stand: at the bottom, or in the story (lesson format) */
  place() { return this.dock; }
  add(n) { this.box.append(n); this.down(); return n; }
  down() { requestAnimationFrame(() => { this.talk.scrollTop = this.talk.scrollHeight; }); }
  btn(label, fn, cls = "") { this.dock.innerHTML = ""; const b = el(`<button class="next ${cls}">${label}</button>`); if (cls === "gh") b.style.cssText = "background:#fff;color:var(--v);border:1.5px solid var(--v)"; b.onclick = fn; this.dock.append(b); return b; }
  go(label) { const t = this.t; return new Promise((r, x) => this.btn(label, () => { this.dock.innerHTML = ""; this.ok(t) ? r() : x("stop"); })); }
  /* somebody speaks. hidden = only sound, the words can be shown */
  async them(who, it, en, o = {}) {
    const t = this.t, p = P[who], foxy = p.fox ? " fox" : "";
    const n = el(`<div class="th">${av(who)}<button class="bub${foxy}" aria-label="Hear it again"><span class="nm">${p.n}</span><span class="tx"></span></button></div>`), b = $(".bub", n), x = $(".tx", n);
    const wavy = `<span class="wave">${"<i></i>".repeat(18)}</span>`, full = `${esc(it)}<span class="en">${esc(en || "")}</span>`;
    x.innerHTML = o.hidden ? wavy : full; this.add(n);
    const talkit = async slow => { b.classList.add("speaking"); await speak(it, who, slow); b.classList.remove("speaking"); };
    let shown = !o.hidden; n.show = () => { if (!shown) { shown = true; x.innerHTML = full; if (n.sb) n.sb.remove(); this.down(); } };
    b.onclick = () => { if (shown && !p.en) b.classList.toggle("on"); talkit(o.hidden && !shown); };
    if (o.hidden) { n.sb = el(`<button class="sbtn">I can't listen right now</button>`); n.sb.onclick = () => { n.show(); }; this.add(n.sb); }
    this.last = n; if (this.live) { await talkit(); this.chk(t); } return n;
  }
  me(it, en) { return this.add(el(`<div class="me">${esc(it)}<span class="en" style="display:${this.en ? "block" : "none"};font-size:14px;color:var(--muted)">${esc(en || "")}</span>${PHR[it] ? psv(it, 1) : ""}</div>`)); }
  /* your turn: say one of the answers, or tap it. re = what the other person says back; no:true = that answer does not fit */
  async reply(opts, o = {}) {
    const t = this.t, d = this.place(); d.innerHTML = "";
    const say = !o.tap, bs = opts.map(q => el(`<button class="op"><span class="w">${esc(q.it)}</span><span class="en">${esc(q.en || "")}</span></button>`));
    bs.forEach(b => d.append(b));
    const mic = el(`<button class="mic" aria-label="Speak">${ic(I.mic, 30)}</button>`), mn = el(`<p class="mn"><span class="a">Say one of them, or tap it</span><span class="b">Tap your answer</span></p>`);
    if (say) { const ns = el('<button class="sbtn nsp">I can\'t speak right now</button>'), quiet = () => { mic.remove(); ns.remove(); mn.innerHTML = "Tap your answer"; }; d.append(mic, mn, ns); ns.onclick = () => { this.mute = true; quiet(); }; if (this.mute) quiet(); } if (o.extra) d.append(o.extra); this.down();
    for (;;) {
      const got = await new Promise(res => {
        bs.forEach((b, i) => b.onclick = () => res({ i, tap: 1 }));
        mic.onclick = async () => {
          mic.classList.add("rec"); $(".a", mn).textContent = "Listening…";
          const g = await hear(p => bs.forEach((b, i) => { $(".w", b).innerHTML = opts[i].it.split(" ").map(w => p.split(" ").includes(norm(w)) ? `<mark>${esc(w)}</mark>` : esc(w)).join(" "); }));
          mic.classList.remove("rec"); $(".a", mn).textContent = "Say one of them, or tap it"; if (g === null) return;
          const sc = opts.map(q => score(g, q.it)), m = Math.max(...sc), i = sc.indexOf(m);
          if (m >= .5 && sc.filter(x => x === m).length === 1) res({ i }); else $(".a", mn).textContent = g ? "I didn't catch that. Say it again?" : "I heard nothing. Try again, or tap.";
        };
      });
      this.chk(t); const q = opts[got.i], b = bs[got.i]; bs.forEach(x => { x.style.pointerEvents = "none"; });
      if (q.no) { this.wrong = true; b.classList.add("no"); b.disabled = true; if (got.tap) await speak(q.it, o.v); this.chk(t); if (q.re) await this.them(q.who || o.who, q.re, q.reEn, { hidden: o.hidden }); if (q.fix) this.add(q.fix()); if (d !== this.dock) { this.card.append(d); this.down(); } }
      else { b.classList.add("ok"); if (got.tap) await speak(q.it, o.v); else await wait(500); this.chk(t); d.innerHTML = ""; if (!o.quiet) this.me(q.it, q.en); if (q.re) await this.them(q.who || o.who, q.re, q.reEn, { hidden: o.hidden }); return q; }
      bs.forEach(x => { if (!x.disabled) x.style.pointerEvents = ""; });
    }
  }
  /* tap one of the things in the talk area until it is right */
  tap(list, isOk) { const t = this.t, w = new Promise((r, x) => list.forEach((b, i) => b.onclick = async () => {
    if (!this.ok(t)) return x("stop"); if (isOk(i)) { b.classList.add("ok"); list.forEach(y => { y.onclick = null; }); r(i); } else { this.wrong = true; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 1100); } })); w.catch(() => {}); return w; }
}

/* ---------- drawings ---------- */
const pizza = k => { const bits = k === "margherita" ? '<g fill="#fffdf4"><ellipse cx="36" cy="38" rx="9" ry="7"/><ellipse cx="62" cy="34" rx="8" ry="7"/><ellipse cx="66" cy="60" rx="9" ry="7"/><ellipse cx="40" cy="65" rx="9" ry="7"/></g><g fill="#3c8a45"><path d="M50 50q-12-3-12-11 11 1 12 11zM52 51q3-11 12-11-1 11-12 11zM51 53q5 8-1 15-7-7 1-15z"/></g>'
  : '<g fill="#fff3d6"><path d="M34 34q6-3 9 1-4 3-9-1zM60 32q7 0 7 5-5 1-7-5zM64 62q6-3 8 2-5 3-8-2zM36 62q6-2 8 3-6 2-8-3zM50 48q6-2 7 3-5 2-7-3z"/></g><g fill="#4d6b2c"><circle cx="46" cy="30" r="1.600"/><circle cx="72" cy="47" r="1.600"/><circle cx="54" cy="68" r="1.600"/><circle cx="30" cy="50" r="1.600"/><circle cx="58" cy="42" r="1.600"/><circle cx="44" cy="55" r="1.600"/><circle cx="66" cy="54" r="1.600"/></g>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#dc9f55"/><circle cx="50" cy="50" r="37" fill="#d9442b"/>${bits}</svg>`; };

/* ============================================================ the exercises you picked
   Always the same order on the screen: somebody speaks, then the question, then the thing to tap. */
const ask = (p, t) => { const n = p.add(el(`<div class="xh"><b>${t}</b>${p.again ? "<span>Once more</span>" : ""}</div>`)); return n; };
const E = {
  prenotato: async p => {
    if (p.screen) ask(p, "Answer the waiter.");
    await p.them("cameriere", "Buonasera! Avete prenotato?", "Good evening! Have you booked?");
    await p.reply([
      { it: "Sì, un tavolo per due.", en: "Yes, a table for two.", re: "Perfetto! Il tavolo è vicino al forno.", reEn: "Perfect! The table is near the oven." },
      { it: "No, siamo in due.", en: "No, there are two of us.", re: "Nessun problema. C'è un tavolo vicino al forno.", reEn: "No problem. There's a table near the oven." },
      { it: "Sì, il conto, per favore.", en: "Yes, the bill, please.", no: 1, re: "Il conto? Ma prima la pizza!", reEn: "The bill? But pizza first!" }], { who: "cameriere" });
  },
  spesa: async p => {
    const t = p.t; p.them("nonna", "Ciao tesoro! Per l'impasto mi servono la farina, il sale e il lievito. L'acqua c'è già!", "Hello darling! For the dough I need the flour, the salt and the yeast. We already have water!", { hidden: 1 }).catch(() => {}); const n = p.last;
    ask(p, "What does your grandmother need?");
    const L = [["farina", "la farina", 1], ["latte", "il latte"], ["sale", "il sale", 1], ["acqua", "l'acqua"], ["lievito", "il lievito", 1], ["uova", "le uova"]];
    const g = p.add(el(`<div class="shop">${L.map(x => `<button aria-pressed="false">${ING[x[0]].replace("<svg", '<svg aria-hidden="true"')}${x[1]}</button>`).join("")}</div>`)), bs = $$("button", g);
    bs.forEach(b => b.onclick = () => { b.classList.remove("no"); b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); });
    for (;;) { await new Promise(r => p.btn("Check", r, "chk")); p.chk(t);
      const bad = bs.filter((b, i) => (b.getAttribute("aria-pressed") === "true") !== !!L[i][2]); if (!bad.length) break;
      p.wrong = true; bad.filter(b => b.getAttribute("aria-pressed") === "true").forEach(b => b.classList.add("no")); $(".bub", n).click(); }
    bs.forEach((b, i) => { b.onclick = null; if (L[i][2]) b.classList.add("ok"); }); n.show(); p.dock.innerHTML = ""; await p.them("nonna", "Bravissimo! A dopo!", "Well done! See you later!");
  },
  sbaglia: async p => {
    p.them("cameriere", "Allora: una Margherita, una Marinara e due bottiglie d'acqua. Giusto?", "So: a Margherita, a Marinara and two bottles of water. Right?", { hidden: 1 }).catch(() => {}); const n = p.last;
    const q = ask(p, "What did he get wrong? Tap it.");
    const s = p.add(el(`<div class="slip"><h5>Your order</h5>${["1 pizza Margherita", "1 pizza Marinara", "1 bottiglia d'acqua"].map(x => `<button>${x}</button>`).join("")}</div>`));
    await p.tap($$("button", s), i => i === 2); n.show(); $$("button", s).forEach((x, i) => { if (i !== 2) x.remove(); }); $("b", q).textContent = "Tell him.";
    const w = v => /\buna\b|\b1\b/.test(norm(v)) && /bottiglia/.test(norm(v)) && !/\bdue\b/.test(norm(v));
    const r = await sayOrType(p, { answer: "No, una bottiglia d'acqua.", heard: w, wrote: w, hint: () => "Say how many bottles you want." }); $$(".sot", p.box).forEach(x => x.remove()); if (!r) p.wrong = true;
    p.me("No, una bottiglia d'acqua.", "No, one bottle of water."); await speak("No, una bottiglia d'acqua."); p.chk(p.t); await p.them("cameriere", "Ah, scusi! Una bottiglia. Arrivo subito!", "Oh, sorry! One bottle. I'll be right there!");
  },
  tavolo: async p => {
    const t = p.t, say = async (w, i, e) => { const z = p.them(w, i, e, { hidden: 1 }), n = p.last; n.sb.remove(); await z; return n; };
    const a = await say("anna", "Luca, che cosa prendi?", "Luca, what are you having?"), b = await say("luca", "Io prendo la Margherita. E tu?", "I'm having the Margherita. And you?"), c = await say("anna", "Io non mangio il formaggio. Prendo la Marinara.", "I don't eat cheese. I'm having the Marinara.");
    const cb = p.add(el(`<button class="sbtn">I can't listen right now</button>`)); cb.onclick = () => { [a, b, c].forEach(x => x.show()); cb.remove(); };
    ask(p, "Whose pizza is it?");
    const ds = ["marinara", "margherita"].map((k, i) => p.add(el(`<div class="dish">${pizza(k)}<div><b>${["Senza formaggio", "Con la mozzarella"][i]}</b><div class="seg"><button aria-pressed="false">Anna</button><button aria-pressed="false">Luca</button></div></div></div>`)));
    await Promise.all(ds.map((d, i) => p.tap($$("button", d), k => k === i))); p.chk(t); cb.remove(); [a, b, c].forEach(x => x.show()); await wait(p.screen ? 1500 : 200);
  },
  botta: async p => {
    const L = [["cameriere", "Buon appetito!", "Enjoy your meal!", [["Grazie mille!", "Thank you very much!", 1], ["Piacere!", "Nice to meet you!"], ["Prego, si accomodi!", "Please, take a seat!"]]],
      ["signora", "Permesso!", "Excuse me, may I pass?", [["Buonanotte!", "Good night!"], ["Prego!", "Go ahead!", 1], ["Per favore!", "Please!"]]],
      ["luca", "Ciao! Come va?", "Hi! How's it going?", [["Sono le tre.", "It's three o'clock."], ["Mi chiamo Anna.", "My name is Anna."], ["Bene, grazie! E tu?", "Fine, thanks! And you?", 1]]],
      ["venditore", "Arrivederci!", "Goodbye!", [["Buongiorno!", "Good morning!"], ["Buona serata!", "Have a nice evening!", 1], ["Scusi!", "Excuse me!"]]]];
    for (let k = 0; k < L.length; k++) { const [w, it, en, A] = L[k]; if (p.screen) p.screen(); else if (k) { p.last.remove(); $$(".me,.xh", p.box).forEach(x => x.remove()); }
      ask(p, `Answer quickly. ${k + 1} of ${L.length}`); const z = p.them(w, it, en, { hidden: 1 }); z.catch(() => {}); const n = p.last, t = p.t; n.sb.remove(); let left = true;
      if (p.live) (async () => { await wait(8000); if (left && p.ok(t) && !$(".rec", p.r)) speak(it, w); })();
      await p.reply(A.map(a => ({ it: a[0], en: a[1], no: !a[2] })), { who: w }); left = false; n.show(); await wait(500); p.chk(t); }
  },
  menu: async p => {
    p.them("volpe", "Non mangio il formaggio e ho solo sei euro.", "I don't eat cheese and I only have six euros.").catch(() => {});
    const q = ask(p, "What can the fox order? Tap it."), s = p.add(el(`<div class="slip"><h5>Le pizze</h5>${[["Margherita", "6 €", "pomodoro, mozzarella, basilico"], ["Diavola", "7 €", "pomodoro, mozzarella, salame piccante"], ["Marinara", "5 €", "pomodoro, aglio, origano, olio"], ["Ortolana", "8 €", "pomodoro, verdure, olio"]].map(x => `<button><span>${x[0]}<small>${x[2]}</small></span>${x[1]}</button>`).join("")}</div>`));
    await p.tap($$("button", s), i => i === 2); $("b", q).textContent = "Now order it for the fox."; if (p.screen) s.remove();
    const w = v => /marinara/.test(norm(v)) && nw(v).length > 1, r = await sayOrType(p, { answer: "Una Marinara per la volpe, per favore.", heard: w, wrote: w, hint: () => "Ask for one Marinara." }); $$(".sot", p.box).forEach(x => x.remove()); if (!r) p.wrong = true;
    const t = p.t; p.me("Una Marinara per la volpe, per favore.", "A Marinara for the fox, please."); await speak("Una Marinara per la volpe, per favore."); p.chk(t); await p.them("volpe", "Grazie! Ho una fame da lupo.", "Thank you! I'm starving. (I have a wolf's hunger.)");
  },
  tua: async p => {
    p.them("giulia", "Allora, com'è la pizza?", "So, how is the pizza?").catch(() => {}); const q = ask(p, "What do you think? Say it.");
    const A = [["buonissima", "delicious"], ["caldissima", "very hot"], ["strana", "strange"], ["troppo piccola", "too small"]], B = [["costa poco", "it costs little"], ["ne voglio un'altra", "I want another one"], ["non la finisco", "I can't finish it"]];
    const t = p.t, d = p.add(el("<div class='tua'></div>")); let a = 0, b = 0;
    d.innerHTML = `<p class="sent" lang="it"></p><div class="chips">${A.map(x => `<button>${x[0]}</button>`).join("")}</div><div class="chips">${B.map(x => `<button>${x[0]}</button>`).join("")}</div>`;
    const [c1, c2] = $$(".chips", d), it = () => `Secondo me è ${A[a][0]} e ${B[b][0]}.`, draw = () => { $(".sent", d).textContent = it(); $$("button", c1).forEach((x, i) => x.setAttribute("aria-pressed", i === a)); $$("button", c2).forEach((x, i) => x.setAttribute("aria-pressed", i === b)); };
    $$("button", c1).forEach((x, i) => x.onclick = () => { a = i; draw(); speak(A[i][0]); }); $$("button", c2).forEach((x, i) => x.onclick = () => { b = i; draw(); speak(B[i][0]); }); draw();
    await sayOrType(p, { get answer() { return it(); }, heard: g => said(g, [it()]), wrote: v => fits(v, [it()]), hint: v => holes(v, [it()]) }); p.chk(t); d.remove(); $$(".sot", p.box).forEach(x => x.remove()); q.remove();
    p.me(it(), `I think it's ${A[a][1]} and ${B[b][1]}.`); await speak(it()); p.chk(t); await p.them("giulia", a < 2 ? "Anche la mia!" : "Davvero? Io la adoro!", a < 2 ? "Mine too!" : "Really? I love it!");
  }
};

/* ---------- the grammar moment: the fox wants something ---------- */
const G = [
  { n: "One, many", f: ["Anch'io ho fame! Voglio una pizza.", "I'm hungry too! I want a pizza."], who: "venditore", gap: ["Due", "pizze", ", per favore."], en: "Two pizzas, please.", re: ["Ecco due pizze!", "Here are two pizzas!"], r: "Words ending in -o change to -i, words ending in -a change to -e." },
  { n: "The: il, la", f: ["Mi piace il fuoco! Dove fanno la pizza?", "I like the fire! Where do they make the pizza?"], who: "venditore", gap: ["Scusi, dov'è", "il", "forno?"], en: "Excuse me, where is the oven?", re: ["Qui dietro!", "Back here!"], r: "Il for a masculine word, la for a feminine word." },
  { n: "The, many: i, le", f: ["Ho sete, ma non ci sono bicchieri.", "I'm thirsty, but there are no glasses."], who: "cameriere", gap: ["Dove sono", "i", "bicchieri?"], en: "Where are the glasses?", re: ["I bicchieri? Arrivano subito!", "The glasses? Coming right away!"], r: "For many: il becomes i, la becomes le." },
  { n: "There is, there are", f: ["Sono stanca. Voglio un tavolo!", "I'm tired. I want a table!"], who: "cameriere", gap: ["", "C'è", "un tavolo libero?"], alts: ["c è"], en: "Is there a free table?", re: ["Sì, c'è un tavolo per due.", "Yes, there's a table for two."], r: "C'è means there is, for one thing. Ci sono means there are, for many." },
  { n: "Not: non", f: ["Bleah, il formaggio! Diglielo tu.", "Yuck, cheese! You tell him."], who: "cameriere", gap: ["La volpe", "non", "mangia il formaggio."], en: "The fox doesn't eat cheese.", re: ["Allora niente formaggio!", "No cheese, then!"], r: "Non means not and goes before the verb. No is an answer, as in English." },
  { n: "Describing words", f: ["Una pizza grande? È troppo per me!", "A big pizza? It's too much for me!"], who: "cameriere", gap: ["Una pizza", "piccola", "per la volpe, per favore."], en: "A small pizza for the fox, please.", re: ["Una piccola per la volpe!", "A small one for the fox!"], r: "A describing word matches its noun: piccolo for a masculine word, piccola for a feminine word." },
  { n: "I and you", f: ["Tu che cosa mangi?", "What are you eating?"], who: "volpe", gap: ["Io", "mangio", "la Margherita."], en: "I'm eating the Margherita. (mangiare)", re: ["Buona! Me ne dai un po'?", "Nice! Will you give me a bit?"], r: "For I the verb ends in -o, for you it ends in -i." },
  { n: "Questions: chi, dove", f: ["Devo andare in bagno!", "I need the bathroom!"], who: "cameriere", gap: ["Scusi,", "dov'è", "il bagno?"], alts: ["dove è", "dov è"], en: "Excuse me, where is the bathroom?", re: ["In fondo, a sinistra.", "At the back, on the left."], r: "Chi asks who, for a person. Dove asks where, for a place." }
];
