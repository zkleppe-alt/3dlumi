# an iPhone 12 held sideways: welcome card, HUD, feedback panel -> out/dv_phone_*.png
import asyncio, json, sys
from playwright.async_api import async_playwright
import os; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"out")+"/"; os.makedirs(D,exist_ok=True)
async def run(p,name,opts):
    b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=await b.new_context(**opts); pg=await ctx.new_page(); errs=[]
    pg.set_default_timeout(180000); pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
    await pg.goto("http://localhost:8765/test2.html",wait_until="commit")
    await pg.wait_for_function("document.getElementById('betaCard')",timeout=300000); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=D+f"dv_{name}_welcome.png")
    await pg.click("[data-ok]"); await pg.wait_for_timeout(1000)
    await pg.goto("http://localhost:8765/test2.html?notitle",wait_until="commit"); await pg.wait_for_function("window.__T&&window.__T.ENGINE.level",timeout=300000); await pg.wait_for_timeout(15000)
    await pg.evaluate("()=>window.__T.UI.close()"); await pg.wait_for_timeout(1500)
    info=await pg.evaluate("()=>({tier:window.__T.HUD&&window.__T.HUD.tier, title:!!window.TITLE_UP, pill:document.getElementById('betaPill')&&!document.getElementById('betaPill').hidden, heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):null})")
    print(name,info)
    await pg.screenshot(path=D+f"dv_{name}_hud.png")
    await pg.evaluate("()=>window.__T.BETA.open()"); await pg.wait_for_timeout(1500); await pg.screenshot(path=D+f"dv_{name}_fb.png")
    print(name,"errors",errs[:3]); await b.close()
async def main():
    async with async_playwright() as p:
        ip=p.devices['iPhone 12 landscape']; ip=dict(ip); ip.pop('default_browser_type',None)
        await run(p,"phone",ip)
        pass #,{"viewport":{"width":1366,"height":768},"user_agent":"Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"})
asyncio.run(main())
