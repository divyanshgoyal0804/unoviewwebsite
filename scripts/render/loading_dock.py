"""Scene 2: Jaipur loading dock at blue hour. Same camera as showroom/store. Usage: python loading_dock.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
X0, X1, Y0, Y1, WALL_H = -16, 16, -13, 10, 8.0
DOCK_Z = 1.15

sky(sc, top=(0.006, 0.014, 0.05), horizon=(0.26, 0.3, 0.46), bottom=(0.02, 0.02, 0.03), strength=0.9, horizon_pow=0.45)

yard = concrete_mat("yard", (0.2, 0.2, 0.2), rough=0.5, wet=0.1, seed=2)
plane("yard", (0, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), yard)
yellow = mat("yellow", (0.8, 0.55, 0.02), rough=0.55, rough_var=0.2, color_var=0.5, noise_scale=20, bump=0.1)
DX = [-9.4, -4.8, -0.2, 4.4, 9.0]
for bx in [-11.7, -7.1, -2.5, 2.1, 6.7, 11.3]:
    box("bayline", (bx, 5.0, 0.003), (0.15, 9.5, 0.006), yellow, bevel=0)
box("stopline", (0, 0.2, 0.003), (24, 0.15, 0.006), yellow, bevel=0)
for i in range(7):
    box("hatch", (-14.5 + i * 0.5, -3.5, 0.003), (0.15, 3.2, 0.006), yellow, bevel=0, rot=(0, 0, 0.7))
jm = mat("joint", (0.02, 0.02, 0.02), rough=0.9)
for jx in range(-15, 16, 5):
    box("joint", (jx, 0, 0.001), (0.012, 40, 0.002), jm, bevel=0)
for jy in range(-12, 10, 5):
    box("jointy", (0, jy, 0.001), (40, 0.012, 0.002), jm, bevel=0)

wallm = concrete_mat("facade_c", (0.42, 0.41, 0.39), rough=0.8, seed=5)
box("wall", (0, Y1 + 0.3, WALL_H / 2), (X1 - X0, 0.6, WALL_H), wallm, bevel=0)
groove = mat("groove", (0.03, 0.03, 0.03), rough=0.9)
for gx in range(int(X0), int(X1) + 1, 3):
    box("grv", (gx, Y1 - 0.005, WALL_H / 2), (0.03, 0.02, WALL_H), groove, bevel=0)
paint_band = mat("band", (0.05, 0.055, 0.06), rough=0.7, color_var=0.3, noise_scale=8)
box("cap", (0, Y1 - 0.05, WALL_H + 0.1), (X1 - X0, 0.5, 0.3), mat("cap", (0.22, 0.22, 0.22), rough=0.7), bevel=0.01)
glow = emissive("clerestory", (1.0, 0.8, 0.5), 0.9)
for wx in range(-14, 15, 4):
    box("clerest", (wx, Y1 - 0.06, 6.9), (2.4, 0.06, 0.6), glow, bevel=0.005)
    box("clerest_f", (wx, Y1 - 0.09, 6.9), (2.5, 0.05, 0.05), paint_band, bevel=0)

steel = mat("steel", (0.18, 0.18, 0.19), rough=0.4, metal=0.9, rough_var=0.15, noise_scale=40)
rubber = mat("bumper", (0.01, 0.01, 0.012), rough=0.85, bump=0.2)
hazard_y = mat("hazard_y", (0.85, 0.6, 0.02), rough=0.5)
door_grey = mat("door_grey", (0.55, 0.56, 0.57), rough=0.35, metal=0.5, rough_var=0.1)
door_blue = mat("door_blue", (SIGNAL[0] * 0.75, SIGNAL[1] * 0.75, SIGNAL[2] * 0.85), rough=0.38, metal=0.2, coat=0.4, rough_var=0.08)
inner = mat("inner", (0.35, 0.33, 0.30), rough=0.8, color_var=0.3)
for i, dx in enumerate(DX):
    box("dockface", (dx, Y1 - 0.15, DOCK_Z / 2), (4.2, 0.3, DOCK_Z), wallm, bevel=0)
    box("sill", (dx, Y1 - 0.31, DOCK_Z - 0.03), (4.2, 0.04, 0.06), hazard_y, bevel=0)
    for sx in (-1, 1):
        box("bumper", (dx + sx * 1.55, Y1 - 0.42, DOCK_Z - 0.2), (0.4, 0.2, 0.42), rubber, bevel=0.03)
        box("bumpbracket", (dx + sx * 1.55, Y1 - 0.31, DOCK_Z - 0.2), (0.44, 0.03, 0.46), steel, bevel=0.005)
        box("guard", (dx + sx * 1.9, Y1 - 0.9, 0.45), (0.18, 0.18, 0.9), hazard_y, bevel=0.03)
    box("opening", (dx, Y1 + 0.02, DOCK_Z + 1.55), (2.9, 0.1, 3.1), inner, bevel=0)
    for sx in (-1, 1):
        box("jamb", (dx + sx * 1.5, Y1 - 0.12, DOCK_Z + 1.6), (0.16, 0.22, 3.3), steel, bevel=0.01)
    box("head", (dx, Y1 - 0.12, DOCK_Z + 3.28), (3.2, 0.22, 0.2), steel, bevel=0.01)
    box("leveller", (dx, Y1 - 0.75, DOCK_Z - 0.01), (2.4, 1.2, 0.04), steel, bevel=0.005)
    box("lev_lip", (dx, Y1 - 1.35, DOCK_Z - 0.03), (2.4, 0.18, 0.04), hazard_y, bevel=0.004)
    col_on = (1.0, 0.1, 0.05) if i == 2 else (0.1, 1.0, 0.25)
    sphere("status", (dx + 1.85, Y1 - 0.2, DOCK_Z + 1.8), 0.05, emissive("st", col_on, 12), seg=10)

def sectional(dx, raise_h, mat_):
    panels = 5
    ph = 3.1 / panels
    for p in range(panels):
        zc = DOCK_Z + 0.05 + ph * (p + 0.5) + raise_h
        if zc - ph / 2 > DOCK_Z + 3.2:
            continue
        box("dpanel", (dx, Y1 - 0.12, zc), (2.95, 0.06, ph - 0.012), mat_, bevel=0.012)
sectional(DX[0], 0.0, door_grey)
sectional(DX[1], 0.0, door_blue)
sectional(DX[3], 1.75, door_grey)
area("interior", (DX[3], Y1 - 0.6, DOCK_Z + 2.6), (3, 1.5), 400, (1.0, 0.78, 0.5), rot=(math.pi, 0, 0))
pallet((DX[3] + 0.2, Y1 + 0.3, DOCK_Z + 0.02), seed=3)
pallet((DX[4] - 0.5, Y1 + 0.5, DOCK_Z + 0.02), seed=4, h_goods=1.5)

canopy_z = 5.3
box("canopy", (0, Y1 - 1.8, canopy_z + 0.15), (X1 - X0, 3.6, 0.3), mat("canopy", (0.10, 0.10, 0.11), rough=0.6, metal=0.6), bevel=0.01)
emit_strip = emissive("canstrip", (1.0, 0.85, 0.65), 7)
for dx in DX:
    for k in (-0.9, 0.9):
        box("batten", (dx + k, Y1 - 1.8, canopy_z - 0.01), (0.1, 2.8, 0.04), emit_strip, bevel=0.004)
        area("canlight", (dx + k, Y1 - 1.8, canopy_z - 0.1), (0.5, 2.8), 400, (1.0, 0.82, 0.6), rot=(0, 0, 0))
for fx in [-12.0, -7.0, -2.4, 2.2, 6.8, 11.4]:
    box("flood", (fx, Y1 - 0.25, 5.0), (0.5, 0.2, 0.3), steel, bevel=0.01)
    box("floodlens", (fx, Y1 - 0.36, 4.98), (0.4, 0.02, 0.2), emissive("flood", (1.0, 0.7, 0.4), 15), bevel=0)
    spot("floodsp", (fx, Y1 - 0.5, 4.9), (fx, Y1 - 6, 0), 1200, 70, 0.6, (1.0, 0.7, 0.42), 0.1)

truck, rear_x = build_truck("truck", cab_col=srgb("#cfd3d9"), box_col=srgb("#e4e5e3"), stripe=srgb("#2a3a5e"), tail_on=True, head_on=False)
ang = math.radians(-78)
truck.location = (DX[2] - rear_x * math.cos(ang), (Y1 - 0.62) - rear_x * math.sin(ang), 0)
truck.rotation_euler = (0, 0, ang)
area("trucklight", (DX[2] + 2.2, 4.0, 4.5), (4, 4), 700, (1.0, 0.82, 0.62), target=(DX[2] + 1.5, 6, 1.5))

pallet((-7.0, 2.3, 0), rot_z=0.2, seed=11, h_goods=1.4)
pallet((-5.6, 3.6, 0), rot_z=-0.1, seed=12, h_goods=1.1)
pallet((-8.6, 3.4, 0), rot_z=0.35, seed=13, h_goods=1.6)
pallet((-6.6, 5.2, 0), rot_z=0.05, seed=14, h_goods=0.9, wrap=False)
build_pallet_jack("pjack", (4.8, 1.2, 0), rot_z=2.6)
pallet((5.8, 1.1, 0), rot_z=0.4, seed=15, h_goods=1.0)
build_forklift("fork", (9.6, 4.6, 0), rot_z=math.radians(200))
cone = mat("cone", (0.9, 0.25, 0.03), rough=0.5)
for cxy in [(1.6, -1.2), (6.4, -1.0), (-3.5, 0.6)]:
    cyl("cone", (cxy[0], cxy[1], 0.25), 0.12, 0.5, cone, seg=16, r2=0.04)
    cyl("conebase", (cxy[0], cxy[1], 0.015), 0.22, 0.03, cone, seg=4)

rubber_m = mat("tyremark", (0.06, 0.06, 0.065), rough=0.8)
for (mx, my, rz_, ln) in [(-1.8, 4.5, -1.3, 7), (1.6, 3.8, -1.5, 6), (3.5, 5.5, -1.45, 5), (-6, 4, -1.5, 5)]:
    box("tmark", (mx, my, 0.004), (0.3, ln, 0.002), rubber_m, bevel=0, rot=(0, 0, rz_ + 1.5707))
pallet((2.8, 7.4, 0), rot_z=0.1, seed=21, h_goods=1.5)
pallet((1.4, 7.9, 0), rot_z=-0.05, seed=22, h_goods=1.3)
area("dusk", (0, -11, 6), (30, 8), 900, (0.45, 0.6, 1.0), target=(0, 5, 0))
area("fillcam", (0, -11, 3.5), (16, 4), 150, (0.9, 0.85, 0.8), target=(0, 3, 0.5))

cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "loading-dock", mode, exposure=-1.6)
