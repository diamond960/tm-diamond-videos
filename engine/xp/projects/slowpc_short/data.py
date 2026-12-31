# Short of long/21: reason one only, sends to the long video.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [("i", "This computer is crawling. And you can fix it without being in the room.", 0.25)])
seg("f1", [("x", "Both of you press Control, Windows, and Q. You click Help someone, and read them the code. They type it in, and press Allow.", 0.3)], n=1)
seg("f2", [("x", "Now right click their Start button, and open Task Manager. Click [CPU,|C P U,] and the hungriest app jumps to the top.", 0.3),
 ("x", "Ask before you close it. They say it's fine? Press End task.", 0.3),
 ("x", "I gave it the same small job, before and after. Before, it took [53|fifty three] seconds. Now it takes [12.|twelve.]", 0.35)], n=2)
seg("f3", [("x", "But I hid two more reasons in this computer. And there's one problem nobody can fix from far away.", 0.3)], n=3)
seg("cta", [("o", "The full video is on my YouTube. Search {TM Diamond.|T M Diamond.}", 0.3),
 ("o", "And send this to the person who always calls you when their computer is slow.", 0.3)])
