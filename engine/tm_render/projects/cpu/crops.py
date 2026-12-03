from PIL import Image, ImageDraw
import os
# real screens from the Windows capture PC (1280x720): captures/cpu01 (and the cpu02 retake when it is there)
A = '/home/user/rp/captures/cpu01/'; B2 = '/home/user/rp/captures/cpu02/'; G = 'render/gp/'
FULL = (32, 0, 1248, 684)
def pick(*names):
    for n in names:
        if os.path.exists(n): return n
    raise SystemExit('missing ' + str(names))
J = [  # name, source, crop box (16:9), rings [(x, y, w, h)] in screen pixels
 ('tm_cpu', A + '007_tm_perf.png', (0, 0, 1216, 684), []),
 ('tm_name', A + '008_tm_perf2.png', (560, 30, 1280, 435), [(992, 112, 270, 34)]),
 ('set_open', A + '002_set_open.png', (0, 0, 1216, 684), []),
 ('set_system', A + '003_set_system.png', (0, 0, 1216, 684), [(12, 139, 288, 44)]),
 ('set_about_seen', A + '004_set_about_seen.png', (270, 158, 1270, 720), [(318, 558, 944, 78)]),
 ('set_about', A + '005_set_about.png', (150, 120, 950, 570), [(376, 276, 486, 38)]),
 ('tm_open', A + '006_tm_open.png', (0, 0, 800, 450), [(2, 128, 44, 40)]),
 ('intel_top', A + '009_intel_top.png', FULL, []),
 ('intel_tier', A + '011_intel_f1_clean.png', (440, 220, 1240, 670), []),
 ('intel_k', A + '013_intel_f2_clean.png', (440, 90, 1240, 540), [(716, 342, 510, 70)]),
 ('intel_f', A + '015_intel_f3_clean.png', (440, 90, 1240, 540), [(716, 468, 510, 50)]),
 ('intel_hx', A + '016_intel_f4.png', (440, 240, 1240, 690), [(716, 344, 510, 70), (716, 600, 510, 40)]),
 ('intel_u', A + '018_intel_f5.png', (440, 120, 1240, 570), [(716, 348, 510, 40)]),
 ('amd_top', A + '020_amd_top.png', (40, 40, 1240, 715), []),
 ('amd_tier', A + '020_amd_top.png', (40, 40, 1240, 715), []),
 ('amd_g', A + '032_g8700_f1_clean.png', (380, 214, 1280, 720), []),
 ('amd_x3d', A + '027_x3d_f1_clean.png', (380, 214, 1280, 720), []),
 ('toms_top', A + '035_toms_top.png', FULL, []),
 ('toms_gaming', A + '037_toms_f1_clean.png', (120, 260, 880, 688), []),
 ('toms_value', A + '039_toms_f2_clean.png', (110, 250, 870, 678), []),
 ('toms_am5', A + '041_toms_f3_clean.png', (420, 280, 1060, 640), []),
]
# the retake (cpu02) replaces these when it exists
R2 = {'amd_tier': ('amdt_f3_clean', FULL), 'toms_top': ('toms2_top', FULL)}
if os.path.isdir(B2):
    import glob
    for k, (lab, box) in R2.items():
        f = sorted(glob.glob(B2 + '*_' + lab + '.png'))
        if f: J = [j for j in J if j[0] != k] + [(k, f[0], box, [])]
for name, src, box, rings in J:
    im = Image.open(src).convert('RGB')
    d = ImageDraw.Draw(im)
    for (x, y, w, h) in rings:
        for k in range(5): d.rounded_rectangle((x - k, y - k, x + w + k, y + h + k), radius=12, outline=(255, 45, 45))
    bw, bh = box[2] - box[0], box[3] - box[1]
    assert abs(bw / bh - 16 / 9) < 0.03, (name, bw, bh)
    im.crop(box).resize((1350, 760), Image.LANCZOS).save(G + name + '.jpg', quality=90)
print('crops', len(J))
