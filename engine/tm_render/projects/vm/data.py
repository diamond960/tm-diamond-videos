def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def K(keys, at, gap=0.3, to=None):
    d = {"k": "keys", "keys": keys, "at": at, "gap": gap}
    if to: d["to"] = to
    return d
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def HL(els, at, d, cam=True):
    h = {"k": "hl", "els": els, "at": at, "d": d}
    if not cam: h["nocam"] = 1
    return h
def OP(w, at, page=None):
    d = {"k": "open", "win": w, "at": at}
    if page: d["page"] = page
    return d
def CL(w, at): return {"k": "close", "win": w, "at": at}
def CK(el, at, nocam=False):
    d = {"k": "click", "el": el, "at": at}
    if nocam: d["nocam"] = 1
    return d
def TY(el, text, at, to): return {"k": "type", "el": el, "text": text, "at": at, "to": to}
def CARD(lb, t, at, d): return {"k": "card", "lb": lb, "t": t, "at": at, "d": d}
DOTS = "●" * 8
HK = [{"y": 30, "h": '<span class="anton wh" style="font-size:86px">YOUR FIRST </span><span class="anton yel" style="font-size:86px">VIRTUAL MACHINE</span>', "t": 0},
      {"y": 748, "h": '<span class="serif" style="font-size:60px">a free computer inside yours</span>', "w": "second", "si": 0, "o": -0.05},
      {"y": 832, "h": '<span class="anton yel" style="font-size:90px">5 </span><span class="anton wh" style="font-size:90px">EASY STEPS</span>', "w": "step", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Want a second computer inside your laptop, for free?", []),
 ("i", "Here's how to create your first virtual machine, step by step.", [], 0.5),
], hw="vm", hc={"x": 800, "y": 480, "z": 0.62, "z2": 0.67}, hbg=0.3, hk=HK,
   chips=["Check PC", "VirtualBox", "Ubuntu", "Create", "Start"])
seg("f1", [
 ("t", "Step one: make sure your PC can do it.", [], 0.3),
 ("x", "A virtual machine is a whole computer running inside a window. You can try new systems or test risky apps without touching your real files.", [
   CARD("VIRTUAL MACHINE", "A whole computer running inside a window", W("whole", -0.1), 2.6),
   HL(["vm_scr"], W("try", -0.1), 3.0, cam=False)], 0.3),
 ("x", "Press Control, Shift and Escape to open Task Manager. Click Performance, then [CPU.|C P U.]", [
   CL("vm", B(-0.35)),
   K(["Ctrl", "Shift", "Esc"], W("control", -0.05), gap=0.35, to=W("escape", 0.3)),
   OP("tm", W("open", -0.05)),
   CK("tm_perf", W("performance", -0.15), nocam=True),
   S("tmp", "perf", W("performance", 0.1)),
   CK("tm_cpu", W("c", -0.15), nocam=True)], 0.3),
 ("x", "Next to Virtualization, it should say Enabled. If it says Disabled, turn it on in your [BIOS|bye-oss] first.", [
   HL(["tm_virt"], W("virtualization", -0.15), 2.8),
   CARD("DISABLED?", "Restart into BIOS and turn on Intel VT-x or AMD SVM", W("disabled", -0.1), 3.0)], 0.4),
], n=1, b1="STEP 1", name="Check PC")
seg("f2", [
 ("t", "Step two: install VirtualBox. It's free.", [
   CL("tm", B(-0.3))], 0.3),
 ("x", "Go to [virtualbox.org,|virtual box dot org,] click Downloads, then Windows hosts.", [
   OP("br", B(-0.25)),
   TY("br_url", "virtualbox.org", W("virtual", -0.1), W("org", 0.15)),
   S("brp", "vbh", W("org", 0.3)),
   CK("vb_dlnav", W("downloads", -0.15)),
   S("brp", "vbd", W("downloads", 0.1)),
   CK("vb_win", W("windows", -0.15)),
   S("dl", "1", W("hosts", 0.2), snd="pop")], 0.3),
 ("x", "Open the file and click Next, then Install. If Windows asks to install drivers, click Install.", [
   CK("dl_open", W("open", -0.1), nocam=True),
   S("dl", "0", W("file", 0.0)),
   OP("in", W("file", 0.0)),
   CK("in_next", W("next", -0.15), nocam=True),
   S("inp", "2", W("next", 0.05)),
   CK("in_inst", W("install", -0.15), nocam=True),
   S("inp", "3", W("install", 0.05)),
   S("drv", "1", W("asks", -0.1), snd="pop"),
   HL(["o_drv"], W("asks", 0.0), 2.4, cam=False),
   CK("drv_inst", W("install", -0.15, k=2), nocam=True),
   S("drv", "0", W("install", 0.15, k=2)),
   S("inp", "4", W("install", 0.6, k=2), snd="ding")], 0.4),
], n=2, b1="STEP 2", name="VirtualBox")
seg("f3", [
 ("t", "Step three: download a system to put inside it. Ubuntu Linux is free.", [
   CL("in", B(-0.3))], 0.3),
 ("x", "On [ubuntu.com,|ubuntu dot com,] download Ubuntu Desktop. You get one big file called an [ISO.|I S O.] Think of it as an install disc.", [
   TY("br_url", "ubuntu.com", W("ubuntu", -0.1), W("com", 0.15)),
   S("brp", "ub", W("com", 0.3)),
   CK("ub_dl", W("desktop", -0.15)),
   S("dl", "2", W("get", -0.1), snd="pop"),
   HL(["dl2"], W("big", -0.1), 2.0),
   CARD("ISO FILE", "One file that holds a whole system, like an install disc", W("think", -0.15), 2.8)], 0.4),
], n=3, b1="STEP 3", name="Ubuntu")
seg("f4", [
 ("t", "Step four: create the machine.", [
   CL("br", B(-0.3)),
   OP("vb", B(-0.1))], 0.3),
 ("x", "Open VirtualBox and click New. Type a name, then choose the Ubuntu [ISO|I S O] file you downloaded.", [
   CK("vb_new", W("new", -0.15)),
   OP("wz", W("new", 0.15)),
   TY("wz_name", "Ubuntu", W("type", 0.05), W("name", 0.3)),
   {"k": "drop", "el": "wz_iso", "opts": ["ubuntu-desktop-amd64.iso", "Other..."], "v": "ubuntu-desktop-amd64.iso", "at": W("choose", -0.05), "pickAt": W("file", 0.0)},
   S("wzos", "1", W("downloaded", -0.1))], 0.3),
 ("x", "Click Next, and type your own username and password. Don't keep the default ones.", [
   CK("wz_next", W("click", -0.1), nocam=True),
   S("wz", "2", W("next", 0.0)),
   HL(["wz_r_user", "wz_r_pw"], W("type", -0.1), 3.4),
   TY("wz_user", "prince", W("username", -0.1), W("and", 0.05, k=1)),
   TY("wz_pw", DOTS, W("password", -0.05), W("dont", 0.0))], 0.3),
 ("x", "Next, set the memory to [4096|forty ninety-six] megabytes, that's [4|four] gigabytes, and processors to [2.|two.]", [
   CK("wz_next", W("next", -0.15), nocam=True),
   S("wz", "3", W("next", 0.0)),
   HL(["wz_r_mem"], W("memory", -0.1), 2.6),
   S("mem", "1", W("forty", -0.1)),
   HL(["wz_r_cpu"], W("processors", -0.1), 1.6),
   S("cpu", "1", W("two", -0.1))], 0.3),
 ("x", "Keep both sliders in the green part.", [
   HL(["wz_r_mem", "wz_r_cpu"], W("keep", -0.1), 2.0)], 0.3),
 ("x", "Then make the disk at least [25|twenty-five] gigabytes, and click Finish.", [
   CK("wz_next", W("then", -0.15), nocam=True),
   S("wz", "4", W("then", 0.0)),
   HL(["wz_r_dsk"], W("disk", -0.1), 2.0),
   CK("wz_next", W("and", -0.2), nocam=True),
   S("wz", "5", W("and", -0.05)),
   CK("wz_fin", W("finish", -0.1), nocam=True),
   CL("wz", W("finish", 0.3)),
   S("vbm", "1", W("finish", 0.35), snd="ding"),
   HL(["vb_item"], W("finish", 0.4), 1.1)], 0.4),
], n=4, b1="STEP 4", name="Create")
seg("f5", [
 ("t", "Step five: click Start.", [
   CK("vb_start", W("start", -0.1)),
   S("vbm", "run", W("start", 0.15)),
   S("vm", "boot", W("start", 0.2)),
   OP("vm", W("start", 0.3))], 0.3),
 ("x", "Ubuntu installs by itself inside the window. Don't click anything. When it restarts, sign in with your password.", [
   S("vm", "inst", W("installs", -0.1)),
   CARD("BE PATIENT", "Installing can take a while. Let it finish", W("dont", -0.1), 2.4),
   S("vm", "boot", W("restarts", -0.15)),
   S("vm", "login", W("sign", -0.25)),
   TY("vm_pw", DOTS, W("sign", 0.0), W("password", 0.2)),
   S("vm", "desk", W("password", 0.45), snd="ding")], 0.3),
 ("x", "That's it. A second computer, running safely inside your laptop.", [
   HL(["vm_scr"], W("second", -0.1), 2.4, cam=False)], 0.4),
], n=5, b1="STEP 5", name="Start")
seg("cta", [
 ("o", "Know someone who's scared to break their laptop? Send them this video. Now they have a safe playground.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
