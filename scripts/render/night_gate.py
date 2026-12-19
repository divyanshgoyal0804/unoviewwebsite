"""Scene 5: warehouse perimeter gate at night. Same camera. Usage: python night_gate.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
X0, X1, Y0, Y1 = -18, 18, -13, 10
sky(sc, top=(0.002, 0.005, 0.02), horizon=(0.10, 0.09, 0.14), bottom=(0.01, 0.01, 0.015), strength=0.7, horizon_pow=0.4)
road = concrete_mat("compound", (0.17, 0.17, 0.18), rough=0.5, wet=0.95, seed=6)
plane("yard", (0, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), road)
jm = mat("joint", (0.015, 0.015, 0.015), rough=0.9)
for jx in range(-15, 16, 5):
    box("joint", (jx, 0, 0.001), (0.012, 40, 0.002), jm, bevel=0)
yellow = mat("yellow", (0.75, 0.52, 0.02), rough=0.5)
box("stopbar", (0, 3.0, 0.003), (7.2, 0.25, 0.006), mat("white", (0.8, 0.8, 0.78), rough=0.5), bevel=0)
box("kerbL", (-6.0, 6.5, 0.1), (0.3, 7, 0.2), mat("kerbb", (0.02, 0.02, 0.02), rough=0.7), bevel=0.01)
box("kerbLy", (-6.0, 6.5, 0.205), (0.3, 7, 0.01), yellow, bevel=0)
# boundary wall with piers, bands and razor wire
wallm = concrete_mat("bwall", (0.5, 0.49, 0.46), rough=0.85, seed=8)
WH = 3.3
OX = 3.6
for (a, b) in ((X0, -OX), (OX, X1)):
    box("bwall", ((a + b) / 2, Y1, WH / 2), (b - a, 0.4, WH), wallm, bevel=0)
    box("bcap", ((a + b) / 2, Y1, WH + 0.06), (b - a, 0.5, 0.12), mat("bcap", (0.3, 0.3, 0.3), rough=0.7), bevel=0.01)
    box("bband", ((a + b) / 2, Y1 - 0.205, 0.5), (b - a, 0.02, 1.0), mat("bband", (0.03, 0.035, 0.04), rough=0.8), bevel=0)
wire = Batch("wire", mat("wire", (0.5, 0.5, 0.52), rough=0.3, metal=1.0), bevel=0)
for gx in [X0 + i * 2.0 for i in range(int((X1 - X0) / 2.0) + 1)]:
    wire.box((gx, Y1, WH + 0.5), (0.03, 0.03, 0.8), ry=0.0)
for dz in (0.3, 0.55, 0.8):
    wire.box((0, Y1, WH + 0.12 + dz), (X1 - X0, 0.015, 0.015))
wire.build()
for i in range(0, 60):
    xx = X0 + i * 0.6
    box("coil", (xx, Y1, WH + 0.5), (0.3, 0.3, 0.3), mat("coil", (0.4, 0.4, 0.42), rough=0.3, metal=1.0), bevel=0) if False else None
# gate piers
for sx in (-1, 1):
    box("pier", (sx * (OX + 0.3), Y1, 2.0), (0.7, 0.6, 4.0), wallm, bevel=0.01)
    box("piercap", (sx * (OX + 0.3), Y1, 4.05), (0.8, 0.7, 0.1), mat("pcap", (0.25, 0.25, 0.25), rough=0.7), bevel=0.01)
    sphere("pierlamp", (sx * (OX + 0.3), Y1 - 0.4, 3.7), 0.14, emissive("plamp", (1.0, 0.82, 0.6), 10), seg=12)
# sliding gate, closed, steel frame + bars
gate = mat("gate", (0.07, 0.08, 0.09), rough=0.4, metal=0.8, rough_var=0.1)
gate_b = mat("gate_blue", (SIGNAL[0] * 0.5, SIGNAL[1] * 0.5, SIGNAL[2] * 0.65), rough=0.45)
gb = Batch("gate", gate, bevel=0.003)
for gy in range(0, 2):
    gb.box((0, Y1 - 0.15, 0.25 + gy * 2.1), (2 * OX, 0.08, 0.12))
for k in range(0, 33):
    gb.box((-OX + 0.2 + k * (2 * OX - 0.4) / 32, Y1 - 0.15, 1.15), (0.03, 0.03, 2.2))
gb.box((0, Y1 - 0.15, 2.3), (2 * OX, 0.08, 0.1))
gb.build()
box("gaterail", (0, Y1 - 0.15, 0.04), (2 * OX + 6, 0.14, 0.08), mat("rail", (0.3, 0.3, 0.3), rough=0.4, metal=1), bevel=0.01)
box("gatepanel", (-OX / 2, Y1 - 0.16, 0.9), (OX - 0.1, 0.012, 1.2), gate_b, bevel=0)
# beyond the gate: road, lights, trees (silhouettes)
plane("outroad", (0, 40, -0.02), (200, 60), mat("outroad", (0.03, 0.03, 0.035), rough=0.6, bump=0.1))
plane("ground_far", (0, 100, -0.2), (600, 300), mat("gfar", (0.02, 0.02, 0.025), rough=0.9))
city_backdrop(y_near=80, y_far=140, seed=9, spread=200, lit=0.12, hmax=10, tone=(0.02, 0.022, 0.03), ground=False)
hr = random.Random(2)
treeb = Batch("trees", mat("treeleaf", (0.004, 0.01, 0.006), rough=0.8, color_var=0.5, noise_scale=4), bevel=0)
for i in range(120):
    tx = -40 + i * 0.7 + hr.uniform(-0.3, 0.3)
    treeb.cyl((tx, 19 + hr.uniform(-1, 1), 3 + hr.uniform(0, 1.5)), hr.uniform(1.0, 1.8), hr.uniform(4, 7), seg=7, r2=hr.uniform(0.4, 0.9))
treeb.build()
for lx in (-22, -10, 3, 14, 26):
    cyl("slamp", (lx, 16, 3.5), 0.07, 7, mat("lamp", (0.03, 0.03, 0.03), rough=0.5), seg=8)
    sphere("slamph", (lx, 15.4, 7.1), 0.22, emissive("sodium", (1.0, 0.5, 0.15), 8), seg=10)
    point("slampl", (lx, 15.4, 6.9), 800, (1.0, 0.55, 0.2), 0.2)
# guard cabin
cab_m = mat("cabin", (0.5, 0.5, 0.48), rough=0.6, color_var=0.2)
cx_, cy_ = 6.8, 5.8
box("cabin", (cx_, cy_, 1.3), (2.6, 2.6, 2.6), cab_m, bevel=0.02)
box("cabroof", (cx_, cy_, 2.7), (3.1, 3.1, 0.12), mat("cabroof", (0.1, 0.1, 0.11), rough=0.5), bevel=0.02)
box("cabwin", (cx_ - 1.31, cy_ - 0.2, 1.55), (0.04, 1.6, 0.9), emissive("cabwin", (1.0, 0.85, 0.6), 4.0), bevel=0)
box("cabwin2", (cx_ - 0.2, cy_ - 1.31, 1.55), (1.3, 0.04, 0.9), emissive("cabwin2", (1.0, 0.85, 0.6), 4.0), bevel=0)
box("cabdoor", (cx_ + 0.6, cy_ - 1.31, 1.05), (0.9, 0.04, 2.0), mat("cabdoor", (0.18, 0.19, 0.2), rough=0.5), bevel=0.01)
box("cabstripe", (cx_, cy_ - 1.31, 0.4), (2.6, 0.01, 0.2), mat("stripe", (SIGNAL[0] * 0.5, SIGNAL[1] * 0.5, SIGNAL[2] * 0.7), rough=0.5), bevel=0)
point("cabglow", (cx_ - 2, cy_ - 1.5, 1.5), 250, (1.0, 0.82, 0.55), 0.2)
box("cabmat", (cx_ - 2.0, cy_ - 1.4, 0.01), (1.6, 1.4, 0.02), mat("cabmatt", (0.03, 0.03, 0.03), rough=0.9), bevel=0)
# boom barrier
bpost_x = -2.3
box("bpost", (bpost_x - 0.3, 3.8, 0.55), (0.3, 0.3, 1.1), mat("bpost", (0.8, 0.8, 0.78), rough=0.4), bevel=0.02)
st = Batch("boom_w", mat("boomw", (0.8, 0.8, 0.78), rough=0.4), bevel=0.003)
sr = Batch("boom_r", mat("boomr", (0.55, 0.05, 0.04), rough=0.4), bevel=0.003)
BL = 3.2
for k in range(8):
    (st if k % 2 == 0 else sr).box((bpost_x + 0.2 + (k + 0.5) * BL / 8, 3.8, 1.2), (BL / 8, 0.1, 0.1))
st.build()
sr.build()
sphere("boomlamp", (bpost_x + 0.3 + BL, 3.8, 1.2), 0.05, emissive("blamp", (1, 0.1, 0.05), 25), seg=8)
# parked truck inside the compound, left, side-on
truck, rear_x = build_truck("truck", cab_col=srgb("#c4c9d0"), box_col=srgb("#d9dad8"), stripe=srgb("#2a3a5e"), head_on=False, tail_on=True)
truck.location = (-10.5, 6.0, 0)
truck.rotation_euler = (0, 0, math.radians(172))
# pole lights with pools on wet concrete
for px, py in ((-9.0, 1.0), (1.5, 7.2), (11.5, 3.0)):
    cyl("pole", (px, py, 4.0), 0.09, 8.0, mat("polem", (0.03, 0.03, 0.03), rough=0.5, metal=0.7), seg=10)
    box("poleh", (px, py - 0.4, 8.05), (0.9, 0.35, 0.12), mat("poleh", (0.05, 0.05, 0.05), rough=0.4), bevel=0.02)
    box("polel", (px, py - 0.4, 7.98), (0.8, 0.28, 0.03), emissive("polel", (1.0, 0.7, 0.4), 40), bevel=0)
    spot("pool", (px, py - 0.4, 7.9), (px, py - 3.5, 0), 9000, 72, 0.7, (1.0, 0.66, 0.34), 0.2)
# CCTV on a pole
cyl("cctvpole", (3.1, 8.9, 3.0), 0.05, 6.0, mat("polem2", (0.05, 0.05, 0.05), rough=0.4), seg=8)
box("cctv", (3.1, 8.6, 5.9), (0.14, 0.4, 0.14), mat("cctvb", (0.85, 0.85, 0.85), rough=0.3), bevel=0.02)
area("moon", (0, -12, 12), (30, 20), 600, (0.45, 0.55, 0.9), target=(0, 5, 0))
area("fillcam", (0, -11, 3.8), (16, 4), 120, (0.6, 0.65, 0.8), target=(0, 3, 0.5))
cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "night-gate", mode, exposure=-0.3)
