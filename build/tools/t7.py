import asyncio, json, time
from playwright.async_api import async_playwright
now=int(time.time()*1000)-4*86400000
def course(ids_done, cur, step=0):
    L={i:{"done":True,"step":13,"total":13} for i in ids_done}
    if cur and cur not in L: L[cur]={"step":step,"total":13}
    return json.dumps({"lessons":L,"cur":cur,"t":now})
DNA=["castello","lettere","elica","ricetta","errore"]; C1=["yogurt","saline","memoria","forbici"]
CASES=[("A","crispr1",{}),("B","crispr1",{"dna":course(DNA[:3],"ricetta",4)}),("C","crispr1",{"dna":course(DNA,"errore")}),("D","crispr1",{"dna":course(DNA,"errore")}),
       ("E","crispr2",{"dna":course(DNA,"errore"),"crispr1":course(C1[:2],"memoria",3)}),("F","crispr2",{}),("G","crispr2",{"dna":course(DNA,"errore"),"crispr1":course(C1,"forbici")}),("H","crispr2",{"dna":course(DNA,"errore"),"crispr1":course(C1,"forbici")})]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        errs=[]
        for name,c,store in CASES:
            ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=1.25); pg=await ctx.new_page(); pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html"); await pg.wait_for_timeout(200)
            await pg.evaluate("(st)=>{localStorage.clear(); for(const k in st) localStorage.setItem('lingualecta:'+k+':course', st[k]);}", store)
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?prereq=1"); await pg.wait_for_timeout(1400)
            if name in ("D","H"): await pg.click(".js-pqrecap"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f"shots/pq_{name}.png"); await ctx.close()
        # auto show once
        ctx=await b.new_context(viewport={"width":390,"height":844}); pg=await ctx.new_page()
        await pg.goto("http://localhost:8765/lessons/crispr1/index.html"); await pg.wait_for_timeout(1600)
        a1=await pg.evaluate("()=>!!document.getElementById('pqBack')")
        await pg.click(".pq-later"); await pg.wait_for_timeout(400)
        a2=await pg.evaluate("()=>!!document.getElementById('pqBack')")
        await pg.reload(); await pg.wait_for_timeout(1600)
        a3=await pg.evaluate("()=>!!document.getElementById('pqBack')")
        cr=[]
        for c,l,st in [("crispr2","taglio",0),("dna","castello",2),("crispr1","memoria",2)]:
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(200)
            await pg.evaluate(f"()=>{{S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(900)
            cr.append(await pg.evaluate("()=>document.body.innerText.includes('LinguaLecta')&&/Disegno di LinguaLecta|Drawing by LinguaLecta/.test(document.body.innerText)"))
        print("auto:",a1,a2,a3,"credits visible:",cr,"errors:",errs); await b.close()
asyncio.run(main())
