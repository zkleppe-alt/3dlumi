# V331: Ashfield's cellars as ONE explorable place — the cellar hall (the hub), the ember-walk (as it was), the drifted
# chest-room, the old fall in the hall's floor (the staff), and down a long stair the burnt galleries as they were: the
# breathing floors, the three wind-vanes, the crumbling ledge, the vault, and the Charred Warden. Gideon's tomb stays apart.
# Run: python3 tools/af_dungeon.py [splice]
import sys
from dg_common import Grid, splice, old, stamp
G=Grid(78,76); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
O0=old(6,0); O1=old(6,1); F0=O0['rows']; F1=O1['rows']
# ── the cellar stair (5.0), west; a stair down east into the hall ──
f(4,12,11,20); p(7,21,'S'); p(4,12,'T'); p(11,12,'T'); p(5,19,'t'); G.rise(4,12,11,21,T3)
f(12,15,17,17); G.ramp(12,15,17,17,'x',T3,T2)
# ── the cellar hall (2.5): the hub ──
HUB=(18,10,50,34); f(*HUB)
for x,y in ((26,16),(34,16),(42,16),(26,23),(34,23)): p(x,y,'O')
G.raised.insert(0,(18,10,23,13,7.0)); p(24,12,'q'); p(18,10,'C'); p(23,10,'t')               # the bellows-loft (Lydia's Rope)
f(40,26,50,28,'X'); f(39,29,39,34,'#'); p(45,29,'R'); p(43,25,'R'); p(49,34,'C'); p(40,34,'t')                    # the old fall, and the corner past it (the staff)
G.rise(*HUB,T2)
p(30,20,'p'); p(38,13,'c'); p(28,29,'s'); p(22,25,'c'); p(19,33,'k'); p(36,10,'t'); p(18,34,'T'); p(50,10,'T')
f(52,14,53,16); p(53,15,'C'); f(51,14,51,16,'2'); G.rise(51,14,53,16,T2)                      # the alcove the hall's quiet opens: the map
f(29,1,38,8); p(33,1,'N'); f(33,9,34,9,'G'); p(29,8,'t'); G.rise(29,1,38,9,T2)                 # the great door and the nave room
f(42,4,46,8); p(44,4,'C'); p(42,8,'t'); p(44,9,'a'); G.rise(42,4,46,9,T2)                     # the drifted chest-room (Gideon's Horn)
f(51,24,51,25); f(52,24,58,31); G.rise(51,24,58,31,T2); p(58,24,'C'); p(52,31,'t'); p(56,27,'b')   # the coal-store (Deborah's Lantern)
# ── the ember-walk (2.5), as it was ──
stamp(G,F0,3,24,15,32,0,0); f(16,31,17,31); G.rise(3,24,17,32,T2)
# ── the burnt galleries (0): a locked door, a long stair, then the galleries as they were ──
f(34,35,36,35,'L'); G.rise(34,35,36,35,T2)
f(34,36,36,42); G.ramp(34,36,36,41,'y',T2,T0)
DX,DY=26,32
stamp(G,F1,0,11,48,40,DX,DY)
for r in O1['raised']:
    a,b,c,d=r['r']; G.raised.insert(0,(a+DX,b+DY,c+DX,d+DY,r['h']))
G.tall+=[{'r':[3,11,18,22],'h':9.6},{'r':[17,9,51,35],'h':11.0},{'r':[28,0,39,9],'h':5.6},{'r':[41,3,47,9],'h':5.0},
         {'r':[50,13,59,32],'h':5.6},{'r':[2,23,18,33],'h':6.0},{'r':[33,35,37,43],'h':6.4},{'r':[26,43,75,64],'h':7.0}]
TB={'5,19':O0['tablets']['17,25'],'10,32':O0['tablets']['10,32'],'36,10':O0['tablets']['30,21'],
 '29,8':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains still warm.'],
 '23,10':['High in the bellows-loft','The great bellows that warmed the cellars hung from here. The rope is gone; the hook is not.'],
 '40,34':['Past the old fall in the floor','The floor went in the year of the fire and took the wine-racks with it. The cellarer crossed on a ring and a crook to save what he could.'],
 '42,8':['In the drifted room','The ash blew in under the door and drifted, and nobody has had breath enough to clear it since.'],
 '52,31':['Low in the coal-store','No lamp since the fires went wrong. The cellarers kept their coin under the coal, where only a lamp would find it.'],
 '32,54':O1['tablets']['6,22'],'47,67':O1['tablets']['21,35']}
emb={}
for k,v in O0['embers'].items(): emb[k]=v
for k,v in O1['embers'].items(): emb[str(int(k)+DY)]=v
meta={'name':'The Cellars of the Hearth-folk',
 'dark':[52,24,58,31],
 'links':"{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '%d,%d':{to:1,at:[22,5],face:0} }"%(24+DX,40+DY),
 'chests':{'8,24':{'key':1},'53,15':{'map':True},'%d,%d'%(44+DX,12+DY):{'compass':True},'%d,%d'%(47+DX,24+DY):{'bosskey':True},
           '18,10':{'gold':120,'pot':['potion',2]},'49,34':{'gold':70,'pot':['potion',1]},'44,4':{'gold':120,'pot':['potion',2]},'58,24':{'gold':90,'pot':['elixir',1]}},
 'gates':"{ '1':{when:'clear',rect:[%d,%d,%d,%d],msg:'⛓ The Charred Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},\n            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The cellar hall falls quiet — the bars over the alcove in the east wall grind up.'},\n            '4':{when:'vanes',msg:'🌬 The last vane turns, and all three draw together — the smoke goes up out of the galleries like a breath let out, and in the east wall the vault gate grinds up.'} }"%(4+DX,12+DY,44+DX,32+DY),
 'embers':emb,
 'rings':{'45,29':{'land':[45,30]},'43,25':{'land':[43,24]}},
 'books':{'19,33':0,'%d,%d'%(17+DX,13+DY):2},
 'tablets':TB}
if __name__=='__main__':
    G.check((7,20))
    if 'splice' in sys.argv: splice(6,G,meta,(24+DX,39+DY),'Math.PI')
    else: print('\n'.join(G.rows()))
