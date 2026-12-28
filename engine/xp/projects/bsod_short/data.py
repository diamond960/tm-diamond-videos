SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [("i", "Got the blue screen? Don't wipe your PC yet.", 0.25),
 ("i", "This little line is the stop code. Take a photo of it. That's your clue.", 0.3)])
seg("f1", [("x", "If it only happened once, you're probably fine. But if it keeps coming back, unplug everything you added. Printer, USB drives, all of it.", 0.3)], n=1)
seg("f2", [("x", "Still crashing? Right-click Start, and open Device Manager. If this began after a driver update, open that device, and roll the driver back.", 0.3)], n=2)
seg("f3", [("x", "Next, open Command Prompt as administrator, and type this. {sfc /scannow.|S F C, space, slash, scan now.} On our test computer, it found broken Windows files, and repaired them.", 0.35)], n=3)
seg("f4", [("x", "But what if Windows won't open at all? Then you need this menu, and Safe Mode. That's where most people get stuck.", 0.3)], n=4)
seg("cta", [("o", "I show you every step in the full video on my YouTube. Search {TM Diamond.|T M Diamond.}", 0.3),
 ("o", "So, what's your stop code? Tell me in the comments, and send this to someone whose laptop keeps restarting by itself.", 0.3)])
