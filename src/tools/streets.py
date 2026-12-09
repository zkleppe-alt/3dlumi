#!/usr/bin/env python3
"""V360 — LIVED-IN STREETS.   python3 tools/streets.py   (biomes.py runs it after bailey.py; stable when run again)

The towns get what Stormgate got: strings of bunting across their lanes (house front to house front, or lamp-post to
lamp-post where the fronts don't face), crates, barrels and planters set against the house walls, and a
pair of market stalls in each town square. Every door in each town stays reachable on foot (checked after each piece).
Writes WD.streets = {bunting:[[x0,z0,x1,z1,town]], signs:[[x,z,ry,emblem]]}; drawn by engine/streets.js.
Clutter and stalls go in WD.decor the usual way (tile 5, not walkable). Hellgate and the Homestead are left as they are.
"""
import json, base64, os, sys, math, random
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HEAD=os.path.join(ROOT,'data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_streets')=='V360': print('streets: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw'])); rnd=random.Random(360)
T=lambda x,y: raw[y*W+x]; E=lambda x,y: raw[N+y*W+x]&15; WALK=lambda x,y: (raw[N+y*W+x]>>4)&1
STAIR=10
def put(x,y,t=None,walk=None):
    k=y*W+x
    if t is not None: raw[k]=t
    if walk is not None: raw[N+k]=(raw[N+k]&15)|((1 if walk else 0)<<4)
LANE={6,2,18,12}
B=[b for b in WD['buildings'] if b.get('deck') is None]
occ={}
for b in B:
    for y in range(b['y'],b['y']+b['h']):
        for x in range(b['x'],b['x']+b['w']): occ[(x,y)]=b
def front(b):
    f=(b.get('face') or {}).get('dir','S'); d=b.get('door') or {'x':b['x']+b['w']//2,'y':b['y']+b['h']-1}
    if f=='S': return f,(d['x'],b['y']+b['h'])
    if f=='N': return f,(d['x'],b['y']-1)
    if f=='E': return f,(b['x']+b['w'],d['y'])
    return f,(b['x']-1,d['y'])
deco=set()
for d in WD['decor']:
    if isinstance(d,dict) and 'x' in d:
        for a in range(-1,2+(d.get('w',1)>1)):
            for c in range(-1,2): deco.add((int(d['x'])+a,int(d['y'])+c))
for k in (WD.get('signs') or {}):
    x,y=map(int,k.split(',')); deco.add((x,y))
for v in WD['villagers']:
    for a in range(-1,2):
        for c in range(-1,2): deco.add((v['x']+a,v['y']+c))
for c in WD.get('capital',{}).get('stairs',[]): deco.add((c[2],c[3]))
def passable(a,b):
    if not WALK(*b): return False
    e0,e1=E(*a),E(*b)
    return e0==e1 or (abs(e0-e1)==1 and STAIR in (T(*a),T(*b)))
def reach(start,box):
    seen={start}; q=deque([start])
    while q:
        c=q.popleft()
        for a,b2 in ((1,0),(-1,0),(0,1),(0,-1)):
            n=(c[0]+a,c[1]+b2)
            if box[0]<=n[0]<=box[2] and box[1]<=n[1]<=box[3] and n not in seen and passable(c,n): seen.add(n); q.append(n)
    return seen
SKIP={'Hellgate','Homestead'}
THEME={'Hearthvale':['barrel','crate','planter','planter'],'Ironhold':['crate','barrel','logpile','crate'],'Saltmere':['fishBarrel','crate','barrel','fishBarrel'],
 'Thornwood':['logpile','barrel','planter','crate'],'Dusthaven':['waterjug','crate','waterjug','barrel'],'Crystalpeak':['logpile','crate','barrel','logpile'],
 'Ashfield':['barrel','crate','planter','barrel'],'Shadowmere':['barrel','crate','planter','crate'],'Stormgate':['barrel','crate','planter','barrel']}
def emblem(name):
    n=name.lower()
    if any(k in n for k in ('inn','rest','anchor')): return 'mug'
    if any(k in n for k in ('forge','ember','smith')): return 'anvil'
    if any(k in n for k in ('fish','chandl')): return 'fish'
    if any(k in n for k in ('wood','log')): return 'axe'
    return 'coin'
bunting=[]; signs=[]; tot={'clutter':0,'stalls':0}
for (name,cx,cy) in WD['towns']:
    if name in SKIP: continue
    R=WD['townR'].get(name,26) if name!='Stormgate' else 36
    box=(cx-R-4,cy-R-4,cx+R+4,cy+R+4)
    tb=[b for b in B if abs(b['x']+b['w']/2-cx)<=R and abs(b['y']+b['h']/2-cy)<=R]
    doors=[front(b)[1] for b in tb]
    start=None
    for d in doors:
        if WALK(*d): start=d; break
    if not start: print('streets:',name,'no door to start from'); continue
    base=reach(start,box); need=[d for d in doors if d in base]
    near_door=set((d[0]+a,d[1]+c) for d in doors for a in range(-1,2) for c in range(-1,2))
    # (the shop and inn signboards already swing from their brackets: engine/storefront.js)
    # ── bunting: from a house front straight across the lane to the house opposite ──
    lines=[]; pairs=set()
    for b in sorted(tb,key=lambda b:(b['y'],b['x'])):
      f0,(tx0,ty0)=front(b)
      for f in [f0]+[q for q in 'SNEW' if q!=f0]:
        dx,dy={'S':(0,1),'N':(0,-1),'E':(1,0),'W':(-1,0)}[f]
        if f==f0: tx,ty=tx0,ty0
        else: tx,ty=b['x']+b['w']//2,b['y']+b['h']//2
        done=False
        for off in ((-1.6,1.6) if f==f0 else (0.0,)):
            if f in 'SN': ax,ay=tx+0.5+off,(b['y']+b['h'] if f=='S' else b['y'])
            else: ax,ay=(b['x']+b['w'] if f=='E' else b['x']),ty+0.5+off
            cx0,cy0=int(math.floor(ax+dx*0.5)),int(math.floor(ay+dy*0.5))
            hit=None
            for k in range(0,10):
                c=(cx0+dx*k,cy0+dy*k)
                if c in occ and occ[c] is not b: hit=(occ[c],k); break
                if (not WALK(*c) and T(*c) not in (5,)) or E(*c)!=E(cx0,cy0): break   # one level: never over a wall or up a terrace
            if not hit or hit[1]<3: continue
            o,k=hit
            if o.get('style') in ('keep',) or (min(b['id'],o['id']),max(b['id'],o['id'])) in pairs: continue
            bx,by=(ax+dx*k,ay+dy*k)
            # stop at the facing wall of the other building
            if dx: bx=o['x'] if dx>0 else o['x']+o['w']
            else: by=o['y'] if dy>0 else o['y']+o['h']
            pairs.add((min(b['id'],o['id']),max(b['id'],o['id']))); lines.append([round(ax,2),round(ay,2),round(bx,2),round(by,2),name]); done=True; break
        if done: break
    if len(lines)<4:   # few house fronts face each other here: string it from lamp-post to lamp-post instead
        lamps=[(d['x'],d['y']) for d in WD['decor'] if isinstance(d,dict) and d.get('kind')=='lantern' and abs(d['x']-cx)<=R and abs(d['y']-cy)<=R]
        used_l=set()
        for a_ in lamps:
            for b_ in lamps:
                if len(lines)>=4: break
                if a_>=b_ or a_ in used_l or b_ in used_l: continue
                L=math.hypot(b_[0]-a_[0],b_[1]-a_[1])
                if not 4<=L<=10: continue
                pts=[(int(a_[0]+0.5+(b_[0]-a_[0])*u/10),int(a_[1]+0.5+(b_[1]-a_[1])*u/10)) for u in range(11)]
                if any(p_ in occ for p_ in pts): continue
                lines.append([a_[0]+0.5,a_[1]+0.5,b_[0]+0.5,b_[1]+0.5,name,'post']); used_l.add(a_); used_l.add(b_)
    rnd.shuffle(lines); bunting+=lines[:6]
    # ── clutter against the walls ──
    th=THEME.get(name,['barrel','crate']); put_n=0; placed=[]
    cand=[]
    for b in tb:
        for y in range(b['y']-1,b['y']+b['h']+1):
            for x in range(b['x']-1,b['x']+b['w']+1):
                if (x,y) in occ: continue
                if T(x,y) in LANE and WALK(x,y) and (x,y) in base and (x,y) not in near_door and (x,y) not in deco: cand.append((x,y))
    rnd.shuffle(cand)
    for (x,y) in cand:
        if put_n>=8: break
        if any(abs(x-p[0])+abs(y-p[1])<4 for p in placed): continue
        t0=T(x,y); put(x,y,5,False)
        r2=reach(start,box)
        if not all(d in r2 for d in need): put(x,y,t0,True); continue
        WD['decor'].append({'x':x,'y':y,'kind':th[put_n%len(th)],'w':1}); placed.append((x,y)); deco.add((x,y)); put_n+=1
    tot['clutter']+=put_n
    # ── two market stalls in the square (Stormgate has its own) ──
    if name!='Stormgate':
        lots=[]
        for y in range(cy-int(R*0.6),cy+int(R*0.6)):
            for x in range(cx-int(R*0.6),cx+int(R*0.6)):
                area=[(x+a,y+c) for a in range(-1,3) for c in range(-1,2)]
                if all(c in base and c not in occ and c not in deco and c not in near_door and T(*c) in LANE and E(*c)==E(x,y) for c in area): lots.append((x,y))
        lots.sort(key=lambda p:(p[0]-cx)**2+(p[1]-cy)**2); st=[]
        for (x,y) in lots:
            if len(st)>=2: break
            if any(abs(x-p[0])+abs(y-p[1])<5 for p in st): continue
            t0,t1=T(x,y),T(x+1,y); put(x,y,5,False); put(x+1,y,5,False)
            r2=reach(start,box)
            if not all(d in r2 for d in need): put(x,y,t0,True); put(x+1,y,t1,True); continue
            WD['decor'].append({'x':x,'y':y,'kind':'marketStall','w':2}); st.append((x,y))
            for a in range(-1,3):
                for c in range(-1,2): deco.add((x+a,y+c))
        tot['stalls']+=len(st)
    print('streets: %-12s bunting %d of %d clutter %d buildings %d'%(name,len(lines[:6]),len(lines),put_n,len(tb)))
WD['streets']={'bunting':bunting,'signs':signs}
WD['_streets']='V360'
WD['raw']=base64.b64encode(bytes(raw)).decode()
print('streets: total signs',len(signs),'bunting',len(bunting),tot)
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,ensure_ascii=False,separators=(',',':'))+(';' if semi else '')+src[j:])
