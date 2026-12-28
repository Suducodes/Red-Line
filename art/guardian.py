"""The guardian: a memory T cell, a veteran who has met his enemy once and never forgets it. Shirt = the
blue-violet a lymphocyte takes under the microscope. The key on his back = his receptor: two different chains
side by side, made to fit one lock only."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from sculpt import *
rng = np.random.default_rng(11)
TALL = .62

def srgb(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
mix = lambda a, b, t: a * (1 - np.asarray(t)[:, None]) + b * np.asarray(t)[:, None]
SKIN, BLUSH, LIP, HAIR = srgb('9c6440'), srgb('94462f'), srgb('80443a'), srgb('17110f')
SHIRT, DEEP, CREAM, NAVY = srgb('503a66'), srgb('271b38'), srgb('dcd2bf'), srgb('26345a')
TROUSER, BRASS, STEEL, LEATHER, SOLE = srgb('5c6a5c'), srgb('c79a4b'), srgb('8a86c8'), srgb('4a3024'), srgb('e6d8bc')
parts = {}

def outward(ob, axis=None):
    """Flips a mesh whose faces look inwards, judged from its own middle (or a vertical axis)."""
    c = verts(ob); n = np.empty(len(c) * 3); ob.data.vertices.foreach_get('normal', n); n = n.reshape(-1, 3)
    d = c - c.mean(0) if axis is None else (c - V(axis[0], axis[1], 0)) * V(1, 1, 0)
    if np.einsum('ij,ij->i', n, d).mean() < 0: ob.data.flip_normals()
    return ob
def signed(ob):
    ob.data.calc_loop_triangles(); c = verts(ob); c = c - c.mean(0)
    t = np.array([x.vertices for x in ob.data.loop_triangles]); return np.einsum('ij,ij->i', c[t[:, 0]], np.cross(c[t[:, 1]], c[t[:, 2]])).sum()
def add(mat, ob, col=None, **w):
    if mat != 'skin' and signed(ob) < 0: ob.data.flip_normals()
    if col is not None: paint(ob, col)
    weigh(ob, w); parts.setdefault(mat, []).append(ob); return ob

# ---- head: sculpted at its own size, then set on his shoulders by TOP -------------------------------
EYE = [(-.060, -.088, 1.312), (.060, -.088, 1.312)]; ER = .0465
def head_base(p):
    m = p * V(1, 1, 1); m[..., 0] = np.abs(m[..., 0])
    d = ell(m, (0, .014, 1.372), (.140, .160, .150))
    d = join(d, ell(m, (0, -.022, 1.262), (.112, .116, .110)), .08)
    d = join(d, ell(m, (.066, -.078, 1.258), (.046, .046, .044)), .05)
    d = join(d, chain(m, [(.102, .022, 1.246), (.082, -.036, 1.184), (.026, -.098, 1.160)], [.028, .028, .026]), .055)  # jaw
    d = join(d, ell(m, (0, -.098, 1.226), (.054, .036, .038)), .045)                                                   # full round the mouth, so no shadow sits on his lip
    return m, join(d, ball(m, (0, -.112, 1.162), .026), .035)
def front(f, x, z):
    y = np.linspace(-.3, 0, 1200); return y[np.argmax(f(np.stack([np.full_like(y, x), y, np.full_like(y, z)], -1)) < 0)]
base = lambda p: head_base(p)[1]
MOUTH = [(-.041, 1.2100), (-.021, 1.2122), (0, 1.2115), (.021, 1.2122), (.041, 1.2108)]
mouth = [(x, front(base, x, z), z) for x, z in MOUTH]
def head(p):
    m, d = head_base(p)
    d = cut(d, ball(m, (.060, -.092, 1.313), .0495), .010)
    d = join(d, chain(m, [(.016, -.138, 1.362), (.058, -.136, 1.372), (.104, -.104, 1.360)], [.010, .015, .010]), .042)  # brow
    d = join(d, chain(m, [(.032, -.128, 1.268), (.066, -.122, 1.264), (.098, -.092, 1.276)], [.008, .013, .008]), .035)
    d = join(d, chain(m, [(0, -.128, 1.348), (0, -.152, 1.302), (0, -.180, 1.268)], [.0095, .0125, .0180]), .026)       # nose
    d = join(d, ball(m, (.0165, -.162, 1.2630), .0118), .014)
    d = cut(d, ball(m, (.0078, -.176, 1.2535), .0044), .005)
    d = join(d, ell(p, (.002, front(base, 0, 1.203) + .003, 1.2035), (.019, .0062, .0052)), .014)
    d = cut(d, chain(p, [(x, y - .0010, z) for x, y, z in mouth], [.0018, .0026, .0026, .0026, .0028]), .005)
    ear = cut(ell(m, (.144, .020, 1.300), (.016, .031, .042)), ell(m, (.160, .010, 1.304), (.010, .018, .027)), .009)
    d = join(d, ear, .015)
    return join(d, cap(m, (0, .024, 1.200), (0, .034, 1.00), .068, .076), .035)
h = clay('head', head, (-.180, -.215, 1.00), (.180, .195, 1.545), .0036)
c = verts(h); ax = np.abs(c[:, 0]); fr = c[:, 1] < -.05
G2 = lambda *a: np.exp(-sum(x ** 2 for x in a))
blush = G2((ax - .082) / .034, (c[:, 2] - 1.262) / .024) * fr; nose = np.exp(-(np.linalg.norm(c - V(0, -.190, 1.268), axis=1) / .026) ** 2)
lips = G2((c[:, 0] - .002) / .022, (c[:, 2] - 1.2045) / .0058) * (c[:, 1] < -.08)
line = np.clip(1 - np.min([np.linalg.norm((c - V(*q)) * V(1, .5, 1), axis=1) for q in spline(mouth, 60)], axis=0) / .0032, 0, 1)
sock = np.clip(1 - np.min([np.linalg.norm(c - V(*e), axis=1) for e in EYE], axis=0) / .070, 0, 1)
col = np.tile(SKIN, (len(c), 1)); col = mix(col, BLUSH, .20 * blush + .22 * nose + .28 * G2((ax - .162) / .02) * (c[:, 1] > -.03))
col = mix(col, LIP, .50 * lips); col = mix(col, srgb('4a1a1a'), .8 * line); col = mix(col, srgb('7a4234'), np.clip(sock * .5, 0, .18))
shave = ramp(-c[:, 1], -.02, .05) * (1 - ramp(c[:, 2], 1.215, 1.262)) * ramp(c[:, 2], 1.135, 1.165); col = mix(col, srgb('5a3c30'), .42 * shave)   # yesterday's shave
# short trimmed beard: along the jaw, over the chin and up round the mouth, fading out at every edge
top = 1.218 + .075 * ramp(c[:, 1], -.115, .015); lip = np.exp(-(c[:, 0] / .040) ** 4 - ((c[:, 2] - 1.2085) / .0125) ** 4) * (c[:, 1] < -.08)
beard = (1 - ramp(c[:, 2], top - .020, top + .014)) * ramp(c[:, 2], 1.118, 1.150) * (1 - ramp(c[:, 1], .000, .045))
beard = np.maximum(beard, 1.0 * np.exp(-(c[:, 0] / .056) ** 4) * np.exp(-((c[:, 2] - 1.229) / .0125) ** 4) * (c[:, 1] < -.08)) * (1 - lip)
col = mix(col, srgb('2b1d18'), .80 * np.clip(beard * (.80 + .20 * rng.random(len(c))), 0, 1))
col = mix(col, srgb('6a3a28'), .8 * np.exp(-(np.hypot(c[:, 0] + .070, c[:, 2] - 1.243) / .0030) ** 2) * fr)      # a small mole on one cheek
nk = ramp(c[:, 2], 1.10, 1.185); add('skin', h, col, head=nk, neck=1 - nk)
h.shape_key_add(name='Basis')
corner = G2((ax - .043) / .022, (c[:, 2] - 1.226) / .018) * fr; cheek = G2((ax - .074) / .033, (c[:, 2] - 1.262) / .025) * fr
k = h.shape_key_add(name='smile', from_mix=False); k.value = 0
k.data.foreach_set('co', (c + np.stack([np.sign(c[:, 0]) * .008 * corner, -.005 * cheek, .010 * corner + .008 * cheek], 1)).ravel())

for side, e in zip('LR', EYE):
    s = -1 if side == 'L' else 1; n, m = 96, 90
    th = np.concatenate([np.linspace(0, .75, 60), np.linspace(.79, math.pi, m - 60)]); a = np.arange(n) / n * 2 * math.pi
    R = ER * .955 * np.where(th < .60, 1 + .05 * np.cos(np.clip(th / .60, 0, 1) * math.pi / 2) ** 1.3, 1)
    ob = grid('eye', np.array([[(R[j] * math.sin(t) * math.cos(q), -R[j] * math.cos(t), R[j] * math.sin(t) * math.sin(q)) for q in a] for j, t in enumerate(th)]))
    T, A = np.repeat(th, n), np.tile(a, m); fib = .5 + .5 * np.sin(A * 37 + 3 * np.sin(A * 5)) * np.sin(A * 23 + 1.3)
    iris = srgb('6e4428') * (.45 + .9 * fib[:, None]) * (1.25 - .9 * (T / .60)[:, None]) + srgb('2c1610') * .5
    iris *= (1 + 1.1 * np.exp(-((T - .38) / .07) ** 2))[:, None] * (1 - .40 * np.sin(A)[:, None])
    white = mix(np.tile(srgb('f1e6da'), (len(T), 1)), srgb('d08a78'), ramp(T, .8, 1.5) * .8)
    k = mix(iris, white, ramp(T, .585, .630)); k = mix(k, srgb('1c0c0a'), np.exp(-((T - .585) / .045) ** 2) * .9); k = mix(k, V(.004, .003, .003), 1 - ramp(T, .285, .320))
    move(ob, rot=(0, 0, -1.5 if side == 'L' else 1.5)); move(ob, e); add('eye', ob, k, **{'eye' + side: 1})
    def lid(up, lo, hi, r, thick):
        us = np.linspace(-1.42, 1.42, 40); P = []
        for v in np.linspace(0, 1, 22):
            row = []
            for u in us:
                edge = lo + (.15 if up else -.10) * (1 - math.cos(u)) * (-1 if up else -1) - (.05 * u * s if up else 0)
                el = edge + (hi - edge) * v; rr = r + thick * (.5 * math.exp(-(v / .10) ** 2) + .35 * math.exp(-((v - .42) / .07) ** 2) * up)
                row.append(V(math.sin(u) * math.cos(el), -math.cos(u) * math.cos(el), math.sin(el)) * rr)
            P.append(row)
        P = np.array(P); rim = P[:1] * ((r - .005) / r)
        return grid('lid', np.concatenate([rim, P]) if up else np.concatenate([P[::-1], rim]), wrap_u=False)
    up = lid(True, .30, 2.3, ER + .0013, .0040); v = np.repeat(np.concatenate([[0], np.linspace(0, 1, 22)]), 40)
    move(up, e); add('skin', up, mix(np.tile(srgb('8a5638'), (len(v), 1)), srgb('140a0a'), np.exp(-(v / .060) ** 2)), **{'lid' + side: 1})
    dn = lid(False, -.52, -1.9, ER + .0004, .0018); move(dn, e); add('skin', dn, srgb('925c3c'), head=1)
    lift = .008 if side == 'L' else 0; pts = []
    for q in np.linspace(0, 1, 6):
        x = s * (.022 + .086 * q); z = 1.368 + .014 * math.sin(q * 2.5) + lift * .5 * q - .010 * q * q; pts.append((x, front(head, x, z) - .0020, z))
    add('hair', tube('brow', pts, [.0070, .0098, .0098, .0082, .0054, .0008], n=60, sides=22, flat=.55, up=(0, -1, 0), shape=lambda a, t: 1 + .13 * np.sin(a * 6 + t * 9)), HAIR * 1.1, **{'brow' + side: 1})

# ---- sunglasses ------------------------------------------------------------------
def rim(s, k=1., n=64):  # an aviator's teardrop, wrapped round the face
    out = []
    for t in np.arange(n) / n * 2 * math.pi:
        a, b = math.cos(t), math.sin(t); x = .0475 * np.sign(a) * abs(a) ** .86; z = (.034 if b > 0 else .046) * np.sign(b) * abs(b) ** (.74 if b > 0 else .92); x += .006 * (b < 0) * -b
        X = .0615 + x * k; out.append((s * X, -.166 + .042 * (X / .112) ** 2, 1.318 + z * k))
    return out
for s in (-1, 1):
    r = rim(s); add('brass', tube('rim', r + r[:1], .0034, n=130, sides=10), srgb('c9a45c'), head=1)
    rings = [rim(s, k) for k in np.linspace(.001, 1, 9)]; P = np.array(rings); P[..., 1] -= .0035 * (1 - np.linspace(0, 1, 9) ** 2)[:, None]
    ob = grid('lens', P); mo = ob.modifiers.new('t', 'SOLIDIFY'); mo.thickness = .0016; apply(ob); ob.data.shade_smooth()
    z = verts(ob)[:, 2]; add('lens', ob, mix(np.tile(srgb('6a4a3a'), (len(z), 1)), srgb('140e12'), ramp(z, 1.275, 1.335)), head=1)     # darker at the top
    add('brass', tube('arm', [(s * .110, -.126, 1.330), (s * .134, -.088, 1.331), (s * .148, -.030, 1.328), (s * .151, .022, 1.322), (s * .150, .048, 1.296)], [.0036, .0030, .0030, .0036, .0040], n=60, sides=10), srgb('c9a45c'), head=1)
for z, y, r in ((1.322, -.176, .0030), (1.342, -.172, .0028)): add('brass', tube('bridge', [(-.019, y + .010, z), (0, y, z + .003), (.019, y + .010, z)], r, n=24, sides=10), srgb('c9a45c'), head=1)

# ---- hair: short at the sides, full on top, pushed up off the forehead ------------------------------
C0, RR = V(0, .016, 1.378), V(.146, .166, .154)
def scalp(p):
    low = 1.440 - .125 * ramp(p[..., 1], -.095, .045) - .070 * ramp(p[..., 1], .05, .13); return cut(ell(p, C0, RR), p[..., 2] - low, .010)
sc = clay('scalp', scalp, (-.17, -.165, 1.20), (.17, .20, 1.55), .005); add('hair', sc, HAIR * .8, head=1)
def on(pol, az, lift):
    d = V(math.sin(pol) * math.sin(az), -math.sin(pol) * math.cos(az), math.cos(pol)); return C0 + d * (RR + lift)
def lock(az, p0, p1, sweep, l0, l1, w, flick=0, tone=1., root=.55):
    pts = [on(p0 + (p1 - p0) * t, az + sweep * t ** 1.4, l0 + (l1 - l0) * math.sin(t * 2.2) + flick * t ** 4) for t in np.linspace(0, 1, 6)]
    ob = tube('lock', pts, [w * root, w * (.4 + root), w * 1.05, w * .92, w * .58, .0010], n=30, sides=18, flat=.46, up=tuple(on(p0, az, .1) - C0), shape=lambda a, t: 1 + .11 * np.cos(a * 7 + 3 * t) + .05 * np.cos(a * 13 - 5 * t))
    t = np.repeat(np.linspace(0, 1, 30), 18); add('hair', ob, mix(np.tile(HAIR * tone, (len(t), 1)), srgb('3a2c30'), ramp(t, .35, 1) * .30), head=1)
J = lambda s: rng.normal(0, s)
for row, (p0, p1, n, w) in enumerate(((1.02, 1.52, 20, .021), (1.36, 1.86, 20, .018), (1.62, 2.22, 15, .017))):  # clipped sides and nape
    for i in range(n):
        lim = (1.02, 1.22, 1.85)[row]; a = lim + (2 * math.pi - 2 * lim) * i / (n - 1); b = min(a, 2 * math.pi - a); lock(a + J(.03), p0, p1 + J(.04) - .12 * (1 - ramp(b, 1.2, 1.7)) * (row > 0), J(.10), .001, .005, w, .001, rng.uniform(.8, 1.15))
for i in range(15):  # crown
    a = 1.1 + (2 * math.pi - 2.2) * i / 14; lock(a + J(.06), .25, 1.12 + J(.07), .18 + J(.14), .010, .024, .030, .006, rng.uniform(.85, 1.25))
for layer, (n, base_, l1, w) in enumerate(((11, 1.17, .040, .027), (9, 1.02, .058, .029), (7, .84, .062, .028))):    # the front, rising and falling to his left
    for i in range(n):
        a = -1.0 + 2.0 * i / (n - 1); lock(a + J(.05), base_ - .05 * abs(a) ** 2 + (.035 * math.cos(i * 2.4) + J(.02)) * (layer == 0), .22 + .16 * layer * .3 + J(.05), .50 + J(.10), .004 + .012 * layer, l1 - .016 * abs(a) + J(.004), w, .012 + abs(J(.010)), rng.uniform(.9, 1.35), .12 if layer == 0 else .40)

# set the finished head on his shoulders
TOP = Matrix.Translation(Vector((0, .008, 1.582))) @ Matrix.Scale(.88, 4) @ Matrix.Translation(Vector((0, 0, -1.150)))
for obs in parts.values():
    for ob in obs: ob.data.transform(TOP, shape_keys=True)
EYE = [tuple(TOP @ Vector(e)) for e in EYE]

# ---- clothes ----------------------------------------------------------------------------------------
def shell(SEC):
    S = spline(np.array(SEC, float), 400)
    def f(u, v, off=0.):
        u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float)); q = np.linspace(0, 1, 400); k = [np.interp(v, q, S[:, i]) for i in range(4)]
        s, c = np.sin(u), -np.cos(u); rad = (np.abs(s) ** 2.4 + np.abs(c) ** 2.4) ** (-1 / 2.4)
        P = np.stack([s * rad * k[1], c * rad * k[2] + k[3], k[0]], -1)
        if np.any(off):
            e = 1e-3; nn = np.cross(f(u, np.minimum(v + e, 1)) - f(u, np.maximum(v - e, 0)), f(u + e, v) - f(u - e, v)); nn /= np.maximum(np.linalg.norm(nn, axis=-1), 1e-9)[..., None]
            P = P + nn * np.broadcast_to(off, u.shape)[..., None]
        return P
    return f
def torso(c):
    z = c[:, 2]; hip, ch = 1 - ramp(z, .95, 1.10), ramp(z, 1.16, 1.34); leg = (1 - ramp(z, .80, .95)) * .5
    L, R = ramp(-c[:, 0], .02, .16) * leg, ramp(c[:, 0], .02, .16) * leg
    return dict(hips=hip * (1 - leg * .9), spine=np.maximum(1 - hip - ch, 0), chest=ch, thighL=hip * L, thighR=hip * R)
add('skin', clay('breast', lambda p: join(ell(p, (0, .010, 1.440), (.150, .098, .090)), cap(p, (0, .034, 1.56), (0, .024, 1.46), .062, .070), .05), (-.17, -.11, 1.33), (.17, .13, 1.60), .0055), SKIN * .97, chest=1)
# henley: half open at the neck, hanging loose over his belt
jk = shell([(1.556, .074, .074, .030), (1.540, .090, .084, .026), (1.512, .150, .102, .020), (1.470, .214, .124, .014), (1.395, .240, .146, .006), (1.30, .232, .152, .002), (1.18, .204, .140, .006), (1.08, .194, .134, .010), (.985, .204, .142, .012), (.905, .212, .148, .012), (.888, .209, .145, .012), (.892, .194, .132, .012), (.960, .172, .112, .012)])
v = np.linspace(0, 1, 170); gap = .40 * (1 - ramp(v, .0, .235)) ** 1.15; t = np.linspace(0, 1, 280)
U = gap[:, None] + (2 * math.pi - 2 * gap[:, None]) * t[None]; W = np.repeat(v[:, None], 280, 1); au = np.minimum(U, 2 * math.pi - U)
seam = np.exp(-((W - .800) / .006) ** 2)
fold = .0065 * np.sin(W * 40 + 2.4 * np.sin(U * 2 + .6) + 1.2 * np.sin(U * 5)) * ramp(W, .42, .60) * (1 - ramp(W, .76, .82)) + .0075 * np.sin(U * 9 + 2.5 * np.sin(U * 2) + W * 6) * ramp(W, .55, .75) + .0045 * np.sin((au - 1.3 * W) * 16) * G2((W - .36) / .10) * ramp(au, .5, 1.0) - .003 * seam
bd = outward(grid('shirt', jk(U, W, fold)[::-1], wrap_u=False), (0, .01)); fl = lambda x: x[::-1].ravel()
paint(bd, mix(np.tile(SHIRT, (U.size, 1)), DEEP, np.clip(.50 * np.clip(-fl(fold) / .010, 0, 1) + .45 * fl(seam), 0, 1))); mo = bd.modifiers.new('t', 'SOLIDIFY'); mo.thickness = .008; mo.offset = -1; mo.use_rim = False; apply(bd); bd.data.shade_smooth(); add('cotton', bd, None, **torso(verts(bd)))
def ribbon(us, vs, w, th, col, lift, mat='leather', n=100, smooth=26):
    path = spline(np.stack([us, vs], 1), n); P0 = jk(path[:, 0], path[:, 1], lift); N = P0 - jk(path[:, 0], path[:, 1]); N /= np.linalg.norm(N, axis=1)[:, None]
    for _ in range(smooth): P0[1:-1] = (P0[:-2] + 2 * P0[1:-1] + P0[2:]) / 4
    T = np.gradient(P0, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; B = np.cross(N, T)
    pr = [(-1, -.5), (-.96, .3), (-.82, .55), (-.74, .30), (-.66, .55), (0, .62), (.66, .55), (.74, .30), (.82, .55), (.96, .3), (1, -.5), (0, -.7)]
    ob = grid('ribbon', np.array([[P0[i] + B[i] * w * a + N[i] * th * b for a, b in pr] for i in range(n)]), caps=True); add(mat, ob, col, **torso(verts(ob))); return P0, N, T, B
q = np.linspace(.015, .30, 9)
for s in (1, -1): ribbon([s * (np.interp(a, v, gap) + .055) for a in q], q, .0105, .006, DEEP * 1.25, .004, 'cotton', 60, 4)      # placket
for a in (.10, .17, .24):
    g = np.interp(a, v, gap) + .055; P = jk(g, a, .009); Nn = P - jk(g, a); Nn /= np.linalg.norm(Nn); Tt = np.cross(V(0, 0, 1), Nn); Tt /= np.linalg.norm(Tt)
    bt = lathe('button', [(.0005, -.001), (.0055, -.001), (.0062, .0008), (.0050, .0024), (.0005, .0018)], 20); bt.data.transform(Matrix.Translation(Vector(P)) @ Matrix((tuple(Tt), tuple(np.cross(Nn, Tt)), tuple(Nn))).transposed().to_4x4()); add('rubber', bt, CREAM, chest=1)
cl = [tuple(jk(u, .012, .003) + V(0, 0, .006)) for u in np.linspace(.42, 2 * math.pi - .42, 22)]
add('knit', tube('collar', cl, .0165, n=170, sides=18, flat=.42, up=(0, 0, 1), shape=lambda a, t: 1 + .035 * np.sin(t * 2 * math.pi * 50)), DEEP * 1.35, chest=1)
P0, N, T, B = ribbon([2.95, 2.45, 1.75, .95, .45, -.10, -.80, -1.55, -2.25, -2.75, -3.05, -3.333], [.25, .165, .115, .17, .26, .37, .50, .58, .60, .55, .42, .25], .019, .010, LEATHER, .014, n=280)
bk = int(np.argmin(np.linalg.norm(P0 - jk(.80, .195, .014), axis=1)))
def frame(ob, P, X, Y, Z): ob.data.transform(Matrix.Translation(Vector(P)) @ Matrix((tuple(X), tuple(Y), tuple(Z))).transposed().to_4x4()); return ob
f = lambda p: cut(box(p, (0, 0, 0), (.021, .027, .004), .003), box(p, (0, 0, 0), (.0140, .0200, .02), .002), .002)
add('brass', frame(clay('buckle', f, (-.03, -.036, -.01), (.03, .036, .01), .0014, 1), P0[bk] + N[bk] * .008, T[bk], B[bk], N[bk]), BRASS, chest=1)
def thymus(p):
    d = 1e9
    for s in (-1, 1): d = np.minimum(d, join(ell(p, (s * .011, -.004, 0), (.0105, .019, .005)), ell(p, (s * .007, .015, 0), (.006, .013, .004)), .008))
    return d
pu, pv = -.62, .285; Pp = jk(pu, pv, .006); Np = Pp - jk(pu, pv); Np /= np.linalg.norm(Np); Tp = np.cross(V(0, 0, 1), Np); Tp /= np.linalg.norm(Tp)
add('brass', frame(clay('pin', lambda p: thymus(p / .72) * .72, (-.02, -.02, -.006), (.02, .024, .006), .0011, 1), Pp, Tp, np.cross(Np, Tp), Np), BRASS, chest=1)   # where he trained

# ---- arms -------------------------------------------------------------------------------------------
SHO, ELB, WRI = V(.212, .012, 1.442), V(.288, .022, 1.172), V(.336, -.030, .930)
dr = (WRI - ELB) / np.linalg.norm(WRI - ELB)
for s, sd in ((-1, 'L'), (1, 'R')):
    m = V(s, 1, 1); n, sides = 80, 64; END = SHO + (ELB - SHO) * .66
    sf = lambda a, t: 1 + .035 * np.sin(t * 26 + 1.8 * np.sin(a + 1)) + .03 * np.sin(a * 3 + t * 6) * t
    sl = tube('sleeve', [p * m for p in (V(.090, .014, 1.440), SHO + V(-.004, 0, -.006), SHO + (ELB - SHO) * .34, END, END + (ELB - SHO) * .004, SHO + (ELB - SHO) * .50)], [.062, .078, .078, .080, .071, .062], n=n, sides=sides, shape=sf)
    t = np.repeat(np.linspace(0, 1, n), sides); up_ = ramp(t, .04, .26); a = np.tile(np.arange(sides) / sides * 2 * math.pi, n); fo = sf(a, t) - 1
    add('cotton', sl, mix(mix(np.tile(SHIRT, (len(t), 1)), DEEP, np.clip(-fo / .06, 0, .6)), DEEP * 1.25, G2((t - .56) / .018) * .8), **{'chest': 1 - up_, 'arm' + sd: up_})
    def limb(p):
        d = chain(p, [SHO + (ELB - SHO) * .42, SHO + (ELB - SHO) * .60, ELB], [.046, .052, .041]); d = join(d, chain(p, [ELB, ELB + dr * .075, WRI - dr * .03, WRI + dr * .02], [.041, .046, .031, .0275]), .03)
        return join(d, ball(p, ELB + V(.004, .022, 0), .024), .02)
    lb = clay('arm', limb, (.13, -.10, .88), (.40, .10, 1.52), .0050); c = verts(lb); k = ramp((c - ELB) @ dr, -.045, .045)
    if s < 0: lb.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); lb.data.flip_normals()
    add('skin', lb, mix(np.tile(SKIN, (len(c), 1)), BLUSH, .25 * np.exp(-(np.linalg.norm(c - ELB, axis=1) / .035) ** 2)), **{'arm' + sd: 1 - k, 'fore' + sd: k})
    def hand(p):
        d = join(ell(p, (.050, 0, 0), (.044, .036, .019)), cap(p, (-.02, 0, 0), (.026, 0, 0), .024, .025), .025)
        for y, l, z, r in ((-.0270, .046, 0, .0112), (-.0090, .053, .003, .0118), (.0095, .050, .002, .0114), (.0265, .040, -.002, .0100)):
            b = V(.084, y, z); k1 = b + V(l * .46, y * .10, -.007); k2 = k1 + V(l * .30, 0, -.016); e = k2 + V(l * .16, 0, -.018); d = join(d, chain(p, [b - V(.020, 0, 0), b, k1, k2, e], [r, r * 1.08, r, r * .95, r * .86]), .008)
        d = join(d, chain(p, [V(.018, -.024, -.002), V(.044, -.050, -.009), V(.066, -.060, -.018), V(.080, -.062, -.027)], [.0150, .0138, .0125, .0110]), .016)
        for y in (-.026, -.009, .0095, .026): d = join(d, ball(p, (.080, y, .009), .006), .010)
        return d
    gl = clay('hand', hand, (-.05, -.085, -.060), (.165, .050, .032), .0027); cg = verts(gl); fg = ramp(cg[:, 0], .070, .098); gl.data.transform(Matrix.Scale(1.14, 4))
    hc = mix(np.tile(SKIN, (len(cg), 1)), BLUSH, .26 * ramp(cg[:, 0], .10, .16) + .20 * G2((cg[:, 0] - .082) / .014) * (cg[:, 2] > .004)); hc = mix(hc, srgb('b4805a'), .45 * ramp(-cg[:, 2], .004, .02))
    xa = Vector(tuple(dr)); za = Vector((.70, 0, .45)); za = (za - xa * za.dot(xa)).normalized(); ya = za.cross(xa); frame(gl, WRI + dr * .020, xa, ya, za)
    if s < 0: gl.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); gl.data.flip_normals()
    add('skin', gl, hc, **{'hand' + sd: 1 - fg, 'finger' + sd: fg})
    if s < 0:  # a black watch
        W0 = WRI - dr * .022; X, Y_, Z_ = np.array(xa), np.array(ya), np.array(za)
        for ob, mt, cc in ((tube('strap', [tuple(W0 + Y_ * math.cos(t) * .0345 + Z_ * math.sin(t) * .0335) for t in np.linspace(0, 2 * math.pi, 22)], .0125, n=70, sides=12, flat=.30, up=tuple(Z_), caps=False), 'rubber', srgb('1c1a1e')),
                           (frame(lathe('case', [(.0005, 0), (.022, 0), (.0245, .003), (.0245, .008), (.022, .0105), (.0195, .0105), (.0185, .0090), (.0005, .0090)], 40), W0 + Z_ * .033, X, Y_, Z_), 'steel', srgb('4a4750')),
                           (frame(lathe('dial', [(.0005, 0), (.0182, 0), (.0182, .0006), (.0005, .0006)], 32), W0 + Z_ * .0422, X, Y_, Z_), 'rubber', srgb('0e0d12'))):
            ob.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); ob.data.flip_normals(); add(mt, ob, cc, foreL=1)

# ---- jeans and trainers -----------------------------------------------------------------------------
pel = clay('pelvis', lambda p: ell(p, (0, .014, .925), (.172, .122, .110)), (-.19, -.13, .79), (.19, .15, 1.05), .009); add('denim', pel, TROUSER, hips=1)
for s, sd in ((-1, 'L'), (1, 'R')):
    cr = lambda a, t: 1 + .030 * np.sin(t * 74 + 2.4 * np.sin(a + 1)) * (np.exp(-((t - .52) / .08) ** 2) + 1.7 * ramp(t, .80, .94) + .5 * (1 - ramp(t, .10, .25))) + .018 * np.sin(a * 3 + 5 * t)
    lg = tube('leg', [(s * .080, .014, .950), (s * .094, .012, .760), (s * .102, .002, .510), (s * .106, .012, .300), (s * .108, .020, .100), (s * .108, .020, .096), (s * .108, .020, .150)], [.112, .106, .087, .083, .085, .076, .070], n=170, sides=52, shape=cr)
    c = verts(lg); z = c[:, 2]; th = ramp(z, .455, .565); hp = ramp(z, .84, .96) * .6; a = np.tile(np.arange(52), 170); sm = np.isin(a, (0, 26)).astype(float); worn = G2((z - .70) / .13, (c[:, 1] + .09) / .035)
    dc = mix(np.tile(TROUSER, (len(z), 1)), TROUSER * .55, np.clip(.75 * sm + .5 * np.exp(-((z - .118) / .004) ** 2), 0, 1)); dc = mix(dc, srgb('8a9684'), .35 * worn)
    add('denim', lg, dc, **{'hips': hp, 'thigh' + sd: th * (1 - hp), 'shin' + sd: 1 - th})
    base2 = lambda p: np.maximum(join(join(join(cap(p, (0, .022, .105), (0, .026, .075), .050, .052), ell(p, (0, -.045, .058), (.056, .118, .045)), .050), ball(p, (0, .060, .060), .045), .03), box(p, (0, -.034, .105), (.022, .040, .018), .016), .030), .030 - p[..., 2])
    def out2(p, k=0.): q = np.stack([p[..., 0], p[..., 1], np.zeros_like(p[..., 0])], -1); return join(ell(q, (0, -.062, 0), (.066 + k, .108 + k, .08)), ell(q, (0, .048, 0), (.058 + k, .072 + k, .07)), .05)
    slab = lambda p, lo, hi, k: -join(-out2(p, k), -np.maximum(lo - p[..., 2], p[..., 2] - hi), .008)
    panel = lambda p: np.maximum(base2(p) - .0035, np.maximum(-p[..., 1] - .018 + (p[..., 2] - .06) * .9, p[..., 2] - .125))                                 # navy heel
    toe_ = lambda p: np.maximum(base2(p) - .0030, p[..., 1] + .112 + (p[..., 2] - .05) * .4)
    items = [(clay('shoe', base2, (-.09, -.18, .02), (.09, .13, .165), .0046), 'cloth2', CREAM), (clay('mid', lambda p: slab(p, .014, .046, .001), (-.09, -.19, .0), (.09, .14, .06), .0044, 1), 'rubber', CREAM * 1.08),
             (clay('sole', lambda p: slab(p, -.001, .018, .003), (-.09, -.19, -.012), (.09, .14, .030), .0044, 1), 'rubber', NAVY), (clay('heel', panel, (-.09, -.08, .02), (.09, .13, .14), .0046), 'cloth2', NAVY), (clay('toe', toe_, (-.09, -.19, .02), (.09, -.08, .12), .0046), 'cloth2', NAVY * 1.2)]
    items += [(tube('lace', [(-.032, -.036 - i * .016, .124 - i * .0125), (0, -.046 - i * .0165, .1375 - i * .0125), (.032, -.036 - i * .016, .124 - i * .0125)], .0050, n=22, sides=10, flat=.6), 'knit', srgb('e8e2d4')) for i in range(5)]
    for ob, mt, cc in items:
        c = verts(ob); fz = 1 - ramp(c[:, 2], .085, .145); toe = ramp(-c[:, 1], .055, .100) * fz; move(ob, (s * .108, 0, 0), (0, 0, s * 9), (1.14, 1.14, 1.0)); add(mt, ob, cc, **{'shin' + sd: 1 - fz, 'foot' + sd: fz - toe, 'toe' + sd: toe})

# ---- the receptor key, built lying along x, then slung across his back -------------------------------
KC = V(.006, .196, 1.245); KX = V(.62, 0, .80); KX /= np.linalg.norm(KX); KY = np.cross(V(0, 1, 0), KX)
def key(mat, ob, col): ob.data.transform(Matrix.Scale(1.18, 4)); return add(mat, frame(ob, KC, KX, KY, np.cross(KX, KY)), col, chest=1)
x = np.linspace(-.235, .215, 60)
for ph, mt, cl in ((0, 'brass', BRASS), (math.pi, 'steel', STEEL)):                                                   # alpha and beta chain, wound together
    key(mt, tube('chain', [(q, .0135 * math.cos(q * 26 + ph), .0135 * math.sin(q * 26 + ph)) for q in x], .0115, n=230, sides=14), cl)
for q in (-.235, -.215, .195, .215): key('brass', move(lathe('ring', [(.018, -.008), (.029, -.006), (.031, 0), (.029, .006), (.018, .008)], 36), (q, 0, 0), (0, 90, 0)), BRASS)
key('brass', tube('bow', [(-.318 + math.cos(t) * .074, math.sin(t) * .074 * (1 + .10 * math.cos(2 * t)), 0) for t in np.linspace(0, 2 * math.pi, 26)], .0130, n=120, sides=16), BRASS)
key('brass', clay('lobes', lambda p: thymus((p - V(-.318, 0, 0))[..., [1, 0, 2]] / 1.75) * 1.75, (-.385, -.06, -.014), (-.25, .06, .014), .0024, 1), BRASS)
def prong(p, s, cuts):  # each chain ends in its own fold with its own notches: no two T cells share them
    d = join(ell(p, (.292, s * .033, 0), (.070, .025, .017)), cap(p, (.215, s * .010, 0), (.262, s * .030, 0), .012, .015), .02)
    for a, r in cuts: d = cut(d, ball(p * V(1, 1, .45), (a, s * .058, 0), r), .004)
    return d
key('brass', clay('pa', lambda p: prong(p, 1, ((.262, .011), (.292, .016), (.324, .010))), (.19, -.01, -.024), (.38, .075, .024), .0026), BRASS)
key('steel', clay('pb', lambda p: prong(p, -1, ((.272, .014), (.306, .009), (.330, .013))), (.19, -.075, -.024), (.38, .01, .024), .0026), STEEL)
key('charge', clay('charge', lambda p: ell(p, (.300, 0, 0), (.030, .0105, .0105)), (.26, -.016, -.016), (.34, .016, .016), .0024, 1), V(1, 1, 1))   # dark until he meets the one it fits, again
for q in (-.150, .120):  # leather keepers
    key('leather', tube('kp', [(q, math.cos(t) * .031, math.sin(t) * .031 - .004) for t in np.linspace(0, 2 * math.pi, 16)], .0125, n=50, sides=10, flat=.4), LEATHER)
    b = KC + KX * q * 1.18; add('leather', tube('hold', [tuple(b + V(0, -.020, 0)), tuple(b + V(0, -.040, 0)), tuple(b + V(0, -.066, 0))], .013, n=8, sides=10), LEATHER, chest=1)
TS = KC + KX * -.392 * 1.18; TS = V(*TS)  # his old graduation tassel, still on the bow
add('knit', tube('cord', [TS, TS - V(0, 0, .035), TS - V(0, 0, .060)], .0042, n=14, sides=8), srgb('d8a24a'), lantern=1)
kn = lathe('knot', [(.0005, -.012), (.009, -.010), (.012, 0), (.009, .010), (.0005, .012)], 20); move(kn, tuple(TS - V(0, 0, .066))); add('knit', kn, srgb('d8a24a'), lantern=1)
for i in range(16):
    a = i * 2.4; r = .003 + .009 * math.sqrt(i / 16); b = TS - V(0, 0, .072) + V(math.cos(a) * r * .6, math.sin(a) * r * .6, 0)
    add('knit', tube('fr', [b, b + V(math.cos(a) * r * .5, math.sin(a) * r * .5, -.035), b + V(math.cos(a) * r * .7, math.sin(a) * r * .7, -.074 + J(.003))], [.0030, .0036, .0026], n=10, sides=6), srgb('d8a24a') * rng.uniform(.8, 1.1), lantern=1)

# ---- skeleton ---------------------------------------------------------------------------------------
arm = bpy.data.armatures.new('rig'); rig = bpy.data.objects.new('guardian', arm); bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, a, b, parent=None):
    e = arm.edit_bones.new(n); e.head = Vector(a); e.tail = Vector(b); e.use_deform = True
    if parent: e.parent = arm.edit_bones[parent]
bone('hips', (0, .012, .93), (0, .012, 1.05)); bone('spine', (0, .012, 1.05), (0, .012, 1.22), 'hips'); bone('chest', (0, .012, 1.22), (0, .018, 1.47), 'spine')
bone('neck', (0, .034, 1.525), (0, .030, 1.625), 'chest'); bone('head', (0, .030, 1.625), (0, .030, 1.92), 'neck')
for sd, e, s in (('L', EYE[0], -1), ('R', EYE[1], 1)):
    e = V(*e); m = V(s, 1, 1)
    bone('eye' + sd, e, e + V(0, -.05, 0), 'head'); bone('lid' + sd, e, e + V(0, -.05, 0), 'head'); bone('brow' + sd, (s * .053, -.11, 1.782), (s * .053, -.15, 1.782), 'head')
    bone('arm' + sd, SHO * m, ELB * m, 'chest'); bone('fore' + sd, ELB * m, WRI * m, 'arm' + sd); bone('hand' + sd, WRI * m, (WRI + dr * .10) * m, 'fore' + sd); bone('finger' + sd, (WRI + dr * .102) * m, (WRI + dr * .16) * m, 'hand' + sd)
    bone('thigh' + sd, (s * .088, .012, .910), (s * .102, .002, .505), 'hips'); bone('shin' + sd, (s * .102, .002, .505), (s * .108, .020, .10), 'thigh' + sd)
    bone('foot' + sd, (s * .108, .020, .10), (s * .112, -.082, .03), 'shin' + sd); bone('toe' + sd, (s * .112, -.082, .03), (s * .124, -.17, .03), 'foot' + sd)
bone('lantern', TS, TS - V(0, 0, .12), 'chest'); bpy.ops.object.mode_set(mode='OBJECT')

skin_keys = [o for o in parts['skin'] if o.data.shape_keys]; parts['face'] = skin_keys; parts['skin'] = [o for o in parts['skin'] if o not in skin_keys]
KEEP = dict(cotton=.6, denim=.6, lens=.6, leather=.55, brass=.5, steel=.5, hair=.6, eye=.7, rubber=.5, knit=.6, cloth2=.6, skin=.6)
objs = []
for mat, obs in parts.items():
    ob = merge(mat, obs); nm = 'skin' if mat == 'face' else mat; ob.data.materials.clear(); ob.data.materials.append(bpy.data.materials.get(nm) or bpy.data.materials.new(nm))
    if mat in KEEP: m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = KEEP[mat]; apply(ob); ob.data.shade_smooth()
    ob.parent = rig; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = rig; objs.append(ob)
if 'SHOW_KEY' in os.environ: parts['face'][0].data.shape_keys.key_blocks[os.environ['SHOW_KEY']].value = 1
print('TRIS', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs), {o.name: len(o.data.vertices) for o in objs})
