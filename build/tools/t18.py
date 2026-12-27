import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.25); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto("http://localhost:8765/lessons/marchi/index.html?l=barilla"); await pg.wait_for_timeout(300)
        n=await pg.evaluate("()=>STEPS.findIndex(s=>s.q==='stima')")
        await pg.evaluate(f"()=>{{S.step={n};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(900)
        await pg.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(300)
        print("grids:", await pg.locator("section.step .sgrid").count())
        await pg.screenshot(path="shots/stima_nodots.png"); print(errs); await b.close()
asyncio.run(main())
