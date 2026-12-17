"""Link the King James New Testament's English words to the Greek words the game teaches (Old Man Mario's lessons and the
Tower School), from the CrossWire KJV's Strong's tagging (data/vendor/crosswire-kjv/nt_tagged.json.gz, made by
tools/kjv_tagged_extract.py). Writes data/kjv_greek.gz.b64 (gzip, base64), injected as KJV_GK:
  {voc:[[strong, lemma, translit, meaning, lesson], …], f:[forms seen in the text], v:{"b.c.v":[[token, voc, form], …]}}
A token is the verse's own word number in the reader's text (tools/kjv_pack.py's: '#' stripped, split on single spaces).
Hebrew: when the game teaches Hebrew words, the Old Testament can be linked the same way (H numbers)."""
import json, gzip, base64, re, os, difflib
H = os.path.dirname(os.path.abspath(__file__)) + "/.."
# [Strong's, lemma, transliteration, meaning as the lesson taught it, lesson]
VOC = [
 ["G2316","θεός","theos","God","l3"],["G3056","λόγος","logos","word","l3"],["G746","ἀρχή","archē","beginning","l3"],["G2424","Ἰησοῦς","Iēsous","Jesus","l3"],
 ["G5547","Χριστός","Christos","Christ, the Anointed One","l3"],["G2962","κύριος","kyrios","Lord, master","l3"],["G444","ἄνθρωπος","anthrōpos","man, person","l3"],
 ["G26","ἀγάπη","agapē","love","l3"],["G4151","πνεῦμα","pneuma","spirit, breath, wind","l3"],["G2889","κόσμος","kosmos","world","l3"],["G2222","ζωή","zōē","life","l3"],
 ["G5457","φῶς","phōs","light","l3"],["G5204","ὕδωρ","hydōr","water","l3"],["G2250","ἡμέρα","hēmera","day","l3"],["G266","ἁμαρτία","hamartia","sin","l3"],
 ["G5207","υἱός","huios","son","l4"],["G3772","οὐρανός","ouranos","heaven","l4"],
 ["G1510","εἰμί","eimi","I am (be, is, was)","l5"],
 ["G3004","λέγω","legō","I say","l6"],["G2192","ἔχω","echō","I have","l6"],["G4100","πιστεύω","pisteuō","I believe, trust","l6"],["G1097","γινώσκω","ginōskō","I know","l6"],
 ["G191","ἀκούω","akouō","I hear","l6"],["G991","βλέπω","blepō","I see","l6"],
 ["G5456","φωνή","phōnē","voice","l7"],["G225","ἀλήθεια","alētheia","truth","l7"],["G1391","δόξα","doxa","glory","l7"],["G2588","καρδία","kardia","heart","l7"],["G2041","ἔργον","ergon","work, deed","l7"],
 ["G1096","γίνομαι","ginomai","to come to be, become, be made","l9"],["G1325","δίδωμι","didōmi","to give","l9"],["G4561","σάρξ","sarx","flesh","l9"],
 ["G4653","σκοτία","skotia","darkness","l10"],["G5485","χάρις","charis","grace","l10"],["G4134","πλήρης","plērēs","full","l10"],["G3439","μονογενής","monogenēs","only-begotten, one and only","l10"],
 ["G3962","πατήρ","patēr","father","l10"],["G622","ἀπόλλυμι","apollymi","to perish, be lost","l10"],
 ["G932","βασιλεία","basileia","kingdom","l11"],["G4263","πρόβατον","probaton","sheep","l11"],["G3686","ὄνομα","onoma","name","l11"],
 ["G740","ἄρτος","artos","bread","l12"],["G4594","σήμερον","sēmeron","today","l12"],["G4190","πονηρός","ponēros","evil","l12"],
 ["G863","ἀφίημι","aphiēmi","to forgive, let go","l13"],["G4506","ῥύομαι","rhyomai","to deliver, rescue","l13"],["G190","ἀκολουθέω","akoloutheō","to follow","l13"],
 ["G4336","προσεύχομαι","proseuchomai","to pray","l13"],["G2064","ἔρχομαι","erchomai","to come","l13"],["G37","ἁγιάζω","hagiazō","to hallow, make holy","l13"],
 ["G2307","θέλημα","thelēma","will (what someone wants)","l13"],["G1093","γῆ","gē","earth, land","l13"],["G3986","πειρασμός","peirasmos","temptation, testing","l13"],["G3783","ὀφείλημα","opheilēma","debt","l13"],
 ["G3089","λύω","lyō","to loose","l14"],["G2198","ζάω","zaō","to live","l14"],["G1659","ἐλευθερόω","eleutheroō","to set free","l14"],["G3708","ὁράω","horaō","to see","l14"],
 ["G2564","καλέω","kaleō","to call","l14"],["G3107","μακάριος","makarios","blessed, happy","l14"],["G4166","ποιμήν","poimēn","shepherd","l14"],["G2570","καλός","kalos","good, fine","l14"],
 ["G5590","ψυχή","psychē","life, soul","l14"],["G386","ἀνάστασις","anastasis","resurrection","l14"],["G286","ἀμνός","amnos","lamb","l14"],["G4434","πτωχός","ptōchos","poor","l14"],
 ["G2513","καθαρός","katharos","pure, clean","l14"],["G5087","τίθημι","tithēmi","to lay down, put","l14"],["G4043","περιπατέω","peripateō","to walk","l14"],["G142","αἴρω","airō","to take up, take away","l14"]]
IDX = {v[0]: i for i, v in enumerate(VOC)}
# English words that carry a noun's article or a verb's helper: never the link
STOP = set("the a an of and to unto in that which his he him it its for shall will not with by from as their they them this these those my your thy thine our".split())
BE = set("am is was be are were been being art wast".split())
d = json.loads(gzip.decompress(open(H + "/data/vendor/crosswire-kjv/nt_tagged.json.gz", "rb").read()))
kjv = json.loads(gzip.decompress(base64.b64decode(open(H + "/data/kjv.gz.b64").read())))
NT0 = 39; norm = lambda w: re.sub(r"[^a-z]", "", w.lower())
forms, fidx, V, n, miss = [], {}, {}, 0, 0
for bi, B in enumerate(d):
    for ci, C in enumerate(B):
        for vi, W in enumerate(C):
            try: txt = kjv["t"][NT0 + bi][ci][vi]
            except IndexError: miss += 1; continue
            mine = re.sub(r"^#\s*", "", txt).split(" ")
            a = [norm(t) for t in mine]; b = [norm(w[0]) for w in W]
            mp = {}
            for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
                for k in range(blk.size): mp[blk.b + k] = blk.a + k
            hits = []
            for j, (wt, sg, tr) in enumerate(W):
                if j not in mp or not sg: continue
                sgs = sg.split(","); trs = tr.split(",") if tr else []
                lw = norm(wt)
                for si, s in enumerate(sgs):
                    if s not in IDX: continue
                    if lw in STOP: continue
                    if s == "G1510" and lw not in BE: continue
                    if s != "G1510" and lw in BE: continue
                    f = trs[si] if si < len(trs) else (trs[-1] if trs else "")
                    if f not in fidx: fidx[f] = len(forms); forms.append(f)
                    hits.append([mp[j], IDX[s], fidx[f]]); break
            if hits: V[f"{NT0 + bi}.{ci + 1}.{vi + 1}"] = hits; n += len(hits)
out = {"voc": VOC, "f": forms, "v": V}
raw = json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode()
open(H + "/data/kjv_greek.gz.b64", "w").write(base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode())
print(len(VOC), "words;", n, "links in", len(V), "verses;", len(forms), "forms;", len(raw) // 1024, "KB →", len(gzip.compress(raw, 9)) // 1024, "KB gz; unmatched verses", miss)
# spot checks
for k in ["42.1.1", "42.3.16", "39.6.11"]:
    t = re.sub(r"^#\s*", "", kjv["t"][int(k.split('.')[0])][int(k.split('.')[1]) - 1][int(k.split('.')[2]) - 1]).split(" ")
    print(k, [(t[a], VOC[v][1], forms[f]) for a, v, f in V.get(k, [])])
