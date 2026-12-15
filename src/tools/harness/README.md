# Test harness (headless Chromium + Playwright)

Everything runs against `dist/test2.html`: the built page with `window.__T` exposing the game's top-level objects (`__T.ENGINE`, `__T.GAME`, `__T.UI`, `__T.INTRO`, `__T.BETA`, …). Output goes to `tools/harness/out/` (not committed).

The browser has no GPU (SwiftShader), so it runs about 1 frame a second: timers starve, so wait generously, and never judge frame rate or "feel" here.

## Every change
1. Build: `python3 tools/build.py luminar` (bump `VERSION` first when shipping).
2. Make the test page and serve it: `python3 tools/harness/mktest.py && bash tools/harness/serve.sh` (port 8765). Re-run `mktest.py` after every build.
3. Look at what you changed: `pw.py` (below) or one of the flow scripts.

## The ship gate
`bash tools/harness/run_smoke.sh 387` (in the background; ~25 min) → `out/smoke387.log`. It starts a ch5 knight and visits all ~205 levels. Pass = `total errors 0`. Don't rebuild `dist/` while it runs.

## Scripts
- `pw.py script.js [shots.json]` — loads the game (`?notitle`, a fresh ch5 knight), runs `script.js` (an `async()=>{…}` with `window.__T` in reach) and prints its JSON result, then takes screenshots: `[[name,[camX,camY,camZ],[lookX,lookY,lookZ],"optional JS"]…]`.
- `pw2.py` — the same, but a shot whose camera is `null` leaves the view to its own JS (set `window.__view={p:[…],l:[…]}` there, e.g. relative to `L.ground(x,z)`).
- `first_hour.py` — a brand-new player from the title, in a fresh browser: welcome card → New game → the clip → Esc → chapter menu → name → companion → wakes upstairs at Tobias's. Prints what it sees; screens `out/fh_*.png`.
- `intro_frames.py 4.5 14 …` — the opening clip frozen at those seconds → `out/in_N.png`.
- `feedback_test.py` — opens the Feedback panel with F8, sends a note; Google is intercepted and the POST body printed (the sandbox can't reach Google).
- `phone_check.py` — an iPhone 12 held sideways: welcome card, HUD, feedback panel → `out/dv_phone_*.png`.
- `smoke.py` — the level-by-level gate, used by `run_smoke.sh`.

## Known harness limits
- Pressing keys to advance dialogue doesn't work under the harness (it didn't in V382 either); drive state through `__T` instead.
- After a fresh title load, wait ~10 s before keys reach the title menus.
