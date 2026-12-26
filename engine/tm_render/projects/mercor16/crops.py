# render/gp/*.jpg from 2x page screenshots (sandbox /home/user/mc/z_*.png, zr.json = text boxes in CSS px): red ring on the line being read
from PIL import Image, ImageDraw
import json, os
M = '/home/user/mc/'; G = 'render/gp/'; os.makedirs(G, exist_ok=True); R = json.load(open(M + 'zr.json'))
def full(n, f, box=None):
    im = Image.open(M + f).convert('RGB')
    if box: im = im.crop(box)
    im.resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
full('s1_exp', 'experts.png', (0, 0, 2250, 1266)); full('s3_explore', 'z_explore.png')
MAN = {'ctr': [410, 607, 290, 18], 'exp': None}
Z = {'s2_ng_z': 'ng', 's2_vpn_z': 'vpn', 's3_gen_z': 'l_gen1', 's3_gen2_z': 'l_gen2', 's3_edu_z': 'l_edu1', 's3_off_z': 'l_off1', 's3_acc_z': 'l_acc',
 's4_voip_z': 'voip', 's4_one_z': 'one', 's4_apply_z': 'apply', 's5_prac_z': 'prac', 's5_ret_z': 'ret', 's5_ai_z': 'ai',
 's6_idv_z': 'idv', 's6_shots_z': 'shots', 's6_chrome_z': 'chrome', 's7_ctr_z': 'ctr', 's7_usd_z': 'usd', 's7_name_z': 'name', 's7_bank_z': 'bankonly', 's7_wed_z': 'wed', 's7_hold_z': 'hold'}
FIX = {'l_acc': [880, 135, 275, 24], 'l_edu1': [123, 336, 515, 163], 'l_off1': [123, 336, 515, 163]}
W = 780
for n, k in Z.items():
    im = Image.open(M + f"z_{'wed' if k == 'ctr' else k}.png").convert('RGB'); x, y, w, h = FIX.get(k) or MAN.get(k) or R[k]
    d = ImageDraw.Draw(im); b = [2 * (x - 7), 2 * (y - 6), 2 * (x + w + 7), 2 * (y + h + 6)]
    for q in range(8): d.rounded_rectangle((b[0] - q, b[1] - q, b[2] + q, b[3] + q), radius=14, outline=(255, 30, 30))
    H = W * 760 / 1350; L = max(0, min(1350 - W, x + w / 2 - W / 2)); T = max(0, min(760 - H, y + h / 2 - H * 0.5))
    im.crop((int(2 * L), int(2 * T), int(2 * (L + W)), int(2 * (T + H)))).resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=92)
print('crops', len(os.listdir(G)))
