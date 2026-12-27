async def answer(pg):
    for _ in range(40):
        inp=pg.locator(".pq input.pq-input:not([disabled])")
        if await inp.count():
            await inp.first.fill("prova"); 
            btn=pg.locator(".pq button:has-text('Controlla'), .pq button:has-text('Check')")
            if await btn.count(): await btn.first.click()
            else: await pg.keyboard.press("Enter")
            await pg.wait_for_timeout(300); continue
        L=pg.locator(".pq-pair")
        if await L.count():
            n=await L.count(); half=n//2
            for i in range(half):
                for j in range(half,n):
                    if await pg.locator(".pq-cta").count(): return True
                    li=L.nth(i); 
                    if "right" in (await li.get_attribute("class") or ""): break
                    if not await li.is_enabled(): break
                    if not await L.nth(j).is_enabled(): continue
                    await li.click(); await L.nth(j).click(); await pg.wait_for_timeout(120)
                    if "right" in (await li.get_attribute("class") or ""): break
            continue
        if await pg.locator(".pq-cta:not([disabled])").count(): return True
        opts=pg.locator(".pq-opt:not([disabled]), .pq-bank .pq-tile:not([disabled]), .pq-tok:not([disabled]), .pq-copt:not([disabled])")
        if await opts.count(): await opts.first.click(); await pg.wait_for_timeout(250); continue
        if await pg.locator(".pq-chat").count(): await pg.wait_for_timeout(400); continue
        skip=pg.locator(".pq button:has-text(\"can't\")")
        if await skip.count(): await skip.first.click(); continue
        return False
    return False
async def run(pg,tag):
    fm=[]
    for k in range(14):
        lab=(await pg.locator(".pq-top .pq-k").first.text_content()) if await pg.locator(".pq-top .pq-k").count() else "END"
        await pg.screenshot(path=f"/home/claude/work/shots/{tag}{k}.png")
        fm.append(lab)
        if lab=="END": break
        ok=await answer(pg)
        if not ok: fm.append("STUCK"); break
        await pg.wait_for_timeout(250)
        await pg.screenshot(path=f"/home/claude/work/shots/{tag}{k}b.png")
        await pg.locator(".pq-cta").last.click(); await pg.wait_for_timeout(350)
    return fm
