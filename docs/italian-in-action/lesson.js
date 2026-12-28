/* The big scene: story cards that move down, moving drawings, an exercise on every page. */
const puff = (x, y, c = "") => `<g class="puff ${c}"><ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#fff"/></g>`;
const cloth = (x, y, c, d) => `<g class="cloth" style="animation-delay:${d}s;transform-origin:${x + 9}px ${y}px"><path d="M${x} ${y}h18l1 24q-10 4-20 0z" fill="${c}"/></g>`;
const win = (x, y, c = "#6b4a3a") => `<rect x="${x}" y="${y}" width="15" height="23" rx="2" fill="#4c6b7a"/><path d="M${x - 6} ${y}h6v23h-6zM${x + 15} ${y}h6v23h-6z" fill="${c}"/>`;
/* a street in Naples today: you walk in it, with the fox in your backpack */
const STREET = `<div class="lfig"><svg viewBox="0 0 400 270" role="img" aria-label="A drawing: you walk through a narrow street in Naples with the fox in your backpack. A Vespa passes and Vesuvius is behind.">
<rect width="400" height="270" fill="#8fc3dd"/><circle cx="262" cy="42" r="17" fill="#fbe3a0"/>
<path d="M96 158l74-76q10-8 18 0l10 6q8-7 16 0l78 70z" fill="#7a86a6"/>${puff(194, 74)}${puff(203, 66, "b")}${puff(190, 60, "c")}
<path d="M120 158h170v20H120z" fill="#b9c9a8"/>
<path d="M0 0h104v214L0 250z" fill="#e0955c"/><path d="M104 30h30v170l-30 14z" fill="#d9b06a"/>
<path d="M400 0h-98v214l98 36z" fill="#e9c98b"/><path d="M302 34h-28v168l28 12z" fill="#c9785a"/>
${win(16, 28)}${win(62, 28)}${win(16, 84)}${win(62, 84)}${win(322, 28, "#4f7a5a")}${win(366, 28, "#4f7a5a")}${win(322, 84, "#4f7a5a")}${win(366, 84, "#4f7a5a")}
<path d="M104 62q96 26 198 0M104 112q96 24 198 0" fill="none" stroke="#fff" stroke-width="1.500"/>
${cloth(130, 69, "#fff", 0)}${cloth(158, 73, "#d9584a", .5)}${cloth(190, 75, "#fff", .9)}${cloth(222, 73, "#5b8fb8", .3)}${cloth(254, 68, "#f2c14e", .7)}
<path d="M0 250l134-50h140l126 50v20H0z" fill="#b9a68c"/><path d="M150 206h108M128 220h152M96 236h212" stroke="#a49277" stroke-width="2"/>
<g><path d="M8 150h80v76l-80 28z" fill="#5a2f1e"/><path d="M2 142h94v16q-8 9-16 0-8 9-16 0-8 9-16 0-8 9-16 0-8 9-16 0-7 9-14 0z" fill="#c8442f"/><text x="49" y="138" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#fff">PIZZA</text><circle cx="34" cy="196" r="15" fill="#dc9f55"/><circle cx="34" cy="196" r="11" fill="#d9442b"/><circle cx="66" cy="190" r="13" fill="#dc9f55"/><circle cx="66" cy="190" r="9.500" fill="#d9442b"/><path d="M8 212l80-12v8l-80 13z" fill="#e8c48f"/></g>
<g class="vespa"><g transform="translate(0 202)"><circle cx="8" cy="20" r="7" fill="#2b2622"/><circle cx="44" cy="20" r="7" fill="#2b2622"/><path d="M2 14q0-13 15-13h4v9h14l5-19h5l3 22q1 7-6 7H8q-6 0-6-6z" fill="#c8332b"/><path d="M8 0h15q3-4-2-4H9q-4 0-1 4z" fill="#3a2a22"/><path d="M36-11h11" stroke="#2b2622" stroke-width="3" stroke-linecap="round"/><path d="M10-3q0-17 9-17t8 13l-3 6z" fill="#2f5f86"/><path d="M21-15l17 5" stroke="#2f5f86" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="-27" r="7" fill="#f3efe6"/></g></g>
<g class="walk"><g transform="translate(208 252)"><rect class="lg1" x="-13" y="-36" width="11" height="36" rx="5" fill="#33476b"/><rect class="lg2" x="2" y="-36" width="11" height="36" rx="5" fill="#2b3c5c"/><path d="M-22-82q22-12 44 0l3 50q-25 8-50 0z" fill="#e8dccb"/><path d="M-22-80q-9 20-6 38M22-80q9 20 6 38" fill="none" stroke="#e8dccb" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-101" r="15" fill="#4a2c1d"/><path d="M-15-101q-1 22 15 22t15-22z" fill="#4a2c1d"/><rect x="-18" y="-76" width="36" height="42" rx="10" fill="var(--v)"/><rect x="-12" y="-56" width="24" height="15" rx="5" fill="var(--v2)"/><g class="peek"><image href="fox.svg" x="-2" y="-106" width="36" height="36"/></g><path d="M-18-68h36" stroke="var(--vd)" stroke-width="3"/></g></g>
</svg></div>`;
const HOT = `<div class="lfig hot"><svg viewBox="0 0 220 150" role="img" aria-label="A drawing: a hot folded pizza in paper, with steam"><path d="M60 78l100-10-34 74q-16 8-32 0z" fill="#fff" stroke="#ddd0b8" stroke-width="2"/><path d="M66 74q44-34 90-8l-16 26q-30 12-60 4z" fill="#e3b06b"/><path d="M74 78q36-20 74-9l-8 13q-28 9-56 4z" fill="#d9442b"/><g fill="#fffdf4"><ellipse cx="98" cy="77" rx="8" ry="4"/><ellipse cx="126" cy="73" rx="8" ry="4"/></g><path d="M110 80q-8-4-7-9 8 2 7 9z" fill="#3c8a45"/><g class="steam" fill="none" stroke="#b9a68c" stroke-width="5" stroke-linecap="round"><path d="M84 50q-9-10 0-19t0-19"/><path d="M110 44q-9-10 0-19t0-19"/><path d="M136 48q-9-10 0-19t0-19"/></g></svg></div>`;
const PARA = (it, en) => `<button class="lp">${esc(it)}<span class="en">${esc(en)}</span></button>`;
const PHO = (src, alt) => `<figure class="lph"><div><img src="${src}" alt="${esc(alt)}"></div></figure>`;

class Lesson extends Phone {
  /* the first page is an exercise already. It waits for your first tap */
  idle() { this.t = ++this.tok; this.card = null; this.mute = false; this.r.classList.add("les"); $(".pic", this.r).style.display = "none"; this.talk.innerHTML = ""; this.dock.innerHTML = ""; this.talk.scrollTop = 0; this.bar(0);
    if (!this.woke) { this.woke = 1; this.r.addEventListener("click", () => { if (ACTIVE !== this && !this.done) this.take(); }, true); } this.done = false; this.loop(); }
  place() { const d = el('<div class="dock inl"></div>'); this.card.append(d); return d; }
  down() { const c = this.card; if (!c || !this.live) return; requestAnimationFrame(() => { const T = this.talk, end = T.scrollHeight - T.clientHeight, top = c.offsetTop - 6; T.scrollTo({ top: Math.min(end, Math.max(T.scrollTop, c.offsetHeight > T.clientHeight ? end : top)), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }); }
  async loop() {
    const t = this.t, L = this.sc.steps;
    try { for (let i = 0; i < L.length; i++) { this.bar((i + .3) / L.length); this.card = el('<div class="lcard"></div>'); this.talk.append(this.card); await L[i](this); this.chk(t); this.bar((i + 1) / L.length); $$(".dock.inl", this.card).forEach(x => x.remove()); if (i < L.length - 1) await this.go("Continua"); }
      ACTIVE = null; this.done = true; if (this.sc.won) this.btn("Done", this.sc.won); else this.btn("Play again", () => this.idle(), "gh"); } catch (e) { if (e !== "stop") throw e; }
  }
  html(h) { const w = el(`<div>${h}</div>`); this.add(w); $$(".lp", w).forEach(b => { const it = b.firstChild.textContent; b.onclick = () => { b.classList.toggle("on"); speak(it); }; }); return w; }
}
const confetti = p => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const c = el(`<div class="conf" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 29) % 100}%;background:${["#2f6aa8", "#f2c14e", "#2f8060", "#d9442b", "#8fc3dd"][i % 5]};animation-delay:${(i % 9) * .09}s;transform:rotate(${i * 40}deg)"></i>`).join("")}</div>`); p.r.append(c); setTimeout(() => c.remove(), 3200); };

/* the big scene of the pizza course */
const BIG = [
  async p => { p.html(`<div class="ltop"><img src="../../images/pizza-da-michele.jpg" alt="A Neapolitan pizza with tomato, mozzarella and basil"><h4 lang="it">Una serata in pizzeria</h4></div>${p.sc.from || ""}`); head(p, "Answer the waiter."); await E.prenotato(p); },
  async p => { p.html(`${PHO("../../images/pizza-pizzaiolo.jpg", "A pizza maker at a wood-fired oven")}${PARA("Il pizzaiolo lavora vicino a voi.", "The pizza maker works near you.")}`); await F.dict("Metto la pizza nel forno con la pala.", "I put the pizza in the oven with the peel.", "venditore")(p); },
  async p => { p.html(`<div class="hungry"><img src="fox.svg" alt="The fox"></div>`); await F.gram(G[2])(p); },
  async p => { p.html(PARA("Al tavolo vicino parlano Anna e Luca.", "At the next table, Anna and Luca are talking.")); await E.tavolo(p); },
  async p => { await E.menu(p); },
  async p => { await F.gram(G[4])(p); },
  async p => { p.html(PARA("Il cameriere ripete l'ordine.", "The waiter repeats the order.")); await E.sbaglia(p); },
  async p => { const t = p.t, w = p.html(`${HOT}${PARA("Attenzione, è caldissima!", "Careful, it's very hot!")}`), st = $(".steam", w); speak("Attenzione, è caldissima!", "cameriere");
    for (let k = 1; k <= 3; k++) { await new Promise(r => p.btn("Soffia!", r, "chk")); p.chk(t); st.style.opacity = 1 - k / 3; st.classList.add("fly"); setTimeout(() => st.classList.remove("fly"), 420); } p.dock.innerHTML = ""; await E.tua(p); },
  async p => { await F.answer("giulia", "Perché si chiama Margherita?", "Why is it called Margherita?", { it: "È il nome della regina.", en: "It's the queen's name.", has: [/regina/], help: "Think of lesson 3. Who is Margherita?", re: ["Ah, che bella storia!", "Oh, what a lovely story!"] })(p); },
  async p => { await E.botta(p); },
  async p => { await FMSG(p); },
  async p => { p.html(`${STREET}${PARA("Torni a casa con la volpe. Buonanotte, Napoli!", "You walk home with the fox. Good night, Naples!")}`); confetti(p);
    p.add(el(`<div class="mend"><h4 lang="it">Ce l'hai fatta!</h4><div class="pbox"><small>Save a phrase</small>${["Un tavolo vicino al forno, per favore.", "La volpe non mangia il formaggio.", "No, una bottiglia d'acqua."].map(x => pline(x, PHR[x])).join("")}</div><div class="card2"><small>Back from all 4 lessons</small>la pizza, il pomodoro, la regina, il basilico, il forno, la pala</div></div>`)); await wait(300); }
];
