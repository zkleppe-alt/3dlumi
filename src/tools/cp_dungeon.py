# V330: Crystalpeak's crypts as ONE explorable place — the frost hall (the hub), the penance-walk of sheet ice (as it was),
# the sun-court (the Sun Mirror, from Dusthaven), and down a long stair the frozen falls as they were: the ice-field, the
# ledges, Lydia's Rope over the pulley for the great key, and the Frostbound Warden. Lydia's tomb stays apart.
# Run: python3 tools/cp_dungeon.py [splice]
import sys
from dg_common import Grid, splice, old, stamp
G=Grid(80,80); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
F0=old(5,0)['rows']; F1=old(5,1)['rows']
# ── the crypt stair (5.0), in from the west; a stair down east into the hall ──
f(4,20,11,28); p(7,29,'S'); p(4,20,'T'); p(11,20,'T'); p(5,27,'t'); G.rise(4,20,11,29,T3)
f(12,23,17,25); G.ramp(12,23,17,25,'x',T3,T2)
# ── the frost hall (2.5): the hub ──
HUB=(18,10,50,40); f(*HUB)
for x,y in ((25,17),(34,17),(43,17),(25,33),(34,33),(43,33)): p(x,y,'O')
G.raised.insert(0,(18,13,21,20,T3)); p(22,17,'|'); p(18,13,'C'); p(21,13,'t')          # the west gallery, up the ivy
G.raised.insert(0,(44,11,50,15,7.0)); p(43,13,'q'); p(50,11,'C'); p(44,11,'t')          # the bell-ringers' perch (Lydia's Rope)
G.rise(*HUB,T2)
p(30,24,'p'); p(38,28,'c'); p(28,36,'s'); p(41,22,'b'); p(19,39,'k'); p(46,40,'t'); p(18,40,'T'); p(50,40,'T')
f(52,20,53,22); p(53,21,'C'); f(51,20,51,22,'2'); G.rise(51,20,53,22,T2)                # the alcove the hall's quiet opens: the map
f(29,1,38,8); p(33,1,'N'); f(33,9,34,9,'G'); p(29,8,'t'); G.rise(29,1,38,9,T2)           # the great door and the nave room
# the bone-crypt off the east wall, where no lamp burns (Deborah's Lantern)
f(51,30,51,31); f(52,27,58,34); G.rise(51,27,58,34,T2); p(58,27,'C'); p(52,34,'t'); p(56,31,'p')
# the walled-up tomb in the south wall (the Smith's Hammer)
p(28,41,'W'); f(26,42,30,44); p(26,44,'C'); p(30,43,'t'); G.rise(26,41,30,44,T2)
# ── the penance-walk (2.5): the old ice-crypt, as it was ──
stamp(G,F0,4,24,15,32,0,9); f(16,37,17,37); G.rise(4,33,17,41,T2)
# ── the sun-court (0), down a short stair from the hall's north-west: a shaft of noon, a bracket, a disc ──
f(4,4,11,12); f(12,11,17,12); G.ramp(12,11,17,12,'x',T0,T2)
p(6,12,'U'); p(6,6,'e'); p(11,6,'o'); f(8,3,8,3,'3'); f(7,1,9,2); p(7,1,'C'); p(9,1,'t'); p(4,4,'T'); p(10,9,'t')
# ── the frozen falls (0): a locked door, a long stair, then the falls as they were ──
f(40,41,41,41,'L'); G.rise(40,41,41,41,T2)
f(40,42,41,47); G.ramp(40,42,41,47,'y',T2,T0)
DX,DY=30,36
stamp(G,F1,4,12,45,40,DX,DY)
for r in old(5,1)['raised']:
    a,b,c,d=r['r']; G.raised.insert(0,(a+DX,b+DY,c+DX,d+DY,r['h']))
f(40,47,41,47)
G.tall+=[{'r':[3,19,18,30],'h':9.6},{'r':[17,9,51,41],'h':11.0},{'r':[28,0,39,9],'h':5.6},{'r':[3,32,18,42],'h':6.0},
         {'r':[3,0,18,13],'h':6.4},{'r':[50,19,59,35],'h':5.6},{'r':[25,41,31,45],'h':5.0},{'r':[39,41,42,48],'h':6.4},
         {'r':[34,48,75,68],'h':8.2}]
TB={'5,27':['Cut into the wall at the foot of the crypt stair','Here lie the pilgrims and the brothers of Crystalpeak, who climbed the mountain to pray and were carried down it to sleep.','“Not by works of righteousness which we have done, but according to his mercy he saved us.” — Titus 3:5','(The cathedral above is bound. The way to it is down, through the crypts.)'],
 '46,40':['Scratched in the frost on a tomb','The ice-floor was the brothers’ penance-walk. They say you cannot cross it by striving — only by letting go, and going where it carries you.'],
 '29,8':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains of ice.'],
 '21,13':['On the gallery rail','The choir sang from up here at the midnight office. The ivy came after; nobody had the heart to cut it.'],
 '44,11':['High on the bell-ringers’ perch','The ropes are long gone. The brothers climbed up here on Lydia’s rope to ring for the dead — she let them, and never climbed it herself.'],
 '52,34':['Low in the bone-crypt','No lamp since the frost came. The brothers laid the oldest bones here, and their candles, and what little they had.'],
 '30,43':['Inside the walled tomb','A pilgrim who died on the mountain with no name and no coin. The brothers walled him in their own row, and kept their gold with him.'],
 '10,9':['A tablet beside the shaft','At noon the sun comes straight down the shaft. The bracket by the north wall held a mirror once — Dusthaven made it.'],
 '9,1':['Behind the gate of light','“Then spake Jesus again unto them, saying, I am the light of the world.” — John 8:12'],
 '36,66':['Scratched deep in the ice by the falls','Every night she came down here and climbed. Every night she fell back. In the morning there was blood on the ice and she went up to the cathedral and preached as if nothing had happened.','There is a pulley over the high ledge. The brothers hung it there for the rope. She would never use it. She said a rope was for people who had not earned the top.'],
 '51,71':['A tablet over the tomb-stair','Below lies the General, who was forgiven, and would not believe it, and paid and paid.']}
meta={'name':'The Frost-crypts of the Mountain',
 'dark':[52,27,58,34],
 'links':"{ '7,29':{to:'world'}, '33,1':{to:'nave'}, '54,76':{to:1,at:[22,5],face:0} }",
 'chests':{'12,33':{'key':1},'53,21':{'map':True},'66,50':{'compass':True},'73,49':{'bosskey':True},
           '18,13':{'gold':50,'pot':['potion',1]},'50,11':{'gold':120,'pot':['potion',2]},'58,27':{'gold':90,'pot':['elixir',1]},
           '26,44':{'gold':80,'pot':['potion',1]},'7,1':{'gold':130,'pot':['elixir',1]}},
 'gates':"{ '1':{when:'clear',rect:[34,48,74,68],msg:'⛓ The Frostbound Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},\n            '2':{when:'clear',rect:[18,10,50,40],msg:'⛓ The frost hall falls quiet — the bars over the alcove in the east wall grind up.'},\n            '3':{when:'sun',disc:'11,6',msg:'☀ The light strikes the disc full on — and the little gate in the north wall grinds up.'} }",
 'suns':{'6,12':'n'},
 'brackets':{'6,6':0},
 'rings':{}, 'books':{'19,39':0,'47,49':2},
 'tablets':TB}
if __name__=='__main__':
    G.check((7,28))
    if 'splice' in sys.argv: splice(5,G,meta,(54,75),'Math.PI')
    else: print('\n'.join(G.rows()))
