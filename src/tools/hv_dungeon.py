# V324: Hearthvale's catacombs as ONE explorable level (tiers, ramps, ladders, ivy, drops); the General's tomb stays apart.
# python3 tools/hv_dungeon.py -> JSON {rows, raised, tall, ...} (prints what can't be reached on foot to stderr)
import json, sys, collections
W,H=72,60
g=[['#']*W for _ in range(H)]
def fill(x0,y0,x1,y1,c='.'):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): g[y][x]=c
def put(x,y,c): g[y][x]=c
T2,T1,T0=4.8,2.4,0.0
raised=[]; ramps=[]; tall=[]
# ── the entry crypt (T2): from the churchyard stair; a balcony over the great hall ──
fill(26,46,44,56); put(35,57,'S')
for x in (29,41):
    for y in (48,53): put(x,y,'O')
for x,y in ((26,46),(44,46),(26,56),(44,56)): put(x,y,'T')
put(31,55,'t'); put(39,55,'k')
fill(30,43,40,45)                                   # the balcony
# ── the great hall of the shepherds (T1), the hub ──
fill(12,18,58,42)
for x in range(18,56,6):
    for y in (21,39): put(x,y,'O')
for x,y in ((16,20),(16,40),(54,40),(22,26),(48,35),(22,35)): put(x,y,'T')
put(20,30,'p'); put(50,24,'c'); put(46,38,'p'); put(26,22,'s')
fill(29,26,41,34)                                   # the sunken bone-court (T0)
for x,y in ((29,26),(41,26),(29,34),(41,34)): put(x,y,'O')
put(35,30,'C'); put(31,30,'t'); put(35,26,'H')
fill(44,28,47,31); put(46,29,'C'); put(44,31,'t')   # the shepherds' dais: a step too high to walk — jump it
fill(12,19,14,33)                                   # west gallery (T2): north of the lamp-crypt arch
put(15,32,'|')
fill(5,20,11,25); put(6,21,'C'); put(9,21,'t'); put(5,25,'T')   # the hidden alcove beyond it
fill(56,19,58,27); put(55,24,'|'); put(58,19,'C')  # east gallery (T2): the map
put(35,42,'H')                                      # back up to the balcony
# ── west wing: the lamp-lit crypts (T1) ──
fill(2,30,10,44); fill(11,36,11,38,',')
for x,y in ((4,32),(9,38),(4,43)): put(x,y,'l')
put(2,30,'T'); put(10,30,'T'); put(10,44,'T'); put(7,34,'b')
fill(5,45,7,45,'3'); fill(2,46,10,47); put(6,47,'C')
put(6,48,'W'); fill(3,49,9,52); put(4,50,'C'); put(8,50,'t'); put(6,52,'T')   # behind cracked stone: a vault (the Smith's Hammer)
# ── east wing: the plates (T1) ──
fill(61,26,70,40); fill(59,30,60,32,',')
put(67,28,'P'); put(63,29,'B'); put(63,37,'B'); put(68,37,'P'); put(70,26,'T'); put(70,40,'T'); put(66,33,'c')
fill(64,41,66,41,'2'); fill(61,42,69,44); put(65,44,'C')
# ── the nave approach (T1): the great door, the nave stair ──
fill(16,6,30,16); put(23,7,'N'); fill(22,17,23,17,'G')
for x,y in ((18,9),(28,9),(18,14),(28,14)): put(x,y,'O')
put(16,6,'T'); put(30,6,'T'); put(25,15,'t')
# ── the north-east: the chasm of rings and the great chest (T1), behind a locked door ──
fill(36,4,56,16); fill(40,17,41,17,'L')
fill(44,4,48,16,'X'); put(49,8,'R'); put(43,12,'R')
put(53,6,'Q'); put(56,4,'T'); put(56,16,'T'); put(54,13,'Y'); put(38,7,'t')
fill(54,17,55,17,'5')                               # the lever's gate: the island straight back into the hall
fill(36,1,40,3); put(38,4,'q'); put(37,1,'C'); put(39,1,'t')   # the rope ledge (Lydia's Rope)
# ── the descent: a locked door, a long stair down into the deep (T1 -> T0) ──
fill(50,43,53,43,'L'); fill(50,44,53,49)
ramps.append((50,44,53,49,'y',T1,T0))
fill(47,50,70,58)                                   # the deep cavern of the bridge (T0)
fill(58,50,62,58,'X'); fill(58,53,62,55,'=')
put(47,50,'T'); put(57,50,'T'); put(50,56,'s'); put(55,52,'p'); put(48,51,'v')
fill(47,55,47,58,'#'); fill(48,55,52,55,'#'); fill(50,55,50,55,','); fill(48,56,52,58); put(49,57,'C'); put(52,57,'t')   # the dark corner (Deborah's Lantern)
fill(63,50,70,58); put(66,54,'m'); put(70,50,'T'); put(70,58,'T')   # the Warden's hall
fill(66,49,68,49,'1'); fill(65,46,69,48); put(67,46,'v')
raised += [(36,1,40,3,6.4),(26,43,44,57,T2),(12,19,14,33,T2),(5,20,11,25,T2),(56,19,58,27,T2),(44,28,47,31,T1+0.9),
           (29,26,41,34,T0),(12,18,58,42,T1),(2,30,11,52,T1),(59,26,70,44,T1),(16,6,30,17,T1),(36,4,56,17,T1),(50,43,53,43,T1)]
tall += [{'r':[26,43,44,57],'h':9.2},{'r':[2,17,70,45],'h':9.6,'gallery':7.0},{'r':[16,4,30,17],'h':7.0},{'r':[36,0,56,17],'h':10.2},
         {'r':[50,44,53,49],'h':7.4},{'r':[47,49,70,58],'h':8.5,'deep':True}]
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
def reach(start,jump=0.0,through='L12345G='):
    seen={start}; q=collections.deque([start])
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx,ny=x+dx,y+dy
            if not(0<=nx<W and 0<=ny<H) or (nx,ny) in seen: continue
            c=rows[ny][nx]
            if not walk(nx,ny) and c not in through: continue
            if c in 'WX': continue
            if tier(nx,ny)-tier(x,y)>0.42+jump and (x,y) not in lad: continue
            seen.add((nx,ny)); q.append((nx,ny))
    return seen
seen=reach((35,56),jump=0.6)
miss=[(c,x,y) for y in range(H) for x in range(W) for c in [rows[y][x]] if c in 'CQNvlPmYtkqWRH|' and not any((x+a,y+b) in seen for a,b in ((1,0),(-1,0),(0,1),(0,-1)))]
print('beyond the way on foot (expected: the ring island, the rope ledge, the hammer vault):',miss,file=sys.stderr)
# no way back up? every reachable tile must reach the entrance again
back=[p for p in list(seen)[::7] if (35,56) not in reach(p,jump=0.6)]
print('one-way pockets (sample):',back[:8],file=sys.stderr)
out={'rows':rows,'raised':[{'r':[a,b,c,d],'h':h} for (a,b,c,d,h) in raised],'ramps':[{'r':[a,b,c,d],'axis':ax,'h0':h0,'h1':h1} for (a,b,c,d,ax,h0,h1) in ramps],'tall':tall}
print(json.dumps(out))
