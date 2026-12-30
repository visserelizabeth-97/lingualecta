/* Plays one lesson (or the course page) by tapping at random, like an impatient learner. Prints errors and words without a meaning.
   args: pageDir search - - seed mode(lesson|course) - */
var A=__ARGS;var dir=A[0];
globalThis.__store=A[2]?JSON.parse(__read(A[2])):{};
globalThis.queueMicrotask=f=>{Promise.resolve().then(f)};
var html=__read(dir+"/index.html");location.pathname="/lessons/x/";location.search=A[1];
function H(s){var a=0xdeadbeef,b=0x41c6ce57;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(b>>>0).toString(16)+(a>>>0).toString(16)}
var idx=0,DUMP=A[6]?+A[6]:-1,OUT=[];
function snap(label){__flushMut();var b=document.body.outerHTML.replace(/<script[\s\S]*?<\/script>/g,"").replace(/<symbol id="cr2line"[\s\S]*?<\/symbol>/,"").replace(/>\s+</g,"><").replace(/<button class="zout" id="zout"[^>]*hidden[^>]*>[^<]*<\/button>/g,"").replace(/ style="object-position:50% 50%"/g,"").replace(/\s+/g," "),st=JSON.stringify(Object.keys(__store).sort().map(k=>[k,__store[k]])),lg=LOG.filter(x=>!/^ERR/.test(x)).join("\n");
 OUT.push([idx,label,H(b),H(st),H(lg),b.length,document.title].join("\t"));LOG.filter(x=>/^(ERR|console)/.test(x)).forEach(x=>OUT.push("  !! "+x));
 if(idx===DUMP){OUT=["TITLE "+document.title,"STORE "+st,"LOG "+lg,b.replace(/></g,">\n<")];OUT.filter(x=>/!!|STUCK/.test(x)).forEach(x=>__print(x));__quit()}LOG=[];idx++}
var __quit=quit;
__parsePage(html);
var scripts=document.querySelectorAll("script");
for(var sc of scripts){var s=sc.getAttribute("src"),code;if(s){if(/^https?:/.test(s))continue;code=__read(dir+"/"+s)}else code=sc.textContent;
 try{__loadString(code)}catch(e){__print("LOADERR "+(s||"inline")+" "+e+" line "+e.line);OUT.push("  !! LOADERR "+(s||"inline")+" "+e+" "+(e.line||""))}}
__advance(500);
var SEEN={};
var MISS={};(function(){var o=words;words=function(t){var r=o.apply(this,arguments);for(var m of r.matchAll(/data-w="([^"]*)"/g)){var k=m[1].replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,"&");SEEN[k]=1;if(!GLOSS[k]&&!MISS[k])MISS[k]=t}return r}})();
var COV={};(globalThis.__FN||[]).forEach(n=>{var f=globalThis[n];if(typeof f==="function"){COV[n]=0;var w=function(...a){COV[n]++;return f.apply(this,a)};try{globalThis[n]=w}catch(e){}}});
snap("load");
var rs=+A[4]||1,rnd=n=>{rs=(rs*48271)%2147483647;return rs%n};
/* an exercise of ll-ex.js in a lesson (q:"ex"): the robot of the scenes answers it */
var EXO=null,exAct=ROBOT(rnd,x=>OUT.push("  !! "+x));if(window.LLEx){var mkEl=document.createElement;document.createElement=function(t){var e=mkEl.call(document,t);if(t==="template"&&!e.content)e.content=e;return e};var exOpen=LLEx.open;LLEx.open=function(){EXO=exOpen.apply(LLEx,arguments);return EXO}}
function exDo(){for(var i=0;i<400&&EXO&&!EXO.over&&EXO.box.isConnected;i++){drainMicrotasks();exAct(EXO);for(var k=0;k<10;k++){__advance(100);drainMicrotasks()}}if(EXO&&EXO.over)snap("ex "+EXO.it.fmt)}
var SKIP=/^(closeBtn|enTop|rdGo|rdPause|rdStop|go)$/;
function cands(){var root=document.querySelector(".sheet-back,.pq-sheet")||null;if(!root){var pr=document.getElementById("prBox");if(pr&&!pr.hidden)root=pr}
 if(!root){var ss=document.querySelectorAll("#view section");root=ss[ss.length-1]||document.getElementById("view")}
 var l=root.querySelectorAll("*").filter(e=>!e.disabled&&!SKIP.test(e.id)&&!e.closest("[hidden]")&&(typeof e.onclick==="function"||e.at.has("onclick")||e.localName==="input"||e.localName==="button"||(e._l&&e._l.click)));
 var w=root.querySelectorAll(".w");if(w.length)l.push(w[rnd(w.length)]);if(root.classList.contains("sheet-back"))l.push(root);return l}
function lab(e){return e.localName+"#"+e.id+"."+e.className.slice(0,30)+" "+e.textContent.slice(0,20).replace(/\s+/g," ")}
function act(){var c=cands();if(!c.length)return false;var e=c[rnd(c.length)],l=lab(e);
 if(e.localName==="input"){if(e.type==="range"){var mn=+e.min||0,mx=+e.max||100;e.value=String(Math.round(mn+(mx-mn)*(rnd(11)/10)));__fire(e,"input");__fire(e,"change")}else{var st=null;try{st=STEPS[S.step]}catch(x){}e.value=rnd(2)&&st&&st.ok?String(st.ok):"pane";__fire(e,"input");__fire(e,"keydown",{key:"Enter"})}}
 else __fire(e,"click");__advance(1500);snap("act "+l);return true}
function goVisible(){var g=document.getElementById("go"),c=document.querySelector(".cta");return g&&!g.hidden&&!g.disabled&&c&&!c.hidden&&!/\b(hidden|off|wait)\b/.test(c.className)}
if(A[5]==="course"){try{course()}catch(e){OUT.push("  !! "+e)}__advance(500);snap("course()");for(var i=0;i<40;i++)if(!act())break;document.getElementById("closeBtn").click();__advance(300);snap("close")}
else{
 var guardN=0;while(guardN++<70){var st0=S.step,n=6+rnd(5);if(STEPS[st0]&&STEPS[st0].q==="ex"){drainMicrotasks();exDo()}for(var i=0;i<n;i++)if(!act())break;
  if(guardN===3){["enTop","rdGo","rdPause","rdPause","rdStop"].forEach(id=>{var b=document.getElementById(id);if(b){__fire(b,"click");__advance(300);snap("top "+id)}})}
  for(var i=0;i<40&&typeof quizDone==="function"&&STEPS[S.step]&&STEPS[S.step].type==="quiz"&&!quizDone(STEPS[S.step],S.qa[S.step]);i++){var gg=document.getElementById("go");if(goVisible()&&rnd(3)===0){__fire(gg,"click");__advance(1500);snap("go in question")}else if(!act())break}
  var pb=document.getElementById("prBox");if(pb&&!pb.hidden){for(var i=0;i<60&&!pb.hidden;i++)act();if(!pb.hidden){prClose();__advance(100);snap("prClose")}}
  document.querySelectorAll(".sheet-back").forEach(x=>{__fire(x,"click")});__fire(document,"keydown",{key:"Escape"});
  if(S.step>=STEPS.length-1)break;
  var g=document.getElementById("go");if(g&&!g.disabled){__fire(g,"click");__advance(1500);snap("go")}
  if(S.step===st0){g=document.getElementById("go");for(var i=0;i<24&&S.step===st0;i++){if(g&&goVisible()){__fire(g,"click");__advance(900);snap("go+")}else act()}}
  if(S.step===st0&&typeof BP!=="undefined"){BP.got=[];BP.checked=false;for(var c0 of BP.strand)bpTap(PAIR[c0]);next();__advance(900);snap("ladder")}
  if(S.step===st0){try{S.qa[S.step]=S.qa[S.step]==null?0:S.qa[S.step];next()}catch(e){OUT.push("  !! next "+e)}__advance(900);snap("forced")}
  if(S.step===st0){OUT.push("  STUCK "+st0);S.step=st0+1;try{renderStep(S.step)}catch(e){OUT.push("  !! "+e)}__advance(500);snap("jump")}
 }
 ["","chest","addDisc","lockNext"].forEach(id=>{if(!id){__advance(4000);return}var b=document.getElementById(id);if(b){__fire(b,"click");__advance(6000);snap("end "+id)}});for(var i=0;i<30;i++)if(!act())break;
 ["revealLook","wearLook"].forEach(id=>{var b=document.getElementById(id);if(b){__fire(b,"click");__advance(3000);snap("end "+id)}});
 OUT.push("steps "+STEPS.length+" reached "+S.step+" done "+S.done);
}
if(A[5]==="lesson"){
 var __TK=Object.keys(SEEN).sort();var nT=0;for(var f of __TK){if(!LEMMA[f]||!VERBS[LEMMA[f]]||++nT%3)continue;try{tenseSheet(LEMMA[f],f)}catch(e){OUT.push("  !! tense "+f+" "+e)}snap("tense "+f);closePop()}
 Object.keys(FIG).sort().forEach(k=>{var r;try{r=typeof FIG[k]==="function"?FIG[k]():FIG[k]}catch(e){OUT.push("  !! FIG "+k+" "+e)}});
}
OUT.filter(x=>/!!|STUCK/.test(x)).forEach(x=>__print(x));

;Object.keys(MISS).forEach(k=>__print("NO MEANING "+k+" | "+String(MISS[k]).replace(/<[^>]*>/g,"").slice(0,90)));__print("PLAYED "+OUT.length)
