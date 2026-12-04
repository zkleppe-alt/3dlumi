#!/usr/bin/env python3
"""V330 — wide rivers run deep.   python3 tools/rivers.py   (biomes.py runs it last; stable when run again)

Zak's choices: wide rivers need bridges (swim across, or cross at a bridge or ford); narrow streams stay wadeable; the knight
swims. Inland shallow water (tile 20, more than four tiles by water from the open sea) whose eight neighbours are all water
— the middle of a wide river, the heart of a pond — becomes deep (tile 3, not walkable; engine/world.js lets the knight swim
it). The banks stay shallow. Left alone: the fords stretch.py laid, the stepping-stones, the drowned ford, the bridges, the
piers, the islets' crossings, the ferry's way, and the ground by any catacomb mouth or decoration.
Then every walkable place is checked: anything that could be reached on foot before and is now cut off (by more than the
river's own banks) gets a stone bridge (WD.treetops.bridges, stone:1) over the narrowest deep crossing to the rest.
WD.noswim lists the waters too rough to swim ([x,y,r]): round the hidden islets, the North Water islet, the drowned ford
and the Gull Head's grotto — their crossings (logs, stones, rings, the bell, the boat) still matter.
"""
import json, base64, os, sys, io
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=lambda *p: os.path.join(ROOT,*p)
HEAD=D('data','built','head.js')
def load(p):
    src=open(p,encoding='utf-8').read(); i=src.index('const WORLD_DATA=')+17; j=src.index('\n',i); s=src[i:j]; semi=s.endswith(';')
    return src,i,j,semi,json.loads(s[:-1] if semi else s)
src,i0,j0,semi,WD=load(HEAD)
W,H=WD['W'],WD['H']; N=W*H; raw=bytearray(base64.b64decode(WD['raw']))
T=lambda x,y: raw[y*W+x] if 0<=x<W and 0<=y<H else 3
WALK=lambda k: (raw[N+k]>>4)&1
WAT={3,20,21,29}
if WD.get('_rivers')=='V330': print('rivers: already done'); sys.exit(0)
# ── the open sea, and how far each water tile is from it by water ──
dist=[1<<30]*N; q=deque()
for y in range(H):
    for x in range(W):
        if (x in (0,W-1) or y in (0,H-1)) and T(x,y)==3: dist[y*W+x]=0; q.append(y*W+x)
while q:
    k=q.popleft(); x,y=k%W,k//W
    for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
        X,Y=x+a,y+b
        if 0<=X<W and 0<=Y<H and T(X,Y) in WAT and dist[Y*W+X]>dist[k]+1: dist[Y*W+X]=dist[k]+1; q.append(Y*W+X)
# ── what is left alone ──
prot=set()
def keep(x,y,r=1):
    for b in range(-r,r+1):
        for a in range(-r,r+1): prot.add((x+a,y+b))
def keys(lst,r=1):
    for s in lst or []:
        x,y=(map(int,s.split(',')) if isinstance(s,str) else s); keep(int(x),int(y),r)
keys(WD.get('fords'),1); R=WD.get('rivers',{}); keys(R.get('stones'),2); keys(R.get('bellFord'),2); keys(R.get('bridges'),2)
for p in WD.get('piers',[]):
    for y in range(p[1]-1,p[3]+2):
        for x in range(p[0]-1,p[2]+2): prot.add((x,y))
ww=WD.get('wildways',{})
for l in ww.get('logs',[]): keep(*l['a'],r=2); keep(*l['b'],r=2)
for h in ww.get('hops',[]):
    for s in h['stones']+h['gaps']: keep(*s,r=2)
for f in WD.get('ferries',[]):
    for p in f['path']+[f['from'],f['to']]: keep(int(p[0]),int(p[1]),3)
for c in WD.get('cata',{}).values(): keep(int(c['x']),int(c['y']),4)
for d in WD.get('decor',[]):
    if isinstance(d,dict) and 'x' in d: keep(int(d['x']),int(d['y']),1)
    elif isinstance(d,list) and len(d)>=3 and isinstance(d[1],(int,float)): keep(int(d[1]),int(d[2]),1)
for b in WD.get('buildings',[]):
    for y in range(b['y']-2,b['y']+b['h']+2):
        for x in range(b['x']-2,b['x']+b['w']+2): prot.add((x,y))
# ── walkable land before ──
def comps():
    lab=[0]*N; n=0; sizes=[0]
    for k in range(N):
        if WALK(k) and not lab[k]:
            n+=1; lab[k]=n; st=[k]; c=0
            while st:
                u=st.pop(); c+=1; x,y=u%W,u//W
                for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
                    X,Y=x+a,y+b
                    if 0<=X<W and 0<=Y<H and not lab[Y*W+X] and WALK(Y*W+X): lab[Y*W+X]=n; st.append(Y*W+X)
            sizes.append(c)
    return lab,sizes
lab0,sz0=comps()
# ── deepen the middles ──
deep=[]
for y in range(1,H-1):
    for x in range(1,W-1):
        k=y*W+x
        if raw[k]!=20 or dist[k]<=4 or (x,y) in prot: continue
        if all(T(x+a,y+b) in WAT for a in (-1,0,1) for b in (-1,0,1)): deep.append(k)
for k in deep: raw[k]=3; raw[N+k]&=0x0F
print('rivers: deepened',len(deep),'tiles')
# ── cut off? bridge it ──
lab1,sz1=comps()
# the main body of each old component: the new component holding most of it
from collections import Counter, defaultdict
own=defaultdict(Counter)
for k in range(N):
    if lab0[k] and lab1[k]: own[lab0[k]][lab1[k]]+=1
main={c:cnt.most_common(1)[0][0] for c,cnt in own.items()}
cut=defaultdict(list)
for k in range(N):
    if lab0[k] and lab1[k] and lab1[k]!=main[lab0[k]]: cut[lab1[k]].append(k)
TT=WD.setdefault('treetops',{'decks':[],'bridges':[],'ladders':[],'rect':[0,0,0,0]}); TT.setdefault('bridges',[])
made=0
for c,cells in cut.items():
    if len(cells)<6: continue   # a sandbar
    par=lab0[cells[0]]; tgt=main[par]; best=None
    for k in cells:
        x,y=k%W,k//W
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
            L=0; X,Y=x+a,y+b
            while 0<=X<W and 0<=Y<H and not WALK(Y*W+X) and T(X,Y) in WAT and L<12: X+=a; Y+=b; L+=1
            if 0<L<12 and 0<=X<W and 0<=Y<H and lab1[Y*W+X]==tgt and (best is None or L<best[0]): best=(L,x,y,X,Y)
    if best:
        L,x,y,X,Y=best; TT['bridges'].append({'a':[x+0.5,y+0.5],'b':[X+0.5,Y+0.5],'w':1.4,'stone':1,'river':1}); made+=1
        print('rivers: bridge',(x,y),'->',(X,Y),'over',L,'for',len(cells),'tiles')
print('rivers: bridges',made)
# ── waters too rough to swim ──
NS=[]
for n in ww.get('nooks',[]): NS.append([n['stone'][0],n['stone'][1],9])
if R.get('island'): NS.append([R['island'][0],R['island'][1],10])
for s in R.get('bellFord',[])[:1]: x,y=map(int,s.split(',')); NS.append([x,y,6])
g=WD.get('cata',{}).get('2')
if g: NS.append([g['x'],g['y'],10]); NS.append([int(g['arch'][0]),int(g['arch'][1]),12])
WD['noswim']=NS; WD['_rivers']='V330'
WD['raw']=base64.b64encode(bytes(raw)).decode()
out=json.dumps(WD,ensure_ascii=False,separators=(',',':'))
open(HEAD,'w',encoding='utf-8').write(src[:i0]+out+(';' if semi else '')+src[j0:])
# the menu's map: repaint the deepened water
SP=D('data','systems.json'); SJ=json.load(open(SP,encoding='utf-8'))
if 'MAP' in SJ and SJ['MAP'].get('map','').startswith('data:image/png;base64,'):
    from PIL import Image
    im=Image.open(io.BytesIO(base64.b64decode(SJ['MAP']['map'].split(',',1)[1]))).convert('RGB'); px=im.load()
    if im.size==(W,H):
        for k in deep: px[k%W,k//W]=(47,111,156)
        buf=io.BytesIO(); im.save(buf,'PNG',optimize=True); SJ['MAP']['map']='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
        json.dump(SJ,open(SP,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('rivers: noswim',len(NS))
