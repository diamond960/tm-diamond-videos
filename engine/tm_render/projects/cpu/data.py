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
def SHOT(name, at, snd=None):                    # real screen from the Windows capture PC (captures/cpu01)
    return S("gpx", name, at, snd=snd) if snd else S("gpx", name, at)
def DEC(v, at, snd=P): return S("dec", v, at, snd=snd)   # the name decoder card
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:118px">INTEL</span>', "t": 0},
      {"y": 168, "h": '<span class="anton yel" style="font-size:150px">OR AMD?</span>', "t": 0.3},
      {"y": 340, "h": '<span class="serif" style="font-size:58px">stay for step five</span>', "w": "five", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Intel or AMD? Most people pick a processor by the brand, and that's the mistake.", [SHOT("tm_cpu", B(0.0))]),
 ("i", "Here's how to choose in five simple steps, and step five tells you which one wins for gaming.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["What", "Check", "Name", "Letters", "Buy"])
seg("f1", [
 ("t", "Step one: know what a processor is.", [SHOT("tm_cpu", B(-0.3))], 0.2),
 ("x", "The processor, also called the [CPU,|C P U,] is the brain of your computer. It runs every app you open.", [SHOT("tm_cpu", W("brain", -0.2))], 0.2),
 ("x", "Intel and AMD are the two big companies that make them, and both run the same Windows and the same apps.", [
   SHOT("intel_top", W("intel", -0.2)), SHOT("amd_top", W("amd", -0.2))], 0.3),
], n=1, b1="STEP 1", name="What a CPU is")
seg("f2", [
 ("t", "Step two: find out which one you have.", [SHOT("set_open", B(-0.3))], 0.2),
 ("x", "Press Windows and I to open Settings, click System, then scroll down and click About.", [
   SHOT("set_open", W("press", -0.2)), SHOT("set_system", W("system", -0.2), snd=P), SHOT("set_about_seen", W("about", -0.3), snd=P)], 0.2),
 ("x", "Next to Processor, you'll see the word Intel or AMD, and the full name of your chip.", [SHOT("set_about", W("next", -0.3), snd=P)], 0.2),
 ("x", "Or press Control, Shift and Escape to open Task Manager, click Performance, and the name is at the top.", [
   SHOT("tm_open", W("or", -0.2)), SHOT("tm_name", W("performance", -0.2), snd=P)], 0.3),
], n=2, b1="STEP 2", name="Check yours")
seg("f3", [
 ("t", "Step three: read the name like a pro.", [OP("dc", B(-0.3)), DEC("0", B(-0.3), snd=None)], 0.2),
 ("x", "Intel calls its chips Core Ultra five, seven and nine. AMD calls them [Ryzen|Rye zen] three, five, seven and nine.", [
   CL("dc", W("intel", -0.3)), SHOT("intel_tier", W("intel", -0.3)), SHOT("amd_tier", W("amd", -0.2), snd=P)], 0.2),
 ("x", "A bigger number means a stronger tier, so a seven beats a five.", [OP("dc", W("bigger", -0.3)), DEC("tier", W("bigger", -0.2))], 0.2),
 ("x", "The first digit of the model number shows the generation. A bigger digit usually means newer.", [DEC("gen", W("first", -0.1))], 0.3),
], n=3, b1="STEP 3", name="Read the name")
seg("f4", [
 ("t", "Step four: check the letters at the end.", [DEC("suf", B(-0.3))], 0.2),
 ("x", "On Intel, K means unlocked, high performance, and F means you need a separate graphics card.", [
   CL("dc", W("on", -0.3)), SHOT("intel_k", W("on", -0.3)), SHOT("intel_f", W("f", -0.2), snd=P)], 0.2),
 ("x", "On laptops, [H|H,] and [HX|H X] mean more power, and U means it saves battery.", [
   SHOT("intel_hx", W("on", -0.2)), SHOT("intel_u", W("u", -0.2), snd=P)], 0.2),
 ("x", "On AMD, G means graphics are built in, and [X3D|X three D] means extra cache that helps games run faster.", [
   SHOT("amd_g", W("g", -0.2)), SHOT("amd_x3d", W("x", -0.2), snd=P)], 0.3),
], n=4, b1="STEP 4", name="The letters")
seg("f5", [
 ("t", "Step five: which one should you buy?", [SHOT("toms_top", B(-0.3))], 0.2),
 ("x", "Tom's Hardware's latest comparison says AMD's [X3D|X three D] chips lead in gaming.", [SHOT("toms_gaming", W("latest", -0.2), snd=P)], 0.2),
 ("x", "It says Intel comes out slightly ahead on value with its cheaper chips.", [SHOT("toms_value", W("intel", -0.2), snd=P)], 0.2),
 ("x", "And AMD's [AM5|A M five] boards are supported through [2027,|twenty twenty seven,] so you can upgrade the chip later.", [SHOT("toms_am5", W("boards", -0.3), snd=P)], 0.2),
 ("x", "The golden rule: compare the same tier and the same generation, never just the brand.", [OP("dc", W("golden", -0.3)), DEC("rule", W("golden", -0.2))], 0.3),
], n=5, b1="STEP 5", name="Which to buy")
seg("cta", [
 ("o", "So: check your chip, read the tier, the generation and the letters, then pick for what you do.", [
   CL("dc", B(-0.3)), CL("gp", B(-0.3)), OP("tx", B(-0.3)), S("tx", "end", B(-0.3)), R("en", 1, W("check", -0.1)), R("en", 2, W("tier", -0.1)),
   R("en", 3, W("generation", -0.1)), R("en", 4, W("letters", -0.1)), R("en", 5, W("pick", -0.1))], 0.3),
 ("o", "Know someone about to buy a new laptop? Send them this before they pay for the wrong one.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
