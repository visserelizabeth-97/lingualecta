import asyncio
from playwright.async_api import async_playwright
L=[("pasta","napoli"),("dna","castello"),("dna","lettere"),("dna","elica"),("dna","errore"),("crispr1","yogurt"),("crispr1","saline"),("crispr1","memoria"),("crispr1","forbici"),("crispr2","taglio"),("crispr2","victoria"),("crispr2","kj"),("crispr2","piatto")]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.5)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        for c,l in L:
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{S.step=2;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(700)
            f=pg.locator("section.step[data-i='2'] .fig").first
            await f.scroll_into_view_if_needed(); await f.screenshot(path=f"/home/claude/work/shots/ff_{l}.png")
        print(errs)
        await b.close()
asyncio.run(main())
