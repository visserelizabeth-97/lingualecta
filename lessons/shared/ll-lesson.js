/* LinguaLecta: the lesson engine every course shares (lessons/shared/ll-lesson.js)
   How a lesson looks and works: steps, questions, practice, sounds, reading aloud, saving, the course page.
   What a course says is in lessons/<course>/course.js, which is loaded after this file, defines
     COURSE  LESSONS  PRACTICE  INTRO  PHOTOS  FIG  FLAKE  PHRASES  FUNC  CTX  RECS
   and ends with startCourse(). A course may add question formats (XQ), story pieces (BLOCKS) and step-by-step
   cards (STEPPERS), or replace a function of this file by defining one with the same name.
   The find of the course and the fox looks are in ll-finds.js.
   A change here changes every course. */

/* the open lesson, filled in by startCourse() */
let LESSON_IDS = [], LID, LESSON, STEPS, WARM, SPOTS, NEXT, KEY, S;
let APP_ID, FIND, PRIZE;   /* the course's id in the app, its find (ll-finds.js), and what the chest shows at the end of this lesson */
let RAW_STEPS = null;   /* the steps as written, before the grammar slots are filled */
const ING = {};         /* small drawings for the "pick the right ones" question; a course adds its own */

const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
function courseSum(){ try{ return JSON.parse(localStorage.getItem(COURSE.key)) || {}; }catch(e){ return {}; } }

/* ============================================================
   STATE
   ============================================================ */
function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} saveCourse(); }
/* one summary of the whole course, read by the app (Home card, progress, finds and looks) */
function lessonKey(id){ return LESSONS[id].meta.key; }
function lessonState(id){ if(id===LESSON.id) return S; try{ return JSON.parse(localStorage.getItem(lessonKey(id))) || {}; }catch(e){ return {}; } }
function saveCourse(cur){ try{ const c = courseSum(); c.lessons = c.lessons || {};
  LESSON_IDS.forEach(id=>{ const st = lessonState(id); if(id===LESSON.id || st.step || st.done) c.lessons[id] = { done:!!st.done, step:st.step||0, total:st.total||0, found:st.found||[] }; });
  if(cur) c.cur = cur; else if(!c.cur) c.cur = LESSON.id;
  c.done = LESSON_IDS.every(id=>c.lessons[id] && c.lessons[id].done); c.t = Date.now();
  localStorage.setItem(COURSE.key, JSON.stringify(c)); }catch(e){} }
function setCourse(k){ try{ const c = courseSum(); c[k] = 1; localStorage.setItem(COURSE.key, JSON.stringify(c)); }catch(e){} }
function allDone(){ return LESSON_IDS.every(id=>{ const st = lessonState(id); return !!st.done; }); }
function openLesson(id){
  try{ const k = lessonKey(id), st = JSON.parse(localStorage.getItem(k)) || {}; st.view = "lesson"; localStorage.setItem(k, JSON.stringify(st)); }catch(e){}
  saveCourse(id); location.href = "?l=" + id;
}
/* learning days, shared with the app's streak on Home */
function logDay(){ try{ const d = new Date(), k = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const L = JSON.parse(localStorage.getItem("lingualecta:days") || "[]"); if(!L.includes(k)){ L.push(k); localStorage.setItem("lingualecta:days", JSON.stringify(L.slice(-400))); } }catch(e){} }

/* ============================================================
   SOUNDS (Web Audio, no files)
   ============================================================ */
let AC = null;
function ac(){ if(!AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(AC && AC.state==="suspended") AC.resume(); return AC; }
function tone(freq, t0, dur, type="sine", gain=.18){
  const c = ac(); if(!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, c.currentTime + t0);
  g.gain.setValueAtTime(0.0001, c.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(gain, c.currentTime + t0 + .012);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
  o.connect(g); g.connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + .05);
}
function bell(freq, t0, dur=.9, gain=.14){ tone(freq,t0,dur,"sine",gain); tone(freq*2.01,t0,dur*.6,"sine",gain*.35); tone(freq*3.02,t0,dur*.35,"triangle",gain*.12); }
const SFX = {
  tap(){ tone(520,0,.07,"triangle",.07); },
  next(){ tone(660,0,.09,"sine",.12); tone(880,.06,.12,"sine",.09); },
  pick(){ bell(784,0,.5,.12); bell(1175,.09,.6,.1); },
  reveal(){ [523,659,784,1047].forEach((f,i)=>bell(f,i*.11,.9,.13)); bell(1568,.5,1.2,.08); },
  find(){ [880,1109,1319,1760].forEach((f,i)=>bell(f,i*.07,.7,.07)); },
  done(){ [392,523,659,784].forEach((f,i)=>bell(f,i*.12,.8,.13)); [523,659,784,1047].forEach(f=>bell(f,.55,1.6,.07)); }
};

/* ============================================================
   SPEECH (browser Italian voice, if available)
   ============================================================ */
const canSpeak = "speechSynthesis" in window;
let itVoice = null;
function pickVoice(){ if(!canSpeak) return; const v = speechSynthesis.getVoices(); itVoice = v.find(x=>/^it/i.test(x.lang) && /google|alice|federica|luca|elsa/i.test(x.name)) || v.find(x=>/^it/i.test(x.lang)) || null; }
if(canSpeak){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, el){
  if(!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = "it-IT"; u.rate = .88; if(itVoice) u.voice = itVoice;
  if(el){ el.classList.add("speaking"); u.onend = u.onerror = ()=>el.classList.remove("speaking"); }
  speechSynthesis.speak(u);
}
let sayQueue = 0;
/* where each tappable word sits in the spoken text */
function readMarks(p){
  const txt = p.dataset.say || "", out = []; let at = 0;
  p.querySelectorAll(".w").forEach(el=>{ const t = el.textContent, k = txt.indexOf(t, at); if(k >= 0){ out.push({ start:k, el }); at = k + t.length; } });
  return out;
}
function sayAll(sec){
  if(!canSpeak) return;
  const ps = [...sec.querySelectorAll("[data-say]")];
  const run = ++sayQueue;
  speechSynthesis.cancel();
  let i = 0;
  (function nextP(){
    document.querySelectorAll(".speaking,.speaking-all").forEach(x=>x.classList.remove("speaking","speaking-all")); document.querySelectorAll(".w.rd").forEach(x=>x.classList.remove("rd"));
    if(run !== sayQueue || i >= ps.length) return;
    const p = ps[i++];
    const u = new SpeechSynthesisUtterance(p.dataset.say); u.lang = "it-IT"; u.rate = .88; if(itVoice) u.voice = itVoice;
    p.classList.add("speaking");
    /* read along: the word being spoken lights up (word boundaries from the voice); voices without them tint the whole paragraph */
    const marks = readMarks(p), t0 = setTimeout(()=>{ if(!p.dataset.rdOk) p.classList.add("speaking-all"); }, 700);
    let curW = null;
    u.onboundary = e => {
      if(e.name && e.name!=="word") return;
      p.dataset.rdOk = 1; p.classList.remove("speaking-all");
      let hit = null; for(const m of marks){ if(m.start <= e.charIndex) hit = m; else break; }
      if(hit && hit.el !== curW){ curW && curW.classList.remove("rd"); curW = hit.el; curW.classList.add("rd"); }
    };
    u.onend = u.onerror = () => { clearTimeout(t0); curW && curW.classList.remove("rd"); p.classList.remove("speaking-all"); delete p.dataset.rdOk; nextP(); };
    speechSynthesis.speak(u);
  })();
}

/* ============================================================
   HELPERS
   ============================================================ */
const $ = (s,r=document)=>r.querySelector(s);
const view = $("#view");
const ICON = {
  speak:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7"/></svg>',
  soundOn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
  hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
function esc(s){ return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
/* wrap every word in a tappable span; known phrases stay together */
function words(text){
  let out = "", i = 0;
  const re = /[A-Za-zÀ-ÿ]+'|[A-Za-zÀ-ÿ]+/g;
  const lower = text.toLowerCase();
  let m;
  while((m = re.exec(text))){
    if(/(vuol dire «[^»]*|= [^.]*)$/.test(text.slice(0, m.index))) continue; /* an English word: "vuol dire «egg»", "Nemico = enemy." */
    out += esc(text.slice(i, m.index));
    let start = m.index, token = m[0], end = re.lastIndex;
    for(const ph of PHRASES){
      if(lower.startsWith(ph, start) && !/[A-Za-zÀ-ÿ]/.test(lower[start+ph.length]||"")){ token = text.substr(start, ph.length); end = start + ph.length; re.lastIndex = end; break; }
    }
    out += `<span class="w" data-w="${esc(token.toLowerCase())}">${esc(token)}</span>`;
    i = end;
  }
  return out + esc(text.slice(i));
}
function para(it, en){
  return `<div class="para">
    <p class="p" data-say="${esc(it)}">${words(it)}</p>
    <p class="en">${esc(en)}</p></div>`;
}
/* one Listen and one EN button for the whole page */
function pagebar(en=true){
  return `<div class="pagebar">${canSpeak?`<button class="chip icon js-sayall" aria-label="Ascolta">${ICON.speak}</button>`:""}${en?`<button class="chip js-enall" aria-pressed="false">EN</button>`:""}</div>`;
}
function spots(){
  const p = PHOTOS[LESSON.spotPhoto];
  return `<div class="spots"><div class="spotin"><img src="${p.src}" alt="${esc(p.alt)}">
    ${SPOTS.map((d,i)=>`<button class="dotbtn" style="left:${d.x}%;top:${d.y}%;--d:${i*0.8}s" data-s="${i}" aria-label="Cos'è? (${i+1} di 3)"></button>`).join("")}</div></div>
    <p class="spotcap">Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a></p>`;
}
function fox(it, en){
  return `<div class="foxrow"><img class="foximg" src="${FOX_SRC}" alt="La volpe di LinguaLecta"><div class="bubble"><div class="bt" data-say="${esc(it)}">${words(it)}</div><p class="en">${esc(en)}</p></div></div>`;
}

/* ============================================================
   PHOTOS
   ============================================================ */
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
/* ===== interactive cards =====
   A card you explore (an eruption hour by hour, a map, a zoom) stands alone in its story step: at most a label or a title above it, no other text.
   The big button at the bottom of the page works the card: green, in English. When the card is finished it becomes Continua, and the next step brings the text.
   STEPPERS.<name of the figure> = { n:()=>number of stages, get:()=>stage now (0 to n-1), set:k=>go to stage k, label:"Next",
     icon:"›" (after the label), back:"‹" (leave out: no button back), wait:()=>true (no button for now: the learner has to do something in the card) } */
const STEPPERS = {};
function stepFig(){ const st = STEPS[S.step]; if(!st || st.type!=="story") return null; const b = st.blocks.find(b=>b.k==="fig" && STEPPERS[b.f]); return b ? STEPPERS[b.f] : null; }
function zoomGo(k){
  const sp = stepFig(); if(!sp) return;
  k = Math.max(0, Math.min(sp.n()-1, k)); if(k === sp.get()) return;
  try{ SFX.tap(); }catch(e){}
  sp.set(k);
  updateChrome();
  const sec = document.querySelector(`section.step[data-i="${S.step}"]`), card = sec && (sec.querySelector(".ix") || sec.querySelector(".zoomfig"));
  if(card) try{ const r = card.getBoundingClientRect(), topH = document.getElementById("top").offsetHeight, cta = document.querySelector(".cta"), ctaH = cta ? cta.offsetHeight : 96;
    if(r.top < topH || r.bottom > innerHeight - ctaH) scrollTo({ top: r.top + scrollY - topH - 8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }catch(e){}
}
/* what the bottom button does before it is Continua: a stage of a card, or the action of a question */
function stepAct(){
  const st = STEPS[S.step], sp = stepFig(), i = S.step;
  if(sp) return sp.get() < sp.n()-1 ? { label:sp.label, icon:sp.icon||"›", wait:!!(sp.wait && sp.wait()), go:()=>zoomGo(sp.get()+1) } : null;
  if(st.type!=="quiz" || quizDone(st, S.qa[i])) return null;
  if(st.q==="stima") return { label:"Check", icon:"✓", wait:!STT[i], go:()=>checkStima(i) };
  if(st.q==="ripeti") return { label: S.qa[i] && S.qa[i].rec ? "Listening…" : XQSR ? "Speak" : "I said it", icon:"", go:()=>xqMic(i) };
  return null;
}
/* the text in a card looks like all text: Italian you can tap, English only after EN */
const ixHead = (kicker, title, right) => `<div class="ixhead"><span class="ixk">${kicker}</span><b>${words(title)}</b>${right?`<span class="ixc">${right}</span>`:""}<button class="chip ixen" onclick="ixEn(this)">EN</button></div>`;
const ixText = (it, en) => `<div class="ixinfo ixin"><div><p data-say="${esc(it)}">${words(it)}</p><p class="en">${esc(en)}</p></div></div>`;
function ixEn(b){ b.closest("section").classList.toggle("show-en"); try{ SFX.tap(); }catch(e){} }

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
    return pagebar() + `<h3 class="qtitle">${words(st.title||"Cos'è?")}</h3>
      <p class="en" style="display:block">Meno tessere, più stelle.</p>
      <div class="pzl"><img src="${ph.src}" alt="${picked?esc(ph.alt):""}" style="object-position:${ph.pos||"50% 50%"}">
        <div class="pzg">${Array.from({length:12},(_,k)=>`<button class="pzt ${picked||open.includes(k)?"off":""}" onclick="xqTile(${i},${k})" aria-label="Apri la tessera ${k+1}" ${picked||open.includes(k)?"disabled":""}></button>`).join("")}</div></div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      <div class="choices">${mixed(st.opts,i).map(k=>ans(picked, `qopt ${picked?(k===st.ok?"right":(k===a.pick?"wrong":"dim")):""}`, `onclick="xqGuess(${i},${k})"`, st.opts[k])).join("")}</div>
      ${picked ? `<div class="qfb ${right?"good":"bad"}"><b>${words(right ? stars+" Giusto!" : "Quasi! Ecco: "+st.opts[st.ok])}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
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
        ${a.found ? (()=>{ const t = a.at || (st.ats ? st.ats[0] : st.at); return `<span class="tcring" style="left:${t[0]}%;top:${t[1]}%"></span><span class="tclab" style="left:${Math.min(t[0],st.labelMax || 58)}%;top:${t[1]}%">${words(st.label)}</span>`; })() : ""}</div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      ${!a.found && miss.length ? `<p class="tryagain">${words("No, prova ancora!")}</p>${miss.length>=2?`<button class="showans" onclick="xqShowTap(${i})">Show the answer</button>`:""}` : ""}
      ${a.found ? `<div class="qfb ${a.gave?"bad":"good"}"><b>${words(a.gave ? "Ecco!" : "Sì, giusto!")}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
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
    const card = (o, k) => `<${done?"div":"button"} class="cfc ${done?(k===st.ok?"right":(k===a?"wrong":"dim")):""}" ${done?"":`onclick="xqCmp(${i},${k})"`}>
        <span class="cfart">${o.art}</span><b>${done?words(o.it):esc(o.it)}</b><span class="cfen">${esc(o.en)}</span>${done&&o.size?`<span class="cfsz">${esc(o.size)}</span>`:""}</${done?"div":"button"}>`;
    return pagebar() + `<div class="qcard">
        <div class="qask"><span class="qm" aria-hidden="true">?</span><div><span data-say="${esc(st.ask)}">${words(st.ask)}</span><p class="en">${esc(st.askEn)}</p></div></div>
        <div class="cfrow">${mixed([st.a,st.b],i).map(k=>card(k?st.b:st.a,k)).join('<span class="cfvs">o</span>')}</div>
      </div>
      ${done ? `<div class="qfb ${a===st.ok?"good":"bad"}"><b>${words(a===st.ok?"Giusto!":"Sorpresa!")}</b></div><div style="height:8px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
};
function xqCmp(i, k){ const st = STEPS[i]; if(S.qa[i]!=null) return; (k===st.ok ? SFX.pick : SFX.tap)(); xqSet(i, k); say(st.fact); }
/* 9 · Scrivi la parola: type the missing word (accents optional); two tries, then the answer */
XQ.scrivi = {
  done: (st, a) => !!a && (a.ok || a.shown),
  html(st, i){
    const a = S.qa[i] || { n:0 }, done = !!(a.ok || a.shown);
    return pagebar() + `<h3 class="qtitle">${words(st.title||"Scrivi la parola")}</h3>
      <p class="qsent" data-say="${esc(done ? st.say : st.before+"…")}">${words(st.before)} <span class="blank ${done?"ok":""}">${done ? words(st.word) : "&nbsp;"}</span>${words(st.after)}</p>
      <p class="en" style="display:block">${esc(st.en)}</p>
      ${done ? "" : `<div class="xqwrite"><input id="xqIn${i}" class="xqin" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(st.word[0])}…" aria-label="Scrivi la parola" onkeydown="if(event.key==='Enter'){event.preventDefault();xqCheck(${i})}" value="${esc(a.v||"")}">
        <button class="xqgo" onclick="xqCheck(${i})">Check</button></div>
        ${a.n ? `<p class="tryagain">${words("Quasi! Prova ancora.")}</p><button class="showans" onclick="xqReveal(${i})">Show the answer</button>` : `<p class="xqhint">${words(st.word.length + " lettere · gli accenti non contano")}</p>`}`}
      ${done ? `<div class="qfb ${a.ok?"good":"bad"}"><b>${words(a.ok?"Giusto!":"Ecco la parola: "+st.word)}</b><p class="en">${esc(st.sayEn)}</p></div>` : ""}`;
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
    const lit = ws.map(w=>{ const n = xqNorm(w); return `<span class="rpw ${a.end || heard.includes(n) ? (heard.includes(n)||!a.mic?"ok":"miss") : ""}">${words(w)}</span>`; }).join(" ");
    return pagebar() + `<h3 class="qtitle">${words("Ripeti a voce")}</h3>
      <div class="rpcard"><button class="rpplay" onclick="say(${esc(JSON.stringify(st.line))})" aria-label="Ascolta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg></button>
        <p class="rpline">${lit}</p></div>
      <p class="en" style="display:block;text-align:center">${esc(st.en)}</p>
      ${a.end ? `<div class="qfb good"><b>${words(a.mic ? (heard.length >= Math.ceil(ws.length*0.6) ? "Perfetto! Si capisce benissimo." : "Bene! Le parole verdi si capiscono.") : "Bene!")}</b></div>`
        : `<button class="showans" onclick="xqSaid(${i})">I can't speak right now</button>`}`;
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

/* ============================================================
   PRACTICE AFTER A LESSON (20 Dec 2026): words, grammar and sentences from this lesson,
   one or two rounds of 7 mixed questions; "No, grazie" goes straight on to the next lesson.
   ============================================================ */
const PR = { round:0, q:[], i:0, ok:0, a:null, bank:null };
function prShuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function prPick(arr, round, n){ if(!arr.length) return []; const out = []; for(let k=0;k<n;k++) out.push(arr[(round*n + k) % arr.length]); return out; }
/* a wrong tile that looks right: another ending of one of the sentence's own words */
function prTrap(words){
  const w = words.map(x=>x.replace(/[.,!?:;]+$/,"")).filter(x=>x.length>3)[0] || words[0];
  const tail = words.find(x=>x.startsWith(w)) ? (words.find(x=>x.startsWith(w)).match(/[.,!?:;]+$/)||[""])[0] : "";
  const swap = { o:"a", a:"e", e:"i", i:"e" }, last = w.slice(-1).toLowerCase();
  return swap[last] ? w.slice(0,-1) + swap[last] + tail : w + "e";
}
/* one round: seven different formats, never the same twice in a row */
function prRound(round){
  const P = PR.bank || PRACTICE[LESSON.id], W = prShuffle(P.words), r = round;
  const ws = prPick(W, 0, 4), others = W.filter(w=>!ws.includes(w));
  const pool = PR.bank ? prShuffle : (x=>x);
  const sent = prPick(pool(P.sents), r, 2), gram = prPick(pool(P.gram), r, 2), ord = prPick(pool(P.order), r, 1)[0];
  const w1 = others[0] || W[4 % W.length], w2 = others[1] || W[5 % W.length];
  const wrongEn = w => prShuffle(P.words.filter(x=>x!==w)).slice(0,2).map(x=>x[1]);
  const wrongIt = w => prShuffle(P.words.filter(x=>x!==w)).slice(0,2).map(x=>x[0]);
  const ph = P.photo || { tessere:[], quale:[], tocca:[] };
  const rp = a => a.length ? (PR.bank ? a[Math.floor(Math.random()*a.length)] : a[r % a.length]) : null;
  const tes = rp(ph.tessere), qf = rp(ph.quale), tf = rp(ph.tocca);
  const Q = {
    abbina:{ f:"abbina", pairs:ws, order:prShuffle([0,1,2,3]) },
    completa:{ f:"completa", s:sent[0] },
    significa:{ f:"significa", w:w1, opts:prShuffle([w1[1], ...wrongEn(w1)]) },
    grammar:{ f:"grammar", g:gram[0] },
    ordina:{ f:"ordina", s:ord, tiles:prShuffle([...ord.it.split(/\s+/), ...(ord.trap ? [ord.trap] : [prTrap(ord.it.split(/\s+/))])]) },
    ascolta:{ f:"ascolta", s:sent[1] },
    comesidice:{ f:"comesidice", w:w2, opts:prShuffle([w2[0], ...wrongIt(w2)]) },
    tessere: tes && { f:"tessere", t:tes },
    qualefoto: qf && { f:"qualefoto", t:qf },
    toccafoto: tf && { f:"toccafoto", t:tf }
  };
  /* round 1 and round 2: eight different formats each, the photo puzzle in both, never the same format twice in a row */
  const order = r ? ["qualefoto","grammar","significa","completa","tessere","ordina","toccafoto","abbina"]
                  : ["tessere","abbina","completa","grammar","toccafoto","ordina","ascolta","comesidice"];
  return order.map(k=>Q[k]).filter(Boolean);
}
/* Italian in Action (../../scenes/): a course with scenes in ll-scenes.js gets a scene after each lesson in place of the practice,
   and the big scene on the course page in place of "Ripassa il corso" */
function sceneFor(id){ return LLScenes.BY[APP_ID + "/" + id]; }
function sceneNow(){ return sceneFor(LESSON.last ? "big" : LESSON.id); }
function sceneURL(s, from){ return `../../scenes/?s=${s.k}&from=${from}`; }
const FOX_ASK = "Ready to use the Italian you learned in this lesson in action?", FOX_ASK_BIG = "Ready to use the Italian you learned in this course in action?";
function sceneOffer(s){
  return `<div class="proffer scoffer" id="prOffer">
    <div class="prfox big"><img class="foximg" src="${FOX_SRC}" alt=""><div class="bubble plain">${s.big ? FOX_ASK_BIG : FOX_ASK}</div></div>
    <h3 lang="it">${esc(s.it)}</h3>
    <p class="prsub">About ${s.min} min${s.big ? " · optional" : ""}</p>
    <a class="go blue" id="scYes" href="${sceneURL(s, "lesson")}">Yes, let's go!</a>
    <button class="go ghost" id="prNo">No, thanks <span class="arr" aria-hidden="true">→</span></button>
    ${s.big ? `<p class="sclater">You can always find it later in Italian in Action.</p>` : ""}
  </div>`;
}
function sceneCard(s){
  const all = LLScenes.full(s.c), did = LLScenes.played(s);
  return `<a class="sccard ${all && !did ? "" : "soft"}" href="${sceneURL(s, "course")}"><img src="../../${s.img}" alt=""><span class="sct"><i class="${did ? "dn" : ""}">${did ? "✓ Done" : "Italian in Action"}</i><b lang="it">${esc(s.it)}</b><span>${all || did ? `${esc(s.en)} · ${s.min} min` : `Best after all ${s.c.lessons.length} lessons`}</span></span><span class="scgo">${did ? "Again" : "Azione!"}</span></a>`;
}
function practiceOffer(){
  const sc = sceneNow(); if(sc) return sceneOffer(sc);
  if(!PRACTICE[LESSON.id]) return "";
  return `<div class="proffer" id="prOffer">
    <div class="prfox"><img class="foximg" src="${FOX_SRC}" alt=""><div class="bubble plain">Ripassiamo?</div></div>
    <h3>Practise this lesson</h3>
    <p class="prsub">Words, grammar and phrases from this lesson.</p>
    <button class="go nudge" id="prYes">Yes, let's practise!</button>
    <button class="go ghost" id="prNo">No, thanks <span class="arr" aria-hidden="true">→</span></button>
  </div>`;
}
function showAfterNext(scroll){
  const off = $("#prOffer"); if(off) off.classList.add("gone");
  const nx = $("#afterNext"); if(!nx) return; nx.hidden = false;
  if(PRIZE.finale){ nx.innerHTML = completeHTML(); wire(nx); if(allDone()) setTimeout(()=>{ SFX.reveal(); confetti(); say("Corso completato! Congratulazioni!"); }, 500); }
  if(scroll) setTimeout(()=>{ const y = nx.getBoundingClientRect().top + scrollY - $("#top").offsetHeight - 6; scrollTo({ top:y, behavior:"smooth" }); }, 80);
}
/* the course page: practise every lesson finished so far */
function courseBank(){
  const ids = COURSE.lessons.map(l=>l.id).filter(id=>PRACTICE[id] && (id===LESSON.id ? S.done : lessonState(id).done));
  if(!ids.length) return null;
  const B = { words:[], sents:[], order:[], gram:[], photo:{ tessere:[], quale:[], tocca:[] }, ids };
  ids.forEach(id=>{ const P = PRACTICE[id]; B.words.push(...P.words); B.sents.push(...P.sents); B.order.push(...P.order); B.gram.push(...P.gram);
    if(P.photo) ["tessere","quale","tocca"].forEach(k=>B.photo[k].push(...P.photo[k])); });
  return B;
}
function prStart(round, bank){
  if(bank !== undefined) PR.bank = bank;
  PR.round = round; PR.q = prRound(round); PR.i = 0; PR.ok = 0; PR.a = null;
  let el = $("#prBox");
  if(!el){ el = document.createElement("div"); el.id = "prBox"; el.className = "prbox"; el.setAttribute("role","dialog"); el.setAttribute("aria-label","Practise this lesson"); document.body.appendChild(el); }
  document.body.classList.add("prop"); el.hidden = false; prDraw();
}
function prClose(){ const el = $("#prBox"); if(el) el.hidden = true; document.body.classList.remove("prop"); if(canSpeak) speechSynthesis.cancel(); }
function prHead(){
  const n = PR.q.length, pct = Math.round(100 * PR.i / n);
  return `<div class="prtop"><button class="iconbtn" id="prX" aria-label="Chiudi">${ICON.close}</button><div class="bar"><i style="width:${Math.max(pct,3)}%"></i></div><span class="prn">${PR.round ? "Giro 2" : "Giro 1"}</span></div>`;
}
function prDraw(){
  const el = $("#prBox"), q = PR.q[PR.i], a = PR.a;
  if(!q){ return prEnd(); }
  const done = a!=null && (q.f!=="abbina" || a.m.length===4) && (q.f!=="ordina" || a.o.length===q.tiles.length - 1) && (q.f!=="tessere" || a.pick!=null) && (q.f!=="toccafoto" || a.found);
  let body = "";
  const cls = (k, ok) => a==null ? "" : (k===ok ? "right" : (k===a ? "wrong" : "dim"));
  if(q.f==="abbina"){
    const m = (a && a.m) || [], sel = PR.sel, bad = PR.bad;
    const t = (side,k,label)=>`<button class="qopt abbt ${m.includes(k)?"right":(bad && bad[side]===k?"wrong":(sel && sel.side===side && sel.k===k?"sel":""))}" data-pab="${side}" data-k="${k}" ${m.includes(k)?"disabled":""}>${esc(label)}</button>`;
    body = `<h3 class="qtitle">${words("Abbina le coppie")}</h3><p class="en" style="display:block">Match the words.</p>
      ${m.length===4 ? `<div class="abpairs">${q.pairs.map((p,k)=>`<div class="abrow" style="animation-delay:${k*.09}s"><span class="qopt abbt right">${esc(p[0])}</span><span class="abl" aria-hidden="true"></span><span class="qopt abbt right">${esc(p[1])}</span></div>`).join("")}</div>` : `<div class="abb"><div>${q.pairs.map((p,k)=>t("it",k,p[0])).join("")}</div><div>${q.order.map(k=>t("en",k,q.pairs[k][1])).join("")}</div></div>`}`;
  }
  else if(q.f==="completa" || q.f==="ascolta"){
    const s = q.s, parts = s.it.split(s.gap), opts = q.opts || (q.opts = prShuffle(s.opts)), ok = opts.indexOf(s.gap);
    body = (q.f==="ascolta" ? `<h3 class="qtitle">${words("Ascolta e scegli")}</h3><div class="playrow"><button class="playbig js-prplay" data-t="${esc(s.it)}" aria-label="Ascolta">${ICON.soundOn}</button><button class="playslow js-prplay" data-t="${esc(s.it)}" data-slow="1">slow</button></div>`
                             : `<h3 class="qtitle">${words("Completa la frase")}</h3>`) +
      `<p class="qsent ${q.f==="ascolta"?"c":""}">${esc(parts[0])}<span class="blank ${a!=null?"ok":""}">${a!=null?esc(s.gap):"&nbsp;"}</span>${esc(parts.slice(1).join(s.gap))}</p>
       <p class="en" style="display:block${q.f==="ascolta"?";text-align:center":""}">${esc(s.en)}</p>
       <div class="choices ${q.f==="ascolta"?"col":""}">${opts.map((o,k)=>`<button class="qopt ${a==="skip"?(k===ok?"right":"dim"):cls(k,ok)}" data-po="${k}" ${a!=null?"disabled":""}>${esc(o)}</button>`).join("")}</div>
       ${q.f==="ascolta" && a==null ? `<button class="showans" id="prSkip">I can't listen right now</button>` : ""}`;
    q.ok = ok;
  }
  else if(q.f==="significa" || q.f==="comesidice"){
    const it = q.f==="significa", ok = q.opts.indexOf(it ? q.w[1] : q.w[0]);
    body = `<h3 class="qtitle">${words(it ? "Cosa vuol dire?" : "Come si dice?")}</h3>
      <p class="prterm" ${it?`data-say="${esc(q.w[0])}"`:""}>${esc(it ? q.w[0] : q.w[1])}</p>
      <div class="choices col">${q.opts.map((o,k)=>`<button class="qopt ${cls(k,ok)}" data-po="${k}" ${a!=null?"disabled":""}>${esc(o)}</button>`).join("")}</div>`;
    q.ok = ok;
  }
  else if(q.f==="tessere"){
    const t = q.t, ph = PHOTOS[t.p], open = (a && a.open) || [], picked = a && a.pick!=null;
    body = guessCard(`<h3 class="qtitle">${words("Cos'è?")}</h3>
      <div class="pzl"><img src="${ph.src}" alt="${picked?esc(ph.alt):""}" style="object-position:${ph.pos||"50% 50%"}">
        <div class="pzg">${Array.from({length:12},(_,k)=>`<button class="pzt ${picked||open.includes(k)?"off":""}" data-pz="${k}" aria-label="Apri la tessera ${k+1}" ${picked||open.includes(k)?"disabled":""}></button>`).join("")}</div></div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      <div class="choices">${t.opts.map((o,k)=>`<button class="qopt ${picked?(k===t.ok?"right":(k===a.pick?"wrong":"dim")):""}" data-pzo="${k}" ${picked?"disabled":""}>${esc(o)}</button>`).join("")}</div>`);
  }
  else if(q.f==="qualefoto"){
    const t = q.t;
    body = `<h3 class="qtitle">${words("Quale foto?")}</h3><p class="prterm">${esc(t.ask)}</p>
      <div class="fotos">${t.photos.map((k,n)=>{ const ph = PHOTOS[k]; return `<button class="foto ${a!=null?(n===t.ok?"right":(n===a?"wrong":"dim")):""}" data-po="${n}" ${a!=null?"disabled":""} aria-label="Foto ${n+1}"><img src="${ph.src}" alt="" style="object-position:${ph.pos||"50% 50%"}">${a!=null&&(n===t.ok||n===a)?`<span class="fmark">${n===t.ok?"✓":"✕"}</span>`:""}</button>`; }).join("")}</div>`;
    q.ok = t.ok;
  }
  else if(q.f==="toccafoto"){
    const t = q.t, ph = PHOTOS[t.p], s = a || { tries:[], found:false };
    body = `<h3 class="qtitle">${words(t.ask)}</h3><p class="en" style="display:block">${esc(t.en)}</p>
      <div class="tcf"><button class="tcfb" id="prTap" ${s.found?"disabled":""} aria-label="${esc(t.ask)}"><img src="${ph.src}" alt="${esc(ph.alt)}"></button>
        ${s.tries.filter(x=>!x.hit).slice(-1).map(x=>s.found?"":`<span class="tcmiss" style="left:${x.x}%;top:${x.y}%"></span>`).join("")}
        ${s.found ? `<span class="tcring" style="left:${t.at[0]}%;top:${t.at[1]}%"></span><span class="tclab" style="left:${Math.min(t.at[0],70)}%;top:${t.at[1]}%">${esc(t.label)}</span>` : ""}</div>
      <p class="fcred">Foto: ${esc(ph.credit)}</p>
      ${!s.found && s.tries.length ? `<p class="tryagain">${words("No, prova ancora!")}</p>` : ""}`;
  }
  else if(q.f==="grammar"){
    const g = q.g, ok = g.choices.indexOf(g.ok);
    body = `<h3 class="qtitle">${words("Quale va bene?")}</h3>
      <p class="qsent">${esc(g.a)} <span class="blank ${a!=null?"ok":""}" style="min-width:70px">${a!=null?esc(g.ok):"&nbsp;"}</span> ${esc(g.b)}</p>
      <p class="en" style="display:block">${esc(g.en)}</p>
      <div class="choices two">${g.choices.map((c,k)=>`<button class="qopt ${cls(k,ok)}" data-po="${k}" ${a!=null?"disabled":""}>${esc(c)}</button>`).join("")}</div>`;
    q.ok = ok;
  }
  else if(q.f==="ordina"){
    const o = (a && a.o) || [], need = q.tiles.length - 1, full = o.length===need;
    const right = full && o.map(k=>q.tiles[k]).join(" ")===q.s.it;
    body = `<h3 class="qtitle">${words("Metti in ordine")}</h3><p class="en" style="display:block">${esc(q.s.en)}</p>
      <div class="ordline">${o.length ? o.map(k=>`<button class="tile ${full?(right?"ok":"no"):""}" data-pt="${k}" data-placed="1" ${full?"disabled":""}>${esc(q.tiles[k])}</button>`).join("") : ""}</div>
      <div class="bank">${q.tiles.map((t,k)=>`<button class="tile ${o.includes(k)?"ghost":""}" data-pt="${k}" ${o.includes(k)||full?"disabled":""}>${esc(t)}</button>`).join("")}</div>`;
    q.right = right;
  }
  let fb = "";
  if(done){
    const right = q.f==="abbina" ? true : q.f==="ordina" ? q.right : q.f==="tessere" ? a.pick===q.t.ok : q.f==="toccafoto" ? a.hit : (a==="skip" ? null : a===q.ok);
    const n0 = q.f==="tessere" ? (a.open||[]).length : 0, stars = q.f==="tessere" && right ? (n0<=3?"★★★ ":n0<=6?"★★ ":"★ ") : "";
    const line = q.f==="tessere" ? q.t.fact : q.f==="qualefoto" ? q.t.ask : q.f==="toccafoto" ? (a.hit ? "Sì! " : "Ecco: ") + q.t.label : q.f==="abbina" ? q.pairs.map(x=>x[0]+" = "+x[1]).join(" · ") : q.f==="ordina" ? q.s.it : q.f==="grammar" ? (q.g.a + " " + q.g.ok + " " + q.g.b).replace(/\s+([.,!?])/g,"$1").trim() : (q.f==="completa"||q.f==="ascolta") ? q.s.it : q.f==="significa" ? q.w[0] + " = " + q.w[1] : q.w[1] + " = " + q.w[0];
    fb = `<div class="qfb ${right===null?"skip":right?"good":"bad"}"><b>${right===null?"Nessun problema!":right?stars+"Giusto!":"Quasi! Ecco:"}</b><p class="p">${esc(line)}</p>${q.f==="tessere" ? `<p class="en" style="display:block">${esc(q.t.en)}</p>` : ""}${q.f==="grammar" && q.g.why ? `<p class="en" style="display:block">${esc(q.g.why)}</p>` : ""}</div>
      <button class="go" id="prNext">${PR.i < PR.q.length-1 ? "Continua" : "Fine del giro"} <span aria-hidden="true">→</span></button>`;
  }
  el.innerHTML = prHead() + `<div class="prbody">${body}${fb}</div>`;
  prWire(el);
}
function prAnswer(v){
  const q = PR.q[PR.i]; if(PR.a!=null) return;
  PR.a = v;
  if(v!=="skip"){ if(v===q.ok){ PR.ok++; SFX.pick(); } else SFX.tap(); }
  if(q.f==="completa"||q.f==="ascolta") say(q.s.it); else if(q.f==="grammar") say((q.g.a+" "+q.g.ok+" "+q.g.b).trim()); else if(q.f==="comesidice") say(q.w[0]); else if(q.f==="significa") say(q.w[0]);
  prDraw();
}
function prWire(el){
  el.querySelector("#prX").onclick = ()=>{ prClose(); if(!PR.bank) showAfterNext(true); };
  el.querySelectorAll("[data-po]").forEach(b=>b.onclick=()=>prAnswer(+b.dataset.po));
  el.querySelectorAll(".js-prplay").forEach(b=>b.onclick=()=>{ if(!canSpeak) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang="it-IT"; u.rate = b.dataset.slow ? .6 : .88; if(itVoice) u.voice = itVoice; speechSynthesis.speak(u); });
  const sk = el.querySelector("#prSkip"); if(sk) sk.onclick = ()=>prAnswer("skip");
  const q = PR.q[PR.i];
  if(q && q.f==="ascolta" && PR.a==null && !q.played){ q.played = true; setTimeout(()=>{ const b = el.querySelector(".js-prplay"); if(b) b.click(); }, 400); }
  if(q && (q.f==="significa") && PR.a==null && !q.played){ q.played = true; setTimeout(()=>say(q.w[0]), 300); }
  if(q && (q.f==="qualefoto"||q.f==="toccafoto") && PR.a==null && !q.played){ q.played = true; setTimeout(()=>say(q.f==="qualefoto" ? q.t.ask : q.t.ask), 300); }
  el.querySelectorAll("[data-pab]").forEach(b=>b.onclick=()=>{
    const side = b.dataset.pab, k = +b.dataset.k, a = PR.a || { m:[] };
    if(a.m.includes(k)) return; PR.bad = null;
    if(!PR.sel || PR.sel.side===side){ PR.sel = { side, k }; SFX.tap(); if(side==="it") say(q.pairs[k][0]); }
    else if(PR.sel.k===k){ a.m.push(k); PR.sel = null; SFX.pick(); say(q.pairs[k][0]); PR.a = a; if(a.m.length===4) PR.ok++; }
    else { PR.bad = { [PR.sel.side]:PR.sel.k, [side]:k }; PR.sel = null; SFX.tap(); setTimeout(()=>{ PR.bad = null; prDraw(); }, 700); }
    PR.a = a; prDraw();
  });
  el.querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>{
    const k = +b.dataset.pt, a = PR.a || { o:[] }, need = q.tiles.length - 1;
    if(b.dataset.placed){ a.o = a.o.filter(x=>x!==k); }
    else if(!a.o.includes(k) && a.o.length < need){ a.o.push(k); say(q.tiles[k].replace(/[.,!?]/g,"")); }
    PR.a = a;
    if(a.o.length===need){ const right = a.o.map(x=>q.tiles[x]).join(" ")===q.s.it; if(right){ PR.ok++; SFX.pick(); } else SFX.tap(); setTimeout(()=>say(q.s.it), 350); }
    prDraw();
  });
  el.querySelectorAll("[data-pz]").forEach(b=>b.onclick=()=>{ const s = PR.a || { open:[] }; if(s.pick!=null) return; const k = +b.dataset.pz; if(!s.open.includes(k)){ s.open.push(k); SFX.tap(); } PR.a = s; b.classList.add("off"); b.disabled = true; });
  el.querySelectorAll("[data-pzo]").forEach(b=>b.onclick=()=>{ const s = PR.a || { open:[] }; if(s.pick!=null) return; s.pick = +b.dataset.pzo; PR.a = s;
    if(s.pick===q.t.ok){ PR.ok++; SFX.pick(); } else SFX.tap(); say(q.t.fact); prDraw(); });
  const tp = el.querySelector("#prTap"); if(tp) tp.onclick = (e)=>{
    const s = PR.a || { tries:[], found:false }; if(s.found) return;
    const r = tp.getBoundingClientRect(), x = 100*(e.clientX-r.left)/r.width, y = 100*(e.clientY-r.top)/r.height, t = q.t;
    let hit = x>=t.x[0] && x<=t.x[1] && y>=t.y[0] && y<=t.y[1];
    if(hit && t.not) hit = !(x>=t.not[0][0] && x<=t.not[0][1] && y>=t.not[1][0] && y<=t.not[1][1]);
    s.tries.push({ x, y, hit });
    if(hit){ s.found = true; s.hit = s.tries.length===1 || true; PR.ok++; SFX.pick(); say("Sì! " + t.label); }
    else if(s.tries.length>=3){ s.found = true; s.hit = false; SFX.tap(); say(t.label); }
    else SFX.tap();
    PR.a = s; prDraw(); };
  const nx = el.querySelector("#prNext"); if(nx) nx.onclick = ()=>{ PR.i++; PR.a = null; PR.sel = null; SFX.next(); prDraw(); el.scrollTop = 0; };
  const a1 = el.querySelector("#prAgain"); if(a1) a1.onclick = ()=>{ SFX.next(); prStart(1); };
  const go = el.querySelector("#prGo"); if(go) go.onclick = ()=>{ prClose(); if(PR.bank){ return; } if(LESSON.last){ showAfterNext(true); } else { SFX.next(); openLesson(LESSON.nextId); } };
}
function prEnd(){
  const el = $("#prBox"), n = PR.q.length, all = PR.ok===n;
  S.practised = (S.practised||0) + 1; save();
  el.innerHTML = prHead().replace(/width:\d+%/,"width:100%") + `<div class="prbody prend">
    <div class="prfox big"><img class="foximg" src="${FOX_SRC}" alt=""></div>
    <h2>${words(all ? "Perfetto!" : "Ben fatto!")}</h2>
    <p class="prscore"><b>${PR.ok}</b> su ${n}</p>
    <p class="prsub">${PR.round ? "Due giri finiti!" : "Primo giro finito."}<span>${PR.round ? "Two rounds done!" : "First round done. One more?"}</span></p>
    ${PR.round ? "" : `<button class="go ghost" id="prAgain">Un altro giro</button>`}
    <button class="go nudge" id="prGo">${PR.bank ? "Fine" : LESSON.last ? "Avanti" : "Prossima lezione"} <span class="arr" aria-hidden="true">→</span></button>
  </div>`;
  SFX.done(); if(all) confetti();
  prWire(el);
}
/* the opening picture of a lesson (the ice-age course draws its own: see its course.js) */
function heroHTML(){
  const hp = PHOTOS[LESSON.hero];
  return `<div class="hero photo" id="hero">
    <img class="himg" src="${hp.cover||hp.src}" alt="${esc(hp.alt)}" style="object-position:${hp.cover?"50% 50%":hp.pos||"50% 50%"}">
    <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
    ${hp.url?`<a class="hcred" href="${hp.url}" target="_blank" rel="noopener">Foto: ${esc(hp.credit)}</a>`:`<span class="hcred">${esc(hp.credit)}</span>`}
    ${heroText()}
  </div>`;
}
function heroText(){
  return `<div class="herotext">
    <div class="kicker">Lezione ${LESSON.n} di ${COURSE.lessons.length}</div>
    <h1>${words(LESSON.it)}</h1>
    <p class="titleen">${esc(LESSON.en)}</p>${INTRO[LESSON.id]?`<p class="hlede">${esc(INTRO[LESSON.id])}</p>`:""}
  </div>`;
}
function renderStep(i){
  const st = STEPS[i];
  const el = document.createElement("section");
  el.className = "step"; el.dataset.i = i;
  if(st.type==="hero"){
    el.className = "";
    el.innerHTML = heroHTML();
  }
  else if(st.type==="warmup"){
    el.innerHTML = `<div class="label">Prima di iniziare</div>
      <h2>${words("Quattro parole")}</h2>
      <div class="vgrid">${WARM.map((w,i)=>`<div class="vcell"><button class="vcard ${i===0?"wiggle":""}" data-v="${i}" style="--c1:${w.c[0]};--c2:${w.c[1]};--c3:${w.c[2]}" aria-label="${esc(w.it)}">
        <span class="vin">
          <span class="vface vfront">${FLAKE}<span class="vit">${esc(w.it)}</span><span class="vtap">${ICON.speak}Tocca</span></span>
          <span class="vface vback"><span class="vit" style="color:var(--ink)">${esc(w.it)}</span><span class="ven">${esc(w.en)}</span></span>
        </span></button>${inMyWords(w.it)?`<button type="button" class="vadd done" data-v="${i}" disabled>${ICON.check||"✓"} In My Words</button>`:`<button type="button" class="vadd" data-v="${i}" aria-label="Add ${esc(w.it)} to My Words"><span class="vplus" aria-hidden="true">+</span>My Words</button>`}</div>`).join("")}</div>`;
  }
  else if(st.type==="quiz"){ el.classList.add("qz"); const shut = noteShut(st, i); el.innerHTML = (st.pre==="note" ? noteHTML(st.note) : st.pre==="fold" ? foldHTML(st.note) : "") + `<div class="qbody"${shut?" hidden":""}>${quizHTML(st, i)}</div>`; }
  else if(st.type==="end"){ el.innerHTML = endHTML(); }
  else if(st.type==="story"){
    const hasText = st.blocks.some(b=>b.k==="p");
    let barDone = false;
    el.innerHTML = st.blocks.map(b=>{
      let out = "";
      if(hasText && !barDone && !st.nobar && BAR_BEFORE.includes(b.k)){ out = pagebar(); barDone = true; }
      return out + block(b);
    }).join("");
  }
  return el;
}
/* The pieces a story step is made of. A course adds its own kinds in its course.js: BLOCKS.map = b => mapFig(); */
const BLOCKS = {
  label: b => `<div class="label">${esc(b.t)}</div>`,
  h: b => `<h2>${words(b.t)}</h2>`,
  p: b => para(b.it, b.en),
  fig: b => FIG[b.f]().replace("</div>", b.cap?`<div class="cap">${esc(b.cap)}</div></div>`:"</div>"),
  photo: b => photo(b.f),
  photobare: b => photoBare(b.f),
  spots: () => spots(),
  fox: b => fox(b.it, b.en),
  note: () => noteHTML()
};
/* the Listen and EN buttons come just before the first of these */
let BAR_BEFORE = ["p","spots","fig","photo","photobare"];
function block(b){ return BLOCKS[b.k] ? BLOCKS[b.k](b) : ""; }
/* ---------- questions ---------- */
function quizDone(st, a){
  if(XQ[st.q]) return XQ[st.q].done(st, a);
  if(a==null) return false;
  if(st.q==="grammar") return Array.isArray(a) && st.rows.every((r,k)=>a[k]!=null);
  if(st.q==="abbina" || st.q==="suoni") return a==="skip" || (!!a.m && a.m.length===st.pairs.length);
  if(st.q==="riddle") return !!a.done;
  if(st.q==="pick") return !!a.s && st.items.filter(t=>t.ok).every(t=>a.s.includes(st.items.indexOf(t)));
  if(st.q==="ordina") return !!a.o && a.o.length===st.target.length;
  if(st.q==="chat") return a.t>=st.turns.length;
  return true;
}
const MARK = ["A","B","C","D"];
const CH = {};                        /* fox chat: how many bubbles are on screen, and whether the fox is typing */
const num = v => (Number.isInteger(+v) ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : (+v).toFixed(1).replace(".", ","));   /* 3600 → 3.600 */
let ABB = null, ABW = null;            /* Abbina: the tile you picked first, and a wrong pair that flashes red */
const STV = {}, STT = {};             /* Stima: slider value, and whether you moved it */
function qhead(t, en){ return `<h3 class="qtitle" data-say="${esc(t)}">${words(t)}</h3>${en?`<p class="en">${esc(en)}</p>`:""}`; }
function optCls(k, ok, picked){
  if(picked==null) return "";
  if(k===ok) return "right";
  if(k===picked) return "wrong";
  return "dim";
}
/* A guess: a question whose answer is not in the story yet. It always looks the same: a gold card with "Take a guess".
   These formats are guesses by themselves; in course.js, guess:true makes another question one, guess:false takes it away. */
const GUESSES = ["numero", "stima", "confronto", "tessere"];
/* Answers are never drawn in the order in which they are written, or the right one sits in the same place too often.
   mixed() gives the places: numbers go from small to large, everything else is shuffled. The order stays the same during
   one play of the lesson (S.mix) and is new when the learner starts again. What is saved is always the written place. */
const plainNum = o => typeof o==="string" && /^\d[\d.]*(,\d+)?$/.test(o.trim()) ? +o.trim().replace(/\./g,"").replace(",", ".") : NaN;
function mixed(opts, i, extra){
  const ix = opts.map((o,k)=>k), n = opts.map(plainNum);
  if(n.every(x=>!isNaN(x))) return ix.sort((a,b)=>n[a]-n[b]);
  let h = (S.mix || 1) + (i+1)*7919 + (extra||0)*104729;
  const rnd = ()=>{ h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h>>>15), 1 | h); t = (t + Math.imul(t ^ (t>>>7), 61 | t)) ^ t; return ((t ^ (t>>>14))>>>0) / 4294967296; };
  for(let a=ix.length-1; a>0; a--){ const b = Math.floor(rnd()*(a+1)); [ix[a],ix[b]] = [ix[b],ix[a]]; }
  return ix;
}
const newMix = ()=> 1 + Math.floor(Math.random()*1e9);
const isGuess = st => st.guess ?? GUESSES.includes(st.q);
const guessCard = html => `<div class="guess"><span class="gtag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.7 10.7c.5.4.7 1 .7 1.6V15h6v.3c0-.6.2-1.2.7-1.6A6 6 0 0012 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Take a guess</span>${html}</div>`;
/* An answer to choose is a button. After answering it is plain text, and every Italian word in it can be tapped for its meaning */
const ans = (done, cls, attrs, t) => done ? `<div class="${cls} read"><span>${words(t)}</span></div>` : `<button class="${cls}" ${attrs}>${esc(t)}</button>`;
function quizHTML(st, i){ const h = quizBody(st, i); return isGuess(st) ? guessCard(h) : h; }
function quizBody(st, i){
  if(XQ[st.q]) return XQ[st.q].html(st, i);
  const a = S.qa[i];
  const dis = a!=null ? "disabled" : "";
  if(st.q==="completa"){
    const done = a!=null, right = a===st.ok;
    return pagebar() + `
      <p class="qsent" data-say="${esc(done ? st.say : st.before + "…")}">${words(st.before)} <span class="blank ${done?"ok":""}">${done ? words(st.opts[st.ok]) : "&nbsp;"}</span>${words(st.after)}</p>
      <p class="en">${esc(st.en)}</p>
      <div class="choices">${mixed(st.opts,i).map(k=>ans(done, `qopt ${optCls(k,st.ok,a)}`, `data-q="${i}" data-o="${k}"`, st.opts[k])).join("")}</div>
      ${done ? `<div class="qfb ${right?"good":"bad"}"><b>${words(right?st.good:st.bad)}</b><p class="en">${esc(st.sayEn)}</p></div>` : ""}`;
  }
  if(st.q==="numero"){
    const done = a!=null, right = a===st.ok;
    return pagebar() + `
      <div class="qcard">
        <div class="qask"><span class="qm" aria-hidden="true">?</span><div><span data-say="${esc(st.ask)}">${words(st.ask)}</span><p class="en">${esc(st.askEn)}</p></div></div>
        <div class="choices${st.opts.some(o=>o.length>5)?" longnum":""}">${mixed(st.opts,i).map(k=>done ? `<div class="qopt num ${optCls(k,st.ok,a)} read"><b>${esc(st.opts[k])}</b><span>${words(st.unit)}</span></div>` : `<button class="qopt num" data-q="${i}" data-o="${k}"><b>${esc(st.opts[k])}</b><span>${esc(st.unit)}</span></button>`).join("")}</div>
      </div>
      ${done ? `<div style="height:10px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
  if(st.q==="grammar"){
    const arr = Array.isArray(a) ? a : [];
    const done = quizDone(st, arr), score = st.rows.filter((r,k)=>arr[k]===r.ok).length;
    return (st.pre ? "" : pagebar()) + `<h3 class="qtitle">${words(st.title)}</h3>${st.titleEn?`<p class="en">${esc(st.titleEn)}</p>`:""}` + st.rows.map((r,k)=>{
      const p = arr[k], has = p!=null;
      return `<div class="grow">
        <p class="qsent" data-say="${esc((has ? r.a+" "+r.ok+" "+r.b : r.a+"… "+r.b).trim())}">${words(r.a)} <span class="blank ${has?"ok":""}" style="min-width:70px">${has?words(r.ok):"&nbsp;"}</span> ${words(r.b)}</p>
        <p class="en">${esc(r.en)}</p>
        <div class="choices ${st.choices.length>2?"":"two"}">${st.choices.map(c=>ans(has, `qopt ${has?(c===r.ok?"right":(c===p?"wrong":"dim")):""}`, `data-q="${i}" data-row="${k}" data-c="${esc(c)}"`, c)).join("")}</div>
      </div>`;
    }).join("") + (done ? `<p class="qscore" style="color:${score===st.rows.length?"#2f6b3f":"#9a3412"}">${score} su ${st.rows.length}${score===st.rows.length?" – perfetto!":""}</p>` : "");
  }
  if(st.q==="ascolta"){
    const skipped = a==="skip", done = a!=null, right = a===st.ok;
    return pagebar() + `
      <div class="playrow">
        <button class="playbig js-play" data-t="${esc(st.line)}" aria-label="Ascolta la frase"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg></button>
        <button class="playslow js-play" data-t="${esc(st.line)}" data-slow="1" aria-label="Ascolta piano">slow</button>
      </div>
      <p class="qsent c" data-say="${esc(st.line)}">${words(st.before)} <span class="blank ${done?"ok":""}">${done ? words(st.opts[st.ok]) : "&nbsp;"}</span>${words(st.after)}</p>
      <p class="en" style="text-align:center">${esc(st.en)}</p>
      <div class="choices col">${mixed(st.opts,i).map(k=>ans(done, `qopt ${skipped ? (k===st.ok?"right":"dim") : optCls(k,st.ok,a)}`, `data-q="${i}" data-o="${k}"`, st.opts[k])).join("")}</div>
      ${done ? `<div class="qfb ${skipped?"skip":(right?"good":"bad")}"><b>${words(skipped?st.skipped:(right?st.good:st.bad))}</b></div>`
             : `<button class="showans js-skip" data-q="${i}">I can't listen right now</button>`}`;
  }
  if(st.q==="scegli"){
    const done = a!=null, right = a===st.ok;
    return pagebar() + qhead(st.ask, st.askEn) + `
      <div class="choices col">${mixed(st.opts,i).map((k,n)=>`<${done?"div":"button"} class="qopt row ${optCls(k,st.ok,a)}${done?" read":""}" ${done?"":`data-q="${i}" data-o="${k}"`}><span class="mk">${done&&k===st.ok?"✓":(done&&k===a?"✕":MARK[n])}</span><span class="ot">${done?words(st.opts[k].it):esc(st.opts[k].it)}<small class="en">${esc(st.opts[k].en)}</small></span></${done?"div":"button"}>`).join("")}</div>
      ${done ? `<div class="qfb ${right?"good":"bad"}"><b>${words(right?st.good:st.bad)}</b><p class="p" data-say="${esc(st.fact)}">${words(st.fact)}</p><p class="en">${esc(st.factEn)}</p></div>` : ""}`;
  }
  if(st.q==="vf"){
    const done = a!=null, right = a===st.ok;
    const b = (v,l)=>ans(done, `qopt ${done?(v===st.ok?"right":(v===a?"wrong":"dim")):""}`, `data-q="${i}" data-o="${v}"`, l);
    return pagebar() + `
      <div class="vfcard"><p class="qsent" data-say="${esc(st.stmt)}">${words(st.stmt)}</p><p class="en">${esc(st.en)}</p></div>
      <div class="choices two">${b("v","Vero")}${b("f","Falso")}</div>
      ${done ? `<div class="qfb ${right?"good":"bad"}"><b>${words(right?st.good:st.bad)}</b><p class="p" data-say="${esc(st.fact)}">${words(st.fact)}</p><p class="en">${esc(st.factEn)}</p></div>` : ""}`;
  }
  /* sounds on the left, the written words on the right; the words and their English come when all are matched */
  if(st.q==="suoni"){
    const m = (a && a.m) || [], skipped = a==="skip", done = quizDone(st, a);
    const cls = (side,k)=> m.includes(k) ? "right" : (ABW && ABW.i===i && ABW[side]===k ? "wrong" : (ABB && ABB.i===i && ABB.side===side && ABB.k===k ? "sel" : ""));
    const t = (side,k,n)=>`<button class="qopt abbt ${side==="it"?"snd":""} ${cls(side,k)}" data-ab="${i}" data-side="${side}" data-k="${k}" ${side==="it"?`aria-label="Suono ${n+1}"`:""} ${m.includes(k)?"disabled":""}>${side==="it" ? ICON.soundOn + WAVE : esc(st.pairs[k][0])}</button>`;
    return `<h3 class="qtitle">${words("Ascolta e abbina")}</h3>
      ${done ? `<div class="abpairs">${st.pairs.map((p,k)=>`<div class="abrow" style="animation-delay:${k*.09}s"><span class="qopt abbt right snd"><button type="button" class="sndb js-saytext" data-t="${esc(p[0])}" aria-label="Ascolta">${ICON.soundOn}</button><span>${words(p[0])}</span></span><span class="abl" aria-hidden="true"></span><span class="qopt abbt right">${esc(p[1])}</span></div>`).join("")}</div>
        <div class="qfb ${skipped?"skip":"good"}"><b>${words(skipped?"Nessun problema!":"Perfetto! Hai sentito bene.")}</b></div>`
      : `<div class="abb"><div>${st.pairs.map((p,k)=>t("it",k,k)).join("")}</div><div>${st.order.map(k=>t("w",k)).join("")}</div></div>
        <button class="showans js-skip" data-q="${i}">I can't listen right now</button>`}`;
  }
  if(st.q==="abbina"){
    const m = (a && a.m) || [], done = m.length===st.pairs.length;
    const cls = (side,k)=> m.includes(k) ? "right" : (ABW && ABW.i===i && ABW[side]===k ? "wrong" : (ABB && ABB.i===i && ABB.side===side && ABB.k===k ? "sel" : ""));
    const t = (side,k,label)=>`<button class="qopt abbt ${cls(side,k)}" data-ab="${i}" data-side="${side}" data-k="${k}" ${m.includes(k)?"disabled":""}>${esc(label)}</button>`;
    return pagebar() + `<h3 class="qtitle">${words(st.title)}</h3>
      ${done ? `<div class="abpairs">${st.pairs.map((p,k)=>`<div class="abrow" style="animation-delay:${k*.09}s"><span class="qopt abbt right"><span>${words(p[0])}</span></span><span class="abl" aria-hidden="true"></span><span class="qopt abbt right">${esc(p[1])}</span></div>`).join("")}</div>` : `<div class="abb"><div>${st.pairs.map((p,k)=>t("it",k,p[0])).join("")}</div><div>${st.order.map(k=>t("en",k,st.pairs[k][1])).join("")}</div></div>`}
      ${done ? `<div class="qfb good"><b>${words(st.good)}</b><p class="en">${esc(st.goodEn)}</p></div>` : ""}`;
  }
  if(st.q==="foto"){
    const done = a!=null, right = a===st.ok;
    return pagebar() + qhead(st.ask, st.askEn) + `
      <div class="fotos">${mixed(st.photos,i).map((n,at)=>{ const p = PHOTOS[st.photos[n]];
        return `<button class="foto ${done?(n===st.ok?"right":(n===a?"wrong":"dim")):""}" data-q="${i}" data-o="${n}" ${dis} aria-label="Foto ${at+1}"><img src="${p.src}" alt="" style="object-position:${p.pos||"50% 50%"}" loading="lazy">${done&&(n===st.ok||n===a)?`<span class="fmark">${n===st.ok?"✓":"✕"}</span>`:""}</button>`; }).join("")}</div>
      <p class="fcred">Foto: ${mixed(st.photos,i).map(n=>st.photos[n]).map(k=>`<a href="${PHOTOS[k].url}" target="_blank" rel="noopener">${esc(PHOTOS[k].credit)}</a>`).join(" · ")}</p>
      ${done ? `<div style="height:10px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
  if(st.q==="riddle"){
    const r = Object.assign({ h:0, x:[], o:[] }, a || {}), shown = Math.min(st.clues.length, 1 + r.h);
    const canHint = shown < st.clues.length || st.opts.some((o,k)=>k!==st.ok && !r.x.includes(k) && !r.o.includes(k));
    return pagebar() + `
      <div class="foxrow rid"><img class="foximg" src="${FOX_SRC}" alt="La volpe di LinguaLecta"><div class="bubble plain">Solve the riddle.</div></div>
      ${qhead(st.title, st.titleEn)}
      <div class="clues">${st.clues.slice(0,shown).map((c,n)=>`<div class="clue"><span class="cn">${n+1}</span><div><span data-say="${esc(c)}">${words(c)}</span><p class="en">${esc(st.cluesEn[n])}</p></div></div>`).join("")}</div>
      <div class="choices col">${mixed(st.opts,i).map(k=>{ const c = r.done ? (k===st.ok?"right":"dim") : (r.x.includes(k)?"wrong":(r.o.includes(k)?"out":""));
        return ans(r.done, `qopt ${c}`, `data-q="${i}" data-o="${k}" ${r.x.includes(k)||r.o.includes(k)?"disabled":""}`, st.opts[k]); }).join("")}</div>
      ${r.w && !r.done ? `<p class="tryagain">${words("No, prova ancora!")}</p>` : ""}
      ${r.done ? `<div style="height:10px"></div>${para(st.solved, st.solvedEn)}` : `<button class="hintbtn js-hint" data-q="${i}" ${canHint?"":"disabled"}>Give me a hint</button>`}`;
  }
  if(st.q==="ordina"){
    const o = (a && a.o) || [], done = o.length===st.target.length, shown = !!(a && a.shown), right = done && !shown && o.every((t,p)=>t===st.target[p]);
    return (st.pre ? "" : pagebar()) + `<h3 class="qtitle">${words(st.head)}</h3>
      <div class="ordline">${o.length ? o.map(t=>done ? `<span class="tile ${right?"ok":shown?"":"no"}">${words(st.tiles[t])}</span>` : `<button class="tile" data-or="${i}" data-t="${t}" data-placed="1">${esc(st.tiles[t])}</button>`).join("") : ""}</div>
      <div class="bank">${st.shuffled.map(t=>{ const used = o.includes(t); return `<button class="tile ${used?"ghost":""}" data-or="${i}" data-t="${t}" ${used||done?"disabled":""}>${esc(st.tiles[t])}</button>`; }).join("")}</div>
      ${done ? "" : `<button class="showans" data-orshow="${i}">Show the answer</button>`}
      ${done ? `<div class="qfb ${right?"good":shown?"shown":"bad"}"><b>${words(right?"Giusto!":shown?"Ecco la frase giusta:":"Quasi! La frase giusta è:")}</b><p class="p" data-say="${esc(st.say)}">${hl(words(st.say), [st.hlw])}</p><p class="en" style="display:block">${esc(st.noteEn)}</p></div>` : ""}`;
  }
  if(st.q==="pick"){
    const s0 = (a && a.s) || [], need = st.items.filter(t=>t.ok).length, got = s0.filter(k=>st.items[k].ok).length, done = got===need;
    const last = [...s0].reverse().find(k=>!st.items[k].ok), lw = last!=null && !done ? st.items[last] : null;
    return pagebar() + qhead(st.ask, st.askEn) + `
      <div class="pkgrid">${mixed(st.items,i).map(k=>{ const t = st.items[k], on = s0.includes(k), c = on ? (t.ok?"right":"wrong") : (done?"dim":"");
        return `<${on||done?"div":"button"} class="pkc ${c}" ${on||done?"":`data-pk="${i}" data-o="${k}"`}>${ING[t.k]||""}<b>${on||done?words(t.it):esc(t.it)}</b><span class="en">${esc(t.en)}</span>${on?`<i class="pkm">${t.ok?"✓":"✕"}</i>`:""}</${on||done?"div":"button"}>`; }).join("")}</div>
      <p class="pkcount">${done?"":`${got} / ${need}`}</p>
      ${lw ? `<div class="qfb bad"><b data-say="${esc(lw.why)}">${words(lw.why)}</b><p class="en">${esc(lw.whyEn)}</p></div>` : ""}
      ${done ? `<div class="qfb good"><b>${s0.length===need?"Perfetto!":"Ecco!"}</b><p class="p" data-say="${esc(st.fact)}">${words(st.fact)}</p><p class="en">${esc(st.factEn)}</p></div>` : ""}`;
  }
  if(st.q==="tocca"){
    const done = a!=null, right = a===st.ok;
    return pagebar() + `<h3 class="qtitle">${words(st.ask)}</h3>
      <p class="tocca${st.toks.every(t=>t.length===1)?" big":""}">${st.toks.map((t,k)=>done ? `<span class="tw ${k===st.ok?"ok":(k===a?"no":"")}">${t.length===1?esc(t):words(t)}</span>` : `<button class="tw" data-q="${i}" data-o="${k}">${esc(t)}</button>`).join(" ")}</p>
      <p class="en">${esc(st.en)}</p>
      ${done ? `<div class="qfb ${right?"good":"bad"}"><b>${words(right?st.good:st.bad)}</b></div>` : ""}`;
  }
  if(st.q==="stima"){
    const done = a!=null, v = done ? st.truth : (STV[i] ?? st.start), moved = !!STT[i];
    const good = done && Math.abs(a.g - st.truth) <= st.near;
    return pagebar() + `<h3 class="qtitle" data-say="${esc(st.ask)}">${words(st.ask)}</h3>${st.askEn?`<p class="en">${esc(st.askEn)}</p>`:""}` + `
      <div class="stima">
        <div class="sval">${done?(st.pre ?? "più di "):""}${num(v)}${st.unit?` <small>${esc(st.unit)}</small>`:""}</div>
        <div class="srange"><input type="range" min="${st.min}" max="${st.max}" step="${st.step}" value="${v}" data-st="${i}" aria-label="${esc(st.aria || "Quanti?")}" ${done?"disabled":""}>${!done && !moved ? `<span class="shand" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-.5V4.5a1.5 1.5 0 013 0V10m0-1a1.5 1.5 0 013 0v4.5a6.5 6.5 0 01-6.5 6.5H11a6 6 0 01-4.8-2.4L3.6 14a1.6 1.6 0 012.4-2.1L9 14.5" fill="#fff" stroke="#231d19" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : ""}</div>
      </div>
      ${done ? `<div style="height:10px"></div>${para(st.fact, st.factEn)}` : ""}`;
  }
  if(st.q==="chat"){
    const c = Object.assign({ t:0, w:{} }, a || {}), msgs = [];
    for(let t=0; t<=Math.min(c.t, st.turns.length-1); t++){
      msgs.push(Object.assign({ fox:1 }, st.turns[t].fox));
      if(t < c.t){ const ok = st.turns[t].opts.find(o=>o.ok); msgs.push({ it:ok.it, en:ok.en }); }
    }
    if(c.t >= st.turns.length) msgs.push(Object.assign({ fox:1 }, st.end));
    const ch = CH[i] || (CH[i] = { shown:0, typing:false }), typing = ch.typing && msgs.length && msgs[msgs.length-1].fox;
    const cur = c.t < st.turns.length && !ch.typing ? st.turns[c.t] : null, from = ch.shown;
    const html = `<div class="chat">${msgs.map((m,n)=>{ const nw = n >= from ? " bpop" : "";
        if(m.fox && typing && n===msgs.length-1) return `<div class="cfox bpop"><img class="foximg" src="${FOX_SRC}" alt=""><div class="cb fox typing" aria-label="La volpe scrive…"><i></i><i></i><i></i></div></div>`;
        return m.fox
        ? `<div class="cfox${nw}"><img class="foximg" src="${FOX_SRC}" alt=""><div class="cb fox" role="button" tabindex="0" data-say="${esc(m.it)}">${words(m.it)}<span class="en">${esc(m.en)}</span></div></div>`
        : `<div class="cb me${nw}${nw?" okflash":""}" role="button" tabindex="0" data-say="${esc(m.it)}">${words(m.it)}<span class="en">${esc(m.en)}</span></div>`; }).join("")}</div>
      ${cur ? `<div class="copts">${mixed(cur.opts,i,c.t+1).map((k,n)=>{ const o = cur.opts[k], w = c.w[c.t+"-"+k]; return `<button class="copt ${w?"no":""}${from<msgs.length?" bpop":""}" style="animation-delay:${.25+n*.07}s" data-q="${i}" data-o="${k}" ${w?"disabled":""}>${esc(o.it)}${w?`<span class="en" style="display:block">${esc(o.en)}</span>`:""}</button>`; }).join("")}</div>` : ""}`;
    ch.shown = typing ? msgs.length - 1 : msgs.length;
    return html;
  }
  return "";
}
function answer(i, val, row){
  const st = STEPS[i];
  if(typeof val==="string" && /^\d+$/.test(val)) val = +val;
  if(st.q==="pick"){
    const p = { s:((S.qa[i] && S.qa[i].s) || []).slice() };
    if(p.s.includes(val)) return;
    const t = st.items[val]; p.s.push(val);
    if(t.ok) SFX.pick(); else SFX.tap();
    S.qa[i] = p; save(); rerenderQ(i);
    const need = st.items.filter(x=>x.ok).length;
    if(p.s.filter(k=>st.items[k].ok).length===need) setTimeout(()=>say(st.fact), 300); else say(t.ok ? t.it : t.why);
    return;
  }
  if(st.q==="riddle"){
    const r = Object.assign({ h:0, x:[], o:[] }, S.qa[i] || {});
    if(r.done || r.x.includes(val)) return;
    if(val===st.ok){ r.done = true; r.w = false; SFX.pick(); say(st.solved); }
    else { r.x = [...r.x, val]; r.w = true; SFX.tap(); say(st.opts[val]); }
    S.qa[i] = r; save(); rerenderQ(i); return;
  }
  if(st.q==="chat"){
    const c = Object.assign({ t:0, w:{} }, S.qa[i] || {});
    if(c.t >= st.turns.length) return;
    const o = st.turns[c.t].opts[val], sec = document.querySelector(`section.step[data-i="${i}"]`);
    if(o.ok){
      if(CH[i] && CH[i].busy) return;
      CH[i] = Object.assign(CH[i] || { shown:0 }, { busy:true });
      const b = sec && sec.querySelector(`.copt[data-o="${val}"]`);
      if(b){ b.classList.add("ok"); sec.querySelectorAll(".copt").forEach(x=>x.disabled = true); }
      SFX.pick(); say(o.it);
      setTimeout(()=>{
        c.t++; S.qa[i] = c; save(); CH[i].typing = true; rerenderQ(i);
        setTimeout(()=>{ CH[i].typing = false; CH[i].busy = false; rerenderQ(i); say(c.t < st.turns.length ? st.turns[c.t].fox.it : st.end.it);
          const last = sec && [...sec.querySelectorAll(".cb")].pop(); if(last && S.step===i) last.scrollIntoView({ block:"nearest", behavior:"smooth" }); }, 950);
      }, 600);
      return;
    }
    else { c.w = Object.assign({}, c.w, { [c.t+"-"+val]:1 }); SFX.tap(); say(o.it); }
    S.qa[i] = c; save(); rerenderQ(i);
    return;
  }
  if(st.q==="grammar"){
    const arr = Array.isArray(S.qa[i]) ? S.qa[i].slice() : [];
    if(arr[row]!=null) return;
    arr[row] = val; S.qa[i] = arr;
    const r = st.rows[row];
    (val===r.ok ? SFX.pick : SFX.tap)();
    say((r.a+" "+r.ok+" "+r.b).trim());
  } else {
    if(S.qa[i]!=null && !(st.q==="suoni" && val==="skip")) return;
    S.qa[i] = val;
    if(val==="skip"){ if(canSpeak) speechSynthesis.cancel(); SFX.tap(); }
    else {
      (val===st.ok ? SFX.pick : SFX.tap)();
      if(st.q==="completa") say(st.say);
      else if(st.q==="numero") say(st.fact);
      else if(st.q==="ascolta") say(st.line);
      else if(st.q==="scegli" || st.q==="vf" || st.q==="foto") say(st.fact);
      else if(st.q==="tocca") say(st.toks.join(" "));
    }
  }
  save(); rerenderQ(i);
}
function rerenderQ(i){
  const st = STEPS[i];
  const sec = document.querySelector(`section.step[data-i="${i}"]`);
  if(sec){
    (sec.querySelector(".qbody") || sec).innerHTML = quizHTML(st, i); wire(sec);
    if(sec.classList.contains("show-en")){ const b = sec.querySelector(".qbody .js-enall"); if(b){ b.classList.add("on"); b.setAttribute("aria-pressed", true); } }
  }
  updateChrome();
  if(sec && i===S.step && !sec.dataset.done && quizDone(st, S.qa[i])){ sec.dataset.done = 1; requestAnimationFrame(()=>showFeedback(sec)); }
}
/* just answered: the page moves up by itself when the explanation is under the button */
function showFeedback(sec){
  const low = sec.getBoundingClientRect().bottom - (innerHeight - (cta && cta.offsetHeight || 96));
  if(low > 0) scrollBy({ top:low, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
/* a small sound wave for the sound buttons */
const WAVE = `<span class="wave" aria-hidden="true">${[6,12,8,16,22,14,18,9,13,6].map(h=>`<i style="height:${h}px"></i>`).join("")}</span>`;
function abTap(i, side, k){
  const st = STEPS[i], m = ((S.qa[i] && S.qa[i].m) || []).slice();
  if(m.includes(k)) return;
  ABW = null;
  if(st.q==="suoni" && side==="it" && ABB && ABB.i===i && ABB.side!==side && ABB.k!==k) say(st.pairs[k][0]);
  if(!ABB || ABB.i!==i || ABB.side===side){ ABB = { i, side, k }; SFX.tap(); if(side==="it") say(st.pairs[k][0]); }
  else if(ABB.k===k){ m.push(k); S.qa[i] = { m }; ABB = null; SFX.pick(); say(st.pairs[k][0]); save(); }
  else { ABW = { i }; ABW[ABB.side] = ABB.k; ABW[side] = k; ABB = null; SFX.tap(); setTimeout(()=>{ if(ABW && ABW.i===i){ ABW = null; rerenderQ(i); } }, 800); }
  rerenderQ(i);
}
function hint(i){
  const st = STEPS[i], r = Object.assign({ h:0, x:[], o:[] }, S.qa[i] || {});
  if(r.done) return;
  if(1 + r.h < st.clues.length){ r.h++; say(st.clues[r.h]); }
  else { const k = st.opts.findIndex((o,k)=>k!==st.ok && !r.x.includes(k) && !r.o.includes(k)); if(k<0) return; r.o = [...r.o, k]; }
  r.w = false; SFX.tap(); S.qa[i] = r; save(); rerenderQ(i);
}
function ordTap(i, t, placed){
  const st = STEPS[i], o = ((S.qa[i] && S.qa[i].o) || []).slice();
  if(o.length===st.target.length) return;
  if(placed){ o.splice(o.indexOf(t), 1); SFX.tap(); }
  else if(!o.includes(t)){
    o.push(t); say(st.tiles[t].replace(/[.,!?]/g,""));
    if(o.length===st.target.length){ const right = o.every((x,p)=>x===st.target[p]); setTimeout(()=>{ (right?SFX.pick:SFX.tap)(); say(st.say); }, 450); }
    else SFX.tap();
  }
  S.qa[i] = o.length ? { o } : null; save(); rerenderQ(i);
}
function stimaMove(i, v, input){
  STV[i] = v; const first = !STT[i]; STT[i] = true;
  const st = STEPS[i], sec = input.closest(".qbody");
  sec.querySelector(".sval").innerHTML = num(v) + (st.unit ? ` <small>${esc(st.unit)}</small>` : "");
  if(first){ const h = sec.querySelector(".shand"); if(h) h.remove(); updateChrome(); }
}
function checkStima(i){
  const st = STEPS[i]; if(!STT[i] || S.qa[i]!=null) return;
  S.qa[i] = { g: STV[i] ?? st.start };
  (Math.abs(S.qa[i].g - st.truth) <= st.near ? SFX.pick : SFX.tap)(); say(st.fact);
  save(); rerenderQ(i);
}
/* Grammar Spotlight card */
function hl(html, forms){ forms.forEach(f=>{ html = html.split(`data-w="${f}">`).join(`data-w="${f}" data-hl="1">`); }); return html.replace(/<span class="w" (data-w="[^"]+") data-hl="1">/g,'<span class="w hlw" $1>'); }
function noteTag(t){ return `<div class="nt"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>${t}</div>`; }
function noteBody(N){
  return `<div class="npairs ${N.pairs.length>2?"three":""}">
      ${N.pairs.map(p=>`<div class="npair"><div class="nw">${esc(p.w)}</div><div class="nm">${esc(p.m)}</div><div class="nex" data-say="${esc(p.ex)}">${hl(words(p.ex), p.hl || N.hl)}</div><p class="en">${esc(p.exEn)}</p></div>`).join("")}
    </div>
    <div class="ntools">${canSpeak?`<button class="chip icon js-sayall" aria-label="Ascolta">${ICON.speak}</button>`:""}<button class="chip js-enall" aria-pressed="false">EN</button>${N.more?`<button class="nmore js-nmore" data-nk="${esc(noteKey(N))}">More about this rule<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`:""}</div>`;
}
function noteHTML(N){
  N = N || LESSON.note;
  return `<div class="note">
    ${noteTag("Grammar Spotlight")}
    <h3>${esc(N.title)}</h3>
    <p class="rule">${hlEn(N.ruleEn || N.rule, N.hl)}</p>
    ${noteBody(N)}
  </div>`;
}
/* a step the learner has met before: the fox asks "Ricordi?", and a tap opens the same card */
function foldHTML(N){
  return `<div class="foxrow ricordi"><img class="foximg" src="${FOX_SRC}" alt=""><div class="bubble plain">Ricordi?</div></div>
  <details class="note nfold"><summary>${noteTag("Grammar Spotlight: Refresher")}<svg class="nfarr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    <h3>${esc(N.title)}</h3>
    <p class="rule">${hlEn(N.ruleEn || N.rule, N.hl)}</p></summary>
    ${noteBody(N)}
  </details>`;
}
/* ---------- Grammar Spotlight: English rule + "More about this rule" pop-up (24 Dec 2026) ---------- */
const NOTE_REG = {};
/* English text with the Italian forms highlighted */
function hlEn(text, forms){
  text = text || ""; forms = (forms||[]).filter(Boolean).slice().sort((a,b)=>b.length-a.length);
  if(!forms.length) return esc(text);
  const re = new RegExp("(^|[^A-Za-zÀ-ÿ'])(" + forms.map(f=>f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|") + ")(?![A-Za-zÀ-ÿ])", "gi");
  let out = "", at = 0, m;
  while((m = re.exec(text))){ const s = m.index + m[1].length; out += esc(text.slice(at, s)) + `<b class="hlw">${esc(m[2])}</b>`; at = s + m[2].length; re.lastIndex = at; }
  return out + esc(text.slice(at));
}
/* *word* marks Italian in the explanation */
function moreText(t){ return String(t||"").split(/\*([^*]+)\*/).map((x,i)=> i%2 ? `<b class="gmit">${esc(x)}</b>` : esc(x)).join(""); }
function noteKey(N){ const k = N.id || N.title; NOTE_REG[k] = N; return k; }
function moreSheet(k){
  const N = NOTE_REG[k]; if(!N || !N.more) return;
  const M = N.more;
  const tbl = M.table ? `<div class="gmtbl"><table>${M.table.head && M.table.head.some(Boolean) ? `<tr>${M.table.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>` : ""}${M.table.rows.map(r=>`<tr>${r.map((c,j)=>`<td${j===0&&M.table.head&&M.table.head[0]===""?' class="who"':""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>` : "";
  const sh = openSheet(`<div class="gm">
    <div class="gmtop"><span class="gmpill">More about this rule</span><button class="gmx js-gmx" aria-label="Close">×</button></div>
    <h3>${esc(N.title)}</h3>
    <p class="gmrule">${hlEn(N.ruleEn || N.rule, N.hl)}</p>
    ${M.lead ? `<p class="gmlead">${moreText(M.lead)}</p>` : ""}
    <ul class="gmpts">${(M.points||[]).map(p=>`<li>${moreText(p)}</li>`).join("")}</ul>
    ${tbl}
    <h4>More examples</h4>
    <div class="gmex">${(M.examples||[]).map((e,i)=>`<button class="gme js-gme" data-i="${i}"><span class="gmeit">${hlEn(e.it, e.hl)}</span><span class="gmeen">${esc(e.en)}</span>${canSpeak?`<span class="gmes">${ICON.speak}</span>`:""}</button>`).join("")}</div>
    ${M.tip ? `<div class="gmtip"><b>Tip</b><span>${moreText(M.tip)}</span></div>` : ""}
    <div class="sbtns"><button class="sbtn primary js-gmx">Got it</button></div>
  </div>`);
  sh.querySelectorAll(".js-gmx").forEach(b=>b.onclick=closePop);
  sh.querySelectorAll(".js-gme").forEach(b=>b.onclick=()=>{ const e = M.examples[+b.dataset.i]; if(e) say(e.it, b); });
}
/* ------------------------------------------------------------
   The treasure chest: every finished lesson opens one lock, and the lesson that opens the last one opens the chest.
   In it is the find of the course (ll-finds.js).
   ------------------------------------------------------------ */
function lockStates(){ return LESSON_IDS.map(id=>!!lessonState(id).done); }
function locksText(open, n){
  const left = n - open;
  return left===0 ? "Tutti i lucchetti sono aperti! Tocca lo scrigno." : left===1 ? "Ne manca solo uno!" : `Ne mancano ${left}.`;
}
function inPool(){ return `✓ In your ${LLFinds.POOLS[FIND.pool]}`; }
function findCard(play){ return LLFinds.card(APP_ID, { base:"../../", play, fact:`<span data-say="${esc(FIND.fact)}">${words(FIND.fact)}</span>` }); }
/* the chest with everything that comes out of it; openPrize() plays it */
function prizeHTML(locks, found, opens){
  const ready = locks.every(Boolean);   /* opens = a tap opens the chest, now or after this lesson's lock */
  return `<div class="prizebox">
    ${found ? "" : `<div class="chestwrap" id="chestWrap">${opens
      ? `<button class="chest ${ready?"wiggle":""}" id="chest" aria-label="Apri lo scrigno">${chestSVG(COURSE.chest, locks)}</button>`
      : `<div class="chest" id="chest" role="img" aria-label="Lo scrigno: ${locks.filter(Boolean).length} di ${locks.length} lucchetti aperti">${chestSVG(COURSE.chest, locks)}</div>`}</div>`}
    <div class="findwrap" id="findWrap" ${found?"":"hidden"}>${findCard(false)}<button class="mbtn add" id="addDisc" ${found?"disabled":""}>${found ? inPool() : `+ Add to ${LLFinds.POOLS[FIND.pool]}`}</button></div>
  </div>`;
}
/* the photographer's name, small on the photo of the next lesson; our own drawings have none */
function nextCredit(){
  const p = NEXT.url ? NEXT : Object.values(PHOTOS).find(x=>x.url && (x.src===NEXT.img || x.cover===NEXT.img));
  return p ? `<a class="hcred" href="${p.url}" target="_blank" rel="noopener">Foto: ${esc(p.credit)}</a>` : "";
}
function endHTML(){
  const locks = lockStates(), me = LESSON_IDS.indexOf(LESSON.id), fresh = !S.lock; locks[me] = true;
  const n = locks.length, open = locks.filter(Boolean).length, all = open===n, found = all && !!courseSum().find;
  PRIZE = { me, n, open, all, found, fresh, finale: LESSON.last || (all && !found) };
  if(fresh && !found) locks[me] = false;
  const ef = found ? { it:"Ecco la tua scoperta!", en:"Here's your discovery!" }
    : all ? { it:"È l'ultimo lucchetto! Che cosa c'è nello scrigno?", en:"It's the last lock! What's in the chest?" }
    : { it:"Ogni lezione apre un lucchetto dello scrigno.", en:"Every lesson opens a lock on the chest." };
  const t = locksText(open, n);
  return `<div class="end">
    <h2>${words("Lezione completata!")}</h2>
    ${fox(ef.it, ef.en)}
    ${prizeHTML(locks, found, all)}
    ${found ? "" : `<div class="lockmsg ${fresh?"wait":""}" id="lockMsg" aria-live="polite"><b>${all ? t : `${open} di ${n} lucchetti aperti. ${t}`}</b></div>`}
    <button class="go nudge ${fresh && !all ? "wait" : ""}" id="lockNext" ${all && !found ? "hidden" : ""}>Continua <span aria-hidden="true">↓</span></button>
    <div class="after" id="after" hidden>${practiceOffer()}<div id="afterNext" ${sceneNow() || PRACTICE[LESSON.id]?"hidden":""}>
      ${PRIZE.finale ? "" : `<div class="nextbig">
        <div class="nxcard">
          <div class="nxpic"><img src="${NEXT.img}" alt="${esc(NEXT.alt)}" style="object-position:${NEXT.pos||"50% 50%"}">${nextCredit()}</div>
          <div class="nxbody">
            <div class="nx-t">${esc(NEXT.it)}</div>
            <div class="ten">${esc(NEXT.en)}</div>
            <p class="nxq">${esc(INTRO[LESSON.nextId])}</p>
            <button class="go nudge" id="nextLesson">Inizia la lezione ${LESSON.n+1} <span class="arr" aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>`}
    </div></div>
  </div>`;
}
/* this lesson's lock springs open, shortly after the end of the lesson appears */
function openLock(root){
  const ch = root.querySelector("#chest"), msg = root.querySelector("#lockMsg"), lk = ch && ch.querySelectorAll(".lk")[PRIZE.me];
  if(!lk) return;
  setTimeout(()=>{
    if(!ch.isConnected) return;
    lk.classList.add("on","pop"); SFX.pick(); sparkle(lk);
    S.lock = 1; save();
    msg.classList.remove("wait"); msg.classList.add("appear"); say(PRIZE.all ? "Tutti i lucchetti sono aperti!" : "Un lucchetto aperto!");
    if(PRIZE.all) ch.classList.add("wiggle"); else setTimeout(()=>{ root.querySelector("#lockNext").classList.remove("wait"); }, 700);
  }, 1500);
}
/* tap on the chest: the locks fall, the lid opens, and the find comes out on its gold card */
function openPrize(root, then){
  const ch = root.querySelector("#chest"), wrap = root.querySelector("#findWrap"), ad = root.querySelector("#addDisc"), msg = root.querySelector("#lockMsg");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, T = calm ? .15 : 1;
  if(!ch || ch.dataset.go || ch.querySelector(".lk:not(.on)")) return;
  ch.dataset.go = 1; ch.classList.remove("wiggle"); ch.classList.add("shake"); SFX.tap(); if(msg) msg.hidden = true;
  const L = [...ch.querySelectorAll(".lk")]; L.forEach((l,i)=>setTimeout(()=>{ l.classList.remove("pop"); l.classList.add("off"); }, (150 + i*70)*T));
  const t = (450 + L.length*70)*T;
  setTimeout(()=>{ ch.classList.remove("shake"); ch.classList.add("open"); ch.setAttribute("aria-label","Lo scrigno è aperto"); SFX.reveal(); sparkle(ch); }, t);
  setTimeout(()=>{
    root.querySelector("#chestWrap").hidden = true; wrap.hidden = false;
    const card = wrap.querySelector(".findcard"); card.classList.add("play"); setTimeout(()=>{ SFX.find(); confetti(); say(FIND.it); }, 900*T); setTimeout(()=>card.classList.remove("play"), 2000);
    const y = wrap.getBoundingClientRect().top + scrollY - $("#top").offsetHeight - 14;
    scrollTo({ top:y, behavior: calm ? "auto" : "smooth" });
  }, t + 1900*T);
  ad.onclick = ()=>{
    if(ad.disabled) return; ad.disabled = true;
    setCourse("find"); ad.textContent = inPool();
    SFX.done(); confetti(); sparkle(ad); say("Aggiunta alle tue scoperte!");
    if(then) setTimeout(then, 1400);
  };
}
function showAfter(){
  const after = $("#after"), b = $("#lockNext"); if(b) b.hidden = true; after.hidden = false;
  if(sceneNow()); else if(PRACTICE[LESSON.id]) say("Ripassiamo?"); else showAfterNext(false);
  const y = after.getBoundingClientRect().top + scrollY - $("#top").offsetHeight - 6;
  scrollTo({ top:y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
/* ------------------------------------------------------------
   Course complete. A fox look is for a whole set of courses (SETS in ll-finds.js)
   ------------------------------------------------------------ */
const LOOK_KEY = "lingualecta:foxlook";
function lookName(){ return LLFinds.setOf(APP_ID); }
function lookWorn(){ try{ return localStorage.getItem(LOOK_KEY)===lookName(); }catch(e){ return false; } }
function lookSVG(){
  const L = window.llSetLook(lookName());
  return `<svg viewBox="0 0 100 112" role="img" aria-label="La volpe con il look ${lookName()}"><defs>${L.d}</defs><g transform="translate(0 7)">${L.b}</g>${L.c}<g transform="translate(0 7)"><image href="${FOX_HEAD}" x="14" y="6" width="72" height="72"/>${L.h}</g></svg>`;
}
function lookDesc(){ const s = LLFinds.SETS[lookName()]; return `${s.it}<span>${s.en}</span>`; }
function lookHTML(){
  const name = lookName(); if(!name) return "";
  const cs = LLFinds.SETS[name].courses, open = LLFinds.lookOpen(name);
  if(!open) return `<div class="setbox">
    <div class="lookwrap"><div class="lookfox sil">${lookSVG()}</div><span class="lq" aria-hidden="true">?</span></div>
    <h3>${words("Un look speciale ti aspetta")}</h3>
    <p class="cen">Finisci tutti i corsi del gruppo per vederlo.</p><p class="cen2">Finish every course in this set to see your new look.</p>
    <div class="setrow">${cs.map(id=>{ const c = LLFinds.COURSES[id], ok = LLFinds.full(id); return ok ? `<span class="setc ok"><i aria-hidden="true">✓</i>${esc(c.it)}</span>` : `<a class="setc" href="../${c.dir}/"><i aria-hidden="true">${LLFinds.count(id)}/${c.n}</i>${esc(c.it)}<span class="arr" aria-hidden="true">→</span></a>`; }).join("")}</div>
  </div>`;
  const worn = lookWorn(), shown = worn || !!courseSum().look;
  return `<div class="lookwrap ${shown?"lit":""}" id="lookWrap"><span class="lburst" aria-hidden="true"></span><div class="lookfox ${shown?"":"sil"}" id="lookFox">${lookSVG()}</div>${shown?"":`<span class="lq" id="lookQ" aria-hidden="true">?</span>`}</div>
    <div class="lookname" id="lookName"><span>New fox look</span><b>${shown?name+"!":"???"}</b></div>
    <p class="lookdesc" id="lookDesc">${shown?lookDesc():`Un nuovo look ti aspetta…<span>You finished the whole set! A new look is waiting for you…</span>`}</p>
    ${shown ? `<button class="go ${worn?"worn":"nudge"}" id="wearLook">${worn?"✓ You're wearing it":"Put it on"}</button>` : `<button class="go nudge reveal" id="revealLook"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>Reveal</button>`}`;
}
function completeHTML(){
  if(!allDone()){
    const left = COURSE.lessons.filter(l=>!lessonState(l.id).done && l.id!==LESSON.id);
    return `<div class="nextbig"><div class="cdone">
      <div class="ck">Quasi! · Almost!</div>
      <h2>${words("Ultima lezione finita!")}</h2>
      <p class="cen">Finisci tutte le lezioni del corso per aprire lo scrigno.</p><p class="cen2">Finish every lesson in the course to open the chest.</p>
      ${left.map(l=>`<button class="go ice small" data-open="${l.id}">${esc(l.it)} <span class="arr" aria-hidden="true">→</span></button>`).join("")}
    </div></div>`;
  }
  const waiting = lookName() && LLFinds.lookOpen(lookName()) && !lookWorn();   /* first the look, then what to read next */
  return `<div class="nextbig"><div class="cdone">
    <div class="ck">Course complete!!!</div>
    <h2>${words("Corso completato!")}</h2>
    <p class="cen">${COURSE.done.it}</p><p class="cen2">${COURSE.done.en}</p>
    ${lookHTML()}
  </div></div>
  <div class="recs" id="recs" ${waiting?"hidden":""}>
    <h3>What next?</h3>
    <p class="recsub">Ti potrebbero piacere · You might like</p>
    ${RECS.map(r=>`<a class="rec" href="${r.href}"><img src="${r.img}" alt="" loading="lazy"><span><b>${esc(r.it)}</b><i>${esc(r.en)}</i></span><span class="arr" aria-hidden="true">→</span></a>`).join("")}
    <a class="go ghost lib" href="../../?go=library">Library</a>
  </div>`;
}
/* one padlock: iron when closed, gold when open (class on) */
function lockSVG(on){
  const sh = "M5 13 V7.5 a5 5 0 0 1 10 0 V13";
  return `<g class="lk${on?" on":""}"><g class="sh"><path d="${sh}" fill="none" stroke="#3d444d" stroke-width="4"/><path d="${sh}" fill="none" stroke="#a3adb8" stroke-width="2.4"/><path class="shg" d="${sh}" fill="none" stroke="#fff1c2" stroke-width="2.4"/></g>
    <rect x="1" y="11" width="18" height="15" rx="3.2" fill="#5b6570" stroke="#333a42" stroke-width="1.2"/><path d="M3.4 13.4 h13.2" stroke="#8d98a4" stroke-width="1.3" stroke-linecap="round"/>
    <g class="gold"><rect x="1" y="11" width="18" height="15" rx="3.2" fill="#f2bf52" stroke="#9a6516" stroke-width="1.2"/><path d="M3.4 13.4 h13.2" stroke="#fff1c2" stroke-width="1.5" stroke-linecap="round"/></g>
    <circle cx="10" cy="17.4" r="2.1" fill="#1f2328"/><path d="M9 18 h2 l.9 4.8 h-3.8z" fill="#1f2328"/></g>`;
}
/* one lock per lesson on the front of the chest: one row up to four, two rows above that */
function locksSVG(locks){
  const n = locks.length, one = n<=4, rows = one ? [n] : [Math.ceil(n/2), Math.floor(n/2)], s = one ? 1.22 : .98, pitch = one || rows[0]>3 ? 28.5 : 33;
  let k = 0, o = "";
  rows.forEach((c,r)=>{ for(let i=0;i<c;i++,k++){ const cx = 152 + (i-(c-1)/2)*pitch, y = (one ? 152 : 140+r*28) - (cx-152)*.054; o += `<g transform="translate(${(cx-10*s).toFixed(1)} ${y.toFixed(1)}) scale(${s})">${lockSVG(locks[k])}</g>`; } });
  return `<g class="locks">${o}</g>`;
}
/* the chest, with its locks (an array: true = open) or, without them, already open */
function chestSVG(theme, locks){
  const ice = theme==="ice";
  // geometry: body side A-B-C-D, front B-E-F-C, lid = half barrel over A,B,E,H
  const planks = [0.33,0.66].map(t=>{
    const yL = 136 + (208-136)*t, yR = 128 + (200-128)*t, xL = 78 + 4*t, xR = 226 - 4*t;
    return `<path d="M${xL} ${yL} L${xR} ${yR}" stroke="#5a2f16" stroke-width="1.6" opacity=".45"/>`;
  }).join("");
  const lidPlanks = [0.28,0.56,0.8].map(t=>{
    // points on left arch front curve and right arch front curve at parameter t (approx linear in y)
    const yl = 64 + (134-64)*t, xl = 60 + (80-60)*Math.pow(t,0.55);
    return `<path d="M${xl.toFixed(1)} ${yl.toFixed(1)} L${(xl+148).toFixed(1)} ${(yl-8).toFixed(1)}" stroke="#5a2f16" stroke-width="1.4" opacity=".4"/>`;
  }).join("");
  const rivet = (x,y)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff1c2"/><circle cx="${x}" cy="${y}" r="2.6" fill="url(#cw-gold)" stroke="#a8742a" stroke-width=".8"/>`;
  return `<svg viewBox="0 0 260 240" aria-hidden="true">
  <defs>
    <linearGradient id="cw-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5603a"/><stop offset="1" stop-color="#7c4225"/></linearGradient>
    <linearGradient id="cw-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b371d"/><stop offset="1" stop-color="#7f4426"/></linearGradient>
    <linearGradient id="cw-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8703f"/><stop offset="1" stop-color="#8a4b2a"/></linearGradient>
    <linearGradient id="cw-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd877"/><stop offset=".55" stop-color="#eab24a"/><stop offset="1" stop-color="#c98a2c"/></linearGradient>
    <radialGradient id="cw-glow" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffd877"/><stop offset="1" stop-color="#f5a742" stop-opacity="0"/></radialGradient>
    <clipPath id="cw-out"><path d="M-80 -160 L340 -160 L340 123 L227 123 L78 131 L33 119 L-80 119Z"/></clipPath>
    <linearGradient id="cw-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe8f5"/></linearGradient>
  </defs>
  ${ice?`<ellipse cx="132" cy="210" rx="116" ry="16" fill="#e4f1f8"/><ellipse cx="128" cy="206" rx="96" ry="10" fill="#fff"/>`
       :`<ellipse cx="132" cy="210" rx="108" ry="12" fill="#eadcc4"/>`}
  <!-- light (when open) -->
  <g class="rays" fill="#ffe39a">${[-62,-40,-18,4,26,48,70].map(a=>`<path d="M130 120 L${(130+105*Math.sin((a-4)*Math.PI/180)).toFixed(0)} ${(120-105*Math.cos((a-4)*Math.PI/180)).toFixed(0)} L${(130+105*Math.sin((a+4)*Math.PI/180)).toFixed(0)} ${(120-105*Math.cos((a+4)*Math.PI/180)).toFixed(0)}Z"/>`).join("")}</g><ellipse class="halo" cx="130" cy="118" rx="80" ry="40" fill="url(#cw-glow)"/>
  <g class="burst" stroke="#f3c55a" stroke-width="4" stroke-linecap="round"><path d="M14 92 l14 6 M10 112 l16 -2 M18 130 l12 -6 M246 86 l-14 8 M252 108 l-16 0 M244 128 l-12 -6"/></g>
  <!-- body -->
  <path d="M34 124 L78 136 L82 208 L40 192Z" fill="url(#cw-side)"/>
  <path d="M78 136 L226 128 L222 200 L82 208Z" fill="url(#cw-front)"/>
  ${planks}
  <path class="innerglow" d="M34 124 L78 136 L226 128 L182 116Z" fill="url(#cw-glow)"/>
  <!-- gold frame on the body -->
  <path d="M33 119 L78 131 L79 142 L34 130Z" fill="url(#cw-gold)"/>
  <path d="M78 131 L227 123 L226 134 L79 142Z" fill="url(#cw-gold)"/>
  <path d="M78 140 L90 139 L93 207 L82 208Z" fill="url(#cw-gold)"/>
  <path d="M212 132 L225 131 L222 200 L210 201Z" fill="url(#cw-gold)"/>
  <path d="M34 128 L40 129 L44 192 L40 192Z" fill="#c98a2c"/>
  <path d="M40 190 L82 205 L82 214 L39 198Z" fill="#c98a2c"/>
  <path d="M82 202 L223 195 L222 206 L82 214Z" fill="url(#cw-gold)"/>
  ${rivet(84,146)}${rivet(85,200)}${rivet(218,138)}${rivet(216,194)}${rivet(56,134)}${rivet(60,198)}
  ${locks ? locksSVG(locks) : ""}
  ${ice?`<g fill="#fff" opacity=".9"><path d="M84 207 q10 -9 22 -1 q-8 7 -22 1z"/><path d="M196 202 q10 -9 22 -2 q-8 8 -22 2z"/></g>
     <g stroke="#e6f3fa" stroke-width="1.4" stroke-linecap="round" opacity=".9">${[[112,176],[194,156],[60,164]].map(([x,y])=>`<path d="M${x-5} ${y} h10 M${x-2.5} ${y-4.3} l5 8.6 M${x+2.5} ${y-4.3} l-5 8.6"/>`).join("")}</g>`:""}
  <!-- lid -->
  <g class="lid">
    <path d="M60 64 L208 56 C 222 58, 232 86, 227 126 L 78 134 C 84 96, 74 66, 60 64 Z" fill="url(#cw-lid)"/>
    ${lidPlanks}
    <path d="M227 126 C 232 86, 222 58, 208 56" stroke="url(#cw-gold)" stroke-width="12" fill="none"/>
    <path d="M78 134 L227 126" stroke="url(#cw-gold)" stroke-width="8"/>
    <path d="M31 122 C 25 84, 44 60, 60 62 C 78 64, 88 96, 81 136 Z" fill="url(#cw-gold)"/>
    <path d="M42 121 C 38 94, 50 76, 60 77 C 71 78, 77 100, 72 130 Z" fill="#7f4426"/>
    <path d="M46 96 L72 102 M43 109 L73 115" stroke="#5a2f16" stroke-width="1.3" opacity=".45"/>
    ${rivet(36,114)}${rivet(77,124)}${rivet(223,118)}${rivet(219,76)}
    ${ice?`<path d="M28 96 C 26 66, 48 54, 62 56 L210 48 C 224 48, 234 62, 233 82 C 227 76, 221 82, 215 76 C 207 84, 197 74, 187 80 C 177 72, 165 82, 155 76 C 143 84, 133 74, 123 80 C 111 74, 99 84, 89 78 C 79 86, 71 76, 63 84 C 53 78, 43 92, 28 96 Z" fill="url(#cw-ice)"/>
      <path d="M62 58 L208 50" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <g fill="#cfe8f5"><path d="M92 136 l4 16 l4 -16z"/><path d="M118 134 l3 11 l3 -11z"/><path d="M174 131 l4 15 l4 -15z"/><path d="M200 130 l3 10 l3 -10z"/><path d="M66 130 l3 12 l3 -12z"/></g>`:""}
  </g>
  <!-- the find rises out of the chest -->
  <g clip-path="url(#cw-out)"><g class="loot"><image href="${LLFinds.img(APP_ID, "../../")}" x="50" y="-52" width="164" height="164"/></g></g>
  <!-- sparkles -->
  <g class="twk" fill="#f3c55a"><path d="M24 48 l3.5 9 l9 3.5 l-9 3.5 l-3.5 9 l-3.5 -9 l-9 -3.5 l9 -3.5z"/><path d="M236 40 l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5 -6.5 l-6.5 -2.5 l6.5 -2.5z"/><path d="M46 20 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z"/></g>
</svg>`;
}
function toast(msg){ const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(()=>t.remove(), 2500); }
function sparkle(el){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = el.getBoundingClientRect(), cv = document.createElement("canvas"); cv.className = "confetti"; document.body.appendChild(cv);
  cv.width = innerWidth; cv.height = innerHeight; const ctx = cv.getContext("2d");
  const P = Array.from({length:70}, ()=>{ const a = Math.random()*6.283, v = Math.random()*6+2; return { x:r.left+r.width/2, y:r.top+r.height*0.4, vx:Math.cos(a)*v, vy:Math.sin(a)*v-2, s:Math.random()*2.5+1, c:Math.random()<.5?"#f7d98a":"#e8f6ff" }; });
  let n = 0;
  (function loop(){ ctx.clearRect(0,0,cv.width,cv.height);
    for(const p of P){ p.vy += .12; p.vx *= .98; p.x += p.vx; p.y += p.vy; ctx.globalAlpha = Math.max(0, 1-n/70); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,6.283); ctx.fill(); }
    if(++n < 75) requestAnimationFrame(loop); else cv.remove(); })();
}

/* ============================================================
   LESSON FLOW
   ============================================================ */
let cta, goBtn;
/* Continua appears only once the end of the current page has been scrolled into view */
let seenStep = -1, endMark = null, endIO = null;
function watchEnd(){
  if(!endMark){ endMark = document.createElement("div"); endMark.className = "endmark"; endMark.setAttribute("aria-hidden","true"); }
  if(cta && cta.parentNode) cta.parentNode.insertBefore(endMark, cta);
  if(!("IntersectionObserver" in window)){ seenStep = S.step; return; }
  if(!endIO) endIO = new IntersectionObserver(es=>{
    if(es.some(e=>e.isIntersecting) && seenStep < S.step){ seenStep = S.step; updateChrome(); }
  }, { rootMargin:"0px 0px -60px 0px" });
  endIO.unobserve(endMark); endIO.observe(endMark);
}
function lesson(){
  S.view = "lesson"; save(); $(".bar").style.visibility = "visible";
  view.innerHTML = `<div class="feed" id="feed"></div>`;
  const feed = $("#feed");
  for(let i=0;i<=S.step;i++) feed.appendChild(renderStep(i));
  cta = document.createElement("div"); cta.className = "cta";
  cta.innerHTML = `<button class="zout" id="zout" aria-label="Back" hidden>−</button><button class="go" id="go"></button>`;
  feed.appendChild(cta);
  goBtn = $("#go");
  goBtn.onclick = next;
  $("#zout").onclick = ()=>{ ac(); { const sp = stepFig(); if(sp) zoomGo(sp.get()-1); }; };
  if(S.step >= STEPS.length-1) feed.classList.add("finished");
  wire(feed);
  watchEnd();
  updateChrome();
  if(S.step===0) startSnow();
}
function slotScore(st, a){
  if(st.q==="grammar"){ const arr = Array.isArray(a) ? a : []; return [st.rows.filter((r,k)=>arr[k]===r.ok).length, st.rows.length]; }
  if(st.q==="ordina"){ const o = (a && a.o) || []; return [!(a && a.shown) && o.length===st.target.length && o.every((t,p)=>t===st.target[p]) ? 1 : 0, 1]; }
  if(st.q==="chat"){ const n = st.turns.length, w = Object.keys((a && a.w) || {}).length; return [Math.max(0, n - w), n]; }
  return [1,1];
}
function slotCheck(){
  const st = STEPS[S.step];
  if(!st || !st.slot || !window.LLGrammar || !quizDone(st, S.qa[S.step])) return;
  S.gdone = S.gdone || {};
  if(S.gdone[S.step]) return;
  S.gdone[S.step] = 1; save();
  /* the answer was shown, not given: like a skipped question, the same step comes back at the next grammar spot */
  if(S.qa[S.step] && S.qa[S.step].shown) return;
  const r = slotScore(st, S.qa[S.step]); LLGrammar.complete(st.slot, r[0], r[1]);
}
function updateChrome(){
  const last = STEPS.length-1;
  const pct = Math.round((S.step / last) * 100);
  $("#barFill").style.width = Math.max(pct, 3) + "%";
  $(".bar").setAttribute("aria-valuenow", pct);
  const st = STEPS[S.step];
  const onHero = S.step===0;
  $("#top").classList.toggle("dark", onHero);
  if(!cta) return;
  cta.classList.toggle("onhero", onHero);
  goBtn.classList.toggle("ice", onHero);
  slotCheck();
  const needsGuess = st.type==="quiz" && !noteShut(st, S.step) && !quizDone(st, S.qa[S.step]);
  const notRead = S.step > 0 && seenStep < S.step;
  const act = stepAct(), sp = stepFig(), zo = $("#zout");
  cta.classList.toggle("hidden", (act ? act.wait : needsGuess) || notRead || st.type==="end");
  cta.classList.toggle("act", !!act);
  cta.classList.toggle("zooming", !!sp);
  zo.hidden = !(sp && sp.back && sp.get() > 0); if(!zo.hidden) zo.textContent = sp.back;
  goBtn.innerHTML = act ? `${act.label} <span aria-hidden="true">${act.icon}</span>` : (st.cta||"Continua") + ' <span aria-hidden="true">↓</span>';
}
/* Grammar Spotlight followed by a fox chat: the learner reads the spotlight, taps Continua, and the chat appears right under it (the spotlight stays on screen).
   Other grammar questions sit under the spotlight straight away. */
function noteShut(st, i){ return (st.pre==="note" || st.pre==="fold") && st.q==="chat" && !noteOpen(i); }
function noteOpen(i){ return !!((S.nopen && S.nopen[i]) || (S.qa && S.qa[i]!=null)); }
function openNote(){
  S.nopen = Object.assign({}, S.nopen, { [S.step]: 1 }); save();
  const sec = document.querySelector(`section.step[data-i="${S.step}"]`), qb = sec && sec.querySelector(".qbody");
  if(qb){ qb.hidden = false; qb.classList.add("qin"); }
  SFX.next(); updateChrome();
  const st = STEPS[S.step]; if(st.q==="chat") setTimeout(()=>say(st.turns[0].fox.it), 500);
  if(qb) requestAnimationFrame(()=>{ const r = qb.getBoundingClientRect(), y = window.scrollY + Math.min(r.top - $("#top").offsetHeight - 16, r.bottom - window.innerHeight + 40); if(y <= window.scrollY) return; window.scrollTo({ top:y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
}
function next(){
  ac();
  { const cur = STEPS[S.step]; if(cur && cur.type==="quiz" && noteShut(cur, S.step)){ openNote(); return; } }
  { const act = stepAct(); if(act){ if(!act.wait) act.go(); return; } }
  if(S.step >= STEPS.length-1) return;
  S.step++; S.total = STEPS.length; save(); logDay();
  const st = STEPS[S.step];
  const node = renderStep(S.step);
  $("#feed").insertBefore(node, cta);
  wire(node);
  watchEnd();
  updateChrome();
  if(st.type==="end"){ $("#feed").classList.add("finished"); S.done = true; save(); saveCourse(LESSON.nextId || LESSON.id); SFX.done(); confetti(); }
  else SFX.next();
  if(st.type==="quiz" && st.q==="chat" && !noteShut(st, S.step)) setTimeout(()=>say(st.turns[0].fox.it), 700);
  stopSnowSoon();
  // the app scrolls for you, as soon as the photos in this step have their size
  const my = ++LAND, land = ()=>{ if(my===LAND && node.isConnected){ fitStep(node); placeStep(node); } };
  addEventListener("pointerdown", ()=>{ LAND++; }, { once:true, capture:true });   /* never move the page once the learner has touched it */
  whenSized(node).then(late=>{ requestAnimationFrame(land); late.forEach(m=>m.addEventListener("load", land, { once:true })); });
  fetchAhead();
}
let LAND = 0;
/* A photo has no height until it is loaded; without this the end of the step slides off the screen after we have scrolled to it. At most half a second */
function whenSized(node){
  const L = [...node.querySelectorAll("img")].filter(m=>{ m.loading = "eager"; return !(m.complete && m.naturalWidth); });
  const wait = L.map(m=>new Promise(r=>{ m.addEventListener("load", r, { once:true }); m.addEventListener("error", r, { once:true }); }));
  return Promise.race([Promise.all(wait), new Promise(r=>setTimeout(r, 500))]).then(()=>L.filter(m=>!(m.complete && m.naturalWidth)));   /* gives back the photos that are still on their way */
}
/* the photos of the next steps are fetched while you read this one */
function fetchAhead(){
  STEPS.slice(S.step+1, S.step+4).forEach(st=>[...(st.blocks||[]).filter(b=>/^photo/.test(b.k)).map(b=>b.f), ...(st.photos||[])].forEach(k=>{ const p = PHOTOS[k]; if(p && !p.got){ p.got = new Image(); p.got.src = p.src; } }));
}
/* No scrolling for the last bit (user, 28 Dec 2026). A step that is a little too high for the screen gets a little less air, and then its photo gives up the rest.
   A step that is really longer than the screen stays as it is, and scrolls. */
const FIT = 200;
function fitStep(node){
  if(!node || !node.isConnected) return;
  const st = STEPS[+node.dataset.i], open = st && st.type==="quiz" && !quizDone(st, S.qa[+node.dataset.i]) && !noteShut(st, +node.dataset.i);   /* an open question has no Continua button yet */
  const room = innerHeight - $("#top").offsetHeight - (open ? 12 : 100), over = ()=>Math.ceil(node.offsetHeight - room);
  if(over() <= 0 || over() > FIT) return;
  node.classList.add("snug");
  let o = over(); if(o <= 0) return;
  const im = [...node.querySelectorAll(".photo img")].sort((a,b)=>b.offsetHeight-a.offsetHeight)[0], h = im ? im.offsetHeight : 0;
  if(im && h - o >= Math.max(130, h*.6)){ im.style.height = h - o + "px"; im.style.objectFit = "cover"; im.style.objectPosition = im.style.objectPosition || "50% 35%"; return; }   /* a little above the middle: that is where faces are */
  const ft = node.querySelectorAll(".foto"), fh1 = ft.length ? ft[0].offsetHeight - Math.ceil(o/ft.length) : 0;
  if(fh1 >= 96){ node.style.setProperty("--foto", fh1 + "px"); return; }
  if(ft.length && ft[0].offsetHeight - fo >= 84){ ft.forEach(m=>{ m.style.height = m.offsetHeight - fo + "px"; m.style.aspectRatio = "auto"; }); return; }
  /* a photo with dots is not cropped (the dots would move): it becomes a little smaller as a whole, and so does a drawing */
  const sp = node.querySelector(".spots"), H = sp ? sp.offsetHeight : 0;
  if(sp && H - o >= H*.78){ sp.style.width = Math.floor((H - o)/H*sp.offsetWidth) + "px"; sp.style.marginLeft = sp.style.marginRight = "auto"; return; }
  const fg = node.querySelector(".fig svg"), fh = fg ? fg.getBoundingClientRect().height : 0;
  if(fg && fh - o >= fh*.82){ fg.style.height = fh - o + "px"; return; }
  if(o > 24) node.classList.remove("snug");
}
/* where a new step lands (user, 25 Dec 2026): a short step sits at the bottom of the screen, just above the button,
   with the text before it still visible, so the buttons you press are near your thumb. A tall step starts at the top. */
function placeStep(node){
  const topH = $("#top").offsetHeight, top = node.offsetTop + node.offsetParent.getBoundingClientRect().top + scrollY;   /* not its rect: a new step is still sliding up, that would be 24 px too low */
  const ctaH = cta && !cta.classList.contains("hidden") && cta.offsetHeight ? cta.offsetHeight : 96;
  const atTop = top - topH - 4;
  const atBottom = top + node.offsetHeight - (innerHeight - ctaH);
  const y = Math.max(scrollY, Math.min(atTop, atBottom));
  scrollTo({ top:y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
function wire(root){
  root.querySelectorAll(".js-sayall").forEach(b=>b.onclick=()=>sayAll(b.closest("section")));
  root.querySelectorAll(".js-nmore").forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); moreSheet(b.dataset.nk); });
  root.querySelectorAll(".js-enall").forEach(b=>b.onclick=()=>{ const sec=b.closest("section"); const on=sec.classList.toggle("show-en"); b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); SFX.tap(); });
  root.querySelectorAll(".vcard").forEach(c=>c.onclick=()=>{
    const w = WARM[+c.dataset.v];
    say(w.it);
    if(!c.classList.contains("on")){ c.classList.add("on"); SFX.pick(); }
    else { c.classList.remove("on"); SFX.tap(); }
    c.parentNode.classList.toggle("on", c.classList.contains("on"));
    const all = [...c.closest(".vgrid").querySelectorAll(".vcard")];
    all.forEach(x=>x.classList.remove("wiggle"));
    const nextCard = all.find(x=>!x.classList.contains("on") && !x.dataset.seen && x!==c);
    c.dataset.seen = 1;
    if(nextCard) nextCard.classList.add("wiggle");
  });
  /* the learner chooses which of the four words go into My Words */
  root.querySelectorAll(".vadd").forEach(b=>b.onclick=e=>{
    e.stopPropagation();
    if(b.classList.contains("done")) return;
    const w = WARM[+b.dataset.v];
    addToMyWords(w.it, w.en, { kind:"word" });
    b.classList.add("done"); b.disabled = true; b.innerHTML = `${ICON.check||"✓"} In My Words`; b.removeAttribute("aria-label");
    SFX.pick(); toast("Added to My Words");
  });
  root.querySelectorAll(".dotbtn").forEach(d=>d.onclick=e=>{
    e.stopPropagation();
    const box = d.closest(".spotin"), i = d.dataset.s, sp = SPOTS[+i];
    say(sp.it);
    if(box.querySelector(`.spotlabel[data-s="${i}"]`)){ SFX.tap(); return; }
    d.classList.add("seen");
    const lab = document.createElement("div"); lab.className = "spotlabel"; lab.dataset.s = i;
    lab.style.left = sp.x + "%"; lab.style.top = sp.y + "%"; lab.style.setProperty("--t", SIDE[sp.side||"t"]);
    const have = inMyWords(sp.it);
    lab.innerHTML = `<span class="slt"><b>${esc(sp.it)}</b><i>${esc(sp.en)}</i></span>` + (have
      ? `<span class="sadd done" role="img" aria-label="In My Words">✓</span>`
      : `<button type="button" class="sadd" aria-label="Add ${esc(sp.it)} to My Words">+</button>`);
    box.appendChild(lab);
    const sb = lab.querySelector("button.sadd");
    if(sb) sb.onclick = ev => { ev.stopPropagation(); addToMyWords(sp.it, sp.en, { kind:"word" }); sb.outerHTML = `<span class="sadd done" role="img" aria-label="In My Words">✓</span>`; SFX.pick(); toast("Added to My Words"); };
    box.querySelectorAll(".dotbtn.seen").length === SPOTS.length ? SFX.pick() : SFX.tap();
  });
  root.querySelectorAll(".bubble").forEach(b=>b.onclick=e=>{
    if(e.target.closest(".w")) return;
    b.classList.toggle("on"); const bt = b.querySelector(".bt"); if(!bt) return;   /* a plain bubble has no sentence to say */
    say(bt.dataset.say);
    const f = b.parentNode.querySelector(".foximg"); f.classList.remove("talk"); void f.offsetWidth; f.classList.add("talk");
  });
  if(root.querySelector(".end")){
    const ch = root.querySelector("#chest"), ln = root.querySelector("#lockNext");
    if(ch && PRIZE.fresh) openLock(root);
    if(ch && PRIZE.all) ch.onclick = ()=>openPrize(root, showAfter);
    if(ln) ln.onclick = ()=>{ SFX.next(); showAfter(); };
  }
  const py = root.querySelector("#prYes"); if(py) py.onclick = ()=>{ SFX.next(); prStart(0, null); };
  const pn = root.querySelector("#prNo"); if(pn) pn.onclick = ()=>{ SFX.next(); showAfterNext(true); };
  const nl = root.querySelector("#nextLesson");
  if(nl) nl.onclick = ()=>{ SFX.next(); if(LESSON.nextId) openLesson(LESSON.nextId); };
  root.querySelectorAll(".cdone [data-open]").forEach(b=>b.onclick=()=>{ SFX.next(); openLesson(b.dataset.open); });
  const rv = root.querySelector("#revealLook");
  if(rv) rv.onclick = ()=>{
    rv.disabled = true; rv.classList.remove("nudge");
    const f = $("#lookFox"), wrap = $("#lookWrap");
    f.classList.add("shake"); SFX.tap();
    setTimeout(()=>{
      setCourse("look");
      f.classList.remove("shake","sil"); f.classList.add("revealed"); wrap.classList.add("lit","burstgo"); const q = $("#lookQ"); if(q) q.remove();
      const nm = $("#lookName b"); nm.textContent = lookName() + "!"; nm.classList.add("npop");
      $("#lookDesc").innerHTML = lookDesc();
      SFX.reveal(); confetti(); say(LLFinds.SETS[lookName()].say);
      setTimeout(()=>{ rv.outerHTML = `<button class="go nudge appear" id="wearLook">Put it on</button>`; wire($("#after")); }, 900);
    }, 750);
  };
  const wl = root.querySelector("#wearLook");
  if(wl) wl.onclick = ()=>{
    if(lookWorn()) return;
    try{ localStorage.setItem(LOOK_KEY, lookName()); }catch(e){}
    wl.textContent = "✓ You're wearing it"; wl.classList.add("worn"); wl.classList.remove("nudge");
    const f = $("#lookFox"); if(f){ f.classList.remove("hop"); void f.offsetWidth; f.classList.add("hop"); }
    SFX.done(); confetti(); say(LLFinds.SETS[lookName()].wear);
    const rc = $("#recs"); if(rc){ setTimeout(()=>{ rc.hidden = false; rc.classList.add("in"); rc.scrollIntoView({ behavior:"smooth", block:"start" }); }, 1100); }
  };
  root.querySelectorAll(".js-saytext").forEach(b=>b.onclick=()=>say(b.dataset.t));
  root.querySelectorAll(".qopt[data-q]").forEach(b=>b.onclick=()=>{
    const i = +b.dataset.q;
    if(b.dataset.row!=null) answer(i, b.dataset.c, +b.dataset.row);
    else answer(i, b.dataset.o);
  });
  root.querySelectorAll(".foto,button.tw,.copt").forEach(b=>b.onclick=()=>answer(+b.dataset.q, b.dataset.o));
  root.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>answer(+b.dataset.pk, b.dataset.o));
  root.querySelectorAll("[data-ab]").forEach(b=>b.onclick=()=>abTap(+b.dataset.ab, b.dataset.side, +b.dataset.k));
  root.querySelectorAll(".js-hint").forEach(b=>b.onclick=()=>hint(+b.dataset.q));
  root.querySelectorAll("[data-or]").forEach(b=>b.onclick=()=>ordTap(+b.dataset.or, +b.dataset.t, !!b.dataset.placed));
  /* stuck? show the sentence in the right order (counts as not right) */
  root.querySelectorAll("[data-orshow]").forEach(b=>b.onclick=()=>{ const i = +b.dataset.orshow, st = STEPS[i]; S.qa[i] = { o:st.target.slice(), shown:true }; save(); SFX.tap(); say(st.say); rerenderQ(i); });
  root.querySelectorAll("input[data-st]").forEach(r=>r.oninput=()=>stimaMove(+r.dataset.st, +r.value, r));
  root.querySelectorAll(".cb").forEach(b=>b.onclick=e=>{ if(e.target.closest(".w")) return; b.classList.toggle("on"); say(b.dataset.say); });   /* a word: its meaning; the bubble: the English line */
  root.querySelectorAll(".js-skip").forEach(b=>b.onclick=()=>answer(+b.dataset.q, "skip"));
  root.querySelectorAll(".js-play").forEach(b=>b.onclick=()=>{
    if(!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(b.dataset.t); u.lang = "it-IT"; u.rate = b.dataset.slow ? .6 : .88; if(itVoice) u.voice = itVoice;
    speechSynthesis.speak(u);
  });
}
/* word sheet: meaning, listen, all tenses, add to My Words */
let popEl = null;
function closePop(){ if(popEl){ popEl.remove(); popEl=null; } document.querySelectorAll(".w.hl").forEach(w=>w.classList.remove("hl")); }
function appData(){ try{ return JSON.parse(localStorage.getItem("linguaviva:v1")) || {}; }catch(e){ return {}; } }
function inMyWords(word){ const d = appData(); return !!(d.cards && d.cards[word] && !d.cards[word].core); }
function addToMyWords(word, en, extra){
  try{
    const d = appData(); d.cards = d.cards || {};
    if(!d.cards[word]) d.cards[word] = Object.assign({ word, en, due:new Date().toISOString(), intervalDays:0, ease:2.5, reps:0, courseId:"animali-glaciali", kind:"word" }, extra);
    else if(d.cards[word].core){ d.cards[word] = Object.assign({}, d.cards[word], { core:false, courseId:"animali-glaciali" }, extra); } /* a core word saved in a lesson becomes yours */
    localStorage.setItem("linguaviva:v1", JSON.stringify(d));
    return true;
  }catch(e){ return false; }
}
function openSheet(html){
  closePop();
  popEl = document.createElement("div");
  popEl.innerHTML = `<div class="sheet-back"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  document.body.appendChild(popEl);
  popEl.querySelector(".sheet-back").onclick = closePop;
  return popEl.querySelector(".sheet");
}
/* My Words keeps the sentence the word is in, not the whole paragraph */
const SENT = t => t.match(/[^.!?]+[.!?]+[»"”)]*\s*|[^.!?]+$/g) || [t];
function oneSentence(w, el, it, en){
  const I = SENT(it), E = SENT(en); if(!el || I.length < 2) return [it, en];
  const same = [...el.querySelectorAll(".w")].filter(x=>x.textContent===w.textContent), nth = Math.max(0, same.indexOf(w));
  let at = -1; for(let k=0;k<=nth;k++){ const p = it.indexOf(w.textContent, at + 1); if(p < 0) break; at = p; }
  let end = 0; const n = I.findIndex(x=>(end += x.length) > at);
  return at < 0 || n < 0 ? [it, en] : [I[n].trim(), E.length===I.length ? E[n].trim() : en];
}
function wordSheet(w){
  const key = w.dataset.w, form = w.textContent, en = GLOSS[key] || "—";
  const lemma = LEMMA[key], verb = lemma && VERBS[lemma];
  const sayEl = w.closest("[data-say]");
  const whole = (sayEl && sayEl.dataset.say) || "";
  const enEl = (sayEl && sayEl.classList.contains("cb") && sayEl.querySelector(".en")) || (w.closest(".para") && w.closest(".para").querySelector(".en")) || (sayEl && sayEl.nextElementSibling && sayEl.nextElementSibling.classList.contains("en") ? sayEl.nextElementSibling : null);
  const [sentence, sentEn] = oneSentence(w, sayEl, whole, (enEl && enEl.textContent) || "");
  const canAdd = !FUNC.has(key);
  const saved = canAdd && inMyWords(key);
  const sh = openSheet(`
    <div class="sw"><b>${esc(form)}</b>${canSpeak?`<button class="round js-sw" aria-label="Ascolta">${ICON.speak}</button>`:""}</div>
    <div class="sen">${esc(en)}</div>
    ${verb?`<div class="slem">Verbo: <b>${esc(lemma)}</b> · ${esc(verb.en)}</div>`:""}
    <div class="sbtns">
      ${verb?`<button class="sbtn js-tenses">Verb forms</button>`:""}
      ${canAdd?`<button class="sbtn primary js-add" ${saved?"disabled":""}>${saved?"In My Words ✓":"+ Add to My Words"}</button>`:""}
    </div>`);
  const sw = sh.querySelector(".js-sw"); if(sw) sw.onclick = ()=>say(form);
  const add = sh.querySelector(".js-add");
  if(add) add.onclick = ()=>{ if(addToMyWords(key, en, Object.assign({ lemma: lemma || key, example: sentence, sentenceEn: sentEn }, CTX.has(key) && sentence ? { ctx:true } : {}))){ add.disabled = true; add.textContent = "In My Words ✓"; SFX.pick(); } };
  const tb = sh.querySelector(".js-tenses"); if(tb) tb.onclick = ()=>tenseSheet(lemma, key.replace(/^c'/,""));
}
/* verb forms: only the three tenses an A2 learner needs (14 Dec 2026) */
const TENSE3 = [ { k:0, it:"Presente", en:"now" }, { k:1, it:"Passato", en:"what happened" }, { k:2, it:"Imperfetto", en:"how it was, what used to happen" } ];
function tenseSheet(lemma, form){
  const v = VERBS[lemma];
  const has = f => (" " + f.replace(/\//g," ") + " ").includes(" " + form + " ");
  let k = Math.max(0, TENSE3.findIndex(t=>v.t[t.k].some(has)));
  const sh = openSheet(`
    <div class="sw"><b class="vlemma">${esc(lemma)}</b>${canSpeak?`<button class="round js-sw" aria-label="Ascolta">${ICON.speak}</button>`:""}</div>
    <div class="slem">${esc(v.en)}</div>
    <div class="tseg" role="tablist">${TENSE3.map((t,i)=>`<button role="tab" data-k="${i}">${t.it}</button>`).join("")}</div>
    <p class="tense-en"></p>
    <div class="vlist"></div>`);
  const draw = ()=>{
    const t = TENSE3[k];
    sh.querySelectorAll(".tseg button").forEach(c=>{ const on = +c.dataset.k===k; c.classList.toggle("on", on); c.setAttribute("aria-selected", on); });
    sh.querySelector(".tense-en").textContent = t.en.charAt(0).toUpperCase() + t.en.slice(1);
    sh.querySelector(".vlist").innerHTML = v.t[t.k].slice(0,6).map((f,i)=> f==="—" ? "" :
      `<button class="vrow ${has(f)?"hit":""}" data-say="${esc(f)}"><span class="vr-it"><small>${PERS[i].replace(", ","/")}</small><b>${esc(f)}</b></span><span class="vr-en">${esc(verbEn(lemma, t.k, i))}</span></button>`).join("");
    sh.querySelectorAll(".vrow").forEach(c=>c.onclick=()=>say(c.dataset.say));
  };
  sh.querySelectorAll(".tseg button").forEach(c=>c.onclick=()=>{ k = +c.dataset.k; draw(); SFX.tap(); });
  sh.querySelector(".js-sw") && (sh.querySelector(".js-sw").onclick = ()=>say(lemma));
  draw();
}
document.addEventListener("click", e=>{
  const w = e.target.closest(".w");
  if(!w) return;
  w.classList.add("hl"); SFX.tap(); say(w.textContent);
  wordSheet(w);
});
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closePop(); });

/* ============================================================
   SNOW (hero only)
   ============================================================ */
let snowRAF = null, snowOn = false;
function startSnow(){
  const cv = $("#snow"); if(!cv) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d"); const dpr = Math.min(devicePixelRatio||1, 2);
  let W, H, flakes;
  function size(){ W = cv.clientWidth; H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  size(); addEventListener("resize", size);
  flakes = Array.from({length:110}, ()=>({ x:Math.random()*W, y:Math.random()*H, r:Math.random()*2.2+.6, v:Math.random()*.7+.35, d:Math.random()*Math.PI*2 }));
  snowOn = true;
  (function loop(t){
    if(!snowOn) return;
    ctx.clearRect(0,0,W,H); ctx.fillStyle = "rgba(255,255,255,.85)";
    for(const f of flakes){
      f.y += f.v; f.x += Math.sin(t/1400 + f.d)*.35;
      if(f.y > H+4){ f.y = -4; f.x = Math.random()*W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    snowRAF = requestAnimationFrame(loop);
  })(0);
}
function stopSnowSoon(){ setTimeout(()=>{ const h=$("#hero"); if(!h) return; const r=h.getBoundingClientRect(); if(r.bottom<0){ snowOn=false; cancelAnimationFrame(snowRAF);} }, 1500); }
addEventListener("scroll", ()=>{
  const h = $("#hero"); if(!h) return;
  const vis = h.getBoundingClientRect().bottom > 0;
  if(vis && !snowOn && S.view==="lesson") startSnow(); else if(!vis && snowOn){ snowOn=false; cancelAnimationFrame(snowRAF); }
  $("#top").classList.toggle("dark", h.getBoundingClientRect().bottom > 60);
}, {passive:true});

/* ============================================================
   CONFETTI
   ============================================================ */
function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.createElement("canvas"); cv.className = "confetti"; document.body.appendChild(cv);
  const ctx = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#b5532e","#e08a5a","#7fb8cf","#2f6f8a","#f2c14e","#4f7a3a"];
  const P = Array.from({length:120}, ()=>({ x:innerWidth/2, y:innerHeight*.35, vx:(Math.random()-.5)*11, vy:Math.random()*-11-3, s:Math.random()*6+4, r:Math.random()*6, vr:(Math.random()-.5)*.3, c:cols[(Math.random()*cols.length)|0] }));
  let n = 0;
  (function loop(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(const p of P){ p.vy += .32; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); }
    if(++n < 140) requestAnimationFrame(loop); else cv.remove();
  })();
}

/* ============================================================
   COURSE PAGE (where ✕ leads)
   ============================================================ */
function course(){
  S.view = "course"; save(); snowOn=false; closePop();
  $(".bar").style.visibility = "hidden";
  $("#top").classList.remove("dark");
  const finished = st => st.done && st.step >= ((st===S ? STEPS.length : st.total) || 99) - 1;
  const locks = lockStates(), nOpen = locks.filter(Boolean).length, all = nOpen===locks.length, found = all && !!courseSum().find;
  view.innerHTML = `<div class="course">
    <a class="backlink" href="../../?go=library">${ICON.back} Tutti i corsi</a>
    <div class="chead">
      <svg viewBox="0 0 240 170" aria-hidden="true"><use href="#${COURSE.icon}" color="#fff"/></svg>
      <div class="kicker">${COURSE.kicker} · ${COURSE.lessons.length} lezioni</div>
      <h1>${COURSE.title}</h1>
      <p>${COURSE.en}</p>
    </div>
    <${all?"button":"div"} class="prize ${found?"found":all?"ready":""}" id="prize"><span class="chest ${found?"open":""}">${chestSVG(COURSE.chest, found ? null : locks)}</span><span class="prizet">
      <b>${found ? esc(FIND.it) : all ? "Lo scrigno è pronto!" : `${nOpen} di ${locks.length} lucchetti aperti`}</b>
      <i>${found ? inPool() : all ? "All the locks are open. Tap to open the chest." : "Finish every lesson to open the chest."}</i></span></${all?"button":"div"}>
    ${COURSE.lessons.map((l,i)=>{ const st = lessonState(l.id), here = l.id===LESSON.id;
      return `<button class="lrow ${here?"here":""}" data-lesson="${l.id}">
        <div class="n ${st.done?"done":""}">${st.done?"✓":i+1}</div>
        <div><div class="lt">${esc(l.it)}</div><div class="ls">${esc(l.en)}</div></div>
        <div class="go2">${finished(st)?"Ricomincia":(st.step>0?"Continua":"Inizia")}</div>
      </button>`; }).join("")}
    ${sceneFor("big") ? sceneCard(sceneFor("big")) : (()=>{ const B = courseBank(), n = B ? B.ids.length : 0; return `<div class="cprac ${n?"":"off"}">
      <div class="cpi" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></div>
      <div class="cpt"><b>Ripassa il corso</b><span>${n ? `Parole, grammatica e frasi di ${n===1?"1 lezione":n+" lezioni"} · Practise what you've learned` : "Finish a lesson to practise it · Finisci una lezione per ripassare"}</span></div>
      <button class="go small" id="coursePrac" ${n?"":"disabled"}>Inizia</button></div>`; })()}
  </div>`;
  const pz = view.querySelector("#prize");
  if(all) pz.onclick = ()=>{
    SFX.tap(); const box = document.createElement("div"); box.innerHTML = prizeHTML(locks, found, true); pz.replaceWith(box);
    if(found){ const card = box.querySelector(".findcard"); card.classList.add("play"); setTimeout(()=>{ SFX.find(); say(FIND.it); }, 900); setTimeout(()=>card.classList.remove("play"), 2000); }
    else { box.querySelector("#chest").onclick = ()=>openPrize(box); setTimeout(()=>openPrize(box), 350); }
  };
  const cpb = view.querySelector("#coursePrac"); if(cpb) cpb.onclick = ()=>{ const B = courseBank(); if(B){ SFX.next(); prStart(0, B); } };
  view.querySelectorAll("[data-lesson]").forEach(o=>o.onclick = ()=>{
    SFX.next();
    if(o.dataset.lesson!==LESSON.id){ openLesson(o.dataset.lesson); return; }
    if(finished(S)) restartLesson(); lesson(); window.scrollTo(0,0);
  });
  window.scrollTo(0,0);
}


/* ============================================================
   TOP BAR BUTTONS
   ============================================================ */
/* a finished lesson opens fresh: questions reset, so it can be done again (finds and "done" are kept) */
function restartLesson(){ S.step = 0; S.guess = null; S.qa = {}; S.nopen = {}; S.gdone = {}; S.mix = newMix(); seenStep = -1; save(); if(window.LLGrammar){ LLGrammar.forget(LESSON.id); resolveSlots(); } }
function resolveSlots(){
  if(!RAW_STEPS) return;   /* a restart while the lesson is still starting: startCourse() does it */
  const paras = RAW_STEPS.filter(s=>s.type==="story").flatMap(s=>s.blocks.filter(b=>b.k==="p" && b.it));
  /* about 7 in 10 lessons get grammar; when this one doesn't, the slot's ordinary question is asked instead */
  STEPS = RAW_STEPS.map((s,i)=>{
    if(!(s.type==="quiz" && s.q==="slot")) return s;
    const g = window.LLGrammar ? LLGrammar.fill(s, { lesson:LESSON.id, index:i, paras }) : null;
    return g || s.fallback || null;
  }).filter(Boolean);
}
/* top-bar read aloud + EN (26 Dec 2026)
   Read aloud starts at the first Italian sentence visible on screen and goes on down the page.
   While it talks the button becomes Pause and Stop. EN shows the English on every page. */
const RD = { list:[], i:0, state:"idle", run:0 };
const RICON = {
  listen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="1.6" fill="currentColor"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6" fill="currentColor"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};
function readDraw(){
  const box = document.getElementById("readCtl"); if(!box) return;
  if(!canSpeak){ box.innerHTML = ""; return; }
  if(RD.state==="idle") box.innerHTML = `<button class="tbtn" id="rdGo" aria-label="Read aloud">${RICON.listen}</button>`;
  else box.innerHTML = `<span style="display:flex;gap:6px"><button class="tbtn live" id="rdPause" aria-label="${RD.state==="paused"?"Resume":"Pause"}">${RD.state==="paused"?RICON.play:RICON.pause}</button><button class="tbtn live" id="rdStop" aria-label="Stop">${RICON.stop}</button></span>`;
  const g = document.getElementById("rdGo"), p = document.getElementById("rdPause"), s = document.getElementById("rdStop");
  if(g) g.onclick = readStart;
  if(p) p.onclick = ()=>{ RD.state==="paused" ? readResume() : readPause(); };
  if(s) s.onclick = readStop;
}
function readClear(){
  document.querySelectorAll(".speaking,.speaking-all").forEach(x=>x.classList.remove("speaking","speaking-all"));
  document.querySelectorAll(".w.rd").forEach(x=>x.classList.remove("rd"));
}
function readVisible(){
  const topH = (document.getElementById("top")||{offsetHeight:0}).offsetHeight;
  const all = [...document.querySelectorAll("#view [data-say]")].filter(el=>{
    if(!el.dataset.say || !el.dataset.say.trim()) return false;
    if(el.closest("[hidden],.hidden")) return false;
    const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0;
  });
  /* the first paragraph that starts on screen; if none does, the one filling the screen */
  let k = all.findIndex(el=>{ const r = el.getBoundingClientRect(); return r.top >= topH - 6 && r.top < innerHeight - 60; });
  if(k < 0) k = all.findIndex(el=>{ const r = el.getBoundingClientRect(); return r.top < topH && r.bottom > innerHeight * .5; });
  return k < 0 ? [] : all.slice(k);
}
function readStart(){
  if(!canSpeak) return;
  RD.list = readVisible(); RD.i = 0;
  if(!RD.list.length) return;
  RD.state = "playing"; readDraw(); readOne();
}
function readOne(){
  const run = ++RD.run;
  speechSynthesis.cancel(); readClear();
  if(RD.i >= RD.list.length){ RD.state = "idle"; readDraw(); return; }
  const p = RD.list[RD.i];
  if(!p.isConnected){ RD.i++; return readOne(); }
  const u = new SpeechSynthesisUtterance(p.dataset.say); u.lang = "it-IT"; u.rate = .88; if(itVoice) u.voice = itVoice;
  p.classList.add("speaking");
  const marks = readMarks(p), t0 = setTimeout(()=>{ if(run===RD.run && !p.dataset.rdOk) p.classList.add("speaking-all"); }, 700);
  let curW = null;
  u.onboundary = e => {
    if(run !== RD.run || (e.name && e.name!=="word")) return;
    p.dataset.rdOk = 1; p.classList.remove("speaking-all");
    let hit = null; for(const m of marks){ if(m.start <= e.charIndex) hit = m; else break; }
    if(hit && hit.el !== curW){ curW && curW.classList.remove("rd"); curW = hit.el; curW.classList.add("rd"); }
  };
  u.onend = u.onerror = () => {
    clearTimeout(t0); delete p.dataset.rdOk;
    if(run !== RD.run) return;
    curW && curW.classList.remove("rd"); p.classList.remove("speaking","speaking-all");
    if(RD.state !== "playing") return;
    RD.i++; readOne();
  };
  /* keep the line being read on screen */
  const r = p.getBoundingClientRect(), topH = document.getElementById("top").offsetHeight;
  if(r.bottom > innerHeight - 110 || r.top < topH) scrollBy({ top: r.top - topH - 24, behavior:"smooth" });
  speechSynthesis.speak(u);
}
function readPause(){ if(RD.state!=="playing") return; RD.state = "paused"; RD.run++; speechSynthesis.cancel(); readClear(); readDraw(); }
function readResume(){ if(RD.state!=="paused") return; RD.state = "playing"; readDraw(); readOne(); }
function readStop(){ if(RD.state==="idle") return; RD.state = "idle"; RD.run++; if(canSpeak) speechSynthesis.cancel(); readClear(); RD.list = []; readDraw(); }
/* any other sound (a tapped word, a listening question) stops the reading first */
{ const _say = say; say = function(t, el){ readStop(); return _say(t, el); }; }
{ const _sayAll = sayAll; sayAll = function(sec){ readStop(); return _sayAll(sec); }; }
/* EN for the whole lesson */
let EN_ALL = false;
try{ EN_ALL = localStorage.getItem("ll-en-all")==="1"; }catch(e){}
function enApply(){
  document.querySelectorAll("#view section").forEach(sec=>{
    sec.classList.toggle("show-en", EN_ALL);
    sec.querySelectorAll(".js-enall").forEach(b=>{ b.classList.toggle("on", EN_ALL); b.setAttribute("aria-pressed", EN_ALL); });
  });
  const b = document.getElementById("enTop"); if(b){ b.classList.toggle("on", EN_ALL); b.setAttribute("aria-pressed", EN_ALL); }
}
function rtoolsSync(){
  const t = document.getElementById("rtools"); if(!t) return;
  const has = !!document.querySelector("#view section.step, #view section [data-say]");
  t.hidden = !has; if(!has) readStop();
}
/* no own-drawing credits (26 Dec 2026): LinguaLecta's own drawings carry no "Disegno di LinguaLecta" tag */
function cleanCredits(){
  const RE = /\s*(Disegno di|Drawing by|Disegnato da|Disegni di)\s+LinguaLecta\.?/g;
  function clean(root){
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = [];
    while(w.nextNode()){ RE.lastIndex = 0; if(RE.test(w.currentNode.nodeValue)) hits.push(w.currentNode); }
    hits.forEach(t=>{
      if(t.parentElement && t.parentElement.closest("svg")) return;
      t.nodeValue = t.nodeValue.replace(RE, "");
      let el = t.parentElement;
      while(el && el !== root && el.id !== "view" && !el.querySelector("img,svg,video,canvas") && /^[\s·]*(Foto:)?[\s·]*$/.test(el.textContent)){ const up = el.parentElement; el.remove(); el = up; }
    });
  }
  const start = ()=>{ clean(document.body); new MutationObserver(ms=>{ for(const m of ms) m.addedNodes.forEach(n=>{ if(n.nodeType===1) clean(n); }); }).observe(document.body, { childList:true, subtree:true }); };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
}

/* ============================================================
   START: the last line of every course.js
   ============================================================ */
function firstLesson(){ return LESSON_IDS[0]; }
/* the lesson in the address (?l=…), or the one the learner was on, or the first */
function pickLesson(){
  const q = new URLSearchParams(location.search).get("l"); if(LESSON_IDS.includes(q)) return q;
  const c = courseSum().cur; return LESSON_IDS.includes(c) ? c : firstLesson();
}
function startCourse(){
  PHRASES.sort((a,b)=>b.length-a.length);   /* the longest phrase wins */
  LESSON_IDS = COURSE.lessons.map(l=>l.id);
  APP_ID = LLFinds.byKey(COURSE.key); FIND = LLFinds.FINDS[APP_ID];
  LID = pickLesson();
  const M = LESSONS[LID];
  LESSON = M.meta; STEPS = M.steps; WARM = M.warm; SPOTS = M.spots; NEXT = M.next;
  document.title = LESSON.it + " · LinguaLecta";
  KEY = LESSON.key;
  /* guess belongs to an older question format; it stays so that saved lessons keep the same shape */
  S = Object.assign({ step:0, guess:null, done:false, found:[] , view:"lesson", qa:{} }, load());
  if(!S.qa) S.qa = {};
  if(!S.mix) S.mix = newMix();
  saveCourse(LID);
  $("#closeBtn").onclick = ()=>{ if(canSpeak) speechSynthesis.cancel(); if(S.view==="course") location.href = "../../?go=library"; else course(); };
  /* back from a scene: ?then=1 shows what comes after this lesson, ?course=1 the course page */
  const ask = new URLSearchParams(location.search), then = ask.has("then") && S.done && S.step >= STEPS.length-1;
  if(ask.has("then") || ask.has("course")) history.replaceState(null, "", location.pathname + (ask.has("l") ? "?l=" + LESSON.id : ""));
  if(ask.has("course")) S.view = "course"; else if(then) S.view = "lesson";
  if(S.done && S.step >= STEPS.length-1 && S.view!=="course" && !then) restartLesson();
  RAW_STEPS = STEPS.slice();
  resolveSlots();
  if(S.view==="course") course(); else lesson();
  if(then && $("#after")){ $("#after").hidden = false; const b = $("#lockNext"); if(b) b.hidden = true; showAfterNext(true); }
  else if(S.step>0) setTimeout(()=>{ const last=document.querySelector(`[data-i="${S.step}"]`); if(last) window.scrollTo(0, last.getBoundingClientRect().top + scrollY - 70); }, 60);
  document.getElementById("enTop").onclick = ()=>{ EN_ALL = !EN_ALL; try{ localStorage.setItem("ll-en-all", EN_ALL?"1":"0"); }catch(e){} enApply(); if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); };
  new MutationObserver(muts=>{
    let added = false; for(const m of muts) if(m.addedNodes.length){ added = true; break; }
    if(!added) return;
    if(EN_ALL) enApply();
    rtoolsSync();
    if(RD.state!=="idle" && RD.list.length && !RD.list[Math.min(RD.i, RD.list.length-1)].isConnected) readStop();
  }).observe(document.getElementById("view"), { childList:true, subtree:true });
  readDraw(); enApply(); rtoolsSync();
  cleanCredits();
}
