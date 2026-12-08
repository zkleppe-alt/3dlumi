#!/usr/bin/env python3
"""V359 — THE CASTLE ON THE HILL, WALKED.   python3 tools/bailey.py   (biomes.py runs it after capital.py; stable when run again)

Stormgate's castle bailey (the walled yard round the keep, x 476–504, y 659–676) gets the same treatment as the city's
curtain: its three walls (west, east, and the south front with the stair gate) become a wall-walk at WE (5), joined to the
north curtain at both ends, so the bailey walls are part of the city's circuit. A stone bridge carries the walk over the
stair gate (with an arch drawn under it by engine/capital.js), and two round towers stand out from the front corners
(their ground closed). Everything on the hill stays reachable (checked). Appends to WD.capital: ring, towers, gates.
"""
import json, base64, os, sys
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); HEAD=os.path.join(ROOT,'data','built','head.js')
src=open(HEAD,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';'); WD=json.loads(s[:-1] if semi else s)
if WD.get('_bailey')=='V359': print('bailey: already done'); sys.exit(0)
C=WD.get('capital')
if not C: print('bailey: no capital'); sys.exit(0)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x]; E=lambda x,y: raw[N+y*W+x]&15; WALK=lambda x,y: (raw[N+y*W+x]>>4)&1
def put(x,y,t=None,e=None,walk=None):
    k=y*W+x
    if t is not None: raw[k]=t
    m=raw[N+k]; ee=(m&15) if e is None else e; ww=(m>>4)&1 if walk is None else (1 if walk else 0); raw[N+k]=ee|(ww<<4)
BX0,BX1,BY0,BY1=476,504,659,676; WE=C.get('we',5); STAIR=10
# the walls as they stand: tile 5 lines; the gate is the run of stair tiles in the front
ring=[]; gap=[]
for y in range(BY0,BY1): ring.append((BX0,y,-1,0)); ring.append((BX1,y,1,0))
for x in range(BX0,BX1+1):
    if T(x,BY1)==5: ring.append((x,BY1,0,1))
    elif T(x,BY1)==STAIR: gap.append(x)
bad=[(x,y) for (x,y,_,_) in ring if T(x,y)!=5]
if bad: print('bailey: unexpected tiles',bad[:6]); sys.exit(1)
def reach(start,lim):
    seen={start}; q=deque([start])
    while q:
        c=q.popleft()
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
            n=(c[0]+a,c[1]+b)
            if not (lim[0]<=n[0]<=lim[2] and lim[1]<=n[1]<=lim[3]) or n in seen or not WALK(*n): continue
            e0,e1=E(*c),E(*n)
            if e0==e1 or (abs(e0-e1)==1 and STAIR in (T(*c),T(*n))): seen.add(n); q.append(n)
    return seen
LIM=(C['box'][0]-3,C['box'][1]-3,C['box'][2]+3,C['box'][3]+3)
doors=[(b['door']['x'],b['door']['y']) for b in WD['buildings'] if b.get('door') and LIM[0]<=b['door']['x']<=LIM[2] and LIM[1]<=b['door']['y']<=LIM[3] and b.get('deck') is None]
start=(C['box'][0]+1,C['box'][3]-15); before=reach(start,LIM); need=[d for d in doors if d in before]
for (x,y,_,_) in ring: put(x,y,6,WE,True)
# towers out from the two front corners; their ground closed
towers=[[BX0-0.4,BY1+1.4,1.1],[BX1+1.4,BY1+1.4,1.1]]
closed=[]
for (tx,ty,r) in towers:
    for yy in range(int(ty-r)-1,int(ty+r)+1):
        for xx in range(int(tx-r)-1,int(tx+r)+1):
            if (xx+0.5-tx)**2+(yy+0.5-ty)**2<r*r and T(xx,yy)!=5 and WALK(xx,yy) and not (BX0<=xx<=BX1 and BY0<=yy<=BY1): put(xx,yy,None,None,False); closed.append((xx,yy))
after=reach(start,LIM); lost=[d for d in need if d not in after]
if lost:
    for c in closed: put(c[0],c[1],None,None,True)
    towers=[]; print('bailey: towers would block',lost[:4],'- drawn without them')
after=reach(start,LIM); lost=[d for d in need if d not in after]
ringC=sum(1 for (x,y,_,_) in C['ring']+ring if (x,y) in after)
print('bailey: walls',len(ring),'tiles; doors reachable',len(need)-len(lost),'of',len(need),'; wall-walk tiles reachable',ringC,'of',len(C['ring'])+len(ring))
if lost: sys.exit(1)
# the bridge over the stair gate, and the arch (capital.js draws side 'K' with an arch, no drums)
TT=WD['treetops']; a,b=min(gap),max(gap)
TT['bridges'].append({'a':[a-0.5,BY1+0.5],'b':[b+1.5,BY1+0.5],'w':1.0,'stone':1,'rampart':1})
C['gates'].append({'side':'K','x':a,'y':BY1,'n':b-a+1,'towers':[]})
C['ring']+= [list(r) for r in ring]; C['towers']+=towers; C['bailey']=[BX0,BY0,BX1,BY1]
WD['_bailey']='V359'
WD['raw']=base64.b64encode(bytes(raw)).decode()
open(HEAD,'w',encoding='utf-8').write(src[:i]+json.dumps(WD,ensure_ascii=False,separators=(',',':'))+(';' if semi else '')+src[j:])
