import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto("http://localhost:8765/?go=/grammar"); await pg.wait_for_timeout(2500)
        await pg.click("text=See the whole path"); await pg.wait_for_timeout(500)
        await pg.click("text=Sono o hanno? >> nth=0",timeout=3000) if await pg.locator("text=Sono o hanno?").count() else await pg.click("text=Are and have >> nth=0")
        await pg.wait_for_timeout(500); await pg.screenshot(path="shots/a1.png")
        await pg.click(".gs-more"); await pg.wait_for_timeout(500); await pg.screenshot(path="shots/a2.png")
        await pg.click(".gm-x"); await pg.wait_for_timeout(300)
        print(await pg.locator(".gm-ov").count(), await pg.locator(".gs-card").count(), errs)
        await b.close()
asyncio.run(main())
