#!/usr/bin/env python3
"""V303 — each village's name-board at the roadside where you come in.   python3 tools/townsigns.py
(biomes.py runs it after doorpaths.py; it also runs alone on data/built/head.js and is stable when re-run.)

The villages have no walls, so the sign stands where a road leaves the houses behind: the built-up area is every tile within
5 of a house of that village; a road (path, cobbles, planks) that crosses its edge and runs on outward at least 14 tiles is a
way in. One sign to each way in (crossings within 8 tiles of each other are one way), at most three to a village, the longest
roads first: two tiles out along the road from the edge, a step to one side of it on level open ground, its board turned to
face along the road (both faces are lettered). The village's old single board (wherever it stood) is taken up. The signs and
the way each faces are kept in WORLD_DATA.signs (the words) and WORLD_DATA.signAng (the turn), which world.js reads.
"""
import json, base64, os, math
from collections import deque, Counter
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js'); src=open(HEAD,encoding='utf-8').read()
i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WALK=lambda x,y: 0<=x<W and 0<=y<H and (raw[N+y*W+x]>>4)&1
E=lambda x,y: raw[N+y*W+x]&15
import sys
DBG='-v' in sys.argv
ROAD={2,6,9,10,12}; GROUND={0,4,18,19,22}
TOWNS={'Hearthvale':'HEARTHVALE','Ironhold':'IRONHOLD','Saltmere':'SALTMERE','Thornwood':'THORNWOOD','Dusthaven':'DUSTHAVEN','Ashfield':'ASHFIELD','Shadowmere':'SHADOWMERE'}
towns={t[0]:(t[1],t[2]) for t in WD['towns']}
WD.setdefault('signAng',{})
# the old boards: keep their words, take them up
words={}
for k,v in list(WD['signs'].items()):
    title=v.split('\n')[0].strip()
    if title in TOWNS.values():
        words[title]=v
        if True:                         # the old board (or one this tool placed before): its tile back to ground
            x,y=map(int,k.split(',')); ns=Counter(T(x+a,y+c) for a,c in ((1,0),(-1,0),(0,1),(0,-1)) if T(x+a,y+c) in GROUND)
            raw[y*W+x]=ns.most_common(1)[0][0] if ns else 0; raw[N+y*W+x]=(raw[N+y*W+x]&15)|16
        del WD['signs'][k]; WD['signAng'].pop(k,None)
blocked=set()
for b in WD['buildings']:
    for yy in range(b['y']-1,b['y']+b['h']+1):
        for xx in range(b['x']-1,b['x']+b['w']+1): blocked.add((xx,yy))
for d in WD['decor']:
    for a in range(d.get('w',1)):
        for c in range(d.get('h',d.get('w',1))): blocked.add((d['x']+a,d['y']+c))
for kk in WD['signs']: x,y=map(int,kk.split(',')); blocked.add((x,y))
for v in WD['villagers']: blocked.add((int(v['x']),int(v['y'])))
# the realm's road network: road tiles joined to at least 300 others (not a lane in a garden, not a doorstep)
BIG=bytearray(N); seenC=bytearray(N)
for k0 in range(N):
    if seenC[k0] or raw[k0] not in ROAD: continue
    comp=[k0]; seenC[k0]=1; h=0
    while h<len(comp):
        c0=comp[h]; h+=1; x,y=c0%W,c0//W
        for a,c in ((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+a,y+c
            if 0<=X<W and 0<=Y<H and not seenC[Y*W+X] and raw[Y*W+X] in ROAD: seenC[Y*W+X]=1; comp.append(Y*W+X)
    if len(comp)>=300:
        for c0 in comp: BIG[c0]=1
out=[]
for town,title in TOWNS.items():
    if title not in words or town not in towns: continue
    tx,ty=towns[town]
    hs=[b for b in WD['buildings'] if math.hypot(b['x']+b['w']/2-tx,b['y']+b['h']/2-ty)<44 and min(towns.items(),key=lambda kv:math.hypot(kv[1][0]-b['x'],kv[1][1]-b['y']))[0]==town]
    if not hs: continue
    R=5; inside=set(); rT=max(math.hypot(b['x']+b['w']/2-tx,b['y']+b['h']/2-ty) for b in hs)
    for b in hs:
        for yy in range(b['y']-R,b['y']+b['h']+R):
            for xx in range(b['x']-R,b['x']+b['w']+R): inside.add((xx,yy))
    # the ways out: a search along the roads from the village's middle; every road tile well out past the houses is traced back
    # in, and where its road first enters the houses' ground is a way in (the tile just outside it, and which way it runs)
    st=min(((x,y) for x in range(tx-16,tx+17) for y in range(ty-16,ty+17) if T(x,y) in ROAD and WALK(x,y) and BIG[y*W+x]),key=lambda p:math.hypot(p[0]-tx,p[1]-ty),default=None)
    if not st: continue
    lim=rT+26; par={st:None}; q=deque([st])
    while q:
        px,py=q.popleft()
        for e,f in ((1,0),(-1,0),(0,1),(0,-1)):
            QX,QY=px+e,py+f
            if (QX,QY) in par or T(QX,QY) not in ROAD or math.hypot(QX-tx,QY-ty)>lim: continue
            par[(QX,QY)]=(px,py); q.append((QX,QY))
    hits=Counter(); dirn={}
    for p0 in par:
        if math.hypot(p0[0]-tx,p0[1]-ty)<rT+12: continue
        cur=p0; prev=None
        while cur and cur not in inside: prev=cur; cur=par[cur]
        if not cur or not prev: continue
        hits[prev]+=1; dirn[prev]=(prev[0]-cur[0],prev[1]-cur[1])
    cross=[(n,X,Y,dirn[(X,Y)][0],dirn[(X,Y)][1]) for (X,Y),n in hits.items() if math.hypot(X-tx,Y-ty)>=max(8,rT*0.33)]
    if DBG: print(town,'rT',round(rT),'ways',sorted(cross,reverse=True)[:6])
    cross.sort(key=lambda t:-t[0]); ways=[]
    for far,X,Y,a,c in cross:
        if any(math.hypot(X-w[1],Y-w[2])<8 for w in ways): continue
        ways.append((far,X,Y,a,c))
        if len(ways)>=3: break
    for far,X,Y,a,c in ways:
        # out along the road a tile or more from the edge, then a step to the side onto level open ground
        cx,cy=X,Y; spot=None
        for step in range(0,5):
            if step:
                nxt=[(cx+e,cy+f) for e,f in ((a,c),(c,a),(-c,-a)) if T(cx+e,cy+f) in ROAD and (cx+e,cy+f) not in inside]
                if not nxt: break
                cx,cy=nxt[0]
            if step<1: continue
            e0=E(cx,cy)
            for dist in (2,1,3):
                for sd in (1,-1):
                    sx,sy=(cx+sd*dist,cy) if a==0 else (cx,cy+sd*dist)
                    if T(sx,sy) in GROUND and WALK(sx,sy) and E(sx,sy)==e0 and (sx,sy) not in blocked and all(T(sx+u,sy+v) not in (3,20,21) for u in (-1,0,1) for v in (-1,0,1)):
                        spot=(sx,sy); break
                if spot: break
            if spot: break
        if not spot: continue
        sx,sy=spot; ang=math.atan2(a,c)   # the board turned to face along the road, out
        raw[sy*W+sx]=16; raw[N+sy*W+sx]=raw[N+sy*W+sx]&15   # a sign tile (not walked through)
        k=f"{sx},{sy}"; WD['signs'][k]=words[title]; WD['signAng'][k]=round(ang,4); blocked.add((sx,sy)); out.append((town,k,far))
WD['raw']=base64.b64encode(bytes(raw)).decode()
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,separators=(',',':'),ensure_ascii=False)+(';' if semi else '')+src[j:])
from collections import defaultdict
by=defaultdict(list)
for t,k,f in out: by[t].append(k)
print('town signs:',dict(by))
print('no way in found:',[t for t in TOWNS if t not in by])
