"""The terrace high above the city: a belvedere hung on the front of a tall house. x right, y towards the city, z up. z = 0 is where you stand.
The door at the back leads down to the street; everything beyond the rail is art/city.py."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
CREAM = srgb('e2bfa4')                                                  # rosy old limestone
W, D = 17.0, 12.5
edge = lambda x: D - 6.0 * (abs(x) / W) ** 2.4                         # the front, bowed out like the bow of a ship
# ---- floor ------------------------------------------------------------------------------------------
nx, ny = 150, 64; xs = np.linspace(-W, W, nx); P = np.array([[(x, -.9 + (edge(x) + .9) * t, .010 * math.sin(x * 1.3 + t * 9)) for x in xs] for t in np.linspace(0, 1, ny)])
g = grid('fl', P, wrap_u=False); c = verts(g); r = np.hypot(c[:, 0], c[:, 1] - 5.4)
col = np.tile(srgb('cf8f78'), (len(c), 1)) * (.88 + .12 * noise(c, .9, 6))[:, None]
def inlay(m, v, f, k): o = mesh('in', [(x, y + 5.4, .022) for x, y in v], f); add(m, o, k)          # two thin bands of darker stone, worn
for a, w, k in ((4.3, .16, srgb('8a3a34')), (4.75, .05, srgb('8a3a34'))):
    n = 90; t_ = np.arange(n) / n * 2 * math.pi; inlay('flag', [(math.cos(q) * R_, math.sin(q) * R_) for R_ in (a - w, a + w) for q in t_], [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], k)
add('flag', g, col)
# rim, mouldings and the brackets that carry it
rim = [(-5.0, -.9), (-9.0, -.9), (-W + .6, -.9), (-W, -.3), (-W, 2), (-W, 4.5)] + [(x, edge(x)) for x in np.linspace(-W + .05, W - .05, 24)] + [(W, 4.5), (W, 2), (W, -.3), (W - .6, -.9), (9.0, -.9), (5.0, -.9)]
for z, rr, f in ((-.16, .22, 1), (-.62, .34, .8), (-1.3, .5, 1)): add('lime', tube('rm', [(x * (1 - .012 * -z), y - .15 * -z, z) for x, y in rim], rr, n=170, sides=9, flat=f), CREAM * .62)
# ---- plants: rounded leaves, clusters of blooms, stems that trail over the edge --------------------------
PV, PF, PC = [], [], []
def leaf(P, N, size, col, curl=.25):
    """A round leaf folded along its middle. N: which way its face looks; its tip hangs down a little."""
    N = N / np.linalg.norm(N); T = V(0, 0, -1.) + rng.normal(0, .35, 3); T = T - N * (T @ N); T /= np.linalg.norm(T); B = np.cross(N, T); i0 = len(PV)
    for x, y in ((0, -.5), (0, .05), (0, .55), (-.42, -.42), (-.56, .02), (-.34, .40), (.42, -.42), (.56, .02), (.34, .40)): PV.append(P + size * (B * x + T * y + N * (curl * (abs(x) - .9 * y * y)))); PC.append(col * (1.25 if x == 0 else .9) * (1 - .25 * (y < -.3)))
    PF.extend([(i0 + a, i0 + b, i0 + c) for a, b, c in ((0, 1, 4), (0, 4, 3), (1, 2, 5), (1, 5, 4), (0, 7, 1), (0, 6, 7), (1, 8, 2), (1, 7, 8))])
def bloom(P, N, r, col):
    """A ball of small five-petalled flowers."""
    N = N / np.linalg.norm(N)
    for _ in range(11):
        d = rng.normal(size=3) + N * 1.1; d /= np.linalg.norm(d); c = P + d * r; X = np.cross(d, V(.3, .5, .8)); X /= np.linalg.norm(X); Y = np.cross(d, X); i0 = len(PV); k = col * rng.uniform(.75, 1.2); q = r * .62; t0 = rng.uniform(0, 6)
        PV.append(c - d * q * .15); PC.append(np.minimum(k * 1.5 + .06, 1))
        for j in range(10): a = t0 + j * math.pi / 5; w = q * (1 if j % 2 else .52); PV.append(c + (X * math.cos(a) + Y * math.sin(a)) * w + d * q * (.22 if j % 2 else .02)); PC.append(k)
        PF.extend([(i0, i0 + 1 + j, i0 + 1 + (j + 1) % 10) for j in range(10)])
LEAF = [srgb(h) for h in ('a9bd62', '8fab55', 'c3c672', '9db56a')]; BLOOM = [srgb(h) for h in ('f2505c', 'ff8f8a', 'f7d9c8', 'ffb45e')]
def bush(P, r, n, flowers, tall):
    own, second = BLOOM[rng.integers(4)], BLOOM[rng.integers(4)]
    for i in range(n):
        z = rng.random() ** .8; a = rng.uniform(0, 6.283); d = V(math.cos(a) * math.sqrt(1 - z * z), math.sin(a) * math.sqrt(1 - z * z), z); leaf(P + d * V(1.08, 1.08, .86 * tall) * r * rng.uniform(.62, 1.04), d + rng.normal(0, .25, 3) + V(0, 0, .3), rng.uniform(.10, .155), LEAF[rng.integers(4)] * rng.uniform(.7, 1.15))
    for i in range(flowers): z = rng.uniform(.25, 1); a = i * 2.4 + rng.uniform(-.4, .4); d = V(math.cos(a) * math.sqrt(1 - z * z), math.sin(a) * math.sqrt(1 - z * z), z); bloom(P + d * V(1.1, 1.1, .92 * tall) * r * 1.08, d, rng.uniform(.050, .072), second if i % 3 == 0 else own)
def urn(p):
    o = lathe('ur', [(.001, 1.14), (.20, 1.14), (.20, 1.175), (.15, 1.195), (.085, 1.23), (.072, 1.265), (.10, 1.285), (.10, 1.30), (.20, 1.325), (.32, 1.37), (.395, 1.425), (.415, 1.465), (.405, 1.485), (.46, 1.505), (.47, 1.525), (.45, 1.545), (.41, 1.54), (.39, 1.51), (.001, 1.50)], 72)
    v = verts(o); a = np.arctan2(v[:, 1], v[:, 0]); k = np.clip(np.minimum((v[:, 2] - 1.31) / .03, (1.48 - v[:, 2]) / .03), 0, 1); v[:, :2] *= (1 + .075 * k * (np.abs(np.cos(a * 11)) - .5))[:, None]; o.data.vertices.foreach_set('co', v.astype(np.float32).ravel()); o.data.update()
    move(o, (p[0], p[1], 0)); add('lime', o, CREAM * .82)
# ---- the balustrade: turned stone, low enough to see over ----------------------------------------------
L_ = spline([(x * .985, y - .22 if y > 0 else y, 0) for x, y in rim], 400); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L_, axis=0), axis=1))]; along = lambda q: V(*[np.interp(q, s, L_[:, i]) for i in range(3)])
for z, rr, f in ((1.0, .15, .62), (.12, .15, .7)): add('lime', tube('hr', [tuple(along(q) + V(0, 0, z)) for q in np.linspace(.3, s[-1] - .3, 46)], rr, n=230, sides=9, flat=f, up=(0, 0, 1)), CREAM * .85)
for i, q in enumerate(np.arange(.5, s[-1] - .4, .30)):
    p = along(q)
    if i % 13 == 0:
        add('lime', solid((p[0], p[1], .56), (.21, .21, .58), .05), CREAM * .8); urn(p); bush(p + V(0, 0, 1.53), .36, 90, 26, .55)
    else: o = lathe('ba', [(float(np.interp(t, (0, .08, .18, .30, .42, .56, .74, .88, 1), (.078, .055, .046, .078, .098, .080, .044, .042, .078))), .16 + .76 * t) for t in np.linspace(0, 1, 13)], 11); move(o, tuple(p)); add('lime', o, CREAM * rng.uniform(.7, .85))
# ---- the house behind ------------------------------------------------------------------------------------
cy, R0 = -13.4, 13.2
def S(a, z): a, z = np.broadcast_arrays(np.asarray(a, float), np.asarray(z, float)); rr = R0 * (1 + .05 * np.exp(-np.maximum(z, 0) / .9) + .02 * np.sin(a * 9 + z * .1) - .0025 * np.maximum(z, 0)) + .16 * np.exp(-(((z - 4.7) % 4.2 - 2.1) / .16) ** 2) * (z > 2); return np.stack([rr * np.cos(a), cy + rr * np.sin(a), z], -1)
A, Z = np.meshgrid(np.linspace(-.25, math.pi + .25, 230), np.linspace(-7, 25, 190)); h = grid('hs', S(A, Z), wrap_u=False); c = verts(h); wall = srgb('c0604c')
col = mix(np.tile(wall, (len(c), 1)), wall * .45, np.clip(.35 + .5 * noise(c, .8, 2), 0, 1) * .7); col = mix(col, srgb('d99a78'), np.clip(noise(c, 3.1, 3) - .35, 0, 1) * .5); col = mix(col, srgb('3a1a24'), np.exp(-np.abs(c[:, 2]) / .6) * .6)
col = mix(col, CREAM * .75, np.exp(-(((c[:, 2] - 4.7) % 4.2 - 2.1) / .17) ** 2) * (c[:, 2] > 2) * .75); add('plaster', h, col)
q = np.random.default_rng(4)
for k, z in enumerate((2.15, 7.0, 11.2, 15.4, 19.6)):
    for a in np.linspace(.28, math.pi - .28, 9):
        if k == 0 and abs(a - math.pi / 2) < .24: continue
        p = S(a, z); window(p, (p[0], p[1] - cy, 0), .56, .92, float(q.random() < .75) * q.uniform(.6, 1), q.random())
door((0, S(math.pi / 2, .5)[1] - 1.62 + .25, 0), (0, 1, 0))
# a balcony over the door
aa = np.linspace(math.pi / 2 - .62, math.pi / 2 + .62, 40); b = S(aa, 5.35); n = b - V(0, cy, 0); n[:, 2] = 0; n /= np.linalg.norm(n, axis=1)[:, None]
sl = grid('sl', np.stack([b - n * .3, b + n * 1.35, b + n * 1.42 - V(0, 0, .08), b + n * 1.3 - V(0, 0, .2), b - n * .3 - V(0, 0, .5)], 1), caps=True); sl.data.flip_normals(); add('lime', sl, CREAM * .72)
for z, rr in ((1.0, .035), (.12, .02)): add('iron', tube('ra', list(b + n * 1.28 + V(0, 0, z)), rr, n=90, sides=7), IRON)
for i in range(40): add('iron', tube('bl', [b[i] + n[i] * 1.28 + V(0, 0, .1), b[i] + n[i] * 1.4 + V(0, 0, .45), b[i] + n[i] * 1.25 + V(0, 0, .75), b[i] + n[i] * 1.28 + V(0, 0, 1)], .014, n=8, sides=5), IRON)
def creep(a, z, n, r, depth=0, dirn=math.pi / 2):  # thin vessels climbing the wall
    pts = []
    for _ in range(n):
        p = S(a, z); nn = V(p[0], p[1] - cy, 0); nn /= np.linalg.norm(nn); pts.append(p + nn * (r * .8 + .01)); dirn += rng.normal(0, .30) + (math.pi / 2 - dirn) * .08; a += math.cos(dirn) * .02; z = max(z + math.sin(dirn) * .26, .2)
        if depth < 3 and rng.random() < .15 and len(pts) > 2: creep(a, z, int(n * .6), r * .62, depth + 1, dirn + rng.choice([-1, 1]) * .8)
    cl = next((i for i, p in enumerate(pts) if min(math.hypot(np.linalg.norm((p - w)[:2]) / .8, (p - w)[2] / 1.15) for w in windows) < 1), len(pts)); pts = pts[:cl]
    if len(pts) > 2: add('vein', tube('v', pts, [r, r * .75, r * .35], n=int(len(pts) * 1.3) + 2, sides=5), srgb('7a1420') if depth < 2 else srgb('a0302c'))
for a in (.42, .60, 1.16, 1.98, 2.5, 2.72): creep(a, .2, 40, .06)
# ---- things people use ---------------------------------------------------------------------------------------
def low(f, x, y, rot=0): 
    with placed(Matrix.Translation(Vector((x, y, -.15))) @ Matrix.Rotation(rot, 4, 'Z')): f()
for x, y, s_ in ((-11.5, 7.9, 1), (11.5, 7.9, -1), (-6.6, 1.5, -1), (6.6, 1.5, 1)): low(lambda: lamp(0, 0, s_), x, y)
for x, y, rr in ((-7.4, 8.6, math.pi + .16), (7.4, 8.6, math.pi - .16), (12.8, 3.2, math.pi / 2)): low(lambda: bench(0, 0, 0), x, y, rr)
T = V(3.4, 10.0, 0)                                                     # a brass telescope
for i in range(3): a = i * 2.094 + .5; add('wood', tube('lg', [T + V(math.cos(a) * .42, math.sin(a) * .42, 0), T + V(math.cos(a) * .2, math.sin(a) * .2, .62), T + V(0, 0, 1.12)], .028, n=10, sides=7), WOOD)
d = V(-.12, .97, .16); d /= np.linalg.norm(d); C = T + V(0, 0, 1.24); add('brass', tube('ts', [C - d * .62, C - d * .3, C - d * .29, C + d * .22, C + d * .23, C + d * .72, C + d * .80], [.045, .045, .062, .062, .082, .085, .10], n=60, sides=22), BRASS)
add('brass', lathe('tk', [(.001, 0), (.05, .0), (.06, .06), (.03, .12), (.001, .13)], 14), BRASS); parts['brass'][-1].data.transform(Matrix.Translation(Vector(T + V(0, 0, 1.08))))
# a tea cart under a striped awning
K = V(-12.2, 3.2, 0); add('wood', solid(tuple(K + V(0, 0, .78)), (1.25, .55, .42), .04), srgb('6d2f2c')); add('wood', solid(tuple(K + V(0, 0, 1.23)), (1.38, .66, .035), .02), srgb('8a5c3c'))
for i in range(5): add('wood', solid(tuple(K + V(-.98 + i * .49, .57, .78)), (.19, .02, .30), .012), srgb('85403a'))
for sx in (-.85, .85):
    for sy in (-.6, .6): add('wood', tube('wh', [K + V(sx + .34 * math.cos(t), sy, .34 + .34 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 14)], .035, n=30, sides=6, up=(0, 1, 0)), WOOD * .8); [add('wood', tube('sp', [K + V(sx - .32 * math.cos(t), sy, .34 - .32 * math.sin(t)), K + V(sx, sy, .34), K + V(sx + .32 * math.cos(t), sy, .34 + .32 * math.sin(t))], .015, n=6, sides=5), WOOD) for t in (0, 1.05, 2.1)]
for sx in (-1.25, 1.25): add('iron', tube('po', [K + V(sx, -.5, 1.2), K + V(sx, -.5, 2.65)], .025, n=6, sides=7), IRON)
u = np.linspace(-1.55, 1.55, 90); P = np.array([[K + V(x * (1 + .05 * t), -.75 + 1.75 * t, 2.72 - .5 * t - .04 * abs(math.sin(x * 5)) * t - (.15 + .05 * abs(math.sin(x * 5.06))) * (t > .97)) for x in u] for t in np.r_[np.linspace(0, .96, 12), .98, 1.0]])
aw = grid('aw', P, wrap_u=False); m = aw.modifiers.new('t', 'SOLIDIFY'); m.thickness = .015; apply(aw); v = verts(aw); add('cloth', aw, mix(np.tile(srgb('e2cba2'), (len(v), 1)), srgb('9a2a2a'), (np.sin((v[:, 0] - K[0]) * 10.1) > 0).astype(float)))
for i in range(9): o = lathe('cu', [(.001, 0), (.045, 0), (.06, .09), (.05, .09), (.001, .02)], 14); move(o, tuple(K + V(-1.1 + i * .16, .35 + .08 * (i % 2), 1.265))); add('lime', o, CREAM * .9)
o = lathe('ket', [(.001, 0), (.17, 0), (.21, .1), (.18, .24), (.07, .31), (.05, .36), (.001, .38)], 26); move(o, tuple(K + V(.7, .05, 1.265))); add('brass', o, BRASS); add('brass', tube('spt', [K + V(.88, .05, 1.36), K + V(1.02, .05, 1.45), K + V(1.08, .05, 1.58)], [.035, .025, .02], n=12, sides=8), BRASS)
o = lathe('gl', [(.0005, -.17), (.09, -.12), (.11, 0), (.08, .1), (.02, .13)], 18); move(o, tuple(K + V(0, .35, 2.2))); add('glow', o, V(1, .60, .28)); add('iron', tube('w', [K + V(0, .35, 2.33), K + V(0, .35, 2.52)], .008, n=4, sides=5), IRON); shine(K + V(0, .5, 1.9), 26, (1, .6, .3), .12)
for x, y, h_ in ((-15.0, 1.4, 1.7), (15.0, 1.2, 1.9), (3.6, .9, 1.3), (-3.6, .9, 1.3), (9.6, .4, 1.4)):  # pots of the vessel's own fuzz
    o = lathe('pt', [(.001, 0), (.30, 0), (.36, .1), (.42, .45), (.46, .52), (.40, .55), (.001, .46)], 26); move(o, (x, y, 0)); add('paint', o, srgb('6e2a2c'))
    bush(V(x, y, .52), .34 + .10 * h_, 170, 34, .95)
for a, b_, s_, n_ in (((-9.5, -2.6, 6.6), (-11.5, 7.9, 3.75), 1.0, 14), ((9.5, -2.6, 6.6), (11.5, 7.9, 3.75), 1.0, 14), ((-9.5, -2.6, 6.9), (0, .9, 7.2), .8, 11), ((9.5, -2.6, 6.9), (0, .9, 7.2), .8, 11)): string(a, b_, s_, n_, 'lamp')
add('plant', mesh('plant', PV, PF), np.array(PC)); fuzz(); objs = finish()
for o in objs:
    if 'uvw' not in o.data.attributes: o.data.attributes.new('uvw', 'FLOAT2', 'POINT')
def rig(layer):
    from mathutils import Vector
    sc = bpy.context.scene; bg = sc.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (.30, .115, .13, 1); bg.inputs[1].default_value = 0 if layer == 'heart' else .55
    def light(kind, loc, e, col, size, to=None):
        l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col
        if kind == 'SUN': l.angle = size
        elif kind == 'AREA': l.size = size
        else: l.shadow_soft_size = size
        o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o)
        if to is not None: o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if layer != 'town': light('SUN', (0, 100, 17), 2.6, (1, .47, .24), .16, (0, 0, 0))        # the heart, two and a half kilometres off
    if layer != 'heart':
        for p, e, col, size in lamps: light('POINT', p, e * 2.0, col, size)
VIEWS = dict(main=((2.2, -.6, 2.6), (-1, 14, .9), 22), house=((5.5, 11.0, 1.9), (-2.5, -2, 3.4), 20), cart=((-7.6, 6.8, 1.6), (-12.6, 2.6, 1.3), 28), top=((14, 24, 14), (0, 4, 0), 26))
