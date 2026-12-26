# render/gp/*.jpg from captures/long15_01 + long15_02: real Fiverr help pages, red ring on the line being read (_z)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
def F(k):
    d, n = k.split(':'); return glob.glob(f'{C}/long15_0{d}/*_{n}.png')[0]
HOME = {'s1_home': '1:fv_100', 's3_steps': '1:gig_100'}
for n, k in HOME.items(): Image.open(F(k)).convert('RGB').crop((0, 0, 1280, 720)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
Z = {'s1_age_z': '1:acct_f1', 's1_one_z': '1:acct_f3', 's1_res_z': '2:res_pg2', 's1_fake_z': '2:fake_f1',
 's2_seller_z': '1:acct_f2', 's2_appr_z': '1:acct_f4', 's3_verb_z': '2:title_f1', 's3_cat_z': '2:cat_f1', 's3_tags_z': '2:tags_tab_open',
 's4_pkg_z': '1:gig_f3', 's4_deliv_z': '2:tags_tab_open', 's4_80_z': '2:price2_f1', 's5_desc_z': '1:gig_f8',
 's6_img_z': '1:gig_f5', 's6_size_z': '2:pub_f1', 's6_vid_z': '1:best_f2',
 's7_phone_z': '2:pub_f1', 's7_four_z': '1:gig_f6', 's7_img_z': '2:img_f1', 's7_off_z': '2:off_f1', 's7_comm_z': '2:comm_f1', 's7_rev_z': '2:comm_f2',
 's8_clear_z': '2:how_pg3', 's8_tbl': '2:wdx_f2', 's8_pay_z': '1:pay_f1', 's8_72_z': '1:pyf_f2', 's8_24_z': '1:wd_f3', 's8_age_z': '1:wd_f1', 's8_rev_z': '2:how_pg4'}
W = 860
RING = {'s1_res_z': (380, 294, 600, 325), 's3_tags_z': (388, 360, 1012, 389), 's4_deliv_z': (388, 504, 1036, 533), 's6_size_z': (398, 243, 772, 265),
 's7_img_z': (383, 424, 1045, 471), 's8_tbl': (365, 330, 1182, 612), 's8_clear_z': (380, 645, 905, 672), 's8_rev_z': (380, 300, 640, 331)}
for n, k in Z.items():
    im = Image.open(F(k)).convert('RGB'); a = np.asarray(im).astype(int)
    m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 22) & (abs(a[..., 2] - 50) < 30); m[:70] = False; m[665:] = False; m[:, 1262:] = False
    rows = np.where(m.sum(1) >= 6)[0]; assert n in RING or len(rows) > 3, n
    if n in RING: rows = np.arange(RING[n][1], RING[n][3])
    runs = np.split(rows, np.where(np.diff(rows) > 2)[0] + 1); r = max(runs, key=lambda q: m[q].sum())
    if n in RING: x0, y0, x1, y1 = RING[n]
    else: cols = np.where(m[r].sum(0) > 0)[0]; x0, x1, y0, y1 = cols.min() - 9, cols.max() + 9, r.min() - 8, r.max() + 8
    h = W * 760 // 1350; cy = (y0 + y1) / 2
    d = ImageDraw.Draw(im)
    for q in range(4): d.rounded_rectangle((x0 - q, y0 - q, x1 + q, y1 + q), radius=8, outline=(255, 30, 30))
    band = a[max(0, y0 - 40):y1 + 40, :1262].sum(2) < 300; dc = np.where(band.sum(0) > 0)[0]; tl = int(dc.min()) if len(dc) else int(x0)
    L = int(min(max(0, tl - 30, x1 + 40 - W), x0 - 20, 1262 - W)); L = max(0, L); T = int(min(max(80, cy - h * 0.45), 672 - h))
    im.crop((L, T, L + W, T + h)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
    print(n, k, (x0, y0, x1, y1), (L, T))
print('crops', len(os.listdir(G)))
