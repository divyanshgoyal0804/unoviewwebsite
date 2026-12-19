"""Shared grade for all scenes: cool shadows toward #080D19, restrained saturation, vignette, fine grain.
usage: python post.py in.png out.jpg [quality] [--vig 0.3] [--sat 0.92]"""
import sys
import numpy as np
from PIL import Image

def grade(img, vig=0.28, sat=0.93, lift=0.0, warm_gain=1.0):
    a = np.asarray(img.convert("RGB")).astype(np.float32) / 255.0
    lum = (a * np.array([0.2126, 0.7152, 0.0722])).sum(-1, keepdims=True)
    # cool, lifted shadows (brand night colour)
    night = np.array([8, 13, 25], np.float32) / 255.0
    w = np.clip(1.0 - lum / 0.22, 0, 1) ** 1.6
    a = a * (1 - 0.55 * w) + (night + a * 0.55) * 0.55 * w + a * 0.0
    a = np.clip(a, 0, 1)
    a = a * np.array([0.965, 0.995, 1.045], np.float32)
    # saturation
    lum = (a * np.array([0.2126, 0.7152, 0.0722])).sum(-1, keepdims=True)
    a = lum + (a - lum) * sat
    # gentle S curve
    a = np.clip(a, 0, 1)
    a = a + 0.10 * (a - 0.5) * (1 - np.abs(2 * a - 1)) * 2
    # vignette
    h, w_, _ = a.shape
    yy, xx = np.mgrid[0:h, 0:w_]
    r = np.sqrt(((xx - w_ / 2) / (w_ / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2) / 1.414
    v = 1 - vig * np.clip(r, 0, 1) ** 2.2
    a = a * v[..., None]
    # grain
    rng = np.random.default_rng(7)
    a = a + rng.normal(0, 0.006, a.shape)
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    q = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 80
    out = grade(Image.open(src))
    out.save(dst, quality=q, optimize=True, progressive=True)
