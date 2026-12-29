/* Tries the word spot of every lesson of a course: a learner for whom all words of the story wait to come back, once as new words and once as words they know better.
   Every question it can give must fit: the word stands once in the sentence, and the story was told before the question. args: pageDir */
globalThis.__store={};location.pathname="/lessons/x/";location.search="";__parsePage(__read("./index.html"));
for(var sc of document.querySelectorAll("script")){var s=sc.getAttribute("src");if(s&&/^https?:/.test(s))continue;try{__loadString(s?__read("./"+s):sc.textContent)}catch(e){__print("LOADERR "+e)}}
__advance(500);var o={};
LESSON_IDS.forEach(function(id){var l=LESSONS[id],r=o[id]={n:0,write:0,bad:[],ask:[]},at=l.steps.findIndex(s=>s.q==="slot"&&s.of==="word");if(at<0)return;
 LESSON=l.meta;STEPS=l.steps.slice();WARM=l.warm;SPOTS=l.spots;RAW_STEPS=l.steps.slice();
 [1,2].forEach(function(stage){LLKnow.reset();
  storyLines(RAW_STEPS).forEach(x=>x.it.split(/\s+/).forEach(t=>{var b=LLKnow.bare(t.replace(/[.,!?:;«»"“”()…]/g,""));if(!b||!GLOSS[b]||FUNC.has(b))return;var w=LEMMA[b]||b;LLKnow.met(LLKnow.id(w,LEMMA[b]?"":GLOSS[b]),{it:w,en:LEMMA[b]&&VERBS[LEMMA[b]]?VERBS[LEMMA[b]].en:GLOSS[b]})}));
  var K=JSON.parse(localStorage.getItem("lingualecta:know"));Object.keys(K.v).forEach(i=>K.v[i].n=stage);localStorage.setItem("lingualecta:know",JSON.stringify(K));
  for(var k=0;k<80;k++){S={step:0,qa:{},mix:7,found:[],view:"lesson"};resolveSlots();var q=STEPS[at];if(!q.wid)break;r.n++;
   var whole=q.q==="tocca"?q.toks.join(" "):q.say,word=q.q==="tocca"?tidy(q.toks[q.ok]):q.word,h="";if(q.q==="scrivi")r.write++;
   if(!whole.includes(word))r.bad.push("«"+word+"» is not in «"+whole+"»");
   if(q.q==="scrivi"&&(q.before+" "+q.word+q.after).trim()!==whole)r.bad.push("the sentence falls apart: «"+q.before+" "+q.word+q.after+"»");
   if(!storyLines(RAW_STEPS).some(x=>x.at<at&&x.it.split(/\s+/).join(" ")===whole))r.bad.push("«"+whole+"» is not told yet");
   try{h=quizHTML(q,at)}catch(e){r.bad.push("cannot be drawn: "+e)}if(/undefined|NaN|null/.test(h))r.bad.push("something is missing in «"+whole+"»");
   r.ask.push((q.q==="tocca"?q.ask.match(/«(.*)»/)[1]+" = "+word:"write "+word)+" | "+whole);
   var was=LLKnow.stage(q.wid),a=askedWords(q,q.q==="scrivi"?{ok:true,n:0,v:q.word}:q.ok);if(a.length!==1||a[0][0]!==q.wid||a[0][1]!==true)r.bad.push("the answer to «"+word+"» does not count");
   LLKnow.answer(q.wid,true,q.q!=="scrivi")}
 })});
__print("JSON"+JSON.stringify(o));
