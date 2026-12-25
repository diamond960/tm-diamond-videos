# render/gp/*.jpg: python3 crops.py VMWDIR REPO  (VMWDIR = s_prod/s_rel/s_sign.png at 2x + pg-030.png of the official 26H2 PDF at 200 dpi)
from PIL import Image, ImageDraw
import os, sys
V, R = sys.argv[1:3]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
T = f'{R}/captures/cpu01/008_tm_perf2.png'
D = {'prod': (f'{V}/s_prod.png', (0, 60, 1400), None), 'rel': (f'{V}/s_rel.png', (720, 520, 1230), (766, 672, 1880, 768)),
 'tm': (T, (48, 60, 1000), (54, 104, 256, 162)), 'tmv': (T, (280, 452, 400), (484, 578, 652, 596)),
 'portal': (f'{V}/s_sign.png', (0, 0, 2560), None), 'reg': (f'{V}/s_sign.png', (1460, 0, 1100), (2328, 48, 2476, 108)), 'sign': (f'{V}/s_sign.png', (780, 210, 1000), None),
 'guide': (f'{V}/pg-030.png', (80, 950, 1560), None), 'guide2': (f'{V}/pg-030.png', (86, 1440, 1100), (94, 1678, 966, 1722))}
for n, (f, (x, y, w), r) in D.items():
    im = Image.open(f).convert('RGB'); h = round(w * 587 / 1042); k = max(2, round(w / 300))
    if r:
        d = ImageDraw.Draw(im); d.rounded_rectangle((r[0] - k, r[1] - k, r[2] + k, r[3] + k), radius=6, outline=(255, 30, 30), width=k)
    im.crop((x, y, x + w, y + h)).resize((1042, 587), Image.LANCZOS).save(G + n + '.jpg', quality=93)
