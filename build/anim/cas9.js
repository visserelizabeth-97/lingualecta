/* ===== CRISPR: Cas9 finds the letters and cuts (27 Dec 2026) ===== */
const C9 = window.C9 = { s:0, t:null, prev:0 };
const C9DNA = "ATTCGGATCCTAGCATGGACTGAAGCTTCGATCCAGTA", C9AT = 14, C9GUIDE = "GGACTGAAGC";
const C9TXT = [
  ["La guida porta venti lettere, come un indirizzo. Qui ne vediamo dieci.","The guide carries twenty letters, like an address. Here we see ten."],
  ["Cas9 scorre lungo il DNA e legge le lettere.","Cas9 slides along the DNA and reads the letters."],
  ["Ecco! Le lettere sono uguali a quelle della guida.","There! The letters match the guide."],
  ["Cas9 taglia il DNA in due, proprio in quel punto.","Cas9 cuts the DNA in two, right at that spot."]];
function c9Pos(s){ return s===0 ? 0 : s===1 ? 7 : C9AT; }
function c9Scene(s, prevS){
  const W = 9.6, x0 = 12, match = s>=2, cut = s>=3, pos = c9Pos(s), from = c9Pos(prevS===undefined ? s : prevS);
  const letters = C9DNA.split("").map((ch,k)=>{ const inM = match && k>=C9AT && k<C9AT+C9GUIDE.length; const side = k < C9AT+5 ? "l" : "r";
    return `<text class="${cut?"c9-"+side:""}" x="${x0+k*W}" y="132" font-size="13" font-family="ui-monospace,monospace" font-weight="700" fill="${inM?"#c0392b":"#4a4038"}" style="transition:all .6s">${ch}</text>`; }).join("");
  const gx = x0 + pos*W;
  return `<rect width="400" height="200" fill="#f4f1ea"/>
    <g style="transition:transform .6s"><path d="M${x0-4} 140 H${cut?x0+(C9AT+5)*W-12:396}" stroke="#6a52a3" stroke-width="4" style="transition:all .6s"/>${cut?`<path d="M${x0+(C9AT+5)*W+8} 140 H396" stroke="#6a52a3" stroke-width="4"/>`:""}</g>
    ${letters}
    <g class="c9-blob" style="--from:${x0+from*W}px;--to:${gx}px;transform:translateX(${gx}px)">
      <ellipse cx="${C9GUIDE.length*W/2}" cy="86" rx="${C9GUIDE.length*W/2+18}" ry="38" fill="#7fb2d1" opacity=".9" stroke="#3f6fa3" stroke-width="2"/>
      <text x="${C9GUIDE.length*W/2}" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1f3f63">Cas9</text>
      ${C9GUIDE.split("").map((ch,k)=>`<text x="${k*W}" y="104" font-size="13" font-family="ui-monospace,monospace" font-weight="800" fill="#c0392b">${ch}</text>`).join("")}
      <text x="${C9GUIDE.length*W/2}" y="118" text-anchor="middle" font-size="9" fill="#1f3f63">la guida</text>
      ${s>=3?`<g transform="translate(${5*W-6} 140)"><g class="c9-snip"><path d="M-8 -14 L8 14 M8 -14 L-8 14" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/></g></g>`:""}
    </g>
    ${match&&!cut?`<rect x="${x0+C9AT*W-3}" y="118" width="${C9GUIDE.length*W+2}" height="20" rx="4" fill="none" stroke="#c0392b" stroke-width="2" class="c9-glow"/>`:""}`;
}
function c9HTML(){
  const s = C9.s;
  return `<div class="ix" id="ixc9"><div class="ixhead"><span class="ixk">Esplora · passo dopo passo</span><b>Le forbici con il GPS</b><span class="ixc">${s+1}/4</span></div>
  <svg viewBox="0 0 400 200" class="ixsvg" id="c9svg" role="img" aria-label="Cas9 con la sua guida scorre lungo il DNA, trova le stesse lettere e taglia.">${c9Scene(s)}</svg>
  <div class="ixinfo ixin"><div><b data-say="${C9TXT[s][0]}">${C9TXT[s][0]}</b><i>${C9TXT[s][1]}</i></div></div>
  <p class="ixhint">Tocca «Avanti» qui sotto.</p></div>`;
}
window.c9Go = function(d){
  const prevS = C9.s; C9.s = Math.max(0, Math.min(3, C9.s + d)); const el = document.getElementById("ixc9"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#c9svg").innerHTML = c9Scene(C9.s, prevS);
  el.querySelector(".ixc").textContent = (C9.s+1)+"/4";
  const info = el.querySelector(".ixinfo"); info.innerHTML = `<div><b data-say="${C9TXT[C9.s][0]}">${C9TXT[C9.s][0]}</b><i>${C9TXT[C9.s][1]}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin");
  const h = el.querySelector(".ixhint"); if(h) h.textContent = C9.s<3 ? "Tocca «Avanti» qui sotto." : "Fatto! Ora puoi continuare.";
  if(S.sound) try{ say(C9TXT[C9.s][0]); }catch(e){}
};
FIG.cas9 = ()=>c9HTML();
