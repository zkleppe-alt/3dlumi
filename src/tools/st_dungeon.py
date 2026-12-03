# V332: Stormgate's royal crypt as ONE explorable place — the crypt hall (the hub), the ossuary-and-plate crypt (as it
# was), the storm-guarded treasury (Ruth's Shield), and down a long stair the storm galleries as they were: the storm-heads,
# the three copper rods, the vault, and the Stormbound Warden. Ruth's tomb stays apart. Run: python3 tools/st_dungeon.py [splice]
import sys
from dg_common import Grid, splice, old, stamp
G=Grid(78,76); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
O0=old(7,0); O1=old(7,1); F0=O0['rows']; F1=O1['rows']
# ── the crypt stair (5.0), west; a stair down east into the hall ──
f(4,12,11,20); p(7,21,'S'); p(4,12,'T'); p(11,12,'T'); p(5,19,'t'); G.rise(4,12,11,21,T3)
f(12,15,17,17); G.ramp(12,15,17,17,'x',T3,T2)
# ── the crypt hall of the kings (2.5): the hub ──
HUB=(18,10,50,34); f(*HUB)
for x,y in ((26,16),(42,16),(26,23),(42,23),(26,29),(42,29)): p(x,y,'O')
# the kings' dais (4.0) in the middle of the hall, a stair up either end
G.raised.insert(0,(30,19,38,25,4.0)); G.ramp(33,15,35,18,'y',T2,4.0); G.ramp(33,26,35,29,'y',4.0,T2)
for x,y in ((30,19),(38,19),(30,25),(38,25)): p(x,y,'T')
p(34,22,'C'); p(32,19,'t')
G.raised.insert(0,(45,28,50,34,7.0)); p(44,31,'q'); p(50,34,'C'); p(45,28,'t')                # the herald's gallery (Lydia's Rope)
G.rise(*HUB,T2)
p(31,21,'p'); p(38,13,'c'); p(30,30,'s'); p(22,25,'c'); p(19,33,'k'); p(31,10,'t'); p(18,34,'T'); p(50,10,'T')
f(52,14,53,16); p(53,15,'C'); f(51,14,51,16,'2'); G.rise(51,14,53,16,T2)                      # the alcove the hall's quiet opens: the map
f(26,1,35,8); p(30,1,'N'); f(30,9,31,9,'G'); p(26,8,'t'); G.rise(26,1,35,9,T2)                 # the great door and the nave room
stamp(G,F0,36,5,40,9,6,0); G.rise(42,5,46,9,T2)                                               # the treasury, the storm across its door (Ruth's Shield)
f(51,22,51,23); f(52,20,58,27); G.rise(51,20,58,27,T2); p(58,20,'C'); p(52,27,'t'); p(56,23,'b')   # the chantry where no lamp burns (Deborah's Lantern)
p(24,35,'W'); f(22,36,26,38); p(22,38,'C'); p(26,37,'t'); G.rise(22,35,26,38,T2)                   # the walled-up king (the Smith's Hammer)
# ── the ossuary crypt (2.5), as it was: the ossuary onto the plate, the key ──
stamp(G,F0,0,24,15,32,0,0); f(16,28,17,28); G.rise(0,24,17,32,T2)
# ── the storm galleries (0): a locked door, a long stair, then the galleries as they were ──
f(34,35,36,35,'L'); G.rise(34,35,36,35,T2)
f(34,36,36,42); G.ramp(34,36,36,41,'y',T2,T0)
DX,DY=26,32
stamp(G,F1,0,11,48,40,DX,DY)
for r in O1['raised']:
    a,b,c,d=r['r']; G.raised.insert(0,(a+DX,b+DY,c+DX,d+DY,r['h']))
G.tall+=[{'r':[3,11,18,22],'h':9.6},{'r':[17,9,51,35],'h':11.0},{'r':[25,0,36,9],'h':5.6},{'r':[41,4,47,9],'h':5.0},
         {'r':[50,13,59,28],'h':5.6},{'r':[0,23,18,33],'h':6.0},{'r':[21,35,27,39],'h':5.0},{'r':[33,35,37,43],'h':6.4},{'r':[26,43,75,64],'h':7.0}]
TB={'5,19':O0['tablets']['17,25'],'11,31':O0['tablets']['11,31'],'31,10':O0['tablets']['36,21'],
 '26,8':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains that crackle.'],
 '45,28':['High in the herald’s gallery','From here the heralds cried the names of the kings as they were carried down. The brothers say you can still hear it when the storm is up.'],
 '52,27':['Low in the chantry','No lamp has burned in the chantry since the storm came down. The brothers hid the altar-plate here, in the dark.'],
 '32,19':['On the kings’ dais','Here the kings of Stormgate lay in state, one after another, before they were carried down. The brothers say the dais remembers every one of them.'],
 '26,37':['Inside the walled-up tomb','A king the town would rather forget. The brothers walled him up — and then, ashamed, cut over the door: “Judge not.”'],
 '%d,%d'%(6+DX,22+DY):O1['tablets']['6,22'],'%d,%d'%(21+DX,35+DY):O1['tablets']['21,35']}
storms={'42,8':'e'}
for k,v in O1['storms'].items():
    x,y=map(int,k.split(',')); storms['%d,%d'%(x+DX,y+DY)]=v
meta={'name':'The Crypt of the Kings',
 'dark':[52,20,58,27],
 'links':"{ '7,21':{to:'world'}, '30,1':{to:'nave'}, '%d,%d':{to:1,at:[22,5],face:0} }"%(24+DX,40+DY),
 'chests':{'1,28':{'key':1},'53,15':{'map':True},'%d,%d'%(44+DX,12+DY):{'compass':True},'%d,%d'%(47+DX,24+DY):{'bosskey':True},
           '45,5':{'gold':150,'pot':['potion',2]},'%d,%d'%(2+DX,17+DY):{'gold':120,'pot':['potion',2]},
           '50,34':{'gold':120,'pot':['potion',2]},'58,20':{'gold':90,'pot':['elixir',1]},'22,38':{'gold':80,'pot':['potion',1]},'34,22':{'gold':100,'pot':['potion',1]}},
 'gates':"{ '1':{when:'plates',cells:['8,26'],msg:'⛓ The plate sinks under the ossuary — and the bars over the little alcove grind up.'},\n            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The crypt hall falls quiet — the bars over the alcove in the east wall grind up.'},\n            '3':{when:'clear',rect:[%d,%d,%d,%d],msg:'⛓ The Stormbound Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},\n            '4':{when:'rods',msg:'⚡ The third rod takes the charge — and all three ring out together, and in the east wall the vault gate grinds up.'} }"%(4+DX,12+DY,44+DX,32+DY),
 'storms':storms,
 'rings':{}, 'books':{'19,33':0,'%d,%d'%(17+DX,13+DY):2},
 'tablets':TB}
# the galleries' tomb gate was '1' — the ossuary crypt's plate gate has that name, so it is '3' here
for x in range(G.W):
    for y in range(DY+30,DY+34):
        if G.g[y][x]=='1': G.g[y][x]='3'
if __name__=='__main__':
    G.check((7,20))
    if 'splice' in sys.argv: splice(7,G,meta,(24+DX,39+DY),'Math.PI')
    else: print('\n'.join(G.rows()))
