#!/usr/bin/env python3
"""V375 — the West River made a real river.   python3 tools/westriver.py   (stable when run again: WD._westriver)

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
if WD.get('_westriver')=='V375': print('westriver: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WAT={3,20,21,29}

# ── the course (tile coords, north to south) and the reaches ──
COURSE=[(272,57),(269,68),(266,79),(263,88),(259.5,94.5),(259,104),(258.5,114),(257.5,122),(255,130),(251.5,138),(249.5,148),
        (249,160),(249,172),(248.5,184),(250.5,193),(253,201),(255.5,210),(257.5,220),(258.5,232),(257,242),(255,250),(254.5,260),
        (254.5,270),(254.5,282),(255,292),(256,300),(255.5,310),(254.5,322),(254.5,334),(254.5,346),(254.5,358),(255,370),(257,380),
        (259.5,392),(259.5,402),(257,412),(255,422),(254.5,436),(255,448),(257,455),(260,460),(257,468),(255.5,478),(254.5,488),(254.5,492)]
# (y0, y1, kind, half-width incl. the shallows)
REACHES=[(50,70,'mouth',4.0),(70,92,'meadow',4.0),(92,97,'bridge',4.0),(97,126,'earth',3.5),(126,140,'earth',3.0),(140,188,'gorge',3.0),
         (188,240,'earth',3.5),(240,292,'town',1.5),(292,338,'earth',3.5),(338,380,'rapids',3.0),(380,452,'meadow',4.0),(452,466,'pool',4.5),
         (466,484,'meadow',2.5),(484,493,'end',1.5)]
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
X0,X1,Y0,Y1=236,284,50,496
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
for s in WD.get('signs',[]):
    try: keep(int(s['x']),int(s['y']),0)
    except Exception: pass
BRIDGE_ROWS={94:(0,0),95:(0,0)}   # the north road's two rows: a bridge run across the whole river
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
            if w and not inside and not (92<=iy<=97): cross.append((r['a'],r['b'],ix,iy))
            inside=w
        else: inside=False
print('westriver: merchants crossing away from the north bridge:',sorted(set(cross)))
# ── lay the water ──
deep=0; shal=0; bridge=0; kept_road=0; changed=[]
for iy in range(Y0,Y1+1):
    for ix in range(X0,X1+1):
        d=dist[iy-Y0,ix-X0]; h=hw_at(cy[iy-Y0,ix-X0])
        if h<=0 or d>h: continue
        if (ix,iy) in prot: continue
        k=iy*W+ix; t=raw[k]
        if iy in BRIDGE_ROWS and 255<=ix<=264:
            if t!=12: raw[k]=12; raw[N+k]=(1<<4); bridge+=1; changed.append((ix,iy,12))
            continue
        if t==2: kept_road+=1; continue
        if t in (5,6,9,12,14,16): continue
        kind=next((r[2] for r in REACHES if r[0]<=cy[iy-Y0,ix-X0]<r[1]),'')
        if d<=h-1.0 and kind not in ('town','end'):   # (past Dusthaven and at Thornwood it stays a stream you wade)
            if t!=3: raw[k]=3; raw[N+k]=0; deep+=1; changed.append((ix,iy,3))
        else:
            if t not in (3,20): raw[k]=20; raw[N+k]=(1<<4); shal+=1; changed.append((ix,iy,20))
print('westriver: deep',deep,'shallows',shal,'bridge tiles',bridge,'road tiles left dry',kept_road)
# ── the old stream's other strands (its fords, off the new course) dry up into meadow ──
dried=0
for f in WD.get('fords',[]):
    x,y=map(int,f.split(','))
    if not (X0<=x<=X1 and Y0<=y<=Y1) or x>270 or (x,y) in prot: continue
    d=dist[y-Y0,x-X0]; h=hw_at(cy[y-Y0,x-X0])
    if d<=h+0.5: continue
    k=y*W+x
    if raw[k]==20: raw[k]=0; raw[N+k]=(1<<4); dried+=1; changed.append((x,y,0))
# (and any stray shallows left in the gorge and the rapids' banks, which would pull their cliffs down)
for iy in range(Y0,Y1+1):
    for ix in range(X0,min(X1,270)+1):
        d=dist[iy-Y0,ix-X0]; yc=cy[iy-Y0,ix-X0]; h=hw_at(yc)
        kind=next((r[2] for r in REACHES if r[0]-4<=yc<r[1]+4 and r[2] in ('gorge','rapids')),None)
        if not kind or d<=h+0.5 or d>h+22 or (ix,iy) in prot: continue
        k=iy*W+ix
        if raw[k]==20: raw[k]=0; raw[N+k]=(1<<4); dried+=1; changed.append((ix,iy,0))
print('westriver: old strands dried',dried)
# ── what the water covers goes ──
wet=lambda x,y: T(int(x),int(y)) in (3,)
dec0=len(WD['decor'])
def dxy(d): return (d['x'],d['y']) if isinstance(d,dict) else (d[1],d[2])
WD['decor']=[d for d in WD['decor'] if not wet(*dxy(d))]
print('westriver: decorations taken by the water',dec0-len(WD['decor']))
f0=len(WD.get('fords',[])); WD['fords']=[f for f in WD.get('fords',[]) if not wet(*map(int,f.split(',')))]
print('westriver: fords now deep',f0-len(WD['fords']))
# ── what the engine needs ──
WD['westriver']={'course':COURSE,'reaches':[list(r) for r in REACHES],'box':[X0,Y0,X1,Y1],
  'bridge':{'rows':[94,95],'x':[255,264]},
  'rope':{'a':[243.4,164.0],'b':[254.4,164.0]},'log':{'a':[249.2,361.0],'b':[259.4,361.0]},
  'falls':[{'at':[249.2,156.0],'side':-1,'kind':'side'},{'at':[248.6,176.0],'kind':'ledge'},{'at':[254.5,352.0],'kind':'ledge'}]}
WD['_westriver']='V375'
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
        print('westriver: map repainted',len(changed))
