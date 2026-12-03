# V328: the side quests' places inside the rebuilt catacombs (every dungeon is now one level, 0, plus its tomb).
# Rewrites SIDEQUEST_DATA's level/at in data/built/head.js and head.orig.js (so biomes.py keeps them); checks each spot
# against the level's rows (plain floor, not walled in). Run after the dungeon generators.
import re, json, sys, os, subprocess
NEW={'q0a':(14,27),'q0b':(49,54),'q0c':(3,30),
     'q1a':(6,45),'q1b':(60,15),'q1c':(45,30),
     'q2a':(25,44),'q2b':(57,38),'q2c':(5,33),
     'q3a':(21,46),'q3b':(16,73),'q3c':(59,28),
     'q4a':(7,44),'q4b':(50,35),'q4c':(14,10),
     'q5a':(22,38),'q5b':(38,50),'q5c':(19,15),
     'q6a':(27,12),'q6b':(64,48),'q6c':(45,6),
     'q7a':(27,12),'q7b':(34,56),'q7c':(43,6),
     'q8a':(27,12),'q8b':(34,63),'q8c':(68,61),
     'q9a':(27,12),'q9b':(54,63),'q9c':(44,6)}
root=os.path.join(os.path.dirname(__file__),'..')
js=subprocess.run(['node','-e',"""
const src=require('fs').readFileSync('%s/engine/catacomb.js','utf8');
const i=src.indexOf('  const LV={'), j=src.indexOf('\\n  };',i);
const LV=eval('('+src.slice(i+'  const LV='.length, j+4).replace(/;\\s*$/,'')+')');
const o={}; for(const t in LV) o[t]=LV[t][0].rows; console.log(JSON.stringify(o));"""%root],capture_output=True,text=True).stdout
ROWS=json.loads(js); bad=0
for q,(x,y) in NEW.items():
    rows=ROWS[q[1]]; c=rows[y][x]; nb=[rows[y+b][x+a] for a,b in ((1,0),(-1,0),(0,1),(0,-1))]
    ok=c=='.' and sum(n not in '#' for n in nb)>=2
    if not ok: bad+=1
    print(q,(x,y),repr(c),''.join(nb),'' if ok else '<-- BAD',file=sys.stderr)
if bad: sys.exit('bad spots: %d'%bad)
for fn in ('data/built/head.js','data/built/head.orig.js'):
    p=os.path.join(root,fn); s=open(p,encoding='utf8').read(); n=0
    for q,(x,y) in NEW.items():
        s,k=re.subn(r'("id":"%s","kind":"\w+",)"level":\d+,"at":\[\d+,\d+\]'%q, r'\1"level":0,"at":[%d,%d]'%(x,y), s); n+=k
    open(p,'w',encoding='utf8').write(s); print(fn,'rewrote',n,file=sys.stderr)
