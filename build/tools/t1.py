import asyncio, json
from playwright.async_api import async_playwright
MOCK = """
window.__said=[];
const fake={speaking:false,_u:null,_t:null,getVoices(){return []},onvoiceschanged:null,
 speak(u){this.cancel();window.__said.push(u.text);this._u=u;this._t=setTimeout(()=>{const x=this._u;this._u=null;x&&x.onend&&x.onend({})},1200)},
 cancel(){clearTimeout(this._t);const x=this._u;this._u=null;x&&x.onerror&&x.onerror({error:'interrupted'})},pause(){},resume(){}};
Object.defineProperty(window,'speechSynthesis',{value:fake});
window.SpeechSynthesisUtterance=function(t){this.text=t};
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        ctx=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=1.5)
        await ctx.add_init_script(MOCK)
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        for c,l in [("crispr1","yogurt"),("pizza","forno"),("animali-era-glaciale",None),("pasta","napoli"),("dna","castello"),("crispr2","kj")]:
            u=f"http://localhost:8765/lessons/{c}/index.html"+(f"?l={l}" if l else "")
            await pg.goto(u); await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{S.step=3;S.view='lesson';save()}"); await pg.reload(); await pg.wait_for_timeout(900)
            await pg.evaluate("()=>window.__said=[]")
            await pg.screenshot(path=f"/home/claude/work/shots/tr_{c}_a.png")
            await pg.click("#rdGo"); await pg.wait_for_timeout(300)
            st=await pg.evaluate("()=>({btns:[...document.querySelectorAll('#readCtl button')].map(b=>b.getAttribute('aria-label')),said:window.__said.slice()})")
            await pg.screenshot(path=f"/home/claude/work/shots/tr_{c}_b.png")
            await pg.click("#rdPause"); await pg.wait_for_timeout(1500)
            st2=await pg.evaluate("()=>({btns:[...document.querySelectorAll('#readCtl button')].map(b=>b.getAttribute('aria-label')),n:window.__said.length})")
            await pg.click("#rdPause"); await pg.wait_for_timeout(1500)
            st3=await pg.evaluate("()=>({n:window.__said.length,said:window.__said.slice(0,4)})")
            await pg.click("#rdStop"); await pg.wait_for_timeout(300)
            st4=await pg.evaluate("()=>({btns:[...document.querySelectorAll('#readCtl button')].map(b=>b.getAttribute('aria-label'))})")
            await pg.click("#enTop"); await pg.wait_for_timeout(300)
            en=await pg.evaluate("()=>[document.querySelectorAll('#view section.show-en').length,document.querySelectorAll('#view section').length,[...document.querySelectorAll('#view .en')].filter(e=>e.offsetHeight>0).length]")
            await pg.screenshot(path=f"/home/claude/work/shots/tr_{c}_c.png")
            await pg.click("#enTop")
            vis=await pg.evaluate("()=>[...document.querySelectorAll('.pagebar')].filter(e=>e.offsetHeight>0).length")
            print(c, st, st2, st3['n'], st4, en, "pagebars visible:",vis)
        print("errors",errs); await b.close()
asyncio.run(main())
