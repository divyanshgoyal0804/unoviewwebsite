"""Scene 3: Noida store entrance at opening time. Same camera as showroom/loading-dock. Usage: python store_entrance.py -- draft|mid|final|tall"""
import sys, math, random
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bpy
from lib import *
from vehicles import *
from props import *
from stage import *

mode = args()
sc = setup(mode)
X0, X1, Y0, Y1, H = -12.5, 12.5, -13, 10, 4.6

sky(sc, top=(0.10, 0.18, 0.34), horizon=(0.62, 0.58, 0.55), bottom=(0.03, 0.03, 0.03), strength=1.2, horizon_pow=0.45)

# floor tiles 0.8 m vitrified, glossy
ftile = tiles_mat("tile", base=(0.30, 0.28, 0.255), grout=(0.09, 0.09, 0.09), size=0.8, rough=0.2, gap=0.004, var=0.2, coat=0.15)
plane("floor", ((X0 + X1) / 2, (Y0 + Y1) / 2, 0), (X1 - X0, Y1 - Y0), ftile)
wall_m = mat("wall", (0.50, 0.49, 0.46), rough=0.85, color_var=0.15, noise_scale=3, bump=0.05)
plane("wallL", (X0, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), wall_m, rot=(math.pi / 2, 0, math.pi / 2))
plane("wallR", (X1, (Y0 + Y1) / 2, H / 2), (Y1 - Y0, H), wall_m, rot=(math.pi / 2, 0, -math.pi / 2))
plane("wallB", (0, Y0, H / 2), (X1 - X0, H), wall_m, rot=(-math.pi / 2, 0, 0))
ceiling_grid(H, X0, X1, Y0, Y1, [-8, -4, 0, 4, 8], strip_len=3.0, strength=14, col=(1.0, 0.92, 0.82), beams=False, ceil_col=0.22)

# ---- facade: storefront glazing with doors and half raised shutter ----------------
alu = mat("alu", (0.07, 0.075, 0.08), rough=0.35, metal=0.8)
# front wall blocks (piers) and glazing
for px in (X0 + 1.2, X1 - 1.2):
    box("pier", (px, Y1, H / 2), (2.4, 0.4, H), wall_m, bevel=0)
box("lintel", (0, Y1, H - 0.35), (X1 - X0, 0.4, 0.7), wall_m, bevel=0)
GX0, GX1 = X0 + 2.4, X1 - 2.4
# mullions
for gx in [GX0 + i * (GX1 - GX0) / 8 for i in range(9)]:
    box("mull", (gx, Y1 - 0.05, 1.9), (0.07, 0.1, 3.8), alu, bevel=0.005)
box("transom", ((GX0 + GX1) / 2, Y1 - 0.05, 2.4), (GX1 - GX0, 0.1, 0.07), alu, bevel=0.005)
box("sillbar", ((GX0 + GX1) / 2, Y1 - 0.05, 0.12), (GX1 - GX0, 0.1, 0.24), alu, bevel=0.005)
# glass doors in the centre two bays (open slightly)
cxm = (GX0 + GX1) / 2
dw = (GX1 - GX0) / 8
for sx in (-1, 1):
    box("doorstile", (cxm + sx * dw * 0.02, Y1 - 0.2, 1.2), (0.05, 0.1, 2.4), alu, bevel=0.005)
box("doorhandle", (cxm - 0.25, Y1 - 0.25, 1.1), (0.03, 0.03, 0.7), mat("hnd", (0.8, 0.8, 0.8), rough=0.2, metal=1), bevel=0.005)
box("doorhandle2", (cxm + 0.25, Y1 - 0.25, 1.1), (0.03, 0.03, 0.7), mat("hnd", (0.8, 0.8, 0.8), rough=0.2, metal=1), bevel=0.005)
# rolling shutter half raised: slats from the top down to z=2.5
slat_m = mat("shutter", (0.38, 0.40, 0.42), rough=0.35, metal=0.8, rough_var=0.12, color_var=0.3, noise_scale=20)
sb = Batch("shutter", slat_m, bevel=0.004)
z = 3.9
while z > 2.55:
    sb.box((cxm, Y1 - 0.45, z), (GX1 - GX0 + 0.3, 0.06, 0.07))
    z -= 0.075
sb.build()
box("shutter_bar", (cxm, Y1 - 0.45, 2.48), (GX1 - GX0 + 0.3, 0.08, 0.1), alu, bevel=0.01)
box("shutter_box", (cxm, Y1 - 0.5, 4.0), (GX1 - GX0 + 0.5, 0.4, 0.4), alu, bevel=0.01)
for sx in (-1, 1):
    box("guide", (cxm + sx * (GX1 - GX0 + 0.3) / 2, Y1 - 0.45, 2.2), (0.1, 0.14, 3.6), alu, bevel=0.005)
# door mat + blue accent: small step plate
box("mat", (cxm, Y1 - 1.3, 0.01), (2.2, 1.2, 0.02), mat("matt", (0.02, 0.02, 0.025), rough=0.95, bump=0.5, bump_scale=300), bevel=0.003)

# ---- outside ----------------------------------------------------------------
plane("pavement", (0, 14, -0.12), (80, 8), concrete_mat("pave", (0.30, 0.29, 0.28), rough=0.6, seed=9))
plane("road", (0, 40, -0.3), (400, 60), mat("road", (0.04, 0.04, 0.045), rough=0.85, bump=0.2))
city_backdrop(y_near=60, y_far=120, seed=8, spread=170, lit=0.1, hmax=14, tone=(0.12, 0.1, 0.1))
fm = facade_mat("shopfront", wall=(0.16, 0.14, 0.13), cell=(3.4, 3.2), lit=0.3, warm=(1.0, 0.85, 0.6), strength=0.8)
x_ = -40
rs = random.Random(3)
while x_ < 40:
    w_ = rs.uniform(4, 7)
    box("opp", (x_ + w_ / 2, 40, 3.2), (w_, 8, 6.4 + rs.uniform(-0.5, 1.5)), fm, bevel=0)
    x_ += w_ + 0.1
plane("farpave", (0, 34, -0.08), (120, 4), concrete_mat("pave2", (0.3, 0.29, 0.28), rough=0.6, seed=2))
# parked scooters silhouettes outside
for sx_ in (-7.5, 6.0, 9.5):
    box("scooter", (sx_, 16, 0.5), (1.6, 0.5, 1.0), mat("scooter", (0.04, 0.04, 0.05), rough=0.4), bevel=0.15)

# ---- shelving --------------------------------------------------------------------
gb = goods_batches("gd")
edge_blue = mat("edge_blue", (SIGNAL[0] * 0.8, SIGNAL[1] * 0.8, SIGNAL[2] * 0.9), rough=0.4)
edge_white = mat("edge_white", (0.8, 0.8, 0.78), rough=0.4)
gondola(-6.9, 0.4, 8.5, 1.9, seed=1, batches=gb, shelves=6, edge=edge_blue)
gondola(-3.5, 1.6, 7.0, 1.9, seed=2, batches=gb, shelves=6, edge=edge_white)
gondola(8.7, 0.2, 8.0, 1.9, seed=7, batches=gb, shelves=6, edge=edge_white)
gondola(-12.0, 0.0, 9.5, 2.4, seed=9, batches=gb, shelves=6, sides=(1,), depth=0.4, edge=edge_white)
for bb in gb:
    bb.build()
gb2 = goods_batches("cw", bevel=0.003)
# wall shelving right
chiller(X1 - 0.8, 2.5, 6.5, batches=gb2, facing=-1, seed=5)
for b in gb2:
    b.build()
# low promotional table with neatly stacked boxed goods
tb = mat("promo_table", (0.12, 0.12, 0.13), rough=0.4)
box("ptable", (-1.0, 1.1, 0.38), (1.8, 1.0, 0.76), tb, bevel=0.02)
gb3 = goods_batches("ec", cols=[(0.62, 0.55, 0.42), (0.78, 0.76, 0.70), (0.20, 0.28, 0.38), (0.5, 0.38, 0.22)], bevel=0.004)
for j in range(3):
    for i in range(4):
        for k in range(2):
            gb3[(i + k) % 4 if j % 2 == 0 else (i + 1) % 4].box((-1.65 + i * 0.4, 0.8 + k * 0.4, 0.78 + 0.1 + j * 0.2), (0.34, 0.34, 0.18))
for bb in gb3:
    bb.build()

# ---- checkout ----------------------------------------------------------------------
cn = bpy.data.objects.new("checkout", None)
link(cn)
box("cobase", (4.4, 1.8, 0.5), (0.9, 2.8, 1.0), mat("cobase", (0.12, 0.13, 0.15), rough=0.4, coat=0.3), bevel=0.02)
box("cotop", (4.4, 1.8, 1.02), (1.0, 2.9, 0.05), mat("cotop", (0.7, 0.7, 0.68), rough=0.15, coat=0.5), bevel=0.01)
box("belt", (4.65, 1.4, 1.07), (0.5, 1.5, 0.03), mat("belt", (0.02, 0.02, 0.02), rough=0.7), bevel=0.005)
box("pos", (4.1, 2.6, 1.3), (0.3, 0.4, 0.04), mat("pos", (0.02, 0.02, 0.025), rough=0.3), bevel=0.01)
box("posscr", (4.1, 2.6, 1.45), (0.04, 0.38, 0.25), mat("scr", (0.01, 0.015, 0.02), rough=0.1, coat=1), bevel=0.01)
# impulse rack at the front of the counter
ir = goods_batches("ir")
for j in range(4):
    for i in range(6):
        ir[(i * 3 + j) % len(ir)].box((3.9, 0.7 + i * 0.15, 1.1 + j * 0.16), (0.1, 0.1, 0.12))
for b in ir:
    b.build()
# basket stack
for k in range(5):
    box("basket", (3.4, 0.6, 0.12 + k * 0.07), (0.5, 0.35, 0.25), mat("basket", srgb("#2c4f9c"), rough=0.4) if False else mat("basket", (0.04, 0.05, 0.1), rough=0.4), bevel=0.02)
plant((-0.8, 7.5, 0), h=1.6, seed=4)
# wet floor A-frame sign
ws = mat("wetsign", (0.85, 0.62, 0.03), rough=0.4)
box("ws1", (1.4, 3.2, 0.3), (0.35, 0.03, 0.6), ws, bevel=0.01, rot=(0.25, 0, 0.3))
box("ws2", (1.4, 3.4, 0.3), (0.35, 0.03, 0.6), ws, bevel=0.01, rot=(-0.25, 0, 0.3))
# light box over the doors (blank, warm)
box("lightbox", (cxm, Y1 - 0.2, 3.35), (3.2, 0.12, 0.5), emissive("lbox", (1.0, 0.9, 0.78), 1.6), bevel=0.01)

# ---- lighting: low morning sun streaming in through the glass, long on the tiles ----
sun_ob = sun("morning", (73, 0, 172), 7.5, (1.0, 0.68, 0.45), angle=1.2)
area("sky_fill", (0, Y1 + 0.2, 2.2), (20, 4), 900, (0.6, 0.75, 1.0), rot=(math.pi / 2, 0, 0))
area("fillcam", (0, -11, 3.8), (16, 4), 250, (0.95, 0.9, 0.85), target=(0, 4, 0.5))

cam = camera(sc)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = 14
cam.data.dof.aperture_fstop = 5.6
finish(sc, "store-entrance", mode, exposure=-0.15)
