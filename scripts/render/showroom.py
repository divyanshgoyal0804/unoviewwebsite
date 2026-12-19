"""Scene 1: Pune dealership showroom at dusk. Usage: python showroom.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
rng = random.Random(11)
X0, X1, Y0, Y1, H = -12.5, 12.5, -13, 10, 6.2

# ---- sky / world (dusk) -------------------------------------------------
sky(sc, top=(0.006, 0.014, 0.05), horizon=(0.26, 0.3, 0.46), bottom=(0.02, 0.02, 0.03), strength=0.9, horizon_pow=0.45)

# ---- floor ---------------------------------------------------------------
floor_m = tiles_mat("floor", base=(0.12, 0.12, 0.125), grout=(0.04, 0.04, 0.045), size=1.6, rough=0.06, gap=0.004, var=0.3, coat=0.6)
plane("floor", ((X0 + X1) / 2, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), floor_m)
# walls
wall_m = mat("wall", (0.30, 0.29, 0.28), rough=0.85, color_var=0.15, noise_scale=3, bump=0.1)
plane("wallL", (X0, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), wall_m, rot=(math.pi / 2, 0, math.pi / 2))
plane("wallR", (X1, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), wall_m, rot=(math.pi / 2, 0, -math.pi / 2))
plane("wallB", (0, Y0, H / 2), (X1 - X0, H), wall_m, rot=(-math.pi / 2, 0, 0))
# skirting
skirt = mat("skirt", (0.08, 0.08, 0.09), rough=0.4)
box("skL", (X0 + 0.03, (Y0 + Y1) / 2, 0.06), (0.06, Y1 - Y0, 0.12), skirt, bevel=0.005)
box("skR", (X1 - 0.03, (Y0 + Y1) / 2, 0.06), (0.06, Y1 - Y0, 0.12), skirt, bevel=0.005)

# ---- ceiling with linear lights -----------------------------------------
ceiling_grid(H, X0, X1, Y0, Y1, [-9, -4.5, 0, 4.5, 9], strip_len=3.0, strength=9, col=(1.0, 0.84, 0.66))

# ---- glazing wall --------------------------------------------------------
mullion_wall(Y1, X0, X1, 0, H, pitch=2.5, transom_z=3.7)
box("plinth", (0, Y1 - 0.05, 0.08), (X1 - X0, 0.3, 0.16), mat("plinth", (0.04, 0.045, 0.05), rough=0.4, metal=0.7), bevel=0.01)
# light reflection pane: very faint glass so floor/car reflections gain the dusk
# feature wall left: timber slats
slat = Batch("slats", mat("slat", (0.28, 0.15, 0.07), rough=0.45, rough_var=0.1, color_var=0.55, noise_scale=2.5, bump=0.1, bump_scale=140), bevel=0.004)
for i in range(46):
    slat.box((X0 + 0.14, 3.0 + i * 0.13 + 0.0, 2.1), (0.08, 0.07, 3.9))
slat.build()
box("slatback", (X0 + 0.05, 6.0, 2.1), (0.05, 6.5, 4.0), mat("slatback", (0.02, 0.02, 0.03), rough=0.8), bevel=0)

# ---- outside: apron, trees, lamps, city ---------------------------------
plane("apron", (0, 13, -0.04), (60, 7), concrete_mat("apron", (0.30, 0.30, 0.31), rough=0.5, wet=0.2, seed=4))
box("kerb", (0, 16.6, -0.02), (60, 0.35, 0.22), mat("kerb", (0.5, 0.5, 0.5), rough=0.7), bevel=0.01)
city_backdrop(y_near=150, y_far=190, seed=5, spread=260, lit=0.12, hmax=16, tone=(0.45, 0.55, 0.8))
city_backdrop(y_near=90, y_far=120, seed=6, spread=200, lit=0.10, hmax=12, tone=(0.16, 0.2, 0.3), ground=False)
city_backdrop(y_near=55, y_far=75, seed=7, spread=120, lit=0.08, hmax=7, tone=(0.05, 0.06, 0.09), ground=False)
hedge = Batch("hedge", mat("hedgeleaf", (0.006, 0.02, 0.01), rough=0.7, color_var=0.8, noise_scale=6.0), bevel=0)
hr = random.Random(5)
for i in range(200):
    hx = -26 + i * 0.26 + hr.uniform(-0.1, 0.1)
    hedge.sphere((hx, 11.8 + hr.uniform(-0.2, 0.2), 0.55 + hr.uniform(0, 0.15)), hr.uniform(0.35, 0.5), scale=(1, 1, 1.2), seg=8)
hedge.build()
# street lamps (sodium) in the distance
for lx in (-17, -6, 5, 16, 27):
    cyl("lamp", (lx, 22, 2.8), 0.06, 5.6, mat("lamp", (0.03, 0.03, 0.03), rough=0.5), seg=8)
    sphere("lamph", (lx, 21.5, 5.7), 0.3, emissive("sodium", (1.0, 0.5, 0.15), 2.5), seg=10)
    point("lampl", (lx, 21.5, 5.5), 2500, (1.0, 0.55, 0.2), 0.2)

# ---- furniture and plants ------------------------------------------------
counter((-9.0, 6.6, 0), w=5.4, rot_z=math.radians(90))
for (px, py, ph, sd) in [(-10.6, 1.8, 2.0, 1), (10.4, 8.6, 2.2, 2), (-4.0, 9.2, 1.9, 3), (3.2, 9.3, 1.8, 4), (11.0, -0.5, 1.8, 6)]:
    plant((px, py, 0), h=ph, seed=sd, scale=1.0)
sofa((9.3, 2.2, 0), rot_z=math.radians(-90), col=(0.10, 0.13, 0.20))
cyl("coffee", (7.7, 2.2, 0.2), 0.45, 0.04, mat("table", (0.1, 0.1, 0.1), rough=0.3, metal=0.8), seg=24)
cyl("coffee_leg", (7.7, 2.2, 0.1), 0.05, 0.2, mat("tleg", (0.1, 0.1, 0.1), rough=0.3, metal=0.8), seg=10)
# foreground lounge + floor inlay
sofa((4.6, -0.9, 0), rot_z=math.radians(-150), col=(0.20, 0.17, 0.14), w=1.0)
sofa((6.6, 0.1, 0), rot_z=math.radians(-120), col=(0.20, 0.17, 0.14), w=1.0)
cyl("sidet", (5.7, -0.1, 0.22), 0.32, 0.03, mat("table2", (0.08, 0.08, 0.08), rough=0.2, metal=0.9), seg=24)
cyl("sidet_l", (5.7, -0.1, 0.11), 0.04, 0.22, mat("table2b", (0.08, 0.08, 0.08), rough=0.3, metal=0.9), seg=10)
plant((-5.2, -1.2, 0), h=2.1, seed=9)
brass = mat("brass", (0.8, 0.55, 0.25), rough=0.25, metal=1.0)
for yy in (-4.2, 0.0):
    box("inlay", (0, yy, 0.002), (25, 0.03, 0.004), brass, bevel=0)
# columns
for cx in (-7.6, 7.6):
    box("col", (cx, 9.0, H / 2), (0.55, 0.55, H), mat("col", (0.7, 0.7, 0.68), rough=0.7, color_var=0.2), bevel=0.01)
# display plinth under hero
box("plat", (-0.3, 3.0, 0.045), (7.0, 5.4, 0.09), mat("plat", (0.09, 0.09, 0.1), rough=0.2, coat=0.6, rough_var=0.04), bevel=0.01)
box("platedge", (-0.3, 3.0 - 2.72, 0.09), (7.0, 0.015, 0.012), emissive("platedge", (1.0, 0.8, 0.55), 6), bevel=0)

# ---- cars -------------------------------------------------------------------
build_car("hero", "sedan", (0.7, 0.7, 0.7), loc=(-0.4, 3.0, 0), rot_z=math.radians(-24), scale=1.0,
          cover={"color": srgb("#3a3f48"), "piping": SIGNAL})
build_car("c2", "suv", srgb("#6a707a"), loc=(5.6, 6.8, 0), rot_z=math.radians(208), metallic=0.95)
build_car("c3", "sedan", srgb("#24365c"), loc=(-5.8, 6.4, 0), rot_z=math.radians(-18), metallic=0.9)

# ---- lights --------------------------------------------------------------------
area("dusk", (0, Y1 - 0.2, 3.5), (24, 6), 1800, (0.55, 0.7, 1.0), rot=(math.pi / 2, 0, 0))  # fill from the glazing
area("dusk_floor", (0, Y1 - 0.3, 0.5), (24, 1), 900, (1.0, 0.6, 0.35), rot=(math.pi / 2, 0, 0))
for (sx, sy) in [(-0.4, 3.0), (5.6, 6.8), (-5.8, 6.4)]:
    area("spotfill", (sx, sy - 2, H - 0.5), (3, 3), 1800, (1.0, 0.88, 0.72), target=(sx, sy, 0.6), spread=70)
area("fillcam", (0, -11, 4.5), (16, 4), 600, (0.9, 0.85, 0.8), target=(0, 3, 0.5))

cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "showroom", mode, exposure=-0.9)
