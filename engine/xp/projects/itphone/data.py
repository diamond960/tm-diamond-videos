# long/19 "Learn IT skills without an expensive computer" (owner brief 2026-12-29: change the editing pattern if it isn't the best).
# PATTERN CHANGE (from his own retention curves): lists lose 62% in 22 s, one running test keeps 81% at 32 s. So: ONE test, a scoreboard, real proof first, one honest failure.
# All screens are real phone-size captures (captures made 2026-12-29): JSLinux, SQLBolt, freeCodeCamp, Cisco NetAcad, GitHub, Google.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [
 ("i", "This phone screen just found out why a website crashed.", 0.2),
 ("i", "No laptop. No app. Zero dollars. So who told you that you need an expensive computer to learn [IT?|I T?]", 0.3),
 ("i", "I gave it four real [IT|I T] jobs. It passed three. And the one it failed? That tells you exactly when to spend your money.", 0.35),
])
seg("f1", [
 ("x", "Job one. A website is down, and the reason is hiding in a file.", 0.25),
 ("x", "This page is [JSLinux.|J S Linux.] Go to the second row, and tap click here. And that's a real Linux computer, running inside a web page. Lots of servers run Linux, so this is the thing to practice on.", 0.3),
 ("x", "Tap the black part, and your keyboard comes up. Too small? Pinch to zoom.", 0.3),
 ("x", "I put a practice log in here. A log is the diary a server keeps. Let's open it.", 0.2),
 ("x", "[400|Four hundred] lines. Nobody's reading all that.", 0.3),
 ("x", "So you type grep. It just means, find me this word. {grep ERROR app.log|Grep, error, app dot log.}", 0.3),
 ("x", "And there it is. The disk is full. That's why the site died. One line, out of [400.|four hundred.]", 0.35),
 ("x", "Your page won't have my file. So start with the one that's already there. Type {ls|L S} to see it, then {cat readme.txt|cat, readme dot text,} to read it.", 0.35),
], n=1)
seg("f2", [
 ("x", "Job two. The boss walks over. Which of these films came out after [2005?|two thousand and five?]", 0.25),
 ("x", "This is [SQLBolt.|S Q L Bolt.] Free, no account. You ask the table a question, and it answers.", 0.3),
 ("x", "My first try? Wrong. I never told it which table to look in, so it complained. Good. That's how you learn this.", 0.3),
 ("x", "Fix it. Select title and year, from movies, where year is bigger than [2005.|two thousand and five.]", 0.3),
 ("x", "Done. Now swap films for customers, or patients, or unpaid bills. Same question. That's a real job skill.", 0.4),
], n=2)
seg("f3", [
 ("x", "Job three. Write code. On freeCodeCamp, you read a little, type a little, and press Check Your Code.", 0.3),
 ("x", "Your code passes. Okay, it's one tiny line. But there's another step after it, and another, and it never sends you a bill.", 0.4),
], n=3)
seg("f4", [
 ("x", "Three out of three. So can you do everything on a phone? No. Job four broke it.", 0.35),
 ("x", "Build an office network. The tool students use is Packet Tracer, from Cisco. It's free. But it needs a computer, and no phone will run it.", 0.35),
 ("x", "So yes, one day you'll need a computer. Just not today. And not an expensive one.", 0.4),
], n=4)
seg("f5", [
 ("x", "Here's what I'd do with only a phone. Cisco has free courses for beginners. Take these three, in this order.", 0.3),
 ("x", "[IT|I T] Customer Support Basics, four hours. Computer Hardware Basics, six. Networking Basics, [22.|twenty two.]", 0.3),
 ("x", "That's thirty two hours. One hour a day, and you're through it in about a month.", 0.3),
 ("x", "Some of the labs want a computer. Don't stop. Write them on a list, then borrow one for an afternoon. A friend, a library, a cyber cafe. And do them all in one sitting.", 0.4),
], n=5)
seg("f6", [
 ("x", "Now, when you're ready to buy, forget shiny. Check three things. Eight gigs of memory. An [SSD.|S S D.] And a processor that Windows eleven supports.", 0.3),
 ("x", "Why eight? Because Packet Tracer alone wants four of them free.", 0.3),
 ("x", "Buying used? Don't pay yet. Turn it on, open Task Manager, and look at the memory with your own eyes. Some sellers will tell you anything.", 0.35),
 ("x", "Already got an old, slow one? ChromeOS Flex is free, and four gigs is enough. But careful. Installing it wipes the laptop, so save your files first.", 0.35),
 ("x", "And when a small laptop isn't strong enough, borrow a bigger one online. GitHub Codespaces gives you up to [60|sixty] free hours a month. Their computer sweats. Yours just shows the screen.", 0.4),
], n=6)
seg("f7", [
 ("x", "But here's the part people skip. Nobody hires you for watching videos.", 0.3),
 ("x", "So keep a fix book. What broke. What you typed. What solved it. You've already got page one. Website down, grep, disk full.", 0.35),
 ("x", "No course can promise you a job. But walk into an interview with ten of those, and you've got ten stories to tell.", 0.4),
], n=7)
seg("cta", [
 ("o", "So tonight, open that Linux page on your phone, type two letters, {ls|L S,} and press enter. That's day one.", 0.3),
 ("o", "Then tell me in the comments. What phone are you starting with?", 0.3),
 ("o", "And send this to that friend who keeps saying, I'll start when I buy a laptop. They just ran out of excuses.", 0.3),
])
