#!/usr/bin/env python3
"""V361 — THORNWOOD, A VILLAGE IN THE DEEP WOOD.   python3 tools/thornwood.py   (biomes.py runs it after streets.py; stable when run again)

The treetop village is rebuilt the way the woodsmen would have built it:
  · round decks ringed round the giants' trunks, at different heights (5–7.5 up), and two high lookouts above them
    (the Lodge Tree's crown and the Trapper's crow's-nest, 12–13 up) — WD.treetops.decks get r (radius) and c (centre);
  · the houses are round timber pods hugging the trunks, their doors still to the south (b.x/y/w/h re-laid, square);
  · rope bridges between the decks slope from one level to the next; spiral stairs wind round the trunks up to the
    lookouts, and one great stair winds round the Stair Pine by the road from the forest floor up to the Chapel Oak
    (WD.treetops.stairs); ladders up from the floor to the other decks (re-placed at the round decks' edges);
  · glowing pools in round tubs on two decks (WD.treetops.pools);
  · the wood round the village grown deep: the open grass inside the village bounds turned to forest, leaving the road,
    the lanes, the commons, the Old Stones' clearing and the ground under the decks clear, and a dozen giants standing in
    it (WD.treetops.giants) — and the whole of it shady: WD.treetops.shade = [cx,cz,r0,r1] (engine/daynight.js).
Everything stays reachable from the road (checked).
"""
import json, base64, os, sys, math
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HEAD=os.path.join(ROOT,'data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_thornwood')=='V361': print('thornwood: already done'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x]; E=lambda x,y: raw[N+y*W+x]&15; WALK=lambda x,y: (raw[N+y*W+x]>>4)&1
def put(x,y,t=None,walk=None):
    k=y*W+x
    if t is not None: raw[k]=t
    if walk is not None: raw[N+k]=(raw[N+k]&15)|((1 if walk else 0)<<4)
def hsh(x,y):
    v=math.sin(x*127.1+y*311.7)*43758.5453; return v-math.floor(v)
TT=WD['treetops']; X0,Y0,X1,Y1=TT['rect']
old=TT['decks']; assert len(old)==5 and old[0]['name']=='The Chapel Oak', 'thornwood: unexpected decks'
TREES=[(266.0,482.0,2.0),(296.5,482.5,1.6),(300.5,498.5,1.5),(261.0,497.0,1.5),(268.0,512.0,1.6)]
# the pods: building id -> (deck, w (square), sideways shift of the pod off the trunk's south)
PODS={'tw_chapel':(0,5,0.5),'tw_home1':(1,4,0.5),'tw_home2':(2,4,1.5),'tw_home3':(3,4,-0.5),'tw_home4':(4,4,0.5)}
B={b['id']:b for b in WD['buildings']}
pods={}
for bid,(di,w,sx) in PODS.items():
    tx,tz,r=TREES[di]; pr=w/2; cx=tx+sx; cz=tz+r+pr-0.1
    x=int(round(cx-pr)); y=int(round(cz-pr)); b=B[bid]
    b.update({'x':x,'y':y,'w':w,'h':w,'door':{'x':x+w//2,'y':y+w-1},'deck':di,'pod':1})
    pods[di]=b
def need_r(di,extra=()):
    tx,tz,r=TREES[di]; R=r+3.0
    b=pods.get(di)
    if b:
        cx,cz,pr=b['x']+b['w']/2,b['y']+b['h']/2,b['w']/2
        R=max(R,math.hypot(cx-tx,cz-tz)+pr+1.1, math.hypot(b['door']['x']+0.5-tx,b['y']+b['h']+0.5-tz)+0.75)
    for (px,pz,pr) in extra: R=max(R,math.hypot(px-tx,pz-tz)+pr+0.6)
    return round(R,2)
HGT=[6.0,7.5,7.0,6.5,5.2]
NAMES=[d['name'] for d in old]
POOLS=[]
pool_at={2:(-1,0),4:(-1,0)}   # a glowing pool on the Forester's and the Burner's decks, west of the trunk
for di,(dx,dz) in pool_at.items():
    tx,tz,r=TREES[di]; POOLS.append({'deck':di,'x':round(tx+dx*(r+1.65),2),'z':round(tz+dz*(r+1.65),2),'r':1.05})
decks=[]
for di in range(5):
    tx,tz,r=TREES[di]; extra=[(p['x'],p['z'],p['r']) for p in POOLS if p['deck']==di]; R=need_r(di,extra)
    decks.append({'name':NAMES[di],'h':HGT[di],'tree':[tx,tz,r],'c':[tx,tz],'r':R})
# the lookouts, high on the Lodge Tree and the Trapper's Tree, reached by stairs winding round the trunks
decks.append({'name':'The Lodge Tree’s crown','h':12.2,'tree':[296.5,482.5,1.6],'c':[296.5,482.5],'r':3.0,'upper':1})
decks.append({'name':'The Crow’s-Nest','h':12.6,'tree':[261.0,497.0,1.5],'c':[261.0,497.0],'r':2.9,'upper':1})
for d in decks:
    cx,cz=d['c']; R=d['r']; d['x0']=int(math.floor(cx-R)); d['y0']=int(math.floor(cz-R)); d['x1']=int(math.floor(cx+R)); d['y1']=int(math.floor(cz+R))
# (the decks must not touch one another, unless one is stacked over another on the same tree)
for a in range(len(decks)):
    for b2 in range(a+1,len(decks)):
        A,Bd=decks[a],decks[b2]
        if A['c']==Bd['c']: continue
        g=math.hypot(A['c'][0]-Bd['c'][0],A['c'][1]-Bd['c'][1])-A['r']-Bd['r']
        assert g>0.3, ('decks too close',A['name'],Bd['name'],g)
# rope bridges: straight from edge to edge along the line between the trees
BR=[]
def bridge(a,b2,w=1.3):
    A,Bd=decks[a],decks[b2]; ax,az=A['c']; bx,bz=Bd['c']; L=math.hypot(bx-ax,bz-az); ux,uz=(bx-ax)/L,(bz-az)/L
    pa=[round(ax+ux*(A['r']-0.2),2),round(az+uz*(A['r']-0.2),2)]; pb=[round(bx-ux*(Bd['r']-0.2),2),round(bz-uz*(Bd['r']-0.2),2)]
    span=math.hypot(pb[0]-pa[0],pb[1]-pa[1]); rise=abs(A['h']-Bd['h'])
    assert rise/span<=0.42, ('bridge too steep',A['name'],Bd['name'],rise,span)
    BR.append({'da':a,'db':b2,'a':pa,'b':pb,'w':w})
bridge(0,1); bridge(1,2); bridge(0,3); bridge(3,4)
# stairs: winding round a trunk, from a deck (or the forest floor) up to a deck; angles in degrees, x=cos, z=sin
STAIRS=[
  {'tree':[296.5,482.5],'rad':3.75,'a0':150,'a1':395,'from':1,'to':5,'w':1.0,'name':'up to the crown'},
  {'tree':[261.0,497.0],'rad':3.55,'a0':168,'a1':412,'from':3,'to':6,'w':1.0,'name':'up to the crow’s-nest'},
]
# the Stair Pine by the road: a great stair from the floor up to the Chapel Oak, a landing across to its deck
SP=(277.5,477.5,0.95)
STAIRS.append({'tree':[SP[0],SP[1]],'rad':2.15,'a0':20,'a1':560,'from':-1,'to':0,'w':1.05,'pine':SP[2],'name':'the Stair Pine'})
# ladders: from the floor to a deck's edge, on the side given
def ladder(di,dx,dy):
    cx,cz=decks[di]['c']; R=decks[di]['r']
    ex,ez=cx+dx*(R-0.05),cz+dy*(R-0.05)
    if dx: Lx=int(round(ex-0.5-dx*0.5)); Ly=int(math.floor(ez))
    else: Lx=int(math.floor(ex)); Ly=int(round(ez-0.5-dy*0.5))
    top=(Lx+0.5+dx*0.5-dx*0.75,Ly+0.5+dy*0.5-dy*0.75)
    assert math.hypot(top[0]-cx,top[1]-cz)<R-0.3, ('ladder top off the deck',di)
    return {'deck':di,'x':Lx,'y':Ly,'dx':dx,'dy':dy}
LAD=[ladder(1,1,0),ladder(2,1,0),ladder(4,1,0),ladder(3,0,1)]
# the old ladders and the old bridges between the decks go; river and stone bridges elsewhere stay
TT['bridges']=[b for b in TT['bridges'] if not ('da' in b or 'db' in b)]+BR
TT['decks']=decks; TT['ladders']=LAD; TT['stairs']=STAIRS; TT['pools']=POOLS
# ── the folk up the trees: on their decks, north of the trunk (Benji up in his crow's-nest) ──
up_folk={'Brother Hollis':0,'Burner’s boy Caleb':4,'Benji':6}
for v in WD['villagers']:
    nm=v.get('name')
    if nm in up_folk: v['deck']=up_folk[nm]
    if v.get('deck') is not None and X0<=v['x']<=X1 and Y0<=v['y']<=Y1:
        d=decks[v['deck']]; tx,tz,r=d['tree']; v['x']=int(math.floor(tx)); v['y']=int(math.floor(tz-r-1.3))
# ── the forest floor: keep clear what must be clear, and make the rest deep wood ──
keep=set()
def clear_circle(cx,cz,R):
    for y in range(int(cz-R)-1,int(cz+R)+2):
        for x in range(int(cx-R)-1,int(cx+R)+2):
            if math.hypot(x+0.5-cx,y+0.5-cz)<=R: keep.add((x,y))
for d in decks: clear_circle(d['c'][0],d['c'][1],d['r']+1.2)
for st in STAIRS: clear_circle(st['tree'][0],st['tree'][1],st['rad']+1.6)
clear_circle(243.5,497.5,10.0)     # the Old Stones
for b in WD['buildings']:
    if b.get('deck') is None and X0-2<=b['x']<=X1 and Y0-2<=b['y']<=Y1:
        for y in range(b['y']-2,b['y']+b['h']+3):
            for x in range(b['x']-2,b['x']+b['w']+2): keep.add((x,y))
for d in WD['decor']:
    if isinstance(d,dict) and 'x' in d and X0<=d['x']<=X1 and Y0<=d['y']<=Y1:
        for y in range(int(d['y'])-1,int(d['y'])+2):
            for x in range(int(d['x'])-1,int(d['x'])+2+(d.get('w',1)>1)): keep.add((x,y))
for v in WD['villagers']:
    if X0<=v['x']<=X1 and Y0<=v['y']<=Y1:
        for y in range(v['y']-2,v['y']+3):
            for x in range(v['x']-2,v['x']+3): keep.add((x,y))
for k in WD['signs']:
    x,y=map(int,k.split(','))
    for a in range(-1,2):
        for c in range(-1,2): keep.add((x+a,y+c))
for y in range(Y0,Y1+1):
    for x in range(X0,X1+1):
        if T(x,y) in (2,6,12):
            for a in range(-1,2):
                for c in range(-1,2): keep.add((x+a,y+c))
for y in range(484,513):                                   # the commons: the fire-ring, the well, the inn yard
    for x in range(268,293): keep.add((x,y))
for y in range(Y0,Y1+1):                                   # the road in, and the lumber yard
    for x in range(279,288): keep.add((x,y))
for y in range(506,523):
    for x in range(286,307): keep.add((x,y))
# ladder feet
for L in LAD:
    fx,fz=L['x']+0.5+L['dx']*1.55,L['y']+0.5+L['dy']*1.55
    for a in range(-1,2):
        for c in range(-1,2): keep.add((int(fx)+a,int(fz)+c))
def passable(a,b2):
    if not WALK(*b2): return False
    e0,e1=E(*a),E(*b2); return e0==e1 or (abs(e0-e1)==1 and 10 in (T(*a),T(*b2)))
def reach(start):
    seen={start}; q=deque([start])
    while q:
        c=q.popleft()
        for a,b2 in ((1,0),(-1,0),(0,1),(0,-1)):
            n=(c[0]+a,c[1]+b2)
            if X0-6<=n[0]<=X1+6 and Y0-6<=n[1]<=Y1+6 and n not in seen and passable(c,n): seen.add(n); q.append(n)
    return seen
START=(283,Y0)
targets=[(L['x']+L['dx']*1+0,L['y']+L['dy']*1) for L in LAD]
targets+= [(int(STAIRS[2]['tree'][0]+math.cos(math.radians(STAIRS[2]['a0']))*STAIRS[2]['rad']),int(STAIRS[2]['tree'][1]+math.sin(math.radians(STAIRS[2]['a0']))*STAIRS[2]['rad']))]
for b in WD['buildings']:
    if b.get('deck') is None and X0<=b['x']<=X1 and Y0<=b['y']<=Y1 and b.get('door'): targets.append((b['door']['x'],b['door']['y']+1))
for v in WD['villagers']:
    if v.get('deck') is None and X0<=v['x']<=X1 and Y0<=v['y']<=Y1: targets.append((v['x'],v['y']))
# ground under the decks and round the stair foot: cleared of trees so you walk under
for (x,y) in list(keep):
    if (x,y) in keep and X0<=x<=X1 and Y0<=y<=Y1 and T(x,y) in (1,7,33) and any(math.hypot(x+0.5-d['c'][0],y+0.5-d['c'][1])<=d['r']+1.2 for d in decks): put(x,y,0,True)
for st in STAIRS:
    for y in range(int(st['tree'][1]-st['rad'])-2,int(st['tree'][1]+st['rad'])+3):
        for x in range(int(st['tree'][0]-st['rad'])-2,int(st['tree'][0]+st['rad'])+3):
            if T(x,y) in (1,7,33): put(x,y,0,True)
base=reach(START); need=[t for t in targets if t in base]; miss=[t for t in targets if t not in base]
if miss: print('thornwood: (already out of reach before:',miss,')')
grown=0
for y in range(Y0,Y1+1):
    for x in range(X0,X1+1):
        if (x,y) in keep or T(x,y)!=0 or not WALK(x,y): continue
        dc=math.hypot(x-281,y-497)
        p=0.38+0.3*min(1,max(0,(dc-16)/18))        # thicker toward the edges of the village
        if hsh(x*1.7,y*2.3)<p: put(x,y,1 if hsh(y,x)<0.8 else 7,False); grown+=1
after=reach(START); lost=[t for t in need if t not in after]
if lost:   # open a way back: clear the trees nearest the lost spots
    for t in lost:
        for y in range(t[1]-2,t[1]+3):
            for x in range(t[0]-2,t[0]+3):
                if T(x,y) in (1,7) and (x,y) not in keep: put(x,y,0,True)
    after=reach(START); lost=[t for t in need if t not in after]
assert not lost, ('thornwood: lost',lost)
# the giants standing in the deep wood round the village (no decks): trunk, roots, high crowns; their ground closed
GI=[]
cands=[(250,472),(306,470),(240,512),(306,508),(252,522),(272,470),(300,524),(244,480),(310,490),(258,527),(236,500),(290,470),(270,526)]
for (gx,gz) in cands:
    r=1.15+hsh(gx,gz)*0.6
    if any(math.hypot(gx-d['c'][0],gz-d['c'][1])<d['r']+r+2.5 for d in decks): continue
    if any((x,y) in keep for x in range(int(gx-r),int(gx+r)+1) for y in range(int(gz-r),int(gz+r)+1)): continue
    cl=[]
    for y in range(int(gz-r)-1,int(gz+r)+2):
        for x in range(int(gx-r)-1,int(gx+r)+2):
            if math.hypot(x+0.5-gx,y+0.5-gz)<r+0.3 and WALK(x,y): put(x,y,None,False); cl.append((x,y))
    if not all(t in reach(START) for t in need):
        for c in cl: put(c[0],c[1],None,True)
        continue
    GI.append([gx+0.5,gz+0.5,round(r,2),round(15+hsh(gz,gx)*6,1)])
TT['giants']=GI
TT['shade']=[281,497,30,44]
# the sign at the foot of the Stair Pine
for k in [k for k,v in WD['signs'].items() if v.startswith('THE CHAPEL OAK')]: WD['signs'].pop(k)
WD['signs']['279,481']='THE CHAPEL OAK\nUp the Stair Pine and over. (The chapel’s doors are barred.)'
for v in WD['villagers']:
    if v.get('name')=='Ladder-keeper Mags':
        v['lines']=['Round and round the Stair Pine, knight, and across to the Chapel Oak. Mind your feet on the turn.','The other trees have ladders, and the high decks have stairs round the trunks. Mind the bridges. They sway. That’s how you know they’re good rope.']
WD['_thornwood']='V361'
WD['raw']=base64.b64encode(bytes(raw)).decode()
print('thornwood: decks',len(decks),'(radii',[d['r'] for d in decks],') bridges',len(BR),'stairs',len(STAIRS),'ladders',len(LAD),'pools',len(POOLS),'| forest grown',grown,'tiles, giants',len(GI),'| reachable',len(need),'of',len(targets))
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,ensure_ascii=False,separators=(',',':'))+(';' if semi else '')+src[j:])
