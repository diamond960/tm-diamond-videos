# Short 9:16 for Instagram, TikTok, Facebook. Its own video; sends people to the long one on YouTube.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [
 ("i", "Lenovo won't turn on? Don't pay anyone yet. Try these three things.", 0.25),
])
seg("f1", [
 ("x", "One. Unplug everything, and plug the charger straight into the wall. Not a power strip.", 0.2),
 ("x", "Look for the charging light. If it's on, wait ten minutes. Some batteries need about ten percent before the laptop can start.", 0.3),
], n=1)
seg("f2", [
 ("x", "Still dead? Two. Unplug the charger, hold the power button down, and count to thirty.", 0.2),
 ("x", "Plug it back in, and press power.", 0.3),
], n=2)
seg("f3", [
 ("x", "Still nothing? Three. Unplug it, and turn it over. Many Lenovos hide a tiny reset hole.", 0.2),
 ("x", "Push a paper clip in gently, for ten seconds. Then plug in, and press power.", 0.3),
 ("x", "But careful. On some models, there's another small hole, and it does something completely different.", 0.25),
], n=3)
seg("cta", [
 ("o", "I show you that one, and how to fix the black screen, in the full video on my YouTube. Search {TM Diamond.|T M Diamond.}", 0.25),
 ("o", "And send this to someone with a Lenovo, before theirs dies too.", 0.3),
])
