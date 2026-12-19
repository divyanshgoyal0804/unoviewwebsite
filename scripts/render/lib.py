"""Shared helpers for the UNOview procedural scenes (Blender 5.x, bpy as a module).

Everything is built from primitives and procedural nodes. No external models, textures or brands.
Coordinate convention: x to the right, y away from the camera, z up. Metres.
"""
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Matrix, Vector

BLUE = (0.0953, 0.2461, 1.0)  # approx linear of #5488FF is computed in srgb() below


def srgb(h):
    """'#RRGGBB' -> linear rgb tuple"""
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c)


SIGNAL = srgb("#5488FF")

# ---------------------------------------------------------------- scene setup


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    p = bpy.context.preferences.addons["cycles"].preferences
    p.compute_device_type = "METAL"
    p.get_devices()
    for d in p.devices:
        d.use = d.type == "METAL"
    sc.cycles.device = "GPU"
    return sc


def configure(sc, width, height, samples, denoise=True):
    sc.render.resolution_x = width
    sc.render.resolution_y = height
    sc.render.resolution_percentage = 100
    sc.cycles.samples = samples
    sc.cycles.use_denoising = denoise
    sc.cycles.denoiser = "OPENIMAGEDENOISE"
    sc.cycles.max_bounces = 8
    sc.cycles.diffuse_bounces = 4
    sc.cycles.glossy_bounces = 5
    sc.cycles.transmission_bounces = 6
    sc.cycles.transparent_max_bounces = 8
    sc.cycles.sample_clamp_indirect = 8
    sc.cycles.sample_clamp_direct = 0
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.02
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    sc.render.film_transparent = False
    sc.view_settings.view_transform = "AgX"
    try:
        sc.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    sc.view_settings.exposure = 0.0
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_depth = "8"


# shared camera: identical in all three hero scenes
CAM_LOC = (0.0, -9.0, 3.3)
CAM_PITCH_DEG = 8.0
CAM_LENS = 30.0
CAM_SENSOR_V = 24.0  # vertical fit: same vertical FOV for 16:10 and 4:5, so horizon is identical


def camera(sc, loc=CAM_LOC, pitch=CAM_PITCH_DEG, lens=CAM_LENS, shift_x=0.0, shift_y=0.0):
    cam = bpy.data.cameras.new("cam")
    cam.lens = lens
    cam.sensor_fit = "VERTICAL"
    cam.sensor_height = CAM_SENSOR_V
    cam.shift_x = shift_x
    cam.shift_y = shift_y
    cam.clip_start = 0.1
    cam.clip_end = 400
    cam.dof.use_dof = False
    ob = bpy.data.objects.new("cam", cam)
    sc.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (math.radians(90 - pitch), 0, 0)
    sc.camera = ob
    return ob


# ---------------------------------------------------------------- materials


def _node(nt, kind, x=0, y=0):
    n = nt.nodes.new(kind)
    n.location = (x, y)
    return n


def mat(name, color=(0.5, 0.5, 0.5), rough=0.5, metal=0.0, spec=0.5, coat=0.0, coat_rough=0.05,
        emit=None, emit_strength=0.0, rough_var=0.0, color_var=0.0, bump=0.0, bump_scale=60.0,
        noise_scale=14.0, alpha=1.0, transmission=0.0, ior=1.45, sheen=0.0, scale_coords="OBJECT",
        aniso=0.0, subsurface=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    out = nt.nodes["Material Output"]
    bsdf.inputs["Base Color"].default_value = (*color[:3], 1)
    bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["IOR"].default_value = ior
    bsdf.inputs["Specular IOR Level"].default_value = spec
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = coat_rough
    if transmission:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if alpha < 1:
        bsdf.inputs["Alpha"].default_value = alpha
    if sheen:
        bsdf.inputs["Sheen Weight"].default_value = sheen
        bsdf.inputs["Sheen Roughness"].default_value = 0.5
    if subsurface:
        bsdf.inputs["Subsurface Weight"].default_value = subsurface
    if emit is not None:
        bsdf.inputs["Emission Color"].default_value = (*emit[:3], 1)
        bsdf.inputs["Emission Strength"].default_value = emit_strength
    tc = None
    if rough_var or color_var or bump:
        tc = _node(nt, "ShaderNodeTexCoord", -900, 0)
        mp = _node(nt, "ShaderNodeMapping", -700, 0)
        nt.links.new(tc.outputs["Object" if scale_coords == "OBJECT" else "Generated"], mp.inputs["Vector"])
        n1 = _node(nt, "ShaderNodeTexNoise", -500, 100)
        n1.inputs["Scale"].default_value = noise_scale
        n1.inputs["Detail"].default_value = 8
        n1.inputs["Roughness"].default_value = 0.6
        nt.links.new(mp.outputs["Vector"], n1.inputs["Vector"])
    if rough_var:
        mr = _node(nt, "ShaderNodeMapRange", -250, 200)
        mr.inputs["From Min"].default_value = 0.3
        mr.inputs["From Max"].default_value = 0.7
        mr.inputs["To Min"].default_value = max(0.0, rough - rough_var)
        mr.inputs["To Max"].default_value = min(1.0, rough + rough_var)
        nt.links.new(n1.outputs["Fac"], mr.inputs["Value"])
        nt.links.new(mr.outputs["Result"], bsdf.inputs["Roughness"])
    if color_var:
        mix = _node(nt, "ShaderNodeMix", -250, 0)
        mix.data_type = "RGBA"
        mix.blend_type = "MULTIPLY"
        mix.inputs["Factor"].default_value = color_var
        mr2 = _node(nt, "ShaderNodeMapRange", -400, -100)
        mr2.inputs["From Min"].default_value = 0.35
        mr2.inputs["From Max"].default_value = 0.65
        mr2.inputs["To Min"].default_value = 0.35
        mr2.inputs["To Max"].default_value = 1.0
        n2 = _node(nt, "ShaderNodeTexNoise", -500, -250)
        n2.inputs["Scale"].default_value = noise_scale * 0.35
        n2.inputs["Detail"].default_value = 6
        nt.links.new(mp.outputs["Vector"], n2.inputs["Vector"])
        nt.links.new(n2.outputs["Fac"], mr2.inputs["Value"])
        nt.links.new(mr2.outputs["Result"], mix.inputs["B"])
        mix.inputs["A"].default_value = (*color[:3], 1)
        mix.inputs["B"].default_value = (1, 1, 1, 1)
        # mix B must be grey from noise
        cmb = _node(nt, "ShaderNodeCombineColor", -320, -200)
        for ch in ("Red", "Green", "Blue"):
            nt.links.new(mr2.outputs["Result"], cmb.inputs[ch])
        nt.links.new(cmb.outputs["Color"], mix.inputs["B"])
        nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    if bump:
        n3 = _node(nt, "ShaderNodeTexNoise", -500, -500)
        n3.inputs["Scale"].default_value = bump_scale
        n3.inputs["Detail"].default_value = 10
        nt.links.new(mp.outputs["Vector"], n3.inputs["Vector"])
        bn = _node(nt, "ShaderNodeBump", -250, -450)
        bn.inputs["Strength"].default_value = bump
        bn.inputs["Distance"].default_value = 0.01
        nt.links.new(n3.outputs["Fac"], bn.inputs["Height"])
        nt.links.new(bn.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def glass(name="glass", tint=(0.85, 0.95, 0.95), rough=0.02, ior=1.45):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*tint, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Transmission Weight"].default_value = 1.0
    b.inputs["IOR"].default_value = ior
    return m


def emissive(name, color, strength):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type not in ("OUTPUT_MATERIAL",):
            nt.nodes.remove(n)
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = (*color[:3], 1)
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs["Emission"], nt.nodes["Material Output"].inputs["Surface"])
    return m


def tiles_mat(name, base=(0.6, 0.6, 0.58), grout=(0.12, 0.12, 0.12), size=0.6, rough=0.12, gap=0.006,
              var=0.12, coat=0.0, bump=0.0):
    """Floor tiles via Brick texture (square) with per-tile colour variation. Uses object coords."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = _node(nt, "ShaderNodeTexCoord", -900, 0)
    mp = _node(nt, "ShaderNodeMapping", -700, 0)
    mp.inputs["Scale"].default_value = (1, 1, 1)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    br = _node(nt, "ShaderNodeTexBrick", -450, 0)
    br.inputs["Scale"].default_value = 1.0 / size
    br.inputs["Mortar Size"].default_value = gap / size
    br.inputs["Mortar Smooth"].default_value = 0.1
    br.inputs["Brick Width"].default_value = 1.0
    br.inputs["Row Height"].default_value = 1.0
    br.offset = 0.0
    br.inputs["Color1"].default_value = (*base, 1)
    br.inputs["Color2"].default_value = (*[c * (1 - var) for c in base], 1)
    br.inputs["Mortar"].default_value = (*grout, 1)
    nt.links.new(mp.outputs["Vector"], br.inputs["Vector"])
    nt.links.new(br.outputs["Color"], bsdf.inputs["Base Color"])
    # roughness: grout rough, tile glossy with noise
    nz = _node(nt, "ShaderNodeTexNoise", -450, -300)
    nz.inputs["Scale"].default_value = 3.0
    nz.inputs["Detail"].default_value = 9
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    mr = _node(nt, "ShaderNodeMapRange", -250, -300)
    mr.inputs["From Min"].default_value = 0.35
    mr.inputs["From Max"].default_value = 0.65
    mr.inputs["To Min"].default_value = max(0.02, rough - 0.06)
    mr.inputs["To Max"].default_value = rough + 0.22
    nt.links.new(nz.outputs["Fac"], mr.inputs["Value"])
    mx = _node(nt, "ShaderNodeMath", -100, -300)
    mx.operation = "MAXIMUM"
    nt.links.new(mr.outputs["Result"], mx.inputs[0])
    # grout -> rougher: use brick Fac (1 on brick? In Blender Fac=0 mortar? Fac is mortar mask inverted)
    inv = _node(nt, "ShaderNodeMath", -250, -450)
    inv.operation = "SUBTRACT"
    inv.inputs[0].default_value = 1.0
    nt.links.new(br.outputs["Fac"], inv.inputs[1])
    mul = _node(nt, "ShaderNodeMath", -100, -450)
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = 0.8
    nt.links.new(inv.outputs["Value"], mul.inputs[0])
    add = _node(nt, "ShaderNodeMath", 50, -380)
    add.operation = "ADD"
    nt.links.new(mr.outputs["Result"], add.inputs[0])
    nt.links.new(mul.outputs["Value"], add.inputs[1])
    nt.links.new(add.outputs["Value"], bsdf.inputs["Roughness"])
    bsdf.inputs["Specular IOR Level"].default_value = 0.6
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.04
    return m


def concrete_mat(name, base=(0.32, 0.32, 0.33), rough=0.55, wet=0.0, seed=1.0, stripes=None):
    """Poured concrete: mottled colour, roughness variation, fine bump. wet in 0..1 blends puddly gloss."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = _node(nt, "ShaderNodeTexCoord", -1000, 0)
    mp = _node(nt, "ShaderNodeMapping", -800, 0)
    mp.inputs["Location"].default_value = (seed * 3.1, seed * 1.7, 0)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    big = _node(nt, "ShaderNodeTexNoise", -600, 200)
    big.inputs["Scale"].default_value = 0.9
    big.inputs["Detail"].default_value = 6
    nt.links.new(mp.outputs["Vector"], big.inputs["Vector"])
    mid = _node(nt, "ShaderNodeTexNoise", -600, 0)
    mid.inputs["Scale"].default_value = 2.5
    mid.inputs["Detail"].default_value = 10
    nt.links.new(mp.outputs["Vector"], mid.inputs["Vector"])
    fine = _node(nt, "ShaderNodeTexNoise", -600, -200)
    fine.inputs["Scale"].default_value = 220
    fine.inputs["Detail"].default_value = 4
    nt.links.new(mp.outputs["Vector"], fine.inputs["Vector"])
    # colour: mix big & mid -> multiply
    r1 = _node(nt, "ShaderNodeMapRange", -380, 200)
    r1.inputs["From Min"].default_value = 0.3
    r1.inputs["From Max"].default_value = 0.7
    r1.inputs["To Min"].default_value = 0.8
    r1.inputs["To Max"].default_value = 1.08
    nt.links.new(big.outputs["Fac"], r1.inputs["Value"])
    r2 = _node(nt, "ShaderNodeMapRange", -380, 0)
    r2.inputs["From Min"].default_value = 0.35
    r2.inputs["From Max"].default_value = 0.65
    r2.inputs["To Min"].default_value = 0.9
    r2.inputs["To Max"].default_value = 1.06
    nt.links.new(mid.outputs["Fac"], r2.inputs["Value"])
    mm = _node(nt, "ShaderNodeMath", -200, 100)
    mm.operation = "MULTIPLY"
    nt.links.new(r1.outputs["Result"], mm.inputs[0])
    nt.links.new(r2.outputs["Result"], mm.inputs[1])
    cm = _node(nt, "ShaderNodeMix", -50, 100)
    cm.data_type = "RGBA"
    cm.blend_type = "MULTIPLY"
    cm.inputs["Factor"].default_value = 1.0
    cm.inputs["A"].default_value = (*base, 1)
    cb = _node(nt, "ShaderNodeCombineColor", -200, 0)
    for ch in ("Red", "Green", "Blue"):
        nt.links.new(mm.outputs["Value"], cb.inputs[ch])
    nt.links.new(cb.outputs["Color"], cm.inputs["B"])
    nt.links.new(cm.outputs["Result"], bsdf.inputs["Base Color"])
    # roughness
    rr = _node(nt, "ShaderNodeMapRange", -380, -200)
    rr.inputs["From Min"].default_value = 0.3
    rr.inputs["From Max"].default_value = 0.7
    rr.inputs["To Min"].default_value = rough - 0.06
    rr.inputs["To Max"].default_value = rough + 0.08
    nt.links.new(mid.outputs["Fac"], rr.inputs["Value"])
    if wet > 0:
        # puddle mask from big noise
        pm = _node(nt, "ShaderNodeMapRange", -380, -400)
        pm.inputs["From Min"].default_value = 0.66 - 0.2 * wet
        pm.inputs["From Max"].default_value = 0.70 - 0.2 * wet
        pm.inputs["To Min"].default_value = 0.0
        pm.inputs["To Max"].default_value = 1.0
        pm.clamp = True
        nt.links.new(big.outputs["Fac"], pm.inputs["Value"])
        pr = _node(nt, "ShaderNodeMix", -150, -350)
        pr.data_type = "FLOAT"
        nt.links.new(pm.outputs["Result"], pr.inputs["Factor"])
        nt.links.new(rr.outputs["Result"], pr.inputs[2])
        pr.inputs[3].default_value = 0.04
        nt.links.new(pr.outputs[0], bsdf.inputs["Roughness"])
        dk = _node(nt, "ShaderNodeMix", -150, -150)
        dk.data_type = "RGBA"
        nt.links.new(pm.outputs["Result"], dk.inputs["Factor"])
        nt.links.new(cm.outputs["Result"], dk.inputs["A"])
        dk.inputs["B"].default_value = (base[0] * 0.35, base[1] * 0.35, base[2] * 0.38, 1)
        nt.links.new(dk.outputs["Result"], bsdf.inputs["Base Color"])
    else:
        nt.links.new(rr.outputs["Result"], bsdf.inputs["Roughness"])
    bn = _node(nt, "ShaderNodeBump", -150, -550)
    bn.inputs["Strength"].default_value = 0.03
    bn.inputs["Distance"].default_value = 0.001
    nt.links.new(fine.outputs["Fac"], bn.inputs["Height"])
    nt.links.new(bn.outputs["Normal"], bsdf.inputs["Normal"])
    bsdf.inputs["Specular IOR Level"].default_value = 0.5
    return m


# ---------------------------------------------------------------- geometry


def _finish(ob, m=None, bevel=0.0, smooth=False, parent=None, bevel_seg=2):
    if m is not None:
        if isinstance(m, (list, tuple)):
            for mm in m:
                ob.data.materials.append(mm)
        else:
            ob.data.materials.append(m)
    if bevel:
        bv = ob.modifiers.new("bevel", "BEVEL")
        bv.width = bevel
        bv.segments = bevel_seg
        bv.limit_method = "ANGLE"
        bv.angle_limit = math.radians(35)
        bv.harden_normals = False
    if smooth:
        for p in ob.data.polygons:
            p.use_smooth = True
    if parent is not None:
        ob.parent = parent
    return ob


def link(ob):
    bpy.context.scene.collection.objects.link(ob)
    return ob


def box(name, center, dims, m=None, bevel=0.008, rot=(0, 0, 0), parent=None):
    """Axis aligned box with real dimensions baked into the mesh (so bevels and procedural coords are metric)."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= dims[0]
        v.co.y *= dims[1]
        v.co.z *= dims[2]
    bm.to_mesh(mesh)
    bm.free()
    ob = bpy.data.objects.new(name, mesh)
    link(ob)
    ob.location = center
    ob.rotation_euler = rot
    return _finish(ob, m, bevel, parent=parent)


def cyl(name, center, r, h, m=None, axis="Z", seg=32, bevel=0.0, parent=None, rot=(0, 0, 0), r2=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=(r if r2 is None else r2), depth=h)
    if axis == "X":
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "Y"))
    elif axis == "Y":
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "X"))
    bm.to_mesh(mesh)
    bm.free()
    ob = bpy.data.objects.new(name, mesh)
    link(ob)
    ob.location = center
    ob.rotation_euler = rot
    for p in ob.data.polygons:
        p.use_smooth = True
    if bevel:
        _finish(ob, m, bevel, parent=parent)
        # smooth shading with angle-based
    else:
        _finish(ob, m, 0, parent=parent)
    return ob


def sphere(name, center, r, m=None, seg=24, scale=(1, 1, 1), parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    for v in bm.verts:
        v.co.x *= scale[0]
        v.co.y *= scale[1]
        v.co.z *= scale[2]
    bm.to_mesh(mesh)
    bm.free()
    ob = bpy.data.objects.new(name, mesh)
    link(ob)
    ob.location = center
    for p in ob.data.polygons:
        p.use_smooth = True
    return _finish(ob, m, 0, parent=parent)


def plane(name, center, size, m=None, rot=(0, 0, 0)):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5)
    for v in bm.verts:
        v.co.x *= size[0]
        v.co.y *= size[1]
    bm.to_mesh(mesh)
    bm.free()
    ob = bpy.data.objects.new(name, mesh)
    link(ob)
    ob.location = center
    ob.rotation_euler = rot
    return _finish(ob, m, 0)


class Batch:
    """Many boxes merged into one mesh (cartons, shelves, bottles). One material per batch."""

    def __init__(self, name, m, bevel=0.004):
        self.name = name
        self.m = m
        self.bevel = bevel
        self.bm = bmesh.new()

    def box(self, center, dims, rz=0.0, rx=0.0, ry=0.0):
        bm = self.bm
        geom = bmesh.ops.create_cube(bm, size=1.0)["verts"]
        mat_ = (Matrix.Translation(center) @ Matrix.Rotation(rz, 4, "Z") @ Matrix.Rotation(ry, 4, "Y")
                @ Matrix.Rotation(rx, 4, "X") @ Matrix.Diagonal((dims[0], dims[1], dims[2], 1.0)))
        bmesh.ops.transform(bm, matrix=mat_, verts=geom)

    def cyl(self, center, r, h, seg=16, axis="Z", r2=None):
        bm = self.bm
        res = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=(r if r2 is None else r2), depth=h)
        verts = res["verts"]
        if axis == "X":
            bmesh.ops.rotate(bm, verts=verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "Y"))
        elif axis == "Y":
            bmesh.ops.rotate(bm, verts=verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "X"))
        bmesh.ops.translate(bm, verts=verts, vec=center)

    def sphere(self, center, r, scale=(1, 1, 1), seg=8):
        bm = self.bm
        res = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(4, seg // 2), radius=r)
        verts = res["verts"]
        bmesh.ops.scale(bm, vec=scale, verts=verts)
        bmesh.ops.translate(bm, verts=verts, vec=center)

    def build(self, smooth=False):
        mesh = bpy.data.meshes.new(self.name)
        self.bm.to_mesh(mesh)
        self.bm.free()
        ob = bpy.data.objects.new(self.name, mesh)
        link(ob)
        return _finish(ob, self.m, self.bevel, smooth=smooth)


# ---------------------------------------------------------------- lights


def area(name, loc, size, energy, color=(1, 1, 1), rot=(0, 0, 0), shape="RECTANGLE", spread=None, target=None):
    ld = bpy.data.lights.new(name, "AREA")
    ld.shape = shape
    ld.size = size[0]
    if shape == "RECTANGLE":
        ld.size_y = size[1]
    ld.energy = energy
    ld.color = color
    if spread:
        ld.spread = math.radians(spread)
    ob = bpy.data.objects.new(name, ld)
    link(ob)
    ob.location = loc
    ob.rotation_euler = rot
    if target is not None:
        point_at(ob, target)
    return ob


def point_at(ob, target):
    d = Vector(target) - Vector(ob.location)
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def spot(name, loc, target, energy, angle=60, blend=0.5, color=(1, 1, 1), radius=0.05):
    ld = bpy.data.lights.new(name, "SPOT")
    ld.energy = energy
    ld.spot_size = math.radians(angle)
    ld.spot_blend = blend
    ld.color = color
    ld.shadow_soft_size = radius
    ob = bpy.data.objects.new(name, ld)
    link(ob)
    ob.location = loc
    point_at(ob, target)
    return ob


def point(name, loc, energy, color=(1, 1, 1), radius=0.05):
    ld = bpy.data.lights.new(name, "POINT")
    ld.energy = energy
    ld.color = color
    ld.shadow_soft_size = radius
    ob = bpy.data.objects.new(name, ld)
    link(ob)
    ob.location = loc
    return ob


def sun(name, rot_deg, energy, color=(1, 1, 1), angle=1.5):
    ld = bpy.data.lights.new(name, "SUN")
    ld.energy = energy
    ld.color = color
    ld.angle = math.radians(angle)
    ob = bpy.data.objects.new(name, ld)
    link(ob)
    ob.rotation_euler = [math.radians(a) for a in rot_deg]
    return ob


def sky(sc, top=(0.02, 0.04, 0.09), horizon=(0.5, 0.3, 0.2), bottom=(0.02, 0.02, 0.03), strength=1.0,
        horizon_pow=0.35):
    """Gradient world: visible through windows and as ambient fill."""
    w = bpy.data.worlds.new("world")
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Strength"].default_value = strength
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nz = nt.nodes.new("ShaderNodeVectorMath")
    nz.operation = "NORMALIZE"
    nt.links.new(tc.outputs["Object"], nz.inputs[0])
    nt.links.new(nz.outputs["Vector"], sep.inputs["Vector"])
    # use direction vector z: Generated for world = direction/2+0.5
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 1.0
    mr.clamp = True
    nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
    pw = nt.nodes.new("ShaderNodeMath")
    pw.operation = "POWER"
    pw.inputs[1].default_value = horizon_pow
    nt.links.new(mr.outputs["Result"], pw.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*horizon, 1)
    ramp.color_ramp.elements[1].color = (*top, 1)
    nt.links.new(pw.outputs["Value"], ramp.inputs["Fac"])
    # below horizon
    mr2 = nt.nodes.new("ShaderNodeMapRange")
    mr2.inputs["From Min"].default_value = 0.0
    mr2.inputs["From Max"].default_value = -0.05
    mr2.clamp = True
    nt.links.new(sep.outputs["Z"], mr2.inputs["Value"])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(mr2.outputs["Result"], mix.inputs["Factor"])
    nt.links.new(ramp.outputs["Color"], mix.inputs["A"])
    mix.inputs["B"].default_value = (*bottom, 1)
    nt.links.new(mix.outputs["Result"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    return w


def render(sc, path):
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)


def parse_args(defaults):
    """usage: python scene.py -- draft|final|tall [out]"""
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    mode = argv[0] if argv else "draft"
    return mode, argv[1:]


def resolution(mode):
    """returns (w, h, samples, tag)"""
    return {
        "draft": (640, 400, 32, "draft"),
        "draft-tall": (400, 500, 32, "draft-tall"),
        "mid": (1000, 625, 64, "mid"),
        "final": (2000, 1250, 112, "final"),
        "tall": (1120, 1400, 112, "tall"),
    }[mode]
