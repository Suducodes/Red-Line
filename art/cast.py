"""What the townspeople wear over the two shared bodies (guardian.py, courier.py). Same space as those: z up, facing -y.
Object names say who_bone_material; everybody stands 3 m from the next, src/cast.ts moves them back.
Chief = dendritic cell: the real ones reach out with many branching arms, and their job is to brief T cells."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import srgb, mix, noise
from sculpt import *
rng = np.random.default_rng(5); objs, TALL = [], .3
WHO = ['chief', 'baker', 'sorter', 'foreman', 'weaver']; now = ['chief']
def add(bone, mat, ob, col):
    paint(ob, np.clip(col, 0, 1)); ob.data.transform(Matrix.Translation(Vector((WHO.index(now[0]) * 3., 0, 0)))); ob.name = f'{now[0]}_{bone}_{mat}_{len(objs)}'
    ob.data.materials.append(bpy.data.materials.get(mat) or bpy.data.materials.new(mat)); objs.append(ob); return ob
def folds(P, a, t, n=11, k=.05): return 1 + k * t * np.sin(a * n + 1.2 * np.sin(a * 3)) + .5 * k * t * np.sin(a * 23 + 2)
def skirt(z1, z0, r1, r0, col, trim=None, bone='hips', open_=0., n=120, c=(0, .012), mat='satin'):
    a = np.arange(n) / n * 2 * math.pi; P = []
    for t in np.r_[np.linspace(0, 1, 34), 1., .985]:
        w = [r1[i] + (r0[i] - r1[i]) * t ** .8 for i in (0, 1)]; f = folds(None, a, t); inn = .012 if len(P) == 35 else 0; P.append(np.stack([c[0] + (w[0] * f - inn) * np.cos(a), c[1] + (w[1] * f - inn) * np.sin(a), z1 + (z0 - z1) * t + .006 * np.sin(a * 5) * t], -1))
    P = np.array(P)[::-1]; o = grid('sk', P); z = verts(o)[:, 2]; k = np.tile(np.sin(a * 11 + 1.2 * np.sin(a * 3)), 36); cc = mix(np.tile(col, (len(z), 1)), col * .5, np.clip(-k, 0, 1) * .55 * np.clip((z1 - z) / .4, 0, 1))
    if trim is not None: cc = np.where((np.abs(z - z0 - .035) < .022)[:, None], trim, cc)
    return add(bone, mat, o, cc)
def sash(z, r, col, h=.05, bone='hips', knot=True):
    for i in range(4): zz = z - h + i * h * .62; add(bone, 'cloth', tube('sa', [(math.cos(t) * r[0] * (1 + .012 * i % 2), .012 + math.sin(t) * r[1], zz + .012 * math.sin(t * 2 + i)) for t in np.linspace(0, 2 * math.pi, 25)], .026, n=90, sides=9, flat=1.5, up=(0, 0, 1)), col * (.85 + .1 * i))
    if knot: [add(bone, 'cloth', tube('kn', [(-.09, -r[1] - .01, z), (-.10 - .03 * k, -r[1] - .035, z - .12), (-.09 - .05 * k, -r[1] - .05, z - .30)], [.018, .035, .042], n=20, sides=9, flat=.35), col) for k in (0, 1)]
def shawl(col, z=1.115, r=(.155, .115), w=.036, turns=2):
    for i in range(turns): add('chest', 'knit', tube('sh', [(math.cos(t) * r[0] * (1 - .13 * i), .02 + math.sin(t) * r[1] * (1 - .1 * i), z + .036 * i + .022 * math.sin(t + 1 + i)) for t in np.linspace(0, 2 * math.pi, 25)], w, n=110, sides=12, flat=.9, up=(0, 0, 1), shape=lambda a, t: 1 + .10 * np.sin(a * 4 + t * 40)), col * (1 - .12 * i))
def turban(c, r, col, band, n=6):
    for i in range(n):
        k = i / (n - 1); tilt = .38 * math.sin(i * 2.1); q = r * (1.02 - .55 * k ** 2.2); add('head', 'cloth', tube('tb', [(c[0] + math.cos(t) * q, c[1] + math.sin(t) * q * 1.08, c[2] + .135 * k + tilt * .10 * math.cos(t + i)) for t in np.linspace(0, 2 * math.pi, 25)], .046, n=90, sides=12, flat=.9, up=(0, 0, 1), shape=lambda a, t: 1 + .08 * np.sin(a * 5 + t * 30)), (band if i == 2 else col) * (.86 + .06 * (i % 3)))
    add('head', 'cloth', clay('tp', lambda p: ell(p, (c[0], c[1], c[2] + .09), (r * .80, r * .86, .125)), (c[0] - .2, c[1] - .2, c[2] - .06), (c[0] + .2, c[1] + .2, c[2] + .25), .012), col * .9)
def apron(col, z=(1.04, .42), y=-.150):
    x, t = np.meshgrid(np.linspace(-1, 1, 23), np.linspace(0, 1, 30)); w = .13 + .10 * ramp(t, .1, .55); P = np.stack([x * w, y - .13 * ramp(t, .15, 1) + .10 * x * x * (1 - .3 * t) - .012 * np.sin(x * 9) * t, z[0] + (z[1] - z[0]) * t], -1); o = grid('ap', P, wrap_u=False); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .008; apply(o); v = verts(o); add('hips', 'cotton', o, col[None] * (.92 + .10 * noise(v, 9, 3))[:, None])

HX, HY, HZ = 0, .015, 1.43      # the crown of the tall body
now[0] = 'chief'; ROBE, GOLD, IVORY = srgb('6e2742'), srgb('d9a24a'), srgb('efd9c2')
skirt(1.02, .045, (.200, .160), (.345, .300), ROBE, GOLD); sash(1.0, (.206, .166), GOLD); shawl(IVORY, 1.115, (.170, .128), .042)
for s in (-1, 1):  # an open over-robe falling from the shoulders
    u, t = np.meshgrid(np.linspace(0, 1, 20), np.linspace(0, 1, 34)); a = (.62 + 2.35 * u) * s; w = np.interp(t, [0, .12, .5, 1], [.165, .235, .255, .385]); d = np.interp(t, [0, .12, .5, 1], [.105, .150, .195, .345]); f = 1 + .05 * t * np.sin(u * 26)
    P = np.stack([np.sin(a) * w * f, .02 - np.cos(a) * d * f, 1.155 - 1.09 * t], -1); o = grid('rb', P if s > 0 else P[:, ::-1], wrap_u=False); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .010; apply(o); v = verts(o); add('hips', 'satin', o, np.where((np.abs(v[:, 0]) < .17 + .06 * (1.1 - v[:, 2])) [:, None] & (v[:, 1] < -.06)[:, None], GOLD, srgb('9c3148') * (.9 + .12 * noise(v, 5, 2))[:, None]))
def branch(p, d, L, r, depth):
    pts = [p]; q = p.copy(); e = d.copy()
    for i in range(5): e = e + rng.normal(0, .16, 3) + V(0, 0, .10); e /= np.linalg.norm(e); q = q + e * L / 5; pts.append(q.copy())
    add('head', 'fleece', tube('br', pts, [r, r * .8, r * .62, r * .45, r * .22], n=26, sides=9, shape=lambda a, s: 1 + .10 * np.sin(s * 34)), mix(np.tile(srgb('e9c9c0'), (26 * 9, 1)), srgb('b0506a'), np.repeat(np.linspace(0, 1, 26), 9) ** 1.6 * .85))
    if depth: [branch(pts[k], e * .5 + rng.normal(0, .55, 3) + V(0, 0, .25), L * .55, r * .58, depth - 1) for k in (2, 3, 4)]
for i in range(11): t = i * 2.4; R_ = .10 + .055 * (i % 3) / 2; d = V(math.cos(t) * .9, math.sin(t) * .9 + .12, 1.0 - .28 * (i % 3)); branch(V(HX + math.cos(t) * R_, HY + math.sin(t) * R_, HZ + .055 - .02 * (i % 3)), d / np.linalg.norm(d), .235, .023, 1)
add('head', 'knit', tube('bd', [(math.cos(t) * .163, HY + .01 + math.sin(t) * .175, HZ + .005 + .03 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 25)], .026, n=90, sides=10, up=(0, 0, 1)), GOLD)
add('head', 'cloth', clay('cp', lambda p: ell(p, (0, HY + .01, HZ + .02), (.160, .172, .115)), (-.2, -.2, HZ - .03), (.2, .22, HZ + .17), .011), ROBE)
for i in range(44):  # a long pale beard, in locks
    a = rng.uniform(-1.05, 1.05); k = 1 - abs(a) / 1.6; b = V(math.sin(a) * .098, -.128 * math.cos(a) + .012, 1.215 + .045 * abs(a)); L = .26 * k * rng.uniform(.75, 1.1); add('head', 'hair', tube('bl', [b + V(0, .012, .02), b + V(math.sin(a) * .012, -.030, -L * .3), b + V(-math.sin(a) * .018, -.040, -L * .72), b + V(-math.sin(a) * .05 + rng.normal(0, .008), -.030, -L)], [.012, .021, .016, .002], n=18, sides=8, flat=.7, shape=lambda q, t: 1 + .14 * np.sin(q * 5 + t * 8)), IVORY * rng.uniform(.72, 1.0))
for s in (-1, 1): add('head', 'hair', tube('mu', [(s * .006, -.160, 1.262), (s * .040, -.162, 1.255), (s * .085, -.140, 1.225), (s * .105, -.120, 1.19)], [.010, .016, .012, .002], n=26, sides=9, flat=.8), IVORY * .95); add('head', 'hair', tube('eb', [(s * .022, -.150, 1.362), (s * .058, -.156, 1.376), (s * .098, -.128, 1.366), (s * .125, -.118, 1.340)], [.006, .013, .010, .001], n=20, sides=8), IVORY)

now[0] = 'baker'; FLOUR = srgb('f1e2cc'); skirt(1.02, .30, (.205, .165), (.285, .245), srgb('b8583a'), srgb('e8b45c')); apron(FLOUR); sash(1.0, (.208, .168), srgb('8e2a24'))
a = np.arange(60) / 60 * 2 * math.pi; P = np.array([[(math.cos(t) * r * (1 + k * abs(math.sin(t * 6))), HY + .008 + math.sin(t) * r * 1.06 * (1 + k * abs(math.sin(t * 6))), z) for t in a] for r, z, k in ((.160, HZ - .035, 0), (.164, HZ + .03, 0), (.160, HZ + .055, .02), (.205, HZ + .10, .06), (.225, HZ + .155, .07), (.200, HZ + .205, .06), (.110, HZ + .232, .03), (.002, HZ + .238, 0))]); o = grid('hat', P); add('head', 'cotton', o, FLOUR * .97)
shawl(srgb('d98a3c'), 1.12, (.150, .112), .030)

now[0] = 'sorter'; skirt(1.02, .10, (.200, .160), (.290, .250), srgb('a5566e'), srgb('efd0a0')); turban((0, .012, HZ - .012), .150, srgb('e9b85a'), srgb('9a2a3a')); sash(1.0, (.206, .166), srgb('efd9b8')); add('chest', 'leather', tube('st', [(.15, -.02, 1.13), (.06, -.150, 1.0), (-.10, -.170, .86), (-.215, -.06, .74), (-.19, .12, .85), (-.02, .165, 1.02), (.12, .10, 1.13), (.15, -.02, 1.13)], .016, n=90, sides=8, flat=.4), srgb('5a3020')); add('hips', 'leather', clay('bg', lambda p: box(p, (-.262, -.01, .69), (.055, .125, .10), .03), (-.34, -.16, .57), (-.18, .14, .82), .008), srgb('7a4428')); [add('hips', 'cotton', rbox((-.262, -.07 + i * .055, .795), (.045, .018, .05), .006), [IVORY, GOLD, srgb('d98a70')][i]) for i in range(3)]

now[0] = 'foreman'; skirt(1.02, .42, (.205, .165), (.262, .222), srgb('8a4a30'), srgb('d9a24a')); sash(1.0, (.210, .170), srgb('b02a34'), .07); [add('head', 'cloth', tube('hb', [(math.cos(t) * .163, HY + .008 + math.sin(t) * .176, HZ - .035 + .02 * i + .016 * math.sin(t + 1)) for t in np.linspace(0, 2 * math.pi, 25)], .021, n=90, sides=9, up=(0, 0, 1)), srgb('c8323a')) for i in (0, 1)]; [add('head', 'cloth', tube('hk', [(.02 * k, .19, HZ - .02), (.05 * k, .235, HZ - .09), (.045 * k, .245, HZ - .19)], [.012, .024, .028], n=18, sides=8, flat=.35), srgb('c8323a')) for k in (-1, 1)]
co = lambda t: (.13 * math.cos(t) - .02 * math.sin(t), -.02 + .19 * math.sin(t), 1.04 + .17 * math.cos(t))
for i in range(4): add('chest', 'knit', tube('co', [tuple(V(*co(t)) + V(.028 * (i % 2), 0, .030 * (i // 2))) for t in np.linspace(0, 2 * math.pi, 25)], .017, n=120, sides=9, shape=lambda a, t: 1 + .14 * np.sin(a * 2 + t * 260)), srgb('dcae78') * (.85 + .06 * i))

now[0] = 'weaver'; CZ = 1.115   # the small body: a headscarf over grey hair, spectacles, a shawl
def scarf(p):
    head = join(ell(p, (0, .022, CZ + .040), (.205, .205, .205)), ell(p, (0, .060, CZ - .13), (.150, .125, .10)), .10); face = ell(p, (0, -.175, CZ - .020), (.138, .155, .150)); shell = np.maximum(head, -(head + .014)); return cut(shell, face, .012)
sc = clay('hs', scarf, (-.24, -.22, CZ - .26), (.24, .26, CZ + .27), .0075); v = verts(sc); add('head', 'cloth', sc, np.where(((np.sin(v[:, 0] * 95) * np.sin(v[:, 2] * 95) * np.sin(v[:, 1] * 95)) > .28)[:, None], srgb('f0d6a4'), srgb('c8503c') * (.9 + .1 * noise(v, 8, 1))[:, None]))
sh = skirt(.99, .60, (.125, .110), (.285, .260), srgb('e0a45a'), srgb('8e2a34'), 'chest', c=(0, .005), mat='knit')
for s in (-1, 1): add('head', 'brass', tube('gl', [(s * .066 + math.cos(t) * .046, -.196 + abs(math.cos(t) * .046 + s * .066 ) * .16, CZ - .020 + math.sin(t) * .042) for t in np.linspace(0, 2 * math.pi, 21)], .0042, n=60, sides=8), GOLD)
add('head', 'brass', tube('gb', [(-.022, -.196, CZ - .012), (0, -.202, CZ - .004), (.022, -.196, CZ - .012)], .0036, n=12, sides=6), GOLD)
