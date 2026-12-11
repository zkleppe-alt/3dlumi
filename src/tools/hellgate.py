#!/usr/bin/env python3
"""V382 — Hellgate's walls made real fortress walls.   python3 tools/hellgate.py   (safe to run again: WD._hellgate)

The seven circles stay where they are; engine/hellgate.js now draws each circle's wall as one smooth curtain of masonry
(battered foot, string course, crenellated parapet, a kerb on the inner side, gate towers) over the stepped tiles. For that,
in WORLD_DATA (data/built/head.js):
  · the white merlon cubes on the walls go (decor 'merlon'): their tiles become plain wall-walk again
  · the short stairs from each street up onto its wall (at the middle ±9 and ±30) were cut into the wall's inner edge;
    they now stand out from the wall's inner face onto the street, as a real flight built against a curtain wall does —
    the wall's own top is left whole
"""
import json, base64, os, math
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i0=src.index('const WORLD_DATA=')+17; j0=src.index('\n',i0); s=src[i0:j0]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x]; E=lambda x,y: raw[N+y*W+x]&15
def put(x,y,t,e,walk=1): k=y*W+x; raw[k]=t; raw[N+k]=(walk<<4)|e
CX,CY=658,50; R=[52,45,38,31,24,17,10]
HX0,HY0,HX1,HY1=WD['hgBox'][0],WD['hgBox'][1],WD['hgBox'][2]-1,WD['hgBox'][3]-1
dd=lambda x,y: math.hypot(x+0.5-CX,(y+0.5-CY)/0.85)
def ring(x,y):
    d=dd(x,y)
    if d>R[0]: return None
    for k in range(6):
        if d>R[k+1]: return k
    return 6
band=lambda x,y: ring(x,y) is not None and dd(x,y)>R[ring(x,y)]-2
lvl=lambda k: 13 if k==6 else 2*k+1
n_m=0
keep=[]
for d in WD['decor']:
    if d['kind']=='merlon' and HX0<=d['x']<=HX1 and HY0<=d['y']<=HY1:
        if T(d['x'],d['y'])==5: put(d['x'],d['y'],6,E(d['x'],d['y'])); n_m+=1
        continue
    keep.append(d)
WD['decor']=keep
n_s=0
for k in range(0,6):
    for sx in (-9,9,-30,30):
        x=CX+sx; yb=[y for y in range(CY,HY1+1) if ring(x,y)==k and band(x,y)]
        if not yb: continue
        y=min(yb)
        if T(x,y)==10 and T(x,y-1)==10 and T(x,y-2) in (6,0) and E(x,y)==lvl(k)+1:
            put(x,y,6,lvl(k)+1); put(x,y-1,10,lvl(k)+1); put(x,y-2,10,lvl(k)); n_s+=1
n_p=0
for k in range(1,6):                                   # the great stair's flights up each middle tower: band → tower, a stair tile a tier, both ends
    ys=[y for y in range(CY,HY1+1) if ring(CX,y)==k and band(CX,y)]
    for sd in (-1,1):
        for i,x in enumerate((CX+sd*3,CX+sd*4,CX+sd*5)):
            for y in ys:
                if T(x,y)==10 and E(x,y)!=lvl(k)+3-i: put(x,y,10,lvl(k)+3-i); n_p+=1
print('hellgate: tower flights relaid',n_p)
for x in (657,658,659):                               # from the last bridge's landing down into the citadel (it was a drop): a stair
    if T(x,57)==6: put(x,57,10,14)
    if T(x,56)==6: put(x,56,10,13)
n_w=0
for y in range(45,HY1+1):
    for x in range(HX0,HX1+1):
        if ring(x,y) is not None and T(x,y) in (0,6) and not (raw[N+y*W+x]>>4): put(x,y,T(x,y),E(x,y)); n_w+=1
print('hellgate: dead cells in the circles made ground',n_w)   # (each was a sliver of 'mountainside' between a street and a wall)
print('hellgate: merlons cleared',n_m,'· wall stairs moved out',n_s)
WD['_hellgate']='V382'
WD['raw']=base64.b64encode(bytes(raw)).decode()
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i0]+out+(';' if semi else '')+src[j0:])
