#!/usr/bin/env python3
"""V329: the demons again, after Breath of the Wild's monsters (Zak: "BotW monsters", the four kinds kept, rigged and
animated). Each is one smooth hide grown from a signed-distance field (smooth union, marching cubes), smoothed and thinned
in Blender (bpy), painted in broad clean colour (back, belly, markings), its horns, teeth and claws set in sharp, its own
ambient occlusion baked in — and now SKINNED: every part of the flesh and every hard part says which bone carries it, and
each vertex takes the bones of the parts it grew from (up to four, by how near it is to each). The bones go out with it.
Written to data/models/demon_models2.js (DEMON2_DATA), read by engine/demons2.js.
Coordinates are the game's (x right, y up, z forward); Blender's are (x, −z, y).
Run: python3 tools/sculpt_demons2.py   (needs bpy, numpy, scikit-image, scipy)"""
import bpy, bmesh, math, json, base64, os, sys
import numpy as np
from mathutils import Vector, Matrix

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
bpy.ops.wm.read_factory_settings(use_empty=True)
SC = bpy.context.scene
B = lambda p: Vector((p[0], -p[2], p[1]))
def B_inv(v): return (v[0], v[2], -v[1])
hexc = lambda h: np.array([((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255])

class Beast:
    def __init__(s, name):
        s.name = name; s.els = []; s.hard = []; s.bones = []; s.bix = {}
        s.meta = {"eyes": [], "glows": [], "veins": [], "wings": None, "head": [0, 1, 0.2]}
        s.marks = set()   # colours painted with dark bands over the back
        s.scars = []      # pale old wounds painted on the hide
    def bone(s, name, parent, p):
        s.bix[name] = len(s.bones); s.bones.append([name, parent, [round(float(v), 4) for v in p]])
    def side(s, name, parent, p):   # a bone each side: name_L at +x, name_R at −x
        for sd, sf in ((1, "_L"), (-1, "_R")): s.bone(name + sf, parent + sf if parent and parent.endswith("_") else parent, (sd * p[0], p[1], p[2]))
    # flesh
    def ball(s, p, r, col, bn, stiff=2.0): s.els.append(("ball", np.array(p, float), r, col, bn, None))
    def ell(s, p, r, sc, col, bn): s.els.append(("ell", np.array(p, float), r, col, bn, np.array(sc, float)))
    def cap(s, a, b, r, col, bn): s.els.append(("cap", np.array(a, float), r, col, bn, np.array(b, float)))
    def chain(s, pts, r0, r1, col, bns):
        n = len(pts) - 1
        for i in range(n): s.cap(pts[i], pts[i + 1], r0 + (r1 - r0) * i / max(1, n - 1), col, bns[i] if isinstance(bns, (list, tuple)) else bns)
    # hard parts
    def cone(s, a, b, r, col, bn, seg=8): s.hard.append(("cone", np.array(a, float), np.array(b, float), r, 0.0, col, seg, bn))
    def horn(s, pts, r0, col, bn, seg=8):
        n = len(pts) - 1
        for i in range(n): s.hard.append(("frus", np.array(pts[i], float), np.array(pts[i + 1], float), r0 * (1 - i / n), r0 * (1 - (i + 1) / n) if i < n - 1 else 0.0, col, seg, bn))
    def stone(s, p, r, sc, rot, col, bn): s.hard.append(("stone", np.array(p, float), r, np.array(sc, float), rot, col, 0, bn))
    def mesh(s, V, F, col, bn): s.hard.append(("mesh", np.array(V, float), np.array(F, int), 0, 0, col, 0, bn))
    def torus(s, c, n, R, r, col, bn, seg=(16, 6)):   # a ring round the axis n: collars, bracelets, a nose ring, chain links
        n = np.array(n, float); n /= np.linalg.norm(n); a = np.cross(n, [0, 1, 0] if abs(n[1]) < 0.9 else [1, 0, 0]); a /= np.linalg.norm(a); b = np.cross(n, a)
        V = []; F = []; U, W = seg
        for i in range(U):
            t = i / U * 2 * math.pi; d = a * math.cos(t) + b * math.sin(t)
            for j in range(W): q = j / W * 2 * math.pi; V.append(np.array(c) + d * (R + r * math.cos(q)) + n * r * math.sin(q))
        for i in range(U):
            for j in range(W): k0 = i * W + j; k1 = ((i + 1) % U) * W + j; k2 = ((i + 1) % U) * W + (j + 1) % W; k3 = i * W + (j + 1) % W; F += [[k0, k1, k2], [k0, k2, k3]]
        s.mesh(V, F, col, bn)
    def orb(s, c, r, sc, col, bn, rot=0.0):   # a smooth ball (a skull charm, a wart, a drop, an eye-stalk's bulb)
        V = []; F = []; U, W = 12, 8
        for j in range(W + 1):
            ph = j / W * math.pi
            for i in range(U): t = i / U * 2 * math.pi; x, y, z = math.sin(ph) * math.cos(t), math.cos(ph), math.sin(ph) * math.sin(t); x, z = x * math.cos(rot) - z * math.sin(rot), x * math.sin(rot) + z * math.cos(rot); V.append([c[0] + x * r * sc[0], c[1] + y * r * sc[1], c[2] + z * r * sc[2]])
        for j in range(W):
            for i in range(U): a0 = j * U + i; a1 = j * U + (i + 1) % U; b0 = a0 + U; b1 = a1 + U; F += [[a0, b0, b1], [a0, b1, a1]]
        s.mesh(V, F, col, bn)
    def slab(s, pts, th, col, bn):   # a flat piece of cloth or hide hung through a row of points, its corners [top-left, top-right, bottom-right, bottom-left], ragged at the foot
        TL, TR, BR, BL = [np.array(q, float) for q in pts]; V = []; F = []; NU, NV = 6, 4
        nrm = np.cross(TR - TL, BL - TL); nrm /= np.linalg.norm(nrm)
        for j in range(NV + 1):
            for i in range(NU + 1):
                u, v = i / NU, j / NV; P = (TL * (1 - u) + TR * u) * (1 - v) + (BL * (1 - u) + BR * u) * v
                if j == NV: P = P + (BL - TL) / np.linalg.norm(BL - TL) * (0.03 * ((i * 7) % 3 - 1))   # ragged hem
                V.append(P + nrm * th); V.append(P - nrm * th)
        idx = lambda i, j, f: ((j * (NU + 1) + i) * 2) + f
        for j in range(NV):
            for i in range(NU):
                for f in (0, 1):
                    a, b, c, d = idx(i, j, f), idx(i + 1, j, f), idx(i + 1, j + 1, f), idx(i, j + 1, f)
                    F += [[a, b, c], [a, c, d]] if f == 0 else [[a, c, b], [a, d, c]]
        s.mesh(V, F, col, bn)
    def scar(s, a, b, w=0.012): s.scars.append((np.array(a, float), np.array(b, float), w))

def dist(e, V):
    kind, p, r = e[0], e[1], e[2]
    if kind == "ball": return np.linalg.norm(V - p, axis=-1) - r
    if kind == "ell": sc = e[5] * r; return (np.linalg.norm((V - p) / sc, axis=-1) - 1) * sc.min()
    a, b = p, e[5]; ab = b - a; t = np.clip(((V - a) @ ab) / max(1e-9, ab @ ab), 0, 1); return np.linalg.norm(V - (a + t[..., None] * ab), axis=-1) - r

def reach(e): return e[2] * (max(e[5]) if e[0] == "ell" else 1)

def noise(V, s=0):
    x, y, z = V[:, 0], V[:, 1], V[:, 2]
    return 0.5 + 0.22 * np.sin(x * 23 + np.sin(y * 17 + s) * 2) * np.cos(z * 19 + x * 7) + 0.16 * np.sin((x + y * 1.3 - z) * 41 + s)

def build(bs, res=0.010, budget=9000):
    for ob in list(bpy.data.objects): bpy.data.objects.remove(ob, do_unlink=True)
    from skimage import measure
    vx = res * 0.75; K = getattr(bs, "K", 0.04)
    lo = np.min([np.minimum(e[1], e[5] if e[0] == "cap" else e[1]) - reach(e) * 2 for e in bs.els], 0) - 0.05
    hi = np.max([np.maximum(e[1], e[5] if e[0] == "cap" else e[1]) + reach(e) * 2 for e in bs.els], 0) + 0.05
    axes = [np.arange(lo[k], hi[k], vx) for k in range(3)]; shp = tuple(len(a) for a in axes); vol = np.full(shp, 10.0, np.float32)
    for e in bs.els:
        ext = reach(e) + K * 3 + vx * 2; pts = [e[1]] + ([e[5]] if e[0] == "cap" else [])
        lo_e = np.min(pts, 0) - ext; hi_e = np.max(pts, 0) + ext
        sl = tuple(slice(max(0, int((lo_e[k] - lo[k]) / vx)), min(shp[k], int((hi_e[k] - lo[k]) / vx) + 2)) for k in range(3))
        G = np.stack(np.meshgrid(axes[0][sl[0]], axes[1][sl[1]], axes[2][sl[2]], indexing="ij"), -1)
        d = dist(e, G); Dv = vol[sl]; h = np.clip(0.5 + 0.5 * (d - Dv) / K, 0, 1); vol[sl] = d * (1 - h) + Dv * h - K * h * (1 - h)
    verts, faces, _, _ = measure.marching_cubes(vol, 0.0, spacing=(vx, vx, vx)); verts += lo
    import scipy.sparse as sp, scipy.sparse.csgraph as cg
    E = np.concatenate([faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 0]]]); A = sp.coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), shape=(len(verts), len(verts)))
    nc, lab = cg.connected_components(A, directed=False); big = np.bincount(lab).argmax()
    keep = lab == big; remap = -np.ones(len(verts), int); remap[keep] = np.arange(keep.sum()); faces = remap[faces[keep[faces[:, 0]]]]; verts = verts[keep]
    me = bpy.data.meshes.new(bs.name); me.from_pydata([tuple(B(v)) for v in verts], [], [tuple(f) for f in faces]); me.update()
    body = bpy.data.objects.new(bs.name, me); SC.collection.objects.link(body)
    def apply(mod):
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
        m2 = bpy.data.meshes.new_from_object(body.evaluated_get(dg)); body.modifiers.clear(); old = body.data; body.data = m2; bpy.data.meshes.remove(old)
    m = body.modifiers.new("sm", "SMOOTH"); m.factor = 0.6; m.iterations = 4; apply(m)
    nt = sum(len(p.vertices) - 2 for p in body.data.polygons)
    if nt > budget: m = body.modifiers.new("dec", "DECIMATE"); m.ratio = budget / nt; apply(m)
    body.data.shade_smooth()
    # ── paint: broad clean colour from the part it grew from; markings over the back; a little shade underneath ──
    V = np.array([B_inv(v.co) for v in body.data.vertices]); N = np.array([B_inv(v.normal) for v in body.data.vertices])
    W = np.stack([np.clip(1 - (dist(e, V) + e[2]) / (e[2] * 1.9), 0, None) for e in bs.els], 1)   # how much each part owns each vertex
    own = W.argmax(1); base = np.array([hexc(bs.els[k][3]) for k in own])
    under = 0.8 + 0.2 * np.clip(N[:, 1] * 0.6 + 0.55, 0, 1); foot = 0.86 + 0.14 * np.clip(V[:, 1] / 0.5, 0, 1)
    f = (0.95 + 0.1 * (noise(V) - 0.5)) * under * foot
    band = np.ones(len(V))
    mk = np.array([bs.els[k][3] in bs.marks for k in own]) & (N[:, 1] > 0.3)
    stripe = np.sin(V[:, 2] * 26 - np.abs(V[:, 0]) * 6 + V[:, 1] * 4) > 0.55   # bands over the back, swept a little toward the flanks
    band[mk & stripe] = 0.7
    vcol = np.clip(base * (f * band)[:, None], 0, 1)
    for a, c, w in bs.scars:   # old wounds: pale, raised a little in colour
        ab = c - a; t = np.clip(((V - a) @ ab) / (ab @ ab), 0, 1); d = np.linalg.norm(V - (a + t[:, None] * ab), axis=1)
        m = np.clip(1 - d / w, 0, 1)[:, None]; vcol = vcol * (1 - 0.65 * m) + np.array([0.86, 0.62, 0.6]) * 0.65 * m
    # ── V329b: the eyes sit ON the face: each is moved out along the line from the head's middle to the skin there ──
    hc = np.array(bs.meta["head"], float) - np.array([0, 0, 0.06])
    for e in bs.meta["eyes"]:
        p = np.array(e[:3], float); d = p - hc; d /= np.linalg.norm(d); rel = V - hc; t = rel @ d; perp = np.linalg.norm(rel - t[:, None] * d, axis=1)
        near = (perp < e[3] * 1.2) & (t > 0)
        if near.any(): q = hc + d * (t[near].max() - e[3] * 0.35); e[0], e[1], e[2] = [round(float(v), 4) for v in q]
    # ── skin: each vertex the bones of the parts it grew from ──
    nb = len(bs.bones); SW = np.zeros((len(V), nb))
    for k, e in enumerate(bs.els): bi = bs.bix[e[4]]; SW[:, bi] = np.maximum(SW[:, bi], W[:, k])
    SW = SW ** 2.5
    top = np.argsort(-SW, 1)[:, :4]; tw = np.take_along_axis(SW, top, 1); s = tw.sum(1, keepdims=True); s[s == 0] = 1; tw = tw / s
    tw[tw.sum(1) == 0, 0] = 1; top[SW.max(1) == 0, 0] = np.array([bs.bix[bs.els[k][4]] for k in own])[SW.max(1) == 0]
    parts = [(body, vcol, top, tw, np.zeros(len(V)))]
    for h in bs.hard:
        bm = bmesh.new(); col = h[5]; bi = bs.bix[h[7]]
        if h[0] == "mesh":
            for v in h[1]: bm.verts.new(B(v))
            bm.verts.ensure_lookup_table()
            for f in h[2]:
                try: bm.faces.new([bm.verts[k] for k in f])
                except ValueError: pass
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        elif h[0] in ("cone", "frus"):
            a, b = h[1], h[2]; L = float(np.linalg.norm(b - a))
            bmesh.ops.create_cone(bm, cap_ends=True, segments=h[6], radius1=h[3], radius2=max(h[4], 0.0005), depth=L)
            q = Vector((0, 0, 1)).rotation_difference((B(b) - B(a)).normalized()); bmesh.ops.transform(bm, matrix=Matrix.Translation((B(a) + B(b)) / 2) @ q.to_matrix().to_4x4(), verts=bm.verts)
        else:
            p, r, sc, rot = h[1], h[2], h[3], h[4]; bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r)
            for i, v in enumerate(bm.verts): v.co.x *= sc[0]; v.co.y *= sc[2]; v.co.z *= sc[1]; v.co *= 0.88 + 0.24 * ((i * 37) % 10) / 10
            bmesh.ops.transform(bm, matrix=Matrix.Translation(B(p)) @ Matrix.Rotation(rot, 4, "Z"), verts=bm.verts)
        me = bpy.data.meshes.new("h"); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new("h", me); SC.collection.objects.link(ob)
        n = len(me.vertices); Vh = np.array([B_inv(v.co) for v in me.vertices])
        parts.append((ob, np.clip(hexc(col)[None, :] * (0.92 + 0.12 * noise(Vh, 3)[:, None]), 0, 1), np.tile([bi, 0, 0, 0], (n, 1)), np.tile([1.0, 0, 0, 0], (n, 1)), np.full(n, 6)))
    # ── bake the ambient occlusion ──
    SC.render.engine = "CYCLES"; SC.cycles.device = "CPU"; SC.cycles.samples = 32; SC.render.bake.target = "VERTEX_COLORS"
    mat = bpy.data.materials.new("bake")
    for ob, *_ in parts:
        ob.data.materials.append(mat); ca = ob.data.color_attributes.new("ao", "BYTE_COLOR", "CORNER"); ob.data.color_attributes.active_color = ca
    bpy.ops.object.select_all(action="DESELECT")
    for ob, *_ in parts: ob.select_set(True)
    bpy.context.view_layer.objects.active = parts[0][0]; baked = True
    try: bpy.ops.object.bake(type="AO")
    except Exception as ex: print("AO bake failed:", ex); baked = False
    rows = []
    for ob, vc, ji, jw, kk in parts:
        me = ob.data; me.calc_loop_triangles()
        li = np.array([lt.loops[:] for lt in me.loop_triangles]).reshape(-1); vi = np.array([me.loops[i].vertex_index for i in li])
        co = np.array([B_inv(v.co) for v in me.vertices]); cn = np.array([B_inv(Vector(n.vector)) for n in me.corner_normals])
        Ao = np.array([me.color_attributes["ao"].data[i].color[0] for i in li]) if baked else np.ones(len(li)); Ao = 0.55 + 0.45 * Ao
        rows.append(np.concatenate([np.round(co[vi] * 16000), np.round(cn[li] * 127), np.round(np.clip(vc[vi] * Ao[:, None], 0, 1) * 255), kk[vi][:, None], ji[vi], np.round(jw[vi] * 255)], 1))
    R = np.concatenate(rows).astype(np.int32)
    # weights to bytes that still sum to 255
    R[:, 14] = 255 - R[:, 15:18].sum(1)
    uniq, inv = np.unique(R, axis=0, return_inverse=True); inv = inv.reshape(-1)
    pk = lambda a, dt: base64.b64encode(np.ascontiguousarray(a, dt).tobytes()).decode(); dt = "<u2" if len(uniq) < 65536 else "<u4"
    out = {"s": 16000, "p": pk(uniq[:, :3], "<i2"), "q": pk(uniq[:, 3:6], "i1"), "c": pk(np.clip(uniq[:, 6:9], 0, 255), "u1"), "k": pk(uniq[:, 9], "u1"),
           "j": pk(uniq[:, 10:14], "u1"), "w": pk(np.clip(uniq[:, 14:18], 0, 255), "u1"), "i": pk(inv, dt), "i32": dt == "<u4", "bones": bs.bones}
    out.update(bs.meta); print(bs.name, "tris", len(inv) // 3, "verts", len(uniq), "bones", len(bs.bones), "ao", baked); return out

LR = ((1, "_L"), (-1, "_R"))

# ════ the Hound: a big-headed jackal-wolf, low and heavy in the shoulder, a mane of spines ════
def hound():
    b = Beast("pounce"); BODY, BELLY, DARK, MANE, HORN, MOUTH, EYE = 0x5a3672, 0xb69aa6, 0x2a1a36, 0x34204a, 0xe8dcc0, 0x4a0c1e, 0x0c0610
    b.marks = {BODY}
    b.bone("hips", None, (0, 0.56, -0.2)); b.bone("spine", "hips", (0, 0.6, 0.0)); b.bone("chest", "spine", (0, 0.62, 0.22))
    b.bone("neck", "chest", (0, 0.72, 0.36)); b.bone("head", "neck", (0, 0.84, 0.48)); b.bone("jaw", "head", (0, 0.74, 0.56))
    b.bone("tail1", "hips", (0, 0.6, -0.36)); b.bone("tail2", "tail1", (0, 0.66, -0.56)); b.bone("tail3", "tail2", (0, 0.66, -0.74))
    for sd, s in LR:
        b.bone("fu" + s, "chest", (sd * 0.16, 0.58, 0.3)); b.bone("fl" + s, "fu" + s, (sd * 0.17, 0.32, 0.36)); b.bone("fp" + s, "fl" + s, (sd * 0.17, 0.07, 0.38))
        b.bone("hu" + s, "hips", (sd * 0.16, 0.56, -0.24)); b.bone("hl" + s, "hu" + s, (sd * 0.18, 0.3, -0.1)); b.bone("hp" + s, "hl" + s, (sd * 0.18, 0.07, -0.26))
    b.ell((0, 0.62, 0.22), 0.21, (1.05, 1.0, 1.1), BODY, "chest"); b.ell((0, 0.52, 0.22), 0.15, (1, 0.9, 1.15), BELLY, "chest")
    b.cap((0, 0.6, 0.08), (0, 0.58, -0.12), 0.13, BODY, "spine"); b.ell((0, 0.5, -0.02), 0.1, (1, 0.8, 1.2), BELLY, "spine")
    for sd, s in LR:
        b.ball((sd * 0.1, 0.58, -0.22), 0.13, BODY, "hu" + s)
        b.cap((sd * 0.15, 0.58, 0.3), (sd * 0.17, 0.32, 0.36), 0.075, BODY, "fu" + s); b.cap((sd * 0.17, 0.32, 0.36), (sd * 0.17, 0.08, 0.38), 0.055, DARK, "fl" + s)
        b.ell((sd * 0.17, 0.05, 0.42), 0.065, (1, 0.6, 1.35), DARK, "fp" + s)
        b.cap((sd * 0.16, 0.56, -0.24), (sd * 0.18, 0.3, -0.1), 0.085, BODY, "hu" + s); b.cap((sd * 0.18, 0.3, -0.1), (sd * 0.18, 0.08, -0.26), 0.055, DARK, "hl" + s)
        b.ell((sd * 0.18, 0.05, -0.21), 0.06, (1, 0.6, 1.3), DARK, "hp" + s)
        for k in (-1, 0, 1):
            b.cone((sd * 0.17 + k * 0.032, 0.04, 0.48), (sd * 0.17 + k * 0.038, 0.0, 0.54), 0.016, HORN, "fp" + s, 6)
            b.cone((sd * 0.18 + k * 0.03, 0.04, -0.14), (sd * 0.18 + k * 0.036, 0.0, -0.09), 0.015, HORN, "hp" + s, 6)
    # the mane: a thick ruff and a fan of heavy spines
    b.ell((0, 0.74, 0.3), 0.17, (1.05, 0.95, 0.9), MANE, "neck")
    for i in range(7):
        a = -0.9 + i * 0.3; b.cone((math.sin(a) * 0.12, 0.8 + math.cos(a) * 0.04, 0.28), (math.sin(a) * 0.24, 0.98 + math.cos(a) * 0.06, 0.12), 0.05, MANE, "neck", 6)
    for i in range(5): b.cone((0, 0.74 - i * 0.012, 0.12 - i * 0.12), (0, 0.86 - i * 0.02, 0.04 - i * 0.12), 0.035, MANE, ["chest", "spine", "spine", "hips", "hips"][i], 6)
    # the head: big, a broad snout, a heavy jaw, a brow over small eyes
    b.cap((0, 0.66, 0.3), (0, 0.8, 0.46), 0.09, BODY, "neck")
    b.ball((0, 0.86, 0.5), 0.15, BODY, "head"); b.ell((0, 0.82, 0.68), 0.1, (0.95, 0.72, 1.35), BODY, "head")
    b.cap((-0.1, 0.92, 0.6), (0.1, 0.92, 0.6), 0.045, DARK, "head"); b.ball((0, 0.84, 0.82), 0.035, DARK, "head")
    b.ell((0, 0.73, 0.66), 0.085, (1.0, 0.5, 1.3), BELLY, "jaw")
    for sd, s in LR:
        b.ball((sd * 0.1, 0.82, 0.58), 0.07, BODY, "head")   # cheeks
        b.ball((sd * 0.055, 0.87, 0.64), 0.026, EYE, "head"); b.meta["eyes"].append([sd * 0.058, 0.875, 0.655, 0.022, "head"])
        b.cone((sd * 0.1, 0.96, 0.46), (sd * 0.18, 1.12, 0.36), 0.055, DARK, "head", 6)   # ears
        b.horn([(sd * 0.07, 0.98, 0.52), (sd * 0.12, 1.06, 0.44), (sd * 0.15, 1.08, 0.32), (sd * 0.14, 1.04, 0.24)], 0.03, HORN, "head")
        b.cone((sd * 0.05, 0.74, 0.74), (sd * 0.055, 0.84, 0.76), 0.02, HORN, "jaw", 6)   # the fangs from the underjaw
        for k in range(3): b.cone((sd * (0.03 + k * 0.018), 0.79, 0.76 - k * 0.04), (sd * (0.03 + k * 0.018), 0.755, 0.765 - k * 0.04), 0.009, HORN, "head", 4)
    b.chain([(0, 0.6, -0.34), (0, 0.66, -0.56), (0, 0.66, -0.74), (0, 0.62, -0.88)], 0.055, 0.025, BODY, ["tail1", "tail2", "tail3"])
    for i in range(3): b.cone((0, 0.66, -0.6 - i * 0.12), (0, 0.76, -0.66 - i * 0.12), 0.025, MANE, ["tail2", "tail3", "tail3"][i], 5)
    # character: a spiked iron collar with a snapped chain, nostrils, old scars, drool
    b.torus((0, 0.69, 0.42), (0, 0.45, 0.9), 0.15, 0.024, 0x3c3a46, "neck")
    for i in range(7):
        a = -1.5 + i * 0.5; d = np.array([math.sin(a), math.cos(a) * 0.9, -math.cos(a) * 0.45]); d /= np.linalg.norm(d); c = np.array([0, 0.69, 0.42]) + d * 0.165
        b.cone(c, c + d * 0.06, 0.016, 0xb8b4bc, "neck", 5)
    b.torus((0, 0.52, 0.5), (1, 0, 0), 0.028, 0.008, 0x3c3a46, "neck"); b.torus((0, 0.47, 0.51), (0, 0, 1), 0.028, 0.008, 0x3c3a46, "neck")
    for sd, s in LR: b.orb((sd * 0.02, 0.85, 0.835), 0.012, (1, 0.7, 0.6), EYE, "head")
    b.scar((0.06, 0.92, 0.66), (-0.03, 0.81, 0.78)); b.scar((0.21, 0.7, 0.08), (0.22, 0.52, 0.2), 0.014)
    b.meta["drips"] = [[sd * 0.07, 0.715, 0.7, 0.1, 0xd8e8f0, "jaw", 0] for sd in (1, -1)]
    b.meta["head"] = [0, 0.86, 0.6]; return b

# ════ the Raker: lanky and stooped, long arms ending in bone sickles, a long-horned skull, ragged wings ════
def raker():
    b = Beast("claw"); BODY, BELLY, DARK, HORN, EYE = 0x8a2e36, 0xd09a84, 0x2e1016, 0xece0c8, 0x100608
    b.marks = {BODY}
    b.bone("hips", None, (0, 0.5, -0.02)); b.bone("spine", "hips", (0, 0.7, 0.0)); b.bone("chest", "spine", (0, 0.9, 0.06))
    b.bone("neck", "chest", (0, 1.03, 0.14)); b.bone("head", "neck", (0, 1.13, 0.2)); b.bone("jaw", "head", (0, 1.05, 0.27))
    b.bone("tail1", "hips", (0, 0.46, -0.14)); b.bone("tail2", "tail1", (0, 0.38, -0.3))
    for sd, s in LR:
        b.bone("sh" + s, "chest", (sd * 0.18, 0.98, 0.06)); b.bone("el" + s, "sh" + s, (sd * 0.3, 0.72, 0.15)); b.bone("wr" + s, "el" + s, (sd * 0.36, 0.44, 0.27))
        b.bone("th" + s, "hips", (sd * 0.1, 0.48, -0.02)); b.bone("kn" + s, "th" + s, (sd * 0.13, 0.27, 0.08)); b.bone("an" + s, "kn" + s, (sd * 0.12, 0.07, -0.02))
    b.ball((0, 0.5, -0.04), 0.11, BODY, "hips"); b.cap((0, 0.54, -0.02), (0, 0.76, 0.02), 0.075, BODY, "spine")
    b.ell((0, 0.9, 0.06), 0.16, (1.05, 1.1, 0.85), BODY, "chest"); b.ell((0, 0.86, 0.13), 0.12, (0.9, 1.05, 0.6), BELLY, "chest")
    for sd, s in LR:
        b.ball((sd * 0.17, 0.98, 0.06), 0.08, BODY, "sh" + s)
        b.cap((sd * 0.18, 0.98, 0.06), (sd * 0.3, 0.72, 0.15), 0.055, BODY, "sh" + s); b.cap((sd * 0.3, 0.72, 0.15), (sd * 0.36, 0.44, 0.27), 0.045, BODY, "el" + s)
        b.ell((sd * 0.37, 0.38, 0.3), 0.055, (0.9, 1.1, 1.0), DARK, "wr" + s)
        for k in (-1, 0, 1): b.horn([(sd * 0.37 + k * 0.025, 0.36, 0.31), (sd * (0.37 + k * 0.04), 0.24, 0.39), (sd * (0.37 + k * 0.05), 0.12, 0.42)], 0.02, HORN, "wr" + s, 6)
        b.cap((sd * 0.1, 0.48, -0.02), (sd * 0.13, 0.27, 0.08), 0.065, BODY, "th" + s); b.cap((sd * 0.13, 0.27, 0.08), (sd * 0.12, 0.08, -0.02), 0.045, DARK, "kn" + s)
        b.ell((sd * 0.12, 0.04, 0.04), 0.05, (0.9, 0.6, 1.5), DARK, "an" + s)
        for k in (-1, 0, 1): b.cone((sd * 0.12 + k * 0.025, 0.03, 0.1), (sd * 0.12 + k * 0.03, 0.0, 0.15), 0.013, HORN, "an" + s, 5)
        b.cone((sd * 0.19, 1.03, 0.04), (sd * 0.27, 1.17, -0.04), 0.035, HORN, "sh" + s, 6)   # shoulder spurs
        b.ball((sd * 0.045, 1.16, 0.27), 0.022, EYE, "head"); b.meta["eyes"].append([sd * 0.046, 1.162, 0.282, 0.018, "head"])
        b.horn([(sd * 0.06, 1.22, 0.18), (sd * 0.12, 1.3, 0.08), (sd * 0.15, 1.33, -0.06), (sd * 0.14, 1.3, -0.18)], 0.035, HORN, "head", 8)   # long horns swept back
        b.cone((sd * 0.04, 1.03, 0.31), (sd * 0.05, 1.11, 0.33), 0.014, HORN, "jaw", 5)   # underbite fangs
    b.cap((0, 0.98, 0.1), (0, 1.1, 0.18), 0.045, BODY, "neck")
    b.ball((0, 1.17, 0.2), 0.11, BODY, "head"); b.ell((0, 1.15, 0.3), 0.07, (0.85, 0.75, 1.1), BODY, "head"); b.cap((-0.07, 1.2, 0.28), (0.07, 1.2, 0.28), 0.03, DARK, "head")
    b.ell((0, 1.06, 0.29), 0.065, (1.0, 0.6, 1.0), BELLY, "jaw")
    for i in range(5): b.cone((0, 1.02 - i * 0.12, 0.0 - i * 0.03), (0, 1.12 - i * 0.12, -0.12 - i * 0.03), 0.03, DARK, ["chest", "chest", "spine", "spine", "hips"][i], 5)
    b.chain([(0, 0.46, -0.12), (0, 0.38, -0.3), (0.02, 0.28, -0.44)], 0.035, 0.015, BODY, ["tail1", "tail2"])
    # character: a cord of bones and a little skull round its neck, a ragged loincloth on a belt, bracelets, scars, drool
    b.torus((0, 1.0, 0.11), (0, 0.85, 0.55), 0.1, 0.008, 0x5a4030, "chest")
    b.orb((0, 0.92, 0.21), 0.032, (1, 1.1, 0.9), 0xe8dcc0, "chest"); [b.orb((sd * 0.012, 0.93, 0.238), 0.008, (1, 1, 0.5), 0x1a1010, "chest") for sd in (1, -1)]
    for sd in (1, -1): b.cone((sd * 0.055, 0.95, 0.19), (sd * 0.06, 0.88, 0.2), 0.01, 0xe8dcc0, "chest", 5); b.cone((sd * 0.085, 0.97, 0.16), (sd * 0.09, 0.91, 0.17), 0.008, 0xe8dcc0, "chest", 5)
    b.torus((0, 0.53, -0.02), (0, 1, 0.08), 0.12, 0.013, 0x4a3426, "hips")
    b.slab([(-0.09, 0.52, 0.11), (0.09, 0.52, 0.11), (0.08, 0.3, 0.14), (-0.08, 0.3, 0.14)], 0.006, 0x3e2c26, "hips")
    b.slab([(0.09, 0.52, -0.15), (-0.09, 0.52, -0.15), (-0.08, 0.32, -0.18), (0.08, 0.32, -0.18)], 0.006, 0x3e2c26, "hips")
    for sd, s in LR: b.torus((sd * 0.355, 0.47, 0.255), (sd * 0.06, -0.28, 0.12), 0.048, 0.011, 0xe8dcc0, "wr" + s)
    b.scar((0.07, 1.23, 0.25), (0.02, 1.13, 0.31)); b.scar((-0.06, 0.98, 0.2), (-0.11, 0.84, 0.17), 0.014)
    b.meta["drips"] = [[sd * 0.035, 1.03, 0.33, 0.08, 0xd8e8f0, "jaw", 0] for sd in (1, -1)]
    b.meta["head"] = [0, 1.15, 0.24]; b.meta["wings"] = {"y": 0.98, "z": -0.06, "s": 0.62, "ragged": True, "bone": "chest"}; return b

# ════ the Ogre: a mountain of a back and belly, a small horned head sunk low, fists like boulders, fire in the cracks ════
def ogre():
    b = Beast("brute"); BODY, BELLY, DARK, HORN, EYE, EMB = 0x544a5c, 0x9c8478, 0x262230, 0xdccca8, 0x100608, 0xff7a2a
    b.marks = {BODY}
    b.bone("hips", None, (0, 0.45, -0.04)); b.bone("spine", "hips", (0, 0.72, -0.06)); b.bone("chest", "spine", (0, 0.98, -0.06))
    b.bone("head", "chest", (0, 1.1, 0.3)); b.bone("jaw", "head", (0, 1.0, 0.42))
    for sd, s in LR:
        b.bone("sh" + s, "chest", (sd * 0.44, 0.98, 0.02)); b.bone("el" + s, "sh" + s, (sd * 0.56, 0.62, 0.18)); b.bone("wr" + s, "el" + s, (sd * 0.6, 0.26, 0.28))
        b.bone("th" + s, "hips", (sd * 0.2, 0.4, -0.04)); b.bone("kn" + s, "th" + s, (sd * 0.24, 0.2, 0.04)); b.bone("an" + s, "kn" + s, (sd * 0.24, 0.05, 0.08))
    b.ell((0, 0.84, -0.1), 0.31, (1.2, 1.0, 0.9), BODY, "chest"); b.ball((0, 0.98, -0.14), 0.22, BODY, "chest")
    b.ell((0, 0.64, 0.14), 0.29, (1.1, 1.0, 0.85), BELLY, "spine"); b.ball((0, 0.44, -0.06), 0.22, BODY, "hips")
    b.cap((0, 0.98, 0.0), (0, 1.06, 0.26), 0.14, BODY, "chest")   # a bull's neck
    for sd, s in LR:
        b.ball((sd * 0.4, 0.98, 0.02), 0.19, BODY, "sh" + s)
        b.cap((sd * 0.46, 0.95, 0.05), (sd * 0.56, 0.62, 0.18), 0.13, BODY, "sh" + s); b.cap((sd * 0.56, 0.62, 0.18), (sd * 0.6, 0.26, 0.28), 0.11, BODY, "el" + s)
        b.ball((sd * 0.6, 0.15, 0.32), 0.14, DARK, "wr" + s)
        for k in (-1, 0, 1): b.cone((sd * 0.6 + k * 0.06, 0.22, 0.42), (sd * 0.6 + k * 0.07, 0.26, 0.5), 0.022, HORN, "wr" + s, 6)
        b.cap((sd * 0.2, 0.4, -0.04), (sd * 0.24, 0.12, 0.04), 0.13, BODY, "th" + s); b.ell((sd * 0.24, 0.06, 0.1), 0.11, (1, 0.5, 1.35), DARK, "an" + s)
        b.stone((sd * 0.42, 1.13, -0.02), 0.15, (1.1, 0.45, 1.0), sd * 0.4, DARK, "sh" + s)
        b.horn([(sd * 0.12, 1.24, 0.3), (sd * 0.26, 1.3, 0.3), (sd * 0.33, 1.42, 0.38), (sd * 0.32, 1.54, 0.48)], 0.055, HORN, "head", 10)   # bull's horns
        b.horn([(sd * 0.075, 0.98, 0.52), (sd * 0.1, 1.07, 0.57), (sd * 0.11, 1.13, 0.55)], 0.026, HORN, "jaw", 6)   # tusks from the underjaw
        b.ball((sd * 0.075, 1.15, 0.45), 0.03, EYE, "head"); b.meta["eyes"].append([sd * 0.075, 1.155, 0.47, 0.022, "head"])
        b.ball((sd * 0.16, 1.1, 0.34), 0.07, BODY, "head")   # heavy cheeks
    for i in range(5): a = -0.8 + i * 0.4; b.stone((math.sin(a) * 0.26, 1.14 - abs(a) * 0.12, -0.3 - math.cos(a) * 0.05), 0.12, (1.1, 0.42, 0.9), a, DARK, "chest")
    b.ball((0, 1.12, 0.32), 0.17, BODY, "head"); b.ell((0, 1.08, 0.46), 0.1, (1.0, 0.8, 1.0), BODY, "head"); b.cap((-0.11, 1.2, 0.44), (0.11, 1.2, 0.44), 0.05, DARK, "head")
    b.ball((0, 1.1, 0.56), 0.04, DARK, "head")   # the snout's end
    b.ell((0, 0.98, 0.44), 0.12, (1.3, 0.72, 0.95), BELLY, "jaw")
    b.meta["glows"].append([0, 0.985, 0.53, 0.022, EMB, "jaw"])   # the fire in its mouth
    # character: a gold ring through its nose, a rope belt and a hide loincloth, a broken shackle, warts, a scar, fire drooling
    b.torus((0, 1.035, 0.6), (0, 0.35, 1), 0.034, 0.008, 0xd8a838, "head")
    b.torus((0, 0.5, 0.03), (0, 1, 0.1), 0.31, 0.03, 0x7a6040, "hips")
    b.slab([(-0.15, 0.49, 0.37), (0.15, 0.49, 0.37), (0.13, 0.2, 0.36), (-0.13, 0.2, 0.36)], 0.008, 0x5a3a2a, "hips")
    b.torus((0.6, 0.29, 0.27), (0.04, -0.36, 0.1), 0.115, 0.026, 0x3c3a46, "wr_L")
    b.torus((0.68, 0.22, 0.24), (0, 0, 1), 0.035, 0.01, 0x3c3a46, "wr_L"); b.torus((0.72, 0.16, 0.24), (1, 0, 0), 0.035, 0.01, 0x3c3a46, "wr_L")
    for c, r in (((0.3, 1.13, 0.1), 0.026), ((-0.33, 1.08, 0.14), 0.022), ((0.11, 1.26, 0.36), 0.02), ((-0.52, 0.78, 0.18), 0.024)): b.orb(c, r, (1, 0.8, 1), 0x3e3646, "head" if c[1] > 1.2 else ("sh_L" if c[0] > 0 else "sh_R"))
    b.scar((0.13, 1.26, 0.41), (0.05, 1.1, 0.5), 0.013)
    b.meta["drips"] = [[sd * 0.05, 0.97, 0.54, 0.07, EMB, "jaw", 1] for sd in (1, -1)]
    b.meta["head"] = [0, 1.14, 0.42]; return b

# ════ the Gorger: a bloated toad-demon on thin legs, a flared hood, a throat-sac that glows, big wings ════
def gorger():
    """V329: a leaping frog-slug — squat on great folded hind legs, a wide frog's head with eyes bulging on top, a glowing
    throat-sac under the chin, a slug's tail trailing slime behind, glowing spots down its back. No wings."""
    b = Beast("spit"); BODY, BELLY, DARK, HORN, EYE, SAC, MOUTH, SPOT = 0x2e5c50, 0xc0c890, 0x163028, 0xd4d8bc, 0x0a0608, 0x9aff5a, 0x3a0a18, 0x8aff4a
    b.marks = {BODY}
    b.bone("hips", None, (0, 0.3, -0.1)); b.bone("body", "hips", (0, 0.4, 0.04)); b.bone("chest", "body", (0, 0.46, 0.18))
    b.bone("head", "chest", (0, 0.56, 0.3)); b.bone("jaw", "head", (0, 0.48, 0.36)); b.bone("sac", "chest", (0, 0.4, 0.34))
    b.bone("tail1", "hips", (0, 0.28, -0.3)); b.bone("tail2", "tail1", (0, 0.18, -0.5)); b.bone("tail3", "tail2", (0, 0.1, -0.66))
    for sd, s in LR:
        b.bone("sh" + s, "chest", (sd * 0.17, 0.44, 0.22)); b.bone("el" + s, "sh" + s, (sd * 0.22, 0.26, 0.3)); b.bone("wr" + s, "el" + s, (sd * 0.22, 0.07, 0.33))
        b.bone("th" + s, "hips", (sd * 0.2, 0.3, -0.1)); b.bone("kn" + s, "th" + s, (sd * 0.36, 0.2, 0.08)); b.bone("an" + s, "kn" + s, (sd * 0.3, 0.07, -0.16)); b.bone("ft" + s, "an" + s, (sd * 0.3, 0.03, 0.0))
    b.ell((0, 0.4, 0.02), 0.27, (1.15, 0.8, 1.1), BODY, "body"); b.ell((0, 0.31, 0.06), 0.22, (1.05, 0.55, 1.1), BELLY, "body")
    b.ell((0, 0.46, 0.2), 0.18, (1.15, 0.85, 0.9), BODY, "chest")
    b.ell((0, 0.55, 0.32), 0.17, (1.35, 0.68, 1.0), BODY, "head"); b.ell((0, 0.47, 0.37), 0.14, (1.3, 0.42, 0.9), BELLY, "jaw")
    b.cap((-0.17, 0.5, 0.42), (0.17, 0.5, 0.42), 0.012, MOUTH, "jaw")   # the wide mouth
    b.ball((0, 0.4, 0.38), 0.1, SAC, "sac")
    b.chain([(0, 0.34, -0.18), (0, 0.24, -0.42), (0, 0.13, -0.6), (0, 0.07, -0.76)], 0.17, 0.05, BODY, ["tail1", "tail2", "tail3"])
    b.ell((0, 0.17, -0.42), 0.13, (1.2, 0.5, 1.4), BELLY, "tail2")   # the slug's foot
    for sd, s in LR:
        b.ball((sd * 0.11, 0.66, 0.29), 0.07, BODY, "head"); b.ball((sd * 0.11, 0.685, 0.33), 0.04, EYE, "head")   # eyes bulging on top
        b.meta["eyes"].append([sd * 0.11, 0.69, 0.35, 0.03, "head"])
        b.cap((sd * 0.18, 0.44, 0.22), (sd * 0.22, 0.26, 0.3), 0.05, BODY, "sh" + s); b.cap((sd * 0.22, 0.26, 0.3), (sd * 0.22, 0.08, 0.33), 0.04, BODY, "el" + s)
        b.ell((sd * 0.23, 0.04, 0.37), 0.05, (1.2, 0.4, 1.3), DARK, "wr" + s)
        for k in (-1, 0, 1): b.cone((sd * 0.23 + k * 0.03, 0.03, 0.41), (sd * 0.23 + k * 0.045, 0.01, 0.46), 0.012, HORN, "wr" + s, 5)
        b.cap((sd * 0.2, 0.3, -0.1), (sd * 0.36, 0.2, 0.08), 0.1, BODY, "th" + s); b.cap((sd * 0.36, 0.2, 0.08), (sd * 0.3, 0.07, -0.16), 0.06, BODY, "kn" + s)   # great folded legs, ready to leap
        b.ell((sd * 0.3, 0.03, -0.02), 0.07, (1.0, 0.3, 1.9), DARK, "ft" + s)   # long webbed feet
        for k in (-1, 0, 1): b.cone((sd * 0.3 + k * 0.035, 0.03, 0.1), (sd * 0.3 + k * 0.05, 0.015, 0.17), 0.012, HORN, "ft" + s, 5)
        for i in range(4): b.orb((sd * (0.1 + 0.05 * (i % 2)), 0.52 - i * 0.05, 0.12 - i * 0.12), 0.022, (1, 0.7, 1), DARK, ["chest", "body", "body", "hips"][i])   # warts
    # a ridge of soft frills from the head down the back, glowing spots between them
    for i in range(7):
        z = 0.24 - i * 0.12; y = 0.66 - i * 0.045 - (0.05 if i > 3 else 0); bn = ["head", "chest", "body", "body", "hips", "tail1", "tail2"][i]
        b.cone((0, y - 0.04, z), (0, y + 0.06, z - 0.06), 0.035, DARK, bn, 5)
    C0 = np.array([0, 0.4, 0.02]); RR = np.array([0.27 * 1.15, 0.27 * 0.8, 0.27 * 1.1])
    for el, az, bn in ((0.95, 0.5, "chest"), (0.95, -0.5, "chest"), (0.8, 1.0, "body"), (0.8, -1.0, "body"), (0.75, 2.0, "hips"), (0.75, -2.0, "hips"), (1.1, 2.7, "hips"), (1.1, -2.7, "hips"), (1.25, 0.0, "body")):
        d = np.array([math.sin(el) * math.sin(az), math.cos(el), math.sin(el) * math.cos(az)]); q = C0 + d * RR + d * 0.012
        b.meta["glows"].append([round(q[0], 3), round(q[1], 3), round(q[2], 3), 0.026, SPOT, bn])
    b.meta["glows"].append([0, 0.5, 0.44, 0.03, SAC, "jaw"])
    b.meta["drips"] = [[0.12, 0.48, 0.42, 0.08, SAC, "jaw", 1], [-0.07, 0.48, 0.43, 0.06, SAC, "jaw", 1], [0, 0.05, -0.8, 0.0, SAC, "tail3", 1]]
    b.scar((0.14, 0.6, 0.38), (0.06, 0.62, 0.42))
    b.meta["head"] = [0, 0.6, 0.32]; return b

if __name__ == "__main__":
    out = {}
    for mk in (hound, raker, ogre, gorger):
        bs = mk(); out[bs.name] = build(bs)
    p = os.path.join(ROOT, "data", "models", "demon_models2.js")
    open(p, "w").write("var DEMON2_DATA=" + json.dumps(out, separators=(",", ":")) + ";\n"); print("wrote", p, os.path.getsize(p) // 1024, "KB")
