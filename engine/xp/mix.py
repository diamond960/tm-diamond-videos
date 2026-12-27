# Places the owner's own library sounds (engine/xp/sfx) at the times in sfx.json. Whooshes are lined up so their loudest point lands on the move.
# Every file is levelled to a class target well under the voice, so nothing jumps out. python3 mix.py -> sfx.wav
import json, subprocess, numpy as np, soundfile as sf, sys, os
SR = 48000; P = os.path.dirname(os.path.abspath(__file__)); D = json.load(open('render/sfx.json')); END = D['end']; N = int(END * SR) + SR; buf = np.zeros(N); C = {}
T = {'whoosh': -29, 'swoosh': -29, 'impact': -21, 'thud': -26, 'land': -27, 'key': -31, 'click': -30, 'hover': -31, 'light': -30, 'toggle': -31, 'trap': -30, 'menu': -30, 'human': -33, 'paper': -31, 'clock': -31, 'coin': -30, 'message': -28, 'notification': -28, 'confirm': -30, 'success': -29}
def rms(x): n = int(.03 * SR); return np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, max(1, len(x) - n), n // 2)])
def get(f):
    if f not in C:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{P}/sfx/{f}.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32).astype(float); C[f] = x
    return C[f].copy()
# less is more: the most important sound wins, nothing else within 1.0 s of it; faint transition whooshes are left silent
PR = {'impact': 9, 'thud': 7, 'message': 7, 'notification': 7, 'coin': 6, 'success': 6, 'human': 6, 'paper': 5, 'clock': 8, 'land': 5, 'click': 5, 'confirm': 4, 'whoosh': 4, 'swoosh': 4}
pr = lambda e: next((v for k, v in PR.items() if e['f'].startswith(k)), 3) + e['g'] / 20
L = [e for e in D['sfx'] if not (('whoosh' in e['f'] or 'swoosh' in e['f']) and e['g'] <= -8)]; keep = []
for e in sorted(L, key=pr, reverse=True):
    if all(abs(e['t'] - k['t']) >= (.45 if e['f'][:5] in ('human', 'messa', 'notif') else 1.0) for k in keep): keep.append(e)
D['sfx'] = sorted(keep, key=lambda e: e['t']); nth = {}
last = {}; out = []
for e in D['sfx']:
    f = e['f']; x = get(f); a = int(e.get('from', 0) * SR); x = x[a:]
    if 'd' in e: x = x[:int(e['d'] * SR)]
    q = nth[f] = nth.get(f, -1) + 1; rate = [1, .93, 1.07, .97, 1.04][q % 5]  # the same file never sounds identical twice in a row
    if 'human' not in f and rate != 1: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)
    r = rms(x); pk = r.argmax() * .015; tg = next(v for k, v in T.items() if f.startswith(k)) + .4 * max(-9, min(3, e['g'])); x *= 10 ** ((tg - 20 * np.log10(r.max() + 1e-9)) / 20)
    n = min(len(x) // 3, int(.06 * SR)); x[-n:] *= np.linspace(1, 0, n); m = min(200, len(x)); x[:m] *= np.linspace(0, 1, m)
    t = e['t'] - (pk if 'whoosh' in f or 'swoosh' in f else 0); i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x)); buf[i:j] += x[:j - i]
    if f in last and t - last[f] < 2.5 and not f.startswith(('key', 'light', 'human', 'message', 'notification')): out.append((f, round(t, 1)))
    last[f] = t
sf.write('sfx.wav', buf[:int(END * SR)], SR); u = {}
for e in D['sfx']: u[e['f']] = u.get(e['f'], 0) + 1
print('sounds', len(D['sfx']), 'different', len(u), u); print('same sound close together:', out)
