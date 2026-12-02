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
    m = (r >= 248) & (g >= 138) & (g <= 162) & (b >= 30) & (b <= 66)
    m[:110] = False
    ys, xs = np.nonzero(m)
    if len(xs) < 20:
        return None
    # keep the dense band only: rows and columns that hold several highlight pixels (drops ClearType fringe noise)
    my = np.median(ys)
    k = np.abs(ys - my) < 40
    xs, ys = xs[k], ys[k]
    cols = np.bincount(xs, minlength=m.shape[1])
    good = np.nonzero(cols >= 4)[0]
    if len(good) == 0:
        return None
    k = (xs >= good.min()) & (xs <= good.max())
    xs, ys = xs[k], ys[k]
    return [int(xs.min()), int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)]


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(p, find(p))
