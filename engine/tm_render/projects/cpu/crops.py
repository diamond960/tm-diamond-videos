from PIL import Image, ImageDraw
import os
# real screens from the Windows capture PC (1280x720): captures/cpu01 (and the cpu02 retake when it is there)
A = '/home/user/rp/captures/cpu01/'; B2 = '/home/user/rp/captures/cpu02/'; B3 = '/home/user/rp/captures/cpu03/'; B4 = '/home/user/rp/captures/cpu04/'; B5 = '/home/user/rp/captures/cpu05/'; G = 'render/gp/'
FULL = (42, 0, 1237, 672)
def pick(*names):
    for n in names:
        if os.path.exists(n): return n
    raise SystemExit('missing ' + str(names))
import glob
AM5 = (B4 + '004_toms4_am5_clean.png', (384, 280, 864, 550), [])
_f = sorted(glob.glob(B5 + '*_toms5_am5_clean.png'))
if _f: AM5 = (_f[0], (150, 250, 790, 610), [])
J = [  # name, source, crop box (16:9), rings [(x, y, w, h)] in screen pixels
 ('tm_cpu', A + '007_tm_perf.png', (0, 0, 1195, 672), []),
 ('tm_name', A + '008_tm_perf2.png', (560, 30, 1280, 435), [(992, 112, 270, 34)]),
 ('set_open', A + '002_set_open.png', (0, 0, 1195, 672), []),
 ('set_system', A + '003_set_system.png', (0, 0, 1195, 672), [(12, 139, 288, 44)]),
 ('set_about_seen', A + '004_set_about_seen.png', (300, 160, 1200, 666), [(318, 558, 878, 78)]),
 ('set_about', A + '005_set_about.png', (150, 120, 950, 570), [(376, 276, 486, 38)]),
 ('tm_open', A + '006_tm_open.png', (0, 0, 800, 450), [(2, 128, 44, 40)]),
 ('intel_top', A + '009_intel_top.png', FULL, []),
 ('intel_tier', A + '011_intel_f1_clean.png', (440, 220, 1240, 670), []),
 ('intel_k', A + '013_intel_f2_clean.png', (440, 90, 1240, 540), [(716, 342, 510, 70)]),
 ('intel_f', A + '015_intel_f3_clean.png', (440, 90, 1240, 540), [(716, 468, 510, 50)]),
 ('intel_hx', A + '016_intel_f4.png', (440, 216, 1240, 666), [(716, 344, 510, 70), (716, 600, 510, 40)]),
 ('intel_u', A + '018_intel_f5.png', (440, 140, 1240, 590), [(716, 348, 510, 40)]),
 ('amd_top', A + '020_amd_top.png', (60, 40, 1176, 668), []),
 ('amd_tier', A + '020_amd_top.png', (60, 40, 1176, 668), []),
 ('amd_g', A + '032_g8700_f1_clean.png', (452, 236, 1220, 668), []),
 ('amd_x3d', A + '027_x3d_f1_clean.png', (452, 236, 1220, 668), []),
 ('toms_top', B3 + '002_toms3_title_clean.png', (140, 353, 700, 668), []),
 ('toms_gaming', B2 + '009_toms2_f1_clean.png', (150, 230, 790, 590), []),
 ('toms_value', B2 + '011_toms2_f2_clean.png', (150, 240, 790, 600), []),
 ('toms_am5', *(AM5 if AM5 else (B3 + '006_toms3_am5_clean.png', (384, 300, 784, 525), []))),
]
for name, src, box, rings in J:
    im = Image.open(src).convert('RGB')
    d = ImageDraw.Draw(im)
    for (x, y, w, h) in rings:
        for k in range(5): d.rounded_rectangle((x - k, y - k, x + w + k, y + h + k), radius=12, outline=(255, 45, 45))
    bw, bh = box[2] - box[0], box[3] - box[1]
    assert abs(bw / bh - 16 / 9) < 0.03, (name, bw, bh)
    im.crop(box).resize((1350, 760), Image.LANCZOS).save(G + name + '.jpg', quality=90)
print('crops', len(J))
