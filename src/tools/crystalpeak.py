#!/usr/bin/env python3
"""V378 — Crystalpeak, the mountain hold.   python3 tools/crystalpeak.py   (stable when run again: WD._crystalpeak)

Zak's choice: a dwarf-hold of heavy granite cut into the mountain, its houses stacked on terraces, cliff walkways, a
lookout on the summit, a crystal mine, a snowmelt falls driving a mill, the hot spring, a basket lift up the rock.
This reshapes, in WORLD_DATA (data/built/head.js), the mountain's south face below the old town (which keeps its ground):
  · the old slope of loose steps under the town becomes three great terraces, each a sheer cut below the one above:
      the town (tier 10) · the Smiths' Terrace (tier 7) · Miners' Row (tier 4) · the low village at the foot (tier 0)
  · stone stairs (stair tiles, a tier a step) climb between them; the main stair keeps the old trail's line
  · the Lift Cut: a slot in the rock at the terraces' east end, its floor at the foot, the town's edge sheer above it
  · the mine's adit: a notch driven under the Smiths' Terrace from Miners' Row
  · WD.crystalpeak: the plan for engine/crystalpeak.js
"""
import json, base64, os, sys, io
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i0=src.index('const WORLD_DATA=')+17; j0=src.index('\n',i0); s=src[i0:j0]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_crystalpeak')=='V378': print('crystalpeak: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
changed=[]
KEEP={16,2}          # a sign, a road: keep the tile, take the tier
def put(x,y,e,t=0,walk=1):
    k=y*W+x; tt=raw[k] if raw[k] in KEEP and t==0 else t
    if raw[k]!=tt or (raw[N+k]&15)!=e or (raw[N+k]>>4)!=walk: changed.append((x,y,tt))
    raw[k]=tt; raw[N+k]=(walk<<4)|e
TOWN,T2,T1,T0=10,7,4,0
X0,X1=446,472            # the terraces' width (the Lift Cut east of them)
for x in range(447,477): put(x,260,TOWN)                       # the town's edge, squared off
for y in range(261,265):
    for x in range(X0,X1+1): put(x,y,T2)                        # the Smiths' Terrace
for y in range(265,269):
    for x in range(X0,X1+1): put(x,y,T1)                        # Miners' Row
for y in range(269,278):
    for x in range(444,481): put(x,y,T0)                        # the low village, at the foot
for y in range(261,269):
    for x in range(473,477): put(x,y,T0)                        # the Lift Cut
for y in range(261,265):
    for x in range(451,454): put(x,y,T1)                        # the mine's adit, under the Smiths' Terrace
# the stairs: a tier a step (stair tiles)
STAIRS=[]
def stair(x,ys,e0,de):
    for i,y in enumerate(ys): put(x,y,e0+de*(i+1),10); STAIRS.append([x,y])
stair(466,[261,262],TOWN,-1)       # the town → the Smiths' Terrace (the old trail's line)
stair(449,[261,262],TOWN,-1)       # the west stair, by the falls
stair(461,[264,265],T2,-1)         # the Smiths' Terrace → Miners' Row
stair(469,[264,265],T2,-1)
stair(458,[268,269,270],T1,-1)     # Miners' Row → the foot (the road comes up to it)
for y in range(271,281): put(458,y,0,2)                         # the road from the cairn to the stair's foot
print('crystalpeak: tiles changed',len(changed))
EH=lambda e: e
CP={'box':[436,215,492,284],
  'tiers':{'town':TOWN,'smiths':T2,'miners':T1,'foot':T0},
  'rows':{'town':[248,260],'smiths':[261,264],'miners':[265,268],'foot':[269,277]},'x':[X0,X1],
  'cut':[473,261,476,268],'adit':[451,261,453,264],'stairs':STAIRS}
WD['crystalpeak']=CP
WD['_crystalpeak']='V378'
WD['raw']=base64.b64encode(bytes(raw)).decode()
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i0]+out+(';' if semi else '')+src[j0:])
SP=D('data','systems.json'); SJ=json.load(open(SP,encoding='utf-8'))
if 'MAP' in SJ and SJ['MAP'].get('map','').startswith('data:image/png;base64,'):
    from PIL import Image
    im=Image.open(io.BytesIO(base64.b64decode(SJ['MAP']['map'].split(',',1)[1]))).convert('RGB'); px=im.load()
    if im.size==(W,H):
        g=px[462,250]; r=px[458,282]
        for (x,y,t) in changed: px[x,y]=r if t==2 else g
        buf=io.BytesIO(); im.save(buf,'PNG',optimize=True); SJ['MAP']['map']='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        json.dump(SJ,open(SP,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        print('crystalpeak: map repainted')
