# smoke: load the game, start a new game, visit every level once, count page errors
import asyncio,json
import sys
BATCH=30
async def session(p,lo,hi,errs,final=False):
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=await b.new_page(viewport={"width":900,"height":560})
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        pg.set_default_timeout(900000)
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        await pg.goto("http://localhost:8765/test2.html?notitle",wait_until="commit"); await pg.wait_for_function("window.__T&&window.__T.ENGINE&&window.__T.ENGINE.level",timeout=180000); await pg.wait_for_timeout(1500)
        await pg.evaluate("""async()=>{ const {GAME,UI}=window.__T; UI.close(); GAME.newGame(3,'ch5'); await new Promise(r=>setTimeout(r,2500)); UI.close(); }""")
        ids=await pg.evaluate("()=>Object.keys(window.__T.ENGINE.levels)")
        if lo==0: print(len(ids),"levels",flush=True)
        for i,id in enumerate(ids[lo:hi]):
            n0=len(errs)
            try:
                await pg.evaluate("""async(id)=>{ const E=window.__T.ENGINE, UI=window.__T.UI; try{ UI.close(); }catch(e){} E.go(id); for(let k=0;k<40;k++){ await new Promise(r=>setTimeout(r,100)); if(E.level&&E.level.id===id) break; } await new Promise(r=>setTimeout(r,400)); }""",id)
            except Exception as e:
                errs.append("EVAL "+id+" "+str(e)[:200])
            if len(errs)>n0: print("ERR at",id,errs[n0:],flush=True)
        if final: await pg.evaluate("""async()=>{ const E=window.__T.ENGINE; E.go('world'); await new Promise(r=>setTimeout(r,3000)); const P=E.P, L=E.level; P.x=128;P.z=100;P.y=L.ground(128,100); await new Promise(r=>setTimeout(r,4000)); }""")
        n=len(ids); await b.close(); return n
async def main():
    from playwright.async_api import async_playwright
    errs=[]
    async with async_playwright() as p:
        lo=0; n=10**9
        while lo<n:
            n=await session(p,lo,lo+BATCH,errs,final=False); lo+=BATCH
        await session(p,0,0,errs,final=True)
    print("total errors",len(errs)); print(errs[:20])
asyncio.run(main())
