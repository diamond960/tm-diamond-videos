# builds render/gp/*.jpg from captures/long10_02 (full screen for typed/result shots; _z = closer view with a red ring on the line to read)
from PIL import Image, ImageDraw
import glob, os, sys
A = sys.argv[1]; G = 'render/gp/'; os.makedirs(G, exist_ok=True)
F = {os.path.basename(f)[4:-4]: f for f in glob.glob(A + '/*.png')}
def ring(d, r0, r1, c0, c1):
    x0, x1, y0, y1 = 13*c0 - 6, 13*c1 + 10, 37 + 28*r0 - 18, 37 + 28*r1 + 18
    for k in range(4): d.rounded_rectangle((max(2, x0) - k + 3, y0 - k, x1 + k, y1 + k), radius=10, outline=(255, 45, 45))
for n, f in F.items():
    if n[-2:] in ('_h', '_t', '_r') or n == 'b1_paste': Image.open(f).convert('RGB').resize((1350, 760), Image.LANCZOS).save(G + n + '.jpg', quality=90)
Z = {'t1': [(2,2,0,54)], 't2a': [(2,2,0,13)], 't2b': [(5,5,0,25)], 't3b': [(8,8,0,52)], 't4a': [(5,5,0,33)], 't4c': [(6,6,0,33)], 't5a': [(2,2,0,15)],
 't5b': [(15,15,0,57)], 't6a': [(0,0,0,23),(12,19,9,24)], 't6b': [(0,0,0,16),(12,19,9,24)], 't7': [(2,2,0,55)], 't8a': [(2,3,70,76)], 't8b': [(9,9,0,35)], 't8c': [(12,12,0,55)],
 't9a': [(2,2,0,46)], 't9c': [(11,11,20,43)], 't10a': [(2,3,0,62)], 't10b': [(6,6,0,52)], 't10d': [(11,11,0,20)], 't10e': [(14,14,0,14)], 't11b': [(3,3,0,43)], 't12a': [(12,12,2,72)], 't12b': [(4,4,9,59)]}
for n, R in Z.items():
    im = Image.open(F[n + '_r']).convert('RGB'); d = ImageDraw.Draw(im)
    for r in R: ring(d, *r)
    w = 1060 if n == 't8a' else 960; h = w * 9 // 16
    mid = 37 + 28 * (R[0][0] + R[-1][1]) / 2; top = int(min(max(0, mid - h * 0.45), 672 - h)) if len(R) == 1 else 0
    if len(R) > 1: w, h, top = 1088, 612, 0
    im.crop((0, top, w, top + h)).resize((1350, 760), Image.LANCZOS).save(G + n + '_z.jpg', quality=91)
print('crops', len(os.listdir(G)))
