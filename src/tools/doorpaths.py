#!/usr/bin/env python3
"""V295 — every door faces its path, and every house has a path to its door.   python3 tools/doorpaths.py
(biomes.py runs it last; it can also be run alone on data/built/head.js, any number of times.)

For each building (not the treehouses, cave houses, Andean houses, stilt houses, the Homestead or Stormgate's keep and
cathedral) the four sides are tried: the tile just outside the middle of each side is its doorstep. From each doorstep
a search over open, level ground finds the nearest tile of the village's lanes (path, cobbles, planks, steps — a run of
at least 12 joined tiles, so another house's lone doorstep doesn't count). The side with the shortest way wins (the
south, where KLK draws its doors, on a tie); it is written as b.face = {dir, tx, ty} (world.js turns the house by it),
and the way from its doorstep to the lane is laid as a footpath (tile 2). A lone doorstep left on a side that is no
longer the door goes back to the ground round it. The menu map's picture is touched up for the tiles that changed.
"""
import json, base64, os, sys, io
from collections import deque, Counter
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js'); src=open(HEAD,encoding='utf-8').read()
i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WALK=lambda x,y: 0<=x<W and 0<=y<H and (raw[N+y*W+x]>>4)&1
E=lambda x,y: raw[N+y*W+x]&15
NET={2,6,9,10,12}            # lanes: path, cobbles, door tiles, steps, planks
PAVE={0,4,18,19,22}          # ground a footpath may be laid on
SKIP={'home_house','home_barn','sg_keep','sg_cathedral'}
# the lanes: joined runs of at least 12 tiles
comp=[0]*N; big=bytearray(N); cid=0
for k in range(N):
    if raw[k] in NET and not comp[k]:
        cid+=1; q=[k]; comp[k]=cid; n=0
        while q:
            c=q.pop(); n+=1; x,y=c%W,c//W
            for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
                X,Y=x+a,y+b
                if 0<=X<W and 0<=Y<H and raw[Y*W+X] in NET and not comp[Y*W+X]: comp[Y*W+X]=cid; q.append(Y*W+X)
        if n>=12:
            q=[k]; big[k]=1
            while q:
                c=q.pop(); x,y=c%W,c//W
                for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+a,y+b
                    if 0<=X<W and 0<=Y<H and comp[Y*W+X]==cid and not big[Y*W+X]: big[Y*W+X]=1; q.append(Y*W+X)
# what stands in the way: buildings, decorations, signs, villagers
blocked=set()
for b in WD['buildings']:
    for yy in range(b['y'],b['y']+b['h']):
        for xx in range(b['x'],b['x']+b['w']): blocked.add((xx,yy))
for d in WD['decor']:
    for a in range(d.get('w',1)):
        for c in range(d.get('h',d.get('w',1))): blocked.add((d['x']+a,d['y']+c))
for kk in WD['signs']: x,y=map(int,kk.split(',')); blocked.add((x,y))
for v in WD['villagers']: blocked.add((int(v['x']),int(v['y'])))
def steps(b):
    x,y,w,h=b['x'],b['y'],b['w'],b['h']; cx,cy=x+w//2,y+h//2
    return [('S',b['door']['x'],y+h),('N',cx,y-1),('E',x+w,cy),('W',x-1,cy)]
def way(sx,sy,e0,lim=34):
    """the shortest way over level, open ground from a doorstep to a lane: the tiles, or None"""
    if not WALK(sx,sy) or (sx,sy) in blocked or E(sx,sy)!=e0 or T(sx,sy) not in NET|PAVE: return None
    if big[sy*W+sx]: return []
    prev={(sx,sy):None}; q=deque([(sx,sy,0)])
    while q:
        x,y,d=q.popleft()
        if d>=lim: continue
        for a,c in ((0,1),(0,-1),(1,0),(-1,0)):
            X,Y=x+a,y+c
            if (X,Y) in prev or not WALK(X,Y) or (X,Y) in blocked or E(X,Y)!=e0: continue
            t=T(X,Y)
            if t not in NET and t not in PAVE: continue
            prev[(X,Y)]=(x,y)
            if big[Y*W+X]:
                out=[]; p=(x,y)
                while p: out.append(p); p=prev[p]
                return out[::-1]
            q.append((X,Y,d+1))
    return None
changed={}; turned=Counter(); laid=0; far=[]
def put(x,y,t): k=y*W+x; changed[(x,y)]=t; raw[k]=t
for b in WD['buildings']:
    if b['id'] in SKIP or any(k in b for k in ('deck','cave','inca','stilts')): b.pop('face',None); continue
    e0=E(b['door']['x'],b['door']['y']); was=(b.get('face') or {}).get('dir','S')
    best=None
    for d,tx,ty in steps(b):
        r=way(tx,ty,e0)
        if r is None: continue
        if best is None or len(r)<len(best[3]) or (len(r)==len(best[3]) and d==was): best=(d,tx,ty,r)
    if best is None: far.append(b['id']); b.pop('face',None); continue
    d,tx,ty,r=best; turned[d]+=1
    if d=='S': b.pop('face',None)
    else: b['face']={'dir':d,'tx':tx,'ty':ty}
    for (x,y) in r:
        if T(x,y) in PAVE: put(x,y,2); laid+=1
    # the old doorstep on the south, if it's now a lone path tile against a wall, goes back to grass
    if d!='S':
        x,y=b['door']['x'],b['y']+b['h']
        if T(x,y)==2 and not big[y*W+x] and (x,y) not in changed:
            ns=Counter(T(x+a,y+c) for a,c in ((1,0),(-1,0),(0,1)) if T(x+a,y+c) in PAVE); put(x,y,ns.most_common(1)[0][0] if ns else 0)
WD['raw']=base64.b64encode(bytes(raw)).decode()
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,separators=(',',':'),ensure_ascii=False)+(';' if semi else '')+src[j:])
# the menu's map: repaint the changed tiles
SP=D('data','systems.json'); SJ=json.load(open(SP,encoding='utf-8'))
if changed and 'MAP' in SJ and SJ['MAP'].get('map','').startswith('data:image/png;base64,'):
    from PIL import Image
    im=Image.open(io.BytesIO(base64.b64decode(SJ['MAP']['map'].split(',',1)[1]))).convert('RGB'); px=im.load()
    for (x,y),t in changed.items():
        if t==2: e=E(x,y); px[x,y]=tuple(min(255,int(v*(1+e*0.05))) for v in (189,154,102))
        else:   # grass again: take the colour of a grassy neighbour
            for a,c in ((1,0),(-1,0),(0,1),(0,-1)):
                if T(x+a,y+c)==t: px[x,y]=px[x+a,y+c]; break
    buf=io.BytesIO(); im.save(buf,'PNG',optimize=True); SJ['MAP']['map']='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
    json.dump(SJ,open(SP,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('doors:',dict(turned),'| footpath tiles laid:',laid,'| no way to a lane:',far)
