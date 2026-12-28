"""Vena Cava, street corner at dusk. x right, y away from the camera, z up, metres.
Paving = endothelial cells (the real lining, stretched along the flow). Verge = glycocalyx (their real
sugar fuzz). Towers = vessels with ringed walls. End of the street = the mouth of the right atrium."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
T0 = __import__('time').perf_counter()

# ---- the street line ---------------------------------------------------------------------------------
print('AT the street line', round(__import__('time').perf_counter() - T0, 1))
def mid(y): return -.0040 * np.maximum(y - 14, 0) ** 2 * (y < 200)
W2 = 3.6
# ground: road and both pavements in one piece, fine enough to hold baked light
xs = np.concatenate([np.linspace(-22, -7.2, 34), np.linspace(-7, 7, 176), np.linspace(7.2, 22, 34)])
ys = np.concatenate([np.linspace(-34, -14.2, 60), np.linspace(-14, 22, 380), np.linspace(22.2, 78, 170)])
X, Y = np.meshgrid(xs, ys); wx = X
kerb = ramp(np.abs(wx), W2, W2 + .10)
corner = ramp(Y, 14.6, 14.75) * (1 - ramp(Y, 19.2, 19.35)) * (X < 0)     # side street on the left
kerb = kerb * (1 - corner)
Z = .15 * kerb + .012 * noise(np.stack([X, Y, 0 * X], -1), .7) * 1
Pg = np.stack([X + mid(Y), Y, Z], -1)
g = grid('ground', Pg, wrap_u=False)
a = np.ravel(kerb)  # alpha: 0 road, 1 pavement; the browser blends its textures by this
add('ground', g, V(1, 1, 1), a)
for s in (-1, 1):  # kerb stones: a rounded lip
    runs = [(-14, 14.4), (19.6, 77)] if s < 0 else [(-14, 77)]
    for y0, y1 in runs:
        yy = np.linspace(y0, y1, int((y1 - y0) * 1.5)); pts = [(mid(y) + s * (W2 + .06), y, .115) for y in yy]
        if s < 0: pts = ([(mid(y0) - 9, y0 + .1, .115), (mid(y0) - W2 - .9, y0 + .08, .115)] if y0 > 0 else []) + pts + ([(mid(y1) - W2 - .9, y1 - .08, .115), (mid(y1) - 9, y1 - .1, .115)] if y1 < 50 else [])
        k = tube('kerb', pts, .105, n=len(pts) * 6, sides=12, flat=.8, shape=lambda a, t: 1 + .05 * np.sign(np.sin(t * len(pts) * 3.2)))
        c = verts(k); add('stone', k, CREAM[None] * (.62 + .14 * noise(c, 5, 3))[:, None])

# ---- towers ------------------------------------------------------------------------------------------
print('AT towers', round(__import__('time').perf_counter() - T0, 1))
def tower(cx, cy, r, h, seed, near=1, face=None, floors=None, start=3.6):
    q = np.random.default_rng(seed); nu = 128 if near > 1 else 80; nv = int(h * (7 if near > 1 else 4))
    lean = q.normal(0, .035, 2); sway = q.uniform(0, 6); wall = WALLS[seed % len(WALLS)]
    fl = floors or q.uniform(3.0, 3.5)
    ang = np.arange(nu) / nu * 2 * math.pi; z = np.linspace(0, h, nv)
    def R(a, z):
        base = 1 + .22 * np.exp(-z / 1.1) * (1 + .5 * np.sin(a * 7 + seed)) + .05 * np.sin(z * .33 + sway) - .10 * np.clip(z / h, 0, 1) ** 2
        ring = .030 * np.exp(-(((z - start + .55) % fl - fl * .5) / .13) ** 2) * (z > 1) + .012 * np.sin(z * 9)
        fold = .035 * np.sin(a * 5 + z * .10 + seed) + .016 * np.sin(a * 11 - z * .2)
        lip = .12 * np.exp(-((h - z) / .45) ** 2)
        return r * (base + ring + fold + lip)
    def S(a, z): a, z = np.broadcast_arrays(np.asarray(a, float), np.asarray(z, float)); rr = R(a, z); return np.stack([cx + lean[0] * z + .25 * np.sin(z * .12 + sway) + rr * np.cos(a), cy + lean[1] * z + rr * np.sin(a), z], -1)
    A, Zz = np.meshgrid(ang, z); P = S(A, Zz)
    ob = grid('tower', np.concatenate([P, S(ang, h)[None] * V(1, 1, 1) + (V(cx, cy, 0) + V(lean[0] * h, lean[1] * h, 0) - S(ang, h) * V(1, 1, 0))[None] * .16, S(ang, h - 2.0)[None] + (V(cx, cy, 0) - S(ang, h) * V(1, 1, 0))[None] * .22]))
    c = verts(ob); n1 = noise(c, .8, seed); n2 = noise(c, 3.1, seed + 1)
    col = mix(np.tile(wall, (len(c), 1)), wall * .45, np.clip(.35 + .5 * n1, 0, 1) * .7)
    col = mix(col, srgb('c98a6a'), np.clip(n2 - .35, 0, 1) * .5)                                   # worn patches
    col = mix(col, srgb('3a1a24'), np.exp(-c[:, 2] / .7) * .75)                                       # damp foot
    band = np.exp(-(((c[:, 2] - start + .55) % fl - fl * .5) / .14) ** 2) * (c[:, 2] > 1); col = mix(col, CREAM * .75, band * .75)
    add('wall', ob, col)
    # windows on the sides you can see
    f0 = face if face is not None else math.atan2(-6 - cy, 0 - cx)
    for k, zc in enumerate(np.arange(start + .75, h - 1.4, fl)):
        nw = max(3, int(r * 1.35))
        for i in range(nw):
            a = f0 + (i - (nw - 1) / 2) * (2.5 / nw) + (.09 * (-1) ** k)
            if q.random() < .10: continue
            P0 = S(a, zc); N = np.cross(S(a + .01, zc) - P0, S(a, zc + .01) - P0); N[2] *= .3
            if near: window(P0, N, q.uniform(.40, .52), q.uniform(.68, .86), float(q.random() < .62) * q.uniform(.5, 1), q.random())
        if near > 1 and k % 2 == 1:  # a balcony rail round part of a floor
            aa = np.linspace(f0 - 1.0, f0 + .7, 26); base = S(aa, zc - 1.25); out = base - V(cx + lean[0] * zc, cy + lean[1] * zc, 0); out[:, 2] = 0; out /= np.linalg.norm(out, axis=1)[:, None]
            slab = np.stack([base - out * .2, base + out * .62, base + out * .66 - V(0, 0, .06), base + out * .60 - V(0, 0, .14), base - out * .2 - V(0, 0, .30)], 1)
            s = grid('slab', slab, wrap_u=True, caps=True); s.data.flip_normals(); add('stone', s, CREAM * .72)
            add('iron', tube('rail', list(base + out * .58 + V(0, 0, .62)), .028, n=80, sides=8), IRON)
            for i in range(0, 26):
                b = base[i] + out[i] * .58; add('iron', tube('bal', [b, b + V(0, 0, .2) + out[i] * .07, b + V(0, 0, .45) - out[i] * .02, b + V(0, 0, .62)], .014, n=8, sides=6), IRON)
    # it ends the way vessels do: by branching
    for i in range(3 if near else 2):
        a = q.uniform(0, 6.28); b = S(a, h - 1.6) * .55 + V(cx + lean[0] * h, cy + lean[1] * h, h - 1.2) * .45
        d = V(math.cos(a), math.sin(a), 0); L = q.uniform(2.5, 5)
        t = tube('br', [b, b + d * .5 + V(0, 0, L * .35), b + d * 1.6 + V(0, 0, L * .75), b + d * 2.1 + V(0, 0, L * 1.2)], [r * .34, r * .24, r * .20, r * .25], n=30, sides=24, shape=lambda a, s: 1 + .05 * np.sin(s * 40) + .04 * np.sin(a * 5))
        add('wall', t, wall * .8)
    return S

L1 = tower(-9.4, 8.2, 4.4, 17, 2, 2, face=-.35, start=5.0)
tower(-10.0, 26.0, 4.6, 24, 1, 1, face=-.7); tower(9.9, 5.2, 4.2, 15, 4, 2, face=math.pi + .15)
tower(-13.6, -.4, 4.0, 14, 9, 1, face=-.1); tower(14.2, -2.6, 4.2, 18, 8, 1, face=math.pi + .1)
tower(10.6, 24, 4.6, 21, 0, 1, face=math.pi + .8); tower(8.4, 38, 4.4, 30, 3, 1, face=math.pi + 1.0); tower(-14.5, 40, 5, 33, 5, 1, face=-.9)
for i, (x, y, r, h) in enumerate([(4.5, 52, 5, 26), (-21, 55, 6, 40), (-24, 12, 5, 27), (25, 11, 6, 30), (20, 32, 6, 38), (-26, 32, 6, 36), (3, 66, 5, 34), (-30, 66, 7, 30), (-9.5, -9, 5, 20), (10, -10, 5, 18), (17, 52, 7, 44)]):
    tower(x, y, r, h, 20 + i, 0 if y > 45 or abs(x) > 16 else 1)
tower(-1.2, -23, 5.2, 23, 41, 1, face=math.pi / 2); tower(12.5, -25, 5, 28, 42, 1, face=math.pi * .62); tower(-14.5, -24, 5, 26, 43, 1, face=math.pi * .36)

# ---- the repair shop on the corner -------------------------------------------------------------------
print('AT the repair shop on the corne', round(__import__('time').perf_counter() - T0, 1))
def shop():
    a0 = -.62; c = L1(a0, 1.5); N = V(math.cos(a0), math.sin(a0), 0); R, U, N = basis(N); O = V(c[0], c[1], .15) - N * .25
    def at(ob, mat, col, al=1.0): put(ob, O, R, U, N); return add(mat, ob, col, al)
    w = 2.15
    arc = lambda x: .95 * (1 - (abs(x) / 2.6) ** 2.6) + .25                      # bay pushes out in the middle
    # stall riser with panels, counter, glazing, fascia
    xs = np.linspace(-w, w, 60)
    def sheet(y0, y1, out, n=8, prof=lambda t: 0): return grid('s', np.array([[(x, y0 + (y1 - y0) * t, arc(x) + out + prof(t)) for x in xs] for t in np.linspace(0, 1, n)]), wrap_u=False)
    at(sheet(0, .78, 0, 12, lambda t: .03 * math.sin(t * math.pi)), 'wood', srgb('6d2f2c'))
    for x in np.linspace(-w + .35, w - .35, 6): at(solid((x, .40, arc(x) + .03), (.22, .24, .02), .015), 'wood', srgb('85403a'))
    at(tube('ct', [(x, .82, arc(x) + .05) for x in xs[::4]], .075, n=70, sides=12, flat=.7), 'wood', srgb('8a5a3a'))
    at(tube('fa', [(x, 2.62, arc(x) + .02) for x in xs[::4]], .15, n=70, sides=14, flat=1.0), 'wood', srgb('5a2524'))
    at(tube('fa', [(x, 2.80, arc(x) + .08) for x in xs[::4]], .06, n=70, sides=10), 'stone', CREAM * .8)
    gl = sheet(.85, 2.52, -.03, 6); u = verts(gl); uv = np.stack([(u[:, 0] + w) / (2 * w), (u[:, 1] - .85) / 1.67], 1)
    ob = at(gl, 'window', V(1, .37, .99)); t = ob.data.attributes.new('uvw', 'FLOAT2', 'POINT'); t.data.foreach_set('vector', uv.ravel().astype(np.float32))
    for x in np.linspace(-w, w, 7): at(tube('mu', [(x, .82, arc(x)), (x, 1.7, arc(x) + .015), (x, 2.6, arc(x))], .032, n=8, sides=8), 'wood', srgb('6d2f2c'))
    at(tube('mu', [(x, 2.08, arc(x)) for x in xs[::4]], .022, n=60, sides=8), 'wood', srgb('6d2f2c'))
    # striped awning, sagging between its ribs
    P = np.array([[(x * (1 + .10 * t), 2.98 - .62 * t - .05 * math.sin(t * math.pi) - .035 * abs(math.sin(x * 4.4)) * t, arc(x) + .05 + 1.15 * t) for x in np.linspace(-w, w, 122)] for t in np.linspace(0, 1, 14)])
    fr = P[-1:] + V(0, -.16, .015) - V(0, 1, 0) * (.055 * np.abs(np.sin(np.linspace(-w, w, 122) * 4.4 * 1.0)))[None, :, None]
    aw = grid('aw', np.concatenate([P, fr])[::-1], wrap_u=False)
    sx = np.tile(np.linspace(-w, w, 122), 15); m = aw.modifiers.new('t', 'SOLIDIFY'); m.thickness = .015
    cc = mix(np.tile(srgb('e2cba2'), (len(sx), 1)), srgb('9a2a2a'), (np.sin(sx * 8.8 + .8) > 0).astype(float)); apply(aw); n = len(aw.data.vertices); at(aw, 'cloth', np.resize(cc, (n, 3)))
    for x in (-w * 1.02, w * 1.02): at(tube('arm', [(x, 2.05, arc(w) + .05), (x * 1.04, 2.2, arc(w) + .7), (x * 1.08, 2.36, arc(w) + 1.1)], .018, n=12, sides=8), 'iron', IRON)
    # goods outside: crates of jars, a barrel, a leaning ladder
    for (x, y, z, ry) in ((-1.55, .22, 1.75, .2), (-1.50, .60, 1.72, -.12), (-.72, .22, 2.02, -.3), (1.75, .22, 1.75, .5)):
        P2 = O + R * x + N * z + U * (y - .0); r2 = R * math.cos(ry) + N * math.sin(ry); n2 = N * math.cos(ry) - R * math.sin(ry)
        for q in range(3):
            for e in (-1, 1):
                o = solid((0, -.12 + q * .115, e * .22), (.32, .047, .014), .008); put(o, P2, r2, U, n2); add('wood', o, srgb('8a5c3c') * rng.uniform(.7, 1.1))
                o = solid((e * .32, -.12 + q * .115, 0), (.014, .047, .23), .008); put(o, P2, r2, U, n2); add('wood', o, srgb('8a5c3c') * rng.uniform(.7, 1.1))
        o = solid((0, -.17, 0), (.32, .015, .22), .008); put(o, P2, r2, U, n2); add('wood', o, srgb('6a4430'))
        if y < .5 and x < -1.52: continue
        for i in range(3):
            for j in range(2):
                o = lathe('j', [(.001, 0), (.075, 0), (.085, .02), (.085, .20), (.06, .235), (.06, .26), (.001, .262)], 18); o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); put(o, P2 + r2 * (-.2 + .2 * i) + n2 * (-.1 + .2 * j) + U * -.15, r2, U, n2); add('stone', o, [srgb('c9a06a'), srgb('9c5a48'), srgb('d8c0a0')][(i + j) % 3])
    # hanging sign: a plaster cross on a bracket
    S0 = O + R * 2.55 + U * 3.35 + N * .3
    for pts, r in (([S0, S0 + N * .5 + U * .12, S0 + N * 1.15 + U * .02], .024), ([S0 - U * .5, S0 + N * .35 - U * .10, S0 + N * .75 + U * .06], .016)): add('iron', tube('bk', pts, r, n=16, sides=8), IRON)
    C = S0 + N * .85 - U * .48
    for ang in (.7, -.7):
        o = clay('pl', lambda p: box(p, (0, 0, 0), (.36, .125, .035), .034), (-.4, -.16, -.06), (.4, .16, .06), .018, 1); o.data.transform(Matrix.Rotation(ang, 4, 'Z')); put(o, C, N, U, -R); add('stone', o, srgb('e3c39a') if ang > 0 else srgb('d9ae84'))
    for e in (-.12, .12): add('iron', tube('ch', [C + N * e + U * .2, C + N * e + U * .5], .008, n=4, sides=6), IRON)
    lamps.append((O + U * 2.25 + N * 1.75, 90, (1, .62, .30), .5))
shop()

# ---- street furniture --------------------------------------------------------------------------------
print('AT street furniture', round(__import__('time').perf_counter() - T0, 1))
lamp(-4.25, 2.0, 1); lamp(4.35, 9.2, -1); lamp(-4.35 + mid(21), 21, 1); lamp(4.3 + mid(30), 30, -1); lamp(-4.3 + mid(38), 38, 1); lamp(4.35, -3.5, -1); lamp(4.3 + mid(47), 47, -1); lamp(-4.35, -8.6, 1); lamp(3.9, -14.5, -1)
bench(4.95, 1.0, -math.pi / 2)
# post box: the shape of a cell taking something in
pb = lathe('pb', [(.0005, 0), (.24, 0), (.26, .05), (.21, .10), (.205, .95), (.25, 1.0), (.255, 1.06), (.21, 1.18), (.10, 1.27), (.0005, 1.29)], 40); move(pb, (-4.45, -.4, .15)); add('paint', pb, srgb('8c1e20'))
sl = solid((0, 0, 0), (.02, .12, .022), .015); move(sl, (-4.245, -.4, .15 + .88)); add('iron', sl, IRON * .4); sl = solid((0, 0, 0), (.012, .15, .012), .008); move(sl, (-4.24, -.4, .15 + .925)); add('brass', sl, BRASS)
for x, y, r_, h_ in ((5.2, 6.9, .30, .78), (5.75, 7.2, .28, .72), (5.45, 7.55, .26, .55)):  # plasma drums
    b = lathe('dr', [(.0005, 0), (r_ * .88, 0), (r_ * .9, .04), (r_, h_ * .35), (r_, h_ * .65), (r_ * .9, h_ - .04), (r_ * .84, h_), (r_ * .82, h_ - .05), (.0005, h_ - .05)], 36, lambda P, a: P * (1 + .012 * np.sign(np.sin(a * 11)))[None, :, None] ** V(1, 1, 0)); move(b, (x, y, .15)); add('wood', b, srgb('7a4a32'))
    for q in (.2, .5, .8): add('brass', tube('hp', [(x + math.cos(t) * r_ * (1.03 if q == .5 else .985), y + math.sin(t) * r_ * (1.03 if q == .5 else .985), .15 + h_ * q) for t in np.linspace(0, 2 * math.pi, 16)], .018, n=36, sides=6, flat=.4, up=(0, 0, 1)), BRASS * .6)

# ---- the line overhead, and its pier with the station door -------------------------------------------
print('AT the line overhead, and its p', round(__import__('time').perf_counter() - T0, 1))
def TR(x): return V(x, 17.2 + 6 * ramp(abs(x - 2.0), 8, 34), 8.6)   # straight past the platform, then away between the towers
tk = np.array([TR(x) for x in np.linspace(47, -48, 96)]); deck(tk)
for r_, w_ in ((3.3, .55), (3.9, .7)): add('wall', tube('ring', [(-44.5, 23.2 + math.cos(t) * r_, 10.4 + math.sin(t) * r_) for t in np.linspace(0, 2 * math.pi, 30)], w_, n=90, sides=16, up=(1, 0, 0), shape=lambda a, t: 1 + .1 * np.sin(t * 60)), srgb('9a4a44'))
add('stone', mesh('dark', [(-45.4, 23.2 + math.cos(t) * 3.5, 10.4 + math.sin(t) * 3.5) for t in np.linspace(0, 2 * math.pi, 40, endpoint=False)], [tuple(range(40))]), V(.004, .001, .002))
with placed(Matrix.Translation(Vector((0, 18.75, 9.35)))): station()
for sx, sy, rr in ((6.35, 16.9, 1.35), (-5.6, 17.0, 1.05), (-17.5, 19.7, 1.2)):
    tz = np.linspace(0, 8.1, 50)
    k = tube('pier', [(sx, sy, z) for z in (0, 2, 4, 6, 8.0)], [rr * 1.25, rr, rr * .86, rr * .95, rr * 1.7], n=70, sides=56, shape=lambda a, s: 1 + .06 * np.cos(a * 8) + .03 * np.exp(-(((s * 9) % 1 - .5) / .1) ** 2)); c = verts(k)
    if sx > 0:  # flat where the station door stands, or the foot would push through it
        n = V(-.55, -.83, 0) / math.hypot(.55, .83); d = c - V(6.35, 16.9, 0); f = d @ n; w = np.abs(d @ V(n[1], -n[0], 0)); hit = (f > 1.5) & (w < 1.0) & (c[:, 2] < 2.75); c[hit] -= n * (f[hit] - 1.5)[:, None]; k.data.vertices.foreach_set('co', c.ravel().astype(np.float32)); k.data.update()
    add('wall', k, mix(np.tile(srgb('a4584c'), (len(c), 1)), srgb('4a222c'), np.clip(.4 + .5 * noise(c, 1.7, 5) + .6 * np.exp(-c[:, 2]), 0, 1) * .7))
door((6.35, 16.9, .15), (-.55, -.83, 0))
add('wall', solid((-1.2, -17.45, 1.35), (1.12, 1.2, 1.5), .25), srgb('a4584c') * .8); door((-1.2, -17.86, .02), (0, 1, 0))       # the way up to the terrace

# strings of small lamps and washing across the street
string((-5.0, 6.0, 6.4), (5.6, 7.4, 6.9), 1.0, 13, 'lamp'); string((-5.4, 10.6, 7.8), (6.0, 7.6, 8.6), .8, 8, 'wash'); string((-6, 24, 8), (6.6, 25.5, 8.4), 1.2, 13, 'lamp'); string((-9.5, 34, 11), (3.2, 35, 10.6), 1.2, 9, 'wash')

# thin vessels climbing the walls
def creep(S, a, z, n, r, depth=0, dirn=None):
    dirn = dirn if dirn is not None else math.pi / 2; pts = []
    for _ in range(n):
        p = S(a, z); q = S(a + .01, z); nn = np.cross(q - p, S(a, z + .01) - p); nn /= np.linalg.norm(nn); pts.append(p + nn * (r * .8 + .01)); dirn += rng.normal(0, .30); dirn += (math.pi / 2 - dirn) * .08
        a += math.cos(dirn) * .055; z = max(z + math.sin(dirn) * .26, .2)
        if depth < 3 and rng.random() < .22 and len(pts) > 2: creep(S, a, z, int(n * .6), r * .62, depth + 1, dirn + rng.choice([-1, 1]) * .8)
    clear = next((i for i, p in enumerate(pts) if min(math.hypot(np.linalg.norm((p - w)[:2]) / .72, (p - w)[2] / 1.05) for w in windows) < 1), len(pts)); pts = pts[:clear]
    if len(pts) > 2: add('vein', tube('v', pts, [r, r * .75, r * .35], n=len(pts) * 3, sides=7), srgb('7a1420') if depth < 2 else srgb('a0302c'))
for a in (-1.42, -1.08, -.10, .16, .42): creep(L1, a, .2, 40, .055)

# glycocalyx: tufts along kerbs, walls and pier feet
def tuft(x, y, z, n, s, h):
    for _ in range(n): blades.append((V(x + rng.normal(0, s), y + rng.normal(0, s), z), h * rng.uniform(.5, 1.3), 0))
for _ in range(330):
    s = rng.choice([-1, 1]); y = rng.uniform(-8, 40); x = s * (W2 + .20 + abs(rng.normal(0, .05)))
    if s < 0 and 14 < y < 20: continue
    tuft(x + mid(y), y, .14, rng.integers(5, 16), .06, .15)
for (cx, cy, r) in ((-9.4, 8.2, 5.3), (9.9, 5.2, 5.0), (6.35, 16.9, 1.75), (-5.6, 17, 1.4), (10.6, 24, 5.4), (-10, 26, 5.4)):
    for _ in range(int(r * 24)):
        a = rng.uniform(0, 6.28); x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
        if abs(x - mid(y)) < W2 or abs(x) > 9 or (math.hypot(x + 5.2, y - 5.4) < 2.0) or math.hypot(x - 5.45, y - 15.5) < 1.15: continue
        tuft(x, y, .13, rng.integers(8, 26), .14, .30)
fuzz()

# ---- the vessel we are inside, and its mouth into the heart ------------------------------------------
print('AT the vessel we are inside, an', round(__import__('time').perf_counter() - T0, 1))
yy = np.linspace(-46, 84, 150); aa = np.arange(160) / 160 * 2 * math.pi
def vault(a, y):
    end = ramp(y, 58, 84); r = 47 * (1 - .60 * end)
    r = r * (1 + .025 * np.sin(y * .75 + .8 * np.sin(a * 3)) + .03 * np.sin(a * 9 + y * .02) + .012 * np.sin(a * 23) + .05 * np.exp(-(((y + 3) % 17 - 8.5) / 1.1) ** 2))
    return np.stack([mid(np.minimum(y, 78)) + np.cos(a) * r, y * np.ones_like(a), 10 * (1 - end * .1) + np.sin(a) * r * .92], -1)
A, Yy = np.meshgrid(aa, yy); vt = grid('vault', vault(A, Yy)); c = verts(vt); add('wall', vt, mix(np.tile(srgb('8a3c42'), (len(c), 1)), srgb('40141f'), np.clip(.5 + .6 * noise(c, .12, 4), 0, 1)))
def mouth_ring(r, y, w, col, m): return add(m, tube('ring', [(mid(78) + math.cos(t) * r, y + .8 * math.sin(t * 5), 8.8 + math.sin(t) * r * .92) for t in np.linspace(0, 2 * math.pi, 50)], w, n=200, sides=20, up=(0, 1, 0), shape=lambda a, t: 1 + .16 * np.sin(t * 2 * math.pi * 22) + .07 * np.sin(a * 5 + t * 60)), col)
for i, (r, y, w) in enumerate(((20.5, 80, 2.4), (18.0, 84, 2.0), (16.2, 88, 1.7))): mouth_ring(r, y, w, srgb(('b0584a', 'c8705a', 'dc8c6c')[i]), 'wall')
sun = mesh('sun', [(mid(78) + math.cos(t) * 21, 97, 8.8 + math.sin(t) * 20) for t in aa[::4]], [tuple(range(40))]); add('sun', sun, V(1, .56, .30), 1)

objs = finish()
VIEWS = dict(main=((1.2, -6.5, 1.9), (-.6, 12, 3.6), 26), shop=((1.0, .2, 1.7), (-5.4, 6.2, 1.9), 28), door=((-.6, 8.5, 1.6), (6.3, 16.5, 3.0), 28), up=((0, -2, 1.5), (-1, 12, 9), 20), platform=((-6.0, 20.6, 11.1), (3.5, 19.5, 10.3), 22), heartward=((5.5, 19.5, 11.0), (-10, 60, 10), 22))
