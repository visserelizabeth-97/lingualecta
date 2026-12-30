/* Finishes the lesson in the address and looks at the chest. args: pageDir search store(JSON) */
var A=__ARGS;globalThis.__store=JSON.parse(A[2]);location.pathname="/lessons/x/";location.search=A[1];__parsePage(__read("./index.html"));
for(var sc of document.querySelectorAll("script")){var s=sc.getAttribute("src");if(s&&/^https?:/.test(s))continue;try{__loadString(s?__read("./"+s):sc.textContent)}catch(e){__print("LOADERR "+e)}}
__advance(500);S.step=STEPS.length-2;next();
/* the free spot: only after the very first lesson "Choose your goal". The last lesson of a course has none */
var mo=document.querySelectorAll(".mo");if(mo.length)__fire(mo[0].querySelector("[data-do=ok]"),"click");__advance(6000);
var g=id=>document.getElementById(id),tap=id=>{var e=g(id);if(e){__fire(e,"click");__advance(6000)}},c=g("chest"),o={locks:c.querySelectorAll(".lk").length,open:c.querySelectorAll(".lk.on").length,extra:mo.length};
tap("chest");var w=g("findWrap");o.card=!!w&&!w.closest("[hidden]");tap("addDisc");o.got=LLFinds.got(APP_ID);o.full=LLFinds.full(APP_ID);
o.look=document.querySelectorAll(".mo-red").length;o.wants=!!LLFinds.setOf(APP_ID)&&LLFinds.lookOpen(LLFinds.setOf(APP_ID));
__print("JSON"+JSON.stringify(o));
