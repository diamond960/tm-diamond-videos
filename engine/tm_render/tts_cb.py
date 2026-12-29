# Natural voice (Chatterbox Turbo, MIT). Same inputs/outputs as tts.py: script.json -> voice.wav + timeline.json. Run with /home/user/cb/bin/python.
# Every line is spoken, transcribed and compared with the script; a wrong or broken take is redone (up to 5), the best one is kept.
# REF env = wav whose voice is used ("default" = the model's own voice). A finished line is cached, so the script can be re-run after a timeout.
import json, sys, os, re, hashlib, difflib, time, numpy as np, soundfile as sf, torch
torch.set_num_threads(int(os.environ.get('TH','4'))); torch.backends.nnpack.set_flags(False); torch.backends.mkldnn.set_flags(os.environ.get('MKL', '0') == '1')
from chatterbox.tts_turbo import ChatterboxTurboTTS
from faster_whisper import WhisperModel
REF = os.environ.get("REF", "default"); SPEED = float(os.environ.get("SPEED", "1.0")); GAP = float(os.environ.get("GAPK", "1.0"))
S = json.load(open("script.json")); os.makedirs("cb_cache", exist_ok=True); SR = 24000
PRON = {"naira": "nyra", "Naira": "Nyra", "Hausa": "Howsa", "BSOD": "B S O D"}
pron = lambda x: re.sub(r"\b(" + "|".join(PRON) + r")\b", lambda m: PRON[m.group(1)], x)
NUM = {"0":"zero","1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten","100":"onehundred"}
norm = lambda s: "".join(NUM.get(w, w) for w in re.findall(r"[a-z0-9]+", s.lower().replace("percent", "").replace("%", "")))
M = None
def model():
    global M, W
    if M is None:
        M = ChatterboxTurboTTS.from_pretrained(device="cpu"); W = WhisperModel("base.en", device="cpu", compute_type="int8")
        if REF != "default": M.prepare_conditionals(REF)
    return M
def trim(x, thr=0.008):
    i = np.where(np.abs(x) > thr)[0]; return x if len(i) == 0 else x[max(0, i[0] - int(.02 * SR)):min(len(x), i[-1] + int(.08 * SR))]
def level(x):
    v = x[np.abs(x) > .1 * np.abs(x).max()]; x = x * (.09 / np.sqrt(np.mean(v ** 2))); p = np.abs(x).max(); return x * min(1, .92 / p)
def say(txt, key):
    c = f"cb_cache/{key}.npy"
    if os.path.exists(c): return np.load(c)
    best = None; n = 0; T0 = time.time()
    for k in range(12):
        torch.manual_seed(100 + k)
        try: y = model().generate(txt, temperature=.8 if k < 6 else .65).squeeze().numpy().astype(np.float32)
        except Exception as e: print("retry", k, str(e)[:40], round(time.time() - T0), flush=True); continue
        y = trim(y); d = len(y) / SR
        got = " ".join(g.text for g in W.transcribe(np.interp(np.arange(0, len(y), 1.5), np.arange(len(y)), y).astype(np.float32), language="en", beam_size=1)[0])
        r = difflib.SequenceMatcher(None, norm(txt), norm(got)).ratio(); wps = len(txt.split()) / d; r2 = r - (.2 if wps < 1.6 or wps > 4.6 else 0)
        if best is None or r2 > best[0]: best = (r2, y, got)
        n += 1
        if r2 > .94 or n == 4: break
    print(round(best[0], 2), "|", txt[:60], "|", best[2][:60] if best[0] < .94 else "", round(time.time() - T0), "s", flush=True)
    y = level(best[1]); np.save(c, y); return y
def groups(say):
    parts = [p for p in re.split(r"(?<=[.?!])\s+", pron(say)) if p]; g = []
    for p in parts:                      # very short bits stay with a neighbour: they sound more natural together
        if g and (len(g[-1].split()) < 5 or len(p.split()) < 3) and len(g[-1]) + len(p) < 190: g[-1] += " " + p
        else: g.append(p)
    return g
if os.environ.get("PART"):               # PART=i/n TH=2: fill the cache in parallel, then run once without PART
    i, n = map(int, os.environ["PART"].split("/")); G = [p for e in S for p in groups(e["say"])]
    for p in G[i::n]: say(p, hashlib.md5(f"{REF}|{p}".encode()).hexdigest())
    print("PARTFILLED", i, len(G)); sys.exit()
out = [np.zeros(int(.12 * SR), np.float32)]; t = .12; sents = []
for e in S:
    g = groups(e["say"])
    ys = []
    for i, p in enumerate(g):
        y = say(p, hashlib.md5(f"{REF}|{p}".encode()).hexdigest())
        if i: ys.append(np.zeros(int(.17 * SR), np.float32))
        ys.append(y)
    y = np.concatenate(ys)
    if SPEED != 1:
        import subprocess; sf.write("_a.wav", y, SR); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "_a.wav", "-af", f"atempo={SPEED}", "-ar", str(SR), "_b.wav"], check=True); y = sf.read("_b.wav")[0].astype(np.float32)
    d = len(y) / SR; sents.append({"seg": e["seg"], "start": round(t, 3), "end": round(t + d, 3), "say": e["say"], "cap": e["cap"]}); out.append(y); t += d
    gp = e.get("gap", .25) * GAP; out.append(np.zeros(int(gp * SR), np.float32)); t += gp
y = np.concatenate(out); sf.write("voice.wav", y / np.abs(y).max() * .89, SR)
json.dump({"duration": round(len(y) / SR, 3), "sentences": sents}, open("timeline.json", "w")); print("CBDONE duration", round(len(y) / SR, 2))
