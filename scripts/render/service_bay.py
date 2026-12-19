"""Scene 4: service bay with a two-post lift. Same camera. Usage: python service_bay.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
X0, X1, Y0, Y1, H = -12.5, 12.5, -13, 10, 6.0
sky(sc, top=(0.006, 0.014, 0.05), horizon=(0.26, 0.3, 0.46), bottom=(0.02, 0.02, 0.03), strength=0.9, horizon_pow=0.45)

# epoxy floor, mid grey, glossy, yellow lane markings
floor = concrete_mat("epoxy", (0.22, 0.23, 0.24), rough=0.28, seed=3)
plane("floor", ((X0 + X1) / 2, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), floor)
yellow = mat("yellow", (0.8, 0.55, 0.02), rough=0.4, rough_var=0.1)
for bx in (-6.0, 6.0):
    box("lane", (bx, 4.0, 0.003), (0.12, 12, 0.006), yellow, bevel=0)
box("lane2", (0, -1.5, 0.003), (12.1, 0.12, 0.006), yellow, bevel=0)
wall_m = mat("wall", (0.55, 0.56, 0.57), rough=0.8, color_var=0.15, noise_scale=3)
blue_band = mat("blue_band", (SIGNAL[0] * 0.55, SIGNAL[1] * 0.55, SIGNAL[2] * 0.7), rough=0.6)
for nm, loc, size, rot in [("wL", (X0, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), (math.pi / 2, 0, math.pi / 2)),
                           ("wR", (X1, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), (math.pi / 2, 0, -math.pi / 2)),
                           ("wB", (0, Y0, H / 2), (X1 - X0, H), (-math.pi / 2, 0, 0))]:
    plane(nm, loc, size, wall_m, rot=rot)
# back wall with large open roller shutter and outside dusk
box("backwall", (0, Y1 + 0.2, H / 2), (X1 - X0, 0.4, H), wall_m, bevel=0)
# opening: cut by placing wall in pieces instead: left/right sections around opening
bpy.data.objects.remove(bpy.data.objects["backwall"])
OX0, OX1, OZ = -6.5, 6.5, 4.2
box("bw_l", ((X0 + OX0) / 2, Y1 + 0.2, H / 2), (OX0 - X0, 0.4, H), wall_m, bevel=0)
box("bw_r", ((X1 + OX1) / 2, Y1 + 0.2, H / 2), (X1 - OX1, 0.4, H), wall_m, bevel=0)
box("bw_t", (0, Y1 + 0.2, (OZ + H) / 2), (OX1 - OX0, 0.4, H - OZ), wall_m, bevel=0)
box("frame_t", (0, Y1 - 0.02, OZ), (OX1 - OX0 + 0.2, 0.2, 0.2), mat("alu", (0.06, 0.065, 0.07), rough=0.4, metal=0.8), bevel=0.01)
slat = mat("rollup", (0.5, 0.52, 0.55), rough=0.4, metal=0.8, rough_var=0.1)
box("rolled", (0, Y1 - 0.2, OZ + 0.3), (OX1 - OX0, 0.4, 0.5), slat, bevel=0.03)
# outside: forecourt, trees silhouettes, sky glow
plane("fore", (0, 15, -0.02), (80, 10), concrete_mat("fore", (0.15, 0.15, 0.16), rough=0.5, wet=0.4, seed=8))
plane("ground_out", (0, 80, -0.18), (600, 300), mat("road", (0.035, 0.035, 0.04), rough=0.85))
city_backdrop(y_near=130, y_far=170, seed=5, spread=240, lit=0.12, hmax=14, tone=(0.10, 0.12, 0.19), ground=False)
city_backdrop(y_near=60, y_far=90, seed=6, spread=140, lit=0.1, hmax=8, tone=(0.03, 0.035, 0.05), ground=False)
for lx in (-14, -4, 7, 18):
    cyl("lamp", (lx, 24, 2.8), 0.06, 5.6, mat("lamp", (0.03, 0.03, 0.03), rough=0.5), seg=8)
    sphere("lamph", (lx, 23.5, 5.7), 0.3, emissive("sodium", (1.0, 0.5, 0.15), 6), seg=10)
# blue wainscot band and tube lights
box("bandback", (-9.25, Y1 - 0.02, 0.9), (5.5, 0.04, 0.8), blue_band, bevel=0)
box("bandback2", (9.25, Y1 - 0.02, 0.9), (5.5, 0.04, 0.8), blue_band, bevel=0)
box("band", (X0 + 0.02, (Y0 + Y1) / 2, 1.0), (0.04, Y1 - Y0, 0.9), blue_band, bevel=0)
box("bandR", (X1 - 0.02, (Y0 + Y1) / 2, 1.0), (0.04, Y1 - Y0, 0.9), blue_band, bevel=0)
ceiling_grid(H, X0, X1, Y0, Y1, [-7, -3.5, 0, 3.5, 7], strip_len=3.0, strength=12, col=(0.95, 0.97, 1.0), ceil_col=0.3)

# ---- two-post lift with a car raised ---------------------------------------------
LIFT_Z = 1.55
LY = 4.8
steel_dk = mat("lift_post", (0.08, 0.09, 0.10), rough=0.4, metal=0.7, coat=0.3)
lift_y = mat("lift_yellow", (0.8, 0.55, 0.03), rough=0.4)
for sx in (-1, 1):
    box("post", (sx * 1.65, LY, 1.8), (0.32, 0.5, 3.6), steel_dk, bevel=0.02)
    box("postbase", (sx * 1.65, LY, 0.015), (0.8, 0.9, 0.03), mat("baseplate", (0.3, 0.3, 0.32), rough=0.4, metal=0.9), bevel=0.005)
    box("poststripe", (sx * 1.65, LY - 0.26, 0.6), (0.3, 0.01, 1.0), lift_y, bevel=0)
    box("carriage", (sx * 1.65, LY, LIFT_Z - 0.25), (0.4, 0.55, 0.4), lift_y, bevel=0.02)
    for ay in (-1.0, 1.0):
        # arms
        box("arm", (sx * 0.9, LY + ay * 0.7 + (0.3 if ay > 0 else -0.3) * 0, LIFT_Z - 0.2), (1.2, 0.16, 0.1), steel_dk, bevel=0.01, rot=(0, 0, ay * 0.35 * sx))
box("topbeam", (0, LY, 3.6), (3.3, 0.3, 0.2), steel_dk, bevel=0.01)
car = build_car("lifted", "suv", srgb("#7d838c"), loc=(0, LY, LIFT_Z), rot_z=math.radians(90 - 12), metallic=0.5)
cabs = mat("cabblue", (SIGNAL[0] * 0.7, SIGNAL[1] * 0.7, SIGNAL[2] * 0.85), rough=0.35)
# second car in the back bay (sedan)
build_car("bay2", "sedan", srgb("#3a3d44"), loc=(-5.2, 8.0, 0), rot_z=math.radians(80), metallic=0.9)

# ---- tool cabinets, workbench, tyre rack, parts shelf --------------------------------
for i in range(3):
    cabinet((-7.0, 1.6 + i * 1.3, 0), rot_z=math.radians(90), w=1.2, h=1.0 + (0.0), drawers=6, col=(0.10, 0.11, 0.13),
            accent=blue_band if i == 1 else None)
# workbench along right wall with vice and tools
bench = mat("bench", (0.33, 0.22, 0.12), rough=0.5, color_var=0.4, noise_scale=3)
box("benchtop", (6.7, 2.8, 0.92), (0.8, 4.2, 0.06), bench, bevel=0.01)
for yy in (1.6, 5.4):
    box("benchleg", (6.6, yy - 0.7, 0.45), (0.7, 0.06, 0.9), steel_dk, bevel=0.005)
box("pegboard", (7.1, 2.8, 1.9), (0.04, 4.0, 1.4), mat("peg", (0.18, 0.2, 0.22), rough=0.6), bevel=0)
tools = Batch("tools", mat("tools", (0.55, 0.56, 0.58), rough=0.3, metal=1.0), bevel=0.002)
tr = random.Random(4)
for i in range(30):
    tools.box((7.05, 0.9 + i * 0.12 + tr.uniform(-0.02, 0.02), 1.6 + tr.uniform(0, 0.8)), (0.02, 0.03, tr.uniform(0.15, 0.4)))
tools.build()
# tyre rack with stacked tyres
for k in range(4):
    for j in range(5):
        tyre((8.4, 7.4 + k * 0.62, 0.11 + j * 0.2), r=0.31, w=0.2)
box("racku", (8.95, 8.3, 1.3), (0.06, 2.6, 2.6), steel_dk, bevel=0.01)
# oil drums
for ox in (-3.0, -2.35):
    cyl("drum", (ox, 9.3, 0.45), 0.29, 0.9, mat("drum", (0.04, 0.06, 0.12), rough=0.4, metal=0.4), seg=24, bevel=0.01)
# parts shelves back right
cb_ = goods_batches("sp")
gondola(-9.2, 5.6, 3.6, 2.2, seed=3, batches=cb_, shelves=5, sides=(1,), depth=0.4)
for b in cb_:
    b.build()
# trolley jack, creeper and a toolbox on the floor
box("jack", (-3.0, 2.5, 0.12), (0.9, 0.3, 0.2), mat("jackred", (0.5, 0.06, 0.05), rough=0.4, coat=0.3), bevel=0.04)
plant((9.5, 9.0, 0), h=1.5, seed=3)

# ---- lights -----------------------------------------------------------------------------
for lx in (-3.5, 0, 3.5):
    area("spot", (lx, LY, H - 0.3), (2.5, 2.5), 1000, (0.95, 0.97, 1.0), target=(lx * 0.3, LY, 0.5), spread=75)
area("forecourt", (0, 14, 6), (10, 6), 4000, (1.0, 0.7, 0.45), target=(0, 14, 0))
area("dusk", (0, Y1 - 0.5, 3), (12, 4), 700, (0.5, 0.65, 1.0), rot=(math.pi / 2, 0, 0))
area("fillcam", (0, -11, 4.5), (16, 4), 300, (0.9, 0.9, 0.9), target=(0, 3, 0.5))
cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "service-bay", mode, exposure=-0.9)
