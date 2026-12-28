"""Lights and materials for the street, shared by previews and by the bake."""
import bpy, math
from mathutils import Vector
def setup(lamps, samples, layer='all'):
    """layer: 'town' = everything but the heart, 'heart' = only the heart's light, 'all' = both."""
    P = dict(boards=.5, pave=.6, enamel=.25, leather=.5, pane=.05, wall=.7, stone=.7, wood=.6, iron=.45, brass=.35, cloth=.9, ground=.55, paint=.35, leaflet=.5, vein=.4, fuzz=.8, window=.1)
    for m in bpy.data.materials:
        m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
        vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'
        if m.name == 'ground': b.inputs['Base Color'].default_value = (.17, .075, .070, 1)
        elif m.name == 'window':  # lit rooms throw a little light into the street
            b.inputs['Base Color'].default_value = (.03, .02, .02, 1); sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(vc.outputs[0], sp.inputs[0]); ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = 0 if layer == 'heart' else 2.2
            nt.links.new(sp.outputs[0], ml.inputs[0]); nt.links.new(ml.outputs[0], b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value = (1, .56, .25, 1)
        else: nt.links.new(vc.outputs[0], b.inputs['Base Color'])
        if m.name in ('glow', 'sun', 'sign', 'beacon', 'ember'): nt.links.new(vc.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = dict(beacon=0 if layer == 'town' else 10, glow=0 if layer == 'heart' else 14, sun=0 if layer == 'town' else 2.6, sign=0 if layer == 'heart' else 1.6, ember=0 if layer == 'heart' else 3)[m.name]
        b.inputs['Roughness'].default_value = P.get(m.name, .5); b.inputs['Metallic'].default_value = 1 if m.name == 'brass' else 0
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
    for d in p.devices: d.use = d.type == 'OPTIX'
    sc.cycles.device = 'GPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.sample_clamp_indirect = 6; sc.cycles.max_bounces = 6
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.03, .012, .02, 1)
    def light(kind, loc, e, col, size, at=None):
        l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col
        if kind == 'AREA': l.size = size
        else: l.shadow_soft_size = size
        o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o)
        if at: o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        return o
    if layer == 'heart': w.node_tree.nodes['Background'].inputs[1].default_value = 0
    for loc, e, col, size in ([] if layer == 'heart' else lamps): light('POINT', loc, e * 2.2, col, size)
    if layer != 'town': light('AREA', (-15, 92, 11), 62000, (1, .46, .22), 20, (0, 0, 3))      # the heart's light down the street
    if layer == 'heart': return sc
    light('AREA', (10, -6, 34), 15000, (.42, .36, .74), 26, (0, 10, 0))       # cool plum fill from the vault
    light('AREA', (-20, 30, 36), 7000, (.95, .42, .34), 20, (4, 12, 0))
    return sc
