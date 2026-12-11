#!/usr/bin/env python3
"""V377 — the North Water's shores.   python3 tools/lakeshore.py   (stable when run again: WD._lakeshore)

Zak's choice: the North Water is the great inland lake in the middle of the realm (open to the northern sea), too wide to
swim — so instead of a river's treatment its shores are dressed: sea-cliffs on the west shore and the north-east headland
(with coves between), a jetty below Crystalpeak, and a boat out to an island.
This lays, in WORLD_DATA (data/built/head.js):
  · the Isle of Quiet: a new small island in the lake west of Crystalpeak (grass, a sand rim, shallows round it)
  · its ferry (WD.ferries, appended — the first ferry's index is unchanged): a punt from the Crystalpeak jetty to the isle
  · WD.lakeshore: the cliff stretches, the coves, the two jetties and the isle, for engine/lakeshore.js
  · the menu's map, repainted for the isle
"""
import json, base64, os, sys, io, math
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i0=src.index('const WORLD_DATA=')+17; j0=src.index('\n',i0); s=src[i0:j0]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_lakeshore')=='V377': print('lakeshore: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
ISLE=(398.5,290.5,5.8,4.4)   # centre, radii
changed=[]
cx,cy,rx,ry=ISLE
for y in range(int(cy-ry-3),int(cy+ry+4)):
    for x in range(int(cx-rx-3),int(cx+rx+4)):
        k=y*W+x; d=math.hypot((x+0.5-cx)/rx,(y+0.5-cy)/ry)
        if raw[k] not in (3,20): continue
        if d<=0.82: t=0
        elif d<=1.0: t=19
        elif d<=1.22: t=20
        else: continue
        if raw[k]!=t: raw[k]=t; raw[N+k]=(1<<4); changed.append((x,y,t))
print('lakeshore: isle tiles',len(changed))
# the wood cleared back at the jetty's root and round the boathouse
for (ex,ey,r) in ((417.5,284.5,2.6),(420.5,281.0,2.8)):
    for y in range(int(ey-r)-1,int(ey+r)+2):
        for x in range(int(ex-r)-1,int(ex+r)+2):
            k=y*W+x
            if math.hypot(x+0.5-ex,y+0.5-ey)<=r and raw[k] in (1,33): raw[k]=0; raw[N+k]=(1<<4)|(raw[N+k]&15); changed.append((x,y,0))
LS={'box':[380,60,470,305],
  'cliffs':[{'box':[386,98,411,178],'h':6.8,'coves':[124,150]},{'box':[436,70,455,126],'h':5.6,'coves':[98]}],
  'jetties':[{'a':[417.2,284.5],'b':[411.0,284.5],'w':1.7,'name':'The Crystalpeak jetty'},{'a':[403.2,290.5],'b':[407.4,290.5],'w':1.5,'name':'The isle landing'}],
  'isle':{'c':[cx,cy],'r':[rx,ry],'name':'the Isle of Quiet'},
  'boathouse':[420.5,281.0]}
WD['lakeshore']=LS
F={'path':[[410.5,285.3],[409.4,288.2],[407.9,291.3]],'from':[412.2,284.5],'to':[405.2,290.5],'who':'Old Tobit the boatman','look':'fisher',
   'over':['Out to the Isle of Quiet? Sit you down in the punt, knight. Brother Elias keeps the chapel there — he likes a visitor, though he’ll not say so.'],
   'back':['Back to the shore, then. The isle does a soul good, doesn’t it?'],
   'first':['Nobody’s asked to cross in a while. The isle? Aye — step aboard, and mind your sword on the gunwale.']}
WD.setdefault('ferries',[]).append(F)
WD['_lakeshore']='V377'
WD['raw']=base64.b64encode(bytes(raw)).decode()
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i0]+out+(';' if semi else '')+src[j0:])
SP=D('data','systems.json'); SJ=json.load(open(SP,encoding='utf-8'))
if 'MAP' in SJ and SJ['MAP'].get('map','').startswith('data:image/png;base64,'):
    from PIL import Image
    im=Image.open(io.BytesIO(base64.b64decode(SJ['MAP']['map'].split(',',1)[1]))).convert('RGB'); px=im.load()
    if im.size==(W,H):
        def sample(tt):
            for k in range(N):
                if raw[k]==tt and (k%W,k//W) not in set((c[0],c[1]) for c in changed): return px[k%W,k//W]
        cs={0:sample(0) or (110,170,80),19:sample(19) or (220,200,150),20:sample(20) or (90,150,200)}
        for (x,y,t) in changed: px[x,y]=cs[t]
        buf=io.BytesIO(); im.save(buf,'PNG',optimize=True); SJ['MAP']['map']='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        json.dump(SJ,open(SP,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        print('lakeshore: map repainted')
