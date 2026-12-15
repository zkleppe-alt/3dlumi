# usage: python3 pw.py script.js [shots.json] -> prints JSON result of async fn in script.js; shots [[name,[p],[l],js?],...]
import asyncio,json,sys
JS=open(sys.argv[1]).read(); SHOTS=json.load(open(sys.argv[2])) if len(sys.argv)>2 else []
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":1000,"height":620}); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        pg.on("console", lambda m: errs.append("C:"+m.text[:300]) if m.type in ("warning","error") and 'GL Driver' not in m.text and 'Failed to load' not in m.text and 'toNonIndexed' not in m.text else None)
        pg.set_default_timeout(600000)
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        await pg.goto("http://localhost:8765/test2.html?notitle",wait_until="commit"); await pg.wait_for_function("window.__T&&window.__T.ENGINE&&window.__T.ENGINE.level",timeout=180000); await pg.wait_for_timeout(1500)
        await pg.evaluate("""async()=>{ const {GAME,UI}=window.__T; UI.close(); GAME.newGame(3,'ch5'); await new Promise(r=>setTimeout(r,2500)); UI.close(); }""")
        r=await pg.evaluate(JS)
        import os
        if os.environ.get("OUT"): open(os.environ["OUT"],"w").write(json.dumps(r))
        print(json.dumps(r)[:20000]); print(errs[:10])
        for sh in SHOTS:
            nm,pp,l=sh[:3]
            if len(sh)>3: await pg.evaluate("async()=>{ const T=window.__T,E=T.ENGINE,P=E.P,L=E.level,S=T.GAME.S; "+sh[3]+" }")
            if pp: await pg.evaluate("([p,l])=>{ window.__view={p,l}; }",[pp,l])
            await pg.wait_for_timeout(2800); await pg.screenshot(path=nm+'.png')
        await b.close()
asyncio.run(main())
