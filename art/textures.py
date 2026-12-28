"""Tileable surface textures. Red, green = slope; blue = height. python art/textures.py"""
import numpy as np, os
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
N = 1024; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'raw'); rng = np.random.default_rng(3)
y, x = np.mgrid[0:N, 0:N] / N
def fft_noise(lo, hi, ax=1.0, ay=1.0, slope=1.0):
    fx, fy = np.fft.fftfreq(N) * N * ax, np.fft.fftfreq(N)[:, None] * N * ay; f = np.hypot(fx, fy)
    a = np.where((f > lo) & (f < hi), 1 / np.maximum(f, 1) ** slope, 0); z = np.real(np.fft.ifft2(np.fft.fft2(rng.normal(size=(N, N))) * a)); return z / z.std()
def save(name, h, k):
    h = (h - h.min()) / np.ptp(h); dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k
    n = np.sqrt(1 + dx * dx + dy * dy); im = np.stack([-dx / n * .5 + .5, dy / n * .5 + .5, h], -1)
    Image.fromarray((np.clip(im, 0, 1) * 255).round().astype(np.uint8)).save(f'{out}/{name}.png')
def cells(nx, ny, jit, warp):
    gx, gy = np.meshgrid(np.arange(nx), np.arange(ny)); p = np.stack([(gx + .5 * (gy % 2) + rng.uniform(-jit, jit, gx.shape)) / nx, (gy + rng.uniform(-jit, jit, gx.shape)) / ny], -1).reshape(-1, 2) % 1
    s = np.array([nx, ny * 1.0]); q = np.concatenate([(p + (i, j)) * s for i in (-1, 0, 1) for j in (-1, 0, 1)])
    wx, wy = fft_noise(3, 60, slope=1.2) * warp, fft_noise(3, 60, slope=1.2) * warp
    d, ix = cKDTree(q).query(np.stack([(x + wx / nx) * s[0], (y + wy / ny) * s[1]], -1).reshape(-1, 2), k=2); d = d.reshape(N, N, 2); return d[..., 1] - d[..., 0], ix[..., 0].reshape(N, N) % len(p) if ix.ndim == 3 else ix[:, 0].reshape(N, N) % len(p)
e, i = cells(14, 6, .30, .10); tone = rng.random(200)[i]                       # lining cells, long axis along the street
stone = np.clip(e / .42, 0, 1) ** .45 * (.86 + .14 * tone) + .030 * fft_noise(20, 300, slope=.8) + .03 * fft_noise(3, 20)
save('paving', gaussian_filter(stone, .8, mode='wrap'), 26)
e, i = cells(40, 40, .45, .25)                                                  # vessel wall: fibres, folds, pores
save('tissue', .5 * fft_noise(3, 60, .35, 1.6, 1.1) + .35 * fft_noise(30, 260, .5, 1.5, .8) + .9 * np.clip(e, 0, .35), 14)
u, v = x * 64, y * 64; ck = (np.floor(u) + np.floor(v)) % 2                     # cloth: over and under
wv = np.where(ck > 0, np.abs(np.sin(np.pi * u)) ** .6 * (.6 + .4 * np.abs(np.sin(np.pi * v))), np.abs(np.sin(np.pi * v)) ** .6 * (.6 + .4 * np.abs(np.sin(np.pi * u))))
save('weave', wv + .12 * fft_noise(4, 200, slope=.6), 5)
e, i = cells(90, 90, .5, .3)                                                    # leather: fine pebbles and creases
save('hide', np.clip(e, 0, .4) * 1.4 + .20 * fft_noise(3, 40), 7)
save('grain', fft_noise(4, 400, 1.0, 14.0, .7) + .4 * fft_noise(2, 30, 1, 5), 8)
# --- old buildings: cut stone, crumbling plaster, roof slates. 4 m to a tile.
def courses(rows, lo, hi, joint, wear):
    """Rows of blocks of uneven length: distance to the nearest joint (0..1), and a tone for each block."""
    wy = y + .0022 * fft_noise(2, 14, slope=1.4); wx = x + .0022 * fft_noise(2, 14, slope=1.4); cut = np.cumsum(rng.uniform(.75, 1.25, rows)); cut = np.r_[0, cut / cut[-1]]; r = np.clip(np.searchsorted(cut, wy % 1, 'right') - 1, 0, rows - 1); d = np.zeros((N, N)); tone = np.zeros((N, N))
    for k in range(rows):
        n = rng.integers(lo, hi + 1); c = np.cumsum(rng.uniform(.6, 1.4, n)); c = np.r_[0, c / c[-1]]; m = r == k; u = (wx[m] + k * .37) % 1; b = np.clip(np.searchsorted(c, u, 'right') - 1, 0, n - 1); v = wy[m] % 1
        e = np.minimum(np.minimum(u - c[b], c[b + 1] - u), np.minimum(v - cut[k], cut[k + 1] - v)); d[m] = np.clip(e / joint, 0, 1); tone[m] = rng.random(n)[b]
    return np.clip(d + wear * fft_noise(12, 90, slope=.9) * (d < 1), 0, 1), tone
pit = lambda k: np.clip(fft_noise(20, 340, slope=.7) - 1.1, 0, 2) * k
d, tn = courses(9, 5, 8, .0065, .22)
save('stones', gaussian_filter(d ** .6 * (.50 + .34 * tn) + .055 * fft_noise(6, 300, slope=.9) + .05 * fft_noise(2, 10) - pit(.13), .7, mode='wrap'), 20)
spall = fft_noise(2, 40, slope=1.5) + .35 * fft_noise(20, 120, slope=1.0); hole = np.clip((spall - 1.15) / .10, 0, 1); e, i = cells(5, 6, .5, .5); crack = np.exp(-(e / .022) ** 2) * (fft_noise(2, 9) > .1)
save('render', gaussian_filter((.78 + .045 * fft_noise(8, 380, slope=.8) + .06 * fft_noise(2, 16)) * (1 - hole) + hole * (.10 + .30 * d ** .6 * (.6 + .4 * tn)) - .30 * crack * (1 - hole) - pit(.05), .6, mode='wrap'), 16)
R_, C_ = 20, 26; row = np.floor(y * R_); u = x * C_ + .5 * (row % 2) + .05 * fft_noise(3, 30); b = np.floor(u).astype(int) % C_; tn = rng.random((R_, C_))[row.astype(int) % R_, b]; f = u % 1; g = (y * R_) % 1; low = np.clip((f - .02) / .05, 0, 1) * np.clip((.98 - f) / .05, 0, 1)
save('slates', gaussian_filter(((1 - g) * .22 + .30 + .42 * tn) * (.25 + .75 * low) * np.clip((1 - g + .08 * (tn - .5)) / .10, .15, 1) + .05 * fft_noise(8, 300, slope=.8), .7, mode='wrap'), 18)
print('textures ok')
