/* ===== Pompei: the eruption hour by hour (27 Dec 2026) ===== */
const ERU = window.ERU = { h:0, t:null };
const ERUTXT = [
  [0,"Mezzogiorno: la montagna esplode.","Midday: the mountain explodes."],
  [1,"Una nuvola altissima sale nel cielo, come un pino.","A very tall cloud rises into the sky, like a pine tree."],
  [3,"Cadono cenere e piccole pietre. Il cielo diventa scuro.","Ash and small stones fall. The sky grows dark."],
  [7,"I tetti crollano sotto il peso. Molti scappano.","Roofs collapse under the weight. Many run away."],
  [11,"È notte, ma la cenere continua a cadere.","It's night, but the ash keeps falling."],
  [18,"Mattina: una nuvola di gas caldissimo scende dal vulcano.","Morning: a cloud of scorching gas rushes down the volcano."],
  [20,"Pompei sparisce sotto metri di cenere.","Pompeii disappears under metres of ash."]];
function eruTxt(h){ let r = ERUTXT[0]; for(const x of ERUTXT) if(h >= x[0]) r = x; return r; }
function eruClock(h){ const t = (12 + h) % 24; return (t<10?"0":"") + t + ":00"; }
function eruScene(h){
  const dark = Math.min(1, h/10), night = h>=11 && h<18 ? 1 : 0, col = Math.min(1, h/1.5), ash = Math.min(1, h/20), surge = h>=18;
  const sky = night ? "#1d1a22" : `rgb(${Math.round(150-110*dark)},${Math.round(190-150*dark)},${Math.round(225-170*dark)})`;
  return `<rect width="400" height="240" fill="${sky}" style="transition:fill .6s"/>
    ${h<3?`<circle cx="330" cy="40" r="16" fill="#fff3c4" opacity="${1-dark}"/>`:""}
    <g class="eru-col" style="transform:scaleY(${col});transform-origin:120px 120px;transition:transform .8s ease">
      <path d="M112 120 L106 50 Q80 46 70 30 Q100 6 120 18 Q140 4 172 28 Q160 46 134 50 L128 120Z" fill="#8a8178"/>
      <path d="M118 120 L114 56 Q98 52 92 40 Q112 24 122 32 Q134 22 152 36 Q144 50 128 54 L124 120Z" fill="#a49b90"/></g>
    ${h>=1?`<g class="eru-ash">${Array.from({length:46},(_,k)=>`<circle cx="${150+(k*37)%250}" cy="${10+(k*23)%60}" r="${1.2+(k%3)*.6}" fill="#cfc7bc" style="animation-delay:${(k%12)*0.18}s;animation-duration:${1.6+(k%5)*0.3}s"/>`).join("")}</g>`:""}
    <path d="M20 200 L100 120 L140 120 L230 200Z" fill="#5e5348"/><path d="M100 120 L112 112 L128 112 L140 120Z" fill="#3e352d"/>
    ${h>=0?`<path d="M112 118 q8 -10 16 0" fill="#f2a33a" class="eru-glow"/>`:""}
    <g>${[[250,188],[276,182],[302,186],[328,180],[354,186],[380,182]].map(([x,y],k)=>`<g><rect x="${x}" y="${y}" width="22" height="${200-y+6}" fill="#e6c9a0"/>${h>=7&&k%2===0?`<path d="M${x-2} ${y} l12 6 l12 -6" fill="none" stroke="#7a5a3a" stroke-width="2"/>`:`<path d="M${x-3} ${y} L${x+11} ${y-9} L${x+25} ${y}Z" fill="#b5532e"/>`}</g>`).join("")}</g>
    <rect x="0" y="${206-ash*46}" width="400" height="${40+ash*46}" fill="#b3aa9e" style="transition:all .8s ease"/>
    <rect x="0" y="206" width="400" height="34" fill="#9c9387"/>
    ${surge?`<path class="eru-surge" d="M100 120 Q150 150 180 170 Q220 196 400 196 L400 230 L60 230 Z" fill="#cfc6ba" opacity=".9"/>`:""}
    <text x="16" y="28" font-size="20" font-weight="800" fill="${dark>.5?"#fff":"#2b2620"}">${eruClock(h)}</text>
    <text x="16" y="46" font-size="11" fill="${dark>.5?"#ddd":"#5a4f44"}">${h<12?"24 ottobre? · anno 79":"il giorno dopo"}</text>`;
}
function eruHTML(){
  const [_, it, en] = eruTxt(ERU.h);
  return `<div class="ix" id="ixeru"><div class="ixhead"><span class="ixk">Esplora · ora per ora</span><b>Il giorno del Vesuvio</b></div>
  <svg viewBox="0 0 400 240" class="ixsvg" id="erusvg" role="img" aria-label="Il Vesuvio esplode: una nuvola sale, la cenere cade sulla città e la copre.">${eruScene(ERU.h)}</svg>
  <input type="range" class="ixrange" min="0" max="20" step="1" value="${ERU.h}" oninput="eruSet(this.value)" aria-label="Ora">
  <div class="ixinfo ixin"><div><b data-say="${it}">${it}</b><i>${en}</i></div></div>
  <p class="ixhint">Tocca «Avanti» qui sotto, o trascina la barra.</p></div>`;
}
window.eruSet = function(v){
  ERU.h = +v; const el = document.getElementById("ixeru"); if(!el) return; try{ updateChrome(); }catch(e){}
  el.querySelector("#erusvg").innerHTML = eruScene(ERU.h); el.querySelector(".ixrange").value = ERU.h;
  const [_, it, en] = eruTxt(ERU.h), info = el.querySelector(".ixinfo");
  if(info.dataset.it !== it){ info.dataset.it = it; info.innerHTML = `<div><b data-say="${it}">${it}</b><i>${en}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin"); }
};
window.eruPlay = function(){
  clearInterval(ERU.t); let reduce = false; try{ reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce) return eruSet(20);
  if(ERU.h >= 20) eruSet(0);
  ERU.t = setInterval(()=>{ if(ERU.h >= 20 || !document.getElementById("ixeru")) return clearInterval(ERU.t); eruSet(ERU.h + 1); }, 700);
};
FIG.eruzione = ()=>eruHTML();
