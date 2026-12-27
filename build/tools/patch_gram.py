P='/home/claude/linguaviva/index.html'
s=open(P,encoding='utf-8').read()
def rep(a,b,c=1):
    global s; n=s.count(a); assert n==c,(a[:90],n); s=s.replace(a,b)
# load the shared grammar steps (the same file the lessons use)
rep('<head><meta charset=utf8>','<head><meta charset=utf8><script src="lessons/shared/ll-grammar.js"></script>')
# route
rep('if(e==="/grammar")return(0,pi.jsx)(kh,{});','if(e==="/grammar")return(0,pi.jsx)(LGrammar,{});')
# record grammar-step practice answers
rep('it.source==="phrase"&&llPhResult(it,!!ok);','it.source==="phrase"&&llPhResult(it,!!ok);it.gstep&&window.LLGrammar&&LLGrammar.practice(it.gstep,!!ok);')
# grammar practice = the steps the learner has met (weakest first)
rep('build:e=>llGrammarItems(e,10)}','build:e=>llGPractice()}')
rep('g=llGrammarItems(e,2),p=pqPhraseItems(1,!0)','g=llGPractice().slice(0,2),p=pqPhraseItems(1,!0)')
rep('function llCounts(e){let all=Object.values(e.cards||{}),cards=all.filter(c=>!c.core),learn=cards.filter(c=>!Rt(c)).length,g=llGrammarKeys(e).length,',
    'function llCounts(e){let all=Object.values(e.cards||{}),cards=all.filter(c=>!c.core),learn=cards.filter(c=>!Rt(c)).length,g=llGMet().length,')
rep('T("/grammar","grammar",null,"Grammar",`${n.grammar} ${n.grammar===1?"pattern":"patterns"}`)','T("/grammar","grammar",null,"Grammar",`${n.grammar} ${n.grammar===1?"step":"steps"}`)')
rep('grammar:{t:"Grammar",s:"The patterns you\'ve met"','grammar:{t:"Grammar",s:"The grammar you\'ve met"')
new=r'''
/* ===== LinguaLecta: Grammar page + grammar practice from the grammar path (20 Dec 2026) =====
   Steps come from lessons/shared/ll-grammar.js (window.LLGrammar), the same file the lessons use to fill their grammar slots.
   Your grammar = steps met in lessons; Next on your path; tap a step = its Spotlight + Practise this. Practice answers move the step's score. */
function llGOver(){try{return window.LLGrammar?LLGrammar.overview():[]}catch{return[]}}
function llGMet(){return llGOver().filter(x=>x.met||x.started)}
function llGItems(S){let out=[],ch=S.choices||[];
 (S.rows||[]).forEach((r,k)=>{let say=[r.a,r.ok,r.b].join(" ").replace(/\s+/g," ").replace(/\s+([.,!?])/g,"$1").trim(),bad=ch.filter(c=>c!==r.ok);
  out.push({id:`g:${S.id}:c${k}`,fmt:"completa",source:"grammar",noMistake:!0,gstep:S.id,before:r.a,after:r.b,answer:r.ok,options:li(ch.slice()),en:r.en,say});
  if(bad.length){let A=r.a.split(/\s+/).filter(Boolean),B=r.b.split(/\s+/).filter(Boolean),w=bad[k%bad.length],toks=[...A,A.length?w:w.charAt(0).toUpperCase()+w.slice(1),...B];out.push({id:`g:${S.id}:e${k}`,fmt:"errore",source:"grammar",noMistake:!0,gstep:S.id,toks,ok:A.length,fix:say,en:r.en})}});
 if(S.order){let o=S.order,t=o.words.join(" ");out.push({id:`g:${S.id}:o`,fmt:"ordina",source:"grammar",noMistake:!0,gstep:S.id,tiles:li([...o.words,o.trap]),target:t,head:o.head,answer:t,say:t})}
 if(S.chat)out.push({id:`g:${S.id}:chat`,fmt:"chat",source:"grammar",noMistake:!0,gstep:S.id,turns:S.chat,end:{it:"Bravo! Te lo ricordi bene.",en:"Well done! You remember it well."}});
 return out}
/* weakest met steps first (a brand-new learner practises the first step of the path) */
function llGPractice(only){let all=llGOver(),met=all.filter(x=>x.met||x.started).sort((a,b)=>(a.score==null?-1:a.score)-(b.score==null?-1:b.score));if(!met.length&&all.length)met=[all[0]];
 let first=only?all.filter(x=>x.step.id===only):[],rest=met.filter(x=>x.step.id!==only).slice(0,4);
 return[...li(first.flatMap(x=>llGItems(x.step))),...li(rest.flatMap(x=>llGItems(x.step)))]}
function llGWords(S){return(S.hl||[]).join(" · ")}
function LGSpot({S}){let[en,setEn]=(0,vn.useState)(!1),hl=t=>{let H=(S.hl||[]).map(x=>x.toLowerCase());return String(t).split(/(\s+)/).map((w,k)=>H.includes(w.replace(/[.,!?:;«»()]/g,"").toLowerCase())?LLh("b",{key:k},w):w)};
 return LLh("div",{className:"gs-card"+(en?" en":"")},LLh("span",{className:"gs-pill"},"Grammar Spotlight"),LLh("div",{className:"gs-t"},S.title),
  LLh("p",{className:"gs-rule",lang:"it"},hl(S.rule)),LLh("p",{className:"gs-en"},S.ruleEn),
  LLh("div",{className:"gs-pairs"},(S.pairs||[]).map((p,k)=>LLh("div",{key:k,className:"gs-pair"},LLh("b",null,p.w),LLh("span",{className:"gs-m"},p.m),LLh("span",{className:"gs-ex",lang:"it"},hl(p.ex)),LLh("span",{className:"gs-en"},p.exEn)))),
  LLh("div",{className:"gs-tools"},LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe([S.rule,...(S.pairs||[]).map(p=>p.ex)].join(" "),.85)},LLic("sound",16,2)),LLh("button",{type:"button",className:"gs-enb"+(en?" on":""),"aria-pressed":en,onClick:()=>setEn(!en)},"EN")))}
function LGrammar(){let{state:e,ready:a}=oe(),[open,setOpen]=(0,vn.useState)(null),[sheet,setSheet]=(0,vn.useState)(null),[path,setPath]=(0,vn.useState)(!1),[,tick]=(0,vn.useState)(0);
 if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");
 let all=llGOver(),met=all.filter(x=>x.met||x.started),nx=all.find(x=>!x.met&&!x.started)||null,learned=met.filter(x=>x.learned).length;
 let close=()=>{setOpen(null);tick(t=>t+1)};
 let right=x=>x.learned?LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)):x.started&&x.score==null?LLh("span",{className:"gr-new"},"New"):LLh("span",{className:"lw-gn"},`${x.score==null?0:x.score}%`);
 let row=x=>LLh("button",{key:x.step.id,type:"button",className:"gr-row",onClick:()=>setSheet(x.step.id)},LLh("span",{className:"gr-t"},LLh("b",null,x.step.name),LLh("span",{lang:"it"},llGWords(x.step))),right(x),!x.learned&&LLh("span",{className:"lw-bar gr","aria-hidden":"true"},LLh("i",{style:{width:`${Math.max(4,x.score||0)}%`}})));
 let S=sheet&&all.find(x=>x.step.id===sheet);
 return LLh("div",{className:"wrap it2 lw gr"},LLh("div",{className:"it2-head"},LLh("h1",null,"Grammar")),
  LLh("button",{type:"button",className:"lpr-big gr-big",onClick:()=>setOpen("grammar")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise grammar"),LLh("span",null,"10 questions on what you've met")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your grammar"),LLh("span",null,met.length?`${learned} of ${met.length} learned`:"")),
   met.length?met.map(row):LLh("div",{className:"lw-empty"},(0,pi.jsx)(Pe,{size:52,expression:"curious"}),LLh("p",null,"The grammar you meet in stories shows up here."))),
  nx&&LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Next on your path")),
   LLh("button",{type:"button",className:"gr-row next",onClick:()=>setSheet(nx.step.id)},LLh("span",{className:"gr-t"},LLh("b",null,nx.step.name),LLh("span",{lang:"it"},llGWords(nx.step))),LLh("span",{className:"gr-soon"},"In your next stories")),
   LLh("button",{type:"button",className:"lw-more",onClick:()=>setPath(!0)},`See the whole path`,LLic("chev",16,2.2))),
  open&&(0,pi.jsx)(LSession,{e,kind:open,onClose:close}),
  path&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setPath(!1),children:LLh("div",{className:"lw-sheet gr"},LLh("div",{className:"lw-h"},LLh("h2",null,"The grammar path")),
   all.map(x=>LLh("button",{key:x.step.id,type:"button",className:"gr-row path"+(x.met||x.started?"":" later"),onClick:()=>{setPath(!1);setSheet(x.step.id)}},LLh("span",{className:"gr-n"},x.n),LLh("span",{className:"gr-t"},LLh("b",null,x.step.name),LLh("span",{lang:"it"},llGWords(x.step))),x.met||x.started?right(x):x===nx?LLh("span",{className:"gr-soon"},"Next"):null)))}),
  S&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setSheet(null),children:LLh("div",{className:"lw-sheet gr"},
   LLh("div",{className:"ph-sh"},LLh("h2",null,S.step.name),LLh("span",null,S.learned?"Learned":S.met||S.started?`${S.score==null?0:S.score}% · still learning`:S===nx?"Next on your path":"Later on your path")),
   (0,pi.jsx)(LGSpot,{S:S.step}),
   S.met||S.started?LLh("button",{type:"button",className:"btn accent gr-go",onClick:()=>setOpen("gstep:"+S.step.id)},"Practise this"):LLh("p",{className:"lw-sub gr-later"},"It comes up in your stories when you get there."))}))}
'''
rep('\n/* ---- Home F ---- */',new+'\n/* ---- Home F ---- */')
# session kind "gstep:<id>": one step first, then other met steps
rep('return llTen(()=>k==="scene"?llSceneItems(src):','return llTen(()=>k==="gstep"?llGPractice(src):k==="scene"?llSceneItems(src):')
rep('k0==="scene"?((LLSIT.find(x=>x.id===s0)||{}).it||"Scena"):"Practise";','k0==="scene"?((LLSIT.find(x=>x.id===s0)||{}).it||"Scena"):k0==="gstep"?(((window.LLGrammar&&LLGrammar.STEPS.find(x=>x.id===s0))||{}).name||"Grammar"):k0==="grammar"?"Grammar":"Practise";')
css='''.gr-big{background:linear-gradient(110deg,#2f6aa8,#4f8fd0)!important;box-shadow:0 10px 22px rgba(47,106,168,.25)!important}
.gr-big .lpr-play{color:#2f6aa8}
.gr-row{display:grid;grid-template-columns:1fr auto;grid-template-areas:"t r" "b b";gap:8px 12px;align-items:center;width:100%;text-align:left;background:none;border:0;border-top:1px solid #efe6d6;padding:12px 2px;cursor:pointer;font:inherit;color:inherit}
.gr-row .gr-t{grid-area:t;display:flex;flex-direction:column;gap:2px;min-width:0}.gr-row .gr-t b{font-weight:650;font-size:16px}.gr-row .gr-t span{font-size:14px;font-weight:600;color:#2f6aa8}
.gr-row>.lw-ok,.gr-row>.lw-gn,.gr-row>.gr-new,.gr-row>.gr-soon{grid-area:r}
.gr-row .lw-bar{grid-area:b}.lw-bar.gr i{background:#2f6aa8}
.gr-new{font-size:11.5px;font-weight:700;color:#2f6aa8;background:#e6effa;border-radius:999px;padding:2px 8px}
.gr-soon{font-size:13px;font-weight:600;color:#2f6aa8}
.gr-row.path{grid-template-columns:28px 1fr auto;grid-template-areas:"n t r"}.gr-row.path .gr-n{grid-area:n;font-size:13px;font-weight:700;color:var(--muted,#6d6154)}
.gr-row.path .lw-bar{display:none}.gr-row.later .gr-t b,.gr-row.later .gr-t span{color:var(--muted,#6d6154);font-weight:500}
.gs-card{background:#eef4fb;border:1px solid #d7e4f3;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:10px;margin:4px 0 12px}
.gs-pill{align-self:flex-start;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#2f6aa8;background:#fff;border-radius:999px;padding:4px 10px}
.gs-t{font-size:21px;font-weight:700}.gs-rule{margin:0;font-size:16px;line-height:1.45}.gs-rule b,.gs-ex b{color:#2f6aa8}
.gs-en{display:none;font-size:13.5px;color:var(--muted,#6d6154);margin:0}.gs-card.en .gs-en{display:block}
.gs-pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.gs-pair{background:#fff;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:4px}.gs-pair>b{font-size:19px}.gs-m{font-size:13px;color:var(--muted,#6d6154)}.gs-ex{font-size:14.5px;line-height:1.35}
.gs-tools{display:flex;gap:8px}.gs-enb{min-width:44px;height:36px;border-radius:999px;border:1.5px solid #d7e4f3;background:#fff;font:600 13px Inter,system-ui,sans-serif;color:var(--ink,#1f1a15);cursor:pointer}.gs-enb.on{background:#2f6aa8;color:#fff;border-color:#2f6aa8}
.gr-go{width:100%;min-height:50px;background:#2f6aa8!important;border-color:#2f6aa8!important}
.gr-later{margin-top:4px}
'''
rep('.ph-sit{grid-template-areas:','\n'+css+'.ph-sit{grid-template-areas:')
open(P,'w',encoding='utf-8').write(s)
import re
b=re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S); open('/tmp/chk.js','w').write(max(b,key=lambda x:len(x[1]))[1])
print('patched')
