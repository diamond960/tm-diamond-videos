# render/gp/*.jpg from captures/iphonescan01 + 02 (Apple Support pages, 1280x720; red ring on the line being read)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
D = {'head': ('iphonescan01/*_main_100', 190, 178, 880, 0), 'files': ('iphonescan01/*_main_f2', 200, 188, 860, 1), 'auto': ('iphonescan01/*_main_pg2', 0, 146, 806, 0), 'save': ('iphonescan01/*_main_f5', 200, 116, 860, 1),
 'send': ('iphonescan02/*_send_100', 200, 176, 860, (242, 624, 700, 656)), 'prev': ('iphonescan01/*_prev_f1', 200, 190, 860, 1), 'prevpdf': ('iphonescan01/*_prev_f2', 200, 130, 860, 1)}
for n, (k, x, y, w, hl) in D.items():
    im = Image.open(sorted(glob.glob(f'{C}/{k}.png'))[0]).convert('RGB'); h = round(w * 587 / 1042)
    if isinstance(hl, tuple):
        d = ImageDraw.Draw(im)
        for q in range(4): d.rounded_rectangle((hl[0] - q, hl[1] - q, hl[2] + q, hl[3] + q), radius=8, outline=(255, 30, 30))
    elif hl:
        a = np.asarray(im).astype(int); m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 18) & (abs(a[..., 2] - 50) < 24); m[:110] = False; m[665:] = False; m[:, 1180:] = False
        ys, xs = np.where(m); r = (int(xs.min()) - 9, int(ys.min()) - 7, int(xs.max()) + 9, int(ys.max()) + 7)
        if y is None: y = int(min(max(88, (r[1] + r[3]) / 2 - h / 2), 676 - h))
        d = ImageDraw.Draw(im)
        for q in range(4): d.rounded_rectangle((r[0] - q, r[1] - q, r[2] + q, r[3] + q), radius=8, outline=(255, 30, 30))
    im.crop((x, y, x + w, y + h)).resize((1042, 587), Image.LANCZOS).save(G + n + '.jpg', quality=93)
print('crops', len(D))
