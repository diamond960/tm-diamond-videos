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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:112px">INSTALL VMWARE</span>', "t": 0},
      {"y": 164, "h": '<span class="anton yel" style="font-size:136px">FREE. NO KEY.</span>', "t": 0.3},
      {"y": 332, "h": '<span class="serif" style="font-size:56px">the safe way, in 5 steps</span>', "w": "safe", "si": 1, "o": -0.1}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def GP(name, at, snd=None): return [CL("tx", at), OP("gp", at), SHOT(name, at, snd)]
seg("hook", [
 ("i", "Run a second computer inside your PC. VMware Workstation Pro is free now, with no license key.", [SHOT("prod", B(0.0)), SHOT("rel", W("free", -0.1), P)]),
 ("i", "But don't download it from random websites. Here's the safe way, in five steps.", [], 0.35),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["Check PC", "Account", "Download", "Install", "Open"])
seg("f1", [
 ("t", "Step one: check your PC.", [*TX("req", B(-0.3))], 0.2),
 ("x", "You need a [64-bit|sixty-four bit] PC from [2017|twenty seventeen] or later, [4 GB|four gigabytes] of RAM or more, and about [3 GB|three gigabytes] of free space.", [R("rq", 1, W("bit", -0.1)), R("rq", 2, W("ram", -0.4)), R("rq", 3, W("space", -0.6))], 0.2),
 ("x", "Now open Task Manager. Click Performance, then CPU. Virtualization must say Enabled. If it says Disabled, turn it on in your BIOS first.", [*GP("tm", W("open", -0.1), P), SHOT("tmv", W("virtualization", -0.2), P)], 0.3),
], n=1, b1="STEP 1", name="Check your PC")
seg("f2", [
 ("t", "Step two: make a free account.", [SHOT("portal", B(-0.3))], 0.2),
 ("x", "Broadcom owns VMware now. So go to [support.broadcom.com,|support dot broadcom dot com,] and click Register.", [SHOT("reg", W("click", -0.1), P)], 0.2),
 ("x", "Enter your email, and paste the code they send you. Then use your real name, country and address. Broadcom checks them, and wrong details can delay your download.", [*TX("acc", W("enter", -0.2)), R("ac", 1, W("email", -0.2)), R("ac", 2, W("code", -0.2)), R("ac", 3, W("real", -0.1)), R("ac", 4, W("wrong", -0.1))], 0.3),
], n=2, b1="STEP 2", name="Free account")
seg("f3", [
 ("t", "Step three: download it.", [*GP("sign", B(-0.3))], 0.2),
 ("x", "Log in. Open My Downloads, then Free Software Downloads, and choose VMware Workstation Pro.", [*TX("dl", W("open", -0.2)), R("dw", 1, W("downloads", -0.2)), R("dw", 2, W("software", -0.2)), R("dw", 3, W("choose", 0.0))], 0.2),
 ("x", "Pick the newest version for Windows. Tick the box to agree to the terms, then click the download icon. It stays gray until you tick that box.", [S("tx", "dl2", W("pick", -0.2)), R("dx", 1, W("newest", -0.1)), R("dx", 2, W("box", -0.2)), R("dx", 3, W("icon", -0.3))], 0.2),
 ("x", "If it says your account verification is pending, wait, and try again later.", [R("dx", 4, W("pending", -0.3))], 0.3),
], n=3, b1="STEP 3", name="Download")
seg("f4", [
 ("t", "Step four: install it.", [*GP("guide", B(-0.3))], 0.2),
 ("x", "Double click the file you downloaded.", [SHOT("guide2", W("double", -0.1), P)], 0.2),
 ("x", "Click Next, accept the license, and keep clicking Next. Then click Install, and Finish. Restart your PC if it asks.", [*TX("wiz", W("click", -0.2)), R("wz", 1, W("license", -0.3)), R("wz", 2, W("keep", -0.1)), R("wz", 3, W("install", -0.2)), R("wz", 4, W("restart", -0.1))], 0.3),
], n=4, b1="STEP 4", name="Install")
seg("f5", [
 ("t", "Step five: open it.", [S("tx", "first", B(-0.3))], 0.2),
 ("x", "No key needed. Click Create a New Virtual Machine, and choose the [ISO|I S O] file of the system you want, like Ubuntu.", [R("fr", 1, W("key", -0.2)), R("fr", 2, W("create", -0.1)), R("fr", 3, W("choose", 0.2))], 0.2),
 ("x", "An [ISO|I S O] is just the setup disc, saved as one file. Follow the steps, and your second computer opens in a window.", [R("fr", 4, W("window", -0.4))], 0.3),
], n=5, b1="STEP 5", name="Open it")
seg("cta", [
 ("o", "Save these five steps.", [S("tx", "end", B(-0.3))] + [R("en", i, B(-0.2 + 0.2 * i)) for i in range(1, 6)], 0.35),
 ("o", "Know someone who loves cracked software? Send them this, before their laptop catches a cold.", [], 0.35),
 ("o", "And follow {TM_diamond.|T M Diamond.}", []),
])
