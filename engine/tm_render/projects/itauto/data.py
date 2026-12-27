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
def SHOT(name, at, snd=None):                    # real screen from the Windows capture PC (captures/itauto01 + 02)
    return S("gpx", name, at, snd=snd) if snd else S("gpx", name, at)
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:118px">THIS PC CLEANS</span>', "t": 0},
      {"y": 168, "h": '<span class="anton yel" style="font-size:138px">ITSELF DAILY</span>', "t": 0},
      {"y": 340, "h": '<span class="serif" style="font-size:56px">one hidden tick can stop it</span>', "w": "hidden", "si": 1, "o": -0.2}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def GP(name, at, snd=None): return [CL("tx", at), OP("gp", at), SHOT(name, at, snd)]
# opening = the result (real report); open loop = the hidden tick (AC power), closed in step 3; payoff = the report appears
seg("hook", [
 ("i", "This computer updates its antivirus, scans itself, and clears its junk, every single day. Nobody touches it.", [SHOT("log0", B(0.0))]),
 ("i", "But one hidden tick can stop it on your laptop.", [], 0.15),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 1.02}, hbg=0.2, hk=HK, chips=["The file", "The time", "Hidden tick", "Test it"])
seg("f1", [
 ("x", "Make a folder called [IT|I T] on your C drive. Then open Notepad, and paste this. I put it in the description.", [SHOT("code", B(-0.2), P)], 0.15),
 ("x", "It clears temp files. It updates Windows Defender, and runs a quick scan. Then it writes down your free space.", [SHOT("code1", W("clears", -0.1), P), SHOT("code2", W("updates", -0.1), P), SHOT("code3", W("writes", -0.1), P)], 0.2),
 ("x", "Click File, Save As, and open that folder. Name it maintenance dot bat, and change the type to All Files. If you skip that, it's saved as a plain text file.", [SHOT("name", W("name", -0.3), P), SHOT("list", W("change", -0.1), P), SHOT("all", W("skip", -0.2), P)], 0.25),
], n=1, b1="STEP 1", name="The file")
seg("f2", [
 ("x", "Now press the Windows key, type Task Scheduler, and open it. Click Create Basic Task, and give it a name.", [SHOT("ts", W("type", -0.1), P), SHOT("w1", W("give", -0.1), P)], 0.15),
 ("x", "Choose Daily. Pick a time when you're usually on the computer. Then, Start a program.", [SHOT("daily", W("choose", -0.2), P), SHOT("time", W("pick", -0.1), P)], 0.15),
 ("x", "Click Browse, and choose your file. Then tick Open the Properties, and click Finish.", [SHOT("path", W("click", -0.2), P), SHOT("fin", W("tick", -0.1), P)], 0.2),
], n=2, b1="STEP 2", name="The time")
seg("f3", [
 ("x", "Tick Run with highest privileges, so Windows lets it do its job.", [SHOT("hp", B(-0.2), P)], 0.15),
 ("x", "Now open Conditions. Here's that hidden tick. Start only if the computer is on [AC|A C] power.", [SHOT("ac", W("open", -0.1), P)], 0.15),
 ("x", "Unplug your charger, and nothing runs. No warning. So untick it.", [*TX("bat", B(-0.2)), R("bt", 1, B(0.0)), R("bt", 2, W("nothing", -0.2)), *GP("acoff", W("so", -0.1), "click")], 0.2),
 ("x", "Then in Settings, tick Run as soon as possible after a missed start. So if your computer was off, it catches up later.", [SHOT("miss", W("settings", -0.2), P)], 0.2),
], n=3, b1="STEP 3", name="Hidden tick")
seg("f4", [
 ("x", "Click OK. Open the Task Scheduler Library, right click your task, and click Run. A black window opens. Let it finish.", [SHOT("run", W("right", -0.3), P), SHOT("black", W("black", -0.1), P)], 0.2),
 ("x", "Now open the log in that folder. Antivirus updated. Scan finished. Free space, twenty five gigabytes. Tomorrow, it does it again without you.", [SHOT("log", W("open", -0.1), "ding")], 0.25),
], n=4, b1="STEP 4", name="Test it")
seg("cta", [
 ("o", "Send this to the friend who fixes everybody's computer for free.", []),
])
