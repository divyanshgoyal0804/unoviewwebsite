"""Reusable set pieces for the UNOview scenes: plants, ceilings, backdrops, furniture, signage-free graphics."""
import math
import random

import bpy
import bmesh
from mathutils import Matrix, Vector

from lib import (glass, box, cyl, sphere, plane, mat, emissive, Batch, link, srgb, SIGNAL, concrete_mat, area, point, _finish)


def facade_mat(name="facade", wall=(0.06, 0.06, 0.07), cell=(3.2, 3.4), lit=0.45, strength=1.0, warm=(1.0, 0.7, 0.4)):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != "OUTPUT_MATERIAL":
            nt.nodes.remove(n)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])
    comb = nt.nodes.new("ShaderNodeCombineXYZ")
    # use x+y (facades along both axes) as horizontal coordinate
    add = nt.nodes.new("ShaderNodeMath")
    add.operation = "ADD"
    nt.links.new(sep.outputs["X"], add.inputs[0])
    nt.links.new(sep.outputs["Y"], add.inputs[1])
    nt.links.new(add.outputs["Value"], comb.inputs["X"])
    nt.links.new(sep.outputs["Z"], comb.inputs["Y"])
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Brick Width"].default_value = cell[0]
    br.inputs["Row Height"].default_value = cell[1]
    br.inputs["Mortar Size"].default_value = 0.0
    br.offset = 0.0
    br.inputs["Color1"].default_value = (0.02, 0.025, 0.03, 1)
    br.inputs["Color2"].default_value = (0.02, 0.025, 0.03, 1)
    nt.links.new(comb.outputs["Vector"], br.inputs["Vector"])
    # window box: use cell-local coords from brick "Fac"? Use a separate voronoi for randomness per cell
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.inputs["Scale"].default_value = 1.0 / cell[0]
    vor.feature = "F1"
    nt.links.new(comb.outputs["Vector"], vor.inputs["Vector"])
    # window mask by modulo
    def mod(axis_out, size, lo, hi):
        m_ = nt.nodes.new("ShaderNodeMath")
        m_.operation = "PINGPONG"
        m_.inputs[1].default_value = size
        nt.links.new(axis_out, m_.inputs[0])
        r = nt.nodes.new("ShaderNodeMapRange")
        r.inputs["From Min"].default_value = lo
        r.inputs["From Max"].default_value = hi
        r.clamp = True
        nt.links.new(m_.outputs["Value"], r.inputs["Value"])
        s = nt.nodes.new("ShaderNodeMath")
        s.operation = "GREATER_THAN"
        s.inputs[1].default_value = 0.5
        nt.links.new(r.outputs["Result"], s.inputs[0])
        return s
    mx = mod(add.outputs["Value"], cell[0] / 1.0, cell[0] * 0.12, cell[0] * 0.14)
    mz = mod(sep.outputs["Z"], cell[1] / 1.0, cell[1] * 0.2, cell[1] * 0.23)
    wmask = nt.nodes.new("ShaderNodeMath")
    wmask.operation = "MULTIPLY"
    nt.links.new(mx.outputs["Value"], wmask.inputs[0])
    nt.links.new(mz.outputs["Value"], wmask.inputs[1])
    # lit random per cell
    cellid = nt.nodes.new("ShaderNodeMath")
    cellid.operation = "FLOOR"
    d1 = nt.nodes.new("ShaderNodeMath")
    d1.operation = "DIVIDE"
    d1.inputs[1].default_value = cell[0]
    nt.links.new(add.outputs["Value"], d1.inputs[0])
    d2 = nt.nodes.new("ShaderNodeMath")
    d2.operation = "DIVIDE"
    d2.inputs[1].default_value = cell[1]
    nt.links.new(sep.outputs["Z"], d2.inputs[0])
    f1 = nt.nodes.new("ShaderNodeMath"); f1.operation = "FLOOR"
    f2 = nt.nodes.new("ShaderNodeMath"); f2.operation = "FLOOR"
    nt.links.new(d1.outputs["Value"], f1.inputs[0])
    nt.links.new(d2.outputs["Value"], f2.inputs[0])
    wn = nt.nodes.new("ShaderNodeTexWhiteNoise")
    wn.noise_dimensions = "2D"
    cv = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(f1.outputs["Value"], cv.inputs["X"])
    nt.links.new(f2.outputs["Value"], cv.inputs["Y"])
    nt.links.new(cv.outputs["Vector"], wn.inputs["Vector"])
    lt = nt.nodes.new("ShaderNodeMath")
    lt.operation = "LESS_THAN"
    lt.inputs[1].default_value = lit
    nt.links.new(wn.outputs["Value"], lt.inputs[0])
    on = nt.nodes.new("ShaderNodeMath")
    on.operation = "MULTIPLY"
    nt.links.new(lt.outputs["Value"], on.inputs[0])
    nt.links.new(wmask.outputs["Value"], on.inputs[1])
    emit = nt.nodes.new("ShaderNodeEmission")
    emit.inputs["Color"].default_value = (*warm, 1)
    nt.links.new(on.outputs["Value"], emit.inputs["Strength"])
    # strength scaling
    sc_ = nt.nodes.new("ShaderNodeMath")
    sc_.operation = "MULTIPLY"
    sc_.inputs[1].default_value = strength
    nt.links.new(on.outputs["Value"], sc_.inputs[0])
    nt.links.new(sc_.outputs["Value"], emit.inputs["Strength"])
    dif = nt.nodes.new("ShaderNodeBsdfDiffuse")
    dif.inputs["Color"].default_value = (*wall, 1)
    dif.inputs["Roughness"].default_value = 0.9
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(wmask.outputs["Value"], mix.inputs["Fac"])
    nt.links.new(dif.outputs["BSDF"], mix.inputs[1])
    nt.links.new(emit.outputs["Emission"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
    return m


def city_backdrop(y_near=40, y_far=140, seed=3, spread=130, lit=0.4, tone=(0.05, 0.055, 0.07), rng=None, hmax=38, ground=True):
    r = rng or random.Random(seed)
    fm = facade_mat("facade", wall=tone, lit=lit)
    fm2 = facade_mat("facade2", wall=(tone[0] * 1.4, tone[1] * 1.3, tone[2] * 1.3), cell=(3.0, 3.2), lit=lit * 0.8)
    x = -spread
    while x < spread:
        w = r.uniform(9, 22)
        d = r.uniform(12, 20)
        h = r.uniform(hmax * 0.5, hmax) if r.random() < 0.6 else r.uniform(hmax * 0.3, hmax * 0.5)
        y = r.uniform(y_near, y_far)
        box("bld", (x + w / 2, y, h / 2 - 0.2), (w, d, h), fm if r.random() < 0.5 else fm2, bevel=0)
        # water tank / roof clutter
        if r.random() < 0.6:
            cyl("tank", (x + w * 0.3, y, h + 0.9), 0.9, 1.8, mat("tank", (0.03, 0.03, 0.035), rough=0.7), seg=12)
        x += w * r.uniform(0.7, 1.05)
    if ground:
      plane("ground_out", (0, 60, -0.18), (600, 400), mat("road", (0.035, 0.035, 0.04), rough=0.85, rough_var=0.1, bump=0.2, bump_scale=30))


def tree(loc, h=6.0, r=2.4, seed=1, col=(0.02, 0.05, 0.02)):
    rr = random.Random(seed)
    trunk = mat("trunk", (0.05, 0.035, 0.025), rough=0.9)
    cyl("trunk", (loc[0], loc[1], loc[2] + h * 0.3), 0.18, h * 0.6, trunk, seg=8, r2=0.1)
    leaf = mat("foliage", col, rough=0.8, rough_var=0.1, color_var=0.5, noise_scale=3.0)
    for i in range(14):
        a = rr.uniform(0, 6.28)
        d = rr.uniform(0, r * 0.7)
        sphere("fol", (loc[0] + math.cos(a) * d, loc[1] + math.sin(a) * d * 0.8, loc[2] + h * 0.72 + rr.uniform(-0.8, 1.4)),
               rr.uniform(r * 0.45, r * 0.75), leaf, seg=10)


def plant(loc, h=1.6, seed=0, pot_col=(0.16, 0.16, 0.17), kind="palm", scale=1.0):
    rr = random.Random(seed)
    x, y, z = loc
    pot = mat("pot", pot_col, rough=0.5, rough_var=0.1, bump=0.2)
    cyl("pot", (x, y, z + 0.28 * scale), 0.3 * scale, 0.56 * scale, pot, seg=24, r2=0.22 * scale, bevel=0.01)
    soil = mat("soil", (0.02, 0.015, 0.012), rough=0.95)
    cyl("soil", (x, y, z + 0.55 * scale), 0.26 * scale, 0.02, soil, seg=16)
    leaf = mat("leaf", (0.04, 0.16, 0.05), rough=0.45, rough_var=0.1, color_var=0.6, noise_scale=8.0, sheen=0.2)
    leaf2 = mat("leaf2", (0.06, 0.2, 0.06), rough=0.45, color_var=0.5, noise_scale=8.0)
    n = 16 if kind == "palm" else 24
    for i in range(n):
        a = rr.uniform(0, 6.283)
        tilt = rr.uniform(0.25, 1.0)
        L = rr.uniform(0.55, 0.95) * (h / 1.6) * scale
        for k in range(4):
            t = (k + 0.5) / 4
            hh = z + 0.55 * scale + (h * 0.5 * scale) * (0.5 + 0.5 * math.cos(tilt * t * 1.9)) * (0.4 + 0.6 * (1 - tilt))
            rad = L * t * math.sin(tilt) * 1.1
            lx = x + math.cos(a) * rad
            ly = y + math.sin(a) * rad
            lz = z + 0.55 * scale + L * 0.9 * math.sin(t * (1.5 - tilt * 0.5)) * (1 if tilt < 0.7 else 0.8) - (t ** 2) * L * 0.4 * tilt
            s = sphere("lf", (lx, ly, lz), L * 0.2, leaf if rr.random() < 0.6 else leaf2, seg=8, scale=(1.0, 0.34, 0.1) if kind == "palm" else (1, 0.8, 0.1))
            s.rotation_euler = (0, -(t * 0.9 + tilt * 0.3), a)


def ceiling_grid(z, x0, x1, y0, y1, strips_x, strip_len=2.4, strip_w=0.12, col=(1.0, 0.86, 0.68), strength=14.0,
                 pitch=0.0, beam_col=(0.8, 0.8, 0.8), beams=True, ceil_col=0.55):
    """Ceiling slab + linear light strips along y + tee-grid beams"""
    ceil = box("ceiling", ((x0 + x1) / 2, (y0 + y1) / 2, z + 0.1), (x1 - x0, y1 - y0, 0.2),
               mat("ceil", (ceil_col, ceil_col, ceil_col * 1.02), rough=0.7, color_var=0.1), bevel=0)
    em = emissive("strip", col, strength)
    body = mat("stripbody", (0.7, 0.7, 0.7), rough=0.4, metal=0.5)
    for x in strips_x:
        y = y0
        while y < y1:
            box("strip", (x, y + strip_len / 2, z - 0.02), (strip_w, strip_len - 0.04, 0.04), em, bevel=0.005)
            y += strip_len + 0.35
        box("trunk", (x, (y0 + y1) / 2, z - 0.01), (strip_w + 0.04, y1 - y0, 0.015), body, bevel=0)
    if beams:
        bm = mat("beam", beam_col, rough=0.6)
        for yy in range(int(y0), int(y1) + 1, 4):
            box("beam", ((x0 + x1) / 2, yy, z - 0.18), (x1 - x0, 0.2, 0.36), bm, bevel=0.01)
    return ceil


def mullion_wall(y, x0, x1, z0, z1, pitch=2.4, thick=0.09, depth=0.14, col=(0.05, 0.055, 0.06), transom_z=None, door_at=None):
    m = mat("alu", col, rough=0.38, metal=0.8, rough_var=0.08, noise_scale=40)
    x = x0
    while x <= x1 + 0.01:
        box("mull", (x, y, (z0 + z1) / 2), (thick, depth, z1 - z0), m, bevel=0.008)
        x += pitch
    for z in ([transom_z] if transom_z else []) + [z0 + 0.1, z1 - 0.05]:
        box("trans", ((x0 + x1) / 2, y, z), (x1 - x0, depth, 0.08), m, bevel=0.008)
    return m


def glass_pane(y, x0, x1, z0, z1, tint=(0.8, 0.9, 0.92), refl=0.08):
    """Thin pane that mostly passes light but adds a faint reflection layer."""
    from lib import glass
    g = glass("pane", tint)
    return plane("pane", ((x0 + x1) / 2, y, (z0 + z1) / 2), (x1 - x0, z1 - z0), g, rot=(math.pi / 2, 0, 0))


def sofa(loc, rot_z=0.0, col=(0.12, 0.14, 0.2), w=2.2, seat_h=0.42):
    root = bpy.data.objects.new("sofa", None)
    link(root)
    fab = mat("sofa_fab", col, rough=0.9, sheen=0.6, rough_var=0.05, bump=0.3, bump_scale=300)
    legs = mat("legs", (0.08, 0.06, 0.05), rough=0.4, metal=0.6)
    parts = [
        box("base", (0, 0, seat_h * 0.5 + 0.08), (w, 0.9, seat_h - 0.1), fab, bevel=0.05),
        box("back", (0, -0.38, 0.62), (w, 0.2, 0.55), fab, bevel=0.06),
        box("armL", (-w / 2 + 0.1, 0, 0.5), (0.2, 0.9, 0.5), fab, bevel=0.06),
        box("armR", (w / 2 - 0.1, 0, 0.5), (0.2, 0.9, 0.5), fab, bevel=0.06),
    ]
    for sx in (-1, 1):
        for sy in (-1, 1):
            parts.append(cyl("leg", (sx * (w / 2 - 0.1), sy * 0.35, 0.04), 0.02, 0.08, legs, seg=8))
    for i in range(2):
        parts.append(box("cush", (-w / 4 + i * w / 2, 0.05, seat_h + 0.08), (w / 2 - 0.18, 0.7, 0.14), fab, bevel=0.05))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    return root


def counter(loc, w=5.0, rot_z=0.0, wood=(0.32, 0.17, 0.08), top=(0.85, 0.85, 0.83), accent=None):
    """Reception counter: wood front, stone top, recessed warm strip, items."""
    root = bpy.data.objects.new("counter", None)
    link(root)
    woodm = mat("wood", wood, rough=0.45, rough_var=0.1, color_var=0.5, noise_scale=3.0, bump=0.1, bump_scale=120)
    stone = mat("stone", top, rough=0.18, coat=0.4, rough_var=0.05, color_var=0.15, noise_scale=3)
    dark = mat("cdark", (0.02, 0.02, 0.025), rough=0.5)
    glow = emissive("cglow", (1.0, 0.75, 0.45), 5.0)
    parts = [
        box("front", (0, 0, 0.55), (w, 0.7, 1.1), woodm, bevel=0.02),
        box("top", (0, 0.05, 1.13), (w + 0.1, 0.95, 0.07), stone, bevel=0.012),
        box("toe", (0, 0.04, 0.04), (w - 0.1, 0.6, 0.08), dark, bevel=0),
        box("glow", (0, 0.35, 0.12), (w - 0.2, 0.02, 0.02), glow, bevel=0),
        box("upper", (0, -0.26, 1.35), (w, 0.1, 0.4), stone, bevel=0.01),
    ]
    # monitor, small items
    parts.append(box("mon", (-w * 0.25, -0.1, 1.35), (0.5, 0.03, 0.32), dark, bevel=0.01))
    parts.append(box("mon2", (w * 0.2, -0.1, 1.35), (0.5, 0.03, 0.32), dark, bevel=0.01))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    return root


def pendant(loc, col=(1.0, 0.82, 0.6), strength=40, r=0.35, drop=1.2):
    box("cord", (loc[0], loc[1], loc[2] + drop / 2), (0.01, 0.01, drop), mat("cord", (0.02, 0.02, 0.02)), bevel=0)
    sphere("pend", loc, r, emissive("pend", col, strength), seg=16)


def bollard(loc, h=0.9, col=(0.9, 0.7, 0.05)):
    cyl("bol", (loc[0], loc[1], h / 2), 0.07, h, mat("bol", col, rough=0.4, coat=0.5), seg=12, bevel=0.0)


def pallet(loc, rot_z=0.0, w=1.2, d=1.0, h_goods=1.2, wrap=True, seed=0, tone=None):
    """Wooden pallet loaded with cartons, optional stretch wrap."""
    rr = random.Random(seed)
    x, y, z = loc
    root = bpy.data.objects.new("pallet", None)
    link(root)
    wood = mat("palwood", (0.30, 0.20, 0.10), rough=0.8, color_var=0.5, noise_scale=6.0, rough_var=0.1, bump=0.3, bump_scale=150)
    b = Batch("pal", wood, bevel=0.004)
    for sx in (-1, 0, 1):
        b.box((sx * (w / 2 - 0.05), 0, 0.07), (0.1, d, 0.1))
    b.box((0, 0, 0.145), (w, d, 0.018))
    for i in range(5):
        b.box((0, -d / 2 + 0.06 + i * (d - 0.12) / 4, 0.145 + 0.014), (w, 0.1, 0.018))
    o = b.build()
    o.parent = root
    t = tone or [(0.38, 0.27, 0.15), (0.42, 0.30, 0.17), (0.34, 0.24, 0.13)]
    mats = [mat("carton%d" % i, c, rough=0.85, color_var=0.35, noise_scale=10, bump=0.12, bump_scale=200) for i, c in enumerate(t)]
    z0 = 0.17
    layer_h = rr.choice([0.28, 0.32, 0.36])
    nz = max(1, int(h_goods / layer_h))
    cols = 2 if rr.random() < 0.5 else 3
    batches = [Batch("ct%d" % i, m_, bevel=0.006) for i, m_ in enumerate(mats)]
    cw = (w - 0.02) / cols
    ch = (d - 0.02) / 2
    for L in range(nz):
        for cx in range(cols):
            for cy in range(2):
                bx = -w / 2 + cw / 2 + cx * cw + 0.01
                by = -d / 2 + ch / 2 + cy * ch + 0.01
                batches[rr.randrange(len(batches))].box((bx + rr.uniform(-0.01, 0.01), by + rr.uniform(-0.01, 0.01), z0 + layer_h * (L + 0.5)),
                                                         (cw - 0.012, ch - 0.012, layer_h - 0.008), rz=rr.uniform(-0.01, 0.01))
    for bt in batches:
        bt.build().parent = root
    if wrap:
        wm = bpy.data.materials.new("wrap")
        wm.use_nodes = True
        nb = wm.node_tree.nodes["Principled BSDF"]
        nb.inputs["Base Color"].default_value = (0.9, 0.93, 0.95, 1)
        nb.inputs["Roughness"].default_value = 0.12
        nb.inputs["Alpha"].default_value = 0.14
        nb.inputs["Coat Weight"].default_value = 0.5
        wr = box("wrap", (0, 0, z0 + layer_h * nz / 2), (w + 0.03, d + 0.03, layer_h * nz + 0.02), wm, bevel=0.02)
        wr.parent = root
    root.location = (x, y, z)
    root.rotation_euler = (0, 0, rot_z)
    return root


GOODS_COLS = [(0.38, 0.10, 0.08), (0.62, 0.48, 0.12), (0.10, 0.22, 0.36), (0.12, 0.30, 0.18), (0.70, 0.68, 0.62), (0.34, 0.2, 0.12),
              (0.38, 0.22, 0.36), (0.08, 0.08, 0.10), (0.55, 0.28, 0.10), (0.2, 0.42, 0.46), (0.85, 0.84, 0.8), (0.5, 0.5, 0.52)]


def goods_batches(prefix="g", cols=None, bevel=0.003):
    cols = cols or GOODS_COLS
    return [Batch(prefix + str(i), mat(prefix + "m%d" % i, c, rough=0.4 + 0.05 * (i % 4), coat=0.2 if i % 3 == 0 else 0.0, rough_var=0.1,
                                      color_var=0.25, noise_scale=30), bevel=bevel) for i, c in enumerate(cols)]


def gondola(cx, y0, length, height, rot_x_sign=1, seed=0, shelves=5, depth=0.5, batches=None, frame_mat=None, sides=(1, -1), fill=0.92, edge=None):
    """Double sided shelf unit running along y starting at y0. Fronts face +/-x."""
    rr = random.Random(seed)
    fm = frame_mat or mat("shelf_frame", (0.78, 0.79, 0.8), rough=0.4, metal=0.8, rough_var=0.1)
    fb = Batch("gframe", fm, bevel=0.003)
    n_bays = int(length / 1.0)
    bay = length / n_bays
    for k in range(n_bays + 1):
        for sx in (-1, 1):
            fb.box((cx + sx * (depth + 0.02), y0 + k * bay, height / 2), (0.04, 0.05, height))
    fb.box((cx, y0 + length / 2, 0.08), (depth * 2 + 0.1, length, 0.16))
    shelf_z = [0.25 + i * (height - 0.35) / (shelves - 1) for i in range(shelves)]
    for z in shelf_z:
        fb.box((cx, y0 + length / 2, z), (depth * 2 + 0.06, length, 0.03))
    fb.box((cx, y0 + length / 2, height + 0.02), (depth * 2 + 0.1, length, 0.04))
    fb.box((cx, y0 + length / 2, height / 2), (0.02, length, height))  # back panel
    fb.build()
    if edge is not None:
        for z in shelf_z[:-1]:
            for s in sides:
                box('edge', (cx + s * (depth + 0.045), y0 + length / 2, z + 0.045), (0.012, length - 0.02, 0.05), edge, bevel=0)
    for s in sides:
        for zi, z in enumerate(shelf_z[:-1] if shelves > 1 else shelf_z):
            ymax = y0 + length
            y = y0 + 0.05
            # choose a product family per segment
            while y < ymax - 0.1:
                b = batches[rr.randrange(len(batches))]
                w = rr.uniform(0.2, 0.42)
                if y + w > ymax:
                    break
                row_h = (shelf_z[zi + 1] - z) - 0.08
                h = rr.uniform(0.5, 0.95) * row_h
                n_deep = rr.choice([1, 2, 2])
                kind = rr.random()
                reps = rr.randint(2, 5)
                for rpt in range(reps):
                    yy = y + w / 2
                    if yy > ymax - 0.1:
                        break
                    for dd in range(n_deep):
                        px = cx + s * (0.14 + dd * 0.22)
                        if kind < 0.45:
                            b.box((px, yy, z + 0.015 + h / 2), (0.19, w * 0.92, h), rz=rr.uniform(-0.03, 0.03))
                        elif kind < 0.75:
                            b.cyl((px, yy, z + 0.015 + h / 2), min(0.05, w * 0.45), h, seg=10)
                        else:
                            b.box((px, yy, z + 0.015 + h * 0.35), (0.1, w * 0.95, h * 0.7), rz=rr.uniform(-0.06, 0.06), ry=rr.uniform(-0.05, 0.05))
                    y += w
                y += rr.uniform(0.0, 0.1)


def chiller(cx, y0, length, height=2.0, depth=0.75, facing=-1, glow=(0.8, 0.9, 1.0), batches=None, seed=0):
    rr = random.Random(seed)
    body = mat("chiller_body", (0.82, 0.83, 0.85), rough=0.3, metal=0.3)
    dark = mat("chiller_dark", (0.03, 0.03, 0.035), rough=0.4)
    box("chbody", (cx + facing * -depth / 2, y0 + length / 2, height / 2), (depth, length, height), body, bevel=0.01)
    inner = emissive("chinner", glow, 2.5)
    box("chinner", (cx - facing * 0.02, y0 + length / 2, height / 2 - 0.05), (0.02, length - 0.1, height - 0.2), inner, bevel=0)
    # product rows lit
    for zi in range(5):
        z = 0.35 + zi * 0.34
        y = y0 + 0.1
        while y < y0 + length - 0.2:
            b = batches[rr.randrange(len(batches))]
            w = rr.uniform(0.1, 0.2)
            for k in range(rr.randint(2, 4)):
                b.cyl((cx + facing * 0.15, y + w / 2, z + 0.1), w * 0.4, 0.24 + rr.uniform(0, 0.06), seg=10)
                y += w
            y += 0.04
    # doors frame (glass with faint reflection)
    gl = glass("chglass", (0.95, 0.98, 1.0))
    box("chglass", (cx + facing * 0.03, y0 + length / 2, height / 2), (0.02, length, height - 0.15), gl, bevel=0)
    for k in range(int(length / 0.9) + 1):
        box("chdiv", (cx + facing * 0.045, y0 + k * 0.9, height / 2), (0.04, 0.04, height - 0.1), dark, bevel=0.003)
    box("chtop", (cx + facing * 0.05, y0 + length / 2, height + 0.1), (depth + 0.1, length, 0.2), dark, bevel=0.01)


def rack(cx, y0, length, levels=4, level_h=1.55, depth=1.1, bay=2.7, seed=0, fill=0.85, upright=(0.12, 0.14, 0.2), beam=(0.85, 0.42, 0.05),
         tones=None, wrap_chance=0.4):
    """Selective pallet racking run along y, cartons on pallets in each bay. Open both sides."""
    rr = random.Random(seed)
    up = Batch("upr", mat("upright", upright, rough=0.4, metal=0.6, rough_var=0.1, color_var=0.3), bevel=0.004)
    bm_ = Batch("beam", mat("beam", beam, rough=0.4, metal=0.3, coat=0.3), bevel=0.004)
    n = max(1, int(length / bay))
    H = levels * level_h + 0.2
    for k in range(n + 1):
        for sx in (-1, 1):
            up.box((cx + sx * depth / 2, y0 + k * bay, H / 2), (0.09, 0.09, H))
        for z in (0.3, H - 0.4):
            up.box((cx, y0 + k * bay, z), (depth, 0.03, 0.05), ry=0.0)
    for L in range(levels):
        z = 0.35 + L * level_h
        for sx in (-1, 1):
            bm_.box((cx + sx * depth / 2, y0 + n * bay / 2, z), (0.06, n * bay, 0.12))
    up.build()
    bm_.build()
    t = tones or [(0.38, 0.27, 0.15), (0.44, 0.32, 0.18), (0.32, 0.23, 0.13), (0.62, 0.6, 0.55)]
    cart = [Batch("rc%d" % i, mat("rcarton%d" % i, c, rough=0.85, color_var=0.35, noise_scale=10, bump=0.1, bump_scale=200), bevel=0.005)
            for i, c in enumerate(t)]
    wood = Batch("rpal", mat("rpalwood", (0.30, 0.20, 0.10), rough=0.8, color_var=0.5, noise_scale=6.0), bevel=0.003)
    wraps = Batch("rwrap", mat("rwrapm", (0.85, 0.88, 0.9), rough=0.2, alpha=0.18, coat=0.5), bevel=0.01)
    for k in range(n):
        yc0 = y0 + k * bay
        for L in range(levels):
            z = 0.35 + L * level_h + 0.06
            for pp in range(2):
                if rr.random() > fill:
                    continue
                py = yc0 + 0.7 + pp * 1.25 + rr.uniform(-0.05, 0.05)
                wood.box((cx, py, z + 0.07), (1.0, 1.15, 0.14))
                h = rr.uniform(0.7, level_h - 0.35)
                layer = rr.choice([0.3, 0.35, 0.4])
                nl = max(1, int(h / layer))
                cols = rr.choice([2, 3])
                for lz in range(nl):
                    b = cart[rr.randrange(len(cart))]
                    for cxx in range(cols):
                        for cyy in range(2):
                            b.box((cx - 0.4 + cxx * (0.8 / (cols - 1) if cols > 1 else 0), py - 0.28 + cyy * 0.56,
                                   z + 0.14 + layer * (lz + 0.5)), (0.8 / cols - 0.01 + 0.02, 0.54, layer - 0.01), rz=rr.uniform(-0.02, 0.02))
                if rr.random() < wrap_chance:
                    wraps.box((cx, py, z + 0.14 + layer * nl / 2), (0.88, 1.1, layer * nl + 0.02))
    for c in cart:
        c.build()
    wood.build()
    wraps.build()


def tyre(loc, r=0.3, w=0.2, axis="Z", rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r - w * 0.35, minor_radius=w * 0.5, major_segments=36, minor_segments=14, location=loc)
    ob = bpy.context.active_object
    ob.scale = (1, 1, 0.95)
    ob.rotation_euler = rot
    ob.data.materials.append(mat("tyre_s", (0.02, 0.02, 0.022), rough=0.8, rough_var=0.12, bump=0.25, bump_scale=200, noise_scale=70))
    for p in ob.data.polygons:
        p.use_smooth = True
    ob.select_set(False)
    return ob


def cabinet(loc, rot_z=0.0, w=1.2, d=0.55, h=1.0, drawers=6, col=(0.12, 0.13, 0.15), accent=None, top=True):
    root = bpy.data.objects.new("cab", None)
    link(root)
    body = mat("cab_body", col, rough=0.4, coat=0.4, rough_var=0.08)
    dr = mat("cab_drawer", col, rough=0.35, coat=0.3)
    steel = mat("cab_steel", (0.6, 0.6, 0.62), rough=0.25, metal=1.0)
    parts = [box("cb", (0, 0, h / 2), (w, d, h), body, bevel=0.012)]
    if top:
        parts.append(box("ct", (0, 0.02, h + 0.02), (w + 0.04, d + 0.04, 0.04), mat("cab_top", (0.25, 0.26, 0.28), rough=0.3, metal=0.9), bevel=0.005))
    dh = (h - 0.12) / drawers
    for i in range(drawers):
        m_ = accent if (accent is not None and i == 1) else dr
        parts.append(box("cd", (0, -d / 2 - 0.004, 0.08 + dh * (i + 0.5)), (w - 0.06, 0.012, dh - 0.015), m_, bevel=0.004))
        parts.append(box("ch", (0, -d / 2 - 0.02, 0.08 + dh * (i + 0.5) + dh * 0.28), (w * 0.6, 0.02, 0.02), steel, bevel=0.005))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    return root
