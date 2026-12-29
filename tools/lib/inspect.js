/* Loads one course page and prints what is in it as JSON, for check.py. args: pageDir */
globalThis.__store={};var html=__read("./index.html");location.pathname="/lessons/x/";location.search="";__parsePage(html);var ERR=[];
for(var sc of document.querySelectorAll("script")){var s=sc.getAttribute("src");if(s&&/^https?:/.test(s))continue;try{__loadString(s?__read("./"+s):sc.textContent)}catch(e){ERR.push((s||"inline")+": "+e+" line "+e.line)}}
var o={err:ERR,app:LLFinds.byKey(COURSE.key)||"",key:COURSE.key,icon:COURSE.icon,list:COURSE.lessons,formats:Object.keys(XQ),photos:{},lessons:{},intro:INTRO,cards:Object.keys(STEPPERS),
 courses:LLCourses,sets:LLFinds.SETS,looks:Object.keys(LLFinds.SETS).filter(n=>!llSetLook(n)),pools:LLFinds.POOLS,practice:Object.keys(PRACTICE),noverb:Object.keys(VERBS).filter(k=>!VERB_EN[k])};
Object.keys(PHOTOS).forEach(k=>{var p=PHOTOS[k];o.photos[k]=typeof p==="string"?{src:p}:p});
LESSON_IDS.forEach(id=>{var l=LESSONS[id];o.lessons[id]={meta:l.meta,warm:(l.warm||[]).length,steps:l.steps}});
/* the smallest text in every drawing, as if the drawing were 400 wide */
o.svgtext=[];Object.keys(typeof FIG==="undefined"?{}:FIG).forEach(k=>{var h="";try{h=typeof FIG[k]==="function"?FIG[k]({}):FIG[k]}catch(e){}((typeof h==="string"?h:"").match(/<svg[\s\S]*?<\/svg>/g)||[]).forEach(v=>{var m=/viewBox="([^"]+)"/.exec(v),z=(v.match(/font-size[=:]"?\s*[\d.]+/g)||[]).map(x=>+/[\d.]+$/.exec(x)[0]);if(m&&/<text/.test(v)&&z.length)o.svgtext.push([k,+(Math.min(...z)*400/+m[1].split(/[ ,]+/)[2]).toFixed(1)])})});
__print("JSON"+JSON.stringify(o));
