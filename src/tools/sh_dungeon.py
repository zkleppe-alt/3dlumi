# V333: Shadowmere's barrow as ONE explorable place — the barrow hall (the hub), the dark crypt of the ossuary (as it was:
# roots at its mouth, cracked stone, the ossuary to draw out onto the plate), the storm-guarded treasury, and down a long
# stair the drowned galleries as they were: the tide, the sealed vault, the chamber of the light-shaft and the Drowned
# Warden. Samuel's tomb stays apart. Run: python3 tools/sh_dungeon.py [splice]
import sys
from dg_common import Grid, splice, old, stamp
G=Grid(78,82); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
O0=old(8,0); O1=old(8,1); F0=O0['rows']; F1=O1['rows']
# ── the barrow stair (5.0), west; a stair down east into the hall ──
f(4,12,11,20); p(7,21,'S'); p(4,12,'T'); p(11,12,'T'); p(5,19,'t'); G.rise(4,12,11,21,T3)
f(12,15,17,17); G.ramp(12,15,17,17,'x',T3,T2)
# ── the barrow hall of the fallen knights (2.5): the hub ──
HUB=(18,10,50,34); f(*HUB)
for x,y in ((26,16),(34,16),(42,16),(26,23),(34,23)): p(x,y,'O')
# the sunken barrow (0.9) in the hall's floor: drop in anywhere, a stair out on its south side
G.raised.insert(0,(24,15,36,24,0.9)); G.ramp(29,25,31,28,'y',0.9,T2); p(30,15,'t'); p(25,15,'C')
G.raised.insert(0,(18,10,23,13,7.0)); p(24,12,'q'); p(18,10,'C'); p(23,10,'t')               # the banner-loft (Lydia's Rope)
f(40,26,50,28,'X'); f(39,29,39,34,'#'); p(45,29,'R'); p(43,25,'R'); p(49,34,'C'); p(40,34,'t')   # the sunken grave, and the corner past it (the staff)
G.rise(*HUB,T2)
p(30,20,'p'); p(38,13,'c'); p(28,29,'s'); p(22,25,'c'); p(19,33,'k'); p(36,10,'t'); p(18,34,'T'); p(50,10,'T')
f(52,14,53,16); p(53,15,'C'); f(51,14,51,16,'2'); G.rise(51,14,53,16,T2)                      # the alcove the hall's quiet opens: the map
f(29,1,38,8); p(33,1,'N'); f(33,9,34,9,'G'); p(29,8,'t'); G.rise(29,1,38,9,T2)                 # the great door and the nave room
stamp(G,F0,36,5,40,9,6,0); G.rise(42,5,46,9,T2)                                               # the treasury: a storm across it, ash in its door
# ── the crypt of the ossuary (2.5), as it was ──
stamp(G,F0,0,24,15,34,0,0); f(16,28,17,28); G.rise(0,24,17,34,T2)
# ── the drowned galleries (0): a locked door, a long stair, then the galleries as they were ──
f(34,35,36,35,'L'); G.rise(34,35,36,35,T2)
f(34,36,36,42); G.ramp(34,36,36,41,'y',T2,T0)
DX,DY=26,32
stamp(G,F1,0,11,49,45,DX,DY)
for r in O1['raised']:
    a,b,c,d=r['r']; G.raised.insert(0,(a+DX,b+DY,c+DX,d+DY,r['h']))
for y in range(DY+33,DY+43):   # the galleries' gates '1' and '2' are '5' and '6' here (the hub has its own)
    for x in range(G.W):
        if G.g[y][x]=='1': G.g[y][x]='5'
        elif G.g[y][x]=='2': G.g[y][x]='6'
G.tall+=[{'r':[3,11,18,22],'h':9.6},{'r':[17,9,51,35],'h':11.0},{'r':[28,0,39,9],'h':5.6},{'r':[41,4,47,9],'h':5.0},
         {'r':[50,13,54,17],'h':5.0},{'r':[0,23,18,35],'h':6.0},{'r':[33,35,37,43],'h':6.4},{'r':[30,44,75,64],'h':6.4},{'r':[40,65,60,73],'h':5.4}]
sh=lambda k:'%d,%d'%tuple(a+b for a,b in zip(map(int,k.split(',')),(DX,DY)))
TB={'5,19':O0['tablets']['17,25'],'9,24':O0['tablets']['9,24'],'36,10':O0['tablets']['32,25'],'31,20':O0['tablets']['37,21'],
 '29,8':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General among the knights he lost.'],
 '30,15':['In the sunken barrow','The knights who fell at the ford lie here together, under the floor of the hall, so that the living walk over them every day and do not forget.'],
 '23,10':['High in the banner-loft','The banners of the fallen hung here, one for every knight. The brothers took them down when they would not stop moving.'],
 '40,34':['Past the sunken grave','The floor gave way over a knight’s grave. The brothers crossed on a ring and a crook, and left his sword where it lay.']}
for k in ('17,13','6,30','21,39'): TB[sh(k)]=O1['tablets'][k]
meta={'name':'The Barrow of the Fallen Knights',
 'dark':O0['dark'],
 'water':[{'r':[O1['water'][0]['r'][0]+DX,O1['water'][0]['r'][1]+DY,O1['water'][0]['r'][2]+DX,O1['water'][0]['r'][3]+DY],'hi':2.15,'start':'hi'}],
 'links':"{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '%s':{to:1,at:[22,5],face:0} }"%sh('24,45'),
 'chests':{'8,34':{'key':1},'53,15':{'map':True},sh('43,26'):{'compass':True},sh('47,13'):{'bosskey':True},
           '45,5':{'gold':180,'pot':['potion',2]},'25,15':{'gold':90,'pot':['potion',1]},'18,10':{'gold':120,'pot':['potion',2]},'49,34':{'gold':90,'pot':['elixir',1]}},
 'gates':"{ '1':{when:'plates',cells:['9,28'],msg:'⛓ The ossuary settles on the plate — and under the floor a chain runs, and the bars over the little alcove in the south wall grind up.'},\n            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The barrow hall falls quiet — the bars over the alcove in the east wall grind up.'},\n            '4':{when:'relic',msg:'🫒 You touch the oil to the seal — the knights’ seal, a sword and a crown. It drinks it, and goes dark, and the vault gate grinds up into the roof.'},\n            '5':{when:'clear',rect:[%d,%d,%d,%d],msg:'⛓ The Drowned Warden falls. In the south wall a gate grinds up on the chamber of the light-shaft.'},\n            '6':{when:'sun',disc:'%s',msg:'☀ The light strikes the sun-disc full on — and the gate over the stair going down grinds up. To the tomb.'} }"%(4+DX,25+DY,44+DX,32+DY,sh('32,39')),
 'roots':{'14,28':{}}, 'pull':{'1,28':True},
 'storms':{'42,8':'e'},
 'suns':{sh('15,41'):'n'}, 'mirrors':{sh('15,35'):1}, 'brackets':{sh('32,35'):0},
 'rings':{'45,29':{'land':[45,30]},'43,25':{'land':[43,24]}},
 'books':{'19,33':0,sh('16,13'):2},
 'tablets':TB}
if __name__=='__main__':
    G.check((7,20))
    if 'splice' in sys.argv: splice(8,G,meta,tuple(map(int,sh('24,44').split(','))),'Math.PI')
    else: print('\n'.join(G.rows()))
