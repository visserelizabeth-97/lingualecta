import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto("http://localhost:8765/"); await pg.wait_for_timeout(1500)
        c={"lessons":{"taglio":{"done":True,"step":13,"total":14,"found":["matita"]},"victoria":{"done":True,"step":12,"total":13,"found":["medicina"]},"kj":{"done":False,"step":4,"total":14,"found":[]}},"cur":"kj","done":False,"t":9999999999999}
        await pg.evaluate("c=>localStorage.setItem('lingualecta:crispr2:course',JSON.stringify(c))",c)
        await pg.goto("http://localhost:8765/"); await pg.wait_for_timeout(2500)
        await pg.screenshot(path="/home/claude/work/shots/app_home3.png")
        r=await pg.evaluate("()=>({sum:typeof llDnaSum=='function'&&llDnaSum().n})")
        print(r)
        await pg.click("text=Discoveries >> nth=-1"); await pg.wait_for_timeout(2000)
        await pg.screenshot(path="/home/claude/work/shots/app_disc3.png")
        l=pg.locator("text=Laboratorium").first
        await l.scroll_into_view_if_needed(); await l.click(); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="/home/claude/work/shots/app_lab3.png", full_page=True)
        print(await pg.evaluate("()=>document.body.innerText.match(/2[1-4]\\s*\\n?[A-Za-z]{2}[\\s\\S]{0,40}/g)"))
        print(errs[:5])
        await b.close()
asyncio.run(main())
