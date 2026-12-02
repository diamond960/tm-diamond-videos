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
def whoosh(dur=0.5):
    n = int(dur * SR); x = rng.randn(n); t = np.arange(n) / SR; x = lpf(x, 2500) * np.sin(np.pi * t / dur) ** 2; return x * 0.5
def impact():
    n = int(0.8 * SR); t = np.arange(n) / SR; b = np.sin(2 * np.pi * np.cumsum(40 + 80 * np.exp(-t * 12)) / SR) * np.exp(-t * 4); x = lpf(rng.randn(n), 1200) * np.exp(-t * 10); return (b * 0.9 + x * 0.5) * 0.8
def pop():
    n = int(0.09 * SR); t = np.arange(n) / SR; f = 500 + 900 * np.exp(-t * 60); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45) * 0.45
def key():
    n = int(0.04 * SR); t = np.arange(n) / SR; x = rng.randn(n); return (x - lpf(x, 2500)) * np.exp(-t * 180) * 0.5 + np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 300) * 0.15
def blip():
    n = int(0.16 * SR); t = np.arange(n) / SR; f = 900 - 500 * t / 0.16; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18) * 0.35
def ding():
    n = int(0.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1318 * t) + 0.6 * np.sin(2 * np.pi * 1760 * t)) * np.exp(-t * 7) * 0.22
def mclick():
    n = int(0.05 * SR); t = np.arange(n) / SR; x = rng.randn(n)
    return (lpf(x, 8000) - lpf(x, 2000)) * np.exp(-t * 260) * 0.8 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 350) * 0.25
def thock():
    n = int(0.12 * SR); t = np.arange(n) / SR; x = rng.randn(n)
    return (lpf(x, 3000) - lpf(x, 500)) * np.exp(-t * 90) * 0.8 + np.sin(2 * np.pi * (90 + 40 * np.exp(-t * 40)) * t) * np.exp(-t * 35) * 0.6
def buzz():
    n = int(0.32 * SR); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * 98 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 147 * t)) * 0.3
    return lpf(x, 1200) * env(n, 0.005, 0.12) * 0.5
def chime():
    n = int(1.2 * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * dd) * a for f, dd, a in [(1046.5, 4, 0.25), (1318.5, 4.5, 0.2), (1568, 5, 0.18), (2093, 6, 0.1)])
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
GEN = {"blip": blip, "click": mclick, "type": key, "thock": thock, "pop": pop, "whoosh": whoosh, "swoosh": lambda: whoosh(0.35), "impact": impact, "ding": ding, "chime": chime, "buzz": buzz}
CACHE = {}
for ev in EV:
    k = ev["k"]
    if k not in GEN: continue
    sig = GEN[k]() if k == "type" else CACHE.setdefault(k, GEN[k]())
    add(fx, ev["t"], sig, ev["g"])
fx /= max(1.0, np.max(np.abs(fx)) / 0.95)
sf.write("sfx.wav", fx[:int(END * SR)], SR)
print("audio ok", round(END, 2), len(EV))
