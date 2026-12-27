import asyncio
from playwright.async_api import async_playwright
async def go(pg,c,l,st):
    await pg.goto(f"http://localhost:8765/lessons/{c}/index.html?l={l}"); await pg.wait_for_timeout(150)
    await pg.evaluate(f"()=>{{localStorage.setItem('lingualecta:prereq:crispr','1');localStorage.setItem('lingualecta:prereq:crispr-chi','1');S.step={st};S.view='lesson';save()}}"); await pg.reload(); await pg.wait_for_timeout(900)
    await pg.evaluate("()=>window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(400)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.25); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        for c,l,st,card,n in [("marchi","moka",2,"#ixmoka",4),("crispr","forbici",5,"#ixc9",3),("crispr-chi","zanzare",4,"#ixgd",5),("pompei","vesuvio",8,"#ixeru",6)]:
            await go(pg,c,l,st)
            labels=[]
            for k in range(n+1):
                labels.append((await pg.inner_text("#go")).strip().replace("\n"," "))
                if k<n: await pg.click("#go"); await pg.wait_for_timeout(2200 if c=="pompei" else 700)
            zo=await pg.evaluate("()=>{const z=document.getElementById('zout');return z?[z.hidden,z.textContent]:null}")
            print(c, labels, "back button:", zo, "step still", await pg.evaluate("()=>S.step"))
            if c=="marchi": await pg.screenshot(path="shots/bottom_moka.png")
        print("errors",errs); await b.close()
asyncio.run(main())
