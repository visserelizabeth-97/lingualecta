/* ===== CRISPR 2: a gene drive spreads through the generations (27 Dec 2026) ===== */
const GD = window.GD = { g:0 };
const GDN = [24,24,24,24,18,6];          /* mosquitoes left, with the drive */
const GDR = [1,4,10,18,24,24];           /* carrying the changed gene, with the drive */
const GDN0 = [24,24,24,24,24,24], GDR0 = [1,2,3,3,3,3];   /* normal inheritance: the gene stays rare */
const GDTXT = [
  ["All'inizio una sola zanzara ha il gene cambiato.","At the start only one mosquito has the changed gene."],
  ["Con il gene drive, quasi tutti i figli ricevono il gene.","With the gene drive, almost all the young get the gene."],
  ["Generazione dopo generazione, il gene si spande.","Generation after generation, the gene spreads."],
  ["Ora quasi tutte le zanzare hanno il gene.","Now almost all the mosquitoes have the gene."],
  ["Le femmine con il gene non fanno uova: le zanzare diminuiscono.","Females with the gene lay no eggs: the mosquitoes decline."],
  ["Nelle gabbie di Terni restano pochissime zanzare.","In the Terni cages very few mosquitoes are left."]];
function gdGrid(n, r, red, pn, pr){ pn = pn===undefined ? n : pn; pr = pr===undefined ? r : pr; return Array.from({length:24},(_,k)=>{ const x = 14 + (k%6)*26, y = 26 + Math.floor(k/6)*28, alive = k < n, on = k < r;
  const die = !alive && k < pn, flip = on && k >= pr;
  return `<g transform="translate(${x} ${y})"><g class="gd-m${alive?"":(die?" die":" gone")}${flip?" flip":""}" style="animation-delay:${k*35}ms"><path d="M0 0 l-7 -5 M0 0 l7 -5" stroke="#6b7a86" stroke-width="1.6"/><ellipse rx="2.6" ry="6.5" fill="${on?red:"#5a4a3c"}"/></g></g>`; }).join(""); }
function gdScene(g, pg){ pg = pg===undefined ? g : pg;
  return `<rect width="400" height="160" fill="#eef3f6"/>
    <text x="90" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#5a4f44">senza gene drive</text><text x="300" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#5a4f44">con il gene drive</text>
    <g transform="translate(10 6)">${gdGrid(GDN0[g], GDR0[g], "#c0392b", GDN0[pg], GDR0[pg])}</g>
    <path d="M200 20 V150" stroke="#d8d2c6" stroke-width="2" stroke-dasharray="4 4"/>
    <g transform="translate(220 6)">${gdGrid(GDN[g], GDR[g], "#c0392b", GDN[pg], GDR[pg])}</g>`;
}
function gdHTML(){
  const g = GD.g;
  return `<div class="ix" id="ixgd"><div class="ixhead"><span class="ixk">Esplora · generazioni</span><b>Un gene che si copia da solo</b><span class="ixc">gen. ${g+1}/6</span></div>
  <svg viewBox="0 0 400 160" class="ixsvg" id="gdsvg" role="img" aria-label="Due gruppi di zanzare: a sinistra il gene rosso resta raro, a destra si spande a tutte e poi le zanzare diminuiscono.">${gdScene(g)}</svg>
  <div class="ixinfo ixin"><div><b data-say="${GDTXT[g][0]}">${GDTXT[g][0]}</b><i>${GDTXT[g][1]}</i></div></div>
  <p class="ixhint">Tocca «Prossima generazione» qui sotto.</p></div>`;
}
window.gdGo = function(d){
  const pg = GD.g; GD.g = Math.max(0, Math.min(5, GD.g + d)); const el = document.getElementById("ixgd"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#gdsvg").innerHTML = gdScene(GD.g, d===0 ? GD.g : pg); el.querySelector(".ixc").textContent = `gen. ${GD.g+1}/6`;
  const info = el.querySelector(".ixinfo"); info.innerHTML = `<div><b data-say="${GDTXT[GD.g][0]}">${GDTXT[GD.g][0]}</b><i>${GDTXT[GD.g][1]}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin");
  const h = el.querySelector(".ixhint"); if(h) h.textContent = GD.g<5 ? "Tocca «Prossima generazione» qui sotto." : "Fatto! Ora puoi continuare.";
  if(S.sound) try{ say(GDTXT[GD.g][0]); }catch(e){}
};
FIG.driveIx = ()=>gdHTML();
