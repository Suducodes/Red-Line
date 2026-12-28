"""The kit for the city inside the vein: a few houses, landmarks and bridges, each made three times (0 close, 1 middle, 2 far).
The browser stands them up thousands of times (src/city.ts). Every piece is modelled on its own spot of a wide grid, see EXTRA."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
from kit import _place
SPOT, INFO = {}, {}
TILES = [srgb(h) for h in ('7a2226', '5c2a3c', '8c4a30', '6a2030')]
GAP = 420.0
class piece:
    """with piece('drum', 0): everything added belongs to that piece at that level of detail."""
    def __init__(s, name, L): s.k = f'{name}_{L}'; s.at = V(len(SPOT) % 8 * GAP, len(SPOT) // 8 * GAP, 0); SPOT[s.k] = [float(s.at[0]), 0., float(-s.at[1])]
    def __enter__(s): _place[0] = Matrix.Translation(Vector(s.at)); global K; K = s.k; return s
    def __exit__(s, *a): flush(); _place[0] = None
def put_(m, o, c, a=1.): return add(f'{K}@{m}', o, c, a)
def uv_(ob, uv): at = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', np.asarray(uv, np.float32).ravel()); return ob
BATCH = {}
class lifted:
    """The next few things stand on top of what is already there."""
    def __init__(s, z): s.z = z
    def __enter__(s): flush(); s.old = _place[0]; _place[0] = s.old @ Matrix.Translation(Vector((0, 0, s.z)))
    def __exit__(s, *a): flush(); _place[0] = s.old
def quads(m, v, f, col, P=(0, 0, 0), R=(1, 0, 0), U=(0, 1, 0), N=(0, 0, 1), uv=None):
    """Small things go into one big mesh per piece and material: a thousand separate objects would take minutes. Corners are not shared, so edges stay crisp."""
    v = np.asarray(v, float) @ np.array([R, U, N], float) + V(*P); f = np.asarray(f); BATCH.setdefault((K, m), []).append((v[f.ravel()], np.broadcast_to(np.asarray(col, float), (f.size, 3)), np.zeros((f.size, 2)) if uv is None else np.asarray(uv, float)[f.ravel()], f.shape))
def flush():
    for (k, m), L in BATCH.items():
        F, n = [], 0
        for v, _, _, (r, c) in L: F += [tuple(range(n + i * c, n + i * c + c)) for i in range(r)]; n += r * c
        o = mesh('bt', np.concatenate([l[0] for l in L]), F); uv_(o, np.concatenate([l[2] for l in L])); add(f'{k}@{m}', o, np.concatenate([l[1] for l in L]))
    BATCH.clear()
def box_(c, h, m, col, R=(1, 0, 0), U=(0, 1, 0), N=(0, 0, 1), P=(0, 0, 0)):
    quads(m, [(c[0] + sx * h[0], c[1] + sy * h[1], c[2] + sz * h[2]) for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)], [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)], col, P, R, U, N)

def pane(P, N, w, h, q, L, arch=.40):
    R, U, N = basis(N); P = V(*P) + N * (.30 if L == 1 else .17)
    sup = lambda t, k: (np.sign(math.cos(t)) * abs(math.cos(t)) ** arch * w * k, np.sign(math.sin(t)) * abs(math.sin(t)) ** (.24 if math.sin(t) < 0 else .86) * h * k)
    n = 8 if L else 16; k = 1.18 if L else 1.0; a = np.linspace(0, 2 * math.pi, n, endpoint=False) + (.45 if L else 0)
    v = [(*sup(t, k), 0) for t in a]; quads('window', v, [tuple(range(n))], V(1, q.random(), q.random()), P, R, U, N, [(x / w * .5 + .5, y / h * .5 + .5) for x, y, _ in v])
    if L: return
    fr = [(*sup(t, k), z) for k, z in ((.98, 0), (1.0, .13), (1.22, .15), (1.26, -.05)) for t in a]; quads('stone', fr, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)[::-1] for j in range(3) for i in range(n)], CREAM * q.uniform(.6, .85), P, R, U, N)
    box_((0, -h - .12, .14), (w * 1.25, .06, .18), 'stone', CREAM * .7, R, U, N, P)
    box_((0, 0, .02), (.03, h * .9, .02), 'wood', WOOD, R, U, N, P); box_((0, h * .15, .02), (w * .9, .03, .02), 'wood', WOOD, R, U, N, P)
    if q.random() < .55:
        for s in (-1, 1): box_((s * w * 1.55, 0, .05), (w * .40, h * .92, .04), 'wood', srgb('4a4a44') if q.random() < .5 else srgb('5c4636'), R, U, N, P)

def body(L, prof, h, fl, nw, wall, q, c=(0, 0), start=1.6, pw=.62, ph=.95, flat=None, sides=None):
    """A round (or squarish: flat) house wall with its windows. prof(t) = radius at height t*h."""
    nu = sides or (52, 18, 7)[L]; zs = np.linspace(0, h, (max(int(h * 1.1), 10), max(int(h / fl) + 2, 4), 4 if h > 30 else 3)[L]); ang = np.arange(nu) / nu * 2 * math.pi; sd = q.uniform(0, 9)
    sq = lambda a: 1 if not flat else 1 / (np.abs(np.cos(a)) ** flat + np.abs(np.sin(a)) ** flat) ** (1 / flat)
    def R(a, z):
        r = np.vectorize(prof)(np.clip(z / h, 0, 1)) * sq(a) * (1 + .03 * np.sin(a * 5 + z * .08 + sd) + .012 * np.sin(a * 11 - z * .2) * (L == 0))
        return r + (.28 * np.exp(-(((z - start + .8) % fl) / .22) ** 2) * (z > 1.2) if L == 0 else 0)
    S = lambda a, z: np.stack([c[0] + R(a, z) * np.cos(a), c[1] + R(a, z) * np.sin(a), np.broadcast_to(z, np.shape(R(a, z)))], -1)
    A, Z_ = np.meshgrid(ang, zs); P = S(A, Z_); rim = P[-1]; mid_ = rim.mean(0)
    P = np.concatenate([P, (mid_ + (rim - mid_) * .86)[None], (mid_ + (rim - mid_) * .82 - V(0, 0, .5))[None]]) if L == 0 else P
    o = grid('w', P, caps=True); v = verts(o); n1 = noise(v, .30, int(sd * 9)); n2 = noise(v, 1.3, int(sd * 7) + 1)
    col = mix(np.tile(wall, (len(v), 1)), wall * .5, np.clip(.35 + .5 * n1, 0, 1) * .6); col = mix(col, srgb('c98a6a'), np.clip(n2 - .3, 0, 1) * .4); col = mix(col, srgb('3a1a24'), np.exp(-v[:, 2] / 1.5) * .6)
    if L == 0: col = mix(col, CREAM * .7, np.exp(-(((v[:, 2] - start + .8) % fl) / .22) ** 2) * (v[:, 2] > 1.2) * .8)
    if L == 2: put_('face', uv_(o, np.stack([(np.arctan2(v[:, 1] - c[1], v[:, 0] - c[0]) / (2 * math.pi)) % 1 * nw, (v[:, 2] - start + .0) / fl], 1)), col); return S
    put_('wall', o, col)
    for z in np.arange(start + ph + .25, h - ph * .9, fl):
        for i in range(nw):
            if q.random() < .10: continue
            a = (i + .5 + .22 * ((z / fl) % 2 > 1)) / nw * 2 * math.pi; p = S(np.array(a), np.array(z)); N = V(p[0] - c[0], p[1] - c[1], 0)
            if flat: d = (S(np.array(a + .03), np.array(z)) - S(np.array(a - .03), np.array(z))); N = V(d[1], -d[0], 0)
            pane(p, N, pw, ph, q, L)
    return S
def ring(r, z, w, m, col, L, c=(0, 0), k=.6): put_(m, lathe('r', [(r - w, z - w * k), (r + w * .6, z - w * k), (r + w, z), (r + w * .7, z + w * k), (r - w, z + w * k)], (44, 18, 8)[L]), col) if c == (0, 0) else put_(m, move(lathe('r', [(r - w, z - w * k), (r + w * .6, z - w * k), (r + w, z), (r + w * .7, z + w * k), (r - w, z + w * k)], (44, 18, 8)[L]), (*c, 0)), col)
def rail(r, z, L, c=(0, 0)):
    if L: return
    for zz, w in ((1.1, .05), (.6, .025)): put_('iron', tube('rl', [(c[0] + r * math.cos(t), c[1] + r * math.sin(t), z + zz) for t in np.linspace(0, 2 * math.pi, 24)], w, n=48, sides=4), IRON)
    for t in np.linspace(0, 2 * math.pi, int(r * 7), endpoint=False): box_((c[0] + r * math.cos(t), c[1] + r * math.sin(t), z + .55), (.02, .02, .55), 'iron', IRON)
def dome(r, z, h, col, L, c=(0, 0), ribs=9, tip=True):
    t = np.linspace(0, 1, (14, 6, 3)[L]); pr = [(r * (1.10 if i == 0 else 1) * math.cos(x * math.pi / 2) ** .8 + .02, z + h * math.sin(x * math.pi / 2) ** 1.1) for i, x in enumerate(t[:-1])] + [(.02, z + h)]
    o = lathe('d', [(r * .9, z - .2)] + pr, (54, 18, 8)[L], (lambda P, a: P * (1 + .035 * np.abs(np.cos(a * ribs / 2)))[None, :, None] ** V(1, 1, 0)) if L == 0 else None); move(o, (*c, 0)); put_('paint', o, col)
    if tip: o = lathe('t', [(.02, z + h - .2), (r * .07 + .1, z + h), (r * .05 + .06, z + h + r * .16), (r * .10 + .1, z + h + r * .24), (r * .02 + .02, z + h + r * .5)], (12, 6, 4)[L]); move(o, (*c, 0)); put_('brass', o, BRASS)
def lantern(p, r, L, k=1.): o = lathe('l', [(.01, -r * 1.2), (r * .55, -r * .92), (r * .92, -r * .45), (r, .1 * r), (r * .8, r * .7), (r * .4, r), (.01, r * 1.1)] if L < 2 else [(.01, -r * 1.2), (r, 0), (.01, r * 1.1)], (16, 12, 6)[L]); move(o, p); put_('glow', o, V(1, .60, .28), k)
def limb(pts, r, m, col, L, sides=(14, 7, 4)): put_(m, tube('li', pts, r, n=(len(pts) * 6, len(pts) * 2, len(pts))[L], sides=sides[L]), col)
def frond(x, y, z, h, q, L):  # the vessel's own sugar fuzz, grown to the size of trees
    for i in range((13, 7, 4)[L]):
        a = q.uniform(0, 6.28); b = h * q.uniform(.25, .6); w = h * (.035, .07, .12)[L]; d = V(math.cos(a), math.sin(a), 0); e = V(-d[1], d[0], 0); H = h * q.uniform(.6, 1.05); n = (6, 3, 2)[L]
        pts = [V(x, y, z) + d * b * t ** 2 + V(0, 0, H * t * (1.25 - .3 * t * t)) for t in np.linspace(0, 1, n + 1)]
        v = [p + e * w * s * math.sin(min(t * 1.15 + .12, 1) * math.pi) ** .8 for t, p in zip(np.linspace(0, 1, n + 1), pts) for s in (-1, 1)]
        t = np.repeat(np.linspace(0, 1, n + 1), 2)[:, None]; tip = [srgb('e8a06a'), srgb('d0705a'), srgb('b8506a')][q.integers(3)]; f = np.array([(2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2) for j in range(n)]); quads('leaf', v, f, (srgb('4a1c28') * (1 - t) + tip * t)[f.ravel()])

def leaflets(r, z, h, n, L, col, flare=1.35):
    """A crown of valve leaflets: the shape of the heart's own gates."""
    for i in range(n):
        a0 = i / n * 2 * math.pi; U_, V_ = (15, 6, 3)[L], (10, 4, 2)[L]
        P = np.array([[(lambda a, k: (math.cos(a) * r * k, math.sin(a) * r * k, z + h * v * (1 - .45 * abs(u) ** 2.4)))(a0 + u * math.pi / n * (1 - .25 * v), 1 + (flare - 1) * v ** 1.7 - .10 * math.cos(u * 1.5) * v) for u in np.linspace(-1, 1, U_)] for v in np.linspace(0, 1, V_)])
        o = grid('lf', P, wrap_u=False)
        if L < 2: m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .22; apply(o); o.data.shade_smooth()
        put_('leaf', o, mix(np.tile(col, (len(o.data.vertices), 1)), CREAM * .8, np.clip((verts(o)[:, 2] - z) / h, 0, 1) ** 3 * .5))

def slim(L):
    q = np.random.default_rng(3); h = 27; body(L, lambda t: 4.7 * (1 + .22 * math.exp(-t * 14) - .10 * t * t + .10 * math.exp(-((1 - t) / .03) ** 2)), h, 3.4, 9, WALLS[0], q)
    for i in range(3): a = i * 2.1 + .4; d = V(math.cos(a), math.sin(a), 0); limb([d * 1.6 + V(0, 0, h - .6), d * 2.0 + V(0, 0, h + 2), d * 3.2 + V(0, 0, h + 4.4 + i), d * 3.4 + V(0, 0, h + 6 + i)], [1.3, .9, .8, 1.05], 'wall', WALLS[0] * .8, L)
    INFO['slim'] = (5.6, h)
def drum(L):
    q = np.random.default_rng(5); h = 15; body(L, lambda t: 7.6 * (1 + .12 * math.exp(-t * 9) + .03 * math.sin(t * 5)), h, 3.6, 14, WALLS[4], q)
    for z in (5.0, 12.2): ring(8.1, z, .75, 'stone', CREAM * .65, L); rail(8.7, z + .3, L)
    ring(7.9, h, .8, 'stone', CREAM * .7, L); dome(7.3, h + .7, 6.4, TILES[0], L); INFO['drum'] = (9, h + 8)
def twin(L):
    q = np.random.default_rng(7)
    for c, r, h, w in (((-3.4, 0), 4.6, 33, WALLS[2]), ((4.6, 1.2), 4.2, 22, WALLS[1])): body(L, lambda t: r * (1 + .2 * math.exp(-t * 12) + .05 * math.sin(t * 7)), h, 3.4, 8, w, q, c); ring(r + .2, h, .6, 'stone', CREAM * .65, L, c); dome(r, h + .1, r * 1.5, TILES[1] if h > 30 else TILES[2], L, c)
    limb([(-1, .4, 17), (1.5, .8, 18.2), (3.5, 1, 17)], [1.2, 1.0, 1.2], 'stone', CREAM * .55, L); INFO['twin'] = (8.5, 40)
def row(L):
    q = np.random.default_rng(9)
    for i, (h, w) in enumerate(((12.5, 3), (15.5, 4), (11, 0), (14, 2))):
        x = -11.2 + i * 7.5; y = -.06 * (x * x) / 6; body(L, lambda t: 4.0 * (1 + .06 * math.exp(-t * 8)), h, 3.4, 8, WALLS[w], q, (x, y), flat=4.0, sides=(40, 16, 8)[L])
        t = np.linspace(0, 1, (10, 5, 3)[L]); pr = [(4.5 * (1 - s ** 1.7) + .05, h - .1 + 5.2 * s ** .8) for s in t]; n = (40, 16, 8)[L]; a = np.arange(n) / n * 2 * math.pi; sq = 1 / (np.abs(np.cos(a)) ** 4 + np.abs(np.sin(a)) ** 4) ** .25
        P = np.array([[(x + r * k ** (1 if r > 1.5 else .3) * math.cos(b), y + r * k ** (1 if r > 1.5 else .3) * math.sin(b), z) for b, k in zip(a, sq)] for r, z in pr]); put_('paint', grid('rf', P), TILES[i])
        limb([(x + 2, y - .8, h + 1), (x + 2.1, y - .8, h + 4), (x + 2.5, y - .6, h + 5.8)], [.55, .42, .55], 'wall', WALLS[w] * .7, L)
    INFO['row'] = (13, 19)
def stack(L):
    q = np.random.default_rng(12); z = 0
    for r, h, n, w in ((13, 34, 22, 1), (10, 30, 18, 3), (7.2, 26, 13, 5)):
        with lifted(z): body(L, lambda t: r * (1 + .05 * math.exp(-t * 6) - .05 * t), h, 3.7, n, WALLS[w], q, ph=1.15, pw=.75)
        ring(r + .8, z + h, 1.3, 'stone', CREAM * .7, L); rail(r + 1.6, z + h + .6, L); z += h
        for i in range((12, 8, 5)[L]): a = q.uniform(0, 6.28); frond(math.cos(a) * r * .88, math.sin(a) * r * .88, z + .3, 3.2, q, L)
    for i in range(8):
        a = i / 8 * 2 * math.pi; d = V(math.cos(a), math.sin(a), 0); limb([d * 18, d * 15.4 + V(0, 0, 14), d * 13.4 + V(0, 0, 32), d * 10.8 + V(0, 0, 40), d * 10.2 + V(0, 0, 62), d * 7.8 + V(0, 0, 68)], [1.9, 1.3, 1.0, .8, .7, .5], 'stone', CREAM * .55, L)
    leaflets(6.8, z + .4, 13, 6, L, srgb('c8705a'), 1.7); lantern((0, 0, z + 9), 3.0, L, 1.); INFO['stack'] = (17, 104)
def hall(L):
    q = np.random.default_rng(15); body(L, lambda t: 21 * (1 + .03 * math.exp(-t * 6)), 15, 7, 26, srgb('a8705a'), q, pw=1.25, ph=2.3, start=.8)
    for i in range((26, 26, 0)[L]): a = i / 26 * 2 * math.pi; d = V(math.cos(a), math.sin(a), 0); limb([d * 22.6, d * 22.0 + V(0, 0, 7), d * 22.4 + V(0, 0, 15)], [.75, .5, .8], 'stone', CREAM * .7, max(L, 1) if L else 0, (8, 5, 4))
    ring(22, 15.2, 1.6, 'stone', CREAM * .75, L); rail(23.2, 16, L); leaflets(20, 16, 20, 3, L, srgb('b8483c'), 1.12); leaflets(12.5, 15.5, 30, 3, L, srgb('d98a70'), .55); lantern((0, 0, 46), 2.6, L); INFO['hall'] = (25, 44)
def spire(L):
    q = np.random.default_rng(18); h = 165; pr = lambda t: 11 * math.exp(-t * 9) + 5.2 * (1 - t) ** .8 + 1.0; body(L, pr, h, 5.5, 8, WALLS[3], q, ph=1.3, pw=.7, sides=(40, 14, 7)[L])
    for t, r in ((.36, 9), (.60, 7), (.80, 5)): ring(r, h * t, 1.6, 'stone', CREAM * .7, L); rail(r + 1.2, h * t + .8, L); body_ = lathe('cb', [(r - 1.5, h * t + .5), (r - 1.2, h * t + 5), (r - 1.8, h * t + 5.6), (1.5, h * t + 8)], (40, 16, 8)[L]); put_('face', uv_(body_, [(math.atan2(y, x) / 6.283 % 1 * 20, (z - h * t - 1) / 4.6) for x, y, z in verts(body_)]), WALLS[5])
    leaflets(2.0, h, 9, 5, L, srgb('d98a70'), 2.4); lantern((0, 0, h + 7), 2.3, L); INFO['spire'] = (12, h + 10)
def hive(L):
    q = np.random.default_rng(21); z = 0
    for i, (r, h) in enumerate(((19, 7.2), (15.4, 7), (12, 7), (8.6, 7), (5, 6.5))):
        with lifted(z): body(L, lambda t: r * (1 + .02 * math.sin(t * 6)), h, 3.4, int(r * 1.5), WALLS[(i + 2) % 6], q, start=1.0)
        ring(r + .5, z + h, .8, 'stone', CREAM * .7, L); z += h
        for _ in range(int(r * (1.6, .9, .35)[L])): a = q.uniform(0, 6.28); frond(math.cos(a) * r * .93, math.sin(a) * r * .93, z + .2, q.uniform(1.5, 3), q, L)
    dome(4.6, z, 4.5, TILES[0], L); INFO['hive'] = (21, 40)
def grove(L):
    q = np.random.default_rng(24)
    for i in range((9, 7, 4)[L]): a = i * 2.4; r = 1.1 * i ** .8; frond(math.cos(a) * r, math.sin(a) * r, 0, q.uniform(5, 9), q, L)
    INFO['grove'] = (7, 9)
def rib(L):
    """One twenty-fourth of an elastic ring that holds the vessel open. People live in it. x runs round the vessel; z = 0 is the wall."""
    R = 420.; n, m = (60, 20, 6)[L], (24, 12, 6)[L]; pr = [(10 * math.cos(t) * (1 + .15 * math.cos(2 * t)), 13 + 14 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, m, endpoint=False)]
    f = lambda a, y, z: (math.sin(a) * (R - z), y, R - math.cos(a) * (R - z)); A = np.linspace(-math.pi / 24, math.pi / 24, n)
    o = grid('rb', np.array([[f(a, y * (1 + .03 * math.sin(a * 190)), z) for y, z in pr] for a in A])); o.data.flip_normals(); v = verts(o); u = np.tile(np.arange(m), n); uv = np.stack([np.repeat(A, m) * R / 5.2, np.array([pr[k][1] for k in u]) / 6.2], 1)
    put_('face', uv_(o, uv), mix(np.tile(srgb('8c4640'), (len(v), 1)), CREAM * .6, np.clip(.3 + .5 * noise(v, .12, 3), 0, 1) * .6))
    for s in (-1, 1): put_('stone', tube('bd', [f(a, s * 9.6, 21) for a in A[::max(1, n // 12)]], 1.3, n=n, sides=(8, 5, 3)[L]), CREAM * .75)
    INFO['rib'] = (28, 27)
def span(L):
    """One 24 m bay of a high street in the air. x along it, z = 0 is where people walk, 13 m wide."""
    X_ = np.linspace(-12, 12, (30, 10, 4)[L]); arch = lambda x: -2.2 - 7.5 * (abs(x) / 12) ** 2.6
    sec = [(6.9, .0), (6.9, -1.0), (5.6, None), (-5.6, None), (-6.9, -1.0), (-6.9, 0)]; o = grid('sp', np.array([[(x, y, arch(x) if z is None else z) for y, z in sec] for x in X_]), wrap_u=False); put_('stone', o, CREAM * .5); o.data.flip_normals()
    P = np.array([[(x, y, 0) for x in np.linspace(-12, 12, (14, 6, 2)[L])] for y in np.linspace(-6.9, 6.9, (9, 5, 2)[L])]); put_('pave', grid('pv', P, wrap_u=False), CREAM * .62)
    for s in (-1, 1):
        box_((0, s * 6.7, 1.02), (12, .22, .10), 'stone', CREAM * .8); box_((0, s * 6.7, .10), (12, .26, .12), 'stone', CREAM * .7)
        if L < 2:
            for x in np.arange(-11.5, 12, (.75, 1.5)[L]): box_((x, s * 6.7, .55), (.13, .11, .4), 'stone', CREAM * .7)
        else: box_((0, s * 6.7, .55), (12, .10, .4), 'stone', CREAM * .6)
        x = 6 * s; limb([(x, s * 6.4, 0), (x, s * 6.3, 2.5), (x, s * 6.0, 4.2), (x, s * 5.0, 4.6), (x, s * 4.5, 4.2)], [.16, .09, .07, .06, .05], 'iron', IRON, L, (7, 4, 3)); lantern((x, s * 4.5, 3.8), .34, L)
    INFO['span'] = (12, 5)
def pier(L):
    o = tube('pr', [(0, 0, z) for z in (0, .1, .5, .9, 1)], [5.2, 3.6, 2.9, 3.4, 6.2], n=(40, 12, 5)[L], sides=(30, 12, 6)[L], flat=1.3, shape=(lambda a, s: 1 + .07 * np.cos(a * 7) + .03 * np.sin(s * 90)) if L == 0 else None); c = verts(o); c[:, 2] = np.linspace(0, 1, 2) @ [0, 1] * 0 + c[:, 2]; put_('wall', o, mix(np.tile(srgb('a4584c'), (len(c), 1)), srgb('4a222c'), np.clip(.4 + .5 * noise(c, 1.7, 5), 0, 1) * .6)); INFO['pier'] = (4, 1)
def ferry(L):
    """A red cell the size of a ferry: the biconcave disc, with a deck cabin round its rim and lanterns below."""
    pr = [(.05, .55), (2.2, .62), (4.2, 1.25), (5.8, 1.35), (6.9, .75), (7.2, 0), (6.9, -.75), (5.8, -1.35), (4.2, -1.25), (2.2, -.62), (.05, -.55)]; o = lathe('f', pr[::-1], (48, 20, 9)[L]); put_('paint', o, srgb('a8201e'))
    ring(7.15, 0, .28, 'brass', BRASS, L); b = lathe('cb', [(2.6, .4), (2.6, 1.9), (2.9, 2.0), (.1, 2.7)], (30, 14, 7)[L]); put_('face', uv_(b, [(math.atan2(y, x) / 6.283 % 1 * 12, (z - .75) / 1.3) for x, y, z in verts(b)]), CREAM * .7)
    for i in range((10, 6, 3)[L]): a = i / (10, 6, 3)[L] * 6.283; lantern((math.cos(a) * 6.2, math.sin(a) * 6.2, -1.7), .38 if L < 2 else .8, max(L, 1))
    INFO['ferry'] = (7, 3)
def barge(L):
    n = (24, 10, 5)[L]; P = np.array([[(x, math.cos(t) * 2.6 * math.sin(min(max((x + 9) / 18, .02), .98) * math.pi) ** .45, -1.3 * max(math.sin(t), 0) + .7 * (abs(x) / 9) ** 3) for t in np.linspace(0, math.pi, (12, 7, 4)[L])] for x in np.linspace(-9, 9, n)]); o = grid('h', P, wrap_u=False); put_('wood', o, srgb('6a3a2c'))
    box_((0, 0, .15), (7.2, 2.1, .1), 'wood', srgb('8a5c3c'))
    for x in (-4, -1, 2): box_((x, 0, .9), (1.1, 1.3, .7), 'cloth', [srgb('a8582e'), srgb('8e1a1f'), srgb('d9c4a0')][(x + 4) // 3])
    limb([(5.5, 0, 0), (5.6, 0, 3), (6.2, 0, 3.8)], [.12, .09, .06], 'iron', IRON, L); lantern((6.4, 0, 3.4), .45, L); INFO['barge'] = (9, 3)
def tram(L):
    pr = [(1.35 * np.sign(math.cos(t)) * abs(math.cos(t)) ** .55, 1.75 + 1.5 * np.sign(math.sin(t)) * abs(math.sin(t)) ** .55) for t in np.linspace(0, 2 * math.pi, (24, 12, 6)[L], endpoint=False)]; X_ = [-5.2, -5.0, -4.4, 4.4, 5.0, 5.2]; k = [.5, .82, 1, 1, .82, .5]
    o = grid('t', np.array([[(x, y * s, 1.75 + (z - 1.75) * s) for y, z in pr] for x, s in zip(X_, k)]), caps=True); o.data.flip_normals(); v = verts(o); put_('face', uv_(o, np.stack([(v[:, 0] + 5) / 1.3, (v[:, 2] - 1.35) / 1.3], 1)), mix(np.tile(srgb('d9bf9a'), (len(v), 1)), srgb('a81e1e'), (v[:, 2] < 1.3).astype(float))); INFO['tram'] = (5, 3)
KIT = [slim, drum, twin, row, stack, hall, spire, hive, grove, rib, span, pier, ferry, barge, tram]
ONLY = os.environ.get('ONLY', '').split()  # a quick look builds just the piece it shows
for f in KIT:
    for L in range(3):
        if ONLY and f'{f.__name__}_{L}' not in ONLY: continue
        with piece(f.__name__, L): f(L)
objs = finish()
for o in objs:
    if 'uvw' not in o.data.attributes: o.data.attributes.new('uvw', 'FLOAT2', 'POINT')
EXTRA = dict(spots=SPOT, info=INFO)
def rig(layer):
    """'town' = the glow of its own windows and lamps on the walls; 'heart' = how open each point is to the sky around it (used for all outside light)."""
    sc = bpy.context.scene; bg = sc.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1 if layer != 'town' else 0
    for m in bpy.data.materials:
        for n in m.node_tree.nodes:
            if n.type == 'BSDF_PRINCIPLED' and layer == 'heart':
                for l in list(m.node_tree.links):
                    if l.to_socket == n.inputs['Base Color']: m.node_tree.links.remove(l)
                n.inputs['Base Color'].default_value = (.25, .25, .25, 1); n.inputs['Emission Strength'].default_value = 0
            for l in list(m.node_tree.links):
                if n.type == 'BSDF_PRINCIPLED' and layer == 'heart' and l.to_node == n: m.node_tree.links.remove(l)
    if not bpy.data.objects.get('floor'):
        for k, p in SPOT.items():
            if k[:-2] in ('span', 'ferry', 'tram', 'barge', 'rib'): continue
            bpy.ops.mesh.primitive_circle_add(radius=60, fill_type='NGON', location=(p[0], -p[2], -.02)); bpy.context.object.name = 'floor'
    if layer == 'all':
        for i in range(8): l = bpy.data.lights.new('l', 'SUN'); l.energy = 2; l.color = (1, .6, .35); o = bpy.data.objects.new('l', l); o.rotation_euler = (1.1, 0, .6); sc.collection.objects.link(o); break
def see(k, d, e=.45): p = V(*SPOT[k]); c = V(p[0], -p[2], 0); h = INFO[k[:-2]][1]; return (tuple(c + V(d * .75, -d, h * .5 + d * e)), tuple(c + V(0, 0, h * .42)), 32)
VIEWS = {k: see(k, max(INFO[k[:-2]][0] * 3.2, INFO[k[:-2]][1] * 1.25)) for k in SPOT}
