# V334: Hellgate's ossuary as ONE explorable place — the pilgrims' hall (the hub), the chasm crypt (as it was: rings, the
# ossuary onto the plate, ash drifted in its mouth), the dark treasury behind roots, and down a long stair the void
# galleries as they were: the storm and its rods, the tide, the trumpet's vault, the chamber of the light-shaft and the
# Void Warden. Michael's tomb stays apart. Run: python3 tools/hg_dungeon.py [splice]
import sys
from dg_common import Grid, splice, old, stamp
G=Grid(78,82); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
O0=old(9,0); O1=old(9,1); F0=O0['rows']; F1=O1['rows']
# ── the ossuary stair (5.0), west; a stair down east into the hall ──
f(4,12,11,20); p(7,21,'S'); p(4,12,'T'); p(11,12,'T'); p(5,19,'t'); G.rise(4,12,11,21,T3)
f(12,15,17,17); G.ramp(12,15,17,17,'x',T3,T2)
# ── the pilgrims' hall (2.5): the hub ──
HUB=(18,10,50,34); f(*HUB)
for x,y in ((26,16),(34,16),(42,16),(26,23),(34,23)): p(x,y,'O')
G.raised.insert(0,(18,10,23,13,7.0)); p(24,12,'q'); p(18,10,'C'); p(23,10,'t')               # the bell-loft (Lydia's Rope)
G.raised.insert(0,(40,10,50,24,4.5)); G.ramp(35,20,39,22,'x',T2,4.5); p(39,13,'|')
G.rise(*HUB,T2)
p(30,20,'p'); p(38,13,'c'); p(28,29,'s'); p(22,25,'c'); p(19,33,'k'); p(36,10,'t'); p(18,34,'T'); p(50,10,'T')
f(52,14,53,16); p(53,15,'C'); f(51,14,51,16,'2'); G.rise(51,14,53,16,4.5)                      # the alcove the hall's quiet opens: the map
f(29,1,38,8); p(33,1,'N'); f(33,9,34,9,'G'); p(29,8,'t'); G.rise(29,1,38,9,T2)                 # the great door and the nave room
stamp(G,F0,36,5,40,9,6,0); G.rise(42,5,46,9,4.5)                                               # the treasury: dark, roots in its door
p(40,35,'W'); f(38,36,42,38); p(38,38,'C'); p(42,37,'t'); G.rise(38,35,42,38,T2)                  # the walled-up pilgrim (the Smith's Hammer)
# ── the chasm crypt (2.5), as it was ──
stamp(G,F0,0,24,15,34,0,0); f(16,28,17,28); G.rise(0,24,17,34,T2)
# ── the void galleries (0): a locked door, a long stair, then the galleries as they were ──
f(34,35,36,35,'L'); G.rise(34,35,36,35,T2)
f(34,36,36,42); G.ramp(34,36,36,41,'y',T2,T0)
DX,DY=26,32
stamp(G,F1,0,11,49,45,DX,DY)
for r in O1['raised']:
    a,b,c,d=r['r']; G.raised.insert(0,(a+DX,b+DY,c+DX,d+DY,r['h']))
REN={'1':'5','2':'6','3':'7'}   # the galleries' gates are 5, 6, 7 here (the hub and the chasm crypt have 1 and 2)
for y in range(DY+11,DY+46):
    for x in range(DX,G.W):
        if G.g[y][x] in REN: G.g[y][x]=REN[G.g[y][x]]
G.tall+=[{'r':[3,11,18,22],'h':9.6},{'r':[17,9,51,35],'h':11.0},{'r':[28,0,39,9],'h':5.6},{'r':[41,4,47,9],'h':5.0},
         {'r':[50,13,54,17],'h':5.0},{'r':[0,23,18,35],'h':6.0},{'r':[33,35,37,43],'h':6.4},{'r':[30,44,75,64],'h':6.4},{'r':[40,65,60,73],'h':5.4}]
sh=lambda k:'%d,%d'%tuple(a+b for a,b in zip(map(int,k.split(',')),(DX,DY)))
TB={'5,19':O0['tablets']['17,25'],'11,25':O0['tablets']['11,25'],'36,10':O0['tablets']['32,25'],'31,20':O0['tablets']['37,21'],
 '29,8':['Over the stair to the nave','The brothers’ resting-room is above, and above that the desecrated nave — where the shadow hangs the General.'],
 '23,10':['High in the bell-loft','The pilgrims’ bell hung here, rung once for every pilgrim who reached the city. It has not rung in fifteen years.'],
 '42,37':['Inside the walled tomb','A pilgrim who came the whole way on foot and died at the gate. The brothers walled him in with what he carried: a little coin, a scrip, a psalter.']}
for k in ('17,13','6,30','27,38'): TB[sh(k)]=O1['tablets'][k]
meta={'name':'The Ossuary of the Pilgrims',
 'dark':[42,5,46,8],
 'water':[{'r':[O1['water'][0]['r'][0]+DX,O1['water'][0]['r'][1]+DY,O1['water'][0]['r'][2]+DX,O1['water'][0]['r'][3]+DY],'hi':2.15,'start':'hi'}],
 'links':"{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '%s':{to:1,at:[22,5],face:0} }"%sh('24,45'),
 'chests':{'4,34':{'key':1},'53,15':{'map':True},sh('44,27'):{'compass':True},sh('47,13'):{'bosskey':True},
           '45,5':{'gold':220,'pot':['potion',2]},'18,10':{'gold':150,'pot':['potion',2]},sh('1,16'):{'gold':200,'pot':['potion',2]},'38,38':{'gold':120,'pot':['elixir',1]}},
 'gates':"{ '1':{when:'plates',cells:['5,25'],msg:'⛓ The ossuary grinds onto the plate — and the bars over the little alcove in the south wall go up.'},\n            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The pilgrims’ hall falls quiet — the bars over the alcove in the east wall grind up.'},\n            '4':{when:'relic',msg:'🎺 One note on the trumpet — clear, and long, and it does not echo. The vault gate goes up as if it had been waiting for it.'},\n            '5':{when:'clear',rect:[%d,%d,%d,%d],msg:'⛓ The Void Warden falls. In the south wall a gate grinds up on the chamber of the light-shaft.'},\n            '6':{when:'sun',disc:'%s',msg:'☀ The light strikes the sun-disc — and the gate over the stair going down grinds up. To the tomb.'},\n            '7':{when:'rods',msg:'⚡ The third rod takes the charge — and the little gate in the west wall rattles up.'} }"%(4+DX,21+DY,44+DX,32+DY,sh('29,35')),
 'roots':{'44,9':{}},
 'storms':{sh('4,20'):'e'},
 'suns':{sh('33,41'):'w'}, 'mirrors':{sh('16,35'):1}, 'brackets':{sh('16,41'):0},
 'rings':{'4,24':{'land':[5,24]},'12,30':{'land':[11,30]}},
 'books':{'19,33':0,sh('16,13'):2},
 'tablets':TB}
if __name__=='__main__':
    G.check((7,20))
    if 'splice' in sys.argv: splice(9,G,meta,tuple(map(int,sh('24,44').split(','))),'Math.PI')
    else: print('\n'.join(G.rows()))
