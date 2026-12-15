#!/usr/bin/env python3
"""STORMGATE, THE KING'S CITY, as its own map (V391).   python3 tools/capital_city.py  ->  data/capital_city.json (+ a preview PNG)

The capital is entered through its main gate in the open world and loads as this map, drawn by the engine's own
buildWorld (land:'stormgate'). North is up (y grows south). The city climbs in nine terraces from the harbour to the keep:

  e1  y 78..109  the LOWER TOWN: the main gate (the Harbour Gate, south wall, V392) and its square at the Avenue's foot, the
                 Grand Market Square with the Market Hall and the Gilded Gate Inn, the West Square, cottages and townhouses,
                 the promenade along the sea wall, and in the east the ROYAL MAUSOLEUM in its walled garden of graves (the
                 stair down to the royal crypt in its porch). The harbour itself is outside, before the gate (engine/sgdock.js).
  e2..e8         the ROYAL AVENUE climbs straight up the middle (x 60..69), a grand stair at every terrace, trees either side;
                 west of it the terraced streets of the guild and manor quarters; east of it the CATHEDRAL PRECINCT (its own
                 walled platform at e4, the cathedral, the fountain court and its gardens) and the ROYAL GARDENS (e6..e9)
  e9  y 7..21    the ACROPOLIS: the bailey court, Stormgate Keep (the throne hall within), the barracks and the training yard

Tiles: 0 grass, 1 tree, 3 sea, 4 flowers, 5 wall/footprint, 6 cobble, 7 hedge, 8 gate, 9 door, 10 stair, 12 pier,
16 sign post, 18 lawn, 20 shallow water, 80 balustrade. Second half of raw: elev | walk<<4.
"""
import json, base64, os, random
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 128, 124
N = W * H
rnd = random.Random(391)
T = bytearray([0] * N)          # tiles
EL = bytearray([1] * N)         # elevation
WK = bytearray([1] * N)         # walkable
SOLID = {1, 3, 5, 7, 16, 80, 14}

def inb(x, y): return 0 <= x < W and 0 <= y < H
def put(x, y, t, e=None, walk=None):
    if not inb(x, y): return
    k = y * W + x; T[k] = t
    if e is not None: EL[k] = e
    WK[k] = (0 if t in SOLID else 1) if walk is None else (1 if walk else 0)
def rect(x0, y0, x1, y1, t, e=None, walk=None):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): put(x, y, t, e, walk)
def tile(x, y): return T[y * W + x]
def elev(x, y): return EL[y * W + x]

# ── the terraces: (first row, last row, elevation) ──
BANDS = [(7, 21, 9), (22, 29, 8), (30, 37, 7), (38, 45, 6), (46, 53, 5), (54, 61, 4), (62, 69, 3), (70, 77, 2), (78, 109, 1)]
def band_e(y):
    for a, b, e in BANDS:
        if a <= y <= b: return e
    return 1 if y < 7 else 0

# the whole land first: open ground at each terrace's height, the sea in the south
for y in range(H):
    for x in range(W):
        put(x, y, 0, band_e(y) if 6 <= y <= 109 else 1)
# beyond the walls: meadow and woods (west, north, east), the sea (south)
for y in range(0, 6):
    for x in range(W): put(x, y, 1 if rnd.random() < 0.35 else 0, 9)
for y in range(110, H):
    for x in range(W): put(x, y, 3, 0)

buildings, decor, signs, villagers, spots = [], [], {}, [], {}
def dec(x, y, kind, w=1, solid=True, **kw):
    d = {'x': x, 'y': y, 'kind': kind, 'w': w}; d.update(kw); decor.append(d)
    if solid:
        for j in range(w):
            for i in range(w):
                if inb(x + i, y + j): WK[(y + j) * W + x + i] = 0
def sign(x, y, text):
    put(x, y, 16, elev(x, y)); signs['%d,%d' % (x, y)] = text
def bld(id, name, style, x, y, w, h, door, interior=None):
    e = elev(door[0], door[1])
    rect(x, y, x + w - 1, y + h - 1, 5, e)
    face = None
    if door[1] == y and h > 1:     # a door on the north face: the engine keeps the door on the south row and turns the face
        face = {'dir': 'N', 'tx': door[0], 'ty': y - 1}; door = (door[0], y + h - 1)
    else:
        put(door[0], door[1], 9, e, True)
    b = {'id': id, 'name': name, 'style': style, 'x': x, 'y': y, 'w': w, 'h': h, 'door': {'x': door[0], 'y': door[1]}}
    if face: b['face'] = face
    if interior: b['interior'] = interior
    buildings.append(b); return b
def folk(x, y, outfit, lines, **kw):
    v = {'x': x, 'y': y, 'outfit': outfit, 'lines': lines}; v.update(kw); villagers.append(v)

# ══ 1. the streets: every terrace paved ══
for a, b, e in BANDS:
    rect(4, max(a, 7), 123, min(b, 109), 6, e)

# ══ 2. the walls ══
WALL = 5
for y in range(6, 111):
    put(3, y, WALL, band_e(y)); put(124, y, WALL, band_e(y))
for x in range(3, 125): put(x, 6, WALL, 9)
for x in range(3, 125): put(x, 110, WALL, 1)
# the main gate (V392): the Harbour Gate in the south wall, at the foot of the Royal Avenue, six tiles wide; the quay outside
for x in range(62, 68): put(x, 110, 8, 1, True)
rect(56, 111, 73, 116, 6, 1)
TOWERS = []     # (x, z, radius)
for y in range(14, 106, 16): TOWERS.append((3.5, y + 0.5, 1.15))
for y in range(14, 106, 16): TOWERS.append((124.5, y + 0.5, 1.15))
for x in range(19, 122, 16): TOWERS.append((x + 0.5, 6.5, 1.15))
for x in (19, 35, 51, 83, 99, 115): TOWERS.append((x + 0.5, 110.5, 1.15))
TOWERS += [(3.5, 6.5, 1.6), (124.5, 6.5, 1.6), (3.5, 110.5, 1.6), (124.5, 110.5, 1.6)]
GATEHOUSE = {'side': 'S', 'x': 62, 'y': 110, 'n': 6, 'towers': [(60.5, 111.5), (69.5, 111.5)]}

# ══ 3. the Royal Avenue (x 60..69): a grand stair at every terrace, trees and lamps either side ══
AX0, AX1 = 60, 69
for a, b, e in BANDS[1:]:
    # the stair: the first row of the lower terrace climbs to the terrace above (the full width between the tree rows)
    for x in range(AX0 + 1, AX1): put(x, a, 10, e)
    if e > 1:
        for x in (AX0, AX1): put(x, a + 2, 1, e)
    dec(AX0 + 1, a + 1, 'lantern', solid=False); dec(AX1 - 1, a + 1, 'lantern', solid=False)
    dec(AX0 + 2, a + 4, 'banner2', solid=False); dec(AX1 - 2, a + 4, 'banner2', solid=False)
for (a, e) in [(54, 4), (38, 6)]:
    dec(64, a + 3, 'fountain', 2)
for (a, b, e) in BANDS[1:8]:
    if a not in (54, 38):
        dec(AX0 + 1, a + 5, 'cap_statue'); dec(AX1 - 1, a + 5, 'cap_statue')
# the last flight up onto the acropolis, and the King's bunting the length of the way
for x in range(AX0 + 1, AX1): put(x, 22, 10, 8)
BUNTING = [[AX0 + 1, y + 0.5, AX1, y + 0.5] for y in (26, 34, 42, 50, 58, 66, 74)]

# ══ 4. the west quarter (x 4..59, terraces e2..e8): houses with their doors on the street, alleys and stairs between ══
house_ids = iter(['sg_home%d' % i for i in range(2, 20)] + ['sg_home%d' % i for i in range(31, 38)] + ['sg_home%d' % i for i in range(40, 120)])
names_upper = ['Manor House', 'Manor House', 'A townhouse']
names_mid = ['Guild House', 'A townhouse', 'Guild House']
GUILDS = iter(["The Weavers' Guild", "The Masons' Guild", "The Scriveners' Hall", "The Bakers' Guild", "The Shipwrights' Guild", "The Goldsmiths' Hall"])
PLAZA_DEC = iter(['fountain', 'cap_statue', 'fountain', 'cap_topiary', 'fountain', 'cap_statue'])
def terrace_row(a, e, x0, x1, plaza_at, guild_at):
    """houses on rows a+0..a+3 (doors on a+3), the street a+4..a+6, a balustrade on a+7 (gaps over the stairs below);
    a little plaza with a fountain or a statue somewhere along it, and a guild hall"""
    x = x0
    while x + 4 <= x1:
        if plaza_at is not None and x >= plaza_at:
            # the plaza: paved, a fountain or a statue in the middle, trees at the back, benches, a lamp
            w = 8; rect(x, a, x + w - 1, a + 3, 18, e)
            for y in range(a, a + 4): put(x, y, 6, e); put(x + w - 1, y, 6, e)
            k = next(PLAZA_DEC)
            if k == 'fountain': dec(x + 3, a + 1, 'fountain', 2)
            else: dec(x + 3, a + 2, k); dec(x + 4, a + 2, 'planter')
            put(x + 1, a, 1, e); put(x + w - 2, a, 1, e)
            dec(x + 1, a + 3, 'cap_bench', solid=False); dec(x + w - 2, a + 3, 'cap_bench', solid=False)
            put(x + 2, a, 10, e); put(x + w - 3, a, 10, e)
            x += w + 1; plaza_at = None; continue
        if guild_at is not None and x >= guild_at:
            w = 9; bld(next(house_ids), next(GUILDS), 'shop', x, a, w, 4, (x + 4, a + 3))
            dec(x + 1, a + 4, 'banner2', solid=False); dec(x + w - 2, a + 4, 'banner2', solid=False)
            x += w; guild_at = None
        else:
            w = rnd.choice([4, 5, 5, 6])
            if x + w - 1 > x1: w = x1 - x + 1
            if w < 4: break
            nm = (names_upper if e >= 6 else names_mid)[rnd.randrange(3)]
            bld(next(house_ids), nm, 'house' if w > 4 else 'cottage', x, a, w, 4, (x + w // 2, a + 3))
            x += w
        if x <= x1 - 4:
            r = rnd.random()
            if r < 0.45:               # an alley with a stair up to the street above
                for y in range(a, a + 4): put(x, y, 6, e)
                put(x, a, 10, e); x += 1
            elif r < 0.7:              # a garden gap with a tree
                for y in range(a, a + 4): put(x, y, 18, e)
                put(x, a + 1, 1, e); x += 1
            else:                      # two houses wall to wall
                pass
    # lamps along the street, by the balustrade
    for lx in range(x0 + 4, x1, 9): dec(lx, a + 6, 'lantern', solid=False)
PLAZAS = {70: 8, 62: 30, 54: 14, 46: 38, 38: 22, 30: 6}
GUILD = {70: 40, 62: 8, 54: 40, 46: 12, 38: 44, 30: None}
for a, b, e in BANDS[1:8]:
    if a == 22: continue          # e8's west is the barracks' yard; see the acropolis
    terrace_row(a, e, 5, 58, PLAZAS.get(a), GUILD.get(a))
    for x in range(4, 60):
        if tile(x, b) == 6 or tile(x, b) == 0: put(x, b, 80, e)
# open the lips over the stairs (each stair tile at (x, a) needs walkable ground at (x, a-1) on the terrace above)
for y in range(8, 110):
    for x in range(4, 124):
        if tile(x, y) == 10 and inb(x, y - 1) and tile(x, y - 1) == 80: put(x, y - 1, 6, elev(x, y - 1))
# the street on each terrace runs out to the Avenue
for a, b, e in BANDS[1:8]:
    for x in range(4, AX0): pass

# ══ 5. the acropolis (e9, y 7..21) and e8's west (the barracks' yard) ══
KEEP = bld('sg_keep', 'Stormgate Keep', 'keep', 56, 8, 18, 10, (64, 17))
rect(46, 18, 84, 21, 6, 9)                                   # the bailey court before the keep
GUARD = bld('sg_guard', 'Guard Barracks', 'keep', 38, 9, 7, 5, (41, 13))
# the training yard: e9 west of the keep, with the barracks; down a stair onto e8's yard
rect(5, 8, 37, 21, 6, 9); rect(5, 22, 59, 29, 6, 8)
for x in range(5, 60): put(x, 29, 80, 8)
for x in (12, 13, 28, 29, 44, 45): put(x, 22, 10, 8)
for (x, y) in [(8, 10), (8, 13), (8, 16), (16, 10), (24, 10)]: dec(x, y, 'ty_rack')
for (x, y) in [(20, 16), (26, 16), (32, 16)]: dec(x, y, 'cap_target')
for (x, y) in [(10, 25), (20, 25), (34, 25), (50, 25)]: dec(x, y, 'tent', 2)
bld('sg_home38', 'The Armoury', 'house', 28, 8, 6, 4, (30, 11))
bld('sg_home39', 'The Chapel of the Guard', 'house', 46, 9, 6, 4, (48, 12))
for (x, y) in [(54, 19), (74, 19), (60, 20), (68, 20)]: dec(x, y, 'lantern', solid=False)
dec(63, 20, 'cap_column', solid=True); dec(66, 20, 'cap_column', solid=True)

# ══ 6. the Royal Gardens (x 71..122, terraces e6..e9): lawns, hedged beds, pools, a pavilion, the stair down the middle ══
GX0, GX1 = 72, 122
for a, b, e in BANDS[:4]:
    y0, y1 = max(a, 7), b
    for y in range(y0, y1 + 1):
        for x in range(GX0, GX1 + 1):
            if e == 9 and (x <= 84 and y >= 18 or tile(x, y) == 5): continue
            put(x, y, 18, e)
    for x in range(GX0, GX1 + 1): put(x, y1, 80, e) if e > 6 else None
    # hedged beds either side of the garden walk
    for (bx0, bx1) in [(GX0 + 4, 92), (100, GX1 - 2)]:
        for y in range(y0 + 1, y1 - 1):
            for x in range(bx0, bx1 + 1):
                edge = y in (y0 + 1, y1 - 2) or x in (bx0, bx1)
                if edge and (x - bx0) % 6 != 3: put(x, y, 7, e)
                elif not edge and (y in (y0 + 2, y1 - 3) or x in (bx0 + 1, bx1 - 1)): put(x, y, 4, e)
                elif not edge: put(x, y, 18, e)
                    
    rect(93, y0, 99, y1, 6, e)                              # the garden walk down the middle
    if a > 7:
        for x in range(94, 99): put(x, a, 10, e)            # its stair up to the terrace above
        for x in range(94, 99): put(x, a - 1, 6, e + 1)
    # an opening from the Avenue onto each garden terrace
    rect(69, y1 - 4, 72, y1 - 2, 6, e)
# pools with fountains, a pavilion on the top terrace, statues along the walk
for (cx, cy) in [(84, 15), (110, 15)]:
    rect(cx - 3, cy - 2, cx + 3, cy + 2, 20, 9, False)
    dec(cx, cy, 'fountain', 2)
dec(95, 12, 'ty_pavilion', 2)
for y in (26, 34, 42):
    dec(93, y, 'cap_statue'); dec(99, y, 'cap_statue')
    dec(80, y, 'cap_topiary', solid=True); dec(112, y, 'cap_topiary', solid=True)
for (x, y) in [(76, 26), (88, 34), (104, 26), (116, 34), (80, 42), (110, 42)]: dec(x, y, 'cap_bench', solid=False)
sign(86, 19, "THE ROYAL GARDENS\nOpen to all, by the King's word.\n“Consider the lilies of the field, how they grow.” — Matthew 6:28")
# the gardens' wall along the Avenue (a balustrade), open at each terrace's opening
for y in range(7, 46):
    if tile(70, y) not in (6, 5): put(70, y, 80, band_e(y))

# ══ 7. the Cathedral Precinct (x 71..122, y 46..69): one walled platform at e4 ══
PE = 4
rect(71, 46, 123, 69, 18, PE)
for x in range(71, 124): put(x, 46, 80, PE); put(x, 69, 80, PE)
for y in range(46, 70): put(71, y, 80, PE)
CATH = bld('sg_cathedral', 'Stormgate Cathedral', 'chapel', 90, 47, 12, 15, (95, 61))
rect(85, 62, 106, 68, 6, PE)                                # the cathedral close, before its west front
# the fountain court (a cloister garth) south-east, with its arcade; and the bishop's garden south-west
rect(108, 50, 121, 66, 6, PE); rect(110, 52, 119, 64, 18, PE)
dec(114, 57, 'fountain', 2); dec(114, 57 - 3, 'cap_statue');
for (x, y) in [(110, 52), (119, 52), (110, 64), (119, 64)]: dec(x, y, 'planter')
for y in range(52, 65, 3): dec(108, y, 'cap_arch', solid=False); dec(121, y, 'cap_arch', solid=False)
for x in range(110, 120, 3): dec(x, 50, 'cap_arch', solid=False); dec(x, 66, 'cap_arch', solid=False)
rect(74, 49, 87, 66, 18, PE)
for y in range(50, 66):
    for x in (75, 86):
        if (y % 3): put(x, y, 7, PE)
for (x, y) in [(78, 52), (82, 56), (78, 60), (82, 63)]: put(x, y, 1, PE)
for (x, y) in [(79, 55), (81, 59)]: dec(x, y, 'cap_bench', solid=False)
for y in range(48, 62, 3):
    put(103, y, 1, PE)
    if not 55 <= y <= 60: put(88, y, 1, PE)
# the walk from the precinct gate through the bishop's garden to the cathedral close
rect(72, 57, 88, 58, 6, PE); rect(87, 57, 88, 62, 6, PE)
rect(72, 56, 74, 59, 6, PE)                                 # the precinct's gate from the Avenue (on the Avenue's e4 terrace)
rect(69, 56, 71, 59, 6, PE)
dec(84, 64, 'lantern', solid=False); dec(106, 64, 'lantern', solid=False)
sign(85, 60, "— THE CATHEDRAL PRECINCT —\nThe cathedral, the fountain court and the bishop's garden.\n“Peace be within thy walls.” — Psalm 122:7")
# the precinct's crypt house: the way down to the royal crypt (CATACOMB 'royalcrypt' finds its own place by the keep)

# ══ 8. the noble houses (e2, east of the Avenue) and the Royal Mausoleum (e1) ══
rect(71, 70, 123, 77, 6, 2)
for x in range(71, 124): put(x, 77, 80, 2)
for x in (80, 81, 104, 105, 118, 119): put(x, 78, 10, 1); put(x, 77, 6, 2)
bld('sg_home120', "The Lord Chancellor's House", 'house', 84, 70, 10, 4, (89, 73))
bld('sg_home121', 'A noble house', 'house', 96, 70, 8, 4, (100, 73))
bld('sg_home122', 'A noble house', 'house', 106, 70, 6, 4, (108, 73))
bld('sg_home123', 'A merchant house', 'house', 113, 70, 6, 4, (115, 73))
bld('sg_home124', 'A merchant house', 'house', 74, 70, 6, 4, (76, 73))
# the Royal Mausoleum's garden: a walled lawn of graves round the mausoleum, which holds the stair down to the royal crypt
MX0, MY0 = 74, 80
rect(73, 79, 123, 109, 18, 1)
for x in range(73, 124): put(x, 79, 80, 1)
for y in range(79, 110): put(73, y, 80, 1)
for x in (80, 81, 104, 105, 118, 119): put(x, 79, 6, 1)
rect(70, 93, 88, 95, 6, 1)                                   # the way in from the Avenue
rect(86, 86, 104, 102, 6, 1)                                 # the walk round the mausoleum
rect(80, 80, 81, 92, 6, 1); rect(104, 80, 105, 86, 6, 1); rect(118, 80, 119, 108, 6, 1); rect(104, 101, 119, 102, 6, 1)
MAUS = (89, 89, 101, 99)                                     # its footprint (drawn by engine/capcity.js), the door on the west
for y in range(MAUS[1], MAUS[3] + 1):
    for x in range(MAUS[0], MAUS[2] + 1): put(x, y, 6, 1, False)
for y in (93, 94, 95):
    for x in (89, 90, 91): put(x, y, 6, 1, True)        # the porch before its door, where the stair goes down
# graves in rows, chest tombs, cypresses along the walks, angels at the corners, lamps and benches
for (x0, y0, x1, y1) in [(75, 81, 78, 91), (83, 81, 101, 84), (75, 97, 84, 108), (88, 104, 116, 108), (107, 81, 116, 99), (121, 81, 122, 108)]:
    for y in range(y0, y1 + 1, 2):
        for x in range(x0, x1 + 1, 2):
            if tile(x, y) == 18: dec(x, y, 'tombstone' if (x * 7 + y * 3) % 5 else 'cap_tomb')
for x in range(75, 86, 2): dec(x, 92, 'cap_cypress'); dec(x, 96, 'cap_cypress')
for (x, y) in [(86, 85), (104, 85), (86, 103), (104, 103)]: dec(x, y, 'angelStatue')
for (x, y) in [(84, 93), (84, 95), (102, 87), (102, 101), (118, 90), (118, 100)]: dec(x, y, 'lantern', solid=False)
for (x, y) in [(76, 93), (100, 87), (100, 101)]: dec(x, y, 'cap_bench', solid=False)
sign(72, 92, "THE ROYAL MAUSOLEUM\nHere rest the kings of Stormgate, and those who served them.\n“I am the resurrection, and the life.” — John 11:25")

# ══ 9. the Lower Town (e1, x 4..69, y 78..109): the Gate Square, Gate Street, the Grand Market Square, cottages, the promenade ══
# the stairs from the market up to e2's street
for x in (20, 21, 40, 41, 56, 57): put(x, 78, 10, 1); put(x, 77, 6, 2)
# the Grand Market Square
SQ = (28, 80, 59, 99)
rect(SQ[0], SQ[1], SQ[2], SQ[3], 6, 1)
SHOP = bld('sg_shop', 'Capital Market Hall', 'shop', 32, 80, 8, 5, (35, 84))
INN = bld('sg_inn', 'The Gilded Gate Inn', 'inn', 46, 80, 7, 5, (49, 84))
dec(43, 90, 'fountain', 2)
for (x, y) in [(36, 88), (36, 93), (50, 88), (50, 93), (31, 90), (55, 90)]: dec(x, y, 'marketStall')
for (x, y) in [(40, 87), (47, 87), (40, 95), (47, 95)]: dec(x, y, 'awning', solid=False)
for (x, y) in [(29, 81), (58, 81), (29, 98), (58, 98), (43, 86), (43, 96)]: dec(x, y, 'lantern', solid=False)
dec(30, 85, 'cap_column'); dec(57, 85, 'cap_column')
sign(41, 86, "THE GRAND MARKET\nOf Stormgate, the King's City.\nUp the Royal Avenue: the cathedral, the gardens and the Keep.")
sign(30, 96, "💈 PET STYLIST\nRibbons & flair for fine companions.\nPress Ⓐ to step inside.")
sign(33, 96, "🏟 GRAND PET TOURNAMENT\nThree rounds — rising purses!\nPress Ⓐ to enter your companion.")
# townhouses on the square's south side, their doors on the square
bld('sg_home20', 'Townhouse', 'house', 32, 97, 5, 4, (34, 97))
bld('sg_home21', 'Townhouse', 'house', 38, 97, 5, 4, (40, 97))
bld('sg_home22', 'Townhouse', 'house', 47, 97, 5, 4, (49, 97))
bld('sg_home23', 'Townhouse', 'house', 53, 97, 5, 4, (55, 97))
rect(28, 101, 69, 103, 6, 1)                                # Harbour Lane, behind them
# Gate Street: from the main gate to the square
rect(4, 91, 27, 95, 6, 1)
# the Gate Square, just inside the gate
rect(4, 84, 16, 102, 6, 1)
dec(10, 87, 'hsWell'); dec(6, 89, 'lantern', solid=False); dec(6, 97, 'lantern', solid=False)

# cottages and townhouses west of the square, north and south of Gate Street
for i, (x, y, d) in enumerate([(18, 80, 'S'), (23, 80, 'S'), (18, 86, 'S'), (23, 86, 'S'), (18, 97, 'N'), (23, 97, 'N'), (5, 104, 'S'), (10, 104, 'S'), (15, 104, 'S'), (20, 104, 'S'), (25, 104, 'S')]):
    hid = ['sg_home24', 'sg_home25', 'sg_home26', 'sg_home27', 'sg_home28', 'sg_home29', 'sg_home30', 'sg_home1', 'sg_home130', 'sg_home131', 'sg_home132'][i]
    nm = 'Cottage' if hid in ('sg_home25', 'sg_home26', 'sg_home27', 'sg_home28', 'sg_home29', 'sg_home30') else 'Townhouse'
    st = 'cottage' if nm == 'Cottage' else 'house'
    bld(hid, nm, st, x, y, 4, 3, (x + 2, y + 2) if d == 'S' else (x + 2, y))
rect(17, 83, 27, 85, 6, 1); rect(17, 89, 27, 90, 6, 1); rect(17, 96, 27, 96, 6, 1); rect(4, 100, 27, 103, 6, 1)
# the promenade along the sea wall
rect(4, 107, 69, 109, 6, 1)
for x in range(8, 68, 8): dec(x, 108, 'lantern', solid=False)
for x in range(12, 68, 16): dec(x, 109, 'cap_bench', solid=False)
for i, x in enumerate((31, 41, 51)): bld('sg_home%d' % (133 + i), 'A fishmonger', 'shop', x, 104, 5, 3, (x + 2, 106))
# the Harbour Gate Square, inside the main gate at the foot of the Avenue
rect(57, 100, 72, 109, 6, 1)
sign(59, 106, "STORMGATE\nCapital of the realm\nWelcome, in the King's peace.")
sign(70, 106, "🐎 THE KING'S TOURNEY\nThe royal racing grounds.\nFace it and press Ⓐ to ride.")
sign(58, 102, "THE TILTING YARD\nOut the Harbour Gate, west along the shore and north round the wall.")
dec(61, 104, 'hsWell'); dec(68, 104, 'cap_column'); dec(58, 108, 'lantern', solid=False); dec(71, 108, 'lantern', solid=False)

# ══ 10. the Avenue's foot: the Royal Way from the square to the quay ══
for y in range(80, 100, 4): dec(AX0, y, 'planter'); dec(AX1, y, 'planter')
sign(61, 79, "— THE ROYAL AVENUE —\nUp the stairs, terrace by terrace, to Stormgate Keep.")

# ══ 11. the folk ══
G = ['Welcome to the capital, knight.', "King Karl keeps his gates open to all who come in peace."]
folk(61, 108, 'soldier', G); folk(68, 108, 'soldier', ["Move along, citizen. Keep the gate clear.", "No horses past the gate — the streets are for feet. Your companion's welcome, mind."])
folk(8, 92, 'peasant', ["This was the West Gate, once. They walled it up when the harbour grew. Now it's just a quiet square with a well."])
folk(64, 104, 'royalguard', ["That's the Royal Avenue, straight ahead. Mind, it's a long climb to the Keep — the King built it so."])
folk(64, 21, 'royalguard', ["The King's hall. Stand tall before the throne."]); folk(60, 19, 'soldier', ["The keep has stood four hundred years. It will stand four hundred more, God willing."])
folk(69, 19, 'soldier', ["Guard the King, and guard your heart. Both take watching."])
for (x, y) in [(64, 31), (64, 47), (64, 63)]: folk(x, y, 'soldier', ["Keep to the Avenue, knight. The stairs are steep but the view is worth it."])
folk(36, 86, 'merchantD', ["Finest goods in all the realm, here in the capital!"]); folk(50, 87, 'merchant', ["Silks from the south, spices from the east. Have a look!"])
folk(44, 93, 'peasant', ["So many people... the capital never sleeps."]); folk(41, 89, 'peasantF', ["I come up from the harbour every morning for bread. Best loaves in the realm."])
folk(53, 92, 'child', ["Have you seen the warships? My father sails on the Seraph!"]); folk(33, 92, 'farmer', ["Market day or no, the square is always full."])
folk(47, 99 + 3, 'peasantF', ["The fishmongers start before dawn. You can smell it from here!"])
folk(21, 92, 'pilgrim', ["I walked from Ironhold to pray in the cathedral. My feet are sore and my heart is glad."])
folk(10, 99, 'guest', ["The King's Tourney sign — face it and press to ride. The royal park is lovely this time of year."])
folk(95, 64, 'monk', ["The cathedral has stood since the first king. Come in, and be still a while."]); folk(114, 60, 'monk', ["“Peace be within thy walls, and prosperity within thy palaces.” I pray it every morning by the fountain."])
folk(80, 57, 'peasantF', ["The bishop's garden is my favourite place in the whole city. Even the bees are quiet here."]); folk(100, 66, 'pilgrim', ["Have you seen the windows? The light comes through like a promise."])
folk(96, 17, 'guest', ["The King opens his gardens to everyone. The fishwife and the duke walk the same paths."]); folk(90, 22, 'farmer', ["I'm the under-gardener. Twenty years trimming these hedges, and every spring the roses still surprise me."])
folk(104, 30, 'child', ["I'm not supposed to put my feet in the fountain. I didn't. Much."]); folk(88, 38, 'peasantF', ["They say the old queen planted that pear tree herself."])
folk(89, 75, 'guest', ["The Lord Chancellor keeps the King's seal. And the King's secrets, I expect."])
folk(85, 98, 'monk', ["I keep the mausoleum, and pray for the city's dead. Not for their rest — they rest well — but for the living who come to weep."])
folk(110, 102, 'peasantF', ["My grandfather served three kings. He lies just there, by the wall. I bring him the first flowers of every month."])
folk(78, 94, 'pilgrim', ["The tombs face east, to the sunrise. They are waiting for the morning, the brother says."])
folk(30, 108, 'peasant', ["Nothing like the sea air on the promenade. Clears the head."]); folk(50, 108, 'peasantF', ["My husband's ship is due in on the evening tide. I watch for its sails every day."])
for (a, b, e) in BANDS[1:8]:
    if a == 22: continue
    folk(20 + (a % 7), a + 5, ['vill', 'peasantF', 'merchant', 'guest', 'monk', 'child', 'peasant'][e % 7], [["The upper terraces are quiet. You can hear the sea from here.", "We're a step closer to heaven up here, the old folk say."], ["Mind the stairs, knight. Every terrace has its own."], ["The guilds keep the city honest — or try to."], ["My grandmother lived on this very street."], ["Have you prayed at the cathedral yet?"], ["Race you to the top of the stairs!"], ["Good day, knight."]][e % 7])
    folk(46 - (a % 5), a + 5, ['peasant', 'guest', 'merchantD', 'vill', 'peasantF', 'farmer', 'merchant'][e % 7], [["A fine view from up here."], ["Up and down these stairs all day. Strong legs in this city."], ["The King walks the Avenue some mornings, they say."], ["Good morrow."], ["The bells on Sunday shake the whole hill."], ["I sell eggs on the third terrace. Best on the hill."], ["Safe roads, knight."]][e % 7])
MORE = [
    (66, 50, 'guest', ["Every morning I walk the Avenue from the market to the Keep and back. My doctor says it's good for the heart. My knees disagree."]),
    (62, 70, 'merchantD', ["Ninety-seven steps from the market to the Keep. I've counted them all my life."]),
    (67, 36, 'peasantF', ["From this terrace you can see the harbour past the walls, and the King's ships. On a clear day, the isles too."]),
    (63, 58, 'child', ["Throw a copper in the fountain and say a prayer, Grandmother says. Not a wish — a prayer."]),
    (40, 74, 'smithF', ["The Masons' Guild built every stair in this city. My great-grandfather cut the stones on this one."]),
    (12, 58, 'pilgrim', ["The guild houses keep their doors painted. You can tell the trade by the colour."]),
    (30, 42, 'guest', ["The manor folk are proud, but they're kind enough. Most of them."]),
    (52, 26, 'royalguard', ["The royal crypt. The kings of Stormgate rest below. We keep the gate, day and night."]),
    (112, 58, 'pilgrimF', ["I sit by the fountain and read the Psalms. The water keeps the time."]),
    (105, 52, 'monk', ["We ring the bells at the hours. Morning, noon and evening — and on feast days, all day."]),
    (77, 64, 'child', ["The bishop lets us pick up the fallen pears. Only the fallen ones."]),
    (108, 12, 'peasantF', ["The roses here came from Hearthvale, they say. A gift for the old queen."]),
    (84, 32, 'guest', ["I come up here to think. Up above the noise of the market, it's easier to hear yourself pray."]),
    (118, 95, 'soldier', ["The mausoleum guard. We keep the kings' rest, and the crypt below it."]),
    (22, 100, 'peasant', ["The cottages down here are the oldest in the city. Older than the walls, some say."]),
    (8, 107, 'child', ["I can see the boats from my window!"]),
    (58, 92, 'merchant', ["Fresh bread! Honey cakes! Tell the inn the baker sent you."]),
    (26, 93, 'peasantF', ["Welcome, knight. The market's just ahead — you'll hear it before you see it."]),
]
for (x, y, o, ln) in MORE: folk(x, y, o, ln)
folk(20, 15, 'soldier', ["Swords up! Again!"]); folk(24, 18, 'soldier', ["The drill-master says I'm getting better. He says it quietly."]); folk(30, 25, 'royalguard', ["The guard trains here at dawn and dusk."])

# ══ 12. where things go (the engine and the old systems read these) ══
SPOTS = {
    'arrive': [64.5, 107.0, 3.14159],  # just inside the Harbour Gate, facing up the Avenue
    'leave': [64.5, 112.4],
    'gate': [64.5, 110.5],
    'market': [43.5, 93.5],
    'fair': [43.5, 89.0],              # the market-day fair round the fountain
    'cathedral_close': [95.5, 64.5], 'fountain_court': [114.5, 60.5],
    'crypt': [91, 94, -1.5708],
    'keep_court': [64.5, 19.5], 'lookout': [64.5, 21.3], 'mausoleum': [95.5, 94.5], 'gardens': [96.5, 15.5],
    'q7a': [41.5, 92.5], 'q7b': [97.5, 65.5], 'q7c': [12.5, 93.5],
    'xmas_tree': [44.0, 83.0], 'xmas_gifts': [47.5, 93.5], 'xmas_stable': [53.5, 93.5], 'xmas_service': [95.5, 63.5],
    'stylist': [30.5, 95.2], 'pett': [33.5, 95.2], 'race': [70.5, 107.4],
}
ZONES = [  # name, x0, y0, x1, y1 (first match wins)
    ['Stormgate Keep · the bailey', 46, 7, 84, 21], ['The training yard', 4, 7, 45, 29], ['The Royal Gardens', 70, 7, 123, 45],
    ['The Cathedral Precinct', 70, 46, 123, 69], ['The Royal Mausoleum', 73, 79, 123, 109], ['The Harbour Gate', 57, 100, 72, 116], ['The noble houses', 70, 70, 123, 78], ['The Royal Avenue', 59, 22, 70, 109],
    ['The Grand Market', 28, 79, 59, 99], ['The West Square', 0, 84, 16, 102], ['The harbour promenade', 4, 103, 69, 109],
    ['The lower town', 4, 78, 59, 109], ['The guild quarter', 4, 46, 59, 77], ['The manor terraces', 4, 22, 59, 45],
]

# ══ pack ══
raw = bytes(T) + bytes([(EL[k] & 15) | ((WK[k] & 1) << 4) for k in range(N)])
D = {'W': W, 'H': H, 'raw': base64.b64encode(raw).decode(), 'buildings': buildings, 'decor': decor, 'signs': signs, 'villagers': villagers,
     'towers': [list(t) for t in TOWERS], 'gatehouse': GATEHOUSE, 'bunting': BUNTING, 'spots': SPOTS, 'zones': ZONES,
     'towns': [['Stormgate', 44, 93]]}
out = os.path.join(ROOT, 'data', 'capital_city.json')
json.dump(D, open(out, 'w'), separators=(',', ':'))
print(out, len(buildings), 'buildings', len(decor), 'decor', len(villagers), 'folk', len(signs), 'signs')

# a preview
try:
    from PIL import Image, ImageDraw
    C = {0: (110, 160, 90), 1: (50, 110, 60), 3: (40, 100, 150), 4: (200, 120, 160), 5: (120, 120, 130), 6: (190, 180, 165), 7: (40, 90, 50), 8: (200, 160, 90), 9: (150, 90, 60),
         10: (230, 220, 200), 12: (150, 110, 70), 16: (255, 255, 0), 18: (100, 170, 95), 20: (100, 180, 210), 80: (240, 240, 240)}
    S = 6; im = Image.new('RGB', (W * S, H * S)); d = ImageDraw.Draw(im)
    for y in range(H):
        for x in range(W):
            t = T[y * W + x]; c = C.get(t, (255, 0, 255)); k = 0.7 + 0.04 * EL[y * W + x]; c = tuple(min(255, int(v * k)) for v in c)
            d.rectangle([x * S, y * S, x * S + S - 1, y * S + S - 1], fill=c)
    for b in buildings: d.rectangle([b['x'] * S, b['y'] * S, (b['x'] + b['w']) * S - 1, (b['y'] + b['h']) * S - 1], outline=(255, 255, 255))
    for v in villagers: d.ellipse([v['x'] * S + 1, v['y'] * S + 1, v['x'] * S + S - 2, v['y'] * S + S - 2], fill=(255, 60, 60))
    for dd in decor: d.rectangle([dd['x'] * S + 2, dd['y'] * S + 2, dd['x'] * S + S - 3, dd['y'] * S + S - 3], fill=(40, 40, 40))
    im.save(os.environ.get('PREVIEW', '/tmp/capital_preview.png'))
except Exception as e:
    print('preview:', e)
