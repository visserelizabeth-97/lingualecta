import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844})
        for c,l in [("crispr","piatto"),("crispr-chi","decide"),("crispr","forbici"),("crispr-chi","maiali")]:
            errs=[]; h=lambda e:errs.append(str(e)[:300]+" | "+(e.stack or "")[:300]); pg.on("pageerror",h)
            await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(250)
            n=await pg.evaluate("()=>STEPS.length")
            await pg.evaluate(f"()=>{{S.step={n-1};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"shots/end_{c}_{l}.png")
            print(c,l,errs); pg.remove_listener("pageerror",h)
        await b.close()
asyncio.run(main())
