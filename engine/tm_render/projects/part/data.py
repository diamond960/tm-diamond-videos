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
seg("hook", [
 ("i", "Want a second drive on your computer, without buying anything or installing any software?", [SHOT("thispc", B(0.0))]),
 ("i", "Windows can do it in five easy steps. And stay to the end for the one button you should never click.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["Open", "Shrink", "Space", "Wizard", "Drive"])
seg("f1", [
 ("t", "Step one: open Disk Management.", [SHOT("winx", B(-0.3))], 0.2),
 ("x", "Press the Windows key and X together, then click Disk Management.", [SHOT("winx", W("press", -0.2)), SHOT("winx_dm", W("click", -0.2), snd=P)], 0.2),
 ("x", "It's free, and it's already built into Windows.", [SHOT("dm_open", W("its", -0.2), snd=P)], 0.2),
 ("x", "Each box here is a partition: a section of your drive that works like its own separate drive.", [SHOT("dm_parts", W("each", -0.2))], 0.3),
], n=1, b1="STEP 1", name="Disk Management")
seg("f2", [
 ("t", "Step two: make some free space.", [SHOT("dm_c", B(-0.3))], 0.2),
 ("x", "Right-click your C drive, and choose Shrink Volume.", [SHOT("dm_c", W("rightclick", -0.2)), SHOT("ctx_shrink", W("choose", -0.2), snd=P)], 0.2),
 ("x", "Windows checks how much space it can safely free up. This can take a minute.", [SHOT("querying", W("windows", -0.2), snd=P)], 0.2),
 ("x", "It shows the most you can take. Type the amount you want, in megabytes.", [SHOT("shrink_avail", W("shows", -0.2), snd=P), SHOT("shrink_amt", W("type", -0.2), snd=P)], 0.2),
 ("x", "Here I'm using all of it, almost six gigabytes. Then click Shrink. Your files on C are not deleted.", [SHOT("shrink_all", W("here", -0.2)), SHOT("shrink_btn", W("then", -0.2), snd=P)], 0.3),
], n=2, b1="STEP 2", name="Make space")
seg("f3", [
 ("t", "Step three: find your free space.", [SHOT("unalloc", B(-0.3))], 0.2),
 ("x", "See the black bar that says Unallocated? That's your free space, ready to use.", [SHOT("unalloc", W("see", -0.2))], 0.2),
 ("x", "Right-click it, and choose New Simple Volume.", [SHOT("ctx_nsv", W("choose", -0.2), snd=P)], 0.3),
], n=3, b1="STEP 3", name="Free space")
seg("f4", [
 ("t", "Step four: follow the wizard.", [SHOT("wiz1", B(-0.3))], 0.2),
 ("x", "Click Next, keep the full size, and click Next again.", [SHOT("wiz1", W("click", -0.2)), SHOT("wiz2", W("keep", -0.2), snd=P)], 0.2),
 ("x", "Pick a drive letter, like E, and click Next.", [SHOT("wiz3", W("pick", -0.2), snd=P)], 0.2),
 ("x", "Keep [NTFS,|N T F S,] type a name like My Files, then click Next and Finish.", [SHOT("wiz4", W("keep", -0.2), snd=P), SHOT("wiz5", W("finish", -0.3), snd=P)], 0.3),
], n=4, b1="STEP 4", name="The wizard")
seg("f5", [
 ("t", "Step five: meet your new drive.", [SHOT("dm_done", B(-0.3))], 0.2),
 ("x", "Disk Management now shows My Files. Open File Explorer, click This PC, and there it is.", [SHOT("dm_done", W("disk", -0.2)), SHOT("thispc", W("open", -0.2), snd=P)], 0.3),
 ("x", "One warning: never click Delete Volume on a drive with files. It erases everything, so back up first.", [OP("dc", W("one", -0.3)), S("dec", "0", W("never", -0.1), snd=P)], 0.3),
], n=5, b1="STEP 5", name="New drive")
seg("cta", [
 ("o", "Disk Management, shrink, unallocated space, new simple volume, and your new drive.", [
   CL("dc", B(-0.3)), CL("gp", B(-0.3)), OP("tx", B(-0.3)), S("tx", "end", B(-0.3)), R("en", 1, W("disk", -0.1)), R("en", 2, W("shrink", -0.1)),
   R("en", 3, W("unallocated", -0.1)), R("en", 4, W("simple", -0.1)), R("en", 5, W("drive", -0.1))], 0.3),
 ("o", "Know someone with all their files on one messy drive? Send them this. Their computer will finally be organized.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
