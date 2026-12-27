/* "Before you start" fox pop-up (26 Dec 2026): when lesson 1 of a course that builds on earlier courses
   is opened for the first time, the fox points to those courses (not started / half done) or offers a short recap (all done).
   English only. A course that builds on others loads this file and calls llPrereqAuto("<course>") at the end of its course.js. Shown once per course (localStorage lingualecta:prereq:<course>); add ?prereq=1 to show it again. */
(function(){
const IMG = "../../images/";
const CRS = {
  dna:{ key:"lingualecta:dna:course", href:"../dna/", title:"How DNA Works", tag:"A castle lab, four letters and one famous photo", img:"066d314705ca.jpg", pos:"center 25%",
        lessons:[["castello","DNA in a castle"],["lettere","Four letters"],["elica","The spiral staircase"],["ricetta","The recipe book"],["errore","A misprint"]] },
  crispr:{ key:"lingualecta:crispr:course", href:"../crispr/", title:"CRISPR", tag:"From bacteria in yogurt to the first CRISPR medicines", img:"971d735c0dce.avif", pos:"center 30%",
        lessons:[["yogurt","A war in the yogurt"],["saline","The salt pans of Alicante"],["memoria","The bacteria's memory"],["forbici","Scissors with GPS"],["taglio","Cut, stitch, correct"],["victoria","Victoria's cure"],["kj","Little KJ"],["piatto","CRISPR on your plate"]] }
};
const RECAP = {
  dna:[
    ["#c98a3a","1","Your body is made of trillions of cells.","Each cell keeps its DNA in the nucleus, in the middle."],
    ["#3f9a5a","A","DNA is written with only four letters.","A, T, C and G, always in pairs: A with T, C with G."],
    ["#3f7fbf","2","DNA is a double helix.","A twisted ladder, first seen in Rosalind Franklin's Photo 51."],
    ["#8a5aa6","3","A gene is a recipe.","It tells the cell how to make one protein."],
    ["#d9534f","!","One wrong letter can change everything.","One letter in one gene is behind sickle cell disease."]],
  crispr:[
    ["#3f9a5a","1","CRISPR is the bacteria's memory.","They keep a piece of each virus in their own DNA."],
    ["#3f7fbf","2","Cas9 is a pair of scissors with GPS.","A guide of about 20 letters leads it to the right spot."],
    ["#e0a03a","3","Base editing is a pencil with an eraser.","It changes one DNA letter without cutting."],
    ["#d9534f","4","Victoria Gray was the first patient.","Casgevy, the first CRISPR medicine, was approved in 2023."],
    ["#c98a3a","5","CRISPR is in food too.","The first CRISPR food on sale: a tomato in Japan, 2021."]]
};
const CFG = {
  crispr:{ needs:["dna"], self:"CRISPR",
    why:"CRISPR changes DNA, so it really helps to know how DNA works.", recap:"dna", recapTitle:"How DNA Works" },
  "crispr-chi":{ needs:["dna","crispr"], self:"CRISPR 2",
    why:"This course asks who decides what CRISPR may do, so it helps to know what CRISPR can do first.", recap:"crispr", recapTitle:"CRISPR" }
};
function sum(id){
  const C = CRS[id]; let c = {}; try{ c = JSON.parse(localStorage.getItem(C.key)) || {}; }catch(e){}
  const L = c.lessons || {}, n = C.lessons.filter(x=>L[x[0]] && L[x[0]].done).length;
  const any = n>0 || Object.values(L).some(x=>x && x.step>0);
  const next = C.lessons.find(x=>!(L[x[0]] && L[x[0]].done));
  return { n, total:C.lessons.length, all:n===C.lessons.length, any, next, nextN: next ? C.lessons.indexOf(next)+1 : 0, t:c.t||0 };
}
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TICK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
function day(t){ try{ return new Date(t).toLocaleDateString("en-GB",{ day:"numeric", month:"long" }); }catch(e){ return ""; } }
function bigCard(id, s){
  const C = CRS[id];
  const sub = s.all ? (s.t ? "Finished on " + day(s.t) : "Finished") : s.any ? `Next: Lesson ${s.nextN} · ${s.next[1]}` : C.tag;
  return `<div class="pq-card"><div class="pq-photo"><img src="${IMG+C.img}" alt="" style="object-position:${C.pos}"><span class="pq-shade"></span>
    <span class="pq-chip">SCIENCE · ${s.total} LESSONS</span>${s.all?`<span class="pq-done">${TICK}DONE</span>`:""}
    <span class="pq-t"><b>${esc(C.title)}</b><span>${esc(sub)}</span></span></div>
    ${s.any && !s.all ? `<div class="pq-prog"><div class="pq-row"><b>${s.n} of ${s.total} lessons</b><span>about ${(s.total-s.n)*6} min left</span></div><div class="pq-bar"><i style="width:${Math.round(s.n/s.total*100)}%"></i></div></div>` : ""}</div>`;
}
function miniRow(id, s, hi){
  const C = CRS[id];
  const sub = s.all ? `Done · ${s.n} of ${s.total} lessons` : s.any ? `${s.n} of ${s.total} lessons · next: ${s.next[1]}` : `Not started · ${s.total} lessons`;
  return `<div class="pq-mini${hi?" hi":""}"><img src="${IMG+C.img}" alt="" style="object-position:${C.pos}"><div><b>${esc(C.title)}</b><small>${esc(sub)}</small>${s.any&&!s.all?`<span class="pq-bar lt"><i style="width:${Math.round(s.n/s.total*100)}%"></i></span>`:""}</div>${s.all?`<span class="pq-tick">${TICK}</span>`:""}</div>`;
}
function open(html){
  const fox = (typeof FOX_SRC!=="undefined" && FOX_SRC) || IMG+"48a74b311806.svg";
  const back = document.createElement("div"); back.className = "pq-back"; back.id = "pqBack";
  back.innerHTML = `<div class="pq-sheet" role="dialog" aria-modal="true" aria-label="Before you start"><span class="pq-grab"></span><button class="pq-x" aria-label="Close">✕</button>${html.replace("{FOX}", fox)}</div>`;
  document.body.appendChild(back); document.body.style.overflow = "hidden";
  const close = ()=>{ back.classList.add("out"); document.body.style.overflow = ""; setTimeout(()=>back.remove(), 250); };
  back.addEventListener("click", e=>{ if(e.target===back || e.target.closest(".pq-x,.js-pqlater")) close(); });
  back.querySelectorAll(".js-pqrecap").forEach(b=>b.onclick = ()=>{ back.querySelector(".pq-sheet").innerHTML = '<span class="pq-grab"></span><button class="pq-x" aria-label="Close">✕</button>' + recapHTML(); });
  requestAnimationFrame(()=>back.classList.add("in"));
}
let CUR = null;
function recapHTML(){
  const c = CFG[CUR];
  return `<span class="pq-kick">QUICK RECAP · ${esc(c.recapTitle.toUpperCase())}</span><h3 class="pq-h">Remember these?</h3>
    <div class="pq-list">${RECAP[c.recap].map(r=>`<div class="pq-rc"><span class="pq-n" style="background:${r[0]}">${r[1]}</span><p>${esc(r[2])}<small>${esc(r[3])}</small></p></div>`).join("")}</div>
    <button class="pq-go js-pqlater">Got it, start ${esc(c.self)}</button>`;
}
function foxHTML(big, small){ return `<div class="pq-fox"><img src="{FOX}" alt="The LinguaLecta fox"><div class="pq-bub"><b>${esc(big)}</b><span>${esc(small)}</span></div></div>`; }
window.llPrereq = function(course, force){
  const c = CFG[course]; if(!c) return; CUR = course;
  const S2 = c.needs.map(id=>[id, sum(id)]);
  const todo = S2.find(([id,s])=>!s.all);
  let html;
  if(c.needs.length===1){
    const [id, s] = S2[0], C = CRS[id];
    if(s.all) html = foxHTML("Nice, you already know how DNA works!", "Want a quick refresher before we start?") + bigCard(id, s) + `<button class="pq-go js-pqrecap">Quick recap · 1 min</button><button class="pq-later js-pqlater">Skip, start ${esc(c.self)}</button>`;
    else if(s.any) html = foxHTML("You're halfway through the DNA course!", "Finish it first? CRISPR builds on it.") + bigCard(id, s) + `<a class="pq-go" href="${C.href}">Finish ${esc(C.title)}</a><button class="pq-later js-pqlater">Continue to ${esc(c.self)} anyway</button>`;
    else html = foxHTML("You might want to do this course first!", c.why) + bigCard(id, s) + `<a class="pq-go" href="${C.href}">Start ${esc(C.title)}</a><button class="pq-later js-pqlater">Continue to ${esc(c.self)} anyway</button>`;
  } else {
    const rows = S2.map(([id,s])=>miniRow(id, s, todo && todo[0]===id)).join("");
    if(!todo) html = foxHTML("Nice, you've done both courses!", "Want a quick refresher before we start?") + rows + `<button class="pq-go js-pqrecap">Quick recap · 1 min</button><button class="pq-later js-pqlater">Skip, start ${esc(c.self)}</button>`;
    else {
      const [id, s] = todo, C = CRS[id], nTodo = S2.filter(([i,x])=>!x.all).length;
      const big = nTodo>1 ? "You might want to do these courses first!" : id==="crispr" ? (s.any ? "You might want to finish the CRISPR course first!" : "You might want to do the CRISPR course first!") : (s.any ? "You might want to finish the DNA course first!" : "You might want to do the DNA course first!");
      html = foxHTML(big, c.why) + rows + `<a class="pq-go" href="${C.href}">${s.any?"Finish":"Start"} ${esc(C.title)}</a><button class="pq-later js-pqlater">Continue to ${esc(c.self)} anyway</button>`;
    }
  }
  open(html);
};
window.llPrereqAuto = function(course){
  let force = false; try{ force = new URLSearchParams(location.search).get("prereq")==="1"; }catch(e){}
  const K = "lingualecta:prereq:" + course;
  let seen = false; try{ seen = !!localStorage.getItem(K); }catch(e){}
  if(!force){
    if(seen || typeof LESSON==="undefined" || LESSON.n!==1 || (typeof S!=="undefined" && S.step>0)) return;
    let own = {}; try{ own = JSON.parse(localStorage.getItem("lingualecta:"+course+":course")) || {}; }catch(e){}
    if(Object.values(own.lessons||{}).some(x=>x && (x.done || x.step>0))) return;
  }
  try{ localStorage.setItem(K, String(Date.now())); }catch(e){}
  setTimeout(()=>llPrereq(course), force ? 50 : 900);
};
})();
