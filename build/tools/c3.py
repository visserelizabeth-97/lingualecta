import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8765/lessons/crispr1/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(B); await pg.evaluate("()=>localStorage.clear()")
        for lid in ["yogurt","saline","memoria"]:
            await pg.evaluate("k=>localStorage.setItem(k,JSON.stringify({done:true,step:99,total:14,found:[]}))", f"lingualecta:crispr1:{lid}:v1")
        await pg.goto(B+"?l=forbici"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("()=>STEPS.length")
        await pg.evaluate("n=>{S.step=n-1;S.view='lesson';save()}",n); await pg.reload(); await pg.wait_for_timeout(900)
        await pg.click("#chest"); await pg.wait_for_timeout(1200); await pg.click("#addDisc"); await pg.wait_for_timeout(2000)
        btn=pg.locator("#prNo")
        if await btn.count(): await btn.first.click(); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{S.done=true;const d=document.createElement('div');d.id='tst';S.revealed=true;d.innerHTML=completeHTML();document.querySelector('#view').appendChild(d)}"); await pg.wait_for_timeout(500)
        el=pg.locator("#tst .cdone"); await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(600)
        await el.screenshot(path="/home/claude/work/shots/complete3.png")
        print(errs)
        await b.close()
asyncio.run(main())
