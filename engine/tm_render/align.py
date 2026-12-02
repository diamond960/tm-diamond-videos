import json, re, numpy as np
from faster_whisper import WhisperModel
TL = json.load(open("timeline.json"))
m = WhisperModel("base.en", device="cpu", compute_type="int8")
segs, _ = m.transcribe("voice.wav", word_timestamps=True, language="en", beam_size=1)
WW = []
for g in segs:
    for w in g.words:
        tok = re.sub(r"[^a-z0-9]", "", w.word.lower())
        if tok: WW.append((w.start, w.end, tok))
norm = lambda w: max(1, len(re.sub(r"[^A-Za-z0-9]", "", w)))
out = []; used = 0
for s in TL["sentences"]:
    words = s["say"].split(); n = len(words); st, en = s["start"], s["end"]
    ww = [w for w in WW if w[0] >= st - 0.2 and w[1] <= en + 0.3 and (w[0] + w[1]) / 2 >= st - 0.05 and (w[0] + w[1]) / 2 <= en + 0.05]
    tot = sum(norm(w) + 1.0 for w in words); acc = 0; frac = []
    for w in words: frac.append((acc / tot, (acc + norm(w)) / tot)); acc += norm(w) + 1.0
    if len(ww) >= 2:
        used += 1
        ctot = sum(len(w[2]) + 1.0 for w in ww); c = 0; fx = [0.0]; ty = [max(st, ww[0][0] - 0.02)]
        for a, b, tok in ww:
            fx.append(c / ctot); ty.append(max(a, ty[-1])); c += len(tok); fx.append(c / ctot); ty.append(max(b, ty[-1])); c += 1.0
        fx.append(1.0); ty.append(max(en, ty[-1]))
        f = lambda q: float(np.interp(q, fx, ty))
    else:
        f = lambda q: st + (en - st) * q
    times = [(f(a), f(b)) for a, b in frac]
    caps = []; w0 = 0
    for text, k in s["cap"]:
        a = times[w0][0]; b = times[min(n, w0 + k) - 1][1]
        caps.append({"text": text, "start": round(a, 3), "end": round(max(b, a + 0.12), 3), "w0": w0, "n": k}); w0 += k
    out.append({"seg": s["seg"], "start": s["start"], "end": s["end"], "caps": caps})
json.dump({"duration": TL["duration"], "sentences": out}, open("render/timeline_fixed.json", "w"))
print("aligned; whisper-timed sentences:", used, "/", len(out))
