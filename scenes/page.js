/* LinguaLecta: the Italian in Action page, and playing a scene on it.
   scenes/                          the page
   scenes/?s=pizza/margherita       opens that scene (from the Library, Home or the course page)
   scenes/?s=…&from=lesson          from a lesson or the course page (from=course): only the scene, never this page. It starts at once and goes back to that lesson or course afterwards
   from = where the close button and "Done" go back to: lesson, course, library, italian. Without it: this page */
const page = $("#page"), Q = new URLSearchParams(location.search), FROM = Q.get("from"), ASKED = LS.BY[Q.get("s")], DIRECT = ASKED && (FROM === "lesson" || FROM === "course"), IMG = "../";
const CHEV = ic('<path d="m9 6 6 6-6 6"/>', 16);
/* on the cards: the light copy of a photo (images/small/), or the big one when there is none */
const thumb = src => `<img src="${IMG + src.replace(/^images\/([\w-]+)\.(avif|jpg)$/, "images/small/$1.avif")}" data-full="${IMG + src}" alt="">`;
addEventListener("error", e => { const i = e.target; if (i && i.dataset && i.dataset.full) { i.src = i.dataset.full; delete i.dataset.full; e.stopImmediatePropagation(); } }, true);
const pick = s => s.img ? thumb(s.img) : `<i class="tpi">${ic(s.topic.d, 24)}</i>`;
const cover = c => thumb(c.photo.src);

/* ---------- the page ---------- */
const srow = s => `<button class="nrow" data-k="${s.k}">${pick(s)}<span><b lang="it">${s.it}</b><span>${s.c.titleIt} · ${s.min} min</span></span>${CHEV}</button>`;
const topRow = s => `<button class="tr1" data-k="${s.k}">${pick(s)}<span><b lang="it">${s.it}</b><span>${s.c.titleIt} · ${s.min} min</span></span><i class="rp">${PLAY}</i></button>`;
const brow = s => `<button class="nrow brow" data-k="${s.k}">${pick(s)}<span><b lang="it">${s.it}</b><span>${s.en} · ${s.min}&nbsp;min</span></span>${LS.played(s) ? '<i class="bdone" aria-label="Played">✓</i>' : CHEV}</button>`;
const SNOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + [0, 60, 120].map(a => `<path transform="rotate(${a} 12 12)" d="M12 2.6v18.8M9.4 4.6 12 7.2l2.6-2.6M9.4 19.4l2.6-2.6 2.6 2.6"/>`).join("") + "</svg>";
const PAW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="6" cy="11" rx="2" ry="2.6"/><ellipse cx="9.7" cy="6.6" rx="2" ry="2.7"/><ellipse cx="14.3" cy="6.6" rx="2" ry="2.7"/><ellipse cx="18" cy="11" rx="2" ry="2.6"/><path d="M12 11.4c-2.6 0-5.2 3.1-5.2 5.4 0 1.7 1.2 2.6 2.6 2.6 1 0 1.7-.5 2.6-.5s1.6.5 2.6.5c1.4 0 2.6-.9 2.6-2.6 0-2.3-2.6-5.4-5.2-5.4z"/></svg>';
const isFr = n => LS.rewardAt(n) === "freeze", rwIc = n => `<i class="ri ${isFr(n) ? "fz" : "an"}">${isFr(n) ? SNOW : PAW}</i>`;
const yours = () => { const n = LS.count(), k = n % 10, to = n - k + 10;
  return `<button class="ys" data-o="all"><span class="ys1"><b>${n}</b><span class="yst">${n === 1 ? "scene" : "scenes"} played</span>${CHEV}</span>
    <span class="ysg"><span class="ysb"><i style="width:${Math.max(3, k * 10)}%"></i></span>${rwIc(to)}</span><span class="ysl">${to - n} more for ${isFr(to) ? "a streak freeze" : "a new animal"}</span></button>`; };
/* new scenes by topic. The page remembers the topic. Known courses first, played scenes last */
const fresh = t => { const R = LS.recommended(); return t.list.filter(s => !R.includes(s)); };   /* what is recommended is not shown twice */
const tops = () => LS.TOPICS.filter(t => fresh(t).length);
const topic = () => { const T = tops(); return T.find(t => t.id === LS.state().topic) || T[0]; };
const topics = () => { const T = topic(), TT = tops(); if (!T) return ""; const o = s => LS.played(s) ? 2 : LS.known(s.c) ? 0 : 1;
  return `<h2>New scenes</h2><div class="bwc">${TT.map(t => `<button data-t="${t.id}" aria-pressed="${t === T}">${ic(t.d, 19)}${t.en}</button>`).join("")}</div><div class="bwl">${fresh(T).sort((a, b) => o(a) - o(b)).map(brow).join("")}</div>`; };
function draw() {
  const R = LS.recommended();
  page.innerHTML = `<a class="back" href="../?go=words">${ic('<path d="m15 6-6 6 6 6"/>', 18)} Italian</a><h1>Italian in Action</h1>${yours()}${R.length ? `<div class="pan rb"><h2>Recommended scenes${R.length > 4 ? `<button data-o="rec">More${CHEV}</button>` : ""}</h2>${topRow(R[0])}${R.slice(1, 4).map(srow).join("")}</div>` : ""}<div class="nws">${topics()}</div>`;
  wire(page); showTopic();
}
const showTopic = () => { const w = $(".bwc"); if (!w) return; const b = $("[aria-pressed=true]", w); w.scrollLeft = b.offsetLeft - w.offsetLeft - (w.clientWidth - b.offsetWidth) / 2; };
function wire(r) {
  $$("[data-k]", r).forEach(b => b.onclick = () => open(LS.BY[b.dataset.k]));
  $$("[data-o]", r).forEach(b => b.onclick = () => sheet(b.dataset.o === "all" ? allHTML() : `<h2>Recommended scenes</h2>${LS.recommended().map(srow).join("")}`));
  $$("[data-t]", r).forEach(b => b.onclick = () => { const x = LS.state(), w = $(".nws"), l = $(".bwc", w).scrollLeft; x.topic = b.dataset.t; LS.save(x); w.innerHTML = topics(); $(".bwc", w).scrollLeft = l; wire(w); showTopic(); $(`[data-t="${b.dataset.t}"]`, w).focus({ preventScroll: true }); });
}

/* ---------- the card that comes up from below ---------- */
let away = null;
function sheet(h, bye) {
  if (away) away(); const was = document.activeElement, s = el(`<div class="shade"><div class="sht" role="dialog" aria-modal="true"><button class="shx" aria-label="Close">×</button>${h}</div></div>`); document.body.append(s); document.body.classList.add("lock");
  const key = e => { if (e.key === "Escape") shut(true); }, shut = away = user => { s.remove(); document.body.classList.remove("lock"); document.removeEventListener("keydown", key); away = null; if (was && was.isConnected) was.focus({ preventScroll: true }); if (user === true && bye) bye(); };
  $(".shx", s).onclick = () => shut(true); s.onclick = e => { if (e.target === s) shut(true); }; document.addEventListener("keydown", key); wire(s); $(".shx", s).focus({ preventScroll: true }); return s;
}
const allHTML = () => { const n = LS.count(), P = LS.state().played, L = LS.BIG.filter(LS.played).sort((a, b) => P[a.k] < P[b.k] ? 1 : -1), z = Math.floor(n / 40) * 40;
  return `<h2>Your scenes</h2><p>${n} played${n > L.length ? `, ${L.length ? n - L.length + " of them" : "all of them"} short ones after a lesson` : ""}</p><div class="lad">${[10, 20, 30, 40].map(x => x + z).map(x => `<span class="${n >= x ? "on" : ""}">${rwIc(x)}<b>${x}</b><small>${n >= x ? "✓ Won" : isFr(x) ? "Freeze" : "Animal"}</small></span>`).join("")}</div>${L.map(s => `<button class="nrow noimg" data-k="${s.k}"><i>✓</i><span><b lang="it">${s.it}</b><span>${s.c.titleIt}</span></span>${CHEV}</button>`).join("")}`; };

/* ---------- opening a scene ----------
   A miniscene (after a lesson) and the big scene of a finished course start at once. The others first show which course they belong to */
const knows = s => !s.big || LS.full(s.c);
const goBack = s => ({ lesson: `../lessons/${s.c.dir}/?l=${s.big ? s.c.lessons[s.c.lessons.length - 1][0] : s.lesson}&then=1`, course: `../lessons/${s.c.dir}/?course=1`, library: "../?go=library", italian: "../?go=words", home: "../" })[FROM];
/* leave = after a scene that came from another page. "replace": the back button of the phone does not open the scene again */
const leave = s => { const to = goBack(s); if (to) location.replace(to); else { history.replaceState(null, "", location.pathname); draw(); } };
function open(s, live = true) {
  if (knows(s)) return play(s, live);
  const d = LS.did(s.c), n = s.c.lessons.length;
  const x = sheet(`<h2 lang="it">${s.it}</h2><p>${s.en} · ${s.min} min</p>
    <div class="cbox"><small>From the course</small><div>${cover(s.c)}<span><b lang="it">${s.c.titleIt}</b><span>${d ? `${d} of ${n} lessons done` : `${n} lessons, not started yet`}</span></span></div>${d ? `<div class="cbar"><i style="width:${100 * d / n}%"></i></div>` : ""}</div>
    ${d ? "" : '<p class="why">This scene uses words from that course. It is easier if you do the course first, but you can also start now.</p>'}
    <button class="vb go1">Azione!</button><a class="vb gh" href="../lessons/${s.c.dir}/">${d ? "Finish the course first" : "Do the course first"}</a>`, () => { if (FROM && !live) leave(s); });
  $(".go1", x).onclick = () => play(s, true);
}
const FILES = {};
const load = dir => FILES[dir] = FILES[dir] || new Promise((ok, no) => { const s = document.createElement("script"); s.src = `${dir}.js`; s.onload = ok; s.onerror = () => { delete FILES[dir]; s.remove(); no(); }; document.head.append(s); });
const fromLine = s => `<div class="frm">${cover(s.c)}<span>From <b lang="it">${s.c.titleIt}</b>${s.big ? "" : `, lesson ${s.n}`} · ${s.min} min</span>${LS.full(s.c) ? "<i>✓ Finished</i>" : `<i class="nf">${LS.did(s.c)} of ${s.c.lessons.length} lessons</i>`}</div>`;
/* one exercise from before in a miniscene: what went wrong in another scene, or else a saved phrase */
async function before(s) {
  for (const x of LS.due("x")) { const [k, i] = x.v.split("#"), o = LS.BY[k]; if (!o || o === s) continue;
    try { await load(o.c.dir); } catch (e) { continue; } const f = SCENES[k] && SCENES[k].steps[i]; if (f) return { id: x.id, f: p => { const t = f(p); const h = $(".xh", p.box); if (h && !$("span", h)) h.append(el("<span>From an earlier scene</span>")); return t; } }; }
  const ph = LS.due("p").find(x => LS.PHRASES[x.v] && LS.phrases().includes(x.v)); return ph && { id: ph.id, f: F.say(LS.PHRASES[ph.v], ph.v, { old: "A phrase you saved" }) };
}
async function play(s, live) {
  if (away) away(); $$(".scin").forEach(x => x.remove());
  const o = el('<div class="scin" role="dialog" aria-modal="true"></div>'); if (s.big) o.classList.add("now"); o.setAttribute("aria-label", s.it); document.body.append(o); document.body.classList.add("lock");
  const shut = () => { if (DIRECT) return; o.remove(); document.body.classList.remove("lock"); };   /* from a course the scene stays until the course is back, so this page is never seen */
  try { await load(s.c.dir); } catch (e) { o.innerHTML = '<div class="sorry"><p>This scene could not load. Are you online?</p><button class="vb">Try again</button><button class="vb gh">Close</button></div>'; const [a, b] = $$("button", o); a.onclick = () => play(s, true); b.onclick = () => { shut(); leave(s); }; return; }
  const S = SCENES[s.k], from = fromLine(s), ids = S.steps.map((_, i) => `x:${s.k}#${i}`), steps = [...S.steps];
  if (!s.big) { const b = await before(s); if (b) { steps.splice(4, 0, b.f); ids.splice(4, 0, b.id); } }
  const phr = `<div class="pbox"><small>Save a phrase</small>${S.end.p.map(pline).join("")}</div>${S.end.back ? `<div class="card2"><small>${S.end.back[0]}</small>${S.end.back[1]}</div>` : ""}`;
  const sc = { at: S.at, n: s.n, title: s.it, titleEn: s.en, cover: S.cover, story: S.story, from, steps, result: (i, ok) => { if (!s.big) LS.remember(ids[i], ok); },
    end: p => { confetti(p); p.add(el(`<div class="mend"><img src="${FOX}" alt=""><h2 lang="it">Ben fatto!</h2><p>${S.end.t}</p>${phr}</div>`)); },
    won: () => { const r = LS.finish(s); shut(); if (r) reward(r, () => leave(s)); else { leave(s); if (!goBack(s)) grow(); } } };
  if (s.big) sc.steps = [...S.steps, async p => { p.html(S.last()); confetti(p); p.add(el(`<div class="mend"><h2 lang="it">Ce l'hai fatta!</h2>${phr}</div>`)); await wait(300); }];
  new (s.big ? Lesson : Mini)(o, sc, () => { shut(); leave(s); }, live);
}
/* back on the page: the gold line grows a little */
const grow = () => { const i = $(".ysb i"), w = i.style.width; scrollTo(0, 0); i.style.width = Math.max(3, parseFloat(w) - 10) + "%"; i.getBoundingClientRect(); setTimeout(() => { i.style.width = w; }, 60); $(".ys1 b").classList.add("pop"); };

/* ---------- every tenth scene ---------- */
function reward(r, done) {
  const fr = r.kind === "freeze", A = LS.animals(), o = el(`<div class="rwd" role="dialog" aria-modal="true" aria-label="Reward"><small>${r.n} scenes played</small><h2 lang="it">Complimenti!</h2>${fr ? `<span class="rbig">${SNOW}</span><b>You won a streak freeze</b><p>Miss a day? Your streak stays.</p>` : A.length ? `<b>You won a new animal</b><p>Choose one.</p><div class="rch">${A.map(a => `<button data-a="${a[0]}" aria-pressed="false"><img src="../images/animals/${a[0]}.svg" alt=""><span>${a[1]}</span></button>`).join("")}</div>` : "<b>You have all the animals</b><p>New ones are on their way.</p>"}<button class="vb rok"${!fr && A.length ? " disabled" : ""}>${!fr && A.length ? "This one!" : "Great!"}</button></div>`);
  document.body.append(o); document.body.classList.add("lock"); confetti({ r: o }); let a = ""; const k = $(".rok", o);
  $$("[data-a]", o).forEach(b => b.onclick = () => { a = b.dataset.a; $$("[data-a]", o).forEach(x => x.setAttribute("aria-pressed", x === b)); k.disabled = false; });
  k.onclick = () => { if (a) LS.takeAnimal(a); o.remove(); document.body.classList.remove("lock"); done(); };
}

if (DIRECT) { $(".tabbar").remove(); play(ASKED, false); }
else { draw(); if (ASKED) open(ASKED, false); }
