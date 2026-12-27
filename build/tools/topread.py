"""Move 'read aloud' and 'EN' from the page text into the top bar (all lesson pages)."""
import sys, re
MARK = "/* top-bar read aloud + EN (26 Dec 2026) */"
CSS = """
/* top-bar read aloud + EN (26 Dec 2026) */
.pagebar{display:none!important}
.ntools .js-sayall,.ntools .js-enall{display:none!important}
.rtools{display:flex;align-items:center;gap:6px;flex:none}
.rtools[hidden]{display:none}
.tbtn{height:34px;min-width:34px;padding:0 9px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;display:inline-grid;place-items:center;font-size:13px;font-weight:700;letter-spacing:.02em;flex:none}
.tbtn svg{width:18px;height:18px}
.tbtn.on{background:var(--accent);border-color:var(--accent);color:#fff}
.tbtn.live{border-color:var(--accent);color:var(--accent)}
.top.dark .tbtn{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.35);color:#fff}
.top.dark .tbtn.on{background:#fff;color:#1d2a3a;border-color:#fff}
.top{gap:8px}
"""
HTML_OLD = '<div class="bar" role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"><i id="barFill"></i></div>'
HTML_NEW = HTML_OLD + '\n    <div class="rtools" id="rtools"><span id="readCtl"></span><button class="tbtn" id="enTop" aria-pressed="false" aria-label="Show English">EN</button></div>'
JS = r"""
/* top-bar read aloud + EN (26 Dec 2026)
   Read aloud starts at the first Italian sentence visible on screen and goes on down the page.
   While it talks the button becomes Pause and Stop. EN shows the English on every page. */
const RD = { list:[], i:0, state:"idle", run:0 };
const RICON = {
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};
function readDraw(){
  const box = document.getElementById("readCtl"); if(!box) return;
  if(!canSpeak){ box.innerHTML = ""; return; }
  if(RD.state==="idle") box.innerHTML = `<button class="tbtn" id="rdGo" aria-label="Read aloud">${ICON.speak}</button>`;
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
  let k = all.findIndex(el=>{ const r = el.getBoundingClientRect(); return r.bottom > topH + 8 && r.top < innerHeight; });
  if(k < 0) k = all.findIndex(el=>el.getBoundingClientRect().top >= topH);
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
document.getElementById("enTop").onclick = ()=>{ EN_ALL = !EN_ALL; try{ localStorage.setItem("ll-en-all", EN_ALL?"1":"0"); }catch(e){} enApply(); if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); };
function rtoolsSync(){
  const t = document.getElementById("rtools"); if(!t) return;
  const has = !!document.querySelector("#view section.step, #view section [data-say]");
  t.hidden = !has; if(!has) readStop();
}
new MutationObserver(muts=>{
  let added = false; for(const m of muts) if(m.addedNodes.length){ added = true; break; }
  if(!added) return;
  if(EN_ALL) enApply();
  rtoolsSync();
  if(RD.state!=="idle" && RD.list.length && !RD.list[Math.min(RD.i, RD.list.length-1)].isConnected) readStop();
}).observe(document.getElementById("view"), { childList:true, subtree:true });
readDraw(); enApply(); rtoolsSync();
"""
def patch(path):
    s = open(path).read()
    if MARK in s: print("already", path); return
    assert s.count(HTML_OLD)==1, path
    s = s.replace(HTML_OLD, HTML_NEW)
    i = s.index("</style>"); s = s[:i] + CSS + s[i:]
    # the say/sayAll functions are declared with "function", so they can be reassigned
    # put the JS at the end of the main (largest) script
    scripts = [(m.start(1), m.end(1)) for m in re.finditer(r"<script>(.*?)</script>", s, re.S)]
    a, b = max(scripts, key=lambda x: x[1]-x[0])
    s = s[:b] + JS + s[b:]
    open(path, "w").write(s); print("patched", path)
for p in sys.argv[1:]: patch(p)
