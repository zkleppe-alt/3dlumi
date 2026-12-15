# opens the feedback panel (F8), types a note, sends; Google is intercepted, the POST body is printed
import asyncio, os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"out")+"/"; os.makedirs(D,exist_ok=True)
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":1280,"height":720}); posts=[]; errs=[]
        pg.set_default_timeout(120000); pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
        async def h(route):
            r=route.request; posts.append((r.method,r.url,r.post_data)); await route.fulfill(status=200,body="ok")
        await pg.route("https://docs.google.com/**",h); await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        await pg.goto("http://localhost:8765/test2.html?notitle",wait_until="commit"); await pg.wait_for_function("window.__T&&window.__T.BETA&&window.__T.ENGINE.level",timeout=180000); await pg.wait_for_timeout(3000)
        await pg.keyboard.press("F8"); await pg.wait_for_timeout(800); await pg.click("#betaNote"); await pg.keyboard.type("test note: the mill door sticks",delay=20)
        await pg.click("[data-k=bug]"); await pg.click("[data-send]"); await pg.wait_for_timeout(2500)
        print("msg:",await pg.evaluate("document.getElementById('betaMsg')&&document.getElementById('betaMsg').textContent"))
        print(posts[:1]); print(errs[:3]); await b.close()
asyncio.run(main())
