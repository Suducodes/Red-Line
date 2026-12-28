"""Modelling tools: digital clay (distance fields), lofted cloth, tubes. Z up, characters face -Y."""
import bpy, math
import numpy as np
import openvdb as vdb
from mathutils import Matrix, Vector

V = lambda *a: np.array(a, dtype=np.float64)

# ---- clay ------------------------------------------------------------------------------------------
def ell(p, c, r):
    q = (p - V(*c)) / V(*r)
    k0 = np.linalg.norm(q, axis=-1)
    k1 = np.linalg.norm(q / V(*r), axis=-1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-9)

def ball(p, c, r): return np.linalg.norm(p - V(*c), axis=-1) - r

def cap(p, a, b, ra, rb=None):
    """A limb: a capsule whose radius changes along its length."""
    rb = ra if rb is None else rb
    a, b = V(*a), V(*b)
    ab = b - a
    t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
    return np.linalg.norm(p - a - t[..., None] * ab, axis=-1) - (ra + (rb - ra) * t)

def chain(p, pts, r):
    r = [r] * len(pts) if np.isscalar(r) else r
    d = cap(p, pts[0], pts[1], r[0], r[1])
    for i in range(1, len(pts) - 1): d = np.minimum(d, cap(p, pts[i], pts[i + 1], r[i], r[i + 1]))
    return d

def box(p, c, h, r):
    q = np.abs(p - V(*c)) - (V(*h) - r)
    return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r

def join(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25

def cut(a, b, k): return -join(-a, b, k)

def clay(name, f, lo, hi, step, smooth=2):
    """Turns a distance function into a clean quad mesh."""
    lo, hi = V(*lo), V(*hi)
    n = np.ceil((hi - lo) / step).astype(int) + 1
    ax = [lo[i] + np.arange(n[i]) * step for i in range(3)]
    vol = np.empty(n, np.float32)
    for i, x in enumerate(ax[0]):  # slice by slice keeps memory small
        Y, Z = np.meshgrid(ax[1], ax[2], indexing='ij')
        vol[i] = f(np.stack([np.full_like(Y, x), Y, Z], -1))
    g = vdb.FloatGrid(step * 4)
    g.copyFromArray(np.clip(vol, -step * 4, step * 4))
    pts, quads = g.convertToQuads(0.0)
    ob = mesh(name, pts * step + lo, quads[:, ::-1])
    if smooth:
        m = ob.modifiers.new('s', 'SMOOTH'); m.factor = 0.5; m.iterations = smooth
        apply(ob)
    # quads from a volume can come out facing either way
    me = ob.data
    c = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', c); c = c.reshape(-1, 3)
    nn = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('normal', nn); nn = nn.reshape(-1, 3)
    if np.mean(f(c + nn * step)) < np.mean(f(c - nn * step)): me.flip_normals()
    return ob

# ---- meshes ----------------------------------------------------------------------------------------
def mesh(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata(np.asarray(verts).tolist(), [], np.asarray(faces).tolist() if isinstance(faces, np.ndarray) else faces)
    me.update()
    me.shade_smooth()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob

def apply(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    new = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = new
    return ob

def grid(name, P, wrap_u=True, wrap_v=False, caps=False):
    """P[v, u] = points. Faces point outward when u runs anticlockwise seen from the end of v."""
    nv, nu = P.shape[:2]
    f = []
    for v in range(nv - (0 if wrap_v else 1)):
        for u in range(nu - (0 if wrap_u else 1)):
            a, b = v * nu + u, v * nu + (u + 1) % nu
            w = ((v + 1) % nv) * nu
            f.append((a, b, w + (u + 1) % nu, w + u))
    if caps:
        f.append(tuple(range(nu))[::-1]); f.append(tuple((nv - 1) * nu + i for i in range(nu)))
    return mesh(name, P.reshape(-1, 3), f)

def lathe(name, prof, n=64, wob=None):
    """prof = [(radius, z)], from bottom to top."""
    a = np.arange(n) / n * 2 * math.pi
    P = np.array([[(r * math.cos(t), r * math.sin(t), z) for t in a] for r, z in prof])
    if wob: P = wob(P, a)
    return grid(name, P)

def spline(pts, n):
    """Smooth curve through points (Catmull-Rom), n samples."""
    p = np.array(pts, float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for s in np.linspace(0, len(pts) - 1 - 1e-9, n):
        i = int(s); t = s - i
        a, b, c, d = p[i:i + 4]
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out)

def frames(c, up=None):
    """Axes that travel along a curve without twisting."""
    t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]
    n = V(*(up or (0, 0, 1))); n = n - t[0] * (n @ t[0])
    if np.linalg.norm(n) < 1e-3: n = V(1, 0, 0) - t[0] * t[0][0]
    N = []
    for ti in t:
        n = n - ti * (n @ ti); n /= np.linalg.norm(n); N.append(n)
    N = np.array(N)
    return t, N, np.cross(t, N)

def tube(name, pts, r, n=None, sides=16, flat=1.0, up=None, shape=None, caps=True):
    """r: number, or a list spread along the length. flat squashes it. shape(angle, s) scales the radius."""
    n = n or max(8, len(pts) * 6)
    closed = np.allclose(pts[0], pts[-1], atol=1e-6)
    if closed:  # go round one and a bit times and keep the middle, so the join is as smooth as the rest
        q = [np.array(x, float) for x in pts[:-1]]; m = len(q)
        c = spline(q[-3:] + q + q[:4], (m + 6) * 24 + 1)[3 * 24:(m + 3) * 24 + 1]
        c = np.stack([np.interp(np.linspace(0, 1, n + 1), np.linspace(0, 1, len(c)), c[:, i]) for i in range(3)], 1)
        t, N, B = frames(c, up); c, N, B = c[:-1], N[:-1], B[:-1]
    else:
        c = spline(pts, n); t, N, B = frames(c, up)
    s = np.linspace(0, 1, n)
    R = np.full(n, r) if np.isscalar(r) else np.interp(s, np.linspace(0, 1, len(r)), r)
    a = np.arange(sides) / sides * 2 * math.pi
    k = np.ones((n, sides)) if shape is None else shape(a[None, :], s[:, None]) * np.ones((n, sides))
    P = c[:, None] + (-np.cos(a)[None, :, None] * B[:, None] + np.sin(a)[None, :, None] * N[:, None] * flat) * (R[:, None] * k)[..., None]
    return grid(name, P, wrap_v=closed, caps=caps and not closed)

def move(ob, loc=(0, 0, 0), rot=(0, 0, 0), scale=1):
    s = scale if np.iterable(scale) else (scale,) * 3
    from mathutils import Euler
    ob.data.transform(Matrix.LocRotScale(Vector(loc), Euler([math.radians(a) for a in rot]), Vector(s)))
    return ob

def verts(ob):
    c = np.empty(len(ob.data.vertices) * 3); ob.data.vertices.foreach_get('co', c)
    return c.reshape(-1, 3)

def paint(ob, rgb):
    """rgb: one colour, or an array per vertex. Linear colour."""
    n = len(ob.data.vertices)
    c = np.ones((n, 4)); c[:, :3] = rgb
    at = ob.data.color_attributes.get('Color') or ob.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    at.data.foreach_set('color', c.ravel().astype(np.float32))
    ob.data.color_attributes.active_color = at
    return ob

def weigh(ob, w):
    """w: {bone: number or array per vertex}. Normalised here."""
    n = len(ob.data.vertices)
    W = {b: np.broadcast_to(np.asarray(x, float), (n,)) for b, x in w.items()}
    tot = np.maximum(sum(W.values()), 1e-6)
    for b, x in W.items():
        g = ob.vertex_groups.new(name=b)
        for i, v in enumerate(x / tot):
            if v > 0.004: g.add([i], float(v), 'REPLACE')
    return ob

def merge(name, obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    obs[0].name = name
    return obs[0]

def _box():
    c = np.array([(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], float); v = []; ix = {}
    for i, q in enumerate(c):
        for a in range(3): ix[i, a] = len(v); v.append((q, a))
    at = lambda *q: [i for i in range(8) if tuple(c[i]) == q][0]
    f = []
    for a in range(3):
        b, d = [(1, 2), (2, 0), (0, 1)][a]
        for s in (-1, 1):
            o = []
            for u, w in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                q = [0, 0, 0]; q[a] = s; q[b] = u; q[d] = w; o.append(ix[at(*q), a])
            f.append(o)
    for a in range(3):  # edges along axis a
        b, d = [(1, 2), (2, 0), (0, 1)][a]
        for u in (-1, 1):
            for w in (-1, 1):
                q = [0, 0, 0]; q[b] = u; q[d] = w; q[a] = -1; i = at(*q); q[a] = 1; j = at(*q); f.append([ix[i, b], ix[j, b], ix[j, d], ix[i, d]])
    for i in range(8): f.append([ix[i, 0], ix[i, 1], ix[i, 2]])
    return v, f
_BV, _BF = _box()
def rbox(c, h, r):
    """A box with softened edges, as a very light mesh."""
    h = V(*h); r = min(r, *h); P = []
    for q, a in _BV: d = q * (h - r); d[a] = q[a] * h[a]; P.append(d)
    P = np.array(P); F = []
    for f in _BF:
        n = np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[0]]); F.append(tuple(f) if n @ P[f].mean(0) > 0 else tuple(f[::-1]))
    return mesh('box', P + V(*c), F)

def fuse(name, obs):
    """Joins many meshes at once, keeping Color and uvw."""
    co, lv, ls, col, uv, n, ln = [], [], [], [], [], 0, 0
    for o in obs:
        m = o.data; k = len(m.vertices); L = len(m.loops); F = len(m.polygons)
        a = np.empty(k * 3, np.float32); m.vertices.foreach_get('co', a); co.append(a)
        a = np.empty(L, np.int32); m.loops.foreach_get('vertex_index', a); lv.append(a + n)
        a = np.empty(F, np.int32); m.polygons.foreach_get('loop_start', a); ls.append(a + ln)
        a = np.empty(k * 4, np.float32); m.color_attributes['Color'].data.foreach_get('color', a); col.append(a)
        a = np.zeros(k * 2, np.float32)
        if 'uvw' in m.attributes: m.attributes['uvw'].data.foreach_get('vector', a)
        uv.append(a); n += k; ln += L
        bpy.data.objects.remove(o)
    co, lv, ls, col, uv = map(np.concatenate, (co, lv, ls, col, uv))
    me = bpy.data.meshes.new(name); me.vertices.add(n); me.vertices.foreach_set('co', co); me.loops.add(ln); me.loops.foreach_set('vertex_index', lv)
    me.polygons.add(len(ls)); me.polygons.foreach_set('loop_start', ls); me.update(calc_edges=True); me.validate(); me.shade_smooth()
    me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', col); me.attributes.new('uvw', 'FLOAT2', 'POINT').data.foreach_set('vector', uv)
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); return ob

ramp = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
