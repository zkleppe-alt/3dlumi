# V328: Thornwood's root-crypts as ONE explorable place — the woodsmen's hall (the hub), the west wing (the root-chasm and
# its rings, the old cistern), the root-cellar, and below them all the dark galleries, the roots' heart in the middle and
# the Rootbound Warden at the far end. Deborah's tomb stays apart. Run: python3 tools/th_dungeon.py [splice]
import sys, random, collections
from dg_common import Grid, splice
G=Grid(78,84); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
# ── the well-stair (5.0): down from the Old Stones ──
f(32,55,40,62); p(36,63,'S'); p(32,55,'T'); p(40,55,'T'); p(33,61,'t'); G.rise(32,55,40,63,T3)
f(35,49,37,54); G.ramp(35,49,37,54,'y',T2,T3)
# ── the woodsmen's hall (2.5): the hub ──
HUB=(20,24,52,48)
f(*HUB)
for x,y in ((26,29),(34,29),(42,29),(26,37),(42,37),(26,44),(34,44),(42,44)): p(x,y,'O')
# the east gallery up the ivy (5.0), and through the wall to the woodsmen's loft
G.raised.insert(0,(49,26,52,36,T3)); p(48,31,'|'); p(52,26,'C'); p(50,36,'t')
f(53,28,55,28); f(56,25,62,31); G.rise(53,25,62,31,T3); p(61,25,'C'); p(62,30,'t'); p(58,31,'b')
G.rise(*HUB,T2)
p(34,34,'p'); p(30,40,'c'); p(39,41,'s'); p(45,33,'p'); p(22,25,'k'); p(46,48,'t'); p(21,48,'T'); p(51,48,'T'); p(27,24,'t')
# the alcove the hall's quiet opens: the map
f(17,38,18,40); p(17,39,'C'); f(19,38,19,40,'1'); G.raised.insert(0,(17,38,19,40,T2))
# north: the great door and the nave room; the vault, sealed with roots that grew from the heart
f(26,14,35,22); p(30,14,'N'); f(30,23,31,23,'G'); p(26,22,'t'); G.rise(26,14,35,23,T2)
f(40,14,46,22); p(43,15,'Q'); f(42,23,44,23,'r'); p(40,14,'T'); p(46,14,'T'); p(46,21,'t'); G.rise(40,14,46,23,T2)
# ── the west wing (2.5): through an arch; the root-chasm and its rings (the staff); the cracked tomb (the hammer) ──
f(19,25,19,27); f(17,25,18,27); f(3,23,16,27); G.rise(3,23,19,27,T2)
f(3,11,16,19); f(3,20,16,22,'X'); G.rise(3,11,16,22,T2)
p(9,19,'R'); p(11,23,'R'); p(5,11,'C'); p(16,12,'t'); p(13,16,'s')
p(8,10,'W'); f(6,7,10,9); p(6,7,'C'); p(10,8,'t'); G.rise(6,7,10,10,T2)
# the old cistern below the ledge (Saltmere's Tide Bell lets it out)
CIS=(3,28,16,36); f(*CIS); p(14,25,'I'); p(5,28,'H'); p(15,36,'C'); p(3,35,'t'); p(10,32,'O')
p(16,24,'t'); p(3,24,'C')
# ── the root-cellar (2.5), east, behind a locked door: the compass; a ledge high over it (Lydia's Rope) ──
f(53,44,53,45,'L'); G.rise(53,44,53,45,T2)
f(54,40,62,48); G.rise(54,40,62,48,T2); p(61,41,'C'); p(55,47,'k'); p(62,46,'t'); p(58,44,'c'); p(57,41,'O'); p(57,47,'O')
f(56,35,62,39); G.rise(56,35,62,39,7.5); p(58,40,'q'); p(62,35,'C'); p(56,35,'t')
# ── the dark galleries (0), behind a locked door and a long stair down ──
f(24,49,25,49,'L'); G.rise(24,49,25,49,T2)
f(24,50,25,65); G.ramp(24,50,25,55,'y',T2,T0)
GX0,GY0,GX1,GY1=2,66,57,81
f(GX0,GY0,GX1,GY1)
R=random.Random(7)
for x in (8,14,20,30,46,52):
    gaps=sorted(R.sample(range(GY0+1,GY1),3))
    for y in range(GY0,GY1+1):
        if all(abs(y-g)>0 for g in gaps) and not (x==20 and y==GY0): p(x,y,'#')
for y in (71,76):
    for x in range(GX0,GX1+1):
        if x in (8,14,20,30,46,52): continue
        p(x,y,'#')
    for seg in ((2,7),(9,13),(15,19),(21,29),(31,45),(47,51),(53,57)):
        for g in R.sample(range(seg[0],seg[1]+1),2 if seg[1]-seg[0]>8 else 1): p(g,y,'.')
f(24,66,25,70)   # the stair's foot opens onto the galleries
# the heart's chamber, in the middle of the dark
f(34,69,42,78,'#'); f(35,70,41,77); p(38,73,'j'); p(38,78,'r'); f(37,79,39,79)
p(35,70,'C')
# a root-choked side crypt (burn through)
f(2,77,8,81,'#'); f(3,78,6,80); p(7,79,'r'); p(8,79,'.'); p(3,78,'C')
# the Rootbound Warden's hall (lit)
f(58,66,74,81); p(66,73,'m'); p(61,69,'p'); p(71,78,'s')
for x,y in ((62,70),(70,70),(62,77),(70,77)): p(x,y,'O')
f(75,72,75,74,'5'); f(76,72,76,74); p(76,73,'v')
p(73,80,'Y')
# the short way: a gate in the cellar floor, a stair down into the Warden's hall
f(60,49,61,49,'4'); G.rise(60,49,61,49,T2); f(60,50,61,65); G.ramp(60,56,61,61,'y',T2,T0); G.rise(60,50,61,55,T2)
# the glowing fungus along the old path, from the stair's foot to the Warden's hall
rows=G.rows()
def path(a,b):
    prev={a:None}; q=collections.deque([a])
    while q:
        u=q.popleft()
        if u==b: break
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            v=(u[0]+dx,u[1]+dy)
            if v in prev or not(GX0<=v[0]<=74 and GY0<=v[1]<=GY1): continue
            if G.g[v[1]][v[0]] not in '.': continue
            prev[v]=u; q.append(v)
    out=[]; u=b
    while u: out.append(u); u=prev.get(u)
    return out[::-1]
pt=path((24,67),(58,73))
assert len(pt)>2, 'no way through the dark'
for i,(x,y) in enumerate(pt):
    if i%4==2 and G.g[y][x]=='.': p(x,y,'g')
for x,y in ((4,68),(11,74),(17,79),(27,68),(33,80),(44,67),(49,79),(55,69)):
    if G.g[y][x]=='.': p(x,y,'g')
p(12,79,'C'); p(28,75,'t'); p(17,68,'p'); p(40,67,'b'); p(49,73,'s')
G.tall+=[{'r':[16,13,63,49],'h':9.6},{'r':[2,6,19,37],'h':7.0},{'r':[31,49,41,64],'h':9.6},{'r':[23,49,26,65],'h':6.4},
         {'r':[55,34,63,40],'h':11.0},{'r':[59,49,62,65],'h':6.4},{'r':[2,66,57,81],'h':5.2},{'r':[58,66,77,81],'h':6.0}]
TB={'33,61':['A tablet over the root-stair','Here lie the woodsmen of Thornwood, who kept the forest and kept the faith.','“Every tree that bringeth not forth good fruit is hewn down, and cast into the fire.” — Matthew 7:19','(The chapel above is bound. The way to it is down, among the roots.)'],
 '46,21':['Cut into the vault’s lintel, half buried in root','The roots came in under the chapel the year before the shadow. The General had the woods outside burned back twice — and still they came, thicker, from below.','(These are not the ends of roots. They are the trunk of something, growing up from deep under the hall.)'],
 '27,24':['Over the door to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General, split through with its roots.'],
 '46,48':['Carved on a woodsman’s marker','He felled oak for sixty winters and planted two for every one. — his sons'],
 '26,22':['Over the stair to the nave','“Search me, O God, and know my heart: try me, and know my thoughts.” — Psalm 139:23'],
 '50,36':['Scratched on the ivy-wall','The woodsmen climbed it for a dare. The loft beyond was theirs; the brothers pretended not to know.'],
 '62,30':['In the woodsmen’s loft','Axe-handles, a whetstone, a pipe gone cold. They kept their tools up here, out of the damp.'],
 '16,12':['On the far side of the root-chasm','The roots split the floor here the winter before the shadow. The old men crossed on a ring and a crook.'],
 '10,8':['Inside the tomb that was walled up','Whoever sealed this did it in a hurry. Behind the stone: a woodsman’s savings, and his name, which the brothers have cut again over the door.'],
 '3,35':['On the cistern floor, under the water-line','The cistern filled when the roots broke the spring. The brothers say there was a bell for letting it out, once — in Saltmere they still have one.'],
 '16,24':['Over the cistern','Still water, and cold. Something glints on the floor of it.'],
 '62,46':['Low on the root-cellar wall','The woodsmen stored their seed here, dry and dark, for the spring sowing.','“Except a corn of wheat fall into the ground and die, it abideth alone: but if it die, it bringeth forth much fruit.” — John 12:24'],
 '56,35':['High on the cellar ledge','From up here you can see the roots run under the whole of the hall — all of them, down, toward one place.'],
 '28,75':['Scratched at the edge of the dark','No torch will stay lit in the galleries. The brothers say the roots drink the light.','Keep to the glowing fungus. It grows where the old paths run — and it does not grow where the roots are thickest.']}
meta={'name':'The Root-crypts of the Woodsmen',
 'water':[{'r':list(CIS),'hi':2.25,'start':'hi'}],
 'dark':[2,64,57,81],
 'links':"{ '36,63':{to:'world'}, '30,14':{to:'nave'}, '76,73':{to:1,at:[22,5],face:0} }",
 'chests':{'17,39':{'key':1},'3,24':{'map':True},'5,11':{'key':1},'61,41':{'compass':True},'43,15':{'bosskey':True},
           '52,26':{'gold':40,'pot':['potion',1]},'61,25':{'gold':60,'pot':['potion',1]},'6,7':{'gold':90,'pot':['elixir',1]},
           '15,36':{'gold':110,'pot':['potion',2]},'62,35':{'gold':150,'pot':['potion',2]},'35,70':{'gold':80},'12,79':{'gold':50,'pot':['potion',1]},'3,78':{'gold':70,'pot':['elixir',1]}},
 'gates':"{ '1':{when:'clear',rect:[20,24,52,48],msg:'⛓ The hall falls quiet — the bars over the alcove in the west wall grind up.'},\n            '4':{when:'lever',msg:'⛓ The lever drops — far up the stair, the grate into the root-cellar rattles open. A short way back.'},\n            '5':{when:'clear',rect:[58,66,74,81],msg:'⛓ The Rootbound Warden falls. In the east wall a gate grinds up over a stair going down — to the tomb.'} }",
 'roots':{'42,23':{'wither':True},'38,78':{},'7,79':{}},
 'heart':'38,73',
 'rings':{'9,19':{'land':[9,18]},'11,23':{'land':[11,24]}},
 'books':{'22,25':0,'55,47':2},
 'tablets':TB}
if __name__=='__main__':
    G.check((36,62))
    if 'splice' in sys.argv: splice(3,G,meta,(76,74),'-Math.PI/2')
    else: print('\n'.join(G.rows()))
