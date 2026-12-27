import json, numpy as np, soundfile as sf
SR = 48000; rng = np.random.RandomState(7)
d = json.load(open("render/timeline_fixed.json")); END = d["duration"] + 1.35
N = int(END * SR) + SR
def lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def lpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def env(n, att, rel):
    e = np.ones(n); a = max(1, int(att * SR)); e[:a] = np.linspace(0, 1, a); r = max(1, int(rel * SR)); e[-r:] *= np.linspace(1, 0, r); return e
def add(buf, t, sig, gain=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * gain
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 50 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * 0.9
def hat():
    n = int(0.05 * SR); x = rng.randn(n); x = x - lpf(x, 7000); return x * np.exp(-np.arange(n) / SR * 90) * 0.25
def clap():
    n = int(0.18 * SR); x = rng.randn(n); x = lpf(x, 3500) - lpf(x, 900); return x * np.exp(-np.arange(n) / SR * 22) * 0.5
def note(freq, dur, kind="pad"):
    n = int(dur * SR); t = np.arange(n) / SR
    if kind == "pad":
        x = sum(np.sin(2 * np.pi * freq * m * t + m) / (m * 1.6) for m in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * freq * 1.003 * t)
        return x * env(n, 0.35, 0.6) * 0.16
    x = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(4 * np.pi * freq * t)
    return x * np.exp(-t * 3.2) * env(n, 0.005, 0.1) * 0.22
# music: soft lofi groove
mu = np.zeros(N); bpm = 92; beat = 60 / bpm
CH = [[220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [130.81, 196.0, 261.63, 329.63], [196.0, 246.94, 293.66, 392.0]]
K, H, C = kick(), hat(), clap()
bar = 0; t = 0.0
while t < END:
    ch = CH[bar % 4]
    for f in ch: add(mu, t, note(f, beat * 4 + 0.6), 1.0)
    add(mu, t, note(ch[0] / 2, beat * 4, "pad"), 0.8)
    for b in range(4):
        tb = t + b * beat
        if b in (0, 2): add(mu, tb, K, 0.9)
        if b in (1, 3): add(mu, tb, C, 0.35)
        add(mu, tb, H, 0.6); add(mu, tb + beat / 2, H, 0.4)
        if b == 2 and bar % 2: add(mu, tb + beat / 2, K, 0.5)
    for i, f in enumerate([ch[3] * 2, ch[2] * 2, ch[1] * 2, ch[2] * 2]):
        if (bar + i) % 3 != 2: add(mu, t + i * beat + beat * 0.5, note(f, 0.9, "pluck"), 0.6)
    t += beat * 4; bar += 1
fade = int(1.2 * SR); e = int(END * SR); mu[e - fade:e] *= np.linspace(1, 0, fade); mu[e:] = 0
mu[:int(0.4 * SR)] *= np.linspace(0, 1, int(0.4 * SR))
mu = mu / max(1e-6, np.max(np.abs(mu))) * 0.9
sf.write("music.wav", mu[:int(END * SR)], SR)
fx = np.zeros(N)
EV = json.load(open("sfx_events.json"))
# OWNER 2026-12-27: no synthetic "pew/pop/blip" sounds, ever. Every effect is a real recording from HIS sound library (engine/xp/sfx).
# Fewer sounds: the most useful one wins, nothing else within 0.8 s of it, and the same file is never used twice in a row for a kind.
import os
from scipy.signal import resample_poly
LIB = next(x for x in [os.environ.get("SFXLIB", ""), "xp_sfx", os.path.join(os.path.dirname(os.path.abspath(__file__)), "../xp/sfx"), "/home/user/repo_of/engine/xp/sfx"] if x and os.path.isdir(x))
#        files that fit the action                                              level dB, priority
GEN = {"click": (["click", "trap-click"], -27, 6), "type": (["key press keypress-001", "key press keypress-002", "key press keypress-003"], -31, 6),
       "pop": (["hover-tick", "paper-rustle", "land", "menu-open"], -33, 2), "blip": (["hover-tick", "toggle-on", "light-switch"], -33, 2),
       "thock": (["land", "thud"], -29, 4), "whoosh": (["whoosh-soft", "whoosh-swing", "whoosh-reverse"], -31, 3), "swoosh": (["swoosh-left-right", "whoosh-soft"], -31, 3),
       "impact": (["impact-boom", "whoosh-deep"], -24, 8), "ding": (["confirm", "notification-ding"], -28, 5), "chime": (["success-chime"], -27, 7), "buzz": (["thud"], -26, 6)}
def load(f):
    x, r = sf.read(os.path.join(LIB, f + ".wav"), always_2d=True); x = x.mean(1)
    if r != SR: x = resample_poly(x, SR, r)
    x = x[:int(1.6 * SR)].copy(); k = min(len(x), int(.12 * SR)); x[-k:] *= np.linspace(1, 0, k)
    q = np.abs(x) > .02 * np.abs(x).max(); x = x[np.argmax(q):]; loud = x[np.abs(x) > .1 * np.abs(x).max()]
    return x / np.sqrt(np.mean(loud ** 2))
CACHE = {}; keep = []; nth = {}; used = {}
for ev in sorted([e for e in EV if e["k"] in GEN and e["g"] > 0], key=lambda e: (-GEN[e["k"]][2], e["t"])):
    gap = 0 if ev["k"] == "type" else .8
    if ev["k"] == "type" or all(abs(ev["t"] - k["t"]) >= gap for k in keep if k["k"] != "type"): keep.append(ev)
for ev in sorted(keep, key=lambda e: e["t"]):
    fs, db, _ = GEN[ev["k"]]; i = nth[ev["k"]] = nth.get(ev["k"], -1) + 1; f = fs[i % len(fs)]
    if f not in CACHE: CACHE[f] = load(f)
    sig = CACHE[f] * 10 ** (db / 20); pk = np.abs(sig).max(); sig = sig * min(1, .35 / pk)
    lead = int(np.argmax(np.abs(sig))) / SR if "oosh" in f else 0      # a whoosh peaks ON the movement
    add(fx, max(0, ev["t"] - lead), sig, 1.0); used[f] = used.get(f, 0) + 1
print("library sounds", sum(used.values()), "of", len(EV), used)
fx /= max(1.0, np.max(np.abs(fx)) / 0.95)
sf.write("sfx.wav", fx[:int(END * SR)], SR)
print("audio ok", round(END, 2), len(EV))
