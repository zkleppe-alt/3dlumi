"""Pack the King James Version (1769 text, public domain; from the npm package `kjv` by farskipper, data/vendor/kjv) into
data/kjv.gz.b64: gzip of JSON {b:[book names], t:[[ [verse, …] per chapter ] per book]} — '#' marks a new paragraph, [..] italics."""
import json, gzip, base64, re, os
H = os.path.dirname(os.path.abspath(__file__)) + "/.."
v = json.load(open(H + "/data/vendor/kjv/verses-1769.json", encoding="utf-8"))
books, T = [], {}
for k, txt in v.items():
    m = re.match(r"^(.+) (\d+):(\d+)$", k); b, c, n = m.group(1), int(m.group(2)), int(m.group(3))
    if b not in T: books.append(b); T[b] = []
    while len(T[b]) < c: T[b].append([])
    ch = T[b][c - 1]
    while len(ch) < n - 1: ch.append("")
    ch.append(txt.strip())
out = {"b": books, "t": [T[b] for b in books]}
raw = json.dumps(out, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
gz = gzip.compress(raw, 9, mtime=0)
open(H + "/data/kjv.gz.b64", "w").write(base64.b64encode(gz).decode())
print(len(books), "books,", sum(len(c) for b in out["t"] for c in b), "verses,", len(raw) // 1024, "KB →", len(gz) // 1024, "KB gz")
