"""The Diaphragm: market lanes inside the muscle that pulls every breath. x right, y towards the heart, z up.
The lanes = capillaries, so couriers never leave them. The workshops = the inside of one muscle cell, open to the lane at a counter:
  bakery = mitochondrion (its folded shelves are the cristae), weaver = ribosome (two-part drum, a strand of message running through),
  sorting office = Golgi (a stack of flat curved shelves), rope yard = the fibres that pull. Striped stone = the stripes of muscle.
The front of every house follows one line round the walkable shape, so lanes, corners and courts always fit together."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
import sculpt, kit
rng = np.random.default_rng(23)
ROSE, CLAY, CORAL, PLUM, SAND, HONEY = [srgb(h) for h in ('c4685a', 'b5563f', 'd98066', '8a3f4e', 'e2b896', 'd99a5c')]
PALE, DARK = srgb('e6c7a2'), srgb('a4483f')
GOLD, WINE, OLIVE = srgb('e0a03c'), srgb('8e1a24'), srgb('5c6a38')

# ---- where you can walk ---------------------------------------------------------------------------------
LANES = dict(south=[(0, -2), (0, 16), (5, 34), (-3, 52), (0, 66)], east=[(13, 80), (30, 83), (50, 94), (64, 108)], west=[(-13, 81), (-32, 84), (-48, 96), (-53, 116), (-46, 134)], north=[(0, 92), (6, 110), (-5, 130), (0, 154)],
             back=[(66, 130), (48, 146), (24, 144), (2, 134)], hill=[(-38, 140), (-22, 144), (-4, 134)], end=[(-53, 138), (-66, 146), (-72, 157)])
WIDTH = dict(south=5.3, east=4.6, west=4.4, north=5.2, back=4.0, hill=3.8, end=3.2)      # half of it: these are avenues, wide enough to ride
CX, CY = 0, 78                                                                           # the court with the well
ROOMS = [((CX, CY), 15.5), ((74, 120), 12.5), ((-46, 136), 8.5), ((0, -6), 8.5), ((-73, 160), 4.6)]
def sd(p):
    """Distance to the edge of the walkable shape: negative inside."""
    p = np.asarray(p, float); d = np.full(p.shape[:-1], 1e3)
    def blend(d, e, k=3.): h = np.maximum(k - np.abs(d - e), 0) / k; return np.minimum(d, e) - h * h * k * .25
    for k, L in LANES.items():
        c = spline([(*q, 0) for q in L], 40)[:, :2]; ab = c[1:] - c[:-1]; e = np.full(d.shape, 1e3)
        for a, b in zip(c[:-1], ab): t = np.clip(((p - a) @ b) / (b @ b), 0, 1); e = np.minimum(e, np.linalg.norm(p - a - t[..., None] * b, axis=-1) - WIDTH[k])
        d = blend(d, e)
    for c, r in ROOMS: d = blend(d, np.linalg.norm(p - np.array(c), axis=-1) - r)
    return d
def gz(x, y):
    """The lie of the land: you come out on a hill and look down over everything."""
    x, y = np.asarray(x, float), np.asarray(y, float); return 14 * (1 - ramp(y, -3, 56)) * (1 - ramp(np.abs(x), 16, 52)) + 3.0 * ramp(-x, 22, 50) - 1.5 * ramp(x, 24, 56)
G0, G1, GS = np.array([-90., -26.]), np.array([102., 176.]), .32
gx, gy = np.arange(G0[0], G1[0] + .01, GS), np.arange(G0[1], G1[1] + .01, GS); SD = sd(np.stack(np.meshgrid(gx, gy), -1))
def at_sd(x, y):
    i, j = np.clip((np.asarray(x) - G0[0]) / GS, 0, len(gx) - 1.001), np.clip((np.asarray(y) - G0[1]) / GS, 0, len(gy) - 1.001); a, b = np.floor(i).astype(int), np.floor(j).astype(int); u, v = i - a, j - b
    return SD[b, a] * (1 - u) * (1 - v) + SD[b, a + 1] * u * (1 - v) + SD[b + 1, a] * (1 - u) * v + SD[b + 1, a + 1] * u * v
def out(x, y): e = .2; g = V(at_sd(x + e, y) - at_sd(x - e, y), at_sd(x, y + e) - at_sd(x, y - e), 0); return g / max(np.linalg.norm(g), 1e-6)
def outline():
    """The edges as closed lines, corner by corner (marching squares): one round the outside, one round every block of houses inside a ring of streets."""
    S = SD < 0; link = {}
    f = lambda a, b, p, q: tuple(np.round(np.array(p) + (np.array(q) - np.array(p)) * (a / (a - b)), 6))
    for j in range(len(gy) - 1):
        for i in np.nonzero((S[j, :-1] | S[j, 1:] | S[j + 1, :-1] | S[j + 1, 1:]) & ~(S[j, :-1] & S[j, 1:] & S[j + 1, :-1] & S[j + 1, 1:]))[0]:
            q = [(gx[i], gy[j]), (gx[i + 1], gy[j]), (gx[i + 1], gy[j + 1]), (gx[i], gy[j + 1])]; d = [SD[j, i], SD[j, i + 1], SD[j + 1, i + 1], SD[j + 1, i]]
            cr = [(k, f(d[k], d[(k + 1) % 4], q[k], q[(k + 1) % 4])) for k in range(4) if (d[k] < 0) != (d[(k + 1) % 4] < 0)]
            if len(cr) == 2: (a, pa), (b, pb) = cr; (pa, pb) = (pa, pb) if d[a] < 0 else (pb, pa); link[pb] = pa
    loops = []
    while link:
        p0 = next(iter(link)); L = [p0]; p = link.pop(p0)
        while p != p0: L.append(p); p = link.pop(p)
        if len(L) > 60: loops.append(np.array(L))
    return sorted(loops, key=len, reverse=True)
OFF = 10000.                                                                             # places along line k are counted from k * OFF
LOOPS = []
for E in outline(): E = sum(np.roll(E, k, 0) for k in range(-3, 4)) / 7; LOOPS.append((E, (c := np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([E, E[:1]]), axis=0), axis=1))]), c[-1]))
def edge(s): s = np.asarray(s, float); k = int((s.ravel()[0] + 2000) // OFF); E, c, L = LOOPS[k]; s = (s - k * OFF) % L; return np.stack([np.interp(s, c, np.r_[E[:, i], E[0, i]]) for i in (0, 1)], -1)
def nearest(x, y): return min((float(np.min(np.hypot(E[:, 0] - x, E[:, 1] - y))), k * OFF + float(c[np.argmin(np.hypot(E[:, 0] - x, E[:, 1] - y))])) for k, (E, c, _) in enumerate(LOOPS))[1]
ROUND = sum(L[2] for L in LOOPS)
print('AT outline', [round(float(L[2]), 1) for L in LOOPS], 'metres')

# ---- many small things as few big meshes ------------------------------------------------------------------
BATCH = {}
def quads(m, v, f, col, P=(0, 0, 0), R=(1, 0, 0), U=(0, 1, 0), N=(0, 0, 1), a=1.):
    v = np.asarray(v, float) @ np.array([R, U, N], float) + V(*P); BATCH.setdefault(m, []).append((v, f, np.broadcast_to(np.asarray(col, float), (len(v), 3)), np.broadcast_to(a, (len(v),))))
_bv = np.array([q for q, _ in sculpt._BV]); _ba = np.array([a for _, a in sculpt._BV]); _pick = np.eye(3)[_ba]
_T = (_bv * (1 - .1)) * (1 - _pick) + _bv * _pick; _BF2 = [tuple(f) if np.cross(_T[f[1]] - _T[f[0]], _T[f[2]] - _T[f[0]]) @ _T[f].mean(0) > 0 else tuple(f[::-1]) for f in sculpt._BF]
def bx(m, c, h, col, F=None, r=.02):
    """A box with softened edges, in the frame F = (origin, right, up, towards you)."""
    h = V(*h); r = min(r, *h); q = (_bv * (h - r)) * (1 - _pick) + _bv * h * _pick + V(*c); quads(m, q, _BF2, col, *(F or ((0, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1))))
def flush():
    for m, L in BATCH.items():
        n, F = 0, []
        for v, f, _, _ in L: F += [tuple(i + n for i in q) for q in f]; n += len(v)
        o = mesh('bt', np.concatenate([l[0] for l in L]), F); add(m, o, np.concatenate([l[2] for l in L]), np.concatenate([l[3] for l in L]))
    BATCH.clear()
def loc(F, x, y, z): return F[0] + F[1] * x + F[2] * y + F[3] * z
def inn(F, ob, m, col, a=1.): put(ob, F[0], F[1], F[2], F[3]); return add(m, ob, col, a)

# ---- the ground: worn slabs, a gutter down the middle ------------------------------------------------------
X, Y = np.meshgrid(gx, gy); mid_ = -SD
P = np.stack([X, Y, gz(X, Y) + .012 * noise(np.stack([X, Y, 0 * X], -1), .8) - .05 * np.exp(-((mid_ - 1.9) / .28) ** 2) * (np.hypot(X, Y - CY) > 16)], -1); nv, nu = X.shape; keep = SD < 1.2
F = [(v * nu + u, v * nu + u + 1, (v + 1) * nu + u + 1, (v + 1) * nu + u) for v in range(nv - 1) for u in np.nonzero(keep[v, :-1] | keep[v, 1:] | keep[v + 1, :-1] | keep[v + 1, 1:])[0]]
used = np.unique(np.array(F)); new = np.full(nv * nu, -1); new[used] = np.arange(len(used)); g = mesh('ground', P.reshape(-1, 3)[used], [tuple(int(new[i]) for i in f) for f in F]); c = verts(g)
col = np.tile(srgb('c98a72'), (len(c), 1)) * (.86 + .16 * noise(c, .7, 6))[:, None]; col = mix(col, srgb('7a3a38'), np.clip(1.2 + at_sd(c[:, 0], c[:, 1]) * 1.6, 0, 1) * .55)
add('flag', g, col)
t_ = np.arange(96) / 96 * 2 * math.pi
for a_, w_ in ((11.4, .24), (10.7, .07), (4.6, .18)): add('flag', mesh('in', [(CX + math.cos(q) * R_, CY + math.sin(q) * R_, .024 + .012 * math.sin(q * 5)) for R_ in (a_ - w_, a_ + w_) for q in t_], [(i, 96 + i, 96 + (i + 1) % 96, (i + 1) % 96) for i in range(96)]), DARK)

# ---- the fronts of the houses -------------------------------------------------------------------------------
SPOTS, SOLID, SMALL = {}, [], []
def arch_line(a, spring, rise, n=17): return [(-a * math.cos(t), spring + rise * math.sin(t) ** .86) for t in np.linspace(0, math.pi, n)]     # a little pointed
def voussoirs(F, a, spring, rise, w=.42, out_=.14, cols=(PALE, DARK), n=13, feet=True, m='ashlar'):
    """The striped arch: wedge stones, light and dark by turns, standing on striped posts."""
    L = np.array(arch_line(a, spring, rise, n + 1)); c = V(0, spring - .25)
    for i in range(n):
        p, q = L[i], L[i + 1]; dp, dq = [(z - c) / np.linalg.norm(z - c) * w for z in (p, q)]; g = (q - p) * .025
        poly = [p + g, q - g, q + dq - g, p + dp + g]; v = [(x, y, z) for z in (-.1, out_) for x, y in poly]; quads(m, v, [(4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], cols[i % 2] * rng.uniform(.85, 1.08), *F)
    if feet:
        k = max(int(spring / .36), 2); h = (spring + .1) / k / 2
        for s in (-1, 1):
            for i in range(k): bx(m, (s * (a + w * .5), -.1 + h * (2 * i + 1), out_ * .5 - .05), (w * .5, h * .97, out_ * .5 + .05), cols[(i + k) % 2] * rng.uniform(.85, 1.08), F, .025)
def pane(F, a, h, y0, lit, style, z=.03):
    """A window with a room behind it, in an arched opening."""
    n = 12; L = [(-a, y0), (a, y0)] + [(-x, y) for x, y in arch_line(a, y0 + h * .55, h * .45, n)]; pv = [(0, y0 + h * .4, z)] + [(x, y, z) for x, y in L]; gl = mesh('gl', pv, [(0, i, i % (len(pv) - 1) + 1) for i in range(1, len(pv))])
    uv = np.array([(x / a * .5 + .5, (y - y0) / h) for x, y, _ in pv]); ob = inn(F, gl, 'window', V(lit, rng.random(), style)); at = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', uv.ravel().astype(np.float32))
def lattice(F, x0, x1, y0, y1, z, step=.13, col=WOOD, side=None):
    for d in (-1, 1):  # turned sticks on the slant, as in every old lattice window
        w, h = x1 - x0, y1 - y0
        for q in np.arange(step, w + h, step * 1.45):
            a = (x0 + min(q, w), y0 + max(q - w, 0)); b = (x0 + max(q - h, 0), y0 + min(q, h)); a, b = [((x0 + x1 - x, y) if d > 0 else (x, y)) for x, y in (a, b)]
            m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); L = math.hypot(a[0] - b[0], a[1] - b[1]) / 2
            if L < .03: continue
            t = V((b[0] - a[0]) / L / 2, (b[1] - a[1]) / L / 2); v = [(m[0] + t[0] * e * L - t[1] * f * .011, m[1] + t[1] * e * L + t[0] * f * .011, z + k * .012 + d * .008) for e in (-1, 1) for f in (-1, 1) for k in (0, 1)]
            quads('wood', v, [(1, 3, 7, 5), (0, 1, 5, 4), (2, 6, 7, 3)], col * rng.uniform(.8, 1.2), *F)
def facing(o, at):
    """Turns a wall so that its middle looks at a point: light is only gathered on the side it faces."""
    from mathutils import Vector
    M = o.matrix_world; s = sum((M.to_3x3() @ p.normal).dot(Vector(at) - M @ p.center) * p.area for p in o.data.polygons)
    if s < 0: o.data.flip_normals()
    return o
def small_window(F, y, a=.36, h=.98):
    lit = float(rng.random() < .6) * rng.uniform(.5, 1); pane(F, a, h, y, lit, rng.uniform(.1, .7)); L = arch_line(a, y + h * .55, h * .45, 9)
    inn(F, tube('fr', [(-a, y, .05)] + [(p, q, .05) for p, q in L] + [(a, y, .05)], .055, n=26, sides=6), 'lime', PALE * rng.uniform(.75, 1)); bx('lime', (0, y - .06, .10), (a + .14, .05, .14), PALE * .8, F)
    if rng.random() < .5: lattice(F, -a, a, y, y + h * .56, .06, .12, srgb('6a3a26'))
    else:
        for s in (-1, 1): bx('wood', (s * a * 1.62, y + h * .42, .05), (a * .5, h * .46, .022), [OLIVE, srgb('7a3a2a'), srgb('8a5a34')][rng.integers(3)] * .9, F)
def door_(F, a=.62, spring=1.45, rise=.62, col=None):
    col = OLIVE * .8 if col is None else col; voussoirs(F, a, spring, rise, .30, .12, n=11)
    L = [(-a, -.1)] + arch_line(a, spring, rise, 13) + [(a, -.1)]; o = mesh('dr', [(0, 1, .05)] + [(x, y, .05) for x, y in L], [(0, i, i + 1)[::-1] for i in range(1, len(L))] + [(0, 1, len(L))]); inn(F, o, 'wood', col)
    for x in (-a * .5, a * .5):
        for y in (.42, 1.06): bx('wood', (x, y, .05), (a * .36, .24, .045), col * 1.35, F)
        for y in np.arange(.2, 1.5, .26): bx('brass', (x * 1.75, y, .06), (.018, .018, .02), BRASS, F, .015)
    inn(F, tube('kn', [(.10 + .07 * math.cos(t), 1.0 + .07 * math.sin(t), .13) for t in np.linspace(0, 2 * math.pi, 9)], .012, n=16, sides=6, up=(0, 0, 1)), 'brass', BRASS)
def bay(F, y, w=.85, h=1.75, d=.62):
    """A lattice bay hung over the lane: you can see out and nobody sees in."""
    dark = srgb('6a3622') * rng.uniform(.85, 1.25)
    for q in (0, h * .42, h): bx('wood', (0, y + q, d / 2), (w + .05, .045, d / 2 + .05), dark * 1.2, F)
    bx('wood', (0, y + h * .20, d - .02), (w - .02, h * .20, .02), dark, F)
    for s in (-1, 1): bx('wood', (s * w, y + h * .20, d / 2), (.02, h * .20, d / 2), dark, F)
    for x in np.linspace(-w, w, 4): bx('wood', (x, y + h / 2, d), (.032, h / 2, .032), dark * 1.1, F)
    for x in np.linspace(-w * .75, w * .75, 5): bx('wood', (x, y + h * .20, d + .012), (w * .13, h * .13, .012), dark * 1.5, F)
    lattice(F, -w, w, y + h * .42, y + h, d, .13, dark * 1.3); P0, R, U, N = F
    for s in (-1, 1): lattice((loc(F, s * w, 0, 0), N * s * -1 if s < 0 else N * -1, U, R * s), -d if s > 0 else 0, 0 if s > 0 else d, y + h * .42, y + h, 0, .15, dark * 1.3)
    pane((loc(F, 0, 0, d * .72), R, U, N), w * .96, h * .60, y + h * .42, rng.uniform(.6, 1), .3, 0)
    v = [(-w - .14, y + h, 0), (w + .14, y + h, 0), (w + .14, y + h, d + .14), (-w - .14, y + h, d + .14), (0, y + h + .42, 0)]; quads('slate', v, [(3, 2, 4), (2, 1, 4), (0, 3, 4), (0, 1, 2, 3)], srgb('8a3a34'), *F)
    for x in (-w * .7, w * .7): inn(F, tube('bk', [(x, y - .55, .02), (x, y - .30, d * .35), (x, y - .04, d * .9)], [.05, .06, .05], n=10, sides=7), 'wood', dark)
def rug(F, x, y, w, h, z=.06):
    """Hung over a rail: borders, a middle, stripes. Every one different."""
    a, b, c_ = [[WINE, GOLD, PALE, PLUM, CLAY, OLIVE][i] for i in rng.permutation(6)[:3]]; nx, ny = 41, 73; u, v = np.meshgrid(np.linspace(-1, 1, nx), np.linspace(0, 1, ny)); e = np.maximum(np.abs(u), np.abs(v * 2 - 1))
    k = np.where(e > .88, 0, np.where(e > .76, 1, np.where(np.abs(np.abs(u) * 1.0 + np.abs((v * 4) % 2 - 1) - .75) < .22, 2, np.where(np.abs(u) + np.abs((v * 4) % 2 - 1) < .4, 1, 0)))); P = np.stack([x + u * w / 2, y - v * h, z + .02 * np.sin(u * 5 + x) + .05 * v * (1 - v)], -1)[::-1]
    o = grid('rg', P, wrap_u=False); inn(F, o, 'cloth', np.array([a, b, c_])[k[::-1].ravel()])
def lantern(p, k=1., shine_=True, r=.13):
    p = V(*p); o = lathe('ln', [(.001, -1.9 * r), (.35 * r, -1.7 * r), (.8 * r, -1.0 * r), (r, -.2 * r), (.8 * r, .5 * r), (.45 * r, .9 * r)], 14); move(o, tuple(p)); add('glow', o, V(1, .56, .22) if rng.random() < .7 else V(1, .34, .16), k)
    for z, q in ((-.95, .84), (-.1, 1.06), (.55, .84)): add('brass', tube('rn', [p + V(math.cos(t) * r * q, math.sin(t) * r * q, z * r) for t in np.linspace(0, 2 * math.pi, 11)], r * .09, n=22, sides=5), BRASS)
    for t in np.linspace(0, 2 * math.pi, 8)[:7]: add('brass', tube('rb', [p + V(math.cos(t) * r * a, math.sin(t) * r * a, z * r) for a, z in ((.4, -1.75), (.86, -1.0), (1.06, -.2), (.86, .5), (.4, 1.0))], r * .06, n=9, sides=4), BRASS)
    o = lathe('cp', [(.62 * r, .75 * r), (.5 * r, 1.0 * r), (.42 * r, 1.4 * r), (.12 * r, 1.75 * r), (.08 * r, 2.1 * r), (.001, 2.15 * r)], 12); move(o, tuple(p)); add('brass', o, BRASS)
    if shine_: lamps.append((p - V(0, 0, .35), 15 * k, (1, .60, .28), .12))
def hang(F, x, y, z, k=1.): p = loc(F, x, y, z); inn(F, tube('hk', [(x, y + .62, 0), (x, y + .66, z * .6), (x, y + .5, z), (x, y + .26, z)], .014, n=14, sides=5), 'iron', IRON); lantern(p, k)

def lot(s0, s1, H, wall, style, d0, ends=(None, None)):
    """One house front along the edge: the wall, its sides, its flat roof with a parapet."""
    n = max(int((s1 - s0) / .27), 6); s = np.linspace(s0, s1, n); p = edge(s); o = np.array([out(*q)[:2] for q in p]); o[0] = o[1]; o[-1] = o[-2]; base = gz(p[:, 0], p[:, 1]); q = np.random.default_rng(int(s0 * 97) + 5)
    for e, i in zip(ends, (0, -1)):
        if e is not None: o[i] = e[:2]        # beside a workshop the wall runs straight back, or it would stand in the shop
    deep = []
    for i in (0, -1): t = np.linspace(.6, 4.2, 12); d = at_sd(*(p[i][:, None] + o[i][:, None] * t)); deep.append(3.4 if ends[i] is not None else t[np.argmax(d - .02 * t)])
    band = style == 'band'; zs = np.arange(-.8, H, .46 if band else .30); zs = np.sort(np.r_[zs, zs[1:] - .012]) if band else zs; zs = np.r_[zs, H]; stripe = np.arange(len(zs)) // 2 % 2 if band else None
    rows, cols = [], []
    for i, z in enumerate(zs):
        d = d0 + .016 * max(z, 0) - .05 * math.exp(-max(z, 0) / .5) + (-.07 * math.exp(-((z - 3.55) / .13) ** 2) if not band else 0) - .16 * float(np.interp(z, [H - .35, H - .22, H], [0, 1, 1]))
        w = np.array([p[j] + o[j] * (d + .035 * math.sin(s[j] * 1.1 + z * .5) * min(j, n - 1 - j, 3) / 3) for j in range(n)]); L = np.vstack([p[0] + o[0] * deep[0], w, p[-1] + o[-1] * deep[1]]); b = np.r_[base[0], base, base[-1]]; rows.append(np.c_[L, b * (1 if z < 3 else 1) + z])
    R_ = np.array(rows); inner = R_[-1].copy(); m_ = np.r_[o[:1], o, o[-1:]]; inner[:, :2] += m_ * .32; low_ = inner.copy(); low_[:, 2] -= .55; back = low_.copy(); back[1:-1, :2] += m_[1:-1] * (min(deep) - .5)
    R_ = np.concatenate([R_, inner[None], low_[None], back[None]]); a = p[1] - p[0]; flip = a[0] * o[0][1] - a[1] * o[0][0] < 0
    ob = grid('lt', R_ if flip else R_[:, ::-1], wrap_u=False); c = verts(ob)
    if sum(q.normal.dot((*-out(*q.center[:2])[:2], 0)) * q.area for q in ob.data.polygons if q.center[2] < base.mean() + H - 1 and at_sd(*q.center[:2]) < .75) < 0: ob.data.flip_normals(); zz = np.repeat(np.r_[zs, H, H - .5, H - .5], R_.shape[1])
    if band: cc = np.where((np.r_[stripe, 0, 0, 0][:, None] * np.ones(R_.shape[1])).ravel()[:, None] > 0, DARK * .95, PALE * .92) * (1 + .10 * noise(c, 2.2, 3))[:, None]
    else: cc = mix(np.tile(wall, (len(c), 1)), wall * .62, np.clip(.35 + .5 * noise(c, .7, int(s0)), 0, 1) * .6); cc = mix(cc, SAND, np.clip(noise(c, 2.6, int(s0) + 1) - .38, 0, 1) * .6); cc = mix(cc, PALE, np.exp(-((zz - 3.55) / .14) ** 2) * .8)
    cc = mix(cc, srgb('4a2028'), np.exp(-np.maximum(zz + .1, 0) / .42) * .62); add('ashlar' if band else 'plaster', ob, cc)
    # what hangs on it: a door, windows, a bay, a rug. Anything may be missing, nothing repeats at the same height
    W_ = s1 - s0; F = lambda s, d=0.: (lambda e, k: (V(e[0], e[1], float(gz(*e))) + k * (d0 - d - .06), np.cross(V(0, 0, 1), -k), V(0, 0, 1.), -k))(edge(s), out(*edge(s)))
    free = lambda s, r: all(math.hypot(*(edge(s) - t[:2])) > r + t[2] for t in KEEP)
    sD = s0 + W_ * q.uniform(.25, .4) if q.random() < .5 else s1 - W_ * q.uniform(.25, .4)
    if W_ > 3.4 and H > 3 and free(sD, 1.0): door_(F(sD), q.uniform(.52, .66), q.uniform(1.3, 1.55), .6, [OLIVE * .8, srgb('7a2a24'), srgb('8a5a34'), srgb('4a5a48')][q.integers(4)]); ds = sD
    else: ds = None
    for sW in np.arange(s0 + .95, s1 - .7, 1.45):
        if (ds is None or abs(sW - ds) > 1.35) and q.random() < .55 and H > 3 and free(sW, .9): small_window(F(sW), 1.25 + q.uniform(0, .2), .30, .8)
    up_ = np.arange(4.25, H - 1.7, 2.75)
    for k, y in enumerate(up_):
        ss = list(np.arange(s0 + 1.0, s1 - .8, 1.55)); b = q.integers(len(ss)) if ss and q.random() < .75 and k == 0 else -1
        for i, sW in enumerate(ss):
            if i == b: bay(F(sW), y - .15)
            elif abs(i - b) > (1 if b >= 0 else 0) or b < 0:
                if q.random() < .82: small_window(F(sW), y + q.uniform(-.08, .08))
    if q.random() < .5 and W_ > 4 and H > 5: SMALL.append((F(s0 + W_ * q.uniform(.3, .7)), 3.35))
    for t in np.arange(s0 + .3, s1 - .2, .62):  # crenels, stepped like old city walls
        if H > 7 and style != 'low': f = F(t); bx('lime' if band else 'plaster', (0, H + .16, -.03), (.17, .20, .15), wall * .95 if not band else PALE * .9, f, .04)

# the four workshops and the quiet house, each on its own stretch of the edge: name -> where, how wide
SHOP = dict(bakery=((-13.5, 69.5), 5.6), weaver=((42.5, 83.5), 5.2), sorting=((-57, 106), 5.0), ropes=((86.5, 121.5), 5.4), quiet=((-75, 165), 4.4), gate=((0, 159.6), 4.6), door=((0, -15), 4.0))
KEEP, SPAN = [], []
for k, ((x, y), w) in SHOP.items(): s = nearest(x, y); SPAN.append((s - w / 2, s + w / 2, k)); KEEP.append((*edge(s), .0))
SPAN.sort(); KEEP = []
def shop_front(s0, s1, name):
    A, B = edge(s0), edge(s1); R = V(*(B - A), 0); W_ = np.linalg.norm(R); R /= W_; N = np.cross(R, V(0, 0, 1)); m = (A + B) / 2; N = N if at_sd(*(m + N[:2])) < at_sd(*m) else -N; R = np.cross(V(0, 0, 1), N)
    push = max(0, max(float(V(*(edge(s) - m), 0) @ -N) for s in np.linspace(s0, s1, 20))); O = V(*m, 0) - N * (push + .02); O[2] = float(gz(*m)); return (O, R, V(0, 0, 1.), N), W_
def alcove(F, W_, H, a, spring, rise, wall, deep=2.7, tall=None, band=False):
    """A front with one great arch, and the room behind it."""
    x = np.unique(np.r_[np.linspace(-W_ / 2 - .15, -a - .001, 6), np.linspace(-a, a, 25), np.linspace(a + .001, W_ / 2 + .15, 6)]); top = np.where(np.abs(x) <= a, spring + rise * np.sqrt(np.maximum(1 - (x / a) ** 2, 0)) ** .86, -.8); t = np.linspace(0, 1, 26)
    P = np.array([[(xi, zi + (H - zi) * q, .0) for xi, zi in zip(x, top)] for q in t]); o = grid('fr', P, wrap_u=False); put(o, *F); facing(o, loc(F, 0, H * .5, 4)); c = verts(o); y = c[:, 2] - F[0][2]
    col = mix(np.tile(wall, (len(c), 1)), wall * .6, np.clip(.35 + .5 * noise(c, .8, 4), 0, 1) * .6); col = mix(col, srgb('4a2028'), np.exp(-np.maximum(y + .1, 0) / .4) * .6); add('plaster', o, col)
    bx('lime', (0, H - .1, .02), (W_ / 2 + .15, .14, .18), PALE * .85, F, .05)
    tall = tall or spring + rise + .35; w = a + .5
    for pts, k in (([(-w, w), (0, tall)], 'back'), ([(-deep, 0), (0, tall)], 'l'), ([(-deep, 0), (0, tall)], 'r'), ([(-w, w), (-deep, 0)], 'floor'), ([(-w, w), (-deep, 0)], 'ceil')):
        u, v = np.meshgrid(np.linspace(*pts[0], 13), np.linspace(*pts[1], 11)); q = dict(back=(u, v, 0 * u - deep), l=(0 * u - w, v, u), r=(0 * u + w, v, u), floor=(u, 0 * u, v), ceil=(u, 0 * u + tall, v))[k]
        P = np.stack(q, -1); o = grid(k, P if k in ('back', 'l', 'ceil') else P[:, ::-1], wrap_u=False); o = facing(put(o, *F), loc(F, 0, tall * .5, -deep * .5)); c = verts(o); add('flag' if k == 'floor' else 'plaster', o, (srgb('b06a52') if k == 'floor' else wall * .8 + SAND * .2)[None] * (.9 + .14 * noise(c, 1.7, 8))[:, None])
    voussoirs(F, a, spring, rise, .46, .16, n=15)
def sample(F, x, y, name, empty=False):
    """The proof on the doorstep: a small bronze cup on the wall that shows one piece of what is made inside (MHC class I)."""
    q = (loc(F, x, y, .04), F[1], F[2], F[3]); bx('lime', (0, -.02, .0), (.17, .24, .03), PALE, q, .03); inn(q, tube('st', [(0, -.20, .02), (0, -.16, .12), (0, -.06, .15)], [.02, .018, .03], n=10, sides=8), 'brass', BRASS)
    for s in (-1, 1): inn(q, tube('hd', [(s * .015, -.06, .15), (s * .085, -.03, .15), (s * .10, .035, .15), (s * .070, .085, .15)], [.022, .026, .020, .010], n=16, sides=8), 'brass', BRASS)   # two sides holding a groove
    inn(q, tube('rf', [(-.17, .22, .02), (0, .30, .16), (.17, .22, .02)], .02, n=12, sides=6), 'brass', BRASS * .9); SPOTS[name] = [*map(float, loc(q, 0, .03, .16)), *map(float, F[3])]
def loaf(F, x, y, z, r=.10, up=True): o = lathe('lo', [(.001, -.03), (r * .8, -.03), (r, 0), (r * .85, .035), (r * .4, .055), (.001, .058)], 14, lambda P, a: P * (1 + .04 * np.cos(a * 5))[None, :, None] ** V(1, 1, 0)); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')) if up else None; move(o, (x, y, z)); inn(F, o, 'lime', GOLD * rng.uniform(.8, 1.15))
def sack(F, x, z, col, fill, r=.26, h=.5):
    o = lathe('sk', [(.001, 0), (r * .9, 0), (r * 1.08, h * .3), (r, h * .75), (r * 1.06, h), (r * 1.02, h * 1.04), (r * .9, h * .95), (.001, h * .93)], 18, lambda P, a: P * (1 + .04 * np.sin(a * 3 + x) + .02 * np.cos(a * 9))[None, :, None] ** V(1, 1, 0)); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(o, (x, 0, z)); inn(F, o, 'cloth', col)
    o = lathe('hp', [(r * .9, h * .92), (r * .6, h * 1.18), (r * .25, h * 1.38), (.001, h * 1.44)], 16); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(o, (x, 0, z)); inn(F, o, 'lime', fill)
def counter(F, a, col, y=.92, z=-.15):
    bx('wood', (0, y / 2, z), (a, y / 2, .26), col, F, .04); bx('wood', (0, y + .03, z), (a + .07, .04, .36), col * 1.4, F, .03)
    for x in np.linspace(-a + .36, a - .36, max(int(a * 2.4), 3)): bx('wood', (x, .46, z + .27), (.27, .27, .02), col * 1.45, F, .02); bx('brass', (x, .46, z + .295), (.035, .035, .012), BRASS, F)
def awning(F, w, y, z=1.35, cols=(PALE, WINE), n=8, drop=.55):
    u = np.linspace(-w, w, n * 12 + 1); t = np.linspace(0, 1, 11); P = np.array([[(x * (1 + .05 * q), y - drop * q - .06 * math.sin(q * math.pi), .1 + z * q) for x in u] for q in t]); fr = P[-1:] - V(0, 1, 0) * (.10 + .08 * np.abs(np.sin((u + w) / (2 * w) * n * math.pi)))[None, :, None]
    o = grid('aw', np.concatenate([P, fr])[::-1], wrap_u=False); k = (np.floor((u + w) / (2 * w) * n - 1e-6).astype(int) % 2)[None] * np.ones((12, 1), int); inn(F, o, 'cloth', np.array(cols)[k[::-1].ravel()])
    for s in (-1, 1): inn(F, tube('ar', [(s * w, y - drop - .5, .05), (s * w * 1.02, y - drop - .1, z * .6), (s * w * 1.04, y - drop, z)], .02, n=10, sides=6), 'iron', IRON)

def bakery(F, W_):
    alcove(F, W_, 7.4, 1.95, 1.75, 1.35, CORAL, 3.1); counter(F, 1.35, srgb('7a3a26')); SPOTS['bakery'] = [*map(float, loc(F, 0, 0, -1.25)), *map(float, F[3])]
    q = (loc(F, 0, 0, -2.35), F[1], F[2], F[3]); L = np.array(arch_line(1.35, .9, 1.35, 23)); prof = [(0, 1.), (.30, .985), (.55, .93), (.75, .80)]     # the oven: a great round-shouldered hearth
    P = np.array([[(x * k, y * k, z) for x, y in L] for z, k in prof[::-1]] ); o = grid('ov', P, wrap_u=False); inn(q, o, 'plaster', PALE * .8); o = mesh('fc', [(x * .80, y * .80, .75) for x, y in L] + [(x * .50, .35 + (y - .35) * .55, .78) for x, y in L], [(i, i + 1, 24 + i, 23 + i) for i in range(22)]); inn(q, o, 'ashlar', DARK * .9)
    voussoirs((loc(q, 0, .42, .74), F[1], F[2], F[3]), .66, .30, .62, .17, .09, n=11, feet=False)
    for k in range(5):  # the folded shelves inside, white hot at the back
        u = np.linspace(-.62, .62, 24); y = .45 + .19 * k; w = math.sqrt(max(1 - ((y - .42) / .98) ** 2, .1)); P = np.array([[(x * w, y + .035 * math.sin(x * 16 + k * 2), z) for x in u] for z in (.10, .72)]); o = grid('cr', P, wrap_u=False); inn(q, o, 'ember', V(1, .42, .12) * (1.1 - .12 * k), .9)
    o = mesh('bk', [(x * .52, .35 + (y - .35) * .56, .08) for x, y in L], [tuple(range(23))[::-1]]); inn(q, o, 'ember', V(1, .62, .24), 1.); lamps.append((loc(q, 0, .9, 1.15), 60, (1, .50, .20), .3))
    inn(F, tube('ch', [(.9, 3.0, -2.6), (.9, 6, -2.6), (.95, 9.4, -2.6)], [.5, .42, .5], n=30, sides=18, shape=lambda a, s: 1 + .05 * np.sin(s * 60)), 'plaster', CLAY); SPOTS['smoke'] = [*map(float, loc(F, .95, 9.5, -2.6))]
    for y in (1.55, 2.05):
        for s in (-1, 1):
            bx('wood', (s * 1.95, y, -2.0), (.34, .03, .75), WOOD * 1.3, F)
            for i in range(4): loaf(F, s * 1.95, y + .07, -2.55 + i * .36, .13)
    for i, x in enumerate((-1.0, -.72, -.44)): loaf(F, x, 1.0, -.1 + .1 * (i % 2), .12)
    for i, x in enumerate((-.86, -.58)): loaf(F, x, 1.09, -.06, .12)
    bx('brass', (1.62, 1.35, .16), (.03, .34, .03), BRASS * .8, F); SPOTS['lever'] = [*map(float, loc(F, 1.62, 1.25, .22)), *map(float, F[3])]; SPOTS['jarA'] = [*map(float, loc(F, .62, .995, -.12)), *map(float, F[3])]
    sample(F, -2.38, 1.5, 'sampleA'); awning(F, 2.3, 3.75); hang(F, 2.42, 2.35, .42)
    for i, (x, c_) in enumerate(((-2.45, PALE), (-1.95, SAND))): sack(F, x, .42 + .1 * i, c_ * .8, srgb('f4e6d4'), .24, .46)                          # sugar, the other half of the fire's food
def weaver(F, W_):
    alcove(F, W_, 6.6, 1.75, 1.7, 1.2, HONEY, 2.8); counter(F, 1.15, srgb('5e3a2a')); SPOTS['weaver'] = [*map(float, loc(F, -.15, 0, -1.1)), *map(float, F[3])]
    q = (loc(F, .55, 0, -2.0), F[1], F[2], F[3])    # the loom: a big drum on a small one, the message running between them
    for y, r_, h_, c_ in ((1.62, .52, .36, srgb('b8583e')), (.92, .40, .22, srgb('d9a05c'))): o = clay('dr', lambda p: join(join(ell(p, (0, 0, 0), (r_, h_, r_ * .8)), ell(p, (r_ * .5, h_ * .45, 0), (r_ * .5, h_ * .6, r_ * .5)), .12), ell(p, (-r_ * .55, h_ * .3, .05), (r_ * .45, h_ * .6, r_ * .5)), .12), (-.75, -.45, -.5), (.75, .75, .5), .045, 1); move(o, (0, y, 0)); inn(q, o, 'wood', c_)
    inn(q, tube('ms', [(-1.9, 1.75, .2), (-1.1, 1.25, .35), (-.4, 1.16, .2), (.4, 1.16, .2), (1.2, 1.35, .3)], .05, n=60, sides=6, flat=.15, up=(0, 1, 0)), 'cloth', srgb('f0d9a8'))
    inn(q, tube('pr', [(.1, 2.2, .3), (.3, 2.5, .5), (-.1, 2.65, .5), (-.5, 2.4, .5), (-.8, 2.7, .4), (-1.3, 2.5, .3), (-1.7, 2.75, .2)], .045, n=90, sides=8, shape=lambda a, t: 1 + .5 * np.sin(t * 150)), 'cloth', CORAL)
    for i in range(26): x, y = -1.95 + .17 * (i % 13), 1.75 + .42 * (i // 13); o = lathe('sp', [(.001, -.09), (.055, -.09), (.055, -.075), (.04, -.07), (.058, 0), (.04, .07), (.055, .075), (.055, .09), (.001, .09)], 9); move(o, (x, y, -2.68)); inn(F, o, 'cloth', [WINE, GOLD, CORAL, PLUM, PALE, OLIVE][i % 6])
    for y in (1.63, 2.05): bx('wood', (-1.0, y, -2.66), (1.15, .02, .1), WOOD * 1.3, F)
    lamps.append((loc(F, 0, 2.5, -1.2), 34, (1, .66, .36), .25)); SPOTS['jarC'] = [*map(float, loc(F, .75, .995, -.12)), *map(float, F[3])]; sample(F, 2.15, 1.5, 'sampleC'); awning(F, 2.05, 3.5, 1.2, (GOLD, PALE), 7)
    for i, x in enumerate((-2.25, -1.85)): rug(F, x - .1, 3.0 - .1 * i, .62, 1.75, .12 + .06 * i)
def sorting(F, W_):
    alcove(F, W_, 6.9, 1.7, 1.7, 1.2, ROSE, 2.8); counter(F, 1.2, srgb('6a3040')); SPOTS['sorting'] = [*map(float, loc(F, 0, 0, -1.05)), *map(float, F[3])]
    for k in range(5):  # flat curved shelves, one above the other, with parcels leaving from their rims
        u = np.linspace(-1, 1, 30); y = .55 + .42 * k; w = 1.5 - .12 * abs(k - 1.5); P = np.array([[(x * w, y + .16 * x * x + e, -2.2 + d + .28 * x * x) for x in u] for d, e in ((-.38, 0), (-.42, .05), (-.38, .09), (.34, .09), (.38, .05), (.34, 0))]); o = grid('ci', P[::-1], wrap_u=False, wrap_v=True); inn(F, o, 'paint', [CORAL, ROSE, HONEY, CORAL, ROSE][k] * .85)
        for x in rng.uniform(-.85, .85, 6): h = rng.uniform(.07, .13); bx('lime', (x * w, y + .16 * x * x + .09 + h, -2.12 + .28 * x * x), (h * rng.uniform(.9, 1.4), h, h), [SAND, GOLD, PALE, CLAY][rng.integers(4)] * .9, F, .02);
    for x, h in ((-.85, .16), (-.45, .12), (-.8, .10)): bx('lime', (x, .99 + h + (.32 if h == .10 else 0), -.12), (h * 1.3, h, h), [SAND, GOLD, CLAY][int(h * 100) % 3], F, .02); bx('cloth', (x, .99 + h + (.32 if h == .10 else 0), -.12), (h * 1.32, h * 1.02, .015), WINE, F, .01)
    lamps.append((loc(F, 0, 2.6, -1.2), 34, (1, .62, .34), .25)); SPOTS['jarD'] = [*map(float, loc(F, .7, .995, -.12)), *map(float, F[3])]; sample(F, -2.1, 1.5, 'sampleD'); awning(F, 2.0, 3.45, 1.15, (srgb('b8583e'), SAND), 7); hang(F, 2.15, 2.3, .4)
def ropes(F, W_):
    alcove(F, W_, 7.6, 1.8, 2.1, 1.3, CLAY, 2.2); SPOTS['ropes'] = [*map(float, loc(F, -1.0, 0, .65)), *map(float, F[3])]; q = (loc(F, 0, 0, -.9), F[1], F[2], F[3])
    for s in (-1, 1): inn(q, tube('ps', [(s * 1.35, -.2, 0), (s * 1.35, 1.6, 0), (s * 1.3, 3.0, 0)], [.20, .17, .20], n=20, sides=12), 'wood', WOOD * 1.3)
    o = lathe('dr', [(.001, -1.25), (.75, -1.25), (.78, -1.15), (.50, -1.08), (.46, -.6), (.50, 0), (.46, .6), (.50, 1.08), (.78, 1.15), (.75, 1.25), (.001, 1.25)], 26); o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'Y')); move(o, (0, 1.75, 0)); inn(q, o, 'wood', srgb('8a4a30'))
    for i in range(13): x = -.95 + i * .158; inn(q, tube('co', [(x + .07 * t / 6.28, 1.75 + .56 * math.sin(t), .56 * math.cos(t)) for t in np.linspace(0, 6.27, 14)], .078, n=26, sides=6), 'rope', srgb('b8323a') if i % 2 else srgb('e08a74'), 0.)
    lamps.append((loc(F, 0, 2.8, -.4), 34, (1, .58, .30), .25)); SPOTS['jarB'] = [*map(float, loc(F, 1.98, 1.62, .20)), *map(float, F[3])]; bx('wood', (1.98, 1.58, .16), (.28, .03, .20), WOOD * 1.4, F); [inn(F, tube('bk', [(x, 1.2, .02), (x, 1.42, .14), (x, 1.56, .28)], .02, n=8, sides=5), 'iron', IRON) for x in (1.8, 2.16)]; sample(F, -2.35, 1.5, 'sampleB'); SPOTS['drum'] = [*map(float, loc(q, 0, 1.28, .56)), *map(float, F[3])]
def quiet(F, W_):
    alcove(F, W_, 6.2, .001, .1, .001, srgb('8a5058')); door_((loc(F, 0, 0, .02), F[1], F[2], F[3]), .72, 1.6, .7, srgb('5a3a34')); SPOTS['quiet'] = [*map(float, loc(F, 0, 0, .3)), *map(float, F[3])]
    for a_, y in ((.5, 1.0), (-.35, 1.45)):  # boarded up, in a hurry
        f = (loc(F, 0, y, .20), F[1] * math.cos(a_) + F[2] * math.sin(a_), F[2] * math.cos(a_) - F[1] * math.sin(a_), F[3]); bx('wood', (0, 0, 0), (.98, .085, .02), srgb('9a7a5a') * .8, f)
    for x in (-1.45, 1.45): [bx('wood', (x + s * .2, 3.9, .06), (.19, .55, .025), srgb('5a4038'), F) for s in (-1, 1)]; bx('lime', (x, 3.28, .1), (.52, .05, .14), PALE * .6, F)
    sample(F, 1.35, 1.5, 'sampleE', True)
def gate(F, W_):
    alcove(F, W_, 9.6, 1.55, 2.2, 1.45, SAND, 2.5); voussoirs((loc(F, 0, 0, .05), F[1], F[2], F[3]), 2.05, 2.25, 1.75, .36, .26, n=19, cols=(GOLD * .9, DARK)); SPOTS['gate'] = [*map(float, loc(F, 0, 0, .2)), *map(float, F[3])]
    for y in (5.2, 7.3): [small_window((loc(F, x, 0, .02), F[1], F[2], F[3]), y, .30, 1.1) for x in (-1.5, -.5, .5, 1.5)]
    o = mesh('gl', [(x, y, -2.45) for x, y in [(-1.6, 0)] + arch_line(1.6, 2.0, 1.4, 15) + [(1.6, 0)]], [tuple(range(17))[::-1]]); inn(F, o, 'glow', V(1, .40, .20), .2); lamps.append((loc(F, 0, 1.8, -1.6), 40, (1, .56, .30), .4)); [hang(F, s * 2.0, 2.6, .6) for s in (-1, 1)]
    drop = [(.34 * math.sin(t) * math.sin(t / 2) ** 1.3 * 1.25, 4.72 + .42 * math.cos(t), .32) for t in np.linspace(.02, 2 * math.pi - .02, 30)]; inn(F, tube('ro', drop, .06, n=90, sides=10, flat=.6, up=(0, 0, 1)), 'sign', srgb('d62a22')); o = lathe('ce', [(.0005, -.05), (.12, -.045), (.13, 0), (.1, .055), (.0005, .05)], 24); move(o, (0, 4.60, .32)); inn(F, o, 'sign', srgb('f2dfb8'))
def door(F, W_): alcove(F, W_, 7.8, .001, .1, .001, CORAL); door_((loc(F, 0, 0, .02), F[1], F[2], F[3]), .85, 1.75, .8, srgb('8a2a24')); [hang(F, s * 1.45, 2.3, .4) for s in (-1, 1)]; SPOTS['start'] = [*map(float, loc(F, 0, 0, 1.6)), *map(float, F[3])]; [small_window((loc(F, x, 0, .02), F[1], F[2], F[3]), 4.6, .34, 1.1) for x in (-1.2, 0, 1.2)]
FRONTS, AT = [], {}
for s0, s1, k in SPAN: F, W_ = shop_front(s0, s1, k); FRONTS.append((k, F, W_)); AT[k] = (F, W_); globals()[k](F, W_); SPOTS[k + 'At'] = [*map(float, loc(F, 0, 0, 1.15)), *map(float, F[3])]
print('AT shops')
tint = [ROSE, srgb('ecc3a8'), CORAL, srgb('a86a7c'), SAND, HONEY, srgb('d88a80'), CLAY]; n_ = 0
RUNS = []        # the stretches of plain houses between two workshops
for k, (_, _, L_) in enumerate(LOOPS):
    sp = [s for s in SPAN if int((s[0] + 2000) // OFF) == k]
    if not sp: RUNS.append((k * OFF, k * OFF + L_, None, None))
    for i, q in enumerate(sp): nx = sp[(i + 1) % len(sp)]; RUNS.append((q[1], nx[0] + (L_ if i + 1 == len(sp) else 0), q[2], nx[2]))
for a1, b0, na, nb in RUNS:
    L = b0 - a1
    if L < .4: continue
    k = max(round(L / 7.2), 1); cuts = np.r_[0, np.cumsum(rng.uniform(.75, 1.3, k))]; cuts = a1 + cuts / cuts[-1] * L
    for q, (s0, s1) in enumerate(zip(cuts[:-1], cuts[1:])):
        n_ += 1; my = float(edge((s0 + s1) / 2)[1]); H = rng.uniform(5.4, 10.5) * (1.12 if n_ % 4 == 0 else 1)
        if my < 9: H = rng.uniform(1.15, 1.35)
        elif my < 22: H = rng.uniform(3.9, 4.4)                                              # nothing may stand in front of the view from the hill
        elif my < 34: H = min(H, rng.uniform(4.6, 6.8))
        lot(s0 - .02, s1 + .02, H, tint[(n_ * 5) % 8] * rng.uniform(.9, 1.08), 'band' if n_ % 4 == 1 else 'plain', (.05 + .30 * (n_ * .618 % 1)), (-AT[na][0][3] if q == 0 and na else None, -AT[nb][0][3] if q == k - 1 and nb else None))
# behind all the fronts one plain wall runs round everything, so that no seam between two houses ever shows the open air
def behind(k):
    P = []; runs = [r for r in RUNS if int((r[0] + 2000) // OFF) == k]
    for a1, b0, na, nb in runs:
        if na:
            (O, R, U, N), W_ = AT[na]; e = edge(a1 - .1); q = 1 if (V(*(e - O[:2]), 0) @ R) > 0 else -1; h = W_ / 2 + .5
            P += [O - R * q * h - N * .7, O - R * q * h - N * 3.9, O + R * q * h - N * 3.9, O + R * q * h - N * .7]
        for s in np.arange(a1 + .5, b0 - .4, .4):
            q = edge(s); r = q + out(*q)[:2] * .95
            if at_sd(*r) > .7: P.append(V(*r, 0))
    P = np.array([p[:2] for p in P]); g = np.array([float(gz(*edge(nearest(*p)))) for p in P]); P, g = np.r_[P, P[:1]], np.r_[g, g[:1]]
    low = np.where((P[:, 1] < 12) & (P[:, 1] > -13), .18, 1); M = np.array([np.c_[P, g + z * (low if z > 0 else 1)] for z in (-1., .4, 1.8, 3.9)]); a = edge(k * OFF + 1.) - edge(k * OFF); o = out(*edge(k * OFF + .5)); flip = a[0] * o[1] - a[1] * o[0] < 0
    o = grid('bh', M if flip else M[:, ::-1], wrap_u=False); n = sum(q.normal.dot((*-out(*q.center[:2])[:2], 0)) * q.area for q in o.data.polygons); o.data.flip_normals() if n < 0 else None; add('plaster', o, srgb('9a5046'))
for k in range(len(LOOPS)): behind(k)
print('AT fronts', n_)

# ---- over the lanes: bridges, cloth, lamps --------------------------------------------------------------------
def across(x, y, d):  # the two walls either side of a point, square to the direction d
    d = V(*d, 0) / np.linalg.norm(d); s = np.cross(d, V(0, 0, 1)); r = [next(t for t in np.arange(.5, 9, .05) if at_sd(x + s[0] * k * t, y + s[1] * k * t) > .02) if any(at_sd(x + s[0] * k * t, y + s[1] * k * t) > .02 for t in np.arange(.5, 9, .05)) else 9. for k in (-1, 1)]; return V(x, y, float(gz(x, y))) - s * r[0], V(x, y, float(gz(x, y))) + s * r[1], d
def bridge(x, y, d, H, depth=1.5, wall=ROSE, top=2.6, rz=2.3):
    """A house that steps over the lane on a striped arch."""
    A, B, d = across(x, y, d); R = B - A; W_ = np.linalg.norm(R[:2]); R = V(R[0], R[1], 0) / W_; N = np.cross(R, V(0, 0, 1)); z0 = min(A[2], B[2]); a = W_ / 2 + .12
    for s in (-1, 1):
        F = ((A + B) / 2 * V(1, 1, 0) + V(0, 0, z0) + N * s * depth / 2, R * s, V(0, 0, 1.), N * s); u = np.linspace(-a, a, 27); y0 = H + rz * np.sqrt(np.maximum(1 - (u / a) ** 2, 0)) ** .86; P = np.array([[(xi, zi + (H + rz + .25 + top - zi) * q, 0) for xi, zi in zip(u, y0)] for q in np.linspace(0, 1, 14)]); o = grid('br', P, wrap_u=False); put(o, *F); c = verts(o); add('plaster', o, wall[None] * (.85 + .18 * noise(c, .9, 5))[:, None])
        voussoirs(F, a - .02, H, rz, .40, .10, n=17, feet=False); [small_window((loc(F, q, 0, .02), F[1], F[2], F[3]), H + rz + .7, .28, .95) for q in np.linspace(-a * .62, a * .62, 5)]; bx('lime', (0, H + rz + .25 + top, 0), (a, .1, .12), PALE * .9, F, .04)
    F = ((A + B) / 2 * V(1, 1, 0) + V(0, 0, z0), R, V(0, 0, 1.), N); L = arch_line(a, H, rz, 23); o = grid('in', np.array([[(p, q, z) for p, q in L] for z in (-depth / 2, 0, depth / 2)]), wrap_u=False); inn(F, o, 'plaster', PALE * .8); o = mesh('tp', [(sx * a, H + rz + .25 + top, sz * depth / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(3, 2, 1, 0)]); inn(F, o, 'plaster', wall * .8)
    lantern(loc(F, 0, H + rz - .7, 0), 1.6, True, .24); inn(F, tube('w', [(0, H + rz - .4, 0), (0, H + rz, 0)], .008, n=4, sides=4), 'iron', IRON)
bridge(-44.5, 92.5, (-.8, .6), 3.6, 2.2, HONEY); bridge(3.2, 116, (-.2, 1), 3.9, 2.4, ROSE); bridge(47, 145.6, (-1, .15), 3.5, 2.0, CORAL)
def shade_(x, y, d, w, z, cols, sag=.5):
    A, B, d = across(x, y, d)
    if np.linalg.norm(A - B) > 7: return
    A, B = A + V(0, 0, z) + (A - B) * .06, B + V(0, 0, z + rng.uniform(-.4, .4)) + (B - A) * .06; u, v = np.meshgrid(np.linspace(0, 1, 26), np.linspace(-1, 1, 9)); P = A + (B - A) * u[..., None] + d * (v * w / 2)[..., None] - V(0, 0, 1) * (sag * 4 * u * (1 - u) + .08 * np.cos(v * 7) + .10 * np.sin(u * 19) * np.abs(v))[..., None]
    o = grid('sh', P, wrap_u=False); k = (np.floor((v + 1) * 1.99).astype(int) % 2); add('cloth', o, np.array(cols)[k.ravel()])
CL = [(WINE, WINE * 1.2), (PALE, SAND), (GOLD, GOLD * .9), (CORAL, PALE), (WINE, PALE), (HONEY, HONEY * .9)]
def len_(L): c = spline([(*q, 0) for q in L], 200); return float(np.linalg.norm(np.diff(c, axis=0), axis=1).sum())
def along(L, a, b, step):
    c = spline([(*q, 0) for q in L], 200); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]
    for q in np.arange(a * s[-1], b * s[-1], step): p = V(*[np.interp(q, s, c[:, i]) for i in range(3)]); e = V(*[np.interp(q + .3, s, c[:, i]) for i in range(3)]) - p; yield p, e
for t in np.linspace(0, 2 * math.pi, 11)[:10]:  # the court: long strings of lamps from the roofs to the well
    a = V(CX + math.cos(t) * 15.8, CY + math.sin(t) * 15.8, 5.4); string(tuple(a), (CX + math.cos(t) * .8, CY + math.sin(t) * .8, 8.0), 1.6, 15, 'lamp')
for L, a, b, st in ((LANES['south'], .34, .97, 11), (LANES['north'], .08, .92, 11), (LANES['west'], .1, .92, 12), (LANES['east'], .12, .95, 12), (LANES['back'], .15, .95, 14), (LANES['hill'], .1, .9, 12)):
    for p, e in along(L, a, b, st): A, B, d = across(p[0], p[1], e[:2]); string(tuple(A + V(0, 0, 4.9)), tuple(B + V(0, 0, 4.9)), .75, 11, 'lamp')
def by(L, t, side, d=.5): c = spline([(*q, 0) for q in L], 100); p = c[int(t * 99)]; e = c[min(int(t * 99) + 1, 99)] - c[max(int(t * 99) - 1, 0)]; s = np.cross(e / np.linalg.norm(e), V(0, 0, 1)) * side; r = next(q for q in np.arange(.3, 26, .05) if at_sd(p[0] + s[0] * q, p[1] + s[1] * q) > -d); return p[0] + s[0] * r, p[1] + s[1] * r
def post(x, y):
    """A street lamp by the wall, its arm out over the road."""
    k = -out(x, y); M = Matrix.Translation(Vector((x, y, float(gz(x, y)) - .15))) @ Matrix.Rotation(math.atan2(k[1], k[0]), 4, 'Z')
    with placed(M): lamp(0, 0, 1, .55)
    SOLID.append((x, y, .16))
for k, L in LANES.items():
    n = max(int(len_(L) / 9.5), 2)
    for i in range(n): post(*by(L, (i + .5) / n, 1 if i % 2 else -1, .55))
for t in np.linspace(0, 2 * math.pi, 9)[:8] + .3: post(CX + math.cos(t) * 14.4, CY + math.sin(t) * 14.4)
for F, y in SMALL[::2]: hang(F, 0, y - .9, .42, .9)
for F, y in SMALL[1::2]: rug(F, 0, y, rng.uniform(.9, 1.2), rng.uniform(1.5, 1.9), .10); bx('wood', (0, y + .02, .08), (.72, .025, .025), WOOD, F)

# ---- the fibres overhead: they go slack and taut with every breath (alpha = how far a spot sags) ---------------
def fibre(a, b, r=.17, n=5, sag=1.):
    a, b = V(*a), V(*b); L = np.linalg.norm(b - a)
    for i in range(n):
        off = V(0, r * 1.6 * math.cos(i * 1.257), r * 1.6 * math.sin(i * 1.257)) if n > 1 else V(0, 0, 0); m = int(L * .9); o = tube('fb', [a + off + (b - a) * t for t in np.linspace(0, 1, 6)], r, n=m, sides=8); t = np.repeat(np.linspace(0, 1, m), 8); k = (np.floor(t * L / 1.1).astype(int) % 2); add('rope', o, np.where(k[:, None] > 0, srgb('b02a34'), srgb('ea9a80')) * (.9 + .1 * math.sin(i)), np.sqrt(4 * t * (1 - t) * sag))
_p = tuple(loc(AT['ropes'][0], 0, 6.2, -.6)); fibre(_p, (18, 196, 34), .30); fibre(_p, (-92, 128, 34), .30); fibre(_p, (-40, 14, 30), .30, 4)

# ---- the well in the court, and what stands about -------------------------------------------------------------
kit._place[0] = Matrix.Translation(Vector((CX, CY, 0))) @ Matrix.Scale(1.7, 4); SOLID.append((CX, CY, 2.7))
w = lathe('wl', [(1.55, -.1), (1.55, .16), (1.30, .18), (1.28, .22), (1.14, .26), (1.10, .74), (1.24, .80), (1.26, .92), (1.02, .94), (.98, .80), (.96, .45), (.001, .45)], 48, lambda P, a: P * (1 + .02 * np.sign(np.cos(a * 8)) * 1)[None, :, None] ** V(1, 1, 0)); move(w, (0, 0, 0)); c = verts(w); add('ashlar', w, np.where(((c[:, 2] > .25) & (c[:, 2] < .75))[:, None], DARK, PALE) * .95)
o = lathe('pl', [(.001, .70), (.97, .70)], 40); move(o, (0, 0, 0)); add('glaze', o, srgb('e8a24c'))
for t in np.linspace(0, 2 * math.pi, 7)[:6]: x, y = math.cos(t) * 1.12, math.sin(t) * 1.12; o = lathe('po', [(.10, .9), (.075, 1.0), (.06, 1.8), (.075, 2.6), (.12, 2.72)], 10); move(o, (x, y, 0)); add('lime', o, PALE)
o = lathe('dm', [(1.30, 2.70), (1.42, 2.78), (1.40, 2.92), (1.34, 3.02), (1.30, 3.4), (1.05, 3.9), (.62, 4.3), (.22, 4.55), (.07, 4.75), (.12, 4.9), (.02, 5.2), (.001, 5.22)], 48, lambda P, a: P * (1 + .035 * np.abs(np.cos(a * 6)))[None, :, None] ** V(1, 1, 0)); move(o, (0, 0, 0)); add('slate', o, srgb('b8463c')); o = lathe('du', [(1.28, 2.72), (.8, 3.2), (.001, 3.5)][::-1], 24); move(o, (0, 0, 0)); add('lime', o, SAND)
kit._place[0] = None
def stand(x, y, a): k = -out(x, y) if a is None else V(math.cos(a), math.sin(a), 0); return (V(x, y, float(gz(x, y))), np.cross(V(0, 0, 1), k), V(0, 0, 1.), k)
SPICE = [srgb(h) for h in ('e8a02c', 'c23a22', 'e07a34', 'f0d08a', '9a3a5a', 'b8a040')]
def stall(x, y, a):
    F = stand(x, y, a); bx('wood', (0, .42, 0), (1.05, .04, .55), WOOD * 1.5, F); [bx('wood', (sx * .95, .2, sz * .45), (.04, .22, .04), WOOD, F) for sx in (-1, 1) for sz in (-1, 1)]
    for i in range(8): sx, sz = -.75 + .5 * (i % 4), -.24 + .48 * (i // 4); o = lathe('bw', [(.001, 0), (.14, 0), (.20, .07), (.21, .10), (.19, .10), (.001, .09)], 14); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(o, (sx, .46, sz)); inn(F, o, 'brass', BRASS); o = lathe('sp', [(.185, .09), (.09, .22), (.001, .33)], 14); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(o, (sx, .46, sz)); inn(F, o, 'lime', SPICE[(i * 5 + int(x)) % 6])
    [inn(F, tube('po', [(sx * 1.02, 0, -.5), (sx * 1.02, 2.3, -.5)], .03, n=6, sides=6), 'wood', WOOD) for sx in (-1, 1)]; awning((loc(F, 0, 0, -.55), F[1], F[2], F[3]), 1.1, 2.45, 1.25, [(PALE, CORAL), (GOLD, WINE), (SAND, OLIVE)][int(abs(x)) % 3], 5, .35); SOLID.append((x + F[1][0] * .55, y + F[1][1] * .55, .62)); SOLID.append((x - F[1][0] * .55, y - F[1][1] * .55, .62)); lantern(loc(F, .8, 1.95, .45), .7, True, .10); return F
def pots(x, y, n=5):
    for i in range(n):
        p = V(x, y, 0) + V(*rng.normal(0, .30, 2), 0); d = at_sd(p[0], p[1]); p -= out(p[0], p[1]) * max(d + .36, 0); h = rng.uniform(.3, .8); r = h * rng.uniform(.30, .42); o = lathe('pt', [(.001, 0), (r * .5, 0), (r * .95, h * .35), (r, h * .55), (r * .6, h * .82), (r * .42, h * .9), (r * .55, h), (r * .42, h * .98), (.001, h * .85)], 18); move(o, (p[0], p[1], float(gz(p[0], p[1])))); add('lime' if i % 2 else 'paint', o, [CLAY, ROSE, SAND, OLIVE * 1.2, srgb('b8463c')][rng.integers(5)]); SOLID.append((p[0], p[1], r * .8))
def goods(x, y):
    F = stand(x, y, None); [sack(F, dx, dz, [SAND, PALE, CORAL][i % 3] * .85, SPICE[(i * 7 + int(y)) % 6]) for i, (dx, dz) in enumerate(((-.5, 0), (.08, -.08), (.62, .04)))]; SOLID.append((x, y, .55))
def crates(x, y):
    F = stand(x, y, None)
    for cx, cy, s in ((-.3, 0, .28), (.32, 0, .28), (0, .56, .26)):
        for q in range(4): bx('wood', (cx, cy + .07 + q * .13, s), (s, .05, .014), WOOD * rng.uniform(1.5, 2.3), F); bx('wood', (cx - s, cy + .07 + q * .13, 0), (.014, .05, s), WOOD * rng.uniform(1.5, 2.3), F); bx('wood', (cx + s, cy + .07 + q * .13, 0), (.014, .05, s), WOOD * rng.uniform(1.5, 2.3), F)
        [loaf(F, cx + dx, cy + .5, dz, .10) for dx in (-.12, .12) for dz in (-.1, .12)]
    SOLID.append((x, y, .62))
def palm(x, y, h):
    """A tree of the inner lining: ringed trunk, long feathered fronds (villi)."""
    z = float(gz(x, y)); q = rng.uniform(0, 6.28); top = V(x + math.cos(q) * .10 * h, y + math.sin(q) * .10 * h, z + h)
    add('wood', tube('tk', [(x, y, z - .3), (x + math.cos(q) * .02 * h, y + math.sin(q) * .02 * h, z + h * .4), tuple(top)], [.24, .15, .13], n=int(h * 5), sides=9, shape=lambda a, s: 1 + .16 * ((s * h * 2.2) % 1)), srgb('9a5a3a'))
    for i in range(11):
        a = i * 2.4 + q; up = .55 + .35 * (i % 3) - .25; L = rng.uniform(1.7, 2.4); d = V(math.cos(a), math.sin(a), 0); e = V(-d[1], d[0], 0); s = np.linspace(0, 1, 12)
        P = np.array([[top + d * L * k + V(0, 0, up * L * .62 * k - 1.05 * L * k * k * .72) + e * w * (.30 * math.sin(math.pi * min(k * .92 + .08, 1)) ** .6 * (1 if j % 2 else .52)) - V(0, 0, abs(w) * .10) for w in (-1, 0, 1)] for j, k in enumerate(s)])
        o = grid('fr', P, wrap_u=False); add('plant', o, mix(np.tile(srgb('6f7a34'), (36, 1)), srgb('b07a3a'), np.repeat(s, 3) * .7) * rng.uniform(.8, 1.15))
    SOLID.append((x, y, .3)); o = lathe('rg', [(.75, 0), (.75, .24), (.62, .27), (.58, .16), (.001, .16)], 20); move(o, (x, y, z)); add('ashlar', o, PALE)
S_, N__, W__, E__, B__, H__ = (LANES[k] for k in ('south', 'north', 'west', 'east', 'back', 'hill'))
for L, t, s in ((S_, .40, 1), (S_, .52, -1), (S_, .66, 1), (S_, .80, -1), (N__, .14, 1), (N__, .30, -1), (N__, .66, 1), (N__, .82, -1), (W__, .16, 1), (W__, .34, -1), (W__, .78, 1), (E__, .14, -1), (E__, .30, 1), (B__, .3, 1), (B__, .7, -1), (H__, .4, 1)): stall(*by(L, t, s, 1.35), None)
for t in (.2, 1.15, 2.0, 5.6): stall(CX + math.cos(t) * 10.6, CY + math.sin(t) * 10.6, t + math.pi)
STRIP = stall(*by(E__, .88, 1, 1.3), None); SPOTS['strip'] = [*map(float, loc(STRIP, .68, 2.05, .53)), *map(float, STRIP[3])]
for f, L, t, s in ((pots, S_, .30, 1), (goods, S_, .46, -1), (crates, S_, .60, 1), (pots, S_, .73, -1), (goods, S_, .90, 1), (goods, N__, .22, 1), (pots, N__, .42, -1), (crates, N__, .74, 1), (pots, W__, .26, -1), (crates, W__, .48, 1), (goods, W__, .66, -1), (pots, W__, .88, -1), (goods, E__, .22, 1), (pots, E__, .46, -1), (crates, E__, .72, -1), (pots, B__, .2, -1), (goods, B__, .5, 1), (crates, B__, .84, 1), (pots, H__, .7, -1)): f(*by(L, t, s))
for a in (.62, 1.6, 2.75, 3.75, 5.2): pots(CX + math.cos(a) * 15, CY + math.sin(a) * 15, 5)
for L, t, s in ((S_, .22, -1), (S_, .35, 1), (S_, .58, -1), (S_, .86, 1), (N__, .36, 1), (N__, .56, -1), (N__, .9, 1), (W__, .42, 1), (W__, .6, -1), (E__, .38, 1), (E__, .6, -1), (B__, .42, -1), (H__, .55, -1)): palm(*by(L, t, s, 1.2), rng.uniform(4.2, 6.4))
for t in (.75, 2.45, 3.95, 5.45): palm(CX + math.cos(t) * 8.0, CY + math.sin(t) * 8.0, rng.uniform(5.2, 6.8))
for x, y in ((67, 113), (80, 112), (70, 129), (-51, 141), (-41, 131), (-5.6, -9), (5.6, -9)): palm(x, y, rng.uniform(4.4, 6))
lamps.append((V(CX, CY, 3.6), 60, (1, .62, .32), .3))

# ---- beyond the roofs: towers, domes, the tendons that hold it all --------------------------------------------
def tower(x, y, r, H, k):
    q = np.random.default_rng(k); zs = np.arange(-2, H, 1.15); zs = np.sort(np.r_[zs, zs[1:] - .02]); a = np.arange(28) / 28 * 2 * math.pi; sq = 1 + .05 * np.cos(a * 4)
    P = np.array([[(x + math.cos(t) * r * w * (1 - .16 * z / H), y + math.sin(t) * r * w * (1 - .16 * z / H), z) for t, w in zip(a, sq)] for z in zs]); o = grid('tw', P); s = np.repeat(np.arange(len(zs)) // 2 % 2, 28); wall = tint[k % 8]; add('ashlar', o, np.where(s[:, None] > 0, wall * .8, PALE * .85 if k % 2 else SAND * .9))
    R1 = r * .86; o = lathe('gl', [(R1, H - .8), (R1 * 1.35, H - .1), (R1 * 1.42, H + .1), (R1 * 1.42, H + .9), (R1 * 1.34, H + .9), (R1 * 1.3, H + .15), (R1 * .7, H + .1), (R1 * .66, H + 2.6), (R1 * .84, H + 2.75), (R1 * .86, H + 3.0), (R1 * .95, H + 3.6), (R1 * .72, H + 4.7), (R1 * .3, H + 5.5), (R1 * .08, H + 5.9), (R1 * .13, H + 6.2), (.02, H + 7.0)], 28); move(o, (x, y, 0)); z = verts(o)[:, 2]; add('slate', o, np.where((z > H + 2.8)[:, None], [srgb('b8463c'), srgb('8a2a3a'), srgb('c8703c')][k % 3], PALE * .85))
    for z in np.arange(4, H - 2, 3.4):
        for t in np.linspace(0, 2 * math.pi, 6)[:5] + z: n = V(math.cos(t), math.sin(t), 0); w = r * (1 - .16 * z / H) * 1.055; pane((V(x, y, z) + n * w, np.cross(V(0, 0, 1), n), V(0, 0, 1.), n), r * .13, r * .42, 0, float(q.random() < .75), q.uniform(.1, .7), .05)
q_ = np.random.default_rng(77); BIG = []
def roomy(x, y, r): return at_sd(x, y) > r + 4.4 and all(math.hypot(x - a, y - b) > r + c + 1.5 for a, b, c in BIG)
for i in range(4000):
    if len(BIG) >= 30: break
    x, y = q_.uniform(-105, 112), q_.uniform(-24, 190); r_ = q_.uniform(2.6, 4.2)
    if not roomy(x, y, r_) or min(math.hypot(x - a, y - b) for a, b, c in BIG + [(0, -400, 0)]) < 24 or (abs(x) < 36 and y < 56): continue
    BIG.append((x, y, r_)); tower(x, y, r_, q_.uniform(17, 34) * (1 + .3 * (y > 120)), i % 97)
for i in range(4000):
    if len(BIG) >= 44: break
    x, y = q_.uniform(-100, 105), q_.uniform(-10, 180); r_ = q_.uniform(3.4, 5.4); z = q_.uniform(6.5, 9)
    if not roomy(x, y, r_): continue
    BIG.append((x, y, r_)); g = float(gz(x, y)); o = lathe('dm', [(r_ * .98, z - 7), (r_ * .98, z), (r_ * 1.06, z + .1), (r_ * 1.05, z + .4), (r_, z + .5), (r_ * 1.03, z + 1.2), (r_ * .92, z + 2.2), (r_ * .62, z + 3.3), (r_ * .25, z + 3.9), (.12, z + 4.2), (.2, z + 4.5), (.02, z + 5.3)], 40, lambda P, a: P * (1 + .03 * np.abs(np.cos(a * 8)))[None, :, None] ** V(1, 1, 0)); move(o, (x, y, g)); c = verts(o)[:, 2] - g; add('slate', o, np.where((c > z + .3)[:, None], [srgb('c0503e'), srgb('8a2f42'), srgb('d08a48')][i % 3], ROSE))
# and the rest of the town, roof behind roof, as far as the wall of the vessel can be seen to rise
RV, RF, RC, m_ = [], [], [], 0
def house(x, y, w, d, H, rot, wall, near):
    """Plain, because nobody ever stands beside it: rounded walls, a parapet, dark windows with a few lit."""
    global m_
    g = float(gz(x, y)); c, s = math.cos(rot), math.sin(rot); T = lambda p: np.array([(x + a * c - b * s, y + a * s + b * c, g + z) for a, b, z in p]); e = .16
    ring = [(sx * (w - (e if k else 0)), sy * (d - (0 if k else e))) for sx, sy, ks in ((1, 1, (0, 1)), (-1, 1, (1, 0)), (-1, -1, (0, 1)), (1, -1, (1, 0))) for k in ks]; n = len(ring); zs = (-3., H * .33, H * .7, H, H, H - .5)
    p = [(a * k, b * k, z) for z, k in zip(zs, (1.03, 1.01, 1, 1, .93, .93)) for a, b in ring] + [(0, 0, H - .45)]; f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(zs) - 1) for i in range(n)] + [(5 * n + i, 5 * n + (i + 1) % n, len(p) - 1) for i in range(n)]
    col = [wall * (.72 if z < H * .5 else 1) for z in zs[:3] for _ in ring] + [mix(wall[None], PALE, [.45])[0]] * (2 * n) + [wall * .8 + SAND * .12] * (n + 1)
    if near:
        for side in range(4):
            W_, D_ = (w, d) if side % 2 else (d, w); A = V(*[(1, 0), (0, 1), (-1, 0), (0, -1)][side], 0); B = V(-A[1], A[0], 0)
            for z in np.arange(2.2, H - 1.2, 2.7):
                for q in np.linspace(-W_ * .62, W_ * .62, max(int(W_ * .9), 2)):
                    if q_.random() < .25: continue
                    b0 = len(p); L = [(-.34, 0), (.34, 0), (.34, .85), (0, 1.2), (-.34, .85)]; p += [tuple(A * (D_ * 1.012 + .03) + B * (q + u) + V(0, 0, z + v)) for u, v in L]; f.append(tuple(range(b0, b0 + 5))); col += [srgb('ffb866') * 1.0 if q_.random() < .35 else srgb('4a2024')] * 5
    RV.append(T(p)); RF.extend(tuple(i + m_ for i in k) for k in f); RC.append(np.array(col)); m_ += len(p)
nh = 0
for gx_ in np.arange(-165, 170, 9.4):
    for gy_ in np.arange(-70, 250, 9.4):
        x, y = gx_ + q_.uniform(-1.6, 1.6), gy_ + q_.uniform(-1.6, 1.6); w, d = q_.uniform(3.1, 4.6, 2); r_ = max(w, d) * 1.1
        if at_sd(x, y) < r_ + 3.4 or any(math.hypot(x - a, y - b) < r_ + c for a, b, c in BIG): continue
        far = math.hypot(x, y - 80); nh += 1; hill = 1 if y > 46 or abs(x) > 60 else .42; house(x, y, w, d, q_.uniform(5, 11.5) * (1 + .5 * (q_.random() < .12)) * hill, q_.normal(0, .16) + (nh % 2) * .1, tint[q_.integers(8)] * q_.uniform(.85, 1.1), far < 128)
        if q_.random() < .14: o = lathe('dq', [(r_ * .62, 4), (r_ * .62, 11 * hill), (r_ * .66, 11.2 * hill), (r_ * .60, 12.4 * hill), (r_ * .40, 13.7 * hill), (r_ * .10, 14.5 * hill), (.02, 15.6 * hill)], 14); move(o, (x, y, float(gz(x, y)))); add('roofs', o, [srgb('c0503e'), srgb('8a2f42'), srgb('d08a48')][nh % 3])
add('roofs', mesh('rf', np.concatenate(RV), RF), np.concatenate(RC)); print('AT houses', nh, 'big', len(BIG))
x, y = np.meshgrid(np.arange(-176, 180, 6.), np.arange(-80, 262, 6.)); P = np.stack([x, y, gz(x, y) - 1.2], -1); o = grid('gd', P, wrap_u=False); o.data.flip_normals() if sum(p.normal.z for p in o.data.polygons) < 0 else None; add('roofs', o, srgb('8a4038'))
flush(); objs = finish()
for o in objs:
    if 'uvw' not in o.data.attributes: o.data.attributes.new('uvw', 'FLOAT2', 'POINT')
way = lambda L: [[round(float(p[0]), 2), round(float(-p[1]), 2)] for p in spline([(*q, 0) for q in L], max(int(len_(L) / 5), 4))]
EXTRA = dict(spots={k: [v[0], v[2], -v[1]] + ([v[3], v[5], -v[4]] if len(v) > 3 else []) for k, v in SPOTS.items()}, solid=[[round(float(x), 2), round(float(-y), 2), round(float(r_), 2)] for x, y, r_ in SOLID], ways={k: way(L) for k, L in LANES.items()},
             well=[CX, -CY, 2.7], edge=dict(x0=float(gx[0]), y0=float(gy[0]), step=2 * GS, w=len(gx[::2]), h=len(gy[::2]), d=[int(q) for q in np.clip(np.round(SD[::2, ::2] * 20), -200, 100).ravel()], z=[int(q) for q in np.round(gz(X, Y)[::2, ::2] * 200).ravel()]))
def rig(layer):
    sc = bpy.context.scene; bg = sc.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (.74, .46, .42, 1); bg.inputs[1].default_value = 0 if layer == 'heart' else .85
    def light(kind, loc_, e, col, size, to=None):
        l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col
        if kind == 'SUN': l.angle = size
        else: l.shadow_soft_size = size
        o = bpy.data.objects.new('l', l); o.location = loc_; sc.collection.objects.link(o)
        if to is not None: o.rotation_euler = (Vector(to) - Vector(loc_)).to_track_quat('-Z', 'Y').to_euler()
    if layer != 'town': light('SUN', (-34, 80, 82), 5.2, (1, .72, .48), .03, (0, 0, 0))
    if layer != 'heart':
        for p, e, col, size in lamps: light('POINT', tuple(p), e * 1.35, (1, .72, .46), size)
f = {k: F for k, F, _ in FRONTS}; eye = lambda k, x, y, z, to=(0, 1.6, -.5): (tuple(loc(f[k], x, y, z)), tuple(loc(f[k], *to)), 22)
VIEWS = dict(hill=((0, -11, 13), (0, 60, 4), 20), lane=((.2, 36, 6), (1.6, 60, 3.), 20), court=((-.4, 64, 3), (1, 90, 4.4), 18), yard=((62, 108, 2.2), (80, 124, 3.4), 18), west=((-50, 104, 5.2), (-52, 124, 5.6), 20), bakery=eye('bakery', 1.2, 1.8, 4.6), weaver=eye('weaver', -.8, 1.8, 4.4), sorting=eye('sorting', .5, 1.8, 3.4), ropes=eye('ropes', -2.5, 2.0, 7.5), quiet=eye('quiet', .8, 1.8, 3.4), gate=eye('gate', .5, 1.7, 8, (0, 3, 0)), top=((20, -90, 150), (5, 80, 0), 24))
