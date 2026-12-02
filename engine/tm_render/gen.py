import json, re, sys
sys.path.insert(0, '.')
import data
pat = re.compile(r'\{([^|}]*)\|([^}]*)\}|\[([^|\]]*)\|([^\]]*)\]|(\S+)')
MONO = set()
def parse(say):
    toks = []
    for m in pat.finditer(say):
        if m.group(1) is not None: toks.append((m.group(1), m.group(2).split(), True))
        elif m.group(3) is not None: toks.append((m.group(3), m.group(4).split(), False))
        else: toks.append((m.group(5), [m.group(5)], False))
    return toks
def chunks(toks):
    caps = []; cur = []; n = 0
    def flush():
        nonlocal cur, n
        if cur: caps.append([' '.join(cur), n]); cur = []; n = 0
    for disp, sp, mono in toks:
        if mono:
            flush(); caps.append([disp, len(sp)]); MONO.add(disp); continue
        cur.append(disp); n += len(sp)
        if disp[-1] in '.,?!:;' or len(cur) >= 4 or len(' '.join(cur)) >= 22: flush()
    flush()
    out = []
    for c in caps:
        if out and c[0] not in MONO and out[-1][0] not in MONO and c[1] <= 2 and len(c[0]) <= 8 and out[-1][0][-1] not in '.?!:' and len(out[-1][0]) + len(c[0]) <= 34:
            out[-1] = [out[-1][0] + ' ' + c[0], out[-1][1] + c[1]]
        else: out.append(c)
    return out
script = []; scene = {"sents": [], "segs": {}, "chap": []}
for S in data.SEGS:
    meta = {k: v for k, v in S.items() if k not in ('seg', 's')}
    scene["segs"][S["seg"]] = meta
    pass
    pass
    for i, sent in enumerate(S["s"]):
        role, say, acts = sent[0], sent[1], sent[2]
        gap = sent[3] if len(sent) > 3 else None
        toks = parse(say); spoken = ' '.join(w for _, sp, _ in toks for w in sp)
        caps = chunks(toks)
        assert sum(c[1] for c in caps) == len(spoken.split()), (say, caps)
        e = {"seg": S["seg"], "say": spoken, "cap": caps}
        if gap is not None: e["gap"] = gap
        elif role == "t": e["gap"] = 0.9
        elif role == "p": e["gap"] = 0.22
        script.append(e)
        scene["sents"].append({"seg": S["seg"], "role": role, "act": acts, "say": spoken})
scene["mono"] = sorted(MONO)
json.dump(script, open("script.json", "w"), indent=0)
json.dump(scene, open("scene.json", "w"))
words = sum(len(e["say"].split()) for e in script)
print("sentences", len(script), "words", words, "est min @2.75wps", round(words / 2.75 / 60, 1))
for e in script[:6]: print(e["say"], "|", e["cap"])
