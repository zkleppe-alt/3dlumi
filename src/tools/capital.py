#!/usr/bin/env python3
"""V358 — STORMGATE, A CASTLE CITY.   python3 tools/capital.py   (biomes.py runs it last; stable when run again)

Zak's choices: the full circuit of the walls walkable; great gatehouses; the keep as a real castle on the hill; denser
streets; bustle; the city may grow as needed. On data/built/head.js (the final map), Stormgate only:
  · THE RAMPARTS: the outer curtain (the ring of wall tiles round the city) becomes a wall-walk at elevation WE (5 —
    6.6 over the lower town, 8.2 over the fields), walkable all the way round. Stairs climb to it from the lanes inside
    (WD.capital.stairs), and stone bridges carry it over the two gates and the harbour stair (treetops bridges), so the
    circuit is whole. Towers stand out from it at the corners and along the runs (their ground outside is closed).
  · GATEHOUSES at the west and east gates and over the harbour stair (drawn by engine/capital.js).
  · DENSER STREETS: townhouses on the open lots and lawns inside the walls, each with its own home, kept clear of the
    avenues, stairs, gates and squares; every door, stair and gate still reachable on foot (checked).
  · BUSTLE: townsfolk in the streets and stalls along the market avenue (the bunting is drawn by capital.js).
WD.capital = {ring:[[x,y,ox,oy]...] (the outward side), towers:[[x,y,r]], gates:[[x,y,dir,len]], bunting:[[x0,y0,x1,y1]]}.
"""
import json, base64, os, sys, random, copy
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HEAD=os.path.join(ROOT,'data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_capital')=='V358': print('capital: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x]
E=lambda x,y: raw[N+y*W+x]&15
WALK=lambda x,y: (raw[N+y*W+x]>>4)&1
def put(x,y,t=None,e=None,walk=None):
    k=y*W+x
    if t is not None: raw[k]=t
    m=raw[N+k]; ee=(m&15) if e is None else e; ww=(m>>4)&1 if walk is None else (1 if walk else 0); raw[N+k]=ee|(ww<<4)
XL,XR,YT,YB=458,522,658,708; WE=5; rnd=random.Random(358)
STAIR=10
# ── 1. the ring of the outer wall, and which way is out ──
ring=[]
for x in range(XL,XR+1): ring.append((x,YT,0,-1)); ring.append((x,YB,0,1))
for y in range(YT+1,YB): ring.append((XL,y,-1,0)); ring.append((XR,y,1,0))
gates=[(x,y) for (x,y,_,_) in ring if T(x,y) in (8,STAIR)]   # the gates and the harbour stair stay as they are
walk=[(x,y,ox,oy) for (x,y,ox,oy) in ring if T(x,y)==5]
for (x,y,ox,oy) in walk: put(x,y,6,WE,True)
print('capital: ramparts',len(walk),'tiles; gaps',len(gates))
# the gaps: bridges over the gates and the harbour stair, wall-walk to wall-walk
TT=WD.setdefault('treetops',{'decks':[],'bridges':[],'ladders':[],'rect':[0,0,0,0]}); TT.setdefault('bridges',[])
gx=sorted(set(gates)); spans=[]
def run_of(pts,key):
    out=[]; cur=[]
    for p in sorted(pts,key=key):
        if cur and key(p)!=key(cur[-1])+1: out.append(cur); cur=[]
        cur.append(p)
    if cur: out.append(cur)
    return out
for side,pts,key in (('W',[g for g in gx if g[0]==XL],lambda p:p[1]),('E',[g for g in gx if g[0]==XR],lambda p:p[1]),('S',[g for g in gx if g[1]==YB],lambda p:p[0]),('N',[g for g in gx if g[1]==YT],lambda p:p[0])):
    for r in run_of(pts,key):
        a,b=r[0],r[-1]
        if side in 'WE': A=(a[0]+0.5,a[1]-0.5); B=(b[0]+0.5,b[1]+1.5); d='y'
        else: A=(a[0]-0.5,a[1]+0.5); B=(b[0]+1.5,b[1]+0.5); d='x'
        TT['bridges'].append({'a':list(A),'b':list(B),'w':1.0,'stone':1,'rampart':1}); spans.append([a[0],a[1],side,len(r)])
# ── 2. stairs up from the lanes inside: runs along the inner lane, every ~16 tiles of wall ──
stairs=[]
def lane_ok(x,y,e0):
    return T(x,y)==6 and WALK(x,y) and E(x,y)==e0
def try_stair(wx,wy,ix,iy,ax,ay):
    """wall tile (wx,wy); the lane tile inside it (ix,iy); the run goes along (ax,ay) away from the top."""
    e0=E(ix,iy); n=WE-e0-1                    # stair tiles at e0+1 … WE-1, the last beside the wall
    if n<1: return False
    cells=[(ix-ax*k,iy-ay*k) for k in range(n)]   # cells[0] beside the wall-walk (highest)
    foot=(ix-ax*n,iy-ay*n)
    if not all(lane_ok(x,y,e0) for x,y in cells+[foot]): return False
    # the lane must stay open beside the run (one tile further in)
    px,py=(ix+(ix-wx),iy+(iy-wy))
    if not all(lane_ok(x+(ix-wx),y+(iy-wy),e0) for x,y in cells): return False
    for k,(x,y) in enumerate(cells): put(x,y,STAIR,WE-1-k,True)
    stairs.append([wx,wy,ix,iy,n]); return True
# along the west and east walls (lane at XL+1 / XR-1), runs going down the y axis; along the north and south (lane YT+1 / YB-1), along x
cand=[]
for y in range(YT+4,YB-4,1): cand.append(((XL,y),(XL+1,y),(0,-1))); cand.append(((XR,y),(XR-1,y),(0,-1)))
for x in range(XL+4,XR-4,1): cand.append(((x,YT),(x,YT+1),(-1,0))); cand.append(((x,YB),(x,YB-1),(-1,0)))
last={}
for (w,l,a) in cand:
    side=('W' if w[0]==XL else 'E') if w[0] in (XL,XR) else ('N' if w[1]==YT else 'S')
    pos=w[1] if side in 'WE' else w[0]
    if side in last and abs(pos-last[side])<16: continue
    if T(*w)!=6 or E(*w)!=WE: continue
    if try_stair(w[0],w[1],l[0],l[1],a[0],a[1]): last[side]=pos
print('capital: stairs',len(stairs))
# ── 3. towers: the corners, and along the runs every ~13 tiles, standing out from the wall; their ground closed ──
towers=[]
def close(x,y):
    if 0<=x<W and 0<=y<H and T(x,y) not in (3,20,2): put(x,y,None,None,False)
for (cx,cy) in ((XL,YT),(XR,YT),(XL,YB),(XR,YB)): towers.append([cx+(-0.6 if cx==XL else 1.6),cy+(-0.6 if cy==YT else 1.6),1.5])
for x in range(XL+13,XR-6,13): towers.append([x+0.5,YT-0.5,1.15])
for y in range(YT+12,YB-6,12): towers.append([XL-0.5,y+0.5,1.15]); towers.append([XR+1.5,y+0.5,1.15])
towers=[t for t in towers if not any(abs(t[0]-(g[0]+0.5))<3.2 and abs(t[1]-(g[1]+0.5))<3.2 for g in gates)]
for (tx,ty,r) in towers:
    for yy in range(int(ty-r),int(ty+r)+1):
        for xx in range(int(tx-r),int(tx+r)+1):
            if (xx+0.5-tx)**2+(yy+0.5-ty)**2<r*r and not (XL<=xx<=XR and YT<=yy<=YB): close(xx,yy)
# gatehouse towers outside each gate
GH=[]
for (gx0,gy0,side,n) in spans:
    if side=='W': p=[(XL-1.0,gy0-1.0),(XL-1.0,gy0+n+1.0)]
    elif side=='E': p=[(XR+2.0,gy0-1.0),(XR+2.0,gy0+n+1.0)]
    elif side=='S': p=[(gx0-1.0,YB+2.0),(gx0+n+1.0,YB+2.0)]
    else: p=[(gx0-1.0,YT-1.0),(gx0+n+1.0,YT-1.0)]
    GH.append({'side':side,'x':gx0,'y':gy0,'n':n,'towers':[list(q) for q in p]})
    if side!='S':
        for (tx,ty) in p:
            for yy in range(int(ty-1.2),int(ty+1.2)+1):
                for xx in range(int(tx-1.2),int(tx+1.2)+1):
                    if (xx+0.5-tx)**2+(yy+0.5-ty)**2<1.4 and not (XL<=xx<=XR and YT<=yy<=YB): close(xx,yy)
# ── 4. denser streets: townhouses on the open lots inside the walls ──
B=WD['buildings']; occ={}
for b in B:
    if b.get('deck') is not None: continue
    for y in range(b['y'],b['y']+b['h']):
        for x in range(b['x'],b['x']+b['w']): occ[(x,y)]=b['id']
deco=set()
for d in WD.get('decor',[]):
    if isinstance(d,dict) and 'x' in d:
        for a in range(-1,2):
            for c in range(-1,2): deco.add((int(d['x'])+a,int(d['y'])+c))
for k in (WD.get('signs') or {}):
    x,y=map(int,k.split(',')); deco.add((x,y))
for v in WD['villagers']:
    if XL<=v['x']<=XR and YT<=v['y']<=YB:
        for a in range(-1,2):
            for c in range(-1,2): deco.add((v['x']+a,v['y']+c))
AVE=set()
for x in range(XL,XR+1):
    for y in (YB-15,YB-14): AVE.add((x,y))          # the market avenue, gate to gate
for y in range(YT,YB+1):
    for x in range(484,494): AVE.add((x,y))          # the royal way up the middle, the squares
def door_of(b):
    f=(b.get('face') or {}).get('dir','S'); cx=b['x']+b['w']//2; cy=b['y']+b['h']//2
    return {'S':(cx,b['y']+b['h']),'N':(cx,b['y']-1),'E':(b['x']+b['w'],cy),'W':(b['x']-1,cy)}[f]
def passable(a,b):
    (x0,y0),(x1,y1)=a,b
    if not WALK(x1,y1) or (x1,y1) in occ: return False
    e0,e1=E(x0,y0),E(x1,y1)
    return e0==e1 or (abs(e0-e1)==1 and (T(x0,y0) in (STAIR,) or T(x1,y1) in (STAIR,)))
def reach(start):
    seen={start}; q=deque([start])
    while q:
        c=q.popleft()
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
            n=(c[0]+a,c[1]+b)
            if XL-3<=n[0]<=XR+3 and YT-3<=n[1]<=YB+3 and n not in seen and passable(c,n): seen.add(n); q.append(n)
    return seen
targets=[door_of(b) for b in B if b['id'].startswith('sg_') and b.get('deck') is None]+[(g[0],g[1]) for g in gates]+[(s_[2],s_[3]) for s_ in stairs]
start=(XL+1,YB-15)
base=reach(start); need=[t for t in targets if t in base]
print('capital: reachable targets',len(need),'of',len(targets))
added=0; lots=[]
for y in range(YT+2,YB-2):
    for x in range(XL+2,XR-2):
        for (w,h) in ((6,4),(5,4)):
            cells=[(x+a,y+b) for b in range(h) for a in range(w)]
            ring2=[(x+a,y+b) for b in range(-1,h+1) for a in range(-1,w+1)]
            e0=E(x,y)
            if any(c in occ or c in deco or c in AVE or T(*c) not in (6,18,4,1) or E(*c)!=e0 for c in ring2): continue
            lots.append((x,y,w,h))
rnd.shuffle(lots)
tmpl=WD['interiors']['sg_home2']
for (x,y,w,h) in lots:
    if added>=14: break
    cells=[(x+a,y+b) for b in range(h) for a in range(w)]
    if any(c in occ for c in [(x+a,y+b) for b in range(-1,h+1) for a in range(-1,w+1)]): continue
    # the door on whichever side opens onto a lane
    best=None
    for f,(dx,dy) in (('S',(x+w//2,y+h)),('N',(x+w//2,y-1)),('E',(x+w,y+h//2)),('W',(x-1,y+h//2))):
        if (dx,dy) in base and T(dx,dy)==6: best=(f,dx,dy); break
    if not best: continue
    id_='sg_home%d'%(31+added); b={'id':id_,'name':'A townhouse','style':'house','x':x,'y':y,'w':w,'h':h,'door':{'x':best[1],'y':best[2]}}
    if best[0]!='S': b['face']={'dir':best[0],'tx':best[1],'ty':best[2]}
    for c in cells: occ[c]=id_
    r2=reach(start)
    if not all(t in r2 for t in need) or best[1:] not in [tuple(p) for p in r2]:
        for c in cells: occ.pop(c,None)
        continue
    B.append(b); added+=1
    for c in cells:
        if T(*c) in (18,4,1): put(c[0],c[1],6)
    J=copy.deepcopy(tmpl); J['name']='A Townhouse'; J['npcs']=[]; WD['interiors'][id_]=J
print('capital: townhouses',added)
# ── 5. bustle: stalls along the market avenue, townsfolk about ──
LINES=[['The capital never sleeps, knight — not since the King opened the gates.'],['Mind the carts! Market day every day in Stormgate.'],
 ['I walk the walls at dusk. You can see half the realm from up there.'],['Fresh bread! Still warm from the ovens on Baker’s Row.'],
 ['My grandfather laid stones in that wall. Every one of them straight.'],['The King’s banners are new. Blue and gold — the colours of the sea and the sun.'],
 ['They say the bell in the cathedral was cast from the old kingdom’s swords.'],['Guard duty on the ramparts is cold work, but the view is worth it.'],
 ['The gatehouse portcullis hasn’t been lowered in my lifetime. Pray it never is.'],['Can’t hear yourself think on the avenue at noon.'],
 ['I sell ribbons. Every bride in Luminar wants a ribbon from the capital.'],['We came up from Saltmere for the fair. Never seen so many people.']]
OUT=['merchantD','farmer','peasantF','vill','monk','soldier','merchant','peasant']
spots=[(x,y) for y in range(YT+2,YB-1) for x in range(XL+2,XR-1) if T(x,y)==6 and WALK(x,y) and (x,y) not in occ and (x,y) not in deco and E(x,y)>=1]
rnd.shuffle(spots); used=[]
for (x,y) in spots:
    if len(used)>=14: break
    if any(abs(x-u[0])+abs(y-u[1])<6 for u in used): continue
    used.append((x,y)); WD['villagers'].append({'x':x,'y':y,'outfit':OUT[len(used)%len(OUT)],'lines':LINES[len(used)%len(LINES)]})
stalls=0
for x in range(XL+3,XR-3,3):
  for y in (YB-16,YB-13):
    if T(x,y)==6 and (x,y) not in occ and (x,y) not in deco and (x,y) not in AVE and all((x+a,y+b) not in occ for a in (-1,0,1) for b in (-1,0,1)):
        WD['decor'].append({'kind':'awning' if stalls%3 else 'marketStall','x':x,'y':y,'w':1}); stalls+=1; deco.add((x,y)); occ[(x,y)]='stall'
bunting=[[XL+1,YB-15+0.5,XR,YB-15+0.5],[XL+1,YB-13.5,XR,YB-13.5]]
for y in range(YT+6,YB-18,8): bunting.append([484.5,y,493.5,y])
print('capital: folk',len(used),'stalls',stalls)
WD['capital']={'ring':[list(r) for r in walk],'we':WE,'towers':towers,'gates':GH,'stairs':stairs,'bunting':bunting,'box':[XL,YT,XR,YB]}
WD['_capital']='V358'
WD['raw']=base64.b64encode(bytes(raw)).decode()
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,ensure_ascii=False,separators=(',',':'))+(';' if semi else '')+src[j:])
