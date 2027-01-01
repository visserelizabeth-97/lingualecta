/* LinguaLecta: the parts that lessons, scenes (Italian in Action) and Practise share, so they look and work exactly the same (lessons/shared/ll-parts.js, look: ll-parts.css)
   - the small sounds of a tap and a right answer (SFX)
   - the card of a word: its meaning, listen, verb forms, add to saved words. Opens on every <span class="w" data-w="key in GLOSS">
   - "Ascolta e abbina": sounds on the left, words on the right (matchHTML)
   Loaded after ll-words.js (in the app before it: there ll-words.js comes when Practise needs it). The page itself gives: esc(text), say(text), canSpeak, and FUNC (words that cannot be saved). */

/* ---------- the icons of read aloud, at the top of a lesson and of a big scene ---------- */
const RICON = {
  listen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="1.6" fill="currentColor"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6" fill="currentColor"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};

/* ---------- sounds (no files) ---------- */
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

/* ---------- the loudspeaker, with one wave or two ---------- */
const SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7"/></svg>';
const LOUD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
/* a small sound wave for the sound buttons */
const WAVE = `<span class="wave" aria-hidden="true">${[6,12,8,16,22,14,18,9,13,6].map(h=>`<i style="height:${h}px"></i>`).join("")}</span>`;

/* ---------- "Ascolta e abbina" ----------
   pairs [[Italian, English], …]; order = the order on the right; right = what stands there: 0 the Italian word (a lesson), 1 the meaning (a scene).
   s = { m:[found pairs], txt:"I can't listen right now", cls:(side, k) => "sel" | "wrong" | "" }; attr(side, k) = the attributes the page needs; wrap(Italian) makes its words tappable.
   "I can't listen right now": the other language takes the place of the sound, and you match the words. */
function matchHTML(pairs, order, right, s, attr, wrap){
  if(s.m.length===pairs.length) return `<div class="abpairs">${pairs.map((p,k)=>`<div class="abrow" style="animation-delay:${k*.09}s"><span class="qopt abbt right snd"><button type="button" class="sndb js-saytext" data-t="${esc(p[0])}" aria-label="Ascolta">${LOUD}</button><span>${wrap(p[0])}</span></span><span class="abl" aria-hidden="true"></span><span class="qopt abbt right">${esc(p[1])}</span></div>`).join("")}</div>
        <div class="qfb good"><b>${wrap(s.txt ? "Perfetto!" : "Perfetto! Hai sentito bene.")}</b></div>`;
  const t = (side,k,n)=>{ const got = s.m.includes(k), snd = side==="it" && !s.txt; return `<button class="qopt abbt ${snd?"snd":""} ${got?"right":s.cls(side,k)}" data-side="${side}" data-k="${k}" ${attr} ${snd?`aria-label="Suono ${n+1}"`:""} ${got?"disabled":""}>${snd ? LOUD + WAVE : esc(pairs[k][side==="it" ? 1 - right : right])}</button>`; };
  return `<div class="abb"><div>${pairs.map((p,k)=>t("it",k,k)).join("")}</div><div>${order.map(k=>t("w",k)).join("")}</div></div>
        ${s.txt ? "" : `<button class="showans js-notlisten">I can't listen right now</button>`}`;
}

/* ---------- every Italian word can be tapped for its meaning ----------
   For scenes and Practise. wd("Un tavolo vicino al forno") wraps the words that have a meaning in ll-words.js. Fixed expressions stay together.
   Not used on an answer that still has to be chosen: there a meaning would give it away. NOMEAN collects words without a meaning, for tools/check.py */
const NOMEAN = new Set(); let EXPR = null;
const exprs = () => EXPR || (EXPR = Object.keys(GLOSS).filter(k => /[ ']./.test(k)).sort((a, b) => b.length - a.length));   /* not before the first word: in the app ll-words.js comes later */
const wd = t => { t = String(t); const re = /[A-Za-zÀ-ÿ]+['’]?/g, low = t.toLowerCase().replace(/’/g, "'"); let out = "", i = 0, m;
  while ((m = re.exec(t))) { let k = low.slice(m.index, re.lastIndex), end = re.lastIndex; const x = exprs().find(e => low.startsWith(e, m.index) && !/[a-zà-ÿ]/.test(low[m.index + e.length] || " ")); if (x) { k = x; end = m.index + x.length; }
    if (!Object.prototype.hasOwnProperty.call(GLOSS, k)) { if (k.endsWith("'") && GLOSS[k.slice(0, -1)]) k = k.slice(0, -1); else { NOMEAN.add(k); continue; } }
    out += esc(t.slice(i, m.index)) + `<span class="w" data-w="${esc(k)}">${esc(t.slice(m.index, end))}</span>`; i = re.lastIndex = end; }
  return out + esc(t.slice(i)); };

/* ---------- the card of a word ---------- */
let popEl = null;
function closePop(){ if(popEl){ popEl.remove(); popEl=null; } document.querySelectorAll(".w.hl").forEach(w=>w.classList.remove("hl")); }
/* Saved words are in the shared memory (ll-know.js). A verb is saved as its basic form: taglia → tagliare */
const wordId = (word, en) => LLKnow.id(word, en);
function inMyWords(word, en){ return LLKnow.has(wordId(word, en)); }
/* x = { ex: the sentence it stands in, exEn, form: the word as it stands there, cue: the English of that form } */
function addToMyWords(word, en, x){ LLKnow.save(wordId(word, en), Object.assign({ it:word, en }, x)); return true; }
/* Which word of the shared memory is this? form = the word as it stands in a sentence, en = its meaning there (GLOSS). Gives its id, or "" when in doubt:
   muri → w:muro · taglia → w:tagliare · l'acqua → w:acqua. Only words the learner has met, and the common words */
const ENDINGS = [["i","o"],["i","e"],["e","a"],["chi","co"],["ghi","go"],["che","ca"],["ghe","ga"],["i","io"],["a","o"],["e","o"]];
const meaning = en => String(en || "").toLowerCase().split(/[;,(\/]/).map(x=>x.trim().replace(/^(the|a|an|to|some)\s+/, "")).filter(Boolean);
function sameMeaning(a, b){ return meaning(a).some(x=>meaning(b).some(y=>{ const n = Math.min(x.length, y.length); return x===y || n >= 3 && !/\s/.test(x+y) && x.slice(0, Math.max(3, n-2))===y.slice(0, Math.max(3, n-2)); })); }
function wordOf(form, en){
  const b = LLKnow.bare(form.replace(/[.,!?:;«»"“”()…]/g, "")); if(!b || FUNC.has(b)) return "";
  en = en || GLOSS[b] || "";
  const lemma = LEMMA[b]; if(lemma){ const i = LLKnow.id(lemma), r = LLKnow.get(i); return r ? i : ""; }
  for(const w of [b, ...ENDINGS.filter(([x])=>b.endsWith(x)).map(([x, y])=>b.slice(0, -x.length) + y)]){ const i = LLKnow.id(w, en), r = LLKnow.get(i); if(r && sameMeaning(r.en, en)) return i; }
  return "";
}
function openSheet(html){
  closePop();
  popEl = document.createElement("div");
  popEl.innerHTML = `<div class="sheet-back"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  document.body.appendChild(popEl);
  popEl.querySelector(".sheet-back").onclick = closePop;
  return popEl.querySelector(".sheet");
}
/* a saved word keeps the sentence the word is in, not the whole paragraph */
const sentences = t => t.match(/[^.!?]+[.!?]+[»"”)]*\s*|[^.!?]+$/g) || [t];
function oneSentence(w, el, it, en){
  const I = sentences(it), E = sentences(en); if(!el || I.length < 2) return [it, en];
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
  const enEl = (sayEl && sayEl.querySelector(".en")) || (w.closest(".para") && w.closest(".para").querySelector(".en")) || (sayEl && sayEl.nextElementSibling && sayEl.nextElementSibling.classList.contains("en") ? sayEl.nextElementSibling : null);
  const [sentence, sentEn] = oneSentence(w, sayEl, whole, (enEl && enEl.textContent) || "");
  const canAdd = !FUNC.has(key);
  /* what is saved: the verb (tagliare, to cut) or the word itself, with the sentence it stands in when that is short */
  const word = verb ? lemma : key, mean = verb ? verb.en : en, short = sentence && sentEn && sentence.trim().split(/\s+/).length <= 10;
  const saved = canAdd && inMyWords(word, mean);
  const sh = openSheet(`
    <div class="sw"><b>${esc(form)}</b>${canSpeak?`<button class="round js-sw" aria-label="Ascolta">${SPEAKER}</button>`:""}</div>
    <div class="sen">${esc(en)}</div>
    ${verb?`<div class="slem">Verbo: <b>${esc(lemma)}</b> · ${esc(verb.en)}</div>`:""}
    <div class="sbtns">
      ${verb?`<button class="sbtn js-tenses">Verb forms</button>`:""}
      ${canAdd?`<button class="sbtn primary js-add" ${saved?"disabled":""}>${saved?"Saved ✓":"+ Save"}</button>`:""}
    </div>`);
  const sw = sh.querySelector(".js-sw"); if(sw) sw.onclick = ()=>say(form);
  const add = sh.querySelector(".js-add");
  if(add) add.onclick = ()=>{ if(addToMyWords(word, mean, short ? { ex:sentence.trim(), exEn:sentEn.trim(), form, cue:en } : {})){ add.disabled = true; add.textContent = "Saved ✓"; SFX.pick(); } };
  const tb = sh.querySelector(".js-tenses"); if(tb) tb.onclick = ()=>tenseSheet(lemma, key.replace(/^c'/,""));
}
/* the card of a useful phrase in a story. The learner chooses: only "+ Phrase" adds it, a second tap takes it away */
function phraseSheet(ph){
  const id = "p:" + ph, x = LLCore.P[id]; if(!x) return;
  const sh = openSheet(`
    <div class="phk">Useful phrase</div>
    <div class="sw"><b>${esc(ph)}</b>${canSpeak?`<button class="round js-sw" aria-label="Ascolta">${SPEAKER}</button>`:""}</div>
    <div class="sen">${esc(x.en)}</div>
    ${x.w.length > 1 ? `<div class="phw">${x.w.map(([a, b])=>`<span><b>${esc(a.replace(/[.,!?]+$/, ""))}</b><small>${esc(b)}</small></span>`).join("")}</div>` : ""}
    <div class="sbtns"><button class="sbtn phadd js-ph"></button></div>`);
  const add = sh.querySelector(".js-ph"), draw = ()=>{ const on = LLKnow.has(id); add.classList.toggle("on", on); add.setAttribute("aria-pressed", on); add.textContent = on ? "✓ Added" : "+ Phrase"; };
  const sw = sh.querySelector(".js-sw"); if(sw) sw.onclick = ()=>say(ph);
  add.onclick = ()=>{ if(LLKnow.has(id)) LLKnow.drop(id); else { LLKnow.save(id, { c:typeof APP_ID !== "undefined" ? APP_ID : typeof LLHere !== "undefined" ? LLHere : "" }); SFX.pick(); } draw(); };   /* c: the Phrases page shows it under its course */
  draw();
}
/* verb forms: only the three tenses an A2 learner needs (14 Dec 2026) */
const TENSE3 = [ { k:0, it:"Presente", en:"now" }, { k:1, it:"Passato", en:"what happened" }, { k:2, it:"Imperfetto", en:"how it was, what used to happen" } ];
function tenseSheet(lemma, form){
  const v = VERBS[lemma];
  const has = f => (" " + f.replace(/\//g," ") + " ").includes(" " + form + " ");
  let k = Math.max(0, TENSE3.findIndex(t=>v.t[t.k].some(has)));
  const sh = openSheet(`
    <div class="sw"><b class="vlemma">${esc(lemma)}</b>${canSpeak?`<button class="round js-sw" aria-label="Ascolta">${SPEAKER}</button>`:""}</div>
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
  const u = e.target.closest(".uph"); if(u){ SFX.tap(); say(u.dataset.ph); phraseSheet(u.dataset.ph); return; }
  const w = e.target.closest(".w[data-w]");
  if(!w) return;
  w.classList.add("hl"); SFX.tap(); say(w.textContent);
  wordSheet(w);
});
document.addEventListener("keydown", e=>{ if((e.key==="Enter" || e.key===" ") && e.target.classList && e.target.classList.contains("uph")){ e.preventDefault(); e.target.click(); } });
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && popEl){ e.stopPropagation(); closePop(); } });
