// ════════════════════════════════════════════════════════════════
//  CATACOMB (V147–V149) — the way into a chapel is DOWN. Beside the chapel, in its churchyard, a mausoleum; its stair goes
//  down into the catacombs where the town's faithful are buried — and, deepest of all, its general. A dungeon in the
//  Ocarina manner, the same every time you play: small keys for locked doors, one map and one compass for the whole of it,
//  sarcophagi to shove onto pressure plates, lamps to light before the first gutters out, a floor that gives way, a
//  mini-boss, and at the bottom the general's tomb — his spirit spars with you (it teaches the parry), asks the doctrine he
//  died defending, and gives you his relic, the dungeon's item. Hearthvale's is the SHEPHERD'S STAFF: a crook that catches
//  iron rings across a chasm and swings you over, pulls levers out of reach, and drags a stone ossuary toward you. With it
//  the way back opens: the boss key, the great door, and the stair up into the chapel's nave, where the guardian waits.
//  Cleansed, the catacombs stay open — candlelit, quiet, the brothers tending the tombs again.
//  Rooms you clear stay cleared; every door you open stays open (GAME.S.cata[town]).
//  Layout legend:  # rock · . floor · , open archway · S the stair out (to the churchyard) · v a stair down · u a stair up
//   N the stair up into the nave · L locked door (small key) · G the great door (boss key) · 1-9 iron gates (the floor's rules)
//   C chest · Q the great chest (the boss key) · T sarcophagus · A the general's tomb · B a stone ossuary you push (or pull)
//   P pressure plate · O pillar · l lamp · t tablet · k lectern (the brothers' records) · X chasm · R an iron ring on a post
//   Y lever · K cracked floor (it gives way) · p c b s demons on their posts (pouncer, clawer, brute, spitter) · m the Warden
//  CATACOMB.attach(world, {town, door, td, C, nave(), cleansed()})  ·  levels 'cata<town>:<n>'
// ════════════════════════════════════════════════════════════════
const CATACOMB=(function(){
  const LV={ 0:[
  /* V324: Hearthvale's catacombs as ONE explorable place (tools/hv_dungeon.py): a great hall of the shepherds with galleries and a sunken
     bone-court, wings off it to be done in any order, ledges and ivy and ladders between the tiers, a long stair down into the deep;
     only the General's tomb is its own room. Earlier tools open more later: cracked stone (the Smith's Hammer), a dark corner
     (Deborah's Lantern), a high ledge (Lydia's Rope). */
  { name:'The Ossuary of the Shepherds', fog:[7,34], noNook:true, rows:[
'########################################################################',
'####################################.C.t.###############################',
'####################################.....###############################',
'####################################.....###############################',
'####################################..q.....XXXXX.......T###############',
'####################################........XXXXX........###############',
'################T.............T#####........XXXXX....Q...###############',
'################.......N.......#####..t.....XXXXX........###############',
'################...............#####........XXXXXR.......###############',
'################..O.........O..#####........XXXXX........###############',
'################...............#####........XXXXX........###############',
'################...............#####........XXXXX........###############',
'################...............#####.......RXXXXX........###############',
'################...............#####........XXXXX.....Y..###############',
'################..O.........O..#####........XXXXX........###############',
'################.........t.....#####........XXXXX........###############',
'################...............#####........XXXXX.......T###############',
'######################GG################LL############55################',
'############...............................................#############',
'############..............................................C#############',
'#####...........T..........................................#############',
'#####.C..t........O.....O.....O.....O.....O.....O.....O....#############',
'#####.....................s................................#############',
'#####......................................................#############',
'#####.............................................c....|...#############',
'#####T.....................................................#############',
'############..........T......O.....H.....O.................##.........T#',
'############...............................................##..........#',
'############...............................................##......P...#',
'############..................................C............##..B.......#',
'##T.......T#........p..........t...C.......................,,..........#',
'##.........#................................t..............,,..........#',
'##..l......#...|...........................................,,..........#',
'##.........#...............................................##.....c....#',
'##.....b...#.................O...........O.................##..........#',
'##.........#..........T.........................T..........##..........#',
'##.........,...............................................##..........#',
'##.........,...............................................##..B....P..#',
'##.......l.,..................................p............##..........#',
'##.........#......O.....O.....O.....O.....O.....O.....O....##..........#',
'##.........#....T.....................................T....##.........T#',
'##.........#...............................................#####222#####',
'##.........#.......................H.......................##.........##',
'##..l......###################...........#########LLLL#######.........##',
'##........T###################...........#########....#######....C....##',
'#####333######################...........#########....##################',
'##.........###############T.................T#####....###########..v..##',
'##....C....###############...................#####....###########.....##',
'######W###################...O...........O...#####....###########.....##',
'###.......################...................#####....############111###',
'###.C...t.################...................##T.........TXXXXX.......T#',
'###.......################...................##.v.........XXXXX........#',
'###...T...################...................##........p..XXXXX........#',
'##########################...O...........O...##...........=====........#',
'##########################...................##...........=====...m....#',
'##########################.....t.......k.....#####,##.....=====........#',
'##########################T.................T###..........XXXXX........#',
'###################################S############.C..t.....XXXXX........#',
'################################################..........XXXXX.......T#',
'########################################################################'],
    raised:[{"r": [36, 1, 40, 3], "h": 6.4}, {"r": [26, 43, 44, 57], "h": 4.8}, {"r": [12, 19, 14, 33], "h": 4.8}, {"r": [5, 20, 11, 25], "h": 4.8}, {"r": [56, 19, 58, 27], "h": 4.8}, {"r": [44, 28, 47, 31], "h": 3.3}, {"r": [29, 26, 41, 34], "h": 0.0}, {"r": [12, 18, 58, 42], "h": 2.4}, {"r": [2, 30, 11, 52], "h": 2.4}, {"r": [59, 26, 70, 44], "h": 2.4}, {"r": [16, 6, 30, 17], "h": 2.4}, {"r": [36, 4, 56, 17], "h": 2.4}, {"r": [50, 43, 53, 43], "h": 2.4}],
    ramps:[{"r": [50, 44, 53, 49], "axis": "y", "h0": 2.4, "h1": 0.0}],
    tall:[{"r": [26, 43, 44, 57], "h": 9.2}, {"r": [2, 17, 70, 45], "h": 9.6, "gallery": 7.0}, {"r": [16, 4, 30, 17], "h": 7.0}, {"r": [36, 0, 56, 17], "h": 10.2}, {"r": [50, 44, 53, 49], "h": 7.4}, {"r": [47, 49, 70, 58], "h": 8.5, "deep": true}], dark:[48,56,52,58],
    links:{ '35,57':{to:'world'}, '23,7':{to:'nave'}, '67,46':{to:1,at:[28,5],face:0}, '48,51':{to:1,at:[52,35],face:Math.PI} },
    chests:{ '35,30':{compass:true}, '58,19':{map:true}, '6,47':{key:1}, '65,44':{key:1}, '53,6':{bosskey:true},
             '46,29':{gold:40,pot:['potion',1]}, '6,21':{gold:60}, '4,50':{gold:120,pot:['greaterPotion',1]}, '37,1':{gold:150,pot:['potion',2]}, '49,57':{gold:90,pot:['elixir',1]} },
    gates:{ '1':{when:'clear',rect:[63,50,70,58],msg:'⛓ The Warden falls. Behind you, a gate grinds up on a stair going down — to the tomb.'},
            '2':{when:'plates',cells:['67,28','68,37'],msg:'⛓ Both ossuaries sit home — the bars at the end of the plate-hall grind up.'},
            '3':{when:'lamps',msg:'🕯 All three burn together — the gate at the end of the lamp-crypt lifts.'},
            '5':{when:'lever',msg:'⛓ The lever drops — the bars in the south wall of the island lift: a short way back into the great hall.'} },
    rings:{ '49,8':{land:[50,8]}, '43,12':{land:[42,12]} },
    books:{ '39,55':0, '19,15':2 },
    tablets:{ '31,55':['A stone, cut deep and worn soft by hands','Here sleep the shepherds of Hearthvale, who kept the flock and kept the faith.','“I am the good shepherd: the good shepherd giveth his life for the sheep.” — John 10:11'],
              '31,30':['Cut into the floor of the bone-court','Here the brothers laid the bones when the shelves were full, and sang over them, and went up again into the light.','“Can these bones live? O Lord God, thou knowest.” — Ezekiel 37:3'],
              '44,31':['On the shepherds’ dais, worn by knees','Here the shepherds knelt at lambing-time, and asked for one more year.','“He shall feed his flock like a shepherd: he shall gather the lambs with his arm.” — Isaiah 40:11'],
              '9,21':['Scratched in the alcove wall, low, as if by someone sitting','I came up the ivy to hide from the dark. It found everyone else. It never thought to look up.','“I will lift up mine eyes unto the hills, from whence cometh my help.” — Psalm 121:1'],
              '38,7':['A tablet by the chasm','Our General was laid to rest far below us, with his crook beside him. He kept this flock to the end.','The great key is kept across this gap. Only a shepherd’s crook will take you over.'],
              '25,15':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs him in chains.'],
              '8,50':['In the walled-up vault','We bricked this up when the shadow came, with the last of the lamp-oil and the brothers’ savings. Whoever breaks in: use it well.','“Lay up for yourselves treasures in heaven.” — Matthew 6:20'],
              '39,1':['High on the rope-ledge, where the bell-ringer sat','From up here you could see the whole flock of the dead at once, and count them, and none were missing.'],
              '52,57':['In the dark corner, where the lamps never reached','We kept a little store down here for the brother who would not come up again. He did not need it, in the end.'] } },
  { name:'The General’s Tomb', rows:[
'#########################################################',
'#########################################################',
'#########################################################',
'######################T.....u.....T######################',
'######################.............######################',
'######################.............######################',
'######################.............######################',
'######################.............######################',
'######################.............######################',
'######################.............######################',
'##########################,,,,,##########################',
'####################F...............F####################',
'####################.................####################',
'####################..O..O.....O..O..####################',
'####################.................####################',
'####################.k.............t.####################',
'####################.................####################',
'####################..O..O.....O..O..####################',
'####################.................####################',
'####################.................####################',
'##########################,,,,,##########################',
'########################....O....########################',
'#######################...........######....XXXX......T##',
'######################O...........O#####....XXXX.......##',
'#####################...............####....XXXX.......##',
'####################...l.........l...###....XXXX.R.....##',
'####################.................###....XXXX.......##',
'####################........A........###....XXXX.......##',
'####################.................,,,....XXXX.......##',
'###################.O...............O,,,....XXXX.......##',
'####################.................,,,....XXXX.......##',
'####################.................###....XXXX.......##',
'####################.................###....XXXX.......##',
'####################...l.........l...###..R.XXXX.......##',
'#####################...............####....XXXX.......##',
'######################O...........O#####....XXXX.......##',
'#######################...........######T...XXXX.....u.##',
'########################....O....########################',
'############################.############################',
'#########################################################',
'#########################################################',
'#########################################################',
'#########################################################'],
    tall:[{r:[20,11,36,19],h:4.8}], dome:{c:[28,29],r:9,h:5.0},
    links:{ '28,3':{to:0,at:[67,47],face:0}, '53,36':{to:0,at:[48,52],face:0} }, spawn:[28,5],
    chests:{},
    gates:{},
    rings:{ '49,25':{land:[48,25]}, '42,33':{land:[43,33]} },
    books:{ '21,15':1 },
    tablets:{ '35,15':['The brothers’ last entry, cut in haste','Fifteen years ago the shadow came, and the General fell with Hearthvale. We laid him here. Not a month later we heard the lid of his tomb grind open below us.','In the morning the tomb was empty. Only his crook lay in the dust — the thing would not touch it.','We do not know where they have laid him. (John 20:13)'] } } ],
  1:[
  /* V326: Ironhold's workings as ONE mine (tools/ih_dungeon.py): the adit and the forge hall above, an incline down onto the
     scaffolds of the great workings, its floor and the old pit below, the smelting gallery, the Warden's deep; Miriam's tomb apart. */
  { name:'The Smiths’ Undercroft', fog:[7,34], noNook:true, rows:[
'##########################################################################',
'##########################################################################',
'##########################################################################',
'##########################################################################',
'###############################################################.C...t#####',
'###############################################################......#####',
'###############################################################......#####',
'###############################################################......#####',
'###############################################################......#####',
'#####################################################..................###',
'#####################################################.C..#.............###',
'#####################################################...............C..###',
'#####################################################....#.............###',
'#####################################################...t#.............###',
'#####################################################.....O............###',
'#####################################################..................###',
'#####################################################..................###',
'#####################################################..................###',
'####T...........T####################################..............O...###',
'####......N......####################################..................###',
'####.k...........####################################..................###',
'####.............####################################..................###',
'####.............####################################.......R..........###',
'####.............####################################..................###',
'####.............########.T.....T.###################XXXXXXXXXXXXXXXXXX###',
'####.............########....Q....###################XXXXXXXXXXXXXXXXXX###',
'####.............########.........###################XXXXXXXXXXXXXXXXXX###',
'####.............########.........###################XXXXXXXXXXXXXXXXXX###',
'####...........t.########......t..##############................R......###',
'####.............########.........##########C..#........t..............###',
'#########GG################333##############...^.......................###',
'####..Z.....Z.....Z.....w.......w....Z...###..t#.........O.........O...###',
'####.....................................#######.....H.................###',
'####.........................t...........#######.......................###',
'####................................s....#######..................c....###',
'####............O........................#######.......................###',
'#..1..........................E..........#######............p..........###',
'#C.1......E..............................#######.......................###',
'#..1......................c............................................###',
'####..............b......................~~~~~~~.......................###',
'####................E..................................B~~~~~~~~~~P....###',
'####.....................................#######..................22222###',
'####....O.........................O......#######.....H...........#.....###',
'####.....................................#######.........O.......#.....###',
'####........p.E.........O................#######..............b..#.....###',
'####.....................................#######.................#..C..###',
'####............~~~~~~~~~~~~~~~~~~~~~~~..#######.................#########',
'########...#####################################LL##########LL############',
'####T........#################################.......#.................###',
'####......~..4.......................................#.................###',
'####......~..4..............................k........#.................5.#',
'####......~..#######....Z...........Z.........########...O.........O...5v#',
'####......~..#.....#..........C...............########.................5.#',
'####......~..#.....#......................s...########........m........###',
'####......~..#..J..W..........................########.................###',
'####......~..#.....#........p.................########.................###',
'####.t....~..#.....#....Z...........Z...t.....########...O.........O...###',
'####......~..#######..Y.......................########.................###',
'####........T#######..........................########.................###',
'########S#################################################################',
'##########################################################################',
'##########################################################################'],
    raised:[{"r": [63, 4, 68, 8], "h": 6.5}, {"r": [4, 47, 12, 59], "h": 5.0}, {"r": [4, 30, 40, 46], "h": 5.0}, {"r": [1, 36, 3, 38], "h": 5.0}, {"r": [25, 24, 33, 30], "h": 5.0}, {"r": [4, 18, 16, 30], "h": 5.0}, {"r": [44, 29, 47, 31], "h": 2.5}, {"r": [48, 28, 52, 47], "h": 2.5}, {"r": [46, 48, 52, 50], "h": 2.5}, {"r": [20, 49, 45, 58], "h": 2.5}, {"r": [14, 52, 19, 56], "h": 2.5}, {"r": [13, 49, 13, 50], "h": 5.0}],
    ramps:[{"r": [41, 38, 47, 40], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [14, 49, 19, 50], "axis": "x", "h0": 5.0, "h1": 2.5}],
    tall:[{"r": [1, 17, 40, 59], "h": 9.6}, {"r": [41, 3, 71, 47], "h": 11.0, "deep": true, "gallery": 8.0}, {"r": [44, 28, 47, 31], "h": 6.8}, {"r": [13, 47, 52, 59], "h": 7.4}, {"r": [53, 47, 73, 59], "h": 6.6}], dark:[53,9,57,13],
    links:{ '8,59':{to:'world'}, '10,19':{to:'nave'}, '72,51':{to:1,at:[22,5],face:0} },
    chests:{ '1,37':{map:true}, '29,25':{bosskey:true}, '68,11':{key:1}, '68,45':{key:1}, '30,52':{compass:true},
             '54,10':{gold:90,pot:['elixir',1]}, '64,4':{gold:150,pot:['potion',2]}, '44,29':{gold:50,pot:['potion',1]} },
    gates:{ '1':{when:'clear',rect:[4,31,40,46],msg:'⛓ The forge hall falls quiet — the bars over the little alcove in the west wall grind up.'},
            '2':{when:'plates',cells:['66,40'],msg:'⛓ The ore cart settles on the plate — the bars across the tool-store grind up.'},
            '3':{when:'winch',msg:'⛓ Two winches, two pairs of hands — the portcullis groans up into the vault.'},
            '4':{when:'lever',msg:'⛓ The lever drops — far off up the stair, the gate into the adit rattles up. A short way back.'},
            '5':{when:'clear',rect:[54,48,70,58],msg:'⛓ The Iron Warden falls. In the east wall, a gate grinds up over a stair going down — to the tomb.'} },
    winches:['24,31','32,31'],
    rings:{ '60,22':{land:[60,21]}, '64,28':{land:[64,29]} },
    cage:'16,54',
    books:{ '5,20':0, '44,50':2 },
    tablets:{ '5,56':['A tablet over the adit','Here lie the smiths of Ironhold, who kept the fires and kept the faith.','“Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.” — Proverbs 27:17'],
              '29,33':['Cut into the lintel, between the two winches','“Two are better than one… For if they fall, the one will lift up his fellow: but woe to him that is alone when he falleth; for he hath not another to help him up.” — Ecclesiastes 4:9–10','(The winches stand too far apart for one pair of hands.)'],
              '31,28':['In the vault behind the portcullis','The General kept the great key here, behind a gate she could never raise alone. The brothers think she meant it as a sermon.'],
              '15,28':['Over the stair to the nave','The brothers’ resting-room is above, and above that the nave — where the shadow hangs her in chains.'],
              '56,29':['Scratched into a pit-prop','The old workings run under the whole of Ironhold. The smiths dug their iron here — and buried their dead in the galleries they had finished with.','Mind the pit. The old men crossed it on a rope and a ring. The ring is still there.'],
              '56,13':['Low on the wall of the dark corner','No lamp has burned in this corner since the seam ran out. The brothers left their spare oil and their savings where no thief would look.'],
              '68,4':['High on the rope-ledge','From here the shift-master counted the men going down and the men coming up, and the numbers always matched — until the dark.'],
              '46,31':['In the miners’ rest, over the gap','We jumped this gap every day for forty years to eat our bread out of the dust. — the night shift','“Come unto me, all ye that labour and are heavy laden, and I will give you rest.” — Matthew 11:28'],
              '40,56':['A smith’s epitaph, in the smelting gallery','He worked the bellows sixty years and never once worked alone. — the brothers of the forge'] } },
  { name:'Miriam’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'#################...........################',
'################.............###############',
'###############.......O.......##############',
'##############.................#############',
'#############..k.............t..##........##',
'#############...................##......C.##',
'#############...................##.E......##',
'############.....................#........##',
'############.....................#........##',
'############....O.....A.....O....W....H...##',
'############.....................#........##',
'############.....................#.Z......##',
'#############...................##........##',
'#############...................##........##',
'#############....l.........l....##........##',
'##############.................#############',
'###############.......O.......##############',
'################.............###############',
'#################...........################',
'####################.....###################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    tall:[{r:[34,15,41,25],h:5.6}], raised:[{r:[37,15,41,19],h:2.4}], dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[72,52],face:-Math.PI/2} }, spawn:[22,5],
    chests:{ '40,16':{gold:80,pot:['potion',2]} },
    gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, cut deep','Fifteen years ago the shadow came, and the General fell with Ironhold. She would not let us help her hold the gate. We laid her here, in the armour she forged.','Within the month her tomb stood open and empty. Her hammer lay where they had thrown it down. The thing would not touch it.'] } } ],
  2:[
  { name:'The Sea-caves of the Net-menders', fog:[7,34], noNook:true, rows:[
'##########################################################################',
'##########################################################################',
'##########################################################################',
'###########################........#######################################',
'###########################.C......#######################################',
'###########################........#######################################',
'#....t..C##################........#######################################',
'#n.......##################.......t#######################################',
'#........##################........#######################################',
'#........######################..#########################################',
'#...R....#####################T...................................########',
'#XXXXXXXX#####################..................................C.########',
'#XXXXXXXX#....N.....##T.....T#.t..................................########',
'#XXXXXXXX#..........##...Q...#............................q.......########',
'#.....R..#..........##.......#....................................########',
'#........#..........##.......#...................................t########',
'#........#..........##.......#........O..........O...H............########',
'#........#..........##.......#.............................###############',
'#........#..........##.......#....H........................###############',
'#........#..........##.....t.#.............................###############',
'#####..###t.........##.......#..........n..................###############',
'#####..#######GG########222###.............................###############',
'####.......................t.#.............O............c..#..t###########',
'####C.......k................#.............................#...###########',
'####.........................#..I..........................L...###########',
'####.........................#.............................#...###########',
'####....|....................#.............................#...###########',
'####......O.....O.....O......#.............................#...###########',
'####.........................#....DDDDDDDDDDDDDDDDDDDD.....#...###########',
'####.........................#.............................#...###########',
'####................c........L.............................#...###########',
'#####^##.....................L.............................#...###########',
'####..t#.....................#.........................I...#...###########',
'####C..#.....p...............#...........n.................#...........###',
'####.........................#k.............O..............#........p..###',
'####.........................#.............................#...........###',
'#..1.........................#.................n...........#...O....O..###',
'#C.1....................s....#.............................#...........###',
'#..1.........................#.p.....................H.....#...........###',
'####.........................#.............................#...........5.#',
'####......O.....O.....O......#....H...O..........O.........#.....m.....5v#',
'####.........................#.............................#...........5.#',
'####.........................#.............................#...........###',
'####..............b..........#.............................#...O....O..###',
'####.............t...........#.............................#...........###',
'####.T.....................T.#.C.........................C.#...........###',
'#########...##################............................T#.........Y.###',
'#########...##########################W########..################..#######',
'#########...########################C....###.........############..#######',
'#########...########################..n..###.........############..#######',
'#########...########################.....###.........############..#######',
'#########...################################....b....############..#######',
'######T.......T#############################.........############..#######',
'######.........#############################.........############..#######',
'######.........#############################.......C.############..#######',
'######.........#############################.t.......############..#######',
'######.........##################################################..#######',
'######.........##################################################..#######',
'######.........##################################################..#######',
'######.........##################################################..#######',
'######.t.......4........................................T..........#######',
'######.........4........................t..........................#######',
'##########S###############################################################',
'##########################################################################'],
    raised:[{"r": [4, 31, 6, 33], "h": 4.8}, {"r": [4, 23, 7, 30], "h": 4.8}, {"r": [6, 52, 14, 62], "h": 4.8}, {"r": [4, 22, 28, 45], "h": 2.4}, {"r": [1, 36, 3, 38], "h": 2.4}, {"r": [10, 12, 19, 21], "h": 2.4}, {"r": [22, 12, 28, 21], "h": 2.4}, {"r": [1, 6, 8, 21], "h": 2.4}, {"r": [29, 30, 29, 31], "h": 2.4}, {"r": [30, 10, 33, 46], "h": 2.4}, {"r": [54, 10, 58, 46], "h": 2.4}, {"r": [27, 3, 34, 9], "h": 2.4}, {"r": [59, 10, 65, 16], "h": 6.0}, {"r": [59, 24, 59, 24], "h": 2.4}, {"r": [60, 22, 62, 26], "h": 2.4}, {"r": [15, 60, 15, 61], "h": 4.8}],
    ramps:[{"r": [9, 46, 11, 51], "axis": "y", "h0": 2.4, "h1": 4.8}, {"r": [60, 27, 62, 32], "axis": "y", "h0": 2.4, "h1": 0.0}, {"r": [16, 60, 27, 61], "axis": "x", "h0": 4.8, "h1": 0.0}],
    tall:[{"r": [1, 3, 29, 47], "h": 9.0}, {"r": [5, 48, 15, 63], "h": 9.6}, {"r": [30, 3, 59, 47], "h": 10.0}, {"r": [59, 9, 66, 17], "h": 10.0}, {"r": [59, 18, 73, 47], "h": 7.0}, {"r": [35, 47, 53, 56], "h": 5.2}, {"r": [15, 59, 28, 62], "h": 8.6}, {"r": [28, 47, 67, 62], "h": 4.6}],
    water:[{"r": [34, 10, 53, 46], "hi": 2.15, "start": "hi"}],
    dark:[27, 3, 34, 8],
    links:{ '10,62':{to:'world'}, '14,12':{to:'nave'}, '72,40':{to:1,at:[22,5],face:0} },
    chests:{"1,37": {"key": 1}, "57,45": {"key": 1}, "25,13": {"bosskey": true}, "31,45": {"map": true}, "51,54": {"compass": true}, "4,23": {"gold": 40, "pot": ["potion", 1]}, "4,33": {"gold": 60}, "8,6": {"gold": 50, "pot": ["potion", 1]}, "28,4": {"gold": 90, "pot": ["elixir", 1]}, "64,11": {"gold": 150, "pot": ["potion", 2]}, "36,48": {"gold": 70, "pot": ["potion", 2]}},
    gates:{ '1':{when:'clear',rect:[4,22,28,45],msg:'⛓ The hall falls quiet — the bars over the alcove in the west wall grind up.'},
            '2':{when:'names',need:5,msg:'⛓ Five names, every one remembered — and the gate of the ledger-vault grinds up into the ceiling.'},
            '4':{when:'lever',msg:'⛓ The lever drops — far off along the sea-tunnel, the bar over the gate into the sea-stair rattles up. A short way back.'},
            '5':{when:'clear',rect:[60,33,70,46],msg:'⛓ The Drowned Warden falls. In the east wall a gate grinds up over a stair going down — to the tomb.'} },
    rings:{"4,10": {"land": [4, 9]}, "6,14": {"land": [6, 15]}},
    books:{"12,23": 0, "30,34": 2},
    names:{"1,7": ["A name, scratched into the rock of the nook", "Ezra, son of Hanan, a net-mender’s boy. Twelve years old.", "Caleb’s ledger had him down as: “one hand, light duty — written off.”", "“Fear not: for I have redeemed thee, I have called thee by thy name; thou art mine.” — Isaiah 43:1"], "40,20": ["A name, cut into a mooring-post on the drowned floor", "Abigail, who gutted fish on the quay and sang while she did it. Everyone knew her voice.", "The ledger: “one, female, wharf. Replaceable.”", "“But even the very hairs of your head are all numbered.” — Luke 12:7"], "47,36": ["Two names, cut together on one stone", "Tamsin and Pell, sister and brother, lost in the autumn gale with their father’s boat.", "The ledger: “two. Acceptable losses for the season.”", "“Are not two sparrows sold for a farthing? and one of them shall not fall on the ground without your Father.” — Matthew 10:29"], "41,33": ["A name on a weed-grown plaque", "A stranger off a foreign ship, washed up on the shingle. No one in Saltmere asked his name.", "The brothers buried him anyway, and cut this: “His name is known to God.”", "“The Lord knoweth them that are his.” — 2 Timothy 2:19"], "38,49": ["A name, behind the stone that was mortared over it", "Asher, the General’s own clerk, who kept the ledgers for him. He was the first to stop being counted. Caleb did not notice he was gone until the column would not balance.", "“I have graven thee upon the palms of my hands.” — Isaiah 49:16"]},
    tablets:{"7,60": ["A tablet over the sea-stair", "Here lie the fisherfolk of Saltmere, who mended the nets and kept the faith.", "“Follow me, and I will make you fishers of men.” — Matthew 4:19", "(The chapel above is bound. The way to it is down, through the sea-caves under the quay.)"], "27,19": ["Cut into the lintel of the ledger-vault", "This gate was set by the General to keep the town’s accounts. It opens to no key.", "The brothers have cut under it: “He calleth his own sheep by name.” — John 10:3", "(Every name the ledgers lost is somewhere in these caves.)"], "27,22": ["Over the ledger-vault gate, on the hall side", "Five names the ledgers lost. Read them, every one, and the vault will open."], "31,12": ["Scratched on the ledge wall", "The tide comes in under the town twice a day, and the crates the brothers roped together ride up on it — a bridge, at high water, between the ledges.", "At low water you can walk the floor of the galleries. They say the General hung a bell here once, to call the tide. The bracket is empty now."], "17,44": ["Painted on a net-mender’s board", "Mend the net while the boat is in. A hole you leave is a fish you lose — and a fish you lose is a supper someone goes without."], "10,20": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains, his ledger at his feet."], "6,32": ["Carved into a beam in the nets-loft", "The boys jumped the gap to sleep up here in the herring season, out of the reach of the cook. — the brothers"], "5,6": ["Scratched by the nook, across the chasm", "They cut the chasm to keep the thieves out of the lofts. The old men crossed it on a crook and a ring."], "34,7": ["Low on the wall of the dark cave", "No lamp has burned here since the shadow came in on the tide. The brothers hid what they could where no thief would carry a light."], "65,15": ["High on the rope-ledge", "From here the harbour-watch could see the tide turn under the whole town. Climb up when you can; it is worth the rope."], "45,55": ["In the grotto, under the drowned floor", "At the lowest tide of the year the brothers come down here and read the names aloud, one by one, with the water at their feet."], "62,22": ["Over the stair down", "The Warden waits below. Beyond him, the General’s tomb."], "40,61": ["Along the sea-tunnel", "The smugglers’ old way, under the quay and up into the sea-stair. The brothers barred it; the lever in the Warden’s hall still lifts the bar."]} },
  { name:'Caleb’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'#################...........################',
'################.............###############',
'###############.......O.......##############',
'##############.................#############',
'#############..k.............t..############',
'#############...................############',
'#############...................############',
'############.....................###########',
'############.....................###########',
'############....O.....A.....O....###########',
'############.....................###########',
'############.....................###########',
'#############...................############',
'#############...................############',
'#############....l.........l....############',
'##############.................#############',
'###############.......O.......##############',
'################.............###############',
'#################...........################',
'####################.....###################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[72,41],face:-Math.PI/2} }, spawn:[22,5],
    chests:{}, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, salt-stained','Fifteen years ago the shadow came in on the tide, and the General fell with Saltmere, still at his ledgers. We laid him here, his bell beside him.','Within the month his tomb stood open and empty. The bell lay in the wet, where it had been flung. The thing would not touch it.'] } } ],
  3:[
  { name:'The Root-crypts of the Woodsmen', fog:[7,34], noNook:true, rows:[
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'######C....###################################################################',
'######....t###################################################################',
'######.....###################################################################',
'########W#####################################################################',
'###..C...........#############################################################',
'###.............t#############################################################',
'###..............#############################################################',
'###..............#########....N.....####T.....T###############################',
'###..............#########..........####...Q...###############################',
'###..........s...#########..........####.......###############################',
'###..............#########..........####.......###############################',
'###..............#########..........####.......###############################',
'###......R.......#########..........####.......###############################',
'###XXXXXXXXXXXXXX#########..........####.......###############################',
'###XXXXXXXXXXXXXX#########..........####......t###############################',
'###XXXXXXXXXXXXXX#########t.........####.......###############################',
'###........R.....#############GG##########rrr#################################',
'###C............t###.......t.........................#########################',
'###...........I.......k..............................###.....C.###############',
'###.................................................C###.......###############',
'###..................................................###.......###############',
'###..H...........###...........................................###############',
'###..............###......O.......O.......O..........###.......###############',
'###..............###.................................###......t###############',
'###..............###............................|....###..b....###############',
'###.......O......###.................................#########################',
'###..............###.........................p.......#########################',
'###..............###..............p..................#########################',
'###t.............###.................................###t.....C###############',
'###............C.###..............................t..###.......###############',
'####################......O...............O..........###.......###############',
'#################..1.................................###.......###############',
'#################C.1.................................###.......###############',
'#################..1..........c......................#....q....###############',
'####################...................s.............#...O...C.###############',
'####################.................................#.........###############',
'####################.................................#.........###############',
'####################......O.......O.......O..........L....c....###############',
'####################.................................L.........###############',
'####################.................................#........t###############',
'####################.................................#.k.O.....###############',
'####################.T........................t....T.#.........###############',
'########################LL#########...######################44################',
'########################..#########...######################..################',
'########################..#########...######################..################',
'########################..#########...######################..################',
'########################..#########...######################..################',
'########################..#########...######################..################',
'########################..######T.......T###################..################',
'########################..######.........###################..################',
'########################..######.........###################..################',
'########################..######.........###################..################',
'########################..######.........###################..################',
'########################..######.........###################..################',
'########################..######.t.......###################..################',
'########################..######.........###################..################',
'########################..##########S#######################..################',
'########################..##################################..################',
'########################..##################################..################',
'##......#.....#...............#...............#.....#......................###',
'##......#...........#.....g...g...g...g.b.g.g.g...g.#......................###',
'##..g...#........p.........g..#...............#......g...g.................###',
'##............#.....#.........#...#########...#.....#..g.....p.............###',
'##......#.....#.....#.........#...#C......#.........#.........O.......O....###',
'##.#######.####.#############.#.###.......#########.#.####g................###',
'##............#.....#.............#.......#...#.....#......................5.#',
'##............#.....#.........#...#...j...#...#..s................m........5v#',
'##......#..g..#.....#.........#...#.......#...#.....#......................5.#',
'##......#.....#.............t.#...#.......#.........#......................###',
'###.#########.#.###########.##..###.......#####.#########..................###',
'#########...........#.........#...#.......#...#.....#.........O.......O....###',
'###C...##.....#.....#.........#...####r####...#.....#..................s...###',
'###....r....C.#..g..#.........#...............#..g.........................###',
'###....##.....#...............#..g............#.....#....................Y.###',
'#########.....#.....#.........#...............#.....#......................###',
'##############################################################################',
'##############################################################################'],
    raised:[{"r": [17, 38, 19, 40], "h": 2.5}, {"r": [49, 26, 52, 36], "h": 5.0}, {"r": [32, 55, 40, 63], "h": 5.0}, {"r": [53, 25, 62, 31], "h": 5.0}, {"r": [20, 24, 52, 48], "h": 2.5}, {"r": [26, 14, 35, 23], "h": 2.5}, {"r": [40, 14, 46, 23], "h": 2.5}, {"r": [3, 23, 19, 27], "h": 2.5}, {"r": [3, 11, 16, 22], "h": 2.5}, {"r": [6, 7, 10, 10], "h": 2.5}, {"r": [53, 44, 53, 45], "h": 2.5}, {"r": [54, 40, 62, 48], "h": 2.5}, {"r": [56, 35, 62, 39], "h": 7.5}, {"r": [24, 49, 25, 49], "h": 2.5}, {"r": [60, 49, 61, 49], "h": 2.5}, {"r": [60, 50, 61, 55], "h": 2.5}],
    ramps:[{"r": [35, 49, 37, 54], "axis": "y", "h0": 2.5, "h1": 5.0}, {"r": [24, 50, 25, 55], "axis": "y", "h0": 2.5, "h1": 0.0}, {"r": [60, 56, 61, 61], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [16, 13, 63, 49], "h": 9.6}, {"r": [2, 6, 19, 37], "h": 7.0}, {"r": [31, 49, 41, 64], "h": 9.6}, {"r": [23, 49, 26, 65], "h": 6.4}, {"r": [55, 34, 63, 40], "h": 11.0}, {"r": [59, 49, 62, 65], "h": 6.4}, {"r": [2, 66, 57, 81], "h": 5.2}, {"r": [58, 66, 77, 81], "h": 6.0}],
    water:[{"r": [3, 28, 16, 36], "hi": 2.25, "start": "hi"}],
    dark:[2, 64, 57, 81],
    links:{ '36,63':{to:'world'}, '30,14':{to:'nave'}, '76,73':{to:1,at:[22,5],face:0} },
    chests:{"17,39": {"key": 1}, "3,24": {"map": true}, "5,11": {"key": 1}, "61,41": {"compass": true}, "43,15": {"bosskey": true}, "52,26": {"gold": 40, "pot": ["potion", 1]}, "61,25": {"gold": 60, "pot": ["potion", 1]}, "6,7": {"gold": 90, "pot": ["elixir", 1]}, "15,36": {"gold": 110, "pot": ["potion", 2]}, "62,35": {"gold": 150, "pot": ["potion", 2]}, "35,70": {"gold": 80}, "12,79": {"gold": 50, "pot": ["potion", 1]}, "3,78": {"gold": 70, "pot": ["elixir", 1]}},
    gates:{ '1':{when:'clear',rect:[20,24,52,48],msg:'⛓ The hall falls quiet — the bars over the alcove in the west wall grind up.'},
            '4':{when:'lever',msg:'⛓ The lever drops — far up the stair, the grate into the root-cellar rattles open. A short way back.'},
            '5':{when:'clear',rect:[58,66,74,81],msg:'⛓ The Rootbound Warden falls. In the east wall a gate grinds up over a stair going down — to the tomb.'} },
    roots:{"42,23": {"wither": true}, "38,78": {}, "7,79": {}},
    heart:"38,73",
    rings:{"9,19": {"land": [9, 18]}, "11,23": {"land": [11, 24]}},
    books:{"22,25": 0, "55,47": 2},
    tablets:{"33,61": ["A tablet over the root-stair", "Here lie the woodsmen of Thornwood, who kept the forest and kept the faith.", "“Every tree that bringeth not forth good fruit is hewn down, and cast into the fire.” — Matthew 7:19", "(The chapel above is bound. The way to it is down, among the roots.)"], "46,21": ["Cut into the vault’s lintel, half buried in root", "The roots came in under the chapel the year before the shadow. The General had the woods outside burned back twice — and still they came, thicker, from below.", "(These are not the ends of roots. They are the trunk of something, growing up from deep under the hall.)"], "27,24": ["Over the door to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General, split through with its roots."], "46,48": ["Carved on a woodsman’s marker", "He felled oak for sixty winters and planted two for every one. — his sons"], "26,22": ["Over the stair to the nave", "“Search me, O God, and know my heart: try me, and know my thoughts.” — Psalm 139:23"], "50,36": ["Scratched on the ivy-wall", "The woodsmen climbed it for a dare. The loft beyond was theirs; the brothers pretended not to know."], "62,30": ["In the woodsmen’s loft", "Axe-handles, a whetstone, a pipe gone cold. They kept their tools up here, out of the damp."], "16,12": ["On the far side of the root-chasm", "The roots split the floor here the winter before the shadow. The old men crossed on a ring and a crook."], "10,8": ["Inside the tomb that was walled up", "Whoever sealed this did it in a hurry. Behind the stone: a woodsman’s savings, and his name, which the brothers have cut again over the door."], "3,35": ["On the cistern floor, under the water-line", "The cistern filled when the roots broke the spring. The brothers say there was a bell for letting it out, once — in Saltmere they still have one."], "16,24": ["Over the cistern", "Still water, and cold. Something glints on the floor of it."], "62,46": ["Low on the root-cellar wall", "The woodsmen stored their seed here, dry and dark, for the spring sowing.", "“Except a corn of wheat fall into the ground and die, it abideth alone: but if it die, it bringeth forth much fruit.” — John 12:24"], "56,35": ["High on the cellar ledge", "From up here you can see the roots run under the whole of the hall — all of them, down, toward one place."], "28,75": ["Scratched at the edge of the dark", "No torch will stay lit in the galleries. The brothers say the roots drink the light.", "Keep to the glowing fungus. It grows where the old paths run — and it does not grow where the roots are thickest."]} },
  { name:'Deborah’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'#################...........################',
'################.............###############',
'###############.......O.......##############',
'##############.................#############',
'#############..k.............t..############',
'#############...................##.......###',
'#############...................##.g...C.###',
'############.....................#.......###',
'############.....................#.......###',
'############....O.....A.....O....r.......###',
'############.....................#.......###',
'############.....................#.......###',
'#############...................##...g...###',
'#############...................##.......###',
'#############....l.........l....############',
'##############.................#############',
'###############.......O.......##############',
'################.............###############',
'#################...........################',
'####################.....###################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0}, dark:[34,16,40,24],
    links:{ '22,3':{to:0,at:[76,74],face:-Math.PI/2} }, spawn:[22,5],
    chests:{ '39,17':{gold:90,pot:['potion',2]} }, gates:{}, roots:{ '33,20':{} }, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, half grown over','Fifteen years ago the shadow came up out of the ground, and the General fell with Thornwood, still watching the woods. We laid her here, her lamp unlit beside her — she had never once carried it below.','Within the month her tomb stood open and empty, split by roots. The lamp lay where they had thrown it. The thing would not touch it.'] } } ],
  4:[
  { name:'The Cisterns of the Caravan-folk', fog:[7,34], noNook:true, rows:[
'############################################################################',
'########C....###############################################################',
'########....t###############################################################',
'########.....###############################################################',
'##########W#################################################################',
'####T...........T###########################################################',
'####............p###########################################################',
'####.............###########################################################',
'####..M.....M....###########################################################',
'####.............###########################################################',
'####.............###########################################################',
'#..1.............###########################################################',
'#C.1.............###########################################################',
'#..1.............###########################################################',
'####.....c.......###########################################################',
'####.............###########################################################',
'####..o..........###########################################################',
'####.............#....N.....################################################',
'####........U....#..........################################################',
'####...........t.#..........################################################',
'####.............#..........################################################',
'#######..#########..........################################################',
'#######..#########..........################################################',
'#######..#########..........################################################',
'#######..#########..........################################################',
'#######..#########..........################################################',
'#######..#########t.........################################################',
'#######..#############GG####################################################',
'######...................................###################################',
'######...................................#........%%%%........C#############',
'######...C...t...........................L........%%%%.........#############',
'######........................b..........L........%%%%.........#############',
'######........q..........................#..H................H.#############',
'######...................................#.....................#############',
'######..........O.......O.......O.......t#.....................#############',
'######...................................#................p....#############',
'######...................................#.....................#############',
'######...................................#.t...O.......O.......#############',
'###..2..............................H....###############..##################',
'###C.2..............p....................###############..##################',
'###..2...................................###T.........................T#####',
'######...................................###...k....................s..#####',
'######......................c...........C###...........................#####',
'######...................................###...........................#####',
'######...................................###.M....i...i...i...i...i....#####',
'######..........O.......O.......O........###...........................#####',
'######...................................###...........................#..t#',
'######...................................###...........................4...#',
'######............s......................###........c.....m.....c......4.Q.#',
'######.k.................................###...........................4...#',
'######...................................###...........................#...#',
'######T...................t.............T###...........................#####',
'###########...###################..#########.e....i...i...i...i...i....#####',
'###########...##############...........#####...........................#####',
'###########...##############...........#####...........................#####',
'###########...##############...........#####.........................t.#####',
'###########...##############...........#####.U.........................#####',
'###########...##############t........C.##################55#################',
'########T.......T#######################################....################',
'########.........#######################################t...################',
'########.........#######################################....################',
'########.........#######################################....################',
'########.........#######################################..v.################',
'########.........###########################################################',
'########.t.......###########################################################',
'########.........###########################################################',
'############S###############################################################',
'############################################################################',
'############################################################################',
'############################################################################'],
    raised:[{"r": [9, 30, 13, 33], "h": 7.0}, {"r": [37, 34, 40, 42], "h": 5.0}, {"r": [8, 58, 16, 66], "h": 5.0}, {"r": [6, 28, 40, 51], "h": 2.5}, {"r": [3, 38, 5, 40], "h": 2.5}, {"r": [18, 17, 27, 27], "h": 2.5}, {"r": [28, 52, 38, 57], "h": 2.5}, {"r": [41, 30, 41, 31], "h": 2.5}, {"r": [42, 29, 62, 31], "h": 2.5}],
    ramps:[{"r": [11, 52, 13, 57], "axis": "y", "h0": 2.5, "h1": 5.0}, {"r": [7, 21, 8, 27], "axis": "y", "h0": 0.0, "h1": 2.5}],
    tall:[{"r": [2, 27, 41, 52], "h": 10.0}, {"r": [7, 52, 17, 67], "h": 9.6}, {"r": [17, 16, 28, 27], "h": 5.6}, {"r": [27, 51, 39, 58], "h": 5.6}, {"r": [0, 0, 17, 27], "h": 6.0}, {"r": [41, 28, 63, 38], "h": 7.0}, {"r": [43, 38, 75, 63], "h": 6.4}],
    dark:[28, 52, 38, 57],
    links:{ '12,66':{to:'world'}, '22,17':{to:'nave'}, '58,62':{to:1,at:[22,5],face:0} },
    chests:{"1,12": {"key": 1}, "3,39": {"map": true}, "62,29": {"compass": true}, "73,48": {"bosskey": true}, "40,42": {"gold": 60, "pot": ["potion", 1]}, "9,30": {"gold": 150, "pot": ["potion", 2]}, "37,57": {"gold": 90, "pot": ["elixir", 1]}, "8,1": {"gold": 80, "pot": ["potion", 1]}},
    gates:{ '1':{when:'sun',disc:'6,16',msg:'☀ The light strikes the sun-disc full on — and the bars over the little alcove grind up.'},
            '2':{when:'clear',rect:[6,28,40,51],msg:'⛓ The cistern falls quiet — the bars over the alcove in the west wall grind up.'},
            '4':{when:'idols',rect:[44,40,70,56],msg:'☀ The last image comes down in a heap of gilt and plaster — and in the east wall, the vault gate grinds up.'},
            '5':{when:'clear',rect:[44,40,70,56],msg:'⛓ The Gilded Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'} },
    suns:{"12,18": "n", "45,56": "n"},
    mirrors:{"12,8": 0, "6,8": 1, "45,44": 1},
    brackets:{"45,52": 0},
    rings:{},
    books:{"7,49": 0, "47,41": 2},
    tablets:{"9,64": ["Cut into the cistern wall, under the well-shaft", "Here lie the caravan-folk of Dusthaven, who crossed the sands by the sun and by the stars, and came home to sleep under the well.", "“The LORD is my light and my salvation; whom shall I fear?” — Psalm 27:1", "(The chapel above is bound. The way to it is down, through the old cisterns.)"], "15,19": ["A tablet beside the bronze stands", "The sun comes down the shafts at noon and the brothers’ mirrors carry it through the dark, room to room.", "Ⓐ Turn a stand and its mirror swings to the other slant. Follow the light with your eyes before you follow it with your feet."], "26,51": ["Scratched into a pillar of the cistern", "When the well went dry the brothers came down with lamps and found the mirrors gone from their stands — melted down, every one, and carried below.", "We did not know then what they were melted down for."], "18,26": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in gilt chains."], "40,34": ["On the walkway rail", "The water-keepers walked this rail at dawn and dusk to read the level on the far wall. It has read “dry” for fifteen years."], "13,30": ["High on the caravan-master’s perch", "From here he counted the camels in and out by lamplight. The number he scratched last is still there: every one home."], "28,57": ["Low in the dark store", "No lamp here since the well failed. The caravan-folk kept their water-skins and their savings where the dark would keep them."], "12,2": ["Inside the walled-up niche", "The brothers bricked this up when the mirrors began to vanish. One they hid in time — they never came back for it."], "43,37": ["Scratched along the passage wall", "The ledge over the passage has been crumbling since the well went dry. Do not stand on the broken stretch. Do not stop."], "69,55": ["Carved under the images, in gold leaf", "THE TEACHER OF DUSTHAVEN — A GOOD MAN, A BRAVE MAN, A LAMP FOR THE ROAD.", "(Ten of them, each the same: a kindly man in a robe, his lamp held up. Not one of them has wounds in his hands.)"], "74,46": ["In the vault behind the images", "The General kept the great key here, behind the Teacher. The brothers think he did not see the joke."], "56,59": ["A tablet over the tomb-stair", "Below lies the General, who preached a Christ the people could carry home. They loved him for it. They built this hall for it."]} },
  { name:'Josiah’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[58,61],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:100,pot:['potion',2]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, written in sand-dust','Fifteen years ago the shadow came up the dry well and took Dusthaven. We laid the General here with his bronze mirror on his breast — he had polished it every morning of his life, and never once looked into it.','Within the month the tomb stood open and empty. The mirror lay where he had been. Nothing would touch it.'] } } ],
  5:[
  { name:'The Frost-crypts of the Mountain', fog:[7,34], noNook:true, rows:[
'################################################################################',
'#######C.t###################....N.....#########################################',
'#######...###################..........#########################################',
'########3####################..........#########################################',
'####T.......#################..........#########################################',
'####........#################..........#########################################',
'####..e....o#################..........#########################################',
'####........#################..........#########################################',
'####........#################t.........#########################################',
'####......t.#####################GG#############################################',
'####........######.................................#############################',
'####........................................t.....C#############################',
'####..U............................................#############################',
'##################C..t.....................q.......#############################',
'##################.................................#############################',
'##################.................................#############################',
'##################.................................#############################',
'##################....|..O........O........O.......#############################',
'##################.................................#############################',
'##################.................................#############################',
'####T......T######.................................2..##########################',
'####........######.................................2.C##########################',
'####........######.......................b.........2..##########################',
'####...............................................#############################',
'####..........................p....................#############################',
'####...............................................#############################',
'####........######.................................#############################',
'####.t......######.................................#......C#####################',
'####........######....................c............#.......#####################',
'#######S##########.................................#.......#####################',
'##################.........................................#####################',
'##################......................................p..#####################',
'##################.................................#.......#####################',
'####_______.C#####.......O........O........O.......#.......#####################',
'####____O__O_#####.................................#t......#####################',
'####O________#####.................................#############################',
'####_________#####..........s......................#############################',
'####_________.,,...................................#############################',
'####_O_______#####.................................#############################',
'####_____O___#####.k...............................#############################',
'####______O__#####T...........................t...T#############################',
'####______O__###############W###########LL######################################',
'##########################.....#########..######################################',
'##########################....t#########..######################################',
'##########################C....#########..######################################',
'########################################..######################################',
'########################################..######################################',
'########################################..######################################',
'##################################.........................................#####',
'##################################.............t.........................Q.#####',
'##################################................................C........#####',
'##################################.........................................#####',
'##################################....O....................H...............#####',
'##################################................p........................#####',
'##################################...................................q.....#####',
'##################################.........................................#####',
'##################################.........................................#####',
'##################################.........................................#####',
'##################################......c....._____________................#####',
'##################################............_____________................#####',
'##################################....O.......___O_________................#####',
'##################################............_____________................#####',
'##################################............_________O___....s...........#####',
'##################################............______O______................#####',
'##################################........m..._____________................#####',
'##################################..................................c......#####',
'##################################..t...........................O..........#####',
'##################################.........................................#####',
'##################################.........................................#####',
'#####################################################11#########################',
'##################################################........######################',
'##################################################.t......######################',
'##################################################........######################',
'##################################################........######################',
'##################################################........######################',
'##################################################........######################',
'##################################################....v...######################',
'################################################################################',
'################################################################################',
'################################################################################'],
    raised:[{"r": [70, 48, 74, 57], "h": 4.4}, {"r": [60, 49, 68, 56], "h": 2.4}, {"r": [44, 11, 50, 15], "h": 7.0}, {"r": [18, 13, 21, 20], "h": 5.0}, {"r": [4, 20, 11, 29], "h": 5.0}, {"r": [18, 10, 50, 40], "h": 2.5}, {"r": [51, 20, 53, 22], "h": 2.5}, {"r": [29, 1, 38, 9], "h": 2.5}, {"r": [51, 27, 58, 34], "h": 2.5}, {"r": [26, 41, 30, 44], "h": 2.5}, {"r": [4, 33, 17, 41], "h": 2.5}, {"r": [40, 41, 41, 41], "h": 2.5}],
    ramps:[{"r": [12, 23, 17, 25], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [12, 11, 17, 12], "axis": "x", "h0": 0.0, "h1": 2.5}, {"r": [40, 42, 41, 47], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [3, 19, 18, 30], "h": 9.6}, {"r": [17, 9, 51, 41], "h": 11.0}, {"r": [28, 0, 39, 9], "h": 5.6}, {"r": [3, 32, 18, 42], "h": 6.0}, {"r": [3, 0, 18, 13], "h": 6.4}, {"r": [50, 19, 59, 35], "h": 5.6}, {"r": [25, 41, 31, 45], "h": 5.0}, {"r": [39, 41, 42, 48], "h": 6.4}, {"r": [34, 48, 75, 68], "h": 8.2}],
    dark:[52, 27, 58, 34],
    links:{ '7,29':{to:'world'}, '33,1':{to:'nave'}, '54,76':{to:1,at:[22,5],face:0} },
    chests:{"12,33": {"key": 1}, "53,21": {"map": true}, "66,50": {"compass": true}, "73,49": {"bosskey": true}, "18,13": {"gold": 50, "pot": ["potion", 1]}, "50,11": {"gold": 120, "pot": ["potion", 2]}, "58,27": {"gold": 90, "pot": ["elixir", 1]}, "26,44": {"gold": 80, "pot": ["potion", 1]}, "7,1": {"gold": 130, "pot": ["elixir", 1]}},
    gates:{ '1':{when:'clear',rect:[34,48,74,68],msg:'⛓ The Frostbound Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},
            '2':{when:'clear',rect:[18,10,50,40],msg:'⛓ The frost hall falls quiet — the bars over the alcove in the east wall grind up.'},
            '3':{when:'sun',disc:'11,6',msg:'☀ The light strikes the disc full on — and the little gate in the north wall grinds up.'} },
    suns:{"6,12": "n"},
    brackets:{"6,6": 0},
    rings:{},
    books:{"19,39": 0, "47,49": 2},
    tablets:{"5,27": ["Cut into the wall at the foot of the crypt stair", "Here lie the pilgrims and the brothers of Crystalpeak, who climbed the mountain to pray and were carried down it to sleep.", "“Not by works of righteousness which we have done, but according to his mercy he saved us.” — Titus 3:5", "(The cathedral above is bound. The way to it is down, through the crypts.)"], "46,40": ["Scratched in the frost on a tomb", "The ice-floor was the brothers’ penance-walk. They say you cannot cross it by striving — only by letting go, and going where it carries you."], "29,8": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains of ice."], "21,13": ["On the gallery rail", "The choir sang from up here at the midnight office. The ivy came after; nobody had the heart to cut it."], "44,11": ["High on the bell-ringers’ perch", "The ropes are long gone. The brothers climbed up here on Lydia’s rope to ring for the dead — she let them, and never climbed it herself."], "52,34": ["Low in the bone-crypt", "No lamp since the frost came. The brothers laid the oldest bones here, and their candles, and what little they had."], "30,43": ["Inside the walled tomb", "A pilgrim who died on the mountain with no name and no coin. The brothers walled him in their own row, and kept their gold with him."], "10,9": ["A tablet beside the shaft", "At noon the sun comes straight down the shaft. The bracket by the north wall held a mirror once — Dusthaven made it."], "9,1": ["Behind the gate of light", "“Then spake Jesus again unto them, saying, I am the light of the world.” — John 8:12"], "36,66": ["Scratched deep in the ice by the falls", "Every night she came down here and climbed. Every night she fell back. In the morning there was blood on the ice and she went up to the cathedral and preached as if nothing had happened.", "There is a pulley over the high ledge. The brothers hung it there for the rope. She would never use it. She said a rope was for people who had not earned the top."], "51,71": ["A tablet over the tomb-stair", "Below lies the General, who was forgiven, and would not believe it, and paid and paid."]} },
  { name:'Lydia’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[54,75],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:110,pot:['potion',2]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, half frosted over','Fifteen years ago the cold came down the mountain and took Crystalpeak. We laid the General here with her rope coiled at her feet — the one thing in the cathedral she would never touch.','Within the month the tomb stood open and empty. The rope lay where she had been, and no frost would settle on it.'] } } ],
  6:[
  { name:'The Cellars of the Hearth-folk', fog:[7,34], noNook:true, rows:[
'##############################################################################',
'#############################....N.....#######################################',
'#############################..........#######################################',
'#############################..........#######################################',
'#############################..........###..C..###############################',
'#############################..........###.....###############################',
'#############################..........###.....###############################',
'#############################..........###.....###############################',
'#############################t.........###t....###############################',
'#################################GG#########a#################################',
'##################C....t............t.............T###########################',
'##################.................................###########################',
'####T......T######......q..........................###########################',
'####........######....................c............###########################',
'####........######.................................2..########################',
'####...............................................2.C########################',
'####......................O.......O.......O........2..########################',
'####...............................................###########################',
'####........######.................................###########################',
'####.t......######.................................###########################',
'####........######............p....................###########################',
'#######S##########.................................###########################',
'##################.................................###########################',
'##################........O.......O................###########################',
'###.....C.....####........................................C###################',
'###...........####....c....................R...............###################',
'###hhhhhhhhhhh####......................XXXXXXXXXXX#.......###################',
'###...........####......................XXXXXXXXXXX#....b..###################',
'###hhhhhhhhhhh####......................XXXXXXXXXXX#.......###################',
'###...........####..........s..........#.....R.....#.......###################',
'###hhhhhhhhhhh####.....................#...........#.......###################',
'###...........,,.......................#...........#t......###################',
'###.......t...####.....................#...........###########################',
'##################.k...................#...........###########################',
'##################T....................#t........C.###########################',
'##################################LLL#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################,,,#########################################',
'##############################........................%%%%............C#######',
'##############################...........H.t..........%%%%.............#######',
'##############################........................%%%%.............#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################................p...y....................#######',
'##############################..................................c......#######',
'##############################.........................................#######',
'##############################..............hhhhhhhh...................#######',
'##############################.........................................#######',
'##############################..t...........................c..........#..####',
'##############################.........................................#..####',
'##############################..............hhhhhhhh...................4.Q####',
'##############################.........................................4..####',
'##############################........m................................#..####',
'##############################.............................s...........#..####',
'##############################..............hhhhhhhh...................#######',
'###########################..#.........................................#######',
'###########################y.a....................................y....#######',
'###########################..#.........................................#######',
'##############################.........................................#######',
'#################################################11###########################',
'##############################################........########################',
'##############################################.t......########################',
'##############################################........########################',
'##############################################........########################',
'##############################################........########################',
'##############################################........########################',
'##############################################....v...########################',
'##############################################################################',
'##############################################################################',
'##############################################################################'],
    raised:[{"r": [42, 44, 70, 46], "h": 2.6}, {"r": [18, 10, 23, 13], "h": 7.0}, {"r": [4, 12, 11, 21], "h": 5.0}, {"r": [18, 10, 50, 34], "h": 2.5}, {"r": [51, 14, 53, 16], "h": 2.5}, {"r": [29, 1, 38, 9], "h": 2.5}, {"r": [42, 4, 46, 9], "h": 2.5}, {"r": [51, 24, 58, 31], "h": 2.5}, {"r": [3, 24, 17, 32], "h": 2.5}, {"r": [34, 35, 36, 35], "h": 2.5}],
    ramps:[{"r": [12, 15, 17, 17], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [34, 36, 36, 41], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [3, 11, 18, 22], "h": 9.6}, {"r": [17, 9, 51, 35], "h": 11.0}, {"r": [28, 0, 39, 9], "h": 5.6}, {"r": [41, 3, 47, 9], "h": 5.0}, {"r": [50, 13, 59, 32], "h": 5.6}, {"r": [2, 23, 18, 33], "h": 6.0}, {"r": [33, 35, 37, 43], "h": 6.4}, {"r": [26, 43, 75, 64], "h": 7.0}],
    dark:[52, 24, 58, 31],
    links:{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '50,72':{to:1,at:[22,5],face:0} },
    chests:{"8,24": {"key": 1}, "53,15": {"map": true}, "70,44": {"compass": true}, "73,56": {"bosskey": true}, "18,10": {"gold": 120, "pot": ["potion", 2]}, "49,34": {"gold": 70, "pot": ["potion", 1]}, "44,4": {"gold": 120, "pot": ["potion", 2]}, "58,24": {"gold": 90, "pot": ["elixir", 1]}},
    gates:{ '1':{when:'clear',rect:[30,44,70,64],msg:'⛓ The Charred Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},
            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The cellar hall falls quiet — the bars over the alcove in the east wall grind up.'},
            '4':{when:'vanes',msg:'🌬 The last vane turns, and all three draw together — the smoke goes up out of the galleries like a breath let out, and in the east wall the vault gate grinds up.'} },
    embers:{"26": 0, "28": 2.1, "30": 4.2, "52": 0, "56": 2.1, "60": 4.2},
    rings:{"45,29": {"land": [45, 30]}, "43,25": {"land": [43, 24]}},
    books:{"19,33": 0, "43,45": 2},
    tablets:{"5,19": ["Cut into the wall at the foot of the cellar stair, blackened", "Here lie the folk of Ashfield, who kept the hearths of the valley and were kept by them.", "“Not by might, nor by power, but by my spirit, saith the LORD of hosts.” — Zechariah 4:6", "(The chapel above is bound. The way to it is down, through the cellars.)"], "10,32": ["Scratched on a hearthstone by the burning floor", "The fire is still in the floor here, eleven days and fifteen years after. It breathes — it flares and it dies down and it flares again.", "Watch it breathe. Cross when it sleeps."], "36,10": ["Scratched in the soot of a tomb", "The General said the fire was the Spirit. He said it at the top of his voice, every night, for eleven nights."], "29,8": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains still warm."], "23,10": ["High in the bellows-loft", "The great bellows that warmed the cellars hung from here. The rope is gone; the hook is not."], "40,34": ["Past the old fall in the floor", "The floor went in the year of the fire and took the wine-racks with it. The cellarer crossed on a ring and a crook to save what he could."], "42,8": ["In the drifted room", "The ash blew in under the door and drifted, and nobody has had breath enough to clear it since."], "52,31": ["Low in the coal-store", "No lamp since the fires went wrong. The cellarers kept their coin under the coal, where only a lamp would find it."], "32,54": ["Scratched along the gallery wall", "Three vanes the brothers set here to draw the smoke out through the shafts. They turn on a breath of wind — but there has been no wind down here since the fire.", "“The wind bloweth where it listeth.” We cannot make it blow."], "47,67": ["A tablet over the tomb-stair", "Below lies the General, who was loud and tireless and certain, and called it all the Spirit."]} },
  { name:'Gideon’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[50,71],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:130,pot:['potion',2]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, written in ash','Fifteen years ago the fire took Ashfield, eleven days of it, and the General shouting in the square the whole time that it was the Spirit. We laid him here with his ram’s horn — he had blown it to call the town to every meeting, and never once waited to hear what answered.','Within the month the tomb stood open and empty. The horn lay where he had been. The ash would not settle on it.'] } } ],
  7:[
  { name:'The Crypt of the Kings', fog:[7,34], noNook:true, rows:[
'##############################################################################',
'##########################....N.....##########################################',
'##########################..........##########################################',
'##########################..........##########################################',
'##########################..........##########################################',
'##########################..........######...C.###############################',
'##########################..........######.....###############################',
'##########################..........######.....###############################',
'##########################t.........######f....###############################',
'##############################GG############.#################################',
'##################.............t..................T###########################',
'##################.................................###########################',
'####T......T######.................................###########################',
'####........######....................c............###########################',
'####........######.................................2..########################',
'####...............................................2.C########################',
'####......................O...............O........2..########################',
'####...............................................###########################',
'####........######.................................###########################',
'####.t......######............T.t.....T............###########################',
'####........######.................................#......C###################',
'#######S##########.............p...................#.......###################',
'##################................C........................###################',
'##################........O...............O.............b..###################',
'####..........####.................................#.......###################',
'####..........####....c.......T.......T............#.......###################',
'####....P.....####.................................#.......###################',
'#..#.......O..####.................................#t......###################',
'#C.1..O.......,,.............................t.....###########################',
'#..#..........####........O...............O........###########################',
'####....B.....####............s....................###########################',
'####.......t..####..........................q......###########################',
'####..........####.................................###########################',
'##################.k...............................###########################',
'##################T...............................C###########################',
'########################W#########LLL#########################################',
'######################.....#######...#########################################',
'######################....t#######...#########################################',
'######################C....#######...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################,,,#########################################',
'##############################........................................C#######',
'##############################...........H.t...........................#######',
'##############################.........................................#######',
'##############################......p..................................#######',
'##############################............................c............#######',
'###########################.C#.........................................#######',
'###########################f....O.............................f........#######',
'###########################..#.........................................#######',
'##############################....................................x....#######',
'##############################.........................................#######',
'##############################..t.............m........................#..####',
'##############################................................O........#..####',
'##############################..........................s..............4.Q####',
'##############################.........................................4..####',
'##############################........f....O...........................#..####',
'##############################......................x..................#..####',
'##############################....................................c....#######',
'##############################.........................................#######',
'##############################..........x........O....f................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'#################################################33###########################',
'##############################################........########################',
'##############################################.t......########################',
'##############################################........########################',
'##############################################........########################',
'##############################################........########################',
'##############################################........########################',
'##############################################....v...########################',
'##############################################################################',
'##############################################################################',
'##############################################################################'],
    raised:[{"r": [42, 44, 70, 46], "h": 2.6}, {"r": [45, 28, 50, 34], "h": 7.0}, {"r": [30, 19, 38, 25], "h": 4.0}, {"r": [4, 12, 11, 21], "h": 5.0}, {"r": [18, 10, 50, 34], "h": 2.5}, {"r": [51, 14, 53, 16], "h": 2.5}, {"r": [26, 1, 35, 9], "h": 2.5}, {"r": [42, 5, 46, 9], "h": 2.5}, {"r": [51, 20, 58, 27], "h": 2.5}, {"r": [22, 35, 26, 38], "h": 2.5}, {"r": [0, 24, 17, 32], "h": 2.5}, {"r": [34, 35, 36, 35], "h": 2.5}],
    ramps:[{"r": [12, 15, 17, 17], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [33, 15, 35, 18], "axis": "y", "h0": 2.5, "h1": 4.0}, {"r": [33, 26, 35, 29], "axis": "y", "h0": 4.0, "h1": 2.5}, {"r": [34, 36, 36, 41], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [3, 11, 18, 22], "h": 9.6}, {"r": [17, 9, 51, 35], "h": 11.0}, {"r": [25, 0, 36, 9], "h": 5.6}, {"r": [41, 4, 47, 9], "h": 5.0}, {"r": [50, 13, 59, 28], "h": 5.6}, {"r": [0, 23, 18, 33], "h": 6.0}, {"r": [21, 35, 27, 39], "h": 5.0}, {"r": [33, 35, 37, 43], "h": 6.4}, {"r": [26, 43, 75, 64], "h": 7.0}],
    dark:[52, 20, 58, 27],
    links:{ '7,21':{to:'world'}, '30,1':{to:'nave'}, '50,72':{to:1,at:[22,5],face:0} },
    chests:{"1,28": {"key": 1}, "53,15": {"map": true}, "70,44": {"compass": true}, "73,56": {"bosskey": true}, "45,5": {"gold": 150, "pot": ["potion", 2]}, "28,49": {"gold": 120, "pot": ["potion", 2]}, "50,34": {"gold": 120, "pot": ["potion", 2]}, "58,20": {"gold": 90, "pot": ["elixir", 1]}, "22,38": {"gold": 80, "pot": ["potion", 1]}, "34,22": {"gold": 100, "pot": ["potion", 1]}},
    gates:{ '1':{when:'plates',cells:['8,26'],msg:'⛓ The plate sinks under the ossuary — and the bars over the little alcove grind up.'},
            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The crypt hall falls quiet — the bars over the alcove in the east wall grind up.'},
            '3':{when:'clear',rect:[30,44,70,64],msg:'⛓ The Stormbound Warden falls. In the south wall a gate grinds up over a stair going down — to the tomb.'},
            '4':{when:'rods',msg:'⚡ The third rod takes the charge — and all three ring out together, and in the east wall the vault gate grinds up.'} },
    storms:{"42,8": "e", "38,58": "e", "62,50": "s", "54,62": "w", "27,50": "e"},
    rings:{},
    books:{"19,33": 0, "43,45": 2},
    tablets:{"5,19": ["Cut into the wall at the foot of the crypt stair", "Here lie the kings of Stormgate, and the guard that kept them, and the people they kept.", "“Ye also, as lively stones, are built up a spiritual house.” — 1 Peter 2:5", "(The cathedral above is bound. The way to it is down, through the royal crypt.)"], "11,31": ["A tablet in the ossuary-room", "The brothers set the old ossuaries on runners so they could be moved to sweep. Lean on one and it will go.", "There is a plate in the floor that wants a weight."], "31,10": ["Scratched in the copper of a tomb’s nameplate", "Since the storm came the old storm-columns the king’s grandfather set down here to keep the damp out have never stopped. Nothing crosses them."], "26,8": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General in chains that crackle."], "45,28": ["High in the herald’s gallery", "From here the heralds cried the names of the kings as they were carried down. The brothers say you can still hear it when the storm is up."], "52,27": ["Low in the chantry", "No lamp has burned in the chantry since the storm came down. The brothers hid the altar-plate here, in the dark."], "32,19": ["On the kings’ dais", "Here the kings of Stormgate lay in state, one after another, before they were carried down. The brothers say the dais remembers every one of them."], "26,37": ["Inside the walled-up tomb", "A king the town would rather forget. The brothers walled him up — and then, ashamed, cut over the door: “Judge not.”"], "32,54": ["Scratched along the gallery wall", "Three copper rods the brothers set to carry the storm off. A bolt that strikes one runs to the vault and turns its lock.", "The General had the shield for it. She never once stood in the lightning for anybody."], "47,67": ["A tablet over the tomb-stair", "Below lies the General, who kept the king’s door for ten years and never asked after the king."]} },
  { name:'Ruth’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'#################...........################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[50,71],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:150,pot:['potion',3]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry, the ink run with damp','Fifteen years ago the storm came out of the king’s own hand, and the General fell at his side. We laid her here with her shield on her breast — she had carried it ten years at his door, and never once held it over anyone.','Within the month the tomb stood open and empty. The shield lay where she had been. The lightning would not touch it.'] } } ],
  8:[
  { name:'The Barrow of the Fallen Knights', fog:[7,34], noNook:true, rows:[
'##############################################################################',
'#############################....N.....#######################################',
'#############################..........#######################################',
'#############################..........#######################################',
'#############################..........#######################################',
'#############################..........###...C.###############################',
'#############################..........###.....###############################',
'#############################..........###.....###############################',
'#############################t.........###f....###############################',
'#################################GG#########a#################################',
'##################C....t............t.............T###########################',
'##################.................................###########################',
'####T......T######......q..........................###########################',
'####........######....................c............###########################',
'####........######.................................2..########################',
'####.....................C....t....................2.C########################',
'####......................O.......O.......O........2..########################',
'####...............................................###########################',
'####........######.................................###########################',
'####.t......######.................................###########################',
'####........######............p....................###########################',
'#######S##########.................................###########################',
'##################.................................###########################',
'##################........O.......O................###########################',
'####.....t....####.................................###########################',
'####.g.....g..####....c....................R.......###########################',
'####..........####......................XXXXXXXXXXX###########################',
'####..........####......................XXXXXXXXXXX###########################',
'#B.W.....P....rr........................XXXXXXXXXXX###########################',
'####..........####..........s..........#.....R.....###########################',
'####..........####.....................#...........###########################',
'####..g.....g.####.....................#...........###########################',
'####..........####.....................#...........###########################',
'########1#########.k...................#...........###########################',
'#######.C.########T....................#t........C.###########################',
'##################################LLL#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################,,,#########################################',
'##############################.........................................#...###',
'##############################............kt...........................4.Q.###',
'##############################......O...........O...........O..........4...###',
'##############################.........................................#...###',
'##############################........I................................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################.............................D...........#######',
'##############################..........D..............................#######',
'##############################.........................................#######',
'##############################......................D..................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################........................p..............C.#######',
'##############################......c..................................#######',
'##############################........O...........O.....O........q.....#######',
'##############################................m........................#######',
'##############################..t.............................s........#######',
'##############################.........................................#######',
'##############################.........................................#######',
'#################################################55###########################',
'########################################.....................#################',
'########################################.M........W.......e..#################',
'########################################.....................#################',
'########################################.a...................#################',
'########################################.....................#################',
'########################################.......t..........o..#################',
'########################################.....................#################',
'########################################.U...................#################',
'##################################################6###########################',
'###############################################.......########################',
'###############################################.......########################',
'###############################################...v...########################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################'],
    raised:[{"r": [65, 57, 70, 63], "h": 2.4}, {"r": [18, 10, 23, 13], "h": 7.0}, {"r": [24, 15, 36, 24], "h": 0.9}, {"r": [4, 12, 11, 21], "h": 5.0}, {"r": [18, 10, 50, 34], "h": 2.5}, {"r": [51, 14, 53, 16], "h": 2.5}, {"r": [29, 1, 38, 9], "h": 2.5}, {"r": [42, 5, 46, 9], "h": 2.5}, {"r": [0, 24, 17, 34], "h": 2.5}, {"r": [34, 35, 36, 35], "h": 2.5}],
    ramps:[{"r": [12, 15, 17, 17], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [29, 25, 31, 28], "axis": "y", "h0": 0.9, "h1": 2.5}, {"r": [34, 36, 36, 41], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [3, 11, 18, 22], "h": 9.6}, {"r": [17, 9, 51, 35], "h": 11.0}, {"r": [28, 0, 39, 9], "h": 5.6}, {"r": [41, 4, 47, 9], "h": 5.0}, {"r": [50, 13, 54, 17], "h": 5.0}, {"r": [0, 23, 18, 35], "h": 6.0}, {"r": [33, 35, 37, 43], "h": 6.4}, {"r": [30, 44, 75, 64], "h": 6.4}, {"r": [40, 65, 60, 73], "h": 5.4}],
    dark:[4, 24, 13, 32],
    water:[{"r": [30, 50, 70, 56], "hi": 2.15, "start": "hi"}],
    links:{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '50,77':{to:1,at:[22,5],face:0} },
    chests:{"8,34": {"key": 1}, "53,15": {"map": true}, "69,58": {"compass": true}, "73,45": {"bosskey": true}, "45,5": {"gold": 180, "pot": ["potion", 2]}, "25,15": {"gold": 90, "pot": ["potion", 1]}, "18,10": {"gold": 120, "pot": ["potion", 2]}, "49,34": {"gold": 90, "pot": ["elixir", 1]}},
    gates:{ '1':{when:'plates',cells:['9,28'],msg:'⛓ The ossuary settles on the plate — and under the floor a chain runs, and the bars over the little alcove in the south wall grind up.'},
            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The barrow hall falls quiet — the bars over the alcove in the east wall grind up.'},
            '4':{when:'relic',msg:'🫒 You touch the oil to the seal — the knights’ seal, a sword and a crown. It drinks it, and goes dark, and the vault gate grinds up into the roof.'},
            '5':{when:'clear',rect:[30,57,70,64],msg:'⛓ The Drowned Warden falls. In the south wall a gate grinds up on the chamber of the light-shaft.'},
            '6':{when:'sun',disc:'58,71',msg:'☀ The light strikes the sun-disc full on — and the gate over the stair going down grinds up. To the tomb.'} },
    roots:{"14,28": {}},
    pull:{"1,28": true},
    storms:{"42,8": "e"},
    suns:{"41,73": "n"},
    mirrors:{"41,67": 1},
    brackets:{"58,67": 0},
    rings:{"45,29": {"land": [45, 30]}, "43,25": {"land": [43, 24]}},
    books:{"19,33": 0, "42,45": 2},
    tablets:{"5,19": ["Cut over the barrow stair", "Here lie the knights of Shadowmere, who kept the marsh road — and who kept on keeping it after they were dead, until the brothers laid them down.", "“Are they not all ministering spirits, sent forth to minister for them who shall be heirs of salvation?” — Hebrews 1:14", "(The chapel above is bound. The way to it is down.)"], "9,24": ["A tablet in the dark sepulchre", "The knights’ horses are buried in the niche behind this wall, in a stone ossuary. When the roof came down they bricked the niche shut and left it.", "The plate in the floor was for the ossuary. It wants a weight."], "36,10": ["Scratched in the plaster by the stair", "Below are the drowned galleries. The marsh came in. General Samuel had a bell for the water, and a rope for the ledges, and a mirror for the dark — and he used none of them. He used to say the enemy left him nothing to do but watch."], "31,20": ["On the lid of a knight’s tomb", "He studied them. That is all it says."], "29,8": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the nave — where the shadow hangs the General among the knights he lost."], "30,15": ["In the sunken barrow", "The knights who fell at the ford lie here together, under the floor of the hall, so that the living walk over them every day and do not forget."], "23,10": ["High in the banner-loft", "The banners of the fallen hung here, one for every knight. The brothers took them down when they would not stop moving."], "40,34": ["Past the sunken grave", "The floor gave way over a knight’s grave. The brothers crossed on a ring and a crook, and left his sword where it lay."], "43,45": ["A tablet by the bell-post", "The General’s bell hung here. Rung once, the water went down; rung again, it came back up. The brothers used it to wash the floors.", "The knights on the far shore will not let you rest once you are among them."], "32,62": ["Scratched along the far shore", "There is a ledge in the east where the water never reaches. The General kept the compass up there. Nobody ever saw him climb."], "47,71": ["A tablet in the chamber of the light-shaft", "A shaft of noon comes down here into a bronze bowl. The dust has banked across it, and a pier fell in the way. Two mirrors: one stand, one bracket emptied. The disc wants the light."]} },
  { name:'Samuel’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[50,76],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:180,pot:['potion',3]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry','Twelve years ago the General went up to the chapel to look at the thing in the nave — to look closer — and did not come down. We laid an empty coffin here. In the morning there was a horn of oil in it, and his body was gone from the chapel floor, and hanging in the nave.'] } } ],
  9:[
  { name:'The Ossuary of the Pilgrims', fog:[7,34], noNook:true, rows:[
'##############################################################################',
'#############################....N.....#######################################',
'#############################..........#######################################',
'#############################..........#######################################',
'#############################..........#######################################',
'#############################..........###...C.###############################',
'#############################..........###.g...###############################',
'#############################..........###....g###############################',
'#############################t.........###.....###############################',
'#################################GG#########r#################################',
'##################C....t............t.............T###########################',
'##################.................................###########################',
'####T......T######......q..........................###########################',
'####........######....................c|...........###########################',
'####........######.................................2..########################',
'####...............................................2.C########################',
'####......................O.......O.......O........2..########################',
'####...............................................###########################',
'####........######.................................###########################',
'####.t......######.................................###########################',
'####........######............p....................###########################',
'#######S##########.................................###########################',
'##################.................................###########################',
'##################........O.......O................###########################',
'####R..XXX....####.................................###########################',
'####.P.XXX.t..####....c............................###########################',
'####...XXX....####.................................###########################',
'####...XXX....####.................................###########################',
'####...XXX....aa...................................###########################',
'####...XXX....####..........s......................###########################',
'####.B.XXX..R.####.................................###########################',
'####...XXX....####.................................###########################',
'####...XXX....####.................................###########################',
'####1#############.k...............................###########################',
'###.C.############T................................###########################',
'##################################LLL###W#####################################',
'##################################...#.....###################################',
'##################################...#....t###################################',
'##################################...#C....###################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################...#########################################',
'##################################,,,#########################################',
'##############################.........................................#...###',
'##############################............kt...........................4.Q.###',
'##############################....x...............................x....4...###',
'###########################..#.........................................#...###',
'###########################C.7..........O...............O..............#######',
'###########################..#.........................................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################f........................................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################.........................................#######',
'##############################..........................b..............#######',
'##############################.........................................#######',
'##############################......c........................I.........#######',
'##############################....................x...................C#######',
'##############################.........................................#######',
'##############################..............m..........................#######',
'##############################..t..........................s.........q.#######',
'##############################.........................................#######',
'##############################.........................................#######',
'#################################################55###########################',
'########################################.....................#################',
'########################################..M............o.....#################',
'########################################..a..................#################',
'########################################.....................#################',
'########################################.............t.......#################',
'########################################.....................#################',
'########################################.....................#################',
'########################################..e.........W......U.#################',
'##################################################6###########################',
'###############################################.......########################',
'###############################################.......########################',
'###############################################...v...########################',
'##############################################################################',
'##############################################################################',
'##############################################################################',
'##############################################################################'],
    raised:[{"r": [69, 58, 70, 63], "h": 2.4}, {"r": [40, 10, 50, 24], "h": 4.5}, {"r": [18, 10, 23, 13], "h": 7.0}, {"r": [4, 12, 11, 21], "h": 5.0}, {"r": [18, 10, 50, 34], "h": 2.5}, {"r": [51, 14, 53, 16], "h": 4.5}, {"r": [29, 1, 38, 9], "h": 2.5}, {"r": [42, 5, 46, 9], "h": 4.5}, {"r": [38, 35, 42, 38], "h": 2.5}, {"r": [0, 24, 17, 34], "h": 2.5}, {"r": [34, 35, 36, 35], "h": 2.5}],
    ramps:[{"r": [12, 15, 17, 17], "axis": "x", "h0": 5.0, "h1": 2.5}, {"r": [35, 20, 39, 22], "axis": "x", "h0": 2.5, "h1": 4.5}, {"r": [34, 36, 36, 41], "axis": "y", "h0": 2.5, "h1": 0.0}],
    tall:[{"r": [3, 11, 18, 22], "h": 9.6}, {"r": [17, 9, 51, 35], "h": 11.0}, {"r": [28, 0, 39, 9], "h": 5.6}, {"r": [41, 4, 47, 9], "h": 5.0}, {"r": [50, 13, 54, 17], "h": 5.0}, {"r": [0, 23, 18, 35], "h": 6.0}, {"r": [33, 35, 37, 43], "h": 6.4}, {"r": [30, 44, 75, 64], "h": 6.4}, {"r": [40, 65, 60, 73], "h": 5.4}],
    dark:[42, 5, 46, 8],
    water:[{"r": [62, 56, 68, 64], "hi": 2.15, "start": "hi"}],
    links:{ '7,21':{to:'world'}, '33,1':{to:'nave'}, '50,77':{to:1,at:[22,5],face:0} },
    chests:{"4,34": {"key": 1}, "53,15": {"map": true}, "70,59": {"compass": true}, "73,45": {"bosskey": true}, "45,5": {"gold": 220, "pot": ["potion", 2]}, "18,10": {"gold": 150, "pot": ["potion", 2]}, "27,48": {"gold": 200, "pot": ["potion", 2]}, "38,38": {"gold": 120, "pot": ["elixir", 1]}},
    gates:{ '1':{when:'plates',cells:['5,25'],msg:'⛓ The ossuary grinds onto the plate — and the bars over the little alcove in the south wall go up.'},
            '2':{when:'clear',rect:[18,10,50,34],msg:'⛓ The pilgrims’ hall falls quiet — the bars over the alcove in the east wall grind up.'},
            '4':{when:'relic',msg:'🎺 One note on the trumpet — clear, and long, and it does not echo. The vault gate goes up as if it had been waiting for it.'},
            '5':{when:'clear',rect:[30,53,70,64],msg:'⛓ The Void Warden falls. In the south wall a gate grinds up on the chamber of the light-shaft.'},
            '6':{when:'sun',disc:'55,67',msg:'☀ The light strikes the sun-disc — and the gate over the stair going down grinds up. To the tomb.'},
            '7':{when:'rods',msg:'⚡ The third rod takes the charge — and the little gate in the west wall rattles up.'} },
    roots:{"44,9": {}},
    storms:{"30,52": "e"},
    suns:{"59,73": "w"},
    mirrors:{"42,67": 1},
    brackets:{"42,73": 0},
    rings:{"4,24": {"land": [5, 24]}, "12,30": {"land": [11, 30]}},
    books:{"19,33": 0, "42,45": 2},
    tablets:{"5,19": ["Cut over the ossuary stair", "The pilgrims who came to Hellgate to pray against the dark, and died at its gate, are laid here — ten thousand, by the brothers’ count, and every one by name.", "“For the trumpet shall sound, and the dead shall be raised incorruptible.” — 1 Corinthians 15:52", "(The cathedral above is bound. The way to it is down.)"], "11,25": ["A tablet on the near side of the chasm", "The floor here went down into the dark in the year of the fire. The brothers set rings on posts to cross it with a crook.", "On the far side, the ossuary of the first pilgrims, and a plate in the floor that wants its weight."], "36,10": ["Scratched by the stair down", "Below: the void galleries. The lightning the Thunder Lord sent north came down here and stayed. Water stands in the east corner. And at the end of it all a shaft of light the General would not look at."], "31,20": ["On the lid of a pilgrim’s tomb", "“And God shall wipe away all tears from their eyes.”"], "29,8": ["Over the stair to the nave", "The brothers’ resting-room is above, and above that the desecrated nave — where the shadow hangs the General."], "23,10": ["High in the bell-loft", "The pilgrims’ bell hung here, rung once for every pilgrim who reached the city. It has not rung in fifteen years."], "42,37": ["Inside the walled tomb", "A pilgrim who came the whole way on foot and died at the gate. The brothers walled him in with what he carried: a little coin, a scrip, a psalter."], "43,45": ["A tablet by the storm-column", "A bolt crosses the whole gallery, wall to wall. Nothing walks through it — nothing without a shield made for it. Three copper rods want the charge: two on this side, one on the far side."], "32,62": ["Scratched along the south wall", "Water in the east corner, and a ledge over it, and the General’s compass on the ledge. There is a bell-post at the water’s edge, with no bell in it."], "53,70": ["A tablet in the chamber of the light-shaft", "The shaft throws the light along the floor. A pier is down across it. One bracket stands empty, and one mirror turns, and the dust is banked between. The disc wants the light."]} },
  { name:'Michael’s Tomb', rows:[
'############################################',
'############################################',
'#################...........################',
'#################.....u.....################',
'#################...........################',
'#################...........################',
'#################...........################',
'#################.F.......F.################',
'####################,,,,,###################',
'####################.....###################',
'###################.......##################',
'#################...........################',
'################......O......###############',
'###############...............##############',
'##############.k.............t.#############',
'##############.................###.......###',
'#############...................##.....C.###',
'#############...................##.......###',
'#############...................##.......###',
'#############...O.....A.....O............###',
'#############...................##.......###',
'#############...................##.......###',
'#############...................##.......###',
'##############.................###.......###',
'##############...l.........l...#############',
'###############...............##############',
'################......O......###############',
'#################...........################',
'###################.......##################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################',
'############################################'],
    dome:{c:[22,20],r:9,h:5.0},
    links:{ '22,3':{to:0,at:[50,76],face:Math.PI} }, spawn:[22,5],
    chests:{ '39,17':{gold:220,pot:['potion',3]} }, gates:{}, rings:{}, books:{ '15,15':1 },
    tablets:{ '29,15':['The brothers’ last entry','The General held the gate twenty years and never slept two nights together. When the dark came he was the last man standing in it — and then he lay down in it, as if he were glad to. We laid him here. In the morning a trumpet lay where he had been, and the void would not touch it.'] } } ]

  };
  // V156: each town's catacombs in their own words — what is buried there, the general's tomb, the vision, the tool he or she
  //  gives, the way back up; and how the town's own way down looks from the churchyard
  const CFG={
    0:{ entrance:'mausoleum', wayIn:'in the churchyard a mausoleum stands open, its stair going down into the catacombs.', motif:'lamb',
      intro:['Cool air, and the smell of old stone and candle-wax. The shepherds of Hearthvale are buried here, shelf above shelf.','The chapel overhead is bound by the dark. The way to it is through the tombs below.','Doors here stay open once opened, and halls stay cleared. Look for small keys, and the map.'],
      warden:{name:'The Warden of the Tombs',tip:'👹 The Warden of the Tombs — a brute: its fists come down after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'staff',relic:'crook',emoji:'🪝',name:'Shepherd’s Staff',take:'🙏 Take the crook',zone:''},
      greatKey:['Heavy, gold, and warm to the touch. A crook and a cross are cut into its bow.','It opens the great door beyond the chasm on the first level — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The brothers have laid flowers in it anyway, and left the lid where it lies.','“He is not here: for he is risen.” — Matthew 28:6 · The General walks the wall of Hearthvale again.'],
        again:['Go up, knight. The crook will carry you over the chasms the brothers cut.','The great key is in the crypts above — the ossuary set in the wall will give it up to the crook. Then the great door on the first level, the brothers’ fire, and the nave — where my body hangs.','Break the chains. And trust the One who raises the dead.'],
        open:['The tomb lies open, the lid dragged aside — and it is empty. Only his crook lies in the dust where he was laid.','You kneel. And the dome fills with a light that does not come from the oculus.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the shadow took Hearthvale. Within the month it took my body from this tomb and carried it up into the nave, and hung it there in chains, to mock the One I served. But the dead are not lost to God. He lets you see me now, as He sees me.','I knew every word of His book by heart, and never once trusted the One who spoke it. That is how the shadow took me.','Before you go up to break those chains, let me see you stand. A shepherd must turn the wolf aside before he can strike it. In this light my blows cannot kill you — but they will teach you.','Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You can turn a blow.','But a sword was never what the wolf wanted from me. It asked a question, the same one it asked in the garden — yea, hath God said? — and I reached for the page and found I had only ever had the memory of it.','So I will ask you what I could not answer.'],
        give:['Then take my crook — the shadow would not touch it. It kept my sheep; let it keep you.','{tool} — and Ⓐ Hook with it: catch the iron rings across a chasm and it swings you over; pull a lever out of reach; draw a stone ossuary out of its slot toward you.','The great key lies across the chasm of rings, north-east of the great hall — the crook will take you over. Then the great door at the head of the hall, the brothers’ fire — and the nave, where my body hangs in its chains.','“Thy rod and thy staff they comfort me.” — Psalm 23:4'],
        toast:'🪝 The Shepherd’s Staff is yours — and his teaching is in your journal.',
        journal:'Down in the catacombs under Hearthvale\'s chapel I found {general}\'s tomb empty — the shadow has his body chained in the nave. The Lord gave me a vision of him: he sparred with me and asked me what Scripture is. {head}: {doc} He gave me his crook — the Shepherd\'s Staff.',
        codex:['2 Timothy 3:16','All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.'] },
      folk:{name:'Brother Hollis',first:'We came back down the day the chapel was cleansed. Four hundred years of lamps — we will not let them go out again.',rest:'Every name on every shelf, read aloud once a year. It takes the whole of Lent.'},
      raiseWhy:null,
      goal:(c,inC,td)=>!c.seen?`${td.name}’s chapel is barred — go down through the mausoleum in its churchyard.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep in the catacombs.`:`Back down into ${td.name}’s catacombs — ${td.general}’s tomb lies deepest.`)
        :!c.bosskey&&!(c.doors&&c.doors['0:22,17'])?'With the crook, swing across the chasm of rings north-east of the great hall — the great key is on the far side.':!(c.doors&&c.doors['0:22,17'])?'The great door at the head of the great hall.':`Up the stair to the nave — ${td.boss} waits.` },
    1:{ entrance:'adit', wayIn:'in the churchyard the old mine adit stands open, its rails running down into the workings under the forge.', motif:'hammer',
      intro:['Warm, still air, and the smell of iron and old coal-smoke. The smiths of Ironhold are buried here, in the galleries their fathers dug.','The chapel overhead is bound by the dark. The way to it is down, through the old workings.','Furnaces gone cold, anvils left where they stood. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Iron Warden',tip:'👹 The Iron Warden — a brute in slag and iron: its blows come down after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'hammer',relic:'hammer',emoji:'🔨',name:'Smith’s Hammer',take:'🙏 Take the hammer',zone:' · 🔨'},
      greatKey:['Heavy, gold, and warm to the touch. A hammer and a cross are cut into its bow.','It opens the great door at the head of the forge hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The smiths have laid a new-forged nail in it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General keeps the gate of Ironhold again — and lets others help her hold it.'],
        again:['Go up, knight. Break the cracked stone with the hammer — the miner the shadow caged is behind the wall at the far end of the smelting gallery.','Free him. Then the two winches in the forge hall, the great key, the great door — and the nave, where my body hangs.','You cannot raise that gate alone. Neither could I. That was the whole of my trouble.'],
        open:['The tomb lies open, the lid shoved aside — and it is empty. Only a smith’s hammer lies in the dust where she was laid.','You kneel. And the dome fills with a light that does not come from the forges.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the shadow took Ironhold. Within the month it dragged me out of this tomb and up into the nave, and hung me there in chains — the woman who never needed anyone, hung up for the town to see. But the dead are not lost to God. He lets you see me now, as He sees me.','I forged my own armour. I would take no gift I had not earned. I prayed the way a soldier reports: my position, my strength, nothing asked. And when the Wraith came it did not break my guard. It only waited for the end of a strength that had never come from anywhere but me.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You turned it — and you did not try to take the blow on your own arm alone. You let the shield do what a shield is for.','My strength was never the question. The question is where strength comes from. So I will ask you what I could not answer.'],
        give:['Then take my hammer — and my armour, as a gift this time, not a wage. I forged them both, and thought I had made myself strong. Let the hammer break what you cannot move — and do not mistake it for the strength.','{tool} — Ⓐ Smash with it: cracked stone and the locks the shadow forged give way to it.','Above you, at the far end of the smelting gallery, the shadow caged a man behind a fall of stone — he came down to keep the forge-lamp lit and never went home. Break the wall. Free him.','The portcullis in the forge hall has two winches, too far apart for one pair of hands. You will need him. “Bear ye one another’s burdens.” — Galatians 6:2'],
        toast:'🔨 The Smith’s Hammer is yours — and her teaching is in your journal.',
        journal:'Deep in the old workings under Ironhold\'s chapel I found {general}\'s tomb empty — her body hangs in the nave. The Lord gave me a vision of her: she sparred with me and asked me who God is. {head}: {doc} She gave me her hammer — the Smith\'s Hammer — and told me I would not raise the gate alone.',
        codex:['Exodus 3:14','And God said unto Moses, I AM THAT I AM.'] },
      folk:{name:'Brother Tubal',first:'We lit the forge-lamps again the day the chapel was cleansed. Fifteen years cold. I had forgotten the sound of a bellows.',rest:'She comes down sometimes, the General, and works the bellows for us. She asks for help with the heavy pieces now. You would not believe what that costs her — or how glad she is to pay it.'},
      raiseWhy:['I was dead, knight. Truly dead. I trusted no strength but my own — and when mine ran out, there was nothing under me, and the shadow hung me here to show the town what self-made strength is worth.','And He has called me out of it, as He called Lazarus out of the tomb — and I could do nothing to help Him do it. Nothing at all. I am born again, and this time I know where strength comes from.'],
      goal:(c,inC,td)=>!c.seen?`${td.name}’s chapel is barred — go down through the old mine adit in its churchyard.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep in the old workings.`:`Back down into ${td.name}’s workings — ${td.general}’s tomb lies deepest.`)
        :!c.helper?'Break the cracked wall in the workings with the hammer, and free the caged miner.':!(c.gates&&c.gates['0:3'])?'The two winches in the forge hall — turn them together with Brother Tubal.':!(c.doors&&c.doors['0:9,30'])?'The great key, then the great door at the head of the forge hall.':`Up the stair to the nave — ${td.boss} waits.` },
    2:{ entrance:'seacave', wayIn:'below the churchyard wall a sea-stair goes down into the caves under the quay.', motif:'net',
      intro:['Salt air, cold and wet, and the slap of water somewhere below. The fisherfolk of Saltmere are buried here, in the caves the sea cut under the town.','The chapel overhead is bound by the dark. The way to it is down, through the sea-caves.','Doors stay open once opened; halls stay cleared. Look for keys, and the map — and mind the tide.'],
      warden:{name:'The Drowned Warden',tip:'👹 The Drowned Warden — a brute, slow and heavy with sea-water: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'bell',relic:'bell',emoji:'🔔',name:'Tide Bell',take:'🙏 Take the bell',zone:' · 🔔'},
      greatKey:['Heavy, gold, and warm to the touch. A bell and a cross are cut into its bow.','It opens the great door at the head of the net-menders’ hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The fisherfolk have hung a net over it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General walks the quay of Saltmere again — and knows every name on it.'],
        again:['Go up, knight. Ring the bell from the ledges in the flooded galleries and the tide will go out for you.','On the floor of the galleries, and behind the stone they mortared over, are the people I stopped counting. Read their names. All of them.','Then the ledger-vault will open, and the great key, and the great door — and the nave, where my body hangs.'],
        open:['The tomb lies open, the lid dragged aside — and it is empty. Only a small bronze bell lies in the wet where he was laid.','You kneel. And the dome fills with a light that does not come off the water.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the shadow came in on the tide and took Saltmere. Within the month it took me out of this tomb and hung me in the nave in chains, with my ledger at my feet. But the dead are not lost to God. He lets you see me now, as He sees me.','I kept Saltmere’s accounts for twenty years. Souls became hands, hands became numbers, numbers became acceptable losses. The Specter took the ones I had stopped counting first — and I did not notice they were gone until the column would not balance.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You watched me, not my sword. You looked at the one in front of you.','That was the thing I lost. So I will ask you what I could not answer — what a person is.'],
        give:['Then take my bell — and my gauntlets. I rang the bell to call the tide in, to float the boats, to get the catch counted. Ring it now to let the water go out, and go down to where they are.','{tool} — Ⓐ Ring it at the bell-posts on the ledges, and the tide in those galleries rises or falls: at high water the roped crates float into a bridge; at low water the floor of the galleries is yours to walk.','The people I stopped counting are down there, and behind the stone they mortared over — the hammer will open it. Read their names, every one. The gate of my ledger-vault opens to nothing else.','“He calleth his own sheep by name, and leadeth them out.” — John 10:3'],
        toast:'🔔 The Tide Bell is yours — and his teaching is in your journal.',
        journal:'In the sea-caves under Saltmere\'s chapel I found {general}\'s tomb empty — his body hangs in the nave. The Lord gave me a vision of him: he sparred with me and asked me what a person is. {head}: {doc} He gave me his Tide Bell, and asked me to find the people he stopped counting — by name.',
        codex:['Genesis 1:27','So God created man in his own image, in the image of God created he him; male and female created he them.'] },
      folk:{name:'Sister Abigail',first:'The tide is ours again — we ring the bell twice a day, and the brothers read the names on the posts aloud, all of them, every time.',rest:'The General comes down at low water and walks the floor with us. He stops at every name. Every one.'},
      raiseWhy:['I was dead, knight. Truly dead. I counted my people until I could not see them — and the shadow took me in the middle of a sum, and hung me here with my ledger, to show the town what I had made of them.','And He has called me out of it, as He called Lazarus out of the tomb — by name. He did not count me. He called me. I am born again, and I will learn every name in Saltmere.'],
      goal:(c,inC,td)=>{ const nm=Object.keys(c.names||{}).length; return !c.seen?`${td.name}’s chapel is barred — go down the sea-stair in its churchyard.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep in the sea-caves.`:`Back down into ${td.name}’s sea-caves — ${td.general}’s tomb lies deepest.`)
        :nm<5?`Ring the Tide Bell in the flooded galleries, and find the uncounted — ${nm} of 5 names read.`:!(c.doors&&c.doors['0:14,21'])&&!c.bosskey?'The ledger-vault is open — the great key is inside.':!(c.doors&&c.doors['0:14,21'])?'The great door at the head of the net-menders’ hall.':`Up the stair to the nave — ${td.boss} waits.`; } },
    3:{ entrance:'circle', wayIn:'out in the deep wood west of the village the Old Stones stand in their ring round a sunken stone well, and a stair goes down it into the root-crypts.', motif:'root',
      intro:['Damp earth and old leaves, and roots — roots everywhere, through the walls, through the tombs, thick as a man. The woodsmen of Thornwood are buried here.','The chapel overhead is bound by the dark. The way to it is down, among the roots.','Doors stay open once opened; halls stay cleared. Look for keys, and the map. And mind the dark below — it is darker than it ought to be.'],
      warden:{name:'The Rootbound Warden',tip:'👹 The Rootbound Warden — a brute grown through with roots: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'lantern',relic:'lantern',emoji:'🏮',name:'Deborah’s Lantern',take:'🙏 Take the lantern',zone:' · 🏮'},
      greatKey:['Heavy, gold, and warm to the touch. A lamp and a cross are cut into its bow.','It opens the great door at the head of the woodsmen’s hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The woodsmen keep a lamp burning in it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General walks the woods of Thornwood again — and carries her lamp indoors first.'],
        again:['Go up, knight, and take my lamp into the dark galleries. Burn the roots that choke the way. Find the heart of them.','It is not outside the walls. It never was. It is under the chapel, in the middle of the dark, and it has been there the whole time.','Burn it, and every root that grew from it will wither — the one sealing the vault too. Then the great key, the great door, and the nave — where my body hangs.'],
        open:['The tomb lies open, split through by roots — and it is empty. Only an old iron lantern lies in the leaf-litter where she was laid, unlit.','You kneel. And the dome fills with a light that no lamp gave.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the shadow came up out of the ground and took Thornwood. Within the month the roots split my tomb, and it was carried up into the nave and hung there in chains. But the dead are not lost to God. He lets you see me now, as He sees me.','I burned the rot out of Thornwood twice. Both times I looked outward — over the wall, into the woods, at the strangers on the road. I never once carried this lamp into my own house. The root was under my own chapel the whole time. It was under me.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You did not look past me for the danger. You watched the one in front of you.','So I will ask you what I could not answer — where the rot in a man comes from.'],
        give:['Then take my lantern — and my helm. I carried the lamp along the walls every night and never below. Carry it down, where it was always meant to go.','{tool} — it lights the dark galleries where no torch will burn, and Ⓐ Burn with it to set a root-tangle alight.','In the middle of the dark galleries, behind a knot of roots, is the heart they grow from. Burn it. Every root that grew from it will wither — the one over the vault in the woodsmen’s hall too.','“The spirit of man is the candle of the LORD, searching all the inward parts.” — Proverbs 20:27'],
        toast:'🏮 Deborah’s Lantern is yours — and her teaching is in your journal.',
        journal:'Down among the roots under Thornwood\'s chapel I found {general}\'s tomb empty — her body hangs in the nave. The Lord gave me a vision of her: she sparred with me and asked me where the rot in us comes from. {head}: {doc} She gave me her lantern, and told me the root was never outside the walls.',
        codex:['Romans 5:12','Wherefore, as by one man sin entered into the world, and death by sin; and so death passed upon all men, for that all have sinned.'] },
      folk:{name:'Brother Ash',first:'The roots died back the day the chapel was cleansed — all of them, all at once. We have been clearing them since. Good firewood, as it turns out.',rest:'The General comes down with her lamp every evening, before she walks the walls. Below first, she says. Always below first.'},
      raiseWhy:['I was dead, knight. Truly dead. I hunted the rot everywhere but in myself — and the shadow grew up through me while I watched the road, and hung me here, split through with its roots.','And He has called me out of it, as He called Lazarus out of the tomb. He searched me and knew me, and did not throw me away. I am born again, and I will carry the lamp inward first.'],
      goal:(c,inC,td)=>!c.seen?`${td.name}’s chapel is barred — go down the stone well in the Old Stones, in the wood west of the village.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep among the roots.`:`Back down into ${td.name}’s root-crypts — ${td.general}’s tomb lies deepest.`)
        :!c.heart?'Carry the lantern into the dark galleries, burn the roots — and find their heart.':!c.bosskey&&!(c.doors&&c.doors['0:30,23'])?'The roots have withered — the vault in the woodsmen’s hall is open. The great key is inside.':!(c.doors&&c.doors['0:30,23'])?'The great door at the head of the woodsmen’s hall.':`Up the stair to the nave — ${td.boss} waits.` },
    4:{ entrance:'well', wayIn:'in the market square, by the Caravan Bazaar, the old town well has run dry — and a rope ladder hangs down its shaft into the cisterns below.', motif:'sun',
      intro:['Dry, warm air, and sand underfoot — sand drifted in down the well-shaft, years of it. The caravan-folk of Dusthaven are buried here, in the cisterns their fathers cut.','The chapel overhead is bound by the dark. The way to it is down, through the old cisterns.','Shafts of noon light come down through the rock, and bronze stands stand in the dark to carry it. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Gilded Warden',tip:'👹 The Gilded Warden — a brute plated in stolen gilt: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'mirror',relic:'mirror',emoji:'🪞',name:'Sun Mirror',take:'🙏 Take the mirror',zone:' · 🪞'},
      greatKey:['Heavy, gold, and warm to the touch. A sun and a cross are cut into its bow.','It opens the great door at the head of the cistern — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The caravan-folk have set a little bronze mirror in it, turned up to the oculus, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General preaches in Dusthaven again — and this time he preaches the whole of Him.'],
        again:['Go up, knight, to the Hall of the Teacher. They melted down the mirrors from every stand in the catacombs to gild those images — every one but mine.','There is an empty bracket in the hall where a mirror used to hang. Set mine in it, and turn the sun on the images. They are only plaster under the gilt.','When the last of them falls, the vault in the hall will open, and the great key with it. Then the great door in the cisterns — and the nave, where my body hangs.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a round mirror of polished bronze lies in the dust where he was laid, turned up to the light.','You kneel. And the dome fills with a light that is brighter than the noon.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the shadow came up the dry well and took Dusthaven. Within the month it carried me out of this tomb and up into the nave, and hung me there in chains. But the dead are not lost to God. He lets you see me now, as He sees me.','I preached a Christ my people could carry home: a good teacher, a brave man, a lamp for the road. Nothing they would need saving by. They loved it. They built Him a hall and filled it with His image — a kindly man with a lamp, and no wounds in His hands.','And a lamp, knight, cannot raise the dead. When the Ember Hollow came, the lamp I had given them was all they had, and it went out.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You did not take me for less than I am, and you did not take me for more.','So I will ask you what I could not answer — who He is.'],
        give:['Then take my mirror — and my cloak. I polished this glass every morning and never once looked into it. It does not shine by itself. Nothing does. It only gives back the light that falls on it.','{tool} — Ⓐ Set it in an empty mirror-bracket, and Ⓐ Turn it to send the sun where you will. The light it carries breaks the images the shadow gilded.','In the Hall of the Teacher above you there is an empty bracket where the brothers’ mirror hung. Set mine there. Turn the light on the images — every one. The vault behind them holds the great key.','“But we all, with open face beholding as in a glass the glory of the Lord, are changed into the same image from glory to glory.” — 2 Corinthians 3:18'],
        toast:'🪞 The Sun Mirror is yours — and his teaching is in your journal.',
        journal:'Down in the dry cisterns under Dusthaven\'s chapel I found {general}\'s tomb empty — his body hangs in the nave. The Lord gave me a vision of him: he sparred with me and asked me who Christ is. {head}: {doc} He gave me his Sun Mirror, and told me it only gives back the light that falls on it.',
        codex:['John 1:14','And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.'] },
      folk:{name:'Brother Elam',first:'The well filled again the day the chapel was cleansed — sweet water, the first in fifteen years. We have polished every mirror stand in the cisterns since.',rest:'The General comes down at noon, when the light is in the shafts, and stands in it a while. He says he finally knows what the mirror is for.'},
      raiseWhy:['I was dead, knight. Truly dead. I made the Lord small enough for my people to carry — a teacher, a lamp — and when the dark came, a lamp was not enough to save them, nor me.','And He has called me out of it, as He called Lazarus out of the tomb. No teacher does that. No good man does that. Only God made flesh. I am born again, and I will preach the whole of Him.'],
      goal:(c,inC,td)=>{ const ni=Object.keys(c.idols||{}).length; return !c.seen?`${td.name}’s chapel is barred — climb down the dry well in the market square.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the cisterns.`:`Back down the dry well — ${td.general}’s tomb lies deepest.`)
        :ni<10?`Set the Sun Mirror in the empty bracket in the Hall of the Teacher, and turn the light on the images — ${ni} of 10 fallen.`:!(c.doors&&c.doors['0:22,27'])&&!c.bosskey?'The images are down — the vault in the Hall of the Teacher is open. The great key is inside.':!(c.doors&&c.doors['0:22,27'])?'The great door at the head of the cistern.':`Up the stair to the nave — ${td.boss} waits.`; } },
    5:{ entrance:'falls', wayIn:'east of the town a waterfall drops off a spur of the mountain, and behind the falling water a cave goes into the rock and down into the crypts.', motif:'ice',
      intro:['Cold — a cold that goes straight to the bone, and the breath smoking in front of you. The pilgrims and brothers of Crystalpeak are buried here, under the mountain.','The cathedral overhead is bound by the dark. The way to it is down, through the crypts.','Ice on the floors, ice down the walls. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Frostbound Warden',tip:'👹 The Frostbound Warden — a brute rimed in ice: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'rope',relic:'rope',emoji:'🪢',name:'Lydia’s Rope',take:'🙏 Take the rope',zone:' · 🪢'},
      greatKey:['Heavy, gold, and warm to the touch — the only warm thing in the crypts. A coil of rope and a cross are cut into its bow.','It opens the great door at the head of the frost hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The brothers have hung a rope over it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General walks Crystalpeak again — and sleeps through the night.'],
        again:['Go up, knight, to the frozen falls. The high ledge — I climbed at it every night of my life and never once reached it.','There is a pulley over it. Cast my rope over the pulley and let it take you up. Do not climb. You cannot climb it. Let it lift you.','The great chest is on the ledge. Then the great door in the frost hall — and the nave, where my body hangs.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a coil of rope lies where she was laid, and no frost has touched it.','You kneel. And the dome fills with a light that is warm.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the cold came down the mountain and took Crystalpeak. Within the month it carried me out of this tomb and up into the nave, and hung me there in chains. But the dead are not lost to God. He lets you see me now, as He sees me.','I was pardoned, knight. Years before. The debt was torn up in front of me. And I could not believe it — so I set out to deserve it. Every night I went down to the falls and climbed, to pay a little more of what was already paid.','The Frost Revenant never struck me once. It did not need to. It only let me work, out in the cold, until I had earned everything — and could no longer feel my hands.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. And you did not try to win it all at once. You waited, and took the moment when it was given.','So I will ask you what I could not answer — what it means to be declared righteous.'],
        give:['Then take my rope — and my ring. The brothers gave me the rope the year I was pardoned. I never once let it take my weight.','{tool} — at the foot of a ledge too high and too slick to climb, Ⓐ cast it over the iron pulley above. It will lift you. Not your strength. That is the whole of it.','At the frozen falls above you there is a pulley over the high ledge. The great chest is up there. Let the rope take you up to it.','“He brought me up also out of an horrible pit, out of the miry clay, and set my feet upon a rock.” — Psalm 40:2'],
        toast:'🪢 Lydia’s Rope is yours — and her teaching is in your journal.',
        journal:'Down in the crypts under Crystalpeak\'s cathedral I found {general}\'s tomb empty — her body hangs in the nave. The Lord gave me a vision of her: she sparred with me and asked me what it means to be justified. {head}: {doc} She gave me her rope, and told me not to climb it — to let it lift me.',
        codex:['Ephesians 2:8–9','For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast.'] },
      folk:{name:'Brother Simeon',first:'The ice let go the day the cathedral was cleansed. The falls are running again — you can hear them from the nave. We have a fire in every crypt now.',rest:'The General comes down to the falls sometimes. She does not climb them any more. She sits by the water and listens. She says she is learning to rest.'},
      raiseWhy:['I was dead, knight. Truly dead. I was forgiven and I would not take it — I worked to earn what was already given, until the cold had all of me, and the shadow hung me here to show the town what my striving was worth.','And He has called me out of it, as He called Lazarus out of the tomb. Lazarus did not help. Neither could I. I am born again — by grace, and not of works — and I am learning to rest in it.'],
      goal:(c,inC,td)=>!c.seen?`${td.name}’s cathedral is barred — go in behind the waterfall east of the town.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the crypts.`:`Back down into ${td.name}’s crypts — ${td.general}’s tomb lies deepest.`)
        :!c.bosskey&&!(c.doors&&c.doors['0:33,9'])?'At the frozen falls, cast Lydia’s rope over the pulley — the great chest waits on the high ledge.':!(c.doors&&c.doors['0:33,9'])?'The great door at the head of the frost hall.':`Up the stair to the nave — ${td.boss} waits.` },
    6:{ entrance:'ashcellar', wayIn:'in the churchyard a cellar door lies half-sunk in a drift of ash — clear it, and its stair goes down into the cellars.', motif:'ash',
      intro:['Heat — still, after fifteen years — and the bitter smell of old burning. The folk of Ashfield are buried here, under the town that burned.','The chapel overhead is bound by the dark. The way to it is down, through the cellars.','Ash in drifts, and fire still breathing in the floors. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Charred Warden',tip:'👹 The Charred Warden — a brute still smouldering: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'horn',relic:'horn',emoji:'📯',name:'Gideon’s Horn',take:'🙏 Take the horn',zone:' · 📯'},
      greatKey:['Heavy, gold, and cool to the touch — the only cool thing in the cellars. A ram’s horn and a cross are cut into its bow.','It opens the great door at the head of the cellar hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The brothers have set a sprig of green in it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General keeps Ashfield again — and listens before he speaks.'],
        again:['Go up, knight, to the burnt galleries. The brothers’ wind-vanes there have not turned since the fire.','Blow my horn at them — not as I blew it. Not to call the town to me. Blow it, and let the breath go where it will.','Blow away the ash that chokes the last of them. When all three turn the smoke will go, and the vault with the great key will open. Then the great door in the cellars — and the nave, where my body hangs.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a ram’s horn lies in the ash where he was laid, and no ash has settled on it.','You kneel. And the dome fills with a light, and a stir of air like a breath.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I fell fifteen years ago, when the fire took Ashfield. Within the month the shadow carried me out of this tomb and up into the nave, and hung me there in chains. But the dead are not lost to God. He lets you see me now, as He sees me.','I wanted the fire of Pentecost. I was loud, and tireless, and certain — and I called all of it the Spirit, because it felt like power. The Char Demon gave me every bit of the fire I asked for. Ashfield burned for eleven days.','The Spirit is not my zeal turned up hot. He is the breath of God, and He blows where He wills — and He gives life to the dead. I never once waited for Him. I only ever shouted.','Before you go up, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You did not rush me. You waited for the moment, and took it when it came.','So I will ask you what I could not answer — how the dead are made alive.'],
        give:['Then take my horn — and my sword. I blew this horn to call the town to me. Blow it now and let the breath go where it is sent.','{tool} — Ⓐ Blow it at the ash that chokes a way and the breath will scatter it; blow it at the brothers’ wind-vanes and they will turn.','In the burnt galleries above you, three vanes stand still. Turn them all — the smoke will go, and the vault with the great key will open.','“Come from the four winds, O breath, and breathe upon these slain, that they may live.” — Ezekiel 37:9'],
        toast:'📯 Gideon’s Horn is yours — and his teaching is in your journal.',
        journal:'Down in the ash-choked cellars under Ashfield\'s chapel I found {general}\'s tomb empty — his body hangs in the nave. The Lord gave me a vision of him: he sparred with me and asked me how the dead are made alive. {head}: {doc} He gave me his ram\'s horn, and told me to let the breath go where it is sent.',
        codex:['John 3:8','The wind bloweth where it listeth, and thou hearest the sound thereof, but canst not tell whence it cometh, and whither it goeth: so is every one that is born of the Spirit.'] },
      folk:{name:'Brother Hadad',first:'The fires in the floors went out the day the chapel was cleansed — all of them at once, like a breath blown out. We have swept the cellars since. There is green coming up in the churchyard.',rest:'The General comes down to the galleries sometimes and stands under the vanes and watches them turn. He does not say anything. He says he is learning to listen.'},
      raiseWhy:['I was dead, knight. Truly dead. I took my own fire for the Spirit of God, and it burned my town and me with it, and the shadow hung me here in the smoke.','And He has called me out of it, as He called Lazarus out of the tomb — not with shouting, but with a word. I am born again, of water and of the Spirit, and this time I will wait to hear Him.'],
      goal:(c,inC,td)=>{ const nv=Object.keys(c.vanes||{}).length; return !c.seen?`${td.name}’s chapel is barred — clear the ash from the cellar door in its churchyard.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the cellars.`:`Back down into ${td.name}’s cellars — ${td.general}’s tomb lies deepest.`)
        :nv<3?`Blow Gideon’s horn at the wind-vanes in the burnt galleries — ${nv} of 3 turning.`:!(c.doors&&c.doors['0:33,9'])&&!c.bosskey?'The vanes are turning — the vault in the burnt galleries is open. The great key is inside.':!(c.doors&&c.doors['0:33,9'])?'The great door at the head of the cellar hall.':`Up the stair to the nave — ${td.boss} waits.`; } },
    7:{ entrance:'royalcrypt', wayIn:'beside King Karl’s keep a stair goes down into the royal crypt — a guard keeps its gate, and he does not like what he hears down there at night.', motif:'storm',
      intro:['Damp stone and the smell of rain, and a hum in the air like a storm about to break. The kings of Stormgate are buried here, and their guard, and their people.','The cathedral overhead is bound by the dark. The way to it is down, through the royal crypt.','Lightning still crawls in the old storm-columns. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Stormbound Warden',tip:'👹 The Stormbound Warden — a brute crackling with storm-light: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'shield',relic:'shield',emoji:'🛡️',name:'Ruth’s Shield',take:'🙏 Take the shield',zone:' · 🛡️'},
      greatKey:['Heavy, gold, and humming faintly in your hand. A shield and a cross are cut into its bow.','It opens the great door at the head of the crypt hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The guard have hung a shield over it, the way they mark a grave they are glad of.','“He is not here: for he is risen.” — Matthew 28:6 · The General keeps the king’s door again — and knows the name of everyone who passes it.'],
        again:['Go up, knight, to the storm galleries. Stand in the lightning with my shield raised — hold your guard, and it will not touch you.','And turn the shield to the copper rods, and the bolt will go where you send it. Three rods, and the vault with the great key opens. There is a little room behind the lightning, too, for anyone with a shield.','Then the great door in the crypt — and the nave. The king is there, knight. It is in him. Do not strike him. Turn his blows, and the storm will come out of him.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a round shield lies where she was laid, and the damp has not touched it.','You kneel. And the dome fills with a light like the sky after a storm.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I was captain of the king’s guard. I kept King Karl’s door ten years, and I never once asked after his soul. I counted the stones of Stormgate and not its sheep. I mended the gates while no one preached the Word in his hall.','The thing I guarded him from was already inside him. When the dark came, it was the king’s own hand, crackling with storm-light, that struck me down at his side. Within the month the shadow carried me out of this tomb and hung me in the nave. But the dead are not lost to God. He lets you see me now, as He sees me.','The king is up there, knight. The Thunder Lord is in him. Before you go, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. You held your guard over yourself. Now learn to hold it over someone else.','So I will ask you what I could not answer — what the church is.'],
        give:['Then take my shield. I carried it ten years at a door, and never once held it over anyone. Hold it over them.','{tool} — raise it (hold Guard) and the lightning breaks on it and does not touch you; turn it to a copper rod and the bolt goes where you send it.','In the storm galleries above, three rods want the lightning. Send it to all three and the vault with the great key will open. And in the nave — the king. Do not strike him. Turn his blows with this, and the storm will come out of him.','“Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.” — Ephesians 6:16'],
        toast:'🛡️ Ruth’s Shield is yours — and her teaching is in your journal.',
        journal:'Down in the royal crypt under Stormgate I found {general}\'s tomb empty — her body hangs in the nave. The Lord gave me a vision of her: she sparred with me and asked me what the church is. {head}: {doc} She gave me her shield, and told me the king is in the nave with the storm inside him — and not to strike him.',
        codex:['1 Peter 2:5','Ye also, as lively stones, are built up a spiritual house, an holy priesthood, to offer up spiritual sacrifices, acceptable to God by Jesus Christ.'] },
      folk:{name:'Sergeant Abner',first:'The storm-columns went quiet the day the cathedral was cleansed. The king came down here himself the next morning — to the tombs of his fathers, and then to hers. He stood a long time.',rest:'The General walks the crypt with the king now, of an evening. They do not count the stones. They talk about the people.'},
      raiseWhy:['I was dead, knight. Truly dead. I kept the walls and lost the people, and the storm I guarded the king from struck me down with his own hand, and the shadow hung me here.','And He has called me out of it, as He called Lazarus out of the tomb — by name, as a shepherd calls his own. I am born again, a living stone, and I will keep the people this time, and not the stones.'],
      goal:(c,inC,td)=>{ const nr=Object.keys(c.rods||{}).length; return !c.seen?`${td.name}’s cathedral is barred — go down into the royal crypt beside King Karl’s keep.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the royal crypt.`:`Back down into the royal crypt — ${td.general}’s tomb lies deepest.`)
        :nr<3?`Raise Ruth’s shield in the lightning of the storm galleries and send it to the copper rods — ${nr} of 3 charged.`:!(c.doors&&c.doors['0:30,9'])&&!c.bosskey?'The rods are charged — the vault in the storm galleries is open. The great key is inside.':!(c.doors&&c.doors['0:30,9'])?'The great door at the head of the crypt hall.':`Up the stair to the nave — the king is there. Turn his blows; do not strike him.`; } },
    8:{ entrance:'barrow', wayIn:'out past the last houses of Shadowmere a barrow of the old knights stands in the marsh grass, its stone door sealed. They say it opens to a bell.', motif:'shadow',
      intro:['Cold stone, black and polished, and somewhere water dripping. The knights of Shadowmere are buried here — rank on rank of them, laid out in their armour.','The chapel overhead is bound by the dark. The way to it is down, through the barrow.','Everything you have been given will be wanted here, knight. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Drowned Warden',tip:'👹 The Drowned Warden — a brute, black water running off it: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'oil',relic:'oilhorn',emoji:'🫒',name:'Samuel’s Horn of Oil',take:'🙏 Take the horn of oil',zone:' · 🫒',verb:'Anoint',seal:'The knights’ seal',sealLook:['A seal cut into the gate: a sword, and a crown over it. The stone round it is dark, as if it had been oiled once and the oil gone into it.','It does not want a key. It wants anointing.']},
      greatKey:['Heavy, gold, and cold as the barrow. A horn and a cross are cut into its bow.','It opens the great door at the head of the barrow hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The knights’ widows have left a little flask of oil on it, the way you anoint a thing that is set apart.','“He is not here: for he is risen.” — Matthew 28:6 · The General rides the marsh road again — and does not look at the dark too long.'],
        again:['Go up, knight, to the galleries. Anoint the knights’ seal on the vault with the oil — it opens to nothing else — and the great key is yours.','Then the great door in the barrow hall, and the nave.','The thing up there will wear your shape. Do not admire it. Do not look at it any longer than it takes to strike it.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a horn, capped in gold, lies where he was laid. It smells of olive oil.','You kneel. And the dome fills with a light that throws no shadow at all.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I was captain of the knights of Shadowmere. I studied the enemy longer than any man living. I knew their ranks and their names. I came to admire the discipline of some of them — and admiring is only a short step from wanting.','When the Dark Paladin came, it came in the shape I admired, and I lowered my sword to look closer. That was all it needed. But the dead are not lost to God. He lets you see me now, as He sees me.','Before you go up to it, let me see you stand. Guard as my blow lands — not before, not after — and you will turn it whole. Turn two of them, or drive me back.'],
        sparWin:['…Good. You watched my blade, not my face. That is the whole of it.','So I will ask you what I knew too well, and believed too little.'],
        give:['Then take this — the horn of oil. Samuel of old filled his horn and went out to anoint a king, and did not look on the outward appearance.','{tool} — the knights’ seal on the vault in the galleries wants anointing. Nothing else will open it. The great key is inside.','And in the nave: it will copy you. Strike the one that is not a reflection. The angels that kept the faith are on your side of the fight, knight, not the other — and there are more of them.','“For the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart.” — 1 Samuel 16:7'],
        toast:'🫒 Samuel’s Horn of Oil is yours — and his teaching is in your journal.',
        journal:'Down in the barrow under Shadowmere I found {general}\'s tomb empty — his body hangs in the nave. The Lord gave me a vision of him: he sparred with me and asked me what Scripture teaches about demons. {head}: {doc} He gave me his horn of oil to anoint the knights\' seal on the vault, and told me the thing in the nave will wear my shape.',
        codex:['Hebrews 1:14','Are they not all ministering spirits, sent forth to minister for them who shall be heirs of salvation?'] },
      folk:{name:'Brother Ansel',first:'The water went down the day the chapel was cleansed — all on its own, with no bell. We found the knights’ helms lying in rows on the floor of the galleries, washed clean.',rest:'The General comes down of an evening and reads their names. He does not read the enemy’s any more. He says he has forgotten most of them, and is glad.'},
      raiseWhy:['I was dead, knight. Truly dead. I looked at the dark until I stopped seeing it as dark, and it took the shape I admired, and I lowered my sword.','And He has called me out of it, as He called Lazarus out of the tomb — by name, as a shepherd calls his own. I will keep my eyes on Him now, and know the enemy only as well as I need to beat him.'],
      goal:(c,inC,td)=>!c.dug&&!c.seen?`${td.name}’s chapel is barred — ring the Tide Bell at the knights’ barrow out in the marsh, past the last houses.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the barrow — every tool you carry will be wanted.`:`Back down into ${td.name}’s barrow — ${td.general}’s tomb lies deepest.`)
        :!(c.gates&&c.gates['0:4'])?'Anoint the knights’ seal on the vault in the drowned galleries with Samuel’s horn of oil.':!(c.doors&&c.doors['0:33,9'])&&!c.bosskey?'The vault in the drowned galleries is open — the great key is inside.':!(c.doors&&c.doors['0:33,9'])?'The great door at the head of the barrow hall.':`Up the stair to the nave — ${td.boss} waits. It will wear your shape.` },
    9:{ entrance:'ossuary', wayIn:'just inside the Great Gate, far below the citadel, stands the pilgrims’ ossuary, its door sealed with a stone and an iron ring. A crook could drag it clear.', motif:'void',
      intro:['Dry bone and old smoke, and a quiet so deep it hums. The pilgrims who died at Hellgate’s gate are laid here, shelf over shelf — ten thousand of them.','The cathedral overhead is bound by the dark. The way to it is down, through the ossuary.','Everything you have been given will be wanted here, knight. Doors stay open once opened; halls stay cleared. Look for keys, and the map.'],
      warden:{name:'The Void Warden',tip:'👹 The Void Warden — a brute with the dark showing through it: its blows come after a long heave. Roll clear, or parry, and strike while it reels.'},
      tool:{flag:'trumpet',relic:'trumpet',emoji:'🎺',name:'Michael’s Trumpet',take:'🙏 Take the trumpet',zone:' · 🎺',verb:'Sound',seal:'The sealed vault',sealLook:['A gate of black iron with a gold mouth set in it, like the bell of a horn turned to the wall.','No key fits it. The brothers’ mark over it: a trumpet, and a cross, and the words “at the last”.']},
      greatKey:['Heavy, gold, and warm — the only warm thing down here. A trumpet and a cross are cut into its bow.','It opens the great door at the head of the ossuary hall — and the stair to the nave, where the guardian waits.'],
      tomb:{ clean:['Still empty — and now it always will be. The pilgrims’ children have laid palm branches over it.','“He is not here: for he is risen.” — Matthew 28:6 · The General keeps the gate again — and sleeps at night.'],
        again:['Go up, knight, to the void galleries. Sound the trumpet at the sealed vault — one note — and the great key is yours.','Then the great door in the ossuary hall, and the nave.','The thing up there will offer you rest. Do not take rest from it. Take it from Him — and keep striking.'],
        open:['The tomb lies open, the lid pushed aside — and it is empty. Only a long trumpet of old gold lies where he was laid, and the dust has not settled on it.','You kneel. And the dome fills with a light like morning.'],
        vision:['Do not be afraid. I am not a ghost, knight — I am dead, and my body is not here.','I kept Hellgate’s gate twenty years. I fought as if the last day hung on the strength of my arm — as if the ending were mine to hold up. I had no rest in me, and no joy.','When the Void Champion came, it offered to take the weight. It showed me an ending with nothing on the other side of it — and for one moment I was grateful, and I laid down. But the dead are not lost to God. He lets you see me now, as He sees me.','Let me see you stand before you go up. Guard as my blow lands — not before, not after. Turn two of them, or drive me back.'],
        sparWin:['…Well stood. And you are not holding the world up while you do it. Good.','Then I will ask you the last thing — the thing I forgot.'],
        give:['Then take my trumpet. I never once blew it. I thought it was for the end, and the end was mine to keep away.','{tool} — sound it at the sealed vault in the galleries and the vault will open. The great key is inside.','In the nave the Champion drains your hope while you hold back, and gives it back while you strike. Strike. The voids will offer you rest — they mend it, not you. The ending is not yours to hold up, knight. It is His to bring.','“For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first.” — 1 Thessalonians 4:16'],
        toast:'🎺 Michael’s Trumpet is yours — and his teaching is in your journal.',
        journal:'Down in the ossuary under Hellgate I found {general}\'s tomb empty — his body hangs in the nave. The Lord gave me a vision of him: he sparred with me and asked me about the Christian hope of resurrection. {head}: {doc} He gave me his trumpet to sound at the sealed vault, and told me the ending is not mine to hold up.',
        codex:['1 Corinthians 15:52','In a moment, in the twinkling of an eye, at the last trump: for the trumpet shall sound, and the dead shall be raised incorruptible, and we shall be changed.'] },
      folk:{name:'Brother Jude',first:'We came back down the day the cathedral was cleansed. The lightning in the galleries had gone out, and the hum with it. It is only quiet now — the good kind.',rest:'Ten thousand names, and we read them all, a hundred a night. The General comes and reads with us. He has a good voice for it.'},
      raiseWhy:['I was dead, knight. Truly dead. I held the ending up so long that when the dark offered to take it from me, I let it — and lay down in the void.','And He has called me out of it, as He called Lazarus out of the tomb — by name. He was always going to bring the ending. I only have to keep the gate till He does.'],
      goal:(c,inC,td)=>!c.dug&&!c.seen?`${td.name}’s cathedral is barred — drag the seal-stone from the pilgrims’ ossuary inside the Great Gate with the Shepherd’s Staff.`:!c.trial?(inC?`Find ${td.general}’s tomb, deep under the ossuary — every tool you carry will be wanted.`:`Back down into ${td.name}’s ossuary — ${td.general}’s tomb lies deepest.`)
        :!(c.gates&&c.gates['0:4'])?'Sound Michael’s trumpet at the sealed vault in the void galleries.':!(c.doors&&c.doors['0:33,9'])&&!c.bosskey?'The vault in the void galleries is open — the great key is inside.':!(c.doors&&c.doors['0:33,9'])?'The great door at the head of the ossuary hall.':`Up the stair to the nave — ${td.boss} waits. Keep striking.` } };


  const SOLID=new Set(['#','T','O','C','Q','l','t','k','R','X','v','B','A','Y','N','F','E','Z','J','w','W','I','n','r','j','U','M','e','i','o','a','y','f','x']);
  const LAYOUT=2, LAYOUTS={0:3,1:3,2:3,3:3,4:3,5:3,6:3,7:3,8:3,9:3}; const st=t=>{ const S=GAME.S; S.cata=S.cata||{}; const LV0=LAYOUTS[t]||LAYOUT; if(S.cata[t]&&S.cata[t].v!==LV0){ const o=S.cata[t], keep={}; ['staff','hammer','bell','lantern','mirror','rope','horn','shield','oil','trumpet','seen','trial','gift','spar','doc','relic','bosskey','map','compass'].forEach(k=>{ if(o[k]!==undefined&&typeof o[k]!=='object') keep[k]=o[k]; }); S.cata[t]=keep; } const c=S.cata[t]||(S.cata[t]={}); c.v=LV0; ['doors','chests','gates','cleared','blocks','map','levers','smashed','tide','names','burnt','idols','mirrors','roped','blown','vanes','rods'].forEach(k=>{ if(!c[k]||typeof c[k]!=='object') c[k]={}; }); c.keys=c.keys||0; return c; };
  const MOUTH={}, OPTS={};
  const cleansed=t=>{ const o=OPTS[t]||OPTS[0]||{}; return !!(o.cleansed&&o.cleansed(t)); };
  function leaveTo(t){ const m=MOUTH[t]; if(m) ENGINE.go(m.lvl||'world',{x:m.x,z:m.z,face:m.face,yaw:m.face}); else ENGINE.go('world'); }
  /* V156: the crook from Hearthvale goes with you to every catacomb after (or Hearthvale cleansed before the catacombs were dug) */
  const hasCrook=()=>{ const c=GAME.S.cata&&GAME.S.cata[0]; return !!(c&&c.staff)||cleansed(0); };
  const hasHammer=()=>{ const c=GAME.S.cata&&GAME.S.cata[1]; return !!(c&&c.hammer)||cleansed(1); };
  const hasShield=()=>{ const c=GAME.S.cata&&GAME.S.cata[7]; return !!(c&&c.shield)||cleansed(7); };
  const hasHorn=()=>{ const c=GAME.S.cata&&GAME.S.cata[6]; return !!(c&&c.horn)||cleansed(6); };
  const hasRope=()=>{ const c=GAME.S.cata&&GAME.S.cata[5]; return !!(c&&c.rope)||cleansed(5); };
  const hasMirror=()=>{ const c=GAME.S.cata&&GAME.S.cata[4]; return !!(c&&c.mirror)||cleansed(4); };
  /* V174: the Tide Bell and Deborah's Lantern go with you too — down into Shadowmere and Hellgate, where every tool is wanted */
  const hasBell=()=>{ const c=GAME.S.cata&&GAME.S.cata[2]; return !!(c&&c.bell)||cleansed(2); };
  const hasLantern=()=>{ const c=GAME.S.cata&&GAME.S.cata[3]; return !!(c&&c.lantern)||cleansed(3); };
  const txt=s=>String(s).replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
  // ── a web in a corner, painted once ──
  let _glowM=null, _poolM=null;
  function radial(c0){ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), gr=g.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,c0); gr.addColorStop(1,'rgba(255,170,80,0)'); g.fillStyle=gr; g.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); }
  const EMBERS={}; function emberM(k){ return EMBERS[k]||(EMBERS[k]=new THREE.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:0.5,depthWrite:false,blending:THREE.AdditiveBlending})); }
  let _iceM=null; function iceM(){ return _iceM||(_iceM=new THREE.MeshPhongMaterial({color:0xbfe4f4,transparent:true,opacity:0.72,shininess:140,specular:0xffffff,depthWrite:false})); }
  function glowMat(){ return _glowM||(_glowM=new THREE.SpriteMaterial({map:radial('rgba(255,190,110,0.9)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0.5})); }
  function poolMat(){ return _poolM||(_poolM=new THREE.MeshBasicMaterial({map:radial('rgba(255,170,90,0.55)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0.6})); }
  let webTex=null; function web(){ if(webTex) return webTex; const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.strokeStyle='rgba(230,226,214,0.55)'; g.lineWidth=1.2;
    for(let i=0;i<7;i++){ const a=i/6*Math.PI/2; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(a)*128,Math.sin(a)*128); g.stroke(); }
    for(let r=16;r<128;r+=16){ g.beginPath(); for(let i=0;i<=6;i++){ const a=i/6*Math.PI/2, rr=r*(0.92+((i*7+r)%5)*0.03); i?g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr); } g.stroke(); }
    return webTex=new THREE.CanvasTexture(c); }
  // V150: a VISION of the general, not a ghost — the Lord lets you see him as He sees him: his own figure, in warm light
  function spirit(tint){ const p=person('general',{tint:tint||'#5a3a7a'}), mats=[]; p.traverse(m=>{ if(!m.isMesh) return; const mm=new THREE.MeshLambertMaterial({color:new THREE.Color(m.material.color||0xffffff).lerp(new THREE.Color(0xfff2d8),0.5),transparent:true,opacity:0.82,emissive:0x3a2a10}); m.material=mm; mats.push(mm); m.castShadow=false; });
    const g=new THREE.Group(); g.add(p); const halo=new THREE.Mesh(new THREE.SphereGeometry(0.62,14,10),new THREE.MeshBasicMaterial({color:0xffe6a8,transparent:true,opacity:0.14,depthWrite:false})); halo.position.y=0.8; g.add(halo); g.userData.mats=mats; return g; }
  function build(t,n,D,td){ const OPT=OPTS[t]||{}, CF=CFG[t]||CFG[0], rows=D.rows, H=rows.length, W=rows[0].length, at=(x,y)=>rows[y]&&rows[y][x], s=()=>st(t), id='cata'+t+':'+n, C=OPT.C||{}, clean=()=>cleansed(t);
    const T=CHAPEL_THEME(t), dk=(h,k)=>new THREE.Color(h).multiplyScalar(k).getHex(), CW=3.8;
    const inR=(r,x,y)=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3], DM=D.dome, inDome=(x,y)=>!!DM&&Math.hypot(x-DM.c[0],y-DM.c[1])<=DM.r+0.6;
    const regionAt=(x,y)=>(D.tall||[]).find(q=>inR(q.r,x,y));
    const HC=(x,y)=>{ if(inDome(x,y)) return DM.h; const q=regionAt(x,y); return q?q.h:CW; };
    const WH=(x,y)=>{ let h=CW; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const c=rows[y+dy]&&rows[y+dy][x+dx]; if(c!==undefined&&c!=='#') h=Math.max(h,HC(x+dx,y+dy)+(inDome(x+dx,y+dy)?DM.r*0.55:0)); } return h; };
    const pal={wall:dk(T.wall,0.72),top:dk(T.top,0.6),fA:dk(T.fA,0.86),fB:dk(T.fB,0.86),trim:T.trim,stone:0x8a8070,lid:0x9a9080,iron:0x2a2a30,wood:0x5a3a22,linen:0xd8ccb0};
    const scene=new THREE.Scene(), bg=new THREE.Color(0x0a0709); scene.background=bg; scene.fog=new THREE.Fog(bg,D.fog?D.fog[0]:5,D.fog?D.fog[1]:21);
    const lv={id,name:td.name+' Catacombs',scene,folk:[],spots:[],anim:[],cam:{pitch:0.22,dist:2.9,min:1.5,max:4.6,lookH:0.15},speed:4.4,interior:true,actorS:0.78,dmapShow:true};
    const MF=(CFG[t]||CFG[0]).motif, hemi=new THREE.HemisphereLight(MF==='net'?0xb8d8e0:MF==='root'?0xc8d8a8:MF==='sun'?0xf4dcb0:MF==='ice'?0xd0e4f8:MF==='ash'?0xe0c0a0:MF==='storm'?0xc8d4e8:0xe8d0b8,MF==='net'?0x14262a:MF==='root'?0x1a2212:MF==='sun'?0x2e2214:MF==='ice'?0x182434:MF==='ash'?0x2a140c:MF==='storm'?0x141a26:0x2a1e1a,MF==='ice'?0.62:0.5); scene.add(hemi); const lamp=new THREE.PointLight(0xffd8a0,0.9,8,1.5); scene.add(lamp);
    const room=group(0,0,0,scene), an=lv.anim, dyn={doors:{},chests:{},lamps:[],blocks:[],plates:[],levers:{},crack:null};
    const wallC=(x,y)=>at(x,y)==='#'||at(x,y)===undefined, floorC=(x,y)=>{ const c=at(x,y); return c!==undefined&&c!=='#'&&c!=='X'; };
    const WI=wallInset((x,y)=>wallC(x,y),(x,y)=>floorC(x,y)||at(x,y)==='X',0.06);
    /* V156: LEDGES — raised floors (galleries, the high side of a cavern): you climb up by a ladder and step off the edge to drop */
    const crum=new Set();   /* V166: the crumbling stretch of a ledge ('%'): gone (this visit) once it has dropped */
    /* V324: tiers at any height, and RAMPS — a stair cut between two tiers, stepping evenly from h0 (at the low end of its axis) to h1 */
    const RZ=(D.ramps||[]).map(q=>Object.assign({ramp:true},q)).concat(D.raised||[]), rzH=(q,x,y)=>{ if(!q.ramp) return q.h; const ax=q.axis==='x', L=ax?q.r[2]-q.r[0]+1:q.r[3]-q.r[1]+1, i=ax?x-q.r[0]:y-q.r[1]; return q.h0+(q.h1-q.h0)*((i+0.5)/L); };
    const hAt=(x,y)=>{ const q=RZ.find(r=>inR(r.r,x,y)); if(q&&at(x,y)==='%'&&crum.has(x+','+y)) return 0; return q&&floorC(x,y)?rzH(q,x,y):0; };
    let climb=null;
    /* V158: THE TIDE — a flooded gallery: at high water its floor is deep and the roped crates float at the ledges' height (a bridge);
       at low water you walk its floor. The Tide Bell, rung at a bell-post, turns it */
    const WZ=(D.water||[])[0]||null, inWater=(x,y)=>!!WZ&&inR(WZ.r,x,y)&&floorC(x,y);
    const tideSt=()=>{ const S0=s(); S0.tide=S0.tide||{}; if(S0.tide[n]===undefined) S0.tide[n]=WZ?(WZ.start||'lo'):'lo'; return S0.tide[n]; };
    let tideY=0; const tideWant=()=>WZ&&!clean()&&tideSt()==='hi'?WZ.hi:0, deep=()=>tideY>0.45;
    const hG=(x,y)=>inWater(x,y)&&at(x,y)==='D'?tideY+0.25:hAt(x,y);   /* the ground you stand on: a crate rides the water */
    const rootK=(x,y)=>{ let bx=x,by=y; while(at(bx-1,by)==='r') bx--; while(at(bx,by-1)==='r') by--; return bx+','+by; };
    const fl=[], wl=[], pit=[]; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y); if(c==='#'){ let face=false; for(let dy=-1;dy<=1&&!face;dy++) for(let dx=-1;dx<=1;dx++){ const q=at(x+dx,y+dy); if(q!==undefined&&q!=='#'){ face=true; break; } } if(face) wl.push([x,y]); } else if(c==='X'||c==='K'||c==='^'||c==='+') pit.push([x,y]); if(c!=='#'&&c!=='X'&&c!=='K'&&c!=='='&&c!=='V'&&c!=='^'&&c!=='+') fl.push([x,y]); }   /* V223: '^' a gap to jump, '+' a narrow beam over the drop */
    inst(fl,UNIT,detailify(new THREE.MeshLambertMaterial(),{mode:'stone'}),([x,y],m,cc)=>{ m.makeScale(1,0.1,1); m.setPosition(x+0.5,-0.1+(at(x,y)==='%'?0:hAt(x,y)),y+0.5); cc.setHex((x+y)%2?pal.fA:pal.fB).offsetHSL(0,0,(hsh(x,y)-0.5)*0.06); },room);
    inst(wl,UNIT,bmat(0xffffff,'brick'),([x,y],m,cc)=>{ const q=WI.box(x,y); m.makeScale(q.sx,WH(x,y),q.sz); m.setPosition(q.cx,0,q.cz); cc.setHex(pal.wall).offsetHSL(0,0,(hsh(x,y)-0.5)*0.07); },room);
    inst(wl,UNIT,null,([x,y],m,cc)=>{ const q=WI.box(x,y); m.makeScale(q.sx+0.05,0.28,q.sz+0.05); m.setPosition(q.cx,0,q.cz); cc.setHex(dk(pal.wall,0.62)); },room);   // the plinth course
    // the ledges: solid rock under the raised floor, a stone kerb and a timber beam along each edge
    { const rc=[]; for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(at(x,y)!=='%'&&(hAt(x,y)>0||(at(x,y)==='V'&&RZ.some(r=>inR(r.r,x,y))))) rc.push([x,y]);
      if(rc.length){ const RH=(x,y)=>{ const q=RZ.find(r=>inR(r.r,x,y)); return q?rzH(q,x,y):0; };
        inst(rc.filter(([x,y])=>at(x,y)!=='V'),UNIT,bmat(0xffffff,'brick'),([x,y],m,cc)=>{ m.makeScale(1,RH(x,y)-0.1,1); m.setPosition(x+0.5,0,y+0.5); cc.setHex(dk(pal.wall,0.85)).offsetHSL(0,0,(hsh(x,y)-0.5)*0.06); },room);
        rc.forEach(([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const nc=at(x+a,y+b); if(nc===undefined||nc==='#'||hAt(x+a,y+b)>=RH(x,y)-0.1) return; const h=RH(x,y);
          B(a?0.12:1.02,0.12,a?1.02:0.12,dk(pal.stone,0.8),x+0.5+a*0.46,h,y+0.5+b*0.46,room); B(a?0.16:1.04,0.2,a?1.04:0.16,0x4a3220,x+0.5+a*0.5,h-0.34,y+0.5+b*0.5,room); })); } }
    // the chasms (and under the thin floor, the drop): a long fall into the dark, its sides cut stone
    const pitAt=(x,y)=>at(x,y)==='X'||at(x,y)==='K'||at(x,y)==='^'||at(x,y)==='+';
    pit.forEach(([x,y])=>{ const deep=(regionAt(x,y)||{}).deep; B(1,0.2,1,0x020103,x+0.5,deep?-14.2:-6.2,y+0.5,room); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ if(pitAt(x+a,y+b)) return; B(a?0.08:1,1.2,a?1:0.08,dk(pal.wall,0.32),x+0.5+a*0.5,-1.2,y+0.5+b*0.5,room); B(a?0.08:1,4.9,a?1:0.08,0x0a0708,x+0.5+a*0.5,-6.1,y+0.5+b*0.5,room); if(at(x,y)==='X') B(a?0.14:1,0.06,a?1:0.14,pal.stone,x+0.5+a*0.47,-0.06,y+0.5+b*0.47,room); }); });
    // the thin floor: cracked flags over the drop, until it gives
    { const ks=pit.filter(([x,y])=>at(x,y)==='K'); if(ks.length){ const g=group(0,0,0,room); dyn.crack={g,tiles:[]}; ks.forEach(([x,y])=>{ const tg=group(x+0.5,0,y+0.5,g); B(0.98,0.1,0.98,(x+y)%2?pal.fA:pal.fB,0,-0.1,0,tg); for(let i=0;i<2;i++){ const c=B(0.45+hsh(x,y+i)*0.35,0.006,0.014,0x241a12,(hsh(x+i,y)-0.5)*0.3,0,(hsh(y,x+i)-0.5)*0.5,tg); c.rotation.y=hsh(i,x*y)*3; } dyn.crack.tiles.push({g:tg,vy:0}); }); } }
    // the burial niches (loculi) cut along the walls: a dark shelf, and on it the shrouded dead, two rows high
    const faces=[]; wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c==='.'&&!hAt(x+a,y+b)&&hsh(x*3+a,y*5+b)<(CF.motif==='hammer'?0.12:CF.motif==='net'?0.22:0.42)) faces.push([x,y,a,b]); }));
    const QQ=new THREE.Quaternion(), V1=new THREE.Vector3(), V2=new THREE.Vector3();
    const nicheAt=([x,y,a,b],h)=>{ const q=WI.box(x,y); return [q.cx+a*(q.sx/2+0.001),h,q.cz+b*(q.sz/2+0.001)]; };
    inst(faces.flatMap(f=>[[f,0.62],[f,1.48]]),UNIT,null,([f,h],m,cc)=>{ const [px,,pz]=nicheAt(f,h); const [,,a,b]=f; m.makeScale(a?0.06:0.86,0.5,a?0.86:0.06); m.setPosition(px-a*0.02,h,pz-b*0.02); cc.setHex(0x0c0a0c); },room,false);
    inst(faces.flatMap(f=>[[f,0.62],[f,1.48]]).filter(([f,h])=>hsh(f[0]*7+h*10,f[1])<0.8),new THREE.CylinderGeometry(0.13,0.13,0.72,8).rotateZ(Math.PI/2),new THREE.MeshLambertMaterial(),([f,h],m,cc)=>{ const [px,,pz]=nicheAt(f,h); const [,,a,b]=f; QQ.setFromAxisAngle(V1.set(0,1,0),a?Math.PI/2:0); m.compose(V2.set(px-a*0.08,h+0.14,pz-b*0.08),QQ,new THREE.Vector3(1,0.85,1)); cc.setHex(pal.linen).offsetHSL(0,0,(hsh(f[0],f[1]+h)-0.5)*0.1); },room);
    // the vault: a dark roof, and stone ribs across the halls every few paces
    { const roofC=[]; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y); if(c!=='#'&&!inDome(x,y)) roofC.push([x,y]); }
      inst(roofC,UNIT,new THREE.MeshBasicMaterial({color:0x0a0809}),([x,y],m)=>{ m.makeScale(1.02,0.1,1.02); m.setPosition(x+0.5,HC(x,y)+0.02,y+0.5); },room,true); }
    if(DM){ const cx=DM.c[0]+0.5, cz=DM.c[1]+0.5, R=DM.r+0.6;   /* the dome over the general's tomb: ribs of stone, and an oculus of light at the crown */
      const dome=new THREE.Mesh(new THREE.SphereGeometry(R,40,14,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:dk(pal.wall,0.8),side:THREE.BackSide})); dome.scale.y=0.55; dome.position.set(cx,DM.h,cz); room.add(dome);
      for(let i=0;i<8;i++){ const rib=new THREE.Mesh(new THREE.TorusGeometry(R-0.08,0.13,5,28,Math.PI),mt(dk(pal.stone,0.75))); rib.scale.y=0.55; rib.rotation.y=i*Math.PI/8; rib.position.set(cx,DM.h,cz); rib.scale.set(1,0.55,1); room.add(rib); }
      const ring0=new THREE.Mesh(new THREE.TorusGeometry(R-0.05,0.2,6,40),mt(dk(pal.stone,0.85))); ring0.rotation.x=Math.PI/2; ring0.position.set(cx,DM.h,cz); room.add(ring0);
      const oc=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),new THREE.MeshBasicMaterial({color:0xfff4d8})); oc.rotation.x=Math.PI/2; oc.position.set(cx,DM.h+R*0.55-0.05,cz); room.add(oc);
      const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.6,DM.h+R*0.55,20,1,true),new THREE.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:0.07,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})); beam.position.set(cx,(DM.h+R*0.55)/2,cz); room.add(beam);
      const sl=new THREE.SpotLight(0xfff0d0,1.3,DM.h+R,0.4,0.6,1); sl.position.set(cx,DM.h+R*0.5,cz); sl.target.position.set(cx,0,cz-2); scene.add(sl); scene.add(sl.target); }
    // the galleries of the great halls: a ledge along the walls high up, a balustrade, and more of the dead above it
    (D.tall||[]).forEach(q=>{ if(!q.gallery) return; const gy=q.gallery; wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c===undefined||c==='#'||!inR(q.r,x+a,y+b)) return; const w=WI.box(x,y), fx=w.cx+a*w.sx/2, fz=w.cz+b*w.sz/2;
        B(a?0.8:1.02,0.18,a?1.02:0.8,dk(pal.stone,0.82),fx+a*0.4,gy,fz+b*0.4,room); B(a?0.08:1.02,0.5,a?1.02:0.08,dk(pal.stone,0.7),fx+a*0.78,gy+0.18,fz+b*0.78,room);
        if((x+y)%2) B(a?0.1:0.1,0.55,a?0.1:0.1,dk(pal.stone,0.75),fx+a*0.78,gy+0.18,fz+b*0.78,room);
        B(a?0.06:0.86,0.5,a?0.86:0.06,0x0c0a0c,fx-a*0.02,gy+0.9,fz-b*0.02,room); const sh=Cy(0.13,0.13,0.72,8,pal.linen,fx+a*0.08,gy+1.04,fz+b*0.08,room); sh.rotation.set(a?0:Math.PI/2,0,a?Math.PI/2:0);
        if(hsh(x,y)<0.3){ const L2=group(fx+a*0.55,gy+0.18,fz+b*0.55,room); Cy(0.04,0.05,0.16,6,0xf0e8d0,0,0,0,L2); themeFlame(0,0.24,0,L2,an,1.0,T); } })); });
    for(let y=1;y<H-1;y++){ if(y%3) continue; let x=0; while(x<W){ while(x<W&&!floorC(x,y)&&!pitAt(x,y)) x++; const x0=x; while(x<W&&(floorC(x,y)||pitAt(x,y))) x++; const len=x-x0; if(len>=5&&wallC(x0-1,y)&&wallC(x,y)&&!inDome(x0+(len>>1),y)){ let hh=CW; for(let i=x0;i<x;i++) hh=Math.max(hh,HC(i,y)); const rc=CF.motif==='hammer'?0x4a3220:dk(pal.wall,0.85), pc=CF.motif==='hammer'?0x553a24:dk(pal.wall,0.82); B(len+0.1,0.32,0.34,rc,x0+len/2,hh-0.32,y+0.5,room); B(0.22,hh-0.3,0.3,pc,x0+0.11,0,y+0.5,room); B(0.22,hh-0.3,0.3,pc,x-0.11,0,y+0.5,room); } } }
    // ledger stones in the floor, a carved cross on each
    if(CF.motif==='root'){ fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x+11,y*3)>0.3) return; const hy=hAt(x,y); for(let i=0;i<5;i++){ const lf=B(0.12+hsh(i,x)*0.08,0.01,0.08,[0x6a4a22,0x8a6a2a,0x4a5a2a,0x7a3a1a][i%4],x+0.15+hsh(i,y)*0.7,hy+0.005,y+0.15+hsh(y+i,x)*0.7,room); lf.rotation.y=hsh(i,x+y)*3; } });
      wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c!=='.'||hsh(x*5+a,y*9+b)>0.12) return; const q=WI.box(x,y); for(let i=0;i<3;i++){ const rr=Cy(0.06+hsh(i,x)*0.06,0.1,WH(x,y)*0.9,5,0x3a2a1a,q.cx+a*(q.sx/2+0.04)+(b?(hsh(i,y)-0.5)*0.8:0),0,q.cz+b*(q.sz/2+0.04)+(a?(hsh(i,y)-0.5)*0.8:0),room); rr.rotation.set(b?(hsh(i,1)-0.5)*0.5:0,0,a?(hsh(i,2)-0.5)*0.5:0); } })); }   /* leaf-litter, and roots grown down through the walls */
    if(CF.motif==='sun'||CF.motif==='ice'||CF.motif==='ash'){ const sdM=detailify(new THREE.MeshLambertMaterial({color:CF.motif==='ice'?0xdce8f2:CF.motif==='ash'?0x5a5450:0x9a7a52}),{mode:'stone'}); fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x+11,y*3)>0.45) return; const w=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>wallC(x+a,y+b)); if(!w) return; const hy=hAt(x,y);
        const dr=new THREE.Mesh(new THREE.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2),sdM); dr.scale.set(w[0]?0.32+hsh(x,y)*0.15:0.6+hsh(y,x)*0.3,0.1+hsh(x,y+2)*0.14,w[0]?0.6+hsh(y,x)*0.3:0.32+hsh(x,y)*0.15); dr.position.set(x+0.5+w[0]*0.42,hy-0.01,y+0.5+w[1]*0.42); room.add(dr); });
      if(CF.motif==='ice'||CF.motif==='ash'){} else   /* V166: sand blown in down the well, drifted against the walls */
      wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c!=='.'||hAt(x+a,y+b)||hsh(x*5+a,y*9+b)>0.06) return; const q=WI.box(x,y), jx=q.cx+a*(q.sx/2+0.3), jz=q.cz+b*(q.sz/2+0.3); const jr=group(jx,0,jz,room); const bd=Sp(0.2,0xb0683a,0,0.26,0,jr,10,8); bd.scale.y=1.25; Cy(0.07,0.1,0.14,8,0xb0683a,0,0.5,0,jr); Cy(0.11,0.08,0.04,8,0x9a5a30,0,0.62,0,jr); shade(jr); })); }   /* water-jars, long empty */
    if(CF.motif==='net') fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||inWater(x,y)||hsh(x+11,y*3)>0.14) return; const hy=hAt(x,y); for(let i=0;i<3;i++){ const sh=Sp(0.045+hsh(i,x)*0.03,[0xf0e8dc,0xe8c8b8,0xd8d0c0][i],x+0.2+hsh(i,y)*0.6,hy+0.02,y+0.2+hsh(y+i,x)*0.6,room); sh.scale.y=0.45; } });   /* shells washed in */
    if(CF.motif==='hammer') fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x+11,y*3)>0.16) return; const hy=hAt(x,y); for(let i=0;i<4;i++) B(0.09+hsh(i,x)*0.1,0.06+hsh(x,i)*0.06,0.09+hsh(y,i)*0.1,i%2?0x1e1a18:0x6a3a22,x+0.2+hsh(i,y)*0.6,hy,y+0.2+hsh(y+i,x)*0.6,room); });   /* coal and ore spilled from the carts */
    else fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x+11,y*3)>0.07) return; B(0.78,0.025,0.92,dk(pal.stone,0.9),x+0.5,0,y+0.5,room); B(0.06,0.03,0.5,dk(pal.stone,0.55),x+0.5,0,y+0.45,room); B(0.32,0.03,0.06,dk(pal.stone,0.55),x+0.5,0,y+0.32,room); });
    // webs in the high corners, roots hanging down through the vault
    { const wm=new THREE.MeshBasicMaterial({map:web(),transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:true});
      fl.forEach(([x,y])=>{ const L=wallC(x-1,y), R=wallC(x+1,y), U=wallC(x,y-1), Dn=wallC(x,y+1); if(!((L||R)&&(U||Dn))||hsh(x*5,y*7)>0.5) return; const m=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.9),wm); m.rotation.x=Math.PI/2; m.rotation.z=(L?0:Math.PI/2)+(U?0:Math.PI/2)*(L?-1:1); m.position.set(x+(L?0.45:0.55),HC(x,y)-0.04,y+(U?0.45:0.55)); room.add(m); });
      if(CF.motif==='hammer') fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x*13,y*17)>0.04) return; const l=0.8+hsh(x,y)*1.4; for(let k=0;k<Math.round(l/0.11);k++){ const lk=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.01,4,8),mt(0x3a3a40)); lk.position.set(x+0.5,HC(x,y)-0.06-k*0.11,y+0.5); lk.rotation.y=k%2?Math.PI/2:0; room.add(lk); } B(0.08,0.14,0.04,0x3a3a40,x+0.5,HC(x,y)-0.2-l,y+0.5,room); });   /* old chains hanging from the timbers */
      else if(CF.motif==='net') fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x*13,y*17)>0.06) return; for(let k=0;k<5;k++){ const l=0.5+hsh(x+k,y)*1.4; const r=Cy(0.02,0.035,l,4,k%2?0x2e5a3a:0x3a6a42,x+0.25+k*0.12,HC(x,y)-l,y+0.3+hsh(k,y)*0.4,room); r.rotation.z=(hsh(k,x)-0.5)*0.4; } });   /* kelp and weed hanging from the cave roof */
      else if(CF.motif==='storm'){ const pm=new THREE.MeshPhongMaterial({color:0x1a2230,shininess:120,specular:0x8aa8d0,transparent:true,opacity:0.7}); fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x+11,y*3)>0.12) return; const pd=new THREE.Mesh(new THREE.CircleGeometry(0.3+hsh(x,y)*0.35,14),pm); pd.rotation.x=-Math.PI/2; pd.scale.set(1,0.7+hsh(y,x)*0.5,1); pd.position.set(x+0.5+(hsh(y,x+1)-0.5)*0.4,hAt(x,y)+0.006,y+0.5+(hsh(x+2,y)-0.5)*0.4); room.add(pd); });   /* V172: rainwater pooled on the flags */
        let fT=3; an.push((t2,dt)=>{ fT-=(dt||0.016); if(fT<=0&&!clean()){ fT=4+Math.random()*7; hemi.intensity+=0.9; if(typeof SFX!=='undefined'&&Math.random()<0.6) setTimeout(()=>SFX.play('bossStrike'),200); } }); }   /* and the lightning, now and then, lighting the crypt white */
      else if(CF.motif==='ash'){ fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x*13,y*17)>0.05) return; const l=1.0+hsh(x,y)*1.4, bm=B(0.16,0.16,l,0x241a14,x+0.5,HC(x,y)-0.35-hsh(y,x)*0.25,y+0.5,room); bm.rotation.set(0.12+hsh(x+1,y)*0.2,hsh(x,y+1)*3,0); if(hsh(y,x+3)<0.5){ const e=new THREE.Sprite(glowMat()); e.material=glowMat().clone(); e.material.color.setHex(0xff6a20); e.material.opacity=0.35; e.scale.setScalar(0.5); e.position.copy(bm.position); room.add(e); } }); }   /* V171: charred beams fallen from the vault, a few still glowing */
      else if(CF.motif==='ice'){ const icM=new THREE.MeshPhongMaterial({color:0xd8f2ff,transparent:true,opacity:0.82,shininess:120,specular:0xffffff}); fl.forEach(([x,y])=>{ if(at(x,y)!=='.'&&at(x,y)!=='_'||hsh(x*13,y*17)>0.16) return; for(let k=0;k<3;k++){ const l=0.25+hsh(x+k,y)*0.7, ic=new THREE.Mesh(new THREE.ConeGeometry(0.035+hsh(k,x)*0.04,l,5),icM); ic.rotation.x=Math.PI; ic.position.set(x+0.2+k*0.28,HC(x,y)-l/2,y+0.25+hsh(k,y)*0.5); room.add(ic); } }); }   /* V167: icicles hanging from the vault */
      else if(CF.motif!=='sun') fl.forEach(([x,y])=>{ if(at(x,y)!=='.'||hsh(x*13,y*17)>0.05) return; for(let k=0;k<4;k++){ const l=0.4+hsh(x+k,y)*1.1; const r=Cy(0.012,0.02,l,4,0x3a2a1a,x+0.3+k*0.13,HC(x,y)-l,y+0.3+hsh(k,y)*0.4,room); r.rotation.z=(hsh(k,x)-0.5)*0.3; } }); }
    if(CF.motif==='hammer'){ const ov=[]; wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c===undefined||c==='#'||hsh(x*7+a,y*3+b)>0.35) return; for(let i=0;i<3;i++) ov.push([x,y,a,b,i]); }));
      inst(ov,UNIT,new THREE.MeshLambertMaterial({emissive:0x2a0e04}),([x,y,a,b,i],m,cc)=>{ const q=WI.box(x,y), fx=q.cx+a*(q.sx/2+0.004), fz=q.cz+b*(q.sz/2+0.004), u=hsh(x*3+i,y*5+a+b), h=0.3+hsh(x+i,y)*(WH(x,y)-0.8); m.makeScale(a?0.02:0.12+u*0.3,0.05+u*0.08,a?0.12+u*0.3:0.02); m.setPosition(fx+(a?0:(u-0.5)*0.7),h,fz+(b?0:(u-0.5)*0.7)); cc.setHex(i%3?0x8a4a22:0xb06a2a); },room); }   /* rust and iron ore in the rock */
    if(CF.motif==='net'){ const nc=document.createElement('canvas'); nc.width=nc.height=64; const g2=nc.getContext('2d'); g2.strokeStyle='rgba(200,184,150,0.85)'; g2.lineWidth=1.4; for(let i=0;i<=64;i+=8){ g2.beginPath(); g2.moveTo(i,0); g2.lineTo(i+10,64); g2.stroke(); g2.beginPath(); g2.moveTo(0,i); g2.lineTo(64,i+6); g2.stroke(); }
      const nm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(nc),transparent:true,depthWrite:false,side:THREE.DoubleSide});
      wl.forEach(([x,y])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>{ const c=at(x+a,y+b); if(c!=='.'||hAt(x+a,y+b)||hsh(x*5+a,y*9+b)>0.09) return; const q=WI.box(x,y), m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.6),nm); m.position.set(q.cx+a*(q.sx/2+0.02),1.5,q.cz+b*(q.sz/2+0.02)); m.rotation.y=Math.atan2(a,b); room.add(m); B(0.06,0.06,a?1.3:0.06,0x6a4a2a,m.position.x,2.3,m.position.z,room).scale.x=a?1:22; })); }   /* nets hung to dry on the cave walls */
    // torches in sconces along the walls, and three real lights that move to the ones nearest you
    const SC=[]; wl.forEach(([x,y])=>{ if(hsh(x*7,y*11)>0.16) return; const o=[[0,1],[0,-1],[1,0],[-1,0]].find(([a,b])=>at(x+a,y+b)==='.'&&!hAt(x+a,y+b)&&!(D.dark&&inR(D.dark,x+a,y+b))); if(!o) return; const q=WI.box(x,y);
      const px=q.cx+o[0]*q.sx/2, pz=q.cz+o[1]*q.sz/2, g=group(px+o[0]*0.08,0,pz+o[1]*0.08,room); const fg=group(0,0,0,g); if(CF.motif==='hammer'){ B(0.05,0.05,0.34,0x2a2a30,o[0]*0.1,2.25,o[1]*0.1,g).rotation.y=Math.atan2(o[0],o[1]); B(0.2,0.04,0.2,0x2a2a30,o[0]*0.26,2.18,o[1]*0.26,g); [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([u,v])=>B(0.02,0.26,0.02,0x2a2a30,o[0]*0.26+u*0.08,1.92,o[1]*0.26+v*0.08,g)); B(0.2,0.04,0.2,0x2a2a30,o[0]*0.26,1.9,o[1]*0.26,g); themeFire(fg,an,o[0]*0.26,1.98,o[1]*0.26,0.32,T); } else { B(0.08,0.32,0.08,0x2a2420,0,1.6,0,g); Cy(0.09,0.05,0.12,6,0x3a3028,0,1.92,0,g); themeFire(fg,an,0,2.02,0,0.55,T); }
      const halo=new THREE.Sprite(glowMat()); halo.scale.setScalar(2.4); halo.position.set(o[0]*0.05,2.05,o[1]*0.05); g.add(halo);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(1.5,20),poolMat()); pool.rotation.x=-Math.PI/2; pool.position.set(o[0]*0.9,0.012,o[1]*0.9); g.add(pool);
      SC.push({x:px+o[0]*0.4,z:pz+o[1]*0.4,k:x+','+y+','+o[0]+','+o[1],fg,halo,pool,lit:false}); });
    const sight=(ax,az,bx,bz)=>{ const n2=Math.ceil(Math.hypot(bx-ax,bz-az)*3); for(let i=1;i<n2;i++){ const u=i/n2, c=at(Math.floor(ax+(bx-ax)*u),Math.floor(az+(bz-az)*u)); if(c==='#'||c===undefined) return false; } return true; };   /* in the same hall, in plain view */
    const torchSt=()=>{ const S0=s(); S0.torch=S0.torch||{}; return S0.torch[n]||(S0.torch[n]={}); };
    const setLit=(c,on)=>{ c.lit=on; c.fg.visible=on; c.halo.visible=on; c.pool.visible=on; };
    let torchSave=0, torchTold=false;
    const PL=[0,1,2].map(()=>{ const l=new THREE.PointLight(T.fire[0],0,7.5,1.6); scene.add(l); return l; });
    an.push((t2,dt)=>{ const P=ENGINE.P, ts=torchSt(); let lit=0;
      SC.forEach(c=>{ if(!c.lit&&(clean()||ts[c.k]||(Math.hypot(c.x-P.x,c.z-P.z)<5.2&&sight(P.x,P.z,c.x,c.z)))){ setLit(c,true); if(!ts[c.k]&&!clean()){ ts[c.k]=1; torchSave=1.5; if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.35,fc:900,fc1:2400,q:0.7,gain:0.07,decay:1.2});
          if(!torchTold&&!s().torchTip){ torchTold=true; s().torchTip=true; UI.toast('🔥 The torches catch as you pass — you bring the light down with you, and it stays.',2800); } } } if(c.lit) lit++; c.halo.material.opacity=0.5+Math.sin(t2*7+c.x)*0.06; });
      if(torchSave>0){ torchSave-=(dt||0.016); if(torchSave<=0) GAME.save(); }
      { const base=0.42+0.32*(SC.length?lit/SC.length:1)+(clean()?0.1:0); hemi.intensity=hemi.intensity>base+0.05?base+(hemi.intensity-base)*0.86:base; }
      SC.filter(c=>c.lit).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,3).forEach((p,k,arr)=>{ PL[k].position.set(p.x,2.1,p.z); PL[k].intensity=(clean()?1.05:0.85)+Math.sin(t2*9+k*2)*0.07; });
      for(let k=SC.filter(c=>c.lit).length;k<3;k++) PL[k].intensity=0; });
    // dust in the lamplight
    { const N=90, g=new THREE.BufferGeometry(), pos=new Float32Array(N*3); for(let i=0;i<N;i++){ pos[i*3]=Math.random()*10-5; pos[i*3+1]=Math.random()*CW; pos[i*3+2]=Math.random()*10-5; } g.setAttribute('position',new THREE.BufferAttribute(pos,3));
      const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd8a0,size:0.018,transparent:true,opacity:0.4,depthWrite:false})); scene.add(pts);
      an.push((t2,dt)=>{ const P=ENGINE.P; pts.position.set(P.x,0,P.z); const a=g.attributes.position.array; for(let i=0;i<N;i++){ a[i*3+1]+=0.05*(dt||0.016); if(a[i*3+1]>CW) a[i*3+1]=0; a[i*3]+=Math.sin(t2*0.3+i)*0.002; } g.attributes.position.needsUpdate=true; }); }
    // ── the things in the halls ──
    const BLK=[], RECT=[]; const comp=(ch,x0,y0,seen)=>{ const out=[], q=[[x0,y0]]; seen.add(x0+','+y0); while(q.length){ const [x,y]=q.pop(); out.push([x,y]); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const k=(x+a)+','+(y+b); if(!seen.has(k)&&at(x+a,y+b)===ch){ seen.add(k); q.push([x+a,y+b]); } }); } return out; };
    const seen=new Set(), readables=[];
    // which way is the middle of the room from here: a short walk over the floor from the cell, and the average of where it reaches
    const faceRoom=(x0,y0)=>{ const q=[[x0,y0,0]], vis=new Set([x0+','+y0]); let sx=0, sy=0, nn=0; while(q.length){ const [x,y,d]=q.shift(); if(d>0){ sx+=x; sy+=y; nn++; } if(d>=8) continue;
        for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+a, ny=y+b, kk=nx+','+ny, c=at(nx,ny); if(vis.has(kk)||c===undefined||c==='#'||c==='X'||c===','||c==='L'||/[1-9]/.test(c)) continue; vis.add(kk); q.push([nx,ny,d+1]); } }
      return nn?Math.atan2(sx/nn-x0,sy/nn-y0):0; };
    const sarc=(x,y,c)=>{ const along=wallC(x-1,y)||wallC(x+1,y)?'z':'x', g=group(x+0.5,0,y+0.5,room); if(along==='x') g.rotation.y=Math.PI/2;
      B(0.82,0.6,1.7,c||pal.stone,0,0,0,g); B(0.92,0.12,1.8,pal.lid,0,0.6,0,g); B(0.06,0.02,1.1,dk(pal.trim,0.7),0,0.72,0,g); B(0.5,0.02,0.06,dk(pal.trim,0.7),0,0.72,-0.25,g);
      if(CF.motif==='storm'){ /* a shield at the head: the guard's mark */ const sm=group(0,0.73,0.55,g); Cy(0.11,0.11,0.02,10,0x5a6a82,0,0,0,sm); B(0.03,0.025,0.2,0xb8723a,0,0.01,0,sm); B(0.16,0.025,0.03,0xb8723a,0,0.01,-0.03,sm); return g; }
      if(CF.motif==='ash'){ /* a flame at the head: the hearth-folk's mark */ const fm=group(0,0.73,0.55,g); const f1=B(0.12,0.02,0.24,0x8a3a1a,0,0,0,fm); f1.rotation.y=0.6; const f2=B(0.1,0.02,0.2,0xa85a2a,0.04,0.005,0.02,fm); f2.rotation.y=-0.5; return g; }
      if(CF.motif==='ice'){ /* a six-armed star of frost at the head: the brothers' mark */ const sn=group(0,0.73,0.55,g); for(let i=0;i<3;i++){ const ar=B(0.03,0.02,0.34,0xa8c8dc,0,0,0,sn); ar.rotation.y=i*Math.PI/3; } return g; }
      if(CF.motif==='sun'){ /* a rayed sun at the head: the caravan-folk's mark */ const sn=group(0,0.73,0.55,g); Cy(0.1,0.1,0.02,10,0xb08a3a,0,0,0,sn); for(let i=0;i<8;i++){ const ry=B(0.03,0.02,0.1,0xb08a3a,Math.sin(i/8*Math.PI*2)*0.16,0,Math.cos(i/8*Math.PI*2)*0.16,sn); ry.rotation.y=i/8*Math.PI*2; } return g; }
      if(CF.motif==='root'){ /* an oak leaf at the head: the woodsmen's mark */ const lf=group(0,0.73,0.55,g); B(0.18,0.02,0.32,0x5a6a3a,0,0,0,lf); B(0.3,0.02,0.1,0x5a6a3a,0,0,-0.04,lf); B(0.02,0.02,0.36,0x3a4a2a,0,0.01,0,lf); return g; }
      if(CF.motif==='net'){ /* an anchor at the head: the fisherfolk's mark */ const an2=group(0,0.73,0.55,g); B(0.04,0.02,0.36,0x5a6a72,0,0,0,an2); B(0.26,0.02,0.04,0x5a6a72,0,0,-0.12,an2); B(0.3,0.02,0.04,0x5a6a72,0,0,0.16,an2); return g; }
      if(CF.motif==='hammer'){ /* a hammer over an anvil at the head: the smiths' mark */ const hm=group(0,0.72,0.6,g); B(0.24,0.06,0.1,0x5a5a62,0,0.02,0,hm); B(0.04,0.03,0.3,0x7a5a3a,0,0.05,-0.12,hm); B(0.12,0.05,0.12,0x5a5a62,0,0.02,0.16,hm); return g; }
      /* a lamb carved at the head: the shepherds' mark */ const lb=group(0,0.72,0.62,g); Sp(0.09,0xe8e0d0,0,0.06,0,lb); Sp(0.05,0xe8e0d0,0,0.1,0.1,lb); return g; };
    const chestModel=(x,y,great)=>CHEST3D.make(room,x+0.5,y+0.5,{great,face:wallC(x,y-1)?0:wallC(x,y+1)?Math.PI:wallC(x-1,y)?Math.PI/2:-Math.PI/2});   /* V165: the new chest */
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y), cx=x+0.5, cz=y+0.5, k=x+','+y, n0=room.children.length, hy=hAt(x,y)||(at(x,y)==='V'?(RZ.find(r=>inR(r.r,x,y))||{h:0}).h:0); try{
      if(c==='T'){ const g=sarc(x,y); shade(g); const along=Math.abs(Math.sin(g.rotation.y))>0.5; RECT.push({x:cx,z:cz,hx:along?0.92:0.47,hz:along?0.47:0.92}); }   /* the whole tomb is solid, end to end */
      else if(c==='A'){ const g=group(cx,0,cz,room);   /* the general's own tomb: broad, raised on a step, his effigy on the lid with his crook */
        B(1.9,0.18,2.9,dk(pal.stone,0.8),0,0,0,g); B(1.2,0.75,2.3,0x9a9284,0,0.18,0,g); B(0.96,0.04,2.06,0x050405,0,0.93,0,g);   /* open: the hollow inside, dark */
        const lid=group(0.5,0.93,0.25,g); lid.rotation.y=0.32; lid.rotation.z=-0.08; B(1.34,0.14,2.44,0xb0a898,0,0,0,lid); const ef=group(0,0.14,0,lid); B(0.42,0.16,1.5,0xc8c0b0,0,0,0,ef); Sp(0.14,0xc8c0b0,0,0.12,-0.78,ef); B(0.5,0.12,0.18,0xc8c0b0,0,0.04,-0.45,ef);
        const crook=group(-0.15,0.96,0.1,g); crook.rotation.y=0.15; if(CF.tool.relic==='lantern'){ B(0.2,0.26,0.2,0x2a2a30,0,0,-0.1,crook); B(0.24,0.04,0.24,0x2a2a30,0,0.26,-0.1,crook); const rg=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.015,4,10),mt(0x2a2a30)); rg.position.set(0,0.36,-0.1); crook.add(rg); }   /* her lantern, unlit, left in the empty tomb */
        else if(CF.tool.relic==='shield'){ const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.05,18),mt(0x5a6a82)); sh.position.set(0,0.04,-0.15); crook.add(sh); const bs=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.07,10),mt(0xb8a050)); bs.position.set(0,0.08,-0.15); crook.add(bs); const rim=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.025,6,20),mt(0xb8a050)); rim.rotation.x=Math.PI/2; rim.position.set(0,0.06,-0.15); crook.add(rim); }   /* her round shield */
        else if(CF.tool.relic==='horn'){ const hn=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.05,6,14,Math.PI*1.2),mt(0xd8c8a0)); hn.position.set(0,0.06,-0.15); hn.rotation.x=Math.PI/2; crook.add(hn); const bell=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.14,10,1,true),mt(0xd8c8a0)); bell.position.set(0.22,0.06,-0.15); bell.rotation.z=Math.PI/2; crook.add(bell); }   /* his ram's horn */
        else if(CF.tool.relic==='rope'){ for(let i=0;i<5;i++){ const cl=new THREE.Mesh(new THREE.TorusGeometry(0.2-i*0.015,0.03,5,16),mt(0xb09868)); cl.rotation.x=Math.PI/2; cl.position.set(0,0.03+i*0.05,-0.15); crook.add(cl); } }   /* her rope, coiled, untouched by frost */
        else if(CF.tool.relic==='mirror'){ const mm=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.03,20),new THREE.MeshPhongMaterial({color:0xd8a850,shininess:100,specular:0xfff4d0,emissive:0x3a2408})); mm.position.set(0,0.03,-0.15); crook.add(mm); const rim=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.025,6,20),mt(0x8a6a2a)); rim.rotation.x=Math.PI/2; rim.position.set(0,0.04,-0.15); crook.add(rim); }   /* his bronze mirror, turned up to the oculus */
        else if(CF.tool.relic==='oilhorn'){ const hn=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.5,10,1,true),mt(0xe8dcc0)); hn.rotation.set(Math.PI/2,0,0.5); hn.position.set(0,0.08,-0.2); crook.add(hn); Cy(0.05,0.05,0.07,8,0xd8b048,0.12,0.06,0.03,crook).rotation.set(Math.PI/2,0,0.5); Sp(0.035,0xd8b048,0.13,0.08,0.08,crook); }   /* V174: his horn of oil, capped in gold */
        else if(CF.tool.relic==='trumpet'){ const tb=Cy(0.022,0.022,0.9,6,0xd8b048,0,0.05,-0.1,crook); tb.rotation.set(Math.PI/2,0,0.2); const bl2=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.24,14,1,true),new THREE.MeshPhongMaterial({color:0xe8c050,shininess:90,specular:0xfff0c0,side:THREE.DoubleSide})); bl2.rotation.set(-Math.PI/2,0,0.2); bl2.position.set(0.1,0.05,-0.55); crook.add(bl2); Cy(0.035,0.02,0.06,8,0xd8b048,-0.09,0.05,0.35,crook).rotation.set(Math.PI/2,0,0.2); }   /* V174: his long trumpet of old gold */
        else if(CF.tool.relic==='bell'){ const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.18,0.24,10),mt(0xb08a3a)); bm.position.set(0,0.1,-0.2); bm.rotation.x=1.2; crook.add(bm); }   /* his bell, left in the empty tomb */
        else if(CF.tool.relic==='hammer'){ B(0.06,0.06,0.62,0x7a5a3a,0,0,0.1,crook); B(0.34,0.16,0.16,0x5a5a64,0,0,-0.24,crook); B(0.1,0.12,0.1,0x8a8a94,0.2,0.02,-0.24,crook); }   /* her hammer, left in the empty tomb */
        else { B(0.05,0.05,1.7,0x8a6a3a,0,0,0.05,crook); const hk=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.028,6,12,Math.PI),mt(0x8a6a3a)); hk.position.set(0,0.1,-0.82); hk.rotation.y=Math.PI/2; crook.add(hk); }   /* his crook, left in the empty tomb */
        [-0.7,0.7].forEach(o=>{ Cy(0.05,0.06,0.2,6,0xf0e8d0,o*1.1,0.18,1.2,g); themeFlame(o*1.1,0.44,1.2,g,an,1.2,T); }); shade(g); RECT.push({x:cx,z:cz,hx:0.95,hz:1.45}); const fw=group(0,1.07,0,g); fw.position.set(0.5,1.07,0.25); for(let i=0;i<9;i++){ const f=Sp(0.05,[0xf4e8f0,0xe8c0d8,0xf8f0c0][i%3],(hsh(i,1)-0.5)*0.5,0.16,0.3+(hsh(i,2)-0.5)*0.5,fw); Sp(0.02,0xe8c040,f.position.x,0.2,f.position.z,fw); } dyn.tomb={g,x:cx,z:cz,fw,crook}; }   /* flowers on the lid, once he is at rest */
      else if(c==='O'){ const ph=HC(x,y); Cy(0.3,0.36,ph,10,dk(pal.stone,0.9),cx,0,cz,room); Cy(0.44,0.44,0.22,10,dk(pal.stone,0.8),cx,0,cz,room); Cy(0.44,0.3,0.26,10,dk(pal.stone,0.8),cx,ph-0.26,cz,room); }
      else if(c==='='){ const g=group(cx,0,cz,room); B(1.02,0.4,1.02,(x+y)%2?0x7a7062:0x6e665a,0,-0.4,0,g);   /* the bridge: a slab, a parapet where it meets the drop, and piers down into the dark */
        [[1,0],[-1,0]].forEach(([a])=>{ if(at(x+a,y)!=='X') return; B(0.16,0.55,1.02,0x8a8070,a*0.43,0,0,g); if(y%2) B(0.22,0.14,0.22,0x9a9080,a*0.43,0.55,0,g); });
        if(y%4===1&&x===28) B(1.4,12,0.9,0x4a443c,0,-12.4,0,g); }
      else if(c==='F'){ const g=group(cx,0,cz,room); Cy(0.08,0.14,1.1,6,0x3a3438,0,0,0,g); Cy(0.34,0.18,0.26,8,0x4a4450,0,1.1,0,g); themeFire(g,an,0,1.3,0,0.9,T); const L3=new THREE.PointLight(T.fire[0],1.0,9,1.4); L3.position.set(0,2.0,0); g.add(L3); }
      else if(c==='C') dyn.chests[k]=chestModel(x,y,false);
      else if(c==='Q') dyn.chests[k]=chestModel(x,y,true);
      else if(c==='l'){ const g=group(cx,0,cz,room); Cy(0.2,0.26,0.1,8,0x5a4a30,0,0,0,g); Cy(0.05,0.07,1.0,6,0x8a6a30,0,0.1,0,g); Cy(0.3,0.14,0.18,10,0x9a7a3a,0,1.1,0,g); const fg=group(0,1.28,0,g); themeFire(fg,an,0,0,0,0.75,T); fg.visible=false;
        const L=new THREE.PointLight(T.fire[0],0,6,1.6); L.position.set(0,1.6,0); g.add(L); dyn.lamps.push({k,x,y,fg,L,lit:0}); }
      else if(c==='t'){ const g=group(cx,0,cz,room); g.rotation.y=faceRoom(x,y); readables.push({k,g}); B(0.72,1.15,0.2,0x8a8478,0,0,0,g); B(0.8,0.12,0.26,0x7a7468,0,0,0,g); for(let i=0;i<4;i++) B(0.46,0.025,0.02,0x3a3630,0,0.55+i*0.12,0.11,g); B(0.06,0.24,0.02,0x3a3630,0,0.95,0.11,g); B(0.18,0.05,0.02,0x3a3630,0,1.02,0.11,g); }
      else if(c==='k'){ const g=group(cx,0,cz,room); g.rotation.y=faceRoom(x,y); readables.push({k,g}); B(0.3,0.95,0.3,0x5a3a22,0,0,0,g); const tp=B(0.7,0.06,0.5,0x7a5432,0,0.98,0,g); tp.rotation.x=0.4; const bk=B(0.56,0.05,0.4,0xf4eee0,0,1.03,0,g); bk.rotation.x=0.4; Cy(0.03,0.03,0.12,6,0xf0e8d0,0.3,1.02,0.1,g); themeFlame(0.3,1.18,0.1,g,an,0.8,T); shade(g); }
      else if(c==='R'){ const g=group(cx,0,cz,room); Cy(0.16,0.2,1.3,8,pal.stone,0,0,0,g); const r=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.045,8,20),new THREE.MeshPhongMaterial({color:0x8a8a96,shininess:70})); r.position.set(0,1.55,0); r.rotation.y=Math.PI/2; g.add(r); }
      else if(c==='Y'){ const g=group(cx,0,cz,room); B(0.5,0.5,0.5,dk(pal.stone,0.8),0,0,0,g); const arm=group(0,0.5,0,g); B(0.07,0.75,0.07,pal.iron,0,0,0,arm); Sp(0.08,0xb08a3a,0,0.78,0,arm); arm.rotation.x=-0.7; dyn.levers[k]={arm}; }
      else if(c==='S'||c==='u'){ const g=group(cx,0,cz,room); const fz=wallC(x,y+1)?1:-1; for(let i=0;i<5;i++) B(1,0.18*(i+1),0.24,pal.stone,0,0,fz*(-0.1+i*0.22),g);
        if(c==='S'&&CF.motif==='sun'){ g.children.slice().forEach(m=>g.remove(m)); const hc=HC(x,y); [-0.22,0.22].forEach(o2=>{ Cy(0.018,0.018,hc+0.5,4,0x9a8a62,o2,0,0.42*fz,g); }); for(let i=0;i<Math.floor(hc/0.32);i++) B(0.5,0.04,0.05,0x7a5a32,0,0.25+i*0.32,0.42*fz,g);   /* V166: the rope ladder hanging down the well, daylight pouring after it */
          const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.75,hc,14,1,true),new THREE.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:0.14,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})); sh.position.set(0,hc/2,0.2*fz); g.add(sh); const L=new THREE.PointLight(0xfff0d0,0.9,6,1.5); L.position.set(0,hc-0.4,0.2*fz); g.add(L); const ho=new THREE.Mesh(new THREE.CircleGeometry(0.6,18),new THREE.MeshBasicMaterial({color:0xfff6e0})); ho.rotation.x=Math.PI/2; ho.position.set(0,hc-0.03,0.2*fz); g.add(ho); }
        else if(c==='S'){ const sh=new THREE.Mesh(new THREE.PlaneGeometry(1,2.4),new THREE.MeshBasicMaterial({color:0xfff2d8,transparent:true,opacity:0.22,depthWrite:false})); sh.position.set(0,1.6,0.52*fz); g.add(sh); const L=new THREE.PointLight(0xfff0d0,0.7,5,1.6); L.position.set(0,2.2,0.2*fz); g.add(L); } }
      else if(c==='N'){ const g=group(cx,0,cz,room); for(let i=0;i<6;i++) B(1,0.2*(i+1),0.2,0xb0a898,0,0,0.45-i*0.18,g); const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.6),new THREE.MeshBasicMaterial({color:0xd8c8ff,transparent:true,opacity:0.18,depthWrite:false})); sh.position.set(0,1.7,-0.55); g.add(sh); [-0.62,0.62].forEach(o=>B(0.2,2.6,0.2,0xb0a898,o,0,0.45,g)); B(1.45,0.3,0.26,0xb0a898,0,2.6,0.45,g); }
      else if(c==='v'){ const g=group(cx,0,cz,room); const fz=wallC(x,y-1)||!floorC(x,y-1)?-1:1; g.rotation.y=fz>0?Math.PI:0; B(1,0.02,1,0x020203,0,0.0,0,g); for(let i=0;i<4;i++) B(0.9,0.12,0.22,dk(pal.stone,0.8-i*0.15),0,-0.18-i*0.24,0.36-i*0.24,g); B(0.1,0.3,1.1,pal.stone,-0.55,0,0,g); B(0.1,0.3,1.1,pal.stone,0.55,0,0,g); [-0.58,0.58].forEach(o=>B(0.2,2.2,0.2,dk(pal.stone,0.85),o,0,0.42,g)); B(1.4,0.3,0.26,dk(pal.stone,0.85),0,2.2,0.42,g); B(1.0,2.2,0.05,0x030203,0,0,-0.55,g); }   /* an archway down into the dark */
      else if(c==='P'){ const g=group(cx,0,cz,room); const pl=B(0.84,0.08,0.84,0x6a6458,0,0,0,g); B(0.5,0.09,0.06,0xd8b060,0,0,0,g); B(0.06,0.09,0.5,0xd8b060,0,0,0,g); dyn.plates.push({x,y,m:pl,g}); }
      else if(c==='B'&&CF.motif==='hammer'){ const g=group(cx,0,cz,room); B(0.86,0.5,0.7,0x5a4a3a,0,0.16,0,g); B(0.92,0.08,0.76,0x3a3a42,0,0.66,0,g); for(let i=0;i<5;i++) Sp(0.13+hsh(i,x)*0.05,0x2a2622,(hsh(i,1)-0.5)*0.5,0.72,(hsh(i,2)-0.5)*0.4,g); [-0.3,0.3].forEach(o=>[-0.24,0.24].forEach(q=>{ const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.06,10),mt(0x2a2a30)); wh.rotation.x=Math.PI/2; wh.rotation.z=Math.PI/2; wh.position.set(o,0.13,q*1.45); g.add(wh); }));
          shade(g); dyn.blocks.push({k,x0:x,y0:y,x,y,g,mv:null,pull:!!(D.pull&&D.pull[k])}); }   /* the ore cart, on its old rails */
      else if(c==='B'){ const g=group(cx,0,cz,room); B(0.92,0.06,0.92,0x4a4038,0,0,0,g); B(0.86,0.66,0.86,0xb0a48c,0,0.06,0,g); B(0.94,0.12,0.94,0xc2b69c,0,0.72,0,g);
          B(0.08,0.03,0.5,0x8a6a2a,0,0.84,0,g); B(0.32,0.03,0.08,0x8a6a2a,0,0.84,-0.1,g);   /* a gilt cross on the lid */
          [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.022,6,14),new THREE.MeshPhongMaterial({color:0x5a5a62,shininess:50})); r.position.set(a*0.44,0.45,b*0.44); r.rotation.y=a?Math.PI/2:0; g.add(r); });   /* iron rings on every side, to drag it by */
          shade(g); dyn.blocks.push({k,x0:x,y0:y,x,y,g,mv:null,pull:!!(D.pull&&D.pull[k])}); }
      else if((c==='L'||c==='G'||/[1-9]/.test(c))&&!seen.has(k)){ const cells=comp(c,x,y,seen), vert=cells.length>1?cells.every(q=>q[0]===cells[0][0]):(wallC(x,y-1)&&wallC(x,y+1)), xs=cells.map(q=>q[0]), ys=cells.map(q=>q[1]);
        const len=vert?Math.max(...ys)-Math.min(...ys)+1:Math.max(...xs)-Math.min(...xs)+1, mx=(Math.min(...xs)+Math.max(...xs))/2+0.5, mz=(Math.min(...ys)+Math.max(...ys))/2+0.5, g=group(mx,0,mz,room), HT=2.7;
        { let lh=CW; cells.forEach(([qx,qy])=>[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>lh=Math.max(lh,WH(qx+a,qy+b)))); B(vert?0.6:len,lh-HT,vert?len:0.6,dk(pal.wall,0.9),mx,HT,mz,room); }   // the lintel over it, up to the wall's own height
        const leaf=group(0,0,0,g);
        if(c==='L'||c==='G'){ const great=c==='G'; B(vert?0.16:len-0.04,HT,vert?len-0.04:0.16,great?0x3a2a4a:pal.wood,0,0,0,leaf); [0.5,1.3,2.1].forEach(h=>B(vert?0.2:len,0.1,vert?len:0.2,great?0xc8a040:pal.iron,0,h,0,leaf));
          const lk=group(0,1.15,0,leaf); B(vert?0.28:0.36,great?0.5:0.36,vert?0.36:0.28,great?0xe8c040:0x8a6a2a,0,0,0,lk); Sp(0.06,0x1a1208,vert?0.15:0,0.2,vert?0:0.15,lk);
          if(great){ const em=group(0,1.75,0,leaf); [1,-1].forEach(sd=>{ const cr=group(0,0,0,em); B(vert?0.04:0.05,0.6,vert?0.05:0.04,0xe8c040,0,0,0,cr); cr.position[vert?'x':'z']=sd*0.1; }); } }   /* the great door: the crook and the cross in gold */
        else { const n2=Math.round(len*5); for(let i=0;i<=n2;i++){ const o=-len/2+i*len/n2; B(0.06,HT,0.06,pal.iron,vert?0:o,0,vert?o:0,leaf); } [0.4,1.4,2.4].forEach(h=>B(vert?0.08:len,0.08,vert?len:0.08,pal.iron,0,h,0,leaf)); }
        dyn.doors[k]={ch:c,cells,leaf,u:0}; }
      else if(c==='r'){ const k2=rootK(x,y), g=group(cx,0,cz,room); for(let i=0;i<9;i++){ const L2=1.2+hsh(i,x)*1.4, rr=Cy(0.06+hsh(x,i)*0.08,0.1+hsh(y,i)*0.08,L2,5,i%3?0x4a3622:0x3a2a1a,(hsh(i,y)-0.5)*0.8,0.1+hsh(i+1,x)*1.6,(hsh(i+2,y)-0.5)*0.8,g); rr.rotation.set((hsh(i,3)-0.5)*2.4,hsh(i,4)*3,(hsh(i,5)-0.5)*2.4); }
        for(let i=0;i<3;i++) Sp(0.08,0x6a3a8a,(hsh(i,x+1)-0.5)*0.6,0.4+i*0.6,(hsh(i,y+1)-0.5)*0.6,g); shade(g); (dyn.roots=dyn.roots||{})[k2]=(dyn.roots[k2]||[]); dyn.roots[k2].push(g); }   /* a tangle of roots, the rot showing purple in it */
      else if(c==='j'){ const g=group(cx,0,cz,room); const hb=new THREE.Mesh(new THREE.SphereGeometry(0.55,12,9),new THREE.MeshPhongMaterial({color:0x3a1a2a,emissive:0x3a0a4a,shininess:20})); hb.position.y=0.9; hb.scale.set(1,1.2,1); g.add(hb);
        for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, rr=Cy(0.08,0.16,2.2,5,0x3a2a1a,Math.cos(a)*0.7,0,Math.sin(a)*0.7,g); rr.rotation.set(Math.sin(a)*0.9,0,-Math.cos(a)*0.9); }
        const hl=new THREE.PointLight(0x8a3ad8,0.7,6,1.6); hl.position.set(0,1,0); g.add(hl); shade(g); RECT.push({x:cx,z:cz,hx:0.6,hz:0.6}); dyn.heart={g,hb,hl,x:cx,z:cz}; }   /* the heart the roots grow from */
      else if(c==='g'){ const g=group(cx,0,cz,room); for(let i=0;i<5;i++){ const st=Cy(0.02,0.03,0.12+hsh(i,x)*0.12,5,0xc8c0a0,(hsh(i,y)-0.5)*0.6,0,(hsh(x,i)-0.5)*0.6,g); const cap=new THREE.Mesh(new THREE.SphereGeometry(0.07+hsh(i,y+2)*0.05,8,5,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:i%2?0x6af0c8:0x8ad8f0})); cap.position.set(st.position.x,st.position.y+0.14+hsh(i,x)*0.12,st.position.z); g.add(cap); }
        const gp=new THREE.Sprite(glowMat()); gp.scale.set(1.4,1.4,1); gp.position.set(0,0.3,0); gp.material=glowMat().clone(); gp.material.color.setHex(0x6af0c8); gp.material.opacity=0.35; g.add(gp); }   /* glowing fungus: the only light in the dark */
      else if(c==='D'){ const g=group(cx,0,cz,room); B(0.92,0.5,0.92,0x6a4a2a,0,-0.25,0,g); [-0.3,0,0.3].forEach(o=>B(0.94,0.06,0.08,0x4a3220,0,0.2,o,g)); B(0.06,0.04,0.96,0x8a7a5a,0.44,0.22,0,g); shade(g); (dyn.crates=dyn.crates||[]).push(g); }   /* a crate, roped to the next */
      else if(c==='I'){ const g=group(cx,0,cz,room); Cy(0.08,0.1,1.9,6,0x5a3e24,0,0,0,g); B(0.5,0.08,0.08,0x5a3e24,0.2,1.85,0,g); const bl=group(0.4,1.6,0,g); const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.17,0.24,10,1,true),new THREE.MeshPhongMaterial({color:0xb08a3a,shininess:80,side:THREE.DoubleSide})); bl.add(bm); B(0.02,0.24,0.02,0x3a3020,0,0.12,0,bl); bl.visible=false; shade(g); RECT.push({x:cx,z:cz,hx:0.2,hz:0.2}); (dyn.bells=dyn.bells||[]).push({k,bl}); }   /* a bell-post, its bracket empty */
      else if(c==='n'){ const g=group(cx,0,cz,room); g.rotation.y=faceRoom(x,y); readables.push({k,g}); Cy(0.1,0.12,0.9,6,0x5a4a3a,0,0,0,g); B(0.44,0.32,0.05,0x8a8478,0,0.82,0.08,g); for(let i=0;i<3;i++) B(0.3,0.02,0.01,0x3a3630,0,0.9+i*0.07,0.11,g); shade(g); RECT.push({x:cx,z:cz,hx:0.25,hz:0.25}); }   /* a name, cut on a post */
      else if(c==='~'){ const g=group(cx,0.005,cz,room); const run=at(x-1,y)==='~'||at(x+1,y)==='~'||at(x-1,y)==='B'||at(x+1,y)==='B'; if(!run) g.rotation.y=Math.PI/2; [-0.22,0.22].forEach(o=>B(1.02,0.04,0.05,0x5a5a62,0,0,o,g)); [-0.3,0.2].forEach(o=>B(0.12,0.03,0.62,0x4a3220,o,-0.01,0,g)); }   /* the old ore rails */
      else if(c==='E'){ const g=group(cx,0,cz,room); g.rotation.y=hsh(x,y)<0.5?0:Math.PI/2; B(0.34,0.42,0.3,0x5a3a22,0,0,0,g); B(0.62,0.2,0.3,0x4a4a52,0,0.42,0,g); const hn=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.3,6),mt(0x4a4a52)); hn.rotation.z=Math.PI/2; hn.position.set(0.44,0.52,0); g.add(hn); shade(g); RECT.push({x:cx,z:cz,hx:0.36,hz:0.36}); }   /* an anvil */
      else if(c==='Z'){ const g=group(cx,0,cz,room); B(0.96,1.3,0.96,0x4a3e36,0,0,0,g); B(1.02,0.16,1.02,0x5a4a40,0,1.3,0,g); Cy(0.2,0.28,0.9,8,0x3a302a,0,1.46,0,g); const mo=B(0.46,0.36,0.04,0x0a0504,0,0.3,0.48,g); const ember=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.26),new THREE.MeshBasicMaterial({color:clean()?0xff8a3a:0x6a2a12})); ember.position.set(0,0.46,0.5); g.add(ember); g.rotation.y=wallC(x,y-1)?0:wallC(x,y+1)?Math.PI:wallC(x-1,y)?Math.PI/2:-Math.PI/2; shade(g); dyn.furn=(dyn.furn||[]); dyn.furn.push(ember); }   /* a furnace, gone cold */
      else if(c==='W'){ const g=group(cx,0,cz,room); const wv=B(0.98,WH(x,y),0.98,dk(pal.wall,0.95),0,0,0,g); for(let i=0;i<6;i++){ const cr=B(0.02,0.5+hsh(x+i,y)*0.8,0.02,0x120c08,(hsh(i,x)-0.5)*0.8,0.3+i*0.35,0,g); cr.rotation.z=(hsh(i,y)-0.5)*1.4; cr.position[wallC(x,y-1)||wallC(x,y+1)?'x':'z']+=0; cr.position[wallC(x-1,y)?'z':'x']=(hsh(i,x)-0.5)*0.8; }
        const rub=group(0,0,0,g); for(let i=0;i<7;i++) B(0.2+hsh(i,x)*0.2,0.12+hsh(x,i)*0.14,0.2+hsh(y,i)*0.2,dk(pal.wall,0.8),(hsh(i,y+1)-0.5)*0.8,0,(hsh(i+2,x)-0.5)*0.8,rub); dyn.cwall=dyn.cwall||{}; dyn.cwall[k]={wv,g,rub}; }   /* cracked stone: the hammer breaks it */
      else if(c==='J'){ const g=group(cx,0,cz,room); B(1.0,0.08,1.0,0x2a2a30,0,0,0,g); B(1.0,0.08,1.0,0x2a2a30,0,2.1,0,g); const bars=group(0,0,0,g); for(let i=0;i<5;i++) [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>B(0.05,2.1,0.05,pal.iron,a*0.48+(b?(i-2)*0.22:0),0,b*0.48+(a?(i-2)*0.22:0),bars));
        const lk=group(-0.5,1.0,0,g); B(0.08,0.26,0.22,0x3a3a46,0,0,0,lk); const gl=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.12,0.06),new THREE.MeshBasicMaterial({color:0x8a3ad8})); gl.position.set(-0.03,0.02,0); lk.add(gl); shade(g); RECT.push({x:cx,z:cz,hx:0.5,hz:0.5}); dyn.cage={g,bars,lk,x:cx,z:cz}; }   /* the cage, and its shadow-forged lock */
      else if(c==='w'){ const g=group(cx,0,cz,room); [-0.36,0.36].forEach(o=>B(0.14,1.1,0.14,pal.wood,o,0,0,g)); const drum=group(0,0.95,0,g); const dm=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.62,10),mt(0x5a3a22)); dm.rotation.z=Math.PI/2; drum.add(dm); for(let i=0;i<5;i++){ const cr=new THREE.Mesh(new THREE.TorusGeometry(0.21,0.025,4,10),mt(pal.iron)); cr.rotation.y=Math.PI/2; cr.position.x=-0.24+i*0.12; drum.add(cr); }
        const crank=group(0.42,0,0,drum); B(0.05,0.36,0.05,pal.iron,0,0,0,crank); B(0.05,0.05,0.2,pal.iron,0,0.33,0.08,crank); shade(g); RECT.push({x:cx,z:cz,hx:0.45,hz:0.25}); (dyn.winch=dyn.winch||{})[k]={drum}; }   /* a portcullis winch */
      else if(c==='H'||c==='|'){ const dirs=[[1,0],[-1,0],[0,1],[0,-1]], h0=hAt(x,y), d0=dirs.slice().sort((p,q)=>hAt(x+q[0],y+q[1])-hAt(x+p[0],y+p[1]))[0]||[0,-1], h=Math.max(0.6,(hAt(x+d0[0],y+d0[1])-h0)||2.4), g=group(cx+d0[0]*0.42,0,cz+d0[1]*0.42,room); g.rotation.y=Math.atan2(d0[0],d0[1]);
        if(c==='H'){ [-0.26,0.26].forEach(o=>B(0.07,h+0.9,0.07,0x6a4a2a,o,0,0,g)); for(let i=0;i<Math.floor((h+0.8)/0.3);i++) B(0.5,0.05,0.06,0x7a5a32,0,0.25+i*0.3,0,g); }
        else { /* V324: ivy — a curtain of old vine down the rock face, thick enough to climb */ const vm=new THREE.MeshLambertMaterial({color:0x3a5a26,side:THREE.DoubleSide}), lm=new THREE.MeshLambertMaterial({color:0x5a7a32,side:THREE.DoubleSide});
          const back=new THREE.Mesh(new THREE.PlaneGeometry(1.05,h+0.15),new THREE.MeshLambertMaterial({color:0x22361a,side:THREE.DoubleSide})); back.position.set(0,(h+0.15)/2,0.04); g.add(back); for(let i=0;i<4;i++){ const st=B(0.06,h+0.3,0.06,0x4a3a22,-0.36+i*0.24,0,0.07,g); st.rotation.z=(hsh(i,x)-0.5)*0.16; } for(let i=0;i<Math.floor(h*26);i++){ const lf=new THREE.Mesh(new THREE.CircleGeometry(0.11+hsh(i,y)*0.1,5),hsh(i,x+y)<0.5?vm:lm); lf.position.set((hsh(i,x)-0.5)*1.05,0.08+hsh(y,i)*(h+0.25),0.08+hsh(i,i+x)*0.08); lf.rotation.set((hsh(x,i)-0.5)*0.8,(hsh(i,y)-0.5)*0.8,hsh(i,2)*3); g.add(lf); } }
        shade(g); (dyn.ladders=dyn.ladders||[]).push({x,y,a:d0[0],b:d0[1],h,base:h0,ivy:c==='|'}); }   /* a ladder (or ivy) up the face of the ledge — from whatever tier it stands on */
      else if(c==='V'&&CF.motif==='sun'){ const g=group(cx,0,cz,room); B(0.96,0.02,0.96,0x0a0806,0,0.004,0,g);   /* V166: a sand-chute — a funnel of sand pouring away through a hole in the floor */
        const fn=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.18,0.5,14,1,true),new THREE.MeshLambertMaterial({color:0xc8a066,side:THREE.DoubleSide})); fn.position.y=-0.24; g.add(fn);
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const dr=Sp(0.42,0xd0aa70,a*0.5,0.02,b*0.5,g,10,6); dr.scale.set(a?0.5:1.2,0.18,a?1.2:0.5); });
        const pour=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.12,1.2,8,1,true),new THREE.MeshBasicMaterial({color:0xe0c088,transparent:true,opacity:0.5,depthWrite:false})); pour.position.y=-0.7; g.add(pour); an.push(t2=>{ fn.rotation.y=t2*0.6; }); }
      else if(c==='V'){ const g=group(cx,0,cz,room); B(0.96,0.02,0.96,0x010102,0,0.004,0,g); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>B(a?0.1:1.06,0.12,a?1.06:0.1,0x5a3e24,a*0.5,0,b*0.5,g)); const fr=group(0,0,0,g); [-0.5,0.5].forEach(o=>B(0.1,1.6,0.1,0x5a3e24,o,0,0,fr)); B(1.1,0.1,0.12,0x5a3e24,0,1.6,0,fr); const rope=Cy(0.012,0.012,1.4,4,0x8a7a5a,0,0.2,0,fr); }   /* an open shaft, its timber collar and old headframe */
      // ── V166 (Dusthaven): the sun and the mirrors ──
      else if(c==='U'){ const g=group(cx,0,cz,room); Cy(0.32,0.38,0.12,10,dk(pal.stone,0.8),0,0,0,g); Cy(0.2,0.26,0.86,8,pal.stone,0,0.12,0,g); const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.3,14,6,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshPhongMaterial({color:0xd8a850,shininess:90,specular:0xfff0c0,emissive:0x5a3a10,side:THREE.DoubleSide})); bowl.position.y=1.18; g.add(bowl);
        const hc=HC(x,y), shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.5,hc-1.1,14,1,true),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0.16,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})); shaft.position.y=1.1+(hc-1.1)/2; g.add(shaft);
        const hole=new THREE.Mesh(new THREE.CircleGeometry(0.45,16),new THREE.MeshBasicMaterial({color:0xfff6dc})); hole.rotation.x=Math.PI/2; hole.position.y=hc-0.03; g.add(hole);
        const gl=new THREE.Sprite(glowMat()); gl.material=glowMat().clone(); gl.material.color.setHex(0xfff0b0); gl.scale.setScalar(1.3); gl.position.y=1.25; g.add(gl); const sl=new THREE.PointLight(0xffe0a0,0.9,6,1.6); sl.position.y=1.6; g.add(sl);
        RECT.push({x:cx,z:cz,hx:0.32,hz:0.32}); (dyn.suns=dyn.suns||{})[k]={g,gl}; }   /* a shaft of noon light down a crack in the rock, into a bronze bowl that throws it level */
      else if(c==='M'||c==='e'){ const g=group(cx,0,cz,room); Cy(0.3,0.36,0.1,10,dk(pal.stone,0.75),0,0,0,g); Cy(0.05,0.07,0.85,6,0x6a4a24,0,0.1,0,g);
        const yoke=group(0,1.15,0,g), brz=new THREE.MeshPhongMaterial({color:0xd8a850,shininess:100,specular:0xfff4d0,emissive:0x2a1a06});
        [-1,1].forEach(sd=>B(0.04,0.42,0.04,0x6a4a24,sd*0.36,-0.25,0,yoke)); B(0.76,0.04,0.04,0x6a4a24,0,-0.27,0,yoke);
        const fr=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.03,6,22),mt(0x7a5a2a)); yoke.add(fr);
        const disc=new THREE.Mesh(new THREE.CylinderGeometry(0.31,0.31,0.035,22),brz); disc.rotation.x=Math.PI/2; yoke.add(disc); const back=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.01,18),mt(0x3a2a14)); back.rotation.x=Math.PI/2; back.position.z=-0.024; yoke.add(back);
        const sheen=new THREE.Mesh(new THREE.CircleGeometry(0.3,20),new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); sheen.position.z=0.02; yoke.add(sheen); const sheen2=sheen.clone(); sheen2.material=sheen.material; sheen2.rotation.y=Math.PI; sheen2.position.z=-0.02; yoke.add(sheen2);
        if(c==='e'){ disc.visible=back.visible=false; fr.material=mt(0x3a3a40); }
        shade(g); RECT.push({x:cx,z:cz,hx:0.3,hz:0.3}); (dyn.mirrors=dyn.mirrors||{})[k]={g,yoke,disc,back,sheen,empty:c==='e',ang:null}; }   /* a bronze mirror on a turning yoke (or its empty bracket) */
      else if(c==='i'){ const g=group(cx,0,cz,room); g.rotation.y=faceRoom(x,y)*0+((x+y)%2?0.2:-0.2); const gilt=new THREE.MeshPhongMaterial({color:0xc89a3a,shininess:70,specular:0xffe8a0,emissive:0x1a1004}), pl=dk(pal.stone,0.85);
        const fig=group(0,0,0,g); B(0.72,0.3,0.72,pl,0,0,0,fig); B(0.6,0.08,0.6,dk(pl,0.85),0,0.3,0,fig);
        const robe=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.32,1.25,10),gilt); robe.position.y=0.38+0.62; fig.add(robe); const sh2=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,6),gilt); sh2.scale.set(1.2,0.6,0.85); sh2.position.y=1.6; fig.add(sh2);
        const hd=new THREE.Mesh(new THREE.SphereGeometry(0.14,12,9),gilt); hd.position.y=1.82; fig.add(hd); const hair=new THREE.Mesh(new THREE.SphereGeometry(0.15,10,6,0,Math.PI*2,0,Math.PI*0.55),gilt); hair.position.y=1.84; hair.rotation.x=-0.25; fig.add(hair);
        const arm=group(0.2,1.55,0,fig); arm.rotation.z=-0.5; arm.rotation.x=-0.35; const ua=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,0.45,6),gilt); ua.position.y=0.2; arm.add(ua);
        const lmp=group(0,0.48,0,arm); lmp.rotation.z=0.5; B(0.1,0.12,0.1,gilt,0,0,0,lmp); const fl2=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.1,6),new THREE.MeshBasicMaterial({color:0xffc060})); fl2.position.y=0.17; lmp.add(fl2);
        const arm2=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,0.5,6),gilt); arm2.position.set(-0.22,1.32,0.06); arm2.rotation.z=0.25; fig.add(arm2);
        const rub=group(0,0,0,g); for(let i=0;i<9;i++){ const q=B(0.14+hsh(i,x)*0.16,0.08+hsh(x,i)*0.1,0.14+hsh(y,i)*0.14,i%3?0xd8ccb0:0xc89a3a,(hsh(i,y)-0.5)*0.9,0,(hsh(i+3,x)-0.5)*0.9,rub); q.rotation.y=hsh(i,7)*3; } B(0.72,0.3,0.72,pl,0,0,0,rub); rub.visible=false;
        shade(g); (dyn.idols=dyn.idols||{})[k]={g,fig,rub,t:0}; }   /* an image of “the Teacher”: gilt over plaster, a kindly man with a lamp held up */
      else if(c==='o'){ const g=group(cx,0,cz,room); g.rotation.y=faceRoom(x,y); B(0.62,1.7,0.3,dk(pal.stone,0.9),0,0,-0.1,g); B(0.74,0.14,0.36,dk(pal.stone,0.75),0,1.7,-0.1,g);
        const sd=group(0,1.15,0.07,g), gm=new THREE.MeshPhongMaterial({color:0xd8b048,shininess:80,emissive:0x2a1a04}); const dsc=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.05,18),gm); dsc.rotation.x=Math.PI/2; sd.add(dsc);
        for(let i=0;i<12;i++){ const ry=B(0.035,0.14,0.03,gm,0,0,0,sd); ry.position.set(Math.sin(i/12*Math.PI*2)*0.29,Math.cos(i/12*Math.PI*2)*0.29-0.07,0); ry.rotation.z=-i/12*Math.PI*2; }
        const gl=new THREE.Sprite(glowMat()); gl.material=glowMat().clone(); gl.material.color.setHex(0xfff0a0); gl.scale.setScalar(1.6); gl.material.opacity=0; sd.add(gl); shade(g); RECT.push({x:cx,z:cz,hx:0.32,hz:0.32}); (dyn.discs=dyn.discs||{})[k]={g,gm,gl,lit:0}; }   /* a sun-disc on a stele: light it, and something opens */
      else if(c==='f'){ const g=group(cx,0,cz,room); Cy(0.34,0.4,0.2,8,0x3a3e46,0,0,0,g); Cy(0.2,0.26,1.5,8,0x4a505a,0,0.2,0,g); const cu=new THREE.MeshPhongMaterial({color:0xb8723a,shininess:80,emissive:0x2a1408}); Cy(0.28,0.2,0.16,8,cu,0,1.7,0,g); for(let i=0;i<4;i++){ const pr=Cy(0.025,0.025,0.5,4,cu,Math.sin(i*1.57)*0.18,1.86,Math.cos(i*1.57)*0.18,g); pr.rotation.set(Math.cos(i*1.57)*0.35,0,-Math.sin(i*1.57)*0.35); }
        const gl=new THREE.Sprite(glowMat()); gl.material=glowMat().clone(); gl.material.color.setHex(0x9ad8ff); gl.scale.setScalar(1.1); gl.position.y=1.95; g.add(gl); const L2=new THREE.PointLight(0x9ad8ff,0.8,5,1.6); L2.position.y=1.8; g.add(L2); shade(g); RECT.push({x:cx,z:cz,hx:0.36,hz:0.36}); (dyn.storms=dyn.storms||{})[k]={g,gl,L:L2}; }   /* V172: a storm-column — slate and copper, lightning crawling in its crown */
      else if(c==='x'){ const g=group(cx,0,cz,room); B(0.4,0.2,0.4,0x3a3e46,0,0,0,g); const cu=new THREE.MeshPhongMaterial({color:0xb8723a,shininess:90,emissive:0x1a0c04}); Cy(0.05,0.07,2.1,6,cu,0,0.2,0,g); for(let i=0;i<5;i++){ const cl=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.025,5,12),cu); cl.rotation.x=Math.PI/2; cl.position.y=0.7+i*0.22; g.add(cl); } const tip=Sp(0.09,cu,0,2.35,0,g,8,6);
        const gl=new THREE.Sprite(glowMat()); gl.material=glowMat().clone(); gl.material.color.setHex(0x9ad8ff); gl.material.opacity=0; gl.scale.setScalar(1.4); gl.position.y=2.3; g.add(gl); shade(g); RECT.push({x:cx,z:cz,hx:0.24,hz:0.24}); (dyn.rods=dyn.rods||{})[k]={g,gl,cu,t:0}; }   /* V172: a copper lightning-rod, coiled, waiting for a charge */
      else if(c==='a'){ const g=group(cx,0,cz,room), am=new THREE.MeshLambertMaterial({color:0x7a726a}); for(let i=0;i<5;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(0.55+hsh(i,x)*0.35,10,7),am); m.position.set((hsh(i,y)-0.5)*0.6,0.1+i*0.32,(hsh(x,i)-0.5)*0.6); m.scale.set(1.1,0.75,1.1); g.add(m); }
        for(let i=0;i<3;i++){ const ch=B(0.12,0.12,0.5+hsh(i,x)*0.3,0x241a14,(hsh(i,y+2)-0.5)*0.6,0.6+i*0.4,(hsh(i+5,x)-0.5)*0.6,g); ch.rotation.set(hsh(i,1),hsh(i,2)*3,0); } (dyn.drifts=dyn.drifts||{})[k]={g}; }   /* V171: a drift of ash, banked to the roof, burnt timbers in it */
      else if(c==='y'){ const g=group(cx,0,cz,room); Cy(0.1,0.14,2.3,8,0x3a2a1e,0,0,0,g); const hub=group(0,2.15,0.18,g); const sl=new THREE.MeshLambertMaterial({color:0x8a7a62,side:THREE.DoubleSide}); for(let i=0;i<4;i++){ const arm=group(0,0,0,hub); arm.rotation.z=i*Math.PI/2; B(0.05,0.9,0.05,0x4a3622,0,0,0,arm); const s2=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.72),sl); s2.position.set(0.17,0.55,0); arm.add(s2); }
        Cy(0.08,0.08,0.12,8,0x2a2a30,0,-0.06,0,hub).rotation.x=Math.PI/2; shade(g); RECT.push({x:cx,z:cz,hx:0.22,hz:0.22}); (dyn.vanes=dyn.vanes||{})[k]={g,hub,spin:0}; }   /* V171: a wind-vane on a post, its sails still */
      else if(c==='h'){ const em=emberM(D.embers&&D.embers[y]!==undefined?y:'all'); B(1.0,0.02,1.0,0x1a1210,cx,0.004,cz,room); const gl=new THREE.Mesh(new THREE.PlaneGeometry(0.96,0.96),em); gl.rotation.x=-Math.PI/2; gl.position.set(cx,0.03,cz); room.add(gl); for(let i=0;i<4;i++){ const ck=B(0.4+hsh(i,x)*0.4,0.004,0.03,0x0a0604,cx+(hsh(x+i,y)-0.5)*0.5,0.035,cz+(hsh(y+i,x)-0.5)*0.6,room); ck.rotation.y=hsh(i,x*y)*3; } }   /* V171: a floor of embers, breathing */
      else if(c==='_'){ const im=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.03,1.0),iceM()); im.position.set(cx,0.012,cz); room.add(im); if(hsh(x,y)<0.3){ const cr=B(0.5+hsh(y,x)*0.3,0.004,0.015,0xe8f8ff,cx+(hsh(x+1,y)-0.5)*0.4,0.03,cz+(hsh(x,y+1)-0.5)*0.4,room); cr.rotation.y=hsh(x*3,y)*3; } }   /* V167: sheet ice: step on it and you slide */
      else if(c==='q'){ const dirs=[[1,0],[-1,0],[0,1],[0,-1]], d0=dirs.find(([a,b])=>hAt(x+a,y+b)>0)||[0,-1], h=hAt(x+d0[0],y+d0[1])||4, g=group(cx+d0[0]*0.5,0,cz+d0[1]*0.5,room); g.rotation.y=Math.atan2(d0[0],d0[1]);
        B(0.1,0.1,0.7,0x3a3a42,0,h+0.55,-0.15,g); B(0.08,0.6,0.08,0x3a3a42,0,h,0.15,g); const wh=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.04,6,14),mt(0x5a5a64)); wh.position.set(0,h+0.42,-0.45); g.add(wh);   /* an iron pulley on a bracket over the lip */
        const rope=group(0,0,0,g); Cy(0.022,0.022,h+0.3,5,0xb09868,0,0.12,-0.6,rope); for(let i=0;i<4;i++){ const cl=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.025,4,12),mt(0xb09868)); cl.rotation.x=Math.PI/2; cl.position.set(0,0.03+i*0.05,-0.62); rope.add(cl); } rope.visible=false;
        if(CF.motif==='ice'){ const fall=new THREE.Mesh(new THREE.BoxGeometry(1.4,h,0.12),new THREE.MeshPhongMaterial({color:0xc8ecff,transparent:true,opacity:0.55,shininess:120,specular:0xffffff})); fall.position.set(0.9,h/2,-0.46); g.add(fall); for(let i=0;i<6;i++){ const ic=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.5+hsh(i,x)*0.6,5),new THREE.MeshPhongMaterial({color:0xd8f4ff,transparent:true,opacity:0.8,shininess:120})); ic.rotation.x=Math.PI; ic.position.set(-0.6+i*0.24,h-0.3-hsh(i,y)*0.2,-0.42); g.add(ic); } }   /* the frozen falls down the ledge face */
        shade(g); (dyn.ladders=dyn.ladders||[]).push({x,y,a:d0[0],b:d0[1],h,rope:true,k,rg:rope}); }   /* V167: the rope let down */
      else if(c==='%'){ const tg=group(cx,0,cz,room); if(CF.motif==='ash'){ for(let i=0;i<4;i++) B(0.98,0.12,0.22,i%2?0x2a1e16:0x34261a,0,-0.12,-0.36+i*0.24,tg); B(0.12,0.3,0.98,0x1e1610,0.4,-0.42,0,tg); B(0.12,0.3,0.98,0x1e1610,-0.4,-0.42,0,tg); const e=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.9),emberM('beam')); e.rotation.x=-Math.PI/2; e.position.y=0.004; tg.add(e); } else { B(0.98,0.14,0.98,(x+y)%2?pal.fA:pal.fB,0,-0.14,0,tg); B(0.98,0.3,0.98,dk(pal.wall,0.7),0,-0.44,0,tg); } for(let i=0;i<3;i++){ const c2=B(0.4+hsh(x,y+i)*0.4,0.006,0.02,0x241a12,(hsh(x+i,y)-0.5)*0.4,0.001,(hsh(y,x+i)-0.5)*0.6,tg); c2.rotation.y=hsh(i,x*y)*3; }
        (dyn.crum=dyn.crum||{})[k]={g:tg,t:-1,vy:0}; }   /* a crumbling flag of the ledge, over nothing */
      } finally { if(hy) for(let i=n0;i<room.children.length;i++) room.children[i].position.y+=hy; } }
    readables.forEach(r=>{ const gl=new THREE.Sprite(glowMat()); gl.scale.setScalar(0.55); gl.position.set(0,1.75,0); r.g.add(gl); r.gl=gl; });
    an.push(t2=>{ const rd=s().read||{}; readables.forEach(r=>{ r.gl.visible=!rd[n+':'+r.k]; r.gl.position.y=1.7+Math.sin(t2*2.4)*0.08; r.gl.material.opacity=0.5; }); });
    const markRead=k=>{ const S0=s(); S0.read=S0.read||{}; S0.read[n+':'+k]=1; };
    // ── what's solid ──
    const doorKey=(x,y)=>{ for(const k in dyn.doors) if(dyn.doors[k].cells.some(q=>q[0]===x&&q[1]===y)) return k; return null; };
    const isOpen=k=>{ const d=dyn.doors[k]; if(clean()) return true; return d.ch==='L'||d.ch==='G'?!!s().doors[n+':'+k]:!!s().gates[n+':'+d.ch]; };
    const blockAt=(x,y)=>dyn.blocks.find(b=>b.x===x&&b.y===y);
    const fell=()=>!!s().fell||clean();
    const smashed=k=>!!s().smashed[n+':'+k]||clean();
    /* V161: ROOTS — a tangle 'r' burns with the lantern (or withers, if it grew from the heart, when the heart burns); the heart 'j' burns once */
    const rootGone=(x,y)=>{ const k=rootK(x,y), R=(D.roots||{})[k]||{}; return clean()||!!s().heart||(!R.wither&&!!s().burnt[n+':'+k]); };
    const heartGone=()=>clean()||!!s().heart;
    const ok=(x,y)=>{ const c=at(x,y); if(c==='W') return smashed(x+','+y); if(c==='i') return idolGone(x+','+y); if(c==='a') return driftGone(x,y); if(c==='r') return rootGone(x,y); if(c==='j') return false; if(c==='^') return (ENGINE.airH||0)>0.04; if(c!=='D'&&inWater(x,y)&&deep()) return false; if(c===undefined||SOLID.has(c)&&c!=='B') return false; if(c==='K') return !fell(); if(c==='L'||c==='G'||/[1-9]/.test(c)){ const k=doorKey(x,y); return isOpen(k)&&dyn.doors[k].u>0.85; } if(blockAt(x,y)) return false; return true; };
    const okAt=(px,pz)=>{ const x=Math.floor(px), y=Math.floor(pz); return ok(x,y)||(wallC(x,y)&&WI.free(px,pz)&&(()=>{ const u=px-x, v=pz-y; return (u<WI.m&&ok(x-1,y))||(u>1-WI.m&&ok(x+1,y))||(v<WI.m&&ok(x,y-1))||(v>1-WI.m&&ok(x,y+1)); })()); };
    lv._dyn=dyn; lv._ok=(x,y)=>ok(x,y); lv._sc=SC;
    lv.canMove=(fx,fz,tx,tz)=>{ if(climb) return false; const hf=hG(Math.floor(fx),Math.floor(fz))+(ENGINE.airH||0); for(const [ox,oz] of [[0,0],[0.22,0],[-0.22,0],[0,0.22],[0,-0.22]]){ if(!okAt(tx+ox,tz+oz)) return false; if(hG(Math.floor(tx+ox),Math.floor(tz+oz))-hf>0.42&&!(hG(Math.floor(fx+ox),Math.floor(fz+oz))-hf>0.42)) return false; }   /* no walking up a ledge: climb its ladder (V157: but standing hard against its face, you can always walk along it or away) */ for(const b of BLK){ const d=Math.hypot(tx-b.x,tz-b.z); if(d<b.r+0.24&&d<=Math.hypot(fx-b.x,fz-b.z)) return false; }
      for(const r of RECT){ const inT=Math.abs(tx-r.x)<r.hx+0.26&&Math.abs(tz-r.z)<r.hz+0.26, inF=Math.abs(fx-r.x)<r.hx+0.26&&Math.abs(fz-r.z)<r.hz+0.26; if(inT&&!inF) return false; }
      for(const b of dyn.blocks){ const bx=b.g.position.x, bz=b.g.position.z; if(Math.abs(tx-bx)<0.73&&Math.abs(tz-bz)<0.73&&!(Math.abs(fx-bx)<0.73&&Math.abs(fz-bz)<0.73)) return false; } return true; };   /* nothing half-walks into a tomb */
    lv.ground=(x,z)=>climb?climb.y:hG(Math.floor(x),Math.floor(z));
    /* V160: the camera keeps a hand's breadth clear of every wall (so it never sits in the stone), and knows the ledges'
       rock, the cracked walls not yet broken, and the furnaces for solid too */
    const camSolid=(fx,fz,y)=>{ const x=Math.floor(fx), z=Math.floor(fz), c=at(x,z); if(c===undefined) return true;
      if(wallC(x,z)&&!WI.free(fx,fz)&&y<WH(x,z)) return true; if(!inDome(x,z)&&y>HC(x,z)-0.15) return true;
      if(y<hAt(x,z)+0.05) return true; if(c==='W'&&!smashed(x+','+z)&&y<WH(x,z)) return true; if(c==='Z'&&y<1.5) return true; return false; };
    lv.camBlock=(fx,fz,y)=>{ if(camSolid(fx,fz,y)) return true; for(const [ox,oz] of [[0.14,0],[-0.14,0],[0,0.14],[0,-0.14]]) if(camSolid(fx+ox,fz+oz,y)) return true; return false; }; lv.camHard=(fx,fz,y)=>camSolid(fx,fz,y);
    // the dungeon's one map and one compass: the map shows every hall of every level; the compass marks the chests left, and the great chest
    const marks=()=>{ if(!s().compass) return []; const out=[]; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y), k=x+','+y; if((c==='C'||c==='Q')&&!s().chests[n+':'+k]) out.push({x:x+0.5,y:y+0.5,col:c==='Q'?'#ff9a3a':'#ffd84a'}); } return out; };
    lv.dmap={W,H,wall:(x,y)=>wallC(x,y),solid:(x,y)=>!ok(x,y)&&!wallC(x,y),known:()=>!!(s().map&&s().map.all)||clean(),get marks(){ return marks(); }};
    const linkAt=Object.keys(D.links||{}); const firstIn=linkAt.find(k=>/[Su]/.test(at(...k.split(',').map(Number))));
    if(D.spawn) lv.spawn={x:D.spawn[0]+0.5,z:D.spawn[1]+0.5,face:Math.PI,yaw:0}; else { const [sx,sy]=(firstIn||'20,28').split(',').map(Number); lv.spawn={x:sx+0.5,z:sy+(wallC(sx,sy+1)?-0.5:1.5),face:wallC(sx,sy+1)?Math.PI:0,yaw:0}; }
    lv.zone=()=>{ const S0=s(); return `${D.name} · B${n+1}${clean()?' · ✨ cleansed':''}${S0[CF.tool.flag]&&CF.tool.zone?CF.tool.zone:''}${S0.keys?` · 🗝×${S0.keys}`:''}${S0.bosskey&&!clean()?' · 🔑':''}${S0.map&&S0.map.all?' · 🗺':''}${S0.compass?' · 🧭':''}`; };
    lv.follow=p=>{ lamp.position.set(p.x,p.y+1.8,p.z); };
    // ── the rules that open the gates ──
    function openGate(ch,msg){ const S0=s(); if(S0.gates[n+':'+ch]) return; S0.gates[n+':'+ch]=true; GAME.save(); if(msg) UI.toast(msg,2600); if(typeof SFX!=='undefined') SFX.play('door',true); }
    const inRect=(d,r)=>d.hx>=r[0]&&d.hx<=r[2]+1&&d.hz>=r[1]&&d.hz<=r[3]+1;
    function checkClear(){ for(const ch in D.gates){ const g=D.gates[ch]; if(g.when!=='clear'||s().gates[n+':'+ch]) continue; if(!lv.combat.foes.some(d=>d.alive&&!d.spar&&inRect(d,g.rect))) openGate(ch,g.msg); } }
    an.push((t2,dt)=>{ dt=dt||0.016; for(const k in dyn.doors){ const d=dyn.doors[k]; const w=isOpen(k)?1:0; if(d.u!==w){ d.u=w>d.u?Math.min(1,d.u+dt/0.9):Math.max(0,d.u-dt/0.6); } d.leaf.position.y=d.u*2.75; d.leaf.visible=d.u<0.99; } });
    // ── the lamps: light all three before the first one gutters out ──
    const LAMP_T=12;
    function lampsTick(){ if(!dyn.lamps.length) return; const g=Object.keys(D.gates).find(ch=>D.gates[ch].when==='lamps'), done=!g||clean()||!!s().gates[n+':'+g], now=performance.now()/1000;
      dyn.lamps.forEach(L=>{ if(done){ L.fg.visible=true; L.L.intensity=1.1; return; } if(L.lit&&now-L.lit>LAMP_T){ L.lit=0; UI.toast('🕯 A cold breath — the flame gutters out. Light all three before the first one dies.',2400); }
        L.fg.visible=!!L.lit; L.L.intensity=L.lit?1.0*Math.min(1,(LAMP_T-(now-L.lit))/3+0.3):0; });
      if(!done&&dyn.lamps.every(L=>L.lit)) openGate(g,D.gates[g].msg); }
    an.push(lampsTick);
    // ── the ossuaries: lean into one (or Ⓐ Push) and it grinds a pace along; with the Staff, hook one and drag it toward you ──
    let lean=0, leanDir=null;
    an.push((t2,dt)=>{ dt=dt||0.016; const P=ENGINE.P, mi=ENGINE.moveInput(); dyn.blocks.forEach(b=>{ if(b.mv){ b.mv.u=Math.min(1,b.mv.u+dt/0.38); const u=b.mv.u, e=u*u*(3-2*u); b.g.position.set(b.mv.fx+(b.x-b.mv.fx)*e+0.5,hAt(b.mv.fx,b.mv.fz)+(hAt(b.x,b.y)-hAt(b.mv.fx,b.mv.fz))*e,b.mv.fz+(b.y-b.mv.fz)*e+0.5);   /* V328: on its own floor's height (it was drawn at 0, under a raised floor) */ if(u>=1){ b.mv=null; onBlockMoved(b); } } });
      if(pullMv){ pullMv.u=Math.min(1,pullMv.u+dt/0.38); const e=pullMv.u*pullMv.u*(3-2*pullMv.u); P.x=pullMv.fx+(pullMv.tx-pullMv.fx)*e; P.z=pullMv.fz+(pullMv.tz-pullMv.fz)*e; if(pullMv.u>=1) pullMv=null; lean=0; return; }
      if(Math.hypot(mi.x,mi.z)<0.5||ENGINE.holding){ lean=0; return; } const ax=Math.abs(mi.x)>Math.abs(mi.z)?Math.sign(mi.x):0, az=ax?0:Math.sign(mi.z);
      /* V419: PULL — hold Guard against a stone and back away from it, and you drag it a pace after you (a tester could wedge one in a
         corner and be stuck for good) */
      if((typeof COMBAT!=='undefined'&&COMBAT.pl&&COMBAT.pl.bDown)||(ENGINE.K&&ENGINE.K.guarding)){ const px=Math.floor(P.x), pz=Math.floor(P.z), b=blockAt(px-ax,pz-az); if(!b||b.mv||b.solved){ lean=0; return; }
        const lat=ax?Math.abs(P.z-(b.y+0.5)):Math.abs(P.x-(b.x+0.5)); if(lat>0.42){ lean=0; return; }
        if(Math.abs(ax?P.x-(b.x+0.5):P.z-(b.y+0.5))>1.35){ lean=0; return; } lean=0; tryPull(b,ax,az,px,pz); return; }   /* at once: he is already stepping away */
      const px=Math.floor(P.x), pz=Math.floor(P.z), b=blockAt(px+ax,pz+az); if(!b||b.mv||b.solved){ lean=0; return; }
      const lat=ax?Math.abs(P.z-(b.y+0.5)):Math.abs(P.x-(b.x+0.5)), gap=ax?Math.abs(P.x-(b.x+0.5)):Math.abs(P.z-(b.y+0.5)); if(lat>0.38||gap>1.05){ lean=0; return; }
      const dir=ax+','+az; if(dir!==leanDir){ leanDir=dir; lean=0; } lean+=dt; if(lean<0.45) return; lean=0; tryPush(b,ax,az,true); });
    let pullMv=null;
    function tryPull(b,ax,az,px,pz){ const tx=px+ax, ty=pz+az, cc=at(tx,ty);
      if(!(cc==='.'||cc==='P'||cc===','||cc==='B'||cc==='~'||(cc==='W'&&smashed(tx+','+ty)))||blockAt(tx,ty)||doorKey(tx,ty)||Math.abs(hAt(tx,ty)-hAt(px,pz))>0.3||Math.abs(hAt(px,pz)-hAt(b.x,b.y))>0.3){ UI.toast('No room behind you to pull it.',1000); return false; }
      const P=ENGINE.P; pullMv={fx:P.x,fz:P.z,tx:tx+0.5,tz:ty+0.5,u:0}; b.mv={fx:b.x,fz:b.y,u:0}; b.x=px; b.y=pz; if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.4,fc:300,fc1:120,q:0.6,gain:0.22,decay:0.8}); return true; }
    function tryPush(b,ax,az,quiet){ if(b.mv||b.solved) return false; const nx=b.x+ax, ny=b.y+az, cc=at(nx,ny), P=ENGINE.P;
      if(!(cc==='.'||cc==='P'||cc===','||cc==='B'||cc==='~'||(cc==='W'&&smashed(nx+','+ny)))||blockAt(nx,ny)||doorKey(nx,ny)||Math.abs(hAt(nx,ny)-hAt(b.x,b.y))>0.3||(Math.floor(P.x)===nx&&Math.floor(P.z)===ny)||RECT.some(r=>Math.abs(nx+0.5-r.x)<r.hx+0.4&&Math.abs(ny+0.5-r.z)<r.hz+0.4)){ if(!quiet) UI.toast('It won’t go any further that way.',1000); return false; }
      b.mv={fx:b.x,fz:b.y,u:0}; b.x=nx; b.y=ny; if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.4,fc:300,fc1:120,q:0.6,gain:0.22,decay:0.8}); return true; }
    function onBlockMoved(b){ const pl=dyn.plates.find(p=>p.x===b.x&&p.y===b.y); if(!pl) return; b.solved=true; pl.m.position.y=-0.05; s().blocks[n+':'+b.k]=[b.x,b.y]; GAME.save(); if(typeof SFX!=='undefined') SFX.play('bossStrike');
      for(const ch in D.gates){ const g=D.gates[ch]; if(g.when!=='plates'||s().gates[n+':'+ch]) continue; if(g.cells.every(c=>dyn.blocks.some(q=>q.solved&&q.x+','+q.y===c))) openGate(ch,g.msg); else UI.toast('⛓ The plate sinks — but something else is still wanted.',1800); } }
    // ── the Shepherd's Staff: a crook on a long haft. What it can reach, it catches ──
    const staff=()=>t===0?!!s().staff:hasCrook(), tool=()=>!!s()[CF.tool.flag], hammer=()=>t===1?!!s().hammer:hasHammer(), bellOn=()=>t===2?tool():hasBell();
    let hooking=null;
    function hookLine(tx,ty,tz){ const P=ENGINE.P, from=new THREE.Vector3(P.x,1.1,P.z), to=new THREE.Vector3(tx,ty,tz), L=from.distanceTo(to), m=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1,5),mt(0x8a6a3a));
      m.position.copy(from).add(to).multiplyScalar(0.5); m.scale.y=L; m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),to.clone().sub(from).normalize()); scene.add(m); if(typeof SFX!=='undefined') SFX.play('swing','light'); return m; }
    an.push((t2,dt)=>{ const h=hooking; if(!h) return; h.u=Math.min(1,h.u+(dt||0.016)/h.dur); const P=ENGINE.P;
      if(h.kind==='ring'){ const e=h.u*h.u*(3-2*h.u); P.x=h.fx+(h.tx-h.fx)*e; P.z=h.fz+(h.tz-h.fz)*e; h.line.position.set((P.x+h.rx)/2,1.3,(P.z+h.rz)/2); const v=new THREE.Vector3(h.rx-P.x,0.4,h.rz-P.z); h.line.scale.y=Math.max(0.2,v.length()); h.line.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize()); }
      if(h.u>=1){ scene.remove(h.line); hooking=null; if(h.done) h.done(); } });
    function across(ax,az,bx,bz){ const n2=Math.ceil(Math.hypot(bx-ax,bz-az)*4); let gap=false; for(let i=1;i<n2;i++){ const u=i/n2, c=at(Math.floor(ax+(bx-ax)*u),Math.floor(az+(bz-az)*u)); if(c==='#') return false; if(c==='X') gap=true; } return gap; }
    function hookRing(k){ const [x,y]=k.split(',').map(Number), R=D.rings[k], P=ENGINE.P; if(!staff()){ ENGINE.speak('An iron ring',['It is set in a post across the gap, well out of reach.','A shepherd’s crook could catch it — if you had one.']); return; }
      if(Math.hypot(P.x-R.land[0]-0.5,P.z-R.land[1]-0.5)<1.6){ UI.toast('You’re already on this side.',900); return; } if(hooking) return;
      P.face=Math.atan2(x+0.5-P.x,y+0.5-P.z); ENGINE.hold(0.75); const line=hookLine(x+0.5,1.55,y+0.5); hooking={kind:'ring',u:0,dur:0.7,fx:P.x,fz:P.z,tx:R.land[0]+0.5,tz:R.land[1]+0.5,rx:x+0.5,rz:y+0.5,line}; if(!s().hooked){ s().hooked=true; setTimeout(()=>UI.toast('🪝 The crook catches the ring — and swings you across.',2000),300); } }
    function hookLever(k){ const L=dyn.levers[k], g=Object.keys(D.gates).find(ch=>D.gates[ch].when==='lever'); if(!g) return; if(s().levers[n+':'+k]||clean()){ UI.toast('The lever is down.',800); return; }
      const [x,y]=k.split(',').map(Number), P=ENGINE.P, far=Math.hypot(P.x-x-0.5,P.z-y-0.5)>1.6; if(far&&!staff()){ ENGINE.speak('A lever',['Out of reach.']); return; }
      if(far){ const line=hookLine(x+0.5,1.1,y+0.5); hooking={kind:'pull',u:0,dur:0.45,line}; }
      s().levers[n+':'+k]=true; L.arm.rotation.x=0.7; openGate(g,D.gates[g].msg); }
    // the Ⓐ prompts that ride along with the ossuaries: push it away from you; hook one marked for it, and draw it toward you
    dyn.blocks.forEach(b=>{ b.spot={x:b.x+0.5,z:b.y+0.5,r:b.pull?5:1.25,label:'Push',who:CF.motif==='hammer'?'The ore cart':'A stone ossuary',action:()=>{ if(b.solved){ UI.toast('It sits square on the plate.',900); return; } const P=ENGINE.P, dx=b.g.position.x-P.x, dz=b.g.position.z-P.z, d=Math.hypot(dx,dz), ax=Math.abs(dx)>Math.abs(dz)?Math.sign(dx):0, az=ax?0:Math.sign(dz);
        if(d<1.3){ tryPush(b,ax,az); return; } if(!b.pull) return; if(!staff()){ ENGINE.speak('A stone ossuary',['It sits in a slot cut into the wall, flush at the back — there is no getting behind it to push.','It has iron rings on its sides. Something hooked could drag it out.']); return; }
        const lat=ax?Math.abs(dz):Math.abs(dx); if(lat>0.45){ UI.toast('Stand square to it to hook it.',1000); return; } if(hooking) return; const line=hookLine(b.g.position.x,0.45,b.g.position.z); hooking={kind:'pull',u:0,dur:0.3,line}; tryPush(b,-ax,-az); }};
      lv.spots.push(b.spot); an.push(()=>{ b.spot.x=b.g.position.x; b.spot.z=b.g.position.z; const P=ENGINE.P, d=Math.hypot(P.x-b.spot.x,P.z-b.spot.z); b.spot.label=b.solved?'Look':d<1.3?'Push':staff()?'Hook':'Look'; b.spot.far=d>=1.3&&!b.solved; b.spot.r=b.solved?0.9:d<1.3?1.25:(b.pull?5:1.25); }); });
    let hinted=false; an.push(()=>{ if(hinted||clean()) return; const P=ENGINE.P; dyn.blocks.forEach(b=>{ if(!hinted&&!b.solved&&!b.pull&&Math.hypot(P.x-b.x-0.5,P.z-b.y-0.5)<3.2){ hinted=true; if(!s().pushTip){ s().pushTip=true; UI.toast(CF.motif==='hammer'?'🛒 An ore cart on the old rails — Ⓐ Push it (or lean into it) to roll it a pace — hold Guard and back away to pull it. A plate with a gold cross wants a weight.':'🪨 A stone ossuary on iron runners — Ⓐ Push it (or lean into it) to slide it a pace — hold Guard and back away to pull it. A plate with a gold cross wants a weight.',4200); } } }); });
    // ── the thin floor: step on it, and down you go ──
    let falling=false;
    an.push((t2,dt)=>{ if(!dyn.crack) return; dyn.crack.g.visible=!fell()||falling; if(falling){ dyn.crack.tiles.forEach((q,i)=>{ q.vy+=(dt||0.016)*9; q.g.position.y-=q.vy*(dt||0.016); q.g.rotation.x+=(dt||0.016)*(i%3-1); }); return; }
      if(fell()||ENGINE.busy||!D.fall) return; const P=ENGINE.P; if(at(Math.floor(P.x),Math.floor(P.z))!=='K') return; falling=true; ENGINE.hold(0.9); if(typeof SFX!=='undefined') SFX.play('bossStrike'); UI.toast('💥 The floor gives way!',1400);
      setTimeout(()=>{ s().fell=true; GAME.save(); ENGINE.go('cata'+t+':'+D.fall.to,{x:D.fall.at[0]+0.5,z:D.fall.at[1]+0.5,face:Math.PI,yaw:0}); setTimeout(()=>{ const S0=GAME.S; S0.hp=Math.max(1,S0.hp-Math.round(S0.maxHp*0.05)); ENGINE.hud(); falling=false; UI.toast('…and you land hard, among the dead, a level below.',2200); },500); },700); });
    // ── Ⓐ ──
    const spot=(x,z,label,who,action,r,auto)=>lv.spots.push({x,z,r:r||1.0,label,who,action,auto,ar:0.5});
    const give=(k,it)=>{ const S0=s(), parts=[]; if(it.key){ S0.keys=(S0.keys||0)+it.key; parts.push('🗝 a small key'); } if(it.map){ S0.map.all=true; parts.push('🗺 the map'); } if(it.compass){ S0.compass=true; parts.push('🧭 the compass'); } if(it.bosskey){ S0.bosskey=true; parts.push('🔑 the great key'); }
      if(it.gold){ GAME.addGold(it.gold); parts.push(it.gold+' gold'); } if(it.pot&&(typeof SETTINGS==='undefined'||SETTINGS.potions(it.pot[1])>0)){ const p=it.pot[0], q=typeof SETTINGS!=='undefined'?SETTINGS.potions(it.pot[1]):it.pot[1]; GAME.S.inventory[p]=(GAME.S.inventory[p]||0)+q; const P=SYS.POTIONS[p]||{emoji:'🧪',name:p}; parts.push(`${q} ${P.emoji} ${P.name}`); }
      GAME.changed(); GAME.save(); ENGINE.hud(); if(typeof SFX!=='undefined') SFX.play(it.bosskey?'levelUp':'revealChest');
      if(it.key) ENGINE.speak('A small key',['Iron, plain, and well used. It will open one locked door in the catacombs.']);
      else if(it.map) ENGINE.speak('The map',['A map of every level of the catacombs, drawn by the brothers who kept the tombs. Every hall is on it now (tap the little map to see it large).']);
      else if(it.compass) ENGINE.speak('The compass',['Its needle points at what is still hidden. Every chest you have not opened now shows on your map — the great chest in orange.']);
      else if(it.bosskey) ENGINE.speak('The great key',CF.greatKey);
      else UI.toast('📦 '+parts.join(' · '),2400); };
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y), k=x+','+y;
      if(c==='C'||c==='Q'){ const gk=[[1,0],[-1,0],[0,1],[0,-1]].map(([a2,b2])=>doorKey(x+a2,y+b2)).find(q=>q); lv.spots.push({x:x+0.5,z:y+0.5,r:1.1,label:'Open',who:c==='Q'?'The great chest':'Chest',hide:gk?()=>!isOpen(gk):undefined,action:()=>{ const S0=s(); if(S0.chests[n+':'+k]){ UI.toast('📭 Empty.',900); return; } S0.chests[n+':'+k]=true; CHEST3D.open(dyn.chests[k]); give(k,(D.chests||{})[k]||{gold:20}); }}); }   /* a chest behind bars can't be opened through them */
      else if(false) spot(x+0.5,y+0.5,'Open',c==='Q'?'The great chest':'Chest',()=>{ const S0=s(); if(S0.chests[n+':'+k]){ UI.toast('📭 Empty.',900); return; } S0.chests[n+':'+k]=true; dyn.chests[k].rotation.x=-1.9; give(k,(D.chests||{})[k]||{gold:20}); },1.1);
      else if(c==='l') spot(x+0.5,y+0.5,'Light','A lamp',()=>{ const L=dyn.lamps.find(q=>q.k===k), g=Object.keys(D.gates).find(ch=>D.gates[ch].when==='lamps'); if(!L||!g||clean()||s().gates[n+':'+g]||L.lit) return; L.lit=performance.now()/1000; if(typeof SFX!=='undefined') SFX.play('cast');
        const left=dyn.lamps.filter(q=>!q.lit).length; if(left) UI.toast(`🕯 It catches. ${left} still dark — quickly, before it gutters.`,1600); },1.0);
      else if(c==='t'&&D.tablets[k]) spot(x+0.5,y+0.5,'Read','A tablet',()=>{ markRead(k); ENGINE.speak(D.tablets[k][0],D.tablets[k].slice(1)); },1.1);
      else if(c==='k'&&D.books&&D.books[k]!==undefined&&C.books&&C.books[D.books[k]]){ const bk=C.books[D.books[k]]; spot(x+0.5,y+0.5,'Read',bk.title,()=>{ markRead(k); ENGINE.speak(txt(bk.title),bk.lines.map(txt)); },1.1); }
      else if(c==='R'&&D.rings&&D.rings[k]){ const R=D.rings[k]; lv.spots.push({x:x+0.5,z:y+0.5,r:6.2,far:true,label:'Hook',who:'An iron ring',action:()=>hookRing(k),hide:()=>{ const P=ENGINE.P; return !across(P.x,P.z,x+0.5,y+0.5); }}); }   /* only offered from the far side of the gap */
      else if(c==='Y'){ lv.spots.push({x:x+0.5,z:y+0.5,r:1.1,label:'Pull',who:'A lever',action:()=>hookLever(k),hide:()=>!!s().levers[n+':'+k]||clean()}); lv.spots.push({x:x+0.5,z:y+0.5,r:5.6,far:true,label:'Hook',who:'A lever',action:()=>hookLever(k),hide:()=>!staff()||!!s().levers[n+':'+k]||clean()}); }
      else if(D.links&&D.links[k]){ const L=D.links[k];
        if(L.to==='world') spot(x+0.5,y+0.5,'Leave','The stair up',()=>{ leaveTo(t); setTimeout(()=>UI.toast('🌿 Up into the daylight of the churchyard.',1600),450); },0.8,'any');
        else if(L.to==='nave') spot(x+0.5,y+0.5,'Climb','The stair to the nave',()=>{ if(clean()){ ENGINE.go('sanct'+t); return; } ENGINE.speak('The stair up',['It climbs toward firelight — the brothers’ resting-room, under the chapel floor. Above it, the nave, and the thing that keeps it.'],null,()=>{ if(OPT.nave) OPT.nave(); }); },1.2);
        else spot(x+0.5,y+0.5,c==='v'?'Down':'Up',c==='v'?'The stair down':'The stair up',()=>ENGINE.go('cata'+t+':'+L.to,{x:L.at[0]+0.5,z:L.at[1]+0.5,face:L.face||0,yaw:(L.face||0)+Math.PI}),c==='v'?1.3:0.8,c==='u'?'any':undefined); } }
    if(D.fall){ const ks=[]; for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(at(x,y)==='K') ks.push([x,y]); const ax=ks.reduce((a,q)=>a+q[0],0)/ks.length, ay=Math.max(...ks.map(q=>q[1]));
      lv.spots.push({x:ax+0.5,z:ay+1.4,r:1.3,label:'Drop',who:'The broken floor',action:()=>{ if(!fell()) return; ENGINE.go('cata'+t+':'+D.fall.to,{x:D.fall.at[0]+0.5,z:D.fall.at[1]+0.5,face:Math.PI,yaw:0}); },hide:()=>!fell()}); }
    /* V170: the side of each locked door you can reach from the way in without passing a door or a gate — from the other side
       (reached some other way: a chute, a drop, the stair up from below) a door is only barred, and you lift the bar */
    const homeSide=new Set(); { const sx=Math.floor(lv.spawn.x), sz=Math.floor(lv.spawn.z), q=[[sx,sz]]; homeSide.add(sx+','+sz);
      while(q.length){ const [x,y]=q.pop(); for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+a, ny=y+b, kk=nx+','+ny, c=at(nx,ny); if(homeSide.has(kk)||!floorC(nx,ny)||c==='L'||c==='G'||/[1-9]/.test(c)||c==='W'||(SOLID.has(c)&&c!=='B')) continue; homeSide.add(kk); q.push([nx,ny]); } } }
    for(const k in dyn.doors){ const d=dyn.doors[k]; if(d.ch!=='L'&&d.ch!=='G') continue; const xs=d.cells.map(q=>q[0]), ys=d.cells.map(q=>q[1]), mx=(Math.min(...xs)+Math.max(...xs))/2+0.5, mz=(Math.min(...ys)+Math.max(...ys))/2+0.5, cx0=d.cells[0][0], cy0=d.cells[0][1];
      [[-1,0],[1,0],[0,-1],[0,1]].filter(([a,b])=>floorC(cx0+a,cy0+b)&&!d.cells.some(q=>q[0]===cx0+a&&q[1]===cy0+b)).forEach(([a,b])=>{ const far=d.ch==='L'&&!homeSide.has((cx0+a)+','+(cy0+b))&&d.cells.every(([qx,qy])=>!homeSide.has((qx+a)+','+(qy+b)))&&d.cells.some(([qx,qy])=>homeSide.has((qx-a)+','+(qy-b)));   /* only when the key's side is the way in */
        if(far){ spot(mx+a*0.95,mz+b*0.95,'Unbar','A barred door',()=>{ const S0=s(); if(isOpen(k)) return; S0.doors[n+':'+k]=true; GAME.save(); if(typeof SFX!=='undefined') SFX.play('door',true); UI.toast('🚪 From this side the door is only barred — you lift the bar, and it swings open.',2400); },1.0); return; }
        spot(mx+a*0.95,mz+b*0.95,'Unlock',d.ch==='G'?'The great door':'A locked door',()=>{ const S0=s(); if(isOpen(k)) return;
        if(d.ch==='G'){ if(!S0.bosskey){ ENGINE.speak('The great door',['Dark oak bound in gold, a crook and a cross worked into it. The lock is the size of your palm.','It wants the great key — and the great key is somewhere below.']); return; } S0.bosskey=false; }
        else { if(!(S0.keys>0)){ ENGINE.speak('A locked door',['Iron-bound oak, and a lock as big as your hand.','You need a small key. Somewhere in the catacombs there is one for it.']); return; } S0.keys--; }
        S0.doors[n+':'+k]=true; GAME.save(); ENGINE.hud(); if(typeof SFX!=='undefined') SFX.play('door',true); UI.toast(d.ch==='G'?'🔑 The great key turns. The great door grinds up — and beyond it, light on a stair.':'🗝 The key turns, and the door grinds up into the lintel.',2200); },1.0); }); }
    /* V174: THE SEALED VAULT — no key opens it, only the relic the general gives at his tomb: anoint the knights' seal with
       Samuel's oil (Shadowmere), sound Michael's trumpet at it (Hellgate) */
    for(const k in dyn.doors){ const d=dyn.doors[k], g=D.gates&&D.gates[d.ch]; if(!g||g.when!=='relic') continue; const xs=d.cells.map(q=>q[0]), ys=d.cells.map(q=>q[1]), mx=(Math.min(...xs)+Math.max(...xs))/2+0.5, mz=(Math.min(...ys)+Math.max(...ys))/2+0.5, cx0=d.cells[0][0], cy0=d.cells[0][1], who=CF.tool.seal||'A sealed gate';
      [[-1,0],[1,0],[0,-1],[0,1]].filter(([a,b])=>floorC(cx0+a,cy0+b)&&!d.cells.some(q=>q[0]===cx0+a&&q[1]===cy0+b)).forEach(([a,b])=>{
        const sp={x:mx+a*0.95,z:mz+b*0.95,r:1.15,label:'Look',who,hide:()=>!!s().gates[n+':'+d.ch]||clean(),action:()=>{ if(s().gates[n+':'+d.ch]) return;
          if(!tool()){ ENGINE.speak(who,CF.tool.sealLook||['It will not open — not to a key, not to anything you carry.']); return; }
          const P=ENGINE.P; P.face=Math.atan2(mx-P.x,mz-P.z); ENGINE.hold(1.4,CF.tool.relic==='trumpet'?undefined:'kneel'); if(ENGINE.K.act&&CF.tool.relic==='trumpet') ENGINE.K.act('agree',1.0,{w:0.5});
          if(typeof AUDIO2D!=='undefined'&&AUDIO2D.tone){ if(CF.tool.relic==='trumpet'){ AUDIO2D.tone(null,{type:'sawtooth',f0:392,f1:394,dur:1.6,gain:0.1,attack:0.06,filter:'lowpass',fc:1800,fc1:2600,q:2}); AUDIO2D.tone(null,{type:'square',f0:784,f1:786,dur:1.4,gain:0.03,attack:0.1,filter:'lowpass',fc:2400,q:1,delay:0.05}); }
            else [659,880,1046].forEach((f,i)=>AUDIO2D.tone(null,{f0:f,f1:f,dur:1.6,type:'sine',gain:0.07,delay:i*0.12,decay:1.4})); }
          for(let i=0;i<16;i++){ const m=new THREE.Sprite(glowMat()); m.material=glowMat().clone(); m.material.color.setHex(CF.tool.relic==='trumpet'?0xfff0b0:0xd8e870); m.scale.setScalar(0.25+Math.random()*0.25); m.position.set(mx+(Math.random()-0.5)*0.8,0.4+Math.random()*1.8,mz+(Math.random()-0.5)*0.8); room.add(m); let life=1.4+Math.random()*0.6; const vy=0.5+Math.random()*0.6;
            an.push(function fx(t2,dt){ dt=dt||0.016; life-=dt; m.position.y+=vy*dt; m.material.opacity=Math.max(0,Math.min(1,life)); if(life<=0){ room.remove(m); an.splice(an.indexOf(fx),1); } }); }
          setTimeout(()=>openGate(d.ch,g.msg),900); }};
        lv.spots.push(sp); an.push(()=>{ sp.label=tool()?(CF.tool.verb||'Open'):'Look'; }); }); }
    // ── V156: ladders — Ⓐ Climb at the foot, Ⓐ Climb down at the top; the knight goes up rung over rung ──
    (dyn.ladders||[]).forEach(L=>{ const bx=L.x+0.5+L.a*0.2, bz=L.y+0.5+L.b*0.2, tx=L.x+0.5+L.a*1.0, tz=L.y+0.5+L.b*1.0, face=Math.atan2(L.a,L.b), dur=L.rope?1.1+L.h*0.42:L.ivy?0.6+L.h*0.45:0.45+L.h*0.32;
      const B0=L.base||0; const go=(up)=>{ if(climb||ENGINE.holding) return; const P=ENGINE.P; if(ENGINE.K.sheathe) ENGINE.K.sheathe(); P.x=bx; P.z=bz; P.face=face; climb={y:up?B0:B0+L.h,y0:up?B0:B0+L.h,y1:up?B0+L.h:B0,u:0,dur,up,tx,tz,bx:L.x+0.5-L.a*0.3,bz:L.y+0.5-L.b*0.3}; ENGINE.hold(dur+0.05,'climb'); if(typeof SFX!=='undefined') SFX.play('stairStep'); };
      if(L.rope){   /* V167: the rope let down — cast it over the pulley, and it lifts you; your hands do nothing */
        const has=()=>tool()||hasRope(), roped=()=>clean()||!!s().roped[n+':'+L.k];
        const sp={x:L.x+0.5,z:L.y+0.5,r:1.15,label:'Look',who:'A pulley high over the ice',hide:()=>ENGINE.P.y>B0+0.6||!!climb,action:()=>{
          if(!has()){ ENGINE.speak('A pulley high over the ice',['An iron pulley on a bracket, far up over the lip of the ledge. The face below it is sheer ice — there is no climbing it.','The ice is scored with marks, low down: fingernails, and the toes of boots. Someone tried, over and over.','(A rope cast over that pulley might lift you — if you had one.)']); return; }
          const first=!roped(); s().roped[n+':'+L.k]=true; GAME.save(); L.rg.visible=true; if(first&&typeof SFX!=='undefined') SFX.play('swing','light');
          if(first&&!s().ropeTip){ s().ropeTip=true; ENGINE.speak('Lydia’s Rope',['You cast the end up — it flies true, over the pulley, and drops back to your hand. You tie it round you.','You cannot climb this. The ice is too slick and too high. You set your feet, and wait —','— and the rope draws taut, and lifts you, hand over hand, by no strength of yours.'],null,()=>go(true)); return; }
          go(true); }};
        lv.spots.push(sp); an.push(()=>{ sp.label=has()?(roped()?'Rope up':'Cast rope'):'Look'; L.rg.visible=roped(); });
        lv.spots.push({x:tx,z:tz,r:0.95,label:'Rope down',who:'The rope',action:()=>go(false),hide:()=>ENGINE.P.y<B0+L.h-0.6||!!climb||!roped()}); return; }
      lv.spots.push({x:L.x+0.5,z:L.y+0.5,r:1.0,label:'Climb',who:L.ivy?'The ivy':'A ladder',action:()=>go(true),hide:()=>ENGINE.P.y>B0+0.6||!!climb});
      lv.spots.push({x:tx,z:tz,r:0.95,label:'Climb down',who:L.ivy?'The ivy':'The ladder',action:()=>{ if(inWater(L.x,L.y)&&deep()){ UI.toast('🌊 The water is deep below the ladder — the tide is in.',1600); return; } go(false); },hide:()=>ENGINE.P.y<B0+L.h-0.6||!!climb}); });
    an.push((t2,dt)=>{ if(!climb) return; dt=dt||0.016; climb.u=Math.min(1,climb.u+dt/climb.dur); const e=climb.u; climb.y=climb.y0+(climb.y1-climb.y0)*e; const P=ENGINE.P;
      if(climb.u>=1){ const c0=climb; climb=null; if(c0.up){ P.x=c0.tx; P.z=c0.tz; } else { P.x=c0.bx; P.z=c0.bz; } P.y=c0.y1; } });
    // ── V172: THE STORM — a storm-column throws lightning straight across until something stops it. Step into it and it throws you
    //  back. With Ruth's shield raised (hold Guard) it breaks on the shield and does not touch you — and it goes the way the shield
    //  faces: turn it to a copper rod and the rod takes the charge (three rods turn the vault's lock) ──
    const shieldOn=()=>t===7?!!s().shield:hasShield();
    const DV={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]}, stormCells=new Map();
    const stormBlock=(x,y)=>{ const c=at(x,y); if(c===undefined||c==='#'||hAt(x,y)>1) return true; if(c==='L'||c==='G'||/[1-9]/.test(c)){ const dk2=doorKey(x,y); return !(isOpen(dk2)&&dyn.doors[dk2].u>0.85); } if(c==='a') return !driftGone(x,y); if(c==='i') return !idolGone(x+','+y); return SOLID.has(c)&&c!=='B'; };
    const stormPath=(sk)=>{ const [sx,sy]=sk.split(',').map(Number), [dx,dy]=DV[D.storms[sk]], out=[]; let x=sx, y=sy; for(let i=0;i<40;i++){ x+=dx; y+=dy; if(stormBlock(x,y)) break; out.push([x,y]); } return out; };
    const boltM=new THREE.LineBasicMaterial({color:0xdaf2ff,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false}), boltM2=new THREE.LineBasicMaterial({color:0x6ab8ff,transparent:true,opacity:0.6,blending:THREE.AdditiveBlending,depthWrite:false});
    const boltG=group(0,0,0,room), jag=(ax,az,bx,bz,y)=>{ const L=Math.hypot(bx-ax,bz-az), n=Math.max(2,Math.round(L*3)), pts=[]; for(let i=0;i<=n;i++){ const u=i/n, j=i===0||i===n?0:0.13; pts.push(new THREE.Vector3(ax+(bx-ax)*u+(Math.random()-0.5)*j,y+(Math.random()-0.5)*j*1.6,az+(bz-az)*u+(Math.random()-0.5)*j)); } return pts; };
    let boltT=0, lastSafe=null, zapT=0, zapTold=false, refl=null, reflT=0;
    const rodsGate=()=>{ for(const ch in D.gates){ const g=D.gates[ch]; if(g.when!=='rods'||s().gates[n+':'+ch]) continue; if(Object.keys(dyn.rods||{}).every(k=>clean()||s().rods[n+':'+k])) openGate(ch,g.msg); } };
    if(D.storms) an.push((t2,dt)=>{ dt=dt||0.016; const quiet=clean(); stormCells.clear(); const paths={}; if(!quiet) for(const sk in D.storms){ paths[sk]=stormPath(sk); paths[sk].forEach(([x,y])=>stormCells.set(x+','+y,sk)); }
      for(const k in (dyn.storms||{})){ const S2=dyn.storms[k]; S2.gl.material.opacity=quiet?0.15:0.55+Math.random()*0.45; S2.L.intensity=quiet?0:0.5+Math.random()*0.8; }
      for(const k in (dyn.rods||{})){ const R2=dyn.rods[k], on=quiet||!!s().rods[n+':'+k]; R2.gl.material.opacity=on?0.5+Math.sin(t2*6)*0.15:(R2.t>0?R2.t*0.8:0); R2.cu.emissive.setHex(on?0x2a5a8a:0x1a0c04); }
      const P=ENGINE.P, px=Math.floor(P.x), pz=Math.floor(P.z), inBolt=!quiet&&stormCells.has(px+','+pz)&&P.y<1.2, guarded=inBolt&&shieldOn()&&COMBAT.pl.blocking;
      // the bolts themselves: redrawn jagged every few frames
      boltT-=dt; if(boltT<=0){ boltT=0.07; while(boltG.children.length){ const m=boltG.children.pop(); m.geometry.dispose(); }
        for(const sk in paths){ const p0=paths[sk]; if(!p0.length) continue; const [sx,sy]=sk.split(',').map(Number), [dx,dy]=DV[D.storms[sk]]; let ex=p0[p0.length-1][0]+0.5+dx*0.5, ez=p0[p0.length-1][1]+0.5+dy*0.5;
          if(guarded&&stormCells.get(px+','+pz)===sk){ ex=P.x; ez=P.z; }   /* broken on your shield */
          [boltM,boltM2].forEach(m=>boltG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(jag(sx+0.5,sy+0.5,ex,ez,1.85-0.5*(m===boltM2?0:0.3))),m))); }
        if(refl) [boltM,boltM2].forEach(m=>boltG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(jag(P.x,P.z,refl.x,refl.z,1.2)),m))); }
      boltM.opacity=0.7+Math.random()*0.3;
      if(!inBolt){ lastSafe={x:P.x,z:P.z}; refl=null; reflT=0; return; }
      if(guarded){ // turned on the shield: send it the way the shield faces
        const f=P.face, dx=Math.abs(Math.sin(f))>Math.abs(Math.cos(f))?Math.sign(Math.sin(f)):0, dz=dx?0:Math.sign(Math.cos(f)); let x=px, y=pz, hit=null, ex=P.x, ez=P.z;
        for(let i=0;i<14;i++){ x+=dx; y+=dz; const c=at(x,y); if(c==='x'){ hit=x+','+y; ex=x+0.5; ez=y+0.5; break; } if(stormBlock(x,y)){ ex=x+0.5-dx*0.5; ez=y+0.5-dz*0.5; break; } ex=x+0.5; ez=y+0.5; }
        refl={x:ex,z:ez}; if(typeof SFX!=='undefined'&&Math.random()<0.08) SFX.play('block');
        if(hit&&!s().rods[n+':'+hit]){ const R2=dyn.rods[hit]; R2.t=Math.min(1,R2.t+dt/0.6); if(R2.t>=1){ s().rods[n+':'+hit]=true; GAME.save(); if(typeof SFX!=='undefined') SFX.play('levelUp'); const left=Object.keys(dyn.rods).filter(q=>!s().rods[n+':'+q]).length; UI.toast(left?`⚡ The rod takes the bolt and rings like a bell — and holds the charge. ${left} still dark.`:'⚡ The rod takes the bolt and rings like a bell — the last of them.',2400); rodsGate(); } }
        if(!s().shieldTip){ s().shieldTip=true; UI.toast('🛡️ The lightning breaks on Ruth’s shield — and goes the way you turn it. Turn it to a copper rod.',3000); }
        return; }
      refl=null; zapT-=dt; if(zapT>0) return; zapT=0.6; const S0=GAME.S, dmg=Math.max(1,Math.round(S0.maxHp*0.08)); S0.hp=Math.max(1,S0.hp-dmg); ENGINE.hud(); if(COMBAT.pop) COMBAT.pop(P.x,1.6,P.z,String(dmg),'#9ad8ff'); if(typeof SFX!=='undefined') SFX.play('bossStrike');
      if(lastSafe){ P.x=lastSafe.x; P.z=lastSafe.z; } ENGINE.hold(0.35);
      if(!zapTold){ zapTold=true; UI.toast(shieldOn()?'⚡ The lightning throws you back! Raise Ruth’s shield — hold Guard — and walk into it.':'⚡ The lightning throws you back! Nothing crosses a storm-column’s bolt — not without a shield made for it.',3000); } });
    for(const k in (dyn.rods||{})){ const [x,y]=k.split(',').map(Number); lv.spots.push({x:x+0.5,z:y+0.5,r:1.2,label:'Look',who:'A copper rod',action:()=>ENGINE.speak('A copper rod',s().rods[n+':'+k]||clean()?['It hums, and the coils on it shine. It holds its charge.']:['A rod of copper, coiled, on a slate foot. A cable runs from it into the wall — toward the vault.','It wants the lightning. You could not carry a bolt to it in your hands.'])}); }
    for(const k in (dyn.storms||{})){ const [x,y]=k.split(',').map(Number); lv.spots.push({x:x+0.5,z:y+0.5,r:1.3,label:'Look',who:'A storm-column',action:()=>ENGINE.speak('A storm-column',clean()?['Quiet now. The copper crown is cold.']:['A column of slate with a crown of copper prongs, and lightning crawling between them — and leaping out, straight as a rule, across the room.','It has not stopped in fifteen years.'])}); }
    // ── V171: EMBER FLOORS — the fire still in the floor breathes: it flares and dies down, row by row in turn. On a flare it burns.
    //  THE HORN — Gideon's ram's horn: Ⓐ Blow at a drift of ash and the breath scatters it; at a wind-vane and it turns ──
    const heat=(y,t2)=>{ const ph=D.embers&&D.embers[y]!==undefined?D.embers[y]:0; return Math.max(0,Math.sin(t2*1.6+ph)); }, hotNow=(y,t2)=>!clean()&&heat(y,t2)>0.3;
    let burnT=0, burnTold=false;
    an.push((t2,dt)=>{ dt=dt||0.016; for(const yk in EMBERS){ if(yk==='beam'){ EMBERS[yk].opacity=0.18+0.06*Math.sin(t2*2); continue; } const h=clean()?0:heat(yk==='all'?0:+yk,t2); EMBERS[yk].opacity=0.15+0.85*h; EMBERS[yk].color.setRGB(1,0.35+0.35*h,0.08); }
      const P=ENGINE.P, x=Math.floor(P.x), y=Math.floor(P.z); if(at(x,y)!=='h'||ENGINE.airborne||P.y>0.5||!hotNow(y,t2)){ burnT=0; return; }
      burnT-=dt; if(burnT>0) return; burnT=0.45; const S0=GAME.S, dmg=Math.max(1,Math.round(S0.maxHp*0.04)); S0.hp=Math.max(1,S0.hp-dmg); ENGINE.hud(); if(typeof COMBAT!=='undefined'&&COMBAT.pop) COMBAT.pop(P.x,1.6,P.z,String(dmg),'#ff8a3a'); if(typeof SFX!=='undefined') SFX.play('hit',false);
      if(!burnTold&&!s().emberTip){ burnTold=true; s().emberTip=true; UI.toast('🔥 The floor flares under you! Watch it breathe — cross when it dies down.',2600); } });
    const hornOn=()=>t===6?!!s().horn:hasHorn();
    const driftK=(x,y)=>{ let bx=x,by=y; while(at(bx-1,by)==='a') bx--; while(at(bx,by-1)==='a') by--; return bx+','+by; };
    const driftGone=(x,y)=>clean()||!!s().blown[n+':'+driftK(x,y)];
    const showDrifts=()=>{ for(const k in (dyn.drifts||{})){ const [x,y]=k.split(',').map(Number); dyn.drifts[k].g.visible=!driftGone(x,y); } for(const k in (dyn.vanes||{})) dyn.vanes[k].on=clean()||!!s().vanes[n+':'+k]; };
    const vanesGate=()=>{ for(const ch in D.gates){ const g=D.gates[ch]; if(g.when!=='vanes'||s().gates[n+':'+ch]) continue; if(Object.keys(dyn.vanes||{}).every(k=>dyn.vanes[k].on)) openGate(ch,g.msg); } };
    an.push((t2,dt)=>{ dt=dt||0.016; for(const k in (dyn.vanes||{})){ const V=dyn.vanes[k]; V.spin+=((V.on?5:0)-V.spin)*Math.min(1,dt*1.5); V.hub.rotation.z-=V.spin*dt; } });
    function hornBlast(tx,tz,then){ const P=ENGINE.P; P.face=Math.atan2(tx-P.x,tz-P.z); ENGINE.hold(1.1); if(ENGINE.K.act) ENGINE.K.act('agree',1.0,{w:0.5});
      if(typeof AUDIO2D!=='undefined'&&AUDIO2D.tone){ AUDIO2D.tone(null,{type:'sawtooth',f0:146,f1:150,dur:1.1,gain:0.12,attack:0.12,filter:'lowpass',fc:900,fc1:1400,q:2}); AUDIO2D.tone(null,{type:'sawtooth',f0:220,f1:224,dur:0.9,gain:0.07,attack:0.15,filter:'lowpass',fc:1200,q:2,delay:0.05}); AUDIO2D.noise(null,{dur:1.3,fc:700,fc1:2600,q:0.5,gain:0.09,decay:0.9,delay:0.3}); }
      const wm=new THREE.MeshBasicMaterial({color:0xf0f4ff,transparent:true,opacity:0.6,depthWrite:false,blending:THREE.AdditiveBlending});
      for(let i=0;i<26;i++){ const m=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.02,0.02),wm.clone()); const a0=(Math.random()-0.5)*0.5, y0=0.5+Math.random()*1.4; room.add(m); let u=-i*0.03; const d=Math.hypot(tx-P.x,tz-P.z)||1, ang=Math.atan2(tx-P.x,tz-P.z)+a0, sx=P.x, sz=P.z;
        an.push(function wf(t3,d3){ u+=(d3||0.016)/0.8; if(u<0){ m.visible=false; return; } m.visible=true; const dd=u*(d+1.5); m.position.set(sx+Math.sin(ang)*dd,y0+Math.sin(u*6+i)*0.15,sz+Math.cos(ang)*dd); m.rotation.y=ang+Math.PI/2; m.material.opacity=0.6*Math.max(0,1-u); if(u>=1){ room.remove(m); an.splice(an.indexOf(wf),1); } }); }
      setTimeout(then,650); }
    const ashBurst=(x,z)=>{ for(let i=0;i<30;i++){ const m=new THREE.Sprite(glowMat()); m.material=glowMat().clone(); m.material.color.setHex(0x8a8278); m.material.blending=THREE.NormalBlending; const sc=0.4+Math.random()*0.6; m.scale.set(sc,sc,1); m.position.set(x+(Math.random()-0.5),0.3+Math.random()*1.8,z+(Math.random()-0.5)); room.add(m); const v=new THREE.Vector3((Math.random()-0.2)*2.5,0.6+Math.random(),(Math.random()-0.5)*2.5); let life=1.4+Math.random();
      an.push(function fx(t2,dt){ dt=dt||0.016; life-=dt; m.position.addScaledVector(v,dt); m.material.opacity=Math.max(0,Math.min(0.7,life*0.5)); if(life<=0){ room.remove(m); an.splice(an.indexOf(fx),1); } }); } };
    { const seenD=new Set(); for(const k in (dyn.drifts||{})){ const [x,y]=k.split(',').map(Number), dk2=driftK(x,y); if(seenD.has(dk2)) continue; seenD.add(dk2); const cells=Object.keys(dyn.drifts).filter(q=>{ const [a,b]=q.split(',').map(Number); return driftK(a,b)===dk2; }), mx=cells.reduce((a,q)=>a+(+q.split(',')[0]),0)/cells.length+0.5, mz=cells.reduce((a,q)=>a+(+q.split(',')[1]),0)/cells.length+0.5;
        const sp={x:mx,z:mz,r:3.2,far:true,label:'Look',who:'A drift of ash',hide:()=>driftGone(x,y),action:()=>{
          if(!hornOn()){ ENGINE.speak('A drift of ash',['Ash, banked from the floor to the roof, with burnt timbers in it — the whole way choked. It is fine as flour and it shifts under your hand, but there is a hill of it.','You could dig for a week. A strong wind would have it gone in a moment — but no wind comes down here.']); return; }
          hornBlast(mx,mz,()=>{ s().blown[n+':'+dk2]=true; GAME.save(); ashBurst(mx,mz); showDrifts(); UI.toast('📯 The breath goes out of the horn — and the ash goes up and away like smoke, and the way is open.',2400); }); }};
        lv.spots.push(sp); an.push(()=>{ sp.label=hornOn()?'Blow':'Look'; }); } }
    for(const k in (dyn.vanes||{})){ const [x,y]=k.split(',').map(Number), V=dyn.vanes[k];
      const sp={x:x+0.5,z:y+0.5,r:3.6,far:true,label:'Look',who:'A wind-vane',hide:()=>V.on,action:()=>{
        if(!hornOn()){ ENGINE.speak('A wind-vane',['A vane on a post, four canvas sails on a hub, set under a shaft that goes up through the rock. It has not turned in a long time — the sails are grey with soot.','You give one sail a shove. It creaks round a quarter-turn and stops. It wants wind, and there is none.']); return; }
        hornBlast(x+0.5,y+0.5,()=>{ s().vanes[n+':'+k]=true; GAME.save(); V.on=true; const left=Object.keys(dyn.vanes).filter(q=>!dyn.vanes[q].on).length; UI.toast(left?`🌬 The sails fill and the vane begins to turn — and keeps turning. ${left} still standing.`:'🌬 The sails fill and the vane begins to turn — the last of them.',2400); vanesGate(); }); }};
      lv.spots.push(sp); an.push(()=>{ sp.label=hornOn()?'Blow':'Look'; }); }
    // ── V167: SHEET ICE — step onto it and you slide the way you stepped, until something stops you (or you slide off onto
    //  dry stone). Your feet do nothing on it: plan the route from the rocks ──
    let slideS=null, lastMv={x:0,z:0}, prevP=null, prevIce=false;
    { const baseMove=lv.canMove; lv.canMove=(fx,fz,tx,tz)=>slideS?false:baseMove(fx,fz,tx,tz);
      const passTo=(x,y,nx,ny)=>baseMove(x+0.5,y+0.5,nx+0.5,ny+0.5)&&ok(nx,ny);
      an.push((t2,dt)=>{ dt=dt||0.016; const P=ENGINE.P; if(prevP){ const vx=P.x-prevP.x, vz=P.z-prevP.z; if(Math.hypot(vx,vz)>0.003) lastMv={x:vx,z:vz}; } prevP={x:P.x,z:P.z};
        const cx=Math.floor(P.x), cz=Math.floor(P.z), onIce=at(cx,cz)==='_', entered=onIce&&!prevIce; prevIce=onIce;
        if(climb||ENGINE.airborne){ slideS=null; return; }
        if(!slideS){ if(!onIce||(ENGINE.holding&&!entered)) return; const mi=ENGINE.moveInput(); let vx=mi.x, vz=mi.z; if(Math.hypot(vx,vz)<0.3){ if(!entered) return; vx=lastMv.x; vz=lastMv.z; } if(Math.hypot(vx,vz)<1e-5) return;
          const dx=Math.abs(vx)>Math.abs(vz)?Math.sign(vx):0, dz=dx?0:Math.sign(vz); const along=dx?(P.x-cx-0.5)*dx:(P.z-cz-0.5)*dz;
          if(along>=-0.05&&!passTo(cx,cz,cx+dx,cz+dz)) return;
          slideS={dx,dz}; if(dx) P.z=cz+0.5; else P.x=cx+0.5; P.face=Math.atan2(dx,dz); if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.5,fc:3200,fc1:1800,q:0.7,gain:0.06,decay:1.0});
          if(!s().iceTip){ s().iceTip=true; UI.toast('🧊 Sheet ice — you slide until something stops you. Your feet do nothing on it.',2800); } }
        if(ENGINE.holding&&ENGINE.K.mode==='talk') return;
        const S2=slideS, st2=7.2*dt, mx=cx+0.5, mz=cz+0.5, along=S2.dx?(P.x-mx)*S2.dx:(P.z-mz)*S2.dz;
        if(!onIce&&along>=0){ P.x=mx; P.z=mz; slideS=null; return; }
        if(along+st2>=0&&!passTo(cx,cz,cx+S2.dx,cz+S2.dz)){ P.x=mx; P.z=mz; slideS=null; if(typeof SFX!=='undefined') SFX.play('step'); return; }
        P.x+=S2.dx*st2; P.z+=S2.dz*st2; P.face=Math.atan2(S2.dx,S2.dz); ENGINE.hold(0.06); }); }
    // ── V156: the open shafts: step in, and you drop to the level below ──
    let dropping=false, shaftTold=false;
    an.push(()=>{ if(!D.shafts||dropping||ENGINE.busy||climb) return; const P=ENGINE.P, x=Math.floor(P.x), y=Math.floor(P.z), k=x+','+y;
      if(!shaftTold) for(const sk in D.shafts){ const [qx,qy]=sk.split(',').map(Number); if(Math.hypot(P.x-qx-0.5,P.z-qy-0.5)<2.0&&Math.abs(P.y-hAt(qx,qy)-(RZ.find(r=>inR(r.r,qx,qy))||{h:0}).h)<0.6){ shaftTold=true; if(!s().shaftTip){ s().shaftTip=true; UI.toast(CF.motif==='sun'?'⏳ A sand-chute — the sand pours away into the dark below. Step in to slide down.':'🕳 An open shaft — the old way down into the workings. Step in to drop.',2600); } } }
      const S1=D.shafts[k]; if(!S1||at(x,y)!=='V') return; dropping=true; ENGINE.hold(0.8); if(typeof SFX!=='undefined') SFX.play('swing','heavy'); UI.toast(CF.motif==='sun'?'⏳ The sand takes your feet — down you go —':'🕳 You drop into the dark —',1200);
      setTimeout(()=>{ ENGINE.go('cata'+t+':'+S1.to,{x:S1.at[0]+0.5,z:S1.at[1]+0.5,face:Math.PI,yaw:0}); setTimeout(()=>{ const S0=GAME.S; S0.hp=Math.max(1,S0.hp-Math.round(S0.maxHp*0.04)); ENGINE.hud(); if(typeof SFX!=='undefined') SFX.play('bossStrike'); dropping=false; UI.toast(CF.motif==='sun'?'…and shoot out in a rush of sand, a level down.':'…and land hard on the spoil heap, a level down.',2200); },450); },650); });
    // ── V158: the tide: the water rises and falls over a few seconds, the crates riding it ──
    let water=null; if(WZ){ const [x0,y0,x1,y1]=WZ.r; const wm=new THREE.MeshPhongMaterial({color:0x1e5a6a,transparent:true,opacity:0.72,shininess:90,specular:0x9ad8e8,depthWrite:false});
      water=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0+1,y1-y0+1,8,8),wm); water.rotation.x=-Math.PI/2; water.position.set((x0+x1+1)/2,0,(y0+y1+1)/2); room.add(water);
      tideY=tideWant(); const wl2=new THREE.PointLight(0x5ac8d8,0.5,14,1.4); wl2.position.set((x0+x1+1)/2,1,(y0+y1+1)/2); scene.add(wl2);
      an.push((t2,dt)=>{ dt=dt||0.016; const want=tideWant(); if(Math.abs(want-tideY)>0.001) tideY+=Math.sign(want-tideY)*Math.min(Math.abs(want-tideY),dt*0.75);
        water.position.y=Math.max(0.03,tideY-0.02)+Math.sin(t2*1.3)*0.015; water.material.opacity=tideY>0.2?0.72:0.35; wl2.position.y=tideY+0.6; (dyn.crates||[]).forEach((g,i)=>{ g.position.y=tideY+Math.sin(t2*1.6+i*0.7)*(tideY>0.3?0.03:0); g.rotation.z=tideY>0.3?Math.sin(t2*1.1+i)*0.02:0; }); }); }
    // the bell-posts: ring the Tide Bell there, and the tide turns
    (dyn.bells||[]).forEach(bp=>{ const [x,y]=bp.k.split(',').map(Number);
      lv.spots.push({x:x+0.5,z:y+0.5,r:1.3,label:bellOn()?'Ring':'Look',who:'A bell-post',action:()=>{ if(!bellOn()){ ENGINE.speak('A bell-post',['A post over the water with an iron bracket at the top. The bell that hung from it is gone.','“They say the General rang a bell here once, to call the tide.”']); return; }
        if(clean()){ UI.toast('The water lies still and low, and stays so.',1400); return; }
        const S0=s(); S0.tide=S0.tide||{}; S0.tide[n]=tideSt()==='hi'?'lo':'hi'; GAME.save(); bp.bl.visible=true; let u=0; an.push(function ring(t2,dt){ u+=(dt||0.016); bp.bl.rotation.z=Math.sin(u*14)*0.5*Math.max(0,1-u/1.6); if(u>1.6){ bp.bl.visible=false; an.splice(an.indexOf(ring),1); } });
        if(typeof AUDIO2D!=='undefined'&&AUDIO2D.tone){ [523,784,659].forEach((f,i)=>AUDIO2D.tone(null,{f0:f,f1:f*0.99,dur:1.8,type:'sine',gain:0.1,delay:i*0.09,decay:1.6})); }
        UI.toast(S0.tide[n]==='lo'?'🔔 The note rolls out over the water — and the tide answers. It is going out.':'🔔 The note rolls out over the water — and the tide answers. It is coming in; the crates rise with it.',2600); },
        hide:()=>false}); });
    // ── V166: THE SUN AND THE MIRRORS (Dusthaven) — noon light comes down a shaft into a bronze bowl and is thrown level
    //  across the hall; a mirror on a stand turns it a quarter-turn ('/' or '\'); Ⓐ Turn swings it to the other slant. The
    //  light lights a sun-disc (a gate opens) and breaks the gilded images it falls on. An empty bracket lets the light by —
    //  set the Sun Mirror in it (one at a time; it comes away with you when you leave) and it turns the light like the rest ──
    const mirrorOn=()=>t===4?!!s().mirror:hasMirror();
    let placed=null;   /* {k,o}: where the Sun Mirror hangs this visit */
    const mState=k=>{ const M0=dyn.mirrors&&dyn.mirrors[k]; if(!M0) return null; if(M0.empty) return placed&&placed.k===k?placed.o:null; const sv=s().mirrors[n+':'+k]; return sv!==undefined?sv:((D.mirrors||{})[k]||0); };
    const idolGone=k=>clean()||!!s().idols[n+':'+k];
    const BY=1.16, DIRV={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
    const beamGrp=group(0,0,0,room); let beamKey='', beamT=0, beamHits={idols:[],discs:[]};
    const coreM=new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:0.95,depthWrite:false,blending:THREE.AdditiveBlending}), haloM=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0.22,depthWrite:false,blending:THREE.AdditiveBlending});
    function trace(){ const segs=[], hits={idols:[],discs:[],mirrors:[]}; for(const sk in (D.suns||{})){ const [sx,sy]=sk.split(',').map(Number); let [dx,dy]=DIRV[D.suns[sk]]; let x=sx, y=sy, ax=sx+0.5, az=sy+0.5; const vis=new Set();
        for(let i=0;i<220;i++){ x+=dx; y+=dy; const c=at(x,y), kk=x+','+y, vk=kk+':'+dx+','+dy; if(vis.has(vk)) break; vis.add(vk);
          const end=(fx,fz)=>{ segs.push([ax,az,fx,fz]); };
          if(c===undefined||c==='#'||(c==='W'&&!smashed(kk))||hAt(x,y)>1){ end(x+0.5-dx*0.5,y+0.5-dy*0.5); break; }
          if(c==='L'||c==='G'||/[1-9]/.test(c)){ const dk2=doorKey(x,y); if(!(isOpen(dk2)&&dyn.doors[dk2].u>0.85)){ end(x+0.5-dx*0.5,y+0.5-dy*0.5); break; } continue; }
          if(c==='M'||c==='e'){ const o=mState(kk); if(o===null) continue; end(x+0.5,y+0.5); hits.mirrors.push(kk); ax=x+0.5; az=y+0.5; if(o===0){ const t0=dx; dx=-dy; dy=-t0; } else { const t0=dx; dx=dy; dy=t0; } continue; }
          if(c==='W') continue;   /* V174: a broken pier lets the light through */
          if(c==='a'){ if(driftGone(x,y)) continue; end(x+0.5-dx*0.5,y+0.5-dy*0.5); break; }
          if(c==='i'){ if(idolGone(kk)) continue; end(x+0.5-dx*0.28,y+0.5-dy*0.28); hits.idols.push(kk); break; }
          if(c==='o'){ end(x+0.5-dx*0.2,y+0.5-dy*0.2); hits.discs.push(kk); break; }
          if(SOLID.has(c)&&c!=='B'){ end(x+0.5-dx*0.5,y+0.5-dy*0.5); break; }
          if(blockAt(x,y)){ end(x+0.5-dx*0.5,y+0.5-dy*0.5); break; } } }
      return {segs,hits}; }
    lv._trace=()=>trace();
    function drawBeams(segs){ while(beamGrp.children.length){ const m=beamGrp.children.pop(); m.geometry.dispose(); }
      segs.forEach(([x0,z0,x1,z1])=>{ const L=Math.hypot(x1-x0,z1-z0); if(L<0.01) return; const a=Math.atan2(x1-x0,z1-z0);
        [[0.05,coreM],[0.2,haloM]].forEach(([w,m])=>{ const b=new THREE.Mesh(new THREE.BoxGeometry(w,w,L),m); b.position.set((x0+x1)/2,BY,(z0+z1)/2); b.rotation.y=a; beamGrp.add(b); }); }); }
    const crumbleIdol=k=>{ const I=dyn.idols[k]; if(!I||I.t>0||idolGone(k)) return; I.t=0.001; if(typeof SFX!=='undefined') SFX.play('block'); };
    const idolsGate=()=>{ for(const ch in D.gates){ const g=D.gates[ch]; if(g.when!=='idols'||s().gates[n+':'+ch]) continue; let all=true; for(let y=g.rect[1];y<=g.rect[3];y++) for(let x=g.rect[0];x<=g.rect[2];x++) if(at(x,y)==='i'&&!idolGone(x+','+y)) all=false; if(all) openGate(ch,g.msg); } };
    if(D.suns){ an.push((t2,dt)=>{ dt=dt||0.016; beamT-=dt;
        if(beamT<=0){ beamT=0.12; const T2=trace(), key=JSON.stringify(T2.segs.map(q=>q.map(v=>v.toFixed(2)))); if(key!==beamKey){ beamKey=key; drawBeams(T2.segs); } beamHits=T2.hits;
          beamHits.idols.forEach(crumbleIdol);
          beamHits.discs.forEach(dk3=>{ const Dd=dyn.discs[dk3]; for(const ch in D.gates){ const g=D.gates[ch]; if(g.when==='sun'&&g.disc===dk3&&!s().gates[n+':'+ch]&&Dd.lit>0.6) openGate(ch,g.msg); } }); }
        coreM.opacity=0.85+Math.sin(t2*9)*0.08; haloM.opacity=0.2+Math.sin(t2*5)*0.05;
        for(const k in (dyn.discs||{})){ const Dd=dyn.discs[k], on=beamHits.discs.includes(k)||clean(); Dd.lit=Math.max(0,Math.min(1,Dd.lit+(on?dt*1.6:-dt*2))); Dd.gl.material.opacity=Dd.lit*0.9; Dd.gm.emissive.setRGB(0.16+0.6*Dd.lit,0.1+0.45*Dd.lit,0.02+0.1*Dd.lit); }
        for(const k in (dyn.mirrors||{})){ const M0=dyn.mirrors[k], o=mState(k); M0.disc.visible=M0.back.visible=o!==null; if(o!==null){ const want=o===0?Math.PI/4:3*Math.PI/4; if(M0.ang===null) M0.ang=want; M0.ang+=(want-M0.ang)*Math.min(1,dt*7); M0.yoke.rotation.y=M0.ang; }
          M0.sheen.material.opacity=beamHits.mirrors&&beamHits.mirrors.includes(k)?0.35+Math.sin(t2*8)*0.08:0; }
        for(const k in (dyn.idols||{})){ const I=dyn.idols[k]; if(I.t>0){ I.t+=dt; if(I.t<0.9){ I.fig.position.x=Math.sin(I.t*60)*0.025*I.t; I.fig.rotation.z=Math.sin(I.t*47)*0.02; if(!I.glow){ I.glow=new THREE.PointLight(0xffd890,0,3,2); I.glow.position.y=1.3; I.g.add(I.glow); } I.glow.intensity=I.t*1.6; }
            else { I.t=0; s().idols[n+':'+k]=true; GAME.save(); if(I.glow) I.glow.intensity=0; I.fig.visible=false; I.rub.visible=true; smashFx(I.g.position.x,I.g.position.z); for(let i=0;i<10;i++){ const m=B(0.06,0.06,0.06,0xe8c050,I.g.position.x+(Math.random()-0.5)*0.4,0.6+Math.random()*1.2,I.g.position.z+(Math.random()-0.5)*0.4,room); const v=new THREE.Vector3((Math.random()-0.5)*2,1+Math.random()*2,(Math.random()-0.5)*2); let life=1.4; an.push(function gfx(t3,d3){ d3=d3||0.016; life-=d3; v.y-=6*d3; m.position.addScaledVector(v,d3); m.rotation.x+=d3*6; if(m.position.y<0.04){ m.position.y=0.04; v.set(0,0,0); } if(life<=0){ room.remove(m); an.splice(an.indexOf(gfx),1); } }); }
              const left=Object.keys(dyn.idols).filter(q=>!idolGone(q)).length; if(!s().idolTip){ s().idolTip=true; ENGINE.speak('The image falls',['The light holds on it — and the gilt blisters, and the plaster under it cracks right through, and the whole kindly figure comes down in a heap.','It was hollow. They were all hollow.','“That was the true Light, which lighteth every man that cometh into the world.” — John 1:9']); } else UI.toast(left?`☀ The image cracks and falls — ${left} still standing.`:'☀ The image cracks and falls — the last of them.',2000); idolsGate(); } } } }); }
    for(const k in (dyn.mirrors||{})){ const M0=dyn.mirrors[k], [x,y]=k.split(',').map(Number);
      lv.spots.push({x:x+0.5,z:y+0.5,r:1.25,label:M0.empty?'Look':'Turn',who:M0.empty?'An empty mirror-bracket':'A mirror stand',action:()=>{
        if(M0.empty){ if(placed&&placed.k===k){ placed.o=1-placed.o; } else if(!mirrorOn()){ ENGINE.speak('An empty mirror-bracket',['A bronze stand like the others, its yoke empty. The mirror that hung in it has been prised out — you can see the chisel-marks.','The light goes straight past it now.']); return; }
          else { placed={k,o:(D.brackets||{})[k]||0}; UI.toast(s().setTip?'🪞 You set the Sun Mirror in the bracket.':'🪞 You set the Sun Mirror in the empty bracket — it fits as if it were made for it. Ⓐ Turn it to send the light where you will. (It comes away with you when you go.)',2600); s().setTip=true; } }
        else { const S0=s(); S0.mirrors[n+':'+k]=1-mState(k); GAME.save(); }
        if(typeof SFX!=='undefined') SFX.play('block'); if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.25,fc:700,fc1:300,q:1.2,gain:0.12,decay:1.4}); beamT=0; }});
      }
    an.push(()=>{ lv.spots.forEach(q=>{ if(q.who==='An empty mirror-bracket'){ const k=Math.floor(q.x)+','+Math.floor(q.z); q.label=placed&&placed.k===k?'Turn':mirrorOn()?'Set mirror':'Look'; } }); });
    for(const k in (dyn.idols||{})){ const [x,y]=k.split(',').map(Number); lv.spots.push({x:x+0.5,z:y+0.5,r:1.2,label:'Look',who:'An image of the Teacher',hide:()=>idolGone(k),action:()=>ENGINE.speak('An image of the Teacher',['A kindly man in a robe, gilt over plaster, his lamp held up for the road. The face is gentle and a little sad.','His hands are smooth. There are no wounds in them.','(A blade only chips the gilt. Nothing here would bring it down — but the light might.)'])}); }
    for(const k in (dyn.suns||{})){ const [x,y]=k.split(',').map(Number); lv.spots.push({x:x+0.5,z:y+0.5,r:1.2,label:'Look',who:'A bowl of light',action:()=>ENGINE.speak('A bowl of light',['Noon comes down a crack in the rock overhead, a shaft of it, into a bowl of polished bronze — and the bowl throws it out level, across the dark, as straight as a rule.','Where it goes from here is up to the mirrors.'])}); }
    for(const k in (dyn.discs||{})){ const [x,y]=k.split(',').map(Number); lv.spots.push({x:x+0.5,z:y+0.5,r:1.2,label:'Look',who:'A sun-disc',action:()=>ENGINE.speak('A sun-disc',['A disc of gold set in a stone, rayed like the sun, and dull with dust.','A chain runs from the back of the stone into the wall — toward the bars over the little alcove.'])}); }
    // ── V166: the crumbling stretch of the ledge: step on a flag and it goes a moment later — so keep moving ──
    let crumTold=false;
    if(dyn.crum){ an.push((t2,dt)=>{ dt=dt||0.016; const P=ENGINE.P, px=Math.floor(P.x), pz=Math.floor(P.z), pk=px+','+pz;
      const Q=dyn.crum[pk]; if(Q&&Q.t<0&&!crum.has(pk)&&P.y>hAt(px,pz)-0.4&&!clean()){ Q.t=0; if(!crumTold&&!s().crumTip){ crumTold=true; s().crumTip=true; UI.toast('⚠ The ledge is crumbling under you — keep moving!',2200); } if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.3,fc:500,fc1:200,q:0.8,gain:0.1,decay:1.6}); }
      for(const k in dyn.crum){ const C2=dyn.crum[k]; if(C2.t<0) continue; C2.t+=dt; const [x,y]=k.split(',').map(Number), h=(RZ.find(r=>inR(r.r,x,y))||{h:0}).h;
        if(C2.t<0.5){ C2.g.position.set(x+0.5+Math.sin(C2.t*70)*0.02,h,y+0.5); }
        else { if(!crum.has(k)){ crum.add(k); if(typeof SFX!=='undefined') SFX.play('stairStep'); if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.6,fc:260,fc1:90,q:0.6,gain:0.22,decay:1.2}); } C2.vy+=dt*12; C2.g.position.y-=C2.vy*dt; C2.g.rotation.x+=dt*(x%2?1.4:-1.1); C2.g.rotation.z+=dt*(y%2?0.9:-0.8); if(C2.g.position.y<-1){ C2.g.visible=false; C2.t=-2; } } } }); }
    an.push(()=>{ lv.spots.forEach(q=>{ if(q.who==='A tangle of roots'||q.who==='The heart of the roots'){ const [qx,qy]=[Math.floor(q.x),Math.floor(q.z)]; const R=(D.roots||{})[rootK(qx,qy)]||{}; q.label=lanternOn()&&!R.wither?'Burn':'Look'; } }); (dyn.bells||[]).forEach(bp=>{ const sp=lv.spots.find(q=>q.who==='A bell-post'&&Math.abs(q.x-(+bp.k.split(',')[0]+0.5))<0.01&&Math.abs(q.z-(+bp.k.split(',')[1]+0.5))<0.01); if(sp) sp.label=bellOn()?'Ring':'Look'; }); });
    // the names of the uncounted: read each one; when all are read, the gate of names opens
    const namesRead=()=>Object.keys(s().names||{}).length, namesGate=()=>{ for(const ch in D.gates){ const g=D.gates[ch]; if(g.when==='names'&&!s().gates[n+':'+ch]&&namesRead()>=g.need) openGate(ch,g.msg); } };
    for(const k in (D.names||{})){ const [x,y]=k.split(',').map(Number), NM=D.names[k];
      lv.spots.push({x:x+0.5,z:y+0.5,r:1.15,label:'Read',who:'A name',action:()=>{ markRead(k); const S0=s(), first=!S0.names[n+':'+k]; S0.names[n+':'+k]=true; GAME.save();
        ENGINE.speak(NM[0],NM.slice(1),null,()=>{ if(first){ const total=Object.values(LV[t]).reduce((a,L2)=>a+Object.keys(L2.names||{}).length,0), got=namesRead(); UI.toast(got>=total?`📜 Remembered by name — all ${total}. Somewhere above, a gate is moving.`:`📜 Remembered by name — ${got} of ${total}.`,2400); namesGate(); } }); }}); }
    // ── V161: the dark galleries, and the lantern that carries its own light into them ──
    const lanternOn=()=>t===3?!!s().lantern:hasLantern();   /* V324: anywhere, once you carry it (Hearthvale's dark corner too) */
    const lampL=new THREE.PointLight(0xffc878,0,7.5,1.5); scene.add(lampL); const lampM=group(0,0,0,scene); B(0.12,0.16,0.12,0x2a2a30,0,0,0,lampM); const lampF=new THREE.Sprite(glowMat()); lampF.scale.set(0.45,0.45,1); lampF.position.y=0.08; lampM.add(lampF); lampM.visible=false;
    const F0={near:scene.fog.near,far:scene.fog.far};
    an.push((t2,dt)=>{ dt=dt||0.016; const P=ENGINE.P, on=lanternOn(), dk2=!!D.dark&&inR(D.dark,Math.floor(P.x),Math.floor(P.z))&&!clean();
      lampM.visible=on; if(on){ const f=P.face; lampM.position.set(P.x+Math.sin(f-1.3)*0.32,P.y+0.95+Math.sin(t2*3)*0.02,P.z+Math.cos(f-1.3)*0.32); lampL.position.set(lampM.position.x,lampM.position.y+0.3,lampM.position.z); }
      lampL.intensity+=((on?(dk2?1.5:0.7):0)-lampL.intensity)*Math.min(1,dt*4);
      const wn=dk2?(on?2.2:0.4):F0.near, wf=dk2?(on?9.5:3.6):F0.far; scene.fog.near+=(wn-scene.fog.near)*Math.min(1,dt*2.5); scene.fog.far+=(wf-scene.fog.far)*Math.min(1,dt*2.5);
      if(dk2&&!on&&!s().darkTip){ s().darkTip=true; UI.toast('🌑 The dark here swallows the light. Keep to the glowing fungus.',2600); }
      if(dyn.heart&&!heartGone()){ const k=0.5+Math.sin(t2*2.2)*0.5; dyn.heart.hb.scale.set(1+k*0.06,1.2+k*0.08,1+k*0.06); dyn.heart.hl.intensity=0.5+k*0.5; } });
    const burnFx=(x,z,big)=>{ if(typeof SFX!=='undefined'){ SFX.play('swing','heavy'); SFX.play('hit',true); } for(let i=0;i<(big?40:18);i++){ const m=new THREE.Sprite(glowMat()); m.material=glowMat().clone(); m.material.color.setHex(i%3?0xff8a2a:0xffd06a); const sc=0.3+Math.random()*0.4; m.scale.set(sc,sc,1); m.position.set(x+(Math.random()-0.5)*0.9,0.2+Math.random()*1.4,z+(Math.random()-0.5)*0.9); room.add(m); const v=new THREE.Vector3((Math.random()-0.5)*0.6,1.2+Math.random()*1.6,(Math.random()-0.5)*0.6); let life=1+Math.random()*(big?1.6:0.8);
      an.push(function fx(t2,dt){ dt=dt||0.016; life-=dt; m.position.addScaledVector(v,dt); m.material.opacity=Math.max(0,Math.min(1,life)); if(life<=0){ room.remove(m); an.splice(an.indexOf(fx),1); } }); } };
    const showRoots=()=>{ for(const k in (dyn.roots||{})){ const [x,y]=k.split(',').map(Number), gone=rootGone(x,y); dyn.roots[k].forEach(g=>g.visible=!gone); } if(dyn.heart){ const hg=heartGone(); dyn.heart.hb.visible=!hg; dyn.heart.hl.visible=!hg; dyn.heart.g.children.forEach(c2=>{ if(c2!==dyn.heart.hb&&c2!==dyn.heart.hl) c2.material&&c2.material.color&&c2.material.color.setHex(hg?0x2a2018:0x3a2a1a); }); } };
    for(const k in (dyn.roots||{})){ const [x,y]=k.split(',').map(Number), R=(D.roots||{})[k]||{};
      lv.spots.push({x:x+0.5,z:y+0.5,r:1.5,label:lanternOn()&&!R.wither?'Burn':'Look',who:'A tangle of roots',hide:()=>rootGone(x,y),action:()=>{
        if(R.wither){ ENGINE.speak('A tangle of roots',['These are not the ends of roots. They are as thick as a man’s waist, and they come up out of the floor — from something deep below the chapel.','Burn the ends and they would only grow back. Whatever they grow from is what wants burning.']); return; }
        if(!lanternOn()){ ENGINE.speak('A tangle of roots',['Roots, knotted thick across the way, the rot showing purple in them where they split.','A flame would take them. A torch from the wall goes out the moment it comes near — but a lamp that carries its own light might not.']); return; }
        const P=ENGINE.P; P.face=Math.atan2(x+0.5-P.x,y+0.5-P.z); ENGINE.hold(0.7); burnFx(x+0.5,y+0.5,false); setTimeout(()=>{ s().burnt[n+':'+k]=true; GAME.save(); showRoots(); UI.toast('🔥 The roots catch, crackle, and fall away in ash.',1800); },500); }}); }
    if(dyn.heart){ const H0=dyn.heart;
      lv.spots.push({x:H0.x,z:H0.z+1.1,r:1.4,label:lanternOn()?'Burn':'Look',who:'The heart of the roots',hide:()=>heartGone(),action:()=>{
        if(!lanternOn()){ ENGINE.speak('The heart of the roots',['A knot of root and rot the size of a cart, pulsing, slick, warm. Every root you have seen grows from it.','It has been here, under the chapel, a long time.']); return; }
        const P=ENGINE.P; P.face=Math.atan2(H0.x-P.x,H0.z-P.z); ENGINE.hold(2.0); burnFx(H0.x,H0.z,true); if(typeof SFX!=='undefined') SFX.play('bossStrike');
        setTimeout(()=>{ s().heart=true; GAME.save(); showRoots(); ENGINE.speak('The heart of the roots',['The lamp-flame takes it. It does not scream — it only shrinks, and blackens, and goes still. All through the galleries you hear the roots crack and shrivel and drop.','“Search me, O God, and know my heart: try me, and know my thoughts: and see if there be any wicked way in me.” — Psalm 139:23–24','(Somewhere above, in the woodsmen’s hall, the roots over the vault have withered.)']); },1600); }}); }
    // ── V156: cracked stone, and the Smith's Hammer that breaks it ──
    const smashFx=(x,z)=>{ if(typeof SFX!=='undefined'){ SFX.play('bossStrike'); SFX.play('hit',true); } for(let i=0;i<14;i++){ const m=B(0.12,0.12,0.12,dk(pal.wall,0.8),x+(Math.random()-0.5)*0.6,0.4+Math.random()*1.6,z+(Math.random()-0.5)*0.6,room); const v=new THREE.Vector3((Math.random()-0.5)*4,Math.random()*3,(Math.random()-0.5)*4); let life=1.2; an.push(function fx(t2,dt){ dt=dt||0.016; life-=dt; v.y-=9*dt; m.position.addScaledVector(v,dt); if(m.position.y<0.06){ m.position.y=0.06; v.multiplyScalar(0.4); } if(life<=0){ room.remove(m); an.splice(an.indexOf(fx),1); } }); } };
    for(const k in (dyn.cwall||{})){ const [x,y]=k.split(',').map(Number), W0=dyn.cwall[k];
      lv.spots.push({x:x+0.5,z:y+0.5,r:1.45,label:'Smash',who:'Cracked stone',hide:()=>smashed(k),action:()=>{ if(smashed(k)) return;
        if(!hammer()){ ENGINE.speak('Cracked stone',['The wall here is not the living rock — it is a fall of stone, mortared over, cracked right through.','Something heavy could break it. A smith’s hammer, swung hard.']); return; }
        const P=ENGINE.P; P.face=Math.atan2(x+0.5-P.x,y+0.5-P.z); ENGINE.hold(0.5); if(ENGINE.K.act) ENGINE.K.act('atk3',0.5,{arms:true}); setTimeout(()=>{ s().smashed[n+':'+k]=true; GAME.save(); smashFx(x+0.5,y+0.5); W0.wv.visible=false; UI.toast('🔨 The stone splits and comes down in a heap.',1800); },320); }}); }
    // ── V156: the caged miner: free him, and he goes up ahead of you to the far winch ──
    if(dyn.cage){ const cg=dyn.cage; let tubal=null; try{ tubal=addPerson(lv,scene,'smith',cg.x,cg.z,hG(Math.floor(cg.x),Math.floor(cg.z)),'Brother Tubal',[],{rest:Math.PI/2}); tubal.still=true; tubal.mute=true; }catch(e){ tubal=null; }
      lv.spots.push({x:cg.x-1.0,z:cg.z,r:1.3,label:'Smash the lock',who:'The cage',hide:()=>!!s().helper||clean(),action:()=>{ if(s().helper) return;
        if(!tool()){ ENGINE.speak('Brother Tubal',['(A man in a smith’s leather apron, grey with dust, gets to his feet inside the cage.)','You’re real. You’re — a knight? Then listen: that lock is shadow-forged. No key made by hands will turn it. It wants breaking.']); return; }
        const P=ENGINE.P; P.face=Math.atan2(cg.x-P.x,cg.z-P.z); ENGINE.hold(0.5); if(ENGINE.K.act) ENGINE.K.act('atk3',0.5,{arms:true});
        setTimeout(()=>{ smashFx(cg.x-0.5,cg.z); cg.lk.visible=false; cg.bars.children.slice(0,5).forEach(b=>b.visible=false); s().helper=true; GAME.save();
          ENGINE.speak('Brother Tubal',['Free. Free! Bless you — bless the hand that swung that.','I came down to keep the forge-lamps lit when the shadow took the town. It caught me and caged me here to watch them go out, one by one. Fifteen years of water from the rock, and whatever the Lord sent down the shaft.','You’ll be wanting the great key — I know where it is. The portcullis in the forge hall has two winches, and no one man can turn them both. The General tried, once. She would not wait for help.','I know the old ladderways. I’ll be at the far winch before you. Turn yours when you see me — and we’ll lift it together.'],null,()=>{ if(tubal&&tubal.g){ tubal.g.traverse(m=>{ if(m.material) m.material=Array.isArray(m.material)?m.material.map(q=>q.clone()):m.material.clone(); });   /* V159: fade his own copy — the same look's materials are shared with the Tubal at the winch */ let a=1; an.push(function fade(t2,dt){ a-=(dt||0.016)/0.8; tubal.g.position.y+=0.01; tubal.g.traverse(m=>{ if(m.material){ m.material.transparent=true; m.material.opacity=Math.max(0,a); } }); if(a<=0){ scene.remove(tubal.g); an.splice(an.indexOf(fade),1); } }); } UI.toast('🤝 Brother Tubal hurries off up the old ladderways — to the far winch in the forge hall.',2800); }); },320); }});
      lv._cageInit=()=>{ const fr=!!s().helper||clean(); cg.lk.visible=!fr; cg.bars.children.slice(0,5).forEach(b=>b.visible=!fr); if(tubal&&tubal.g){ tubal.g.visible=!fr; if(!fr) tubal.g.position.y=hG(Math.floor(cg.x),Math.floor(cg.z)); } }; }
    // ── V156: the two winches: no one pair of hands turns them both ──
    if(dyn.winch&&D.winches){ const g=Object.keys(D.gates).find(ch=>D.gates[ch].when==='winch'); let helperP=null, turning=0, tried=false;
      const [hx,hy]=D.winches[1].split(',').map(Number);
      const placeHelper=()=>{ const want=!!s().helper&&!clean(); if(want&&!helperP){ try{ helperP=addPerson(lv,scene,'smith',hx+0.5,hy+1.1,hG(hx,hy+1),'Brother Tubal',['Ready when you are, knight. On three — and turn it like you mean it.','“Two are better than one.” The General knew the verse. She just never thought it was about her.'],{rest:Math.PI}); }catch(e){} } if(helperP&&helperP.g) helperP.g.visible=want; };
      D.winches.forEach((wk,i)=>{ const [x,y]=wk.split(',').map(Number);
        lv.spots.push({x:x+0.5,z:y+0.5+1.0,r:1.3,label:'Turn',who:'A winch',hide:()=>clean()||!!s().gates[n+':'+g]||(i===1&&!!s().helper),action:()=>{ if(s().gates[n+':'+g]||turning) return;
          if(!s().helper){ const dm=dyn.winch[wk].drum; let u=0; an.push(function nudge(t2,dt){ u+=(dt||0.016)/0.5; dm.rotation.x=Math.sin(Math.min(1,u)*Math.PI)*0.35; if(u>=1){ dm.rotation.x=0; an.splice(an.indexOf(nudge),1); } });
            if(typeof SFX!=='undefined') SFX.play('block'); ENGINE.speak('A winch',tried?['It turns a hand’s breadth and locks again. The other winch must turn with it — and it stands across the gate, out of reach.']:['You set your shoulder to it. It turns a hand’s breadth, the chain shudders — and it locks.','The two drums are geared together through the wall: they will only turn as one. The other winch stands across the gate, too far for one pair of hands.','(Is there no one down here to help?)']); tried=true; return; }
          turning=1.6; ENGINE.hold(1.6); const P=ENGINE.P; P.face=Math.PI; if(typeof SFX!=='undefined') SFX.play('door',true);
          an.push(function wind(t2,dt){ turning-=(dt||0.016); Object.values(dyn.winch).forEach(o=>o.drum.rotation.x+=(dt||0.016)*5); if(turning<=0){ turning=0; an.splice(an.indexOf(wind),1); openGate(g,D.gates[g].msg); setTimeout(()=>ENGINE.speak('Brother Tubal',['Ha! There she goes.','The great chest is in the vault beyond. And the great door to the nave is at the head of the hall. Go on, knight — I’ll keep the winch.']),900); } }); }}); });
      an.push(placeHelper); }
    // ── the general's tomb: his spirit, the spar, the question, the crook ──
    let spar=null, ghost=null;
    if(dyn.tomb){ ghost=spirit(OPT.tint); ghost.position.set(dyn.tomb.x,1.55,dyn.tomb.z); ghost.visible=false; ghost.userData.f=1; room.add(ghost);
      an.push((t2,dt)=>{ if(!ghost.visible) return; const u=ghost.userData; { const ck=ghost.children[0]&&ghost.children[0].userData.castK; if(ck&&ck.animate) try{ ck.animate(Math.min(0.1,dt||0.016),'idle'); }catch(e){} }   // V419: he breathes u.f=Math.min(1,(u.f||0)+(dt||0.016)/1.8); const e=u.f*u.f*(3-2*u.f);
        ghost.position.y=1.25+0.3*e+Math.sin(t2*1.6)*0.06; ghost.userData.mats.forEach(m=>m.opacity=0.82*e); ghost.children[1].material.opacity=(0.1+Math.sin(t2*2)*0.03)*e; ghost.scale.setScalar(0.92+0.08*e); }); }
    function showGhost(){ if(!ghost) return; ghost.visible=true; ghost.userData.f=0; }
    if(dyn.tomb){
      spot(dyn.tomb.x,dyn.tomb.z+1.9,'Kneel',td.general+'’s tomb',()=>tombKneel(),1.4); }
    function tombKneel(){ const S0=s(); if(spar) return;
      if(clean()){ ENGINE.speak(td.general+'’s tomb',CF.tomb.clean); return; }
      { const P=ENGINE.P; P.face=Math.atan2(dyn.tomb.x-P.x,dyn.tomb.z-P.z); ENGINE.hold(1.8,'kneel'); }
      if(S0.trial){ if(!ghost.visible) showGhost(); ENGINE.speak('A vision of '+td.general,CF.tomb.again); return; }
      { const P=ENGINE.P; P.face=Math.atan2(dyn.tomb.x-P.x,dyn.tomb.z-P.z); ENGINE.hold(2.6,'kneel'); }   /* he kneels at the tomb */
      ENGINE.speak(td.general+'’s tomb',CF.tomb.open,null,()=>{ showGhost(); if(typeof SFX!=='undefined') SFX.play('portal'); ENGINE.speak('A vision of '+td.general,CF.tomb.vision,null,startSpar); }); }
    function startSpar(){ const P=ENGINE.P, tx=dyn.tomb.x, tz=dyn.tomb.z+2.6; ghost.visible=false; const g=spirit(OPT.tint);
      const f=COMBAT.foe(lv,{x:tx,z:tz,hx:tx,hz:tz,post:'spar',pdx:1,pdz:0,patrol:3,hp:70,level:td.lvl+1,xp:0,atk:6,form:1,style:'claw',model:g,spar:true}); if(!f) return; f.alert=true; f.lungeCd=40;
      spar={f,parries:0,wasStag:false,ck:g.children[0]&&g.children[0].userData.castK,lx:f.x,lz:f.z,ll:0}; UI.toast('⚔ The spar — watch for the red flash, and Guard as the blow lands.',2600); }
    an.push((t2,dt)=>{ if(!spar) return; const f=spar.f, S0=GAME.S;
      /* V419: the vision moves as a man does — he walks, stands, and swings — where his figure had slid about the floor stiff as a
         statue (a tester: "he will move but his limbs won't") */
      if(spar.ck&&spar.ck.animate){ dt=Math.min(0.1,dt||0.016); const mv=Math.hypot(f.x-spar.lx,f.z-spar.lz)/Math.max(dt,1e-3); spar.lx=f.x; spar.lz=f.z; const lg=f.lunge||0;
        if(lg>0&&!(spar.ll>0)&&spar.ck.swing) spar.ck.swing(1,0.35); spar.ll=lg; try{ spar.ck.animate(dt,mv>0.4?'walk':'idle',Math.min(1.6,Math.max(0.6,mv/2))); }catch(e){} }
      if(f.stag>0&&!spar.wasStag){ spar.parries++; UI.toast(spar.parries>=2?'🛡 Turned whole — twice.':'🛡 One turned. Again.',1400); } spar.wasStag=f.stag>0;
      if(spar.parries>=2||!f.alive||f.hp<=f.maxHp*0.35){ endSpar(true); return; }
      if(S0.hp<S0.maxHp*0.3){ endSpar(false); } });
    function endSpar(won){ const f=spar.f; spar=null; f.alive=false; f.dying=0; if(f.g&&f.g.parent) f.g.parent.remove(f.g); showGhost(); GAME.S.hp=GAME.S.maxHp; ENGINE.hud();
      if(!won){ ENGINE.speak('A vision of '+td.general,['Enough. Rise.','You took the blow on the guard after it had landed, or stood and let it land. Watch me, not my sword: I go red before I strike, and brightest just before. That is the moment.','Kneel again when you are ready.']); return; }
      ENGINE.speak('A vision of '+td.general,CF.tomb.sparWin,null,()=>askTrial()); }
    function askTrial(){ const tr=C.trial||{q:'What is Scripture?',a:0,o:['God-breathed'],ex:''}, rw=SYS.EQUIP[C.reward]||{emoji:'🪝',name:'Shepherd’s Staff'};
      const ask=()=>UI.sheet({title:`${td.general}'s question`,wide:true,html:`<div class="gm-sec">${UI.esc(td.head)}</div><p class="gm-q">"Answer rightly what you know of the faith I died defending."</p><p class="gm-q"><b>${UI.esc(tr.q)}</b></p>`+
          tr.o.map((o,i)=>`<button class="gm-item" data-act="${i}"><span>${String.fromCharCode(65+i)}. ${UI.esc(o)}</span></button>`).join('')+'<p class="gm-hint">Tap an answer. (The brothers’ record on the lectern here holds what he kept.)</p>',
        act:a=>{ const okA=+a===tr.a; UI.sheet({title:`${td.general}'s question`,wide:true,html:`<div class="card${okA?'':' lost'}"><h3>${okA?'✓ Rightly answered.':'✗ Not quite.'}</h3></div><p class="gm-q">${UI.esc(tr.ex)}</p>`+
            (okA?`<div class="gm-sec">${/Miriam|Deborah|Lydia|Ruth/.test(td.general)?'She':'He'} gives you</div><div class="gm-item worn"><span>${t===0?rw.emoji+' '+UI.esc(rw.name):CF.tool.emoji+' '+UI.esc(CF.tool.name)+(SYS.EQUIP[C.reward]?' · '+SYS.EQUIP[C.reward].emoji+' '+UI.esc(SYS.EQUIP[C.reward].name):'')} · and ${/Miriam|Deborah|Lydia|Ruth/.test(td.general)?'her':'his'} teaching, in your journal</span></div><button class="gm-btn" data-act="take">${CF.tool.take}</button>`:`<button class="gm-btn" data-act="again">↻ Try again</button>`),
          act:b=>{ if(b==='again') ask(); else if(b==='take'){ UI.close(); takeStaff(rw); } } }); } });
      ask(); }
    function takeStaff(rw){ const S0=s(), G=GAME.S; S0.trial=true; S0[CF.tool.flag]=true; G.ownedGear=G.ownedGear||{}; if(C.reward) G.ownedGear[C.reward]=true; GAME.recalc&&GAME.recalc(); GAME.changed(); GAME.save(); if(typeof SFX!=='undefined') SFX.play('levelUp');
      const doc=(C.books&&C.books[1])?C.books[1].lines.map(txt).filter(l=>!/will ask you|Learn it/.test(l)).join(' '):'';
      if(typeof JOURNAL!=='undefined') JOURNAL.write(CF.tomb.journal.replace('{general}',td.general).replace('{head}',td.head).replace('{doc}',doc),{});
      if(typeof LIBRARY!=='undefined'&&LIBRARY.codexAdd) LIBRARY.codexAdd(td.head,CF.tomb.codex[0],CF.tomb.codex[1]);
      ENGINE.speak('A vision of '+td.general,CF.tomb.give.map(l=>l.replace('{tool}',t===0?`${rw.emoji} ${rw.name}`:`${CF.tool.emoji} ${CF.tool.name}`)),null,()=>UI.toast(CF.tomb.toast,2600)); }
    // ── the fight ──
    const STY={p:0,c:1,b:2,s:3,m:2};
    COMBAT.arena(lv,{mode:'dungeon',tier:t,townLvl:td.lvl,W,H,walk:(x,y,o)=>ok(x,y)&&at(x,y)!=='V'&&!inWater(x,y)&&(o&&o.x!==undefined?Math.abs(hAt(x,y)-hAt(Math.floor(o.x),Math.floor(o.z)))<=0.45:!hAt(x,y)),   /* V327: a foe keeps to his own tier (and walks its stairs) */los:(x,y)=>!wallC(x,y),fly:(x,y)=>!wallC(x,y),
      onKill:d=>{ if(d.spar) return; s().cleared[n+':'+d.post]=true; GAME.save(); checkClear(); if(d.warden) UI.toast('⚔ '+CF.warden.name+' falls.',2000); },
      onDeath:()=>{ spar=null; ENGINE.go(id,()=>lv.spawn); setTimeout(()=>{ GAME.S.hp=GAME.S.maxHp; ENGINE.hud(); UI.toast('💫 You fall… and wake at the foot of the stair, mended.',2400); },450); } });
    let wardenSaid=false;
    an.push(()=>{ if(wardenSaid||!lv.combat) return; const w=lv.combat.foes.find(d=>d.warden&&d.alive); if(!w) return; const P=ENGINE.P; if(Math.hypot(w.x-P.x,w.z-P.z)<7){ wardenSaid=true; UI.toast(CF.warden.tip,4000); } });
    lv.onEnter=()=>{ COMBAT.clear(lv); const S0=s(); spar=null; falling=false; hooking=null;
      for(const k in dyn.doors){ const d=dyn.doors[k]; d.u=isOpen(k)?1:0; d.leaf.position.y=d.u*2.75; d.leaf.visible=d.u<0.99; }
      for(const k in dyn.chests) CHEST3D.set(dyn.chests[k],!!S0.chests[n+':'+k]);
      for(const k in dyn.levers) dyn.levers[k].arm.rotation.x=S0.levers[n+':'+k]||clean()?0.7:-0.7;
      dyn.blocks.forEach(b=>{ const sv=S0.blocks[n+':'+b.k]; b.mv=null; if(sv){ b.x=sv[0]; b.y=sv[1]; b.solved=true; } else { b.x=b.x0; b.y=b.y0; b.solved=false; } b.g.position.set(b.x+0.5,hAt(b.x,b.y),b.y+0.5); });   /* an ossuary shoved wrong goes back to its place when you come back */
      dyn.plates.forEach(p=>p.m.position.y=dyn.blocks.some(b=>b.solved&&b.x===p.x&&b.y===p.y)?-0.05:0);
      dyn.lamps.forEach(L=>L.lit=0); SC.forEach(c=>setLit(c,false));
      if(dyn.crack) dyn.crack.tiles.forEach(q=>{ q.vy=0; q.g.position.y=0; q.g.rotation.x=0; });
      climb=null; dropping=false; showRoots();
      showDrifts(); placed=null; slideS=null; prevIce=false; crum.clear(); for(const k in (dyn.crum||{})){ const C2=dyn.crum[k], [x,y]=k.split(',').map(Number); C2.t=-1; C2.vy=0; C2.g.visible=true; C2.g.rotation.set(0,0,0); C2.g.position.set(x+0.5,(RZ.find(r=>inR(r.r,x,y))||{h:0}).h,y+0.5); }   /* V166 */
      for(const k in (dyn.idols||{})){ const I=dyn.idols[k], g0=idolGone(k); I.t=0; I.fig.visible=!g0; I.rub.visible=g0; I.fig.position.x=0; I.fig.rotation.z=0; if(I.glow) I.glow.intensity=0; } for(const k in (dyn.mirrors||{})) dyn.mirrors[k].ang=null; beamKey=''; beamT=0; if(D.suns) idolsGate(); tideY=tideWant(); if(WZ){ const P=ENGINE.P; if(inWater(Math.floor(P.x),Math.floor(P.z))&&deep()&&at(Math.floor(P.x),Math.floor(P.z))!=='D') setTimeout(()=>ENGINE.go(id,lv.spawn),50); } namesGate(); for(const k in (dyn.cwall||{})) dyn.cwall[k].wv.visible=!smashed(k); if(lv._cageInit) lv._cageInit(); (dyn.furn||[]).forEach(m=>m.material.color.setHex(clean()?0xff8a3a:0x6a2a12));
      if(ghost) ghost.visible=!!S0.trial&&!clean(); if(dyn.tomb){ dyn.tomb.fw.visible=clean(); dyn.tomb.crook.visible=!S0[CF.tool.flag]; }
      if(!clean()) for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y); if(!(c in STY)) continue; const post=x+','+y; if(S0.cleared[n+':'+post]) continue; const brute=c==='b', ward=c==='m', dirs=[[1,0],[-1,0],[0,1],[0,-1]][(x+y)%4];
        const f=COMBAT.foe(lv,{x:x+0.5,z:y+0.5,hx:x+0.5,hz:y+0.5,post,pdx:dirs[0],pdz:dirs[1],patrol:ward?3:brute?2:4,hp:ward?240:brute?80:35,level:td.lvl+(ward?2:brute?1:0),xp:ward?70:brute?22:9,atk:ward?11:brute?9:7,form:STY[c],style:['pounce','claw','brute','spit'][STY[c]],warden:ward});
        if(f&&ward){ f.g.scale.multiplyScalar(1.55); f.name=CF.warden.name; } }
      if(clean()) folkIn();
      if(n===0&&!S0.seen&&!clean()){ S0.seen=true; GAME.save(); setTimeout(()=>ENGINE.speak(td.name+' Catacombs',CF.intro),600); }
      if(clean()&&!S0.cleanSeen){ S0.cleanSeen=true; GAME.save(); setTimeout(()=>UI.toast('✨ The catacombs are quiet now — every lamp lit, the brothers back at their work.',2600),600); } };
    // cleansed: the brothers are back, tending the tombs
    let folked=false; function folkIn(){ if(folked||typeof addPerson!=='function') return; folked=true; const sp=lv.spawn;
      try{ addPerson(lv,scene,'monk',sp.x+1.6,sp.z-1.2,hG(Math.floor(sp.x+1.6),Math.floor(sp.z-1.2)),CF.folk.name,[n===0?CF.folk.first:CF.folk.rest,'“I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live.” — John 11:25'],{rest:Math.PI}); }catch(e){} }
    if(typeof SIDEQ!=='undefined') SIDEQ.cata(lv,t,n,{scene,room,an,hAt,at});   /* V173: the villagers' errands below */
    /* V223: THE BROTHERS' CROSSING — a side chamber off the first level: a narrow beam over the drop, then pillars to jump between,
       their lips worn pale, and beyond them a quiet cell: a verse cut in the wall, a bench, and an old chest. A short jump catches
       the far lip; a fall into the dark puts you back at the beam's head. */
    if(D._nook){ const NK=D._nook, PALE=0xe6e0d0, cS=()=>{ const S0=s(); S0.nook=S0.nook||{}; return S0.nook; };
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const c=at(x,y);
        if(c==='+'){ const g=group(x+0.5,0,y+0.5,room), ax=(at(x-1,y)==='+'||at(x+1,y)==='+'||at(x-1,y)==='.'&&at(x+1,y)!=='.')?'x':'z'; const hz=(at(x,y-1)==='+'||at(x,y+1)==='+'); B(hz?0.34:1.02,0.16,hz?1.02:0.34,pal.wood,0,-0.16,0,g); B(hz?0.42:1.02,0.05,hz?1.02:0.42,dk(pal.wood,0.7),0,-0.3,0,g); }
        if(c==='^') [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const q=at(x+a,y+b); if(q==='.') B(a?0.08:0.9,0.03,a?0.9:0.08,PALE,x+0.5+a*0.46,0.0,y+0.5+b*0.46,room); }); }
      NK.pillars.forEach(([x,y])=>{ const g=group(x+0.5,0,y+0.5,room); Cy(0.46,0.5,6.2,8,dk(pal.stone,0.85),0,-6.2,0,g); B(0.96,0.06,0.96,dk(pal.stone,1.05),0,-0.05,0,g); });
      const [vx,vy]=NK.verse, [qx,qy]=NK.seat, [kx,ky]=NK.chest, ch=NOOKV[t%NOOKV.length];
      { const g=group(vx+0.5,0,vy+0.5,room); B(0.7,1.0,0.12,dk(pal.stone,1.1),0,0.3,0,g); for(let i=0;i<4;i++) B(0.44,0.03,0.02,0x3a3028,0,0.5+i*0.17,0.065,g); const L2=group(0.5,0.9,0.1,g); Cy(0.04,0.05,0.16,6,0xf0e8d0,0,0,0,L2); themeFlame(0,0.24,0,L2,an,1.0,T); }
      { const g=group(qx+0.5,0,qy+0.5,room); B(0.9,0.36,0.4,dk(pal.stone,0.95),0,0,0,g); }
      let lid=null; { const g=group(kx+0.5,0,ky+0.5,room); B(0.62,0.34,0.42,0x6a4526,0,0,0,g); lid=Cy(0.21,0.21,0.62,8,0x7a5230,0,0,0,g); lid.rotation.z=Math.PI/2; lid.position.set(0,0.34,0); [-0.24,0.24].forEach(q=>B(0.05,0.36,0.44,0xc8a050,q,0,0,g)); if(cS()['k'+t]) lid.rotation.x=-1.1; }
      { const pl=new THREE.PointLight(0xffd8a0,1.0,6,1.6); pl.position.set((vx+qx+kx)/3+0.5,1.6,(vy+qy+ky)/3+0.5); scene.add(pl); }
      lv.spots.push({x:vx+0.5,z:vy+0.5,r:1.4,label:'Read',who:'Words cut in the wall',action:()=>ENGINE.speak('Words cut in the wall',ch,null,()=>{ if(!cS()['v'+t]){ cS()['v'+t]=1; GAME.save(); if(typeof JOURNAL!=='undefined') JOURNAL.write('Past the brothers’ crossing under '+td.name+' I found words cut in the wall: '+ch[0],{}); } })});
      let resting=0; lv.spots.push({x:qx+0.5,z:qy+0.5,r:1.3,label:'Rest',who:'A stone bench',action:()=>{ if(resting) return; resting=1; const P=ENGINE.P; P.x=qx+0.5; P.z=qy+0.5; ENGINE.hold(4,'sit'); UI.toast('🕯 You sit in the brothers’ cell. It is very quiet down here.',2200); setTimeout(()=>{ resting=0; const S0=GAME.S; S0.hp=S0.maxHp; ENGINE.hud(); ENGINE.speak('A quiet cell',['A candle someone keeps lit. The dead are all round you, and not one of them is afraid.','(Rested: your strength is full.)']); },4000); }});
      lv.spots.push({x:kx+0.5,z:ky+0.5,r:1.3,label:'Open',who:'An old chest',hide:()=>!!cS()['k'+t],action:()=>{ if(cS()['k'+t]) return; cS()['k'+t]=1; const g=Math.round((150+t*15)*(GAME.S.goldMult||1)); GAME.addGold(g); GAME.save(); if(lid) lid.rotation.x=-1.1; if(typeof SFX!=='undefined') try{ SFX.play('chest'); }catch(e){}
        ENGINE.speak('An old chest',['📦 '+g+' gold!','And under it, a brother’s prayer beads, worn smooth.']); if(typeof JOURNAL!=='undefined') JOURNAL.write('In a chest past the brothers’ crossing under '+td.name+': a brother’s prayer beads, worn smooth.',{}); }});
      let safe=null; an.push(()=>{ if(ENGINE.level!==lv) return; const P=ENGINE.P, x=Math.floor(P.x), y=Math.floor(P.z), c=at(x,y), air=ENGINE.airH||0;
        if(c==='^'){ if(air<0.03){ const fx=Math.sin(P.face), fz=Math.cos(P.face), ax=P.x+fx*0.75, az=P.z+fz*0.75, ca=at(Math.floor(ax),Math.floor(az));
            if(ca==='.'){ P.x=Math.floor(ax)+0.5-fx*0.3; P.z=Math.floor(az)+0.5-fz*0.3; ENGINE.hold(0.35); }
            else { P.x=NK.start[0]+0.5; P.z=NK.start[1]+0.5; ENGINE.hold(0.8); UI.toast('You lose your footing — and catch yourself at the head of the beam.',2000); } } }
        else if(air<0.03&&c==='.') safe=[P.x,P.z]; }); }
    return lv; }
  // ── the churchyard: a mausoleum beside the chapel, its gate standing open on a stair going down ──
  const NOOKV=[['“Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me.”','— Psalm 23:4'],['“The LORD is my light and my salvation; whom shall I fear?”','— Psalm 27:1'],['“The eternal God is thy refuge, and underneath are the everlasting arms.”','— Deuteronomy 33:27'],['“He giveth power to the faint; and to them that have no might he increaseth strength.”','— Isaiah 40:29'],['“I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.”','— Psalm 4:8'],['“The light shineth in darkness; and the darkness comprehended it not.”','— John 1:5'],['“My grace is sufficient for thee: for my strength is made perfect in weakness.”','— 2 Corinthians 12:9'],['“O death, where is thy sting? O grave, where is thy victory?”','— 1 Corinthians 15:55'],['“He hath made every thing beautiful in his time.”','— Ecclesiastes 3:11'],['“Behold, I make all things new.”','— Revelation 21:5']];
  // V223: find solid rock beside a room on the first level, and cut the brothers' crossing into it:
  //   [wall breach] . + + + . ^ . ^ . . . . .   (the middle row; the rows either side over the drop are chasm, the cell 5×5)
  function carveNook(D,t){ const R=D.rows.map(r=>[...r]), H=R.length, W=R[0].length, at=(x,y)=>R[y]&&R[y][x];
    const LEN=15, HALF=2;   // along: 0 breach, 1 ., 2-4 +, 5 . (pillar), 6 ^, 7 . (pillar), 8 ^, 9-13 the cell, 14 rock
    const rockAll=(cells)=>cells.every(([x,y])=>at(x,y)==='#');
    const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(let y=2;y<H-2;y++) for(let x=2;x<W-2;x++){ if(at(x,y)!=='.') continue;
      for(const [dx,dy] of dirs){ const px=-dy, py=dx, cells=[];   // perpendicular
        for(let k=1;k<=LEN+1;k++) for(let w=-(HALF+1);w<=HALF+1;w++) cells.push([x+dx*k+px*w,y+dy*k+py*w]);
        if(!rockAll(cells)) continue;
        // the room side must be ordinary floor round the breach (no doors, stairs or things)
        let okR=true; for(let w=-1;w<=1;w++){ const c=at(x+px*w,y+py*w); if(c!=='.') okR=false; } if(!okR) continue;
        const put=(k,w,c)=>{ R[y+dy*k+py*w][x+dx*k+px*w]=c; };
        for(let k=2;k<=8;k++) for(let w=-HALF;w<=HALF;w++) put(k,w,'X');
        put(1,0,'.'); put(2,0,'+'); put(3,0,'+'); put(4,0,'+'); put(5,0,'.'); put(6,0,'^'); put(7,0,'.'); put(8,0,'^');
        for(let k=9;k<=13;k++) for(let w=-HALF;w<=HALF;w++) put(k,w,'.');
        const P=(k,w)=>[x+dx*k+px*w,y+dy*k+py*w];
        D.rows=R.map(r=>r.join('')); D._nook={start:P(1,0),pillars:[P(5,0),P(7,0)],verse:P(13,0),seat:P(11,-2),chest:P(11,2)}; return true; } }
    D._nook=false; return false; }
  function attach(world,o){ const r=attach0(world,o); const t=o&&o.town; if(MOUTH[t]) MOUTH[t].lvl=world.id; return r; }   /* V391: a way in may be on another map than the realm (Stormgate's, in the capital) */
  function attach0(world,o){ o=o||{}; const t=o.town, td=o.td; if(!LV[t]) return null; OPTS[t]=o; const b=o.door; if(!b) return null; const CF=CFG[t]||CFG[0];
    if(LV[t][0]&&!LV[t][0]._nook&&!LV[t][0].noNook) carveNook(LV[t][0],t);   /* (V324: a rebuilt dungeon keeps its own secrets instead) */   /* V223 */
    LV[t].forEach((D,n)=>ENGINE.add({id:'cata'+t+':'+n,lazy:()=>build(t,n,D,td)}));
    const ds=world.doorStep(b.id); let fx=Math.sin(ds.face), fz=Math.cos(ds.face);   // the way the chapel faces
    const bx=b.x+b.w/2, by=b.y+b.h/2, open=(x,y)=>{ for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const xx=x+dx, yy=y+dy; if(!world.walkTile(xx,yy)) return false; if(xx>=b.x-1&&xx<=b.x+b.w&&yy>=b.y-1&&yy<=b.y+b.h) return false; } return true; };
    let best=null, bs=1e9; const NB=o.near, nx0=NB?NB.x+NB.w/2:0, nz0=NB?NB.y+NB.h/2:0, BAR=CF.entrance==='barrow', R0=NB?Math.ceil(Math.hypot(nx0-bx,nz0-by))+4:BAR?17:7;   /* V166: a well in the market square — between the chapel and the bazaar */
    for(let y=Math.floor(by-R0);y<=by+R0;y++) for(let x=Math.floor(bx-R0);x<=bx+R0;x++){ if(!open(x,y)) continue; if(NB&&x>=NB.x-1&&x<=NB.x+NB.w&&y>=NB.y-1&&y<=NB.y+NB.h) continue; const vx=x+0.5-bx, vz=y+0.5-by, d=Math.hypot(vx,vz), front=(vx*fx+vz*fz)/(d||1);
      const kd=NB&&CF.entrance==='royalcrypt'?world.doorStep(NB.id):null; const sc=BAR?Math.abs(d-13)+(front>0.3?5:0)+(()=>{ let nb=0; for(let yy=y-3;yy<=y+3;yy++) for(let xx=x-3;xx<=x+3;xx++) if(!world.walkTile(xx,yy)) nb++; return nb*0.6; })():kd?Math.abs(Math.hypot(x+0.5-kd.x,y+0.5-kd.z)-4.2)+(Math.hypot(x+0.5-kd.x,y+0.5-kd.z)<3?6:0):NB?Math.hypot(x+0.5-(bx+nx0)/2,y+0.5-(by+nz0)/2)+(Math.hypot(x+0.5-ds.x,y+0.5-ds.z)<2.5?5:0):d+(front>0.6?6:0)+(front<-0.5?3:0)+Math.abs(Math.hypot(x+0.5-ds.x,y+0.5-ds.z)-4.5)*0.4; if(sc<bs){ bs=sc; best=[x,y]; } }
    const CS=o.at||(typeof WORLD_DATA!=='undefined'&&WORLD_DATA.cata&&WORLD_DATA.cata[t]); if(CS){ best=[CS.x,CS.y]; if(CS.face!==undefined){ fx=Math.sin(CS.face); fz=Math.cos(CS.face); } }   /* V199: a village planned with its way in somewhere of its own */
    if(!best) return null; const mx=best[0]+0.5, mz=best[1]+0.5, gy=world.ground(mx,mz), face=CS&&CS.face!==undefined?CS.face:ds.face;   // it opens the same way as the chapel
    const g=group(mx,gy,mz,world.scene); g.rotation.y=face; const st0=0x9a9284, st1=0x7a7468, rf=0x5a5450;
    if(CF.entrance==='royalcrypt'){   /* V172: Stormgate's way down: a stair-house beside the king's keep, banners, and an uneasy guard */
      B(2.4,1.8,1.6,0x6a6e78,0,0,-0.5,g); const rf3=prism(2.8,0.7,1.9,0x3a4458); rf3.position.set(0,1.8,-0.5); g.add(rf3); B(0.12,0.55,0.12,0xd8c890,0,2.5,-0.5,g); B(0.4,0.12,0.12,0xd8c890,0,2.76,-0.5,g);
      [-0.66,0.66].forEach(o2=>{ B(0.24,1.9,0.26,0x8a8e98,o2,0,0.3,g); const bn=B(0.42,1.0,0.03,0x2f4a8f,o2,0.7,0.46,g); B(0.42,0.06,0.04,0xe8c766,o2,1.68,0.46,g); }); B(1.6,0.26,0.3,0x8a8e98,0,1.9,0.3,g); B(1.0,1.6,0.05,0x060608,0,0,0.28,g);
      for(let i=0;i<4;i++) B(0.9,0.08,0.26,0x7a7e88,0,0.24-i*0.06,0.65-i*0.2,g);
      [-0.95,0.95].forEach(o2=>{ Cy(0.05,0.06,1.4,6,0x2a2a30,o2,0,0.75,g); B(0.18,0.2,0.18,0x2a2a30,o2,1.4,0.75,g); themeFlame(o2,1.5,0.75,g,world.anim,0.8,CHAPEL_THEME(t)); });
      shade(g); if(o.bare) g.visible=false;   /* V392: the stair goes down inside something grander (Stormgate's mausoleum) */ MOUTH[t]={x:mx+fx*1.9,z:mz+fz*1.9,face};
      try{ const gd=addPerson(world,world.scene,'royalguard',mx+fx*1.0+Math.cos(face)*1.3,mz+fz*1.0-Math.sin(face)*1.3,gy,'The crypt guard',['The royal crypt, Sir Knight. The kings of Stormgate, and the General’s guard with them.','I am not supposed to say it — but I hear things down there at night. Thunder, under the ground. Footsteps on the stair, and nobody on it.','Go with God. I will keep the gate.'],{rest:face}); gd.still=true; }catch(e){}
      world.spots.push({x:mx+fx*1.05,z:mz+fz*1.05,r:1.1,label:'Descend',who:'The royal crypt',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.4&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='snowcrypt'||CF.entrance==='ashcellar'){ const ASH=CF.entrance==='ashcellar';   /* V167: Crystalpeak's way down: a crypt door by the cathedral wall, half-buried in a drift — dig it clear */
      B(2.2,2.0,1.2,ASH?0x4a4440:0x8a8e96,0,0,-0.4,g); const rf2=prism(2.5,0.8,1.5,ASH?0x2e2a28:0x6a6e78); rf2.position.set(0,2.0,-0.4); g.add(rf2); B(0.12,0.5,0.12,0xd8c890,0,2.7,-0.4,g); B(0.36,0.1,0.12,0xd8c890,0,2.95,-0.4,g);
      [-0.62,0.62].forEach(o2=>B(0.22,1.8,0.24,ASH?0x5a5450:0x9a9ea8,o2,0,0.24,g)); B(1.5,0.26,0.28,ASH?0x5a5450:0x9a9ea8,0,1.8,0.24,g); const door=B(1.0,1.6,0.08,0x3a2a1e,0,0,0.2,g); B(1.0,0.08,0.1,0x2a2a30,0,0.5,0.25,g); B(1.0,0.08,0.1,0x2a2a30,0,1.2,0.25,g);
      const snowM=new THREE.MeshLambertMaterial({color:ASH?0x4a4440:0xf4f8fc}); const drift=group(0,0,0.5,g); [[0,0.55,0,1.4,0.8,0.9],[-0.7,0.35,0.2,0.9,0.55,0.8],[0.75,0.4,0.15,0.9,0.6,0.8],[0,0.2,0.7,1.5,0.4,0.7]].forEach(([x2,y2,z2,sx,sy,sz])=>{ const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),snowM); m.position.set(x2,y2,z2); m.scale.set(sx,sy,sz); drift.add(m); });
      const cap=new THREE.Mesh(new THREE.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2),snowM); cap.scale.set(1.5,0.35,1.0); cap.position.set(0,2.05,-0.4); g.add(cap);
      const lt=group(1.3,0,0.8,g); Cy(0.04,0.05,1.5,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.5,0,lt); themeFlame(0,1.58,0,lt,world.anim,0.8,CHAPEL_THEME(t));
      const sh0=B(0.08,0.9,0.05,0x6a4a2a,-1.3,0,0.8,g); sh0.rotation.z=0.25; B(0.3,0.04,0.24,0x5a5a62,-1.42,0.0,0.8,g);   /* a shovel left leaning by it */
      shade(g); MOUTH[t]={x:mx+fx*1.9,z:mz+fz*1.9,face};
      const dug=()=>!!(GAME.S.cata&&GAME.S.cata[t]&&GAME.S.cata[t].dug)||cleansed(t), showDrift=()=>{ drift.visible=!dug(); door.visible=!dug(); };
      showDrift(); let digging=false;
      const sp={x:mx+fx*1.25,z:mz+fz*1.25,r:1.3,label:ASH?'Clear':'Dig',who:ASH?'A cellar door under the ash':'A crypt door under the snow',action:()=>{ if(dug()){ ENGINE.go('cata'+t+':0'); return; } if(digging) return; digging=true;
        const P=ENGINE.P; P.face=face+Math.PI; ENGINE.hold(2.2,'kneel'); if(typeof AUDIO2D!=='undefined') for(let i=0;i<4;i++) AUDIO2D.noise(null,{dur:0.25,fc:1600,fc1:700,q:0.7,gain:0.1,decay:1.2,delay:i*0.45});
        let u=0; world.anim.push(function dig(t2,dt){ u+=(dt||0.016)/2.0; drift.scale.set(1,Math.max(0.05,1-u),1); drift.position.y=-0.3*u; if(u>=1){ world.anim.splice(world.anim.indexOf(dig),1); GAME.S.cata=GAME.S.cata||{}; const c=GAME.S.cata[t]=GAME.S.cata[t]||{v:2}; c.dug=true; GAME.save(); drift.scale.set(1,1,1); drift.position.y=0; showDrift(); digging=false;
          UI.toast(ASH?'🔥 You shovel the ash clear, coughing — and the cellar door swings in on a stair going down, into the heat.':'❄ You dig the drift clear with your hands and the old shovel — and the crypt door swings in on a stair going down.',2800); } }); }};
      world.spots.push(sp); world.anim.push(()=>{ sp.label=dug()?'Descend':ASH?'Clear':'Dig'; });
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.35&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='barrow'||CF.entrance==='ossuary'){ const BW=CF.entrance==='barrow';
      /* V174: Shadowmere's way down — a barrow of the old knights out in the marsh grass, its stone door sealed: it opens to a bell.
         Hellgate's — the pilgrims' ossuary by the cathedral wall, its door sealed with a round stone and an iron ring: a crook drags it clear */
      const door=group(0,0,0,g); let ring=null;
      if(BW){ const mound=new THREE.Mesh(new THREE.SphereGeometry(1,18,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x4a5a36})); mound.scale.set(2.6,1.7,3.4); mound.position.set(0,-0.1,-2.2); g.add(mound);
        for(let i=0;i<14;i++){ const tf=Cy(0.02,0.04,0.3+hsh(i,2)*0.3,4,i%2?0x6a7a42:0x5a6a3a,(hsh(i,1)-0.5)*4.4,0.6+hsh(i,3)*0.9,-2.2+(hsh(i,4)-0.5)*5,g); tf.rotation.z=(hsh(i,5)-0.5)*0.6; }   /* reeds and long grass on it */
        [-0.75,0.75].forEach(o2=>B(0.42,2.0,0.5,0x3a3a42,o2,0,0.2,g)); B(2.1,0.36,0.6,0x34343c,0,2.0,0.2,g); B(0.5,0.08,0.06,0x8a7ac8,0,2.12,0.52,g); B(0.08,0.3,0.06,0x8a7ac8,0,2.0,0.52,g);   /* the portal of black stone, a cross cut in the lintel */
        B(1.06,1.9,0.18,0x2a2a32,0,0,0.12,door); const seal=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.03,6,18),mt(0x6a5a9a)); seal.position.set(0,1.1,0.22); door.add(seal); B(0.04,0.3,0.03,0x6a5a9a,0,0.95,0.22,door); B(0.2,0.04,0.03,0x6a5a9a,0,1.06,0.22,door);
        B(1.06,1.9,0.05,0x060608,0,0,0.0,g);
        const bp=group(1.55,0,0.7,g); Cy(0.07,0.09,2.0,6,0x3a2a1e,0,0,0,bp); B(0.5,0.07,0.07,0x3a2a1e,-0.2,1.95,0,bp); B(0.03,0.2,0.03,0x2a2a30,-0.38,1.78,0,bp);   /* an empty bell-bracket by the door */
        for(let i=0;i<3;i++) B(0.9,0.08,0.3,0x4a4a52,0,-0.02-i*0.01,0.6+i*0.28,g); }
      else { B(2.6,2.2,1.8,0x3a2e2a,0,0,-0.6,g); const rf4=prism(2.9,0.7,2.1,0x241c1a); rf4.position.set(0,2.2,-0.6); g.add(rf4); B(0.12,0.55,0.12,0xd8b048,0,2.9,-0.6,g); B(0.38,0.1,0.12,0xd8b048,0,3.15,-0.6,g);
        for(let i=0;i<6;i++){ const nk=B(0.26,0.22,0.06,0x0e0a0a,-1.0+i*0.4,1.62,0.31,g); Sp(0.07,0xe8dcc0,-1.0+i*0.4,1.68,0.33,g); }   /* the niche frieze over the door: the pilgrims' skulls, one in each, kept clean */
        [-0.62,0.62].forEach(o2=>B(0.24,1.9,0.24,0x4a3c36,o2,0,0.32,g)); B(1.5,0.2,0.3,0x4a3c36,0,1.32,0.32,g); B(1.0,1.3,0.05,0x060406,0,0,0.3,g);
        const st2=new THREE.Mesh(new THREE.CylinderGeometry(0.66,0.66,0.26,20),new THREE.MeshLambertMaterial({color:0x6a605a})); st2.rotation.x=Math.PI/2; st2.position.set(0,0.66,0.48); door.add(st2);
        ring=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.03,6,14),mt(0x4a4a52)); ring.position.set(0,0.66,0.63); door.add(ring);
        const lt=group(-1.4,0,0.8,g); Cy(0.04,0.05,1.5,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.5,0,lt); themeFlame(0,1.58,0,lt,world.anim,0.8,CHAPEL_THEME(t));
        for(let i=0;i<3;i++) B(1.0,0.08,0.28,0x5a4e48,0,-0.02-i*0.01,0.75+i*0.26,g); }
      g.add(door); shade(g); MOUTH[t]={x:mx+fx*2.0,z:mz+fz*2.0,face};
      const open2=()=>!!(GAME.S.cata&&GAME.S.cata[t]&&GAME.S.cata[t].dug)||cleansed(t), show=()=>{ door.position.set(BW?0:0.9,BW?(open2()?-1.95:0):0,0); door.rotation.z=BW?0:(open2()?-2.2:0); door.visible=!(BW&&open2()); };
      show(); let busy=false;
      const sp={x:mx+fx*1.3,z:mz+fz*1.3,r:1.3,label:'Look',who:BW?'The knights’ barrow':'The pilgrims’ ossuary',action:()=>{ if(open2()){ ENGINE.go('cata'+t+':0'); return; } if(busy) return;
        if(BW&&!hasBell()){ ENGINE.speak('The knights’ barrow',['A long mound of marsh grass, and in its end a door of black stone with a seal cut in it — a sword, and a crown over it.','Beside it an iron bracket on a post, with nothing hanging from it. The door has no handle and no keyhole.']); return; }
        if(!BW&&!hasCrook()){ ENGINE.speak('The pilgrims’ ossuary',['A charnel house of dark stone, its door stopped with a great round stone. An iron ring is set in the face of it, too heavy to pull by hand.']); return; }
        busy=true; const P=ENGINE.P; P.face=face+Math.PI; ENGINE.hold(1.8);
        if(BW){ if(typeof AUDIO2D!=='undefined'&&AUDIO2D.tone) [523,784,659].forEach((f,i)=>AUDIO2D.tone(null,{f0:f,f1:f*0.99,dur:2.2,type:'sine',gain:0.1,delay:i*0.09,decay:1.8})); }
        else if(typeof SFX!=='undefined') SFX.play('swing','light');
        let u=0; world.anim.push(function op(t2,dt){ u+=(dt||0.016)/1.6; if(BW){ door.position.y=-1.95*Math.min(1,Math.max(0,u-0.3)/0.7); } else { door.position.x=0.9*Math.min(1,u); door.rotation.z=-2.2*Math.min(1,u); }
          if(u>=1){ world.anim.splice(world.anim.indexOf(op),1); GAME.S.cata=GAME.S.cata||{}; const c=GAME.S.cata[t]=GAME.S.cata[t]||{v:2}; c.dug=true; GAME.save(); show(); busy=false; if(typeof AUDIO2D!=='undefined') AUDIO2D.noise(null,{dur:0.8,fc:240,fc1:90,q:0.6,gain:0.18,decay:1.2});
            UI.toast(BW?'🔔 The note goes out over the marsh — and the black door sinks into the ground, slow, on a stair going down.':'🪝 The crook catches the ring — you lean back, and the seal-stone rolls aside on a stair going down.',2800); } }); }};
      world.spots.push(sp); world.anim.push(()=>{ sp.label=open2()?'Descend':BW?(hasBell()?'Ring':'Look'):(hasCrook()?'Hook':'Look'); });
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz), dm=Math.hypot(tx-(mx-fx*2.2),tz-(mz-fz*2.2)); if((d<1.3&&d<Math.hypot(fx2-mx,fz2-mz))||(BW&&dm<2.6&&dm<Math.hypot(fx2-(mx-fx*2.2),fz2-(mz-fz*2.2)))) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='well'){   /* V166: Dusthaven's way down: the old town well in the market square, run dry, a rope ladder down its shaft */
      const curb=new THREE.Mesh(new THREE.CylinderGeometry(0.95,1.02,0.75,18,1,true),new THREE.MeshLambertMaterial({color:0xc8a878,side:THREE.DoubleSide})); curb.position.y=0.375; g.add(curb);
      const lip=new THREE.Mesh(new THREE.TorusGeometry(0.98,0.1,6,22),mt(0xd8bc8a)); lip.rotation.x=Math.PI/2; lip.position.y=0.76; g.add(lip);
      const hole=new THREE.Mesh(new THREE.CircleGeometry(0.9,18),new THREE.MeshBasicMaterial({color:0x080604})); hole.rotation.x=-Math.PI/2; hole.position.y=0.5; g.add(hole);
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; const st=B(0.34,0.2,0.16,i%2?0xb89868:0xc8a878,Math.sin(a)*1.0,0.1+(i%3)*0.22,Math.cos(a)*1.0,g); st.rotation.y=a; }
      [-1,1].forEach(sd=>B(0.14,1.9,0.14,0x6a4a2a,sd*0.95,0.6,0,g)); B(2.1,0.12,0.14,0x6a4a2a,0,2.45,0,g); const drum=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.8,10),mt(0x5a3e24)); drum.rotation.z=Math.PI/2; drum.position.y=2.2; g.add(drum);
      const roof=prism(2.4,0.7,1.2,0x9a6a3a); roof.position.set(0,2.5,0); roof.rotation.y=Math.PI/2; g.add(roof);
      Cy(0.012,0.012,1.9,4,0x9a8a62,0.1,0.4,0,g); const bk=Cy(0.13,0.1,0.22,10,0x6a4a2a,0.1,0.3,0,g);
      [-0.2,0.2].forEach(o2=>Cy(0.015,0.015,1.0,4,0x9a8a62,o2,-0.2,0.86,g)); for(let i=0;i<3;i++) B(0.44,0.035,0.05,0x7a5a32,0,0.0+i*0.28,0.88,g);   /* the rope ladder over the lip */
      const jar=group(1.4,0,0.6,g); const jb=Sp(0.24,0xb0683a,0,0.3,0,jar,10,8); jb.scale.y=1.2; Cy(0.08,0.12,0.16,8,0xb0683a,0,0.58,0,jar);
      const lt=group(-1.3,0,0.7,g); Cy(0.04,0.05,1.5,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.5,0,lt); themeFlame(0,1.58,0,lt,world.anim,0.8,CHAPEL_THEME(t));
      shade(g); MOUTH[t]={x:mx+fx*1.9,z:mz+fz*1.9,face};
      world.spots.push({x:mx+fx*1.2,z:mz+fz*1.2,r:1.2,label:'Climb down',who:'The dry well',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.3&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='falls'){   /* V204: Crystalpeak's way down: a waterfall dropping off a spur of the mountain into a pool, and behind the
      falling water a cave mouth in the rock — you walk in along the wet ledge, under the spray, and the stair goes down into the crypts */
      const H=(CS&&CS.h)||5, ice=0xd8eaf6;
      const wc=document.createElement('canvas'); wc.width=64; wc.height=256; const w2=wc.getContext('2d'); w2.fillStyle='rgba(200,230,250,0.55)'; w2.fillRect(0,0,64,256);
      for(let i=0;i<70;i++){ w2.fillStyle=`rgba(255,255,255,${0.35+Math.random()*0.5})`; w2.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*3,10+Math.random()*40); }
      const wt=new THREE.CanvasTexture(wc); wt.wrapS=wt.wrapT=THREE.RepeatWrapping; wt.repeat.set(2,H/3);
      const wm=new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0.82,side:THREE.DoubleSide,depthWrite:false});
      const sheet=new THREE.Mesh(new THREE.PlaneGeometry(2.6,H+0.4),wm); sheet.position.set(-0.3,(H+0.4)/2,0.05); g.add(sheet);
      const lip=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.2),wm); lip.rotation.x=-Math.PI/2+0.12; lip.position.set(-0.3,H+0.35,-1.05); g.add(lip);   /* the stream running to the edge above */
      B(1.5,1.9,0.12,0x050608,0.1,0,-0.47,g); const ar=new THREE.Mesh(new THREE.CircleGeometry(0.75,14,0,Math.PI),mt(0x050608)); ar.position.set(0.1,1.9,-0.405); g.add(ar);   /* the cave mouth in the rock */
      for(let i=0;i<9;i++){ const a=i/8*Math.PI, r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.3,0),mt(0x7e786c)); r.position.set(0.1+Math.cos(a)*0.95,0.1+Math.sin(a)*2.0,-0.4); g.add(r); }
      const pool=new THREE.Mesh(new THREE.CircleGeometry(1.5,20),new THREE.MeshPhongMaterial({color:0x4a8ab8,transparent:true,opacity:0.85,shininess:60})); pool.rotation.x=-Math.PI/2; pool.position.set(-0.6,0.05,1.25); g.add(pool);
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.28+hsh(i,t)*0.15,0),mt(i%2?0x8a8478:0x6e6a62)); r.position.set(-0.6+Math.cos(a)*1.6,0.1,1.25+Math.sin(a)*1.6); if(Math.cos(a)>0.6&&Math.sin(a)<0.3) continue; g.add(r); }
      for(let i=0;i<4;i++) B(0.6,0.1,0.5,0x8a857a,1.2-i*0.28,0.02,1.6-i*0.55,g);   /* the wet stepping-stones round the pool to the ledge behind the water */
      for(let i=0;i<5;i++){ const ic=Cy(0.02,0.07,0.35+hsh(i,2)*0.3,5,ice,-1.4+i*0.55,H-0.5,-0.42,g); ic.rotation.x=Math.PI; }   /* icicles on the lip */
      const mist=[]; for(let i=0;i<8;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(0.45,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.18,depthWrite:false})); g.add(m); mist.push(m); }
      const blue=new THREE.PointLight(0x8ab8ff,0.6,4); blue.position.set(0.1,1.0,-0.2); g.add(blue);
      world.anim.push(tt=>{ wt.offset.y=(tt*1.6)%1; mist.forEach((m,i)=>{ const u=(tt*0.35+i/8)%1; m.position.set(-0.3+(hsh(i,5)-0.5)*2.2,0.2+u*1.2,0.5+u*0.6); m.material.opacity=0.22*(1-u); m.scale.setScalar(0.6+u); }); });
      shade(g); sheet.castShadow=false; lip.castShadow=false; MOUTH[t]={x:mx+fx*2.6,z:mz+fz*2.6,face};
      world.spots.push({x:mx+fx*0.15,z:mz+fz*0.15,r:1.1,label:'Descend',who:CS&&CS.name||'Behind the falls',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const px=mx+Math.cos(face)*-0.6+Math.sin(face)*1.25, pz=mz-Math.sin(face)*-0.6+Math.cos(face)*1.25, base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-px,tz-pz); if(d<1.45&&d<Math.hypot(fx2-px,fz2-pz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='circle'){   /* V202: Thornwood's way down: the Old Stones — a ring of standing stones in the deep wood, older than the village, round a
      sunken stone well with a stair going down it (the woodsmen carried their dead out here, and down, into the root-crypts) */
      const ST=[0x8a8678,0x7a776c,0x948f80,0x6e6c62], LI=[0x7a8a5a,0x8a9a62,0x6a7a4a]; const STONES=[];
      const N=11, RR=4.3; for(let i=0;i<N;i++){ const a=i/N*Math.PI*2+0.15, lx=Math.sin(a)*RR, lz=Math.cos(a)*RR; if(Math.abs(lx)<1.6&&lz>2.5) continue;   /* the ring opens where the trail comes in */
        const fallen=i===7, h=fallen?0.6:(i===2||i===3)?2.9:1.9+hsh(i,t)*1.3, w=0.7+hsh(t,i)*0.35, sg=group(lx,0,lz,g); sg.rotation.y=-a+(hsh(i,3)-0.5)*0.3;
        const s=B(w,h,0.45+hsh(i,5)*0.15,ST[i%4],0,-0.15,0,sg); if(fallen){ s.rotation.z=Math.PI/2*0.92; s.position.set(0.9,0.3,0); } else { s.rotation.z=(hsh(i,9)-0.5)*0.14; s.rotation.x=(hsh(9,i)-0.5)*0.1; }
        const cap=B(w*0.86,0.18,0.4,ST[(i+1)%4],0,h-0.2,0,sg); cap.visible=!fallen; Sp(0.22,LI[i%3],(hsh(i,2)-0.5)*w*0.6,h*0.35+hsh(2,i)*h*0.4,0.24,sg,6,5).scale.z=0.35;
        if(!fallen){ B(0.06,0.42,0.02,0x4a4840,0,h*0.45,0.25,sg); B(0.26,0.06,0.02,0x4a4840,0,h*0.45+0.28,0.25,sg); }   /* a cross cut into it, later than the stone */
        const wx=mx+Math.cos(face)*lx+Math.sin(face)*lz, wz=mz-Math.sin(face)*lx+Math.cos(face)*lz; STONES.push({x:wx,z:wz,r:fallen?0.9:0.55}); }
      [[2,3]].forEach(([i0,i1])=>{ const a0=i0/N*Math.PI*2+0.15, a1=i1/N*Math.PI*2+0.15, ax=(Math.sin(a0)+Math.sin(a1))/2*RR, az=(Math.cos(a0)+Math.cos(a1))/2*RR, li=B(2.9,0.36,0.6,ST[2],ax*0.97,2.62,az*0.97,g); li.rotation.y=-(a0+a1)/2+Math.PI/2; });   /* one pair still carries its lintel */
      // the well: a low round parapet of fitted stone, a gap in it toward the trail with a stair going down into the dark
      const WR=1.75, pm=mt(0x8e8a7c); for(let i=0;i<20;i++){ const a=i/20*Math.PI*2, lx=Math.sin(a)*WR, lz=Math.cos(a)*WR; if(lz>1.2&&Math.abs(lx)<0.7) continue; const bk=B(0.62,0.55,0.4,i%2?0x8e8a7c:0x7e7a6e,lx,0,lz,g); bk.rotation.y=a; }
      const pit=new THREE.Mesh(new THREE.CircleGeometry(WR-0.18,24),new THREE.MeshBasicMaterial({color:0x040404})); pit.rotation.x=-Math.PI/2; pit.position.y=0.04; g.add(pit);
      const inner=new THREE.Mesh(new THREE.CylinderGeometry(WR-0.2,WR-0.35,0.5,24,1,true),new THREE.MeshLambertMaterial({color:0x3a3832,side:THREE.BackSide})); inner.position.y=0.3; g.add(inner);
      for(let i=0;i<5;i++) B(0.95,0.09,0.32,0x8a857a,0,0.48-i*0.1,1.75-i*0.3,g);   /* the stair going down over the lip */
      const mist=new THREE.Mesh(new THREE.CircleGeometry(WR-0.3,20),new THREE.MeshBasicMaterial({color:0x8ab0e0,transparent:true,opacity:0.12,depthWrite:false})); mist.rotation.x=-Math.PI/2; mist.position.y=0.12; g.add(mist);
      world.anim.push(tt=>{ mist.material.opacity=0.08+0.06*Math.sin(tt*0.9); mist.rotation.z=tt*0.05; });
      const lt=group(1.3,0,2.4,g); Cy(0.04,0.05,1.4,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.4,0,lt); themeFlame(0,1.48,0,lt,world.anim,0.8,CHAPEL_THEME(t));
      shade(g); MOUTH[t]={x:mx+fx*2.9,z:mz+fz*2.9,face};
      world.spots.push({x:mx+fx*2.0,z:mz+fz*2.0,r:1.1,label:'Descend',who:CS&&CS.name||'The Old Stones',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<WR+0.35&&d<Math.hypot(fx2-mx,fz2-mz)) return false;
          for(const s of STONES){ const e=Math.hypot(tx-s.x,tz-s.z); if(e<s.r+0.25&&e<Math.hypot(fx2-s.x,fz2-s.z)) return false; } return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='yew'){   /* V161: Thornwood's way down: an old yew split open at its roots, a stair going down between them */
      const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.4,3.2,10),mt(0x4a3422)); tr.position.set(0,1.6,-0.6); g.add(tr);
      const cr=new THREE.Mesh(new THREE.SphereGeometry(2.4,10,8),mt(0x2a4a22)); cr.scale.set(1.1,0.8,1.1); cr.position.set(0,4.0,-0.6); g.add(cr); const cr2=new THREE.Mesh(new THREE.SphereGeometry(1.6,9,7),mt(0x24401e)); cr2.position.set(0.9,4.8,-0.2); g.add(cr2);
      B(1.0,1.3,0.3,0x060504,0,0,0.62,g); for(let i=0;i<7;i++){ const a=(i/7)*Math.PI*2, rr=Cy(0.14,0.26,1.6,6,0x4a3422,Math.cos(a)*1.2,0.2,-0.6+Math.sin(a)*1.2,g); rr.rotation.set(Math.sin(a)*1.1,0,-Math.cos(a)*1.1); }
      for(let i=0;i<3;i++) B(0.9,0.1,0.28,0x6a6458,0,0.22-i*0.07,0.9-i*0.22,g);
      const lt=group(0.9,0,0.9,g); Cy(0.04,0.05,1.4,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.4,0,lt); themeFlame(0,1.48,0,lt,world.anim,0.8,CHAPEL_THEME(t));
      shade(g); MOUTH[t]={x:mx+fx*1.7,z:mz+fz*1.7,face};
      world.spots.push({x:mx+fx*1.05,z:mz+fz*1.05,r:1.1,label:'Descend',who:'The yew’s roots',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.4&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='seacave'){   /* V158: Saltmere's way down: a sea-stair cut into a knoll of rock by the churchyard wall, nets drying on posts, a lantern */
      const kn=new THREE.Mesh(new THREE.SphereGeometry(1.7,10,6,0,Math.PI*2,0,Math.PI/2),mt(0x6e6a62)); kn.scale.set(1.05,0.75,1.0); kn.position.set(0,0,-0.5); g.add(kn); B(2.6,1.0,1.6,0x7a766c,0,0,-0.7,g);
      B(1.3,1.5,0.1,0x060808,0,0.0,0.64,g); [-0.72,0.72].forEach(o2=>B(0.26,1.7,0.3,0x8a857a,o2,0,0.66,g)); B(1.7,0.3,0.34,0x8a857a,0,1.6,0.66,g);
      for(let i=0;i<4;i++) B(1.1,0.1,0.3,0x8a857a,0,0.3-i*0.08,0.9-i*0.25,g);
      [-1.2,1.2].forEach(o2=>{ Cy(0.05,0.06,1.4,6,0x5a3e24,o2,0,1.3,g); }); const nc=document.createElement('canvas'); nc.width=nc.height=64; const g2=nc.getContext('2d'); g2.strokeStyle='rgba(200,184,150,0.9)'; g2.lineWidth=1.5; for(let i=0;i<=64;i+=8){ g2.beginPath(); g2.moveTo(i,0); g2.lineTo(i,64); g2.stroke(); g2.beginPath(); g2.moveTo(0,i); g2.lineTo(64,i); g2.stroke(); }
      const net=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.0),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(nc),transparent:true,side:THREE.DoubleSide,depthWrite:false})); net.position.set(0,0.85,1.3); g.add(net);
      const boat=group(1.7,0,-0.1,g); boat.rotation.y=0.4; B(0.6,0.3,1.6,0x5a3e24,0,0,0,boat); B(0.5,0.08,1.4,0x3a2a1a,0,0.3,0,boat);
      const lt=group(-1.6,0,0.6,g); Cy(0.04,0.05,1.6,6,0x3a3a3a,0,0,0,lt); B(0.16,0.2,0.16,0x2a2a30,0,1.6,0,lt); themeFlame(0,1.68,0,lt,world.anim,0.8,CHAPEL_THEME(t));
      shade(g); MOUTH[t]={x:mx+fx*1.7,z:mz+fz*1.7,face};
      if(CS&&CS.arch){ const [ax,az,aw]=CS.arch, ar=group(ax,0,az,world.scene), rk=mt(0x6a655c);   /* V199: the arch of the Gull Head over the channel into the Grotto */
        [-1,1].forEach(sd=>{ const p2=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.3,4.2,7),rk); p2.position.set(sd*aw*0.5,1.9,0); ar.add(p2); });
        const sp=new THREE.Mesh(new THREE.TorusGeometry(aw*0.5,0.85,6,12,Math.PI),rk); sp.position.y=3.4; sp.scale.set(1,0.75,1.4); ar.add(sp); const cap=new THREE.Mesh(new THREE.SphereGeometry(1.4,8,5),rk); cap.position.y=4.3; cap.scale.set(aw*0.6,0.6,1.3); ar.add(cap); shade(ar); }
      world.spots.push({x:mx+fx*1.05,z:mz+fz*1.05,r:1.1,label:'Descend',who:CS&&CS.name||'The sea-stair',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.3&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    if(CF.entrance==='adit'){   /* V156: Ironhold's way down: an old mine adit cut into a knoll of rock, timbered, its rails running in under a lantern */
      B(2.6,1.9,2.4,0x6a625a,0,-0.1,-0.4,g); const kn=new THREE.Mesh(new THREE.SphereGeometry(1.6,10,6,0,Math.PI*2,0,Math.PI/2),mt(0x5e5850)); kn.scale.set(1.0,0.7,0.95); kn.position.set(0,1.7,-0.4); g.add(kn);
      B(1.2,1.55,0.1,0x080606,0,0.05,0.82,g); [-0.62,0.62].forEach(o2=>B(0.18,1.7,0.18,0x5a3e24,o2,0,0.84,g)); B(1.5,0.2,0.24,0x5a3e24,0,1.7,0.84,g); B(0.16,0.16,0.6,0x5a3e24,0,1.86,0.66,g);
      [-0.22,0.22].forEach(o2=>B(0.05,0.04,2.4,0x5a5a62,o2,0.01,1.6,g)); for(let i=0;i<6;i++) B(0.64,0.03,0.12,0x4a3220,0,0,0.7+i*0.4,g);
      const cart=group(0.0,0,2.3,g); B(0.62,0.38,0.5,0x5a4a3a,0,0.1,0,cart); for(let i=0;i<4;i++) Sp(0.1,0x2a2622,(i%2-0.5)*0.24,0.5,(i>1?0.1:-0.1),cart);
      if(CS&&CS.grate){   /* V199: the Deepcut — grated and blessed by the Elders long ago; the grate bent outward, from inside; a cold light far in */
        const gr=group(0,0,0.92,g), im=0x3a3632; for(let i=-2;i<=2;i++){ const bar=B(0.05,1.5,0.05,im,i*0.24,0,0,gr); bar.rotation.x=Math.abs(i)<=1?-0.5+Math.abs(i)*0.22:0; bar.position.z=Math.abs(i)<=1?0.28-Math.abs(i)*0.12:0; }
        B(1.15,0.06,0.06,im,0,1.45,0,gr); const lo=B(1.15,0.06,0.06,im,0,0.2,0.32,gr); lo.rotation.y=0.12;
        const cr=group(0,1.95,0.98,g); B(0.08,0.6,0.06,0x4a3220,0,0,0,cr); B(0.36,0.08,0.06,0x4a3220,0,0.38,0,cr);
        [[-0.75,0.3],[0.75,0.5]].forEach(([ox,oy])=>{ const bd=B(0.12,0.9,0.05,0x5a4228,ox,oy,0.95,g); bd.rotation.z=ox<0?0.5:-0.4; });   // the boards they nailed across it, torn and hanging
        const lt=group(0,0.9,-0.6,g); themeFlame(0,0,0,lt,world.anim,0.55,CHAPEL_THEME(t)); }
      else { const lt=group(0.5,1.55,1.0,g); B(0.12,0.18,0.12,0x2a2a30,0,0,0,lt); themeFlame(0,0.08,0,lt,world.anim,0.8,CHAPEL_THEME(t)); }
      shade(g); MOUTH[t]={x:mx+fx*1.7,z:mz+fz*1.7,face};
      world.spots.push({x:mx+fx*1.05,z:mz+fz*1.05,r:1.1,label:'Descend',who:CS&&CS.name||'The old mine adit',action:()=>{ ENGINE.go('cata'+t+':0'); }});
      { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.3&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }
      return {x:mx,z:mz,mouth:MOUTH[t]}; }
    B(1.9,0.18,2.1,st1,0,-0.05,0,g); B(1.7,1.9,1.7,st0,0,0.1,-0.1,g); const roof=prism(2.0,0.7,2.0,rf); roof.position.set(0,2.0,-0.1); g.add(roof); B(0.12,0.5,0.12,0xd8c890,0,2.6,-0.1,g); B(0.34,0.1,0.12,0xd8c890,0,2.86,-0.1,g);
    B(0.9,1.4,0.06,0x0a0808,0,0.18,0.76,g); [-0.52,0.52].forEach(o2=>B(0.18,1.7,0.18,st1,o2,0.1,0.78,g)); B(1.2,0.22,0.22,st1,0,1.72,0.78,g);
    for(let i=0;i<5;i++){ const bar=B(0.04,1.3,0.04,0x2a2a30,0,0.2,0,g); bar.position.x=-0.9-i*0.02; bar.position.z=0.84+i*0.12; }   // the gate, standing open (drawn back to one side)
    [-0.75,0.75].forEach(o2=>{ Cy(0.05,0.06,0.18,6,0xf0e8d0,o2,0.1,1.05,g); themeFlame(o2,0.34,1.05,g,world.anim,1.2,CHAPEL_THEME(t)); });
    for(let i=0;i<7;i++){ const sd=i%2?1:-1, iv=Sp(0.16+hsh(i,3)*0.1,0x3e6a32,sd*(0.86+hsh(i,1)*0.06),0.2+hsh(i,2)*1.7,-0.1+(hsh(i,4)-0.5)*1.2,g); iv.scale.x=0.35; }   // ivy up the side walls
    shade(g);
    MOUTH[t]={x:mx+fx*1.7,z:mz+fz*1.7,face};
    world.spots.push({x:mx+fx*1.05,z:mz+fz*1.05,r:1.1,label:'Descend',who:'The mausoleum',action:()=>{ ENGINE.go('cata'+t+':0'); }});
    { const base=world.canMove; world.canMove=(fx2,fz2,tx,tz)=>{ const d=Math.hypot(tx-mx,tz-mz); if(d<1.2&&d<Math.hypot(fx2-mx,fz2-mz)) return false; return base(fx2,fz2,tx,tz); }; }   // its walls are solid
    return {x:mx,z:mz,mouth:MOUTH[t]}; }
  // where the nave's stair comes down: the cell in front of the first level's N
  function naveAt(t){ const R=LV[t]&&LV[t][0].rows; if(!R) return null; for(let y=0;y<R.length;y++){ const x=R[y].indexOf('N'); if(x>=0) return {x:x+0.5,z:y+1.6}; } return null; }
  const tools=()=>({staff:hasCrook(),hammer:hasHammer(),bell:hasBell(),lantern:hasLantern(),mirror:hasMirror(),rope:hasRope(),horn:hasHorn(),shield:hasShield()});   /* V175: for the wilds */
  return { attach, get mouth(){ return MOUTH[0]; }, mouthOf:t=>MOUTH[t], naveAt, cfg:t=>CFG[t]||CFG[0], LV, has:t=>!!LV[t], tools };
})();
try{ window.CATACOMB=CATACOMB; }catch(e){}
