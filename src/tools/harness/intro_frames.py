# the opening clip frozen at given seconds -> out/in_N.png. Usage: python3 intro_frames.py 4.5 14 23.7 33 42.5 52 60
import asyncio, os, sys
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"out")+"/"; os.makedirs(D,exist_ok=True)
from playwright.async_api import async_playwright
TS=[float(x) for x in sys.argv[1:]] or [4.2,14,23.7,32.5,41.5,49]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":1280,"height":720}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)[:300])); pg.on("console",lambda m:errs.append(m.text[:200]) if m.type=="error" and 'GL' not in m.text else None)
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        await pg.goto("http://localhost:8765/test2.html?notitle",wait_until="commit"); await pg.wait_for_function("window.__T&&window.__T.INTRO",timeout=180000); await pg.wait_for_timeout(1500)
        for i,t in enumerate(TS):
            await pg.evaluate("t=>{ const I=window.__T.INTRO; if(I.up) I._finish(); window.NO_INTRO=false; }",t); await pg.wait_for_function("!window.__T.INTRO.up",timeout=60000)
            await pg.evaluate("t=>{ window.__T.INTRO.play(null,{at:t,freeze:true}); }",t); await pg.wait_for_timeout(2200)
            await pg.screenshot(path=D+f"in_{i}.png")
        print(errs[:6]); await b.close()
asyncio.run(main())
