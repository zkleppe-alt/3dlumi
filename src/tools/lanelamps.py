#!/usr/bin/env python3
"""V306 — lanterns along the village lanes.   python3 tools/lanelamps.py
(biomes.py runs it after townsigns.py; it also runs alone on data/built/head.js and is stable when re-run.)

In each village (not Stormgate or Hellgate, which have their own street lights, nor the Homestead), lamp-posts ('lantern'
decorations, lit at dusk by DAYNIGHT) are set at the edge of the lanes among the houses: on level open ground beside a road
tile, inside the built-up area (within 5 of a house), at least 7 tiles from any other lantern, 2 from any door step, and never
on a road, by water, or where a house, decoration, sign or villager stands. About one for every two houses. Lanterns this tool
placed are marked (d.lane) and replaced each run.
"""
import json, base64, os, math
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js'); src=open(HEAD,encoding='utf-8').read()
i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
W,H=WD['W'],WD['H']; N=W*H; raw=base64.b64decode(WD['raw'])
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WALK=lambda x,y: 0<=x<W and 0<=y<H and (raw[N+y*W+x]>>4)&1
E=lambda x,y: raw[N+y*W+x]&15
ROAD={2,6,12}; GROUND={0,4,18,19,22}
TOWNS=['Hearthvale','Ironhold','Saltmere','Thornwood','Dusthaven','Crystalpeak','Ashfield','Shadowmere']
towns={t[0]:(t[1],t[2]) for t in WD['towns']}
WD['decor']=[d for d in WD['decor'] if not d.get('lane')]
blocked=set()
for b in WD['buildings']:
    for yy in range(b['y']-1,b['y']+b['h']+1):
        for xx in range(b['x']-1,b['x']+b['w']+1): blocked.add((xx,yy))
for d in WD['decor']:
    for a in range(d.get('w',1)):
        for c in range(d.get('h',d.get('w',1))): blocked.add((d['x']+a,d['y']+c))
for kk in WD['signs']: x,y=map(int,kk.split(',')); blocked.add((x,y))
for v in WD['villagers']: blocked.add((int(v['x']),int(v['y'])))
steps=[]
for b in WD['buildings']:
    f=b.get('face')
    if f: steps.append((f['tx'],f['ty']))
    else: steps.append((b['door']['x'],b['y']+b['h']))
lamps=[(d['x'],d['y']) for d in WD['decor'] if d.get('kind')=='lantern']
added={}
for town in TOWNS:
    if town not in towns: continue
    tx,ty=towns[town]
    hs=[b for b in WD['buildings'] if math.hypot(b['x']+b['w']/2-tx,b['y']+b['h']/2-ty)<44 and 'deck' not in b and min(towns.items(),key=lambda kv:math.hypot(kv[1][0]-b['x'],kv[1][1]-b['y']))[0]==town]
    if not hs: continue
    inside=set()
    for b in hs:
        for yy in range(b['y']-5,b['y']+b['h']+5):
            for xx in range(b['x']-5,b['x']+b['w']+5): inside.add((xx,yy))
    want=max(2,len(hs)//2); n=0
    # candidates nearest the village's middle first, so the lamps gather where the people are
    cand=sorted(inside,key=lambda p:(math.hypot(p[0]-tx,p[1]-ty),p))
    for (x,y) in cand:
        if n>=want: break
        if T(x,y) not in GROUND or not WALK(x,y) or (x,y) in blocked: continue
        if not any(T(x+a,y+c) in ROAD and E(x+a,y+c)==E(x,y) for a,c in ((1,0),(-1,0),(0,1),(0,-1))): continue
        if any(T(x+a,y+c) in (3,20,21) for a in (-1,0,1) for c in (-1,0,1)): continue
        if any(math.hypot(x-lx,y-ly)<7 for lx,ly in lamps): continue
        if any(math.hypot(x-sx,y-sy)<2.2 for sx,sy in steps): continue
        WD['decor'].append({'x':x,'y':y,'kind':'lantern','w':1,'lane':1}); lamps.append((x,y)); blocked.add((x,y)); n+=1
    added[town]=n
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,separators=(',',':'),ensure_ascii=False)+(';' if semi else '')+src[j:])
print('lane lanterns:',added)
