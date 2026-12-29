/* Loads one course page and prints what is in it as JSON, for check.py. args: pageDir */
globalThis.__store={};var html=__read("./index.html");location.dir=__ARGS[1];location.pathname="/lessons/x/";location.search="";__parsePage(html);var ERR=[];
for(var sc of document.querySelectorAll("script")){var s=sc.getAttribute("src");if(s&&/^https?:/.test(s))continue;try{__loadString(s?__read("./"+s):sc.textContent)}catch(e){ERR.push((s||"inline")+": "+e+" line "+e.line)}}
var o={err:ERR,app:LLFinds.byKey(COURSE.key)||"",key:COURSE.key,icon:COURSE.icon,list:COURSE.lessons,formats:Object.keys(XQ),photos:{},lessons:{},intro:INTRO,cards:Object.keys(STEPPERS),
 courses:LLCourses,sets:LLFinds.SETS,looks:Object.keys(LLFinds.SETS).filter(n=>!llSetLook(n)),pools:LLFinds.POOLS,practice:Object.keys(PRACTICE),noverb:Object.keys(VERBS).filter(k=>!VERB_EN[k])};
Object.keys(PHOTOS).forEach(k=>{var p=PHOTOS[k];o.photos[k]=typeof p==="string"?{src:p}:p});
LESSON_IDS.forEach(id=>{var l=LESSONS[id];o.lessons[id]={meta:l.meta,warm:(l.warm||[]).length,words:l.warm,steps:l.steps}});
/* the smallest text in every drawing, as if the drawing were 400 wide */
o.svgtext=[];Object.keys(typeof FIG==="undefined"?{}:FIG).forEach(k=>{var h="";try{h=typeof FIG[k]==="function"?FIG[k]({}):FIG[k]}catch(e){}((typeof h==="string"?h:"").match(/<svg[\s\S]*?<\/svg>/g)||[]).forEach(v=>{var m=/viewBox="([^"]+)"/.exec(v),z=(v.match(/font-size[=:]"?\s*[\d.]+/g)||[]).map(x=>+/[\d.]+$/.exec(x)[0]);if(m&&/<text/.test(v)&&z.length)o.svgtext.push([k,+(Math.min(...z)*400/+m[1].split(/[ ,]+/)[2]).toFixed(1)])})});
/* the words: how often each word of a lesson comes back. told = in the story, quiz = in the questions, asked = what the questions ask, short = stands in a sentence of at most 10 words,
   scene = the scenes of this course that use it. All with the ids of the shared memory (muri -> w:muro) */
LLKnow.reset();LESSON_IDS.forEach(id=>LESSONS[id].warm.forEach(w=>LLKnow.met(LLKnow.id(w.it,w.en),{it:w.it,en:w.en})));LLCore.WORDS.forEach(w=>LLKnow.met(w.id,{it:w.it,en:w.en}));
var clean=t=>t.replace(/[.,!?:;«»"“”()…|]/g," "),BIG=LLKnow.list("w").map(x=>[x.id,LLKnow.bare(x.it)]).filter(x=>/ /.test(x[1]));
function count(list){var n={};list.forEach(t=>{clean(t).split(/\s+/).forEach(f=>{var i=f&&wordOf(f);if(i)n[i]=(n[i]||0)+1});var low=" "+clean(t).toLowerCase().replace(/\s+/g," ")+" ";BIG.forEach(([i,b])=>{var k=low.split(" "+b+" ").length-1;if(k)n[i]=(n[i]||0)+k})});return n}
function italian(x,out){if(Array.isArray(x))x.forEach(y=>typeof y==="string"?0:italian(y,out));else if(x&&typeof x==="object")Object.keys(x).forEach(k=>{var v=x[k];if(typeof v==="string"){if(/^(it|ask|stmt|fact|line|before|after|say|word|good|bad|solved|title)$/.test(k))out.push(v)}else if(/^(opts|toks|clues)$/.test(k)&&typeof v[0]==="string")out.push(v.join(" "));else if(k==="pairs")v.forEach(p=>out.push(p[0]));else if(k!=="own")italian(v,out)});return out}
o.words={};LESSON_IDS.forEach(id=>{var l=LESSONS[id],T=storyLines(l.steps),Q=l.steps.filter(s=>s.type==="quiz").map(s=>s.q==="slot"&&s.of==="word"?s.fallback:s).filter(s=>s.q!=="slot"),W=o.words[id]={warm:l.warm.map(w=>LLKnow.id(w.it,w.en)),told:count(T.map(x=>x.it)),quiz:count(Q.flatMap(q=>italian(q,[]))),asked:[],short:Object.keys(count(T.map(x=>x.it).filter(t=>t.split(/\s+/).length<=10)))};
 Q.forEach(q=>{var a=q.q==="abbina"?q.pairs.map(p=>p[0]):q.q==="tocca"?[q.toks[q.ok]]:q.q==="scrivi"?[q.word]:q.opts&&typeof q.ok==="number"?[typeof q.opts[q.ok]==="string"?q.opts[q.ok]:q.opts[q.ok].it]:[];W.asked.push(...Object.keys(count(a)))})});
o.core=LLCore.WORDS.map(w=>w.id);o.two=LLKnow.TWO;o.scenewords={};
try{__read("../../scenes/"+location.dir+".js").split(/\nSCENES\["/).slice(1).forEach(x=>{var k=x.slice(0,x.indexOf('"')).split("/")[1];o.scenewords[k]=Object.keys(count(('"'+x).match(/"(?:[^"\\]|\\.)*"/g)||[]))})}catch(e){}
__print("JSON"+JSON.stringify(o));
