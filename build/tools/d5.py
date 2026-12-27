import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8765/lessons/dna/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(B); await pg.evaluate("()=>localStorage.clear()")
        await pg.evaluate("()=>{localStorage.setItem('lingualecta:dna:castello:v1',JSON.stringify({step:2,view:'lesson',sound:false}))}"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(500)
        await pg.click("#go"); await pg.wait_for_timeout(900)
        await pg.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(600)
        print("label0:", await pg.inner_text("#go"), "step", await pg.evaluate("()=>S.step"))
        for k in range(2): await pg.click("#go"); await pg.wait_for_timeout(400)
        await pg.screenshot(path="/home/claude/work/shots/zoom_cta.png")
        for k in range(3): await pg.click("#go"); await pg.wait_for_timeout(300)
        print("at last:", await pg.inner_text("#go"), "ZI", await pg.evaluate("()=>ZI"), "zout hidden", await pg.evaluate("()=>document.getElementById('zout').hidden"))
        await pg.click("#zout"); await pg.wait_for_timeout(300); print("after out ZI", await pg.evaluate("()=>ZI"), await pg.inner_text("#go"))
        await pg.click("#go"); await pg.wait_for_timeout(300); await pg.click("#go"); await pg.wait_for_timeout(800)
        print("step now", await pg.evaluate("()=>S.step"), "cta zooming", await pg.evaluate("()=>document.querySelector('.cta').classList.contains('zooming')"))
        print(errs)
        await b.close()
asyncio.run(main())
