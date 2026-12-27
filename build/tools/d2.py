import asyncio, json
from playwright.async_api import async_playwright
B="http://localhost:8765/lessons/dna/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(B); await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(600)
        # zoom
        await pg.evaluate("()=>{S.step=3;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(800)
        z=pg.locator("#zoomFig"); await z.scroll_into_view_if_needed()
        for k in range(3): await pg.click(".zb.in"); await pg.wait_for_timeout(250)
        await z.screenshot(path="/home/claude/work/shots/z_chromo.png")
        await pg.click(".zsteps button >> nth=5"); await pg.wait_for_timeout(400)
        await pg.click(".zhead .chip"); await pg.wait_for_timeout(200)
        await z.screenshot(path="/home/claude/work/shots/z_letters.png")
        # base pairs, lesson 2
        await pg.goto(B+"?l=lettere"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{S.step=5;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(800)
        f=pg.locator("#bpFig"); await f.scroll_into_view_if_needed()
        for c in "TAC":
            await pg.click(f".bpkey:text-is('{c}')"); await pg.wait_for_timeout(120)
        await f.screenshot(path="/home/claude/work/shots/bp_mid.png")
        for c in "GAT":
            await pg.click(f".bpkey:text-is('{c}')"); await pg.wait_for_timeout(120)
        await f.screenshot(path="/home/claude/work/shots/bp_done.png")
        # end of lesson 1: chest + Laboratorium
        await pg.goto(B+"?l=castello"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("()=>STEPS.length")
        await pg.evaluate("n=>{S.step=n-1;S.view='lesson';save()}",n); await pg.reload(); await pg.wait_for_timeout(900)
        await pg.click("#chest"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="/home/claude/work/shots/end1.png")
        await pg.click("#addDisc"); await pg.wait_for_timeout(1500)
        print("found:", await pg.evaluate("()=>S.found"))
        await pg.screenshot(path="/home/claude/work/shots/end1b.png")
        # course page
        await pg.click("#closeBtn"); await pg.wait_for_timeout(700)
        await pg.screenshot(path="/home/claude/work/shots/course.png", full_page=True)
        # course complete: mark every lesson done, collect the last one
        for lid in ["castello","lettere","elica","ricetta"]:
            await pg.evaluate("k=>{const st=JSON.parse(localStorage.getItem(k)||'{}');st.done=true;st.step=99;st.total=14;st.found=(st.found||[]);localStorage.setItem(k,JSON.stringify(st))}", f"lingualecta:dna:{lid}:v1")
        await pg.goto(B+"?l=errore"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("()=>STEPS.length")
        await pg.evaluate("n=>{S.step=n-1;S.view='lesson';save()}",n); await pg.reload(); await pg.wait_for_timeout(900)
        await pg.click("#chest"); await pg.wait_for_timeout(1500); await pg.click("#addDisc"); await pg.wait_for_timeout(2500)
        await pg.screenshot(path="/home/claude/work/shots/complete.png", full_page=True)
        print(await pg.evaluate("()=>localStorage.getItem('lingualecta:dna:course')"))
        print(errs)
        await b.close()
asyncio.run(main())
