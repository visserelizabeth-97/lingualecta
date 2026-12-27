import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await pg.goto("http://localhost:8765/lessons/crispr-chi/index.html"); await pg.evaluate("()=>{localStorage.clear(); localStorage.setItem('lingualecta:dna:course',JSON.stringify({lessons:{castello:{done:true},lettere:{done:true},elica:{done:true},ricetta:{done:true},errore:{done:true}},cur:'errore',t:1}))}")
        await pg.goto("http://localhost:8765/lessons/crispr-chi/index.html?prereq=1"); await pg.wait_for_timeout(1400); await pg.screenshot(path="shots/pq_chi.png")
        await pg.goto("http://localhost:8765/lessons/crispr/index.html?prereq=1"); await pg.wait_for_timeout(1400); await pg.screenshot(path="shots/pq_cr.png")
        await pg.goto("http://localhost:8765/lessons/crispr1/?l=saline"); await pg.wait_for_timeout(900); print("forward:", pg.url)
        await pg.goto("http://localhost:8765/lessons/pompei/index.html?l=mattina"); await pg.evaluate("()=>{localStorage.setItem('lingualecta:prereq:x','1');S.step=4;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(900)
        img=pg.locator("section.step[data-i='4'] img").first; await img.scroll_into_view_if_needed(); bb=await img.bounding_box()
        await pg.mouse.click(bb["x"]+bb["width"]*0.72, bb["y"]+bb["height"]*0.44); await pg.wait_for_timeout(600)
        print("stone found:", await pg.evaluate("()=>!!(S.qa[4]&&S.qa[4].found)"))
        await pg.screenshot(path="shots/pm_stone.png")
        print("errors",errs); await b.close()
asyncio.run(main())
