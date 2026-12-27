import asyncio, time
from playwright.async_api import async_playwright
now=int(time.time()*1000)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await pg.goto("http://localhost:8765/"); await pg.wait_for_timeout(600)
        await pg.evaluate("(now)=>{localStorage.setItem('lingualecta:marchi:course',JSON.stringify({lessons:{nutella:{done:true},moka:{step:3,total:13}},cur:'moka',t:now}))}", now)
        await pg.reload(); await pg.wait_for_timeout(1500)
        print((await pg.evaluate("()=>document.body.innerText"))[:160].replace('\n',' | '))
        await pg.goto("http://localhost:8765/?go=/atlas"); await pg.wait_for_timeout(1500)
        t=await pg.evaluate("()=>document.body.innerText"); print('Racer' in t, [x for x in t.split('\n') if 'Racer' in x][:2])
        print("errors",errs); await b.close()
asyncio.run(main())
