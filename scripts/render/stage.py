"""Common scene entry: parse mode, configure render, run, grade, export."""
import os, sys, subprocess
import bpy
from lib import *

ROOT = "/Users/divyanshgoyal/Desktop/UNOview-website"
RENDERS = ROOT + "/.tools/renders"
IMAGES = ROOT + "/website/public/images"
PY = ROOT + "/.tools/render-venv/bin/python"
HERE = os.path.dirname(os.path.abspath(__file__))


def args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    return (argv + ["draft"])[0]


def setup(mode):
    sc = reset()
    w, h, s, tag = resolution(mode)
    configure(sc, w, h, s)
    return sc


def finish(sc, name, mode, exposure=0.0):
    sc.view_settings.exposure = exposure
    png = f"{RENDERS}/{name}-{mode}.png"
    render(sc, png)
    ext = "jpg"
    out = f"{RENDERS}/{name}-{mode}.{ext}"
    subprocess.run([PY, HERE + "/post.py", png, out, "80"], check=True)
    if mode in ("final", "tall"):
        dst = f"{IMAGES}/{name}{'-tall' if mode == 'tall' else ''}.jpg"
        os.makedirs(IMAGES, exist_ok=True)
        subprocess.run(["cp", out, dst])
        print("exported", dst, os.path.getsize(dst) // 1024, "KB", flush=True)
    print("done", out, flush=True)
