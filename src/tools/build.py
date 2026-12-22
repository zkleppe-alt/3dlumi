#!/usr/bin/env python3
"""Assemble the playable page:  python3 tools/build.py luminar "Luminar 3D"  →  dist/luminar.html (+ dist/models/*.js)

V186 NOTE — the working tree was rebuilt from the published V185 page after the workspace was lost. The realm's data
(world, dialogue, forest, portals, chapels …) now lives ALREADY STRETCHED AND PACKED in data/built/head.js, exactly as
it shipped; the two tables still edited by hand are data/systems.json (→ SYS) and data/pastimes.json (→ PASTIME_DATA),
both in their shipped (stretched) form. The sculpted models are data/models/*.js as shipped (pets, bosses, demons,
cast …): to re-bake one, run its tools/sculpt_*.py and wrap the JSON the way the file's first bytes show.
engine/shell.html carries the page's meta tags, the three.js tag (local file, CDN fallback) and the model <script>s,
so dist/luminar.html IS the site's index.html. The older pipeline (tools/stretch.py over the unstretched data/*.json,
kept in the project docs) is what produced head.js and can be revived from those docs if the realm is re-stretched.
"""
import json, os, sys, shutil
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ENGINE = ["settings.js", "lyre.js", "lyrebook.js", "kit.js", "keys.js", "paint.js", "body.js", "heraldry.js", "knight.js", "anim_base.js", "anim_extra.js", "rig.js", "people.js", "heroes.js", "cast.js", "state.js", "core.js", "pets.js", "mounts.js", "steeds.js", "animals3.js", "menu.js", "services.js",
          "arms.js", "city.js", "decor.js", "props3d.js", "chest3d.js", "pkit.js", "tavern.js", "shops2.js", "innplans.js", "innlife.js", "lumenfire_rules.js", "lumen3d.js", "storefront.js", "rooms.js", "roomlife.js", "roomstyle.js", "life.js", "bridges.js", "capital.js", "capcity.js", "streets.js", "trees2.js", "world.js", "daynight.js", "style.js", "bosses3d.js", "bossfight.js", "bossmove.js", "rootlegs.js", "combat.js", "title.js", "intro.js", "beta.js", "dungeon_gen.js", "skin.js", "demons.js", "demons2.js", "bossart.js", "petart.js", "petfight.js", "chapel_themes.js", "chapel.js", "sidequests.js", "wayfinder.js", "catacomb.js", "wilds.js", "treetops.js", "roofwalk.js", "sgdock.js", "dusthaven.js", "ironhold.js", "saltmere.js", "hearthvale.js", "westriver.js", "lakeshore.js", "crystalpeak.js", "hellgate.js", "hgcity.js", "ashfield.js", "shadowmere.js", "hsmeadow.js", "bible.js", "northwild.js", "wildways.js", "routine.js", "market.js", "reactions.js", "sleep.js", "homehold.js", "homelib.js", "xmas.js", "vanquish.js", "guardians.js", "forest.js", "surf.js", "pastimes.js", "sailing.js", "reuben.js", "abaddon.js", "hunt.js", "trade.js", "bounties.js", "mistral.js", "tabor.js", "sunfall.js", "portals.js", "dialogue.js", "library.js", "looks.js", "deep.js", "minimap.js", "goal.js", "riding.js", "rogues.js", "sanctuary.js", "crest_art.js", "crests.js", "minstrels.js", "throne.js", "race.js", "lists.js", "pettourney.js", "journal.js", "greek.js", "north.js", "roads.js", "trek.js", "landmarks.js", "aog.js", "weather.js", "roads_data.js", "roadlife.js", "woodlife.js", "waterlife.js", "sneak.js", "pad.js", "hud.js", "vendor_post.js", "post.js", "audio2d.js", "sound.js", "immerse.js", "hearth.js", "look3.js", "body3.js", "armor.js", "armor_sets.js", "armor_town.js", "armor_recipes.js", "gloves.js", "legkit.js", "outfit3.js", "village3.js", "nightlife.js"]
name = sys.argv[1] if len(sys.argv) > 1 else "luminar"
read = lambda *p: open(os.path.join(ROOT, *p), encoding="utf-8").read()
cj = lambda f: json.dumps(json.load(open(os.path.join(ROOT, "data", f), encoding="utf-8")), separators=(",", ":"))
head = read("data", "built", "head.js").replace("{{SYS}}", "const SYS=" + cj("systems.json") + ";").replace("{{PASTIME}}", "const PASTIME_DATA=" + cj("pastimes.json") + ";")
CAPF = os.path.join(ROOT, "data", "capital_city.json")   # V391: Stormgate on its own map (tools/capital_city.py)
KJVF = os.path.join(ROOT, "data", "kjv.gz.b64")
GKF = os.path.join(ROOT, "data", "kjv_greek.gz.b64")
if os.path.exists(GKF): head += "\nconst KJV_GK=\"" + open(GKF).read().strip() + "\";"   # V400: the Greek under the New Testament's English (tools/kjv_greek.py)
if os.path.exists(KJVF): head += "\nconst KJV_GZ=\"" + open(KJVF).read().strip() + "\";"   # V398: the King James Bible (tools/kjv_pack.py)
if os.path.exists(CAPF): head += "\nconst CAPCITY_DATA=" + json.dumps(json.load(open(CAPF, encoding="utf-8")), separators=(",", ":")) + ";"
scripts = "\n".join(["(function(){", head] + ["// ── engine/%s ──\n%s" % (m, read("engine", m)) for m in ENGINE if os.path.exists(os.path.join(ROOT, "engine", m))]
                    + ["// ── cities/%s.js ──\n%s" % (name, read("cities", name + ".js")), "})();"])
page = read("engine", "shell.html").replace("{{SCRIPTS}}", scripts)
VER = open(os.path.join(ROOT, "VERSION")).read().strip() if os.path.exists(os.path.join(ROOT, "VERSION")) else "dev"   # V282: the version, for the launcher and the installed web app
page = page.replace("{{KLK_VER}}", VER)
MD = os.path.join(ROOT, "dist", "models"); os.makedirs(MD, exist_ok=True)
for f in sorted(os.listdir(os.path.join(ROOT, "pwa"))):   # V229: the installable web app — manifest, offline worker, icons
    shutil.copy(os.path.join(ROOT, "pwa", f), os.path.join(ROOT, "dist", f))
for f in sorted(os.listdir(os.path.join(ROOT, "data", "models"))):
    src = os.path.join(ROOT, "data", "models", f)
    if os.path.isdir(src): shutil.copytree(src, os.path.join(MD, f), dirs_exist_ok=True)   # look3/: the rigged test models (glTF), fetched at run time
    else: shutil.copy(src, os.path.join(MD, f))
GD = os.path.join(ROOT, "games")   # V290: games played inside the game (Vanquish at Ironhold's war table)
if os.path.isdir(GD): shutil.copytree(GD, os.path.join(ROOT, "dist", "games"), dirs_exist_ok=True)
out = os.path.join(ROOT, "dist", name + ".html"); open(out, "w", encoding="utf-8").write(page)
print(out, f"{len(page)//1024} KB")
