import sys, re
MARK="/* no own-drawing credits (26 Dec 2026) */"
JS=r"""
/* no own-drawing credits (26 Dec 2026): LinguaLecta's own drawings carry no "Disegno di LinguaLecta" tag */
(function(){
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
})();
"""
def patch(p):
    s=open(p).read()
    s=re.sub(r'\s*<i>(Disegno di|Drawing by) LinguaLecta\.?</i>','',s)
    if MARK not in s:
        scripts=[(m.start(1),m.end(1)) for m in re.finditer(r"<script>(.*?)</script>",s,re.S)]
        a,b=max(scripts,key=lambda x:x[1]-x[0]); s=s[:b]+JS+s[b:]
    open(p,'w').write(s); print('ok',p)
for p in sys.argv[1:]: patch(p)
