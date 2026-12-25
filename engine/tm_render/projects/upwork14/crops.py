# render/gp/*.jpg from captures/long14_01: real Upwork help pages, red ring on the line being read (_z)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
def F(k): return glob.glob(f'{C}/long14_01/*_{k}.png')[0]
HOME = {'s1_home': 'elig_f1_clean', 's4_home': 'con_100'}
for n, k in HOME.items(): Image.open(F(k)).convert('RGB').crop((0, 0, 1280, 720)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
Z = {'s1_age_z': 'elig_f1', 's1_ban_z': 'elig_f2', 's3_id_z': 'ver_f1', 's3_days_z': 'ver_f2', 's3_prop_z': 'ver_f3',
 's4_price_z': 'con_f1', 's4_base_z': 'con_f2', 's4_qual_z': 'con_f3', 's4_exp_z': 'con_f4', 's4_inv_z': 'con_f5',
 's5_fee_z': 'fee_f1', 's5_fix_z': 'fee_f2', 's6_fund_z': 'fixed_f1', 's6_14_z': 'fixed_f2', 's6_hold_z': 'fixed_f3', 's6_hr_z': 'hourly_f1',
 's7_out_z': 'circ_f1', 's7_viol_z': 'circ_f2', 's7_close_z': 'circ_f3', 's7_safe_z': 'safe_f1',
 's8_w8_z': 'w8_f1', 's8_30_z': 'w8_f2', 's8_fee_z': 'dlb_f1', 's8_min_z': 'dlb_f2', 's8_ng_z': 'dlb_f3', 's8_4d_z': 'dlb_f4',
 's8_ngn_z': 'dlbhow_f1', 's8_3d_z': 'dlbhow_f2', 's8_match_z': 'dlbhow_f3'}
W = 860
RING = {'s8_match_z': (376, 391, 1052, 421)}
for n, k in Z.items():
    im = Image.open(F(k)).convert('RGB'); a = np.asarray(im).astype(int)
    m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 22) & (abs(a[..., 2] - 50) < 30); m[:70] = False; m[665:] = False; m[:, 1262:] = False
    rows = np.where(m.sum(1) >= 6)[0]; assert len(rows) > 3, n
    runs = np.split(rows, np.where(np.diff(rows) > 2)[0] + 1); r = max(runs, key=lambda q: m[q].sum())
    cols = np.where(m[r].sum(0) > 0)[0]; x0, x1, y0, y1 = cols.min() - 9, cols.max() + 9, r.min() - 8, r.max() + 8
    if n in RING: x0, y0, x1, y1 = RING[n]
    h = W * 760 // 1350; cy = (y0 + y1) / 2
    d = ImageDraw.Draw(im)
    for q in range(4): d.rounded_rectangle((x0 - q, y0 - q, x1 + q, y1 + q), radius=8, outline=(255, 30, 30))
    band = a[max(0, y0 - 40):y1 + 40, :1262].sum(2) < 300; dc = np.where(band.sum(0) > 0)[0]; tl = int(dc.min()) if len(dc) else int(x0)
    L = int(min(max(0, tl - 30, x1 + 40 - W), x0 - 20, 1262 - W)); L = max(0, L); T = int(min(max(80, cy - h * 0.45), 672 - h))
    im.crop((L, T, L + W, T + h)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
    print(n, k, (x0, y0, x1, y1), (L, T))
print('crops', len(os.listdir(G)))
