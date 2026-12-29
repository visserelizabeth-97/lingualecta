/* LinguaLecta: Italian in Action. The player of a scene, and the 20 exercise formats.
   The list of scenes: lessons/shared/ll-scenes.js. What happens in the scenes of a course: scenes/<course>.js.
   How to write a scene: skills/new-scene/. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const el = h => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const root = document.documentElement, FOX = "../images/48a74b311806.svg", LS = window.LLScenes;

/* ---------- every Italian word can be tapped for its meaning ----------
   wd("Un tavolo vicino al forno") wraps the words that have a meaning in ll-words.js. Fixed expressions stay together.
   Not used on an answer that still has to be chosen: there a meaning would give it away. NOMEAN collects words without a meaning, for tools/check.py */
const NOMEAN = new Set(), EXPR = Object.keys(GLOSS).filter(k => /[ ']./.test(k)).sort((a, b) => b.length - a.length);
const wd = t => { t = String(t); const re = /[A-Za-zÀ-ÿ]+['’]?/g, low = t.toLowerCase().replace(/’/g, "'"); let out = "", i = 0, m;
  while ((m = re.exec(t))) { let k = low.slice(m.index, re.lastIndex), end = re.lastIndex; const x = EXPR.find(e => low.startsWith(e, m.index) && !/[a-zà-ÿ]/.test(low[m.index + e.length] || " ")); if (x) { k = x; end = m.index + x.length; }
    if (!Object.prototype.hasOwnProperty.call(GLOSS, k)) { if (k.endsWith("'") && GLOSS[k.slice(0, -1)]) k = k.slice(0, -1); else { NOMEAN.add(k); continue; } }
    out += esc(t.slice(i, m.index)) + `<span class="w" data-w="${esc(k)}">${esc(t.slice(m.index, end))}</span>`; i = re.lastIndex = end; }
  return out + esc(t.slice(i)); };
/* the card that opens is the one of the lessons (wordSheet in ll-parts.js). Only the word: the sentence stays as it is. These lines are what that file needs from this page */
const canSpeak = !!window.speechSynthesis, say = t => { speak(t); };
const FUNC = new Set("il lo la i gli le l' un uno una un' napoli italia america margherita marinara diavola ortolana giulia anna luca leo".split(" "));
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('div[role="button"]')) { e.preventDefault(); e.target.click(); } });

/* ---------- icons ---------- */
const ic = (d, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
};
const PLAY = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor"/></svg>';

/* ---------- people (drawn, flat) ---------- */
const P = {
  cameriere: { n: "Il cameriere", to: "the waiter", s: "#e8b88f", h: "#2c211b", c: "#fff", x: '<path d="M33 63l7 4 7-4v9l-7-4-7 4z" fill="#2c211b"/><path d="M33.500 46q6.500-4 13 0-3 3-6.500 1.400-3.500 1.600-6.500-1.400z" fill="#2c211b"/>', v: [.82, .96] },
  venditore: { n: "Il venditore", to: "the seller", s: "#dca578", h: "#3b2a20", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#f1ebe0"/><path d="M29 60q11 9 22 0l-3 8q-8 4-16 0z" fill="#c4412f"/>', v: [.72, 1.02] },
  nonna: { n: "La nonna", to: "your grandmother", sub: "she", s: "#efc7a6", h: "#d6d2cd", c: "#a3477a", x: '<circle cx="40" cy="14" r="8" fill="#c9c4be"/><g fill="none" stroke="#6b4a2a" stroke-width="1.700"><circle cx="33.500" cy="39" r="5.400"/><circle cx="46.500" cy="39" r="5.400"/><path d="M38.900 39h2.200"/></g>', v: [1.18, .84] },
  giulia: { n: "Giulia", sub: "she", s: "#e9b994", h: "#5a3220", c: "#2f8060", long: 1, v: [1.2, .98] },
  anna: { n: "Anna", sub: "she", s: "#c98f66", h: "#241a17", c: "#d98a2b", long: 1, v: [1.28, .98] },
  luca: { n: "Luca", s: "#e3ae83", h: "#6a4325", c: "#3a6ea8", v: [.86, 1] },
  signora: { n: "Una signora", to: "the lady", sub: "she", s: "#efc7a6", h: "#8b8178", c: "#3f6b8f", long: 1, v: [1.05, .95] },
  nonno: { n: "Il nonno", to: "your grandfather", s: "#ecc3a0", h: "#d6d2cd", c: "#7a5a3a", x: '<path d="M33.500 46q6.500-4 13 0-3 3.500-6.500 1.800-3.500 1.700-6.500-1.800z" fill="#e2deda"/>', v: [.7, .86] },
  leo: { n: "Leo", s: "#e9b994", h: "#c98a3a", c: "#3f8a6a", x: '<g fill="#d08f66"><circle cx="30.500" cy="43" r=".9"/><circle cx="33" cy="44.500" r=".9"/><circle cx="47" cy="44.500" r=".9"/><circle cx="49.500" cy="43" r=".9"/></g>', v: [1.55, 1] },
  guida: { n: "La guida", to: "the guide", sub: "she", s: "#d9a27a", h: "#33241c", c: "#4f7a5a", long: 1, x: '<path d="M22 27q18-16 36 0l3 2H19z" fill="#d8b160"/><path d="M27 25q0-13 13-13t13 13z" fill="#e6c67d"/>', v: [1.12, .97] },
  commessa: { n: "La commessa", to: "the shop assistant", sub: "she", s: "#eabf9b", h: "#7a3f22", c: "#2f6a8f", long: 1, x: '<rect x="46" y="67" width="14" height="6" rx="1.500" fill="#fff"/>', v: [1.22, 1] },
  cassiera: { n: "La cassiera", to: "the woman at the desk", sub: "she", s: "#e3b48d", h: "#2c211b", c: "#7a4a6b", x: '<g fill="none" stroke="#2b2622" stroke-width="1.700"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [1.1, .98] },
  dottoressa: { n: "La dottoressa", to: "the doctor", sub: "she", s: "#c98f66", h: "#241a17", c: "#fff", long: 1, x: '<path d="M31 61q0 13 9 13t9-13" fill="none" stroke="#3a6ea8" stroke-width="2.500"/><circle cx="40" cy="75" r="3" fill="#8a9299"/>', v: [1.06, .94] },
  infermiere: { n: "L'infermiere", to: "the nurse", s: "#e3ae83", h: "#4a2c1d", c: "#7fb3c4", x: '<path d="M52 66v8M48 70h8" stroke="#fff" stroke-width="2.600"/>', v: [.92, 1] },
  farmacista: { n: "Il farmacista", to: "the pharmacist", s: "#efc7a6", h: "#8b8178", c: "#fff", x: '<path d="M52 65v9M47.500 69.500h9" stroke="#2f8060" stroke-width="3"/><g fill="none" stroke="#6b4a2a" stroke-width="1.500"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [.8, .94] },
  bibliotecaria: { n: "La bibliotecaria", to: "the librarian", sub: "she", s: "#e9b994", h: "#a5522d", c: "#6b7a4a", long: 1, x: '<g fill="none" stroke="#5a2f1e" stroke-width="1.700"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [1.14, .9] },
  poliziotto: { n: "Il poliziotto", to: "the policeman", s: "#dca578", h: "#2c211b", c: "#2c4468", x: '<path d="M23 25q1-12 17-12t17 12z" fill="#2c4468"/><path d="M22 26q18-6 36 0l-2 4q-16-5-32 0z" fill="#1b2c46"/><circle cx="40" cy="19" r="2.600" fill="#f2c14e"/>', v: [.76, .98] },
  sarto: { n: "Il sarto", to: "the tailor", s: "#ecc3a0", h: "#8b8178", c: "#4a3a30", x: '<path d="M30 61q-3 9 0 18M50 61q3 9 0 18" fill="none" stroke="#f2c14e" stroke-width="3"/>', v: [.84, .92] },
  portiere: { n: "Il portiere", to: "the night porter", s: "#c98f66", h: "#1d1612", c: "#7a2433", x: '<path d="M33 63l7 4 7-4v8l-7-4-7 4z" fill="#f2c14e"/>', v: [.74, .92] },
  giornalista: { n: "La giornalista", to: "the journalist", sub: "she", s: "#e9b994", h: "#1f1a18", c: "#c4562a", long: 1, x: '<path d="M58 80V64" stroke="#3a3a3a" stroke-width="4"/><rect x="53.500" y="52" width="9" height="13" rx="4.500" fill="#3a3a3a"/>', v: [1.18, 1.03] },
  meccanico: { n: "Il meccanico", to: "the mechanic", s: "#dca578", h: "#3b2a20", c: "#3a5a7a", x: '<path d="M24 26q1-12 16-12t16 12z" fill="#c8332b"/><path d="M38 26h23q-1-5-9-5z" fill="#a3261f"/><path d="M29 41q3 12 11 12t11-12q-2 6-11 6t-11-6z" fill="#3b2a20" opacity=".35"/>', v: [.7, 1.02] },
  fornaio: { n: "Il fornaio", to: "the baker", s: "#efc7a6", h: "#6a4325", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#f1ebe0"/><path d="M34 47q6-3 12 0-3 3-6 1.500-3 1.500-6-1.500z" fill="#6a4325"/>', v: [.78, .97] },
  pizzaiolo: { n: "Il pizzaiolo", to: "the pizza maker", s: "#dca578", h: "#1f1a18", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#c4412f"/><path d="M32.500 47q7.500-5 15 0-3 3.500-7.500 1.500-4.500 2-7.500-1.500z" fill="#1f1a18"/>', v: [.74, 1.02] },
  signore: { n: "Un signore", to: "the man", s: "#ecc3a0", h: "#8b8178", c: "#4b6b4a", x: '<path d="M33 63l7 4 7-4v8l-7-4-7 4z" fill="#8a2f2a"/><path d="M33.500 46q6.500-4 13 0-3 3-6.500 1.400-3.500 1.600-6.500-1.400z" fill="#8b8178"/>', v: [.72, .92] },
  volpe: { n: "La volpe", to: "the fox", fox: 1, v: [1.5, 1.04] },
  tu: { v: [1, .94] }
};
const av = k => { const p = P[k];
  if (p.fox) return `<span class="av" style="background:#fff3df"><img src="${FOX}" alt="" style="padding:3px"></span>`;
  return `<span class="av"><svg viewBox="0 0 80 80" aria-hidden="true">${p.long ? `<path d="M22 66q-4-46 18-46t18 46z" fill="${p.h}"/>` : ""}<path d="M10 82q1-23 30-23t30 23z" fill="${p.c}"/><path d="M34 50h12v11q-6 5-12 0z" fill="${p.s}"/><ellipse cx="40" cy="38" rx="15" ry="17" fill="${p.s}"/><path d="M24.500 36q-1-18 15.500-18t15.500 18q-4-9-11-10.500-12 1-20 10.500z" fill="${p.h}"/><circle cx="33.500" cy="39" r="1.900" fill="#2a1c14"/><circle cx="46.500" cy="39" r="1.900" fill="#2a1c14"/><path d="M35 ${k === "cameriere" ? 50 : 47.5}q5 4 10 0" fill="none" stroke="#8c4a35" stroke-width="1.900" stroke-linecap="round"/>${p.x || ""}</svg></span>`; };

/* ---------- voice ---------- */
const SS = window.speechSynthesis;
let itV = [], ACTIVE = null;
const loadV = () => { itV = SS ? SS.getVoices().filter(v => /^it/i.test(v.lang)) : []; if (itV.length) root.classList.remove("novoice"); };
if (SS) { loadV(); SS.onvoiceschanged = loadV; }
setTimeout(() => { if (!itV.length) root.classList.add("novoice"); }, 2500);
const good = () => itV.find(v => /premium|enhanced|natural|google/i.test(v.name)) || itV.find(v => /alice|federica|emma|elsa|luca/i.test(v.name)) || itV[0];
/* speak = now, and stops what is being said. after = when the voice is free. The screen never waits for a voice: text, answers and "Continua" are there at once */
let VOICE = Promise.resolve(), VN = 0;
const hush = () => { VN++; VOICE = Promise.resolve(); if (SS) SS.cancel(); };
const speak = (t, who, slow) => { VN++; return VOICE = utter(t, who, slow); };
const after = (t, who, slow, on) => { const n = VN; return VOICE = VOICE.then(() => { if (n !== VN) return; if (on) on(); return utter(t, who, slow); }); };
function utter(t, who = "tu", slow) {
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

/* ---------- phrases you can save: they go to the Phrases page ---------- */
const psv = (it, long) => `<button class="psv${long ? " t" : ""}" data-p="${esc(it)}" aria-pressed="${LS.phrases().includes(it)}" aria-label="Save this phrase"></button>`;
const pline = it => `<div class="pline"><span><b lang="it">${esc(it)}</b><span>${esc(LS.PHRASES[it])}</span></span>${psv(it)}</div>`;
document.addEventListener("click", e => { const b = e.target.closest(".psv"); if (!b) return; e.stopPropagation(); const on = LS.togglePhrase(b.dataset.p); $$(".psv").forEach(x => { if (x.dataset.p === b.dataset.p) x.setAttribute("aria-pressed", on); }); }, true);

/* ---------- movement: nothing jumps ---------- */
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(.22,.8,.26,1)";
const move = (n, frames, ms, o = {}) => { if (n && n.animate && !calm()) return n.animate(frames, { duration: ms, easing: EASE, ...o }); };
/* takes something away: it fades, and what is below slides up */
const fold = n => { if (!n || n.__f) return; n.__f = 1; n.onclick = null; n.style.pointerEvents = "none"; const h = n.offsetHeight;
  if (!move(n, [{ height: h + "px", opacity: 1 }, { opacity: 0, offset: .45 }, { height: 0, minHeight: 0, paddingTop: 0, paddingBottom: 0, borderWidth: 0, marginBottom: "-14px", opacity: 0 }], 260)) return n.remove();
  n.style.overflow = "hidden"; setTimeout(() => n.remove(), 250); };

/* the same, for something that makes room for the next thing: the room it leaves closes slowly, so the page does not jump */
const drop = (...L) => L.forEach(n => { if (!n || !n.isConnected) return; const h = n.offsetHeight, s = n.animate && !calm() && h ? el('<div class="hold" aria-hidden="true"></div>') : null; if (!s) return n.remove(); n.replaceWith(s); move(s, [{ height: h + 16 + "px" }, { height: 0 }], 420, { fill: "forwards" }); setTimeout(() => s.remove(), 410); });
/* the pace of every conversation, here and in the lessons (answer() in ll-lesson.js): your answer is green for a moment, then the other person types for a moment */
const FLASH = 200, TYPING = 420;

/* ---------- the screen ---------- */
class Phone {
  /* scene = { steps, from, end, won } ; shut = what the close button does ; live = false: the first exercise waits for a first tap (a new page may not make sound before that) */
  constructor(box, scene, shut, live) { this.sc = scene; this.en = false; this.tok = 0;
    this.r = el(`<div class="ph pp"><div class="top"><button class="x" aria-label="Close">×</button><div class="bar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100"><i></i></div><button class="enb" aria-pressed="false" aria-label="Show the English">EN</button></div><div class="talk" aria-live="polite"></div><div class="dock"></div></div>`);
    box.append(this.r); this.talk = $(".talk", this.r); this.dock = $(".dock", this.r);
    $(".x", this.r).onclick = () => { this.stop(); shut(); };
    $(".enb", this.r).onclick = e => { this.en = !this.en; e.currentTarget.setAttribute("aria-pressed", this.en); this.r.classList.toggle("show-en", this.en); };
    if (live) this.take(); else this.r.addEventListener("click", () => { if (ACTIVE !== this && !this.over) this.take(); }, true);
    ["touchstart", "wheel"].forEach(e => this.talk.addEventListener(e, () => { this.gy = null; }, { passive: true }));   /* the learner scrolls: stop pulling */
    this.start(); }
  stop() { this.over = true; this.tok++; if (ACTIVE === this) ACTIVE = null; hush(); closePop(); try { REC && REC.abort(); } catch (e) {} }
  bar(p) { $(".bar i", this.r).style.width = Math.max(3, p * 100) + "%"; $(".bar", this.r).setAttribute("aria-valuenow", Math.round(p * 100)); }
  take() { ACTIVE = this; }
  ok(t) { return this.tok === t && !this.over; }
  /* false while the first exercise waits for the first tap: then nothing makes a sound yet */
  get live() { return ACTIVE === this; }
  chk(t) { if (!this.ok(t)) throw "stop"; }
  get box() { return this.card || this.talk; }
  /* where the answers stand: at the bottom, or in the story (lesson format) */
  place() { return this.dock; }
  add(n) { this.box.append(n); this.down(); return n; }
  down() { requestAnimationFrame(() => this.glide(this.talk.scrollHeight - this.talk.clientHeight)); }
  /* one soft scroll. A new goal on the way only bends it, so two movements never pull at the same time */
  glide(y) { const T = this.talk; if (calm()) { T.scrollTop = y; return; } const run = this.gy == null; this.gy = Math.max(0, y); if (!run) return; let at = T.scrollTop, was = 0;
    const f = now => { if (this.gy == null || this.over) { this.gy = null; return; } const dt = was ? Math.min(50, now - was) : 16, d = this.gy - at; was = now; at += d * (1 - Math.exp(-dt / 95)); if (Math.abs(d) < 1) { T.scrollTop = this.gy; this.gy = null; return; } T.scrollTop = at; requestAnimationFrame(f); }; requestAnimationFrame(f); }
  btn(label, fn, cls = "") { this.dock.innerHTML = ""; const b = el(`<button class="next ${cls}">${label}</button>`); if (cls === "gh") b.style.cssText = "background:#fff;color:var(--v);border:1.5px solid var(--v)"; b.onclick = fn; this.dock.append(b); return b; }
  go(label) { const t = this.t; return new Promise((r, x) => this.btn(label, () => { hush(); this.dock.innerHTML = ""; this.ok(t) ? r() : x("stop"); })); }
  /* the colour of a person: the first one (and always the fox) vanilla, the next ones t2, t3, t4. It stays the same in the whole scene */
  tone(who) { if (P[who].fox) return ""; const T = this.tones || (this.tones = []); if (!T.includes(who)) T.push(who); const i = T.indexOf(who) % 4; return i ? " t" + (i + 1) : ""; }
  /* somebody speaks. hidden = only sound, the words can be shown. Ready as soon as the words are on the screen; n.voice = when the voice is done */
  async them(who, it, en, o = {}) {
    const t = this.t, p = P[who], hidden = o.hidden && !this.deaf;
    const n = el(`<div class="th${this.tone(who)}">${av(who)}<div class="bub" role="button" tabindex="0" data-say="${esc(it)}"><span class="nm">${p.n}</span><span class="tx"></span></div></div>`), b = $(".bub", n), x = $(".tx", n);
    const wavy = `<span class="wave">${"<i></i>".repeat(18)}</span>`, full = `${p.en ? esc(it) : wd(it)}<span class="en">${esc(en || "")}</span>`;
    /* after your answer they think for a moment */
    if (this.live && $$(".me", this.box).length && !o.now) { x.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>'; this.add(n); await wait(TYPING); this.chk(t); move(b, [{ transform: "scale(.94)" }, { transform: "none" }], 260); move(x, [{ opacity: 0 }, { opacity: 1 }], 260); }
    x.innerHTML = hidden ? wavy : full; n.isConnected ? this.down() : this.add(n);
    const lit = v => { v.then(() => b.classList.remove("speaking")); return v; }, on = () => b.classList.add("speaking");
    let shown = !hidden; n.show = () => { if (!shown) { shown = true; x.innerHTML = full; fold(n.sb); this.down(); } };
    b.onclick = e => { if (e.target.closest(".w")) return; if (shown && !p.en) { this.reads(b.classList.toggle("on")); this.down(); } const v = speak(it, who, o.hidden && !shown); on(); lit(v); };
    if (hidden) { n.sb = el(`<button class="sbtn">I can't listen right now</button>`); n.sb.onclick = () => { this.deaf = true; n.show(); }; this.add(n.sb); }
    this.last = n; n.voice = this.live ? lit(after(it, who, 0, on)) : VOICE; return n;
  }
  /* what you said. A tap shows the English */
  me(it, en) {
    const n = el(`<div class="me"><div class="mine" role="button" tabindex="0" aria-expanded="false" data-say="${esc(it)}">${wd(it)}<span class="en">${esc(en)}</span></div>${LS.PHRASES[it] ? psv(it, 1) : ""}</div>`), b = $(".mine", n);
    b.onclick = e => { if (e.target.closest(".w")) return; const on = b.classList.toggle("on"); if (on) speak(it); b.setAttribute("aria-expanded", on); this.reads(on); if (n.parentNode === this.box) this.down(); }; return this.add(n);
  }
  /* somebody reads the English: a miniscene then waits a little longer before the next exercise */
  reads(on) { this.till = on ? Date.now() + 4000 : 0; }
  async rest() { await Promise.race([VOICE, wait(6000)]); await wait(700); while (Date.now() < (this.till || 0) || popEl) await wait(100); }
  /* a new exercise in the same part of the story: it comes clearly below the one before, which stays on the screen */
  async part() { await wait(450); this.box.append(el('<hr class="prt">')); }
  /* your turn: say one of the answers, or tap it. re = what the other person says back; no:true = that answer does not fit */
  async reply(opts, o = {}) {
    const t = this.t, d = this.place(); d.innerHTML = "";
    const say = !o.tap, bs = opts.map(q => el(`<button class="op"><span class="ow">${esc(q.it)}</span><span class="en">${esc(q.en || "")}</span></button>`));
    const mic = el(`<button class="mic">${ic(I.mic, 24)}<span class="go1">Speak</span><span class="go2">Listening…</span></button>`), mn = el(`<p class="mn"><span class="a">Say one of them, or tap it.</span><span class="b">Tap your answer.</span></p>`); if (!o.tap) d.append(mn); bs.forEach(b => d.append(b));
    if (say) { const ns = el('<button class="sbtn nsp">I can\'t speak right now</button>'), quiet = () => { fold(mic); fold(ns); mn.innerHTML = "Tap your answer."; }; d.append(mic, ns); ns.onclick = () => { this.mute = true; quiet(); }; if (this.mute) { mic.remove(); ns.remove(); mn.innerHTML = "Tap your answer."; } } if (o.extra) d.append(o.extra); this.down();
    for (;;) {
      const got = await new Promise(res => {
        bs.forEach((b, i) => b.onclick = () => res({ i, tap: 1 }));
        mic.onclick = async () => {
          mic.classList.add("rec");
          const g = await hear(p => bs.forEach((b, i) => { $(".ow", b).innerHTML = opts[i].it.split(" ").map(w => p.split(" ").includes(norm(w)) ? `<mark>${esc(w)}</mark>` : esc(w)).join(" "); }));
          mic.classList.remove("rec"); $(".a", mn).textContent = "Say one of them, or tap it."; if (g === null) return;
          const sc = opts.map(q => score(g, q.it)), m = Math.max(...sc), i = sc.indexOf(m);
          if (m >= .5 && sc.filter(x => x === m).length === 1) res({ i }); else $(".a", mn).textContent = g ? "I didn't catch that. Say it again?" : "I heard nothing. Try again, or tap.";
        };
      });
      this.chk(t); const q = opts[got.i], b = bs[got.i]; bs.forEach(x => { x.style.pointerEvents = "none"; });
      if (q.no) { this.wrong = true; b.classList.add("no"); b.disabled = true; if (got.tap) speak(q.it, o.v); await wait(FLASH); this.chk(t); if (q.re) await this.them(q.who || o.who, q.re, q.reEn, { hidden: o.hidden }); if (q.fix) this.add(q.fix()); if (d !== this.dock) { this.card.append(d); this.down(); } }
      else { b.classList.add("ok"); if (got.tap) speak(q.it, o.v); await wait(FLASH); this.chk(t); await this.took(d, b, o.quiet ? null : () => this.me(q.it, q.en)); this.chk(t); if (q.re) await this.them(q.who || o.who, q.re, q.reEn, { hidden: o.hidden }); return q; }
      bs.forEach(x => { if (!x.disabled) x.style.pointerEvents = ""; });
    }
  }
  /* the answer you tapped slides to its place in the conversation, the other answers fade away */
  async took(d, b, say) {
    if (!d.animate || calm()) { d.innerHTML = ""; if (say) say(); return; }
    const from = b.getBoundingClientRect(), h = d.offsetHeight; [...d.children].forEach(x => { if (x !== b || !say) move(x, [{ opacity: 1 }, { opacity: 0 }], 170, { fill: "forwards" }); }); await wait(170);
    d.innerHTML = ""; if (!say) return;
    const n = say(), hold = el('<div class="hold" aria-hidden="true"></div>'), to = n.getBoundingClientRect(); n.style.animation = "none";
    /* the room of the answers closes slowly, so the page does not jump */
    n.after(hold); move(hold, [{ height: Math.max(0, h - to.height) + "px" }, { height: 0 }], 420); setTimeout(() => hold.remove(), 410);
    move(n, [{ transform: `translate(${from.right - to.right}px,${from.top - to.top}px)`, background: "#cfe5cc" }, { transform: "none" }], 420); await wait(120);
  }
  /* tap one of the things in the talk area until it is right */
  tap(list, isOk) { const t = this.t, w = new Promise((r, x) => list.forEach((b, i) => b.onclick = async () => {
    if (!this.ok(t)) return x("stop"); if (isOk(i)) { b.classList.add("ok"); list.forEach(y => { y.onclick = null; }); r(i); } else { this.wrong = true; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 1100); } })); w.catch(() => {}); return w; }
}

/* ---------- small drawings for "listen and take the right things" ---------- */
const ING={"farina": "<svg viewBox=\"0 0 80 60\"><path d=\"M24 14 Q40 8 56 14 L60 52 Q40 58 20 52Z\" fill=\"#efe6d2\" stroke=\"#c9b892\" stroke-width=\"1.4\"/><path d=\"M24 14 Q32 20 40 14 Q48 20 56 14\" fill=\"none\" stroke=\"#c9b892\" stroke-width=\"1.4\"/><path d=\"M30 30 h20 M30 36 h20\" stroke=\"#b8a37a\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M14 54 Q20 46 28 54Z\" fill=\"#fff\" stroke=\"#e0d6c2\"/></svg>", "acqua": "<svg viewBox=\"0 0 80 60\"><path d=\"M26 10 H54 L50 54 H30Z\" fill=\"#dcefff\" stroke=\"#9ec3e0\" stroke-width=\"1.4\"/><path d=\"M28 26 H52 L50 52 H30Z\" fill=\"#8cc4ec\" opacity=\".8\"/><path d=\"M33 30 v16\" stroke=\"#fff\" stroke-width=\"2.4\" opacity=\".7\" stroke-linecap=\"round\"/></svg>", "sale": "<svg viewBox=\"0 0 80 60\"><path d=\"M30 16 Q40 8 50 16 V20 H30Z\" fill=\"#b9c2c9\"/><rect x=\"28\" y=\"20\" width=\"24\" height=\"34\" rx=\"6\" fill=\"#f6f8fa\" stroke=\"#c9d3dc\" stroke-width=\"1.4\"/><g fill=\"#9aa6b0\"><circle cx=\"36\" cy=\"14\" r=\"1.1\"/><circle cx=\"40\" cy=\"12.6\" r=\"1.1\"/><circle cx=\"44\" cy=\"14\" r=\"1.1\"/></g><path d=\"M33 26 v20\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g fill=\"#fff\" stroke=\"#d6dde3\" stroke-width=\".8\"><rect x=\"58\" y=\"44\" width=\"4\" height=\"4\"/><rect x=\"63\" y=\"48\" width=\"3.4\" height=\"3.4\"/><rect x=\"56\" y=\"50\" width=\"3\" height=\"3\"/></g></svg>", "lievito": "<svg viewBox=\"0 0 80 60\"><path d=\"M22 26 L46 18 L62 26 L38 34Z\" fill=\"#f3e2b8\"/><path d=\"M22 26 L38 34 V50 L22 42Z\" fill=\"#d9bf86\"/><path d=\"M38 34 L62 26 V42 L38 50Z\" fill=\"#e8d29e\"/><g fill=\"#c9ab6c\" opacity=\".7\"><circle cx=\"30\" cy=\"38\" r=\"1.3\"/><circle cx=\"48\" cy=\"40\" r=\"1.2\"/><circle cx=\"54\" cy=\"34\" r=\"1.1\"/><circle cx=\"42\" cy=\"26\" r=\"1.2\"/></g></svg>", "uova": "<svg viewBox=\"0 0 80 60\"><ellipse cx=\"30\" cy=\"34\" rx=\"14\" ry=\"18\" fill=\"#f6ead8\" stroke=\"#d6c3a6\" stroke-width=\"1.4\"/><ellipse cx=\"52\" cy=\"36\" rx=\"13\" ry=\"16\" fill=\"#efdcc0\" stroke=\"#d1b58f\" stroke-width=\"1.4\"/><path d=\"M24 24 Q27 20 31 20\" stroke=\"#fff\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "burro": "<svg viewBox=\"0 0 80 60\"><path d=\"M14 34 L44 24 L68 32 L38 42Z\" fill=\"#fff1a8\"/><path d=\"M14 34 L38 42 V52 L14 44Z\" fill=\"#f1d36a\"/><path d=\"M38 42 L68 32 V42 L38 52Z\" fill=\"#f7e28a\"/><path d=\"M8 48 H72\" stroke=\"#c9d3dc\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "latte": "<svg viewBox=\"0 0 80 60\"><path d=\"M32 6 H48 V14 L54 22 V54 H26 V22 L32 14Z\" fill=\"#fff\" stroke=\"#c9d3dc\" stroke-width=\"1.4\"/><rect x=\"31\" y=\"4\" width=\"18\" height=\"5\" rx=\"1.5\" fill=\"#3f7fa3\"/><rect x=\"26\" y=\"30\" width=\"28\" height=\"12\" fill=\"#cfe4f3\"/><path d=\"M30 26 v24\" stroke=\"#eef3f7\" stroke-width=\"2.4\"/></svg>", "zucchero": "<svg viewBox=\"0 0 80 60\"><g stroke=\"#d6dde3\" stroke-width=\"1.2\"><path d=\"M16 34 L30 28 L42 34 L28 40Z\" fill=\"#fff\"/><path d=\"M16 34 L28 40 V52 L16 46Z\" fill=\"#eef2f5\"/><path d=\"M28 40 L42 34 V46 L28 52Z\" fill=\"#f7f9fb\"/><path d=\"M38 22 L52 16 L64 22 L50 28Z\" fill=\"#fff\"/><path d=\"M38 22 L50 28 V40 L38 34Z\" fill=\"#eef2f5\"/><path d=\"M50 28 L64 22 V34 L50 40Z\" fill=\"#f7f9fb\"/></g></svg>"};

/* ============================================================
   THE EXERCISES
   Always the same order on the screen: somebody speaks, then the question, then the thing to tap.
   An exercise is an async function of the player p. It gives false when it went wrong (or sets p.wrong).
   ============================================================ */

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
/* what somebody says or writes is held against a list of good answers. These give the one that fits, or nothing */
const wrote = (v, A) => A.find(it => fits(v, [it]));
const said = (g, A) => A.map(it => [score(g, it), it]).filter(x => x[0] >= .75).sort((a, b) => b[0] - a[0]).map(x => x[1])[0];
/* one of the answers is somewhere in a longer text */
const inside = (v, A) => { const g = nw(v); return A.some(it => { const w = it.split(" ").map(x => nw(x).join("")).filter(Boolean); return g.some((_, i) => i + w.length <= g.length && w.every((x, k) => near(g[i + k], x))); }); };
/* ANS("Una Margherita, per favore.", "(una|la) margherita" + PF, …) = the list of all good answers. The first one is the one that is shown.
   (a|b|) = one of these, or nothing. PF = every way to say please. All of them are written as somebody would write them, and every word has a meaning in ll-words.js */
const PF = "(, per favore|, per piacere|, per cortesia|, grazie)", VAR = {};
const ANS = (it, ...L) => { const end = it.slice(-1), all = L.flatMap(function open(s) { const m = s.match(/\(([^()]*)\)/); return m ? m[1].split("|").flatMap(x => open(s.replace(m[0], () => x))) : [s]; }).map(s => s.replace(/\s+/g, " ").trim()).map(s => s[0].toUpperCase() + s.slice(1) + (/[.?!]$/.test(end) ? end : ""));
  return VAR[it] = [...new Set([it, ...all])]; };
/* the answer with the missing words left open */
const holes = (v, A) => { const r = A.map(it => hits(v, it)).sort((p, q) => q.h.filter(Boolean).length / q.h.length - p.h.filter(Boolean).length / p.h.length)[0];
  return `${r.all ? "One word too many:" : "Almost. What is missing?"} <b lang="it">${r.T.map((w, k) => r.h[k] ? esc(w) : `<i>${"_".repeat(Math.min(8, Math.max(3, w.length)))}</i>`).join(" ")}</b>`; };

/* ---------- the parts every format is made of ---------- */
const head = (p, t, old) => p.add(el(`<div class="xh"><b>${t}</b>${p.again ? "<span>Once more</span>" : old ? `<span>${old}</span>` : ""}</div>`));
const cue = (p, en) => p.add(el(`<p class="cue">${esc(en)}</p>`));
const good2 = (p, it, en, who) => { p.add(el(`<div class="gd"><b lang="it">${wd(it)}</b><span>${esc(en)}</span></div>`)); speak(it, who); };
/* "say this in Italian": the exact English sentence, and A = all good answers (ANS). Afterwards your own words stand in your bubble */
const sayThis = async (p, en, A, help) => { const c = cue(p, en); p.won = ""; const r = await sayOrType(p, { answer: A[0], heard: g => said(g, A), wrote: v => wrote(v, A), hint: help || (v => holes(v, A)) }); const it = typeof p.won === "string" && p.won || A[0]; drop(...$$(".sot", p.box)); p.me(it, en); speak(it); return [r, c]; };
/* the big sound button */
const sound = (p, it, who, slow) => { const n = p.add(el(`<div class="sndr"><button class="sbig" aria-label="Listen">${ic(I.sound, 34)}</button>${slow ? '<button class="slw">Slower</button>' : ""}</div>`)), b = $(".sbig", n);
  n.play = async s => { b.classList.add("speaking"); await speak(it, who, s); b.classList.remove("speaking"); }; b.onclick = () => n.play(); if (slow) $(".slw", n).onclick = () => n.play(1); if (p.live) n.play(); return n; };
const deaf = (p, fn) => { const b = p.add(el(`<button class="sbtn">I can't listen right now</button>`)); b.onclick = () => { p.deaf = true; fn(); fold(b); }; return b; };
const FIELD = 'autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" lang="it"';

/* type the answer. Wrong: a hint, then the answer, and you write it yourself. That is why there is no "Continue" */
function typed(p, o) {
  const t = p.t, f = o.form || el(`<form class="tf"></form>`); if (o.lead && !o.form) f.append(o.lead);
  const inp = o.lead ? $("input", o.lead) : f.appendChild(el(o.area ? `<textarea rows="2" ${FIELD} aria-label="Your answer"></textarea>` : `<input type="text" ${FIELD} aria-label="Your answer">`));
  const fb = f.appendChild(el('<div class="fb" role="status"></div>')), ck = f.appendChild(el(`<button class="next chk" type="submit">${o.label || "Check"}</button>`)), sh = f.appendChild(el('<button class="sbtn" type="button">Show the answer</button>'));
  if (o.form) { [ck, sh].forEach(x => move(x, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 380)); p.down(); } else o.into ? o.into.append(f) : p.add(f); if (p.live) setTimeout(() => inp.focus({ preventScroll: true }), 80);
  if (o.area) inp.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
  const ans = `Write: <b lang="it">${wd(o.answer)}</b>`;
  return new Promise(res => { let first = true, n = 0;
    f.onsubmit = e => { e.preventDefault(); if (!p.ok(t) || !inp.value.trim()) return;
      if (o.check(inp.value)) { p.won = o.check(inp.value); inp.disabled = true; inp.classList.remove("no"); inp.classList.add("ok"); fb.remove(); ck.remove(); sh.remove(); res(first); return; }
      first = false; n++; if (o.give && n > 1) return give(); inp.classList.remove("no"); void inp.offsetWidth; inp.classList.add("no"); fb.innerHTML = n === 1 ? (o.hint ? o.hint(inp.value) : "Not yet. Try once more.") : ans; if (o.rule) fb.innerHTML += o.rule; p.down(); };
    /* o.give: the answer is just given, and you go on */
    const give = () => { inp.value = o.answer; inp.disabled = true; fb.remove(); ck.remove(); sh.remove(); res(false); };
    sh.onclick = () => { if (!p.ok(t)) return; if (o.give) return give(); first = false; n = 2; fb.innerHTML = ans; sh.remove(); inp.focus({ preventScroll: true }); p.down(); }; });
}
/* say the answer, or type it. "Show me what to say" stands in front of "Speak"; not when the words are on the screen already (o.seen): then "I can't speak" just goes on, without typing. o.heard and o.wrote check, o.answer is shown when it does not work */
function sayOrType(p, o) {
  const t = p.t, d = p.add(el('<div class="sot"></div>')), type = r => { d.innerHTML = ""; return o.seen ? wait(300).then(() => r) : typed(p, { into: d, area: 1, check: o.wrote, hint: o.hint, answer: o.answer }).then(x => x && r); };
  return new Promise(res => { let first = true, n = 0; if (p.mute || root.classList.contains("nomic")) return type(true).then(res);
    const two = d.appendChild(el(`<div class="two">${o.seen ? "" : '<button class="give">Show me what to say</button>'}<button class="mic">${ic(I.mic, 24)}<span class="go1">Speak</span><span class="go2">Listening…</span></button></div>`)), mic = $(".mic", two), gv = $(".give", two), lab = d.appendChild(el('<p class="mn" role="status"></p>')), row = d.appendChild(el('<div class="lks"><button class="sbtn">I can\'t speak right now</button></div>')), ty = $("button", row);
    const show = () => { if (gv) gv.remove(); lab.innerHTML = `Say: <b lang="it">${wd(o.answer)}</b>`; p.down(); };
    ty.onclick = () => { p.mute = true; type(first).then(res); }; if (gv) gv.onclick = () => { first = false; show(); mic.focus({ preventScroll: true }); };
    mic.onclick = async () => { if (!p.ok(t) || mic.classList.contains("rec")) return; mic.classList.add("rec"); lab.textContent = ""; const g = await hear(() => {}); mic.classList.remove("rec"); if (!p.ok(t) || !d.contains(mic)) return;
      if (g === null) return type(first).then(res); if (!g) { lab.textContent = "I heard nothing. Tap and try again."; return; }
      if (o.heard(g)) { p.won = o.heard(g); d.innerHTML = ""; return res(first); }
      if (++n > 1) { first = false; show(); } else lab.textContent = "I didn't catch that. Say it once more."; }; });
}
const GAP = (a, b, w = 7) => el(`<p class="gap" lang="it">${a ? wd(a) + " " : ""}<input type="text" size="${w}" ${FIELD} aria-label="The missing word">${b ? (/^[.,!?]/.test(b) ? "" : " ") + wd(b) : ""}</p>`);

/* hear somebody and tap the right pictures, one or more. bare: no words below the pictures until the answer is right. then: what happens on the screen when it is right, before they react */
const pictures = (bare, then) => (who, q, qEn, title, items, re) => async p => { const t = p.t; p.them(who, q, qEn, { hidden: 1 }).catch(() => {}); const n = p.last; head(p, title);
  const g = p.add(el(`<div class="shop${bare ? " bare" : ""}">${items.map(x => `<button aria-pressed="false" lang="it"${bare ? ` aria-label="${esc(x[1])}"` : ""}>${(ING[x[0]] || x[0]).replace("<svg", '<svg aria-hidden="true"')}<span>${x[1]}</span></button>`).join("")}</div>`)), bs = $$("button", g);
  bs.forEach(b => b.onclick = () => { b.classList.remove("no"); b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); });
  for (;;) { await new Promise(r => p.btn("Check", r, "chk")); p.chk(t); const bad = bs.filter((b, i) => (b.getAttribute("aria-pressed") === "true") !== !!items[i][2]); if (!bad.length) break;
    p.wrong = true; bad.filter(b => b.getAttribute("aria-pressed") === "true").forEach(b => b.classList.add("no")); n.show(); }
  bs.forEach((b, i) => { const d = el(`<div class="pc${items[i][2] ? " ok" : ""}" lang="it"></div>`); d.append(...b.childNodes); $$("span", d).pop().innerHTML = wd(items[i][1]); b.replaceWith(d); }); g.classList.add("said"); n.show(); p.dock.innerHTML = ""; if (then) { await then(p, g); p.chk(t); } await p.them(who, re[0], re[1]); };

/* ---------- the pizza you make yourself (F.make): the dough, the bowls, and what lands on the pizza ---------- */
const DOUGH = `<svg viewBox="0 0 240 240" role="img" aria-label="Your pizza"><defs><radialGradient id="pieA" cx=".45" cy=".4" r=".62"><stop offset=".7" stop-color="#f3dcae"/><stop offset="1" stop-color="#d9a862"/></radialGradient></defs><ellipse cx="122" cy="224" rx="92" ry="9" fill="#000" opacity=".07"/><path d="M120 12c34-2 66 14 86 42s26 66 11 98-46 60-84 66-76-8-99-36S6 116 18 81 66 15 120 12z" fill="url(#pieA)"/><path d="M121 34c27-2 52 11 67 33s19 51 7 75-35 45-64 48-58-6-75-28-20-52-10-78 34-48 75-50z" fill="#f8e8c6"/><g fill="#b97a3b" opacity=".45"><ellipse cx="62" cy="38" rx="8" ry="4" transform="rotate(-40 62 38)"/><ellipse cx="212" cy="104" rx="4" ry="8"/><ellipse cx="168" cy="205" rx="8" ry="4" transform="rotate(-22 168 205)"/><ellipse cx="24" cy="138" rx="4" ry="7"/></g><g transform="translate(-19 -18) scale(1.155)"><g class="top0"></g></g></svg>`;
const LEAF = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="t"><path d="M0-19C13-14 15 6 0 19-15 6-13-14 0-19z" fill="#3f8a3c"/><path d="M0-15V15M0-6l6-4M0-6l-6-4M0 4l6-4M0 4l-6-4" fill="none" stroke="#8cc27c" stroke-width="1.300" stroke-linecap="round"/></g></g>`;
const TOP = {
  salsa: ['<path class="t" d="M120 42c25-2 47 10 61 30s17 46 6 68-32 40-58 43-52-6-67-26-18-46-9-70 30-43 67-45z" fill="#cf3f2a"/>', '<path class="t" style="animation-delay:.08s" d="M84 78q34-28 74-6M70 122q46 30 102 2M94 164q30 12 58-6" fill="none" stroke="#e4614a" stroke-width="7" stroke-linecap="round" opacity=".75"/>'],
  mozzarella: [[92, 80, 17], [146, 72, 14], [172, 112, 16], [120, 116, 18], [74, 124, 14], [100, 160, 16], [150, 156, 15]].map(([x, y, r], i) => `<g class="t" style="animation-delay:${i * 50}ms"><path d="M${x - r} ${y}q-1-${r * .9} ${r}-${r * .8}t${r} ${r * .7}q1 ${r * .8}-${r * .9} ${r * .8}T${x - r} ${y}z" fill="#fffaf0"/><path d="M${x - r * .5} ${y - r * .2}q${r * .5}-${r * .4} ${r} 0" fill="none" stroke="#eadcc2" stroke-width="2" stroke-linecap="round"/></g>`),
  basilico: [LEAF(112, 92, -35), LEAF(154, 128, 50), LEAF(98, 142, 15)],
  olio: ['<path class="t" d="M88 100q26-26 52-8t34 22M80 146q30 22 62 8t30-30" fill="none" stroke="#e8c33c" stroke-width="4" stroke-linecap="round" opacity=".85"/>', '<g class="t" style="animation-delay:.12s" fill="#f0d25a" opacity=".9"><circle cx="134" cy="176" r="4"/><circle cx="66" cy="100" r="3.500"/><circle cx="182" cy="90" r="3"/></g>'] };
const BOWL = {
  salsa: ["la salsa", '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M10 26h60q-2 28-30 28T10 26z" fill="#8fb3c9"/><ellipse cx="40" cy="26" rx="30" ry="9" fill="#cf3f2a"/><path d="M26 25q12-5 26 0" stroke="#e4614a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'],
  mozzarella: ["la mozzarella", '<svg viewBox="0 0 80 60" aria-hidden="true"><ellipse cx="40" cy="52" rx="28" ry="4" fill="#000" opacity=".07"/><path d="M14 36q0-24 26-24t26 24q0 16-26 16T14 36z" fill="#fffdf6" stroke="#dccfb6" stroke-width="1.500"/><path d="M26 26q7-8 17-7" stroke="#e6dac3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'],
  basilico: ["il basilico", '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M40 56q0-14 0-22" stroke="#3f7a35" stroke-width="3" stroke-linecap="round"/><path d="M40 38Q16 40 12 18q24-2 28 20zM40 38q24 2 28-20-24-2-28 20z" fill="#3f8a3c"/><path d="M40 34q-12-14 0-30 12 16 0 30z" fill="#5aa650"/></svg>'],
  olio: ["l'olio"], patate: ["le patate"], latte: ["il latte"], uova: ["le uova"], burro: ["il burro"], zucchero: ["lo zucchero"] };   /* no drawing here: the one in ING */
/* the right things stay in one row, and below them the pizza is made: one thing after the other lands on it */
const baked = keys => async (p, g) => { drop(...$$(".pc:not(.ok)", g)); g.classList.add("row");
  const pie = p.add(el(`<div class="pie">${DOUGH}</div>`)), top = $(".top0", pie); move(pie, [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], 380); p.down(); await wait(calm() ? 0 : 550);
  for (const k of keys) { for (const x of TOP[k]) { top.insertAdjacentHTML("beforeend", x); if (!calm()) await wait(k === "basilico" ? 200 : 20); } if (!calm()) await wait(480); } };

/* a word or a phrase that this learner has met, written or said without help: it counts in the shared memory */
const knew = (p, id, ok) => { if (id && !p.again && !p.spot && LLKnow.stage(id) >= 0) LLKnow.answer(id, ok, false); };

/* ---------- the formats ---------- */
const F = {
  /* "Ascolta e abbina", exactly the one of the lessons (matchHTML in ll-parts.js): 4 sounds on the left, the meanings on the right. "I can't listen right now": the Italian words take the place of the sounds */
  match: own => Object.assign(async p => { const back = p.big ? null : LLKnow.due("w", { course: p.sc.course }).find(w => w.en.length < 22 && !own.some(x => LLKnow.id(x[0], x[1]) === w.id)), pairs = shuffle(back ? [...own.slice(0, 3), [back.it, back.en]] : own), bad = new Set();
    p.add(el('<div class="xh xab"><b lang="it">Ascolta e abbina</b></div>')); const box = p.add(el("<div></div>")), t = p.t; let order = shuffle([0, 1, 2, 3]); while (order.some((k, i) => k === i)) order = shuffle(order);
    const s = { m: [], txt: p.deaf, cls: (side, k) => no && no[side] === k ? "wrong" : sel && sel.side === side && sel.k === k ? "sel" : "" }; let sel = null, no = null;
    await new Promise(res => { const hear = k => { if (!s.txt) speak(pairs[k][0]); }, draw = () => { box.innerHTML = matchHTML(pairs, order, 1, s, "", wd); $$(".js-saytext", box).forEach(b => b.onclick = () => speak(b.dataset.t)); const q = $(".js-notlisten", box); if (q) q.onclick = () => { hush(); s.txt = p.deaf = true; sel = no = null; draw(); };
        $$("[data-side]", box).forEach(b => b.onclick = () => { if (!p.ok(t)) return; const side = b.dataset.side, k = +b.dataset.k; no = null;
          if (!sel || sel.side === side) { sel = { side, k }; SFX.tap(); if (side === "it") hear(k); }
          else if (sel.k === k) { s.m.push(k); sel = null; SFX.pick(); hear(k); }
          else { no = { [sel.side]: sel.k, [side]: k }; bad.add(no.it); if (side === "it") hear(k); sel = null; SFX.tap(); const was = no; setTimeout(() => { if (no === was) { no = null; draw(); } }, 800); }
          draw(); if (s.m.length === pairs.length) { p.down(); res(); } }); }; draw(); p.down(); });
    if (!p.again) pairs.forEach((x, i) => LLKnow.answer(LLKnow.id(x[0], x[1]), !bad.has(i), true, { it: x[0], en: x[1], c: p.sc.course })); return !bad.size; }, { words: own.length }),

  order: (it, en, traps, old, re, title) => async p => { const t = p.t; head(p, title || "Tap the words in the right order.", old); cue(p, en);
    const W = it.split(" "), all = [...W, ...traps], L = p.add(el('<div class="lineb" aria-label="Your sentence"></div>')), C = p.add(el(`<div class="chips">${shuffle(all.map((_, i) => i)).map(k => `<button data-k="${k}" lang="it">${esc(all[k])}</button>`).join("")}</div>`)), h = p.add(el('<div class="fb" role="status"></div>')); let o = [], first = true, n = 0, busy = false;
    await new Promise(res => { const draw = () => { L.innerHTML = ""; o.forEach(k => { const b = el(`<button lang="it">${esc(all[k])}</button>`); b.onclick = () => { if (busy) return; o = o.filter(x => x !== k); draw(); }; L.append(b); }); $$("button", C).forEach(c => { const u = o.includes(+c.dataset.k); c.disabled = u; c.classList.toggle("used", u); }); };
      $$("button", C).forEach(c => c.onclick = () => { if (busy || !p.ok(t)) return; o.push(+c.dataset.k); speak(all[+c.dataset.k]); draw(); if (o.length < W.length) return;
        const k = o.findIndex((x, i) => all[x] !== W[i]); if (k < 0) return res();
        busy = true; first = false; n++; $$("button", L).slice(k).forEach(b => b.classList.add("no")); setTimeout(() => { busy = false; o = o.slice(0, k); draw(); h.innerHTML = n > 1 ? `Build: <b lang="it">${wd(it)}</b>` : "The start is right. Look again at the rest."; if (!k && n < 2) h.textContent = "Not yet. How does it start?"; }, 850); }); });
    drop(C); h.remove(); L.remove(); if (!re) good2(p, it, en); else { p.me(it, en); speak(it); p.chk(t); await p.them(re[0], re[1], re[2]); } return first; },

  gap: (a, w, b, en, o = {}) => async p => { head(p, "Write the missing word.", o.old); const s = [a, w].filter(Boolean).join(" ") + (b ? (/^[.,!?]/.test(b) ? "" : " ") + b : "");
    const W = [w, ...(o.alts || [])], box = el(o.who ? `<div class="th wide${p.tone(o.who)}">${av(o.who)}<div class="bub"><span class="nm">${P[o.who].n}</span></div></div>` : `<div></div>`); (o.who ? $(".bub", box) : box).append(GAP(a, b, w.length + 1), el(`<p class="cu2">${esc(en)}</p>`));
    const r = await typed(p, { lead: box, answer: w, check: v => W.some(x => near(nw(v).join(""), nw(x).join(""))), hint: () => `Not yet. It starts with <b class="in" lang="it">${esc(w.slice(0, 2))}</b>` }); knew(p, wordOf(w), r); speak(s, o.who); return r; },

  choose: (it, en, opts, who) => async p => { const t = p.t; head(p, "Which sentence do you hear?"); const s = sound(p, it, who), g = p.add(el(`<div class="chs">${opts.map(x => `<button lang="it">${esc(x)}</button>`).join("")}</div>`)); let first = true;
    await new Promise(res => $$("button", g).forEach((b, i) => b.onclick = () => { if (!p.ok(t)) return; if (opts[i] === it) { b.classList.add("ok"); $$("button", g).forEach(x => x.replaceWith(el(`<div class="rd ${x.className}" lang="it"><span>${wd(x.textContent)}</span></div>`))); res(); } else { first = false; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 900); s.play(1); } })); drop(s); good2(p, it, en, who); return first; },

  /* the sentence stays where it is: only the wrong word changes, slowly, into a box to type in */
  fix: (it, bad, right, en) => async p => { const t = p.t, T = it.split(" "), end = (T[bad].match(/[.,!?]+$/) || [""])[0], hd = head(p, "One word is wrong. Tap it."); let first = true, fixed = () => {};
    const f = p.add(el(`<form class="tf"><p class="gap toks" lang="it">${T.map(w => `<button type="button">${esc(w)}</button>`).join(" ")}</p><p class="cue">${esc(en)}</p></form>`)), g = $(".toks", f), W = $$("button", g);
    await new Promise(res => W.forEach((b, i) => b.onclick = () => { if (!p.ok(t)) return; if (i !== bad) { first = false; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 800); return; }
      const w = b.offsetWidth, rest = [...W.filter(x => x !== b), $(".cue", f)], spot = x => { const r = x.getBoundingClientRect(); return [r.left, r.top]; }, was = calm() ? [] : rest.map(spot);
      b.textContent = right; const wide = Math.max(56, b.offsetWidth - 4) + "px"; b.textContent = T[bad];
      const n = el(`<span class="turn" style="width:${wide}"><input type="text" size="${right.length + 1}" ${FIELD} aria-label="The right word"><s aria-hidden="true" style="width:${w}px">${esc(T[bad].slice(0, T[bad].length - end.length))}</s></span>`), inp = $("input", n), old = $("s", n);
      W.forEach(x => { x.onclick = null; x.style.pointerEvents = "none"; x.setAttribute("tabindex", "-1"); }); g.insertBefore(n, b); b.remove(); if (end) g.insertBefore(document.createTextNode(end), n.nextSibling);
      /* the box grows, and the other words slide to their new place at the same speed, also when one goes to the next line */
      was.forEach((o, i) => { const q = spot(rest[i]), x = o[0] - q[0], y = o[1] - q[1]; if (x || y) move(rest[i], [{ transform: `translate(${x}px,${y}px)` }, { transform: "none" }], 420); });
      move(inp, [{ width: w + "px", background: "#fff", borderColor: "#e2d7c4" }, { width: wide }], 420);
      move(old, [{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0 }], 520); setTimeout(() => old.remove(), calm() ? 0 : 510); fixed = () => W.forEach((x, i) => { if (i !== bad) x.replaceWith(el(`<span class="tk">${wd(T[i])}</span>`)); });
      $("b", hd).textContent = "Now write it right."; move(hd, [{ opacity: 0 }, { opacity: 1 }], 320); inp.focus({ preventScroll: true }); res(); }));
    const r = await typed(p, { form: f, lead: g, answer: right, check: v => nw(v).join("") === nw(right).join("") }); fixed(); speak([...T.slice(0, bad), right + end, ...T.slice(bad + 1)].join(" ")); return r && first; },

  dict: (it, en, who, old) => async p => { head(p, "Write what you hear.", old); const s = sound(p, it, who, 1);
    const r = await typed(p, { area: 1, answer: it, check: v => fits(v, [it]), hint: v => holes(v, [it]) }); drop(s, $(".tf", p.box)); good2(p, it, en, who); return r; },

  /* it = one sentence or a list ANS(…) */
  say: (en, it, o = {}) => { const A = Array.isArray(it) ? it : VAR[it] || [it]; return Object.assign(async p => { head(p, o.title || "Say it in Italian.", o.old); const t = p.t, [r] = await sayThis(p, en, A); knew(p, "p:" + A[0], r); p.chk(t); if (o.re) await p.them(o.who, o.re[0], o.re[1]); return r; }, { all: A }); },

  /* somebody asks something, and you say the English sentence in Italian. A = ANS(…), all good answers */
  answer: (who, q, qEn, en, A, re) => Object.assign(async p => { const t = p.t; p.them(who, q, qEn, { hidden: 1 }).catch(() => {}); const n = p.last; head(p, "Answer in Italian.");
    const [r] = await sayThis(p, en, A); knew(p, "p:" + A[0], r); n.show(); p.chk(t); if (re) await p.them(who, re[0], re[1]); return r; }, { all: A }),

  price: (it, en, num, who, old, title) => async p => { head(p, title || "Listen. How much is it?", old); const s = sound(p, it, who, 1), box = el(`<div><p class="gap prc"><input type="text" inputmode="decimal" size="6" autocomplete="off" aria-label="The price"> €</p></div>`), show = String(num.toFixed(2)).replace(".", ",");
    const r = await typed(p, { lead: box, give: 1, answer: show, check: v => Math.abs(parseFloat(v.replace(",", ".").replace(/[^0-9.]/g, "")) - num) < .001, hint: () => "Not that one. Listen again, slower." }); drop(s); good2(p, it, en, who); return r; },

  /* you write back. L: the English sentences to write, each with all good answers: [["I'm at the pizzeria.", ANS(…)], …]. A tick shows which ones are there */
  msg: (who, q, qEn, L, re) => Object.assign(async p => { const t = p.t; p.them(who, q, qEn).catch(() => {}); head(p, "Write back in Italian:");
    const U = p.add(el(`<ul class="tks">${L.map(x => `<li>${esc(x[0])}</li>`).join("")}</ul>`)), li = $$("li", U), en = L.map(x => x[0]).join(" "), test = v => L.map((x, i) => { const y = inside(v, x[1]); li[i].classList.toggle("on", y); return y; }).every(Boolean);
    const w = typed(p, { area: 1, label: "Send", answer: L.map(x => x[1][0]).join(" "), check: test, hint: v => { const k = L.findIndex(x => !inside(v, x[1])); return `Not everything is ticked yet. How do you say “${esc(L[k][0])}”?`; } }), a = $("textarea", p.box); a.oninput = () => test(a.value); const r = await w, v = a.value.trim(); drop($(".tf", p.box), U); p.me(v, en); p.chk(t); await p.them(who, re[0], re[1]); return r; }, { all: L.flatMap(x => x[1]) }),

  /* somebody needs something: here sits the grammar step of this learner. It is a small conversation: somebody speaks (the fox in a miniscene, the waiter in a big scene),
     you answer in your own bubble, where one word is missing (white, and green when it is right), and they react */
  gram: n => async p => { const g = gramStep(n, p), t = p.t, from = p.big || g.kind ? g.who : "volpe"; p.them(from, g.f[0], g.f[1]).catch(() => {});
    head(p, from === g.who ? `Answer ${P[from].to || P[from].n}.` : "Help the fox.");
    const [a, w, b] = g.gap, s = [a, w].filter(Boolean).join(" ") + (/^[.,!?]/.test(b) ? "" : " ") + b, box = el('<div class="me ask"></div>'); box.append(GAP(a, b, w.length + 1), el(`<p class="cu2">${esc(g.en)}</p>`));
    const r = await typed(p, { lead: box, answer: w, check: v => [w, ...(g.alts || [])].some(x => nw(v).join("") === nw(x).join("")), hint: () => "", rule: `<div class="spot"><b>Grammar Spotlight: Refresher</b>${g.r}</div>` }); if (g.met && !p.again) LLKnow.answer("g:" + g.id, r, false);
    /* the same bubble, now finished: it stays in its place, with the English open */
    $(".tf", p.box).remove(); const m = p.me(s, g.en), k = $(".mine", m); m.style.animation = "none"; move(m, [{ background: "#fff", borderColor: "#e2d7c4" }, { background: "#cfe5cc", offset: .5 }, {}], 700); k.classList.add("on"); k.setAttribute("aria-expanded", "true");
    speak(s); p.chk(t); await p.them(g.who, g.re[0], g.re[1]); return r; },

  /* say one of the answers, or tap it. opts: { it, en, re, reEn } with no:1 for the ones that do not fit.
     simple = 1: the first exercise of a big scene. Two short answers, only to tap, and everything is there at once */
  reply: (who, q, qEn, opts, title, simple) => Object.assign(async p => { head(p, title || `Answer ${P[who].to || P[who].n}.`); const z = p.them(who, q, qEn); simple ? z.catch(() => {}) : await z; await p.reply(opts, { who, tap: simple }); }, { simple }),

  /* listen and take the right things. items: [drawing, "il sale", 1 = take it] */
  list: pictures(0),
  pics: pictures(1),

  /* somebody repeats your order with a mistake: hear it and tap it. Then a new exercise below it: put it right. o: { title, lines, bad, ask, en, A: ANS(…), re } */
  slip: (who, q, qEn, o) => Object.assign(async p => { const t = p.t; p.them(who, q, qEn, { hidden: 1 }).catch(() => {}); const n = p.last; head(p, `What did ${P[who].sub || "he"} get wrong? Tap it.`);
    const s = p.add(el(`<div class="slip"><h5>${o.title}</h5>${o.lines.map(x => `<button>${x}</button>`).join("")}</div>`));
    await p.tap($$("button", s), i => i === o.bad); p.chk(t); n.show(); await p.part(); p.chk(t); head(p, o.ask || `Tell ${P[who].to || P[who].n}.`);
    const [r] = await sayThis(p, o.en, o.A); if (!r) p.wrong = true; p.chk(t); await p.them(who, o.re[0], o.re[1]); }, { all: o.A }),

  /* two people talk: whose is it? talk: [[who, it, en]…], things: [{ pic, label, who:0|1 }], names: the two people */
  whose: (talk, title, names, things) => async p => { const t = p.t, N = []; for (const [w, i, e] of talk) { const n = await p.them(w, i, e, { hidden: 1 }); if (n.sb) n.sb.remove(); N.push(n); await n.voice; p.chk(t); }
    const show = () => N.forEach(x => x.show()), cb = deaf(p, show); head(p, title);
    const ds = things.map(d => p.add(el(`<div class="dish">${d.pic}<div><b>${d.label}</b><div class="seg">${names.map(x => `<button aria-pressed="false">${x}</button>`).join("")}</div></div></div>`))); if (p.big) { p.hold = false; p.down(); }
    await Promise.all(ds.map((d, i) => p.tap($$("button", d), k => k === things[i].who))); p.chk(t); cb.remove(); show(); if (!p.big) await wait(1500); },

  /* a conversation with two to four people, one after the other. No hurry: they wait. Everything you said stays on the screen, as in every chat. L: [[who, it, en, [[answer, English, 1 = right]…]]…] */
  people: (L, title) => async p => { head(p, title || "Listen and answer."); for (const [w, it, en, A] of L) { const n = await p.them(w, it, en, { hidden: 1 }), t = p.t;
      await p.reply(A.map(a => ({ it: a[0], en: a[1], no: !a[2] })), { who: w }); n.show(); p.chk(t); } },

  /* you make a pizza: somebody says what goes on it, you take the right things (as with the shopping list), and then the pizza is made before your eyes. items: [[name of BOWL, 1 = it goes on the pizza], ...]; made: in which order things land on it */
  make: (who, q, qEn, title, items, made, re) => pictures(0, baked(made))(who, q, qEn, title, items.map(([k, ok]) => [BOWL[k][1] || k, BOWL[k][0], ok]), re),

  /* read a menu or a list and tap the right line. Then a new exercise below it: ask for it. o: { title, lines:[[name, price, small text]], ok, then, en, A: ANS(…), re } */
  menu: (who, q, qEn, ask, o) => Object.assign(async p => { const t = p.t; p.them(who, q, qEn).catch(() => {}); head(p, ask); const s = p.add(el(`<div class="slip"><h5>${o.title}</h5>${o.lines.map(x => `<button><span>${x[0]}<small>${x[2]}</small></span>${x[1]}</button>`).join("")}</div>`));
    await p.tap($$("button", s), i => i === o.ok); p.chk(t); await p.part(); p.chk(t); head(p, o.then);
    const [r] = await sayThis(p, o.en, o.A); if (!r) p.wrong = true; p.chk(t); await p.them(who, o.re[0], o.re[1]); }, { all: o.A }),

  /* the sentence starts with 2 blanks and one list of words. Every word fits in both places: a tap puts it in the blue blank, a tap on a blank chooses that blank.
     So every pair of good words, in both orders, has to be a good sentence. A word with a third thing is a trap: ["buonissimo", "delicious", 1], the wrong ending for this noun; rule = one short English line why it does not fit. sentence(a, b) and english(a, b) build it; re([i, k]) = what they say back */
  opinion: (who, q, qEn, W, sentence, english, re, rule) => async p => { const t = p.t; p.them(who, q, qEn).catch(() => {}); const h = head(p, "What do you think? Fill in the blanks."), d = p.add(el("<div class='tua'></div>")); let V = [-1, -1], on = 0, done;
    d.innerHTML = `<p class="sent" lang="it"></p><div class="chips" lang="it">${W.map(x => `<button>${x[0]}</button>`).join("")}</div><div class="fb" role="status"></div>`;
    const S = $(".sent", d), C = $$("button", $(".chips", d)), full = () => V[0] > -1 && V[1] > -1, it = () => sentence(W[V[0]][0], W[V[1]][0]), both = new Promise(r => { done = r; }),
      hole = k => `<button class="hole${k === on ? " on" : ""}" aria-label="${V[k] < 0 ? "blank" : esc(W[V[k]][0])}">${V[k] < 0 ? "" : esc(W[V[k]][0])}</button>`,
      draw = () => { S.innerHTML = esc(sentence("\u0001", "\u0002")).replace("\u0001", () => hole(0)).replace("\u0002", () => hole(1)); $$(".hole", S).forEach((x, k) => x.onclick = () => { on = k; draw(); }); C.forEach((x, i) => x.setAttribute("aria-pressed", V.includes(i))); if (full()) { if (!p.mute && !root.classList.contains("nomic")) $("b", h).textContent = "Now say it."; done(); } };
    C.forEach((x, i) => x.onclick = () => { if (W[i][2]) { p.wrong = true; x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 900); speak(W[i][0]); $(".fb", d).textContent = rule; p.down(); return; } $(".fb", d).textContent = ""; const k = V.indexOf(i), was = full(); if (k === on && was) return speak(W[i][0]);
      if (k > -1 && !was) { V[k] = -1; on = k; return draw(); }   /* a word that is in the sentence goes out again */
      if (k > -1) V[k] = V[on];                                   /* both full: the two words change places */
      V[on] = i; if (V[1 - on] < 0) on = 1 - on; speak(W[i][0]); draw(); });
    draw(); await both; p.chk(t);
    await sayOrType(p, { seen: 1, get answer() { return it(); }, heard: g => said(g, [it()]), wrote: v => fits(v, [it()]), hint: v => holes(v, [it()]) }); p.chk(t); drop(d, ...$$(".sot", p.box)); h.remove();
    p.me(it(), english(W[V[0]][1], W[V[1]][1])); speak(it()); p.chk(t); await p.them(who, ...re(V)); }
};

/* the formats in which you type. They come in the second half of a scene, with words that you met before. tools/check.py reads this mark */
["gap", "fix", "dict", "price", "msg", "gram"].forEach(k => { const f = F[k]; F[k] = (...a) => Object.assign(f(...a), { types: 1 }); });
/* for tools/check.py: the sentence to hear, and which word is wrong */
{ const c = F.choose, x = F.fix; F.choose = (...a) => Object.assign(c(...a), { hear: a[0] }); F.fix = (it, bad, right, en) => Object.assign(x(it, bad, right, en), { bad: [nw(it)[bad], bad, nw(right)[0]] }); }
/* one short line of the story above an exercise (big scene) */
const LINE = (it, en, f) => Object.assign(async p => { p.html(PARA(it, en)); return f(p); }, f);

/* ---------- the grammar step of the learner ----------
   RULE = the short reminder after a mistake, per step of the grammar path (ll-grammar.js). A step without a rule here is never asked.
   Each course file adds its own lines to GRAM: { id, at:["street", …], f:[what the fox says (at a place of a big scene: what "who" says to you), English], who, gap:[before, word, after], alts, en, re:[answer, English] } */
const RULE = {
  "g01.1": "Words ending in -o change to -i, words ending in -a change to -e.",
  "g41.1": "Il for a masculine word, la for a feminine word.",
  "g41.2": "For many: il becomes i, la becomes le.",
  "g08.1": "C'è means there is, for one thing. Ci sono means there are, for many.",
  "g43.1": "Non means not and goes before the verb. No is an answer, as in English.",
  "g05.1": "A describing word matches its noun: piccolo for a masculine word, piccola for a feminine word.",
  "g03.2": "For I the verb ends in -o, for you it ends in -i.",
  "g43.2": "Chi asks who, for a person. Dove asks where, for a place."
};
const GRAM = [];
/* a short way to write those lines: GR("place" or ["place", "place"], [[step, first line, English, who, before, word, after, English, answer, English, other good words], …]) */
const GR = (at, L) => L.forEach(([id, f, fEn, who, a, w, b, en, r, rEn, alts]) => GRAM.push({ id, at: [].concat(at), f: [f, fEn], who, gap: [a, w, b], en, re: [r, rEn], alts }));
/* the step of this learner: the one that is due, or else the weakest one that is not mastered yet. Nothing met? Then the step that the scene asks for.
   First the lines of this scene (sc.at), then those of the kind of place (sc.kind, places.js) */
const gramStep = (want, p) => { const lines = id => { const L = GRAM.filter(g => g.id === id && g.at.includes(p.sc.at)); return L.length ? L : GRAM.filter(g => g.id === id && g.at.includes(p.sc.kind)).map(g => ({ ...g, kind: 1 })); };
  const can = Object.keys(RULE).filter(id => lines(id).length && !(p.usedG || []).includes(id)).map(id => "g:" + id), next = LLKnow.due("g", { among: can })[0] || LLKnow.list("g").filter(x => can.includes(x.id) && x.n < 3).sort((x, y) => x.n - y.n)[0];
  p.gs = p.gs || {}; const id = p.again ? p.gs[want] : next ? next.id.slice(2) : want; p.gs[want] = id; p.usedG = [...(p.usedG || []), id];
  /* more than one line for this step here? Then each scene of the course gets another one */
  const L = lines(id); return { ...L[(p.sc.n || 0) % L.length], r: RULE[id], met: LLKnow.stage("g:" + id) >= 0 }; };

/* ---------- the phrase spot ----------
   PHR("place", "start" | "middle" | "end", [[phrase, who, what they say, English, what they say back, English], …]): the lines of a place are in places.js, those with the flavour of one story in its course file.
   F.phrase("end") in a miniscene: one short extra exercise, only when a phrase of this learner that fits here is due. F.phrase("end", F.order(…)) in a big scene: with the exercise that stands there for everybody else.
   What is asked grows with the learner: choose the answer, put the words in order, say or write it */
const PHRL = []; function PHR(at, when, L) { L.forEach(([it, who, q, qEn, re, reEn]) => PHRL.push({ at, when, id: "p:" + it, it, who, q, qEn, re: [re, reEn] })); }
const fillings = (sc, when) => { const own = PHRL.filter(x => x.at === sc.at && x.when === when); return [...own, ...PHRL.filter(x => x.at === sc.kind && x.when === when && !own.some(o => o.id === x.id))]; };
const phraseStep = x => { const c = LLCore.P[x.id], n = LLKnow.stage(x.id), W = x.it.split(" "), last = n > 1 || (n === 1 && W.length < 3);
  const near = shuffle(Object.values(LLCore.P).filter(p => p.id !== x.id && p.sit !== "scene" && !c.clash.includes(p.id))), A = near.filter(p => LLKnow.stage(p.id) >= 0), other = [...A, ...near.filter(p => !A.includes(p))].slice(0, 2);
  const traps = [...new Set(near.flatMap(p => p.it.replace(/[.,!?…]/g, "").split(" ")))].filter(w => /^[a-zà-ÿ]{2,8}$/.test(w) && !W.some(y => norm(y) === norm(w))).slice(0, 2);
  const f = last ? F.answer(x.who, x.q, x.qEn, c.en, ANS(x.it), x.re)
    : n === 1 ? async p => { await p.them(x.who, x.q, x.qEn); return F.order(x.it, c.en, traps, "", [x.who, ...x.re], `Answer ${P[x.who].to || P[x.who].n}. Tap the words in the right order.`)(p); }
    : F.reply(x.who, x.q, x.qEn, shuffle([{ it: x.it, en: c.en, re: x.re[0], reEn: x.re[1] }, ...other.map(o => ({ it: o.it, en: o.en, no: 1 }))]));
  return async p => { p.spot = true; const r = await f(p), ok = r !== false && !p.wrong; p.spot = false; if (!p.again) LLKnow.answer(x.id, ok, !last); return r; }; };
F.phrase = (when, other) => ({ when, other, spot: sc => { const L = fillings(sc, when), d = LLKnow.due("p", { among: L.map(x => x.id) })[0]; return d ? phraseStep(L.find(x => x.id === d.id)) : other || null; } });
/* the exercises of one scene, with its phrase spot filled for this learner */
const stepsOf = S => S.steps.map(f => f.spot ? f.spot(S) : f).filter(Boolean);

/* the scenes of the courses: each scenes/<course>.js adds its own. { at, steps, end } */
const SCENES = {};

/* ---------- the miniscene: one exercise per screen, and the next one comes by itself ---------- */
class Mini extends Phone {
  start() { this.t = ++this.tok; this.r.classList.add("mini"); this.bar(0); this.card = this.talk; this.loop(); }
  /* the answers come right under the question */
  place() { const d = el('<div class="dock inl"></div>'); this.card.append(d); return d; }
  /* the old exercise leaves before the new one comes */
  async out() { if (move(this.card, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(-22px)" }], 180, { fill: "forwards", easing: "ease-in" })) await wait(170); }
  screen() { this.gy = null; this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.talk.scrollTop = 0; this.card = this.talk.appendChild(el('<div class="mx"></div>')); return this.card; }
  async loop() {
    const t = this.t, L = this.sc.steps, miss = []; let done = 0;
    try { for (let i = 0; i < L.length; i++) { this.bar(done / L.length); if (i) await this.out(); this.screen(); if (!i && this.sc.from) this.card.append(el(this.sc.from)); this.wrong = false;
        const ok = await L[i](this) !== false && !this.wrong; this.chk(t); if (ok) done++; else miss.push(L[i]); this.bar(done / L.length); await this.rest(); this.chk(t); }
      this.again = true; for (const x of miss) { await this.out(); this.screen(); await x(this); this.chk(t); this.bar(++done / L.length); await this.rest(); this.chk(t); }
      this.bar(1); await this.out(); this.screen(); this.sc.end(this); this.over = true; ACTIVE = null; this.btn("Done", this.sc.won);
    } catch (e) { if (e !== "stop") throw e; }
  }
}

/* ---------- the big scene: one long page, like a lesson ----------
   It opens the way a lesson opens: the photo fills the screen, and "Azione!" scrolls down to the first part. Then story lines, photos and exercises.
   scene.cover = { ph, line }, with steam: 1 when there is hot food in the photo; scene.story = { number of the exercise: { title, label, ph, it, en } }: the story before that exercise. title = a new chapter, with a big title as in a lesson; label = a small line above a photo in the same chapter; without ph the exercise itself is the picture.
   One of them has fact: [it, en], a surprising fact from the course ("Lo sapevi?").
   The first line (0) and the first exercise stand together on the screen. That exercise is simple: F.reply(…, title, 1).
   ph = [address, what you see, [name + licence, address], which part of the photo] */
const PARA = (it, en) => `<div class="lp" role="button" tabindex="0" data-it="${esc(it)}" data-say="${esc(it)}">${wd(it)}<span class="en">${esc(en)}</span></div>`;
/* a photo always has its credit: [name, address] */
const CRED = c => `<a class="cred" href="${c[1]}" target="_blank" rel="noopener">Photo: ${esc(c[0])}</a>`;
const PHO = (src, alt, c, pos) => `<figure class="lph"><div><img src="${src}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ""}></div>${CRED(c)}</figure>`;

class Lesson extends Phone {
  start() { this.t = ++this.tok; this.big = true; this.card = null; this.r.classList.add("les"); this.bar(0); this.sc.cover ? this.hero(this.sc.cover) : this.loop(); }
  /* the same opening as a lesson */
  hero({ ph: [src, alt, c, pos], line, steam }) {
    const T = this.talk, h = el(`<div class="hero"><img class="himg" src="${src}" alt="${esc(alt)}" style="object-position:${pos || "50% 50%"}">${steam ? '<div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>' : ""}${CRED(c)}<div class="herotext"><p class="kicker">${ic(LS.CIAK, 17)}Italian in Action</p><h1 lang="it">${wd(this.sc.title)}</h1><p class="titleen">${esc(this.sc.titleEn)}</p><p class="hlede">${esc(line)}</p></div><button class="next ice" lang="it">Azione!</button></div>`), R = this.r.classList; T.append(h); R.add("onhero", "dark");
    const see = () => R.toggle("dark", h.offsetHeight - T.scrollTop > this.head); T.addEventListener("scroll", see, { passive: true });
    $(".next", h).onclick = e => { this.take(); h.style.height = h.offsetHeight + "px"; e.currentTarget.remove(); R.remove("onhero"); this.loop(); };
  }
  /* the bar at the top lies over the page */
  get head() { return $(".top", this.r).offsetHeight; }
  /* a photo and one line of the story, and the exercise right below it, so no part of the page looks empty. hold: the page stays at the photo until the learner touches it */
  tale(s) { this.hold = true; this.r.addEventListener("pointerdown", () => { this.hold = false; }, { once: true });
    this.html(`${s.title ? `<h2 class="lh" lang="it">${wd(s.title)}</h2>` : s.label ? `<p class="lab" lang="it">${wd(s.label)}</p>` : ""}${s.ph ? PHO(...s.ph) : ""}${PARA(s.it, s.en)}${s.fact ? `<div class="fact"><p class="lab" lang="it">Lo sapevi?</p>${PARA(...s.fact)}</div>` : ""}`).classList.add("tl1"); }
  place() { const d = el('<div class="dock inl"></div>'); this.card.append(d); return d; }
  /* a little too high for the screen? Then the photo gives up exactly that much, so nobody has to scroll for the last bit. What is really longer still scrolls */
  fit() { const c = this.card, d = c && $(".tl1 .lph div", c); if (!d) return; const now = d.offsetHeight, goal = this.ph && this.ph.d === d ? this.ph.h : now, over = Math.ceil(c.offsetHeight - now + goal - (this.talk.clientHeight - this.head));
    if (over > 0 && goal - over >= 84) { this.ph = { d, h: goal - over }; d.style.height = goal - over + "px"; } }
  down() { const c = this.card; if (!c) return; requestAnimationFrame(() => { this.fit(); const T = this.talk, h = this.head, end = T.scrollHeight - T.clientHeight, top = c.offsetTop - h; this.glide(Math.min(end, Math.max(T.scrollTop, !this.hold && !this.last && c.offsetHeight > T.clientHeight - h ? end : top))); }); }
  /* the button takes room at the bottom: keep the last line in sight */
  btn(...a) { const b = super.btn(...a); this.hold = false; this.down(); return b; }
  async loop() {
    const t = this.t, L = this.sc.steps;
    try { for (let i = 0; i < L.length; i++) { this.bar((i + .3) / L.length); this.card = el('<div class="lcard"></div>'); this.talk.append(this.card); const s = (this.sc.story || {})[i]; if (s) this.tale(s); this.wrong = false; const ok = await L[i](this) !== false && !this.wrong; this.chk(t); this.bar((i + 1) / L.length); $$(".dock.inl", this.card).forEach(x => x.remove()); if (i < L.length - 1) await this.go("Continua ↓"); }
      this.over = true; ACTIVE = null; this.btn("Done", this.sc.won); } catch (e) { if (e !== "stop") throw e; }
  }
  html(h) { const w = el(`<div>${h}</div>`); this.add(w); $$(".lp", w).forEach(b => { const it = b.dataset.it; b.onclick = e => { if (e.target.closest(".w")) return; b.classList.toggle("on"); speak(it); if (w.parentNode === this.box) this.down(); }; }); return w; }
}
const confetti = p => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const c = el(`<div class="conf" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 29) % 100}%;background:${["#2f6aa8", "#f2c14e", "#2f8060", "#d9442b", "#8fc3dd"][i % 5]};animation-delay:${(i % 9) * .09}s;transform:rotate(${i * 40}deg)"></i>`).join("")}</div>`); p.r.append(c); setTimeout(() => c.remove(), 3200); };
