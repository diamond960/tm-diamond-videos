import json, sys, os, re, hashlib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
voice = sys.argv[1] if len(sys.argv) > 1 else "am_michael"
speed = float(sys.argv[2]) if len(sys.argv) > 2 else 1.1
M = "/home/user/models/"
k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
S = json.load(open("script.json")); os.makedirs("tts_cache", exist_ok=True)
SR = 24000
def trim(x, thr=0.006):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0: return x
    return x[max(0, idx[0] - int(0.02 * SR)):min(len(x), idx[-1] + int(0.06 * SR))]
out = [np.zeros(int(0.12 * SR), np.float32)]; t = 0.12; sents = []
PRON = {"naira": "nyra", "Naira": "Nyra", "Hausa": "Howsa"}  # the voice says these wrong (naira came out "NEH-ra"); only the sound changes, not captions or cues
def pron(x): return re.sub(r"\b(" + "|".join(PRON) + r")\b", lambda m: PRON[m.group(1)], x)
for i, e in enumerate(S):
    said = pron(e["say"])
    c = "tts_cache/" + hashlib.md5(f"{voice}|{speed}|{said}".encode()).hexdigest() + ".npy"  # a changed sentence re-voices only itself
    if os.path.exists(c): y = np.load(c)
    else:
        y, sr = k.create(said, voice=voice, speed=speed, lang="en-us")
        y = trim(np.asarray(y, np.float32)); np.save(c, y)
    d = len(y) / SR
    sents.append({"seg": e["seg"], "start": round(t, 3), "end": round(t + d, 3), "say": e["say"], "cap": e["cap"]})
    out.append(y); t += d
    gap = e.get("gap", 0.25)
    out.append(np.zeros(int(gap * SR), np.float32)); t += gap
y = np.concatenate(out)
pk = np.max(np.abs(y)); y = y / max(pk, 1e-6) * 0.89
sf.write("voice.wav", y, SR)
json.dump({"duration": round(len(y) / SR, 3), "sentences": sents}, open("timeline.json", "w"))
print("duration", round(len(y) / SR, 2))
