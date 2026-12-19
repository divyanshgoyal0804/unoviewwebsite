"""Procedural vehicles: lofted car bodies (subdivision surface), wheels, box truck, forklift, pallet jack.
Generic shapes. No brand details, no readable plates."""
import math

import bpy
import bmesh
from mathutils import Matrix, Vector

from lib import (box, cyl, link, mat, glass, emissive, sphere, Batch, srgb, SIGNAL, _finish)


def interp(pts, x):
    """Monotone-ish Catmull-Rom through (x, v) points."""
    xs = [p[0] for p in pts]
    if x <= xs[0]:
        return pts[0][1]
    if x >= xs[-1]:
        return pts[-1][1]
    for i in range(len(pts) - 1):
        if xs[i] <= x <= xs[i + 1]:
            p0 = pts[max(i - 1, 0)][1]
            p1 = pts[i][1]
            p2 = pts[i + 1][1]
            p3 = pts[min(i + 2, len(pts) - 1)][1]
            t = (x - xs[i]) / (xs[i + 1] - xs[i])
            t2, t3 = t * t, t * t * t
            return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    return pts[-1][1]


def sgnpow(v, p):
    return math.copysign(abs(v) ** p, v)


def loft(name, xs, zb, zt, hw, taper=0.0, p=2.6, q=2.2, ring=40, end_round=True, mats=None, face_mat=None):
    """Loft along x. xs: sample positions; zb/zt/hw: functions of x. Returns bmesh-built object (not yet subsurfed)."""
    bm = bmesh.new()
    rings = []
    n = len(xs)
    for i, x in enumerate(xs):
        w = hw(x)
        b = zb(x)
        t_ = zt(x)
        row = []
        for k in range(ring):
            a = 2 * math.pi * k / ring
            c, s = math.cos(a), math.sin(a)
            v = (sgnpow(s, 1.0 / q * 1.0 + 0.0) + 1) / 2  # 0 bottom .. 1 top
            v = (sgnpow(s, q ** -1 * 2.0) + 1) / 2 if False else (sgnpow(s, 0.75) + 1) / 2
            tp = 1 - taper * max(0.0, v)
            xx = sgnpow(c, 2.0 / p) * w * tp
            z = b + v * (t_ - b)
            row.append(bm.verts.new((x, xx, z)))
        rings.append(row)
    faces = []
    for i in range(n - 1):
        for k in range(ring):
            k2 = (k + 1) % ring
            f = bm.faces.new((rings[i][k], rings[i][k2], rings[i + 1][k2], rings[i + 1][k]))
            f.smooth = True
            faces.append((i, k, f))
    # caps
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    if face_mat:
        for i, k, f in faces:
            f.material_index = face_mat(i, k, n, ring)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    link(ob)
    if mats:
        for m in mats:
            ob.data.materials.append(m)
    for pl in ob.data.polygons:
        pl.use_smooth = True
    return ob


def subsurf(ob, levels=2, apply=False):
    m = ob.modifiers.new("sub", "SUBSURF")
    m.levels = levels
    m.render_levels = levels
    if apply:
        bpy.context.view_layer.objects.active = ob
        ob.select_set(True)
        bpy.ops.object.modifier_apply(modifier=m.name)
        ob.select_set(False)
    return m


def boolean_cut(ob, cutter, apply=True):
    m = ob.modifiers.new("cut", "BOOLEAN")
    m.operation = "DIFFERENCE"
    m.object = cutter
    m.solver = "FLOAT"
    if apply:
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier=m.name)
    cutter.hide_render = True
    cutter.hide_viewport = True


def make_wheel(name, r=0.33, w=0.215, rim_col=(0.55, 0.57, 0.6), spokes=5, tyre_col=(0.02, 0.02, 0.022)):
    """Wheel with axis along Y, centred at origin."""
    parts = []
    tyre_m = mat("tyre", tyre_col, rough=0.78, rough_var=0.12, bump=0.06, bump_scale=120, noise_scale=70)
    rim_m = mat("rim", rim_col, rough=0.28, metal=1.0, rough_var=0.08, noise_scale=30)
    disc_m = mat("disc", (0.18, 0.17, 0.17), rough=0.45, metal=0.9, rough_var=0.15)
    dark_m = mat("wheeldark", (0.01, 0.01, 0.012), rough=0.6)
    # tyre as torus-like lathe
    bm = bmesh.new()
    prof = []
    rin = r * 0.66
    steps = 14
    for i in range(steps + 1):
        a = math.pi * i / steps - math.pi / 2  # across tyre section
        # superellipse section in (axial, radial)
        ax = sgnpow(math.sin(a), 0.45) * w / 2
        rad = rin + (r - rin) * (0.5 + 0.5 * sgnpow(math.cos(a), 0.5)) if False else None
        prof.append(a)
    # build via rotation of profile points
    section = []
    for i in range(0, 25):
        a = 2 * math.pi * i / 24
        ax = sgnpow(math.cos(a), 0.35) * w / 2
        rad = (r + rin) / 2 + sgnpow(math.sin(a), 0.5) * (r - rin) / 2
        section.append((ax, rad))
    section = section[:-1]
    seg = 56
    rows = []
    for j in range(seg):
        th = 2 * math.pi * j / seg
        row = []
        for ax, rad in section:
            row.append(bm.verts.new((rad * math.cos(th), ax, rad * math.sin(th))))
        rows.append(row)
    for j in range(seg):
        for i in range(len(section)):
            f = bm.faces.new((rows[j][i], rows[j][(i + 1) % len(section)], rows[(j + 1) % seg][(i + 1) % len(section)], rows[(j + 1) % seg][i]))
            f.smooth = True
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name + "tyre")
    bm.to_mesh(me)
    bm.free()
    tyre = bpy.data.objects.new(name + "_tyre", me)
    link(tyre)
    tyre.data.materials.append(tyre_m)
    parts.append(tyre)
    # rim barrel
    barrel = cyl(name + "_barrel", (0, 0, 0), rin * 1.0, w * 0.8, rim_m, axis="Y", seg=48)
    parts.append(barrel)
    # dished face: dark recess + spokes
    dish = cyl(name + "_dish", (0, -w * 0.02, 0), rin * 0.9, w * 0.55, dark_m, axis="Y", seg=48)
    parts.append(dish)
    disc = cyl(name + "_disc", (0, -w * 0.12, 0), rin * 0.82, 0.02, disc_m, axis="Y", seg=48)
    parts.append(disc)
    # spokes on outer (-y is outward for left side; we place on -y face)
    for s in range(spokes):
        a = 2 * math.pi * s / spokes
        sp = box(name + "_spoke%d" % s, (0, -w * 0.30, 0), (rin * 1.7, w * 0.07, rin * 0.20), rim_m, bevel=0.006,
                 rot=(0, a, 0))
        # tapered look: offset so spokes radiate: box centred, so two-sided; fine for 5 spokes (10 arms) -> use half
        sp.scale = (0.5, 1, 1)
        parts.append(sp)
    ring_ = cyl(name + "_lip", (0, -w * 0.38, 0), rin * 1.02, w * 0.05, rim_m, axis="Y", seg=48, r2=rin * 0.97)
    parts.append(ring_)
    hub = cyl(name + "_hub", (0, -w * 0.36, 0), rin * 0.2, w * 0.08, rim_m, axis="Y", seg=24)
    parts.append(hub)
    root = bpy.data.objects.new(name, None)
    link(root)
    for p in parts:
        p.parent = root
    return root


# ---------------------------------------------------------------- car

CAR_KINDS = {
    # control points (x, value) along length; +x is the front
    "suv": dict(
        L=4.05, W=1.78, wheel_r=0.34, axle_f=1.25, axle_r=-1.33, belt=0.99,
        top=[(-2.03, 0.78), (-1.95, 1.0), (-1.55, 1.08), (-0.8, 1.04), (0.3, 1.0), (1.0, 0.96), (1.6, 0.9), (1.9, 0.82), (2.03, 0.62)],
        bottom=[(-2.03, 0.52), (-1.95, 0.36), (-1.7, 0.28), (-1.3, 0.22), (1.4, 0.22), (1.8, 0.3), (2.03, 0.42)],
        width=[(-2.03, 0.15), (-1.97, 0.62), (-1.85, 0.82), (-1.4, 0.9), (0.0, 0.9), (1.4, 0.9), (1.85, 0.8), (1.97, 0.6), (2.03, 0.15)],
        gh_x0=-1.62, gh_x1=0.82,
        roof=[(-1.62, 1.02), (-1.5, 1.32), (-1.25, 1.58), (-0.6, 1.66), (0.0, 1.65), (0.35, 1.56), (0.82, 1.04)],
    ),
    "sedan": dict(
        L=4.45, W=1.78, wheel_r=0.32, axle_f=1.35, axle_r=-1.4, belt=0.97,
        top=[(-2.22, 0.80), (-2.1, 1.0), (-1.7, 1.04), (-1.3, 1.02), (0.4, 0.98), (1.0, 0.95), (1.7, 0.86), (2.0, 0.78), (2.22, 0.58)],
        bottom=[(-2.22, 0.5), (-2.1, 0.36), (-1.8, 0.27), (-1.4, 0.2), (1.5, 0.2), (2.0, 0.3), (2.22, 0.4)],
        width=[(-2.22, 0.15), (-2.15, 0.6), (-2.0, 0.8), (-1.5, 0.89), (0, 0.9), (1.5, 0.89), (2.0, 0.78), (2.15, 0.58), (2.22, 0.15)],
        gh_x0=-1.25, gh_x1=0.95,
        roof=[(-1.25, 1.0), (-1.05, 1.3), (-0.7, 1.46), (-0.1, 1.5), (0.35, 1.45), (0.95, 1.0)],
    ),
    "hatch": dict(
        L=3.85, W=1.69, wheel_r=0.31, axle_f=1.15, axle_r=-1.2, belt=0.94,
        top=[(-1.92, 0.72), (-1.85, 0.95), (-1.5, 1.02), (-0.8, 1.0), (0.4, 0.96), (1.0, 0.92), (1.55, 0.85), (1.82, 0.77), (1.92, 0.58)],
        bottom=[(-1.92, 0.5), (-1.85, 0.34), (-1.6, 0.27), (-1.2, 0.2), (1.3, 0.2), (1.7, 0.28), (1.92, 0.38)],
        width=[(-1.92, 0.15), (-1.86, 0.55), (-1.75, 0.76), (-1.3, 0.84), (0, 0.845), (1.3, 0.84), (1.75, 0.75), (1.86, 0.55), (1.92, 0.15)],
        gh_x0=-1.5, gh_x1=0.8,
        roof=[(-1.5, 0.98), (-1.42, 1.28), (-1.2, 1.5), (-0.5, 1.55), (0.1, 1.52), (0.4, 1.44), (0.8, 0.96)],
    ),
}


def car_materials(color, metallic=0.55, name="paint"):
    paint = mat(name, color, rough=0.22, metal=metallic, coat=1.0, coat_rough=0.015, rough_var=0.04, noise_scale=40)
    return paint


def build_car(name, kind="suv", color=(0.7, 0.7, 0.72), loc=(0, 0, 0), rot_z=0.0, cover=None, metallic=0.55,
              tail_on=False, head_on=False, scale=1.0, lift=0.0, wheel_rot_front=0.0, doors_dark=True):
    """cover: None or dict(color, piping). Returns root empty. Car faces +x locally."""
    K = CAR_KINDS[kind]
    root = bpy.data.objects.new(name, None)
    link(root)
    paint = car_materials(color, metallic, name + "_paint")
    blk = mat("trim_black", (0.012, 0.012, 0.014), rough=0.45, rough_var=0.1, bump=0.15, bump_scale=200)
    glass_m = mat("car_glass", (0.015, 0.02, 0.025), rough=0.04, metal=0.0, spec=0.9, coat=0.4, coat_rough=0.02)
    chrome = mat("chrome", (0.8, 0.8, 0.82), rough=0.12, metal=1.0)
    L = K["L"]
    xs = [(-L / 2) + L * (i / 60) for i in range(61)]
    # ---- body below beltline
    top_f = lambda x: interp(K["top"], x)
    bot_f = lambda x: interp(K["bottom"], x)
    hw_f = lambda x: interp(K["width"], x) * 0.5 * K["W"] / 0.9 * 0.9 * (1 / 0.9) * 0.9 if False else interp(K["width"], x) * K["W"] / 2 / 0.9
    # note width points were authored as ~0.9 = half-width max -> normalise to W/2
    parts = []
    if cover is None:
        body = loft(name + "_body", xs, bot_f, top_f, hw_f, taper=0.10, p=3.0, ring=40, mats=[paint])
        subsurf(body, 2, apply=True)
        # ---- greenhouse
        gx = [K["gh_x0"] + (K["gh_x1"] - K["gh_x0"]) * i / 70 for i in range(71)]
        gh_top = lambda x: interp(K["roof"], x)
        gh_bot = lambda x: K["belt"] - 0.05
        gh_w = lambda x: hw_f(x) * 0.90 * (1 - 0.05 * (x - K["gh_x0"]) / (K["gh_x1"] - K["gh_x0"]))

        def fm(i, k, n, ring):
            # side windows: sides (k near ring/4*... ) rings with angle: s>0.2 top; side faces k around 0 and ring/2 -> |cos|>0.6
            a = 2 * math.pi * (k + 0.5) / ring
            c, s = math.cos(a), math.sin(a)
            u = i / (n - 1)
            if s > 0.0 and s < 0.9 and abs(c) > 0.34 and 0.10 < u < 0.90:
                # skip B pillar (central ~ u 0.46..0.52)
                if 0.47 < u < 0.52:
                    return 0
                return 1
            # windscreen / rear window: on sloping ends facing x with moderate height
            if s > 0.3 and (u < 0.10 or u > 0.90):
                return 0
            return 0
        gh = loft(name + "_gh", gx, gh_bot, gh_top, gh_w, taper=0.34, p=2.6, ring=40, mats=[paint, glass_m], face_mat=fm)
        subsurf(gh, 2)
        # windscreen & rear window glass: sloped end regions
        parts += [body, gh]
        # window frames: black strip under glass
    else:
        # fabric cover: single silhouette loft, using roof profile blended into top profile
        sil = []
        for x in xs:
            if K["gh_x0"] - 0.05 <= x <= K["gh_x1"] + 0.05:
                sil.append(max(top_f(x), interp(K["roof"], x)))
            else:
                sil.append(top_f(x))
        sil_f = lambda x: sil[min(len(sil) - 1, max(0, int((x + L / 2) / L * 60 + 0.5)))]
        cover_m = mat(name + "_cover", cover["color"], rough=0.82, rough_var=0.12, bump=0.15, bump_scale=25, sheen=0.5,
                      noise_scale=18)
        cz = lambda x: bot_f(x) + 0.22
        cbody = loft(name + "_cover", xs, cz, lambda x: sil_f(x) * 1.025 + 0.015, lambda x: hw_f(x) * 1.04, taper=0.20, p=2.4, ring=44, mats=[cover_m])
        subsurf(cbody, 2, apply=True)
        # soft folds
        tex = bpy.data.textures.new(name + "_folds", "CLOUDS")
        tex.noise_scale = 1.1
        tex.noise_depth = 3
        d = cbody.modifiers.new("folds", "DISPLACE")
        d.texture = tex
        d.strength = 0.11
        d.mid_level = 0.5
        tex2 = bpy.data.textures.new(name + "_wrinkle", "CLOUDS")
        tex2.noise_scale = 0.35
        tex2.noise_depth = 2
        d2 = cbody.modifiers.new("wrinkle", "DISPLACE")
        d2.texture = tex2
        d2.strength = 0.03
        d2.mid_level = 0.5
        parts.append(cbody)
        # piping band at the hem
        pip_m = mat(name + "_pipe", tuple(c * 0.3 for c in cover.get("piping", SIGNAL)), rough=0.85)
        hem = loft(name + "_hem", xs, lambda x: cz(x) - 0.0, lambda x: cz(x) + 0.022, lambda x: hw_f(x) * 1.043,
                   taper=0.0, p=2.4, ring=44, mats=[pip_m])
        # hem band must sit above cover hem; cut interior by making it a hollow? it is closed; cover body is wider at its hem
        # so keep it thin and slightly wider -> reads as piping
        subsurf(hem, 1)
        parts.append(hem)
        # mirrors under cover: two bumps
        for sgn in (-1, 1):
            mb = sphere(name + "_mirror%d" % sgn, (0.62, sgn * (hw_f(0.62) * 1.02 + 0.11), K["belt"] + 0.12), 0.1, cover_m,
                        scale=(1.0, 1.1, 0.7), seg=16)
            parts.append(mb)

    # ---- wheel arches
    if cover is None:
        for ax in (K["axle_f"], K["axle_r"]):
            for sgn in (-1, 1):
                arch = cyl(name + "_arch", (ax, sgn * (K["W"] / 2), K["wheel_r"]), K["wheel_r"] * 1.17, 0.5, None, axis="Y", seg=40)
                boolean_cut(body, arch)
                wellm = mat("well", (0.01, 0.01, 0.011), rough=0.9)
                inner = cyl(name + "_well", (ax, sgn * (K["W"] / 2 - 0.2), K["wheel_r"] + 0.02), K["wheel_r"] * 1.14, 0.28, wellm, axis="Y", seg=36)
                parts.append(inner)
    # ---- wheels
    for ax in (K["axle_f"], K["axle_r"]):
        for sgn in (-1, 1):
            wh = make_wheel(name + "_wheel", r=K["wheel_r"], w=0.215)
            wh.location = (ax, sgn * (K["W"] / 2 - 0.14), K["wheel_r"])
            if sgn > 0:
                wh.rotation_euler = (0, 0, math.pi)  # face outward
                wh.rotation_euler = (0, 0, math.pi)
            wh.rotation_euler = (0, 0, math.pi if sgn > 0 else 0)
            if ax == K["axle_f"]:
                wh.rotation_euler[2] += wheel_rot_front
            if ax == K["axle_f"]:
                pass
            parts.append(wh)
    if cover is None:
        # ---- lights, grille, details
        head_m = emissive("head", (1.0, 0.92, 0.75), 18 if head_on else 1.5) if head_on else mat("head_off", (0.03, 0.035, 0.045), rough=0.05, coat=1.0, coat_rough=0.02)
        tail_m = emissive("tail", (1.0, 0.03, 0.02), 9) if tail_on else mat("tail_off", (0.30, 0.01, 0.01), rough=0.08, coat=1.0)
        for sgn in (-1, 1):
            xf = K["L"] / 2
            hy = hw_f(xf - 0.15) * 0.72
            hz = interp(K["top"], xf - 0.15) - 0.12
            hl = box(name + "_head", (xf - 0.17, sgn * hy, hz), (0.16, 0.42, 0.075), head_m, bevel=0.025, rot=(0, 0.2, sgn * -0.22))
            parts.append(hl)
            # DRL strip
            drl = box(name + "_drl", (xf - 0.15, sgn * (hy + 0.0), hz + 0.06), (0.06, 0.4, 0.014),
                      emissive("drl", (1, 1, 1), 22) if head_on else mat("drl_off", (0.05, 0.055, 0.06), rough=0.1), bevel=0.006,
                      rot=(0, 0.2, sgn * -0.22))
            parts.append(drl)
            xr = -K["L"] / 2
            ty = hw_f(xr + 0.12) * 0.78
            tz = interp(K["top"], xr + 0.12) - 0.20
            tl = box(name + "_tail", (xr + 0.05, sgn * ty, tz), (0.18, 0.40, 0.11), tail_m, bevel=0.025, rot=(0, -0.15, sgn * 0.18))
            parts.append(tl)
        # lower intake & grille
        xf = K["L"] / 2
        gz = interp(K["top"], xf - 0.1) - 0.27
        gr = box(name + "_grille", (xf - 0.075, 0, gz), (0.12, 0.92, 0.14), blk, bevel=0.03, rot=(0, 0.25, 0))
        parts.append(gr)
        # chrome lip bar
        bar = box(name + "_bar", (xf - 0.06, 0, gz + 0.085), (0.03, 0.88, 0.012), chrome, bevel=0.004, rot=(0, 0.25, 0))
        parts.append(bar)
        low = box(name + "_intake", (xf - 0.12, 0, interp(K["bottom"], xf - 0.1) + 0.12), (0.1, 1.15, 0.14), blk, bevel=0.03)
        parts.append(low)
        # plate: blank
        plate = box(name + "_plate", (-K["L"] / 2 + 0.01, 0, interp(K["bottom"], -K["L"] / 2 + 0.1) + 0.22), (0.01, 0.46, 0.12),
                    mat("plate", (0.8, 0.8, 0.78), rough=0.4), bevel=0.003)
        parts.append(plate)
        # mirrors
        for sgn in (-1, 1):
            mx = K["gh_x1"] - 0.2
            my = hw_f(mx) * 0.98 + 0.07
            mirror = box(name + "_mirror", (mx, sgn * my, K["belt"] + 0.12), (0.16, 0.12, 0.1), paint, bevel=0.03)
            parts.append(mirror)
            stalk = box(name + "_stalk", (mx - 0.02, sgn * (my - 0.07), K["belt"] + 0.07), (0.05, 0.1, 0.03), blk, bevel=0.008)
            parts.append(stalk)
            # door handles + shutlines
            for dx in (-0.35, 0.62):
                hy2 = hw_f(dx) * 0.97
                dh = box(name + "_dh", (dx, sgn * hy2, K["belt"] - 0.15), (0.16, 0.02, 0.025), blk, bevel=0.006)
                parts.append(dh)
            for dx in (-0.95, 0.12, 0.95):
                pass
        # roof rails
        if kind == "suv":
            for sgn in (-1, 1):
                rl = box(name + "_rail", (-0.55, sgn * 0.5, 1.675), (1.5, 0.03, 0.03), mat("rail", (0.3, 0.3, 0.32), rough=0.3, metal=1), bevel=0.01)
                parts.append(rl)
        # shut lines: thin dark grooves along body at doors
        for sgn in (-1, 1):
            for dx in (-0.78, 0.13, 0.98):
                hyy = hw_f(dx) * 0.985
                gro = box(name + "_shut", (dx, sgn * hyy, (K["belt"] + 0.22) / 2 + 0.04), (0.007, 0.01, K["belt"] - 0.33), blk, bevel=0.0)
                parts.append(gro)
    # ---- glass tint pass on windscreen (via greenhouse mats) already
    for p in parts:
        if p.parent is None:
            p.parent = root
    root.location = (loc[0], loc[1], loc[2] + lift)
    root.rotation_euler = (0, 0, rot_z)
    root.scale = (scale, scale, scale)
    return root


# ---------------------------------------------------------------- box truck


def build_truck(name, loc=(0, 0, 0), rot_z=0.0, cab_col=(0.82, 0.83, 0.85), box_col=(0.86, 0.87, 0.88), length=6.4, doors_open=False,
                tail_on=False, head_on=False, stripe=None, backed_in=True, scale=1.0):
    """Medium box truck (generic). Rear faces -x locally, cab at +x. Cargo box height ~2.7, bed height 1.15."""
    root = bpy.data.objects.new(name, None)
    link(root)
    ch = mat(name + "_cab", cab_col, rough=0.35, metal=0.3, coat=0.8, coat_rough=0.05, rough_var=0.06)
    bx = mat(name + "_box", box_col, rough=0.42, rough_var=0.12, color_var=0.15, noise_scale=6)
    steel = mat("truck_steel", (0.12, 0.12, 0.13), rough=0.5, metal=0.9, rough_var=0.15)
    blk = mat("truck_black", (0.012, 0.012, 0.014), rough=0.55)
    rubber = mat("truck_rubber", (0.015, 0.015, 0.016), rough=0.8)
    parts = []
    W = 2.1
    bed_z = 1.15
    # chassis rails
    parts.append(box(name + "_chassis", (-0.3, 0, 0.9), (length + 1.2, 1.0, 0.22), steel, bevel=0.02))
    # cargo box (hollow facade: panels with ribs)
    cargo_l = length
    cargo_h = 2.55
    cx = -0.3 + 0.0
    parts.append(box(name + "_cargo", (cx - 0.3, 0, bed_z + 0.1 + cargo_h / 2), (cargo_l, W, cargo_h), bx, bevel=0.035))
    parts.append(box(name + "_floor", (cx - 0.3, 0, bed_z + 0.05), (cargo_l + 0.05, W + 0.06, 0.12), steel, bevel=0.01))
    # vertical ribs (panels)
    rib_m = mat("rib", tuple(c * 0.82 for c in box_col), rough=0.45)
    nrib = int(cargo_l / 0.55)
    for i in range(nrib + 1):
        x = cx - 0.3 - cargo_l / 2 + 0.1 + i * (cargo_l - 0.2) / nrib
        for sgn in (-1, 1):
            parts.append(box(name + "_rib", (x, sgn * (W / 2 + 0.006), bed_z + 0.1 + cargo_h / 2), (0.05, 0.012, cargo_h - 0.1), rib_m, bevel=0.003))
    # roof rail trim & bottom rail
    for sgn in (-1, 1):
        parts.append(box(name + "_sill", (cx - 0.3, sgn * (W / 2 + 0.02), bed_z + 0.16), (cargo_l + 0.04, 0.05, 0.12), steel, bevel=0.01))
        parts.append(box(name + "_top", (cx - 0.3, sgn * (W / 2 + 0.01), bed_z + 0.1 + cargo_h - 0.03), (cargo_l + 0.02, 0.05, 0.07), steel, bevel=0.01))
    if stripe is not None:
        sm = mat(name + "_stripe", stripe, rough=0.5)
        for sgn in (-1, 1):
            parts.append(box(name + "_stripe", (cx - 0.3, sgn * (W / 2 + 0.012), bed_z + 0.1 + cargo_h * 0.42), (cargo_l - 0.2, 0.006, 0.22), sm, bevel=0.0))
    # rear doors (at -x)
    rear_x = cx - 0.3 - cargo_l / 2
    if doors_open:
        # doors swung open 100 degrees; interior dark visible
        inner = mat("cargo_inner", (0.35, 0.33, 0.28), rough=0.7)
        parts.append(box(name + "_innerfloor", (rear_x + 0.6, 0, bed_z + 0.13), (1.2, W - 0.1, 0.02), inner, bevel=0.0))
    for sgn in (-1, 1):
        parts.append(box(name + "_hinge", (rear_x - 0.01, sgn * (W / 2 - 0.01), bed_z + 0.1 + cargo_h / 2), (0.04, 0.04, cargo_h), steel, bevel=0.004))
    parts.append(box(name + "_doorseam", (rear_x - 0.012, 0, bed_z + 0.1 + cargo_h / 2), (0.02, 0.012, cargo_h - 0.06), blk, bevel=0.0))
    for sgn in (-1, 1):
        for z in (0.5, 1.5):
            parts.append(box(name + "_lock", (rear_x - 0.03, sgn * 0.2, bed_z + 0.1 + z + 0.1), (0.03, 0.04, 1.1), steel, bevel=0.008))
    # rear bumper + under-run bar
    parts.append(box(name + "_bumper", (rear_x - 0.12, 0, 0.72), (0.2, W - 0.1, 0.18), steel, bevel=0.02))
    # tail lights
    tl_m = emissive("tl", (1, 0.03, 0.02), 7) if tail_on else mat("tl_off", (0.32, 0.015, 0.012), rough=0.15, coat=1)
    for sgn in (-1, 1):
        parts.append(box(name + "_tail", (rear_x - 0.04, sgn * (W / 2 - 0.1), bed_z + 0.34), (0.07, 0.12, 0.28), tl_m, bevel=0.015))
        parts.append(box(name + "_refl", (rear_x - 0.04, sgn * (W / 2 - 0.1), bed_z - 0.02), (0.04, 0.12, 0.1), mat("refl", (0.7, 0.15, 0.05), rough=0.3), bevel=0.01))
    # side skirts, tank, arches
    for sgn in (-1, 1):
        parts.append(box(name + "_skirt", (cx - 0.3, sgn * (W / 2 - 0.05), 0.78), (cargo_l * 0.55, 0.04, 0.26), blk, bevel=0.01))
        parts.append(box(name + "_tank", (cx - 0.3 + cargo_l * 0.2, sgn * 0.8, 0.5), (0.9, 0.3, 0.4), steel, bevel=0.08))
        parts.append(box(name + "_flap", (cx - 0.3 - cargo_l / 2 + 1.0, sgn * (W / 2 - 0.1), 0.3), (0.02, 0.35, 0.45), blk, bevel=0.005))
    # ---- cab
    cab_x0 = cx - 0.3 + cargo_l / 2 + 0.08
    cab_l = 1.85
    parts.append(box(name + "_cabbody", (cab_x0 + cab_l / 2 - 0.1, 0, bed_z + 0.15 + 0.7), (cab_l, W - 0.05, 1.4), ch, bevel=0.1, bevel_seg=3) if False else
                 box(name + "_cabbody", (cab_x0 + cab_l / 2 - 0.1, 0, 1.4), (cab_l, W - 0.05, 1.4), ch, bevel=0.1))
    # cab upper (glasshouse), a slightly narrower box
    gz = 2.6
    parts.append(box(name + "_cabtop", (cab_x0 + cab_l / 2 - 0.2, 0, gz - 0.25), (cab_l - 0.3, W - 0.12, 0.85), ch, bevel=0.08))
    glass_m = mat("truck_glass", (0.02, 0.03, 0.035), rough=0.04, coat=0.5, coat_rough=0.02)
    # windscreen
    parts.append(box(name + "_ws", (cab_x0 + cab_l - 0.22, 0, gz - 0.2), (0.04, W - 0.28, 0.62), glass_m, bevel=0.01, rot=(0, -0.2, 0)))
    for sgn in (-1, 1):
        parts.append(box(name + "_sidewin", (cab_x0 + cab_l / 2 - 0.1, sgn * (W / 2 - 0.058), gz - 0.2), (1.05, 0.02, 0.55), glass_m, bevel=0.01))
        parts.append(box(name + "_mirror", (cab_x0 + cab_l - 0.45, sgn * (W / 2 + 0.2), gz - 0.05), (0.08, 0.1, 0.3), blk, bevel=0.015))
        parts.append(box(name + "_handle", (cab_x0 + cab_l / 2 + 0.25, sgn * (W / 2 - 0.02), gz - 0.55), (0.14, 0.02, 0.03), blk, bevel=0.006))
    hm = emissive("th", (1, 0.9, 0.7), 14) if head_on else mat("th_off", (0.7, 0.7, 0.7), rough=0.08, coat=1)
    for sgn in (-1, 1):
        parts.append(box(name + "_head", (cab_x0 + cab_l - 0.08, sgn * (W / 2 - 0.3), 1.15), (0.06, 0.3, 0.16), hm, bevel=0.025))
    parts.append(box(name + "_grille", (cab_x0 + cab_l - 0.08, 0, 1.0), (0.05, 0.9, 0.4), blk, bevel=0.02))
    fx = cab_x0 + cab_l - 0.06
    for k in range(4):
        parts.append(box(name + "_bar", (fx - 0.02, 0, 0.82 + k * 0.085), (0.04, 0.82, 0.03), steel, bevel=0.008))
    parts.append(box(name + "_visor", (cab_x0 + cab_l - 0.18, 0, gz + 0.2), (0.3, W - 0.2, 0.05), ch, bevel=0.02))
    parts.append(box(name + "_deflector", (cab_x0 + cab_l / 2 - 0.4, 0, gz + 0.55), (cab_l * 0.55, W - 0.2, 0.55), ch, bevel=0.15, rot=(0, 0.08, 0)))
    parts.append(box(name + "_plate", (fx + 0.04, 0, 0.66), (0.01, 0.46, 0.12), mat("tplate", (0.85, 0.85, 0.8), rough=0.4), bevel=0.003))
    for sgn in (-1, 1):
        parts.append(box(name + "_wiper", (cab_x0 + cab_l - 0.2, sgn * 0.3, gz - 0.42), (0.02, 0.5, 0.015), blk, bevel=0, rot=(0, -0.2, sgn * 0.1)))
        parts.append(box(name + "_arch", (cab_x0 + cab_l - 0.75, sgn * (W / 2 - 0.02), 0.5), (1.1, 0.06, 0.95), blk, bevel=0.1))
        parts.append(box(name + "_step", (cab_x0 + cab_l / 2 + 0.1, sgn * (W / 2 + 0.07), 0.78), (0.5, 0.18, 0.05), steel, bevel=0.01))
    parts.append(box(name + "_fbumper", (cab_x0 + cab_l - 0.02, 0, 0.62), (0.16, W - 0.05, 0.22), steel, bevel=0.03))
    # ---- wheels: front axle at cab, rear dual
    def wheel(x, sgn, dual=False):
        r = 0.46
        wh = make_wheel(name + "_w", r=r, w=0.26, rim_col=(0.5, 0.52, 0.54), spokes=8)
        wh.location = (x, sgn * (W / 2 - 0.12), r)
        wh.rotation_euler = (0, 0, math.pi if sgn > 0 else 0)
        wh.parent = root
        if dual:
            w2 = make_wheel(name + "_w2", r=r, w=0.26, rim_col=(0.5, 0.52, 0.54), spokes=8)
            w2.location = (x, sgn * (W / 2 - 0.40), r)
            w2.rotation_euler = (0, 0, math.pi if sgn > 0 else 0)
            w2.parent = root
    for sgn in (-1, 1):
        wheel(cab_x0 + cab_l - 0.75, sgn)
        wheel(rear_x + 1.5, sgn, dual=True)
        # wheel arch covers (fenders over rear)
    # mudguards
    for sgn in (-1, 1):
        parts.append(box(name + "_fender", (rear_x + 1.5, sgn * (W / 2 + 0.0), 1.02), (1.15, 0.1, 0.07), steel, bevel=0.02))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    root.scale = (scale, scale, scale)
    return root, rear_x


def build_pallet_jack(name, loc, rot_z=0.0):
    root = bpy.data.objects.new(name, None)
    link(root)
    red = mat("pj_red", (0.55, 0.06, 0.04), rough=0.4, coat=0.5)
    steel = mat("pj_steel", (0.2, 0.2, 0.22), rough=0.4, metal=0.9)
    blk = mat("pj_black", (0.01, 0.01, 0.01), rough=0.6)
    parts = []
    for sgn in (-1, 1):
        parts.append(box(name + "_fork", (0.0, sgn * 0.28, 0.065), (1.15, 0.16, 0.05), red, bevel=0.01))
        parts.append(box(name + "_wh", (0.5, sgn * 0.28, 0.035), (0.12, 0.07, 0.07), blk, bevel=0.02))
    parts.append(box(name + "_head", (-0.62, 0, 0.19), (0.2, 0.6, 0.2), red, bevel=0.03))
    parts.append(box(name + "_hand", (-0.85, 0, 0.6), (0.04, 0.04, 1.0), steel, bevel=0.01, rot=(0, -0.2, 0)))
    parts.append(box(name + "_grip", (-0.92, 0, 1.08), (0.04, 0.3, 0.04), blk, bevel=0.01))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    return root


def build_forklift(name, loc, rot_z=0.0, lift_h=0.0, col=(0.9, 0.55, 0.05)):
    """Counterbalance forklift facing +x."""
    root = bpy.data.objects.new(name, None)
    link(root)
    body = mat(name + "_body", col, rough=0.4, coat=0.6, rough_var=0.08)
    blk = mat("fk_black", (0.012, 0.012, 0.014), rough=0.6)
    steel = mat("fk_steel", (0.16, 0.16, 0.17), rough=0.35, metal=0.9, rough_var=0.15)
    parts = []
    parts.append(box(name + "_chassis", (-0.1, 0, 0.55), (2.0, 1.05, 0.5), body, bevel=0.06))
    parts.append(box(name + "_counter", (-0.95, 0, 0.78), (0.55, 1.0, 0.8), body, bevel=0.12))
    parts.append(box(name + "_seat", (-0.25, 0, 0.95), (0.5, 0.5, 0.2), blk, bevel=0.05))
    parts.append(box(name + "_seatback", (-0.5, 0, 1.15), (0.1, 0.46, 0.45), blk, bevel=0.04))
    parts.append(box(name + "_dash", (0.4, 0, 0.9), (0.3, 0.6, 0.4), body, bevel=0.05))
    for sx in (-0.7, 0.5):
        for sgn in (-1, 1):
            parts.append(cyl(name + "_post", (sx, sgn * 0.45, 1.6), 0.025, 1.45, steel, axis="Z", seg=10))
    parts.append(box(name + "_roof", (-0.1, 0, 2.3), (1.4, 1.0, 0.05), body, bevel=0.01))
    # mast
    for sgn in (-1, 1):
        parts.append(box(name + "_mast", (1.0, sgn * 0.2, 1.1), (0.1, 0.07, 2.1), steel, bevel=0.01))
    parts.append(box(name + "_carriage", (1.12, 0, 0.3 + lift_h), (0.08, 0.95, 0.6), steel, bevel=0.01))
    for sgn in (-1, 1):
        parts.append(box(name + "_tine", (1.85, sgn * 0.3, 0.06 + lift_h), (1.5, 0.1, 0.05), steel, bevel=0.01))
    rub = mat("fk_tyre", (0.02, 0.02, 0.02), rough=0.8)
    for sgn in (-1, 1):
        parts.append(cyl(name + "_fw", (0.55, sgn * 0.5, 0.32), 0.32, 0.22, rub, axis="Y", seg=28))
        parts.append(cyl(name + "_rw", (-0.9, sgn * 0.42, 0.24), 0.24, 0.18, rub, axis="Y", seg=28))
    parts.append(box(name + "_beacon", (-0.1, 0, 2.38), (0.12, 0.12, 0.1), mat("beacon", (0.9, 0.3, 0.05), rough=0.2), bevel=0.02))
    for p in parts:
        p.parent = root
    root.location = loc
    root.rotation_euler = (0, 0, rot_z)
    return root
