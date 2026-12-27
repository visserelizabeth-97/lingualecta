import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":2160,"height":960},device_scale_factor=1.25)
        await pg.goto("http://localhost:8765/_mock/popups.html"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path="/home/claude/work/CRISPR-popups.png",full_page=True)
        await b.close()
asyncio.run(main())
