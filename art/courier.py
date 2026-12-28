"""The courier: a red blood cell. Hat = the measured curve of a real red cell. Coat quilting = the
triangular protein lattice under its membrane. Four jars = the four oxygen seats on haemoglobin."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from sculpt import *
rng = np.random.default_rng(7)

def srgb(h): c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
SKIN, BLUSH, LIP = srgb('d98a63'), srgb('c8503c'), srgb('a8443c')
HAIR, COAT, COATDEEP, TRIM = srgb('3a1216'), srgb('8e1a1f'), srgb('4a0c14'), srgb('e8d6b4')
LEATHER, LEATHER2, TROUSER, BRASS, SOLE = srgb('7a4a2a'), srgb('4a2a1c'), srgb('35232e'), srgb('c79a4b'), srgb('2a2022')
parts = {}  # material -> objects

def signed(ob):
    ob.data.calc_loop_triangles(); c = verts(ob); c = c - c.mean(0)
    t = np.array([x.vertices for x in ob.data.loop_triangles]); return np.einsum('ij,ij->i', c[t[:, 0]], np.cross(c[t[:, 1]], c[t[:, 2]])).sum()

def add(mat, ob, col=None, **w):
    if mat not in ('skin', 'coat') and signed(ob) < 0: ob.data.flip_normals()  # the browser only draws outsides
    if col is not None: paint(ob, col)
    weigh(ob, w)
    parts.setdefault(mat, []).append(ob)
    return ob

# ---- head ------------------------------------------------------------------------------------------
EYE = [(-.077, -.103, 1.106), (.077, -.103, 1.106)]
ER = .060

def head_base(p):
    m = p * V(1, 1, 1); m[..., 0] = np.abs(m[..., 0])
    d = ell(m, (0, .015, 1.165), (.186, .182, .185))
    d = join(d, ell(m, (0, -.030, 1.055), (.150, .135, .115)), .09)
    d = join(d, ell(m, (.088, -.088, 1.040), (.066, .062, .056)), .05)
    d = join(d, ball(m, (0, -.100, .974), .034), .07)
    return m, d

def surf(x, z):
    y = np.linspace(-.3, 0, 1200)
    p = np.stack([np.full_like(y, x), y, np.full_like(y, z)], -1)
    return y[np.argmax(head_base(p)[1] < 0)]

MOUTH = [(-.046, 1.0160), (-.026, 1.0085), (0, 1.0060), (.028, 1.0095), (.052, 1.0215)]
mouth = [(x, surf(x, z), z) for x, z in MOUTH]

def head(p):
    m, d = head_base(p)
    d = cut(d, ball(m, (.077, -.108, 1.107), .0635), .012)                                # eye sockets
    d = join(d, chain(m, [(.022, -.160, 1.172), (.075, -.158, 1.190), (.130, -.122, 1.176)], [.008, .013, .008]), .05)
    d = join(d, chain(m, [(.040, -.150, 1.050), (.085, -.146, 1.046), (.125, -.112, 1.062)], [.010, .016, .010]), .04)
    d = join(d, cap(m, (0, -.150, 1.120), (0, -.196, 1.066), .010, .021), .032)           # nose
    d = join(d, ball(m, (.017, -.182, 1.060), .0125), .016)
    d = cut(d, ball(m, (.0085, -.199, 1.0475), .0050), .006)
    d = join(d, ell(p, (.002, surf(0, .993) + .004, .9945), (.021, .0075, .0065)), .016)   # lower lip
    d = cut(d, chain(p, [(x, y - .0012, z) for x, y, z in mouth], [.0022, .0030, .0030, .0030, .0032]), .005)
    d = cut(d, ball(p, mouth[-1], .0045), .012)                                            # smile corner dimple
    ear = ell(m, (.186, .018, 1.088), (.019, .035, .048))
    ear = cut(ear, ell(m, (.204, .008, 1.092), (.012, .021, .030)), .010)
    d = join(d, ear, .018)
    return join(d, cap(m, (0, .015, .985), (0, .020, .85), .058, .070), .035)

h = clay('head', head, (-.225, -.235, .84), (.225, .225, 1.37), .0042)
c = verts(h); ax = np.abs(c[:, 0])
blush = np.exp(-(((ax - .105) / .042) ** 2 + ((c[:, 2] - 1.045) / .032) ** 2)) * (c[:, 1] < -.05)
nose = np.exp(-(np.linalg.norm(c - V(0, -.215, 1.064), axis=1) / .030) ** 2)
lips = np.exp(-(((c[:, 0] - .002) / .024) ** 2 + ((c[:, 2] - .9965) / .0065) ** 2)) * (c[:, 1] < -.1)
line = np.clip(1 - np.min([np.linalg.norm((c - V(*q)) * V(1, .5, 1), axis=1) for q in spline(mouth, 60)], axis=0) / .0036, 0, 1)
ears = np.exp(-(((ax - .195) / .03) ** 2)) * (c[:, 1] > -.05)
sock = np.clip(1 - np.min([np.linalg.norm(c - V(*e), axis=1) for e in EYE], axis=0) / .085, 0, 1)
mix = lambda a, b, t: a * (1 - t[:, None]) + b * t[:, None]
col = np.tile(SKIN, (len(c), 1))
col = mix(col, BLUSH, .55 * blush + .45 * nose + .35 * ears)
col = mix(col, LIP, .55 * lips); col = mix(col, srgb('5a1a1a'), .8 * line); col = mix(col, srgb('8a4234'), np.clip(sock * .5, 0, .16))
for _ in range(34):  # freckles across the nose and cheeks
    fx, fz = rng.normal(0, .062), rng.normal(1.058, .012)
    col = mix(col, srgb('8e4630'), .55 * np.exp(-(np.hypot(c[:, 0] - fx, c[:, 2] - fz) / rng.uniform(.0022, .0036)) ** 2) * (c[:, 1] < -.1))
nk = ramp(c[:, 2], .90, .985)
add('skin', h, col, head=nk, neck=1 - nk)
# expressions, stored as shape keys: smile lifts the corners and cheeks, "oh" drops the jaw
h.shape_key_add(name='Basis')
def key(name, off):
    k = h.shape_key_add(name=name, from_mix=False); k.value = 0; k.data.foreach_set('co', (c + off).ravel())
front = (c[:, 1] < -.06)
corner = np.exp(-(((ax - .052) / .026) ** 2 + ((c[:, 2] - 1.02) / .022) ** 2)) * front
cheek = np.exp(-(((ax - .092) / .040) ** 2 + ((c[:, 2] - 1.050) / .030) ** 2)) * front
key('smile', np.stack([np.sign(c[:, 0]) * .013 * corner, -.007 * cheek, .013 * corner + .010 * cheek], 1))
# eyes: a dense ball so the iris can be painted straight on
for side, e in zip('LR', EYE):
    n, m = 96, 90
    th = np.concatenate([np.linspace(0, .75, 60), np.linspace(.79, math.pi, m - 60)])
    a = np.arange(n) / n * 2 * math.pi
    R = ER * .955 * np.where(th < .60, 1 + .05 * np.cos(np.clip(th / .60, 0, 1) * math.pi / 2) ** 1.3, 1)
    P = np.array([[(R[j] * math.sin(t) * math.cos(q), -R[j] * math.cos(t), R[j] * math.sin(t) * math.sin(q)) for q in a] for j, t in enumerate(th)])
    ob = grid('eye' + side, P)
    T, A = np.repeat(th, n), np.tile(a, m)
    fib = .5 + .5 * np.sin(A * 37 + 3 * np.sin(A * 5)) * np.sin(A * 23 + 1.3)
    iris = srgb('c07a2a') * (.45 + .9 * fib[:, None]) * (1.25 - .9 * (T / .60)[:, None]) + srgb('5a2a10') * .4
    iris *= (1 + .9 * np.exp(-((T - .36) / .06) ** 2))[:, None] * (1 - .35 * np.sin(A)[:, None])  # lit from below, shaded by the lid
    white = np.tile(srgb('f3e6da'), (len(T), 1)); white = mix(white, srgb('d98a78'), ramp(T, .8, 1.5) * .8)
    k = mix(iris, white, ramp(T, .590, .635)); k = mix(k, srgb('2a0f0a'), np.exp(-((T - .590) / .045) ** 2) * .9)
    k = mix(k, V(.004, .003, .003), 1 - ramp(T, .285, .320))
    move(ob, (0, 0, 0), (0, 0, -1.5 if side == 'L' else 1.5)); move(ob, e)
    add('eye', ob, k, **{'eye' + side: 1})
    # lids: curved shells that turn about the eye's own centre
    def lid(up, lo, hi, r, thick):
        us = np.linspace(-1.42, 1.42, 40); vs = np.linspace(0, 1, 22)
        P = []
        for v in vs:
            row = []
            for u in us:
                edge = lo + (.18 if up else -.10) * (1 - math.cos(u)) * (-1 if up else -1) + (.10 * u * (1 if side == 'L' else -1) * -1 if up else 0)
                el = edge + (hi - edge) * v
                rr = r + thick * (.5 * math.exp(-(v / .10) ** 2) + .35 * math.exp(-((v - .42) / .07) ** 2) * (1 if up else 0))
                d = V(math.sin(u) * 1, -math.cos(u), 0)
                row.append(V(d[0] * math.cos(el), d[1] * math.cos(el), math.sin(el)) * rr)
            P.append(row)
        P = np.array(P)
        rim = P[:1] * ((r - .006) / r)
        return grid('lid', np.concatenate([rim, P]) if up else np.concatenate([P[::-1], rim]), wrap_u=False)
    up = lid(True, .47, 2.3, ER + .0015, .0045)
    v = np.repeat(np.concatenate([[0], np.linspace(0, 1, 22)]), 40)
    move(up, e); add('skin', up, mix(np.tile(srgb('c87452'), (len(v), 1)), srgb('1a0a0a'), np.exp(-(v / .055) ** 2)), **{'lid' + side: 1})
    dn = lid(False, -.50, -1.9, ER + .0005, .0022)
    move(dn, e); add('skin', dn, srgb('cf7d5a'), head=1)
    # lashes: three swept wedges at the outer corner
    s = -1 if side == 'L' else 1
    for i, (u, l) in enumerate([(.62, .017), (.86, .021), (1.08, .019)]):
        el = .47 - .18 * (1 - math.cos(u)) - .09 * u * 1
        d = V(s * math.sin(u) * math.cos(el), -math.cos(u) * math.cos(el), math.sin(el))
        b = V(*e) + d * (ER + .003)
        add('hair', tube('lash', [b, b + d * l * .55 + V(s * .003, 0, .002), b + d * l * .8 + V(s * .008, 0, .010)], [.0032, .0022, .0004], n=8, sides=6, flat=.5), srgb('1a0a0a'), **{'lid' + side: 1})
    # eyebrow: a brush of overlapping hairs, slightly raised on one side
    lift = .009 if side == 'R' else 0
    pts = []
    for q in np.linspace(0, 1, 6):
        x = s * (.030 + .098 * q); z = 1.190 + .019 * math.sin(q * 2.3) + lift * (1 - .3 * q) - .010 * q * q
        ys = np.linspace(-.25, 0, 700); y = ys[np.argmax(head(np.stack([np.full(700, x), ys, np.full(700, z)], -1)) < 0)]
        pts.append((x, y - .0015, z))
    hairs = lambda a, t: 1 + .13 * np.sin(a * 6 + t * 9)
    add('hair', tube('brow', pts, [.0040, .0070, .0070, .0058, .0040, .0008], n=60, sides=22, flat=.62, up=(0, -1, 0), shape=hairs), HAIR * .8, **{'brow' + side: 1})

# hair: swept locks from under the hat
def lock(base, mid, tip, w, tone=1.0, flat=.45):
    g = lambda a, s: 1 + .10 * np.cos(a * 7 + 2 * s) + .05 * np.cos(a * 13)
    ob = tube('lock', [base, mid, tip], [w * .75, w, w * .85, w * .5, .0008], n=26, sides=20, flat=flat, up=tuple(np.array(mid) - V(0, 0, 1.12)), shape=g)
    s = np.repeat(np.linspace(0, 1, 26), 20)
    add('hair', ob, mix(np.tile(HAIR * tone, (len(s), 1)), srgb('8a2a22'), ramp(s, .45, 1) * .55), head=1)
def around(a, r, z, y0=.015): return V(math.sin(a) * r * 1.02, y0 - math.cos(a) * r, z)
for layer, (n, z0, z1, r1) in enumerate([(17, 1.245, .985, .196), (15, 1.255, 1.035, .212)]):
    for i in range(n):
        a = 1.30 + (2 * math.pi - 2.60) * (i + .5 * layer) / (n - 1 + .5 * layer) + rng.normal(0, .03)
        side = min(a, 2 * math.pi - a)
        zz = z1 + rng.normal(0, .014) - .030 * ramp(side, 1.4, 2.6)
        flick = .030 + rng.uniform(0, .022)
        lock(around(a, .172, z0), around(a + .05, r1 - .004, (z0 + zz) / 2), around(a + .16 + rng.normal(0, .05), r1 + flick, zz), .031 + rng.uniform(0, .007), rng.uniform(.85, 1.25))
for a, dz, w, sw in [(-1.12, 0, .026, -.16), (-.80, .055, .026, -.30), (-.50, .066, .029, -.34), (-.18, .070, .031, -.36), (.16, .078, .029, -.36), (.48, .070, .027, .26), (.80, .058, .026, .28), (1.12, .005, .026, .16)]:
    zt = 1.150 + dz
    lock(around(a, .160, 1.275), around(a + sw * .35, .197, 1.262 - .2 * (.08 - dz)), around(a + sw, .204, zt), w, rng.uniform(.95, 1.3), .40)

# ---- hat: the Evans-Fung red cell curve ------------------------------------------------------------
HR = .285
def rbc(r): return .5 * np.sqrt(np.maximum(1 - r * r, 0)) * (.81 + 7.83 * r ** 2 - 4.39 * r ** 4) / 3.91
q = np.sin(np.linspace(0.02, math.pi / 2, 54))
prof = [(HR * r, -HR * rbc(r) * 1.0) for r in q] + [(HR * r, HR * rbc(r) * 1.12) for r in q[::-1][1:]]
def felt(P, a):
    r = np.linalg.norm(P[..., :2], axis=-1) / HR
    seam = np.abs(((a / (2 * math.pi) * 8 + .5) % 1) - .5)[None, :]
    puff = -.0065 * np.exp(-(seam / .022) ** 2) * ramp(r, .25, .6)
    sag = .010 * np.sin(a * 2 + .7) * r ** 2 + .006 * np.sin(a * 3 + 2) * r ** 3 + .003 * np.sin(a * 7 + 1) * r ** 4
    s = np.sign(P[..., 2])
    P = P.copy(); P[..., 2] += s * puff + sag
    P[..., :2] *= (1 + (-.012 * np.exp(-(seam / .02) ** 2)) * ramp(r, .8, 1))[..., None]
    return P
hat = lathe('hat', prof, 160, felt)
c = verts(hat); r = np.linalg.norm(c[:, :2], axis=1) / HR
hcol = mix(np.tile(COAT, (len(c), 1)), COATDEEP, 1 - ramp(r, .15, .75))
bits = [paint(hat, hcol)]
bits.append(paint(tube('pipe', [(math.cos(t) * HR * 1.004, math.sin(t) * HR * 1.004, .010 * math.sin(t * 2 + .7) + .006 * math.sin(t * 3 + 2)) for t in np.linspace(0, 2 * math.pi, 40)], .0055, n=160, sides=8, caps=False), TRIM))
btn = lathe('btn', [(.0, .0), (.017, .001), (.019, .006), (.015, .011), (0.0005, .013)], 24); move(btn, (0, 0, HR * rbc(0) * 1.0)); bits.append(paint(btn, BRASS))
place = dict(loc=(.012, .035, 1.350), rot=(-15, 7, 0))
for b in bits[:2]: move(b, **place)
move(bits[2], **place)
add('cloth', bits[0], head=1); add('trim', bits[1], head=1); add('brass', bits[2], head=1)
band = tube('band', [(math.sin(t) * .183, .022 - math.cos(t) * .186, 1.268 - .036 * math.cos(t) * -1 * .9) for t in np.linspace(0, 2 * math.pi, 24)], .026, n=96, sides=16, flat=.45, up=(0, -1, 0), caps=False)
c = verts(band); add('leather', band, LEATHER2, head=1)
# badge: the line's mark, a drop with one cell in it
bd = tube('bd', [(.0265 * math.sin(t) * math.sin(t / 2) ** 1.3 * 1.25, .031 * math.cos(t), 0) for t in np.linspace(.02, 2 * math.pi - .02, 34)], .0050, n=110, sides=12, up=(0, 0, 1))
bar = lathe('cell', [(.0005, .0040), (.005, .0046), (.0085, .0040), (.0095, .0), (.0005, -.001)][::-1], 28); move(bar, (0, -.011, 0))
for b in (bd, bar): move(b, (.055, -.183, 1.262), (76, 0, 16)); add('brass', b, BRASS, head=1)

# ---- coat ------------------------------------------------------------------------------------------
#        z     half-width  half-depth  y
SEC = [(.905, .092, .088, .012), (.885, .125, .108, .012), (.850, .172, .128, .012), (.800, .198, .145, .010), (.740, .205, .156, .006),
       (.670, .208, .166, .002), (.615, .206, .168, .000), (.570, .222, .184, .000), (.510, .250, .214, .002), (.450, .276, .242, .006),
       (.405, .290, .258, .008), (.375, .284, .252, .008), (.362, .255, .224, .008), (.372, .215, .186, .008), (.420, .180, .150, .008)]
SEC = np.array(SEC)
_s = np.linspace(0, 1, len(SEC)); _sm = spline(SEC, 400)
def sec(v): return np.stack([np.interp(v, np.linspace(0, 1, 400), _sm[:, i]) for i in range(4)], -1)
def coat(u, v, off=0.0):
    """Point on the coat. u: angle (0 = front, + = their left as we see it on the right). v: 0 neck .. 1 lining."""
    u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
    k = sec(v)
    n = 2.35  # slightly squared, like a padded coat
    s, c = np.sin(u), -np.cos(u)
    rad = (np.abs(s) ** n + np.abs(c) ** n) ** (-1 / n)
    P = np.stack([s * rad * k[..., 1], c * rad * k[..., 2] + k[..., 3], k[..., 0]], -1)
    P[..., 2] += .012 * np.sin(u * 2 + .5) * ramp(v, .55, .75)      # a hem that hangs unevenly
    if np.any(off): 
        e = 1e-3
        a = coat(u + e, v) - coat(u - e, v); b = coat(u, np.minimum(v + e, 1)) - coat(u, np.maximum(v - e, 0))
        nn = np.cross(b, a); nn /= np.maximum(np.linalg.norm(nn, axis=-1), 1e-9)[..., None]
        P = P + nn * np.asarray(off)[..., None] if np.ndim(off) else P + nn * off
    return P
def quilt(u, v):
    A, B = u / (2 * math.pi) * 18, v * 13
    d = np.minimum.reduce([np.abs(((A + B * .5) % 1) - .5), np.abs(((A - B * .5) % 1) - .5), np.abs(((B) % 1) - .5) * 1.0])
    return d
def pad(u, v):
    d = quilt(u, v)
    fade = ramp(v, .02, .08) * (1 - ramp(v, .80, .86))
    hem = ramp(v, .69, .71) * (1 - ramp(v, .80, .86))
    soft = .0125 * (np.clip(d / .17, 0, 1) ** .55) * (1 - hem) + .016 * hem
    fold = .006 * np.sin(u * 9 + 2 * np.sin(u * 2)) * ramp(v, .46, .60) * (1 - ramp(v, .75, .85)) - .010 * np.exp(-((v - .435) / .022) ** 2)
    return soft * fade + fold, d * fade, hem
nu, nv = 288, 190
U, Vv = np.meshgrid(np.arange(nu) / nu * 2 * math.pi, np.linspace(0, 1, nv))
off, d, hem = pad(U, Vv)
body = grid('coat', coat(U, Vv, off)[::-1])
fl = lambda x: x[::-1].ravel()
col = mix(np.tile(COAT, (nu * nv, 1)), COATDEEP, .75 * np.exp(-(fl(d) / .030) ** 2) + .55 * ramp(fl(Vv), .80, .86))
col = mix(col, COATDEEP, .5 * fl(hem)); col = col * (1 + .10 * np.sin(fl(U) * 3 + fl(Vv) * 9)[:, None])
def torso(c):
    z = c[:, 2]
    hip, ch = 1 - ramp(z, .50, .64), ramp(z, .68, .84)
    leg = (1 - ramp(z, .36, .50)) * .45
    L, R = ramp(-c[:, 0], .02, .16) * leg, ramp(c[:, 0], .02, .16) * leg
    return dict(hips=hip * (1 - leg * .9), spine=np.maximum(1 - hip - ch, 0), chest=ch, thighL=hip * L, thighR=hip * R)
add('coat', body, col, **torso(verts(body)))
def strap(name, us, vs, w, th, mat, col, lift=.012, n=90, stitch=True):
    """A flat band laid on the coat along (u, v) points."""
    path = spline(np.stack([us, vs], 1), n)
    e = 1e-3
    P0 = coat(path[:, 0], path[:, 1], pad(path[:, 0], path[:, 1])[0] * .7 + lift)
    N = P0 - coat(path[:, 0], path[:, 1]); N /= np.linalg.norm(N, axis=1)[:, None]
    t = np.gradient(P0, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]
    B = np.cross(N, t)
    for _ in range(22): P0[1:-1] = (P0[:-2] + 2 * P0[1:-1] + P0[2:]) / 4
    pr = [(-1, -.5), (-.96, .3), (-.82, .55), (-.74, .30), (-.66, .55), (0, .62), (.66, .55), (.74, .30), (.82, .55), (.96, .3), (1, -.5), (0, -.7)]
    P = np.array([[P0[i] + B[i] * w * a + N[i] * th * b for a, b in pr] for i in range(n)])
    ob = grid(name, P, caps=True)
    add(mat, ob, col, **torso(verts(ob)))
    return P0, N, t, B
# placket: the coat closes off-centre, curving from the right shoulder to the hem
P0, N, T, B = strap('placket', [.62, .40, .26, .24, .30], [.06, .20, .38, .55, .765], .021, .010, 'leather', LEATHER, .010)
for i in (14, 32, 50, 68):  # brass toggles through leather loops
    m = Matrix((tuple(T[i]), tuple(B[i]), tuple(N[i]))).transposed().to_4x4()
    tg = tube('tg', [(0, -.026, 0), (0, 0, .001), (0, .026, 0)], [.0045, .0075, .0065, .0075, .0045], n=20, sides=14)
    lp = tube('lp', [(.004, -.040, -.006), (.009, -.015, .008), (0, .004, .010), (-.009, -.015, .008), (-.004, -.040, -.006)], .0028, n=30, sides=8)
    for ob, mt, cl in ((tg, 'brass', BRASS), (lp, 'leather', LEATHER2)):
        ob.data.transform(Matrix.Translation(Vector(P0[i] + N[i] * .013)) @ m)
        add(mt, ob, cl, **torso(verts(ob)))
strap('belt', list(np.linspace(0.02, 2 * math.pi + .02, 12)), [.435] * 12, .020, .010, 'leather', LEATHER2, .010, 150)
P0, N, T, B = strap('cross', [-.62, -.30, .10, .50, .95, 1.5], [.075, .16, .25, .335, .40, .425], .016, .009, 'leather', LEATHER, .020)
strap('shL', [-.62, -.75, -1.6, -2.4], [.075, .035, .035, .10], .016, .009, 'leather', LEATHER, .018)
strap('shR', [.95, .85, 1.6, 2.4], [.17, .05, .035, .10], .016, .009, 'leather', LEATHER, .016)
def buckle(P, N, T, B, w, h):
    f = lambda p: cut(box(p, (0, 0, 0), (h, w, .004), .003), box(p, (0, 0, 0), (h - .0065, w - .0065, .02), .002), .002)
    b = clay('buckle', f, (-h - .01, -w - .01, -.01), (h + .01, w + .01, .01), .0014, 1)
    pin = tube('pin', [(-h, 0, .003), (0, 0, .006), (h, 0, .005)], .0024, n=10, sides=8)
    for ob in (b, pin):
        ob.data.transform(Matrix.Translation(Vector(P + N * .009)) @ Matrix((tuple(T), tuple(B), tuple(N))).transposed().to_4x4())
        add('brass', ob, BRASS, **torso(verts(ob)))
buckle(P0[34], N[34], T[34], B[34], .024, .019)
pb = coat(-.10, .435, .020); nb = pb - coat(-.10, .435); nb /= np.linalg.norm(nb); tb = np.cross(V(0, 0, 1), nb); tb /= np.linalg.norm(tb)
buckle(pb, nb, tb, np.cross(nb, tb), .028, .024)
for s in (-1, 1):  # pocket flaps
    pk = [[coat(s * (.95 + .52 * a), .515 + .085 * b + .008 * math.sin(a * math.pi), .020 + .006 * math.sin(b * math.pi)) for a in np.linspace(0, 1, 16)] for b in np.linspace(0, 1, 8)]
    ob = grid('flap', np.array(pk) if s < 0 else np.array(pk)[:, ::-1], wrap_u=False)
    m = ob.modifiers.new('t', 'SOLIDIFY'); m.thickness = .007; m.offset = -1; apply(ob); ob.data.shade_smooth()
    add('coat', ob, COAT * .8, **torso(verts(ob)))

# scarf: two loose wraps and a tail that will move
def wrap(z, r, w, ph, rough):
    pts = [(math.sin(t) * r * 1.05, .012 - math.cos(t) * r, z + .013 * math.sin(t + ph) + rough * math.sin(t * 3 + ph)) for t in np.linspace(0, 2 * math.pi, 26)]
    g = lambda a, s: 1 + .10 * np.sin(a * 5 + s * 14) + .07 * np.sin(a * 9 - s * 25) + .05 * np.sin(a * 2 + s * 40)
    return tube('wrap', pts, w, n=140, sides=30, flat=.72, shape=g, caps=False)
def stripes(ob, n, sides, reps):
    s = np.repeat(np.linspace(0, 1, n), sides); k = ((s * reps) % 1 < .16).astype(float)
    return mix(np.tile(TRIM, (len(s), 1)), srgb('a8282a'), k)
w1 = wrap(.915, .112, .038, .4, .004); add('knit', w1, stripes(w1, 140, 30, 9), neck=.6, chest=.4)
w2 = wrap(.958, .098, .033, 2.2, .005); add('knit', w2, stripes(w2, 140, 30, 8), neck=1)
tail = [V(-.075, -.085, .925), V(-.125, -.120, .885), V(-.150, -.150, .815), V(-.150, -.172, .735), V(-.158, -.186, .650), V(-.150, -.200, .575)]
g = lambda a, s: 1 + .06 * np.sin(a * 6 + s * 8) + .10 * np.sin(s * 20)
tl = tube('tail', tail, [.022, .034, .040, .042, .043, .046], n=70, sides=28, flat=.30, up=(-.3, -1, 0), shape=g)
z = verts(tl)[:, 2]
kn = [.93, .86, .79, .72, .65, .56]
W = {f'scarf{i + 1}': np.clip(1 - np.abs(z - (kn[i] + kn[i + 1]) / 2) / .07, 0, 1) for i in range(5)}
W['scarf1'] = np.maximum(W['scarf1'], ramp(z, .88, .92)); W['scarf5'] = np.maximum(W['scarf5'], 1 - ramp(z, .56, .61))
add('knit', tl, stripes(tl, 70, 28, 7), **W)
for i in range(9):  # tassels
    x = -.150 + (i - 4) * .0098
    add('knit', tube('tas', [(x, -.200, .578), (x + rng.normal(0, .003), -.203, .555), (x + rng.normal(0, .005), -.203, .532)], [.0045, .0055, .0035], n=10, sides=8), TRIM if i % 3 else srgb('a8282a'), scarf5=1)

# ---- arms and gloves -------------------------------------------------------------------------------
ELB, WRI = V(.318, .012, .690), V(.402, -.030, .545)
SHO = V(.172, .010, .830)
for s, sd in ((-1, 'L'), (1, 'R')):
    m = V(s, 1, 1)
    pts = [V(.120, .010, .842), SHO, V(.250, .014, .765), ELB, V(.365, -.004, .612), WRI]
    n, sides = 110, 72
    def puff(a, t):
        a, t = np.broadcast_arrays(a, t)
        A, B = a / (2 * math.pi) * 6, t * 8
        d = np.minimum.reduce([np.abs(((A + B * .5) % 1) - .5), np.abs(((A - B * .5) % 1) - .5), np.abs((B % 1) - .5)])
        bend = .06 * np.sin(t * 60 + 1.5 * np.sin(a)) * np.exp(-((t - .62) / .09) ** 2) * (1 + np.sin(a)) 
        return 1 + .15 * (np.clip(d / .17, 0, 1) ** .55 - .5) + bend
    sl = tube('sleeve', [p * m for p in pts], [.066, .080, .077, .073, .073, .062], n=n, sides=sides, shape=puff)
    a, t = np.tile(np.arange(sides) / sides * 2 * math.pi, n), np.repeat(np.linspace(0, 1, n), sides)
    A, B = a / (2 * math.pi) * 6, t * 8
    d = np.minimum.reduce([np.abs(((A + B * .5) % 1) - .5), np.abs(((A - B * .5) % 1) - .5), np.abs((B % 1) - .5)])
    ca = verts(sl)
    up_ = ramp(t, .10, .30); lo_ = ramp(t, .52, .72)
    add('coat', sl, mix(np.tile(COAT, (len(t), 1)), COATDEEP, .75 * np.exp(-(d / .03) ** 2)), **{'chest': 1 - up_, 'arm' + sd: up_ * (1 - lo_), 'fore' + sd: lo_})
    dr = (WRI - ELB) / np.linalg.norm(WRI - ELB)
    cu = tube('cuff', [(WRI + dr * k) * m for k in (-.030, -.012, .006, .022)], [.066, .080, .080, .062], n=24, sides=40, shape=lambda a, t: 1 + .012 * np.sin(a * 40))
    add('knit', cu, TRIM * .92, **{'fore' + sd: 1})
    # glove, sculpted along +x then turned onto the wrist
    def glove(p):
        d = join(ell(p, (.052, 0, .000), (.050, .040, .026)), cap(p, (.0, 0, 0), (.030, 0, 0), .034, .034), .03)
        for y, l, z in ((-.026, .050, 0), (.001, .056, .003), (.027, .048, 0)):
            b = V(.084, y, z); k = b + V(l * .52, y * .12, -.010); e = k + V(l * .30, 0, -.028)
            d = join(d, chain(p, [b, k, e], [.0180, .0175, .0160]), .012)
        th = [V(.028, -.030, -.002), V(.056, -.058, -.012), V(.082, -.064, -.026)]
        d = join(d, chain(p, th, [.019, .0175, .0155]), .020)
        for y in (-.026, .001, .027): d = cut(d, chain(p, [(.040, y, .030), (.074, y, .030)], .0022), .004)   # stitched ribs
        return d
    gl = clay('glove', glove, (-.05, -.10, -.075), (.16, .07, .055), .0036)
    cg = verts(gl)
    fg = ramp(cg[:, 0], .070, .100); tb_ = ramp(-cg[:, 1], .030, .052) * ramp(cg[:, 0], .02, .05) * (cg[:, 1] < -.03)
    bt = ramp(cg[:, 0], .005, .03)
    hcol = mix(np.tile(srgb('b98a55'), (len(cg), 1)), srgb('6e4527'), .6 * ramp(-cg[:, 2], .0, .03) + .5 * (1 - bt))
    xa = Vector(tuple(dr)); za = Vector((.62, 0, .55)); za = (za - xa * za.dot(xa)).normalized(); ya = za.cross(xa)
    M = Matrix((tuple(xa), tuple(ya), tuple(za))).transposed().to_4x4()
    gl.data.transform(Matrix.Translation(Vector(WRI + dr * .020)) @ M)
    if s < 0: gl.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); gl.data.flip_normals()
    add('leather', gl, hcol, **{'hand' + sd: 1 - fg, 'finger' + sd: fg})

# ---- legs and boots --------------------------------------------------------------------------------
for s, sd in ((-1, 'L'), (1, 'R')):
    crease = lambda a, t: 1 + .035 * np.sin(t * 34 + 2 * np.sin(a + 1)) * ramp(t, .25, .9) + .02 * np.sin(a * 3 + 5 * t)
    lg = tube('leg', [(s * .070, .010, .520), (s * .092, .008, .400), (s * .098, .004, .280), (s * .100, .010, .150)], [.105, .092, .080, .078], n=60, sides=40, shape=crease)
    z = verts(lg)[:, 2]; th = ramp(z, .245, .315)
    add('cloth', lg, TROUSER, **{'thigh' + sd: th, 'shin' + sd: 1 - th})
    def boot(p):
        d = join(cap(p, (0, .018, .175), (0, .022, .085), .066, .062), ell(p, (0, -.050, .062), (.069, .108, .052)), .055)
        d = join(d, ell(p, (0, -.105, .058), (.066, .062, .047)), .018)         # toe cap stands proud
        d = join(d, ball(p, (0, .062, .060), .050), .03)
        d = np.maximum(d, d + .0035 * np.exp(-((p[..., 1] + .072) / .003) ** 2))  # seam behind the toe
        d = cut(d, p[..., 2] - .026, .004)
        rim = np.sqrt((np.hypot(p[..., 0], p[..., 1] - .018) - .066) ** 2 + (p[..., 2] - .180) ** 2) - .0165
        return join(d, rim, .010)
    def sole(p):
        q2 = np.stack([p[..., 0], p[..., 1], np.zeros_like(p[..., 0])], -1)
        out = join(ell(q2, (0, -.068, 0), (.080, .108, .08)), ell(q2, (0, .042, 0), (.069, .078, .07)), .05)
        return -join(-out, -(np.abs(p[..., 2] - .017) - .017), .010)
    bo = clay('boot', boot, (-.10, -.20, 0), (.10, .14, .215), .0055); so = clay('sole', sole, (-.10, -.20, -.008), (.10, .14, .045), .0055, 1)
    cb = verts(bo); toe = ramp(-cb[:, 1], .066, .076)
    paint(bo, mix(np.tile(LEATHER, (len(cb), 1)), LEATHER2, .8 * toe + .6 * ramp(cb[:, 2], .160, .172)))
    st = tube('st', [(math.sin(t) * .073, .020 - math.cos(t) * .073 - .012 * (math.cos(t) > 0) * math.cos(t), .118 - .012 * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 20)], .014, n=70, sides=10, flat=.35, caps=False)
    bk = clay('bk', lambda p: cut(box(p, (0, 0, 0), (.017, .004, .019), .003), box(p, (0, 0, 0), (.010, .02, .012), .002), .002), (-.025, -.01, -.027), (.025, .01, .027), .0016, 1); move(bk, (.052, -.052, .110), (0, 0, 50))
    ank = []
    for ob, mt, cl in ((bo, 'leather', None), (so, 'rubber', SOLE), (st, 'leather', LEATHER2), (bk, 'brass', BRASS)):
        if s < 0 and mt == 'brass': move(ob, scale=(-1, 1, 1)); ob.data.flip_normals()
        c = verts(ob); f = 1 - ramp(c[:, 2], .085, .150); toe = ramp(-c[:, 1], .055, .105) * f
        move(ob, (s * .100, .0, 0), (0, 0, s * 9))
        add(mt, ob, cl, **{'shin' + sd: 1 - f, 'foot' + sd: f - toe, 'toe' + sd: toe})

# ---- the rack: four jars ---------------------------------------------------------------------------
Y = .285
rk = dict(chest=1)
def rod(pts, r=.0085, n=None): return add('brass', tube('rod', pts, r, n=n, sides=12), BRASS * .85, **rk)
def loop(w, zb, zt, y, r=.0085):
    k = .035
    pts = [(-w + k, y, zb), (0, y, zb), (w - k, y, zb), (w, y, zb + k), (w, y, (zb + zt) / 2), (w, y, zt - k), (w - k, y, zt), (0, y, zt), (-w + k, y, zt), (-w, y, zt - k), (-w, y, (zb + zt) / 2), (-w, y, zb + k), (-w + k, y, zb)]
    return add('brass', tube('loop', pts, r, n=120, sides=12, caps=False), BRASS * .85, **rk)
loop(.178, .475, .925, Y - .080)
for z in (.505, .700):
    add('leather', clay('shelf', lambda p: box(p, (0, Y, z), (.170, .080, .010), .008), (-.185, Y - .095, z - .02), (.185, Y + .095, z + .02), .004, 1), LEATHER, **rk)
    loop2 = [(-.172, Y - .08, z + .075), (-.172, Y + .06, z + .075), (-.150, Y + .083, z + .075), (0, Y + .086, z + .075), (.150, Y + .083, z + .075), (.172, Y + .06, z + .075), (.172, Y - .08, z + .075)]
    rod(loop2, .0062, 60)
    for x in (-.172, .172): rod([(x, Y + .05, z), (x, Y + .052, z + .04), (x, Y + .05, z + .078)], .0055)
add('leather', clay('backpad', lambda p: box(p, (0, Y - .098, .70), (.135, .026, .175), .024), (-.15, Y - .14, .51), (.15, Y - .06, .89), .005), LEATHER2, **rk)
for i, (x, z) in enumerate([(-.080, .512), (.080, .512), (-.080, .707), (.080, .707)]):
    g = lathe('jar', [(.001, 0), (.050, 0), (.062, .006), (.066, .020), (.066, .110), (.062, .128), (.048, .140), (.046, .152)], 40); move(g, (x, Y, z)); add(f'jar', g, V(1, 1, 1), **rk)
    cp = lathe('capj', [(.044, .140), (.053, .141), (.055, .146), (.055, .160), (.050, .167), (.020, .170), (.018, .176), (.022, .186), (.016, .194), (.0005, .196)], 40, lambda P, a: P * np.where((np.abs(P[..., 2:] - .152) < .009), 1 + .02 * np.sign(np.sin(a * 20))[None, :, None] * V(1, 1, 0), 1))
    move(cp, (x, Y, z)); add('brass', cp, BRASS, **rk)
    for j in range(7):  # oxygen travels in pairs
        t = j * 2.4; rr = .030 if j else 0; c0 = V(x + math.cos(t) * rr, Y + math.sin(t) * rr, z + .022 + j * .0145)
        ax_ = rng.normal(size=3); ax_ /= np.linalg.norm(ax_)
        o2 = clay('o2', lambda p: join(ball(p, tuple(ax_ * .0085), .0125), ball(p, tuple(-ax_ * .0085), .0125), .006), (-.024,) * 3, (.024,) * 3, .0032, 1)
        move(o2, tuple(c0)); add(f'oxygen{i}', o2, V(1, 1, 1), **rk)
roll = tube('roll', [(-.165, Y - .01, .962), (0, Y - .01, .966), (.165, Y - .01, .962)], [.044, .047, .046, .047, .044], n=70, sides=48, shape=lambda a, t: 1 + .035 * np.sin(a * 3 + t * 5) + .02 * np.sin(t * 90))
c = verts(roll); add('knit', roll, mix(np.tile(srgb('6d5a3c'), (len(c), 1)), srgb('8f7a4c'), (np.sin(c[:, 0] * 120) > .7).astype(float)), **rk)
for x in (-.095, .095): add('leather', tube('rs', [(x, Y - .01 + math.cos(t) * .051, .964 + math.sin(t) * .051) for t in np.linspace(0, 2 * math.pi, 14)], .012, n=40, sides=10, flat=.3, caps=False), LEATHER2, **rk)
# lantern on their right side
LX, LY, LZ = .222, Y - .03, .735
rod([(.178, Y - .08, .890), (.200, Y - .06, .915), (.222, Y - .035, .905), (.224, Y - .03, .880)], .006, 24)
for prof, mt, cl in (([(.0005, .066), (.010, .066), (.014, .060), (.030, .050), (.040, .036), (.042, .030), (.034, .028)], 'brass', BRASS), ([(.034, -.052), (.040, -.050), (.042, -.062), (.036, -.074), (.0005, -.076)][::-1], 'brass', BRASS),
                     ([(.032, -.052), (.037, -.030), (.038, 0), (.035, .029)], 'jar', V(1, 1, 1)), ([(.0005, -.034), (.012, -.030), (.017, -.012), (.013, .006), (.004, .022), (.0005, .026)], 'flame', V(1, 1, 1))):
    ob = lathe('lan', prof, 32); move(ob, (LX, LY, LZ)); add(mt, ob, cl, lantern=1)
for t in np.linspace(0, 2 * math.pi, 5)[:4]: add('brass', tube('lr', [(LX + math.cos(t) * .042, LY + math.sin(t) * .042, LZ + z) for z in (-.056, -.01, .034)], .0028, n=8, sides=8), BRASS, lantern=1)
add('brass', tube('lh', [(LX + math.cos(t) * .020, LY, LZ + .078 + math.sin(t) * .022) for t in np.linspace(-1.2, math.pi + 1.2, 12)], .003, n=30, sides=8), BRASS, lantern=1)

# ---- skeleton --------------------------------------------------------------------------------------
arm = bpy.data.armatures.new('rig'); rig = bpy.data.objects.new('courier', arm); bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
def bone(n, a, b, parent=None):
    e = arm.edit_bones.new(n); e.head = Vector(a); e.tail = Vector(b); e.use_deform = True
    if parent: e.parent = arm.edit_bones[parent]
bone('hips', (0, .01, .50), (0, .01, .60)); bone('spine', (0, .01, .60), (0, .01, .72), 'hips'); bone('chest', (0, .01, .72), (0, .01, .88), 'spine')
bone('neck', (0, .015, .90), (0, .015, .98), 'chest'); bone('head', (0, .015, .98), (0, .015, 1.30), 'neck')
for sd, e, s in (('L', EYE[0], -1), ('R', EYE[1], 1)):
    e = V(*e)
    bone('eye' + sd, e, e + V(0, -.05, 0), 'head'); bone('lid' + sd, e, e + V(0, -.05, 0), 'head')
    bone('brow' + sd, (s * .075, -.16, 1.20), (s * .075, -.20, 1.20), 'head')
    m = V(s, 1, 1)
    bone('arm' + sd, SHO * m, ELB * m, 'chest'); bone('fore' + sd, ELB * m, WRI * m, 'arm' + sd)
    dr = (WRI - ELB) / np.linalg.norm(WRI - ELB)
    bone('hand' + sd, WRI * m, (WRI + dr * .10) * m, 'fore' + sd); bone('finger' + sd, (WRI + dr * .105) * m, (WRI + dr * .16) * m, 'hand' + sd)
    bone('thigh' + sd, (s * .080, .010, .48), (s * .098, .004, .28), 'hips'); bone('shin' + sd, (s * .098, .004, .28), (s * .100, .015, .10), 'thigh' + sd)
    bone('foot' + sd, (s * .100, .015, .10), (s * .100, -.075, .03), 'shin' + sd); bone('toe' + sd, (s * .105, -.075, .03), (s * .110, -.15, .03), 'foot' + sd)
for i in range(5): bone(f'scarf{i + 1}', tail[i], tail[i + 1], f'scarf{i}' if i else 'chest')
bone('lantern', (.224, Y - .03, .845), (.224, Y - .03, .74), 'chest')
bpy.ops.object.mode_set(mode='OBJECT')

skin_keys = [o for o in parts['skin'] if o.data.shape_keys]
parts['face'] = skin_keys; parts['skin'] = [o for o in parts['skin'] if o not in skin_keys]
KEEP = dict(coat=.36, leather=.45, brass=.45, hair=.6, eye=.7, rubber=.6)
objs = []
for mat, obs in parts.items():
    ob = merge(mat, obs); ob.data.materials.clear(); ob.data.materials.append(bpy.data.materials.get('skin' if mat == 'face' else mat) or bpy.data.materials.new('skin' if mat == 'face' else mat))
    if mat in KEEP: m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = KEEP[mat]; apply(ob); ob.data.shade_smooth()
    ob.parent = rig; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = rig
    objs.append(ob)
if 'SHOW_KEY' in os.environ: parts['face'][0].data.shape_keys.key_blocks[os.environ['SHOW_KEY']].value = 1
print('TRIS', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs), {o.name: len(o.data.vertices) for o in objs})
