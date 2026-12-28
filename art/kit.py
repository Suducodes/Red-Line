"""Shared building blocks for places: colours, windows, lamps, benches, the track, a platform."""
from sculpt import *
rng = np.random.default_rng(11)
def srgb(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
mix = lambda a, b, t: a * (1 - np.asarray(t)[:, None]) + b * np.asarray(t)[:, None]
WALLS = [srgb(h) for h in ('9c4a44', '8a3f4a', 'a85c4a', '7a3a48', 'b06a55', '6e3440')]
CREAM, BRASS, WOOD, IRON = srgb('d9bf9a'), srgb('b98a42'), srgb('5e3626'), srgb('3a2530')
parts, windows, lamps, blades = {}, [], [], []
_place = [None]
class placed:
    """Everything added inside `with placed(M)` is modelled at the origin and set down by the matrix M."""
    def __init__(s, M): s.M = M
    def __enter__(s): s.old, _place[0] = _place[0], s.M
    def __exit__(s, *a): _place[0] = s.old
def shine(p, *rest): lamps.append((np.array(_place[0] @ Vector(p)) if _place[0] else p, *rest))
def add(mat, ob, col, a=1.0):
    if _place[0]: ob.data.transform(_place[0])
    n = len(ob.data.vertices); c = np.ones((n, 4)); c[:, :3] = col; c[:, 3] = a
    at = ob.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', c.ravel().astype(np.float32))
    parts.setdefault(mat, []).append(ob); bpy.context.collection.objects.unlink(ob); return ob
def noise(p, f, seed=0):
    """Cheap smooth noise from a few turned waves, -1..1."""
    r = np.random.default_rng(seed); o = 0
    for i in range(5):
        d = r.normal(size=3); d /= np.linalg.norm(d); o = o + np.sin(p @ d * f * (1 + .5 * i) + r.uniform(0, 7) + 1.3 * np.sin(p @ np.roll(d, 1) * f * .7 + i))
    return o / 3.2
def solid(c, h, r=.02, step=None):  # rounded box as a light mesh
    return rbox(c, h, r)
def basis(N, up=(0, 0, 1)):
    N = V(*N) / np.linalg.norm(N); R = np.cross(V(*up), N); R /= np.linalg.norm(R); U = np.cross(N, R); return R, U, N
def put(ob, P, R, U, N):
    ob.data.transform(Matrix.Translation(Vector(P)) @ Matrix((tuple(R), tuple(U), tuple(N))).transposed().to_4x4()); return ob

def window(P, N, w, h, lit, style):
    R, U, N = basis(N)
    P = V(*P) + N * .03
    windows.append(P)
    sup = lambda t, k: (np.sign(math.cos(t)) * abs(math.cos(t)) ** .72 * w * k, np.sign(math.sin(t)) * abs(math.sin(t)) ** (.62 if math.sin(t) < 0 else .9) * h * k)
    ring = [(*sup(t, 1), .05) for t in np.linspace(0, 2 * math.pi, 22)]
    f = tube('f', ring, .085, n=44, sides=10, flat=.9, up=(0, 0, 1)); put(f, P, R, U, N); add('stone', f, CREAM * rng.uniform(.7, .95))
    f = tube('f', [(x * .90, y * .90, .015) for x, y, _ in ring], .035, n=40, sides=8, up=(0, 0, 1)); put(f, P, R, U, N); add('wood', f, WOOD)
    n = 28; a = np.linspace(0, 2 * math.pi, n, endpoint=False)
    pv = [(0, 0, 0)] + [(*sup(t, .92), 0) for t in a]
    gl = mesh('gl', pv, [(0, i + 1, (i + 1) % n + 1) for i in range(n)])
    uv = np.array([(x / w * .5 + .5, y / h * .5 + .5) for x, y, _ in pv]); put(gl, P + N * .012, R, U, N)
    ob = add('window', gl, V(lit, rng.random(), style), 1)
    at = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', uv.ravel().astype(np.float32))
    for b in ([(0, -h * .86, .03), (0, h * .86, .03)], [(-w * .88, h * .18, .03), (w * .88, h * .18, .03)]):
        m = tube('m', [b[0], tuple((np.array(b[0]) + b[1]) / 2), b[1]], .020, n=4, sides=6); put(m, P, R, U, N); add('wood', m, WOOD)
    s = solid((0, -h - .12, .12), (w * 1.22, .05, .16), .03); put(s, P, R, U, N); add('stone', s, CREAM * .8)
    if style > .5:  # window box, with fuzz spilling over
        s = solid((0, -h + .02, .20), (w * .95, .09, .09), .02); put(s, P, R, U, N); add('wood', s, srgb('6a3a2c'))
        for _ in range(26): blades.append((P + R * rng.uniform(-w, w) * .9 + U * (-h + .09) + N * rng.uniform(.13, .27), rng.uniform(.16, .34), 1))
    if .2 < style < .75:  # shutters
        for sd in (-1, 1):
            for q in range(9):
                s = solid((sd * w * 1.52, -h * .82 + q * h * 1.62 / 8, .05), (w * .40, h * .075, .018), .008); put(s, P, R, U, N); add('wood', s, srgb('54404a') if style < .4 else srgb('7a4434'))
            for e in (-1, 1): s = solid((sd * w * 1.52 + e * w * .42, 0, .05), (.022, h * .95, .032), .01); put(s, P, R, U, N); add('wood', s, WOOD * .8)

def lamp(x, y, s, on=1.0):
    B = V(x, y, .15)
    st = tube('st', [B, B + V(0, 0, 1.2), B + V(s * .05, 0, 2.6), B + V(s * .35, 0, 3.55), B + V(s * .95, 0, 3.72), B + V(s * 1.22, 0, 3.38)], [.10, .055, .045, .040, .032, .022], n=60, sides=14, shape=lambda a, t: 1 + .5 * np.exp(-(t / .05) ** 2) + .35 * np.exp(-((t - .28) / .014) ** 2) + .06 * np.sin(a * 5)); add('iron', st, IRON)
    lf = tube('lf', [B + V(s * .30, 0, 3.45), B + V(s * .15, 0, 3.75), B + V(-s * .12, 0, 3.80), B + V(-s * .22, 0, 3.6)], [.03, .024, .018, .03], n=24, sides=8); add('iron', lf, IRON)
    T = B + V(s * 1.22, 0, 3.38)
    cap_ = lathe('cp', [(.17, -.13), (.18, -.10), (.14, -.03), (.06, .03), (.02, .06), (.0005, .07)], 26, lambda P, a: P * (1 + .05 * np.cos(a * 6))[None, :, None] ** V(1, 1, 0)); move(cap_, T); add('brass', cap_, BRASS)
    gl = lathe('gl', [(.0005, -.47), (.05, -.45), (.12, -.37), (.145, -.26), (.13, -.16), (.11, -.12)], 26); move(gl, T); add('glow', gl, V(1, .60, .28), on)
    for t in np.linspace(0, 2 * math.pi, 7)[:6]: add('brass', tube('cg', [T + V(math.cos(t) * r_, math.sin(t) * r_, z_) for r_, z_ in ((.15, -.12), (.158, -.26), (.13, -.38), (.03, -.485))], .007, n=14, sides=6), BRASS)
    shine(T + V(0, 0, -.62), 55 * on, (1, .58, .27), .14)

def bench(x, y, rot):
    M = Matrix.Translation(Vector((x, y, .15))) @ Matrix.Rotation(rot, 4, 'Z')
    obs = []
    for i in range(4): obs.append(('wood', solid((0, -.16 + i * .115, .45 + .01 * abs(i - 1.5)), (.85, .047, .02), .012), srgb('8a4f34')))
    for i in range(3): obs.append(('wood', solid((0, .30 + i * .025, .60 + i * .125), (.85, .018, .047), .012), srgb('8a4f34')))
    for e in (-.72, .72): obs.append(('iron', tube('bl', [(e, -.24, 0), (e, -.19, .25), (e, -.20, .42), (e, .16, .41), (e, .27, .55), (e, .37, .92)], .026, n=30, sides=8), IRON)); obs.append(('iron', tube('bl', [(e, .30, 0), (e, .22, .2), (e, .14, .41)], .026, n=12, sides=8), IRON))
    for m, o, c in obs: o.data.transform(M); add(m, o, c)

def string(a, b, sag, n, kind):
    a, b = V(*a), V(*b); pts = [a + (b - a) * t - V(0, 0, sag * 4 * t * (1 - t)) for t in np.linspace(0, 1, 14)]; add('iron', tube('w', pts, .010, n=50, sides=5), IRON * .5)
    c = spline(pts, n + 2)[1:-1]
    for i, p in enumerate(c):
        if kind == 'lamp':
            o = lathe('b', [(.0005, -.15), (.035, -.135), (.052, -.09), (.045, -.045), (.02, -.02)], 12); move(o, p); add('glow', o, V(1, .55, .22) if i % 3 else V(1, .30, .16), .55)
            o = lathe('b', [(.024, -.03), (.024, .005), (.0005, .01)], 8); move(o, p); add('iron', o, IRON)
        elif i % 1 == 0:  # small coats drying
            ry = rng.uniform(-.25, .25); u = np.linspace(0, 2 * math.pi, 28, endpoint=False); L = rng.uniform(.48, .62)
            P = np.array([[(math.cos(q) * (.13 + .10 * t + .02 * math.sin(q * 5 + i) * t), math.sin(q) * (.045 + .05 * t), -L * t - .02) for q in u] for t in np.linspace(0, 1, 12)])
            o = grid('ct', P[::-1]); col = [srgb('8e1a1f'), srgb('d9c4a0'), srgb('6a1a22'), srgb('a8582e')][i % 4]; M = Matrix.Translation(Vector(p)) @ Matrix.Rotation(math.atan2(b[1] - a[1], b[0] - a[0]) + ry, 4, 'Z'); o.data.transform(M); add('cloth', o, col)
            for s in (-1, 1):
                o = tube('sl', [(s * .11, 0, -.05), (s * .21, 0, -.17), (s * .24, .01, -.34)], [.05, .05, .042], n=14, sides=12); o.data.transform(M); add('cloth', o, col * .9)

def door(foot, N, out=1.62):
    """The station's front door: lit arch, valve-leaflet canopy, the line's mark."""
    N = V(*N) / np.linalg.norm(N); R, U, N = basis(N); O = V(*foot) + N * out
    def at(ob, m, c, a=1.): put(ob, O, R, U, N); return add(m, ob, c, a)
    arch = [(.78 * math.cos(t) * (1 if t > 0 else 1), 1.55 + .85 * math.sin(t)) for t in np.linspace(0, math.pi, 13)]; pts = [(.80, 0), (.80, .8)] + arch + [(-.80, .8), (-.80, 0)]
    for r_, o, k, m, c in ((.17, .02, 1.12, 'stone', CREAM * .9), (.08, .14, 1.03, 'brass', BRASS), (.05, .05, .95, 'wood', WOOD)): at(tube('ar', [(x * k, y * (1 + (k - 1) * .5), o) for x, y in pts], r_, n=90, sides=12), m, c)
    pv = [(0, 1.0, 0)] + [(x * .95, y, 0) for x, y in pts]; gl = mesh('g', pv, [(0, i, i + 1) for i in range(1, len(pv) - 1)] + [(0, len(pv) - 1, 1)])
    uv = np.array([(x / 1.6 + .5, y / 2.4) for x, y, _ in pv]); ob = at(gl, 'window', V(1, .81, .97)); q = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); q.data.foreach_set('vector', uv.ravel().astype(np.float32))
    # canopy: two valve leaflets, held by tension cords as in the heart
    for s in (-1, 1):
        P = np.array([[(s * (1.75 * a) , 2.72 + .55 * a ** 2 - .42 * b ** 1.6 + .10 * math.sin(a * 3), .1 + 1.75 * b * (1 - .42 * a ** 2.2)) for a in np.linspace(0, 1, 26)] for b in np.linspace(0, 1, 18)])
        o = grid('lf', P if s < 0 else P[:, ::-1], wrap_u=False); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .05; apply(o); o.data.shade_smooth(); at(o, 'leaflet', srgb('d98a70'))
        at(tube('ed', [tuple(q) for q in P[-1][::2]], .035, n=40, sides=8), 'brass', BRASS)
        for i in (6, 13, 20): e = P[-1][i]; at(tube('cd', [tuple(e), tuple(e * .55 + V(s * .35, 4.35, .05) * .45 - V(0, .1, 0)), (s * .35, 4.35, .05)], .014, n=14, sides=6), 'stone', CREAM)
    # the line's mark
    C = (0, 3.72, .95)
    drop = [(.40 * math.sin(t) * math.sin(t / 2) ** 1.3 * 1.25, 3.72 + .50 * math.cos(t), .95) for t in np.linspace(.02, 2 * math.pi - .02, 34)]
    at(tube('ro', drop, .075, n=110, sides=14, flat=.6, up=(0, 0, 1)), 'sign', srgb('d62a22'))
    ce = lathe('ce', [(.0005, .055), (.06, .062), (.115, .070), (.150, .045), (.160, 0), (.150, -.045), (.0005, -.06)][::-1], 48); move(ce, (0, 3.56, .95)); at(ce, 'sign', srgb('f2dfb8')); at(tube('sp', [(0, 3.2, .95), (0, 3.0, .6), (0, 2.8, .1)], .035, n=12, sides=8), 'iron', IRON)
    shine(O + U * 2.3 + N * .9, 60, (1, .66, .36), .4); shine(O + U * 3.7 + N * 1.5, 14, (1, .30, .20), .4)

def deck(tk, ribs=1):
    """The line itself: a trough on ribs with two brass rails. tk: points along it, about a metre apart."""
    prof = [(-1.5, .05), (-1.62, .30), (-1.40, .36), (-1.36, .12), (1.36, .12), (1.40, .36), (1.62, .30), (1.5, .05), (.95, -.55), (.35, -.85), (-.35, -.85), (-.95, -.55)]
    t, N_, B_ = frames(tk); dk = np.array([[p + b * -x + V(0, 0, z) for x, z in prof] for p, b in zip(tk, B_)])
    d = grid('deck', dk[:, ::-1]); c = verts(d); add('stone', d, (CREAM * .55)[None] * (1 + .2 * noise(c, 1.3, 9))[:, None])
    for i in range(2, len(tk) - 2, ribs):
        p, b = tk[i], B_[i]; add('stone', tube('rib', [p + b * x * 1.04 + V(0, 0, z * 1.06) for x, z in ((-1.52, .1), (-.98, -.55), (-.36, -.88), (.36, -.88), (.98, -.55), (1.52, .1))], .07, n=26, sides=8), CREAM * .7)
    for e in (-.72, .72): add('brass', tube('rl', [p + b * e + V(0, 0, .20) for p, b in zip(tk[::3], B_[::3])], .045, n=len(tk) * 2, sides=6), BRASS * .7)

def station():
    """A platform, modelled with the track along x at y = -1.55 and the open side at y = 3.3. z = 0 is where you stand."""
    x0, x1, w = -7.0, 6.2, 3.3
    nx, ny = 88, 22; X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(0, w, ny)); g = grid('pv', np.stack([X, Y, 0 * X], -1), wrap_u=False); add('pave', g, CREAM * .8)
    side = [(0, 0), (-.07, -.04), (-.07, -.13), (.0, -.20), (.10, -.42), (w - .2, -.42), (w + .04, -.22), (w + .09, -.05), (w, 0)]
    s = grid('sl', np.array([[(x, y, z) for y, z in side] for x in np.linspace(x0, x1, 50)]), wrap_u=False); s.data.flip_normals(); add('stone', s, CREAM * .62)
    for x, k in ((x0, 1), (x1, -1)): e = mesh('en', [(x, y, z) for y, z in side], [tuple(range(len(side)))[::k]]); add('stone', e, CREAM * .55)
    add('brass', tube('eg', [(x, .22, .004) for x in np.linspace(x0 + .1, x1 - .1, 8)], .028, n=60, sides=6, flat=.35), BRASS)
    for x in np.linspace(x0 + .7, x1 - .7, 7): add('stone', tube('br', [(x, w - .1, -.35), (x, 1.9, -.62), (x, .6, -1.0), (x, -.25, -1.35)], [.10, .12, .14, .16], n=22, sides=10), CREAM * .6)
    # railing with turned posts
    run = [(x0 + .12, .5), (x0 + .12, w - .3), (x0 + .4, w - .08), (x1 - .4, w - .08), (x1 - .12, w - .3), (x1 - .12, .5)]
    for z, r in ((1.04, .036), (.90, .014), (.10, .016)): add('iron', tube('rl', [(x, y, z) for x, y in (run[0], (run[0][0], 1.6), *run[1:3], (-3.5, run[2][1]), (0, run[2][1]), (3, run[2][1]), *run[3:5], (run[5][0], 1.6), run[5])], r, n=150, sides=8), IRON)
    for x in np.arange(x0 + .4, x1 - .3, .21):
        y = w - .08; b = tube('ba', [(x, y, .1), (x + .02, y + .05, .35), (x - .02, y - .02, .62), (x, y, .9)], .011, n=9, sides=5); add('iron', b, IRON)
    for y in np.arange(.5, w - .3, .21):
        for x in (x0 + .12, x1 - .12): add('iron', tube('ba', [(x, y, .1), (x + .05, y + .02, .35), (x - .02, y - .02, .62), (x, y, .9)], .011, n=9, sides=5), IRON)
    for x, y in (run[0], run[5], *[(q, w - .08) for q in np.linspace(x0 + .4, x1 - .4, 7)]):
        p = lathe('po', [(.0005, 0), (.060, 0), (.060, .05), (.028, .10), (.022, .35), (.040, .48), (.022, .60), (.020, 1.0), (.050, 1.06), (.042, 1.13), (.0005, 1.16)], 12); move(p, (x, y, 0)); add('iron', p, IRON)
    # the head of the stairs: a small round house
    hx, hy = 4.55, 2.0
    k = tube('hut', [(hx, hy, z) for z in (-.02, .8, 1.6, 2.4, 2.9)], [1.12, 1.0, .97, 1.0, 1.10], n=56, sides=60, shape=lambda a, s: 1 + .035 * np.cos(a * 9) + .03 * np.exp(-(((s * 5) % 1 - .5) / .1) ** 2)); c = verts(k)
    N = V(-.86, -.5, 0) / math.hypot(.86, .5); d = c - V(hx, hy, 0); f = d @ N; wd = np.abs(d @ V(N[1], -N[0], 0)); hit = (f > .86) & (wd < .95) & (c[:, 2] < 2.6); c[hit] -= N * (f[hit] - .86)[:, None]; k.data.vertices.foreach_set('co', c.ravel().astype(np.float32)); k.data.update()
    add('wall', k, mix(np.tile(srgb('a4584c'), (len(c), 1)), srgb('4a222c'), np.clip(.4 + .5 * noise(c, 1.7, 5), 0, 1) * .6))
    dome = lathe('dm', [(1.28, 2.80), (1.30, 2.88), (1.16, 3.10), (.88, 3.36), (.50, 3.55), (.16, 3.66), (.07, 3.78), (.10, 3.88), (.0005, 4.02)], 60, lambda P, a: P * (1 + .03 * np.abs(np.cos(a * 6)))[None, :, None] ** V(1, 1, 0)); move(dome, (hx, hy, 0)); add('paint', dome, srgb('6e1a20'))
    door((hx, hy, 0), N, 1.0)
    with placed((_place[0] or Matrix()) @ Matrix.Translation(Vector((-5.6, w - .42, -.15)))): lamp(0, 0, 1)
    with placed((_place[0] or Matrix()) @ Matrix.Translation(Vector((.9, w - .42, -.15)))): lamp(0, 0, -1)
    with placed((_place[0] or Matrix()) @ Matrix.Translation(Vector((-2.4, w - .55, -.15))) @ Matrix.Rotation(0, 4, 'Z')): bench(0, 0, 0)

def fuzz():
    if not blades: return
    bp, bf = [], []; bc = []
    for p, h, k in blades:
        a = rng.uniform(0, 6.28); d = V(math.cos(a), math.sin(a), 0); e = V(-d[1], d[0], 0); w = .010 + .012 * rng.random(); bend = h * rng.uniform(.2, .7) * (1.2 if k else 1); i0 = len(bp)
        tip = srgb('e8a06a') if rng.random() < .3 else srgb('c8705a')
        for j, t_ in enumerate((0, .35, .7, 1)):
            q = p + d * bend * t_ ** 2 + V(0, 0, h * t_ * (1 - .25 * t_) * (1 - .9 * t_ if k else 1))
            ww = w * (1 - t_) ** .7
            for s in ((-1, 1) if j < 3 else (0,)): bp.append(q + e * ww * s); bc.append((*(srgb('4a1c28') * (1 - t_) + tip * t_), t_))
        bf += [(i0, i0 + 1, i0 + 3, i0 + 2), (i0 + 2, i0 + 3, i0 + 5, i0 + 4), (i0 + 4, i0 + 5, i0 + 6)]
    fz = mesh('fuzz', bp, bf); bc = np.array(bc); add('fuzz', fz, bc[:, :3], bc[:, 3])

def finish():
    objs = []
    for m, obs in parts.items():
        ob = fuse(m, obs)
        ob.data.materials.clear(); k = m.split('@')[-1]; ob.data.materials.append(bpy.data.materials.get(k) or bpy.data.materials.new(k)); objs.append(ob)
    print('TRIS', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs), {o.name: len(o.data.vertices) for o in objs}, 'lamps', len(lamps))
    return objs
