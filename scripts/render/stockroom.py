"""Scene 6: stockroom, dense racking, one door ajar with light. Same camera. Usage: python stockroom.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
X0, X1, Y0, Y1, H = -12.0, 12.0, -13, 10, 8.0
sky(sc, top=(0.004, 0.008, 0.03), horizon=(0.05, 0.06, 0.1), bottom=(0.01, 0.01, 0.015), strength=0.4)
floor = concrete_mat("floor", (0.17, 0.17, 0.18), rough=0.3, seed=1)
plane("floor", ((X0 + X1) / 2, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), floor)
wall_m = mat("wall", (0.30, 0.30, 0.31), rough=0.85, color_var=0.2, noise_scale=3)
for nm, loc, size, rot in [("wL", (X0, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), (math.pi / 2, 0, math.pi / 2)),
                           ("wR", (X1, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), (math.pi / 2, 0, -math.pi / 2)),
                           ("wB", (0, Y0, H / 2), (X1 - X0, H), (-math.pi / 2, 0, 0)),
                           ("wF", (0, Y1, H / 2), (X1 - X0, H), (math.pi / 2, 0, 0))]:
    plane(nm, loc, size, wall_m, rot=rot)
box("ceil", (0, 0, H + 0.1), (X1 - X0, Y1 - Y0 + 4, 0.2), mat("ceil", (0.12, 0.12, 0.13), rough=0.8), bevel=0)
# yellow aisle lines
yellow = mat("yellow", (0.75, 0.52, 0.02), rough=0.45, rough_var=0.1)
for lx in (-2.7, 2.7, -5.4, 5.4, -8.7, 8.7):
    box("aisle", (lx, -1.5, 0.003), (0.1, 24, 0.006), yellow, bevel=0)
# racking rows
tones = [(0.36, 0.26, 0.15), (0.42, 0.30, 0.17), (0.3, 0.22, 0.13), (0.55, 0.53, 0.5)]
for i, (cx, seed) in enumerate([(-3.6, 1), (3.6, 2), (-6.9, 3), (6.9, 4), (-10.2, 5), (10.2, 6)]):
    rack(cx, -9.0 + (0.0 if i < 2 else 1.5), 18.9 if i < 2 else 17.4, levels=4, level_h=1.6, seed=seed, tones=tones, fill=0.9)
# door ajar at the back wall
DX = 0.0
frame = mat("dframe", (0.06, 0.065, 0.07), rough=0.45, metal=0.7)
box("dframe_t", (DX, Y1 - 0.08, 2.6), (2.0, 0.16, 0.16), frame, bevel=0.01)
for sx in (-1, 1):
    box("dframe_s", (DX + sx * 0.97, Y1 - 0.08, 1.3), (0.1, 0.16, 2.6), frame, bevel=0.01)
box("beyond", (DX, Y1 + 0.3, 1.3), (1.84, 0.1, 2.5), emissive("beyond", (0.85, 0.92, 1.0), 14), bevel=0)
door = box("doorleaf", (DX - 0.92, Y1 - 0.25, 1.28), (0.9, 0.06, 2.5), mat("doorleaf", (0.4, 0.42, 0.45), rough=0.4, metal=0.5), bevel=0.01, rot=(0, 0, 0))
# hinge on right edge: leaf swung open ~40 degrees into the room
door.location = (DX + 0.92 - math.cos(math.radians(38)) * 0.9 / 2 * 1.0 - 0.02, Y1 - 0.12 - math.sin(math.radians(38)) * 0.9 / 2, 1.28)
door.rotation_euler = (0, 0, math.radians(-38))
area("doorlight", (DX, Y1 - 0.6, 1.4), (1.8, 2.4), 2500, (0.85, 0.92, 1.0), rot=(math.pi / 2, 0, math.pi))
area("doorpool", (DX, Y1 - 1.5, 0.6), (1.8, 1.0), 400, (0.85, 0.92, 1.0), rot=(0, 0, 0))
# high bay lights
hb = mat("hb", (0.2, 0.2, 0.2), rough=0.4, metal=0.8)
for hx in (-8.4, -4.2, 0, 4.2, 8.4):
    for hy in (-6, 0, 6):
        cyl("hbbody", (hx, hy, H - 0.8), 0.32, 0.25, hb, seg=20, r2=0.5)
        sphere("hbled", (hx, hy, H - 0.95), 0.3, emissive("hbled", (0.9, 0.93, 1.0), 12), seg=12, scale=(1, 1, 0.3))
        spot("hbspot", (hx, hy, H - 1.0), (hx, hy, 0), 1400, 100, 0.8, (0.95, 0.96, 1.0), 0.2)
# floor items: pallet jack, a wrapped pallet at the aisle
build_pallet_jack("pj", (1.0, -1.0, 0), rot_z=0.3)
pallet((-0.9, 3.2, 0), rot_z=0.15, seed=31, h_goods=1.2)
pallet((1.2, 5.6, 0), rot_z=-0.1, seed=32, h_goods=0.9)
cyl("bin", (2.3, 0.5, 0.4), 0.3, 0.8, mat("bin", (0.05, 0.1, 0.2), rough=0.5), seg=20)
area("fillcam", (0, -11, 5), (16, 4), 350, (0.9, 0.92, 1.0), target=(0, 3, 0.5))
area("ambient", (0, 0, H - 0.5), (16, 16), 900, (0.85, 0.9, 1.0), rot=(0, 0, 0))
cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "stockroom", mode, exposure=-0.4)
