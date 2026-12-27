import asyncio
from playwright.async_api import async_playwright
L={"dna":["castello","lettere","elica","ricetta","errore"],"crispr1":["yogurt","saline","memoria","forbici"],"crispr2":["taglio","victoria","kj","piatto"]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        miss={}
        for c,ls in L.items():
            for l in ls:
                await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(250)
                await pg.evaluate("()=>{S.step=2;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(600)
                m=await pg.evaluate("()=>[...document.querySelectorAll('section.step[data-i=\"2\"] .p')][0] ? [...document.querySelector('section.step[data-i=\"2\"] .p').querySelectorAll('.w')].map(w=>w.dataset.w).filter(k=>!GLOSS[k]) : ['NO P']")
                if m: miss[f"{c}/{l}"]=m
        await pg.goto("http://localhost:8765/lessons/crispr2/index.html?l=kj"); await pg.wait_for_timeout(250)
        await pg.evaluate("()=>{S.step=2;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(700)
        await pg.locator("section.step[data-i='2'] .p").first.scroll_into_view_if_needed()
        await pg.screenshot(path="shots/kj2.png")
        print(miss, errs); await b.close()
asyncio.run(main())
