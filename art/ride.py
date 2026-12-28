"""The ride: vena cava -> right atrium -> tricuspid gate -> right ventricle -> pulmonary gate -> pulmonary artery ->
lungs. y = the way the train goes, z = 0 at the rail heads, metres. One long vessel whose width and folds change,
because that is what a heart is. The track crosses the ventricle on the moderator band, the strand of muscle that
really does carry the beat's signal over that gap."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
rng = np.random.default_rng(23)
TRI, PUL, MOUTH, STOP, END = 205.0, 275.0, 400.0, 520.0, 700.0
def bendx(y):  # the line runs straight through both gates and past the platform
    y = np.asarray(y, float); return 5.5 * np.sin(y / 150 * 2 * math.pi) * ramp(y, 0, 25) * (1 - ramp(y, 118, 148)) + 16 * ramp(y, 300, 420) - 14 * ramp(y, 425, 492) + 40 * ramp(y, 560, 700)
def path(y): y = np.asarray(y, float); return np.stack([bendx(y), y, 1.6 * np.sin(y / 60) * (1 - ramp(y, 90, 140)) * ramp(y, 0, 30) + 3.0 * ramp(y, 330, 440)], -1)

# ---- the vessel ----
KY = [0, 140, 152, 168, 186, 199, TRI, 211, 226, 248, 264, 271, PUL, 280, 292, 330, 385, 396, 402, 407]
KR = [3.9, 4.0, 5.5, 13, 15.5, 9.5, 6.3, 9.5, 15, 14, 8.0, 5.6, 5.0, 6.0, 5.4, 5.3, 6.0, 7.5, 10, 15]
KZ = [2.0, 2.0, 2.0, 3.0, 3.5, 2.6, 2.2, 2.6, 3.6, 3.4, 2.4, 2.1, 2.0, 2.1, 2.1, 2.1, 2.3, 2.5, 2.6, 2.6]
def smooth_through(x, v):
    """A curve through the keys that never overshoots them (Fritsch-Carlson)."""
    x, v = np.array(x, float), np.array(v, float); h = np.diff(x); d = np.diff(v) / h; m = np.zeros(len(x))
    ok = d[:-1] * d[1:] > 0; m[1:-1][ok] = 2 * d[:-1][ok] * d[1:][ok] / (d[:-1] + d[1:])[ok]
    def f(q):
        q = np.clip(np.asarray(q, float), x[0], x[-1]); i = np.clip(np.searchsorted(x, q, 'right') - 1, 0, len(h) - 1); u = (q - x[i]) / h[i]
        return v[i] * (1 + 2 * u) * (1 - u) ** 2 + m[i] * h[i] * u * (1 - u) ** 2 + v[i + 1] * u * u * (3 - 2 * u) + m[i + 1] * h[i] * u * u * (u - 1)
    return f
Rf, Zf = smooth_through(KY, KR), smooth_through(KY, KZ)
zone = lambda y, a, b, e=6: ramp(y, a, a + e) * (1 - ramp(y, b - e, b))
def skin(a, y):
    """The inside of the wall at angle a (0 = right, pi/2 = up) and distance y."""
    a, y = np.broadcast_arrays(np.asarray(a, float), np.asarray(y, float)); r = Rf(y)
    vein, atr, ven, art = 1 - ramp(y, 138, 150), zone(y, 150, 203), zone(y, 207, 262, 8), ramp(y, 276, 284)
    ring = np.exp(-(((y + .4 * np.sin(a * 3)) % 7 - 3.5) / .32) ** 2)
    r = r * (1 - vein * (.045 * ring + .03 * np.sin(a * 6 + y * .12 + np.sin(y * .3)) + .012 * np.sin(a * 17 - y * .3)))
    comb = np.sqrt(np.sin(y * .62 + 1.1 * np.sin(a * 2 + 1)) ** 2 + .03) * ramp(np.cos(a - 1.0), -.6, .5)                      # pectinate muscle: a comb over the front half, smooth behind, as it is
    r = r - atr * (1.5 * (1 - comb) * ramp(np.cos(a - 1.0), -.6, .3) + .25 * np.sin(a * 5 + y * .2))
    q1, q2 = np.sin(a * 5 + y * .16 + .8 * np.sin(y * .21)), np.sin(a * 4 - y * .23 + .9 * np.sin(a * 3 + y * .1))                       # trabeculae: a net of muscle ridges
    ridge = 1 - (1 - np.exp(-(q1 / .34) ** 2)) * (1 - .8 * np.exp(-(q2 / .30) ** 2)); r = r - ven * (1.7 * ridge + .3 * np.sin(a * 9 + y * .5))
    r = r - art * r * (.018 * np.sin(a * 12) + .022 * np.exp(-((y % 4.5 - 2.25) / .3) ** 2)) * (1 - ramp(y, 396, 402))
    c = path(y); return np.stack([c[..., 0] + np.cos(a) * r, y, c[..., 2] + Zf(y) + np.sin(a) * r], -1)
def stretch(y0, y1, step, nu):
    yy = np.linspace(y0, y1, int((y1 - y0) / step) + 1); aa = np.arange(nu) / nu * 2 * math.pi; A, Y = np.meshgrid(aa, yy); P = skin(A, Y); ob = grid('v', P); c = verts(ob); y = Y.ravel(); a = A.ravel()
    col = mix(np.tile(srgb('8a3f44'), (len(c), 1)), srgb('4a1a2a'), np.clip(.45 + .5 * noise(c, .55, 3), 0, 1) * .8)
    col = mix(col, srgb('b0604e'), np.clip(noise(c, 1.9, 4) - .3, 0, 1) * .5)
    mus = zone(y, 150, 270, 8); col = mix(col, mix(np.tile(srgb('94303a'), (len(c), 1)), srgb('54121e'), np.clip(.5 + .6 * noise(c, .5, 8), 0, 1)), mus * .8)
    r0 = np.linalg.norm((c - path(y) - np.stack([0 * y, 0 * y, Zf(y)], -1)), axis=1) / Rf(y); col = mix(col, srgb('d08a68'), np.clip((1 - r0) * 5, 0, 1) * mus * .45)      # ridge crests catch pale fibre
    art = ramp(y, 278, 392); col = mix(col, mix(np.tile(srgb('c4605a'), (len(c), 1)), srgb('f0b8a0'), art), ramp(y, 276, 300) * (.55 + .45 * art))
    band = np.exp(-(((y + .4 * np.sin(a * 3)) % 7 - 3.5) / .34) ** 2) * (1 - ramp(y, 138, 150)); col = mix(col, CREAM * .8, band * .7)
    squeeze = zone(y, 208, 272, 12)
    add('wall', ob, col, np.sqrt(1 - squeeze))
stretch(0, 146, .42, 84); stretch(146, 282, .34, 230); stretch(282, 407, .5, 84)
add('stone', mesh('dark', [tuple(skin(t, 0.2)) for t in np.linspace(0, 2 * math.pi, 40, endpoint=False)], [tuple(range(40))]), V(.004, .001, .002))
def rim(y, r, w, col, n=14, wav=.10):
    c = path(y); return add('wall', tube('rm', [(c[0] + math.cos(t) * r, y, c[2] + float(Zf(min(y, 407))) + math.sin(t) * r) for t in np.linspace(0, 2 * math.pi, 40)], w, n=170, sides=18, up=(0, 1, 0), shape=lambda a, t: 1 + wav * np.sin(t * 2 * math.pi * n) + .05 * np.sin(a * 5 + t * 40)), col)
rim(TRI, 6.5, .75, srgb('d8a084')); rim(PUL, 5.2, .62, srgb('e0b090')); rim(402, 10.4, .9, srgb('d88a74')); rim(407, 15.2, 1.4, srgb('e8a890'), 22)
print('RIDE vessel')

# ---- the gates. Each leaf remembers (how far from its hinge, its angle), and the browser swings it ----
def gate(name, y, R, leaves, belly, cords):
    c = path(y); O = V(c[0], y, c[2] + float(Zf(y))); W = 2 * math.pi / leaves; nb, na = 20, 46
    for k in range(leaves):
        mid_ = math.pi / 2 + k * W; B, A = np.meshgrid(np.linspace(0, 1, nb), np.linspace(-.5, .5, na), indexing='ij')
        ang = mid_ + A * W * (1.0 + .02); reach = 1 / np.maximum(np.cos(A * W), .30)                               # straight closing edges that meet in the middle
        reach = np.where(B > 0, 1.0, 1.0); rr = R * (1 - B * (.995 - .02 * np.cos(A * 14) * B)); sag = belly * np.sin(B * math.pi) * np.cos(A * math.pi) ** .6
        P = O + np.stack([np.cos(ang) * rr, -sag * R, np.sin(ang) * rr], -1); ob = grid('lf', P, wrap_u=False)
        cc = verts(ob); b, th = B.ravel(), ang.ravel(); col = mix(mix(np.tile(srgb('e8b498'), (len(cc), 1)), srgb('b8604e'), (1 - b) ** 2), srgb('f6dcc0'), ramp(b, .86, 1) * .8); col = mix(col, srgb('c4584a'), np.clip(noise(cc, 2.2, k + 5) - .1, 0, 1) * .45)
        ob = add(f'{name}@leaflet', ob, col, 1); at = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', np.stack([b, th], 1).ravel().astype(np.float32))
        for q in ([-.36, -.2, -.05, .1, .26, .4] if cords else []):  # chordae: tendon cords from the free edge to the pillars
            a_ = mid_ + q * W; t0 = O + V(math.cos(a_) * R * .22, 0, math.sin(a_) * R * .22); foot = pillars[k]; mid2 = t0 * .45 + foot * .55 + V(0, 0, -.25)
            o = tube('cd', [t0, mid2, foot + V(rng.normal(0, .25), 0, rng.normal(0, .25))], [.035, .045, .09], n=26, sides=6); s = np.repeat(np.linspace(1, 0, 26), 6); m = len(verts(o)); s = np.resize(s, m)
            o = add(f'{name}@leaflet', o, srgb('f4e2c4'), np.sqrt(s)); at = o.data.attributes.new('uvw', 'FLOAT2', 'POINT'); at.data.foreach_set('vector', np.tile([.78, a_], m).astype(np.float32))
pillars = []
for k, (a, y) in enumerate(((math.pi / 2 + .25, 226), (math.pi / 2 + 2 * math.pi / 3 + .1, 224), (math.pi / 2 + 4 * math.pi / 3 - .1, 224))):  # papillary muscles
    b = skin(a, y + 5); O = path(y) + V(0, 0, float(Zf(y))); t = b + (O - b) * .46 + V(0, -5, 0); pillars.append(t)
    o = tube('pp', [b + (b - O) * .55, b, b + (t - b) * .45 + V(0, 1.2, 0), t + (b - t) * .1, t], [3.4, 2.3, 1.3, .85, .45], n=44, sides=30, shape=lambda a, s: 1 + .09 * np.sin(a * 7 + s * 5) + .05 * np.sin(a * 13)); c = verts(o); add('wall', o, mix(np.tile(srgb('a03a40'), (len(c), 1)), srgb('e0a080'), ramp(np.linalg.norm(c - b, axis=1) / np.linalg.norm(t - b), .55, 1)))
gate('tri', TRI, 6.0, 3, -.16, True); gate('pul', PUL, 4.75, 3, .30, False)

# loose muscle strands across the corners of the ventricle
for _ in range(34):
    y = rng.uniform(214, 262); a = rng.uniform(0, 2 * math.pi)
    if -2.2 < ((a + math.pi) % (2 * math.pi)) - math.pi < -.9: continue
    y2 = y + rng.uniform(-9, 9); a2 = a + rng.uniform(.35, .8) * rng.choice([-1, 1]); p, q = skin(a, y), skin(a2, np.clip(y2, 212, 264)); O = path((y + y2) / 2) + V(0, 0, 3.4); m = (p + q) / 2; m = m + (O - m) * rng.uniform(.06, .16); r = rng.uniform(.16, .5)
    o = tube('tb', [p + (p - O) * .7, p, m, q, q + (q - O) * .7], [r * 3.4, r * 2.0, r, r * 2.0, r * 3.4], n=44, sides=14, shape=lambda a, s: 1 + .10 * np.sin(a * 5 + s * 9)); add('wall', o, mix(srgb('8a2c34')[None], srgb('c07058'), [rng.random() * .7]))
# the sinus node: a signal tower where the vein comes in. It sets the beat for everything
B0 = skin(math.pi / 2 + .75, 160.0); C0 = path(160) + V(-6.6, 0, 5.4)
o = tube('sn', [B0 + (B0 - C0) * .2, B0 + (C0 - B0) * .3, C0 + (B0 - C0) * .25, C0], [2.0, 1.1, .75, .95], n=50, sides=26, shape=lambda a, s: 1 + .07 * np.sin(a * 9) + .05 * np.sin(s * 50)); add('stone', o, CREAM * .75)
for k in range(9):
    a = k / 9 * 2 * math.pi; e = V(math.cos(a) * .9, math.sin(a) * .9, 0); add('brass', tube('cg', [C0 + e * .9 + V(0, 0, .2), C0 + e * 1.35 + V(0, 0, -.6), C0 + e * 1.1 + V(0, 0, -1.5), C0 + e * .2 + V(0, 0, -2.0)], .05, n=20, sides=8), BRASS)
g = lathe('sg', [(.0005, -1.75), (.35, -1.6), (.78, -1.1), (.90, -.6), (.70, -.1), (.4, .05)], 40); move(g, C0); add('beacon', g, V(1, .70, .36), 1)
for k in range(7):  # its fibres run out over the wall and lead on to the next gate
    a = math.pi / 2 + .75 + (k - 3) * .30; add('vein', tube('fb', [skin(a * u + (1 - u) * (math.pi / 2 + .75), 160 + u * 42) * .985 + (path(160 + u * 42) + V(0, 0, 3)) * .015 for u in np.linspace(.02, 1, 12)], [.16, .10, .07], n=90, sides=8), srgb('f0c890'))

# ---- the track ----
yy = np.arange(1, END, 1.0); deck(path(yy) - V(0, 0, .245), 1)
def leg(y, a0, a1, w):  # a rib of muscle or ringed stem that carries the track
    p = path(y) - V(0, 0, 1.0); return p
for y in (161, 173, 185, 196): p = path(y) - V(0, 0, 1.0); f = skin(-math.pi / 2, y); add('stone', tube('pr', [p, p * .6 + f * .4, f, f - V(0, 0, 1)], [.95, .55, .75, 1.3], n=40, sides=26, shape=lambda a, s: 1 + .06 * np.cos(a * 8) + .05 * np.exp(-(((s * 6) % 1 - .5) / .12) ** 2)), CREAM * .55)
s_ = np.linspace(208, 272, 14); o = tube('mb', [path(y) - V(0, 0, 1.75 + .25 * math.sin(y)) for y in s_], [1.5, 1.05, .9, 1.0, 1.4], n=150, sides=28, shape=lambda a, s: 1 + .09 * np.sin(a * 9 + s * 30) + .04 * np.sin(s * 90)); c = verts(o); add('wall', o, mix(np.tile(srgb('a8404a'), (len(c), 1)), srgb('e0a888'), np.clip(noise(c, 1.5, 2), 0, 1) * .6))
for e in (-1, 1): add('vein', tube('sg', [path(y) + V(e * 1.58, 0, -.02 + .04 * math.sin(y * 3)) for y in np.linspace(203, 274, 40)], .055, n=260, sides=8), srgb('f6d49a'))
for y, sd in ((222, 1), (236, -1), (250, 1), (262, -1)):
    f = skin(-math.pi / 2 + sd * .5, y); p = path(y) - V(0, 0, 1.9); add('wall', tube('mr', [p, p * .55 + f * .45, f, f + (f - p) * .15], [.7, .5, .85, 1.7], n=34, sides=18, shape=lambda a, s: 1 + .08 * np.sin(a * 6 + s * 8)), srgb('a03c44'))

# ---- lamps of the vein, fuzz along the bed, the vessels' own small vessels ----
def bracket(y, a, inward=1.0):
    p = skin(a, y); O = path(y) + V(0, 0, float(Zf(y))); n = (O - p) / np.linalg.norm(O - p); q = p + n * .75
    add('iron', tube('bk', [p - n * .1, p + n * .45 + V(0, 0, .28), q + V(0, 0, .22), q + V(0, 0, .02)], [.07, .035, .028, .03], n=22, sides=8), IRON)
    add('brass', move(lathe('cp', [(.17, -.13), (.18, -.10), (.14, -.03), (.06, .03), (.0005, .07)], 20), q), BRASS); add('glow', move(lathe('gl', [(.0005, -.47), (.05, -.45), (.12, -.37), (.145, -.26), (.13, -.16), (.11, -.12)], 20), q), V(1, .60, .28), 1)
    lamps.append((q + n * .35 - V(0, 0, .3), 62, (1, .58, .27), .14))
for i, y in enumerate(np.arange(8, 146, 11.5)): bracket(y, .42 if i % 2 else math.pi - .42)
for i, y in enumerate((287, 303, 319, 335)): bracket(y, .42 if i % 2 else math.pi - .42)
for k in range(16):  # vasa vasorum
    a = rng.uniform(-.2, math.pi + .2); y = rng.uniform(4, 60) if k < 9 else rng.uniform(60, 120); pts = []; turn_ = 0
    for _ in range(26): p = skin(a, y); O = path(y) + V(0, 0, 2); pts.append(p + (O - p) * .03); y += .9; turn_ = turn_ * .85 + rng.normal(0, .014); a += turn_
    add('vein', tube('vv', pts, [.075, .055, .03], n=80, sides=7), srgb('7a1420') if k % 2 else srgb('b0382e'))
for _ in range(520):
    y = rng.uniform(1, 145) if rng.random() < .75 else rng.uniform(284, 395); a = -math.pi / 2 + rng.choice([-1, 1]) * rng.uniform(.42, .95); p = skin(a, y)
    for _ in range(rng.integers(5, 12)): blades.append((p + V(rng.normal(0, .12), rng.normal(0, .12), -.02), rng.uniform(.14, .42), 0))
for y, a in ((312, .15), (346, math.pi - .1), (368, .3)):  # the artery branches as it goes
    p = skin(a, y); O = path(y) + V(0, 0, 2.1); n = (p - O) / np.linalg.norm(p - O); U = V(0, 1, 0); W_ = np.cross(n, U); R = 1.9
    add('wall', tube('bo', [p - n * .32 + (U * math.cos(t) + W_ * math.sin(t)) * R for t in np.linspace(0, 2 * math.pi, 24)], .42, n=70, sides=14, up=tuple(n), shape=lambda a, t: 1 + .1 * np.sin(t * 60)), srgb('e09a84'))
    for f_ in (tuple(range(30)), tuple(range(29, -1, -1))): add('stone', mesh('bd', [p - n * .34 + (U * math.cos(t) + W_ * math.sin(t)) * R for t in np.linspace(0, 2 * math.pi, 30, endpoint=False)], [f_]), V(.10, .018, .022))
print('RIDE heart')

# ---- the lungs: stems with rings of cartilage, and at their tips the air sacs, wrapped in a net of capillaries ----
def goldberg(n, seed):
    """A round net of uneven five- and six-sided meshes: how capillaries cross a sac's wall."""
    import bmesh; bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=n, radius=1); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table(); q = np.random.default_rng(seed)
    f = np.array([x.calc_center_median() for x in bm.faces]); f = f + q.normal(0, .30 / 2 ** (n - 1), f.shape); f /= np.linalg.norm(f, axis=1)[:, None]; E = [tuple(q.index for q in e.link_faces) for e in bm.edges]; faces = []
    for v in bm.verts:
        n_ = V(*v.co); ix = [q.index for q in v.link_faces]; a0 = f[ix[0]] - n_; b0 = np.cross(n_, a0); faces.append(sorted(ix, key=lambda i: math.atan2((f[i] - n_) @ b0, (f[i] - n_) @ a0)))
    bm.free(); return f, E, faces
def cage(n, w, sides, rings, seed, share):
    f, E, faces = goldberg(n, seed); vs, fs = [], []; q = np.random.default_rng(seed); fat = q.uniform(.55, 1.7, len(f))
    for a, b in E:
        if q.random() > share: continue
        p, r = f[a], f[b]; i0 = len(vs); side = np.cross(p, r); side /= np.linalg.norm(side) + 1e-9; arch = q.normal(0, .10) * np.linalg.norm(r - p)
        for j in range(rings):
            u = j / (rings - 1); m = p * (1 - u) + r * u + side * arch * math.sin(u * math.pi); m = m / np.linalg.norm(m); d = r - p; d /= np.linalg.norm(d); s1 = np.cross(m, d); thick = w * (fat[a] * (1 - u) + fat[b] * u) * (1 - .25 * math.sin(u * math.pi))
            for k in range(sides): t = k / sides * 2 * math.pi; vs.append(m * 1.004 + (m * math.cos(t) * .7 + s1 * math.sin(t)) * thick)
        for j in range(rings - 1):
            for k in range(sides): fs.append((i0 + (j + 1) * sides + k, i0 + (j + 1) * sides + (k + 1) % sides, i0 + j * sides + (k + 1) % sides, i0 + j * sides + k))
    return np.array(vs), fs
def ball_(nu, nv): o = grid('b', np.array([[(math.cos(a) * math.sin(b), math.sin(a) * math.sin(b), -math.cos(b)) for a in np.linspace(0, 2 * math.pi, nu, endpoint=False)] for b in np.linspace(.06, math.pi - .06, nv)]), caps=True); v = verts(o); f = [tuple(p.vertices) for p in o.data.polygons]; bpy.data.objects.remove(o); return v, f
NETS = [[cage(3, .0135, 3, 2, k, .86) for k in range(3)], [cage(2, .020, 3, 2, k, .88) for k in range(3)], [cage(2, .034, 3, 2, k + 5, .52) for k in range(3)]]; BALL = [ball_(32, 20), ball_(16, 10), ball_(11, 7)]
def swollen(p, seed):
    """Lobes: a sac is a bunch of smaller pockets, pressed against each other."""
    q = np.random.default_rng(int(seed * 100) + 7); c = q.normal(size=(13, 3)); c /= np.linalg.norm(c, axis=1)[:, None]; d = np.sort(np.arccos(np.clip(p @ c.T, -1, 1)), axis=1); return .94 + .17 * np.sqrt(np.clip((d[:, 1] - d[:, 0]) / .55, 0, 1))
def sac(P, r, far, seed):
    L = math.hypot(P[0] - float(bendx(P[1])), max(P[2] - float(path(P[1])[2]) - 4, 0)); near_stop = abs(P[1] - STOP) < 14 and P[0] > float(bendx(P[1]))
    if L < r + (8.5 if near_stop else 3.6): return
    M = np.array(Matrix.Rotation(seed * 1.7, 3, 'X') @ Matrix.Rotation(seed * 2.3, 3, 'Z')); st = V(1, 1, rng.uniform(.88, 1.12)) * r; k = 2 if L > 38 else 1 if far or L > 16 else 0  # finer the closer the train passes
    vs, fs = NETS[k][int(seed * 10) % 3]; a = vs @ M.T; u = a / np.linalg.norm(a, axis=1)[:, None]; o = mesh('sc', a * swollen(u, seed)[:, None] * st + P, fs); t = ramp(a[:, 0] * .6 + a[:, 2] * .5, -.7, .8); add('vein', o, mix(np.tile(srgb('6a1626'), (len(a), 1)), srgb('ee3a2c'), t))   # blood goes round it dark and leaves it bright
    gv, gf = BALL[k]; o = mesh('sg', gv * swollen(gv, seed)[:, None] * st + P, gf); add('glass', o, mix(np.tile(srgb('f2b8a4'), (len(gv), 1)), srgb('fff0e2'), ramp(gv[:, 2], -.8, .7)), 1)
    if not far and r > 1.7 and L < 30:  # someone lives in here: a floor, a rail, a lamp
        fl = lathe('fl', [(.0005, -.12), (.70 * r, -.12), (.76 * r, -.05), (.74 * r, 0), (.0005, 0)], 40); move(fl, P - V(0, 0, .30 * r)); add('boards', fl, srgb('c98f68'))
        add('brass', tube('fr', [(P[0] + math.cos(t) * .70 * r, P[1] + math.sin(t) * .70 * r, P[2] - .30 * r + .75) for t in np.linspace(0, 2 * math.pi, 20)], .03, n=48, sides=5, up=(0, 0, 1)), BRASS)
        for t in np.linspace(0, 2 * math.pi, 9)[:-1]: b = P + V(math.cos(t) * .70 * r, math.sin(t) * .70 * r, -.30 * r); add('brass', tube('fp', [b, b + V(0, 0, .75)], .018, n=3, sides=5), BRASS)
        g = lathe('lg', [(.0005, -.30), (.10, -.27), (.20, -.12), (.17, .02), (.05, .10)], 16); move(g, P + V(0, 0, .38 * r)); add('glow', g, V(1, .72, .42), .8); add('brass', tube('lw', [P + V(0, 0, .40 * r), P + V(0, 0, .90 * r)], .02, n=3, sides=5), BRASS)
def stem(p, q, r0, r1, col, near):
    d = np.linalg.norm(q - p); n = int(max(d * (3.2 if near else 1.0), 8)); mid_ = (p + q) / 2 + V(rng.normal(0, .06 * d), rng.normal(0, .06 * d), 0)
    if near and r0 < 1.6:  # dark blood comes up one side, bright blood goes home down the other
        for sd, col_ in ((-1, '6a1626'), (1, 'e8382c')):
            w = np.cross(q - p, V(0, 0, 1) if abs((q - p)[2]) < .8 * d else V(1, 0, 0)); w /= np.linalg.norm(w); add('vein', tube('av', [p + w * sd * r0 * 1.02, mid_ + w * sd * (r0 + r1) * .52 + V(0, 0, .1 * d * sd * .3), q + w * sd * r1 * 1.05], [.17 * r0, .14 * r0, .10 * r0], n=n, sides=7), srgb(col_))
    o = tube('stm', [p, mid_, q], [r0, (r0 + r1) / 2, r1], n=n, sides=26 if near else 12, shape=lambda a, s: 1 + .075 * (np.sin(s * d * 2.4) > .1) * (np.cos(a - 1) > -.75)); c = verts(o); add('stone', o, mix(np.tile(srgb('f0cdb4'), (len(c), 1)), srgb('d8907c'), np.clip(.4 + .5 * noise(c, .7, 3), 0, 1) * .6)); return mid_
def tree(x, y, z0, h, near, seed):
    q_ = path(np.arange(max(y - 22, 408), y + 22)); need = 12.5 if x > float(bendx(y)) and abs(y - STOP) < 16 else 7.0; s_ = np.sign(x - float(bendx(y)))
    while np.min(np.hypot(q_[:, 0] - x, q_[:, 1] - y)) < need: x += s_ * .5  # never on the track
    base = V(x, y, z0); top = V(x + rng.normal(0, 1.5), y + rng.normal(0, 1.5), z0 + h); r = .055 * h + .5; m = stem(base, top, r * 1.25, r * .8, None, near)
    if near:  # people live here too
        for k in range(int(h / 3.4)):
            t = .22 + k * 3.4 / h
            if t > .86: break
            c = base * (1 - t) + top * t + (m - (base + top) / 2) * 4 * t * (1 - t) * 1.0; a = math.atan2(0 - 0, float(bendx(y)) - x) + rng.uniform(-.7, .7); rr = r * (1.25 - .45 * t); window(c + V(math.cos(a), math.sin(a), 0) * rr * 1.06, V(math.cos(a), math.sin(a), .05), .42, .72, .5 + .5 * rng.random(), rng.uniform(.2, .8))
    for k in range(rng.integers(3, 5)):
        a = seed + k * 2 * math.pi / 3.6 + rng.uniform(-.3, .3); L = h * rng.uniform(.22, .36); t = rng.uniform(.62, 1); s = base * (1 - t) + top * t; e = s + 1.0 * V(math.cos(a) * L, math.sin(a) * L, L * rng.uniform(.35, .9)); 
        if abs(e[0] - float(bendx(e[1]))) < 5 and e[2] < 9 + path(e[1])[2]: continue
        stem(s, e, r * .5, r * .32, None, near)
        R = (.085 * h + 1.0) * rng.uniform(.85, 1.2); sac(e + V(0, 0, R * .7), R, not near, rng.uniform(0, 9))
        for j in range(7 if near else 4): b = a + (j - 3) * .93; R2 = R * rng.uniform(.42, .78); sac(e + V(math.cos(b) * (R + R2) * .82, math.sin(b) * (R + R2) * .82, rng.uniform(-.1, 1.5) * R), R2, not near or R2 < 1.3, rng.uniform(0, 9))
    sac(top + V(0, 0, r * 1.6), r * 2.6, not near, seed)
for x, y, z0, h, near in ((13, 440, -24, 30, 1), (-9, 452, -24, 26, 1), (19, 476, -24, 38, 1), (-11, 487, -24, 33, 1), (-13, 512, -24, 25, 1), (25, 506, -24, 32, 1), (-10, 543, -24, 37, 1), (20, 548, -24, 27, 1), (18, 578, -24, 40, 1), (-10, 584, -24, 28, 1)): tree(x + (float(bendx(y)) if y < 440 else 0), y, z0, h, near, x + y)
for _ in range(26):
    y = rng.uniform(420, 760); s = rng.choice([-1, 1]); x = s * rng.uniform(42, 150) + 5; tree(x, y, -40, rng.uniform(34, 78), 0, y)
for y in np.arange(414, END, 18.0): p = path(y) - V(0, 0, 1.0); f = V(p[0], y, -34); stem(f, p, 1.5, .85, None, abs(y - 510) < 80)
# the lining itself, rolling away below like hills
xx = np.linspace(-190, 200, 150); yy = np.linspace(392, 860, 170); X, Y = np.meshgrid(xx, yy); d = np.abs(X - bendx(Y)); H = -30 + 9 * noise(np.stack([X, Y, 0 * X], -1), .022, 5) + 3.2 * noise(np.stack([X, Y, 0 * X], -1), .09, 6) + 26 * ramp(d, 70, 190) ** 1.3 + 40 * ramp(Y, 700, 860)
o = grid('hl', np.stack([X, Y, H], -1), wrap_u=False); c = verts(o); add('wall', o, mix(np.tile(srgb('e8a898'), (len(c), 1)), srgb('b86a6a'), np.clip(.5 + .6 * noise(c, .05, 2), 0, 1)))
S0 = path(STOP); M = Matrix.Translation(Vector((S0[0] + 1.55, STOP, S0[2] + .505))) @ Matrix.Rotation(-math.pi / 2, 4, 'Z')
with placed(M): station()
print('RIDE lungs')
fuzz(); objs = finish()
EXTRA = dict(line=[[round(float(v), 3) for v in (p[0], p[2], -p[1])] for p in path(np.arange(0, END + .1, 2.0))], tri=TRI, pul=PUL, mouth=MOUTH, stop=STOP, gates=dict(tri=dict(at=[float(path(TRI)[0]), float(path(TRI)[2] + Zf(TRI)), -TRI], r=6.0), pul=dict(at=[float(path(PUL)[0]), float(path(PUL)[2] + Zf(PUL)), -PUL], r=4.75)))

def rig(layer):
    """town = steady light: lamps in the vessels, the open sky in the lungs. heart = the light that beats."""
    from light import bpy as b
    w = b.context.scene.world.node_tree.nodes['Background']; w.inputs[0].default_value = (.50, .66, 1.0, 1); w.inputs[1].default_value = 0 if layer == 'heart' else 1.5
    for o in b.data.objects:
        if o.name.split('.')[0].split('@')[-1] == 'glass':
            if layer != 'all': o.hide_render = True; continue
            n = next(n for n in o.data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); n.inputs['Alpha'].default_value = .42; n.inputs['Roughness'].default_value = .12
    def light(kind, loc, e, col, size, at=None):
        l = b.data.lights.new('l', kind); l.energy = e; l.color = col
        if kind == 'AREA': l.size = size
        elif kind == 'SUN': l.angle = size
        else: l.shadow_soft_size = size
        o = b.data.objects.new('l', l); o.location = loc; b.context.scene.collection.objects.link(o)
        if at is not None: o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if layer != 'heart':
        for loc, e, col, size, *_ in lamps: light('POINT', loc, e * 2.2, col, size)
        light('SUN', (0, 0, 0), 5.2, (1, .80, .58), .02, (-.62, -.60, -.42)); light('AREA', (float(bendx(403)), 420, 6), 9000, (1, .84, .70), 16, (float(bendx(380)), 380, 2))
    if layer != 'town':
        light('POINT', C0 - V(0, 0, 1.0) + (path(160) + V(0, 0, 3) - C0) * .25, 5200, (1, .60, .28), .8); light('AREA', (float(bendx(178)), 178, 15), 5200, (1, .36, .24), 12, (0, 180, 0)); light('AREA', (0, 270, 4), 5200, (1, .50, .28), 6, (0, 230, 2)); light('AREA', (3, 236, 14), 5600, (1, .30, .20), 12, (0, 238, 0)); light('AREA', (0, 209, 4), 1200, (1, .5, .3), 5, (0, 236, 3))
VIEWS = dict(vein=((1.2, 18, 2.6), (3.5, 42, 2.0), 20), atrium=((3.6, 151, 5.5), (-1, 200, 2.5), 17), ventricle=((-5.5, 216, 7.5), (1, 275, 1.2), 17), back=((4, 258, 6.0), (0, 205, 2.4), 18), artery=((float(bendx(340)) + 1.5, 338, 5.6), (float(bendx(400)), 402, 5.0), 24), lungs=((float(bendx(424)) - 3, 420, 9.5), (4, 500, 4.5), 20), station=((-3.5, 541, 9), (4.5, 505, 4.5), 24), wide=((62, 420, 26), (0, 530, 4), 24))
