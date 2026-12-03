# V326: Ironhold's workings as ONE explorable mine (tiers, inclines, ladders, scaffolds, drops); Miriam's tomb stays apart.
import json, sys, collections
W,H=74,62
g=[['#']*W for _ in range(H)]
def fill(x0,y0,x1,y1,c='.'):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): g[y][x]=c
def put(x,y,c): g[y][x]=c
T2,T1,T0=5.0,2.5,0.0
raised=[]; ramps=[]; tall=[]
# ── the adit (T2): in from the churchyard, rails running down into the dark ──
fill(4,48,12,58); put(8,59,'S'); fill(8,47,10,47)
for y in range(49,58): put(10,y,'~')
put(4,48,'T'); put(12,58,'T'); put(5,56,'t')
# ── the forge hall (T2): cold furnaces, anvils, the two winches and their portcullis, the great door ──
fill(4,31,40,46)
for x in (6,12,18,37): put(x,31,'Z')
put(24,31,'w'); put(32,31,'w'); fill(27,30,29,30,'3')
for x,y in ((10,37),(20,40),(30,36),(14,44)): put(x,y,'E')
for x,y in ((8,42),(16,35),(24,44),(34,42)): put(x,y,'O')
put(12,44,'p'); put(26,38,'c'); put(36,34,'s'); put(18,39,'b'); put(29,33,'t')
for x in range(16,39): put(x,46,'~')
fill(1,36,2,38); put(1,37,'C'); fill(3,36,3,38,'1')       # the alcove the forge's quiet opens: the map
fill(25,24,33,29); put(29,25,'Q'); put(26,24,'T'); put(32,24,'T'); put(31,28,'t')   # the winch vault: the great key
fill(4,18,16,29); put(10,19,'N'); fill(9,30,10,30,'G'); put(5,20,'k'); put(15,28,'t'); put(4,18,'T'); put(16,18,'T')   # the nave approach
# ── the incline: rails down from the forge hall onto the scaffold gallery of the great workings (T2 -> T1) ──
fill(41,38,47,40); ramps.append((41,38,47,40,'x',T2,T1))
for x in range(41,48): put(x,39,'~')
# ── the great workings (a cavern): the scaffold gallery (T1) along its west, its floor (T0) below ──
fill(48,28,52,46)                                      # the west scaffold gallery
fill(53,10,70,46)                                      # the cavern floor
fill(53,24,70,27,'X')                                  # the old pit across it
put(60,22,'R'); put(64,28,'R')                         # rings either side (the Shepherd's Staff, from Hearthvale)
put(53,42,'H'); put(53,32,'H')                         # ladders from the floor up to the gallery
for x,y in ((57,31),(67,31),(57,43),(67,43),(58,14),(67,18)): put(x,y,'O')
put(55,40,'B'); 
for x in range(56,66): put(x,40,'~')
put(66,40,'P')                                          # the ore cart and its plate
put(60,36,'p'); put(66,34,'c'); put(62,44,'b'); put(56,29,'t')
put(68,11,'C')                                          # north floor: the first key (over the pit)
fill(53,10,56,13); put(54,10,'C'); put(56,13,'t')       # the dark corner (Deborah's Lantern, from Thornwood)
put(57,12,'#'); put(57,13,'#'); put(57,10,'#')          # (its mouth is narrow)
put(66,9,'q'); fill(63,4,68,8); put(64,4,'C'); put(68,4,'t')   # the rope ledge high over the north floor (Lydia's Rope, from Crystalpeak)
fill(53,9,70,9,'.')
fill(66,41,70,41,'2'); fill(65,42,70,46,'#'); fill(66,42,70,45); put(68,45,'C')   # behind the plate gate: the second key
# the miners' rest: a jump over a gap off the gallery
fill(44,29,46,31); put(47,30,'^'); put(44,29,'C'); put(46,31,'t')
# ── the smelting gallery (T1): down a locked door from the scaffold; the compass; the cracked wall and the caged miner ──
fill(48,47,49,47,'L'); fill(46,48,52,50); fill(20,49,45,58)
put(30,52,'C'); put(40,56,'t'); put(44,50,'k')
for x,y in ((24,51),(36,51),(24,56),(36,56)): put(x,y,'Z')
put(28,55,'p'); put(42,53,'s')
put(19,54,'W'); fill(14,52,18,56); put(16,54,'J')
# the short way: a lever in the smelting gallery opens a stair straight up into the adit
fill(13,49,13,50,'4'); fill(14,49,19,50); put(22,57,'Y')
ramps.append((14,49,19,50,'x',T2,T1))
# ── the deep: a locked door off the cavern floor, the Warden's hall, the stair down to the tomb (T0) ──
fill(60,47,61,47,'L'); fill(54,48,70,58); put(62,53,'m')
for x,y in ((57,51),(67,51),(57,56),(67,56)): put(x,y,'O')
fill(71,50,71,52,'5'); fill(72,50,72,52); put(72,51,'v')
raised += [(63,4,68,8,6.5),(4,47,12,59,T2),(4,30,40,46,T2),(1,36,3,38,T2),(25,24,33,30,T2),(4,18,16,30,T2),(44,29,47,31,T1),
           (48,28,52,47,T1),(46,48,52,50,T1),(20,49,45,58,T1),(14,52,19,56,T1),(13,49,13,50,T2)]
tall += [{'r':[1,17,40,59],'h':9.6},{'r':[41,3,71,47],'h':11.0,'deep':True,'gallery':8.0},{'r':[44,28,47,31],'h':6.8},
         {'r':[13,47,52,59],'h':7.4},{'r':[53,47,73,59],'h':6.6}]
rows=[''.join(r) for r in g]
def tier(x,y):
    for (x0,y0,x1,y1,ax,a,b) in ramps:
        if x0<=x<=x1 and y0<=y<=y1:
            L=(y1-y0+1) if ax=='y' else (x1-x0+1); i=(y-y0) if ax=='y' else (x-x0); return a+(b-a)*((i+0.5)/L)
    for (x0,y0,x1,y1,h) in raised:
        if x0<=x<=x1 and y0<=y<=y1: return h
    return 0.0
SOLID=set('#TOCQltkRXvBAYNFEZJwWInrjUMeioayfx')
def walk(x,y): c=rows[y][x]; return c not in SOLID or c in 'B'
lad=set((x,y) for y in range(H) for x in range(W) if rows[y][x] in 'H|')
def reach(start,jump=0.6,through='L12345G=^'):
    seen={start}; q=collections.deque([start])
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx,ny=x+dx,y+dy
            if not(0<=nx<W and 0<=ny<H) or (nx,ny) in seen: continue
            c=rows[ny][nx]
            if not walk(nx,ny) and c not in through: continue
            if tier(nx,ny)-tier(x,y)>0.42+jump and (x,y) not in lad: continue
            seen.add((nx,ny)); q.append((nx,ny))
    return seen
seen=reach((8,57))
miss=[(c,x,y) for y in range(H) for x in range(W) for c in [rows[y][x]] if c in 'CQNvlPmYtkqWRHJw' and not any((x+a,y+b) in seen for a,b in ((1,0),(-1,0),(0,1),(0,-1)))]
print('beyond the way on foot:',miss,file=sys.stderr)
back=[p for p in list(seen)[::5] if (8,57) not in reach(p)]
print('one-way pockets:',back[:12],file=sys.stderr)
print(json.dumps({'rows':rows,'raised':[{'r':[a,b,c,d],'h':h} for (a,b,c,d,h) in raised],'ramps':[{'r':[a,b,c,d],'axis':ax,'h0':h0,'h1':h1} for (a,b,c,d,ax,h0,h1) in ramps],'tall':tall}))
