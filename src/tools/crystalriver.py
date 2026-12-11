#!/usr/bin/env python3
"""V376 — the Crystal River made a real river.   python3 tools/crystalriver.py   (stable when run again: WD._crystalriver)
(Made from tools/westriver.py, V375 — see there; the notes below are the West River's, kept for the method.)


Zak's choices: the West River (from the north coast down past Dusthaven to Thornwood) wide and deep enough that it must
be crossed — by great bridges where the roads cross, or across its gorges (a rope bridge, a fallen log); you can still
swim it, slowly, the current dragging you downstream. Its banks change as it goes: gentle meadow banks with willows at
the estuary and in the lower reach, steep earth banks, a gorge of rock cliffs with rapids and a fall, a rocky reach of
rapids, and a quiet stretch past Dusthaven (the town's edge is left as it was).

What this does to the realm's data (WORLD_DATA in data/built/head.js):
  · lays the river along one course (COURSE, through the old stream's bed): deep water (3, not walkable — swum) down the
    middle, a strip of shallows (20) at each bank; width by reach (REACHES) — never so wide that the middle is out of
    swimming reach (the deep is at most 6 across, three tiles from the shallows)
  · the north road's crossing (rows 94–95) becomes a long bridge run (tile 12): world.js builds it as a great bridge of
    arches on piers; any merchants' route (ROAD_DATA) that crossed the old stream elsewhere gets a crossing of its own
  · leaves alone: buildings (and two tiles round), roads (except at the bridges), the catacomb mouths, the piers
  · the decorations, fords and trees that the water now covers are taken away
  · WD.westriver: the course, the reaches and the crossings, for engine/westriver.js (banks, gorge, rapids, falls,
    rope bridge, log, willows, the current)
  · repaints the menu's map
"""
import json, base64, os, sys, io, math
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js')
def load(p):
    src=open(p,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';')
    return src,i,j,semi,json.loads(s[:-1] if semi else s)
src,i0,j0,semi,WD=load(HEAD)
if WD.get('_crystalriver')=='V376': print('crystalriver: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WAT={3,20,21,29}

# ── the course (tile coords, north to south) and the reaches ──
COURSE=[(502,306),(502,314),(505,320),(507.5,330),(506,340),(503.5,348),(502.5,358),(502,372),(501.5,384),(502,396),(503.5,404),(505,416),(507,426),
        (509,432),(511,440),(513.5,446),(516,452),(517,458),(516.5,464),(515,472),(513.5,480),(513.5,488),(514,496),(515.5,502),(517,510),(517.5,516),
        (519.5,522),(522,528),(524,536),(527,544),(529.5,552),(532,560),(534.5,568),(536,576),(537,586),(536.8,596),(535,604),(533,612),(531,620),
        (528.5,628),(526.5,636),(525.5,644),(527.5,650),(529.5,658),(531.5,664),(534,672),(536.5,680),(538.5,686),(540,692),(540.5,699)]
# (y0, y1, kind, half-width incl. the shallows) — 'pinch' (the stepping-stones and the Tide Bell ford) and 'source' are left as they are
REACHES=[(300,314,'source',1.5),(314,402,'ravine',3.0),(402,448,'basalt',3.5),(448,466,'pinch',1.5),(466,504,'basalt',3.5),(504,522,'pinch',1.5),
         (522,576,'basalt',3.5),(576,684,'meadow',4.0),(684,701,'mouth',4.0)]
def hw_at(y):
    # the half-width, eased over 6 tiles between reaches
    for k,(a,b,kind,h) in enumerate(REACHES):
        if a<=y<b:
            if k>0 and y<a+3: return h+(REACHES[k-1][3]-h)*(1-(y-a+3)/6)
            if k<len(REACHES)-1 and y>b-3: return h+(REACHES[k+1][3]-h)*((y-b+3)/6)
            return h
    return 0
# densify the course
P=[];
for (ax,ay),(bx,by) in zip(COURSE,COURSE[1:]):
    n=max(1,int(math.hypot(bx-ax,by-ay)/0.25))
    for i in range(n): u=i/n; P.append((ax+(bx-ax)*u,ay+(by-ay)*u))
P.append(COURSE[-1]); P=np.array(P)
X0,X1,Y0,Y1=486,560,300,700
xs=np.arange(X0,X1+1)+0.5; ys=np.arange(Y0,Y1+1)+0.5
GX,GY=np.meshgrid(xs,ys)
dist=np.full(GX.shape,1e9); cy=np.zeros(GX.shape)
for k in range(0,len(P),1):
    d=np.hypot(GX-P[k,0],GY-P[k,1]); m=d<dist; dist[m]=d[m]; cy[m]=P[k,1]
# ── what is left alone ──
prot=set()
def keep(x,y,r=1):
    for b in range(-r,r+1):
        for a in range(-r,r+1): prot.add((x+a,y+b))
for b in WD.get('buildings',[]):
    for y in range(b['y']-2,b['y']+b['h']+2):
        for x in range(b['x']-2,b['x']+b['w']+2): prot.add((x,y))
for c in WD.get('cata',{}).values(): keep(int(c['x']),int(c['y']),4)
for p in WD.get('piers',[]):
    for y in range(p[1]-1,p[3]+2):
        for x in range(p[0]-1,p[2]+2): prot.add((x,y))
RV=WD.get('rivers',{})
for k_ in ('stones','bellFord'):
    for t_ in RV.get(k_,[]) or []:
        x_,y_=map(int,t_.split(',')); keep(x_,y_,2)
for s in WD.get('signs',[]):
    try: keep(int(s['x']),int(s['y']),0)
    except Exception: pass
BRIDGE_ROWS={693:(0,0),694:(0,0)}   # Stormgate's east road: a bridge run across the whole mouth
# ── the merchants' routes: where does one cross the new river away from the north road? ──
rd=open(D('engine','roads_data.js'),encoding='utf-8').read(); rj=json.loads(rd[rd.index('{'):rd.rindex('}')+1])
cross=[]
for r in rj['routes']:
    pts=r['p']; inside=False
    for (x,y) in pts:
        ix,iy=int(x),int(y)
        if X0<=ix<=X1 and Y0<=iy<=Y1:
            d=dist[iy-Y0,ix-X0]; h=hw_at(cy[iy-Y0,ix-X0])
            w=d<=h-0.2
            if w and not inside and not (690<=iy<=697): cross.append((r['a'],r['b'],ix,iy))
            inside=w
        else: inside=False
print('crystalriver: merchants crossing away from the Stormgate bridge:',sorted(set(cross)))
# ── lay the water ──
deep=0; shal=0; bridge=0; kept_road=0; changed=[]
for iy in range(Y0,Y1+1):
    for ix in range(X0,X1+1):
        d=dist[iy-Y0,ix-X0]; h=hw_at(cy[iy-Y0,ix-X0])
        if h<=0 or d>h: continue
        if (ix,iy) in prot: continue
        k=iy*W+ix; t=raw[k]
        if iy in BRIDGE_ROWS and 535<=ix<=546:
            if t!=12: raw[k]=12; raw[N+k]=(1<<4); bridge+=1; changed.append((ix,iy,12))
            continue
        if t==2: kept_road+=1; continue
        if t in (5,6,9,12,14,16): continue
        kind=next((r[2] for r in REACHES if r[0]<=cy[iy-Y0,ix-X0]<r[1]),'')
        if kind in ('pinch','source'): continue   # (the stepping-stones, the Tide Bell ford and the spring as they were)
        if d<=h-1.0:
            if t!=3: raw[k]=3; raw[N+k]=0; deep+=1; changed.append((ix,iy,3))
        else:
            if t not in (3,20): raw[k]=20; raw[N+k]=(1<<4); shal+=1; changed.append((ix,iy,20))
print('crystalriver: deep',deep,'shallows',shal,'bridge tiles',bridge,'road tiles left dry',kept_road)
dried=0
# (stray shallows on the ravine's banks would pull its cliffs down: they dry into meadow)
for iy in range(Y0,Y1+1):
    for ix in range(X0,X1+1):
        d=dist[iy-Y0,ix-X0]; yc=cy[iy-Y0,ix-X0]; h=hw_at(yc)
        if not any(r[0]-4<=yc<r[1]+4 and r[2]=='ravine' for r in REACHES) or d<=h+0.5 or d>h+16 or (ix,iy) in prot: continue
        k=iy*W+ix
        if raw[k]==20: raw[k]=0; raw[N+k]=(1<<4); dried+=1; changed.append((ix,iy,0))
print('crystalriver: stray shallows dried',dried)

# ── the rope bridge's and the fallen pine's ends: the wood cleared back ──
ENDS=[(496.3,372),(507.7,372),(527.5,564),(539.5,564)]
for (ex,ey) in ENDS:
    for y in range(int(ey)-3,int(ey)+4):
        for x in range(int(ex)-3,int(ex)+4):
            k=y*W+x
            if math.hypot(x+0.5-ex,y+0.5-ey)<=3 and raw[k] in (1,33): raw[k]=0; raw[N+k]=(1<<4)|(raw[N+k]&15); changed.append((x,y,0))
# ── what the water covers goes ──
wet=lambda x,y: T(int(x),int(y)) in (3,)
dec0=len(WD['decor'])
def dxy(d): return (d['x'],d['y']) if isinstance(d,dict) else (d[1],d[2])
WD['decor']=[d for d in WD['decor'] if not wet(*dxy(d))]
print('crystalriver: decorations taken by the water',dec0-len(WD['decor']))
f0=len(WD.get('fords',[])); WD['fords']=[f for f in WD.get('fords',[]) if not wet(*map(int,f.split(',')))]
print('crystalriver: fords now deep',f0-len(WD['fords']))
# ── what the engine needs ──
WD['crystalriver']={'course':COURSE,'reaches':[list(r) for r in REACHES],'box':[X0,Y0,X1,Y1],
  'bridge':{'rows':[693,694],'x':[535,546]},
  'rope':{'a':[496.3,372.0],'b':[507.7,372.0]},'log':{'a':[527.5,564.0],'b':[539.5,564.0]},
  'falls':[{'at':[506.5,352.0],'side':1,'kind':'side'},{'at':[507.2,330.0],'kind':'ledge'},{'at':[501.6,388.0],'kind':'ledge'}]}
WD['_crystalriver']='V376'
WD['raw']=base64.b64encode(bytes(raw)).decode()
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i0]+out+(';' if semi else '')+src[j0:])
# ── the menu's map ──
SP=D('data','systems.json'); SJ=json.load(open(SP,encoding='utf-8'))
if 'MAP' in SJ and SJ['MAP'].get('map','').startswith('data:image/png;base64,'):
    from PIL import Image
    im=Image.open(io.BytesIO(base64.b64decode(SJ['MAP']['map'].split(',',1)[1]))).convert('RGB'); px=im.load()
    if im.size==(W,H):
        # the colours the map already uses for shallows and bridges, from a tile of each
        def sample(tt):
            for k in range(N):
                if raw[k]==tt and (k%W,k//W) not in [(c[0],c[1]) for c in changed[:1]]: return px[k%W,k//W]
        cs={3:(47,111,156),20:sample(20) or (90,150,200),12:sample(12) or (140,100,60),0:sample(0) or (110,170,80)}
        for (x,y,t) in changed: px[x,y]=cs[t]
        buf=io.BytesIO(); im.save(buf,'PNG',optimize=True); SJ['MAP']['map']='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        json.dump(SJ,open(SP,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        print('crystalriver: map repainted',len(changed))
