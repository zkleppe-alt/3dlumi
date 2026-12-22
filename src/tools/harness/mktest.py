# dist/luminar.html -> dist/test2.html: the same page with window.__T exposing every top-level CONST (ENGINE, GAME, UI, INTRO, BETA...)
import re, os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','dist')+'/'
import os
s=open(os.environ.get('SRC',D+'luminar.html')).read()
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
names=sorted(set(re.findall(r'\nconst ([A-Z][A-Z0-9_]*)=',s)))+['buildWorld','addPerson','person','castPerson','villagerPerson','horseModel']
i=s.rfind('\n})();\n</script>')
exp='\ntry{ window.__T={'+','.join(f'get {n}(){{ return typeof {n}!=="undefined"?{n}:undefined; }}' for n in names)+'}; }catch(e){ console.error("T",e); }'
s=s[:i]+exp+s[i:]
open(os.environ.get('DST',D+'test2.html'),'w').write(s)
print(len(names))
