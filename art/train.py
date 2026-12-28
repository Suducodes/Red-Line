"""The Red Line train. y = the way it travels, x right, z = 0 at the rail heads, metres. Part names: piece@material.
Carriage = a stack of discs: in slow blood red cells really do stack like coins (rouleaux). Nose = one such cell
seen from the front, thick at the rim and dished in the middle. Pieces: body, nose, end, doorF, doorB."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import *
RED, DARK, PALE, ROOF = srgb('a01c1c'), srgb('6a1218'), srgb('e6cda4'), srgb('54202c')
FLOOR, HALF, BAY = .55, 4.5, 1.25                       # floor height, half length of the glazed part, window spacing
_c = spline([(1.16, .40), (1.36, .66), (1.45, 1.10), (1.46, 1.70), (1.38, 2.25), (1.18, 2.72), (.82, 3.02), (.40, 3.15), (0, 3.18)], 400)
_a = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(_c, axis=0), axis=1))]); TOP = _a[-1]
arc = lambda z: float(np.interp(z, _c[:, 1], _a))       # height -> distance along the wall
def C(a): return np.stack([np.interp(a, _a, _c[:, 0]), np.interp(a, _a, _c[:, 1])], -1)
def wall(y, a, off=0, s=1):
    """A point on the side of the carriage: y along it, a up the wall, off = outwards. Each bay swells like a disc."""
    y, a = np.broadcast_arrays(np.asarray(y, float), np.asarray(a, float)); p = C(a); d = C(a + .01) - C(a - .01); n = np.stack([d[..., 1], -d[..., 0]], -1); n /= np.linalg.norm(n, axis=-1)[..., None]
    p = p + n * np.asarray(off)[..., None]; return np.stack([p[..., 0] * s, y, p[..., 1]], -1)
def swell(y):
    e = np.abs(y); q = np.where(e < .75, e / .75, np.abs((e - .75) % BAY - BAY / 2) / (BAY / 2)); return .075 * np.sqrt(np.clip(1 - q ** 4, 0, 1)) * (e < HALF + .001)
def facing(ob, out):
    """Makes the sheet face `out` (a function of its points)."""
    c = verts(ob); n = np.empty(len(c) * 3); ob.data.vertices.foreach_get('normal', n)
    if np.sum(n.reshape(-1, 3) * out(c)) < 0: ob.data.flip_normals()
    return ob
axis = lambda c: (c - V(0, 0, 1.75)) * V(1, 0, 1)
def panel(piece, mat, col, y0, y1, a0, a1, s, inside, ny=12, na=10):
    Y, A = np.meshgrid(np.linspace(y0, y1, ny), np.linspace(a0, a1, na)); P = wall(Y, A, -.085 if inside else swell(Y), s)
    return add(f'{piece}@{mat}', facing(grid('p', P, wrap_u=False), (lambda c: -axis(c)) if inside else axis), col)
def holed(piece, mat, col, y0, y1, a0, a1, cy, ca, hw, hh, s, inside, off=0, bulge=True):
    """The same with a rounded window cut out."""
    t = np.linspace(0, 2 * math.pi, 56, endpoint=False); e = np.stack([np.sign(np.cos(t)) * np.abs(np.cos(t)) ** .62 * hw, np.sign(np.sin(t)) * np.abs(np.sin(t)) ** .62 * hh], -1)
    k = np.minimum(np.where(e[:, 0] > 0, (y1 - cy) / np.maximum(e[:, 0], 1e-6), (cy - y0) / np.maximum(-e[:, 0], 1e-6)), np.where(e[:, 1] > 0, (a1 - ca) / np.maximum(e[:, 1], 1e-6), (ca - a0) / np.maximum(-e[:, 1], 1e-6)))
    R = [e + (e * k[:, None] - e) * q for q in (0, .25, .6, 1)]
    for c in ((y0, a0), (y0, a1), (y1, a0), (y1, a1)): R[3][np.argmin(np.hypot(R[3][:, 0] + cy - c[0], R[3][:, 1] + ca - c[1]))] = (c[0] - cy, c[1] - ca)
    P = np.array([wall(cy + r[:, 0], ca + r[:, 1], off + (-.085 if inside else swell(cy + r[:, 0]) if bulge else 0), s) for r in R])
    add(f'{piece}@{mat}', facing(grid('h', P), (lambda c: -axis(c)) if inside else axis), col); return e
def framed(piece, e, cy, ca, s, off=.02):
    ring = lambda k, o: [tuple(p) for p in wall(cy + e[::2, 0] * k, ca + e[::2, 1] * k, o, s)]; ring2 = lambda k, o: ring(k, o) + ring(k, o)[:1]
    add(f'{piece}@brass', tube('f', ring2(1.0, off), .030, n=72, sides=8), BRASS); add(f'{piece}@wood', tube('f', ring2(1.0, off - .075), .036, n=60, sides=8, flat=1.3), srgb('6a3426'))
    g = np.concatenate([[(0, 0)], e * .55, e]); n = len(e); P = wall(cy + g[:, 0], ca + g[:, 1], off - .02, s)
    f = [(0, i + 1, (i + 1) % n + 1) for i in range(n)] + [(i + 1, i + 1 + n, (i + 1) % n + 1 + n, (i + 1) % n + 1) for i in range(n)]; add(f'{piece}@pane', facing(mesh('g', P, f), axis), V(1, 1, 1))

SILL, HEAD, FOOT = arc(1.22), arc(2.70), arc(.40); WC, WH = (SILL + HEAD) / 2, (HEAD - SILL) / 2 - .06
print('TRAIN window', C(np.array([WC - WH, WC + WH])))
BAYS = [e * (.75 + BAY * (k + .5)) for e in (-1, 1) for k in range(3)]
for s in (-1, 1):
    for c in BAYS:
        y0, y1 = c - BAY / 2, c + BAY / 2
        for inside in (0, 1):
            panel('body', 'wood' if inside else 'paint', srgb('70382a') if inside else RED, y0, y1, arc(FLOOR) - .05 if inside else FOOT, SILL, s, inside)
            e = holed('body', 'enamel' if inside else 'paint', PALE * (.82 if inside else .9), y0, y1, SILL, HEAD, c, WC, BAY / 2 - .10, WH, s, inside)
            panel('body', 'enamel' if inside else 'paint', PALE * .8 if inside else ROOF, y0, y1, HEAD, TOP, s, inside)
        framed('body', e, c, WC, s, .05)
    # brass bands in the grooves between the discs
    for y in [e * (.75 + BAY * k) for e in (-1, 1) for k in range(4)]:
        add('body@brass', tube('bd', [tuple(p) for p in wall(np.full(16, y), np.linspace(FOOT, TOP, 16), .012, s)], .026, n=60, sides=6), BRASS * .9)
        add('body@wood', tube('bd', [tuple(p) for p in wall(np.full(16, y), np.linspace(arc(FLOOR), TOP, 16), -.10, s)], .040, n=50, sides=8), srgb('6a3426'))
    for z, r, off in ((1.16, .020, .085), (.44, .045, .03)):
        for q in (-1, 1): add('body@brass', tube('ln', [tuple(p) for p in wall(q * np.linspace(.80, HALF - .02, 18), np.full(18, arc(z)), off, s)], r, n=60, sides=6), BRASS)
    # over the door: roof and lintel, and a door that never opens on the left
    DH = arc(2.62)
    for inside in (0, 1): panel('body', 'enamel' if inside else 'paint', PALE * .8 if inside else ROOF, -.75, .75, DH, TOP, s, inside)
    fr = [tuple(p) for p in np.concatenate([wall(np.full(12, -.75), np.linspace(arc(.46), DH, 12), .03, s), wall(np.linspace(-.6, .6, 6), np.full(6, DH + .02), .03, s), wall(np.full(12, .75), np.linspace(DH, arc(.46), 12), .03, s)])]
    add('body@brass', tube('df', fr, .045, n=120, sides=8), BRASS)
    for q, nm in ((-1, 'doorB'), (1, 'doorF')):
        piece = nm if s > 0 else 'body'; y0, y1 = (0.004, .74) if q > 0 else (-.74, -.004); c = (y0 + y1) / 2; o = .085 if s > 0 else .0
        for inside in (0, 1):
            for a0, a1, col in ((arc(.50), SILL, RED if not inside else srgb('8a4a34')),):
                Y, A = np.meshgrid(np.linspace(y0, y1, 5), np.linspace(a0, a1, 8)); add(f'{piece}@' + ('wood' if inside else 'paint'), facing(grid('d', wall(Y, A, o - .045 * inside, s), wrap_u=False), (lambda c: -axis(c)) if inside else axis), col)
            e = holed(piece, 'enamel' if inside else 'paint', PALE * .85, y0, y1, SILL, DH, c, (SILL + DH) / 2, .27, (DH - SILL) / 2 - .09, s, inside, o + (.04 if inside else 0), False)
        framed(piece, e, c, (SILL + DH) / 2, s, o + .02)
        add(f'{piece}@brass', tube('hd', [tuple(p) for p in wall(np.full(4, q * .085), np.linspace(arc(1.0), arc(1.5), 4), o + .05, s)], .016, n=14, sides=6), BRASS)

# ---- floor, roof line, underneath ----
nx, ny = 61, 60; X, Y = np.meshgrid(np.linspace(-1.36, 1.36, nx), np.linspace(-5.0, 5.0, ny)); f = grid('fl', np.stack([X, Y, 0 * X + FLOOR], -1), wrap_u=False); facing(f, lambda c: V(0, 0, 1) + 0 * c)
b = np.floor((verts(f)[:, 0] + 1.36) / .136); add('body@boards', f, (srgb('a06a44')[None] * (.72 + .28 * np.sin(b * 37.7) ** 2)[:, None]))
add('body@iron', solid((0, 0, .47), (1.12, 5.0, .07), .02), IRON * .6)
for s in (-1, 1): add('body@brass', tube('tr', [(s * 1.30, y, FLOOR + .01) for y in np.linspace(-.72, .72, 4)], .04, n=16, sides=6, flat=.4), BRASS)
add('body@stone', tube('rf', [(0, y, 3.215) for y in np.linspace(-4.6, 4.6, 8)], .10, n=150, sides=12, flat=.6, shape=lambda a, t: 1 + .18 * np.sin(t * 9.2 / .31 * math.pi)), ROOF * 1.5)
for yb in (-3.25, 3.25):
    for ya in (-.62, .62):
        for s in (-1, 1):
            w = lathe('wh', [(.0005, -.07), (.10, -.075), (.12, -.05), (.27, -.03), (.30, -.05), (.355, -.05), (.36, .02), (.40, .035), (.40, .06), (.10, .05), (.0005, .05)][::1], 30); w.data.transform(Matrix.Rotation(-s * math.pi / 2, 4, 'Y')); move(w, (0, 0, 0), scale=.60); move(w, (s * .74, yb + ya, .24)); add('body@iron', w, IRON * .8)
        add('body@iron', tube('ax', [(-.8, yb + ya, .24), (0, yb + ya, .24), (.8, yb + ya, .24)], .04, n=6, sides=10), IRON * .7)
    for s in (-1, 1):
        add('body@iron', solid((s * .90, yb, .28), (.045, 1.05, .07), .03), IRON); add('body@brass', tube('sp', [(s * .90 + .06 * math.cos(q), yb + .06 * math.sin(q), .30 + q * .0045) for q in np.linspace(0, 12 * math.pi, 73)][:60], .014, n=150, sides=5), BRASS * .8)
        for ya in (-.62, .62): add('body@brass', move(lathe('hb', [(.0005, -.05), (.10, -.05), (.10, .03), (.06, .06), (.0005, .065)], 16), (s * .93, yb + ya, .26), (0, s * 90, 0)), BRASS * .7)

# ---- inside: benches, poles, straps, lamps, the enamel line map ----
for s in (-1, 1):
    for q in (-1, 1):
        ya, yb = q * 1.02, q * 4.42; ym, hl = (ya + yb) / 2, abs(yb - ya) / 2
        for k in range(5): add('body@wood', solid((s * (.84 + k * .092), ym, FLOOR + .47 - .012 * abs(k - 1.4)), (.040, hl, .017), .010), srgb('9a5c3a') * (.9 + .12 * (k % 2)))
        for k in range(3): add('body@wood', solid((s * (1.265 + .018 * k), ym, FLOOR + .57 + k * .075), (.014, hl, .031), .009), srgb('9a5c3a') * (.9 + .12 * (k % 2)))
        for y in np.linspace(ya, yb, 4): add('body@iron', tube('lg', [(s * .90, y, FLOOR), (s * .87, y, FLOOR + .2), (s * .84, y, FLOOR + .42), (s * 1.0, y, FLOOR + .435), (s * 1.24, y, FLOOR + .42)], .020, n=20, sides=8), IRON)
        add('body@brass', tube('ar', [(s * 1.26, ya - q * .05, FLOOR + .45), (s * 1.24, ya - q * .05, FLOOR + .80), (s * 1.02, ya - q * .05, FLOOR + .86), (s * .84, ya - q * .05, FLOOR + .74), (s * .83, ya - q * .05, FLOOR + .45)], .018, n=36, sides=8), BRASS)
        add('body@brass', tube('po', [(s * .66, q * .92, FLOOR), (s * .66, q * .92, 1.7), (s * .66, q * .92, 2.70), (s * .60, q * .92, 3.02)], .021, n=20, sides=10), BRASS)
    add('body@brass', tube('rl', [(s * .66, y, 2.70) for y in np.linspace(-4.3, 4.3, 6)], .019, n=60, sides=8), BRASS)
    for y in np.concatenate([np.arange(-4.0, -1.2, .56), np.arange(1.3, 4.2, .56)]):
        o = tube('st', [(s * .66, y - .015, 2.72), (s * .66, y - .02, 2.58), (s * .66, y - .02, 2.44)], .018, n=12, sides=8, flat=.35, up=(1, 0, 0)); z = verts(o)[:, 2]; add('body@leather', o, srgb('5a2c20'), np.clip(1 - (2.72 - z) * 1.6, 0, 1) ** .5)
        o = tube('sh', [(s * .66, y - .02 + .062 * math.sin(t), 2.38 + .062 * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 16)], .013, n=26, sides=7); z = verts(o)[:, 2]; add('body@leather', o, PALE * .75, np.clip(1 - (2.72 - z) * 1.6, 0, 1) ** .5)
    # the line, drawn as it truly runs: one loop through the lungs, one through the body, crossing at the heart
    ma = HEAD + .22; loop = [(1.35 * math.sin(t), .115 * math.sin(2 * t) * (1 if t < math.pi else 1.0)) for t in np.linspace(0, 2 * math.pi, 60)]
    for q in (-1, 1):
        pts = np.array(loop); P = wall(q * 2.62 + pts[:, 0], ma + pts[:, 1], -.10, s)
        add('body@paint', tube('mp', [tuple(p) for p in P[:31]], .010, n=80, sides=5), srgb('c02420')); add('body@paint', tube('mp', [tuple(p) for p in P[30:]], .010, n=80, sides=5), srgb('5a1020'))
        for i in (5, 10, 15, 20, 30, 39, 45, 51):
            b = lathe('dt', [(.0005, .014), (.016, .012), (.026, 0)][::-1], 14); R_, U_, N_ = basis(-axis(P[i][None])[0]); put(b, P[i], R_, U_, N_); add('body@' + ('brass' if i != 30 else 'glow'), b, BRASS if i != 30 else V(1, .7, .4), .5 if i == 30 else 1)
for y in (-3.6, -1.25, 1.25, 3.6):
    add('body@brass', move(lathe('lc', [(.05, 0), (.16, -.005), (.17, -.03), (.12, -.05), (.0005, -.05)][::-1], 28), (0, y, 3.09)), BRASS)
    add('body@glow', move(lathe('lg', [(.0005, -.175), (.05, -.17), (.11, -.14), (.135, -.10), (.12, -.05)], 28, lambda P, a: P * (1 + .04 * np.cos(a * 8))[None, :, None] ** V(1, 1, 0)), (0, y, 3.09)), V(1, .66, .36), .72)
    shine((0, y, 2.80), 16, (1, .64, .34), .10)

# ---- the two kinds of end ----
_t = np.linspace(0, 2 * math.pi, 96, endpoint=False)
def outline(off=0):
    """The carriage seen from the front, as distances from (0, 1.80) for each angle."""
    a = np.linspace(FOOT, TOP, 300); p = C(a); d = C(a + .01) - C(a - .01); n = np.stack([d[:, 1], -d[:, 0]], 1); n /= np.linalg.norm(n, axis=1)[:, None]; p = p + n * off
    p = np.concatenate([p, (p * V(-1, 1))[::-1], np.stack([np.linspace(-p[0, 0], p[0, 0], 60), np.full(60, p[0, 1])], 1)]) - V(0, 1.80)
    g = np.arctan2(p[:, 1], p[:, 0]) % (2 * math.pi); o = np.argsort(g); return np.interp(_t, g[o], np.hypot(p[:, 0], p[:, 1])[o], period=2 * math.pi)
O_, I_ = outline(), outline(-.085)
row = lambda r, y, cz=1.80: np.stack([np.cos(_t) * r, np.full(len(_t), y), cz + np.sin(_t) * r], 1)
def ends(piece, y, s, hole):  # a flat wall with an oval in it
    ov = 1 / np.sqrt((np.cos(_t) / hole[0]) ** 2 + (np.sin(_t) / hole[1]) ** 2)
    return ov
# nose: the rim of the cell, then its hollow, which is the front window
rim, rz = .98, 1.86
blend = lambda q: O_ * (1 - q) + 1.27 * q
rows = [row(O_, 4.5), row(O_ + .02, 4.7), row(O_ + .035, 5.0), row(blend(.35) + .05, 5.3), row(blend(.72) + .035, 5.55, 1.82), row(np.full(96, 1.27), 5.76, 1.84), row(np.full(96, 1.21), 5.90, 1.85), row(np.full(96, 1.12), 5.97, rz), row(np.full(96, 1.04), 5.96, rz), row(np.full(96, rim), 5.88, rz)]
P = np.array([[spline([r[i] for r in rows], 40)[j] for i in range(96)] for j in range(40)])
nose = facing(grid('ns', P), lambda c: np.stack([c[:, 0], .6 * (c[:, 1] - 4.8), c[:, 2] - 1.8], 1)); c = verts(nose); band = ramp(c[:, 2], 1.12, 1.16) * (1 - ramp(c[:, 1], 5.05, 5.35))
add('nose@paint', nose, mix(mix(np.tile(RED, (len(c), 1)), PALE * .9, band * (1 - ramp(c[:, 2], 2.66, 2.70))), ROOF, ramp(c[:, 2], 2.68, 2.74) * (1 - ramp(c[:, 1], 5.1, 5.4))))
rows = [row(I_, 4.5), row(I_, 5.0), row(I_ * .6 + 1.16 * .4, 5.4), row(np.full(96, 1.14), 5.7, 1.84), row(np.full(96, rim + .01), 5.86, rz)]
Q = np.array([[spline([r[i] for r in rows], 22)[j] for i in range(96)] for j in range(22)]); q = facing(grid('ni', Q), lambda c: -np.stack([c[:, 0], 0 * c[:, 0], c[:, 2] - 1.8], 1)); c = verts(q); add('nose@enamel', q, mix(np.tile(srgb('70382a'), (len(c), 1)), PALE * .8, ramp(c[:, 2], 1.18, 1.22)))
g = [row(np.full(96, rim * k), 5.88 - .22 * (1 - k * k), rz) for k in (1, .8, .55, .3, .02)]; add('nose@pane', facing(grid('ng', np.array(g)), lambda c: V(0, 1, 0) + 0 * c), V(1, 1, 1))
circ = lambda r, y, z=rz, n=30: [(math.cos(t) * r, y, z + math.sin(t) * r) for t in np.linspace(0, 2 * math.pi, n)]
add('nose@brass', tube('nr', circ(rim + .02, 5.93), .040, n=140, sides=10, up=(0, 1, 0)), BRASS)
for k in (-1, 1): add('nose@brass', tube('ml', [(k * .40, 5.88 - .22 * (1 - (.4 ** 2 + z * z) / rim ** 2) + .012, rz + z) for z in np.linspace(-.88, .88, 9)], .016, n=30, sides=6), BRASS)
for k in (-1, 1):  # headlamps
    b = lathe('hl', [(.0005, -.16), (.10, -.14), (.155, -.05), (.17, .03), (.155, .05), (.14, .02)], 28); b.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(b, (k * .76, 5.86, .80)); add('nose@brass', b, BRASS)
    b = lathe('hg', [(.14, .02), (.10, .055), (.05, .07), (.0005, .075)], 24); b.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(b, (k * .76, 5.86, .80)); add('nose@glow', b, V(1, .78, .52), 1)
add('nose@iron', tube('bf', [(-1.0, 5.62, .52), (-.6, 5.95, .50), (0, 6.04, .50), (.6, 5.95, .50), (1.0, 5.62, .52)], .075, n=50, sides=12, flat=1.3), IRON)
dr = [(.27 * math.sin(t) * math.sin(t / 2) ** 1.3 * 1.25, 5.42, 3.36 + .30 * math.cos(t)) for t in np.linspace(.02, 2 * math.pi - .02, 30)]; add('nose@sign', tube('dp', dr, .042, n=90, sides=10, up=(0, 1, 0)), srgb('d62a22'))
b = lathe('dc', [(.0005, .035), (.05, .045), (.09, .03), (.10, 0), (.09, -.03), (.0005, -.035)][::-1], 28); b.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); move(b, (0, 5.42, 3.27)); add('nose@sign', b, srgb('f2dfb8'))
add('nose@boards', facing(mesh('nf', [(-1.36, 5, FLOOR), (1.36, 5, FLOOR), (1.15, 5.45, FLOOR), (-1.15, 5.45, FLOOR)], [(0, 1, 2, 3)]), lambda c: V(0, 0, 1) + 0 * c), srgb('8a5a3a'))
add('nose@brass', tube('gr', [(-1.05, 5.30, FLOOR + .92), (-.5, 5.42, FLOOR + .92), (.5, 5.42, FLOOR + .92), (1.05, 5.30, FLOOR + .92)], .022, n=30, sides=8), BRASS)  # a rail to lean on
for x in (-.75, .75): add('nose@brass', tube('gr', [(x, 5.38, FLOOR), (x, 5.39, FLOOR + .5), (x, 5.38, FLOOR + .92)], .018, n=8, sides=8), BRASS)
# end: bulkhead with an oval window, and half a bellows
ov = 1 / np.sqrt((np.cos(_t) / .52) ** 2 + (np.sin(_t) / .72) ** 2)
for r0, y, mat, col, o in ((I_, -4.93, 'enamel', PALE * .8, 1), (O_, -5.02, 'paint', RED * .8, -1)):
    P = np.array([row(r0 * (1 - k) + ov * k, y, 1.80 + .12 * k) for k in (0, .4, .8, 1)]); add(f'end@{mat}', facing(grid('bk', P), lambda c: V(0, o, 0) + 0 * c), col)
sk = np.array([row(O_ + .0, y) for y in (-4.5, -4.75, -5.0)]); sk[2] = row(O_ - .03, -5.03); sk = facing(grid('sk', sk), axis); c = verts(sk); add('end@paint', sk, mix(mix(np.tile(RED, (len(c), 1)), PALE * .9, ramp(c[:, 2], 1.12, 1.2)), ROOF, ramp(c[:, 2], 2.66, 2.74)))
sk = facing(grid('si', np.array([row(I_, y) for y in (-4.5, -4.93)])), lambda c: -axis(c)); add('end@enamel', sk, PALE * .75)
rr = [(math.cos(t), math.sin(t)) for t in np.linspace(0, 2 * math.pi, 30)]; add('end@brass', tube('ow', [(x * .53, -4.90, 1.92 + z * .73) for x, z in rr], .032, n=90, sides=8, up=(0, 1, 0)), BRASS)
add('end@pane', facing(mesh('og', [(0, -4.98, 1.92)] + [(x * .52, -4.98, 1.92 + z * .72) for x, z in rr[:-1]], [(0, i + 1, i % 28 + 2 if i < 28 else 1) for i in range(29)]), lambda c: V(0, -1, 0) + 0 * c), V(1, 1, 1))
P = np.array([row(O_ * (.90 if i % 2 else .80), -5.02 - i * .038) for i in range(11)]); add('end@cloth', facing(grid('bw', P), axis), srgb('3a2228'))
fuzz(); objs = finish()

def rig(layer):
    """town = its own lamps. heart = how open each spot is to whatever is outside."""
    from light import bpy as b
    w = b.context.scene.world; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1) if layer == 'heart' else (.10, .05, .06, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1 if layer != 'town' else 0
    for o in b.data.objects:
        if o.name.split('.')[0].endswith('@pane'): o.hide_render = True
    if layer != 'heart':
        for loc, e, col, size in lamps:
            l = b.data.lights.new('l', 'POINT'); l.energy = e * 2.2; l.color = col; l.shadow_soft_size = size; o = b.data.objects.new('l', l); o.location = loc; b.context.scene.collection.objects.link(o)
    if layer == 'all':
        for loc, e, col in (((9, 10, 7), 1500, (1, .62, .38)), ((8, -6, 3), 500, (.8, .5, .6))):
            l = b.data.lights.new('l', 'AREA'); l.energy = e; l.size = 5; l.color = col; o = b.data.objects.new('l', l); o.location = loc; o.rotation_euler = (Vector((0, 1, 1.6)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); b.context.scene.collection.objects.link(o)
VIEWS = dict(front=((4.6, 12.5, 2.2), (0, 2.6, 1.7), 34), side=((9, 0.5, 2.0), (0, .5, 1.75), 28), inside=((.15, -4.3, 2.25), (0, 5, 1.8), 17), back=((-1.0, 1.0, 2.0), (1.2, -3.5, 1.5), 18))
