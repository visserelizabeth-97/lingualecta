import asyncio, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.on("console",lambda m: errs.append("console:"+m.text) if m.type=="error" else None)
        B="http://localhost:8765/lessons/dna/index.html"
        await pg.goto(B); await pg.evaluate("()=>localStorage.clear()")
        for lid in ["castello","lettere","elica","ricetta","errore"]:
            await pg.goto(B+"?l="+lid); await pg.wait_for_timeout(600)
            n=await pg.evaluate("()=>STEPS.length")
            await pg.evaluate("n=>{S.step=n-2;S.view='lesson';save()}",n); await pg.reload(); await pg.wait_for_timeout(900)
            h=await pg.evaluate("()=>document.body.scrollHeight")
            await pg.screenshot(path=f"/home/claude/work/shots/dna_{lid}_full.png",full_page=True)
            print(lid,n,h)
        print(errs[:10])
        await b.close()
asyncio.run(main())
