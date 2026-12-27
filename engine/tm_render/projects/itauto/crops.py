from PIL import Image, ImageDraw
import os, sys
# real screens from the Windows capture PC (1280x720): captures/itauto01, itauto02
C = sys.argv[1] if len(sys.argv) > 1 else '/home/user/repo_of/captures/'
A = C + 'itauto01/'; Z = C + 'itauto02/'; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
WIZ = (285, 88, 995, 488); PRO = (317, 92, 963, 456)
J = [  # name, source, crop box (16:9), rings [(x, y, w, h)] in screen pixels
 ('log', A + '029_log.png', (60, 46, 600, 350), [(66, 190, 184, 17), (66, 262, 104, 17), (66, 280, 482, 17)]),
 ('log0', A + '029_log.png', (60, 46, 600, 350), []),
 ('folder', A + '005_folder.png', (120, 40, 860, 456), [(258, 212, 190, 22)]),
 ('code', A + '001_np_text.png', (60, 40, 558, 320), []),
 ('code1', A + '001_np_text.png', (60, 40, 558, 320), [(68, 135, 270, 36)]),
 ('code2', A + '001_np_text.png', (60, 40, 558, 320), [(68, 188, 384, 72)]),
 ('code3', A + '001_np_text.png', (60, 40, 558, 320), [(68, 278, 320, 36)]),
 ('name', Z + '002_saveas_name.png', (68, 360, 696, 713), [(196, 408, 500, 24)]),
 ('list', Z + '003_saveas_list.png', (68, 360, 696, 713), [(196, 471, 496, 16)]),
 ('all', Z + '004_saveas_all.png', (68, 360, 696, 713), [(196, 432, 500, 24), (500, 512, 86, 28)]),
 ('ts', A + '007_ts.png', (640, 60, 1280, 420), [(1044, 146, 232, 26)]),
 ('w1', A + '009_w1_named.png', WIZ, [(554, 228, 424, 22)]),
 ('daily', A + '011_w2_daily.png', WIZ, [(474, 218, 60, 24)]),
 ('time', A + '012_w3.png', WIZ, []),
 ('path', A + '015_w5_path.png', WIZ, [(488, 236, 482, 30)]),
 ('fin', A + '016_w6_open.png', (285, 180, 995, 580), [(484, 482, 336, 24), (828, 543, 80, 31)]),
 ('hp', A + '018_p_general_hp.png', (317, 215, 963, 579), [(351, 466, 170, 22)]),
 ('ac', A + '020_p_cond.png', PRO, [(345, 307, 290, 24)]),
 ('acoff', A + '021_p_cond_off.png', PRO, [(345, 307, 290, 24)]),
 ('miss', A + '023_p_set_on.png', PRO, [(343, 241, 352, 24)]),
 ('run', A + '026_lib_ctx.png', (640, 60, 1280, 420), [(925, 117, 146, 25)]),
 ('black', A + '027_running.png', (0, 0, 900, 506), []),
]
for name, src, box, rings in J:
    im = Image.open(src).convert('RGB'); d = ImageDraw.Draw(im)
    s = 4; im = im.resize((im.width * s, im.height * s), Image.LANCZOS); d = ImageDraw.Draw(im)
    for (x, y, w, h) in rings:
        d.rounded_rectangle((x * s, y * s, (x + w) * s, (y + h) * s), radius=16, outline=(255, 45, 45), width=8)
    im.crop([v * s for v in box]).resize((1350, 760), Image.LANCZOS).save(G + name + '.jpg', quality=90)
print('crops', len(J))
