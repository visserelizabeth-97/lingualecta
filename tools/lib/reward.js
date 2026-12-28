/* Finishes the lesson in the address and looks at the chest. args: pageDir search store(JSON) */
var A=__ARGS;globalThis.__store=JSON.parse(A[2]);location.pathname="/lessons/x/";location.search=A[1];__parsePage(__read("./index.html"));
for(var sc of document.querySelectorAll("script")){var s=sc.getAttribute("src");if(s&&/^https?:/.test(s))continue;try{__loadString(s?__read("./"+s):sc.textContent)}catch(e){__print("LOADERR "+e)}}
__advance(500);S.step=STEPS.length-2;next();__advance(6000);
var g=id=>document.getElementById(id),tap=id=>{var e=g(id);if(e){__fire(e,"click");__advance(6000)}},c=g("chest"),o={locks:c.querySelectorAll(".lk").length,open:c.querySelectorAll(".lk.on").length};
tap("chest");var w=g("findWrap");o.card=!!w&&!w.closest("[hidden]");tap("addDisc");o.got=LLFinds.got(APP_ID);o.full=LLFinds.full(APP_ID);
__print("JSON"+JSON.stringify(o));
