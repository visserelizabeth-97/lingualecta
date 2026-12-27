import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8765/lessons/crispr2/index.html"
async def goto(pg, lid, q):
    await pg.goto(B+"?l="+lid); await pg.wait_for_timeout(300)
    i=await pg.evaluate(f"()=>STEPS.findIndex(s=>s.q==='{q}')")
    await pg.evaluate("i=>{S.step=i;S.view='lesson';save()}",i); await pg.reload(); await pg.wait_for_timeout(700)
    sec=pg.locator(f"section.step[data-i='{i}']"); await sec.scroll_into_view_if_needed(); return i,sec
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(B); await pg.evaluate("()=>localStorage.clear()")
        for lid in ["taglio","victoria","kj","piatto"]:
            await pg.goto(B+"?l="+lid); await pg.wait_for_timeout(300)
            n=await pg.evaluate("()=>STEPS.length")
            await pg.evaluate("n=>{S.step=n-2;S.view='lesson';save()}",n); await pg.reload(); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"/home/claude/work/shots/c2_{lid}_full.png",full_page=True)
        i,sec=await goto(pg,"victoria","stima"); await sec.screenshot(path="/home/claude/work/shots/y_st.png")
        i,sec=await goto(pg,"piatto","foto"); await pg.click(f"section.step[data-i='{i}'] .foto >> nth=1") if await pg.locator(f"section.step[data-i='{i}'] .foto").count() else None; await pg.wait_for_timeout(400); await sec.screenshot(path="/home/claude/work/shots/y_qf.png")
        i,sec=await goto(pg,"piatto","toccafoto")
        img=pg.locator(f"section.step[data-i='{i}'] .tcfb"); bb=await img.bounding_box()
        await pg.mouse.click(bb['x']+bb['width']*0.45, bb['y']+bb['height']*0.84); await pg.wait_for_timeout(400)
        await sec.screenshot(path="/home/claude/work/shots/y_tf.png")
        print("tf found", await pg.evaluate(f"()=>S.qa[{i}]"))
        i,sec=await goto(pg,"kj","confronto"); await pg.click(f"section.step[data-i='{i}'] .cfc >> nth=0"); await pg.wait_for_timeout(300); await sec.screenshot(path="/home/claude/work/shots/y_cf.png")
        print(errs)
        await b.close()
asyncio.run(main())
