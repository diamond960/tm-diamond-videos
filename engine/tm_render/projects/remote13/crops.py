# render/gp/*.jpg from captures/long13_01: real pages, red ring on the line being read (_z)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
def F(k): return glob.glob(f'{C}/long13_01/*_{k}.png')[0]
HOME = {'s2_home': 'wwr_100', 's2_cat': 'wwrcs_100', 's3_home': 'him_100', 's3_plus': 'himplus_100', 's4_home': 'rm_100'}
for n, k in HOME.items(): Image.open(F(k)).convert('RGB').crop((0, 0, 1280, 720)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
Z = {'s2_plans_z': ('wwrfaq_f2', 860), 's2_tag_z': ('wwrcs_f1', 860), 's2_faq_z': ('wwrfaq_f1', 860), 's2_warn_z': ('wwrfaq_f3', 860),
 's3_free_z': ('himwhat_f1', 800), 's3_tz_z': ('himstart_f2', 800), 's3_auth_z': ('himstart_f1', 800),
 's4_scam_z': ('rmfaq_f1', 860), 's4_never_z': ('rmfaq_f2', 860), 's8_chk_z': ('ftc_f2', 860), 's8_pay_z': ('ftc_f1', 860)}
LEFT = {'s2_plans_z': 200, 's2_tag_z': 700, 's2_faq_z': 420, 's2_warn_z': 200, 's3_free_z': 130, 's3_tz_z': 130, 's3_auth_z': 130,
 's4_scam_z': 140, 's4_never_z': 140, 's8_chk_z': 230, 's8_pay_z': 230}
XMIN = {'s2_plans_z': 430, 's2_faq_z': 430, 's2_warn_z': 430, 's4_scam_z': 150, 's4_never_z': 150}
XMAX = {'s2_tag_z': 960}
RING = {'s2_faq_z': (452, 360, 1206, 412)}
BOT = {'s3_free_z': 598, 's3_tz_z': 598, 's3_auth_z': 598}
for n, (k, w) in Z.items():
    im = Image.open(F(k)).convert('RGB'); a = np.asarray(im).astype(int)
    m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 18) & (abs(a[..., 2] - 50) < 24); m[:110] = False; m[665:] = False; m[:, 1262:] = False
    m[:, :XMIN.get(n, 0)] = False; m[:, XMAX.get(n, 1262):] = False
    if n in RING: x0, y0, x1, y1 = RING[n]; rows = None
    else: rows = np.where(m.sum(1) >= 12)[0]; assert rows is None or len(rows) > 3, n
    if rows is not None:
     runs = np.split(rows, np.where(np.diff(rows) > 2)[0] + 1);r = max(runs, key=lambda q: m[q].sum())
     cols = np.where(m[r].sum(0) > 0)[0]; x0, x1, y0, y1 = cols.min() - 9, cols.max() + 9, r.min() - 8, r.max() + 8
    h = w * 760 // 1350; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    d = ImageDraw.Draw(im)
    for q in range(4): d.rounded_rectangle((x0 - q, y0 - q, x1 + q, y1 + q), radius=8, outline=(255, 30, 30))
    L = min(LEFT.get(n, 0), 1262 - w, max(0, int(x0) - 20)); T = int(min(max(88, cy - h * 0.5), BOT.get(n, 672) - h))
    im.crop((L, T, L + w, T + h)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
print('crops', len(os.listdir(G)))
