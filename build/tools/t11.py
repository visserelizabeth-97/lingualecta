import asyncio, json, time
from playwright.async_api import async_playwright
now=int(time.time()*1000)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await pg.goto("http://localhost:8765/"); await pg.wait_for_timeout(800)
        await pg.evaluate("""(now)=>{localStorage.setItem('lingualecta:crispr1:course',JSON.stringify({lessons:{yogurt:{done:true,found:['fago']},saline:{done:true}},cur:'memoria',t:now-5000}));
          localStorage.setItem('lingualecta:crispr2:course',JSON.stringify({lessons:{taglio:{done:true,found:['matita']}},cur:'victoria',t:now-4000}));
          localStorage.setItem('lingualecta:pompei:course',JSON.stringify({lessons:{mattina:{done:true},muri:{step:5,total:12}},cur:'muri',t:now}));}""", now)
        await pg.reload(); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="shots/app_home.png")
        txt=await pg.evaluate("()=>document.body.innerText.slice(0,600)")
        print(txt.replace('\n',' | ')[:500])
        for route,name in [("/topic/scienza","sci"),("/topic/storia","sto"),("/atlas","atl")]:
            await pg.goto("http://localhost:8765/?go="+route); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f"shots/app_{name}.png", full_page=False)
            t=await pg.evaluate("()=>document.body.innerText"); print(name, t.replace(chr(10),' | ')[:400])
        print("errors",errs[:5]); await b.close()
asyncio.run(main())
