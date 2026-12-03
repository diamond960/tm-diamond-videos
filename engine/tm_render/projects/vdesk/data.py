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
def SHOT(name, at, snd=None):                                    # real screen from the Windows capture PC (captures/vd03, vd04)
    return S("gpx", name, at, snd=snd) if snd else S("gpx", name, at)
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:96px">ONE COMPUTER</span>', "t": 0},
      {"y": 140, "h": '<span class="anton yel" style="font-size:150px">3 DESKTOPS</span>', "t": 0.25},
      {"y": 312, "h": '<span class="serif" style="font-size:58px">stay for step six</span>', "w": "stay", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Your computer can have more than one desktop. One for work, one for school, and one just for fun.", [SHOT("desk", B(0.0))]),
 ("i", "Here's how to set them up in six easy steps. And stay for step six, because it saves your open apps.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["Task View", "New", "Name", "Move", "Switch", "Close"])
seg("f1", [
 ("t", "Step one: open Task View.", [SHOT("tv_btn", B(-0.3))], 0.2),
 ("x", "Click the Task View button on your taskbar. Or press the Windows key and Tab together.", [
   SHOT("tv_btn", W("click", -0.2)), SHOT("tv_open", W("or", -0.2), snd=P)], 0.3),
], n=1, b1="STEP 1", name="Open Task View")
seg("f2", [
 ("t", "Step two: at the bottom, click New desktop.", [SHOT("tv_new", B(-0.3))], 0.2),
 ("x", "And just like that, you have a second desktop, completely empty.", [SHOT("tv_two", W("just", -0.2), snd=P)], 0.2),
 ("x", "Even faster: press Windows, Control and D, and a new desktop opens instantly.", [SHOT("win_ctrl_d", W("even", -0.2)), SHOT("tv_three", W("opens", -0.2))], 0.3),
], n=2, b1="STEP 2", name="New desktop")
seg("f3", [
 ("t", "Step three: give it a name.", [SHOT("rn_click", B(-0.3))], 0.2),
 ("x", "Click the desktop's name, type something like School, and press Enter.", [
   SHOT("rn_click", W("click", -0.2)), SHOT("rn_typed", W("type", -0.1)), SHOT("rn_done", W("enter", -0.1), snd=P)], 0.2),
 ("x", "Right-click it, and you can even pick a different background for each desktop.", [SHOT("ctx", W("rightclick", -0.2))], 0.3),
], n=3, b1="STEP 3", name="Name it")
seg("f4", [
 ("t", "Step four: move an app to your new desktop.", [SHOT("tv_desk1", B(-0.3))], 0.2),
 ("x", "In Task View, right-click the window, choose Move to, and pick the desktop you want.", [
   SHOT("tv_desk1", W("in", -0.2)), SHOT("ctx_moveto", W("rightclick", -0.2)), SHOT("after_move", W("want", -0.1), snd=P)], 0.2),
 ("x", "Now Notepad lives on School, and your first desktop is clean.", [SHOT("desk1_without", W("first", -0.3))], 0.3),
], n=4, b1="STEP 4", name="Move an app")
seg("f5", [
 ("t", "Step five: switch between them.", [SHOT("on_school", B(-0.3))], 0.2),
 ("x", "Press Windows, Control and the right arrow to go right, and the left arrow to come back.", [
   SHOT("on_school", W("press", -0.2), snd=P), SHOT("back_desk1", W("left", -0.2), snd=P)], 0.3),
], n=5, b1="STEP 5", name="Switch")
seg("f6", [
 ("t", "Step six: close a desktop you don't need.", [SHOT("tv_on_school", B(-0.3))], 0.2),
 ("x", "Go to it, and press Windows, Control and F4.", [SHOT("closed_school", W("press", -0.2), snd=P)], 0.2),
 ("x", "Your apps don't close. Notepad just moves to the desktop next to it, still open.", [SHOT("tv_final", W("notepad", -0.3))], 0.3),
], n=6, b1="STEP 6", name="Close it")
seg("cta", [
 ("o", "So that's Task View, new desktop, name it, move apps, switch, and close.", [
   CL("gp", B(-0.3)), OP("tx", B(-0.3)), S("tx", "end", B(-0.3)), R("en", 1, W("task", -0.1)), R("en", 2, W("new", -0.1)), R("en", 3, W("name", -0.1)),
   R("en", 4, W("move", -0.1)), R("en", 5, W("switch", -0.1)), R("en", 6, W("close", -0.1))], 0.3),
 ("o", "Know someone with ten apps open on one screen? Send them this. Their computer will thank you.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
