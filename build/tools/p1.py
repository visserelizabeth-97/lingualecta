import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        for url,start,label in [("lessons/crispr1/index.html?l=yogurt",5,"cr1"),("lessons/pizza/index.html",2,"pz")]:
            await pg.goto("http://localhost:8765/"+url); await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(500)
            await pg.evaluate(f"()=>{{S.step={start};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(800)
            for k in range(3):
                await pg.evaluate("()=>next()"); await pg.wait_for_timeout(1100)
                r=await pg.evaluate("()=>{const n=document.querySelector(`[data-i='${S.step}']`).getBoundingClientRect();return [S.step, STEPS[S.step].type+'/'+(STEPS[S.step].q||''), Math.round(n.top), Math.round(n.bottom), innerHeight]}")
                print(label, r)
                await pg.screenshot(path=f"/home/claude/work/shots/pl_{label}_{k}.png")
        print(errs)
        await b.close()
asyncio.run(main())
