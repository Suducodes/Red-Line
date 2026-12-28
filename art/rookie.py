"""The rookie: a T cell fresh out of the thymus. Jacket = the blue-violet a lymphocyte takes under the
microscope. The key on his back = his receptor: two different chains side by side, made to fit one lock only."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from sculpt import *
rng = np.random.default_rng(11)
TALL = .22

def srgb(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
mix = lambda a, b, t: a * (1 - np.asarray(t)[:, None]) + b * np.asarray(t)[:, None]
SKIN, BLUSH, LIP, HAIR = srgb('c08256'), srgb('b4543c'), srgb('9c4c3e'), srgb('1d1519')
JACKET, DEEP, SLEEVE, RIB, CREAM = srgb('54417a'), srgb('261c40'), srgb('b3a6b6'), srgb('33284e'), srgb('e6d6b6')
TROUSER, BRASS, STEEL, LEATHER, SOLE = srgb('2b2c40'), srgb('c79a4b'), srgb('8a86c8'), srgb('5a3a2a'), srgb('e6d8bc')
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

# ---- head: longer and narrower than hers, a jaw arriving before the rest of him ---------------------
EYE = [(-.060, -.088, 1.312), (.060, -.088, 1.312)]; ER = .0465
def head_base(p):
    m = p * V(1, 1, 1); m[..., 0] = np.abs(m[..., 0])
    d = ell(m, (0, .014, 1.372), (.150, .160, .150))
    d = join(d, ell(m, (0, -.022, 1.268), (.116, .116, .104)), .08)
    d = join(d, ell(m, (.066, -.078, 1.258), (.046, .046, .044)), .05)
    d = join(d, chain(m, [(.098, .020, 1.248), (.070, -.040, 1.200), (.018, -.098, 1.178)], [.026, .026, .024]), .055)  # jaw
    d = join(d, ell(m, (0, -.098, 1.226), (.054, .036, .038)), .045)                                                   # full round the mouth, so no shadow sits on his lip
    return m, join(d, ball(m, (0, -.108, 1.180), .024), .035)
def front(f, x, z):
    y = np.linspace(-.3, 0, 1200); return y[np.argmax(f(np.stack([np.full_like(y, x), y, np.full_like(y, z)], -1)) < 0)]
base = lambda p: head_base(p)[1]
MOUTH = [(-.036, 1.2195), (-.020, 1.2140), (0, 1.2125), (.022, 1.2155), (.043, 1.2275)]
mouth = [(x, front(base, x, z), z) for x, z in MOUTH]
def head(p):
    m, d = head_base(p)
    d = cut(d, ball(m, (.060, -.092, 1.313), .0495), .010)
    d = join(d, chain(m, [(.016, -.138, 1.362), (.058, -.136, 1.372), (.104, -.104, 1.360)], [.008, .012, .008]), .042)  # brow
    d = join(d, chain(m, [(.032, -.128, 1.268), (.066, -.122, 1.264), (.098, -.092, 1.276)], [.008, .013, .008]), .035)
    d = join(d, chain(m, [(0, -.128, 1.348), (0, -.152, 1.302), (0, -.176, 1.270)], [.008, .0105, .0165]), .026)       # nose
    d = join(d, ball(m, (.0145, -.160, 1.2645), .0108), .014)
    d = cut(d, ball(m, (.0078, -.176, 1.2535), .0044), .005)
    d = join(d, ell(p, (.002, front(base, 0, 1.203) + .003, 1.2035), (.019, .0062, .0052)), .014)
    d = cut(d, chain(p, [(x, y - .0010, z) for x, y, z in mouth], [.0018, .0026, .0026, .0026, .0028]), .005)
    ear = cut(ell(m, (.153, .020, 1.300), (.016, .031, .042)), ell(m, (.169, .010, 1.304), (.010, .018, .027)), .009)
    d = join(d, ear, .015)
    return join(d, cap(m, (0, .022, 1.200), (0, .030, 1.04), .054, .060), .035)
h = clay('head', head, (-.185, -.215, 1.03), (.185, .195, 1.545), .0036)
c = verts(h); ax = np.abs(c[:, 0]); fr = c[:, 1] < -.05
G2 = lambda *a: np.exp(-sum(x ** 2 for x in a))
blush = G2((ax - .082) / .034, (c[:, 2] - 1.262) / .024) * fr; nose = np.exp(-(np.linalg.norm(c - V(0, -.190, 1.268), axis=1) / .026) ** 2)
lips = G2((c[:, 0] - .002) / .022, (c[:, 2] - 1.2045) / .0058) * (c[:, 1] < -.08)
line = np.clip(1 - np.min([np.linalg.norm((c - V(*q)) * V(1, .5, 1), axis=1) for q in spline(mouth, 60)], axis=0) / .0032, 0, 1)
sock = np.clip(1 - np.min([np.linalg.norm(c - V(*e), axis=1) for e in EYE], axis=0) / .070, 0, 1)
col = np.tile(SKIN, (len(c), 1)); col = mix(col, BLUSH, .34 * blush + .30 * nose + .28 * G2((ax - .162) / .02) * (c[:, 1] > -.03))
col = mix(col, LIP, .50 * lips); col = mix(col, srgb('4a1a1a'), .8 * line); col = mix(col, srgb('7a4234'), np.clip(sock * .5, 0, .18))
col = mix(col, srgb('6a3a28'), .8 * np.exp(-(np.hypot(c[:, 0] + .070, c[:, 2] - 1.243) / .0030) ** 2) * fr)      # a small mole on one cheek
nk = ramp(c[:, 2], 1.10, 1.185); add('skin', h, col, head=nk, neck=1 - nk)
h.shape_key_add(name='Basis')
corner = G2((ax - .043) / .022, (c[:, 2] - 1.226) / .018) * fr; cheek = G2((ax - .074) / .033, (c[:, 2] - 1.262) / .025) * fr
k = h.shape_key_add(name='smile', from_mix=False); k.value = 0
k.data.foreach_set('co', (c + np.stack([np.sign(c[:, 0]) * .011 * corner, -.005 * cheek, .011 * corner + .007 * cheek], 1)).ravel())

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
    up = lid(True, .40, 2.3, ER + .0013, .0040); v = np.repeat(np.concatenate([[0], np.linspace(0, 1, 22)]), 40)
    move(up, e); add('skin', up, mix(np.tile(srgb('ab6c48'), (len(v), 1)), srgb('140a0a'), np.exp(-(v / .060) ** 2)), **{'lid' + side: 1})
    dn = lid(False, -.52, -1.9, ER + .0004, .0018); move(dn, e); add('skin', dn, srgb('b67850'), head=1)
    lift = .008 if side == 'L' else 0; pts = []
    for q in np.linspace(0, 1, 6):
        x = s * (.022 + .086 * q); z = 1.374 + .017 * math.sin(q * 2.5) + lift * (.4 + .6 * q) - .012 * q * q; pts.append((x, front(head, x, z) - .0020, z))
    add('hair', tube('brow', pts, [.0062, .0092, .0092, .0076, .0050, .0008], n=60, sides=22, flat=.55, up=(0, -1, 0), shape=lambda a, t: 1 + .13 * np.sin(a * 6 + t * 9)), HAIR * 1.1, **{'brow' + side: 1})

# ---- hair: a mop that grows from a whorl at the back and has never met a comb ------------------------
C0, RR = V(0, .016, 1.378), V(.156, .166, .154)
def scalp(p):
    d = ell(p, C0, RR)
    low = 1.432 - .120 * ramp(p[..., 1], -.085, .055) - .066 * ramp(p[..., 1], .05, .13)                               # hairline: high in front, low behind
    return cut(d, p[..., 2] - low, .010)
sc = clay('scalp', scalp, (-.17, -.165, 1.20), (.17, .20, 1.55), .005); add('hair', sc, HAIR * .7, head=1)
def on(pol, az, lift):
    d = V(math.sin(pol) * math.sin(az), -math.sin(pol) * math.cos(az), math.cos(pol)); return C0 + d * (RR + lift)
def lock(az, p0, p1, sweep, l0, l1, w, flick=0, tone=1.):
    q = np.linspace(0, 1, 6)
    pts = [on(p0 + (p1 - p0) * t, az + sweep * t ** 1.4, l0 + (l1 - l0) * math.sin(t * 1.9) + flick * t ** 4) for t in q]
    g = lambda a, t: 1 + .11 * np.cos(a * 7 + 3 * t) + .05 * np.cos(a * 13 - 5 * t)
    ob = tube('lock', pts, [w * .55, w * .95, w * 1.05, w * .92, w * .58, .0010], n=34, sides=20, flat=.46, up=tuple(on(p0, az, .1) - C0), shape=g)
    t = np.repeat(np.linspace(0, 1, 34), 20); add('hair', ob, mix(np.tile(HAIR * tone, (len(t), 1)), srgb('4a3350'), ramp(t, .35, 1) * .34), head=1)
J = lambda s: rng.normal(0, s)
for i in range(22):  # sides and nape, lying close
    a = .98 + (2 * math.pi - 1.96) * i / 21; b = min(a, 2 * math.pi - a)
    lock(a + J(.04), .85, 1.62 + .36 * ramp(b, 1.3, 2.6) + J(.05), J(.16), .006, .014, .029, .012 + abs(J(.010)), rng.uniform(.8, 1.2))
for i in range(17):  # the nape, tapering into his neck
    a = 1.75 + (2 * math.pi - 3.5) * i / 16; lock(a + J(.04), 1.45, 2.00 + .42 * math.sin((i + .5) / 17 * math.pi) + J(.06), J(.16), .002, .005, .024, .005, rng.uniform(.8, 1.1))
for i in range(19):  # a thicker storey above it
    a = .80 + (2 * math.pi - 1.6) * i / 18
    lock(a + J(.06), .45, 1.28 + J(.09), .22 + J(.22), .014, .030, .034, .018 + abs(J(.014)), rng.uniform(.85, 1.3))
for i in range(13):  # the top, thrown to one side
    a = -1.5 + 3.0 * i / 12
    lock(a + J(.08) + .5, .10, .92 + J(.10), -.55 + J(.25), .022, .048, .037, .020 + abs(J(.018)), rng.uniform(.9, 1.35))
for a, p1, sw, fl, w in [(-.95, 1.66, -.20, .016, .030), (-.66, 1.58, -.26, .020, .034), (-.36, 1.54, -.34, .018, .037), (-.04, 1.50, -.40, .018, .038), (.26, 1.44, -.44, .020, .038), (.50, 1.40, -.30, .026, .036), (.66, 1.46, .22, .026, .035), (.96, 1.62, .16, .016, .030), (-.52, 1.40, -.3, .034, .030), (.10, 1.34, -.42, .036, .032)]:
    lock(a, .55, p1, sw, .022, .040, w, fl, rng.uniform(1., 1.35))                                                     # fringe, parted off-centre
for a, p1, sw in [(2.7, .62, .5), (-2.5, .55, -.6), (3.3, .75, .3)]: lock(a, .05, p1, sw, .02, .060, .024, .050, 1.2)    # the bits that will not lie down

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
    z = c[:, 2]; hip, ch = 1 - ramp(z, .68, .80), ramp(z, .86, 1.0); leg = (1 - ramp(z, .56, .68)) * .5
    L, R = ramp(-c[:, 0], .02, .13) * leg, ramp(c[:, 0], .02, .13) * leg
    return dict(hips=hip * (1 - leg * .9), spine=np.maximum(1 - hip - ch, 0), chest=ch, thighL=hip * L, thighR=hip * R)
# hoodie
hood = shell([(1.095, .066, .064, .022), (1.070, .098, .084, .018), (1.035, .138, .100, .014), (.98, .150, .112, .012), (.88, .150, .120, .010), (.78, .150, .122, .010), (.70, .152, .124, .010), (.645, .154, .126, .010), (.612, .148, .120, .010), (.600, .138, .110, .010), (.64, .120, .095, .010)])
U, W = np.meshgrid(np.arange(200) / 200 * 2 * math.pi, np.linspace(0, 1, 130))
rib = ramp(W, .74, .77) * (1 - ramp(W, .90, .93))
fold = .0045 * np.sin(W * 34 + 2.2 * np.sin(U * 2 + 1) + U) * ramp(W, .35, .6) * (1 - rib) + .0018 * np.sin(U * 40) * rib
pk = ramp(np.cos(U), .25, .32) * ramp(W, .47, .49) * (1 - ramp(W, .70, .72)); fold = fold + .008 * pk                  # the front pocket
hb = grid('hoodie', hood(U, W, fold)[::-1]); add('fleece', hb, mix(np.tile(CREAM, (U.size, 1)), CREAM * .55, (.6 * rib * (np.sin(U * 40) < -.2))[::-1].ravel()), **torso(verts(hb)))
def hoodf(p):  # the hood lying down behind his neck
    q = p - V(0, .030, 1.092); r = np.hypot(q[..., 0] / 1.06, q[..., 1]); a = np.arctan2(q[..., 0], -q[..., 1])
    z = q[..., 2] - .030 * np.cos(a * 1.) * -.8 + .010; ring = np.sqrt((r - .086) ** 2 + (z * .8) ** 2) - (.026 + .010 * np.sin(a / 2) ** 2 + .0025 * np.sin(a * 7 + z * 60))
    bag = ell(p, (.004, .138, 1.045), (.112, .058, .092)); bag = bag + .004 * np.sin(p[..., 2] * 85 + 3 * np.sin(p[..., 0] * 14))
    bag = cut(bag, ell(p, (0, .116, 1.140), (.080, .050, .062)), .020)
    return join(ring, bag, .030)
hd = clay('hood', hoodf, (-.16, -.11, .93), (.16, .22, 1.19), .0048); c = verts(hd); add('fleece', hd, mix(np.tile(CREAM, (len(c), 1)), CREAM * .6, .5 * G2((c[:, 1] - .116) / .04, (c[:, 2] - 1.10) / .03, c[:, 0] / .07)), chest=1)
for s in (-1, 1):  # drawstrings, never the same length
    L = .150 if s < 0 else .118; x = s * .030
    add('knit', tube('string', [(x * .8, -.082, 1.068), (x * 1.1, -.108, 1.040), (x * 1.3, -.121, 1.0), (x * 1.25, -.129, 1.068 - L)], .0052, n=50, sides=10, shape=lambda a, t: 1 + .10 * np.sin(a * 2 + t * 120)), srgb('54417a'), chest=1)
    ag = tube('ag', [(x * 1.25, -.129, 1.070 - L), (x * 1.24, -.130, 1.046 - L)], .0062, n=6, sides=12); add('brass', ag, BRASS, chest=1)

# jacket: oversized, worn open
jk = shell([(1.080, .092, .088, .018), (1.066, .130, .104, .016), (1.035, .172, .122, .014), (.985, .190, .138, .012), (.92, .194, .148, .010), (.85, .196, .152, .010), (.785, .204, .156, .010), (.740, .208, .158, .010), (.708, .194, .150, .010), (.692, .176, .138, .010), (.665, .172, .135, .010), (.642, .170, .133, .010)])
v = np.linspace(0, 1, 170); gap = .40 + .16 * ramp(v, .15, .9) + .26 * (1 - ramp(v, 0, .22)); t = np.linspace(0, 1, 260)
U = gap[:, None] + (2 * math.pi - 2 * gap[:, None]) * t[None]; W = np.repeat(v[:, None], 260, 1)
rib = ramp(W, .775, .80); seam = np.exp(-((np.abs(np.sin(U)) - .985) / .010) ** 2) * (np.abs(np.cos(U)) < .2) * (1 - rib)
fold = (.0075 * np.sin(W * 30 + 2.6 * np.sin(U * 2 + .6) + 1.5 * np.sin(U * 5)) * ramp(W, .30, .62) + .010 * np.sin(U * 13 + 3 * np.sin(U * 3)) * G2((W - .70) / .07) + .004 * np.sin(U * 5 + W * 9)) * (1 - rib) + .0020 * np.sin(U * 44) * rib - .003 * seam
bd = outward(grid('jacket', jk(U, W, fold)[::-1], wrap_u=False), (0, .01))
fl = lambda x: x[::-1].ravel(); jc = mix(np.tile(JACKET, (U.size, 1)), DEEP, .55 * np.clip(-fl(fold) / .012, 0, 1) + .75 * fl(seam)); jc = mix(jc, RIB, fl(rib)); jc = mix(jc, CREAM, fl(rib * ((np.abs(W - .885) < .020)).astype(float)) * .9)
paint(bd, jc); mo = bd.modifiers.new('t', 'SOLIDIFY'); mo.thickness = .012; mo.offset = -1; apply(bd); bd.data.shade_smooth(); add('satin', bd, None, **torso(verts(bd)))
for s in (0, 1):  # zip tapes down the open edges
    e = [tuple(jk(gap[i] if s == 0 else 2 * math.pi - gap[i], v[i], .002)) for i in range(6, 168, 9)]
    z = tube('zip', e, .0065, n=150, sides=10, shape=lambda a, t: 1 + .20 * np.sign(np.sin(t * 420))); add('brass', z, BRASS * .9, **torso(verts(z)))
cl = [tuple(jk(u, .035, .006) + V(0, 0, .012 + .010 * math.cos(u) * -1)) for u in np.linspace(.62, 2 * math.pi - .62, 22)]
co = tube('collar', cl, .024, n=200, sides=22, flat=.55, up=(0, 0, 1), shape=lambda a, t: 1 + .05 * np.sin(t * 2 * math.pi * 46)); tt = np.tile(np.arange(22) / 22, 200)
add('knit', co, mix(np.tile(RIB, (len(tt), 1)), CREAM, (np.abs(tt - .25) < .05).astype(float) * .9), chest=1)
def band(us, vs, w, th, col, lift, mat='leather', n=100):
    path = spline(np.stack([us, vs], 1), n); P0 = jk(path[:, 0], path[:, 1], lift); N = P0 - jk(path[:, 0], path[:, 1]); N /= np.linalg.norm(N, axis=1)[:, None]
    for _ in range(26): P0[1:-1] = (P0[:-2] + 2 * P0[1:-1] + P0[2:]) / 4
    T = np.gradient(P0, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; B = np.cross(N, T)
    pr = [(-1, -.5), (-.96, .3), (-.82, .55), (-.74, .30), (-.66, .55), (0, .62), (.66, .55), (.74, .30), (.82, .55), (.96, .3), (1, -.5), (0, -.7)]
    ob = grid('band', np.array([[P0[i] + B[i] * w * a + N[i] * th * b for a, b in pr] for i in range(n)]), caps=True); add(mat, ob, col, **torso(verts(ob))); return P0, N, T, B
# the strap that carries the key: over his right shoulder, across, and under the left arm
P0, N, T, B = band([2.95, 2.45, 1.75, .95, .45, -.10, -.80, -1.55, -2.35, -2.95], [.27, .17, .075, .13, .24, .38, .54, .62, .63, .62], .017, .009, LEATHER, .020, n=230)
def frame(ob, P, X, Y, Z): ob.data.transform(Matrix.Translation(Vector(P)) @ Matrix((tuple(X), tuple(Y), tuple(Z))).transposed().to_4x4()); return ob
f = lambda p: cut(box(p, (0, 0, 0), (.019, .024, .004), .003), box(p, (0, 0, 0), (.0125, .0175, .02), .002), .002)
add('brass', frame(clay('buckle', f, (-.03, -.034, -.01), (.03, .034, .01), .0014, 1), P0[84] + N[84] * .008, T[84], B[84], N[84]), BRASS, chest=1)
# graduation pin: the two lobes of the thymus
pu, pv = -.98, .30; Pp = jk(pu, pv, .010); Np = Pp - jk(pu, pv); Np /= np.linalg.norm(Np); Tp = np.cross(V(0, 0, 1), Np); Tp /= np.linalg.norm(Tp)
def thymus(p):
    d = 1e9
    for s in (-1, 1): d = np.minimum(d, join(ell(p, (s * .011, -.004, 0), (.0105, .019, .005)), ell(p, (s * .007, .015, 0), (.006, .013, .004)), .008))
    return d
add('brass', frame(clay('pin', thymus, (-.03, -.03, -.008), (.03, .034, .008), .0012, 1), Pp, Tp, np.cross(Np, Tp), Np), BRASS, chest=1)

# ---- arms and bare hands ----------------------------------------------------------------------------
SHO, ELB, WRI = V(.158, .012, 1.022), V(.262, .016, .838), V(.335, -.026, .682)
dr = (WRI - ELB) / np.linalg.norm(WRI - ELB)
for s, sd in ((-1, 'L'), (1, 'R')):
    m = V(s, 1, 1); n, sides = 130, 64
    def folds(a, t):
        return 1 + .06 * np.sin(t * 46 + 1.8 * np.sin(a + 1)) * (.35 + 1.3 * np.exp(-((t - .52) / .10) ** 2) + 1.2 * np.exp(-((t - .90) / .08) ** 2)) + .03 * np.sin(a * 3 + t * 8)
    sl = tube('sleeve', [p * m for p in (V(.108, .012, 1.040), SHO, V(.214, .018, .935), ELB, V(.304, -.002, .756), WRI - dr * .012)], [.064, .076, .073, .068, .070, .060], n=n, sides=sides, shape=folds)
    a, t = np.tile(np.arange(sides) / sides * 2 * math.pi, n), np.repeat(np.linspace(0, 1, n), sides); up_, lo_ = ramp(t, .08, .28), ramp(t, .48, .66)
    fo = folds(a, t) - 1; sc_ = mix(np.tile(SLEEVE, (len(t), 1)), srgb('74688c'), np.clip(-fo / .09, 0, .8)); sc_ = mix(sc_, DEEP, G2((t - .175) / .008) * .8); sc_ = mix(sc_, JACKET, 1 - ramp(t, .168, .175))
    add('satin', sl, sc_, **{'chest': 1 - up_, 'arm' + sd: up_ * (1 - lo_), 'fore' + sd: lo_})
    cu = tube('cuff', [(WRI + dr * q) * m for q in (-.034, -.014, .008, .026)], [.050, .054, .050, .040], n=30, sides=120, shape=lambda a, t: 1 + .045 * np.sin(a * 24)); q = np.repeat(np.linspace(0, 1, 30), 120)
    add('knit', cu, mix(np.tile(RIB, (len(q), 1)), CREAM, (np.abs(q - .5) < .09).astype(float) * .9), **{'fore' + sd: 1})
    def hand(p):
        d = join(ell(p, (.050, 0, 0), (.044, .036, .019)), cap(p, (-.02, 0, 0), (.026, 0, 0), .024, .025), .025)
        for y, l, z, r in ((-.0270, .046, 0, .0112), (-.0090, .053, .003, .0118), (.0095, .050, .002, .0114), (.0265, .040, -.002, .0100)):
            b = V(.084, y, z); k1 = b + V(l * .46, y * .10, -.007); k2 = k1 + V(l * .30, 0, -.016); e = k2 + V(l * .16, 0, -.018); d = join(d, chain(p, [b - V(.020, 0, 0), b, k1, k2, e], [r, r * 1.08, r, r * .95, r * .86]), .008)
        d = join(d, chain(p, [V(.018, -.024, -.002), V(.044, -.050, -.009), V(.066, -.060, -.018), V(.080, -.062, -.027)], [.0150, .0138, .0125, .0110]), .016)
        for y in (-.026, -.009, .0095, .026): d = join(d, ball(p, (.080, y, .009), .006), .010)
        return d
    gl = clay('hand', hand, (-.05, -.085, -.060), (.165, .050, .032), .0027); cg = verts(gl); fg = ramp(cg[:, 0], .070, .098)
    hc = mix(np.tile(SKIN, (len(cg), 1)), BLUSH, .30 * ramp(cg[:, 0], .10, .16) + .22 * G2((cg[:, 0] - .082) / .014) * (cg[:, 2] > .004)); hc = mix(hc, srgb('d29a72'), .4 * ramp(-cg[:, 2], .004, .02))
    xa = Vector(tuple(dr)); za = Vector((.70, 0, .45)); za = (za - xa * za.dot(xa)).normalized(); ya = za.cross(xa); frame(gl, WRI + dr * .018, xa, ya, za)
    if s < 0: gl.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); gl.data.flip_normals()
    add('skin', gl, hc, **{'hand' + sd: 1 - fg, 'finger' + sd: fg})

# ---- legs and high-tops -----------------------------------------------------------------------------
pel = clay('pelvis', lambda p: ell(p, (0, .012, .665), (.142, .114, .085)), (-.16, -.12, .56), (.16, .14, .77), .008); add('cotton', pel, TROUSER, hips=1)
for s, sd in ((-1, 'L'), (1, 'R')):
    cr = lambda a, t: 1 + .040 * np.sin(t * 60 + 2.4 * np.sin(a + 1)) * (np.exp(-((t - .56) / .09) ** 2) + 1.5 * ramp(t, .74, .95)) + .022 * np.sin(a * 3 + 5 * t)
    lg = tube('leg', [(s * .062, .012, .690), (s * .074, .010, .540), (s * .082, .002, .380), (s * .086, .012, .240), (s * .087, .018, .165)], [.090, .080, .066, .064, .056], n=110, sides=44, shape=cr)
    z = verts(lg)[:, 2]; th = ramp(z, .330, .415); hp = ramp(z, .60, .70) * .6; add('cotton', lg, TROUSER, **{'hips': hp, 'thigh' + sd: th * (1 - hp), 'shin' + sd: 1 - th})
    ck = tube('ck', [(s * .087, .018, q) for q in (.186, .170, .150, .134)], [.054, .057, .055, .046], n=24, sides=110, shape=lambda a, t: 1 + .04 * np.sin(a * 22)); add('knit', ck, TROUSER * .75, **{'shin' + sd: 1})
    def shoe(p):
        d = join(cap(p, (0, .022, .150), (0, .026, .080), .053, .054), ell(p, (0, -.040, .060), (.058, .112, .046)), .050); d = join(d, ball(p, (0, .058, .058), .044), .03)
        d = join(d, box(p, (0, -.030, .118), (.024, .040, .020), .016), .030); d = np.maximum(d, .026 - p[..., 2])
        rim = np.sqrt((np.hypot(p[..., 0], p[..., 1] - .022) - .050) ** 2 + (p[..., 2] - .156) ** 2) - .011
        return join(d, rim, .008)
    def sole(p):
        q = np.stack([p[..., 0], p[..., 1], np.zeros_like(p[..., 0])], -1); out = join(ell(q, (0, -.062, 0), (.066, .104, .08)), ell(q, (0, .046, 0), (.058, .070, .07)), .05)
        out = out + .0025 * (np.abs(p[..., 2] - .020) < .0025); return -join(-out, -(np.abs(p[..., 2] - .0185) - .0185), .008)
    toecap = lambda p: np.maximum(ell(p, (0, -.098, .054), (.0560, .0600, .0420)), .026 - p[..., 2])
    ank = (clay('shoe', shoe, (-.09, -.18, .01), (.09, .13, .185), .0046), clay('sole', sole, (-.09, -.19, -.006), (.09, .13, .046), .0046, 1), clay('cap', toecap, (-.07, -.17, .015), (.07, -.03, .105), .0046))
    lace = [tube('lace', [(-.034, -.036 - i * .015, .132 - i * .0125), (0, -.048 - i * .0155, .1475 - i * .0125), (.034, -.036 - i * .015, .132 - i * .0125)], .0052, n=22, sides=10, flat=.6) for i in range(5)]
    bow = [tube('bow', [(0, -.022, .146), (q * .030, -.034, .164), (q * .046, -.040, .142), (q * .020, -.034, .137), (0, -.022, .144)][:5], .0040, n=40, sides=8) for q in (-1, 1)]
    for ob, mt, cc in [(ank[0], 'cloth2', JACKET * .8), (ank[1], 'rubber', SOLE), (ank[2], 'rubber', SOLE * .95)] + [(o, 'knit', CREAM) for o in lace + bow]:
        c = verts(ob); fz = 1 - ramp(c[:, 2], .085, .145); toe = ramp(-c[:, 1], .055, .100) * fz; move(ob, (s * .087, 0, 0), (0, 0, s * 8)); add(mt, ob, cc, **{'shin' + sd: 1 - fz, 'foot' + sd: fz - toe, 'toe' + sd: toe})

# ---- the receptor key, built lying along x, then slung across his back -------------------------------
KC = V(.012, .236, .912); KX = V(.60, 0, .80); KX /= np.linalg.norm(KX); KY = np.cross(V(0, 1, 0), KX)
def key(mat, ob, col): return add(mat, frame(ob, KC, KX, KY, np.cross(KX, KY)), col, chest=1)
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
key('charge', clay('charge', lambda p: ell(p, (.300, 0, 0), (.030, .0105, .0105)), (.26, -.016, -.016), (.34, .016, .016), .0024, 1), V(1, 1, 1))   # dark until he meets the one it fits
for q in (-.150, .120):  # leather keepers
    key('leather', tube('kp', [(q, math.cos(t) * .031, math.sin(t) * .031 - .004) for t in np.linspace(0, 2 * math.pi, 16)], .0125, n=50, sides=10, flat=.4), LEATHER)
    b = KC + KX * q; add('leather', tube('hold', [tuple(b + V(0, -.028, 0)), tuple(b + V(0, -.055, 0)), tuple(b + V(0, -.085, 0))], .013, n=8, sides=10), LEATHER, chest=1)
TS = KC + KX * -.392; TS = V(*TS)  # graduation tassel on the bow
add('knit', tube('cord', [TS, TS - V(0, 0, .035), TS - V(0, 0, .060)], .0042, n=14, sides=8), srgb('d8a24a'), lantern=1)
kn = lathe('knot', [(.0005, -.012), (.009, -.010), (.012, 0), (.009, .010), (.0005, .012)], 20); move(kn, tuple(TS - V(0, 0, .066))); add('knit', kn, srgb('d8a24a'), lantern=1)
for i in range(16):
    a = i * 2.4; r = .003 + .009 * math.sqrt(i / 16); b = TS - V(0, 0, .072) + V(math.cos(a) * r * .6, math.sin(a) * r * .6, 0)
    add('knit', tube('fr', [b, b + V(math.cos(a) * r * .5, math.sin(a) * r * .5, -.035), b + V(math.cos(a) * r * .7, math.sin(a) * r * .7, -.074 + J(.003))], [.0030, .0036, .0026], n=10, sides=6), srgb('d8a24a') * rng.uniform(.8, 1.1), lantern=1)

# ---- skeleton ---------------------------------------------------------------------------------------
arm = bpy.data.armatures.new('rig'); rig = bpy.data.objects.new('rookie', arm); bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, a, b, parent=None):
    e = arm.edit_bones.new(n); e.head = Vector(a); e.tail = Vector(b); e.use_deform = True
    if parent: e.parent = arm.edit_bones[parent]
bone('hips', (0, .012, .67), (0, .012, .77)); bone('spine', (0, .012, .77), (0, .012, .90), 'hips'); bone('chest', (0, .012, .90), (0, .015, 1.06), 'spine')
bone('neck', (0, .022, 1.08), (0, .020, 1.17), 'chest'); bone('head', (0, .020, 1.17), (0, .020, 1.50), 'neck')
for sd, e, s in (('L', EYE[0], -1), ('R', EYE[1], 1)):
    e = V(*e); m = V(s, 1, 1)
    bone('eye' + sd, e, e + V(0, -.05, 0), 'head'); bone('lid' + sd, e, e + V(0, -.05, 0), 'head'); bone('brow' + sd, (s * .060, -.13, 1.38), (s * .060, -.17, 1.38), 'head')
    bone('arm' + sd, SHO * m, ELB * m, 'chest'); bone('fore' + sd, ELB * m, WRI * m, 'arm' + sd); bone('hand' + sd, WRI * m, (WRI + dr * .10) * m, 'fore' + sd); bone('finger' + sd, (WRI + dr * .102) * m, (WRI + dr * .16) * m, 'hand' + sd)
    bone('thigh' + sd, (s * .070, .012, .650), (s * .082, .002, .375), 'hips'); bone('shin' + sd, (s * .082, .002, .375), (s * .087, .018, .10), 'thigh' + sd)
    bone('foot' + sd, (s * .087, .018, .10), (s * .090, -.072, .03), 'shin' + sd); bone('toe' + sd, (s * .090, -.072, .03), (s * .098, -.15, .03), 'foot' + sd)
bone('lantern', TS, TS - V(0, 0, .12), 'chest'); bpy.ops.object.mode_set(mode='OBJECT')

skin_keys = [o for o in parts['skin'] if o.data.shape_keys]; parts['face'] = skin_keys; parts['skin'] = [o for o in parts['skin'] if o not in skin_keys]
KEEP = dict(satin=.55, leather=.55, brass=.5, steel=.5, hair=.6, eye=.7, rubber=.5, fleece=.6, knit=.6, cloth2=.6, skin=.6)
objs = []
for mat, obs in parts.items():
    ob = merge(mat, obs); nm = 'skin' if mat == 'face' else mat; ob.data.materials.clear(); ob.data.materials.append(bpy.data.materials.get(nm) or bpy.data.materials.new(nm))
    if mat in KEEP: m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = KEEP[mat]; apply(ob); ob.data.shade_smooth()
    ob.parent = rig; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = rig; objs.append(ob)
if 'SHOW_KEY' in os.environ: parts['face'][0].data.shape_keys.key_blocks[os.environ['SHOW_KEY']].value = 1
print('TRIS', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs), {o.name: len(o.data.vertices) for o in objs})
