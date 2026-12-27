import asyncio, sys
from playwright.async_api import async_playwright
C={"crispr":["yogurt","saline","memoria","forbici","taglio","victoria","kj","piatto"],"crispr-chi":["maiali","zanzare","lupi","gemelle","decide"]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        ctx=await b.new_context(viewport={"width":390,"height":844}); pg=await ctx.new_page()
        errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await pg.goto("http://localhost:8765/lessons/crispr/index.html"); await pg.evaluate("()=>{localStorage.setItem('lingualecta:prereq:crispr','1');localStorage.setItem('lingualecta:prereq:crispr-chi','1')}")
        for c,ls in C.items():
            for l in ls:
                await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(250)
                n=await pg.evaluate("()=>STEPS.length")
                bad=[]
                for st in range(n):
                    await pg.evaluate(f"()=>{{S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(220)
                    ok=await pg.evaluate(f"()=>{{const s=document.querySelector('section.step[data-i=\"{st}\"]'); return !!s && s.innerText.length>0 || STEPS[{st}].type==='end' || STEPS[{st}].type==='hero'}}")
                    if not ok: bad.append(st)
                    if c=="crispr-chi" and st in (2,3) : await pg.screenshot(path=f"shots/cc_{l}_{st}.png")
                print(c,l,n,"steps; empty:",bad)
        print("errors:",errs[:6]); await b.close()
asyncio.run(main())
