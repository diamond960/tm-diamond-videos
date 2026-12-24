# render/gp/*.jpg from captures/long11_01 + long11_02: real pages, red ring on the line being read (_z)
from PIL import Image, ImageDraw
import numpy as np, os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
def F(k):
    d, n = k.split('/'); return glob.glob(f'{C}/long11_0{d}/*_{n}.png')[0]
HOME = {'s1_home': '2/of_100', 's2_home': '1/gt_100', 's3_home': '2/utjoin_100', 's4_home': '1/prreg_100', 's5_home': '1/ss_100', 's6_home': '1/fv_100', 's8_home': '1/up_100', 's9_home': '1/pay_100'}
for n, k in HOME.items(): Image.open(F(k)).convert('RGB').crop((0, 0, 1280, 720)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
Z = {'s1_rate_z': ('2/of_f1', 760), 's1_pay_z': ('1/ofpay_f1', 800), 's2_fri_z': ('2/gty_fri', 860), 's2_rate_z': ('2/gty_q1', 860), 's2_aud_z': ('1/gt_f2', 760), 's2_lang_z': ('1/gt_f2', 760),
 's3_apply': ('2/utjoin_f1', 860), 's3_14_z': ('2/utfaq_f1', 860), 's3_ng_z': ('2/utc_f1', 860), 's4_reg_z': ('1/prreg_f1', 760), 's4_com_z': ('1/prcom_f1', 760), 's5_age_z': ('1/sshow_f1', 700), 's5_pct_z': ('1/ssfaq_f1', 700),
 's5_min_z': ('1/sspay_f1', 700), 's6_join': ('2/fvhow_f3', 800), 's7_ftc_z': ('1/ftc_f2', 800), 's8_con_z': ('1/upcon_f1', 860), 's8_fee_z': ('1/up_f1', 860)}
RING = {'s2_aud_z': (680, 334, 1140, 402), 's2_lang_z': (100, 248, 596, 394)}
LEFT = {'s1_rate_z': 500, 's1_pay_z': 420, 's2_fri_z': 230, 's2_rate_z': 230, 's3_14_z': 260, 's3_apply': 260, 's3_ng_z': 10, 's5_min_z': 160, 's5_pct_z': 130, 's4_com_z': 130, 's6_join': 400, 's8_con_z': 420, 's8_fee_z': 420, 's7_ftc_z': 80, 's4_reg_z': 140, 's5_age_z': 130, 's2_lang_z': 60, 's2_aud_z': 500}
for n, (k, w) in Z.items():
    im = Image.open(F(k)).convert('RGB'); a = np.asarray(im).astype(int)
    m = (a[..., 0] > 235) & (abs(a[..., 1] - 150) < 18) & (abs(a[..., 2] - 50) < 24); m[:180 if n.startswith('s2') else 110] = False; m[:, 1000:] = False if n.startswith('s2') else m[:, 1000:]; m[665:] = False; m[:, 1262:] = False
    if n in RING: x0, y0, x1, y1 = RING[n]
    else:
        ys, xs = np.where(m); assert len(xs) > 20, n; x0, x1, y0, y1 = xs.min() - 9, xs.max() + 9, ys.min() - 8, ys.max() + 8
    h = w * 760 // 1350; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    d = ImageDraw.Draw(im)
    for q in range(4): d.rounded_rectangle((x0 - q, y0 - q, x1 + q, y1 + q), radius=8, outline=(255, 30, 30))
    L = min(LEFT.get(n, 0), 1262 - w); T = int(min(max(88, cy - h * 0.5), 672 - h))
    im.crop((L, T, L + w, T + h)).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
print('crops', len(os.listdir(G)))
