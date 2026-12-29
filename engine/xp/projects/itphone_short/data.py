# Short of long/19: job 1 only, sends to the long video.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [("i", "No laptop? This phone screen just found out why a website crashed.", 0.2),
 ("i", "And you can do this tonight, for free.", 0.25)])
seg("f1", [("x", "Open this page, and on the second row, tap click here. It's a real Linux computer, inside your browser. Tap the black part, and your keyboard comes up.", 0.3)], n=1)
seg("f2", [("x", "The website is down, and the reason is hiding in this file. [400|Four hundred] lines. Nobody's reading that.", 0.25),
 ("x", "So type grep. It means, find me this word. {grep ERROR app.log|Grep, error, app dot log.}", 0.3),
 ("x", "There it is. The disk is full. That's a real [IT|I T] job, done on a phone.", 0.35)], n=2)
seg("f3", [("x", "I tried four [IT|I T] jobs like this. The phone passed three. One of them broke it, and that one tells you when to buy a laptop.", 0.3)], n=3)
seg("cta", [("o", "The full test, and the free courses, are on my YouTube. Search {TM Diamond.|T M Diamond.}", 0.3),
 ("o", "Now send this to the friend who keeps saying, I'll start when I buy a laptop.", 0.3)])
