# render/gp/*.jpg from captures/office01 (1280x720 real screens, red ring on what to look at)
from PIL import Image, ImageDraw
import os, sys, glob
C = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
SH = (0, 178, 790); DC = (250, 200, 700); J = [(579, 300, 662, 330), (678, 342, 752, 370)]; J2 = [(579, 300, 672, 330), (678, 342, 764, 370)]; DL = (380, 160, 790); RP = (340, 178, 600); LK = (390, 78, 560)
COL = (522, 212, 674, 503); TOT = (522, 500, 674, 540)
D = {'start': ('sheet', SH, None), 'dcell': ('d2', SH, (522, 212, 674, 250)), 'dsel': ('d_sel', SH, None), 'dkey': ('d_sel', SH, COL), 'ddone': ('d_done', SH, COL),
 'scell': ('sum_cell', SH, TOT), 'sform': ('sum_formula', SH, TOT), 'sdone': ('sum_done', SH, TOT), 'tcell': ('date_cell', SH, (232, 572, 382, 612)), 'tdone': ('date_typed', SH, (232, 572, 382, 612)),
 'msel': ('fmt_sel', SH, None), 'mdlg': ('fmt_dialog', DL, None), 'mcur': ('fmt_currency', DL, (420, 188, 556, 212)), 'mok': ('fmt_currency', DL, (834, 564, 920, 600)), 'mdone': ('fmt_done', SH, (522, 212, 674, 540)),
 'clow': ('rep_closed', DC, None), 'csel': ('case_sel', DC, None), 'ctit': ('case1', DC, None), 'csen': ('case2', DC, None), 'cup': ('case3', DC, None),
 'doc': ('doc', DC, J), 'ropen': ('rep_open', RP, None), 'rtype': ('rep_typed', RP, (434, 222, 910, 346)), 'rdone': ('rep_done', RP, (804, 362, 908, 400)), 'rfix': ('rep_closed', DC, J2),
 'lsel': ('link_sel', DC, None), 'ldlg': ('link_dialog', LK, None), 'ltyp': ('link_typed', LK, None), 'ldone': ('link_done', DC, None), 'bcur': ('brk_cur', DC, None), 'bkey': ('brk_cur', DC, None), 'bdone': ('brk_done', (200, 150, 800), None)}
for n, (k, (x, y, w), r) in D.items():
    im = Image.open(glob.glob(f'{C}/*_{k}.png')[0]).convert('RGB'); h = round(w * 587 / 1042)
    if r:
        d = ImageDraw.Draw(im)
        for r in (r if isinstance(r, list) else [r]):
         for q in range(4): d.rounded_rectangle((r[0] - q, r[1] - q, r[2] + q, r[3] + q), radius=6, outline=(255, 30, 30))
    im.crop((x, y, x + w, y + h)).resize((1042, 587), Image.LANCZOS).save(G + n + '.jpg', quality=93)
