import asyncio
from playwright.async_api import async_playwright
async def go(pg,l,st):
    await pg.goto(f"http://localhost:8765/lessons/marchi/index.html?l={l}"); await pg.wait_for_timeout(200)
    await pg.evaluate(f"()=>{{S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(700)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.25); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await go(pg,"nutella",2)
        for c in ["alba","maranello","agordo"]: await pg.click(f"#ixmap .ixpin[aria-label='{c[0].upper()+c[1:]}']"); await pg.wait_for_timeout(150)
        await pg.locator("#ixmap").scroll_into_view_if_needed(); await pg.locator("#ixmap").screenshot(path="shots/ix_map.png")
        await go(pg,"moka",2)
        for k in range(4): await pg.click("#ixmoka .ixbtn:not(.ghost)"); await pg.wait_for_timeout(120)
        await pg.locator("#ixmoka").screenshot(path="shots/ix_moka.png")
        await go(pg,"vespa",6)
        await pg.click("#ixcol .ixsw[aria-label='rosso']"); await pg.wait_for_timeout(200)
        await pg.locator("#ixcol").screenshot(path="shots/ix_col.png")
        await go(pg,"olivetti",4)
        for c in "CIAO": await pg.click(f"#ixtype .ixkey:text-is('{c}')"); await pg.wait_for_timeout(60)
        await pg.locator("#ixtype").screenshot(path="shots/ix_type.png")
        await go(pg,"occhiali",9)
        await pg.evaluate("()=>{const r=document.querySelector('.ixrange'); r.value=1950; r.dispatchEvent(new Event('input'))}"); await pg.wait_for_timeout(200)
        await pg.locator("#ixyears").screenshot(path="shots/ix_years.png")
        print(await pg.evaluate("()=>document.querySelector('.ixys').textContent"), "errors", errs)
        await b.close()
asyncio.run(main())
