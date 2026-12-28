"""The courier service's old motorbike: a big single, cherry red and cream, brass where it can be polished. Z up, facing -y, metres, wheels on z = 0.
Objects are named part_material_n. Parts: body, fork (turns with the bars), front, rear (wheels, modelled round their own axle place)."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from kit import srgb, mix, noise
from sculpt import *
objs, TALL = [], .0
RED, CREAM, GOLD, STEEL, DARK, HIDE = srgb('b3161c'), srgb('f3dfbe'), srgb('dba549'), srgb('c9c4c0'), srgb('2c2022'), srgb('7a4426')
AF, AR, RW = V(0, -.70, .335), V(0, .68, .335), .335
def add(part, mat, ob, col): paint(ob, np.clip(col, 0, 1)); ob.name = f'{part}_{mat}_{len(objs)}'; ob.data.materials.append(bpy.data.materials.get(mat) or bpy.data.materials.new(mat)); objs.append(ob); return ob
def rod(part, mat, pts, r, col, n=None, sides=12, **k): return add(part, mat, tube('t', pts, r, n=n or max(10, len(pts) * 7), sides=sides, **k), col)
def turned(part, mat, prof, at, rot, col, n=40): o = lathe('l', prof, n); move(o, at, rot); return add(part, mat, o, col)
ring = lambda c, r, n=33: [(c[0], c[1] + math.cos(t) * r, c[2] + math.sin(t) * r) for t in np.linspace(0, 2 * math.pi, n)]
SIDE = (0, 90, 0)                                   # a lathe's axis laid along x
def wheel(part, C, w):
    a = np.linspace(0, 2 * math.pi, 145)[:-1]; b = np.linspace(0, 2 * math.pi, 23)[:-1]   # tyre: round shoulders, a tread of blocks
    P = np.array([[(C[0] + math.sin(q) * w * 1.02, C[1] + math.cos(t) * R, C[2] + math.sin(t) * R) for q in b for R in [RW - .052 + .052 * math.cos(q) - (.007 if math.cos(q) > .55 and (i + (1 if math.sin(q) > 0 else 0)) % 3 == 0 else 0)]] for i, t in enumerate(a)])
    o = grid('ty', P[:, ::-1], wrap_v=True); v = verts(o); add(part, 'rubber', o, DARK * .75)
    for s in (-1, 1): rod(part, 'coat', ring((C[0] + s * w * .74, C[1], C[2]), RW - .066), .010, CREAM * .95, 145, 8)
    turned(part, 'steel', [(RW - .078, -w * .60), (RW - .072, -w * .72), (RW - .082, -w * .74), (RW - .094, -w * .45), (RW - .100, 0), (RW - .094, w * .45), (RW - .082, w * .74), (RW - .072, w * .72), (RW - .078, w * .60)], C, SIDE, STEEL, 96)
    turned(part, 'steel', [(.001, -.062), (.022, -.062), (.022, -.05), (.058, -.046), (.062, -.030), (.040, -.024), (.034, 0), (.040, .024), (.092, .028), (.098, .034), (.098, .050), (.088, .058), (.022, .062), (.022, .068), (.001, .068)], C, SIDE, STEEL * .85, 40)
    for i in range(36):
        t = i / 36 * 2 * math.pi; s = -1 if i % 2 else 1; k = .52 if i % 4 < 2 else -.52; h = V(C[0] + s * .034, C[1] + math.cos(t + k) * .048, C[2] + math.sin(t + k) * .048); e = V(C[0] + s * .006, C[1] + math.cos(t) * (RW - .092), C[2] + math.sin(t) * (RW - .092)); rod(part, 'steel', [h, (h + e) / 2, e], .0019, STEEL, 3, 5)
wheel('front', AF, .046); wheel('rear', AR, .054)
def guard(part, C, r, w, a0, a1, col):
    """A mudguard: a deep curved blade with a rolled edge and a gold line."""
    t, u = np.meshgrid(np.linspace(a0, a1, 50), np.linspace(-1, 1, 19)); h = r + .040 * np.cos(u * 1.35) - .040; P = np.stack([C[0] + u * w, C[1] + np.cos(t) * h, C[2] + np.sin(t) * h], -1); o = grid('gd', P, wrap_u=False); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .005; apply(o); v = verts(o); k = np.abs(np.abs(v[:, 0]) - w * .60) < w * .10; add(part, 'paint', o, np.where(k[:, None], GOLD, col))
guard('fork', AF, RW + .035, .062, math.radians(28), math.radians(186), RED); guard('body', AR, RW + .042, .078, math.radians(-16), math.radians(150), RED)
# --- the fork, leaning back; everything that turns with the bars
HEAD, TOP = V(0, -.455, .83), V(0, -.415, .955)
for s in (-1, 1):
    x = s * .092; a, b = V(x, AF[1], AF[2]), V(x, TOP[1] - .012, TOP[2] - .02); rod('fork', 'steel', [a + (b - a) * .02, a + (b - a) * .30, a + (b - a) * .46], [.024, .025, .025], STEEL * .8); rod('fork', 'coat', [a + (b - a) * .44, a + (b - a) * .7, b], [.030, .029, .027], RED * .8)
    rod('fork', 'steel', [(s * .02, *AF[1:]), (s * .108, *AF[1:])], .013, STEEL); rod('fork', 'steel', [a + V(0, 0, .02), V(s * .066, -.70 + .03, .60), V(s * .064, -.66, .703)], .006, STEEL, 12, 8)
for z, y in ((.80, -.468), (.945, -.418)): add('fork', 'steel', rbox((0, y, z), (.125, .045, .016), .012), STEEL * .7)
nac = clay('nc', lambda p: join(ell(p, (0, -.565, .885), (.108, .115, .108)), cap(p, (0, -.52, .895), (0, -.40, .925), .088, .058), .05), (-.16, -.70, .74), (.16, -.30, 1.04), .008); add('fork', 'coat', nac, RED)
turned('fork', 'steel', [(.094, 0), (.108, .004), (.112, .016), (.104, .026), (.094, .022)], (0, -.640, .880), (90, 0, 0), STEEL, 48); turned('fork', 'glass', [(.096, .012), (.080, .026), (.045, .036), (.001, .040)], (0, -.640, .880), (90, 0, 0), srgb('ffe9c0'), 40)
turned('fork', 'steel', [(.044, 0), (.047, .012), (.040, .016)], (0, -.470, .975), (28, 0, 0), STEEL, 32); turned('fork', 'coat', [(.040, .012), (.001, .013)], (0, -.470, .975), (28, 0, 0), CREAM, 32); rod('fork', 'coat', [(0, -.476, .988), (.012, -.486, .997), (.024, -.496, 1.004)], .0022, RED, 6, 6)
for s in (-1, 1):
    rod('fork', 'steel', [(0, -.425, .972), (s * .06, -.425, .975), (s * .12, -.43, 1.030), (s * .22, -.40, 1.065), (s * .32, -.325, 1.060), (s * .395, -.268, 1.045)], .0125, STEEL, 40, 12); rod('fork', 'leather', [(s * .305, -.336, 1.061), (s * .35, -.301, 1.054), (s * .40, -.264, 1.044)], [.017, .0185, .0175], HIDE, 26, 14, shape=lambda a, t: 1 + .05 * np.sin(t * 90)); rod('fork', 'steel', [(s * .285, -.372, 1.052), (s * .34, -.348, 1.040), (s * .41, -.300, 1.030)], [.008, .006, .005], STEEL, 14, 8, flat=.6)
    rod('fork', 'steel', [(s * .25, -.385, 1.066), (s * .285, -.40, 1.13), (s * .315, -.40, 1.175)], .0045, STEEL, 14, 8); m = V(s * .33, -.400, 1.205); turned('fork', 'coat', [(.001, -.018), (.030, -.014), (.050, -.002), (.053, .006), (.048, .007)], m, (90, 0, 0), RED, 36); turned('fork', 'steel', [(.049, 0), (.001, .001)], m + V(0, .007, 0), (-90, 0, 0), STEEL, 30)
    rod('fork', 'cloth2', [(s * .285, -.372, 1.050), (s * .24, -.50, 1.02), (s * .10, -.52, .96), (s * .04, -.44, .86)], .0045, DARK, 24, 7); turned('fork', 'amber', [(.001, -.03), (.022, -.022), (.028, 0), (.026, .014), (.012, .02)], (s * .150, -.545, .875), (90, 0, 0), srgb('ff9a2e'), 24)
# --- frame
F = srgb('241a1e'); rod('body', 'coat', [(0, -.44, .90), (0, -.10, .82), (0, .22, .745), (0, .36, .72)], .021, F, 30); rod('body', 'coat', [(0, -.452, .84), (0, -.36, .58), (0, -.27, .33), (0, -.16, .245)], .021, F, 30); turned('body', 'coat', [(.03, 0), (.034, .02), (.034, .13), (.03, .15)], (0, -.468, .80), (-18, 0, 0), F, 24)
for s in (-1, 1): rod('body', 'coat', [(s * .05, -.18, .25), (s * .10, .15, .24), (s * .115, .45, .30), (s * .115, .68, .335)], .015, F, 24); rod('body', 'coat', [(s * .05, .24, .74), (s * .10, .50, .69), (s * .115, .86, .70), (s * .10, .98, .72)], .014, F, 24); rod('body', 'coat', [(s * .05, .30, .73), (s * .09, .30, .5), (s * .10, .28, .26)], .015, F, 20)
rod('body', 'coat', [(-.10, .98, .72), (0, 1.0, .722), (.10, .98, .72)], .014, F)
for s in (-1, 1):  # rear dampers with coil springs
    a, b = V(s * .128, .66, .36), V(s * .128, .52, .685); rod('body', 'steel', [a, b], .012, STEEL); c = np.linspace(0, 1, 90); rod('body', 'steel', [tuple(a + (b - a) * (.16 + .62 * t) + V(math.cos(t * 56) * .026, math.sin(t * 56) * .024, math.sin(t * 56) * .010)) for t in c], .0046, STEEL, 260, 6); rod('body', 'coat', [a + (b - a) * .74, b], .029, F)
# --- the tank: a teardrop, cream knee panels edged in gold, the drop of the Red Line on each side
tank = clay('tk', lambda p: join(ell(p, (0, -.20, .905), (.150, .275, .120)), ell(p, (0, .04, .865), (.098, .22, .080)), .06), (-.2, -.52, .74), (.2, .30, 1.06), .008); v = verts(tank)
q = ((v[:, 1] + .165) / .175) ** 2 + ((v[:, 2] - .885) / .062) ** 2; face = np.abs(v[:, 0]) > .055; col = np.where(((q < 1) & face)[:, None], CREAM, np.where(((q < 1.25) & face)[:, None], GOLD, RED)); r_ = np.hypot(v[:, 1] + .20, v[:, 2] - .878); tip = (np.abs(v[:, 1] + .20) < .030 * np.clip((.948 - v[:, 2]) / .055, 0, 1)) & (v[:, 2] > .878); col = np.where((((r_ < .030) | tip) & face)[:, None], RED, col); add('body', 'coat', tank, col)
turned('body', 'brass', [(.034, 0), (.036, .012), (.030, .020), (.012, .024), (.001, .025)], (0, -.24, 1.018), (4, 0, 0), GOLD, 30)
# --- engine: one tall finned cylinder, polished cases
for i in range(9): z = .47 + i * .024; k = 1 - .10 * abs(i - 3) / 5; add('body', 'steel', rbox((0, -.115 - .006 * i, z), (.098 * k, .108 * k, .0055), .005), STEEL * (.62 if i < 6 else .85))
rod('body', 'steel', [(0, -.11, .42), (0, -.165, .70)], .070, STEEL * .45, 8, 24); add('body', 'steel', rbox((0, -.168, .708), (.074, .088, .030), .022), STEEL)
case = clay('cs', lambda p: join(join(np.hypot(np.hypot(p[..., 1] + .11, p[..., 2] - .345), 0 * p[..., 0]) - .128, box(p, (0, .13, .345), (.09, .12, .085), .05), .05), box(p, (0, .02, .29), (.085, .2, .05), .03), .03).clip(np.abs(p[..., 0]) - .092, None), (-.14, -.28, .19), (.14, .32, .50), .008); add('body', 'steel', case, STEEL * .72)
for s in (-1, 1): turned('body', 'steel', [(.108, 0), (.106, .016), (.088, .026), (.040, .032), (.001, .033)], (s * .090, -.11, .345), (0, 90 * s, 0), STEEL, 48); turned('body', 'brass', [(.030, 0), (.028, .010), (.001, .012)], (s * .121, -.11, .345), (0, 90 * s, 0), GOLD, 26); turned('body', 'steel', [(.070, 0), (.066, .014), (.030, .022), (.001, .023)], (s * .088, .14, .345), (0, 90 * s, 0), STEEL * .9, 40)
rod('body', 'steel', [(.0, -.24, .665), (.03, -.36, .62), (.085, -.385, .48), (.125, -.30, .30), (.150, -.08, .235), (.158, .18, .245), (.165, .36, .275)], .021, STEEL, 70, 16); rod('body', 'steel', [(.165, .32, .268), (.168, .40, .282), (.172, .62, .322), (.176, .98, .385), (.177, 1.05, .397)], [.024, .042, .045, .042, .026], STEEL, 60, 22)
rod('body', 'brass', [(-.02, -.05, .64), (-.03, .05, .645), (-.03, .11, .65)], [.024, .030, .030], GOLD * .9); add('body', 'coat', rbox((0, .235, .545), (.095, .085, .105), .04), RED); [turned('body', 'coat', [(.058, 0), (.056, .008), (.001, .010)], (s * .093, .235, .55), (0, 90 * s, 0), CREAM, 30) for s in (-1, 1)]
for s in (-1, 1): rod('body', 'steel', [(s * .06, .06, .262), (s * .16, .05, .262), (s * .235, .05, .265)], .009, STEEL); rod('body', 'rubber', [(s * .165, .05, .264), (s * .245, .05, .266)], .017, DARK); rod('body', 'steel', [(s * .10, .44, .36), (s * .18, .45, .375), (s * .225, .45, .378)], .008, STEEL); rod('body', 'rubber', [(s * .17, .45, .374), (s * .23, .45, .378)], .015, DARK)
rod('body', 'steel', [(-.09, .30, .25), (-.15, .34, .16), (-.17, .37, .06), (-.20, .38, .035)], .009, STEEL * .6); guard_ = box
ch = [(-.105, .14 + math.cos(t) * .050, .345 + math.sin(t) * .050) for t in np.linspace(math.pi / 2, math.pi * 1.5, 9)] + [(-.105, .68 + math.cos(t) * .075, .335 + math.sin(t) * .075) for t in np.linspace(-math.pi / 2, math.pi / 2, 9)]; add('body', 'coat', tube('cg', [(-.112, .10, .385), (-.114, .40, .400), (-.114, .68, .420), (-.114, .78, .36)], [.016, .020, .022, .014], n=40, sides=10, flat=1.0, up=(0, 0, 1)), RED); rod('body', 'steel', ch + ch[:1], .0065, DARK * 2, 120, 7)
# --- two saddles in worn leather on springs, and a rail behind
def saddle(c, r, h):
    o = clay('sd', lambda p: join(ell(p, c, r), ell(p, (c[0], c[1] - r[1] * .75, c[2] + .004), (r[0] * .42, r[1] * .62, r[2] * .8)), .05), (c[0] - r[0] * 1.2, c[1] - r[1] * 1.7, c[2] - r[2] * 1.5), (c[0] + r[0] * 1.2, c[1] + r[1] * 1.2, c[2] + r[2] * 1.6), .007); v = verts(o); d = np.hypot((v[:, 0] - c[0]) / r[0], (v[:, 1] - c[1]) / r[1]); add('body', 'leather', o, np.where((np.abs(d - .80) < .035)[:, None], CREAM * .8, HIDE * (.82 + .3 * noise(v, 14, 2))[:, None]))
    for s in (-1, 1): rod('body', 'steel', [(c[0] + s * r[0] * .55 + math.cos(t * 30) * .020, c[1] + r[1] * .45 + math.sin(t * 30) * .020, c[2] - r[2] * .55 - h * t) for t in np.linspace(0, 1, 50)], .0042, STEEL, 150, 6)
saddle((0, .215, .800), (.150, .165, .042), .07); saddle((0, .60, .820), (.130, .150, .036), .10)
for s in (-1, 1): rod('body', 'steel', [(s * .115, .60, .735), (s * .135, .76, .84), (s * .10, .88, .93), (0, .905, .945)], .009, STEEL, 30)
for i in range(4): rod('body', 'steel', [(-.09 + i * .06, .80, .80), (-.09 + i * .06, .97, .805)], .006, STEEL, 6, 8)
rod('body', 'steel', [(-.11, .80, .80), (.11, .80, .80), (.11, .97, .805), (-.11, .97, .805), (-.11, .80, .80)], .007, STEEL, 60, 8)
turned('body', 'tail', [(.040, 0), (.040, .020), (.030, .034), (.001, .038)], (0, 1.055, .57), (-90, 0, 0), srgb('ff3018'), 30); turned('body', 'coat', [(.046, -.05), (.050, 0), (.046, .010)], (0, 1.055, .57), (-90, 0, 0), RED, 30)
add('body', 'coat', rbox((0, 1.045, .47), (.085, .004, .050), .008), CREAM); [rod('body', 'coat', [(x, 1.052, .445), (x, 1.052, .495)], .004, RED, 4, 6) for x in (-.05, -.01, .03, .05)]
