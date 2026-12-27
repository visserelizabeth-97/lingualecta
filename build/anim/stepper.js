/* ===== step-by-step cards driven by the bottom button, like the DNA zoom (27 Dec 2026) =====
   While a story page holds one of these cards, the big bottom button says "Avanti" and moves the card on;
   the small button beside it goes back. When the card reaches its last step, the button becomes Continua again. */
const STEPPERS = {};
if(typeof MOKA!=="undefined") STEPPERS.mokaIx = { n:()=>MOKA.length, get:()=>IX.step, label:"Avanti",
  set:k=>{ IX.step = k; const el = document.getElementById("ixmoka"); if(el) el.outerHTML = mokaHTML(); if(S.sound) try{ say(MOKA[k][0]); }catch(e){} } };
if(typeof C9!=="undefined") STEPPERS.cas9 = { n:()=>4, get:()=>C9.s, label:"Avanti", set:k=>c9Go(k - C9.s) };
if(typeof GD!=="undefined") STEPPERS.driveIx = { n:()=>6, get:()=>GD.g, label:"Prossima generazione", set:k=>gdGo(k - GD.g) };
if(typeof ERU!=="undefined") STEPPERS.eruzione = { n:()=>ERUTXT.length, label:"Avanti",
  get:()=>{ let i = 0; ERUTXT.forEach((x,k)=>{ if(ERU.h >= x[0]) i = k; }); return i; },
  set:k=>eruTo(ERUTXT[k][0]) };
function stepFig(){ const st = STEPS[S.step]; if(!st || st.type!=="story") return null; const b = st.blocks.find(b=>b.k==="fig" && STEPPERS[b.f]); return b ? STEPPERS[b.f] : null; }
function zoomHere(){ const sp = stepFig(); if(!sp) return false; ZOOM.length = sp.n(); ZI = sp.get(); return true; }
function zoomLabel(){ const sp = stepFig(); return (sp ? sp.label : "Avanti") + ' <span aria-hidden="true">›</span>'; }
function zoomGo(k){
  const sp = stepFig(); if(!sp) return;
  k = Math.max(0, Math.min(sp.n()-1, k)); if(k === sp.get()) return;
  try{ SFX.tap(); }catch(e){}
  sp.set(k); ZI = sp.get();
  try{ updateChrome(); }catch(e){}
  const zo = document.getElementById("zout"); if(zo){ zo.textContent = "‹"; zo.setAttribute("aria-label","Indietro"); }
  const card = document.querySelector(`section.step[data-i="${S.step}"] .ix`);
  if(card) try{ const r = card.getBoundingClientRect(), topH = document.getElementById("top").offsetHeight, cta = document.querySelector(".cta"), ctaH = cta ? cta.offsetHeight : 96;
    if(r.top < topH || r.bottom > innerHeight - ctaH) scrollTo({ top: r.top + scrollY - topH - 8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }catch(e){}
}
/* the eruption moves hour by hour to the next stage */
window.eruTo = function(target){
  clearInterval(ERU.t); let reduce = false; try{ reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce || target < ERU.h) return eruSet(target);
  ERU.t = setInterval(()=>{ if(ERU.h >= target || !document.getElementById("ixeru")) return clearInterval(ERU.t); eruSet(ERU.h + 1); }, 260);
};
