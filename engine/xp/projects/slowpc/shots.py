# builds the flat captures folder: python3 shots.py REPO OUT  (hides the capture PC's version text in the corner by filling it from the wallpaper)
import sys, os, glob; from PIL import Image, ImageFilter
R, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
A = dict(desk='desk', winx='winx', red='pc_red', dl0='dl0', dls='dl_size', dlk='dl_sel', ask='dl_ask2', done='dl_done', ok='pc_ok', su0='su0', s0='su_sel0', o0='su_off0', s1='su_sel1', o1='su_off1', s2='su_sel2', o2='su_off2', s3='su_sel3', o3='su_off3', up='uptime', mem='mem', qa='qa1', ql='ql_warn_clean')
B = dict(t0='tm0', th='tm_hdr', e0='tm_end0', a0='tm_after0', a1='tm_after1', a2='tm_after3', a3='tm_after4', a4='tm_after5', calm='tm_calm', pb='perf_busy', pd='perf_drop')
WM = {'desk', 'winx', 'red', 'dl0', 'dls', 'dlk', 'ask', 'done', 'ok', 'qa'}
for d, m in ((sys.argv[3] if len(sys.argv) > 3 else 'slowpc01', A), (sys.argv[4] if len(sys.argv) > 4 else 'slowpc06', B)):
    for k, l in m.items():
        g = sorted(glob.glob(f'{R}/captures/{d}/*_{l}.png'));
        if not g: print('MISSING', d, l); continue
        im = Image.open(g[0]).convert('RGB')
        if k in WM:
            x0, y0, x1, y1 = 1084, 620, 1280, 668; p = im.load()
            av = lambda x, y: [sum(p[min(1279, max(0, x + d)), y - e][i] for d in range(-14, 15) for e in (0, 1, 2)) / 87 for i in range(3)]
            for x in range(x0, x1):
                a, b = av(x, y0 - 3), av(x, y1 + 2)
                for y in range(y0, y1): f = (y - y0) / (y1 - y0); p[x, y] = tuple(int(a[i] * (1 - f) + b[i] * f) for i in range(3))
        im.save(f'{O}/{k}.png')
print('SHOTS', len(os.listdir(O)))
