import json, numpy as np, soundfile as sf
y, sr = sf.read("voice.wav"); y = y if y.ndim == 1 else y.mean(1)
fps = 60; hop = sr // fps; n = len(y) // hop
r = np.array([np.sqrt(np.mean(y[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
p = np.percentile(r[r > 1e-4], 95) if np.any(r > 1e-4) else 1.0
m = np.clip((r / p - 0.06) / 0.94, 0, 1) ** 0.8
sm = np.copy(m)
for i in range(1, n): sm[i] = sm[i - 1] + (m[i] - sm[i - 1]) * (0.65 if m[i] > sm[i - 1] else 0.35)
json.dump({"fps": fps, "m": [round(float(v), 2) for v in sm]}, open("render/feat.json", "w"))
print("feat", n)
