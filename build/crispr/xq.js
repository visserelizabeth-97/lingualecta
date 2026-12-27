/* ============================================================
   Extra lesson question formats from the board "Question formats for LinguaLecta lessons" (25 Dec 2026):
   H Scopri la foto (tessere) · J Tocca sulla foto (toccafoto) · B Chi è più grande? (confronto)
   9 Scrivi la parola (scrivi) · G Ripeti a voce (ripeti)
   ============================================================ */
const XQ = {};
const xqSet = (i, a) => { S.qa[i] = a; save(); rerenderQ(i); };
const xqNorm = t => String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9' ]/g," ").replace(/\s+/g," ").trim();

/* H · Scopri la foto: tap tiles to uncover a mystery photo, guess whenever you like (fewer tiles = more stars) */
XQ.tessere = {
  done: (st, a) => !!a && a.pick!=null,
  html(st, i){
    const a = S.qa[i] || { open:[] }, ph = PHOTOS[st.p], open = a.open || [], picked = a.pick!=null, right = picked && a.pick===st.ok;
    const n0 = open.length, stars = right ? (n0<=3 ? "★★★" : n0<=6 ? "★★" : "★") : "";
    return pagebar() + `<h3 class="qtitle">${esc(st.title||"Cos'è?")}</h3>
      <p class="en" style="display:block">Tocca le tessere. Indovina quando vuoi! Meno tessere, più stelle.</p>
      <div class="pzl"><img src="${ph.src}" alt="${picked?esc(ph.alt):""}" style="object-position:${ph.pos||"50% 50%"}">
        <div class="pzg">${Array.from({length:12},(_,k)=>`<button class="pzt ${picked||open.includes(k)?"off":""}" onclick="xqTile(${i},${k})" aria-label="Apri la tessera ${k+1}" ${picked||open.includes(k)?"disabled":""}></button>`).join("")}</div></div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      <div class="choices">${st.opts.map((o,k)=>`<button class="qopt ${picked?(k===st.ok?"right":(k===a.pick?"wrong":"dim")):""}" onclick="xqGuess(${i},${k})" ${picked?"disabled":""}>${esc(o)}</button>`).join("")}</div>
      ${picked ? `<div class="qfb ${right?"good":"bad"}"><b>${right ? stars+" Giusto!" : "Quasi! Ecco: "+esc(st.opts[st.ok])}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
};
function xqTile(i, k){ const a = Object.assign({ open:[] }, S.qa[i] || {}); if(a.pick!=null || a.open.includes(k)) return; a.open = [...a.open, k]; SFX.tap(); S.qa[i] = a; save(); rerenderQ(i); }
function xqGuess(i, k){ const st = STEPS[i], a = Object.assign({ open:[] }, S.qa[i] || {}); if(a.pick!=null) return; a.pick = k; (k===st.ok ? SFX.pick : SFX.tap)(); xqSet(i, a); say(st.fact); }

/* J · Tocca sulla foto: find the thing on a real photo by tapping it */
XQ.toccafoto = {
  done: (st, a) => !!a && !!a.found,
  html(st, i){
    const a = S.qa[i] || { tries:[] }, ph = PHOTOS[st.p], miss = (a.tries||[]).filter(t=>!t.hit);
    return pagebar() + `<h3 class="qtitle" data-say="${esc(st.ask)}">${words(st.ask)}</h3>
      <p class="en" style="display:block">${esc(st.en)}</p>
      <div class="tcf"><button class="tcfb" onclick="xqTap(event,${i})" ${a.found?"disabled":""} aria-label="${esc(st.ask)}"><img src="${ph.src}" alt="${esc(ph.alt)}"></button>
        ${!a.found && miss.length ? `<span class="tcmiss" style="left:${miss[miss.length-1].x}%;top:${miss[miss.length-1].y}%"></span>` : ""}
        ${a.found ? (()=>{ const t = a.at || (st.ats ? st.ats[0] : st.at); return `<span class="tcring" style="left:${t[0]}%;top:${t[1]}%"></span><span class="tclab" style="left:${Math.min(t[0],70)}%;top:${t[1]}%">${esc(st.label)}</span>`; })() : ""}</div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      ${!a.found && miss.length ? `<p class="tryagain">No, prova ancora!${miss.length>=2?` <button class="xqlink" onclick="xqShowTap(${i})">Show me</button>`:""}</p>` : ""}
      ${a.found ? `<div class="qfb ${a.gave?"bad":"good"}"><b>${a.gave ? "Ecco!" : "Sì, giusto!"}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
};
function xqTap(ev, i){
  const st = STEPS[i], a = Object.assign({ tries:[] }, S.qa[i] || {}); if(a.found) return;
  const r = ev.currentTarget.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
  const T = st.ats || [st.at], near = T.find(t => Math.hypot((x - t[0]) * r.width/100, (y - t[1]) * r.height/100) <= (st.r || 18) / 100 * r.width);
  const hit = !!near;
  a.tries = [...a.tries, { x:Math.round(x), y:Math.round(y), hit }];
  if(hit){ a.found = true; a.at = near; SFX.pick(); say(st.fact); } else SFX.tap();
  xqSet(i, a);
}
function xqShowTap(i){ const st = STEPS[i], a = Object.assign({ tries:[] }, S.qa[i] || {}); a.found = true; a.gave = true; SFX.tap(); xqSet(i, a); say(st.fact); }

/* B · Chi è più grande?: two things side by side; the answer surprises */
XQ.confronto = {
  done: (st, a) => a!=null,
  html(st, i){
    const a = S.qa[i], done = a!=null;
    const card = (o, k) => `<button class="cfc ${done?(k===st.ok?"right":(k===a?"wrong":"dim")):""}" onclick="xqCmp(${i},${k})" ${done?"disabled":""}>
        <span class="cfart">${o.art}</span><b>${esc(o.it)}</b><span class="cfen">${esc(o.en)}</span>${done&&o.size?`<span class="cfsz">${esc(o.size)}</span>`:""}</button>`;
    return pagebar() + `<div class="qcard">
        <div class="qask"><span class="qm" aria-hidden="true">?</span><div><span data-say="${esc(st.ask)}">${words(st.ask)}</span><p class="en">${esc(st.askEn)}</p></div></div>
        <div class="cfrow">${card(st.a,0)}<span class="cfvs">o</span>${card(st.b,1)}</div>
      </div>
      ${done ? `<div class="qfb ${a===st.ok?"good":"bad"}"><b>${a===st.ok?"Giusto!":"Sorpresa!"}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
};
function xqCmp(i, k){ const st = STEPS[i]; if(S.qa[i]!=null) return; (k===st.ok ? SFX.pick : SFX.tap)(); xqSet(i, k); say(st.fact); }

/* 9 · Scrivi la parola: type the missing word (accents optional); two tries, then the answer */
XQ.scrivi = {
  done: (st, a) => !!a && (a.ok || a.shown),
  html(st, i){
    const a = S.qa[i] || { n:0 }, done = !!(a.ok || a.shown);
    return pagebar() + `<h3 class="qtitle">${esc(st.title||"Scrivi la parola")}</h3>
      <p class="qsent" data-say="${esc(done ? st.say : st.before+"…")}">${words(st.before)} <span class="blank ${done?"ok":""}">${done ? esc(st.word) : "&nbsp;"}</span>${esc(st.after)}</p>
      <p class="en" style="display:block">${esc(st.en)}</p>
      ${done ? "" : `<div class="xqwrite"><input id="xqIn${i}" class="xqin" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(st.word[0])}…" aria-label="Scrivi la parola" onkeydown="if(event.key==='Enter'){event.preventDefault();xqCheck(${i})}" value="${esc(a.v||"")}">
        <button class="xqgo" onclick="xqCheck(${i})">Controlla</button></div>
        ${a.n ? `<p class="tryagain">Quasi! Prova ancora. <button class="xqlink" onclick="xqReveal(${i})">Show the answer</button></p>` : `<p class="xqhint">${st.word.length} lettere · gli accenti non contano</p>`}`}
      ${done ? `<div class="qfb ${a.ok?"good":"bad"}"><b>${a.ok?"Giusto!":"Ecco la parola: "+esc(st.word)}</b><p class="en">${esc(st.sayEn)}</p></div>` : ""}`;
  }
};
function xqCheck(i){
  const st = STEPS[i], inp = document.getElementById("xqIn"+i); if(!inp) return;
  const v = inp.value.trim(); if(!v) { inp.focus(); return; }
  const a = Object.assign({ n:0 }, S.qa[i] || {});
  if(xqNorm(v)===xqNorm(st.word)){ a.ok = true; a.v = v; SFX.pick(); xqSet(i, a); say(st.say); }
  else { a.n++; a.v = v; SFX.tap(); if(a.n>=3){ a.shown = true; xqSet(i, a); say(st.say); } else { xqSet(i, a); const n = document.getElementById("xqIn"+i); if(n){ n.focus(); n.select(); } } }
}
function xqReveal(i){ const st = STEPS[i], a = Object.assign({ n:0 }, S.qa[i] || {}); a.shown = true; SFX.tap(); xqSet(i, a); say(st.say); }

/* G · Ripeti a voce: hear it, tap the mic, say it; the words you said turn green. No microphone: "L'ho detto" */
const XQSR = window.SpeechRecognition || window.webkitSpeechRecognition;
let XQREC = null;
XQ.ripeti = {
  done: (st, a) => !!a && !!a.end,
  html(st, i){
    const a = S.qa[i] || {}, heard = a.heard || [], ws = st.line.split(" ");
    const lit = ws.map(w=>{ const n = xqNorm(w); return `<span class="rpw ${a.end || heard.includes(n) ? (heard.includes(n)||!a.mic?"ok":"miss") : ""}">${esc(w)}</span>`; }).join(" ");
    return pagebar() + `<h3 class="qtitle">Ripeti a voce</h3>
      <p class="en" style="display:block">Listen, then say it out loud.</p>
      <div class="rpcard"><button class="rpplay" onclick="say(${esc(JSON.stringify(st.line))})" aria-label="Ascolta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>
        <p class="rpline">${lit}</p></div>
      <p class="en" style="display:block;text-align:center">${esc(st.en)}</p>
      ${a.end ? `<div class="qfb good"><b>${a.mic ? (heard.length >= Math.ceil(ws.length*0.6) ? "Bravissimo! Si capisce benissimo." : "Bene! Le parole verdi si capiscono.") : "Bene!"}</b></div>`
        : `<div class="rpbtns">${XQSR ? `<button class="rpmic ${a.rec?"on":""}" onclick="xqMic(${i})" aria-label="Parla"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>${a.rec?"Ti ascolto…":"Parla"}</button>` : ""}
          <button class="rpsaid" onclick="xqSaid(${i})">L'ho detto</button></div>
          <button class="xqlink rpskip" onclick="xqSaid(${i})">I can't speak right now</button>`}`;
  }
};
function xqSaid(i){ const a = Object.assign({}, S.qa[i] || {}); a.end = true; a.rec = false; try{ XQREC && XQREC.abort(); }catch(e){} SFX.pick(); xqSet(i, a); }
function xqMic(i){
  const st = STEPS[i]; if(!XQSR) return xqSaid(i);
  try{ if(XQREC) XQREC.abort(); }catch(e){}
  if(canSpeak) speechSynthesis.cancel();
  const r = new XQSR(); XQREC = r; r.lang = "it-IT"; r.interimResults = true; r.maxAlternatives = 3;
  const want = st.line.split(" ").map(xqNorm);
  xqSet(i, Object.assign({}, S.qa[i] || {}, { rec:true }));
  r.onresult = ev => {
    const got = new Set(); for(const res of ev.results) for(const alt of res) xqNorm(alt.transcript).split(" ").forEach(w=>got.add(w));
    const a = Object.assign({}, S.qa[i] || {}); a.heard = want.filter(w=>got.has(w)); a.mic = true;
    if(ev.results[ev.results.length-1].isFinal){ a.end = true; a.rec = false; SFX.pick(); }
    xqSet(i, a);
  };
  r.onerror = () => { const a = Object.assign({}, S.qa[i] || {}); a.rec = false; xqSet(i, a); };
  r.onend = () => { const a = Object.assign({}, S.qa[i] || {}); if(a.rec){ a.rec = false; if(a.heard && a.heard.length) a.end = true; xqSet(i, a); } };
  try{ r.start(); }catch(e){ xqSaid(i); }
}
