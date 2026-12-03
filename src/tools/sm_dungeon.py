# V327: Saltmere's sea-caves as ONE explorable place — the net-menders' hall (the hub), the chasm of rings, the flooded
# galleries (the tide: crates at high water, the floor and its names at low), the grotto under them, the Warden's hall
# and the short way back. Caleb's tomb stays apart. Run: python3 tools/sm_dungeon.py [splice]
import sys, json
from dg_common import Grid, splice
G=Grid(74,64); f=G.fill; p=G.put
T3,T2,T0=4.8,2.4,0.0
# ── the sea-stair (4.8): down from the churchyard ──
f(6,52,14,61); p(10,62,'S'); p(6,52,'T'); p(14,52,'T'); p(7,60,'t'); G.rise(6,52,14,62,T3)
# the stair down into the hall (4.8 -> 2.4)
f(9,46,11,51); G.ramp(9,46,11,51,'y',T2,T3)
# ── the net-menders' hall (2.4): the hub ──
f(4,22,28,45); G.rise(4,22,28,45,T2)
for x,y in ((10,27),(16,27),(22,27),(10,40),(16,40),(22,40)): p(x,y,'O')
p(13,33,'p'); p(20,30,'c'); p(24,37,'s'); p(18,43,'b'); p(12,23,'k'); p(17,44,'t'); p(27,22,'t')
for x in (5,27): p(x,45,'T')
# the gallery up the west wall (4.8): ivy up; its chest; and across a gap, the nets-loft
f(4,23,7,30); G.raised.insert(0,(4,23,7,30,T3)); p(8,26,'|'); p(4,23,'C')
p(5,31,'^'); p(4,31,'#'); p(6,31,'#'); p(7,31,'#'); f(4,32,6,33); p(7,32,'#'); p(7,33,'#'); G.raised.insert(0,(4,31,6,33,T3)); p(4,33,'C'); p(6,32,'t')
# the alcove the hall's quiet opens: the first key
f(1,36,2,38); p(1,37,'C'); f(3,36,3,38,'1'); G.rise(1,36,3,38,T2)
# north: the great door and the nave room; the ledger-vault (the names open it)
f(10,12,19,20); p(14,12,'N'); f(14,21,15,21,'G'); p(10,20,'t'); G.rise(10,12,19,21,T2)
f(22,12,28,20); p(25,13,'Q'); f(24,21,26,21,'2'); p(22,12,'T'); p(28,12,'T'); p(27,19,'t'); G.rise(22,12,28,21,T2)
# north-west: the chasm of rings (the Shepherd's Staff), and the nook where a boy's name is cut
f(5,20,6,21); f(1,6,8,19); f(1,11,8,13,'X'); G.rise(1,6,8,21,T2)
p(4,10,'R'); p(6,14,'R'); p(1,7,'n'); p(8,6,'C'); p(5,6,'t')
# ── east: a locked door onto the west ledge of the flooded galleries ──
f(29,30,29,31,'L'); G.rise(29,30,29,31,T2)
WX0,WY0,WX1,WY1=34,10,53,46
f(30,10,33,46); G.rise(30,10,33,46,T2)                     # the west ledge
f(54,10,58,46); G.rise(54,10,58,46,T2)                     # the east ledge
f(WX0,WY0,WX1,WY1)                                         # the galleries' floor (the water)
for x in range(WX0,WX1+1): p(x,28,'D')                     # the roped crates: a bridge at high water
for x,y in ((38,16),(49,16),(38,40),(49,40),(43,22),(44,34)): p(x,y,'O')
p(32,24,'I'); p(55,32,'I')                                 # the bell-posts
p(34,40,'H'); p(34,18,'H'); p(53,16,'H'); p(53,38,'H')     # ladders from the floor up the ledges
p(40,20,'n'); p(47,36,'n'); p(41,33,'n')                   # names on the drowned floor
p(31,12,'t'); p(31,45,'C'); p(30,34,'k'); p(57,45,'C'); p(31,38,'p'); p(56,22,'c'); p(30,10,'T'); p(58,46,'T')
# the dark cave off the west ledge (Deborah's Lantern)
f(31,4,32,9); f(27,3,34,8); G.rise(27,3,34,9,T2); p(28,4,'C'); p(34,7,'t')
# the rope-ledge high over the east ledge (Lydia's Rope)
f(59,10,65,16); G.rise(59,10,65,16,6.0); p(58,13,'q'); p(64,11,'C'); p(65,15,'t')
# under the floor, at low water: the grotto; and the stone they mortared over a name (the Smith's Hammer)
f(47,47,48,47); f(44,48,52,55); p(51,54,'C'); p(45,55,'t'); p(48,51,'b')
p(38,47,'W'); f(36,48,40,50); p(38,49,'n'); p(36,48,'C')
# ── beyond the east ledge: a locked door, a landing, the stair down to the Warden's hall ──
p(59,24,'L'); G.rise(59,24,59,24,T2)
f(60,22,62,26); G.rise(60,22,62,26,T2); p(62,22,'t')
f(60,27,62,32); G.ramp(60,27,62,32,'y',T2,T0)
f(60,33,70,46); p(65,40,'m'); p(68,34,'p')
for x,y in ((63,36),(68,36),(63,43),(68,43)): p(x,y,'O')
f(71,39,71,41,'5'); f(72,39,72,41); p(72,40,'v')
p(69,46,'Y')
# the short way: from the hall, down a passage and along the sea-tunnel to a gate into the sea-stair
f(65,47,66,59); f(28,60,66,61); f(16,60,27,61); G.ramp(16,60,27,61,'x',T3,T0)
f(15,60,15,61,'4'); G.rise(15,60,15,61,T3)
p(40,61,'t'); p(56,60,'T')
G.tall+=[{'r':[1,3,29,47],'h':9.0},{'r':[5,48,15,63],'h':9.6},{'r':[30,3,59,47],'h':10.0},{'r':[59,9,66,17],'h':10.0},
         {'r':[59,18,73,47],'h':7.0},{'r':[35,47,53,56],'h':5.2},{'r':[15,59,28,62],'h':8.6},{'r':[28,47,67,62],'h':4.6}]
NM={'1,7':['A name, scratched into the rock of the nook','Ezra, son of Hanan, a net-mender’s boy. Twelve years old.','Caleb’s ledger had him down as: “one hand, light duty — written off.”','“Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.” — Isaiah 43:1'],
 '40,20':['A name, cut into a mooring-post on the drowned floor','Abigail, who gutted fish on the quay and sang while she did it. Everyone knew her voice.','The ledger: “one, female, wharf. Replaceable.”','“But even the very hairs of your head are all numbered.” — Luke 12:7'],
 '47,36':['Two names, cut together on one stone','Tamsin and Pell, sister and brother, lost in the autumn gale with their father’s boat.','The ledger: “two. Acceptable losses for the season.”','“Are not two sparrows sold for a farthing? and one of them shall not fall on the ground without your Father.” — Matthew 10:29'],
 '41,33':['A name on a weed-grown plaque','A stranger off a foreign ship, washed up on the shingle. No one in Saltmere asked his name.','The brothers buried him anyway, and cut this: “His name is known to God.”','“The Lord knoweth them that are his.” — 2 Timothy 2:19'],
 '38,49':['A name, behind the stone that was mortared over it','Asher, the General’s own clerk, who kept the ledgers for him. He was the first to stop being counted. Caleb did not notice he was gone until the column would not balance.','“I have graven thee upon the palms of my hands.” — Isaiah 49:16']}
TB={'7,60':['A tablet over the sea-stair','Here lie the fisherfolk of Saltmere, who mended the nets and kept the faith.','“Follow me, and I will make you fishers of men.” — Matthew 4:19','(The chapel above is bound. The way to it is down, through the sea-caves under the quay.)'],
 '27,19':['Cut into the lintel of the ledger-vault','This gate was set by the General to keep the town’s accounts. It opens to no key.','The brothers have cut under it: “He calleth his own sheep by name.” — John 10:3','(Every name the ledgers lost is somewhere in these caves.)'],
 '27,22':['Over the ledger-vault gate, on the hall side','Five names the ledgers lost. Read them, every one, and the vault will open.'],
 '31,12':['Scratched on the ledge wall','The tide comes in under the town twice a day, and the crates the brothers roped together ride up on it — a bridge, at high water, between the ledges.','At low water you can walk the floor of the galleries. They say the General hung a bell here once, to call the tide. The bracket is empty now.'],
 '17,44':['Painted on a net-mender’s board','Mend the net while the boat is in. A hole you leave is a fish you lose — and a fish you lose is a supper someone goes without.'],
 '10,20':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains, his ledger at his feet.'],
 '6,32':['Carved into a beam in the nets-loft','The boys jumped the gap to sleep up here in the herring season, out of the reach of the cook. — the brothers'],
 '5,6':['Scratched by the nook, across the chasm','They cut the chasm to keep the thieves out of the lofts. The old men crossed it on a crook and a ring.'],
 '34,7':['Low on the wall of the dark cave','No lamp has burned here since the shadow came in on the tide. The brothers hid what they could where no thief would carry a light.'],
 '65,15':['High on the rope-ledge','From here the harbour-watch could see the tide turn under the whole town. Climb up when you can; it is worth the rope.'],
 '45,55':['In the grotto, under the drowned floor','At the lowest tide of the year the brothers come down here and read the names aloud, one by one, with the water at their feet.'],
 '62,22':['Over the stair down','The Warden waits below. Beyond him, the General’s tomb.'],
 '40,61':['Along the sea-tunnel','The smugglers’ old way, under the quay and up into the sea-stair. The brothers barred it; the lever in the Warden’s hall still lifts the bar.']}
meta={'name':'The Sea-caves of the Net-menders',
 'water':[{'r':[WX0,WY0,WX1,WY1],'hi':2.15,'start':'hi'}],
 'dark':[27,3,34,8],
 'links':"{ '10,62':{to:'world'}, '14,12':{to:'nave'}, '72,40':{to:1,at:[22,5],face:0} }",
 'chests':{'1,37':{'key':1},'57,45':{'key':1},'25,13':{'bosskey':True},'31,45':{'map':True},'51,54':{'compass':True},
           '4,23':{'gold':40,'pot':['potion',1]},'4,33':{'gold':60},'8,6':{'gold':50,'pot':['potion',1]},'28,4':{'gold':90,'pot':['elixir',1]},
           '64,11':{'gold':150,'pot':['potion',2]},'36,48':{'gold':70,'pot':['potion',2]}},
 'gates':"{ '1':{when:'clear',rect:[4,22,28,45],msg:'⛓ The hall falls quiet — the bars over the alcove in the west wall grind up.'},\n            '2':{when:'names',need:5,msg:'⛓ Five names, every one remembered — and the gate of the ledger-vault grinds up into the ceiling.'},\n            '4':{when:'lever',msg:'⛓ The lever drops — far off along the sea-tunnel, the bar over the gate into the sea-stair rattles up. A short way back.'},\n            '5':{when:'clear',rect:[60,33,70,46],msg:'⛓ The Drowned Warden falls. In the east wall a gate grinds up over a stair going down — to the tomb.'} }",
 'rings':{'4,10':{'land':[4,9]},'6,14':{'land':[6,15]}},
 'books':{'12,23':0,'30,34':2},
 'names':NM,'tablets':TB}
if __name__=='__main__':
    G.check((10,61))
    if 'splice' in sys.argv: splice(2,G,meta,(72,41),'-Math.PI/2')
    else: print('\n'.join(G.rows()))
