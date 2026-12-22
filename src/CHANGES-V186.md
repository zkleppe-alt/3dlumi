# V186 — the menu, finished · the Skills constellation · the working tree rebuilt

(README.md in the project docs runs to V185; this note continues it.)

## The menu
- `engine/shell.html` (CSS under "V186: THE MENU, FINISHED") and `engine/menu.js`: the ☰ menu is now a full-screen veil
  (blurred game behind) holding one card — the knight's banner (level medallion, name, XP bar, health / gold / points
  chips), a row of icon tabs with a gold underline (a dot on Skills when points are waiting), and the page, which fades
  in on a tab change. Rows, buttons and section heads restyled; tap outside the card to close. Same tabs, same actions.
- **Skills is a constellation** (`skills()`, `constellation()`, `detail()` in menu.js): the three knight branches fan
  out from a crest on wide screens and climb in three columns on phones (SVG, two layouts, chosen by pane width).
  Nodes: dim = locked, pulsing ring = can learn, lit = learned (the line lights with it), diamond = ultimate.
  Hover or tap a node to read it in the panel beneath; the gold button learns it and steps to the next.
- **The companion's tree is a second leaf of the same page** ("⚔ Knight | 🦁 Lion" pills). The Pet tab keeps the
  companion's card, evolution, gear and a button that opens its skills. Respec sits in the Skills footer.

## The working tree (read this before building)
The cloud workspace was lost mid-session. `klk3d/` was rebuilt from the published V185 page (it rebuilds that page
byte for byte): engine/*.js and cities/luminar.js split back out at the build's own markers; the realm's data kept
already stretched and packed in `data/built/head.js`; `data/systems.json` and `data/pastimes.json` are the two tables
still edited by hand (in shipped, stretched form); sculpted models are `data/models/*.js` as shipped.
`tools/build.py` is now the short assembler for that layout, and `engine/shell.html` carries the meta tags, the local
three.js tag (CDN fallback) and the model scripts — so `dist/luminar.html` is the site's `index.html` as is.
The older pipeline (tools/stretch.py over unstretched data, the sculpt scripts) is still in the project docs; the
unstretched `systems.json` / `pastimes.json` docs there are now behind the shipped ones (V185 trees, V183 hall).
Test harness (scratch, rewritten): mk.py (test page, `window.__T`), smoke.py (every level, counts page errors), mn.py (menu shots).

# V187 — the Thunder Lord: shelter, then fight
`engine/guardians.js` G7 rewritten (phase 1, turning King Karl's blows, is unchanged). Ruth's five people no longer
wander with a bolt picking one out every few seconds while he swings at you, and your sword is no longer useless
without a bolt's charge. Now: they huddle in a ring at the far end of the hall. Every ~8 s (the first after ~5 s) he
stills his hammer (`cfg.quiet`) and calls the storm down on them — 3.5 s of warning (meter bar, closing ring that
turns green when you're inside, pillar of light). In the ring with your shield up: a scratch of damage, the bolt turns
on him (stunned ~3 s, wide open) and your blade is charged for 9 s / 6 blows (pierces his guard). In the ring without
the shield: you take the bolt, they live, a short stagger and a smaller charge. Not there: one of them is lost.
Your sword works on him at all times. Stormward Plate still needs all five alive.
Also: `combat.js` — a flock that stands still doesn't walk on the spot; `chapel.js` — `lv.guardian` (tests);
`window.SKIP_KING` starts the sanctum at the Thunder Lord (tests).

# V188 — LOOK3: a test of artist-made, rigged models (off unless the page is opened with `?look3`)
`engine/look3.js` + `data/models/look3/` (copied to `dist/models/look3/` by build.py): three.js r128's GLTFLoader, the
Quaternius animated Horse_White / Wolf / Stag (skinned, Walk / Gallop / Idle / Eating … clips) and the KayKit Adventurers
Knight (CC0, 76 clips). With `?look3` they stand in a paddock in front of where you are when the world loads, shaded with a
two-band toon ramp and a warm rim light. Nothing else is touched. Sources: KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0
(LICENSE.txt: CC0); the Quaternius files came from a third-party GitHub mirror (benjaminpjones/catch-the-animal) — confirm the
licence at quaternius.com before building on them.

# V189 — LOOK3: the body type
`?look3` now shows Quaternius's Universal Animation Library mannequin (free standard edition, CC0, from the mirror
J-Ponzo/gltf-universal-animation-library) in place of the chibi KayKit knight: ordinary human proportions on a humanoid
rig, 46 clips (Sword_Idle, Sword_Attack, Roll, Jump, Crouch, Walk / Jog / Sprint, Swim, Sit …). Quaternius's free
"Modular Character Outfits – Fantasy" (quaternius.com, not on GitHub) are made for this same rig — the candidate hero body.

# V190 — the realm's animals on real skeletons (ANIM3)
`engine/animals3.js` (in the build before menu.js): `ANIM3.dress(g, kind, opt)` swaps a decoration's old box/sphere model
for a rigged, hand-animated glTF from `models/look3/` once it has loaded (GLTFLoader + SkeletonUtils, r128), cel-shaded,
at true size beside the knight (WH table, world units). It picks its own clip from how fast the thing moves (idle/graze,
walk, run). Hooked in: decor.js horse (corral horses, tinted to their coat; the white one uses Horse_White), mule
(donkey), mt_sheep, hsCoop (three hens and two chicks); roadlife.js the merchants' donkeys, the shepherds' sheep, wild
deer (bucks → stag); forest.js the Forest of Disillusionment's deer. Off in the classic look, with ?noanim3, and where
the files can't be fetched (the artifact) — the old models stay. Farm animals (Sheep, Chicken, Chick, Pig) from the
mirror chongdashu/threejs-forest-census; big animals as V188. Rabbits and the lion/pets are unchanged.

# V191 — every rigged model CC0, sources written down
The sheep/chickens of V190 were Quaternius's blocky "Cube World" animals taken from a project with no licence file; they
are replaced by his farm animals (chicken.glb, sheep.glb, pig.glb — CC0, LICENSE-farm-animals.txt, poly.pizza originals).
Chicks are small hens. `models/look3/LICENSES.md` lists every file there, its maker and where its CC0 was confirmed.
animals3.js strips Blender's 'Armature|…|' prefixes off clip names.

# V192 — the knight moves on the new animations
The hero keeps his own sculpted armour (the helm, plume, cowl, cape, surcoat and plate of knight.js / hero_knight.js —
already the concept sheet) and his cloth springs; what changed is the motion under it. rig.js already retargeted a
skeleton's clips onto his pivots (the Mixamo/Xbot clips of anim_base.js). `data/models/anim_ual.js` (ANIM_UAL) is the
same data shape — 22 bones under the same names, the same clip names — baked from Quaternius' Universal Animation
Library 1+2 (CC0) by `tools/anim/bake_ual.html` (run in a browser beside the pack's files; it writes window.__out):
idle←Sword_Idle, idleCalm←Idle_Loop, walk←Walk_Loop, run/runCalm←Jog_Fwd_Loop, sneak←Crouch_Fwd_Loop,
block←Idle_Shield_Loop, blockHit←Hit_Chest, atk1/2←Sword_Regular_A/B (+_Rec), atk3←Sword_Regular_C, atk4←Sword_Attack,
death←Death01, land←Jump_Land, jump/fall←Jump_Loop, roll←Roll, plant←Farm_PlantSeed, agree←Yes, headShake←Idle_No_Loop,
plus sprint, sneakIdle, talk, knockback (not used yet). Not in the library, so they fall back to the hand-keyed motion:
walkInj, draw/drawBack, sheath/sheathHip, shoot, turnL/R.
rig.js picks ANIM_UAL when it loaded (RIG.ual, rig.ual); `?oldanim` or localStorage klk3d_anim=old keeps the old clips;
the menu's "Knight's movement" switch still turns clips off altogether. With the new clips knight.js: lays them on whole
(no hand-keyed rest blended under: rx=0), turns the breastplate by the middle spine bone ('Spine1' — the library's top
spine bone bows 30° on its own), and lets the clip swing the sword arm too while the blade is sheathed. The townsfolk's
rigs (cast.js) get the same walk/idle/nod. The artifact can't load model files, so it plays the old clips.
Mockups kept in the scratchpad only: the villagers/Elijah lineup and knight3.html (the sculpt seated straight on the
Quaternius bones) — the route for moving NPCs onto those bodies next.

# V193 — the knight and the townsfolk on real bodies, in the lineup's look
`engine/body3.js` (BODY3). The knight and every townsperson are still knight-rigs moved by the same code as ever (clips,
blows, guard, riding, sitting, fishing, climbing); each frame BODY3 sets a Quaternius Universal Base Character's skeleton
(CC0, models/look3/body/) from the rig's pivots — each bone takes its pivot's turn from the rest pose (offsets recorded at
bind time with the rig square and the arms and legs hanging straight). Everything is cel-shaded (MeshToonMaterial, a 3-step
ramp, a warm rim; metal a 4-step ramp) in plain colours, as in the lineup mockup.
THE TOWNSFOLK (`BODY3.folk`, dressed automatically within 40 m, two at a time): the body keeps its own build and the RIG is
moved to fit it (hips, knees, shoulders, elbows, wrists, head pivots set on the body's joints; K.hipY to its hips). Their
clothes are read off the old figure: each cast shell's skin weights say which joints it covers, so each region (chest,
belly, pelvis, thigh, calf, foot, upper/fore arm) takes the colour of the garment covering most of it (an outer one wins a
near tie); a shirt comes down over the waist where the trousers reach the belly. Clothes are shells of the new body's own
triangles (smoothed hard — open edges pinned — and pushed out), one per colour. The rigid pieces (hats, crowns, belts,
aprons, gowns' cloth skirts, what they carry) stay on their pivots, toon-twinned; hats are set on the new head. Hair from
the pack (long or simple parted; buzzed or buns under a hat), beard where the figure had one. NAMED overrides: Old Man
Elijah — white hair, big white beard, a stoop, white flowers on the orange shirt (his old flower pieces hidden).
THE HERO (`BODY3.hero`): the body fitted to his rig (his sculpt's torso, pauldrons, helm and gauntlets are sized to it);
plate shells on thighs, greaves, upper arms, forearms and feet, each edged in gold; knee and elbow cops; the sculpt's helm,
plume, pauldrons, gauntlets, surcoat, cowl, belt, cape and shield stay, toon-twinned (cloth keeps its moving-cloth vertex
shader), metal in the lineup's steel/gold (gear colours that are gold stay gold). knight.js tags each sculpt mesh with
userData.seg/part and splits the greave's sabaton into its own mesh.
Off: classic look, ?nobody3, window.NO_BODY3 (window.NO_FOLK3 for folk only), or where models can't load (the artifact).
Not on the new bodies yet: figures not built by cast.js (some fishers, sailors, roadside folk), the bosses, the pets.
Also: petfight.js — companions never attack King Karl in Stormgate (each bite raised the parries needed, so the king phase
could seem endless and the Thunder Lord's shelter phase never came), nor hidden/held foes.
V193 also: the folk keep the base body's own build (the rig moved to fit it — `build(K,g,{natural:true})`); arms drawn in
toward the bone (slim: men 0.8/0.86, women 0.9/0.93) so they read less superhero; a 'boot' region (the lowest fifth of the
shin) so boots end mid-shin under the trousers; the older-built folk (heroes.js heroPerson: g:/v: looks) record their
colours in g.userData.b3spec and are swapped for a bare rig dressed on the new body as you come near (`BODY3.swapIn`:
f.g is replaced in place; the old figure is kept as K.userData.oldG; nothing changes where the bodies can't load), with
code-made hats, hoods and kettle helms.

# V194 — the towns' houses from the Medieval Village MegaKit
`engine/village3.js` (VILLAGE3). world.js buildHouse(): after a building is merged and added (par.add(M0)), VILLAGE3.swap()
loads the kit pieces once and puts a kit-built house in its place (M0 hidden) — every house, cottage, shop and inn of the
open world's towns except the special ones (home_house, home_barn, sg_keep, sg_cathedral, ih_forge, sm_market). The house
is assembled in the kit's metres (2 m wall panels: a door panel mid-front with its door, window panels with glass and
open shutters, plain and window panels round the sides and back; corner posts; a round-tile roof of the nearest kit size,
ridge along the longer side, its gable ends; a chimney; inns two storeys with timber-grid panels; shops a few crates) and
scaled to the game's footprint (b.w−0.4 × b.h−0.3) and eave (house 1.8, cottage 1.5, shop 1.9, inn 2.5), so collisions,
doors and roof-walking don't change. Cel-shaded: each kit texture taken to grey (normalised) and tinted by the town
(TOWN palettes: Ironhold dark stone/slate, Saltmere white/blue, Thornwood timber/moss, Dusthaven sand/terracotta,
Crystalpeak frost/snow, Stormgate stone/royal blue, Ashfield ash/oxblood, Shadowmere dusk/moss, Hearthvale and Homestead
warm plaster/straw-brown; stone towns get rubble-stone panels). Off: classic look, ?novillage3, window.NO_VILLAGE3, or
where models can't load. The capital (city.js) and the chapels are not changed yet.
V194 also: bosses and demons cel-shaded (bossart.js: MeshToonMaterial with the companions' soft bands unless o.phong or the
classic look; demons.js the same; BOSSART.toonMap exported). Named folk (body3.js NAMED): Madison long golden hair and a
gold bodice; King Karl's man-bun; the named keep their own hair under a tiara or circlet; 'white' no longer counts as a
face colour (Sir Aldric's white helm was being hidden); gold trim no longer takes a region from the plate it edges (the
Royal Guard's greaves). Chapels, gothic (chapel_themes.js): the vault over a plaza and the sanctum is pointed (a
two-centred profile, y = rise·(1−|u|)^0.58), its ribs tubes along that profile, clustered three-shaft columns with
capitals under each rib, the lunettes the same pointed shape; along the halls, tall lancet windows of the theme's stained
glass in a moulded trim frame with a sill (where no banner or wall-growth stands).

# V195 — gothic chapel exteriors; Cody's horse and Cody on the new models
village3.js: VILLAGE3.swap now puts the kit building INSIDE the merged one (mergeStatic returns the house's own group; its
old children are hidden), so whatever shows or hides it — a chapel's bound and cleansed forms, which world.js toggles — does
the same to the new one. Chapels (style 'chapel', both forms) get `gothic(o)`: a tall nave (3.0) between lower aisles
(1.8) with lean-to roofs; between the bays, buttresses with pinnacles and flying arches to the nave; a lancet of stained
glass in each aisle bay and one in the clerestory above it; a seven-sided apse at the east end with its own conical roof and
three lancets; the west front (+z, the door): a square tower with corner shafts and pinnacles, belfry lancets, an octagonal
slate spire and a gold cross, a pointed portal with moulded arches, a rose window. Stone from the kit's rubble texture
(taken to grey, tinted), slate roofs (P.slate; Stormgate's royal blue). Bound: dark stone 0x4e4a5a, dark slate, dim red
glass; cleansed: pale stone, coloured glass, gold. The interiors are as V194.
animals3.js: ANIM3.dress opt.rider — the rider is taken off the old horse, set in the new one's saddle and posed astride
each frame (K.animate 'ride', K.ride from the horse's speed). rogues.js cody(): his grey stallion dressed by ANIM3 with
Cody aboard, and Cody himself on the new body (BODY3.folk).
The animals: checked — ANIM3 has its 26 animals live round the Homestead in the test build; the grey figures on the roads
are the bounty demons, not sheep.


## V196 — Stormgate, the fortress capital

The capital is redrawn on the world map as a walled hill city in three tiers (generator: `tools/stormgate.py`, which
rewrites `WORLD_DATA` in `data/built/head.js` from the untouched backup `data/built/head.orig.js`, so it can be re-run).

- **Footprint**: outer curtain wall x 218–282, y 298–348 (was x 230–266, y 318–349). Harbour, quay and sea gate unchanged.
- **Lower town** (elev 1, y 332–347): sea-gate avenue, market square and fountain, Market Hall, Gilded Gate Inn, two rows
  of townhouses and cottages; a west gate and an east gate (x 218 / 282, y 333–334).
- **Middle terrace** (elev 2, y 299–331): cathedral (8×10) on its square with a green, ten guild houses, eight manor
  houses in walled gardens on the flanks; balustrade along y 331 with a broad stair (x 247–252) and two side stairs.
- **Upper bailey** (elev 3, x 237–263, y 299–315): inner wall with a gate stair (x 248–251), barracks, and Stormgate Keep
  (11×7) at the top. The keep still opens on the throne level.
- 35 buildings (was 6); each new house `sg_home2…30` has its own interior and its own resident. 18 townsfolk outdoors.
- **Roads**: the north road now turns west at y 284–285 and runs down outside the west wall (x 214–215) to the quay.
- **Tilting yard** moved 25 rows north (y 286–292) with all its `ty_*` decor; entries on the west and north sides. The
  lists level's exit follows it (`cities/luminar.js`).
- `engine/world.js`: Stormgate's raised-terrace region `SGB` starts 10 rows further north. Barrier dome enlarged.

## V197 — The biomes of Luminar

The realm is divided into broad countries with soft, wandering borders (generator: `tools/biomes.py`, which runs
`tools/stormgate.py` first and then works on `data/built/head.js`; re-runnable, seeded).

- `WORLD_DATA.bio` — a half-resolution biome map (base64, `bioW` wide): 0 meadow, 1 forest, 2 desert, 3 ash, 4 alpine,
  5 marsh, 6 coast, 7 highland, 8 scorched, 9 farmland. Grown from the towns plus wild anchors (`ANCH` in the tool),
  with noise-warped borders. `WORLD_DATA.bioAnchors` — the wild anchors, which also shape the rolling hills.
- `engine/world.js`: `bio(x,y)` / `lv.bio`; `desert()` and `ashland()` now read the biome map (the old rectangles remain
  only for the classic look); ground colour per biome, blurred across borders, whitening with height in the Frostfells,
  greying in the Iron Hills, paling on dune crests; trees by biome (cactus, palm by water, charred, snow pine, mere,
  birch/oak/pine mixes); snow on crags in alpine country; the far view and the place-name banner follow the biome
  (The Greenwood, The Dust Sea, The Ashlands, The Frostfells, The Fens, The Sea Meadows, The Iron Hills, The Burning
  Marches, The Vale).
- Tiles dressed to suit: 1,728 tree tiles cleared in desert/ash, 2,074 trees and 179 crags added in forest, highland,
  alpine and marsh, 922 flower tiles in meadow/farmland/coast. Nothing is placed within reach of a road, building,
  sign, villager or any coordinate named in the data, and a flood-fill check confirms no ground reachable before is
  cut off (792 new trees were removed again to guarantee it).
- The menu map and minimap (`data/systems.json` → `SYS.MAP.map`) are redrawn in biome colours, with the new Stormgate.
- Next stages (not in this version): grow the map and reshape the coastline; resize and re-plan the villages; catacomb
  entrances placed as town features with villager hints.

## V198 — The realm grown: one big island

The realm roughly doubles, from 370×420 to 760×830 tiles, and ends in a real coast all round (`tools/grow.py`, run by
`tools/biomes.py`; it runs `tools/stormgate.py` first, so `python3 tools/biomes.py` rebuilds the whole map from
`data/built/head.orig.js`; `data/pastimes.v2.json` and `data/systems.v2.json` are the V197 backups it reads).

- **New country** goes in along nine lines that cross no town, building, plateau or landmark: sea margins
  (60 west/north/east, 50 south) and three bands each way between the town columns (90 wide) and rows (100 high).
  Towns keep their streets; they stand further apart. The bands are grown as in V116 (meadow, woods, ridges, ponds,
  open valleys); roads and rivers that cross a line wander across its band; lakes do not run on; where two bands cross
  it is all new land.
- **The coast**: the old two-tile tree wall round the realm is gone; bays bitten into the land and headlands pushed out
  by large-scale noise measured from the open sea; beaches on low ground by the sea, a ring of shallows, islets
  offshore. Nothing near a building, sign, villager, road, quest spot, secret, plateau, shrine, tower or the pass is
  drowned, and any bay that would cut off something used is filled back in. Sea fishing spots are found anew along
  the whole coast.
- **Every coordinate moved**: WORLD_DATA, STRETCH (trek re-laid along its longer way, new control points where bands
  opened), FOREST_DATA, SIDEQUEST_DATA, DIALOGUE_DATA keys, pastimes.json, systems.json MAP.
- **Code**: STRETCH gains version-3 seams `[at (2D tiles), width, 3, at (V197 tiles)]`, so `SX/SY` move with them;
  new `RX/RY/RP` (kit.js) map V197 tiles for places written in V197's own tiles — wilds.js plateaus and shrines,
  landmarks.js towers, the Homestead gate, the tourney's exit. Saves migrate once on load (state.js `restretch`, now
  also moving the trade carts).
- **Fixed**: the Marshal of the Lists and Herald of the Melee were placed with the shift applied twice (off the map);
  they now stand at the tilting yard's west gate.
- Biomes regrown on the island (anchors moved and reaching 1.75× further, 13 new anchors for the new country);
  town hills reach 1.5× further; the far terrain is drawn at every 3rd tile; snow only on rocks and heights in cold
  country (bare rock elsewhere).
- Checked: every V197-reachable door, sign, villager, quest spot, secret, trade post, plateau, shrine and tower is
  still reachable (one pond fishing spot on the south coast was lost to the sea); an old save lands the player,
  crops, boat, wagon, trade carts and Homestead pieces in the right places.

## V198.1 — hotfix

- V198 moved the side quests' spots (SIDEQUEST_DATA `at`) as if they were map positions; they are places inside the catacomb levels. Restored (tools/grow.py no longer touches them).

## V199 — Hearthvale re-planned (the villages, 1 of 10)

`tools/villages.py` (run by biomes.py; it runs grow.py first) lays the villages out open and natural. Hearthvale first:
- **No fence** round it. From the trade road a lane climbs to a **village green** (fountain, great oak, market stall),
  and on up to the **chapel** in its fenced churchyard (tombstones, lanterns) at the head of the vale. Lanes wander west
  to the **sheep hill** and east over a **millstream** (from the pond in the north-east, under two plank bridges, into the
  river in the south) past the old watermill. Fields and a windmill to the south-west, an orchard in rows to the
  north-east, beehives, a coop, a well.
- 14 buildings (was 6): Tobias, Mira, Old Bram, the store and the inn keep their ids and interiors; eight new homes
  (`hv_home1…8`: Amos the shepherd, the weaver, Widow Ruth, the miller, the beekeeper, the carpenter, the farmer,
  Martha's bakehouse), each with its own resident. 11 villagers outdoors; the three who were here moved with their
  stories (DIALOGUE_DATA keys re-keyed).
- **The sheep hill**: a walled pasture with sheep, raised by `WORLD_DATA.hills` ([x,y,radius,height], world.js), and at
  its top the old **shepherds' tomb** — the catacombs' way in (`WORLD_DATA.cata[0]`; catacomb.js builds the entrance
  there instead of in the churchyard).
- **The barred chapel and the clues**: the chapel door no longer tells you the way in. Villagers hint (SIDEQUEST hints,
  Hearthvale 'out' stage) to ask Amos; three clue-givers (`villagers[].clue`) — Amos the Shepherd, Widow Ruth, Pip —
  tell of the flock facing the tomb door, chanting at night, singing under the hill. Hearing one sets `S.cataHeard[0]`,
  writes the journal, and turns the goal (goal.js) from "ask around the village" to "up to the shepherds' tomb", with the
  compass pointing there; the door then says so too. After the way is found they say other things.
- The demon zones that reached into the village start south of it; a cleansed village is guarded to its own radius
  (`WORLD_DATA.townR`). Biomes leave a planned village (`villageRects`) as it was laid out.

## V200 — Ironhold re-planned; Hearthvale's mill; woolly sheep (the villages, 2 of 10)

- **Sheep** (animals3.js): Quaternius's cube sheep replaced by one built in code — a fleece of soft clumps, dark face,
  drooping ears, woolly cap, slim legs, a tail — cel-shaded, with keyframed clips (Idle, Eating, Walk, Run) so ANIM3
  drives it like the others. Every sheep in the realm uses it.
- **Hearthvale's mill**: a building of its own (`hv_mill`, kit style, Mill-hand Toby inside) on the millstream with a
  turning **waterwheel** in a stone race (new decor `waterwheel`). The old box mill (landmarks.js) is retired; "🌾 The
  mill" now names Hearthvale's.
- **Fixed**: landmarks.js placed its seven roadside places (the drovers' camp, the oasis, the drowned chapel, the
  shepherd's hut, the waystone shrine, the spring) in V197's tiles; they now go through RX/RY.
- **Ironhold**, open and natural: the keep in a walled bailey on a rise (raised by `hills`), the chapel among the smiths'
  graves, a cobbled square round the anvil monument with braziers and a well, the Great Forge with slag heaps
  (new decor `slagheap`), ore carts (`minecart`) on old rails running east to the **Deepcut**, miners' and smiths' houses,
  the inn on the road south to the Forest of Disillusionment. 12 buildings (6 new: Collier Dov, Zillah and Enoch, the
  bellows-man, the armourer, the miners' row, Widow Shua); the old town's raised walled square is gone.
- **The Deepcut** (`WORLD_DATA.cata[1]`, `grate:true`): Ironhold's first mine, whose colliers broke through into the
  galleries where the smiths are buried; the Elders grated and blessed it. The adit now wears that grate — bent outward,
  from inside — torn boards, a cross, and a cold light far in. The knocking heard from it since the dark came is Brother
  Tubal, caged below (the catacomb's own story), keeping count of his days; the clue-givers (Old Dov the Collier,
  Keziah, Micah) say so afterwards. Ironhold's general hints point to Dov.
- Ironhold's dark dome and its blocking ring are redrawn round the whole town (east of the west road); the demon zones
  that sat inside it moved out. The keep contest marshals now stand either side of their keep's door (Ironhold and
  Hellgate), wherever it is. A planned way in faces its own way (catacomb.js), so its Descend prompt is at its mouth.

## V201 — Saltmere, the harbour town (the villages, 3 of 10)

After Oceanside harbour, as a beachfront town:
- **The harbour**: a basin behind two breakwaters (the lighthouse on the south one), three plank slips, the quay with the
  Fish Market, the Harbourmaster's House and a Chandlery. Your boat now moors in the basin between the slips.
- **The beach**: a long sand beach with a **surf break** (tile 21, `PT.surf` regenerated) either side of a long **pier**
  on pilings with rails out to a pier-head (`WORLD_DATA.piers`, dressed in luminar.js), lifeguard towers (new decor
  `lifeguard`), umbrellas, palms, a sandcastle. **The Strand** — a boardwalk from the quay to the east road — with the
  inn and the beach houses along it, every door to the sea. Behind: the chapel on its bluff (barred), a little square
  with a fountain. 15 buildings (was 5); 10 new homes (the Surf Shack, the Lifeguard's, Old Peter's, Rhoda and Jonah's,
  the Boatwright's, …). Saltmere is now walkable end to end.
- **The Gull Head and the Grotto** (`WORLD_DATA.cata[2]`): the headland west of the harbour; a channel from the open
  sea under a rock arch (catacomb.js, `arch`) into a grotto pool with a landing and the sea-stair. **Only a boat can reach
  it**: sail in, Dock at the landing (the boat stays moored in the grotto), Descend; come back up, Board, sail out.
  The fisherfolk rowed their dead in this way to the brothers (Old Ezra); a small bell rings in there at the turn of the
  tide (Fishwife Leah); Jonah rowed in after crabs and found the steps (Tobit) — Rhoda's side quest.
- **Harbourmaster Bart** (`villagers[].role:'harbour'`, sailing.js `world.boatHome`): if your boat is moored anywhere
  else — in the grotto when you came up through the chapel, say — the harbour lads row her round to the quay.
- The secret "lonely island" (a rectangle left over by the growing, ten tiles off the beach) is now a small island
  further out with its secret; sea fishing spots found again along the new shore; Saltmere's dome and ring redrawn
  round the whole town and the Gull Head.
- **Memory** (core.js): every level ever visited used to stay built for the whole session (≈5 MB and 200 geometries
  each); a run through all 172 levels exhausted the test browser. House and shop interiors are now kept only for the
  dozen most recently visited and rebuilt from the data on return (geometry held flat at ≈22k instead of climbing).
  The JS heap still creeps a little per level (references held outside the rooms) — to chase later. The smoke test now
  starts a fresh page every 90 levels.

## V202 — Thornwood, up in the trees
- **tools/villages.py** Thornwood section: rect 236..310 × 466..528. Five giant trees with plank decks (WD.treetops.decks: the Chapel Oak, the Lodge Tree, the Forester's Tree, the Trapper's Tree, the Burner's Tree), four rope bridges, three ladders. The chapel (barred), the Hunter's Lodge, the Forester's Hut and two new treehouses (tw_home3, tw_home4) stand on the decks (`b.deck`). On the ground: the road, the fire-ring, the Hollow Log Inn, the lumber yard (Woodcutter's Trade, saw-pit, timber stacks, chopping block). `WD.flats` keeps the floor level under the decks.
- **The Old Stones** (`WD.cata['3']`, 243,497): a ring of standing stones round a sunken stone well with a stair going down — Thornwood's way into the root-crypts (CFG[3].entrance `'circle'`). Clues: Old Esau, Sawyer Hannah, Benji (up in the Trapper's Tree).
- **engine/treetops.js** (new): the overlay. Up a tree, `world.ground` is the deck or the sagging bridge and `canMove` keeps you on the boards; below, the decks are overhead (they fade as you walk under them), trunks and stilts are solid. Ladders climb like the wilds' ladders. Bridges sway, more under your feet. Treehouse doors only answer from the deck; folk below/above are out of earshot. `GAME.S.atUp` restores you up a tree from a save; `doorStep` carries `up` back out of a treehouse.
- **world.js**: buildings with `deck` have no ground footprint, don't turn, aren't drawn by buildHouse; their door spots hide unless up; `lv.chapelLit`; `WD.flats`. **core.js**: auto doors honour `hide`. **decor.js**: sawpit, timber, chopblock.

## V203 — Dusthaven, the oasis caravan town
- **tools/villages.py** Dusthaven section: rect 246..318 × 236..300, a sand ground with a ragged natural edge (cacti round it). A spring pool ringed with date palms; the chapel (barred) on a low ridge with adobe houses stepping up to it (dh_home3..6 new); the market square with the **dry well** in its middle (`WD.cata['4']` 288,268) and the Caravan Bazaar on its east side; the bazaar street under striped awnings; homes south of it (dh_home7, dh_home8 new); the caravan yard by the south road with camels, a mule, wagons and tents. `WD.flats` keeps the town floor level. Clues: Miriam the Water-Carrier, Hosea the Caravan-Master, Little Nadab.
- **engine/decor.js**: `awning` (striped cloth on four poles over a stall of jars, rugs or spices) and `camel` (standing or kneeling, saddle-cloth).
- **engine/village3.js**: Dusthaven keeps its own flat-roofed adobe houses, bazaar and inn instead of the timber kit houses.

## V204 — Crystalpeak, the town on the mountain
- **tools/villages.py** Crystalpeak section: the mountain (box 418..540 × 176..302, `WD.cpBox` so the land climbs 3.4× as steep there; `WD.flats` so its ledges carry no swell): a warped peak north-west of the town in E bands of 2.55 each up to 15 (38 units), easing down to the sea and to the lake (the lake's dive spot stays reachable). The town on four terraces cut into its shoulder: the gate, the hot spring (tile 24) and the Warm Hearth inn; the lower and middle towns with houses cut into the rock (`b.cave`); the Mountain Cathedral (barred, bigger) and the Abbot's Quarters on the top terrace. `climb()` lays paths that step at most one ledge a tile, each step a pair of stairs: the stair-road through the town, the side stairs, and the Pilgrims' Trail switchbacking (one tile wide) to the summit cross (decor `summitCross`, Psalm 121 sign), with cairns and prayer flags. Three rock ladders between terraces (`WD.treetops.climbs`). East, a waterfall drops off a spur of rock into a pool — **the way down is the cave behind it** (`WD.cata['5']`, CFG[5].entrance `'falls'`). Clues: Pilgrim Silas, Hannah of the Warm Hearth, Little Jesse.
- **engine/catacomb.js**: the `'falls'` entrance (falling-water sheet with a scrolling texture, the stream at its lip, icicles, mist, the pool and its stepping-stones, the dark cave mouth, a cold blue light).
- **engine/treetops.js**: ground ladders (`climbs`, rock to rock, no "up" state), and cave houses: boulders heaped over the footprint to the cliff top, a dressed-stone front with an arched door, lit windows, a timber hood, a lantern, snow on the rock.
- **engine/world.js**: `WD.cpBox` overrides Crystalpeak's steep box; cave houses aren't drawn by buildHouse nor turned. **decor.js**: summitCross, cairn.

## V204.1 — Crystalpeak moved up the mountain (Machu Picchu)
- The town now stands on a level saddle **ten ledges up** (25.5 units), its plaza, the cathedral on a raised platform against the rock, and the cave houses in the rock wall behind; below it on every side narrow terraces step down the mountain (a ledge every two tiles), and a one-tile stair-road switchbacks up them from the foot of the south road. `WD.towns` Crystalpeak moved to the plaza (463,258).
- **Higher still**, on a ledge under the summit (13 ledges, 33 units): the hot spring and the Warm Hearth inn. Its overflow falls off the rock wall at the town's west end — the waterfall, with the cave behind it (`WD.cata['5']` 454,248). One more stair to the summit cross (15 ledges, 38 units).
- Trees cleared from the high ledges and the town; a rock ladder from the plaza to the ledge behind it.
- Test harness (scratchpad sm/tws/cps): forces every built chunk visible when the shot's camera differs from the game's, so wide shots no longer show the sea through culled ground.

## V204.2 — Crystalpeak's rough edges
- The farm terraces follow the hill (warped, wavering contours instead of rings) and are green turf (tile 18, which Crystalpeak's height-snow now leaves alone); the plaza too. Snow stays on the rock and the peak.
- Andean stone houses (`b.inca`, drawn in treetops.js): walls of fitted grey blocks in courses, trapezoid door under a lintel, trapezoid niches (lit at the front), stone gables, a steep thatch roof with bands and ridge — the Pilgrim's Supply, the Abbot's Quarters, the Terrace-Farmer's House and the Warm Hearth inn.

## V205 — Ashfield, rebuilding after the fire
- **tools/villages.py** Ashfield section: rect 446..512 × 462..524. The burnt quarter (north-west of a ragged line): ruined houses (decor `ruin`: blackened walls to jagged heights, a lone chimney, fallen beams, embers), charred trees, broken pillars, ember pits, the scorched chapel (barred) and its churchyard at its edge; and by the old cooper's ruin the **ash-buried cellar door** (`WD.cata['6']` 459,492, the existing clear-the-ash mechanic). The new town to the south-east: a cobbled square with a new well and stalls, fresh-timber houses (af_home3 Carpenter, af_home4 Bellfounder, af_home5 Glazier new), a house going up (`frame`, `scaffold`), lumber, the saw-pit. South of the road the ash fields ploughed and sown, green coming up in the furrows. Clues: Widow Hagar (the horn under the ash), Builder Jabez (snow won't lie there), Little Abijah (a warm door handle).
- **engine/world.js**: `WD.turf` — hand-painted turf runs [y,x0,x1,colour,hard] on the biome ground colours: soft (blurred) for the burnt quarter's ash, hard for the furrows.
- **engine/decor.js**: ruin, frame, scaffold.

## V206 — Ashfield's ruins in detail; Shadowmere, the marsh town on stilts
- **decor.js `ruin`** rebuilt: rubble-stone walls in courses broken off at ragged heights, sooted toward the top; a door and windows with charred lintels; the chimney standing over its hearth; the roof fallen in (rafters leaning from the wall-head, a ridge beam, scorched boards); rubble at the wall feet, an ash floor; embers that flicker.
- **tools/villages.py** Shadowmere section: rect 640..724 × 462..516. A mere of black water in the middle of the town, reeds at its edges; boardwalks (planks) north–south to the south road and two runs east–west; houses on stilts over the water (`b.stilts`: a plank deck on posts under each) with their doors on the boardwalks (sh_home3 Eel-Fisher, sh_home4 Reed-Cutter, sh_home5 Lamplighter new); on the dry rise to the north the barred chapel and **the Knights' Hall** (sh_hall, keep, Old Sir Bevan inside). Lanterns, mist, dead trees, punts tied up. East, a jetty out into the open water — and on an islet past it **the knights' tomb** (`WD.cata['8']`, the existing barrow: its door opens to a bell). Clues: Watchman Gideon (the bell on the isle), Widow Esther (a light walking round the tomb), Little Joel. `WD.towns` Shadowmere moved to (669,483).
- **The ferry** (`WD.ferries`, engine/treetops.js): Asa the Ferryman stands on his punt at the jetty; talk to him and he poles you across (the punt glides along its path, he works the pole, you ride in the bow; the ground under you is the punt's deck and you can't step off mid-way), and waits at the islet's landing to bring you back. Coming out of the tomb, or loading a save on the isle, finds him on that side. `GAME.S.ferried` remembers you've been across (his first words differ).

## V207 — Hellgate: the old kingdom's great city
- Hellgate is rebuilt as the ruined capital of the old kingdom, built against the mountain over the northern sea (tools/villages.py HELLGATE; centre 658,50). Six great circles plus the citadel; each circle is a level street two ledges above the last, behind a wall whose top is a walkable wall-walk (battlements on the outer edge). The land inside WD.hgBox climbs as steeply as Crystalpeak (world.js `HGB` joins `inCP`), and the walls aren't snow-whitened.
- The road climbs to the Great Gate (south). The next gates alternate east and west, so the way up goes round the whole city, and the citadel is entered from the west. Stairs climb onto every wall-walk at four places round each circle.
- The prow runs down the middle: a tower on each wall, with a stone bridge from the wall above down to the tower over the street (treetops.js stone bridges). You walk under it in the street and over it along the walls; the towers have stairs down to their wall-walk on both sides.
- Homes and shops are cut into the foot of each wall: 73 ruined fronts plus three lived-in cave houses (The Last Hostel, The Old Armoury, The Gatewarden's House). A clear lane is kept round the middle of every street so rubble never cuts a circle in two; the generator checks that the keep door and the ossuary can be reached (`hgBFS`).
- The citadel holds Abaddon's Throne (FINALE door) and the Desecrated Cathedral (barred), beside the white tree's dead stump.
- Catacomb way in: the pilgrims' ossuary just inside the Great Gate (`WD.cata['9']`, needs the crook). Clues: Pilgrim Ephraim, Pilgrim Huldah, Little Micah. Catacomb CFG[9] text updated.
- The old monk's cave mouth moves to (606,72), west of the walls (`WD.monkCave`, luminar hollow check). The trek's last samples end before the gate; the town marker is at (658,100).
- Tested: a 566-step walk from the road to the keep door passes canMove at every step; all 5 stone bridges walk from wall to tower, with the street passable underneath; the clues set heard; the ossuary hooks open to Descend; the cathedral is barred. Not tested: a full catacomb run from the ossuary.

## V208 — mountain cities as mountains; the painted art style, second pass (a test, off by default)
- Crystalpeak: only the saddle town, its three green terraces, the stair-road, the spring ledge and the summit are walkable ground; every other ledge of the cone is now mountainside (unwalked ground with a level → the engine's one-skin massif of rock, scree, alpine turf and snow). tools/villages.py `_core/_keep`. Route from the foot to the summit, plaza, spring and falls checked by BFS.
- Crystalpeak's drops (world.js groundMesh, inCP and not Hellgate): natural rock faces — leaning out to a scree foot, cracked and bulging, streaked, the ledge's turf hanging over the lip — instead of banded rows. The shader's stone courses now only show on truly vertical faces (kit.js `up<0.1`).
- Hellgate: the mountain behind the city rises in ridges to a snow-capped summit (AH rises with depth into the rock, world.js `inHG`); its walls are plain masonry again; near land is drawn 34 tiles further out round Hellgate on the higher graphics tiers so the whole city is seen from its gate (`VIEWX`). Far-country colours for both mountains updated.
- Art style "painted" v2 (engine/style.js; ☰ → System → 🎨 Art style, or ?art=painted): cel bands, a world-space watercolour wash and brush strokes on every lit surface (`vArtW`), blue-violet shade and warm light, heaped sun-lit clouds on the sky dome (the older cloud cards hidden), grass blades that take the ground's own green, grow on lawns and flowers too, and pale wind-waves running over them. LOOK2's own trees are kept. Classic stays the default until the look is approved.
- Screenshot harness note: with a detached camera the FAR-country mesh shows through near chunks (it is cut away round the player only) — hide it (art.py does).

## V209 — the painted look is the default
- engine/style.js: `painted` unless classic is chosen (☰ → System → 🎨 Art style). Smoke run in painted: clean.

## V210 — clean-up: smoother mountainside, no stray rocks on stairs, Hellgate way-finding
- world.js: mountainside skin runs in slopes (ledge banding 0.75→0.22, vertex jitter halved); crags only deep in the rock and fewer; cliff-foot boulders never on roads, beside stairs, or in Hellgate; rock faces do not lean over a stair or path.
- villages.py Hellgate: wall stairs moved to 9 tiles either side of the middle tower; a sign by each explains the straight way up (wall stair → middle tower → bridges tower to tower to the citadel) and which way the next gate lies.
- To do: feet sinking into the ground (asked for later); town clean-up passes in story order; lawn green in painted mode.

## V211 — feet on the ground
- body3.js: the fitted body is lifted ~0.05 (pelvis anchor +0.106 in rig units) — the fit aimed the feet at the ball-of-foot bone, which is inside the boot, so the soles stood 0.05 under every floor. Measured lowest sole vertex standing: -0.047 → 0.000.
- world.js ground(): on a stair tile you stand on the step itself (same step count as city.js stairBoxes), not on a ramp through the treads.
- core.js: the knight follows the ground 3× faster (48 up / 24 down, was 16/10), so climbing he no longer trails under it.
- Not measured: soles mid-stride while walking (the headless test could not drive the walk cycle).

## V212 — gentler weather
- engine/weather.js: fog from every weather starts much further out (e.g. sand near 3→14, far 32→70; snow 8/52→22/95) and tints the world and sky less (0.75→0.5, 0.6→0.35); the sun dims about 40% less; about half as many snowflakes, sand grains and ash flakes, smaller and fainter; rain thinner and lighter; lightning half as bright.

## V213 — movement pass 1: bow and climbing
- combat.js: with a bow he no longer lunges like a swordsman — he turns to the nearest mark within 9 and stands; the shot is a real arrow (arrowMesh: shaft, head, three feathers, pale streak) flying a shallow arc, nose rising then dropping, spinning.
- knight.js climb pose: hand over hand, opposite knee driving, body rising on each pull, looking up.
- Not verified in motion: the headless harness could not be slowed (a virtual clock via performance.now/rAF did not slow the engine) — stills only. Mount/dismount (riding.js transit, V184) unchanged so far.
- Lyre design agreed (not built): four-note chords on buttons, played in any order; bumpers/keys shift the key up or down; free play; songs learned through challenges or composed; no powers; Sir Josh gives it in Ironhold — it was your father’s.

## V214 — the Lyre, first playable (brief stages 1–2)
- New engine/lyre.js (built first so its key listener precedes the game’s; nothing else rewritten): plucked-string voice on AUDIO2D’s graph (audio-clock scheduled, hush() stops everything), four chord slots of four notes (I IV V vi → Ⓨ Ⓧ Ⓑ Ⓐ / keys 1–4), played in any order; LB/RB or Q/E move the whole harmony a semitone (−6..+6); RT/Space strums again; eight open strings (Z X C V B N M , / ✚); 🎵 button or L takes it out, Start/L/Esc/✕ puts it away. Standing still while it is out (ENGINE.hold … lyre); swing/guard cannot fire.
- pad.js: one line hands the buttons to LYRE.pad while it is out. knight.js: pose mode lyre. build.py: lyre.js first.
- Tested headless: chords name correctly in C and after transposing, keys do not reach the game, no walking while out, walking again after, no errors. NOT verified: the sound itself by ear (no audio in the test browser), the playing pose and lyre model on screen, a real controller.
- Not yet built: songwriter grid and songbook (restfulKnight.lyre.v1), bards, lyre looks and moods, the gift scene (Sir Joshua, Ironhold — it was your father’s). For now the lyre is simply in your pack.

## V215 — a real lyre voice, Zak’s two clips, the flag of Luminar
- lyre.js: the voice is now a Karplus–Strong plucked string (built once per pitch) through a small wooden body (two resonances, top rolled off); chords voiced open (root, fifth, octave, third above) in the lyre’s range and rolled like a harp; a re-plucked string stops its old ring; at most 28 voices; a repeat strum goes back up the strings. While out it plays Zak’s clip where the animation library has loaded, the hand-set pose where it has not.
- engine/anim_extra.js (new, before rig.js): Mixamo “Guitar Playing” → clip lyre (whole, loops, 7.5 s) and “Shooting Arrow” → clip shoot (2.05–4.5 s: raise, draw, loose), baked onto the UAL rig by scratch bake.py (three r128 FBXLoader; each bone’s turn from Mixamo’s T-pose applied to the game rig, which is also T-posed) and added to ANIM_UAL.clips at load. The lyre clip is a wide rock-guitar stance turned side-on.
- combat.js: a bow shot lasts 0.95 s and the arrow leaves at 0.78 of it, with the clip’s loose. knight.js: lyre overlay; shoot overlay weight 0.95.
- engine/arms.js (new): the flag of Luminar after Zak’s shield patch — crown and cross, wheel, thorns, three drops, ΧΡΙCΤΟC ΒΑCΙΛΕΥC on an arc (first-century hand: capitals, lunate sigma) — one canvas per town in its colours; on banner2/sf_banner, ty_flag/regatta, the Stormgate keep banners and each town’s donjon flag (TWALL[k].key). The King named is Christ.
- Seen: flag sheet for all towns; a Shadowmere banner in the world; bow pose; lyre clip plays. Not heard: the new voice (no audio in the test browser).

## V216 — the songwriter and the songbook (lyre brief stage 3)
- New engine/lyrebook.js (second in the build, after lyre.js): 16-step grid — four chord rows (one chord a step) and eight string rows; title, key, tempo 60–160, four moods (cozy folk 84, adventure 112, sacred 66, playful folk 126 with swing), play/stop, loop, save, clear (confirm). Songbook: play, edit, favourite, copy, export to a .lyre.json file (and the clipboard), import (file ≤200 KB, every field checked and clamped, markup stripped, never executed), delete (confirm).
- Playback queues steps 0.25 s ahead on AudioContext.currentTime through LYRE.chordAt/noteAt; stop() hushes at once; a stalled page resumes from now.
- Storage: localStorage restfulKnight.lyre.v1 = {v:1, songs, bards} — the game’s save is not touched. LYREBOOK.teach/bard/forget are ready for the bards.
- lyre.js: 📖 Songs on the prompt, View on the pad; API chordAt/noteAt/slotName/keyName/ctx. pad.js: #lyreBook counts as a panel (stick moves, Ⓐ presses, Ⓑ → Esc → back).
- Tested headless: compose, title cleaned, save, copy, favourite, Esc closes the book and leaves the lyre out, game keys do not leak, hostile stored data is cleaned or dropped after reload. The headless audio clock runs ~16× real time, so playback timing and the moving playhead were NOT observed — check by ear.
- Next: an inn bard (teach a song / ask to hear one, remembers it), then Sir Joshua’s gift scene in Ironhold; lyre looks; melody polish.

## V217 — the inn bards, and the lyre as your grandfather’s gift
- The lyre is given by your grandfather Tobias in Hearthvale when his lessons end (cities/luminar.js gift(): it was your father’s; 1 Samuel 16 in his own words; sets S.lyreGift and S.lyre). LYRE has() = S.lyre or the tutorial done, so a knight already on the road has it; the 🎵 button and L are hidden before that. (Supersedes the earlier plan of Sir Joshua in Ironhold.)
- Bards: every inn’s existing bard (rooms.js bard prop; roomlife.js “The bard” spot) now opens LYREBOOK.bardMenu: sing a hymn (as before) · ask to hear one of the songs he has been taught · teach a song from your book · ask him to forget one · enough for now. He knows only what he was taught at that inn (db.bards[level id], in restfulKnight.lyre.v1). perform(): plays on the lyre’s strings, the bard swaying in time; then on through his repertoire with a 5 s rest while you stay; stops at once on leaving the room, on stop, or on forget.
- Fixed in test: bard ids contain colons (in:inn:0) and were dropped on reload by the id check.
- Tested headless: gift scene sets the flags and Tobias then talks normally; bard menu without a lyre is hymn only; teach → hear → performing; stop offered while playing; repertoire survives reload. Not observed: the performance in time or the sway (audio clock runs fast headless).

## V218 — exploration, first slice: two hidden places in the Forest of Disillusionment
- engine/forest.js patches the hand-drawn map at load (D.hand.nooks) and adds tiles 119 mossy log · 120 gap · 121 rock stack · 122 scripture stone · 123 resting stone · 124 keepsake chest.
  · The Mossy Span (branch east of the upper trail at row 24): a 3-wide ravine with a moss-green fallen log across it, to a sunlit glade.
  · The Stepping Rocks (branch east of the lower glade at row 129): a gorge with two rock stacks, three one-tile gaps; a gap can only be crossed in the air (ok2: airH>0.04; only the centre probe counts), and a missed jump puts you back where you last stood, unhurt.
  · Each glade: a standing stone with a verse (Psalm 23:2–3; Psalm 119:105), a mossy stone to rest on (full strength; points to the lyre), a chest (gold and a keepsake), flowers and a shaft of light. State in S.forestNooks; journal entries. Pale worn stones mark each way in off the trail; pale worn rims mark the jumps.
- Every drop in the forest (ravines too) is now a real drop: no floor laid over it (gridLevel noFloor), dark far below, rock faces under each lip.
- Tested headless: the span walks end to end and is blocked off the log; the gaps block on foot; the stone, chest and flags work. NOT tested: the jumps in motion (jump air time 0.58 s; at the slowest walking pace that clears about 1.2 tiles against a 1-tile gap — tight; say if it needs widening), the rest spot, the Stepping Rocks by eye.
- Agreed direction: this style of exploration (log and beam balancing, gaps to jump, painted marks; rewards: quiet places, chests and keepsakes, scripture stones), Ghibli × Breath of the Wild art; ledge shimmy and vine climbing were not chosen for the first slice.

## V219 — the stepping rocks can be made
- A full run-up jump only just cleared a one-tile gap (driven test: launched at 55.72, came down at 56.6, inside the gap, and was sent back). Now if you come down in a gap facing a standing tile within 0.75, you catch its rim and pull up onto it (hold 0.35 s); only a jump the wrong way or from too far sends you back. Driven test: first gap crossed onto the rocks, second jump launched (the headless frame rate ran the clock out there).

## V220 — the forest grows an undergrowth (painted look)
- forest.js: grass blades (ART.BLADE with the overworld wind, ART.grassMat — now exported by style.js) over every clearing, 7 a tile at the trees’ feet, 5 near them, 2 on the open trail; ferns (a hand-built 7-frond mesh) at the trail edges; moss cushions; small white flowers in the open; up to 40 soft additive light shafts where the trail opens. The floor no longer checkers: gridLevel soft drifts its colour in broad patches. Classic look unchanged.
- Seen: three shots (upper trail with a demon, the pond glade); reads much lusher. Not measured: frame rate on a phone (~13k extra instances in one draw for the grass).

## V221 — mount and dismount polish
- riding.js transit: mount lasts 1.5 s (was 1.15): the steed comes up (0–0.5), he crouches and leans toward it (0.4–0.64), springs with the jump clip on his arms and a puff of dust where he left the ground (0.64–1.22), lands in the saddle with a second puff, and the saddle gives a little under him (1.22–1.5). Dismount lasts 0.2 s longer: he lands with the landing clip, a puff of dust, bent knees, then straightens. puff(): nine soft motes that spread and fade in 0.65 s.
- Filmed: in the air over the steed, seated, and down beside it; the crouch and the dust are too quick for the test camera to catch.

## V222 — hidden islets across the realm
- tools/villages.py WILDWAYS: six small islands made into true islets (every shallow within 4 turned to deep water), each given one crossing at its shortest straight run of water: a mossy log (a treetops stone bridge with log:1, drawn by wildways.js; treetops skips its stone drawing) or stepping stones (tile 25, the bank’s level) with one-tile gaps. Each holds a standing stone (its own verse), a mossy seat and an old chest (gold and a keepsake). Generator prints that each is cut off on foot: the Reed Isle (log), the Heron Stones (1 stone), the Willow Islet (1 stone), the Drowned Garden (log), the Lonely Skerry (log), the Far Islet (2 stones). Verses: Isaiah 43:2, Matthew 11:28, Lamentations 3:22–23, Psalm 121:1–2, Isaiah 40:31, Psalm 62:1–2.
- New engine/wildways.js (after treetops.js; attached in luminar after TREETOPS): logs, stones with pale rims, the gap rule (a gap tile only in the air; mid-jump you keep the stones’ height; short and facing dry footing → catch the rim and pull up; else back to the last dry footing with a splash), nooks with spots, flowers and a light shaft. State S.wildNooks; journal entries.
- Tested headless: the Reed log walks bank to isle (heights 0.54→0.23→0.65), stepping off its side is blocked, the Heron gap cannot be waded, stone and chest work. Not driven: the jumps themselves out in the world. Harness note: screenshots must prime the chunks (L.prime) or the FAR mesh shows land as blue water.

## V223 — the brothers’ crossing in every catacomb
- engine/catacomb.js carveNook(): when a catacomb is attached, its first level gets a side chamber cut into solid rock (a 17×7 block, margin included, all rock; breached from plain floor): one floor tile, a three-tile timber beam (“+”) over the drop, a pillar, a gap (“^”), a pillar, a gap, and a 5×5 cell. The rows either side over the drop are chasm. All ten catacombs got one (D._nook).
- build(): “+” and “^” are drawn as drop with no floor; the beam is a timber plank; the pillars stand on stone columns; pale lips by each gap. ok(): “^” only in the air. Landing in a gap facing floor → catch the lip; otherwise back to the beam’s head, unhurt. The cell: a verse cut in the wall with a candle (NOOKV by town — Psalm 23:4, Psalm 27:1, Deuteronomy 33:27, Isaiah 40:29, Psalm 4:8, John 1:5, 2 Corinthians 12:9, 1 Corinthians 15:55, Ecclesiastes 3:11, Revelation 21:5), a stone bench (rest), a chest (gold, a brother’s prayer beads). State GAME.S.cata[t].nook.
- Existing puzzles untouched (rock only). Tested headless in Hearthvale’s: room to beam to first pillar clear, off the beam blocked, the gap blocked on foot, verse, chest; seen in two shots. Not driven: the jumps.

## V224 — draw and aim for bows; the lyre for older saves
- engine/combat.js: a bow is now hold-to-draw, release-to-loose (Swing / J / left click / pad X). While drawing, the knight turns to the nearest foe within 9 tiles, a faint aim line grows on the ground, and you walk at 30% speed. The minimum draw is 0.32s; a full draw takes 0.85s. Draw strength (taken at the moment you let go) sets the arrow's speed, range and damage (×0.7 → ×1.3).
- engine/knight.js: K._bow overlay holds the 'shoot' clip at full draw (u up to 0.7) while drawing, then plays the release (0.72 → 1).
- engine/lyre.js, engine/lyrebook.js: the lyre is owned unless a brand-new knight is still in Tobias's first lessons. Saves from before the tutorial record existed now show 🎵.
- Note: Space is Jump; strike/draw is J (rebindable in ☰ System → Keyboard Controls).

## V225 — the tall woods
- engine/world.js: overworld forests are walkable. Giants stand on a loose, jittered lattice (about one per 2×2 of forest, scale 1.7–2.7). New tall shapes: oakT (umbrella crown on a long bole with reaching boughs), pineT (lowest tier clears your head) and birchT. The floor between them has ferns and the odd bush. A lone tree or short row (hedges, village oaks) keeps one per tile, grown a little. Only trunks block (lv.trunkAt, r about 0.1×scale).
- The wood's gentle rise is also walkable. Relief forest within 4 tiles of open ground and under 2.9 high (FWB) gets ground() from the relief skin (reliefV0, bilinear), and a slope rule applies on forest floor (up ≤ 1.0 per unit; step down anywhere). Deep wooded ranges stay hills. About 91% of forest tiles are now walkable.
- lv.WK and lv.walkTile use FWK (forest included), so riders and demons can enter too. Drawing still uses WK. camBlock lets the camera sit under the canopy (forest tile top+0.3).
- Canopy fade (canopyFade, the tree material's shader): anything of a tree between the camera and the knight dissolves in a dither. A narrow tube at his shoulders widens toward the lens, and leaves within about 2.5 of the camera fade too, the way BotW handles it. Shadows are untouched.
- engine/forest.js: gridLevel o.tall. The Forest of Disillusionment (tall 2.1) has oaks most of all (70%), 2.1× taller with crowns grown 1.45–1.85× wide over the trail (randomly turned), and firs tall and narrow. The same canopy fade applies, with the camera pitch lowered to 0.44.
- Not touched: portal worlds (opt.land), the mountainside firs, Eldan's Glade and other tree-walled levels.

## V226 — lag and freezes, the bow in hand, clear forest trails
- engine/world.js — memory: each overworld chunk's dressing (buildings, decor, signs, ships) is now let go once you're well away (more than VIEWX+26 tiles; up to 4 per frame) and built again when you come near (dressChunk / undressChunk; lv.prime does the same).
  - Before, every chunk ever visited kept its buildings: about 5.8MB of geometry a chunk, roughly 190MB for the 33 round the start, growing without limit as you travelled. That's the browser freezing and crashing.
  - Measured on a 10-stop tour across 307 chunks: about 30 stay dressed and the heap holds at about 540–640MB (before: rising with every new area).
  - Dressing animations run from ch.anims, and only while the chunk is shown, so a rebuilt chunk never doubles them. Chapel lit/dark, ship bobbing and decor all moved there. Door hinges are cleared with the chunk, and chimney smoke sources are deduplicated.
- Measured, not changed: the tall woods (V225) draw fewer triangles than before (1.6–1.75M vs 1.9–1.95M at the same forest spots). The remaining startup heap is mostly the 147 villagers (about 98MB, each a full rig) plus the terrain of every chunk seen.
- engine/knight.js — the bow:
  - Drawing a bow counts as busy arms (K._bow), so the bow comes off the back.
  - It's held in the LEFT fist, as the archer's clip holds it (drawNow: AL.hand, rotation π/2,0,0, found by testing the 24 orientations).
  - The shield is hidden while the bow is in hand and comes back when it's stowed.
  - stow() and fishing also release from the left hand.
- engine/forest.js — the Forest of Disillusionment uses the tall shapes (oakT/pineT): slim trunks on their own tiles, crowns high over the trail. The widened old oaks' root flares had spilled into the paths.

## V227 — a real bow draw; smoother running
- engine/knight.js — the bow:
  - The archer's clip now drives both arms (K._rArm on ov 'shoot'). Before, only the left arm followed it and the right stayed in the sword pose, which read as pointing a pistol.
  - Measured through the clip: the right hand reaches the cheek about 20% in and full draw runs from about 55–75%, so the draw holds at 62% and the loose plays 76% → 100%.
  - A real string: two lengths from the tips to a nock that follows the right hand (clamped to 0.78 of the bow's size). On release it snaps home with a damped shiver (0.6 s).
  - An arrow is nocked on the string while drawing.
  - bowAim(): the bow stands upright in the left fist in world space, its belly along the line from the drawing hand to the bow hand, canted 0.18. The clip doesn't set the wrist, so no fixed angle in the hand worked.
  - K._bowU is a test hook that holds the clip at one moment.
- engine/world.js — smoother running:
  - cullFar(): every 20 updates, anything set straight into the overworld scene (not into a chunk) that is further than the drawn land (VIEWX+30) goes onto layer 5, which neither the camera nor the sun's shadow renders. It comes back when near. .visible is left alone, so the story's showing and hiding still works. Things laid out from the origin, unculled objects (sky, far country) and the knight are skipped.
  - At the start town, meshes the renderer considers outside the chunks dropped from about 7,000 (227 groups, median 421 tiles away; 45 demons; all 147 villagers) to about 880.
  - Re-dressing a chunk (its houses) is limited to one per build step, so riding into a town no longer builds two towns' worth in one frame.

## V228 — folk built only when near
- engine/people.js: addPerson(…,{lazy:true}) makes the figure an empty stand-in (folkHolder) that keeps position, facing and .visible. folkWake() builds the real figure (about 90–100 pieces on a full rig) and carries over anything the game hung on the stand-in, like a quest's ❗. folkSleep() swaps the stand-in back, keeps those extras and disposes the figure's geometry and skeleton.
- engine/world.js: every 8 updates, lazy folk within 48 tiles are woken (2 a pass) and those beyond 72 put to sleep. lv.prime wakes those within 40 of where you arrive.
- Lazy: the overworld villagers (world.js), the side-quest givers (sidequests.js) and Old Shepherd Abner (landmarks.js). Still built at once (rarely far, or used as models elsewhere): the tournament's Herald and Marshal, Asa the Ferryman, Reuben, the crypt guard.
- Measured at the start: folk meshes about 5,400 → about 1,960; startup heap about 570MB → about 475MB. Tested: a giver far away sleeps with his ❗ kept, wakes on return with it, and can be talked to either way.

## V229 — installable: a web app for Chromebooks/phones, a Windows app
- pwa/ (copied to the site root by build.py and the ship):
  - manifest.webmanifest: fullscreen, landscape, the shield-and-cross icon (self-made) at 192/512, plus maskable and apple-touch versions.
  - sw.js, the offline worker: the page is fetched network-first and kept for offline. three.js, models, music and icons go stale-while-revalidate into one cache ('lk-assets') that outlives updates, so a new version never re-downloads the 80MB of models. Google Fonts are kept too.
- engine/shell.html: manifest, theme-color and icons; registers sw.js only when served over http(s) and not on localhost (?sw=1 forces it for tests).
- Tested: after one online visit, a reload with the network cut loads the game (title, three.js, all 24 cast models).
- desktop/ is the Windows app (Electron 33):
  - The game is served from inside the app on a private app:// address (protocol.handle), so models and music load as on the web, and saves live in the app's own storage.
  - GPU blocklist ignored, GPU rasterization, no background throttling, 4GB JS heap. F11 or Alt+Enter for full screen, F5 to reload; no menu bar.
  - package.json uses electron-builder for an NSIS installer and a portable .exe.
  - Tested here on Linux under a virtual display: app://game/index.html loads the title screen with all models.
- .github/workflows/desktop.yml ("Desktop build"): on windows-latest, gathers index.html, three.min.js, models, music and icons into src/desktop/game and builds both .exe files as a run artifact. A desktop-v* tag also makes a Release with the tag's version.

## V230 — the living woods
- **Forest floor** (world.js `floorDress`): between the giants of the tall woods, ferns (≈50% of floor tiles, swaying in the wind), moss cushions, toadstool clusters, the odd fallen mossy log (never beside a trunk), and under the thickest canopy faint shafts of sunlight that fade out as the sun goes down. All instanced per chunk, deterministic, rolled back on margin tiles like the rest.
- **Wildlife** (new engine/woodlife.js): deer and stags (rigged ANIM3 models), rabbits, red foxes and little flocks of birds spawn 10–22 tiles off in the woods and are let go beyond 35. They graze and wander between the trunks and bolt when you come close (sooner on horseback); birds fly up through the canopy and away. Fewer by night.
- **Small finds**: 24 fixed sites deep in the woods, ≥40 tiles apart — scripture stones (verses of trees and rest, XP), keepsake chests (a keepsake, gold, XP, journal) and ruined shrines (kneel: full heal). Built only within 45 tiles. State `S.woodFinds`.
- **The Hermit's Glade**: the walled-off meadow by the southern sea (~371,754) — ruined hermitage with ivy, fallen beam, gable cross, the hermit's lettered wall (Psalm 23), bench (rest: heal), and his chest (150 gold, once); overgrown garden; a still pool with lily pads under a little waterfall (drink: heal); an ancient oak; a calm herd of deer and stags; butterflies. Walls, pool, rocks and oak block the walk. First visit: toast, XP, journal. State `S.glade`.
- lv.tileAt / lv.fdens exposed for modules.

## V231 — the bow, cleaner
- engine/combat.js: the line on the ground is gone; two ways to aim, both with a crosshair (one DOM reticle, #bowRet):
  - **Lock-on (default)**: drawing settles a reticle on the foe you face (or your lock-on target — F / RB / R3; flick to switch). Its ring closes as the draw fills and turns gold at full draw; grey when the mark is beyond this draw's reach. Off-screen marks wait at the screen's edge. No foe: it floats ahead.
  - **Over the shoulder**: hold Guard (right mouse / LT / LB / Shift; the touch button reads "Aim" with a bow) — the camera eases over his right shoulder, zooms ~18%, a centre crosshair; mouse / look stick aims; a foe under the crosshair turns it red and the arrow keeps to him. No shield or parry while a bow is in hand. Walk at 55% while aiming, 30% while drawing.
  - Reach: tap shot ~12 tiles, full draw ~25 (was 9). Arrows fly 18–30 tiles/s, curve after their mark (≤0.14 rad a frame, given up past ~63°), and step twice a frame so a fast arrow can't skip through a foe. Lock-on reaches 25 with a bow (12 otherwise).
- engine/core.js: COMBAT.aimCam(cam,dt) after the follow camera.
- Tested headless: lock-on shot hits a foe at 18 tiles; shoulder-aimed shot hits at ~15; crosshair red over a foe; no page errors. Not tested: real mouse/stick feel, phones.

## V232 — the shield on his back; two-handed weapons guard with the weapon
- engine/knight.js: with a bow, a greatsword (heavy: greatsword, Gideon's sword) or the warhammer, the shield rides high on his back (shBack on the torso, face out, point down, over the cape), as on Zak's back-view sheet: a weapon put away goes behind it, hilt over the right shoulder, the point out below on the left. The shield is 20% wider everywhere (sh.scale.x). One-handed swords, the staff, the Holy Blade and fists keep it on the forearm. shieldHome() moves it as the weapon changes; the hero's shield-facing and the guard's shield moves are skipped while it's on his back. The bow no longer hides the shield.
- Two-handed guard: Guard with a heavy weapon or the hammer holds it up across the body in both hands (K._hbP pose, eased with the guard) instead of raising the shield. It still blocks and parries as before (combat unchanged: only a bow disables the guard).
- Seen in stills: back (bow and greatsword over the shield), the guard with greatsword and hammer, the shield back on the arm with a one-handed sword. Not seen in motion.
- Heavy swing: Zak's Mixamo "Heavy Weapon Swing" (2.2–3.5 s: raised and brought down over the head) baked onto the rig (engine/anim_extra.js clip 'heavy'; scratch fbx/bake.mjs, three r128 FBXLoader in node, each bone's world turn from Mixamo's T-pose applied after lining the rig's bones up with Mixamo's). Greatswords, Gideon's sword and the warhammer play it whole (both arms and the body; the hand-keyed cut is skipped), its strike at 0.42 with the hit (combat lands heavy blows at 0.43). K._swU: test hook to hold a blow at one moment.

## V233 — the arms of Luminar on the shield; the smith paints it
- New engine/heraldry.js (HERALD, built before knight.js): Zak's shield artwork (the tree and its roots, the wheel, the crown of thorns, the three drops, the crown and cross; navy and gold) as a heater shield cut to the artwork's own outline (96-point trace), a little curved, gilt edge and back, two leather straps. The artwork is kept as colour masks (scratch herald/gen.py: R the charge, G the border, R+G the white of the cross, B 255 the drops, B 128 the black edge, A inside) so any tinctures can be painted at run time (one cached CanvasTexture per colour set).
- engine/knight.js: every knight's old kite (and the sculpt's kite) is put away for it (sh children hidden, b3hid); liveries and gear looks no longer change the shield. The hero's colours follow GAME.S.shieldCol each frame (HERALD.paint, a no-op unless they change). The back-slung shield turns upright (in-plane turn 0). The shield is the artwork's width (0.56; sh.scale back to 1).
- The smith at Ironhold's Great Forge (ih_forge, cities/luminar.js) now opens "your shield": a live preview, ten tinctures (Azure, Sky, Gules, Vert, Purpure, Sable, Argent, Or, Silver, Copper) for the field, the arms, the border and the drops, "Luminar's own colours", and Paint it for 30 gold (S.shieldCol); "See his wares" goes on to the shop.
- engine/body3.js: toonify skips meshes marked userData.keepMat (the painted face keeps its texture).
- Seen: Luminar's colours and a red/argent/silver set on his back; the shield on the arm; the smith's sheet (green field, 30 gold taken).

## V234 — the great helm and the armoury, sharpened
- engine/knight.js, the hero's helm (Zak's sheet): the sculpt's rounder helm (head parts helm/visor/gold) is put away for a faceted great helm built in code — a skin with a keel down the face, the eye-slit across it and the breath-slit down the keel cut dark (the T), a gold brow band arched over the slit and sweeping toward the ears, a gold crest band in two halves riding the keel from the brow over the crown to a gilt plume-socket, a gilt rivet at each ear. It takes the livery's/gear's helm colour (M.helm). Placed after the procedural/sculpted split so the sculpted hero gets it.
- The weapons (setWeapon): swords and the Holy Blade are forged blades — hexagonal section with bevelled edges tapering to a point, a fuller on each face, a langet over the ricasso, quillons swept toward the blade with diamond finials, leather-bound grips, wheel pommels; the rusty sword pitted and notched; the Holy Blade's glow takes the blade's own shape. The warhammer: an eight-sided banded head with a flared face, back and top spikes, iron langets and a bound grip. Aiden's staff is a shepherd's crook (hook, bound grip, brass bands, iron ferrule). Bows: staves taper from grip to horn-capped tips, a wrapped grip and arrow rest. The crossbow gets a butt, a bolt groove and a stirrup; the throwing axe a bearded head. Same lengths and holds as before.
- Seen: helm front and side; all thirteen weapons laid out (scratch wshow.py).

## V235 — heavy weapons in both hands; the cape under the shield; shots you can follow
- data/systems.json: Gideon's Sword of the Spirit is a heavy weapon (EQUIP type 'heavy'), as it is drawn — it now fights like the Greatsword (heavy swing timing, the overhead clip). Checked the rest: Greatsword and War Hammer heavy; Rusty/Short/Iron sword, Holy Avenger and Shepherd's Staff light; Tide Gauntlets heavy fists; Throwing Axes and Crossbow heavy ranged.
- engine/knight.js: a two-handed weapon in hand is held in both hands — a ready stance (K._rdP, eased in with K._rk) whenever it's out and not swinging, guarding or charging; the guard pose as V232; it still goes across the back when put away. 
- The cape and the back-slung shield: the shield sits a little further out (z −0.32) and, while it's on the back, the cape is pinned under it (capeP turn held to ≤0.08, its bend ×0.4, its kick ±0.02) — it no longer flies out through the shield; below the shield it still moves.
- engine/combat.js: each ranged weapon throws its own shot — arrows (bows), a short heavy bolt (crossbow, +15% power), a throwing axe tumbling end over end (slower, +25% power), a sling stone — all drawn larger (scale ≥0.8) with a pale streak behind; an arrow, bolt or axe that hits stays in the foe a moment (~0.7 s).
- Test hooks: K._capeX / K._capeB hold the cape's swing and bend.
- Seen: the ready stance front and side; the cape flaring under the shield from above and behind; all four shots land (foe hp falls), an axe caught mid-flight.

## V236 — two hands on the hilt, the bow at the ready, shafts that stay where they strike
- knight.js `twoHand(w)`: two-bone IK solves the left arm onto the grip (`K._2hO` 0.12 below the right fist, elbow pole `K._2hPole`), the left fist turned as the right. Runs last in the frame (after clips, stance, foot IK) whenever a heavy/hammer weapon is out in the right hand (not spin/charge/draw/dash/sit/ride/climb/fish); blended by `K._2h`.
- knight.js bow carry: a drawn bow at rest (not shooting) is held upright at the ready in the left hand — pose `K._bwP` [-0.25,0.1,0.18,-1.2,1.2,0], blended by `K._bwR`. It used to hang off the fist tip-down.
- setWeapon while drawn now re-homes the weapon (`drawNow`), so a bow switched in goes to the left hand, not the right.
- Cape pin fix: the V235 kick clamp ran before the kick was set; it now runs after.
- combat.js: projectiles lodge. A hit sticks in the foe ~5 s (300 ticks), at a random height on the side it struck, and follows him; if he falls it drops beside him. A miss comes down and sticks in the ground ~7 s (arrows/bolts nose-down, the axe head-down, stones lie). A wall hit sticks in the wall. Shrinks away over the last 20 ticks; capped at 40 lodged at once.

## V237 — free aim in three dimensions, shafts in the trees, first person
- combat.js: projectiles fly in 3D (`s.y`, `s.vy`, drop `PG`=0.003 tiles/frame²). Over-the-shoulder aim (holding Aim, or drawing with no foe locked) looses straight down the crosshair — `aimPoint()` marches the camera ray to the first solid, ground or foe — up or down, compensated for the drop at that distance; no homing. A tap-fire at a locked foe still homes, now in height too. Spent shafts fall harder and land.
- `projSolid(x,z,y)`: tall-wood trunks (`lv.trunkAt`, radius + 0.1, up to 2.1×scale), then the level's `camBlock` (walls, houses, rocks, tile trees), else `!walk` below 2.6. A shaft lodges in a wall or trunk where it struck, nose at its flight angle, with a short quiver (8 s). Ground hits keep the flight's angle. Foe hits lodge at the height they struck. Test hook `COMBAT._aimPoint`.
- aimCam: the shoulder look follows the camera's pitch (`aimPitch`), so you can aim high or low. ENGINE gains `pitch` and `yaw` setters.
- First person (☰ System → View → Camera), saved in `klk3d_fp`, switches live. core.js: the eye at the head pivot (`K._head`, hidden in first person with the plume), the look's rise from pitch (`fpElev`), FOV +30%, he faces where you look; steps back to third person when riding, seated, in a cutscene or a minigame. knight.js first-person carry poses: one-handed `K._fpR`/`K._fpL` (blade up on the right, shield on the left), two-handed `K._fpH` (left hand by the V236 IK), bow `K._bwPF`. aimCam only zooms in first person.
- shell.html: the start-up error box ignores errors that aren't the game's: browser-injected scripts (Brave's wallet `window.ethereum…`), extensions, and empty cross-origin "Script error." A friend's Brave on iPhone showed one.

## V238 — first person in the saddle, a wider look, shots that follow the aim, a clean two-handed ready
- combat.js `loose()`: the free-aim check is read before the draw is cleared (it used to be read after, so a plain draw-and-release always flew flat). Free aim = shoulder aim, or any draw with no foe locked, or first person; those shots go down the crosshair (`aimPoint`), up or down.
- core.js first person: now also while riding or driving (the steed's neck and the reins before you; he doesn't turn to face your look in the saddle). The eye sits further back (`_fpZ` -0.2) and FOV +45%, so more of hands and weapon show.
- knight.js first-person carry poses raised into view: one-handed `_fpR` [-1.55,0.35,-0.2,-0.6,1.3] and `_fpL` [-1.5,-0.5,0.3,-1.0,0]; two-handed `_fpH` [-1.85,0.75,-0.2,-0.35,0.8] (both fists up on the hilt); bow `_bwPF` [-1.5,0.45,0.15,-0.5,1.2,0].
- knight.js `solveArm()`: shared two-bone arm IK. The third-person two-handed ready, `readyTwo()`, places the right fist before the belly (`_2hT` [-0.04,0.05,0.32], torso frame) and turns the blade up and forward (`_2hD`); the left fist follows it with `twoHand()`. It replaces the hand-keyed `_rdP` angles when not guarding.

## V239 — the bow and crossbow seen in first person, the shield held up like a shield
- core.js first person: the eye is set back along the LOOK (not along the head), so a bow-draw that turns his head and shoulders aside no longer swings the camera behind his pauldron.
- knight.js `fpArcher(w,xb)`: in first person, drawing a bow (or aiming / guarding with a bow or crossbow) places both arms by IK in his own frame, from his eye (`K._eyeK`). The left fist goes out before you with the bow upright, canted 0.35 (`_fpBL` [0.1,-0.12,0.62], `_fpCant`). The right fist is drawn to the cheek (`_fpBR` [-0.08,-0.16,0.04]). The crossbow is held level with the stock forward (`_fpBL` [0,-0.1,0.5], `_fpBR` [-0.03,-0.16,0.2]). The weapon is turned via its own world frame (`wpnG`): +y forward, +z up. `K._wid` holds the weapon id.
- knight.js `holdShield(w)`: with a one-handed weapon out (not guarding, swinging or busy), the left forearm comes across his front by IK and the shield mount (`shM`) is turned to face forward. Third person: hand `_shT` [0.03,0.08,0.3], turned outward `_shY` 0.5, top tipped back `_shTl` 0.12 (like Link with the Hylian Shield). First person: `_shTF` [0.18,0.28,0.32], `_shYF` 0.25, big in the lower left (like Skyrim). The mount returns to (0,π/2,0) when released.

## V240 — the armour, piece by piece (engine/armor.js)
- Zak's armour sheet is rebuilt as separate low-poly meshes on the knight's own joints, worn by default. The slots: helm, plume, cowl, tabard (navy over plate, gold side seams and scalloped hem, the Jerusalem cross, gilt strap bosses), belt (gilt buckle, slung second belt, two pouches), skirt (dagged centre/side/back panels with gold edges, on the skirt hinges `K._skF`/`K._skB`), pauldrons (faceted dome, two lames, gold rims, a boss), arms (rerebrace, couter, banded vambrace with a point), gauntlets (flared cuff, back plate, finger lames on the glove), legs (cuisse, pointed poleyn, keeled greave with leather behind), sabatons (lames, ankle band, strap, sole).
- Each piece is sized when it's built from the bounds of the part it covers on the same joint, so it fits his proportions and moves with every clip. The character, rig, animations and movement are untouched.
- API: `ARMOR.set(K,slot,on)`, `ARMOR.wear(K,slot,id)`, `ARMOR.worn(K)`, `ARMOR.covered(K,slot)`. Add a new piece with `ARMOR.PIECES[slot][id]={name,build(ctx)}`. Wearing a piece hides what it covers (`userData.armorHid`); taking it off shows that again.
- What each slot hides: the sculpt's parts by joint and material, the body's plate shells by region (body3 now tags `userData.b3reg`, and `b3trim` on gold edges), the V234 helm. The old rerebrace steel stays beneath the pauldrons; only its gold edge goes.
- Materials are the knight's own (`K.M`, which now carries `goldD`, `mail` and `scarf`), cel-shaded through `BODY3.toonify` (now exported), so liveries recolour them.
- Wardrobe: ☰ System → 🛡 Armour lists every piece, on or off, saved in `GAME.S.armorOff`. A watcher re-applies it on load.

## V241 — the skill trees' armour sets (engine/armor_sets.js)
- Three new sets register into `ARMOR.PIECES` next to the Templar one. They change shape only; liveries still paint them.
  - **Striker:** a sallet with a fin and swept tail; short swept crest; scarf with streaming tails; crossed harness with a gilt medallion; belt with a dagger; short split skirts; spiked spaulders; slim vambraces with spiked couters; knuckle spikes; spiked poleyns; pointed sabatons.
  - **Guardian:** a flat-topped great helm with a gold cross on its face and breaths cut in a cross; heraldic fan crest; steel gorget; steel breastplate with plackart and raised cross; plaqued war belt; plate tassets over a short skirt; huge three-lame pauldrons with haute-pieces; heavy banded vambraces; bell-cuff gauntlets; laminated cuisses and closed greaves; broad four-lame sabatons.
  - **Psalmist:** a deep hood (face in shadow, two soft lights for eyes) under a gold circlet with a cross; hood-tail; hood-collar cape; robe with a gold-edged stole; cord belt with tassels, a sash and a satchel; long robe skirt split before; cloth mantles with cross-pins; wide sleeves with gilt cuffs; leather gloves with a cross; bound leg-wraps; soft boots with turned cuffs and gilt toes.
- Earned piece by piece: tree tier → slot is gauntlets 0, sabatons 1, belt 2, arms 3, legs 4, skirt 5, pauldrons 6, cowl 7, tabard 8, helm and plume 9 (the ultimate). Earned pieces are kept in `GAME.S.armorEarned`, so a respec doesn't take them back. A toast announces each new piece.
- Wardrobe (☰ System → Armour): tapping a slot cycles through the pieces earned for it, then off. Saved in `GAME.S.armorPick` and `armorOff`. `ARMOR.options`, `pick`, `earned` and `apply` handle it.

## V242 — plain clothes beneath: a hooded traveller, not the old harness
- Each slot has a `base` piece (set "Plain") in armor_sets.js. A slot with its armour off now wears it, instead of showing the old sculpted plate:
  - **Hood:** plain cloth, face in shadow, two dim lights for eyes. It shares the Psalmist hood's shape (`hood(ctx,{mat,eyes,circlet})`).
  - **Upper body:** the hood's collar; a tunic in the livery's colour with a laced throat; the tunic's skirt split at the sides; soft tunic shoulders; linen sleeves.
  - **Belt, hands and legs:** a plain belt with a pouch; leather wrist wraps; breeches; plain calf boots.
- Wardrobe: each slot cycles through the earned sets, then Plain (which replaces "off"). Old saves' `armorOff` slots now wear Plain. `ARMOR.pick` returns 'base' for them.
- The skirt slot also hides the sculpt's mail skirt (it hung outside the slimmer skirts and darkened them).

## V243 — the beasts in the harness: fox, bear, dove
- **Striker (fox):**
  - Helm: two slanted eye-slits; a sharper snout keel; two tall pointed ear-fins with gold leading edges (replacing the single crest fin).
  - Crest: a bushy fox-brush with a white tip.
  - Spaulders: three swept blades over each shoulder.
  - Gauntlets: cuffs drawn to a point up the forearm (the knuckle spikes moved to the Guardian as claws).
  - Skirt: cut into sharper points.
- **Guardian (bear):**
  - Bearskin: a broad shaggy roll over the pauldrons' tops (`K._furR`), with a fur cape down the back outside the cloak and a ragged hem; the bear's head worn at the nape; two gorget lames under it.
  - Gauntlets: three curved claws over the knuckles and a spike on the back of the hand.
- **Psalmist (dove):**
  - Hood: smooth-shaded (`hood({smooth})`), the brow drawn to a soft beak-point.
  - Tail-feathers: five feathers down the back with a gold quill.
  - Wing-mantle: three rows of laid feathers over a smooth mantle, the lowest row gilt.
  - Robe: its hem scalloped like a wing's edge.

## V244 — the bearskin over the shoulders (after Zak's Valhalla references)
- The Guardian cowl's fur now drapes over the pauldrons. Each shoulder gets a shaggy pelt built on the arm's own joint (sized `_furS` 1.5× the shoulder's envelope), so it rides over whatever pauldrons are worn and moves with the arm.
- A thick fur collar joins the two pelts at the neck. The bear's head (snout, nose, ears, eyes) now sits on the left shoulder.
- The fur cloak down the back is longer (about 0.76 down) and wider, with a ragged tufted hem, outside the cloth cloak.

## V245 — one inventory with the knight in it; armour of the ten towns; soft cloth; a clean bearskin
- Gear tab (menu.js), after Zak's Valhalla inventory reference: the knight himself in the middle, turning (drag to turn). Strength tiles on the left (weapon, shield, helm, breastplate, legs: the stat gear), Look tiles on the right (the 11 armour slots). Tap a tile to list what can go there. Stat totals sit under the knight. The separate Armour tab and the System wardrobe are gone. On a narrow screen the knight is on top and the tiles below in two columns.
- `ARMOR.preview`: the game's renderer draws the knight alone (world hidden, fog thinned, his helm shown even in first person) from a turntable camera into a 260×340 target, copied to the tab's canvas at about 22 fps.
- Armour of the ten towns (engine/armor_town.js), one set per town, released to Ironhold's Great Forge when that town's chapel is cleansed (`S.chapels > town`):

| Set | Town | Built on, and added touches |
|---|---|---|
| Hearthward | Hearthvale | wool and leather, a wheat-sheaf |
| Ironforged | Ironhold | dark iron and bronze, rivets, crossed hammers |
| Tidecaller | Saltmere | sea-green steel, scallop-shell pauldrons, scales |
| Thornwarden | Thornwood | leaf mantles, thorned vambraces |
| Sandstrider | Dusthaven | dune-coloured robes, the face wrapped |
| Crystalborn | Crystalpeak | pale steel with glowing crystal shards |
| Emberforged | Ashfield | blackened plate, ember trim, horns |
| Tempest | Stormgate | bright steel, a winged helm, the bolt |
| Shade | Shadowmere | dark robes, tatters, a violet light in the hood |
| Archangel | Hellgate | white and gold, a halo, folded wings |

  - Each set reuses the existing patterns, recoloured with its own materials (`K.M` overridden per set) and given its motifs.
  - Prices run 40–150 a piece (helm and tabard dearest), about 900 for a full set, scaled up a little for the farther towns.
  - The smith's sheet has "⛨ Armour of the ten towns", which opens the Gear tab in shop mode: tap a piece to try it on (worn until the menu closes), and buy to keep it (`S.armorOwned`).
- Soft cloth (`ARMOR.tick`, called each frame after the knight animates): skirts, robes and the fur cloak (`userData.soft`, plus everything on the skirt hinges) are pushed vertex by vertex out of a capsule on each thigh and shin. The shoulder pelts are pushed out of a sphere round the head. Untouched vertices return to their rest shape.
- The bearskin, cleaned: smooth shaded pelts (no flat facets) with soft rounded locks at the hems instead of spiky cones, a smooth bear's head on the left shoulder, and a smooth fur cloak with long locks at its hem.

## V246 — pelts of many beasts, no cloth cape, the shield made sturdier
- `furCowl(ctx,o)` (armor_sets.js) is the bearskin's pattern made general: a collar, a pelt over each shoulder (on the arm joint, over any pauldrons), the beast's head on the left shoulder (`head()`: bear, wolf, fox, lion, stag with antlers, ram with curled horns, raven with beak), and a hide cloak of any length. Options: a mane, feathered locks, spots, a tail.
- Eight pelts sold in every village shop under "🐾 Furs & pelts" (services.js). That opens the Gear screen in pelt mode to try them on and buy; owned pelts are kept in `S.armorOwned[id+'.cowl']` (`ARMOR.buyPelt`):

| Pelt | Price |
|---|---|
| Wolf | 90 |
| Snow-bear | 140 |
| Fox stole with tail | 80 |
| Lion's mane | 150 |
| Stag hide | 110 |
| Ram fleece | 85 |
| Raven mantle | 120 |
| Brown bearskin | 120 |

- The Guardian bearskin now uses the same builder.
- The hero's built-in cloth cape is gone for good (`capeP` hidden every frame in `ARMOR.tick`). It clipped through the fur cloaks and the saddle.
- Shield: its meshes are never frustum-culled, and its painted face is double-sided. In tests (each armour set, swapping weapons, guard, menu, first person, riding) its visibility flags never dropped, so the reported disappearance is not yet pinned down.

## V247 — test: clothes an artist made, skinned to the knight's own skeleton (engine/outfit3.js)
- Quaternius's "Modular Character Outfits – Fantasy" (Standard, CC0; Zak's download). The male Ranger parts (body, arms, legs, buckled boots, hood, pauldron) and Peasant parts (body, arms, legs, feet) are in models/look3/outfits/, colour texture only, cut to 1024 px JPG (2.6 MB). Licence: models/look3/LICENSE-modular-character-outfits-fantasy.txt.
- They are built for the Universal Base Characters' 65-bone skeleton, which BODY3 already puts under the hero. Each part is rebound to the hero's own bones (`F.B[name]`) with its own inverse bind matrices, so it moves with every clip and the rig-driven motion, bending like a real garment.
- While a test outfit is worn, the code harness, plate shells and sculpt pieces are hidden, but the weapon, sheath, back slot and shield stay. The body is cut to what the clothes leave bare (head and hands, painted skin; `F.idx0` now keeps the full index in body3.hero), and the eyes and brows are shown.
- ☰ System → "🧪 Test look" cycles off → Ranger → Peasant (saved in `klk3d_outfit3`, applied live). It needs the model files, so it works in the hosted game, not the artifact preview.
- Free edition: only Ranger and Peasant (no knight). The full kit (12 outfits) is the paid Source edition.

## V248 — the Templar harness skinned to the skeleton; the Ranger let out to the hero's build (outfit3.js, still a test)
- `OUTFIT3.skinArmor(K)`: the worn code-built pieces become skinned garments on the BODY3 skeleton. Covered: tabard, cowl, belt, skirt, pauldrons, arms, legs, sabatons; the helm, crest and gauntlets stay rigid on their pivots.
  - For each vertex, the up-to-6 nearest body points (posed and skinned now) are found, limited to the regions that piece may follow (`ALLOW`); a leg piece or a skirt's side only takes from its own leg.
  - Their bone weights are blended by nearness, keeping the top 4.
  - The vertex's bind-pose position is found by undoing that blended skin matrix, so it stands exactly where the rigid piece stood and bends with the body from then on.
  - Skirts are carried mostly by the pelvis (85% at the centre; at the sides 62% at the waist, easing toward the thigh at the hem).
  - A vertex with no near point falls back to wider regions, then to the pelvis: an unweighted vertex collapses to the origin, which first showed as black spikes.
  - It re-fits when the wardrobe changes a piece (the slot signature). It takes about 3 s, so it's a test only.
- `fitTo(F,geo)`: the Quaternius outfits (made for a lean body) are let out to the hero's broad Superhero body. In the shared bind space, each garment point inside or within 1.2 cm of the body is pushed out along the body's normal (spatial-hash nearest), the push is smoothed over the garment's edges in 4 passes that never let a point fall back inside, and the result is cached.
- ☰ System → Test look now cycles: off → your armour skinned → Ranger → Peasant.

## V249 — armoured boots, not shin guards (Templar legs)
- The greave is now closed: steel all round (it was a front shell with leather behind), from the knee pivot down past the ankle. Its axis bends from the knee to the ankle's centre so the foot of it sits over the sabaton, where it flares onto the instep.
- Gold on the greave: a keel before, a hinge-seam behind, bands at its top and foot, rivets at the ankle. It bulges behind for the calf (`K._gvB` 0.02), so the Superhero body's calf no longer pokes through.
- The sabaton's leather ankle strap is now a steel collar under the greave's flare.
- The cuisse wraps further round the thigh (±2.4 rad, was ±1.55), with only a narrow leather strip behind.
- The body under the armour (BODY3 "mail", the backs of the knees and other gaps) is painted a mid steel-grey 0x4c535e instead of near-black, so gaps read as mail rather than holes.

## V250 — athletic, body-fitted Templar legs
- New `bodyRings()` in armor.js samples the skinned hero's own thigh/calf vertices (pivot-local), bins them into height × angle rings, and the plate is built around that shape instead of a straight tube.
- Cuisse: wraps the real thigh (+ a front keel), leather strip behind.
- Greave: follows the calf — swell behind (`K._calf`, default 0.028), shin line in front, drawn in to a slim ankle, then flares onto the instep; axis bends toward the foot.
- Steel ankle cuff with two gold bands; ankle rivets moved onto it.
- `K._legFit=false` falls back to the V249 closed boots.

## V251 — the left arm and shield no longer vanish
- Zak's report (laptop, Chrome, short sword, Peasant test look): all of a sudden the left arm — sleeve, hand — and the shield on it were gone, drawn or not, and stayed gone. Everything that vanished hangs from the left-arm pivots, so the likely cause is a broken number (NaN) in the arm's turn, which the arm's springs and pose blends then carried from frame to frame for good. Not reproduced headless.
- knight.js, end of `K.animate`: every limb pivot (AL, AR, L, R) is checked each frame — a non-finite turn or position is set back to rest, an unnormalised turn renormalised, a zero/NaN scale reset; the arm springs and the pose blends (`_sr`, `_2h`, `_fpw`, `_fpA`, `_bwR`, `_rk`, `_g`, `shTurn`, `armOut`) are cleared if broken. Tested: NaN injected into the left arm recovers in a frame.
- The first time it fires for the hero it writes `[KLK] limb reset after a bad number:` with the limb and what he was doing to the browser console (F12), to find the root cause.

## V252 — plain clothes from the artist's kit; the Ranger's hood, up or down
- With a slot's armour off (☰ → Gear → Look → "Plain"), the hero now wears Quaternius's Peasant clothes instead of the code-built plain pieces: **tabard → shirt and belt** (Male_Peasant_Body), **arms → sleeves and bracers** (Male_Peasant_Arms), **legs → trousers** (Male_Peasant_Legs), **sabatons → boots** (Male_Peasant_Feet). Cowl, belt, skirt, pauldrons and gauntlets wear nothing when plain (bare hands). The superhero build is kept: each garment is skinned to his own bones and let out to his body (`fitTo`).
- **The helm slot's plain piece is the Ranger's hood**, dyed from green to the Peasant's brown (`dyed()`, greens only, a canvas copy of the texture).
  - All plain: **hood up, face in shadow**. A cool dark (0x121118) is laid over the face, deepest under the brow, with two faint eye-lights (`K._glint`, on the Head bone).
  - Any armour worn: **hood down** by default, folded back onto the shoulders (`hoodDown()`: crown folded about the back of the neck, `OUTFIT3.HD` y0 1.58, z0 -0.06, 2.8 rad, carried by the upper spine, pushed out over the back but not the head). Up again at will: the face is then only shaded.
  - ☰ → Gear → Look → Great Helm (when Plain) → "Hood up / Hood down" toggles it, remembered separately for the plain look (`S.hoodPlain`, default up) and with armour (`S.hoodArm`, default down).
- The body is cut away under whatever plain garments are worn (chest/belly, upper arm/forearm, pelvis/thigh/calf, foot/boot) and painted skin at the face (hood) and hands (bare). The hood hides in first person; the Gear preview shows it.
- engine/outfit3.js (`baseReady`, `bsync` every 250 ms, `garment`, `hoodDown`, `pushOut`, `dyed`, `paintBase`, `glints`, `hoodToggle`); armor_sets.js `reg0` builds an empty marker group when the garments are ready (`userData.garmentSlot`) and the old code-built clothes otherwise (artifact, classic look); plain piece names updated. Peasant is no longer in System → Test look (off / your armour skinned / Ranger).

## V253 — every armour set fitted to the body
- The code-built pieces were sized from the old sculpted knight and stood far off the BODY3 body (the helm twice the head's width, pauldrons 2.5× the arm).
- armor.js `fitGroups()` runs after every piece is built, for every set (Templar, the three skill-tree sets, the ten town sets, pelts):
  - It measures the body under the piece: the skinned points of that joint's regions, in the piece's joint frame, within the piece's height.
  - The piece is drawn in round the limb's axis to the body's width plus a margin (`FIT`: helm 0.022, pauldrons 0.016 over 1.2× the arm, tabard 0.02, belt 0.024, arms 0.014, gauntlets 0.012, legs 0.012, sabatons 0.014).
  - Helm and pauldrons shrink whole (about the head's middle, the pauldron's top); the rest only in girth. Never enlarged, never below half.
  - The crest follows the helm (`K._helmFit`); changing the helm re-seats it.
  - `K._armFit=false` turns fitting off; each group records `userData.fitS`.
- Typical factors: Templar helm 0.68, tabard 0.79, belt 0.67, pauldrons 0.64, sabatons 0.76; V250 legs already fitted (1.0).

## V254 — each piece seated on the body, not just shrunk
Zak: "sized down, but doesn't sit on the body like real armor". armor.js now fits each piece by its kind, for every set:
- **Tubes: the ring fit** (`conform`, `CONF`) for the tabard/breastplate (gap 0.012), belt (0.045, over the tabard), and rerebraces/vambraces (0.012).
  - Round the piece's joint, ring by ring, it measures the body's outer surface (`bodyRings`) and the piece's inner face (30th-percentile radius per bin).
  - Every point moves along its ray so the inner face lies the gap over the body.
  - Keels, ridges, gilt bands, rivets and hems keep their relief. Past the body's ends the piece keeps its own shape, set in by its nearest ring.
  - Pieces are drawn in freely, but let out by at most 0.012.
  - The legs were already built this way (V250).
- **Domes and ends: size, centre, settle** (`SETTLE`) for the helm, pauldrons, gauntlets and sabatons.
  - Sized whole as in V253; the helm and gauntlets are centred on the head or hand.
  - Over each patch of body they cover, the underside's height above the body's top is measured, and the piece moves up or down until the closest is the gap: helm 0.016, pauldrons 0.012, gauntlets/sabatons 0.006.
  - The crest follows the helm's size and its move.
- The torso's body regions now include 'thigh' (on this body the hips are labelled thigh). Without it the belt was fitted to the crotch.
- Skirts and the cowl keep the V253 girth scale.
- Test hooks: `K._conform=false`, `K._settle=false`, `K._fitGap={slot:gap}`, `K._armFit=false` (none); `userData.fitS` says what was done.

## V255 — fitting fixes from Zak's play-test photos
- **Helm low, head out the back and top.** Domes and ends (helm, pauldrons, gauntlets, sabatons) are now sized to *enclose* the part: the larger of the width and depth ratios, not their average. They're then settled by their **roof**: over each patch of body they cover, the piece's highest point must clear the body's top by the gap. Before, any low point counted. Helm now 0.76, raised to clear the crown.
- **Feet through the boots.** Sabatons enclose the foot (0.86), are centred on the foot (not the calf) and settle against the foot alone.
- **Pauldrons low and forward.** Centred front-to-back over the top of the upper arm (`SETTLE.pauldrons.z`) and settled by their roof over the shoulder.
- **Grey "undershirt" over the shoulders and biceps.** That was BODY3's upper-arm plate shell, left showing once the pauldrons were fitted. The Templar rerebrace now runs up under the pauldron (-0.235 → -0.012, with a second gold band), and the arms slot hides the whole upper-arm shell.
- **Vambraces off the arm.** Arm gap 0.012 → 0.007.
- **The blue bib on the chest.** That was the Templar cowl, never fitted. The cowl is now ring-fitted to the torso (gap 0.03, over the tabard). Cowl groups on the arms (pelts' shoulder pieces) are left to the girth scale.
- Ring-fit groups that can't be fitted now fall back to the girth scale one by one, not all or nothing.

## V256 — the Templar cleaned up: cuirass under the tabard, clean arm plates, the Hood slot, skirts that flow
Zak's answers: breastplate *under* the tabard; pelts become hoods; with a helm the player chooses hood up or down; skirts "flow like cloth".
- **Cuirass under the tabard** (armor.js `T.tabard`; the old one is `T.tabard0`, used without the body).
  - Breastplate and backplate as one shell slid over the head, made from the torso's own rings (`bodyRings`, smoothed so it reads as plate).
  - High at the throat (front 0.595, back 0.615), cut away under the arms (0.47), flared at the foot (0.2), a keel down the breast.
  - Gilt edges at throat, armholes and foot; leather side straps with gilt buckles.
  - The reference's navy scarf rolls round the throat.
  - Over it the tabard: front and back navy panels (±0.78 rad) hanging past the hips, gold edges, scalloped hems, the Jerusalem cross on the breast. Steel shows at the shoulders and sides.
- **Clean arm plates** (`T.arms`; old `T.arms0`). The body's arm doesn't run down the joint's axis, so `limbFrame()` finds each segment's own axis from the body's points (main direction outward from the joint).
  - Rerebrace and vambrace are closed plates a hair over the arm (gap 0.009 / 0.008), made from rings measured square to that axis. They have gold ends, a gold band, a point on the vambrace, and the couter cupped on the elbow.
- **The cowl is now the Hood slot** (`NAMES.cowl` 'Hood').
  - The plain hood (Ranger's, brown) moved here from the helm slot; the helm's plain piece is now a bare head.
  - The Templar's hood is the same hood dyed navy (`dyed(tex,tint)`, tints brown/navy/crimson/ash/moss/sand).
  - A cloth hood can't go up over a helm: it stays down, and the menu says so.
  - Hood down over armour sits further out (`:over`, gap 0.055) so it shows above the plate.
  - Every pelt is a hood too (`furCowl` → `hoodParts`). Up: a fur hood over his head, made from the head's rings, with the beast's head on its crown and the face left open. Over a helm it's cut larger; changing the helm re-cuts it. Down: the beast's head on his shoulder as before.
  - ☰ → Gear → Hood → "Hood up / Hood down" works for cloth and pelts, remembered separately for plain clothes (`hoodPlain`) and with armour (`hoodArm`). `ARMOR.hoodSync` keeps pelts in step each frame.
- **Plain clothes:** the Peasant sleeves end at the elbow, so the forearm is no longer cut away; it's painted skin under the bracer. The deep hood shadow is darker and even (0x0b0b10).
- **Cloth** (`cloth()` in `ARMOR.tick`). Skirts, robes and fur cloaks are simulated per vertex (Verlet):
  - Each point is held toward where it would hang, firmly at the belt (0.95 per 60th s) and loosely at the hem (0.12), with momentum (damping 0.9), a little gravity, and kept out of the leg capsules.
  - It never strays more than 0.16·(0.15+h) from its place, and snaps back if far off (teleports).
  - Weights are by height down the whole piece, so gilt edges move with their cloth. `K._cloth=false` turns it off.

## V257 — the beast hoods, after Zak's references (Hunt: Showdown's wolf, the grizzly)
- A pelt's hood (up) is the beast's own head worn over his:
  - Its skull is the hood's crown, scaled to his head (wider when over a helm).
  - Its brow and snout jut out over his forehead like a visor, his face open below.
  - Bear, wolf, lion and fox show the upper jaw's teeth (two canines, three incisors) over his brow.
  - The pelt falls from the hood down both sides of his face and the back to his shoulders, widening, with a ragged foot of locks.
- Replaces V256's fur cap with a small head on top. Hood down is unchanged (the beast's head on his shoulder).
- Smoke note: V256's run showed one error, at the shop interior (`Cannot read properties of null (reading 'trim')`), in code not touched here. It did not recur on the V257 run (0 errors), so it's treated as flaky; watch for it.

## V258 — pelts lie over the pauldrons
- armor.js `drape()`: whenever the pelt (Hood slot) or the pauldrons change (`set`), every part of the pelt (the shoulder skins, the collar, the hood's fall, the cloak) is set out over the pauldrons he's wearing.
  - `envelope()` measures each worn pauldron's outer surface round its middle: the farthest point in each direction, 8 × 16 bins.
  - Only small holes are filled, so there's no false shell below the rim.
  - The bins are smoothed twice and read with bilinear blending, so the fur lies in a curve, not steps.
  - A pelt point inside the surface plus a gap (0.016 world) moves out along its ray onto it.
  - The fur's underside (faces whose normal points inward) stays a fur's thickness (0.007) inside its top, so the two layers don't z-fight.
- Each pass starts from the pelt's own shape and normals (`drape0`, `drapeN`), so taking the pauldrons off restores it. The cloth's resting shape (`rest`) follows, and the cloth sim restarts.

## V259 — armour measured on a posed body; the tabard flows into the skirt
- **Misplaced plates** (Zak's Gear-preview photos: forearm plates across his back, pieces off the body). At load the armour could be built before BODY3 had posed the body even once, so the body was measured in its T-pose (arms straight out), and plates fitted to that sat out sideways and behind him in the real pose.
  - `bodySync(K)` now runs BODY3's `F.sync()` (skeleton from the knight's joints) and updates matrices before every measurement: `bodyRings`, `bodyW`, `regY`, `limbFrame`.
  - Tested by forcing the body's skeleton to its bind pose, then rebuilding the whole harness: every piece lands on the body.
- **Tabard and skirt as one cloth.**
  - The tabard's front panel runs on down to the skirt's hem (-0.3), flaring a little with a dagged gold hem. It stands in for the skirt's centre front panel, which `skirtSync()` hides while a long-front tabard is worn (on tabard/skirt `set`).
  - The back panel reaches -0.14 over the skirt's back panel.
  - Both panels and their gold edges hang as cloth (`userData.soft`) below `clothPin` (0.07, the belt); above it they're held fast (cloth weight 1).

## V260 — the leg kit: legs and feet rebuilt from his own legs
Zak: rebuild the leg armour and footwear to match the body, so other styles of boots, leg armour and shoes can be made from it.
- armor.js `legSeg()`: each segment (thigh on the hip joint, shin and foot on the knee joint) measured ring by ring from the posed body (`regY` + `bodyRings`) along the joint's own -y. `limbFrame`, used for the arms, flipped on a bent knee.
- `legKit(ctx, style)` builds the legs slot:
  - Always: a **greave** closed round the shin (cut low behind for the bend of the knee, a keel, gold at its foot, its top and mid-front) and a **poleyn** (a cup over the knee sized to it, a gold rim, a fan to the outside).
  - `'plate'` also: the **cuisse**, steel round the front and sides of the thigh (±2.35 rad, gap 0.022), leather behind, gold at its foot and edges.
- `footKit(ctx, style)` builds the sabatons slot:
  - A shell round the foot from heel to toe with a sole and a closed toe.
  - `'sabaton'`: steel, a pointed toe, three gilt lames, a steel collar at the ankle.
  - `'tall'`: leather to below the knee, a turned-down cuff, a strap.
  - `'ankle'`: leather to above the ankle, a strap.
  - `'shoes'`: leather shoes.
  - Leather and soles use their own Lambert materials, because the knight's 'boot' material counts as metal to the toon shading and turned steel-grey.
- The Templar legs and sabatons are now `legKit('plate')` and `footKit('sabaton')`; the old builders remain as `T.legs0`/`T.sabatons0` (fallback without the body).
- New common pieces, every knight's from the start (`common:true` in `earned`):
  - Legs: **Greaves**.
  - Feet: **Tall leather boots**, **Ankle boots**, **Shoes**.
- Plain trousers with other footwear: the calf is painted as woollen hose (0x5a4a3a) instead of mail.

## V261 — the kit for every slot: build any set from measured parts
Zak: do the leg kit's approach for each piece, so custom sets are easier and there's more variety. Every slot now has a kit in armor.js: it measures the posed body for that part, then lays a style (a recipe of plates, cloth, leather or mail) on the measurement. The Templar pieces are kit styles now; the old builders stay as fallbacks (`T.*0`) for when the body can't be measured.
- **Arms** `armKit`: segments found along their own axes (`armSeg` → `limbFrame`, whose outward sign now follows where the points lie, so a hand or bent limb can't flip).
  - `plate` (Templar): rerebrace, couter, vambrace.
  - `vambraces`: forearm plate and couter.
  - `bracers`: laced leather on the forearm.
  - `mail`: mail sleeves.
- **Hands** `handKit`:
  - `gauntlet` (Templar): steel mitten-gauntlet to the knuckles, three finger lames, a flared gold-edged cuff.
  - `gloves`: leather.
  - `wraps`: linen bands.
- **Shoulders** `shoulderKit` / `shoulderShape`: the body round the ball of the shoulder is measured in every direction (10 elevations × 20 round, smoothed, never inside the body). A cap is laid over it, reaching furthest down the outside of the arm.
  - `round` (Templar): dome standing 0.03 off, three lames, gold edges, a boss.
  - `spaulder`: four lames down the outer arm.
  - `leather`: a stitched cap and a strap.
- **Helms** `helmKit` / `headBox` (the skull's box from the posed body, +0.016–0.018). The Templar great helm (`T.helmGreat`, unchanged in look) is now sized to the measured head; the crest follows it.
  - `kettle`: brimmed war-hat, face open.
  - `sallet`: rounded, a sweeping tail, a sight.
  - `bascinet`: pointed, face open, mail aventail.
  - `coif`: a mail hood.
- **Torso** (`T.tabard` with `ctx.torsoStyle`):
  - `templar`: cuirass and tabard.
  - `cuirass`: breastplate alone.
  - `gambeson`, `jerkin`, `hauberk` (`clothTorso`): a coat laid on the torso rings. Quilting / front lacing / a mail hem to mid-thigh; it hangs as cloth below the belt.
- **Skirt** `skirtKit`, measured round the hips, swinging as cloth:
  - `tassets`: four steel lames over each thigh.
  - `mail`: a mail skirt.
  - `kilt`: a pleated cloth skirt.
- **Legs and feet**: V260's kit.
- **New common pieces**, every knight's from the start, listed in ☰ → Gear:
  - Helm: Kettle hat, Sallet, Bascinet, Mail coif.
  - Torso: Breastplate, Gambeson, Leather jerkin, Mail hauberk.
  - Skirt: Tassets, Mail skirt, Pleated skirt.
  - Pauldrons: Spaulders, Leather shoulder guards.
  - Arms: Vambraces, Leather bracers, Mail sleeves.
  - Hands: Leather gloves, Hand wraps.
  - Legs: Greaves.
  - Feet: Tall leather boots, Ankle boots, Shoes.
- The skill-tree and town sets still use their own builders, sized by the V253–V255 fit. Next step: re-express them as kit recipes with their own materials and motifs.

## V262 — the skill-tree and town sets rebuilt from the kit, each its own silhouette
Zak: build the skill-tree and town sets first; upgrade them to look cooler, after popular designs for each class; give each village its own shape.
- New file **engine/armor_recipes.js** (after armor_town.js in the build). Each set is a recipe: slot → [kit, style, options, motifs], built in the set's own palette (the town palettes, exported as `ARMOR.TOWN_PAL`).
  - Motifs are placed on the measured body (breast, shoulder shape, head box, forearm segment), not on the old sculpt's bounds.
  - A slot left `null` wears the plain clothes (hood and skirt: nothing). A slot not named keeps its old builder (plumes, the Guardian's bearskin, the Psalmist's hood).
  - A kit that can't measure falls back to the old builder. `ARMOR.RECIPES`, `ARMOR.MOTIFS`.

| Set | Class / town | Helm | Torso | Shoulders | Rest |
|---|---|---|---|---|---|
| Striker | fox duelist | sallet + fox ears | brigandine | spaulders | vambraces with forearm blades, 2-lame tassets, gloves, greaves, tall boots |
| Guardian | bear tank | flat-topped great helm + gold face-cross | cuirass and tabard | heavy, 4 lames, haute-pieces, bulk 0.05 | 4-lame tassets, full plate, bearskin |
| Psalmist | dove cleric | (hood and circlet) | ankle robe with stole | feathered mantles | mail sleeves, gloves, greaves, ankle boots |
| Hearthward | Hearthvale | kettle hat | gambeson + wheat-sheaf | leather | pleated skirt, bracers, gloves, ankle boots, plain trousers |
| Ironforged | Ironhold | riveted barbute | cuirass + crossed hammers | heavy | mail skirt, full plate |
| Tidecaller | Saltmere | sallet + fin | coat of scales | spaulders + scallop shells | vambraces, gloves, greaves, tall boots |
| Thornwarden | Thornwood | moss-green hood | leather jerkin | leather + leaf mantles | thorned bracers, kilt, tall boots |
| Sandstrider | Dusthaven | turban + face wrap | long robe + sash | — | bracers, hand wraps, shoes |
| Crystalborn | Crystalpeak | bascinet + crystal crown | cuirass and tabard | round + crystal shards | tassets, full plate |
| Emberforged | Ashfield | horned great helm | cuirass | spiked | tassets, full plate |
| Tempest | Stormgate | winged sallet | cuirass and tabard + bolt | round | 3-lame tassets, full plate |
| Shade | Shadowmere | ash-dark hood | jerkin + tatters | spaulders | bracers, gloves, greaves, tall boots |
| Archangel | Hellgate | great helm + halo | cuirass and tabard | heavy | tassets, full plate, great folded wings |

- **New kit styles:**
  - Torso: `robe`, `scale`, `brigandine`, and options for `clothTorso` (cloth, trim, hem, stole, scale).
  - Helm: `barbute` (T-face, optional rivets), `turban` (wound cloth, face wrap, tail). The great helm takes a `flat` top.
  - Shoulders: `heavy` (haute-piece) and `spiked`, with a bulk option; `feather`.
  - Tassets take a lame count.
- `KIT.hood(ctx,tint)` puts the artist's hood in a set's Hood slot, dyed.
- outfit3: plain garments show wherever a slot wears the plain clothes, whatever set names it. The head counts as bare when the helm slot is plain.
- armor_sets.js `furCowl`: its declarations no longer leak globals.

## V263 — shrouds for the hooded, the earned sets made special, the earned liveries as armour sets
Zak: a shroud for the hooded figures, thrown back over the shoulders when they fight; the Guardian's bear only a half-cape, its armour cleaned up; the Striker and Psalmist made special (they're earned, not bought); the Sandstrider's turban and robe cleaned up; the earned liveries refitted to the new models.
- **Capes and shrouds** (armor.js `mantle`, `shroud`, `shroudSync`, `fighting`). Cloth hung from the shoulders on the cloth sim, fitted round the torso.
  - Kinds: `cape` (behind), `half`, `side` (over one shoulder to the back), and `shroud` (all round, open a little before).
  - A shroud has a second resting shape, thrown back with the front gathered behind past the shoulders. The cloth swings to it while he fights (drawn, drawing, guarding, alert, raising or charging) or while the hood is down or can't go up under a helm, and back again after (fast out, slow back).
  - Every cloth hood now wears one: the plain hood (brown), Thornwarden (moss), Shade (ash), the Ranger's Watch (brown). Psalmist wears a white, gold-edged shroud over the robe.
- **Guardian**: bearskin cloak cut to a half-cape (0.72 → 0.34); a plain cuirass with a raised gold cross instead of the tabard.
- **Striker**: a bevor under the fox-eared sallet, a fox-fur collar, three swept blades fanned on the leading (left) shoulder, a fox-red half-cape over that shoulder with a white hem.
- **Psalmist**: the white shroud, a gold cross pendant on the robe.
- **Sandstrider**: the turban is one smooth wound cloth (spiralling turns, fuller behind, rounded top) with a narrower face wrap. The robe falls fuller. No trousers poking through the robe (legs none, belt slot only the sash). No brown shroud.
- **Earned liveries as armour sets** (`lv_<key>`, armor_recipes.js). Earned with the livery (`liveryOwned`). Putting the livery on at the wardrobe glass puts its set on once (`liverySync`); pieces can be changed after. Each has its own plate and trim colours, because the toon shading kept the knight's own steel one colour. The old livery crests and wings are hidden while the kit dresses him; Robby's smoke stays.

| Livery set | Look |
|---|---|
| Sunfall Gilt | gold plate, great helm with a sun-ray crest, sunburst, gold half-cape |
| Stormward | white-blue plate, sallet with bolt crest and bevor, heavy pauldrons, blue cape, the bolt |
| Fallen | black plate, red trim, barbute with jagged red crown and red eyes, spiked pauldrons, ragged cape |
| Robby's Demise | black-red, flat great helm with horns and red eyes, spiked pauldrons, bat wings, mail skirt |
| Champion's | white and gold, great helm with the tourney plume, white cape |
| Ranger's Watch | the ranger's hood and shroud, red feather, brigandine, leaf mantles, kilt, tall boots |
| Armour of God | gold plate, great helm with a halo, sunburst, the belt of truth, white cape, great wings |
| Deepwater | pearl and teal, finned sallet with pearls, a scale coat, shells, teal cape |

## V264 — heavy sets built heavier
Zak: vary the armours, the Guardian heavier and thicker, so the difference reads.
- armor.js `HEFT` (`ARMOR.H.setHeft`, set by the recipe runner while a set is built): each set stands its plate further off the body.
  - Arm and leg tubes: +0.011–0.012 per unit, so greaves, vambraces, cuisses and the boots and sabatons with them.
  - Breastplate +0.02; shoulder caps +0.018; helms +0.008; skirts +0.022.
- Weights:

| Weight | Sets |
|---|---|
| 1.6 | Guardian |
| 1.3 | Ironforged, Robby's Demise |
| 1.1 | Emberforged |
| 0.9 | Archangel, Armour of God |
| 0.8 | Champion's, Fallen |
| 0.6 | Crystalborn, Stormward, Sunfall Gilt |
| 0.4 | Tempest, Hearthward |
| 0.2 | Psalmist |
| 0.1 | Deepwater |
| -0.1 | Tidecaller |
| -0.25 | Striker (lean) |
| 0 | everything else, and the Templar |

- Ironforged, Crystalborn and Emberforged wear no cloth hood (the navy hood had shown as a bib on the breast). Archangel's Hood slot carries only its wings.
- Smoke note: the occasional `in:shop:0 … reading 'trim'` is three.js r128's `getProgramInfoLog(…).trim()` / `getShaderInfoLog(…).trim()`: the log is null when the WebGL context is lost, which the headless software renderer does under memory pressure. It isn't game code. It wasn't reproduced in 12 shop visits.

## V265 — minigames: a new surf, a fair joust, a rideable steeplechase

**Surfing → Saltmere Point (engine/surf.js, new, our own code).** No free surf sim had a licence we could use: tsunami-surf is GPL-2.0, and the others have no licence at all. So the surf is rebuilt from scratch as a 3D point break that peels along the shore.
- **Lineup:** tap RIDE to paddle as the swell rises, and fill the meter past the line before it arrives.
- **Pop-up:** tap RIDE as the ring reaches the green. A clean pop keeps your speed.
- **Ride:** the stick points the board. Dropping down the face gives speed, and climbing costs it. Staying near the curl gives drive, and falling behind it into the whitewater wipes you out.
- **Turns** score themselves: bottom turn, snap off the lip, and cutback (*Turn of Repentance*).
- **Airs:** hit the lip fast to launch. Each tap of RIDE spins 180°, holding STALL grabs, and you must land facing down the line.
- **Barrels:** on hollow waves the lip throws over the face. Hold STALL to sit back into it. Points build while you're covered and are paid only if you get out.
- **Combos:** chained tricks raise the multiplier from ×1 to ×5. The combo banks after a pause or when the wave ends, and a wipeout loses it.
- The tiers, rewards and `surfBest` are unchanged (Driftwood up to The Narrow Way). The waves vary in height, hollowness and peel speed, and the last wave of the set is always hollow.

**Jousting (lists.js): was nearly impossible, now fair.**
- Strike window: good was 14–60 and is now 8–84; perfect was 28–44 and is now 26–54.
- The last 130 units of the charge run at 40% speed, so the strike is a decision instead of a reflex.
- Pressing before the window no longer wastes your strike. You get "NOT YET" and the strike waits.
- The shield sways about half as far and half as fast. The aim ring no longer drifts. With the stick left alone it settles toward the shield, and it turns green when you're on target.
- A solid hit spoils his lance: you take half damage, or 80% on a glancing hit. Foe damage dropped from 42·skill to 30·skill, and a tie on the passes now goes to you.
- HUD: "STRIKE NOW!" shows in the green zone.

**Foot bouts (duel, melee, ladder):**
- A lunge now hits for ×1.5 its share (it was ×2).
- The parry window went from 220 ms to 320 ms.
- Holding guard now has to last 5 s before you yield (it was 3 s).
- The Keep Champion has 12 swings of health (it was 16).

**Steeplechase (race.js):**
- The horse now follows the course by itself. The stick picks your lane, for passing and drafting; there's no more hand-steering through every bend.
- Stride windows: perfect ±0.11, good ±0.24 of a stride (they were ±0.06 and ±0.14).
- The jump window is about 1.6× wider, and **JUMP NOW!** lights up in the HUD while you're in it.

## V266 — the barrel is a barrel; armour that stays on through the swing

**Surf (surf.js):**
- **The tube:** the lip now throws from the crest out over the face and lands at its foot (about 0.78 of the face), so the curl is a closed tube. The mouth opens toward the shoulder and it closes into whitewater behind.
  - Unlit materials keep the inside of the curl dark teal and the outside glassy.
  - The face inside the tube is shaded darker, and spray blows out of the mouth while you're covered.
  - You count as covered when you're under where the lip lands.
- **Tube camera:** while you're covered, the camera swings into the mouth of the tube and looks back up the barrel at you. It swings back out when you leave.
- **Pop-up:** the timing bar now lasts 2.1 s instead of 1.1 s, so there's time to read it.

**Armour (armor.js), from Zak's report:** armour not sticking, gloves flipped backwards, pieces separating when moving or attacking, and a messy first load until re-equipped.
- **Pieces ride the body's own bones** (`onBones`). Each finished piece moves off the rig pivot onto the BODY3 bone that carries the skin under it, keeping its place. The bone is chosen as the most weighted one at the body points nearest the piece, limited to the piece's own limb: legs ride thigh/calf/foot, arms ride upper arm/forearm/hand, the head rides head/neck, and the torso rides spine/pelvis.
  - Why: the body's spine bends across three bones and its arms hang from the collar, so plates on the rig's pivots slid off during swings and strides.
  - Measured mean gap from piece to body, idle → mid-swing, in cm:

| Piece | Before | After |
|---|---|---|
| Gauntlets | 1.5 → 4.6 | 0.8 → 0.8 |
| Pauldrons | 3.1 → 5.5 | 2.5 → 2.3 |
| Arms | 2.7 → 3.6 | 1.4 → 1.3 |

  - The skirt stays on its cloth hinges.
  - Head pieces still hide with the head in first person (`headP`/`fpHid`).
  - `K._onBones=false` turns this off.
- **Gloves:** the hand's and forearm's axis now points away from the joint above it. The point-sum test could flip a gauntlet backwards.
- **Messy first load:** if the armour was put on before the body model arrived (a slow load gave up after 16 s and used the unfitted builders), the whole harness is now refitted once the body comes (`armorB`).

## V267 — the hood over the helm, the hood down on the back, and drawing it up

Zak: the hood down should hang over the back like a real hood; pulled up it should go over helmets too. It couldn't be seen at all with the Templar helm on.

**Hood up over a helm** (outfit3.js `overHelm`)
- The cloth hood now goes up over any helm.
- The helm is measured where it stands, carried into the hood's bind space through the head bone (`toBind`). Its outline is taken as an envelope round the middle of the head, 10 × 20 bins, holes filled, smoothed.
- The hood's crown is let out just enough to clear it (gap 0.01, at most +0.07), so it frames the great helm's face.
- The crest is hidden while a cloth hood is up over a helm. A crest with no helm under it is hidden too.
- The shroud no longer throws back just because a helm is worn.
- The menu note "stays down under a helm" is gone.

**Hood down** (`hoodDown`, `foldInto`, `backProf`)
- Only the hood proper folds: the points the head bone carries (`foldW`). The mantle round the neck stays where it is. This removes the old crumple and the horn that rose by the neck.
- The crown swings back about a line behind the neck (2.75 rad) and sags into a pouch between the shoulder blades.
- It's laid on whatever is on his back. The body plus the worn tabard, pauldrons, belt and helm are measured where they stand (through the upper spine) into a grid of the hindmost depth, filled and eased. The cloth stays 1–2.4 cm off that surface.
- The folded part rides the upper spine.
- A hood is rebuilt when the armour under it changes, and old hood meshes are let go.

**The gesture** (`hoodToggle`, `hoodStep`, knight.js `K._hoodG`)
- Toggling the hood plays a 0.9 s move. The right hand rises behind the neck, passes over the crown (higher over a helm) and comes down at the brow, or the reverse to push it back.
- The arm is placed by IK with the elbow kept forward. The hood folds in step with the hand, through a mesh refolded every frame.
- Test hooks: `K._hoodG.fix` holds the gesture at one moment; `K._hoodTwo` uses both hands.

**Fixes**
- **The Templar's navy hood never appeared.** It was built before the hood model had loaded and fell back for good to the old code-built cowl (the "messy" blue on the chest). When the model arrives, the set's hood is now built again (`rebase`).
- **Pauldrons swinging out with a raised arm.** Pauldrons, and pelts on the shoulder, now ride a half joint (`halfJ`) that turns 60% of the way with the upper arm, so they don't swing out when he raises it.
- **Armour on bones:** the previous pivot is kept as `g._pivot`, no longer in `userData` (where it would be serialised).

## V268 — each set's hood in the set's own colours

Zak: match the set hoods to their sets; the Templar hood should follow the Templar's design and colours.
- A set now names its hood's look (`g.hoodStyle`: cloth, trim, mark, emblem). outfit3.js builds that hood in the set's cloth, with a band of its trim round the face opening and the hem, and its mark on the back of the crown.
  - The hood keeps the artist's folds as a grey detail map (`greyTex`).
  - Trim: the model is a closed shell with rolled rims, so the edges are found by where they lie (`hoodEdge`): points within about 4.8 cm of the face, and the hem.
    - Triangles there go to a second material group (`splitTrim`).
    - Small stray patches of trim can appear at the crown.
  - The mark (`emblemMesh`) is a small skinned patch of the hood's own triangles round the back of the crown, placed by the hood worn up. It follows the hood down, upside down on the folded pouch.
    - Drawn marks (`markTex`): Jerusalem cross, leaf, eye, feather.
    - It's left off during the 0.9 s up/down animation.
  - Colours are copied from the set's materials each sync, so a livery recolours it.
  - Hoods without a style (plain brown) are unchanged.
- The styled hoods:

| Set | Hood |
|---|---|
| Templar | the tabard's blue, gold trim, gold Jerusalem cross |
| Thornwarden | moss, the set's trim, a leaf |
| Shade | ash, the set's trim, an eye |
| Ranger's Watch | brown, the livery's trim, a feather |

- The town sets' shrouds now take the hood's cloth and trim.

## V269 — the belt kit: over the tabard, gear that swings, the scabbard at the hip

Zak chose: a belt kit, the belt worn over the tabard, gear hanging from it, and the sword's scabbard hung on the hip from the belt.

**Where the belt sits** (armor.js `beltKit`, `beltRing`)
- It's measured on the posed body round the torso joint: belly, pelvis and the hips, from y 0.06 up. Taking the thighs from lower down threw the ring off with the stride.
- A sword belt sits at the top of the hips (y 0.1). A sash or cord sits at the waist (`o.y`).
- It's let out over what's worn there, so it cinches it instead of hiding under it:
  - the tabard, robe or coat, measured where they hang;
  - the skirt — tassets and mail skirts hang from the belt, so with one on, the belt sits on its top edge;
  - not capes or shrouds (`userData.mantle`), which hang over it.
- It's built again when the tabard or skirt changes.

**Styles**
- `sword`: studded leather and a gilt buckle; its tongue hangs and swings.
- `war`: plaques with bosses.
- `plain`: optional studs.
- `sash`: wound cloth, knotted, two tails.
- `cord`: a two-strand twisted rope, a knot, tasselled ends.
- `o.slung` tilts a belt lower on the left hip.

**Gear**
- Each piece hangs on a pivot that swings with the belt's acceleration (a damped spring, `beltSwing` in `ARMOR.tick`): pouches, a satchel, a dagger in its sheath, a hunting horn, the buckle's tongue, the sash tails and the cord's tassels.
- Listed per set as `kind@angle`.

**The scabbard**
- Sword, war and plain belts carry a leather frog at the left hip.
- While such a belt is worn, the one-handed sword's scabbard (the knight's sheath pivot) hangs from it nearly upright (rest −2.82 rad, outward tilt −0.3) and outside whatever he wears. It goes back to where it was when the belt comes off.

**Each set's belt** (armor_recipes.js `BELTS`)

| Set | Belt |
|---|---|
| Templar | studded sword belt, two pouches and a dagger |
| Striker | slung red-brown sword belt, a dagger |
| Guardian | war belt, pouches and a horn |
| Psalmist | gold cord, a satchel |
| Hearthward | studded belt, a pouch and a horn |
| Ironforged, Crystalborn | iron war belts with gold bosses |
| Emberforged | war belt |
| Tidecaller | sea sash |
| Thornwarden | cord, a horn and a pouch |
| Tempest | sword belt |
| Shade | dark cord, a dagger |
| Archangel, Deepwater | sashes |
| Sunfall Gilt, Fallen, Robby's Demise, Armour of God | war belts |
| Stormward, Champion's (white) | sword belts |
| Ranger's Watch | studded belt, slung, pouches and a horn |

- Sandstrider keeps its sash. The old belts remain as fallbacks (`T.belt0`).

## V270 — Zak's play-test: hood cowls, the hood down, the shield on the back, belts that hang, armour that settles

1. **Every hood has a cowl** (armor.js `hoodCowl`).
   - It's a short capelet in the hood's own cloth and trim.
   - It runs from the throat (lower in front) out over the shoulders. It's pointed a little before and behind, and its hem sits about at the top of the arms.
   - It's draped over whatever pauldrons he wears (`drape()` now also takes groups flagged `drapeMe`).
   - It stays on with the hood down, and the hood lies on it.
   - It's added by the Templar hood, the set hoods (`KIT.hood`) and the plain hood.
2. **Armour loose after loading** (not reproduced here: new game, loading a save, slow body and clothes loads, walking and swinging all measured clean).
   - About 2.5 s after the knight is first dressed on his body, everything is put on once more (`resettle`). That's what re-equipping by hand did.
   - If the hoods and clothes haven't come yet, it waits for them, up to 20 s.
3. **The shield goes on his back whenever the weapon is put away**, with any weapon (`K._shS`, `shieldHome`). It comes back to the arm when he draws, guards or raises it.
4. **The hood down** opens out across the shoulder blades and lies flatter on the back, the cowl included.
   - Fold: 2.9 rad, sag 0.05, spread 0.3.
5. **Belts**
   - **Snugger:** they're measured on the tabard's and skirt's resting shape (`userData.rest`), not where the cloth had swung to, over a narrower band (±0.028).
   - **Hanging gear** (`beltSwing`): pouches, satchel, dagger, horn, tongue, sash tails and tassels.
     - Each is a small pendulum in the world: its bob falls under gravity and lags behind the belt's motion, and the piece turns to point at it.
     - So it hangs plumb when he leans and swings when he strides. It never goes into his body or above the horizontal.

## V271 — armour skinned to the body (the way the big games do it); the shield flat on the back; a fuller breastplate

Zak's photos showed the shield sticking sideways off his back, legs through the tabard's front, and the gauntlets and vambraces sitting wrong. He asked how Skyrim, Zelda and Assassin's Creed do it, and for a thicker breastplate.

**How those games do it.** Every armour piece is made for one base body and skinned to the same skeleton. Each vertex carries bone weights, so it bends exactly as the skin under it does. Body parts the armour covers are hidden, so nothing pokes through. Long cloth (tabards, skirts) gets its weights split between the hips and the thighs, or cloth physics with leg colliders. Customisation works because every piece shares that body and skeleton. That's the step this version adds.

**`skinGroups` (armor.js)**
- After the kit builds and fits a piece (so every set and style stays customisable), each of its meshes gets a skinned twin. Each vertex takes the weights of the nearest body points:
  - only from the regions that piece may follow (`SKINREG`);
  - a leg's plate only from its own leg;
  - tabard and skirt are carried by the pelvis at the waist, easing to the thighs at the hem (side panels 70%→28% pelvis, centre 90%→65%).
- Its bind-pose place is found by undoing the blended bones.
- The twin bends with the body:
  - vambraces twist with the forearm, gauntlets with the wrist;
  - pauldrons ride the upper arm and chest;
  - the tabard's front and the skirt follow the thighs.
- The rigid original stays where it is, hidden from the camera (`layers`), for measuring and for everything that shows or hides it. The twin mirrors its visibility and its colours (`tick`).
- Skinned slots: tabard, skirt, pauldrons, arms, gauntlets, legs, sabatons.
- Still rigid on their bones: helms, crests, the belt and its gear, and hoods, cowls and capes (on the cloth sim).
- Skinned meshes leave the cloth sim. `K._skinArmor=false` turns this off.

**Fixes**
- **Shield sideways on the back.** knight.js `shieldHome` placed it right, but the guard blend (and releasing the shield) re-turned the shield mount every frame for one-handed weapons. Both now only touch it while it's on the arm.
- **Fuller breastplate.** The cuirass stands 1.6 cm further off the body and is domed over the breast (up to +2 cm). Cloth coats are +0.6 cm.

## V272 — hard plate stays hard

Zak's Gear-screen photos of V271: "the skins seem melted together and kinda sloppy", with dotted gold edges everywhere.
- **Melting.** V271 gave every armour vertex blended weights from the body points nearest it. That's right for cloth, but it bent hard plate like rubber: pauldrons melted into the chest, rerebraces into the torso.
  - Games weight each hard plate wholly to one bone.
  - Now only the tabard and skirt are skinned with blended weights (`SKINREG`). They still follow the thighs, so the legs don't pass through.
  - Pauldrons, arms, gauntlets, legs and sabatons ride their bone whole again (`onBones`; pauldrons on the 60% half-joint).
- **Dotted edges.** The rigid originals were hidden from the camera by `layers`, but the Gear preview draws every layer, so both copies drew and z-fought.
  - They're now hidden by an invisible material (`INVIS`; the real one kept as `userData.matOrig`).

## V273 — the old test look retired; a sharper Gear preview

Zak's Gear photo of V272 is still glitchy: the leg plates and sabatons are out of place, and the edges are stair-stepped. Here the same save and the same screen come out clean, so the cause is likely something kept in his browser.
- **Test looks retired.** System → "🧪 Test look" (V247/V248: the Ranger outfit, and "your armour skinned to the skeleton") is gone.
  - Its saved choice (`klk3d_outfit3` in localStorage) is cleared on load.
  - If it was left on from those tests, it rebuilt its own skinned copy of the armour whenever the wardrobe changed, alongside the real armour. That's the likeliest source of doubled, misplaced pieces that only happen on one machine.
- **Sharper Gear preview.** The knight is now rendered at twice the size (520×680) and scaled down smoothly into the 260×340 canvas, so the gold edges no longer look dotted.

## V274 — the armour glitch, found
Two causes, both in how the armour was measured when it was put on (not the extra sets themselves — they made it visible once pieces were fitted to his body instead of being loose blocks):
- **The wrong hand.** A glove or forearm plate was fitted to the body's points near its joint. With his arms hanging by his sides, the *other* hand was close enough to count, so the glove was fitted across both hands (lying sideways) and then pinned to the wrong bone — the left gauntlet and forearm rode the RIGHT arm. That is the "gloves flip backwards" and "armour separates when attacking": one arm moves, the other arm's plate goes with it. Every measurement (`bodyRings`, `regY`, `limbFrame`) now only looks at the limb's own side of the body (`sideOf`).
- **The pose he was caught in.** Armour was measured in whatever pose he was in — mid-stride when the game reloaded it, or wherever he stopped when the Gear menu paused him. Now every wear/unwear/drape is done with the rig in its rest pose (the pose the body was bound in) and the pose put back after (`restPose`), so it comes out the same every time, in the Gear screen and in play.
- Pieces never ride a finger bone (a gauntlet on the thumb spun when he gripped); they move up to the hand.

## V275 — gloves are skins; the old knight's hands gone
Zak: get rid of the gauntlets and build glove skins into the vambraces — some with fur, some decorative, some with no glove; and the old knight's hands were still fighting the new body's hands for position.
- **The old hands.** The sculpted knight's fist (`hand.box` on each rig hand, a 1,280-vertex leather fist) was still drawn over the body's own hand. It is now hidden every frame whenever the hero is on his body (armor.js `tick`).
- **Gloves are skins** (new engine/gloves.js). Each glove is a shell of the body's own hand and wrist triangles, a few millimetres out, skinned to the same bones (`BODY3.shell`), so it bends finger by finger and can't come loose or flip. Measured in the body's bind pose: t runs from the wrist to the fingertips, the back of the hand is +y. Layers are picked by each triangle's middle (the forearm's triangles are long).
- **Styles:** plated steel (steel skin, a raised back plate, a gold knuckle ridge and two finger lames, a flared cuff gilt at both edges; the Guardian's with a fur roll) · leather (a turned cuff) · fur-cuffed · decorative (the set's colours, gilt at the wrist, a gold lozenge on the back of the hand) · fingerless · linen wraps · bare hands.
- **The glove comes with the vambrace** (Zak's choice). The Gauntlets tile is gone from the Gear screen; Arms is now "Arms & gloves". `ARMOR.pick('gauntlets')` follows the arms (`ARMOR.gloveFor`); wearing or taking off the arms does the same to the glove. Fist weapons are worn as plated gloves in the weapon's colour. The hands under every glove are painted skin (fingerless gloves show the fingers).

| Gloves | Sets |
|---|---|
| Plated steel | Templar, Ironforged, Crystalborn, Emberforged, Tempest, Archangel, Sunfall Gilt, Stormward, Fallen, Robby's Demise, Champion's, Armour of God |
| Plated steel with a fur roll | Guardian |
| Fur-cuffed | Striker (fox), Hearthward (fleece) |
| Decorative | Psalmist (white and gold), Tidecaller (sea-green), Deepwater |
| Fingerless | Thornwarden, Shade, Ranger's Watch, the common leather bracers |
| Linen wraps | Sandstrider |
| Leather | the common vambraces and mail sleeves |
| Bare hands | plain clothes |

## V276 — legs as kits on the body
Zak: do the same as the gloves for the legs — one kit per set built on the new body (boots and trousers, barefoot and trousers, armoured legs and boots, armoured legs with leather boots), to clean up the look. His choices: one "Legs & boots" tile; skin plus raised plates; plain clothes as skins too, keeping the puffy medieval trousers.
- New engine/legkit.js. Every layer is the body's own leg triangles (pelvis, thigh, calf, boot, foot) picked by each triangle's middle, pushed out and skinned to the same bones, so it bends at the knee and ankle and can't come loose. Unlike `BODY3.shell` a layer's thickness can vary down the leg (`d(y)`), which gives the trousers their puff: full at the thigh, bloused over the boot top, easing to a close fit at the hips under the tabard. Bind pose: y is height (sole 0, ankle ~0.09, knee ~0.54, hip ~0.97), +z the front.
- **Parts:** puffy trousers (optionally ending bare at mid-calf with a gathered cuff); leather boots (tall with a turned cuff, ankle with a strap, shoes; dark sole and heel); steel boots (gold lames over the instep, a gold ankle band); plate (a cuisse round the front and sides over mail or leather, a gilt foot; a raised knee cop with gold rims; a greave closed round the shin with a shin keel and gilt top and foot; heavier sets stand further off).
- **Kits:** plate & steel boots (Templar, Guardian, Ironforged, Crystalborn, Emberforged, Tempest, Archangel and the plate liveries); greaves over trousers & tall boots (Striker, Tidecaller); trousers & tall boots (Thornwarden, Shade, Ranger's Watch, plain); trousers & ankle boots (Psalmist, Hearthward); trousers & shoes (Sandstrider). Common kits for everyone: Trousers & ankle boots, Trousers & shoes, Barefoot & trousers, Armoured legs & steel boots, Armoured legs & leather boots, Greaves over trousers & boots (plus the plain Trousers & tall boots).
- One Gear tile, "Legs & boots": the Sabatons tile is gone; the sabatons slot always wears an empty piece (`kit`) so it still hides the body's old foot shell, and follows the legs on and off. Barefoot paints the feet as skin (outfit3 `paintBase`). The old Peasant trouser and boot garments are no longer used for plain clothes.

## V277 — thicker boots, greaves over tucked trousers, the shield on the arm and over the cloak, walking behind the shield
Zak's play-test notes on V276.
- **Boots** (legkit.js): the leather stands about twice as far off the foot (0.015–0.028, fuller over the foot), a thicker sole and heel (0.024), a heavier turned cuff and strap; steel boots 0.016–0.021 with raised lames. They no longer read as painted skin. The greaves and knee cops stand further out to close over the boot tops.
- **Greaves over trousers** (Striker, Tidecaller, the common kit): the trousers now run down under the greave and are drawn in to slip under it (`tuck`), instead of blousing out through it.
- **The shield on the arm** (armor.js `seatShield`): the rig's forearm runs past the body's wrist, so the shield was mounted out beyond the body's arm. It's now measured on the body's own forearm (in the rest pose): the shield's straps lie on the forearm, a little below its middle (`K.shX`/`K.shY`). Re-measured whenever the knight's shield offsets are reset.
- **The shield over a cloak** (armor.js `shieldCol`, in the cloth sim): with the shield on his back, the cloth of capes, shrouds and fur cloaks (`userData.underShield`) is kept on the body's side of the shield, inside its outline, so the cloak lies under it instead of through it. knight.js exposes the shield (`K._shM`, `K._shG`, `K._shBk`).
- **Walking while guarding** (knight.js): the block clip used to hold the whole body, so the feet stood still. Now its weight falls away as he moves (×(1−0.85·move)), so the walk clip carries the legs; the guard's shield arm is still set by hand on top.

## V278 — the shield carried by the body's own forearm
Zak on V277: the shield disappears, the arm phases through it, it faces down, and it looks squished on the back.
- **Cause.** V277 measured the shield's seat on the body's forearm, which put it at the middle of the *body's* forearm (`K.shY` ≈ 0 instead of −0.17). But the shield still hung from the rig's forearm pivot (`AL.el`), and the body's forearm is shorter and turns about its own elbow, about 0.15 above the rig's. So whenever the elbow bent, the shield and the visible arm parted: the arm passed through it, or the shield sank into his body and seemed to vanish.
- **Fix** (armor.js `seatShield`, `elBsync`; knight.js `onArm`): the shield now hangs from `K._elB`, the rig's forearm frame as the body's forearm bone (`lowerarm_l`) carries it. It coincides with `AL.el` in the rest pose and moves rigidly with the bone every frame, so every existing shield pose (carry, guard, Link-style hold) is unchanged but follows the arm you see. knight.js treats either parent as "on the arm"; `holdShield` turns the shield relative to whichever it hangs from.
- Checked in play (draw, walk, guard while walking, idle): the shield stays on the forearm through every pose, and the guard and carry look as they did in V276.

## V279 — the shield whole on his back, square in the guard, the fist behind it
Zak on V278: walking with the guard up works; the shield in the guard tips a little toward the ground; on his back it's squished; held on the arm it sits close and the arm comes through it. (V278 was built but not published; V279 includes it.)
- **Squished on the back** (knight.js, the shield-facing block): turning the shield to face forward-out read the torso's and mount's turns with `setFromRotationMatrix` on their world matrices, which carry the knight's scale (0.45). That gives a non-unit quaternion, which scaled the shield to about half its width. It also ran while the shield was on his back. Now it reads true rotations (`getWorldQuaternion`), normalises, and runs only on the arm; a stray non-unit turn is normalised on the back.
- **The guard** (knight.js): after the guard pose, the shield is turned so its face stands square to the front (turned 0.2 outward, `K._gYo`), level, point down, eased with the guard. Before, it faced off toward his shield side and tipped down. The guard's mount turn is now set whole each frame, so the correction doesn't build up.
- **The fist behind the shield** (knight.js `fistBehind`): when the shield is held across him (Link-style) or in the guard, if his left fist comes within reach of the shield's inner face (`K._shZin`, measured in `seatShield`), the shield is moved out along its face until the fist is behind it.

## V280 — pelts and cowls as one soft garment; a short diagonal cape; the beast's head behind the neck
Zak: the bear hood comes apart from itself when he walks or runs and moves with the pauldrons; a natural clothing system for hoods so they sit and move draped; the animal hoods don't need full capes, just a little more than the hood's cowl, hung diagonally as in Assassin's Creed. His choices: from the left shoulder, to mid-back; with the hood down, the beast's head hangs behind the neck.
- **Why it came apart.** The pelt was built of separate rigid pieces carried by different joints: the collar by the chest, each shoulder pelt by its own arm (on the 60% half-joint). In a stride or a swing they moved apart.
- **The pelt mantle is now one skin of fur on the body** (armor_sets.js `furCowl`, using `ARMOR.H.bodyShell`, the leg kit's layer made general: `L.regs`, the region passed to `sel` and `d`). It covers the shoulders, upper back, upper chest and neck, pushed out to a fur's thickness: more over the shoulders (to lie over worn pauldrons), a ruff at the neck, tufts a shade darker. It's skinned to the same bones, so it bends with the shoulders and can't part. The old collar and shoulder domes remain only as the fallback where the body can't be measured.
- **Every hood, cowl and pelt piece is skinned with blended weights** (armor.js `skinCowl`, after draping): each piece gets a twin weighted from the body points nearest it (chest, neck and head, upper arms), the way soft clothing is skinned in games. That includes the cloth hoods' cowls and the beast-hood's fall. Capes keep their cloth; pieces already skinned are left alone; draping skips skinned meshes.
- **The cape:** no long cloak. A short cape of the pelt hangs from the left shoulder round the back (`mantle` kind 'side' with a new `diag` option that lifts the hem along it), lowest at mid-back under that shoulder and rising across to the right shoulder blade, ragged at the hem. It's cloth, and it lies under a shield on his back.
- **Hood down:** the beast's head rests on the upper back behind the neck, snout down, instead of on the left shoulder.
- Fix: removing skinned twins while walking the scene graph broke the walk; they're gathered first.

## V281 — the beasts' heads, sculpted
Zak: make the pelt heads look a little more realistic.
- **One lofted skull per beast** (armor_sets.js `HEADP`, `loft`, `head`). The old heads were a few stacked egg shapes. Each head is now a single smooth surface lofted through cross-sections down its length (back of the skull, brow, stop, muzzle, nose). Each section is a rounded box with its own width, crown height, jaw depth and centre, so the forehead rises over a stop and the muzzle narrows to the nose. Proportions per beast:
  - bear: broad skull, short blunt muzzle;
  - wolf: long muzzle;
  - fox: narrow and pointed;
  - lion: broad, square muzzle;
  - stag: long, fine;
  - ram: roman nose;
  - raven: round head with a lofted beak.
- **Coloured by a vertex wash:** darker over the crown and down the bridge, a paler muzzle, the wolf's pale mask, the fox's, stag's and ram's white chins and throats.
- **Detail:**
  - a lower jaw with a dark lip line;
  - a nose pad with nostrils;
  - eyes set under a fur brow, with a catch-light;
  - ears: round cupped for the bear and lion; tall cupped ears with dark inners for the wolf and fox; long sideways ears for the stag; drooping ears for the ram;
  - the stag's branching antlers with burrs, the ram's ridged curling horns and fleece, the lion's ruff, the raven's beak and throat feathers.
- **Hood down:** the head rests on the upper back. If a shield is slung there, it rises onto the shield's top edge instead of passing through it (`hoodSync`; the head is kept rigid, `noSkin`). The hood worn up rides the head whole and is no longer twinned.
- **Fix:** the heads' materials are created unskinned. A skinned material shared, by colour, between a plain mesh and the fur shell broke the shell's skinning: the fox's mantle floated over his head. Also removed the darker tuft layer from the fur shell, which left floating slivers.

## V282 — the launcher: download, play offline, update when you choose
Zak: a launcher people can download to play locally, saving on their own computer, choosing when to update, like Minecraft's. His choices: a launcher for each kind of computer (with a choice on a download page), latest version only with update on demand, and on its home screen patch notes, save backups, settings and news/links.
- **The release feed** (tools/release.py, run at every ship): `launcher/version.json` on the site holds the version, build number, date, title, the plain-words notes, and every file a launcher needs (page, three.js, icons, manifest, models, music) with its size and sha256. `launcher/notes.json` (the patch notes, newest first) and `launcher/news.json` (banner and links) are copied from `launcher/feed/` in the source. **Each ship: add a plain-words entry to launcher/feed/notes.json and bump VERSION.**
- **The launcher** (launcher/app, Electron 33):
  - A home window: the brand and banner, Play / Install, "V282 is out — title (size)" with an Update button, a progress bar, and the news links. The side panel has Patch notes (installed / new tags), Saves and Settings.
  - **Installing and updating:** it downloads only the files whose sha256 changed (four at a time, checked, retried), into a staging folder, then swaps them in and drops files the new version no longer has. The saves are backed up first. Nothing updates until Update is clicked; offline, the installed version still plays.
  - **The game** runs from the downloaded files on a private `app://game` address, so its saves (localStorage) persist across updates. The graphics setting is written before launch, it can start full screen, and the launcher hides while you play and comes back when the game closes.
  - **Saves:** "Back up now", automatic backups before every update and restore, restore, export to a file, import, and delete (the latest 30 are kept). The format is `{kind:'klk-saves', data:{…the game's storage}}`; restore clears the game's own keys and writes the backup's.
  - **Settings:** graphics (auto/low/medium/high/ultra), full screen, check for updates on open, where the game files live (move them, open the folder).
  - Tested here under a virtual display against a local copy of the site: first install (121 MB, 204 files), playing offline from app://game, a backup with one save slot, and an update that fetched only the changed page (7 MB).
- **Builds** (launcher/ci/launcher.yml → .github/workflows/launcher.yml): pushing a tag `launcher-vX.Y.Z` builds Windows (NSIS installer), Mac (universal .dmg, unsigned: right-click → Open the first time) and Linux (AppImage) and publishes them as a Release with stable names (`LastKnight-Launcher-win.exe`, `-mac.dmg`, `-linux.AppImage`). The Linux build was checked here. The launcher holds no game files, so it only needs rebuilding when the launcher itself changes.
- **The download page** (`download.html`): a card for each of Windows, Mac, Linux and Chromebook, with the visitor's own computer marked first and first-run tips for each. Below: how updates work, that saves are safe, and how to bring browser saves.
- **Chromebook / the installed web app** (pwa/sw.js, shell.html): when the game runs as an installed app, the page tells the offline worker so (`{pin:true}`). From then on the kept page is served until you choose to update. On start it reads the feed, and if there's a newer build it shows "Update available: V… [Update now] [Later]"; Update fetches the new page and reloads. In a browser tab nothing changes (always the newest). `window.KLK_VER` (from the VERSION file, stamped by build.py) says which version a page is. `?app=1` forces app mode for tests. Tested: kept V282 while the site was at V283, the banner, the update to V283.
- **The game:** ☰ → System → **Export saves** (a .json file in the same format) and **Import saves** (from an export or a launcher backup; replaces this browser's saves and reloads), so players can carry their browser saves into the launcher and back.

## Launcher 1.0 — the home screen as an unrolled scroll
Zak: make the launcher page more game-themed, like a rolled-out scroll. He held off on renaming for now: "LastWatch" is an upcoming Steam game and there's an itch.io horror game called "The Last Watch"; "Knights of Luminar" looked clear.
- launcher/app/ui/index.html restyled; no change to how it works:
  - The window is a dark wall with the crest faint behind it. On it hangs a scroll: two turned wooden rods with gilt end knobs, and between them a parchment (paper grain, browned edges, slightly ragged sides).
  - Left side: the crest, the title in small caps over a ruled line, and the banner in italics. Play is a red wax seal (it tilts when hovered); Update is a red-inked button. The progress bar is drawn in red ink.
  - Right side: Patch notes, Saves and Settings are ribbon bookmarks (the open one in red). The pages are ruled like a ledger, with red ✦ bullets and "installed" / "new" stamps.
- It ships with the launcher build (tag `launcher-v…`); the game itself is unchanged.
- **Zak's new Restful Knight Gaming badge** (the embroidered shield: the tree, the wheel in the crown of thorns, the knight resting with his book): sewn onto the scroll as a patch beside "Restful Knight Gaming presents · Kingdom's Last Knight" (launcher/app/ui/rkg.jpg, 360 px), and in the download page's header (pwa/rkg-logo.jpg, 180 px). The app icons stay the shield-and-cross, which reads better small.

## V283 — the throne hall rebuilt; the minstrels; the village shields
Zak: make the village flags in the throne room look like his crest sheet (the Battle Worn style, coloured for each village, hanging on real shields, the border embroidered with the village's theme); give the throne room "the good old upgrade"; and add musicians who play instrumental hymns in a medieval style. He chose Romanesque & warm for the hall, the band beside the dais, and all of lute, recorder, hurdy-gurdy, harp and frame drum.
- **The village shields** (engine/crests.js, engine/crest_art.js from tools/crest_art.py + tools/art/rkg_crests.png): Zak's own Battle Worn crest is cut from his sheet (its outline made symmetric from the clean left edge) and used as the shield's face, on a curved shield cut to that same outline with a steel edge. For each village the navy field is repainted in the village's banner colour (gold, red drops, steel and wear left as drawn), and the field inside the rim carries an embroidered band of the village's sign in its trim colour (flames, chain links, waves, vines, sparks, snowflakes, embers, lightning, stars, crosses). The ten shields hang on the inner faces of the pillars (z 10.5–26.5) with a brass name plaque; uncleansed villages' shields are under a dark draped cloth that falls away the next time you enter after cleansing.
- **The hall** (engine/throne.js), cel-shaded like VILLAGE3 with canvas-painted textures: honey sandstone ashlar; drum pillars with plinths and cushion capitals carrying round arches with dressed voussoirs; a clerestory wall over the arcade with small round-headed amber windows (lozenge quarries) and light shafts; low windows in the outer walls seen through the arches; an open oak roof (tie-beams, king-posts, struts, arched braces on wall-posts, rafters, purlins, boards); gable ends with an oculus over the throne; flagstones and a crimson runner; a great royal-blue tapestry behind the throne with two red ones beside it and two by the door; an iron-strapped oak door under stepped archivolts; an oak-and-gilt throne with a round-headed back, a little gold arcade and a crown, under a red canopy with a fringed valance; iron tripod braziers, torches on the pillars, and two iron wheel chandeliers with little towers. Eight lights in all. Walking, the king, guards, kneeling and leaving are unchanged; the camera now also stops at the clerestory over the arches.
- **The minstrels** (engine/minstrels.js; sound.js plays them for 'keep'): harpist, hurdy-gurdy player, lutenist (the bard), recorder player and drummer on an oak platform beside the dais (walled off from walking), each with an instrument (harp, hurdy-gurdy with turning crank, lute, recorder, frame drum). Their music is synthesized on the music bus with a stone-hall reverb: recorder on the tune, lute strums and broken chords, harp arpeggios the second time through, hurdy-gurdy drone on the key and its fifth with a buzzing trompette, a soft frame drum. Tunes (public domain): Old Hundredth, New Britain (Amazing Grace), Greensleeves (What Child Is This); each played twice, then the next. Louder as you near the band; follows the music volume; fades in and out. "Listen" by the platform names the tune.
- **Tidy-up after Zak's look** ("the helmets of the guards are in their necks"; "make the king look like he's sitting on the throne, not in it"):
  - **Closed helms** (cast.js): a cast figure whose helm has a visor (the Royal Guards, everywhere) now hides the sculpted face under it, and the helm pieces are let out ×1.2 about the neck joint and raised 6 cm, so the body's head no longer pokes up through the helm.
  - **Seated folk** (cast.js `f.sit` → the rig's 'sit' pose): King Karl sits — thighs on the cushion, shins down, hands on his knees — and is posed so even before you come near.
  - **The throne** made for sitting on: a shallower seat (0.7 m) with a plump domed red cushion, gold piping and tassels; a buttoned velvet back under a gilt rim; oak corner posts with gilt finials and bands; a gilt arcade carved across the seat front; lion's-paw feet; padded arms ending in gilt lions' heads; an oak-and-velvet footstool his feet rest on.
- **Alive at their posts** (Zak: "make sure their bodies are right, naturally standing at guard, but some swaying or looking; the king and musicians also more natural"):
  - core.js: folk held in place (`f.still`) were never posed at all — the guards stood frozen in the rig's rest. A still figure with `f.near` set is now posed while you're within that distance (40 m in the throne hall), without turning or bobbing; the motion-capture idle reaches that far too (cast.js `f.near`).
  - cast.js: `f.lookAbout` (every 2.5–7 s the gaze moves somewhere new, slowly; head and a little of the chest), `f.breathe`, and `f.pose(rig,t,dt,talking,K)` laid over the idle; afterwards the new body (BODY3) is synced again, so what's laid on the rig after its own update shows (head turns and talk gestures included). A seated figure hides its back skirt, and townsfolk never show the knight's shield (the seated pose had shown the king's).
  - The guards: idle sway, breathing, looking about. The king: seated, breathing, looking about.
  - The minstrels play in time with the band's own clock (`MINSTRELS.beat()`): the harpist's hands pluck either side of the harp; the hurdy-gurdy player turns the crank (once every two beats, the crank turning with it) with his left hand on the keys; the lutenist strums twice a beat with his left hand up the neck; the recorder player holds it at his lips with both hands; the drummer holds the drum up in his left hand and strikes on the beat. Each instrument is fixed to the chest, head or hand that holds it once the arms are in place, and they nod to the music.

## V284 — hats, hoods and crowns seated on the new heads
Zak: King Karl is bald on top, and the minstrels' hats and hoods don't look right; the small details matter in the capital's throne room.
- **Cause.** When a townsperson is dressed on the new body (BODY3.folk), the hats, hoods and crowns from the old figure were moved by a formula from the old figure's head height. On these bodies that left brims at the mouth, hoods round the face with their dark rims hanging before it, and King Karl's crown band inside his head. His hair (the pack's "Hair_Buns") was two buns at the ears and nothing on top.
- **fitHats** (body3.js), run once the body is posed: the head is measured from the body's own skinned vertices (those carried by the Head bone), in the head pivot's frame: the top of the skull, its centre and its girth. Each worn piece is then set on it. A shallow piece (a circlet, under 6 cm) sits down round the crown of the head; a hat or hood is raised until its top clears the head and hair by ~3 cm and moved back over the skull's centre, and let out if it's narrower than the head. Hooded folk (KIT_HAT 'hood') have their hair cut close so nothing shows through, and the hood's dark rim piece is hidden. This applies to everyone in the realm dressed on the new body.
- **King Karl** (NAMED king): parted hair drawn back into a bun with a gold ring (`bun`), and a crown made in code (`crown`): a gilt band with banded edges set with alternating red and blue stones, eight points each tipped with a pearl, a cross on an orb at the front, over a red velvet cap. The old thin crown band is hidden.
- The minstrels: the harp is held lower and smaller (it hid the harpist's face); the recorder player's hands sit lower on the recorder.

## V285 — the villagers, dressed and at ease (NPCs, part 1 of 4)
Zak: look over all the NPCs — natural standing and moving, in our art style, with variations; then homes at night (guards on shifts), house interiors with rooms and beds, and dialogue that follows what the Knight has done. His choices: in that order; village-themed clothes, the town armour colours for guards, hair and age variety.
- **Village clothes** (body3.js `VCLOTH`, in `folkSpec`): every overworld villager knows their village (world.js `f.town`, the nearest town) and a seed of their own (`f.key`), carried onto the figure when it's dressed on the new body (`K.userData.town`, `vseed`). The named keep their own looks; everyone else is dressed from their village's palette: a top, breeches or a skirt (a robe takes the top's colour all the way down), and shoes in one of three leathers. The old figure's rigid clothes (tunic skirts, robes' skirts, cuffs) take the new colour of the garment they were cut from (`recolorRigid`, colour remap, cloned materials).
- **Guards** (soldier, guard, watcher): their steel in their town's steel, their gold in its gold, the tunic in its tunic colour (from the town armour sets' palettes, `ARMOR.TOWN_PAL`).
- **Hair and age:** styles vary (men parted, cropped or long; women long or cropped), colours from the village's common hair colours, about a third of men bearded, about one in six grey-haired and stooping (not children).
- **Stances** (cast.js `IDLE_STANCE`, `f.idle`): standing about, a villager eases into one of: hands clasped behind the back, arms crossed, arms folded close, hands clasped in front, thumbs at the belt; guards stand square. It eases out when they walk or talk. Every villager breathes and looks about now and then (`f.lookAbout`, `f.breathe`). The angles were found by test lineups (the rig: shoulder y twists the bent forearm inward).
- Not changed yet: folk inside houses and shops, children, the named.

## V286 — home at night: the day's routine, the watch, houses with bedchambers (NPCs, parts 2 and 3)
- **The routine** (new engine/routine.js, `ROUTINE.attach(world)` in luminar.js): every overworld villager (`v:` keys) is given a home — a house or cottage of their own village (nearest first, at most three to a house; `f.home`, `ROUTINE.residents(id)`). Each has their own hour: they leave between ~20:00 and 20:40 (children ~19:12), and come out between ~06:30 and 07:30 (dayFrac 0.832–0.858 and 0.272–0.312). Near you, they walk there: a tile route (BFS over the walkable tiles in a box round both ends, safe diagonals, string-pulled to straight runs) to the door's step (`lv.doorAt`), then fade in at the door; at dawn they step out of it and walk back to their spot. Far from you (>60 tiles) the change is made at once. They stop walking while you talk to them. The story's presence check (core.js) leaves routine folk alone; `ENGINE.talking()` added.
- **The watch:** every guard gets a night partner (`Night Watch`, lazy, same outfit and town, a lantern in hand with a little light). At dusk the day guard walks to the barracks — the town's keep or hall, else its inn — and the night guard walks out from it to the post; at dawn the other way.
- **Houses with rooms** (rooms.js `homePlan`): the stock one-room village home (11×7) is laid out as a house (14×9): a hall with the hearth on the back wall, a hearth rug, the table and three chairs, a cabinet, shelf, dresser, barrel and plant; a partition wall with a doorway; a bedchamber with a bed for each person who lives there (residents plus the people inside by day, not pets; up to four), a chest at each bed's foot, a dresser, a runner between the beds, a window. Mirrored left/right from house to house. Partition walls now get the wainscot, posts and beam on both faces; rugs are drawn full-size with an edge all round (they were shrunk with the furniture and showed gaps).
- **At night the residents are in** (rooms.js, gridRoom): their figures (same outfit, town and seed, so they look as they do outside) stand by the hearth and the table; shown only at night (`ROUTINE.night()`), checked on entering and every second.
- Dialogue at home is a placeholder pair of lines until part 4 (`DIALOGUE.homeLines` if present).

## V287 — word spreads: the townsfolk answer to what the Knight has done (NPCs, part 4)
Zak's choices: before/after their chapel, word spreading, people helped personally, after the game is beaten.
- New engine/reactions.js (`REACT.wrap(f, lines)`, called by core.js `act()` through `RX` before a townsperson speaks, both for the story's lines and their own). A villager (anyone with a town: the overworld folk, the night watch, residents at home) first greets you as things stand, then says one or two of their own lines:
  - their own chapel still bound: fear and hope (and now and then their village's own trouble — the cold in Ironhold's forges, Saltmere's empty nets…), plus the word from elsewhere: nothing yet ("they say the King's sent a knight"), one town freed ("Word came from {town}… was that you?"), or many ("{n} chapels lit again…").
  - just cleansed (the most recent chapel is theirs): overjoyed.
  - cleansed earlier: grateful and at ease, now and then their village's life restored; or, if a side quest in their village is done (`S.sideq`), its giver's name: "{giver} hasn't stopped telling everyone what you did for her family."
  - at home at night (`f.atHomeIn`): welcomed in from the dark (hurried in and the door barred, while their chapel is bound).
  - the Demon King beaten (`S.abaddonWon`): at peace.
  - guards, the night watch and children have their own sets for each case.
  - Lines are chosen by the villager's own seed and move on each time you speak to them.
- Once a villager's village is free (or the game is won), their old lines warning of demons, monsters and danger on the road are left out.
- Residents at home now speak their own lines (the story's for that person, else their outdoor lines).

## V288 — lights out: beds for shopkeepers, innkeepers, households and the royal family
Zak: shops should have a small bedroom and you can wake them grumpily to buy; innkeepers sit by the fire in the evening; named characters with beds go to bed (not people in dungeons); beds in the throne room for the King and a bedchamber for the Princess too. His choices: evening (~19:55) at home sitting or standing, 20:30 to morning in bed; grumpy but they sell.
- New engine/sleep.js: `SLEEP.room(lv, spec, items)` (called by rooms.js at the end of gridRoom and objectRoom, and by the royal chambers), `SLEEP.phase()` → day / evening (dayFrac ≥ 0.83) / night (≥ 0.854, until dawn 0.272).
  - Sleepers: the people of a home or keep, the shopkeeper, the innkeeper, and anyone marked `f.sleeper` (not patrons, bards, strangers, travellers, pets or guards). Each is given a bed (the mattress height found by a ray cast down onto the furniture, ignoring glass, light shafts and anything over 0.9) and a chair (the innkeeper's is the one nearest the hearth), or a place standing by the hearth.
  - Day: back to their own place (or hidden, if they're only here by night). Evening: seated, or by the hearth; a shopkeeper stays at the counter until bedtime. Night: lying in bed (`f.lie`, cast.js 'lie' mode, arms laid down, hat off) under a quilted cover.
  - Waking: speak to a sleeper and they sit up on the bed's edge, grumble (lines for any household, shopkeepers, innkeepers, the King, the Princess), then do what they'd do by day (the shop opens, the innkeeper finds you a room). Back to bed 30 s later.
- **Bedrooms for shops and inns** (rooms.js `addBedroom`): floor 0 of every shop and inn template is widened by 4 tiles with a partition (doorway near the front), a bed, chest, plant, crate and window.
- **The Royal Chambers** (throne.js, new level `keep_chambers`): a door with a royal-arms roundel in the back wall of the great hall beside the dais leads to a 17×9 suite: the King's bedchamber (a great bed under a blue-and-gold canopy of state with curtains tied back at the head, hearth, armour stand, weapon rack, banner) and the Princess's (rose canopy, dresser, books, plants), a royal guard at the door. By night King Karl is gone from his throne and asleep here, and Princess Madison too.
- **Princess Madison in the hall**: by day she stands beside the throne — before she's taken, and again once she's rescued (until the homecoming moves her to the Homestead).
- Not changed: dungeons, the Homestead (its household comes next, V289), keeps and barracks other than the royal chambers.

## V289 — the Homestead household: supper, the fireside, and bed
Zak's choices: Madison after the wedding — about the homestead by day, the whole family at the table in early evening, the bedchamber balcony after, then bed; she and the Knight share the bed and room; beds for visiting companions, the household and pets.
- New engine/homehold.js (`HOMEHOLD.attach(lv,spec,items)` from rooms.js gridRoom for `in:home_house:N`, in place of SLEEP; `HOMEHOLD.phase()` → day / supper (dayFrac ≥ 0.80, ~19:12) / after (≥ 0.845) / bed (≥ 0.875 until 0.272)). The farmhouse's people move between its three floors: each floor has a figure for everyone who ever comes there (their own, or one made for it, hidden when they're elsewhere).
  - Day: everyone as before (their own lines; Father's Demon Hunt still his). Father is home only once Abaddon falls (as before).
  - Supper (floor 0): Father at the head of the table, Mother at the foot (new chairs, drawn in roomlife.js), Grandfather and the twins along the north side, Madison and the night's guest on the south.
  - After supper: Father seated in his chair on the rug, Mother at her spinning wheel, Grandfather and the guest at the hearth; the twins on the window seat upstairs; Madison out on the bedchamber balcony (Psalm 19:1).
  - Bed: Father and Mother side by side in their box bed; Grandfather, the twins and the guest in theirs on floor 1; Madison on her side of the great bed in your suite. Covers drawn over (SLEEP.cover, now with a width); `SLEEP.topAt` measures each mattress.
  - Lines for supper, after supper and waking (each person their own); waking sits them up on the bed's edge, back to sleep ~25 s later.
- **Princess Madison after the wedding** (`S.homecoming`): by day about the house by the hour — floor 0 by the hearth in the morning (baking with Mother), your desk on floor 2 (a letter to her father), the window seat on floor 1 (reading to the twins), floor 0 with Mother in the afternoon — each with its own line plus one of her old Homestead lines. The old always-there figure in the hall (cities/luminar.js) is gone; homehold.js keeps her hours.
- **Guests:** one night in three (`S.day % 3 === 0`) a friend stays: Squire Matthew; after the wedding Sir Joshua takes turns. They come to supper, stand at the fire after, and sleep in the guest bed.
- **New rooms** (roomlife.js GRID):
  - Floor 0 widened to 20: Father and Mother's chamber east of the hall (doorway at row 4): a box bed with panelled headboard, posts, tester, curtains and a striped quilt; the chest at its foot, Mother's dresser, a wardrobe, a rug, a plant, a window. "Look" spot.
  - Floor 1 widened to 18: Grandfather's room east of the landing, with his bed and the guest bed, chests, a dresser, a runner, a plant, a window. The bed spots say whose they are.
  - A basket by the hall fire for the companion (cushion and blanket; "Look" spot).
- SLEEP leaves livestock alone (mule, horse, goat, hen, cow, pig, sheep, ox).
- **The barn, walked into** (Zak's choice; roomlife.js `BARN` grid and `barnPost`, cities/luminar.js no longer turns its door into the menu): 13×9, three stalls along the back with straw, boards, mangers and hay racks, straw nests in the end stalls for companions; a hayloft on posts at the east end (ladder, rail, straw, Hal's cot); bales under the loft and by the wall, a cart wheel, a lantern on the loft post, barrels. The **Stables** menu is now a spot at the stalls. The Old Mule, who stood in the barn as a man, is the realm's rigged donkey in the middle stall ("Pat").
- **Hal the farmhand** (homehold.js `attachBarn`): forks hay by day, sits on a bale by the lantern of an evening (supper and after), sleeps on his cot in the loft (covered); wake him and he grumbles about the mule.
- ROUTINE no longer gives villagers a home in the farmhouse or the barn.

## V290 — Vanquish at Ironhold's war table
Zak: the war-planning table in the Ironhold keep should play a chess-type strategy game, his friend's Vanquish (https://theoriginalkarl.itch.io/vanquish-the-dark-ages), included with permission. His choices: open the game itself at the table; keep its online play as-is.
- `games/vanquish/index.html`: the itch.io HTML5 build (Dark Ages playtest v0.1, one 389 KB page), unmodified; `games/vanquish/README.md` credits it. build.py copies `games/` to `dist/games/`; release.py lists `games/` for the launcher. **Ship: also copy `dist/games` to the site root.**
- New engine/vanquish.js (`VANQUISH.open/close/isOpen`): a full-screen frame over the game with a footer ("The war table, Ironhold Keep — Vanquish, by theoriginalkarl" and "✕ Leave the table"; Esc also closes when the game page doesn't have focus). While open the knight is held (ENGINE.hold) and the realm's master volume eases to 0 (restored on close, not saved to the volume settings).
- roomstyle.js: in `in:ih_keep:*` the war table's front spot is "Plan" (a line about the garrison's carved pieces, Proverbs 20:18, then Vanquish opens); the map's old words move to a "Study" spot on its far side. War tables in other keeps are unchanged.
- What Vanquish does on its own (kept as-is): its saves in this site's storage under `vq-*` / `vanquish-room` (no clash with KLK's); Google Fonts; when online, Firebase from gstatic.com with anonymous sign-in to its maker's project (vanquish-playtest) for online matches, rooms, the ladder, tournaments, in-match chat, feedback reports, and a record of every finished round for balance tuning. Offline (or in the launcher with no connection) the AI, same-screen, campaign, training and armory work.

## V291 — smooth as butter, part 1: measured and fixed
Zak: make it run smooth as butter. Measured first (scratch harness: CPU profiles, per-frame JS time, draw calls and triangles by category, shader-program counts, a ride-and-enter tour logging every frame over 40 ms), then fixed the largest costs.
- **First-run stutter: the road A\*** (roadlife.js). On a first visit the merchants' routes between towns were searched across the whole 760×830 map on the main thread — 12 searches up to 160k steps each, every step calling `world.ground` and `walkTile` (barrier checks) — ~40 s of stalls (40% of main-thread time) until all were done and cached. Only 4 routes are ever found (the other 8 run to the cap and fail, the costliest). Now baked into the build: new `engine/roads_data.js` (`ROAD_DATA`, used when its key matches the map); regenerate by emptying it and copying the localStorage key after a run.
- **Clone stalls** (kit.js): three.js r128 copies `userData` on every clone by JSON round-trip; ours holds groups, figures and materials (`armor`, `castK`, `oldG`, `matOrig`), so cloning serialised whole armour sets and re-encoded their textures as PNGs (`toDataURL`, 8–13% of main-thread time while armour fitted). `Object3D.copy`/`Material.copy` now deep-copy plain data as before and share three.js objects by reference.
- **The light budget** (kit.js `LIGHTBUDGET`): 30 point lights were lit at once in the open world (lanterns, braziers, the night watch, landmarks), so every cel-shaded pixel looped over 30 lights. Every `THREE.PointLight` is now made on layer 30 (no camera draws it); every renderer (subclassed `THREE.WebGLRenderer`) copies the nearest visible lights into a fixed pool before it draws — 2/4/6/8 by tier in the open world, up to 8 in any other scene (the throne hall keeps its eight). A pool that never changes size means no shader is rebuilt as lanterns come and go: programs compiled during the tour 195 → 40, worst frame 2.4 s → 1.2 s (the remaining one is the one-time armour refit after load). world.js's far-object and far-folk layer switches leave lights alone.
- **Villagers** (body3.js): the body under a villager's clothes is no longer drawn (the clothes are shells of its own triangles, so it was drawn twice): ~25k → ~19k triangles each. world.js: folk have a draw distance by tier (26/34/46/60 tiles; layer 5, as cullFar) instead of the whole view.
- **Grass** (style.js): blades drawn once double-sided (both faces take the front's light) instead of twice — half the triangles; the wind shader's per-vertex `inverse()` replaced by a transpose/scale; field size by tier (35%/65%/100%/120%). `GRASS_K` (the world's tufts) follows the real tier — a computer on a software renderer was getting High-density grass on Low (`GFX_GUESS()` in kit.js).
- **Fewer draw calls** (kit.js `mergeByMat`): still meshes sharing a material become one, keeping UVs, colours and indices (not mergeStatic, which drops UVs). Applied to every VILLAGE3 kit house and chapel, every still decor item (not those that animate, use ANIM3 or keep userData — `DECOR_LIVE`), and the sheep's fleece and face. Hearthvale's house and decor calls 657 → 329. `freezeStill` stops per-frame matrix rebuilds for those. `window.NO_MERGE` turns merging off (tests).
- **The outline sweep** (style.js): every 300 ms it walked the whole world scene; now a ~3000-object slice each time.
- Measured on the test machine (software GPU, so absolute frame times are pessimistic): Hearthvale 1092 → 374 ms a frame, main thread busy 65% → 13%; triangles −28% (Low) and −29% (High); memory after GC unchanged (502 → 505 MB). Merged houses, decor and sheep, night lamplight and the title screen checked side by side with V290.
- Next (not done): the knight himself is ~210 small meshes (262 draw calls with shadows) — merging his rigid armour per bone; distant tree LOD; the cloth sim's cost.

## V292 — smooth as butter, part 2: distant trees, doors, the arrival camera, overlapping prompts
Zak: keep the knight as nice as he is (his armour is left alone); go on with the rest.
- **Distant trees** (world.js `geoLo`, `treeList`): each tree kind has a far twin built from the same recipe with coarse primitives (icosahedron detail 0, cones and cylinders of ≤6/5 sides in one band, spheres ≤6×4), drawn by its own InstancedMesh that shares the near one's instance matrices and colours. A chunk farther than `LODR` (20/26/32/42 tiles by tier; `window.__LODR` overrides for tests) shows the far twins (no shadow) instead. Deep in the woods (292,76): tree triangles 339k → 239k at High; side by side at 20/30/∞ tiles no difference was visible.
- **Doors** (core.js `go`): a `go()` that arrives while a transition is finishing (more than 0.3 s after it began — so a double-tap on the same door is still ignored) is kept and taken once the fade is done, unless it's to the level just entered. Before, a door pressed in that window did nothing and needed a second press.
- **Arrival camera** (core.js `snapCam`): `place()` used to set the camera at full distance behind him — often inside a wall — and the follow camera then swooped in as the fade lifted. For the first three frames after arriving the camera now goes straight to its settled place (the wall pull-in `kS` taken at once). Logged camera movement on entering the inn: a glide of 0.09, 0.05, 0.03… per frame before; none now.
- **Overlapping prompts**: hud.js's `body.notouch #mhint` showed the mouse hint even during a conversation (over the dialogue's text on a computer) — now hidden while talking, in mouse-look, and in minigames, as shell.html already intended. lyre.js: the 🎵 button stands at `min(264px, 100vh − 176px)` from the bottom, so on a short screen (a phone held sideways) it no longer covers the top panel's clock and goal.

## V293 — Hearthvale's shop and inn rebuilt (the shops and inns, preview)
Zak's choices: rebuild the rooms (not just repaint); each village its own look; all of wares on display, warm light and fire, lived-in clutter and inn life; Hearthvale's shop and inn first, for his approval, then the rest.
- New engine/pkit.js (`PKIT`): the throne hall's cel-shaded look as a shared kit — `PKIT.mat(col,tex,{ds})` (MeshToonMaterial, three bands, a warm rim), `PKIT.box` (world-sized texture coordinates), `PKIT.beam` (grain along the longest side), and textures painted in code: lime plaster, oak, wide floor planks, fieldstone, leaded glass, patchwork quilt, braided rug, burlap. (engine/paint.js, the hero's PBR surfaces, is untouched.)
- New engine/tavern.js (`TAVERN`): `TAVERN.on(spec)` for `in:shop:0`, `in:inn:0`, `in:inn:1` (Hearthvale); rooms.js `objectRoom` then takes its shell from `TAVERN.shell` and each furnishing from `TAVERN.O` / `TAVERN.WALL` (the old pieces for anything not rebuilt), and calls `TAVERN.after` last. Collision, people, spots, the keeper's trade, beds, sleep, doors and stairs are as before (the old shell is built and its look removed, so its doors, stairs, clamps and camera rules stay).
  - Shell: wall runs as single plaster blocks; on every inner face a fieldstone plinth, a sill rail, posts every two cells, a wall-plate, braces corner to corner in alternate bays and mid-rails (not behind windows, the hearth or wall shelves); a plaster ceiling between joists with two great beams; the doorway framed in oak with the day beyond; oak stairs with a stringer and newel, the down-stair a railed hatch; wrought-iron lanterns. Merged by material and frozen.
  - Furniture: trestle tables, ladder-back rush-seated chairs, wing chairs, high-backed settles, a panelled bar with tankards, a jug and a candle (the store's counter adds brass scales, bread and cheese), banded barrels (a barrel of apples in the store), casks on cradles, slatted crates of apples and turnips, burlap sacks, potted herbs, a braided rug, runners (colours muted toward brown), box beds with patchwork quilts, iron-bound chests, washstands, an iron cartwheel chandelier of candles, iron sconces, store shelving units of crocks, cloth, baskets, candles and rope, wall shelves, the store's display tables (cloth, baskets of apples, loaves, crocks, cheeses).
  - Wall pieces: deep leaded windows with sills, reveals, open shutters and a pot of herbs (one glass and sunbeam material a room, honey by day and deep blue at night, beams fading); the inglenook hearth (stone breast to the ceiling, mantel beam and shelf with candlesticks, pewter plates and a jug, logs on a bed of ash and embers, additive flame tongues, a glow on the fireback, a crane and cauldron, fire irons, a log basket, a flickering light); casks with taps on a shelf under a line of hops; a long-case clock with a swinging pendulum.
  - `TAVERN.after`: herbs and garlic hung from the joists; a candle on every table, mugs at the inn and bread on the store's; at the inn the patrons (and strangers) sit at the nearest free chairs facing their table, and a **Serving Girl** (new, `peasantF`, three lines) carries a tray between the bar and the tables (a grid search over open floor, a pause at each, she stops while spoken to).
- Not yet: the other nine villages' shops and inns (each to its own look), and the other shop kinds (forge, fish market, bazaar, fine goods) — after Zak approves this one.


## V294 — shops and inns you can spot (storefronts and map icons)
Zak: "make the store in Hearthvale more noticeable, maybe mark store and inn on the map as well in each village".
- New engine/storefront.js (`STOREFRONT`), built after tavern.js. `kindOf(b)` from `WORLD_DATA.interiors[..].theme` and `siRoom[0]`: inn, shop (plain), smith (forge), fish, bazaar, fine. Icons drawn in code on a 48 px canvas (round parchment badge: sack and coin, tankard with foam, anvil and hammer, fish, spice jar, gem) — no emoji fonts.
- `STOREFRONT.dress(b,par,lv,AN,y)` from world.js `buildHouse` for every shop and inn (all 19), placed by `lv.doorAt(b)` (faces out of the door, N/E/W/S): an iron bracket and strut, a signboard (oak edge, both faces painted with the village's `siTown` colours, the picture and the kind lettered) that swings gently on its chains (kept out of the merge), and a lantern across the door. Shops: a striped awning (village colour and cream, 7 stripes, scalloped valance, a rail in the trim colour) sloping from under the eaves out to two oak posts 1.6 m from the wall, two stacked crates and one more of wares (colours by kind), a hooped barrel with a basket. Inns: a bench and a hooped barrel. Still parts merged by material (`mergeByMat`) and frozen.
- Minimap: the realm's pins now include every shop and inn as its icon (r 5.5 px, drawn under the town pins). ☰ Map: `.pin.shopi` buttons with the icon (15 px); tapping one shows "🛒/🛏 name — town" in the tip. The legend shows the two icons.

## V295 — every door on its path; footpaths to the houses off the lanes
Zak: make sure the houses' and stores' doors face the path, and give those off the main path a path to their door.
- New tools/doorpaths.py (run last by biomes.py; also runs alone on data/built/head.js and is stable when re-run). For every building but the treehouses, cave houses, Andean houses, stilt houses, the Homestead and Stormgate's keep and cathedral, it tries the doorstep outside the middle of each side and searches (BFS, level ground only, around buildings, decorations, signs and villagers, up to 34 steps) for the nearest lane tile — path, cobbles, door tiles, steps or planks, in a run of at least 12 joined tiles, so a neighbour's lone doorstep doesn't count. The side with the shortest way wins (a tie keeps the current side, else the south). It writes `b.face = {dir, tx, ty}` for N/E/W doors and lays the way as footpath (tile 2) over grass, sand or snow; a lone south doorstep left against a wall goes back to grass. The menu map's picture is repainted for the changed tiles.
- Result: 69 doors south, 10 north, 8 east, 13 west; 114 footpath tiles laid. Two chapels (Crystalpeak's, Shadowmere's) have no level way and keep their doors.
- engine/world.js: `FACE` now comes from `b.face` (the old rule that turned houses toward the town's centre — often away from their lane — is gone). doorAt, the door spots, ROUTINE, the interiors' exits and the storefronts all follow it.

## V296 — every village's shop and inn rebuilt; a home and a bed for everyone; the errand-askers wait on benches
Zak: give the other villages the Hearthvale interior treatment; make sure every villager and family has a house to go home to at night, the quest people too — doing something outside (sitting) until their quest is done, then home at night; anyone rescued needs a bed in the right house.
- **tavern.js**: `TAVERN.on` now answers for every shop and inn (`spec.theme` shop/inn). cities/luminar.js passes `town` in the spec. Each village has a style (`STY`): walls (plaster, fieldstone, logs, adobe, ashlar or boards) and their tint, frame timber, floor, hearth stone, whether the walls are timber-framed (`timber`, off for stone and adobe: no posts or braces, just the plinth and wall-plate), and what hangs from the beams (`hang`): herbs (Hearthvale, Ashfield), iron lamps (Ironhold), nets with floats (Saltmere), pine boughs and cones (Thornwood, Crystalpeak), strings of red peppers (Dusthaven), small banners in the town's colours (Stormgate), marsh lanterns (Shadowmere). The bazaars' low tables, pots, rugs and the fine shop's carpets and chandeliers keep their own pieces. The serving girl says "town", not "valley".
- **pkit.js**: new painted textures `ashlar` (dressed stone in courses), `flags` (flagstones), `tiles` (terracotta squares).
- **routine.js**: treehouses count as homes (they go in at the foot of their tree's ladder); the Homestead's farmhands are given the barn. Each house sleeps four, less those inside by day (`beds()`). The errand-askers (`f.quest`, from sidequests.js) are given homes too, with a bed for the one they lost; until their errand is done (`R.gate`) they stay out. `ROUTINE.adopt(f, mate)`: the rescued person, once home, keeps the asker's house and hours. Quest folk are never treated as guards. Checked: every villager and errand-asker in every town has a house; at most four to a house.
- **sidequests.js**: each asker sits on a bench at their spot (`benchAt`: planks on trestles, a lantern at one end lit at night), facing the town; the rescued sits beside them on it. After the errand they keep the day there and walk home at dusk.
- **rooms.js / sleep.js**: a resident who isn't home yet (`f.away`: still waiting on an errand, or still lost below) stays out of the house at night instead of appearing in bed.
- **homehold.js**: the barn's farmhands sleep on straw pallets by the bales at night.

## V297 — the ground under Crystalpeak (chunks nearest first)
Zak: going to Crystalpeak, the floor goes invisible and he can see through the mountain.
- **Cause** (world.js `lv.follow`): the land is built in 16-tile chunks, two every sixth frame, in the order the chunks were made (west to east, north to south), not by distance. After a long jump (fast travel, a far door, a quick ride) ~80 chunks within view wait to be built, and the one under you could be among the last. Meanwhile the far-country mesh is cut away in a circle round you (it expects near chunks there), so you stood over nothing and saw through the mountain. Reproduced at Crystalpeak's plaza: after 12 s the eleven chunks round the knight were still unbuilt.
- **Fix:** each step, the unbuilt chunks within reach (1.6 chunks) are built at once; of the rest, the two nearest are built next. Same scene after the fix: every chunk round the knight built and dressed, the town and its terraces drawn.
- **style.js:** the painted look's `vArtW` varying and `artGrade` are now only declared for Lambert/Phong shaders. Declared in every shader's common block, it broke the bloom pass's blur ShaderMaterials ("FRAGMENT varying vArtW does not match any VERTEX varying", five programs on every load).

## V298 — benches and wares at the folk's size, out of the doorways
Zak: some of the furniture and benches get in the way of doors, and they're scaled to the regular size, not the downscaled character size.
- Measured: outdoors the knight and villagers stand ~1.3–1.5 tall (scale 0.45); indoors ~1.9 (scale 0.68). The V294/V296 outdoor pieces were made for ~1.8-tall people.
- sidequests.js `benchAt`: the bench (and its lantern) at 0.7; the asker and the rescued sit 0.56 apart on it. `spotNear` now refuses a spot within 3.6 of any door step or within 1.6 of any building's walls.
- storefront.js: crates of wares, the barrel and its basket, and the inn's bench and barrel at 0.7 (`WS`), set where they were beside the door; the signboard, lantern and awning are unchanged (they hang from the wall above head height).
- roomlife.js `spot()`: a spot whose place is under furniture moves to the nearest open floor within 2.6 (an audit of all 128 interiors found 30 "Look out" window spots behind dressers and shelves; doors, stairs and exits were all reachable).
- tavern.js: the shop's apple barrels aren't placed within 3 of the door you come in by.

## V299 — the village homes in the painted style; nobody boxed in
Zak: homes next (option 1), and fix the people who can't be reached at the same time.
- **tavern.js** `TAVERN.home(spec)` answers for village homes (theme 'home', not the Homestead or Robby's); rooms.js `gridRoom` then takes the shell from `TAVERN.shell` (the village's style, as V296) and these tiles from the painted kit: 40 table, 41 chair (facing its table), 42 bed (one or two tiles, patchwork quilt in the house's blanket colour), 44 shelf (north wall), 45 hearth (the inglenook, back wall), 48 barrel, 49 plant, 66 chest, 51 window (north wall, day glass and sunbeams). Cabinets, dressers, racks, armour stands and banners keep their pieces. `TAVERN.after` hangs the village's herbs/nets/peppers… from the beams. The wall pieces take a `z` (`wallShelf`, `window2`, `hearth2`). The shell treats a hearth or window in the outer wall as wall (no hole), and keeps braces off it. cities/luminar.js passes `town` to homes.
- Rugs (tile 13) muted toward brown in the painted rooms. Dusthaven's tile floor toned down.
- **homePlan:** the fourth bed stood in the chamber's doorway (bed at 9,5 against the partition door at 8,5): beds now at (9,1) (11,1) (11,5) (12,5), the way in clear; the corner window over the shelf is gone.
- **rooms.js `unbox(lv)`** (gridRoom and objectRoom, before SLEEP): a search from the door (the nearest open floor to the spawn and the stair landings) marks what you can reach; anyone standing elsewhere (not a keeper behind his counter, not seated or abed) steps to the nearest reachable floor, and "Look…" spots move likewise. Hannah of the Warm Hearth (cp_home1) and Widow Esther (sh_home1) had been placed outside their 9×5 rooms. Audit of all 128 interiors after: everything reachable but the Hearthvale shopkeeper, who serves across his counter as designed.

## V300 — the special shops in the painted style
Zak: yes to the next steps (special shops, then each inn its own layout, then the quest-givers' pastimes).
- New engine/shops2.js (after tavern.js): painted versions of every special-shop piece, added to `TAVERN.O` / `TAVERN.WALL` on the old footprints (tavern.js now exports `TAVERN.KIT`: G, MAT, M, T, box, beam, K, barrel, cask, crate, sack, table, counter, bar, plant, hex, mute).
  - Smithy: `furnace` (fieldstone stack, dark mouth, additive coals, embers and flame tongues, a tapering hood and flue, flickering light), `bellows`, `anvil` (stump, horn, hammer, tongs), `trough`, `quench` (a barrel of water and tongs), `rack` (swords), `plate` (armour on a stand, facing the room), `blades`, `grind` (a turning grindstone), `coal` (heap and shovel), wall `tools`.
  - Fish market: `ice`/`icetable` (stalls of crushed ice with fish and slate boards), `trap` (lobster pots), `buckets`, `floats` (a line under the beams), wall `nets` (a painted net texture, draped, with floats) and `swordfish` (mounted on a plaque).
  - Bazaar: `low` (stalls of brass pots, cloth bolts, cups, a lamp), `spice` (baskets heaped in cones), `rolls` (rolled carpets), `cushions`, `brass` (pierced lanterns, glowing, swaying), `pot` (great jars), `lowtable` (brass tray, teapot, tea glasses), `rugs` (a painted Persian rug), wall `carpetw`.
  - Fine shop: `gilt` (gilded counter), `silk` and `perfume` (gilt-topped cabinets of silks and glass bottles), `vitrine` (glass cases of rings, gems and chains on velvet), `palm`, `carpet` (bordered, in the town's colours), `chandelier` (two gilt tiers of candles and crystals), wall `banner` (with the town's sign) and `tapestry`.

## V301 — each inn its own common room; the errand-askers at their work
- New engine/innplans.js `INNPLAN(town)`: a common room per village (towns 1–8; Hearthvale keeps `siRooms.inn0`). Each keeps the bar and keeper (bar 5,2 w6; keep 7,1), the stair (14,1), the door (7–8 on the south wall), the bard's corner (1,9), the notice board, and the way to the keeper's room (14,8) and from the door clear; the rest differs: Ironhold two long `btable`s with chairs and two `wheel`s; Saltmere small tables, a `booth`, a barrel, `floats` on a line and `nets` on the wall; Thornwood one great board down the middle; Dusthaven `rugs`, `cushions`, two `lowtable`s, a row of `brass` lanterns, jars and a hanging `carpetw`; Crystalpeak armchairs by the fire and a long pilgrims' table under a wheel; Ashfield tables in rows; Stormgate booths both sides, a `carpet` and two gilt `chandelier`s; Shadowmere a booth, two tables and `brass` lanterns. cities/luminar.js uses it for floor 0. Patrons sit at the nearest chairs as before.
- sidequests.js `pastime()`: by the asker's name — Brother/Sister: kneel (`f.kneel`, cast.js now passes 'kneel' to the rig) at a wayside cross with a lit candle, hands together, head bowed; the baker: stands at a little table kneading dough (the dough works with her hands); fisher-folk / foragers / traders (and Old Peter, Old Mordecai, Old Gideon): sit on a crate mending a net or sorting a basket; Sergeant/Captain/Corporal: the guard stance with a planted spear; the seamstress: sews on her bench; everyone else: the bench. Hands work through `f.pose` (not while talking or walking). routine.js: `f.seat` may be 'sit' or 'kneel', resumed when they come back out.
- tavern.js: the hanging garlic is tan, not white (close to the camera it read as a white blob).

## V302 — liveries come off cleanly
Zak: the Armour of God livery's cape and wings don't fully come off when you switch back.
- armor.js `liverySync`: changing livery used to set only the new livery's own slots, and changing to a livery with no armour set (Azure) changed nothing. So the Armour of God's hood-slot wings stayed under Champion's, and under Azure the whole set stayed. Now, when the livery changes, every slot still wearing the old livery's piece goes back to what was worn before it was put on (`G._lvPrev`, saved when a livery set goes on; plain/default if none), and then the new livery's set goes on. Checked: Glory → Champion's (no Glory piece left), → Azure (back to the starting armour: same pieces and mesh count as before Glory).

## V303 — village signs where the road comes in
Zak: signs for the towns next to the entrance of each village; no gate needed (most villages have no fence).
- New tools/townsigns.py (run by biomes.py after doorpaths.py; stable when re-run). For Hearthvale, Ironhold, Saltmere, Thornwood, Dusthaven, Ashfield and Shadowmere: the built-up area is every tile within 5 of one of the village's houses; from the road tile nearest the middle (on the realm's road network, a joined run of ≥300 road tiles) a search along the roads (within the village's radius + 26) finds every road tile well out past the houses, and traces each back in; where its road first enters the built-up area is a way in (the tile just outside, and the road's direction). The ways with the most roads behind them win, at least 8 apart and a third of the village's radius from its middle, up to three. The sign goes 1–4 tiles out along the road, 1–3 to one side on level open ground (not water, not by a house, decoration, sign or villager), as a sign tile (16), its words in `WORLD_DATA.signs` and its turn (to face along the road) in `WORLD_DATA.signAng`. The village's old board is taken up (the tile back to ground). Placed: Hearthvale 2, Ironhold 2, Saltmere 1, Thornwood 2, Dusthaven 2, Ashfield 2, Shadowmere 1. Crystalpeak, Stormgate, Hellgate and the Homestead keep theirs.
- world.js: a sign with a `signAng` stands where it was put, turned so (no stepping out toward the road); town signs are drawn at 0.8 (the folk's size).

## V304 — Crystalpeak's ground, the real cause
Zak's photo (V303): on Crystalpeak, floating grass and boulders, rock and stair columns standing in the air, the land above seen from beneath.
- Cause (world.js `lv.follow`): each chunk's meshes are switched on only if `frus.intersectsSphere(ch.sphere)`, and that sphere sat at height 1 with radius 12 (CHUNK×0.75) for every chunk. On Crystalpeak (land 15–38 up) and Hellgate's mountain, a level look at the knight left those spheres below the view frustum, so the ground, trees and rocks of the chunks round him were turned off (the grass field and a few things in the scene directly stayed). V297's nearest-first build fixed a different, real hole; this is what Zak was seeing. Reproduced with the follow camera level (pitch 0) at the plaza in V303: the town and the ground under him missing; after: present.
- Fix: `buildChunk` sets the sphere from the chunk's own heights (EH sampled every other tile): centre at the middle of its height range, radius `hypot(CHUNK×0.75, range/2 + 14)`.

## V305 — mountain ground kept on screen (hardening)
Zak (V304): moving the camera up or down still makes things invisible on Crystalpeak (every graphics setting). Not reproduced here: the plaza, the stair road, level/up/down, early and late-game saves (ch2, ch18), V304 and this build all draw the ground.
- world.js `fitSphere(ch)` (called in `lv.follow` once a chunk is built; `buildChunk` resets it): the chunk's view ball is measured from what it holds — every terrain mesh, and every instance of the instanced trees, rocks and tufts (each geometry's ball moved by its instance matrix) — replacing V304's estimate from tile heights, which could fall short of the mountainside skin.
- The chunk's own meshes (`ch.ims`: ground, relief, instanced dressing) are now culled only by that chunk test (`frustumCulled=false`, bounding spheres recomputed after building). Three.js's per-mesh test used each geometry's ball as first measured, which may predate the land's final shape — a cause that would show only at some camera angles.
- If it persists: the browser console (F12) will say whether the GPU rejects a shader.

## V306 — village nights
Zak chose night life (lit windows and lanes), then something to do in the inns.
- New engine/nightlife.js (`NIGHTLIFE`): village3.js tags its kit glass material (`userData.glass`) and hands each built house (not chapels) to `NIGHTLIFE.windows(b, H)`, which keeps its glass meshes. `NIGHTLIFE.tick()` (world anim, twice a second) swaps each house's glass to one of two warm basic materials, or back: inns lit from dusk (dayFrac ≥ 0.79) to dawn (0.272); shops 0.79–0.875; homes from dusk while anyone lives indoors or a resident (ROUTINE) is home (`R.ph==='in'`), dark in the small hours (0.94–0.235), lit again before dawn. Houses let go with their chunk drop out.
- New tools/lanelamps.py (run by biomes.py after townsigns.py; stable): 'lantern' decorations (lit by DAYNIGHT: glow by night, a halo, the nearest four with real light) beside the lanes in each village except Stormgate, Hellgate and the Homestead: level open ground next to a road tile, inside the built-up area, ≥7 from any lantern, ≥2.2 from any door step, not by water or anything placed; nearest the middle first, about one per two houses (marked `lane`, replaced each run). Placed: Hearthvale 7, Ironhold 6, Saltmere 6, Thornwood 2, Dusthaven 5, Crystalpeak 1, Ashfield 4, Shadowmere 2.
- storefront.js: the door lantern uses the shared glow material (dark glass by day, lit at night) and has a halo.

## V307 — the inns: dice, draughts, and the bard's sing-along
Zak's choices: friendly games, no betting; both dice and draughts; the bard takes requests, the whole inn joins in with the words shown.
- New engine/innlife.js (`INNLIFE.attach(lv, spec)` from rooms.js objectRoom after TAVERN.after, for an inn's common room): the patrons (not a hooded stranger or anyone with business of his own) answer with a sheet: 🎲 Dice / ⛀ Draughts / 💬 Talk; dice and a cup sit on one patron's table, a board on another's (tavern.js keeps `lv._tabs`). A panel over the game (`#innPane`, Esc or ✕ closes; the knight is held while it's open).
  - Dice: best of three hands; roll three, tap to keep, re-roll the rest once, stand; then he rolls and keeps (pairs, runs, high dice) and re-rolls once. Ranks: three of a kind > a run > a pair > nothing; ties by pips; a tied hand is played again.
  - Draughts: English rules on 8×8; you're light, moving up and first; captures compulsory with multi-jumps; crowning ends a jump; legal targets shown in green. His move: of his legal moves, the one whose worst reply leaves the best material for him (one-ply lookahead with a little randomness).
  - Three games won at an inn (`S.innWins[level id]`): a toast, the journal, 60 XP, and his greeting changes.
- The bard's sheet (lyrebook.js bardMenu, in an inn) gains "Ask for a song — the room sings along": the MINSTRELS tunes. minstrels.js `request(i, lv)` plays one tune twice through and then rests (`req`); sound.js keeps the band on (heard nearer the bard, `lv.bardAt`) and the inn's own music off while it plays. Everyone seated and the bard sway and nod in time (`MINSTRELS.beat()`), and the verse's words (two verses each, all public domain: Kethe 1561, Newton 1779, Dix 1865) are shown line by line along the bottom of the screen.

## V308 — Lumenfire at the inns
Zak's request: add his Lumenfire (made in another chat) "as if it's on the table and real pieces in the desired art style are being moved". His choices: a board in every inn; 1v1 and 4-player; carved figurines.
- New engine/lumenfire_rules.js: his prototype's rules engine (`Lumenfire`) and computer players (`LumenAI`) taken unchanged from the artifact's scripts (only the export target set to `window` first). Played with the "v0.2 Knights of Luminar" preset (single-piece turns, engagement, flanking, Torchbearer pin 2, Ranger pin/melee, any carrier ignites, flame returns home, Faith blessing, Ranger as flex, 5 rings; 12 spokes for 2 players, 20 for 4; last one standing; 150-round draw).
- New engine/lumen3d.js (`LUMEN3D`): the table, drawn through the game's own renderer while `window.BOARD_UP` (core.js frame() idles as it does for the title; the game's HUD hidden, the knight held).
  - The board: a 10-unit box board whose face is painted on a canvas from the prototype's drawing (leather frame, twin gold cord, quatrefoil bosses, parchment and stains, compass points, house washes, ruled roads, the sun; the title turned to read from your seat). Stone tiles, the gilt centre with its flame, and a toon-carved castle (towers, roofs and pennant in the house colour) at each gate, with a ring round the gate space; a burned castle goes black and burns. A plank table, candle (flickering light), tankard and dice cup.
  - The figurines, built from lathe and primitive shapes with PKIT toon materials and an inked outline: a round base in the house colour with a gilt rim; Torchbearer (robe, torch alight only while he holds the flame), Valor (plumed helm, sword raised, leaning into the charge), Guard (kite shield with a gold cross, spear), Faith (cream robe, stole, halo, cross staff), Templar (great helm, cream tabard with the house cross, sword point-down, a little larger), Ranger (cloak, hood, bow, quiver). Another's carried flame floats over its carrier.
  - Play: tap (or click) a piece; gold marks where it can go, red rings and a chance-to-kill label (`LumenAI.pkill`) mark whom it can strike, green whom it can bless. A Valor moving next to an enemy is set down there and waits for a target or "Move without attacking". Light the castle, Take up the torch, Pass, Put it back. Moves hop space by space along a free path; melee lunges, a Ranger shot flies an arrow; the dice (attack vs defense, hits gilded) are shown, then a fallen piece topples and is laid beside the board. The computer houses play 'balanced' (1v1) or 'turtle', 'balanced', 'rush' (4 houses), half a second apart; quicker once you're out. Drag to orbit, wheel/pinch to zoom, ⟲ to return to your seat, 📜 Rules, ✕ Leave (asks if a game is under way). End panel: play again, look at the board, leave.
  - A win goes to `INNLIFE.won` (now exported), like dice and draughts.
- innlife.js: every inn gets a board on a free table nearest the middle of the common room (tavern.js `_tabs` now carry w/h so the board sits along the table, clear of its candle), or, where an inn has no tables (the Oasis Rest's cushions), on a low stand; its "Play" spot is on free floor beside it. The patrons' sheet gains "🔥 Lumenfire". Opponents are named from the room's patrons (generic names become "the patron", "a regular", "an old soldier"…).

## V309 — market day
Zak's choices: once a week in each village, staggered; rare goods only that day, local specialties, folk on the green, fair games (no betting); the map and the journal tell you when.
- New engine/market.js (`MARKET.attach(world)` from cities/luminar.js after ROUTINE; build order after routine.js).
  - The week: `S.day % 7`, day 1 a Monday, 0 the Lord's Day (no market). `SCHED`: Hearthvale and Stormgate Monday, Ironhold Tuesday, Saltmere and Ashfield Wednesday, Thornwood Thursday, Dusthaven and Shadowmere Friday, Crystalpeak Saturday; open dayFrac 0.29–0.75 (7:00–18:00).
  - The ground (`findGround`, at attach): round level open ground (radius 5, 4, 3.2 or 2.6 tiles; every tile walkable, within 0.45 of one height), with a lane within two tiles, clear of doors (r+2.2), errand-askers' benches, any decoration or sign, and livestock (r+5); scored by distance from the town's middle plus 3.5 a step smaller, searched out to 30. Found: Hearthvale 3.2, Ironhold 2.6, Saltmere 2.6, Thornwood 2.6, Dusthaven 3.2, Crystalpeak 5, Ashfield 5, Stormgate 3.2, Shadowmere 3.2. The layout scales to the ground (pieces not below 0.72).
  - Built when the market is open and you're within 90 tiles; taken down (folk, spots, meshes) when it shuts or you leave. Four stalls (DECOR_KINDS marketStall, farmStand, awning, marketStall) on an arc facing in, each with its keeper behind; the pedlar's covered wagon (canvas tilt on hoops, wheels, shafts, wares at the back); a ring-toss booth, a strongman post with bell and mallet, an archery butt; six poles of bunting in the village's colours (pennants stir); a juggler with three balls in the air; 3–6 townsfolk wandering between points of the square, pausing, and 1–2 children running. Stalls, wagon and booths are solid (`W.canMove` wrapped). Folk are lazy and woken three a pass within 48. A toast the first time you come near a market each day.
  - Specialties (`SPEC`): each village's keeper sells a new food of its own (registered in `SYS.POTIONS`: honeyCake, smithStew, smokedHerring, forestBerries, spicedTea, mountainTea, emberLoaf, eelPie, royalSweets) and two other goods below their usual price.
  - The pedlar (one of four, by day and village): three Homestead decorations from `RARE` (new `mk_*` entries in PASTIME_DATA.trade.decor, built by the existing DECOR_KINDS: hsSkep, farmStand, awning, brazier, cairn, logpile, haystack, summitCross, camel, barrel), chosen by day and village, plus one Elixir of Renewal (95g) and one Greater Healing (44g); each sold once per market (`S.mkBought`). Decorations go to `S.homesteadDecor.inv` (placed from ☰ Home on your land).
  - Fair games (in the inn panel, `INNLIFE.open` now exported with `shut` and `btn`): Ring Toss (a marker sweeps under five pegs; six rings, three ringers wins), Test of Strength (a meter rises and falls; past 92% rings the bell; three swings), Archery Butts (a swaying sight; five arrows, 30 points wins). Free. First win at each game in each village: a blue ribbon (`S.fair.ribbons[town:game]` = the day), 25 XP, a journal entry; later wins: that village's food.
- The calendar: written to the journal once (`S.mkCal`). Maps: the ☰ Map shows a market icon at every market (larger and ringed gold on its day; the tip names its day), the legend names today's markets; the minimap shows today's.

## V310 — the knight's rooms: a quiet library, and the balcony out in the world
Zak: "not a place of the knight's glory, but homely and restful — a cozy library with any journal entries and scriptures, a warm place for the princess and knight to rest"; things appear as earned; "the balcony actually overlooks the Homestead".
- New engine/homelib.js (`HOMELIB`; build order after homehold.js).
  - `HOMELIB.room(lv, L)` from roomlife.js HOMESTEAD.post, floor 2: two open bookcases along the south wall (x 2.05–5.95, 8.05–11.0; backs, sides, dividers, four shelves of books in leather colours, a candle on top). On the first, the knight's journal: one gilt-banded volume per six journal pages (up to 24) on its top shelf; "Read" opens JOURNAL. The second: "Browse" the family's books (four short readings). Before the fire: a braided rug (four rings), a low table with a teapot, two cups and a slice of cake, a footstool, a knitted blanket on the far armchair, candles on the mantel, a basket of logs. The latest eight gathered verses hang framed and lettered on parchment (canvas texture) over the bookcases and above the mantel ("Look"). The glazed double doors in the south wall (sky-blue by day, amber at dusk, deep blue at night) lead out: "Balcony".
  - The verses: `ENGINE.speak` is wrapped; any line with a Scripture reference (book list, `Book c:v`) is copied with its quoted text (same line, or the line before) into `S.verses` [{r,t,w (who/where), d (day)}], once per reference (backfilled from the journal once). `verses()` joins these to the codex (`S.codex.seen`). The house's own lectern (cities/luminar.js, the codex) now opens "📜 Verses gathered on the road" (all of them, newest first, where and when).
  - roomlife.js floor 2: the bookcase tiles (2–5,7) (8–10,7) are furniture; the indoor balcony (rows 8–10 and its table, chair and planters) is gone.
  - homehold.js: the Princess's evening ('after') place is the far armchair by the fire, seated (was the indoor balcony), with fireside lines.
  - `HOMELIB.attachWorld(world)` from cities/luminar.js: the farmhouse's real balcony (built by world.js _farmhouse2 over the porch) is stood on. "Balcony" sets `S.onBalc` and goes to the world on its deck; while on it, `world.ground` returns the deck (door ground + 1.79) within the balcony's rectangle and `world.canMove` keeps you on the deck; the farmhouse's own door below is hidden. Spots: "Go in" (back to the suite by the glazed doors) and "Sit" at the little table (a line by day or by night). Leaving the deck any other way clears the flag.

## V311 — polish: Lumenfire and the markets
- lumen3d.js: move targets are a bright ring, a pale centre and a gold octahedron gem bobbing and turning over each space (`userData.bob`); highlight meshes dispose their geometry too. ⏩ button (`SPD` 2.2×, saved in localStorage `klk_lf_fast`): tweens, the dice tray and the computer's delay all run faster. Taken pieces lie on the far half of the table beside the board (x ±5.35 + 0.45 a column, z 0.4 + 0.52 a row; red/green left, blue/purple right), in view from your seat.
- market.js `findGround`: door clearance r+1.3 (was r+2.2), decorations r+0.4 (was r+0.8), level within 0.6 (was 0.45); radii 5, 4.4, 3.8, 3.2, 2.6; score = distance + 7 per step smaller + 3 per tile beyond 12 (keeps markets in the village). Now: Hearthvale 4.4 (the green), Ironhold 2.6, Saltmere 2.6, Thornwood 5, Dusthaven 3.2, Crystalpeak 5, Ashfield 4.4, Stormgate 4.4, Shadowmere 3.8.
- Tried and backed out: letting the camera pass inside the farmhouse behind the balcony (the house's inside faces filled the view); the balcony keeps the close camera.

## V312 — Christmas in Luminar (real calendar)
Zak's choices: Advent to Epiphany on the real calendar; villages decorated; nativity at the chapels; a candlelight service on Christmas Eve; gifts for the villagers; a Christmas-morning surprise.
- New engine/xmas.js (`XMAS`; build order after homelib.js; `XMAS.attach(world)` from cities/luminar.js after HOMELIB).
  - Season `on()`: from the first Sunday of Advent (the Sunday 21 days before the last Sunday before 25 December: 2026-11-29, 2027-11-28, 2028-12-03) to 6 January, by the computer's date; `eve()` 24 Dec; `day()` 25 Dec–6 Jan. `window.XMAS_DATE` or `?xmas=YYYY-MM-DD` overrides (tests). Per-season state `S.xmas` {y, gifts, given, svc, opened}, reset each year.
  - Built in the world once in season (hidden out of it): a wreath (torus, red/gold berries, a red bow) and a greenery swag (tube along a sag, red ends) over every village door (doorAt; not chapels, Hellgate, treehouses, caves, the Andean houses, the barn); a Christmas tree (`tree()`: tub and trunk, four fir tiers, baubles, 40 little lights that twinkle at night, a gold star, four parcels; also `DECOR_KINDS.xmasTree` and Homestead decor `xm_tree`) on open ground near each village's middle (clear of doors, decorations and the market ground), and the gift-maker's table beside it ("Gifts": 5 for 10g, 15 for 25g).
  - The stable (`nativity()`, scale 0.85) beside each chapel's door (to whichever side has open ground), shown once that chapel is cleansed: posts, a board back, thatch roof, straw; the manger with the swaddled Child and a gold halo; Mary kneeling (blue), Joseph with a crook staff, a shepherd holding a lamb, the ox and the donkey lying down; a lantern (its light and the star lit at night). "Look": Luke 2:7.
  - Christmas Eve, in-game evening (dayFrac ≥ 0.72 or < 0.08), within 60 tiles of a lit stable: nine villagers with candles in a half-ring facing it and Brother Anselm beside the manger; "Attend": he reads Luke 2:8–11, 13–14, then Silent Night (added to `MINSTRELS.SONGS`: Gruber 1818, in C, 3/4, chords C/F/G; words Mohr tr. Young 1859, two verses, also in `INNLIFE.WORDS` so the inn bards take it as a request) plays from the stable (`W.bardAt`), the words captioned line by line, the gathering swaying; a toast and, once a season, a journal entry.
  - Gifts: while carrying gifts, any plain villager (has a town; no quest, errand, market role or action of their own) within 14 who hasn't had one this season gets label "🎁 Give" and an action: a gift chosen by their seed (a carved star, honey, red mittens, a tin whistle, sugared plums, a brass bell, a beeswax candle, a wooden horse) and thanks (children, guards and others have their own lines). No reward.
  - The farmhouse hall (in:home_house:0; its lazy maker wrapped, re-wrapped if remade, or dressed if already up): a 1.65 tree on open floor; from Christmas morning "Open your gifts" (once a season): three Christmas cakes (new `SYS.POTIONS.xmasCake`, +60 HP), a Christmas tree for the yard (Homestead decor), the twins' drawing, a letter from Tobias, and (after the wedding) a book of psalms from the Princess; a journal entry.


## V313 — the Shadow Imp takes wing (dynamic boss movement, form 0)
- New `engine/bossmove.js` (BOSSMOVE), loaded after bossfight.js. Form 0 only for now (`IMP` tuning: perchAlt 2.9, sorties by phase 0.34/0.5/0.62, bolts 3/4/5, boltSpeed 0.17, boltDmg 0.75, downT 170).
- bossfight.js: new mode `air` handed to `BOSSMOVE.tick`; stalk walks faster (×1.35) with `pose='prowl'`; when idle runs out it may `takeoff` (cooldown 6.5 s after landing). `BOSSMOVE.bolts(K)` ticks every frame; `settle(d)` drops it from the air if anything else takes its mode. Exports `_paint/_place/_fill/_fire/_fade` for the dive's floor line. `end()` resets it.
- The sortie: launch → bezier flight to a wall perch (ray-cast from the centre; perches near a lit lamp are favoured) → cling, scuttling along the wall, spitting bolts at 35% of the hold → another perch (1–3 by phase) → aim (red thrust line tracking you, locked at 75%) → dive → lands, staggered (118, or 150 off a parry/roll). Phase 3 may circle the vault raining bolts first.
- Bringing it down (fall, then stagger `downT`, open): an arrow (combat.js projectile loop), a bolt parried in its last fifth flies back, a leap-strike when it's within jump reach (bossHitGate), or the page lamp's new `Raise` spot when it clings within 5.2 (guardians.js; the lamp flares).
- A landing off the walkable floor is snapped toward the centre.
- bosses3d.js: poses prowl, launch, fly, cling (alternating claws while crawling), spit, dive, fall; wings beat for the airborne ones.

## V314 — the Iron Wraith haunts the armour (dynamic boss movement, form 1)
Zak's choice: "haunts the armour".
- bossmove.js: form 1 added (`WR`: chance by phase 0.45/0.55/0.65, hold 118/98/84, telegraph 46, decoys 0/1/2, burst radius 2.2 ×1.7 damage, unblockable, downT 190, cooldown 7 s). When idle runs out: sink (pose 'burrow', 32 frames) → glide under the floor to a stand about 3.4 from you (a dark disc with a green ring marks it) → lurk: the stand shakes, green eyes lit (`_wraithStands[i].eyes`); in phase 2+ one or two decoy stands shake without eyes; the red ring fills over the last 46 frames → burst: the slam hurts inside 2.2 (a roll dodges), the Wraith stands beside the stand in `recover` (solid). A blow while it lurks (your own, within 2.4 of the stand; not a companion's bite: `COMBAT_PET.on`) or a shot into the stand (`BOSSMOVE.standHit`) drives it out: thrown toward you, falls, `stagger` 190 with `_solidT` so the blade bites.
- guardians.js G[1]: stands registered on `lv._wraithStands` with a pair of green eyes behind the visor; `onHit` routes blows on the hidden Wraith to `BOSSMOVE.down(d,null,'strike')`.
- combat.js: shots pass through the hidden Wraith unless they strike its stand; `COMBAT_PET` flag around companion hits.
- bossfight.js: the faster prowl and 'prowl' pose stay the Imp's only.

## V315 — the Tide Specter: dive and lunge, the wave, the whirlpool (dynamic boss movement, form 2)
Zak: "elements of each".
- bossmove.js form 2 (`TD`): chance 0.42/0.52/0.62; lunges 2/2/3; whirlpool chance by phase 0/0/0.45, wave 0/0.45/0.4.
  - Dive (`sink` → `swim`): it circles you at ~3.4 as a fin and wake, then `mark` (a red circle under you, tracking until 70%) → `lunge`: on a stone (`lv._tideStone`) it strikes the rock → `stagger` 200, open; wading inside 1.3 → hurt (×1.3; a roll dodges).
  - Wave (`swimTo` the wall beyond the middle → `rise`: wave mesh and a 2.8-wide thrust line → `ride` at 0.16): on a stone where it reaches you → beached, `stagger` 220; else hurt ×1.2 and knocked along; at the far wall → `recover`.
  - Whirlpool (`swimTo` the centre → `pool`): rings at alt 1.1, three `tent` adds (speed 0) round it at ~3.1, a pull toward the pool inside 7, a slam circle under you every 76 frames; all three cut → `poolfall` → `stagger` 240; 720 frames → back on its feet.
  - `bm.hide` while under the water, riding or over the pool: `ghost(d)` → blows pass (G[2] `onHit`), shots pass (combat.js).
- guardians.js G[2]: `lv._tideStone(x,z)`; `onHit`. sound.js: `splash`, `wingbeat`, `step` (they were silent).

## V316 — the Root Fiend walks on roots and climbs (dynamic boss movement, form 3)
Zak: "its legs are a bunch of wild roots that it walks on around, allowing it to cling to the walls and roof"; cut its anchor roots to bring it down; from above it snares your legs and shoots acorns; under it, it drops on you, and a miss leaves it stunned.
- New engine/rootlegs.js (`ROOTLEGS.fit`, from bosses3d.js for town 3): the sculpt's legs and root-feet are cut away (body-mesh triangles wholly below art height 0.8). Eight roots grow from a ring under the body, each two gnarled tapering lengths with three rootlets at the foot. They're planted on the floor, a wall or the roof (`foe.rootSurf`), with a spider's knee up and out, and they step in two alternating sets when they fall more than 0.55 of a reach behind. They're drawn in the level's scene, hidden while it burrows.
- bossmove.js form 3 (`RF`): chance 0.4/0.5/0.6.
  - `toWall`: it walks to the wall behind it.
  - `up`: it climbs to alt 2.1 against the wall face.
  - `over`: it moves out 1.7 and up to alt 3.0 under the vault.
  - `hang` (620/560/500 frames): 2/3/3 `anchor` adds (speed 0) are planted about 2.3 from you, each with a vine to its body. All cut → `fall` → `stagger` 210.
  - While hanging it creeps after you. Every 150/130/112 frames a vine snare (red circle, 40 frames): caught → slowed to 45% for 3.2 s (`BOSSMOVE.snared`, G[3] `speedMult`), a vine to your feet, half damage. 24 frames later acorns (3/4/5, `bolt(…,'acorn')`; a parried acorn flies back without bringing it down).
  - Under it for 26 frames → a drop circle (30 frames) → `drop`: you inside → ×1.8, it recovers; a miss → `stagger` 130.
  - Out of time → `climbDown` → stalk.
- combat.js: only the Imp is shot down by any arrow; the others take arrows as hits.

## V317 — the Ember Hollow flies and firebombs (dynamic boss movement, form 4)
Zak's choice: "flies and firebombs".
- bossmove.js form 4 (`EH`): chance 0.42/0.52/0.62.
  - `launch` → `circle` at alt 4.3 round the middle (110/90/76 frames, out of reach).
  - `aim`: a 1.8-wide red line from it through you to the far wall, tracking until 70% of 48 frames.
  - `run`: down to alt 1.5 at 0.2 a frame. It drops a flame every 3 frames (they last 150 frames and burn ×0.25 if you stand in one) and lights grain it passes (`lv._emberIgnite`, G[4]). Caught by it: ×1.3 (a roll dodges).
  - Runs: 1/2/3, climbing back between them. The last run ends 2.6 past you → `land` → `stagger` 200/190/180 ("Overheated"), with steam rising from it.
- Fix: the Root Fiend's code had dropped the marker the next guardian's code went in at; the Ember Hollow's code is now in place.

## V318 — the Frost Revenant: ice lanes, ice mirrors, the whiteout (dynamic boss movement, form 5)
Zak: "fuse all three". bossmove.js form 5 (`FR`): chance 0.42/0.52/0.62.
- Which move: phase 1 always the lane; phase 2 lane or mirrors; phase 3 lane, mirrors or whiteout (`FR.force` for tests).
- Lane (`freeze`/`skate`/`poised`):
  - A 1.5-wide red line (44 frames). It skates it at 0.24, and a pale ice-lane plane stays on the floor about 7 s.
  - Caught: ×1.35. A roll dodges. A parry → `stagger` 170.
  - Then 1/2/2 translucent ice copies (`mirror` adds, hp 1; 60% chance it swaps places with one). It stands open 150 frames. A shattered copy hurts ×0.5 within 2.
- Mirrors (`raise`/`walkIn`/`inside`/`emerge`):
  - 3/3/4 ice pillars (`mirror` adds, hp 1) about 3.4–5 from you. It walks into the nearest; blue eyes burn in that one, and it's hidden (`g.userData.hidden`, which also hides its floor ring).
  - Breaking that pillar (blade on the pillar within 2.2, or an arrow via `standHit`, or killing the add) → `stagger` 200.
  - Otherwise, after 110/110/95 frames it bursts from the pillar nearest you (red circle 2.0, ×1.5) and recovers.
- Whiteout (`white`/`stalkW`/`pounce`):
  - The scene's fog closes in white (near 0.6, far 7.5; restored after). It's hidden. Its eyes and footprints (unfogged) spiral in to about 1.3.
  - If you're within 2.6 of a fire (`lv._frostFires`, G[5]) while it's within 3.2 → revealed, `stagger` 210.
  - Otherwise it pounces (red circle 1.6, ×1.6).
- G[5] `onHit`: blows on it while hidden go to `BOSSMOVE.down(…,'strike')`. bosses3d.js: `g.userData.hidden` hides the art, ring and motes.

## V319 — the Char Demon: the charge, the pyres, the burning wings (dynamic boss movement, form 6)
Zak: "fuse them". bossmove.js form 6 (`CD`): chance 0.42/0.52/0.62. Which move: phase 1 the charge; phase 2 the charge or the pyres; phase 3 the charge, the pyres or the wings (`CD.force` for tests).
- **Charge** (`lower`/`charge`):
  - A 1.7-wide red line to the wall (46 frames, locked at 75%). It runs it at 0.26 with a flame every 5 frames.
  - Gored: ×1.5, knocked along, and it charges again (2/2/3 charges).
  - If it reaches the wall without goring you → `stagger` 190.
- **Pyres** (`raise`/`leap`/`perch`/`tumble`):
  - Three pyres (`pyre` adds, hp 16+level, speed 0) at 4–6.5 from the middle.
  - It leaps onto one (an arc to alt 1.75) and rains a fire circle (1.15) under you every 70/60/50 frames, leaving flames. It leaps on 2/2/3 times, 170/150/130 frames each.
  - Break the pyre it stands on → it tumbles → `stagger` 210.
- **Wings** (`rise`/`sweep`/`wingfall`):
  - Over the middle at alt 3.4, a 9-long beam of fire turns round it (0.018/0.022/0.026 rad a frame, 420/420/380 frames). Caught: ×0.9 every 40 frames. A roll or a jump (`airH>0.25`) clears it.
  - Three arrows in its wings (`BOSSMOVE.shotAt`, from combat.js's projectile loop) → it falls → `stagger` 220.

## V320 — the Thunder Lord: the hammer leap, riding the lightning, the storm overhead (dynamic boss movement, form 7)
Zak: "fuse them". bossmove.js form 7 (`TL`): chance 0.42/0.52/0.62. Which move: phase 1 the leap; phase 2 the leap or the lightning; phase 3 any of the three.
- **When it can start.** Only in the hall's second part: phase 1, King Karl, holds the Lord (`held`). It never starts while `cfg.quiet` (the storm call on Ruth's people). G[7] now passes `quiet` on, so bossfight.js also lets go of a combo then, as V187 meant. A storm call mid-sortie lands him at once.
- **Leap** (`crouch`/`jump`):
  - A slam ring (2.0) tracks you until 60% of the leap (54/50/46 frames, apex 4.2).
  - Landing: an expanding shockwave ring to 7 (×0.6; jump it, or roll).
  - You inside the ring: ×1.6, and he leaps again (2/2/3 leaps).
  - Outside: the hammer sticks → `stagger` 180.
- **Lightning** (`charge`/`mark`):
  - A bolt flash and he's hidden. A mark (1.6) near you for 44 frames, then he strikes down there.
  - Shield up or parrying inside → `stagger` 200 ("Turned"). Otherwise ×1.4 inside.
  - 2/3/3 strikes.
- **Storm** (`ascend`/`storm`/`fall`):
  - Alt 4.4 over the middle. A bolt circle (1.1) on you every 60/56/50 frames (40-frame warning).
  - A bolt taken shielded or parried → he falls → `stagger` 220. Otherwise ×1.1.
  - After 480/480/440 frames he comes down with a shockwave.
- G[7] `onHit`: blows pass while he's a bolt (`ghost`).

## V321 — the Dark Paladin: the knight's dark copy; footwork, shadow steps, the dark steed (dynamic boss movement, form 8)
Zak: "fuse them, but he should be the size of the knight, with the same detail, like a dark copy".
- bosses3d.js `make(8)` → `paladin(level, copy)` (`window.NO_DARKCOPY` for the old sculpt). His own `kn.M` is blackened at the root. The model is scaled to the player knight each frame (`g.scale = ENGINE.K.scale`, knight at 1×). `darkBody`: `BODY3.hero(kn)` (the knight's body; its plate materials ×0.3), then `ARMOR.wear(kn, slot, id)` for every slot you're wearing (`ARMOR.worn(ENGINE.K)`). `ARMOR.tick(kn)` each frame. `darkPass` every 0.8 s clones any material not yet darkened, to black-violet; yours keep theirs. Under the veil (`g.dress`) the light materials go back on; when it drops they're dark again. `g.userData.hidden` hides him; `foe.rideMode` → the knight's 'ride' pose.
- bossmove.js form 8 (`PD`): chance 0.45/0.55/0.65; never while `cfg.quiet` (the veil).
  - **Footwork** (`circle`/`feint`/`aimL`/`lunge`/`spring`): he circles at 2.7, changing his feet, for 100/85/70 frames. 65% of the time he first paints a feint (an amber line that stops at 60%) and pulls back, then the real lunge (amber, 30 frames, 3.0 long). Parried → `stagger` 190. Hit ×1.3 (×0.4 if blocking). Then a spring back 2.4. 2/2/3 lunges.
  - **Shadow** (`melt`/`slide`/`rise`): he's hidden, a dark disc slides to 1.5 behind you, then a red circle (1.35, 34/30/26 frames) and he rises. A blow on the shadow within 2.2 (G[8] `onHit` → `down('strike')` → `pPin`) → `stagger` 200. Parried as he rises → `stagger` 190. Else ×1.3. 2/2/3 steps.
  - **Steed** (`summon`/`mount`/`turn`/`pass`/`thrown`): a black horse (`horseModel`) at the knight's scale. Passes along a 1.4-wide amber line (52 frames) at 0.27. Parried as he passes → thrown → `stagger` 220. Else ×1.5 (×0.45 blocking) and knocked. 2/2/3 passes.
- combat.js: adds marked `prop` (anchor roots, pyres, ice pillars) don't hurt you for standing next to them.

## V322 — the Void Champion: rifts, the shard flight, the gravity well (dynamic boss movement, form 9)
Zak: "fuse them". bossmove.js form 9 (`VC`): chance 0.45/0.55/0.65. Which move: phase 1 the rifts; phase 2 the rifts or the flight; phase 3 any of the three.
- **Rifts** (`tear`/`step`/`between`/`through`/`slash`):
  - 3/3/4 rifts (`rift` adds: `mirror`, `prop`, hp 1; a dark ellipse with a violet rim that turns to face you) at about 3.2–4.7 from you.
  - He walks into the nearest, is gone 40/34/28 frames, then comes through another, which glows, with a red slash line (40/36/32 frames). Strike that rift first → `stagger` 200.
  - The slash: ×1.4; parried → `stagger` 180. 2/3/3 hops.
- **Flight** (`rise`/`hover`/`vfall`):
  - Alt 3.9, circling. Volleys of 3/4/5 gold shards (`bolt(…,'shard')`) every 110/95/80 frames.
  - A parried shard flies back and counts. Three → he falls → `stagger` 210. 560/520/480 frames, then down.
- **Well** (`gather`/`well`):
  - Over the middle at alt 1.6: turning rings, 14 wheeling stones, a pull of 0.012/0.014/0.016. ×0.8 every 45 frames within 1.4 of him.
  - Three gold anchor shards (`prop` adds, hp 14+level) at about 4 from the middle: all broken → he falls → `stagger` 210.
- G[9] `onHit`: blows pass while he's between the rifts.

## V323 — Abaddon and the Pretender King move (forms 'ab' and 'pk'; every boss done)
Both already fight through bossfight.js (`foeD.bossForm` 'ab'/'pk', abaddon.js), so bossmove.js takes them the same way. abaddon.js `onHit`: blows pass while `ghost`.
- **Abaddon** (`AB`), one move per shape: 'leap' (phase 1), 'wings' (2), 'titan' (3).
  - **Leap** (`crouch`/`leapA`): 56 frames, apex 5, a red ring 2.6 tracking until 60%. Landing: a shockwave, ×1.3 inside. Outside → `stagger` 170. 2 leaps.
  - **Wings** (`spread`/`soar`/`aimA`/`diveA`/`climbA`/`alight`/`crash`): alt 5.2 over the hall, 110 frames, then a 2.0-wide amber dive line (50 frames) dropping to alt 0.9. Parried → `crash` → `stagger` 200. ×1.4 (×0.45 blocking). 2/2/3 dives. Never lands in a chasm.
  - **Titan** (`toLedge`/`grow`/`brace`/`topple`/`shrink`):
    - He walks to (W/2, 1.6) and grows ×1.45.
    - Two `hand` props (hp 60) at ±3.6, z 3.6.
    - A red fist line 1.8 wide from a hand toward you every 80/70/60 frames (40-frame warning, the hand rising), ×1.3.
    - Both hands broken → `stagger` 240. After 700/700/640 frames he shrinks back.
- **The Pretender** (`PKm`) (`raiseM`/`walkM`/`inside`/`strikeM`/`lungeM`):
  - 3/4/4 gilt mirrors (`mirror`/`prop` adds, hp 1), each with his ghost reflection showing while he's inside. Only his own reflection moves.
  - Break his → `stagger` 200. A wrong one → ×0.5 within 2.
  - After 90/80/70 frames: a lunge from the mirror nearest you (amber line 38/34/30 frames, ×1.3; parried → `stagger` 180). That mirror is spent. 2/2/3 times.

## V324 — Hearthvale's catacombs rebuilt as one explorable place (the dungeons, 1 of 10)
Zak: more explorative, fitting the free roam, bigger, still keys, doors and tool obstacles; one first for approval. His choices: a hub with many ways on, secrets and side rooms, earlier tools matter, climbing and jumping off ledges, and the floors joined with no loading (except the rest room and the boss); bigger, varied, open caverns; the tool uses kept.
- **The layout** (`tools/hv_dungeon.py` writes the rows, tiers, ramp and ceilings, and checks every chest, door, lamp and stair can be reached on foot; the island, rope ledge and hammer vault are expected not to be). It's 72×60, one level (`cata0:0`); the tomb is `cata0:1`.
  - **Entry crypt** (tier 4.8): S stair; a balcony over the great hall (drop, or the ladder back).
  - **Great hall of the shepherds** (2.4): the hub.
    - The sunken bone-court (0): the compass, a ladder out.
    - The shepherds' dais (3.1): jump up; gold.
    - West gallery (4.8): ivy up; beyond it a hidden alcove with a chest and tablet.
    - East gallery (4.8): ivy up; the map.
  - **West wing**, the lamp crypts: three lamps → gate 3 → key. Cracked stone (hammer) → a vault.
  - **East wing**, the plate hall: two ossuaries onto two plates → gate 2 → key.
  - **North-east**: locked door → the chasm of rings (staff) → the great chest. Lever → gate 5, the short way back into the hall. A rope ledge above (Lydia's Rope) with a chest.
  - **North**: the great door → the nave stair.
  - **South-east**: locked door → a long stair (ramp 2.4 → 0) into the deep cavern of the bridge. The dark corner (lantern), the Warden's hall → gate 1 → the tomb stair. The tomb's second way up comes out by the ramp.
  - Fog 7–34.
- **catacomb.js engine**, for every dungeon:
  - Tiers at any height. `D.ramps` ({r, axis, h0, h1}): stepped stairs between tiers.
  - Ladders work from any tier (`base`).
  - New tile `|`: ivy, climbed like a ladder, a little slower, drawn as a curtain of vine.
  - `D.fog`. `D.noNook` (no V223 crossing carved in).
  - Deborah's Lantern lights a dark corner in any dungeon once you have it.
  - Per-dungeon layout versions (`LAYOUTS={0:3}`): a rebuilt dungeon's rooms start afresh, keeping the tools and flags carried out of it.
- The General's give line and the goal text point to the new places. Great door key `0:22,17`.

## V325 — hotfix: the lamp crypt trap
- Zak's photo: stuck in the west lamp crypt. Its arch (x 11, y 36–38) opened onto the west gallery (tier 4.8) rather than the hall floor (2.4), a one-way drop. The west gallery now runs y 19–33 only (`tools/hv_dungeon.py`).
- New check (scratch `hvtrap.py`): every tile-to-tile move judged by the level's own `canMove` (walking and jumping), plus every ladder and ivy both ways. From the entrance, every reachable tile can get back to it: 0 traps, cleansed and uncleansed.

## V326 — Ironhold's workings rebuilt as one explorable mine (the dungeons, 2 of 10)
Zak, on V324/V325: "it looks rad! can you build the next one". `tools/ih_dungeon.py` writes it: 74×62, `cata1:0`, with Miriam's tomb as `cata1:1` (its stair now comes up at [72,52]).
- **Adit** (tier 5.0): S, rails.
- **Forge hall** (5.0):
  - Furnaces, anvils, four foes. Clearing it opens gate 1 → the map alcove.
  - The two winches (24,31)/(32,31) → gate 3 → the vault with the great key.
  - The great door (9,30) → the nave room.
- **The incline** (ramp 5.0 → 2.5, rails) onto the **great workings**:
  - The west scaffold gallery (2.5) and the cavern floor (0), with ladders between.
  - The old pit (X, y 24–27) across it. Rings either side (the staff): the first key on the north floor.
  - The ore cart on rails to the plate → gate 2 → the second key.
  - The dark corner (lantern) and the rope ledge (6.5) on the north floor.
  - The miners' rest across a `^` jump-gap off the gallery.
- **Smelting gallery** (2.5), behind a locked door: the compass, a lectern (book 2). Cracked stone → Brother Tubal's cage. The lever → gate 4: a stair (ramp 5.0 → 2.5) straight back into the adit.
- **The deep** (0), behind a locked door: the Warden's hall → gate 5 → the tomb stair.
- catacomb.js: Tubal (caged and at the winch) and the brothers' monk stand at their tile's height (`hG`). `LAYOUTS={0:3,1:3}`. The goal's great-door key is `0:9,30`. The tomb lines point to the smelting gallery.
- Trap check (the level's own `canMove`, walking and jumping, ladders both ways): 0 traps, cleansed and uncleansed.

## V327 — Saltmere's sea-caves rebuilt as one explorable place (the dungeons, 3 of 10)
Zak: "Let's do them! I'll check when I can" — the other eight, without waiting on each.
- `tools/dg_common.py` (new): the shared grid, tiers, on-foot check and the splice into catacomb.js. LV[t][0] is replaced, the tomb kept as LV[t][1], its stair link re-pointed, `LAYOUTS[t]` set.
- `tools/sm_dungeon.py` writes it: 74×64, `cata2:0`; Caleb's tomb is `cata2:1` (its stair comes up at [72,41]).
  - **Sea-stair** (4.8): S; a stair (ramp 4.8 → 2.4) down into the hall.
  - **Net-menders' hall** (2.4), the hub. Four foes; clearing it opens gate 1 → the first key. Ivy up the west wall to a gallery (4.8, a chest); a `^` jump to the nets-loft (chest, tablet).
    - North: the great door (14,21) → the nave room; the ledger-vault (gate 2, five names) → the great key.
    - North-west: the chasm of rings (the staff) → the nook with Ezra's name.
  - **Flooded galleries**: a locked door east onto the west ledge (2.4). The water is x34–53, y10–46 (hi 2.15, starts high). Crates along y28 bridge the ledges at high water. Bell-posts on both ledges, four ladders to the floor, three names on it. The map on the west ledge, the second key on the east ledge.
    - Under the floor (low water only): the grotto (the compass); cracked stone (the hammer) → Asher's name.
    - Dark cave off the west ledge (lantern). The rope ledge (6.0) over the east ledge (rope).
  - **Beyond the east ledge**: a locked door, a landing, a stair (ramp 2.4 → 0) into the Drowned Warden's hall → gate 5 → the tomb stair. Its lever → gate 4: the sea-tunnel (ramp 0 → 4.8) back into the sea-stair.
- Goal great-door key `0:14,21`.
- **combat.js / catacomb.js fix:** a foe on a raised floor could not move. The dungeon's `walk` refused every tile with height. Now `walk(x,y,o)` gets the one moving (`WF`, set per foe and add, and in `separate`). He may step onto a tile within 0.45 of his own height, so he keeps to his tier and can walk its stairs. Shots and `projSolid` pass no one, as before.
- Trap check (scratch `gtrap.py`, generic now): it can really jump. `ENGINE.airH` is a getter, so the check patches it; before, jumps were never tried. Saltmere has 0 traps at high water (doors open), at low water (gates open), and cleansed. Hearthvale and Ironhold, re-checked with jumping: 0.

## V328 — the last seven catacombs rebuilt as one explorable place each (the dungeons, 4–10 of 10)
Zak: "Let's do them! I'll check when I can." One generator per dungeon (all use `tools/dg_common.py`). Each writes LV[t][0] and keeps the tomb as LV[t][1], with its stair re-pointed and `LAYOUTS[t]=3`.
- **New in dg_common.py:** `old(t,n)` reads the V326 floors (`tools/lv_old.json`). `stamp()` copies a block of an old floor in, shifted, so each tool puzzle stays exactly as it was. In the meta, strings starting with `{` are written raw; other strings are quoted.

**Thornwood** (`th_dungeon.py`, 78×84)
- **Well-stair** (5.0) and the **woodsmen's hall** (2.5), the hub:
  - Clearing it opens gate 1, the first key.
  - The ivy-gallery leads through to the woodsmen's loft.
  - The north wall has the great door (30,23) and the vault sealed by roots (42,23; they wither with the heart).
- **West wing:**
  - The root-chasm and its rings (the staff) lead to the second key.
  - A walled-up tomb (the hammer).
  - The old cistern, a water region with a bell-post (the Tide Bell) and a chest on its floor.
- **East:** a locked door to the root-cellar (the compass, book 2), and the rope-ledge over it.
- **South:** a locked door and a long stair down to the **dark galleries** (0):
  - A seeded maze of root-walls.
  - Glowing fungus along the shortest path to the Warden.
  - The heart walled up in the middle behind a root (38,78).
  - A root-choked side crypt.
- The lit **Warden's hall** has gate 5 to the tomb. Its lever opens gate 4, back up into the cellar.

**Dusthaven** (`dh_dungeon.py`, 76×70)
- **Great cistern** (2.5), the hub:
  - Clearing it opens gate 2, the map.
  - The walkway is reached by ladder.
  - The caravan-master's perch (the rope).
  - The dark store (the lantern).
  - The great door is at (22,27).
- **Mirror court** (0, stair down): the V326 puzzle on new coordinates. The sun is at (12,18); stands at (12,8)=0 and (6,8)=1 (both must be turned); the disc is at (6,16), and gate 1 holds the key. Also a walled niche (the hammer).
- **East:** a locked door onto the gallery (2.5) over the long passage (0). Its crumbling `%` stretch drops onto the passage, with ladders back up. The compass is at the gallery's end.
- **Hall of the Teacher** (0):
  - Ten images, the sun at (45,56) facing north, the bracket at (45,52) and the stand at (45,44).
  - Gate 4 (images) opens the vault; gate 5 (the Warden cleared) opens the tomb stair.

**Crystalpeak** (`cp_dungeon.py`, 80×80; the level is renamed "The Frost-crypts of the Mountain")
- **Frost hall** (2.5), the hub: the ivy gallery, the bell-ringers' perch (rope), a bone-crypt (lantern), a walled tomb (hammer), the great door (33,9), and an alcove (gate 2, the map).
- **Penance-walk:** the old ice crypt, stamped as it was; the key.
- **Sun-court** (0): the sun at (6,12) facing north, a bracket at (6,6) (the Sun Mirror), and the disc at (11,6). Gate 3 opens a niche.
- **Frozen falls:** stamped as they were at +30, +36, with their raised ledges, rope, compass and great key. Down a locked door and a long stair.

**Ashfield, Stormgate, Shadowmere, Hellgate** (`af_`, `st_`, `sh_`, `hg_dungeon.py`)
- The same frame for all four:
  - A west entry stair (5.0) into a 33×25 hub (2.5).
  - The great door at (33,9) or (30,9).
  - An east alcove (gate 2, the map).
  - The old first floor's puzzle crypt stamped at the west.
  - The old second floor stamped at +26, +32, below a locked door and a long stair.
- The galleries' gate numbers are renamed where they clash: Stormgate 1→3; Shadowmere 1/2→5/6; Hellgate 1/2/3→5/6/7. Ember rows, storms, suns, mirrors, brackets, water, roots and the rest are shifted with them.
- **Ashfield:**
  - The ember-walk sits on its own rows (embers 26/28/30 and 52/56/60).
  - A bellows-loft (rope).
  - A sunken fall walled off at x39 (rings).
  - A drifted chest-room (the horn).
  - A coal-store (lantern).
- **Stormgate:** the herald's gallery (rope), a chantry (lantern), a walled king (hammer), and the storm treasury (shield).
- **Shadowmere:** a banner-loft (rope), the sunken grave (rings), the storm treasury, and the dark ossuary crypt (lantern, hammer, staff pull). The seal is gate `0:4`.
- **Hellgate:** a bell-loft (rope), a walled pilgrim (hammer), the dark treasury behind roots, and the chasm crypt (horn drift, rings, plate). The trumpet seal is gate `0:4`.
- Goal text keys: Thornwood `0:30,23`, Dusthaven `0:22,27`, Crystalpeak/Ashfield/Shadowmere/Hellgate `0:33,9`, Stormgate `0:30,9`. Shadowmere and Hellgate seals `0:4`.

**Side quests** (`tools/sq_remap.py`)
- All 30 errands' graves, lost folk and hidden things had pointed into the old floors. Hearthvale's and Ironhold's had been wrong since V324/V326; a "lost" person on level 1 would have stood in the tomb.
- Each now has a spot on level 0 of the new layouts, checked as plain floor.
- Written to both `data/built/head.js` and `head.orig.js`, so `biomes.py` keeps them.

**Hub variety**
- Stormgate: the kings' dais (4.0, x30–38, y19–25), up a stair at either end, with a chest.
- Shadowmere: a sunken barrow (0.9, x24–36, y15–24). You can drop in anywhere; the way out is a stair on its south side.
- Hellgate: an east terrace (4.5, x40–50, y10–24), reached by a stair or ivy. The map alcove and the dark treasury beside it are at 4.5 too.

**Fixes**
- **The plate puzzles' ossuaries were invisible** (Zak: "there aren't any boxes to push onto the pressure plates", Hearthvale).
  - catacomb.js placed and slid every pushable block (`dyn.blocks`) at y 0, so on a raised floor (Hearthvale's plate hall, 2.4) they were under it.
  - They now stand at `hAt` of their tile, and ease between heights as they're pushed.
  - `tryPush` refuses a tile more than 0.3 off the block's own height.
- **Cracked walls in a raised wall row stood at 0**, so a smashed one was a pit you couldn't climb out of (Crystalpeak, Stormgate, Hellgate). Their cells' raised rect now includes the wall row.
- **Trap check:** `gtrap.py` copes with a level that has no ladders.
- **Trap check results**, each run in four states (as you enter; doors open; doors, gates, smashed walls, low tide and the heart open; cleansed): 0 traps for Thornwood, Dusthaven, Crystalpeak, Ashfield, Stormgate, Shadowmere and Hellgate.

## V329 — the demons remade after Breath of the Wild's monsters, rigged and animated
Zak's choices: BotW monsters; keep the four kinds; rigged and animated. He saw two mockups. After the first he asked for "a little bit more detail (eyes, drops, things that add character)" and for the Gorger to be "more of a jumping frog/slug creature".
- **tools/sculpt_demons2.py** (new; needs bpy, installed here with `pip install bpy`):
  - Each kind's hide is a signed-distance field, smooth-unioned, run through marching cubes, then smoothed and thinned in Blender to about 9–11k triangles.
  - It's painted in broad colour: back, a lighter belly, dark bands over the back (`marks`), and pale scars (`scar`). Ambient occlusion is baked in.
  - **Skinned.** Every flesh part and every hard part names its bone. A vertex takes the bones of the parts it grew from: its weight to each part is `1 − (d/(r·1.9))`, raised to 2.5, top four kept, normalised.
  - The bones (`bones: [name, parent, rest position]`) go out with the mesh.
  - New hard parts: `torus` (collars, bracelets, a nose ring, chain links), `orb` (skull charms, warts, nostrils), `slab` (cloth with a ragged hem).
  - The eyes are moved out onto the skin along the line from the head's middle; they had been buried inside the head.
  - Output: `data/models/demon_models2.js` (`DEMON2_DATA`, about 1.3 MB), loaded in shell.html after demon_models.js.
- **The four:**

| Kind | Body | Details |
|---|---|---|
| Hound | big-headed jackal-wolf: mane of spines, swept horns, fangs from the underjaw, spiked tail | spiked iron collar with a snapped chain, nostrils, scars, drool |
| Raker | lanky and stooped: long back-swept horns, underbite, bone sickles, shoulder spurs, ragged wings | cord necklace with a skull and fangs, belted loincloth, bone bracelets, scars, drool |
| Ogre | huge back and belly, bull's neck, horned and tusked head, boulder fists, stone plates | gold nose ring, rope belt and hide loincloth, broken shackle and chain, warts, scar, fire in its mouth dripping |
| Gorger | now a leaping frog-slug: squat on great folded hind legs, long webbed feet, wide head with eyes bulging on top, throat-sac under the chin, slug's tail and foot, a ridge of soft frills, glowing spots, warts; no wings | glowing slime drips |

- **engine/demons2.js** (new; `DEMONS2.make`, built after demons.js):
  - A `THREE.SkinnedMesh` on a bone hierarchy at rest. Toon material with `skinning: true`, its colour lifted for night forms or tints.
  - Eyes: a glowing iris, a black slit pupil, a white glint and a halo, all on the head bone.
  - Drips: a strand and a drop. Saliva is a glossy translucent material; embers and slime glow.
  - Glows and the old wing builder hang off their bones.
  - Night forms: the aura, the Loomer's third eye, the Watcher's eyes and the Husk's sores.
- **The animator** (`ANIM`): procedural, so the wind-up follows the fight's own count. Each frame the bones go back to rest and a pose is laid over them. The pose comes from the real ground speed and from the foe: `lunge` 1 is the wind-up (progress `1 − lt/lt0`), 2 the blow, 3 open; then `hurt`, `stag`, `down`, `asleep` and dying.
  - **Hound:** trot (diagonal pairs) and gallop (paired, spine flexing); panting; tail wag; crouch then spring; jaw.
  - **Raker:** stooped lope with arms swinging; rearing with sickles up, then a two-handed rake; swaying head.
  - **Ogre:** a heavy lumber, rolling side to side; belly breathing; fists overhead then the slam (knees give, hips drop); a head shake now and then; topples backwards.
  - **Gorger:** hops (crouch, launch, tuck, squash on landing); the sac pulses; sucks in with the sac swelling, then lunges and spits; splats flat when hit.
  - **All:** look at you (head and neck turn, clamped), blink (eyes shut while down, dead or badly hit), flinch, reel, lie on their side when knocked down or asleep, and fall over when dying. Drips swing.
- **combat.js:**
  - `demonModel` uses `DEMONS2` when its data has loaded, else the V176 ones.
  - `g.animate(dt, mode, 1, foe)`; adds pass themselves too.
  - A rigged demon stands on the ground (no hover bob).
  - Its whole-body tilts and side-roll are skipped (the rig does those).
  - Dying lasts 48 steps (was 18): it falls over, then shrinks away.
- Seen: every state for all four in a lineup (idle, walk, run, wind-up, blow, open, hurt, reel, down, die). Live fights in Saltmere's and Thornwood's halls: no page errors. Not seen: the motion at full speed, and how it feels to fight them.

## V330 — swimming; wide rivers run deep
- **tools/rivers.py** (new; biomes.py runs it last; guarded by `WD._rivers`):
  - Inland tile 20 more than 4 water-tiles from the open sea, with all 8 neighbours water, becomes tile 3 (2059 tiles). Banks stay 20.
  - Left alone: fords, stones, bellFord, bridges, piers, wildways, ferries, catacomb mouths, decor and building margins.
  - Connectivity is checked before and after; a cut-off piece of 6+ tiles gets a stone bridge (`treetops.bridges`, `stone:1, river:1`) over its narrowest crossing. 4 bridges.
  - `WD.noswim` = rough-water discs (the islet nooks, the North Water islet, the drowned ford, the Gull Head and its arch).
  - Repaints the menu map.
- **world.js:**
  - `SWM`: tile 3 within 3 tiles of land (BFS) and not in a noswim disc is swimmable.
  - `ground()` there is `SWY` (−0.58).
  - `canMove` lets the knight into swim tiles (not mounted or driving) and out onto a bank no more than 0.75 above the water.
  - `lv.swimAt` / `swimY` / `swimOK`.
  - The sea plane is `frustumCulled=false`. cullFar went by its middle and hid it far from the map's centre: that was the pale gap in far inland water.
- **core.js:**
  - `K.swimming` while on a swim tile and low in the water.
  - Pose `'swim'`; speed ×0.58; no jump.
  - Going in: sheathes, plays a splash, shows a one-time tip.
  - A ripple ring round him.
  - `L._safe` remembers the last land; on unswimmable tile 3 (not mounted, driving or flying) the current carries him back.
- **knight.js:**
  - `'swim'` mode: breaststroke blended with treading by speed, hips set so the water is at the shoulders, cape trailing.
  - `'swim'` is added to the weapon/shield-hold exclusions.
- **combat.js:** no attack or guard while swimming.
- **pets.js:** a pet sits low in deep water.
- Seen: swimming in Hearthvale's millrace and treading water there; all 4 bridges; the rough-sea rescue; coast and lake water before and after (the pale gaps were in the old build).

## V331 — ledges, fall damage, the dive
Zak: "Let's do it!" (V331 of the plan), with a BotW diving reference.
- **world.js:**
  - `MAINC`, built on first use (the forest walk-test's tables come later in buildWorld): the largest set of walkable tiles joined by level ground, stairs (one step) and soft slopes.
  - `canMove` now also allows a step from any tile down onto a lower tile in `MAINC`, on foot only (not mounted, driving or flying). Never onto a separate piece of ground, so a drop can't strand you.
  - `lv.dropOK(x,y)`.
- **core.js:**
  - `fallLand(L,P,drop)` where a fall ends:
    - In swim water: a splash (16 drops and a ring, `splash()`), no harm, and a one-time tip.
    - On land, past 3.0 units: damage `maxHp·min(1.2,(drop−3)/9)`. If that would take all his health: the death clip plays, he's held 2.7 s, then he rises at 25% with a toast. Nothing happens in custom levels, mounted, or in a combat leap.
  - `K.diving` while falling over swim water more than 1.4 above it. Pose `'dive'`; `K.falling` and `K.air` are held at 0 so the fall clip doesn't override it.
- **knight.js:** `'dive'` mode: hips roll to 0.92π over about 0.45 s, arms straight overhead, legs together. It's added to the mocap/weapon exclusions.
- Seen: a 7.6 fall off Hellgate's wall (−98 of 180); a 7.7 fall at 20 hp (stunned, rose at 45); a dive from 3.5 above the sea at (101,746) with its splash. The dive pose was checked frozen at 0.15/0.3/1.0. Few high spots stand next to deep water yet: the highest walkable edge over swim water is 3.5. Climbing (next) will open more.

## V332 — the water by kind, see-through, with beds; currents; wading
Zak's water choices: a shallow dive; clear from above, looking and acting different for ponds, rivers and the beach/ocean; fish schools, shore life and sea life; wading and wakes, river currents, waves and swell, rain on water. Planned in three ships: V332 the water itself, V333 the sea's swell and surf, rain rings and the shallow dive, V334 the water life.
- **world.js water kinds** (built at load, not for portal worlds):
  - `WKD[k]`: 1 sea, 2 river, 3 pond, 4 lake.
  - **Sea:** open water (tile 3 more than 2 from land and reached from the map edge, or surf) and everything within 4 tiles of it by water.
  - **Inland bodies:** a river if long and thin (`area > 9·maxDist²`, at least 14 tiles). Otherwise a lake if 110+ tiles, or a pond. Marsh (tile 29) is always a pond.
  - Counts: sea 205k, river 6.8k, pond 7.3k, lake 3.9k.
  - `WDEP`: 0.12 for shallows, 0.3 surf, 0.55 marsh; deep water deepens with distance from land.
  - `FLW`: rivers flow down the distance from their mouth (river tiles that touch other water). A landlocked river runs from its farthest end. Smoothed twice.
  - `lv.waterKind`, `lv.flowAt`.
- **The surface** (the sea plane's shader, every tier):
  - `WTX` is a W×H texture: G depth, B kind, A flow angle.
  - Colour and opacity come from it:
    - Sea: turquoise to deep blue, opacity 0.22 → 0.96.
    - River: grey-green, with two layers of noise streaks scrolling along the flow.
    - Lake: blue.
    - Pond: green, opacity 0.58 → 0.97.
  - The material is transparent; `renderOrder` 1.
- **The bed** (`bedOf`):
  - Tile 3 and the shallows (20/21/29) are drawn as a bed at depth: shallows −0.45, surf −0.55, marsh −0.5, swim water −0.98, open sea down to −1.7.
  - Its colour by kind and depth: sand / pebble / mud / lake sand.
  - The bed's edge rises to −0.32 to meet the bank.
  - `wet()` is now by tile, and `wl()` is the water level (−0.3), so banks still slope to the waterline.
- **`ground()`** for tiles 20/21 is −0.42 (was −0.05): he wades shin-deep instead of standing on the water.
- **Fixed:** the inland water vanished far from the map's middle (V330's cullFar fix), with nothing under it.
- **core.js:**
  - A swimmer in a river is carried at 0.35 u/s along `flowAt`.
  - `ripple()` / `tickRipples()`: a pool of 14 rings that spread and fade over 1.5 s. Swimming lays one every 0.32 s (0.9 still). Wading lays one every 0.26 s (1.2 still), and `kick()` throws 4 drops per ring while walking.
- Seen: the beach shallows over sand; the Frostfells lake (blue); the Greenwood pond (green); Hearthvale's millrace with streaks running, swimming and ripples; wading in the Sea Meadows surf. Not seen: frame rate on a real GPU with the transparent sea.

## V333 — the swell, the surf, rain rings, the shallow dive (shipped together with V332)
- **world.js, the sea plane:**
  - Subdivided every 3.2 units in the realm.
  - Vertex shader `_swell(p,t)`: three crossing sines, about 0.07 + 0.045 + 0.02. Masked by `uWK`: the sea by depth (0.3 → 0.9), lakes at a fifth, nothing on rivers or ponds; full beyond the map's edge. `uWT` = `DETAIL_TIME`.
  - `lv.swellAt(x,z)` is the same in JS.
  - **Surf (every tier):** where the sea's shore map (`uShore`) is lit, white lines `fract(shore·2.4 − t·0.2 + noise)` roll in to the beach.
  - Beds and the shallows' bed have no tile-to-tile colour jitter, which showed as a checkerboard through clear water.
- **Swimmable water** (`SWM`) is now measured from any tile that isn't deep (shallows included). A wide surf belt had left the deep beyond it all too rough.
- **core.js:**
  - The knight bobs with the swell while swimming (`K._bob`).
  - Jump while swimming starts the shallow dive (`K._under` 1.5 s): pose `'under'`, 0.3 down, speed ×1.05 (swimming ×0.58), bubbles rising (popping in rings), a splash coming up, then a 0.8 s cooldown.
  - Rain or storm (`world.weather.now`, amount > 0.2): 22–38 rings a second on water within 10.
  - The ripple pool is now 40.
- **knight.js:** `'under'` mode: flat out, head tucked, arms sweeping from overhead back to the hips, a frog kick. It's added to the exclusions.
- Seen: swimming off the Sea Meadows beach (bobbing), under the surface, the beach with surf lines, Hearthvale's millrace in rain with rings and streaks.

## V334 — the living water (engine/waterlife.js)
- New `WATERLIFE.attach(world)` (cities/luminar.js after WOODLIFE; build order after woodlife.js). Creatures are spawned near you every 0.7 s up to their limits and let go beyond 30 tiles (60 for sea life). Each kind follows `world.waterKind`.
- **Fish schools** (up to 6):
  - 5–9 small fish, or about 1 in 6 a single big one ×2.6.
  - Colours by kind: sea silver-blue, river brown trout, pond carp (orange, gold or white with patches), lake silver.
  - They swim between the bed and just under the surface. Their tails beat. In a river they turn their heads into the flow.
  - Within 2.6 of a swimming or wading knight they dart away (2.4 u/s for 1.2 s).
- **Crabs** (up to 4, by day): on sand (tile 19) within two tiles of the sea. They walk sideways in short bursts, run from you within 1.8 and vanish into the sea.
- **Frogs** (up to 4): on banks next to ponds and lakes, the throat breathing. Within 1.5 they hop into the water with a ripple.
- **Dragonflies** (up to 5, by day): dart about over rivers, ponds and lakes, with flickering wings. They keep clear of you.
- **Ducks** (up to 2 families, by day): a mother and 0–3 ducklings following her track on swimmable pond or lake water, leaving ripples. They paddle away from you.
- **Swans:** a pair on a lake, now and then.
- **Dolphins:** a pod of 2–4, 16–32 tiles out on the open sea, beyond the swimming water. They leap in arcs, with rings where they go in and come out.
- **The whale:** every 70–150 s, 26–44 tiles out, its back rolls out of the sea over 9 s with a spout and its flukes.
- core.js `L.ripple(x,z,k)` exposes the ripple pool to them.
- Seen: a leaping dolphin, a crab on the Sea Meadows beach, a frog and a dragonfly at the Frostfells lake, a duck with ripples, lake fish and river trout through the water.

## V335 — climbing (shipped with V334)
Zak's choices: marked faces and ledges, with shimmying and pulling up; no stamina.
- **world.js:**
  - `climbs()` (built on first use): every edge between two `MAINC` tiles that rises 1.2–18 (not a stair, a house or water) is a face. Faces in a line with the same side make a run.
  - A run is marked on Crystalpeak, on Hellgate, and otherwise when `hsh(run) < 0.42` (2461 faces in all). Vines on Hellgate, in forest, marsh and farmland, or `hsh < 0.25`; otherwise paint.
  - `lv.climbAt(x,y,d)` returns the marked face on side d of the low tile. `lv.climbsNear`.
  - `lv.faceOut(f,y)`: Crystalpeak's leaning rock stands out by `lean·(1−t)²·1.15 + 0.15`, elsewhere 0.02.
- **core.js:**
  - Walking into a marked face (input within 45° of it, within 0.4 of the edge, on foot, not swimming or airborne) takes hold (`CL`), with a one-time tip.
  - On it, the camera-relative stick goes up/down by its part into the face (1.0 u/s up, 1.3 down) and sideways by its part along it (0.85). Shimmying passes onto the next marked tile of the same face if your height fits it.
  - At the top (0.3 under) pushing up pulls over (0.6 s: up, then onto the top 0.55 in). At the foot, pulling back steps off. Jump lets go, a fall from that height (fall damage applies).
  - The knight is held at the face, offset by `faceOut`. `gy = P.y` while climbing, so no gravity. `K.climbing` blocks attack and guard (combat.js).
  - **Climb down:** one live spot follows you when you stand within 0.45 of the top of a marked face. It takes hold 0.3 under the top.
  - **The marks** are rebuilt each time you move 7 tiles, for faces within 30: instanced paint-dabs (a zigzag every 0.42 up the face), and vines as 3 strands with leaves every 0.22.
- **knight.js:** the climb pose's stroke follows `K.climbRate`, so it's slow when still.
- **waterlife.js:** every creature's shapes are made once and shared. The V334 smoke had two browser crashes in the race and lists minigames, likely from memory, after the creatures' geometries piled up undisposed.
- Seen: climbing a vine face (2.3) near the start and pulling up; climbing 2.4 of a 7.65 Crystalpeak face below the plaza with paint-dabs; the 'Climb down' prompt at the top.

## V336 — the river bridges after Zak's pictures; the ducks
- **New engine/bridges.js:** `BRIDGES.build(scene,{a,b,w,deck:u=>y,style,water})`, in the build before world.js. A bridge is built slice by slice along its length, then merged by material and frozen.
  - **'town'** (the Kromlech picture): warm stone; a cobbled deck (an instanced cobble layer) humped over one round arch; voussoirs ringing the arch on both faces; low parapets with a pale coping; square capped pillars at the ends, the crown and the quarters.
  - **'moss'** (the forest pictures): rough grey stone; one arch, or 2–3 on piers with cutwaters when longer than 5; a rubble parapet of uneven height with moss on top; moss along the deck's edges; ivy strands hanging toward the water.
  - **'timber'** (the covered-bridge picture): plank deck on timber arch ribs with posts down to them; stone abutments; posts, a mid rail and a top rail; a shingled gable roof with a ridge; carved horns at both gable ends.
- **world.js:**
  - Each run of planks (tile 12, at most 24 tiles) with land at both ends of one axis, water on at least two sides, and no sea beside it (not a harbour slip) is a river bridge. 10 found: Hearthvale's two on the millstream, eight in the wilds.
  - It's drawn whole by `BRIDGES` (no plank boxes) and humped: `ground()` rises `min(0.55, 0.08 + 0.09·length)·sin(πu)` along it.
  - `lv.bridgeStyle(x,y)`: 'town' within 13 tiles of a building, 'timber' in highland, alpine or ash country, otherwise 'moss'. `lv.bridges` lists them.
- **treetops.js:** V330's four river bridges (`river:1`) are built by `BRIDGES` in the style of where they stand. They're humped (`sag` negative: `0.1 + 0.08·L`, up to 0.5), and their walking follows (`bY`).
- **waterlife.js:** the duck rebuilt. A boat-shaped body riding high, a white-edged blue speculum on the folded wings, the tail tipped up, a neck and round head, a flat wide orange bill, dark eyes. The drake has a green head, white collar and chestnut breast. The hen is mottled brown. Ducklings are yellow with dark caps.
- Seen: all ten plank bridges and three of the four river bridges (town, moss, timber); Hearthvale's millstream bridge close up; a hen with ducklings on the Frostfells lake.

## V337 — the trees in the painted look
Zak: the trees don't fit the art style; make them better without crashing the game or making it hard to load. He approved a side-by-side mockup.
- **New engine/trees2.js** (`TREES2`; built before world.js; off in the classic look, in portal worlds, and with `window.NO_TREES2`):
  - **`mat()`:** a `MeshToonMaterial` with vertex colours, a 3-band ramp (138/196/248) and a warm rim (pow 2.6, ×0.2). It replaces the trees' Lambert + detailify. `windSway` and `canopyFade` are applied as before.
  - **`restyle(geo,kind)`:** leaf vertices (green colours) get their normals bent out:
    - from each clump's middle, blended 62% toward the crown's middle (broadleaves), or
    - from the crown's middle (95%; pines from their axis).
    - Leaf colours scale 0.74 → 1.16 from the crown's foot to its top, and lighter toward its outside.
  - **`cards(kind,geo)`:** 34–64 leaf-cluster quads (0.6–0.92) on the crown's surface, facing out with crown normals, tinted by the crown's colours.
    - The texture is a 128² canvas of 26 leaves; the material is alpha-tested and double-sided.
    - Drawn as a second `InstancedMesh` sharing the trunk mesh's instance matrices and colours (`userData.card`). Only near chunks within `tuftR+12` (so fewer on low tiers); no shadows.
  - **`register(TREE_GEO,…)`:** three variants each of oak, oakT, birch, birchT, pine and pineT (`'oak#0'`…).
    - **Trunk:** four bending segments, a flare and 4–5 roots.
    - **Broadleaf:** boughs from the trunk's head into a ring of 7–12 clumps with a top clump, laid by seed, the middles kept in `geo.userData.clumps`.
    - **Birch:** leaning, with banding.
    - **Pine:** jittered tiers with scalloped skirts.
- **world.js:** `geo(k)` restyles leafy kinds. `treeList` adds the card mesh. The chunk builder splits each varied kind's list three ways by `hsh` of the position. The LOD switch hides cards with their trunk mesh; cards never cast shadows. The far twins (`geoLo`) are built from the same recipes.
- Seen: the Greenwood and inside a tall wood, old against new.

## V355 — towns at true scale (the houses)
Zak: get the buildings, bridges, castles and rooms proportionate (Fable and medieval-town references); footprints may grow if needed.
- **Measured:** the knight is 1.36 tall outdoors (×0.45, the plume included). Taking him as 1.8 m, a tile is about 1.35 m. The old kit houses were squashed into eaves of 1.5–2.5 (a kit metre was about 0.58 of a unit), so eaves sat just over his head.
- **village3.js true scale** (`TRUE()`; `window.OLD_SCALE` or `?oldscale` brings back the old):
  - A kit metre is 0.74 of a unit, so a storey is 2.3.
  - Storeys (`STOREYS`): cottages 1, houses and shops 2, inns 3. A small house (footprint under 13) stays at one storey about 35% of the time, by its id.
  - Panels: one per 1.55 of width.
  - Upper storeys are jettied: they stand out 0.45 kit-m per storey (up to 2) front and back. Under each overhang go a sill beam, joist ends and plaster fill at the sides. Corner posts follow the jetty, and the roof and gables are widened over it.
  - Roofs are pitched 1.25× steeper.
  - Footprints, doors and collisions are unchanged.
- **Camera:** the kit's toon materials get `canopyFade`, set through `VILLAGE3.setCano(CANO)` from world.js. Walls between the camera and the knight, or close to the camera, dissolve as the trees do.
- Seen: Hearthvale from above, its inn at street level, and the knight beside a house, old against new.

## V356 — broader houses
Zak: the normal houses look too skinny.
- **New tools/widen.py** (biomes.py runs it after doorpaths.py; guarded by `WD._widen`). Every house, cottage and shop under 18 tiles of footprint grows where there's room, keeping its door where it is:
  - a tile deeper at the back (away from the door), and/or
  - a tile wider on both sides along its front.
  - A tile is taken only if it's walkable ground at the house's height: not a lane, step, plank or water, not within a tile of another building, and not a decoration, sign, villager or catacomb mouth.
  - 34 grew (mostly 4×3 to 6×4, 5×5 or 4×4); 27 had no room.
- **village3.js:** houses and shops are two storeys only on a footprint of 18 or more whose shorter side is at least 3.5; otherwise one storey. About 15% of large houses stay one storey, for variety.
- Seen: Hearthvale's millstream houses and its inn, V355 against V356.

## V357 — castles, bridges and rooms at true scale
- **world.js:**
  - `KEEPY` 1.85: every LOOK2 keep (`_keep2`: Ironhold's, Hellgate's, Shadowmere's hall, Stormgate's keep and guardhouse, the portal world's castle) is stretched upright after it's built. The children's y and height are scaled, so the footprint, gate and collisions are as they were.
  - `WALLY` 1.55: every town wall (`TWALL.h`) is taller; Stormgate 4.4 → 6.8.
  - camBlock follows both. It also follows the true-scale houses (`VILLAGE3.storeysOf(b)`: eave 2.31 per storey, ridge +0.62·the shorter side).
  - `window.OLD_SCALE` restores the old heights.
- **village3.js:** `storeysOf(b)` is exported.
- **rooms.js:** `WALL_H` 2.75 → 3.15. Indoors the knight is 2.0, so that's a 2.8 m ceiling for a 1.8 m knight. The front door (glass) is 2.25 tall.
- **tavern.js:** inner doorways 1.85 → 2.3.
- **bridges.js:**
  - 'town': parapets 0.56 with a 0.06 coping; pillars 0.86 with a cap and a knob.
  - 'moss': rubble parapets 0.38–0.48.
  - 'timber': posts 1.9, a rail at 0.62 and another at 0.32, a top plate at 1.9, a roof rising 0.6 to the ridge; the horns follow.
- Seen: Hearthvale's mill bridge, Ironhold's keep, Stormgate's keep and walls, and the Hearth & Home Inn, V356 against V357. The portal castle wasn't seen (the portal has to be open), but it's built by the same builder.

## V358 — Stormgate, the castle city
- **tools/capital.py** (new, in the biomes.py chain after rivers.py; guarded by `WD._capital`):
  - The ring's tile-5 wall tiles (box 458–522 × 658–708) become a walkable cobble wall-walk at E5: 218 tiles.
  - Treetops stone bridges (`rampart:1`) span the W, E and S gate gaps at walk height.
  - 10 stair runs go up from the inner lane, at least 16 tiles apart.
  - Towers stand at the corners (r 1.5) and every 12–13 tiles (r 1.15). The outside tiles under them are closed. Gatehouse drums stand outside each gate.
  - 7 townhouses (`sg_home31+`) have interiors copied from sg_home2. A BFS checks that every target is still reachable.
  - 14 townsfolk with lines and 14 stalls (awnings and market stalls) are added.
  - The tool writes `WD.capital={ring,we,towers,gates,stairs,bunting,box}`.
- **engine/capital.js** (new; in build.py after bridges.js; attached in luminar.js):
  - Instanced parapets, merlons and lips on both edges of the walk.
  - Round towers with courses, crowns, cones and banners.
  - Gatehouses with an arch, a portcullis and banners.
  - Bunting.
  - `camBlock` covers the towers.
- **wilds.js:** the Shrine of the Storm (`s_shield`) moved to `box.x0-7`. Its east wall was blocking the west rampart through the `blocked` set.
- Checked:
  - The whole ring is reachable from the first stair, including across all three gate bridges.
  - In ch2, barrier 7 (Stormgate sealed) still blocks the 21 south-wall tiles, as it should.
  - Screenshots: on the west wall, over the W gate, over the S (harbour) gate.

## V359 — the castle bailey walked; portal worlds checked
- **tools/bailey.py** (new; biomes.py runs it after capital.py; guarded by `WD._bailey`):
  - The bailey's west (x 476), east (x 504) and front (y 676) walls, 59 tile-5 tiles, become wall-walk at WE 5. They join the north curtain at both ends.
  - A treetops stone bridge (`rampart:1`) crosses the stair gate (488–491, 676).
  - Two round towers stand out from the front corners, and their ground is closed. A BFS keeps all 42 doors in the capital reachable, and every wall-walk tile is reachable from the streets.
  - Appends to `WD.capital`: ring, towers, a gate `{side:'K'}`, and `bailey`.
- **capital.js:**
  - Gates with side 'K' get an arch and a portcullis with no drums. The lintel is clamped (`lh`).
  - Corner parapets go on the bailey's front corners. There's no inner parapet where the walk meets another wall-walk tile.
- **portals.js:** `portalSystem` returns `WORLDS` so tests can read the portal data.
- Seen:
  - Mistral's castle (true-scale keep), its cottages, Vesper's cathedral and a Vesper house, and Mount Tabor. All fine; nothing changed.
  - The bailey front with its arch, and walking on the bailey's west wall.
  - The walk test: 256 of 277 wall-walk tiles reachable in ch2. The other 21 are the south wall, sealed by barrier 7 as before. All four bridges can be walked.

## V360 — lived-in streets
- **tools/streets.py** (new; biomes.py runs it after bailey.py; guarded by `WD._streets`). Covers every town except Hellgate and the Homestead.
  - **Bunting:**
    - Cast from each building's front (or its other sides) straight across a single-level lane (constant E, never over a wall-walk or terrace), 3–10 tiles, to the facing wall of another building. Up to 6 lines per town.
    - Where fewer than 4 lines are found, it runs lamp-post to lamp-post (4–10 apart, not crossing a building) with an iron rod raising each end.
  - **Clutter:** up to 8 pieces per town, from town themes (barrel, crate, planter, logpile, fishBarrel, waterjug), against house walls, 1+ tile from doors. Tile 5, not walkable, the usual decor convention.
  - **Stalls:** 2 market stalls (w 2) per town in the most central open 4×3 lane area.
  - Every clutter piece and stall is checked by BFS so that every door in town stays reachable.
  - Writes `WD.streets={bunting:[[x0,z0,x1,z1,town,post?]],signs:[]}`.
  - Hanging signs were tried and dropped: storefront.js already hangs signboards over shops and inns.
- **engine/streets.js** (new; in build.py after capital.js; attached in luminar.js):
  - Instanced pennants in per-town palettes, at ground+2.45 measured a step into the lane, with sag.
  - Lamp-post rods.
  - Optional bracket signs with a swing (unused for now).
- Totals: 38 bunting lines, 57 clutter pieces, 12 stalls.
- Seen: Hearthvale's square and a lane, the Ironhold square, Saltmere's lane, Dusthaven's lamp-post bunting, Crystalpeak.

## V361 — Thornwood, the village in the deep wood
- **tools/thornwood.py** (new; biomes.py runs it after streets.py; guarded by `WD._thornwood`; the backup before it is `head_pre361.js` in the scratchpad):
  - **Decks:** round decks (`r`, `c`) at h 5.2–7.5, plus two stacked lookouts (`upper:1`; the Lodge Tree's crown at 12.2 and the Crow's-Nest at 12.6). The Forester's Tree moved to (300.5, 498.5).
  - **Pods:** the deck houses are re-laid as square-footprint pods (`b.pod`) south of each trunk, doors still south.
  - **Bridges:** 4 rope bridges, edge to edge, with slope ≤ 0.42 asserted.
  - **Stairs:** 3 in `WD.treetops.stairs` (tree, rad, a0/a1 in degrees, from deck or −1 for the ground, to deck, `pine` for the Stair Pine).
  - **Ladders:** 4, re-placed at the round decks' edges.
  - **Pools:** 2.
  - **Forest:** 860 tiles grown from open grass to trees inside the village bounds, keeping the road, lanes, commons, lumber yard, Old Stones, the ground under the decks, the stair feet, ladder feet, decor, folk and signs clear. 10 giants (`WD.treetops.giants`) with closed ground.
  - **Shade:** `WD.treetops.shade=[281,497,30,44]`.
  - **Folk:** villagers on decks move north of their trunk; Benji goes up to the Crow's-Nest. The Chapel Oak sign and Ladder-keeper Mags now point to the Stair Pine.
  - Checks: BFS from the road keeps 13 of 13 targets reachable.
- **treetops.js:**
  - **Heights:** a deck's height comes from its foot (stacked decks take their lower neighbour's).
  - **Choosing what you stand on:** `surf(x,z,y)` picks the deck or walkway nearest height y, and a walkway within 0.7 wins (that's how you step onto a stair foot). `deckAt` and `bridgeAt` are now height-aware.
  - **Stairs:** expanded into fixed-height, no-sag segments (`stair:1`) plus a landing to the target deck. `b.on` (stone or stair) means walk-on from the ground, or step off.
  - **Collision:** `overHead()` blocks walking into a stair 0.45–2.05 above you (ground and decks). Houses and pools block only at their own deck's height. Pods are circles.
  - **The look:**
    - Unique-tree giants with moss and ivy, and giants in the wood.
    - Round decks: board ring, radial boards, skirt, mossy rim, hanging ivy, beams, braces, stilts on low decks.
    - Rail gaps found where walkways cross the rim.
    - Lanterns along the rails, stairs, trunks and doors, through `DAYNIGHT.lamp`.
    - Pods: cylinder walls with board strips, bands, a cone and dome roof, mossy eaves, arched windows, the door with its hood; the chapel has a bell-cote, plus a dark barred version.
    - Stair steps on brackets with a hand-rope.
    - Pool tubs with glowing water and a halo.
    - Instanced glowing mushrooms and crystals on the floor.
  - **Fades:** a deck fades when you're under it at any height. Crown fades now cover the giants.
  - Exposed: `world.floorAt` (G0), `world.shadeAt`, `world.treetops.surf`.
- **style.js:** grass is laid on `lv.floorAt||lv.ground` (the fix for grass on the decks).
- **daynight.js:** `lv.shadeAt` darkens the sun (−50%), greens the fill and fog, and lights lamps (lit ≥ 0.6·k). `lv.shadeK` is smoothed.
- **world.js:** fog near/far scale with `lv.shadeK` (mist in the deep wood).
- **Walk test:**
  - All 3 stairs up and down (Stair Pine from the ground and back to the ground).
  - All 4 bridges.
  - Ladder tops on their decks.
  - Walking into the pine stair from the ground is blocked.

## V362 — strangers on the road (trust replaces the domes)
- **cities/luminar.js:**
  - **Domes:** `sealed:i=>i===9&&!cleansed(8)`. Only Hellgate keeps Abaddon's dome and its barrier ring. The game-menu intro text was updated.
  - **Trust:** `trusted(t)=t<=S().chapels`, i.e. the town before is cleansed (Hearthvale always).
  - **Talking:** `ENGINE.talkGate(f)` (new hook, asked first by core.js `act()` for any folk). On the world level it covers `v:` villagers whose `f.town` isn't trusted; inside, `in:<id>` levels whose building's nearest town isn't trusted.
    - Outdoors: stranger lines from TL pools, picked by a hash of the key:
      - kids and guards have their own;
      - 35% "heard of you from {last}" once a chapel is cleansed;
      - towns 2+ ahead get "fearful, hidden hope" lines;
      - a third add the town's own line.
    - Indoors: a shop or inn keeper says one wary line, once a session, then their action runs. The Hooded Stranger refuses bounty work. Other folk get stranger lines.
    - So: no errands, clues or bounties until trusted.
  - **Catacombs:** spots added by each `CATACOMB.attach` (t>0) are wrapped (`TRUST_LOCKS`). Untrusted → the villagers-chained lines plus a toast "Cleanse {prev} first — word travels." Chains and a padlock are drawn at the entrance while locked.
- **engine/core.js:** the `talkGate` hook in `act()`.
- **Tested:**
  - ch0: Ironhold, Saltmere, Dusthaven and Stormgate folk are strangers; their catacombs are chained.
  - ch1: Ironhold is open, and Saltmere folk hear of you.
  - ch5: up to Dusthaven trusted.
  - The Hellgate ring still blocks; the other rings don't.
  - The Ironhold smith's wary line comes first, then the shop.

## V363 — garlands in the trees
- **treetops.js:** `festoon()` gathers leaves (`GL`), lamp-jars (`GJ`) and moss strands (`GM`) along a drooping curve.
  - Used on: deck rails (every other post pair), stair hand-ropes, and both hand-ropes of each deck-to-deck rope bridge (one festoon per ~2.2 m).
  - Lanterns go on the rope bridges' end-posts.
  - Built at the end as 3 instanced meshes: leaves as double-sided diamonds in 5 greens, jars using `glow(0xffd27a)` so they dim by day, moss as thin cones.
- **streets.js:**
  - Bunting is capped at 3 lines per town.
  - Thornwood's lines render as leaf garlands plus lamp-jars, no pennants. The lamp-post rods stay.

## V364 — a cleaner settings menu
- **engine/settings.js** (new, first in the build):
  - **Difficulty** per hero in `GAME.S.diff`:
    - story: dmg ×0.5, mends 2% every 2 s after 8 s without a hit;
    - normal;
    - hard: dmg ×1.4, chest potions ×0.5 (floored, so a single potion is lost).
  - **Brightness** (0.6–1.5) is a CSS filter on the canvas. **Field of view** (45–80) is set as `ENGINE.fov0`. Both are saved on the device in `klk3d_settings`.
  - Clears the old test-switch keys (classic art, flat ground, classic view, hand-keyed movement) so every player has the new looks.
  - It reads ENGINE/GAME lazily, because ENGINE is declared after it and is in the TDZ at load time.
- **menu.js:**
  - System is split into the sub-pages Game, Display, Sound, Controls and Saves (`sysSub`, the shared `subBar`, LT/RT).
  - Sliders have −/+ buttons (`set:key.±`) plus a range input (`data-range`, live `input` handler, `setVal`).
  - Difficulty buttons (`diff:`), mouse and controller toggles (`minv`, `pinv`, `pswap`).
  - The old view, mocap, artstyle and look2 rows are gone.
- **combat.js:** `takeHit` scales by `SETTINGS.dmg()` and stamps `SETTINGS.hitAt`. Aim FOV follows `ENGINE.fov0`.
- **core.js:** the first-person FOV base is `ENGINE.fov0`.
- **catacomb.js:** chest potions go through `SETTINGS.potions(q)`.
- **pad.js / keys.js:** expose `opt()` / `saveOpt()` and `saveMouse()`.
- **shell.html:** slider styles.
- **Tested:** all five pages; brightness and FOV apply live; the FOV slider; reset; difficulty multipliers; Story mending (50→54 in 5 s; Normal unchanged); the music slider; mouse speed and invert.

## V365 — the sounds of Luminar
- **sound.js:**
  - **Footsteps:** up in the trees (`treetops.up`) → plank, or stone on a stone bridge or rampart. Tiles: 5/6/8/10/14 → stone (cobble lanes and the wall-walk), 12 → plank, 2 → gravel, 0/18 → grass.
  - New step sounds: plank (with a 22% creak), gravel (crunch), grass (swish).
  - **New ambience loops:** river babble (made in code: noise plus bubble chirps), crowd murmur (speech-shaped brown noise), leaves (high-passed white noise).
  - **The scan** now counts sea vs river tiles (`waterKind`), tree tiles, and which town you're in and how far in (`townK`; Stormgate counts out to 36 so its walls are town).
  - **Levels:** river by river tiles; leaves by trees, Thornwood shade and gusts; crowd by town and daylight (Stormgate ×1.3, Hellgate silent, inns always).
  - **Voices** (on the ambience bus): gull, ship's bell, anvil, chapel bell, woodpecker, owl, frog, creak, laugh, hammer, camel, chime.
    - Each town has its own voices with a period and a day/night setting (`TOWNV`).
    - Gulls by the sea by day; woodpecker by day and owl by night in woods.
    - Rope bridges creak while you're moving on them.
    - A cleansed town's chapel bell rings 3 strokes at 7, 12 and 18.
  - The ambience bus gain follows `SETTINGS.amb`. Added `SFX.voice(k)` and `SFX.dbg()`.
- **settings.js:** `amb` (0–1, on the device). **menu.js:** an Ambience slider on the Sound page.
- **Tested in game:** surface, town, water and tree readings, and loop gains, at Hearthvale, Saltmere, Ironhold, a Thornwood deck and rope bridge, the Stormgate wall, a path and a river bank.

## V366 — living in the world (immersion, part 1)
- **engine/immerse.js** (new, after sound.js):
  - **Gaze:** every 0.35 s it scores targets in front of him (within ±110°): alert foes and bosses (14), folk (7), woodlife beasts (12), chest and read spots (5). The score weighs the kind, distance and angle, and keeps the current target. It sets `K.lookYaw` / `K.lookPitch`.
  - **Footprints:** 60 pooled ovals laid on sand and snow every 0.55 units walked (its own stride count, not tied to sound), fading over 30 s.
  - **Wet:** rain/storm (outdoors), water underfoot or swimming soak him; he dries over about 40 s. Up to 24 drops fall from him.
  - **Breath:** puffs in cold places — Tabor before the thaw, snow climate, y>14, the Northern Reach.
  - **Rumble:** a wrapper on `SFX.play` maps hit, crit, hurt, block, parry, bite, catch, chestOpen, levelUp, knock and door to rumbles.
- **knight.js:** a sprung head turn (×0.72) and chest turn (×0.22) plus head pitch, from `K.lookYaw` / `K.lookPitch`, applied after the mocap pass.
- **audio2d.js:**
  - `o.pan` on tone and noise (a StereoPanner).
  - A convolver echo (a generated 2.5 s impulse) fed from the effects bus, with its level in `audio.verbWet`.
- **sound.js:**
  - Loops get panners. The river and sea pan toward where their tiles lie.
  - Town and wild voices play from a point (`voiceAt`), panned and quieter with distance.
  - Echo level by place: catacomb/chapel 0.5, sanctuary/keep/caves 0.36, interiors 0.12, deep wood 0.05.
  - Rumble on thunder, plank and stone steps, and hooves. Added `SFX.surface()`.
- **pad.js:** `PAD.rumble(strong, weak, ms)`, using the gamepad's vibrationActuator and respecting `SETTINGS.rumble`.
- **settings.js:** `rumble` (default on). **menu.js:** a Rumble toggle in Controls.
- **Tested:** the gaze turns about 0.55 rad toward a nearby villager; the surface reads sand in the Dust Sea and prints are laid; water soaks; echo at 0.5 in cata1, falling outdoors.
- **(V366, part 2) immerse.js:**
  - **DISCOVERY:** checks the zone name every 0.5 s (real time). Leading emoji are stripped, and so is everything after " · " or " — ". A name not yet in `S.found` gets the `#dcard` title card (with a `SUB` subtitle for the eleven places), a harp arpeggio, and fades out after 4.8 s. It is skipped while foes are alert.
  - **LOOKOUTS:** the 3 watchtower tops (`world.lmarks` = `LANDMARKS.attach`, which is now kept), the Thornwood upper decks, and Stormgate's north wall get "Look out" spots, hidden unless you're at the right height. Choosing one: `hold(13,'sit')`, a `window.__view` orbit that drifts out over 12.5 s (real time), day → 0.765 (night → dawn), full health, then the view text plus Psalm 19:1.
  - **Immersive screen** (`SETTINGS.calm`, Display page): `body.calm` fades `.plate`, `#minimap`, `#menuBtn`, `#help` and, on non-touch devices, the action buttons. It applies while you're moving in the world with no danger within 16, health ≥ 60%, and no menu or lookout open. Things return after 1.6 s standing still.
  - (`world.landmarks` was already in use by another module, hence `lmarks`.)
- **(V366, part 3) engine/hearth.js** (new, after immerse.js):
  - **Firewood:** "Gather sticks" (+3 when `fdens`≥4 or in shade, a cap of 18; new heroes start with 6). `SHOP_ITEMS.firewood` (3g) and `snare` (5g) are added, so the village shops sell them.
  - **The campfire:** needs 3 firewood, outdoors (world/pw), on the ground, not up in the trees or on the water, 1.3 ahead of you.
    - Drawn with a stone ring, logs, 5 flickering flame cones, embers, smoke sprites, and a PointLight (not on Low).
    - Burns 8 min, then 60 s of embers. `L.campfire` drives the crackle in sound.js.
    - "Sit by the fire" (hold sit) opens a sheet: cook raw→dish, eat, sleep (to dawn 0.27, next day, full health, saves; the fire burns down), the lyre (`LYRE.set(true)`), read a verse (10 KJV), put it out, stand.
  - **Dishes** added to `SYS.POTIONS` with `food:true` (heal + fx, ms): grilledFish (swift 3 min), venisonSteak (might 4 min), rabbitStew (iron 4 min), roastFowl (eagle 4 min), goldenFillet (full + might 5 min).
  - **The hunt:** `HEARTH.arrowHit` is called from the combat arrow loop. It hits deer, rabbits and birds (not foxes or tame animals). The animal lies still, and a "Gather" spot gives venison ×2 + hide, rabbitMeat or fowl, with thanks and Genesis 9:3.
  - **Snares:** in the world where `fdens`≥3, up to 5, stored in `S.snares`. Ready after 0.09 of a day; 80% chance of a rabbit; the snare is returned.
- **state.js:** `drink` applies `fx` after `heal` (meals).
- **menu.js:** dishes are kept off the Potions list. A Provisions section (`HEARTH.provisions`) with `hearth:` actions.
- **woodlife.js:** beasts that are down stay put (dropped beyond 60). Crouching cuts their scare distance to ×0.45.
- **Tested:** gather 6→9, snare set and checked (returned), fire built (−3), cook trout → Grilled Fish, eat (+35, swift), a deer shot down and gathered (venison 2, hide 1).

## V367 — fireside recipes, rest healing, fireside listeners, idle moments
- **hearth.js:**
  - **Ingredients** (`ING`): fish (any catch, via `KIND`), venison, rabbitMeat, fowl, wheat, barley, grapes, mustard, salt, spices, bread.
  - **Recipes** (`RECIPES`, matched on sorted kinds by `recipeFor`): the five basic dishes plus saltFish, loavesFishes (Matthew 14:20), fishermansBread, spicedVenison, huntersStew, rabbitPie, glazedFowl, raisinCake, barleyPorridge, flatbread, pilgrimsBroth, harvestBread, feastPlatter. Anything else → plainMeal (+40).
  - **The pan:** the fire sheet has ingredient chips (`pick:k`, max 3), `cookpan`, `clearpan`. A new recipe is stored in `S.recipes` with a journal note. Eating shows the dish's verse. Recipe book under Provisions.
  - **Rest** `rest(dt)`: while `ENGINE.holdMode==='sit'`, or the lyre is on and you're still: 3%/s near a campfire (3.5) or indoors at an inn, else 1%/s.
  - **Listeners** `visitors(dt)`: lyre on within 4 of the fire → after 6 s a traveller (`TRAVELLERS`: Hob, Ada, Tamsin, Old Gideon, by day) sits across the fire; the pet `PETS3D.dart`s beside it; after 12 s `woodlife.make` puts a tame deer or rabbit 6 m off. Lyre off → the traveller speaks a goodnight and leaves 4 s later; the beast flees and is dropped.
  - rest/visitors run on real seconds (`performance.now()`), not frame time.
  - Smoke sprites get a soft radial `puff()` texture (they drew as squares in V366).
- **core.js:** `ENGINE.hold(s,mode)` keeps the mode; `ENGINE.holdMode` getter.
- **woodlife.js:** `make(kind,x,z)` (tame `visitor` deer/rabbit) and `drop(b)`.
- **immerse.js:** `idle()` after 14–30 s still in peace: by river/pond water, kneel to drink (`hold(2.6,'kneel')`); at night or with a blade drawn, look at the sky; otherwise stretch. Real-second timing.
- **knight.js:** `K._ip` idle pose, applied after all arm overrides: stretch = back arch, a twist each way, head back and a neck roll; sky = head tilted up. Arms-overhead via rotation or IK didn't read in this rig (mocap layer), so the stretch is back and neck only.
- **Tested:** venison+barley+salt → Hunter's Stew into the book; bread+fish → Loaves & Fishes; a random pair → Plain Meal. Sitting by the fire healed 163→190. Lyre at the fire: Ada sat down, a deer came, Ada said goodnight on stopping.

## V368 — camp button, the hunt fixed, climbing no longer lifts the world's folk, solid stairs
- **hearth.js:**
  - **Camp button** `#campBtn` (🏕️, 66px above `#lyreBtn`): shown in the world/portal worlds when not busy, menus shut, lyre away, not sitting at the fire, not boating.
    - `campMenu()` sheet: build (with `canBuild()` reason), gather, snare (pack count, n/5 set), a line on how. Key `u` opens it outside the deep (deep.js keeps `u` for surfacing); the pad/keys label is now "🏕️ Make camp · 🌊 Surface".
    - One-time `S.campGift`: +2 snares, at least 3 firewood, and a toast pointing at the button.
  - **The hunt:** `arrowHit` tests the shaft against the animal's `Box3` (expanded 0.12/0.2), not guessed heights. V367 allowed a deer to 1.35 and a rabbit to 0.45, but shafts fly at 1.35×ps.
    - `gameAt(x,y,z)` lets the crosshair ray (`combat.aimPoint`) stop at game.
    - `huntAim(px,pz,f,R)`: with no foe target and no free aim, the shot turns to the nearest game within a 0.82 dot cone and arcs to its middle.
- **treetops.js `world.ground`:** the climb height applies only within 0.8 of the knight. Before, while you climbed, every villager in the world took the ladder's height. While up, points more than 4 from the knight get `G0` (folk under decks stayed lifted).
- **wilds.js `world.ground`:** the same climb fix for rock ladders, vines and pulleys.
- **treetops.js stairs:** steps are solid blocks (tread down past the one below). The first reaches the ground or deck it leaves; the last tread is flush with the deck.
- **Tested:** a still deer and a rabbit at 7 m both downed by free-aimed arrows, each leaving a Gather spot. Before the fix, 141 folk shifted mid-climb. The camp sheet opens with U.

## V369 — Dusthaven rebuilt (engine/dusthaven.js)
- **DUSTHAVEN.draw(b,g,c)** is called from world.js `WSTYLE.house/shop/inn` (the `c.sand` branches) for `dh_*` buildings at x>200; it returns true when drawn.
  - The art is drawn square to the world in a group counter-turned by the building's `face` (N π, E π/2, W −π/2).
  - `plan(b)` un-swaps the w/h that world.js swaps for E/W-facing houses (detected by `b._dx`).
- **SPEC** per house: `st` (storeys), `hi` (the half or quadrant of the second storey), `h3` (the third's half), `wc` (wind-catcher), `tent`, `rugs`, `court` [x0,y0,x1,y1,gate], `lad` [[side,frac]].
  - Storeys are SH=2.0; the roof walk is at base+k·SH+0.05.
- **Bazaar:** 3.1 high, corner turrets with tiled domes, a ribbed great dome on a drum, a front arcade.
- **DUSTHAVEN.attach(world,WD)** (cities/luminar.js, after WILDWAYS) works out plans from WD (the houses draw lazily in chunks). Base height is the drawn group's y if there is one, else `ground(door)+0.02`.
  - **SURF:** each storey's top. **OBU:** upper storeys and wind-catchers as walls on the roof below.
  - **RAMP:** terrace stairs (auto-placed against the upper storey's face over the most terrace), the inn's street stair plus a landing, and plank bridges home6↔home3, home8↔home1, home2↔home7.
  - The arch home1→pier→arch→pier→home2 spans the N–S road.
  - **LAD:** street ladders per SPEC.lad, and storey-2→3 ladders.
  - Parapets have gaps where things come on.
- **world.ground / canMove** wrap inside the box [255,240]–[318,299]:
  - `up` picks the surface nearest your height; ramps win within 0.7.
  - You can't walk off a roof edge; upper walls block.
  - Stepping onto the inn stair from the street makes you `up`; the stair's upper mass blocks the street.
  - **OBG:** ground walls (courtyards, piers, souk gates, gallery posts, trough, hay).
  - `S.atDh/atDhY` restores you on a roof after loading.
- **Ground:** three courtyards (palm, well, bench, pots); souk canopies over road rows 276–278 every 3.1 with lanterns, and gate arches at x 258.6/306.4.
  - The caravanserai: adobe on the yard's tile-14 walls, gate towers and arch at the west opening (z 290–292), a north gallery (posts placed between the camels) with arches and vigas, packs, a trough, hay bales.
  - The oasis: reeds on sand tiles next to water, five tall date palms.
  - Three folk on roofs (`addPerson`, still).
- **Tested:**
  - Every ramp end meets its roof or street at its own height.
  - Inn: street → stair → roof → terrace stair → second storey.
  - South row: K's ladder (climbed) → bridge → C → bridge → arch → D → bridge → J, no height jumps.
  - Walking off a roof edge is refused.

## V370 — Dusthaven's walkers and old decor
- **dusthaven.js `world.canMove`:**
  - Anyone who isn't the knight (`fx,fz` ≠ `P.x,P.z`; the routine walkers, pets) is judged on the ground rules, whatever `up`/`climb` say.
  - `segHit` traces every step every 0.12 against OBG (margin 0.12), so a thin courtyard wall between two tile centres blocks routine.js's tile-centre route steps. You can always step out of an obstacle you start in.
  - The knight's ground moves also use `segHit`.
- **DUSTHAVEN.decor(d)** is used by world.js's decor loop ahead of `DECOR_KINDS` for decor in Dusthaven's box (x 250–320, y 236–300):
  - `awning`/`marketStall` → `soukStall`: back posts 2.35 and front 1.95, a slanted striped cloth and scalloped valance, a hanging rug, a brass lamp, a rug-draped counter. Wares by hash: spices / pots / rugs / brass lamps / dates. Stalls south of the road turn to face it.
  - `tent` → `bedouinTent`: low ridge, striped black/brown panels, a back wall, a rug, cushions, a coffee pot.
  - `lantern` → `brassLamp`.
- **Tested:** villager steps through the Date-Grower's south wall are refused (both a tile-centre step and a short step); the gate lets them through; walking inside works; with the knight up on a roof, a street step is allowed and a wall step refused.

## V371 — Ironhold rebuilt (engine/ironhold.js), shared roof-walking (engine/roofwalk.js)
- **roofwalk.js:** `ROOFWALK.attach(world,{box,SURF,RAMP,OBU,OBG,LAD,key,ladWho})` is dusthaven.js's walking, taken out to share.
  - It covers surf, ramps, ladders (spots and climbing), the ground and canMove wrappers (non-knight movers judged on the ground, `segHit` traced steps), onEnter restore, and the per-frame climb.
  - `S[key]/[key+'Y']` are kept only while you're inside the box. Dusthaven now calls it (key atDh), and its walk test is unchanged.
- **IRONHOLD.draw:** world.js `WSTYLE.keep` (c.iron) and `WSTYLE.house` (c.iron) for ih_keep, ih_home7/3/4. village3.js `swap` skips anything in `IRONHOLD.REG`.
  - **Keep:** KH 7.2, battered plinth, string courses, pilasters, slits low and lit windows high, a round-arched door with the red shield, merlons (a gap where the stair arrives), four corbelled corner turrets with slate cones, a banner pole.
  - **Cottages:** a terrace of 3 for the Row (painted doors on the two units without the real door), quoins, gable slate roofs, chimneys, a coal-house.
- **IRONHOLD.attach** (cities/luminar.js after DUSTHAVEN). The circuit is nodes (towers 't', gates 'g', the postern 'p'); each node's walk height is ground(node)−0.1+H+0.22 (H=4.2), because the land rolls.
  - **Loops:** NW→N1→N2→N3→NE→E1→E2→E3 (the cliff takes over) and E4→E5→SE→S3→S2→GS→S1→SW→PO→W2→GW→W1→NW.
  - **Wall runs:** pieces of ≤1.2 following the ground, each an OBG; one walk ramp per run, sloping node to node.
  - **Towers:** R 1.3/1.6. Corners have conical roofs on posts and a ballista (OBU); the rest have a brazier (OBU). The platform is a SURF.
  - **Gatehouses** W (74.6,258.65, w5.3) and S (93.5,280.5, w4.2): twin towers, an ExtrudeGeometry arch, a raised portcullis, open gates, arms and banners. One top SURF.
  - **Postern** (74.6,277.6).
  - **Stairs** up the inside (W 75.85/270.15→264.4, S 105→99, E 124.75/240.8→234.4, N 83.6→77.2), with tops at the walk's own height (`walkAt`).
  - **Keep stairs:** up the east face to mid height, then along the north face to the top.
  - **Stakes** before the south wall (z 283.2), the road left clear.
- **Mine:**
  - **Rails:** the old line to the Deepcut (catacomb.js's adit at 123.5,257.5, untouched), a spur to the headframe, a spur to the new working adit (126.9,254.3; rock mound, timbering, lamp, sign, ore cart).
  - **Headframe** (121.5,248): legs, back-stays, a turning sheave, the cage in the shaft collar, a winch-house with a turning drum.
  - **Smelter** (113.5,251.4): a tapered stone stack, glowing mouth and tap channel, smoke puffs, a bellows-house, and a 3.5 m waterwheel (turning) fed by a flume on trestles from a cliff spring.
  - **Sorting shed** (120.8–125.4, 260.4–263.6), ore bins, spoil heaps.
- **People:** a sentry on the north wall and the watch captain atop the keep (`addPerson` 'guard', still).
- **Tested:**
  - Every ramp end meets a floor.
  - A walk from the south stair's foot over the south gate, round by the postern, the west gate and the north wall, to the cliff tower: no height jumps.
  - The keep: ground → east stair → north stair → top.
  - You can't step off the keep's edge.
  - Villagers are refused through the curtain wall and pass the south and west gates.

## V372 — Saltmere: the port (engine/saltmere.js)
- **SALTMERE.attach(world,WD)** (cities/luminar.js after IRONHOLD); walking via ROOFWALK (key atSm, box 44,660–160,740).
- **SALTMERE.decor(d)** (world.js decor loop, after DUSTHAVEN.decor): the old `lighthouse` prop at (60,716) draws nothing; the `sandcastle` by the slip is a capstan.
- **Heights:** water WL −0.06; quay/pier ≈0.02; the pier-end platform PLAT=ground(112.5,726)≈0.18.
- **Harbour wall** HW 0.9: steps up from the quay (77.5, 694.9→698.3), a walk along the rocks to the breakwater (77.5→716.5), then west to the lighthouse.
- **Lighthouse** (60.5,716.5):
  - LH 11.5, banded red/white, tapering 1.5→1.15.
  - The gallery is a SURF at TOP 12.4; the lamp room is an OBU; a beam cone sweeps (brighter at night).
  - The stair: 2.25 turns of 54 'stair' ramps (`spiral`) at radius 2.1.
- **Boardwalk on stilts:** z 702.2 from the harbour wall to x 110.2 at HW, then a ramp down onto the long pier (`ground`).
- **T-head jetty:** SURFs at PLAT, west 89.4–109 and east 116–137.6, z 725.6–727.4. Short ground ramps from the platform tiles.
- **Ships** (`ship()`: the hull is an ExtrudeGeometry of the plan, narrowed to the keel and sprung at the ends; `t` clamped, since a −0 under `pow` gave NaN):
  - **Carrack** (127,731.6): deck 2.1, sterncastle 3.7, forecastle 3.3, three masts (square sails, a red cross, a lateen mizzen).
  - **Junk** (126.5,721.4): deck 1.8, stern deck 2.9, three battened sails.
  - **Longship** (99,730.3): deck 0.75, dragon prow, shields, oars, a striped sail.
  - **Dhow** (99.5,721.7): deck 1.5, poop 2.5, a lateen and a mizzen.
  - **Walking:** main deck and raised decks are SURFs; raised blocks are OBU with a ship stair; masts are OBU; the gangplank (plank ramp) runs from the jetty edge to 0.6 inside the deck.
- **Fleet:** 8 small boats bobbing in the basin (ANIM); 3 drawn up on the beach (OBG).
- **Quay:**
  - A treadwheel crane (55.5,698.6) and the customs table.
  - Cargo: chests, tea chests, bales, spice sacks.
  - The fish market hall (61.8–71.6, 693.3–696.8): posts, a slate roof, ice slabs of fish.
- **Beach:**
  - A smokehouse (80.8,694.7) with smoke and two drying racks.
  - Net lofts ×3 (86.2–93.6), a balcony SURF at NBY (ground+2.4), and a stair from x 97.6.
  - The boatyard: hull on stocks (105,695.8), ribs, scaffold, slipway, timber.
- **People** (`addPerson`, still): the four merchants aboard, the harbourmaster's clerk, a fishwife, the lighthouse keeper (gallery), the boatwright.
- **Tested:**
  - Every ramp end meets a floor.
  - Quay → harbour wall → lighthouse → spiral → gallery (12.4), with 0 jumps.
  - Wall → boardwalk → pier → jetty.
  - Each ship: jetty → gangplank → deck → raised deck (carrack 3.7, junk 2.88, dhow 2.47).
  - Net-loft stair → balcony.
  - Can't step off the balcony.
  - No NaN geometry.

## V373 — Saltmere: relight the lighthouse; living ships
- **Lighthouse, rebuilt as a building you enter** (`engine/saltmere.js`):
  - Tower at (LX 60.5, LZ 716.5): LH 11.5, radius 2.6 → 2.2, TOP = HW + LH (12.4). A door gap faces east, where the harbour walk ends.
  - Inside: a stone spiral of 60 stair ramps (radius 1.72, 2.5 turns) around a central post (OBU ±0.2). The floor at HW is a rough round (3 SURF rects), so the stair foot is reached.
  - The shell fades to 0.16 opacity while you're inside, so you can see the stair.
  - At the top: the lamp floor and gallery SURF ±(LR1+0.9), with the lantern as OBU ±1.05.
  - The lamp: flame and halo show only when lit. The beam turns and is brighter at night.
- **Quest** (`GAME.S.lh={s,oil,wick,flint,lit,t0,hint}`):
  - Arrival toast (once).
  - The keeper inside the tower (custom Talk spot, lines by stage; journal on start).
  - Spots:
    - "Buy lamp oil · 10g" at the fishwife.
    - "Buy a lamp wick · 5g" at the chandlery.
    - "Ask for a flint" at the boatwright.
    - "Light the lamp" at the top: kneel 2.2 s, then lit, t0, +60 XP and a journal entry.
    - "Look out" on the gallery once it's lit (`IMMERSE.sitLook`).
- **Living ships:**
  - Each ship is its own group with entry lists `o.E={surf,ramp,obu}`, registered on dock and removed on undock.
  - Schedule (`SCHED`) on the day clock from t0: `away → arr → moor → dep → gone` (ARR = DEP = 0.045 days). Ships sail along paths to and from the horizon, with bob and heel, and are hidden when away.
  - Nothing comes in before the lamp is lit.
  - A ship holds in port while you're aboard.
  - Two sailors per ship carry crates between the cargo pile, the gangplank and the hatch.
  - Merchants are in `world.folk` only while their ship is docked.
- **Fix (`core.js` + `roofwalk.js`):** the "water too rough, carried back" rule and wading looked at the tile under you. On the jetty arms, a ship's deck or Ironhold's north wall over the pond, that tile is sea, so it could teleport you. ROOFWALK now registers `world.aloft()`, and core.js skips both rules while you're up.
- **Tested:**
  - Door → floor → 60 treads → top (12.4) with 0 jumps.
  - All three errands; lighting; the lookout appears.
  - Schedule over 2.3 days.
  - Aboard the carrack she holds at "moor"; step ashore and she departs.
  - The Dusthaven and Ironhold walk tests still pass.

## V374 — Hearthvale: a hillside village (Riverwood-style revamp)
- **New `engine/hearthvale.js`** (HEARTHVALE.attach / decor / shape). Walking via ROOFWALK, save key `atHv`, box [34,52,170,132].
- **The land (`HEARTHVALE.shape`, called from world.js after `WILDS.shape`):**
  - The valley sides are raised by their own field:
    - East of the stream, up to +8.5.
    - West downs, up to +5.
  - The ground is held only where tiles are built or wet. Flowers, trees, rocks (33) and the sign (16) ride the hill.
  - Each house pad is let into the hill at one level (cut at the back, k≈0.42) and held fixed.
  - The grade near a pad may reach 1.3 within 1.5 tiles (a bank behind the house); elsewhere it stays at 0.52 (walkable).
  - Forest (1) and rock (33) tiles under the new work are cleared to grass, with the walk flag set as WILDS does.
  - Note: the Old Watch landmark (130.5,104.5) and the drovers' camp (155.5,98.5) are kept clear.
- **Nine log houses on terraces** (HOUSES):
  - Built from notched logs, with a steep shingled gable, crossed horns and a stone chimney that smokes.
  - Windows are lit at night; red shutters and flower boxes.
  - A deep porch on stilts, with a bench, a lantern and a barrel.
  - The stair down is off the porch front or along the hill, whichever is shorter (`stair:'front'` overrides).
  - Four two-storey houses have a balcony over the porch and an outside stair up a side lane (a 1.5-wide lane: walkway plus stair).
  - The door spot says who lives there.
- **Valley cottages** (11 houses, from `b.face`): each gets a porch as a flat `ground:1` deck ramp, so you step on anywhere and the door is at its back. Each has a bench, a lantern, flowers, and a lean-to roof.
- **Sawmill** (deck at 119.2–125.4 × 102.8–108.2, cut into the bank):
  - A waterwheel in the stream; a frame saw runs by day while a log advances through it.
  - Logs and planks stacked, a sawdust heap, steps up to the yard.
- **Two plank footbridges:** z 109.6 by the mill and z 72.6 in the north. Arched ramps.
- **Barn** (152,113.6): plank walls, an open loft gable with hay, a hoist beam. A ladder goes to the loft landing and the loft floor, with a pig pen beside it.
- **Watchtower** (148.6,89.4, top +7): braced legs, a roof and a brazier lit at night. A ladder goes up, and there is a "Look out" spot.
- **Palisade and east gate** (x 151.8, z 86–101.6): sharpened logs, a walk on the inside carried over the gate's lintel, and stairs at both ends. The gate leaves stand open, with lanterns and a sign.
- **Yards:**
  - Gardens (fenced, OBG), woodpiles, washing lines (the cloths sway), hen houses.
  - Log steps up the hill from the mill footbridge.
- **Animals:**
  - Hens and pigs use ANIM3 where it loads.
  - Goats in a paddock and a dog on a route round the lanes are self-made.
- **Folk:**
  - Porch-sitters (`f.sit`): Grandmother Lois, Uncle Barnabas, Keturah, Old Jethro, Old Silas, Hannah.
  - Workers: Gideon at the saw, Caleb on the tower, a gate guard on the walk, Mercy by the barn.
  - Sitters go in at night (removed from folk); the watch stays.
- **Night:** porch lanterns, the gate lanterns and the brazier light up, and log-house windows glow.
- **roofwalk.js:** the attach result also returns `cm` (its own canMove), for tests.
- **Tested:**
  - Every log house: stair foot → porch → door spot, with 0 jumps.
  - Every balcony house: porch → lane → stair → balcony.
  - All 11 valley porches step up to the door.
  - Both footbridges, the mill deck, and the palisade walk end to end.
  - The barn and tower ladders up (top heights reached, "Look out" shown).

## V375 — The West River runs deep
- **Data (`tools/westriver.py`, run once; WD._westriver = 'V375'):**
  - Lays the river along one course (COURSE, 45 points from (272,57) to (254.5,492), through the old stream's bed): deep water (3) down the middle and a strip of shallows (20) at each bank.
  - Width by reach (REACHES). The deep is never more than 6 across, so the middle is always within swimming reach.
  - The Dusthaven reach and the Thornwood end stay shallow and wadeable.
  - Rows 94–95 of the north road become one run of bridge tiles (x 255–263). world.js builds it as a mossy stone bridge of arches on piers.
  - No merchants' route crosses anywhere else (checked against ROAD_DATA).
  - The old stream's other strands dry into meadow (182 tiles), so they no longer pull the gorge's rims down.
  - Decor and 416 ford tiles under the new deep water are removed.
  - The menu map is repainted.
  - `WD.westriver` carries the course, reaches, bridge, rope bridge, fallen oak and falls.
- **world.js:**
  - `WESTRIVER.shape` is called after `HEARTHVALE.shape`.
  - The sea's "open water" stops at the West River's box (y ≥ 68), so the estuary counts as river and its bridge is built (the bridge check rejects a run beside the sea).
- **`engine/westriver.js`:**
  - **`shape`:** raises the banks by reach:
    - Earth banks: +1.35, with a face up to 1.7 steep.
    - Gorge: +6.6, with a face up to 2.8 steep (cliffs).
    - Rapids: +3.6, with a face up to 2.2 steep.
    - The face is unclimbable except at the landings: gravel beaches about every 24 tiles in the earth reaches, plus y 190, 336 and 382.
    - Level shelves (r 1.3) at the rope bridge's and the fallen oak's ends.
  - **`attach`:**
    - Sandstone crags (icosahedra) in tiers up the gorge and rapids walls, and boulders in the stream.
    - Earth-bank faces with roots; willows and reeds along the meadows; gravel at the landings.
    - Drifting foam in the gorge and the rapids.
    - Two ledge falls (rocks, a white band, spray).
    - A side fall: a brook off the west rim into the gorge (falling strips, spray, a foam pool).
    - The rope bridge (243.4 → 254.4, y 164): sag 0.9, planks, hand ropes and posts, as a ROOFWALK ramp with `ground:1`.
    - The fallen oak (249.2 → 259.4, y 361): a trunk with its root plate and a flat top, as a ramp.
  - **Current:** `world.flowK` is 2.2 in the river and 3.4 in the gorge and rapids. core.js multiplies the swimmer's drift by it (it was a flat 0.35).
  - A first-swim toast.
  - ROOFWALK key `atWr`.
- **Tested:**
  - The great bridge both ways.
  - The rope bridge and the fallen oak both ways, with 0 jumps.
  - Out of the water at a landing (both banks); blocked at a plain earth bank.
  - The river counts as river with flow along its length (the estuary as lake), and is swimmable except the wadeable stretches.

## V376 — The Crystal River
- **Kit:** `engine/westriver.js` is now `RIVERKIT(key, opts)`. It makes one river from `WORLD_DATA[key]`. `WESTRIVER` (as in V375) and the new `CRYSTALRIVER` are both made with it.
  - Options:
    - `bank` and `steep` heights per reach kind.
    - `landKinds` (where the landings go) and extra `lands`.
    - `crag` palettes per kind: sand or granite, with optional `snow`.
    - `basalt` kinds (hexagonal columns up the faces).
    - `wild` kinds (foam, and a stronger current).
    - `walkKey`, `flag` and `toast`.
  - The fall's side comes from `F.side`. A 'pinch' reach gets a gentler current (1.4).
- **Data (`tools/crystalriver.py`, run once; `WD._crystalriver = 'V376'`):** made from westriver.py.
  - Course: 50 points from (502,306) to (540.5,699).
  - Reaches:
    - Source: y 300–314.
    - Ravine: hw 3, y 314–402.
    - Basalt: hw 3.5, y 402–448, 466–504 and 522–576.
    - Pinch, left untouched (the stepping-stones and the Tide Bell ford; WD.rivers stones and bellFord kept at r 2): y 448–466 and 504–522.
    - Meadow: hw 4, y 576–684.
    - Mouth: hw 4.
  - Stormgate's east road (rows 693–694, x 536–543) becomes a bridge run.
  - Stray shallows on the ravine's banks are dried, and trees cleared at the rope and log ends.
  - No merchants' route crosses it.
  - The menu map is repainted.
  - Crossings:
    - rope (496.3 → 507.7, y 372)
    - fallen pine (527.5 → 539.5, y 564)
  - Falls:
    - a side fall off the east rim at y 352
    - ledge falls at y 330 and 388
- **world.js:**
  - `CRYSTALRIVER.shape` after `WESTRIVER.shape`.
  - The Crystal River's box down to y 691 is excluded from the sea's open water.
  - Bridge runs inside a river plan's `bridge` rect are built even beside the sea (Stormgate's great bridge).
- **Engine:**
  - The ravine banks are +5.6 with a 2.8 face, with granite crags and snow caps.
  - The basalt banks are +2.2 with a 2.0 face, and columns. Landings every 24 tiles in the basalt reaches (y 409, 433, 473, 497, 529, 553).
  - Willows and reeds in the meadows. The current is 2.2, or 3.4 in the ravine. The first-swim toast is the river's own (`crystalSwim`).
- **Tested:**
  - The Stormgate bridge, the rope bridge and the fallen pine, each both ways.
  - The stepping-stones still cross.
  - Out of the water at a landing; blocked at a plain basalt bank.
  - River kind 2 and swimmable along its length (except the pinches).
  - West River re-tested unchanged.

## V377 — The shores of the North Water
- **Context:** the North Water turned out to be the great inland lake (open to the northern sea), not a river. Zak chose "lake shores instead": cliffs, coves, a jetty and a boat out to an island.
- **Data (`tools/lakeshore.py`, run once; `WD._lakeshore = 'V377'`):**
  - The Isle of Quiet: a new island at (398.5,290.5), radii 5.8×4.4, with grass, a sand rim and shallows (116 tiles).
  - Trees are cleared at the jetty root and the boathouse.
  - `WD.ferries` gets a second entry (index 1; the first keeps index 0): Old Tobit's punt from the Crystalpeak jetty (412.2,284.5) to the isle landing (405.2,290.5).
  - `WD.lakeshore` holds:
    - Cliffs: west shore box [386,98,411,178] h 6.8 with coves at y 124 and 150; north-east headland [436,70,455,126] h 5.6 with a cove at y 98.
    - Two jetties: Crystalpeak (417.2 → 411, y 284.5) and the isle (403.2 → 407.4, y 290.5).
    - The boathouse (420.5,281) and the isle.
  - The menu map is repainted.
- **`engine/lakeshore.js`** (LAKESHORE.shape / attach; ROOFWALK key `atLs`):
  - **`shape`:** lifts the land within 12 tiles of the lake in each cliff box, eased at the box ends and lowered in the coves. The face is up to 2.6 steep within 3 tiles of the water. A low hill (+0.6) sits on the isle.
  - **Cliffs and coves:** granite crags in tiers up the faces. The coves get sand, shingle, driftwood and a beached rowing boat.
  - **Jetties:** flat `ground:1` deck ramps, so you step on from the shore (or climb out of the water onto them). Planks, posts, two bollards (OBU), and a lantern lit at night.
  - **Ferry landing:** the ferry sets you on a jetty's end, and the jetty lifts you onto its boards.
  - **Boathouse:** slate roof, a boat inside, nets on the wall. Ruth the net-mender sits outside.
  - **The isle:**
    - A stone chapel with a slate roof and a bell-cote with a swinging bell. Its window glows at night, and the Door spot has a candle line.
    - A stone cross, a garden, three pines and flowers.
    - Brother Elias (four lines; King Karl only as the young king who once sat there).
    - "Sit a while" on the bench (`IMMERSE.sitLook`, Psalm 46:10), with a journal entry once (`S.isleQuiet`).
- **Tested:**
  - The jetty walk from the shore to its end.
  - The isle landing → chapel → back.
  - Both isle spots present.
  - The ferryman is in folk.

## V378 — Crystalpeak, the mountain hold
Zak's choices: dwarf-hold stone; stacked terraces, cliff walkways and a summit lookout; a crystal mine, a waterfall and mill, and the hot spring; snow, folk at work, day and night, and a basket lift.
- **`tools/crystalpeak.py`** (stable when run again: `WD._crystalpeak`) reshapes the south face under the town in WORLD_DATA:
  - The town's edge is squared off at y 260 (tier 10).
  - **Smiths' Terrace:** tier 7, y 261–264, x 446–472.
  - **Miners' Row:** tier 4, y 265–268.
  - **The low village:** tier 0, y 269–277.
  - **The Lift Cut:** x 473–476, y 261–268, floor at tier 0.
  - **The mine's adit:** x 451–453, y 261–264, tier 4.
  - **Stair tiles (10), a tier a step:** 466 and 449 (town↔Smiths'), 461 and 469 (Smiths'↔Miners'), and 458 (Miners'↔foot). The road at x 458 runs from the cairn up to the stair.
  - `WD.crystalpeak` holds the plan. The menu map is repainted.
- **`engine/crystalpeak.js`** (CRYSTALPEAK.draw / drawAlt / decor / attach; ROOFWALK key `atCp`):
  - **`hold()`:** a granite hold-house. Battered plinth, coursed walls, a round arch with a keystone cross, an iron tympanum and iron door, crystal lamps, barred windows, a low slab roof under snow, a broad smoking stack, and rock lumps shouldering over the back.
  - **The town's own houses:** treetops.js draws the 'cave' and 'inca' houses; `drawAlt` takes over its cp_ ones. VILLAGE3.swap skips `CRYSTALPEAK.REG`, and the WSTYLE frost branches ask `CRYSTALPEAK.draw`.
  - **Six rock-cut houses** carved into the terrace cliffs. Each has an ashlar front, a hood, an iron door, lit windows and an oculus, and its chimney comes up on the terrace above. A Knock spot gives lines.
  - **The Crystal Mine:**
    - A headwall over a timbered portal; timber sets and lagging inside, with glowing crystal veins.
    - Rails out to the ore heap, and a cart run by Japheth the carter.
    - A "Look" spot at the vein (Job 28, journal `S.cpVein`).
    - The roof is a `ground:1` walk on the Smiths' Terrace.
  - **The snowmelt:**
    - A spout in the town's cliff, with a falls → pool → flume down each terrace.
    - It falls onto the launder of an overshot mill wheel (turning), then the tail-race and pool. Obed the miller.
  - **The smithy:** an alcove in the town's cliff, with a breathing hearth, a hood and bellows, an anvil throwing sparks, a quench trough and a tool rack. Tubal the smith.
  - **The gallery stair:** a timber stair on iron brackets up the Miners' Row cliff, from the foot (459.3) to a landing over the lip (472.3). Railed and lamp-lit.
  - **The basket lift:**
    - A deck, gantry, jib and pulley at the town's edge, with a winch drum and capstan spokes.
    - The basket is a timber-and-wicker cage on a rope. The foot has a frame and a bell.
    - "Ride down" / "Ride up": the basket is fetched first if it's at the other end, then a 9 s ride. world.ground follows the basket and canMove is locked. Journal `S.cpLift`.
    - Old Asa (top) and Jabez (foot).
  - **Hot spring:** a granite arcade with crystal lamps in its arches, a slate roof under snow, benches and a towel line.
  - **Summit lookout:**
    - A raised round dais (`ground:1`) with a parapet, a spyglass ("Look through"), a bench and a beacon (lit at night), and a pennant.
    - "Sit and look" (`IMMERSE.sitLook`, Psalm 121, `S.cpLook`). Shammah the watchman.
    - A snow plume blows off the top.
  - **Around the terraces:**
    - Iron rails along the edges; Miners' Row's rail holds you (OBG).
    - Snowbanks, the low village's well, a snowman and a sled, a woodpile.
    - Three free-standing hold-houses at the foot.
  - **Day and night:** the crystal lamps brighten after dark. Folk go indoors at night, except Asa, Jabez and Shammah.
  - The decor hook hides old decor under the new pieces.
- **Tested:**
  - The main stair up and down, the west stair, into the adit, and the roof walk both ways.
  - The gallery stair up and down.
  - Miners' Row's edge holds.
  - The lookout dais.
  - The lift down and up (journal written, movement free after).
  - Folk at night.

## V379 — Hearthvale's homes, a safer Crystalpeak, a roomier Saltmere
Zak's notes: Hearthvale's mill stairs and porches were hard to reach and crowded; the knight couldn't get onto the porches (though they were nearly level) or reach the balcony stairs; a sleeping demon camp sat in the town; folk walked through walls; he was ready for interiors. Crystalpeak needed tidying, and its stairs and lift sometimes dropped you to the ground. Saltmere was crowded.
His interior answers: all nine log houses plus the mill; folk at home, an upstairs you can climb, and something to find.
His Saltmere answers: the beach and lofts, the quay and market, and the harbour water.
- **`engine/roofwalk.js`:**
  - A level SURF marked `step` (a terrace or porch) is stepped onto and off wherever the ground beside it is within `step` (default 0.6) of its height, like a `ground:1` ramp.
  - Entry is looked for up to 0.24 outside the surface, so the walk's own OBG edge doesn't stop you short of it.
- **`engine/hearthvale.js`:**
  - The log houses' terraces and the mill deck have `step:0.6`.
  - A balcony house's side lane is `LANE=2.4` (was 1.5), so you walk past its outside stair to the foot at the back. The stair moved out to `W2+0.5+LANE-0.48`.
  - Hilltop Lodge moved to z 98.8 and the Watchman's House to x 138.9, to keep clear of their neighbours. The Lodge's washing line went behind it.
  - The valley cottages' porches now have OBG on their sides and front rails, so folk come up through the front gap instead of through the rails.
  - **Interiors** (`in:hvl_<id>:0/1`, grid rooms via `gridRoom`):
    - Nine log houses plus "Under the Sawmill". The Door spot is now "Go in", and the balcony houses have "Go in" upstairs off the balcony.
    - The exits are spawn functions that set `atHv`/`atHvY`, so you come out onto the porch (or the balcony) at its height.
    - One or two folk at home in each.
    - One find each ("Look", once, `S.hvFind[id]`): a journal entry and 25 XP. The goatherd's and the dairywoman's give a healing draught, and the trapper's 20 gold.
    - The mill hatch is on the deck, and the mill room has a turning cog.
- **`engine/sneak.js`:** `NOCAMP` keeps the demon camps out of Hearthvale's vale [30,48,176,136]. One camp had been placed at (125.5,100.5), by the sawmill.
- **`tools/crystalpeak.py`** (now just re-applies: every write is a plain set):
  - Every flight is one stair tile per tier, both ends included: 466 and 449 (y 260–263, tiers 10→7), 461 and 469 (263–266, 7→4), 458 (267–271, 4→0). Each now meets its terraces level; they had been short a tile, leaving a 2.6 drop at each end.
  - The old trail's dip at (466,258–259) is made level.
  - The Lift Cut's east side (x 477–479, y 258–268) is living rock.
- **`engine/crystalpeak.js`:** inside the hold, the knight (not up on a walkway) can't take a step that crosses a tile edge with more than 1.1 of rise or drop.
  - The engine let you drop off any edge onto the realm's main ground, and every terrace is joined to it by stairs.
  - Terrace lips, stair sides and the town's edge over the Lift Cut all hold now.
- **`engine/saltmere.js`:**
  - **Cargo:** moved west beside the crane, with the customs table at its head.
  - **Market hall:** 2 m toward the water and 1.2 m shorter.
  - **Smokehouse and racks:** moved to the old boatyard's spot.
  - **Net lofts:** moved east (x 122.7–130.1) down by the water, their balcony facing the sea; the stair is now at x 134.1→129.7.
  - **Boatyard:** next to the Boatwright's house (x 143); the boatwright and his flint spot went with it.
  - **Harbour:** five moored boats, not eight.
  - The decor under the new spots gives way (`SPREAD`).
- **Tested:**
  - All four balconies, from the stair foot round the lane and up.
  - Stepping onto the terraces from the hill.
  - All ten interiors: go in, owner, find, upstairs, out the door and off the balcony.
  - Crystalpeak's flights up and down with no gaps, and every lip held.
  - The lift both ways.
  - The Saltmere loft balcony and the errand spots.

## V380 — Hearthvale goes home at night
Zak: yes to having the porch-sitters turn up inside their homes at night.
- **`engine/routine.js`:** new `ROUTINE.addResident(id,v)`, so a town's own module can say who sleeps in a building. `rooms.js` already brings a home's residents in after dark, and `sleep.js` puts them by the hearth and to bed.
- **`engine/hearthvale.js`:** `HOMEOF` registers eight residents:
  - Grandmother Lois (`hv_home2`), Uncle Barnabas (`hv_home6`), Keturah (`hv_home7`) and Old Jethro (`hv_home4`).
  - Old Silas (`hvl_lodge`), Gideon (`hvl_saw`), Hannah and Mercy (`hvl_goat`).
  - Each keeps their first line plus an evening one.
  - Hannah is registered as plain "Hannah", because `sleep.js` reads "goat" in a name as an animal and skips it.
  - Caleb and the gate guard stay out on watch.
  - Hannah's house has a second bed.
- **Tested:** at night each house's room has its person in it (abed, or up by the hearth), and they're gone from the porches outside. By day the rooms show only their day folk.

## V381 — Hellgate: the ruins, and the healing
Zak's ask: Hellgate gets the same treatment, cleaned up and made into explorable ruins from the past, with Abaddon, his throne and the chapel up top. The outcast scavengers living in the abandoned fortress city are redeemed after you beat Abaddon and they see the light.
His answers:
- **Look:** dark, then healed.
- **Explore:** ramparts and towers, ruined halls, the processional way, and the undercroft vaults.
- **Outcasts:** shanty camps, wary and sketchy, a scavenger barter, small errands.
- **Redeemed:** they rebuild, the cathedral lives, and the throne hall is opened.

- **`engine/hellgate.js`** (`HELLGATE.attach` / `decor`; ROOFWALK key `atHg`). Everything is keyed to `GAME.S.abaddonWon`, through a DARK group and a LIGHT group plus toggled folk and decor.
  - **The blight:** 46 violet pools on the circles' walkable ground, with rising motes. After the victory, moss and flowers sit at the same spots.
  - **The processional way:** two crowned king statues on each great-stair landing (rows 87, 81, 75, 69, 63), some fallen, with a banner between (tattered violet before, white with a gold cross after). Braziers stand by the stairs, violet before and gold after. Four fallen columns.
  - **Camps** a and b (first circle) and c (second circle):
    - Before: lean-tos, a cookfire, salvage and a chained stake.
    - After: two stone huts with thatch and a cross, a garden bed, and a fire.
    - After, scaffolds stand on the walls in four places.
  - **The rag-market** on the second circle, with three stalls.
  - **Roofless halls on the third circle,** each with walls broken to uneven heights, a door gap under an arch, and rubble:
    - The Hall of Records: shelves, a fallen shelf, scattered books, and the chained Bible's lectern (Psalm 137).
    - The Old Barracks: bunks and the weapon rack (Zechariah 4:6).
  - **The bastions,** west and east on the fourth circle:
    - Each is two broken round towers with a door gap, an inside ladder (LAD), a top SURF at the higher ground plus 4.4, and a "Look out" spot on top.
    - A plank walk with a missing plank runs between the tops, over a rubble heap.
    - The edges of the tops block stepping off.
  - **The undercroft:** arched stairs down at (645, 76.6) and (669, 76.6) lead to the grid rooms `in:hgv_kings` and `in:hgv_archive` (theme `keep`).
    - **The kings' vault:** ten tombs with crowns laid down, the locket, a king's coffer (40g) and a "Read" spot.
    - **The archive:** the chronicle tablet (Isaiah 14:12, journal), and a scribe's chest (two healing draughts).
  - **The cistern** by the Great Gate.
  - **The summit, after:**
    - Candles and white banners on the cathedral steps, with Corvin, Jael and a redeemed scavenger gathered there.
    - The throne hall's doorway fills with light, petals lie on the step, and a "Look" spot (Revelation 11:15) appears.
    - Before, chains hang across both doors.
  - **The outcasts:** each has two figures, a hooded `vill` shade figure before and a plain one after; they swap on the victory.
    - Rook, Old Corvin, Wren, Ash-Mary, Tam the Toll and Silent Jael.
    - Rook's and Wren's "before" figures are muted, so their errand spot is the only prompt.
  - **Errands:**
    - Water: Wren → the cistern → Wren (`S.hg.water`). Reward: a tin cross, a journal entry and 40 XP.
    - Locket: Rook → the kings' vault → Rook (`S.hg.locket`). Reward: 30g, a journal entry and 50 XP.
  - **Market:** a healing draught for 15g before, 8g after.
  - **Toll:** Tam's 3g toll before; after, Thomas gives 12g back (Luke 19:8).
  - **The old decor:** `emberPit` and `lavaAltar` are drawn by the decor hook in two states (burning; cooled to flower planters and a basin of clear water). They're re-applied whenever newly built decor appears.
  - The decor under the new pieces gives way.
- **Wiring:** `tools/build.py`, `cities/luminar.js` (attach), and `engine/world.js` (the decor hook).
- **Tested:**
  - Into both halls.
  - The tower climb, across the plank walk, and can't step off the top.
  - The water errand's steps.
  - Both vaults, their finds and their exits.
  - The swap after the victory: every outcast, both state groups, the market price, and the cooled pits.

## V382 — Hellgate: real fortress walls

- **The walls** (`engine/hellgate.js`, `walls()`):
  - Each circle's wall is drawn as one smooth curtain along its true circle (`CX 658, CY 50`, z squashed by 0.85, radii 52…10). The band is 2 wide.
  - **Profile:** a battered foot, ashlar faces (a canvas texture), a string course, a crenellated parapet on the outer edge (merlons every 1.1 with slits) and a kerb on the inner edge. The walk is flagstones.
  - The wall runs are found by probing the middle of the band (rock or a lower tile means a gap). Their ends are refined by bisection, and each end is capped with the profile.
  - **Gates:** wherever a run ends at a gate, there's a square tower (it blocks), and an arch with a breastwork spans between the pair.
  - **The middle towers** (band tiles at band+2) are stone boxes with a front parapet. The parapet leaves a gap where the bridge from the tower below lands, and the tower's back stays open to the bridge going on up.
- **Ground follows the drawing, not the tiles:**
  - `lv.visE` (new hook in `world.js` `buildChunk`): plain band tiles at band height inside a run are drawn at the street level beside them. Tower tiles are drawn at band height, since `hellgate.js` draws the towers.
  - The far-land mesh gets the same heights (`lv.farMesh`).
  - `world.ground`:
    - Inside a wall's line, it returns the walk's height.
    - On a lowered tile outside the line, it returns street height.
    - Stone bridges' footprints are left to `treetops.js`.
  - `world.canMove`:
    - The parapet (`d > R-0.6`), the kerb (`d < R-1.7`, except at stair heads and bridges) and the tower and parapet solids block.
    - Moves inside the wall zone or on lowered tiles go by height (≤0.8) instead of tile tiers.
    - Anywhere in the city, the knight can't step off a ledge (>1.1, or >1.4 next to a stair).
- **`world.js`:**
  - No climbing faces or vines in Hellgate.
  - Stairs use `HGSTAIR` (grey stone, cheeks 0.85 high, via a new `col.ch` in `city.js` `stairBoxes`).
  - The streets are grey flags (`HGFLAG`).
- **`treetops.js`:** Hellgate's stone bridges are in wall grey.
- **`tools/hellgate.py` (new; safe to run again):**
  - The 282 merlon decor cubes are cleared, and their tiles are wall-walk again.
  - The 18 street-to-wall stairs at ±9 and ±30 are moved out of the band to stand against its inner face.
  - The middle towers' side flights are relaid at bE, bE+1, bE+2 (they used to end in a full-tier step).
  - A 3-wide stair goes down from the last bridge's landing into the citadel (657–659, rows 56–57). It used to be a drop.
- **Moved:**
  - Ash-Mary to z 84.1.
  - Silent Jael (after the victory) to (663.3, 55.6), out of the new wall line.
  - The landing statues back 0.17.
- **Tested:**
  - Up the stair onto the first wall and along it.
  - Held by the parapet and by the kerb.
  - Stopped at the wall's foot, both outside and inside.
  - The great stair from the second circle all the way up, over every bridge and down into the citadel.
  - Down a wall stair.
  - The first circle's east gate and the citadel's west gate.
  - The Great Gate.
  - No folk or spots stuck in walls, before or after the victory.

## V383 — the story opening, and the beta notice with in-game feedback
Zak: an intro (the 2D game's opening, as an illustrated clip) and a beta-tester screen that lets testers send him feedback from inside the game. (A "storybook" art pilot for Hearthvale was built and shown first, but he chose to keep the current look, so it is not in the game: no engine/story.js.) The feedback address he gave is RestfulKnightGames@gmail.com.
- **engine/intro.js (new, `INTRO.play(done[,{at,freeze}])`, `INTRO.up`):**
  - The five beats of the 2D story crawl, plus a closing verse (Ephesians 6:10, KJV) on a glowing cross, as six cut-paper pictures drawn in code (canvas 2D; no image files): the golden Luminar with its castle and towns, Abaddon's rift with winged demons while ten town lights go out, Sir Aldric riding away at dusk, Tobias and the child with the glowing book, the grown knight facing the shadow, the cross.
  - Slow camera drift, captions, a vignette, letterbox bars, fades. Click, Enter, Space or Ⓐ → next picture; Esc, Skip or Ⓑ → straight on. `?nointro` skips it. The title's keys and pad are ignored while it plays (`window.INTRO_UP`).
  - `title.js` `choose()`: a new knight (an empty slot) plays the clip before the usual start.
- **engine/beta.js (new, `BETA`):**
  - A welcome card, once per device (`klk3d_beta_seen`), after the title appears: says it is a beta, where to send feedback, to back up saves (☰ → System → Saves → Export). An optional name or nickname is kept on the device (`klk3d_beta_name`) and sent with notes.
  - A pill, "BETA · V… · 💬 Feedback", at the top while playing; F8 and ☰ → System → Game → Send feedback (`data-act="feedback"` in menu.js, for controller players).
  - The feedback panel: a type (broken / idea / confusing / liked), a note, and a tick to include the place, position, knight and level, chapels, time of day, graphics tier, screen, browser and whether installed. "What gets sent" shows exactly that. Typing never reaches the game's keys (a window-level capture handler).
  - **Sending:** with no form set, Send opens an email draft addressed to `BETA.CFG.email` (RestfulKnightGames@gmail.com) with the subject "[Last Knight beta V…] type" and the note and details as the body, and copies the same text. If a Google Form is set (`BETA.CFG.form={action:'…/formResponse',fields:{type,note,details,name}}`), notes post to it from inside the game instead (no-cors), and wait in `klk3d_fb_queue` when offline.
- **Tested:** title → welcome card → New game on an empty slot → the clip → Esc → the game; the pill; typing `wasd` and `m` in the note moves nothing and closes nothing; the email path (the draft text) and the form path (the POST body). Six pictures looked at. Smoke: 205 levels.

## V384 — feedback goes to the developer's Google Form
Zak made the form (Type, Note, Details, Name) under the games account and sent its pre-filled link. `BETA.CFG.form` in engine/beta.js is now `{action:'https://docs.google.com/forms/d/e/1FAIpQLSeeD7wZTY4CJXxPecGe0IqhHenP38lkoBSDJ-p5T0E3ysGbLQ/formResponse', fields:{type:'entry.612007814', note:'entry.1575516180', details:'entry.1579490428', name:'entry.1430311151'}}`, so Send posts from inside the game (no-cors, form-encoded) and shows "Sent — thank you!". The type is sent as the words "Something is broken", "An idea", "Confusing" or "I liked this". Offline or failed sends wait in `klk3d_fb_queue` and are retried when the game is next online. With `CFG.form` null, Send falls back to the email draft to RestfulKnightGames@gmail.com (V383). Tested here by intercepting the request (the sandbox cannot reach Google): the POST body carries all four fields. A real send from a phone is Zak's to confirm.

## V385 — beta-ready: the whole story in the opening, no double story, devices
Zak wants to beta test this weekend. A first-hour run-through and a device check found these, fixed here:
- **The story told twice:** a new knight saw the illustrated clip (title.js) and then, after choosing "A new knight" (ch0), the old text crawl in `journey()` (cities/luminar.js, `INTRO_STORY`). Now `journey()` starts at the name step when `INTRO.played` (set when the clip starts; `INTRO.played` getter).
- **The clip matches the game's own story:** the 3D crawl has Lady Elara ill at the homestead with the newborn twins, and Tobias taking the knight at three years old. New picture `sceneE` (the farmhouse at night, Elara in the lit doorway with the two babies, Tobias with a lantern leading the little one away down the hill) and the Tobias caption now reads as the game's. Seven pictures, about 64 s.
- **Graphics at start** (hud.js `autoTier`): a Chromebook (`CrOS` in the user agent) starts on Low (Medium if it reports 8 GB and 8 cores); any device reporting 4 GB or less starts on Low (touch) or Medium; phones and tablets Medium; other computers High. The frame-rate governor still steps down from there.
- **Landscape phones** (screens under 500 px tall), in beta.js CSS: the welcome and feedback cards are compact with the buttons in a sticky row, so Begin and Send are always in view (they were cut off below the fold on an iPhone 12 held sideways). The BETA pill, the camp button and the lyre button move to the top row, left of ☰ (they overlapped the quest card; the camp and lyre overlap was older than the beta).
- **Wording:** Send feedback lives in ☰ → System → **Saves** (V383's notes said Game); the welcome card names "Export save file" as the menu does.
- **Checked:** title → welcome card → New game (empty slot) → clip → Esc → chapter menu → A new knight → name (no second crawl) → companion → wakes upstairs at Tobias's with "Speak with Tobias"; lessons done → the goal becomes "Hearthvale's chapel is barred from within. Ask around the village"; out of the cottage door onto the street. Phone (iPhone 12 landscape) and Chromebook-sized screens: cards, pill, HUD. Not checkable headless: advancing dialogue by key (no change from V382 under the harness either), frame rate on real devices.
- **Known (in the tester guide):** continuing a save made upstairs during the lessons resumes in the village square; the world behind the new-game menus shows the last-played knight's village and quest.

## V386 — the beta build
Zak's beta weekend build; nothing else changes over the weekend except emergencies.
- **Continuing mid-lessons** (cities/luminar.js `GAME.resume`): a knight with a name whose `S.tutorial` isn't done goes to `in:tobias:0` (Tobias's hearth). The go is retried at 1.2, 2.8, 3.8 and 5.2 s until the knight is in the cottage, because the title's own close can otherwise swallow it. Before, the title's Continue left him wherever the world had him (the village square).
- **Behind the new-game menus** (`nbg()` in luminar.js): `GAME.pickStart` puts up `#newBg`, a plain dark-violet backdrop (z 19, under the sheets at 20), and `body.klk-newgame` hides the camp and lyre buttons and the BETA pill. `begin()` takes it away as the knight wakes. Before, the last-played knight's village, quest card and buttons showed through.
- **Title version:** `TITLE.show({build:window.KLK_VER})`; it said V179 since the title was made.
- **The opening's moon** in the homestead picture moved down out from under the letterbox bar.
- **Checked:** a new knight from title to waking upstairs, with the backdrop on through the chapter, name and companion menus and gone on waking; Continue on a mid-lessons save lands at (6,7) in `in:tobias:0`; the moon frame. Smoke: 205 levels.

## V387 — props to scale, level ground at doors and gates
Zak: market booths and benches weren't to scale with the characters; rolling hills sat in front of gates and homes in Hearthvale and Ironhold (he gave leave to reshape terrain round any town).
- **Props to scale** (world.js): in the grand overworld (`VIEWMODE.ps(lv)<1`), decor kinds in the new `PROP_SIZED` set (marketStall, awning, farmStand, lantern, haycart, hsWell, brazier, sawpit, chopblock) are drawn at `PROP_S`=0.72. They had been built at the old classic size while folk and the knight stand about 1.1–1.3 tall, so a stall's counter (0.8) came to the knight's chin; it is now about 0.58, at the waist, and the awning eaves about 1.1–1.4. `PERSON_SIZED` (barrels, crates…) is unchanged at 0.45. Market day's stalls (market.js) are built at 0.72×ps instead of 0.85×ps. The sidequest benches (0.7) and the storefront wares (0.7) were already at the folk's size. Measured first: knight 1.32 tall overall, folk 1.1–1.48 with hats.
- **Aprons** (world.js, in ROLL before the chamfer): the land's hills grow with their distance from anything built (`D`). Now every building's door (except decks, stilts, pods, caves and the Inca houses) has a level apron: 4 tiles out, 2 to each side (`D=0`). So do the town gates, with the road through both sides: Ironhold's west gate (60–80, 254–263), south gate (88–99, 274–293) and postern (66–74, 274–281), and Hearthvale's east gate (145–163, 89–101). `WD.aprons` can add more. Hills now begin beyond them, at a walk. Before, a grassy mound stood across the approach to Ironhold's west gate, and the hillside crowded Hearthvale's.
- **Fix:** the new-knight menus' backdrop (V386) now also goes away if the menus are closed with Esc (it waits until no sheet has been open for about a second).
- **Checked:** stalls and lamps beside the knight in Hearthvale, Ironhold, Ashfield, Stormgate, Dusthaven and Saltmere; both Ironhold gates from outside and in; Hearthvale's gate; six doors in five towns. Smoke: 205 levels.

## V388 — Ashfield: the old bell tower, and the rebuilding after the chapel
Zak's choices for Ashfield: walk the ruins, rebuilding in progress, and the fields come alive. "The rebuild doesn't start taking place till after you cleanse the chapel though."
- **engine/ashfield.js (new; `ASHFIELD.attach(world,WD)` from cities/luminar.js, `ASHFIELD.decor(d)` in world.js's decor chain):**
  - **The old bell tower** (tiles 457–459 × 477–479, by the road through the burnt quarter): a square shell of sooted coursed stone, broken to jagged tops (the corners highest), its door to the west, a burnt belfry floor at 6 and the bell's charred yoke. A stone stair climbs its outside: the south face west to east, a landing, the east face, a landing, the north face to a landing at the wall's broken gap, and in onto the belfry. A "Look out" spot up top (IMMERSE.sitLook). The cracked bell lies at its foot ("Look": before the chapel, rosemary on it; after, Tirzah's mould is ready).
  - **The climbable ruin** (463–465 × 475–477, in place of that tile's `ruin` decor): a west wall 0.9 thick standing to 2.2, walkable along its top; broken north and south walls; a lone chimney; rubble. A fallen charred beam runs up from the ground to the wall's top, and another across from the wall to the tower's south-east landing.
  - Walking is `ROOFWALK` (key `afUp`), with ramps overlapping their landings by 0.3. Ground walls (OBG) round the tower with the door left open, and the ruin's walls.
  - **After the chapel** (`GAME.S.chapels>6`, checked every 2 s): the first time it's seen, `GAME.S.afBuild` = that day, and the rebuilding is built.
    - **A new house** on the old frame's plot (496–498 × 500–502), a stage a day: 0, the frame on its footing with bare rafters; 1, walls half boarded; 2, walls up with a door and windows and the thatch half on; 3, finished, with gables, a ridge, timbering and a chimney.
    - **A treadwheel crane** with a swinging jib, a rope that lifts a beam, and a turning wheel.
    - **Builders:** one on the scaffold, a carpenter, a sawyer, a woman at the treadwheel.
    - **The fields** (457–480 × 511–520 and 492–505 × 510–519): a golden floor over the furrows, about 20 stalks of grain a tile with poppies among them, stooks, a reaper and a gleaner (Psalm 126:5, Ruth), a windmill (`mt_windmill` at 1.6) and a granary on staddle stones.
    - The scaffold, timber, log pile and saw-pit decor (from tools/villages.py) are now shown only after the chapel; the old `frame` decor is replaced by the staged house. All of it hides again if a knight without the chapel is loaded.
- **Checked by walking:** in at the tower's door; the north wall stops you; up beam one, along the wall top, across beam two onto the landing; up all three flights onto the belfry (Look out shows); back down to the street. Screens before and after the chapel. Smoke: 205 levels.

## V389 — Ashfield's granary the right way up, and solid
Zak: the small house just before Ashfield's entrance had an upside-down roof and could be walked through. It was V388's granary: its two roof slabs were tilted the wrong way (a V), and the ground blocks for the rebuilding were added to ROOFWALK's list but lay outside its box, so nothing stopped the knight. Fixed in engine/ashfield.js: the slabs tilt the right way, with triangular gable ends; and `world.canMove` is wrapped so the new house, the granary, the windmill and the crane's foot block the knight while the rebuilding is shown (`world.ashfield.solids`). Checked by walking at each: all four stop him. Smoke: 205 levels.

## V390 — Shadowmere: Lamp Walk, Heron Deck, knights' watchtower, fishing life, mist
Zak's Shadowmere answer: all four (boardwalk network, lamps and mist, fishing life, the Knights' Hall). New engine/shadowmere.js, attached from cities/luminar.js after ASHFIELD and listed in tools/build.py. ROOFWALK key `smUp`, box CX±(RX+2/3) × CZ−RZ−16.5..CZ+RZ+2.
- **The Lamp Walk:** an elliptical raised walk round the mere (centre 670,494; radii 23.5 × 13.5; 56 points; 1.25 wide), deck 0.42 above whichever is higher of bank or water, eased so it never dips under its own bank. `ground:true` ramps, so you step on and off anywhere the bank is near its height. Over the channel (x 686–693) it is a rope bridge that sags 0.16, with rope rails.
- **Lamps** every fourth point, with glow and halo. **Lamplighter Hosea** walks the round from dusk (0.74) and again from dawn (0.22), over 0.055 of a day, lighting or putting out each lamp as he reaches it (Psalm 119:105).
- **The Heron Deck:** 669.2–672.2 × 492.6–495.6, 2.9 above the water on nine stilts, railed on three sides; a ladder on its west side from the N–S boardwalk (x 667–669). Look out at the top.
- **The Knights' watchtower:** 682–685 × 466–469, 7 high, in the hall's purple-grey stone, battlements, arrow slits, a banner. Outside stair: south face → SE landing → east face → NE landing → north face → NW landing over the cut-down north wall → the top. Look out. A battlemented wall from the hall (x 678) to the tower along z 468.4, with a gate at x 680.
- **Fishing life:** six eel traps by the walk; an eel-catcher; a smoke hut with drifting smoke and two drying racks at 661,479 (solid); a fisher poling a punt round the west basin.
- **Mist and wisps:** 22 mist sprites drifting over the mere, thin by day, thicker at night and around dawn; six pale wisps at night.
- **Checked by walking:** the whole loop both ways from two starts (largest step 0.12); up the tower stair to the top (Look out shows) and back down (largest step 0.1); the wall stops you either side of the gate and the gate lets you through; the Heron Deck ladder from the boardwalk (Look out shows at the top) and its rail stops you. Smoke: 205 levels.

## V391 — Stormgate, the King's City, on its own map
Zak: make the main gate a door into the capital as a bigger, more explorable map, seamless, like the big towns in Skyrim; walls and skyline left outside; main gate only; "your pet can follow you but you cannot ride it"; Stormgate first, Hellgate later. Then: "Let's actually do stormgate now".
- **The map** (tools/capital_city.py → data/capital_city.json, packed by tools/build.py as `CAPCITY_DATA`): 128 × 124 tiles, about three times the old city. It climbs in nine terraces, e1 at the harbour to e9 at the acropolis (`lift` 1.25). It is drawn by the engine's own `buildWorld` (land `'stormgate'`), so every house, door, room and person is the same kind as in the realm, and the old city's buildings keep their ids (every interior, shop and inn is the one it was).
  - Lower town: the main gate in the west wall, the Gate Square, Gate Street, the Grand Market (Market Hall, Gilded Gate Inn, fountain, stalls, the pet stylist and pet tournament signs), cottages and townhouses, three fishmongers on the promenade along the sea wall.
  - The Royal Avenue (x 60–69) runs straight up the middle: a grand stair at every terrace, tree rows, statues, two fountains, lamps, banners and the King's bunting.
  - West of it: guild and manor terraces, houses with doors on the street, alley stairs between, a little plaza on each terrace and six guild halls.
  - East of it: the Cathedral Precinct on its own walled e4 platform (the cathedral, the close, the bishop's garden with a walk through it from the precinct gate, a fountain court with arches), and the Royal Gardens on four terraces (hedged beds, pools and fountains, statues, topiary, benches, a pavilion).
  - The Navy Harbour: a walled basin between two moles with lighthouses, three warships (ship tiles 36–38), quays, jetties, cranes, warehouses, the Harbourmaster, the Ropewalk, the Admiralty and the Navy Barracks.
  - The acropolis: the bailey court, Stormgate Keep (18 × 10), the Guard Barracks, the Armoury, the Chapel of the Guard, and the training yard.
  - 68 townsfolk, 10 signs, round towers along the walls, a gatehouse at the main gate.
- **engine/capcity.js**: `CAPCITY.on()` (`?capital`, `?capital=0`, `localStorage klk3d_capital`; default on), `CAPCITY.build(o)`, `CAPCITY.map(x,z)`. Its decor: target, column, statue, topiary, bench, arch, crane, bollard. Also the towers, gatehouse and bunting, the Leave spot at the gate, zone names, and the whole city primed on entry.
- **Getting in and out**: in the realm, an auto spot at the west gate takes you in (dismounting you first). The old city is shut (`world.canMove` refuses its inside from outside). The east gate and the harbour stair have a portcullis down, and a guard's word tells you to go round to the main gate. Inside, walking out through the gate puts you back outside it.
- **Every way back to the old city now lands in the new one**: `ENGINE.redirect` (core.js, in `go` and `start`). A spawn inside the old walls (a doorstep, a sign, a landmark) is mapped to the same door by building id, or to the nearest old landmark: the inn, the keep, the sanctuary, the crypt, the race, the pet ring, map travel, Sunfall's ending, and old saves.
  - Saves remember where you stand in the city (`S.capAt`), and loading or resuming brings you back there.
- **Moved into the city**:
  - The royal crypt: `CATACOMB.attach` on the capital, `o.at` placing it in the bailey court, `MOUTH[t].lvl` so the crypt's stair comes back up in the capital, still chained until the city trusts you.
  - Old Benaiah, Leah and Sergeant Abner (`SIDEQ.world` with `skip`).
  - Market day and the fair: `MARKET.attachLevel`, and markets now keep their own map.
  - Christmas: `XMAS.attach(lv, D)`, one set of trees and stables per map, so the tree, the gift-maker, the stable and the Christmas Eve service are in the city.
  - The King's terrace lookout, a minimap, town sounds, and the first-visit toast and journal line.
- **The realm's shell**: Stormgate's houses are not drawn there (`b.noDraw`) and its folk are gone (they live in the capital). The keep, cathedral, walls and towers remain.
- **Graphics**: on the low and medium tiers the city's view and fog close in (`HUD.reapply`). On high and ultra the whole city is drawn. A view up the Avenue draws about as many triangles as Hearthvale's.
- **world.js**: `opt.lift`, `opt.viewMin` / `lv.viewMin`, `LANDK.stormgate` (flat), faces (`b.face`) honoured on the Stormgate land, `b.noDraw`, and `lv.prime(p, R)`.
- **Checked**:
  - A breadth-first walk from the gate reaches every door, sign and townsperson.
  - Step-by-step walks reach the keep's door from the gate, the cathedral's door through the precinct gate, and the harbour jetty.
  - In and out of the inn and the keep, down into the crypt and back up, the cathedral's barred doors, map travel, and out through the gate.
  - In the realm, the piers, the east road and the tilting yard can all reach the main gate outside the walls.

## V392 — the Harbour Gate as Stormgate's main gate, the King's ships, the Royal Mausoleum
Zak: "the harbor shouldn't be inside the city … the crypt, maybe we can build an elaborate mausoleum around the crypt but put it where the harbor inside the city is currently … expand the land a little bit in front of the main gate of stormgate and build a bigger grander dock, where the boats are to scale and you can actually walk up ramps onto them and talk to soldiers/sailors. Also the secret entrance can be deleted." The "secret entrance" was the little stair just inside the west gate, so the main gate is the grand harbour gate on the south. The dock is "a little to the side of the gate". The crypt keeps its guard and its chains.
- **In the realm**:
  - The Harbour Gate (the harbour stair, x 485–490 at z 708) is the way in: an auto spot carries you into the capital.
  - The west gate is walled up (tiles 458,693–694 → wall), and its gatehouse is no longer drawn.
  - The east gate keeps its portcullis down, and its guard now points you to the Harbour Gate.
- **engine/sgdock.js**:
  - `SGDOCK.patch(WD, capOn)` edits the tiles before the realm is built: a stone quay at x 492–534, z 710–713; a pier at x 508–512 out to z 741 with a T-head across x 496–526; deep water under the hulls; the old painted ships (tiles 36–38) cleared; lamps, bollards, crates, cranes, banners and a harbour sign.
  - `SGDOCK.attach(world)` adds three warships built to the folk's scale: the Seraph (16 long), the Gull and the Constance (14). Each has a hull with a royal strake, a raised quarterdeck with its stair, rail, wheel and lanterns, three masts with yards, half-furled sails and rigging, a pennant and an ensign, guns run out, and her name on the stern.
  - Walking them is ROOFWALK (key `sgDock`): the main deck, the bow and the quarterdeck, the quarterdeck stair, and a gangplank from the pier (`ground:true`). The side rails (with a gap at the gangplank), the transom, the bow, the quarterdeck's front rail and the masts stop you, and the hulls block anyone swimming.
  - Crews stand on deck: Captain Hale, the bosun, a marine, the ship's boy and a sailor on the Seraph; Captain Mara, a sailor and the cook on the Gull; Captain Ives, a marine and the chaplain on the Constance. On the quay: the harbour watch, the harbourmaster, a fisherman and a sailor's wife.
- **The capital's map** (tools/capital_city.py):
  - The main gate is now in the south wall at the foot of the Royal Avenue (x 62–67), with a gatehouse, the Harbour Gate Square inside (welcome, tourney and tilting-yard signs, a well, guards) and a quay apron outside. The west wall is closed and its square is the West Square.
  - The inner harbour is gone. The noble houses stand on e2 east of the Avenue (the Lord Chancellor's House and others).
  - The Royal Mausoleum's walled garden takes the old basin's place: rows of graves and chest tombs, cypresses along the walks, angels at the corners, lamps and benches, its keeper, mourners and a guard.
  - The mausoleum itself (engine/capcity.js `mausoleum`) is a stepped marble plinth with a cella, a colonnade of 26 columns, an entablature, a pediment with the inscription "The Kings of Stormgate / I am the resurrection, and the life", bronze doors open on the dark, candles, and a drum and dome with a lantern and a gilt cross. The royal crypt's stair goes down in its porch (CATACOMB `o.bare` hides the old stair-house).
- **New decor**: cypress, chest tomb.
- **Checked**:
  - A breadth-first walk from the new gate reaches every door, sign and townsperson.
  - In through the Harbour Gate and out again, down into the crypt from the mausoleum porch.
  - Up each ship's gangplank onto the deck, up the Seraph's stair to her quarterdeck and back down to the pier.
  - The rails and masts stop you.

## V393 — Hellgate on its own map: the Great Causeway, the Outer Quarter, the citadel cut into the mountain
Zak's answers:
- Keep it, but make it bigger.
- Add a grand approach, a bigger outcast quarter and the citadel summit: "You could build the throne room centered carved into the mountain and the grand desecrated cathedral near by in a courtyard".
- From outside: the walls and the citadel on its mountain.
- After Abaddon falls: keep the healing as it is.

**engine/hgcity.js**
- `HGCITY.on()`: `?hellgate`, `?hellgate=0`, `localStorage klk3d_hellgate`; on by default.
- `HGCITY.patch(WD)` runs before both maps are built:
  - **The Outer Quarter** (x 628–690, z 95–122): walled, with the outer gate at x 656–660 on its south side.
  - **The Great Causeway** (x 655–661): balustraded and open to the quarter every seven paces, with the kings' statues (`cap_statue`, `brokenPillar`), ember pits (hellgate.js turns them to planters after Abaddon), lamps and a road outside the gate.
  - **The quarter's contents**: nine shanty clusters (tents, cookfires, salvage), the rag-market's stalls and awnings, the ruined fronts of the old outer houses, a well and dead trees, and ten outcasts and a gate watchman, each with lines for before Abaddon falls and after. Signs for Hellgate, the rag-market and the Outer Quarter.
  - **The summit, cut back into the mountain** (z 36–45 at e13):
    - the Citadel Forecourt;
    - `hg_keep` moved to the cliff at x 653–663, z 31–36 (its door at 658,36), not drawn as a house: `HGCITY.facade` carves its front instead — a great arched door with a violet glow (gold after Abaddon), pilasters, frieze and carved crown, steps, and two colossal kings with grounded swords;
    - `hg_chapel` moved east into its own walled court (x 668–678, z 36–43, door 673,43), drawn by `HGCITY.cathedral` as a tall gothic ruin: buttresses, lancets, the west gable with a rose window, bare roof ribs and a broken spire;
    - the Court of the Fallen Kings to the west;
    - the old keep's and chapel's ground becomes the summit floor.
- `HGCITY.build(WD, opts)` builds the level from the realm's own data, everything outside x 596–748, z 24–136 cut to sea. Coordinates are unchanged, so every system works in place. Its treetops are only Hellgate's stone bridges.

**engine/hellgate.js**
- `attach(world, WD, {shell})`: in the realm it draws only the walls.
- KEEPD and CATH are now read from where the keep and cathedral stand.

**cities/luminar.js**
- In the realm, the city's folk go to its own map, the cave houses aren't drawn, and the ossuary and Hellgate's sidequests are attached only in the city map.
- The 'hellgate' level carries: the bridges, HELLGATE, the facade and cathedral, the ossuary (`CATACOMB.attach` + `lockCata`), the sidequests, a Leave spot at the outer gate, zone names, the minimap, the first-visit toast and journal line, and `HUD.reapply`.
- In the realm: an Enter spot at the outer gate (it refuses while Abaddon's dome stands, i.e. until Shadowmere is cleansed), and the inside is shut.
- `ENGINE.redirect` is now a chain (`REDIR`): spawns inside Hellgate land at the same place in its map. Saves remember `S.hgAt`.
- The view scale (core.js), the graphics tier (hud.js) and town sounds (sound.js) now cover 'hellgate'.

**Checked**
- A fine-grid walk over the city reaches the same places as before.
- From the summit, the throne door, the cathedral door, the cave houses and the gate are all reached.
- The throne door gives the finale's seal message. Into the Undercroft and back. Out through the outer gate, and the dome refuses you before Shadowmere is cleansed.


## V394 — new games start at the beginning
Zak: for the beta, no choosing levels to start on: just new game or continue.
- cities/luminar.js `GAME.pickStart`: an empty slot goes straight to `journey('ch0')` (the opening, the name, the companion). The chapter list is still there for testing with `?chapters` in the address.
- engine/menu.js: the Save slots page's empty-slot prompt shows the chapter starts only with `?chapters`.
- Liveries (Zak asked): all of the 2D game's liveries were already in, with the same ways to earn them. Robby's Demise is bought from Robby in his cave in the Forest of Disillusionment (10,000 g, 5 fish, 2 loaves). The Stormward Plate is won by beating Ruth without losing any of the five in the ring. No change.


## V395 — worn roads; a clear approach to Hellgate's gate
Zak: a hill blocks the entrance to Hellgate; flatten roads and paths through the game, not perfectly flat, but well-travelled paths especially, and the others at least worn flat enough.
- engine/world.js (ROLL):
  - Roads (tiles 2 and 12) now take a much broader average of the land (`blur(HILL,7)` twice, was 4) at 0.6 of its height (was 0.8). Their shoulder widens to 5 tiles (`WR`).
  - The grade limit on a road is 0.26 a tile (0.42 elsewhere), so a road climbs gently and sits level across. The Pilgrim's Pass trail keeps its own 0.42.
- engine/hgcity.js `patch`: an apron (`WD.aprons` [648,123,670,138]) keeps the ground before the outer gate level. A crag had stood 13 high within 8 tiles of the arch, and the gate square stepped 1.9 a tile.
- **Measured** over all 9,321 road tiles in the realm (largest rise to a neighbouring road tile):
  - mean 0.186 → 0.136;
  - over 0.3 a tile: 3,022 → 1,087;
  - over 0.45: 108 → 105. These are the designed climbs in Hearthvale's valley sides (HEARTHVALE.shape) and stair-like ramps between fixed levels, all of them in the roll. None comes from a change of tile level.
- Roads were lowered by up to 4.75 and never raised more than 0.16.


## V396 — the little games on the controller and the keyboard
Zak: the minigames at the market can only be played by touch or the mouse; are there other little things like that?
- pad.js: `buttons()` also takes `[data-pad]`. `panel()` also takes `#innPane` (the inn games and the market fair) and `#betaCard` while it's up, so the stick moves the highlight, Ⓐ presses and Ⓑ closes.
- market.js `canvasGame`:
  - the board is `data-pad`, so Ⓐ on it is a tap (an untrusted `click`);
  - Space, Enter, E and J tap on the keyboard. keys.js turns Space into `jump` and J into `' '`, and both are taken.
- innlife.js:
  - the dice and the draughts squares are `data-pad`;
  - the ✕ is class `x`, so the first highlight goes to the game, not the close;
  - Esc is listened for on the window and in either case, because the pad sends `escape` to the window.
- pastimes.js regatta: `padSteer()` turns `ENGINE.pad`'s stick into `boatHold` UP, LEFT and RIGHT. E (the pad's Ⓐ in a custom level) and Shift (its Ⓑ) answer A and B.
- beta.js and vanquish.js: Esc is matched in either case (the controller's Ⓑ).
- sunfall.js: the end credits continue on any key once the roll has ended.
- Checked with a simulated controller in the browser:
  - ring toss with six throws by Ⓐ and six by Space;
  - inn dice: the highlight moves to a die, and Ⓑ leaves;
  - the beta card: Ⓐ "Begin the journey", Ⓑ closes.
- Still mouse- or touch-only:
  - Lumenfire at the inn tables (picking squares on the 3D board);
  - Vanquish at the war table, which is the friend's own game as it is.


## V397 — the Homestead, a hidden meadow in the old wood
Zak:
- "push the forest back, patchwork fields, orchard and vineyard, pasture with animals"; "clean up the pond and layout";
- "maybe waterfall with secret cave", off the eastern mountains;
- in the cave: a quiet resting place, a keepsake from his father, a scripture stone, "a sweet base where his father used to go away to train and study in peace. A little shrine where one could sit and ponder the mysteries of God";
- "in the overworld it's a covered woods; once you pass through the entrance you see the secret open meadows, a beautiful forest oasis";
- done before the freeze.

He asked how other games handle a walk-in map. Skyrim loads its walled cities as separate maps. Breath of the Wild, Witcher 3 and Elden Ring stream the world in squares, so their villages have no loading and carts and travellers move freely. The Homestead stays in the realm the second way, so the Old Mule's cart, the road travellers and the farmhands keep working (and a ride on the cart stays possible later).

**engine/hsmeadow.js (new, `HSMEADOW`).** `?meadow=0` gives the old Homestead.

`patch(WD)`, before the realm is built:
- **Meadow:** a rounded rectangle, x 65–140 and z 447–519, with a wandering edge (`inM`). The lane's own wood south-west of the gate stays. Forest becomes grass, and a ragged fringe of trees is left in the last two tiles.
- **Pond:** the old square pond and its sand become meadow. A pond with a natural edge takes its place (POND 99.5,509.5, 7×5). Its tiles are `fishSpots` 'pond'; the old keys for land tiles are deleted.
- **Falls' pool and rill:** the pool sits under the falls (POOL 118.5,491.5, 4.3×3.7). A rill (tile 20) runs from it down to the pond. Sandy banks here and there.
- **Lanes (tile 2):**
  - z 470 from the farm lane east to the orchard and the vineyard;
  - x 113 down between the fields to the falls;
  - z 500 on to the pasture gate, x 117, with a ford (tile 12) over the rill.
- **Solid tiles:** the hedgerows (with gaps), the 42 orchard trees, the vine rows (x 125–133, z 452–466), the pasture's dry-stone wall (x 110–135, z 504–516, gate at 117–118) and the windmill's foot.
- **Decor:** scarecrows, haystacks, skeps, eight sheep, two horses, a bucket and a crate.
- **Signs:** THE ORCHARD, THE VINEYARD (John 15:5), THE PASTURE, THE FALLS.

`attach(world, forest)`: everything sits in one group that is drawn only within 95 of the meadow's middle, on the realm.
- **Fields:** four, each with its own crop (instanced stalks in rows, with flowers): wheat, barley, flax and mustard, plus stooks.
- **Hedgerows:** instanced leaf clumps with may-flowers.
- **Orchard:** instanced trunks, crowns and fruit (apples, pears, plums), fallen fruit, a ladder and baskets.
- **Vineyard:** posts, leaf rows and purple clusters, and a press-house tub.
- **Pasture:** a dry-stone wall of instanced stones, an open five-bar gate and a stone trough. Three cows on `ANIM3` 'cow'.
- **Windmill:** `mt_windmill` at 1.6 scale.
- **The falls (FALLS 122.75,491.5, 6.6 high):**
  - a crag of grey rock with moss on its lip;
  - a curved water sheet and a veil with scrolling striped textures;
  - foam, rings, rising spray and a cool light;
  - the dark cave mouth behind, with wet stepping stones.
  - Spots: "Enter: A dark way behind the water" (named apart from Crystalpeak's catacomb, "Behind the falls") and "Look: The falls" (Psalm 42:7).
- **Folk:** Ploughman Gareth (Matthew 13:31–32), Old Nell in the orchard, Vintner Tobit (John 15), Shepherd Micah (John 10:27) and Little Ruth by the pond.
- **The arch:** `forest.gate` "THE HOMESTEAD — through the old wood" over the lane at 73.5,541.6.
- **HUD and map:** they name the whole meadow "Homestead" (`world.zone` wrapped).
- **Keepsake:** `PASTIME_DATA.trade.decor.aldricSword` "Sir Aldric's Wooden Sword", drawn by `DECOR_KINDS.keepWoodSword`.

**engine/forest.js — the `aldriccave` level** (gridLevel, `HSMEADOW.CAVE`, 21×16):
- the still pool, lit from below, with a rim of stones; "Sit: A flat stone by the pool" (Psalm 23:2–3, rest, a journal entry);
- his straw man, patched again and again (Psalm 144:1), and a weapon rack;
- his desk of books (Proverbs 27:17, with his note in the margin) and a shelf of scrolls;
- the scripture stone, cut by him as a boy (Joshua 1:8, "Be strong and of a good courage" cut later), with a journal entry;
- the little shrine, a cross cut in the rock with three candles: "Kneel" (Romans 11:33, 1 Timothy 3:16, rest, a journal entry);
- his cedar chest: the wooden practice sword (a Homestead decoration) and a page he wrote at twelve, with a journal entry;
- the falls seen from behind at the way out; "Leave" returns you to the bank by the pool (`HSMEADOW.EXIT`).
- State is kept in `S.aldricCave` {chest, sat, prayed, stone}.

**cities/luminar.js:** `HSMEADOW.patch(WD)` before the realm is built, and `HSMEADOW.attach(world, world._forest)` with the towns.

**Checked:**
- From the farmhouse door, on foot, you reach the cave mouth and its exit, the pasture, the orchard, the vine aisles, every field, the pond bank, the windmill, the bazaar, the barn, the gate, the plots, the stand, the falls and every spot in the meadow.
- The cave round trip: the chest gives the sword decoration; sitting restores you; Read and Look work; Leave puts you on the bank at 121.6,495.4.


## V398 — the Holy Bible, General Aiden's gift
Zak: "a full Bible you can access and read — just like a Bible app … after you cleanse the chapel the general should give it to you — he found it and had an extra copy you should have." He chose: read by book and chapter, search, bookmarks and highlights; "After the chapel is cleansed he walks up to you and gives it to you".
- **Text:** the 1769 King James Version (public domain), from the npm package `kjv` (farskipper; MIT, text public domain), kept in data/vendor/kjv. tools/kjv_pack.py packs it as gzip+base64 into data/kjv.gz.b64: `{b:[66 books], t:[book][chapter][verse]}`, 31,102 verses, 4.1 MB → 1.2 MB. build.py injects it as `KJV_GZ`. It's unpacked with `DecompressionStream('gzip')` the first time the Bible is opened, and a browser without one is told so.
- **engine/bible.js (new, `BIBLE`)**, a full-screen reader (#bibleBox, above every other layer):
  - **Read:** book and chapter, verse numbers, '#' paragraph breaks, [..] italics, A− and A+ (14–30 px), and previous and next chapter across book boundaries.
  - **Books:** Old and New Testament grids, then a chapter grid.
  - **Search:** a phrase, or every word of several; up to 250 shown with the match marked. Tap one to open its chapter with the verse flashed.
  - **Marks:** tap a verse to highlight it gold, green, blue or rose, clear it, or ★ bookmark it. The ★ page lists bookmarks and highlights in Bible order.
  - **State:** `S.bible` {have, b, c, fs, hl, bm}.
- **Getting there:**
  - a 📖 button above the lyre's (hidden on short screens);
  - ☰ Items → "📖 The Holy Bible";
  - pad.js treats #bibleBox as a panel: the stick moves between verses and buttons, Ⓐ picks, Ⓑ closes;
  - keys: ← → or A D turn the chapter; Esc clears a selection, then closes.
- **The gift:** once `S.chapels>0` and the knight is free on the realm, General Aiden (the 'general' look, Hearthvale's tint) appears seven paces off and walks up to him. He speaks (Psalm 119:11), gives the Bible, a toast and a journal entry follow, then he walks off and fades.
- **Checked:** Aiden walks up and speaks; the Bible opens at Psalm 23; a gold highlight and a bookmark are kept on the ★ page; John's chapter grid; the search "still waters" finds Psalm 23:2.


## V399 — the Northern Reach opened up
Zak: "hone in the seminary a little bit … the world around it should be more explorable, with fishing spots, people living out there, and other features". He chose a mountain lake to fish, a hamlet of folk, open slopes to roam and quiet hidden places: "I want the beauty and scenery to be part of it."

**engine/northwild.js (new, `NORTHWILD`).** `?reach=0` gives the old trail-only Reach.
- **Shaping the land (`shape(x,z,h,mount,pathAt)`, called from north.js's heightfield off the trail):**
  - shelves cut level for Highmeadow, the chapel knoll and the hermit's cell, each at the average height round its middle;
  - the tarn's bench and basin (an ellipse 9×6.5);
  - the stream's bed (0.45 deep);
  - the glade's pool, at least 2.5 below the tarn, and the 2.4 ledge north of it that the water falls from;
  - five side paths graded evenly from where they leave the trail (or the place above) to their shelf: Highmeadow, the tarn, tarn → glade, glade → chapel, and the hermit.
- **Where you can walk:** off the trail wherever the slope is under 0.85 and below 27 (not the summit snow), not in the tarn, and always on a side path. Trees (registered by north.js as it plants them, r 0.42), cottages, walls, rocks, stones and chests are solid. The jetty is walkable at its own height (`lv._jetty`, with `lv.ground` and `canMove` wrapped).
- **north.js with NORTHWILD:**
  - the ripples in the mountain are gentler (the high-frequency terms ×0.35) and the ridges rise smoothly (the old step at d=30 caused a cliff ring);
  - the crossing stream at the 0.24 mark is shortened, so it no longer runs through Highmeadow or the glade;
  - boulders and trees keep off the new places.
- **What's built (`dress`):**
  - **Paths and meadows:** earth side paths; about 5,000 wildflowers in patches with stems; about 3,200 grass tufts; 14 butterflies; a hawk; ten sheep grazing (rigged).
  - **Highmeadow:** four stone cottages with slate or wood roofs, chimney smoke and window boxes; the school's barn; a well on the green ("Drink", John 4:14); a fenced kitchen garden; a dry-stone sheepfold with six sheep; a woodpile; three skeps; a signpost.
    - Folk: Abigail the shepherdess (Isaiah 40:11), Amos the woodcutter, Hannah the beekeeper (Psalm 119:103), Brother Silas, Little Phoebe and Old Ezra.
    - A bench to sit on and rest (Psalm 16:6; a journal entry).
  - **The Tarn:** the lake; reeds, shore stones and lily pads; Old Jonah's hut with nets drying; a walkable jetty; a moored boat; Old Jonah of the Tarn ("Be still"); a bench to rest (Psalm 23; a journal entry).
    - Fishing from three places: sit, wait for "❗ A bite!", then Reel! for a trout or perch, healing a little while you wait.
  - **The stream:** water ribbons with pebbled banks, and two footbridges.
  - **The waterfall glade:** a pool, a ring of mossy rocks, a falling sheet with spray, ferns and a cool light; a bench to rest (Isaiah 55:1; a journal entry); a scripture stone (Psalm 104:10); a chest behind the falls (120 g and a potion).
  - **The ruined chapel:** broken nave walls, the east end with its window arch, the door arch, the altar with its stone cross, wildflowers in the nave and a fallen stone.
    - "Kneel" rests you (Matthew 18:20; a journal entry); a chest (200 g and a Greater Healing); a scripture stone (Isaiah 55:12).
  - **The hermit's cell:** a round stone cell with a turf roof and a cross over the door, rocks and a little garden; Brother Anselm the hermit; a bench at the view (Psalm 121:1; a journal entry); a chest (80 g and a potion).
  - **Elsewhere:** a scripture stone and bench on the east shoulder (Psalm 36:6; Psalm 19:1), a scripture stone in the west meadows (Psalm 95:4), and a chest under a pine in the west woods (60 g and a potion).
- **HUD:** zones Highmeadow, The Tarn, The Waterfall Glade, The Ruined Chapel and The Hermit's Cell.
- **Checked:**
  - From the trail's foot, on foot, every one of the 28 spots and every person can be reached, and the summit too; walkable ground is about 14,300 square units (it was the trail alone).
  - Fishing at the tarn: a bite, then a catch.
  - The glade chest gives 120 g; the jetty is walkable at its height.


## V400 — the Greek under the English
Zak: "as you learn Greek and Hebrew words in the game there should be an ability to click on the English words with a pop up of the Greek/Hebrew word used in that text and a reminder what it meant."
- **Source:** the CrossWire KJV (OSIS, word-level Strong's tagging and the Textus Receptus form), from the npm package @metaxia/scriptures-source-crosswire-kjv 2.1.0. Its code is MIT, the KJV text is public domain, and CrossWire's markup is under its "General Public License for distribution for any purpose". tools/kjv_tagged_extract.py keeps the New Testament's tagging only, as data/vendor/crosswire-kjv/nt_tagged.json.gz (1 MB).
- **tools/kjv_greek.py:**
  - `VOC`: 70 words the game teaches, each with its Strong's number, lemma, transliteration, the meaning as taught, and the lesson that teaches it (Mario's l3–l14).
  - Each New Testament verse's tagged words are lined up with the reader's own KJV words (difflib on the plain words; all 7,957 verses matched).
  - An English article or helper word ("the", "of", "shall") is never the link. εἰμί links only to forms of "be", and nothing else links to them.
  - Output: data/kjv_greek.gz.b64 (334 KB → 85 KB gz), injected as `KJV_GK`: 21,842 links in 6,825 verses, with 1,167 Greek forms.
- **engine/bible.js:**
  - In a New Testament chapter, if you've finished any Greek lessons, the words from those lessons are underlined (dotted gold), with a note under the chapter title. Neighbouring words with the same link, like "should perish", are one link.
  - Tap one for a pop-up: the lemma, large, with its transliteration and meaning; "In this verse:" with the form used and its transliteration; the Strong's number and which of Mario's lessons taught it.
  - Tapping again, or anywhere else, closes it. The words are `data-pad`, so Ⓐ opens them on the controller. `KJV_GK` is unpacked once, alongside the text.
- **Hebrew:** the game teaches no Hebrew yet. The CrossWire Old Testament is tagged with H numbers the same way, so once Hebrew words are taught, the same step can link the Old Testament.
- **Checked:** with lessons 1–10 done, John 1 and John 3 are underlined (λόγος, θεός, εἰμί, φῶς, σκοτία, χάρις…). Tapping "believeth" in John 3:15 shows πιστεύω, "I believe, trust", in this verse πιστευων (pisteuōn), Strong's G4100, learned with Mario: Doing Words.


## V401 — Saltmere's harbour wall cleared; the lighthouse errand in Quests; your boat found
Zak: "the walkway to the lighthouse in saltmere is covered by rocks, and it doesn't tell you where to get the resources to fix the lighthouse"; "the player's boat isn't there anymore".
- **The wall:** saltmere.js `patch(WD)`, called before the realm is built. The harbour wall (x 77.5, z 695–717) and the breakwater west to the lighthouse (z 716.5) were laid over a ridge of rock tiles (33), which are drawn as a crag over the walkway. Under the wall the tiles are now sea, and sand where it meets the beach (z < 700). The wall is drawn and walked as before (ROOFWALK).
- **The errand:**
  - when the keeper first asks, a toast names the three places: 🫙 the fishwife at the market, 🧵 the Chandlery, 🪨 the boatwright;
  - ☰ Quests has "🕯️ The Saltmere Light". Before you've spoken to him, it says where he is. Then it lists only what is still wanted, with where and the price, then "climb and light the lamp", and ✓ once it's lit.
- **The boat (sailing.js):**
  - the harbourmaster who once called `world.boatHome()` was lost in the Saltmere rebuild (V373), so a boat left elsewhere could not come back;
  - now, on loading and each time you come back to the realm, a boat moored where there's no water or no shore or pier within two tiles is returned to her berth;
  - "Send for my boat" on the pier by her home berth (58,703), shown while she's moored elsewhere, has the harbour lads row her home.
- **Checked:**
  - the knight on the wall at four points from the quay to the breakwater: clear;
  - a boat left at (300,300) is home on entering the realm;
  - "Send for my boat" brings her back from the breakwater;
  - Quests shows what's still needed.


## V402 — real decks; no flicker on the decks or the harbour wall
Zak: "The floor of the walkway to the lighthouse flickers, and the boat decks flicker as well when we walk, could you make the decks actually look like decks, wood and all."
- **The cause:** z-fighting, two faces at exactly the same height.
  - Saltmere's harbour wall: the cap stones' tops were level with the wall blocks' tops, and each cap overlapped the next.
  - Saltmere's ships: the deck slab sat on the hull's top cap, which also bulged up toward bow and stern with the sheer.
  - Stormgate's ships: each deck slab's top was level with its hull box's top, and the segments overlapped.
- **kit.js:**
  - `deckTex()`: a canvas board texture (boards 0.18 wide, staggered butt joints, dark seams, grain, nail heads; a tile is 2.4 × 1.44).
  - `deckBoards(par,cx,cz,len,wid,top,alongX,o)`: one instanced mesh of boards, each its own shade, staggered joints, and a dark under-deck in the seams.
- **saltmere.js:**
  - the hull has no lid now (its top had been the deck), and its sides are double-sided, rising as bulwarks;
  - the deck is a ShapeGeometry of the hull's own plan with the board texture, 0.012 above deck height, kept out of `mergeStatic` (which drops UVs);
  - the raised fore and stern decks are `deckBoards`;
  - the harbour wall's caps alternate stone shades, each 0.04 shorter than its run (fine seams), their tops 0.015 above the wall.
- **sgdock.js:** each hull segment's deck slab is replaced by `deckBoards`, 0.012 above the hull, along the ship's length; the quarterdeck too.


## V403 — QA pass: state carried across levels
- **core.js `place()`:** clears the climb state (`CL=null`), and any open-ended hold over 30 s (the Tarn's rod, `hold(9999,'fish')`) along with `K.fishBend`. Short holds set just before a `go()` are untouched.
- **core.js:** `near` is null while climbing (no doors or spots mid-climb); `strike()` does nothing while climbing.
- **northwild.js:** the Tarn's fishing anim releases the hold when you leave the level or the hold is broken.
- **riding.js `world.ground`:** while flying, only the rider's own spot returns `flyY`; every other spot returns its true ground. Before, all spots read ground+0.15, and world.js's raise-only folk pass lifted every villager 0.15 for good.
- Checked: fishing at the Tarn then `go('world')` → `holdMode` null; dove mount/dismount → no folk height changed (40 of 40).


## V404 — the Homestead sealed until Abaddon; death and mount leftovers
- **cities/luminar.js:**
  - the gate block exposes `world.hsGate {open, HG, cm, tell}`;
  - after `riding(world)`, a new `canMove` wrapper: while `!S.abaddonWon`, no move from a tile outside `HSMEADOW.inM` to one inside, on foot, mounted or flying. At the gate it says the gate's line; anywhere else on the edge it says "The woods close in thick here…" (once every 3 s). Leaving is always allowed.
  - Before this, walkable forest tiles at x 68–70 and 76–79 beside the gate (row 510) let a walker go round it, and the Dove's `canMove` skipped the gate check.
  - Checked: 324 edge crossings into the meadow, 0 open on foot and 0 open flying while the gate is shut; with `abaddonWon`, all 5 gate tiles pass.
  - The Caravan Bazaar (dh_shop) and the King's Tourney sign inside the meadow are part of the prize now; the Tourney can still be entered from Stormgate.
- **combat.js `takeHit()`:** the death `setTimeout` runs `onDeath` only if the level hasn't changed since the fall.
- **riding.js:** `world.onLeave` also resets `flyY`.


## V405 — autosave; chapel chests looted once
- **state.js:** autosave on `visibilitychange` (hidden) and `pagehide`, only once `GAME.started` (set by `ENGINE.start`), so the title screen never writes.
- **cities/luminar.js:** the realm saves every 30 s of real time while you're in it and not mid-travel (`performance.now()`, not frame dt: in testing, a slow frame rate stretched a dt timer to minutes).
  - Checked: 1 save in 36 s idle, with the gold matching; `pagehide` → 1 save with current gold.
- **chapel.js:** regular chests are recorded in `S.chapelLoot[town]['floor:x,y']` and saved on opening; a fresh run shows them open and empty.
  - The dais chest that raises the key stays per run, since the key and stone reset with the run.
  - Checked in chapel 1: +55 gold, saved, a second open gives 0.
- **core.js `place()`:** clears `lv._safe`, the shore the rough-water rule returns you to. This is a precaution: the audit's "565-tile yank" turned out to be a test that read the position before a slow headless arrival had finished (2.4–4.2 s), not a game bug.


## V406 — safer saves
- **cities/luminar.js:** `S.at` is recorded only on a walkable tile (`world.WK`) and not while swimming, diving, under water, sailing, driving the cart, mounted, or aloft (roofwalk, wall, jetty, deck). Checked: 3 s swimming at sea left `S.at` where it was.
- **state.js:**
  - a refused `localStorage` write toasts a warning, at most once a minute;
  - `mend()` on load and import: an unknown pet id → `pet=null`; `form` clamped to the forms list (checked: form 99 → 2 of 3).
- **forest.js (Robby's card table, the gold bets kept as Zak decided):**
  - the stake is held in `S.bjBet` until `settle()`;
  - closing the sheet mid-hand runs `settle(true)` (stands, plays it out, toasts the result);
  - a `GAME.on` listener refunds a leftover `bjBet` when no hand is in play (checked: 25 back after a reload).
- **Left as they are (documented):**
  - `S.chapels` is a count, so adding a chapel mid-order would shift it;
  - the catacomb layout bump drops `keys`, `helper`, `heart` and `names` by design, since doors and chests reset with the layout;
  - Blockfall's coin is spent once the game starts.


## V407 — focus loss, resting in a fight
- **core.js:**
  - `letGo()` on window `blur` and on `visibilitychange` (hidden): clears `keys` and `held` and `K.guarding`, calls `COMBAT.chargeRelease()`, and `bUp()` if the guard was down. Checked: walk input reads 0 after a blur.
  - `mouseup` with button 2 always clears `K.guarding`; losing the pointer lock clears it too.
  - `REST_POSE` = sit, fish, lie (exported). Holds in those poses no longer pass `paused` to `COMBAT.frame`; every other hold (kneel, down, idle, climb, plant) still does. Checked with the frame's flags: sit and fish → not paused; kneel and down → paused.
- **combat.js `takeHit()`:** a blow taken in a rest pose calls `hold(0)` and toasts "on your feet". Checked: hit while sitting → `holdMode` null.
- **hearth.js:** `foesNear()` (a living demon within 14 tiles) refuses `canBuild()` and the Sleep option. Checked: the build is refused beside a demon.
- **Harness note:** General Aiden's Bible gift starts a conversation shortly after a fresh ch5 start, and a conversation pauses combat, so combat tests must dismiss it first.


## V408 — realm demons scale by level; blessings work; revive per fight
- **combat.js `LVGAP`:**
  - `hit(L, mult)`: 8% of `par(L) = 100 + 12(L−1)`, × the level gap (+15% per level above you, up to ×2.5; −8% per level below, down to ×0.5), × (1 − def/(def + 20 + 8L)). Below level 6 it's capped at 12% of maxHp.
  - `worldContact` uses it for any foe with a `level` (the old atk − def otherwise). `hitFoe` in world mode multiplies your blows on non-boss demons by `out(L)`: −10% per level you're under, down to ×0.5.
  - Dungeon and boss formulas are unchanged.
- **cities/luminar.js:** realm and cull demons' HP = 2 × (15 + 4.5(L−1)), two blows of a level-matched knight (L3 48 … L14 147); it was 5 + 2L.
  - Modelled: a new L1 knight in a level 3 zone takes 12 per hit and needs 4 swings. At the ch5 start (L15, def 41) a level 13 demon hits for 12, measured in game (12, 12).
- **state.js:**
  - `recalc()` applies `GAME.fx`: might ×1.25 atk, iron ×1.25 def, eagle +0.15 crit.
  - `drink()` keeps the longer timer for the same blessing and calls `recalc()`; `tick()` recalcs when a blessing expires.
  - The Elixir's cure no longer clears blessings. Inn sleep (services.js) recalcs after clearing them.
  - Checked: atk 84 → 105, def 41 → 51, crit 0.12 → 0.27; iron expiring → def back to 41, might and eagle kept.
- **combat.js:** `c.revived` resets after 600 steps (10 s) with no living demon within 12 tiles.


## V409 — pausing and frame-rate parity
- **core.js `frame()`:**
  - `still = paused || convo`. `GAME.tick(still)` skips the clock (day, play time, `GAME.fx`) while still.
  - Level animations get `dt = 1e-6` while still: the call still happens, but dt-driven gameplay stops. Visuals that run on `t` keep moving, and handlers written `dt||0.016` stay frozen because 1e-6 is truthy.
  - `ENGINE.gnow()` is the game clock in ms; it only advances when not still.
- **state.js `tick(still)`:** keeps its timestamp current while paused, so the clock doesn't jump forward after a pause.
- **combat.js:** the fixed-step catch-up cap goes from 0.1 s to 0.05 s per frame, matching the render loop's frame-time cap. Below 20 fps combat and movement now slow together.
- **pastimes.js `now()`** and the **northwild.js** Tarn timers now use `ENGINE.gnow()`, so a bite waits through a menu.
- Checked: with a sheet open for 3 s, blessing timers, game time and `dayFrac` didn't move; they resumed after closing.
- **Not done (left for after the beta):**
  - #3 the wall-clock combat windows (parry, charge, boss guard);
  - #4 death `setTimeout` against the hold;
  - #6 the per-frame seal and stone animations;
  - #7 unbounded shader time;
  - #8 jump integration.


## V410 — GPU leaks, lamp pool, shadow and cloth throttle, culled matrices
- **kit.js:**
  - `SHARED(m)` marks cached materials and geometry (lam, glow, bmat, inkMat; demons2 glow, drip, halo, AURA, GEO per kind; the bossart toon map).
  - `MARK()` gives the newest geometry, material and texture ids.
  - `disposeTree(o, mark)` frees the geometry, materials and maps made after the mark, never a SHARED one, plus skeletons.
  - `fxGone(o)` removes an effect and disposes its geometry.
- **combat.js:** `foe()` and `nightify()` mark each model; `clear()`, dead-foe removal and the night swap call `disposeTree`; every `c.fx.remove` → `fxGone` (also in bossfight.js).
  - Measured per 45-demon respawn: +34 geometries and +15 textures, down from +340–580 and +60.
- **kit.js `LIGHTPOOL`:**
  - Every `THREE.PointLight` is registered at construction (a subclass).
  - In the realm, lamps are detached from the graph as soon as they're added (they stay virtual, with their home and local position kept), and 4 pool lights copy the 4 nearest lit ones: moved every frame, re-chosen every 250 ms.
  - In other levels, a virtual lamp whose home is in that scene (the knight's own) is hung again.
  - Measured: 4 point lights in the realm graph at any time; +7 programs over 5 teleports across towns, where it had been +22 in 5 s standing still.
- **core.js:** `shadowMap.autoUpdate=false`; it's redrawn every frame on High and Ultra (and on any camera snap), every other frame on Low and Medium; custom minigame levels redraw every frame.
- **armor.js:** cloth steps every other frame on Low and Medium (its dt covers both). Profile: 7.8% → 3.8% of script time.
- **kit.js:** `Object3D.updateMatrixWorld` skips, when not forced, objects that are hidden or on layer 5 only (not drawn, no shadow). An explicit `updateMatrixWorld(true)` always runs.
- **Left for later:** freezing static decor matrices (`updateMatrixWorld` is still ~12% of script time); the transparency breakdown (1,378 transparent meshes); the `world.ground` cache.


## V411 — still objects, tiny shadows, combat clock, frame-rate leftovers
- **kit.js `Object3D.updateMatrix`:** recomposes only when position, quaternion or scale changed (cached in `_mc`), so `matrixWorldNeedsUpdate` stays false for still objects and their children aren't forced.
  - `updateMatrixWorld`: an object skipped while hidden or far is forced up to date on its first visible frame.
  - Checked: 20,824 visible objects compared against a fresh parent × compose, 0 mismatches.
  - Profile: idle time 33% → 50% of the frame (script busy time down by about a quarter).
- **kit.js `tinyShadow`:** judged once per mesh at its first matrix update. A non-instanced, non-skinned mesh whose world bounding radius is under 0.16 stops casting a shadow; the knight's own figure is exempt.
  - Before: 1,146 such casters within 30 tiles of the knight.
- **combat.js:** its own clock `CMS`, +1/60 s per combat step, standing still while combat is paused or in hit-stop. `now()` uses it for the parry and block-tap windows, charge, bow draw and boss guard; bossfight.js uses `COMBAT.now()`.
  - Checked: it tracks game time exactly while running, and moved 0 ms during a 1.5 s menu.
- **combat.js death:** `onDeath` after 2.5 s of `ENGINE.gnow()`, polled every 100 ms, not a wall-clock `setTimeout`.
- **core.js jump:** height steps by the mean of the step's velocities (exact under constant gravity).
  - Bubble and wade-splash particles step by real time.
- **chapel.js `openSeal`:** by time (0.83 s).
- **Shader clocks wrapped at 2048 s:** style.js grass, knight.js cape and cloth, deep.js sway, cast.js.
- **Left:**
  - the `world.ground` cache (about 1% of script time);
  - transparency: 1,029 visible transparent meshes, mostly MeshBasic glows and fading Phong/Lambert parts. Sorting costs little; overdraw is small because they're small.


## V412 — phone viewport, audio unlock, road XP (pre-release audits)
- **shell.html:** `<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">` was missing, never present in the site's history.
  - Without it, phones laid the page out at 980 px wide and shrank it. Every dialogue, menu and the companion choice came out at roughly a third of its size, and none of shell.html's phone rules (`max-width:440px`, `pointer:coarse` sizing, 62 `safe-area-inset` uses) ever applied.
  - Checked at 390×844 and 844×390: the HUD, joystick, Guard/Swing/Next, dialogue and ☰ menu are all phone-sized.
- **audio2d.js:** every `pointerdown`, `touchend` and `keydown` (capture, passive) wakes the mixer `A()` if it isn't running. iOS only starts audio inside a gesture.
- **cities/luminar.js:** realm demon XP is 6 + 4.5L, up from 4 + 3L. V408 demons take 2–3 blows at par instead of 1.
- **Progression audit:**
  - The main path's road zones are at or below the expected chapter level on every leg: Hearthvale→Ironhold zones 3–4 (expected L1–5), Ironhold→Saltmere 5 (L5–7), Saltmere→Thornwood 9 (L7–10), Thornwood→Dusthaven ≤9 (L10–13), Dusthaven→Crystalpeak 11 (L13–15), later legs 11–14 at L15+.
  - Chapel XP: chapel 1 (Ironhold, foes L5) 10 foes / 150 XP; chapel 2 (L8) 14 / 336; chapel 3 (L11) 14 / 462.
  - A rusher can still arrive about 2 levels under par from Saltmere on; that means ×1.3 incoming and ×0.8 outgoing on the roads.
- **Updates and feedback:** `launcher/version.json` build 412. Installed apps compare the build number and offer the update; browser tabs fetch fresh. Feedback posts to the Google Form (no-cors, so success can't be confirmed from the page); the email fallback is RestfulKnightGames@gmail.com.


## V413 — first beta reports (KITFO CEO, Dec 18)
- **pets.js `PETS3D`:**
  - `S.petWaits` (set by luminar.js `journey().begin()` for a new game): no pet upstairs in `in:tobias:1`.
  - In `in:tobias:0` the pet lies on the hearth (the "Warm" spot +0.6, +0.3) with a "Greet" spot that `claim()`s it.
  - Going from the cottage to anywhere else claims it with a toast. Levels reached without having been in the cottage show no pet while it waits, which avoids claiming it during the new game's own setup.
- **core.js:** still folk with `sit`, `kneel` or `lie` and no `near` are posed within 20 tiles; before, only `near` folk were posed, so porch sitters stood.
  - **people.js `folkPose`:** classic figures sit with `legs` at `SIT_LEG = −1.45`.
  - **hearthvale.js:** porch and lodge sitters at depth 0.36, raised by `PORCH_SIT_Y = 0.24` onto the bench.
  - **routine.js:** `R.sit0` and `R.kneel0` keep a resident's set-out pose when they come back out.
- **decor.js `mt_windmill`:** axle, hub boss, four spars from the hub, sails hung beside them on two cross-bars. The old sails began 0.8 out from the hub with nothing joining them.
- **market.js `build()`:** each child group sits on its own ground (`W.ground` − the fair's base height); poles get `p.dy` and the bunting follows it. Hearthvale's fair ground ranges 0.02–0.61.
- **world.js `STALL_FIX`** (marketStall, farmStand, awning, haycart): the builder's own +0.5 offset is dropped, so the model is centred on the 2×2 tiles it blocks (it was half a tile east).
- **Reported, not reproduced:** helmets clipping on Hearthvale's guards and knights; front, side and back lineups of every helmeted look showed no head through a helm. Asked for a screenshot.
- **Queued:** the opening cutscene's people and bats, the shield-up animation, steep road bumps at (123,94), and a face-the-mouse button.

## V414 — 2026-12-19 — a steadier camera, folk who walk forwards, the Lodge road, an eased shield
From the tester's notes sent outside the feedback form (camera "not centred, a delay when I look around"; NPCs "doing moon walks").
- **core.js camera:** the whole camera no longer lerps toward its target (`cam.position.lerp(tmp, dt*8)`). `camF` follows the knight at dt×12 and the camera sits at `tmp + (camF − P)`, so yaw and pitch apply at once and `lookAt` stays on P. Walking test: knight NDC x stays 0; vertical drift 0.13–0.38 (V413: 0.13–0.63). `snapCam` and `camHard` still win.
- **core.js folk facing:** walking folk face the way they actually moved since the last frame (`f._px`, `f._pz`, `f._hd`; turn at dt×10). Facing the player when near now applies only when standing. The `f.still` branch (roadlife patrols, caravans) gets the same rule; before this, its early return skipped any rotation. Sampled 30 walkers: 0 sideways or backwards (V413: patrols about 1.1 rad off).
- **hearthvale.js `shape`:**
  - Road vertices (`ROADT`: any of the four tiles about it is road 2 or 12) take grade 0.4, not a pad-cut's 1.3.
  - House pads never fix a road vertex. The Hilltop Lodge's pad had held the Trade Road's south lane at 9.06, beside 5.0 on the lane west of it.
  - A raise pass lets a road meet a higher end, skipping vertices within 3 of a pad.
  - Road-step sweep (centre-to-centre between neighbouring road tiles > 0.45): 105 → 49; the worst step went from 1.59 at (138,95) to 1.04 at (255,143), which lies outside Hearthvale.
  - Tried and reverted: a raise pass in world.js, and a road grade cap there. Hearthvale's own shape runs after both, so they had no effect.
- **knight.js guard:** `K._bw` (block clip weight) and `K._g` (guard arm mix) now follow a linear ramp through smoothstep (`_bwL`, `_gL`). The shield rises over 0.16 s and lowers over 0.2 s; the arms take 0.14 s and 0.18 s. Before, the exponential blends at dt×10 and dt×16 had made it snap.
- **Queued:** the opening cutscene's people and bats, a face-the-mouse button, and helmet clipping (needs a screenshot). The remaining road steps lie outside Hearthvale, at (255,143) and (102,760).

## V415 — 2026-12-19 — the opening as a storybook of paper puppets
Zak's design: "a storybook opening and flopping pages with the same type animations but they're storybook puppets". Chosen: paper puppets on sticks, the words on the left page, and a closed cover that opens first.
- **intro.js, the puppets:** `knight`, `horse`, `demon`, `figure` and `dove` are redrawn as jointed card puppets with the same signatures. Each:
  - `piece()` gives a filled shape, a pale cut edge and a soft shadow on the backdrop; `SHK` keeps shadows in device pixels.
  - `pin()` is a brass fastener at each joint; `limb()` is a jointed limb.
  - `rod()` hangs below the walkers and riders; `thread()` hangs from above for the demons and doves.
  - Each bobs and sways.
  - The knight has a blue tabard with a gold cross, a red cloak, a steel helm and plume, and a sword arm on a pin. `o.raise` lifts the arm, `o.ride` seats him with no rod of his own, and `o.walk` swings the legs.
  - People get colours: Lady Elara, Tobias and the child in scene E were dark silhouettes.
- **intro.js, the backdrops:** the scenery brushes (`ridge`, `house`, `castle`, `pine`, `oak`, `cloud`) are wrapped to throw card shadows, so the backdrops read as layered cut paper.
- **intro.js, the book:**
  - `COVER` is 3.6 s: the leather cover (gold title and shield) flips open onto the title page and the endpaper while the book slides to centre.
  - Each beat opens with a 1.05 s `leaf()` turn. Its front is the last picture, frozen at its end; its back is the next text page. The leaf is a cos-scaled sheet with a shear lift and shading.
  - `textPage()` sets the words with a red-and-gold drop cap; the verse is centred in italic with its reference. Punctuation glues to a bold name.
  - `picPage()` frames the scene on the page, sliding with the action through `FOCUS[i](p)`, and adds grain and vignette.
  - Page numbers run 2–15. The table, the boards, the page edges and a candlelight vignette sit around the book.
- **Layout:** landscape screens show the words left and the picture right of the spine. Tall screens (h > 1.05 w) show the picture above a horizontal spine and the words below, and the pages flip vertically.
- **Removed:** the letterbox bars and the DOM caption.
- **API:** `INTRO.total` is now `COVER + TOT`; `play(done,{at,freeze})` is unchanged.

## V416 — 2026-12-21 — Bezalel's Wayfinder; the guards' helmets; Cody astride; the camps on the slopes; unpenning
From the second tester's reports (robby, V415) and Zak's design: a Stormgate quest line that gives fast travel to the villages you have visited. Zak's choices: a tinkerer's Wayfinder, three parts gathered across the realm, any visited village (bound or cleansed), and outdoors only with no demons near.
- **engine/wayfinder.js (new), `WAYFIND`:**
  - Once Stormgate (town 7) is cleansed, Bezalel the tinkerer walks up to you after 4 s of quiet in the capital (wall-clock time, since the level's own dt stands still in scenes). He tells you of the Wayfinder and goes to a workshop spot by the Grand Market.
  - Three part-holders stand near the middle of their towns in the realm: Tubal the brazier in Ironhold (gears), Hiram the lens-grinder in Crystalpeak (lens) and Zillah of the caravans in Dusthaven (lodestone). Each gives a part once Bezalel has sent you (`S.wf.s=1`).
  - With all three parts, Bezalel builds it: `S.wf.s=3`, a journal entry (Exodus 31:2–4), and a toast.
  - `S.townsSeen` is marked when you stand within 18 of a town's middle. It is seeded from Hearthvale, the cleansed towns and `capSeen`.
  - `WAYFIND.open()` is a sheet of visited villages, each marked cleansed or still bound; `go()` lands you at the town's gate. Both work from the world or the capital, and not with demons within 7.
  - `questLine()` feeds the quest log.
- **Wiring:**
  - luminar.js: `WAYFIND.world` after `SIDEQ.world`, and `WAYFIND.capital` in `capDress`.
  - build.py: wayfinder.js added after sidequests.js.
  - menu.js:
    - the quest log line;
    - the ☰ Items "🧭 The Wayfinder" entry (`act:wayfind`);
    - the map's travel `ok` and the village card's travel button also accept `WAYFIND.can(name)`.
- **Helmets (body3.js `fitHats`, cast.js):** `main` (the meshes the hat is seated by) excluded only feather, plume and tie. A kettle hat's **tuft** and the old cast **hair** counted, so the hat was seated by the tuft's top and sank by its height, and the new head's skull came up through the crown. Both are now excluded.
  - Under a steel helm (`KIT_HAT[...]==='helm'`), the body gets no hair (`hair2=null`), since even a buzz cut stood above the crown.
  - cast.js hides the old hair meshes under an open helm.
  - Verified on Hearthvale's gate guard and Caleb the watchman: before, a dark dome and bare scalp showed above the brim; after, the helm covers the head.
- **rogues.js, Ranger Cody:** `f.rider` is the cast rig. The rogues anim drives `rider.animate(dt,'ride')` with `ride.speed` from his own motion, so he sits astride instead of standing through the horse's back.
- **sneak.js, bandit camps:** each child of a camp's group is set on the ground under it. On a slope, the strongbox floated 0.88 above the ground (robby's "flying box" near 190,57) and the bedrolls floated too.
- **core.js, unpenning:** pushing for 1.2 s with neither axis able to move, while `freeN==0` or the spot can't be stood on, calls `unstick(L)`. This is a safety net for robby's "stuck in the floor" in the first catacomb room near 61,33, which didn't reproduce (the floor there is level 2.4 and every direction moved).
- **Not found:** robby's "is he supposed to be floating?" near 98,60. No folk or object there sits above the ground in a late save; a screenshot is needed.

## V417 — 2026-12-22 — mouse look kept through doors; G toggles it; hold T to face the view; the doodles grounded
From Zak ("after passing through doors or worlds the mouse unlocks and I have to reclick"), KITFO's idea (a button to face the way the mouse is angled whatever WASD does), and robby's report at (98,60) on V415.
- **core.js, mouse look:**
  - `frame()` frees the pointer whenever the game isn't `lockable()` (busy with a door or travel, a menu, a sheet, a custom level). It now marks that release `autoFree`.
  - `pointerlockchange` records the player's intent: gaining the lock sets `wantLock`, and a release we didn't make (Esc) clears it.
  - When `wantLock` is set and the game is lockable again, `relock()` requests the lock, throttled to 0.7 s. If the browser refuses without a gesture, a toast says "Click or press G" once.
- **G (KEYS `mlook`):** toggles mouse look. Freeing the mouse with G sets `userFree`, so it won't be taken back.
- **Hold T (KEYS `faceview`):** the knight faces the view (`yaw+π`) as in first person, walking and strafing. Riding, driving, scenes and custom levels are excluded. Tested: holding T and A with yaw 1.2 gave a facing of −1.77 (≡ 4.51 against the wanted 4.34, the camera's own drift), and he turned back to his walk on release.
- **keys.js:** both actions are rebindable; the Mouse hint mentions G, Esc, the auto-retake and T.
- **rogues.js, doodles:** robby's floater near (98,60) on a Lv 4, chapter-1 save. A scan there in ch1 found nothing else above the ground; the doodle at (80.7,64.5) is in view. Each sprite frame had 1–2 empty pixel rows under its feet (3.6–7.1 % of its height, 6–12 cm), so the doodles stood off the ground and bobbed up on alternate walk frames. Each frame's empty bottom rows are now measured from the loaded texture (`f.fe`), and the card is lowered by them.

## V418 — 2026-12-22 — the roads evened last; Bezalel's walk-up checked
- **world.js, the height build:** after WILDS, HEARTHVALE, WESTRIVER, CRYSTALRIVER and LAKESHORE have each shaped `U`, the road corners (any of the four tiles round them is road 2, outside held ground `DD>0`) are relaxed. Over 8 alternating Gauss–Seidel passes, each corner moves 70 % of the way toward the range its road neighbours allow, a rise of 0.42 a tile; a corner pinned from both sides takes the middle. Only road corners move, so the land beside a road keeps its shape.
  - Road-step sweep (centre-to-centre > 0.45 between neighbouring road tiles): 49 → 11. The step at (255,143) on the river road west of Dusthaven went from 1.04 to 0.6. The worst left is (102,760) at 0.77, on held ground.
  - Road-to-off-road steps > 0.6: unchanged at 51, with the worst at the same bank (254,146) lower, 2.8 → 2.12. Nothing new.
- **Bezalel's walk-up (V416), tested end to end on a ch8 save:** in the capital he appears, his opening speech plays when you reach him, `S.wf` → `{s:1,met:1}`, he goes to his workshop, and the quest log lists the three parts. The capital runs slowly in the headless browser (about 200 s to the spawn); in the game it is the 4 s of quiet.
- **Sheet:** no new reports since robby's on Dec 21.
- **Still open, for Zak:** his V387 note "This puzzle didn't make sense" was filed at (477,490), the middle of Ashfield, with all 10 chapels done. The note doesn't say which puzzle, and there's nothing puzzle-like at that spot now; Ashfield was rebuilt in V388.

## V419 — 2026-12-22 — pulling the stones; no sky underground; the vision moves; keyboard words for controller glyphs
From KITFO's four reports on V418 in the Hearthvale catacombs.
- **catacomb.js, pull (Zak's choice):** with Guard held (`COMBAT.pl.bDown` or `K.guarding`), moving directly away from a block behind you, within 1.35 of its centre and square to it (lateral ≤ 0.42), calls `tryPull` at once. It checks your next tile with the same rules as a push (open floor, no block, no door, level within 0.3). Then the stone animates into your tile while you are drawn a tile on (`pullMv`, 0.38 s, eased). Holding on keeps dragging it pace by pace. Tested: the Ossuary of the Shepherds block at (63,37) followed the knight east. The push tip now mentions the pull. The Staff's long hook for slotted stones is unchanged.
- **style.js:** `dress()` treated catacomb levels as outdoor (colour background plus fog), so they got the sky dome, and over the low vault walls behind the lamp gate (7,44) you saw clouds in the dark. `outdoor` now excludes `/^cata/`, and catacombs hide the old cloud cards too.
- **catacomb.js, the vision:** the spar's spirit model is a cast rig that combat moved without animating. Each frame now drives `castK.animate` (walk or idle from its own speed), with `swing(1,0.35)` when `lunge` starts. The tomb vision before the spar idles too.
- **core.js, `INPUT_TEXT`:** with no controller connected and not on touch, convo lines and toasts swap Ⓐ for the Act key, Ⓑ for Guard, and "Ⓑ to dodge" for the Dodge key, each as `[Key]`, the first binding. KITFO saw "Ⓑ to dodge" in the guardian lore at (35,52). Example: "[E] Push it — [Alt] to dodge".
