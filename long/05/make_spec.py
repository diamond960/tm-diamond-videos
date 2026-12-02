"""long05: How to Make Money With AI in 2026 (Real Ways, No Hype) - landscape, real web pages (1280x720 captures).
One beat per spoken sentence (long/05/tight.json). Screens (all real, Edge on the Windows capture PC, no sign-ins):
  F = long05_01 FTC Operation AI Comply press release, P = long05_12 PeoplePerHour video editing,
  Y = long05_13 YouTube Help (monetization policies + GenAI disclosure), T = long05_14 YouTube search "podcast clips",
  E = long05_15 Etsy / Gumroad planner templates, C = long05_16 ChatGPT (no account) bakery captions.
Edge's find bar highlights the exact words (orange) - long/05/find_hl.py finds them for the camera and boxes.
Run: python3 long/05/make_spec.py"""
import glob
import json
import os
import re
import shutil
import sys

D = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(D))
sys.path.insert(0, D)
from find_hl import find  # noqa: E402

SRC = {"F": "long05_01", "P": "long05_12", "Y": "long05_13", "T": "long05_14", "E": "long05_15", "C": "long05_16"}
ALL = os.path.join(R, "captures", "long05_all")
os.makedirs(ALL, exist_ok=True)
for k, src in SRC.items():
    for f in os.listdir(os.path.join(R, "captures", src)):
        if f.endswith(".png") and not os.path.exists(os.path.join(ALL, f"{k}_{f}")):
            shutil.copy(os.path.join(R, "captures", src, f), os.path.join(ALL, f"{k}_{f}"))
FILES = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ALL, "*.png")))


def all_of(ref):
    k, label = ref.split(":", 1)
    return [f for f in FILES if f.startswith(k + "_") and f[len(k) + 5:-4] == label]


def get(ref):
    out = all_of(ref)
    assert out, ref
    return out[-1]


HL = {}


def hl(ref):
    if ref not in HL:
        HL[ref] = find(os.path.join(ALL, get(ref)))
    return HL[ref]


T = json.load(open(os.path.join(D, "tight.json")))
S = T["sentences"]
WORDS = T["words"]
RED = [255, 70, 70]
G = None
FULL = (640, 360, 720)
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())


def wt(i, word, k=0):
    s = S[i]
    ws = [w for w in WORDS if w["s"] >= s["s"] - 0.05 and w["e"] <= s["e"] + 0.05]
    hits = [w for w in ws if norm(w["w"]) == word]
    return hits[k]["s"] if len(hits) > k else None


def on(ref, h=480, box=True, col=G):
    """beat that pushes in on the found (highlighted) words of a find shot"""
    r = hl(ref)
    if not r:
        return dict(shot=ref)
    x, y, w, hh = r
    b = dict(shot=ref, cam=(x + w / 2, y + hh / 2, h))
    if box:
        b["boxes"] = [([x - 8, y - 6, w + 16, hh + 12], col, None, None)]
    return b


MONT = ["P:pph_pg1", "T:ytday_results", "Y:mon_top", "E:etsy_100", "C:answer_12"]
TYPED = all_of("C:typed")
ANS = [get(f"C:answer_{n}") for n in (1, 2, 3, 4, 5, 6, 8, 10, 12)]

B = {
    # hook
    0: on("F:passive", 500, col=RED),
    1: dict(shot="F:top"),
    2: on("F:loss25", 480, col=RED),
    3: dict(shot="E:etsy_100"),
    4: on("F:sevenfig", 520, col=RED),
    5: dict(shot=MONT[0], after=[(0.2, MONT[1]), (0.4, MONT[2]), (0.6, MONT[3]), (0.8, MONT[4])]),
    6: on("Y:mon_example", 520, col=RED),
    # 1 services
    7: dict(shot="P:pph_100"),
    8: dict(shot="P:pph_100", cam=(640, 300, 560)),
    9: dict(shot="P:pph_pg1"),
    10: dict(shot="P:pph_pg1", cam=(640, 300, 600)),
    11: dict(shot="P:pph_100", cam=(560, 330, 520)),
    12: dict(shot="P:pph_pg1", cam=(560, 260, 520)),
    13: dict(shot="P:pph_pg2"),
    14: dict(shot="P:pph_pg2", cam=(640, 300, 600)),
    15: dict(shot="P:pph_pg1", cam=(480, 280, 500)),
    16: dict(shot="C:answer_12"),
    17: dict(shot="C:answer_12", cam=(700, 420, 500)),
    18: dict(shot="P:pph_pg1"),
    19: dict(shot="P:pph_pg1", cam=(560, 260, 520)),
    # 2 short clips
    20: dict(shot="T:yt_results"),
    21: dict(shot="T:yt_results", cam=(560, 300, 520)),
    22: dict(shot="T:yt_results"),
    23: dict(shot="T:yt_results", after=[(0.62, "T:ytday_results")]),
    24: dict(shot="T:ytday_pg1", after=[(0.5, "T:ytday_pg2")]),
    25: dict(shot="T:ytday_pg3"),
    26: dict(shot="T:ytday_results", cam=(560, 330, 540)),
    27: dict(shot="T:yt_results", cam=(560, 300, 520)),
    28: dict(shot="T:ytday_pg1"),
    29: dict(shot="T:ytday_pg2"),
    30: dict(shot="T:ytday_results"),
    31: dict(shot="T:yt_results"),
    32: dict(shot="Y:mon_top"),
    33: dict(shot="Y:mon_top", cam=(640, 330, 560)),
    # 3 YouTube channel, the right way
    34: dict(shot="Y:mon_top"),
    35: dict(shot="Y:mon_top", cam=(400, 420, 520)),
    36: dict(shot="Y:mon_top"),
    37: dict(**on("Y:mon_july", 500), after=[(0.55, "Y:mon_inauth")]),
    38: on("Y:mon_mass", 500),
    39: dict(shot="Y:mon_example"),
    40: on("Y:mon_example", 480, col=RED),
    41: on("Y:mon_slides", 500),
    42: dict(shot="Y:mon_slides_clean"),
    43: dict(shot="Y:mon_slides_clean", cam=(640, 360, 600)),
    44: dict(shot="Y:dis_top"),
    45: dict(**on("Y:dis_real", 500), after=[(0.55, "Y:dis_place")]),
    46: dict(**on("Y:dis_script", 500), after=[(0.65, "Y:dis_caption")]),
    47: on("Y:dis_aiuse", 500),
    48: on("Y:mon_reused", 500, col=RED),
    # 4 digital products
    49: dict(shot="E:etsy_100"),
    50: dict(shot="E:etsy_100", cam=(600, 420, 560)),
    51: dict(shot="E:etsy_pg1"),
    52: dict(shot="E:etsy_100", cam=(560, 250, 520)),
    53: dict(shot="E:etsy_pg1", cam=(640, 330, 560)),
    54: dict(shot="E:etsy_pg2"),
    55: dict(shot="E:etsy_pg3"),
    56: dict(shot="E:gumroad_100"),
    # 5 local businesses
    57: dict(shot="C:loaded_125"),
    58: dict(shot="C:loaded_125", cam=(640, 330, 600)),
    59: dict(shot="C:loaded_125", cam=(680, 300, 500)),
    60: dict(shot="C:loaded_125", cam=(680, 300, 500), typed=True),
    61: dict(shot=ANS[0], cam=(700, 420, 520), answers=True),
    62: dict(shot="C:answer_12"),
    63: dict(shot="C:answer_12", cam=(700, 420, 500)),
    64: dict(shot="C:answer_12"),
    # scams
    65: dict(shot="F:top"),
    66: dict(shot="F:top", cam=(400, 400, 500)),
    67: on("F:op", 500),
    68: dict(**on("F:ascend", 500), after=[(0.6, "F:passive")]),
    69: on("F:loss25", 480, col=RED),
    70: on("F:sevenfig", 500, col=RED),
    71: on("F:loss159", 480, col=RED),
    72: on("F:khan", 520),
    73: dict(shot="C:answer_12"),
    # what's next
    74: dict(shot=MONT[0], after=[(0.2, MONT[1]), (0.4, MONT[2]), (0.6, MONT[3]), (0.8, MONT[4])]),
    75: dict(shot="E:etsy_100"),
    76: on("F:sevenfig", 560, col=RED),
    77: dict(shot="C:answer_12"),
}
SECTIONS = {0: "Make Money With AI in 2026", 7: "1. Sell services people already pay for", 20: "2. Edit short clips for creators",
            34: "3. A YouTube channel, done right", 49: "4. Sell digital products", 57: "5. Help local businesses",
            65: "Avoid these AI money scams", 74: "What's next"}
EXTRA_TITLES = {32: "Subscribe to TM_Diamond"}

assert len(S) == len(B) == 78, (len(S), len(B))
dur = round(T["duration"] + 0.6, 2)
shots, cams, boxes, titles, sfx, typing = [], [], [], [], [], []
last_cam = None
for i, s in enumerate(S):
    b = B[i]
    t0 = max(0.0, s["s"] - (0.2 if i else 0))
    t1 = S[i + 1]["s"] - 0.2 if i + 1 < len(S) else dur
    span = s["e"] - s["s"]
    at = lambda f: round(s["s"] + span * f, 3)
    ref = b["shot"]
    shots.append([round(t0, 3), ref if ref.endswith(".png") else get(ref)])
    cc = b.get("cam", FULL)
    h = min(720, max(470, cc[2])); w = h * 16 / 9
    cx = min(max(cc[0], w / 2), 1280 - w / 2)
    cy = min(max(cc[1], h / 2), 720 - h / 2)
    cc = (round(cx), round(cy), round(h))
    if cc != last_cam:
        cams.append([round(t0, 3), *cc, 0 if i == 0 else 0.6])
        last_cam = cc
    if span > 4.0 and not b.get("after") and not b.get("typed") and not b.get("answers"):
        # long sentence on one screen: a slow camera move halfway (gentle push-in, or back out)
        h2 = 620 if cc[2] >= 700 else 720
        w2 = h2 * 16 / 9
        c2 = (round(min(max(cc[0], w2 / 2), 1280 - w2 / 2)), round(min(max(cc[1], h2 / 2), 720 - h2 / 2)), h2)
        cams.append([at(0.5), *c2, 1.4])
        last_cam = c2
    for rect, col, f0, f1 in b.get("boxes", []):
        b0 = at(f0) if f0 is not None else round(s["s"] + 0.25, 3)
        b1 = at(f1) if f1 is not None else round(t1 - 0.05, 3)
        boxes.append([b0, rect, round(b1 - b0, 2)] + ([col] if col else []))
    for frac, ref2 in b.get("after", []):
        shots.append([at(frac), get(ref2)])
        sfx.append([at(frac), "pop"])
    if b.get("typed"):
        a, z = at(0.12), at(0.95)
        for k, f in enumerate(TYPED):
            shots.append([round(a + (z - a) * k / len(TYPED), 3), f])
        typing.append([a, z, len(TYPED)])
    if b.get("answers"):
        for k, f in enumerate(ANS):
            shots.append([at(0.08 + 0.1 * k), f])
        sfx.append([at(0.9), "ding"])
    if i in SECTIONS:
        titles.append([round(t0 + 0.1, 2), SECTIONS[i], 2.4])
        if i:
            sfx.append([round(t0 + 0.1, 2), "whoosh"])
    if i in EXTRA_TITLES:
        titles.append([round(s["s"] + 0.2, 2), EXTRA_TITLES[i], max(2.0, span - 0.4)])

shots.sort(key=lambda x: x[0])
spec = {
    "size": [1920, 1080], "layout": "full",
    "captures": "captures/long05_all",
    "narration": "long/05/tight.wav", "words": "long/05/tight.json", "script": "long/05/captions.txt",
    "duration": dur, "handle": "TM_Diamond", "captions": True, "drift": 0.01,
    "shots": shots, "cam": cams, "boxes": boxes, "cursor": [], "cursor_on": [], "clicks": [],
    "keys": [], "typing": typing, "titles": titles, "highlight": [], "sfx": sfx,
    "follow": round(S[-1]["s"], 2),
}
json.dump(spec, open(os.path.join(D, "spec.json"), "w"), indent=1)
print("duration", dur, "shots", len(shots), "cams", len(cams), "titles", len(titles), "hl", {k: v for k, v in HL.items()})
