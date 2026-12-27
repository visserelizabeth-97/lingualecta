import asyncio
from playwright.async_api import async_playwright
async def go(pg,c,l,st,wait=900):
    await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(150)
    await pg.evaluate(f"()=>{{localStorage.setItem('lingualecta:prereq:crispr','1');localStorage.setItem('lingualecta:prereq:crispr-chi','1');S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(wait)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        for c,l in [("marchi","nutella"),("marchi","vespa"),("marchi","occhiali"),("crispr-chi","maiali")]:
            await go(pg,c,l,0,2600); await pg.screenshot(path=f"shots/hero_{l}.png")
        await go(pg,"marchi","moka",2); await pg.click("#ixmoka .ixbtn:has-text('Guarda tutto')"); await pg.wait_for_timeout(6500)
        await pg.locator("#ixmoka").screenshot(path="shots/an_moka.png")
        await go(pg,"marchi","vespa",6); await pg.click("#ixcol .ixsw[aria-label='verde']"); await pg.click("#ixcol .ixbtn"); await pg.wait_for_timeout(800)
        await pg.locator("#ixcol").screenshot(path="shots/an_vespa.png")
        await go(pg,"pompei","vesuvio",8)
        el=pg.locator("#ixeru"); n=await el.count(); print("eru found", n)
        if n:
            await pg.evaluate("()=>eruSet(9)"); await pg.wait_for_timeout(900); await el.screenshot(path="shots/an_eru.png")
        await go(pg,"crispr","forbici",5)
        el=pg.locator("#ixc9"); print("c9 found", await el.count())
        if await el.count():
            for k in range(2): await pg.click("#ixc9 .ixbtn:has-text('Avanti')"); await pg.wait_for_timeout(1400)
            await el.screenshot(path="shots/an_c9.png")
        await go(pg,"crispr-chi","zanzare",4)
        el=pg.locator("#ixgd"); print("gd found", await el.count())
        if await el.count():
            for k in range(3): await pg.click("#ixgd .ixbtn"); await pg.wait_for_timeout(500)
            await pg.wait_for_timeout(900); await el.screenshot(path="shots/an_gd.png")
        print("errors",errs); await b.close()
asyncio.run(main())
