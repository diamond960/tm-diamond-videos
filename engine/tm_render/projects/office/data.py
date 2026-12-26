def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
P = "pop"
def SHOT(name, at, snd=None):                    # real screen from the Windows capture PC (captures/part02)
    return S("gpx", name, at, snd=snd) if snd else S("gpx", name, at)
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:112px">WRONG NAME.</span>', "t": 0},
      {"y": 160, "h": '<span class="anton yel" style="font-size:128px">EVERY PAGE.</span>', "t": 0},
      {"y": 332, "h": '<span class="serif" style="font-size:56px">one shortcut fixes them all</span>', "w": "shortcut", "si": 0, "o": -0.2}]
# retention version (owner's master prompt 2026-12-26): mistake + result first, open loop answered by number five, no recap, no goodbye
seg("hook", [
 ("i", "Your boss's name is wrong on every page. One shortcut fixes them all.", [SHOT("doc", B(0.0)), SHOT("rfix", W("fixes", -0.1), P)]),
 ("i", "That's number five. First, stop dragging formulas.", [SHOT("dsel", W("stop", -0.1), P)], 0.15),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 1.02}, hbg=0.2, hk=HK, chips=["", "", "", "", ""])
seg("f1", [
 ("x", "Start on your formula, select down, and press {Ctrl + D.|control D.} Every row, done.", [SHOT("dcell", B(-0.2)), SHOT("dkey", W("select", 0.0), P), SHOT("ddone", W("every", -0.2), P)], 0.2),
], n=1, b1="1", name="Fill down")
seg("f2", [
 ("x", "Need a total? Click under the numbers. {Alt and =,|Alt and equals,} then Enter.", [SHOT("scell", B(-0.2)), SHOT("sform", W("equals", 0.2), P), SHOT("sdone", W("enter", 0.1), P)], 0.2),
], n=2, b1="2", name="Instant total")
seg("f3", [
 ("x", "Today's date? {Ctrl and ;|control and semicolon.}", [SHOT("tcell", B(-0.2)), SHOT("tdone", W("semicolon", 0.2), P)], 0.2),
], n=3, b1="3", name="Today's date")
seg("f4", [
 ("x", "In Word, forgot the capital letters? Don't retype it. Select it, and tap {Shift + F3|shift F three} until it looks right.", [SHOT("clow", B(-0.2)), SHOT("csel", W("select", -0.1)), SHOT("ctit", W("three", 0.1), P), SHOT("csen", W("until", 0.0), P), SHOT("cup", W("looks", 0.0), P)], 0.2),
], n=4, b1="4", name="Fix capitals")
seg("f5", [
 ("x", "Now, that wrong name. Press {Ctrl + H.|control H.} Wrong word on top, right word below. Replace All.", [SHOT("doc", B(-0.2)), SHOT("ropen", W("control", 0.2), P), SHOT("rtype", W("wrong", 0.1, 1), P), SHOT("rdone", W("replace", 0.0), P)], 0.2),
 ("x", "Every page, fixed.", [SHOT("rfix", B(-0.1), P)], 0.3),
], n=5, b1="5", name="Fix every mistake")
seg("cta", [
 ("o", "Send this to the coworker who still does it all by hand.", []),
])
