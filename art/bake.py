"""Path-traces the light into the models and writes them for the browser.
   blender -b -P art/bake.py -- street|train|ride [samples]   ->  art/raw/<name>.json + <name>.bin.gz
   blender -b -P art/bake.py -- courier|rookie [samples]   ->  art/raw/<name>.glb
   then: python art/pack.py   ->  the small files in public/world"""
import bpy, sys, os, json, gzip, time
A = sys.argv[sys.argv.index('--') + 1:]; N = int(A[1]) if len(A) > 1 else 128
bpy.ops.wm.read_factory_settings(use_empty=True)
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'raw'); os.makedirs(out, exist_ok=True)
G = {'__file__': f'{here}/{A[0]}.py', '__name__': 'x'}
exec(compile(open(f'{here}/{A[0]}.py', encoding='utf-8').read(), A[0], 'exec'), G)
import numpy as np
from light import setup
T = time.perf_counter()

def bake(obs, kind, attr):
    for o in obs:
        c = o.data.color_attributes.get(attr) or o.data.color_attributes.new(attr, 'FLOAT_COLOR', 'POINT')
        o.data.color_attributes.active_color = o.data.color_attributes[attr]
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    kw = dict(pass_filter={'DIRECT', 'INDIRECT'}) if kind == 'DIFFUSE' else {}
    bpy.ops.object.bake(type=kind, target='VERTEX_COLORS', **kw)
def read(o, attr, k=4):
    a = np.empty(len(o.data.vertices) * 4, np.float32); o.data.color_attributes[attr].data.foreach_get('color', a); return a.reshape(-1, 4)[:, :k]
def calm(o, L, it):  # average each point with its neighbours: removes path-tracing grain
    e = np.empty(len(o.data.edges) * 2, np.int32); o.data.edges.foreach_get('vertices', e); e = e.reshape(-1, 2)
    d = np.maximum(np.bincount(e.ravel(), minlength=len(L)), 1)[:, None]
    for _ in range(it):
        s = np.stack([np.bincount(e[:, 0], L[e[:, 1], i], len(L)) + np.bincount(e[:, 1], L[e[:, 0], i], len(L)) for i in range(3)], 1); L = L * .5 + s / d * .5
    return L

if A[0] in ('street', 'train', 'ride', 'terrace', 'city', 'lanes'):
    obs = [o for o in G['objs']]; kind = lambda o: o.name.split('@')[-1]; lit = [o for o in obs if kind(o) not in ('window', 'glow', 'sun', 'sign', 'pane', 'glass', 'beacon', 'ember')]
    for layer in ('town', 'heart'):
        for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
        for m in bpy.data.materials: m.node_tree.nodes.clear() if m.use_nodes else None; m.use_nodes = True
        for m in bpy.data.materials:
            if not any(n.type == 'BSDF_PRINCIPLED' for n in m.node_tree.nodes):
                b = m.node_tree.nodes.new('ShaderNodeBsdfPrincipled'); mo = m.node_tree.nodes.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(b.outputs[0], mo.inputs[0])
        setup(G['lamps'], N, layer)
        if 'rig' in G:
            for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
            G['rig'](layer)
        for m in bpy.data.materials: next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Metallic'].default_value = 0  # metal has no diffuse to bake
        bake(lit, 'DIFFUSE', layer); print('AT baked', layer, round(time.perf_counter() - T, 1))
    head, blob, at = [], [], 0
    half = lambda a: np.clip(a, 0, 60000).astype(np.float16)
    for o in obs:
        me = o.data; me.calc_loop_triangles(); n = len(me.vertices)
        p = np.empty(n * 3, np.float32); me.vertices.foreach_get('co', p); p = p.reshape(-1, 3)[:, [0, 2, 1]] * (1, 1, -1)
        q = np.empty(n * 3, np.float32); me.vertices.foreach_get('normal', q); q = q.reshape(-1, 3)[:, [0, 2, 1]] * (1, 1, -1)
        ix = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('vertices', ix)
        c = read(o, 'Color'); uv = np.empty(n * 2, np.float32); me.attributes['uvw'].data.foreach_get('vector', uv)
        lo, hi = p.min(0), p.max(0); e = np.maximum(hi - lo, 1e-6)
        L = [calm(o, read(o, k, 3), 3 if kind(o) in ('ground', 'wall') else 1) if o in lit else np.ones((n, 3)) * (k == 'town') for k in ('town', 'heart')]
        arrays = dict(position=np.c_[np.round((p - lo) / e * 65535), np.zeros(n)].astype(np.uint16), normal=np.c_[np.round(q * 127), np.zeros(n)].astype(np.int8),
                      color=np.round(np.sqrt(np.clip(c, 0, 1)) * 255).astype(np.uint8), uv=half(uv.reshape(-1, 2)), light=np.concatenate([half(L[0]), half(L[1])], 1), index=ix.astype(np.uint32))
        h = dict(name=o.name, count=n, lo=lo.tolist(), size=e.tolist(), at={})
        for k, a in arrays.items():
            b = a.tobytes(); b += b'\0' * (-len(b) % 4); h['at'][k] = [at, a.size]; blob.append(b); at += len(b)
        head.append(h)
    raw = b''.join(blob); open(f'{out}/{A[0]}.bin.gz', 'wb').write(gzip.compress(raw, 6))
    json.dump(dict(meshes=head, lamps=[dict(p=[float(l[0][0]), float(l[0][2]), -float(l[0][1])], e=l[1], c=l[2]) for l in G['lamps']], **(dict(ground=dict(xs=[round(float(x), 3) for x in G['xs']], ys=[round(float(y), 3) for y in G['ys']])) if A[0] == 'street' else {}), **G.get('EXTRA', {})), open(f'{out}/{A[0]}.json', 'w'))
    print('AT wrote', round(len(raw) / 1e6, 1), 'MB raw', round(os.path.getsize(f'{out}/{A[0]}.bin.gz') / 1e6, 1), 'MB packed', round(time.perf_counter() - T, 1), 's')
else:
    sc = setup([], N, 'town')
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    obs = [o for o in G['objs']]; w = sc.world; w.light_settings.distance = .22
    hide = [o for o in obs if o.name == 'jar' or o.name.startswith('oxygen')]
    for o in hide: o.hide_render = True
    lit = [o for o in obs if o not in hide]; bake(lit, 'AO', 'AO')
    for o in obs:
        c = read(o, 'Color').copy(); c[:, 3] = 1 if o in hide else np.clip(read(o, 'AO', 1)[:, 0], 0, 1); c[:, :3] = np.clip(c[:, :3], 0, 1)
        if o.name in ('face', 'skin'): k = .42 if A[0] == 'courier' else .62; c[:, 3] = k + (1 - k) * c[:, 3]
        if o.name == 'eye': c[:, 3] = .72 + .28 * c[:, 3]  # the lids would bury the iris
        if 'AO' in o.data.color_attributes: o.data.color_attributes.remove(o.data.color_attributes['AO'])
        o.data.color_attributes['Color'].data.foreach_set('color', c.ravel()); o.data.color_attributes.active_color = o.data.color_attributes['Color']
    for m in bpy.data.materials:
        b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        for l in list(m.node_tree.links):
            if l.to_node == b: m.node_tree.links.remove(l)
    bpy.ops.export_scene.gltf(filepath=f'{out}/{A[0]}.glb', export_format='GLB', export_yup=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_animations=False, export_morph_normal=True, export_skins=True, export_influence_nb=4, export_texcoords=False, export_materials='EXPORT')
    print('AT wrote', round(os.path.getsize(f'{out}/{A[0]}.glb') / 1e6, 1), 'MB', round(time.perf_counter() - T, 1), 's')
