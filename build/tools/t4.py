import asyncio
from playwright.async_api import async_playwright
L=[("dna","castello"),("crispr1","yogurt"),("crispr2","victoria"),("animali-era-glaciale",None),("pasta","forme"),("pizza","portafoglio")]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        for c,l in L:
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html"+(f"?l={l}" if l else "")); await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{S.step=0;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(3200)
            await pg.screenshot(path=f"shots/h_{c}.png")
        print(errs); await b.close()
asyncio.run(main())
