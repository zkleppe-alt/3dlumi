# a brand-new player from the title (fresh browser): welcome card, New game, clip, Esc, chapter menu, name, companion, wakes at Tobias's.
# Needs a FRESH storage (it picks the first empty slot). Screens -> out/fh_*.png
import asyncio, json
from playwright.async_api import async_playwright
import os; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"out")+"/"; os.makedirs(D,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        ctx=await b.new_context(viewport={"width":1280,"height":720}); pg=await ctx.new_page(); errs=[]
        pg.set_default_timeout(180000); pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        async def shot(n): await pg.wait_for_timeout(1500); await pg.screenshot(path=D+"fh_"+n+".png")
        async def ev(js): return await pg.evaluate(js)
        await pg.goto("http://localhost:8765/test2.html",wait_until="commit")
        await pg.wait_for_function("document.getElementById('betaCard')",timeout=300000); await pg.wait_for_timeout(800)
        await pg.click("[data-ok]"); await pg.wait_for_timeout(1500)
        occ=await ev("()=>[1,2,3].map(n=>!!window.__T.GAME.peek(n))"); print("slots occupied:",occ); k=occ.index(False)
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(2500)
        for i in range(k): await pg.keyboard.press("ArrowDown"); await pg.wait_for_timeout(600)
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(1500); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(3000)
        print("intro up:",await ev("window.__T.INTRO.up")); await shot("1_intro")
        await pg.keyboard.press("Escape"); await pg.wait_for_function("!window.__T.INTRO.up",timeout=60000); await pg.wait_for_timeout(3000)
        await shot("2_pick"); print("sheet:",(await ev("()=>{const e=document.querySelector('.gm-sheet,.gm-panel,#gmSheet'); return e?e.innerText.slice(0,120):document.body.innerText.slice(0,200)}")).replace("\n"," | "))
        await pg.click("[data-act=ch0]"); await pg.wait_for_timeout(2500)
        txt=await ev("()=>document.body.innerText"); print("after ch0 has crawl:", "Long ago" in txt, "| name sheet:", "Name Your Knight" in txt); await shot("3_name")
        await pg.fill("#introName","Sam"); await pg.click(".gm-btn"); await pg.wait_for_timeout(2000)
        txt=await ev("()=>document.body.innerText"); print("companion sheet:", "Choose Your Companion" in txt); await shot("4_pet")
        print("backdrop on:",await ev("!!document.getElementById('newBg')"),"pill shown:",await ev("getComputedStyle(document.getElementById('betaPill')).display"))
        await pg.click(".gm-btn"); await pg.wait_for_timeout(9000)
        print("level:",await ev("window.__T.ENGINE.level.id"),"backdrop gone:",await ev("!document.getElementById('newBg')"))
        await shot("5_wake"); print(json.dumps(errs[:6])); await b.close()
asyncio.run(main())
