# long/21 "How to troubleshoot a user's slow computer remotely" (owner topic 2026-12-31). ONE test: a practice PC slowed on purpose in 3 ways; can we find all 3 without touching it?
# Weakest opening = "in this video"; strongest moment = Task Manager at 9x% (opening). Loop: "the one problem nobody can fix from far away" -> closes in f7.
# All screens are real captures of a practice PC made 2026-12-31 (capture/slowpc01, slowpc06). Quick Assist facts: Microsoft Support + Microsoft Learn.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [
 ("i", "This computer is crawling. And the person fixing it isn't even in the room.", 0.25),
 ("i", "I slowed down this practice computer on purpose. Three hidden reasons. Can I find all three without touching it?", 0.3),
 ("i", "And at the end, I'll show you the one problem nobody can fix from far away.", 0.3),
])
seg("f1", [
 ("x", "So a friend calls. My computer is slow. Don't connect yet. Ask this first. What exactly is slow?", 0.3),
 ("x", "Tell them to open something that needs no internet, like Notepad. If that drags too, it's the computer, not the internet.", 0.35),
], n=1)
seg("f2", [
 ("x", "Now connect. Both of you press Control, Windows, and Q. That's Quick Assist. It's free, and it's made by Microsoft.", 0.3),
 ("x", "You click Help someone, and sign in. It gives you a code with six numbers. Read it to them. They type it in, then press Allow.", 0.3),
 ("x", "Right now, you can only look. To move their mouse, press Request control. And they have to say yes again.", 0.3),
 ("x", "One warning. Scammers love this app. So if a stranger calls you, and asks you to open it, hang up. Real help only comes when you asked for it.", 0.4),
], n=2)
seg("f3", [
 ("x", "Okay, we're in. Right click their Start button, and choose Task Manager.", 0.3),
 ("x", "Now click the word [CPU.|C P U.] The hungriest app jumps to the top. And there it is. [7-Zip,|Seven Zip,] eating almost the whole computer.", 0.3),
 ("x", "It's packing a giant backup that nobody remembered. But wait. Don't close it yet. Ask them. Do you need this?", 0.3),
 ("x", "They say no. So press End task. And watch that number fall.", 1.5),
], n=3)
seg("f4", [
 ("x", "One down. Now open This [PC.|P C.] See the red bar? About one gig left. Windows has no room to breathe.", 0.3),
 ("x", "Open Downloads, and click Size. The biggest file comes to the top. An old phone backup. Almost [23|twenty three] gigs.", 0.3),
 ("x", "Never delete it because you think it's junk. Ask. And read this message. Too big to recycle. So once you press Yes, it's gone for good.", 0.3),
 ("x", "They already have a copy. So, yes. And look. The red is gone.", 1.0),
], n=4)
seg("f5", [
 ("x", "Two down. The last one hides in the morning. Go back to Task Manager, and open Startup apps. All of these wake up the second the computer does.", 0.3),
 ("x", "Pick the ones they don't need, and press Disable. That doesn't delete anything. They still open when you click them. Just leave the security one alone.", 1.0),
], n=5)
seg("f6", [
 ("x", "Three out of three. So, did it work? I gave this computer the same small job, before and after. Before, it took [53|fifty three] seconds. Now it takes [12.|twelve.]", 0.4),
 ("x", "A restart helps too. But it cuts your connection. So get their phone number first.", 0.3),
 ("x", "And don't tell them it's fixed. Ask them to open the thing that was slow. When they smile, press Leave.", 0.4),
], n=6)
seg("f7", [
 ("x", "Now, the one you can't fix from far away. The body. A fan full of dust. A hard drive that clicks. Or memory that stays full with nothing open. That needs hands, not a mouse.", 0.45),
], n=7)
seg("cta", [
 ("o", "So what's the strangest thing you ever found slowing down a computer? Tell me in the comments.", 0.3),
 ("o", "And send this to the person who always calls you when their computer is slow. Or the one you always call.", 0.3),
])
