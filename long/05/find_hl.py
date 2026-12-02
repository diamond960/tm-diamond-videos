"""long05 helper: locate Edge's find-in-page highlight (the current match is orange, the others yellow) in a
real screenshot, so the camera and boxes land exactly on the text Edge found.
Usage: python3 long/05/find_hl.py captures/long05_03/012_mon_example.png"""
import sys

import numpy as np
from PIL import Image


def find(path):
    a = np.asarray(Image.open(path).convert("RGB")).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # Edge's active match: orange (about 255,150,50); skip the top 110 px (tabs, address bar, find bar)
    m = (r > 230) & (g > 110) & (g < 190) & (b < 90)
    m[:110] = False
    ys, xs = np.nonzero(m)
    if len(xs) < 20:
        return None
    # largest cluster by rows: keep pixels within 40 px of the median row
    my = np.median(ys)
    k = np.abs(ys - my) < 40
    xs, ys = xs[k], ys[k]
    return [int(xs.min()), int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)]


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(p, find(p))
