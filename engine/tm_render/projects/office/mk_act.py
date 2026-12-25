import json
sc = json.load(open('script.json')); sn = json.load(open('scene.json'))['sents']; A = []; cnt = {}; seen = {}
P = ["explain", "point_screen", "explain", "point_screen", "thumbs"]; F = ["smile", "neutral", "excited", "neutral", "smile"]
for i, (e, s) in enumerate(zip(sc, sn)):
    seg = e['seg']; seen.setdefault(seg, set()); cap = next((c[0] for c in e['cap'] if c[0] not in seen[seg]), None)
    first = e['cap'][0][0]
    for c in e['cap']: seen[seg].add(c[0])
    if cap != first: continue
    if seg == 'cta': continue
    if seg == 'hook': A.append([seg, first, "open_hi" if i == 0 else "point_screen", "rest", "excited"]); continue
    k = cnt.get(seg, 0); cnt[seg] = k + 1
    n = int(seg[1:]); nm = {1: "one", 6: "open_hi", 2: "two", 3: "three", 4: "four", 5: "five"}
    A.append([seg, first, nm.get(n, "open_hi") if k == 0 else P[(k + n) % 5], "rest", F[(k + n) % 5]])
json.dump(A, open('act.json', 'w')); print('act', len(A))
