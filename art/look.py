"""Quick path-traced look at a model: blender -b -P art/look.py -- courier out.png [front|back|face|side] [samples]"""
import bpy, sys, os, math
A = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
here = os.path.dirname(os.path.abspath(__file__))
G = {'__file__': f'{here}/{A[0]}.py', '__name__': 'x'}
exec(compile(open(f'{here}/{A[0]}.py', encoding='utf-8').read(), A[0], 'exec'), G)
if 'VIEWS' in G:
    from light import setup
    from mathutils import Vector
    sc = setup(G['lamps'], int(A[3]) if len(A) > 3 else 64)
    if 'rig' in G: [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.type == 'LIGHT']; G['rig']('all')
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cam.clip_end = 400
    loc, at, lens = G['VIEWS'][A[2]]
    co.location = loc; co.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.render.resolution_x, sc.render.resolution_y = 1200, 750
    sc.render.filepath = os.path.abspath(A[1]); bpy.ops.render.render(write_still=True); sys.exit()
from mathutils import Vector
SP = dict(paint=(.3, .1, 0), glass=(.05, 0, 0), amber=(.2, 0, 0), tail=(.2, 0, 0), skin=(.48, 0, .35), cloth=(.95, 0, 0), coat=(.62, 0, .12), lens=(.05, 0, 0), denim=(.9, 0, 0), cotton=(.9, 0, 0), cloth2=(.85, 0, 0), steel=(.35, 1, 0), charge=(.2, 0, 0), leather=(.5, 0, 0), knit=(.95, 0, 0), trim=(.7, 0, 0), hair=(.42, 0, 0), brass=(.28, 1, 0), rubber=(.7, 0, 0), eye=(.06, 0, 0), jar=(.04, 0, 0), flame=(.5, 0, 0))
for m in bpy.data.materials:
    m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'; nt.links.new(vc.outputs[0], b.inputs['Base Color'])
    r, me, ss = SP.get(m.name, (.5, 0, 0)); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = me
    b.inputs['Subsurface Weight'].default_value = ss; b.inputs['Subsurface Radius'].default_value = (.03, .01, .006); b.inputs['Subsurface Scale'].default_value = 1
    if m.name == 'jar': b.inputs['Transmission Weight'].default_value = 1
    if m.name in ('cloth', 'knit'): b.inputs['Sheen Weight'].default_value = .5
    if m.name.startswith('oxygen') or m.name == 'flame': b.inputs['Emission Color'].default_value = (1, .75, .45, 1) if m.name == 'flame' else (.75, .93, 1, 1); b.inputs['Emission Strength'].default_value = 12 if m.name == 'flame' else 2.5
sc = bpy.context.scene; sc.render.engine = 'CYCLES'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
for d in p.devices: d.use = d.type == 'OPTIX'
sc.cycles.device = 'GPU'; sc.cycles.samples = int(A[3]) if len(A) > 3 else 64; sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.16, .10, .12, 1)
def lamp(loc, e, size, col):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = size; l.color = col
    o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o); o.rotation_euler = (Vector((0, 0, .8)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
view = A[2] if len(A) > 2 else 'front'
k = -1 if view == 'back' else 1
if A[0] == 'bike': lamp((0, -3, 2.6), 90, 2, (1, .9, .8))
lamp((-1.6 * k, -2.0 * k, 2.2), 75, .9, (1, .86, .70)); lamp((2.2 * k, -.8 * k, 1.2), 22, 1.6, (1, .45, .38)); lamp((.8 * k, 2.0 * k, 2.3), 95, .7, (1, .55, .38))
bpy.ops.mesh.primitive_plane_add(size=12); f = bpy.context.object; fm = bpy.data.materials.new('floor'); fm.use_nodes = True
fb = next(n for n in fm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); fb.inputs['Base Color'].default_value = (.10, .045, .05, 1); fb.inputs['Roughness'].default_value = .5; f.data.materials.append(fm)
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
loc, at, lens = dict(front=((-1.1, -3.6, 1.15), (0, 0, .73), 62), back=((1.3, 3.6, 1.35), (0, .05, .73), 62), side=((-3.7, -.4, 1.0), (0, .05, .73), 62), face=((-.35, -1.5, 1.20), (0, 0, 1.12), 72), straight=((0, -1.7, 1.14), (0, 0, 1.12), 100))[view]
up = G.get('TALL', 0) * (1 if view in ('face', 'straight') else .42); loc = (*loc[:2], loc[2] + up); at = (*at[:2], at[2] + up); lens *= 1 if view in ('face', 'straight') else .98
co.location = loc; co.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens
if '--fast' in A: sc.render.resolution_percentage = 60
sc.render.resolution_x, sc.render.resolution_y = (900, 1000)
sc.render.filepath = os.path.abspath(A[1]); bpy.ops.render.render(write_still=True)
