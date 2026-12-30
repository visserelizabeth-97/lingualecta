#!/usr/bin/env python3
"""Tests lessons/shared/ll-mix.js (exercises that combine words, phrases and grammar) with many pretend learners.
   python3 tools/mix.py          the test
   python3 tools/mix.py show     the test, a round for one learner, and some sentences of every frame to read"""
import os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
CODE = r'''
var window=this,_s={},localStorage={getItem:k=>k in _s?_s[k]:null,setItem:(k,v)=>{_s[k]=String(v)},removeItem:k=>{delete _s[k]}};
["ll-know","ll-core","ll-grammar","ll-sentences","ll-mix"].forEach(f=>load("lessons/shared/"+f+".js"));
var M=LLMix,K=LLKnow,bad={},n=0;
function no(ok,msg){ n++; if(!ok) bad[msg]=(bad[msg]||0)+1; }
var ALL=M.all(), IDS=[...new Set([].concat(...ALL.map(s=>s.ids)))];
/* every id really exists: a word of the 300, a phrase, a grammar step */
IDS.forEach(i=>no(i[0]==="w"?LLCore.W[i]:i[0]==="p"?LLCore.P[i]:LLGrammar.BY[i.slice(2)],"unknown id "+i));
/* no two sentences with the same English and other Italian: then the English would have two answers */
var en={}; ALL.filter(s=>s.f!=="story").forEach(s=>{ no(!en[s.en]||en[s.en]===s.it,"two answers for: "+s.en+" → "+en[s.en]+" / "+s.it); en[s.en]=s.it; no(M.good(s.it),"not found back "+s.it); });
/* a pretend learner: everything has a stage by chance */
function learner(share,top){ K.reset(); IDS.forEach(i=>{ if(Math.random()>share) return; K.met(i,{it:i.slice(2)}); }); var S=JSON.parse(_s["lingualecta:know"]||'{"v":{},"r":{}}');
  Object.values(S.v).forEach(r=>{ r.n=Math.floor(Math.random()*(top+1)); if(Math.random()<.4) r.t="2030-01-01"; if(Math.random()<.1) r.x=1; }); localStorage.setItem("lingualecta:know",JSON.stringify(S)); }
var fmt={},len=0,full=0,rounds=0,kinds=0,items=0,hearn=0,rows=0,twice=0;
for(var L=0;L<240;L++){ var share=[.25,.5,.8,1][L%4], top=[1,2,3][L%3], only=L%5===0?M.HEAR:null; learner(share,top); var r=M.round({n:8,kinds:only}); rounds++; if(r.length===8) full++; len+=r.length;
  var steps={};
  r.forEach((x,k)=>{ items++; fmt[x.fmt]=(fmt[x.fmt]||0)+1; if(new Set(x.ids.map(i=>i[0])).size>1) kinds++; if(only) hearn++;
    var st=x.ids.map(K.stage), what=x.fmt+": "+x.s.it;
    no(st.every(v=>v>=0),"uses something never met, "+what); no(st.filter(v=>v<1).length<2,"two new things, "+what);
    no(x.asks.length&&x.asks.every(i=>x.ids.includes(i)),"asks something that is not in it, "+what);
    no(!only||M.HEAR.includes(x.fmt),"not a listening exercise, "+what); if(k&&!only){ rows++; if(r[k-1].fmt===x.fmt) twice++; }
    x.asks.filter(i=>i[0]==="g"&&K.stage(i)<1).forEach(i=>steps[i]=1);
    if(x.options){ no(x.options.length>1&&x.options.length<5,"number of answers, "+what); no(new Set(x.options.map(o=>o.t.toLowerCase())).size===x.options.length,"the same answer twice, "+what); no(x.options.filter(o=>!o.miss.length).length===1,"not one right answer, "+what);
      no(M.grade(x,x.ok).ok&&M.grade(x,x.ok).parts.every(p=>p.ok),"right answer is not right, "+what);
      x.options.forEach((o,j)=>{ if(j===x.ok) return; var g=M.grade(x,j); no(!g.ok&&g.parts.some(p=>!p.ok),"wrong answer blames nothing, "+what);
        if(x.fmt==="completa"&&!x.en&&!x.cue) no(!M.good((x.before+" "+o.t+x.after).replace(/' /g,"'")),"a wrong answer that is good Italian: "+x.before+" "+o.t+x.after); }); }
    else if(x.fmt==="errore"){ no(M.grade(x,x.ok).ok&&!M.grade(x,x.ok?0:1).ok,"errore, "+what); no(!M.good(x.toks.join(" ")),"the mistake is good Italian: "+x.toks.join(" ")); }
    else { var a=x.fmt==="scrivi"?x.answer:x.s.it, g=M.grade(x,a); no(g.ok&&!g.slip&&g.parts.length===x.asks.length&&g.parts.every(p=>p.ok),"right answer is not right, "+what); no(!M.grade(x,"").ok&&!M.grade(x,"banana").ok,"nonsense is right, "+what); x.s.also.forEach(t=>{ if(x.fmt!=="scrivi"&&x.fmt!=="detta") no(M.grade(x,t).ok,"other good answer is wrong: "+t); });
      if(x.tiles){ var T=x.tiles.map(t=>t.replace("’","'")); no(x.s.toks.every(t=>T.includes(t.t)),"a tile is missing, "+what); } }
    if(k<3){ var ag=M.about(x.asks[0],{min:x.hard,free:1,used:new Set([x.s.it])}); if(ag) no(ag.s.it!==x.s.it&&ag.asks.includes(x.asks[0])&&ag.hard>=x.hard,"comes back wrong, "+what); }
    if(x.back) no(r.slice(0,k-2).some(y=>y.s.it===x.s.it),"both ways too soon, "+what); });
  no(Object.keys(steps).length<2,"two new grammar steps in one round"); }
/* each part by itself */
learner(1,3); IDS.forEach(i=>K.met(i,{})); (function(){ var S=JSON.parse(_s["lingualecta:know"]); Object.values(S.v).forEach(r=>{ r.n=2; delete r.x; r.t="2020-01-01"; }); localStorage.setItem("lingualecta:know",JSON.stringify(S)); })();
var s=ALL.find(x=>x.it==="Quanto costano le borse?"), t=M.make("traduci",s,{step:"g03.1"}), P=g=>M.grade(t,g).parts.reduce((o,p)=>(o[p.id]=p.ok,o),{});
var q=P("Quanto costano le borsa"); no(q["w:borsa"]===true&&q["g:g01.1"]===false&&q["g:g03.1"]===true,"borsa for borse: only the ending");
q=P("quanto costa le borse?"); no(q["g:g03.1"]===false&&q["w:borsa"]===true&&q["p:Quanto costa?"]===true,"costa for costano: only the verb");
q=P("Quanto costano le scarpe"); no(q["w:borsa"]===false&&!("g:g01.1" in q)&&q["g:g03.1"]===true,"scarpe for borse: only the word");
q=M.grade(t,"Qunto costano le borse"); no(q.ok&&q.slip,"a typo is not a mistake"); q=M.grade(t,"le borse costano quanto"); no(!q.ok&&q.order,"other order"); no(M.grade(t,"Le borse quanto costano?").ok,"the other good order");
no(/ending/.test(M.grade(t,"Quanto costano le borsa").hint),"no hint for the ending");
no(M.grade(M.make("traduci",ALL.find(x=>x.it==="Mangio la carne."),{step:"g03.2"}),"Io sto mangiando la carne").ok,"sto mangiando is good too");
var Z=M.session(), b=K.stage("g:g03.1"); Z.answer(t,s.it); no(K.stage("g:g03.1")===b&&K.stage("w:borsa")===3,"grammar counts after two, a word after one"); Z.answer(t,s.it); no(K.stage("g:g03.1")===3,"grammar after two");
print("sentences "+ALL.length+" ("+ALL.filter(s=>s.f==="story").length+" only to listen to) · pretend learners "+rounds+" · exercises "+items+" · checks "+n);
print("full rounds of 8: "+full+" · "+Math.round(100*kinds/items)+"% combine words, phrases or grammar · formats "+Object.keys(fmt).map(f=>f+" "+fmt[f]).join(", "));
no(twice<rows*.03,"same exercise twice in a row "+twice+" of "+rows);
M.FORMATS.forEach(f=>no(fmt[f],"never made: "+f));
var B=Object.keys(bad); B.slice(0,25).forEach(x=>print("ERROR "+x+" ("+bad[x]+"×)")); print(B.length?B.length+" kinds of errors":"OK");
if(SHOW){ var r=M.round({n:12,step:"g03.1"}); print("\nA round:"); r.forEach((x,k)=>print((k+1)+" "+"★".repeat(x.hard)+" "+x.fmt+" | "+(x.fmt==="errore"?x.toks.join(" "):x.tiles?(x.head||"(hear) "+x.line)+" ["+x.tiles.join(" / ")+"]":x.options?(x.line?"(hear) "+x.line+" | ":"")+(x.before!==undefined?x.before+" ___"+x.after+(x.cue?" ("+x.cue+")":"")+(x.en?" = "+x.en:""):"")+" ["+x.options.map(o=>o.t+(o.miss.length?"":"*")).join(" / ")+"]":x.fmt==="scrivi"?x.before+" ___"+x.after+" ("+x.cue+")":x.from?x.from+" → "+(x.many?"many":"one")+": "+x.s.it:(x.ask||"(hear) "+x.line))+"  «"+x.asks.join(", ")+"»"));
  var F={}; ALL.forEach(s=>(F[s.f]=F[s.f]||[]).push(s)); Object.keys(F).forEach(f=>{ print("\n"+f+" "+F[f].length); for(var i=0;i<6;i++){ var s=F[f][Math.floor(Math.random()*F[f].length)]; print("  "+s.it+"  =  "+s.en); } }); }
'''
p = subprocess.run([JSC, '-e', f'var SHOW={"true" if "show" in sys.argv else "false"};' + CODE], cwd=R, capture_output=True, text=True)
print(p.stdout + p.stderr); sys.exit(0 if '\nOK' in p.stdout else 1)
