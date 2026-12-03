# V327: shared by the dungeon generators (tools/*_dungeon.py): a '#' grid, tiers, a walk check, and the splice into
# engine/catacomb.js (the level replaces LV[t]'s floors before the tomb; the tomb's stair is pointed at it).
import json, sys, collections, re, os
class Grid:
    def __init__(s,W,H):
        s.W,s.H=W,H; s.g=[['#']*W for _ in range(H)]; s.raised=[]; s.ramps=[]; s.tall=[]
    def fill(s,x0,y0,x1,y1,c='.'):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.g[y][x]=c
    def put(s,x,y,c): s.g[y][x]=c
    def at(s,x,y): return s.g[y][x]
    def rise(s,x0,y0,x1,y1,h): s.raised.append((x0,y0,x1,y1,h))
    def ramp(s,x0,y0,x1,y1,ax,h0,h1): s.ramps.append((x0,y0,x1,y1,ax,h0,h1))
    def rows(s): return [''.join(r) for r in s.g]
    def tier(s,x,y):
        for (x0,y0,x1,y1,ax,a,b) in s.ramps:
            if x0<=x<=x1 and y0<=y<=y1:
                L=(y1-y0+1) if ax=='y' else (x1-x0+1); i=(y-y0) if ax=='y' else (x-x0); return a+(b-a)*((i+0.5)/L)
        for (x0,y0,x1,y1,h) in s.raised:
            if x0<=x<=x1 and y0<=y<=y1: return h
        return 0.0
    def check(s,start,blocked=(),through='L12345G=^D',items='CQNvlPmYtkqWRHJwnI'):
        """every chest, door, stair... reachable on foot from start (water and tools aside); and nothing one-way"""
        rows=s.rows(); W,H=s.W,s.H
        SOLID=set('#TOCQltkRXvBAYNFEZJwWInrjUMeioayfxq')
        lad=set((x,y) for y in range(H) for x in range(W) if rows[y][x] in 'H|')
        def reach(st,jump=0.6):
            seen={st}; q=collections.deque([st])
            while q:
                x,y=q.popleft()
                for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    nx,ny=x+dx,y+dy
                    if not(0<=nx<W and 0<=ny<H) or (nx,ny) in seen or (nx,ny) in blocked: continue
                    c=rows[ny][nx]
                    if (c in SOLID and c!='B') and c not in through: continue
                    if s.tier(nx,ny)-s.tier(x,y)>0.42+jump and (x,y) not in lad: continue
                    seen.add((nx,ny)); q.append((nx,ny))
            return seen
        seen=reach(start)
        miss=[(c,x,y) for y in range(H) for x in range(W) for c in [rows[y][x]] if c in items and not any((x+a,y+b) in seen for a,b in ((1,0),(-1,0),(0,1),(0,-1)))]
        print('beyond the way on foot:',miss,file=sys.stderr)
        back=[p for p in list(seen)[::7] if start not in reach(p)]
        print('one-way pockets:',back[:12],file=sys.stderr)

def js(v):
    """python value -> JS literal text (keys quoted the way catacomb.js has them)"""
    return json.dumps(v,ensure_ascii=False)

def splice(t,G,meta,tomb_at,tomb_face,layout=3):
    """write the level into engine/catacomb.js as LV[t][0]; the tomb (the last floor) becomes LV[t][1]"""
    p=os.path.join(os.path.dirname(__file__),'..','engine','catacomb.js'); src=open(p,encoding='utf8').read()
    head='  %d:[\n'%t; i=src.index(head)+len(head)
    nxt='  %d:['%(t+1) if t<9 else '  };'
    j=src.index('\n'+nxt,i)
    block=src[i:j]
    # the tomb: the last "  { name:" in the block
    k=block.rindex("  { name:")
    tomb=block[k:]
    tomb=re.sub(r"links:\{ '(\d+,\d+)':\{to:\d+,at:\[\d+,\d+\],face:[^}]*\} \}",lambda m:"links:{ '%s':{to:0,at:[%d,%d],face:%s} }"%(m.group(1),tomb_at[0],tomb_at[1],tomb_face),tomb,count=1)
    rows=G.rows()
    out=["  { name:%s, fog:[7,34], noNook:true, rows:["%("'"+meta.pop('name')+"'")]
    out.append(',\n'.join("'"+r+"'" for r in rows)+'],')
    out.append('    raised:'+js([{'r':[a,b,c,d],'h':h} for (a,b,c,d,h) in G.raised])+',')
    out.append('    ramps:'+js([{'r':[a,b,c,d],'axis':ax,'h0':h0,'h1':h1} for (a,b,c,d,ax,h0,h1) in G.ramps])+',')
    out.append('    tall:'+js(G.tall)+',')
    for key,val in meta.items():
        out.append('    %s:%s,'%(key,val if isinstance(val,str) and val.lstrip().startswith('{') else js(val)))
    out[-1]=out[-1].rstrip(',')+' },'
    new='\n'.join(out)+'\n'+tomb
    src=src[:i]+new+src[j:]
    # the layout version
    m=re.search(r"LAYOUTS=\{([^}]*)\}",src); d=dict(x.split(':') for x in m.group(1).split(',') if x)
    d[str(t)]=str(layout); src=src[:m.start()]+'LAYOUTS={'+','.join('%s:%s'%(a,d[a]) for a in sorted(d,key=int))+'}'+src[m.end():]
    open(p,'w',encoding='utf8').write(src)
    print('spliced LV[%d]: %dx%d'%(t,G.W,G.H),file=sys.stderr)

_OLD=None
def old(t,n):
    """the floor as it stood before the rebuild (tools/lv_old.json, dumped from V326)"""
    global _OLD
    if _OLD is None: _OLD=json.load(open(os.path.join(os.path.dirname(__file__),'lv_old.json'),encoding='utf8'))
    return _OLD[str(t)][n]
def stamp(G,rows,x0,y0,x1,y1,dx,dy,keep='#'):
    """copy a block of an old floor's rows into the grid, shifted by (dx,dy); chars in `keep` on the old map leave the grid as is"""
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            c=rows[y][x]
            if c in keep: continue
            G.g[y+dy][x+dx]=c
