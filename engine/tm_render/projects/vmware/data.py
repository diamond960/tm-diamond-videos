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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:112px">VMWARE PRO NOW</span>', "t": 0},
      {"y": 160, "h": '<span class="anton yel" style="font-size:176px">$0</span>', "t": 0},
      {"y": 350, "h": '<span class="serif" style="font-size:56px">but one gray button stops you</span>', "w": "gray", "si": 1, "o": -0.2}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def GP(name, at, snd=None): return [CL("tx", at), OP("gp", at), SHOT(name, at, snd)]
# retention version (owner's master prompt 2026-12-26): result first, open loop = the gray button, no recap, no goodbye
seg("hook", [
 ("i", "This used to be paid software. Now it's free, with no license key.", [SHOT("rel", B(0.0))]),
 ("i", "But one gray button stops people from downloading it.", [], 0.15),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 1.02}, hbg=0.2, hk=HK, chips=["Account", "Gray button", "Install", "Run it"])
seg("f1", [
 ("x", "Go to [support.broadcom.com,|support dot broadcom dot com,] and click Register. It's the company that owns VMware.", [SHOT("reg", B(-0.2), P)], 0.15),
 ("x", "Use your real name and address. They check it, and fake details can block your download.", [*TX("acc", B(-0.1)), R("ac", 1, W("real", -0.1)), R("ac", 2, W("check", -0.1)), R("ac", 3, W("block", -0.2))], 0.2),
], n=1, b1="STEP 1", name="Free account")
seg("f2", [
 ("x", "Log in. My Downloads, Free Software Downloads, VMware Workstation Pro.", [S("tx", "dl", B(-0.2)), R("dw", 1, W("downloads", -0.4)), R("dw", 2, W("software", -0.3)), R("dw", 3, W("workstation", -0.3))], 0.15),
 ("x", "And here's that gray button. It won't click, until you tick the box that says I agree. Now it downloads.", [S("tx", "gray", B(-0.2)), S("gb", "1", W("tick", 0.15), snd="click"), S("gb", "2", W("now", 0.0), snd=P)], 0.25),
], n=2, b1="STEP 2", name="The gray button")
seg("f3", [
 ("x", "Open the file. Next. Accept. Next. Install. Finish.", [*GP("guide2", B(-0.2), P), *TX("wiz", W("next", -0.1)), R("wz", 1, W("accept", -0.1)), R("wz", 2, W("install", -0.1)), R("wz", 3, W("finish", -0.1))], 0.2),
], n=3, b1="STEP 3", name="Install")
seg("f4", [
 ("x", "One check before you run it. Task Manager, Performance, CPU. Virtualization must say Enabled. If not, turn it on in your BIOS.", [*GP("tm", W("task", -0.2), P), SHOT("tmv", W("virtualization", -0.1), P)], 0.15),
 ("x", "Now click Create a New Virtual Machine, choose a Windows or Ubuntu setup file, and you've got a second computer, inside your computer.", [*TX("first", B(-0.1)), R("fr", 1, W("create", -0.1)), R("fr", 2, W("setup", -0.3)), S("tx", "pip", W("second", -0.35), snd="whoosh")], 0.25),
], n=4, b1="STEP 4", name="Run it")
seg("cta", [
 ("o", "Send this to the friend who still downloads cracked software.", []),
])
