"""Makes the small files the browser downloads, from the full-quality ones in art/raw.
python art/pack.py [street|train|ride|terrace|city|people|tiles]   (no name = all; bake.py and textures.py leave their work in art/raw)
The street is cut into blocks, each with two simpler versions for when it is far away."""
import gzip, json, os, subprocess, sys
import numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); R = f'{here}/raw'; W = f'{here}/../public/world'; os.makedirs(W, exist_ok=True); want = sys.argv[1:] or ['street', 'train', 'ride', 'terrace', 'city', 'lanes', 'people', 'tiles']
KIND = dict(position='<u2', normal='i1', color='u1', light='<u2', uv='<u2', index='<u4')
out, at = [], 0
WIDE = dict(position=4, normal=4, color=4, light=6, uv=2)
def zig(d, bits): d = d.astype(np.int64); half = 1 << bits - 1; d = (d + half) % (2 * half) - half; return np.where(d < 0, -2 * d - 1, 2 * d).astype(f'<u{bits // 8}')
def put(k, a):
    """Neighbours are nearly alike, so store only the change from one to the next, with like bytes side by side. street.ts undoes this."""
    global at
    if k == 'index': top = np.maximum.accumulate(np.concatenate([[-1], a[:-1]])); z = zig(top + 1 - a, 32)
    else:
        v = a.reshape(-1, WIDE[k]).astype(np.int64)
        if k == 'light': v = (v + 8) >> 4  # half floats: the last four bits are finer than anyone can see
        z = zig(np.diff(v, axis=0, prepend=0), 8 * a.itemsize).T.reshape(-1)
    b = z.view(np.uint8).reshape(-1, z.itemsize).T.tobytes(); out.append(b); o = at; at += len(b); return [o, int(a.size)]
def simpler(t, P, N, size):
    """Everything within one small cube becomes one point; sides that face different ways stay apart."""
    used = np.unique(t); c = np.floor(P[used] / size).astype(np.int64) + 5000; s = ((N[used] > 40) * [1, 2, 4]).sum(1) + ((N[used] < -40) * [8, 16, 32]).sum(1)
    key = ((c[:, 0] * 10007 + c[:, 1]) * 10007 + c[:, 2]) * 64 + s; _, first, inv = np.unique(key, return_index=True, return_inverse=True)
    to = np.zeros(len(P), np.int64); to[used] = used[first][inv]; r = to[t]; r = r[(r[:, 0] != r[:, 1]) & (r[:, 1] != r[:, 2]) & (r[:, 0] != r[:, 2])]
    return r if len(r) else t[:1]
def place(name, block=14, sizes=(0, .10, .30, .65)):
    global at
    out.clear(); at = 0; D = json.load(open(f'{R}/{name}.json')); raw = gzip.open(f'{R}/{name}.bin.gz').read()
    for m in D['meshes']:
        A = {k: np.frombuffer(raw, KIND[k], n, o) for k, (o, n) in m['at'].items()}
        P = A['position'].reshape(-1, 4)[:, :3] / 65535 * np.array(m['size']) + np.array(m['lo']); N = A['normal'].reshape(-1, 4)[:, :3].astype(int); T = A['index'].astype(np.int64)
        block_ = 70 if m['name'] == 'roofs' else block; T = T.reshape(-1, 3); mid = P[T].mean(1); cells, idx, start = [], [], 0
        ids = (np.floor(mid[:, 0] / block_) + 50) * 1000 + np.floor(mid[:, 2] / block_) + 500 + (np.floor(mid[:, 1] / block_) + 20) * 1e6 * (m['name'] != 'ground' and name != 'lanes') if len(T) > 15000 and name not in ('train', 'city') else np.zeros(len(T))
        for c in np.unique(ids):
            t = T[ids == c]; q = P[t].reshape(-1, 3); lo, hi = q.min(0), q.max(0); lod = []
            for k, sz in enumerate(sizes):
                if m['name'] == 'flag': sz = min(sz, .10)  # its inlaid bands lie just above the slabs
                if m['name'].split('@')[-1] in ('lime', 'vein', 'iron', 'wood') and name == 'terrace': sz = (0, .03, .06, .12)[k]  # thin turned balusters, always near
                if m['name'] in ('wall', 'plaster', 'ground'): sz = (0, .20, .45, .85)[k]  # big smooth surfaces
                if m['name'] == 'roofs': sz = 0
                if name == 'terrace' and m['name'] in ('plaster', 'cloth', 'leaflet'): sz = 0  # the one house is always close: simplified, its seams open up
                r = t if not k or not sz or m['name'].split('@')[-1] in ('window', 'fuzz', 'plant', 'sign', 'sun') or m['name'][:4] in ('tri@', 'pul@') else simpler(t, P, N, sz)
                if k and len(r) > .85 * lod[-1][1] / 3: r = t; lod.append(lod[-1]); continue
                if k and r is t: lod.append(lod[0]); continue
                idx.append(r.reshape(-1)); lod.append([start, int(r.size)]); start += r.size
            cells.append(dict(at=[round(float(x), 3) for x in (lo + hi) / 2], r=round(float(np.linalg.norm(hi - lo) / 2), 3), half=[round(float(x), 2) for x in (hi - lo) / 2], lod=lod))
        T = np.concatenate(idx); order = np.arange(len(P))
        if m['name'] != 'ground':  # points in the order they are first used; the ground stays a grid, because the feet look it up
            u, first = np.unique(T, return_index=True); order = u[np.argsort(first)]; new = np.zeros(len(P), np.int64); new[order] = np.arange(len(order)); T = new[T]
        m['cells'] = cells; m['count'] = len(order); m['at'] = {k: put(k, a.reshape(-1, WIDE[k])[order].reshape(-1)) for k, a in A.items() if k != 'index' and (k != 'uv' or m['name'] == 'window' or m['name'][:4] in ('tri@', 'pul@') or m['name'].endswith(('@window', '@face')))} | {'index': put('index', T)}
        print(m['name'], len(cells), 'blocks', [sum(c['lod'][k][1] for c in cells) // 3000 for k in range(len(sizes))], 'thousand triangles')
    with gzip.open(f'{W}/{name}.bin.gz', 'wb', 9) as f: f.write(b''.join(out))
    json.dump(D, open(f'{W}/{name}.json', 'w'), separators=(',', ':'))

def street(): place('street')
def train(): place('train', 14, (0, .035, .10))
def ride(): place('ride', 22, (0, .16, .42))
def terrace(): place('terrace', 7)
def lanes(): place('lanes', 24, (0, .06, .16, .40))
def city(): place('city', 14, (0,))

def people():
    for f in ('guardian', 'courier', 'cast'): subprocess.run(f'npx gltfpack -i "{R}/{f}.glb" -o "{W}/{f}.glb" -cc -kn -km -vpf -vn 10 -vc 12', shell=True, check=True, cwd=f'{here}/..')

def cast(): subprocess.run(f'npx gltfpack -i "{R}/cast.glb" -o "{W}/cast.glb" -cc -kn -km -vpf -vn 10 -vc 12', shell=True, check=True, cwd=f'{here}/..')
def bike(): subprocess.run(f'npx gltfpack -i "{R}/bike.glb" -o "{W}/bike.glb" -cc -kn -km -vpf -vn 10 -vc 12 -si 0.55', shell=True, check=True, cwd=f'{here}/..')
def tiles():
    """Slope and height are three separate pictures, not a colour, so they lie one under the other in grey; as colour WebP would smear them together."""
    for f in ('paving', 'tissue', 'weave', 'hide', 'grain', 'stones', 'render', 'slates'):
        a = np.asarray(Image.open(f'{R}/{f}.png').convert('RGB')); Image.fromarray(np.concatenate([a[..., k] for k in range(3)])).save(f'{W}/{f}.webp', quality=85, method=6)

for w in want: globals()[w]()
print('download', round(sum(os.path.getsize(f'{W}/{f}') for f in os.listdir(W)) / 1e6, 1), 'MB')
