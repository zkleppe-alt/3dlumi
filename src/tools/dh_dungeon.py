# V329: Dusthaven's cisterns as ONE explorable place — the great cistern (the hub), the mirror court (the sun-disc and its
# two stands), the crumbling gallery over the long passage, and the Hall of the Teacher with its ten images, its empty
# bracket and the Gilded Warden. Josiah's tomb stays apart. Run: python3 tools/dh_dungeon.py [splice]
import sys
from dg_common import Grid, splice
G=Grid(76,70); f=G.fill; p=G.put
T3,T2,T0=5.0,2.5,0.0
# ── the well-stair (5.0) ──
f(8,58,16,65); p(12,66,'S'); p(8,58,'T'); p(16,58,'T'); p(9,64,'t'); G.rise(8,58,16,66,T3)
f(11,52,13,57); G.ramp(11,52,13,57,'y',T2,T3)
# ── the great cistern (2.5): the hub ──
HUB=(6,28,40,51); f(*HUB)
for x,y in ((16,34),(24,34),(32,34),(16,45),(24,45),(32,45)): p(x,y,'O')
# the east walkway (5.0), up a ladder
G.raised.insert(0,(37,34,40,42,T3)); p(36,38,'H'); p(40,42,'C'); p(40,34,'t')
# the caravan-master's perch, high in the north-west of the cistern (Lydia's Rope)
G.raised.insert(0,(9,30,13,33,7.0)); p(14,32,'q'); p(9,30,'C'); p(13,30,'t')
G.rise(*HUB,T2)
p(20,39,'p'); p(28,42,'c'); p(18,48,'s'); p(30,31,'b'); p(7,49,'k'); p(26,51,'t'); p(6,51,'T'); p(40,51,'T')
# the alcove the cistern's quiet opens: the map
f(3,38,4,40); p(3,39,'C'); f(5,38,5,40,'2'); G.rise(3,38,5,40,T2)
# north: the great door and the nave room
f(18,17,27,26); p(22,17,'N'); f(22,27,23,27,'G'); p(18,26,'t'); G.rise(18,17,27,27,T2)
# the dark store under the cistern's south wall (Deborah's Lantern)
f(33,52,34,52); f(28,53,38,57); G.rise(28,52,38,57,T2); p(37,57,'C'); p(28,57,'t')
# ── the mirror court (0): a stair down from the cistern; the sun from the shaft, two stands, the disc ──
f(4,5,16,20); f(7,21,8,27); G.ramp(7,21,8,27,'y',T0,T2)
p(12,18,'U'); p(12,8,'M'); p(6,8,'M'); p(6,16,'o')
f(1,11,2,13); p(1,12,'C'); f(3,11,3,13,'1')
p(15,19,'t'); p(16,6,'p'); p(9,14,'c'); p(4,5,'T'); p(16,5,'T')
p(10,4,'W'); f(8,1,12,3); p(8,1,'C'); p(12,2,'t')
# ── east: a locked door onto the gallery (2.5) over the long passage (0); its crumbling stretch ──
f(41,30,41,31,'L'); G.rise(41,30,41,31,T2)
f(42,29,62,31); G.rise(42,29,62,31,T2); f(50,29,53,31,'%')
f(42,32,62,37); p(44,32,'H'); p(61,32,'H'); p(62,29,'C'); p(43,37,'t'); p(58,35,'p')
for x in (47,55): p(x,37,'O')
# ── the Hall of the Teacher (0): ten images, a sun in the floor of the shaft, the bracket and the stand ──
f(56,38,57,39); f(44,40,70,56)
for x in (50,54,58,62,66): p(x,44,'i'); p(x,52,'i')
p(45,56,'U'); p(45,52,'e'); p(45,44,'M')
p(58,48,'m'); p(52,48,'c'); p(64,48,'c'); p(68,41,'s'); p(47,41,'k'); p(69,55,'t'); p(44,40,'T'); p(70,40,'T')
f(71,47,71,49,'4'); f(72,46,74,50); p(73,48,'Q'); p(74,46,'t')
f(57,57,58,57,'5'); f(56,58,59,62); p(58,62,'v'); p(56,59,'t')
G.tall+=[{'r':[2,27,41,52],'h':10.0},{'r':[7,52,17,67],'h':9.6},{'r':[17,16,28,27],'h':5.6},{'r':[27,51,39,58],'h':5.6},
         {'r':[0,0,17,27],'h':6.0},{'r':[41,28,63,38],'h':7.0},{'r':[43,38,75,63],'h':6.4}]
TB={'9,64':['Cut into the cistern wall, under the well-shaft','Here lie the caravan-folk of Dusthaven, who crossed the sands by the sun and by the stars, and came home to sleep under the well.','“The LORD is my light and my salvation; whom shall I fear?” — Psalm 27:1','(The chapel above is bound. The way to it is down, through the old cisterns.)'],
 '15,19':['A tablet beside the bronze stands','The sun comes down the shafts at noon and the brothers’ mirrors carry it through the dark, room to room.','Ⓐ Turn a stand and its mirror swings to the other slant. Follow the light with your eyes before you follow it with your feet.'],
 '26,51':['Scratched into a pillar of the cistern','When the well went dry the brothers came down with lamps and found the mirrors gone from their stands — melted down, every one, and carried below.','We did not know then what they were melted down for.'],
 '18,26':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in gilt chains.'],
 '40,34':['On the walkway rail','The water-keepers walked this rail at dawn and dusk to read the level on the far wall. It has read “dry” for fifteen years.'],
 '13,30':['High on the caravan-master’s perch','From here he counted the camels in and out by lamplight. The number he scratched last is still there: every one home.'],
 '28,57':['Low in the dark store','No lamp here since the well failed. The caravan-folk kept their water-skins and their savings where the dark would keep them.'],
 '12,2':['Inside the walled-up niche','The brothers bricked this up when the mirrors began to vanish. One they hid in time — they never came back for it.'],
 '43,37':['Scratched along the passage wall','The ledge over the passage has been crumbling since the well went dry. Do not stand on the broken stretch. Do not stop.'],
 '69,55':['Carved under the images, in gold leaf','THE TEACHER OF DUSTHAVEN — A GOOD MAN, A BRAVE MAN, A LAMP FOR THE ROAD.','(Ten of them, each the same: a kindly man in a robe, his lamp held up. Not one of them has wounds in his hands.)'],
 '74,46':['In the vault behind the images','The General kept the great key here, behind the Teacher. The brothers think he did not see the joke.'],
 '56,59':['A tablet over the tomb-stair','Below lies the General, who preached a Christ the people could carry home. They loved him for it. They built this hall for it.']}
meta={'name':'The Cisterns of the Caravan-folk',
 'dark':[28,52,38,57],
 'links':"{ '12,66':{to:'world'}, '22,17':{to:'nave'}, '58,62':{to:1,at:[22,5],face:0} }",
 'chests':{'1,12':{'key':1},'3,39':{'map':True},'62,29':{'compass':True},'73,48':{'bosskey':True},
           '40,42':{'gold':60,'pot':['potion',1]},'9,30':{'gold':150,'pot':['potion',2]},'37,57':{'gold':90,'pot':['elixir',1]},'8,1':{'gold':80,'pot':['potion',1]}},
 'gates':"{ '1':{when:'sun',disc:'6,16',msg:'☀ The light strikes the sun-disc full on — and the bars over the little alcove grind up.'},\n            '2':{when:'clear',rect:[6,28,40,51],msg:'⛓ The cistern falls quiet — the bars over the alcove in the west wall grind up.'},\n            '4':{when:'idols',rect:[44,40,70,56],msg:'☀ The last image comes down in a heap of gilt and plaster — and in the east wall, the vault gate grinds up.'},\n            '5':{when:'clear',rect:[44,40,70,56],msg:'⛓ The Gilded Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'} }",
 'suns':{'12,18':'n','45,56':'n'},
 'mirrors':{'12,8':0,'6,8':1,'45,44':1},
 'brackets':{'45,52':0},
 'rings':{}, 'books':{'7,49':0,'47,41':2},
 'tablets':TB}
if __name__=='__main__':
    G.check((12,64))
    if 'splice' in sys.argv: splice(4,G,meta,(58,61),'Math.PI')
    else: print('\n'.join(G.rows()))
