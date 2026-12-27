import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.5)
        for st,n in [(0,"a"),(2,"b")]:
            await pg.goto("http://localhost:8765/lessons/dna/index.html?l=castello"); await pg.wait_for_timeout(300)
            await pg.evaluate(f"()=>{{S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"shots/t3{n}.png",clip={"x":0,"y":0,"width":390,"height":420})
        await b.close()
asyncio.run(main())
