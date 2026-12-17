"""One-off: extract the New Testament's word-level tagging from the CrossWire KJV (OSIS, Strong's-tagged), as published in the
npm package @metaxia/scriptures-source-crosswire-kjv 2.1.0 (code MIT; KJV text public domain; CrossWire's markup under its
"General Public License for distribution for any purpose"). Writes data/vendor/crosswire-kjv/nt_tagged.json.gz:
  [ book (27) ][ chapter ][ verse ] = [ [word text, "G#,G#", "trform,trform"], … ]
Usage: python3 tools/kjv_tagged_extract.py <path to the package's data/crosswire-KJV>"""
import json, gzip, os, sys, re
src = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)) + "/.."
NT = ['Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev']
out = []
for b in NT:
    bd = os.path.join(src, b); chs = sorted((int(c) for c in os.listdir(bd) if c.isdigit())); B = []
    for c in chs:
        cd = os.path.join(bd, str(c)); vs = sorted(int(v[:-5]) for v in os.listdir(cd) if v.endswith('.json')); C = []
        for v in range(1, max(vs) + 1):
            p = os.path.join(cd, f"{v}.json")
            if not os.path.exists(p): C.append([]); continue
            d = json.load(open(p, encoding="utf-8")); W = []
            for w in d.get("words", []):
                lem = w.get("lemma") or ""; tr = re.findall(r"lemma\.TR:(\S+)", lem)
                W.append([w.get("text", ""), ",".join(w.get("strongs") or []), ",".join(tr)])
            C.append(W)
        B.append(C)
    out.append(B)
dst = os.path.join(H, "data", "vendor", "crosswire-kjv", "nt_tagged.json.gz")
open(dst, "wb").write(gzip.compress(json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode(), 9, mtime=0))
print(dst, os.path.getsize(dst) // 1024, "KB")
