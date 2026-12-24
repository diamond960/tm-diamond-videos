# render/gp/*.jpg from captures/asuswifi01 + 03 (1280x720 screens, red ring on what to look at)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
D = { # name: (capture, x, y, width, ring | 'hl' | None)
 'net': ('asuswifi01/*_net_nowifi', 30, 0, 1130, None), 'start': ('asuswifi01/*_start', 0, 58, 1080, (866, 605, 910, 649)), 'pmenu': ('asuswifi01/*_power_menu', 380, 270, 700, (822, 533, 952, 571)),
 'faq40': ('asuswifi01/*_faq_40', 10, 120, 900, 'hl'), 'faqsd': ('asuswifi01/*_faq_sd', 10, 160, 900, 'hl'), 'faqwcp': ('asuswifi01/*_faq_chk', 30, 165, 890, 'hl'),
 'drv': ('asuswifi01/*_drv_100', 60, 98, 880, None), 'run': ('asuswifi01/*_run_msinfo', 0, 346, 570, None), 'msinfo': ('asuswifi01/*_msinfo', 320, 60, 800, (424, 195, 860, 223)),
 'all': ('asuswifi03/*_all', 245, 112, 780, 'hl'), 'mtk': ('asuswifi03/*_mtk', 0, 112, 780, 'hl')}
for n, (k, x, y, w, r) in D.items():
    im = Image.open(sorted(glob.glob(f'{C}/{k}.png'))[0]).convert('RGB'); h = round(w * 587 / 1042)
    if r == 'hl':
        a = np.asarray(im).astype(int); m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 18) & (abs(a[..., 2] - 50) < 24); m[:110] = False; m[y + h:] = False; m[:, 1180:] = False
        ys, xs = np.where(m); r = (xs.min() - 9, ys.min() - 7, xs.max() + 9, ys.max() + 7); print(n, r)
    if r:
        d = ImageDraw.Draw(im)
        for q in range(4): d.rounded_rectangle((r[0] - q, r[1] - q, r[2] + q, r[3] + q), radius=8, outline=(255, 30, 30))
    im.crop((x, y, x + w, y + h)).resize((1042, 587), Image.LANCZOS).save(G + n + '.jpg', quality=93)
