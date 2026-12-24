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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:118px">NEW DRIVE</span>', "t": 0},
      {"y": 168, "h": '<span class="anton yel" style="font-size:128px">NO SOFTWARE</span>', "t": 0.3},
      {"y": 330, "h": '<span class="serif" style="font-size:58px">stay till the end</span>', "w": "stay", "si": 1, "o": -0.1}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def GP(name, at, snd=None): return [CL("tx", at), OP("gp", at), SHOT(name, at, snd)]
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:112px">ASUS TUF A15</span>', "t": 0},
      {"y": 162, "h": '<span class="anton yel" style="font-size:138px">WI-FI GONE?</span>', "t": 0.3},
      {"y": 332, "h": '<span class="serif" style="font-size:56px">try this before you pay</span>', "w": "before", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Your ASUS TUF A15 lost its Wi-Fi? No button, no networks, nothing?", [SHOT("net", B(0.0))]),
 ("i", "Before you pay a technician, try these four fixes. And number two only needs your power button.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["Shut down", "Reset", "MyASUS", "Driver"])
seg("f1", [
 ("t", "Fix one: a real shutdown.", [SHOT("start", B(-0.3))], 0.2),
 ("x", "A normal shutdown can save part of Windows, and bring the same problem back.", [], 0.2),
 ("x", "So click Start, then Power. Hold the Shift key, and click Shut down.", [SHOT("start", W("click", -0.2)), SHOT("pmenu", W("hold", -0.2), P)], 0.2),
 ("x", "Wait one minute, then turn it on again.", [], 0.3),
], n=1, b1="FIX 1", name="Real shutdown")
seg("f2", [
 ("t", "Fix two: the forty second reset. This one comes from ASUS.", [SHOT("faq40", B(-0.3))], 0.2),
 ("x", "Save your work, and unplug the charger.", [*TX("rst", W("save", -0.2)), R("rs", 1, W("unplug", 0.0))], 0.2),
 ("x", "Now press and hold the power button for forty seconds, then let go.", [R("rs", 2, W("press", 0.0)), S("cnt", "1", W("forty", -0.1))], 0.2),
 ("x", "Wait about ninety seconds. The laptop should start by itself. If it doesn't, press the power button.", [S("cnt", "0", B(-0.1)), R("rs", 3, W("ninety", 0.0))], 0.2),
 ("x", "Then look for your Wi-Fi.", [R("rs", 4, W("look", 0.0))], 0.3),
], n=2, b1="FIX 2", name="40-second reset")
seg("f3", [
 ("t", "Fix three: let ASUS test it.", [*GP("faqsd", B(-0.3))], 0.2),
 ("x", "Search for MyASUS in Start, and open it. Click System Diagnosis, then Wireless connectivity problems, then Checkup.", [SHOT("faqsd", W("search", -0.2)), SHOT("faqwcp", W("wireless", -0.3), P)], 0.2),
 ("x", "It tells you what it found. If you don't see System Diagnosis, your model doesn't have it, so go to fix four.", [], 0.3),
], n=3, b1="FIX 3", name="MyASUS test")
seg("f4", [
 ("t", "Fix four: the right driver.", [SHOT("drv", B(-0.3))], 0.2),
 ("x", "No internet? Connect your phone with a USB cable, and turn on USB tethering. Now your laptop is online.", [*TX("usb", W("connect", -0.2)), R("ub", 1, W("connect", 0.0)), R("ub", 2, W("tethering", -0.2)), R("ub", 3, W("online", -0.1))], 0.2),
 ("x", "Press Windows and R, type {msinfo32,|M S info thirty two,} and press Enter. Your exact model is next to System Model.", [*GP("run", W("press", -0.2)), SHOT("msinfo", W("your", -0.2), P)], 0.2),
 ("x", "Open the ASUS support page for that model. Under Networking, click See All Downloads, and get the wireless driver. On many A15 laptops, it's called MediaTek WLAN.", [SHOT("drv", W("open", -0.2), P), SHOT("all", W("under", -0.2), P), SHOT("mtk", W("get", -0.2), P)], 0.2),
 ("x", "Install it, and restart.", [], 0.3),
 ("x", "But if the Wi-Fi comes back, then disappears again, the Wi-Fi card itself may be faulty. Now you can see a technician, and tell him what you already tried.", [*TX("bad", W("but", -0.3)), R("bd", 1, W("disappears", 0.0)), R("bd", 2, W("faulty", -0.1)), R("bd", 3, W("technician", -0.1))], 0.3),
], n=4, b1="FIX 4", name="Right driver")
seg("cta", [
 ("o", "Real shutdown, forty second reset, MyASUS test, and the right driver.", [
   *TX("end", B(-0.3)), R("en", 1, W("shutdown", -0.1)), R("en", 2, W("reset", -0.1)), R("en", 3, W("myasus", -0.1)), R("en", 4, W("driver", -0.1))], 0.3),
 ("o", "Know someone with an ASUS laptop? Send them this. One day, their Wi-Fi will vanish, and they'll call you a genius.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
