#!/usr/bin/env python3
"""V356 — the small houses widened, so a two-storey house isn't a narrow tower.   python3 tools/widen.py
(biomes.py runs it after doorpaths.py; it can also be run alone on data/built/head.js, and is stable when run again.)

At true scale (V355) a 4x3-tile house is 4.9 x 3.6 m — too narrow for two storeys. Each house, cottage and shop whose
footprint is under 18 tiles grows where there is room, keeping its door exactly where it is:
  · deeper by one tile at the back (away from the door), and/or
  · wider by one tile on each side along its front (so the door stays in the middle).
A tile may be taken only if it is open, level ground at the house's own height — not a lane, path, step, plank, water,
not another building or within a tile of one, not a decoration, sign, villager or anything the data names there — and
the doorstep stays clear. Houses that cannot grow stay as they were (village3.js gives them one storey).
WD._widen marks it done.
"""
import json, base64, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js'); src=open(HEAD,encoding='utf-8').read()
i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_widen')=='V356': print('widen: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WALK=lambda x,y: 0<=x<W and 0<=y<H and (raw[N+y*W+x]>>4)&1
E=lambda x,y: raw[N+y*W+x]&15
GROUND={0,4,18,19,22,1,5,7,8,11,13,14,15,17,23}   # grass, flowers, sand, dirt and the like (never lanes, water, walls)
NOT={2,3,6,9,10,12,16,20,21,24,25,26,27,28,29,30,31,32}
SKIP={'home_house','home_barn','sg_keep','sg_cathedral','ih_forge','sm_market'}
# everything the data names at a tile: decorations, signs, villagers, cata, fishing spots…
taken=set()
def mark(x,y,r=0):
    for b in range(-r,r+1):
        for a in range(-r,r+1): taken.add((int(x)+a,int(y)+b))
for d in WD.get('decor',[]):
    if isinstance(d,dict) and 'x' in d: mark(d['x'],d['y'])
    elif isinstance(d,list) and len(d)>=3 and isinstance(d[1],(int,float)): mark(d[1],d[2])
for k in list((WD.get('signs') or {}).keys()):
    try: x,y=map(int,k.split(',')); mark(x,y,1)
    except: pass
for v in WD.get('villagers',[]):
    if isinstance(v,dict) and 'x' in v: mark(v['x'],v['y'],1)
for c in (WD.get('cata') or {}).values(): mark(c['x'],c['y'],3)
occ={}
for b in WD['buildings']:
    if b.get('deck') is not None: continue
    for y in range(b['y'],b['y']+b['h']):
        for x in range(b['x'],b['x']+b['w']): occ[(x,y)]=b['id']
def free(x,y,b,e):
    if (x,y) in taken or not WALK(x,y) or T(x,y) in NOT or E(x,y)!=e: return False
    for bb in range(-1,2):
        for aa in range(-1,2):
            o=occ.get((x+aa,y+bb))
            if o and o!=b['id']: return False
    return True
grown=0; same=0
for b in WD['buildings']:
    if b['id'] in SKIP or b.get('deck') is not None or b.get('cave') or b.get('inca') or b.get('stilts') or b['style'] not in ('house','cottage','shop'): continue
    if b['w']*b['h']>=18: continue
    e=E(b['x'],b['y']); f=(b.get('face') or {}).get('dir','S'); g0=(b['x'],b['y'],b['w'],b['h'])
    def take(cells):
        return all(free(x,y,b,e) for x,y in cells)
    # 1) deeper at the back
    if f=='S': back=[(x,b['y']-1) for x in range(b['x'],b['x']+b['w'])]
    elif f=='N': back=[(x,b['y']+b['h']) for x in range(b['x'],b['x']+b['w'])]
    elif f=='E': back=[(b['x']-1,y) for y in range(b['y'],b['y']+b['h'])]
    else: back=[(b['x']+b['w'],y) for y in range(b['y'],b['y']+b['h'])]
    if take(back):
        for c in back: occ[c]=b['id']
        if f=='S': b['y']-=1; b['h']+=1
        elif f=='N': b['h']+=1
        elif f=='E': b['x']-=1; b['w']+=1
        else: b['w']+=1
    # 2) wider on both sides along the front
    if b['w']*b['h']<18:
        if f in ('S','N'): sides=[(b['x']-1,y) for y in range(b['y'],b['y']+b['h'])]+[(b['x']+b['w'],y) for y in range(b['y'],b['y']+b['h'])]
        else: sides=[(x,b['y']-1) for x in range(b['x'],b['x']+b['w'])]+[(x,b['y']+b['h']) for x in range(b['x'],b['x']+b['w'])]
        if take(sides):
            for c in sides: occ[c]=b['id']
            if f in ('S','N'): b['x']-=1; b['w']+=2
            else: b['y']-=1; b['h']+=2
    if (b['x'],b['y'],b['w'],b['h'])!=g0:
        grown+=1; print('widen:',b['id'],g0[2:],'->',(b['w'],b['h']),f)
    else: same+=1
WD['_widen']='V356'
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i]+out+(';' if semi else '')+src[j:])
print('widen: grew',grown,'kept',same)
